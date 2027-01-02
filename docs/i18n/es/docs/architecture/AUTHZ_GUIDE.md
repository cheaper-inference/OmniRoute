# Authorization Guide (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Fuente de la verdad:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute tiene un canal de autorización con reconocimiento de ruta que controla cada solicitud API. La clasificación es** determinista** y** cerrado por falla** — cualquier cosa que no pueda clasificarse termina como `MANAGEMENT` y exige una sesión o un token de nivel de administración. Esta página explica el modelo para ingenieros que mantienen rutas o diseñan nuevos puntos finales.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Fuente: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dos modos de autenticación

### 1. Clave API (Portador)

Se utiliza para el cliente OpenAI/Anthropic/Gemini-compatible APIs y algunas rutas de administración cuando la clave tiene el alcance `manage`.

```
Authorization: Bearer <api-key>
```

Validado por `isValidApiKey()` / `extractApiKey()` en `src/sse/services/auth.ts` y reexportado a través de `src/shared/utils/apiAuth.ts`. El validador también acepta las variables de entorno `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` como claves de paso persistentes (emisión #1350).

### 2. Sesión del panel (cookie auth_token )

Para páginas de panel y operaciones de administración.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Una cookie es una sesión sólo cuando el JWT verifica** y** lleva `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Cada consumidor de la cookie (protección de ruta del panel (`isDashboardSessionAuthenticated()`), actualización de canalización de autenticación, protocolo de enlace WebSocket, servidor en vivo, `/api/settings/require-login`, `/api/auth/status`) pasa por ese asistente. Existen otros JWTs firmados con `JWT_SECRET` — el paso a través Cursor CLI genera tokens `iss "omniroute" / aud "cursor-cli"` para los poseedores de claves — y nunca son sesiones (#13298).

Verificado por `isDashboardSessionAuthenticated()` en `src/shared/utils/apiAuth.ts`. La canalización actualiza automáticamente el JWT cuando le quedan menos de 7 días de su vida útil de 30 días.

Una sesión también puede finalizar antes de que terminen sus 30 días, porque cada minter pasa por `mintDashboardSessionToken` (un tiempo de emisión `iat` y una identificación `jti`) y el verificador verifica dos configuraciones: `sessionsValidAfter`, establecida por un cambio de contraseña para que cada sesión emitida antes de que deje de verificar (el navegador que cambió la contraseña obtiene una cookie nueva), y `revokedDashboardSessions`, a la que `POST /api/auth/logout` agrega el `jti` de la sesión cerrada. Las sesiones creadas por una versión anterior no tienen ningún reclamo y siguen siendo válidas hasta el primer cambio de contraseña. Si no se pueden leer las configuraciones, la sesión no es confiable.

Algunas rutas de gestión aceptan** cualquiera** modo: cookie OR `Bearer <key>` cuando la clave API tiene el alcance `manage` (o `admin`). Esto es lo que permite el flujo de trabajo "configurable mediante llamadas API " agregado en la versión 3.8.

#### Puerta de inicio de sesión OIDC opcional (#6973)

El inicio de sesión del administrador del panel también admite una** optar por** El flujo de OIDC (OpenID Connect) junto con el inicio de sesión con contraseña predeterminado. El inicio de sesión con contraseña — nunca se elimina, solo se complementa:

- Deshabilitado a menos que `settings.oidcEnabled === true`** y** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` están todos configurados (Configuración → Auth). `GET /api/auth/oidc/login` devuelve `400` en caso contrario.
- `GET /api/auth/oidc/login` descubre el `authorization_endpoint` del `/.well-known/openid-configuration` del emisor (recurre a `<issuer>/authorize`), construye el URI de redireccionamiento a partir de la solicitud entrante (`x-forwarded-proto` -aware) y redirecciona al IdP con un `state` aleatorio almacenado en una cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` valida `state`, intercambia el código de autorización y verifica la firma del token ID a través del JWKS del emisor (`jose`'s `createRemoteJWKSet`, almacenado en caché por JWKS URI) con comprobaciones `issuer`/`audience`. La admisión al panel requiere una lista `oidcAllowedSubjects` no vacía, una política `oidcAdmissionClaim` o ambas. La lista de asuntos coincide con `sub` o `email` solo cuando `email_verified === true`. La política de reclamo opcional toma una ruta de reclamo de token de ID separada por puntos (por ejemplo, `realm_access.roles`) y una matriz de valores aceptados; el reclamo resuelto debe ser una matriz de cadenas que contengan al menos un valor aceptado. Si ambas políticas están configuradas, ambas deben aprobarse. Los reclamos Missing/malformed fallan y, sin ninguna de las políticas, la devolución de llamada rechaza el inicio de sesión (`not_configured`). Las configuraciones existentes solo para sujetos continúan sin cambios.
- Keycloak normalmente asigna roles de reino a tokens de acceso, no necesariamente tokens ID. Para requerir el rol de reino `admin`, configure un asignador de protocolos para este cliente que incluya `realm_access.roles` en su** ficha ID** , luego establezca `oidcAdmissionClaim` en `{ "path": "realm_access.roles", "values": ["admin"] }`. Verifique el reclamo del token de identificación real para este cliente antes de habilitar la admisión solo por función; la aplicación no lee las funciones del token de acceso. El rechazo del token por parte del IdP puede complementar, pero no reemplaza, esta verificación por parte de la aplicación.
- Si tiene éxito, genera el mismo `auth_token` JWT de 30 días que emite la contraseña de inicio de sesión (`src/app/api/auth/login/route.ts`), más un reclamo `oidc: true` que marca cómo se abrió la sesión. El resto de la canalización de la sesión del panel (actualización automática, indicadores de cookies) no se modifica. — OIDC solo reemplaza cómo se genera la cookie, no lo que otorga. De forma predeterminada, los cambios en IdP roles/groups no invalidan las sesiones OmniRoute existentes; el cierre de sesión, la rotación de contraseñas o la caducidad de la sesión aún rigen su vida útil. Consulte [la revalidación de sesión OIDC](#oidc-session-revalidation) para cambiar eso.
- Cada configuración `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) está en `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` responde `400 PASSWORD_REQUIRED` a menos que el cuerpo lleve la contraseña de administración como `currentPassword` (`401 PASSWORD_MISMATCH` cuando es incorrecta). `oidcDisablePasswordLogin` rechaza la contraseña _login_ (`POST /api/auth/login`) pero mantiene el hash de la contraseña almacenada, y la re-auth aún compara `currentPassword` con él.
- `corsOrigins` y `bruteForceProtection` también están en `SECURITY_IMPACTING_SETTINGS_KEYS` : aflojar cualquiera de ellos debilita las defensas de inicio de sesión, por lo que toman la misma reautenticación `currentPassword` (la pestaña Seguridad lo solicita) y la importación JSON los elimina.
- Cada clave de política de seguridad — las entradas `SECURITY_IMPACTING_SETTINGS_KEYS`, cada clave `oidc*` y el estado de sesión del panel — son** solo operador** en `PATCH /api/settings`: una clave API con ámbito de administración o un token de acceso `oma_` se rechaza con `403` incluso cuando envía el `currentPassword` correcto, y el rechazo se audita como `settings.update_failed` con `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` en `src/lib/api/operatorCredential.ts`). Las configuraciones ordinarias (tema, preferencias de visualización) se pueden escribir para una clave `manage` o un token de acceso `admin`. Cada mutación del propio `/api/settings` (y de `/api/settings/require-login`) también necesita el alcance del token de acceso `admin` (`ADMIN_MUTATION_EXACT_PATHS` en `src/server/authz/accessScopes.ts`, coincidencia de ruta exacta); `GET` permanece `read`, y las otras subrutas `/api/settings/*` (proxies, valores predeterminados combinados, alias de modelos, compresión, purgas…) mantienen el alcance `write` inferido por el método, excepto por un proxy que obtiene una nueva dirección y mantiene su credencial guardada (`src/lib/api/savedCredentialAddress.ts`), que necesita `admin`.
- `POST /api/settings/import-json` omite esa nueva autenticación, por lo que elimina todas las claves en `IMPORT_STRIPPED_SETTINGS_KEYS` (mismo archivo) antes de escribir: la contraseña y `currentPassword`, cada entrada `SECURITY_IMPACTING_SETTINGS_KEYS` y el estado de la sesión del panel (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Por lo tanto, importar una copia de seguridad anterior no puede reactivar una sesión en la que ya finalizó un cambio de contraseña o un cierre de sesión.

#### revalidación de sesión OIDC

`oidcSessionRevalidationMinutes` ( `0` = desactivado, como máximo `1440`) hace que OmniRoute vuelva a preguntar al proveedor de identidad si una sesión del panel de OIDC puede continuar. `15` es un comienzo razonable. Configúrelo con `PATCH /api/settings`. Necesita `STORAGE_ENCRYPTION_KEY`; sin uno, la solicitud falla con `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Las sesiones de contraseña y clave de acceso y los tokens OIDC en `/v1/*` no se ven afectados.

**Cómo funciona.** Al iniciar sesión, el token de actualización se almacena en el servidor, cifrado, en el registro de esa sesión. Nunca se coloca en una cookie, un registro o una respuesta API. Una vez que ha pasado el intervalo, la siguiente solicitud de una persona que utiliza el panel desencadena una llamada `grant_type=refresh_token` estándar (`src/lib/auth/oidcSessionRevalidation.ts`). Las solicitudes paralelas comparten una llamada y se guarda un token de actualización rotado antes de que continúe la sesión.

| Respuesta del proveedor                                                                                   | Resultado                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Éxito, con un token ID para el mismo `iss` y `sub` que pasa las reglas de admisión.                       | La sesión continúa                                                                                                                                                                    |
| Éxito sin token ID                                                                                        | La sesión continúa si la lista de permitidos actual aún coincide con el asunto o el correo electrónico verificado guardado al iniciar sesión;** los roles no se vuelven a verificar** |
| Un token ID no válido, otro usuario o un usuario que ya no pasa la admisión                               | La sesión termina                                                                                                                                                                     |
| `invalid_grant`                                                                                           | La sesión termina                                                                                                                                                                     |
| Tiempo de espera, error de red, 5xx u otro error como `invalid_client` (un secreto de cliente incorrecto) | Reintentado cada minuto; la sesión termina después de 10 minutos más                                                                                                                  |

Una sesión finalizada se rechaza en todos los lugares donde se acepta la cookie y se audita como `auth.oidc.session_ended` con `reason` y `sessionFingerprint`. Cuando un cambio de configuración finaliza varias sesiones a la vez, una fila lleva su `count` en lugar de una huella digital.

**Retraso en la revocación.** Un usuario eliminado del proveedor puede seguir usando el panel hasta la próxima verificación, es decir, hasta el intervalo. Si no se puede contactar al proveedor, o la pestaña solo está sondeando, el límite es el intervalo más 10 minutos. La duración normal de la sesión aún se aplica: este modo solo puede finalizar una sesión antes.

**Límites y efectos secundarios:**

- **Se requiere actualizar el token.** Si el proveedor no devuelve ninguno, el inicio de sesión falla con `oidc_error=no_refresh_token` en lugar de abrir una sesión que no se puede verificar. Algunos proveedores necesitan `offline_access` en `oidcScopes`. Dicho token puede sobrevivir a la propia sesión SSO del proveedor, por lo que cerrar sesión puede no finalizar la sesión OmniRoute. Establezca `oidcSessionRevalidationMinutes` más corto que la vida útil del token de actualización del proveedor; de lo contrario, cada cheque encuentra un token vencido y finaliza la sesión.
- **Los roles necesitan un token ID actualizado.** OpenID Connect permite que un proveedor lo omita. Luego, el final de la concesión aún se verifica y la lista de permitidos subject/verified-email actual se aplica al asunto y el correo electrónico verificado se guarda al iniciar sesión, pero no se nota una función eliminada. Un token ID actualizado que carece del reclamo o del correo electrónico verificado que lee su regla de admisión no lo pasa y la sesión finaliza.
- **Pestañas inactivas.** Una actualización puede contar como actividad en el proveedor. Solo abrir una página, o una solicitud dentro de un minuto de la entrada del puntero o del teclado, activa una. El panel indica la entrada con la cookie `omniroute_active` de corta duración, que no otorga nada. Una pestaña que se deja abierta sigue sondeando, pero se rechaza después del intervalo más 10 minutos. Cuando la persona regresa, se realiza la verificación y la sesión continúa si se aprueba. Después de un control fallido, ese plazo es definitivo.
- **Activar el modo** finaliza las sesiones OIDC existentes, porque no tienen ningún token de actualización almacenado. Las sesiones abiertas por una versión sin esta característica no tienen marca `oidc` y no se pueden diferenciar de las sesiones con contraseña: duran hasta el cierre de sesión, un cambio de contraseña o su vencimiento. Mientras uno se mantiene en uso, la renovación de la sesión deslizante adelanta su vencimiento, a menos que `DASHBOARD_SESSION_MAX_AGE_HOURS` establezca un límite absoluto más corto. Cambie la contraseña de administración para finalizarlos de una vez. Se rechaza activar el modo mientras el inicio de sesión con contraseña está deshabilitado, porque las sesiones OIDC existentes finalizan y el siguiente inicio de sesión dependería de que el proveedor devuelva un token de actualización.
- **Desactivar el modo** elimina todos los tokens de actualización almacenados. El cierre de sesión, el cambio de contraseña y el final de una sesión también los eliminan. Un registro caducado se elimina en la siguiente sesión de escritura o limpieza programada (cada 6 horas), lo que ocurra primero.
- **Cambiando `oidcIssuer` o `oidcClientId`** finaliza las sesiones afectadas en su siguiente control. El token nunca se envía al nuevo proveedor.
- **Cambiar la contraseña de administración** desde una sesión OIDC también cierra la sesión de ese navegador. Tiene que iniciar sesión nuevamente a través del proveedor.
- **El cierre de sesión es local.** Elimina el token almacenado pero no lo revoca en el proveedor.
- **Copias de seguridad.** Una copia de seguridad completa de la base de datos contiene los tokens cifrados, al igual que otras credenciales almacenadas. La parte JSON de una exportación no.

#### Inicio de sesión de dos factores TOTP opcional (#16619)

Inscrito desde Configuración → Seguridad; apagado hasta que el operador lo enciende (`src/server/auth/dashboardMfa.ts`).

- **Qué cubre:** inicio de sesión con contraseña (`POST /api/auth/login`, que luego necesita `POST /api/auth/mfa/verify`) y `omniroute connect` (`POST /api/cli/connect`, que rechaza un intercambio de contraseña únicamente y toma el código como `totp`).
- **Lo que no cubre:** El inicio de sesión OIDC / SSO (`/api/auth/oidc/callback`) no solicita el OmniRoute TOTP. Depende del segundo factor del proveedor de identidad, por lo tanto, aplique MFA en IdP si OIDC está habilitado.
- **Recuperación** (dispositivo perdido, no quedan códigos de recuperación o un factor que ya no se puede verificar, por ejemplo después de cambiar `STORAGE_ENCRYPTION_KEY` ):
  1. Reinicie el servidor con `OMNIROUTE_DISABLE_MFA=true`.
  2. En el propio host (loopback peer y loopback `Host`, como `http://localhost:20128`), inicie sesión con la contraseña. El segundo factor se omite únicamente para ese origen; todos los demás orígenes todavía necesitan el código.
  3. En Configuración → Seguridad → Desactivar, ingrese la contraseña y deje el código en blanco. `POST /api/auth/mfa/disable` acepta un cuerpo sin `code` sólo mientras la variable está configurada y la solicitud proviene del host; todavía requiere la sesión del panel y la contraseña actual, y se audita como `auth.mfa.disabled` con `secondFactor: "recovery_switch"`.
  4. Desarme `OMNIROUTE_DISABLE_MFA`, reinicie e inscríbase nuevamente si es necesario.

## Clases de ruta

`src/server/authz/types.ts` define tres clases; cualquier ruta que no pueda clasificarse de manera determinista vuelve a `MANAGEMENT`.

| Clase        | Descripción                                                                                                                                                     | Se requiere autenticación                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `PUBLIC`     | Rutas explícitamente seguras — inicio de sesión, cierre de sesión, estado, estado, arranque de incorporación.                                                   | Ninguno                                                                                     |
| `CLIENT_API` | Puntos finales de servicio de modelos — `/api/v1/*`, `/api/v1beta/*`, más alias `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Clave de portador cuando el indicador de función `REQUIRE_API_KEY` efectivo está habilitado |
| `MANAGEMENT` | Páginas del panel, configuración, proveedores, claves, puntos finales de administración y diagnóstico.                                                          | Sesión de panel OR Bearer con alcance `manage`                                              |

Algunas acciones `MANAGEMENT` son** solo operador** : una clave `manage` no es suficiente. Exportar credenciales almacenadas (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), restaurar una copia de seguridad sobre los datos activos (`POST /api/db-backups/import` incluyendo `dryRun=true`, `POST /api/db-backups` restaurar por id, `POST /api/settings/import-json`), destruir puntos de restauración (`DELETE /api/db-backups` cleanup y `PATCH /api/db-backups` porque la retención que persiste impulsa la poda automática después de cada copia de seguridad) requiere una sesión de panel, el asunto CLI local o un inicio de sesión deshabilitado. La emisión de un token de sincronización (`POST /api/sync/tokens`) y la acuñación de un token de acceso `admin` CLI (`POST /api/cli/tokens`) requieren una sesión de panel o el sujeto CLI local en cada modo de inicio de sesión. Las claves API de cualquier alcance y los tokens de acceso `oma_` no son credenciales de operador: obtienen `403` siempre que se requiere una. El cheque reside en `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Cambiar la configuración de inicio de sesión también es solo para el operador: `POST /api/settings/require-login` (establecer la contraseña de administración/alternar `requireLogin`) acepta solo esas credenciales una vez que existe una contraseña — la ventana de arranque de primera ejecución (aún sin contraseña) no ha cambiado — y una sesión del panel debe enviar `currentPassword` para reemplazar la contraseña o para desactivar el inicio de sesión (`403` cuando falta o es incorrecto, auditado como `settings.update_failed`). El CLI local y una instancia con el inicio de sesión deshabilitado mantienen la ruta de recuperación y pueden establecer una contraseña sin ella, ya que ambos están vinculados al host propietario del directorio de datos.

Una nueva contraseña finaliza las sesiones del panel y los tokens de sincronización emitidos antes. Al restaurar una copia de seguridad anterior, se recuperan la contraseña, las sesiones y los tokens de sincronización tal como estaban cuando se realizó.

## Tubería

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

Los encabezados internos confiables (definidos en `src/server/authz/headers.ts`) son** eliminado de las solicitudes entrantes** antes de la clasificación, los clientes — no pueden completar previamente `x-omniroute-auth-*` para hacerse pasar por un sujeto.

### Contratos de póliza

Cada clase de ruta tiene una política en `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — siempre devuelve `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extrae el portador y lo valida mediante `validateApiKey()`. Pasa a ser anónimo solo cuando el indicador de función `REQUIRE_API_KEY` efectivo está deshabilitado. El indicador efectivo se resuelve mediante `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), de modo que los indicadores de funciones del panel y las variables de entorno gobiernan `/api/v1/*`, `/api/v1beta/*` y los alias de manera consistente; Las fallas del solucionador fallan cerradas. Permite solicitudes de sesiones de panel en rutas API del cliente (incluido `/api/v1/models`, utilizado por el catálogo de modelos de panel). Cuando Entra ID SSO está habilitado, un portador que es estructuralmente un token de Entra (tres segmentos base64url, `RS*` alg, `kid`) es manejado por la rama SSO** antes** `validateApiKey()` y su veredicto es final — nunca pasa por la ruta de la clave API o la rama degradada a anónima, por lo que una interrupción del proveedor de identidad no puede convertirse en acceso abierto. Las claves estáticas API no se ven afectadas. Ver [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — acepta sesiones de panel, solicitudes internas de sincronización de modelos (comparadas con `/api/providers/[name]/(sync-models|models)`) o las omite por completo si `isAuthRequired()` devuelve false. Devuelve 403 (`AUTH_001`) cuando un token de portador está presente pero no es válido; en caso contrario, 401. También aplica los niveles de protección de rutas (LOCAL_ONLY / ALWAYS_PROTECTED) antes de cualquier rama de autenticación — Consulte [Niveles de protección de rutas](../security/ROUTE_GUARD_TIERS.md). Se puede acceder a las rutas LOCAL_ONLY en `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (hoy: `/api/mcp/`) desde un sistema sin bucle invertido cuando la clave portadora lleva el alcance `manage`/`admin` o el alcance `mcp:connect` estrecho (`hasMcpConnectOrManageScope`), o con una sesión de panel autenticada; todas las demás rutas LOCAL_ONLY siguen siendo de bucle invertido estricto independientemente del alcance.

Una política exitosa devuelve `AuthSubject` con `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Los controladores posteriores pueden leerlo a través de `assertAuth(request, "CLIENT_API")` en `src/server/authz/assertAuth.ts` en lugar de volver a ejecutar la lógica de autenticación.

## Lista de rutas públicas

`src/shared/constants/publicApiRoutes.ts` es la lista de permitidos explícita:

La lista se divide por **forma**, y esta división es fundamental (GHSA-74g9-q8f6-793h): un prefijo se
compara con `startsWith()`, por lo que también coincide con todas las rutas adyacentes que comparten
sus caracteres iniciales.
`/api/usage/om-usage` como prefijo marcaba `/api/usage/om-usage<anything>` como PÚBLICA, y Next resuelve
eso en `/api/usage/[connectionId]`: un controlador sin autenticación propia.

```ts
// Subárboles genuinos. Cada entrada DEBE terminar en "/" (verificado mediante una prueba unitaria).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // se trata como CLIENT_API en classify, no como "público sin autenticación"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Rutas individuales, coinciden EXACTAMENTE (con o sin una barra final).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // paso 2 del inicio de sesión para TOTP activado opcionalmente; necesita la cookie MFA-pending
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Rutas individuales de solo lectura que también aceptan la relajación del origen CORS.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Ruta individual de solo lectura SIN la relajación de CORS.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Las rutas de solo lectura son públicas **únicamente** para métodos seguros. Nota: `classifyRoute()` excluye `/api/v1/*` y `/api/v1beta/*` del resultado alternativo PUBLIC; esas rutas siempre son `CLIENT_API`, por lo que la política de claves Bearer sigue aplicándose.

## Añadir una ruta nueva

### Patrón 1 — Endpoint público de la API de cliente (autenticación Bearer)

Las rutas bajo `/api/v1/` y `/api/v1beta/` se clasifican automáticamente como `CLIENT_API`. El middleware aplica la comprobación Bearer; los controladores de rutas no necesitan repetirla, pero pueden leer el sujeto si resulta útil.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... lógica del controlador
}
```

### Patrón 2 — Endpoint de administración (sesión o Bearer + manage)

Use `requireManagementAuth()` de `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... lógica del controlador
}
```

`requireManagementAuth()` devuelve `null` si la operación tiene éxito o una `Response` de error JSON:

- 401 `AUTH_001` "Autenticación requerida" — no hay ninguna credencial
- 403 — Bearer no válido **o** Bearer presente, pero la clave carece del ámbito `manage` / `admin`

`hasManageScope(scopes)` devuelve true para `"manage"` o `"admin"`.

### Patrón 3 — Añadir a la lista de permitidos pública

Elija el conjunto según la forma, no por conveniencia. Una ruta individual debe incluirse en `PUBLIC_API_ROUTES_EXACT` (o en `PUBLIC_READONLY_CORS_API_ROUTES` si solo admite GET); únicamente un subárbol auténtico debe incluirse en `PUBLIC_API_ROUTE_PREFIXES`, y **debe terminar en `/`**. Incluir una sola ruta en la lista de prefijos también publica todas las rutas adyacentes que compartan sus caracteres iniciales, incluidos los elementos hermanos con segmentos dinámicos que se añadan posteriormente (GHSA-74g9-q8f6-793h). Actualice las pruebas unitarias en `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` y `tests/unit/authz/classify.test.ts`.

## Alcances

Tres espacios de nombres. Cada verificador lee solo sus propias cadenas. El lado a lado, que incluye por qué `manage` falla `scopeMatches` para `read:compression` y por qué un token de acceso `read` no puede `PATCH /api/keys/{id}`, es [Tres espacios de nombres de alcance](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Las claves API llevan una matriz `scopes` (almacenada como JSON en `api_keys.scopes`, consulte `src/lib/db/apiKeys.ts`).

### Alcance de la gestión

- `manage` / `admin` — `hasManageScope`. Acceso de portador a gestión de rutas API.
- `mcp:connect`, `self:usage`, `self:account-quota` y `policy:bypass-provider-quota` son ámbitos aditivos de coincidencia exacta. Se sientan afuera `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` abre solo la exclusión sin bucle invertido `/api/mcp/`.

### alcances de la herramienta MCP

Catálogo y reglas de coincidencia (cadena idéntica o un alcance otorgado que termina en `*`): [alcances de la herramienta MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` en `src/shared/constants/mcpScopes.ts` es el subconjunto escrito original, no el catálogo completo. La aplicación se ejecuta en `open-sse/mcp-server/scopeEnforcement.ts` después de que `resolveCallerScopeContext()` resuelve los alcances a partir de la información de autenticación MCP, los metadatos de solicitud o `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` lo activa globalmente ( `false` predeterminado), pero siempre se aplica para una persona que llama HTTP/SSE cuya clave API carece de `manage`/`admin` (ver `shouldForceScopeEnforcement()` en `open-sse/mcp-server/scopeEnforcement.ts`), independientemente de la bandera.

### Alcances de token de acceso

`read` / `write` / `admin` en tokens `oma_live_…`, clasificados por `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Esta clasificación se aplica únicamente a la credencial del token de acceso. Consulte [Autenticación de administración](../guides/MANAGEMENT-AUTH.md).

## Interruptor de autenticación requerida

`isAuthRequired()` en `src/shared/utils/apiAuth.ts` decide si se exige **cualquier** autenticación para una solicitud:

- `settings.requireLogin === false` → la autenticación está deshabilitada globalmente, excepto para el
  nivel siempre protegido (consulta [Niveles de protección de rutas](../security/ROUTE_GUARD_TIERS.md)) y las llamadas que entregan una
  credencial que acepta, las cuales necesitan la misma credencial que cuando el inicio de sesión está
  activado: emitir tokens de sincronización, generar tokens de acceso de CLI en cualquier ámbito y
  crear una clave de API con el ámbito `manage`/`admin`, conceder ese ámbito a una clave o regenerar o
  revelar una clave de ese tipo
  (`requireCredentialForManagementScopedKey()` en `src/lib/api/requireManagementAuth.ts`).
  Las claves de solo inferencia permanecen abiertas. La escritura de un indicador de función protegido
  (`REQUIRE_API_KEY`, los demás indicadores de Seguridad y los indicadores de SSRF / TLS / ámbito de MCP / sandbox
  enumerados en [Indicadores de funciones](../reference/FEATURE_FLAGS.md#rest-api)) y el guardado de la configuración de enmascaramiento de PII
  (`PUT /api/settings/pii`) también siguen necesitando una credencial.
- No hay ninguna contraseña configurada **ni** ninguna variable de entorno `INITIAL_PASSWORD` → el modo de
  arranque permite el asistente de incorporación y las solicitudes de loopback, pero las solicitudes de red
  expuestas siguen necesitando credenciales. Excepción: la escritura de un indicador de función protegido y
  el guardado de la configuración de enmascaramiento de PII (`PUT /api/settings/pii`) necesitan una
  credencial incluso desde loopback, por lo que el loopback por sí solo no es suficiente en esos casos.
- Cualquier error de la base de datos → se deniega el acceso de forma predeterminada (seguro por defecto).

La aplicación de claves de API del cliente utiliza `isRequireApiKeyEnabled()` en `src/shared/utils/featureFlags.ts`, no una lectura directa de `process.env.REQUIRE_API_KEY`. Esto es importante para las instancias implementadas: alternar `REQUIRE_API_KEY` en Panel → Indicadores de funciones almacena una anulación en la base de datos y afecta inmediatamente a `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` y otras comprobaciones de autenticación de la API del cliente que comparten este helper. Si no se puede leer el almacén de indicadores de funciones, la autenticación de la API del cliente deniega el acceso de forma predeterminada y exige una clave.

## Cambio incompatible — v3.8.0

Los endpoints `/api/v1/agents/tasks/*` y `/api/resilience/model-cooldowns` **ahora requieren autenticación de gestión** (commit `588a0333`). Los clientes que anteriormente enviaban una clave de API normal sin el ámbito `manage` reciben `403`. Migración: asigne el ámbito `manage` a la clave en el panel API Keys o utilice una sesión iniciada en el panel.

## Cambio de comportamiento — v3.8.2

`/api/mcp/*` (el servidor MCP remoto) sigue siendo LOCAL_ONLY de forma predeterminada, pero ahora acepta solicitudes que no sean de loopback cuando el encabezado `Authorization: Bearer <api-key>` incluye el ámbito `manage`. La excepción se habilita explícitamente para cada ruta mediante `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` en `src/server/authz/routeGuard.ts`; el prefijo LOCAL_ONLY relacionado `/api/cli-tools/runtime/*` intencionadamente NO permite esta excepción porque puede generar subprocesos arbitrarios. Las solicitudes anónimas a `/api/mcp/*` que no sean de loopback siguen devolviendo `403 LOCAL_ONLY`; el comportamiento predeterminado de cualquier ruta LOCAL_ONLY nueva continúa siendo estrictamente de loopback. Consulte [Niveles de protección de rutas](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Pruebas

- Pruebas unitarias: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Lista de permitidos pública: `tests/unit/public-api-routes.test.ts`.
- Ejecución específica: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Depuración

El canal siempre marca las respuestas con:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Para solicitudes autenticadas, los encabezados de solicitud ascendentes (del lado del controlador) también incluyen:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Utilice `assertAuth(req, expectedClass)` dentro de los controladores — arroja `AuthzAssertionError` con el código `AUTHZ_NOT_INITIALIZED` si se omitió el middleware (útil para detectar regresiones de configuración en las pruebas).

## Véase también

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — marcador de autenticación por endpoint
- [COMPLIANCE.md](../security/COMPLIANCE.md) — registro de auditoría de eventos de autenticación
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tres espacios de nombres de ámbitos y catálogo de ámbitos de herramientas MCP
- Código fuente: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

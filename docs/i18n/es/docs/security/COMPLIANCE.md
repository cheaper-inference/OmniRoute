# Compliance & Audit (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Fuente de la verdad:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registra acciones administrativas, eventos de autenticación, cambios en el ciclo de vida de las credenciales del proveedor e invocaciones de herramientas MCP en tablas de auditoría respaldadas por SQLite. Esta página cubre lo que se registra, dónde reside, cuánto tiempo se conserva, cómo las claves API pueden cancelar su suscripción y cómo consultar los datos.

La implementación se encuentra en `src/lib/compliance/index.ts` (T-43 — "Controles de cumplimiento") y `src/lib/compliance/providerAudit.ts`. Las escrituras de auditoría nunca se generan: ante cualquier falla, la llamada se procesa silenciosamente para que el registro de auditoría no pueda interrumpir el flujo de solicitudes principal.

## Qué se registra

### Eventos de auditoría administrativa (`audit_log`)

Cada llamada a `logAuditEvent({ action, actor, target, details, ... })` produce una fila. Las cadenas de acción siguen un patrón `domain.verb` (o `domain.verb.outcome`). Los tipos de acciones en el árbol confirmados incluyen:

| Acción                               | Fuente                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Cada entrada captura `action`, `actor` (el valor predeterminado es `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` y `timestamp`. Las claves confidenciales (`apiKey`, `accessToken`, `refreshToken`, `password`, cualquier cosa que coincida con `*token`/`*secret`/`*apikey`, etc.) se redactan de forma recursiva en `"[redacted]"` antes de escribir la fila.

Las filas `api_key.auth.touch` registran lecturas de descubrimiento y metadatos de clave API exitosas (GET/HEAD) que nunca llegan al registro de solicitudes: qué clave, cuándo y la ruta normalizada, fusionadas y limitadas a 1000 filas. Se omiten las claves con `noLog` y la clave de entorno. La dirección IP y el agente de usuario de la persona que llama se agregan solo cuando el indicador de función `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` está activado (desactivado de forma predeterminada).

### llamadas a la herramienta MCP (`mcp_tool_audit`)

Cada invocación de la herramienta MCP escribe una fila hasta `open-sse/mcp-server/audit.ts`. Esquema (de `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Columna          | Notas                                            |
| ---------------- | ------------------------------------------------ |
| `id`             | autoincremento                                   |
| `tool_name`      | identificador de herramienta MCP                 |
| `input_hash`     | sha256 de entrada (no hay carga útil almacenada) |
| `output_summary` | resumen breve y truncado                         |
| `duration_ms`    | tiempo de pared                                  |
| `api_key_id`     | llamador (anulable)                              |
| `success`        | `1` / `0`                                        |
| `error_code`     | código de error del terminal en caso de falla    |
| `created_at`     | marca de tiempo ISO                              |

### Registros de solicitud/uso

Se trata de telemetría operativa (no estrictamente de auditoría administrativa), pero comparten el mismo proceso de retención:

- resumen de uso por solicitud de `usage_history` —
- `call_logs` — registro completo por solicitud (sujeto al límite de fila, ver más abajo)
- Registro de tráfico de proxy `proxy_logs` — (sujeto a límite de fila)
- Registro de solicitudes detallado heredado de `request_detail_logs` — (aún podado si está presente)

## Esquema de almacenamiento

`audit_log` se crea de forma diferida mediante `ensureAuditLogSchema()` la primera vez que se utiliza:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Se crean índices para `timestamp`, `action`, `actor`, `resource_type`,
`status` y `request_id`. Las columnas que falten en bases de datos heredadas se añaden mediante
`ALTER TABLE` cuando es necesario.

## Retención y limpieza

Los controles ambientales para la retención de registros y los límites de filas son:

| var.env                     | Por defecto | Se aplica a                                      |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | Adorno de tapa de fila para `call_logs`          |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | Adorno de tapa de fila para `proxy_logs`         |

Tanto el inicio como la limpieza programada del historial de uso utilizan `retention.usageHistory`, ampliado según sea necesario para cubrir las ventanas de límite de uso activo. Si el pase de inicio no puede leer esa política, omite la eliminación del historial de uso.

`cleanupExpiredLogs()` ejecuta el pase de retención. Se programa después del inicio del servidor desde `src/instrumentation-node.ts` sin esperarlo, por lo que el inicio no espera a que se recupere y elimine un gran trabajo pendiente `usage_history` vencido. El pase se ejecuta en segundo plano un UTC día por declaración y produce rendimientos entre días (el resumen y la eliminación de cada día aún se ejecutan sincrónicamente en SQLite), y el pase de retención programado se serializa detrás de él en lugar de superponerse. Cada ejecución registra un evento de auditoría `compliance.cleanup` con los recuentos de eliminación por tabla, y el pase del historial de uso registra una línea de progreso por día eliminado. El recorte del registro de proxy se realiza por lotes (`BATCH_SIZE = 5000`) para evitar bloqueos de escritura prolongados. Las filas `call_logs` caducadas y las filas por encima del límite `call_logs` se eliminan 500 a la vez. El pase cede al bucle de eventos después de cada uno de estos lotes, por lo que las solicitudes se atienden en el medio.

La limpieza manual del historial de solicitudes es independiente de la retención. La página Registros de solicitudes llama `POST /api/settings/purge-request-history`, que elimina `call_logs`, `request_detail_logs` heredado y artefactos de solicitud locales en `${DATA_DIR}/call_logs/`.

Los valores predeterminados se definen en `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Exclusión voluntaria `noLog` (por clave API )

Las claves API se pueden marcar para que no se registre su tráfico de llamadas descendentes. La bandera reside en la tabla `api_keys` (`no_log INTEGER DEFAULT 0`) y se refleja en un conjunto en memoria para búsquedas de rutas activas.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Ayudantes (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — alternar la entrada en memoria
- `isNoLog(apiKeyId)` — verificado en la ruta de solicitud; recurre a una lectura en caché de 30 s desde `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, separado por comas) — precargado en la memoria configurada al arrancar; útil cuando no se puede alternar la columna directamente

Los eventos de auditoría administrativa (inicio de sesión, cambios de proveedor, llamadas a herramientas MCP, etc.) son** no** afectado por `noLog` — solo se excluye el registro de tráfico por solicitud.

### Exclusión voluntaria por solicitud (`x-omniroute-no-log`)

Un cliente puede optar por una única solicitud de inferencia fuera de la persistencia de la carga útil sin crear una clave dedicada. Envíe `x-omniroute-no-log: true` en la solicitud (`1` y `yes` también se aceptan, no distinguen entre mayúsculas y minúsculas). Se aplica a todas las rutas de la familia de chat que pasan por el controlador de chat: Finalizaciones de chat, Respuestas, Mensajes, Finalizaciones y la ruta compatible con Gemini. La fila del registro de llamadas todavía se escribe con su marca de tiempo, modelo, proveedor, estado, duración y recuento de tokens, pero se omiten `request_body`, `response_body`, resúmenes de solicitudes y artefactos de canalización.

El encabezado es ORed con el indicador de clave: una clave sin registro permanece sin registro independientemente del encabezado, y el encabezado no puede volver a habilitar el registro para una clave sin registro. El encabezado se elimina antes de que la solicitud se reenvíe en sentido ascendente.

Este encabezado hace** no** deshabilite la extracción de memoria o el caché semántico. Envíe `x-omniroute-no-memory: true` y `x-omniroute-no-cache: true` junto con él cuando la solicitud tampoco deba conservar el contenido en esos subsistemas.

## REST API

| Punto final                 | Método | Descripción                                                   | autenticación |
| --------------------------- | ------ | ------------------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET`  | Entradas de auditoría de administración paginadas con filtros | gestión       |
| `/api/mcp/audit`            | `GET`  | Entradas de auditoría de la herramienta MCP paginadas         | (abierto)     |
| `/api/mcp/audit/stats`      | `GET`  | Estadísticas agregadas de auditoría MCP                       | (abierto)     |

Hoy no se envía ningún punto final de exportación CSV para exportar — desde el panel o consultar la base de datos SQLite directamente.

### Consultando `/api/compliance/audit-log`

Parámetros de consulta admitidos (todos opcionales, todos usan coincidencia `LIKE %value%` para filtros de texto):

- `action`, `actor`, `target`, `resourceType` (o `resource_type`), `status`, `requestId` (o `request_id`)
- `from` / `since`, `to` / `until` — ISO marcas de tiempo, o una fecha sola (`YYYY-MM-DD`). Una fecha sola comienza a medianoche UTC en `from` / `since` e incluye todo ese día, en UTC, en `to` / `until`
- `limit` ( `50` predeterminado, `1` mínimo, `500` máximo)
- `offset` ( `0` predeterminado, `10_000` máximo)

La respuesta es una matriz JSON. Los metadatos de paginación se devuelven en los encabezados: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Panel

El panel expone los datos de auditoría en **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). La página tiene dos pestañas:

- **Cumplimiento** (`ComplianceTab.tsx`): eventos de auditoría administrativa de
  `/api/compliance/audit-log`. Permite filtrar por tipo de evento, gravedad (info / warning
  / critical, derivada de la acción y el estado) e intervalo de fechas. La gravedad se
  calcula en el lado del cliente a partir de las cadenas de acción y estado.
- **MCP** (`McpAuditTab.tsx`): auditoría de herramientas MCP de `/api/mcp/audit`, con
  filtros por nombre de herramienta y éxito/error.

Ambas pestañas usan paginación con tamaños de página de `50` (cumplimiento) y `25` (MCP).

## Funciones auxiliares para credenciales de proveedores

`src/lib/compliance/providerAudit.ts` proporciona funciones auxiliares de estructuración utilizadas por las
rutas de gestión de proveedores cuando emiten eventos de credenciales:

- `summarizeProviderConnectionForAudit(connection)`: elimina `apiKey`,
  `accessToken`, `refreshToken`, `idToken` y
  `providerSpecificData.consoleApiKey` antes de que la instantánea de la conexión se
  escriba en `details`.
- `getProviderAuditTarget(connection)`: compone una cadena estable
  `"<provider>:<name|id>"` para el campo `target`.
- `extractProviderWarnings(...payloads)`: analiza las respuestas de los proveedores en busca de
  advertencias de políticas/seguridad (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) y
  muestra hasta 5 coincidencias, cada una truncada a 400 caracteres.

## Prácticas recomendadas

- Marque con `noLog: true` las claves de API que gestionen PII (datos legales, médicos, etc.).
- Ajuste `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` para cumplir su
  política de retención. Los valores predeterminados de 7 días son conservadores.
- Exporte la tabla de auditoría fuera de la plataforma (`sqlite3 dump`) con la frecuencia
  que requiera su programa de cumplimiento; no existe un sistema de archivado integrado.
- Supervise los recuentos de `auth.login.failed` y `auth.login.locked` para detectar
  ataques de fuerza bruta.
- Al añadir nuevos endpoints administrativos, llame a `logAuditEvent({ ... })` con una cadena de acción
  estable `domain.verb.outcome` y pase el contexto de la solicitud mediante
  `getAuditRequestContext(request)` para que la IP y el `requestId` se capturen
  automáticamente.

## Véase también

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — enmascaramiento de PII, inyección de prompts
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — catálogo y ámbitos de las herramientas de MCP
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referencia completa de variables de entorno
- Código fuente: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

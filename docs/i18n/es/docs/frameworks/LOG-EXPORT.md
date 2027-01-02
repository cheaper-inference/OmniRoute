# Log export (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/LOG-EXPORT.md) · 🇪🇹 [am](../../../am/docs/frameworks/LOG-EXPORT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/LOG-EXPORT.md) · 🇦🇿 [az](../../../az/docs/frameworks/LOG-EXPORT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/LOG-EXPORT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/LOG-EXPORT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/LOG-EXPORT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/LOG-EXPORT.md) · 🇩🇰 [da](../../../da/docs/frameworks/LOG-EXPORT.md) · 🇩🇪 [de](../../../de/docs/frameworks/LOG-EXPORT.md) · 🇬🇷 [el](../../../el/docs/frameworks/LOG-EXPORT.md) · 🇪🇪 [et](../../../et/docs/frameworks/LOG-EXPORT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/LOG-EXPORT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/LOG-EXPORT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/LOG-EXPORT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/LOG-EXPORT.md) · 🇮🇱 [he](../../../he/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/LOG-EXPORT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/LOG-EXPORT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/LOG-EXPORT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/LOG-EXPORT.md) · 🇮🇩 [id](../../../id/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/LOG-EXPORT.md) · 🇮🇹 [it](../../../it/docs/frameworks/LOG-EXPORT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/LOG-EXPORT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/LOG-EXPORT.md) · 🇰🇭 [km](../../../km/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/LOG-EXPORT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/LOG-EXPORT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/LOG-EXPORT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/LOG-EXPORT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/LOG-EXPORT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/LOG-EXPORT.md) · 🇲🇲 [my](../../../my/docs/frameworks/LOG-EXPORT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/LOG-EXPORT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/LOG-EXPORT.md) · 🇳🇴 [no](../../../no/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [or](../../../or/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/LOG-EXPORT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/LOG-EXPORT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/LOG-EXPORT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/LOG-EXPORT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/LOG-EXPORT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/LOG-EXPORT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/LOG-EXPORT.md) · 🇱🇰 [si](../../../si/docs/frameworks/LOG-EXPORT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/LOG-EXPORT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/LOG-EXPORT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/LOG-EXPORT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/LOG-EXPORT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [te](../../../te/docs/frameworks/LOG-EXPORT.md) · 🇹🇭 [th](../../../th/docs/frameworks/LOG-EXPORT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/LOG-EXPORT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/LOG-EXPORT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/LOG-EXPORT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/LOG-EXPORT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/LOG-EXPORT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/LOG-EXPORT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/LOG-EXPORT.md)

---

Exportación continua e incremental de los registros de llamadas de OmniRoute a un almacén de análisis externo.

La pestaña Registros del panel conserva el historial de solicitudes en SQLite (`call_logs`), limitado por
la rotación y la retención. La exportación de registros envía el mismo conjunto de registros de forma programada para que pueda conservarse más tiempo que
la base de datos local y combinarse con otros datos. BigQuery es el primer destino; la
canalización se basa en un registro, por lo que se pueden añadir más destinos.

---

## 1. Cómo funciona

```
server (decrypt + validate config, reconcile cursor)
  → start IPC → isolated exportChild OS process
    → read-only storage.sqlite → shared call-log query/mapping
      → async artifact hydration → destination prepare()/send()
        → batch IPC → server persists cursor → ack IPC
          → next batch; done IPC → server records success
```

- **Cronograma** — un trabajo cron `JobRegistry`, `log_export`, por defecto `0 * * * *` (cada hora, UTC). Registrado en `src/lib/initCloudSync.ts`; anulable con `OMNIROUTE_LOG_EXPORT_CRON`. Cada garrapata drena cada** activado** destino, secuencialmente.
- **Cursor** — SQLite implícito de `call_logs.rowid`, persistido por destino en `log_export_destinations.cursor_row_id`. `timestamp` no es deliberadamente el cursor: las personas que llaman pueden proporcionar su propio valor, por lo que se puede escribir una solicitud lenta después de una más rápida que comenzó más tarde, y un cursor de marca de tiempo la omitiría.
- **procesamiento por lotes** — `batch_size` filas por solicitud (predeterminado 500), `max_rows_per_run` filas por ejecución (predeterminado 10000), por lo que una gran acumulación de pedidos se agota en varios ticks en lugar de bloquear uno.
- **Entrega** — el cursor avanza sólo después de que `send()` se resuelve. Un lote fallido deja el cursor donde estaba, por lo que se vuelven a intentar las mismas filas en la siguiente ejecución. La garantía es al menos una vez más la deduplicación del lado de destino, no es cierta exactamente una vez: BigQuery codifica cada fila por la identificación del registro de llamadas, que respeta con el mejor esfuerzo posible dentro de su propia ventana de deduplicación.
- **guardia de superposición** — el cron tick y `POST .../run` pueden activarse juntos. Un destino que ya se está agotando se omite en lugar de drenarse dos veces (`skipped: true` en el resultado de la ejecución), por lo que una ejecución simultánea no puede volver a enviar un lote ni escribir el cursor al revés.
- **Recuperación de purga** — si `cursor_row_id` termina por encima de `MAX(rowid)` (se purgó toda la tabla y se reiniciaron los rowids), el corredor rebobina hasta 0 en lugar de quedarse ciego permanentemente.

### Corredor aislado y límites.

Cada destino ejecutado en Node inicia un proceso secundario OS independiente y de corta duración (`child_process` con IPC, no `worker_threads`). Las lecturas del cuerpo, la carga útil JSON parsing/serialization, el destino `prepare()` y la red de destino I/O se ejecutan allí, no en el bucle de eventos del servidor. Sólo mensajes de configuración y pequeños mensajes de progreso cruzan IPC; Los registros exportados nunca regresan al servidor. La tarea cron y la ruta Ejecutar ahora mantienen el mismo resultado público y se superponen.

El niño abre el `DATA_DIR/storage.sqlite` resuelto del servidor de solo lectura usando `node:sqlite`, con `busy_timeout=5000` y `query_only=ON`. No importa DB singleton y no realiza migraciones, copias de seguridad ni actualizaciones SQLite. La contabilidad de artefactos Missing/corrupt (incluido el artefacto corrupto UPDATE) permanece solo en la ruta de detalles del panel. Ambas rutas comparten un solucionador de detalles puro; La exportación utiliza lecturas del sistema de archivos asíncrono y el mismo artefacto → legado en línea → disco heredado → sin orden de resolución. Una ejecución toma una instantánea del ID de fila de inserción máximo cuando el niño abre su lector; las inserciones posteriores esperan la siguiente ejecución. Este es un límite de inserción, no una transacción SQLite de larga duración: los escritores y puntos de control WAL permanecen libres durante las esperas de la red. Updates/deletions de filas existentes no están congelados por este límite.

Después de cada lote aceptado, el niño espera un reconocimiento. El servidor primero mantiene el cursor con `advanceLogExportCursor` y luego envía `ack`; ningún siguiente lote comienza antes. Una falla de envío, una falla o un tiempo de espera agotado registran una falla sin avanzar ese lote. Los lotes previamente reconocidos permanecen comprometidos; como máximo se puede reenviar el lote no confirmado. El éxito se registra solo después de que `done` y una salida secundaria limpia. Las fallas terminan al niño con SIGTERM, escalando a SIGKILL después de 500 ms, y el corredor espera el cierre del proceso.

| variable de entorno                           | Por defecto | Objetivo                                    |
| --------------------------------------------- | ----------- | ------------------------------------------- |
| `OMNIROUTE_LOG_EXPORT_RUN_TIMEOUT_MS`         | 900000      | Límite de reloj de pared por destino        |
| `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB` | 1024        | Límite de espacio antiguo de Child V8 en MB |

Los valores Invalid/non-positive/non-integer utilizan los valores predeterminados. La configuración del montón no es un límite total RSS ; lotes muy grandes aún pueden agotar la memoria secundaria y fallar la ejecución de manera segura. El valor predeterminado 1024 MB deja espacio para el lote predeterminado de 500 filas de artefactos 512 KiB con cuerpos habilitados, incluida la serialización JSON fragmentada en bytes de BigQuery. No hace que un lote de cuerpos de 10000 filas sea seguro. El agotamiento del montón V8 registra un error procesable: reducir el tamaño del lote o aumentar `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB`; el cursor permanece en el último lote reconocido. Los cuerpos históricos inline/disk no están cubiertos por el límite de artefactos modernos. Los operadores deben presupuestar RSS por separado, especialmente dentro de contenedores con memoria limitada.

El niño hereda solo el `DATA_DIR`, `NODE_ENV`, `TZ` explícito (resolución de tiempo local del nombre de archivo heredado), `ELECTRON_RUN_AS_NODE` cuando está presente y las siguientes entradas salientes: `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, `NO_PROXY` (y sus formas minúsculas), `OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`. Un despachador Undici global comparte la resolución de proxy de entorno puro y las reglas de omisión del host local del servidor, incluido `NO_PROXY`; no importa `proxyFetch.ts` ni sus banderas DB/feature. Las credenciales de proxy se eliminan de los resultados reenviados y de los errores registrados. Las credenciales de destino viajan solo en un mensaje inicial IPC, nunca en argv ni en el entorno; El reenvío output/error tiene prefijo y está desinfectado. Solo `ExperimentalWarning` está deshabilitado en los argumentos ejecutivos secundarios para evitar que se repitan las advertencias SQLite de Node en cada ejecución de cron; otros tipos de advertencia permanecen visibles.

Los módulos de destino deben poder importarse sin dependencias Next.js/server-only. La implementación BigQuery existente ya cumple con ese contrato. Las cachés de tokens de acceso duran solo para la ejecución secundaria, no para todas las ejecuciones. El nodo es el tiempo de ejecución admitido (motores `package.json` ). Existe una ruta de compatibilidad con Bun de mejor esfuerzo y no compatible (`bun:sqlite` en `src/lib/db/core.ts` /adaptadores y `Dockerfile.bun`), por lo que las exportaciones no deben interrumpirse bajo ella. Bajo Bun, las exportaciones conservan la ruta anterior en el proceso y emiten una advertencia única: el aislamiento heap/timeout secundario no está disponible. Utilice Node para aislamiento de bucle de eventos y OOM.

Cuando `includeBodies` está habilitado, prefiera una cadencia de nivel de minutos como `OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"` en lugar de acumular una acumulación de carga útil por hora. Los límites de lotes y filas aún limitan cada ejecución. El inicio del proceso se paga por destino y por ejecución; esto intercambia un pequeño costo inicial por el aislamiento del bucle de eventos del servidor, no una reducción del uso total CPU.

### Cargas útiles (indicaciones y finalizaciones)

De forma predeterminada, la exportación solo incluye los campos de resumen de los Registros.** lista** muestra. Encendiendo** Exportar mensajes y respuestas** (`includeBodies`) envía adicionalmente lo que los registros** detalle** El panel muestra para cada llamada:

| Campo                            | lo que contiene                                                              |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `request_body` / `response_body` | Las cargas útiles de las llamadas a medida que las muestra el panel          |
| `pipeline_route_decision`        | Qué objetivo y modelo eligió el enrutador                                    |
| `pipeline_client_request`        | La solicitud sin procesar exactamente como la envió el cliente.              |
| `pipeline_openai_request`        | Después de la traducción a la forma interna OpenAI                           |
| `pipeline_provider_request`      | Como se envía realmente en sentido ascendente, en el dialecto del proveedor. |
| `pipeline_provider_response`     | La cruda respuesta aguas arriba                                              |
| `pipeline_client_response`       | Lo que se devolvió a la persona que llamó                                    |
| `pipeline_error`                 | Detalle de error a nivel de canalización para una llamada fallida            |
| `bodies_truncated`               | Verdadero cuando cualquier campo anterior presiona `maxBodyBytes`            |

Este es un contenido rápido, por lo que es** desactivado por defecto** y deliberadamente una elección por destino. Lo que se envía es lo que muestra el panel, porque export y `getCallLogById` comparten resolución detallada. La redacción ocurre cuando se registra una llamada, no cuando se exporta:

- **Cartas credenciales:** campos como `api_key`, `authorization` y `password` se almacenan como `[REDACTED]`. Una clave pegada en un mensaje es texto, no un campo, por lo que se almacena tal como se escribe.
- **Datos personales:** almacenado como recibido por defecto. Con `PII_RESPONSE_SANITIZATION` activado, en `redact` (el modo predeterminado) o en el modo `block`, los tipos seleccionados en** Panel de control → Configuración → Seguridad → PII enmascaramiento** están enmascarados en solicitudes y respuestas. `PII_REDACTION_ENABLED` por sí solo no es suficiente: enmascara la solicitud enviada al proveedor, mientras que la solicitud tal como la envió el cliente y las respuestas se almacenan tal como se recibieron. Activar una bandera no cambia las llamadas que ya están registradas.
- **Claves sin registro:** una llamada realizada con una clave `noLog` API no almacena ninguna carga útil, por lo que no hay nada que exportar.

Las cargas útiles se leen por fila desde el artefacto del sistema de archivos, por lo que la hidratación solo se ejecuta para los destinos que la solicitaron. Un artefacto faltante o corrupto exporta su resumen con cargas útiles nulas en lugar de fallar el lote y bloquear el cursor.

`maxBodyBytes` (predeterminado 262144) limita cada campo. Las cargas útiles más largas son** truncado en lugar de eliminado** — un mensaje recortado todavía responde "lo que se preguntó" — y la fila está marcada con `bodies_truncated`. Los deltas transmitidos fragmento a fragmento no se exportan; la respuesta ensamblada ya está en `pipeline_provider_response` y `pipeline_client_response`.

---

## 2. Archivos

| Componente                                     | Ubicación                                    |
| ---------------------------------------------- | -------------------------------------------- |
| Contrato de destino                            | `src/lib/logExport/types.ts`                 |
| Registro                                       | `src/lib/logExport/registry.ts`              |
| Gestión de secretos                            | `src/lib/logExport/secrets.ts`               |
| Ejecutor (IPC del proceso padre)               | `src/lib/logExport/runner.ts`                |
| Ciclo de vida del proceso                      | `src/lib/logExport/childRunner.ts`           |
| Punto de entrada del proceso hijo              | `src/lib/logExport/exportChild.ts`           |
| Apertura en modo de solo lectura               | `src/lib/db/logExportReadOnly.ts`            |
| Consulta y mapeo compartidos                   | `src/lib/usage/callLogExportQueries.ts`      |
| Resolución de detalles                         | `src/lib/usage/callLogDetailResolver.ts`     |
| Proyección de la API                           | `src/lib/logExport/presenter.ts`             |
| Destino BigQuery                               | `src/lib/logExport/destinations/bigquery.ts` |
| Autenticación con cuenta de servicio de Google | `src/lib/logExport/googleServiceAccount.ts`  |
| Origen del registro de llamadas                | `src/lib/usage/callLogExportSource.ts`       |
| Persistencia                                   | `src/lib/db/logExportDestinations.ts`        |
| Tarea cron                                     | `src/lib/jobs/logExportJob.ts`               |
| Capa REST                                      | `src/app/api/log-export/`                    |
| Página del panel                               | `src/app/(dashboard)/dashboard/log-export/`  |

Esquema: `src/lib/db/migrations/170_log_export_destinations.sql`.

---

## 3. API REST

Todas las rutas requieren autenticación de administración (`requireManagementAuth`). Los secretos nunca se devuelven:
un secreto almacenado se devuelve como el literal `__stored__`, y enviar ese valor en una actualización
conserva la credencial almacenada.

Crear o actualizar un destino cuyo tipo declare un secreto **requiere
`STORAGE_ENCRYPTION_KEY`**. Sin ella, `encrypt()` deja pasar el valor sin cifrarlo ni avisar, por lo que la escritura se
rechaza con un código 400 en lugar de guardar una credencial en SQLite en texto plano (la misma protección que
aplica el webhook de Telegram).

| Método   | Ruta                                     | Propósito                                                                               |
| -------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| `GET`    | `/api/log-export/types`                  | Tipos de destino y su lista de campos de configuración                                  |
| `GET`    | `/api/log-export/destinations`           | Listar destinos (con los secretos ocultos)                                              |
| `POST`   | `/api/log-export/destinations`           | Crear un destino                                                                        |
| `GET`    | `/api/log-export/destinations/{id}`      | Consultar un destino                                                                    |
| `PUT`    | `/api/log-export/destinations/{id}`      | Actualizar nombre / activación / configuración / procesamiento por lotes                |
| `DELETE` | `/api/log-export/destinations/{id}`      | Eliminar                                                                                |
| `POST`   | `/api/log-export/destinations/{id}/test` | Comprobar credenciales sin escribir nada                                                |
| `POST`   | `/api/log-export/destinations/{id}/run`  | Procesar los registros pendientes ahora, con el mismo flujo que la ejecución programada |
| `GET`    | `/api/log-export/status`                 | Estado de cron, ejecuciones recientes y registros pendientes por destino                |

`GET /api/log-export/types` es lo que permite que la interfaz sea genérica: el formulario del panel se genera a partir de
los descriptores de campos devueltos, por lo que añadir un nuevo destino no requiere cambios en la interfaz.

---

## 4. Destino de BigQuery

Claves de configuración (`type: "bigquery"`):

| Clave                | Notas                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `projectId`          | Proyecto de GCP que contiene el conjunto de datos                                                                                             |
| `datasetId`          | `[A-Za-z0-9_]+`                                                                                                                               |
| `tableId`            | `[A-Za-z0-9_]+`                                                                                                                               |
| `location`           | Solo se usa cuando hay que crear el conjunto de datos (valor predeterminado: `EU`)                                                            |
| `serviceAccountJson` | Clave de la cuenta de servicio. Secreto: cifrado en reposo, nunca se devuelve                                                                 |
| `autoCreate`         | Crea el conjunto de datos o la tabla que falten; añade condicionalmente columnas anulables de evidencia de uso (valor predeterminado: `true`) |

La cuenta de servicio necesita `bigquery.tables.updateData` en la tabla de destino, además de
`bigquery.datasets.create` / `bigquery.tables.create` cuando `autoCreate` está activado.
Actualizar una tabla existente para añadir los dos campos anulables de evidencia de uso también
requiere `bigquery.tables.update`. Si falta algún permiso, la exportación falla sin avanzar su
cursor.

Un lote configurado es una unidad de **cursor**, no una unidad HTTP: `send()` lo divide en
llamadas insertAll de como máximo 500 filas, por lo que un `batch_size` grande no puede superar
el límite de 10 MB de solicitudes de BigQuery. Los estados transitorios (408/429/500/502/503/504)
se reintentan hasta tres veces con retroceso exponencial, reutilizando los mismos insertIds; los
errores de autenticación y de esquema se producen en el primer intento, en lugar de consumir la
ejecución.

Una tabla creada hace unos instantes todavía no es visible para el endpoint de streaming, que
responde con 404 durante unos segundos. Ese 404 se reintenta, pero **solo cuando esta ejecución
creó la tabla**; una tabla que realmente falta sigue provocando un fallo inmediato. Ten en cuenta
que volver a crear una tabla con un nombre que se eliminó recientemente hace que BigQuery rechace
las inserciones de streaming durante varios minutos; esto es una propiedad de eliminar y volver a
crear, así que es preferible usar un nombre de tabla nuevo en lugar de eliminarla y añadirla de
nuevo.

**Un fallo parcial llega como HTTP 200 con un `insertErrors[]` no vacío.** Se trata como un fallo
y se produce una excepción, lo que impide que el cursor avance más allá de las filas que BigQuery
nunca aceptó; `tests/unit/log-export-bigquery.test.ts` fija este comportamiento.

El transporte es REST puro: una aserción RS256 autofirmada se intercambia por un token de acceso en
`https://oauth2.googleapis.com/token`, y después las filas se envían a `tabledata.insertAll`. No
se incluye ningún SDK de Google. Los tokens de acceso se almacenan en caché en el proceso por
(cuenta de servicio, ámbito).

La tabla creada contiene una columna por cada campo de la pestaña Logs, además de `exported_at`, y
está diseñada para la forma en que realmente se consultan los registros de llamadas:

- **Particionada por día en `timestamp`**, de modo que una consulta limitada por fecha solo
  analiza esos días.
- **Agrupada por `api_key_name`, `provider`, `model`, `status`** (en ese orden), de modo que el
  filtrado por quién lo ejecutó, adónde se envió o si falló, poda bloques dentro de cada
  partición. BigQuery permite como máximo cuatro columnas de agrupación y el orden importa: un
  filtro solo por `api_key_name` poda bloques, pero un filtro solo por `status` no lo hace.
- **Retención opcional de particiones** mediante `partitionExpirationDays` (0 conserva todo),
  aplicada cuando se crea la tabla.

Ambos ajustes se aplican en el momento de la creación. Una tabla existente conserva el diseño que
ya tiene, así que apunta el destino a un nuevo id de tabla si quieres adoptarlos.

`tests/unit/log-export-bigquery.test.ts` comprueba que el mapeador y el esquema de la tabla se
mantengan sincronizados, de modo que una nueva columna de registros de llamadas no pueda
descartarse silenciosamente durante la exportación.

Los lotes se dividen según **el número de filas y los bytes serializados**. El número de filas por
sí solo no es suficiente cuando se exportan cargas útiles: 500 filas que contienen prompts pueden
ocupar decenas de megabytes, e insertAll rechaza una solicitud de más de 10 MB. Los fragmentos se
cierran al llegar a 500 filas o a 9 MB, lo que ocurra primero.

---

## 5. Destino de trazas OTLP/HTTP

La configuración usa `type: "otlp-http"`. Se trata de una exportación programada respaldada por
cursor de registros de llamadas persistidos, no del sumidero de eventos de enrutamiento en vivo
de mejor esfuerzo en `open-sse/services/routing/otel.ts`. No lee ni cambia las variables de
entorno, los temporizadores ni los búferes de ese sumidero. Habilitar ambos puede producir dos
tipos independientes de spans; use el ámbito de instrumentación `omniroute.log-export` para
distinguir estos spans de registros de llamadas.

| Clave                    | Valor predeterminado / propósito                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `endpoint`               | URL completa de trazas HTTP(S) obligatoria; no se añade el sufijo `/v1/traces`                             |
| `headers`                | Líneas opcionales `Name: value` u objeto JSON de cadenas; cifradas                                         |
| `requestHeaderAllowlist` | Vacía (desactivada); nombres/prefijos de encabezados del cliente que se capturarán como atributos del span |
| `serviceName`            | `omniroute`; recurso `service.name`                                                                        |
| `langfuseMapping`        | `false`; añade atributos de generación/sesión/usuario de Langfuse                                          |
| `identity`               | `pseudonymous`, `keyName` o `none`                                                                         |
| `paths`                  | `/v1/chat/completions`, `/v1/responses`, `/v1/messages`                                                    |
| `timeoutMs`              | `30000` por intento HTTP                                                                                   |
| `environment`            | Sin establecer; `langfuse.environment` opcional                                                            |

El panel genérico representa estos campos. `paths` acepta una matriz de API o un área de texto
con rutas exactas separadas por saltos de línea/comas. Las incrustaciones, el reranking y otras
rutas se omiten salvo que se permitan explícitamente. Las filas omitidas siguen avanzando el
cursor; los contadores `exported`/`exportedTotal` del runner existente cuentan las filas de
origen procesadas, incluidas las filas filtradas, no los spans aceptados. El filtrado se realiza
en el proceso hijo, sin cambiar el contrato de IPC/cursor.

La validación de URL usa el helper sin DB `parseAndValidateNonMetadataUrl` de
`src/shared/network/outboundUrlGuard.ts`: la política `block-metadata`. Tiene las mismas
comprobaciones incondicionales de metadatos/protocolo/credenciales incrustadas que el validador
de webhooks, con las URL privadas permitidas, pero permite deliberadamente destinos localhost/LAN
sin una anulación global de la feature flag. Esto permite endpoints de Langfuse, Phoenix, Tempo y
Collector autohospedados, incluidos los endpoints HTTP privados. Los hosts de metadatos de la
nube siempre se bloquean. No se siguen las redirecciones, por lo que un collector no puede
redirigir las credenciales a otro host. Al igual que el guard de URL léxico existente, esto no
fija la resolución DNS; configure únicamente hosts controlados por el operador. Prefiera HTTPS
cuando el endpoint no esté en una red de confianza.

### Carga útil y entrega

OTLP/HTTP JSON (`ExportTraceServiceRequest`, `Content-Type: application/json`) transporta un
span CLIENT por cada fila permitida, con el nombre de su ruta de solicitud exacta. La
denominación de las rutas distingue Chat Completions, Responses y Messages sin incrustar datos
del modelo o de identidad en el nombre del span. Los atributos del recurso incluyen
`service.name` y `service.version` del paquete.

El registrador normal de intentos de chat
(`open-sse/handlers/chatCore/attemptLogging.ts`) escribe
`duration = Date.now() - startTime` al completarse y no proporciona una marca de tiempo;
`saveCallLogOperation` en `src/lib/usage/callLogs.ts` establece de forma predeterminada la marca
de tiempo en el momento de la escritura (finalización). Por tanto, la exportación establece el
final en la marca de tiempo de la fila y el inicio en final − duración (milisegundos, convertidos
a nanosegundos decimales). Las marcas de tiempo históricas proporcionadas por el invocador
también se conservan como el tiempo final; no existe un discriminador por fila entre inicio y
finalización. Una duración nula se convierte en cero. Las marcas de tiempo no válidas o ausentes
hacen que falle el lote en lugar de crear spans no deterministas. `ttftMs` admite valores nulos y
se asigna a `omniroute.ttft_ms`.

Los atributos incluyen `gen_ai.operation.name="chat"`, proveedor, modelo solicitado/de
respuesta, tokens de entrada/salida, tokens opcionales de lectura/creación de caché y de
razonamiento, estado HTTP, combinación, origen de caché, etiqueta de sesión e identificador de
correlación. Los valores enteros y las marcas de tiempo de OTLP son cadenas decimales; las
cadenas, los booleanos y los números fraccionarios usan sus variantes de valor OTLP nativas. Los
spans de error tienen estado ERROR y un mensaje de estado saneado. El registro canónico no tiene
la URL del host ascendente, por lo que `server.address` se omite en lugar de identificar
incorrectamente al collector como el servidor del modelo. El coste no se exporta.

Solo `includeBodies=true` hidrata el contenido. Con `langfuseMapping=false`,
`gen_ai.input.messages` / `gen_ai.output.messages` contienen el JSON saneado del cuerpo de
solicitud/respuesta tal como lo almacena OmniRoute (canonizado cuando se puede analizar), no una
matriz de mensajes semconv reformateada. Los cuerpos recortados/no JSON permanecen como texto
sin procesar. Con `langfuseMapping=true`, los cuerpos se emiten únicamente como
`langfuse.observation.input` / `langfuse.observation.output`; los atributos
`gen_ai.*.messages` se omiten para que cada cuerpo se envíe una sola vez. Ambos modos heredan
`maxBodyBytes` de la ruta de hidratación existente;
`omniroute.bodies_truncated=true` marca el recorte.
Este destino no añade instantáneas de canalización adicionales ni lecturas de artefactos sin
sanear; la captura opcional de encabezados de solicitud usa la instantánea de cliente hidratada
existente que se describe a continuación. Use una cadencia de nivel de minutos, como
`OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"`, al exportar cuerpos, en lugar de acumular un
retraso de una hora.

### Encabezados de solicitud del cliente opcionales

La captura de encabezados está **desactivada de forma predeterminada**. Establezca
`requestHeaderAllowlist` en la configuración del destino y habilite **Export prompts and
responses** (`includeBodies: true` en el destino). La lista de permitidos acepta una matriz de
API o un área de texto con nombres separados por saltos de línea/comas:

```json
{
  "requestHeaderAllowlist": ["User-Agent", "X-Project", "X-OmniRoute-Meta-*"]
}
```

Los nombres coinciden sin distinguir entre mayúsculas y minúsculas y de forma exacta, a menos que un único `*` terminal seleccione un prefijo no vacío del nombre de encabezado. Se rechazan `*` independientes, comodines incrustados y nombres de encabezado HTTP no válidos. Hay como máximo 64 selectores, cada uno con un nombre o prefijo de como máximo 256 bytes ASCII. Esta configuración es independiente de `headers`, que autentica el exportador con el recopilador.

La captura solo lee `pipeline_client_request`, rellenado a partir de `clientRawRequest` (o `clientRequest` heredado) de la canalización detallada guardada. Nunca recurre a los encabezados de solicitud del proveedor. El registro detallado de la canalización debe haberse habilitado cuando se registró la solicitud. Con `includeBodies` deshabilitado, o si el JSON de la instantánea del cliente falta, está dañado o está recortado, no se emiten atributos de encabezado. Aumentar `maxBodyBytes` puede evitar que la instantánea se recorte durante la exportación; no puede restaurar detalles que nunca se guardaron. Se ignora una instantánea de más de 1 MiB o que contenga más de 256 entradas de encabezado. La exportación existente de solicitudes/respuestas continúa habilitada junto con la captura de encabezados; la lista de permitidos no proporciona un modo de hidratación exclusivo para encabezados.

Los valores seleccionados se convierten en matrices de cadenas OTLP `http.request.header.<full lowercase header name>`, incluso cuando contienen una sola cadena. Por ejemplo, `X-OmniRoute-Meta-Team: example-team` se convierte en `http.request.header.x-omniroute-meta-team` con `{"arrayValue":{"values":[{"stringValue":"example-team"}]}}`. Se conserva todo el prefijo: estos son encabezados ordinarios, sin análisis de campos de negocio ni conversión a `omniroute.metadata.*` / metadatos de Langfuse. `langfuseMapping` no cambia la semántica de los encabezados. Un `User-Agent` seleccionado con un único valor también establece el escalar estándar `user_agent.original`. Las comas dentro de un valor no se separan. Las variantes que solo difieren en mayúsculas y minúsculas se combinan en el orden de las entradas guardadas; cualquier variante no válida hace que se omita todo ese encabezado. Los atributos se ordenan por nombre en minúsculas.

`Authorization`, `Proxy-Authorization`, `Cookie`, `Set-Cookie`, los encabezados de clave de API, los nombres que contienen marcadores de autenticación, token, secreto, contraseña o credencial, y las credenciales internas de la puerta de enlace siempre se excluyen, aunque estén seleccionados o parcialmente enmascarados en el almacenamiento. Los patrones de credenciales conocidos reutilizan el detector de credenciales compartido; los marcadores de redacción se omiten, no se exportan como valores seguros. Solo se aceptan cadenas y matrices de cadenas no vacías; no se convierten números ni objetos. Los nombres no válidos, las claves de prototipos, los caracteres de control (excepto la tabulación horizontal) y el Unicode malformado se ignoran sin hacer que falle el lote ni reflejar su contenido en los errores.

Cada intervalo captura como máximo 32 encabezados, 16 valores por encabezado, 4096 bytes UTF-8 por valor y 16384 bytes UTF-8 totales entre los nombres y valores de encabezado capturados. Los encabezados demasiado grandes o no válidos se omiten por completo, no se recortan. La selección es una decisión de privacidad del operador: los nombres que parecen seguros aún pueden contener datos personales, y estos límites y detectores no son un sistema general de eliminación de PII.

### Límites de entrega

Las solicitudes están limitadas a 500 intervalos y 4 MiB de JSON UTF-8, incluido el sobre. Cada intervalo permitido se comprueba en cuanto al tamaño antes de la primera solicitud de un lote de cursor. Si un intervalo individual supera el límite, no se envía ninguna parte de ese lote y se produce un error con indicaciones para reducir `maxBodyBytes`; no se descarta silenciosamente. La comprobación previa conserva únicamente referencias a registros y recuentos de bytes, descartando cada intervalo/JSON temporal; los intervalos se reconstruyen para fragmentos acotados en lugar de mantener una segunda copia serializada del lote. Los errores HTTP 408/429/5xx, los fallos de red y los tiempos de espera reciben como máximo tres intentos, con retroceso exponencial de 250/500 ms. Los segundos de `Retry-After` o las fechas HTTP pueden ampliar el retraso hasta 5 segundos. Otros estados fallan inmediatamente. El rechazo parcial de OTLP 2xx también genera un error en lugar de confirmar un intervalo perdido; se aceptan confirmaciones JSON vacías o válidas, con un límite de lectura de respuesta de 64 KiB.

Los errores contienen únicamente hechos propios del exportador: el estado HTTP, la clase de reintento, los intentos y los recuentos de intervalos enviados, o un texto fijo de fallo de confirmación/red. Los cuerpos de respuesta del recopilador, los recuentos de éxito parcial y los encabezados de respuesta nunca se copian en errores, registros ni el panel. Un lote fallido o aceptado parcialmente no se confirma: el destino muestra Fallando con ese estado, el cursor permanece en el último lote confirmado y la siguiente ejecución vuelve a enviar las mismas filas. Los estados permanentes continúan fallando hasta que se corrige el recopilador o la configuración. Usa los propios registros del recopilador para consultar los detalles de la respuesta. Los resúmenes de errores del registro de llamadas conservan su redacción independiente.
`prepare()` no aprovisiona nada; Test publica exactamente `{"resourceSpans":[]}` e informa del estado HTTP sin escribir intervalos del registro de llamadas.

Los identificadores de traza y de intervalo son los primeros 32/16 dígitos hexadecimales de SHA-256 sobre
`"omniroute.trace\\0" + callLogId` y `"omniroute.span\\0" + callLogId`. Los reenvíos llevan
identificadores idénticos. Esto no garantiza la deduplicación: algunos backends, incluida la ingesta de Langfuse v4, no deduplican intervalos con el mismo identificador. Un bloqueo o un fallo parcial de un fragmento puede reenviar como máximo el lote de cursor no confirmado; todo ese lote puede duplicarse, no solo su último fragmento HTTP. Ten en cuenta esta compensación al elegir el tamaño del lote de cursor.

### Ejemplo de Langfuse

Configura estos campos para una instancia de Langfuse autohospedada:

```json
{
  "endpoint": "https://langfuse.example.com/api/public/otel/v1/traces",
  "headers": "Authorization: Basic <base64-of-public-key:secret-key>",
  "serviceName": "omniroute",
  "langfuseMapping": true,
  "identity": "pseudonymous",
  "environment": "production"
}
```

Construye localmente el valor de Authorization como Base64 de la cadena literal `public-key:secret-key`
(por ejemplo, con `Buffer.from(publicKey + ":" + secretKey).toString("base64")`).
No pegues credenciales reales en registros, capturas de pantalla ni incidencias. La asignación establece automáticamente
`x-langfuse-ingestion-version: 4`; Authorization todavía se proporciona en `headers`.
Tanto los encabezados como la sal de identidad generada utilizan el mecanismo existente de campos secretos cifrados y los marcadores de posición de API; se requiere `STORAGE_ENCRYPTION_KEY`.

La asignación añade el tipo/modelo de generación, detalles de uso en JSON (entrada/salida/total y claves de caché disponibles), instantáneas de entrada/salida en JSON, nivel ERROR/DEFAULT, mensaje de estado sanitizado, nombre de la traza, id de sesión, entorno opcional y
`langfuse.observation.metadata.<key>` filtrable para el proveedor, el modelo solicitado, la ruta, la combinación, el origen de la caché y el estado. `langfuse.observation.completion_start_time` está en formato ISO 8601 al
inicio + TTFT solo cuando se conoce el TTFT y está dentro de la duración. No se envían atributos de coste.

Los modos de identidad se aplican a `langfuse.user.id`:

- `pseudonymous` (predeterminado): HMAC-SHA256 del id interno de la clave de API con una sal aleatoria de 32 bytes por destino. La sal se genera al crearse si no existe, se cifra como `identitySalt`, nunca se devuelve y se conserva durante las ediciones. Los ids sin procesar de las claves nunca se incluyen en los atributos de los spans. Recrear o rotar la sal de un destino cambia las identidades.
- `keyName`: el nombre configurado de la clave de API, revelando intencionadamente esa etiqueta del operador.
- `none`: sin id de usuario. Las etiquetas de sesión se siguen exportando cuando están presentes; estos modos no anonimizan el contenido arbitrario de los prompts ni las etiquetas de sesión/correlación proporcionadas por el operador.

### Iniciar sin un backfill

Solo al crear, habilita **Iniciar desde la posición actual (omitir registros existentes)** o pasa
`startFromCurrentPosition: true` en el nivel superior de la carga útil de la API de creación. Esto inicializa
`cursor_row_id` con el rowid máximo actual de los registros de llamadas conservados mediante los asistentes de cursor existentes, sin una migración. El valor predeterminado es false (cursor 0 y backfill del historial conservado).
No es una configuración para restablecer el cursor durante una actualización.

La adición compartida de `ttftMs` también añade una columna anulable `ttft_ms` al mapeador de BigQuery
y al esquema de la nueva tabla: la prueba del esquema requiere que cada campo de registro canónico tenga una columna. Las tablas existentes siguen exportándose sin cambios: `prepare()` lee el esquema de la tabla y omite únicamente `ttft_ms` cuando esa columna no está presente. Añade la columna INT64 anulable para obtener el TTFT
en la siguiente ejecución, o usa una tabla nueva. La columna TTFT opcional no activa una actualización del esquema. Las columnas de evidencia de uso
siguen el flujo de compatibilidad condicional y opt-in que se indica a continuación; los demás campos de fila mantienen una comprobación estricta del esquema.

---

## 6. Añadir un destino

1. Crea `src/lib/logExport/destinations/<name>.ts` que exporte un `LogExportDestinationType`:
   un `configSchema` de Zod, un array descriptor `fields` para la interfaz de usuario, `secretFields` y una
   función `createClient(config)` que devuelva `test()` / `prepare()` / `send(records)`.
2. Añádelo al array `DESTINATIONS` en `src/lib/logExport/registry.ts`.
3. Escribe pruebas en `tests/unit/`.

Ese es todo el cambio: la persistencia, la tarea cron, la capa REST, el cifrado de secretos y el
formulario del panel consultan el registro.

Dos reglas para un destino nuevo:

- `send()` **debe lanzar una excepción** ante un fallo parcial. Resolver la promesa significa «el destino tiene estas filas»,
  y el cursor avanza más allá de ellas de forma permanente.
- Un destino que acepte una URL proporcionada por el usuario debe validarla mediante
  `parseAndValidateWebhookUrl` (`src/shared/network/outboundUrlGuardPolicy.ts`) antes de realizar la solicitud,
  del mismo modo que lo hacen los webhooks. BigQuery no lo necesita: sus hosts son constantes.

---

## 7. Operación

- **Panel**: Integraciones → Exportación de registros. Añade un destino, ejecuta **Probar** para comprobar las credenciales
  sin escribir filas y, después, actívalo.
- **Pendientes**: cada tarjeta de destino muestra las filas pendientes y el cursor; `GET
/api/log-export/status` devuelve las mismas cifras, además de las últimas 20 ejecuciones del trabajo.
- **Un destino que falla no hace fallar a los demás**: el resumen de la ejecución registra el estado de cada destino
  en `last_status` / `last_error`, y el historial de ejecuciones conserva el resultado agregado.
- **Eliminar un destino elimina su cursor.** Si se vuelve a añadir, comienza desde el registro de llamadas conservado
  más antiguo, lo que vuelve a enviar filas que el destino quizá ya tenga. En BigQuery, el `insertId` de cada fila
  absorbe esto únicamente dentro de la ventana de deduplicación propia de BigQuery, por lo que es preferible desactivar
  un destino en lugar de eliminarlo.

### Compatibilidad del esquema de evidencias de uso

Las nuevas tablas de BigQuery incluyen `usage_evidence` anulable (STRING que contiene JSON) y
`usage_estimated` (BOOL). Con `autoCreate` habilitado, una tabla existente solo puede recibir
estas columnas anulables que falten. El exportador conserva el esquema existente completo, incluidos los metadatos de los campos,
y envía un PATCH condicional mediante el `etag` devuelto. Un cambio simultáneo en el esquema hace que falle la exportación en lugar de sobrescribirlo;
la siguiente ejecución vuelve a leer la tabla.

Con `autoCreate` deshabilitado, añade tú mismo estas columnas antes de exportar registros
con evidencias de uso. La ausencia de metadatos del esquema o del `etag`, o una actualización fallida, también impide las inserciones que contienen evidencias. El cursor de exportación no avanza tras ese fallo y las evidencias nunca se descartan silenciosamente. La retención de registros locales se sigue aplicando mientras una exportación está bloqueada, así que resuelve el fallo antes de que caduquen las filas de origen conservadas.

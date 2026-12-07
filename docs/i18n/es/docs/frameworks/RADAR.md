# Radar Free-Model Catalog (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Fuente de verdad:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Límite de evidencia del servicio alojado:** las reglas del lado del servidor descritas aquí se verificaron el
> 2026-09-01 contra el servidor de Radar intencionadamente privado en la revisión exacta
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Esa implementación no se distribuye en
> este repositorio OSS; la disponibilidad alojada sigue siendo un estado operativo independiente.

Radar es un **complemento opcional** que superpone un catálogo firmado y recién seleccionado de
modelos gratuitos sobre la línea base de la versión (`FREE_MODEL_BUDGETS` en
`open-sse/config/freeModelCatalog.data.ts`). Existe porque el panorama del nivel gratuito cambia
más rápido que el ritmo de publicación: los proveedores añaden, reducen o descontinúan cuotas
gratuitas entre versiones, y el catálogo de referencia solo puede actualizarse cuando se publica
una nueva versión.

El catálogo de la versión está disponible sin marcar una estrella en GitHub. Radar actualiza los
límites y el estado al leer los datos, y puede añadir modelos recién descubiertos entre versiones.
Los operadores pueden ocultar y restaurar modelos localmente. Consulta [Reglas de combinación de la
superposición en tiempo de lectura](#read-time-overlay-merge-rules).

---

## Estado de entrega

| Área                  | Comportamiento del cliente                                                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catálogo firmado      | `RADAR_ENABLED` expone Radar. La activación voluntaria inicia descargas del lado del servidor con verificación Ed25519, almacenamiento en caché local y sobrescrituras de modelos en tiempo de lectura. |
| Enlaces de referencia | Un feed firmado por separado proporciona enlaces fijos y campañas con su propio calendario de actualización.                                                                                            |
| Promociones           | Un feed firmado proporciona la página de Promociones. Las tarjetas muestran el importe, las condiciones, las fechas y el estado de verificación.                                                        |
| Intel                 | Un feed firmado por separado proporciona clasificaciones, actualidad del catálogo y movimiento del catálogo. La página de Radar enlaza a Intel cuando hay una caché disponible.                         |
| CLI                   | Los comandos `omniroute radar status` y `omniroute radar sync` utilizan la API local.                                                                                                                   |

---

## Lector de anuncios públicos

El lector genérico de anuncios es independiente del indicador de funcionalidad Radar. La página de inicio del
panel y el visor de Changelog obtienen el archivo público `news.json` del repositorio mediante una solicitud
`GET` simple a `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). No envían ninguna configuración de Radar,
solicitud, configuración del proveedor, registro de uso ni estado de descarte local.

`news.json` utiliza el esquema cerrado v2 implementado por `parseNewsPayload()`:

- `schemaVersion: 2` y una colección `items[]` acotada;
- valores de anuncio `id` estables y únicos;
- campos `active` y `publishedAt` explícitos, con formato ISO;
- texto en inglés obligatorio, con texto localizado opcional;
- enlaces HTTPS opcionales sin credenciales y un icono incluido en la lista de permitidos;
- selección de los anuncios activos más recientes primero, alternativa regional al inglés y descarte local por ID.

El analizador acepta temporalmente la antigua forma singular `{ active, title, message, ... }` para que
las bifurcaciones antiguas puedan migrar sin que se interrumpa la vista de Changelog. Los feeds no válidos
no tienen efecto. La entrada de lanzamiento de Radar se publica con `active: false`; cambiarla a `true`
es una acción de lanzamiento independiente posterior a la combinación y al despliegue, y no cambia
`RADAR_ENABLED` ni la activación opcional independiente de la sincronización del feed.

### Gravedad y caducidad (v3, activación opcional)

Con el indicador de funcionalidad `ANNOUNCEMENT_SEVERITY_ENABLED` activado (desactivado de forma predeterminada),
el lector también entiende una representación v3 del mismo canal, publicada en
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` en `src/shared/utils/releaseNotes.ts`). Con el indicador
desactivado, el panel solo lee `news.json`, exactamente como se indicó anteriormente, y nunca solicita
el archivo v3.

`parseSeverityNewsPayload()` valida el esquema cerrado v3:

- `schemaVersion: 3`, los mismos campos de elemento que v2, además de una `severity` obligatoria con valor `info`, `warning`
  o `critical`, y un `expiresAt` opcional (fecha y hora ISO posteriores a `publishedAt`);
- una entrada `critical` debe incluir `expiresAt`; no existe ningún modal bloqueante, sino que una entrada crítica
  es un banner resaltado que se puede descartar;
- los mismos límites que en v2: identificadores únicos, enlaces HTTPS sin credenciales, un icono incluido en la lista de permitidos
  y texto en inglés obligatorio.

Reglas de lectura (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- la solicitud v3 es un `GET` sin credenciales, con un límite de tamaño (64 KiB) y un límite de tiempo (5 s);
- un feed v3 válido tiene autoridad, incluso si está vacío, por lo que una retirada publicada en v3 no vuelve a mostrar una
  entrada de v2; un archivo v3 no disponible, demasiado grande o no válido vuelve a usar `news.json`;
- v2 y la antigua forma singular mantienen su comportamiento y se leen como `info`;
- una entrada está visible mientras `publishedAt <= now < expiresAt`; el panel vuelve a evaluar en el siguiente
  instante de publicación o caducidad (`nextNewsTransitionMs()`), de modo que un anuncio con límite de tiempo desaparece de una
  página abierta sin necesidad de recargarla ni de realizar una nueva solicitud;
- la página de inicio muestra un anuncio, ordenado por gravedad y después por fecha, omitiendo los identificadores descartados
  (el descarte se mantiene por ID); la pestaña de noticias de Changelog conserva el orden cronológico e indica la gravedad de cada entrada.

El archivo v3 debe mantener los mismos identificadores y el mismo estado de activación que `news.json` (las entradas de Radar
siguen teniendo `active: false`); `tests/unit/news-feed-contract.test.ts` lo garantiza.

---

<a id="flag-radar_enabled-default-off"></a>

## Marca: `RADAR_ENABLED` (pantallas habilitadas de forma predeterminada; sincronización opcional)

La marca de funcionalidad `RADAR_ENABLED` muestra las pantallas de Radar de forma predeterminada
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, categoría `policies`,
`defaultValue: "true"`). Las descargas del feed requieren un consentimiento independiente.

**Cuando la marca está deshabilitada explícitamente:**

- Las lecturas y escrituras de la API de Radar devuelven `404` antes de la autenticación, incluidos
  los endpoints locales de estado del modelo.
- Las páginas de catálogo, combinaciones, ofertas e Intel de Radar muestran `notFound()`.
  La configuración guiada muestra un mensaje de marca deshabilitada cuando intenta cargar un proveedor.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) devuelve la línea base sin modificar:
  el mismo número de entradas, los mismos valores, cada entrada etiquetada con
  `origin: "baseline"` — y nunca lee la caché del feed.
- Cada módulo de sincronización devuelve `{ status: "disabled" }` antes de ponerse en contacto con el servicio del feed.

---

## La sincronización de datos es una opción independiente — el compromiso de privacidad

La opción de participación en la sincronización se almacena en `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migración `136_radar_cache_settings.sql`). `syncRadar()` comprueba la marca y el consentimiento antes de contactar con el servicio de feeds:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Antes de activar la opción, el programador permanece inactivo, el catálogo sirve la línea base de la versión y los lectores de feeds retienen los datos y metadatos almacenados en caché.

Cuando la marca y la opción de participación están activadas, la sincronización del lado del servidor descarga los feeds de Radar publicados mediante HTTPS. La solicitud del catálogo utiliza `x-omniroute-radar-schema: 2`. Los usuarios que autohospedan pueden publicar un artefacto v1 firmado por separado para los clientes que omitan el encabezado de esquema.

El servicio de feeds ve la IP de origen. Si autorizas el [desbloqueo por estrella](#star-unlock), OmniRoute envía el token de GitHub a Radar únicamente para verificar la estrella. Envía el pase almacenado, que contiene tu ID de usuario y tu nombre de inicio de sesión de GitHub, con cada sincronización del catálogo, las promociones, las ofertas o Intel. Las solicitudes de estado y referencias no incluyen ningún pase.

La sincronización de Radar nunca envía prompts, respuestas, conversaciones, credenciales de proveedores, tráfico de modelos, tiempo de actividad, latencia ni configuración de proveedores locales. OmniRoute verifica cada respuesta de feed antes de almacenar su contenido en caché. Consulta el [modelo de seguridad](#security-model).

El programador comprueba el catálogo, las ofertas heredadas e Intel aproximadamente una vez al día. Para estos feeds, una versión coincidente puede renovar `fetchedAt` sin reemplazar el contenido almacenado en caché. Las referencias y las promociones tienen ventanas de vigencia de seis horas. Las referencias también pueden actualizarse al leerlas. Desactivar la sincronización borra las cachés de feeds firmados, el pase de estrella y el token de GitHub. Las anulaciones de modelos locales se conservan.

---

## Reglas de acceso y seguridad mostradas antes de la activación

El panel inactivo muestra las reglas de acceso y privacidad de la sincronización antes del botón de activación. Consulta [Desbloqueo de estrellas](#star-unlock) para conocer las reglas de acceso del servidor de feeds. Las promociones con una fecha de finalización caducan en el momento indicado en el feed.

---

## Activación de extremo a extremo y configuración guiada

1. Abra `/dashboard/radar` y seleccione **Mantener el catálogo actualizado**, o acepte
   las actualizaciones en vivo en `/dashboard/free-tiers`. Ambas acciones guardan el consentimiento con
   `POST /api/radar/settings` y `{ optIn: true }`.
2. Deje que la página sincronice el catálogo o seleccione **Sincronizar ahora** y, a continuación, confirme
   la versión y la hora de obtención mostradas. Un `GET /api/radar/status` autenticado muestra la activación y
   el estado de la caché de cada fuente. `POST /api/radar/sync-all` puede actualizar todas las fuentes.
3. Abra `/dashboard/radar/setup?provider=<provider>` y siga la guía de configuración del proveedor. Guarde la conexión a través del panel de Proveedores, vuelva a Radar y seleccione **Probar conexión**.
4. Abra `/dashboard/radar/combos` cuando haya conexiones de proveedores compatibles activas.
   Revise la familia sugerida y cree una combinación.
5. Vuelva a cargar Radar y la página de configuración para confirmar que la activación, el catálogo en caché y
   la conexión del proveedor persisten.

## Enlace privado al panel de administración

`RADAR_ADMIN_URL` añade opcionalmente **Radar Admin ↗** inmediatamente después del elemento de
Radar visible para el usuario en la sección Costes de la barra lateral. Deliberadamente no tiene
ningún valor predeterminado: cuando la variable no está definida o no es válida, la barra lateral
estática, la paleta de comandos y la pantalla de personalización de la barra lateral no contienen
ningún elemento de administración ni ninguna URL privada.

El valor se resuelve en el servidor y se transmite mediante la respuesta autenticada para gestión de
`GET /api/settings` únicamente a una sesión autenticada del panel, o al propietario de confianza
del loopback durante un arranque local sin inicio de sesión. La autenticación de CLI, de servicios
internos y de claves de API con ámbito de gestión no lo recibe. El navegador vuelve a validar la
respuesta antes de materializar el enlace externo, que se abre con `noopener noreferrer`.

Usa una URL de túnel HTTPS o de tailnet sin credenciales. El protocolo HTTP sin cifrado solo se
acepta para un reenvío SSH al loopback, como `http://127.0.0.1:9351`; otros esquemas, credenciales
incrustadas, URL con formato incorrecto y destinos HTTP remotos fallan de forma segura y dejan la
navegación inactiva.

---

## Modelo de seguridad

### Firma Ed25519 sobre bytes exactos

La carga útil del feed está firmada con Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifica la firma sobre el** bytes de respuesta exacta** recibida a través del cable — la carga útil nunca se vuelve a serializar antes de la verificación, por lo que una recodificación byte por byte no puede invalidar u omitir silenciosamente la verificación de firma. El error de verificación (`invalid_signature`) cancela la sincronización antes de que la carga útil se analice o almacene en caché.

### Rotación + de clave pública fijada

Las claves públicas de verificación están fijadas en `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). La clave que firma hoy es lo primero, y una clave de reserva fuera de línea ya está fijada después de ella, por lo que una rotación no espera a que el cliente la libere. Un feed verifica cuándo una clave fijada acepta su firma. Al rotar, la nueva clave de firma pasa al frente y la anterior permanece hasta que se hayan vuelto a firmar todas las fuentes almacenadas en caché. `RADAR_FEED_PUBKEY` reemplaza toda la matriz, por lo que una bifurcación no hereda la clave de reserva.

### Anulaciones de entorno compatibles con fork

Dos variables de entorno permiten que las bifurcaciones y los autohospedadores apunten al cliente a su propio feed en lugar del servicio OmniRoute predeterminado. — consulte [Cómo autohospedar un feed](#how-to-self-host-a-feed) a continuación:

| var                 | Objetivo                                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Anula la base de alimentación URL ( `https://radar.omniroute.online` predeterminado).                           |
| `RADAR_FEED_PUBKEY` | Anula la clave pública fijada (base64-DER SPKI o PEM), reemplazando la matriz incorporada con esta única clave. |

### Versión piso

`syncRadar()` compara el `version` firmado de un catálogo descargado con la versión almacenada en caché. `compareVersions()` lee `YYYY.MM.DD.n` un componente numérico a la vez. Una versión superior reemplaza el caché. Una versión anterior o igual devuelve `{ status: "stale" }` y la carga útil almacenada en caché permanece. Esto evita que un punto final de alimentación comprometido o mal configurado haga retroceder a un cliente a una carga útil más antigua. Una versión igual servida con el mismo nivel aún renueva `fetchedAt`.

Dos casos de compatibilidad reemplazan el caché en el piso o debajo de él:

- Un catálogo servido como `community` reemplaza un catálogo `live` almacenado en caché, incluso cuando su versión es anterior.
- Un catálogo de esquema v2 reemplaza un catálogo de esquema v1 almacenado en caché con la misma versión y nivel de servicio.

### Dos fechas y por qué se mantienen ambas

Un feed almacenado en caché contiene dos fechas distintas, y confundirlas es el objetivo de conservar ambas:

| Campo         | viene de                          | Respuestas                                               |
| ------------- | --------------------------------- | -------------------------------------------------------- |
| `generatedAt` | el cuerpo de alimentación firmado | cuantos años tiene** datos** es                          |
| `fetchedAt`   | el reloj de esta instalación      | cuando esta instalación confirmó por última vez el caché |

Un feed obtenido hace unos minutos puede contener cifras de semanas de antigüedad, por lo que `fetchedAt` por sí solo no puede decirle a un operador si la superposición está más actualizada que la línea de base en la que se encuentra. Ambos persisten en `radar_feed_cache`, los devuelve `getRadarCatalog().meta` y los informa por separado `GET /api/radar/status`. Una fila almacenada en caché antes de que existiera la columna `generated_at` (migración 163) se vuelve a leer como `null` — desconocido permanece desconocido en lugar de tomar prestado el tiempo de recuperación. `radar_referrals_cache` ha mantenido su propio `generated_at` desde la migración 142.

La versión anterior compara `version`, no ninguna fecha.

El tablero muestra `Last fetched`. Las ofertas y los cachés de Intel almacenan solo `fetchedAt`, por lo que sus entradas en `GET /api/radar/status` omiten `generatedAt`.

### Validación de esquema

Los bytes descargados se analizan y validan con `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, un esquema Zod ).** después** verificación de firma. Una discrepancia en el esquema devuelve `{ status: "invalid_schema" }` y el caché no se modifica. La carga útil almacenada en caché se vuelve a validar de manera defensiva en cada lectura (`getRadarCatalog()`) — una fila de caché dañada o editada manualmente vuelve a la línea base en lugar de ser entregada.

### Límite de tamaño de respuesta (10 MB)

`syncRadar()` impone una** Tapa dura de 10 MB** en el cuerpo de respuesta del feed — el feed firmado es un documento JSON de escala KB, por lo que todo lo que pase más allá de esto apunta a un `RADAR_FEED_URL` mal configurado u hostil (o una basura de servicio ascendente), no a un catálogo legítimo. La aplicación de la ley tiene dos niveles:

1. Una verificación previa `Content-Length` omite la lectura del cuerpo por completo cuando el encabezado ya declara un valor por encima del límite.
2. Una verificación del total acumulado mientras se lee el cuerpo aplica el límite incluso cuando `Content-Length` está ausente o subestima el tamaño real — nunca se confía en el encabezado por sí solo. La concatenación de los fragmentos acumulados conserva los bytes exactos necesarios para la verificación posterior de la firma Ed25519.

Exceder el límite devuelve `{ status: "too_large" }` y deja el caché intacto, siguiendo el mismo patrón no destructivo que cualquier otro error de sincronización (`invalid_signature`, `invalid_schema`, `stale`).

---

## Contrato de hosting y feed

El servidor oficial de Radar es un sitio estático. Publica archivos JSON firmados y no toma decisiones por solicitud sobre su contenido. OmniRoute verifica la firma Ed25519 sobre los bytes de respuesta exactos antes de analizar o almacenar en caché una fuente. Ver [modelo de seguridad](#security-model).

Un servidor de feeds responde a estas solicitudes. Sólo se requiere el catálogo.

| Pedido                      | lo que lee OmniRoute                                                          |
| --------------------------- | ----------------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | El catálogo de modelos libres firmado.                                        |
| `GET /v1/referrals/latest`  | El feed de enlaces de referencia firmados.                                    |
| `GET /v1/promotions/latest` | El feed de promociones firmadas.                                              |
| `GET /v1/offers/latest`     | El legado firmado ofrece alimento.                                            |
| `GET /v1/intel/latest`      | La fuente Intel firmada.                                                      |
| `GET /health`               | El estado de la puerta estelar en `starGate`. Esta respuesta no está firmada. |

El contrato utiliza tres encabezados.

| Encabezamiento               | Dirección             | Contrato                                                                                |
| ---------------------------- | --------------------- | --------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Respuesta             | Firma Base64 Ed25519 de los bytes exactos del cuerpo, en cada feed firmado.             |
| `x-omniroute-feed-tier`      | Respuesta             | Etiqueta de compatibilidad. Ver [niveles](#tiers-community-and-live).                   |
| `x-omniroute-radar-schema`   | Solicitud de catálogo | OmniRoute envía `2`. El host oficial sirve el mismo archivo de esquema v2 con o sin él. |

### Versiones y cadencia de publicación

El editor oficial deriva el catálogo `version` del minuto de publicación UTC. El formato es `YYYY.MM.DD.n`, donde `n` es 100 más los minutos transcurridos desde la medianoche UTC. Un minuto posterior proporciona una versión superior, por lo que cada publicación pasa el [nivel de versión](#version-floor) incluso cuando los datos del catálogo no cambiaron. El anfitrión oficial publica al menos una vez al día.

Después de la suscripción, OmniRoute comprueba la antigüedad de sus cachés cada hora. Descarga el catálogo, las ofertas heredadas e Intel nuevamente después de 24 horas. Las referencias y promociones tienen un período de seis horas.

### Campos de catálogo aditivos

`totals.rowSum`, `totals.socialGatedTokensPerMonth` y `priceReference` son adiciones opcionales al catálogo. Si uno de ellos no pasa la validación, el cliente lo considera ausente y aun así acepta el feed. `priceReference` es un objeto con dos números positivos, `yearlyUsd` y `lifetimeUsd`, y una fecha `checkedAt` en formato `YYYY-MM-DD`.

### Filas con puertas

El editor oficial proporciona una fila de catálogo que enumera `gates` a `budget.kind` de `rate_only`, que no tiene asignación mensual. Cuando se conoce la cuota cerrada, la fila la lleva por separado en `gatedTokensPerMonth`, con un `gatedPoolId` opcional. OmniRoute usa esa cantidad solo cuando la fila tiene una puerta distinta a `new-accounts-only`.

---

## Niveles: `community` y `live`

El host estático publica un archivo firmado por feed. Cada cliente que puede recuperar un feed recibe el mismo contenido. El nivel es una etiqueta de compatibilidad. El anfitrión envía `community` con el catálogo y referencias, y `live` con promociones, ofertas heredadas e Intel. El esquema del catálogo todavía acepta ambos valores.

Con la aplicación de estrellas activa, una solicitud a un feed con acceso a estrellas necesita un pase válido. Si el servicio rechaza la solicitud por falta de un pase válido, la sincronización puede devolver `star_required` y conservar el caché existente.

### Cómo lee OmniRoute el nivel servido

El nivel servido proviene del encabezado de respuesta `x-omniroute-feed-tier`. En el host oficial, el cuerpo del catálogo firmado dice `live` y el encabezado dice `community`. OmniRoute confía en el encabezado.

Para el catálogo y referencias, `parseServedTierHeader()` acepta `community` o `live`. Si el encabezado falta o no es válido, el lector del catálogo usa el campo `tier` del cuerpo firmado y el lector de referencias usa `community`. OmniRoute almacena en caché el valor resuelto y lo muestra en el panel.

Las promociones requieren `live` en el encabezado y devuelven `wrong_tier` por cualquier otro valor. Las ofertas heredadas e Intel no leen el encabezado. Almacenan `live` una vez que aceptan el feed firmado.

---

## Desbloqueo mediante estrella

El feed de `GET /health` informa de `starGate` con `mode` (`off` o `enforce`) y
`enforceAfter` (una marca de tiempo o `null`). La puerta está actualmente en
`off`. El acceso solo cambia cuando el servidor del feed establece `mode` en
`enforce` y se alcanza cualquier marca de tiempo de `enforceAfter`. Si
`enforceAfter` se establece en `null`, la aplicación empieza inmediatamente.

Una vez que comienza la aplicación, las actualizaciones del catálogo en vivo, las
promociones, las ofertas y la información de Intel requieren una estrella en el
[repositorio de OmniRoute en GitHub](https://github.com/cheaper-inference/OmniRoute).
Las páginas públicas, los totales y la metodología del catálogo, las referencias
y el estado del feed están disponibles sin una estrella. El catálogo de versiones
también sigue estando disponible. El enrutamiento, `/v1/models` y `auto` usan el
catálogo de versiones.

### Autorizar y verificar

1. Selecciona **Desbloquear con GitHub** en el panel de Radar o Free Tiers cuando
   aparezca la tarjeta de desbloqueo. En un terminal, ejecuta `omniroute radar star`.
2. Introduce el código mostrado en [github.com/login/device](https://github.com/login/device)
   y autoriza el dispositivo. El flujo de dispositivo de GitHub no solicita
   ámbitos de OAuth.
3. OmniRoute envía el token al servidor del feed de Radar. Radar comprueba si has
   marcado el repositorio con una estrella y devuelve un pase firmado. El panel
   vuelve a intentar la sincronización cuando la comprobación se realiza
   correctamente y la sincronización está habilitada. Si Radar no encuentra la
   estrella, marca el repositorio con una estrella y selecciona **Comprobar de
   nuevo**, o usa `--recheck` para reutilizar el token almacenado.

OmniRoute llama a `POST https://github.com/login/device/code` para solicitar el
código y a `POST https://github.com/login/oauth/access_token` para consultar el
token. Radar gestiona la comprobación de la estrella del repositorio en su
servidor del feed. Durante la sincronización, OmniRoute intenta renovar un pase
cuando está cerca de caducar o después de que el feed informe de que ha caducado.

### Almacenamiento y eliminación

OmniRoute almacena el pase, el token de GitHub, el inicio de sesión y la
caducidad del pase en la tabla local de SQLite `radar_settings`. Cifra el pase y
el token en reposo cuando se configura `STORAGE_ENCRYPTION_KEY`. Sin esa clave,
los almacena como texto sin formato. El servidor del feed no conserva el token
ni el pase.

Para eliminar la autorización, ejecuta `omniroute radar star --forget` o envía un
`DELETE /api/radar/star` autenticado al panel. Ambas opciones eliminan el pase y
el token almacenados, junto con el inicio de sesión y la caducidad del pase.
Desactivar la sincronización de Radar también los elimina.

### Opciones de la CLI

| Opción      | Comportamiento                                                           |
| ----------- | ------------------------------------------------------------------------ |
| `--status`  | Muestra el estado actual del desbloqueo.                                 |
| `--forget`  | Elimina la autorización local.                                           |
| `--recheck` | Vuelve a verificar la estrella con el token almacenado.                  |
| `--json`    | Escribe el resultado como JSON. Envía el aviso del dispositivo a stderr. |

Usa una de `--status`, `--forget` o `--recheck` por invocación. `--json` se puede
combinar con cualquiera de ellas.

### Rutas del panel local

Estas rutas requieren autenticación y una marca `RADAR_ENABLED` habilitada.

| Método   | Ruta                      | Comportamiento                                                          |
| -------- | ------------------------- | ----------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Inicia la autorización del dispositivo y devuelve el código de usuario. |
| `POST`   | `/api/radar/star/poll`    | Consulta la autorización y verifica la estrella.                        |
| `POST`   | `/api/radar/star/recheck` | Verifica la estrella usando el token guardado.                          |
| `DELETE` | `/api/radar/star`         | Elimina la autorización guardada.                                       |

---

## Reglas de combinación de overlays en tiempo de lectura

`applyFeed()` (`src/lib/radar/applyFeed.ts`) combina el feed almacenado en caché **sobre** la
línea base estática **en tiempo de lectura**, dentro de `getRadarCatalog()`. El array de línea base
(`FREE_MODEL_BUDGETS`) nunca se modifica: se calcula un `MergedEntry[]` nuevo en cada llamada.

Cuatro reglas, en orden de precedencia:

1. **El feed nunca sobrescribe un override local.** Por campo: si el operador ha personalizado un campo de una entrada (mapa `localOverrides`, con la clave `provider:modelId`), se omite el valor del feed para ese campo específico; prevalece el valor del operador.
2. **`enabled: false` deshabilita la entrada, con procedencia.** Una entrada del feed que desactiva una entrada establece `enabled: false` y `disabledBy: "radar"` en el resultado combinado, para que la UI pueda explicar _por qué_ una entrada pasó de estar disponible a estar deshabilitada.
3. **Una entrada añadida por el usuario que no está presente en el feed sobrevive sin cambios.** Las entradas que solo existen en la línea base (o que se añadieron localmente) y no tienen una entrada correspondiente del feed pasan sin cambios.
4. **Una entrada marcada para eliminar nunca vuelve a aparecer.** Si el operador eliminó explícitamente una entrada (conjunto `tombstones`), que el feed vuelva a añadir ese `provider:modelId` en una versión posterior no la recupera.

Los campos editables y las eliminaciones marcadas se persisten en
`radar_local_model_state` (migración `153_radar_local_model_state.sql`). El adaptador público de DB
(`src/lib/db/radar.ts`) convierte esas filas en el mapa `localOverrides` y el conjunto `tombstones` utilizados por `applyFeed()`; el `getRadarCatalog()` de producción carga ese estado después de que se superen las comprobaciones de feature flag, caché y esquema. Solo `displayName` y `enabled` pueden ser editados por el operador. La identidad del proveedor/modelo, la procedencia del feed, la cuota, las capacidades, los Términos de servicio y los datos de configuración no se pueden escribir mediante esta superficie.

El dashboard expone cuatro acciones locales:

- **Editar** cambia el nombre visible local y el estado habilitado.
- **Restablecer cambios locales** borra ambos campos editables sin modificar una eliminación marcada.
- **Ocultar** crea una eliminación marcada, por lo que las actualizaciones posteriores del feed no pueden volver a crear la fila.
- **Restaurar** elimina la marca de eliminación; cualquier override guardado por separado sigue teniendo efecto.

Un `enabled: false` del feed sigue siendo la excepción de seguridad: prevalece sobre un `enabled: true` local obsoleto, mantiene deshabilitada la entrada combinada y registra `disabledBy: "radar"`.

Las publicaciones del catálogo usan `schemaVersion: 2`. `contextWindow` y cada uno de `tools`, `vision` y
`thinking` son independientemente `number | null` / `boolean | null`: `null` significa desconocido, mientras que
`false` significa que una fuente oficial del proveedor confirmada por D16 indica explícitamente que la capacidad está ausente.
Los indicadores internos de registro/especificación de modelos de OmniRoute nunca se promocionan directamente a hechos del feed. El cliente sigue aceptando snapshots v1; como el generador antiguo utilizaba `false` como marcador de ausencia, `false` en v1 se normaliza a desconocido, mientras que `true` en v1 sigue siendo factual. Las versiones de esquema desconocidas fallan de forma cerrada y la última caché válida permanece disponible. Cada modelo v2 con un contexto o capacidad no nulos debe incluir un `metadataEvidenceUrls[]` HTTPS sin credenciales; de lo contrario, la validación del esquema falla y la caché no se reemplaza. La tabla del catálogo muestra los tres estados como `✓`, `✕` y `?`.

### Combinaciones guiadas y acceso a MCP

Los valores `familyId` confirmados sobreviven al overlay en tiempo de lectura y controlan el módulo puro
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Una familia solo se sugiere cuando al menos dos proveedores distintos tienen conexiones activas y exponen el ID de modelo exacto seleccionado. Los modelos deshabilitados, los proveedores inactivos, los ID de modelo ausentes, las familias únicas y las coincidencias de alias/prefijo ambiguas fallan de forma cerrada. Las sugerencias utilizan la estrategia `priority` existente y ordenan primero el mayor presupuesto mensual recurrente; la UI las crea únicamente mediante `POST /api/combos`.

La UI guiada se encuentra en `/dashboard/radar/combos`. Solo lee los endpoints locales
`GET /api/radar/catalog` y `GET /api/combos/builder/options`. Nunca activa la sincronización de Radar,
lee credenciales de proveedores ni escribe directamente en la base de datos de combinaciones.

Los clientes MCP pueden leer la misma proyección local con `omniroute_radar_catalog` (`read:radar`). Los filtros opcionales `provider`, `familyId` y `enabledOnly` se evalúan después de una única lectura local de `GET /api/radar/catalog`. Su salida cerrada incluye los metadatos del catálogo, además del proveedor/modelo, el nombre visible, `familyId`, la cuota, las capacidades, el estado habilitado, el origen y `disabledBy`; nunca se devuelven URL de configuración, pasos, conexiones, direcciones de correo electrónico, claves ni datos de referencia. Esta herramienta es de solo lectura y nunca invoca `/api/radar/sync`.
Cuando el feed almacenado en caché es anterior al catálogo instalado, `meta.olderThanRelease` es `true` y
la herramienta devuelve los modelos del catálogo instalado con los overrides locales y las eliminaciones marcadas aplicados.

### Marcadores de procedencia

Cada entrada combinada incluye un campo `origin` que la UI muestra como una insignia:

- `"baseline"` — sin cambios desde el catálogo de versiones estático.
- `"radar"` — uno o más campos se actualizaron mediante el feed.
- `"local"` — el operador tiene al menos un override local en esta entrada (los
  overrides locales siempre prevalecen sobre el feed según la regla 1, independientemente de lo que indique el feed).

---

## Superficies locales — nunca un proxy de feeds

Las siguientes familias de rutas locales de Radar respaldan la interfaz de usuario en `src/app/api/radar/`:

| Ruta                                  | Método | Propósito                                                                                                                                                  |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Devuelve el catálogo combinado (`getRadarCatalog()`) desde la caché local.                                                                                 |
| `/api/radar/sync`                     | POST   | Activa `syncRadar()` en el servidor; devuelve el estado resultante.                                                                                        |
| `/api/radar/settings`                 | GET    | Devuelve `{ optIn }`.                                                                                                                                      |
| `/api/radar/settings`                 | POST   | Establece la aceptación a partir de `{ optIn: boolean }`.                                                                                                  |
| `/api/radar/referrals`                | GET    | Devuelve `{ fixed, campaigns, tier }` desde la caché local; consulta [Enlaces de referencia](#referral-links-free-credits) más abajo.                      |
| `/api/radar/promotions`               | GET    | Devuelve `{ promotions, meta }` desde la caché local de promociones.                                                                                       |
| `/api/radar/promotions/sync`          | POST   | Ejecuta `syncRadarPromotions()` en el servidor cuando se ha dado la aceptación.                                                                            |
| `/api/radar/promotions/{id}/feedback` | POST   | Envía un voto anónimo de `works` o `ended` cuando se ha dado la aceptación para la sincronización de Radar.                                                |
| `/api/radar/offers`                   | GET    | Devuelve las entradas activas de la caché de ofertas heredada.                                                                                             |
| `/api/radar/offers/sync`              | POST   | Ejecuta `syncRadarOffers()` en el servidor cuando se ha dado la aceptación.                                                                                |
| `/api/radar/intel`                    | GET    | Devuelve la información de Intel local verificada y sus metadatos de caché.                                                                                |
| `/api/radar/intel/sync`               | POST   | Activa `syncRadarIntel()` en el servidor cuando se ha dado la aceptación.                                                                                  |
| `/api/radar/status`                   | GET    | Devuelve el estado local de solo lectura de la configuración y la caché para el catálogo, las referencias, las ofertas e Intel, sin secretos.              |
| `/api/radar/sync-all`                 | POST   | Ejecuta en el servidor la sincronización del catálogo, las referencias, las ofertas heredadas, las promociones e Intel. Devuelve un estado para cada feed. |
| `/api/radar/local-model-state`        | GET    | Enumera las anulaciones y las eliminaciones lógicas persistentes para los controles de edición/restauración.                                               |
| `/api/radar/local-model-state`        | PATCH  | Establece o elimina los campos de anulación validados `displayName`/`enabled`.                                                                             |
| `/api/radar/local-model-state`        | PUT    | Crea o elimina una eliminación lógica con `{ provider, modelId, tombstoned }`.                                                                             |
| `/api/radar/local-model-state`        | DELETE | Elimina los campos de anulación editables y conserva cualquier eliminación lógica.                                                                         |

El navegador se comunica con el servidor OmniRoute local. Las descargas de feeds se ejecutan en el servidor en
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` y
`intelSync.ts`.

Todos los endpoints de Radar devuelven `404` cuando `RADAR_ENABLED` está desactivado (consulta
[Indicador](#flag-radar_enabled-default-off) más arriba) y envían las respuestas de error mediante
`buildErrorBody()`/`sanitizeErrorMessage()` conforme a la regla de saneamiento de errores de todo el repositorio
(`docs/security/ERROR_SANITIZATION.md`).

### Autenticación

Todos los endpoints de Radar requieren autenticación mediante `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`): una cookie de sesión del panel o una clave de API con alcance de administración, la misma barrera que protege el resto de `/api/settings/*`. La comprobación de `404` con el indicador desactivado siempre se ejecuta **antes** de la comprobación de autenticación, por lo que una instalación con `RADAR_ENABLED`
desactivado permanece idéntica byte a byte (no se muestra ninguna solicitud de autenticación solo para descubrir que la superficie no existe); una vez activado el indicador, una solicitud no autenticada recibe `401` antes de cualquier lectura o escritura en la base de datos.

`GET /api/free-tier/summary` proporciona el catálogo de nivel gratuito utilizado por el panel.
Hay una superposición actual de Radar disponible para todos los solicitantes. El catálogo de versiones sirve como alternativa cuando no hay una superposición actual disponible.
Los totales existentes y `perModel` respetan `?excludeTosAvoid=1`. El uso de la instancia y los tokens restantes solo están disponibles con autenticación.

- `source` proporciona el `kind` (`release` o `radar`), `version`,
  `generatedAt` y `servedAt` del catálogo en UTC. Para una versión, `version` es `null` y
  `generatedAt` es la fecha de curación del catálogo de versiones.
- `realTokens` cuenta los tokens recurrentes aptos, contando cada cuota compartida una sola vez
  y excluyendo las entradas `avoid` de los Términos de servicio. `socialGatedTokens` informa del
  total independiente sujeto a restricciones sociales. Ambos usan el catálogo servido y aplican
  las reglas públicas del titular, independientemente del filtro de consulta.
- `rowSum` contiene el método `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` y `retiredShare`. Suma las cuotas recurrentes fila por fila, incluidas las ofertas
  finalizadas aptas. `rowSumSource` identifica el feed o el cálculo de la versión.
  Si falta el método del feed o no es compatible, se usa el cálculo de la versión. Los clientes
  solo deben mostrar la suma de filas junto a `realTokens` cuando `rowSumSource`
  coincida con `source.kind`.
- `priceReference` es `{ yearlyUsd, lifetimeUsd, checkedAt }` cuando el feed de Radar servido
  incluye una referencia válida. En caso contrario, es `null`. `checkedAt` usa
  `YYYY-MM-DD`.
- Cada fila de `perModel` incluye `inRelease` para indicar la pertenencia al catálogo de modelos
  gratuitos distribuido y `routable` para indicar la pertenencia del proveedor al registro local.
- `activePromotions` informa de `{ tokens, count, nextExpiry, asOf }` a partir de la caché local
  de promociones. Es `null` cuando Radar está desactivado o la caché no está disponible.
  Las reglas de elegibilidad se enumeran en [Promociones](#promotions).

### Cómo enviar una promoción

Usa el [formulario de promociones de Radar en GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
para informarnos sobre una oferta de un proveedor. Introduce el nombre del proveedor, el enlace
a la oferta en su propio sitio y lo que incluye la oferta. Si el proveedor no tiene una página de
ofertas, enlaza a su página de inicio y explica en los detalles dónde viste la oferta.

Añade la fecha de finalización si la conoces, dónde viste la oferta y un enlace de fuente
independiente si tienes uno. Completa ambas confirmaciones. La casilla de recompensa es opcional.
Los campos del enlace de referencia y de los términos del programa de referencias son ambos
opcionales y públicos.

Una persona revisa cada propuesta antes de publicar cualquier oferta.

### Política del club de ofertas

1. Una publicación es una propuesta, no una prueba. Revisamos cada oferta antes de incluirla en la lista. Si la encontramos en el propio sitio del proveedor, recibe una insignia de "Verificada" y la fecha en que la comprobamos. Si no podemos encontrarla allí, aún puede incluirse en la lista, marcada como no verificada.
2. Qué se incluye: créditos de registro, créditos recurrentes, promociones por tiempo limitado, modelos gratuitos durante un tiempo limitado, bonificaciones del programa oficial de referencias de un proveedor y ofertas que hayamos negociado personalmente.
3. Qué nunca se incluye: códigos de terceros, claves compartidas, enlaces acortados, enlaces fuera del dominio del proveedor, trucos para usar varias cuentas, resquicios de facturación, ofertas de "conecta tu cartera" y cualquier cosa que necesite software de terceros. Solo ofertas reales. Sin trucos.
4. Algunos enlaces son de referencia. La mayoría son nuestros. Si sugieres una oferta que aprobamos y envías tu propio enlace de referencia con ella, mostramos tu enlace en esa oferta durante 7 días, siempre que los términos del programa permitan su publicación pública. Después, la oferta vuelve a nuestro enlace o a la página oficial. Cada enlace de referencia incluye "Enlace de referencia" junto al botón, con el enlace oficial al lado. Solo incluimos programas de referencias cuyos términos permitan la publicación pública.
5. Las promociones no cambian nuestras cifras de tokens gratuitos. Mientras una promoción está activa, aparece como un extra etiquetado además de la cifra oficial y desaparece cuando termina la promoción. Solo las promociones que el proveedor indique en tokens cuentan para ese extra. Los créditos en dólares se mantienen en dólares.
6. Los bots solo encuentran ofertas. Una persona aprueba cada una, de una en una. Un bot solo retira una oferta cuando caduca o cuando la página que comprobamos no está disponible dos veces seguidas.
7. De forma predeterminada, no conservamos el nombre, identificador ni texto de quien envió una propuesta. ¿Quieres una recompensa? Marca la casilla en el formulario de propuestas, añade tu enlace de referencia o ambas cosas. La primera persona que envíe una oferta que resulte válida recibe una recompensa cuando la oferta se publique. El enlace de referencia que envíes permanece en la oferta durante 7 días (consulta el punto 4), y lo que el programa pague por los registros realizados a través de él se te entrega a ti. Ambos campos de referencia son públicos, como el resto del issue.
8. Cualquiera puede marcar una oferta como "Funciona" o "Finalizada". Los recuentos aparecen en la tarjeta y se reinician cada vez que volvemos a comprobar la oferta. Tres o más votos de "Finalizada" que superen a los de "Funciona" hacen que la oferta pase al principio de nuestras comprobaciones y añaden una nota de "Estamos comprobando". Los votos nunca retiran una oferta. No almacenamos quién votó. Un voto solo conserva un ID ofuscado, y el límite contra abusos conserva una forma ofuscada de tu dirección IP durante 10 minutos.

---

## Promociones

Abre **Promociones** en Radar para ver ofertas del feed firmado de
`GET /v1/promotions/latest`. La página del panel es `/dashboard/radar/offers`. Oculta
las entradas cuando llegan a su hora de finalización y muestra las fechas de inicio
y finalización cuando el feed las proporciona.

Cada tarjeta muestra las condiciones, incluidos requisitos como una tarjeta o un número
de teléfono obligatorios. Las ofertas disponibles únicamente dentro de la herramienta
de un proveedor llevan la insignia **Solo dentro de la herramienta**.
Las tarjetas muestran **Verificado en la página del proveedor** o **No verificado**
según el valor de `verified`. La fecha de comprobación aparece por separado después de
**Comprobado en la página del proveedor el** o **Comprobado manualmente el**, según el
método de comprobación. Los créditos indicados en dólares se muestran en dólares.
Cuando una tarjeta tiene un enlace de referencia, **Enlace de referencia** aparece junto a
**Registrarse**. El enlace **Página oficial (sin referencia)** aparece a su lado.

El navegador lee `GET /api/radar/promotions` para cargar la caché local. Puede solicitar
una actualización mediante `POST /api/radar/promotions/sync`. `syncRadarPromotions()` descarga
el feed después de la aceptación y verifica la firma antes de analizar y almacenar en
caché la carga útil. El programador horario actualiza la caché de promociones una vez que
tiene al menos seis horas de antigüedad. Una versión de feed igual actualiza la hora de
obtención. Si falla una actualización, la caché sigue disponible.

`GET /api/free-tier/summary` cuenta las promociones activas por separado en
`activePromotions`. Una oferta cumple los requisitos si ya ha comenzado, tiene una fecha
de finalización futura, proporciona tokens de API y no tiene requisitos. La suma acepta
cantidades de tokens diarias, mensuales y únicas. Las cantidades diarias usan 30 días.
Para cada proveedor, la suma toma la mayor cantidad elegible. Ambos estados de verificación
pueden cumplir los requisitos. La cifra recurrente, `rowSum` y `socialGatedTokens` se calculan
a partir del catálogo de nivel gratuito.

## Intel de Radar, insignia de apoyo y CLI

Intel es un artefacto firmado en `GET /v1/intel/latest`. El `RadarIntelFeedSchema` cerrado acepta
únicamente clasificaciones ELO propiedad de Radar, derivadas por el curador privado a partir de comparaciones confirmadas, y
deltas fácticos de antigüedad/cantidad del catálogo derivados de instantáneas firmadas del catálogo. La metodología está fijada
en una clasificación inicial de 1000 y K=32. Una clasificación vacía es válida cuando no se ha confirmado ninguna comparación; el cliente nunca
sintetiza una.

`syncRadarIntel()` descarga la fuente pública después de la aceptación y verifica los bytes exactos de la
respuesta con Ed25519 antes de la validación del esquema. Una versión más reciente reemplaza la instantánea
local, y una versión igual actualiza únicamente su hora de obtención. Un `404` ascendente devuelve `{ status: "unpublished" }` y borra la caché de Intel. Otros errores HTTP
conservan la caché. La página principal de Radar muestra el enlace de Intel cuando el estado local indica
que hay una caché disponible. Abrir `/dashboard/radar/intel` directamente muestra el estado vacío cuando no hay ninguna instantánea disponible.

La insignia `radar-supporter` reconoce a los primeros colaboradores de Radar. Los premios existentes
siguen registrados. La sincronización de Radar ya no emite la insignia.

La CLI expone `omniroute radar status` y `omniroute radar sync`. Ambos se comunican con la API local de OmniRoute. `status` lee `GET /api/radar/status`. `sync` envía una única solicitud `POST /api/radar/sync-all` e imprime el resultado de cada fuente.

---

## Enlaces de referencia (créditos gratuitos)

Radar sincroniza los enlaces de referencia desde el feed independiente `GET /v1/referrals/latest` según su propia programación. El feed está abierto sin necesidad de una estrella de GitHub.

```ts
// Cuerpo de respuesta de GET /v1/referrals/latest (firmado con Ed25519, misma clave fijada que
// el feed del catálogo):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — determinista: max(updatedAt) entre los enlaces de
                                  // referencia, de modo que dos solicitudes idénticas producen
                                  // exactamente los mismos bytes/firmas firmados
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure amplía RadarReferral con campos de divulgación opcionales.
```

El cuerpo no contiene ningún campo `tier`. El encabezado de respuesta `x-omniroute-feed-tier` es la fuente del nivel servido
(`referralsSync.ts::syncRadarReferrals`); si el encabezado está ausente o no se reconoce, se degrada a
`"community"`, la suposición con menos privilegios. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valida todo el cuerpo. Ambas listas usan
`RadarReferralWithDisclosureSchema`, que amplía `RadarReferralSchema` con los campos opcionales
`officialUrl`, `userBenefit`, `projectBenefit` y `termsUrl`. El analizador ignora
un campo opcional malformado y conserva el resto de la entrada. Cada URL de referencia debe usar HTTPS.

El campo `referrals` ANTIGUO incluido en el catálogo de `RadarFeedSchema` (`feedSchema.ts`) se
conserva por compatibilidad con versiones anteriores para los feeds del catálogo ya almacenados en caché, pero `getRadarReferrals()`
ya no lo lee; consulta [Accesor](#accessor) más abajo.

### Sincronización

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) es el ÚNICO módulo que
accede a la red para obtener referencias y replica exactamente el contrato de `syncRadar()`: indicador desactivado
→ `disabled`; consentimiento de participación falso → `opt_out`; descarga `${RADAR_FEED_URL}/v1/referrals/latest`
(las mismas anulaciones de bifurcación de `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` que para el catálogo), verifica la
firma Ed25519 sobre los bytes exactos de la respuesta (`verifyFeedBytes`), valida contra
`RadarReferralsFeedSchema` y almacena en caché en la tabla
`radar_referrals_cache` (migración `142_radar_referrals_cache.sql`), una tabla completamente separada de
`radar_feed_cache`, la caché del catálogo. Un límite de respuesta de 10 MB y un umbral de `generatedAt` rechazan
un feed entrante más antiguo que el almacenado en caché, lo que protege frente a la reproducción de un artefacto firmado anterior. Se acepta una marca de tiempo
igual: el servidor proporciona intencionadamente a las variantes de referencias de la comunidad y activas el mismo `generatedAt` determinista, de modo que la carga útil firmada y el nivel servido puedan cambiar sin que cambie el conjunto de enlaces subyacente. Nunca lanza excepciones: siempre devuelve un objeto de estado; los errores nunca incluyen un seguimiento de pila
en `reason`.

Dos activadores mantienen actualizada la caché de referencias, ambos independientes de la cadencia propia de 24 h del catálogo:

- **Sincronización al leer** — después de dar el consentimiento, `GET /api/radar/referrals` llama a `syncRadarReferrals()`
  en línea cuando la caché falta o tiene al menos `REFERRALS_STALE_MS` de antigüedad (6 h,
  `shouldSyncReferralsOnRead()`), antes de servir la respuesta. Esto hace que los enlaces fijos estén "siempre actualizados" para la siguiente carga del panel, sin esperar a ningún temporizador en segundo plano.
- **Sincronización lateral del programador** — `radarSchedulerTick()` (`scheduler.ts`) evalúa
  independientemente la antigüedad de las referencias en el mismo intervalo horario que se usa para el catálogo y llama a
  `syncRadarReferrals()` cuando corresponde. Esto se ejecuta independientemente de si el catálogo debía sincronizarse en ese intervalo y nunca afecta a la estructura de `RadarTickResult` (solo es un efecto secundario de mejor esfuerzo, absorbido en caso de error).

### Accesor

`src/lib/radar/index.ts` exporta dos accesores de solo lectura. Devuelven resultados vacíos
cuando el indicador está desactivado, no hay consentimiento para sincronizar o la caché falta o no es válida.

- `getRadarReferrals()` lee los enlaces fijos y las campañas de `radar_referrals_cache`
  y los valida con `RadarReferralsFeedSchema`. `filterLiveCampaigns()` conserva las
  campañas sin fecha de finalización y aquellas cuyo `validUntil` está en el futuro. Una
  campaña desaparece de la respuesta en el momento de su finalización.
- `getDefaultReferralFor(provider)` → la referencia `fixed` con `isDefault: true` para
  ese proveedor, o `null`. Solo examina `fixed`: una campaña nunca se usa como enlace
  "predeterminado" de un proveedor.

La regla real de "qué referencia es la predeterminada para un proveedor" se encuentra en
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), una pequeña función pura **sin
importación de DB**; se puede importar de forma segura en un componente `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (en `index.ts`) incorporan `@/lib/db/radar` y, por tanto, siguen siendo solo para el servidor; el panel de proveedores importa `referrals.ts` directamente en lugar de
`index.ts` (consulta más abajo) para evitar incluir `better-sqlite3` en el navegador.

### `GET /api/radar/referrals`

Sigue exactamente el mismo orden de comprobaciones que cualquier otra ruta de Radar: `RADAR_ENABLED` desactivado →
`404` (se comprueba primero, inercia idéntica byte por byte); sin autenticación → `401`; en caso contrario,
activa una sincronización al leer (consulta más arriba) cuando está obsoleta y luego devuelve `200` con
`{ fixed, campaigns, tier }`; `tier` procede directamente de la fila de caché (posiblemente recién actualizada)
y es meramente informativo. Nunca actúa como proxy directo del servidor del feed: el propio código fuente de la ruta no contiene ninguna llamada `fetch(`;
la red solo se utiliza dentro de `syncRadarReferrals()`, según el mismo principio de solo caché local que `/api/radar/catalog`.

### Interfaz del panel — pestaña "Créditos gratuitos" en `/dashboard/radar`

Reutiliza la página de Radar existente (`src/app/(dashboard)/dashboard/radar/page.tsx`) como una
segunda pestaña en lugar de crear una ruta nueva: menos superficie de enrutamiento/i18n para una función que es una variación de los datos que la página ya obtiene. Una vez dado el consentimiento, la barra de pestañas ofrece
**Catálogo** (tabla existente) y **Créditos gratuitos**:

- Las tarjetas cuyo `requiredAction` comienza con `Referral link · Prefer no referral?` muestran
  **Enlace de referido** junto a **Registrarse**, con **Página oficial (sin referido)** al lado.
  El enlace oficial es la acción principal cuando `userBenefit` está ausente o es `null`. Los términos
  del programa tienen su propio enlace cuando está disponible.
- Las tarjetas cuya acción comienza con `No referral ·` muestran solo el enlace oficial. Las tarjetas
  antiguas muestran sus instrucciones existentes y un enlace de **Reclamar créditos**.
- Las campañas muestran la fecha de finalización cuando está disponible. Los enlaces se abren en una pestaña nueva con `noopener noreferrer`.

### Encabezado del proveedor

El nombre del proveedor enlaza al sitio web oficial. Cuando hay un referido disponible,
`ReferralDisclosure` muestra **Enlace de referido** junto a **Registrarse**. La página oficial
es la acción principal. Los términos del programa tienen su propio enlace cuando está disponible.

`ProviderDetailPageClient` lee la lista fija de `GET /api/radar/referrals`.
Una entrada de Radar proporciona los enlaces del encabezado cuando su tipo es `fixo`,
`isDefault` es true, `referralDisclosureOf(requiredAction)` devuelve `"referral"` y
`officialUrl` está presente. Su URL oficial y su referido tienen prioridad sobre los enlaces del catálogo.

Si ninguna entrada de Radar cumple los requisitos, `resolveProviderHeaderLinks()` usa el
`website` del catálogo y el `referral` opcional. Esto cubre un Radar deshabilitado, una sincronización
sin consentimiento, una caché vacía y un proveedor sin referido predeterminado.
Los enlaces de patrocinadores antiguos usan la URL del catálogo.

`ProviderSchema` valida el campo opcional `referral` en las constantes de los proveedores:

- `url` es la URL HTTPS del referido.
- `userBenefitKey` es una clave de los mensajes de la interfaz en inglés o `null`.
- `termsUrl` es la URL HTTPS obligatoria de los términos del programa.

## Cómo autohospedar un feed

Un fork o un hosting propio que quiera tener control total sobre el catálogo puede publicar su propio feed sin tocar el código del cliente. Cualquier host estático que establezca encabezados de respuesta por ruta puede servirlo.

1. Cree un catálogo JSON que satisfaga `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) con `schemaVersion: 2`. Dale a cada nueva instantánea un `version` más alto que el anterior. Ver [Versión piso](#version-floor).
2. Firme los bytes exactos del archivo con un par de claves Ed25519. Entregue el archivo en `GET /v1/catalog/latest` con la firma base64 en el encabezado de respuesta `x-omniroute-feed-signature`. Publique el archivo y su firma juntos, porque OmniRoute rechaza un cuerpo que no coincide con su firma. Establezca `x-omniroute-feed-tier` en `community` también. Sin ese encabezado, OmniRoute usa el campo `tier` del cuerpo firmado. OmniRoute envía `x-omniroute-radar-schema: 2` con la solicitud de catálogo y un host estático puede ignorarlo.
3. Establezca `RADAR_FEED_URL` en la nueva base URL y `RADAR_FEED_PUBKEY` en la clave pública correspondiente (base64-DER SPKI o PEM). — la [referencia de env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Con las pantallas de radar habilitadas, regístrese a través de `POST /api/radar/settings` (`{ optIn: true }`).

No se requieren otros cambios de código. — `verifyFeedBytes()` selecciona la anulación automáticamente (`getFeedPublicKeys()` en `src/lib/radar/pinnedKeys.ts`) y la comparación de versiones, la validación del esquema y las reglas de combinación se aplican de manera idéntica a un feed autohospedado.

Los enlaces de referencia (consulte [Enlaces de referencia (créditos gratuitos)](#referral-links-free-credits) más arriba) son un artefacto opcional e independiente: una bifurcación que solo sirve `/v1/catalog/latest` todavía funciona completamente — `syncRadarReferrals()` se degrada a `{ status: "error" }` en un `404` de `/v1/referrals/latest` y el caché simplemente permanece vacío, por lo que `GET /api/radar/referrals` sigue devolviendo `{ fixed: [], campaigns: [], tier: null }` en lugar de fallar en el resto de la página. Para ofrecer también enlaces de referencia, proporcione `GET /v1/referrals/latest` que cumpla con `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) y fírmelo con el mismo par de claves Ed25519 que el feed del catálogo.

Las promociones utilizan el artefacto `GET /v1/promotions/latest` opcional. Sirve la forma aceptada por `parseRadarPromotionsFeed()` en `src/lib/radar/promotionsSchema.ts`. Establezca el encabezado de respuesta `x-omniroute-feed-tier` en `live` y firme los bytes exactos con la misma clave.

Intel es opcional de la misma manera. Un autohospedador puede servir `GET /v1/intel/latest` usando `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) y firmar los bytes exactos con la clave Ed25519 compartida. Un `404` desde este punto final borra la caché Intel local.

---

## Documentación relacionada

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — el patrón de respuesta de errores que siguen las rutas `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — referencia de `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.

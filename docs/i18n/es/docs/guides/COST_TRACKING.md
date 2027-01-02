# Cost & Spend Tracking (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇫🇷 [fr](../../../fr/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇯🇵 [ja](../../../ja/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇳🇴 [no](../../../no/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/COST_TRACKING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/COST_TRACKING.md)

---

Cómo OmniRoute estima, registra e informa del coste de cada solicitud, y por qué la
cifra del panel es un **seguimiento de ahorros**, no una factura.

Consulte también: [Guía del usuario](./USER_GUIDE.md) · [Galería de funcionalidades](./FEATURES.md)

---

## Qué es (y qué no es)

OmniRoute atribuye un coste en USD por solicitud a cada finalización multiplicando los
recuentos de tokens por las tarifas del modelo. Estas cifras alimentan el panel de
**Costes**, la CLI `omniroute cost` / `omniroute usage`, las exportaciones CSV/JSON y los
presupuestos por clave de API.

> **El "coste" del panel es un seguimiento de ahorros, no una factura.** OmniRoute nunca
> le cobra: enruta sus solicitudes a proveedores que usted ya ha conectado (sus propias
> suscripciones, niveles gratuitos y claves de API). Un "coste total de $290" acumulado
> íntegramente en modelos gratuitos significa que, aproximadamente, **no pagó _$290_** a
> una API de pago. La cifra es una _estimación_ de lo que habría costado el mismo tráfico
> a precios de lista estándar, de modo que pueda ver dónde se concentra su uso y cuánto
> está ahorrando al enrutar a proveedores más baratos o gratuitos.

Este enfoque se indica directamente en el [README](../../README.md) del proyecto ("el
'coste' del panel es un seguimiento de ahorros, no una factura").

Dado que la cifra es una estimación:

- Depende de la tabla de precios que OmniRoute tenga para cada modelo. Un modelo sin una
  entrada de precios contribuye con un coste de `0` (aparece como una fila "Heredado /
  Gratuito" en el explorador).
- El tráfico de niveles gratuitos y suscripciones sigue acumulando un coste _estimado_;
  esa es la cantidad que está ahorrando, no una cantidad adeudada.

---

## Cómo se estiman los costos

### La fuente de precios

Los costos provienen de la tabla de precios fusionada en [`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts), en este orden de precedencia (** más alto primero** ):

1. **Anulaciones de usuario** Precios — establecidos en el panel de control o mediante `PATCH /api/pricing` (el espacio de nombres `pricing` ).
2. **Catálogo de proveedores** — el precio que un proveedor publica para su propio modelo en `/v1/models`, almacenado con la lista de modelos cuando se importa o sincroniza. Solo para proveedores cuya entrada de registro establece `catalogPricing`, porque los catálogos no coinciden en la unidad. Hoy eso es FreeTheAi. Cuando las cuentas ven diferentes precios para un modelo, se utiliza la tarifa más alta de cada tipo.
3. **sincronización de modelos.dev** Precios — obtenidos de `https://models.dev/api.json` (el espacio de nombres `models_dev_pricing` ).
4. **sincronización LiteLLM** Precios — obtenidos del `model_prices_and_context_window.json` público de LiteLLM(el espacio de nombres `pricing_synced` ).
5. **Valores predeterminados codificados** Tarifas — enviadas en [`src/shared/constants/pricing/`](../../src/shared/constants/pricing/).

Para el mismo provider/model, los valores de las capas de mayor prioridad sobrescriben los campos coincidentes en las capas inferiores; Los campos ausentes de una capa superior aún pueden provenir de una capa inferior. El orden es fijo incluso cuando ambos trabajos de sincronización independientes se ejecutan al mismo tiempo. `GET /api/pricing?includeSources=1` devuelve `pricing` y `sourceMap`, cuyas etiquetas por modelo (`user`, `catalog`, `modelsDev`, `litellm`, `default`) identifican la capa de mayor prioridad que contiene ese modelo.

**sincronización LiteLLM** es opcional, deshabilitado de forma predeterminada. Sus variables de entorno (ver [`.env.example`](../../.env.example) ) son:

| var.env                 | Por defecto | Objetivo                                                                               |
| ----------------------- | ----------- | -------------------------------------------------------------------------------------- |
| `PRICING_SYNC_ENABLED`  | `false`     | Habilite la sincronización de precios LiteLLM en segundo plano.                        |
| `PRICING_SYNC_INTERVAL` | `86400`     | Intervalo de sincronización en segundos (diario).                                      |
| `PRICING_SYNC_SOURCES`  | `litellm`   | Selección de fuente solo para esta sincronización; Se admiten `litellm` y `freetheai`. |

**sincronización de modelos.dev** está separado de la sincronización LiteLLM y también está deshabilitado de forma predeterminada. Habilítelo en Configuración (sincronización de models.dev) o use estas variables:

| var.env                    | Por defecto   | Objetivo                                                                                                                                                            |
| -------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MODELS_DEV_SYNC_ENABLED`  | _(desarmado)_ | Desarmar sigue el interruptor de Configuración; `1/true/on/yes` fuerza el encendido y `0/false/off/no` fuerza el apagado (incluso si la Configuración lo habilita). |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`       | Intervalo de sincronización predeterminado de models.dev en segundos (diario).                                                                                      |

`PRICING_SYNC_SOURCES` lo hace** no** habilitar modelos.dev; controla solo la sincronización LiteLLM. La eliminación de una anulación de usuario no borra ninguno de los espacios de nombres sincronizados; la siguiente capa de precios disponible entra en vigor. Para un modelo sin precio, verifique tanto la configuración de sincronización como el `sourceMap` antes de agregar una anulación manual.

### La fórmula del costo

El costo se calcula por solicitud a partir del recuento de tokens y las tasas por millón de tokens en [`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`):

- **Fichas de entrada** (menos lecturas de caché y tokens de creación de caché) tasa × `input`.
- **Tokens de lectura de caché** Tasa × `cached` (vuelve a la tasa de entrada).
- **Tokens de creación de caché** Tasa × `cache_creation` (vuelve a la tasa de entrada).
- **Fichas de salida** tasa × `output`.
- **fichas de razonamiento** Tasa × `reasoning` (vuelve a la tasa de salida).

Todas las tasas se interpretan como USD por 1.000.000 de tokens. Un nivel de servicio Codex "rápido"/"prioritario" o "flexible" aplica un multiplicador de costos (`getCodexFastCostMultiplier`). — por ejemplo, flex se factura con un descuento simbólico del 50%, que aparece como** ahorro flexible** en el tablero.

Los nombres de los modelos se normalizan primero (los prefijos de ruta del proveedor, como `openai/` o `accounts/fireworks/models/` se eliminan), por lo que las filas históricas aún coinciden con un precio.

### Cómo se registra el gasto

- El costo por solicitud se calcula al finalizar la solicitud. El consumo de cuota compartida se programa en el siguiente ciclo de eventos a través de [`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts).
- El gasto de claves API se almacena en búfer y se vacía en lotes mediante [`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts) (intervalo de descarga predeterminado de 60 segundos, búfer de 1000 entradas). Sintonizable vía:

  | var.env                             | Por defecto | Objetivo                                                      |
  | ----------------------------------- | ----------- | ------------------------------------------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000`     | Intervalo de descarga en milisegundos.                        |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`      | Máximo de entradas almacenadas en el búfer antes del vaciado. |

Los costos prefieren un cargo exacto informado por el proveedor (`provider_cost_usd`), luego una instantánea de la solicitud con precio de catálogo (`calculated_cost_usd`) y luego un cambio de precio simbólico del catálogo actual. Los costos almacenados no se vuelven a cobrar a través de sus recuentos de tokens. Las filas de tokens heredados aún cambian cuando cambia el precio de su catálogo.

### OCR e incrustaciones

- Las solicitudes `/v1/ocr` exitosas utilizan `usage_info.pages_processed` ascendente, no el rango de páginas solicitado o la cantidad de objetos de página devueltos. La estimación es páginas × `ocr_cost_per_page` ( USD/page absoluto,** no** USD/million).
- Las solicitudes con anotaciones en documentos o cuadros delimitadores requieren una tarifa `ocr_cost_per_annotated_page` separada. Sin él, el costo sigue siendo desconocido; la tarifa OCR ordinaria no se sustituye silenciosamente.
- LiteLLM sync asigna su campo `annotation_cost_per_page` ascendente a `ocr_cost_per_annotated_page`, conservando el valor USD/page absoluto y las entradas de solo anotaciones, incluido el cero explícito. Un campo canónico proporcionado tiene prioridad; Los valores de alias no válidos se ignoran. Las anulaciones de precios de usuario conservan su prioridad normal. Consulte [las claves de precios OCR de LiteLLM](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking).
- El uso OCR almacena el recuento de páginas, el precio unitario, el costo USD calculado, la clave API y la conexión seleccionada. Las páginas nunca se representan como tokens. Los registros de llamadas contienen metadatos de facturación, no documentos URLs, PDF bytes ni texto extraído.
- Las solicitudes `/v1/embeddings` exitosas registran una fila de uso por lote físico, incluidos lotes separados completados en el mismo milisegundo. Los cargos informados por el proveedor tienen prioridad sobre las estimaciones simbólicas; Los envoltorios combinados no añaden ningún cargo.
- El historial de uso, el análisis de costos, las ventanas provider/account, los límites de gasto de claves API, el libro de contabilidad de costos de solicitudes y los resúmenes de uso diario incluyen estos cargos. Las claves sin registro conservan la contabilidad numérica sin conservar el texto fuente.
- El uso o las tarifas faltantes son** desconocido** , no gratuito: se omite el encabezado del costo de respuesta y la política de uso sin precio existente se aplica a claves API limitadas. Las tarifas cero configuradas explícitamente siguen siendo un uso válido de costo cero.

Esta es una contabilidad sólo hacia adelante. Las llamadas antiguas OCR/embedding que nunca escribieron el historial de uso no se pueden reconstruir a partir de esta migración. Las estimaciones del catálogo son estimaciones USD, no una factura, y no incluyen conversión de moneda, impuestos ni descuentos.

### Discurso e imágenes

- Los intentos exitosos `/v1/audio/transcriptions`, `/v1/audio/speech` y de generación de imágenes comparten la contabilidad numérica. Las llamadas directas y combinadas llevan la clave API de la persona que llama y la conexión seleccionada; un contenedor combinado nunca agrega un segundo débito.
- USD informado por el proveedor supera una estimación del catálogo, incluido un cargo cero explícito. OpenRouter JSON de `usage.cost` está normalizado a `cost_usd`. De lo contrario, los tokens medidos usan precios de tokens, los segundos de transcripción usan precios por segundo, la entrada de voz usa recuentos de caracteres Unicode y las imágenes de precio fijo usan el número realmente devuelto, no el `n` solicitado.
- El binario OpenRouter TTS no tiene cuerpo de uso JSON. Una vez que se completa el audio o la persona que llama lo cancela, OmniRoute consulta su generación ID en el** mismo** origen OpenRouter configurado. Una solicitud EU nunca vuelve al origen global. Esta es una búsqueda limitada y de sólo lectura; La síntesis no se vuelve a intentar para la contabilidad. Los registros de facturación pueden aparecer una vez finalizado el audio: los reintentos de búsqueda se ejecutan en segundo plano durante un máximo de 52 segundos, incluidas las fechas límite de la red.
- Durante esa búsqueda, la respuesta de audio tiene `X-OmniRoute-Cost-Status: pending` y ningún encabezado de costo de respuesta. Su cargo final aparece en el historial de uso, los análisis y el libro mayor de claves después de la conciliación. Si los metadatos no están disponibles, se utiliza una instantánea de tarifas configurada; de lo contrario, el coste sigue siendo desconocido.
- Los recuentos de segundos, caracteres e imágenes tienen campos de unidades de facturación separados, nunca recuentos de tokens falsos. La contabilidad retiene únicamente el uso numérico, no el texto hablado, las transcripciones ni los bytes de imágenes. Las exenciones existentes de imágenes sin precio no cambian: una tarifa de imagen realmente faltante no bloquea nuevamente una clave limitada y la respuesta omite el encabezado del costo en lugar de declarar la llamada gratuita. Una falla en el almacén de precios aún conserva evidencia de uso para la aplicación de medidas cerradas por fallas.

No se inventa ni repone ningún cargo histórico speech/image. La facturación del proveedor sigue siendo la referencia para las facturas y las llamadas cuyo cargo no fue reportado.

---

## Panel de control: la página de Costos

El** Costos** la página vive en `/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`). Su visión principal es la** Resumen de costos** pestaña (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`), que carga todo desde `GET /api/usage/analytics`.

Lo que muestra:

- **Gastar fichas** Gasto estimado de — para _Hoy (1d)_, _7d_, _30d_ y la ventana seleccionada. Selector de rango: `7d`, `30d`, `90d`, `all`.
- **Métricas de titulares** Solicitudes — en ventana, proveedores activos, modelos activos, costo promedio por solicitud.
- **Explorador de costos** — una tabla sortable/filterable agrupada por** proveedor** ,** modelo** ,** clave API** ,** cuenta** , o** nivel de servicio** , con costo, solicitudes, tokens, cost/request promedio y porcentaje del total.
- **Uso de tokens** — total/tokens de entrada/salida y relación entrada:salida.
- **Eficiencia de enrutamiento** Recuento de respaldo —, tasa de respaldo y cobertura del modelo solicitado.
- **Previsión mensual** — el gasto de este mes hasta el momento, más el promedio diario reciente de cada día restante del mes.
- **Comparación de períodos** — % de cambio entre la primera y la segunda mitad de la ventana.
- **Gráficos** Tendencia de costos diarios —, participación de proveedores (pastel), principales proveedores, mejores modelos, costo por clave API, costo por cuenta, patrón de uso semanal y un mapa de calor de actividad.
- **Exportar** — descarga la ventana actual como**CSV** o**JSON** (los botones aparecen una vez que hay datos de coste distintos de cero).

Cuando no hay tráfico con precio, las filas se muestran como una etiqueta "Legacy/Free" en lugar de `$0`, lo que refleja el modelo de seguimiento de ahorros.

### Subpáginas de costos relacionados

El área de Costos también alberga (todo bajo `/dashboard/costs/`):

- **Precios** (`/dashboard/costs/pricing`) — ve y anula los precios por modelo (representa la pestaña Precios compartidos).
- **Presupuesto** (`/dashboard/costs/budget`) — establece límites de gasto por alcance (representa la pestaña Presupuesto compartido).
- **Cuota compartida** (`/dashboard/costs/quota-share`) — grupos de cuotas compartidas y vistas de tasa de quemado.

---

## puntos finales API

Todos estos requieren autenticación de administración (loopback/JWT, vía `requireManagementAuth`) a menos que se indique lo contrario.

### Análisis de uso y costos

| Método | Punto final              | Objetivo                                                                                                                                                                             |
| ------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET`  | `/api/usage/analytics`   | Análisis completo cost/usage : resumen, tendencia diaria, por provider/model/API key/account/tier. Consulta: `range`, `startDate`, `endDate`, `apiKeyIds`, `billingType`, `presets`. |
| `GET`  | `/api/usage/utilization` | Utilización de cuotas por proveedor a lo largo del tiempo. Consulta: `range` (`1h`/`24h`/`7d`/`30d`), `provider`.                                                                    |
| `GET`  | `/api/usage/history`     | Filas del historial de uso sin procesar.                                                                                                                                             |
| `GET`  | `/api/usage/call-logs`   | Registros de llamadas por solicitud (modelo, tokens, costo, latencia, estado).                                                                                                       |
| `GET`  | `/api/usage/quota`       | Estado de la cuota del proveedor.                                                                                                                                                    |
| `GET`  | `/api/usage/proxy-logs`  | Registros de solicitudes de proxy.                                                                                                                                                   |

`billingType` es `all` (predeterminado), `api` o `subscription`, y la página de Análisis tiene la misma opción. `subscription` cubre planes de tarifa plana, sesiones web, inicios de sesión OAuth y ClinePass. `api` cubre todo lo demás, incluidos Cline y Kilo Code, que gastan créditos prepagos incluso después de iniciar sesión. Los días archivados no mantienen conexión, por lo que se clasifican solo por proveedor: el tráfico de una clave API en Codex cuenta como `api` hasta que se archiva su día, y como `subscription` después de eso.

### Presupuestos

| Método | Punto final              | Objetivo                                                                                                                   |
| ------ | ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `GET`  | `/api/usage/budget`      | Resumen de costos de verificación del presupuesto + para una clave API (se requiere el parámetro de consulta `apiKeyId` ). |
| `POST` | `/api/usage/budget`      | Establezca los límites de USD daily/weekly/monthly y el umbral de advertencia + para una clave API.                        |
| `GET`  | `/api/usage/budget/bulk` | Resúmenes de presupuestos masivos en claves API.                                                                           |

> El presupuesto API tiene un alcance por** clave API** (`apiKeyId`). Los límites devueltos por `GET /api/usage/budget` incluyen `dailyLimitUsd`, `weeklyLimitUsd`, `monthlyLimitUsd`, a `warningThreshold` y los totales acumulados (`totalCostToday`, `totalCostMonth`,…).

### Precios

| Método   | Punto final             | Objetivo                                                                                                                                                                                            |
| -------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/pricing`          | Precios fusionados de cinco capas (usuario, catálogo de proveedores, modelos.dev, LiteLLM, valores predeterminados). `?includeSources=1` devuelve `pricing` + `sourceMap`.                          |
| `PATCH`  | `/api/pricing`          | Anular el precio de `{ provider: { model: { input, output, cached, … } } }`.                                                                                                                        |
| `DELETE` | `/api/pricing`          | Eliminar las anulaciones de precios de usuario (opcionalmente con alcance de `?provider=&model=`); Las tarifas sincronizadas o los valores predeterminados integrados permanecen como alternativas. |
| `GET`    | `/api/pricing/defaults` | Muestra las tasas de respaldo predeterminadas per-1M.                                                                                                                                               |
| `GET`    | `/api/pricing/models`   | Precios codificados por modelo.                                                                                                                                                                     |
| `POST`   | `/api/pricing/sync`     | Activa una sincronización manual desde fuentes externas (LiteLLM).                                                                                                                                  |
| `GET`    | `/api/pricing/sync`     | Estado de sincronización actual.                                                                                                                                                                    |
| `DELETE` | `/api/pricing/sync`     | Borrar solo los precios sincronizados con LiteLLM (`pricing_synced`); Los datos de models.dev están separados.                                                                                      |

### Otros puntos finales relevantes para los costos

| Método | Punto final                   | Objetivo                                                                              |
| ------ | ----------------------------- | ------------------------------------------------------------------------------------- |
| `GET`  | `/api/free-tier/summary`      | Totales de tokens de modelo gratuito, usados este mes y asignación gratuita restante. |
| `GET`  | `/api/quota/pools/[id]/usage` | Uso para un grupo de cuota compartida.                                                |

---

## CLI

OmniRoute de CLI expone comandos de costo, uso y fijación de precios (registrados en [`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs) ).

### `omniroute cost`

Un informe de costos agregado de `/api/usage/analytics`.

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since` y `--until` toman una fecha o una marca de tiempo UTC como `2026-06-13T12:00:00Z`. Una fecha sola en `--until` incluye todo ese día, en UTC: `--until 2026-06-13` se extiende hasta el final del 13 de junio. El parámetro `endDate` de `/api/usage/analytics` y `/api/usage/requests-by-provider-date` funciona de la misma manera.

Columnas: grupo, solicitudes, tokens in/out, costo (USD) y % del total. Se imprime una línea de total general al final (suprimida con `--quiet` o `--output json`).

`--group-by combo` lee el registro de llamadas, por lo que cubre solo las solicitudes que pasaron por un combo y todavía están dentro de la retención del registro de llamadas.

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

Ejecute `omniroute usage agy` en la máquina donde inicia sesión en Antigravity CLI. Reenvía [el informe de cuota nativa](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22) desde `agy usage`. Tanto `--json` como `--output json` devuelven la respuesta JSON nativa. El informe pertenece a la cuenta que inició sesión en ese CLI local. Para saldos de crédito comprados, abra el [panel nativo `/credits`](https://antigravity.google/docs/cli/commands/credits/). El uso del crédito es opcional. Habilite [`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration) en la configuración de Antigravity CLI para que una cuenta personal elegible gaste créditos después de que se agote la cuota de su plan.

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list` coincide con `--provider` por id o alias y `--model` por parte de la id del modelo. `pricing diff` imprime solo los precios que cambió, junto al precio ascendente.
>
> `pricing defaults show` lee `GET /api/pricing/defaults`. Para editar los precios de modelos individuales, utilice el** Precios** página del panel de control o `PATCH /api/pricing`.

---

## Solución de problemas

- **Todos los costes muestran $0 / "Legacy / Free".** Los modelos utilizados no tienen ninguna entrada de precios.
  Habilita la sincronización externa (`PRICING_SYNC_ENABLED=true`) y ejecuta `omniroute pricing sync`, o
  establece los precios manualmente desde la página Precios o mediante `PATCH /api/pricing`.
- **El precio de un modelo histórico es incorrecto.** Corrige el precio (sobrescribiéndolo o volviendo a sincronizarlo); el coste se
  recalcula a partir del número de tokens en cada consulta de analíticas, por lo que las estimaciones se actualizan retroactivamente.
- **El gasto está retrasado con respecto al tiempo real.** El gasto por clave se procesa por lotes; reduce
  `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` si necesitas cifras más actualizadas.

---

Para saber cómo encaja esto en el panel general, consulta la [Guía del usuario](./USER_GUIDE.md) y
la [Galería de funcionalidades](./FEATURES.md).

## Balanza PAYG de inferencia más barata

Los límites del proveedor pueden mostrar los montos USD disponibles y reservados de la cuenta Cheaper Inference.

1. Abra [Cheaper Inference API Keys](https://api.cheaperinference.com/dashboard/keys) y edite la clave existente utilizada por OmniRoute.
2. Permitir** Leer datos de cuenta** (`account:read`) y guardar. Mantener** Ejecutar inferencia** habilitado si esta clave también atiende solicitudes de modelo.
3. En OmniRoute, abierto** Cuota de proveedores Límites de proveedores →** y refrescar** Inferencia más barata** . Si el proveedor emitió un valor de clave de reemplazo, actualice la conexión del proveedor guardada antes de actualizar.

La tarjeta utiliza `available_usd` gastable para** Disponible** y muestra cualquier retención en vuelo bajo** Reservado** .

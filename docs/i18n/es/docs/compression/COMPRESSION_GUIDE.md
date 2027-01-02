# 🗜️ Prompt Compression Guide — OmniRoute (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Los ahorros dependen del motor y del contenido elegible en cada solicitud. Consulte la [descripción general de la compresión README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Habilitar y verificar la compresión

1. Abierto** Panel de control → Contexto configuración →** . Se produce una compresión inmediata y el motor apaga el barco. Active la compresión rápida y luego seleccione los motores que desee. Por ejemplo, seleccione** Salida de la herramienta Respuestas** para obtener resultados de herramientas compatibles en Responses API, o**RTK** para salida de comando ruidosa.
2. Controlar** Tubería efectiva** para lo que servirá una solicitud ordinaria. De forma predeterminada, las solicitudes ordinarias utilizan el plan seguro hasta que el operador opte por participar. Activar** Permitir compresión con pérdida sin un encabezado de cliente** cuando desee que se ejecuten los pasos con pérdida configurados sin cambiar cada cliente. Puede establecer esta política antes de activar la compresión. Cuando se permiten pasos con pérdida, Lite puede truncar los resultados de herramientas anteriores a 2000 caracteres de forma predeterminada. Para desactivar el truncamiento de Lite, abra la página Lite y desactive** Truncar proactivamente los resultados de herramientas largas** .
3. Envíe una solicitud con contenido adecuado y verifique** Panel de control → Analytics → Compresión** . Un aviso breve o el resultado de una herramienta que el motor protege puede no salvar nada incluso cuando el motor está en marcha.** Tubería efectiva** le indica qué motores están seleccionados; Los análisis te dicen lo que guardaron. Para una solicitud HTTP, el encabezado de respuesta `X-OmniRoute-Compression`, cuando está presente, identifica el modo y la fuente seleccionados.

**Actualización desde 3.8.56:** Esa versión requiere una [anulación del cliente](#per-request-override) para los pasos con pérdida incluso cuando sus interruptores están activados. En 3.8.57, la opción del panel de control está desactivada de forma predeterminada, por lo que las instalaciones existentes con motores de compresión y con pérdida ya seleccionados siguen usando el plan seguro para solicitudes ordinarias después de la actualización hasta que un operador cambie** Permitir compresión con pérdida sin un encabezado de cliente** en. Los sitios que dejan desactivada la compresión no se ven afectados.

## Descripción general

OmniRoute aplica el canal de compresión de solicitud seleccionado** antes** enviar solicitudes en sentido ascendente.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Modos de compresión

### Apagado

No se aplica compresión. Todos los mensajes pasan sin cambios.

### Modo Lite (~ 15% de ahorro, < latencia de 1 ms)

Lite realiza una limpieza de formato y puede truncar los resultados anteriores de la herramienta cuando `compressToolResults` está habilitado. El plan seguro ejecuta Lite con `compressToolResults: false` y conserva la salida única de la herramienta palabra por palabra.

| Técnica                  | Descripción                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Fusionar líneas en blanco consecutivas y espacios finales                                             |
| `dedupSystemPrompt`      | Eliminar mensajes duplicados del sistema                                                              |
| `compressToolResults`    | Truncar los resultados de la herramienta anterior al límite Lite cuando se permiten pasos con pérdida |
| `removeRedundantContent` | Tira instrucciones repetidas                                                                          |
| `replaceImageUrls`       | Acortar datos de imagen base64 URIs                                                                   |

**Lo mejor para:** Uso siempre activo, flujos de trabajo críticos para la seguridad.

### Modo Estándar (~ 30% de ahorro)

Inspirado en [Caveman](https://github.com/JuliusBrussee/caveman) — elimina las palabras de relleno y las frases detalladas conservando el significado:

- Elimina las palabras de relleno ("por favor", "básicamente", "en realidad")
- Condensa frases detalladas ("con el fin de" → "a", "como resultado de" → "porque")
- Elimina el encuadre cortés ("Me preguntaba si podrías...", "¿Sería posible...")
- Mantiene las palabras de duda ("probablemente", "Creo que"), porque cortarlas indica una suposición como un hecho.
- 30 reglas de expresiones regulares + ajustadas para indicaciones de codificación

**Lo mejor para:** Flujos de trabajo de codificación diarios, equipos conscientes de los costos.

### Modo Agresivo (~ 50% de ahorro)

Gestión inteligente del historial para sesiones largas:

- **Antigüedad del mensaje** Los mensajes más antiguos — se comprimen progresivamente.
- **Compresión de resultados de herramientas** Salidas de herramientas largas — truncadas o elididas (líneas first/last, filtrado de líneas coincidentes, compactación de teclas JSON )
- **Guardias de integridad estructural** — garantiza que los pares `tool_use` + `tool_result` se mantengan consistentes
- **Conciencia de la ventana de contexto** — respeta los límites de tokens por modelo

**Lo mejor para:** Sesiones de depuración extendidas, grandes bases de código.

### Modo Ultra (~ 75% de ahorro)

Compresión máxima para escenarios críticos para tokens:

- **Poda heurística** Poda simbólica de prosa basada en puntuación —
- **Preservación de la estructura** Los bloques de código vallados —, el código en línea, URLs y los identificadores están desechados y recosidos palabra por palabra, nunca podados.
- **Nivel SLM opcional** — un pequeño modelo local puede refinar la poda cuando se configura
- Independiente del modo agresivo: no ejecuta el envejecimiento de mensajes, la compresión de resultados de herramientas ni el resumidor de respaldo (solo una falla del nivel SLM puede enrutar un paso de respaldo a través del modo agresivo)

**Lo mejor para:** Cuando estás alcanzando los límites del contexto repetidamente.

### Modo RTK (60-90% rango ascendente)

El modo RTK está optimizado para resultados detallados de herramientas que aparecen en sesiones de agente de codificación:

- Detecta clases command/output como `git status`, `git diff`, `git log`, ejecutores de pruebas, compilaciones TypeScript/Vite/Webpack, ESLint/Biome/Prettier, npm audit/installs, registros Docker, salida de infraestructura y salida de shell genérica.
- Aplica paquetes de filtros JSON de `open-sse/services/compression/engines/rtk/filters/`
- Importa filtros RTK TOML esquema v1 desde archivos `filters.toml` globales o de proyecto, con validación de pruebas en línea y control de confianza para archivos de proyecto
- Se envía 56 filtros integrados con muestras de verificación en línea
- Elimina secuencias de control ANSI, barras de progreso, líneas repetidas y ruido no procesable.
- Conserva fallas, errores, advertencias, archivos modificados, resúmenes y el final de resultados largos.
- Admite filtros de proyectos controlados por la confianza, filtros globales y recuperación opcional de resultados sin procesar redactados

**Lo mejor para:** Sesiones de agente con transcripciones de salida de archivos, shell, build, test, git, grep y archivos.

### Modo apilado (rango elegible del 78 al 95 %)

El modo apilado ejecuta varios motores en orden. el incorporado** Ahorros estándar** El perfil comienza con `session-dedup → lite`. Un ejemplo de pila para resultados de herramientas ruidosos y prosa detallada es:

```txt
RTK -> Caveman
```

Ese orden mantiene primero la salida terminal/tool compacta y luego aplica la condensación semántica de Caveman al mensaje de lenguaje natural restante. Las canalizaciones apiladas se pueden configurar globalmente o mediante combinaciones de compresión asignadas a combinaciones de enrutamiento.

**Lo mejor para:** Contexto mixto con grandes registros de herramientas más instrucciones humanas o resúmenes de asistente.

---

## Matemáticas de ahorro ascendentes

OmniRoute documenta los ahorros en compresión de dos fuentes: puntos de referencia del proyecto ascendente y la propia composición del motor de OmniRoute.

| Fuente      | Número README ascendente utilizado aquí                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Cavernícola | `~75%` menos tokens de salida, ahorro de salida promedio de referencia `65%`, rango `22-87%` y herramienta de compresión de entrada `~46%` |
| RTK         | ahorros de salida de comando `60-90%` ; muestra de tokens `~118,000 -> ~23,900` de sesión, o `79.7%` guardado (`~80%`)                     |

Para cargas útiles tool/context superpuestas, el ejemplo RTK y Caveman apila los motores:

```txt
RTK -> Caveman
```

Los ahorros combinados son multiplicativos, no aditivos:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Ese número `78-95%` se aplica cuando tanto RTK como Caveman pueden reducir la misma carga útil input/context. El modo de salida de respuesta de Caveman es independiente: cuando está habilitado, use los ahorros de salida propios de Caveman (promedio `65%`, título `~75%`, rango `22-87%` ). El ahorro total en facturación depende de su combinación prompt/output.

### Lo que realmente significa "elegible"

El rango general del 15-95% es real, pero solo se aplica a** redundante o detallado** content — líneas de error repetidas, un registro de compilación que envía spam con la misma advertencia, un volcado `grep` /file-read de gran tamaño. lo hace** no** significa que cada solicitud ahorra esa cantidad.

Verificado empíricamente (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): se produjo un `stacked` (RTK + Caveman) contra un bloque `tool_result` de forma antrópica que contiene 300 líneas de error idénticas** 95,93 % de ahorro en tokens / 96,26 % de ahorro en personajes** — directamente en el rango anunciado. Pero la misma canalización ejecutada con la salida de una herramienta normal y no redundante (una lista de coincidencias `grep` limpia, una lectura breve de un archivo, texto conversacional ordinario) produce correctamente** ahorros casi nulos** , porque no hay nada repetitivo que eliminar y `validateCompression()` (`validation.ts`) se niega a enviar una reescritura que elimine o altere bloques de código, URLs, encabezados, versiones o identificadores constantes TODO EN MAYÚSCULAS.

Esto es lo esperado, un comportamiento seguro, no un error: una sesión de codificación que principalmente limpia archivos reads/greps verá un modesto ahorro total incluso con la compresión completamente habilitada, mientras que una sesión que llega a un bucle fallido o un linter hablador verá el rango completo del 78-95% en ese tráfico. No utilice el bajo porcentaje de ahorro agregado de una sola sesión, ya que la compresión de evidencia está mal configurada. — verifica primero si la salida de la herramienta subyacente fue realmente redundante.

---

## Visualización del ahorro de tokens

```
Sin compresión:       47K tokens enviados al LLM
Con Lite:             40K tokens enviados          (15% ahorrado — seguro, siempre activo)
Con Standard:         33K tokens enviados          (30% ahorrado — reglas de habla cavernícola)
Con Aggressive:       24K tokens enviados          (50% ahorrado — envejecimiento + resumen)
Con Ultra:            12K tokens enviados          (75% ahorrado — poda heurística)
Con RTK:              19K-5K tokens enviados       (60-90% ahorrado en la salida de comandos/herramientas)
Con Stacked:          10K-2.5K tokens enviados     (rango elegible de RTK+Caveman del 78-95%)
```

---

## Configuración

### Panel

Abierto** Contexto** en el tablero:

- **Cavernícola** Selección de modo —, paquetes de idioma, vista previa y valores predeterminados globales
- **RTK** Vista previa del filtro de comandos —, configuración de seguridad RTK y catálogo de filtros
- **Combinaciones de compresión** Canalizaciones de motor con nombre — asignadas a combinaciones de enrutamiento
- **Ajustes** Interruptor maestro —, selección de motor, opción de compresión con pérdida y umbral de activación automática

### Anulación por combo

En** Panel de control → Contexto → Combinaciones de compresión** , asigna un combo de compresión a un combo de enrutamiento:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Esto le permite usar compresión apilada en proveedores de free/coding mientras mantiene el modo ligero en suscripciones pagas.

Esta asignación de "Anulación por combo" es un control diferente del** modo de compresión de combinación de enrutamiento** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Respuestas — el esquema del campo también acepta `rtk`, `stacked` y `omniglyph`) — que override no selecciona una canalización combinada de compresión con nombre; simplemente establece el campo `compressionMode` consultado por `resolveCompressionPlan`. Se puede configurar en la tarjeta combinada (`Dashboard → Combos`) o, desde #6760, por combinación de enrutamiento en la lista "Asignar a enrutamiento" en `Dashboard → Context & Cache → Compression Combos`, justo al lado de la casilla de asignación de canalización documentada anteriormente. Ambas superficies persisten a través del mismo punto final `PUT /api/combos/{id}`.

### Anulación por solicitud

Omita `x-omniroute-compression` para usar el plan configurado, omitiendo los pasos con pérdida a menos que el operador haya optado por participar. Envíe el encabezado para anular el plan para una solicitud HTTP, o en el protocolo de enlace WebSocket Respuestas Codex para configurar la anulación para cada giro en esa conexión. Los interruptores de apagado global y por tecla aún se aplican; un encabezado no puede volver a activar la compresión. Una clave con una lista de motores explícita limita los motores que puede utilizar la solicitud.

| Valor         | Efecto                                                                                                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `off`         | No hay compresión para esta solicitud.                                                                                        |
| `default`     | El perfil predeterminado derivado del panel (ignora el perfil activo). Los motores con pérdidas se dejan de lado.             |
| `safe`        | Utilice el plan configurado sin pasos con pérdidas.                                                                           |
| `allow-lossy` | Mantenga el plan del operador de esta solicitud, incluidos resúmenes, filtros de relevancia y reescrituras de estilo.         |
| `engine:<id>` | Un único motor cuando está habilitado, por ejemplo, `engine:rtk`. Esta es la suscripción por solicitud para ese motor.        |
| `<combo>`     | Un combo con nombre, que coincide primero por nombre (no distingue entre mayúsculas y minúsculas) y luego por identificación. |

Por ejemplo, `x-omniroute-compression: engine:codex-responses` selecciona el habilitado** Salida de la herramienta Respuestas** motor. `x-omniroute-compression: allow-lossy` mantiene el plan configurado. Los nombres de modo básico como `standard` no son selectores a menos que un perfil de compresión guardado tenga ese nombre. Los valores no reconocidos se ignoran, por lo que la solicitud sigue la política configurada.

Cuando se degrada una anulación de enrutamiento, activación automática o predeterminada con pérdida, OmniRoute mantiene en orden los pasos sin pérdidas reconocidos de la canalización apilada configurada. Recurre a `session-dedup → lite` solo cuando no sobrevive ningún paso configurado sin pérdidas.

El panel de configuración** Tubería efectiva** La vista previa muestra el plan para solicitudes ordinarias y, si está configurado, un plan separado para solicitudes que cumplen con el umbral de activación automática.

El plan aplicado se repite en el encabezado de respuesta `X-OmniRoute-Compression: <mode>; source=<source>`, donde `<source>` es uno de `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` o `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Qué se protege

El motor de compresión **siempre conserva:**

- ✅ Bloques de código (delimitados y en línea)
- ✅ URLs y rutas de archivo
- ✅ Estructuras JSON y datos estructurados
- ✅ Identificadores y tokens técnicos protegidos
- ✅ Expresiones matemáticas
- ✅ Definiciones de llamadas a herramientas/funciones
- ✅ Prompts del sistema (en modo lite)

La recuperación de salida sin procesar de RTK censura claves de API comunes, tokens de portador, tokens de Slack, claves de acceso de AWS,
contraseñas, tokens y secretos antes de que se conserve cualquier dato.

---

## Estadísticas de compresión

Cada solicitud comprimida incluye estadísticas en los registros del servidor:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Hoja de ruta por fases

| Fase    | Modos                                                                                                                                                            | Estado       |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Fase 1  | Desactivado, Lite                                                                                                                                                | ✅ Publicada |
| Fase 2  | Standard, Aggressive, Ultra                                                                                                                                      | ✅ Publicada |
| Fase 3  | RTK, Stacked, combinaciones de compresión                                                                                                                        | ✅ Publicada |
| Fase 4  | Estilos de salida, Ultra de nivel SLM, conjunto de evaluación                                                                                                    | ✅ Publicada |
| Fase 4C | Presupuesto de contexto adaptativo («dial») — motor de cálculo + API (`contextBudget` en `PUT /api/settings/compression`) + controles de modo/política del panel | ✅ Publicada |

---

## Agradecimientos

Las reglas de compresión del modo Standard están inspiradas en **[Caveman](https://github.com/JuliusBrussee/caveman)** de **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ más de 51 000) — el proyecto viral «why use many token when few token do trick». Caveman informa de `~75%` menos tokens de salida, un ahorro medio de salida del `65%` en pruebas comparativas, un intervalo de salida del `22-87%` y una herramienta de compresión de entrada de `~46%`.

El modo RTK está inspirado en **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** de **[RTK AI](https://github.com/rtk-ai)** — el proyecto de compresión de salida de comandos de alto rendimiento para terminales, compilaciones, pruebas, git y filtrado de salida de herramientas. RTK informa de un ahorro del `60-90%`, y la sesión de ejemplo de su README muestra un ahorro de `~80%`.

---

## Sistemas de compresión avanzados

Más allá de los 7 modos descritos anteriormente (la fuente también acepta los modos `codex-responses` y `omniglyph`, que esta guía no cubre), las secciones siguientes cubren características que funcionan dentro o junto a esos modos: La compresión de resultados de la herramienta y el envejecimiento progresivo son los pasos 1 y 2 del motor agresivo (modo agresivo y un paso `aggressive` de una canalización apilada), la canalización apilada es cómo se ejecuta el modo apilado, la compresión compatible con caché degrada `aggressive` y `ultra` a `standard` para proveedores de almacenamiento en caché. mientras la compresión está activada, y el Modo de salida de Caveman y los Estilos de salida son instrucciones de aviso del sistema opcionales, desactivadas de forma predeterminada, que dan forma a la salida del modelo en lugar de comprimir la solicitud.

### Compresión basada en caché

Algunos proveedores (como Anthropic con almacenamiento en caché rápido) admiten** almacenamiento en caché rápido** , lo que les permite almacenar en caché partes del mensaje para reducir costos y latencia. Cuando el almacenamiento en caché está habilitado, la compresión agresiva puede en realidad** herir** rendimiento porque cambia los tokens almacenados en caché, invalidando el caché.

El módulo `cachingAware.ts` resuelve esto mediante** detectando el contexto de almacenamiento en caché** y** ajustando la estrategia de compresión** respectivamente.

#### como funciona

1. **Detectar contexto de almacenamiento en caché** — escanea el cuerpo de la solicitud en busca de marcadores `cache_control`
2. **Identificar proveedores de almacenamiento en caché** — Comprueba si el proveedor de destino admite el almacenamiento en caché
3. **Ajustar estrategia** — Degrada `aggressive`/`ultra` a `standard` para proveedores de almacenamiento en caché
4. **Saltar aviso del sistema** Las indicaciones del sistema — generalmente se almacenan en caché, así que no las comprima

El asistente de estrategia también devuelve una bandera `deterministicOnly`, pero el creador del plan consume solo la estrategia — nada en sentido posterior lee la bandera hoy.

#### Ejemplo de código

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### cuando usar

La compresión con reconocimiento de caché es** siempre encendido** — no se necesita configuración. Se activa siempre que la compresión está activada y el proveedor de destino admite el almacenamiento en caché (Anthropic, OpenAI, etc.); Los marcadores `cache_control` explícitos no son necesarios — un proveedor de almacenamiento en caché por sí solo desencadena la degradación, y los marcadores por sí solos nunca lo hacen (la detección de marcadores alimenta la telemetría de la caché, no la decisión de estrategia).

OpenRouter cuenta como proveedor de almacenamiento en caché solo para los modelos `anthropic/*` : las solicitudes mantienen los puntos de interrupción `cache_control` que envió el cliente (4 como máximo) y la protección protege el prefijo, mientras que todas las demás familias OpenRouter (`openai/`, `google/`, `qwen/`,…) permanecen despojadas y sin protección.

#### Estabilidad del prefijo (puntos de interrupción móviles)

Un proveedor hace coincidir un prefijo almacenado en caché por contenido, no por dónde se encuentra el punto de interrupción —, pero el punto de interrupción decide qué prefijo se almacena en caché** en absoluto** . Cuando un cliente mueve su punto de interrupción en cada turno (Claude Code marca el penúltimo mensaje), una transformación que se comporta de manera diferente en un bloque marcado produce un cuerpo cuyos primeros mensajes cambian a medida que avanza el marcador. Luego, el proveedor coincide solo hasta el último punto de interrupción que aún coincide con — por lo general el sistema solicita — y vuelve a facturar todo lo posterior.

Por lo tanto, la compresión debe permanecer** pura función del contenido** : `cache_control` son metadatos que se transmiten intactos, nunca son una razón para saltarse un bloque. Esa regla vincula a los motores por mensaje; `session-dedup` (contenido ya enviado en esta sesión), `read-lifecycle` (solo después de que un read/write posterior toque el mismo camino) y el envejecimiento progresivo (distancia de giro) no son funciones del mensaje únicamente, razón por la cual esos identificadores están fuera de la lista blanca de memorándum determinista (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` comprime un `tool_result` marcado exactamente como uno no marcado por este motivo (regresión: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), y la zona activa (`liveZone.ts`) aplica la misma regla un nivel más arriba al reutilizar un prefijo congelado estable en bytes y superponer solo los marcadores de la solicitud actual.

### Envejecimiento progresivo

Las conversaciones largas acumulan muchos mensajes, pero los más antiguos se vuelven menos relevantes. El módulo `progressiveAging.ts`** degrada los mensajes por distancia de giro** (distancia medida desde el final de la conversación). Con los valores predeterminados enviados (`verbatim: 2, light: 2, moderate: 3`):

- **Últimos 2 turnos (distancia ≤ 2)** : Mantenido palabra por palabra
- **Distancia 3** : Compresión cavernícola (eliminación de relleno)
- **Distancia 4 +** : Mensajes del asistente resumidos; mensajes de usuario reducidos a su primera línea, con un límite de 120 caracteres; otros roles intactos. Las indicaciones del sistema, los mensajes ya antiguos y el último mensaje del usuario siempre se guardan palabra por palabra, independientemente de la distancia. No se elimina nada por completo y la banda `light` es inalcanzable con los valores predeterminados enviados (`light` es igual `verbatim`).

#### Ejemplo de código

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### cuando usar

El envejecimiento progresivo es** siempre encendido** para el modo `aggressive` — es el paso 2 de `compressAggressive()`. El modo Ultra no lo ejecuta. Es particularmente eficaz para:

- Sesiones de codificación de larga duración
- Conversaciones de varios días
- Flujos de trabajo agentes con muchas llamadas de herramientas

### Modo de salida cavernícola

Se agrega el modo de salida cavernícola** instrucciones del sistema** que le piden al modelo en sí una salida concisa — el nivel `lite` pide respuestas concisas que mantengan oraciones completas, `full` le pide que "responda concisamente como un cavernícola inteligente" y `ultra` le pide una salida telegráfica; Las instrucciones solo lo piden, no pueden garantizarlo. Las solicitudes las reciben a través de `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` primero resuelve la selección con la corrección de retrocompatibilidad (`resolveOutputStyleSelection()` en `open-sse/services/compression/outputStyles/backCompat.ts`), que, mientras `outputStyles` está vacío, asigna un `cavemanOutputMode` habilitado al estilo de salida `terse-prose` en `cavemanOutputMode.intensity` (consulte Retrocompatibilidad a continuación); una selección `outputStyles` no vacía se usa tal cual, y `cavemanOutputMode.enabled` y `intensity` no tienen ningún efecto, mientras que su alternancia `autoClarity` aún se aplica. `outputMode.ts` contiene los textos de instrucciones (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), la omisión de contenido y el ayudante de ubicación que utiliza la inyección; su propio inyector `applyCavemanOutputMode()` no tiene un llamador de producción.

#### como funciona

Este modo no comprime la entrada. Agrega un bloque de instrucciones al indicador del sistema (consulte Cómo funciona la inyección a continuación), y cualquier modo de compresión de entrada seleccionado para la solicitud aún se ejecuta después, en el cuerpo que ahora lleva el bloque. Antes de la cláusula de límites compartidos con la que termina cada nivel, el nivel `full` en inglés dice:

> "Responde concisamente como un hombre de las cavernas inteligente. Elimina artículos (a/an/the), relleno (just/really/basically/actually/simply), bromas, coberturas. Fragmentos OK. Sinónimos cortos (grande, no extenso, arregla, no implementa). Mantén toda la sustancia técnica, el código, los errores, URLs y los identificadores exactos".

Esto funciona particularmente bien para:

- Generación de código (salida más tersa = menos tokens)
- Preguntas y respuestas rápidas (sin necesidad de explicaciones elaboradas)
- Procesamiento por lotes (maximizar el rendimiento)

#### cuando usar

El modo de salida cavernícola es** optar por** . Con la compresión activada (`enabled: true`, el interruptor maestro en la página Configuración de compresión), actívela con `cavemanOutputMode.enabled`; `intensity` elige `lite`, `full` o `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Un combo de compresión** Modo de salida** toggle (`outputMode`, nivel en `outputModeIntensity`) establece el mismo interruptor para las solicitudes a las que se aplica combo, y la herramienta `omniroute_set_compression_engine` MCP lo escribe a través de su argumento booleano `outputMode`. Una selección `outputStyles` que no esté vacía tiene prioridad sobre este modificador. En el tablero, habilitando el** prosa concisa** El estilo de salida inyecta el mismo bloque (consulte Estilos de salida a continuación).

### Estilos de salida (catálogo)

El modo de salida cavernícola anterior es el** ruta heredada de estilo único** . La fase 4 lo generalizó en un catálogo de estilos de salida componibles: `OUTPUT_STYLE_CATALOG` en `open-sse/services/compression/outputStyles/catalog.ts`. Cada estilo es una instrucción del sistema que solicita al propio modelo una salida más económica; Los estilos se pueden habilitar juntos y se inyectan en el orden del catálogo.

| Estilo                                          | `id`            | que hace                                                                                                                                                                                                                                                               | Idiomas de instrucción                        |
| ----------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| prosa concisa                                   | `terse-prose`   | Soltar filler/articles/hedging; mantener exacta la sustancia técnica. El mismo texto que el modo de salida heredado del cavernícola (referenciado, no reescrito).                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Menos código                                    | `less-code`     | Escalera YAGNI : cambio de trabajo más pequeño, sin abstracciones no solicitadas.                                                                                                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Cola de caballo (desarrollador senior perezoso) | `ponytail`      | "El mejor código es el código que nunca se escribe": reutilizar la reescritura >, causa raíz del síntoma >, diferencia de trabajo más corta.                                                                                                                           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Tengo ADHD (acción-primero)                     | `i-have-adhd`   | Acción primero (command/path/snippet antes de prosa), pasos acotados numerados, ONE siguiente paso concreto, no preamble/recap/closers. Adaptado de [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtro UI antideslizamiento                     | `antislop-ui`   | Cada técnica visual debe pasar una prueba de propósito (jerarquía, identidad, legibilidad); sin gradients/glass/glow predeterminado, paleta limitada, sin diseños de plantilla. Ambos estilos anti-slop añaden un límite sin controles muertos ni reclamos fabricados. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Copia antislop y filtro humano.                 | `antislop-copy` | Copia específica (sin em dash, CTAs genérico, palabras de moda, cierres de chatbot, hechos inventados) más reglas de personas: contraste WCAG AA, enfoque visible, alcance del teclado, estados empty/loading/error, reflujo móvil.                                    | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Conciso CJK (文言)                              | `terse-cjk`     | respuesta `full`/`ultra` en chino clásico (文言); `lite` solo pide respuestas breves sin palabras funcionales, bromas ni adornos.                                                                                                                                      | zh (localizado, ver más abajo)                |

Cada estilo incluye tres niveles de intensidad — `lite`, `full`, `ultra` — y cada nivel termina con la cláusula de límites compartidos (`SHARED_BOUNDARIES` en `outputMode.ts`), que mantiene exactos los bloques de código, rutas de archivos, comandos, errores y URLs. Los textos de nivel `terse-prose` y `terse-cjk` añaden identificadores a esa lista.

`terse-cjk` tiene acceso local a `zh` en dos lugares. La página Configuración de compresión enumera su fila solo cuando el idioma UI del panel es chino (`zh-CN` o `zh-TW`), y `applyOutputStyles()` la inyecta solo cuando el idioma resuelto de la solicitud (consulte Selección de idioma a continuación) es `zh`. Ocultar la fila no borra una selección `terse-cjk` guardada: la configuración API acepta cualquier ID de estilo y guardar otros estilos en la página la mantiene. En el momento de la solicitud, la verificación de idioma `applyOutputStyles()` es la única puerta de acceso local.

#### Cómo funciona la inyección

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) resuelve la selección en el catálogo (los identificadores desconocidos y los estilos que no coinciden con la configuración regional se descartan, nunca es un error; una selección que no se resuelve en ningún estilo deja el cuerpo sin cambios, se omite como `no_styles`), concatena las instrucciones seleccionadas en el orden del catálogo, agrega la cláusula de límites** una vez** (más la cláusula de seguridad, `SAFETY_BOUNDARIES` o su traducción, cuando se selecciona `less-code` o `ponytail` ), y comienza el bloque con un único marcador de idempotencia (`[OmniRoute Output Styles]`), por lo que volver a aplicar no es una operación. Cuando el idioma resuelto (consulte Selección de idioma a continuación) tiene una traducción, se inyecta la instrucción localizada en lugar del inglés.

La verificación de idempotencia se ejecuta antes de omitir el contenido. Si el marcador `[OmniRoute Output Styles]` ya aparece en el campo `system` de nivel superior, un mensaje del sistema con contenido de cadena o el campo Respuestas `instructions` para el formato de solicitud correspondiente, el cuerpo se deja sin cambios como `already_applied`. El** Omisión de claridad automática** toggle (`cavemanOutputMode.autoClarity`, activado de forma predeterminada) verifica el texto del usuario humano en busca de palabras clave de seguridad, acción irreversible, aclaración o sensible al orden. Omite las respuestas del asistente, la salida de la herramienta y aprovecha los segmentos `<system-reminder>` dentro del texto del usuario. El texto recordatorio original aún llega al modelo. Por defecto, el último texto humano decide en cada turno. Con `cavemanOutputMode.cacheStableDecision` activado (desactivado de forma predeterminada; configúrelo a través de `PUT /api/settings/compression`), una solicitud cuyo destino admita el almacenamiento en caché de mensajes o que lleve un marcador de caché permite que el primer mensaje humano establezca la elección para la conversación. Las indicaciones de texto posteriores mantienen el mismo prefijo del sistema y los límites de seguridad existentes del estilo. Al desactivar la claridad automática se omite la verificación de palabras clave. Las solicitudes que transportan medios aún omiten la inyección de estilo para preservar la conexión a tierra multimodal.

Cuando el bypass permite pasar un turno con mensajes, `placeSystemInstruction()` usa la primera ubicación coincidente:

1. Un mensaje inicial del sistema con contenido de cadena: el bloque se agrega después de su texto.
2. El campo `system` de nivel superior: el bloque se agrega después del texto de una cadena o se agrega como un nuevo bloque de texto a una matriz de bloques de contenido.
3. El primer mensaje posterior del sistema con contenido de cadena: el bloque se agrega después de su texto.
4. Una solicitud Claude Messages almacenable en caché sin un aviso del sistema, con `cacheStableDecision` habilitado: el nuevo campo `system` de nivel superior mantiene el bloque en el prefijo.
5. Una solicitud de finalización de chat que se puede almacenar en caché sin un aviso del sistema, con `cacheStableDecision` habilitado: un mensaje inicial del sistema mantiene el bloque en la misma posición.
6. De lo contrario, agregue un mensaje final del sistema. La traducción Claude lo maneja de acuerdo con la política de giro del sistema de la ruta.

Para un cuerpo de Respuestas, Auto-Clarity verifica la cadena `input` o el usuario humano entrega una matriz `input`. El bloque se agrega a la cadena `instructions` o se convierte en `instructions` si el cuerpo lleva `input` y no tiene una cadena `instructions`. Un cuerpo sin un campo de cadena `instructions` ni una cadena o matriz `input` no se modifica y se omite como `no_messages`.

#### Cómo habilitar

En el tablero:** Contexto de compresión Configuración de compresión →** (`/dashboard/context/settings`), sección de estilos de salida: una fila por estilo con un interruptor on/off y un selector de nivel. Los estilos se inyectan mientras la compresión está activada (el interruptor principal de la página, `enabled`). El** Omisión de claridad automática** alternar está en el** Cavernícola** página (`/dashboard/context/caveman`), en su** Modo de salida** tarjeta. Mediante programación, la configuración de compresión persiste la selección como:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Retrocompatibilidad: mientras `outputStyles` está vacío, la configuración `cavemanOutputMode.enabled` heredada se asigna a `terse-prose` en `cavemanOutputMode.intensity`. Luego, el bloque comienza con el marcador `[OmniRoute Output Styles]`, donde el inyector `applyCavemanOutputMode()` heredado escribió `[OmniRoute Caveman Output Mode]`. Debajo del marcador, el texto coincide con la inyección heredada en en, pt-BR, es, de, fr, it, ru, id y vi; en ja y zh lleva un espacio adicional antes de la cláusula de límites. `terse-prose` se traduce a pt-BR, es, de, fr, it, ru, zh, ja, id y vi, por lo que una solicitud cuyo idioma resuelto es `hu` obtiene el texto en inglés donde el inyector heredado usó el húngaro.

Output-style language selection (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): with `languageConfig.enabled` on, `autoDetect` samples human user text from `messages` or Responses `input` and runs the Caveman engine's language detector (`detectCompressionLanguage()`). It reads the latest text-bearing user prompt, or the first one on a cacheable request when `cavemanOutputMode.cacheStableDecision` is on. The detector returns `zh` for text with Han characters and no kana; otherwise it returns whichever of `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` and `id` has the most hint matches, and `en` when none match — text it cannot classify gets English, never `defaultLanguage`, and `vi` is never detected although the styles ship `vi` text. When the request has no human user text, or with `autoDetect` off, `defaultLanguage` applies, then English. With `languageConfig.enabled` off, the language is English — unless a compression combo applies to the request (a combo assigned to the request's routing combo, or the default compression combo chatCore falls back to for the built-in stacked pipeline): applying a combo turns `languageConfig.enabled` on for that request and sets `defaultLanguage` from the combo's language packs (the saved value if it is one of the combo's packs, otherwise the combo's first pack, which defaults to `en`), while the saved `autoDetect` (on by default) still applies. The Caveman input engine picks its rule-pack language differently — per text part and, with auto-detect off, gated on `enabledPacks`.

La matriz de lenguaje de estilo × está fijada por `tests/unit/compression/output-styles-i18n-matrix.test.ts`: cada estilo de catálogo necesita una entrada en el `BASELINE_LANGUAGES` de la prueba; un estilo que no está controlado por la configuración regional debe enviar una traducción pt-BR (el `terse-cjk` controlado por la configuración regional está exento de esta regla) a menos que esté listado en `KNOWN_ENGLISH_ONLY`, que puede contener solo estilos sin ninguna traducción — si un estilo listado que tiene alguna traducción no pasa la prueba; y un estilo no pasa la prueba cuando pierde un idioma que su entrada `BASELINE_LANGUAGES` enumera. Para agregar un estilo, consulte [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Compresión de resultados de herramientas

`compressToolResult()` en `open-sse/services/compression/toolResultCompressor.ts` comprime el texto del resultado de la herramienta con** 5 estrategias** . Los prueba en este orden y la primera estrategia habilitada cuya verificación coincida con el contenido decide el resultado:

1. **`fileContent`** : contenido de 3 o más líneas en el que al menos una línea, ignorando la sangría inicial, comienza con `import`, `export`, `function`, `class`, `const`, `let`, `var` o `return` (la palabra clave más un espacio), o con `if`, `for` o `while` seguido de `(` o un espacio seguido de `(`, mantiene sus primeras 20 y últimas 5 líneas, con el medio elidido marcado.
2. **`grepSearch`** : contenido con al menos una línea del formato `<path>:<digits>:`, donde el texto antes de los primeros dos puntos no tiene espacios en blanco, mantiene solo esas líneas, como máximo 30, seguidas de un recuento de las coincidencias adicionales y la lista de archivos coincidentes; cada dos líneas se eliminan. Una de esas líneas es suficiente para activar la estrategia, por lo que también cuenta una línea de registro que comienza con una marca de tiempo como `12:30:45`.
3. **`shellOutput`** : la salida que contiene una secuencia ANSI CSI (`ESC[` luego dígitos o punto y coma luego una letra, como en los códigos de color) o un `$` seguido de espacios en blanco en cualquier parte del texto pierde esas secuencias (se mantienen otros escapes, como `ESC[?25l` o una secuencia de título de ventana OSC ) y mantiene sus últimas 50 líneas, con líneas repetidas consecutivas colapsadas. Debido a que esta verificación se ejecuta antes de `json` y `errorMessage`, JSON o la salida de error que contiene dicho `$` nunca llega a ellos mientras `shellOutput` está activado.
4. **`json`** : se resume una carga útil JSON de más de 2000 caracteres que comienza con `{` o `[` (después de un espacio en blanco opcional) y se analiza: una matriz de más de 7 elementos mantiene sus primeros 5 y últimos 2 elementos y su recuento total, y un objeto mantiene sus primeras 20 claves, con cada objeto anidado o valor de matriz reemplazado por un marcador de posición `{…N keys}` (para una matriz, N es su longitud) y un marcador `_remaining_<N>_keys` que cuenta las claves eliminadas más allá de las primeras 20. Los valores escalares se copian completos, por lo que un objeto de 20 claves o menos sin valores anidados solo se vuelve a sangrar — uno minificado gana caracteres y permanece sin cambios.
5. **`errorMessage`** : salida que contiene, en cualquier lugar y en cualquier letra mayúscula, `error:`, `error` (la palabra seguida de un espacio, como en `no error found`), `[error]`, `exception:`, `exception` seguida de un espacio, `[exception]` o `traceback` mantiene su primera línea, las siguientes 10 líneas y las últimas 3, con un marcador `… [N frames elided] …` en lugar de las líneas entre ellas. El marcador aparece solo cuando más de 13 líneas siguen a la primera línea, por lo que la salida de error de 14 líneas o menos no se acorta (en 12 o 13 líneas, las últimas 3 líneas repetidas ya se mantienen).

Después de que una estrategia coincide, incluso una que no ahorra nada, las estrategias posteriores no se prueban. Cuando la estrategia de coincidencia no guarda tokens estimados (longitud ÷ 4, redondeado hacia arriba) — por ejemplo, un archivo similar a un código de 25 líneas o menos, o una matriz JSON de más de 2000 caracteres con 7 elementos o menos — el motor agresivo mantiene el resultado original de la herramienta: ambas personas que llaman (`compressAggressive()` y `compressAnthropicToolResultBlock()`) conservan el original cuando `saved` es 0 o menos, mientras que `compressToolResult()` sigue devolviendo el resultado de esa estrategia. El paso de resultado de la herramienta no es la última palabra: el resumidor alternativo del motor aún puede acortar un mensaje `tool` o `function` de más de 8192 caracteres (`maxTokensPerMessage`, 2048, multiplicado por 4).

#### cuando usar

La compresión de resultados de la herramienta es el paso 1 del motor agresivo (`compressAggressive()` en `open-sse/services/compression/aggressive.ts`), por lo que se ejecuta en modo agresivo y en un paso `aggressive` de una canalización apilada. Comprime los mensajes `tool` y `function` en forma de OpenAI y el texto dentro de los bloques Anthropic `tool_result`. Cada estrategia tiene su propio interruptor en `aggressive.toolStrategies`, todo activado de forma predeterminada. En el tablero, los interruptores están en la página de Caveman.** Avanzado** ver mientras la compresión está activada y el modo predeterminado es Agresivo.

### Tubería apilada

El modo apilado se ejecuta** múltiples motores en secuencia** — generalmente RTK primero (60-90% de ahorro en la salida de la herramienta), luego Caveman en el texto restante (~ 46% de ahorro en la entrada). Compuesto, ese es el** 78-95% rango elegible** (consulte Matemáticas de ahorro ascendentes arriba): `1 - (1 - 0.60..0.90) × (1 - 0.46)` promedia ≈ 89%.

#### como funciona

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### cuando usar

Utilice el modo apilado para:

- Flujos de trabajo con muchas herramientas (codificación agente, investigación)
- Procesamiento por lotes económico
- Cuando necesita el máximo ahorro de tokens

Las canalizaciones apiladas se configuran a través de la configuración de compresión `stackedPipeline` global, o mediante un combo de compresión con nombre asignado a un combo de enrutamiento (consulte Anulación por combo más arriba) — no a través de un `modePack` de combo automático (ese campo solo vuelve a ponderar la selección del modelo de combo automático y `stacked` no es un nombre de paquete válido).

---

## Anulaciones de combinación de compresión

Puede anular el modo de compresión global **por combinación** para ajustar con precisión el comportamiento
en distintos casos de uso:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Esto resulta útil para:

- **Combinaciones de programación**: Use el modo `aggressive` para sesiones largas
- **Combinaciones de preguntas y respuestas rápidas**: Use el modo `lite` para obtener respuestas rápidas
- **Combinaciones con uso intensivo de herramientas**: Use el modo `stacked` para maximizar el ahorro
- **Combinaciones de producción**: deje desactivada la anulación para los proveedores con almacenamiento en caché; el ajuste siempre activo
  que tiene en cuenta la caché cambia automáticamente `aggressive`/`ultra` a `standard`
  (no existe un modo `cache-aware` seleccionable)

---

## Véase también

- [Configuración del entorno](../reference/ENVIRONMENT.md) — Variables de entorno de compresión
- [Guía de arquitectura](../architecture/ARCHITECTURE.md) — Funcionamiento interno de la canalización de compresión
- [Guía del usuario](../guides/USER_GUIDE.md) — Primeros pasos con la compresión
- [Compresión RTK](./RTK_COMPRESSION.md) — Filtros RTK, modelo de confianza, puerta de verificación y recuperación de la salida sin procesar
- [Motores de compresión](./COMPRESSION_ENGINES.md) — Caveman, RTK, apilamiento, API, MCP y panel de control
- [Formato de las reglas de compresión](./COMPRESSION_RULES_FORMAT.md) — Formato del paquete de reglas JSON
- [Paquetes de idiomas de compresión](./COMPRESSION_LANGUAGE_PACKS.md) — Reglas de Caveman específicas de cada idioma

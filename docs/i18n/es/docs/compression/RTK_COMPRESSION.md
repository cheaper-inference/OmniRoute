# RTK Compression (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

La compresión RTK es el motor de compresión de OmniRoute que tiene en cuenta los comandos para la salida del terminal y de las herramientas. Está
diseñado para sesiones de agentes de programación en las que la mayor parte del crecimiento del contexto proviene de registros de pruebas, salida de compilación,
ruido de gestores de paquetes, transcripciones del shell, salida de Docker, salida de git y trazas de pila.

RTK puede ejecutarse directamente con `defaultMode: "rtk"` o como primer paso de una canalización apilada, normalmente:

```txt
rtk -> caveman
```

Ese orden comprime primero la salida ruidosa de las máquinas y después permite que Caveman condense el texto restante.

El proyecto original de RTK informa de un ahorro del `60-90%` en la salida de comandos. La sesión de ejemplo de su README pasa de
`~118,000` tokens estándar a `~23,900` tokens de RTK, lo que supone un ahorro del `79.7%` (`~80%`). OmniRoute utiliza
ese promedio del proyecto original para calcular el ahorro apilado con la compresión de entrada de Caveman:

```txt
Promedio de RTK:  80% de ahorro
Entrada Caveman:  46% de ahorro
Apilado:          1 - (1 - 0.80) * (1 - 0.46) = 89.2% de ahorro
Intervalo:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Qué Comprime

El catálogo integrado incluye actualmente 56 filtros en estas categorías:

| Categoría | Ejemplos                                                        |
| --------- | --------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`               |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, pruebas de Cargo |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx   |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler   |
| `shell`   | `ls`, `find`, `grep`, registros genéricos de shell              |
| `docker`  | `docker ps`, registros de Docker                                |
| `infra`   | Terraform, OpenTofu, `systemctl status`                         |
| `generic` | salida JSON, trazas de pila, fallback genérico de salida        |

El detector en `open-sse/services/compression/engines/rtk/commandDetector.ts` clasifica la salida
antes de la selección del filtro. Los filtros también pueden coincidir por patrón de comando o
expresión regular de salida cuando una clase de comando no es suficiente.

## Resolución de filtros

RTK carga los filtros en este orden:

1. Filtros del proyecto de `.rtk/filters.toml` y `.rtk/filters.json`, solo cuando son de confianza.
2. Filtros globales de `DATA_DIR/rtk/filters.toml` y `DATA_DIR/rtk/filters.json`.
3. Filtros integrados de `open-sse/services/compression/engines/rtk/filters/`.

Dentro del mismo ámbito, los filtros del esquema v1 de RTK TOML tienen prioridad sobre los filtros JSON de OmniRoute. Las expresiones TOML
`match_command` se comprueban antes que la coincidencia por tipo de comando, de modo que un filtro importado específico para un comando
pueda sustituir a un filtro más amplio del mismo ámbito. El ámbito del proyecto sigue teniendo prioridad sobre el ámbito global,
independientemente del formato del archivo.

Los filtros del proyecto están sujetos intencionadamente a una comprobación de confianza porque los filtros de expresiones regulares pueden cambiar cómo se muestra la salida de las herramientas
a los agentes. Un archivo de filtros del proyecto se acepta cuando se cumple una de estas condiciones:

- `rtkConfig.trustProjectFilters` es `true`.
- Se establece `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` contiene el hash SHA-256 correspondiente al archivo de filtros del proyecto.

Ejemplo de archivo de confianza:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Los hashes son independientes: `filtersSha256` confía en `.rtk/filters.json`, mientras que `filtersTomlSha256`
confía en `.rtk/filters.toml`. Editar cualquiera de los archivos invalida únicamente su propia entrada de confianza. Los archivos globales
son instalados por el administrador y utilizan el comportamiento de confianza existente para los filtros globales.

Los filtros personalizados pueden ser un objeto de filtro o una matriz de objetos de filtro. Los filtros personalizados no válidos se
omiten y se incluyen en los diagnósticos de `/api/context/rtk/filters`. Los filtros integrados no válidos provocan un error inmediato.

## Compatibilidad con el esquema TOML v1 de RTK

OmniRoute puede analizar, validar, probar e instalar archivos de filtros declarativos mediante el esquema TOML v1 de RTK.
Los campos compatibles son `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` y las pruebas en línea `[[tests.<filter>]]`.
Se rechazan los campos desconocidos, las expresiones regulares no válidas o inseguras, las reglas simultáneas de eliminación y conservación, los archivos de más de
1 MiB y las referencias a filtros desconocidos. Un archivo cuyas pruebas en línea fallen puede
validarse para su inspección, pero no puede instalarse ni cargarse. Los fallos al cargar archivos personalizados siguen
un comportamiento abierto ante fallos: el archivo no válido se omite y los filtros restantes continúan funcionando.

OmniRoute recibe la salida de la herramienta después de que el cliente ya la haya capturado, por lo que `filter_stderr = true`
no puede cambiar la captura del proceso. El campo se acepta sin realizar ninguna operación y la validación devuelve una advertencia.
Esto se describe intencionadamente como **compatibilidad con el esquema TOML v1 de RTK**, no como compatibilidad total
con el ejecutable RTK, los hooks de shell, las implementaciones de comandos en Rust ni la estructura de su almacén de confianza.

La vista avanzada de RTK del panel acepta TOML pegado o cargado. La validación es de solo lectura.
La instalación escribe `DATA_DIR/rtk/filters.toml` de forma atómica con permisos restrictivos y actualiza
el catálogo de filtros activo sin necesidad de reiniciar. Reemplazar un archivo existente requiere la confirmación explícita de `overwrite`
y crea primero `DATA_DIR/rtk/filters.toml.bak`.

## DSL de filtros

Los filtros utilizan el esquema JSON descrito en [Formato de reglas de compresión](./COMPRESSION_RULES_FORMAT.md).
El entorno de ejecución aplica estas etapas en orden:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> descartar/incluir líneas
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Campos importantes:

| Campo                        | Propósito                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Eliminar las secuencias de color/control del terminal antes de buscar coincidencias |
| `rules.filterStderr`         | Normalizar los prefijos comunes de stderr antes de buscar coincidencias o filtrar   |
| `rules.replace`              | Aplicar reemplazos ordenados mediante expresiones regulares                         |
| `rules.matchOutput`          | Devolver un resumen compacto cuando la salida coincida con una condición conocida   |
| `rules.matchOutput[].unless` | Omitir el atajo cuando exista un patrón de error o fallo                            |
| `rules.dropPatterns`         | Eliminar líneas irrelevantes                                                        |
| `rules.includePatterns`      | Dar prioridad a las líneas que permiten actuar                                      |
| `rules.collapsePatterns`     | Contraer líneas coincidentes repetidas                                              |
| `rules.deduplicate`          | Activación opcional por filtro: contraer líneas duplicadas consecutivas             |
| `rules.truncateLineAt`       | Truncamiento por línea compatible con Unicode                                       |
| `rules.onEmpty`              | Mensaje alternativo si se filtran todas las líneas                                  |
| `tests[]`                    | Ejemplos en línea utilizados por la puerta de verificación                          |

Se espera que los filtros integrados incluyan ejemplos de `tests[]` en línea. Los filtros personalizados también deberían incluirlos,
especialmente cuando se comparten entre proyectos.

## Deduplicación de líneas (dos capas)

RTK combina las líneas duplicadas en dos capas independientes:

1. **`deduplicate` por filtro (opcional, valor predeterminado `false`).** Un filtro puede establecer `rules.deduplicate: true`
   para combinar líneas duplicadas consecutivas _dentro de la salida coincidente de ese filtro_, antes del truncamiento.
   Esto se ejecuta dentro de `lineFilter.ts`. Para los filtros heredados, se habilita automáticamente cuando el filtro define
   `collapsePatterns`. Esquema: `deduplicate: z.boolean().default(false)` en
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` para todo el motor (valor predeterminado `3`).** Después de ejecutar todos los filtros, el motor combina
   cualquier secuencia de `>= deduplicateThreshold` líneas consecutivas idénticas en todo el resultado
   (`deduplicateRepeatedLines`, aplicado en `engines/rtk/index.ts`). Durante la normalización, el valor se limita al intervalo de 2 a 100.

La pasada por filtro se ejecuta primero (dentro del filtro) y la pasada para todo el motor se ejecuta al final (sobre la salida
unida), por lo que ambas se combinan sin contabilizar dos veces.

## Agrupación de líneas (`enableGrouping`)

Cuando `rtkConfig.enableGrouping` es `true` (valor predeterminado `false`), RTK ejecuta una pasada adicional de `groupSimilarLines`
sobre el resultado posterior a la deduplicación, que combina secuencias de líneas consecutivas _casi equivalentes_ (no idénticas byte a byte).
`rtkConfig.groupingThreshold` (valor predeterminado `3`) es la longitud mínima de la secuencia que activa
la agrupación. Esta es la contraparte estructural de `deduplicateThreshold`: la deduplicación gestiona repeticiones exactas,
mientras que la agrupación gestiona «la misma forma con pequeñas diferencias». Ambas opciones forman parte del JSON `rtkConfig`
conservado en la tabla `key_value` (consulte Configuración más arriba), por lo que el ajuste persiste tras los reinicios.

## Representadores estructurales (optar por participar)

El resultado de una herramienta se puede resumir por su formato en lugar de cortarlo por los filtros. Esto está desactivado de forma predeterminada y necesita todo: el indicador de función `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (consulte [Indicadores de funciones](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` y una solicitud cuya política de compresión permita RTK (una solicitud `safe` nunca ejecuta RTK, por lo que nunca llega a esta ruta). Con cualquiera de ellos desactivado, la salida es idéntica en bytes a la canalización heredada. La bandera se lee una vez por solicitud en el punto de entrada de la compresión y viaja con la solicitud a la clave de memorización y al trabajador de compresión; no se puede configurar desde `stepConfig`.

El primer formato es un `git diff` unificado (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Mantiene cada encabezado de archivo, metadatos importantes (archivos creados, eliminados, renombrados, copiados y modificados en modo), cada encabezado de fragmento y cada línea modificada, agrega un recuento `# +N -M` por archivo calculado a partir de la entrada completa y elimina los identificadores de blob y el contexto sin cambios. El envío vive en `engines/rtk/renderers/structural.ts`:

- Se ejecuta en la salida original, antes de cualquier filtro, desduplicación o truncamiento. Un resumen aceptado va directamente a la contabilidad de tokens y la retención de resultados brutos.
- El formato proviene del comando de shell correlacionado (`git diff` / `git show`) cuando existe uno; de lo contrario, de una firma diff en la primera línea. Las herramientas que no son de shell, el texto asistente y los bloques de código nunca se enrutan aquí, con una excepción: la herramienta nativa `Grep` (consulte "Buscar coincidencias" a continuación), seleccionada por nombre de herramienta; en un cuerpo de Respuestas solo está un `local_shell_call_output` elegible. Los bloques Anthropic `tool_result` marcados como `is_error: true` o que llevan `cache_control` se devuelven intactos, como antes.
- Se devuelve una diferencia reconocida que no se puede resumir fielmente.** sin alterar** : diferencias combinadas (fusionadas), marcadores de conflicto, secciones binarias (`Binary files … differ`, `GIT binary patch`), fragmentos cuyos recuentos de líneas declaradas no coinciden, salida de diferencia de palabras (`--word-diff`, `--color-words` o un fragmento sin línea modificada), secciones truncadas o texto final. Lo mismo se aplica cuando el resumen excede `maxLinesPerResult` / `maxCharsPerResult` (después del escalamiento de intensidad de `effectiveMaxLines`, que nunca va por debajo de una línea, por lo que un `maxLinesPerResult` de `0` es un presupuesto de una línea aquí exactamente como en la ruta heredada) o no es menor en tokens.
- Límite de análisis: la entrada de más de 512 KiB, 8192 líneas o 16 KiB (UTF-8 bytes) en una línea omite el analizador y utiliza el RTK heredado; se registra la regla `rtk:structural:over-budget` para poder medir la incidencia.
- Un proyecto o filtro global que coincida con el comando, cualquier filtro habilitado explícitamente o el filtro coincidente que esté explícitamente deshabilitado mantiene la ruta heredada. La lista de permitidos `rtkConfig.renderers` se compara con el nombre del formato (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, un nombre de corredor para la salida de la prueba y los formatos de listado a continuación).

### listados de archivos

`engines/rtk/renderers/fileListing.ts` resume listados de directorios y archivos. Cada nombre y camino se guarda; sólo se eliminan las columnas que no contienen información de ruta. Nombres de la lista de permitidos entre paréntesis.

| Fuente (nombre `rtkConfig.renderers` )                   | Reconocido por                                                                                                                                                                   | Resumen                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                     | comando correlacionado con un grupo de opciones cortas que contiene `l`                                                                                                          | línea `total`, luego `mode size name` por entrada (los enlaces simbólicos mantienen `name -> target`). Se eliminan los recuentos de enlaces y las fechas; un owner/group idéntico en cada línea se convierte en una línea `owner:group` ; de lo contrario, permanece por entrada.                                |
| `find` (`shell-find`)                                    | comando correlacionado                                                                                                                                                           | Rutas agrupadas por directorio como `dir/ (N)` más los N nombres sangrados, en orden de primera aparición. Un directorio con menos de 3 entradas mantiene sus rutas completas.                                                                                                                                   |
| `tree` (`shell-tree`)                                    | comando correlacionado, o (sin comando) una línea raíz, un conector en la línea 2 y un pie de página cuyos recuentos coincidan                                                   | Dos espacios por nivel en lugar de dibujar caracteres (Unicode, ASCII y diseños sin espacios), `/` después de un directorio que tiene hijos, el pie de página se mantiene palabra por palabra.                                                                                                                   |
| Listados nativos `Glob` y directorios (`native-listing`) | nombre de la herramienta `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` o `dir` (cualquier caso) | Una ruta por línea, opcionalmente detrás de un encabezado `Found N files` cuyo recuento debe coincidir. Agrupados como para `find`, pero una serie de rutas finaliza cuando cambia el directorio, porque el orden de un resultado Glob es significativo. El sobre del mensaje `tool_result` /tool nunca se toca. |

Se devuelve un listado** sin alterar** cuando alguna línea no está clasificada: un diagnóstico (`find: …: Permission denied`, `ls: cannot open …`), una nota de truncamiento, coincidencias de búsqueda (`path:12:text`), un `Found N` o un recuento de pie de página incorrecto, terminaciones CRLF/LF mixtas (un CR solitario puede ser parte de un nombre) o una opción que cambia el diseño (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). Los listados CRLF se leen y resumen con LF. `ls` sin `-l`, una tubería hacia cualquier cosa que no sea `head`/`tail`/`sort`/`uniq`/`cat` y un resultado `find` o `ls` sin ningún comando correlacionado permanece en la ruta heredada. Sin un ahorro en tokens, o por encima de los límites de líneas y caracteres RTK, el original también se conserva.

### Buscar coincidencias (`rg`, `grep`, `ag`, `Grep` nativo)

`renderSearchMatches` (`renderers/searchMatches.ts`, formato `shell-grep`) resume el resultado de la búsqueda en modo contenido, donde cada línea es `path:line:text` (`rg -n`, `grep -rn`). Por archivo, en el orden visto por primera vez, mantiene la ruta, el número total de coincidencias, las primeras cinco coincidencias palabra por palabra (incluido el número de línea) y un recuento `(+N omitted)` ; un encabezado `N matches in M files` de una línea abre el resumen. El comando se reconoce a partir de la llamada de shell correlacionada (`rg`, `grep`, `ag`) y la salida también debe abrirse como una lista de coincidencias; de lo contrario, se ejecuta la ruta heredada. Para `rg` y `grep` el comando también tiene que solicitar números de línea (`-n`, `--line-number`, `--vimgrep`; gana el último de `-n` / `-N` / `--no-line-number` ): sin ellos, un prefijo numérico es el contenido del archivo, no una ubicación, por lo que la salida vuelve sin cambios.

La herramienta `Grep` nativa se enruta por su nombre de herramienta (no distingue entre mayúsculas y minúsculas) a través de `NATIVE_TOOL_ROUTES` en `structural.ts`, porque RTK nunca ejecuta filtros de shell en herramientas que no son de shell. La salida en modo contenido se resume de la misma manera; un encabezado `Found N matches` opcional y un pie de página `[Showing results with pagination = …]` se mantienen palabra por palabra, por lo que el sobre sobrevive. Las salidas `files_with_matches`, count y "nomatches" no se abren como una lista de coincidencias y permanecen en la ruta heredada.

El renderizador valida todo el listado y rechaza la primera línea que no encaja: una línea de contexto (`path-12-text`) o separador `--`, un aviso `Binary file … matches`, un error I/O como `rg: … No such file or directory`, una línea en blanco, un campo de línea no numérico o una ruta con dos puntos ambiguos (una ruta de unidad Windows ). Por lo tanto, un listado que comienza siendo válido y termina con una línea desconocida se devuelve completo, nunca con un recuento parcial.

### Estado de Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formato `git-status`) acepta solo la forma textual v1: una línea `## branch` opcional, luego entradas `XY path`. Mantiene el ramal palabra por palabra y divide las entradas en `staged`, `unstaged`, `unmerged`, `untracked` y `ignored`, cada una con su total. Debajo de ambos aparece un archivo modificado en ambos ejes (`MM`), con la letra de cada eje; los cambios de nombre y las copias se mantienen en ambos lados (`R old.ts -> new.ts`). Las entradas preparadas, no preparadas y no fusionadas se enumeran en su totalidad; Los archivos ignorados y sin seguimiento se agrupan por directorio con un total y sus primeros tres nombres. Las rutas citadas (nombres con espacios o bytes especiales) se enumeran como escritas, nunca reagrupadas.

El comando debe solicitar este formato (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); el `git status` legible por humanos permanece en el camino heredado. salida `-z` (NUL separado), porcelana v2, códigos de color, letras de estado desconocidas, un cambio de nombre sin ambos lados, una línea `##` después de la primera o cualquier línea perdida se devuelven en su totalidad: `-z` y v2 se reconocen solo desde el comando, por lo que nunca alcanzan un filtro de truncamiento.

### Salida del corredor de prueba (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) resume una ejecución de prueba que probablemente pasó. El formato recibe el nombre del comando correlacionado (`vitest`, `jest`, `pytest`, también detrás de `npx`, `pnpm exec`, `yarn`, `python -m` y `uv run`); un script de paquete como `npm test` solo enruta cuando la salida misma identifica al ejecutor. Sin una orden nada se adivina. Los nombres de la lista de permitidos `rtkConfig.renderers` son `test-vitest`, `test-jest` y `test-pytest`, y un resumen aceptado tiene la etiqueta `rtk-render:test-summary`.

- **Conservó:** los propios totales del corredor (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` y la línea `N passed, M skipped in Xs` final), detrás de una nota de una línea con el número de líneas de progreso omitidas. Se eliminan las líneas de puntos por archivo, por prueba y de progreso.
- **La clasificación es estricta.** El resultado se lee sin los códigos ANSI (el resumen no incluye ninguno) y cada línea que no esté en blanco debe ser una que el corredor imprima para una ejecución aprobada. Los conteos de los corredores deben concordar entre sí (los totales declarados son iguales a los resultados) y con las líneas de progreso (puntos pytest y líneas `PASSED` contra los conteos finales, líneas Vitest y Jest por archivo contra los conteos de archivos y suites), y el resumen final debe estar presente. se acepta `failed: 0` / `0 failed` ; cualquier recuento fallido o de error superior a cero no lo es. Los guardias de fallas de `renderTestGreen` (`hasFailureSignal`) recorren las líneas que se mantienen.
- **Todo lo demás se devuelve entero.** , que no se entregan a los filtros heredados: una falla, diferenciación de instantánea o seguimiento de pila, una consola o bloque `stdout |`, advertencias de pytest, tablas de cobertura, un resumen faltante o truncado, encabezados Jest detallados, salida en modo xdist o reloj, códigos de redibujado de terminal (movimiento del cursor, borrado de línea), un formato de corredor mixto o recuentos que no cuadran.
- La entrada sobre el techo de análisis anterior todavía usa el RTK heredado (un comando de prueba sobre los registros del techo `rtk:structural:over-budget`).

**Registros repetidos** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nombre del formato `docker-logs`). El formato proviene únicamente del comando correlacionado. El renderizador colapsa una serie de líneas `>= 3` que son de bytes idénticos, consecutivas y rutinarias (niveles `TRACE`, `DEBUG`, `INFO`, `NOTICE`, con un prefijo de composición y una marca de tiempo opcionales) en la primera línea más `[N repetições omitidas]`, donde `N` es el número de líneas descartadas. Cuenta las ejecuciones con el mismo asistente que utiliza el deduplicador heredado (`identicalRunLength`), cuyo resultado no cambia. Todo lo demás se copia palabra por palabra y en orden: niveles de diagnóstico (`WARN`, `ERROR`, `FATAL`,...) incluso cuando se repiten, líneas de rutina que mencionan una palabra de error del vocabulario de gravedad compartido o llevan un resultado (`started`, `finished`, `listening`,...), líneas de continuación (marcos de pila, cargas útiles, líneas en blanco) y un registro de rutina que posee líneas de continuación. Dos ráfagas separadas por cualquier otra línea se cuentan por separado. Una entrada que ya contiene una línea con la forma del marcador de omisión es ambigua y se devuelve sin cambios, al igual que cualquier texto sin ejecución para contraer.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacta un documento JSON con sangría. Valida todo el texto con `JSON.parse` y luego elimina solo los espacios en blanco entre tokens (espacio, tabulación, CR, LF) con un escaneo lineal con reconocimiento de cadenas, por lo que el resultado no es una reserialización: el orden de las claves, las claves duplicadas, los lexemas numéricos (`9007199254740993`, `1.50`, `1E+400`) y los escapes de cadenas aparecen byte por byte a medida que ingresan, y se mantienen los espacios en blanco dentro de las cadenas.

- Enrutamiento: el comando correlacionado debe ser `jq`, `cat <file>.json` o `aws` sin indicador `--output` o `--output json` (cualquier otro `--output` permanece en la ruta heredada). El texto debe comenzar con `{` o `[`. Una llamada sin comando nunca se enruta a JSON. La lista de permitidos `rtkConfig.renderers` coincide con `json-output` para `jq`/`cat` y `aws` para `aws`, los mismos nombres que usa el detector heredado.
- Se devuelve JSON ya compacto, o un documento sin espacios en blanco para eliminar** sin alterar** . No existe modo de muestreo ni de omisión.
- El texto que no es exactamente un documento válido (truncado, coma final, varios documentos concatenados, palabras finales) se devuelve sin cambios.
- Un documento compactado que no se ajusta `maxCharsPerResult` se devuelve sin cambios, como ocurre con cualquier otro formato.
- La entrada por encima del límite de análisis (512 KiB, 8192 líneas, 16 KiB en una línea) va al RTK heredado sin que se llame al analizador (`rtk:structural:over-budget`).
- Con la ruta estructural activada, una llamada enrutada a JSON ya no llega al renderizador `structured-table` heredado: una matriz JSON de objetos se compacta con cada fila y columna, o se mantiene intacta, en lugar de cortarse en una tabla. El renderizador de tablas no ha cambiado y aún sirve para cualquier otro caso (marca desactivada, entrada por encima del presupuesto, un comando diferente).

## Eliminación de comentarios de código (`stripCodeComments` / `preserveDocstrings`)

Cuando `rtkConfig.applyToCodeBlocks` está habilitado, RTK también puede eliminar comentarios de bloques de código delimitados:

- `stripCodeComments` (valor predeterminado `false`) — opcional. Cuando es `true`, RTK elimina los comentarios de los bloques delimitados de JavaScript
  y TypeScript. Históricamente, esta opción se leía, pero nunca se aplicaba, por lo que el valor predeterminado sigue siendo
  «conservar» para evitar un cambio silencioso en producción.
- `preserveDocstrings` (valor predeterminado `true`) — al eliminar comentarios, se conservan los comentarios de bloque JSDoc/`/** … */`
  (contienen documentación de la API cuyo valor supera el coste de los bytes que ocupan). Establézcalo en `false` para eliminarlos
  también.

La eliminación de comentarios está implementada en `open-sse/services/compression/engines/rtk/codeStripper.ts`. Utiliza
el **analizador de TypeScript** (no una expresión regular) para que los literales de cadena, plantilla y expresión regular nunca se confundan
con comentarios, y abandona el proceso por completo cuando detecta JSX (de modo que los comentarios de contenedores de expresiones JSX
nunca resulten dañados). Actualmente, la eliminación de comentarios se aplica **solo a JavaScript y TypeScript**; otros
lenguajes del conjunto `CodeLanguage` del eliminador (Python, Rust, Go, Ruby, Java) eliminan líneas vacías y
compactan espacios en blanco, pero no eliminan comentarios. La ejecución del bloque depurado se etiqueta como `rtk:code-strip` en
`rulesApplied`.

> **Nota: GCF/la codificación tabular es un motor independiente.** RTK **no** contiene el codificador JSON
> tabular/columnar «GCF» (Graph Compact Format). Ese codificador —que reemplazó a un codificador anterior
> `omni-tabular`— se encuentra en el motor **headroom**
> (`open-sse/services/compression/engines/headroom/`, con el códec incorporado en
> `headroom/gcf/`). No está relacionado con la canalización de filtros de RTK documentada aquí.

## Configuración

Los ajustes globales están disponibles a través de `/api/settings/compression`. Los ajustes específicos de RTK también están
disponibles a través de `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` y `disabledFilters` usan identificadores de filtro, por ejemplo, `test-vitest` o `git-diff`.

La estructura completa de `rtkConfig` está definida por `RtkConfig` / `DEFAULT_RTK_CONFIG` en
`open-sse/services/compression/types.ts`. El objeto completo se conserva como un único valor JSON en
la tabla `key_value` de SQLite bajo `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), y `normalizeRtkConfig` lo normaliza al leerlo. Por lo tanto, todos los campos siguientes
— incluidos `enableGrouping`, `groupingThreshold`, `stripCodeComments` y `preserveDocstrings` —
realizan el ciclo completo a través del mismo almacén y se conservan tras un reinicio.

| Clave                  | Valor predeterminado | Propósito                                                                                      |
| ---------------------- | -------------------- | ---------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`                  | Para todo el motor: mínimo de líneas consecutivas idénticas que se contraen (limitado a 2–100) |
| `enableGrouping`       | `false`              | Opcional: contrae secuencias de líneas consecutivas casi equivalentes                          |
| `groupingThreshold`    | `3`                  | Secuencia consecutiva mínima de líneas similares que activa la agrupación                      |
| `stripCodeComments`    | `false`              | Opcional: elimina comentarios de bloques de código delimitados (requiere `applyToCodeBlocks`)  |
| `preserveDocstrings`   | `true`               | Al eliminar comentarios, conserva los bloques JSDoc/`/** … */`                                 |

## API

| Ruta                               | Método | Propósito                                                   |
| ---------------------------------- | ------ | ----------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Leer la configuración de RTK                                |
| `/api/context/rtk/config`          | PUT    | Actualizar la configuración de RTK                          |
| `/api/context/rtk/filters`         | GET    | Enumerar el catálogo de filtros y los diagnósticos de carga |
| `/api/context/rtk/import`          | POST   | Validar o instalar archivos de esquema TOML v1 de RTK       |
| `/api/context/rtk/test`            | POST   | Previsualizar la compresión RTK para una carga de texto     |
| `/api/context/rtk/raw-output/[id]` | GET    | Leer la salida sin procesar, redactada y conservada         |
| `/api/compression/preview`         | POST   | Previsualizar cualquier modo de compresión                  |

Carga de prueba de RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Carga de previsualización de compresión:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Las rutas de administración requieren autenticación de administración del panel o la política de clave de API correspondiente.

Carga de validación TOML de RTK:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Usa `"action": "install"` para instalar globalmente el archivo validado. Añade `"overwrite": true` únicamente
después de revisar y confirmar la sustitución de un archivo global existente.

## Recuperación de la salida sin procesar

Normalmente, RTK solo devuelve texto comprimido. Para la depuración, `rawOutputRetention` puede conservar la salida sin procesar redactada:

| Valor      | Comportamiento                                                         |
| ---------- | ---------------------------------------------------------------------- |
| `never`    | No conservar la salida sin procesar                                    |
| `failures` | Conservar únicamente la salida que probablemente corresponda a errores |
| `always`   | Conservar toda salida sin procesar comprimida por RTK, tras redactarla |

Los archivos conservados se escriben en:

```txt
DATA_DIR/rtk/raw-output/
```

Los secretos se redactan antes de persistirlos, incluidos tokens de portador comunes, claves de API, tokens de Slack, claves de acceso de AWS y valores con formato de asignación `token=...`, `secret=...`, `password=...`. Los análisis solo almacenan el identificador del puntero y los metadatos de tamaño y hash.

## Puerta de verificación

La puerta de verificación específica ejecuta pruebas integradas de filtros en línea sin invocar comandos externos mediante el shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

La puerta de RTK más amplia es:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Ejecute la puerta de compresión amplia antes del lanzamiento:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Ampliación de RTK

1. Añada o actualice un archivo JSON de filtro.
2. Incluya al menos una muestra `tests[]` que demuestre el comportamiento importante.
3. Añada un fixture en `tests/unit/compression/fixtures/rtk/` para las nuevas familias de comandos.
4. Añada cobertura de detección de comandos cuando introduzca una nueva clase de salida.
5. Ejecute las puertas de verificación y de RTK amplia.
6. Si el filtro es local al proyecto, confirme `.rtk/filters.json` y actualice `.rtk/trust.json` únicamente después de revisarlo.

---

## Niveles de intensidad (v3.8.16+)

RTK admite **3 niveles de intensidad** que equilibran la **agresividad de la compresión** y la **seguridad**. El nivel se define mediante `config.intensity` en la configuración del motor.

### Los 3 niveles

| Nivel                       | Umbral de truncamiento | Ahorro de tokens | Riesgo   | Ideal para                       |
| --------------------------- | ---------------------- | ---------------- | -------- | -------------------------------- |
| `minimal`                   | 24 líneas por sección  | ~20-40%          | Muy bajo | Producción con contexto crítico  |
| `standard` (predeterminado) | 24 líneas por sección  | ~50-70%          | Bajo     | Sesiones de codificación diarias |
| `aggressive`                | 16 líneas por sección  | ~70-90%          | Medio    | Sesiones largas, ahorro máximo   |

### Dónde ocurre el truncamiento

El umbral de truncamiento afecta a `lineFilter.ts`:

```ts
// Desde open-sse/services/compression/engines/rtk/index.ts:329-330
config.intensity === "aggressive" ? 16 : 24,
config.intensity === "aggressive" ? 16 : 24,
```

Tanto el **inicio** como el **final** de cada sección se conservan; el contenido intermedio se descarta cuando se activa el truncamiento.

### Qué se conserva y qué se recorta

| Contenido                       | minimal       | standard      | aggressive    |
| ------------------------------- | ------------- | ------------- | ------------- |
| Errores / trazas de pila        | ✅ conservado | ✅ conservado | ✅ conservado |
| Fallos de pruebas               | ✅ conservado | ✅ conservado | ✅ conservado |
| Errores de compilación          | ✅ conservado | ✅ conservado | ✅ conservado |
| Pruebas exitosas (detalladas)   | ✅ conservado | 🟡 colapsado  | 🟡 colapsado  |
| Salida rutinaria (logs de info) | 🟡 colapsado  | 🟡 colapsado  | ❌ descartado |
| Barras de progreso              | 🟡 colapsado  | ❌ descartado | ❌ descartado |
| Banner / arte ASCII             | 🟡 colapsado  | ❌ descartado | ❌ descartado |

### Cómo elegir la intensidad adecuada

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Configuración de la intensidad

**Por combo** (en la configuración del combo):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**De forma programática**:

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) es un
`CompressionEngine` y no tiene un método `updateConfig`. Actualiza la configuración
de un motor a través del auxiliar del registro:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verificación del efecto

Usa la **Puerta de verificación** (ver más abajo) para confirmar que tu filtro es seguro con la intensidad elegida:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Desarrollo de filtros personalizados (v3.8.16+)

El directorio `engines/rtk/filters/` contiene **más de 49 archivos JSON de filtros integrados**. Puede añadir los suyos propios para comprimir la salida de herramientas personalizadas no cubiertas por los valores predeterminados.

### Esquema del filtro (Zod)

```ts
{
  "id": "string",                      // Obligatorio. Identificador del filtro (kebab-case, p. ej., "python-traceback")
  "label": "string",                   // Obligatorio. Nombre legible del filtro
  "description": "string",             // Opcional (valor predeterminado: ""). Descripción breve de lo que hace el filtro
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Opcional (0-100, valor predeterminado: 50). Orden de ejecución (un valor mayor se ejecuta primero)
  "match": {
    "commands": ["string"],            // Nombres de comandos que deben coincidir (p. ej., "python", "pytest")
    "patterns": ["string"],            // Patrones regex que deben coincidir con la salida
    "outputTypes": ["string"]          // Clases de salida detectadas (p. ej., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Opcional (valor predeterminado: false). Elimina los códigos de color ANSI
    "replace": [                       // Reglas de búsqueda y reemplazo (valor predeterminado: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Finaliza anticipadamente cuando coincide un patrón (valor predeterminado: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Omite si este patrón coincide
      }
    ],
    "includePatterns": ["string"],     // Líneas que se conservarán (patrones regex, valor predeterminado: [])
    "dropPatterns": ["string"],        // Líneas que se eliminarán (patrones regex, valor predeterminado: [])
    "collapsePatterns": ["string"],    // Líneas que se reducirán a una única aparición (valor predeterminado: [])
    "deduplicate": boolean,            // Opcional (valor predeterminado: false). Elimina las líneas duplicadas
    "truncateLineAt": number,          // Opcional (valor predeterminado: 0). Trunca las líneas a un número máximo de caracteres
    "maxLines": number,                // Opcional (valor predeterminado: 0). Límite estricto del número total de líneas
    "headLines": number,               // Opcional (valor predeterminado: 20). Conserva las primeras N líneas de la salida coincidente
    "tailLines": number,               // Opcional (valor predeterminado: 20). Conserva las últimas N líneas de la salida coincidente
    "onEmpty": "string",               // Opcional (valor predeterminado: ""). Mensaje alternativo si se filtran todas las líneas
    "filterStderr": boolean            // Opcional (valor predeterminado: false). También filtra la salida stderr
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patrones que siempre deben conservarse (valor predeterminado: [])
    "summaryPatterns": ["string"]      // Patrones para la línea de resumen final (valor predeterminado: [])
  },
  "tests": [                           // Pruebas integradas para verificación (valor predeterminado: [])
    {
      "name": "string",               // Obligatorio. Nombre de la prueba
      "input": "sample output",        // Obligatorio. Texto de entrada de ejemplo
      "expected": "expected output",   // Obligatorio. Salida comprimida esperada
      "command": "optional command"    // Opcional. Contexto del comando
    }
  ]
}
```

### Ejemplo: filtro de rastreo de Python

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Carga de filtros personalizados

Coloque el archivo en una ubicación reconocida:

```
~/.omniroute/rtk/filters/my-filter.json     # Nivel de usuario
<project>/.rtk/filters/my-filter.json      # Nivel de proyecto
```

Los filtros se cargan automáticamente al iniciar mediante `loadRtkFilters()` en `open-sse/services/compression/engines/rtk/filterLoader.ts`. El cargador detecta filtros en:

- Catálogo integrado: `open-sse/services/compression/engines/rtk/filters/`
- Directorio del usuario: `~/.omniroute/rtk/filters/`
- Directorio del proyecto: `<project>/.rtk/filters/`

Para cargar filtros mediante programación:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Opciones: customFiltersEnabled (carga los filtros del usuario/proyecto; activado de forma predeterminada),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validación

Los filtros se validan con el esquema de Zod durante la carga. Un filtro con una estructura incorrecta no se cargará y registrará un error:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Para validar todos los filtros instalados, llame a `runRtkFilterTests()`, que se exporta desde `open-sse/services/compression/engines/rtk/verify.ts`.

### Prácticas recomendadas

1. **Incluye siempre `tests[]`** — demuestran que tu filtro funciona y evitan regresiones
2. **Usa `matchOutput` para cortocircuitos** — si una sola línea cuenta toda la historia, sustituye el bloque completo
3. **Prefiere `keep` a `strip`** — las reglas explícitas de «preservar siempre» son más seguras que las de «eliminar siempre»
4. **Prueba los 3 niveles de intensidad** — `minimal` no debería realizar cambios y `aggressive` debería seguir preservando los errores
5. **Usa el campo `unless`** — protege los cortocircuitos con «no activar si X está presente»

---

## Recuperación de la salida sin procesar y puerta de verificación

Cuando RTK comprime la salida de forma agresiva, puedes **recuperar el texto original** para depuración, auditoría o reproducción.

### Cómo funciona la recuperación de la salida sin procesar

```
Salida original (10K tokens)
        │
        ▼
Compresión de RTK (con rawOutput.enabled=true)
        │
        ├─▶ Salida comprimida (2K tokens)  ──▶ al LLM
        │
        └─▶ Salida original (10K tokens)   ──▶ almacenada en la BD
                                                  (vinculada mediante request_id)
```

### Activación del almacenamiento de la salida sin procesar

**Por solicitud** (en la configuración combinada):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // límite de 1MB
    }
  }
}
```

**Valor predeterminado**: `rawOutput.enabled: false` (ahorra almacenamiento).

### Coste de almacenamiento

| Por solicitud                  | Límite de 1MB | Límite de 10MB |
| ------------------------------ | ------------- | -------------- |
| Salida comprimida promedio     | ~5KB          | ~5KB           |
| Salida sin procesar almacenada | ~50-500KB     | ~500KB-5MB     |
| Con 1000 solicitudes/día       | 50-500MB/día  | 500MB-5GB/día  |

> **Recomendación**: Activa la salida sin procesar únicamente para **sesiones de depuración** o **auditorías por muestreo**, no de forma permanente.

### Recuperación del original

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId de las estadísticas de compresión
if (raw) {
  console.log("Original output:", raw);
}
```

El `pointerId` se devuelve en `CompressionStats.rtkRawOutputPointers[]` después de la compresión.
Consulta `open-sse/services/compression/engines/rtk/rawOutput.ts:102` para ver la firma de la función.

### La puerta de verificación

La **verificación de filtros de RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) valida todos los filtros respecto a sus `tests[]` y garantiza que el comportamiento sea correcto en los 3 niveles de intensidad.

**Llama a `runRtkFilterTests()`** para ejecutar la verificación:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**Qué valida**:

1. Todos los filtros se cargan y superan la validación del esquema
2. Cada entrada de `tests[]` produce la salida esperada
3. La intensidad `minimal` no realiza ninguna operación (conserva el original y solo aplica filtros estructurales)
4. La intensidad `aggressive` conserva los errores, los fallos de las pruebas y los seguimientos de pila
5. La salida comprimida nunca es mayor que la entrada original

- Fuente: `open-sse/services/compression/engines/rtk/` (63 archivos, ~70KB)

- **Antes de fusionar un cambio en un filtro** — asegúrate siempre de que las pruebas se superen
- **Después de actualizar el motor RTK** — el esquema puede haber cambiado
- **Periódicamente durante la monitorización** — protege contra desviaciones en los datos de prueba
- **Al añadir una nueva familia de herramientas/comandos** — demuestra que el nuevo filtro funciona

---

## Véase también

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Descripción general completa del proceso de compresión
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registro de motores y motores integrados
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Motores personalizados, paquetes de idiomas y procesos apilados
- Código fuente: `open-sse/services/compression/engines/rtk/` (63 archivos, ~70 KB)

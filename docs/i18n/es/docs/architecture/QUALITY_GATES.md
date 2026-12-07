# Quality Gates Reference (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Este documento es la referencia oficial para todos los controles de calidad de CI en OmniRoute.
Describe cada control, qué valida, en qué trabajo de CI se ejecuta, si utiliza
una línea base de ratchet o una política de aprobado/reprobado, y si bloquea la compilación o es consultivo.

Para consultar un breve resumen y la política de lista de permitidos, consulta la sección "Controles de calidad y ratchets"
en `AGENTS.md`. Para consultar la evaluación crítica, la clasificación de madurez y el plan de
replicación independiente de herramientas del mismo sistema, consulta el
[Manual de controles de calidad](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventario de gates y perfiles de ejecución

### Admisión de candidatos

Los workflows de CI y Quality Gates emiten cada uno un veredicto estable: `Gate / CI` y
`Gate / Quality`. Su política de admisión versionada enumera cada trabajo upstream como
obligatorio o informativo. Un trabajo obligatorio aplicable debe completarse correctamente:
los resultados ausentes, cancelados, omitidos, pendientes y desconocidos no pueden establecer
PASS. Una clasificación válida de solo documentación o solo catálogo puede hacer que un carril
de código no sea aplicable; un PR sin código debe entonces el trabajo `test-doc-pinned`
(condición `pr-without-code`); un PR en borrador no es un candidato aceptado. La etiqueta
`hotfix` no exime de aportar evidencias.

Ambos workflows cubren los PR hacia las ramas main/release, los pushes a `main`, la ejecución
manual y los eventos de merge-group. Los pushes, las ejecuciones manuales y los merge-group
ejecutan la selección completa. Los pushes a `release/**` no los inician (2026-10-18): cada
cambio ya ejecutó la matriz en su PR y la combinación fusionada es responsabilidad de
Release-Green (`docs/ops/RUNNER_BOX.md` → carril Hosted). Los forks y los grupos de merge usan
runners hospedados para los trabajos que, de otro modo, seleccionarían runners
autoalojados; debe verificarse que haya capacidad hospedada suficiente antes del despliegue.

Un PR normal ejecuta la selección rápida. Los carriles `full-code` de la política de admisión
(artefacto del paquete, smoke test de Electron, Bun SQLite, clientes de ecosistema y de
protocolo) se ejecutan únicamente en un borrador de cola de Mergify o en una ejecución
completa:
`gh workflow run ci.yml --ref <branch>`. La suite de integración (`test-integration`, dos
fragmentos) abandonó esos carriles el 2026-11-28 y se ejecuta en cada PR de código listo:
mientras se ejecutaba únicamente en el lote de omni-queue, un PR que rompía una prueba de
integración aparecía en verde por sí solo y en rojo en el lote.

La E2E de navegador (`test-e2e`, nueve fragmentos, condición `e2e-surface`) los abandonó el
2026-11-29 por el mismo motivo: #21442 modificó un modal del dashboard, omitió la E2E en su
propio CI y falló una especificación en el lote de omni-queue. Una ejecución completa aún la
ejecuta para cada diff con código que no sea exclusivamente de tests. Un PR listo la ejecuta,
y `Gate / CI` la exige, cuando el diff afecta a la superficie E2E; los demás PR la omiten. La
superficie es una salida de clasificador, `e2eSurface`
(`touchesE2eSurface()` en `scripts/quality/classify-pr-changes.mjs`), que leen tanto el
`if` del trabajo como la condición de admisión. Lee lo que cambia el PR sobre la punta de la
base: los archivos del commit de merge que la ejecución comprueba, frente a su primer padre
(`scripts/quality/pr-merge-files.mjs`, pasado con `--e2e-surface-from`). Las demás opciones
leen `base.sha..head.sha`, y en un PR que está detrás de su base ese diff también enumera, en
orden inverso, lo que cambió la base desde el punto de bifurcación (#21344, 103 commits por
detrás: 333 archivos frente a 8). Cuando no se puede leer la lista del commit de merge,
`e2eSurface` es `true`. La superficie incluye:

- la interfaz: el dominio de cambios `ui` (`src/app/(dashboard)/**` y
  `src/shared/components/**`), el resto de `src/app/**` sin `src/app/api/**` y sin los
  manejadores de rutas (las páginas fuera del dashboard, los layouts, `globals.css`, las
  páginas de error) y el kit incluido de proveedor `packages/ui-kit/**`, en cada caso sin
  sus tests ni documentos;
- las entradas por las que pasa cada página: `src/proxy.ts` y `src/server/authz/**` (el
  pipeline de authz decide el acceso a cada página, incluida la ruta hacia `/login`),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (una actualización de `next`,
  `react` o `@playwright/test` cambia la aplicación o el propio runner de la suite),
  `src/i18n/request.ts` y `src/i18n/routeNamespaces.generated.json`, sin sus tests ni
  documentos;
- los propios archivos de la suite: `tests/e2e/**` sin los archivos `*.test.*` que haya allí
  (`ecosystem`, `protocol-clients` y `system-failover` pertenecen a otros trabajos; el
  `testMatch` de Playwright es `**/*.spec.ts`, por lo que cuentan las especificaciones y los
  módulos que tienen al lado y que estas importan), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` y
  `scripts/dev/run-next-playwright.mjs` (el servidor que inicia Playwright).

Se dejan fuera deliberadamente, de modo que un PR de este tipo aún cumpla primero las
especificaciones E2E en el lote de omni-queue:

- solo `package.json`: sus scripts cambian con frecuencia y no cambian la aplicación (una
  actualización de dependencias también cambia `package-lock.json`, que sí cuenta);
- `public/**`: archivos estáticos que el servidor sirve tal cual;
- `src/i18n/messages/**`: un diff exclusivo del catálogo no es código, por lo que la
  compilación que necesita el trabajo E2E no se ejecuta para él, y la ola de traducción
  pertenece al release;
- hooks y stores compartidos fuera de esas rutas: ningún prefijo de ruta los delimita sin un
  grafo de importaciones;
- código de backend: `src/app/api/**` y todos los manejadores de rutas de Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) en cualquier otro lugar bajo `src/app/**`, como
  `src/app/a2a/route.ts` y `src/app/healthz/route.ts`. Un manejador bajo
  `src/app/(dashboard)/**` sigue perteneciendo al dominio `ui`.

Los PR que deben ejecutar los nueve fragmentos antes de `Gate / CI` debido a esta condición,
además de los PR de funcionalidades en la superficie, son:

- el PR de release a `main`, una vez que deja de estar en borrador: su commit de merge
  contiene todo el ciclo;
- los PR de sincronización (`main` hacia el siguiente `release/vX.Y.Z`) cuyo merge incorpora
  un archivo de interfaz o una de las entradas anteriores;
- el PR del robot desde `chore/derived-refresh` cuando modifica
  `config/quality/e2e-timings.json`.

Cada recibo JSON identifica el SHA comprobado, la ejecución del workflow y el intento.
La CLI rechaza una discrepancia entre el SHA del checkout y el del evento. Las pruebas de
workflow vinculan la pertenencia a la política con la lista `needs` del trabajo de veredicto,
para que ningún carril nuevo o eliminado pueda desaparecer silenciosamente. Los recibos
cubren su propio workflow, no la publicación, el despliegue ni los componentes internos de
un escáner informativo existente. Activar ambos nombres de comprobación en las reglas de
rama es un cambio administrativo independiente; añadir estos trabajos no protege por sí
mismo una rama.

### Cola de merge

> **2026-11-19: la cola de merge de Mergify se retira** (decisión del propietario). `.mergify.yml` ya no
> define una cola y rechaza los comandos de Mergify que hacen merge o reescriben un pull request.
> Los PR de release se integran manualmente conforme al ruleset del repositorio "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) hasta que omni-queue se ejecute en modo activo, y mediante
> omni-queue después de eso ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). El manejo de los borradores de Mergify
> descrito a continuación sigue en `ci.yml` y `quality.yml`, pero ya no se abre ningún borrador de Mergify.

La etiqueta `queue` envía un PR a la cola de Mergify (`.mergify.yml`). Mergify abre un PR en borrador en
una rama `mergify/merge-queue/`, CI ejecuta allí la selección completa y el PR original se integra
cuando pasan `Gate / CI`, `Gate / Quality` y `Merge integrity (changelog + generated skills)`.

Después de retirar un PR de la cola, un push no siempre vuelve a añadirlo a la cola. Escribe el comentario
`@mergifyio queue` en él.

### Ediciones del título/cuerpo del PR y cambios de destino

`ci.yml`, `quality.yml` y `api-route-typecheck.yml` escuchan el evento `pull_request` `edited`,
que GitHub envía para dos cosas distintas:

- **Un cambio de base** (un cambio de destino, como en cada congelación de releases). El evento incluye
  `changes.base`. La ejecución valida el head en su nueva base exactamente igual que una `synchronize`,
  en el grupo de concurrencia compartido, por lo que cancela la ejecución obsoleta en la base anterior.
- **Una edición del título o del cuerpo** (`changes.title` o `changes.body`, sin `changes.base`). Los bots realizan
  varias por pull request: Mergify escribe el resumen de su cola en sus borradores, CodeRabbit escribe su
  resumen y la aplicación Blacksmith añade su pie de página. Esa ejecución utiliza su propio grupo de
  concurrencia (`-metadata-edit-<run_id>`), por lo que no puede cancelar la ejecución real en el mismo head,
  y todos los jobs se omiten, incluido `Merge integrity`. La ejecución concluye con el estado `skipped`.

Un evento `edited` que no indique ningún cambio ejecuta todo.

Un job omitido recibe como nombre la expresión `name:` sin evaluar, por lo que cada job cuya comprobación
un consumidor lee por nombre (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) tiene un nombre expresado mediante una expresión. Por tanto, el job omitido
de una ejecución de edición nunca adopta el nombre requerido, y la comprobación de la ejecución real
permanece como la más reciente con ese nombre para las reglas de rama, Mergify y omni-queue. Una
comprobación omitida con el nombre requerido se interpretaría como aprobada por las reglas de rama y como
fallida por Mergify, lo que retiró el #18961 de la cola en una ocasión (2026-11-04).
omni-queue no permite que una ejecución que concluyó con `skipped` sustituya a las ejecuciones reales
en ese head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
El contrato está fijado por `tests/unit/ci-mergify-candidate.test.mjs` y
`tests/unit/merge-queue/workflows.test.mjs`.

### Evidencia conservada en el reductor de aceptación

`scripts/quality/validate-release-acceptance.mjs` reduce un plan proporcionado y sus manifiestos; no
establece que el plan cubra el pipeline de release completo.
Sus informes establecen explícitamente `releaseAcceptance: false`, incluso cuando ese plan está
`VERIFIED`. El workflow `release-acceptance.yml` sigue utilizando fixtures de sombra, no recibos reales
de compilación, empaquetado, arranque o promoción.

La CLI requiere `--evidence-root` para verificar la evidencia conservada. Los archivos se resuelven como
`<evidence-root>/<artifact_id>/<member>` y se someten a un hash SHA-256. Un registro PASS sin evidencia,
un archivo ausente o modificado, una ruta no segura o un enlace simbólico impiden la verificación. Los
archivos ausentes no equivalen a registros vacíos satisfactorios. Las comprobaciones existentes de
SHA/ejecución/intento siguen siendo independientes: unos bytes coincidentes no pueden rescatar un recibo
obsoleto. La integridad del archivo no demuestra la autenticidad de la ejecución ni la promoción del
artefacto.

### Inventario del análisis estático

El inventario versionado de alias de npm y la pertenencia al análisis estático se encuentran en
`config/quality/gate-manifest.json`. Ejecuta `npm run check:gate-manifest` para validar los nombres de
los scripts y los comandos exactos con respecto a `package.json`; las adiciones, eliminaciones y
desviaciones de comandos hacen fallar tanto el hook local como los jobs de clasificación de cambios en CI.
Un alias no es un job de workflow, una instancia de matriz ni un caso de prueba: estos recuentos no deben
presentarse como intercambiables.

Usa `npm run quality:scan -- --list` o `npm run quality:scan:fast -- --list` para inspeccionar los alias
seleccionados sin ejecutarlos. El runner invoca el entrypoint de npm, por lo que se conserva su entorno
de ejecución (incluido Bun cuando está configurado).
El manifiesto registra los alias que están fuera de esos perfiles como invocados por separado, y los
comandos de mantenimiento están prohibidos en los perfiles de análisis de solo lectura.

Estos perfiles cubren únicamente el análisis estático. No certifican las pruebas del producto, la
cobertura, el empaquetado, las comprobaciones externas ni la aceptación de release completa de un
candidato. La admisión del workflow utiliza `config/quality/admission-policy.json` y
`scripts/quality/admission-verdict.mjs` vinculados. Los perfiles de release-observer permanecen
separados; inspecciona sus comprobaciones y recibos aplicables de forma independiente. Los comandos
estáticos del observer completo se declaran en
`config/quality/release-green-static-profile.json`, incluidos `audit:deps`, la selección de pruebas de
mutación y las comprobaciones de traducción. El cargador valida los comandos de npm con respecto a
package.json y a las declaraciones modeladas de CI/Quality; rechaza las desviaciones en lugar de
ejecutar tokens de shell como argumentos. La salida SKIP/INCOMPLETE requerida del escáner no puede
establecer PASS. El perfil registra sus exclusiones externas y no sustituye la cobertura alojada, las
matrices de pruebas ni la evidencia de empaquetado o despliegue. El inventario textual que aparece a
continuación es una referencia, no una prueba de que un gate se haya ejecutado realmente.

Los scripts se encuentran en `scripts/check/` (gates de políticas) y `scripts/quality/` (motor de
ratchet). La fuente de verdad de CI es `.github/workflows/ci.yml`.

### Ruta rápida de los PR de release (`quality.yml`)

`.github/workflows/quality.yml` complementa CI en los PR de `main/release`,
los pushes a `main`, el dispatch y los grupos de merge. Los PR usan comprobaciones
rápidas filtradas por rutas. Se eliminó la compilación duplicada permanentemente
deshabilitada; las comprobaciones reales de compilación/empaquetado/arranque permanecen en CI.
La suite unitaria y vitest solo se ejecutan en CI (`Unit Tests (N/16)` y `Vitest`).

| Job                                              | Alcance                                                                                                                                                              | Bloqueante              |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | PR de documentación/código; referencias de la documentación de la API y docs-all                                                                                     | Sí                      |
| `Fast Quality Gates`                             | PR de código; las comprobaciones estáticas que no ejecuta ningún job de ci.yml, nuevos umbrales para código, umbral de TS7, pruebas hermanas olvidadas (informativo) | Sí                      |
| `Impacted unit tests (TIA shadow)`               | PR de código; las pruebas unitarias afectadas por el cambio, como evidencia para #8084 (fuera de `Gate / Quality`)                                                   | No                      |
| `Merge integrity (changelog + generated skills)` | PR que no sean borradores; sincronización del changelog y de las habilidades generadas                                                                               | Sí, incluidos los forks |

#### Informe de pruebas hermanas olvidadas

`npm run check:forgotten-sibling-tests` se ejecuta como un paso informativo de `Fast Quality Gates` y reutiliza
el resolvedor de importaciones que sustenta el mapa de impacto de pruebas.
Para cada módulo de producción modificado, informa cadenas deterministas de
`changed module/symbol -> static consumer -> candidate sibling test` cuando la prueba candidata
no está presente en el diff del pull request. El resumen Markdown y el resultado JSON se conservan como
el artefacto de workflow `forgotten-sibling-tests` para su calibración antes de cualquier implementación
bloqueante.

Las reexportaciones de barril y las importaciones dinámicas solo sirven como diagnósticos de resolución; nunca crean un
hallazgo bloqueante. Las excepciones revisadas se encuentran en
`config/quality/forgotten-sibling-allowlist.json`. Cada entrada debe indicar el consumidor y la prueba candidata,
proporcionar una justificación específica y enlazar a una incidencia o pull request de GitHub. Las entradas
con formato incorrecto provocan un fallo cerrado. Las excepciones no pueden suprimir una prueba candidata eliminada ni un diff
que añada `.skip`/`.todo`; el debilitamiento de aserciones y otras formas de ocultación siguen siendo responsabilidad de la
comprobación `check:test-masking`, que bloquea de forma independiente.

### Job: `lint`

Se ejecuta para cambios de código en PR admitidos dirigidos a `main` o `release/**`. Bloquea la combinación cuando falla.

| Script (`npm run ...`)            | Valida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bloqueante                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | La versión de Node.js está dentro del rango admitido                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sí                                          |
| `check:cycles`                    | Importaciones circulares en todo `src/` + `open-sse/` (basadas en AST, con resolución de `paths` de tsconfig). La ejecución básica termina con el código 1 siempre que exista algún ciclo (fallo cerrado desde #15281) y enumera los SCC. `check:cycles:ratchet` (lo que ejecuta CI) bloquea cuando el recuento supera el límite `metrics.cycles` de `quality-baseline.json` — actualmente 14, `direction: down`, por lo que solo puede disminuir (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sí (ratchet)                                |
| `check:boundary`                  | Acoplamiento `open-sse → src`: importaciones únicas de archivo a archivo desde el motor hacia la aplicación (`scripts/quality/measure-boundary.mjs`; la lista de aristas es la lista de tareas pendientes de remediación de la división de módulos/núcleo v4). La ejecución básica genera un informe informativo (igual que `quality:boundary`). `check:boundary:ratchet` (lo que ejecuta CI, también en el bucle de ratchet de las puertas rápidas de `quality.yml`) bloquea cuando el recuento supera el límite `metrics.boundaryOpenSseToSrc` de `quality-baseline.json` — establecido inicialmente en la medición 771, `direction: down`; `--update` solo lo reduce; relativo a la base en las solicitudes de incorporación de cambios (`--base-ref`, véase más abajo)                                                                                                                                                                                                                                                                                                                                                                                        | Sí (ratchet)                                |
| `check:route-validation:t06`      | Esquemas de Zod presentes en todas las rutas (política de nivel 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Sí                                          |
| `check:any-budget:t11`            | El recuento de `@ts-expect-error // any` no supera el presupuesto (compuerta del nivel 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sí                                          |
| `check:provider-consistency`      | Cada proveedor de `providers.ts` tiene una entrada coincidente en `providerRegistry.ts` (y viceversa, dentro de la lista de permitidos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sí                                          |
| `check:model-lifecycle`           | Las tres tablas de enrutamiento mantenidas manualmente siguen siendo coherentes con la instantánea del ciclo de vida registrada en el repositorio (#11503): `FITNESS_TABLE` (`taskFitness.ts`) no asigna puntuaciones a ningún id retirado que `REGISTRY` pueda enrutar; cada destino de `BUILT_IN_ALIASES` está presente en `REGISTRY` y ausente de la instantánea de ids retirados; cada id retirado que aún esté en `REGISTRY` se reenvía o aparece en `allowedRetiredInCatalog`; y ninguna fuente ni destino de `DEFAULT_DEGRADATION_MAP` aparece como retirado en esa instantánea. Esto no demuestra que un modelo esté siendo atendido actualmente por un proveedor ascendente activo. Funciona sin conexión: compara con `config/quality/model-lifecycle.json`, actualizado manualmente con `npm run quality:refresh-model-lifecycle` (requiere red; no está integrado en CI). `allowedRetiredInCatalog` es un mecanismo de reducción progresiva: añade una entrada únicamente con una incidencia de seguimiento.                                                                                                                                          | Sí                                          |
| `check:fetch-targets`             | Cada `fetch("/api/...")` del `src/` del lado del cliente se resuelve en un `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sí                                          |
| `check:deps`                      | Todas las dependencias instalables mediante `npm install` de cada `package.json` del repositorio aparecen en `dependency-allowlist.json`; se señalan los paquetes nuevos sin versión fijada o usurpados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sí                                          |
| `audit:deps`                      | Auditoría de npm de los cinco archivos de bloqueo independientes (raíz, Electron, complementos de OpenCode v1/v2 y proveedor). Los avisos de gravedad alta y crítica bloquean una solicitud de incorporación de cambios que modifique un `package.json` o `package-lock.json` de esas raíces, así como cada ejecución que no sea una solicitud de incorporación de cambios (la ejecución nocturna de Release-Green abre una base en estado rojo); las demás solicitudes de incorporación de cambios reciben una advertencia. Las excepciones revisadas y con fecha de expiración de `config/quality/dependency-audit-exceptions.json` (compartidas con `check:vuln-ratchet`) pueden cubrir avisos no críticos enumerados de un paquete utilizado solo en desarrollo; consulta «Excepciones de avisos de dependencias» más abajo. Las auditorías ausentes o fallidas se consideran INCOMPLETAS y bloquean. Se conservan los hashes de bloqueo y los informes de cada ámbito.                                                                                                                                                                                       | Sí                                          |
| `check:lockfile`                  | Integridad de `package-lock.json`: registro https, hashes de integridad, sin sobrescrituras de host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sí                                          |
| `check:licenses`                  | Lista de licencias SPDX permitidas para las dependencias de producción                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sí                                          |
| `check:tracked-artifacts`         | Sin artefactos de compilación ni enlaces simbólicos de `node_modules` confirmados (también se ejecuta en husky pre-commit; pre-push es intencionadamente ligero — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Sí                                          |
| `check:ai-attribution`            | Sin tráiler `Co-Authored-By` de IA/bot ni pie de página de generación mediante IA en las confirmaciones, el título o el cuerpo de la PR — Regla estricta #16 (en el bucle de comprobaciones rápidas de `quality.yml` para PR→`release/**` — lee la carga útil del evento, no hace nada fuera de las PR — y un paso exclusivo para PR en el lint de `ci.yml` para PR→`main`; también en el hook `commit-msg` de husky; se permiten coautores humanos; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:vitest-exclusions`         | Toda exclusión de Vitest indica una incidencia de seguimiento y aparece en `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sí                                          |
| `check:file-size`                 | Los archivos fuente (`.ts`/`.tsx` en `src/`, `open-sse/`, `electron/`, `bin/`) deben mantenerse dentro de `cap`, y los archivos de prueba (`*.test.ts(x)`) dentro de `testCap`; los archivos congelados en `file-size-baseline.json` (`frozen` / `testFrozen`) no deben superar el tamaño registrado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sí                                          |
| `check:error-helper`              | Las respuestas de error en los ejecutores/manejadores usan `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Sí                                          |
| `check:migration-numbering`       | Nombres de archivos de migración: la serie antigua `001`–`241` está congelada y los archivos nuevos siguen el formato `YYYYMMDDHHMMSS_<description>.sql`. Comparado con la base del PR, rechaza una migración eliminada, una migración renombrada sin una entrada de compatibilidad y una migración fuera de orden o editada cuyo esquema final no sea conmutativo. También se ejecuta en el hook pre-commit de husky cuando el commit incluye un archivo bajo `src/lib/db/migrations/` (solo nombres, duplicados y la serie congelada; la comparación con la base permanece en CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:public-creds`              | No debe haber ningún `client_id`/`client_secret` literal de OAuth ni claves web de Firebase fuera de `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sí                                          |
| `check:db-rules`                  | No debe haber SQL sin procesar fuera de los módulos de `src/lib/db/`; no debe haber importaciones tipo barrel desde `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sí                                          |
| `check:known-symbols`             | Los ejecutores de proveedores, las estrategias de enrutamiento y los traductores registrados en sus tablas de despacho coinciden con los archivos del disco; no hay símbolos huérfanos ni no declarados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sí                                          |
| `check:route-guard-membership`    | Cada ruta que genera un proceso secundario está clasificada mediante `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sí                                          |
| `check:test-discovery`            | Todos los archivos `*.test.ts` / `*.spec.ts` del repositorio son recopilados por al menos un ejecutor de pruebas (mecanismo de ajuste: la lista de huérfanos en `test-discovery-baseline.json` solo puede reducirse)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sí                                          |
| `check:test-tla-order`            | Ningún archivo de `node:test` bajo `tests/unit` registra una prueba, alcanza un `await` de nivel superior y luego registra más pruebas (#18045; mecanismo de ajuste: `test-tla-order-allowlist.json` solo puede reducirse)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sí                                          |
| `check:agent-skills-sync`         | Los artefactos generados de agent-skills coinciden con su catálogo de origen (sin divergencias). El modo de lanzamiento comprueba todas las habilidades; una PR de funcionalidad (modo `pr`) comprueba solo las habilidades cuyo texto generado modifica; consulta [Archivos generados y líneas base derivadas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | Los logotipos y recursos de los proveedores incluyen una entrada de procedencia registrada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `lint:json`                       | Los archivos de configuración JSON se analizan correctamente y cumplen las reglas de lint del repositorio                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | Compilación de TypeScript sin errores (solo advertencias informativas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sí                                          |
| `typecheck:noimplicit:core`       | `noImplicitAny` estricto — orientado al futuro; muchos puntos de llamada preexistentes aún necesitan anotaciones                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **Informativo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitado a `src/app/(dashboard)/**` (#7033): la lista de permitidos seleccionada de 27 archivos de `typecheck:core` no incluye ningún TSX del dashboard, y `next build` tampoco comprueba sus tipos (`next.config.mjs` establece `ignoreBuildErrors: true`), por lo que las regresiones de identificadores huérfanos allí (#6625/#6909) eran invisibles para CI. Compara las diferencias con una línea base congelada de recuentos por archivo/código TS (`config/quality/dashboard-typecheck-baseline.json`, con el mismo patrón de aplicación obsoleta que `check:known-symbols`): solo los errores NUEVOS que superen el recuento de la línea base hacen fallar la compuerta; reduce progresivamente la línea base con `--update` cuando se corrige un error preexistente.                                                                                                                                                                                                                                                                                                                                                                               | Sí                                          |
| `check:build-typecheck`           | Comprobación de tipos de producción de toda la aplicación sobre `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), superficies que no cubren ni la lista de permitidos de 27 archivos de `typecheck:core` ni la compuerta del dashboard. Compara las diferencias con `config/quality/build-typecheck-baseline.json`; un recuento nuevo o aumentado por (archivo, código) hace fallar, y un recuento menor te pide reducir progresivamente la línea base. `--update` se rechaza mientras la ejecución contenga un par nuevo o aumentado, a menos que se pase `--force-regressions`, y rechaza un archivo recién silenciado a menos que se pase `--force-nocheck`, de modo que ampliar la línea base para obtener un resultado correcto y conceder un silenciamiento permanente son dos acciones deliberadas y separadas. Un `--force` sin argumentos se rechaza. También analiza el ámbito de compilación en busca de `@ts-nocheck` comparándolo con `config/quality/ts-nocheck-baseline.json`, porque un archivo que lo usa no informa ningún diagnóstico y, de otro modo, sería invisible para todas las compuertas. | Sí                                          |

#### Dos programas de comprobación de tipos responden de forma diferente

`typecheck:core` y `check:build-typecheck` compilan programas diferentes con opciones
diferentes, y el mismo archivo puede estar limpio en uno y lleno de errores en el otro.

`tsconfig.build.json` establece `"strict": false`, por lo que `noImplicitAny` está desactivado. La configuración principal compila una lista seleccionada de 27 archivos permitidos con opciones más estrictas y sigue el grafo de importaciones de cada entrada, por lo que los archivos que nunca aparecen en el programa de compilación se siguen comprobando allí.

La consecuencia es importante al evaluar si un archivo está tipado: **cero diagnósticos
en `check:build-typecheck` no significa cero**. Al eliminar `@ts-nocheck` de 26
archivos, 23 de ellos resultaron limpios en el programa de compilación; dieciséis de
esos mostraron unos 120 errores de tipo implícito en el programa estricto. Comprueba ambos antes de considerar limpio un archivo.

### Trabajo: `quality-gate`

Se ejecuta después de `lint` (lee el informe de ESLint del trabajo de lint), en paralelo con los fragmentos de pruebas unitarias y
`test-coverage`: no espera a la cobertura. Bloquea la fusión si falla.

| Script                       | Valida                                                                                                                                                                                                               | Bloqueante                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (recuentos de advertencias/errores de ESLint del informe del trabajo de lint, cobertura de OpenAPI y de la interfaz de i18n; no hay informe de cobertura en este trabajo)               | Sí (ascendente de ratchet) |
| `quality:ratchet`            | Cada métrica de `quality-baseline.json`, excepto `coverage.*`, no ha sufrido regresiones (`--allow-missing --except coverage.`; las advertencias de ESLint ≤ la línea base)                                          | Sí                         |
| `check:duplication`          | La duplicación de código (jscpd@4) no supera la línea base de `quality-baseline.json`                                                                                                                                | Sí                         |
| `check:complexity`           | La complejidad ciclomática a nivel de archivo no supera el límite (`complexity` de ESLint core + `max-lines-per-function`)                                                                                           | Sí                         |
| `check:cognitive-complexity` | Ratchet de complejidad cognitiva (`eslint-plugin-sonarjs`): pasada de ESLint independiente; CI ejecuta ambas combinadas como el único paso `check:complexity-ratchets`                                               | Sí                         |
| `check:dead-code`            | El ratchet de exportaciones/archivos no utilizados (knip) no retrocede respecto a la línea base                                                                                                                      | Sí                         |
| `check:compression-budget`   | Presupuesto de referencia de compresión: los límites inferiores de ahorro de tokens por motor no deben retroceder                                                                                                    | Sí                         |
| `check:type-coverage`        | El ratchet del porcentaje tipado (`type-coverage`) no retrocede; en gran medida engloba `typecheck:noimplicit:core`                                                                                                  | Sí                         |
| `check:codeql-ratchet`       | El recuento de alertas abiertas de CodeQL no retrocede (se lee mediante `gh api`; se omite correctamente sin token); para la cadencia de actualización y el activador manual, consulta «Ratchet de CodeQL» más abajo | Sí                         |
| `check:type-scale-ratchet`   | Escala de tipos del kit: los tamaños inferiores a 12 px y `font-bold` en `src/` solo pueden disminuir (`typeScaleSubFloorSizes`, `typeScaleFontBold`); también se incluye en el hook de precommit                    | Sí                         |

#### El ratchet de cobertura se ejecuta en `test-coverage`

Las métricas `coverage.*` de `quality-baseline.json` no se evalúan en `quality-gate`. El trabajo
`test-coverage` («Cobertura») las evalúa por sí mismo, justo después del paso que genera el informe combinado
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` conserva las métricas cuyo nombre comienza por el prefijo, mientras que `--except <prefix>`
  conserva todas las demás métricas (`scripts/quality/lib/metric-filter.mjs`). Con `--only coverage.`
  el recopilador lee el resumen de cobertura y nada más: ni recorre ESLint ni usa el artefacto de lint, por lo que `test-coverage` no depende de `lint`.
- La ejecución en `test-coverage` es estricta: no tiene `--allow-missing`, por lo que una métrica `coverage.*` de
  la línea base que el informe no incluya hace que falle el trabajo. Un filtro que no seleccione ninguna métrica de la línea base (un error tipográfico en el prefijo) termina con el código 2 en lugar de pasar con cero métricas.
- Cada métrica de la línea base se evalúa exactamente en uno de los dos trabajos;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lee la línea base y `ci.yml` y
  falla cuando las dos partes se solapan o dejan alguna métrica fuera.

Motivo de la división: `quality-gate` antes esperaba a `test-coverage` únicamente para leer el resumen de cobertura, lo que situaba todo el trabajo al final de la ruta crítica de CI, y su `--allow-missing`
convertía la ausencia de un informe de cobertura en un ratchet de cobertura omitido. Ahora los ratchets deterministas
se ejecutan independientemente de lo que ocurra en los fragmentos de pruebas unitarias o en el trabajo de cobertura. Una regresión de cobertura hace que falle el trabajo `test-coverage` (comprobación «Cobertura»), ya no «Ratchet de calidad».

#### Cobertura unitaria: combinada por fragmento

Cada fragmento de `test-unit` combina su propia cobertura V8 sin procesar, y `test-coverage` combina los 16
resultados en el informe que determina el resultado. En cada evento (una solicitud de incorporación de cambios, un push, un candidato de omni-queue,
`merge_group`, un dispatch):

- cada fragmento ejecuta el conjunto de pruebas con cobertura V8 sin procesar, lo sella (`prepare-v8-coverage.mjs pack`),
  combina el artefacto sellado en un agregado parcial (`prepare-v8-coverage.mjs merge-shard`,
  con la admisión, la verificación y la combinación que utiliza `prepare`) y lo carga como
  `coverage-partial-<attempt>-<shard>`. El parcial contiene el manifiesto sin procesar sellado del que se combinó
  (`pack-manifest.json`, byte por byte). Un fragmento correcto no carga nada más; un fragmento fallido
  sigue cargando sus archivos sin procesar como `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` selecciona el productor de cada fragmento con `select-v8-coverage.mjs <receipt> 16
partial` (el intento más reciente del fragmento, correcto, con sus pasos de empaquetado, combinación y carga
  completados: la regla que siguieron los artefactos sin procesar, bajo su propia política de recibos
  `v8-shard-partial-provenance-v1`), descarga esos 16 parciales mediante el ID del artefacto, los combina
  (`prepare-v8-coverage.mjs combine`) y genera el informe de c8 con los umbrales y el ratchet de cobertura anteriores.

Falla de forma cerrada. `combine` detiene el trabajo antes de que se ejecute c8 cuando falta un parcial, pertenece a otro intento, ejecución o candidato, fue alterado (su hash empaquetado o sin procesar), es un artefacto sin procesar bajo el nombre de un parcial, no es uno de los que eligió el recibo, se fusionó bajo una raíz de checkout distinta de la de los demás, o declara entradas sin procesar, bytes o fuentes candidatas distintas del manifiesto sellado que contiene. `prepare` y `merge-shard` rechazan un parcial bajo el nombre de un artefacto sin procesar, y cada fragmento esperado debe aportar cobertura instrumentada. La comprobación contra el manifiesto sellado es declarativa: demuestra que el parcial y el manifiesto que contiene coinciden, no que el parcial se haya generado a partir de esos archivos sin procesar, por lo que un parcial falsificado y vuelto a sellar con un manifiesto coincidente pasa, igual que antes pasaba un artefacto sin procesar falsificado. `tests/unit/build/v8-shard-partials.test.mjs` y
`tests/unit/build/v8-partial-selection.test.mjs` fijan los rechazos;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fija el flujo de trabajo y ejecuta sus pasos de principio a fin.

Medido en las ejecuciones reales (46251359087 y 46277472990): un parcial pesa 25–29 MB, mientras que el artefacto sin procesar del fragmento pesaba 2.6–2.8 GB. Un fragmento tarda entre 40 y 70 s más: `merge-shard` tarda entre
55 y 90 s, y la carga sin procesar que reemplazó tardaba entre 15 y 26 s. El fragmento más lento medido con la fusión incluida tardó 27.8 minutos, aproximadamente 7 menos que el límite de 35 de `test-unit` (en cada evento). El paso de fusión tiene dos límites máximos, por lo que una fusión bloqueada hace fallar el paso y el fragmento conserva sus archivos sin procesar: el comando se ejecuta con `timeout --kill-after=30s 300` dentro del shell del trabajo, y el `timeout-minutes` de 6 minutos del paso sigue siendo el respaldo del agente ejecutor. El límite del agente por sí solo no se activó cuando el fragmento 3 del candidato b156 quedó bloqueado (trabajo 142010779551, cancelado en el límite del trabajo 30 minutos después). Su heap es de 2048 MB por aislado de V8: el hilo principal y hasta 4 hilos de verificación permanecen dentro de los 16 GB del ejecutor, mientras que permitir 8192 MB para cada uno habría requerido 40 GB. El tiempo se recupera en `test-coverage`: ya no descarga los artefactos sin procesar
(126–259 s; 211 MB de parciales en lugar de 21.8 GB), ya no libera primero el disco del ejecutor (52–147 s;
un ejecutor alojado tenía 87 GB libres antes de que se ejecutara ese paso), y ya no ejecuta la fusión sin procesar, que hacía que Fusionar + informe + puerta de control tardaran 711–764 s; `combine` tardó 26–29 s.

**Un cambio en las cifras.** La fusión por fragmento coincide con la fusión completa de cada entrada sin procesar en el recuento de ejecuciones en cada desplazamiento de cada función (se compararon 87,079 funciones en esa ejecución, ninguna con un recuento diferente), y también en instrucciones, líneas y funciones, que eran idénticas. No coincide en cómo se anidan los rangos adyacentes: la biblioteca de fusión une rangos adyacentes con el mismo recuento en cada paso, por lo que el anidamiento depende del orden en que se encuentran las muestras, y c8 cuenta una rama por rango. En esa ejecución, la fusión por fragmento contó 1,360 ramas cubiertas más y 1,359 ramas más en total: 84.86% pasó a ser 84.93% (+0.07 puntos). Es un cambio puntual del método, no ruido: reordenar las mismas entradas de la fusión completa modificó su recuento de ramas como máximo en 5 de 10,838 en una muestra de 159 archivos sin procesar. El ratchet de cobertura no cambia por ello:
`coverage.branches` (línea base 65.08, dirección ascendente) solo falla ante una disminución, y `--require-tighten` es orientativo mientras `_policy.requireTighten` es `false` (la fase de velocidad). La línea base se vuelve a medir con el lanzamiento, nunca mediante este cambio.

**Cómo se decidió el cambio.** Hasta el cambio, la fusión por fragmento se ejecutaba en modo oculto en las solicitudes de incorporación de cambios, junto a la fusión completa, y `scripts/ci/compare-v8-coverage-shadow.mjs` comparaba ambas
(artefacto `coverage-shadow-compare`, conservado durante 14 días). Su valor `acceptable` también exigía que los totales de ramas permanecieran dentro del ruido de orden medido (0.05% de la referencia), lo que la diferencia de anidamiento anterior supera por construcción, por lo que el criterio del cambio es `equivalent`: las mismas entradas, scripts, funciones y mapas de origen, el mismo recuento en cada desplazamiento, e instrucciones, líneas y funciones idénticas. La fusión completa
(`prepare`, que `select-v8-coverage.mjs` sigue sirviendo cuando no se especifica ningún tipo) y la comparación se mantienen para uso local: fusionar los mismos artefactos sin procesar sellados de ambas formas y comparar.

**Límite conocido.** Un parcial no contiene evidencia de transformación, por lo que `combine` no puede proyectar la disposición de un fragmento de un origen sobre la de otro: rechaza de antemano los parciales fusionados bajo raíces de checkout distintas (`partial-checkout-roots-differ`). Los ejecutores alojados hacen checkout bajo una sola ruta, por lo que los fragmentos allí nunca difieren. La variable del repositorio que envía los fragmentos de pruebas de una solicitud de incorporación de cambios a los espacios del ejecutor autohospedado (desactivada desde 2026-10-28) los ejecuta bajo rutas distintas: si se activa, el trabajo Coverage de cada solicitud de incorporación de cambios de ese tipo falla con ese rechazo hasta que los parciales incluyan esa evidencia (`docs/ops/RUNNER_BOX.md`).

Se conoce un caso que cambia los recuentos de ejecuciones: una muestra a nivel de función (sin detalle de bloques) que contiene un recuento. V8 informa de funciones sin detalle de bloques solo cuando nunca se ejecutaron, y no apareció ninguna con recuento en 171 mil muestras de funciones reales; la fusión incremental conservaría el recuento de las dos primeras muestras de ese tipo, por lo que el resultado dependería de qué muestras se encuentren primero.

### Trabajo: `quality-extended`

Trabajo mixto, sin `continue-on-error` a nivel de trabajo: un paso que pasa `--ratchet` hace fallar el trabajo ante una regresión medida frente a `quality-baseline.json`. Solo `check:circular-deps` y el paso de instalación del escáner son orientativos (`continue-on-error: true` a nivel de paso). Los escáneres externos se instalan mediante `gh release download`; `check:secrets` se omite automáticamente (salida 0) cuando gitleaks no está presente, mientras que `check:vuln-ratchet`, `check:workflows` y `check:openapi-breaking` fallan de forma cerrada cuando falta su medición.

| Script                   | Valida                                                                                                                                                                                                                                                          | Bloqueo                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `check:circular-deps`    | No hay dependencias circulares (dpdm)                                                                                                                                                                                                                           | **Informativo**                                           |
| `check:bundle-size`      | El tamaño del bundle no supera el límite; un tamaño que no se pueda medir también provoca un fallo                                                                                                                                                              | **Bloqueo con --ratchet**                                 |
| `check:secrets`          | Análisis de secretos (gitleaks); se omite si el binario no está presente                                                                                                                                                                                        | **Bloqueo con --ratchet**                                 |
| `check:vuln-ratchet`     | Las vulnerabilidades de las dependencias (osv-scanner) no empeoran — `--ratchet` falla como INCOMPLETE (código de salida 2) si no se han medido                                                                                                                 | **Bloqueo con --ratchet**                                 |
| `check:workflows`        | Lint de workflows (actionlint + zizmor); la ausencia o el fallo de los escáneres, los informes no válidos o la ausencia de una línea base de ratchet provocan INCOMPLETE. Los hallazgos válidos siguen la política seleccionada de estricto/informativo/ratchet | Se requiere ejecución; bloqueo de ratchet de zizmor en CI |
| `check:openapi-breaking` | Contrato de API pública frente a commits de eventos fijados (merge-base de la PR, anterior al push, base de merge-group; en checkout programado/manual, el primer padre); una medición requerida falla de forma cerrada                                         | **Bloqueo con --ratchet**                                 |

### Trabajo: `docs-sync-strict`

Se ejecuta para cambios de documentación o código en PR admitidas a `main` o `release/**`. Bloquea la combinación si falla.  
El trabajo `docs-gates` en `quality.yml` también ejecuta `check:docs-all` para esos cambios.

| Script                         | Valida                                                                                                                                                                                                                 | Bloqueo                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check:docs-all`               | Metapuerta que ejecuta secuencialmente las 6 subpuertas siguientes                                                                                                                                                     | Sí                             |
| ↳ `check:docs-sync`            | Consistencia de versiones entre CHANGELOG y OpenAPI, réplicas estrictas de `llm.txt` cuando la PR edita la raíz y comprobaciones completas de réplicas en modo de lanzamiento                                          | Sí                             |
| ↳ `check:docs-counts`          | Recuentos en la prosa (recuento de proveedores, recuento de migraciones, etc.). Dos modos: `pr` en PR de funcionalidades, `release` en el resto — consulta «Valores derivados» más abajo                               | Sí                             |
| ↳ `check:env-doc-sync`         | Todas las variables de entorno de `.env.example` están documentadas en una tabla de documentación, y viceversa                                                                                                         | Sí                             |
| ↳ `check:deprecated-versions`  | Marca las versiones atribuidas explícitamente a OmniRoute (3.6.x y anteriores). Ignora las fechas.                                                                                                                     | Solo con `--strict`            |
| ↳ `check:doc-links`            | Los enlaces Markdown internos de la documentación apuntan a archivos reales (formato `[text]`/`(path)`)                                                                                                                | Sí                             |
| ↳ `check:fabricated-docs`      | Las rutas, variables de entorno, comandos de CLI, nombres de hooks y rutas de archivo citados en la documentación existen en el código base. Puerta estricta mediante `--strict`; sin la opción, el fallo es flexible. | Sí (mediante `--strict` en CI) |
| `check:cli-i18n`               | Las claves `t()` de la CLI existen en `bin/cli/locales/en.json` (ambos modos); paridad de pt-BR / zh-CN / zh-TW con `en.json` solo en modo de lanzamiento                                                              | Sí                             |
| `check:openapi-coverage`       | La especificación OpenAPI cubre al menos un umbral mínimo ratcheted de rutas reales                                                                                                                                    | Sí                             |
| `check:openapi-security-tiers` | Las anotaciones de nivel de seguridad en `openapi.yaml` son coherentes con las clasificaciones de `routeGuard.ts`                                                                                                      | **Informativo**                |
| `check:openapi-routes`         | Cada ruta de `openapi.yaml` se resuelve en un `route.ts` real (contra alucinaciones)                                                                                                                                   | Sí                             |
| `check:docs-symbols`           | Cada referencia `/api/...` en `docs/**/*.md` se resuelve en un `route.ts` real (contra alucinaciones)                                                                                                                  | Sí                             |
| `i18n translation drift`       | Réplicas de `docs/i18n/**` frente a `.i18n-state.json` — informativo en PR (las réplicas se actualizan mediante la oleada de traducción), estricto en push y durante la ejecución nocturna                             | **Informativo** en PR          |

#### Las réplicas de traducción son archivos derivados (modo PR frente a modo de lanzamiento)

La ola de traducción (`docs/i18n-*` / `chore/i18n-*`, incluido el programado
`i18n-mirror-refresh.yml`) y la actualización de la versión reescriben los espejos traducidos y `.i18n-state.json`.
Los PR de funcionalidades que cambian el `llm.txt` raíz también confirman sus copias mecánicas. Las compuertas de espejos
resuelven su modo mediante `scripts/check/lib/gateMode.mjs` en este orden: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` y, después, el evento de Actions. Las ejecuciones locales usan `release` de forma predeterminada.

- `check:docs-sync` ejecuta todas las comprobaciones en modo release. El modo PR comprueba las versiones de package.json/OpenAPI,
  los encabezados del CHANGELOG raíz y la documentación reemplazada. Una rama principal declarada como escritora de traducciones en `config/quality/derived-paths/*.json` ejecuta ambas comprobaciones de espejos de forma estricta. Un PR que edita
  `llm.txt` o sus copias ejecuta la comprobación estricta de `llm.txt`, y un PR que edita espejos traducidos del CHANGELOG ejecuta la comprobación estricta del CHANGELOG. Ambos trabajos de documentación usan el primer padre del commit de fusión del PR de Actions como base de diferencias. Cuando un PR cambia el `llm.txt` raíz, ejecuta
  `node scripts/i18n/sync-llm-mirrors.mjs` y confirma su salida junto con el cambio raíz. Para otros
  PR, la comprobación de coherencia tolera la divergencia heredada de `llm.txt` cuando existe cada espejo,
  conserva su separador `---` y contiene el cuerpo raíz o el cuerpo que comparten la mayoría de los espejos.
- `check:pr-derived-paths` permite estas copias mecánicas junto con un cambio en el `llm.txt` raíz cuando las copias confirmadas coinciden con la salida del copiador a partir de las versiones base, incluidos sus encabezados de configuración regional. Las demás traducciones siguen las reglas existentes de familias derivadas.
- El hook de pre-commit ejecuta `check-docs-sync.mjs --mode=pr` porque una ejecución local normal usa de forma predeterminada el modo release, en el que un espejo obsoleto heredado de la base bloquearía cada commit posterior hasta que se ejecutara la ola de traducción. La misma regla se aplica a cualquier compuerta consciente del modo ejecutada por un hook de Husky: el hook pasa `--mode=pr` y las ejecuciones en modo release proporcionan el veredicto estricto.
- Pruebas unitarias del contenido de los espejos (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — el modo release afirma todas las configuraciones regionales. El modo PR afirma únicamente los espejos que están actualizados con la fuente en inglés según `.i18n-state.json` (hash del archivo completo o el hash de sección registrado de la sección que fija la prueba) y omite los obsoletos indicando el motivo. Las comprobaciones de procedencia de `target_hash` se ejecutan para todas las configuraciones regionales en ambos modos. La actualización se determina por cada sección `## `;
  la unidad `run-translation.mjs` calcula los hashes; una sección extensa (el inventario de compuertas de este archivo ocupa aproximadamente la mitad) implica que cualquier edición en ella deja obsoletos esos espejos, y sus afirmaciones en modo PR se omiten hasta la siguiente ola. Un ancla que la fuente en inglés ya no contiene recurre a la comparación del archivo completo.
- `i18n translation drift` — informativo en los PR, estricto en los push, durante la ejecución nocturna y en el corte de la versión, para que un espejo obsoleto no pueda incluirse en una versión.

`scripts/i18n/sync-llm-mirrors.mjs` (también exportado como `syncLlmMirrors()`, con `--dry-run`)
reescribe los espejos de `llm.txt` en el PR que cambia su fuente. La actualización de la versión, la ola de traducción y el programado `i18n-mirror-refresh.yml` también lo ejecutan. La actualización programada detecta la divergencia heredada mediante una ejecución en seco y sincroniza las copias antes de `check:docs-all`.

Los doce SVG del README bajo `docs/diagrams/` se generan (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` los regenera todos). Cada uno tiene una prueba unitaria de comparación de bytes
(`tests/unit/docs/readme-*-svg.test.ts`, trabajo `test-unit`) que falla cuando el archivo confirmado está obsoleto en modo release; en un PR, `check:generated-artifacts` evalúa un SVG que el PR edita y la divergencia de la base queda para la actualización de la versión (consulta [Archivos generados y líneas base derivadas escritas en la versión](#generated-files-and-derived-baselines-written-at-release)) — y `check:docs-counts` lee los números canónicos de sus nodos `<text>` —, por lo que el paso de convertir en contornos mantiene cada cadena convertida en contorno en el archivo como `<text>` invisible. La comprobación de números canónicos de SVG lee los archivos enumerados en
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, además de `public/images/tier-flow-dark.svg` y `tier-flow-light.svg`; las afirmaciones sobre el nivel gratuito permanente, la entrada del catálogo, el grupo recurrente y los factores de puntuación también leen
`promise-pillars.svg`, `free-tier-budget.svg` y `strategies-grid.svg`. Los recuentos que dibujan estos
generadores (total de proveedores, herramientas MCP, estrategias de enrutamiento, proveedores gratuitos permanentes, …) proceden de la instantánea de hechos `docs/reference/derived-facts.json` a través de `scripts/docs/readmeFacts.mjs`,
no de literales, por lo que regenerar un diagrama en cualquier rama reproduce el archivo confirmado.
`free-tier-budget.svg` dibuja sus filas a partir de la misma instantánea (`code.freeTierBudget`, el resumen del catálogo que registra el sondeo de hechos), por lo que un cambio en `FREE_MODEL_BUDGETS` llega a la tarjeta en la siguiente actualización en lugar de hacer que CI se vuelva rojo.

### Valores derivados: los modos de compuerta `pr` y `release`

Un PR de funcionalidad nunca escribe un valor que dependa del estado de su base: recuentos de proveedores,
migraciones, herramientas MCP y estrategias, los números de los SVG del README, la instantánea de hechos. Un paso los recalcula todos,
`npm run release:refresh-derived`, ejecutado por la versión y por el PR nocturno de actualización de valores derivados. Por eso, **entre versiones la base está deliberadamente por detrás del código activo**, y una compuerta o prueba que comparara el árbol con el código activo aparecería en rojo en cada PR posterior a que un cambio paralelo añadiera un proveedor. Por lo tanto, las compuertas que evalúan valores derivados se ejecutan en uno de dos modos, resueltos por `scripts/check/lib/gateMode.mjs` (gana la primera coincidencia):

1. `--mode=pr|release` en la línea de comandos;
2. la variable de entorno `OMNIROUTE_GATE_MODE` (`pr` o `release`);
3. automáticamente, a partir del evento de GitHub Actions: un `pull_request` cuyo head no sea `release/v*`,
   un `merge_group` o un push a `omni-queue/**` → `pr`; todo lo demás (push, schedule,
   dispatch, la PR de lanzamiento `release/v* → main`, cualquier ejecución local) → `release`.

Qué hace que falle `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) en cada modo:

| Modo      | Falla                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Necesita los datos reales |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `release` | Cada comprobación, con igualdad estricta respecto a los datos recopilados del árbol (el comportamiento que la compuerta siempre tuvo): un recuento, una versión, un límite mínimo de cobertura o un número SVG obsoleto constituye una desviación STRICT                                                                                                                                                                                                                                                     | Sí                        |
| `pr`      | Solo lo que modificó el cambio, comparado con la base de la PR mediante los mismos extractores de afirmaciones: (1) un valor gestionado que no existía en la base para esa comprobación y archivo ("PR edited a managed number — restore the line to the base text"); (2) una afirmación obligatoria que la base contenía y que se perdió en el head. Los invariantes de contenido que no necesitan datos se ejecutan como en el modo release; las comprobaciones exclusivas de release se enumeran y omiten | No                        |

Los archivos de instrucciones del agente no contienen ningún recuento derivado: `AGENTS.md`, `llm.txt` (y sus
copias `docs/i18n/*/llm.txt`), la bifurcación bs de `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` y cada `skills/*/SKILL.md` apuntan a la fuente (por ejemplo,
`ROUTING_STRATEGY_VALUES` en `src/shared/constants/routingStrategies.ts`) y, en su lugar, a
`npm run facts`. El invariante "No derived counts (agent-instruction file …)" falla ante cualquier recuento
allí (proveedores, migraciones, herramientas y ámbitos de MCP, estrategias de enrutamiento, factores de
puntuación, paquetes de modos) en ambos modos, por lo que la actualización de release nunca tiene que
reescribir un archivo de instrucciones.

En el modo `pr`, las ramas de escritores pueden editar valores gestionados: `chore/derived-*` (la PR de
actualización nocturna), `release/v*` y las oleadas de traducción `docs/i18n-*` y `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Los lotes de cola (`merge_group`, borradores de Mergify,
`omni-queue/**`) no se vuelven a evaluar: suman PR que la compuerta ya evaluó una por una.

Códigos de salida: `0` limpio · `1` desviación STRICT (o desviación flexible con `--strict`) o una
infracción de valor gestionado · `2` infraestructura — no se pudieron recopilar los datos del código
(el sondeo de tsx falló o agotó el tiempo; el tiempo de espera es `OMNIROUTE_FACTS_TIMEOUT_MS`, por
defecto 600000 ms) o, en CI, no se pudo resolver la base de diferencias de la PR. Un código 2 nunca es
una divergencia de documentación: vuelve a ejecutar el trabajo o corrige el entorno.

Dónde se ejecuta cada modo:

| Dónde                                                                                                                         | Modo                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR de funcionalidad — trabajo `docs-sync-strict` de `ci.yml`, paso "Precisión de la documentación" de `quality.yml`           | `pr` (automático); el trabajo pasa la base como `BASE_SHA` y hace checkout con `fetch-depth: 2`                                                                                                                             |
| `merge_group`, candidatos `omni-queue/**`, lista completa de compuertas del tren de fusiones                                  | `pr`                                                                                                                                                                                                                        |
| PR de lanzamiento (`release/v* → main`), pushes, ejecuciones programadas y manuales                                           | `release`                                                                                                                                                                                                                   |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                                  | Los elementos HARD se ejecutan con `OMNIROUTE_GATE_MODE=pr` ("¿la base se rompió?"); el elemento DRIFT `derived-refresh` ejecuta `npm run release:refresh-derived -- --check` (vista estricta, nunca abre una base en rojo) |
| Release (fases 0a y 1 de `/generate-release`; la conexión de la skill es un cambio independiente aprobado por el propietario) | `npm run release:refresh-derived` escribe los archivos derivados; las propias comprobaciones del PR de lanzamiento se ejecutan después en modo `release`                                                                    |
| `nightly-derived-refresh.yml` (diario, `release/vX.Y.Z` más reciente, omitido durante `release-freeze`)                       | `npm run release:refresh-derived -- --profile=nightly`; si hay diferencias, mantiene abierto UN PR desde `chore/derived-refresh`; nunca hace merge                                                                          |

Los comandos que lo respaldan:

- `npm run facts` imprime cada número derivado como JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` imprime un valor, `--snapshot` lee la instantánea confirmada en lugar del
  árbol activo. Sale con el código 2 cuando no se pueden recopilar los datos.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) vuelve a calcular los
  archivos derivados en una sola pasada, en este orden (identificadores de paso para `--only=`):
  `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (la instantánea), `docker-pulls`, `numbers`
  (el plan de reescritura de la compuerta de recuentos aplicado a la documentación y luego llevado a
  sus réplicas de `docs/i18n/`), `readme-diagrams`, `skills` (`SKILL.md` generado),
  `e2e-timings` (se omite hasta que el árbol incluya `syncE2eTimings`), `ui-keys` (elimina las claves
  descartadas de `en.json` y, con `--rewritten-since=<ref>` — cuyo valor predeterminado es
  `origin/main` — vuelve a poner en cola los valores en inglés reescritos desde el último lanzamiento;
  los valores se traducen en la misma ejecución mediante el backend configurado en el entorno o en
  `.env` (solo se leen esas claves `OMNIROUTE_TRANSLATION_*`) o mediante el motor de Google. Sin un
  backend nunca escribe marcadores `__MISSING__`: el perfil de lanzamiento falla, el nocturno omite
  las claves y `--allow-untranslated` las escribe intencionadamente), `llm-mirrors` y
  `verify-generated` (después de una escritura, `check:generated-artifacts`
  y `check:agent-skills-sync` en modo release deben pasar; se omiten en `--check` y cuando
  `--only` lo excluye; un fallo produce el código de salida 2). El paso
  `changelog` es opcional (`--with-changelog`, solo en el perfil de lanzamiento). `--profile=nightly`
  nunca modifica una afirmación de versión. Con `-- --check` no escribe nada y sale con el código 1
  cuando algún archivo cambiaría o algún valor administrado requiere una edición manual (enumera
  ambos); sale con el código 2 si se produce un fallo de infraestructura. `--json` imprime el
  resultado como JSON. El paso `docker-pulls` suma los recuentos de descargas de
  `diegosouzapw/omniroute` y `cheaperinference/omniroute` en Docker Hub y escribe la insignia
  formateada en `docs/badges/docker-pulls.json`. El paso se omite en `--check` y la actualización
  continúa con cualquier archivo de insignia existente intacto si falla una solicitud a Docker Hub.
- `docs/reference/derived-facts.json` es la instantánea de los datos utilizados por la última
  actualización. Solo la actualización escribe en ella. Los generadores de SVG del README la leen y
  las pruebas unitarias en tiempo de PR comparan la documentación confirmada y los archivos
  generados con ella — nunca con el código activo. La única comparación activa del conjunto de
  pruebas es "la actualización de lanzamiento cierra el ciclo" en
  `tests/unit/check-docs-counts-sync.test.ts`: con los datos activos, el plan de reescritura de la
  actualización aplicado en memoria no deja ninguna divergencia STRICT que no informe, y volver a
  planificar no cambia nada.

Para reproducirlo localmente (una ejecución local usa `release` de forma predeterminada):

```bash
npm run check:docs-counts                                       # release: estricto, datos activos
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # en qué se evalúa un PR de funcionalidad
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # lo que el lanzamiento reescribiría
```

Sin una base resoluble (sin `BASE_SHA`/`BASE_REF` ni un `origin/release/v<version>` local), una
ejecución local de `pr` muestra una advertencia y omite la diferencia en lugar de fallar.

### Trabajo: `i18n-ui-coverage`

| Script                            | Valida                                                                                                                                                                                                                               | Bloqueante             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `check-ui-keys-coverage` (inline) | La cobertura de claves i18n de la UI es ≥ 65 %                                                                                                                                                                                       | Sí (ambos modos)       |
| `check:ui-icu`                    | Cada mensaje de cada catálogo de la UI se compila con `IntlMessageFormat`                                                                                                                                                            | Sí (ambos modos)       |
| `check-ui-value-drift` (inline)   | Una **valor** de inglés reescrito no deja ninguna traducción obsoleta                                                                                                                                                                | Sí (solo modo release) |
| `check-new-key-coverage` (inline) | Una clave de inglés **nueva** se traduce en cada configuración regional; se rechaza un marcador `__MISSING__:`                                                                                                                       | Sí (solo modo release) |
| `check-key-completeness` (inline) | Cada catálogo de la UI (y, con `--catalog=cli`, cada catálogo de la CLI) contiene exactamente el conjunto de claves de su `en.json`; en modo `pr`, cada catálogo que cambió el PR se compara consigo mismo en la base de combinación | Sí (ambos modos)       |
| `check-translation-ratio`         | La proporción de traducciones reales por configuración regional (idéntica al inglés / marcador de posición / ausente fuera de la lista de permitidos) no debe superar `config/quality/i18n-translation-baseline.json` + margen       | Sí (solo modo release) |

Requiere `fetch-depth: 0`: el control de deriva de valores compara las diferencias de `en.json` con la base de combinación.

**Dos modos (desde 2026-11-13).** Un PR de funcionalidad añade o reescribe claves en `en.json` (y
`bin/cli/locales/en.json`) y no modifica ninguna otra configuración regional; `check:pr-derived-paths` (trabajo
`pr-test-policy`, familia `config/quality/derived-paths/translation.json`) falla en un PR de funcionalidad que
lo haga. Las demás configuraciones regionales se completan una vez por versión mediante `release:refresh-derived`, que invoca
`syncUiKeys()` en `scripts/i18n/sync-ui-keys.mjs` (añade las claves que faltan, elimina las descartadas, marca
las traducciones del inglés reescrito con `rewrittenSinceRef` y traduce), o mediante una oleada de traducción.
Los controles leen el modo desde `scripts/check/lib/gateMode.mjs`: en modo `pr` (PR de funcionalidad,
`merge_group`, `omni-queue/**`), los controles del modo release indicados anteriormente imprimen `SKIP reason=pr-mode` y salen
con 0; en modo `release` (el PR de release, los pushes a `main`, `workflow_dispatch` y las ejecuciones locales)
son estrictos como antes y, en el PR de release, los controles que tienen en cuenta las diferencias reciben
`BASE_REF=origin/main`, por lo que evalúan cada clave que el ciclo añadió o reescribió. Previsualiza localmente el veredicto del PR de funcionalidad con
`--mode=pr`.

Un PR que todavía modifica catálogos de configuraciones regionales en modo `pr` (una oleada de traducción, la actualización de release, una
corrección exclusiva de traducción) no se omite: `check-key-completeness` compara cada catálogo modificado
con el mismo catálogo en la base de combinación (`scripts/i18n/lib/touched-catalogs.mjs`) y falla si
el catálogo perdió una clave, si falta una clave en `en.json`, si una traducción real se convirtió en un marcador `__MISSING__:`
o en el texto en inglés, o si un valor ya no interpola los marcadores de posición o las etiquetas de una
cadena en inglés que el PR no modificó. Un catálogo nuevo en el PR debe contener todo el conjunto de claves de `en.json`.
Esto cubre, para los catálogos que modifica un PR, lo que verían los controles de proporción y paridad de la CLI.

Las pruebas unitarias de paridad de configuraciones regionales (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) siguen los mismos modos mediante `tests/_helpers/localeParityMode.ts`: en
modo `pr`, omiten las aserciones de paridad de claves y dejan que la actualización de release compruebe la paridad de marcadores de posición
de las claves cuyo inglés cambió desde la base de combinación (todas las claves cuando el checkout superficial del trabajo de pruebas unitarias no puede leerla).
Ese helper es el **único** salto condicional según el modo permitido:
`check:test-masking` cuenta `.skip(` y `{ skip: true }`, pero no el
`{ skip: "<reason>" }` calculado que devuelve, por lo que `tests/unit/locale-parity-mode.test.ts` fija la lista de
pruebas autorizadas a usarlo; añadir una es una modificación revisada de esa lista.

#### `check-ui-value-drift` — control de traducciones obsoletas

Detecta la regresión de i18n que los demás controles no pueden detectar estructuralmente: se reescribe un valor
en inglés y las traducciones derivadas del inglés _anterior_ quedan desactualizadas, por lo que
los usuarios que no hablan inglés siguen leyendo un texto redactado con seguridad, pero ahora incorrecto.

Esto se publicó realmente. `oauthModal.googleOAuthWarning` se reescribió cuando se incorporó el helper de inicio de sesión de Antigravity (#5203); **39 de 43 configuraciones regionales** conservaron un texto que indicaba a los operadores que debían «copiar la URL completa y pegarla aquí abajo», un flujo que no puede completarse para ese proveedor. Pasó desapercibido hasta #8463 porque:

- `sync-ui-keys` solo completa las claves que están **ausentes**, nunca las que están **obsoletas**;
- `check-ui-keys-coverage` cuenta la _presencia_ de claves, por lo que una traducción obsoleta obtiene una puntuación de cobertura;
- `check-translation-drift` realiza el seguimiento de los espejos de documentación `docs/i18n/<locale>/**.md`;
  nunca lee `src/i18n/messages/*.json`. Se ejecuta en el trabajo `docs-sync-strict`: de forma informativa en los PR,
  de forma estricta en los pushes y durante la ejecución nocturna; la oleada de traducción actualiza los espejos,
  no el PR de funcionalidad.

**Consciente de las diferencias, no respaldado por una línea base.** Compara `en.json` en la base de
fusión con el árbol de trabajo; para cada clave cuyo valor en inglés haya cambiado, cualquier
configuración regional que aún conserve una traducción intacta está obsoleta. Esto
**congela deliberadamente la deuda preexistente**: una diferencia no puede revelar de qué
inglés antiguo provenía una traducción existente, por lo que la validación juzga únicamente lo
que toca el cambio actual. La alternativa (un hash de línea base por clave) costaría un archivo
generado de ~600 KB, 3× el tamaño de la línea base existente más grande, y cambiaría en cada PR
de i18n.

Hay dos formas de cumplir este requisito:

1. actualizar las traducciones afectadas, o
2. establecerlas como `__MISSING__:<new english>` — el entorno de ejecución servirá entonces el inglés
   corregido (`src/i18n/request.ts::deepMergeFallback`, #7258) y la clave se pondrá en cola para
   traducción.

Si cambió el **significado** de la cadena, es preferible **renombrar la clave**: una clave nueva
no puede heredar una traducción obsoleta. Ese es el patrón que utilizó #8463.

```bash
npm run i18n:check-value-drift          # estricto (lo que ejecuta CI)
npm run i18n:check-value-drift:warn     # solo informa
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Termina con 0 y `SKIP reason=base-unresolved` cuando no se puede leer el catálogo base (clon
superficial sin la referencia base), replicando el comportamiento de `check-openapi-breaking`.
Solo en modo de release: un PR de funcionalidad reescribe el inglés y se detiene ahí; la
actualización del release marca las traducciones que dejó atrás
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, el mismo `findStaleTranslations`).

### Trabajo: `i18n`

Matriz completa de validación de i18n (un trabajo por configuración regional). El trabajo
completo es informativo.

| Script                          | Valida                                                 | Bloqueante                                                     |
| ------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------- |
| `validate_translation.py quick` | Integridad de la traducción por configuración regional | **Informativo** (`continue-on-error: true` en todo el trabajo) |

### Trabajo: `pr-test-policy`

Se ejecuta solo en pull requests.

| Script                 | Valida                                                                                                                                                  | Bloqueante |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | Los PR que cambian código de producción en `src/`, `open-sse/`, `electron/` o `bin/` deben incluir o actualizar pruebas (Regla estricta #8)             | Sí         |
| `check:test-masking`   | Los archivos de prueba modificados no reducen el recuento neto de aserciones ni añaden tautologías `assert.ok(true)`                                    | Sí         |
| `check:pr-evidence`    | El cuerpo del PR cita evidencias de pruebas/VPS para el cambio (automatiza la Regla estricta #18 buscando en la prosa del PR; es frágil, véase Backlog) | Sí         |

### Trabajo: `test-vitest`

Se ejecuta después de `build`. Bloquea la fusión si falla.

| Suite            | Valida                                                                 | Bloqueante                                                                                                                                |
| ---------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Servidor MCP (110 herramientas), autoCombo, caché — ejecutor de vitest | Sí                                                                                                                                        |
| `test:vitest:ui` | Pruebas de componentes de UI — ejecutor de vitest                      | **Bloqueante** — los fallos preexistentes están excluidos explícitamente en `vitest.config.ts`; los fallos nuevos hacen fallar el trabajo |

### Trabajo: `test-doc-pinned`

Se ejecuta en un pull request sin código que cambie documentos o catálogos de mensajes
(`code != 'true'` y `docs == 'true'` o `i18n == 'true'`). Bloquea la fusión si falla
(condición de admisión `pr-without-code`, que refleja el `if` del trabajo).

Un PR de este tipo omite los trabajos de pruebas unitarias, Vitest e integración, pero algunas
pruebas leen un documento o catálogo como archivo (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`,
`docs/openapi.yaml`, `src/i18n/messages/en.json`). Hasta 2026-11-28 solo se ejecutaban en el
lote de omni-queue, donde un PR de documentación que rompiera una convertía todo el lote en
rojo.

| Script                                        | Hace                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Enumera los archivos de prueba rastreados que mencionan un documento o catálogo modificado, o un directorio que lo contiene                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Ejecuta esa lista con los comandos de `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` y `test:vitest:ui`, leídos de `package.json` |

Los archivos modificados se leen del commit de fusión del pull request, comparando el primer
padre con la fusión (`git diff --name-only --no-renames HEAD^1 HEAD`): lo que cambia el PR sobre
la punta de la base, con ambas rutas de un renombrado. El trabajo no nombra ningún SHA del evento
ni obtiene nada, y falla si el checkout no es una fusión con dos padres.

Una prueba nombra un archivo mediante un literal de ruta, mediante una importación (relativa o a
través de los alias `@/` y `@omniroute/open-sse/`), o mediante una plantilla con interpolación,
cuyo directorio estático cuenta (`docs/i18n/${locale}/...` nombra `docs/i18n`). Se sigue un nivel
de helpers: un módulo que no sea de prueba dentro de `tests/` o `scripts/` que nombre el archivo
modificado fija todas las pruebas que lo importen o que nombren su ruta. La selección opta por
ejecutar una prueba de más. Un archivo que no recopile ninguna suite de este trabajo (una
especificación e2e, una prueba de un subpaquete) aparece en el resumen del trabajo y no se
ejecuta.

Una selección vacía finaliza el trabajo antes de cualquier instalación. Cuando hay código en el diff, el trabajo omite lo siguiente: los trabajos de pruebas unitarias, Vitest e integración ejecutan todas las pruebas.

Lo que la selección todavía no puede detectar y, por tanto, todavía se ejecuta solo en el lote:

- un documento al que se llega a través de dos o más módulos auxiliares (un auxiliar de otro auxiliar);
- un documento leído por un script que la prueba inicia sin indicar la ruta del script como literal, o por un módulo bajo `src/` o `open-sse/` que la prueba importa.

### Flujos de trabajo nocturnos (programados, informativos)

Se ejecutan según una programación de cron (y `workflow_dispatch`), nunca en las solicitudes de incorporación de cambios. Todos son informativos.

| Flujo de trabajo       | Valida                                                                                                                                                                                         | Bloqueante      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | pruebas de propiedades de fast-check con una semilla aleatoria + un número alto de ejecuciones                                                                                                 | **Informativo** |
| `nightly-resilience`   | control del crecimiento del heap, inyección de fallos de caos, carga/resistencia de k6                                                                                                         | **Informativo** |
| `nightly-llm-security` | protección contra inyecciones de promptfoo (modo de bloqueo) + sondeos de garak (se omiten sin un secreto de proveedor)                                                                        | **Informativo** |
| `nightly-schemathesis` | fuzzing de contratos de OpenAPI (schemathesis) contra un OmniRoute activo mediante `docs/openapi.yaml`: detecta incumplimientos de la especificación / errores 500 no gestionados (Fase 8 B.4) | **Informativo** |
| `nightly-mutation`     | puntuación de pruebas de mutación de Stryker en el carril rápido de pruebas unitarias: los mutantes supervivientes revelan aserciones débiles                                                  | **Informativo** |
| `nightly-compat`       | matriz de compatibilidad del motor de Node en los rangos compatibles de `engines.node`                                                                                                         | **Informativo** |

Las líneas base de rendimiento (heap, TTFB, tiempo de compilación) se registran, pero no se utilizan como condición de bloqueo: consulta [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fase de velocidad (2026-08-30 → v4.0 LTS): cada línea de base se aflojó en un 20%

Decisión del propietario (30/08/2026): hasta la modularización v4.0, la velocidad de envío importa más que mantener la línea de deuda. Cada** numérico** La línea de base del trinquete se aflojó en un 20% en una pasada auditable y la fase se declara en `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| que cambio                                                                                                                                                                                                                      | Dónde                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — recuentos más bajos es mejor × 1.2, porcentajes más altos es mejor ÷ 1.2 (se mantiene el piso de cobertura 60, `eslintErrors` permanece en 0, `eslintWarnings` 0 → 20% del recuento de supresión congelado) | `quality-baseline.json` (la nota `_relax_velocity_2026_08_30` enumera cada antes y después → )         |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, cada línea `frozen[*]` / `testFrozen[*]` límite × 1.2                                                                                                                                                         | `file-size-baseline.json`                                                                              |
| recuentos por archivo/por código TS × 1.2                                                                                                                                                                                       | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` se vuelve consultivo mientras que `_policy.requireTighten === false`                                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| pausas nocturnas `bank-ratchet-shrinks` (abarcaría la contracción medida y desharía el espacio libre)                                                                                                                           | `.github/workflows/nightly-release-green.yml`                                                          |

Las listas permitidas (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,…) son** no** presupuestos y no fueron tocados. Las puertas de política Pass/fail (secretos, reglas SQL, contrato docs/env, paridad i18n, pruebas unitarias) no cambian. — una prueba roja sigue siendo una prueba roja.

**Estampación**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — la relajación de un solo disparo (`scripts/quality/relax-baselines.mjs`); Se niega a correr dos veces con la misma nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mide cada puerta numérica de la misma manera que lo hace CI e imprime el espacio libre restante por puerta (`scripts/quality/baseline-headroom.mjs`). El trabajo `baseline-headroom` nocturno publica la tabla en el resumen de ejecución del flujo de trabajo y carga su informe JSON/Markdown como `baseline-headroom-<run_id>`, retenido durante 90 días. Las filas de advertencia y críticas identifican puertas dentro del 10 % de su límite o que ya lo han superado. Revise estos informes como alerta temprana de los presupuestos que se están consumiendo; Inspeccione las notas `_rebaseline_*` de la puerta infractora. El trabajo ya no crea ni actualiza un problema permanente; #12149 conserva el historial del informe anterior.

**Modo de código nuevo (Clean-as-You-Code) — desde el 30 de agosto de 2026, solo ruta rápida PR**

En eventos `pull_request` `quality.yml` pasa `--base-ref <PR base SHA>` a `check:file-size`, `check:complexity-ratchets` y `check:dead-code`. Para `check:complexity-ratchets` y `check:dead-code` la puerta compara HEAD con la base de fusión** restringido a los archivos que tocó el PR** (`scripts/check/newCodeMode.mjs`: la base de fusión se materializa en un `git worktree` desechable, ESLint/knip se ejecuta allí y en HEAD, los recuentos por archivo son diferentes):

- **bloqueando** — el PR agregó violaciones cyclomatic/cognitive o exportaciones inactivas en los archivos que cambió (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` en el registro);
- **consultivo** — el total global frente a la línea de base congelada. La deriva heredada nunca enrojece a un PR inocente; la deriva se vuelve a congelar en la conciliación de lanzamientos y es vigilada por el trabajo de margen.

`check:file-size` usa la referencia base en sus propios términos (`scripts/check/check-file-size.mjs`, #8522): verifica cada archivo fuente y de prueba en el árbol, lee el recuento de líneas de cada uno en la base PR con `git show` y falla un archivo solo cuando crece más allá del límite más grande de su línea base (`frozen` / `testFrozen`, o `cap` / `testCap` para un archivo fuera de la línea base) y su tamaño base. Por lo tanto, un archivo que ya se ha desplazado a la base nunca muestra un PR inocente.

`check:boundary:ratchet` aplica la misma regla a su número único (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): en eventos PR, tanto las puertas rápidas `quality.yml` como el trabajo de pelusa `ci.yml` pasan la base PR SHA, la confirmación base se mide a partir de una exportación `git archive` y el PR falla solo cuando su recuento de bordes `open-sse → src` excede el mayor de `metrics.boundaryOpenSseToSrc` y el recuento en la base. Se informa de la deriva de la base por encima del techo (`base drift herdado`), pero nunca se detecta un PR inocente; push → main mantiene el techo absoluto, y una base irresoluble SHA vuelve a caer hasta él con una advertencia. En caso de fallo relativo, la puerta enumera hasta diez bordes de importación que están ausentes de la base como `[boundary] new edge: <from> → <to>` antes del veredicto e informa cuántos omitió. En GitHub Actions, cada borde enumerado también produce una anotación de error, vinculada al archivo de importación cuando su ruta se ajusta dentro del límite de visualización de 200 caracteres y no contiene ningún marcador de comando de flujo de trabajo `##[` heredado.

Un candidato omni-cola (un push a `omni-queue/**`, ver [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) recibe el mismo tratamiento que una solicitud de extracción: ambos flujos de trabajo pasan la base candidata (`needs.changes.outputs.candidateBase`) como `--base-ref` y `check:ts7-diagnostics-ratchet` también se ejecuta contra ella. Para las dos puertas de código nuevo, la base de comparación es el propio SHA, no el primer padre de la confirmación de fusión superior, por lo que se juzga cada solicitud de extracción del lote.

Las ejecuciones `workflow_dispatch`, el barrido verde de lanzamiento y el trabajo de margen nocturno no tienen base PR y mantienen la comparación absoluta (global). La cobertura, la duplicación y la cobertura de tipos siguen siendo globales por ahora (sus herramientas no producen una diferencia por archivo de manera económica) son candidatos — para el mismo tratamiento.

**Cerrando la fase en v4.0 (LTS = más estricto que antes, no "vuelta a la normalidad")**

1. En el consejo `release/v4.0.0` puro: `npm run quality:headroom --json` para el registro, luego `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, el `--update` — de cada puerta de verificación de tipo, cada línea de base cae al valor medido.
2. Eliminar `_policy` de `quality-baseline.json` (rearme `--require-tighten` y el nightly banking), restaurar `THRESHOLD = 36` (o superior) en `check-openapi-coverage.mjs`.
3. Apriete más allá de lo medido donde la modularización dio sus frutos: tamaño de archivo `cap` de nuevo a 1000 (u 800), pisos de cobertura + 5, exportaciones muertas 0 para los paquetes modularizados.

## Línea base del ratchet (`quality-baseline.json`)

El motor de ratchet (`scripts/quality/check-quality-ratchet.mjs`) lee `quality-baseline.json`
y lo compara con el archivo `quality-metrics.json` recién recopilado. Cualquier métrica que empeore
más allá de su épsilon hace que falle la compilación. En `ci.yml`, el motor se ejecuta dos veces,
en segmentos disjuntos de la línea base: `--only coverage.` en `test-coverage` y `--except coverage.`
en `quality-gate` (consulta
[El ratchet de cobertura se ejecuta en `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Métricas supervisadas actualmente:

| Métrica               | Dirección | Significado                                          |
| --------------------- | --------- | ---------------------------------------------------- |
| `eslintWarnings`      | `down`    | El número de advertencias de ESLint no debe aumentar |
| `coverage.statements` | `up`      | La cobertura de sentencias no debe disminuir         |
| `coverage.lines`      | `up`      | La cobertura de líneas no debe disminuir             |
| `coverage.functions`  | `up`      | La cobertura de funciones no debe disminuir          |
| `coverage.branches`   | `up`      | La cobertura de ramas no debe disminuir              |

Para actualizar la línea base después de una mejora real:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

La opción `--update` escribe los valores medidos actuales en `quality-baseline.json`.
Registrar una mejora es trabajo de lanzamiento/nocturno, no de un PR de funcionalidad:
`--require-tighten` (Fase 6A.5) hace que una mejora no registrada falle únicamente en modo de
lanzamiento (push, programación, el PR de lanzamiento y ejecuciones locales). En un PR de
funcionalidad (modo de compuerta `pr`), muestra la mejora como información y pasa; una regresión
falla en ambos modos. Durante la fase de velocidad es informativo en todas partes
(`_policy.requireTighten: false`). Consulta
[Archivos generados y líneas base derivadas escritas durante el lanzamiento](#generated-files-and-derived-baselines-written-at-release).

### Ratchet de CodeQL: frecuencia de actualización y activación manual

**Ámbito.** En una solicitud de incorporación de cambios (`CODEQL_RATCHET_SCOPE: auto` en `ci.yml` → `quality-gate` y
`quality.yml` → `lint-guard`), la compuerta evalúa lo que introduce el PR: las alertas abiertas de CodeQL del
análisis propio del PR (`refs/pull/N/head`, en el commit HEAD) cuyo número de alerta no está abierto en la
rama base. Solo falla cuando el PR introduce al menos una alerta y el número de alertas de la base más las
introducidas supera `metrics.codeqlAlerts.value`. Espera hasta
`CODEQL_RATCHET_WAIT_SECONDS` (900 en ambos flujos de trabajo; `--wait` tiene prioridad sobre este valor),
consultando cada 60 s, el análisis del HEAD. Un error 5xx se reintenta una vez. Si no hay análisis u ocurre
otro error de la API, recurre al ámbito de lanzamiento indicado a continuación y lo informa en el registro.
Cuando la base ya supera el límite, el ámbito del PR muestra una anotación `::warning` ("release over the CodeQL ceiling: N > M")
en la comprobación del PR sin hacer que este falle. Reproduce localmente el resultado de un PR con
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Dónde bloquea el ámbito de lanzamiento.** El ámbito de lanzamiento cuenta las alertas abiertas de la rama
predeterminada comparándolas con el límite. Solo bloquea los pushes a `main`: `ci.yml` y `quality.yml` se
ejecutan en un push únicamente para `main` y `omni-queue/**`; el paso usa `continue-on-error` en un
candidato de omni-queue, y Release-Green lo registra como un elemento DRIFT, que nunca abre un base-red.
Por tanto, antes de `main`, un lanzamiento que supere el límite no bloquea nada: dos PR que añadan una
alerta cada uno a una base con 5 pasan, y el lanzamiento llega a 7 sin ninguna comprobación roja, solo con
el `::warning` en PR posteriores. La opción `validate-release-green.mjs --codeql-hard` (desactivada
de forma predeterminada; depende de la decisión del propietario) convierte en HARD una cantidad medida
que supere el límite, por lo que abre el issue base-red que retiene las fusiones. Una medición omitida
permanece como DRIFT. Activarla en `nightly-release-green.yml` también requiere `security-events: read`
y `GH_TOKEN` en el paso de validación. Sin ellos, el ratchet omite la comprobación y el elemento informa
"not measured".

El ámbito de lanzamiento lee el **estado del repositorio, actualizado según una programación, no por PR**.
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` informa
`state: configured`, `schedule: weekly`: se trata del análisis de configuración predeterminada de GitHub,
no de un análisis por push. Consecuencia: después de fusionar un PR que CORRIGE alertas, el ámbito de
lanzamiento sigue leyendo el recuento antiguo y más alto hasta que se ejecute el siguiente análisis programado.
Los PR abiertos se evalúan en el ámbito de PR, por lo que el recuento de lanzamiento obsoleto ya no los marca
en rojo.

**Actualización manual**: `gh workflow run codeql.yml --ref release/vX.Y.Z` vuelve a ejecutar el
análisis y vuelve a publicar las alertas en cuestión de minutos. Lee primero `.github/workflows/codeql.yml`;
su encabezado explica que solo permite `workflow_dispatch` **porque entra en conflicto con la
"configuración predeterminada" de GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Restaurar los activadores `push`/`pull_request`/
`schedule` requiere primero una **acción del propietario**: Settings → Code security →
CodeQL: Default → Advanced. No añadas un activador `schedule:` sin cambiar antes esa opción: solo
producirá ejecuciones fallidas.

**Ajusta la línea base después de que disminuya el recuento** — `node scripts/check/check-codeql-ratchet.mjs
--update` escribe el nuevo recuento medido en `quality-baseline.json` →
`metrics.codeqlAlerts.value`, de modo que el ratchet no permita silenciosamente una regresión hasta
el límite antiguo. Ejemplo completo (2026-09-02/03): el PR #12502 corrigió 7 alertas reales
(13 → 6 abiertas medidas); el PR #12530 ajustó la línea base congelada de 11 → 6 para que coincidiera;
las 6 restantes se descartaron después con una justificación por alerta, hasta llegar a 0 abiertas.

**Las decisiones sobre las desestimaciones corresponden al operador (Regla estricta #14)** — nunca
desestimes una alerta de CodeQL sin registrar la justificación técnica en el comentario de desestimación:
`won't fix` para un requisito del protocolo ascendente, `used in tests` para un accesorio de prueba,
`false positive` para un falso positivo que CodeQL no puede detectar (precedente:
`docs/security/ERROR_SANITIZATION.md`).

---

## Política de reintentos de pruebas (WS5.4, v3.8.49)

Los reintentos se aplican por ejecutor, nunca de forma global: un reintento general convierte las regresiones reales
en fallos intermitentes invisibles:

| Ejecutor         | Política                                                                                                                                                 | Motivo                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` solo en CI, con `trace: on-first-retry`                                                                                                     | La temporización del navegador y la red es genuinamente no determinista; cualquier reintento con una traza convierte un fallo intermitente en un artefacto diagnosticable |
| Vitest           | SIN reintento global. Una prueba con fallos intermitentes demostrados obtiene un reintento explícito por prueba (visible en el diff y revisado en la PR) | Mantiene la lista de cuarentena en el repositorio, nunca de forma opaca                                                                                                   |
| node:test (unit) | SIN reintentos, nunca                                                                                                                                    | Una prueba unitaria con fallos intermitentes es un error en la prueba: corrígela, no la vuelvas a ejecutar                                                                |

SLO objetivo una vez que esté disponible la telemetría de fallos intermitentes (WS5.2/5.3): <1 % de fallos intermitentes por prueba
(umbral de «corregir ahora»), ≥95 % de tasa de aprobación por canalización. Valores de referencia del sector:
recalibrar según nuestras propias mediciones.

## Deriva del ratchet en el nivel de release (WS5.5, v3.8.49)

Cuando un ratchet (tamaño de archivo, complejidad, advertencias de eslint) sufre una regresión en la punta PURA de la release,
es decir, la COMBINACIÓN de merges provoca la regresión y ningún PR individual la reproduce en su
propia rama, la corrección corresponde al **capitán de la release, una sola vez, en la
rama de release**: debe preferirse la extracción o refactorización; solo se debe reajustar la línea base con la entrada de
justificación documentada. Nunca se debe trasladar la deriva combinada al PR de un colaborador ni
reajustar la línea base por PR (eso oculta regresiones reales). Primero hay que distinguir el origen: se debe reproducir el
estado rojo contra la punta pura en un worktree de prueba antes de asumir que el PR lo causó.

## Archivos generados y líneas base derivadas (escritos durante la publicación)

Plan 2026-11-13 («números y textos derivados resueltos únicamente durante la publicación»): un PR de funcionalidad cambia la
**fuente** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, el catálogo de habilidades, el
catálogo del nivel gratuito y una nueva especificación e2e. No regenera los archivos calculados a partir de esa
fuente ni incorpora una mejora medida a una línea base. Esos archivos se reescriben una vez, mediante la
actualización de la publicación (`release:refresh-derived`) o mediante un PR de actualización nocturna. Antes de esto, cada
PR hermano incluía su propia copia regenerada y entraba en conflicto con la siguiente combinación (2026-11-13: 30 de 321 PR
abiertos reescribieron `PROVIDER_REFERENCE.md`; entre 26 y 28 reescribieron los diagramas del README).

**La protección.** `check:pr-derived-paths` (tarea `pr-test-policy`) hace fallar un PR de funcionalidad que modifique un
archivo de una familia incluida en `config/quality/derived-paths/`:

| Familia     | Archivos                                                                                                                                                                                                                                                                    | Reescrito por                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; los doce SVG generados del README; `skills/*/references/**`; los archivos `SKILL.md` que no tienen un bloque personalizado | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nocturno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                           | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Los escritores (`release/v*`, `chore/derived-*` y `chore/bank-ratchet-*` para las líneas base) están exentos; también lo está
un PR que cambie únicamente una familia junto con sus elementos complementarios (para `generated`: los scripts generadores,
sus pruebas, las entradas de agent-skill — `src/shared/constants/agentSkills.ts`, la documentación escrita manualmente en
`skills/**`, `docs/openapi.yaml` — y `changelog.d/**`), por ejemplo, un cambio de diseño principal con su SVG regenerado, o una
corrección de habilidades cuya prueba lea los archivos `SKILL.md` regenerados. Un `SKILL.md` con un bloque
`<!-- skill:custom-start -->` escrito manualmente no pertenece a la familia: su bloque personalizado sigue siendo
editable junto a una funcionalidad.

La limpieza de huérfanos tampoco se evalúa por familias: un PR puede eliminar `docs/i18n/<locale>/<doc>` cuando la base de
combinación tenía ese espejo y `<doc>` ya no existe en el estado final del PR, y puede editar `.i18n-state.json` únicamente
para eliminar dichos documentos de `sources`. La protección muestra esos archivos bajo `orphan-cleanup`. Eliminar el espejo
de un documento que todavía existe sigue siendo una infracción: ningún otro proceso realiza el seguimiento de ese estado, y
los espejos de `llm.txt` y `CHANGELOG.md` tienen sus propios escritores.

**Las comprobaciones, por modo de puerta** (`scripts/check/lib/gateMode.mjs`; auxiliar
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                       | `pr` (feature PR, queue batch)                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | cada skill debe ser igual al resultado del generador                                | solo los skills cuyo texto generado (fuera del bloque personalizado) o `references/` edite el PR; de lo contrario, `SKIP reason=pr-mode`                                                                                                              |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | cada SVG debe ser igual a su generador; cada spec debe tener una entrada de timings | solo los artefactos que edite el PR; el resto `SKIP reason=pr-mode`; sin base de diferencias → se evalúan todos los artefactos (fallo cerrado)                                                                                                        |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | cada SVG                                                                            | solo un SVG que edite el PR, cuando la base se resuelva; el checkout superficial del PR de `test-unit` no tiene base, por lo que allí la prueba se omite con `SKIP reason=base-unresolved` y `check:generated-artifacts` se encarga de la comparación |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | cada spec debe tener una entrada                                                    | misma regla que para las pruebas de SVG (un spec nuevo se ejecuta con el peso mediano)                                                                                                                                                                |
| `check-quality-ratchet.mjs --require-tighten`                               | una mejora no registrada falla (salvo `_policy`)                                    | se informa la mejora, pero nunca provoca un fallo; una regresión sigue fallando                                                                                                                                                                       |

El modo release conserva los veredictos, códigos de salida y mensajes que estas comprobaciones tenían antes de la división; como máximo se añade una línea que indica el modo resuelto (`[agent-skills-sync] mode=release (auto: local run)`).
Las pruebas se omiten mediante la opción `{ skip: releaseOnlyUnlessTouched(...) }` de node:test, que
`check:test-masking` incluye en un bloque solo informativo (no es `.skip(` ni `{ skip: true }`, por lo que
no cuenta como una omisión estricta). `check:generated-artifacts` se ejecuta cuando la base se puede resolver: en el trabajo
`lint` (`fetch-depth: 0`), justo después de `check:agent-skills-sync`. De forma local,
`npm run check:generated-artifacts -- --mode=pr` muestra qué evalúa ese paso en un PR. La comprobación cruzada del total de proveedores de `check:docs-counts` ("Provider reference total (doc vs live modules)") forma parte de la validación de recuentos y sigue los modos propios de esa validación.

Fuera de una familia, de forma intencionada: archivos de políticas decididos por personas (`gate-manifest.json`, las listas de permitidos,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) y límites que un
PR de funcionalidades puede tener que editar junto con el código (`quality-baseline.json`, entradas de métricas,
las líneas base de typecheck/tamaño de archivo/complejidad, `eslint-suppressions.json` — depurado por la ejecución de ESLint del pre-commit cuando un PR corrige una infracción congelada). `src/i18n/routeNamespaces.generated.json` también se genera, pero permanece en los PR de funcionalidades: la aplicación lo importa en tiempo de ejecución, por lo que no puede esperar a una actualización.

## Consolidación de reducciones del ratchet: la dirección descendente (#8584)

El ratchet solo está automatizado a medias, y precisamente en la mitad equivocada. **Elevar** un límite es una
edición manual de JSON que tarda diez segundos y constituye la forma más rápida de desbloquear un PR en rojo.
**Reducirlo** exige que alguien ejecute `--update` y confirme el resultado; y hasta que
se incorporó el job `bank-ratchet-shrinks`, ningún workflow lo ejecutaba. La consecuencia medida
(2026-07-25): 18 archivos congelados ya estaban en el límite de 800 líneas para archivos nuevos o por debajo de él; el peor
estaba en 132× (`src/shared/validation/schemas.ts`, 19 líneas con un límite de 2,523); el
techo de complejidad pasó de `1794 → 2169` a lo largo de ~37 notas de reajuste de línea base, con exactamente una
reducción (−1); y «ajustar mediante `--update` en el próximo ciclo» se escribió 31 veces y se cumplió
una sola vez. Un límite que sobrevive al código que lo justificó convierte silenciosamente cada
descomposición completada en un margen de crecimiento para quien edite el archivo a continuación.

`nightly-release-green.yml` → el job **`bank-ratchet-shrinks`** cierra ese ciclo:

|               |                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Se ejecuta en | `schedule` (3×/día) + `workflow_dispatch`; deliberadamente **no** en `push`                                      |
| Mide          | la `release/vX.Y.Z` más alta, con la misma resolución y protección contra inyección que `release-green`          |
| Escribe       | `check:file-size --update` y `check:complexity-ratchets --update` (ambos solo reducen por diseño)                |
| Verifica      | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                         |
| Entrega       | un único PR siempre actualizado contra la rama de release: se actualiza de forma forzada, sin generar nunca spam |

La consolidación se realiza por lotes en vez de por cada push porque no tiene requisitos de latencia (una reducción
consolidada en un plazo de 8 h es suficiente), mientras que una ejecución por merge reconstruiría repetidamente la rama del PR
durante las campañas de merge y pagaría el coste de un recorrido completo de ESLint cada vez. La detección permanece en
push (`release-green`); solo la consolidación se procesa por lotes.

### El verificador de seguridad

El job escribe en las líneas base sin supervisión, por lo que `verify-ratchet-bank.mjs` es lo que hace
que esto sea aceptable. Compara mediante diff el árbol posterior a `--update` con `HEAD` y **cancela el job
antes de que exista ningún commit**, sin abrir ningún PR, salvo que cada cambio sea uno de los siguientes:

- una entrada numérica `frozen` / `testFrozen` **reducida** o **eliminada**
- `complexity-baseline.json` → `count` **reducido**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **reducido**

Cualquier otra cosa falla: elevar un número, añadir una entrada, cambiar `cap`/`testCap` o
eliminar/reescribir una nota `_rebaseline_*` (esas notas constituyen el registro de auditoría que explica por qué existe cada
techo y se almacenan dentro del mismo objeto `frozen` que las entradas de archivo).
Un bot capaz de elevar un límite sería estrictamente peor que la situación actual. Protección contra regresiones:
`tests/unit/verify-ratchet-bank.test.ts`.

El job nunca hace push a `release/*`: un humano fusiona el PR, por lo que una medición errónea
no puede incorporarse sin revisión.

## Política de lista blanca

Cada puerta que no puede fallar por infracciones preexistentes utiliza una lista de permitidos congelada (por ejemplo, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). La política es:

**Arreglar la causa raíz; use la lista de permitidos solo cuando la infracción sea preexistente y no se pueda solucionar en el mismo PR.**

Al agregar una entrada a una lista de permitidos:

1. Incluye un comentario con la justificación.
2. Haga referencia al problema de seguimiento (por ejemplo, `// #3498 — Phase 2 feature, not yet implemented`).
3. Eliminar la entrada en el mismo PR que corrige la infracción — una entrada obsoleta que ya no suprime una infracción activa es en sí misma un defecto (la aplicación obsoleta de 6A.3 fallará la puerta en una entrada huérfana de la lista de permitidos una vez implementada).

Hacer** no** agregue entradas de la lista de permitidos para que las pruebas pasen más rápido. Una puerta verde con una lista de permitidos cada vez mayor es una falsa sensación de calidad.

### Cuando falla una puerta en tu PR

1. **Lea atentamente la salida de la puerta.** — te dice exactamente qué archivo o símbolo violó la regla.
2. **Arreglar la infracción** — la mayoría de las puertas son comprobaciones deterministas del sistema de archivos que pasan tan pronto como el código es correcto.
3. **Si la infracción es preexistente** (es decir, no lo introdujo pero la puerta ahora lo cubre): agregue una entrada a la lista de permitidos con un comentario de justificación y un problema de seguimiento.
4. **Si la puerta es un trinquete** (cobertura, advertencias ESLint, duplicación, complejidad): su cambio empeoró la métrica. Solucione el problema subyacente o (raramente) ejecute `npm run quality:ratchet -- --update` si el cambio es intencional y la degradación de la métrica es aceptable — pero documente el motivo en la descripción PR.
5. **Puertas de asesoramiento** (`continue-on-error: true`) son — informativos, no bloquean la fusión pero aparecen en el resumen CI. Arréglalos de todos modos.

---

## Añadir un nuevo control

1. Cree `scripts/check/check-<name>.mjs` (o `.ts`). Los controles de políticas terminan con el código 0/1.
   Los controles de tipo incremental emiten una métrica a `quality-metrics.json` mediante `collect-metrics.mjs`.
2. Añada `"check:<name>": "node scripts/check/check-<name>.mjs"` a `package.json`.
3. Intégrelo en `.github/workflows/ci.yml` dentro del trabajo correspondiente
   (política → `lint` o `docs-sync-strict`; incremental → `quality-gate`).
4. Si tiene una lista de permitidos, aplique `reportStaleEntries()` desde
   `scripts/check/lib/allowlist.mjs` para que las entradas obsoletas se detecten automáticamente.
5. Escriba una prueba en `tests/unit/build/` que cubra la lógica de detección del control.
6. Actualice este documento (añada una fila a la tabla del trabajo correspondiente).

---

## Herramientas para agentes: LSP integrado en el proceso (opcional)

Además de los controles de CI, OmniRoute incluye una estructura base **opcional** de `agent-lsp`
(un archivo `.mcp.json` a nivel de proyecto, Fase 7 Tarea 15). Cree `.mcp.json`
para exponer un servidor de lenguaje TypeScript a los agentes de programación, de modo que resuelvan símbolos /
diagnósticos **antes** de escribir código: un complemento de compilación antes de afirmar que funciona para
`typecheck:core`, que reduce de raíz los errores de «símbolos inventados». Intencionadamente,
no se carga de forma automática (usted elige y verifica el puente MCP↔LSP); una entrada defectuosa solo registra un
error de conexión y nunca interrumpe las sesiones.

---

## Registro de racionalización (revisión de ROI — Fase 9 Onda 3)

Este inventario se concilió con `ci.yml` el 2026-06-17 (la versión anterior omitía
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Una revisión de ROI del conjunto conciliado
identificó los siguientes candidatos para racionalización. **Las fusiones son cambios
mecánicos de CI; las activaciones/eliminaciones son decisiones de política reservadas al
operador.** Nada de lo siguiente se ha aplicado todavía.

**Tampoco documentados anteriormente** (consultivos, señal baja): la tarea `docs-lint`
(markdownlint + Vale, toda la tarea con `continue-on-error`) y los flujos de trabajo de análisis
independientes `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` está en
`quality-baseline.json`, pero no está conectado a un ratchet bloqueante en `ci.yml`; actualmente,
la métrica está huérfana.

### Fusión / deduplicación (mecánica, menor riesgo)

Cada candidato se validó frente al estado real de los controles el 2026-06-17 (confiar, pero verificar);
varias fusiones «obvias» resultaron ocultar deuda y **no** son sustituciones directas limpias.

- **`check:docs-sync` se ejecuta dos veces** — de forma independiente en la tarea `lint` y de nuevo dentro de `check:docs-all` (`docs-sync-strict`) y el hook de pre-commit de husky. ✅ **HECHO** — se eliminó la invocación independiente de `lint`.
- **Análisis de CVE** — ❌ **NO es una fusión limpia.** `audit:deps` bloquea los avisos de gravedad alta y crítica (en ejecuciones que no son PR y en pull requests que modifican un manifiesto de dependencias), así como las auditorías incompletas en los cinco lockfiles. `check:vuln-ratchet` (osv) falla ante una _regresión_ respecto a la línea base registrada y rechaza las mediciones ausentes cuando son obligatorias. Mantener ambos permite conservar el umbral fijo de gravedad de npm, los comprobantes independientes de auditoría de paquetes y la comprobación de la línea base de OSV.

### Excepciones de avisos de dependencias

`config/quality/dependency-audit-exceptions.json` contiene los avisos que `audit:deps` y
`check:vuln-ratchet` dejan de lado mientras no pueda incorporarse una corrección (`scripts/lib/dependency-audit-exceptions.mjs`).
Cada entrada especifica un paquete por debajo de una versión, los identificadores GHSA que cubre, los padres de desarrollo que
pueden requerirlo, un `expiresAt`, una incidencia de seguimiento y el motivo. Una entrada solo se aplica mientras:

- cada copia del paquete anterior a la corrección en ese lockfile tenga `dev: true` y sea requerida únicamente por
  los padres de desarrollo indicados (una ruta de producción hace que el control falle);
- el aviso esté incluido y no sea crítico (un aviso nuevo o crítico sigue bloqueando);
- no haya caducado y las versiones más recientes de `retireWhenLatest` todavía no dependan de la
  versión principal corregida.

Añadir o ampliar una entrada es decisión del propietario. Entrada actual: `tar` anterior a 8.0.0 (#21921).

- **Detección de ciclos** — ✅ **HECHO** (#15159 G-01/G-02). El texto anterior llamaba a `check:cycles` el control «verde y seleccionado» y justificaba mantenerlo como bloqueante porque `check:circular-deps` (dpdm) informaba de 91 ciclos. Ese resultado verde era un **falso positivo favorable**: `check:cycles` analizaba 5 subdirectorios (450 archivos), solo coincidía con `import|export … from` estáticos y descartaba todos los especificadores `@/` y `@omniroute/open-sse/`, por lo que no podía detectar los ciclos de importación dinámica + alias que predominaban en el repositorio. Corregido: ahora el control recorre `src` + `open-sse` (5023 archivos), recopila especificadores del AST de TypeScript (por lo que `import("…")` cuenta y `typeof import("…")` en posiciones de tipo no) y resuelve `paths` de tsconfig. Encuentra **14** ciclos, no 0. Como no es posible corregir 14 ciclos preexistentes en un PR del control, `check:cycles` ahora es un **ratchet** (`--ratchet`, límite `metrics.cycles.value = 14` en `quality-baseline.json`, `direction: down`): bloquea cualquier _regresión_ y el recuento solo puede disminuir. CI ejecuta `npm run check:cycles:ratchet`. La reducción progresiva se realiza junto con **A-01**. `check:circular-deps` (dpdm) se mantiene como una segunda opinión consultiva más amplia.
- **Complejidad** — ✅ **HECHO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): un recorrido de ESLint, con recuentos por ruleId para que las líneas base de complejidad ciclomática+máximo de líneas y de complejidad cognitiva permanezcan independientes; los controles individuales `check:complexity` / `check:cognitive-complexity` se mantienen para ejecutar `--update` localmente.
- **Antialucinación de `/api`** — ✅ **HECHO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): un único inventario del sistema de archivos de `src/app/api`; openapi-routes + docs-symbols siguen informando de forma independiente; los controles individuales se mantienen para las ejecuciones locales.
- **`check:node-runtime` se ejecuta en 11 tareas** — ⚠️ **ROI bajo.** Cada una utiliza un runner independiente y la comprobación tarda <1 s; el ahorro total sería de ~10 s, a costa de perder una protección económica por tarea. No merece la pena el cambio.
- **`typecheck:noimplicit:core` en el lint de CI** — ✅ **eliminado de la tarea lint** (era consultivo mediante `continue-on-error`); la superficie de tipos bloqueante es `typecheck:core` + `check:type-coverage`. Se conserva el script local.

### Activar / decidir (política del operador)

- `check:openapi-security-tiers` (consultivo) — ❌ **NO puede activarse limpiamente.** Termina con 0, pero advierte de que varias rutas de `traffic-inspector` bajo `LOCAL_ONLY_API_PREFIXES` carecen de la anotación `x-loopback-only: true`. Aplicarlo requiere añadir primero esas anotaciones a `openapi.yaml`.
- `typecheck:noimplicit:core` (consultivo) — sustituido en gran medida por el ratchet bloqueante `check:type-coverage`. Convertirlo en ratchet o eliminar la segunda pasada redundante de `tsc`.
- `test:vitest:ui` (ahora **bloqueante**) — los fallos preexistentes están excluidos explícitamente en `vitest.config.ts` mediante comentarios de seguimiento `// #8618`; los fallos nuevos hacen que la tarea falle.
- `check:secrets` (gitleaks, ratchet bloqueante congelado en 3 falsos positivos documentados) — añadir los 3 a la lista de permitidos para llegar a 0 o degradarlo a consultivo. Se solapa con el análisis nativo de secretos de GitHub + `check:public-creds`.
- `check:pr-evidence` (bloqueante, busca mediante grep en la prosa del cuerpo del PR) — alto riesgo de falsos positivos; eliminarlo debilitaría la aplicación de la Hard Rule #18, por lo que se trata de una auténtica decisión de política.
- `semgrep` (independiente y consultivo) — se solapa con CodeQL para las familias de OWASP; conectar su línea base a un ratchet o eliminarlo.

---

## Documentación relacionada

- Cadena de suministro (procedencia, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### puerta de paridad del conjunto de claves `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabajo `i18n-ui-coverage`). Compara el conjunto de claves de hoja de cada `src/i18n/messages/<locale>.json` con `en.json` y falla en cualquier hoja ausente o adicional, independientemente de cuándo se agregó la clave. Los marcadores de posición `__MISSING__:` cuentan como presentes (su contenido es asunto de la puerta de relación). Es el complemento absoluto de las dos puertas diff-based/percentage : `check-ui-keys-coverage` impone un piso del 80 % por ubicación (43 claves ausentes de 13.000 ~ todavía leen 99,7 %) y `check-new-key-coverage` juzga solo las claves que un PR agrega a `en.json`. Se genera un lote de configuración regional a partir del `en.json` del día en que se corta su rama y se traduce durante días mientras la base sigue agregando claves; el lote PR no agrega ninguna clave en sí, por lo que ambos hermanos permanecieron en silencio cuando al lote 1 (#13044) le faltaron 43 claves en nueve configuraciones regionales y al lote 2 (#13660) le faltaron 10 claves en ocho (2026-09-15). Arreglar un rojo con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; una hoja `extra` significa que la fuente la eliminó — `sync-ui-keys` la eliminó (`--prune-extra`, el valor predeterminado). `--warn` informa sin fallar. `--catalog=cli` ejecuta la misma comparación sobre `bin/cli/locales` (`npm run i18n:check-keys:cli`); Ambos pasos viven en el trabajo `i18n-ui-coverage`. La verificación absoluta es solo en modo de lanzamiento: una característica PR ve `SKIP reason=pr-mode` y la corrección se ejecuta en la actualización de la versión o en una ola de traducción, nunca en una característica PR; en un PR que cambia los catálogos locales, cada uno de ellos se juzga según la base de combinación (consulte "Dos modos" en el trabajo `i18n-ui-coverage`).

#### Puerta `check-new-key-coverage` — con llave nueva i18n

Hermano de `check-ui-value-drift`. Ese capta un valor en inglés que era** reescrito** mientras sus traducciones quedaron atrás; este atrapa una clave en ingles que estaba** agregado** mientras que algunos locales nunca lo recibieron.

`check-ui-keys-coverage` no puede ver esta clase: aplica un porcentaje mínimo por ubicación, y once claves ausentes de 13.000 ~ dejan la cobertura en 99,9%. Un porcentaje por idioma no puede expresar "esta función se envió sin traducir" — una función completa puede aterrizar en una nueva ubicación sin texto y nunca mover el número.

El incidente que codifica: la Fase 3 del Orchestration Canvas tradujo sus once claves en las 42 configuraciones regionales que existían en ese momento. Horas más tarde, el lote en idioma de la UE (#13044) llevó el repositorio a 51 configuraciones regionales y los nueve recién llegados (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nunca los recibieron. `deepMergeFallback` sustituye el inglés por una clave ausente, por lo que el modo de falla fue UI sin traducir en lugar de UI — real en blanco y silencioso por construcción.

Como su hermano es** consciente de diferencias** , comparando el inglés en la base de fusión con el árbol de trabajo, por lo que las brechas preexistentes permanecen congeladas y la puerta no necesita migración para activarse.

**Un marcador `__MISSING__:<english>` no lo cumple (desde el 17/09/2026).** Solía ser el aplazamiento documentado — el tiempo de ejecución vuelve a corregir — en inglés hasta que ocho funciones PRs el 16 de septiembre de 2026 agregaron 61 claves y sellaron el marcador en las 65 configuraciones regionales en lugar de traducir: esta puerta aceptó todas, nada bloqueó el PRs y la puerta de bloqueo de relación de traducción real luego falló en el consejo de liberación para todos (pt-BR 3.2 % > 2.5 % + 0,5). Un marcador ahora se considera una traducción ausente. Modo de liberación solo desde el 13 de noviembre de 2026: una característica PR ve `SKIP reason=pr-mode`, y en la liberación PR (`BASE_REF=origin/main`), la puerta juzga cada clave agregada por el ciclo. Se corrige un rojo en la actualización de la versión o una onda de traducción con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, o todas las configuraciones regionales en paralelo con `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, se niega a iniciar sin el entorno `OMNIROUTE_TRANSLATION_*` ). Una clave que debe permanecer en inglés (un nombre product/engine/flag fijado) pertenece a `scripts/i18n/untranslatable-keys.json`, nunca detrás de un marcador. `vi` prohíbe los marcadores por completo (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — puerta-de-prueba-estacionado

Un archivo en la lista `exclude` de `vitest.config.ts` es una prueba que no se ejecuta y parece cobertura para quien lea el árbol. Sesenta y dos archivos acumulados detrás del comentario `// #8618 — pre-existing failure; remove this exclusion when fixed`. El problema #8618 se cerró el 11 de agosto de 2026, mientras que la lista que rastreaba creció de 45 entradas a 62, cada una de las cuales heredó un comentario que apuntaba a un problema muerto. Cuando finalmente se midió la lista archivo por archivo (#13204),** 51 de los 62 pasaron contra el árbol actual sin cambio de fuente** .

La puerta requiere que cada exclusión que se resuelva en un archivo real (a) nombre un problema de seguimiento y (b) aparezca en `config/quality/vitest-exclusions.json` con su estado medido, por lo que agregar una es una diferencia revisable en un archivo dedicado en lugar de una línea más en una matriz de 60 entradas. Deliberadamente no vuelve a ejecutar las pruebas excluidas — que cuestan ~ 10 minutos y pertenecen a un trabajo periódico; los registros de inventario cuándo se midió cada uno por última vez.

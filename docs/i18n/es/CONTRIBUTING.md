# Contributing to OmniRoute (Español)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Configuración de desarrollo

### Requisitos previos

- **Node.js** `>=22.22.2 <23` o `>=24.0.0 <27` (recomendado: 24 LTS)
- **npm** 10 +

> **Windows con el nodo 24:** utilice la versión actual del parche 24 LTS (al menos 24.20.0). Las versiones anteriores pueden cancelarse después de pruebas exitosas cuando `--test-force-exit` cierra el proceso. [La solución Windows libuv](https://github.com/nodejs/node/pull/61999) de Node soluciona este problema de ejecución; mantenga habilitadas las afirmaciones de prueba y las comprobaciones de salida del corredor.

- **git**

### Clonar e instalar

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Utilice una caja con su propio árbol de dependencias para la instalación. Para hacer coincidir la versión npm de CI, use el pin en [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` prepara el ejecutable Bun bloqueado, verifica los tiempos de ejecución nativos instalados, sincroniza `.env` e instala enlaces Husky. Prepare el ejecutable OpenCode antes de ejecutar el paquete de integración localmente.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variables de entorno

Ejecute `npm run env:sync` para crear `.env` a partir de la plantilla o agregue las entradas que faltan. Genera la máquina ID salt para un nuevo entorno y conserva los valores existentes. El servidor proporciona los secretos de las claves JWT y API en el primer inicio.

Variables claves para el desarrollo:

| Variable               | Predeterminado de desarrollo | Descripción                                                                                                                                                          |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                      | Puerto del servidor                                                                                                                                                  |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`     | Base URL para frontend                                                                                                                                               |
| `JWT_SECRET`           | (generado al inicio)         | secreto de firma de JWT                                                                                                                                              |
| `INITIAL_PASSWORD`     | _(desarmado)_                | Contraseña de primer arranque opcional; dejar sin configurar para el asistente de incorporación (token de arranque único en los registros fuera del bucle invertido) |
| `APP_LOG_LEVEL`        | `info`                       | Nivel de detalle del registro                                                                                                                                        |

### Configuración del panel

El panel proporciona alternancias UI para funciones que también se pueden configurar mediante variables de entorno:

| Configuración de ubicación | Palanca                         | Descripción                                           |
| -------------------------- | ------------------------------- | ----------------------------------------------------- |
| Configuración → Avanzada   | Modo de depuración              | Habilitar registros de solicitudes de depuración (UI) |
| Configuración → General    | Visibilidad de la barra lateral | secciones de la barra lateral Show/hide               |

Estas configuraciones se almacenan en la base de datos y persisten durante los reinicios, anulando los valores predeterminados de env var cuando se configuran.

### Ejecutando localmente

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

La compilación del colaborador realiza una validación de solo compilación: no ensambla la distribución independiente ni crea activos de empaquetado nativos opcionales. Utilice la versión de producción normal cuando necesite validar el paquete que se puede enviar.

### Crear diseño de salida

| Directorio | Contenido                                                              | Seguimiento |
| ---------- | ---------------------------------------------------------------------- | ----------- |
| `src/`     | Fuente de la aplicación (TypeScript / TSX)                             | Sí          |
| `.build/`  | Salida intermedia — `next build` (gitignored, `distDir = .build/next`) | No          |
| `dist/`    | Paquete enviable — ensamblado por `assembleStandalone` (gitignored)    | No          |

El proceso de construcción es de un solo paso:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` además limpia primero ambos directorios y escribe `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) como centinela de integridad de implementación.

`npm run build:contributor` usa el perfil de compilación solo de backend. Bloquea temporalmente los archivos UI del panel durante la compilación, mantiene los controladores de ruta API y restaura los archivos originales después de la compilación. Utilice `npm run build` para cambios que afecten al panel UI o para la validación completa de la versión; El perfil de colaborador no reemplaza la versión de lanzamiento.

> **Nota de implementación VPS :** el directorio de imágenes remotas `/usr/lib/node_modules/omniroute/app/` no se modifica. Las habilidades de implementación sincronizan el contenido de `dist/` en él. Solo se movió la ruta de salida de la compilación en el repositorio (`app/` → `dist/`).

URLs predeterminado:

- **Panel** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Flujo de trabajo de Git

> ⚠️ **NUNCA hagas commits directamente en `main`.** Usa siempre ramas de funcionalidades.
>
> **Base del PR:** selecciona como destino la rama `release/vX.Y.Z` activa (no `main`). Consulta
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) para conocer el
> modelo de una rama por versión y etiquetado al publicar.

```bash
# Crea una rama desde el extremo de la versión activa (ejemplo: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... realiza los cambios ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Abre una solicitud de incorporación de cambios con base = release/v3.8.49
```

### Nomenclatura de ramas

| Prefijo     | Propósito                         |
| ----------- | --------------------------------- |
| `feat/`     | Nuevas funcionalidades            |
| `fix/`      | Correcciones de errores           |
| `refactor/` | Reestructuración del código       |
| `docs/`     | Cambios en la documentación       |
| `test/`     | Adiciones/correcciones de pruebas |
| `chore/`    | Herramientas, CI, dependencias    |

### Mensajes de commit

Sigue [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Ámbitos (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Ejecución de pruebas

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Notas de cobertura:

- `npm run test:coverage` borra `coverage/` antes de ejecutar `c8`. Mide la cobertura de origen para el conjunto de pruebas unitarias principal, excluye `tests/**` e incluye `open-sse/**`.
- Sus banderas `--check-coverage` imponen el 60% de statements/lines/functions/branches. Ese es el piso absoluto de la Regla estricta 9 en [`AGENTS.md`](../../../AGENTS.md), no la barra que decide una solicitud de extracción.
- La barra de bloqueo es el trinquete de cobertura: las métricas `coverage.*` en [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), juzgadas por el CI** Cobertura** controlar. Lea los valores actuales de ese archivo, no de un documento: la versión los ajusta con `npm run quality:ratchet -- --update`. Un recorrido que supere el piso del 60 % aún puede fallar el trinquete.
- En una máquina de desarrollo típica, es posible que el `npm run test:coverage` monolítico no finalice. Toda la suite escribe decenas de gigabytes de cobertura V8 sin procesar, y `c8` la pliega toda al final de la ejecución. CI no lo ejecuta de esa manera. Cada fragmento de unidad incluye su propia cobertura y el trabajo Cobertura combina los resultados del fragmento en un informe ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), secciones "Cobertura de unidad: fusionada por fragmento" y "El trinquete de cobertura se ejecuta en `test-coverage`").
- Para leer el resultado que decide una solicitud de extracción, abra su** Cobertura** controlar. El resumen del trabajo contiene el informe de cobertura y el resultado del trinquete, y el artefacto `coverage-report` contiene `coverage-summary.json` y `coverage-report.md`. El trabajo se ejecuta solo cuando cada fragmento de unidad se ejecutó y aprobó. En un borrador de solicitud de extracción, en una solicitud de extracción, el CI clasifica como sin cambios de código, o después de un fragmento rojo,** Cobertura** se muestra como omitido, sin resumen ni artefacto. En una solicitud de extracción que no es un borrador y que cambia el código y se abrió desde una rama de este repositorio, el** Comentario de cobertura PR** job publica el informe como comentario. Cuando la cobertura no se ejecutó, ese comentario dice que el artefacto de cobertura no estaba disponible.
- Si un PR cambia el código de producción en `src/`, `open-sse/`, `electron/` o `bin/`, debe agregar o actualizar pruebas automatizadas en el mismo PR
- `npm run coverage:report` imprime el informe detallado archivo por archivo de la última ejecución de cobertura
- `npm run test:coverage:legacy` conserva la métrica anterior para comparación histórica
- Consulte `docs/ops/COVERAGE_PLAN.md` para conocer la hoja de ruta de mejora de la cobertura por fases.

### Requisitos de solicitud de extracción

Antes de abrir un PR, utilice [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) para ejecutar el ciclo enfocado para lo que cambió. El conjunto completo de unidades (fragmentado en CI, consulte [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, el piso de cobertura y el trinquete (consulte "Notas de cobertura" más arriba) y la compilación de producción son responsabilidad de CI— Ejecutarlos localmente no agrega ninguna señal que las comprobaciones PR no le proporcionen ya, y en máquinas más pequeñas puede saturar el host (#8084):

- Ejecute los archivos de prueba que cubren su cambio: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Ejecutar `npm run lint`
- Incluir o actualizar pruebas automatizadas en el mismo PR cada vez que cambie el código de producción.
- En archivos `node:test`, coloque cada `await` de nivel superior (como `await import(...)`) antes del primer `test()` / `describe()`: bajo `--test-force-exit`, las pruebas registradas después nunca pueden ejecutarse silenciosamente (#18045; aplicado por `npm run check:test-tla-order`).
- Incluya los archivos de prueba modificados o agregados en la descripción PR cuando el código de producción cambió
- Verifique el resultado SonarQube en PR cuando los secretos del proyecto están configurados en CI

Estado actual de la prueba:** 122 archivos de prueba unitarios** cubierta:

- Traductores de proveedores y conversión de formatos.
- Limitación de velocidad, disyuntor y resiliencia
- Caché semántica, idempotencia, seguimiento del progreso.
- Operaciones y esquema de base de datos (21 módulos DB )
- flujos OAuth y autenticación
- Validación del punto final API (Zod v4)
- Herramientas del servidor MCP y aplicación del alcance.
- Sistemas de Memoria y Habilidades

---

## Estilo del código

- **ESLint** — Ejecuta `npm run lint` antes de confirmar cambios
- **Prettier** — Formateado automáticamente mediante `lint-staged` al confirmar cambios (2 espacios, punto y coma, comillas dobles, ancho de 100 caracteres, comas finales es5)
- **TypeScript** — Todo el código de `src/` usa `.ts`/`.tsx`; `open-sse/` usa `.ts`/`.js`; documenta con TSDoc (`@param`, `@returns`, `@throws`)
- **Sin `eval()`** — ESLint aplica `no-eval`, `no-implied-eval`, `no-new-func`
- **Validación con Zod** — Usa esquemas de Zod v4 para validar todas las entradas de la API
- **Nomenclatura**: archivos = camelCase/kebab-case, componentes = PascalCase, constantes = UPPER_SNAKE

### Gestión de errores / bloques catch vacíos

Nunca dejes un `catch` sin explicación. Clasifícalo en una de estas dos categorías (esto hace
operativa la regla estricta «nunca ignorar silenciosamente errores en flujos SSE»):

- **Intencional (nuestra propia limpieza/telemetría de mejor esfuerzo)** — un fallo aquí es esperado e
  inofensivo; añade un comentario de una línea que explique el motivo, sin registros (registrar cada solicitud es el
  ruido que esta convención evita).

  ```ts
  } catch {} // es normal cerrar un controlador ya cerrado después de que el cliente se desconecte
  ```

- **Debe registrarse (código externo/proporcionado por quien realiza la llamada, o si ignorarlo cambia el flujo de control)** — conserva
  el catch (nunca permitas que interrumpa el flujo), pero emite un `console.debug`/`warn` contextual para que el
  fallo pueda detectarse.

  ```ts
  } catch (e) {
    console.debug("[STREAM] error en el callback onFailure:", e);
  }
  ```

Consulta `open-sse/utils/stream.ts` y `open-sse/utils/streamHandler.ts` para ver ejemplos aplicados.

---

## Estructura del proyecto

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Añadir un nuevo proveedor

### Paso 1: Registrar las constantes del proveedor

Añádelas a `src/shared/constants/providers.ts`; se validan con Zod al cargar el módulo.

### Paso 2: Añadir un ejecutor (si se necesita lógica personalizada)

Crea un ejecutor en `open-sse/executors/your-provider.ts` que extienda el ejecutor base.

### Paso 3: Añadir un traductor (si el formato no es OpenAI)

Crea traductores de solicitudes/respuestas en `open-sse/translator/`.

### Paso 4: Añadir la configuración de OAuth (si se basa en OAuth)

Añade las credenciales de OAuth en `src/lib/oauth/constants/oauth.ts` y el servicio en `src/lib/oauth/services/`.

Si el proveedor de origen distribuye un `client_id`/secreto de OAuth público o una clave de API web de Firebase dentro de su CLI pública o paquete para navegador, **no** lo insertes como un literal de cadena. Usa `resolvePublicCred()` de `open-sse/utils/publicCreds.ts` y añade una entrada de bytes enmascarados a `EMBEDDED_DEFAULTS`. El flujo de trabajo completo y obligatorio está documentado en [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Dentro de los controladores/ejecutores, los mensajes de error que lleguen al cliente deben pasar por `buildErrorBody()` / `sanitizeErrorMessage()` de `open-sse/utils/error.ts`; nunca incluyas `err.stack` ni `err.message` sin procesar en el cuerpo de una respuesta. Consulta [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Paso 5: Registrar los modelos

Añade las definiciones de los modelos en `open-sse/config/providerRegistry.ts`.

### Paso 6: Añadir pruebas

Escribe pruebas unitarias en `tests/unit/` que cubran, como mínimo:

- Registro del proveedor
- Traducción de solicitudes/respuestas
- Gestión de errores

---

## Repara un plan gratuito en 10 minutos

1. Abra la página oficial del proveedor. Copie la oración o el campo JSON que muestra el cambio.
2. Encuentra la fila en `open-sse/config/freeModelCatalog.data.ts`. Actualice `monthlyTokens`, `freeType` o IDs según sea necesario. Actualice el comentario `// evidence:` con URL, fecha y cita. Establezca `FREE_CATALOG_CURATED_AT` en la fecha en que verificó la fuente.
3. Para una fila que aún otorga acceso gratuito, ejecute el asistente con el proveedor y modelo actualizados IDs y la fuente oficial URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Agregue JSON a la matriz `evidence` en `config/quality/free-catalog-evidence.json`, reemplazando cualquier entrada para esa fila. Complete cada `TODO` con el extracto fuente si se solicita, un resumen, las limitaciones y su nombre o identificador GitHub. Elimine la clave anterior de la fila de `debt` si está presente. Elimine los registros obsoletos del modelo IDs que se eliminaron, cambiaron de nombre o marcaron como `discontinued`.

4. En el mismo PR, actualice la sonda del proveedor en `scripts/quality/catalog-drift/manifest.json`. Actualice la frase esperada o aserción JSON, `excerpt.sha256_16` y `backs` según corresponda. Agregue una sonda si el proveedor no tiene ninguna. Utilice un GET público para una página o API en el propio dominio del proveedor. Si la fuente de hoy contradice el catálogo y la solución tiene que esperar, no cambie `backs` para ocultarla. Dígalo en el número y en la descripción PR. Si la sonda aún detecta el mismo cambio después de cerrar un problema como completado, el detector comenta que la sonda aún ve la línea de base anterior.
5. Ejecute ambas comprobaciones.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Abra PR y agregue `Closes #<issue>` a su descripción.

[Informar un cambio a un plan gratuito](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Cuando la redacción de problemas está habilitada, el detector diario abre problemas `catalog-drift` que cualquiera puede detectar.

---

## Lista de verificación de solicitud de extracción

- [ ] Pasan las pruebas (`npm test`)
- [ ] Pases de pelusa (`npm run lint`)
- [ ] La construcción tiene éxito (`npm run build`)
- [ ] Se agregaron tipos de TypeScript para nuevas funciones e interfaces públicas.
- [ ] Sin secretos codificados ni valores alternativos
- [ ] Credenciales públicas ascendentes integradas a través de `resolvePublicCred()` (consulte [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nunca como literales
- [ ] Las respuestas de error se enrutan a través de `buildErrorBody()` / `sanitizeErrorMessage()` — sin rastros de pila sin procesar en los cuerpos de las respuestas (consulte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Los comandos de Shell (`exec` / `spawn`) pasan valores de tiempo de ejecución a través de `env`, no a través de interpolación de cadenas.
- [ ] Todas las entradas validadas con esquemas Zod
- [ ] Registro de cambios** fragmento** agregado en `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` para cambios de cara al usuario (ver [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** no** editar `CHANGELOG.md` directamente; Los fragmentos se agregan en el momento del lanzamiento y nunca entran en conflicto entre PRs
- [ ] Documentación actualizada (si aplica)
- [ ] No se abrieron nuevas alertas CodeQL /Escaneo secreto, o cada una se descartó con una justificación técnica que haga referencia al documento `docs/security/` relevante.
- [ ] Rutas que generan procesos secundarios (`/api/mcp/`, `/api/cli-tools/runtime/`) clasificados como `isLocalOnlyPath()` en `src/server/authz/routeGuard.ts` — consulte [la regla estricta #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] No hay avances AI/bot `Co-authored-by` en los mensajes de confirmación (Regla estricta #16). A los colaboradores humanos de — cuyo trabajo se reutiliza se les acreditan avances `Co-authored-by: Name <email>` estándar.

---

## Publicación de versiones

Las versiones se gestionan mediante el flujo de trabajo `/generate-release`. Cuando se crea una nueva versión en GitHub, el paquete se **publica automáticamente en npm** mediante GitHub Actions.

Para despliegues en VPS, usa `npm run build:release` (no `npm run build`): realiza una recompilación limpia, ensambla el paquete en `dist/` y escribe el marcador `dist/BUILD_SHA`.
Después, usa las habilidades `/deploy-vps-*-cc`, que sincronizan `dist/` mediante rsync con el directorio remoto `app/`.

---

## Obtener ayuda

- **Arquitectura** : Ver [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Referencia API** : Ver [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Documentos de seguridad** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Documentos de operaciones** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Asuntos** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

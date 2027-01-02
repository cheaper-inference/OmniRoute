# CLI Integrations (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Para conocer el manifiesto ejecutable compartido, los entornos secundarios restringidos y la configuración persistente Gemini, consulte [contratos de lanzamiento CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute incluye una familia de comandos `setup-*` que configuran un CLI de codificación (Codex, Claude Code, OpenCode, Cline,…) para usar OmniRoute como su — backend para que la herramienta se comunique con** uno** rutas endpoint y OmniRoute al proveedor correcto con respaldo automático. Los comandos de configuración utilizan su contexto OmniRoute local o remoto activo y configuran la herramienta en** su** máquina. Las recetas basadas en catálogos obtienen modelos del servidor; Las recetas de modelo único aceptan `--model` o solicitan un modelo ID. Una variable de entorno hace referencia a la clave API siempre que la herramienta la admita. A continuación se detallan los comandos que persisten en un archivo de entorno local de herramienta.

El catálogo y los comandos de automatización cubren diferentes conjuntos de herramientas:

| Superficie                     | Contar | lo que significa                                                                              |
| ------------------------------ | ------ | --------------------------------------------------------------------------------------------- |
| Catálogo de herramientas       | 39     | Agentes y herramientas de codificación documentados, incluidas integraciones manuales y IDE   |
| `omniroute run <target>`       | 8      | Inicie adaptadores que proporcionen el punto final, las credenciales y el modelo del destino. |
| `omniroute configure <target>` | 12     | Recetas de configuración interactivas respaldadas por comandos `setup-*`                      |
| comandos `setup-*`             | 16     | Comandos de configuración registrados, incluida la configuración del editor guided/manual     |

Los recuentos reflejan el [manifiesto de la herramienta](../../config/cli-tools-manifest.json) y [el registro de comandos](../../bin/cli/commands/registry.mjs) el 17 de noviembre de 2026. Una entrada de catálogo no implica un adaptador de lanzamiento. Consulte el [catálogo de herramientas CLI](../reference/CLI-TOOLS.md) para ver el inventario completo.

También hay un lanzador genérico — `omniroute run <target>` — que genera `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` o `omp` con el entorno correcto inyectado, sin escribir ninguna configuración. Los objetivos y sus alias provienen del manifiesto canónico `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`) y `omniroute completion` ofrece las mismas palabras objetivo derivadas del manifiesto. `omniroute launch <tool>` inicia una herramienta de codificación compatible con un token de sesión por inicio y una lista de modelos creada a partir de los proveedores que conectó, e inicia automáticamente una puerta de enlace local cuando no se ejecuta ninguna (consulte [LAUNCH.md](./LAUNCH.md) ). Los lanzadores heredados por herramienta — `omniroute launch` sin nombre de herramienta (Claude Code) y `omniroute launch-codex` (Codex) — siguen estando disponibles.

La incorporación de proveedores está disponible desde el mismo contexto local/remote. Los siguientes comandos de API primero mantienen la autenticación de administración separada de las credenciales del proveedor y nunca imprimen una credencial en la salida estructurada:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Para scripts, prefiera `--credential-stdin` o `--credential-env`; `--credential` se conserva para uso local controlado. `providers remove` requiere `--yes` en una terminal no interactiva, y los cinco comandos respetan el contexto activo o las opciones globales `--base-url`/`--api-key`.

Los selectores de proveedores rechazan prefijos ID, nombres o nombres de proveedores ambiguos; Utilice una conexión ID completa cuando coincidan varias conexiones. Los comandos de creación y edición leen la conexión guardada y la eliminación verifica que ya no sea legible. Una importación omite un par provider/name existente. Las entradas importadas no pueden anular el punto final de administración, el contexto o las credenciales de administración proporcionadas al CLI.

Para conocer la configuración básica escrita a mano por única vez de las dos integraciones más completas, consulte los análisis detallados por herramienta:

- [configuración Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [configuración Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Modo remoto](./REMOTE-MODE.md) — conduce un OmniRoute remoto (VPS / Tailnet) desde su computadora portátil
- [VS Código Copilot Chat](./VSCODE-COPILOT.md) — la extensión OmniCopilot ; También puede ejecutar estos comandos `setup-*` desde dentro del editor.

---

## mesa maestra

Cada comando honra el** contexto activo** (configurado con `omniroute connect`, consulte [Modo remoto](./REMOTE-MODE.md) ) o indicadores `--remote <url> --api-key <key>` explícitos. "Local versus remoto" a continuación significa: sin indicadores, apunta `http://localhost:20128`; con `--remote` (o un contexto remoto activo) configura ese servidor como backend y escribe la configuración localmente. Las recetas basadas en catálogos también obtienen modelos de ese servidor.

| Dominio                    | Herramienta                                   | lo que escribe                                                                                                                                                                      | Banderas clave                                                                                                                             | Local versus remoto |
| -------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                              | `~/.codex/<name>.config.toml` — un perfil por modelo de texto compatible (`codex --profile <name>`)                                                                                 | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Ambos               |
| `omniroute setup-claude`   | Claude Code                                   | `~/.claude/profiles/<name>/settings.json` — un perfil por modelo coincidente (`CLAUDE_CONFIG_DIR`)                                                                                  | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Ambos               |
| `omniroute setup-opencode` | OpenCode (compatible con openai)              | Proveedor `~/.config/opencode/opencode.json` — `omniroute` con cada modelo de catálogo (`opencode -m omniroute/<model>`)                                                            | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Ambos               |
| `omniroute setup-cline`    | Cline                                         | `~/.cline/data/{globalState,secrets}.json` (modo CLI ) + imprime la configuración de extensión del código VS                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Ambos               |
| `omniroute setup-kilo`     | Código kilo                                   | `~/.local/share/kilo/auth.json` (CLI) + fusiona `kilocode.*` en VS Código `settings.json` si está presente                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Ambos               |
| `omniroute setup-continue` | Continuar / `cn` CLI                          | Modelos `~/.continue/config.yaml` — `provider: openai`, clave vía `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos               |
| `omniroute setup-cursor`   | Cursor                                        | Nada — imprime los pasos en la aplicación (Cursor config es opaco SQLite)                                                                                                           | `--remote` `--api-key` `--only` `--port`                                                                                                   | Ambos               |
| `omniroute setup-roo`      | Código Roo                                    | `~/.omniroute/roo-settings.json` (importar documento) + establece `roo-cline.autoImportSettingsPath` si existe un código VS `settings.json`                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Ambos               |
| `omniroute setup-crush`    | Crush                                         | proveedor `~/.config/crush/crush.json` — `openai-compat`, clave a través de `$OMNIROUTE_API_KEY`                                                                                    | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos               |
| `omniroute setup-zed`      | Zed                                           | Proveedor `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modelos con capacidad para herramientas ≤ 25), clave a través de `$OMNIROUTE_API_KEY`                      | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Ambos               |
| `omniroute setup-goose`    | Ganso                                         | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprime la receta env                                                                                | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos               |
| `omniroute setup-aider`    | ayudante                                      | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + imprime la receta env                                                                                              | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos               |
| `omniroute setup-qwen`     | Código Qwen                                   | `~/.qwen/settings.json` — V4 `modelProviders.openai` matriz + `OMNIROUTE_API_KEY` en `~/.qwen/.env`                                                                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Ambos               |
| `omniroute setup-gemini`   | Gemini CLI ( API Gemini nativo)               | selección y modelo de autenticación `~/.gemini/settings.json` — ; Clave `~/.gemini/.env` —, raíz del servidor y entorno Gemini                                                      | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Ambos               |
| `omniroute setup-5dive`    | 5dive (flota de agentes)                      | Nada bajo `$HOME` — escribe una 5dive** perfil de autenticación** (`/var/lib/5dive/auth-profiles/<name>/`) vía `5dive agent auth set`; solo raíz, se ejecuta en el host de la flota | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Ambos               |
| `omniroute setup-whycodes` | WhyCodes                                      | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); la ruta es `$WHYCODES_HOME/config.toml` o `~/.whycodes/config.toml`                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos               |
| `omniroute setup-omp`      | Oh mi pi (`omp`)                              | `~/.omp/agent/models.yml` (`providers.omniroute`, clave a través de env-var NAME) + opcional `modelRoles` fusionarse en `~/.omp/agent/config.yml`                                   | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Ambos               |
| `omniroute run <target>`   | Lanzamiento en tiempo de ejecución (genérico) | Nada — genera `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` con el entorno y los argumentos correctos; Qwen y Gemini utilizan una casa aislada temporal    | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Ambos               |
| `omniroute launch`         | Claude Code                                   | Nada — genera `claude` con `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` inyectado                                                                                                    | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Ambos               |
| `omniroute launch <tool>`  | Cualquier herramienta ejecutable              | Nada en su propia configuración: configuración por inicio en un directorio temporal privado, un token de sesión                                                                     | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Ambos               |
| `omniroute launch-codex`   | OpenAI Codex CLI                              | Nada — genera `codex` con el proveedor `omniroute` inyectado a través de banderas `-c`                                                                                              | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Ambos               |

Notas sobre banderas (verificadas en la fuente del comando):

- `--remote <url>` — usa un OmniRoute remoto (anula `--port` y el contexto activo). `--api-key <key>` proporciona la credencial para ese servidor (el valor predeterminado es `OMNIROUTE_API_KEY` env var o el token del contexto activo).
- `--only <patterns>` — subcadenas separadas por comas; mantenga solo el modelo IDs que coincida (por ejemplo, `--only glm,kimi`). Disponible en `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprime exactamente lo que se escribiría sin tocar el sistema de archivos. Disponible en todos los comandos `setup-*`** excepto** `setup-cursor` (que nunca escribe un archivo).
- `--model <id>` — requerido (o seleccionado interactivamente) para las herramientas que no tienen descubrimiento automático de modelo: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Esas herramientas también aceptan `--yes` para ejecuciones no interactivas (que luego requieren `--model`). `setup-opencode` toma `--model` para establecer el modelo de nivel superior predeterminado. `setup-omp` tiene descubrimiento automático de modelos, por lo que no se requiere ninguna bandera: `--model` fija el rol `default` y `--role <name>=<id[:thinking]>` (repetible o `--roles-all`) fusiona pines por rol en `modelRoles`; Los valores `@alias` se citan en el YAML escrito.
- `--model <id>` en `omniroute run` sigue el cableado por objetivo del manifiesto (`bin/cli/cli-manifest.mjs`):** ayudante** recibe `--model openai/<id>` y** código abierto** y** omp** recibir `--model omniroute/<id>` (el prefijo se agrega sólo cuando el id no lo lleva ya);** qwen** y** Géminis** recibir el documento de identidad textualmente;** claudio** lo obtiene a través de `ANTHROPIC_MODEL`,** ganso** vía `GOOSE_MODEL`,** códigos de porqué** vía `-P omniroute -m <id>`, y** códice** vía `-c model_providers.omniroute.*` args.**Qwen es el único objetivo de ejecución que requiere `--model`** — `omniroute run qwen` sin él sale de `2` con un error explícito.
- `--port <port>` — puerto OmniRoute local ( `20128` predeterminado, ignorado cuando se configura `--remote` ). Presente en todos `setup-*` y en ambos lanzadores.
- códigos de salida `omniroute run` : el propio código de salida del CLI secundario se propaga palabra por palabra; `2` = argumentos no válidos (objetivo no admitido, falta `--model` requerido, protección del contenedor); `127` = el binario de destino no está en `PATH`; `130`/`143`/`129` cuando el lanzamiento finaliza con `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = otro error al iniciar el tiempo de ejecución.
- Los dos lanzadores (`launch`, `launch-codex`) aceptan `--profile <name>` para seleccionar un perfil escrito por `setup-claude` / `setup-codex`, además de argumentos de paso para el binario `claude` / `codex` subyacente.

El selector interactivo también lo comparten las recetas de configuración:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` actualmente delega en las recetas probadas para `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` y `omp`. Las entradas de catálogo solo IDE, MITM y solo guía siguen siendo flujos `setup-*` /manual explícitos y no se presentan como destinos iniciables.

> `setup-opencode` es el** ligero compatible con openai** integración OpenCode. También hay una integración de complementos más rica — `omniroute setup opencode` — que instala `@omniroute/opencode-plugin`. Son comandos diferentes; la tabla anterior documenta `setup-opencode`.
>
> El complemento viene en dos paquetes, uno por OpenCode major, porque los dos cargadores esperan puntos de entrada diferentes: `@omniroute/opencode-plugin` para OpenCode v1 y `@omniroute/opencode-plugin-v2` para OpenCode v2. El paquete v2 es nuevo (`0.1.0`) y sigue un contrato de host que aún se está moviendo, por lo que lee la forma OpenCode seeds en el borrador del catálogo en lugar de asumir una. Instálelo agregando una entrada `plugins` a `opencode.json`; `omniroute setup opencode` todavía instala el paquete v1. Las opciones y el orden de búsqueda de credenciales se encuentran en el paquete README.

---

## OpenCode 2.x: configuración de compatibilidad de modelos

OpenCode 2.x (comprobado en 2.4.5) lee un bloque `compatibility` opcional en cada modelo. Le informa a OpenCode sobre las peculiaridades del API detrás de ese modelo. `setup-opencode` no escribe ninguno. El bloque existe sólo en el mapa 2.x `providers`. La entrada `provider` que escribe `setup-opencode` no tiene ningún campo `compatibility` en sus modelos, así que agregue un segundo proveedor con una nueva identificación, como `omniroute-compat`.

| Configuración                         | Configúrelo para                                                                              | ¿Qué hace OmniRoute con él?                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modelos de pensamiento que necesitan que se les devuelva su razonamiento, como DeepSeek, Kimi | OpenCode envía el campo de razonamiento en cada mensaje anterior del asistente. Esto también activa `requireReasoning`, que OpenCode ya activa para los identificadores de modelo DeepSeek. OmniRoute mantiene `reasoning_content` en turnos de llamadas de herramientas anteriores para los proveedores que lo necesitan.                                                                         |
| `supportsPromptCacheKey: true`        | Modelos cuyo upstream acepta `prompt_cache_key`                                               | OpenCode luego envía un `prompt_cache_key` estable. OmniRoute mantiene una clave que el cliente envió en lugar de crear la suya propia, la usa como clave de afinidad cuando un combo ordena objetivos para aciertos de caché y la mantiene en el cuerpo en formato OpenAI. Suelta la clave de NVIDIA NIM. Déjelo sin configurar cuando el flujo ascendente rechace campos de cuerpo desconocidos. |

`cacheFormat` no tiene ningún efecto para los modelos Claude servidos por OmniRoute en el modo predeterminado. OmniRoute coloca sus propios puntos de interrupción de caché en las solicitudes de Claude y descarta los marcadores `cache_control` que agrega OpenCode, porque en los objetivos de formato Claude mantiene los marcadores del cliente solo para Claude Code (y para marcadores explícitos en los objetivos DigitalOcean ). Los objetivos que aceptan marcadores en formato OpenAI, como los modelos Bedrock y OpenRouter `anthropic/*`, conservan los marcadores de cada cliente.

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

Utilice los identificadores de modelo de `/v1/models`. Seleccione uno con `opencode -m omniroute-compat/<model id>`. Consulte [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) para saber cómo OmniRoute restaura el razonamiento que un cliente descarta.

---

## OpenCode 2.x: modelos Gemini y el proveedor `google`

OmniRoute sirve para que Gemini genere API bajo `/v1beta/models/<model>:generateContent` y `:streamGenerateContent`. No tiene ruta `/v1beta/interactions` : una solicitud allí responde `404` con el código `unknown_route`.

En OpenCode 2.x, el proveedor `google` puede usar cualquiera de estos dos APIs. OpenCode elige uno de su catálogo de modelos y un `baseURL` que usted configura no cambia esa elección. Para un modelo que el catálogo marca para Interacciones API, un proveedor `google` con `settings.baseURL` configurado en OmniRoute llama a la ruta que falta y falla con `404`.

Para utilizar dicho modelo, no configure el `baseURL` del proveedor `google`. En su lugar, agregue un proveedor compatible con OpenAI, con la misma forma que `omniroute-compat` en la sección anterior: paquete `@opencode/ai/providers/openai-compatible` y `baseURL` `http://localhost:20128/v1`. Utilice una identificación de modelo de `/v1/models` y selecciónela con `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` ya escribe un proveedor compatible con OpenAI, por lo que no tiene este problema.

---

## Uso local

Con OmniRoute ejecutándose en `localhost:20128`, simplemente ejecute el comando de configuración de su herramienta. El catálogo se obtiene del servidor local.

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

Inicie sin escribir ninguna configuración (solo env-injection):

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Uso remoto

Apunte cualquier comando de configuración a un OmniRoute remoto con `--remote` + `--api-key`. El catálogo se recupera del control remoto; la configuración está escrita en su máquina local.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

En lugar de pasar `--remote`/`--api-key` cada vez, inicie sesión una vez y deje que el** contexto activo** suministrarlos automáticamente:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Consulte [Modo remoto](./REMOTE-MODE.md) para conocer contextos, alcances y administración de tokens.

---

## 5 flotas de agentes de buceo

[5dive](https://5dive.ai) ejecuta una flota de agentes de codificación de larga duración, cada uno de los cuales es una unidad systemd bajo su propio usuario de Unix. No es una codificación CLI en sí, por lo que no hay nada para que `omniroute run` lance — `5dive` es un** solo configurar** objetivo.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Ambas formas escriben una 5dive.** perfil de autenticación** , y cada asiento `claude` vinculado a ese perfil habla con OmniRoute. Tres cosas son específicas de este objetivo:

- **Se ejecuta en el host de la flota, como root.** Los verbos de 5dive actúan sobre unidades systemd locales y un directorio estatal de propiedad raíz; no hay modo remoto. La receta se vuelve a ejecutar a través de `sudo` cuando aún no es root (`--no-sudo` lo desactiva e imprime el comando en su lugar).
- **El punto final debe ser `https://` a menos que sea un bucle invertido.** La clave API del agente utiliza ese URL en cada solicitud, y 5dive rechaza un punto final fuera de caja de texto sin formato. Una dirección LAN privada no es una excepción.
- **El pin del modelo propio de cada asiento supera al perfil.** El perfil lleva `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, pero un asiento todavía fijado a una identificación de modelo original falla en su primer turno con _"Hay un problema con el modelo seleccionado"_. Pase `--agent <name>` (repetible) para fijar también los asientos; la receta imprime el comando cuando usted no lo hace.

La llave API se entrega a 5dive el** entrada estándar** (`--api-key=-`), por lo que nunca aparece en la salida `ps`.

Apuntando el perfil a un OmniRoute** combinación** en lugar de un solo modelo, es lo que logra la conmutación por error del proveedor de la flota: cuando el punto final principal falló a mitad de la ejecución registrada en [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), el agente finalizó los pasos restantes en el respaldo y nunca reveló la interrupción.

---

## Qoder CLI como proveedor personalizado (a mano)

Qoder CLI (`qodercli`) puede enviar sus solicitudes a un punto final compatible con OpenAI que usted declare como proveedor personalizado. No hay ningún comando `setup-*` ni una tarjeta de panel para ello, por lo que usted mismo edita el archivo de configuración. Esta sección trata sobre Qoder CLI como cliente de OmniRoute. El proveedor Qoder al que llama OmniRoute se describe en la [Guía de proveedores](../getting-started/PROVIDERS-GUIDE.md).

Agregue el proveedor a `~/.qoder/settings.json` y conserve las claves que ya están allí:

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

Luego exporte la clave y elija el modelo con `-m <provider id>/<model id>`. Agregue `-p` para una ejecución única:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Utilice la forma OpenAI con `/v1`, como se indica arriba. Qoder agrega `/chat/completions` a la ruta de `baseUrl`. El valor debe ser un HTTP(S) URL sin credenciales, consulta o fragmento.
- **Llave.** Se requiere `apiKey` y el cliente recomienda una referencia de entorno como `$OMNIROUTE_API_KEY` para que la clave permanezca fuera del archivo. Envíelo como token al portador (`authType: "bearer"`, el valor predeterminado).
- **Identificación del proveedor y clave de modelo.** La identificación (`omniroute` arriba) comienza con una letra o un dígito y solo contiene letras, dígitos, puntos, guiones bajos y guiones. `qoder` y `qwen-subscription` están reservados. Qoder divide el valor `-m` en el primer `/`: la parte izquierda elige el proveedor y la parte derecha es la identificación del modelo, por lo que `-m omniroute/glm/glm-5.2` selecciona el modelo `glm/glm-5.2`.
- **Ventana de contexto.** Un modelo sin una entrada `models` obtiene los valores predeterminados conservadores del cliente. Enumere cada modelo que utiliza y configure `contextWindow` en su `context_length` desde `GET /v1/models`.
- **Requisito de cuenta.** Qoder permite que se ejecute un modelo de proveedor personalizado solo para una cuenta que haya iniciado sesión y que tenga el interruptor de función `allow_byok` en el nivel 2 o superior. Otras cuentas y cuentas de servicio se rechazan antes de que cualquier solicitud llegue a OmniRoute. Los proveedores personalizados también están desactivados en las ejecuciones `--bare`. Esto se lee de la fuente del cliente y no se prueba con una cuenta real.

---

## Convenciones básicas URL (qué herramientas quieren `/v1`)

OmniRoute expone la superficie OpenAI en `/v1`, la superficie Anthropic en la raíz y una superficie Gemini nativa en `/v1beta`. Cada integración está conectada a la forma que espera su herramienta (verificada en la fuente del comando):

| Integración                                                                | Base URL escrita | `/v1`?                                          |
| -------------------------------------------------------------------------- | ---------------- | ----------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | raíz             | No — Cline añade `/v1/chat/completions`         |
| `setup-goose` (`OPENAI_HOST`)                                              | raíz             | No — Goose agrega la ruta                       |
| `setup-aider` (`OPENAI_API_BASE`)                                          | raíz             | No — LiteLLM añade `/v1/chat/completions`       |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | con `/v1`        | Sí                                              |
| Crush, proveedor `anthropic` hecho a mano (`base_url`)                     | raíz             | No — Crush agrega `/v1/messages`                |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | con `/v1`        | Sí                                              |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | raíz             | No — Claude El código añade `/v1/messages`      |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | con `/v1`        | Sí                                              |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | con `/v1`        | Sí                                              |
| `setup-omp` (`providers.omniroute.baseUrl` en `~/.omp/agent/models.yml`)   | con `/v1`        | Sí                                              |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | raíz             | No — el SDK añade `/v1beta/models/…`            |
| `setup-5dive` (`ANTHROPIC_BASE_URL` en el perfil de autenticación)         | raíz             | No — Claude El código añade `/v1/messages`      |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | con `/v1`        | Sí — WhyCodes publicaciones `/chat/completions` |

Nota de Crush: un proveedor de Crush de tipo `anthropic` (o `messages`) no elimina `/v1` de su `base_url`, por lo que un URL base que termina en `/v1` hace que Crush publique `/v1/v1/messages`. OmniRoute también sirve esa ruta duplicada (se reescribe como `/v1/messages`), pero la raíz URL es la forma limpia. El proveedor `openai-compat` que escribe `setup-crush` es de un tipo diferente y mantiene `/v1`.

---

## Formato de mensajes Anthropic para proveedores personalizados

Cline, jcode y OpenCode también pueden comunicarse con OmniRoute en el formato de mensajes Anthropic. Ningún comando `setup-*` escribe este formulario, por lo que lo configura manualmente. Dos reglas los cubren todos:

- **La base URL debe terminar en `/v1`.** Estos clientes agregan `/messages` al URL base y OmniRoute solo sirve `/v1/messages`. No tiene ruta `/messages` simple ni reescritura, por lo que `http://localhost:20128` sin `/v1` no funciona.
- **Envía la clave OmniRoute como `x-api-key`** junto con el encabezado `anthropic-version`. Los tres clientes envían ambos. También se acepta `Authorization: Bearer`.

| Cliente          | donde configurarlo                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` del proveedor `anthropic` (ver más abajo)                          |
| código j         | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, modo de clave API (un inicio de sesión OAuth lo ignora) |
| OpenCode 2.4.5   | `options.baseURL` de un proveedor que utiliza `@ai-sdk/anthropic` (ver más abajo)                       |

**Cline.** `cline auth` rechaza `--baseurl` para el proveedor `anthropic`, así que escriba el URL base en el archivo `settings/providers.json` en el directorio de datos Cline. Mantenga cualquier otro proveedor que ya esté en el archivo:

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

Para Cline la ruta compatible con OpenAI escrita por `setup-cline` sigue siendo la predeterminada. Utilice el formulario anterior sólo cuando desee el formato Mensajes.

**código j.** En modo de clave API, jcode publica en `$ANTHROPIC_BASE_URL/messages` con `x-api-key` y `anthropic-version`. Establezca la clave de la manera que jcode espera para una clave Anthropic API (la variable `ANTHROPIC_API_KEY` ) y coloque la clave OmniRoute allí. Si se establece `ANTHROPIC_AUTH_TOKEN`, jcode usa ese valor en su lugar y lo envía como `Authorization: Bearer`.

**OpenCode.** Agregue un segundo proveedor al lado del que escribe `setup-opencode`. Mantenga la referencia `{env:OMNIROUTE_API_KEY}` para que la clave permanezca fuera del archivo:

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode elimina un `/` final de la base URL y agrega `/messages`. No agrega `/v1`, así que escríbalo usted mismo. Seleccione el modelo con `opencode -m omniroute-anthropic/<model>`.

---

## Mantener los departamentos nativos actualizados: `--include=optional`

Cuando actualiza con `omniroute update` (después de confirmar, o con `--apply`), OmniRoute ejecuta la instalación con `--include=optional` integrado:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Esto es** no** una bandera que pasas a `omniroute update` — siempre la aplica el actualizador. Garantiza que `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, la pila LLMLingua SLM ) sobreviva a la actualización incluso si su configuración de npm tiene `omit=optional` configurado, lo que de otro modo eliminaría silenciosamente el controlador SQLite nativo y el enlace del llavero del sistema operativo. Para obtener una vista previa del comando exacto sin aplicarlo:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Otros indicadores `omniroute update` (verificados en la fuente): `--check` (salir 1 si está desactualizado), `--apply` (instalar sin preguntar), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (ver más abajo).

### Recuperarse de una actualización fallida: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (desactivado de forma predeterminada) instala exactamente la nueva versión y, si no se puede demostrar que esté en buen estado, devuelve la versión anterior y sus datos. El botón de actualización del panel hace lo mismo cuando el indicador de función `MANAGED_UPDATE_ROLLBACK_ENABLED` está activado (consulte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Con la opción o la bandera desactivada, `omniroute update` y el tablero se comportan exactamente como antes.

**Soportado:** un npm install global en Linux, que se ejecuta como el servicio administrado por CLI (`omniroute serve --daemon`, el archivo pid en `DATA_DIR/server/`).** No compatible** (la actualización mantiene el flujo de hoy, con un mensaje que dice el motivo): Docker, Electron, Windows, instalaciones desde la fuente, el supervisor de primer plano (`omniroute serve` sin `--daemon`) y servicios ejecutados por systemd o pm2. Se rechaza un host compatible antes de que algo cambie cuando se está ejecutando otra actualización administrada o cuando el disco no puede contener la instantánea.

Qué hace, en orden:

1. Pre-vuelo: verifica el corte anterior, la versión instalada, el entorno del servicio (directorio de datos, puerto, sin TLS) y el espacio libre en disco.
2. Inicia un coordinador independiente que se ejecuta desde una copia fuera del árbol de paquetes, porque `npm install -g` reemplaza ese árbol. Toma un bloqueo exclusivo y registra su estado en `DATA_DIR/managed-update/<operation id>/state.json`.
3. Detiene el servicio, luego copia `DATA_DIR` (sin `managed-update/`) y el paquete instalado en ese directorio de operación.
4. Ejecuta `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, inicia el servicio nuevamente y espera hasta 3 minutos hasta que esté listo.
5. Preparación significa un proceso que no es uno de los detenidos, la versión de destino en el disco y `/api/health/ping` responde 200 (verifica SQLite). Los 200 de un proceso antiguo nunca cuentan.
6. Si eso falla, detiene al candidato, mueve los datos del candidato y el árbol de paquetes fallidos a un lado (`candidate-data/` y `<package>.failed-<id>`; se conservan para el diagnóstico, nunca se eliminan), restaura la instantánea una vez, inicia la versión anterior y demuestra que está lista de la misma manera.

El resultado es uno de `updated`, `rolled-back` (salida 1, la versión anterior se está ejecutando nuevamente), `manual-recovery` (salida 1) o `unsupported`. Después de `manual-recovery` la instantánea se conserva y el comando imprime los pasos; en resumen: ejecute `omniroute stop`, mueva el contenido actual `DATA_DIR` a un lado (no los elimine), copie `DATA_DIR/managed-update/<operation id>/data-snapshot/` nuevamente, reinstale la versión anterior si es necesario (`npm install -g omniroute@<previous>`), luego `omniroute serve --daemon`. Hay una copia del paquete anterior al lado de la instantánea de datos (`previous-package/`). En caso de éxito y en una reversión limpia, se eliminan las copias instantáneas; el archivo de estado, los registros y los artefactos de falla guardados permanecen.

Límites que debe conocer: el servicio está inactivo mientras se intercambia el paquete y el candidato responde al tráfico real durante su ventana de preparación. Una sesión del panel experimenta una breve interrupción; la página mantiene la última fase conocida y lee el resultado final por identificación (`GET /api/system/version?operationId=<id>`, autenticación de administración) una vez que el servidor regresa.

---

## CLI de Google Gemini mediante `omniroute run gemini`

Contrato verificado con `@google/gemini-cli` 0.50.0: la CLI respeta
`GOOGLE_GEMINI_BASE_URL` y envía `POST /v1beta/models/<model>:generateContent`
(y `:streamGenerateContent?alt=sse`) a esa URL, exactamente la interfaz nativa
de Gemini de OmniRoute (`/v1beta`). `omniroute run gemini` lo configura automáticamente:

- `GOOGLE_GEMINI_BASE_URL` → la URL base activa de OmniRoute (raíz, sin `/v1`);
- `GEMINI_API_KEY` → la credencial de OmniRoute resuelta (opción/entorno/contexto);
- un **`GEMINI_CLI_HOME` temporal y aislado**, cuyo `.gemini/settings.json`
  selecciona la autenticación `gemini-api-key`, para que una sesión OAuth de Google almacenada (Code Assist)
  nunca reemplace el inicio dirigido a OmniRoute; se elimina después de salir;
- **higiene del entorno**: se eliminan del entorno del proceso hijo `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` y `GOOGLE_GENAI_USE_GCA` (que redirigirían
  la autenticación a Vertex/Code Assist), y se establece
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` como medida de respaldo adicional; los demás
  destinos de `run` reciben el mismo tratamiento para sus propias variables conflictivas;
- inyección de `--model <id>` desde `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

La protección de confianza del espacio de trabajo de Gemini sigue aplicándose en modo sin interfaz:
pasa tú mismo `--skip-trust` (o marca el directorio como confiable de forma interactiva); el lanzador
deliberadamente no la omite. Este lanzador es distinto del **registro ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), que continúa siendo la integración
del protocolo de agentes para `/dashboard/acp-agents`.

---

## Actualizar un Antigravity CLI instalado

En la máquina donde ejecuta Antigravity CLI, use:

```bash
omniroute runtime update-agy
agy --version
```

El comando encuentra `agy` en PATH de su terminal (`agy.exe` en Windows) y ejecuta [el actualizador nativo](https://antigravity.google/docs/cli/reference#command-line-subcommands) de Google. El actualizador selecciona la versión más reciente e informa el resultado en su terminal. Necesita acceso a la red Google y permiso de escritura para la instalación. Configure `HTTPS_PROXY` en su terminal antes de ejecutar el comando si su red requiere un proxy. Reinicie cualquier sesión Antigravity en ejecución después de que se haya completado una actualización.

---

## DeepSeek (`dsh`) a mano

`omniroute launch deepseek` configura DeepSeek Harness para una sesión sin tocar sus archivos (consulte [LAUNCH.md](./LAUNCH.md) ). Para utilizar una configuración persistente, apunte el arnés hacia OmniRoute usted mismo. No hay ningún comando `setup-*` ni una tarjeta de tablero para ello.

DeepSeek Harness habla con DeepSeek Messages API (el formato Anthropic Messages) y publica en `<base>/v1/messages`. OmniRoute sirve esa ruta.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Utilice la raíz OmniRoute sin `/v1`, como se indica arriba. El arnés añade `/v1/messages`. Reutiliza un segmento `/v1` final exacto, por lo que `http://127.0.0.1:20128/v1` da el mismo URL. Cualquier otro prefijo de ruta permanece delante de `/v1/messages`: `http://host/api` publica en `/api/v1/messages`. El valor debe ser un HTTP(S) URL sin credenciales, consulta o fragmento.
- **Donde se lee.** El arnés lee esa variable del entorno que inicia `dsh` o de `$DSH_HOME/.env`. Un `.env` en el directorio de un proyecto se ignora a propósito.
- **Llave.** `DEEPSEEK_API_KEY` se envía como `x-api-key` junto con `anthropic-version`. OmniRoute acepta ese par como clave API, así que coloque una clave OmniRoute allí.
- **Lista de modelos.** El arnés solicita `/models` solo en el origen oficial DeepSeek. A través de OmniRoute no lista los modelos, así que declara los que quieras en la entrada `llm-deepseek` de `$DSH_HOME/profiles/<profile>/cordis.patch.yml` y reexpresa los campos que conservas:

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  Reemplazar `models` reemplaza toda la lista. La identificación del modelo va a OmniRoute sin cambios.

- **Identificación de sesión.** El arnés envía su identificación de sesión en `x-deepseek-harness-session-id`. OmniRoute no lee ese encabezado, por lo que la fijación de cuenta por sesión vuelve al primer mensaje de la conversación.

---

## Barrido de humo real (optar por participar)

Ejecuciones de regresión determinista del plan de lanzamiento en CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Para validar los archivos binarios REAL con un servidor REAL OmniRoute, existe un arnés de suscripción en `tests/integration/upstream-cli-smoke.int.test.ts`. Nunca se ejecuta automáticamente (cada subprueba se salta a menos que `RUN_CLI_SMOKE=1`), pasa la credencial por env-var NAME (nunca por valor), redacta cadenas en forma de clave de cualquier salida registrada, omite objetivos cuyo binario no está instalado y clasifica las fallas como auth/upstream/config en lugar de un booleano simple:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opcional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` restringe el barrido; `OMNIROUTE_SMOKE_TIMEOUT_MS` anula el tiempo de espera de 120 segundos por objetivo.

---

## Desconectar, volver a conectar o desinstalar

`omniroute config disconnect <tool>` saca OmniRoute del código Claude (`claude`) o Codex (`codex`). Cuando existe una copia de seguridad anterior OmniRoute, devuelve los valores que tenían esas configuraciones allí. El Codex `OPENAI_API_KEY` en `~/.codex/auth.json` es la excepción: sólo se elimina, nunca se restaura, así que devuelve tu propia clave si la tuvieras. `omniroute config reconnect <tool>` copia la configuración OmniRoute de la copia de seguridad más reciente realizada mientras la herramienta estaba conectada. Ambos funcionan con OmniRoute detenido: editan los archivos propios de la herramienta y reutilizan las copias de seguridad en `<DATA_DIR>/backups/<tool>/`. Consulte [Cuando el propio OmniRoute es inalcanzable](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

El código Claude cuenta como conectado a OmniRoute cuando su `env.ANTHROPIC_BASE_URL` es una dirección de host local en el puerto de OmniRoute, o un URL OmniRoute escribió allí: el panel Apply y `omniroute config set claude` registran cada URL que escriben en `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Cualquier otro URL es su propio proveedor, que `disconnect` restaura y `reconnect` reemplaza. La tarjeta del tablero utiliza la misma prueba. Un URL remoto o de túnel que haya escrito manualmente en `settings.json` cuenta una vez que lo aplica desde OmniRoute.

`omniroute uninstall` elimina el paquete npm global y mantiene el directorio de datos. `omniroute uninstall --full` también borra el directorio de datos, después de copiar las copias de seguridad de la configuración del cliente. Consulte la [Guía de desinstalación](./UNINSTALL.md).

## Ver también

- [Configuración del código Claude](./CLAUDE-CODE-CONFIGURATION.md) — la guía más profunda del código Claude
- [configuración Codex CLI](./CODEX-CLI-CONFIGURATION.md) — la configuración base única `[model_providers.omniroute]`
- Contextos — [en modo remoto](./REMOTE-MODE.md), tokens de acceso con alcance, control de un servidor remoto
- [CLI Tools hace referencia](../reference/CLI-TOOLS.md) — el catálogo completo de herramientas compatibles, páginas del panel de +
- [Guía de configuración:](./SETUP_GUIDE.md) métodos de instalación — e incorporación de primera ejecución
- [Afinidad de sesión](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` mantiene una cuenta por sesión para cualquier proveedor, incluido Qoder; el `0` predeterminado lo deja desactivado
- [Guía de desinstalación](./UNINSTALL.md) — revierte la configuración del cliente y elimina OmniRoute

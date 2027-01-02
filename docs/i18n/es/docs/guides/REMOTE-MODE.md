# Remote Mode (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Ejecute `omniroute` CLI en su computadora portátil mientras OmniRoute se ejecuta en otro lugar (un VPS, un servidor doméstico, otra máquina en su Tailnet). Inicia sesión una vez con `omniroute connect` y, a partir de ese momento, los comandos CLI se dirigen a ese servidor remoto. Los mismos comandos —, el mismo resultado, solo se ejecutan en el control remoto. Algunos solo pueden actuar en la máquina en la que se ejecutan: consulte [Comandos que permanecen en su máquina](#commands-that-stay-on-your-machine).

No hay una segunda herramienta para instalar: el modo remoto es el `omniroute` CLI plus con alcance normal** tokens de acceso** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Cómo funciona

```
tu portátil                              OmniRoute remoto (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI de omniroute   │  POST /api/cli/connect  (contraseña → token)       │
│  contexto: vps     │ ───────────────►  │ emite un token de acceso con   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ alcance; cada ruta de gestión  │
│ escribe configs.   │ ◄───────────────  │ se comprueba según su alcance │
│ LOCALMENTE         │                   └───────────────────────────────┘
└────────────────────┘
```

- Los **contextos** almacenan un servidor cada uno (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` cambia el servidor activo; `default` es local.
- Los **tokens de acceso** (`oma_live_…`) autorizan los comandos de gestión. Son
  distintos de las claves de API de inferencia (`sk-…`, utilizadas para `/v1/chat/completions`).
- En el servidor solo se almacena el hash SHA-256 de un token. El texto sin cifrar se muestra
  **una sola vez**, al crearlo.

---

## Conectando

### Con la contraseña de gestión (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

El flujo de contraseñas genera un** administración** token de forma predeterminada (usted tiene la contraseña, por lo que ya tiene control total). Downscope con `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opciones: `--port <p>` (cuando el host no tiene ninguna), `--name <ctx>` (nombre de contexto), `--scope read|write|admin`. Un URL completo se respeta tal cual: `omniroute connect https://omni.example.com`.

Cuando el servidor tiene habilitada la autenticación de dos factores del panel (Configuración → Seguridad), solo se rechaza la contraseña: el CLI luego solicita el código de la aplicación de autenticación (o un código de recuperación). Páselo por adelantado con `--totp <code>` para uso no interactivo.

El flujo de contraseñas sigue la política de inicio de sesión del panel. Cuando OIDC es la única ruta de inicio de sesión, o el inicio de sesión solo con contraseña está activado, `omniroute connect` se rechaza con `403` de la misma manera que se rechaza el inicio de sesión con contraseña del panel; en modo de solo clave de acceso, todavía funciona desde el propio host. Utilice en su lugar un token pregenerado (siguiente sección).

### Con un token pregenerado

Genere un token con alcance en el panel (o con `omniroute tokens create`) y péguelo — sin necesidad de contraseña:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

El CLI lo valida a través de `GET /api/cli/whoami` y lo guarda como contexto activo.

---

## Alcances

Tres niveles, jerárquicos (`admin ⊃ write ⊃ read`):

| Alcance | puedo hacer                                                                                 |
| ------- | ------------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                   |
| `write` | leer**+** configure/apply — `setup-codex`, `config set`, combos                             |
| `admin` | escribir**+** administrar — `tokens` CRUD, agregar proveedores, servicios, políticas, oauth |

El servidor infiere el alcance que requiere cada ruta a partir del método HTTP (`GET` → read, mutaciones → write) más una lista de permitidos de administrador para superficies sensibles (`/api/cli/tokens`, `/api/providers` y `/api/provider-nodes` mutaciones, `/api/oauth`, `/api/services`,…). Consulte [Autenticación de administración](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Un token con alcance insuficiente obtiene `403` con un mensaje claro.

> Las rutas que generan procesos (`/api/services/*`, `/api/mcp/*`,…) permanecen** solo bucle invertido** — un token remoto nunca podrá alcanzarlos, independientemente del alcance.

---

## Comandos que permanecen en su máquina

Estos comandos funcionan sobre la base de datos, los archivos o los procesos de la máquina en la que se ejecutan:

| Dominio                                                                                                                                                            | Para el servidor remoto, utilice                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` lo alcanza para un nodo compatible) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                         |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                            |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                           |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                |
| `status`                                                                                                                                                           | `health`                                                                   |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | el mismo comando, en esa máquina                                           |

Cuando nombras un servidor remoto con `--context` o `--base-url`, se detienen, no cambian nada e imprimen el comando a usar en su lugar. Cuando solo proviene del contexto activo o del entorno, `keys add`, `keys list`, `keys remove` y `providers rotate` también se detienen; los demás actúan sobre tu máquina y lo dicen.

`keys add`, `keys list`, `keys remove`, `providers rotate` y los comandos `combo` acceden a la base de datos de su máquina solo cuando el destino es el propio servidor de su máquina y ese servidor está apagado. Los tres comandos `keys` también lo hacen cuando ese servidor no tiene la ruta que necesitan. El propio servidor de su máquina significa una dirección de bucle invertido en `PORT` ( `20128` predeterminado), `DASHBOARD_PORT` o `API_PORT`. Cualquier otro puerto loopback puede ser un túnel hacia un servidor remoto, por lo que cuenta como uno. No se puede distinguir un túnel en uno de los puertos de su máquina: ciérrelo antes de ejecutar estos comandos.

Si cambia `PORT` después de guardar un contexto, el contexto `default` mantiene el puerto anterior y también cuenta como un servidor remoto. Guarde un contexto con el nuevo puerto y cambie a él:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Conectar Antigravity en una instalación remota

Antigravity utiliza la pantalla de consentimiento firstparty/nativeapp de Google. Google solo
proporciona el código de autorización cuando la **redirección de loopback**
(`http://127.0.0.1:<port>/callback`) es **accesible desde el navegador que
aprueba el inicio de sesión**. En una instalación en un VPS remoto, ese loopback reside en el
servidor, no en su equipo, por lo que la pantalla de consentimiento **se queda bloqueada indefinidamente y nunca
emite un código**; la alternativa habitual de «pegar la URL de callback» no tiene nada que
pegar. (Esta es una restricción de Google: el mismo bloqueo ocurre en cualquier proxy
que utilice el cliente de escritorio Antigravity incluido, no solo en OmniRoute).

El panel detecta esto antes de que se quede bloqueado: al abrir **Proveedores → Antigravity →
Conectar** desde una dirección distinta de localhost, sustituye el aviso genérico de «copiar la URL de callback»
por las dos soluciones siguientes, cada una con su host y puerto ya rellenados.
(Una dirección LAN también cuenta: `192.168.x.x` no es localhost en lo que respecta a
este callback).

Hay dos formas compatibles de conectar Antigravity a una instancia remota de OmniRoute.

### Opción A — asistente de inicio de sesión local (recomendada)

Ejecute OAuth en **su propio equipo**, donde `127.0.0.1` sea accesible. El asistente
se comunica directamente con Google, por lo que el consentimiento se completa donde la versión
del panel no puede hacerlo.

**Si ya está conectado** (`omniroute connect <host>`), no hay nada que
copiar: el asistente entrega la credencial a esa instalación por usted:

```bash
# En su máquina LOCAL (requiere Node.js y un navegador):
omniroute connect 192.168.0.15        # una vez: genera un token de contexto con ámbito de administrador
npx omniroute login antigravity
#   ↳ abre el consentimiento de Google, captura el callback en un puerto de loopback local,
#     lo intercambia y envía mediante POST la credencial al contexto activo:
#
#   Antigravity conectado en http://192.168.0.15:20128 (conexión abc123).
#   No hay nada que pegar; puede cerrar esta terminal.
```

El envío se realiza automáticamente siempre que el contexto activo apunte a otra
máquina. Fuércelo en cualquier sentido con `--push` / `--no-push`, o seleccione un
contexto específico con `--context <name>`.

**Si su equipo no puede acceder al VPS** (por un cortafuegos, sin SSH o desde un equipo aislado), el
asistente seguirá funcionando: solo _necesita_ comunicarse con Google. Use `--no-push` o simplemente deje que
falle el envío: en ese caso, imprimirá el blob en lugar de descartar una
autorización que ya ha completado.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

A continuación, en el panel **remoto**: **Proveedores → Antigravity → Conectar**, pegue
el blob `omniroute-cred-v1.…` en el campo del **Paso 2** (acepta tanto una
URL de callback como un blob de credenciales). OmniRoute lo decodifica, ejecuta la incorporación de Cloud Code
en el servidor y conserva la conexión.

> El blob contiene un token de actualización; trátelo como una contraseña. Mediante el envío directo,
> se transmite una sola vez a través de la conexión autenticada de su contexto; mediante el pegado,
> se transmite a través de la conexión de su panel. En ambos casos, se almacena cifrado en reposo, y un
> envío correcto nunca lo imprime en su terminal.

Opciones: `--no-browser` (imprime la URL en lugar de abrirla automáticamente), `--port <n>`
(fija el puerto de loopback), `--timeout <ms>`, `--push` / `--no-push` (anula la
entrega automática), `--context <name>` (selecciona un contexto específico).

### Opción B — túnel de reenvío local SSH

Si tiene acceso SSH al VPS, reenvíe el puerto del panel para que el
callback de loopback se resuelva de vuelta al servidor a través del túnel:

```bash
# En su máquina LOCAL:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# después, abra http://localhost:20128 en su navegador LOCAL y conecte Antigravity
# de la forma habitual; la redirección a 127.0.0.1:20128/callback ahora llega al VPS mediante SSH.
```

Como accede al panel a través de `localhost:20128`, el consentimiento de Google
se completa y el callback se entrega al servidor mediante el mismo túnel,
sin necesidad de un blob. Mantenga el túnel abierto hasta que la conexión aparezca como activa.

A diferencia de los proveedores con loopback fijo que se indican a continuación, **un solo reenvío es suficiente**
en este caso: el callback de Antigravity utiliza el propio puerto del panel, por lo que no hay un segundo
puerto específico del proveedor que deba incluirse en el túnel.

> Una alternativa completamente headless (sin asistente ni túnel) consiste en configurar sus **propias**
> credenciales web de Google OAuth y una URL base pública; consulte las variables de entorno
> OAuth del proveedor. Las dos opciones anteriores no requieren ninguna configuración adicional de Google.

---

## Conexión de Codex / Grok en una instalación remota (proveedores de bucle invertido fijo)

Codex, xAI (`xai-oauth`) y Grok CLI (`grok-cli`) registran un** fijado** loopback `redirect_uri` con su aplicación OAuth ascendente. OmniRoute no puede cambiarlo — el proveedor siempre envía el navegador de regreso a la misma dirección codificada:

| Proveedor   | Se corrigió la devolución de llamada a la que el proveedor redirige. |
| ----------- | -------------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                                |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                                    |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                                    |

`localhost` ahí significa** la máquina ejecutando el navegador** , mientras que el servidor de devolución de llamada PKCE de OmniRoute escucha en el** del servidor** bucle invertido. Abra el panel en una dirección LAN como `http://192.168.0.15:20128` y los dos nunca se encontrarán: el código de autorización se entrega al `localhost:1455` de su propia computadora portátil, donde no hay nada escuchando, y el proveedor no puede iniciar sesión sin mostrar un error.

El panel detecta esto antes de abrir la ventana emergente y muestra el comando de túnel en lugar de permitir que el inicio de sesión falle silenciosamente (#8046).

### Arreglar — hacia adelante** ambos** puertos

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Se requieren dos reenvíos y el reenvío solo falla uno:

- **`20128`** (el puerto del tablero) hace que el origen sea verdadero-localhost, que es lo que hace que OmniRoute inicie el servidor de devolución de llamada PKCE en absoluto. — un origen LAN nunca llega a esa rama.
- **`1455`** (el puerto de devolución de llamada fijo del proveedor) es donde se envía de vuelta el navegador; tiene que hacer un túnel hasta el loopback del servidor.

Cambie `1455` por `56121`/`56122` cuando conecte xAI o Grok CLI, y `20128` por el puerto real del tablero. Mantenga el túnel abierto hasta que la conexión se muestre como activa.

> **¿Sin acceso SSH ?** Codex y Grok CLI también aceptan un token pegado — el** Pegar clave API** /** Importar auth.json** pestaña en el cuadro de diálogo de conexión. Esa ruta no tiene devolución de llamada en bucle, por lo que funciona desde cualquier origen. Codex también acepta un token de acceso simple o un blob de sesión `~/.codex/auth.json`. Un token de acceso personal Codex opaco (`at-...`) va en el** token de acceso** pestaña. La cuenta se verifica antes de guardar el token. El token tiene una vida útil finita y debe rotarse, incluso cuando el emisor no ofrece vencimiento. Eliminar la conexión local no revoca el token ascendente. Revocarlo en <https://chatgpt.com/admin/access-tokens>. Se trata de compatibilidad con una credencial oficial para una implementación privada confiable, no de un respaldo. La página dedicada al token de acceso actualmente describe los espacios de trabajo Business y Enterprise; los documentos genéricos de autenticación Codex todavía describen Enterprise.

---

## Gestión de tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ muestra el secreto UNA sola vez: cópielo ahora
omniroute tokens list                 # enmascarados: id, nombre, ámbito, prefijo, estado, caducidad
omniroute tokens revoke <id|prefix>   # revoca de inmediato
omniroute tokens scopes               # explica los tres ámbitos
```

Los comandos de `tokens` requieren una credencial de **admin**. También puede gestionar los tokens en el panel, en **Ajustes → Tokens de acceso** (crear, revocar, copiar una sola vez).

Un token nunca puede acuñarse con más privilegios de los que tiene quien lo crea. Un token `admin` solo puede crearlo el operador: la sesión del panel, la CLI local en el propio servidor o `omniroute connect` con la contraseña. Las credenciales de máquina (un token de acceso `admin`, o una clave de API con el ámbito `manage`/`admin`) solo pueden acuñar tokens `write` y `read`; si piden `--scope admin`, reciben `403`. Desactivar el inicio de sesión no abre la acuñación: un token de acceso de cualquier ámbito es una credencial que aceptan las rutas siempre autenticadas, así que una llamada anónima recibe `401` en cualquier ámbito.

---

## Configurar una codificación CLI desde el catálogo remoto

`omniroute configure` lee el** servidores activos** catálogo de modelos en vivo y escribe una configuración en** su** máquina.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

El selector mantiene solo el modelo IDs (nunca URLs o credenciales) en el archivo `model-preferences.json` local, con alcance por contexto y destino CLI. Los favoritos se muestran antes de las selecciones recientes; use `--unfavorite` para eliminar un modelo seleccionado de esa lista context/target.

El perfil escrito hace referencia a la clave de inferencia mediante env var (`OMNIROUTE_API_KEY`) — el secreto nunca se escribe en el disco. Para la configuración básica única Codex (el bloque `[model_providers.omniroute]` ), consulte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lanzar un CLI contra el control remoto (sin configuración escrita)

`omniroute run <target>` también respeta el contexto activo: la base remota URL y la credencial de contexto se inyectan únicamente en el proceso generado.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Objetivos: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (fuente única: `bin/cli/cli-manifest.mjs`). Qwen y Gemini se ejecutan con un hogar aislado temporal que se elimina al salir, por lo que el inicio nunca toca a — ni se filtra a — en la configuración de su herramienta personal.

### Comandos de configuración por CLI

Cada CLI compatible tiene un comando de configuración remota (todos respetan el contexto activo, o `--remote <url> --api-key <key>`). Una herramienta necesita una clave API, porque un token de acceso no es para modelos. Los comandos que guardan una clave en la configuración de la herramienta toman el primero de estos que existe: `--api-key`, la clave API guardada en el contexto, `OMNIROUTE_API_KEY`.

| CLI         | Dominio                    | lo que escribe                                                                                                                                                                            |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | Perfiles `~/.codex/<name>.config.toml` (por modelo)                                                                                                                                       |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (por modelo)                                                                                                                                    |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — el proveedor compatible con `omniroute` openai con todos los modelos de catálogo (ejecute `opencode -m omniroute/<model>`)                           |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (modo CLI ) + imprime la configuración de la extensión del código VS para pegar (compatible con OpenAI, Base URL** sin** `/v1`)                |
| Código kilo | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Código configuración `kilocode.*` — Compatible con OpenAI, Base URL** con** `/v1`                                                              |
| Continuar   | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** con** `/v1`, clave a través de `${{ secrets.OMNIROUTE_API_KEY }}`                              |
| Cursor      | `omniroute setup-cursor`   | imprime los pasos en la aplicación (Configuración → Modelos → Anular OpenAI Base URL** con** modelo `/v1` + clave + ). La configuración Cursor es opaca solo en el panel de chat SQLite — |
| Código Roo  | `omniroute setup-roo`      | escribe un Roo import JSON (`~/.omniroute/roo-settings.json`) + establece `roo-cline.autoImportSettingsPath` + imprime pasos UI (compatible con OpenAI, Base URL** con** `/v1`)           |
| Crush       | `omniroute setup-crush`    | proveedor `~/.config/crush/crush.json` — `openai-compat`, `base_url`** con** `/v1`, clave vía `$OMNIROUTE_API_KEY`                                                                        |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** con** `/v1`, clave leída por Zed de `$OMNIROUTE_API_KEY` (nunca escrita)                       |
| Ganso       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** sin** `/v1` + `GOOSE_MODEL`) + env receta                                                                        |
| ayudante    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** sin** `/v1` + `model: openai/<id>`) + env receta (`aider --message --yes`)                                                                       |
| Código Qwen | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` entrada + `OMNIROUTE_API_KEY` en `~/.qwen/.env`                                                                                        |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode también tiene una versión más rica** complemento** Integración: `omniroute setup opencode` (ahora con reconocimiento remoto a través de `--remote`) instala `@omniroute/opencode-plugin`. `setup-opencode` es la alternativa ligera compatible con openai. Se hace referencia a la clave API mediante `{env:OMNIROUTE_API_KEY}` — que nunca se escribe en el disco.
>
> En OpenCode v2, use `@omniroute/opencode-plugin-v2` en su lugar: mismo catálogo, contrato de cargador diferente. Lee la clave del propio almacén de credenciales de OpenCode cuando la integración está conectada, por lo que una puerta de enlace remota no necesita ninguna clave en `opencode.json`.

---

## Gestionar contextos (cambiar entre servidores)

A** contexto** es un servidor guardado (baseUrl + credencial + alcance). `omniroute connect` crea uno y lo activa; a partir de ese momento los comandos apuntan a él. Administre y cambie entre ellos con `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Cambiar servidores** Los comandos — siguen el contexto activo, excepto los [que permanecen en su máquina](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Elija el servidor de un comando** sin cambiar. `--context` nombra un servidor guardado, `--base-url` toma cualquier dirección y `--api-key` es la clave para enviar. Trabajan antes y después del comando:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- El orden es: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, el contexto activo. `launch`, `launch-codex`, `fcc-claude` y los comandos `setup-*` no leen `OMNIROUTE_BASE_URL`. En un comando que también tiene `--port`, `--base-url` y `--context` lo superan.
- La credencial de un contexto va sólo al servidor de ese contexto.
- Un valor vacío y un contexto que no se guarda son errores y no se envía ninguna solicitud.
- Un comando que envía un cambio a otro servidor, o le pide que confirme uno, primero imprime la dirección en stderr: `Server: https://staging.example.com:20128`. `--quiet` lo oculta.
- Algunos comandos usan uno de estos nombres para otra cosa. Después de `nodes add`, `--base-url` es la dirección del nodo; después de `cost`, `--api-key` muestra solo la clave con ese nombre o identificación. Antes del comando, ambos aún eligen el servidor y la clave.

**Agregar un contexto manualmente** (en lugar de `connect`), inspeccionar o cambiar el nombre:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Eliminar un contexto** — solicita confirmación; pase `--yes` para omitirlo (obligatorio para scripts/shells no interactivos, que de otro modo se rechazan de forma segura):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) no se puede eliminar. La eliminación del contexto activo vuelve a `default`. Consejo: eliminar un contexto solo elimina el** local** credencial guardada — revoca el token en el servidor con `omniroute tokens revoke <id>` para eliminar el acceso.

**Exportar / importar** contextos (por ejemplo, para moverlos entre máquinas). Las exportaciones omiten las credenciales de forma predeterminada, incluidas las credenciales almacenadas en el archivo alternativo. Utilice `--include-secrets` explícitamente cuando se necesite una copia de seguridad portátil con credenciales:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` resuelve las referencias de llavero antes de exportar y falla si no se puede leer alguna credencial a la que se hace referencia. `--no-secrets` siempre tiene prioridad. Los archivos de exportación se escriben atómicamente con el modo `0600`. Trate una exportación que contenga un secreto explícito como material secreto. En sistemas sin cabeza y sin un llavero OS utilizable, CLI recurre a `config.json` con el modo `0600` e imprime una advertencia única; una exportación predeterminada permanece redactada en este modo.

---

## Comprobación rápida de principio a fin

Un ciclo de vida que puedes copiar y pegar para verificar una configuración remota desde cero: conectarse, crear un
token con ámbito limitado, dirigir un comando, volver al contexto anterior y desmontar la configuración. Sustituye
`192.168.0.15` por el host o la IP de tu servidor (Tailscale, LAN o una URL pública
`https://…`).

```bash
# 1. Conectarse (contraseña → token de administrador, guardado como un contexto que pasa a estar activo)
omniroute connect 192.168.0.15                 # o bien: --key oma_live_xxxx  (sin contraseña)
omniroute contexts current                     # muestra el servidor remoto y el ámbito

# 2. Usarlo: los comandos de gestión ahora se ejecutan contra el servidor remoto
omniroute tokens create --name laptop --scope read   # crea un token con un ámbito más limitado
omniroute tokens list                                 # lista enmascarada procedente del servidor remoto

# 3. Cambiar de un contexto a otro
omniroute contexts use default                 # → local
omniroute contexts use 192-168-0-15            # → remoto de nuevo (nombre obtenido de `contexts list`)

# 4. Desmontar la configuración. NOTA: `contexts remove` solo elimina la credencial LOCAL;
#    NO revoca el token en el servidor. Revócalo primero en el servidor si quieres
#    anular realmente el acceso.
omniroute tokens revoke <id|prefix>            # anula el acceso en el servidor
omniroute contexts remove 192-168-0-15 --yes   # elimina el contexto local (aunque esté activo → vuelve a default), sin preguntar
```

> `--yes` hace que `contexts remove` no sea interactivo (es obligatorio en scripts/CI; sin
> esta opción, un shell no interactivo rechaza la operación de forma segura en lugar de quedarse bloqueado). Al eliminar el
> contexto **activo**, se vuelve automáticamente a `default`.

---

## Notas de seguridad

- El token en texto plano se muestra una sola vez; solo se conserva el hash SHA-256 (igual que con las claves de API).
- `omniroute connect` reutiliza el bloqueo contra ataques de fuerza bruta del inicio de sesión y el registro de auditoría.
- Es preferible usar HTTPS o una Tailnet para el transporte; de forma predeterminada, un host sin esquema utiliza `http://`
  por comodidad en LAN/Tailscale; para usar TLS, proporciona una URL `https://…` completa.
- El archivo de contexto local recomendado es `~/.omniroute/config.json` (`chmod 600`),
  que contiene únicamente un `credentialRef`; el token se almacena en el llavero del
  sistema operativo (`keytar`) y nunca se imprime en los registros. Las instalaciones sin interfaz gráfica que no dispongan de un
  llavero nativo funcional utilizan el mismo archivo con permisos `0600` como mecanismo alternativo explícito y
  emiten una advertencia una sola vez. Usa `omniroute contexts migrate --yes` después de instalar un
  backend de llavero.

---

## Endpoints de la API (referencia)

| Método | Ruta                  | Autenticación                    | Ámbito                                |
| ------ | --------------------- | -------------------------------- | ------------------------------------- |
| POST   | `/api/cli/connect`    | contraseña; 2FA si está activado | — (público, protegido por contraseña) |
| GET    | `/api/cli/whoami`     | token de acceso                  | lectura                               |
| GET    | `/api/cli/tokens`     | token de acceso                  | administración                        |
| POST   | `/api/cli/tokens`     | token de acceso                  | administración                        |
| DELETE | `/api/cli/tokens/:id` | token de acceso                  | administración                        |

Consulta [openapi.yaml](../openapi.yaml) para ver los esquemas completos.

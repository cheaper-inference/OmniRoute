# Remote Mode (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Ejecute `omniroute` CLI en su computadora portátil mientras OmniRoute se ejecuta en otro lugar (un VPS, un servidor doméstico, otra máquina en su Tailnet). Inicia sesión una vez con `omniroute connect` y, a partir de ese momento, los comandos CLI se dirigen a ese servidor remoto. Los mismos comandos —, el mismo resultado, solo se ejecutan en el control remoto. Algunos solo pueden actuar en la máquina en la que se ejecutan: consulte [Comandos que permanecen en su máquina](#commands-that-stay-on-your-machine).

No hay una segunda herramienta para instalar: el modo remoto es el `omniroute` CLI plus normal con alcance** tokens de acceso** .

```bash
npm install -g omniroute                 # the normal CLI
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

El servidor infiere el alcance que requiere cada ruta a partir del método HTTP (`GET` → read, mutaciones → write) más una lista de permitidos de administrador para superficies sensibles (`/api/cli/tokens`, `/api/providers` mutaciones, `/api/oauth`, `/api/services`,…). Un token con alcance insuficiente recibe `403` con un mensaje claro.

> Las rutas que generan procesos (`/api/services/*`, `/api/mcp/*`,…) permanecen** solo bucle invertido** — un token remoto nunca podrá alcanzarlos, independientemente del alcance.

---

## Comandos que permanecen en su máquina

Estos comandos funcionan sobre la base de datos, los archivos o los procesos de la máquina en la que se ejecutan:

| Dominio                                                                                                                                                  | Para el servidor remoto, utilice                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` lo alcanza para un nodo compatible) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                         |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                            |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                           |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                                |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | el mismo comando, en esa máquina                                           |

Cuando nombras un servidor remoto con `--context` o `--base-url`, se detienen, no cambian nada e imprimen el comando a usar en su lugar. Cuando solo proviene del contexto activo o del entorno, `keys add`, `keys list`, `keys remove` y `providers rotate` también se detienen; los demás actúan sobre tu máquina y lo dicen.

`keys add`, `keys list`, `keys remove`, `providers rotate` y los comandos `combo` acceden a la base de datos de su máquina solo cuando el objetivo es el propio servidor de su máquina y ese servidor está apagado. Los tres comandos `keys` también lo hacen cuando ese servidor no tiene la ruta que necesitan. El propio servidor de su máquina significa una dirección de bucle invertido en `PORT` ( `20128` predeterminado), `DASHBOARD_PORT` o `API_PORT`. Cualquier otro puerto loopback puede ser un túnel hacia un servidor remoto, por lo que cuenta como uno. No se puede distinguir un túnel en uno de los puertos de su máquina: ciérrelo antes de ejecutar estos comandos.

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

> **¿Sin acceso SSH ?** Codex y Grok CLI también aceptan un token pegado — el** Pegar clave API** /** Importar auth.json** pestaña en el cuadro de diálogo de conexión. Esa ruta no tiene devolución de llamada en bucle, por lo que funciona desde cualquier origen. Codex también acepta un token de acceso simple o un blob de sesión `~/.codex/auth.json`. Un token de acceso personal Codex opaco (`at-...`) va en el** token de acceso** pestaña. La cuenta se verifica antes de guardar el token. El token tiene una vida útil finita y debe rotarse, incluso cuando el emisor no ofrece vencimiento. Eliminar la conexión local no revoca el token ascendente. Revocarlo en https://chatgpt.com/admin/access-tokens. Esto es compatibilidad con una credencial oficial para una implementación privada confiable, no un respaldo. La página dedicada al token de acceso actualmente describe los espacios de trabajo Business y Enterprise; los documentos genéricos de autenticación Codex todavía describen Enterprise.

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

## Configurar una CLI de programación desde el catálogo remoto

`omniroute configure` lee el catálogo de modelos en vivo del **servidor activo** y escribe una configuración en **su** máquina.

```bash
omniroute configure codex
#   Proveedores: glm, kmc, ollamacloud, opencode-go, …
#   Proveedor: glm
#   ID del modelo: glm/glm-5.2
#   ✔ Escrito ~/.codex/glm52.config.toml
#   Uso:  codex --profile glm52

# no interactivo
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# mantener un modelo de uso frecuente al principio del selector interactivo
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

El selector solo guarda los ID de modelo (nunca URL ni credenciales) en el archivo local `model-preferences.json`, separados por contexto y destino de CLI. Los favoritos se muestran antes que las selecciones recientes; use `--unfavorite` para quitar un modelo seleccionado de esa lista de contexto/destino.

El perfil escrito hace referencia a la clave de inferencia mediante la variable de entorno (`OMNIROUTE_API_KEY`); el secreto nunca se escribe en disco. Para la configuración base única de Codex (el bloque `[model_providers.omniroute]`), consulte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Iniciar una CLI contra el remoto (sin escribir configuración)

`omniroute run <target>` también respeta el contexto activo: la URL base remota y la credencial del contexto se inyectan solo en el proceso lanzado.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remoto
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Vista previa exacta de lo que se lanzaría (solo NOMBRES de variables de entorno, nunca valores):
omniroute run codex --dry-run --json
```

Destinos: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`
(fuente única: `bin/cli/cli-manifest.mjs`). Qwen y Gemini se ejecutan con un home temporal aislado que se elimina al salir, de modo que el lanzamiento nunca toca su configuración personal de herramientas ni se filtra en ella.

### Comandos de configuración por CLI

Cada CLI compatible tiene un comando de configuración consciente del remoto (todos respetan el contexto activo, o `--remote <url> --api-key <key>`):

| CLI         | Comando                    | Qué escribe                                                                                                                                                                                                 |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | perfiles `~/.codex/<name>.config.toml` (por modelo)                                                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (por modelo)                                                                                                                                                      |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json`: el proveedor `omniroute` compatible con openai y todos los modelos del catálogo (ejecute `opencode -m omniroute/<model>`)                                               |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (modo CLI) + muestra los ajustes de la extensión de VS Code que debe pegar (compatible con OpenAI, Base URL **sin** `/v1`)                                       |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + ajustes de VS Code `kilocode.*`: compatible con OpenAI, Base URL **con** `/v1`                                                                                      |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`): `provider: openai`, `apiBase` **con** `/v1`, clave mediante `${{ secrets.OMNIROUTE_API_KEY }}`                                                    |
| Cursor      | `omniroute setup-cursor`   | muestra los pasos dentro de la app (Ajustes → Modelos → Override OpenAI Base URL **con** `/v1` + clave + modelo). La configuración de Cursor es un SQLite opaco: solo panel de chat                         |
| Roo Code    | `omniroute setup-roo`      | escribe un JSON de importación para Roo (`~/.omniroute/roo-settings.json`), establece `roo-cline.autoImportSettingsPath` y muestra los pasos de la interfaz (compatible con OpenAI, Base URL **con** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json`: proveedor `openai-compat`, `base_url` **con** `/v1`, clave mediante `$OMNIROUTE_API_KEY`                                                                                      |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.omniroute`, `api_url` **con** `/v1`, clave que Zed lee de `$OMNIROUTE_API_KEY` (nunca se escribe)                                         |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **sin** `/v1` + `GOOSE_MODEL`) + receta de entorno                                                                                   |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **sin** `/v1` + `model: openai/<id>`) + receta de entorno (`aider --message --yes`)                                                                                  |
| Qwen Code   | `omniroute setup-qwen`     | entrada `modelProviders.openai` V4 en `~/.qwen/settings.json` + `OMNIROUTE_API_KEY` en `~/.qwen/.env`                                                                                                       |

```bash
# OpenCode (proveedor compatible con openai, todos los modelos del catálogo, VPS remoto)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # conserva solo los modelos que coincidan
opencode -m omniroute/glm/glm-5.2 "..."          # exporte primero OMNIROUTE_API_KEY
```

> OpenCode también tiene una integración de **plugin** más completa: `omniroute setup opencode`
> (ya consciente del remoto mediante `--remote`) instala `@omniroute/opencode-plugin`.
> `setup-opencode` es la alternativa ligera compatible con openai. La clave de API se
> referencia mediante `{env:OMNIROUTE_API_KEY}` y nunca se escribe en disco.
>
> En OpenCode v2, use en su lugar `@omniroute/opencode-plugin-v2`: el mismo catálogo, pero con
> un contrato de carga distinto. Lee la clave del propio almacén de credenciales de OpenCode
> cuando la integración está conectada, así que una pasarela remota no necesita ninguna clave
> en `opencode.json`.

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

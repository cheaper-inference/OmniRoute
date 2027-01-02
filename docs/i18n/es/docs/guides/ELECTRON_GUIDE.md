# Electron Desktop Guide (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Fuente de la verdad:** espacio de trabajo `electron/`

OmniRoute incluye una aplicación de escritorio multiplataforma (Windows / macOS / Linux) integrada en**Electron 45** +** constructor de electrones 26.18** . La aplicación de escritorio genera el servidor independiente Next.js como un proceso secundario, le apunta con un `BrowserWindow` y agrega una bandeja del sistema, un actualizador automático, un puente IPC y un arranque secreto de configuración cero.

## Arquitectura

```
┌──────────────────────────────────────────────┐
│ Electron main process (electron/main.js)     │
│ ├─ Single-instance lock                       │
│ ├─ Child process: Next.js standalone server  │
│ │   (spawned with Electron's Node runtime)   │
│ ├─ BrowserWindow → http://localhost:PORT     │
│ ├─ System tray + context menu                │
│ ├─ Auto-update via electron-updater          │
│ ├─ Content Security Policy (session headers) │
│ └─ Secret bootstrap (JWT / API_KEY_SECRET)   │
└──────────────────────────────────────────────┘
            ↕ IPC bridge (electron/preload.js)
┌──────────────────────────────────────────────┐
│ Renderer (Next.js dashboard)                  │
│   window.electronAPI.* (contextIsolation)     │
└──────────────────────────────────────────────┘
```

## Versiones

Confirmado de `electron/package.json`:

| Paquete                         | Versión                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `electron`                      | `^45.8.2`                                                                    |
| `electron-builder`              | `^26.18.0`                                                                   |
| `electron-updater`              | `^6.8.11`                                                                    |
| `better-sqlite3`                | root `^13.0.3` (precompilaciones de Node-API — sin reconstrucción Electron ) |
| Versión de la aplicación        | `3.8.56`                                                                     |
| Identificación de la aplicación | `online.omniroute.desktop`                                                   |
| Nombre del producto             | `OmniRoute`                                                                  |

## Scripts (raíz `package.json`)

| Guion                             | Objetivo                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run electron:dev`            | Inicia `npm run dev` + espera `localhost:20128` + lanza Electron                     |
| `npm run electron:build`          | Construye Next.js y luego ejecuta `electron-builder` para el OS actual.              |
| `npm run electron:build:win`      | Construye el instalador Windows NSIS + portable (x64)                                |
| `npm run electron:build:mac`      | Construye macOS DMG (Intel + Apple Silicon)                                          |
| `npm run electron:build:linux`    | Construye Linux AppImage + DEB (x64 + arm64)                                         |
| `npm run electron:smoke:packaged` | Inicia el binario empaquetado y prueba `/login` en busca de HTTP 200, luego se apaga |

El espacio de trabajo `electron/` también expone:

- `npm run prepare:bundle` — ejecuta `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — compilaciones macOS un solo arco
- `npm run pack` — compilación de solo directorio para pruebas locales (sin instalador)

## Paquetes de tiempo de ejecución opcionales

Las compilaciones de escritorio pueden publicar archivos de tiempo de ejecución opcionales junto con sus instaladores. La carga útil del servidor instalado contiene `optional-packs.index.json` (bajo `resources/app` en Windows y Linux). Para la entrada `browser-runtime`, lea `packs[].tarball` y descargue** ese nombre de archivo exacto de la misma versión** . Los nombres de los archivos incluyen un resumen SHA-256 ; diferentes compilaciones pueden requerir diferentes archivos. Mantenga el nombre del archivo descargado sin cambios.

Copie el índice de la aplicación instalada y el archivo seleccionado en un directorio, luego use CLI de la misma versión:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` muestra el estado de instalación y verificación, no el nombre del archivo comprimido. El índice incluido selecciona el archivo. La instalación verifica la suma de verificación del archivo antes de la extracción y la suma de verificación del paquete antes de reemplazar un paquete instalado. Lee archivos locales; no descarga archivos faltantes. Reinicie la aplicación después de la instalación. Si la versión no tiene ningún activo coincidente, el paquete opcional no está disponible a través de los activos de esa versión.

## Diseño del directorio

```
electron/
├── package.json              # Electron deps + electron-builder config
├── main.js                   # Main process (24 KB — see annotations below)
├── preload.js                # contextBridge IPC bridge
├── types.d.ts                # AppInfo / ServerStatus / ElectronAPI types
├── README.md                 # In-workspace notes
├── assets/                   # icon.png, icon.ico, icon.icns, tray-icon.png
└── dist-electron/            # electron-builder output (gitignored)

scripts/
├── build/
│   └── prepare-electron-standalone.mjs   # Stages .next/electron-standalone bundle
└── dev/
    └── smoke-electron-packaged.mjs       # Post-build smoke test
```

Tanto `main.js` como `preload.js` son** archivos CommonJS `.js`** , no TypeScript. Las tipificaciones del lado del renderizador se encuentran en `electron/types.d.ts`.

## Puente IPC (`preload.js`)

La precarga expone un API incluido en la lista blanca en `window.electronAPI` usando `contextBridge` con `contextIsolation: true` y `nodeIntegration: false`.

```javascript
const VALID_CHANNELS = {
  invoke: [
    "get-app-info",
    "open-external",
    "get-data-dir",
    "restart-server",
    "check-for-updates",
    "download-update",
    "install-update",
    "get-app-version",
  ],
  send: ["window-minimize", "window-maximize", "window-close"],
  receive: ["server-status", "port-changed", "update-status"],
};
```

Métodos expuestos:

| Llamada al renderizador                                           | Tipo                             |
| ----------------------------------------------------------------- | -------------------------------- |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | invocar                          |
| `openExternal(url)`                                               | invocar                          |
| `getDataDir()`                                                    | invocar                          |
| `restartServer()`                                                 | invocar                          |
| `getAppVersion()`                                                 | invocar                          |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | invocar                          |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | enviar                           |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | recibir (devuelve el eliminador) |

Los ayudantes de recepción devuelven un** función de triturador** en lugar de depender de `removeAllListeners` — esto evita la acumulación de escuchas cuando se vuelven a montar los componentes React.

## Ciclo de vida del servidor

`main.js` genera el paquete independiente Next.js directamente con el tiempo de ejecución del nodo Electron para evitar que el módulo nativo ABI no coincida con el nodo del sistema:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Reflejos:

- `waitForServer()` sondea el URL hasta 30 s antes de mostrar la ventana (no hay pantalla en blanco en el arranque en frío).
- `stdio: "pipe"` captura stdout/stderr; Las frases listas (`Ready` / `listening`) emiten `server-status: running` sobre IPC.
- `before-quit` espera hasta 5 s para SIGTERM elegante (punto de control WAL ) y luego envía SIGKILL.
- El conmutador de puertos en la bandeja (`20128`, `3000`, `8080`) detiene y reinicia el servidor, luego recarga el BrowserWindow.

### Próximo puerto libre (optar por participar)

De forma predeterminada, el servidor integrado solicita el puerto `20128` y se detiene allí. Con `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (un indicador de función que requiere reinicio, desactivado de forma predeterminada), un `20128` ocupado hace que la aplicación intente `20129` con `20133`, uno a la vez, y use el primero que pueda vincular.

- **Donde se lee la bandera.** El proceso principal Electron es CommonJS e inicia el servidor antes de que exista cualquier base de datos o panel, por lo que lee la bandera de su entorno: el entorno del proceso, `<DATA_DIR>/.env` o `<DATA_DIR>/server.env`. El proceso principal no lee una anulación del indicador en el panel de control; configure la variable de entorno y reinicie la aplicación. La aplicación empaquetada no depende de zod, por lo que el valor del indicador y los eventos IPC se validan manualmente en `electron/lib/localServerStartup.js` (tipo estricto, rango de puertos, código limitado, token coincidente).
- **Sólo cuenta un enlace confirmado.** El contenedor del servidor (`server-ws.mjs`) informa `listening` o el error de escucha al shell a través de un canal IPC privado, etiquetado con un token por intento que el shell pasa a través del entorno (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). El shell se mueve al siguiente puerto solo después de que el niño activo informa un `EADDRINUSE` y la salida de ese niño. Otro programa que responde `200` en `20128` nunca autoriza nada: la ventana URL, tray, `port-changed`, `server-status`, `get-app-info` y el `PORT`/`OMNIROUTE_PORT` del servidor siguen el puerto que el niño activo confirmó (y pasó su verificación de estado).
- **Alcance.** Modo gráfico local solo con el puerto predeterminado. Un `PORT` o `OMNIROUTE_PORT` explícito, un `API_PORT`/`DASHBOARD_PORT` dividido, un servidor remoto, el modo de desarrollo y el modo sin cabeza mantienen el inicio en un solo puerto. Se reinicia y el conmutador de puertos de la bandeja sigue usando el puerto confirmado y nunca vuelve a buscar. No hay respaldo de puerto aleatorio.
- **Cuando todos los puertos están ocupados** (o el enlace falla por otro motivo, como `EACCES`), la aplicación muestra un cuadro de error y se cierra en lugar de abrir una ventana.
- **Paquetes heredados.** Un paquete cuyo `server-ws.mjs` no informa su enlace (compilaciones más antiguas o un `server.js` simple) no puede confirmar un puerto, por lo que la búsqueda permanece desactivada y el inicio es el heredado.

## Bootstrap secreto de configuración cero

En el primer lanzamiento, el proceso principal genera automáticamente y persiste los secretos faltantes:

| Secreto                  | Fuente                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                            |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (se niega si ya existen créditos cifrados) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                            |

Persistió hasta `<DATA_DIR>/server.env`. `DATA_DIR` resuelve:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` o `~/.omniroute`
- macOS: `~/.omniroute`

## Búsqueda de archivos de entorno

Antes de generar el servidor, el proceso principal (`readEnvFile()` en `electron/lib/envFileRules.js`) selecciona** uno** Archivo `.env` : el primero de estos que existe.

1. `$DATA_DIR/.env`, cuando `DATA_DIR` está configurado en el entorno con el que se inició la aplicación.
2. `<resolved DATA_DIR>/.env`, usando los mismos valores predeterminados que arriba: `%APPDATA%\omniroute\.env` en Windows, `$XDG_CONFIG_HOME/omniroute/.env` o `~/.omniroute/.env` en Linux y macOS.
3. `.env` en el directorio de trabajo del proceso, la carpeta desde la que se abrió la aplicación.

Los dos primeros pueden configurar todas las variables. El tercero sigue la misma regla que la línea de comando: solo puede configurar `REQUIRE_API_KEY` (para encenderlo), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` y `FORCE_COLOR`. Cuando tiene otras líneas, un mensaje las nombra y muestra el archivo al que moverlas. En modo sin cabeza, los nombres van sólo al registro. Si una de las líneas es `DATA_DIR`, escriba la ruta completa de esa carpeta en el nuevo archivo.

El proceso principal lee sólo el archivo que eligió; Los candidatos posteriores no se fusionan. Luego, el entorno del servidor se construye con esta prioridad (la más alta primero):

1. El entorno del proceso Electron (variables heredadas de lo que inició la aplicación).
2. El archivo `.env` seleccionado.
3. `<DATA_DIR>/server.env` (los secretos de arranque anteriores).

Un valor vacío nunca reemplaza uno de un nivel inferior, por lo que `JWT_SECRET=` en una copia de `.env.example` deja en uso el secreto guardado.

El entorno del proceso se captura cuando se inicia la aplicación, por lo que una variable de entorno del sistema o del usuario configurada mientras la aplicación se está ejecutando (incluso mientras permanece en la bandeja después de cerrar la ventana) no llega al servidor hasta que la aplicación se cierra por completo y se reinicia. Para controles de tiempo de ejecución como `CONTEXT_LENGTH_<PROVIDER>` (consulte [Variables de entorno: longitud de contexto por proveedor](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), prefiera el archivo `.env` y luego salga por completo (bandeja,** Abandonar** ) y relanzar.

## Ventana y bandeja

- `BrowserWindow`: 1400 × 900 (mínimo 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, semáforo en `{ x: 16, y: 16 }`.
- Windows/Linux: barra de título nativa.
- El botón Cerrar se minimiza en la bandeja; el menú de la bandeja tiene** abrir OmniRoute** ,** Abrir panel** (navegador externo),** Puerto del servidor** submenú,** Buscar actualizaciones** ,** Abandonar** .

### Corriendo sin ventana

Inicie la aplicación con `--headless` para ejecutar su servidor sin ventana ni icono de bandeja. No le abre un navegador: abra el panel en `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` también apaga el tablero (consulte [Modo sin cabeza](./HEADLESS.md) ).

- **Escribe exactamente `true`.** El servidor y el CLI también aceptan `1`, `yes` y `on`. En la aplicación, esos valores abren la ventana en `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Configúrelo en el entorno desde el que se inicia la aplicación.** Un archivo `.env` llega al servidor pero no a la ventana, por lo que aparece el mismo error, incluso con `true`.
- **Para comprobar que está funcionando,** abrir `http://127.0.0.1:20128/api/monitoring/health`. Al iniciar la aplicación nuevamente no aparece nada.
- **Para detenerlo,** Utilice el terminal que inició la aplicación. Sin bandeja no hay** Abandonar** menú, y la aplicación imprime `Press Ctrl+C to terminate the process.` allí cuando su servidor está listo.

## Política de seguridad de contenido

Establecido a través de `session.defaultSession.webRequest.onHeadersReceived`. Directivas notables:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- El modo de desarrollo agrega `'unsafe-eval'` solo a `script-src`

## Actualización automática

Utiliza `electron-updater` con el proveedor GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Eventos reenviados al renderizador a través de `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (con `percent`), `downloaded`, `error`
- `installUpdate()` mata el servidor y luego llama a `autoUpdater.quitAndInstall()`
- Omitido en modo de desarrollo (`!app.isPackaged`)

## Construir canalización

1. `npm run build` → Next.js independiente en `.next/standalone`.
2. `prepare-electron-standalone.mjs` → vuelve a pasar a `.next/electron-standalone` y reescribe rutas absolutas dentro de `server.js` + `required-server-files.json` para que el paquete sea reubicable.
3. Paquetes `electron-builder` `main.js`, `preload.js`, `node_modules` y `extraResources: { ../.next/electron-standalone → app }`.

### Instalar con los scripts del ciclo de vida deshabilitados

Ejecute `npm ci --ignore-scripts` en `electron/`. El archivo de bloqueo del escritorio no tiene ganchos de instalación aprobados. El flujo de trabajo de lanzamiento utiliza la misma instalación raíz sin secuencias de comandos para el respaldo compartido independiente y por ejecutor, luego hidrata las opciones de la plataforma antes del empaquetado.

`prepare:bundle` requiere el paquete `better-sqlite3` preparado y la compilación previa de Node-API para el host. Para empaquetado cruzado, configure `ELECTRON_TARGET_PLATFORM` y `ELECTRON_TARGET_ARCHS` para que coincidan con los destinos del instalador. La versión Linux usa `linux` y `x64,arm64` para verificar ambas precompilaciones de glibc.

### Construir objetivos

| OS      | Objetivos                                     |
| ------- | --------------------------------------------- |
| Windows | instalador NSIS + portátil (x64)              |
| macOS   | DMG (Intel + arm64, arrastrar a Aplicaciones) |
| Linux   | AppImage + DEB (x64 + arm64)                  |

Configuración NSIS : `oneClick: false`, permite al usuario elegir el directorio de instalación, crea accesos directos al escritorio y al menú Inicio.

### edición de la tienda Microsoft

Construya el MSIX x64 en Windows. Después de reservar la aplicación en el Centro de partners, copie el nombre de identidad del paquete, el nombre distinguido del editor y el nombre para mostrar del editor de los detalles de identidad de la aplicación. Con las dependencias root y Electron instaladas, ejecute estos comandos desde la raíz del repositorio en PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

La compilación de la Tienda prepara el paquete independiente y escribe `.msix` en `.build/electron-store/`. La Tienda firma el paquete enviado cuando no se proporcionó ningún certificado de firma. Regenere las imágenes de los mosaicos después de cambiar el ícono de la aplicación con `node scripts/build/generate-appx-tiles.mjs`.

Los paquetes de la tienda habilitan esta edición automáticamente. Para ejercer las restricciones de almacenamiento en una compilación de escritorio normal, configure `OMNIROUTE_STORE_EDITION=1` o `true` en el entorno del proceso principal Electron antes del lanzamiento. El proceso principal establece la edición de su servidor integrado. Utilice `.env` o `server.env` para este indicador sólo cuando ejecute el servidor por sí solo.

La edición Store deshabilita el inicio automático del escritorio, MITM y los controles de intercepción de tráfico, el túnel administrado en la nube (descarga e inicio binario) y el instalador Tailscale. ngrok y un cliente Tailscale que ya está instalado permanecen disponibles. Bloquea todas las solicitudes a los controladores de servicios integrados en `/api/services`, omite el inicio automático del servicio integrado y marca sus modelos almacenados como no disponibles. También bloquea mutaciones en `/api/local` (lanzadores de servicios locales), `/api/vnc-session` y `/api/system/version`.

La edición Store bloquea las instalaciones del mercado de complementos a través de `POST /api/plugins/marketplace/install` y bloquea la búsqueda de actualizaciones CLIProxyAPI en `/api/version-manager/check-update` para cada método HTTP manejado por la política de administración, incluido `GET`. Los complementos instalados y los complementos de las carpetas locales permanecen disponibles. Las lecturas de estado local para cloudflared y AgentBridge siguen estando disponibles. Las habilidades integradas `eval_code` y `execute_command` rechazan solicitudes antes de iniciar un contenedor sandbox.

Cuando un control está deshabilitado, el panel muestra "No disponible en la edición Microsoft Store". en lugar de dejar que la acción fracase. El aviso aparece en la tarjeta Antigravity MITM, en las acciones de instalación del túnel Cloudflare y Tailscale, en las páginas Agent Bridge, Traffic Inspector y servicios integrados, y en el sandbox de habilidades.

La tienda Microsoft ofrece actualizaciones de aplicaciones. El panel omite las búsquedas de versiones y oculta el banner de actualización y el enlace de descarga. [Políticas de la tienda Microsoft](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

El panel también oculta las tarjetas de socios en la página de inicio (Kimi, Cheaper Inference y OmniCopilot) y el ajuste preestablecido de codificación Kimi en la página Combos.

En la edición Store, las búsquedas automáticas de versiones de Claude Code, GitHub Copilot CLI y Codex CLI requieren una conexión activa para el proveedor correspondiente. Las estadísticas del proveedor de OpenRouter se actualizan a pedido y el calentamiento del catálogo de modelos de inicio omite la actualización en vivo AI Horde. Los selectores de idioma del panel y de la documentación utilizan indicadores empaquetados, y la detección de prefijo global de npm deshabilita el notificador de actualizaciones de npm.

#### Construyendo el .msix

Una vez que el flujo de trabajo esté en la rama predeterminada del repositorio, abra** Acciones → Construir Microsoft Almacenar MSIX → Ejecutar flujo de trabajo** . Copie los valores de su aplicación.** Gestión de productos → Identidad del producto** página en el Centro de socios.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Después de que la ejecución sea exitosa, descargue `omniroute-store-msix` desde** Artefactos** . Contiene el `.msix` x64 sin firmar y se conserva durante tres días.

## Construcción empaquetada de prueba de humo

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Descubre automáticamente el binario empaquetado en `electron/dist-electron/` para la plataforma actual.
- Se inicia con directorios `HOME`/`APPDATA`/`XDG_*` aislados para que no toque los datos del desarrollador.
- Encuesta `http://127.0.0.1:20128/login` por 200 HTTP en 45 s.
- Observa stderr/stdout en busca de patrones fatales (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, etc.).
- Espera 2 s de tiempo de ejecución estable después de estar listo, luego emite SIGTERM y espera a que se libere el puerto.
- En CI, pasa automáticamente `--no-sandbox --disable-gpu` (y `--disable-dev-shm-usage` en Linux).

Anulaciones de entorno: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Firma de código

`electron/package.json` lo hace** no** transfiera las credenciales de firma directamente. Páselos a través de env vars a `electron-builder`:

### macOS

```bash
export APPLE_ID=<email>
export APPLE_APP_SPECIFIC_PASSWORD=<password>
export APPLE_TEAM_ID=<id>
export CSC_LINK=path/to/cert.p12
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:mac
```

### Windows

```bash
export CSC_LINK=path/to/cert.pfx
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:win
```

### Linux

La firma AppImage es opcional. — establece `LINUX_GPG_KEY` si se firma.

## Distribución

Los artefactos aterrizan en `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

Las versiones se publican en GitHub Releases (`cheaper-inference/OmniRoute`), que también es donde `electron-updater` busca nuevas versiones.

## Solución de problemas

| Síntoma                                                                     | Arreglar                                                                                                                                                                                |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` después del golpe importante Electron | better-sqlite3 v13 incluye compilaciones previas de Node-API — vuelve a ejecutar `npm install` en la raíz y `prepare:bundle` (verifica la compilación previa para la plataforma actual) |
| `ERR_DLOPEN_FAILED` para módulo nativo                                      | Vuelva a ejecutar `prepare:bundle` — falla rápidamente cuando falta la compilación previa de Node-API para la plataforma actual                                                         |
| La ventana aparece en blanco en Linux                                       | Confirme que el servidor Next.js realmente está vinculado a PORT (verifique los registros `[Server]` )                                                                                  |
| puestos de notariación macOS                                                | Asegúrese de que se exporten `APPLE_*` vars, no solo en `.env`                                                                                                                          |
| advertencia Windows SmartScreen                                             | Firme con el certificado EV o los usuarios hagan clic derecho en → "Ejecutar de todos modos"                                                                                            |
| La prueba de humo falla con el puerto en uso                                | Detenga cualquier servidor de desarrollo local en 20128 antes de ejecutar `electron:smoke:packaged`                                                                                     |

## Ver también

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- Fuente: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Ayudantes: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`

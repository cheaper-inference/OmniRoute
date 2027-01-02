# Tunnels Guide (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Fuente de la verdad:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute puede exponer su servidor local (`http://localhost:20128`) a la Internet pública a través de tres servidores de túnel. Esto es útil para:

- Devoluciones de llamada OAuth de proveedores de nube (Antigravity, Gemini, Cursor) que necesitan una redirección de acceso público URL.
- Compartir su instancia local con compañeros de equipo sin implementar VM.
- Pruebas móviles, remotas o entre redes.

Los tres backends se administran en proceso — OmniRoute starts/stops el binario subyacente o SDK desde el panel o REST API. No se requiere configuración de systemd o proxy inverso.

## Resumen de los servicios

| Servicio                    | Persistencia                                                        | Coste                      | Configuración                                                |
| --------------------------- | ------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Efímero (la URL cambia con cada reinicio)                           | Gratuito                   | Ninguna: instala `cloudflared` automáticamente               |
| **ngrok**                   | Estable mientras haya configurado un plan de pago o un dominio fijo | Nivel gratuito + pago      | Requiere una cuenta de ngrok + authtoken                     |
| **Tailscale Funnel**        | Estable por nodo dentro de tu tailnet                               | Gratuito para uso personal | Requiere instalar Tailscale + iniciar sesión + ACL de Funnel |

Las implementaciones se encuentran en `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` y `src/lib/tailscaleTunnel.ts`. Las tres devuelven un
objeto `status` con la misma estructura y los campos `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` y `lastError`, de modo que el panel de control pueda mostrarlas de manera uniforme.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` ejecuta `cloudflared` como proceso secundario. Admite
dos modos, seleccionados en función de si se proporciona una configuración de túnel con nombre:

- **Túnel rápido (predeterminado).** Ejecuta `cloudflared tunnel --url
http://localhost:<apiPort>` y extrae de stdout la URL `*.trycloudflare.com`
  asignada. Las URL son efímeras y cambian con cada reinicio.
- **Túnel con nombre (opcional).** Cuando `CLOUDFLARED_CONFIG` apunta a un
  `config.yml` de cloudflared gestionado localmente, OmniRoute ejecuta `cloudflared tunnel --no-autoupdate
--config <path> run`, lo que proporciona un **nombre de host estable y con nombre**. La configuración
  proporciona el UUID del túnel, `credentials-file` y el enrutamiento `ingress`, por lo que no
  se pasa `--url` ni se requiere un token del panel de control de Zero Trust. `run` lee
  las credenciales desde la ruta absoluta de `credentials-file` especificada en la configuración; no se necesita `cert.pem`
  (solo se utiliza para gestionar el ciclo de vida del túnel).

Comportamientos principales:

- **Instalación automática.** En el primer uso, OmniRoute descarga el binario
  `cloudflared` más reciente de las versiones oficiales de GitHub (la instalación
  gestionada se almacena en `DATA_DIR/cloudflared/`). Antes de ejecutarlo, se verifica
  el SHA256 del recurso descargado comparándolo con el manifiesto de la versión.
- **Supervisión de procesos.** El PID de cloudflared y la URL resuelta se guardan en
  `quick-tunnel-state.json` para que el panel de control pueda recuperar el estado después de recargarse.

### Configuración de un túnel con nombre (nombre de host estable)

1. Crea un túnel gestionado localmente mediante la CLI de cloudflared (una sola vez):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Crea un archivo `~/.cloudflared/config.yml` que dirija tu nombre de host al puerto
   de la API local de OmniRoute (20128 de forma predeterminada):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Indica a OmniRoute la configuración y (re)inicia el túnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # opcional: sustituye el nombre de host que comunica OmniRoute; de lo contrario, se lee de la
   # primera regla ingress de la configuración:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Habilita el túnel de la misma manera que un túnel rápido (REST/panel de control/CLI
   a continuación). Un túnel con nombre no emite ninguna URL pública que se pueda extraer, por lo que la disponibilidad se detecta
   a partir de la conexión perimetral registrada de cloudflared, y `publicUrl`/`apiUrl` se
   obtienen de `CLOUDFLARED_HOSTNAME` (o del nombre de host de la primera regla ingress de la configuración).

### Habilitar/deshabilitar mediante REST

El endpoint utiliza un cuerpo `{action: "enable" | "disable"}`, no rutas
`start`/`stop` independientes. Se requiere autenticación de gestión (sesión de administrador o clave de API de administrador).

```bash
# Habilitar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Estado
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Deshabilitar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

O mediante el panel de control: **Settings → Tunnels → Cloudflare**.

### Variables de entorno opcionales

| Variable                                             | Propósito                                                                                                                                                                                                  |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Sobrescribe la ruta del binario. Si está definida y es válida, OmniRoute la utiliza en lugar de descargarlo.                                                                                               |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protocolo de transporte (valor predeterminado: `http2`; también `quic`, `auto`).                                                                                                                           |
| `CLOUDFLARED_CONFIG`                                 | Ruta a un archivo `config.yml` de cloudflared administrado localmente. Cuando se define, OmniRoute ejecuta un túnel **con nombre/persistente** (`tunnel --config <path> run`) en lugar de un túnel rápido. |
| `CLOUDFLARED_HOSTNAME`                               | Sobrescribe el nombre de host público indicado por el túnel con nombre (p. ej., `ai.example.com`). Si no se define, se lee del primer nombre de host de `ingress` en la configuración.                     |

## 2. ngrok

`src/lib/ngrokTunnel.ts` usa el**`@ngrok/ngrok` SDK** (en proceso, sin subproceso CLI ). El módulo nativo se importa de forma diferida en el primer inicio, de modo que las plataformas sin archivos binarios prediseñados no interrumpan la aplicación al arrancar.

### Requisitos previos

1. Regístrate en <https://ngrok.com>.
2. Copie su token de autenticación desde el panel ngrok.
3. Proporciónelo a través de:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, o
   - Panel:** Configuración → Túneles → ngrok** , o
   - Cuerpo REST (one-shot): `{"action":"enable","authToken":"<token>"}`, aceptado solo desde esta máquina o su red local (bucle invertido o LAN privado, nunca a través de un proxy inverso). Un panel remoto habilita el túnel con el `NGROK_AUTHTOKEN` del servidor.

Si ninguno de los dos está configurado, el estado devuelve `phase: "needs_auth"`.

### Activar/desactivar mediante REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

La respuesta incluye el `publicUrl` asignado (por ejemplo, `https://abcd-1234.ngrok-free.app`). Los dominios, regiones y reglas de políticas personalizados se deben configurar en el panel de control ngrok El propio — OmniRoute solo reenvía el URL de destino local al SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` organiza el sistema `tailscale` CLI para exponer el puerto API local a través de** Embudo** (salida pública de Internet de Tailscale para servicio). Admite el ciclo de vida completo: instalación, inicio de sesión, inicio del demonio, activación, desactivación.

La implementación invoca `tailscale funnel --bg <port>` (modo en segundo plano). El URL público tiene la forma `https://<machine>.<tailnet>.ts.net/`.

### Requisitos previos

1. Instale Tailscale (o deje que OmniRoute lo haga — consulte el punto final `install` a continuación).
2. Inicie sesión (`tailscale login` o mediante el punto final `login` de OmniRoute).
3. Habilite Funnel para su tailnet en la consola de administración Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

En Linux y macOS el demonio (`tailscaled`) requiere que `sudo` lo controle. Los puntos finales POST aceptan un campo `sudoPassword` opcional que se reenvía a la caché de contraseñas MITM de OmniRoute(`getCachedPassword` / `setCachedPassword`) durante la llamada. Windows utiliza la instalación del servicio predeterminado en `C:\Program Files\Tailscale\tailscale.exe`.

### Qué permite y detiene el cambio

OmniRoute gestiona una entrada en Tailscale: `/` en el puerto 443, apuntando a su propio puerto API.

**Permitir** abre esa entrada. Cuando el puerto 443 ya está en uso por otra entrada Tailscale, o cuando las entradas actuales no se pueden leer, responde `409` con el motivo y no cambia nada.

**Detener** cierra esa entrada y luego lee las entradas nuevamente para confirmarla. Si eso no se puede confirmar, responde `500`, el túnel permanece marcado como habilitado y puedes verificar el estado con `tailscale funnel status`. La respuesta tiene dos campos más:

| Campo    | Valor            | Significado                                                                    |
| -------- | ---------------- | ------------------------------------------------------------------------------ |
| `funnel` | `closed`         | El embudo está cerrado                                                         |
| `funnel` | `closed_port`    | El embudo está cerrado y ahora está cerrado para todo el puerto 443.           |
| `funnel` | `open_elsewhere` | La entrada de OmniRoute está cerrada, pero otra mantiene abierto el puerto 443 |
| `daemon` | `stopped`        | OmniRoute había comenzado `tailscaled` y terminó                               |
| `daemon` | `not_ours`       | OmniRoute no inició `tailscaled`, por lo que sigue ejecutándose                |
| `daemon` | `needs_password` | OmniRoute inició `tailscaled`, pero necesita `sudoPassword` para detenerlo     |
| `daemon` | `unverified`     | No es seguro que OmniRoute comenzara `tailscaled` o que terminara              |
| `daemon` | `kept_in_use`    | OmniRoute inició `tailscaled`, pero a través de él se sirve algo más           |

En Windows, Tailscale es un servicio de toda la máquina y OmniRoute nunca lo detiene.

### puntos finales REST

Tailscale tiene una superficie más rica que los otros backends porque la instalación, el inicio de sesión, el demonio y el túnel son preocupaciones separadas.

| Punto final                           | Método | Objetivo                                                                             |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------ |
| `/api/tunnels/tailscale`              | `GET`  | Estado del túnel agregado (`phase`, `tunnelUrl`, `apiUrl`, etc.)                     |
| `/api/tunnels/tailscale/check`        | `GET`  | Comprobación de nivel inferior: ¿instalada? ¿has iniciado sesión? demonio corriendo? |
| `/api/tunnels/tailscale/install`      | `POST` | Instalar Tailscale (eventos de progreso transmitidos por SSE) — Linux/macOS          |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Iniciar `tailscaled` en Linux/macOS                                                  |
| `/api/tunnels/tailscale/login`        | `POST` | Iniciar el flujo de inicio de sesión; devuelve `authUrl` para abrir en un navegador  |
| `/api/tunnels/tailscale/enable`       | `POST` | Inicie el embudo para el puerto API                                                  |
| `/api/tunnels/tailscale/disable`      | `POST` | Detener el embudo                                                                    |

Todos los puntos finales Tailscale requieren autenticación de administración (consulte `routeUtils.ts :: requireTailscaleAuth`).

Ejemplo de habilitación:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Si Funnel no está habilitado en la consola de administración, la respuesta incluye `funnelNotEnabled: true` más un `enableUrl` para abrir en un navegador.

### Variables de entorno opcionales

| Variable        | Objetivo                           |
| --------------- | ---------------------------------- |
| `TAILSCALE_BIN` | Anular la ruta binaria `tailscale` |

## Resumen de puntos finales

| Punto final                           | Método | Cuerpo                              | autenticación |
| ------------------------------------- | ------ | ----------------------------------- | ------------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | gestión       |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | gestión       |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | gestión       |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | gestión       |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | gestión       |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | gestión       |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | gestión       |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | gestión       |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | gestión       |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | gestión       |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | gestión       |

No existe un punto final `/api/settings/tunnels` central — Cada backend es independiente.

El ngrok `POST` acepta un `authToken` en el cuerpo sólo desde loopback o el LAN privado; una persona que llama remotamente obtiene `403` y habilita el túnel con el `NGROK_AUTHTOKEN` del servidor.

## Consideraciones sobre la devolución de llamada de OAuth

Cuando exponga OmniRoute mediante un túnel, el panel y los flujos de OAuth deben
crear las URL de devolución de llamada usando el nombre de host **público**, no
`localhost`. De lo contrario, el proveedor de OAuth redirige al usuario a una
URL a la que sus servidores no pueden acceder y el protocolo de enlace falla.

Las modificaciones del panel y el guardado de la configuración no requieren
fijar el nombre de host del túnel en `NEXT_PUBLIC_BASE_URL`. El panel autenticado
envía solicitudes no seguras al mismo origen con un token CSRF vinculado a la
sesión, por lo que los hosts efímeros de Cloudflare Quick Tunnel pueden seguir
utilizándose para la gestión normal de la interfaz tras iniciar sesión.

Establezca:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

y reinicie OmniRoute antes de iniciar OAuth. En los Cloudflare Quick Tunnels
efímeros, la URL cambia después de cada reinicio, por lo que para el uso de OAuth
en producción es preferible usar ngrok con un dominio reservado o Tailscale
Funnel.

## Estado y monitorización

El panel muestra el estado de los túneles en **Configuración → Túneles**:

- Los backends activos y la `phase` actual (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- La URL pública actual y la URL de la API derivada (`<publicUrl>/v1`).
- La URL del destino local al que el túnel reenvía el tráfico.
- El último mensaje de error, si lo hay.

Para la monitorización programática, consulte periódicamente los endpoints `GET`
de cada backend. Se permite ejecutar más de un backend simultáneamente;
OmniRoute realizará el seguimiento de cada uno de forma independiente.

## Solución de problemas

### "binario cloudflared no encontrado"

OmniRoute intenta instalarse automáticamente en el primer uso. Si la instalación está bloqueada (red restringida, sin acceso GitHub ), descargue `cloudflared` manualmente desde
<https://github.com/cloudflare/cloudflared/releases> y conjunto
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: se requiere token de autenticación"

`phase: "needs_auth"` significa que no se encontró ningún token de autenticación. Configure `NGROK_AUTHTOKEN` en `.env`, configúrelo a través del tablero o, desde esta máquina o su red local, pase `authToken` en el cuerpo enable POST.

### "escala trasera: embudo no habilitado"

Cuando la respuesta de habilitación incluye `funnelNotEnabled: true`, Funnel está deshabilitado para su tailnet. Abra el `enableUrl` devuelto (o la página de funciones de la consola de administración) y active Funnel.

### "El puerto 443 ya está siendo utilizado por otra entrada Tailscale "

Ejecute `tailscale serve status` para ver qué usa el puerto 443. Mueva esa entrada a otro puerto o apáguela, luego habilite el embudo nuevamente.

### Los cambios del túnel URL rompen OAuth

Utilice ngrok con un dominio reservado o Tailscale Funnel (ambos estables por nodo). Los túneles rápidos Cloudflare son efímeros por diseño y no se recomiendan para devoluciones de llamada OAuth de larga duración.

### Permiso denegado en Linux/macOS para Tailscale

`tailscaled` necesita root. Proporcione `sudoPassword` al punto final POST relevante o ejecute el demonio usted mismo (`sudo systemctl start tailscaled`).

## Véase también

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy saliente (1proxy, SOCKS5, HTTP) para el
  tráfico de salida.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — lista completa de variables de entorno, incluida
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternativas a los túneles para un
  alojamiento público estable.
- Código fuente: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.

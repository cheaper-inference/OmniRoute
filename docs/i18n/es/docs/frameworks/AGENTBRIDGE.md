# AgentBridge (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge es el proxy OmniRoute(Man-in-the-Middle) de MITM. Intercepta el tráfico HTTPS de los agentes IDE AI, lo registra en el Inspector de tráfico y envía las solicitudes que tienen un mapeo de modelo a través del motor de enrutamiento de OmniRoute. El mapeo de modelos funciona para Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code y Open Code. Para Kiro, AgentBridge intercepta solo `api.anthropic.com`, no los hosts que publica Kiro. Cursor y Zed son solo captura y Trae todavía está bajo investigación. §4 tiene los detalles de cada agente.

**Ubicación del tablero:** `/dashboard/tools/agent-bridge`** Grupo de barra lateral:** Herramientas (después de los agentes de la nube)** Ver también:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitorea todo el tráfico interceptado en tiempo real; `docs/security/MITM-TPROXY-DECRYPT.md` (git; no compilado en `/docs`) — el modo de captura de descifrado transparente Linux TPROXY impulsado por la ruta `/api/tools/agent-bridge/tproxy`.

---

## §1 Descripción general

### ¿Qué es AgentBridge?

Cuando un agente IDE (por ejemplo, GitHub Copilot, Cursor, Claude Code) realiza una llamada API, se conecta directamente al proveedor AI ascendente (OpenAI, Anthropic, etc.). AgentBridge intercepta esa conexión de forma transparente en el nivel TLS — sin requerir ningún cambio en la configuración del agente. Una solicitud cuyo modelo tiene una asignación guardada va a OmniRoute; cualquier otra solicitud continúa sin cambios al proveedor original.

Esto significa que puedes:

- **Redirigir a un agente a otro proveedor** (para los agentes que admiten el mapeo, consulte §4): Copilot solicita un modelo OpenAI ? Envíelo a Anthropic Claude, Gemini o cualquiera de los 590 proveedores de OmniRoute.
- **Aplicar asignaciones de modelos** : `gemini-3-flash` → `claude-sonnet-4.7`, sin cambiar de agente.
- **Observar todo el tráfico de agentes.** : cada solicitud interceptada se publica en el [Inspector de Tráfico](./TRAFFIC_INSPECTOR.md).
- **Aplicar resiliencia OmniRoute** : enrutamiento combinado, disyuntores, respaldos y seguimiento de costos también funcionan para las solicitudes asignadas.

### Posicionamiento vs. mercado

| Característica            | 9 enrutador | anti-api | interceptor llm | **OmniRoute AgentBridge** |
| ------------------------- | :---------: | :------: | :-------------: | :-----------------------: |
| Antigravity               |      ✓      |    ✓     |        —        |             ✓             |
| GitHub Copilot            |      ✓      |    ✓     |        —        |             ✓             |
| Kiro (AWS)                |      ✓      |    ✓     |        —        |     Limitado (ver §4)     |
| OpenAI Codex              |      —      |    ✓     |        —        |             ✓             |
| Cursor IDE                |      ✓      |    ✓     |        —        |       Sólo captura        |
| Industrias Zed            |      —      |    ✓     |        —        |       Sólo captura        |
| Claude Code               |      —      |    —     |        ✓        |             ✓             |
| Código abierto            |      —      |    —     |        ✓        |             ✓             |
| Trae                      |      —      |    —     |        —        |      🔍 investigando      |
| Tablero UI                |      ✓      |    ✗     |        ✗        |             ✓             |
| inspector de tráfico      |      ✗      |    ✗     |        ✓        |             ✓             |
| enrutamiento OmniRoute    |      ✗      |    ✗     |        ✗        |             ✓             |
| Mapeo de modelos UI       |      ✗      |    ✗     |        ✗        |             ✓             |
| Lista de omisión          |      ✗      |    ✗     |        ✓        |             ✓             |
| Certificado CA ascendente |      ✗      |    ✗     |        ✓        |             ✓             |

---

## §2 Arquitectura

### 2.1 Descripción general de los componentes

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 servidor MITM (`src/mitm/server.cjs`)

El servidor central MITM se ejecuta como un proceso secundario Node.js CJS (para evitar reescribir el código base CJS existente). Él:

- Escucha en el puerto 443 (requiere privilegio o `authbind`/`setcap`)
- Recibe túneles CONNECT desde OS (a través de redirección `/etc/hosts` DNS )
- Genera certificados TLS por SNI firmados por AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Resuelve el agente de destino por encabezado de host a través del registro `targets/index.ts`
- Envíos a la capa del controlador TypeScript a través de HTTP a `http://127.0.0.1:20128`

`TARGET_HOSTS` se carga desde `DATA_DIR/mitm/targets.json` (escrito por `targets/index.ts` en el arranque), lo que permite actualizaciones dinámicas sin reiniciar el servidor CJS.

> **Modelo raíz-CA (#6684).** La descripción por certificado SNI firmada por una CA anterior es el modelo de CA raíz persistente agregado en #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, reutilizando la criptomoneda CA/leaf ya probada para TPROXY en `src/mitm/tproxy/dynamicCert.ts`) — reemplaza la antigua hoja autofirmada estática única (`src/mitm/cert/generate.ts`, todavía con alcance solo para los hosts antigravedad) que indica un par `server.crt`/`server.key` desnudo en el disco.** Comportamiento migratorio** : una instalación nueva (sin `server.crt` anterior) obtiene el modelo de CA raíz automáticamente; una instalación que ya confiaba en la antigua hoja estática sigue usándola hasta que el operador configura `MITM_ROOT_CA_ENABLED=true` y reinicia el puente (`src/mitm/cert/migration.ts` es la función de decisión pura — un MITM CA confiable que puede firmar una hoja para** cualquier** El host es materialmente más poderoso que la antigua hoja SAN fija, por lo que el conmutador nunca permanece en silencio para una instalación que ya es confiable). El certificado CA se instala en la misma ranura del almacén de confianza `omniroute-mitm.crt` que usaba la hoja anterior (`cert/install.ts::installCaCert`) — no se necesita limpieza de doble confianza.

### 2.3 Base del manejador (`src/mitm/handlers/base.ts`)

Todos los controladores de agentes extienden `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Cada controlador llama `hookBufferStart()` antes de realizar el proxy y `hookBufferUpdate()` cuando se completa. Estos insertan las entradas `InterceptedRequest` en `globalTrafficBuffer` (ver [Inspector de tráfico](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registro de objetivos (`src/mitm/targets/`)

Cada agente tiene un archivo de destino declarativo:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

El registro (`targets/index.ts`) exporta `ALL_TARGETS` y emite `DATA_DIR/mitm/targets.json` al arrancar.

### 2.5 Lista de paso y omisión (`src/mitm/passthrough.ts`)

**Lista de omisión** (comprobado primero, con prioridad sobre la coincidencia objetivo):

- Patrones predeterminados: hosts bancarios, `.gov.`, proveedores OAuth/SSO (Okta, Auth0), etc.
- Patrones de usuario: almacenados en la tabla DB `agent_bridge_bypass`
- Los hosts omitidos reciben un túnel TCP transparente — TLS es** nunca descifrado**

**Valor predeterminado de paso a través** (sin coincidencia de objetivos y no en bypass):

- También recibe un túnel TCP Las conexiones — nunca se interrumpen.
- Evita que AgentBridge interrumpa el tráfico HTTPS general del sistema

Prioridad de enrutamiento:

```
bypass list → target match → passthrough
```

### 2.6 Certificado CA ascendente (`src/mitm/upstreamTrust.ts`)

Para entornos de redes corporativas con un CA personalizado:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Cuando se establece, configura el despachador global de `undici` con el certificado CA adicional, lo que permite a AgentBridge llegar a proveedores ascendentes a través de servidores proxy de terminación TLS corporativos.

### 2.7 Enmascaramiento secreto (`src/mitm/maskSecrets.ts`)

El escáner independiente de sala limpia se aplica a cuerpos de solicitud y encabezados de credenciales.** antes** ingresan al búfer del Inspector de tráfico o a cualquier registro. Realiza una única pasada lineal:

- Tokens con prefijo `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- Credenciales RFC 6750 `Authorization: Bearer <token>`, con precedencia de token completo
- Fichas genéricas largas y opacas (≥ 40 caracteres), incluidas formas con puntos y rellenos

`sanitizeHeaders()` retiene nombres en minúsculas, une valores de matriz de manera determinista, elimina la lista de denegación hop-by-hop/framing compartida (incluida la autenticación de proxy), redacta completamente `cookie` y `set-cookie` y delega valores de credenciales al escáner.

---

## §3 Configuración

### 3.1 Start/stop el servidor MITM

Utilice la tarjeta de servidor AgentBridge en `/dashboard/tools/agent-bridge`:

| Acción                   | Descripción                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iniciar servidor         | Genera `src/mitm/server.cjs` en el puerto 443. Bajo el modelo de CA raíz, crea `ca.crt` en el primer inicio y confía en el certificado activo cuando hay una contraseña sudo disponible.                                                                                                                                                                                                                       |
| Detener servidor         | Cierra elegantemente el proceso hijo                                                                                                                                                                                                                                                                                                                                                                           |
| Reiniciar el servidor    | Detener inicio + (recoge cambios de destino y un certificado regenerado)                                                                                                                                                                                                                                                                                                                                       |
| Certificado de confianza | Instala el certificado activo en el almacén de confianza OS : `DATA_DIR/mitm/ca.crt` bajo el modelo de CA raíz, `DATA_DIR/mitm/server.crt` en una instalación de hoja heredada                                                                                                                                                                                                                                 |
| Descargar certificado    | Descarga el certificado activo para la instalación manual (`omniroute-mitm-ca.crt` = `ca.crt` o `omniroute-mitm.crt` = `server.crt` en una instalación de hoja heredada)                                                                                                                                                                                                                                       |
| Regenerar certificado    | Nunca cambia el modelo de certificado. Instalación de hoja heredada: crea un nuevo `server.crt`/`server.key` (reinicia el servidor para servirlo). Modelo Root-CA: rota `ca.crt`/`ca.key`, rechazado mientras se ejecuta el servidor; un CA antiguo confiable primero deja de ser confiable (necesita la contraseña sudo) o se cancela la rotación. Los clientes deben volver a confiar en el nuevo CA después |

### 3.2 Confía en el certificado

El OS debe confiar en el certificado AgentBridge CA antes de IDEs acepte la conexión MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (Llavero):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (gestor certificado):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

O utilice el botón "Confiar en certificado" en el panel (ejecuta el comando apropiado para su OS, con el indicador sudo si es necesario).

#### IDEs basado en electrones ignora el almacén de confianza OS (`NODE_EXTRA_CA_CERTS`)

Algunos IDEs — en particular**Antigravity IDE** y otras aplicaciones derivadas de código Electron / VS — incluye su propio tiempo de ejecución Node.js que** no consulta la tienda de confianza OS** para `fetch` /HTTPS salientes. Confiar en CA en el nivel OS/NSS es suficiente para el IDE nativo** backend** (por ejemplo, un servidor de lenguaje Go que utiliza el paquete OS CA. Se informó que el de Antigravity 2.25.0 en macOS rechazaba un CA de confianza en el sistema operativo, consulte Limitaciones conocidas en §5), pero el** interfaz Electron** seguirá fallando TLS — aparece cuando la aplicación _se cierra sesión_ o muestra un _"error de conexión"_ aunque el registro MITM muestra las llamadas de arranque del backend que devuelven `200`. Se requieren dos pasos y ambos son importantes:

1. Apunte el tiempo de ejecución al CA explícitamente:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Inicie IDE desde ese shell.** Iniciarlo desde el ícono del escritorio/Dock/menú Inicio no** no** hereda las exportaciones de shell y `~/.config/environment.d/*.conf` solo se aplica después de un nuevo inicio de sesión gráfico. Salir completamente del primer bloqueo singleton de IDE — Electron significa que un segundo lanzamiento solo enfoca el proceso existente y se ignora el nuevo entorno.

El paso anterior de OS-trust + NSS sigue siendo necesario (la pila de red Chromium utilizada por algunos flujos de autenticación lee el almacén NSS por usuario y tiene sus propios pines estáticos para `*.googleapis.com` que un CA de confianza local anula). `NODE_EXTRA_CA_CERTS` cubre la ruta del Nodo `fetch` encima.

### 3.3 enrutamiento DNS

Para cada agente que desee interceptar, sus hosts API deben resolverse en `127.0.0.1`. AgentBridge administra las entradas `/etc/hosts` automáticamente cuando alterna DNS para un agente en el Asistente de configuración.

Ejemplos de entradas `/etc/hosts` para GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapeo del modelo

Utilice la tabla de asignación de modelos en cada tarjeta de agente para definir las asignaciones de destino → de origen:

| Modelo fuente (agente nativo) | Modelo de destino (OmniRoute) |
| ----------------------------- | ----------------------------- |
| `gpt-4o`                      | `claude-sonnet-4.7`           |
| `*` (comodín)                 | `claude-haiku-4.7`            |

El comodín `*` asigna cualquier modelo no reconocido al objetivo especificado. Persistió en la tabla `agent_bridge_mappings`.

El proxy aplica asignaciones solo a las rutas enumeradas en `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), comparadas como rutas completas. Antigravity es la excepción: cualquier ruta que contenga `:generateContent` o `:streamGenerateContent` coincide. Cualquier otra solicitud se envía al propio proveedor del agente sin cambios. Agentes marcados** Sólo captura** en §4 no tienen esa ruta: sus solicitudes aparecen en el inspector de tráfico, pero un mapeo no tiene ningún efecto sobre ellos.

Para Antigravity, una asignación guardada aquí tiene prioridad sobre la que la página de códigos CLI o la sincronización del modelo almacena para el mismo modelo, y un `*` guardado aquí sobre cualquiera de los suyos. El esfuerzo de razonamiento establecido en la página del Código CLI aún se aplica, hasta que las asignaciones de la tarjeta Antigravity se guarden nuevamente.

> **Consejo — descubre el modelo real del agente IDs.** Un IDE puede enviar nombres de modelos que difieren de sus etiquetas UI y que cambian entre las versiones principales. Por ejemplo**Antigravity 2** envía `gemini-3.1-pro-low`, `gemini-pro-agent` y `gemini-3.1-flash-lite` a través del cable — no el `gemini-2.5-pro` que se muestra en documentos anteriores. Envíe un chat sin ninguna asignación coincidente: el MITM registra el `model:` entrante exacto y pasa la solicitud. Asigne ese valor literal, luego la siguiente solicitud se intercepta y se enruta a su objetivo.

### 3.5 Aviso de riesgo

AgentBridge intercepta las credenciales (tokens OAuth, claves API ) que IDE utiliza para autenticarse con proveedores ascendentes. Estos son** enmascarado antes de iniciar sesión** (ver §2.7) pero son visibles para la capa MITM de OmniRoute. La primera activación de cada agente muestra un modal de aviso de riesgo descartable.

### 3.6 Mantenimiento y diagnóstico

El tablero expone un** Mantenimiento y diagnóstico** tarjeta (`AgentBridgeMaintenanceCard`, en `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) que muestra rutas MITM operativas que anteriormente no tenían UI. Su subtítulo: _"Pruebe automáticamente el canal de captura, deshaga el estado restante del sistema y mueva su configuración entre máquinas"._ Los ayudantes del cliente de tarjetas viven en `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Botón                      | Ruta                                   | que hace                                                                                                                                                                                                       |
| -------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticar**           | `GET /api/tools/agent-bridge/diagnose` | Ejecuta la autoprueba de canalización de captura y muestra un informe por verificación (sugerencia de corrección ✓/✗ + ).                                                                                      |
| **Reparar**                | `POST /api/tools/agent-bridge/repair`  | Deshace el estado huérfano del sistema MITM (entradas falsas de DNS, raíz CA, proxy del sistema) dejado por un bloqueo o SIGKILL. Idempotent — informa "Nada que reparar" cuando el estado es limpio.          |
| **Quitar CA**              | `DELETE /api/tools/agent-bridge/cert`  | Desconfía y elimina la raíz MITM CA del almacén de confianza OS (explícito, idempotente). Se muestra sólo cuando el CA es actualmente de confianza; requiere un mensaje en línea "¿Eliminar CA?" confirmación. |
| **Exportar configuración** | `GET /api/tools/agent-bridge/config`   | Descarga la configuración portátil JSON (ver §3.7).                                                                                                                                                            |
| **Importar configuración** | `POST /api/tools/agent-bridge/config`  | Carga una configuración JSON previamente exportada (ver §3.7).                                                                                                                                                 |

Cada tarjeta de agente también tiene la suya** Restaurar valor predeterminado** botón (`POST /api/tools/agent-bridge/agents/{id}/reset`) — es una función de deshacer por agente con un solo clic que elimina solo los hosts de ese agente, borra sus asignaciones de modelo guardadas y restablece su estado `dns_enabled`/`setup_completed`, de modo que IDE se comunique con el flujo ascendente real nuevamente una vez que se reinicie por completo. lo hace** no** toque el servidor MITM compartido o CA raíz (es posible que otros agentes aún dependan de ellos) — estos permanecen accesibles a través de la tarjeta del servidor y el** Quitar CA** acción anterior. En Windows también ejecuta `ipconfig /flushdns` con el mejor esfuerzo, ya que el cliente Windows DNS almacena en caché las entradas del archivo hosts y, de lo contrario, no eliminará una falsificación recién eliminada.

**Comprobaciones de diagnóstico** (`summarizeDiagnostics()` en `src/mitm/inspector/diagnostics.ts`). La ruta ejecuta la sonda efectiva para cada uno e introduce los valores booleanos en el resumidor puro; Se devuelve un único veredicto `healthy` más una sugerencia por error:

| comprobar nombre   | lo que verifica                                                   | Pista de fracaso                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | El proceso del servidor MITM está activo.                         | "El servidor MITM no se está ejecutando. Inícielo desde la pestaña AgentBridge ".                                                                              |
| `server-reachable` | El servidor MITM acepta conexiones en su puerto (sonda TCP )      | "El servidor MITM no acepta conexiones en su puerto. Verifique que el puerto esté libre y que tenga privilegios para vincularlo".                              |
| `cert-exists`      | El certificado MITM se ha generado en el disco.                   | "Aún no se ha generado ningún certificado MITM. Genere uno desde la pestaña AgentBridge ".                                                                     |
| `cert-trusted`     | La raíz MITM CA está en el almacén de confianza OS                | "El almacén OS no confía en la raíz MITM CA por lo que la interceptación TLS fallará. Confíe en el certificado de la pestaña AgentBridge ".                    |
| `dns-configured`   | Los nombres de host de destino están falsificados en `/etc/hosts` | "Los nombres de host de destino no se falsifican en /etc/hosts, por lo que el tráfico nunca llega al proxy. Habilite DNS para los agentes que desea capturar". |

**Banner de estado huérfano:** cuando la página detecta el estado dejado por un bloqueo (DNS spoof / CA / proxy del sistema), la tarjeta muestra un banner ámbar — _"Una sesión anterior dejó el estado del sistema atrás (DNS spoof, CA o proxy del sistema). Ejecute Reparar para limpiarlo."_ — y resalta el** Reparar** botón. `Repair` es el análogo en la capa de aplicación del indicador `--cleanup` de ProxyBridge(delega a `repairMitm()` en `src/mitm/manager.ts`).

> El MITM root CA se mantiene instalado en stop/start para evitar mensajes sudo repetidos (el mismo comportamiento que mitmproxy/Charles), por lo que eliminarlo es una acción explícita.** Quitar CA** acción en lugar de algo que sucede automáticamente al detenerse.

### 3.7 Configuración portátil import/export

AgentBridge puede serializar el** ajustable por el operador** state en un blob JSON versionado para que una configuración se pueda replicar en todas las máquinas. El serializador es `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validado por `AgentBridgeConfigSchema`.

La exportación incluye exactamente tres piezas (los valores predeterminados integrados están intencionalmente**NOT** exportados, por lo que la importación nunca los duplica ni los combate):

| Campo            | Fuente                                                                   | Notas                                                                   |
| ---------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `bypassPatterns` | Patrones de derivación definidos por el usuario (`agent_bridge_bypass`). | Los patrones bank/gov/okta predeterminados están excluidos              |
| `customHosts`    | Hosts personalizados de Traffic Inspector (`inspector_custom_hosts`)     | cada uno: `{ host, kind: "llm"\|"app"\|"custom", label? }`              |
| `agentMappings`  | asignaciones de modelos por agente (`agent_bridge_mappings`)             | `{ [agentId]: [{ source, target }] }` para cada agente que tenga mapeos |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Comportamiento de importación** (`POST /api/tools/agent-bridge/config`): patrones de omisión y asignaciones por agente** reemplazar al por mayor** ; Se agregan hosts personalizados.** idempotentemente** (`INSERT OR IGNORE`). Un archivo que asigna el mismo modelo más de una vez para un agente se rechaza con `400` y no se almacena nada. La respuesta informa cuántos de cada uno se aplicaron:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Qué es**NOT** en la configuración: estado de ejecución del servidor, rutas de certificado, estado DNS por agente, ruta CA ascendente y configuración TPROXY — esos son el estado host/runtime, no las preferencias portátiles.

---

## §4 Referencia por agente

| #   | Agente             | Estado                | Anfitriones interceptados                                          | El mapeo del modelo se aplica a                                              | Tipo de autenticación |
| --- | ------------------ | --------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- | --------------------- |
| 1   | **Antigravity**    | Compatible con ✅     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                 | Base de fuego OAuth   |
| 2   | **Kiro (AWS)**     | Limitado (1)          | `api.anthropic.com`                                                | `/v1/messages`                                                               | AWS SigV4             |
| 3   | **GitHub Copilot** | Compatible con ✅     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                            | GitHub OAuth          |
| 4   | **OpenAI Codex**   | Compatible con ✅ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`        | llave OpenAI          |
| 5   | **Cursor IDE**     | Sólo captura (3)      | `api2.cursor.sh`                                                   | —                                                                            | Cursor OAuth          |
| 6   | **Industrias Zed** | Sólo captura (4)      | `api.zed.dev`                                                      | —                                                                            | Zed OAuth             |
| 7   | **Claude Code**    | Compatible con ✅ (1) | `api.anthropic.com` (optar por participar)                         | `/v1/messages`                                                               | llave Anthropic       |
| 8   | **Código abierto** | Compatible con ✅     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` bajo `/zen/v1` y `/zen/go/v1` | llave API             |
| 9   | **Trae**           | 🔍 investigando       | TBD — ver §8                                                       | —                                                                            | TBD                   |
| 10  | **GHE Copilot**    | Compatible con ✅ (5) | los hosts de tu conexión GHE Copilot                               | mismos caminos que GitHub Copilot                                            | GitHub OAuth          |

La columna de mapeo se verificó enviando cada ruta a través del proxy con servidores falsos, no con las aplicaciones propias de los agentes.

1. Kiro y Claude Code comparten `api.anthropic.com`. Una solicitud cuyo `User-Agent` comienza con `claude-cli/` o `claude-code/` pertenece a Claude Code; cualquier otra solicitud a ese host pertenece a Kiro. Si bien la tarjeta Claude Code no tiene asignación con un objetivo, Claude Code usa las asignaciones de la tarjeta Kiro, por lo que detenerlas para Claude Code requiere borrar ambas tarjetas. La propia [documentación del firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) de Kiro no incluye `api.anthropic.com`; enumera `runtime.<region>.kiro.dev` y `q.<region>.amazonaws.com`, que AgentBridge no intercepta.
2. Solo solicitudes HTTP. Codex prueba primero un WebSocket ; el proxy lo rechaza con `426` y luego Codex usa HTTP para la sesión (leer en la fuente de Codex 0.180.0). Un cuerpo zstd que se expande más allá de 16 MiB no está mapeado.
3. El Cursor IDE habla con `api2.cursor.sh` a través de Connect/gRPC protobuf, que el proxy no lee.
4. El propio proveedor Zed de OmniRoute llama `cloud.zed.dev`, que AgentBridge no intercepta.
5. **Iniciar DNS** no agrega estos hosts a `/etc/hosts` porque el agente no tiene un host fijo. Agregue las entradas usted mismo.

### Pasos del asistente de configuración (por agente)

Cada tarjeta de agente tiene un asistente de configuración de 3 pasos:

1. **Verificar requisitos previos** ¿Se está ejecutando el servidor — ? ¿Certificado de confianza? IDE instalado (detectado automáticamente)?
2. **Habilitar DNS** — Agrega entradas `/etc/hosts` (requiere sudo). Muestra exactamente qué líneas se agregarán.
3. **Modelos de mapas** — Tabla de mapeo de modelos opcional. Se aceptan comodines.

### Detección de agentes

Para los agentes 1 a 8, AgentBridge intenta detectar automáticamente la instalación IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

La detección utiliza rutas específicas del sistema operativo y comprobaciones binarias (por ejemplo, `code --list-extensions | grep github.copilot` para Copilot, `~/.config/antigravity/` para Antigravity).

---

## §5 Seguridad

### Se aplican reglas estrictas

| Regla                             | Solicitud                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | Todos los errores del controlador se desinfectan antes de la respuesta o la entrada al búfer.          |
| **#13** Paso de entorno de Shell  | Las ediciones `/etc/hosts` usan la opción `env` — sin interpolación de cadenas de rutas                |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` es LOCAL_ONLY + SPAWN_CAPABLE — loopback aplicado antes de la autenticación |

### Lista de omisión para hosts sensibles

La lista de omisión garantiza que las instituciones financieras, los proveedores OAuth/SSO y otros hosts confidenciales estén** nunca descifrado** . Su tráfico TLS pasa como un túnel TCP transparente — OmniRoute nunca ve el texto sin formato.

Los patrones de derivación predeterminados incluyen:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (servicios del sistema Apple)

Los patrones de derivación agregados por el usuario se almacenan en la tabla `agent_bridge_bypass` y tienen prioridad sobre todo.

### Enmascaramiento secreto

Se aplica `maskSecrets()` de `src/mitm/maskSecrets.ts` :

- En cada cuerpo de solicitud antes de `TrafficBuffer.push()`
- En cada encabezado antes de iniciar sesión o transmitir

Patrones: tokens de prefijo `sk-`/`ak-`/`pk-`, tokens `Bearer` y tokens genéricos ≥ 40 caracteres.

### Certificado CA ascendente

Cuando se configura `AGENTBRIDGE_UPSTREAM_CA_CERT`, el archivo se lee al inicio. Si la ruta existe pero el archivo es ilegible, AgentBridge registra un error claro y se niega a iniciarse (evita fallas silenciosas TLS en entornos corporativos).

### Limitaciones conocidas

- **El puerto 443 requiere privilegios** : En Linux, AgentBridge necesita `setcap 'cap_net_bind_service=+ep'` en el binario Node o ejecutarlo a través de `authbind`. El asistente de configuración muestra instrucciones específicas del sistema operativo.
- **se requiere reinicio IDE** : Después de la redirección DNS, se debe reiniciar IDE para que la nueva resolución del host surta efecto.
- **Fichas OAuth codificadas** : Algunos agentes (Kiro, Antigravity) almacenan tokens de actualización OAuth localmente. Estos son transparentes para AgentBridge — ve el token de portador en cada solicitud, que se enmascara antes de iniciar sesión.
- **Las interfaces Electron necesitan `NODE_EXTRA_CA_CERTS`** : IDEs cuya interfaz se ejecuta en un tiempo de ejecución Node/Electron incluido ignora el almacén de confianza OS/NSS y debe iniciarse desde un shell con `NODE_EXTRA_CA_CERTS` configurado (ver §3.2). Síntoma cuando falta: el backend IDE se autentica (MITM muestra `200` s) pero UI permanece desconectado.
- **Antigravity 2.25.0 en macOS: el servidor de idiomas no acepta el puente CA** : en un informe sobre Antigravity 2.25.0 (#18016), Go `language_server` falla con `x509: certificate signed by unknown authority` mientras que `security verify-cert` y `curl` aceptan el certificado puente en la misma máquina. El binario lleva una lista de raíces Google incorporada y no tiene ningún indicador para raíces personalizadas. Sus cadenas nombran un campo `ca_cert_path`, pero no se encontró nada que lo establezca. No se conoce ninguna forma compatible para hacer que esa compilación acepte el puente CA, por lo que AgentBridge no puede interceptarlo. No se comprobaron otras versiones Antigravity y otras plataformas.
- **Una asignación no puede apuntar a un proveedor al que llega OmniRoute en el propio host del agente.** : por ejemplo, Codex asignado a un modelo `codex/` (`chatgpt.com`), cuando OmniRoute se ejecuta en la máquina cuyo DNS se redirige. La propia solicitud de OmniRoute luego regresa al proxy. Falla en el certificado. Si OmniRoute se inició con `NODE_EXTRA_CA_CERTS` apuntando al puente CA, la solicitud se realiza o se repite sin fin cuando el modelo que solicita OmniRoute también se asigna. Asigna a un proveedor en otro host.
- **Varias instalaciones del mismo IDE son independientes** : una instalación del sistema (por ejemplo, `/usr/share/antigravity/antigravity`) y una instalación "completa" local del usuario (por ejemplo, `~/AntigravityIDE_Full/antigravity-ide`) son procesos separados con sus propios tiempos de ejecución — Cada uno de ellos debe reiniciarse con el CA inyectado. Identifique cuál se está ejecutando por su ruta binaria antes de reiniciar.
- **La identidad la establece el indicador del sistema del agente, no el modelo enrutado.** : cuando reasigna el modelo de un agente a un proveedor diferente, la respuesta aún afirma la identidad nativa del agente (por ejemplo Antigravity responde "Estoy impulsado por Gemini") porque IDE la inyecta en el indicador del sistema. Confirme el backend real en `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), sin preguntarle al modelo quién es.

---

## §6 Solución de problemas

### Conflicto del puerto 443

Si ya hay otro proceso escuchando en el puerto 443 (servidor web, VPN, etc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

O mueva el otro servicio a un puerto diferente. AgentBridge en sí no puede moverse: la redirección de DNS envía los hosts del agente a `127.0.0.1` pero mantiene el puerto de destino, por lo que el proxy tiene que escuchar en 443. OmniRoute siempre lo inicia allí y `MITM_LOCAL_PORT` no cambia eso.

### Certificado no confiable

Si el IDE muestra errores TLS después de iniciar AgentBridge:

1. Verifique que el certificado esté instalado: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) o `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Algunas aplicaciones mantienen su propio almacén de confianza (Firefox, Chrome en Linux). Ejecute "Trust Cert" nuevamente y verifique la tienda de certificados NSS/Firefox-specific.
3. Reinicie IDE después de confiar en — Las sesiones TLS en vuelo utilizan el estado de confianza anterior.

### IDE cerró sesión / "error de conexión" a pesar de un CA confiable

Síntoma: después de redirigir DNS y confiar en CA, se abre un IDE basado en electrones (por ejemplo, Antigravity)** desconectado** o muestra un error authentication/connection, pero el registro MITM muestra las llamadas de arranque (`loadCodeAssist`, `fetchAvailableModels`,…) que devuelven `200`.

Causa: los IDE** El tiempo de ejecución Node/Electron incluido ignora el almacén de confianza OS** . El backend nativo (un servidor de lenguaje Go) confía en OS CA y se autentica, pero el frontend Electron no — por lo que UI cree que está fuera de línea.

Si el registro del servidor de idiomas (`~/Library/Logs/Antigravity/language_server.log` en macOS) muestra `x509: certificate signed by unknown authority`, el backend rechaza el CA y la solución siguiente no se aplica. Ver limitaciones conocidas en §5.

Solución (ambos pasos): exportar `NODE_EXTRA_CA_CERTS=<ca.crt>`** y reinicie el IDE desde ese shell** , no desde el icono del escritorio. Salir completamente del primer bloqueo singleton de IDE — Electron significa que un segundo lanzamiento solo enfoca el proceso existente y se ignora el nuevo entorno. Véase §3.2. Esto refleja un informe ascendente abierto en el que un agente independiente trabaja a través de un MITM pero la variante IDE falla bajo la misma configuración.

### DNS no propagado

Compruebe que `/etc/hosts` se haya actualizado:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Vaciar la caché DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE no detectado

La detección automática utiliza rutas de instalación comunes. Si la detección falla pero el IDE está instalado:

- Compruebe si el binario IDE está en una ubicación no estándar
- El asistente de configuración aún funciona. La falla de detección — solo significa que la insignia no mostrará la ruta de instalación.

### Errores del controlador (falla la recuperación ascendente)

Si AgentBridge intercepta pero todas las solicitudes fallan:

1. Verifique que al menos un proveedor esté conectado en `/dashboard/providers`
2. Verifique los registros del servidor OmniRoute : `APP_LOG_LEVEL=debug` en `.env`
3. Verifique `OMNIROUTE_BASE_URL` apunte al punto final del enrutador correcto (predeterminado: `http://127.0.0.1:20128`)

---

## §7 referencia API

Todas las rutas son `LOCAL_ONLY` (solo loopback, aplicada antes de la autenticación) y `SPAWN_CAPABLE`. Ver `src/server/authz/routeGuard.ts`.

Ruta base: `/api/tools/agent-bridge/`

| Método              | Camino                                         | Descripción                                                                                                                                 |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Estado global del servidor + por agente detection/status                                                                                    |
| GET                 | `/api/tools/agent-bridge/agents`               | Listar agentes registrados (id, nombre, hosts, viabilidad, estado)                                                                          |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Estado de un agente (configuración de destino, detección + estado almacenado de + )                                                         |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Actualizar `setup_completed` para el agente                                                                                                 |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Ejecute la sonda de detección para el agente (`installed`, `version?`, `path?`)                                                             |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS para agente (`{enabled: boolean}`)                                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Asignaciones de modelos para el agente                                                                                                      |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Reemplazar asignaciones de modelos                                                                                                          |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Restaurar valor predeterminado: eliminar la falsificación del DNS de este agente, borrar sus asignaciones, restablecer su estado (ver §3.6) |
| POST                | `/api/tools/agent-bridge/server`               | servidor Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                         |
| GET                 | `/api/tools/agent-bridge/cert`                 | Estado del certificado (`exists`, `trusted`, `path`)                                                                                        |
| POST                | `/api/tools/agent-bridge/cert`                 | Confía (instala) el MITM root CA                                                                                                            |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Desconfiar (eliminar) la raíz MITM CA — idempotente (ver §3.6)                                                                              |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Regenerar el certificado activo sin cambiar el modelo de certificado (hoja heredada o rotación de CA raíz — consulte §3.1)                  |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Transmita el certificado PEM activo para descargar (`ca.crt` bajo el modelo de CA raíz, `server.crt` en una instalación de hoja heredada)   |
| GET                 | `/api/tools/agent-bridge/bypass`               | Listar patrones de omisión (`default` + `user`)                                                                                             |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Reemplazar al por mayor los patrones de derivación definidos por el usuario; el servidor los lee cuando se inicia                           |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Eliminar un único patrón de omisión definido por el usuario                                                                                 |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autoprueba de canalización de captura (ver §3.6)                                                                                            |
| POST                | `/api/tools/agent-bridge/repair`               | Deshacer el estado huérfano del sistema MITM (ver §3.6)                                                                                     |
| GET                 | `/api/tools/agent-bridge/config`               | Exportar configuración portátil JSON (ver §3.7)                                                                                             |
| POST                | `/api/tools/agent-bridge/config`               | Importar configuración portátil JSON (ver §3.7)                                                                                             |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Configurar la ruta CA ascendente                                                                                                            |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Validar + persiste en la ruta CA ascendente                                                                                                 |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Validar solo (ejecución en seco) una ruta CA ascendente — no persiste                                                                       |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY modo de captura transparente-descifrado — ver `docs/security/MITM-TPROXY-DECRYPT.md` (git; no compilado en `/docs`)                  |

Esquemas OpenAPI completos: `docs/openapi.yaml` → etiqueta `AgentBridge`.

---

## §8 Hoja de ruta

### investigación trae

Trae es un asistente de codificación AI relativamente nuevo. Antes de implementar un controlador:

1. Identifique el binary/extension en los mercados VS Code/ JetBrains o como una aplicación independiente
2. Capture el tráfico con mitmproxy para descubrir hosts API y formas de puntos finales
3. Determinar el mecanismo de autenticación
4. Evalúe go/no-go según la capacidad de descubrimiento TOS y API

Hasta que se complete la investigación, la tarjeta Trae en el tablero muestra una insignia de "Investigando" con un enlace "Informar de viabilidad". El código auxiliar del controlador en `src/mitm/handlers/trae.ts` arroja un error `Not yet implemented` estructurado.

### Agentes pendientes (se requiere MITM — no hay soporte URL base personalizado)

Las siguientes herramientas no admiten URLs base personalizado en sus versiones actuales, lo que convierte MITM en la única ruta de interceptación. Pendiente de evaluación de viabilidad:

- **Windsurf** (Codeium/Cognition)
- **Amperio** (Gráfico fuente)
- **Amazon Q / Kiro CLI** (AWS Bedrock — separado de Kiro IDE)
- **cotrabajo** (escritorio Anthropic )

Nota: GitHub Copilot CLI ≥ v1.0.19 admite el uso de configuración directa `COPILOT_PROVIDER_BASE_URL` — en lugar de MITM para esa herramienta.

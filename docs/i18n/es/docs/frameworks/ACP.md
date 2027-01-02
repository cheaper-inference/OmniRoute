# ACP registry and registered CLI launchers (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute separa el **descubrimiento de CLI**, el **Agent Client Protocol nativo** y
los **adaptadores stdio heredados**. Encontrar un binario instalado no demuestra su
autenticación, compatibilidad con el modelo ni disponibilidad para gestionar un prompt.

El panel usa `GET /api/acp/agents` y `POST /api/acp/agents` para el inventario
y el registro de agentes personalizados. Estas son rutas de administración exclusivamente
locales, no una API pública para iniciar procesos o enviar prompts. El
`AcpManager` interno no se convierte automáticamente en una alternativa de proveedor HTTP.

## Contratos registrados

`config/cli-tools-manifest.json` es la fuente de verdad para los binarios de lanzamiento, argumentos y modos de backend integrados. El registro deriva sus definiciones de ese manifiesto. La detección se almacena en caché durante 60 segundos.

- `acp`: el contrato Gemini lanza `gemini --acp`. La entrada separada Antigravity CLI (`agy`) sondea `agy --version` y lanza `agy acp`. Ambos utilizan ACP JSON-RPC delimitado por nueva línea a través del TypeScript SDK oficial.
- `stdio-adapter`: otros contratos registrados conservan el adaptador heredado de entrada de nueva línea y salida estándar. Un período de inactividad de salida de dos segundos finaliza su respuesta. Este adaptador hace** no** certificar el soporte nativo ACP para aquellos CLIs.

Consulte la documentación de lanzamiento oficial de [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) y [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). El cliente utiliza el [ACP SDK oficial](https://github.com/agentclientprotocol/typescript-sdk) para la inicialización, creación de sesiones, solicitudes de aviso, notificaciones y cancelación.

Las definiciones de agentes personalizados siguen siendo contratos de lanzamiento controlados por el administrador. Registrar un binario y argumentos otorga que procesen los privilegios de ejecución local del usuario del servidor; El registro no es una zona de pruebas. Las sondas de versión aceptan sólo el ejecutable registrado y un indicador de versión reconocida.

## Lanzamiento interno API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` resuelve el ejecutable y los argumentos de la definición registrada y acepta `cwd` y `env` como opciones de inicio. El código de aplicación confiable puede pasar un tercer argumento separado con `httpMcpServers` y una devolución de llamada de actualización de herramienta para una sesión nativa. La concesión predeterminada está vacía. El agente debe anunciar el soporte HTTP MCP antes de recibir cualquier descriptor de servidor en `session/new`. El administrador captura la concesión en el momento del lanzamiento y utiliza los mismos valores para la creación de sesiones. El lanzamiento de Antigravity utiliza `--process-per-session` para dicha subvención.

El niño hereda el mismo sistema operativo, terminal, configuración regional y lista de certificados permitidos que los lanzadores CLI. Los secretos Server/provider no se copian del entorno principal. Las credenciales que necesita el CLI elegido deben pasarse explícitamente o proporcionarse a través de la propia autenticación local de ese CLI. El niño todavía tiene los permisos del sistema de archivos del usuario local y puede leer su propia configuración.

## Ciclo de vida nativo y límites

1. Genere el binario registrado, inicialice ACP y cree una sesión basada en el directorio de trabajo seleccionado. La inicialización tiene un límite de diez segundos.
2. Envíe un mensaje y recopile notificaciones de texto solo para esa sesión. `sendPromptResult` devuelve el texto capturado y el motivo informado en la respuesta RPC del mensaje nativo. `sendPrompt` devuelve texto para cualquiera de los servidores.
3. Utilice una fecha límite inmediata, incluida cualquier inicialización incompleta; el valor predeterminado es 120 segundos. Se rechazan las solicitudes simultáneas en el mismo proceso.
4. Cuando se agote el tiempo de espera nativo, intente `session/cancel` y finalice el proceso. Una ventana limitada de 100 ms permite que la notificación se vacíe antes de finalizar.
5. Cierre el estado de transporte y elimine la sesión cuando falle la inicialización, se cierre la conexión, se cierre el proceso o la persona que llama lo cancele.

Se deniegan las solicitudes de permiso de herramienta. No se anuncian capacidades de sistema de archivos ni de cliente terminal. Estas restricciones no protegen el binario secundario ni reemplazan la configuración de autorización propia de CLI.

Tanto el texto nativo como stdout/stderr heredado retienen como máximo 1 MiB de caracteres, manteniendo la salida más reciente con un aviso de truncamiento. Una estructura de alambre nativa individual está limitada a 2 MiB de bytes antes del análisis SDK. Los búferes se restablecen según el mensaje.

`kill(sessionId)` envía SIGTERM, luego SIGKILL después de cinco segundos si el proceso no ha salido. Los tiempos de espera de avisos heredados liberan a los oyentes y temporizadores, pero dejan la sesión disponible para otro aviso; Las personas que llaman siguen siendo responsables de `kill()` o `killAll()` cuando terminan.

## Eventos e inspección

El administrador emite `stdout`, `stderr` y `exit`, cada uno con `sessionId`. `sessionError` informa un error de transporte desinfectado. El evento `error` de compatibilidad se emite solo cuando tiene un suscriptor, por lo que un binario faltante no puede causar un error EventEmitter no controlado.

La devolución de llamada de actualización de la herramienta opcional observa las notificaciones `tool_call` y `tool_call_update` para el turno actual de la sesión de origen. Cada actualización lleva la llamada de herramienta ID y puede incluir datos de resultados o errores. El trabajador realiza la llamada a la herramienta y recibe su resultado directamente. Trate todas las cargas útiles observadas como datos que no son de confianza.

- `getSession(sessionId)` devuelve una sesión administrada o `undefined`.
- `getActiveSessions()` excluye sesiones detenidas o detenidas.
- `sendInput(sessionId, input)` está disponible sólo para un adaptador heredado en vivo; ACP nativo rechaza la entrada sin formato para proteger su flujo JSON-RPC.
- `killAll()` finaliza cada sesión administrada por esa instancia.

## Límites de validación

Los fixtures deterministas cubren el protocolo de enlace nativo, la salida de texto, los permisos
rechazados, la cancelación, los prompts simultáneos, los fallos de inicialización, la finalización
del proceso, los límites de salida y el aislamiento de secretos. Las regresiones existentes de
búferes y listeners heredados siguen cubiertas. Estas pruebas no demuestran un inicio de sesión
activo en Gemini ni una inferencia correcta del proveedor; para ello se requiere una prueba de humo
autorizada por separado en el entorno de destino.

## Documentación relacionada

- [Protocolos de agentes](./AGENT_PROTOCOLS_GUIDE.md)
- [Contratos de inicio de CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Herramientas de CLI](../reference/CLI-TOOLS.md)
- [Servidor A2A](./A2A-SERVER.md)
- [Agentes en la nube](./CLOUD_AGENT.md)

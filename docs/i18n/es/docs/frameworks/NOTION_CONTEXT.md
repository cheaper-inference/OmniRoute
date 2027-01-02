# Notion Context Source (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Fuente de referencia:** `src/lib/notion/api.ts` (cliente REST), `src/lib/db/notion.ts`
> (persistencia del token), `open-sse/mcp-server/tools/notionTools.ts` (6 herramientas MCP),
> `src/app/api/settings/notion/route.ts` (API de configuración). El registro de herramientas y la
> vinculación de ámbitos se encuentran en `open-sse/mcp-server/server.ts`.

## Qué es

OmniRoute puede conectarse a un espacio de trabajo de **Notion** como **fuente de contexto**:
una base de conocimiento de lectura/escritura a la que los agentes acceden mediante el servidor
MCP integrado. Una vez configurado un token de integración de Notion, las herramientas MCP
permiten que un LLM busque páginas y bases de datos, lea el contenido de las páginas y los árboles
de bloques, consulte bases de datos con filtros y criterios de ordenación, y añada nuevos bloques;
todo ello a través de OmniRoute (con reintentos, tiempo de espera y clasificación de errores),
de modo que el modelo nunca acceda directamente a la API de Notion.

La integración es un contenedor ligero y robusto sobre la API REST oficial de Notion
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). El cliente
(`src/lib/notion/api.ts`) añade:

- **Reintentos con espera exponencial** (hasta 3 intentos) para `429` y `5xx`.
- **Tiempo de espera de solicitud de 55 segundos** mediante `AbortController`.
- **Clasificación tipada de errores**: `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, respeta las indicaciones
  de `retry after`), `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Saneamiento de mensajes** que elimina fragmentos similares a trazas de pila antes de mostrarlos.

## Configuración

Hay** sin variable de entorno** para el token Notion — se almacena en la tabla SQLite `key_value` (espacio de nombres `notion`, clave `integration_token`) a través de `src/lib/db/notion.ts`. Configurarlo desde el** Fuentes de contexto** pestaña del panel de Endpoint (hermano de `ObsidianSourceCard`, `NotionSourceCard`), o mediante la configuración REST API.

> [!NOTE]
> La ficha es una** token de integración interna Notion** . Cree una integración en <https://www.notion.com/my-integrations> y luego comparta el pages/databases al que desea que acceda OmniRoute con esa integración (el modelo de permisos de Notion se basa en recursos compartidos, no en todo el espacio de trabajo).

### Configurar a través de REST

```bash
# Save + validate the integration token (POST validates by issuing a test search)
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token":"ntn_xxx"}'

# Check connection status
curl http://localhost:20128/api/settings/notion

# Disconnect (clears the stored token)
curl -X DELETE http://localhost:20128/api/settings/notion
```

Los tres métodos requieren autenticación en el panel de control (`isAuthenticated`). En `POST`, OmniRoute primero ejecuta una búsqueda de prueba de 1 resultado con el nuevo token. Si Notion lo rechaza o no se puede contactar con él, la llamada falla con `400` y el token ya guardado permanece en su lugar. Luego, un token válido reemplaza al guardado; si no se puede almacenar, la llamada falla con `500`.

## herramientas MCP (6)

Definido en `open-sse/mcp-server/tools/notionTools.ts`. El token se resuelve en el momento de la llamada mediante `getNotionToken()`; si no hay ninguno configurado, la herramienta arroja `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Herramienta                  | Alcance        | Descripción                                                                                         |
| ---------------------------- | -------------- | --------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Busque páginas y bases de datos mediante consulta de texto (devuelve títulos, IDs, URLs). Paginado. |
| `notion_get_page`            | `read:notion`  | Obtenga contenido y metadatos de una página por su ID.                                              |
| `notion_list_block_children` | `read:notion`  | Enumera todos los bloques secundarios de un bloque o página (el árbol de bloques). Paginado.        |
| `notion_query_database`      | `read:notion`  | Consulta una base de datos con `filter` + `sorts` opcional (formato Notion API ). Paginado.         |
| `notion_get_database`        | `read:notion`  | Obtener el schema/metadata de una base de datos mediante ID.                                        |
| `notion_append_blocks`       | `write:notion` | Agregue bloques secundarios a un bloque o página existente (máximo 100 bloques por solicitud).      |

### Parámetros de entrada

- `notion_search` — `query` (1–500 caracteres), `pageSize` (1–100, predeterminado 20), `startCursor` (opcional).
- `notion_get_page` — `pageId` (hexadecimal de 32 caracteres o UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, predeterminado 50), `startCursor` (opcional).
- `notion_query_database` — `databaseId`, `filter` (opcional, formato de filtro Notion ), `sorts` (matriz opcional), `pageSize` (1–100, predeterminado 50), `startCursor` (opcional).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (matriz de objetos de bloque), `after` (posición opcional).

### Alcances

Las herramientas de lectura requieren `read:notion` y la herramienta de escritura requiere `write:notion`. Los alcances son aplicados por `withScopeEnforcement()` en `open-sse/mcp-server/server.ts` cuando `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, y siempre para una persona que llama HTTP/SSE cuya clave API carece `manage`/`admin`; Los alcances permitidos de la persona que llama provienen de `OMNIROUTE_MCP_SCOPES` (separados por comas) o del contexto de alcance de la clave API autenticada. Consulte [MCP-SERVER.md](./MCP-SERVER.md) para ver el modelo de alcance completo.

## Endpoints

| Método   | Ruta                   | Propósito                                 |
| -------- | ---------------------- | ----------------------------------------- |
| `GET`    | `/api/settings/notion` | Devuelve `{ connected, hasToken }`.       |
| `POST`   | `/api/settings/notion` | Guarda y valida el token de integración.  |
| `DELETE` | `/api/settings/notion` | Desconecta (elimina el token almacenado). |

> Estas son rutas de configuración del panel. **No existe ningún endpoint proxy
> público `/v1` de Notion**; se accede a Notion exclusivamente mediante las herramientas MCP anteriores.

## Casos de uso

- **Respuestas basadas en conocimiento** — permite que un agente use `notion_search` en el espacio de trabajo y
  `notion_get_page` con el resultado principal antes de responder, para que las respuestas citen documentación interna real.
- **Flujos de trabajo respaldados por bases de datos** — usa `notion_query_database` en una base de datos de tareas/CRM con
  filtros y criterios de ordenación, y después resume o clasifica las filas.
- **Escritura/registro** — usa `notion_append_blocks` para añadir notas de reuniones, resúmenes
  de ejecuciones o resultados del agente a una página existente (solo anexado; sin ediciones destructivas).
- **Exploración de la estructura** — usa `notion_list_block_children` para recorrer el árbol de bloques de una página,
  o `notion_get_database` para descubrir el esquema de propiedades de una base de datos antes de consultarla.

## Relacionado

- [Servidor MCP](./MCP-SERVER.md) — transportes, aplicación del ámbito e inventario completo de herramientas.
- [Fuente de contexto de Obsidian](./OBSIDIAN_CONTEXT.md) — la otra fuente de contexto integrada.
- [Sistema de memoria](./MEMORY.md) — memoria conversacional persistente (capa de contexto
  complementaria, inyectada automáticamente en lugar de obtenerse mediante herramientas).

# Notion Context Source (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Fonte da verdade:** `src/lib/notion/api.ts` (cliente REST), `src/lib/db/notion.ts`
> (persistência do token), `open-sse/mcp-server/tools/notionTools.ts` (6 ferramentas MCP),
> `src/app/api/settings/notion/route.ts` (API de configurações). O registro das ferramentas e a
> configuração dos escopos ficam em `open-sse/mcp-server/server.ts`.

## O que é

O OmniRoute pode se conectar a um workspace do **Notion** como uma **fonte de contexto** — uma base
de conhecimento de leitura/gravação que os agentes acessam por meio do servidor MCP integrado.
Depois que um token de integração do Notion é configurado, as ferramentas MCP permitem que um LLM
pesquise páginas e bancos de dados, leia o conteúdo de páginas e árvores de blocos, consulte bancos
de dados com filtros/ordenações e acrescente novos blocos — tudo intermediado pelo OmniRoute (com
nova tentativa, tempo limite e classificação de erros), para que o modelo nunca acesse diretamente
a API do Notion.

A integração é um wrapper enxuto e robusto sobre a API REST oficial do Notion
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). O cliente
(`src/lib/notion/api.ts`) adiciona:

- **Novas tentativas com recuo exponencial** (até 3 tentativas) para `429` e `5xx`.
- **Tempo limite de solicitação de 55 segundos** por meio de `AbortController`.
- **Classificação tipada de erros** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, respeita as indicações de
  `retry after`), `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Sanitização de mensagens** que remove fragmentos semelhantes a rastreamentos de pilha antes
  de exibi-las.

## Configurar

Há** nenhuma variável de ambiente** para o token Notion — é armazenado na tabela SQLite `key_value` (namespace `notion`, chave `integration_token`) via `src/lib/db/notion.ts`. Configure-o a partir do** Fontes de contexto** guia do painel do Endpoint (irmão do `ObsidianSourceCard` `NotionSourceCard`) ou por meio das configurações REST API.

> [!NOTE]
> O token é um** token de integração interna Notion** . Crie uma integração em <https://www.notion.com/my-integrations> e compartilhe o pages/databases que você deseja que OmniRoute acesse com essa integração (o modelo de permissão do Notion é baseado em compartilhamento, não em todo o espaço de trabalho).

### Configurar via REST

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

Todos os três métodos requerem autenticação de painel (`isAuthenticated`). Em `POST`, OmniRoute primeiro executa uma pesquisa de teste de 1 resultado com o novo token. Se Notion recusar ou não puder ser contatado, a chamada falhará com `400` e o token já salvo permanecerá no lugar. Um token válido substitui o salvo; se não puder ser armazenado, a chamada falhará com `500`.

## ferramentas MCP (6)

Definido em `open-sse/mcp-server/tools/notionTools.ts`. O token é resolvido no momento da chamada via `getNotionToken()`; se nenhum estiver configurado, a ferramenta lança `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Ferramenta                   | Escopo         | Descrição                                                                                        |
| ---------------------------- | -------------- | ------------------------------------------------------------------------------------------------ |
| `notion_search`              | `read:notion`  | Pesquise páginas e bancos de dados por consulta de texto (retorna títulos, IDs, URLs). Paginado. |
| `notion_get_page`            | `read:notion`  | Obtenha o conteúdo e os metadados de uma página pelo seu ID.                                     |
| `notion_list_block_children` | `read:notion`  | Lista todos os blocos filhos de um bloco ou página (a árvore de blocos). Paginado.               |
| `notion_query_database`      | `read:notion`  | Consulte um banco de dados com `filter` + `sorts` opcional (formato Notion API ). Paginado.      |
| `notion_get_database`        | `read:notion`  | Obtenha o schema/metadata de um banco de dados por ID.                                           |
| `notion_append_blocks`       | `write:notion` | Anexe os filhos do bloco a um bloco ou página existente (máximo de 100 blocos por solicitação).  |

### Parâmetros de entrada

- `notion_search` — `query` (1–500 caracteres), `pageSize` (1–100, padrão 20), `startCursor` (opcional).
- `notion_get_page` — `pageId` (hexadecimal de 32 caracteres ou UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, padrão 50), `startCursor` (opcional).
- `notion_query_database` — `databaseId`, `filter` (opcional, formato de filtro Notion ), `sorts` (matriz opcional), `pageSize` (1–100, padrão 50), `startCursor` (opcional).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (matriz de objetos de bloco), `after` (posição opcional).

### Escopos

As ferramentas de leitura requerem `read:notion` e a ferramenta de gravação requer `write:notion`. Os escopos são aplicados por `withScopeEnforcement()` em `open-sse/mcp-server/server.ts` quando `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, e sempre para um chamador HTTP/SSE cuja chave API não possui `manage`/`admin`; os escopos permitidos do chamador vêm de `OMNIROUTE_MCP_SCOPES` (separados por vírgula) ou do contexto de escopo da chave API autenticada. Consulte [MCP-SERVER.md](./MCP-SERVER.md) para obter o modelo de escopo completo.

## Endpoints

| Método   | Caminho                | Finalidade                              |
| -------- | ---------------------- | --------------------------------------- |
| `GET`    | `/api/settings/notion` | Retorna `{ connected, hasToken }`.      |
| `POST`   | `/api/settings/notion` | Salva e valida o token de integração.   |
| `DELETE` | `/api/settings/notion` | Desconecta (remove o token armazenado). |

> Estas são rotas de configurações do dashboard. **Não há um endpoint público de proxy
> do Notion em `/v1`** — o Notion é acessado exclusivamente pelas ferramentas MCP acima.

## Casos de uso

- **Respostas fundamentadas em conhecimento** — permita que um agente use `notion_search` no workspace e
  `notion_get_page` no principal resultado antes de responder, para que as respostas citem documentos internos reais.
- **Fluxos de trabalho baseados em banco de dados** — use `notion_query_database` em um banco de dados de tarefas/CRM com
  filtros + ordenações e, em seguida, resuma ou faça a triagem das linhas.
- **Gravação / registro** — use `notion_append_blocks` para anexar notas de reuniões, resumos de
  execuções ou a saída do agente a uma página existente (somente anexação; sem edições destrutivas).
- **Exploração da estrutura** — use `notion_list_block_children` para percorrer a árvore de blocos de uma página
  ou `notion_get_database` para descobrir o esquema de propriedades de um banco de dados antes de consultá-lo.

## Relacionado

- [Servidor MCP](./MCP-SERVER.md) — transportes, aplicação de escopo e inventário completo de ferramentas.
- [Fonte de contexto do Obsidian](./OBSIDIAN_CONTEXT.md) — a outra fonte de contexto integrada.
- [Sistema de memória](./MEMORY.md) — memória conversacional persistente (camada de contexto
  complementar, injetada automaticamente em vez de obtida por ferramentas).

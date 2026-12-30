# Skills Framework (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Fonte da verdade:** `src/lib/skills/` e `src/app/api/skills/`

OmniRoute expõe uma estrutura extensível de competências que permite aos modelos de linguagem (e operadores) compor recursos reutilizáveis — desde leituras do sistema de ficheiros e pedidos HTTP até à execução de código em sandbox e competências de mercado com curadoria.

Uma habilidade é uma unidade de trabalho versionada e definida pelo esquema. OmniRoute pode injetar competências como definições de ferramentas em pedidos de saída, intercetar chamadas de ferramentas devolvidas do modelo, executar o manipulador correspondente e, em pedidos sem streaming com o loop de ferramentas de propriedade do servidor ativado, alimentar o resultado de volta para o modelo para que a conversa possa continuar (consulte [Streaming e loop de ferramentas de propriedade do servidor](#streaming-and-the-server-owned-tool-loop) ). O modelo nunca vê a implementação — apenas a interface da ferramenta.

---

## Habilidades do Agente vs Habilidades Omni

OmniRoute tem dois sistemas de competências distintos, mas complementares:

| Dimensão                  | **Competências Omni** (este documento)                                      | **Competências do Agente**                                                                        |
| :------------------------ | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Finalidade                | injeção de ferramentas LLM execução em sandbox +                            | catálogo SKILL.md para os agentes externos descobrirem e consumirem                               |
| Fonte da verdade          | mercado `src/lib/skills/` +                                                 | diretório `src/lib/agentSkills/` + `skills/`                                                      |
| Modo de tempo de execução | Injetado em pedidos de saída, executado em eventos de chamada de ferramenta | Terminais de descoberta estático do catálogo + REST/MCP/A2A                                       |
| Quem usa                  | O próprio OmniRoute (routing combinado, chamadas LLM de entrada)            | Agentes externos, clientes MCP, orquestradores A2A                                                |
| Contagem                  | Variável (orientado para o mercado)                                         | 45 entradas de catálogo (23 API + 21 CLI + 1 configuração)                                        |
| Formatar                  | `SkillDefinition` com esquema de ferramenta manipulador +                   | corpo de marcação `SKILL.md` frontmatter +                                                        |
| Descoberta                | ferramentas `/api/skills/*` REST + `omniroute_skills_*` MCP                 | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP ferramentas + A2A `list-capabilities` |

**Competências Omni** são o mecanismo de execução — definem o que OmniRoute _pode fazer_ quando um LLM invoca uma ferramenta.

**Competências do Agente** são o catálogo de documentação — explicam aos agentes externos _como usar_ OmniRouteREST API e CLI, com ficheiros SKILL.md estruturados que podem ser alimentados directamente nos prompts do agente.

Para o catálogo de Habilidades do Agente, gerador, ferramentas MCP e habilidade A2A, consulte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Conceitos

### Fontes de competências

Três fontes de competências coexistem no mesmo registo:

1. **Competências integradas** (`src/lib/skills/builtins.ts`) — fornecido com OmniRoute. Cubra os casos comuns:
   - `file_read`, `file_write` — espaço de trabalho sandbox por chave API em `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — saída HTTP através de `safeOutboundFetch` com `guard: "public-only"`
   - fornecedor de pesquisa conectável `web_search` — com cache (`executeWebSearch`)
   - `eval_code` — Execução `node` ou `python` em sandbox do Docker
   - Comando shell `execute_command` — em área restrita do Docker
2. **SkillsMP** (o OmniRoute Marketplace) — obtido a partir de `https://skillsmp.com/api/v1/skills/search`. Requer `skillsmpApiKey` em Definições.
3. **SkillsSH** (catálogo da comunidade `skills.sh` ) — obtido a partir de `https://skills.sh/api/search`. Não é necessária autenticação; conteúdo SKILL.md extraído do GitHub raw.

Um único "fornecedor activo" controla a partir de que catálogo as instalações do painel (`src/lib/skills/providerSettings.ts`). Mude para baixo** Configurações memória e competências →** . Padrão: `skillsmp`.

### Identidade de Habilidade

As habilidades são digitadas por `name@version` no registo na memória (`src/lib/skills/registry.ts`). A versão deve ser semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` compreende as restrições `^`, `~`, `>`, `>=`, `<`, `<=`, `==` e de correspondência exacta.

### Modo de habilidade

Cada habilidade possui um modo de tempo de execução que controla quando é injetada:

| Modo   | Comportamento                                                                                         |
| ------ | ----------------------------------------------------------------------------------------------------- |
| `on`   | Sempre injetado como definição de ferramenta                                                          |
| `off`  | Nunca injetado, nunca executável                                                                      |
| `auto` | Pontuado em relação ao pedido recebido; injectado apenas se a pontuação ≥ `AUTO_MIN_SCORE` (padrão 3) |

`auto` é o padrão para as skills instaladas no marketplace. `enabled=true` e `mode="off"` juntos significam "registado, mas inativo" — alternar `enabled` através da coluna herdada também prejudica `mode` para que os caminhos de código mais antigos permaneçam consistentes (`src/app/api/skills/[id]/route.ts`).

As competências são injetadas apenas em pedidos em que OmniRoute é executado sem streaming, pelo que um pedido com `"stream": true` normalmente não recebe nenhuma, seja qual for o modo. Consulte [Streaming e o loop de ferramentas de propriedade do servidor](#streaming-and-the-server-owned-tool-loop).

### Estado (execuções)

As execuções de habilidades são rastreadas na tabela `skill_executions` com os seguintes estados (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache de registo

`SkillRegistry` é um singleton com uma cache TTL de 60 segundos (`registry.ts:14`). `loadFromDatabase()` é idempotente e desduplica as chamadas simultâneas através de `pendingLoad`. Qualquer escrita (`register`/`unregister`/`unregisterById`) invalida a cache. Procure versões via `getSkillVersions(name)` e `resolveVersion(name, constraint)`.

### Injeção com reconhecimento de prestador

`injectSkills()` em `src/lib/skills/injection.ts` é o ponto de entrada que transforma as competências registadas em definições de ferramentas específicas do fornecedor:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

O nome da ferramenta é codificado como `name@version` para que o manipulador possa escolher a versão correta quando o modelo a chama de volta.

### Pontuação AUTO

Quando `mode="auto"`, cada habilidade candidata é pontuada em relação ao contexto do pedido (`scoreAutoSkill()` em `injection.ts`):

| Sinal                                                                       | Pontos        |
| --------------------------------------------------------------------------- | ------------- |
| O nome da habilidade aparece literalmente no contexto                       | +6            |
| Cada token de nome corresponde a um token de contexto                       | +2            |
| Cada substring de tag corresponde ao contexto                               | +3            |
| Cada token de descrição corresponde ao contexto                             | +1            |
| O motivo em segundo plano corresponde a um token de nome                    | + 2 por token |
| O motivo em segundo plano corresponde a uma etiqueta                        | + 2 por token |
| A dica do fornecedor nas etiquetas corresponde ao fornecedor da solicitação | +2 / −2       |

As principais habilidades `AUTO_MAX_SKILLS = 5` com `score >= AUTO_MIN_SCORE = 3` são injetadas. Os empates são desfeitos por `installCount` (desc) e depois pelo nome alfabético (`injection.ts:225-235`).

### Interceção de chamada de ferramenta

`handleToolCallExecution()` em `src/lib/skills/interception.ts` é invocado pelo manipulador de chat depois de o upstream devolver uma resposta de chamada de ferramenta:

1. `extractToolCalls()` lê formas específicas do fornecedor (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Os aliases de ferramentas integradas (por exemplo, `omniroute_web_search` → `web_search`) são resolvidos em primeiro lugar. Os manipuladores integrados são executados em linha.
3. Qualquer outra coisa passa por `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Os resultados são agrupados de volta na resposta: uma matriz `tool_results` nas conclusões do chat, os itens `function_call_output` nas respostas API e os blocos de texto simples do assistente nas mensagens Anthropic, porque Anthropic aceita blocos `tool_result` apenas nas mensagens do utilizador. A exceção é `omniroute_web_search`, que se transforma num par `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` no contexto de execução pode ser definido como `false` para permitir apenas a interceção integrada (utilizada por caminhos de pedido que desativam explicitamente os manipuladores definidos pelo utilizador).

### Streaming e o loop de ferramentas de propriedade do servidor

As competências e as ferramentas de memória integradas são injetadas apenas nos pedidos que OmniRoute executa sem streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute interceta as chamadas de ferramentas apenas no caminho que não é de streaming, e um cliente de streaming executa as suas próprias ferramentas, pelo que um pedido com `"stream": true` não recebe ferramentas injetadas e nunca recebe uma ferramenta que não declarou. A exceção é um cliente API de respostas de streaming ou um cliente Claude encaminhado para Cursor, que declara uma ferramenta `web_search` OmniRoute substitui pelo seu próprio substituto: OmniRoute executa este pedido sem streaming e reproduz a resposta final como SSE (`open-sse/handlers/chatCore.ts`), pelo que segue as regras de não streaming abaixo. Um agente de streaming que necessite de competências ou de memória pode chamá-los através do MCP, com as ferramentas `omniroute_skills_*` (consulte [Ferramentas MCP](#mcp-tools) ) e as ferramentas `omniroute_memory_*`.

Num pedido sem streaming, o que acontece depois de o modelo chamar uma habilidade injetada depende do sinalizador de recurso `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), que está desativado por defeito:

- **Sinalizador desativado (padrão).** OmniRoute executa a habilidade e adiciona o resultado à resposta, como descrito em [Tool Call Interception](#tool-call-interception), mas não volta a chamar o modelo, pelo que o modelo nunca vê o resultado. Nas conclusões de chat, a resposta ainda termina com a chamada da ferramenta do modelo (`finish_reason: "tool_calls"`) e carrega a saída em `tool_results`. Para continuar, o próprio cliente deve enviar o resultado de volta.
- **Bandeira ligada.** Para conclusões de chat (`/v1/chat/completions`) e mensagens Anthropic (`/v1/messages`), OmniRoute envia os resultados da habilidade de volta para o modelo e devolve a resposta seguinte do modelo (`src/lib/skills/serverOwnedToolLoop.ts`). Faz no máximo 3 chamadas de acompanhamento (`MAX_FOLLOW_UPS`) num orçamento de 120 segundos (`LOOP_BUDGET_MS`). O ciclo pára mais cedo e a resposta carrega os resultados de competências recolhidos até ao momento, quando o modelo também chama uma ferramenta declarada pelo cliente, quando a saída da ferramenta atinge o seu limite de tamanho ou quando a contagem de acompanhamento ou o orçamento de tempo se esgota.

O ciclo é executado apenas para estes dois APIs. Nunca é executado para pedidos de streaming ou para Respostas API (`/v1/responses`), independentemente do que o sinalizador diz (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). A execução em pedidos de streaming é rastreada em [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Docker

Os caminhos de código não incorporados (`eval_code`, `execute_command`) são executados dentro do Docker através de `SandboxRunner` (`src/lib/skills/sandbox.ts`). Cada contentor é iniciado com:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (quando readOnly=true)
```

Predefinições (`SandboxRunner.DEFAULT_CONFIG`):

| Campo            | Predefinição    | Notas                                                  |
| ---------------- | --------------- | ------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0,1 CPU) | Dividido por 1000 antes de ser transmitido a `--cpus`  |
| `memoryLimit`    | 256 MB          | Limite rígido                                          |
| `timeout`        | 30000 ms        | Terminação normal via `SIGTERM` + `docker kill`        |
| `networkEnabled` | `false`         | Converte-se em `--network none`                        |
| `readOnly`       | `true`          | FS raiz só de leitura; `/tmp` e `/workspace` são tmpfs |

`SandboxRunner.kill(id)` e `killAll()` são disponibilizados para o encerramento; os contentores em execução são monitorizados em `runningContainers: Map<string, ChildProcess>`.

### Variáveis de ambiente da sandbox

Configuradas através de `process.env` em `src/lib/skills/builtins.ts`:

| Variável de ambiente              | Predefinição     | Finalidade                                                                                  |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limite para `file_read` e `file_write`                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limite para o corpo da resposta de `http_request`                                           |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limite para stdout/stderr devolvido ao autor da chamada                                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Tempo limite predefinido para comandos em sandbox; limitado a 60 s                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Controlo principal de saída. Defina como `1` ou `true` para permitir a ativação por chamada |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (ver abaixo)     | Lista, separada por vírgulas, de imagens Docker permitidas                                  |

Imagens permitidas por predefinição: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Quaisquer adições através de `SKILLS_ALLOWED_SANDBOX_IMAGES` são combinadas com as predefinições; imagens desconhecidas são rejeitadas por `normalizeImage()`.

> Nota: não existe uma variável de ambiente `SKILLS_EXECUTION_TIMEOUT_MS` separada. O tempo limite do processador fora da sandbox está definido diretamente como 30 s em `SkillExecutor` (`executor.ts:13`), mas pode ser substituído em tempo de execução através de `skillExecutor.setTimeout(ms)`.

### Isolamento do espaço de trabalho

`file_read` e `file_write` resolvem todos os caminhos relativamente a um espaço de trabalho por chave de API em `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. O atravessamento de caminhos (`..`) e os segmentos proibidos (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) são rejeitados antes de qualquer E/S em disco.

### Reforço de segurança HTTP

`http_request` (`builtins.ts:257`):

- Lista de métodos permitidos: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Cabeçalhos de saída bloqueados: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirecionamentos desativados (`allowRedirect: false`)
- Encaminhado através de `safeOutboundFetch` com `guard: "public-only"` (intervalos privados/de loopback bloqueados)
- Resposta truncada em `SKILLS_MAX_HTTP_RESPONSE_BYTES`; o cliente recebe `truncated: true`

---

## Armazenamento

O esquema encontra-se em duas migrações:

- `src/lib/db/migrations/016_create_skills.sql` — tabelas base `skills` e `skill_executions`, com índices em `(api_key_id, name)` e `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — adiciona `mode`, `source_provider`, `tags` (JSON), `install_count` a `skills`.

`skill_executions.status` é restringido ao nível da base de dados: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Todos os endpoints residem em `src/app/api/skills/`. Os terminais de gestão (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) requerem** autenticação de gestão** via `requireManagementAuth()`. Os fluxos marketplace/install utilizam o `isAuthenticated()` mais leve (chave de sessão ou API ).

| Ponto final | Método | Finalidade |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listar as habilidades registadas. Suporta `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginação |
| `/api/skills/[id]` | PUT | Atualizar `enabled` ou `mode` |
| `/api/skills/[id]` | DELETE | Cancelar registo por ID |
| `/api/skills/install` | POST | Instalar uma habilidade personalizada (esquema + do código do manipulador) |
| `/api/skills/marketplace` | GET | Pesquisar no catálogo SkillsMP (retorna padrões populares quando `q` está vazio) |
| `/api/skills/marketplace/install` | POST | Instale uma skill SkillsMP (requer o fornecedor ativo = `skillsmp`) |
| `/api/skills/skillssh` | GET | Pesquise no catálogo skills.sh (`?q=&limit=`, limitado a 100) |
| `/api/skills/skillssh/install` | POST | Instale uma skill skills.sh (requer o fornecedor ativo = `skillssh`) |
| `/api/skills/executions` | GET | Histórico de execução paginado (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Executar uma competência registada ad hoc |

O endpoint `POST /api/skills/executions` retorna HTTP `503` com `{ error: "Skills execution is disabled..." }` quando `settings.skillsEnabled === false` (`executor.ts:42-45`). Os operadores podem acionar a chave mestre de** Configurações → AI** .

### Exemplo: instalar uma habilidade personalizada

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

A string `handlerCode` é um** pesquisa de nome de manipulador** — não é código executável. O executor mapeia através de `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). As instalações do Marketplace armazenam o texto `SKILL.md` neste campo: quando o modelo chama tal ferramenta, OmniRoute devolve esse texto como resultado da ferramenta, com até 32.000 caracteres e com um aviso quando foi truncado. A fonte arbitrária fornecida pelo utilizador não é avaliada e não é executado qualquer código de um mercado.

---

## Ferramentas MCP

Quatro ferramentas MCP encapsulam a interface de competências (`open-sse/mcp-server/tools/skillTools.ts`). São registadas automaticamente quando o servidor MCP arranca.

| Ferramenta                    | Descrição                                                            |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | Lista competências; filtros opcionais: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Ativa/desativa uma competência através de `skillId`                  |
| `omniroute_skills_execute`    | Executa uma competência com um payload de entrada                    |
| `omniroute_skills_executions` | Histórico de execuções recentes (predefinição: 50, máximo: 100)      |

Consulte [MCP-SERVER.md](./MCP-SERVER.md) para obter informações sobre a configuração do transporte e as atribuições de âmbito.

---

## Adicionando uma nova skill integrada

1. **Defina o manipulador** em `src/lib/skills/builtins.ts`. Assinatura: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Caminho do código em sandbox?** Ligue para a `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Utilize `normalizeImage()` na lista de permissões.
3. **Caminho do sistema de ficheiros?** Passe sempre pelo `resolveWorkspacePath(input, context)` antes de tocar no disco.
4. **Chamada de rede?** Utilize `safeOutboundFetch` com `guard: "public-only"`; limpar cabeçalhos via `sanitizeHeaders()`.
5. **Registar** adicionando a entrada a `builtinSkills`.
6. **Aliases de ferramenta integrados** (opcional) em `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) se o modelo upstream emitir um nome diferente.
7. **Testes** em `src/lib/skills/__tests__/` (Vitest).

---

## Adicionar uma Competência Personalizada (Não Incorporada)

1. Registe o processador no arranque do processo:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Insira a competência através de `POST /api/skills/install` (o campo `handlerCode` tem de corresponder ao nome do processador registado).
3. Altere `mode` para `on` ou `auto` através de `PUT /api/skills/[id]`.

---

## Sugestões Operacionais

- **Interruptor principal:** `settings.skillsEnabled = false` bloqueia todas as execuções e devolve HTTP `503` em `/api/skills/executions`. O registo continua a ser carregado.
- **Restrinja o tráfego de saída:** mantenha `SKILLS_SANDBOX_NETWORK_ENABLED` por definir (predefinição) para um isolamento completo da sandbox. A opção `networkEnabled: true` por chamada continua a exigir a permissão principal.
- **Permita imagens específicas:** defina `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` para expandir a lista de permissões.
- **Audite as execuções:** `/dashboard/skills/executions` e `omniroute_skills_executions` consultam ambos `skill_executions`. As execuções bem-sucedidas incluem `durationMs`; as falhas incluem `errorMessage`.
- **Invalidação da cache:** chame `skillRegistry.invalidateCache()` após edições manuais da base de dados; caso contrário, aguarde 60 s.
- **Espaço de trabalho anónimo:** quando `apiKeyId` está vazio, todas as chamadas são associadas por hash ao mesmo espaço de trabalho `"anonymous"` — o código que tenha em conta a partilha deve fornecer sempre uma chave real.

---

## Ciclo de vida de execução (v3.8.16 +)

O `SkillExecutor` (`src/lib/skills/executor.ts`) é um** único** que gere cada invocação de habilidade. Compreender o seu ciclo de vida é fundamental para depurar tempos limite, novas tentativas e estado de execução.

### O ciclo de vida de 5 fases

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Configuração padrão

| Definição | Predefinição      | Configurável via               |
| --------- | ----------------- | ------------------------------ |
| `timeout` | `30000` (30 anos) | `skillExecutor.setTimeout(ms)` |

> **Importante** : O executor é um singleton — que chama `setTimeout()` e afecta todas as invocações subsequentes a nível global. Os tempos limite por habilidade não são atualmente suportados; se precisar de tempos limite diferentes por habilidade, envie processos separados ou bifurque o executor.

### Valores de estado

De `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : O estado `TIMEOUT` é definido no enum, mas é** na verdade não foi escrito no DB** pela implementação actual do executor — timeouts aparece como `ERROR` com a mensagem `"Skill execution timed out"`. A enumeração de estado está reservada para uso futuro.

### Inspecionando Execuções

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Repetir comportamento

O executor não tenta novamente. O seu método `execute()` faz uma única tentativa. `maxRetries` é ainda um campo de configuração da habilidade (`SkillConfigSchema` em `src/lib/skills/schemas.ts`, `3` default ), mas o executor não o lê.

Por enquanto, as novas tentativas devem ser implementadas dentro do próprio manipulador de habilidades. As competências incorporadas são registadas no executor (por exemplo, `registerBuiltinSkills(executor)`); qualquer manipulador que registe pode agrupar o seu próprio ciclo de nova tentativa:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode em Detalhe

O enum `SkillMode` (`src/lib/skills/types.ts`) controla **quando e como** as skills são invocadas:

```ts
enum SkillMode {
  AUTO = "auto", // O LLM decide quando chamar a skill
  MANUAL = "manual", // Invocada apenas mediante um pedido explícito do utilizador
  HYBRID = "hybrid", // Pontuação AUTO + substituição manual
}
```

> **Nota**: A base de código define `SkillMode` (AUTO/MANUAL/HYBRID), enquanto o campo `Skill.mode` utiliza uma estrutura diferente (`"on" | "off" | "auto"`). Estão relacionados, mas não são idênticos — `SkillMode` destina-se à política do executor, enquanto `Skill.mode` se destina à ativação individual de cada skill.

### Quando Utilizar Cada Modo

| Modo     | Comportamento do LLM                                                                      | Caso de utilização                                              |
| -------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `AUTO`   | O LLM pode chamar a skill quando considerar necessário                                    | Skills de utilização geral (leitura de ficheiros, pedidos HTTP) |
| `MANUAL` | O LLM não pode chamar a skill; apenas uma chamada explícita à API `executeSkill` a invoca | Operações sensíveis (escritas em bases de dados, pagamentos)    |
| `HYBRID` | O LLM pode sugerir a skill; o utilizador tem de confirmar                                 | Skills com efeitos secundários, mas que não são perigosas       |

### Pontuação AUTO

Quando o modo `AUTO` está ativo, cada skill candidata é pontuada em relação ao
contexto do pedido por `scoreAutoSkill()` em `src/lib/skills/injection.ts` — um
sistema aditivo de pontos inteiros (correspondência com o nome da skill,
sobreposição de tokens de nome/etiqueta/descrição, indícios do motivo de
execução em segundo plano, bónus/penalização de indícios do fornecedor). As
`AUTO_MAX_SKILLS = 5` skills mais bem classificadas com
`score >= AUTO_MIN_SCORE = 3` são injetadas como ferramentas que podem ser
chamadas, com os empates desfeitos por `installCount` e, depois, pelo nome.
Consulte a tabela completa de pontos em
[**Geração do Esquema de Ferramentas → Pontuação AUTO**](#auto-scoring),
apresentada anteriormente neste documento; não existe qualquer limiar decimal
ao estilo de `0.6`, nem pontuação em `registry.ts`.

---

## Catálogo de competências integrado

OmniRoute vem com um conjunto selecionado de competências integradas (`src/lib/skills/builtins.ts`). Os mais comuns:

### Outras categorias integradas

| Categoria           | Competências                                      | Modo   |
| ------------------- | ------------------------------------------------- | ------ |
| Arquivo I/O         | `file_read`, `file_write`                         | AUTO   |
| HTTP                | `http_request`                                    | AUTO   |
| Pesquisa            | `web_search`                                      | AUTO   |
| Executivo de código | `eval_code` ( JavaScript/Python em área restrita) | HYBRID |
| Sistema             | `execute_command` (execução CLI em sandbox)       | MANUAL |

### Adicionando uma habilidade personalizada

Consulte o [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) para saber como adicionar uma skill personalizada através do sistema de plugins.

---

## Ver também

- [MCP-SERVER.md](./MCP-SERVER.md) — registo de ferramentas MCP e transportes
- [A2A-SERVER.md](./A2A-SERVER.md) — ciclo de vida das tarefas A2A e encaminhamento de competências
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introdução para o utilizador
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — fluxo de pedidos e mapa de componentes
- Código-fonte: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testes: `src/lib/skills/__tests__/integration.test.ts`

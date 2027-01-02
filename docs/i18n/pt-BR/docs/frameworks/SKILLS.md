# Skills Framework (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Fonte da verdade:** `src/lib/skills/` e `src/app/api/skills/`

OmniRoute expõe uma estrutura extensível de habilidades que permite que modelos de linguagem (e operadores) componham recursos reutilizáveis — desde leituras de sistema de arquivos e solicitações HTTP até execução de código em sandbox e habilidades de mercado com curadoria.

Uma habilidade é uma unidade de trabalho versionada e definida pelo esquema. OmniRoute pode injetar habilidades como definições de ferramentas em solicitações de saída, interceptar chamadas de ferramentas retornadas do modelo, executar o manipulador correspondente e, em solicitações sem streaming com o loop de ferramentas de propriedade do servidor ativado, alimentar o resultado de volta ao modelo para que a conversa possa continuar (consulte [Streaming e loop de ferramentas de propriedade do servidor](#streaming-and-the-server-owned-tool-loop) ). O modelo nunca vê a implementação — apenas a interface da ferramenta.

---

## Habilidades do Agente vs Habilidades Omni

OmniRoute tem dois sistemas de habilidades distintos, mas complementares:

| Dimensão                  | **Habilidades Omni** (este documento)                                            | **Habilidades do Agente**                                                                         |
| :------------------------ | :------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Propósito                 | injeção de ferramenta LLM execução em sandbox +                                  | catálogo SKILL.md para agentes externos descobrirem e consumirem                                  |
| Fonte da verdade          | mercado `src/lib/skills/` +                                                      | diretório `src/lib/agentSkills/` + `skills/`                                                      |
| Modo de tempo de execução | Injetado em solicitações de saída, executado em eventos de chamada de ferramenta | Terminais de descoberta estático do catálogo + REST/MCP/A2A                                       |
| Quem usa                  | O próprio OmniRoute (roteamento combinado, chamadas LLM de entrada)              | Agentes externos, clientes MCP, orquestradores A2A                                                |
| Contar                    | Variável (orientado para o mercado)                                              | 45 entradas de catálogo (23 API + 21 CLI + 1 configuração)                                        |
| Formatar                  | `SkillDefinition` com esquema de ferramenta manipulador +                        | corpo de marcação `SKILL.md` frontmatter +                                                        |
| Descoberta                | ferramentas `/api/skills/*` REST + `omniroute_skills_*` MCP                      | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP ferramentas + A2A `list-capabilities` |

**Habilidades Omni** são o mecanismo de execução — eles definem o que OmniRoute _pode fazer_ quando um LLM invoca uma ferramenta.

**Habilidades do Agente** são o catálogo de documentação — eles explicam aos agentes externos _como usar_ OmniRouteREST API e CLI, com arquivos SKILL.md estruturados que podem ser alimentados diretamente nos prompts do agente.

Para o catálogo de Habilidades do Agente, gerador, ferramentas MCP e habilidade A2A, consulte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Conceitos

### Fontes de habilidades

Três fontes de competências coexistem no mesmo registro:

1. **Habilidades integradas** (`src/lib/skills/builtins.ts`) — fornecido com OmniRoute. Cubra os casos comuns:
   - `file_read`, `file_write` — espaço de trabalho sandbox por chave de API em `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — saída HTTP através de `safeOutboundFetch` com `guard: "public-only"`
   - provedor de pesquisa conectável `web_search` — com cache (`executeWebSearch`)
   - `eval_code` — Execução `node` ou `python` em sandbox do Docker
   - Comando shell `execute_command` — em área restrita do Docker
2. **SkillsMP** (o OmniRoute Marketplace) — obtido de `https://skillsmp.com/api/v1/skills/search`. Requer `skillsmpApiKey` em Configurações.
3. **SkillsSH** (catálogo da comunidade `skills.sh` ) — obtido de `https://skills.sh/api/search`. Não é necessária autenticação; conteúdo SKILL.md extraído do GitHub raw.

Um único "provedor ativo" controla de qual catálogo as instalações do painel (`src/lib/skills/providerSettings.ts`). Mude para baixo** Configurações memória e habilidades →** . Padrão: `skillsmp`.

### Identidade de Habilidade

As habilidades são digitadas por `name@version` no registro na memória (`src/lib/skills/registry.ts`). A versão deve ser semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` entende `^`, `~`, `>`, `>=`, `<`, `<=`, `==` e restrições de correspondência exata.

### Modo de habilidade

Cada habilidade possui um modo de tempo de execução que controla quando ela é injetada:

| Modo   | Comportamento                                                                                             |
| ------ | --------------------------------------------------------------------------------------------------------- |
| `on`   | Sempre injetado como uma definição de ferramenta                                                          |
| `off`  | Nunca injetado, nunca executável                                                                          |
| `auto` | Pontuado em relação à solicitação recebida; injetado somente se a pontuação ≥ `AUTO_MIN_SCORE` (padrão 3) |

`auto` é o padrão para habilidades instaladas no marketplace. `enabled=true` e `mode="off"` juntos significam "registrado, mas inativo" — alternar `enabled` por meio da coluna herdada também prejudica `mode` para que caminhos de código mais antigos permaneçam consistentes (`src/app/api/skills/[id]/route.ts`).

As habilidades são injetadas apenas em solicitações nas quais OmniRoute executa sem streaming, portanto, uma solicitação com `"stream": true` normalmente não recebe nenhuma, seja qual for o modo. Consulte [Streaming e o loop de ferramentas de propriedade do servidor](#streaming-and-the-server-owned-tool-loop).

### Status (execuções)

As execuções de habilidades são rastreadas na tabela `skill_executions` com os seguintes status (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache de registro

`SkillRegistry` é um singleton com cache TTL de 60 segundos (`registry.ts:14`). `loadFromDatabase()` é idempotente e desduplica chamadas simultâneas via `pendingLoad`. Qualquer gravação (`register`/`unregister`/`unregisterById`) invalida o cache. Procure versões via `getSkillVersions(name)` e `resolveVersion(name, constraint)`.

### Injeção com reconhecimento de provedor

`injectSkills()` em `src/lib/skills/injection.ts` é o ponto de entrada que transforma habilidades registradas em definições de ferramentas específicas do provedor:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

O nome da ferramenta é codificado como `name@version` para que o manipulador possa escolher a versão correta quando o modelo a chamar de volta.

### Pontuação AUTO

Quando `mode="auto"`, cada habilidade candidata é pontuada em relação ao contexto da solicitação (`scoreAutoSkill()` em `injection.ts`):

| Sinal                                                              | Pontos        |
| ------------------------------------------------------------------ | ------------- |
| O nome da habilidade aparece literalmente no contexto              | +6            |
| Cada token de nome corresponde a um token de contexto              | +2            |
| Cada substring de tag corresponde ao contexto                      | +3            |
| Cada token de descrição corresponde ao contexto                    | +1            |
| O motivo em segundo plano corresponde a um token de nome           | + 2 por token |
| O motivo em segundo plano corresponde a uma tag                    | + 2 por token |
| A dica do provedor nas tags corresponde ao provedor da solicitação | +2 / −2       |

As principais habilidades `AUTO_MAX_SKILLS = 5` com `score >= AUTO_MIN_SCORE = 3` são injetadas. Os empates são desfeitos por `installCount` (desc) e depois pelo nome alfabético (`injection.ts:225-235`).

### Interceptação de chamada de ferramenta

`handleToolCallExecution()` em `src/lib/skills/interception.ts` é invocado pelo manipulador de chat depois que o upstream retorna uma resposta de chamada de ferramenta:

1. `extractToolCalls()` lê formas específicas do provedor (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Aliases de ferramentas integradas (por exemplo, `omniroute_web_search` → `web_search`) são resolvidos primeiro. Os manipuladores integrados são executados em linha.
3. Qualquer outra coisa passa por `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Os resultados são agrupados de volta na resposta: uma matriz `tool_results` em conclusões de bate-papo, itens `function_call_output` nas respostas API e blocos de texto simples do assistente em mensagens Anthropic, porque Anthropic aceita blocos `tool_result` apenas em mensagens do usuário. A exceção é `omniroute_web_search`, que se torna um par `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` no contexto de execução pode ser definido como `false` para permitir apenas interceptação integrada (usada por caminhos de solicitação que desabilitam explicitamente manipuladores definidos pelo usuário).

### Streaming e o loop de ferramentas de propriedade do servidor

As habilidades e as ferramentas de memória integradas são injetadas apenas em solicitações que OmniRoute executam sem streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute intercepta chamadas de ferramenta apenas no caminho que não é de streaming, e um cliente de streaming executa suas próprias ferramentas, portanto, uma solicitação com `"stream": true` não recebe ferramentas injetadas e nunca recebe uma ferramenta que não declarou. A exceção é um cliente API de respostas de streaming ou um cliente Claude roteado para Cursor, que declara uma ferramenta `web_search` OmniRoute substitui por seu próprio substituto: OmniRoute executa essa solicitação sem streaming e reproduz a resposta final como SSE (`open-sse/handlers/chatCore.ts`), portanto, segue as regras de não streaming abaixo. Um agente de streaming que precisa de habilidades ou memória pode chamá-los pelo MCP, com as ferramentas `omniroute_skills_*` (consulte [Ferramentas MCP](#mcp-tools) ) e as ferramentas `omniroute_memory_*`.

Em uma solicitação sem streaming, o que acontece depois que o modelo chama uma habilidade injetada depende do sinalizador de recurso `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), que está desativado por padrão:

- **Sinalizador desativado (padrão).** OmniRoute executa a habilidade e adiciona o resultado à resposta, conforme descrito em [Tool Call Interception](#tool-call-interception), mas não chama o modelo novamente, portanto o modelo nunca vê o resultado. Nas conclusões de bate-papo, a resposta ainda termina com a chamada de ferramenta do modelo (`finish_reason: "tool_calls"`) e carrega a saída em `tool_results`. Para continuar, o próprio cliente deve enviar o resultado de volta.
- **Bandeira ligada.** Para conclusões de bate-papo (`/v1/chat/completions`) e mensagens Anthropic (`/v1/messages`), OmniRoute envia os resultados da habilidade de volta ao modelo e retorna a próxima resposta do modelo (`src/lib/skills/serverOwnedToolLoop.ts`). Faz no máximo 3 ligações de acompanhamento (`MAX_FOLLOW_UPS`) dentro de um orçamento de 120 segundos (`LOOP_BUDGET_MS`). O loop para mais cedo e a resposta carrega os resultados de habilidade coletados até o momento, quando o modelo também chama uma ferramenta declarada pelo cliente, quando a saída da ferramenta atinge seu limite de tamanho ou quando a contagem de acompanhamento ou o orçamento de tempo se esgota.

O loop é executado apenas para esses dois APIs. Ele nunca é executado para solicitações de streaming ou para Respostas API (`/v1/responses`), independentemente do que o sinalizador diz (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). A execução em solicitações de streaming é rastreada em [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox do Docker

Caminhos de código não integrados (`eval_code`, `execute_command`) são executados dentro do Docker por meio de `SandboxRunner` (`src/lib/skills/sandbox.ts`). Cada contêiner é iniciado com:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (quando readOnly=true)
```

Valores padrão (`SandboxRunner.DEFAULT_CONFIG`):

| Campo            | Padrão          | Observações                                              |
| ---------------- | --------------- | -------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Dividido por 1000 antes de ser passado para `--cpus`     |
| `memoryLimit`    | 256 MB          | Limite rígido                                            |
| `timeout`        | 30000 ms        | Encerramento suave via `SIGTERM` + `docker kill`         |
| `networkEnabled` | `false`         | Torna-se `--network none`                                |
| `readOnly`       | `true`          | FS raiz somente leitura; `/tmp` e `/workspace` são tmpfs |

`SandboxRunner.kill(id)` e `killAll()` são expostos para encerramento; os contêineres em execução são rastreados em `runningContainers: Map<string, ChildProcess>`.

### Variáveis de ambiente do sandbox

Configuradas por meio de `process.env` em `src/lib/skills/builtins.ts`:

| Variável de ambiente              | Padrão           | Finalidade                                                                             |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limite para `file_read` e `file_write`                                                 |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limite para o corpo da resposta de `http_request`                                      |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limite para stdout/stderr retornados ao chamador                                       |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Timeout padrão para comandos em sandbox; limitado a 60 s                               |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Controle mestre de saída. Defina como `1` ou `true` para permitir ativação por chamada |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (veja abaixo)    | Lista de imagens do Docker permitidas, separadas por vírgulas                          |

Imagens permitidas por padrão: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Quaisquer adições por meio de `SKILLS_ALLOWED_SANDBOX_IMAGES` são mescladas com os padrões; imagens desconhecidas são rejeitadas por `normalizeImage()`.

> Observação: não há uma variável de ambiente `SKILLS_EXECUTION_TIMEOUT_MS` separada. O timeout do manipulador fora do sandbox é fixado em 30 s no `SkillExecutor` (`executor.ts:13`), mas pode ser substituído em tempo de execução por meio de `skillExecutor.setTimeout(ms)`.

### Isolamento do espaço de trabalho

`file_read` e `file_write` resolvem todos os caminhos relativos a um espaço de trabalho por chave de API em `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. A travessia de caminhos (`..`) e segmentos proibidos (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) são rejeitados antes de qualquer E/S de disco.

### Reforço de segurança HTTP

`http_request` (`builtins.ts:257`):

- Lista de métodos permitidos: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Cabeçalhos de saída bloqueados: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirecionamentos desativados (`allowRedirect: false`)
- Roteado por meio de `safeOutboundFetch` com `guard: "public-only"` (intervalos privados/de loopback bloqueados)
- Resposta truncada em `SKILLS_MAX_HTTP_RESPONSE_BYTES`; o cliente recebe `truncated: true`

---

## Armazenamento

O esquema está definido em duas migrações:

- `src/lib/db/migrations/016_create_skills.sql` — tabelas básicas `skills` e `skill_executions`, com índices em `(api_key_id, name)` e `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — adiciona `mode`, `source_provider`, `tags` (JSON), `install_count` a `skills`.

`skill_executions.status` tem uma restrição no nível do banco de dados: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Todos os endpoints residem em `src/app/api/skills/`. Os terminais de gerenciamento (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) exigem** autenticação de gerenciamento** via `requireManagementAuth()`. Os fluxos marketplace/install usam o `isAuthenticated()` mais leve (chave de sessão ou API ).

| Ponto final | Método | Propósito |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listar habilidades registradas. Suporta `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginação |
| `/api/skills/[id]` | PUT | Atualizar `enabled` ou `mode` |
| `/api/skills/[id]` | DELETE | Cancelar registro por ID |
| `/api/skills/install` | POST | Instalar uma habilidade personalizada (esquema + do código do manipulador) |
| `/api/skills/marketplace` | GET | Pesquise no catálogo SkillsMP (retorna padrões populares quando `q` está vazio) |
| `/api/skills/marketplace/install` | POST | Instale uma habilidade SkillsMP (requer provedor ativo = `skillsmp`) |
| `/api/skills/skillssh` | GET | Pesquise no catálogo skills.sh (`?q=&limit=`, limitado a 100) |
| `/api/skills/skillssh/install` | POST | Instale uma habilidade skills.sh (requer provedor ativo = `skillssh`) |
| `/api/skills/executions` | GET | Histórico de execução paginado (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Executar uma habilidade registrada ad hoc |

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

A string `handlerCode` é um** pesquisa de nome de manipulador** — não é código executável. O executor mapeia via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). As instalações do Marketplace armazenam o texto `SKILL.md` neste campo: quando o modelo chama tal ferramenta, OmniRoute retorna esse texto como resultado da ferramenta, com até 32.000 caracteres e com um aviso quando foi truncado. A fonte arbitrária fornecida pelo usuário não é avaliada e nenhum código de um mercado é executado.

---

## Ferramentas MCP

Quatro ferramentas MCP encapsulam a superfície de skills (`open-sse/mcp-server/tools/skillTools.ts`). Elas são registradas automaticamente quando o servidor MCP é inicializado.

| Ferramenta                    | Descrição                                                      |
| ----------------------------- | -------------------------------------------------------------- |
| `omniroute_skills_list`       | Lista skills; filtros opcionais: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Ativa/desativa uma skill por `skillId`                         |
| `omniroute_skills_execute`    | Executa uma skill com um payload de entrada                    |
| `omniroute_skills_executions` | Histórico de execuções recentes (padrão: 50; máximo: 100)      |

Consulte [MCP-SERVER.md](./MCP-SERVER.md) para a configuração de transporte e as atribuições de escopo.

---

## Adicionando uma nova habilidade integrada

1. **Defina o manipulador** em `src/lib/skills/builtins.ts`. Assinatura: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Caminho do código em sandbox?** Ligue para `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Use `normalizeImage()` na lista de permissões.
3. **Caminho do sistema de arquivos?** Sempre passe pelo `resolveWorkspacePath(input, context)` antes de tocar no disco.
4. **Chamada de rede?** Use `safeOutboundFetch` com `guard: "public-only"`; limpar cabeçalhos via `sanitizeHeaders()`.
5. **Cadastre-se** adicionando a entrada a `builtinSkills`.
6. **Aliases de ferramenta integrados** (opcional) em `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) se o modelo upstream emitir um nome diferente.
7. **Testes** em `src/lib/skills/__tests__/` (Vitest).

---

## Adicionando uma habilidade personalizada (não integrada)

1. Registre o manipulador na inicialização do processo:

   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```

2. Insira a habilidade via `POST /api/skills/install` (o campo `handlerCode` deve corresponder ao nome do manipulador cadastrado).
3. Alterne `mode` para `on` ou `auto` via `PUT /api/skills/[id]`.

---

## Dicas operacionais

- **Interruptor mestre:** `settings.skillsEnabled = false` bloqueia toda a execução e retorna HTTP `503` em `/api/skills/executions`. O registro continua a carregar.
- **Bloquear saída:** mantenha `SKILLS_SANDBOX_NETWORK_ENABLED` indefinido (padrão) para um sandbox totalmente isolado. `networkEnabled: true` por chamada ainda requer o portão mestre.
- **Permitir imagens específicas:** defina `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` para estender a lista de permissões.
- **Execuções de auditoria:** a guia Execuções do `/dashboard/omni-skills` e a ferramenta `omniroute_skills_executions` MCP consultam `skill_executions`. As execuções bem-sucedidas incluem `durationMs`; as falhas incluem `errorMessage`.
- **Invalidação de cache:** chame `skillRegistry.invalidateCache()` após edições manuais DB ; caso contrário, espere 60 s.
- **Espaço de trabalho anônimo:** quando `apiKeyId` está vazio, todas as chamadas hash para o mesmo código com reconhecimento de compartilhamento `"anonymous"` do espaço de trabalho — devem sempre passar uma chave real.

---

## Ciclo de vida de execução (v3.8.16 +)

O `SkillExecutor` (`src/lib/skills/executor.ts`) é um** único** que gerencia cada invocação de habilidade. Compreender seu ciclo de vida é fundamental para depurar tempos limite, novas tentativas e estado de execução.

### O ciclo de vida de 5 estágios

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

| Contexto  | Padrão            | Configurável via               |
| --------- | ----------------- | ------------------------------ |
| `timeout` | `30000` (30 anos) | `skillExecutor.setTimeout(ms)` |

> **Importante** : O executor é um singleton — que chama `setTimeout()` e afeta todas as invocações subsequentes globalmente. Os tempos limite por habilidade não são suportados atualmente; se você precisar de tempos limite diferentes por habilidade, envie processos separados ou bifurque o executor.

### Valores de status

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

> **Observação** : O status `TIMEOUT` é definido no enum, mas é** na verdade não foi escrito no DB** pela implementação atual do executor — timeouts aparece como `ERROR` com a mensagem `"Skill execution timed out"`. A enumeração de status está reservada para uso futuro.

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

O executor não tenta novamente. Seu método `execute()` faz uma única tentativa. `maxRetries` ainda é um campo de configuração da habilidade (`SkillConfigSchema` em `src/lib/skills/schemas.ts`, padrão `3`), mas o executor não o lê.

Por enquanto, as novas tentativas devem ser implementadas dentro do próprio manipulador de habilidades. As habilidades incorporadas são registradas no executor (por exemplo, `registerBuiltinSkills(executor)`); qualquer manipulador que você registrar pode agrupar seu próprio loop de nova tentativa:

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

## SkillMode em Detalhes

O enum `SkillMode` (`src/lib/skills/types.ts`) controla **quando e como** as skills são invocadas:

```ts
enum SkillMode {
  AUTO = "auto", // O LLM decide quando chamar a skill
  MANUAL = "manual", // Invocada somente por solicitação explícita do usuário
  HYBRID = "hybrid", // Pontuação AUTO + substituição manual
}
```

> **Observação**: O código define `SkillMode` (AUTO/MANUAL/HYBRID), enquanto o campo `Skill.mode` usa um formato diferente (`"on" | "off" | "auto"`). Eles estão relacionados, mas não são idênticos — `SkillMode` é usado para a política do executor, enquanto `Skill.mode` é usado para habilitar ou desabilitar cada skill individualmente.

### Quando Usar Cada Modo

| Modo     | Comportamento do LLM                                                                       | Caso de uso                                                   |
| -------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `AUTO`   | O LLM pode chamar a skill quando considerar necessário                                     | Skills de uso geral (leitura de arquivos, requisições HTTP)   |
| `MANUAL` | O LLM não pode chamar a skill; somente uma chamada explícita à API `executeSkill` a invoca | Operações sensíveis (gravações em banco de dados, pagamentos) |
| `HYBRID` | O LLM pode sugerir a skill; o usuário precisa confirmar                                    | Skills que têm efeitos colaterais, mas não são perigosas      |

### Pontuação AUTO

Quando o modo `AUTO` está ativo, cada skill candidata recebe uma pontuação em relação ao contexto
da solicitação por meio de `scoreAutoSkill()` em `src/lib/skills/injection.ts` — um sistema aditivo
de pontos inteiros (correspondência do nome da skill, sobreposição de tokens de nome/tag/descrição,
indícios de motivos em segundo plano, bônus/penalidade por indício de provedor). As
`AUTO_MAX_SKILLS = 5` skills mais bem classificadas com `score >= AUTO_MIN_SCORE = 3` são injetadas como
ferramentas que podem ser chamadas, com empates resolvidos por `installCount` e depois pelo nome. Consulte a tabela completa de pontos
em [**Geração do Esquema de Ferramentas → Pontuação AUTO**](#auto-scoring), apresentada anteriormente neste
documento; não há um limite de ponto flutuante no estilo `0.6`, nem pontuação em `registry.ts`.

---

## Catálogo de habilidades integrado

OmniRoute vem com um conjunto selecionado de habilidades integradas (`src/lib/skills/builtins.ts`). Os mais comuns:

### Outras categorias integradas

| Categoria           | Habilidades                                       | Modo   |
| ------------------- | ------------------------------------------------- | ------ |
| Arquivo I/O         | `file_read`, `file_write`                         | AUTO   |
| HTTP                | `http_request`                                    | AUTO   |
| Procurar            | `web_search`                                      | AUTO   |
| Executivo de código | `eval_code` ( JavaScript/Python em área restrita) | HYBRID |
| Sistema             | `execute_command` (execução CLI em sandbox)       | MANUAL |

### Adicionando uma habilidade personalizada

Consulte o [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) para saber como adicionar uma habilidade personalizada por meio do sistema de plug-ins.

---

## Veja Também

- [MCP-SERVER.md](./MCP-SERVER.md) — registro de ferramentas MCP e transportes
- [A2A-SERVER.md](./A2A-SERVER.md) — ciclo de vida das tarefas A2A e encaminhamento de skills
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introdução voltada ao usuário
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline de requisições e mapa de componentes
- Código-fonte: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testes: `src/lib/skills/__tests__/integration.test.ts`

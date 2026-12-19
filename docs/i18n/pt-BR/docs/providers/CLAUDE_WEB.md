# Providers — Claude Web (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` envia solicitações de bate-papo no formato OpenAI por meio de uma sessão autenticada do navegador `claude.ai`. O executor normaliza o cookie fornecido, resolve uma organização autenticada, prepara o estado da conversa, seleciona um transporte direto ou de navegador e traduz estritamente a resposta SSE upstream. A orquestração está em `open-sse/executors/claude-web.ts:320`.

> **Novo nos provedores de cookies da Web?**
>
> Ler**`docs/getting-started/WEB-COOKIE-GUIDE.md`** para obter informações sobre o processo de configuração geral, orientações sobre autenticação, limitações e solução de problemas antes de seguir este guia específico do provedor.

### Catálogo de modelos

O registro do provedor expõe exatamente estes quatro modelos estáticos IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modelo ID                | Nome de exibição        |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Soneto Claude 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Soneto 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Qualquer outro modelo ID é recusado com 400 antes que qualquer coisa seja enviada para `claude.ai`.

> **Modelo aposentado:** `claude-sonnet-4-6` não é mais oferecido pelo seletor claude.ai gratuito (ele foi listado como desativado na captura de 07/12/2026 e removido em 15/12/2026), portanto, não está no registro. As solicitações fixadas em `cw/claude-sonnet-4-6` agora retornam 400; use um modelo listado (`claude-haiku-5-5` é o padrão).

A descoberta de modelo dinâmico não está implementada para este provedor. A lista acima é o catálogo de tempo de execução.

> [!WARNING]
> **Claude Web é uma forma para usuários gratuitos claude.ai acessarem Claude, não uma forma para usuários pagos.** É muito provável que uma conta paga que o utilize seja banida permanentemente por violar os Termos de Serviço. Por esse motivo, a lista de modelos deste provedor contém apenas os modelos que uma conta gratuita pode usar, além do Opus 3, que Claude Code não oferece.** Os usuários pagos são fortemente aconselhados a usar o código Claude ou o Anthropic API** , a menos que precisem do Opus 3.

### Credenciais e resolução da organização

Forneça o cabeçalho `claude.ai` Cookie completo ou um valor de sessão simples. Os valores simples são normalizados para `sessionKey`; outros cookies são preservados se fornecidos. O executor aceita o cookie por meio de `cookie` ou `apiKey` e lê os valores opcionais `deviceId` e `orgId` dos dados de conexão (`open-sse/executors/claude-web.ts:72`).

Se `orgId` estiver ausente, o executor chama `GET https://claude.ai/api/organizations` e usa a primeira organização retornada pela sessão web Claude autenticada (`open-sse/executors/claude-web.ts:141`). Ele falha quando nenhuma organização válida é retornada, relata autorização de sessão rejeitada como 401 e distingue um desafio Cloudflare de uma falha de autenticação.

### Operações de conversa

O objeto `claude_web` opcional de nível superior é estrito. Campos desconhecidos são rejeitados. Seus campos aceitos são definidos em `open-sse/executors/claude-web/session.ts:50`:

| Campo                 | Significado                                                               |
| --------------------- | ------------------------------------------------------------------------- |
| `operation`           | `completion` por padrão; use `retry` para uma nova tentativa              |
| `conversation_id`     | UUID explícito para uma conversa existente                                |
| `parent_message_uuid` | UUID explícito para a mensagem do assistente pai                          |
| `timezone`            | Nome válido do fuso horário IANA                                          |
| `locale`              | Local estruturalmente válido                                              |
| `tool_states`         | Matriz de estado de ferramenta de conta opcional, limitada a 128 entradas |

As solicitações preparadas usam um dos dois endpoints upstream (`open-sse/executors/claude-web.ts:203`):

- Uma postagem nova ou de acompanhamento em `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Uma nova tentativa é postada em `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Uma nova virada inclui `create_conversation_params`. Um acompanhamento em cache ou vinculado explicitamente inclui `parent_message_uuid` e omite `create_conversation_params`. A nova tentativa requer o estado de conversação e mensagem pai e não envia nenhum prompt (`open-sse/executors/claude-web/session.ts:254`). Novas conversas abrem o UI autenticado em `/new`; Acompanhamentos armazenados em cache ou explicitamente vinculados abrem a página exata da conversa (`open-sse/executors/claude-web/session.ts:324`).

O estado da conversa é um cache na memória codificado por um escopo de conta SHA-256 e pela transcrição canônica do chamador. As entradas expiram após 30 minutos e o cache é limitado a 5.000 entradas (`open-sse/executors/claude-web/session.ts:12`). O estado é confirmado somente depois que o analisador de fluxo estrito observa `message_stop`; o processo é reiniciado e descarta-o. Em uma falha de cache, uma solicitação de múltiplas mensagens é serializada em um prompt de recuperação em vez de descartar silenciosamente as mensagens anteriores.

A localidade e o fuso horário usam esta precedência: solicite o valor `claude_web`, o valor da conexão, o valor do tempo de execução e, em seguida, `en-US` para localidade ou `UTC` para fuso horário (`open-sse/executors/claude-web/session.ts:218`).

### Ferramentas e cargas úteis de solicitação

As solicitações diretas transformam apenas ferramentas de função OpenAI estruturalmente válidas fornecidas pelo chamador. Não existe uma lista de ferramentas padrão estática fabricada (`open-sse/executors/claude-web/payload.ts:102`).

Em vez disso, as solicitações do navegador capturam a solicitação UI autenticada e retêm suas ferramentas de conta, estados de ferramentas e estilos personalizados. Os campos UUID de conversa, modelo, raciocínio, prompt e mensagem preparados ainda substituem a solicitação capturada (`open-sse/executors/claude-web/browserTransport.ts:175`). Os modelos de navegador têm como escopo um hash de conta, organização, cookie, localidade e fuso horário e expiram após 30 minutos (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Quando uma solicitação direta não possui ferramentas de chamada, ela pode reutilizar esse modelo com escopo definido; ferramentas de chamada explícita têm precedência (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Seleção de transporte

O caminho padrão é `sendClaudeWebDirect()`, que chama `tlsFetchClaude()` com o perfil configurado do Chrome 146 e o cookie fornecido (`open-sse/services/claudeTlsClient.ts:23`). Ele não lança um solucionador nem fabrica um cookie substituto.

Configure `WEB_COOKIE_USE_BROWSER` como `1`, `true` ou `on` para tornar o adaptador do navegador com escopo de conta o transporte primário. Configure `OMNIROUTE_BROWSER_POOL` com um dos mesmos valores para permitir que um desafio Cloudflare 403 reconhecido retorne do transporte direto para o adaptador do navegador (`open-sse/executors/claude-web.ts:195`). Outras falhas HTTP não acionam esse substituto.

O adaptador do navegador mantém cookies dentro do mesmo contexto Playwright agrupado, usa a chave de hash com escopo descrito acima e envia a conclusão desse contexto (`open-sse/executors/claude-web/browserTransport.ts:444`). Ele nunca exporta um cookie resolvido pelo navegador para o cliente TLS direto. As novas tentativas do navegador exigem um modelo UI não expirado vinculado ao mesmo contexto Playwright real (`open-sse/executors/claude-web/browserTransport.ts:467`). As leituras de resposta do navegador são executadas de forma incremental na página autenticada, honram o cancelamento da solicitação e cancelam o corpo upstream assim que exceder 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

O executor retorna uma projeção de auditoria editada para o registrador de solicitações compartilhadas: organização, conversa e mensagem UUIDs, texto de prompt, definições de ferramentas, cookies e identificadores de dispositivos são excluídos (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). As exceções de transporte também retornam um erro de conexão genérico em vez da mensagem lançada.

### comportamento SSE

`createClaudeWebResponse()` lida com enquadramento LF ou CRLF e campos `data:` multilinha. Ele mapeia deltas de texto para `content`, deltas de pensamento para `reasoning_content` e eventos de metadados conhecidos para a extensão de resposta `claude_web`. Cada evento de metadados é projetado por meio de sua própria lista de permissões de campo (`open-sse/executors/claude-web/stream.ts:37`). Os metadados de conversação, mensagem pai, mensagem assistente e operação também são retornados em cabeçalhos `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

O analisador falha ao fechar em JSON malformado, eventos `error` upstream, tipos de eventos desconhecidos, ordenação inválida, incompatibilidades de bloco de conteúdo ou EOF antes `message_stop`. A saída de streaming emite um pedaço final e um `[DONE]`; a saída em buffer usa o mesmo analisador. O analisador trata `message_stop` como terminal imediatamente, cancela os dados upstream finais e propaga o cancelamento downstream para o leitor upstream (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Linhas SSE não terminadas e eventos acumulados são limitados a 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Arquivos

| Arquivo                                                  | Propósito                                  |
| -------------------------------------------------------- | ------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registro de modelo de provedor estático    |
| `open-sse/executors/claude-web.ts`                       | Orquestração de executores                 |
| `open-sse/executors/claude-web/payload.ts`               | Carga útil e transformação de ferramentas  |
| `open-sse/executors/claude-web/session.ts`               | Ativar cache de estado e transcrição       |
| `open-sse/executors/claude-web/transport.ts`             | Adaptador de transporte direto             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptador de navegador com escopo de conta |
| `open-sse/executors/claude-web/stream.ts`                | Tradução estrita SSE                       |
| `open-sse/services/claudeTlsClient.ts`                   | Transporte TLS nativo                      |
| `open-sse/services/browserPool.ts`                       | Contextos Playwright agrupados             |

### Teste

Execute o conjunto determinístico Claude Web sem credenciais reais:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Os casos dependentes do Playwright em `tests/unit/claude-web-auto-refresh.test.ts` são explicitamente ignorados. Este repositório não define atualmente um script de teste ao vivo da Web Claude credenciado, portanto, esses casos ignorados não são à prova de tempo de execução.

### Configurar

1. Inicie OmniRoute com `npm run dev` ou uma instalação integrada.
2. Abra o painel Provedores → → Adicionar provedor.
3. Selecione a categoria Web Cookie e Claude Web.
4. Cole o cabeçalho completo do cookie copiado de uma solicitação `claude.ai` autenticada.

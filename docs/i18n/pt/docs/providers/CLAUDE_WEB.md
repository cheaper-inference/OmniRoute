# Providers — Claude Web (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` envia pedidos de chat no formato OpenAI através de uma sessão autenticada do browser `claude.ai`. O executor normaliza o cookie fornecido, resolve uma organização autenticada, prepara o estado da conversa, seleciona um transporte direto ou de navegador e traduz estritamente a resposta SSE upstream. A orquestração está em `open-sse/executors/claude-web.ts:320`.

> **Novo nos fornecedores de cookies da Web?**
>
> Ler**`docs/getting-started/WEB-COOKIE-GUIDE.md`** para obter informações sobre o processo de configuração geral, orientações sobre autenticação, limitações e resolução de problemas antes de seguir este guia específico do fornecedor.

### Catálogo de modelos

O registo do fornecedor expõe exatamente estes quatro modelos estáticos IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modelo ID                | Nome de exibição        |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Soneto Claude 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Soneto 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Qualquer outro modelo ID é recusado com 400 antes de qualquer coisa ser enviada para `claude.ai`.

> **Modelo aposentado:** `claude-sonnet-4-6` já não é oferecido pelo seletor claude.ai gratuito (foi listado como desativado na captura de 07/12/2026 e removido em 15/12/2026), pelo que não está no registo. As solicitações fixadas em `cw/claude-sonnet-4-6` retornam agora 400; utilize um modelo listado (`claude-haiku-5-5` é o padrão).

A descoberta de modelos dinâmicos não está implementada para este fornecedor. A lista acima é o catálogo de tempo de execução.

> [!WARNING]
> **Claude Web é uma forma de os utilizadores gratuitos claude.ai acederem Claude, não uma forma de utilizadores pagos.** É muito provável que uma conta paga que o utilize seja banida permanentemente por violar os Termos de Serviço. Por este motivo, a lista de modelos deste fornecedor contém apenas os modelos que uma conta gratuita pode utilizar, para além do Opus 3, que Claude Code não oferece.** Os utilizadores pagos são fortemente aconselhados a utilizar o código Claude ou o Anthropic API** , a não ser que precisem do Opus 3.

### Credenciais e resolução da organização

Forneça o cabeçalho `claude.ai` Cookie completo ou um valor de sessão simples. Os valores simples estão normalizados para `sessionKey`; outros cookies são preservados se fornecidos. O executor aceita o cookie através de `cookie` ou `apiKey` e lê os valores opcionais `deviceId` e `orgId` dos dados de ligação (`open-sse/executors/claude-web.ts:72`).

Se `orgId` estiver ausente, o executor chama `GET https://claude.ai/api/organizations` e utiliza a primeira organização devolvida pela sessão web Claude autenticada (`open-sse/executors/claude-web.ts:141`). Falha quando não é devolvida nenhuma organização válida, reporta a autorização de sessão rejeitada como 401 e distingue um desafio Cloudflare de uma falha de autenticação.

### Operações de conversação

O objeto `claude_web` opcional de nível superior é estrito. Os campos desconhecidos são rejeitados. Os seus campos aceites são definidos em `open-sse/executors/claude-web/session.ts:50`:

| Campo                 | Significado                                                               |
| --------------------- | ------------------------------------------------------------------------- |
| `operation`           | `completion` por defeito; use `retry` para uma nova tentativa             |
| `conversation_id`     | UUID explícito para uma conversa existente                                |
| `parent_message_uuid` | UUID explícito para a mensagem do assistente pai                          |
| `timezone`            | Nome válido do fuso horário IANA                                          |
| `locale`              | Local estruturalmente válido                                              |
| `tool_states`         | Matriz de estado da ferramenta de conta opcional, limitada a 128 entradas |

Os pedidos preparados utilizam um dos dois endpoints upstream (`open-sse/executors/claude-web.ts:203`):

- Uma nova ou de acompanhamento post em `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Uma nova tentativa é publicada em `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Uma nova viragem inclui `create_conversation_params`. Um acompanhamento em cache ou ligado explicitamente inclui `parent_message_uuid` e omite `create_conversation_params`. A nova tentativa requer o estado de conversação e mensagem pai e não envia qualquer prompt (`open-sse/executors/claude-web/session.ts:254`). Novas conversas abrem o UI autenticado em `/new`; Os follow-ups armazenados em cache ou explicitamente ligados abrem a página exata da conversa (`open-sse/executors/claude-web/session.ts:324`).

O estado da conversação é uma cache na memória codificada por um âmbito de conta SHA-256 e pela transcrição canónica do chamador. As entradas expiram após 30 minutos e a cache está limitada a 5000 entradas (`open-sse/executors/claude-web/session.ts:12`). O estado é confirmado apenas depois de o analisador de fluxo estrito observar `message_stop`; o processo é reiniciado e descarta-o. Numa falha de cache, um pedido de múltiplas mensagens é serializado num prompt de recuperação em vez de descartar silenciosamente as mensagens anteriores.

A localidade e o fuso horário utilizam esta precedência: solicite o valor `claude_web`, o valor da ligação, o valor do tempo de execução e, em seguida, `en-US` para a localidade ou `UTC` para o fuso horário (`open-sse/executors/claude-web/session.ts:218`).

### Ferramentas e cargas úteis de requisição

Os pedidos diretos transformam apenas ferramentas de função OpenAI estruturalmente válidas fornecidas pelo chamador. Não existe uma lista de ferramentas padrão estática fabricada (`open-sse/executors/claude-web/payload.ts:102`).

Em vez disso, os pedidos do navegador capturam o pedido UI autenticado e retêm as suas ferramentas de conta, estados de ferramentas e estilos personalizados. Os campos UUID de conversação, modelo, raciocínio, prompt e mensagem preparados substituem ainda o pedido capturado (`open-sse/executors/claude-web/browserTransport.ts:175`). Os modelos de browser têm como âmbito um hash de conta, organização, cookie, localidade e fuso horário e expiram após 30 minutos (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Quando um pedido direto não possui ferramentas de chamada, pode reutilizar esse modelo com um âmbito definido; ferramentas de chamada explícita têm precedência (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Seleção de transporte

O caminho predefinido é `sendClaudeWebDirect()`, que chama `tlsFetchClaude()` com o perfil configurado do Chrome 146 e o cookie fornecido (`open-sse/services/claudeTlsClient.ts:23`). Não lança um solucionador nem fabrica um cookie de substituição.

Configure `WEB_COOKIE_USE_BROWSER` como `1`, `true` ou `on` para tornar o adaptador do navegador com âmbito de conta o transporte primário. Configure `OMNIROUTE_BROWSER_POOL` com um dos mesmos valores para permitir que um desafio Cloudflare 403 reconhecido regresse do transporte direto para o adaptador do browser (`open-sse/executors/claude-web.ts:195`). Outras falhas HTTP não acionam este substituto.

O adaptador do navegador mantém os cookies dentro do mesmo contexto Playwright agrupado, utiliza a chave de hash com âmbito descrito acima e envia a conclusão desse contexto (`open-sse/executors/claude-web/browserTransport.ts:444`). Nunca exporta um cookie resolvido pelo browser para o cliente TLS direto. As novas tentativas do browser requerem um modelo UI não expirado ligado ao mesmo contexto Playwright real (`open-sse/executors/claude-web/browserTransport.ts:467`). As leituras de resposta do browser são executadas de forma incremental na página autenticada, honram o cancelamento do pedido e cancelam o corpo upstream assim que este excede 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

O executor devolve uma projeção de auditoria editada para o registo de pedidos partilhados: organização, conversação e mensagem UUIDs, texto de prompt, definições de ferramentas, cookies e identificadores de dispositivos são eliminados (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). As exceções de transporte também devolvem um erro de ligação genérico em vez da mensagem lançada.

### comportamento SSE

`createClaudeWebResponse()` lida com enquadramento LF ou CRLF e campos `data:` multilinha. Mapeia deltas de texto para `content`, deltas de pensamento para `reasoning_content` e eventos de metadados conhecidos para a extensão de resposta `claude_web`. Cada evento de metadados é concebido através da sua própria lista de permissões de campos (`open-sse/executors/claude-web/stream.ts:37`). Os metadados de conversação, mensagem pai, mensagem assistente e operação são também devolvidos nos cabeçalhos `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

O analisador falha ao fechar em JSON malformado, eventos `error` upstream, tipos de eventos desconhecidos, ordenação inválida, incompatibilidades de blocos de conteúdo ou EOF antes `message_stop`. A saída de streaming emite um pedaço final e um `[DONE]`; a saída em buffer utiliza o mesmo analisador. O analisador trata `message_stop` como terminal imediatamente, cancela os dados upstream finais e propaga o cancelamento downstream para o leitor upstream (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). As linhas SSE não terminadas e os eventos acumulados estão limitados a 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Arquivos

| Ficheiro                                                 | Finalidade                                 |
| -------------------------------------------------------- | ------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registo de modelo de fornecedor estático   |
| `open-sse/executors/claude-web.ts`                       | Orquestração de executantes                |
| `open-sse/executors/claude-web/payload.ts`               | Carga útil e transformação de ferramentas  |
| `open-sse/executors/claude-web/session.ts`               | Ativar cache de estado e transcrição       |
| `open-sse/executors/claude-web/transport.ts`             | Adaptador de transporte direto             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptador de navegador com âmbito de conta |
| `open-sse/executors/claude-web/stream.ts`                | Tradução estrita SSE                       |
| `open-sse/services/claudeTlsClient.ts`                   | Transporte nativo TLS                      |
| `open-sse/services/browserPool.ts`                       | Contextos Playwright agrupados             |

### Teste

Execute o conjunto determinístico Claude Web sem credenciais reais:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Os casos dependentes do Playwright em `tests/unit/claude-web-auto-refresh.test.ts` são explicitamente ignorados. Este repositório não define atualmente um script de teste ao vivo da Web Claude acreditado, pelo que estes casos ignorados não são à prova de tempo de execução.

### Configurar

1. Inicie OmniRoute com `npm run dev` ou uma instalação integrada.
2. Abra o painel Fornecedores → → Adicionar fornecedor.
3. Selecione a categoria Web Cookie e Claude Web.
4. Cole o cabeçalho completo do cookie copiado de um pedido `claude.ai` autenticado.

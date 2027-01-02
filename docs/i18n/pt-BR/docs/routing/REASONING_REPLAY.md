# REASONING_REPLAY (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Fonte da verdade:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute captura o assistente `reasoning_content` produzido por modelos de modo de pensamento e o reproduz de forma transparente em solicitações multivoltas quando o provedor upstream exige. Isso elimina os erros HTTP 400 que os provedores estritos levantam quando o histórico de conversação de um cliente não contém o raciocínio do turno anterior.

## Por que isso existe

Vários provedores de modo de pensamento rejeitam uma mudança de acompanhamento, a menos que o** a mensagem anterior do assistente inclui o `reasoning_content` original** . O upstream retorna 400 com mensagens como:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Mas os clientes típicos (Cursor, Cline, Roo Code, OpenAI SDK) retiram `reasoning_content` do histórico que reproduzem. OmniRoute o restaura a partir de um cache do lado do servidor para que a solicitação que o upstream vê seja consistente. O problema nº #1628 introduziu a persistência memory/SQLite híbrida para que o cache sobreviva às reinicializações do processo.

## Arquitetura

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

A captura acontece em `open-sse/handlers/chatCore.ts` (dois sites, nos dois sites de chamada `cacheReasoningFromAssistantMessage` ). A repetição acontece no `open-sse/translator/index.ts` após a coerção do esquema, mas antes do envio.

As entradas de chamada de ferramenta são armazenadas em `buildToolCallCacheKey()`, um resumo do escopo da solicitação, do provedor e do modelo e do ID de chamada de ferramenta, portanto, o mesmo ID usado por outra chave, sessão ou destino API não seleciona ou substitui a entrada. O escopo vem de `buildReasoningCacheScope()`: o ID da chave API, mais a chave da sessão quando a solicitação tiver uma. A coluna `tool_call_id` e o painel mostram, portanto, esse resumo para essas entradas. A captura e a reprodução usam a identidade provider/model solicitada, antes que os aliases do ciclo de vida ou a normalização da variante de esforço alterem o modelo upstream, portanto, ambos os lados codificam e validam a mesma entrada.

Os turnos de assistente simples (sem chamada de ferramenta) são codificados de maneira diferente: `buildAssistantMessageCacheKey()` resume o escopo da sessão, o provedor e o modelo, além da transcrição normalizada no formato OpenAI até esse turno, porque DeepSeek requer o raciocínio de _cada_ turno anterior, uma vez que `tools` está presente. Para alvos da API de respostas (por exemplo `opencode-go/deepseek-v4-flash`, roteado para `/responses`) o corpo upstream carrega `input`, não `messages`, então `translateRequest()` (`open-sse/translator/index.ts`) relata a transcrição dinâmica digerida por meio de uma opção de retorno de chamada e os sites de captura digerem essa mesma transcrição. A passagem de reprodução de respostas é executada no pivô OpenAI para cada formato de origem, portanto, os clientes Anthropic Messages (Claude → OpenAI → Responses) também são reproduzidos.

## Armazenamento — Memória Híbrida + SQLite

O hot path usa um `Map` na memória (LRU por criação) apoiado por uma tabela SQLite para recuperação de falhas e visibilidade do painel.

| Camada  | Implementação                                  | Propósito                                        |
| ------- | ---------------------------------------------- | ------------------------------------------------ |
| Memória | `Map` em `open-sse/services/reasoningCache.ts` | Pesquisas rápidas, despeja o mais velho aos 200  |
| DB      | tabela `reasoning_cache` (`src/lib/db/`)       | Persiste nas reinicializações, gera estatísticas |

As gravações vão para ambos. As leituras consultam a memória primeiro e depois voltam para DB (os acessos DB são promovidos de volta à memória). As falhas DB não são fatais. — o cache na memória continua a servir o caminho ativo.

**Padrões:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Entradas máximas de memória: `200` (`MAX_MEMORY_ENTRIES`)
- Despejo: `createdAt` mais antigo primeiro

## Esquema de banco de dados

Migração: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Índices: `expires_at`, `provider`, `model`, `created_at`. `expires_at` é armazenado como segundos da época Unix; a camada SELECT normaliza valores de texto legados via `EXPIRES_AT_EPOCH_SQL`.

## Detecção de provedor/modelo

A reprodução é habilitada quando `requiresReasoningReplay(provider, model)` retorna `true`. A função verifica duas listas em `open-sse/services/reasoningCache.ts`.

**Provedor IDs (correspondência exata, sem distinção entre maiúsculas e minúsculas):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Padrões de regex do modelo (sem distinção entre maiúsculas e minúsculas):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` e `/deepseek[-/]?v4[-.]pro/i` (V4 Flash/Pro, sufixo `-free` opcional)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking; variantes `-nothink` permanecem excluídas)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Adicionar um novo provider/model estrito significa anexar a uma dessas listas e escrever um teste de unidade afirmando a injeção de repetição. A descrição PR deve citar a string upstream 400 exata que motivou a mudança.

## REST API

O cache expõe dois endpoints em `src/app/api/cache/reasoning/route.ts`. Ambos requerem autenticação de gerenciamento (`isAuthenticated` de `@/shared/utils/apiAuth`).

| Método | Ponto final                                               | Descrição                                                  |
| ------ | --------------------------------------------------------- | ---------------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | Estatísticas de entradas paginadas +                       |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Listagem filtrada (`limit` fixada em `[1, 200]`)           |
| DELETE | `/api/cache/reasoning`                                    | Limpe tudo (memória + DB) e redefina as contagens hit/miss |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | Limpar apenas as entradas de um provedor                   |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | Excluir uma única entrada                                  |

**formato de resposta GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Notas Operacionais

- **Limpar:** `cleanupReasoningCache()` limpa entradas de memória expiradas e executa `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`. Os profissionais de saúde ligam para isso periodicamente.
- **Recuperação de falhas:** Após a reinicialização, a memória fica vazia, mas o DB ainda contém entradas não expiradas. A primeira pesquisa para um determinado `tool_call_id` é um hit DB ; pesquisas subsequentes são ocorrências de memória.
- **Nota de atualização:** as entradas persistidas antes da alteração do namespace provider/model usam o resumo anterior e não correspondem mais; eles permanecem em SQLite até que suas 2 h TTL expirem e então são limpos.
- **Sem raciocínio, sem cache:** `cacheReasoningFromAssistantMessage` retorna `0` quando a mensagem do assistente não tem campo `reasoning_content` / `reasoning`, portanto, respostas sem pensamento não custam nada.
- **A gravação também está bloqueada:** ambos os sites de chamada em `chatCore.ts` (sem streaming e streaming) apenas chamam `cacheReasoningFromAssistantMessage()` quando `requiresReasoningReplay(provider, model)` é `true` — o mesmo predicado que o lado de leitura verifica. Instalações que nunca tocam em um provedor de reprodução param de pagar pela gravação, pela atualização do índice e pelo try/catch em cada resposta com raciocínio.
- **Provedores não estritos:** Quando `requiresReasoningReplay` é `false` e o formato de destino é OpenAI, o tradutor** tiras** qualquer campo `reasoning_content` de mensagens de saída — OpenAI Chat Completions não o aceita.
- **Preservação oportunista Qwen4:** O padrão `preserve_thinking` do Qwen4 está ativado e NVIDIA/Inferway aceita `reasoning_content` ecoado nas curvas da ferramenta de acompanhamento. Esses modelos mantêm client/translated real ou o raciocínio capturado no histórico da ferramenta no formato OpenAI e reproduzem o pensamento em cache no histórico da ferramenta alvo Claude, enquanto as variantes `-nothink` permanecem excluídas e os hosts não estritos não recebem nenhum espaço reservado sintético em uma falha de cache para qualquer formato de destino.

## Propriedade do raciocínio opaco da Muse

Muse (`muse-code`) retorna raciocínio opaco vinculado ao chamador (`encrypted_content`). A reprodução em uma conta diferente ou credencial lembrada falha no upstream, portanto, as solicitações OAuth nativas usam a propriedade no nível da sessão em vez da rotação por solicitação (`src/sse/services/museSessionOwnership.ts`, aplicada em `src/sse/handlers/chat.ts`). Conexões de chave de API explicitamente selecionadas e configurações somente de chave de API mantêm seu roteamento existente sem esse modo de propriedade.

- Forneça uma sessão estável ID em cada turno: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` ou `x-codex-session-id`; alternativamente, use `prompt_cache_key`, `session_id`, `conversation_id` ou `metadata.session_id` no corpo (nessa ordem de precedência). IDs ausente ou em branco retorna 400 quando duas ou mais contas OAuth nativas estão ativas; com uma única conta OAuth não há nada para onde girar, portanto, tal solicitação mantém o roteamento desafixado. O escopo inclui a chave de API OmniRoute ID do chamador.
- Novas sessões independentes round-robin em contas OAuth nativas ativas permitidas pela política de conexão de chave de API, ordenadas por conexão ID. O round-robin ignora contas no resfriamento da conexão, com status de terminal (`banned`, `expired`, `credits_exhausted`) ou bloqueado por modelo para o modelo solicitado; As falhas upstream do Muse registram o resfriamento e o estado do disjuntor como outros provedores. Uma conexão explicitamente forçada ignora o round-robin para uma nova sessão, mas não pode substituir um proprietário existente.
- Até que o proprietário forneça uma resposta bem-sucedida, uma sessão cujo proprietário ficou indisponível será reivindicada novamente em uma conta íntegra. Após a primeira resposta bem-sucedida, a sessão permanece fixada nesse proprietário até ficar inativa por 30 dias (`MUSE_SESSION_IDLE_TTL_MS`).
- Cada continuação e resultado da ferramenta permanecem fixados ao proprietário da sessão: conexão, identidade da conta e geração de credenciais de inferência, verificadas novamente antes das tentativas de upstream, incluindo novas tentativas de atualização de credenciais. As respostas chamam referências IDs/item e chamadas de ferramenta IDs de conclusões de bate-papo devem ter sido registradas para essa sessão e geração.
- Os registros SQLite `key_value` no namespace `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) persistem a propriedade e o cursor de rotação entre reinicializações. Cada reclamação e resposta servida atualiza o carimbo de atividade da sessão; uma sessão ociosa por mais tempo que `MUSE_SESSION_IDLE_TTL_MS` é removida (pino do proprietário, sinalizador servido e hashes opaque/reference registrados), no máximo uma vez a cada 10 minutos e em lotes limitados, para que uma repetição posterior de seu histórico falhe quando fechada como um proprietário desconhecido. Os registros contêm IDs de conexão e hashes de identidade da conta, credenciais, conteúdo opaco e referências de continuação, e não segredos ou histórico de conversas. Os clientes devem reter e enviar seu histórico completo e raciocínio opaco.
- Raciocínio opaco desconhecido ou estrangeiro, um proprietário ausente, uma conta de proprietário indisponível ou uma mudança de geração com histórico registrado falha no fechamento com um 4xx/503 — explícito, nunca failover silencioso entre contas e nunca abandonou o raciocínio.
- Uma chave de mesma conta relembrada é adotada somente quando a sessão não registrou nenhum histórico reproduzível; as sessões gravadas continuam falhando no fechamento até serem iniciadas do zero.
- Uma resposta upstream vazia (`upstream_empty_response` / `empty_response`, nada emitido para o chamador) é repetida no máximo duas vezes no mesmo proprietário, após 0,5 s e depois 1,5 s (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). Se todas as tentativas estiverem vazias, o 502 original é retornado sem cooldown ou marcação de disjuntor, portanto, uma resposta fragmentada nunca bloqueia o proprietário.
- Todas as solicitações `muse-code` ignoram leituras e gravações de cache semântico, incluindo gravações de streaming, portanto, a saída opaca armazenada em cache não pode adquirir um proprietário de sessão diferente.

Guardas de regressão: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` e `tests/unit/chatcore-semantic-cache.test.ts`.

## Retomando um fluxo cortado no próximo alvo (opt-in)

Um combo confirma um destino de streaming assim que produz a saída, portanto, um corte que vem depois é usado para chegar ao cliente como uma falha. Para combos ativados, o próprio combo pode retomar a resposta em seu próximo alvo. Isso é separado do cache de raciocínio acima (nunca grava nele) e da recuperação de mesmo destino em `open-sse/services/streamRecovery.ts`.

- **Habilitar:** o sinalizador de recurso `COMBO_STREAM_CHECKPOINT_ENABLED` (padrão** desligado** ) e, no combo** ter** config, `resumeStreamFromCheckpoint: true` mais um `reasoningCheckpointProviders` não vazio. Configurações Os padrões → Combo nunca concedem nenhum deles.
- **Escopo:** uma solicitação de conclusão de bate-papo de escolha única e streaming com um histórico de texto simples (sem ferramentas, resultados de ferramentas ou mídia), sem sessão vinculada ou modelo fixado, despacho sequencial (sem cobertura, sem alvo de prioridade protegido) e um alvo posterior cujo provedor está listado. Qualquer outra coisa mantém o comportamento de hoje. Respostas, mensagens e fluxos nativos Gemini não são retomados.
- **Ponto de verificação:** enquanto o fluxo flui, todo evento completo é encaminhado inalterado e seu texto e raciocínio simples são mantidos na memória (no máximo** 64 KiB** , nunca registrado). O raciocínio assinado, criptografado ou oculto marca o ponto de verificação incompleto e um ponto de verificação incompleto nunca é encaminhado.
- **O corte:** o quadro `stream_error` do gateway, um erro de transporte ou um corpo que termina sem terminal. Essa falha é retida até que o combo saiba se a retomada funcionou. Uma chamada de ferramenta, uma recusa, várias escolhas, um terminal legítimo, uma desconexão de cliente ou qualquer quadro que o combo não reconhece encerra a reivindicação: o fluxo continua intocado.
- **A substituição:** um despacho, para o próximo alvo listado que os portões normais do combo admitem, usando um slot do orçamento de tentativa compartilhada e nenhuma nova tentativa de combo, família ou transporte. Ele recebe o texto entregue e o raciocínio como dados não confiáveis citados em uma mensagem principal do sistema (strings em formato de credencial redigidas) e uma mensagem exata.** âncora** : os últimos 64 pontos de código do texto entregue. Caso nenhum texto tenha sido entregue, o substituto simplesmente responde a partir da fundamentação.
- **A costura:** toda a substituição é lida primeiro (no máximo** 64 KiB** e** 30 segundos** do corte) e deve ter um terminal conhecido (`stop` ou `length`), nenhuma chamada de ferramenta e uma única escolha. Quando o texto for entregue, seus primeiros caracteres devem ser exatamente iguais à âncora (sem Unicode ou normalização de espaços em branco); o eco é removido uma vez. O cliente então recebe apenas as palavras após a âncora, na identidade (`id`, `model`, `created`) do fluxo que já estava lendo, um pedaço de terminal, o trailer de uso do substituto, se tiver enviado um, e um único `[DONE]`. A fundamentação do próprio substituto não é encaminhada.
- **Quando não funciona:** nenhum alvo listado, uma âncora ausente, uma substituição com falha ou superdimensionada ou um ponto de verificação incompleto. O cliente mantém o prefixo que já possui e recebe a falha original já higienizada.
- **Precedência:** se a recuperação do mesmo alvo já resolveu o corte, o combo não vê nenhum corte e não faz nada. Para um corte, o combo pode ser retomado, a retomada do combo tem precedência sobre a continuação intermediária do mesmo destino (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): o combo marca o despacho com um campo de corpo interno que é removido antes da solicitação upstream e o manipulador upstream ignora essa continuação (uma nova tentativa antes que qualquer saída não seja afetada).
- **Contabilidade:** cada tentativa real, incluindo uma substituição que não produz nada para o cliente, é despachada através do caminho normal de modelo único e registrada como uma solicitação combinada.

Guarda de regressão: `tests/unit/combo-stream-checkpoint.test.ts`.

## Veja também

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — disjuntores, resfriamentos, bloqueios de modelo
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — diagnosticando upstream 400s
- Fonte: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Migração: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- Rota API : `src/app/api/cache/reasoning/route.ts`
- Edição original: #1628

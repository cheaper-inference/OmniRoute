# OmniRoute Auto-Combo Engine (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Para usuários** : Procurando um começo rápido? Consulte o [Guia do usuário do Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) para explicações e exemplos simples.

<!-- -->

> Cadeias de modelos autogerenciadas com pontuação adaptativa + roteamento automático de configuração zero

## Roteamento automático de configuração zero (prefixo `auto/` )

Nenhuma criação de combo é necessária. Use `auto` ou uma variante `auto/` diretamente em seu cliente.

### Exemplos rápidos

| Modelo ID           | Comportamento                                                                                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Modelos de fornecedores elegíveis, estratégia LKGP e pesos equilibrados                                                                                         |
| `auto/coding`       | Pesos de qualidade em primeiro lugar para tarefas de codificação                                                                                                |
| `auto/fast`         | Favorece menor latência e provedores saudáveis                                                                                                                  |
| `auto/cheap`        | Pesos de poupança de custos: pontua os modelos do último fornecedor bom conhecido; o preço pesa mais, mas não é uma classificação estritamente mais barata      |
| `auto/subscription` | Somente cota incluída no plano, verificada ao vivo; um pool vazio retorna HTTP 503, nunca um substituto cobrado                                                 |
| `auto/thrifty`      | assinatura → keyless → grátis → barato → premium, um degrau de cada vez; pode cobrar                                                                            |
| `auto/offline`      | Favorece a disponibilidade de cotas e a saúde do provedor (`offline-friendly` pack); solicitações — de inferência não offline ainda vão para provedores remotos |
| `auto/smart`        | Pesos de qualidade em primeiro lugar com uma taxa de exploração de 10%                                                                                          |
| `auto/lkgp`         | LKGP explícito, com os mesmos pesos do `auto` padrão                                                                                                            |
| `auto/chaos`        | Painel paralelo com um modelo por provedor, até cinco por padrão, retornando uma resposta                                                                       |

As variantes de peso mantêm a aderência LKGP, portanto, `fast` e `cheap` expressam preferências em vez de garantir a menor latência ou preço em cada solicitação. Dentro do último fornecedor bom conhecido, apenas as rotas que pesam o preço mais pontuam os modelos; os demais usam o primeiro da piscina. `auto/chaos` faz várias chamadas upstream. `auto/thrifty` pode usar capacidade paga; o retorno à cota do plano depende da elegibilidade renovada e do tempo de espera da conexão, não apenas do tempo de redefinição. Consulte [Roteamento que prioriza a assinatura](./SUBSCRIPTION_LADDER.md).

Claude Code tem sua própria ordem no `auto` simples: Claude Sonnet faz até duas tentativas, a segunda em outra conta, se houver, e então a solicitação continua na ordem usual, começando com outro provedor, se houver um que atenda à solicitação. Um modelo Sonnet que é muito pequeno para a solicitação, ou que não é conhecido por ler suas imagens, não é o primeiro. Uma conversa mantém o mesmo modelo Sonnet enquanto atende. Escolhendo um** Variante automática padrão** diferente de "Último provedor válido" (Configurações de roteamento → ) desativa isso, mas esse padrão se aplica ao `auto` simples de cada cliente. Outros clientes e as rotas `auto/…` mantêm seu pedido. Quando o Vision Bridge move uma solicitação de imagem para um modelo de visão, isso vem primeiro.

### Categoria × Composição da camada (`auto/<category>:<tier>`)

Sufixos estilo OpenRouter separados** que tipo de rota** (categoria) de** como otimizá-lo** (camada), para que você possa compô-los livremente (#4235 Fase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categorias** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` mantêm modelos com capacidade de visão; `reasoning` mantém modelos reasoning/thinking. `coding` e `chat` não adicionam um filtro de capacidade. As categorias que não são de chat selecionam pesos de qualidade antes de qualquer substituição de nível.
- **Camadas** (escolha os pesos de pontuação / filtro de pool): `fast` (envio rápido) · `cheap` (alias `floor`, economia de custos) · `reliable` (integridade do disjuntor + estabilidade de latência) · `free` / `pro` (filtre o pool por nível de modelo via `classifyTier` — nível gratuito vs. premium). `subscription` e `thrifty` aplicam a [escada de assinatura](./SUBSCRIPTION_LADDER.md) baseada em conexão.

| Exemplo                | Resolve                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------- |
| `auto/coding:fast`     | pool qualificado, pesos de baixa latência                                              |
| `auto/coding:cheap`    | pool elegível, pesos de economia de custos (também conhecido como `auto/coding:floor`) |
| `auto/reasoning:pro`   | Somente modelos reasoning/thinking, nível premium                                      |
| `auto/vision`          | modelos com capacidade de visão com pesos de qualidade em primeiro lugar               |
| `auto/multimodal:free` | modelos com capacidade multimodal, somente nível gratuito                              |

Qualquer `auto/<category>[:<tier>]` válido é resolvido sob demanda; um subconjunto selecionado é anunciado em `/v1/models` e no painel (`AUTO_SUFFIX_VARIANTS` em `open-sse/services/autoCombo/builtinCatalog.ts`). filtragem Category/tier é** fechado com falha por padrão** : se nenhum modelo elegível corresponder, a rota será [recusada com HTTP 503](#when-an-auto-route-is-refused-http-503). O filtro é `narrowPoolByCategoryTier` em `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` restaura o substituto herdado category/tier para o pool completo quando o filtro não corresponde a nada; isso pode descartar o nível solicitado ou a restrição de capacidade. Os filtros da família de modelos nunca usam esse substituto, o roteamento somente por assinatura ainda requer capacidade verificada incluída no plano e uma rota fechada por uma configuração do operador ou por uma exclusão de conta da chave API permanece fechada.

### Famílias e níveis modelo

`auto/<family>` mantém apenas os modelos de uma família, de qualquer provedor conectado. A exceção é `auto/zai`, que mantém os modelos do provedor z.ai. As famílias estão `MODEL_FAMILIES` em `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` e o painel listam cada família que uma conta conectada pode atender.

Algumas famílias são uma linhagem de uma família mais ampla:

| Família mais ampla | Mantém             | Uma linha disso                                                  |
| ------------------ | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`         | cada modelo GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`      | cada modelo Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

As famílias Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` e `auto/claude-fable`) não compartilham modelos.

Uma família ocupa os mesmos níveis de uma categoria. A rota então mantém os modelos que correspondem às duas partes:

| Exemplo                     | Resolve                                                |
| --------------------------- | ------------------------------------------------------ |
| `auto/gpt-sol:subscription` | modelos GPT Sol, apenas nas contas cujo plano os cobre |
| `auto/claude-opus:cheap`    | modelos Claude Opus, pesos econômicos                  |
| `auto/gpt:free`             | modelos GPT, somente nível gratuito                    |

Qualquer `auto/<family>:<tier>` válido é resolvido sob demanda, mas apenas as famílias simples são listadas. Sem uma camada, uma família usa os pesos padrão. Quando nenhum modelo conectado se ajusta, a rota é [recusada com HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligência do modelo ao vivo:** a aptidão do roteamento automático é informada ao vivo** Arena ELO** classificações +** modelos.dev** dados da camada quando o sinalizador `ARENA_ELO_SYNC_ENABLED` está ativado (caso contrário, volta para o mapa de aptidão estático).

**Como usar:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**O que acontece:**

1. OmniRoute detecta prefixo `auto/` em `src/sse/handlers/chat.ts`
2. Consulta tudo** conexões de provedor ativas** do banco de dados
3. Aplica filtros de credencial, visibilidade de modelo e elegibilidade
4. Cria candidatos lógicos provider/model a partir de modelos disponíveis, mantendo listas de permissões de contas qualificadas para envio
5. Constrói um** combinação virtual** na memória (não armazenado em DB)
6. Rotas usando a estratégia + LKGP do perfil de peso da variante selecionada

Modelos conhecidos apenas de chamada de ferramenta (ScaleDown Toolcall e Toolcall Fast em OpenRouter, ScaleDown Toolcall em Kilo Code) são excluídos dos candidatos descobertos automaticamente, incluindo substituto de catálogo: eles não podem produzir uma resposta de texto final. Solicitações diretas de modelo e destinos combinados explicitamente configurados permanecem disponíveis.

**Propriedades principais:**

- ✅** Sempre ativo:** Sem alternância, sem criação de combo, sem necessidade de configuração
- ✅** Dinâmico:** Reflete automaticamente os provedores conectados atuais
- ✅** Aderência da sessão:** LKGP garante que o último provedor bem-sucedido seja priorizado
- ✅** Consciente de múltiplas contas:** Os candidatos lógicos provider/model mantêm listas de permissões de contas qualificadas
- ✅** Não é necessário nenhum combo salvo:** A configuração virtual permanece na memória; métricas de roteamento normais e estado de tempo de execução ainda podem persistir

### Quando uma rota `auto` é recusada (HTTP 503)

Algumas rotas `auto` são** fechado** : quando ninguém pode atendê-los, OmniRoute responde HTTP 503 em vez de preencher a rota do restante do catálogo ativo. A solicitação não chega a nenhum provedor e o modelo de fallback global também não responde por ela. Uma rota vazia é fechada quando:

- ele filtra por família de modelos (`auto/glm`), por capacidade (`auto/vision`) ou pela camada `free`/`pro` (`auto/coding:free`), ou é `auto/subscription`;
- uma configuração do operador decide quem pode servir: `freeAccessPolicy: "strict"` sempre o faz, e `hidePaidModels`, uma lista de visibilidade de modelo e `excludeTosAvoid` fazem quando ignoram um modelo de uma conta conectada, mesmo uma que esteja pausada ou que `auto` deixe de fora;
- a chave API exclui uma conta nesse canal (veja a próxima seção).

Qualquer outra rota vazia ainda se expande para as conexões ativas.

Quando apenas uma leitura de cota ausente deixa uma rota fechada vazia, a solicitação primeiro solicita a cota, renovando o login expirado da conta, se necessário. Ele espera até 2,5 segundos e verifica a rota novamente antes de ser recusada.

Uma rota fechada apenas por uma configuração ou pela chave, sem filtro próprio, também espera o retorno de um modelo bloqueado, até 90 segundos por padrão, mas apenas pelos bloqueios que um [combo espera](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). O bloqueio deixado por um 429 de um provedor sem limites por modelo em OmniRoute (OpenAI ou Mistral, por exemplo) não é um deles. Para tal bloqueio, e para uma conta pausada, a recusa é imediata e leva o tempo restante.

A mensagem dá o motivo sem nomear as contas. O motivo analisa apenas as contas que a chave pode usar:

| Razão                                                                  | O que ajuda                                                                                                          |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| A cota restante ainda não é conhecida                                  | Tente novamente em breve; se continuar, faça login na conta novamente                                                |
| As contas correspondentes estão pausadas                               | Tente novamente quando a pausa terminar                                                                              |
| As contas correspondentes não têm mais cota                            | Tente novamente após a redefinição                                                                                   |
| As contas conectadas pertencem a provedores marcados como ToS "evitar" | Ative "Incluir provedores marcados como ToS: evitar em automático" na página Combos ou solicite o modelo diretamente |
| As configurações de roteamento atuais, ou a chave, não deixam ninguém  | Altere-os ou conecte outra conta                                                                                     |
| Nenhum provedor conectado corresponde                                  | Conecte um ou use uma rota diferente                                                                                 |

Quando a espera é conhecida, a resposta carrega `Retry-After`. `x-should-retry: false` informa ao cliente para não repetir a solicitação, pois a espera é desconhecida ou dura mais de 60 segundos. Uma solicitação de streaming que esperou já pode estar com a conexão aberta: recebe o mesmo motivo de um evento de erro, sem esses cabeçalhos.

Um alias de modelo de uma rota `auto` obtém a mesma recusa, a mesma espera pela cota e as mesmas contas excluídas. Pode ser recusado imediatamente quando a própria rota esperaria por um modelo bloqueado.

Uma etapa de um combo armazenado não é recusada: quando sua rota está vazia, a próxima etapa responde e, se nenhuma etapa puder, o modelo de fallback global ainda poderá. Uma etapa `auto` simples aguarda primeiro pela cota; uma etapa `auto/…` não. As contas que a chave excluída de uma rota ficam fora dela também como uma etapa e como modelo de fallback global.

### Controle de candidato por chave (#7819, Nível 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = o sufixo depois de `auto/`, ou o literal `auto` para o canal base) é um** somente leitura** endpoint que lista o pool de candidatos atual de um canal `auto/*` decorado com acessibilidade ao vivo, reutilizando as leituras de resiliência existentes (nunca o disjuntor bruto `state`):

- disjuntor do provedor — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- resfriamento da conexão — `rateLimitedUntil` / `testStatus` na linha `provider_connections` resolvida (o status `unavailable` pode durar mais que a pausa em cerca de um minuto, enquanto as rotas já usam a conta)
- bloqueio de modelo — `isModelLocked(provider, connectionId, model)`

Cada candidato também carrega o sinalizador `excluded` desta chave API. As exclusões são armazenadas por chave de API ( tabela `auto_candidate_overrides`, migração `128`) — OmniRoute é de locatário único sem tabela `users`, então `apiKeyId` é a identidade real por chamador mais próxima — e aplicada no ponto de estrangulamento do pool de candidatos em `open-sse/services/autoCombo/virtualFactory.ts` por meio do `filterExcludedCandidates()` puro e testado em unidade (`open-sse/services/autoCombo/candidateOverrides.ts`). O filtro é** falha aberta** : um apiKeyId/channel não definido ou uma falha de pesquisa DB deixam o pool sem filtro, portanto, um operador sem substituições configuradas vê o roteamento idêntico ao byte antes desse recurso. Depois que uma chave exclui uma conta em um canal, um pool vazio permanece vazio: a solicitação é [recusada](#when-an-auto-route-is-refused-http-503) em vez de chegar à conta excluída.

**Adiado para um problema de acompanhamento:** por candidato pondera a ordenação explícita + (o nível 3 — alimenta os caminhos de estratégia weighted/priority existentes) e fixa uma estratégia `combo.ts` específica por canal `auto/*` (nível 4). Consulte o plano #7819 para a questão em aberto sobre se as substituições devem permanecer por chave de API ou tornar-se globais, dado o modelo de locatário único.

**Nos bastidores:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Arquivos de implementação:**

| Arquivo                                                   | Propósito                                           |
| --------------------------------------------------------- | --------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analisador de prefixo (`parseAutoPrefix`)           |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Cria objetos `AutoComboConfig` virtuais             |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Gancho de teste para zombar do registro do provedor |
| `src/sse/handlers/chat.ts`                                | Integração: curto-circuito de prefixo automático    |
| `src/shared/constants/providers.ts`                       | entrada do sistema `SYSTEM_PROVIDERS.auto`          |

## Preferências de conta para combos automáticos salvos

O editor Intelligent Auto oferece um opcional** Preferências da conta** seção. Cada conexão pode ser Preferencial, Normal (o padrão), Reserva ou Excluída. Várias conexões podem compartilhar uma camada. A seleção automática ocorre no primeiro nível elegível, mantendo seu comportamento scoring/router nesse local; as tentativas fracassadas recaem nas restantes contas concretas, preferidas antes do normal antes da reserva. Conexões excluídas nunca são usadas por este combo.

A configuração é armazenada como `config.accountPreferences`, codificada pela conexão ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Um mapa omitido ou vazio mantém a rota existente. As preferências não permitem conexões desabilitadas, concedem acesso à chave de API, restauram candidatos bloqueados por cota ou ignoram verificações de orçamento. Cada tentativa é restrita à sua conexão concreta, portanto, o substituto da conta não pode pular níveis atrás do roteador combinado. A afinidade de sessão existente pode manter uma conta elegível; excluir a conta vinculada a um turno nativo interrompe esse turno em vez de alterar contas silenciosamente.

As preferências configuradas usam o caminho automático com reconhecimento de conta: cache de contexto não vinculado, pipeline inteligente, caos e atalhos de sombra não são despachados. A cobertura especulativa está desativada para essas solicitações, portanto, as contas de reserva não podem concorrer com as preferenciais. Outras estratégias de combinação não interpretam esta configuração. Alterar um combo para longe de Automático mantém as preferências salvas para uma troca posterior.

## Nomes combinados que correspondem a um ID de modelo real

Um combo cujo `name` é idêntico a um ID de modelo simples (por exemplo, um combo chamado `gpt-5.5`) é um** padrão intencional e suportado** , não é um bug: é o mecanismo para fallback do provedor de ID de modelo documentado em [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Como a resolução do combo é verificada antes da resolução do ID do modelo simples (`getComboForModel()` in `src/sse/services/model.ts`), uma solicitação para o id simples `gpt-5.5` é roteada através dos alvos do combo (por exemplo, `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) em vez de diretamente para um único provedor — isso reutiliza a precedência combo-before-rewrite construída para [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) e é testada por regressão por `tests/unit/responses-combo-resolution-3227.test.ts` e `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Criar ou renomear um combo para um nome que oculte um ID de modelo real é** nunca rejeitado** — fazer isso quebraria esse fluxo de trabalho documentado. Em vez disso (#8530), `POST /api/combos` e `PUT /api/combos/[id]` anexa um campo `warning` sem bloqueio à resposta quando o (novo) nome colide com um ID de modelo real:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Na inicialização, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) também registra um aviso `[STARTUP]` de uma linha enumerando cada combo existente que oculta um ID de modelo, para que os operadores que acertarem isso por acidente (em vez de intencionalmente, por #6940) tenham um sinal. O auxiliar de detecção reside em `src/lib/combos/modelNameCollision.ts`.

## Chamando um combo personalizado de um cliente

Combos persistentes (Configurações → Combos) só são utilizados quando o cliente envia os combos** nome exato** no campo `model` — não há correspondência parcial ou difusa do nome do combo e nenhum prefixo `auto/` envolvido. Ordem de resolução (`getComboForModel()` em `src/sse/services/model.ts`):

1. correspondência exata de nome de combinação (`model: "my-combo"`),
2. prefixo `combo/<name>` (`model: "combo/my-combo"`),
3. mapeamentos glob combinados do modelo →(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Duas armadilhas comuns:

- **`auto` não usa seus combos.** `auto`/`auto/*` constrói seu próprio pool de candidatos com configuração zero e apenas consulta combos persistentes se um combo for literalmente denominado `auto` (não recomendado). Para rotear um combo, envie seu nome exato — não `auto`.
- **`openrouter/auto` é um produto OpenRouter realmente pago** ("Auto Best Available"), não um alias OmniRoute. É a única entrada do modelo estático do registro OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) e é cobrada separadamente. Use Configurações → Routing → Ocultar modelos pagos para excluí-los dos pools `auto`.

Veja [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) e [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) para a confusão original que estes documentos.

### Fallback de sobrecarga confirmada para combos de bate-papo prioritários

Defina `config.fallbackOnlyOnConfirmedOverload` como `true` em uma combinação de prioridade com exatamente duas etapas `kind: "model"` explícitas. A configuração está desativada por padrão e não altera nada em outros combos. Aplica-se ao chamar diretamente esse combo de bate-papo de nível superior, e não a referências de combo aninhadas expandidas, outras rotas de endpoint ou padrões de combo globais.

A segunda etapa é elegível somente após uma rejeição `provider_overloaded` estruturada do JSON compatível com OpenAI ou um erro SSE antes da saída. O status HTTP sozinho, credenciais ausentes, erros de política e orçamento e erros após conteúdo, raciocínio ou chamada de ferramenta não se qualificam. Uma investigação limitada curta trata formatos desconhecidos como inelegíveis. Esta combinação não tem qualquer recurso global ou envio especulativo. Ambas as pernas ainda executam as verificações normais de autorização, seleção de conexão e política de solicitação, portanto, uma conta com taxa limitada passa para a próxima conta do mesmo modelo. Uma sobrecarga confirmada encerra sua etapa imediatamente, sem tentar as outras contas. O segundo modelo recebe as mensagens originais, sem nota ou resumo de transferência universal.

### Escolha um combo no prompt

Com `PROMPT_TAG_ROUTING_ENABLED` ativado (está desativado por padrão), um `[tag]` no início de uma mensagem do usuário nomeia o combo que responde. O cliente mantém um modelo selecionado e a pessoa troca os combos enquanto digita:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Essa solicitação vai para o combo `audit-pro` e o provedor recebe `review the patch`.

- A tag é o nome do combo, com ou sem `combo/`. Maiúsculas e minúsculas contam apenas quando dois combos têm o mesmo nome.
- A tag mais recente é mantida até que outra seja digitada. O cliente deve enviar toda a conversa, como fazem os clientes agentes.
- Uma tag que não nomeia nenhum combo é texto simples: `[see the docs]` permanece no prompt. O mesmo acontece com o nome de um combo inativo, de um combo sem modelos de chat ou de um combo que a chave API não pode usar.
- A solicitação deve solicitar um combo ou rota `auto`. Um modelo concreto sempre vence, mesmo quando um mapeamento combinado do modelo → o envia para um combo.
- Uma chave API fixada, `X-Route-Model`, um gancho de pré-solicitação, tarefa ou roteamento de pesquisa na web e uma regra de raciocínio mantêm sua escolha.
- Uma mensagem que é apenas uma tag ainda escolhe o combo, mas mantém seu texto, pois alguns provedores recusam uma mensagem vazia.

Qualquer pessoa que possa escrever o prompt pode escolher qualquer combinação que a tecla API possa usar. Limite os combos da tecla quando outras pessoas escreverem os prompts.

<a id="how-it-works-persisted-auto-combos"></a>

## Como funciona (combos automáticos persistentes)

O Auto-Combo Engine pontua dinamicamente os candidatos provider/model usando** 16 fatores declarados** (definido em `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Os pesos padrão somam `1.0`; pesos personalizados são renormalizados por `normalizeScoringWeights()`. Três fatores têm peso zero por padrão: `cacheAffinity`, `resetWindowAffinity` e `reliability`. Os pacotes de modo dão `reliability` um peso de `0.03` ou `0.04` em `reliability-first`; `quality` carrega `0.03` por padrão e em `quality-first` e `0.02` nos outros pacotes. `cacheAffinity` também bloqueia a desduplicação do prompt-cache fora da pontuação ponderada.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Fonte: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerar via `npm run docs:render-diagrams`). O nome do arquivo é histórico; a fonte e o diagrama renderizado mostram todos os 16 fatores declarados em `DEFAULT_WEIGHTS`.

| Fator                 | Peso padrão | Descrição                                                                                                                                                                                                                        |
| :-------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429      | Cota restante/espaço limite de taxa [0..1]                                                                                                                                                                                       |
| `health`              | 0.1605      | Pontuação de integridade do disjuntor (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                   |
| `costInv`             | 0.1429      | Inverso** misturado** custo (60% de entrada + 40% de preço do token de saída, normalizado) — mais barato = pontuação mais alta                                                                                                   |
| `latencyInv`          | 0.1143      | Latência inversa p95 normalizada para agrupar — mais rápido = pontuação mais alta                                                                                                                                                |
| `taskFit`             | 0.0762      | Aptidão do tipo de tarefa (codificação, revisão, planejamento, análise, depuração, documentação)                                                                                                                                 |
| `stability`           | 0.0476      | Estabilidade baseada na variância do desvio padrão da latência — um candidato cujo tempo de resposta oscila com pontuação mais baixa                                                                                             |
| `tierPriority`        | 0.0476      | Prioridade no nível da conta — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                              |
| `tierAffinity`        | 0.0476      | Afinidade entre o nível do candidato e o nível recomendado pelo manifesto                                                                                                                                                        |
| `specificityMatch`    | 0.0476      | Correspondência entre a especificidade da solicitação (dica manifestada) e a camada do modelo                                                                                                                                    |
| `contextAffinity`     | 0.0476      | Afinidade entre a necessidade da janela de contexto da solicitação e a janela de contexto do modelo                                                                                                                              |
| `sessionAvailability` | 0.0476      | Disponibilidade da sessão OAuth da conexão candidata para esta sessão (`getOAuthSessionAvailability()`; pontuação de conexões não OAuth 1,0)                                                                                     |
| `connectionDensity`   | 0.0476      | Distribui a carga entre conexões do mesmo provedor (anticoncentração)                                                                                                                                                            |
| `cacheAffinity`       | 0.00        | Afinidade de hash de encontro com a conexão com maior probabilidade de já conter o prefixo de cache de prompt desta solicitação (`open-sse/services/combo/promptCacheAffinity.ts`); desabilitado por padrão (#8008)              |
| `resetWindowAffinity` | 0.00        | Tendência para conexões cuja janela de redefinição de cota é favorável (desativada por padrão)                                                                                                                                   |
| `quality`             | 0.03        | Sinal de qualidade de saída orientado por feedback do rastreador de qualidade de evento de roteamento; candidatos sem observações recebem um neutro 0,5                                                                          |
| `reliability`         | 0.00        | Parcela de sucesso observada, `1 - failureRate`, de 24 horas de histórico de uso atrás de um piso de dez amostras (caso contrário, métricas em tempo real); candidatos sem observações são lidos como 1,0. Desativado por padrão |

O rastreador `quality` na memória (`open-sse/services/routing/quality.ts`) fica vazio após uma reinicialização a frio, então cada candidato pontua um `0.5` neutro até que as primeiras observações cheguem.

> **Cota ilegível (#15347).** Quando um provedor tem um coletor de cota, mas não retorna nada legível (falha na busca, credenciais ausentes, uso somente de mensagens ou um instantâneo malformado sem `windows` analisável e sem `percentUsed` finito, incluindo `percentUsed: null`), o candidato pontua `0` no eixo `quota` e sua pontuação final é multiplicada por `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), o mesmo padrão de penalidade suave que a penalidade de status de conexão. Uma leitura de uso com falha é uma evidência sobre a telemetria, não sobre o provedor, portanto, ela é classificada estritamente abaixo de qualquer leitura real, incluindo uma leitura 100%-used confirmada, mas nunca é bloqueada ou despejada. Um provedor sem limite reporta `unlimited: true` e pontua como cota total; um provedor sem coletor de cota registrado não possui nenhuma fonte de telemetria e mantém o padrão `100`.

**Soma:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` conforme declarado em `DEFAULT_WEIGHTS`; os pesos configurados pelo usuário são renormalizados em uma distribuição por `normalizeScoringWeights()` antes da pontuação.

## Pacotes de modo

6 perfis de peso predefinidos em `open-sse/services/autoCombo/modePacks.ts`. Cada pacote substitui imediatamente os pesos padrão para direcionar a seleção em direção a um objetivo. Cada pacote já soma `1.0` (`0.9999` conforme impresso em quatro casas decimais), então `normalizeScoringWeights()` não tem nada significativo para corrigir quando um pacote está ativo — os valores abaixo são, arredondando, aqueles que o marcador aplica.

| Fator                 | envio rápido | economizador de custos | qualidade em primeiro lugar | compatível com off-line | confiabilidade em primeiro lugar | modo caos  |
| :-------------------- | :----------- | :--------------------- | :-------------------------- | :---------------------- | :------------------------------- | :--------- |
| `quota`               | 0.1133       | 0.1133                 | 0.0752                      | **0.3324**              | 0.1133                           | 0.0376     |
| `health`              | 0.2667       | 0.1810                 | 0.1714                      | 0.2667                  | **0.3524**                       | **0.4000** |
| `costInv`             | 0.0276       | **0.3324**             | 0.0276                      | 0.0752                  | 0.0181                           | 0.0140     |
| `latencyInv`          | **0.3048**   | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                           | 0.0186     |
| `taskFit`             | 0.0952       | 0.0952                 | **0.3524**                  | 0.0000                  | 0.0952                           | 0.1905     |
| `stability`           | 0.0000       | 0.0476                 | 0.1429                      | 0.0952                  | 0.1905                           | 0.1714     |
| `tierPriority`        | 0.0376       | 0.0376                 | 0.0276                      | 0.0376                  | 0.0276                           | 0.0040     |
| `tierAffinity`        | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                           | 0.0000     |
| `specificityMatch`    | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                           | 0.0000     |
| `contextAffinity`     | 0.0095       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                           | 0.0186     |
| `sessionAvailability` | 0.0476       | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                           | 0.0476     |
| `resetWindowAffinity` | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                           | 0.0000     |
| `connectionDensity`   | 0.0476       | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                           | 0.0476     |
| `quality`             | 0.02         | 0.02                   | **0.03**                    | 0.02                    | 0.02                             | 0.02       |
| `reliability`         | 0.03         | 0.03                   | 0.03                        | 0.03                    | **0.04**                         | 0.03       |

Notas:

- **Pacotes carregam `quality` e `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) e substitua o mapa de peso no atacado (`weights = pack`, não uma mesclagem). `DEFAULT_WEIGHTS` carrega `quality 0.03 / reliability 0`; selecionar `balanced`/`default` mantém esses padrões, selecionar um pacote usa os valores do pacote acima. Em um pool frio (sem observações ainda, então `quality 0.5` e `reliability 1`) esses dois fatores adicionam `+0.04` sob um pacote genérico (`0.03 + 0.01`), `+0.045` sob `quality-first` e `+0.05` sob `reliability-first`.
- `tierAffinity`, `specificityMatch` e `resetWindowAffinity` são explicitamente `0` em cada pacote.
- A ênfase de cada pacote em resumo:
  - **envio rápido** → latencyInv 0,3048 + health 0,2667 (conexões íntegras e de baixa latência)
  - **economizador de custos** → costInv 0,3324 (vitória dos tokens mais baratos)
  - **qualidade em primeiro lugar** → taskFit 0,3524 estabilidade + 0,1429 qualidade + 0,03, a mais alta de qualquer pacote (melhor modelo para a tarefa, consistente)
  - **compatível com off-line** cota → 0,3324 + health 0,2667 (headroom máximo independentemente de speed/cost)
  - **confiabilidade em primeiro lugar** saúde → 0,3524 estabilidade + 0,1905 confiabilidade + 0,04, a mais alta de qualquer pacote (menos surpresas)
  - **modo caos** → health 0,4000 + taskFit 0,1905 (o pacote de pesos `auto/chaos` atribui aos membros do painel; o fan-out paralelo não lê esses pesos e este não é um perfil de injeção de falha, consulte [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Controles por solicitação (cabeçalhos) — #6023 / #6024 / #6025 / #3470

Um combo `auto` pode ser dirigido** por solicitação** através de três cabeçalhos, sem alterar a configuração armazenada do combo. Estas aplicam-se apenas à estratégia `auto` e apenas à solicitação que as transporta; os `modePack`/`budgetCap`/`budgetFallback` salvos do combo são usados quando o cabeçalho está ausente.

| Cabeçalho                     | Aceita                                                                                                                                                                                                | Efeito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | um alias predefinido (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ou um nome de pacote bruto (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Substitui os pesos de pontuação desta solicitação. `balanced`/`default` força os pesos padrão (sem pacote). Valores desconhecidos são ignorados (configuração preservada).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `X-OmniRoute-Budget`          | um número positivo (máximo USD por solicitação)                                                                                                                                                       | Teto de custo rígido: os candidatos cujo custo estimado o excede são filtrados antes da seleção. O que acontece quando** todo** candidato excede é controlado por `X-OmniRoute-Budget-Fallback` abaixo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (padrão, aliases: `cheapest-viable`, `soft`) ou `strict` (aliases: `block`, `hard`)                                                                                                        | `cheapest`: volta para o candidato globalmente mais barato, embora ainda exceda o limite (comportamento legado). `strict`: recusa-se a selecionar — a solicitação falha rapidamente com `HTTP 402` em vez de gastar demais silenciosamente. Valores desconhecidos são ignorados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Effort`          | `auto` (outros valores reservados)                                                                                                                                                                    | Nos destinos OpenAI Chat Completions, o gateway resolve `auto` para `low`, `medium` ou `high` a partir da última mensagem do usuário, comprimento do contexto e resultados da ferramenta antes do turno atual. Ele ignora eventos após a última mensagem do usuário para manter o esforço estável em um loop de ferramentas. Os controles explícitos do cliente têm precedência. Um objeto `reasoning` contendo apenas um `exclude` booleano controla a visibilidade, de modo que cada alvo de combinação ainda pode aplicar seu esforço. O gateway preserva `exclude` e adiciona `reasoning.effort` nos destinos que aceitam esse objeto. O cabeçalho não tem efeito nos alvos Claude ou Gemini (consulte `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Por exemplo, com `reasoning: {"exclude": true}`, um `-medium` primário e um `-xhigh` substituto solicitam raciocínio oculto, mas usam diferentes níveis de esforço. O envio de `reasoning: {"exclude": true, "effort": "low"}` mantém `low` em ambas as tentativas. O sinalizador de visibilidade por si só nunca opta por uma solicitação em esforço adaptativo. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

A resolução é uma função pura (`open-sse/services/autoCombo/requestControls.ts`); os valores resolvidos alimentam as entradas `config.modePack` / `config.budgetCap` / `config.budgetFallback` existentes do mecanismo. O `config.budgetFallback` armazenado de um combo ("estrito" | "mais barato") define a política persistente; o cabeçalho o substitui para uma única solicitação.

Para um orçamento flexível, o mesmo conjunto de modelos elegíveis é usado para a escolha inicial e novas tentativas, independentemente da estratégia do roteador. Se pelo menos um modelo for adequado, uma tentativa fracassada não resultará em modelos cujo custo estimado exceda o limite máximo. Se nenhum dos candidatos iniciais se ajustar, apenas o(s) modelo(s) de estimativa mais baixa permanecerão na ordem de repetição inicial. Uma recuperação da mesma família elegível ainda pode usar um irmão que não esteja listado no combo, mas apenas com uma estimativa conhecida dentro do teto (ou não superior à estimativa mais baixa quando o substituto suave se aplica). Com um orçamento rigoroso, a recuperação também deve ter uma estimativa conhecida dentro do teto.

## Todas as estratégias de roteamento

O mecanismo de combinação do OmniRoute suporta** 22 estratégias de roteamento** (declarado em `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). O próprio mecanismo Auto Combo está exposto na estratégia `auto` ; os demais estão disponíveis para combos persistentes.

| Estratégia          | Descrição                                                                                                                                                                                                                                                                                                                                                                                                              |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Lista ordenada de primeiro alvo com prioridade explícita                                                                                                                                                                                                                                                                                                                                                               |
| `weighted`          | Sorteio aleatório proporcional por solicitação por peso alvo; os outros alvos tornam-se substitutos (veja abaixo)                                                                                                                                                                                                                                                                                                      |
| `round-robin`       | Percorrer os alvos em ordem, em lotes fixos (3 sucessos por alvo por padrão; veja abaixo)                                                                                                                                                                                                                                                                                                                              |
| `context-relay`     | Ordem de prioridade mais um resumo da transferência quando a conversa passa para outra conta                                                                                                                                                                                                                                                                                                                           |
| `fill-first`        | Preencha a cota de cada destino antes de passar para o próximo                                                                                                                                                                                                                                                                                                                                                         |
| `p2c`               | Experimente dois alvos e prefira o mais saudável e mais rápido                                                                                                                                                                                                                                                                                                                                                         |
| `random`            | Embaralhamento fresco de Fisher-Yates por solicitação; solicitações consecutivas podem começar no mesmo destino                                                                                                                                                                                                                                                                                                        |
| `least-used`        | Escolha o destino com o menor número de solicitações registradas neste combo (por modelo de conta + )                                                                                                                                                                                                                                                                                                                  |
| `cost-optimized`    | Experimente primeiro o preço mais baixo do token de entrada do catálogo; preços desconhecidos vão por último (não o custo final da solicitação)                                                                                                                                                                                                                                                                        |
| `reset-aware` ⭐    | Pontuação de sobras de sessão e cota semanal, além de urgência de redefinição; quase-laços giram                                                                                                                                                                                                                                                                                                                       |
| `reset-window`      | Prefira destinos cuja janela de cota seja redefinida mais cedo                                                                                                                                                                                                                                                                                                                                                         |
| `expiry-first`      | Gaste primeiro a conta cuja cota expiraria sem ser utilizada — o valor restante mais alto com o prazo de redefinição mais próximo vai primeiro                                                                                                                                                                                                                                                                         |
| `headroom`          | Escolha o alvo com o maior espaço de cota restante                                                                                                                                                                                                                                                                                                                                                                     |
| `quota-weighted`    | Distribuir solicitações por disponibilidade de cota e carga em voo; preservar a afinidade da sessão                                                                                                                                                                                                                                                                                                                    |
| `strict-random`     | Baralho embaralhado por combo: cada alvo é usado uma vez antes de embaralhar novamente; o último de um ciclo nunca inicia o próximo                                                                                                                                                                                                                                                                                    |
| `auto`              | Use pontuação de combinação automática (16 fatores) —** recomendado**                                                                                                                                                                                                                                                                                                                                                  |
| `lkgp`              | Último caminho válido (fixa o último provedor bem-sucedido e depois volta às regras)                                                                                                                                                                                                                                                                                                                                   |
| `context-optimized` | Experimente primeiro a maior janela de contexto conhecida (limites de capacidade do modelo resolvidos)                                                                                                                                                                                                                                                                                                                 |
| `cache-optimized`   | Prefira a conexão elegível que provavelmente conterá o prefixo do prompt no cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                            |
| `fusion` 🧬         | Distribua-se por um painel de modelos em paralelo e, em seguida, sintetize uma resposta por meio de um juiz (veja abaixo)                                                                                                                                                                                                                                                                                              |
| `pipeline`          | Execute os destinos sequencialmente, encadeando a saída de cada etapa na entrada da próxima etapa; apenas a resposta final é retornada (#6396)                                                                                                                                                                                                                                                                         |
| `jev`               | Lista de preferências classificadas pelo usuário; Jev admite quais entradas são executadas para esta solicitação. Vencedor primeiro, os demais ficam com seu pedido. Pago: chamado apenas quando `COMBO_JEV_STRATEGY_ENABLED` está ativado (padrão desativado); cada chamada envia um trecho limitado, ou a consulta de pesquisa ou página URL, para api.typesafe.ai. Volta ao seu pedido quando indisponível (#15276) |

⭐ = Novo na v3.8.0 · 🧬 = Novo na v3.8.36

A estratégia `jev` faz chamadas TypeSafe pagas somente quando `COMBO_JEV_STRATEGY_ENABLED` está habilitado. Uma chave TypeSafe armazenada por si só não o habilita. Com a flag desativada, o combo mantém a ordem da operadora sem fazer aquela chamada (`open-sse/services/combo/jevAsk.ts`). Quando OmniRoute não encontra nenhum texto do usuário para enviar, o combo também mantém essa ordem sem uma chamada. Ele lê apenas `messages`, `input` e `prompt`, portanto, isso abrange uma reclassificação, uma solicitação de incorporação cujo `input` é uma lista, uma imagem em uma conversa sem texto e uma pesquisa ou busca de página em um combo que escolheu `jev` apenas para bate-papo.

Um combo também pode escolher `jev` para sua rota `search` ou `web-fetch`. Essa rota envia a consulta de pesquisa ou a página URL para api.typesafe.ai, nunca os resultados ou o texto da página. O URL fica sem seu userinfo, seu fragmento e os parâmetros de consulta que não estão na lista de permissões em `open-sse/services/combo/jevWebCapabilities.ts`; seu caminho é enviado como está. O provedor escolhido por Jev é executado primeiro e todos os outros alvos permanecem em seu pedido como substituto.

### Ordem de prioridade e solicitação de compatibilidade

`priority` começa com o pedido salvo no combo. Essa é a linha de base, não uma promessa de que o primeiro destino configurado será tentado para cada solicitação.

Por exemplo, uma solicitação curta pode manter a ordem salva, enquanto uma solicitação longa pode tentar primeiro um modelo de classificação inferior. Se for estimado que a solicitação excede o limite de contexto conhecido de um alvo e vários candidatos permanecerem, o filtro de compatibilidade poderá promover alvos que pareçam adequados. A estimativa pode incluir o orçamento de insumos e de resultados solicitado. Os alvos promovidos mantêm a ordem salva, e os alvos com janela de contexto subdimensionada ou desconhecida os seguem, também na ordem salva. Uma janela de contexto subdimensionada ou desconhecida não é, por si só, uma exclusão difícil. Um caso ainda reordena os alvos de ajuste: quando a estimativa está acima de uma substituição manual de contexto, mas não mais do que cinco vezes, os alvos de ajuste com uma substituição armazenada vão primeiro, depois aquele alvo de substituição manual e, em seguida, os alvos de ajuste cujo limite vem apenas do catálogo. Uma substituição armazenada pode vir da descoberta automática do modelo, bem como de uma edição do operador.

A opção de combinação `demoteZeroOutputHeadroom`, desativada por padrão, permite que a saída solicitada também altere a ordem. Com ele ativado, quando uma solicitação solicita raciocínio e o teto de produção conhecido de um alvo de raciocínio é igual `max_tokens`, os alvos posteriores com um teto maior conhecido são tentados antes dele, porque o raciocínio pode usar todo o orçamento antes do início da resposta. Ative-o nas configurações avançadas do combo (“Experimente modelos com mais espaço de saída primeiro”) ou configure-o no `config` do combo. Os padrões de combinação global e as substituições do provedor recusam-no.

A opção apenas altera a ordem. Ele nunca aumenta o `max_tokens` do cliente, então por si só envia o mesmo valor para o alvo com o teto maior (`open-sse/services/reasoningTokenBuffer.ts`). O teto maior é utilizado em dois casos:

- Uma solicitação no formato OpenAI vai para um alvo no formato Claude com um orçamento de pensamento numérico. O tradutor adiciona esse orçamento a `max_tokens`, até o teto da meta (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` está definido acima do valor solicitado. OmniRoute então eleva `max_tokens` para aquele andar, até o teto do alvo.

Cinco coisas limitam a mudança:

- Uma meta definida para avançar apenas quando a cota se esgotar mantém o seu lugar, e nenhuma meta posterior se move à frente dela.
- Num combo `weighted`, um alvo cujo passo tem peso `0` nunca avança. Continua sendo um substituto.
- Um destino com uma janela de contexto desconhecida nunca passa por uma que seja adequada.
- Nenhum alvo se move de um grupo de contexto para outro. Quando se estima que a solicitação excede o limite de contexto conhecido de um destino, os destinos adequados com uma substituição de contexto armazenada formam um grupo que fica à frente daqueles somente de catálogo, mesmo sem espaço de saída restante. `priority` e `auto` dividem os grupos somente quando a estimativa está acima de uma substituição manual de contexto, mas não mais que cinco vezes (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` mantém o pedido salvo.

A opção não tem efeito nos combos `round-robin`, `jev`, `fusion` e `pipeline`. Também não reordena as entradas de um combo que executa um combo aninhado com `nestedComboMode: "execute"`; a combinação aninhada segue sua própria configuração. Em estratégias como `cost-optimized`, `least-used` e `random`, a afinidade prompt-cache é executada posteriormente e pode reordenar os destinos novamente. No `context-relay` isso acontece apenas quando o cliente envia um `prompt_cache_key`, no nível superior ou em `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separadamente, se `evalRouting` estiver ativado, os resultados recentes elegíveis da avaliação poderão reordenar os destinos antes que o filtro de compatibilidade seja executado.

Ao investigar uma alteração na ordem, compare os alvos tentados para a solicitação real com a lista salva. Verifique o roteamento orientado por avaliação, bem como as janelas e substituições de contexto dos alvos. O log `Trying model N/M` fornece a posição na ordem de tentativa da solicitação, não o slot configurado. A ferramenta MCP `omniroute_simulate_route` relata uma árvore de fallback da lista configurada. Ele aceita uma estimativa de token para cálculo de custo, não um corpo de solicitação, e não executa o filtro de compatibilidade de solicitação em tempo real. Uma sonda curta ou a simulação podem, portanto, mostrar uma ordem diferente de uma solicitação longa.

### semântica `weighted`

`weighted` é um** sorteio aleatório proporcional por solicitação** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), não um equalizador:

- Cada solicitação atrai** um** passo com probabilidade `weight / totalWeight`; as etapas restantes são ordenadas por peso decrescente como a cadeia de fallback para essa solicitação.
- Um passo cujo peso é `0` (ou faltante) é** nunca desenhado** embora qualquer outra etapa tenha peso > 0 — ela só pode servir como substituto após a falha da etapa desenhada. Somente quando** todos** os pesos são 0, a seleção se torna uniforme.
- Etapas cujos alvos são indisponíveis — Provider Circuit breaker `OPEN`, Connection Cooldown, Model Lockout — são removidas do sorteio antes que aconteça (`open-sse/services/combo/targetResolution.ts`), portanto, uma única etapa íntegra pode vencer temporariamente todas as solicitações.
- `stickyWeightedLimit` (configuração de combinação, padrão `1` = desativado) fixa a etapa desenhada para tantos sucessos consecutivos antes de redesenhar.

Para rotação estrita use `round-robin`; pesos iguais em `weighted` fornecem — estatístico e não equilíbrio estrito —.

### Modo de pipeline agente

Um combo `pipeline` com pelo menos dois modelos pode optar pelo roteamento planner/executor com `config.agenticOrchestration.enabled`. O primeiro alvo possui planejamento e respostas finais; o segundo alvo emite chamadas de ferramentas nativas do cliente. OmniRoute detecta continuações de resultados de ferramentas do protocolo de solicitação, pergunta ao planejador se outra rodada de ferramentas é necessária e torna dinamicamente o executor ou o planejador a etapa final voltada para o cliente.

`config.agenticOrchestration.contextCompaction` opcional aplica um orçamento de carga útil separado antes de cada planejador ou envio de executor. Habilite-o explicitamente:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Estes são orçamentos de caracteres JSON serializados selecionados pelo operador, e não janelas de contexto de token ou limites de upstream garantidos. O modelo exato IDs substitui o padrão. Acima do limite, a compactação remove definições de ferramentas idênticas, corta evidências de ferramentas superdimensionadas com um resumo e remove grupos históricos completos antigos em direção à proporção desejada. Ele retém instruções system/developer, a solicitação mais recente do usuário, a última rodada de ferramentas, incluindo calls/results paralelo e as principais instruções de roteamento do Gemini. As instruções de nível superior e as configurações de ferramentas são preservadas. Um marcador de omissão registra o histórico removido; este é um recorte determinístico, não um resumo semântico. Se o contexto fixado ainda exceder o orçamento, a solicitação retornará 413 antes de entrar em contato com o modelo. Com a compactação desativada ou abaixo do limite, a solicitação passa inalterada.

Nas continuações dos resultados da ferramenta, OmniRoute também interrompe a execução quando duas rodadas consecutivas concluídas repetem as mesmas chamadas de ferramenta com resultados inalterados, ou quando todos os resultados marcados explicitamente em duas rodadas consecutivas falham. Os resultados alterados permitem chamadas repetidas (por exemplo, sondagem). O guarda é redefinido em uma nova solicitação do usuário, agrupa chamadas paralelas em uma rodada e suporta Anthropic, conclusões de bate-papo, respostas e históricos Gemini. O planejador recebe o motivo e possui a resposta final, mesmo que solicite outra rodada de ferramentas.

Modelos adicionais após o segundo destino são backups de executores ordenados. Uma resposta HTTP ou exceção de transporte com falha avança para o próximo executor, carregando a mesma decisão do planejador e ferramentas nativas, mas a etapa do próprio executor solicita e resolve a conexão. A primeira resposta bem-sucedida é retornada inalterada, incluindo streaming SSE ; falhas após o início de um fluxo bem-sucedido não podem ser repetidas aqui. Se todos os executores falharem, a última falha será retornada. O cliente cancela o envio interrompido.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

O executor pode emitir múltiplas chamadas independentes em uma resposta. As chamadas dependentes são tratadas em turnos posteriores de resultados da ferramenta do cliente, com o planejador revisando cada resultado. `maxToolRounds` é padronizado como `8` e aceita `1`–`32`; uma vez alcançado, o planejador deve produzir a melhor resposta final disponível. As decisões internas do planejador são armazenadas em buffer, enquanto a resposta selecionada voltada para o cliente preserva a preferência de streaming original.

### `round-robin` sticky batch e expansão de conta

O round-robin é em lote, não uma solicitação por etapa:

- `stickyRoundRobinLimit` (configuração combinada, depois `comboStickyRoundRobinLimit`, depois `settings.stickyRoundRobinLimit`, padrão** 3** ) mantém o mesmo alvo por tantos sucessos consecutivos antes de girar. Defina a substituição combinada como `1` para rotação de uma solicitação. O editor combinado mostra o valor efetivo e de qual camada ele veio.
- `connectionAwareExpansion` (configuração combinada, depois configurações, padrão** falso** ) expande cada etapa no nível do provedor em metas por conta antes da rotação. As estratégias do Grupo B (prioritária, ponderada, round-robin, aleatória, p2c, menos usada, otimizada para custos, lkgp, preencher primeiro, aleatório estrito, otimizada para contexto, otimizada para cache, retransmissão de contexto, fusão, pipeline, jev) mantêm uma visão no nível do provedor até que esta seja ativada. O editor combinado expõe herdar/ligar/desligar; herdar usa o padrão global (desligado).
- Roteamento de localidade de cache de prompt (`promptCacheAffinityEnabled`, padrão** verdadeiro** ) reordena as conexões fixadas para que as chaves de cache correspondentes permaneçam em uma conta. Tem precedência sobre o round-robin e a rotação ponderada nas etapas fixadas por conta. Desative-o em Configurações padrões → Combo se precisar de rotação estrita. Não há substituição por combo.

Para rotação de várias contas em um modelo, prefira** uma etapa de conta dinâmica** ( `connectionId` vazio, pool inteiro) com limite fixo `1`, não três `connectionId` s fixados. As etapas fixadas e a afinidade são recolhidas na mesma conta, mesmo enquanto o contador RR avança.

### Retenção de raciocínio (opt-in)

Por padrão, um combo confirma um alvo de streaming no momento em que seu primeiro evento carrega o raciocínio. Um alvo que raciocina por um tempo e depois é cortado já comprometeu o fluxo, portanto o combo não pode falhar de forma limpa. A restrição fecha essa lacuna para combos que pedem por isso:

- Ele precisa do sinalizador de recurso `COMBO_REASONING_HOLDBACK_ENABLED` (padrão** desligado** ) e `retainReasoningBeforeAnswer: true` no combo** ter** configuração. As configurações dos padrões → Combo nunca o concedem.
- Escopo: uma solicitação de conclusão de bate-papo de escolha única e streaming com um histórico de texto simples (sem ferramentas, resultados de ferramentas ou mídia), sem sessão vinculada ou modelo fixado e despacho sequencial (sem hedge, sem alvo de prioridade protegido). Qualquer outra coisa mantém o comportamento de hoje. Ele é executado dentro da porta de primeira saída por destino, portanto, também precisa de um tempo limite por destino acima de `0`: com o tempo limite desabilitado, a retenção não é aplicada (o raciocínio flui como de costume) e o executor registra um aviso que nomeia o alvo.
- Enquanto o alvo envia apenas raciocínios, eventos de função ou comentários, o fluxo é mantido. O primeiro token de resposta, chamada de ferramenta, recusa, motivo de término ou quadro não reconhecido o confirma e cada byte retido chega ao cliente uma vez, em ordem. No máximo** 64 KiB** é mantida e o orçamento restante do primeiro resultado da meta ainda se aplica.
- Se o alvo for cortado, expirar ou exceder o limite durante o raciocínio, o combo passa para o próximo alvo. O mesmo acontece quando a curva fecha no limite de saída (`finish_reason` `length`, ou `max_tokens` bruto ) apenas após o raciocínio: nada desse alvo atinge o cliente e quando nenhum alvo posterior responde, o combo retorna seu erro `502` agregado. Somente um corte ou tempo limite deixa um rascunho; estouro e o limite de saída nunca encaminha um. O rascunho é encaminhado apenas para um destino cujo provedor está listado no `reasoningCheckpointProviders` do combo, citado como dados JSON não confiáveis em uma mensagem principal do sistema com strings em forma de credencial editadas. Um destino que não esteja listado ou uma solicitação que possa chamar ferramentas obtém o corpo original. Raciocínios assinados, criptografados ou ocultos nunca fazem parte de um rascunho.
- O rascunho permanece na memória apenas pelo pedido. Ele nunca é registrado e o despacho que o encaminha é tratado como uma solicitação sem registro: nenhum registro de chamada, captura de pipeline ou carga útil de solicitação retida mantém o corpo que o transporta (contadores de uso e resultados ainda são registrados).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Retomando um fluxo cortado (aceitar)

A restrição acima trata de um corte durante o raciocínio. Um corte após parte da resposta chegar ao cliente é um caso diferente: o combo pode retomá-lo no próximo alvo.

- Ele precisa do sinalizador de recurso `COMBO_STREAM_CHECKPOINT_ENABLED` (padrão** desligado** ), `resumeStreamFromCheckpoint: true` no combo** ter** config e um `reasoningCheckpointProviders` não vazio; apenas um alvo posterior de um provedor listado pode assumir o controle. Não precisa `retainReasoningBeforeAnswer`.
- O escopo é o mesmo que o holdback (streaming, conclusões de bate-papo de escolha única, histórico de texto simples, sem sessão vinculada ou modelo fixado, envio sequencial).
- Uma reposição por corte, admitida pelas portas normais, utilizando um slot de `maxGlobalAttempts`. Deve ecoar uma âncora exata do texto entregue; o cliente então recebe apenas o que segue. Sem uma âncora correspondente, ou em caso de qualquer falha, o cliente mantém seu prefixo e obtém a falha original.

Detalhes, limites e precedência sobre a continuação do mesmo destino: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Estratégia Fusion

`fusion` é a única estratégia que **não** escolhe um único destino. Ela distribui o prompt
para **todos os modelos do painel em paralelo** e, em seguida, um **modelo julgador** configurável sintetiza
uma única resposta final a partir de todas as respostas do painel. Adaptada do projeto upstream `decolua/9router`
(design Fusion da OpenRouter); implementação em `open-sse/services/fusion.ts`.

Como funciona:

0. **Desvio para requisições com ferramentas** — uma requisição que contém um array `tools` não vazio com
   `tool_choice` não definido explicitamente como `"none"` ignora completamente o painel: ela é encaminhada diretamente para
   um único modelo (o julgador configurado ou `panel[0]`), com `tools`/`tool_choice`
   repassados sem modificações. Os membros do painel não têm acesso a ferramentas, e a
   diretiva de síntese do julgador desencoraja a emissão de chamadas de ferramentas, portanto clientes
   agênticos/que fazem chamadas de ferramentas recebem uma decisão real de chamada de ferramenta em vez de texto sintetizado (#6771).
1. **Distribuição** (somente para requisições sem ferramentas) — o prompt é enviado simultaneamente para todos os modelos
   do painel, com o modo sem streaming forçado e as ferramentas removidas (o julgador precisa de
   textos completos para realizar a síntese).
2. **Coleta com quórum e período de tolerância** — assim que `minPanel` respostas chegam, um breve temporizador
   de tolerância é iniciado para os retardatários; depois disso, a fusão prossegue com tudo o que foi coletado.
   Isso limita o impacto do modelo mais lento no tempo total, com um limite máximo rígido.
3. **Síntese pelo julgador** — as respostas do painel são anonimizadas (`Source 1`, `Source 2`, … — para que
   o julgador avalie o conteúdo, não a marca do modelo) e entregues ao julgador, que analisa
   consenso / contradições / cobertura parcial / insights exclusivos / pontos cegos e, então,
   produz **uma** resposta autoritativa. A chamada ao julgador mantém o valor original de
   `stream` + as ferramentas do cliente, portanto o streaming e o uso posterior de ferramentas continuam funcionando.
4. **Degradação graciosa** — 0 respostas do painel → `503`; exatamente 1 sobrevivente → essa resposta
   é retornada diretamente (não há nada para combinar); um painel com um único modelo responde diretamente.

Um membro do painel também pode ser uma etapa `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) que referencia
outro combo — ela é resolvida como **uma única voz de painel em caixa-preta** (um despacho recursivo completo para o
combo referenciado, não uma distribuição para os próprios destinos desse combo), com a mesma proteção contra profundidade/ciclos
que todas as outras estratégias que consomem combo-ref já utilizam (#6764).

### Configuração

Configurada no blob `config` do combo (sem migração de esquema — reutiliza a tabela
`combos` existente):

| Campo                                    | Tipo     | Padrão                    | Finalidade                                                                                                      |
| :--------------------------------------- | :------- | :------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | primeiro modelo do painel | Modelo que sintetiza a resposta final                                                                           |
| `config.fusionTuning.minPanel`           | `number` | `2`                       | Respostas bem-sucedidas necessárias antes do início do temporizador de tolerância (limitado a `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                    | Tempo de espera pelos retardatários após o quórum ser atingido                                                  |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`                   | Limite absoluto para que um único modelo travado não bloqueie a requisição                                      |

Os valores padrão ficam em `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Exemplo

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Depois, chame-o como qualquer outro combo: `{"model":"fusion-panel","messages":[...]}`.

## Fábrica virtual de combinação automática

O mecanismo Auto Combo não requer combos predefinidos. Em vez disso, `open-sse/services/autoCombo/virtualFactory.ts` cria candidatos dinamicamente:

1. Puxa `getProviderConnections({ isActive: true })` (todas as conexões habilitadas)
2. Filtra aqueles com credenciais válidas (chave API ou token OAuth não expirado via `hasUsableOAuthToken()`)
3. Referências cruzadas com `getProviderRegistry()` para disponibilidade de modelo e preços +
4. Para cada tupla `(provider, model, connection)`, constrói um `VirtualAutoComboCandidate`
5. Escolhe `connection.defaultModel` (ou o primeiro modelo do registro) como destino de envio
6. Pontua cada candidato usando o `scorePool()` de 16 fatores e o pacote de peso da variante
7. Retorna o `AutoComboConfig` resultante na memória para `handleComboChat()` — nunca persistiu para DB

Isso significa** adicionar um novo provedor com `auto/*` habilitado expande automaticamente o pool de candidatos** — não é necessária nenhuma edição combinada manual. O combo virtual é reconstruído por solicitação, de forma que as conexões recém-adicionadas ou recém-íntegras sejam captadas imediatamente.

O construtor candidato reutiliza linhas de catálogo sincronizadas e customizadas decodificadas somente quando o valor SQLite atual permanece inalterado. Ele não armazena em cache o pool de candidatos, portanto, as edições e remoções do catálogo serão refletidas na próxima compilação.

## Autorrecuperação

- **Exclusão temporária**: Pontuação < 0.2 → excluído por 5 min (recuo progressivo, máximo de 30 min)
- **Reconhecimento do circuit breaker**: OPEN → excluído automaticamente; HALF_OPEN → solicitações de sondagem
- **Modo de incidente**: >50% OPEN → desabilita a exploração, maximiza a estabilidade
- **Recuperação após cooldown**: Depois da exclusão, a primeira solicitação é uma "sondagem" com timeout reduzido

## Exploração de bandidos

5% das solicitações (configuráveis) são roteadas para provedores aleatórios para exploração. Desativado no modo incidente.

Uma conversa que já possui uma conta utilizável não participa de sorteios aleatórios: nem a exploração nem a rotação entre pontuações próximas a movem, porque uma movimentação custa o cache de prompt upstream. Permanece no modelo em que abriu mesmo quando um mais barato está disponível: a vantagem de preço de outro modelo não conta para movê-lo, e um preço mais alto ainda conta para esse modelo. Ele muda de modelo quando a pontuação de outro candidato é pelo menos 0,1 maior sem essa vantagem (por exemplo, ambos foram medidos e o outro é muito mais rápido), quando seu modelo está acima do orçamento solicitado ou quando sua conta está pausada, fora da cota ou fora da lista da chave API. Um modelo sem latência medida é pontuado com uma presumida; quando qualquer um dos lados dessa comparação é assumido, o outro modelo não conta como mais rápido do que aquele em uso. Novas conversas ainda participam, assim como todas as solicitações quando `disableSessionStickiness` está ativado. Isso se aplica aos roteadores `rules` e `score`.

## API

Há** nenhum endpoint `POST /api/combos/auto` dedicado** — Auto-Combo é consumido de duas maneiras:

1. **Configuração zero (recomendado):** Envie qualquer solicitação de conclusão de chat com `model: "auto"` ou `model: "auto/<variant>"`. A fábrica virtual constrói o combo por solicitação — sem persistência, sem necessidade de chamadas API.

2. **Combo persistente com `strategy: "auto"`:** Crie um combo regular via `POST /api/combos` e defina `strategy: "auto"` mais `config.auto.weights` / `config.auto.candidatePool`. O mesmo mecanismo de pontuação é usado; o combo é armazenado em `combos` e reutilizável por ID.

Para descoberta, `GET /api/combos/auto` lista cada variante com seu pool de candidatos resolvido mais `context_length` / `max_output_tokens` — o MAX nas janelas do pool de candidatos. Os clientes (por exemplo, o plugin opencode) devem anunciar esses valores em vez de `0`: um contexto zero desativa totalmente a compactação automática do opencode, permitindo que as sessões cresçam até que a limpeza do histórico do gateway destrua o contexto. MAX é seguro para anunciar porque o pré-filtro de contexto de combinação automática roteia solicitações superdimensionadas para candidatos de janelas grandes.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Estratégias de roteador automático

Combos `strategy: "auto"` persistentes podem definir `config.routerStrategy` (ou legado `config.auto.routerStrategy`) como um dos seguintes:

- pontuação ponderada padrão `rules` —
- `score` — seleciona a pontuação ponderada configurada mais alta. Os empates exatos preservam a ordem dos candidatos configurada; as amostras `explorationRate` existentes do conjunto classificado completo. Uma conversa em andamento permanece em seu modelo, a menos que outra obtenha pelo menos 0,1 pontos a mais sem contar um preço mais baixo.
- `cost` / `eco` — provedor saudável mais barato
- `latency` / `fast` — menor latência p95 com penalidade de confiabilidade
- `sla-aware` / `sla` — preferem candidatos que satisfaçam latência p95, taxa de erro e custo opcional SLOs
- `lkgp` — último provedor bom conhecido primeiro
- `nadir` — pergunta à decisão de [Nadir](https://getnadir.com) API qual modelo no pool o prompt precisa; aceitar, abrir com falha para `rules`
- `decision` — pergunte a um decisor configurado (TypeSafe System One, sua própria decisão URL ou um dos modelos próprios do combo) qual modelo no pool se ajusta à solicitação; atrás do sinalizador `COMBO_DECISION_ROUTER_ENABLED` desativado por padrão, falha na abertura para `rules`

### Estratégias de roteador em detalhes

O mecanismo de combinação automática expõe 7 plugáveis**RouterStrategy** implementações que você pode trocar via `config.routerStrategy` (ou o legado `config.auto.routerStrategy`). Cada estratégia escolhe um provedor do conjunto de candidatos, dado um `RoutingContext` (tipo de tarefa, dicas tool/vision, estimativa de token, política SLA opcional, último provedor válido opcional).

#### 1. `rules` (padrão) — pontuação ponderada de 16 fatores

Envolve o mecanismo de pontuação existente. Filtra `OPEN` candidatos a disjuntores e, em seguida, executa `scorePool()` com o tipo de tarefa atual e `getTaskFitness()`, escolhendo o provedor com maior pontuação.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Quando usar** : Padrão. Use quando desejar uma compensação equilibrada entre todos os sinais.

**Alias** : `rules` (sem alias)

---

#### 2. `cost` / `eco` — provedor saudável mais barato

Classifica o conjunto de candidatos por `costPer1MTokens` (crescente) e escolhe o mais barato. Filtra primeiro os candidatos `OPEN`.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quando usar** : cargas de trabalho sensíveis ao custo, processamento em lote ou trabalhos em segundo plano.

**Aliases** : `cost`, `eco`

---

#### 3. `latency` / `fast` — menor latência p95 com penalidade de confiabilidade

Classifica por `p95LatencyMs + (errorRate * 1000)`. A penalidade pela taxa de erro garante que provedores não confiáveis tenham uma classificação inferior, mesmo que sua latência nominal seja baixa.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quando usar** : cargas de trabalho sensíveis à latência, como chat em tempo real, preenchimento automático ou assistentes de codificação interativos.

**Aliases** : `latency`, `fast`

---

#### 4. Conformidade `sla-aware` / `sla` — latency/error/cost SLO

Pontua cada candidato de acordo com o quão bem ele satisfaz a política SLO configurada:

| Fator                     | Peso | Fórmula                                            |
| ------------------------- | ---- | -------------------------------------------------- |
| Pontuação de latência     | 35%  | `threshold / max(value, ε)`                        |
| Pontuação de erro         | 35%  | `threshold / max(value, ε)`                        |
| Pontuação de saúde        | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)  |
| Pontuação de custo        | 10%  | `threshold / max(value, ε)` ou inverso normalizado |
| Pontuação de estabilidade | 5%   | latência normalizada inversa stddev                |

Quando `hardConstraints: true`, os candidatos são classificados principalmente por** pontuação de violação** (até que ponto eles excedem qualquer SLO) e, em seguida, por pontuação composta. Caso contrário, é apenas a pontuação composta.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**campos SLA** (definido na configuração do combo):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Quando usar** : cargas de trabalho de produção com latência, taxa de erro ou orçamentos de custos rigorosos.

**Aliases** : `sla-aware`, `sla`

---

#### 5. `lkgp` — último provedor bom conhecido primeiro

Tenta o** último bom fornecedor conhecido** (se definido) primeiro, depois volta para a estratégia `rules`. Útil para permanência da sessão — o mesmo provedor lida com solicitações de acompanhamento em uma conversa.

Quando o preço tem o maior peso (o pacote `cost-saver`, ou pesos personalizados que fazem o mesmo), ele pontua os modelos desse fornecedor e escolhe o melhor. A velocidade conta apenas quando cada um desses modelos tem uma latência medida. Uma conversa permanece em seu modelo atual, a menos que outra ganhe claramente. Com quaisquer outros pesos, ele escolhe o primeiro modelo do pool.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Quando usar** : Conversas multivoltas nas quais você deseja que o mesmo provedor lide com solicitações de acompanhamento (por exemplo, para armazenamento em cache, continuidade de contexto ou consistência de preços).

**Alias** : `lkgp` (sem alias)

---

#### 6. Escolha do modelo com reconhecimento de prompt `nadir` — via Nadir

Cada estratégia acima classifica os candidatos por sua própria telemetria; nenhum deles lê o pedido. `nadir` envia o último turno do usuário mais os ids do modelo do pool para a decisão de [Nadir](https://getnadir.com) API (`POST /v1/bucket`) e roteia para o modelo que Nadir seleciona nesse menu (`simple` → o modelo mais barato, `complex` → o de fronteira). A conexão que atende esse modelo ainda é escolhida por `rules`, portanto, cota, integridade e custo continuam decidindo qual conta.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` e `OMNIROUTE_NADIR_BASE_URL` são substitutos de ambiente para as duas strings. `baseUrl` só é necessário para um Nadir auto-hospedado (um `/v1` final é tolerado). As chamadas sem chave chegam ao nível anônimo do Nadir, que tem taxa limitada por IP. Com uma chave ( [criar uma](https://app.getnadir.com/dashboard/api-keys) ), cada decisão é registrada em seu painel Nadir e conta como uma solicitação Nadir: as primeiras 50 por mês são gratuitas, depois cada uma cobra uma taxa por solicitação de um saldo pré-pago ( [preço atual](https://getnadir.com/pricing) ). Em um saldo vazio, Nadir responde HTTP 402, a linha de log carrega seu motivo `balance_empty` e o combo é roteado com `rules` até você recarregar. Configuração completa e verificação: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

O que sai da caixa: o texto da última mensagem do usuário (primeiros 16 mil caracteres), os ids do modelo candidato e uma tag do canal `source: "omniroute"`. Nenhum prompt do sistema, histórico, ferramentas ou cabeçalhos.

O comportamento de falha é fail-open: um tempo limite (padrão 2.000 ms), um non-2xx, um host inacessível, uma resposta malformada ou uma seleção fora do pool resolve a decisão `rules` e o motivo é prefixado `NadirStrategy: fallback (…)`. Após uma falha na chamada, a estratégia ignora a rede por 30 s, portanto, uma interrupção custa um tempo limite a cada 30 s, em vez de um por solicitação; após 401, 402 ou 403 (chave incorreta ou saldo vazio) espera 5 minutos. Os eventos de roteamento relatam `strategy: "nadir"` somente quando Nadir realmente fez a escolha.

**Quando usar** : tráfego de dificuldade mista em um pool que abrange camadas de modelo (um modelo pequeno, médio e de fronteira), onde sempre-fronteira é o custo que você deseja cortar.

**Alias** : `nadir` (sem alias)

---

#### 7. O decisor plugável `decision` — escolhe o modelo

`decision` pergunta a um** decisor** qual modelo no pool se ajusta à solicitação e, em seguida, restringe o pool a esse modelo e permite que `rules` escolha a conexão (cota, integridade e custo ainda escolhem a conta). O decisor é definido no bloco de decisão do combo — `config.decision` quando os botões do roteador ficam na parte superior de `config` (o que o painel escreve) ou `config.auto.decision` próximo a `config.auto.routerStrategy`:

| `decider`     | Quem responde                                                                                                                 | Precisa                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), modelo padrão `jev-latest`                                 | uma conexão `typesafe` ou a chave env          |
| `http`        | sua própria decisão em `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ou `"openai-chat"` (conclusões de bate-papo) | `baseUrl` + `model`; chave opcional            |
| `combo-model` | um dos seus modelos de provedor, chamado em processo como o juiz de fusão                                                     | `model` como `provider/model` (sem combinação) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Campos (validados por um esquema estrito ao salvar e novamente no momento da solicitação):

- `decider` — `systemone`, `http` ou `combo-model`.
- modelo `model` — TypeSafe, o modelo de decisão em seu URL ou o `provider/model` de uma chamada de modelo combinado (até 200 caracteres).
- `baseUrl` — `http` somente: um `http(s)` URL de até 500 caracteres, sem credenciais, consulta ou fragmento. Um URL apontando para este OmniRoute (loopback + `PORT`) é recusado.
- `wire` — somente `http` : `systemone` (padrão) ou `openai-chat`.
- `connectionId` — a conexão armazenada cuja chave é usada (somente dentro das conexões permitidas da chave API chamadora). Sem ele, `systemone` lê uma conexão `typesafe` e todo decisor de rede volta para `OMNIROUTE_DECISION_API_KEY`. Não há campo `apiKey` : uma chave nunca é armazenada em um combo.
- `timeoutMs` — inteiro, 100–5000, padrão 2000.
- `minConfidence` — 0–1; uma resposta de menor confiança volta para `rules` (um decisor que não relata nenhuma confiança conta como 0).
- `descriptions` — até 50 entradas (chave até 300, texto até 1000 caracteres), digitadas por ID de modelo ou `provider/model`; entradas não definidas obtêm uma descrição de classificação de custo gerada.

**Bandeira.** `COMBO_DECISION_ROUTER_ENABLED` (padrão `false`) bloqueia todos os decisores. Enquanto estiver desativado, um combo `decision` não lê nenhuma credencial, não faz nenhuma chamada e roteia com `rules`; o log diz `fallback (disabled)`. Uma chave armazenada sozinha nunca a ativa. Combos sem bloco de decisão não são afetados.

**O que sai da caixa.** Apenas o texto da última mensagem do usuário (até 8.000 caracteres; chat/Claude `messages` ou Respostas `input`) e o menu de ids dos modelos com suas descrições. Nunca o prompt do sistema, Respostas `instructions`, ferramentas, histórico, cabeçalhos ou dados da conta. As chamadas de rede passam pela proteção de saída do provedor sem novas tentativas, sem redirecionamentos e com um limite de resposta de 64 KB. A chamada `combo-model` é sem streaming, sem ferramentas, `temperature: 0`, com um orçamento de 256 tokens; uma decisão iniciada dentro de uma chamada de decisão é recusada.

**Comportamento de falha** é fail-open: qualquer falha é resolvida para a decisão `rules`, e o motivo é `decision(<decider>): fallback (<reason>)`, com `<reason>` um de `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` ou `no_user_text`. Após um tempo limite, erro HTTP ou erro de rede, o endpoint é ignorado por 30 s. Uma escolha bem-sucedida diz `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Nenhum URL, chave, prompt ou corpo upstream chega ao log.

O construtor combo mostra esses campos quando a estratégia do roteador é `decision`, com as descrições geradas como espaços reservados e um** Decisão de teste** botão que chama `POST /api/combos/decision-preview` uma vez com as configurações não salvas (mesmo sinalizador).

**Quando usar** : tráfego de dificuldade mista em que você deseja que a camada seja escolhida por solicitação por um classificador de sua escolha, não por Nadir especificamente.

**Alias** : `decision` (sem alias)

---

### Estratégias de roteador personalizadas

Você pode registrar sua própria implementação `RouterStrategy` por meio do API público:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Então use-o:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Guia de seleção de estratégia de roteador

| Caso de uso                   | Estratégia  | Razão                                      |
| ----------------------------- | ----------- | ------------------------------------------ |
| Carga de trabalho equilibrada | `rules`     | — padrão considera todos os fatores        |
| Minimizar custos              | `cost`      | Sempre escolhe o mais barato               |
| Minimize a latência           | `latency`   | Escolhe o fornecedor confiável mais rápido |
| SLOs estrito                  | `sla-aware` | Filtros por limites p95/error/cost         |
| Bate-papo multiturno          | `lkgp`      | Persistência da sessão                     |
| Dificuldade mista             | `nadir`     | Escolhe a camada do modelo por prompt      |
| Classificador próprio         | `decision`  | Seu decisor escolhe o modelo               |

Campos com reconhecimento de SLA:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Adequação a tarefas

Mais de 30 modelos avaliados em 6 tipos de tarefa (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Oferece suporte a padrões curinga (por exemplo, `*-coder` → pontuação alta em programação).

## Recapitulação das variantes automáticas

`AutoVariant` em `autoPrefix.ts` declara** 7 valores** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together com `auto` simples (tratado por `parseAutoPrefix()` como `variant: undefined`) e as duas sobreposições de camada plana `auto/subscription` e `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` em `builtinCatalog.ts`), existem** 10 modelo plano IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Além disso, as composições `auto/<category>[:<tier>]` e [`auto/<family>[:<tier>]`](#model-families-and-tiers) e os aliases `auto/best-*` / `auto/pro-*` em `builtinCatalog.ts` também são resolvidos.

## Como os níveis se encaixam no Auto-Combo

A função de pontuação de 16 fatores (`open-sse/services/autoCombo/scoring.ts`) trata a
associação a níveis como dois sinais: `tierPriority` (0.0476) e `tierAffinity` (0.0476). Consulte a
[tabela canônica de fatores de pontuação](#how-it-works-persisted-auto-combos) acima para ver o conjunto
completo de `DEFAULT_WEIGHTS` — as substituições específicas de cada pacote (ship-fast/cost-saver/quality-first/
offline-friendly) estão listadas na tabela "Perfis de pesos por pacote".

O nível, por si só, **não** força o Nível 1 a vir primeiro — se a latência do Nível 1 for ruim ou
a relação entre custo e qualidade não for ideal, o Nível 2 vence. Para forçar a ordenação por níveis, use a
estratégia de combo `priority` e organize os provedores por nível.

Para favorecer fortemente o Nível 1 (assinatura), aumente o peso de `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Consulte [`docs/guides/TIERS.md`](../guides/TIERS.md) para ver as definições dos níveis e a classificação dos provedores.

## Teste e cobertura

### Matriz determinística de decisão de roteamento (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` prova o roteamento** decisão** das estratégias públicas que cobre de ponta a ponta através do pipeline combinado real com um upstream simulado. A cobertura inclui:

- 18 das 22 estratégias públicas `ROUTING_STRATEGY_VALUES` (ordenadas, ponderadas, custos, contexto, fusão,…); `quota-weighted`, `cache-optimized`, `pipeline` e `jev` não são exercidos pela matriz e dependem de seus próprios testes unitários.
- `quota-share` (interno) ponta a ponta: DRR imparcialidade + despriorização da saturação por meio da costura `selectQuotaShareTarget` real (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- cobertura de transferência universal `context-relay` em todas as contagens de destino.

Este conjunto é executado em CI (`test:integration` job) com `--test-concurrency=1` e `--test-force-exit`, portanto é determinístico e não requer credenciais ativas.

### Fumaça ao vivo fechada (NOT em CI — provedores reais)

| Comando                                | O que isso faz                                                                                    |
| :------------------------------------- | :------------------------------------------------------------------------------------------------ |
| `npm run test:combo:live`              | Roteamento real em processo com `RUN_COMBO_LIVE=1`; captura instantâneo de um DBOmniRoute ao vivo |
| `npm run test:combo:live:vps`          | chamadas HTTP em um servidor OmniRoute ativo (set `COMBO_LIVE_BASE_URL`)                          |
| `npm run test:combo:live:vps:failover` | O mesmo, com cenários de failover deliberados                                                     |

Esses testes de fumaça exercitam o caminho real do fio (conclusão → do provedor → combinado). Eles são excluídos intencionalmente do CI porque exigem credenciais ativas e acesso VPS.

---

## Arquivos

| Arquivo                                                   | Propósito                                                                                                                                     |
| :-------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Função de pontuação de 16 fatores, `DEFAULT_WEIGHTS`, norma do pool                                                                           |
| `open-sse/services/autoCombo/taskFitness.ts`              | Pesquisa de aptidão da tarefa do modelo ×                                                                                                     |
| `open-sse/services/autoCombo/engine.ts`                   | Lógica de seleção, bandido, limite orçamentário                                                                                               |
| `open-sse/services/autoCombo/selfHealing.ts`              | Exclusão, investigações, modo de incidente                                                                                                    |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 perfis de peso (envio rápido, econômico, qualidade em primeiro lugar, compatível com off-line, confiabilidade em primeiro lugar, modo caos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | analisador de prefixo `auto/` + 6 variantes                                                                                                   |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Constrói `AutoComboConfig` na memória a partir de conexões ao vivo                                                                            |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Gancho de teste para zombar do registro do provedor                                                                                           |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 estratégias)                                                                                                    |
| `src/sse/handlers/chat.ts`                                | Integração: curto-circuito de prefixo automático                                                                                              |

# OmniRoute Auto-Combo Engine (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Para os utilizadores** : Procura um arranque rápido? Consulte o [Guia do utilizador do Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) para obter explicações e exemplos simples.

<!-- -->

> Cadeias de modelos autogeridas com pontuação adaptativa + encaminhamento automático de configuração zero

## Encaminhamento automático de configuração zero (prefixo `auto/` )

Nenhuma criação de combo é necessária. Utilize `auto` ou uma variante `auto/` diretamente no seu cliente.

### Exemplos rápidos

| Modelo ID           | Comportamento                                                                                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Modelos de fornecedores elegíveis, estratégia LKGP e pesos equilibrados                                                                                           |
| `auto/coding`       | Pesos de qualidade em primeiro lugar para tarefas de codificação                                                                                                  |
| `auto/fast`         | Favorece menor latência e fornecedores saudáveis                                                                                                                  |
| `auto/cheap`        | Pesos de poupança de custos: pontua os modelos do último fornecedor bom conhecido; o preço pesa mais, mas não é uma classificação estritamente mais barata        |
| `auto/subscription` | Apenas quota incluída no plano, verificada ao vivo; um pool vazio retorna HTTP 503, nunca um substituto cobrado                                                   |
| `auto/thrifty`      | subscrição → keyless → grátis → barato → premium, um degrau de cada vez; pode cobrar                                                                              |
| `auto/offline`      | Favorece a disponibilidade de quotas e a saúde do prestador (`offline-friendly` pack); os pedidos — de inferência não offline ainda vão para fornecedores remotos |
| `auto/smart`        | Pesos de qualidade em primeiro lugar com uma taxa de exploração de 10%                                                                                            |
| `auto/lkgp`         | LKGP explícito, com os mesmos pesos do `auto` padrão                                                                                                              |
| `auto/chaos`        | Painel paralelo com um modelo por fornecedor, até cinco por defeito, devolvendo uma resposta                                                                      |

As variantes de peso mantêm a aderência LKGP, pelo que `fast` e `cheap` expressam preferências em vez de garantir a menor latência ou preço em cada pedido. Dentro do último fornecedor bom conhecido, apenas as rotas que pesam o preço mais pontuam os modelos; os restantes usam o primeiro da piscina. `auto/chaos` faz várias chamadas upstream. `auto/thrifty` pode utilizar capacidade paga; o regresso à quota do plano depende da elegibilidade renovada e do tempo de espera da ligação, e não apenas do tempo de reposição. Consulte [Encaminhamento que prioriza a subscrição](./SUBSCRIPTION_LADDER.md).

Claude Code tem a sua própria ordem no `auto` simples: Claude Sonnet faz até duas tentativas, a segunda noutra conta, se existir, e depois o pedido continua na ordem habitual, começando por outro fornecedor, se existir um que satisfaça o pedido. Um modelo Sonnet que é demasiado pequeno para o pedido, ou que não é conhecido por ler as suas imagens, não é o primeiro. Uma conversa mantém o mesmo modelo Sonnet enquanto atende. Escolhendo um** Variante automática padrão** diferente de "Último fornecedor válido" ( → Routing Settings ) desativa isto, mas este padrão aplica-se ao `auto` simples de cada cliente. Outros clientes e as rotas `auto/…` mantêm o seu pedido. Quando o Vision Bridge move um pedido de imagem para um modelo de visão, este vem em primeiro lugar.

### Categoria × Composição da camada (`auto/<category>:<tier>`)

Sufixos estilo OpenRouter separados** que tipo de percurso** (categoria) de** como otimizá-lo** (camada), para que os possa compor livremente (#4235 Fase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categorias** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` mantêm modelos com capacidade de visão; `reasoning` mantém os modelos reasoning/thinking. `coding` e `chat` não adicionam um filtro de capacidade. As categorias que não são de chat selecionam os pesos de qualidade antes de qualquer substituição de nível.
- **Camadas** (escolha os pesos de pontuação/filtro de pool): `fast` (envio rápido) · `cheap` (alias `floor`, poupança de custos) · `reliable` (integridade do disjuntor + estabilidade de latência) · `free` / `pro` (filtre o pool por nível de modelo através do `classifyTier` — nível gratuito vs. premium). `subscription` e `thrifty` aplicam a [escada de assinatura](./SUBSCRIPTION_LADDER.md) baseada na ligação.

| Exemplo                | Resolve                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `auto/coding:fast`     | pool qualificado, pesos de baixa latência                                             |
| `auto/coding:cheap`    | pool elegível, pesos de poupança de custos (também conhecido por `auto/coding:floor`) |
| `auto/reasoning:pro`   | Apenas modelos reasoning/thinking, nível premium                                      |
| `auto/vision`          | modelos com capacidade de visão com pesos de qualidade em primeiro lugar              |
| `auto/multimodal:free` | modelos com capacidade multimodal, apenas nível gratuito                              |

Qualquer `auto/<category>[:<tier>]` válido é resolvido a pedido; um subconjunto seleccionado é anunciado em `/v1/models` e no painel (`AUTO_SUFFIX_VARIANTS` em `open-sse/services/autoCombo/builtinCatalog.ts`). A filtragem Category/tier é** fechado com falha por defeito** : se nenhum modelo elegível corresponder, a rota será [recusada com HTTP 503](#when-an-auto-route-is-refused-http-503). O filtro é `narrowPoolByCategoryTier` em `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` restaura o substituto herdado category/tier para o pool completo quando o filtro não corresponde a nada; isto pode descartar o nível solicitado ou a restrição de capacidade. Os filtros da família de modelos nunca utilizam este substituto, o encaminhamento apenas por subscrição ainda requer capacidade verificada incluída no plano e uma rota fechada por uma configuração do operador ou por uma eliminação de conta da chave API permanece fechada.

### Famílias e níveis modelo

`auto/<family>` apenas mantém os modelos de uma família, de qualquer fornecedor ligado. A exceção é `auto/zai`, que mantém os modelos do fornecedor z.ai. As famílias estão `MODEL_FAMILIES` em `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` e o painel listam cada família que uma conta ligada pode servir.

Algumas famílias são uma linhagem de uma família mais alargada:

| Família mais alargada | Mantém             | Uma linha deste                                                  |
| --------------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`            | cada modelo GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`         | cada modelo Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

As famílias Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` e `auto/claude-fable`) não partilham modelos.

Uma família ocupa os mesmos níveis de uma categoria. A rota mantém então os modelos que correspondem às duas partes:

| Exemplo                     | Resolve                                                |
| --------------------------- | ------------------------------------------------------ |
| `auto/gpt-sol:subscription` | modelos GPT Sol, apenas nas contas cujo plano os cobre |
| `auto/claude-opus:cheap`    | modelos Claude Opus, pesos económicos                  |
| `auto/gpt:free`             | modelos GPT, apenas nível gratuito                     |

Qualquer `auto/<family>:<tier>` válido é resolvido a pedido, mas apenas as famílias simples são listadas. Sem uma camada, uma família utiliza os pesos padrão. Quando nenhum modelo ligado se ajusta, a rota é [recusada com HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligência do modelo ao vivo:** a aptidão do encaminhamento automático é informada ao vivo** Arena ELO** classificações +** modelos.dev** dados da camada quando o sinalizador `ARENA_ELO_SYNC_ENABLED` está ativado (caso contrário, volta ao mapa de aptidão estático).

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
2. Consulta tudo** ligações de provedor ativas** do banco de dados
3. Aplica filtros de credenciais, visibilidade do modelo e elegibilidade
4. Cria candidatos lógicos provider/model a partir de modelos disponíveis, mantendo listas de permissões de contas qualificadas para envio
5. Constrói um** combinação virtual** na memória (não armazenado em DB)
6. Percursos utilizando a estratégia + LKGP do perfil de peso da variante selecionada

Os modelos conhecidos apenas de chamada de ferramenta (ScaleDown Toolcall e Toolcall Fast em OpenRouter, ScaleDown Toolcall em Kilo Code) são excluídos dos candidatos descobertos automaticamente, incluindo o substituto de catálogo: não podem produzir uma resposta de texto final. As solicitações diretas de modelo e destinos combinados explicitamente configurados permanecem disponíveis.

**Propriedades principais:**

- ✅** Sempre ativo:** Sem alternância, sem criação de combo, sem necessidade de configuração
- ✅** Dinâmico:** Reflete automaticamente os fornecedores conectados atuais
- ✅** Aderência da sessão:** LKGP garante que o último fornecedor bem-sucedido é priorizado
- ✅** Consciente de múltiplas contas:** Os candidatos lógicos provider/model mantêm listas de permissões de contas qualificadas
- ✅** Não é necessário nenhum combo guardado:** A configuração virtual permanece na memória; métricas de encaminhamento normais e o estado de tempo de execução ainda podem persistir

### Quando uma rota `auto` é recusada (HTTP 503)

Algumas rotas `auto` são** fechado** : quando ninguém os consegue servir, OmniRoute responde HTTP 503 em vez de preencher a rota do resto do catálogo ativo. O pedido não chega a nenhum fornecedor e o modelo de fallback global também não responde por ele. Uma rota vazia é fechada quando:

- filtra por família de modelos (`auto/glm`), por capacidade (`auto/vision`) ou pela camada `free`/`pro` (`auto/coding:free`), ou é `auto/subscription`;
- uma configuração do operador decide quem pode servir: `freeAccessPolicy: "strict"` sempre o faz, e `hidePaidModels`, uma lista de visibilidade de modelo e `excludeTosAvoid` fazem quando ignoram um modelo de uma conta conectada, mesmo uma que esteja pausada ou que `auto` deixe de fora;
- a chave API elimina uma conta nesse canal (ver a secção seguinte).

Qualquer outra rota vazia ainda se expande para as ligações ativas.

Quando apenas uma leitura de quota em falta deixa uma rota fechada vazia, o pedido solicita primeiro a quota, renovando o login expirado da conta, se necessário. Espera até 2,5 segundos e verifica novamente a rota antes de ser recusada.

Uma rota fechada apenas por uma configuração ou pela chave, sem filtro próprio, também espera o retorno de um modelo bloqueado, até 90 segundos por defeito, mas apenas pelos bloqueios que um [combo espera](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). O bloqueio deixado por um 429 de um fornecedor sem limites por modelo em OmniRoute (OpenAI ou Mistral, por exemplo) não é um deles. Para tal bloqueio, e para uma conta em pausa, a recusa é imediata e demora o tempo restante.

A mensagem dá o motivo sem nomear as contas. O motivo analisa apenas as contas que a chave pode utilizar:

| Razão                                                                  | O que ajuda                                                                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| A restante quota ainda não é conhecida                                 | Tente novamente em breve; se continuar, inicie sessão na conta novamente                                               |
| As contas correspondentes estão em pausa                               | Tente novamente quando a pausa terminar                                                                                |
| As contas correspondentes já não têm quota                             | Tente novamente após a reposição                                                                                       |
| As contas ligadas pertencem a fornecedores marcados como ToS "evitar"  | Ative "Incluir fornecedores marcados como ToS: evitar em automático" na página Combos ou solicite o modelo diretamente |
| As definições de encaminhamento atuais, ou a chave, não deixam ninguém | Altere-os ou ligue outra conta                                                                                         |
| Nenhum fornecedor conectado corresponde                                | Ligue um ou use uma rota diferente                                                                                     |

Quando a espera é conhecida, a resposta carrega `Retry-After`. `x-should-retry: false` informa o cliente para não repetir o pedido, pois a espera é desconhecida ou dura mais de 60 segundos. Um pedido de streaming que esperou já pode estar com a ligação aberta: recebe o mesmo motivo de um evento de erro, sem estes cabeçalhos.

Um alias de modelo de uma rota `auto` obtém a mesma recusa, a mesma espera pela quota e as mesmas contas eliminadas. Pode ser recusado imediatamente quando a própria rota esperaria por um modelo bloqueado.

Um passo de um combo armazenado não é recusado: quando a sua rota está vazia, o passo seguinte responde e, se nenhum passo puder, o modelo de fallback global ainda poderá. Uma etapa `auto` simples aguarda primeiro pela cota; uma etapa `auto/…` não. As contas que a chave excluída de uma rota ficam fora dela também como uma etapa e como modelo de fallback global.

### Controlo do candidato por chave (#7819, Nível 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = o sufixo depois de `auto/`, ou a literal `auto` para o canal base) é um** somente leitura** endpoint que lista o pool de candidatos atual de um canal `auto/*` decorado com acessibilidade ao vivo, reutilizando as leituras de resiliência existentes (nunca o disjuntor bruto `state`):

- disjuntor do fornecedor — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- arrefecimento da ligação — `rateLimitedUntil` / `testStatus` na linha `provider_connections` resolvida (o estado `unavailable` pode durar mais do que a pausa em cerca de um minuto, enquanto as rotas já utilizam a conta)
- bloqueio de modelo — `isModelLocked(provider, connectionId, model)`

Cada candidato também transporta o sinalizador `excluded` desta chave API. As exclusões são armazenadas por chave API ( tabela `auto_candidate_overrides`, migração `128`) — OmniRoute é de locatário único sem tabela `users`, então `apiKeyId` é a identidade real por chamador mais próxima — e aplicada no ponto de estrangulamento do pool de candidatos em `open-sse/services/autoCombo/virtualFactory.ts` através do `filterExcludedCandidates()` puro e testado em unidade (`open-sse/services/autoCombo/candidateOverrides.ts`). O filtro é** falha aberta** : um apiKeyId/channel não definido ou uma falha de pesquisa DB deixam o pool sem filtro, pelo que um operador sem substituições configuradas vê o encaminhamento idêntico ao byte antes deste recurso. Depois de uma chave eliminar uma conta num canal, um pool vazio permanece vazio: o pedido é [recusado](#when-an-auto-route-is-refused-http-503) em vez de chegar à conta eliminada.

**Adiado para um problema de seguimento:** por candidato pondera a ordenação explícita + (o nível 3 — alimenta os caminhos de estratégia weighted/priority existentes) e fixa uma estratégia `combo.ts` específica por canal `auto/*` (nível 4). Consulte o plano #7819 para a questão em aberto sobre se as substituições devem permanecer por chave API ou tornar-se globais, dado o modelo de locatário único.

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

**Ficheiros de implementação:**

| Ficheiro                                                  | Finalidade                                           |
| --------------------------------------------------------- | ---------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analisador de prefixos (`parseAutoPrefix`)           |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Cria objetos `AutoComboConfig` virtuais              |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Gancho de teste para zombar do registo do fornecedor |
| `src/sse/handlers/chat.ts`                                | Integração: curto-circuito de prefixo automático     |
| `src/shared/constants/providers.ts`                       | entrada do sistema `SYSTEM_PROVIDERS.auto`           |

## Preferências de conta para combos automáticos guardados

O editor Intelligent Auto oferece um opcional** Preferências da conta** secção. Cada ligação pode ser Preferencial, Normal (o predefinido), Reserva ou Eliminada. Várias ligações podem partilhar uma camada. A seleção automática ocorre no primeiro nível elegível, mantendo o seu comportamento scoring/router nesse local; as tentativas falhadas recaem nas restantes contas concretas, preferidas antes do normal antes da reserva. As ligações excluídas nunca são utilizadas por este combo.

A configuração é guardada como `config.accountPreferences`, codificada pela ligação ID:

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

Um mapa omitido ou vazio mantém a rota existente. As preferências não permitem ligações desativadas, concedem acesso à chave API, restauram candidatos bloqueados por quotas ou ignoram verificações de orçamento. Cada tentativa é restrita à sua ligação concreta, pelo que o substituto da conta não pode saltar níveis atrás do router combinado. A afinidade de sessão existente pode manter uma conta elegível; eliminar a conta ligada a um turno nativo interrompe esse turno em vez de alterar as contas silenciosamente.

As preferências configuradas utilizam o caminho automático com reconhecimento de conta: cache de contexto não ligado, pipeline inteligente, caos e atalhos de sombra não são despachados. A cobertura especulativa está desativada para estes pedidos, pelo que as contas de reserva não podem concorrer com as preferenciais. Outras estratégias de combinação não interpretam esta configuração. Alterar um combo para longe de Automático mantém as preferências guardadas para uma troca posterior.

## Nomes combinados que correspondem a um ID de modelo real

Um combo cujo `name` é idêntico a um ID de modelo simples (por exemplo, um combo chamado `gpt-5.5`) é um** padrão intencional e suportado** , não é um bug: é o mecanismo para o fallback do fornecedor de ID de modelo documentado em [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Como a resolução do combo é verificada antes da resolução do ID do modelo simples (`getComboForModel()` in `src/sse/services/model.ts`), um pedido para o id simples `gpt-5.5` é encaminhado através dos alvos do combo (por exemplo, `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) em vez de diretamente para um único fornecedor — que reutiliza a precedência combo-before-rewrite construída para [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) e é testada por regressão por `tests/unit/responses-combo-resolution-3227.test.ts` e `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Criar ou renomear um combo para um nome que oculte um ID de modelo real é** nunca rejeitado** — fazer isso quebraria esse fluxo de trabalho documentado. Em vez disso (#8530), `POST /api/combos` e `PUT /api/combos/[id]` anexam um campo `warning` sem bloqueio à resposta quando o (novo) nome colide com um ID de modelo real:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

No arranque, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) também regista um aviso `[STARTUP]` de uma linha enumerando cada combo existente que oculta um ID de modelo, para que os operadores que acertarem isto por acidente (em vez de intencionalmente, por #6940) tenham um sinal. O auxiliar de deteção reside em `src/lib/combos/modelNameCollision.ts`.

## Chamar um combo personalizado de um cliente

Os combos persistentes ( → Combos Settings) só são utilizados quando o cliente envia os combos** nome exato** no campo `model` — não há correspondência parcial ou difusa do nome do combo e não há prefixo `auto/` envolvido. Ordem de resolução (`getComboForModel()` em `src/sse/services/model.ts`):

1. correspondência exata do nome da combinação (`model: "my-combo"`),
2. prefixo `combo/<name>` (`model: "combo/my-combo"`),
3. mapeamentos combinados de glob do modelo →(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Duas armadilhas comuns:

- **`auto` não usa os seus combos.** `auto`/`auto/*` constrói o seu próprio pool de candidatos com configuração zero e apenas consulta combos persistentes se um combo for literalmente denominado `auto` (não recomendado). Para encaminhar um combo, envie o seu nome exato — não `auto`.
- **`openrouter/auto` é um produto OpenRouter realmente pago** ("Auto Best Available"), e não um alias OmniRoute. É a única entrada do modelo estático do registo OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) e é cobrada separadamente. Utilize as Definições → Routing → Ocultar modelos pagos para os eliminar dos pools `auto`.

Veja [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) e [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) para a confusão original que estes documentos.

### Fallback de sobrecarga confirmada para combos de chat prioritários

Defina `config.fallbackOnlyOnConfirmedOverload` como `true` numa combinação de prioridade com exatamente dois passos `kind: "model"` explícitos. A configuração está desativada por defeito e não altera nada nos outros combos. Aplica-se ao chamar diretamente este combo de chat de nível superior, e não a referências de combo aninhadas expandidas, outras rotas de endpoint ou padrões de combo globais.

A segunda etapa é elegível apenas após uma rejeição `provider_overloaded` estruturada do JSON compatível com OpenAI ou um erro SSE antes da saída. O estado HTTP sozinho, credenciais em falta, erros de política e orçamento e erros após conteúdo, raciocínio ou chamada de ferramenta não se qualificam. Uma curta investigação limitada trata formatos desconhecidos como não elegíveis. Esta combinação não tem qualquer recurso global ou envio especulativo. Ambas as pernas ainda executam as verificações normais de autorização, seleção de ligação e política de pedido, pelo que uma conta com taxa limitada passa para a conta seguinte do mesmo modelo. Uma sobrecarga confirmada termina o seu passo imediatamente, sem tentar as outras contas. O segundo modelo recebe as mensagens originais, sem nota ou resumo de transferência universal.

### Escolha um combo no prompt

Com `PROMPT_TAG_ROUTING_ENABLED` ativado (está desativado por defeito), um `[tag]` no início de uma mensagem do utilizador nomeia o combo que responde. O cliente mantém um modelo selecionado e a pessoa troca os combos enquanto escreve:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Este pedido vai para o combo `audit-pro` e o fornecedor recebe `review the patch`.

- A tag é o nome do combo, com ou sem `combo/`. As maiúsculas e minúsculas contam apenas quando dois combos têm o mesmo nome.
- A etiqueta mais recente é mantida até que outra seja introduzida. O cliente deve enviar toda a conversa, como fazem os clientes agentes.
- Uma etiqueta que não nomeia nenhum combo é texto simples: `[see the docs]` permanece no prompt. O mesmo acontece com o nome de um combo inativo, de um combo sem modelos de chat ou de um combo que a chave API não pode usar.
- O pedido deve solicitar um combo ou `auto` route . Um modelo concreto ganha sempre, mesmo quando um mapeamento combinado do modelo → o envia para um combo.
- Uma chave API fixada, `X-Route-Model`, um gancho de pré-solicitação, tarefa ou encaminhamento de pesquisa na web e uma regra de raciocínio mantêm a sua escolha.
- Uma mensagem que é apenas uma etiqueta ainda escolhe o combo, mas mantém o seu texto, uma vez que alguns fornecedores recusam uma mensagem vazia.

Qualquer pessoa que consiga escrever o aviso pode escolher qualquer combinação que a tecla API possa utilizar. Limite os combos da tecla quando outras pessoas escrevem os prompts.

<a id="how-it-works-persisted-auto-combos"></a>

## Como funciona (combos automáticos persistentes)

O Auto-Combo Engine pontua dinamicamente os candidatos provider/model utilizando** 16 fatores declarados** (definido em `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Os pesos padrão somam `1.0`; os pesos personalizados são renormalizados por `normalizeScoringWeights()`. Três fatores têm peso zero por defeito: `cacheAffinity`, `resetWindowAffinity` e `reliability`. Os pacotes de modo dão `reliability` um peso de `0.03` ou `0.04` em `reliability-first`; `quality` carrega `0.03` por defeito e em `quality-first` e `0.02` nos outros pacotes. `cacheAffinity` também bloqueia a desduplicação do prompt-cache fora da pontuação ponderada.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Fonte: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerar via `npm run docs:render-diagrams`). O nome do ficheiro é histórico; a fonte e o diagrama renderizado mostram todos os 16 fatores declarados em `DEFAULT_WEIGHTS`.

| Fator                 | Peso padrão | Descrição                                                                                                                                                                                                                                |
| :-------------------- | :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429      | Cota restante/espaço limite de taxa [0..1]                                                                                                                                                                                               |
| `health`              | 0.1605      | Pontuação de integridade do disjuntor (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                           |
| `costInv`             | 0.1429      | Inverso** misturado** custo (60% de entrada + 40% de preço do token de saída, normalizado) — mais barato = pontuação mais alta                                                                                                           |
| `latencyInv`          | 0.1143      | Latência inversa p95 normalizada para agrupar — mais rápido = pontuação mais alta                                                                                                                                                        |
| `taskFit`             | 0.0762      | Aptidão do tipo de tarefa (codificação, revisão, planeamento, análise, depuração, documentação)                                                                                                                                          |
| `stability`           | 0.0476      | Estabilidade baseada na variância do desvio padrão da latência — um candidato cujo tempo de resposta oscila com uma pontuação mais baixa                                                                                                 |
| `tierPriority`        | 0.0476      | Prioridade ao nível da conta — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                                      |
| `tierAffinity`        | 0.0476      | Afinidade entre o nível do candidato e o nível recomendado pelo manifesto                                                                                                                                                                |
| `specificityMatch`    | 0.0476      | Correspondência entre a especificidade do pedido (dica manifestada) e a camada do modelo                                                                                                                                                 |
| `contextAffinity`     | 0.0476      | Afinidade entre a necessidade da janela de contexto do pedido e a janela de contexto do modelo                                                                                                                                           |
| `sessionAvailability` | 0.0476      | Disponibilidade da sessão OAuth da ligação candidata para esta sessão (`getOAuthSessionAvailability()`; pontuação das ligações não OAuth 1,0)                                                                                            |
| `connectionDensity`   | 0.0476      | Distribui a carga entre ligações do mesmo fornecedor (anticoncentração)                                                                                                                                                                  |
| `cacheAffinity`       | 0.00        | Afinidade de hash de encontro com a ligação com maior probabilidade de já conter o prefixo de cache de prompt deste pedido (`open-sse/services/combo/promptCacheAffinity.ts`); desativado por defeito (#8008)                            |
| `resetWindowAffinity` | 0.00        | Tendência para ligações cuja janela de reposição de cota é favorável (desativada por defeito)                                                                                                                                            |
| `quality`             | 0.03        | Sinal de qualidade de saída orientado por feedback do rastreador de qualidade de eventos de encaminhamento; os candidatos sem observações recebem um neutro 0,5                                                                          |
| `reliability`         | 0.00        | Parcela de sucesso observada, `1 - failureRate`, de 24 horas de histórico de utilização atrás de um piso de dez amostras (caso contrário, métricas em tempo real); candidatos sem observações são lidos como 1,0. Desativado por defeito |

O rastreador `quality` na memória (`open-sse/services/routing/quality.ts`) fica vazio após um reset a frio, pelo que cada candidato pontua um `0.5` neutro até que as primeiras observações cheguem.

> **Cota ilegível (#15347).** When a provider has a quota fetcher but it returns nothing readable (failed fetch, missing credentials, message-only usage, or a malformed snapshot with no parseable `windows` and no finite `percentUsed`, including `percentUsed: null`), the candidate scores `0` on the `quota` axis and its final score is multiplied by `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`), the same soft-penalty pattern as the connection-status penalty. A failed usage read is evidence about the telemetry, not the provider, so it ranks strictly below any real reading, including a confirmed 100%-used one, but is never hard-blocked or evicted. A provider with no cap reports `unlimited: true` and scores as full quota; a provider with no registered quota fetcher has no telemetry source at all and keeps the default of `100`.

**Sombra:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` conforme indicado em `DEFAULT_WEIGHTS`; os pesos configurados pelo usuário são renormalizados em uma distribuição por `normalizeScoringWeights()` antes da pontuação.

## Pacotes de modo

6 perfis de peso predefinidos em `open-sse/services/autoCombo/modePacks.ts`. Cada pacote substitui imediatamente os pesos padrão para direcionar a seleção para um objetivo. Cada pacote já soma `1.0` (`0.9999` conforme impresso em quatro casas decimais), pelo que `normalizeScoringWeights()` não tem nada de significativo para corrigir quando um pacote está activo — os valores abaixo são, arredondando, os que o marcador aplica.

| Fator                 | envio rápido | economizador de custos | qualidade em primeiro lugar | compatível com off-line | fiabilidade em primeiro lugar | modo caos  |
| :-------------------- | :----------- | :--------------------- | :-------------------------- | :---------------------- | :---------------------------- | :--------- |
| `quota`               | 0.1133       | 0.1133                 | 0.0752                      | **0.3324**              | 0.1133                        | 0.0376     |
| `health`              | 0.2667       | 0.1810                 | 0.1714                      | 0.2667                  | **0.3524**                    | **0.4000** |
| `costInv`             | 0.0276       | **0.3324**             | 0.0276                      | 0.0752                  | 0.0181                        | 0.0140     |
| `latencyInv`          | **0.3048**   | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                        | 0.0186     |
| `taskFit`             | 0.0952       | 0.0952                 | **0.3524**                  | 0.0000                  | 0.0952                        | 0.1905     |
| `stability`           | 0.0000       | 0.0476                 | 0.1429                      | 0.0952                  | 0.1905                        | 0.1714     |
| `tierPriority`        | 0.0376       | 0.0376                 | 0.0276                      | 0.0376                  | 0.0276                        | 0.0040     |
| `tierAffinity`        | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                        | 0.0000     |
| `specificityMatch`    | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                        | 0.0000     |
| `contextAffinity`     | 0.0095       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                        | 0.0186     |
| `sessionAvailability` | 0.0476       | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                        | 0.0476     |
| `resetWindowAffinity` | 0.0000       | 0.0000                 | 0.0000                      | 0.0000                  | 0.0000                        | 0.0000     |
| `connectionDensity`   | 0.0476       | 0.0476                 | 0.0476                      | 0.0476                  | 0.0476                        | 0.0476     |
| `quality`             | 0.02         | 0.02                   | **0.03**                    | 0.02                    | 0.02                          | 0.02       |
| `reliability`         | 0.03         | 0.03                   | 0.03                        | 0.03                    | **0.04**                      | 0.03       |

Notas:

- **Os pacotes carregam `quality` e `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) e substitua o mapa de peso por grosso (`weights = pack`, e não uma fusão). `DEFAULT_WEIGHTS` carrega `quality 0.03 / reliability 0`; selecionar `balanced`/`default` mantém estes padrões, selecionar um pacote utiliza os valores do pacote acima. Num pool frio (sem observações ainda, logo `quality 0.5` e `reliability 1`) estes dois factores adicionam `+0.04` sob um pacote genérico (`0.03 + 0.01`), `+0.045` sob `quality-first` e `+0.05` sob `reliability-first`.
- `tierAffinity`, `specificityMatch` e `resetWindowAffinity` são explicitamente `0` em cada pacote.
- A ênfase de cada pacote em resumo:
  - **envio rápido** → latencyInv 0,3048 + health 0,2667 (ligações íntegras e de baixa latência)
  - **economizador de custos** → costInv 0,3324 (vitória dos tokens mais baratos)
  - **qualidade em primeiro lugar** → taskFit 0,3524 estabilidade + 0,1429 qualidade + 0,03, a mais elevada de qualquer pacote (melhor modelo para a tarefa, consistente)
  - **compatível com off-line** cota → 0,3324 + health 0,2667 (headroom máximo independentemente de speed/cost)
  - **fiabilidade em primeiro lugar** saúde → 0,3524 estabilidade + 0,1905 fiabilidade + 0,04, a mais alta de qualquer pacote (menos surpresas)
  - **modo caos** → health 0,4000 + taskFit 0,1905 (o pacote de pesos `auto/chaos` atribui aos membros do painel; o fan-out paralelo não lê estes pesos e este não é um perfil de injecção de falhas, ver [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Controlos por solicitação (cabeçalhos) — #6023 / #6024 / #6025 / #3470

Um combo `auto` pode ser dirigido** por solicitação** através de três cabeçalhos, sem alterar a configuração armazenada do combo. Estas aplicam-se apenas à estratégia `auto` e apenas ao pedido que as transporta; os `modePack`/`budgetCap`/`budgetFallback` guardados do combo são utilizados quando o cabeçalho está em falta.

| Cabeçalho                     | Aceita                                                                                                                                                                                                   | Efeito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | um alias predefinido (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ou um nome de pacote em bruto (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Substitui os pesos de pontuação deste pedido. `balanced`/`default` força os pesos padrão (sem pacote). Os valores desconhecidos são ignorados (configuração preservada).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget`          | um número positivo (máximo USD por pedido)                                                                                                                                                               | Teto de custos rígido: os candidatos cujo custo estimado o excede são filtrados antes da seleção. O que acontece quando** cada** candidato excede é controlado por `X-OmniRoute-Budget-Fallback` abaixo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (default, aliases: `cheapest-viable`, `soft`) ou `strict` (aliases: `block`, `hard`)                                                                                                          | `cheapest`: volta ao candidato globalmente mais barato, embora ainda exceda o limite (comportamento legado). `strict`: recusa-se a selecionar — o pedido falha rapidamente com `HTTP 402` em vez de gastar demasiado silenciosamente. Os valores desconhecidos são ignorados.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Effort`          | `auto` (outros valores reservados)                                                                                                                                                                       | Nos destinos OpenAI Chat Completions, o gateway resolve `auto` para `low`, `medium` ou `high` a partir da última mensagem do utilizador, comprimento do contexto e resultados da ferramenta antes do turno atual. Ignora os eventos após a última mensagem do utilizador para manter o esforço estável num loop de ferramentas. Os controlos explícitos do cliente têm precedência. Um objeto `reasoning` contendo apenas um `exclude` booleano controla a visibilidade, pelo que cada alvo de combinação pode ainda aplicar o seu esforço. O gateway preserva `exclude` e adiciona `reasoning.effort` nos destinos que aceitam esse objeto. O cabeçalho não tem qualquer efeito nos alvos Claude ou Gemini (consulte `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Por exemplo, com `reasoning: {"exclude": true}`, um `-medium` primário e um `-xhigh` substituto solicitam raciocínio oculto, mas utilizam diferentes níveis de esforço. O envio de `reasoning: {"exclude": true, "effort": "low"}` mantém `low` em ambas as tentativas. O sinalizador de visibilidade por si só nunca opta por um pedido em esforço adaptativo. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

A resolução é uma função pura (`open-sse/services/autoCombo/requestControls.ts`); os valores resolvidos alimentam as entradas `config.modePack` / `config.budgetCap` / `config.budgetFallback` existentes do motor. O `config.budgetFallback` armazenado de um combo ("strict" | "mais barato") define a política persistente; o cabeçalho substitui-o para uma única solicitação.

Para um orçamento flexível, é utilizado o mesmo conjunto de modelos elegíveis para a escolha inicial e novas tentativas, independentemente da estratégia do router. Se pelo menos um modelo for adequado, uma tentativa falhada não resultará em modelos cujo custo estimado exceda o limite máximo. Se nenhum dos candidatos iniciais se ajustar, apenas o(s) modelo(s) de estimativa mais baixa permanecerão na ordem de repetição inicial. Uma recuperação da mesma família elegível pode ainda utilizar um irmão que não esteja listado no combo, mas apenas com uma estimativa conhecida dentro do teto (ou não superior à estimativa mais baixa quando se aplica o substituto suave). Com um orçamento rigoroso, a recuperação também deve ter uma estimativa conhecida dentro do teto.

## Todas as estratégias de encaminhamento

O mecanismo de combinação do OmniRoute suporta** 22 estratégias de encaminhamento** (declarado em `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). O próprio mecanismo Auto Combo está exposto na estratégia `auto` ; os restantes estão disponíveis para combos persistentes.

| Estratégia          | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                    |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Lista ordenada do primeiro alvo com prioridade explícita                                                                                                                                                                                                                                                                                                                                                                     |
| `weighted`          | Sorteio aleatório proporcional por pedido por peso alvo; os outros alvos tornam-se substitutos (ver abaixo)                                                                                                                                                                                                                                                                                                                  |
| `round-robin`       | Percorrer os alvos por ordem, em lotes fixos (3 sucessos por alvo por defeito; ver abaixo)                                                                                                                                                                                                                                                                                                                                   |
| `context-relay`     | Ordem de prioridade mais um resumo da transferência quando a conversa passa para outra conta                                                                                                                                                                                                                                                                                                                                 |
| `fill-first`        | Preencha a quota de cada destino antes de passar para o próximo                                                                                                                                                                                                                                                                                                                                                              |
| `p2c`               | Experimente dois alvos e prefira o mais saudável e mais rápido                                                                                                                                                                                                                                                                                                                                                               |
| `random`            | Embaralhamento fresco de Fisher-Yates por solicitação; pedidos consecutivos podem começar no mesmo destino                                                                                                                                                                                                                                                                                                                   |
| `least-used`        | Escolha o destino com o menor número de pedidos registados neste combo (por modelo de conta + )                                                                                                                                                                                                                                                                                                                              |
| `cost-optimized`    | Experimente primeiro o preço mais baixo do token de entrada do catálogo; os preços desconhecidos vão por último (não o custo final do pedido)                                                                                                                                                                                                                                                                                |
| `reset-aware` ⭐    | Pontuação de sobras de sessão e quota semanal, bem como urgência de redefinição; quase-laços giram                                                                                                                                                                                                                                                                                                                           |
| `reset-window`      | Prefira destinos cuja janela de quotas seja reposta mais cedo                                                                                                                                                                                                                                                                                                                                                                |
| `expiry-first`      | Gastar primeiro a conta cuja quota expiraria sem ser utilizada — o valor restante mais elevado com o prazo de reposição mais próximo vai primeiro                                                                                                                                                                                                                                                                            |
| `headroom`          | Escolha o alvo com o maior espaço de cota restante                                                                                                                                                                                                                                                                                                                                                                           |
| `quota-weighted`    | Distribuir os pedidos por disponibilidade de quota e carga em voo; preservar a afinidade da sessão                                                                                                                                                                                                                                                                                                                           |
| `strict-random`     | Baralho embaralhado por combo: cada alvo é utilizado uma vez antes de voltar a baralhar; o último de um ciclo nunca inicia o seguinte                                                                                                                                                                                                                                                                                        |
| `auto`              | Utilizar pontuação de combinação automática (16 fatores) —** recomendado**                                                                                                                                                                                                                                                                                                                                                   |
| `lkgp`              | Último caminho válido (fixa o último fornecedor bem-sucedido e depois volta às regras)                                                                                                                                                                                                                                                                                                                                       |
| `context-optimized` | Experimente primeiro a maior janela de contexto conhecida (limites de capacidade do modelo resolvidos)                                                                                                                                                                                                                                                                                                                       |
| `cache-optimized`   | Prefira a ligação elegível que provavelmente conterá o prefixo do prompt na cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                  |
| `fusion` 🧬         | Distribua-se por um painel de modelos em paralelo e, em seguida, sintetize uma resposta através de um juiz (ver abaixo)                                                                                                                                                                                                                                                                                                      |
| `pipeline`          | Execute os destinos sequencialmente, encadeando a saída de cada passo na entrada do passo seguinte; apenas a resposta final é devolvida (#6396)                                                                                                                                                                                                                                                                              |
| `jev`               | Lista de preferências ordenadas pelo utilizador; Jev admite quais as entradas que são executadas para este pedido. Vencedor primeiro, os restantes ficam com o seu pedido. Pago: chamado apenas quando `COMBO_JEV_STRATEGY_ENABLED` está ativado (padrão desativado); cada chamada envia um trecho limitado, ou a consulta de pesquisa ou página URL, para api.typesafe.ai. Volta ao seu pedido quando indisponível (#15276) |

⭐ = Novo na v3.8.0 · 🧬 = Novo na v3.8.36

A estratégia `jev` faz chamadas TypeSafe pagas apenas quando `COMBO_JEV_STRATEGY_ENABLED` está activado. Uma chave TypeSafe armazenada por si só não o habilita. Com a flag desactivada, o combo mantém a ordem da operadora sem efectuar essa chamada (`open-sse/services/combo/jevAsk.ts`). Quando OmniRoute não encontra nenhum texto do utilizador para enviar, o combo também mantém esta ordem sem uma chamada. Apenas lê `messages`, `input` e `prompt`, pelo que isto abrange uma reclassificação, um pedido de incorporação cujo `input` é uma lista, uma imagem numa conversa sem texto e uma pesquisa ou pesquisa de página num combo que escolheu `jev` apenas para chat.

Um combo pode também escolher `jev` para a sua rota `search` ou `web-fetch`. Esta rota envia a consulta de pesquisa ou a página URL para api.typesafe.ai, nunca os resultados ou o texto da página. O URL fica sem o seu userinfo, o seu fragmento e os parâmetros de consulta que não estão na lista de permissões em `open-sse/services/combo/jevWebCapabilities.ts`; o seu caminho é enviado tal como está. O fornecedor escolhido por Jev é executado em primeiro lugar e todos os outros alvos permanecem no seu pedido como substituto.

### Ordem de prioridade e pedido de compatibilidade

`priority` começa com o pedido guardado no combo. Esta é a linha de base, não uma promessa de que o primeiro destino configurado será tentado para cada pedido.

Por exemplo, um pedido curto pode manter a ordem guardada, enquanto um pedido longo pode tentar primeiro um modelo de classificação inferior. Se for estimado que o pedido excede o limite de contexto conhecido de um alvo e restam vários candidatos, o filtro de compatibilidade poderá promover alvos que pareçam adequados. A estimativa pode incluir o orçamento de inputs e de resultados solicitado. Os alvos promovidos mantêm a ordem guardada, e os alvos com janela de contexto subdimensionada ou desconhecida seguem-nos, também na ordem guardada. Uma janela de contexto subdimensionada ou desconhecida não é, por si só, uma eliminação difícil. Um caso ainda reordena os alvos de ajuste: quando a estimativa está acima de uma substituição manual de contexto, mas não mais do que cinco vezes, os alvos de ajuste com uma substituição armazenada vão primeiro, depois aquele alvo de substituição manual e, em seguida, os alvos de ajuste cujo limite vem apenas do catálogo. Uma substituição armazenada pode vir da descoberta automática do modelo, bem como de uma edição do operador.

A opção de combinação `demoteZeroOutputHeadroom`, desativada por defeito, permite que a saída solicitada também altere a ordem. Com ele ativado, quando um pedido solicita raciocínio e o teto de produção conhecido de um alvo de raciocínio é igual `max_tokens`, os alvos posteriores com um teto maior conhecido são tentados antes dele, porque o raciocínio pode utilizar todo o orçamento antes do início da resposta. Ative-o nas definições avançadas do combo (“Experimente primeiro os modelos com mais espaço de saída”) ou configure-o no `config` do combo. Os padrões de combinação global e as substituições do prestador recusam-no.

A opção apenas altera a ordem. Nunca aumenta o `max_tokens` do cliente, pelo que por si só envia o mesmo valor para o alvo com o teto maior (`open-sse/services/reasoningTokenBuffer.ts`). O teto maior é utilizado em dois casos:

- Um pedido no formato OpenAI vai para um alvo no formato Claude com um orçamento de pensamento numérico. O tradutor adiciona este orçamento a `max_tokens`, até ao tecto da meta (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` está definido acima do valor solicitado. OmniRoute eleva então `max_tokens` para esse piso, até ao tecto do alvo.

Cinco coisas limitam a mudança:

- Uma meta definida para avançar apenas quando a quota se esgotar mantém o seu lugar, e nenhuma meta posterior se move à frente dela.
- Num combo `weighted`, um alvo cujo passo tenha um peso `0` nunca avança. Continua a ser um substituto.
- Um destino com uma janela de contexto desconhecida nunca passa por uma que seja adequada.
- Nenhum alvo se move de um grupo de contexto para outro. Quando se estima que o pedido excede o limite de contexto conhecido de um destino, os destinos adequados com uma substituição de contexto armazenada formam um grupo que fica à frente dos apenas de catálogo, mesmo sem espaço de saída restante. `priority` e `auto` dividem os grupos apenas quando a estimativa está acima de uma substituição manual de contexto, mas não mais do que cinco vezes (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` mantém o pedido guardado.

A opção não tem qualquer efeito nos combos `round-robin`, `jev`, `fusion` e `pipeline`. Também não reordena as entradas de um combo que execute um combo aninhado com `nestedComboMode: "execute"`; a combinação aninhada segue a sua própria configuração. Em estratégias como `cost-optimized`, `least-used` e `random`, a afinidade prompt-cache é executada posteriormente e pode reordenar os destinos novamente. No `context-relay` isto acontece apenas quando o cliente envia um `prompt_cache_key`, no nível superior ou em `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separadamente, se `evalRouting` estiver ativado, os resultados recentes elegíveis da avaliação poderão reordenar os destinos antes de o filtro de compatibilidade ser executado.

Ao investigar uma alteração na ordem, compare os alvos tentados para o pedido real com a lista guardada. Verifique o encaminhamento orientado por avaliação, bem como as janelas e as substituições de contexto dos alvos. O registo `Trying model N/M` fornece a posição na ordem de tentativa do pedido, e não o slot configurado. A ferramenta MCP `omniroute_simulate_route` reporta uma árvore de fallback da lista configurada. Aceita uma estimativa de token para o cálculo de custos, não um corpo de pedido, e não executa o filtro de compatibilidade de pedidos em tempo real. Uma sonda curta ou a simulação podem, portanto, mostrar uma ordem diferente de um pedido longo.

### semântica `weighted`

`weighted` é um** sorteio aleatório proporcional por pedido** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), e não um equalizador:

- Cada solicitação atrai** um** passo com probabilidade `weight / totalWeight`; os restantes passos são ordenados por peso decrescente como a cadeia de fallback para esse pedido.
- Um passo cujo peso é `0` (ou em falta) é** nunca desenhado** embora qualquer outra etapa tenha um peso > 0 — só pode servir de substituto após a falha da etapa desenhada. Somente quando** tudo** os pesos são 0, a seleção torna-se uniforme.
- As etapas cujos alvos são indisponíveis — Provider Circuit breaker `OPEN`, Connection Cooldown, Model Lockout — são removidas do sorteio antes de acontecer (`open-sse/services/combo/targetResolution.ts`), pelo que uma única etapa íntegra pode vencer temporariamente todos os pedidos.
- `stickyWeightedLimit` (configuração de combinação, padrão `1` = desativado) fixa o passo desenhado para tantos sucessos consecutivos antes de redesenhar.

Para rotação estrita utilize `round-robin`; pesos iguais em `weighted` fornecem — estatístico e não equilíbrio estrito —.

### Modo de pipeline agente

Um combo `pipeline` com pelo menos dois modelos pode optar pelo encaminhamento planner/executor com `config.agenticOrchestration.enabled`. O primeiro alvo possui planeamento e respostas finais; o segundo alvo emite chamadas de ferramentas nativas do cliente. OmniRoute deteta continuações de resultados de ferramentas do protocolo de pedido, pergunta ao planeador se é necessária outra ronda de ferramentas e torna dinamicamente o executor ou o planeador a etapa final orientada para o cliente.

`config.agenticOrchestration.contextCompaction` opcional aplica um orçamento de carga útil separado antes de cada planeador ou envio de executor. Active-o explicitamente:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Estes são orçamentos de caracteres JSON serializados selecionados pelo operador, e não janelas de contexto de token ou limites de upstream garantidos. O modelo exato IDs substitui o padrão. Acima do limiar, a compressão remove definições de ferramentas idênticas, corta as provas de ferramentas sobredimensionadas com um resumo e remove grupos históricos completos antigos em direção à proporção desejada. Retém as instruções system/developer, o pedido mais recente do utilizador, a última ronda de ferramentas, incluindo calls/results paralelo e as principais instruções de encaminhamento do Gemini. As instruções de nível superior e as definições das ferramentas são preservadas. Um marcador de omissão regista o histórico removido; trata-se de um recorte determinístico, não de um resumo semântico. Se o contexto fixado ainda exceder o orçamento, o pedido retornará 413 antes de contactar o modelo. Com a compressão desativada ou abaixo do limite, o pedido passa inalterado.

Nas continuações dos resultados da ferramenta, OmniRoute também interrompe a execução quando duas rondas consecutivas concluídas repetem as mesmas chamadas de ferramenta com resultados inalterados, ou quando todos os resultados marcados explicitamente em duas rondas consecutivas falham. Os resultados alterados permitem chamadas repetidas (por exemplo, sondagem). O guarda é reposto num novo pedido do utilizador, agrupa as chamadas paralelas numa ronda e suporta Anthropic, conclusões de chat, respostas e históricos Gemini. O planeador recebe o motivo e possui a resposta final, mesmo que solicite outra ronda de ferramentas.

Os modelos adicionais após o segundo destino são backups de executores ordenados. Uma resposta HTTP ou exceção de transporte com falha avança para o próximo executor, transportando a mesma decisão do planeador e ferramentas nativas, mas o passo do próprio executor solicita e resolve a ligação. A primeira resposta bem-sucedida é devolvida inalterada, incluindo o streaming SSE ; falhas após o início de um fluxo bem-sucedido não podem ser aqui repetidas. Se todos os executores falharem, será devolvida a última falha. O cliente cancela o envio interrompido.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

O executor pode emitir múltiplas chamadas independentes numa resposta. As chamadas dependentes são tratadas em turnos posteriores de resultados da ferramenta do cliente, com o planeador a rever cada resultado. `maxToolRounds` é padronizado como `8` e aceita `1`–`32`; uma vez atingido, o planeador deve produzir a melhor resposta final disponível. As decisões internas do planeador são armazenadas em buffer, enquanto a resposta selecionada orientada para o cliente preserva a preferência de streaming original.

### `round-robin` sticky batch e expansão de conta

O round-robin é em lote, não é um pedido por etapa:

- `stickyRoundRobinLimit` (configuração combinada, depois `comboStickyRoundRobinLimit`, depois `settings.stickyRoundRobinLimit`, padrão** 3** ) mantém o mesmo alvo durante tantos sucessos consecutivos antes de rodar. Defina a substituição combinada como `1` para a rotação de um pedido. O editor combinado mostra o valor efetivo e de que camada veio.
- `connectionAwareExpansion` (configuração combinada, depois definições, predefinição** FALSO** ) expande cada etapa ao nível do fornecedor em metas por conta antes da rotação. As estratégias do Grupo B (prioritária, ponderada, round-robin, aleatória, p2c, menos utilizada, otimizada para custos, lkgp, preencher primeiro, aleatório estrito, otimizada para contexto, otimizada para cache, retransmissão de contexto, fusão, pipeline, jev) mantêm uma visão ao nível do fornecedor até que esta seja ativada. O editor combinado expõe herdar/ligar/desligar; herdar utiliza o padrão global (desligado).
- Encaminhamento de localidade de cache de prompt (`promptCacheAffinityEnabled`, padrão** VERDADE** ) reordena as ligações fixadas para que as chaves de cache correspondentes permaneçam numa conta. Tem precedência sobre o round-robin e a rotação ponderada nos degraus fixados por conta. Desative-o em Configurações padrão → Combo se precisar de rotação rigorosa. Não há substituição por combinado.

Para rotação de várias contas num modelo, prefira** uma etapa de conta dinâmica** ( `connectionId` vazio, pool inteiro) com limite fixo `1`, e não três `connectionId` s fixados. Os passos fixados e a afinidade são recolhidos na mesma conta, mesmo enquanto o contador RR avança.

### Retenção do raciocínio (opt-in)

Por defeito, um combo confirma um alvo de streaming no momento em que o seu primeiro evento carrega o raciocínio. Um alvo que raciocina durante algum tempo e depois é cortado já comprometeu o fluxo, pelo que o combo não pode falhar de forma limpa. A restrição fecha esta lacuna para os combos que pedem por isso:

- Necessita do sinalizador de recurso `COMBO_REASONING_HOLDBACK_ENABLED` (padrão** desligado** ) e `retainReasoningBeforeAnswer: true` no combo** próprio** configuração. As definições dos padrões → Combo nunca o concedem.
- Âmbito: um pedido de conclusão de chat de escolha única e streaming com um histórico de texto simples (sem ferramentas, resultados de ferramentas ou media), sem sessão ligada ou modelo fixado e despacho sequencial (sem cobertura, sem alvo de prioridade protegido). Qualquer outra coisa mantém o comportamento de hoje. É executado dentro da porta de primeira saída por destino, pelo que também necessita de um tempo limite por destino acima de `0`: com o tempo limite desativado, a retenção não é aplicada (o raciocínio flui como habitualmente) e o executor regista um aviso que nomeia o alvo.
- Enquanto o alvo envia apenas raciocínios, eventos de função ou comentários, o fluxo é mantido. O primeiro token de resposta, chamada de ferramenta, recusa, motivo de término ou quadro não reconhecido confirma-o e cada byte retido chega ao cliente uma vez, por ordem. No máximo** 64 KiB** é mantida e o orçamento restante do primeiro resultado da meta ainda se aplica.
- Se o alvo for cortado, expirar ou exceder o limite durante o raciocínio, o combo passa para o alvo seguinte. O mesmo acontece quando a curva fecha no limite de saída (`finish_reason` `length`, ou `max_tokens` em bruto ) apenas após o raciocínio: nada deste alvo atinge o cliente e quando nenhum alvo posterior responde, o combo devolve o seu erro `502` agregado. Apenas um corte ou tempo limite deixa um rascunho; overflow e o limite de saída nunca encaminha um. O rascunho é apenas encaminhado para um destino cujo fornecedor está listado no `reasoningCheckpointProviders` do combo, citado como dados JSON não fidedignos numa mensagem principal do sistema com strings em forma de credencial editadas. Um destino que não esteja listado ou um pedido que possa chamar ferramentas obtém o corpo original. Os raciocínios assinados, encriptados ou ocultos nunca fazem parte de um rascunho.
- O rascunho permanece na memória apenas pelo pedido. Nunca é registado e o despacho que o encaminha é tratado como um pedido sem registo: nenhum registo de chamada, captura de pipeline ou carga útil de pedido retida mantém o corpo que o transporta (os contadores de utilização e resultados ainda são registados).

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

- Necessita do sinalizador de recurso `COMBO_STREAM_CHECKPOINT_ENABLED` (padrão** desligado** ), `resumeStreamFromCheckpoint: true` no combo** próprio** config e um `reasoningCheckpointProviders` não vazio; apenas um alvo posterior de um fornecedor listado pode assumir o controlo. Não precisa `retainReasoningBeforeAnswer`.
- O âmbito é o mesmo que o holdback (streaming, conclusões de chat de escolha única, histórico de texto simples, sem sessão ligada ou modelo fixado, envio sequencial).
- Uma reposição por corte, admitida pelas portas normais, utilizando um slot de `maxGlobalAttempts`. Deve fazer eco de uma âncora exata do texto entregue; o cliente recebe então apenas o que se segue. Sem uma âncora correspondente, ou em caso de qualquer falha, o cliente mantém o seu prefixo e obtém a falha original.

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

`fusion` é a única estratégia que **não** escolhe um único destino. Distribui o prompt
por **todos os modelos do painel em paralelo** e, em seguida, um **modelo avaliador** configurável sintetiza
uma única resposta final a partir de todas as respostas do painel. Adaptada do projeto original `decolua/9router`
(design Fusion da OpenRouter); implementação em `open-sse/services/fusion.ts`.

Como funciona:

0. **Desvio para pedidos com ferramentas** — um pedido que contenha um array `tools` não vazio e
   cujo `tool_choice` não esteja explicitamente definido como `"none"` ignora totalmente o painel: é encaminhado diretamente para
   um único modelo (o avaliador configurado ou `panel[0]`), com `tools`/`tool_choice`
   transmitidos sem alterações. Os membros do painel não têm acesso a ferramentas e a
   diretiva de síntese do avaliador desencoraja a emissão de chamadas de ferramentas, pelo que os clientes
   agênticos/com suporte para chamadas de ferramentas obtêm uma decisão real de chamada de ferramenta em vez de prosa sintetizada (#6771).
1. **Distribuição em leque** (apenas pedidos sem ferramentas) — o prompt é enviado simultaneamente para todos os modelos
   do painel, forçando o modo sem streaming e removendo as ferramentas (o avaliador necessita de
   prosa completa para efetuar a síntese).
2. **Recolha com quórum e período de tolerância** — assim que chegam `minPanel` respostas, é iniciado um curto temporizador
   de tolerância para os modelos atrasados; em seguida, a fusão prossegue com tudo o que tiver sido recolhido.
   Isto limita a penalização do modelo mais lento no tempo total, dentro dos limites de um tempo limite rígido.
3. **Síntese pelo avaliador** — as respostas do painel são anonimizadas (`Source 1`, `Source 2`, … — para que
   o avaliador pondere o conteúdo, e não a marca do modelo) e entregues ao avaliador, que analisa
   consensos / contradições / cobertura parcial / perspetivas únicas / pontos cegos e, em seguida,
   redige **uma** resposta definitiva. A chamada ao avaliador mantém o sinalizador `stream` original
   do cliente + as ferramentas, pelo que o streaming e a utilização subsequente de ferramentas continuam a funcionar.
4. **Degradação controlada** — 0 respostas do painel → `503`; exatamente 1 resposta sobrevivente → essa resposta
   é devolvida diretamente (não há nada para fundir); um painel com um único modelo responde diretamente.

Um membro do painel também pode ser um passo `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) que referencia
outro combo — é resolvido como **uma única voz opaca do painel** (um despacho recursivo completo para o
combo referenciado, e não uma distribuição em leque pelos destinos desse combo), com a mesma proteção
contra profundidade/ciclos que todas as outras estratégias que utilizam combo-ref já usam (#6764).

### Configuração

Configurada no objeto `config` do combo (sem migração de esquema — reutiliza a tabela
`combos` existente):

| Campo                                    | Tipo     | Predefinição              | Finalidade                                                                                                      |
| :--------------------------------------- | :------- | :------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | primeiro modelo do painel | Modelo que sintetiza a resposta final                                                                           |
| `config.fusionTuning.minPanel`           | `number` | `2`                       | Respostas bem-sucedidas necessárias antes de o temporizador de tolerância iniciar (limitado a `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                    | Tempo de espera pelos modelos atrasados após o quórum ser atingido                                              |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`                   | Limite absoluto para impedir que um modelo bloqueado atrase o pedido                                            |

Os valores predefinidos encontram-se em `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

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

Depois, invoque-o como qualquer outro combo: `{"model":"fusion-panel","messages":[...]}`.

## Fábrica virtual de combinação automática

O motor Auto Combo não requer combos predefinidos. Em vez disso, `open-sse/services/autoCombo/virtualFactory.ts` cria candidatos dinamicamente:

1. Puxa `getProviderConnections({ isActive: true })` (todas as ligações habilitadas)
2. Filtra aqueles com credenciais válidas (chave API ou token OAuth não expirado através de `hasUsableOAuthToken()`)
3. Referências cruzadas com `getProviderRegistry()` para disponibilidade de modelo e preços +
4. Para cada tupla `(provider, model, connection)`, constrói um `VirtualAutoComboCandidate`
5. Escolhe `connection.defaultModel` (ou o primeiro modelo do registo) como destino de envio
6. Pontua cada candidato utilizando o `scorePool()` de 16 fatores e o pacote de peso da variante
7. Devolve o `AutoComboConfig` resultante na memória para `handleComboChat()` — nunca persistiu para DB

Isso significa** adicionar um novo fornecedor com `auto/*` ativado expande automaticamente o pool de candidatos** — não é necessária qualquer edição combinada manual. O combo virtual é reconstruído por pedido, de forma a que as ligações recém-adicionadas ou recém-íntegras sejam captadas imediatamente.

O construtor candidato reutiliza linhas de catálogo sincronizadas e personalizadas descodificadas apenas quando o valor SQLite atual permanece inalterado. Não armazena em cache o pool de candidatos, pelo que as edições e remoções do catálogo serão refletidas na próxima compilação.

## Autorrecuperação

- **Exclusão temporária**: Pontuação < 0,2 → excluído durante 5 min (recuo progressivo, máximo de 30 min)
- **Deteção do disjuntor**: OPEN → excluído automaticamente; HALF_OPEN → pedidos de sondagem
- **Modo de incidente**: >50% OPEN → desativar a exploração, maximizar a estabilidade
- **Recuperação após o período de espera**: Após a exclusão, o primeiro pedido é uma "sondagem" com um tempo limite reduzido

## Exploração de bandidos

5% dos pedidos (configuráveis) são encaminhados para fornecedores aleatórios para exploração. Desativado no modo incidente.

Uma conversa que já tem uma conta utilizável não participa em sorteios aleatórios: nem a exploração nem a rotação entre pontuações próximas a movem, porque uma movimentação custa a cache de prompt upstream. Mantém-se no modelo em que abriu mesmo quando está disponível um mais barato: a vantagem de preço de outro modelo não conta para o mover, e um preço mais elevado ainda conta para esse modelo. Muda de modelo quando a pontuação de outro candidato é pelo menos 0,1 mais elevada sem essa vantagem (por exemplo, ambos foram medidos e o outro é muito mais rápido), quando o seu modelo está acima do orçamento solicitado ou quando a sua conta está em pausa, fora da quota ou fora da lista da chave API. Um modelo sem latência medida é pontuado com uma presumida; quando se assume qualquer um dos lados dessa comparação, o outro modelo não conta como mais rápido do que aquele que está a ser utilizado. As novas conversas ainda participam, assim como todos os pedidos quando `disableSessionStickiness` está ativado. Isto aplica-se aos routers `rules` e `score`.

## API

Existe** nenhum endpoint `POST /api/combos/auto` dedicado** — Auto-Combo é consumido de duas formas:

1. **Configuração zero (recomendado):** Envie qualquer pedido de conclusão de chat com `model: "auto"` ou `model: "auto/<variant>"`. A fábrica virtual constrói o combo por pedido — sem persistência, sem necessidade de chamadas API.

2. **Combo persistente com `strategy: "auto"`:** Crie um combo regular através de `POST /api/combos` e defina `strategy: "auto"` mais `config.auto.weights` / `config.auto.candidatePool`. É utilizado o mesmo mecanismo de pontuação; o combo é armazenado em `combos` e reutilizável por ID.

Para descoberta, `GET /api/combos/auto` lista cada variante com o seu pool de candidatos resolvido mais `context_length` / `max_output_tokens` — o MAX nas janelas do pool de candidatos. Os clientes (por exemplo, o plugin opencode) devem anunciar estes valores em vez de `0`: um contexto zero desativa totalmente a compressão automática do opencode, permitindo que as sessões cresçam até que a limpeza do histórico da gateway destrua o contexto. MAX é seguro para anunciar porque o pré-filtro de contexto de combinação automática encaminha pedidos sobredimensionados para candidatos de janelas grandes.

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

### Estratégias de router automático

Os combos `strategy: "auto"` persistentes podem definir `config.routerStrategy` (ou `config.auto.routerStrategy` legacy ) como um dos seguintes:

- pontuação ponderada padrão `rules` —
- `score` — seleciona a pontuação ponderada configurada mais elevada. Os empates exatos preservam a ordem dos candidatos configurada; as amostras `explorationRate` existentes do conjunto classificado completo. Uma conversa em curso permanece no seu modelo, a menos que outra obtenha pelo menos 0,1 pontos a mais sem contar com um preço mais baixo.
- `cost` / `eco` — fornecedor saudável mais barato
- `latency` / `fast` — menor latência p95 com penalização de fiabilidade
- `sla-aware` / `sla` — preferem candidatos que satisfaçam latência p95, taxa de erro e custo opcional SLOs
- `lkgp` — último fornecedor bom conhecido primeiro
- `nadir` — pergunta à decisão de [Nadir](https://getnadir.com) API qual o modelo na pool que o prompt necessita; aceitar, abrir com falha para `rules`
- `decision` — pergunte a um decisor configurado (TypeSafe System One, a sua própria decisão URL ou um dos modelos próprios do combo) qual o modelo na pool que se ajusta ao pedido; atrás do sinalizador `COMBO_DECISION_ROUTER_ENABLED` desativado por defeito, falha na abertura para `rules`

### Estratégias de router em detalhes

O mecanismo de combinação automática expõe 7 plugáveis**RouterStrategy** implementações que pode trocar através do `config.routerStrategy` (ou do legado `config.auto.routerStrategy`). Cada estratégia escolhe um fornecedor do conjunto de candidatos, dado um `RoutingContext` (tipo de tarefa, dicas tool/vision, estimativa de token, política SLA opcional, último fornecedor válido opcional).

#### 1. `rules` (padrão) — pontuação ponderada de 16 fatores

Envolve o mecanismo de pontuação existente. Filtra os candidatos a disjuntores `OPEN` e, em seguida, executa `scorePool()` com o tipo de tarefa atual e `getTaskFitness()`, escolhendo o fornecedor com a pontuação mais elevada.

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

**Quando usar** : Padrão. Utilize quando pretende uma compensação equilibrada entre todos os sinais.

**Alias** : `rules` (sem alias)

---

#### 2. `cost` / `eco` — fornecedor saudável mais barato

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

**Quando usar** : cargas de trabalho sensíveis ao custo, processamento em batch ou trabalhos em segundo plano.

**Aliases** : `cost`, `eco`

---

#### 3. `latency` / `fast` — menor latência p95 com penalização de fiabilidade

Classifica por `p95LatencyMs + (errorRate * 1000)`. A penalização pela taxa de erro garante que os fornecedores não fiáveis têm uma classificação inferior, mesmo que a sua latência nominal seja baixa.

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

#### 4.º Conformidade `sla-aware` / `sla` — latency/error/cost SLO

Pontua cada candidato de acordo com a forma como satisfaz a política SLO configurada:

| Fator                     | Peso | Fórmula                                            |
| ------------------------- | ---- | -------------------------------------------------- |
| Pontuação de latência     | 35%  | `threshold / max(value, ε)`                        |
| Pontuação de erro         | 35%  | `threshold / max(value, ε)`                        |
| Pontuação de saúde        | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)  |
| Pontuação de custo        | 10%  | `threshold / max(value, ε)` ou inverso normalizado |
| Pontuação de estabilidade | 5%   | latência normalizada inversa stddev                |

Quando `hardConstraints: true`, os candidatos são classificados principalmente por** pontuação de violação** (até que ponto excedem qualquer SLO) e depois por pontuação composta. Caso contrário, é apenas a pontuação composta.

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

#### 5. `lkgp` — último bom fornecedor conhecido primeiro

Tenta o** último bom fornecedor conhecido** (se definido) primeiro, depois volta à estratégia `rules`. Útil para a permanência da sessão — o mesmo fornecedor trata dos pedidos de acompanhamento numa conversa.

Quando o preço tem o peso mais elevado (o pacote `cost-saver`, ou pesos personalizados que fazem o mesmo), ele pontua os modelos desse fornecedor e escolhe o melhor. A velocidade conta apenas quando cada um destes modelos tem uma latência medida. Uma conversa permanece no seu modelo atual, a menos que outra ganhe claramente. Com quaisquer outros pesos, escolhe o primeiro modelo da piscina.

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

**Quando usar** : Conversas multivoltas em que pretende que o mesmo fornecedor lide com pedidos de acompanhamento (por exemplo, para armazenamento em cache, continuidade de contexto ou consistência de preços).

**Alias** : `lkgp` (sem alias)

---

#### 6. Escolha do modelo com reconhecimento de prompt `nadir` — via Nadir

Cada estratégia acima classifica os candidatos por telemetria própria; nenhum deles lê o pedido. `nadir` envia o último turno do utilizador mais os ids do modelo do pool para a decisão de [Nadir](https://getnadir.com) API (`POST /v1/bucket`) e encaminha para o modelo que Nadir selecciona nesse menu (`simple` → o modelo mais barato, `complex` → o de fronteira). A ligação que serve este modelo é ainda escolhida por `rules`, portanto, a quota, a integridade e o custo continuam a decidir qual a conta.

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

`OMNIROUTE_NADIR_API_KEY` e `OMNIROUTE_NADIR_BASE_URL` são substitutos de ambiente para as duas strings. `baseUrl` só é necessário para um Nadir auto-hospedado (um `/v1` final é tolerado). As chamadas sem chave chegam ao nível anónimo do Nadir, que tem uma taxa limitada por IP. Com uma chave ( [criar uma](https://app.getnadir.com/dashboard/api-keys) ), cada decisão é registada no seu painel Nadir e conta como um pedido Nadir: as primeiras 50 por mês são gratuitas, depois cada uma cobra uma taxa por pedido de um saldo pré-pago ( [preço actual](https://getnadir.com/pricing) ). Num saldo vazio, Nadir responde HTTP 402, a linha de registo carrega o seu motivo `balance_empty` e o combo é encaminhado com `rules` até recarregar. Configuração completa e verificação: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

O que sai da caixa: o texto da última mensagem do utilizador (primeiros 16 mil caracteres), os ids do modelo candidato e uma tag do canal `source: "omniroute"`. Sem prompt do sistema, histórico, ferramentas ou cabeçalhos.

O comportamento de falha é fail-open: um tempo limite (2000 ms por defeito), um non-2xx, um host inacessível, uma resposta malformada ou uma seleção fora da pool resolve a decisão `rules` e o motivo é prefixado `NadirStrategy: fallback (…)`. Após uma falha na chamada, a estratégia ignora a rede durante 30 s, pelo que uma interrupção custa um tempo limite a cada 30 s, em vez de um por pedido; após 401, 402 ou 403 (chave incorreta ou saldo vazio) espera 5 minutos. Os eventos de encaminhamento reportam `strategy: "nadir"` apenas quando Nadir fez realmente a escolha.

**Quando usar** : tráfego de dificuldade mista numa pool que abrange camadas de modelo (um modelo pequeno, médio e de fronteira), em que sempre-fronteira é o custo que se pretende cortar.

**Alias** : `nadir` (sem alias)

---

#### 7. O decisor plugável `decision` — escolhe o modelo

`decision` pergunta a um** decisor** qual o modelo no pool que se ajusta ao pedido e, em seguida, restringe o pool a esse modelo e permite que `rules` escolha a ligação (quota, integridade e custo ainda escolhem a conta). O decisor é definido no bloco de decisão do combo — `config.decision` quando os botões do router estão na parte superior de `config` (o que o painel escreve) ou `config.auto.decision` junto a `config.auto.routerStrategy`:

| `decider`     | Quem responde                                                                                                              | Precisa                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), modelo standard `jev-latest`                            | uma ligação `typesafe` ou a chave env          |
| `http`        | a sua própria decisão em `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ou `"openai-chat"` (conclusões de chat) | `baseUrl` + `model`; chave opcional            |
| `combo-model` | um dos seus modelos de provedor, denominado em processo como o juiz de fusão                                               | `model` como `provider/model` (sem combinação) |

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

Campos (validados por um esquema estrito ao guardar e novamente no momento do pedido):

- `decider` — `systemone`, `http` ou `combo-model`.
- modelo `model` — TypeSafe, o modelo de decisão no seu URL ou o `provider/model` de uma chamada de modelo combinado (até 200 caracteres).
- `baseUrl` — `http` only: um `http(s)` URL até 500 caracteres, sem credenciais, consulta ou fragmento. Um URL que aponta para este OmniRoute (loopback + `PORT`) é recusado.
- `wire` — apenas `http` : `systemone` (padrão) ou `openai-chat`.
- `connectionId` — a ligação armazenada cuja chave é utilizada (apenas dentro das ligações permitidas da chave API chamadora). Sem ele, `systemone` lê uma ligação `typesafe` e todo o decisor de rede volta para `OMNIROUTE_DECISION_API_KEY`. Não existe campo `apiKey` : uma chave nunca é guardada num combo.
- `timeoutMs` — inteiro, 100–5000, norma 2000.
- `minConfidence` — 0–1; uma resposta de menor confiança volta para `rules` (um decisor que não reporta qualquer confiança conta como 0).
- `descriptions` — até 50 entradas (chave até 300, texto até 1000 caracteres), introduzidas por ID de modelo ou `provider/model`; entradas não definidas obtêm uma descrição de classificação de custos gerada.

**Bandeira.** `COMBO_DECISION_ROUTER_ENABLED` ( `false` standard ) bloqueia todos os decisores. Enquanto estiver desativado, um combo `decision` não lê nenhuma credencial, não faz nenhuma chamada e encaminha com `rules`; o log diz `fallback (disabled)`. Uma chave armazenada sozinha nunca a ativa. Os combos sem bloco de decisão não são afetados.

**O que sai da caixa.** Apenas o texto da última mensagem do utilizador (até 8.000 caracteres; chat/Claude `messages` ou Respostas `input`) e o menu de ids dos modelos com as suas descrições. Nunca o prompt do sistema, Respostas `instructions`, ferramentas, histórico, cabeçalhos ou dados da conta. As chamadas de rede passam pela proteção de saída do fornecedor sem novas tentativas, sem redireccionamentos e com um limite de resposta de 64 KB. A chamada `combo-model` é sem streaming, sem ferramentas, `temperature: 0`, com um orçamento de 256 tokens; uma decisão iniciada dentro de uma chamada de decisão é recusada.

**Comportamento de falha** é fail-open: qualquer falha é resolvida para a decisão `rules`, e a razão é `decision(<decider>): fallback (<reason>)`, com `<reason>` um de `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` ou `no_user_text`. Após um tempo limite, erro HTTP ou erro de rede, o endpoint é ignorado durante 30 s. Uma escolha bem-sucedida diz `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Nenhum URL, chave, prompt ou corpo upstream chega ao registo.

O construtor combo mostra estes campos quando a estratégia do router é `decision`, com as descrições geradas como espaços reservados e um** Decisão de teste** botão que chama `POST /api/combos/decision-preview` uma vez com as definições não guardadas (mesmo sinalizador).

**Quando usar** : tráfego de dificuldade mista em que se pretende que a camada seja escolhida por pedido por um classificador à sua escolha, e não por Nadir especificamente.

**Alias** : `decision` (sem alias)

---

### Estratégias de router personalizadas

Pode registar a sua própria implementação `RouterStrategy` através do API público:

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

### Guia de seleção de estratégia de router

| Caso de uso                   | Estratégia  | Razão                                   |
| ----------------------------- | ----------- | --------------------------------------- |
| Carga de trabalho equilibrada | `rules`     | — padrão considera todos os fatores     |
| Minimizar custos              | `cost`      | Escolhe sempre o mais barato            |
| Minimize a latência           | `latency`   | Escolhe o fornecedor fiável mais rápido |
| SLOs estrito                  | `sla-aware` | Filtros por limites p95/error/cost      |
| Bate-papo multiturno          | `lkgp`      | Persistência da sessão                  |
| Dificuldade mista             | `nadir`     | Escolhe a camada do modelo por prompt   |
| Classificador próprio         | `decision`  | O seu decisor escolhe o modelo          |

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

## Adequação às tarefas

Mais de 30 modelos avaliados em 6 tipos de tarefas (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Suporta padrões com caracteres universais (por exemplo, `*-coder` → pontuação elevada em programação).

## Recapitulação das variantes automáticas

`AutoVariant` em `autoPrefix.ts` declara** 7 valores** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together com `auto` simples (tratado por `parseAutoPrefix()` como `variant: undefined`) e as duas sobreposições de camadas planas `auto/subscription` e `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` em `builtinCatalog.ts`), existem** 10 modelo plano IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Além disso, as composições `auto/<category>[:<tier>]` e [`auto/<family>[:<tier>]`](#model-families-and-tiers) e os alias `auto/best-*` / `auto/pro-*` em `builtinCatalog.ts` também são resolvidos.

## Como os escalões se integram no Auto-Combo

A função de pontuação de 16 fatores (`open-sse/services/autoCombo/scoring.ts`) trata a pertença a um escalão como dois sinais: `tierPriority` (0.0476) e `tierAffinity` (0.0476). Consulte a [tabela canónica de fatores de pontuação](#how-it-works-persisted-auto-combos) acima para ver o conjunto completo de `DEFAULT_WEIGHTS` — as substituições específicas de cada pacote (ship-fast/cost-saver/quality-first/
offline-friendly) estão indicadas na tabela "Perfis de pesos por pacote".

O escalão, por si só, **não** força o Escalão 1 a ficar em primeiro lugar — se a latência do Escalão 1 for elevada ou a relação custo-qualidade não for ideal, o Escalão 2 prevalece. Para impor a ordenação por escalão, utilize a estratégia de combinação `priority` e organize os fornecedores por escalão.

Para favorecer fortemente o Escalão 1 (subscrição), aumente o peso de `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Consulte [`docs/guides/TIERS.md`](../guides/TIERS.md) para obter as definições dos escalões e a classificação dos fornecedores.

## Teste e cobertura

### Matriz determinística de decisão de encaminhamento (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` prova o encaminhamento** decisão** das estratégias públicas que cobre de ponta a ponta através do pipeline combinado real com um upstream simulado. A cobertura inclui:

- 18 das 22 estratégias públicas `ROUTING_STRATEGY_VALUES` (ordenadas, ponderadas, custos, contexto, fusão,…); `quota-weighted`, `cache-optimized`, `pipeline` e `jev` não são exercidos pela matriz e dependem dos seus próprios testes unitários.
- `quota-share` (interno) ponta a ponta: DRR imparcialidade + despriorização da saturação através da costura `selectQuotaShareTarget` real (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- cobertura de transferência universal `context-relay` em todas as contagens alvo.

Este conjunto é executado em CI (`test:integration` job) com `--test-concurrency=1` e `--test-force-exit`, pelo que é determinístico e não requer credenciais ativas.

### Fumo ao vivo fechado (NOT em CI — fornecedores reais)

| Comando                                | O que faz                                                                                             |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Encaminhamento real em processo com `RUN_COMBO_LIVE=1`; captura instantâneo de um DBOmniRoute ao vivo |
| `npm run test:combo:live:vps`          | chamadas HTTP num servidor OmniRoute ativo (set `COMBO_LIVE_BASE_URL`)                                |
| `npm run test:combo:live:vps:failover` | O mesmo, com cenários de failover deliberados                                                         |

Estes testes de fumo exercitam o percurso real do fio (conclusão → do fornecedor → combinado). São intencionalmente eliminados do CI porque exigem credenciais ativas e acesso VPS.

---

## Arquivos

| Ficheiro                                                  | Finalidade                                                                                                                                |
| :-------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Função de pontuação de 16 fatores, `DEFAULT_WEIGHTS`, norma do pool                                                                       |
| `open-sse/services/autoCombo/taskFitness.ts`              | Inquérito de aptidão da tarefa do modelo ×                                                                                                |
| `open-sse/services/autoCombo/engine.ts`                   | Lógica de seleção, bandido, limite orçamental                                                                                             |
| `open-sse/services/autoCombo/selfHealing.ts`              | Exclusão, investigações, modo de incidente                                                                                                |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 perfis de peso (envio rápido, económico, qualidade em primeiro lugar, compatível com offline, fiabilidade em primeiro lugar, modo caos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | analisador de prefixo `auto/` + 6 variantes                                                                                               |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Constrói `AutoComboConfig` na memória a partir de ligações ao vivo                                                                        |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Gancho de teste para zombar do registo do fornecedor                                                                                      |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 estratégias)                                                                                                |
| `src/sse/handlers/chat.ts`                                | Integração: curto-circuito de prefixo automático                                                                                          |

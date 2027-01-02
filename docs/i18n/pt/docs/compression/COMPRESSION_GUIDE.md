# 🗜️ Prompt Compression Guide — OmniRoute (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> A poupança depende do mecanismo e do conteúdo elegível em cada pedido. Consulte a [visão geral da compressão README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Ative e verifique a compactação

1. Aberto** Painel → Contexto Configurações →** . A compressão imediata e o motor são desligados. Ative a compressão imediata e selecione os mecanismos pretendidos. Por exemplo, selecione** Resultado da ferramenta de respostas** para resultados de ferramentas compatíveis no Responses API ou**RTK** para saída de comando ruidosa.
2. Verificação** Pipeline eficaz** para o que uma solicitação comum irá utilizar. Por defeito, os pedidos comuns utilizam o plano seguro até que a operadora aceite.** Permitir compressão com perdas sem um cabeçalho de cliente** quando pretende que as etapas configuradas com perdas sejam executadas sem alterar todos os clientes. Pode definir esta política antes de ativar a compressão. Quando são permitidos passos com perdas, o Lite pode truncar os resultados anteriores da ferramenta para 2000 caracteres por predefinição. Para desativar o truncamento do Lite, abra a página do Lite e desligue** Truncar proactivamente resultados longos de ferramentas** .
3. Envie um pedido com conteúdo adequado e verifique** Painel → Analytics compressão →** . Um aviso breve ou um resultado de ferramenta que o motor protege não pode salvar nada, mesmo quando o motor está a trabalhar.** Pipeline eficaz** informa quais os motores que estão selecionados; a análise informa o que guardaram. Para um pedido HTTP, o cabeçalho de resposta `X-OmniRoute-Compression`, quando presente, identifica o modo e a origem selecionados.

**A atualizar de 3.8.56:** Esta versão requer uma [substituição do cliente](#per-request-override) para os passos com perdas, mesmo quando os switches estão ligados. Na versão 3.8.57, a opção do painel está desativada por defeito, pelo que as instalações existentes com compressão e mecanismos com perdas já selecionados continuam a utilizar o plano seguro para pedidos comuns após a atualização até que um operador ligue** Permitir compressão com perdas sem um cabeçalho de cliente** sobre. Os sites que deixam a compressão desativada não são afetados.

## Visão geral

OmniRoute aplica o pipeline de compressão de prompt selecionado** antes** enviando pedidos upstream.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Modos de compressão

### Desligado

Sem compressão aplicada. Todas as mensagens passam inalteradas.

### Modo Lite (poupança ~ 15%, latência < 1ms)

O Lite faz limpeza de formatação e pode truncar resultados anteriores da ferramenta quando `compressToolResults` está activado. O plano seguro executa Lite com `compressToolResults: false` e preserva a saída única da ferramenta literalmente.

| Técnica                  | Descrição                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `collapseWhitespace`     | Mesclar linhas em branco consecutivas e espaços à direita                                              |
| `dedupSystemPrompt`      | Remover mensagens duplicadas do sistema                                                                |
| `compressToolResults`    | Truncar resultados anteriores da ferramenta para o limite Lite quando são permitidas etapas com perdas |
| `removeRedundantContent` | Tira instruções repetidas                                                                              |
| `replaceImageUrls`       | Encurtar dados de imagem base64 URIs                                                                   |

**Melhor para:** Utilização sempre ativa, fluxos de trabalho críticos para a segurança.

### Modo Standard (poupança ~ 30%)

Inspirado em [Caveman](https://github.com/JuliusBrussee/caveman) — remove palavras de enchimento e frases detalhadas, preservando o significado:

- Remove as palavras de enchimento ("por favor", "basicamente", "na verdade")
- Condensa frases detalhadas ("para" → "para", "como resultado de" → "porque")
- Remove o enquadramento educado ("Queria saber se podias...", "Seria possível...")
- Mantém palavras de dúvida (“provavelmente”, “penso que”), pois cortá-las afirma um palpite como um facto
- 30 regras regex + ajustadas para prompts de codificação

**Melhor para:** Fluxos de trabalho diários de codificação, equipas preocupadas com os custos.

### Modo Agressivo (poupança ~ 50%)

Gestão inteligente de histórico para sessões longas:

- **Envelhecimento da mensagem** as mensagens mais antigas — são progressivamente comprimidas
- **Compressão do resultado da ferramenta** Saídas longas da ferramenta — truncadas ou elididas (linhas first/last, filtragem de linhas de correspondência, compressão de chaves JSON )
- **Protetores de integridade estrutural** — garante que os pares `tool_use` + `tool_result` se mantêm consistentes
- **Sensibilização da janela de contexto** — respeita os limites de tokens por modelo

**Melhor para:** Sessões de depuração alargadas, grandes bases de código.

### Modo Ultra (poupança ~ 75%)

Compressão máxima para cenários críticos de tokens:

- **Poda Heurística** poda de token de prosa baseada em pontuação —
- **Preservação da Estrutura** Os blocos de código protegidos —, código incorporado, URLs e identificadores são marcados para eliminação e re-costurados literalmente, nunca removidos
- **Camada SLM opcional** — um pequeno modelo local pode refinar a remoção quando configurado
- Independente do modo Agressivo: não executa o envelhecimento da mensagem, a compressão do resultado da ferramenta ou o resumidor de fallback (apenas uma falha na camada SLM pode encaminhar uma passagem de fallback através de agressivo)

**Melhor para:** Quando atinge os limites de contexto repetidamente.

### Modo RTK (gama upstream de 60-90%)

O modo RTK está otimizado para saídas de ferramentas detalhadas que aparecem nas sessões do agente de codificação:

- Deteta classes command/output como `git status`, `git diff`, `git log`, test executores, TypeScript/Vite/Webpack builds , ESLint/Biome/Prettier, npm audit/installs, Docker logs , infra output e generic output shell
- Aplica os pacotes de filtros JSON do `open-sse/services/compression/engines/rtk/filters/`
- Importa filtros do esquema RTK TOML v1 do projeto ou de ficheiros `filters.toml` globais, com validação de teste em linha e restrição de confiança para ficheiros de projeto
- Envia 56 filtros integrados com amostras de verificação em linha
- Remove sequências de controlo ANSI, barras de progresso, linhas repetidas e ruídos não acionáveis
- Preserva falhas, erros, avisos, ficheiros alterados, resumos e o fim da saída longa
- Suporta filtros de projeto com controlo de confiança, filtros globais e recuperação opcional de saída bruta redigida

**Melhor para:** Sessões de agente com transcrições de shell, build, teste, git, grep e saída de ficheiros.

### Modo empilhado (intervalo elegível de 78-95%)

O modo empilhado executa vários mecanismos por ordem. O embutido** Economia Padrão** o perfil começa por `session-dedup → lite`. Um exemplo de uma pilha para saída de ferramenta ruidosa e prosa detalhada é:

```txt
RTK -> Caveman
```

Esta ordem mantém primeiro a saída terminal/tool compacta e depois aplica a condensação semântica do Caveman ao restante prompt de linguagem natural. Os pipelines empilhados podem ser configurados globalmente ou através de combinações de compactação atribuídas a combinações de encaminhamento.

**Melhor para:** Contexto misto com grandes registos de ferramentas, além de instruções humanas ou resumos de assistentes.

---

## Matemática de poupança a montante

OmniRoute documenta economias de compressão a partir de duas fontes: benchmarks de design upstream e composição do próprio motor do OmniRoute.

| Fonte              | Número README upstream usado aqui                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Homem das cavernas | `~75%` menos tokens de saída, poupança média de saída de benchmark `65%`, intervalo `22-87%` e ferramenta de compressão de entrada `~46%` |
| RTK                | poupança de saída de comando `60-90%` ; amostra de tokens `~118,000 -> ~23,900` de sessão ou `79.7%` guardados (`~80%`)                   |

Para cargas úteis tool/context sobrepostas, o exemplo RTK e Caveman empilha os mecanismos:

```txt
RTK -> Caveman
```

As economias combinadas são multiplicativas e não aditivas:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Este número `78-95%` aplica-se quando RTK e Caveman podem reduzir a mesma carga útil input/context. O modo de saída de resposta do Caveman é separado: quando ativado, utiliza as economias de saída do próprio Caveman (`65%` Average, `~75%` headline, `22-87%` range). A poupança total no volume de negócios depende do seu prompt/output mix .

### O que significa realmente "elegível"

O intervalo de títulos de 15 a 95% é real, mas só se aplica a** redundante ou detalhado** conteúdo — linhas de erro repetidas, um registo de construção que envia spam para o mesmo aviso, um dump `grep` /file-read sobredimensionado. Isso acontece** não** significa que cada pedido poupa muito.

Verificado empiricamente (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): um `stacked` (RTK + Caveman) executado contra um bloco `tool_result` de formato antrópico contendo 300 linhas de erro idênticas produzidas** 95,93% de poupança de tokens / 96,26% de poupança de caracteres** — diretamente na gama anunciada. Mas o mesmo pipeline executado na saída normal e não redundante da ferramenta (uma lista de correspondências `grep` limpa, uma leitura curta de ficheiro, texto de conversação comum) produz corretamente** economia quase nula** , porque não há nada de repetitivo para remover e `validateCompression()` (`validation.ts`) recusa-se a enviar uma reescrita que eliminaria ou alteraria blocos de código, URLs, títulos, versões ou identificadores de constantes ALL-CAPS.

Isto é esperado, um comportamento seguro, não um bug: uma sessão de codificação que contenha principalmente ficheiros limpos reads/greps terá uma poupança total modesta, mesmo com a compressão totalmente ativada, enquanto uma sessão que atinja um loop com falha ou um linter tagarela verá o intervalo completo de 78-95% neste tráfego. Não utilize a baixa percentagem de poupança agregada de uma única sessão, pois a compressão de provas está mal configurada — Verifique primeiro se a saída da ferramenta subjacente era realmente redundante.

---

## Visualização das Poupanças de Tokens

```
Sem compressão: 47K tokens enviados ao LLM
Com Lite:       40K tokens enviados          (15% poupados — seguro, sempre ativo)
Com Standard:   33K tokens enviados          (30% poupados — regras caveman-speak)
Com Aggressive: 24K tokens enviados          (50% poupados — envelhecimento + sumarização)
Com Ultra:      12K tokens enviados          (75% poupados — poda heurística)
Com RTK:        19K-5K tokens enviados       (60-90% poupados na saída de comandos/ferramentas)
Com Stacked:    10K-2.5K tokens enviados     (intervalo elegível de 78-95% com RTK+Caveman)
```

---

## Configuração

### Painel

Aberto** Conteúdo** no painel:

- **Homem das cavernas** seleção do modo —, pacotes de idiomas, visualização e padrões globais
- **RTK** visualização do filtro de comando —, definições de segurança RTK e catálogo de filtros
- **Combos de compressão** Pipelines de mecanismo nomeados — atribuídos a combos de encaminhamento
- **Configurações** Chave mestre —, seleção de mecanismo, opção de compactação com perdas e limite de disparo automático

### Substituição por combinação

Em** Painel → Contexto → Combos de compressão** , atribua um combo de compressão a um combo de encaminhamento:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Isto permite-lhe utilizar a compressão empilhada em fornecedores free/coding enquanto mantém o modo lite em assinaturas pagas.

Esta atribuição "Per-Combo Override" é um controlo diferente do** modo de compressão de combinação de encaminhamento** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Respostas — o esquema do campo também aceita `rtk`, `stacked` e `omniglyph`) — esta substituição não escolhe um pipeline de combinação de compressão nomeado; apenas define o campo `compressionMode` consultado por `resolveCompressionPlan`. Pode ser definido no cartão combo (`Dashboard → Combos`) ou, desde #6760, por combo de encaminhamento na lista "Atribuir ao encaminhamento" em `Dashboard → Context & Cache → Compression Combos`, junto à caixa de selecção de atribuição de pipeline documentada acima. Ambas as superfícies persistem através do mesmo endpoint `PUT /api/combos/{id}`.

### Substituição por solicitação

Omita `x-omniroute-compression` para utilizar o plano configurado, com passos com perdas ignoradas, a menos que o operador tenha optado por isso. Envie o cabeçalho para substituir o plano para um pedido HTTP ou no handshake Codex Responses WebSocket para definir a substituição para cada turno nessa ligação. As opções de desligamento global e por tecla ainda se aplicam; um cabeçalho não pode ativar a compressão novamente. Uma chave com uma lista de mecanismos explícita limita os mecanismos que o pedido pode utilizar.

| Valor         | Efeito                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `off`         | Sem compressão para esta solicitação.                                                                              |
| `default`     | O perfil padrão derivado do painel (ignora o perfil ativo). Os motores com perdas são postos de lado.              |
| `safe`        | Utilize o plano configurado com passos com perdas removidas.                                                       |
| `allow-lossy` | Mantenha o plano do operador deste pedido, incluindo resumos, filtros de relevância e reescritas de estilo.        |
| `engine:<id>` | Um único mecanismo quando ativado, por exemplo, `engine:rtk`. Esta é a opção por pedido para este mecanismo.       |
| `<combo>`     | Um combo nomeado, correspondido primeiro pelo nome (sem distinção entre maiúsculas e minúsculas) e depois pelo id. |

Por exemplo, `x-omniroute-compression: engine:codex-responses` seleciona o ativado** Resultado da ferramenta de respostas** motor. `x-omniroute-compression: allow-lossy` mantém o plano configurado. Os nomes de modo simples, como `standard` não são seletores, a menos que um perfil de compressão guardado tenha esse nome. Os valores não reconhecidos são ignorados, pelo que o pedido segue a política configurada.

Quando um padrão com perdas, acionamento automático ou substituição de encaminhamento é rebaixado, OmniRoute mantém as etapas sem perdas reconhecidas do pipeline empilhado configurado em ordem. Volta para `session-dedup → lite` apenas quando nenhuma etapa sem perdas configurada sobrevive.

O painel Configurações** Pipeline eficaz** a visualização mostra o plano para pedidos comuns e, se configurado, um plano separado para pedidos que cumprem o limite de acionamento automático.

O plano aplicado é repetido no cabeçalho de resposta `X-OmniRoute-Compression: <mode>; source=<source>`, em que `<source>` é `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` ou `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## O Que Fica Protegido

O motor de compressão **preserva sempre:**

- ✅ Blocos de código (delimitados e em linha)
- ✅ URLs e caminhos de ficheiros
- ✅ Estruturas JSON e dados estruturados
- ✅ Identificadores e tokens técnicos protegidos
- ✅ Expressões matemáticas
- ✅ Definições de chamadas de ferramentas/funções
- ✅ Prompts de sistema (no modo lite)

A recuperação de resultados em bruto do RTK oculta chaves de API comuns, tokens bearer, tokens do Slack, chaves de acesso da AWS,
palavras-passe, tokens e segredos antes de qualquer informação ser guardada.

---

## Estatísticas de Compressão

Cada pedido comprimido inclui estatísticas nos registos do servidor:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Roteiro de Fases

| Fase    | Modos                                                                                                                                                                | Estado        |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Fase 1  | Desativado, Lite                                                                                                                                                     | ✅ Disponível |
| Fase 2  | Standard, Aggressive, Ultra                                                                                                                                          | ✅ Disponível |
| Fase 3  | RTK, Stacked, Combinações de Compressão                                                                                                                              | ✅ Disponível |
| Fase 4  | Estilos de Saída, Ultra de nível SLM, infraestrutura de avaliação                                                                                                    | ✅ Disponível |
| Fase 4C | Orçamento de contexto adaptativo ("seletor") — motor de computação + API (`contextBudget` em `PUT /api/settings/compression`) + controlos de modo/política no painel | ✅ Disponível |

---

## Agradecimentos

As regras de compressão do modo Standard são inspiradas no **[Caveman](https://github.com/JuliusBrussee/caveman)** de **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ mais de 51 mil) — o projeto viral "porquê usar muitos token quando poucos token fazem serviço". O Caveman indica `~75%` menos tokens de saída, uma poupança média de `65%` nos tokens de saída em testes de referência, um intervalo de `22-87%` na saída e uma ferramenta de compressão de entrada de `~46%`.

O modo RTK é inspirado no **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** da **[RTK AI](https://github.com/rtk-ai)** — o projeto de compressão de alto desempenho para resultados de comandos de terminal, compilação, testes, git e filtragem de resultados de ferramentas. O RTK indica poupanças de `60-90%`, com a sessão de exemplo no respetivo README a demonstrar uma poupança de `~80%`.

---

## Sistemas avançados de compressão

Para além dos 7 modos descritos acima (a fonte também aceita os modos `codex-responses` e `omniglyph`, que este guia não cobre), as secções abaixo cobrem características que funcionam dentro ou em conjunto com estes modos: Compressão de resultados de ferramentas e Envelhecimento progressivo são os passos 1 e 2 do mecanismo agressivo (modo agressivo e um passo `aggressive` de um pipeline empilhado), o pipeline empilhado é a forma como o modo empilhado é executado, a compressão com reconhecimento de cache faz o downgrade `aggressive` e `ultra` para `standard` para os fornecedores de armazenamento em cache enquanto a compressão está ativada, e o modo de saída e os estilos de saída do Caveman são instruções opcionais de prompt do sistema, desativadas por defeito, que moldam a saída do modelo em vez de comprimir o pedido.

### Compressão com reconhecimento de cache

Alguns fornecedores (como Anthropic com cache imediato) suportam** cache de prompt** , o que permite armazenar em cache partes do prompt para reduzir os custos e a latência. Quando a cache está ativada, a compressão agressiva pode realmente** magoar** desempenho porque altera os tokens armazenados em cache, invalidando a cache.

O módulo `cachingAware.ts` resolve isso por** detetar contexto de cache** e** ajustando a estratégia de compressão** de acordo.

#### Como funciona

1. **Detetar contexto de cache** — Verifica o corpo do pedido em busca de marcadores `cache_control`
2. **Identifique os fornecedores de cache** — Verifica se o fornecedor de destino suporta cache
3. **Ajustar estratégia** — faz downgrade `aggressive`/`ultra` para `standard` para fornecedores de cache
4. **Ignorar o prompt do sistema** Os prompts do sistema — são geralmente armazenados em cache, por isso não os comprima

O auxiliar de estratégia também devolve um sinalizador `deterministicOnly`, mas o construtor de planos consome apenas a estratégia — nada a jusante lê o sinalizador hoje.

#### Exemplo de código

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Quando usar

A compressão com reconhecimento de cache é** sempre ligado** — nenhuma configuração necessária. Entra em ação sempre que a compressão está ativada e o fornecedor de destino suporta a cache de prompt (Anthropic, OpenAI, etc.); os marcadores `cache_control` explícitos não são necessários — um fornecedor de cache sozinho aciona o downgrade, e os marcadores por si só nunca o fazem (a deteção de marcadores alimenta a telemetria da cache, não a decisão estratégica).

OpenRouter conta como fornecedor de cache apenas para os modelos `anthropic/*` : os pedidos mantêm os pontos de interrupção `cache_control` que o cliente enviou (4 no máximo) e o guard protege o prefixo, enquanto todas as outras famílias OpenRouter (`openai/`, `google/`, `qwen/`, …) permanecem despojadas e desprotegidas.

#### Estabilidade do prefixo (pontos de interrupção contínuos)

Um fornecedor corresponde a um prefixo armazenado em cache por conteúdo, não por onde o ponto de interrupção está —, mas o ponto de interrupção decide qual o prefixo armazenado em cache** de forma alguma** . Quando um cliente move o seu ponto de interrupção a cada turno (Claude Code marca a penúltima mensagem), uma transformação que se comporta de forma diferente num bloco marcado produz um corpo cujas primeiras mensagens mudam à medida que o marcador avança. O fornecedor corresponde então apenas até ao último ponto de interrupção que ainda corresponde — normalmente o sistema solicita — e factura novamente tudo o que se segue.

A compressão deve, portanto, permanecer um** função pura do conteúdo** : `cache_control` são metadados que são transportados intactos, não sendo nunca motivo para saltar um bloco. Esta regra liga os mecanismos por mensagem; `session-dedup` (conteúdo já enviado nesta sessão), `read-lifecycle` (apenas após um read/write posterior tocar no mesmo caminho) e envelhecimento progressivo (distância de rotação) não são funções apenas da mensagem, e é por isso que estes ids estão fora da lista de permissões determinísticas de memorandos (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` comprime um `tool_result` marcado exatamente como um não marcado por este motivo (regressão: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), e a zona ativa (`liveZone.ts`) impõe a mesma regra um nível acima, reutilizando um prefixo congelado e estável em bytes e sobrepondo apenas os marcadores do pedido atual.

### Envelhecimento Progressivo

As conversas longas acumulam muitos turnos de mensagens, mas os turnos mais antigos tornam-se menos relevantes. O módulo `progressiveAging.ts`** degrada mensagens por distância de rotação** (distância medida do final da conversa). Com os padrões enviados (`verbatim: 2, light: 2, moderate: 3`):

- **Últimos 2 turnos (distância ≤ 2)** : Mantido literalmente
- **Distância 3** : Compressão Caveman (remoção de enchimento)
- **Distância 4 +** : Mensagens do assistente resumidas; mensagens dos utilizadores reduzidas à primeira linha, com um limite de 120 caracteres; outros papéis intocados. Os avisos do sistema, as mensagens antigas e a mensagem mais recente do utilizador são sempre mantidos na íntegra, independentemente da distância. Nada é eliminado de imediato e a banda `light` fica inacessível com os padrões fornecidos (`light` é igual `verbatim`).

#### Exemplo de código

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Quando usar

O envelhecimento progressivo é** sempre ligado** para o modo `aggressive` — é o passo 2 de `compressAggressive()`. O modo Ultra não o executa. É particularmente eficaz para:

- Sessões de codificação de longa duração
- Conversas de vários dias
- Fluxos de trabalho agentes com muitas chamadas de ferramentas

### Modo de saída do homem das cavernas

O modo de saída Caveman adiciona** instruções de prompt do sistema** que solicitam ao próprio modelo uma saída concisa — o nível `lite` pede respostas concisas que mantêm frases completas, `full` pede para "responder concisamente como um homem das cavernas inteligente" e `ultra` pede uma saída telegráfica; as instruções apenas perguntam, não podem garantir isso. Os pedidos recebem-nos através de `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` resolve primeiro a seleção com o shim de retrocompatibilidade (`resolveOutputStyleSelection()` em `open-sse/services/compression/outputStyles/backCompat.ts`), que, enquanto `outputStyles` está vazio, mapeia um `cavemanOutputMode` habilitado para o estilo de saída `terse-prose` em `cavemanOutputMode.intensity` (ver Back-compat abaixo); uma seleção `outputStyles` não vazia é utilizada tal como está, e `cavemanOutputMode.enabled` e `intensity` não têm qualquer efeito, enquanto a sua alternância `autoClarity` ainda se aplica. `outputMode.ts` contém os textos de instrução (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), o bypass de conteúdo e o auxiliar de posicionamento que a injecção utiliza; o seu próprio injetor `applyCavemanOutputMode()` não tem chamador de produção.

#### Como funciona

Este modo não compacta a entrada. Adiciona um bloco de instruções ao prompt do sistema (consulte Como funciona a injeção abaixo), e qualquer modo de compressão de entrada selecionado para o pedido será ainda executado mais tarde, no corpo que agora carrega o bloco. Antes da cláusula de limites partilhados com que cada nível termina, o nível `full` em inglês diz:

> "Responda concisamente como um homem das cavernas inteligente. Descarte artigos (a/an/the), preenchimento (just/really/basically/actually/simply), gentilezas, cobertura. Fragmentos OK. Sinónimos curtos (grande, não extenso, fixar, não implementar). Mantenha toda a substância técnica, código, erros, URLs, identificadores exatos."

Isto funciona particularmente bem para:

- Geração de código (saída terser = menos tokens)
- Perguntas e respostas rápidas (sem necessidade de explicações elaboradas)
- Processamento em batch (maximizar o rendimento)

#### Quando usar

O modo de saída do homem das cavernas é** aceitar** . Com a compressão ativada (`enabled: true`, a alternância principal na página Definições de compressão), ative-a com `cavemanOutputMode.enabled`; `intensity` escolhe `lite`, `full` ou `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Um combo de compressão** Modo de saída** toggle (`outputMode`, level in `outputModeIntensity`) define a mesma opção para os pedidos a que se aplica o combo, e a ferramenta `omniroute_set_compression_engine` MCP escreve-a através do seu argumento booleano `outputMode`. Uma seleção `outputStyles` não vazia tem precedência sobre esta opção. No painel, ativando o** Prosa concisa** o estilo de saída injeta o mesmo bloco (consulte Estilos de saída abaixo).

### Estilos de saída (catálogo)

O modo de saída do Caveman acima é o** caminho legado de estilo único** . A Fase 4 generalizou-o num catálogo de estilos de saída que podem ser compostos: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Cada estilo é uma instrução do sistema que solicita ao próprio modelo uma saída mais barata; os estilos podem ser habilitados em conjunto e injetados na ordem do catálogo.

| Estilo                                           | `id`            | O que faz                                                                                                                                                                                                                                                                          | Línguas de instrução                          |
| ------------------------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Prosa concisa                                    | `terse-prose`   | Solte filler/articles/hedging; manter a substância técnica exata. Mesmo texto do modo de saída legado do homem das cavernas (referenciado, não digitado novamente).                                                                                                                | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Menos código                                     | `less-code`     | escada YAGNI : menor mudança de trabalho, sem abstracções não solicitadas.                                                                                                                                                                                                         | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Rabo de cavalo (desenvolvedor sénior preguiçoso) | `ponytail`      | "O melhor código é o código nunca escrito": reutilizar > rewrite, causa raiz sintoma >, diferença de trabalho mais curta.                                                                                                                                                          | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Tenho ADHD (ação primeiro)                       | `i-have-adhd`   | Ação primeiro (command/path/snippet antes da prosa), passos limitados numerados, ONE passo concreto seguinte, não preamble/recap/closers. Adaptado de [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                           | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtro anti-slop UI                              | `antislop-ui`   | Toda a técnica visual deve passar por um teste de finalidade (hierarquia, identidade, legibilidade); sem gradients/glass/glow padrão, paleta limitada, sem layouts de modelo. Ambos os estilos anti-slop acrescentam um limite sem controlos mortos/sem reivindicações fabricadas. | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Cópia anti-slop e filtro humano                  | `antislop-copy` | Cópia específica (sem travessão, CTAs genérico, chavões, fechos de chatbot, factos inventados) mais regras de pessoas: contraste WCAG AA, foco visível, alcance do teclado, estados empty/loading/error, refluxo móvel.                                                            | pt, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Conciso CJK (文言)                               | `terse-cjk`     | resposta `full`/`ultra` em chinês clássico (文言); `lite` pede apenas respostas breves, sem palavras funcionais, gentilezas ou ornamentos.                                                                                                                                         | zh (localizado, ver abaixo)                   |

Cada estilo vem com três níveis de intensidade — `lite`, `full`, `ultra` — e cada nível termina com a cláusula de limites partilhados (`SHARED_BOUNDARIES` em `outputMode.ts`), que mantém blocos de código, caminhos de ficheiros, comandos, erros e URLs exatos. Os textos de nível `terse-prose` e `terse-cjk` acrescentam identificadores a esta lista.

`terse-cjk` é controlado por localidade para `zh` em dois locais. A página Definições de compressão lista a sua linha apenas quando o idioma UI do painel é chinês (`zh-CN` ou `zh-TW`) e `applyOutputStyles()` injeta-a apenas quando o idioma resolvido do pedido (consulte Seleção de idioma abaixo) é `zh`. Ocultar a linha não limpa uma seleção `terse-cjk` guardada: as definições API aceitam qualquer ID de estilo e guardar outros estilos na página mantém-no. No momento do pedido, a verificação do idioma `applyOutputStyles()` é a única porta de localidade.

#### Como funciona a injeção

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) resolve a selecção em relação ao catálogo (ids desconhecidos e estilos incompatíveis com a localidade são descartados, nunca um erro; uma selecção que não resolve nenhum estilo deixa o corpo inalterado, ignorado como `no_styles`), concatena as instruções seleccionadas na ordem do catálogo, anexa a cláusula de limites** uma vez** (mais a cláusula de segurança, `SAFETY_BOUNDARIES` ou a sua tradução, quando `less-code` ou `ponytail` é seleccionado) e inicia o bloco com um único marcador de idempotência (`[OmniRoute Output Styles]`), pelo que a reaplicação é uma operação autónoma. Quando o idioma resolvido (ver Seleção de idioma abaixo) tem uma tradução, é injetada a instrução localizada em vez do inglês.

A verificação de idempotência é executada antes do desvio de conteúdo. Se o marcador `[OmniRoute Output Styles]` já aparecer no campo `system` de nível superior, numa mensagem do sistema com conteúdo de string ou no campo Responses `instructions` para o formato de pedido correspondente, o corpo permanecerá inalterado como `already_applied`. O** Ignorar a clareza automática** toggle (`cavemanOutputMode.autoClarity`, ativado por defeito) verifica o texto do utilizador humano em busca de segurança, ação irreversível, esclarecimento ou palavras-chave sensíveis ao pedido. Ignora as respostas do assistente, a saída da ferramenta e aproveita os segmentos `<system-reminder>` dentro do texto do utilizador. O texto do lembrete original ainda chega ao modelo. Por predefinição, o texto humano mais recente decide a cada turno. Com `cavemanOutputMode.cacheStableDecision` ativado (desativado por defeito; definido através `PUT /api/settings/compression`), um pedido cujo destino suporta a cache de prompt ou que carrega um marcador de cache permite que o primeiro prompt humano defina a escolha para a conversa. Os avisos de texto posteriores mantêm o mesmo prefixo do sistema e os limites de segurança existentes do estilo. Desativar a clareza automática ignora a verificação de palavras-chave. Os pedidos que transportam media ainda ignoram a injeção de estilo para preservar o aterramento multimodal.

Quando o desvio permite a passagem de mensagens, `placeSystemInstruction()` utiliza o primeiro local correspondente:

1. Uma mensagem principal do sistema com conteúdo de string: o bloco é anexado após o seu texto.
2. O campo `system` de nível superior: o bloco é anexado após o texto de uma string ou adicionado como um novo bloco de texto a uma matriz de blocos de conteúdo.
3. A primeira mensagem posterior do sistema com conteúdo de string: o bloco é anexado após o seu texto.
4. Um pedido Claude Messages armazenável em cache sem prompt do sistema, com `cacheStableDecision` ativado: o novo campo `system` de nível superior mantém o bloco no prefixo.
5. Um pedido de conclusão de chat armazenável em cache sem prompt do sistema, com `cacheStableDecision` ativado: uma mensagem inicial do sistema mantém o bloco na mesma posição.
6. Caso contrário, anexe uma mensagem final do sistema. A tradução Claude trata-o de acordo com a política de mudança de sistema da rota.

Para um corpo de respostas, o Auto-Clarity verifica a string `input` ou o utilizador humano transforma uma matriz `input`. O bloco é anexado à string `instructions` ou torna-se `instructions` se o corpo carregar `input` e não tiver string `instructions`. Um corpo sem um campo de string `instructions` nem uma string ou array `input` é deixado inalterado e ignorado como `no_messages`.

#### Como habilitar

No painel:** Contexto de compressão Configurações de compressão →** (`/dashboard/context/settings`), Secção de estilos de saída: uma linha por estilo com um comutador on/off e um selector de nível. Os estilos são injetados enquanto a compressão está ativada (a alternância master da página, `enabled`). O** Ignorar a clareza automática** alternar está no** Homem das cavernas** página (`/dashboard/context/caveman`), no seu** Modo de saída** cartão. Programaticamente, a configuração de compressão persiste na seleção como:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Retrocompatibilidade: enquanto `outputStyles` está vazio, a configuração herdada `cavemanOutputMode.enabled` é mapeada para `terse-prose` em `cavemanOutputMode.intensity`. O bloco começa então com o marcador `[OmniRoute Output Styles]`, onde o injector `applyCavemanOutputMode()` legado escreveu `[OmniRoute Caveman Output Mode]`. Abaixo do marcador, o texto corresponde à injeção de legado em en, pt-BR, es, de, fr, it, ru, id e vi; em ja e zh transporta um espaço extra antes da cláusula limite. `terse-prose` traduz-se em pt-BR, es, de, fr, it, ru, zh, ja, id e vi, então um pedido cujo idioma resolvido é `hu` obtém o texto em inglês onde o injetor legado usou o húngaro.

Seleção de idioma no estilo de saída (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): com `languageConfig.enabled` ativado, `autoDetect` recolhe amostras de texto de utilizador humano de `messages` ou Responses `input` e executa o detetor de idioma do motor Caveman (`detectCompressionLanguage()`). Lê o aviso do utilizador com texto mais recente ou o primeiro num pedido armazenável em cache quando `cavemanOutputMode.cacheStableDecision` está ativado. O detector devolve `zh` para texto com caracteres Han e sem kana; caso contrário, devolve qualquer um dos `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` e `id` tenha mais correspondências de dicas, e `en` quando nenhum corresponde ao texto — ele não pode classificar fica em inglês, nunca `defaultLanguage` e `vi` nunca é detectado, embora os estilos enviem o texto `vi`. Quando o pedido não tem texto de utilizador humano ou com `autoDetect` desativado, aplica-se `defaultLanguage`, de seguida, inglês. Com `languageConfig.enabled` desativado, o idioma é o inglês — a menos que se aplique um combo de compressão ao pedido (um combo atribuído ao combo de encaminhamento do pedido ou o combo de compressão padrão chatCore regressa ao pipeline empilhado integrado): a aplicação de um combo ativa `languageConfig.enabled` para esse pedido e define `defaultLanguage` dos pacotes de idiomas do combo (o valor guardado se for um dos pacotes do combo, caso contrário, o primeiro pacote do combo, cujo padrão é `en`), enquanto o `autoDetect` guardado (ativado por defeito) ainda se aplica. O mecanismo de entrada do Caveman escolhe a sua linguagem de pacote de regras de forma diferente — por parte do texto e, com a deteção automática desativada, é bloqueado em `enabledPacks`.

A matriz de linguagem de estilo × é fixada por `tests/unit/compression/output-styles-i18n-matrix.test.ts`: todo o estilo de catálogo necessita de uma entrada no `BASELINE_LANGUAGES` do teste; um estilo que não seja controlado por localidade deve enviar uma tradução pt-BR (o `terse-cjk` controlado por localidade está isento desta regra), a menos que esteja listado em `KNOWN_ENGLISH_ONLY`, que pode conter apenas estilos sem qualquer tradução — um estilo listado que tenha qualquer tradução falhada no teste; e um estilo falha o teste quando perde um idioma listado na sua entrada `BASELINE_LANGUAGES`. Para adicionar um estilo, consulte [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Compressão do resultado da ferramenta

`compressToolResult()` em `open-sse/services/compression/toolResultCompressor.ts` comprime o texto do resultado da ferramenta com** 5 estratégias** . Testa-os por esta ordem, e a primeira estratégia ativada cuja verificação corresponde ao conteúdo decide o resultado:

1. **`fileContent`** : conteúdo de 3 ou mais linhas em que pelo menos uma linha, ignorando o recuo inicial, começa com `import`, `export`, `function`, `class`, `const`, `let`, `var` ou `return` (a palavra-chave mais um espaço), ou com `if`, `for` ou `while` seguido de `(` ou um espaço seguido de `(`, mantém as suas primeiras 20 e últimas 5 linhas, com o meio elidido marcado.
2. **`grepSearch`** : conteúdo com pelo menos uma linha no formato `<path>:<digits>:`, em que o texto antes dos primeiros dois pontos não tem espaço em branco, mantém apenas essas linhas, no máximo 30, seguidas de uma contagem de quaisquer correspondências adicionais e da lista de ficheiros correspondentes; todas as outras linhas são descartadas. Uma destas linhas é suficiente para acionar a estratégia, pelo que uma linha de registo que começa com um carimbo de data/hora como `12:30:45` também conta.
3. **`shellOutput`** : a saída que contém uma sequência ANSI CSI (`ESC[` depois dígitos ou ponto e vírgula e depois uma letra, como nos códigos de cor) ou um `$` seguido de espaço em branco em qualquer parte do texto perde essas sequências (outros escapes, como `ESC[?25l` ou uma sequência de título de janela OSC, são mantidos) e mantém as suas últimas 50 linhas, com linhas repetidas consecutivas recolhidas. Como esta verificação é executada antes de `json` e `errorMessage`, JSON ou saída de erro que contenha tal `$` nunca os alcança enquanto `shellOutput` está activado.
4. **`json`** : uma carga útil JSON com mais de 2000 caracteres que começa com `{` ou `[` (após o espaço em branco opcional) e a análise é resumida: uma matriz de mais de 7 itens mantém os seus primeiros 5 e últimos 2 itens e a sua contagem total, e um objeto mantém as suas primeiras 20 chaves, com cada objeto aninhado ou valor de matriz substituído por um espaço reservado `{…N keys}` (para uma matriz, N é o seu comprimento) e um marcador `_remaining_<N>_keys` contando as chaves descartadas após 20 primeiras. Os valores escalares são copiados inteiros, pelo que um objeto de 20 chaves ou menos, sem valores aninhados, é apenas reindentado — um objeto minificado ganha caracteres e permanece inalterado.
5. **`errorMessage`** : saída que contém, em qualquer lugar e em qualquer letra, `error:`, `error` (a palavra seguida de um espaço, como em `no error found`), `[error]`, `exception:`, `exception` seguido de um espaço, `[exception]` ou `traceback` mantém a sua primeira linha, as 10 linhas seguintes e as 3 últimas, com um marcador `… [N frames elided] …` no lugar das linhas entre elas. O marcador só aparece quando mais de 13 linhas seguem a primeira linha, pelo que a saída de erro de 14 linhas ou menos não é encurtada (em 12 ou 13 linhas, as últimas 3 linhas repetidas já são mantidas).

Depois de uma estratégia corresponder, mesmo que não poupe nada, as estratégias posteriores não são tentadas. Quando a estratégia de correspondência não guarda nenhum token estimado (comprimento ÷ 4, arredondado para cima) — por exemplo, um ficheiro semelhante a um código de 25 linhas ou menos, ou uma matriz JSON com mais de 2000 caracteres com 7 itens ou menos — o mecanismo agressivo mantém o resultado original da ferramenta: ambos os chamadores (`compressAggressive()` e `compressAnthropicToolResultBlock()`) mantêm o original quando `saved` é 0 ou menos, enquanto o próprio `compressToolResult()` ainda retorna a saída dessa estratégia. A etapa do resultado da ferramenta não é a última palavra: o resumidor substituto do motor pode ainda encurtar uma mensagem `tool` ou `function` com mais de 8.192 caracteres (`maxTokensPerMessage`, 2.048, vezes 4).

#### Quando usar

A compressão do resultado da ferramenta é o passo 1 do mecanismo agressivo (`compressAggressive()` em `open-sse/services/compression/aggressive.ts`), pelo que é executado no modo Agressivo e num passo `aggressive` de um pipeline empilhado. Comprime as mensagens `tool` e `function` em formato OpenAI e o texto dentro de blocos Anthropic `tool_result`. Cada estratégia tem o seu próprio switch em `aggressive.toolStrategies`, tudo ativado por defeito. No painel, as opções estão na página do Caveman** Avançado** visualizar enquanto a compressão está ativada e o modo predefinido é Agressivo.

### Pipeline empilhado

O modo empilhado é executado** vários motores em sequência** — geralmente RTK primeiro (60-90% de poupança na saída da ferramenta), depois Caveman no texto restante (~ 46% de poupança de entrada). Composto, este é o** Faixa elegível de 78-95%** (ver Matemática de Economia a montante acima): `1 - (1 - 0.60..0.90) × (1 - 0.46)` tem uma média ≈ 89%.

#### Como funciona

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Quando usar

Utilize o modo empilhado para:

- Fluxos de trabalho com muitas ferramentas (codificação de agentes, pesquisa)
- Processamento em lote sensível ao custo
- Quando precisa de poupança máxima de tokens

Os pipelines empilhados são configurados através da configuração de compressão `stackedPipeline` global ou através de um combo de compressão nomeado atribuído a um combo de encaminhamento (consulte Substituição por combinação acima) — e não através de um `modePack` de combinação automática (este campo apenas pesa novamente a seleção do modelo de combinação automática e `stacked` não é um nome de pacote válido).

---

## Substituições de Combinação para Compressão

Pode substituir o modo de compressão global **por combinação** para ajustar o comportamento
a diferentes casos de utilização:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Isto é útil para:

- **Combinações de programação**: Utilize o modo `aggressive` para sessões longas
- **Combinações de perguntas e respostas rápidas**: Utilize o modo `lite` para respostas rápidas
- **Combinações com utilização intensiva de ferramentas**: Utilize o modo `stacked` para obter a máxima poupança
- **Combinações de produção**: deixe a substituição desativada para fornecedores com cache — o ajuste com reconhecimento de cache, sempre ativo, reduz automaticamente `aggressive`/`ultra` para `standard`
  (não existe um modo `cache-aware` selecionável)

---

## Consulte Também

- [Configuração do Ambiente](../reference/ENVIRONMENT.md) — Variáveis de ambiente de compressão
- [Guia de Arquitetura](../architecture/ARCHITECTURE.md) — Funcionamento interno do pipeline de compressão
- [Guia do Utilizador](../guides/USER_GUIDE.md) — Introdução à compressão
- [Compressão RTK](./RTK_COMPRESSION.md) — Filtros RTK, modelo de confiança, porta de verificação e recuperação da saída não processada
- [Motores de Compressão](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, APIs, MCP e painel
- [Formato das Regras de Compressão](./COMPRESSION_RULES_FORMAT.md) — Formato JSON dos pacotes de regras
- [Pacotes de Idiomas de Compressão](./COMPRESSION_LANGUAGE_PACKS.md) — Regras Caveman específicas de cada idioma

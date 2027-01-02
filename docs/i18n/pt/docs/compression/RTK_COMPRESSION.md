# RTK Compression (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

A compressão RTK é o motor de compressão sensível aos comandos do OmniRoute para resultados de terminal e de ferramentas. Foi
concebida para sessões de agentes de programação, nas quais a maior parte do crescimento do contexto resulta de registos de testes, resultados de compilação,
ruído dos gestores de pacotes, transcrições de shell, resultados do Docker, resultados do git e rastreios de pilha.

O RTK pode ser executado diretamente com `defaultMode: "rtk"` ou como o primeiro passo de um pipeline encadeado, geralmente:

```txt
rtk -> caveman
```

Esta ordem comprime primeiro os resultados de máquina com ruído e, em seguida, permite que o Caveman condense a prosa restante.

O RTK original indica uma poupança de `60-90%` nos resultados de comandos. A sessão de exemplo no respetivo README passa de
`~118,000` tokens padrão para `~23,900` tokens RTK, o que representa uma poupança de `79.7%` (`~80%`). O OmniRoute utiliza
essa média original para o cálculo da poupança do encadeamento com a compressão de entrada do Caveman:

```txt
Média do RTK:     80% de poupança
Entrada Caveman:  46% de poupança
Encadeamento:     1 - (1 - 0.80) * (1 - 0.46) = 89.2% de poupança
Intervalo:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## O Que Comprime

O catálogo integrado inclui atualmente 56 filtros distribuídos por estas categorias:

| Categoria | Exemplos                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, testes Cargo   |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, registos genéricos da shell             |
| `docker`  | `docker ps`, registos do Docker                               |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | Saída JSON, stack traces, fallback genérico de saída          |

O detetor em `open-sse/services/compression/engines/rtk/commandDetector.ts` classifica a saída
antes da seleção do filtro. Os filtros também podem corresponder por padrão de comando ou regex
de saída quando uma classe de comando não é suficiente.

## Resolução de Filtros

O RTK carrega os filtros por esta ordem:

1. Filtros do projeto provenientes de `.rtk/filters.toml` e `.rtk/filters.json`, apenas quando considerados fidedignos.
2. Filtros globais provenientes de `DATA_DIR/rtk/filters.toml` e `DATA_DIR/rtk/filters.json`.
3. Filtros incorporados provenientes de `open-sse/services/compression/engines/rtk/filters/`.

No mesmo âmbito, os filtros do esquema TOML v1 do RTK têm precedência sobre os filtros JSON do OmniRoute. As expressões TOML
`match_command` são verificadas antes da correspondência por tipo de comando, para que um filtro importado específico de um comando
possa substituir um filtro mais abrangente nesse âmbito. O âmbito do projeto continua a ter precedência sobre o âmbito
global, independentemente do formato do ficheiro.

Os filtros do projeto estão intencionalmente sujeitos a uma verificação de confiança, porque os filtros de expressões regulares podem alterar a forma como os resultados das ferramentas são
apresentados aos agentes. Um ficheiro de filtros do projeto é aceite quando uma das seguintes condições é verdadeira:

- `rtkConfig.trustProjectFilters` é `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` está definido.
- `.rtk/trust.json` contém o hash SHA-256 correspondente ao ficheiro de filtros do projeto.

Exemplo de ficheiro de confiança:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Os hashes são independentes: `filtersSha256` considera fidedigno `.rtk/filters.json`, enquanto `filtersTomlSha256`
considera fidedigno `.rtk/filters.toml`. A edição de qualquer um dos ficheiros invalida apenas a respetiva entrada de confiança. Os ficheiros globais
são instalados pelo administrador e utilizam o comportamento de confiança existente para filtros globais.

Os filtros personalizados podem ser um único objeto de filtro ou uma matriz de objetos de filtro. Os filtros personalizados inválidos são
ignorados e indicados pelos diagnósticos de `/api/context/rtk/filters`. Os filtros incorporados inválidos provocam uma falha imediata.

## Compatibilidade com o esquema RTK TOML v1

O OmniRoute consegue analisar, validar, testar e instalar ficheiros de filtros declarativos que utilizem o esquema RTK TOML v1.
Os campos suportados são `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` e testes incorporados `[[tests.<filter>]]`.
São rejeitados campos desconhecidos, expressões regulares inválidas ou inseguras, regras simultâneas de remoção/manutenção, ficheiros com mais de
1 MiB e referências a filtros desconhecidos. Um ficheiro cujos testes incorporados falhem pode ser
validado para inspeção, mas não pode ser instalado nem carregado. As falhas no carregamento de ficheiros personalizados continuam
a ser permissivas: o ficheiro inválido é ignorado e os restantes filtros continuam a funcionar.

O OmniRoute recebe o resultado da ferramenta depois de o cliente já o ter capturado, pelo que `filter_stderr = true`
não pode alterar a captura do processo. O campo é aceite como uma operação sem efeito e a validação devolve um aviso.
Isto é descrito intencionalmente como **compatibilidade com o esquema RTK TOML v1**, e não como compatibilidade total
com o executável RTK, os hooks da shell, as implementações de comandos em Rust ou a disposição do respetivo arquivo de confiança.

A vista avançada de RTK do dashboard aceita TOML colado ou carregado. A validação é apenas de leitura.
A instalação escreve `DATA_DIR/rtk/filters.toml` atomicamente, com permissões restritivas, e atualiza
o catálogo de filtros ativo sem reiniciar. A substituição de um ficheiro existente requer uma confirmação explícita de `overwrite`
e cria primeiro `DATA_DIR/rtk/filters.toml.bak`.

## DSL de filtros

Os filtros utilizam o esquema JSON descrito em [Formato das regras de compressão](./COMPRESSION_RULES_FORMAT.md).
O ambiente de execução aplica estas fases pela seguinte ordem:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Campos importantes:

| Campo                        | Finalidade                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Remover sequências de cor/controlo do terminal antes da correspondência         |
| `rules.filterStderr`         | Normalizar prefixos comuns de stderr antes da correspondência/filtragem         |
| `rules.replace`              | Aplicar substituições ordenadas com expressões regulares                        |
| `rules.matchOutput`          | Devolver um resumo compacto quando a saída corresponde a uma condição conhecida |
| `rules.matchOutput[].unless` | Ignorar o atalho quando estiver presente um padrão de erro/falha                |
| `rules.dropPatterns`         | Remover linhas irrelevantes                                                     |
| `rules.includePatterns`      | Dar preferência a linhas que permitem tomar medidas                             |
| `rules.collapsePatterns`     | Agrupar linhas correspondentes repetidas                                        |
| `rules.deduplicate`          | Opção por filtro: agrupar linhas duplicadas consecutivas                        |
| `rules.truncateLineAt`       | Truncagem por linha segura para Unicode                                         |
| `rules.onEmpty`              | Mensagem alternativa caso todas as linhas sejam removidas pela filtragem        |
| `tests[]`                    | Exemplos incorporados utilizados pela validação de verificação                  |

Espera-se que os filtros integrados incluam exemplos de `tests[]` incorporados. Os filtros personalizados também os devem incluir,
especialmente quando são partilhados entre projetos.

## Desduplicação de linhas (duas camadas)

O RTK elimina linhas duplicadas em duas camadas independentes:

1. **`deduplicate` por filtro (ativação opcional, predefinição `false`).** Um filtro pode definir `rules.deduplicate: true`
   para eliminar linhas duplicadas consecutivas _na saída correspondente desse filtro_, antes do truncamento.
   Isto é executado em `lineFilter.ts`. Para filtros legados, é ativado automaticamente quando o filtro define
   `collapsePatterns`. Esquema: `deduplicate: z.boolean().default(false)` em
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` ao nível do motor (predefinição `3`).** Depois de todos os filtros serem executados, o motor elimina
   qualquer sequência de `>= deduplicateThreshold` linhas consecutivas idênticas em todo o resultado
   (`deduplicateRepeatedLines`, aplicado em `engines/rtk/index.ts`). O valor é limitado ao intervalo 2–100 durante
   a normalização.

A passagem por filtro é executada primeiro (dentro do filtro) e a passagem ao nível do motor é executada por último (sobre a saída
combinada), pelo que ambas se conjugam sem dupla contagem.

## Agrupamento de linhas (`enableGrouping`)

Quando `rtkConfig.enableGrouping` é `true` (predefinição `false`), o RTK executa uma passagem adicional de `groupSimilarLines`
sobre o resultado após a desduplicação, que compacta sequências de linhas consecutivas _quase equivalentes_ (não idênticas byte a byte).
`rtkConfig.groupingThreshold` (predefinição `3`) é o comprimento mínimo da sequência que aciona
o agrupamento. Esta é a contraparte estrutural de `deduplicateThreshold`: a desduplicação trata repetições exatas,
enquanto o agrupamento trata «a mesma estrutura com pequenas diferenças». Ambas as opções fazem parte do JSON de `rtkConfig`
guardado na tabela `key_value` (consulte a secção Configuração acima), pelo que a definição é mantida após reinícios.

## Renderizadores estruturais (opt-in)

O resultado de uma ferramenta pode ser resumido pelo seu formato em vez de ser cortado pelos filtros. Isto está desativado por defeito e precisa de tudo: o sinalizador de recurso `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (consulte [Sinalizadores de recurso](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` e um pedido cuja política de compressão permite RTK (um pedido `safe` nunca executa RTK, pelo que nunca atinge este caminho). Com qualquer um deles desativado, a saída é idêntica em bytes ao pipeline legado. O sinalizador é lido uma vez por pedido no ponto de entrada da compressão e viaja com o pedido para a chave de memorização e para o trabalhador de compressão; não pode ser definido em `stepConfig`.

O primeiro formato é um `git diff` unificado (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Mantém cada cabeçalho de ficheiro, metadados significativos (ficheiros criados, eliminados, renomeados, copiados e com modo alterado), cada cabeçalho de pedaço e cada linha alterada, adiciona uma contagem `# +N -M` por ficheiro computado a partir de toda a entrada e descarta ids de blob e contexto inalterado. O despacho mora em `engines/rtk/renderers/structural.ts`:

- É executado na saída original, antes de qualquer filtro, desduplicação ou truncamento. Um resumo aceite vai diretamente para a contabilização de tokens e retenção de saída bruta.
- O formato vem do comando shell correlacionado (`git diff` / `git show`) quando existe um, caso contrário, de uma assinatura diff na primeira linha. As ferramentas não-shell, o texto assistente e os blocos de código nunca são encaminhados para aqui, com uma exceção: a ferramenta `Grep` nativa (ver "Pesquisar correspondências" abaixo), selecionada pelo nome da ferramenta; num corpo de respostas, apenas um `local_shell_call_output` elegível o é. Os blocos Anthropic `tool_result` marcados como `is_error: true` ou que contenham `cache_control` são devolvidos intactos, como anteriormente.
- Uma diferença reconhecida que não pode ser resumida fielmente é devolvida** inalterado** : diferenças combinadas (fusão), marcadores de conflito, secções binárias (`Binary files … differ`, `GIT binary patch`), pedaços cujas contagens de linhas declaradas não correspondem, saída de comparação de palavras (`--word-diff`, `--color-words` ou um pedaço sem linha alterada), secções truncadas ou texto final. O mesmo se aplica quando o resumo excede `maxLinesPerResult` / `maxCharsPerResult` (após a escala de intensidade de `effectiveMaxLines`, que nunca vai abaixo de uma linha, então um `maxLinesPerResult` de `0` é um orçamento de uma linha aqui; no caminho legado corta qualquer saída maior que uma linha, mas mantém o início e a cauda completos) ou não é menor em tokens.
- Teto de análise: entrada acima de 512 KiB, 8.192 linhas ou 16 KiB (UTF-8 bytes) numa linha ignora o analisador e utiliza o legado RTK; a regra `rtk:structural:over-budget` é registada para que a incidência possa ser medida.
- Um projeto ou filtro global que corresponda ao comando, qualquer filtro explicitamente ativado ou o filtro correspondente que esteja explicitamente desativado mantém o caminho herdado. A lista de permissões `rtkConfig.renderers` é comparada com o nome do formato (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, um nome de executor para a saída de teste e os formatos de listagem abaixo).

### Listagens de ficheiros

`engines/rtk/renderers/fileListing.ts` resume as listagens de diretórios e ficheiros. Cada nome e caminho são mantidos; apenas as colunas que não contêm informação de caminho são eliminadas. Nomes da lista de permissões entre parênteses.

| Fonte (nome `rtkConfig.renderers` )                        | Reconhecido por                                                                                                                                                            | Resumo                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ls -l` (`shell-ls`)                                       | comando correlacionado com um cluster de opções curto contendo `l`                                                                                                         | linha `total` e `mode size name` por entrada (os links simbólicos mantêm `name -> target`). As contagens e datas dos links são eliminadas; um owner/group idêntico em cada linha passa a ser uma linha `owner:group`, caso contrário permanece por entrada.                                                  |
| `find` (`shell-find`)                                      | comando correlacionado                                                                                                                                                     | Caminhos agrupados por directório como `dir/ (N)` mais os N nomes recuados, por ordem de primeira aparição. Um diretório com menos de 3 entradas mantém os seus caminhos completos.                                                                                                                          |
| `tree` (`shell-tree`)                                      | comando correlacionado ou (sem comando) uma linha raiz, um conector na linha 2 e um rodapé cujas contagens correspondem                                                    | Dois espaços por nível em vez de caracteres de desenho (layouts Unicode, ASCII e espaços sem quebra), `/` após um diretório que tem filhos, rodapé mantido literalmente.                                                                                                                                     |
| `Glob` nativo e listagens de directório (`native-listing`) | nome da ferramenta `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ou `dir` (qualquer caso) | Um caminho por linha, opcionalmente atrás de um cabeçalho `Found N files` cuja contagem deve corresponder. Agrupado como `find`, mas uma série de caminhos termina quando o directório muda, porque a ordem de um resultado Glob é significativa. O envelope de mensagem `tool_result` /tool nunca é tocado. |

Uma listagem é devolvida** inalterado** quando qualquer linha não é classificada: um diagnóstico (`find: …: Permission denied`, `ls: cannot open …`), uma nota de truncamento, correspondências de pesquisa (`path:12:text`), um `Found N` errado ou contagem de rodapé de árvore, terminações CRLF/LF mistas (um único CR pode fazer parte de um nome) ou uma opção que altera o layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). As listagens CRLF são lidas e resumidas com LF. `ls` sem `-l`, um canal para qualquer coisa menos `head`/`tail`/`sort`/`uniq`/`cat` e um resultado `find` ou `ls` sem qualquer comando correlacionado permanecem no caminho legado. Sem poupança de tokens, ou acima da linha RTK e dos limites de caracteres, o original também é mantido.

### Correspondências de pesquisa (`rg`, `grep`, `ag`, `Grep` nativo )

`renderSearchMatches` (`renderers/searchMatches.ts`, formato `shell-grep`) resume a saída da pesquisa no modo de conteúdo, em que cada linha é `path:line:text` (`rg -n`, `grep -rn`). Por ficheiro, na ordem de visualização pela primeira vez, mantém o caminho, o número total de correspondências, as cinco primeiras correspondências literalmente (número da linha incluído) e uma contagem `(+N omitted)` ; um cabeçalho `N matches in M files` de uma linha abre o resumo. O comando é reconhecido a partir da chamada de shell correlacionada (`rg`, `grep`, `ag`) e a saída também deve abrir como uma listagem de correspondências, caso contrário, o caminho legado será executado. Para `rg` e `grep` o comando também precisa de solicitar números de linha (`-n`, `--line-number`, `--vimgrep`; o último dos `-n` / `-N` / `--no-line-number` ganha): sem eles, um prefixo numérico é o conteúdo do ficheiro, não um local, pelo que a saída volta inalterada.

A ferramenta `Grep` nativa é encaminhada pelo seu nome de ferramenta (sem distinção entre maiúsculas e minúsculas) através de `NATIVE_TOOL_ROUTES` em `structural.ts`, porque RTK nunca executa filtros de shell em ferramentas que não sejam de shell. A saída do modo de conteúdo é resumida da mesma forma; um cabeçalho `Found N matches` opcional e um rodapé `[Showing results with pagination = …]` são mantidos literalmente, para que o envelope sobreviva. As saídas `files_with_matches`, count e "no matches" não abrem como uma listagem de correspondência e permanecem no caminho legado.

O renderizador valida toda a listagem e recusa a primeira linha que não cabe: uma linha de contexto (`path-12-text`) ou separador `--`, um aviso `Binary file … matches`, um erro I/O como `rg: … No such file or directory`, uma linha em branco, um campo de linha não numérico ou um caminho com dois pontos ambíguos (um caminho de unidade Windows ). Uma listagem que começa válida e termina com uma linha desconhecida é, portanto, devolvida na totalidade, nunca com uma contagem parcial.

### Estado do Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formato `git-status`) apenas aceita a forma textual v1: uma linha `## branch` opcional e, em seguida, as entradas `XY path`. Mantém o ramal literalmente e divide as entradas em `staged`, `unstaged`, `unmerged`, `untracked` e `ignored`, cada um com o seu total. Um ficheiro alterado em ambos os eixos (`MM`) aparece por baixo de ambos, com a letra de cada eixo; renomeia e copia mantém ambos os lados (`R old.ts -> new.ts`). As entradas preparadas, não preparadas e não fundidas são listadas na íntegra; os ficheiros não rastreados e ignorados são agrupados por diretório com um total e os seus três primeiros nomes. Os caminhos citados (nomes com espaços ou bytes especiais) são listados como escritos, nunca reagrupados.

O comando deve solicitar este formato (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); o `git status` legível permanece no caminho legado. saída `-z` (NUL separada), porcelana v2, códigos de cores, letras de status desconhecidas, uma renomeação sem ambos os lados, uma linha `##` após a primeira ou qualquer linha perdida são retornadas por completo: `-z` e v2 são reconhecidos apenas pelo comando para que nunca alcancem um filtro truncado.

### Saída do executor de testes (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) resume uma execução de teste que foi provavelmente aprovada. O formato é nomeado pelo comando correlacionado (`vitest`, `jest`, `pytest`, também atrás de `npx`, `pnpm exec`, `yarn`, `python -m` e `uv run`); um script de pacote como `npm test` só é encaminhado quando a própria saída identifica o executor. Sem um comando nada se adivinha. Os nomes da lista de permissões `rtkConfig.renderers` são `test-vitest`, `test-jest` e `test-pytest`, e um resumo aceite é marcado como `rtk-render:test-summary`.

- **Mantido:** os totais do próprio corredor (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` e a linha `N passed, M skipped in Xs` final), atrás de uma nota de uma linha com o número de linhas de progresso omitidas. As linhas de passagem por ficheiro, por teste e pontos de progresso são eliminadas.
- **A classificação é rigorosa.** A saída é lida com os códigos ANSI removidos (o resumo não contém nenhum) e cada linha que não esteja em branco deve ser aquela que o executor imprime para uma execução de passagem. As contagens do corredor devem concordar entre si (totais declarados iguais aos resultados) e com as linhas de progresso (pontos pytest e linhas `PASSED` em relação às contagens finais, linhas por ficheiro Vitest e Jest em relação às contagens de ficheiros e suites), e o resumo final deve estar presente. `failed: 0` / `0 failed` é aceite; qualquer contagem de falhas ou erros acima de zero não o é. Os guardas de falha do `renderTestGreen` (`hasFailureSignal`) percorrem as linhas que são mantidas.
- **Qualquer outra coisa é devolvida inteira** , não entregue aos filtros legados: uma falha, comparação de instantâneo ou rastreio de pilha, um bloco de consola ou `stdout |`, avisos de pytest, tabelas de cobertura, um resumo em falta ou truncado, títulos Jest detalhados, saída xdist ou modo de observação, códigos de redesenho de terminal (movimento do cursor, linha de apagamento), um formato de corredor misto ou contagens que não somam.
- A entrada acima do teto de análise acima ainda utiliza o legado RTK (um comando de teste sobre os registos do teto `rtk:structural:over-budget`).

**Registos repetidos** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nome do formato `docker-logs`). O formato provém apenas do comando correlacionado. O renderizador recolhe uma série de linhas `>= 3` que são idênticas em bytes, consecutivas e rotineiras (níveis `TRACE`, `DEBUG`, `INFO`, `NOTICE`, com um prefixo de composição opcional e carimbo de data/hora) na primeira linha mais `[N repetições omitidas]`, onde `N` é o número de linhas eliminadas. Conta as execuções com o mesmo auxiliar que o desduplicador legado utiliza (`identicalRunLength`), cuja saída permanece inalterada. Tudo o resto é copiado literalmente e por ordem: níveis de diagnóstico (`WARN`, `ERROR`, `FATAL`, ...) mesmo quando repetidos, linhas de rotina que mencionam uma palavra de falha do vocabulário de severidade partilhado ou carregam um resultado (`started`, `finished`, `listening`, ...), linhas de continuação (stack frames, payloads, linhas em branco) e um registo de rotina que possui linhas de continuação. Duas rajadas separadas por qualquer outra linha são contadas separadamente. Uma entrada que já contenha uma linha com o formato do marcador de omissão é ambígua e é devolvida inalterada, assim como qualquer texto sem execução para recolher.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) comprime um documento JSON recuado. Valida todo o texto com `JSON.parse` e, em seguida, remove apenas o espaço em branco entre os tokens (espaço, tabulação, CR, LF) com uma varredura linear com reconhecimento de string, de modo que a saída não é uma re-serialização: ordem de chave, chaves duplicadas, lexemas numéricos (`9007199254740993`, `1.50`, `1E+400`) e escapes de string saem byte por byte à medida que entram, e o espaço em branco dentro das strings é mantido.

- Encaminhamento: o comando correlacionado deve ser `jq`, `cat <file>.json` ou `aws` sem flag `--output` ou `--output json` (qualquer outro `--output` permanece no caminho legado). O texto deve começar por `{` ou `[`. Uma chamada sem comando nunca é encaminhada para JSON. A lista de permissões `rtkConfig.renderers` corresponde `json-output` para `jq`/`cat` e `aws` para `aws`, os mesmos nomes que o detector legacy utiliza.
- Já compacto JSON, ou um documento sem espaços em branco para remover, é devolvido** inalterado** . Não há modo de amostragem ou omissão.
- O texto que não é exatamente um documento válido (truncado, vírgula final, vários documentos concatenados, palavras finais) é devolvido inalterado.
- Um documento comprimido que não caiba no `maxCharsPerResult` é devolvido inalterado, como acontece com qualquer outro formato.
- A entrada acima do tecto de análise (512 KiB, 8.192 linhas, 16 KiB numa linha) vai para o legado RTK sem que o analisador seja chamado (`rtk:structural:over-budget`).
- Com o caminho estrutural ativado, uma chamada encaminhada para JSON já não chega ao renderizador `structured-table` herdado: uma matriz JSON de objetos é comprimida com cada linha e coluna, ou mantida intacta, em vez de ser cortada numa tabela. O renderizador de tabelas permanece inalterado e ainda atende a todos os outros casos (sinalização desativada, entrada acima do orçamento, um comando diferente).

## Remoção de comentários de código (`stripCodeComments` / `preserveDocstrings`)

Quando `rtkConfig.applyToCodeBlocks` está ativado, o RTK também pode remover comentários de blocos de código delimitados:

- `stripCodeComments` (predefinição `false`) — ativação opcional. Quando é `true`, o RTK remove comentários de blocos delimitados
  de JavaScript e TypeScript. Historicamente, esta opção era lida, mas nunca aplicada, pelo que a predefinição continua
  a ser «preservar», para evitar uma alteração silenciosa em produção.
- `preserveDocstrings` (predefinição `true`) — ao remover comentários, os comentários de bloco JSDoc/`/** … */` são
  mantidos (contêm documentação da API que vale mais do que os bytes que ocupam). Defina como `false` para também os
  remover.

A remoção de comentários está implementada em `open-sse/services/compression/engines/rtk/codeStripper.ts`. Utiliza
o **analisador sintático de TypeScript** (não uma expressão regular), para que literais de cadeia, de modelo e de expressão regular nunca sejam
confundidos com comentários, e interrompe totalmente o processamento quando é detetado JSX (para que os comentários de contentores de expressões JSX
nunca sejam corrompidos). Atualmente, a remoção de comentários aplica-se **apenas a JavaScript e TypeScript** — as outras
linguagens no conjunto `CodeLanguage` do removedor (Python, Rust, Go, Ruby, Java) têm eliminação de linhas vazias e
de espaços em branco, mas não remoção de comentários. A execução do bloco processado recebe a etiqueta `rtk:code-strip` em
`rulesApplied`.

> **Nota — GCF / codificação tabular é um motor separado.** O RTK **não** contém o codificador JSON tabular/colunar «GCF»
> (Graph Compact Format). Esse codificador — que substituiu um codificador `omni-tabular` mais antigo — encontra-se no motor
> **headroom** (`open-sse/services/compression/engines/headroom/`, com o codec incorporado em
> `headroom/gcf/`). Não está relacionado com o pipeline de filtros do RTK aqui documentado.

## Configuração

As definições globais estão disponíveis através de `/api/settings/compression`. As definições específicas do RTK também estão
disponíveis através de `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` e `disabledFilters` utilizam identificadores de filtro, por exemplo, `test-vitest` ou `git-diff`.

A estrutura completa de `rtkConfig` é definida por `RtkConfig` / `DEFAULT_RTK_CONFIG` em
`open-sse/services/compression/types.ts`. O objeto completo é guardado como um único valor JSON na
tabela `key_value` do SQLite, em `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), e normalizado durante a leitura por `normalizeRtkConfig`. Assim, todos os campos abaixo
— incluindo `enableGrouping`, `groupingThreshold`, `stripCodeComments` e `preserveDocstrings` —
percorrem o mesmo armazenamento e persistem após um reinício.

| Chave                  | Predefinição | Finalidade                                                                                 |
| ---------------------- | ------------ | ------------------------------------------------------------------------------------------ |
| `deduplicateThreshold` | `3`          | Ao nível do motor: número mínimo de linhas idênticas consecutivas a agrupar (2–100)        |
| `enableGrouping`       | `false`      | Opcional: agrupar sequências de linhas consecutivas quase equivalentes                     |
| `groupingThreshold`    | `3`          | Sequência mínima de linhas semelhantes consecutivas que aciona o agrupamento               |
| `stripCodeComments`    | `false`      | Opcional: remover comentários de blocos de código delimitados (requer `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`       | Ao remover comentários, manter blocos JSDoc/`/** … */`                                     |

## API

| Rota                               | Método | Finalidade                                                     |
| ---------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Ler a configuração do RTK                                      |
| `/api/context/rtk/config`          | PUT    | Atualizar a configuração do RTK                                |
| `/api/context/rtk/filters`         | GET    | Listar o catálogo de filtros e os diagnósticos de carregamento |
| `/api/context/rtk/import`          | POST   | Validar ou instalar ficheiros RTK TOML do esquema v1           |
| `/api/context/rtk/test`            | POST   | Pré-visualizar a compressão RTK para um conteúdo de texto      |
| `/api/context/rtk/raw-output/[id]` | GET    | Ler o resultado bruto anonimizado retido                       |
| `/api/compression/preview`         | POST   | Pré-visualizar qualquer modo de compressão                     |

Conteúdo do teste RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Conteúdo da pré-visualização da compressão:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

As rotas de gestão requerem autenticação de gestão do painel ou a política de chave de API correspondente.

Conteúdo da validação RTK TOML:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Utilize `"action": "install"` para instalar globalmente o ficheiro validado. Adicione `"overwrite": true` apenas
depois de rever e confirmar a substituição de um ficheiro global existente.

## Recuperação do Resultado Bruto

Normalmente, o RTK devolve apenas texto comprimido. Para depuração, `rawOutputRetention` pode reter o resultado bruto com dados sensíveis ocultados:

| Valor      | Comportamento                                                       |
| ---------- | ------------------------------------------------------------------- |
| `never`    | Não reter o resultado bruto                                         |
| `failures` | Reter apenas o resultado de falhas prováveis                        |
| `always`   | Reter todos os resultados brutos comprimidos do RTK, após ocultação |

Os ficheiros retidos são guardados em:

```txt
DATA_DIR/rtk/raw-output/
```

Os segredos são ocultados antes da persistência, incluindo tokens de portador comuns, chaves de API, tokens do Slack, chaves de acesso da AWS e valores no formato de atribuição `token=...`, `secret=...`, `password=...`. A análise armazena apenas o ID do apontador, o tamanho e os metadados do hash.

## Porta de Verificação

A porta de verificação específica executa testes integrados de filtros inline sem recorrer a comandos externos da shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

A porta de RTK mais abrangente é:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Execute a porta de compressão abrangente antes do lançamento:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Extensão do RTK

1. Adicione ou atualize um ficheiro JSON de filtros.
2. Inclua pelo menos um exemplo em `tests[]` que comprove o comportamento importante.
3. Adicione um fixture em `tests/unit/compression/fixtures/rtk/` para novas famílias de comandos.
4. Adicione cobertura de deteção de comandos ao introduzir uma nova classe de resultado.
5. Execute as portas de verificação e de RTK abrangente.
6. Se o filtro for local ao projeto, faça commit de `.rtk/filters.json` e atualize `.rtk/trust.json` apenas após revisão.

---

## Níveis de intensidade (v3.8.16 +)

suporte RTK** 3 níveis de intensidade** que troca entre** agressividade de compressão** e** segurança** . O nível é definido através de `config.intensity` na configuração do motor.

### Os 3 níveis

| Nível               | Orçamento de linha (`maxLinesPerResult` x) | Cabeça/cauda mantida | Economia de tokens | Risco       | Melhor para                     |
| ------------------- | ------------------------------------------ | -------------------- | ------------------ | ----------- | ------------------------------- |
| `minimal`           | x1,5 (180 linhas no padrão 120)            | 24 / 24              | ~20-40%            | Muito baixo | Produção com contexto crítico   |
| `standard` (padrão) | x1 (120 linhas)                            | 24 / 24              | ~50-70%            | Baixo       | Sessões diárias de codificação  |
| `aggressive`        | x0,5 (60 linhas)                           | 16 / 16              | ~70-90%            | Médio       | Sessões longas, poupança máxima |

A intensidade apenas dimensiona o** orçamento line/char** . Não é uma chave de segurança: cada estágio de filtro é executado em todos os níveis, pelo que `minimal` ainda elimina as linhas da correspondência `dropPatterns` de um filtro e ainda aplica o seu `includePatterns`.

### Onde o truncamento acontece

O orçamento é calculado em `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), dimensionado para `maxLinesPerResult` / `maxCharsPerResult` no local da chamada (`index.ts:369-374`) e aplicado por `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Tanto o** cabeça** e** cauda** de cada secção são preservados; o conteúdo do meio é descartado quando o truncamento entra em ação. As linhas de gravidade e as linhas que correspondem ao `preserve.*Patterns` de um filtro são mantidas fora destas fatias, e o marcador `[rtk:truncated N lines]` é recontado após a passagem do caractere, de modo a que o número no texto corresponda sempre ao que está em falta.

Quando `maxLinesPerResult` é `1` ou mais e o orçamento dimensionado é demasiado pequeno para o início e a cauda completos, o limite final diminui proporcionalmente até que caibam, incluindo a linha do marcador. As linhas de severidade ainda estão no topo, pelo que uma produção com muitas delas pode ser superior ao orçamento. Este passo de linha deixa sempre a primeira e a última linha, pelo que o seu resultado mais baixo é três linhas; o limite de caracteres pode ainda ser ainda mais reduzido. `0` mantém a cabeça e a cauda completas, e o próprio `headLines` / `tailLines` de um filtro nunca é reduzido.

### O que permanece versus o que é cortado

| Conteúdo                                 | mínimo               | padrão               | agressivo            |
| ---------------------------------------- | -------------------- | -------------------- | -------------------- |
| Erros/rastreios de pilha                 | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Falhas nos testes                        | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Erros de compilação                      | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Aprovações no teste (detalhadas)         | ✅ preservada        | 🟡 entrou em colapso | 🟡 entrou em colapso |
| Saída de rotina (registos de informação) | 🟡 entrou em colapso | 🟡 entrou em colapso | ❌ caiu              |
| Barras de progresso                      | 🟡 entrou em colapso | ❌ caiu              | ❌ caiu              |
| Banner/arte ASCII                        | 🟡 entrou em colapso | ❌ caiu              | ❌ caiu              |

### Garantias das etapas da linha

- **As linhas de resultados sobrevivem.** Uma linha de estado de saída (`exit code 0` / `exit code 1`), um token de estado em maiúsculas, como aqueles que os scripts imprimem numa verificação de aprovação, e os próprios marcadores `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` do pipeline são isentos de `dropPatterns`, sempre mantidos por `includePatterns` e nunca recolhidos (`severityVocabulary.ts:isOutcomeLine`, denominado `lineFilter.ts`). As linhas detalhadas por teste (uma linha por teste terminada em `ok` ou uma linha `PASS` que nomeia um ficheiro de teste) podem ainda ser descartadas: é para isso que servem as listas de inclusão jest/cargo.
- **Um filtro só pode eliminar linhas quando o seu comando for confirmado.** A seleção do filtro também recorre ao próprio `match.patterns` do filtro, e uma ocorrência de conteúdo é a confiança `0.25`. Os estágios de exclusão de linha (`includePatterns` / `dropPatterns` / `collapsePatterns`) requerem, portanto, a confiança do detector `>= 0.5` ou o próprio padrão `commands` do filtro correspondente ao comando detectado (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Em evidências mais fracas, o filtro ainda contribui com os seus padrões preserve/priority, mas simplesmente não consegue excluir nada.
- **Os resultados de vários ficheiros são eliminados por ficheiro.** Um resultado de ferramenta que concatena vários ficheiros (`--- path ---`, `=== path ===`, `<file path=...>`) é dividido em segmentos e cada um mantém o seu próprio cabeçalho mais uma fatia do seu próprio conteúdo, cada um com a sua própria contagem de descartes (`smartTruncate.ts:splitFileSegments`). Menos de dois cabeçalhos significa que não há divisão, pelo que uma leitura de ficheiro único nunca é remodelada.
- **Uma leitura sem shell não está limitada a um acerto do detetor de conteúdo.** Para ferramentas do estilo `read`/`glob`/`grep` uma classificação precisa de dois padrões de conteúdo alinhados antes de o limite line/char genérico ser aplicado (`index.ts:isDocumentLikeRead`).

### Escolher a intensidade certa

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Configurando Intensidade

**Por combinação** (na configuração do combo):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Programaticamente** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) é um `CompressionEngine` e não tem o método `updateConfig`. Atualize a configuração de um motor através do auxiliar de registo:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verificando o efeito

Use o** Verifique o portão** (ver abaixo) para confirmar se o seu filtro é seguro na intensidade escolhida:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Desenvolvimento de filtros personalizados (v3.8.16 +)

O diretório `engines/rtk/filters/` contém** 49 ficheiros JSON de filtro integrado +** . Pode adicionar as suas próprias ferramentas para comprimir a saída de ferramentas personalizadas não abrangidas pelas normas.

### Esquema do filtro (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Exemplo: filtro de rastreio Python

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### A carregar filtros personalizados

Coloque o ficheiro num local reconhecido:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Os filtros são carregados automaticamente no arranque através de `loadRtkFilters()` em `open-sse/services/compression/engines/rtk/filterLoader.ts`. O carregador descobre filtros de:

- Catálogo integrado: `open-sse/services/compression/engines/rtk/filters/`
- Diretório de utilizadores: `~/.omniroute/rtk/filters/`
- Diretório do projeto: `<project>/.rtk/filters/`

Para carregar filtros programaticamente:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validação

Os filtros são validados no esquema Zod durante o carregamento. Um filtro com uma estrutura incorreta falhará o carregamento e registará um erro:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Para validar todos os filtros instalados, chame `runRtkFilterTests()` que é exportado a partir de `open-sse/services/compression/engines/rtk/verify.ts`.

### Melhores Práticas

1. **Inclua sempre `tests[]`** — provam que o seu filtro funciona e evitam regressões
2. **Utilize `matchOutput` para curtos-circuitos** — se uma única linha contar a história, substitua todo o bloco
3. **Prefira `keep` a `strip`** As regras explícitas de "sempre preservar" — são mais seguras do que "sempre remover"
4. **Teste em todos os 3 níveis de intensidade** — `minimal` apenas amplia o orçamento da linha, pelo que um filtro que exclui demasiado é igualmente visível aí; `aggressive` deve ainda preservar erros
5. **Utilize o campo `unless`** — guard curto-circuitos com "não disparar se X estiver presente"

---

## Recuperação de saída bruta e verificação de portão

Quando RTK compacta a saída de forma agressiva, pode** recuperar o texto original** para depuração, auditoria ou reprodução.

### Como funciona a recuperação de saída em bruto

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Ativando armazenamento de saída bruta

**Por solicitação** (na configuração do combo):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Predefinição** : `rawOutput.enabled: false` (poupa armazenamento).

### Custo de armazenamento

| Por solicitação        | Limite de 1 MB | Limite de 10 MB |
| ---------------------- | -------------- | --------------- |
| Saída comprimida média | ~ 5 KB         | ~ 5 KB          |
| Saída bruta armazenada | ~ 50-500 KB    | ~ 500 KB-5 MB   |
| Com 1000 requests/day  | 50-500MB/day   | 500MB-5GB/day   |

> **Recomendação** : Active apenas a saída bruta para** sessões de depuração** ou** auditoria amostrada** , nem sempre ativado.

### Recuperar o Original

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

O `pointerId` é devolvido em `CompressionStats.rtkRawOutputPointers[]` após a compressão. Veja `open-sse/services/compression/engines/rtk/rawOutput.ts:102` para a assinatura da função.

### O portão de verificação

O** Verificação do filtro RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) valida todos os filtros em relação ao seu `tests[]` e garante que o comportamento está correto em todos os 3 níveis de intensidade.

**Ligue `runRtkFilterTests()`** para executar a verificação:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**O que valida** :

1. Cada filtro carrega e passa a validação do esquema
2. Cada entrada `tests[]` produz a saída esperada
3. A intensidade `minimal` amplia o orçamento da linha (x1,5), mas ainda se aplica a todos os estágios do filtro
4. A intensidade `aggressive` preserva erros, falhas de teste e rastreios de pilha
5. A saída comprimida nunca é maior que a entrada original

- Fonte: `open-sse/services/compression/engines/rtk/` (módulos de motor mais `filters/`)

- **Antes de fundir uma mudança de filtro** — garante sempre que os testes são aprovados
- **Depois de atualizar o motor RTK** esquema — pode ter mudado
- **Periodicamente em monitorização** — protege contra desvios em equipamentos de teste
- **Ao adicionar uma nova família tool/command** — prova que o novo filtro funciona

---

## Veja também

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Visão geral completa do pipeline de compressão
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registo do mecanismo e mecanismos integrados
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Motores personalizados, pacotes de idiomas, pipelines empilhados
- Fonte: `open-sse/services/compression/engines/rtk/` (módulos de motor mais `filters/`)

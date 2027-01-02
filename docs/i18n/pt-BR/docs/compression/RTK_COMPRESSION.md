# RTK Compression (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

A compressão RTK é o mecanismo de compressão do OmniRoute que considera os comandos para compactar a saída de terminais e ferramentas. Ela foi
projetada para sessões de agentes de programação, nas quais a maior parte do crescimento do contexto vem de logs de testes, saída de compilação,
ruído de gerenciadores de pacotes, transcrições de shell, saída do Docker, saída do git e rastreamentos de pilha.

O RTK pode ser executado diretamente com `defaultMode: "rtk"` ou como a primeira etapa de um pipeline encadeado, geralmente:

```txt
rtk -> caveman
```

Essa ordem primeiro comprime saídas de máquina com muito ruído e depois permite que o Caveman condense o texto restante.

O RTK original relata uma economia de `60-90%` nas saídas de comandos. A sessão de exemplo em seu README passa de
`~118,000` tokens padrão para `~23,900` tokens RTK, o que representa uma economia de `79.7%` (`~80%`). O OmniRoute usa
essa média original no cálculo de economia do encadeamento com a compressão de entrada do Caveman:

```txt
Média do RTK:     80% de economia
Entrada Caveman:  46% de economia
Encadeados:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% de economia
Intervalo:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## O Que Ele Comprime

O catálogo integrado atualmente inclui 56 filtros distribuídos nestas categorias:

| Categoria | Exemplos                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, testes Cargo   |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, logs genéricos de shell                 |
| `docker`  | `docker ps`, logs do Docker                                   |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | Saída JSON, stack traces, fallback de saída genérica          |

O detector em `open-sse/services/compression/engines/rtk/commandDetector.ts` classifica a saída
antes da seleção do filtro. Os filtros também podem corresponder por padrão de comando ou regex de saída quando uma
classe de comando não é suficiente.

## Resolução de Filtros

O RTK carrega os filtros nesta ordem:

1. Filtros do projeto em `.rtk/filters.toml` e `.rtk/filters.json`, somente quando confiáveis.
2. Filtros globais em `DATA_DIR/rtk/filters.toml` e `DATA_DIR/rtk/filters.json`.
3. Filtros integrados em `open-sse/services/compression/engines/rtk/filters/`.

No mesmo escopo, os filtros do esquema TOML v1 do RTK têm precedência sobre os filtros JSON do OmniRoute. As expressões TOML
`match_command` são verificadas antes da correspondência por tipo de comando, para que um filtro importado específico de um comando
possa substituir um filtro mais abrangente nesse escopo. O escopo do projeto ainda tem precedência sobre o escopo global,
independentemente do formato do arquivo.

Os filtros do projeto exigem confiança explicitamente porque filtros de expressão regular podem alterar como a saída das ferramentas é
mostrada aos agentes. Um arquivo de filtros do projeto é aceito quando uma destas condições é verdadeira:

- `rtkConfig.trustProjectFilters` é `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` está definido.
- `.rtk/trust.json` contém o hash SHA-256 correspondente ao arquivo de filtros do projeto.

Exemplo de arquivo de confiança:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Os hashes são separados: `filtersSha256` torna `.rtk/filters.json` confiável, enquanto `filtersTomlSha256`
torna `.rtk/filters.toml` confiável. A edição de qualquer um dos arquivos invalida apenas sua própria entrada de confiança. Os arquivos globais
são instalados pelo administrador e usam o comportamento existente de confiança em filtros globais.

Os filtros personalizados podem ser um objeto de filtro ou um array de objetos de filtro. Filtros personalizados inválidos são
ignorados e informados pelo diagnóstico de `/api/context/rtk/filters`. Filtros integrados inválidos provocam falha imediata.

## Compatibilidade com o esquema TOML v1 do RTK

O OmniRoute pode analisar, validar, testar e instalar arquivos de filtro declarativos usando o esquema TOML v1 do RTK.
Os campos compatíveis são `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` e os testes inline `[[tests.<filter>]]`.
Campos desconhecidos, expressões regulares inválidas ou inseguras, regras simultâneas de remoção/manutenção, arquivos com mais de
1 MiB e referências a filtros desconhecidos são rejeitados. Um arquivo cujos testes inline falhem pode ser
validado para inspeção, mas não pode ser instalado nem carregado. Falhas no carregamento de arquivos personalizados permanecem
fail-open: o arquivo inválido é ignorado e os filtros restantes continuam funcionando.

O OmniRoute recebe a saída da ferramenta depois que o cliente já a capturou, portanto `filter_stderr = true`
não pode alterar a captura do processo. O campo é aceito como no-op, e a validação retorna um aviso.
Isso é intencionalmente descrito como **compatibilidade com o esquema TOML v1 do RTK**, e não como compatibilidade total
com o executável do RTK, hooks de shell, implementações de comandos em Rust ou seu layout de armazenamento de confiança.

A visualização avançada do RTK no dashboard aceita TOML colado ou enviado por upload. A validação é somente leitura.
A instalação grava `DATA_DIR/rtk/filters.toml` atomicamente com permissões restritivas e atualiza
o catálogo de filtros ativo sem reinicialização. A substituição de um arquivo existente exige confirmação explícita de `overwrite`
e primeiro cria `DATA_DIR/rtk/filters.toml.bak`.

## DSL de filtros

Os filtros usam o esquema JSON descrito em [Formato das regras de compressão](./COMPRESSION_RULES_FORMAT.md).
O runtime aplica estes estágios na seguinte ordem:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> remover/incluir linhas
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Campos importantes:

| Campo                        | Finalidade                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Remover sequências de cor/controle do terminal antes da correspondência          |
| `rules.filterStderr`         | Normalizar prefixos comuns de stderr antes da correspondência/filtragem          |
| `rules.replace`              | Aplicar substituições ordenadas com expressões regulares                         |
| `rules.matchOutput`          | Retornar um resumo compacto quando a saída corresponder a uma condição conhecida |
| `rules.matchOutput[].unless` | Ignorar o atalho quando houver um padrão de erro/falha                           |
| `rules.dropPatterns`         | Remover linhas irrelevantes                                                      |
| `rules.includePatterns`      | Priorizar linhas que permitam ações                                              |
| `rules.collapsePatterns`     | Recolher linhas repetidas correspondentes                                        |
| `rules.deduplicate`          | Adesão por filtro: recolher linhas duplicadas consecutivas                       |
| `rules.truncateLineAt`       | Truncamento por linha compatível com Unicode                                     |
| `rules.onEmpty`              | Mensagem alternativa caso todas as linhas sejam filtradas                        |
| `tests[]`                    | Amostras inline usadas pelo gate de verificação                                  |

Espera-se que os filtros integrados incluam amostras inline em `tests[]`. Filtros personalizados também devem
incluí-las, especialmente quando forem compartilhados entre projetos.

## Desduplicação de linhas (duas camadas)

O RTK elimina linhas duplicadas em duas camadas independentes:

1. **`deduplicate` por filtro (opcional, padrão `false`).** Um filtro pode definir `rules.deduplicate: true`
   para eliminar linhas duplicadas consecutivas _dentro da saída correspondente desse filtro_, antes do truncamento.
   Isso é executado dentro de `lineFilter.ts`. Para filtros legados, é habilitado automaticamente quando o filtro define
   `collapsePatterns`. Esquema: `deduplicate: z.boolean().default(false)` em
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` para todo o mecanismo (padrão `3`).** Após a execução de todos os filtros, o mecanismo elimina
   qualquer sequência de `>= deduplicateThreshold` linhas consecutivas idênticas em todo o resultado
   (`deduplicateRepeatedLines`, aplicado em `engines/rtk/index.ts`). O valor é limitado ao intervalo de 2 a 100 durante
   a normalização.

A etapa por filtro é executada primeiro (dentro do filtro), e a etapa para todo o mecanismo é executada por último (sobre a saída
combinada), portanto, as duas são aplicadas em conjunto sem contagem duplicada.

## Agrupamento de linhas (`enableGrouping`)

Quando `rtkConfig.enableGrouping` é `true` (padrão `false`), o RTK executa uma etapa adicional de `groupSimilarLines`
sobre o resultado após a desduplicação, eliminando sequências de linhas consecutivas _quase equivalentes_ (não idênticas byte a byte).
`rtkConfig.groupingThreshold` (padrão `3`) é o comprimento mínimo da sequência que aciona
o agrupamento. Esse é o equivalente estrutural de `deduplicateThreshold`: a desduplicação trata repetições exatas,
enquanto o agrupamento trata linhas com "o mesmo formato, mas com pequenas diferenças". Ambas as opções fazem parte do JSON `rtkConfig`
persistido na tabela `key_value` (consulte Configuração acima), portanto, a configuração é preservada após reinicializações.

## Renderizadores estruturais (opt-in)

O resultado de uma ferramenta pode ser resumido pelo seu formato em vez de cortado pelos filtros. Isso está desativado por padrão e precisa de tudo: o sinalizador de recurso `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (consulte [Sinalizadores de recurso](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` e uma solicitação cuja política de compactação permite RTK (uma solicitação `safe` nunca executa RTK, portanto, nunca atinge esse caminho). Com qualquer um deles desativado, a saída é idêntica em bytes ao pipeline legado. O sinalizador é lido uma vez por solicitação no ponto de entrada da compactação e viaja com a solicitação para a chave de memorização e para o trabalhador de compactação; não pode ser definido em `stepConfig`.

O primeiro formato é um `git diff` unificado (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Ele mantém cada cabeçalho de arquivo, metadados significativos (arquivos criados, excluídos, renomeados, copiados e com modo alterado), cada cabeçalho de pedaço e cada linha alterada, adiciona uma contagem `# +N -M` por arquivo computado a partir de toda a entrada e descarta ids de blob e contexto inalterado. O despacho mora em `engines/rtk/renderers/structural.ts`:

- Ele é executado na saída original, antes de qualquer filtro, desduplicação ou truncamento. Um resumo aceito vai direto para a contabilidade de tokens e retenção de saída bruta.
- O formato vem do comando shell correlacionado (`git diff` / `git show`) quando existe um, caso contrário, de uma assinatura diff na primeira linha. Ferramentas não-shell, texto assistente e blocos de código nunca são roteados aqui, com uma exceção: a ferramenta `Grep` nativa (veja "Pesquisar correspondências" abaixo), selecionada pelo nome da ferramenta; em um corpo de respostas, apenas um `local_shell_call_output` elegível é. Os blocos Anthropic `tool_result` marcados como `is_error: true` ou contendo `cache_control` são retornados intactos, como antes.
- Uma diferença reconhecida que não pode ser resumida fielmente é retornada** inalterado** : diferenças combinadas (mesclagem), marcadores de conflito, seções binárias (`Binary files … differ`, `GIT binary patch`), pedaços cujas contagens de linhas declaradas não correspondem, saída de comparação de palavras (`--word-diff`, `--color-words` ou um pedaço sem linha alterada), seções truncadas ou texto final. O mesmo se aplica quando o resumo excede `maxLinesPerResult` / `maxCharsPerResult` (após a escala de intensidade de `effectiveMaxLines`, que nunca vai abaixo de uma linha, então um `maxLinesPerResult` de `0` é um orçamento de uma linha aqui; no caminho legado ele corta qualquer saída maior que uma linha, mas mantém o início e a cauda completos) ou não é menor em tokens.
- Teto de análise: entrada acima de 512 KiB, 8.192 linhas ou 16 KiB (UTF-8 bytes) em uma linha ignora o analisador e usa o legado RTK; a regra `rtk:structural:over-budget` é registrada para que a incidência possa ser medida.
- Um projeto ou filtro global que corresponda ao comando, qualquer filtro habilitado explicitamente ou o filtro correspondente sendo explicitamente desabilitado mantém o caminho herdado. A lista de permissões `rtkConfig.renderers` é comparada com o nome do formato (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, um nome de executor para saída de teste e os formatos de listagem abaixo).

### Listagens de arquivos

`engines/rtk/renderers/fileListing.ts` resume listagens de diretórios e arquivos. Cada nome e caminho são mantidos; apenas as colunas que não contêm informações de caminho são eliminadas. Nomes da lista de permissões entre parênteses.

| Fonte (nome `rtkConfig.renderers` )                       | Reconhecido por                                                                                                                                                            | Resumo                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                      | comando correlacionado com um cluster de opções curto contendo `l`                                                                                                         | linha `total` e `mode size name` por entrada (os links simbólicos mantêm `name -> target`). As contagens e datas de links são eliminadas; um owner/group idêntico em cada linha torna-se uma linha `owner:group`, caso contrário permanece por entrada.                                                     |
| `find` (`shell-find`)                                     | comando correlacionado                                                                                                                                                     | Caminhos agrupados por diretório como `dir/ (N)` mais os N nomes recuados, na ordem de primeira aparição. Um diretório com menos de 3 entradas mantém seus caminhos completos.                                                                                                                              |
| `tree` (`shell-tree`)                                     | comando correlacionado ou (sem comando) uma linha raiz, um conector na linha 2 e um rodapé cujas contagens correspondem                                                    | Dois espaços por nível em vez de caracteres de desenho (layouts Unicode, ASCII e espaços sem quebra), `/` após um diretório que possui filhos, rodapé mantido literalmente.                                                                                                                                 |
| `Glob` nativo e listagens de diretório (`native-listing`) | nome da ferramenta `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ou `dir` (qualquer caso) | Um caminho por linha, opcionalmente atrás de um cabeçalho `Found N files` cuja contagem deve corresponder. Agrupado como `find`, mas uma série de caminhos termina quando o diretório muda, porque a ordem de um resultado Glob é significativa. O envelope de mensagem `tool_result` /tool nunca é tocado. |

Uma listagem é retornada** inalterado** quando qualquer linha não é classificada: um diagnóstico (`find: …: Permission denied`, `ls: cannot open …`), uma nota de truncamento, correspondências de pesquisa (`path:12:text`), um `Found N` errado ou contagem de rodapé de árvore, terminações CRLF/LF mistas (um único CR pode fazer parte de um nome) ou uma opção que altera o layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). As listagens CRLF são lidas e resumidas com LF. `ls` sem `-l`, um canal para qualquer coisa menos `head`/`tail`/`sort`/`uniq`/`cat` e um resultado `find` ou `ls` sem nenhum comando correlacionado permanecem no caminho legado. Sem economia de tokens, ou acima da linha RTK e dos limites de caracteres, o original também é mantido.

### Correspondências de pesquisa (`rg`, `grep`, `ag`, `Grep` nativo )

`renderSearchMatches` (`renderers/searchMatches.ts`, formato `shell-grep`) resume a saída da pesquisa no modo de conteúdo, onde cada linha é `path:line:text` (`rg -n`, `grep -rn`). Por arquivo, na ordem de visualização pela primeira vez, ele mantém o caminho, o número total de correspondências, as cinco primeiras correspondências literalmente (número da linha incluído) e uma contagem `(+N omitted)` ; um cabeçalho `N matches in M files` de uma linha abre o resumo. O comando é reconhecido a partir da chamada de shell correlacionada (`rg`, `grep`, `ag`) e a saída também deve abrir como uma listagem de correspondências, caso contrário, o caminho legado será executado. Para `rg` e `grep` o comando também precisa solicitar números de linha (`-n`, `--line-number`, `--vimgrep`; o último dos `-n` / `-N` / `--no-line-number` vence): sem eles, um prefixo numérico é o conteúdo do arquivo, não um local, então a saída volta inalterada.

A ferramenta `Grep` nativa é roteada por seu nome de ferramenta (sem distinção entre maiúsculas e minúsculas) por meio de `NATIVE_TOOL_ROUTES` em `structural.ts`, porque RTK nunca executa filtros de shell em ferramentas que não sejam de shell. A saída do modo de conteúdo é resumida da mesma maneira; um cabeçalho `Found N matches` opcional e um rodapé `[Showing results with pagination = …]` são mantidos literalmente, para que o envelope sobreviva. As saídas `files_with_matches`, count e "no matches" não abrem como uma listagem de correspondência e permanecem no caminho legado.

O renderizador valida toda a listagem e recusa a primeira linha que não cabe: uma linha de contexto (`path-12-text`) ou separador `--`, um aviso `Binary file … matches`, um erro I/O como `rg: … No such file or directory`, uma linha em branco, um campo de linha não numérico ou um caminho com dois pontos ambíguos (um caminho de unidade Windows ). Uma listagem que começa válida e termina com uma linha desconhecida é, portanto, retornada por completo, nunca com uma contagem parcial.

### Status do Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formato `git-status`) aceita apenas a forma textual v1: uma linha `## branch` opcional e, em seguida, entradas `XY path`. Ele mantém o ramal literalmente e divide as entradas em `staged`, `unstaged`, `unmerged`, `untracked` e `ignored`, cada um com seu total. Um arquivo alterado em ambos os eixos (`MM`) aparece abaixo de ambos, com a letra de cada eixo; renomeia e copia mantém ambos os lados (`R old.ts -> new.ts`). As entradas preparadas, não preparadas e não mescladas são listadas por completo; arquivos não rastreados e ignorados são agrupados por diretório com um total e seus três primeiros nomes. Os caminhos citados (nomes com espaços ou bytes especiais) são listados como escritos, nunca reagrupados.

O comando deve solicitar este formato (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); o `git status` legível permanece no caminho legado. saída `-z` (NUL separada), porcelana v2, códigos de cores, letras de status desconhecidas, uma renomeação sem ambos os lados, uma linha `##` após a primeira ou qualquer linha perdida são retornadas por completo: `-z` e v2 são reconhecidos apenas pelo comando para que nunca alcancem um filtro truncado.

### Saída do executor de teste (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) resume uma execução de teste que provavelmente foi aprovada. O formato é nomeado pelo comando correlacionado (`vitest`, `jest`, `pytest`, também atrás de `npx`, `pnpm exec`, `yarn`, `python -m` e `uv run`); um script de pacote como `npm test` só é roteado quando a própria saída identifica o executor. Sem um comando nada é adivinhado. Os nomes da lista de permissões `rtkConfig.renderers` são `test-vitest`, `test-jest` e `test-pytest`, e um resumo aceito é marcado como `rtk-render:test-summary`.

- **Mantido:** os totais do próprio corredor (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` e a linha `N passed, M skipped in Xs` final), atrás de uma nota de uma linha com o número de linhas de progresso omitidas. As linhas de passagem por arquivo, por teste e pontos de progresso são eliminadas.
- **A classificação é rigorosa.** A saída é lida com os códigos ANSI removidos (o resumo não contém nenhum) e cada linha que não esteja em branco deve ser aquela que o executor imprime para uma execução de passagem. As contagens do corredor devem concordar entre si (totais declarados iguais aos resultados) e com as linhas de progresso (pontos pytest e linhas `PASSED` em relação às contagens finais, linhas por arquivo Vitest e Jest em relação às contagens de arquivos e suítes), e o resumo final deve estar presente. `failed: 0` / `0 failed` é aceito; qualquer contagem de falhas ou erros acima de zero não é. Os guardas de falha do `renderTestGreen` (`hasFailureSignal`) percorrem as linhas que são mantidas.
- **Qualquer outra coisa é devolvida inteira** , não entregue aos filtros legados: uma falha, comparação de instantâneo ou rastreamento de pilha, um bloco de console ou `stdout |`, avisos de pytest, tabelas de cobertura, um resumo ausente ou truncado, títulos Jest detalhados, saída xdist ou modo de observação, códigos de redesenho de terminal (movimento do cursor, linha de apagamento), um formato de corredor misto ou contagens que não somam.
- A entrada acima do teto de análise acima ainda usa o legado RTK (um comando de teste sobre os registros do teto `rtk:structural:over-budget`).

**Registros repetidos** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nome do formato `docker-logs`). O formato vem apenas do comando correlacionado. O renderizador recolhe uma série de linhas `>= 3` que são idênticas em bytes, consecutivas e rotineiras (níveis `TRACE`, `DEBUG`, `INFO`, `NOTICE`, com um prefixo de composição opcional e carimbo de data/hora) na primeira linha mais `[N repetições omitidas]`, onde `N` é o número de linhas eliminadas. Ele conta execuções com o mesmo auxiliar que o desduplicador legado usa (`identicalRunLength`), cuja saída permanece inalterada. Todo o resto é copiado literalmente e em ordem: níveis de diagnóstico (`WARN`, `ERROR`, `FATAL`, ...) mesmo quando repetidos, linhas de rotina que mencionam uma palavra de falha do vocabulário de severidade compartilhado ou carregam um resultado (`started`, `finished`, `listening`, ...), linhas de continuação (stack frames, payloads, linhas em branco) e um registro de rotina que possui linhas de continuação. Duas rajadas separadas por qualquer outra linha são contadas separadamente. Uma entrada que já contém uma linha com o formato do marcador de omissão é ambígua e é retornada inalterada, assim como qualquer texto sem execução para recolher.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacta um documento JSON recuado. Ele valida todo o texto com `JSON.parse` e, em seguida, remove apenas o espaço em branco entre os tokens (espaço, tabulação, CR, LF) com uma varredura linear com reconhecimento de string, de modo que a saída não é uma re-serialização: ordem de chave, chaves duplicadas, lexemas numéricos (`9007199254740993`, `1.50`, `1E+400`) e escapes de string saem byte por byte à medida que entram, e o espaço em branco dentro das strings é mantido.

- Roteamento: o comando correlacionado deve ser `jq`, `cat <file>.json` ou `aws` sem sinalizador `--output` ou `--output json` (qualquer outro `--output` permanece no caminho legado). O texto deve começar com `{` ou `[`. Uma chamada sem comando nunca é roteada para JSON. A lista de permissões `rtkConfig.renderers` corresponde `json-output` para `jq`/`cat` e `aws` para `aws`, os mesmos nomes que o detector legado usa.
- Já compacto JSON, ou um documento sem espaços em branco para remover, é retornado** inalterado** . Não há modo de amostragem ou omissão.
- O texto que não é exatamente um documento válido (truncado, vírgula final, vários documentos concatenados, palavras finais) é retornado inalterado.
- Um documento compactado que não cabe em `maxCharsPerResult` é retornado inalterado, como acontece com qualquer outro formato.
- A entrada acima do teto de análise (512 KiB, 8.192 linhas, 16 KiB em uma linha) vai para o legado RTK sem que o analisador seja chamado (`rtk:structural:over-budget`).
- Com o caminho estrutural ativado, uma chamada roteada para JSON não alcança mais o renderizador `structured-table` herdado: uma matriz JSON de objetos é compactada com cada linha e coluna, ou mantida intacta, em vez de ser cortada em uma tabela. O renderizador de tabela permanece inalterado e ainda atende a todos os outros casos (sinalização desativada, entrada acima do orçamento, um comando diferente).

## Remoção de comentários de código (`stripCodeComments` / `preserveDocstrings`)

Quando `rtkConfig.applyToCodeBlocks` está habilitado, o RTK também pode remover comentários de blocos de código delimitados:

- `stripCodeComments` (padrão `false`) — opcional. Quando `true`, o RTK remove comentários de blocos delimitados de JavaScript
  e TypeScript. Historicamente, essa opção era lida, mas nunca aplicada; portanto, o padrão continua sendo
  "preservar" para evitar uma alteração silenciosa em produção.
- `preserveDocstrings` (padrão `true`) — ao remover comentários, os comentários de bloco JSDoc/`/** … */` são
  mantidos (eles contêm documentação de API que vale mais do que os bytes que consomem). Defina como `false` para removê-los
  também.

A remoção de comentários é implementada em `open-sse/services/compression/engines/rtk/codeStripper.ts`. Ela usa
o **parser do TypeScript** (não uma expressão regular), para que literais de string, template e regex nunca sejam confundidos
com comentários, e interrompe todo o processamento quando JSX é detectado (para que comentários em contêineres de expressão JSX nunca sejam
corrompidos). Atualmente, a remoção de comentários se aplica **somente a JavaScript e TypeScript** — outras
linguagens no conjunto `CodeLanguage` do removedor (Python, Rust, Go, Ruby, Java) têm eliminação de linhas vazias e
espaços em branco, mas não remoção de comentários. A execução do bloco processado recebe a tag `rtk:code-strip` em
`rulesApplied`.

> **Observação — a codificação GCF/tabular é um mecanismo separado.** O RTK **não** contém o codificador JSON
> tabular/colunar "GCF" (Graph Compact Format). Esse codificador — que substituiu um codificador
> `omni-tabular` mais antigo — está localizado no mecanismo **headroom**
> (`open-sse/services/compression/engines/headroom/`, com o codec incorporado em
> `headroom/gcf/`). Ele não está relacionado ao pipeline de filtros do RTK documentado aqui.

## Configuração

As configurações globais estão disponíveis por meio de `/api/settings/compression`. As configurações específicas do RTK também estão
disponíveis por meio de `/api/context/rtk/config`.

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

`enabledFilters` e `disabledFilters` usam IDs de filtro, por exemplo, `test-vitest` ou `git-diff`.

A estrutura completa de `rtkConfig` é definida por `RtkConfig` / `DEFAULT_RTK_CONFIG` em
`open-sse/services/compression/types.ts`. O objeto inteiro é persistido como um único valor JSON na
tabela SQLite `key_value`, em `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), e normalizado durante a leitura por `normalizeRtkConfig`. Portanto, todos os campos abaixo
— incluindo `enableGrouping`, `groupingThreshold`, `stripCodeComments` e `preserveDocstrings` —
fazem o ciclo completo pelo mesmo armazenamento e persistem após uma reinicialização.

| Chave                  | Padrão  | Finalidade                                                                                                    |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | Aplicado a todo o mecanismo: número mín. de linhas idênticas consecutivas para agrupamento (limitado a 2–100) |
| `enableGrouping`       | `false` | Opcional: agrupa sequências de linhas consecutivas quase equivalentes                                         |
| `groupingThreshold`    | `3`     | Número mín. de linhas semelhantes consecutivas que aciona o agrupamento                                       |
| `stripCodeComments`    | `false` | Opcional: remove comentários de blocos de código delimitados (requer `applyToCodeBlocks`)                     |
| `preserveDocstrings`   | `true`  | Ao remover comentários, mantém blocos JSDoc/`/** … */`                                                        |

## API

| Rota                               | Método | Finalidade                                                     |
| ---------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Ler a configuração do RTK                                      |
| `/api/context/rtk/config`          | PUT    | Atualizar a configuração do RTK                                |
| `/api/context/rtk/filters`         | GET    | Listar o catálogo de filtros e os diagnósticos de carregamento |
| `/api/context/rtk/import`          | POST   | Validar ou instalar arquivos do esquema TOML v1 do RTK         |
| `/api/context/rtk/test`            | POST   | Visualizar a compressão RTK para uma carga de texto            |
| `/api/context/rtk/raw-output/[id]` | GET    | Ler a saída bruta retida e anonimizada                         |
| `/api/compression/preview`         | POST   | Visualizar qualquer modo de compressão                         |

Carga útil de teste do RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Carga útil de visualização da compressão:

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

As rotas de gerenciamento exigem autenticação de gerenciamento do dashboard ou a política de chave de API correspondente.

Carga útil de validação TOML do RTK:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Use `"action": "install"` para instalar globalmente o arquivo validado. Adicione `"overwrite": true` somente
após revisar e confirmar a substituição de um arquivo global existente.

## Recuperação da Saída Bruta

O RTK normalmente retorna apenas texto compactado. Para depuração, `rawOutputRetention` pode reter a saída bruta com dados confidenciais removidos:

| Valor      | Comportamento                                                                     |
| ---------- | --------------------------------------------------------------------------------- |
| `never`    | Não retém a saída bruta                                                           |
| `failures` | Retém apenas saídas que provavelmente correspondem a falhas                       |
| `always`   | Retém toda saída bruta compactada pelo RTK, após a remoção de dados confidenciais |

Os arquivos retidos são gravados em:

```txt
DATA_DIR/rtk/raw-output/
```

Os segredos são removidos antes da persistência, incluindo tokens bearer comuns, chaves de API, tokens do Slack, chaves de acesso da AWS e valores no estilo de atribuição `token=...`, `secret=...`, `password=...`. A análise armazena apenas o ID do ponteiro e os metadados de tamanho e hash.

## Gate de Verificação

O gate de verificação focado executa testes de filtros integrados em linha sem recorrer a comandos externos:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

O gate mais abrangente do RTK é:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Execute o gate amplo de compactação antes do lançamento:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Estendendo o RTK

1. Adicione ou atualize um arquivo JSON de filtro.
2. Inclua pelo menos um exemplo em `tests[]` que comprove o comportamento importante.
3. Adicione um fixture em `tests/unit/compression/fixtures/rtk/` para novas famílias de comandos.
4. Adicione cobertura de detecção de comandos ao introduzir uma nova classe de saída.
5. Execute os gates de verificação e o gate amplo do RTK.
6. Se o filtro for local ao projeto, faça commit de `.rtk/filters.json` e atualize `.rtk/trust.json` somente após a revisão.

---

## Níveis de intensidade (v3.8.16 +)

suporte RTK** 3 níveis de intensidade** que troca entre** agressividade de compressão** e** segurança** . O nível é definido via `config.intensity` na configuração do mecanismo.

### Os 3 níveis

| Nível               | Orçamento de linha (`maxLinesPerResult` x) | Cabeça/cauda mantida | Economia de tokens | Risco       | Melhor para                     |
| ------------------- | ------------------------------------------ | -------------------- | ------------------ | ----------- | ------------------------------- |
| `minimal`           | x1.5 (180 linhas no padrão 120)            | 24 / 24              | ~20-40%            | Muito baixo | Produção com contexto crítico   |
| `standard` (padrão) | x1 (120 linhas)                            | 24 / 24              | ~50-70%            | Baixo       | Sessões diárias de codificação  |
| `aggressive`        | x0,5 (60 linhas)                           | 16 / 16              | ~70-90%            | Médio       | Sessões longas, economia máxima |

A intensidade apenas dimensiona o** orçamento line/char** . Não é uma chave de segurança: cada estágio de filtro é executado em todos os níveis, então `minimal` ainda elimina as linhas da correspondência `dropPatterns` de um filtro e ainda aplica seu `includePatterns`.

### Onde o truncamento acontece

O orçamento é calculado em `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), dimensionado para `maxLinesPerResult` / `maxCharsPerResult` no local da chamada (`index.ts:369-374`) e aplicado por `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Tanto o** cabeça** e** cauda** de cada seção são preservados; o conteúdo do meio é descartado quando o truncamento entra em ação. As linhas de gravidade e as linhas que correspondem ao `preserve.*Patterns` de um filtro são mantidas fora dessas fatias, e o marcador `[rtk:truncated N lines]` é recontado após a passagem do caractere, de modo que o número no texto sempre corresponda ao que está faltando.

Quando `maxLinesPerResult` é `1` ou mais e o orçamento dimensionado é muito pequeno para o início e a cauda completos, o limite final diminui proporcionalmente até que caibam, incluindo a linha do marcador. As linhas de severidade ainda estão no topo, portanto, uma produção com muitas delas pode ser maior que o orçamento. Este passo de linha sempre deixa a primeira e a última linha, portanto seu menor resultado é três linhas; o limite de caracteres ainda pode ser reduzido ainda mais. `0` mantém a cabeça e a cauda completas, e o próprio `headLines` / `tailLines` de um filtro nunca é reduzido.

### O que permanece versus o que é cortado

| Contente                              | mínimo               | padrão               | agressivo            |
| ------------------------------------- | -------------------- | -------------------- | -------------------- |
| Erros/rastreamentos de pilha          | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Falhas nos testes                     | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Erros de compilação                   | ✅ preservada        | ✅ preservada        | ✅ preservada        |
| Aprovações no teste (detalhadas)      | ✅ preservada        | 🟡 entrou em colapso | 🟡 entrou em colapso |
| Saída de rotina (logs de informações) | 🟡 entrou em colapso | 🟡 entrou em colapso | ❌ caiu              |
| Barras de progresso                   | 🟡 entrou em colapso | ❌ caiu              | ❌ caiu              |
| Banner / arte ASCII                   | 🟡 entrou em colapso | ❌ caiu              | ❌ caiu              |

### Garantias das etapas da linha

- **As linhas de resultados sobrevivem.** Uma linha de status de saída (`exit code 0` / `exit code 1`), um token de status em letras maiúsculas, como aqueles que os scripts imprimem em uma verificação de aprovação, e os próprios marcadores `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` do pipeline são isentos de `dropPatterns`, sempre mantidos por `includePatterns` e nunca recolhidos (`severityVocabulary.ts:isOutcomeLine`, chamado de `lineFilter.ts`). Linhas detalhadas por teste (uma linha por teste terminando em `ok` ou uma linha `PASS` nomeando um arquivo de teste) ainda podem ser descartadas: é para isso que servem as listas de inclusão jest/cargo.
- **Um filtro só pode deletar linhas quando seu comando for confirmado.** A seleção do filtro também recorre ao próprio `match.patterns` do filtro, e uma ocorrência de conteúdo é a confiança `0.25`. Os estágios de exclusão de linha (`includePatterns` / `dropPatterns` / `collapsePatterns`) requerem, portanto, a confiança do detector `>= 0.5` ou o próprio padrão `commands` do filtro correspondente ao comando detectado (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Em evidências mais fracas, o filtro ainda contribui com seus padrões preserve/priority, mas simplesmente não consegue excluir nada.
- **Os resultados de vários arquivos são eliminados por arquivo.** Um resultado de ferramenta que concatena vários arquivos (`--- path ---`, `=== path ===`, `<file path=...>`) é dividido em segmentos e cada um mantém seu próprio cabeçalho mais uma fatia de seu próprio conteúdo, cada um com sua própria contagem de descartes (`smartTruncate.ts:splitFileSegments`). Menos de dois cabeçalhos significa que não há divisão, portanto, uma leitura de arquivo único nunca é remodelada.
- **Uma leitura sem shell não é limitada a um acerto do detector de conteúdo.** Para ferramentas de estilo `read`/`glob`/`grep` uma classificação precisa de dois padrões de conteúdo alinhados antes que o limite line/char genérico seja aplicado (`index.ts:isDocumentLikeRead`).

### Escolhendo a intensidade certa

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

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) é um `CompressionEngine` e não possui método `updateConfig`. Atualize a configuração de um mecanismo por meio do auxiliar de registro:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verificando o efeito

Use o** Verifique o portão** (veja abaixo) para confirmar se seu filtro é seguro na intensidade escolhida:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Desenvolvimento de filtro personalizado (v3.8.16 +)

O diretório `engines/rtk/filters/` contém** 49 arquivos JSON de filtro integrado +** . Você pode adicionar suas próprias ferramentas para compactar a saída de ferramentas personalizadas não cobertas pelos padrões.

### Esquema de filtro (Zod)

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

### Exemplo: filtro de rastreamento Python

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

### Carregando filtros personalizados

Coloque o arquivo em um local reconhecido:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Os filtros são carregados automaticamente na inicialização via `loadRtkFilters()` em `open-sse/services/compression/engines/rtk/filterLoader.ts`. O carregador descobre filtros de:

- Catálogo integrado: `open-sse/services/compression/engines/rtk/filters/`
- Diretório de usuário: `~/.omniroute/rtk/filters/`
- Diretório do projeto: `<project>/.rtk/filters/`

Para carregar filtros programaticamente:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validação

Os filtros são validados no esquema Zod durante o carregamento. Um filtro com estrutura incorreta falhará ao carregar e registrará um erro:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Para validar todos os filtros instalados, chame `runRtkFilterTests()` que é exportado de `open-sse/services/compression/engines/rtk/verify.ts`.

### Melhores Práticas

1. **Sempre inclua `tests[]`** — eles provam que seu filtro funciona e evitam regressões
2. **Use `matchOutput` para curtos-circuitos** — se uma única linha contar a história, substitua o bloco inteiro
3. **Prefira `keep` a `strip`** As regras explícitas de "sempre preservar" — são mais seguras do que "sempre remover"
4. **Teste em todos os 3 níveis de intensidade** — `minimal` apenas amplia o orçamento da linha, portanto, um filtro que exclui demais fica igualmente visível ali; `aggressive` ainda deve preservar erros
5. **Use o campo `unless`** — guard curto-circuitos com "não acionar se X estiver presente"

---

## Recuperação de saída bruta e verificação de portão

Quando RTK compacta a saída agressivamente, você pode** recuperar o texto original** para depuração, auditoria ou reprodução.

### Como funciona a recuperação de saída bruta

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

### Habilitando armazenamento de saída bruta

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

**Padrão** : `rawOutput.enabled: false` (economiza armazenamento).

### Custo de armazenamento

| Por solicitação        | Limite de 1 MB | Limite de 10 MB |
| ---------------------- | -------------- | --------------- |
| Saída compactada média | ~ 5 KB         | ~ 5 KB          |
| Saída bruta armazenada | ~ 50-500 KB    | ~ 500 KB-5 MB   |
| Com 1000 requests/day  | 50-500MB/day   | 500MB-5GB/day   |

> **Recomendação** : Habilite apenas a saída bruta para** sessões de depuração** ou** auditoria amostrada** , nem sempre ativado.

### Recuperando o Original

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

O `pointerId` é retornado em `CompressionStats.rtkRawOutputPointers[]` após a compactação. Veja `open-sse/services/compression/engines/rtk/rawOutput.ts:102` para a assinatura da função.

### O portão de verificação

O** Verificação do filtro RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) valida todos os filtros em relação ao seu `tests[]` e garante que o comportamento esteja correto em todos os 3 níveis de intensidade.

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

1. Cada filtro carrega e passa na validação do esquema
2. Cada entrada `tests[]` produz a saída esperada
3. A intensidade `minimal` amplia o orçamento da linha (x1,5), mas ainda se aplica a todos os estágios do filtro
4. A intensidade `aggressive` preserva erros, falhas de teste e rastreamentos de pilha
5. A saída compactada nunca é maior que a entrada original

- Fonte: `open-sse/services/compression/engines/rtk/` (módulos de motor mais `filters/`)

- **Antes de mesclar uma mudança de filtro** — sempre garante que os testes sejam aprovados
- **Depois de atualizar o mecanismo RTK** esquema — pode ter mudado
- **Periodicamente em monitoramento** — protege contra desvios em equipamentos de teste
- **Ao adicionar uma nova família tool/command** — prova que o novo filtro funciona

---

## Veja também

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Visão geral completa do pipeline de compactação
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registro do mecanismo e mecanismos integrados
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Mecanismos personalizados, pacotes de idiomas, pipelines empilhados
- Fonte: `open-sse/services/compression/engines/rtk/` (módulos de motor mais `filters/`)

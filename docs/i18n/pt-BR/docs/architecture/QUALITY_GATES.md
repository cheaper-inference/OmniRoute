# Quality Gates Reference (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Este documento é a referência oficial para todas as verificações de qualidade de CI no OmniRoute.
Ele descreve cada verificação, o que ela valida, em qual job de CI é executada, se usa
uma linha de base incremental ou uma política de aprovação/reprovação e se bloqueia o build ou é apenas consultiva.

Para um breve resumo e a política de lista de permissões, consulte a seção "Verificações de qualidade e linhas de base incrementais"
em `AGENTS.md`. Para a avaliação crítica, a classificação de maturidade e o plano de
replicação independente de ferramentas do mesmo sistema, consulte o
[Manual de verificações de qualidade](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventário de portas e perfis de execução

### Admissão de candidato

Os fluxos de trabalho CI e Quality Gates emitem, cada um, um veredicto estável: `Gate / CI` e `Gate / Quality`. Sua política de admissão versionada enumera todos os trabalhos upstream conforme necessário ou consultivo. Um trabalho obrigatório aplicável deve ser bem-sucedido: resultados ausentes, cancelados, ignorados, pendentes e desconhecidos não podem ser estabelecidos PASS. Uma classificação válida somente para documentos ou somente para catálogo pode tornar uma linha de código inaplicável; um PR sem código deve o trabalho `test-doc-pinned` (condição `pr-without-code`); um rascunho PR não é um candidato aceito. Um rótulo `hotfix` não dispensa evidências.

Ambos os fluxos de trabalho abrangem PRs em ramificações main/release, envios para `main`, envio manual e eventos de grupo de mesclagem. Push, dispatch e merge-group executam a seleção completa. Pushes para `release/**` não os iniciam (2026-10-18): cada alteração já executou a matriz em seu PR e a combinação mesclada é o trabalho de Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Bifurcações e grupos de mesclagem usam executores hospedados para trabalhos que, de outra forma, selecionam executores auto-hospedados; capacidade hospedada suficiente deve ser verificada antes da implementação.

Um PR comum executa a seleção rápida. As pistas `full-code` da política de admissão (artefato de pacote, Electron smoke, Bun SQLite, ecossistema e clientes de protocolo) são executadas apenas em um rascunho de fila Mergify ou em uma execução completa: `gh workflow run ci.yml --ref <branch>`. O conjunto de integração (`test-integration`, dois fragmentos) deixou essas pistas em 28/11/2026 e é executado em todos os códigos prontos PR: embora tenha sido executado apenas no lote omni-queue, um PR que quebrou um teste de integração ficou verde por conta própria e vermelho no lote.

O navegador E2E (`test-e2e`, nove fragmentos, condição `e2e-surface`) os deixou em 29/11/2026 pelo mesmo motivo: #21442 alterou um modal de painel, ignorou E2E em seu próprio CI e falhou em uma especificação no lote omni-queue. Uma execução completa ainda o executa para cada comparação com código que não é apenas de teste. Um PR pronto o executa, e `Gate / CI` o requer, quando o diff toca a superfície E2E ; outro PRs ignore. A superfície é uma saída do classificador, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), lida tanto pelo `if` do trabalho quanto pela condição de admissão. Ele lê o que o PR muda no topo da dica base: os arquivos da mesclagem confirmam a execução, em relação ao seu primeiro pai (`scripts/quality/pr-merge-files.mjs`, passado com `--e2e-surface-from`). As outras flags são lidas `base.sha..head.sha`, e em um PR atrás de sua base que diff também lista, invertido, o que a base mudou desde o ponto de ramificação (#21344, 103 commits atrás: 333 arquivos contra 8). Quando a lista do commit de mesclagem não pode ser lida, `e2eSurface` é `true`. A superfície:

- a interface: o domínio de mudança `ui` (`src/app/(dashboard)/**` e `src/shared/components/**`), o resto do `src/app/**` sem `src/app/api/**` e sem os manipuladores de rota (as páginas fora do painel, os layouts, `globals.css`, as páginas de erro) e o kit vendido `packages/ui-kit/**`, em cada caso sem seus testes e documentos;
- as entradas pelas quais cada página passa: `src/proxy.ts` e `src/server/authz/**` (o pipeline authz decide o acesso a cada página, incluindo o caminho para `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (um aumento de `next`, `react` ou `@playwright/test` altera o aplicativo ou o próprio executor da suíte), `src/i18n/request.ts` e `src/i18n/routeNamespaces.generated.json`, sem seus testes e documentos;
- os próprios arquivos da suíte: `tests/e2e/**` sem os arquivos `*.test.*` (`ecosystem`, `protocol-clients` e `system-failover` pertencem a outros trabalhos; Playwright's `testMatch` é `**/*.spec.ts`, então o que conta são as especificações e os módulos ao lado deles que eles importam), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (o servidor Playwright é iniciado).

Deixado de lado de propósito, esse PR ainda atende às especificações E2E primeiro no lote omni-queue:

- `package.json` sozinho: seus scripts mudam com frequência e não alteram o aplicativo (um aumento de dependência também altera `package-lock.json`, o que conta);
- `public/**`: arquivos estáticos que o servidor serve como estão;
- `src/i18n/messages/**`: uma comparação somente de catálogo não é código, portanto, a construção que a tarefa E2E precisa não é executada e a onda de tradução pertence ao lançamento;
- ganchos e armazenamentos compartilhados fora desses caminhos: nenhum prefixo de caminho os delimita sem um gráfico de importação;
- código de back-end: `src/app/api/**` e todos os manipuladores de rota Next (`route.ts`, `.tsx`, `.js`, `.mjs`) em outros lugares em `src/app/**`, como `src/app/a2a/route.ts` e `src/app/healthz/route.ts`. Um manipulador em `src/app/(dashboard)/**` permanece no domínio `ui`.

PRs que deve os nove fragmentos anteriores `Gate / CI` desde esta condição, além de apresentar PRs na superfície:

- o lançamento PR para `main`, assim que sai do rascunho: seu commit de mesclagem carrega todo o ciclo;
- o PRs de sincronização (`main` no próximo `release/vX.Y.Z`) cuja fusão traz um arquivo de interface ou uma das entradas acima;
- o robô PR de `chore/derived-refresh` quando muda `config/quality/e2e-timings.json`.

Cada recibo JSON identifica o SHA verificado, a execução do fluxo de trabalho e a tentativa. O CLI rejeita uma incompatibilidade checkout/event SHA. Os testes de fluxo de trabalho vinculam a associação à política à lista `needs` do trabalho de veredicto para que uma pista nova ou removida não possa desaparecer silenciosamente. Os recibos cobrem seu próprio fluxo de trabalho, não publicação, implantação ou aspectos internos de um scanner de consultoria existente. A ativação de ambos os nomes de cheques nas regras da filial é uma alteração administrativa separada; adicionar esses empregos não protege uma filial.

### Mesclar fila

> **19/11/2026: a fila de mesclagem do Mergify foi desativada** (decisão do proprietário). `.mergify.yml` não define mais uma fila e recusa os comandos Mergify que mesclam ou reescrevem uma solicitação pull. A versão PRs é mesclada manualmente sob o conjunto de regras do repositório "Exigir portões verdes na versão ativa" (`Gate / CI` + `Gate / Quality`) até que a omni-queue seja executada no modo ao vivo, e através da omni-queue depois disso ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). A manipulação do fluxo de trabalho dos rascunhos do Mergify descrito abaixo ainda está em `ci.yml` e `quality.yml`, mas nenhum rascunho do Mergify é mais aberto.

O rótulo `queue` envia um PR para a fila Mergify (`.mergify.yml`). Mergify abre um rascunho PR em uma ramificação `mergify/merge-queue/`, CI executa a seleção completa lá e o PR original se funde quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` passam.

Após um desenfileiramento, um push nem sempre recoloca o PR. Comente `@mergifyio queue` sobre isso.

### edições e redirecionamentos PR title/body

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` escutam o evento `pull_request` `edited`, que GitHub envia para duas coisas diferentes:

- **Uma mudança básica** (um redirecionamento, como em todo congelamento de lançamento). O evento carrega `changes.base`. A execução usa o grupo de simultaneidade compartilhado, portanto cancela a execução obsoleta na base antiga. Como um `synchronize`, ele testa a mesclagem de teste do GitHub do PR, mas um redirecionamento nem sempre reconstrói essa mesclagem: em um congelamento de liberação, GitHub mantém um com menos de 12 horas e a execução testa a base antiga novamente. `scripts/release/rehome-open-prs.mjs` espera por essas 12 horas e seu `--recheck` lista o PRs cujo CI foi executado pela última vez na base antiga. A regra está em `scripts/release/lib/test-merge.mjs`.
- **Um título ou edição do corpo** (`changes.title` ou `changes.body`, não `changes.base`). Os bots fazem vários por pull request: Mergify escreve o resumo da fila em seus rascunhos, CodeRabbit seu resumo, o aplicativo Blacksmith seu rodapé. Essa execução leva seu próprio grupo de simultaneidade (`-metadata-edit-<run_id>`), portanto, não pode cancelar a execução real no mesmo cabeçote e todos os trabalhos são ignorados, incluindo `Merge integrity`. A corrida termina `skipped`.

Um evento `edited` que não nomeia nenhuma alteração executa tudo.

As duas verificações que leem o texto são executadas novamente em uma edição de título ou corpo, em um pequeno fluxo de trabalho próprio, `pr-metadata-checks.yml` (verifique `PR metadata checks`): `check-ai-attribution.mjs` no título e no corpo, e `check-pr-evidence.mjs` no corpo. Ele ignora rascunhos e solicitações pull fechadas. Nenhuma regra de ramificação ou fila exige isso, e isso não altera o veredicto de `Gate / CI`: uma solicitação pull que está vermelha por causa de seu corpo ainda precisa de um push após a edição.

Um trabalho ignorado é nomeado por sua expressão `name:` não avaliada, portanto, cada trabalho cuja verificação um consumidor lê por nome (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) possui um nome de expressão. O trabalho ignorado de uma execução de edição nunca assume o nome necessário, e a verificação da execução real permanece com o nome mais recente para as regras de ramificação, Mergify e omni-queue. Uma verificação ignorada com o nome obrigatório seria lida como passada para as regras de ramificação e como falha no Mergify, que retirou #18961 fila em um (04/11/2026). omni-queue não permite que uma execução concluída `skipped` substitua as execuções reais nessa cabeça ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). O contrato é fixado por `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` e `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Evidências retidas no redutor de aceitação

`scripts/quality/validate-release-acceptance.mjs` reduz um plano fornecido e seus manifestos; não estabelece que o plano cubra todo o pipeline de lançamento. Seus relatórios definem explicitamente `releaseAcceptance: false`, mesmo quando esse plano é `VERIFIED`. O fluxo de trabalho `release-acceptance.yml` ainda usa acessórios de sombra, e não recibos reais de construção, pacote, inicialização ou promoção.

O CLI exige que `--evidence-root` verifique as evidências retidas. Os arquivos são resolvidos como `<evidence-root>/<artifact_id>/<member>` e com hash como SHA-256. Um registro PASS sem evidência, um arquivo ausente ou alterado, um caminho inseguro ou um link simbólico impedem a verificação. Arquivos ausentes não são equivalentes a logs vazios bem-sucedidos. As verificações SHA/run/attempt existentes permanecem independentes: os bytes correspondentes não podem resgatar um recibo obsoleto. A integridade do arquivo não é prova de autenticidade de execução ou promoção de artefato.

### Inventário de verificação estática

O inventário npm-alias versionado e a associação de varredura estática residem em `config/quality/gate-manifest.json`. Execute `npm run check:gate-manifest` para validar nomes de scripts e comandos exatos em `package.json`; adições, remoções e desvios de comando falham tanto no gancho local quanto nos trabalhos de classificação de mudança em CI. Um alias não é um trabalho de fluxo de trabalho, uma instância de matriz ou um caso de teste: essas contagens não devem ser apresentadas como intercambiáveis.

Use `npm run quality:scan -- --list` ou `npm run quality:scan:fast -- --list` para inspecionar os aliases selecionados sem executá-los. O executor invoca o ponto de entrada npm, portanto seu tempo de execução (incluindo Bun onde configurado) é preservado. O manifesto registra aliases fora desses perfis, conforme invocados separadamente, e os comandos de manutenção são proibidos em perfis de varredura somente leitura.

Esses perfis abrangem apenas a verificação estática. Eles não certificam testes de produtos, cobertura, embalagem, verificações externas ou aceitação total da liberação de um candidato. A admissão do fluxo de trabalho usa `config/quality/admission-policy.json` e `scripts/quality/admission-verdict.mjs` vinculados. Os perfis dos observadores de lançamento permanecem separados; inspecionar seus cheques e recibos aplicáveis de forma independente. Os comandos estáticos completos do observador são declarados em `config/quality/release-green-static-profile.json`, incluindo `audit:deps`, seleção de teste de mutação e verificações de tradução. O carregador valida comandos npm em relação às declarações package.json e CI/Quality modeladas; ele rejeita o desvio em vez de executar tokens de shell como argumentos. A saída SKIP/INCOMPLETE do scanner necessária não pode estabelecer PASS. O perfil registra suas exclusões externas e não substitui cobertura hospedada, matrizes de teste, pacote ou evidência de implantação. O inventário em prosa abaixo é uma referência, não uma prova de que um portão realmente funcionou.

Os scripts residem em `scripts/check/` (portões de política) e `scripts/quality/` (mecanismo de catraca). A fonte da verdade CI é `.github/workflows/ci.yml`.

### Liberar caminho rápido PR (`quality.yml`)

`.github/workflows/quality.yml` complementa CI em main/release PRs, envia para `main`, despacha e mescla grupos. PRs usa verificações rápidas filtradas por caminho. A compilação duplicada permanentemente desativada foi removida; as verificações reais build/package/boot permanecem em CI. O conjunto de unidades e o vitest são executados apenas em CI (`Unit Tests (N/16)` e `Vitest`).

| Trabalho                                         | Escopo                                                                                                                                         | Bloqueio              |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs e docs-all                                                                                                        | Sim                   |
| `Fast Quality Gates`                             | Código PRs; a estática verifica nenhuma execução de trabalho ci.yml, catracas de novo código, catraca TS7, testes de irmãos esquecidos (aviso) | Sim                   |
| `Impacted unit tests (TIA shadow)`               | Código PRs; a unidade testa os impactos da mudança, como evidência para #8084 (fora de `Gate / Quality`)                                       | Não                   |
| `Merge integrity (changelog + generated skills)` | PRs sem rascunho; changelog e sincronização de habilidades geradas                                                                             | Sim, incluindo garfos |

#### Relatório de testes de irmãos esquecidos

`npm run check:forgotten-sibling-tests` é executado como uma etapa consultiva do `Fast Quality Gates` e reutiliza o resolvedor de importação por trás do mapa de impacto de teste. Para cada módulo de produção alterado, ele relata cadeias `changed module/symbol -> static consumer -> candidate sibling test` determinísticas quando o teste candidato está ausente da comparação de solicitação pull. O resumo do Markdown e o resultado JSON são mantidos como o artefato do fluxo de trabalho `forgotten-sibling-tests` para calibração antes de qualquer implementação de bloqueio.

As reexportações de barril e as importações dinâmicas são apenas diagnósticos de resolução; eles nunca criam uma descoberta bloqueadora. As exceções revisadas residem em `config/quality/forgotten-sibling-allowlist.json`. Cada entrada deve nomear o teste do consumidor e do candidato, fornecer uma justificativa específica e vincular um problema GitHub ou solicitação pull. Entradas malformadas falham no fechamento. As exceções não podem suprimir um teste candidato excluído ou uma comparação que adiciona `.skip`/`.todo`; o enfraquecimento de asserções e outros mascaramentos permanecem pertencentes ao portão `check:test-masking` de bloqueio independente.

### Trabalho: `lint`

Executa alterações de código em PRs admitido para `main` ou `release/**`. Os blocos se fundem em caso de falha.

| Roteiro (`npm run ...`)           | Valida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bloqueio                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | A versão Node.js está dentro do intervalo suportado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:cycles`                    | Importações circulares em todos os `src/` + `open-sse/` (baseado em AST, tsconfig `paths` resolvido). Bare sai 1 sempre que existe qualquer ciclo (fechado com falha desde #15281) e lista o SCCs. `check:cycles:ratchet` (o que CI executa) bloqueia quando a contagem excede o teto `metrics.cycles` em `quality-baseline.json` — atualmente 14, `direction: down`, então só pode cair (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim (catraca)                              |
| `check:boundary`                  | Acoplamento `open-sse → src` : importações exclusivas de arquivo para arquivo do mecanismo para o aplicativo (`scripts/quality/measure-boundary.mjs`; a lista de bordas é o backlog de remediação v4 core/module-split ). Relatório consultivo = simples (igual a `quality:boundary`). `check:boundary:ratchet` (o que CI executa, também no loop de catraca `quality.yml` fast-gates) bloqueia quando a contagem excede o teto `metrics.boundaryOpenSseToSrc` em `quality-baseline.json` — semeado no 771 medido, `direction: down`; `--update` apenas diminui; relativo à base em PRs (`--base-ref`, veja abaixo)                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim (catraca)                              |
| `check:route-validation:t06`      | Esquemas Zod presentes em todas as rotas (política de camada 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:any-budget:t11`            | a contagem `@ts-expect-error // any` não excede o orçamento (Catraca Nível 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sim                                        |
| `check:provider-consistency`      | Cada provedor no `providers.ts` tem uma entrada correspondente no `providerRegistry.ts` (e vice-versa, dentro da lista de permissões)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:model-lifecycle`           | As três tabelas de roteamento mantidas manualmente permanecem consistentes com o instantâneo do ciclo de vida verificado (#11503): `FITNESS_TABLE` (`taskFitness.ts`) não pontua nenhum ID retirado que `REGISTRY` possa rotear; todo alvo `BUILT_IN_ALIASES` está presente em `REGISTRY` e ausente do instantâneo de ID retirado; todo id retirado ainda em `REGISTRY` é encaminhado ou listado em `allowedRetiredInCatalog`; e nenhuma origem ou destino `DEFAULT_DEGRADATION_MAP` aparece desativado nesse instantâneo. Isso não prova que um modelo seja atualmente servido por um upstream ativo. — off-line é comparado com `config/quality/model-lifecycle.json`, atualizado manualmente com `npm run quality:refresh-model-lifecycle` (rede; não conectado a CI). `allowedRetiredInCatalog` é uma catraca de queima: adicione uma entrada apenas com um problema de rastreamento.                                                                                                                                                                             | Sim                                        |
| `check:fetch-targets`             | Cada `fetch("/api/...")` no `src/` do lado do cliente é resolvido para um `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim                                        |
| `check:deps`                      | Todas as dependências `npm install` -able em cada `package.json` no repositório estão em `dependency-allowlist.json`; novos pacotes não fixados ou desocupados sinalizados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sim                                        |
| `audit:deps`                      | auditoria npm de todos os cinco arquivos de bloqueio independentes (plugins root, Electron, OpenCode v1/v2 e provedor). Avisos altos e críticos bloqueiam uma solicitação pull que altera um `package.json` ou `package-lock.json` dessas raízes e todas as execuções não PR (o Release-Green noturno abre base-red); outras solicitações pull recebem um aviso. As exceções revisadas e expiradas em `config/quality/dependency-audit-exceptions.json` (compartilhadas com `check:vuln-ratchet`) podem abranger avisos listados e não críticos de um pacote somente para desenvolvimento; consulte "Exceções de aconselhamento de dependência" abaixo. Auditorias ausentes ou com falha são INCOMPLETE e block. Os hashes e relatórios de bloqueio por escopo são retidos.                                                                                                                                                                                                                                                                                           | Sim                                        |
| `check:lockfile`                  | Integridade de cada `package-lock.json` rastreado (pacotes root, Electron e OpenCode ) registro — https, hashes de integridade, endereços que correspondem ao nome do pacote, sem substituições de host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:licenses`                  | Lista de permissões de licença SPDX para dependências de produção                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `check:tracked-artifacts`         | Nenhum artefato de construção/links simbólicos `node_modules` confirmados (também é executado em pré-confirmação husky; pré-push é intencionalmente leve — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `check:ai-attribution`            | Nenhum trailer AI/bot `Co-Authored-By` ou rodapé de geração de IA em commits PR, título ou corpo — Hard Rule #16 (no loop `quality.yml` fast-gates para PR→ `release/**` — lê a carga útil do evento, no-op off PRs — e uma etapa somente PR em `ci.yml` lint para PR→ `main`; também o gancho husky `commit-msg` ; coautores humanos permitidos; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim (quando aplicável)                     |
| `check:vitest-exclusions`         | Cada exclusão Vitest nomeia um problema de rastreamento e aparece em `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:file-size`                 | Os arquivos de origem (`.ts`/`.tsx` em `src/`, `open-sse/`, `electron/`, `bin/`) ficam dentro do `cap` e os arquivos de teste (`*.test.ts(x)`) dentro do `testCap`; arquivos congelados em `file-size-baseline.json` (`frozen` / `testFrozen`) não devem ultrapassar o tamanho registrado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim                                        |
| `check:error-helper`              | Respostas de erro em executors/handlers usam `buildErrorBody()` / `sanitizeErrorMessage()` (regra rígida #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:migration-numbering`       | Nomes de arquivos de migração: a antiga série `001`–`241` está congelada e os novos arquivos são `YYYYMMDDHHMMSS_<description>.sql`. Na base PR ele rejeita uma migração removida, uma migração renomeada sem entrada de compatibilidade e uma migração fora de ordem ou editada cujo esquema final não comuta. Também é executado no gancho de pré-commit husky quando o commit prepara um arquivo em `src/lib/db/migrations/` (apenas nomes, duplicatas e séries congeladas; a comparação com a base permanece em CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:public-creds`              | Nenhuma chave literal OAuth `client_id`/`client_secret` ou Firebase Web fora `publicCreds.ts` (regra rígida #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:db-rules`                  | Nenhum SQL bruto fora dos módulos `src/lib/db/` ; sem importações de barril do `localDb.ts` (regras rígidas #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:known-symbols`             | Executores de provedores, estratégias de roteamento e tradutores registrados em suas tabelas de despacho correspondem aos arquivos no disco — sem símbolos órfãos ou não declarados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:route-guard-membership`    | Cada rota que gera um processo filho é classificada por `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:test-discovery`            | Cada arquivo `*.test.ts` / `*.spec.ts` no repositório é coletado por pelo menos um executor de teste (catraca: a lista órfã no `test-discovery-baseline.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:test-tla-order`            | Nenhum arquivo `node:test` em `tests/unit` registra um teste, atinge um `await` de nível superior e registra mais (#18045; ratchet: `test-tla-order-allowlist.json` só pode encolher)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:agent-skills-sync`         | Os artefatos de habilidades do agente gerados correspondem ao seu catálogo de origem (sem desvio). O modo Release verifica todas as habilidades; um recurso PR (modo `pr` ) verifica apenas as habilidades cujo texto gerado ele edita — consulte [Arquivos gerados e linhas de base derivadas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sim (quando aplicável)                     |
| `check:provider-asset-provenance` | O provedor logos/assets carrega uma entrada de procedência registrada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `lint:json`                       | Os arquivos de configuração JSON analisam e satisfazem as regras do repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `typecheck:core`                  | compilação TypeScript sem erros (apenas avisos consultivos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim                                        |
| `typecheck:noimplicit:core`       | Estrito `noImplicitAny` — voltado para o futuro; muitos call sites pré-existentes ainda precisam de anotações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **Consultivo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` com escopo definido para `src/app/(dashboard)/**` (#7033) — `typecheck:core` a lista de permissões de 27 arquivos com curadoria não inclui nenhum painel TSX, e `next build` também nunca verifica o tipo (`next.config.mjs` define `ignoreBuildErrors: true`), portanto, as regressões de identificadores órfãos (#6625/#6909) eram invisíveis para CI. Comparações com uma linha de base de contagem per-file/per-TS-code congelada (`config/quality/dashboard-typecheck-baseline.json`, mesmo padrão de aplicação obsoleta de `check:known-symbols`) — apenas NEW erros além da contagem de linha de base falham no portão; reduza o `--update` quando um erro pré-existente for corrigido.                                                                                                                                                                                                                                                                                                                                                                  | Sim                                        |
| `check:build-typecheck`           | A verificação do tipo de produção de todo o aplicativo sobre `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), a lista de permissões de 27 arquivos da superfície `typecheck:core` e o portão do painel não cobrem. Diferenças contra `config/quality/build-typecheck-baseline.json`; uma contagem nova ou aumentada por (arquivo, código) falha, uma contagem mais baixa solicita que você aumente. `--update` recusa enquanto a execução contém um par novo ou elevado, a menos que `--force-regressions` seja aprovado, e recusa um arquivo recentemente silenciado, a menos que `--force-nocheck` seja aprovado, portanto, ampliar a linha de base para ficar verde e conceder um silêncio permanente são dois atos deliberados separados. Um `--force` simples é rejeitado. Também verifica o escopo de construção de `@ts-nocheck` em relação a `config/quality/ts-nocheck-baseline.json`, porque um arquivo que o utiliza não relata nenhum diagnóstico e, de outra forma, seria invisível para todos os portões. | Sim                                        |

#### Dois programas de verificação de tipo respondem de maneira diferente

`typecheck:core` e `check:build-typecheck` compilam programas diferentes sob opções diferentes, e o mesmo arquivo pode estar limpo em um e cheio de erros no outro.

`tsconfig.build.json` define `"strict": false`, então `noImplicitAny` está desativado. A configuração principal compila uma lista de permissões de 27 arquivos com opções mais restritas e segue o gráfico de importação de cada entrada, para que os arquivos que nunca aparecem no programa de compilação ainda sejam verificados lá.

A consequência é importante ao julgar se um arquivo é digitado:** zero diagnóstico sob `check:build-typecheck` não significa zero** . A remoção `@ts-nocheck` de 26 arquivos mostrou 23 deles limpos no programa de compilação; dezesseis deles revelaram cerca de 120 erros implícitos no estrito. Verifique ambos antes de chamar um arquivo limpo.

### Trabalho: `quality-gate`

É executado após `lint` (lê o relatório ESLint do trabalho lint), em paralelo com os fragmentos da unidade e `test-coverage`: não espera pela cobertura. Os blocos se fundem em caso de falha.

| Roteiro                      | Valida                                                                                                                                                                        | Bloqueio                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (contagens ESLint warning/error do relatório do trabalho lint, cobertura OpenAPI e i18n UI ; nenhum relatório de cobertura neste trabalho)       | Sim (a montante da catraca) |
| `quality:ratchet`            | Cada métrica em `quality-baseline.json`, exceto `coverage.*`, não regrediu (`--allow-missing --except coverage.`; avisos ESLint linha de base ≤ )                             | Sim                         |
| `check:duplication`          | A duplicação de código (jscpd@4) não excede a linha de base no `quality-baseline.json`                                                                                        | Sim                         |
| `check:complexity`           | A complexidade ciclomática em nível de arquivo não excede o limite (núcleo ESLint `complexity` + `max-lines-per-function`)                                                    | Sim                         |
| `check:cognitive-complexity` | Catraca de complexidade cognitiva (`eslint-plugin-sonarjs`) — passagem ESLint separada; CI executa ambos mesclados como a única etapa `check:complexity-ratchets`             | Sim                         |
| `check:dead-code`            | Catraca de exportações/arquivos não utilizados (knip) não regride em relação à linha de base                                                                                  | Sim                         |
| `check:compression-budget`   | O orçamento de referência de compactação — por mecanismo de economia de token não deve regredir                                                                               | Sim                         |
| `check:type-coverage`        | A catraca digitada por porcentagem (`type-coverage`) não regride; em grande parte inclui `typecheck:noimplicit:core`                                                          | Sim                         |
| `check:codeql-ratchet`       | A contagem de alertas CodeQL abertos não regride (lê via `gh api`; salto gracioso sem token) cadência de atualização — e acionamento manual: consulte "CodeQL catraca" abaixo | Sim                         |
| `check:type-scale-ratchet`   | Escala do tipo de kit: tamanhos abaixo de 12 px e `font-bold` em `src/` só diminuem (`typeScaleSubFloorSizes`, `typeScaleFontBold`); também no gancho de pré-confirmação      | Sim                         |

#### A catraca de cobertura funciona em `test-coverage`

As métricas `coverage.*` de `quality-baseline.json` não são julgadas em `quality-gate`. O trabalho `test-coverage` ("Cobertura") os julga sozinho, logo após a etapa que constrói o relatório mesclado (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantém as métricas cujo nome começa com o prefixo, `--except <prefix>` mantém todas as outras métricas (`scripts/quality/lib/metric-filter.mjs`). Com `--only coverage.` o coletor lê o resumo da cobertura e nada mais: nenhum ESLint walk e nenhum artefato lint, então `test-coverage` não depende de `lint`.
- A execução em `test-coverage` é estrita: não possui `--allow-missing`, portanto, uma métrica `coverage.*` da linha de base que o relatório não carrega falha no trabalho. Um filtro que não seleciona nenhuma métrica de linha de base (um erro de digitação no prefixo) sai de 2 em vez de passar com zero métrica.
- Cada métrica da linha de base é avaliada por exatamente um dos dois trabalhos; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lê a linha de base e `ci.yml` e falha quando as duas fatias se sobrepõem ou deixam uma métrica de fora.

Por que a divisão: `quality-gate` costumava esperar pelo `test-coverage` apenas para ler o resumo da cobertura, o que colocava todo o trabalho no final do caminho crítico CI, e seu `--allow-missing` transformava um relatório de cobertura ausente em uma catraca de cobertura ignorada. As catracas determinísticas agora executam o que quer que aconteça com os fragmentos da unidade ou com o trabalho de cobertura. Uma regressão de cobertura falha no trabalho `test-coverage` (marque "Cobertura") e não mais em "Catraca de qualidade".

#### Cobertura da unidade: mesclada por fragmento

Cada fragmento `test-unit` dobra sua própria cobertura V8 bruta e `test-coverage` dobra os 16 resultados no relatório que decide. Em cada evento (uma solicitação pull, um push, um candidato omni-queue, `merge_group`, um despacho):

- cada fragmento executa o conjunto com cobertura V8 bruta, sela-o (`prepare-v8-coverage.mjs pack`), dobra o artefato selado em um agregado parcial (`prepare-v8-coverage.mjs merge-shard`, com a admissão, a verificação e a dobra `prepare` usa) e carrega-o como `coverage-partial-<attempt>-<shard>`. O parcial carrega o manifesto bruto selado do qual foi dobrado (`pack-manifest.json`, byte por byte). Um fragmento verde não carrega mais nada; um fragmento vermelho ainda carrega seus arquivos brutos como `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` escolhe o produtor de cada shard com `select-v8-coverage.mjs <receipt> 16 partial` (a última tentativa do shard, bem-sucedida, com suas etapas de empacotamento, mesclagem e upload concluídas: a regra que os artefatos brutos seguiram, sob sua própria política de recebimento `v8-shard-partial-provenance-v1`), baixa esses 16 parciais por ID do artefato, dobra-os (`prepare-v8-coverage.mjs combine`) e renderiza o relatório c8 com os limites e a catraca de cobertura acima.

Ele falha ao fechar. `combine` interrompe o trabalho antes de c8 ser executado quando um parcial está faltando, é de outra tentativa, execução ou candidato, foi alterado (seu hash compactado ou bruto), é um artefato bruto sob o nome de um parcial, não é aquele que o recibo escolheu, foi mesclado sob outra raiz de checkout que não as outras, ou declara entradas brutas, bytes ou fontes candidatas diferentes do manifesto selado que ele carrega. `prepare` e `merge-shard` recusam uma parcial sob o nome de um artefato bruto, e cada fragmento esperado deve trazer cobertura instrumentada. A verificação do manifesto selado é declarativa: prova que o parcial e o manifesto que ele carrega concordam, não que o parcial foi dobrado a partir desses arquivos brutos, portanto, um parcial forjado e selado novamente com um manifesto correspondente passa, como um artefato bruto forjado passou antes. `tests/unit/build/v8-shard-partials.test.mjs` e `tests/unit/build/v8-partial-selection.test.mjs` fixam as recusas; `tests/unit/build/ci-coverage-per-shard.test.mjs` fixa o fluxo de trabalho e executa suas etapas de ponta a ponta.

Medido nas execuções reais (46251359087 e 46277472990): uma parcial pesa 25–29 MB onde o artefato bruto do fragmento pesava 2,6–2,8 GB. Um fragmento dura de 40 a 70 segundos a mais: `merge-shard` leva de 55 a 90 segundos e o upload bruto que ele substitui leva de 15 a 26 segundos. O fragmento mais lento medido com a mesclagem interna levou 27,8 minutos, cerca de 7 abaixo do limite `test-unit` de 35 (em cada evento). A etapa de mesclagem tem dois limites, portanto, uma mesclagem suspensa falha na etapa e o fragmento ainda mantém seus arquivos brutos: o comando é executado sob `timeout --kill-after=30s 300` dentro do shell do trabalho, e o `timeout-minutes` de 6 minutos da etapa permanece como backstop do agente executor. O teto do agente sozinho não disparou quando o fragmento 3 do candidato b156 travou (trabalho 142010779551, cancelado no limite de trabalho 30 minutos depois). Seu heap é 2.048 MB por isolado V8: o encadeamento principal e até 4 encadeamentos de verificação ficam dentro dos 16 GB do executor, onde 8.192 MB cada um permitia 40 GB. O tempo volta em `test-coverage`: ele não baixa mais os artefatos brutos (126–259 s; 211 MB de parciais em vez de 21,8 GB), não libera mais o disco do executor primeiro (52–147 s; um executor hospedado tinha 87 GB livres antes da execução da etapa) e não executa mais a dobra bruta, o que fez Merge + report + gate levar 711–764 é; `combine` levou 26–29 s.

**Uma mudança nos números.** A dobra por fragmento concorda com a dobra completa de cada entrada bruta na contagem de execução em cada deslocamento de cada função (87.079 funções comparadas naquela execução, nenhuma com uma contagem diferente), e assim por diante, instruções, linhas e funções, que eram idênticas. Ele não concorda sobre como os intervalos adjacentes são aninhados: a biblioteca de mesclagem une intervalos adjacentes de contagem igual em cada etapa, portanto, o aninhamento depende da ordem em que as amostras se encontram e c8 conta uma ramificação por intervalo. Nessa execução, a dobra por fragmento contou com mais 1.360 ramificações cobertas e mais 1.359 ramificações no total: 84,86% se tornaram 84,93% (+ 0,07 ponto). É uma mudança única no método, não um ruído: reordenar as mesmas entradas da dobra completa moveu sua contagem de ramificações em no máximo 5 em 10.838 em uma amostra de 159 arquivos brutos. A catraca de cobertura não se move por causa disso: `coverage.branches` (linha de base 65.08, direção para cima) só falha em uma queda, e `--require-tighten` é consultivo enquanto `_policy.requireTighten` é `false` (a fase de velocidade). A linha de base é medida novamente pelo lançamento, nunca por esta mudança.

**Como a mudança foi decidida.** Até a mudança, a mesclagem por fragmento era executada na sombra nas solicitações pull, próximo à dobra completa, e `scripts/ci/compare-v8-coverage-shadow.mjs` comparou os dois (artefato `coverage-shadow-compare`, mantido por 14 dias). Seu `acceptable` também exigia que os totais das ramificações permanecessem dentro do ruído de ordem medido (0,05% da referência), que a diferença de aninhamento acima excede por construção, então o critério da mudança é `equivalent`: as mesmas entradas, scripts, funções e mapas de origem, a mesma contagem em cada deslocamento e instruções, linhas e funções idênticas. A dobra completa (`prepare`, que `select-v8-coverage.mjs` ainda serve quando nenhum tipo é nomeado) e a comparação permanecem para uso local: dobre os mesmos artefatos brutos selados nos dois sentidos e compare.

**Limite conhecido.** Um parcial não carrega nenhuma evidência de transformação, portanto `combine` não pode projetar o layout de um fragmento de uma fonte no de outro: ele recusa parciais mesclados sob diferentes raízes de checkout antecipadamente (`partial-checkout-roots-differ`). Os executores hospedados fazem check-out em um caminho, para que os fragmentos nunca sejam diferentes. A variável de repositório que envia os fragmentos de teste de uma solicitação pull para os slots auto-hospedados (desativada desde 28/10/2026) os executa em caminhos diferentes: ativado, o trabalho de cobertura de cada solicitação pull falha com essa recusa até que parciais carreguem essa evidência (`docs/ops/RUNNER_BOX.md`).

Sabe-se que um caso altera as contagens de execução: uma amostra em nível de função (sem detalhes de bloco) que carrega uma contagem. O V8 relata funções sem detalhes de bloco apenas quando elas nunca foram executadas, e nenhuma com contagem apareceu em 171 mil amostras de funções reais; a mesclagem incremental manteria a contagem das duas primeiras amostras, portanto o resultado dependeria de quais amostras se encontrassem primeiro.

### Trabalho: `quality-extended`

Trabalho misto, sem nível de trabalho `continue-on-error`: uma etapa que passa `--ratchet` falha no trabalho em uma regressão medida vs `quality-baseline.json`. Somente `check:circular-deps` e a etapa de instalação do scanner são consultivas (nível de etapa `continue-on-error: true`). Os scanners externos são instalados via `gh release download`; `check:secrets` salta automaticamente (saída 0) quando gitleaks está ausente, enquanto `check:vuln-ratchet`, `check:workflows` e `check:openapi-breaking` falham quando sua medição está faltando.

| Roteiro                  | Valida                                                                                                                                                                                                                                  | Bloqueio                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `check:circular-deps`    | Sem dependências circulares (dpdm)                                                                                                                                                                                                      | **Consultivo**                                        |
| `check:bundle-size`      | O tamanho do pacote não excede o limite; um tamanho incomensurável também falha                                                                                                                                                         | **Bloqueando com --ratchet**                          |
| `check:secrets`          | Varredura secreta (gitleaks) — ignora se o binário estiver ausente                                                                                                                                                                      | **Bloqueando com --ratchet**                          |
| `check:vuln-ratchet`     | Vulnerabilidades de dependência (osv-scanner) não regridem — `--ratchet` falha como INCOMPLETE (saída 2) se não for medida                                                                                                              | **Bloqueando com --ratchet**                          |
| `check:workflows`        | Lint de fluxo de trabalho (actionlint + zizmor); scanners missing/broken, relatórios inválidos ou linha de base da catraca ausente falham como INCOMPLETE. As descobertas válidas seguem a política strict/advisory/ratchet selecionada | Execução necessária; bloqueio de catraca zizmor em CI |
| `check:openapi-breaking` | Contrato API público contra commits de eventos fixados (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); medição necessária falha fechada                                                         | **Bloqueando com --ratchet**                          |

#### Cobertura de varredura secreta e histórico do Git

`check:secrets` verifica a lista de diretórios limitados (`SECRET_SCAN_DIRS`) e, em um diretório temporário, os arquivos rastreados na raiz do repositório. A lista inclui `tests/` e `docs/`. O diretório raiz temporário mantém `node_modules/` e todos os outros diretórios fora do caminho, para que o portão permaneça dentro do orçamento de tempo do trabalho. Um teste de regressão falha quando um desses locais é eliminado da varredura. Valores falsos conhecidos em acessórios de teste e exemplos de documentação são listados individualmente em `.gitleaks.toml`, cada um com seu motivo; um novo valor ainda conta como uma descoberta.

A história completa do Git é** não** digitalizado de acordo com uma programação. A varredura da árvore de trabalho CI cobre todos os locais rastreados acima e a varredura `--staged` pré-commit cobre os arquivos preparados de cada commit, mas nenhum deles reivindica cobertura histórica. Uma caminhada recorrente no histórico `gitleaks git` verificaria novamente cada blob histórico em cada execução, precisaria de sua própria linha de base para acessórios de teste cujos caminhos mudaram desde que foram confirmados e cresceria sem limites à medida que o histórico cresce; esse custo contínuo não foi aceito para este portão. Se houver suspeita de vazamento no histórico, execute `gitleaks git` localmente no intervalo afetado e gire a credencial.

### Trabalho: `docs-sync-strict`

É executado para documentos ou alterações de código admitidos PRs para `main` ou `release/**`. Os blocos se fundem em caso de falha. A tarefa `docs-gates` no `quality.yml` também executa `check:docs-all` para essas alterações.

| Roteiro                        | Valida                                                                                                                                                                              | Bloqueio                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-gate que executa os 6 sub-gates abaixo sequencialmente                                                                                                                         | Sim                        |
| ↳ `check:docs-sync`            | Consistência de versão CHANGELOG e OpenAPI, espelhos `llm.txt` estritos quando o PR edita a raiz e verificações de espelho completo no modo de liberação                            | Sim                        |
| ↳ `check:docs-counts`          | Contagens em prosa (contagem de provedores, contagem de migrações, etc.). Dois modos: `pr` no recurso PRs, `release` em outro lugar — veja "Valores derivados" abaixo               | Sim                        |
| ↳ `check:env-doc-sync`         | Cada env var em `.env.example` é documentado em uma tabela de documentos e vice-versa                                                                                               | Sim                        |
| ↳ `check:deprecated-versions`  | Sinaliza versões explicitamente atribuídas ao OmniRoute (3.6.x e anteriores). Ignora datas.                                                                                         | Somente com `--strict`     |
| ↳ `check:doc-links`            | Links de remarcação interna em documentos são resolvidos para arquivos reais (formato `[text]`/`(path)` )                                                                           | Sim                        |
| ↳ `check:fabricated-docs`      | Rotas, env vars, comandos CLI, nomes de ganchos e caminhos de arquivos citados nos documentos existem na base de código. Portão rígido via `--strict`; falha suave sem sinalizador. | Sim (via `--strict` em CI) |
| `check:cli-i18n`               | As chaves CLI `t()` existem em `bin/cli/locales/en.json` (ambos os modos); Paridade pt-BR / zh-CN / zh-TW com `en.json` apenas no modo de liberação                                 | Sim                        |
| `check:openapi-coverage`       | A especificação OpenAPI cobre pelo menos um piso reduzido de rotas reais                                                                                                            | Sim                        |
| `check:openapi-security-tiers` | As anotações da camada de segurança no `openapi.yaml` são consistentes com as classificações `routeGuard.ts`                                                                        | **Bloqueio (uma direção)** |
| `check:openapi-routes`         | Cada caminho em `openapi.yaml` resulta em um `route.ts` real (anti-alucinação)                                                                                                      | Sim                        |
| `check:docs-symbols`           | Cada referência `/api/...` em `docs/**/*.md` resulta em um `route.ts` (anti-alucinação) real                                                                                        | Sim                        |
| `i18n translation drift`       | espelhos `docs/i18n/**` vs `.i18n-state.json` aviso — no PRs (espelhos são atualizados pela onda de tradução), rigoroso em push e noturno                                           | **Consultivo** em PRs      |

#### Os espelhos de tradução são arquivos derivados (modo PR vs modo de liberação)

A onda de tradução (`docs/i18n-*` / `chore/i18n-*`, incluindo o `i18n-mirror-refresh.yml` agendado) e a atualização de lançamento reescrevem os espelhos traduzidos e `.i18n-state.json`. O recurso PRs que altera a raiz `llm.txt` também confirma suas cópias mecânicas. As portas espelhadas resolvem seu modo por meio de `scripts/check/lib/gateMode.mjs` nesta ordem, `--mode=pr|release`, `OMNIROUTE_GATE_MODE` e, em seguida, o evento Actions. As execuções locais são padronizadas como `release`.

- `check:docs-sync` executa todas as verificações no modo de liberação. O modo PR verifica versões package.json/OpenAPI, cabeçalhos raiz CHANGELOG e documentos substituídos. Um branch principal declarado como redator de tradução em `config/quality/derived-paths/*.json` executa ambas as verificações de espelho estritamente. Um PR que edita `llm.txt` ou suas cópias executa a verificação estrita `llm.txt`, e um PR que edita espelhos CHANGELOG traduzidos executa a verificação estrita CHANGELOG. Ambos os trabalhos de documentos usam o primeiro pai do commit de mesclagem Actions PR como base diff. Quando um PR altera a raiz `llm.txt`, execute `node scripts/i18n/sync-llm-mirrors.mjs` e confirme sua saída com a alteração da raiz. Para outros PRs a verificação de consistência tolera o desvio `llm.txt` herdado quando cada espelho existe, mantém seu separador `---` e carrega o corpo raiz ou o corpo compartilhado pela maioria dos espelhos.
- `check:pr-derived-paths` permite essas cópias mecânicas juntamente com uma alteração raiz `llm.txt` quando as cópias confirmadas correspondem à saída da copiadora das versões base, incluindo seus cabeçalhos de localidade. Outras traduções seguem as regras existentes sobre famílias derivadas.
- O gancho de pré-confirmação executa `check-docs-sync.mjs --mode=pr` porque uma execução local simples é padronizada para o modo de liberação, onde um espelho obsoleto herdado da base bloquearia cada confirmação subsequente até que a onda de tradução fosse executada. A mesma regra se aplica a qualquer portão com reconhecimento de modo executado por um gancho Husky, com o gancho passando por `--mode=pr` e execuções de modo de liberação fornecendo o veredicto estrito.
- Testes de unidade de conteúdo espelhado (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) O modo de liberação — afirma cada localidade. O modo PR afirma apenas os espelhos que são atuais com a fonte em inglês de acordo com `.i18n-state.json` (hash de arquivo inteiro ou o hash da seção gravada da seção dos pinos de teste) e ignora os obsoletos com um motivo. As verificações de proveniência `target_hash` são executadas para cada localidade em ambos os modos. A frescura é por `##` mais uma seção de espaço, a unidade `run-translation.mjs` hashes; uma seção longa (o inventário de portas deste arquivo é cerca de metade dele) significa que qualquer edição nele deixa esses espelhos obsoletos e suas afirmações no modo PR pulam até a próxima onda. Uma âncora que a fonte em inglês não contém mais recorre à comparação do arquivo inteiro.
- `i18n translation drift` — consultivo sobre PRs, rigoroso no push, noturno e no lançamento cortado, portanto, um espelho obsoleto não pode ser enviado em um lançamento.

`scripts/i18n/sync-llm-mirrors.mjs` (também exportado como `syncLlmMirrors()`, com `--dry-run`) reescreve os espelhos `llm.txt` no PR que altera sua origem. A atualização da versão, a onda de tradução e o `i18n-mirror-refresh.yml` agendado também o executam. A atualização agendada detecta desvios herdados com uma simulação e sincroniza cópias antes de `check:docs-all`.

Os doze README SVGs sob `docs/diagrams/` são gerados (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenera todos eles). Cada um tem um teste de unidade de comparação de bytes (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) que falha quando o arquivo confirmado está obsoleto no modo de liberação; em um PR, `check:generated-artifacts` julga um SVG as edições PR e o desvio da base é deixado para a atualização da versão (consulte [Arquivos gerados e linhas de base derivadas](#generated-files-and-derived-baselines-written-at-release) ) — e `check:docs-counts` lê números canônicos de seus nós `<text>` — e é por isso que a etapa de estrutura de tópicos mantém cada string delineada no arquivo como invisível `<text>`. A verificação de números canônicos SVG lê os arquivos listados em `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, mais `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`; as declarações free-forever, entrada de catálogo, pool recorrente e fatores de pontuação também são `promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. As contagens que esses geradores extraem (total do provedor, ferramentas MCP, estratégias de roteamento, provedores gratuitos para sempre, …) vêm do instantâneo de fatos `docs/reference/derived-facts.json` até `scripts/docs/readmeFacts.mjs`, não de literais, portanto, a regeneração de um diagrama em qualquer ramificação reproduz o arquivo confirmado. `free-tier-budget.svg` extrai suas linhas do mesmo instantâneo (`code.freeTierBudget`, o resumo do catálogo que os registros da investigação de fatos), portanto, uma alteração em `FREE_MODEL_BUDGETS` chega ao cartão na próxima atualização, em vez de tornar CI vermelho.

### Valores derivados: os modos de porta `pr` e `release`

Um recurso PR nunca grava um valor que depende do estado de sua base: provedor, migração, contagens de ferramentas e estratégias MCP, os números README SVG, o instantâneo dos fatos. Uma etapa recalcula todos eles, `npm run release:refresh-derived`, executado pelo lançamento e pela atualização derivada noturna PR. Então** entre os lançamentos, a base está por trás do código ativo por design** , e uma porta ou teste que comparasse a árvore com o código ativo ficaria vermelho em cada PR depois que um irmão adicionasse um provedor. As portas que julgam os valores derivados, portanto, são executadas em um dos dois modos, resolvidos por `scripts/check/lib/gateMode.mjs` (vitória na primeira partida):

1. `--mode=pr|release` na linha de comando;
2. a variável de ambiente `OMNIROUTE_GATE_MODE` (`pr` ou `release`);
3. automático, a partir do evento GitHub Actions: um `pull_request` cuja cabeça não é `release/v*`, um `merge_group` ou um push para `omni-queue/**` → `pr`; todo o resto (push, agendamento, expedição, lançamento PR `release/v* → main`, qualquer execução local) → `release`.

O que `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) falha em cada modo:

| Modo      | Falha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Precisa dos fatos ao vivo |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `release` | Cada verificação, igualdade estrita em relação aos fatos coletados da árvore (o comportamento que o portão sempre teve): uma contagem obsoleta, versão, piso de cobertura ou número SVG é um desvio STRICT                                                                                                                                                                                                                                                                                 | Sim                       |
| `pr`      | Somente o que a mudança fez foi diferente da base PR com os mesmos extratores de declarações: (1) um valor gerenciado que não existia na base para aquela verificação e arquivo ("PR editou um número gerenciado — restaurou a linha para o texto base"); (2) uma reivindicação obrigatória da base carregada e da cabeça perdida. Invariantes de conteúdo que não precisam de fatos são executados como no modo de liberação; verificações somente de lançamento são listadas e ignoradas | Não                       |

Os arquivos de instruções do agente carregam** não** contagem derivada: `AGENTS.md`, `llm.txt` (e suas cópias `docs/i18n/*/llm.txt` ), o bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` e cada `skills/*/SKILL.md` apontam para a fonte (por exemplo `ROUTING_STRATEGY_VALUES` em `src/shared/constants/routingStrategies.ts`) e para `npm run facts` em vez disso. A invariante "Sem contagens derivadas (arquivo de instrução do agente...)" falha em uma contagem (provedores, migrações, ferramentas e escopos MCP, estratégias de roteamento, fatores de pontuação, pacotes de modo) em ambos os modos, portanto, a atualização da versão nunca precisa reescrever um arquivo de instruções.

No modo `pr` as ramificações do escritor podem editar valores gerenciados: `chore/derived-*` (a atualização noturna PR), `release/v*` e as ondas de tradução `docs/i18n-*` e `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Os lotes de fila (`merge_group`, Mergify drafts, `omni-queue/**`) não são julgados novamente: eles somam PRs o portão já julgado um por um.

Códigos de saída: `0` clean · `1` STRICT drift (ou soft drift com `--strict`) ou uma violação de valor gerenciado · infraestrutura `2` — os fatos do código não puderam ser coletados (a análise tsx falhou ou expirou; o tempo limite é `OMNIROUTE_FACTS_TIMEOUT_MS`, padrão 600000 ms) ou, em CI, a base PR diff não pôde ser resolvida. Uma saída 2 nunca é uma divergência de documentação: execute novamente o trabalho ou conserte o ambiente.

Onde cada modo é executado:

| Onde                                                                                                                       | Modo                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recurso PR — `ci.yml` job `docs-sync-strict`, `quality.yml` etapa "Precisão dos documentos"                                | `pr` (automático); o trabalho passa a base como `BASE_SHA` e faz check-out com `fetch-depth: 2`                                                                                                               |
| `merge_group`, `omni-queue/**` candidatos, a lista completa de portas do trem de mesclagem                                 | `pr`                                                                                                                                                                                                          |
| Liberar PR (`release/v* → main`), pushes, execuções programadas e manuais                                                  | `release`                                                                                                                                                                                                     |
| Liberação-Verde (`scripts/quality/validate-release-green.mjs`)                                                             | itens HARD são executados com `OMNIROUTE_GATE_MODE=pr` ("a base quebrou?"); o item DRIFT `derived-refresh` executa `npm run release:refresh-derived -- --check` (visão estrita, nunca abre uma base vermelha) |
| Liberação (fases `/generate-release` 0a e 1; a conexão de habilidades é uma alteração separada aprovada pelo proprietário) | `npm run release:refresh-derived` grava os arquivos derivados; as próprias verificações do release PR são executadas no modo `release`                                                                        |
| `nightly-derived-refresh.yml` (diariamente, `release/vX.Y.Z` mais alto, ignorado no release-freeze)                        | `npm run release:refresh-derived -- --profile=nightly`; em um diff ele mantém ONE PR aberto em `chore/derived-refresh`; nunca se funde                                                                        |

Os comandos por trás disso:

- `npm run facts` imprime cada número derivado como JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` imprime um valor, `--snapshot` lê o instantâneo confirmado em vez da árvore ativa. Saída 2 quando os fatos não puderem ser coletados.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recomputa os arquivos derivados em uma passagem, nesta ordem (IDs de etapa para `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (o instantâneo), `docker-pulls`, `numbers` (o plano de reescrita do portão de contagem aplicado aos documentos e depois transportado para seus espelhos `docs/i18n/` ), `readme-diagrams`, `skills` (gerado `SKILL.md`), `e2e-timings` (ignorado até que a árvore envie `syncE2eTimings`), `ui-keys` (remove as chaves `en.json` descartadas e, com `--rewritten-since=<ref>` — padrão `origin/main` — reenfileira os valores em inglês reescritos desde a última versão; os valores são traduzidos na mesma execução pelo back-end configurado no ambiente ou em `.env` (`OMNIROUTE_TRANSLATION_*`, apenas essas chaves são lidas) ou pelo mecanismo Google. Sem um back-end, ele nunca grava marcadores `__MISSING__` : o perfil de lançamento falha, o nightly ignora as chaves e `--allow-untranslated` as grava de propósito), `llm-mirrors` e `verify-generated` (após uma gravação, `check:generated-artifacts` e `check:agent-skills-sync` no modo de liberação devem passar; ignorados em `--check` e quando `--only` o deixam de fora; uma falha é a saída 2). A etapa `changelog` é opcional (`--with-changelog`, somente perfil de lançamento). `--profile=nightly` nunca toca em uma reivindicação de versão. Com `-- --check` ele não grava nada e sai de 1 quando algum arquivo for alterado ou um valor gerenciado precisar de uma edição manual (listando ambos); saída 2 em caso de falha de infraestrutura. `--json` imprime o resultado como JSON. A etapa `docker-pulls` soma as contagens pull de `diegosouzapw/omniroute` e `cheaperinference/omniroute` no Docker Hub e grava o crachá formatado em `docs/badges/docker-pulls.json`. A etapa é ignorada em `--check` e a atualização continua com qualquer arquivo de crachá existente intacto se uma solicitação Docker Hub falhar.
- `docs/reference/derived-facts.json` é o instantâneo dos fatos que a última atualização usou. Somente a atualização escreve. Os geradores README SVG o leem e os testes de unidade em tempo de PR comparam os documentos confirmados e os arquivos gerados com ele — nunca com o código ativo. A única comparação ao vivo da suíte é "a atualização da versão fecha o ciclo" em `tests/unit/check-docs-counts-sync.test.ts`: com os fatos ao vivo, o plano de reescrita da atualização aplicado na memória não deixa desvio STRICT que não relata, e o replanejamento não muda nada.

Para reproduzir localmente (uma execução local é padronizada como `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Sem uma base resolvível (sem `BASE_SHA`/`BASE_REF`, sem `origin/release/v<version>` local ) uma execução local `pr` imprime um aviso e ignora o diff em vez de falhar.

### Trabalho: `i18n-ui-coverage`

| Roteiro                           | Valida                                                                                                                                                                                                          | Bloqueio                        |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check-ui-keys-coverage` (inline) | A cobertura da chave UI i18n é ≥ 65%                                                                                                                                                                            | Sim (ambos os modos)            |
| `check:ui-icu`                    | Cada mensagem de cada catálogo UI é compilada com `IntlMessageFormat`                                                                                                                                           | Sim (ambos os modos)            |
| `check-ui-value-drift` (inline)   | Um inglês reescrito** valor** não deixa nenhuma tradução obsoleta para trás                                                                                                                                     | Sim (somente modo de liberação) |
| `check-new-key-coverage` (inline) | UM** novo** A chave inglesa é traduzida em cada localidade — um marcador `__MISSING__:` é rejeitado                                                                                                             | Sim (somente modo de liberação) |
| `check-key-completeness` (inline) | Todo catálogo UI (e, com `--catalog=cli`, todo catálogo CLI ) carrega exatamente o conjunto de chaves de seu `en.json`; no modo `pr`, cada catálogo que o PR alterou em relação a si mesmo na base de mesclagem | Sim (ambos os modos)            |
| `check-translation-ratio`         | A proporção de tradução real por localidade (idêntica ao inglês/espaço reservado/folhas ausentes fora da lista de permissões) não deve exceder `config/quality/i18n-translation-baseline.json` + slack          | Sim (somente modo de liberação) |

Precisa `fetch-depth: 0` — a porta de desvio de valor compara `en.json` com a base de mesclagem.

**Dois modos (desde 13/11/2026).** Um recurso PR adiciona ou reescreve chaves em `en.json` (e `bin/cli/locales/en.json`) e não afeta nenhum outro código de idioma; `check:pr-derived-paths` (trabalho `pr-test-policy`, família `config/quality/derived-paths/translation.json`) falha em um recurso PR que faz isso. As outras localidades são concluídas uma vez por versão por `release:refresh-derived`, que chama `syncUiKeys()` em `scripts/i18n/sync-ui-keys.mjs` (adicionar chaves ausentes, remover as que foram descartadas, marcar traduções de inglês reescrito com `rewrittenSinceRef`, traduzir) ou por uma onda de tradução. As portas lêem o modo de `scripts/check/lib/gateMode.mjs`: no modo `pr` (recurso PRs, `merge_group`, `omni-queue/**`) as portas do modo de liberação acima imprimem `SKIP reason=pr-mode` e saem 0; no modo `release` (o lançamento PR, push para `main`, `workflow_dispatch`, execuções locais) eles são rigorosos como antes, e no lançamento PR os que reconhecem diferenças obtêm `BASE_REF=origin/main`, então eles julgam cada chave que o ciclo adicionou ou reescreveu. Visualize o veredicto do recurso PR localmente com `--mode=pr`.

Um PR que ainda altera os catálogos de localidade no modo `pr` (uma onda de tradução, a atualização da versão, uma correção somente de tradução) não é ignorado: `check-key-completeness` julga cada catálogo alterado em relação ao mesmo catálogo na base de mesclagem (`scripts/i18n/lib/touched-catalogs.mjs`) e falha em uma chave que o catálogo perdeu, uma chave `en.json` falta, uma tradução real transformada em um marcador `__MISSING__:` ou no texto em inglês, ou um valor que não interpola mais o placeholders/tags de uma string em inglês que o PR não tocou. Um catálogo novo no PR deve conter todo o conjunto de chaves `en.json`. Isso abrange, para os catálogos que um PR toca, o que a proporção e as portas de paridade CLI veriam.

Os testes de unidade de paridade de localidade (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) seguem os mesmos modos através de `tests/_helpers/localeParityMode.ts`: no modo `pr` eles ignoram as asserções de paridade de chave e deixam para o lançamento atualizar a paridade do espaço reservado das chaves cujo inglês mudou desde a base de mesclagem (cada chave quando o checkout superficial do trabalho de teste de unidade não consegue lê-la). Esse ajudante é o** apenas** salto condicional de modo sancionado: `check:test-masking` conta `.skip(` e `{ skip: true }`, mas não o `{ skip: "<reason>" }` calculado que ele retorna, então `tests/unit/locale-parity-mode.test.ts` fixa a lista de testes permitidos para usá-lo — adicionar um é uma edição revisada dessa lista.

#### `check-ui-value-drift` — portão de tradução obsoleto

Captura aquela regressão que as outras portas estruturalmente não podem ver: um valor em inglês é reescrito e as traduções derivadas do inglês _anterior_ ficam para trás, para que usuários que não falam inglês continuem lendo cópias com palavras confiáveis, agora erradas.

Isso foi enviado de verdade. `oauthModal.googleOAuthWarning` foi reescrito quando o auxiliar de login Antigravity chegou (#5203);** 39 de 43 localidades** manteve o texto informando aos operadores para "copiar o URL completo e colá-lo abaixo" — um fluxo que não pode ser concluído para esse provedor. Passou despercebido até #8463 porque:

- `sync-ui-keys` preenche apenas chaves que são** ausente** , nunca aqueles que são** obsoleto** ;
- `check-ui-keys-coverage` conta a _presença_ da chave, portanto, uma tradução obsoleta é considerada coberta;
- `check-translation-drift` rastreia a documentação `docs/i18n/<locale>/**.md` espelha — nunca lê `src/i18n/messages/*.json`. Ele é executado no trabalho `docs-sync-strict`: consultivo em PRs, estrito em push e noturno; a onda de tradução atualiza os espelhos, não o recurso PR.

**Com reconhecimento de diferença, não com base na linha de base.** Ele compara `en.json` na base de mesclagem com a árvore de trabalho; para cada chave cujo valor em inglês foi alterado, qualquer localidade que ainda contenha uma tradução intacta será obsoleta. Isto deliberadamente** congela dívidas pré-existentes** — a diff não pode revelar de qual inglês antigo veio uma tradução de longa data, então o portão julga apenas o que a mudança atual toca. A alternativa (uma linha de base de hash por chave) custaria um arquivo gerado ~ 600 KB, 3 × a maior linha de base existente, agitando a cada i18n PR.

Duas maneiras de satisfazê-lo:

1. atualizar as traduções afetadas ou
2. configure-os para `__MISSING__:<new english>` — o tempo de execução e então exibe o inglês corrigido (`src/i18n/request.ts::deepMergeFallback`, #7258) e as filas de chaves para tradução.

Se a string for** significado** mudou, prefiro** renomeando a chave** : uma nova chave não pode herdar uma tradução obsoleta. Esse é o padrão usado #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Sai de 0 com `SKIP reason=base-unresolved` quando o catálogo base não pode ser lido (clone superficial sem a referência base), espelhando `check-openapi-breaking`. Apenas modo de liberação: um recurso PR reescreve o inglês e para por aí; a atualização da versão marca as traduções deixadas para trás (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, mesmo `findStaleTranslations`).

### Trabalho: `i18n`

Matriz de validação i18n completa (um trabalho por localidade). Todo o trabalho é consultivo.

| Roteiro                         | Valida                                | Bloqueio                                                      |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Completude da tradução por localidade | **Consultivo** (`continue-on-error: true` em todo o trabalho) |

### Trabalho: `pr-test-policy`

É executado apenas em solicitações pull.

| Roteiro                | Valida                                                                                                                                 | Bloqueio |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | PRs que alteram o código de produção em `src/`, `open-sse/`, `electron/` ou `bin/` devem incluir ou atualizar testes (regra rígida #8) | Sim      |
| `check:test-masking`   | Os arquivos de teste alterados não reduzem a contagem de declarações líquidas nem adicionam tautologias `assert.ok(true)`              | Sim      |
| `check:pr-evidence`    | PR body cita evidências test/VPS para a mudança (mecaniza Hard Rule #18 grep PR prose — frágil, veja Backlog)                          | Sim      |

### Trabalho: `test-vitest`

Corre depois de `build`. Os blocos se fundem em caso de falha.

| Suíte            | Valida                                         | Bloqueio                                                                                                                 |
| ---------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | servidor MCP, autoCombo, cache — vitest runner | Sim                                                                                                                      |
| `test:vitest:ui` | Componente UI testa — vitest runner            | **Bloqueio** falhas pré-existentes — são explicitamente excluídas em `vitest.config.ts`; novas falhas falham no trabalho |

### Trabalho: `test-doc-pinned`

É executado em uma solicitação pull sem código que altera documentos ou catálogos de mensagens (`code != 'true'` e `docs == 'true'` ou `i18n == 'true'`). Os blocos são mesclados em caso de falha (condição de admissão `pr-without-code`, que reflete o `if` do trabalho).

Tal PR ignora os trabalhos de unidade, Vitest e integração, mas alguns testes leem um documento ou catálogo como um arquivo (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Até 28/11/2026, eles eram executados apenas no lote omni-queue, onde um docs PR que quebrava um tornava todo o lote vermelho.

| Roteiro                                       | Faz                                                                                                                                       |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lista os arquivos de teste rastreados que nomeiam um documento ou catálogo alterado ou um diretório que o contém                          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Executa essa lista com os comandos `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, lidos em `package.json` |

Os arquivos alterados são lidos a partir do commit de mesclagem da solicitação pull, primeiro pai em relação à mesclagem (`git diff --name-only --no-renames HEAD^1 HEAD`): o que o PR altera no topo da ponta base, com ambos os caminhos de uma renomeação. A tarefa não nomeia nenhum evento SHA e não busca nada, e falhará se o checkout não for uma mesclagem de dois pais.

Um teste nomeia um arquivo por um caminho literal, por uma importação (relativa ou por meio dos aliases `@/` e `@omniroute/open-sse/` ) ou por um modelo com interpolação, cujo diretório estático conta ( nomes `docs/i18n/${locale}/...` `docs/i18n`). Um nível de auxiliares é seguido: um módulo que não é de teste em `tests/` ou `scripts/` que nomeia o arquivo alterado fixa cada teste que o importa ou nomeia seu caminho. A seleção erra ao executar um teste. Um arquivo que nenhum conjunto deste trabalho coleta (uma especificação e2e, um teste de um subpacote) é listado no resumo do trabalho e não é executado.

Uma seleção vazia encerra o trabalho antes de qualquer instalação. Com o código no diff, o trabalho é ignorado: os trabalhos de unidade, Vitest e integração executam todos os testes.

O que a seleção ainda não consegue ver, e por isso ainda roda apenas no lote:

- um documento alcançado através de dois ou mais módulos auxiliares (um auxiliar de um auxiliar);
- um documento lido por um script que o teste gera sem nomear o caminho do script como literal ou por um módulo em `src/` ou `open-sse/` que o teste importa.

### Fluxos de trabalho noturnos (agendados, consultivos)

Eles são executados em uma programação cron (e `workflow_dispatch`), nunca em PRs. Todos são consultivos.

| Fluxo de trabalho      | Valida                                                                                                                                                                       | Bloqueio       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | testes de propriedade de verificação rápida com uma contagem aleatória de sementes + alta                                                                                    | **Consultivo** |
| `nightly-resilience`   | porta de crescimento de heap, injeção de falha de caos, k6 load/soak                                                                                                         | **Consultivo** |
| `nightly-llm-security` | proteção de injeção promptfoo (modo de bloqueio) + garak probes (ignorado sem segredo do provedor)                                                                           | **Consultivo** |
| `nightly-schemathesis` | Fuzzing de contrato OpenAPI (esquematese) contra um OmniRoute ativo usando violações de especificações de superfícies `docs/openapi.yaml` — / 500s não tratados (Fase 8 B.4) | **Consultivo** |
| `nightly-mutation`     | A pontuação do teste de mutação Stryker na via rápida da unidade — mutantes sobreviventes superam afirmações fracas                                                          | **Consultivo** |
| `nightly-compat`       | Matriz de compatibilidade do mecanismo de nó entre os intervalos `engines.node` suportados                                                                                   | **Consultivo** |

Release-Green (`nightly-release-green.yml`) também executa `check:fresh-install-natives` em suas varreduras programadas, nunca em um push. Ele resolve nossas dependências declaradas da mesma forma que `npm install -g omniroute`, sem nosso lockfile ou `overrides` e não baixa nenhum pacote. Um pacote nativo que resolve várias versões é HARD. Um pacote nativo mais recente que `package-lock.json` é listado apenas. Quando o npm não é resolvido, o item é relatado como DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` mantém `ci.yml`, `preview-artifact.yml`, Release-Green e `preflight-build.sh` no pacote fornecido pelo `npm-publish.yml` : os mesmos scripts que alteram seu conteúdo, na mesma ordem e as mesmas opções de inicialização. `check:pack-boot` gera os comandos CLI para seu próprio pacote e depois restaura os arquivos confirmados.

As linhas de base de desempenho (heap, TTFB, tempo de construção) são registradas, não bloqueadas: consulte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fase de velocidade (30/08/2026 → v4.0 LTS): cada linha de base foi afrouxada em 20%

Decisão do proprietário (30/08/2026): até a modularização v4.0, a velocidade de envio é mais importante do que manter a linha de dívida. Todo** numérico** a linha de base da catraca foi afrouxada em 20% em uma passagem auditável e a fase é declarada em `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| O que mudou                                                                                                                                                                                                                 | Onde                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — contagens quanto menor é melhor × 1,2, porcentagens quanto maior é melhor ÷ 1,2 (piso de cobertura 60 mantido, `eslintErrors` permanece 0, `eslintWarnings` 0 → 20% da contagem de supressão congelada) | `quality-baseline.json` (lista de notas `_relax_velocity_2026_08_30` todos antes → depois)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, cada limite de linha `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                                  | `file-size-baseline.json`                                                                              |
| contagens por arquivo / por código TS × 1.2                                                                                                                                                                                 | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` torna-se consultivo enquanto `_policy.requireTighten === false`                                                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| pausas noturnas `bank-ratchet-shrinks` (isso iria diminuir a redução medida e desfazer o headroom)                                                                                                                          | `.github/workflows/nightly-release-green.yml`                                                          |

Listas de permissões (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,…) são** não** orçamentos e não foram tocados. portas de política Pass/fail (segredos, regras SQL, contrato docs/env, paridade i18n, testes unitários) permanecem inalteradas — um teste vermelho ainda é um teste vermelho.

**Ferramentas**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — o relaxamento único (`scripts/quality/relax-baselines.mjs`); recusa-se a correr duas vezes com a mesma nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mede cada porta numérica da mesma forma que CI e imprime o espaço restante por porta (`scripts/quality/baseline-headroom.mjs`). O trabalho `baseline-headroom` noturno publica a tabela no resumo de execução do fluxo de trabalho e carrega seu relatório JSON/Markdown como `baseline-headroom-<run_id>`, retido por 90 dias. As linhas de advertência e críticas identificam os portões dentro de 10% de seu limite ou já acima dele. Rever estes relatórios como um aviso prévio de orçamentos que estão a ser consumidos; inspecione as notas `_rebaseline_*` do portão infrator. O trabalho não cria mais nem atualiza um problema permanente; #12149 preserva o histórico de relatórios anteriores.

**Modo de novo código (Clean-as-You-Code) — desde 30/08/2026, apenas atalho PR**

Em eventos `pull_request` `quality.yml` passa `--base-ref <PR base SHA>` para `check:file-size`, `check:complexity-ratchets` e `check:dead-code`. Para `check:complexity-ratchets` e `check:dead-code` a porta compara HEAD com a base de mesclagem** restrito aos arquivos que o PR tocou** (`scripts/check/newCodeMode.mjs`: a base de mesclagem é materializada em um `git worktree` descartável, ESLint/knip executado lá e em HEAD, as contagens por arquivo são diferenciadas):

- **bloqueando** — o PR adicionou violações cyclomatic/cognitive ou exportações inativas em arquivos que ele alterou (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` no log);
- **consultivo** — o total global versus a linha de base congelada. A deriva herdada nunca causa um PR inocente; o desvio é congelado novamente na reconciliação de lançamento e observado pelo trabalho de headroom.

`check:file-size` usa a referência base em seus próprios termos (`scripts/check/check-file-size.mjs`, #8522): ele verifica todos os arquivos de origem e de teste na árvore, lê a contagem de linhas de cada um na base PR com `git show` e falha em um arquivo somente quando ele ultrapassa o maior limite de sua linha de base (`frozen` / `testFrozen` ou `cap` / `testCap` para um arquivo fora da linha de base) e seu tamanho base. Um arquivo que já foi colocado na base, portanto, nunca envia um PR inocente.

`check:boundary:ratchet` aplica a mesma regra ao seu número único (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): em eventos PR tanto `quality.yml` fast-gates quanto o trabalho `ci.yml` lint passam a base PR SHA, o commit base é medido a partir de uma exportação `git archive`, e o PR falha apenas quando sua contagem de bordas `open-sse → src` excede o maior de `metrics.boundaryOpenSseToSrc` e a contagem na base. O desvio da base acima do teto é relatado (`base drift herdado`) mas nunca gera um PR inocente ; push → main mantém o teto absoluto, e uma base insolúvel SHA retorna a ele com um aviso. Em uma falha relativa, o portão lista até dez arestas de importação que estão ausentes da base como `[boundary] new edge: <from> → <to>` antes do veredicto e informa quantas foram omitidas. Em ações GitHub, cada borda listada também produz uma anotação de erro, vinculada ao arquivo de importação quando seu caminho se enquadra no limite de exibição de 200 caracteres e não contém nenhum marcador de comando de fluxo de trabalho `##[` herdado.

Um candidato omni-queue (um push para `omni-queue/**`, consulte [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) recebe o mesmo tratamento que uma solicitação pull: ambos os fluxos de trabalho passam a base de candidatos (`needs.changes.outputs.candidateBase`) como `--base-ref` e `check:ts7-diagnostics-ratchet` também é executado nela. Para os dois portões de novo código, a base de comparação é o próprio SHA, e não o primeiro pai do commit de mesclagem superior, portanto, cada solicitação pull do lote é julgada.

execuções `workflow_dispatch`, a varredura verde de liberação e o trabalho noturno de headroom não têm base PR e mantêm a comparação absoluta (global). Cobertura, duplicação e cobertura de tipo permanecem globais por enquanto (suas ferramentas não produzem uma comparação por arquivo de maneira barata) candidatos — para o mesmo tratamento.

**Fechando a fase na v4.0 (LTS = mais apertado que antes, não "de volta ao normal")**

1. Na dica `release/v4.0.0` pura: `npm run quality:headroom --json` para o registro, então `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, cada portão de verificação de tipo `--update` — cada linha de base cai para o valor medido.
2. Exclua `_policy` do `quality-baseline.json` (rearma `--require-tighten` e o banco noturno), restaure `THRESHOLD = 36` (ou superior) em `check-openapi-coverage.mjs`.
3. Aperte além da medida onde a modularização valeu a pena: tamanho do arquivo `cap` de volta para 1000 (ou 800), pisos de cobertura + 5, exportações mortas 0 para os pacotes modularizados.

## Linha de base do Ratchet (`quality-baseline.json`)

O mecanismo de ratchet (`scripts/quality/check-quality-ratchet.mjs`) lê `quality-baseline.json`
e o compara com o `quality-metrics.json` coletado recentemente. Qualquer métrica que regrida
além do seu epsilon faz o build falhar. Em `ci.yml`, o mecanismo é executado duas vezes, em
subconjuntos disjuntos da linha de base: `--only coverage.` em `test-coverage` e
`--except coverage.` em `quality-gate` (consulte
[A execução do ratchet de cobertura ocorre em `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Métricas monitoradas atualmente:

| Métrica               | Direção | Significado                                     |
| --------------------- | ------- | ----------------------------------------------- |
| `eslintWarnings`      | `down`  | A contagem de avisos do ESLint não deve crescer |
| `coverage.statements` | `up`    | A cobertura de statements não deve diminuir     |
| `coverage.lines`      | `up`    | A cobertura de linhas não deve diminuir         |
| `coverage.functions`  | `up`    | A cobertura de funções não deve diminuir        |
| `coverage.branches`   | `up`    | A cobertura de branches não deve diminuir       |

Para atualizar a linha de base após uma melhoria genuína:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

A flag `--update` grava os valores medidos atualmente em `quality-baseline.json`.
Registrar uma melhoria é trabalho de release/noturno, não de um PR de funcionalidade:
`--require-tighten` (Fase 6A.5) reprova uma melhoria não registrada somente no modo de release
(push, schedule, o PR de release e execuções locais). Em um PR de funcionalidade (modo de
gate `pr`), ele informa a melhoria e é aprovado; uma regressão falha em ambos os modos. Durante
a fase de velocidade, ele é apenas informativo em todos os lugares
(`_policy.requireTighten: false`). Consulte
[Arquivos gerados e linhas de base derivadas gravados no release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet do CodeQL: cadência de atualização e acionamento manual

**Escopo.** Em uma pull request (`CODEQL_RATCHET_SCOPE: auto` em `ci.yml` → `quality-gate` e
`quality.yml` → `lint-guard`), o gate avalia o que o PR introduz: os alertas abertos do CodeQL
da própria análise do PR (`refs/pull/N/head`, no commit de referência) cujo número de alerta não
está aberto no branch base. Ele falha somente quando o PR introduz pelo menos um alerta e a
contagem da base mais os alertas introduzidos excede `metrics.codeqlAlerts.value`. Ele aguarda
até `CODEQL_RATCHET_WAIT_SECONDS` (900 em ambos os workflows; `--wait` tem precedência sobre
ele), consultando a cada 60 s, pela análise do head. Um erro 5xx é repetido uma vez. Sem uma
análise, ou diante de outro erro da API, ele recorre ao escopo de release abaixo e informa isso
no log. Quando a base já está acima do limite, o escopo do PR exibe uma anotação
`::warning` ("release over the CodeQL ceiling: N > M") na verificação do PR sem reprová-lo.
Reproduza localmente uma decisão do PR com
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Onde o escopo de release bloqueia.** O escopo de release contabiliza os alertas abertos do
branch padrão em relação ao limite. Ele bloqueia somente pushes para `main`: `ci.yml` e
`quality.yml` são executados em push apenas para `main` e `omni-queue/**`, a etapa usa
`continue-on-error` em um candidato de omni-queue, e o Release-Green registra isso como um item
de DRIFT, que nunca abre um base-red. Portanto, antes de `main`, um release acima do limite não
bloqueia nada: dois PRs que adicionem um alerta cada a uma base em 5 são aprovados, e o release
chega a 7 sem nenhuma verificação vermelha, apenas com o `::warning` em PRs posteriores. O
`validate-release-green.mjs --codeql-hard` optativo (desativado por padrão; a decisão é do
proprietário) torna HARD uma contagem medida acima do limite, abrindo o issue de base-red que
impede os merges. Uma medição ignorada permanece como DRIFT. Ativá-lo em
`nightly-release-green.yml` também exige `security-events: read` e `GH_TOKEN` na etapa de
validação. Sem eles, o ratchet é ignorado e o item informa "not measured".

O escopo de release lê o **estado do repositório, atualizado conforme um agendamento — não por PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` informa
`state: configured`, `schedule: weekly`: a verificação de configuração padrão do GitHub, não
uma análise por push. Consequência: depois que um PR que **CORRIGE** alertas é integrado, o
escopo de release continua lendo a contagem antiga e mais alta até a próxima verificação
agendada. Os PRs abertos são avaliados no escopo de PR, portanto a contagem de release
desatualizada não os marca mais como vermelhos.

**Atualização manual**: `gh workflow run codeql.yml --ref release/vX.Y.Z` executa novamente a
análise e republica os alertas em poucos minutos. Leia `.github/workflows/codeql.yml`
primeiro — o cabeçalho explica que ele aceita apenas `workflow_dispatch` **porque entra em
conflito com a "configuração padrão" do GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Restaurar os acionadores `push`/`pull_request`/
`schedule` exige primeiro uma **ação do proprietário**: Configurações → Segurança do código →
CodeQL: Padrão → Avançado. Não adicione um acionador `schedule:` sem essa alteração — isso
produzirá apenas execuções com falha.

**Reforce a linha de base depois que a contagem diminuir** — `node scripts/check/check-codeql-ratchet.mjs
--update` grava a nova contagem medida em `quality-baseline.json` →
`metrics.codeqlAlerts.value`, para que o ratchet não permita silenciosamente uma regressão de
volta ao limite antigo. Exemplo prático (2026-09-02/03): o PR #12502 corrigiu 7 alertas reais
(13 → 6 abertos medidos); o PR #12530 reforçou a linha de base congelada de 11 → 6 para
corresponder; os 6 restantes foram então descartados com justificativa individual por alerta,
chegando a 0 abertos.

**Os descartes são decisão do operador (Regra rígida #14)** — nunca descarte um alerta do
CodeQL sem registrar a justificativa técnica no comentário do descarte: `won't fix` para uma
exigência do protocolo upstream, `used in tests` para um fixture de teste, `false positive`
para um falso positivo que o sanitizador do CodeQL não consegue identificar (precedente:
`docs/security/ERROR_SANITIZATION.md`).

---

## Política de novas tentativas de testes (WS5.4, v3.8.49)

A nova tentativa é por executor, nunca uma política global indiscriminada — uma nova tentativa indiscriminada transforma regressões reais em falhas intermitentes invisíveis:

| Executor         | Política                                                                                                                                         | Motivo                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Playwright (e2e) | `retries: 2` somente na CI, com `trace: on-first-retry`                                                                                          | A temporização do navegador/rede é genuinamente não determinística; qualquer nova tentativa com um trace transforma uma falha intermitente em um artefato diagnosticável |
| Vitest           | NENHUMA nova tentativa global. Um teste comprovadamente instável recebe uma nova tentativa explícita por teste (visível no diff, revisada no PR) | Mantém a lista de quarentena no repositório, nunca de forma opaca                                                                                                        |
| node:test (unit) | NENHUMA nova tentativa, nunca                                                                                                                    | Um teste unitário instável é um bug no teste — corrija-o, não o execute novamente                                                                                        |

As SLOs desejadas assim que a telemetria de falhas intermitentes estiver disponível (WS5.2/5.3): taxa de falhas intermitentes <1% por teste
(limite de “corrigir agora”), taxa de aprovação ≥95% por pipeline. Valores de referência do setor —
recalibrar com base em nossas próprias medições.

## Desvio de ratchet no nível da release (WS5.5, v3.8.49)

Quando um ratchet (tamanho de arquivo, complexidade, avisos do eslint) regride na ponta PURA da release
— ou seja, a COMBINAÇÃO dos merges causou a regressão, e nenhum PR individual reproduz a
regressão em seu próprio branch — a correção é responsabilidade do **capitão da release, uma única vez, no
branch da release**: prefira extração/refatoração; redefina o baseline somente com a entrada de
justificativa documentada. Nunca atribua o desvio da combinação a um PR de colaborador e nunca
redefina o baseline por PR (isso oculta regressões reais). Primeiro, faça a distinção: reproduza o
erro na ponta pura em uma worktree de investigação antes de presumir que seu PR o causou.

## Arquivos gerados e baselines derivados (gravados na versão)

Plano 2026-11-13 ("números e textos derivados resolvidos somente na versão"): um PR de funcionalidade altera a
**fonte** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, o catálogo de skills, o
catálogo do nível gratuito, uma nova especificação e2e. Ele não regenera os arquivos calculados a partir
dessa fonte nem registra uma melhoria medida em um baseline. Esses arquivos são regravados uma vez, pela
atualização da versão (`release:refresh-derived`) ou por um PR de atualização noturna. Antes disso, cada PR
paralelo carregava sua própria cópia regenerada e entrava em conflito com o próximo merge (2026-11-13: 30 de
321 PRs abertos regravaram `PROVIDER_REFERENCE.md`, e 26–28 regravaram os diagramas do README).

**A proteção.** `check:pr-derived-paths` (job `pr-test-policy`) faz um PR de funcionalidade falhar quando ele
altera um arquivo de uma família em `config/quality/derived-paths/`:

| Família     | Arquivos                                                                                                                                                                                                                                                             | Regravados por                                                                                                                                                                           |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; os doze SVGs gerados do README; `skills/*/references/**`; os arquivos `SKILL.md` que não têm um bloco personalizado | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (noturno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                    | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Os autores (`release/v*`, `chore/derived-*` e `chore/bank-ratchet-*` para baselines) são isentos; o mesmo vale
para um PR que altere apenas uma família e seus complementos (para `generated`: os scripts geradores, seus
testes, as entradas de agent-skill — `src/shared/constants/agentSkills.ts`, a documentação escrita
manualmente em `skills/**`, `docs/openapi.yaml` — e `changelog.d/**`), por exemplo, uma alteração no layout
principal com seu SVG regenerado ou uma correção de skills cujo teste leia os arquivos `SKILL.md` regenerados.
Um `SKILL.md` com um bloco `<!-- skill:custom-start -->` escrito manualmente não faz parte da família: seu
bloco personalizado continua editável junto com uma funcionalidade.

A limpeza de órfãos também não é avaliada pelas famílias: um PR pode excluir
`docs/i18n/<locale>/<doc>` quando a base do merge tinha esse espelho e `<doc>` não existe mais no head do PR,
e pode editar `.i18n-state.json` somente para remover esses documentos de `sources`. A proteção lista esses
arquivos em `orphan-cleanup`. Excluir o espelho de um documento que ainda existe continua sendo uma violação:
nenhum outro pipeline acompanha esse estado, e os espelhos de `llm.txt` e `CHANGELOG.md` têm seus próprios
autores.

**As verificações, por modo de gate** (`scripts/check/lib/gateMode.mjs`; auxiliar
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                          | `pr` (feature PR, queue batch)                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | toda skill deve ser igual à saída do gerador                                           | somente as skills cujo texto gerado (fora do bloco personalizado) ou `references/` são editados pelo PR; caso contrário, `SKIP reason=pr-mode`                                                                                                      |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | todo SVG deve ser igual ao gerador; toda especificação deve ter uma entrada de timings | somente os artefatos editados pelo PR; os demais `SKIP reason=pr-mode`; sem base de diff → todos os artefatos são avaliados (fail-closed)                                                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | todos os SVGs                                                                          | somente um SVG editado pelo PR, quando a base for resolvida; o checkout superficial de PR de `test-unit` não tem base, portanto o teste é ignorado com `SKIP reason=base-unresolved` e `check:generated-artifacts` fica responsável pela comparação |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | toda especificação deve ter uma entrada                                                | mesma regra dos testes de SVG (uma nova especificação é executada com o peso mediano)                                                                                                                                                               |
| `check-quality-ratchet.mjs --require-tighten`                               | melhoria não registrada falha (exceto `_policy`)                                       | melhoria é reportada, mas nunca falha; uma regressão ainda falha                                                                                                                                                                                    |

O modo de release mantém os veredictos, os códigos de saída e as mensagens que esses checks tinham antes da separação; no máximo
uma linha é adicionada, nomeando o modo resolvido (`[agent-skills-sync] mode=release (auto: local run)`).
Os testes são ignorados por meio da opção `{ skip: releaseOnlyUnlessTouched(...) }` do node:test, que
`check:test-masking` lista em um bloco somente para relatório (não é `.skip(` nem `{ skip: true }`, portanto
não conta como um skip forçado). `check:generated-artifacts` é executado onde a base pode ser resolvida: no job
`lint` (`fetch-depth: 0`), imediatamente após `check:agent-skills-sync`. Localmente,
`npm run check:generated-artifacts -- --mode=pr` mostra o que essa etapa avalia em um PR. A
verificação cruzada do total de provedores de `check:docs-counts` ("Provider reference total (doc vs live modules)") faz parte do
gate de contagens e segue os próprios modos desse gate.

Fora de uma família, propositalmente: arquivos de política decididos por pessoas (`gate-manifest.json`, as listas de permissões,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) e limites que um
PR de funcionalidade talvez precise editar junto com o código (entradas de métricas de `quality-baseline.json`, as
linhas de base de typecheck/tamanho de arquivo/complexidade, `eslint-suppressions.json` — reduzido pela execução do ESLint de
pre-commit quando um PR corrige uma violação congelada). `src/i18n/routeNamespaces.generated.json` também é
gerado, mas permanece nos PRs de funcionalidade: o aplicativo o importa em tempo de execução, portanto não pode esperar uma atualização.

## Consolidando as reduções dos ratchets — a direção descendente (#8584)

O ratchet é apenas parcialmente automático, e justamente na metade errada. **Aumentar** um limite é uma
edição manual de JSON que leva dez segundos e é a maneira mais rápida de desbloquear um PR com falha.
**Reduzir** um limite exige que alguém execute `--update` e faça commit do resultado — e, até
o job `bank-ratchet-shrinks` ser implementado, nenhum workflow fazia isso. A consequência medida
(2026-07-25): 18 arquivos congelados já estavam no limite de 800 linhas para novos arquivos ou abaixo dele, sendo o pior
132× maior (`src/shared/validation/schemas.ts`, 19 linhas carregando um limite de 2,523); o
teto de complexidade passou de `1794 → 2169` ao longo de ~37 notas de redefinição de baseline, com exatamente uma
redução (−1); e "restringir via `--update` no próximo ciclo" foi escrito 31 vezes e cumprido
uma vez. Um limite que sobrevive ao código que o justificou converte silenciosamente cada
decomposição concluída em uma margem de crescimento para quem editar o arquivo em seguida.

`nightly-release-green.yml` → o job **`bank-ratchet-shrinks`** fecha esse ciclo:

|            |                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------- |
| Executa em | `schedule` (3×/dia) + `workflow_dispatch` — deliberadamente **não** em `push`                              |
| Mede       | o maior `release/vX.Y.Z`, com a mesma resolução + proteção contra injeção de `release-green`               |
| Grava      | `check:file-size --update` e `check:complexity-ratchets --update` (ambos, por construção, somente reduzem) |
| Verifica   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                   |
| Entrega    | um único PR sempre atualizado contra o branch da release — atualizado à força, sem nunca gerar spam        |

A consolidação é feita em lotes, em vez de a cada push, porque não há requisito de latência (uma redução
consolidada em até 8h é suficiente), enquanto uma execução por merge reconstruiria repetidamente o branch do PR
durante campanhas de merge e arcaria com uma varredura completa do ESLint a cada vez. A detecção permanece no
push (`release-green`); somente a consolidação é feita em lotes.

### O verificador de segurança

O job grava nos baselines sem supervisão, portanto `verify-ratchet-bank.mjs` é o que torna
isso aceitável. Ele compara por diff a árvore posterior ao `--update` com `HEAD` e **interrompe o job
antes que qualquer commit exista** — sem abrir nenhum PR — a menos que cada alteração seja uma das seguintes:

- uma entrada numérica `frozen` / `testFrozen` **reduzida** ou **removida**
- `complexity-baseline.json` → `count` **reduzido**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **reduzido**

Qualquer outra coisa causa falha: aumentar um número, adicionar uma entrada, alterar `cap`/`testCap` ou
excluir/reescrever uma nota `_rebaseline_*` (essas notas são a trilha de auditoria que explica por que cada
teto existe e ficam armazenadas dentro do mesmo objeto `frozen` que contém as entradas dos arquivos).
Um bot capaz de aumentar um limite seria estritamente pior que o estado atual. Proteção contra
regressões: `tests/unit/verify-ratchet-bank.test.ts`.

O job nunca faz push para `release/*` — uma pessoa faz o merge do PR, portanto uma medição incorreta
não pode ser incorporada sem revisão.

## Política de lista de permissões

Cada porta que não pode falhar em violações pré-existentes usa uma lista de permissões congelada (por exemplo, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). A política é:

**Corrija a causa raiz; use a lista de permissões somente quando a violação for pré-existente e não puder ser corrigida no mesmo PR.**

Ao adicionar uma entrada a uma lista de permissões:

1. Inclua um comentário com a justificativa.
2. Faça referência ao problema de rastreamento (por exemplo, `// #3498 — Phase 2 feature, not yet implemented`).
3. Remover a entrada no mesmo PR que corrige a violação — uma entrada obsoleta que não suprime mais uma violação ativa é em si um defeito (6A.3 a aplicação obsoleta falhará no portão em uma entrada órfã da lista de permissões, uma vez implementada).

Fazer** não** adicione entradas à lista de permissões para fazer os testes passarem mais rápido. Um portão verde com uma lista de permissões crescente é uma falsa sensação de qualidade.

### Quando um portão falha no seu PR

1. **Leia a saída do portão com atenção** — informa exatamente qual arquivo ou símbolo violou a regra.
2. **Corrigir a violação** — a maioria das portas são verificações determinísticas do sistema de arquivos que passam assim que o código está correto.
3. **Se a violação for pré-existente** (ou seja, você não o introduziu, mas o portão agora o cobre): adicione uma entrada na lista de permissões com um comentário de justificativa e um problema de rastreamento.
4. **Se o portão for uma catraca** (cobertura, avisos ESLint, duplicação, complexidade): sua alteração piorou a métrica. Corrija o problema subjacente ou (raramente) execute `npm run quality:ratchet -- --update` se a alteração for intencional e a degradação da métrica for aceitável —, mas documente o motivo na descrição PR.
5. **Portões consultivos** (`continue-on-error: true`) são — informativos, eles não bloqueiam a mesclagem, mas aparecem no resumo CI. Corrija-os de qualquer maneira.

---

## Adicionando um novo gate

1. Crie `scripts/check/check-<name>.mjs` (ou `.ts`). Gates de política encerram com 0/1.
   Gates do tipo catraca emitem uma métrica para `quality-metrics.json` por meio de `collect-metrics.mjs`.
2. Adicione `"check:<name>": "node scripts/check/check-<name>.mjs"` ao `package.json`.
3. Integre-o em `.github/workflows/ci.yml` no job apropriado
   (política → `lint` ou `docs-sync-strict`; catraca → `quality-gate`).
4. Se ele tiver uma lista de permissões, aplique `reportStaleEntries()` de
   `scripts/check/lib/allowlist.mjs` para que entradas obsoletas sejam detectadas automaticamente.
5. Escreva um teste em `tests/unit/build/` que cubra a lógica de detecção do gate.
6. Atualize este documento (adicione uma linha à tabela do job correspondente).

---

## Ferramentas para agentes: LSP-in-the-loop (opcional)

Além dos gates da CI, o OmniRoute inclui um scaffold **opcional** `agent-lsp`
(um `.mcp.json` no nível do projeto, Fase 7, Tarefa 15). Crie `.mcp.json`
para expor um servidor de linguagem TypeScript aos agentes de programação, permitindo que eles resolvam símbolos /
diagnósticos **antes** de escrever código — um complemento de compilação antes da alegação para
`typecheck:core`, que elimina na origem erros de "símbolo inventado". Intencionalmente,
ele não é carregado de forma automática (você escolhe e verifica a ponte MCP↔LSP); uma entrada inválida apenas registra um
erro de conexão e nunca interrompe as sessões.

---

## Backlog de racionalização (revisão de ROI — Fase 9 Onda 3)

Este inventário foi reconciliado com `ci.yml` em 2026-06-17 (a versão anterior omitia
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Uma revisão de ROI do conjunto reconciliado
identificou os seguintes candidatos à racionalização. **As mesclagens são alterações mecânicas de CI; as ativações/desativações/remoções são decisões de política reservadas ao operador.** Nada abaixo foi aplicado ainda.

**Também não documentados acima** (advisory, baixo sinal): o job `docs-lint`
(markdownlint + Vale, o job inteiro com `continue-on-error`) e os workflows de scanner independentes
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` está em
`quality-baseline.json`, mas não está conectado a um ratchet bloqueante em `ci.yml` — a métrica está
atualmente órfã.

### Mesclagem / deduplicação (mecânica, menor risco)

Cada candidato foi validado em relação ao estado ativo dos gates em 2026-06-17 (confie, mas verifique);
várias mesclagens "óbvias" acabaram ocultando dívida e **não** são substituições diretas.

- **`check:docs-sync` é executado duas vezes** — de forma independente no job `lint` e novamente dentro de `check:docs-all` (`docs-sync-strict`) e do hook pre-commit do husky. ✅ **CONCLUÍDO** — a invocação independente no `lint` foi removida.
- **Verificação de CVEs** — ❌ **NÃO é uma mesclagem limpa.** `audit:deps` bloqueia advisories de alta e crítica severidade (em execuções que não são de PR e em pull requests que alteram um manifesto de dependências) e auditorias incompletas em todos os cinco lockfiles. `check:vuln-ratchet` (osv) falha em uma _regressão_ em relação à baseline versionada e rejeita medições ausentes quando exigidas. Mantenha ambos para preservar o limite fixo de severidade do npm, os comprovantes independentes de auditoria dos pacotes e a verificação da baseline do OSV.

### Exceções de advisories de dependências

`config/quality/dependency-audit-exceptions.json` contém os advisories que `audit:deps` e
`check:vuln-ratchet` deixam de considerar enquanto uma correção não puder ser aplicada (`scripts/lib/dependency-audit-exceptions.mjs`).
Uma entrada nomeia um pacote abaixo de uma versão, os IDs GHSA que ela cobre, os pais de desenvolvimento autorizados
a exigi-lo, um `expiresAt`, uma issue de acompanhamento e o motivo. Uma entrada se aplica somente enquanto:

- todas as cópias do pacote abaixo da correção nesse lockfile forem `dev: true` e exigidas somente pelos pais de desenvolvimento listados (um caminho de produção faz o gate falhar);
- o advisory estiver listado e não for crítico (um advisory novo ou crítico ainda bloqueia);
- ele não tiver expirado, e as versões mais recentes em `retireWhenLatest` ainda não dependerem da versão principal corrigida.

Adicionar ou estender uma entrada é uma decisão do proprietário. Entrada atual: `tar` abaixo de 8.0.0 (#21921).

- **Detecção de ciclos** — ✅ **CONCLUÍDO** (#15159 G-01/G-02). O texto antigo aqui chamava `check:cycles` de gate "verde e curado" e justificava mantê-lo bloqueante porque `check:circular-deps` (dpdm) relatava 91 ciclos. Esse verde era um **falso verde**: `check:cycles` examinava 5 subdiretórios (450 arquivos), correspondia apenas a `import|export … from` estáticos e descartava todos os especificadores `@/` e `@omniroute/open-sse/`, portanto não conseguia detectar os ciclos de importação dinâmica + alias que predominavam no repositório. Corrigido: o gate agora percorre `src` + `open-sse` (5023 arquivos), coleta especificadores a partir da AST do TypeScript (assim `import("…")` é contabilizado e `typeof import("…")` em posição de tipo não é) e resolve `paths` do tsconfig. Ele encontra **14** ciclos, não 0. Como 14 ciclos preexistentes não podem ser corrigidos em um PR do gate, `check:cycles` agora é um **ratchet** (`--ratchet`, teto `metrics.cycles.value = 14` em `quality-baseline.json`, `direction: down`) — ele bloqueia qualquer _regressão_ e a contagem só pode diminuir. O CI executa `npm run check:cycles:ratchet`. A redução gradual acompanha **A-01**. `check:circular-deps` (dpdm) permanece advisory como uma segunda opinião mais abrangente.
- **Complexidade** — ✅ **CONCLUÍDO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): uma única varredura do ESLint, contabiliza por ruleId para que as baselines ciclomática+max-lines e cognitiva permaneçam independentes; `check:complexity` / `check:cognitive-complexity` individuais permanecem para `--update` local.
- **Anti-alucinação de `/api`** — ✅ **CONCLUÍDO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): um único inventário do sistema de arquivos de `src/app/api`; openapi-routes + docs-symbols ainda geram relatórios independentes; os comandos individuais permanecem disponíveis para execuções locais.
- **`check:node-runtime` é executado em 11 jobs** — ⚠️ **baixo ROI.** Cada um é um runner separado e a verificação leva <1s; a economia total é de ~10s, em troca da perda de uma proteção barata por job. Não vale a alteração.
- **`typecheck:noimplicit:core` no lint do CI** — ✅ **removido do job de lint** (era advisory com `continue-on-error`); a superfície de tipos bloqueante é `typecheck:core` + `check:type-coverage`. O script local foi mantido.

### Ativar / decidir (política do operador)

- `check:openapi-security-tiers` (advisory) — ❌ **NÃO pode ser ativado de forma limpa.** Ele termina com código 0, mas avisa que várias rotas de `traffic-inspector` em `LOCAL_ONLY_API_PREFIXES` não possuem a anotação `x-loopback-only: true`. Para aplicá-lo, primeiro é necessário adicionar essas anotações a `openapi.yaml`.
- `typecheck:noimplicit:core` (advisory) — em grande parte substituído pelo ratchet bloqueante `check:type-coverage`. Transforme-o em um ratchet ou remova a segunda passagem redundante do `tsc`.
- `test:vitest:ui` (agora **bloqueante**) — as falhas preexistentes são explicitamente excluídas em `vitest.config.ts`, com comentários de acompanhamento `// #8618`; novas falhas fazem o job falhar.
- `check:secrets` (gitleaks, ratchet bloqueante congelado em 3 falsos positivos documentados) — coloque os 3 na allowlist para chegar a 0 ou rebaixe-o para advisory. Há sobreposição com o secret-scanning nativo do GitHub + `check:public-creds`.
- `check:pr-evidence` (bloqueante, pesquisa prosa no corpo do PR) — alto risco de falsos positivos; enfraquece a aplicação da Hard Rule #18 se removido, portanto esta é uma decisão genuína de política.
- `semgrep` (advisory independente) — há sobreposição com o CodeQL nas famílias OWASP; conecte sua baseline a um ratchet ou remova-o.

## Documentação Relacionada

- Cadeia de suprimentos (proveniência, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### porta de paridade com conjunto de chaves `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabalho `i18n-ui-coverage`). Compara o conjunto de chaves folha de cada `src/i18n/messages/<locale>.json` com `en.json` e falha em qualquer folha ausente ou extra, independentemente de quando a chave foi adicionada. Os espaços reservados `__MISSING__:` contam como presentes (seu conteúdo é da conta do portão de proporção). É o complemento absoluto dos dois portões diff-based/percentage : `check-ui-keys-coverage` impõe um limite mínimo de 80% por localidade (43 chaves ausentes de ~ 13.000 ainda leem 99,7%) e `check-new-key-coverage` julga apenas as chaves que um PR adiciona a `en.json`. Um lote de localidade é gerado a partir do `en.json` do dia em que sua ramificação é cortada e é traduzido por dias enquanto a base continua adicionando chaves; o lote PR não adiciona nenhuma chave em si, então ambos os irmãos permaneceram em silêncio quando o lote 1 (#13044) obteve 43 chaves a menos em nove localidades e o lote 2 (#13660) 10 chaves a menos em oito (2026-09-15). Corrija um vermelho com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; uma folha `extra` significa que a fonte a descartou — `sync-ui-keys` a descarta (`--prune-extra`, o padrão). relatórios `--warn` sem falhar. `--catalog=cli` executa a mesma comparação sobre `bin/cli/locales` (`npm run i18n:check-keys:cli`); ambas as etapas residem no trabalho `i18n-ui-coverage`. A verificação absoluta é apenas no modo de lançamento: um recurso PR vê `SKIP reason=pr-mode` e a correção é executada na atualização de lançamento ou em uma onda de tradução, nunca em um recurso PR; um PR que altera os catálogos de localidade tem cada um deles julgado em relação à base de mesclagem (consulte "Dois modos" em job `i18n-ui-coverage`).

### porta i18n de nova chave `check-new-key-coverage` —

Irmão de `check-ui-value-drift`. Aquele captura um valor inglês que foi** reescrito** enquanto suas traduções foram deixadas para trás; este pega uma chave inglesa que foi** adicionado** enquanto alguns locais nunca o receberam.

`check-ui-keys-coverage` não pode ver esta classe: ela impõe um percentual mínimo por localidade, e onze chaves ausentes de ~ 13.000 deixam a cobertura em 99,9%. Uma porcentagem por idioma não pode expressar "este recurso enviado sem tradução" — um recurso inteiro pode chegar a uma nova localidade sem texto e nunca mover o número.

O incidente que ele codifica: a Fase 3 do Orchestration Canvas traduziu suas onze chaves nas 42 localidades que existiam na época. Horas depois, o lote no idioma da UE (#13044) levou o repositório para 51 localidades, e os nove recém-chegados (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nunca os receberam. `deepMergeFallback` substitui o inglês por uma chave ausente, então o modo de falha foi UI não traduzido em vez de UI — real em branco e silencioso por construção.

Como seu irmão é** ciente de diferenças** , comparando o inglês na base de mesclagem com a árvore de trabalho, de forma que as lacunas pré-existentes permaneçam congeladas e o portão não precise de migração para ser ativado.

**Um marcador `__MISSING__:<english>` não o satisfaz (desde 17/09/2026).** Costumava ser o adiamento documentado — o tempo de execução volta para corrigir o inglês — até oito recursos PRs em 16/09/2026 adicionaram 61 chaves e carimbaram o marcador em todos os 65 locais em vez de traduzir: este portão aceitou cada um, nada bloqueou o PRs, e o portão de taxa de tradução real de bloqueio então falhou na dica de liberação para todos (pt-BR 3,2% > 2,5% + 0,5). Um marcador agora é julgado como uma tradução ausente. Modo de liberação apenas desde 13/11/2026: um recurso PR vê `SKIP reason=pr-mode`, e no lançamento PR (`BASE_REF=origin/main`) o portão julga cada chave que o ciclo adicionou. Corrija um vermelho na atualização da versão ou uma onda de tradução com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ou todas as localidades em paralelo com `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, recusa-se a iniciar sem o `OMNIROUTE_TRANSLATION_*` env). Uma chave que deve permanecer em inglês (um nome product/engine/flag fixado) pertence a `scripts/i18n/untranslatable-keys.json`, nunca atrás de um marcador. `vi` proíbe marcadores completamente (`tests/unit/i18n-vi-completeness.test.ts`).

### portão de teste estacionado `check-vitest-exclusions` —

Um arquivo na lista `exclude` de `vitest.config.ts` é um teste que não é executado e parece uma cobertura para quem lê a árvore. Sessenta e dois arquivos foram acumulados por trás do comentário `// #8618 — pre-existing failure; remove this exclusion when fixed`. O problema #8618 foi encerrado em 11/08/2026, enquanto a lista rastreada cresceu de 45 entradas para 62, cada nova herdando um comentário apontando para um problema morto. Quando a lista foi finalmente medida arquivo por arquivo (#13204),** 51 dos 62 foram aprovados na árvore atual sem alteração de origem** .

A porta exige que cada exclusão que resolva um arquivo real (a) nomeie um problema de rastreamento e (b) apareça em `config/quality/vitest-exclusions.json` com seu status medido, portanto, adicionar uma é uma comparação revisável em um arquivo dedicado, em vez de mais uma linha em uma matriz de 60 entradas. Ele deliberadamente não executa novamente os testes excluídos — que custam ~ 10 minutos e pertencem a um trabalho periódico; os registros de inventário quando cada um foi medido pela última vez.

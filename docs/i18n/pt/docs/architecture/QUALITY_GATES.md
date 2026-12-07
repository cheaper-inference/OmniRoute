# Quality Gates Reference (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Este documento é a referência oficial para todos os controlos de qualidade de CI no OmniRoute.
Descreve cada controlo, o que valida, a tarefa de CI em que é executado, se utiliza
uma linha de base ratchet ou uma política de aprovação/reprovação e se bloqueia a compilação ou é meramente consultivo.

Para um resumo breve e para a política da lista de permissões, consulte a secção "Controlos de qualidade e ratchets"
em `AGENTS.md`. Para a avaliação crítica, a classificação de maturidade e o plano de
replicação independente de ferramentas do mesmo sistema, consulte o
[Manual de controlos de qualidade](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventário de gates e perfis de execução

### Admissão de candidatos

Os workflows de CI e Quality Gates emitem cada um um veredicto estável: `Gate / CI` e
`Gate / Quality`. A sua política de admissão versionada enumera cada job upstream como
obrigatório ou consultivo. Um job obrigatório aplicável tem de ser bem-sucedido: resultados
em falta, cancelados, ignorados, pendentes e desconhecidos não podem estabelecer PASS. Uma
classificação válida apenas de documentação ou apenas de catálogo pode tornar uma lane de
código inaplicável; um PR sem código passa então a dever o job `test-doc-pinned` (condição
`pr-without-code`); um PR em rascunho não é um candidato aceite. Um label `hotfix` não dispensa
evidências.

Ambos os workflows abrangem PRs para branches main/release, pushes para `main`, execução
manual e eventos merge-group. Push, dispatch e merge-group executam a seleção completa. Os
pushes para `release/**` não os iniciam (2026-10-18): cada alteração já executou a matriz no
seu PR e a combinação resultante é da responsabilidade do Release-Green
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Forks e merge groups utilizam runners alojados para
jobs que, de outro modo, selecionariam runners self-hosted; a capacidade alojada suficiente
tem de ser verificada antes do rollout.

Um PR normal executa a seleção rápida. As lanes `full-code` da política de admissão
(artefacto do pacote, smoke do Electron, Bun SQLite, clientes de ecossistema e de protocolo)
só são executadas num rascunho de fila Mergify ou numa execução completa:
`gh workflow run ci.yml --ref <branch>`. A suite de integração (`test-integration`, dois
shards) saiu dessas lanes em 2026-11-28 e é executada em todos os PRs de código prontos:
enquanto era executada apenas no batch da omni-queue, um PR que quebrasse um teste de
integração ficava verde isoladamente e vermelho no batch.

O Browser E2E (`test-e2e`, nove shards, condição `e2e-surface`) saiu delas em 2026-11-29 pela
mesma razão: #21442 alterou um modal do dashboard, ignorou o E2E no seu próprio CI e falhou
uma spec no batch da omni-queue. Uma execução completa continua a executá-lo para cada diff
com código que não seja apenas de testes. Um PR pronto executa-o, e `Gate / CI` exige-o,
quando o diff toca na superfície E2E; os outros PRs ignoram-no. A superfície é uma saída de
classificador, `e2eSurface`
(`touchesE2eSurface()` em `scripts/quality/classify-pr-changes.mjs`), lida tanto pelo
`if` do job como pela condição de admissão. Lê o que o PR altera sobre o tip da base: os
ficheiros do merge commit que a execução obtém, em comparação com o seu primeiro parent
(`scripts/quality/pr-merge-files.mjs`, passado com `--e2e-surface-from`). Os outros flags leem
`base.sha..head.sha`, e, num PR atrasado em relação à sua base, esse diff também enumera,
pela ordem inversa, o que a base alterou desde o ponto de ramificação (#21344, 103 commits
atrasado: 333 ficheiros contra 8). Quando a lista do merge commit não pode ser lida,
`e2eSurface` é `true`. A superfície é:

- a interface: o domínio de alterações `ui` (`src/app/(dashboard)/**` e
  `src/shared/components/**`), o restante de `src/app/**` sem `src/app/api/**` e sem os
  route handlers (as páginas fora do dashboard, os layouts, `globals.css`, as páginas de
  erro) e o kit fornecido `packages/ui-kit/**`, em cada caso sem os seus testes e
  documentos;
- as entradas por onde todas as páginas passam: `src/proxy.ts` e `src/server/authz/**`
  (o pipeline authz decide o acesso a todas as páginas, incluindo o caminho para
  `/login`), `next.config.*`, `postcss.config.*`, `package-lock.json` (uma atualização de
  `next`, `react` ou `@playwright/test` altera a aplicação ou o próprio runner da suite),
  `src/i18n/request.ts` e `src/i18n/routeNamespaces.generated.json`, sem os seus testes e
  documentos;
- os próprios ficheiros da suite: `tests/e2e/**` sem os ficheiros `*.test.*` existentes
  nesse diretório (`ecosystem`, `protocol-clients` e `system-failover` pertencem a outros
  jobs; o `testMatch` do Playwright é `**/*.spec.ts`, pelo que contam as specs e os módulos
  adjacentes que estas importam), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (o servidor
  que o Playwright inicia).

Excluídos intencionalmente, para que um PR deste tipo ainda cumpra primeiro as specs E2E no
batch da omni-queue:

- apenas `package.json`: os seus scripts mudam frequentemente e não alteram a aplicação
  (uma atualização de dependência também altera `package-lock.json`, que conta);
- `public/**`: ficheiros estáticos que o servidor disponibiliza tal como estão;
- `src/i18n/messages/**`: um diff apenas de catálogo não é código, pelo que a compilação de
  que o job E2E necessita não é executada para este caso, e a vaga de tradução pertence ao
  release;
- hooks e stores partilhados fora desses caminhos: nenhum prefixo de caminho os delimita sem
  um grafo de imports;
- código de backend: `src/app/api/**` e todos os route handlers do Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) noutros locais sob `src/app/**`, como
  `src/app/a2a/route.ts` e `src/app/healthz/route.ts`. Um handler sob
  `src/app/(dashboard)/**` permanece no domínio `ui`.

Os PRs que devem executar os nove shards antes de `Gate / CI` devido a esta condição, além
dos PRs de funcionalidades na superfície:

- o PR de release para `main`, assim que sair do estado de rascunho: o seu merge commit
  contém o ciclo completo;
- os PRs de sincronização (`main` para o próximo `release/vX.Y.Z`) cujo merge introduz um
  ficheiro de interface ou uma das entradas acima;
- o PR do robot de `chore/derived-refresh` quando altera `config/quality/e2e-timings.json`.

Cada recibo JSON identifica o SHA obtido, a execução do workflow e a tentativa.
A CLI rejeita uma incompatibilidade entre o SHA do checkout e o do evento. Os testes do
workflow associam a pertença à política à lista `needs` do job de veredicto, para que uma
lane nova ou removida não possa desaparecer silenciosamente. Os recibos abrangem o seu
próprio workflow, não a publicação, a implementação ou os componentes internos de um
scanner consultivo existente. Ativar ambos os nomes de verificação nas regras de branches é
uma alteração administrativa separada; adicionar estes jobs não protege, por si só, uma
branch.

### Fila de merge

> **2026-11-19: a fila de merge do Mergify foi retirada** (decisão do proprietário). `.mergify.yml` já
> não define uma fila e recusa os comandos do Mergify que fazem merge ou reescrevem um pull request.
> Os PRs de release são integrados manualmente ao abrigo do ruleset do repositório "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) até o omni-queue ser executado em modo live, e através do
> omni-queue depois disso ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). O tratamento, pelos workflows, dos rascunhos
> do Mergify descrito abaixo continua em `ci.yml` e `quality.yml`, mas já não é aberto qualquer rascunho do Mergify.

A etiqueta `queue` envia um PR para a fila do Mergify (`.mergify.yml`). O Mergify abre um PR de rascunho
numa branch `mergify/merge-queue/`, o CI executa aí a seleção completa e o PR original é integrado
quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` passam.

Depois de retirar um PR da fila, um push nem sempre volta a colocá-lo na fila. Comente `@mergifyio queue` nesse PR.

### Edições do título/corpo do PR e alterações do destino

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` escutam o evento `edited` de `pull_request`,
que o GitHub envia para duas coisas diferentes:

- **Uma alteração da base** (uma alteração do destino, como em cada congelamento de release). O evento contém
  `changes.base`. A execução valida o head na nova base exatamente como num `synchronize`, no grupo de
  concorrência partilhado, pelo que cancela a execução obsoleta na base antiga.
- **Uma edição do título ou do corpo** (`changes.title` ou `changes.body`, sem `changes.base`). Os bots fazem
  várias por pull request: o Mergify escreve o resumo da fila nos seus rascunhos, o CodeRabbit o seu
  resumo e a aplicação Blacksmith o seu rodapé. Essa execução obtém o seu próprio grupo de concorrência
  (`-metadata-edit-<run_id>`), pelo que não pode cancelar a execução real no mesmo head, e todas as
  tarefas são ignoradas, incluindo `Merge integrity`. A execução termina com o estado `skipped`.

Um evento `edited` que não indique nenhuma das alterações executa tudo.

Uma tarefa ignorada recebe o nome da sua expressão `name:` não avaliada, pelo que cada tarefa cuja verificação
um consumidor lê pelo nome (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) tem um nome de expressão. A tarefa ignorada de uma execução de edição
nunca assume então o nome exigido, e a verificação da execução real permanece a mais recente com esse nome
para a branch rules, o Mergify e o omni-queue. Uma verificação ignorada com o nome exigido seria lida como
aprovada pela branch rules e como falhada pelo Mergify, o que retirou o #18961 da fila numa ocasião
(2026-11-04). O omni-queue não permite que uma execução terminada com `skipped` substitua as execuções reais
nesse head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
O contrato é fixado por `tests/unit/ci-mergify-candidate.test.mjs` e
`tests/unit/merge-queue/workflows.test.mjs`.

### Evidências conservadas no redutor de aceitação

`scripts/quality/validate-release-acceptance.mjs` reduz um plano fornecido e os seus manifestos; não
estabelece que o plano abrange o pipeline de release completo.
Os seus relatórios definem explicitamente `releaseAcceptance: false`, mesmo quando esse plano está
`VERIFIED`. O workflow `release-acceptance.yml` continua a utilizar fixtures sombra, não recibos reais de
build, package, boot ou promotion.

A CLI requer `--evidence-root` para verificar as evidências conservadas. Os ficheiros são resolvidos como
`<evidence-root>/<artifact_id>/<member>` e recebem um hash SHA-256. Um registo PASS sem evidências, um
ficheiro em falta ou alterado, um caminho inseguro ou um symlink impede a verificação. Os ficheiros em falta
não são equivalentes a registos vazios bem-sucedidos. As verificações existentes de SHA/run/attempt continuam
independentes: bytes correspondentes não podem salvar um recibo obsoleto. A integridade do ficheiro não é
prova de autenticidade da execução nem da promoção do artefacto.

### Inventário da análise estática

O inventário versionado de aliases npm e a pertença à análise estática encontram-se em
`config/quality/gate-manifest.json`. Execute `npm run check:gate-manifest` para validar os nomes dos
scripts e os comandos exatos face a `package.json`; adições, remoções e alterações de comandos fazem falhar
tanto o hook local como as tarefas de classificação de alterações no CI.
Um alias não é uma tarefa de workflow, uma instância de matriz nem um caso de teste: estas contagens não
devem ser apresentadas como intercambiáveis.

Utilize `npm run quality:scan -- --list` ou `npm run quality:scan:fast -- --list`
para inspecionar os aliases selecionados sem os executar. O runner invoca o entrypoint npm, pelo que o seu
runtime (incluindo Bun quando configurado) é preservado.
O manifesto regista os aliases fora desses perfis como invocados separadamente, e os comandos de manutenção
são proibidos nos perfis de análise só de leitura.

Estes perfis abrangem apenas a análise estática. Não certificam os testes do produto, a cobertura, o
empacotamento, as verificações externas nem a aceitação completa de release de um candidato.
A admissão no workflow utiliza o `config/quality/admission-policy.json` associado e
`scripts/quality/admission-verdict.mjs`. Os perfis do release-observer continuam separados;
inspecione as verificações e os recibos aplicáveis de forma independente. Os comandos estáticos completos
do observer estão declarados em `config/quality/release-green-static-profile.json`, incluindo
`audit:deps`, a seleção de mutation-test e as verificações de tradução. O loader valida os comandos npm
face ao package.json e às declarações CI/Quality modeladas; rejeita alterações em vez de executar tokens da
shell como argumentos. A saída SKIP/INCOMPLETE obrigatória do scanner não pode estabelecer PASS. O perfil
regista as suas exclusões externas e não substitui a cobertura alojada, as matrizes de testes, as evidências
de package ou de deployment. O inventário em prosa abaixo é uma referência, não uma prova de que uma gate
foi efetivamente executada.

Os scripts encontram-se em `scripts/check/` (gates de política) e `scripts/quality/` (motor de ratchet).
A fonte de verdade do CI é `.github/workflows/ci.yml`.

### Caminho rápido dos PRs de release (`quality.yml`)

`.github/workflows/quality.yml` complementa a CI em PRs para main/release, pushes para `main`,
eventos de dispatch e grupos de merge. Os PRs utilizam verificações rápidas filtradas por caminhos. A
compilação duplicada permanentemente desativada foi removida; as verificações reais de compilação,
empacotamento e arranque permanecem na CI. O conjunto de testes unitários e o vitest são executados
apenas na CI (`Unit Tests (N/16)` e `Vitest`).

| Job                                              | Scope                                                                                                                                                   | Blocking             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | PRs de documentação/código; referências da documentação da API e docs-all                                                                               | Sim                  |
| `Fast Quality Gates`                             | PRs de código; verificações estáticas que nenhum job de ci.yml executa, ratchets de código novo, ratchet de TS7, testes irmãos esquecidos (informativo) | Sim                  |
| `Impacted unit tests (TIA shadow)`               | PRs de código; os testes unitários afetados pela alteração, como evidência para #8084 (fora de `Gate / Quality`)                                        | Não                  |
| `Merge integrity (changelog + generated skills)` | PRs que não sejam rascunhos; sincronização do changelog e das skills geradas                                                                            | Sim, incluindo forks |

#### Relatório de testes irmãos esquecidos

`npm run check:forgotten-sibling-tests` é executado como um passo informativo de `Fast Quality Gates` e reutiliza
o resolvedor de importações subjacente ao mapa de impacto dos testes.
Para cada módulo de produção alterado, apresenta cadeias determinísticas de
`changed module/symbol -> static consumer -> candidate sibling test` quando o teste
candidato não está incluído no diff do pull request. O resumo Markdown e o resultado JSON são mantidos como
o artefacto de workflow `forgotten-sibling-tests` para calibração antes de qualquer implementação bloqueante.

As reexportações de barrels e as importações dinâmicas são apenas diagnósticos de resolução; nunca criam
uma ocorrência bloqueante. As exceções revistas encontram-se em
`config/quality/forgotten-sibling-allowlist.json`. Cada entrada deve indicar o consumidor e o teste candidato,
apresentar uma justificação específica e incluir uma ligação para um issue ou pull request do GitHub. Entradas
malformadas falham de forma segura. As exceções não podem suprimir um teste candidato eliminado nem um diff que
adicione `.skip`/`.todo`; o enfraquecimento de asserções e outras formas de ocultação continuam a ser da responsabilidade da
verificação independentemente bloqueante `check:test-masking`.

### Job: `lint`

É executado para alterações de código em PRs admitidos para `main` ou `release/**`. Bloqueia a integração em caso de falha.

| Script (`npm run ...`)            | Valida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Bloqueante                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | A versão do Node.js está dentro do intervalo suportado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:cycles`                    | Importações circulares em todo o `src/` + `open-sse/` (baseado em AST, com resolução de `paths` do tsconfig). O modo autónomo termina sempre com o código 1 quando existe qualquer ciclo (falha fechada desde o #15281) e lista os SCCs. `check:cycles:ratchet` (o que o CI executa) bloqueia quando a contagem excede o limite `metrics.cycles` em `quality-baseline.json` — atualmente 14, `direction: down`, pelo que só pode diminuir (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sim (ratchet)                              |
| `check:boundary`                  | Acoplamento `open-sse → src`: importações únicas entre ficheiros do motor para a aplicação (`scripts/quality/measure-boundary.mjs`; a lista de ligações constitui o backlog de remediação da divisão v4 entre core/módulos). O modo autónomo gera um relatório informativo (tal como `quality:boundary`). `check:boundary:ratchet` (o que o CI executa, também no ciclo ratchet de fast-gates de `quality.yml`) bloqueia quando a contagem excede o limite `metrics.boundaryOpenSseToSrc` em `quality-baseline.json` — inicializado com o valor medido de 771, `direction: down`; `--update` apenas o reduz; relativo à base nos PRs (`--base-ref`, ver abaixo)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim (ratchet)                              |
| `check:route-validation:t06`      | Esquemas Zod presentes em todas as rotas (política do nível 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:any-budget:t11`            | A contagem de `@ts-expect-error // any` não excede o orçamento (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:provider-consistency`      | Cada provider em `providers.ts` tem uma entrada correspondente em `providerRegistry.ts` (e vice-versa, dentro da allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:model-lifecycle`           | As três tabelas de encaminhamento mantidas manualmente permanecem consistentes com o instantâneo do ciclo de vida incluído no repositório (#11503): `FITNESS_TABLE` (`taskFitness.ts`) não atribui pontuação a nenhum id retirado que `REGISTRY` consiga encaminhar; todos os destinos de `BUILT_IN_ALIASES` estão presentes em `REGISTRY` e ausentes do instantâneo de ids retirados; todos os ids retirados que ainda estejam em `REGISTRY` são reencaminhados ou listados em `allowedRetiredInCatalog`; e nenhuma origem ou destino de `DEFAULT_DEGRADATION_MAP` aparece como retirado nesse instantâneo. Isto não prova que um modelo esteja atualmente a ser servido por um upstream ativo. Offline — compara com `config/quality/model-lifecycle.json`, atualizado manualmente com `npm run quality:refresh-model-lifecycle` (rede; não está integrado no CI). `allowedRetiredInCatalog` é um mecanismo de redução progressiva: adicione uma entrada apenas com um issue de acompanhamento.                                                                                                                                                                                                                   | Sim                                        |
| `check:fetch-targets`             | Cada `fetch("/api/...")` no `src/` do lado do cliente resolve para um `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:deps`                      | Todas as dependências instaláveis com `npm install` em todos os `package.json` do repositório estão em `dependency-allowlist.json`; são assinalados pacotes novos não fixados ou slopsquatted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `audit:deps`                      | O npm audit dos cinco lockfiles independentes (raiz, Electron, plugins do OpenCode v1/v2 e provider). Os avisos de gravidade alta e crítica bloqueiam um pull request que altere um `package.json` ou `package-lock.json` dessas raízes, bem como todas as execuções que não sejam PR (o Release-Green noturno abre o base-red); os outros pull requests recebem um aviso. As exceções revistas, com prazo de expiração, em `config/quality/dependency-audit-exceptions.json` (partilhadas com `check:vuln-ratchet`) podem abranger avisos listados não críticos de um pacote utilizado apenas no desenvolvimento; consulte abaixo «Exceções a avisos de dependências». Auditorias em falta ou falhadas são INCOMPLETE e bloqueiam. Os hashes dos lockfiles e os relatórios por âmbito são mantidos.                                                                                                                                                                                                                                                                                                                                                                                                                | Sim                                        |
| `check:lockfile`                  | Integridade de `package-lock.json` — registo https, hashes de integridade, sem substituições de anfitrião                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim                                        |
| `check:licenses`                  | Lista de permissões de licenças SPDX para dependências de produção                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Sim                                        |
| `check:tracked-artifacts`         | Sem artefactos de compilação / symlinks de `node_modules` submetidos (também executado no pre-commit do husky; o pre-push é intencionalmente leve — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Sim                                        |
| `check:ai-attribution`            | Sem trailer `Co-Authored-By` de IA/bot ou rodapé de geração por IA nos commits, título ou corpo do PR — Regra Rígida #16 (no ciclo de fast-gates de `quality.yml` para PR→`release/**` — lê o payload do evento, não faz nada fora de PRs — e num passo exclusivo de PR em `ci.yml` lint para PR→`main`; também no hook `commit-msg` do husky; coautores humanos permitidos; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | Cada exclusão do Vitest indica um issue de acompanhamento e aparece em `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim                                        |
| `check:file-size`                 | Os ficheiros de origem (`.ts`/`.tsx` em `src/`, `open-sse/`, `electron/`, `bin/`) mantêm-se dentro de `cap` e os ficheiros de teste (`*.test.ts(x)`) dentro de `testCap`; os ficheiros congelados em `file-size-baseline.json` (`frozen` / `testFrozen`) não podem crescer para além do tamanho registado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim                                        |
| `check:error-helper`              | As respostas de erro nos executores/handlers utilizam `buildErrorBody()` / `sanitizeErrorMessage()` (Regra rígida #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:migration-numbering`       | Nomes dos ficheiros de migração: a série antiga `001`–`241` está congelada e os novos ficheiros seguem o formato `YYYYMMDDHHMMSS_<description>.sql`. Em comparação com a base da PR, rejeita uma migração removida, uma migração renomeada sem uma entrada de compatibilidade e uma migração fora de ordem ou editada cujo esquema final não seja comutativo. Também é executada no hook pre-commit do husky quando o commit inclui um ficheiro em `src/lib/db/migrations/` (nomes, duplicados e apenas a série congelada; a comparação com a base continua a ser feita no CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | Não existem `client_id`/`client_secret` OAuth literais nem chaves Web do Firebase fora de `publicCreds.ts` (Regra rígida #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:db-rules`                  | Não existe SQL bruto fora dos módulos de `src/lib/db/`; não existem importações barrel a partir de `localDb.ts` (Regras rígidas #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:known-symbols`             | Os executores de fornecedores, as estratégias de encaminhamento e os tradutores registados nas respetivas tabelas de despacho correspondem aos ficheiros no disco — não existem símbolos órfãos ou não declarados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:route-guard-membership`    | Cada rota que inicia um processo filho é classificada por `isLocalOnlyPath()` (Regras rígidas #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:test-discovery`            | Todos os ficheiros `*.test.ts` / `*.spec.ts` no repositório são recolhidos por pelo menos um executor de testes (mecanismo ratchet: a lista de ficheiros órfãos em `test-discovery-baseline.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:test-tla-order`            | Nenhum ficheiro `node:test` em `tests/unit` regista um teste, encontra um `await` de nível superior e, depois, regista mais testes (#18045; mecanismo ratchet: `test-tla-order-allowlist.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:agent-skills-sync`         | Os artefactos gerados de competências do agente correspondem ao respetivo catálogo de origem (sem divergências). O modo de lançamento verifica todas as competências; uma PR de funcionalidade (modo `pr`) verifica apenas as competências cujo texto gerado é editado — consulte [Ficheiros gerados e linhas de base derivadas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:provider-asset-provenance` | Os logótipos/recursos do fornecedor têm uma entrada de proveniência registada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | Os ficheiros de configuração JSON são analisados e cumprem as regras de lint do repositório                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `typecheck:core`                  | Compilação de TypeScript sem erros (apenas avisos informativos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — orientado para o futuro; muitos pontos de chamada preexistentes ainda precisam de anotações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **Consultivo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitado a `src/app/(dashboard)/**` (#7033) — a lista de permissões selecionada de 27 ficheiros de `typecheck:core` não inclui nenhum TSX do dashboard, e `next build` também nunca verifica os tipos (`next.config.mjs` define `ignoreBuildErrors: true`), pelo que as regressões de identificadores órfãos aí (#6625/#6909) ficavam invisíveis para o CI. Compara as diferenças com uma contagem de referência congelada por ficheiro/código TS (`config/quality/dashboard-typecheck-baseline.json`, seguindo o mesmo padrão de imposição de dados obsoletos que `check:known-symbols`) — apenas erros NOVOS além da contagem da referência fazem a verificação falhar; reduza progressivamente com `--update` quando um erro preexistente for corrigido.                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:build-typecheck`           | Verificação de tipos de produção de toda a aplicação através de `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), que não são abrangidos pela superfície da lista de permissões de 27 ficheiros de `typecheck:core` nem pela verificação do dashboard. Compara as diferenças com `config/quality/build-typecheck-baseline.json`; uma contagem nova ou aumentada por (ficheiro, código) faz a verificação falhar, enquanto uma contagem inferior pede-lhe que reduza progressivamente a referência. `--update` recusa-se a prosseguir enquanto a execução contiver um par novo ou aumentado, a menos que seja passado `--force-regressions`, e recusa um ficheiro recentemente silenciado, a menos que seja passado `--force-nocheck`; assim, alargar a referência para obter uma execução bem-sucedida e conceder um silenciamento permanente são dois atos deliberados separados. Um `--force` isolado é rejeitado. Também verifica se o âmbito da compilação contém `@ts-nocheck` em relação a `config/quality/ts-nocheck-baseline.json`, porque um ficheiro que o utilize não comunica diagnósticos e, de outro modo, ficaria invisível para todas as verificações. | Sim                                        |

#### Dois programas de verificação de tipos respondem de forma diferente

`typecheck:core` e `check:build-typecheck` compilam programas diferentes com opções
diferentes, e o mesmo ficheiro pode estar limpo num e cheio de erros no outro.

`tsconfig.build.json` define `"strict": false`, pelo que `noImplicitAny` está desativado. A configuração
principal compila uma lista de permissões selecionada de 27 ficheiros com opções mais
restritas e segue o grafo de importações de cada entrada, pelo que os ficheiros que
nunca aparecem no programa de compilação continuam a ser verificados aí.

A consequência é importante ao avaliar se um ficheiro está tipado: **zero diagnósticos
em `check:build-typecheck` não significa zero erros**. Remover `@ts-nocheck` de 26
ficheiros mostrou que 23 deles estavam limpos no programa de compilação; dezasseis
desses ficheiros revelaram cerca de 120 erros de `implicit-any` no programa estrito.
Verifique ambos antes de considerar um ficheiro limpo.

### Tarefa: `quality-gate`

É executada depois de `lint` (lê o relatório ESLint da tarefa de lint), em paralelo com os fragmentos dos testes unitários e
`test-coverage`: não espera pela cobertura. Bloqueia a integração em caso de falha.

| Script                       | Valida                                                                                                                                                                                                       | Bloqueador                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (contagens de avisos/erros do ESLint a partir do relatório do trabalho de lint, cobertura da UI de OpenAPI e i18n; sem relatório de cobertura neste trabalho)                   | Sim (a montante de ratchet) |
| `quality:ratchet`            | Cada métrica em `quality-baseline.json`, exceto `coverage.*`, não sofreu regressão (`--allow-missing --except coverage.`; avisos do ESLint ≤ baseline)                                                       | Sim                         |
| `check:duplication`          | A duplicação de código (jscpd@4) não excede o baseline em `quality-baseline.json`                                                                                                                            | Sim                         |
| `check:complexity`           | A complexidade ciclomática ao nível do ficheiro não excede o limite (`complexity` do ESLint principal + `max-lines-per-function`)                                                                            | Sim                         |
| `check:cognitive-complexity` | Ratchet da complexidade cognitiva (`eslint-plugin-sonarjs`) — passagem separada do ESLint; a CI executa ambas combinadas como o passo único `check:complexity-ratchets`                                      | Sim                         |
| `check:dead-code`            | O ratchet de exportações/ficheiros não utilizados (knip) não sofre regressão face ao baseline                                                                                                                | Sim                         |
| `check:compression-budget`   | Orçamento do benchmark de compressão — os limites mínimos de poupança de tokens por motor não podem sofrer regressão                                                                                         | Sim                         |
| `check:type-coverage`        | O ratchet da percentagem tipada (`type-coverage`) não sofre regressão; em grande parte substitui `typecheck:noimplicit:core`                                                                                 | Sim                         |
| `check:codeql-ratchet`       | A contagem de alertas CodeQL abertos não sofre regressão (lida através de `gh api`; ignora graciosamente sem token) — periodicidade de atualização e acionamento manual: consulte «Ratchet do CodeQL» abaixo | Sim                         |
| `check:type-scale-ratchet`   | Escala de tipos do Kit: os tamanhos inferiores a 12 px e `font-bold` em `src/` apenas diminuem (`typeScaleSubFloorSizes`, `typeScaleFontBold`); também no hook de pré-commit                                 | Sim                         |

#### O ratchet de cobertura é executado em `test-coverage`

As métricas `coverage.*` de `quality-baseline.json` não são avaliadas em `quality-gate`. O
trabalho `test-coverage` ("Coverage") avalia-as por si próprio, imediatamente após o passo que
cria o relatório combinado (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantém as métricas cujo nome começa pelo prefixo, `--except <prefix>`
  mantém todas as outras métricas (`scripts/quality/lib/metric-filter.mjs`). Com `--only coverage.`
  o coletor lê o resumo da cobertura e nada mais: sem percorrer o ESLint e sem artefacto de lint,
  pelo que `test-coverage` não depende de `lint`.
- A execução em `test-coverage` é estrita: não tem `--allow-missing`, pelo que uma métrica
  `coverage.*` do baseline que o relatório não contenha faz o trabalho falhar. Um filtro que não
  selecione nenhuma métrica do baseline (um erro de digitação no prefixo) termina com o código 2
  em vez de passar com zero métricas.
- Cada métrica do baseline é avaliada por exatamente um dos dois trabalhos;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lê o baseline e `ci.yml` e
  falha quando as duas partes se sobrepõem ou deixam uma métrica de fora.

Porquê esta divisão: `quality-gate` costumava aguardar por `test-coverage` apenas para ler o
resumo da cobertura, o que colocava todo o trabalho no fim do caminho crítico da CI, e o seu
`--allow-missing` transformava a ausência de um relatório de cobertura num ratchet de cobertura
ignorado. Os ratchets determinísticos são agora executados independentemente do que aconteça
nos shards unitários ou no trabalho de cobertura. Uma regressão da cobertura faz falhar o trabalho
`test-coverage` (verificação "Coverage"), e já não o "Quality Ratchet".

#### Cobertura unitária: combinada por shard

Cada shard de `test-unit` combina a sua própria cobertura V8 bruta, e `test-coverage` combina os 16
resultados no relatório que toma a decisão. Em cada evento (um pedido de pull, um push, um candidato
da omni-queue, `merge_group`, um dispatch):

- cada shard executa o conjunto de testes com cobertura V8 bruta, sela-a (`prepare-v8-coverage.mjs pack`),
  combina o artefacto selado num agregado parcial (`prepare-v8-coverage.mjs merge-shard`,
  com a admissão, a verificação e a combinação que `prepare` utiliza) e carrega-o como
  `coverage-partial-<attempt>-<shard>`. O parcial contém o manifesto bruto selado a partir do qual
  foi combinado (`pack-manifest.json`, byte a byte). Um shard concluído com sucesso não carrega
  mais nada; um shard com falhas continua a carregar os seus ficheiros brutos como
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` seleciona o produtor de cada shard com `select-v8-coverage.mjs <receipt> 16
partial` (a tentativa mais recente do shard, bem-sucedida, com os passos de empacotamento,
  combinação e carregamento concluídos: a regra seguida pelos artefactos brutos, segundo a sua
  própria política de recibos `v8-shard-partial-provenance-v1`), descarrega estes 16 parciais por
  ID do artefacto, combina-os (`prepare-v8-coverage.mjs combine`) e gera o relatório c8 com os
  limites e o ratchet de cobertura acima.

Falha de forma segura. `combine` interrompe a tarefa antes de o c8 ser executado quando falta um parcial, quando este pertence a outra tentativa, execução ou candidato, foi alterado (o seu hash empacotado ou bruto), é um artefacto bruto com o nome de um parcial, não é um dos escolhidos pelo recibo, foi combinado sob uma raiz de checkout diferente da dos restantes, ou declara entradas brutas, bytes ou fontes candidatas diferentes do manifesto selado que transporta. `prepare` e `merge-shard` recusam um parcial com o nome de um artefacto bruto, e cada shard esperado tem de trazer cobertura instrumentada. A verificação face ao manifesto selado é declarativa: prova que o parcial e o manifesto que transporta estão de acordo, não que o parcial foi criado a partir desses ficheiros brutos; por isso, um parcial falsificado e novamente selado com um manifesto correspondente passa, tal como anteriormente passava um artefacto bruto falsificado. `tests/unit/build/v8-shard-partials.test.mjs` e
`tests/unit/build/v8-partial-selection.test.mjs` fixam as recusas;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fixa o workflow e executa os seus passos de ponta a ponta.

Medido nas execuções reais (46251359087 e 46277472990): um parcial ocupa 25–29 MB, enquanto o
artefacto bruto do shard ocupava 2.6–2.8 GB. Um shard demora mais 40–70 s: `merge-shard` demora
55–90 s e o carregamento bruto que substituiu demorava 15–26 s. O shard mais lento medido com a
combinação incluída demorou 27.8 minutos, cerca de 7 abaixo do limite de 35 do `test-unit` (em
todos os eventos). O passo de combinação tem dois limites, pelo que uma combinação bloqueada
falha o passo e o shard mantém os seus ficheiros brutos: o comando é executado sob
`timeout --kill-after=30s 300` dentro da shell da tarefa, e o `timeout-minutes` de 6 minutos do
passo continua a ser a salvaguarda do agente do runner. O limite do agente, por si só, não foi
atingido quando o shard 3 do candidato b156 ficou bloqueado (tarefa 142010779551, cancelada no
limite da tarefa, 30 minutos mais tarde). O seu heap é de 2048 MB por isolate V8: a thread
principal e até 4 threads de verificação permanecem dentro dos 16 GB do runner, onde 8192 MB
cada permitiam 40 GB. O tempo é recuperado em `test-coverage`: já não descarrega os artefactos
brutos (126–259 s; 211 MB de parciais em vez de 21.8 GB), já não liberta primeiro o disco do
runner (52–147 s; um runner alojado tinha 87 GB livres antes da execução desse passo) e já não
executa a combinação bruta, que fazia com que Merge + report + gate demorassem 711–764 s;
`combine` demorou 26–29 s.

**Uma alteração nos números.** A combinação por shard coincide com a combinação completa de todas
as entradas brutas na contagem de execuções em cada offset de cada função (87,079 funções
comparadas nessa execução, nenhuma com uma contagem diferente) e também nas instruções, linhas e
funções, que eram idênticas. Não coincide na forma como os intervalos adjacentes são aninhados:
a biblioteca de combinação une intervalos adjacentes com a mesma contagem em cada passo, pelo que
o aninhamento depende da ordem pela qual as amostras se encontram, e o c8 conta um ramo por
intervalo. Nessa execução, a combinação por shard contou mais 1,360 ramos cobertos e mais 1,359
ramos no total: 84.86% passou a 84.93% (+0.07 ponto). É uma alteração única do método, não ruído:
reordenar as mesmas entradas da combinação completa alterou a contagem de ramos, no máximo, em 5
de 10,838 numa amostra de 159 ficheiros brutos. O ratchet da cobertura não se altera por causa
disto: `coverage.branches` (baseline 65.08, direção ascendente) só falha perante uma descida, e
`--require-tighten` é consultivo enquanto `_policy.requireTighten` é `false` (a fase de
velocidade). A baseline é novamente medida pela versão, nunca por esta alteração.

**Como foi decidida a mudança.** Até à mudança, a combinação por shard era executada em modo
shadow nos pull requests, a par da combinação completa, e
`scripts/ci/compare-v8-coverage-shadow.mjs` comparava ambas (artefacto
`coverage-shadow-compare`, conservado durante 14 dias). O seu `acceptable` também exigia que os
totais de ramos permanecessem dentro do ruído de ordem medido (0.05% da referência), o que a
diferença de aninhamento acima excede por construção; por isso, o critério da mudança é
`equivalent`: as mesmas entradas, scripts, funções e mapas de origem, a mesma contagem em cada
offset e instruções, linhas e funções idênticas. A combinação completa
(`prepare`, que `select-v8-coverage.mjs` continua a servir quando não é indicado nenhum tipo) e a
comparação permanecem disponíveis para utilização local: combinar os mesmos artefactos brutos
selados das duas formas e comparar.

**Limitação conhecida.** Um parcial não transporta provas de transformação, pelo que `combine` não
pode projetar a disposição de um shard de uma origem sobre a de outro: recusa logo à partida
parciais combinados sob raízes de checkout diferentes (`partial-checkout-roots-differ`). Os
runners alojados fazem o checkout sob um único caminho, pelo que os shards aí nunca diferem. A
variável do repositório que envia os shards de testes de um pull request para os slots
autoalojados (desativada desde 2026-10-28) executa-os sob caminhos diferentes: quando ativada, a
tarefa Coverage de cada pull request desse tipo falha com essa recusa até que os parciais
transportem essa prova (`docs/ops/RUNNER_BOX.md`).

É conhecida uma situação que altera as contagens de execuções: uma amostra ao nível da função
(sem detalhes de bloco) que transporta uma contagem. O V8 comunica funções sem detalhes de bloco
apenas quando nunca foram executadas, e nenhuma com uma contagem surgiu em 171 mil amostras de
funções reais; a combinação incremental manteria a contagem das duas primeiras dessas amostras,
pelo que o resultado dependeria de quais amostras se encontrassem primeiro.

### Tarefa: `quality-extended`

Tarefa mista, sem `continue-on-error` ao nível da tarefa: um passo que passa `--ratchet` falha a
tarefa perante uma regressão medida face a `quality-baseline.json`. Apenas
`check:circular-deps` e o passo de instalação dos scanners são consultivos
(`continue-on-error: true` ao nível do passo). Os scanners externos são instalados através de
`gh release download`; `check:secrets` ignora-se a si próprio (sai com 0) quando o gitleaks está
ausente, enquanto `check:vuln-ratchet`, `check:workflows` e `check:openapi-breaking` falham de
forma segura quando a respetiva medição está em falta.

| Script                   | Valida                                                                                                                                                                                                                                | Bloqueante                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Não existem dependências circulares (dpdm)                                                                                                                                                                                            | **Informativo**                                          |
| `check:bundle-size`      | O tamanho do bundle não excede o limite; um tamanho impossível de medir também falha                                                                                                                                                  | **Bloqueante com --ratchet**                             |
| `check:secrets`          | Procura de segredos (gitleaks) — ignora se o binário estiver ausente                                                                                                                                                                  | **Bloqueante com --ratchet**                             |
| `check:vuln-ratchet`     | As vulnerabilidades das dependências (osv-scanner) não regridem — `--ratchet` falha como INCOMPLETE (código de saída 2) se não tiverem sido medidas                                                                                   | **Bloqueante com --ratchet**                             |
| `check:workflows`        | Lint dos workflows (actionlint + zizmor); scanners em falta ou danificados, relatórios inválidos ou baseline do ratchet em falta falham como INCOMPLETE. As descobertas válidas seguem a política strict/advisory/ratchet selecionada | Execução obrigatória; ratchet do zizmor bloqueante em CI |
| `check:openapi-breaking` | Contrato da API pública relativamente aos commits de eventos fixados (merge-base do PR, push anterior, base do merge-group; checkout agendado/manual do primeiro pai); uma medição obrigatória falha de forma fechada                 | **Bloqueante com --ratchet**                             |

### Job: `docs-sync-strict`

É executado para alterações à documentação ou ao código em PRs admitidos para `main` ou `release/**`. Impede o merge em caso de falha.
O job `docs-gates` em `quality.yml` também executa `check:docs-all` para essas alterações.

| Script                         | Valida                                                                                                                                                                                              | Bloqueante                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `check:docs-all`               | Meta-gate que executa sequencialmente os 6 sub-gates abaixo                                                                                                                                         | Sim                               |
| ↳ `check:docs-sync`            | Consistência das versões do CHANGELOG e do OpenAPI, mirrors estritos de `llm.txt` quando o PR edita a raiz e verificações completas dos mirrors no modo de release                                  | Sim                               |
| ↳ `check:docs-counts`          | Contagens na prosa (contagem de fornecedores, contagem de migrações, etc.). Dois modos: `pr` em PRs de funcionalidades, `release` nos restantes — consulte "Valores derivados" abaixo               | Sim                               |
| ↳ `check:env-doc-sync`         | Todas as variáveis de ambiente em `.env.example` estão documentadas numa tabela da documentação, e vice-versa                                                                                       | Sim                               |
| ↳ `check:deprecated-versions`  | Assinala versões explicitamente atribuídas ao OmniRoute (3.6.x e anteriores). Ignora datas.                                                                                                         | Apenas com `--strict`             |
| ↳ `check:doc-links`            | As ligações markdown internas na documentação resolvem para ficheiros reais (formato `[text]`/`(path)`)                                                                                             | Sim                               |
| ↳ `check:fabricated-docs`      | As rotas, variáveis de ambiente, comandos CLI, nomes de hooks e caminhos de ficheiros citados na documentação existem na base de código. Gate rígido através de `--strict`; falha suave sem a flag. | Sim (através de `--strict` em CI) |
| `check:cli-i18n`               | As chaves `t()` da CLI existem em `bin/cli/locales/en.json` (ambos os modos); paridade de pt-BR / zh-CN / zh-TW com `en.json` apenas no modo de release                                             | Sim                               |
| `check:openapi-coverage`       | A especificação OpenAPI cobre pelo menos um limite mínimo ratcheted de rotas reais                                                                                                                  | Sim                               |
| `check:openapi-security-tiers` | As anotações dos níveis de segurança em `openapi.yaml` são consistentes com as classificações de `routeGuard.ts`                                                                                    | **Informativo**                   |
| `check:openapi-routes`         | Cada caminho em `openapi.yaml` resolve para um `route.ts` real (anti-alucinação)                                                                                                                    | Sim                               |
| `check:docs-symbols`           | Cada referência `/api/...` em `docs/**/*.md` resolve para um `route.ts` real (anti-alucinação)                                                                                                      | Sim                               |
| `i18n translation drift`       | Mirrors de `docs/i18n/**` relativamente a `.i18n-state.json` — informativo nos PRs (os mirrors são atualizados pela vaga de tradução), estrito em pushes e durante a execução noturna               | **Informativo** nos PRs           |

#### Os mirrors de tradução são ficheiros derivados (modo PR vs modo de release)

A vaga de tradução (`docs/i18n-*` / `chore/i18n-*`, incluindo o
`i18n-mirror-refresh.yml` agendado) e a atualização da versão reescrevem os espelhos traduzidos e o `.i18n-state.json`.
Os PRs de funcionalidades que alteram o `llm.txt` raiz também fazem commit das suas cópias mecânicas. Os gates dos espelhos
resolvem o seu modo através de `scripts/check/lib/gateMode.mjs`, pela seguinte ordem: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` e, por fim, o evento do Actions. As execuções locais utilizam `release` por predefinição.

- `check:docs-sync` executa todas as verificações em modo `release`. O modo `pr` verifica as versões de package.json/OpenAPI,
  os cabeçalhos do CHANGELOG raiz e a documentação substituída. Um ramo principal declarado como escritor de traduções em `config/quality/derived-paths/*.json` executa ambas as verificações de espelhos em modo estrito. Um PR que edite
  `llm.txt` ou as suas cópias executa a verificação estrita de `llm.txt`, e um PR que edite espelhos traduzidos do CHANGELOG executa a verificação estrita do CHANGELOG. Ambos os jobs de documentação utilizam o primeiro pai do commit de merge do PR no Actions como base da diferença. Quando um PR altera o `llm.txt` raiz, execute
  `node scripts/i18n/sync-llm-mirrors.mjs` e faça commit do resultado juntamente com a alteração raiz. Para os outros PRs, a verificação de consistência tolera divergências herdadas de `llm.txt` quando todos os espelhos existem,
  mantêm o separador `---` e contêm o corpo raiz ou o corpo partilhado pela maioria dos espelhos.
- `check:pr-derived-paths` permite estas cópias mecânicas juntamente com uma alteração ao `llm.txt` raiz quando as cópias submetidas correspondem ao resultado do copiador a partir das versões base, incluindo os respetivos cabeçalhos de localidade. As outras traduções seguem as regras existentes para famílias derivadas.
- O hook de pre-commit executa `check-docs-sync.mjs --mode=pr`, porque uma execução local simples utiliza por predefinição o modo `release`, no qual um espelho desatualizado herdado da base bloquearia todos os commits subsequentes até à execução da vaga de tradução. A mesma regra aplica-se a qualquer gate consciente do modo executado por um hook do Husky, com o hook a passar `--mode=pr` e as execuções em modo `release` a fornecerem o veredito estrito.
- Testes unitários do conteúdo dos espelhos (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — o modo `release` verifica todas as localidades. O modo `pr` verifica apenas os espelhos que estão
  atualizados relativamente à origem inglesa segundo o `.i18n-state.json` (hash do ficheiro completo ou o hash registado da secção fixada pelo teste) e ignora os desatualizados, indicando o motivo. As verificações de proveniência de `target_hash` são executadas para todas as localidades em ambos os modos. A atualidade é determinada por cada secção `## `;
  a unidade `run-translation.mjs` calcula os hashes; uma secção longa (o inventário de gates deste ficheiro ocupa cerca de metade dele) significa que qualquer edição nessa secção deixa esses espelhos desatualizados, e as respetivas asserções em modo `pr` são ignoradas até à próxima vaga. Uma âncora que a origem inglesa já não contenha recorre à comparação do ficheiro completo.
- `i18n translation drift` — consultivo nos PRs, estrito em push, durante a execução noturna e no corte da versão, para que um espelho desatualizado não possa ser incluído numa versão.

`scripts/i18n/sync-llm-mirrors.mjs` (também exportado como `syncLlmMirrors()`, com `--dry-run`)
reescreve os espelhos de `llm.txt` no PR que altera a respetiva origem. A atualização da versão, a vaga de tradução e o `i18n-mirror-refresh.yml` agendado também o executam. A atualização agendada deteta divergências herdadas com uma execução de teste e sincroniza as cópias antes de `check:docs-all`.

Os doze SVGs do README em `docs/diagrams/` são gerados (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` regenera-os a todos). Cada um tem um teste unitário de comparação de bytes
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) que falha quando o ficheiro submetido está desatualizado em modo `release`; num PR, `check:generated-artifacts` avalia um SVG que o PR edite e a divergência da base fica a cargo da atualização da versão (consulte [Ficheiros gerados e linhas de base derivadas escritas na versão](#generated-files-and-derived-baselines-written-at-release)) — e `check:docs-counts` lê os números canónicos dos respetivos nós `<text>` —, razão pela qual o passo de conversão em contornos mantém todas as cadeias convertidas em contornos no ficheiro como `<text>` invisível. A verificação dos números canónicos dos SVG lê os ficheiros listados em
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, além de `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`; as afirmações sobre
free-forever, catalog-entry, recurring-pool e scoring-factors também leem
`promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. As contagens que estes
geradores desenham (total de fornecedores, ferramentas MCP, estratégias de encaminhamento, fornecedores free-forever, …) provêm do snapshot de factos `docs/reference/derived-facts.json` através de `scripts/docs/readmeFacts.mjs`,
e não de literais, pelo que regenerar um diagrama em qualquer ramo reproduz o ficheiro submetido.
`free-tier-budget.svg` desenha as suas linhas a partir do mesmo snapshot (`code.freeTierBudget`, o resumo do catálogo registado pela sonda de factos), pelo que uma alteração a `FREE_MODEL_BUDGETS` chega ao cartão na próxima atualização, em vez de tornar o CI vermelho.

### Valores derivados: os modos de gate `pr` e `release`

Um PR de funcionalidade nunca escreve um valor que dependa do estado da sua base: contagens de fornecedores, migrações,
ferramentas MCP e estratégias, números dos SVGs do README e o snapshot de factos. Um passo recalcula todos
estes valores, `npm run release:refresh-derived`, executado pela versão e pelo PR noturno de atualização
de derivados. Por isso, **entre versões, a base está deliberadamente atrasada em relação ao código ativo**, e um gate ou teste que comparasse a árvore com o código ativo ficaria vermelho em todos os PRs depois de um PR irmão adicionar um fornecedor. Os gates que avaliam valores derivados executam, por isso, num de dois modos,
resolvidos por `scripts/check/lib/gateMode.mjs` (é usada a primeira correspondência):

1. `--mode=pr|release` na linha de comandos;
2. a variável de ambiente `OMNIROUTE_GATE_MODE` (`pr` ou `release`);
3. automaticamente, a partir do evento do GitHub Actions: um `pull_request` cujo head não seja
   `release/v*`, um `merge_group` ou um push para `omni-queue/**` → `pr`; tudo o resto (push, agendamento,
   dispatch, o PR de release `release/v* → main` e qualquer execução local) → `release`.

O que `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) faz falhar em cada modo:

| Modo      | Falha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Precisa dos factos atuais |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | Todas as verificações, com igualdade estrita relativamente aos factos recolhidos da árvore (o comportamento que o gate sempre teve): uma contagem, versão, limite mínimo de cobertura ou número SVG desatualizado constitui uma divergência STRICT                                                                                                                                                                                                                                                | Sim                       |
| `pr`      | Apenas o que a alteração fez, comparado com a base do PR através dos mesmos extratores de asserções: (1) um valor gerido que não existia na base para essa verificação e ficheiro ("o PR editou um número gerido — restaure a linha para o texto da base"); (2) uma asserção obrigatória que a base continha e que foi perdida no head. As invariantes de conteúdo que não precisam de factos são executadas como no modo release; as verificações exclusivas de release são listadas e ignoradas | Não                       |

Os ficheiros de instruções do agente não contêm qualquer contagem derivada: `AGENTS.md`, `llm.txt` (e as
cópias `docs/i18n/*/llm.txt`), o fork de `AGENTS.md` do bs, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` e todos os `skills/*/SKILL.md` apontam para a
origem (por exemplo, `ROUTING_STRATEGY_VALUES` em `src/shared/constants/routingStrategies.ts`) e para
`npm run facts`. A invariante "No derived counts (agent-instruction file …)" faz falhar uma contagem nesses
ficheiros (providers, migrações, ferramentas e âmbitos MCP, estratégias de encaminhamento, fatores de
pontuação e pacotes de modos) em ambos os modos, pelo que a atualização de release nunca tem de reescrever
um ficheiro de instruções.

No modo `pr`, os branches de escrita podem editar valores geridos: `chore/derived-*` (o PR de atualização
noturna), `release/v*` e as vagas de tradução `docs/i18n-*` e `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Os lotes da fila (`merge_group`, rascunhos do Mergify,
`omni-queue/**`) não são avaliados novamente: somam PRs que o gate já avaliou individualmente.

Códigos de saída: `0` sem problemas · `1` divergência STRICT (ou divergência flexível com `--strict`) ou
violação de um valor gerido · `2` infraestrutura — não foi possível recolher os factos do código (a sonda
tsx falhou ou excedeu o tempo limite; o tempo limite é `OMNIROUTE_FACTS_TIMEOUT_MS`, predefinido para
600000 ms) ou, em CI, não foi possível resolver a base do diff do PR. Um código de saída 2 nunca representa
uma divergência da documentação: execute novamente o job ou corrija o ambiente.

Onde é executado cada modo:

| Onde                                                                                                                  | Modo                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PR de funcionalidade — job `ci.yml` `docs-sync-strict`, passo "Docs accuracy" de `quality.yml`                        | `pr` (automático); o job passa a base como `BASE_SHA` e faz checkout com `fetch-depth: 2`                                                                                                                          |
| Candidatos `merge_group`, `omni-queue/**`, lista completa de gates do merge train                                     | `pr`                                                                                                                                                                                                               |
| PR de release (`release/v* → main`), pushes, execuções agendadas e manuais                                            | `release`                                                                                                                                                                                                          |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                          | Os itens HARD são executados com `OMNIROUTE_GATE_MODE=pr` ("a base causou a falha?"); o item DRIFT `derived-refresh` executa `npm run release:refresh-derived -- --check` (vista estrita, nunca abre uma base-red) |
| Release (fases 0a e 1 de `/generate-release`; a ligação da skill é uma alteração separada aprovada pelo proprietário) | `npm run release:refresh-derived` escreve os ficheiros derivados; as próprias verificações do PR de release são depois executadas no modo `release`                                                                |
| `nightly-derived-refresh.yml` (diariamente, `release/vX.Y.Z` mais recente, ignorado durante `release-freeze`)         | `npm run release:refresh-derived -- --profile=nightly`; perante um diff, mantém UM PR aberto a partir de `chore/derived-refresh`; nunca faz merge                                                                  |

Os comandos subjacentes:

- `npm run facts` imprime todos os números derivados como JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` imprime um valor, `--snapshot` lê o snapshot submetido em vez da
  árvore ativa. Sai com o código 2 quando não é possível recolher os factos.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recalcula os
  ficheiros derivados numa única passagem, pela seguinte ordem (IDs dos passos para `--only=`):
  `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (o snapshot), `docker-pulls`, `numbers`
  (o plano de reescrita do gate de contagens aplicado à documentação e depois transportado para
  os respetivos espelhos em `docs/i18n/`), `readme-diagrams`, `skills` (o `SKILL.md` gerado),
  `e2e-timings` (ignorado até a árvore incluir `syncE2eTimings`), `ui-keys` (remove as chaves
  eliminadas de `en.json` e, com `--rewritten-since=<ref>` — por predefinição `origin/main` —
  volta a colocar em fila os valores ingleses reescritos desde o último release; os valores são
  traduzidos na mesma execução pelo backend configurado no ambiente ou em `.env`
  (`OMNIROUTE_TRANSLATION_*`, apenas essas chaves são lidas), ou pelo motor Google. Sem um
  backend, nunca escreve marcadores `__MISSING__`: o perfil de release falha, o nightly ignora
  as chaves e `--allow-untranslated` escreve-as intencionalmente), `llm-mirrors` e
  `verify-generated` (após uma escrita, `check:generated-artifacts` e
  `check:agent-skills-sync` no modo release têm de passar; ignorados em `--check` e quando
  `--only` os exclui; uma falha resulta no código de saída 2). O passo `changelog` é opcional
  (`--with-changelog`, apenas no perfil de release). `--profile=nightly` nunca altera uma
  declaração de versão. Com `-- --check`, não escreve nada e sai com o código 1 quando algum
  ficheiro seria alterado ou quando um valor gerido necessita de edição manual (apresentando
  ambos); sai com o código 2 em caso de falha de infraestrutura. `--json` imprime o resultado
  como JSON. O passo `docker-pulls` soma as contagens de pulls de
  `diegosouzapw/omniroute` e `cheaperinference/omniroute` no Docker Hub e escreve o badge
  formatado em `docs/badges/docker-pulls.json`. O passo é ignorado em `--check`, e a atualização
  continua com o ficheiro de badge existente intacto se um pedido ao Docker Hub falhar.
- `docs/reference/derived-facts.json` é o snapshot dos factos utilizados pela última atualização.
  Apenas a atualização o escreve. Os geradores de SVG do README leem-no, e os testes unitários
  executados no PR comparam a documentação submetida e os ficheiros gerados com ele — nunca com
  o código ativo. A única comparação ativa do conjunto de testes é "a atualização do release
  fecha o ciclo" em `tests/unit/check-docs-counts-sync.test.ts`: com os factos ativos, o plano de
  reescrita da atualização aplicado em memória não deixa nenhum drift STRICT que não comunique,
  e voltar a planear não altera nada.

Para reproduzir localmente (uma execução local usa `release` por predefinição):

```bash
npm run check:docs-counts                                       # release: estrito, factos ativos
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # aquilo em que um PR de funcionalidade é avaliado
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # aquilo que o release reescreveria
```

Sem uma base resolúvel (sem `BASE_SHA`/`BASE_REF`, nem um `origin/release/v<version>` local),
uma execução local de `pr` apresenta um aviso e ignora o diff em vez de falhar.

### Job: `i18n-ui-coverage`

| Script                            | Valida                                                                                                                                                                                                                | Bloqueante                         |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check-ui-keys-coverage` (inline) | A cobertura das chaves i18n da IU é ≥ 65%                                                                                                                                                                             | Sim (ambos os modos)               |
| `check:ui-icu`                    | Cada mensagem de cada catálogo da IU compila com `IntlMessageFormat`                                                                                                                                                  | Sim (ambos os modos)               |
| `check-ui-value-drift` (inline)   | Uma **value** inglesa reescrita não deixa nenhuma tradução obsoleta                                                                                                                                                   | Sim (apenas no modo de lançamento) |
| `check-new-key-coverage` (inline) | Uma chave inglesa **nova** é traduzida em todas as localidades — um marcador `__MISSING__:` é rejeitado                                                                                                               | Sim (apenas no modo de lançamento) |
| `check-key-completeness` (inline) | Cada catálogo da IU (e, com `--catalog=cli`, cada catálogo da CLI) contém exatamente o conjunto de chaves do seu `en.json`; no modo `pr`, cada catálogo alterado pelo PR é comparado consigo próprio na base de merge | Sim (ambos os modos)               |
| `check-translation-ratio`         | O rácio de tradução real por localidade (folhas idênticas ao inglês / marcadores de posição / em falta fora da lista de permissões) não pode exceder `config/quality/i18n-translation-baseline.json` + margem         | Sim (apenas no modo de lançamento) |

Necessita de `fetch-depth: 0` — a barreira de diferenças de valores compara `en.json` com a base de merge.

**Dois modos (desde 2026-11-13).** Um PR de funcionalidade adiciona ou reescreve chaves em `en.json` (e
`bin/cli/locales/en.json`) e não altera nenhuma outra localidade; `check:pr-derived-paths` (job
`pr-test-policy`, família `config/quality/derived-paths/translation.json`) falha num PR de funcionalidade que
o faça. As outras localidades são concluídas uma vez por lançamento por `release:refresh-derived`, que chama
`syncUiKeys()` em `scripts/i18n/sync-ui-keys.mjs` (adiciona chaves em falta, remove as descartadas, marca
as traduções de inglês reescrito com `rewrittenSinceRef`, traduz), ou através de uma vaga de tradução.
As barreiras leem o modo a partir de `scripts/check/lib/gateMode.mjs`: no modo `pr` (PRs de funcionalidade,
`merge_group`, `omni-queue/**`), as barreiras de modo de lançamento acima imprimem `SKIP reason=pr-mode` e terminam
com o código 0; no modo `release` (o PR de lançamento, pushes para `main`, `workflow_dispatch`, execuções locais) são
rigorosas como anteriormente e, no PR de lançamento, as que dependem das diferenças recebem `BASE_REF=origin/main`, para
avaliarem cada chave adicionada ou reescrita pelo ciclo. Pré-visualize localmente o veredicto do PR de funcionalidade
com `--mode=pr`.

Um PR que ainda altere catálogos de localidades no modo `pr` (uma vaga de tradução, a atualização do lançamento, uma
correção exclusiva de tradução) não é ignorado: `check-key-completeness` compara cada catálogo alterado
com o mesmo catálogo na base de merge (`scripts/i18n/lib/touched-catalogs.mjs`) e falha perante uma chave que o catálogo
tenha perdido, uma chave que `en.json` não contenha, uma tradução real transformada num marcador `__MISSING__:`
ou no texto inglês, ou um valor que já não intercale os marcadores de posição/etiquetas de uma cadeia inglesa que o PR
não tenha alterado. Um catálogo novo no PR tem de conter todo o conjunto de chaves de `en.json`. Isto abrange, para os
catálogos alterados por um PR, aquilo que as barreiras de rácio e de paridade da CLI veriam.

Os testes unitários de paridade das localidades (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) seguem os mesmos modos através de `tests/_helpers/localeParityMode.ts`: no
modo `pr`, ignoram as asserções de paridade de chaves e deixam para a atualização do lançamento a paridade de
marcadores de posição das chaves cujo inglês tenha mudado desde a base de merge (todas as chaves quando o checkout
superficial do job de testes unitários não consegue lê-la). Esse auxiliar é o **único** salto condicional ao modo
sancionado: `check:test-masking` contabiliza `.skip(` e `{ skip: true }`, mas não o
`{ skip: "<reason>" }` calculado que devolve, pelo que `tests/unit/locale-parity-mode.test.ts` fixa a lista de
testes autorizados a utilizá-lo — adicionar um novo é uma alteração revista a essa lista.

#### `check-ui-value-drift` — barreira de traduções obsoletas

Deteta a única regressão de i18n que as outras barreiras não conseguem ver estruturalmente: um valor inglês
é reescrito e as traduções derivadas do inglês _anterior_ ficam para trás, fazendo com que os utilizadores
não anglófonos continuem a ler um texto confiante, mas agora incorreto.

Isto foi disponibilizado. `oauthModal.googleOAuthWarning` foi reescrito quando o auxiliar de início de sessão do Antigravity
foi introduzido (#5203); **39 de 43 localidades** mantiveram um texto que dizia aos operadores para "copiar o URL completo e colá-lo abaixo" — um fluxo que não pode ser concluído para esse fornecedor. Isto passou despercebido até ao #8463 porque:

- `sync-ui-keys` apenas preenche chaves **ausentes**, nunca as que estão **obsoletas**;
- `check-ui-keys-coverage` contabiliza a _presença_ da chave, pelo que uma tradução obsoleta é considerada abrangida;
- `check-translation-drift` acompanha os espelhos de documentação `docs/i18n/<locale>/**.md` —
  nunca lê `src/i18n/messages/*.json`. É executado no job `docs-sync-strict`: informativo nos PRs,
  rigoroso em pushes e execuções noturnas; a vaga de tradução atualiza os espelhos, não o PR de funcionalidade.

**Consciente das diferenças, não baseado numa linha de base.** Compara `en.json` na base de merge com a árvore de trabalho; para cada chave cujo valor em inglês tenha mudado, qualquer localidade que ainda mantenha uma tradução não alterada está desatualizada. Isto **congela dívida preexistente** deliberadamente — uma diferença não consegue revelar de que inglês antigo veio uma tradução de longa data, pelo que a verificação avalia apenas o que a alteração atual afeta. A alternativa (uma linha de base com hash por chave) custaria um ficheiro gerado de ~600 KB, 3× o maior baseline existente, com alterações em cada PR de i18n.

Há duas formas de cumprir este requisito:

1. atualizar as traduções afetadas, ou
2. defini-las como `__MISSING__:<new english>` — o runtime serve então o inglês corrigido (`src/i18n/request.ts::deepMergeFallback`, #7258) e a chave é colocada na fila para tradução.

Se o **significado** da string tiver mudado, prefira **renomear a chave**: uma chave nova não pode herdar uma tradução desatualizada. Foi esse o padrão utilizado em #8463.

```bash
npm run i18n:check-value-drift          # rigoroso (o que o CI executa)
npm run i18n:check-value-drift:warn     # apenas relatório
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Termina com o código 0 e `SKIP reason=base-unresolved` quando o catálogo base não pode ser lido (clone superficial sem a referência base), à semelhança de `check-openapi-breaking`. Apenas em modo de release: um PR de funcionalidade reescreve o inglês e fica por aí; a atualização da release marca as traduções que ficaram para trás (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, o mesmo `findStaleTranslations`).

### Tarefa: `i18n`

Matriz completa de validação de i18n (uma tarefa por localidade). Toda a tarefa é apenas informativa.

| Script                          | Valida                                | Bloqueante                                                          |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------- |
| `validate_translation.py quick` | Completude da tradução por localidade | **Apenas informativa** (`continue-on-error: true` em toda a tarefa) |

### Tarefa: `pr-test-policy`

Executa apenas em pull requests.

| Script                 | Valida                                                                                                                                                      | Bloqueante |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PRs que alterem código de produção em `src/`, `open-sse/`, `electron/` ou `bin/` têm de incluir ou atualizar testes (Regra rígida #8)                       | Sim        |
| `check:test-masking`   | Os ficheiros de teste alterados não reduzem o número líquido de asserções nem adicionam tautologias `assert.ok(true)`                                       | Sim        |
| `check:pr-evidence`    | O corpo do PR cita evidências de testes/VPS para a alteração (torna mecanizável a Regra rígida #18 através da procura no texto do PR — frágil, ver Backlog) | Sim        |

### Tarefa: `test-vitest`

Executa depois de `build`. Impede o merge em caso de falha.

| Suite            | Valida                                                             | Bloqueante                                                                                                                      |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Servidor MCP (110 ferramentas), autoCombo, cache — executor vitest | Sim                                                                                                                             |
| `test:vitest:ui` | Testes de componentes da UI — executor vitest                      | **Bloqueante** — as falhas preexistentes são explicitamente excluídas em `vitest.config.ts`; novas falhas fazem a tarefa falhar |

### Tarefa: `test-doc-pinned`

Executa num pull request sem código que altere documentos ou catálogos de mensagens
(`code != 'true'` e `docs == 'true'` ou `i18n == 'true'`). Impede o merge em caso de falha
(condição de admissão `pr-without-code`, que replica o `if` da tarefa).

Esse tipo de PR ignora as tarefas de testes unitários, Vitest e integração, mas alguns testes leem um documento ou um catálogo como ficheiro (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Até 2026-11-28, eram executados apenas no lote omni-queue, onde um PR de documentação que quebrasse um deles tornava todo o lote vermelho.

| Script                                        | Faz                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lista os ficheiros de teste controlados que nomeiam um documento ou catálogo alterado, ou um diretório que o contenha                        |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Executa essa lista com os comandos de `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, lidos de `package.json` |

Os ficheiros alterados são lidos a partir do commit de merge do pull request, comparando o primeiro progenitor com o merge (`git diff --name-only --no-renames HEAD^1 HEAD`): aquilo que o PR altera sobre a ponta da base, incluindo ambos os caminhos de uma renomeação. A tarefa não nomeia nenhum SHA de evento nem obtém dados, e falha se o checkout não for um merge com dois progenitores.

Um teste nomeia um ficheiro através de um literal de caminho, de uma importação (relativa ou através dos aliases `@/` e `@omniroute/open-sse/`), ou de um template com interpolação, cujo diretório estático é considerado (`docs/i18n/${locale}/...` nomeia `docs/i18n`). É seguido um nível de auxiliares: um módulo que não seja de teste em `tests/` ou `scripts/` que nomeie o ficheiro alterado fixa todos os testes que o importem ou nomeiem o respetivo caminho. A seleção opta por executar um teste quando há dúvida. Um ficheiro que não seja recolhido por nenhuma suite desta tarefa (uma especificação e2e, um teste de um subpacote) é listado no resumo da tarefa e não é executado.

Uma seleção vazia termina o trabalho antes de qualquer instalação. Com código no diff, o trabalho ignora: os trabalhos de unitários, Vitest e integração executam todos os testes.

O que a seleção ainda não consegue detetar e, por isso, continua a ser executado apenas no lote:

- um documento alcançado através de dois ou mais módulos auxiliares (um auxiliar de outro auxiliar);
- um documento lido por um script que o teste inicia sem indicar o caminho do script como literal, ou por um módulo em `src/` ou `open-sse/` que o teste importa.

### Fluxos de trabalho noturnos (agendados, consultivos)

Estes são executados de acordo com um agendamento cron (e `workflow_dispatch`), nunca em PRs. Todos são consultivos.

| Fluxo de trabalho      | Valida                                                                                                                                                                         | Bloqueante     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `nightly-property`     | testes de propriedades fast-check com uma semente aleatória + um elevado número de execuções                                                                                   | **Consultivo** |
| `nightly-resilience`   | limiar de crescimento da heap, injeção de falhas caóticas, carga/soak com k6                                                                                                   | **Consultivo** |
| `nightly-llm-security` | proteção contra injeção do promptfoo (modo de bloqueio) + sondas do garak (ignorado sem um segredo do fornecedor)                                                              | **Consultivo** |
| `nightly-schemathesis` | fuzzing de contratos OpenAPI (schemathesis) contra um OmniRoute ativo utilizando `docs/openapi.yaml` — deteta violações da especificação / erros 500 não tratados (Fase 8 B.4) | **Consultivo** |
| `nightly-mutation`     | pontuação dos testes de mutação do Stryker na faixa rápida de testes unitários — mutantes sobreviventes revelam asserções fracas                                               | **Consultivo** |
| `nightly-compat`       | matriz de compatibilidade do motor Node nos intervalos `engines.node` suportados                                                                                               | **Consultivo** |

As linhas de base de desempenho (heap, TTFB, tempo de compilação) são registadas, não bloqueadas: consulte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fase de velocidade (30/08/2026 → v4.0 LTS): cada linha de base foi desapertada em 20%

Decisão do proprietário (30/08/2026): até à modularização v4.0, a velocidade de envio é mais importante do que manter a linha de dívida. Todo** numérico** a linha de base da catraca foi afrouxada em 20% numa passagem auditável e a fase é declarada em `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| O que mudou                                                                                                                                                                                                                 | Onde                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — contagens quanto menor é melhor × 1,2, percentagens quanto maior é melhor ÷ 1,2 (piso de cobertura 60 mantido, `eslintErrors` permanece 0, `eslintWarnings` 0 → 20% da contagem de supressão congelada) | `quality-baseline.json` (lista de notas `_relax_velocity_2026_08_30` todos antes → depois)             |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, cada limite de linha `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                                  | `file-size-baseline.json`                                                                              |
| contagens por ficheiro / por código TS × 1.2                                                                                                                                                                                | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` torna-se consultivo enquanto `_policy.requireTighten === false`                                                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| pausas nocturnas `bank-ratchet-shrinks` (isto iria diminuir a redução medida e desfazer o headroom)                                                                                                                         | `.github/workflows/nightly-release-green.yml`                                                          |

As listas de permissões (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,…) são** não** orçamentos e não foram tocados. portas de política Pass/fail (segredos, regras SQL, contrato docs/env, paridade i18n, testes unitários) permanecem inalteradas — um teste vermelho é ainda um teste vermelho.

**Ferramentas**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — o relaxamento único (`scripts/quality/relax-baselines.mjs`); recusa-se a correr duas vezes com a mesma nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mede cada porta numérica da mesma forma que CI e imprime o espaço restante por porta (`scripts/quality/baseline-headroom.mjs`). O trabalho `baseline-headroom` noturno publica a tabela no resumo de execução do fluxo de trabalho e carrega o seu relatório JSON/Markdown como `baseline-headroom-<run_id>`, retido durante 90 dias. As linhas de aviso e críticas identificam os portões dentro de 10% do seu limite ou já acima deste. Rever estes relatórios como um aviso prévio de orçamentos que estão a ser consumidos; inspecione as notas `_rebaseline_*` do portão infrator. O trabalho já não cria nem atualiza um problema permanente; #12149 preserva o histórico de relatórios anteriores.

**Modo de novo código (Clean-as-You-Code) — desde 30/08/2026, apenas atalho PR**

Nos eventos `pull_request` `quality.yml` passa `--base-ref <PR base SHA>` para `check:file-size`, `check:complexity-ratchets` e `check:dead-code`. Para `check:complexity-ratchets` e `check:dead-code` a porta compara HEAD com a base de fusão** restrito aos ficheiros que o PR tocou** (`scripts/check/newCodeMode.mjs`: a base de fusão é materializada num `git worktree` descartável, ESLint/knip executado aí e em HEAD, as contagens por ficheiro são diferenciadas):

- **bloqueando** — o PR adicionou violações cyclomatic/cognitive ou exportações inativas em ficheiros que alterou (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` no log);
- **consultivo** — o total global versus a linha de base congelada. A deriva herdada nunca causa um PR inocente; o desvio é novamente congelado na reconciliação de lançamento e observado pelo trabalho de headroom.

`check:file-size` utiliza a referência base nos seus próprios termos (`scripts/check/check-file-size.mjs`, #8522): verifica todos os ficheiros de origem e de teste na árvore, lê a contagem de linhas de cada um na base PR com `git show` e falha num ficheiro apenas quando ultrapassa o maior limite da sua linha de base (`frozen` / `testFrozen` ou `cap` / `testCap` para um ficheiro fora da linha de base) e o seu tamanho base. Um ficheiro que já foi colocado na base nunca envia, portanto, um PR inocente.

`check:boundary:ratchet` aplica a mesma regra ao seu número único (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): nos eventos PR tanto `quality.yml` fast-gates como o trabalho `ci.yml` lint passam a base PR SHA, o commit base é medido a partir de uma exportação `git archive`, e o PR falha apenas quando a sua contagem de arestas `open-sse → src` excede o maior de `metrics.boundaryOpenSseToSrc` e a contagem na base. O desvio da base acima do tecto é reportado (`base drift herdado`) mas nunca gera um PR inocente ; push → main mantém o tecto absoluto, e uma base insolúvel SHA regressa a ele com um aviso. Numa falha relativa, o portão lista até dez arestas de importação que estão ausentes da base como `[boundary] new edge: <from> → <to>` antes do veredicto e informa quantas foram omitidas. Nas ações GitHub, cada aresta listada também produz uma anotação de erro, ligada ao ficheiro de importação quando o seu caminho se enquadra no limite de visualização de 200 caracteres e não contém nenhum marcador de comando de fluxo de trabalho `##[` herdado.

Um candidato omni-queue (um push para `omni-queue/**`, ver [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) recebe o mesmo tratamento que um pull request: ambos os fluxos de trabalho passam a base de candidatos (`needs.changes.outputs.candidateBase`) como `--base-ref` e `check:ts7-diagnostics-ratchet` também é executado nela. Para os dois portões de novo código, a base de comparação é o próprio SHA, e não o primeiro pai do commit de fusão superior, pelo que cada pull request do lote é julgado.

`workflow_dispatch` é executado, a varredura verde de libertação e o trabalho noturno de headroom não têm base PR e mantêm a comparação absoluta (global). A cobertura, duplicação e cobertura de tipo permanecem globais por enquanto (as suas ferramentas não produzem uma comparação por ficheiro de forma barata) candidatos — para o mesmo tratamento.

**Fechar a fase na v4.0 (LTS = mais apertado que antes, não "volta ao normal")**

1. Na dica `release/v4.0.0` pura: `npm run quality:headroom --json` para o registo, então `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, cada portão de verificação de tipo `--update` — cada linha de base cai para o valor medido.
2. Apague `_policy` do `quality-baseline.json` (rearma `--require-tighten` e o banco nocturno), reponha `THRESHOLD = 36` (ou superior) no `check-openapi-coverage.mjs`.
3. Aperte para além da medida onde a modularização valeu a pena: tamanho do ficheiro `cap` de volta para 1000 (ou 800), pisos de cobertura + 5, exportações mortas 0 para os pacotes modularizados.

## Baseline do ratchet (`quality-baseline.json`)

O motor do ratchet (`scripts/quality/check-quality-ratchet.mjs`) lê `quality-baseline.json`
e compara-o com o `quality-metrics.json` recolhido recentemente. Qualquer métrica que regrida
para além do respetivo epsilon faz falhar a compilação. Em `ci.yml`, o motor é executado duas vezes,
em subconjuntos disjuntos do baseline: `--only coverage.` em `test-coverage` e `--except coverage.` em
`quality-gate` (consulte
[O ratchet da cobertura é executado em `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Métricas atualmente monitorizadas:

| Métrica               | Direção | Significado                                      |
| --------------------- | ------- | ------------------------------------------------ |
| `eslintWarnings`      | `down`  | A contagem de avisos do ESLint não pode aumentar |
| `coverage.statements` | `up`    | A cobertura de instruções não pode diminuir      |
| `coverage.lines`      | `up`    | A cobertura de linhas não pode diminuir          |
| `coverage.functions`  | `up`    | A cobertura de funções não pode diminuir         |
| `coverage.branches`   | `up`    | A cobertura de ramificações não pode diminuir    |

Para atualizar o baseline após uma melhoria genuína:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

A opção `--update` escreve os valores medidos atuais em `quality-baseline.json`.
Registar uma melhoria é trabalho de lançamento/noturno, não de um PR de funcionalidade:
`--require-tighten` (Fase 6A.5) considera uma melhoria não registada como falha apenas no modo de
lançamento (push, agendamento, o PR de lançamento, execuções locais). Num PR de funcionalidade
(modo de gate `pr`), apresenta a melhoria como informação e passa; uma regressão falha em ambos
os modos. Durante a fase de velocidade, é apenas consultivo em todo o lado
(`_policy.requireTighten: false`). Consulte
[Ficheiros gerados e baselines derivados escritos no lançamento](#generated-files-and-derived-baselines-written-at-release).

### Ratchet do CodeQL: cadência de atualização e acionamento manual

**Âmbito.** Num pull request (`CODEQL_RATCHET_SCOPE: auto` em `ci.yml` → `quality-gate` e
`quality.yml` → `lint-guard`), o gate avalia aquilo que o PR introduz: os alertas CodeQL abertos da
própria análise do PR (`refs/pull/N/head`, no commit de topo) cujo número de alerta não esteja aberto
no branch base. Falha apenas quando o PR introduz pelo menos um alerta e a contagem base mais os
alertas introduzidos ultrapassa `metrics.codeqlAlerts.value`. Aguarda até
`CODEQL_RATCHET_WAIT_SECONDS` (900 em ambos os workflows; `--wait` tem precedência sobre este
valor), fazendo sondagens a cada 60 s, pela análise do head. Um erro 5xx é repetido uma vez. Sem
uma análise, ou perante outro erro da API, recorre ao âmbito de lançamento abaixo e indica-o no
registo. Quando a base já está acima do limite, o âmbito do PR apresenta uma anotação
`::warning` ("release over the CodeQL ceiling: N > M") na verificação do PR sem fazer o PR falhar.
Reproduza localmente um resultado de PR com
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Onde o âmbito de lançamento bloqueia.** O âmbito de lançamento contabiliza os alertas abertos do
branch predefinido face ao limite. Bloqueia apenas em pushes para `main`: `ci.yml` e `quality.yml`
são executados em push apenas para `main` e `omni-queue/**`, o passo tem `continue-on-error` num
candidato da omni-queue e o Release-Green regista-o como um item DRIFT, que nunca abre um base-red.
Assim, antes de `main`, um lançamento acima do limite não bloqueia nada: dois PRs que adicionem
cada um um alerta a uma base com 5 passam ambos, e o lançamento chega a 7 sem uma verificação
vermelha, apenas com o `::warning` nos PRs posteriores. O
`validate-release-green.mjs --codeql-hard` opcional (desativado por predefinição; uma decisão do
responsável) torna HARD uma contagem medida acima do limite, abrindo o problema base-red que
impede os merges. Uma medição ignorada permanece DRIFT. Ativá-lo em
`nightly-release-green.yml` também requer `security-events: read` e `GH_TOKEN` no passo de validação.
Sem estes elementos, o ratchet é ignorado e o item indica "not measured".

O âmbito de lançamento lê o **estado do repositório, atualizado segundo um agendamento — não por PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` indica
`state: configured`, `schedule: weekly`: a análise da configuração predefinida do GitHub, não uma
análise por push. Consequência: depois de um PR que **CORRIGE** alertas ser integrado, o âmbito de
lançamento continua a ler a contagem antiga e mais elevada até à execução da análise agendada
seguinte. Os PRs abertos são avaliados no âmbito de PR, pelo que a contagem de lançamento
desatualizada já não os torna vermelhos.

**Atualização manual**: `gh workflow run codeql.yml --ref release/vX.Y.Z` executa novamente a
análise e republica os alertas em poucos minutos. Leia primeiro `.github/workflows/codeql.yml` —
o respetivo cabeçalho explica que é apenas `workflow_dispatch` **porque entra em conflito com a
"configuração predefinida" do GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Restaurar os acionadores `push`/`pull_request`/
`schedule` requer primeiro uma **ação do responsável**: Settings → Code security →
CodeQL: Default → Advanced. Não adicione um acionador `schedule:` sem essa alteração — apenas
produzirá execuções falhadas.

**Aperte o baseline depois de a contagem diminuir** — `node scripts/check/check-codeql-ratchet.mjs
--update` escreve a nova contagem medida em `quality-baseline.json` →
`metrics.codeqlAlerts.value`, para que o ratchet não permita silenciosamente uma regressão de volta
ao limite antigo. Exemplo prático (2026-09-02/03): o PR #12502 corrigiu 7 alertas reais
(13 → 6 abertos medidos); o PR #12530 apertou o baseline congelado de 11 → 6 para corresponder;
os 6 restantes foram depois rejeitados, com uma justificação por alerta, até chegar a 0 abertos.

**As rejeições são uma decisão do operador (Regra Rígida #14)** — nunca rejeite um alerta CodeQL
sem registar a justificação técnica no comentário da rejeição: `won't fix` para um requisito do
protocolo upstream, `used in tests` para um fixture de teste, `false positive` para um falso positivo
que o CodeQL não consegue detetar (precedente:
`docs/security/ERROR_SANITIZATION.md`).

---

## Política de Repetição de Testes (WS5.4, v3.8.49)

A repetição é específica de cada runner, nunca uma regra global — uma repetição global transforma regressões reais
em falhas intermitentes invisíveis:

| Runner           | Política                                                                                                                                 | Motivo                                                                                                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` apenas em CI, com `trace: on-first-retry`                                                                                   | A temporização do browser/rede é genuinamente não determinística; qualquer repetição com um trace transforma uma falha intermitente num artefacto diagnosticável |
| Vitest           | NÃO existe repetição global. Um teste comprovadamente instável recebe uma repetição explícita por teste (visível no diff, revista no PR) | Mantém a lista de quarentena no repositório, nunca de forma opaca                                                                                                |
| node:test (unit) | NÃO repetir, nunca                                                                                                                       | Um teste unitário instável é um erro no teste — corrija-o, não o execute novamente                                                                               |

SLOs alvo assim que a telemetria de falhas intermitentes estiver disponível (WS5.2/5.3): <1% de taxa de falhas intermitentes por teste
(limiar de “corrigir agora”), ≥95% de taxa de aprovação por pipeline. Valores de referência da indústria —
recalibrar com base nas nossas próprias medições.

## Desvio dos limites progressivos ao nível da release (WS5.5, v3.8.49)

Quando um limite progressivo (tamanho de ficheiro, complexidade, avisos do eslint) regride na ponta PURA da release
— ou seja, a COMBINAÇÃO de merges causou a regressão e nenhum PR isolado a reproduz no
seu próprio branch — a correção cabe ao **responsável pela release, uma única vez, no
branch da release**: dar preferência à extração/refatorização; redefinir a baseline apenas com a entrada
de justificação documentada. Nunca transferir um desvio combinado para o PR de um colaborador e nunca
redefinir a baseline por PR (isso oculta regressões reais). Primeiro, fazer a distinção: reproduzir a
falha na ponta pura, numa worktree de teste, antes de assumir que foi causada pelo seu PR.

## Ficheiros gerados e baselines derivados (escritos na versão)

Plano 2026-11-13 ("números e textos derivados resolvidos apenas na versão"): uma PR de funcionalidade altera a
**origem** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, o catálogo de competências, o
catálogo do nível gratuito, uma nova especificação e2e. Não regenera os ficheiros calculados a partir dessa
origem, nem regista uma melhoria medida numa baseline. Esses ficheiros são reescritos uma vez, pela
atualização da versão (`release:refresh-derived`) ou por uma PR de atualização noturna. Antes disto, cada
PR irmã incluía a sua própria cópia regenerada e entrava em conflito com o merge seguinte (2026-11-13: 30
das 321 PRs abertas reescreveram `PROVIDER_REFERENCE.md`, 26–28 reescreveram os diagramas do README).

**A proteção.** `check:pr-derived-paths` (job `pr-test-policy`) faz falhar uma PR de funcionalidade que altere um
ficheiro de uma família em `config/quality/derived-paths/`:

| Família     | Ficheiros                                                                                                                                                                                                                                                             | Reescrito por                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; os doze SVGs gerados do README; `skills/*/references/**`; os ficheiros `SKILL.md` que não têm um bloco personalizado | `release:refresh-derived` (factos, docker-pulls), `node scripts/release/reach-facts.mjs` (noturno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                     | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Os responsáveis pela escrita (`release/v*`, `chore/derived-*` e `chore/bank-ratchet-*` para baselines) estão isentos; o
mesmo se aplica a uma PR que altere apenas uma família e os seus ficheiros associados (para `generated`: os scripts
do gerador, os respetivos testes, as entradas das competências de agente — `src/shared/constants/agentSkills.ts`, a
documentação `skills/**` escrita manualmente, `docs/openapi.yaml` — e `changelog.d/**`), por exemplo, uma alteração
do esquema principal com o respetivo SVG regenerado, ou uma correção de competências cujo teste leia os ficheiros
`SKILL.md` regenerados. Um `SKILL.md` com um bloco
`<!-- skill:custom-start -->` escrito manualmente não pertence à família: o seu bloco personalizado continua a
poder ser editado junto de uma funcionalidade.

A limpeza de órfãos também não é avaliada pelas famílias: uma PR pode eliminar
`docs/i18n/<locale>/<doc>` quando a base do merge tinha esse espelho e `<doc>` já não existe no estado final da PR, e
pode editar `.i18n-state.json` apenas para remover esses documentos de `sources`. A proteção lista esses ficheiros em
`orphan-cleanup`. Eliminar o espelho de um documento que ainda existe continua a ser uma violação: nenhum outro
pipeline acompanha esse estado, e os espelhos de `llm.txt` e `CHANGELOG.md` têm os seus próprios responsáveis pela
escrita.

**As verificações, por modo de gate** (`scripts/check/lib/gateMode.mjs`; auxiliar
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                                           |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | todas as competências têm de ser iguais ao resultado do gerador                                               | apenas as competências cujo texto gerado (fora do bloco personalizado) ou `references/` seja alterado pelo PR; caso contrário, `SKIP reason=pr-mode`                                                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | todos os SVG têm de ser iguais ao respetivo gerador; todas as especificações têm de ter uma entrada de tempos | apenas os artefactos alterados pelo PR; os restantes `SKIP reason=pr-mode`; sem base de diferenças → todos os artefactos são avaliados (falha fechada)                                                                                   |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | todos os SVG                                                                                                  | apenas um SVG que o PR altere, quando a base for resolvida; o checkout superficial de PR de `test-unit` não tem base, pelo que aí o teste é ignorado com `SKIP reason=base-unresolved` e `check:generated-artifacts` assume a comparação |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | todas as especificações têm de ter uma entrada                                                                | a mesma regra dos testes SVG (uma nova especificação é executada com o peso mediano)                                                                                                                                                     |
| `check-quality-ratchet.mjs --require-tighten`                               | uma melhoria não registada falha (exceto `_policy`)                                                           | a melhoria é comunicada, nunca falha; uma regressão continua a falhar                                                                                                                                                                    |

O modo de lançamento mantém as avaliações, os códigos de saída e as mensagens que estas verificações
tinham antes da divisão; no máximo, é adicionada uma linha, indicando o modo resolvido (`[agent-skills-sync] mode=release (auto: local run)`).
Os testes são ignorados através da opção `{ skip: releaseOnlyUnlessTouched(...) }` de node:test, que
`check:test-masking` lista num bloco apenas informativo (não é `.skip(` nem `{ skip: true }`, pelo que
não conta como uma ignorância forçada). `check:generated-artifacts` é executado quando a base é resolvível: no trabalho
`lint` (`fetch-depth: 0`), imediatamente depois de `check:agent-skills-sync`. Localmente,
`npm run check:generated-artifacts -- --mode=pr` mostra o que esse passo avalia num PR. A verificação
cruzada do total de fornecedores de `check:docs-counts` ("Provider reference total (doc vs live modules)") faz parte do
gate de contagens e segue os modos próprios desse gate.

Fora de uma família, propositadamente: ficheiros de políticas decididos por pessoas
(`gate-manifest.json`, as listas de permissões, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) e limites que
um PR de funcionalidade pode ter de editar em conjunto com o código (`quality-baseline.json` entradas de métricas, as
linhas de base de verificação de tipos/tamanho de ficheiros/complexidade, `eslint-suppressions.json` — reduzido pela execução de ESLint do pre-commit quando um PR corrige uma violação congelada). `src/i18n/routeNamespaces.generated.json` também é gerado, mas permanece nos PR de funcionalidade: a aplicação importa-o em tempo de execução, pelo que não pode esperar por uma atualização.

## Registar reduções dos limites progressivos — a direção descendente (#8584)

O mecanismo de limites progressivos é apenas parcialmente automático, e é a parte errada. **Aumentar** um limite é uma
edição manual de JSON que demora dez segundos e é a forma mais rápida de desbloquear um PR com falhas.
**Reduzir** um limite exige que alguém execute `--update` e faça commit do resultado — e, até
o job `bank-ratchet-shrinks` ser implementado, nenhum workflow o executava. A consequência medida
(2026-07-25): 18 ficheiros congelados já se encontravam no limite de 800 linhas para novos ficheiros ou abaixo dele, o pior
com 132× (`src/shared/validation/schemas.ts`, 19 linhas com um limite de 2,523); o
limite máximo de complexidade passou de `1794 → 2169` ao longo de ~37 notas de redefinição da baseline, com exatamente uma
redução (−1); e "apertar através de `--update` no próximo ciclo" foi escrito 31 vezes e cumprido
uma vez. Um limite que sobrevive ao código que o justificou transforma silenciosamente cada
decomposição concluída numa margem de crescimento para quem editar o ficheiro a seguir.

`nightly-release-green.yml` → o job **`bank-ratchet-shrinks`** fecha esse ciclo:

|            |                                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| Executa em | `schedule` (3×/dia) + `workflow_dispatch` — deliberadamente **não** em `push`                                |
| Mede       | o `release/vX.Y.Z` mais elevado, com a mesma resolução + proteção contra injeção de `release-green`          |
| Escreve    | `check:file-size --update` e `check:complexity-ratchets --update` (ambos apenas reduzem por definição)       |
| Verifica   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                     |
| Entrega    | um único PR sempre atualizado para o branch da release — atualizado à força, nunca repetido de forma abusiva |

O registo é feito em lote, em vez de a cada push, porque não tem requisitos de latência (uma redução
registada no prazo de 8h é aceitável), enquanto uma execução por merge reconstruiria repetidamente o branch do PR
durante campanhas de merge e incorreria sempre no custo de uma verificação completa do ESLint. A deteção continua a ocorrer no
push (`release-green`); apenas o registo é processado em lote.

### O verificador de segurança

O job escreve nas baselines sem supervisão, pelo que `verify-ratchet-bank.mjs` é o que torna
isso aceitável. Compara a árvore posterior a `--update` com `HEAD` e **aborta o job
antes de existir qualquer commit** — sem abrir qualquer PR — a menos que todas as alterações sejam uma das seguintes:

- uma entrada numérica `frozen` / `testFrozen` **reduzida** ou **removida**
- `complexity-baseline.json` → `count` **reduzido**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **reduzido**

Qualquer outra alteração falha: aumentar um número, adicionar uma entrada, alterar `cap`/`testCap` ou
eliminar/reescrever uma nota `_rebaseline_*` (essas notas constituem o registo de auditoria que explica por que motivo existe cada
limite máximo e são armazenadas no mesmo objeto `frozen` que as entradas dos ficheiros).
Um bot capaz de aumentar um limite seria claramente pior do que a situação atual. Proteção contra regressões:
`tests/unit/verify-ratchet-bank.test.ts`.

O job nunca faz push para `release/*` — uma pessoa faz o merge do PR, pelo que uma medição incorreta
não pode ser integrada sem revisão.

## Política de lista de permissões

Cada porta que não pode falhar violações pré-existentes utiliza uma lista de permissões congelada (por exemplo, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). A política é:

**Corrija a causa raiz; utilize a lista de permissões apenas quando a violação for pré-existente e não puder ser corrigida no mesmo PR.**

Ao adicionar uma entrada a uma lista de permissões:

1. Inclua um comentário com a justificação.
2. Faça referência ao problema de seguimento (por exemplo, `// #3498 — Phase 2 feature, not yet implemented`).
3. Remover a entrada no mesmo PR que corrige a violação — uma entrada obsoleta que já não suprime uma violação ativa é em si um defeito (6A.3 a aplicação obsoleta falhará no portão numa entrada órfã da lista de permissões, uma vez implementada).

Fazer** não** adicione entradas à lista de permissões para fazer com que os testes passem mais rapidamente. Um portão verde com uma lista de permissões crescente é uma falsa sensação de qualidade.

### Quando um portão falha no seu PR

1. **Leia a saída do portão com atenção** — informa exatamente qual o ficheiro ou símbolo que violou a regra.
2. **Corrigir a violação** — a maioria das portas são verificações determinísticas do sistema de ficheiros que passam assim que o código está correcto.
3. **Se a violação for pré-existente** (ou seja, não o introduziu, mas o portão agora cobre-o): adicione uma entrada na lista de permissões com um comentário de justificação e um problema de rastreio.
4. **Se o portão for um torniquete** (cobertura, avisos ESLint, duplicação, complexidade): a sua alteração piorou a métrica. Corrija o problema subjacente ou (raramente) execute `npm run quality:ratchet -- --update` se a alteração for intencional e a degradação da métrica for aceitável —, mas documente o motivo na descrição PR.
5. **Portões consultivos** (`continue-on-error: true`) são — informativos, não bloqueiam a fusão, mas aparecem no resumo CI. Corrija-os de qualquer forma.

---

## Adicionar uma Nova Verificação

1. Crie `scripts/check/check-<name>.mjs` (ou `.ts`). As verificações de políticas terminam com o código 0/1.
   As verificações de estilo incremental emitem uma métrica para `quality-metrics.json` através de `collect-metrics.mjs`.
2. Adicione `"check:<name>": "node scripts/check/check-<name>.mjs"` a `package.json`.
3. Integre-a em `.github/workflows/ci.yml` no job adequado
   (política → `lint` ou `docs-sync-strict`; incremental → `quality-gate`).
4. Se tiver uma lista de permissões, aplique `reportStaleEntries()` de
   `scripts/check/lib/allowlist.mjs` para que as entradas obsoletas sejam detetadas automaticamente.
5. Escreva um teste em `tests/unit/build/` que abranja a lógica de deteção da verificação.
6. Atualize este documento (adicione uma linha à tabela do job relevante).

---

## Ferramentas para agentes: LSP integrado no ciclo (opcional)

Para além das verificações de CI, o OmniRoute inclui uma estrutura `agent-lsp` **opcional**
(um `.mcp.json` ao nível do projeto, Fase 7 Tarefa 15). Crie `.mcp.json`
para disponibilizar um servidor de linguagem TypeScript aos agentes de programação, para que estes resolvam símbolos /
diagnósticos **antes** de escreverem código — um complemento de compilação antes da validação para
`typecheck:core`, que elimina na origem os erros de «símbolo inventado». Intencionalmente,
não é carregado de forma automática (cabe-lhe escolher e verificar a ponte MCP↔LSP); uma entrada inválida apenas regista um
erro de ligação e nunca interrompe as sessões.

---

## Backlog de racionalização (revisão de ROI — Fase 9 Onda 3)

Este inventário foi reconciliado com `ci.yml` em 2026-06-17 (a versão anterior omitia
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Uma revisão de ROI do conjunto reconciliado
identificou os seguintes candidatos à racionalização. **As fusões são alterações mecânicas de CI; as ativações/desativações/remoções são decisões de política reservadas ao operador.** Nada do que se segue foi ainda aplicado.

**Também não documentados acima** (consultivos, sinal fraco): o job `docs-lint`
(markdownlint + Vale, o job inteiro com `continue-on-error`) e os workflows autónomos de análise
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` está em
`quality-baseline.json`, mas não está ligado a um ratchet bloqueador em `ci.yml` — a métrica está
atualmente órfã.

### Fusão / deduplicação (mecânica, menor risco)

Cada candidato foi validado relativamente ao estado ativo dos gates em 2026-06-17 (confiar, mas verificar);
várias fusões «óbvias» acabaram por ocultar dívida e **não são substituições diretas limpas**.

- **`check:docs-sync` é executado duas vezes** — de forma autónoma no job `lint` e novamente dentro de `check:docs-all` (`docs-sync-strict`) e do hook pre-commit do husky. ✅ **CONCLUÍDO** — removida a invocação autónoma em `lint`.
- **Análise de CVE** — ❌ **NÃO é uma fusão limpa.** `audit:deps` bloqueia avisos de severidade alta e crítica (em execuções que não sejam de PR e em pull requests que alterem um manifesto de dependências) e auditorias incompletas em todos os cinco lockfiles. `check:vuln-ratchet` (osv) falha perante uma _regressão_ relativamente à baseline versionada e rejeita medições em falta quando necessário. Manter ambos para conservar o limiar de severidade fixo do npm, os comprovativos de auditoria independentes dos pacotes e a verificação da baseline do OSV.

### Exceções a avisos de dependências

`config/quality/dependency-audit-exceptions.json` contém os avisos que `audit:deps` e
`check:vuln-ratchet` colocam de lado enquanto não for possível aplicar uma correção (`scripts/lib/dependency-audit-exceptions.mjs`).
Uma entrada identifica um pacote abaixo de uma versão, os IDs GHSA abrangidos, os pais de desenvolvimento autorizados a
exigi-lo, um `expiresAt`, uma issue de acompanhamento e o motivo. Uma entrada só se aplica enquanto:

- todas as cópias do pacote abaixo da correção nesse lockfile tiverem `dev: true` e forem exigidas apenas pelos
  pais de desenvolvimento listados (um caminho de produção faz o gate falhar);
- o aviso estiver listado e não for crítico (um aviso novo ou crítico continua a bloquear);
- não tiver expirado e as versões mais recentes em `retireWhenLatest` ainda não dependerem da
  major corrigida.

Adicionar ou prolongar uma entrada é uma decisão do proprietário. Entrada atual: `tar` abaixo de 8.0.0 (#21921).

- **Deteção de ciclos** — ✅ **CONCLUÍDO** (#15159 G-01/G-02). O texto antigo aqui designava `check:cycles` como o gate «verde e selecionado» e justificava mantê-lo bloqueador porque `check:circular-deps` (dpdm) reportava 91 ciclos. Esse estado verde era um **falso verde**: `check:cycles` analisava 5 subdiretórios (450 ficheiros), correspondia apenas a `import|export … from` estáticos e descartava todos os especificadores `@/` e `@omniroute/open-sse/`, pelo que não conseguia detetar os ciclos de importação dinâmica + alias que dominavam o repositório. Corrigido: o gate percorre agora `src` + `open-sse` (5023 ficheiros), recolhe especificadores a partir da AST do TypeScript (por isso `import("…")` conta e `typeof import("…")` em posição de tipo não conta) e resolve `paths` do tsconfig. Deteta **14** ciclos, não 0. Como não é possível corrigir 14 ciclos preexistentes num PR do gate, `check:cycles` é agora um **ratchet** (`--ratchet`, teto `metrics.cycles.value = 14` em `quality-baseline.json`, `direction: down`) — bloqueia qualquer _regressão_ e a contagem só pode diminuir. O CI executa `npm run check:cycles:ratchet`. A redução gradual acompanha **A-01**. `check:circular-deps` (dpdm) mantém-se consultivo como segunda opinião mais abrangente.
- **Complexidade** — ✅ **CONCLUÍDO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): uma única passagem do ESLint, com contagens por ruleId para que as baselines ciclomática+max-lines e cognitiva permaneçam independentes; `check:complexity` / `check:cognitive-complexity` individuais permanecem disponíveis para `--update` local.
- **Anti-alucinação de `/api`** — ✅ **CONCLUÍDO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): um único inventário FS de `src/app/api`; openapi-routes + docs-symbols continuam a reportar de forma independente; os comandos individuais permanecem disponíveis para execuções locais.
- **`check:node-runtime` é executado em 11 jobs** — ⚠️ **ROI baixo.** Cada um é um runner separado e a verificação demora <1s; a poupança total é de ~10s, em troca da perda de uma proteção barata por job. Não vale a perturbação.
- **`typecheck:noimplicit:core` no CI lint** — ✅ **removido do job lint** (era consultivo, com `continue-on-error`); a superfície de tipos bloqueadora é `typecheck:core` + `check:type-coverage`. O script local foi mantido.

### Ativar / decidir (política do operador)

- `check:openapi-security-tiers` (consultivo) — ❌ **NÃO pode ser ativado de forma limpa.** Termina com 0, mas avisa que várias rotas `traffic-inspector` sob `LOCAL_ONLY_API_PREFIXES` não têm a anotação `x-loopback-only: true`. Para o impor, é necessário adicionar primeiro essas anotações a `openapi.yaml`.
- `typecheck:noimplicit:core` (consultivo) — em grande parte absorvido pelo ratchet bloqueador de `check:type-coverage`. Convertê-lo num ratchet ou remover a segunda passagem redundante do `tsc`.
- `test:vitest:ui` (agora **bloqueador**) — as falhas preexistentes estão explicitamente excluídas em `vitest.config.ts`, com comentários de acompanhamento `// #8618`; novas falhas fazem o job falhar.
- `check:secrets` (gitleaks, ratchet bloqueador congelado em 3 falsos positivos documentados) — permitir os 3 para chegar a 0 ou despromovê-lo a consultivo. Sobrepõe-se ao secret-scanning nativo do GitHub + `check:public-creds`.
- `check:pr-evidence` (bloqueador, pesquisa prosa no corpo do PR) — risco elevado de falsos positivos; se for removido, enfraquece a aplicação da Regra Rígida #18, pelo que esta é uma decisão de política genuína.
- `semgrep` (autónomo consultivo) — sobrepõe-se ao CodeQL nas famílias OWASP; ligar a sua baseline a um ratchet ou removê-lo.

---

## Documentação Relacionada

- Supply chain (proveniência, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### porta de paridade com conjunto de chaves `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabalho `i18n-ui-coverage`). Compara o conjunto de chaves folha de cada `src/i18n/messages/<locale>.json` com `en.json` e falha em qualquer folha em falta ou extra, independentemente do momento em que a chave foi adicionada. Os espaços reservados `__MISSING__:` contam como presentes (o seu conteúdo é da conta do portão de proporção). É o complemento absoluto dos dois portões diff-based/percentage : `check-ui-keys-coverage` impõe um limite mínimo de 80% por localidade (43 chaves em falta de ~ 13.000 ainda lêem 99,7%) e `check-new-key-coverage` julga apenas as chaves que um PR adiciona a `en.json`. Um lote de localidade é gerado a partir do `en.json` do dia em que a sua ramificação é cortada e é traduzido por dias enquanto a base continua a adicionar chaves; o lote PR não acrescenta nenhuma chave em si, pelo que ambos os irmãos permaneceram em silêncio quando o lote 1 (#13044) obteve menos 43 chaves em nove localizações e o lote 2 (#13660) menos 10 chaves em oito (2026-09-15). Corrija um vermelho com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; uma folha `extra` significa que a fonte a descartou — `sync-ui-keys` a descarta (`--prune-extra`, o padrão). relatórios `--warn` sem falhar. `--catalog=cli` executa a mesma comparação sobre `bin/cli/locales` (`npm run i18n:check-keys:cli`); ambas as etapas residem no trabalho `i18n-ui-coverage`. A verificação absoluta é apenas no modo de lançamento: um recurso PR vê `SKIP reason=pr-mode` e a correção é executada na atualização de lançamento ou numa onda de tradução, nunca num recurso PR; um PR que altere os catálogos de localidade tem cada um deles julgado em relação à base de fusão (consulte "Dois modos" em job `i18n-ui-coverage`).

#### porta i18n de nova chave `check-new-key-coverage` —

Irmão de `check-ui-value-drift`. Aquele captura um valor inglês que foi** reescrito** enquanto as suas traduções foram deixadas para trás; este pega numa chave inglesa que foi** adicionado** enquanto alguns locais nunca o receberam.

`check-ui-keys-coverage` não consegue ver esta classe: impõe uma percentagem mínima por localidade, e onze chaves em falta de ~ 13.000 deixam a cobertura a 99,9%. Uma percentagem por idioma não pode expressar "este recurso enviado sem tradução" — um recurso inteiro pode chegar a uma nova localidade sem texto e nunca mover o número.

O incidente que codifica: a Fase 3 do Orchestration Canvas traduziu as suas onze chaves nas 42 localizações que existiam na altura. Horas depois, o lote na língua da UE (#13044) levou o repositório a 51 localidades, e os nove recém-chegados (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nunca os receberam. `deepMergeFallback` substitui o inglês por uma chave em falta, pelo que o modo de falha foi UI não traduzido em vez de UI — real em branco e silencioso por construção.

Como o seu irmão é** ciente de diferenças** , comparando o inglês na base de fusão com a árvore de trabalho, de modo a que as lacunas pré-existentes permaneçam congeladas e o portão não necessite de migração para ser ativado.

**Um marcador `__MISSING__:<english>` não o satisfaz (desde 17/09/2026).** Costumava ser o adiamento documentado — o tempo de execução volta para corrigir o inglês — até oito recursos PRs em 16/09/2026 adicionaram 61 chaves e carimbaram o marcador em todos os 65 locais em vez de traduzir: este portão aceitou cada um, nada bloqueou o PRs, e o portão de taxa de tradução real de bloqueio então falhou na dica de liberação para todos (pt-BR 3,2% > 2,5% + 0,5). Um marcador é agora julgado como uma tradução em falta. Modo de libertação apenas desde 13/11/2026: um recurso PR vê `SKIP reason=pr-mode`, e no lançamento PR (`BASE_REF=origin/main`) o portão julga cada chave que o ciclo adicionou. Corrija um vermelho na actualização da versão ou uma onda de tradução com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ou todas as localizações em paralelo com `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, recusa-se a iniciar sem o `OMNIROUTE_TRANSLATION_*` env). Uma chave que deve permanecer em inglês (um nome product/engine/flag fixado) pertence a `scripts/i18n/untranslatable-keys.json`, nunca atrás de um marcador. `vi` proíbe completamente os marcadores (`tests/unit/i18n-vi-completeness.test.ts`).

#### portão de teste estacionado `check-vitest-exclusions` —

Um ficheiro na lista `exclude` do `vitest.config.ts` é um teste que não é executado e parece uma cobertura para quem lê a árvore. Sessenta e dois ficheiros foram acumulados por trás do comentário `// #8618 — pre-existing failure; remove this exclusion when fixed`. O problema #8618 foi encerrado em 11/08/2026, enquanto a lista rastreada cresceu de 45 entradas para 62, cada nova herdando um comentário apontando para um problema morto. Quando a lista foi finalmente medida ficheiro a ficheiro (#13204),** 51 dos 62 foram aprovados na árvore atual sem alteração de origem** .

A porta exige que cada eliminação que resolva um ficheiro real (a) nomeie um problema de rastreio e (b) apareça em `config/quality/vitest-exclusions.json` com o seu estado medido, pelo que adicionar uma é uma comparação revisável num ficheiro dedicado, em vez de mais uma linha numa matriz de 60 entradas. Deliberadamente não volta a executar os testes excluídos — que custam ~ 10 minutos e pertencem a um trabalho periódico; os registos de inventário quando cada um foi medido pela última vez.

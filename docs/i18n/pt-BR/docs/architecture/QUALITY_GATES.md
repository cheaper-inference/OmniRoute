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

## Inventário de gates e perfis de execução

### Admissão de candidatos

Os workflows de CI e Quality Gates emitem cada um um veredito estável: `Gate / CI` e
`Gate / Quality`. A política de admissão versionada enumera cada job upstream como obrigatório ou
recomendado. Um job obrigatório aplicável deve ter sucesso: resultados ausentes,
cancelados, ignorados, pendentes e desconhecidos não podem estabelecer PASS. Uma classificação válida
somente de documentação ou somente de catálogo pode tornar uma lane de código inaplicável;
uma PR sem código passa a dever o job `test-doc-pinned` (condição `pr-without-code`) em vez disso;
uma PR em rascunho não é um candidato aceito. Um rótulo `hotfix` não dispensa evidências.

Ambos os workflows abrangem PRs para branches main/release, pushes para `main`, dispatch manual
e eventos de merge-group. Pushes, dispatches e merge-groups executam a seleção completa.
Pushes para `release/**` não os iniciam (2026-10-18): cada alteração já executou a matriz em sua PR
e a combinação mesclada é responsabilidade do Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forks e merge groups usam runners hospedados para jobs que, de outra forma, selecionariam runners
self-hosted; a capacidade hospedada suficiente deve ser verificada antes do rollout.

Uma PR comum executa a seleção rápida. As lanes `full-code` da política de admissão
(artefato do pacote, smoke do Electron, Bun SQLite, clientes de ecossistema e de protocolo)
são executadas somente em um rascunho de fila do Mergify ou em uma execução completa:
`gh workflow run ci.yml --ref <branch>`. A suíte de integração (`test-integration`, dois
shards) deixou essas lanes em 2026-11-28 e é executada em toda PR de código pronta: enquanto era
executada somente no lote da omni-queue, uma PR que quebrasse um teste de integração ficava verde
sozinha e vermelha no lote.

O E2E de navegador (`test-e2e`, nove shards, condição `e2e-surface`) deixou essas lanes em 2026-11-29 pelo
mesmo motivo: #21442 alterou um modal do dashboard, ignorou o E2E em seu próprio CI e falhou uma
especificação no lote da omni-queue. Uma execução completa ainda o executa para todo diff com
código que não seja somente testes. Uma PR pronta o executa, e `Gate / CI` o exige, quando o diff
toca a superfície de E2E; as outras PRs o ignoram. A superfície é uma saída de classificador,
`e2eSurface` (`touchesE2eSurface()` em `scripts/quality/classify-pr-changes.mjs`), lida tanto pelo
`if` do job quanto pela condição de admissão. Ela lê o que a PR altera sobre a ponta da base: os
arquivos do commit de merge que a execução verifica, comparados ao primeiro pai
(`scripts/quality/pr-merge-files.mjs`, passado com `--e2e-surface-from`). Os outros flags leem
`base.sha..head.sha`, e, em uma PR atrasada em relação à base, esse diff também lista, invertido,
o que a base alterou desde o ponto de ramificação (#21344, 103 commits atrás: 333 arquivos contra 8).
Quando a lista do commit de merge não pode ser lida, `e2eSurface` é `true`. A superfície:

- a interface: o domínio de alteração `ui` (`src/app/(dashboard)/**` e
  `src/shared/components/**`), o restante de `src/app/**` sem `src/app/api/**` e sem os
  route handlers (as páginas fora do dashboard, os layouts, `globals.css`, as páginas de
  erro) e o kit incluído no fornecedor `packages/ui-kit/**`, em cada caso sem seus testes e
  documentos;
- as entradas pelas quais toda página passa: `src/proxy.ts` e `src/server/authz/**` (o pipeline
  de authz decide o acesso a toda página, incluindo o caminho para `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (um aumento de `next`, `react` ou `@playwright/test`
  altera o app ou o próprio runner da suíte), `src/i18n/request.ts` e
  `src/i18n/routeNamespaces.generated.json`, sem seus testes e documentos;
- os próprios arquivos da suíte: `tests/e2e/**` sem os arquivos `*.test.*` presentes nele
  (`ecosystem`, `protocol-clients` e `system-failover` pertencem a outros jobs; o `testMatch` do
  Playwright é `**/*.spec.ts`, portanto o que conta são as specs e os módulos ao lado delas que
  elas importam), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (o servidor que o
  Playwright inicia).

Deixados de fora propositalmente, para que uma PR desse tipo ainda atenda primeiro às specs de E2E
no lote da omni-queue:

- somente `package.json`: seus scripts mudam com frequência e não alteram o app (um aumento de
  dependência também altera `package-lock.json`, que conta);
- `public/**`: arquivos estáticos que o servidor disponibiliza como estão;
- `src/i18n/messages/**`: um diff somente de catálogo não é código, portanto o build necessário
  pelo job de E2E não é executado para ele, e a onda de tradução pertence ao release;
- hooks e stores compartilhados fora desses caminhos: nenhum prefixo de caminho os delimita sem um
  grafo de importações;
- código de backend: `src/app/api/**` e todo route handler do Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) em qualquer outro local sob `src/app/**`, como
  `src/app/a2a/route.ts` e `src/app/healthz/route.ts`. Um handler sob `src/app/(dashboard)/**`
  continua no domínio `ui`.

As PRs que devem executar os nove shards antes de `Gate / CI` por causa dessa condição, além das PRs
de funcionalidade na superfície:

- a PR de release para `main`, assim que sair do rascunho: seu commit de merge contém todo o ciclo;
- as PRs de sincronização (`main` na próxima `release/vX.Y.Z`) cujo merge traz um arquivo de
  interface ou uma das entradas acima;
- a PR do robô de `chore/derived-refresh` quando altera `config/quality/e2e-timings.json`.

Cada recibo JSON identifica o SHA verificado, a execução do workflow e a tentativa.
A CLI rejeita uma incompatibilidade entre o SHA do checkout e o SHA do evento. Os testes de workflow
vinculam a participação na política à lista `needs` do job de veredito, para que uma lane nova ou
removida não possa desaparecer silenciosamente. Os recibos abrangem seu próprio workflow, não
publicação, implantação ou os componentes internos de um scanner recomendatório existente. Ativar
ambos os nomes de verificação nas regras de branch é uma alteração administrativa separada; adicionar
esses jobs, por si só, não protege uma branch.

### Fila de merge

> **2026-11-19: a fila de merge do Mergify foi aposentada** (decisão do proprietário). `.mergify.yml` não
> define mais uma fila e recusa os comandos do Mergify que fazem merge ou reescrevem um pull request.
> Os PRs de release são mesclados manualmente sob o ruleset do repositório "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) até que o omni-queue seja executado em modo ativo, e pelo
> omni-queue depois disso ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). O tratamento de rascunhos do Mergify pelos
> workflows descrito abaixo ainda está em `ci.yml` e `quality.yml`, mas nenhum rascunho do Mergify é mais aberto.

O rótulo `queue` envia um PR para a fila do Mergify (`.mergify.yml`). O Mergify abre um PR de rascunho em
uma branch `mergify/merge-queue/`, o CI executa a seleção completa nela, e o PR original é mesclado
quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` são aprovados.

Após uma remoção da fila, um push nem sempre coloca o PR novamente na fila. Comente `@mergifyio queue` nele.

### Edições do título/corpo do PR e redirecionamentos

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` escutam o evento `edited` de `pull_request`,
que o GitHub envia para duas coisas diferentes:

- **Uma alteração da base** (um redirecionamento, como em todo congelamento de release). O evento contém
  `changes.base`. A execução valida o head na nova base exatamente como em um `synchronize`, no grupo
  de concorrência compartilhado, cancelando assim a execução obsoleta na base antiga.
- **Uma edição do título ou do corpo** (`changes.title` ou `changes.body`, sem `changes.base`). Os bots fazem
  várias por pull request: o Mergify grava o resumo da fila em seus rascunhos, o CodeRabbit grava seu
  resumo e o aplicativo Blacksmith grava seu rodapé. Essa execução recebe seu próprio grupo de concorrência
  (`-metadata-edit-<run_id>`), portanto não pode cancelar a execução real no mesmo head, e todos os jobs são
  ignorados, incluindo `Merge integrity`. A execução termina com `skipped`.

Um evento `edited` que não nomeie nenhuma alteração executa tudo.

Um job ignorado recebe o nome de sua expressão `name:` não avaliada, portanto cada job cuja verificação um
consumidor lê pelo nome (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) tem um nome definido por expressão. O job ignorado de uma execução de edição
então nunca assume o nome exigido, e a verificação da execução real continua sendo a mais recente com esse
nome para as regras da branch, o Mergify e o omni-queue. Uma verificação ignorada com o nome exigido seria
interpretada como aprovada pelas regras da branch e como reprovada pelo Mergify, o que retirou o #18961 da
fila em uma ocasião (2026-11-04). O omni-queue não permite que uma execução concluída como `skipped` substitua
as execuções reais nesse head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
O contrato é fixado por `tests/unit/ci-mergify-candidate.test.mjs` e
`tests/unit/merge-queue/workflows.test.mjs`.

### Evidências retidas no redutor de aceitação

`scripts/quality/validate-release-acceptance.mjs` reduz um plano fornecido e seus manifestos; ele não
estabelece que o plano abrange o pipeline completo de release. Seus relatórios definem explicitamente
`releaseAcceptance: false`, mesmo quando esse plano é `VERIFIED`. O workflow `release-acceptance.yml` ainda
usa fixtures de sombra, não recibos reais de build, pacote, inicialização ou promoção.

A CLI exige `--evidence-root` para verificar evidências retidas. Os arquivos são resolvidos como
`<evidence-root>/<artifact_id>/<member>` e têm hash calculado como SHA-256. Um registro PASS sem evidência,
um arquivo ausente ou alterado, um caminho inseguro ou um link simbólico impede a verificação. Arquivos
ausentes não equivalem a logs vazios bem-sucedidos. As verificações existentes de SHA/execução/tentativa
continuam independentes: bytes correspondentes não podem resgatar um recibo obsoleto. A integridade do
arquivo não é prova de autenticidade da execução nem de promoção do artefato.

### Inventário da verificação estática

O inventário versionado de aliases do npm e a associação à verificação estática estão em
`config/quality/gate-manifest.json`. Execute `npm run check:gate-manifest` para validar os nomes dos
scripts e os comandos exatos em relação a `package.json`; adições, remoções e alterações de comandos
fazem o hook local e os jobs de classificação de alterações no CI falharem.
Um alias não é um job de workflow, uma instância de matriz nem um caso de teste: essas contagens não
devem ser apresentadas como intercambiáveis.

Use `npm run quality:scan -- --list` ou `npm run quality:scan:fast -- --list`
para inspecionar os aliases selecionados sem executá-los. O executor chama o ponto de entrada do npm,
portanto seu runtime (incluindo Bun quando configurado) é preservado.
O manifesto registra os aliases fora desses perfis como invocados separadamente, e os comandos de
manutenção são proibidos nos perfis de verificação somente leitura.

Esses perfis abrangem apenas a verificação estática. Eles não certificam os testes do produto,
a cobertura, o empacotamento, as verificações externas nem a aceitação completa de release de um candidato.
A admissão do workflow usa o `config/quality/admission-policy.json` vinculado e
`scripts/quality/admission-verdict.mjs`. Os perfis do observador de release permanecem separados;
inspecione suas verificações e seus recibos aplicáveis de forma independente. Os comandos estáticos do
observador completo são declarados em `config/quality/release-green-static-profile.json`, incluindo
`audit:deps`, a seleção de testes de mutação e as verificações de tradução. O carregador valida os
comandos npm em relação a `package.json` e às declarações modeladas de CI/Quality; ele rejeita alterações
em vez de executar tokens do shell como argumentos. A saída obrigatória SKIP/INCOMPLETE do verificador
não pode estabelecer PASS. O perfil registra suas exclusões externas e não substitui a cobertura hospedada,
as matrizes de testes, as evidências de pacote ou de implantação. O inventário textual abaixo é uma
referência, não uma prova de que um gate realmente foi executado.

Os scripts ficam em `scripts/check/` (gates de política) e `scripts/quality/` (mecanismo de ratchet).
A fonte de verdade do CI é `.github/workflows/ci.yml`.

### Caminho rápido para PRs de release (`quality.yml`)

`.github/workflows/quality.yml` complementa o CI em PRs e pushes para `main`/release,
dispatch e grupos de merge. Os PRs usam verificações rápidas filtradas por caminho. A build duplicada
permanentemente desabilitada foi removida; as verificações reais de build/package/boot permanecem no CI.
A suíte de testes unitários e o Vitest são executados somente no CI (`Unit Tests (N/16)` e `Vitest`).

| Job                                              | Escopo                                                                                                                                                  | Bloqueante           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | PRs de documentação/código; referências da documentação da API e docs-all                                                                               | Sim                  |
| `Fast Quality Gates`                             | PRs de código; verificações estáticas que nenhum job de ci.yml executa, ratchets de código novo, ratchet do TS7, testes irmãos esquecidos (informativo) | Sim                  |
| `Impacted unit tests (TIA shadow)`               | PRs de código; os testes unitários impactados pela alteração, como evidência para #8084 (fora de `Gate / Quality`)                                      | Não                  |
| `Merge integrity (changelog + generated skills)` | PRs não rascunho; sincronização do changelog e das skills geradas                                                                                       | Sim, incluindo forks |

#### Relatório de testes irmãos esquecidos

`npm run check:forgotten-sibling-tests` é executado como uma etapa informativa de `Fast Quality Gates` e reutiliza
o resolvedor de imports por trás do mapa de impacto dos testes.
Para cada módulo de produção alterado, ele relata cadeias determinísticas de
`changed module/symbol -> static consumer -> candidate sibling test` quando o teste candidato
não está presente no diff do pull request. O resumo em Markdown e o resultado em JSON são mantidos como
o artefato de workflow `forgotten-sibling-tests` para calibração antes de qualquer rollout bloqueante.

As reexportações de barrel e os imports dinâmicos são apenas diagnósticos de resolução; eles nunca criam uma
constatação bloqueante. As exceções revisadas ficam em
`config/quality/forgotten-sibling-allowlist.json`. Cada entrada deve nomear o consumidor e o teste candidato,
fornecer uma justificativa específica e incluir um link para um issue ou pull request do GitHub. Entradas malformadas
falham de forma segura. As exceções não podem suprimir um teste candidato excluído nem um diff que adicione `.skip`/`.todo`;
o enfraquecimento de asserções e outras formas de mascaramento continuam sob responsabilidade do gate
independentemente bloqueante `check:test-masking`.

### Tarefa: `lint`

É executado para alterações de código em PRs admitidos para `main` ou `release/**`. Bloqueia o merge em caso de falha.

| Script (`npm run ...`)            | Valida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bloqueante                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | A versão do Node.js está dentro do intervalo compatível                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:cycles`                    | Importações circulares em todo o `src/` + `open-sse/` (baseado em AST, com os `paths` do tsconfig resolvidos). A execução direta sempre retorna o código 1 quando existe qualquer ciclo (falha fechada desde #15281) e lista os SCCs. `check:cycles:ratchet` (o que o CI executa) bloqueia quando a contagem excede o limite `metrics.cycles` em `quality-baseline.json` — atualmente 14, `direction: down`, portanto só pode diminuir (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim (ratchet)                              |
| `check:boundary`                  | Acoplamento `open-sse → src`: importações exclusivas de arquivo para arquivo do mecanismo para o aplicativo (`scripts/quality/measure-boundary.mjs`; a lista de arestas é o backlog de remediação da divisão de núcleo/módulo v4). A execução direta gera um relatório consultivo (igual a `quality:boundary`). `check:boundary:ratchet` (o que o CI executa, também no loop de ratchet dos fast-gates de `quality.yml`) bloqueia quando a contagem excede o limite `metrics.boundaryOpenSseToSrc` em `quality-baseline.json` — definido inicialmente como 771, conforme medido, `direction: down`; `--update` apenas o reduz; relativo à base em PRs (`--base-ref`, veja abaixo)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim (ratchet)                              |
| `check:route-validation:t06`      | Esquemas Zod presentes em todas as rotas (política do nível 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sim                                        |
| `check:any-budget:t11`            | A contagem de `@ts-expect-error // any` não excede o orçamento (catraca do Tier 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:provider-consistency`      | Todo provedor em `providers.ts` tem uma entrada correspondente em `providerRegistry.ts` (e vice-versa, dentro da lista de permissões)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:model-lifecycle`           | As três tabelas de roteamento mantidas manualmente permanecem consistentes com o snapshot de ciclo de vida versionado (#11503): `FITNESS_TABLE` (`taskFitness.ts`) não atribui pontuação a nenhum id aposentado que `REGISTRY` possa rotear; todo destino de `BUILT_IN_ALIASES` está presente em `REGISTRY` e ausente do snapshot de ids aposentados; todo id aposentado que ainda esteja em `REGISTRY` é encaminhado ou listado em `allowedRetiredInCatalog`; e nenhuma origem ou destino de `DEFAULT_DEGRADATION_MAP` aparece como aposentado nesse snapshot. Isso não comprova que um modelo esteja sendo atendido atualmente por um upstream ativo. Offline — compara com `config/quality/model-lifecycle.json`, atualizado manualmente com `npm run quality:refresh-model-lifecycle` (rede; não integrado ao CI). `allowedRetiredInCatalog` é um mecanismo de redução progressiva: adicione uma entrada somente com uma issue de acompanhamento.                                                                                                                                                                                                                                 | Sim                                        |
| `check:fetch-targets`             | Todo `fetch("/api/...")` em `src/` do lado do cliente resolve para um `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:deps`                      | Todas as dependências que podem ser instaladas com `npm install` em todos os `package.json` do repositório estão em `dependency-allowlist.json`; novos pacotes sem versão fixada ou com slopsquatting são sinalizados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `audit:deps`                      | Auditoria do npm de todos os cinco lockfiles independentes (raiz, Electron, plugins do OpenCode v1/v2 e provedor). Avisos de alta e crítica gravidade bloqueiam uma pull request que altere um `package.json` ou `package-lock.json` dessas raízes, e toda execução que não seja uma pull request (a execução noturna Release-Green abre uma base-red); as demais pull requests recebem um aviso. Exceções revisadas e com expiração em `config/quality/dependency-audit-exceptions.json` (compartilhadas com `check:vuln-ratchet`) podem abranger avisos listados e não críticos de um pacote usado somente em desenvolvimento; consulte "Exceções de avisos de dependências" abaixo. Auditorias ausentes ou com falha são INCOMPLETE e bloqueiam. Hashes de lock por escopo e relatórios são retidos.                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:lockfile`                  | Integridade do `package-lock.json` — registro https, hashes de integridade, sem substituições de host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:licenses`                  | Lista de permissões de licenças SPDX para dependências de produção                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:tracked-artifacts`         | Nenhum artefato de compilação / symlinks de `node_modules` confirmados (também executado no husky pre-commit; pre-push é intencionalmente leve — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:ai-attribution`            | Nenhum trailer `Co-Authored-By` de IA/bot ou rodapé de geração por IA nos commits, no título ou no corpo do PR — Hard Rule #16 (no loop de fast-gates de `quality.yml` para PR→`release/**` — lê o payload do evento, não faz nada fora de PRs — e uma etapa exclusiva de PR no lint de `ci.yml` para PR→`main`; também no hook `commit-msg` do husky; coautores humanos permitidos; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:vitest-exclusions`         | Toda exclusão do Vitest nomeia uma issue de acompanhamento e aparece em `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:file-size`                 | Os arquivos-fonte (`.ts`/`.tsx` em `src/`, `open-sse/`, `electron/`, `bin/`) permanecem dentro de `cap` e os arquivos de teste (`*.test.ts(x)`) dentro de `testCap`; os arquivos congelados em `file-size-baseline.json` (`frozen` / `testFrozen`) não devem crescer além do tamanho registrado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:error-helper`              | Error responses in executors/handlers use `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:migration-numbering`       | Migration file names: the old `001`–`241` series is frozen and new files are `YYYYMMDDHHMMSS_<description>.sql`. Against the PR base it rejects a removed migration, a renamed one without a compatibility entry, and an out-of-order or edited one whose final schema does not commute. Also runs in the husky pre-commit hook when the commit stages a file under `src/lib/db/migrations/` (names, duplicates and the frozen series only; the comparison with the base stays in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:public-creds`              | No literal OAuth `client_id`/`client_secret` or Firebase Web keys outside `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sim                                        |
| `check:db-rules`                  | No raw SQL outside `src/lib/db/` modules; no barrel-imports from `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:known-symbols`             | Provider executors, routing strategies, and translators registered in their dispatch tables match the files on disk — no orphaned or undeclared symbols                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:route-guard-membership`    | Every route that spawns a child process is classified by `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `check:test-discovery`            | Todos os arquivos `*.test.ts` / `*.spec.ts` no repositório são coletados por pelo menos um executor de testes (ratchet: a lista de órfãos em `test-discovery-baseline.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:test-tla-order`            | Nenhum arquivo `node:test` em `tests/unit` registra um teste, encontra um `await` no nível superior e, em seguida, registra mais testes (#18045; ratchet: `test-tla-order-allowlist.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim                                        |
| `check:agent-skills-sync`         | Os artefatos gerados de agent-skills correspondem ao catálogo de origem (sem divergências). O modo de release verifica todas as skills; uma PR de funcionalidade (modo `pr`) verifica apenas as skills cujo texto gerado ela edita — consulte [Arquivos gerados e baselines derivados](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:provider-asset-provenance` | Os logotipos/ativos do provedor têm uma entrada de proveniência registrada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `lint:json`                       | Os arquivos de configuração JSON são analisados e atendem às regras de lint do repositório                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | Compilação do TypeScript sem erros (apenas avisos informativos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `typecheck:noimplicit:core`       | `noImplicitAny` estrito — voltado para o futuro; muitos pontos de chamada preexistentes ainda precisam de anotações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **Consultivo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitado a `src/app/(dashboard)/**` (#7033) — a lista de permissões selecionada de 27 arquivos de `typecheck:core` não inclui nenhum TSX do dashboard, e `next build` também nunca faz a verificação de tipos (`next.config.mjs` define `ignoreBuildErrors: true`), portanto regressões de identificadores órfãos nessa área (#6625/#6909) ficavam invisíveis para a CI. Compara as diferenças com uma linha de base congelada de contagem por arquivo/código TS (`config/quality/dashboard-typecheck-baseline.json`, seguindo o mesmo padrão de imposição obsoleta de `check:known-symbols`) — somente erros NOVOS além da contagem da linha de base fazem o gate falhar; reduza gradualmente com `--update` quando um erro preexistente for corrigido.                                                                                                                                                                                                                                                                                                                                                                                                                        | Sim                                        |
| `check:build-typecheck`           | Verificação de tipos de produção em todo o aplicativo sobre `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), que não são abrangidos pela superfície da lista de permissões de 27 arquivos de `typecheck:core` nem pelo gate do dashboard. Compara as diferenças com `config/quality/build-typecheck-baseline.json`; uma contagem nova ou maior por par (arquivo, código) faz a verificação falhar, enquanto uma contagem menor solicita que você reduza gradualmente a linha de base. `--update` recusa-se a executar enquanto a execução contiver um par novo ou com contagem maior, a menos que `--force-regressions` seja passado, e recusa um arquivo recém-silenciado a menos que `--force-nocheck` seja passado; assim, ampliar a linha de base para obter sucesso e conceder um silenciamento permanente são dois atos deliberados separados. Um `--force` simples é rejeitado. Também verifica o escopo da compilação em busca de `@ts-nocheck` comparando com `config/quality/ts-nocheck-baseline.json`, pois um arquivo que o utiliza não relata nenhum diagnóstico e, caso contrário, ficaria invisível para todos os gates. | Sim                                        |

#### Dois programas de verificação de tipos respondem de forma diferente

`typecheck:core` e `check:build-typecheck` compilam programas diferentes sob opções
diferentes, e o mesmo arquivo pode estar sem erros em um e cheio de erros no outro.

`tsconfig.build.json` define `"strict": false`, portanto `noImplicitAny` está desativado. A
configuração principal compila uma lista de permissões selecionada de 27 arquivos com opções
mais rigorosas e segue o grafo de importações de cada entrada, portanto os arquivos que nunca
aparecem no programa de compilação ainda são verificados ali.

A consequência é importante ao avaliar se um arquivo está tipado: **zero diagnósticos
em `check:build-typecheck` não significa zero**. Remover `@ts-nocheck` de 26
arquivos mostrou que 23 deles estavam sem erros no programa de compilação; dezesseis
desses apresentaram cerca de 120 erros de any implícito no programa rigoroso. Verifique
ambos antes de considerar um arquivo sem erros.

### Job: `quality-gate`

É executado após `lint` (ele lê o relatório do ESLint do job de lint), em paralelo com os shards de testes unitários e
`test-coverage`: ele não aguarda a cobertura. Impede o merge em caso de falha.

| Script                       | Valida                                                                                                                                                                                     | Bloqueante                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (contagens de avisos/erros do ESLint provenientes do relatório do job de lint, cobertura de OpenAPI e da UI de i18n; nenhum relatório de cobertura neste job) | Sim (anterior ao ratchet) |
| `quality:ratchet`            | Cada métrica em `quality-baseline.json`, exceto `coverage.*`, não regrediu (`--allow-missing --except coverage.`; avisos do ESLint ≤ baseline)                                             | Sim                       |
| `check:duplication`          | A duplicação de código (jscpd@4) não excede o baseline em `quality-baseline.json`                                                                                                          | Sim                       |
| `check:complexity`           | A complexidade ciclomática em nível de arquivo não excede o limite (`complexity` principal do ESLint + `max-lines-per-function`)                                                           | Sim                       |
| `check:cognitive-complexity` | Ratchet de complexidade cognitiva (`eslint-plugin-sonarjs`) — passagem separada do ESLint; a CI executa ambas mescladas como a única etapa `check:complexity-ratchets`                     | Sim                       |
| `check:dead-code`            | O ratchet de exports/arquivos não utilizados (knip) não regride em relação ao baseline                                                                                                     | Sim                       |
| `check:compression-budget`   | Orçamento do benchmark de compressão — os limites mínimos de economia de tokens por engine não podem regredir                                                                              | Sim                       |
| `check:type-coverage`        | O ratchet de percentual tipado (`type-coverage`) não regride; em grande parte substitui `typecheck:noimplicit:core`                                                                        | Sim                       |
| `check:codeql-ratchet`       | A contagem de alertas abertos do CodeQL não regride (lida via `gh api`; ignora normalmente sem token) — cadência de atualização e acionamento manual: consulte "Ratchet do CodeQL" abaixo  | Sim                       |
| `check:type-scale-ratchet`   | Escala de tipos do Kit: tamanhos abaixo de 12 px e `font-bold` em `src/` apenas diminuem (`typeScaleSubFloorSizes`, `typeScaleFontBold`); também no hook de pre-commit                     | Sim                       |

#### O ratchet de cobertura é executado em `test-coverage`

As métricas `coverage.*` de `quality-baseline.json` não são avaliadas em `quality-gate`. O
job `test-coverage` ("Coverage") as avalia por conta própria, imediatamente após a etapa que
constrói o relatório mesclado (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantém as métricas cujo nome começa com o prefixo, enquanto `--except <prefix>`
  mantém todas as outras métricas (`scripts/quality/lib/metric-filter.mjs`). Com `--only coverage.`
  o coletor lê o resumo de cobertura e nada mais: nenhuma varredura do ESLint e nenhum artefato de lint,
  portanto `test-coverage` não depende de `lint`.
- A execução em `test-coverage` é estrita: ela não tem `--allow-missing`, portanto uma métrica
  `coverage.*` do baseline que o relatório não contenha faz o job falhar. Um filtro que não selecione
  nenhuma métrica do baseline (um erro de digitação no prefixo) termina com o código 2 em vez de
  passar com zero métricas.
- Cada métrica do baseline é avaliada por exatamente um dos dois jobs;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lê o baseline e `ci.yml` e
  falha quando as duas fatias se sobrepõem ou deixam alguma métrica de fora.

Por que a divisão: `quality-gate` costumava esperar por `test-coverage` apenas para ler o resumo de
cobertura, o que colocava todo o job no final do caminho crítico da CI, e seu `--allow-missing`
transformava um relatório de cobertura ausente em um ratchet de cobertura ignorado. Os ratchets
determinísticos agora são executados independentemente do que acontecer nos shards de unidade ou no job
de cobertura. Uma regressão de cobertura faz o job `test-coverage` falhar (verifique "Coverage"), não
mais "Quality Ratchet".

#### Cobertura de unidade: mesclada por shard

Cada shard de `test-unit` agrega sua própria cobertura bruta do V8, e `test-coverage` agrega os 16
resultados no relatório que determina o resultado. Em cada evento (uma pull request, um push, um candidato
da omni-queue, `merge_group`, um dispatch):

- cada shard executa a suíte com cobertura bruta do V8, sela-a (`prepare-v8-coverage.mjs pack`),
  agrega o artefato selado em um agregado parcial (`prepare-v8-coverage.mjs merge-shard`,
  com a admissão, a verificação e a agregação usadas por `prepare`) e faz upload dele como
  `coverage-partial-<attempt>-<shard>`. O parcial carrega o manifesto bruto selado a partir do qual foi
  agregado (`pack-manifest.json`, byte a byte). Um shard aprovado não faz upload de mais nada; um shard
  reprovado ainda faz upload de seus arquivos brutos como `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` seleciona o produtor de cada shard com `select-v8-coverage.mjs <receipt> 16
partial` (a tentativa mais recente do shard, bem-sucedida, com suas etapas de empacotamento, agregação
  e upload concluídas: a regra seguida pelos artefatos brutos, sob sua própria política de recibo
  `v8-shard-partial-provenance-v1`), baixa esses 16 parciais pelo ID do artefato, agrega-os
  (`prepare-v8-coverage.mjs combine`) e renderiza o relatório do c8 com os limites e o ratchet de
  cobertura acima.

Ele falha de forma fechada. `combine` interrompe o job antes de o c8 ser executado quando um parcial está ausente, pertence a outra tentativa, execução ou candidato, foi alterado (seu hash empacotado ou bruto), é um artefato bruto sob o nome de um parcial, não é um dos escolhidos pelo recibo, foi mesclado sob uma raiz de checkout diferente das demais ou declara entradas brutas, bytes ou fontes de candidato diferentes do manifesto selado que carrega. `prepare` e `merge-shard` recusam um parcial sob o nome de um artefato bruto, e cada fragmento esperado deve trazer cobertura instrumentada. A verificação em relação ao manifesto selado é declarativa: ela prova que o parcial e o manifesto que ele carrega estão de acordo, não que o parcial foi formado a partir desses arquivos brutos; portanto, um parcial forjado e selado novamente com um manifesto correspondente é aceito, assim como um artefato bruto forjado era aceito antes. `tests/unit/build/v8-shard-partials.test.mjs` e
`tests/unit/build/v8-partial-selection.test.mjs` fixam as recusas;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fixa o fluxo de trabalho e executa suas etapas de ponta a ponta.

Medido nas execuções reais (46251359087 e 46277472990): um parcial pesa 25–29 MB, enquanto o artefato bruto do fragmento pesava 2,6–2,8 GB. Um fragmento executa de 40–70 s a mais: `merge-shard` leva 55–90 s, e o upload bruto que ele substituiu levava 15–26 s. O fragmento mais lento medido com a mesclagem incluída levou 27,8 minutos, cerca de 7 a menos que o limite de 35 do `test-unit` (em todo evento). A etapa de mesclagem tem dois limites, portanto uma mesclagem travada faz a etapa falhar e o fragmento ainda mantém seus arquivos brutos: o comando é executado sob `timeout --kill-after=30s 300` dentro do shell do job, e o `timeout-minutes` de 6 minutos da etapa continua sendo a proteção do agente executor. O limite do agente, sozinho, não foi atingido quando o fragmento 3 do candidato b156 travou (job 142010779551, cancelado no limite do job, 30 minutos depois). Seu heap é de 2048 MB por isolado V8: a thread principal e até 4 threads de verificação permanecem dentro dos 16 GB do executor, enquanto 8192 MB para cada uma permitiriam 40 GB. O tempo é recuperado em `test-coverage`: ele não baixa mais os artefatos brutos (126–259 s; 211 MB de parciais em vez de 21,8 GB), não libera mais primeiro o disco do executor (52–147 s; um executor hospedado tinha 87 GB livres antes da execução dessa etapa) e não executa mais a agregação bruta, que fazia Mesclagem + relatório + gate levarem 711–764 s; `combine` levou 26–29 s.

**Uma mudança nos números.** A agregação por fragmento concorda com a agregação completa de todas as entradas brutas na contagem de execuções em cada deslocamento de cada função (87.079 funções comparadas nessa execução, nenhuma com uma contagem diferente), e também nas instruções, linhas e funções, que eram idênticas. Ela não concorda sobre como os intervalos adjacentes são aninhados: a biblioteca de mesclagem une intervalos adjacentes de contagem igual em cada etapa, portanto o aninhamento depende da ordem em que as amostras se encontram, e o c8 conta um branch por intervalo. Nessa execução, a agregação por fragmento contou 1.360 branches cobertos a mais e 1.359 branches a mais no total: 84,86% tornou-se 84,93% (+0,07 ponto). É uma mudança única do método, não ruído: reordenar as mesmas entradas da agregação completa alterou sua contagem de branches em no máximo 5 em 10.838, em uma amostra de 159 arquivos brutos. O ratchet de cobertura não muda por causa disso: `coverage.branches` (baseline 65.08, direção para cima) falha apenas em caso de queda, e `--require-tighten` é consultivo enquanto `_policy.requireTighten` é `false` (a fase de velocidade). A baseline é medida novamente pelo release, nunca por esta mudança.

**Como a mudança foi decidida.** Até a mudança, a mesclagem por fragmento era executada em modo shadow nas pull requests, ao lado da agregação completa, e `scripts/ci/compare-v8-coverage-shadow.mjs` comparava as duas (artefato `coverage-shadow-compare`, mantido por 14 dias). Seu campo `acceptable` também exigia que os totais de branches permanecessem dentro do ruído de ordenação medido (0,05% da referência), o que a diferença de aninhamento acima excede por construção; portanto, o critério da mudança é `equivalent`: as mesmas entradas, scripts, funções e mapas de origem, a mesma contagem em cada deslocamento, e instruções, linhas e funções idênticas. A agregação completa (`prepare`, que `select-v8-coverage.mjs` ainda fornece quando nenhum tipo é nomeado) e a comparação permanecem disponíveis para uso local: agregue os mesmos artefatos brutos selados das duas formas e compare.

**Limitação conhecida.** Um parcial não carrega evidências de transformação, portanto `combine` não pode projetar o layout de um fragmento de uma origem sobre o de outro: ele recusa antecipadamente parciais mesclados sob raízes de checkout diferentes (`partial-checkout-roots-differ`). Os executores hospedados fazem checkout sob um único caminho, portanto os fragmentos neles nunca diferem. A variável do repositório que envia os fragmentos de teste de uma pull request para os slots auto-hospedados (desativada desde 2026-10-28) os executa sob caminhos diferentes: quando ativada, o job Coverage de cada pull request desse tipo falha com essa recusa até que os parciais carreguem essa evidência (`docs/ops/RUNNER_BOX.md`).

Há um caso conhecido que altera as contagens de execução: uma amostra no nível da função (sem detalhes de bloco) que carrega uma contagem. O V8 informa funções sem detalhes de bloco somente quando elas nunca foram executadas, e nenhuma com uma contagem apareceu em 171 mil amostras reais de funções; a mesclagem incremental manteria a contagem das duas primeiras dessas amostras, portanto o resultado dependeria de quais amostras se encontrassem primeiro.

### Job: `quality-extended`

Job misto, sem `continue-on-error` no nível do job: uma etapa que passa `--ratchet` faz o job falhar diante de uma regressão medida em relação a `quality-baseline.json`. Somente `check:circular-deps` e a etapa de instalação do scanner são consultivos (`continue-on-error: true` no nível da etapa). Os scanners externos são instalados via `gh release download`; `check:secrets` se autoignora (saída 0) quando o gitleaks está ausente, enquanto `check:vuln-ratchet`, `check:workflows` e `check:openapi-breaking` falham de forma fechada quando sua medição está ausente.

| Script                   | Valida                                                                                                                                                                                                                                    | Bloqueio                                                 |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Não há dependências circulares (dpdm)                                                                                                                                                                                                     | **Apenas informativo**                                   |
| `check:bundle-size`      | O tamanho do bundle não excede o limite; um tamanho que não possa ser medido também causa falha                                                                                                                                           | **Bloqueante com --ratchet**                             |
| `check:secrets`          | Varredura de segredos (gitleaks) — ignora se o binário estiver ausente                                                                                                                                                                    | **Bloqueante com --ratchet**                             |
| `check:vuln-ratchet`     | As vulnerabilidades das dependências (osv-scanner) não regridem — `--ratchet` falha como INCOMPLETE (código de saída 2) se não houver medição                                                                                             | **Bloqueante com --ratchet**                             |
| `check:workflows`        | Lint dos workflows (actionlint + zizmor); scanners ausentes ou com falha, relatórios inválidos ou baseline de ratchet ausente falham como INCOMPLETE. As descobertas válidas seguem a política selecionada de estrita/informativa/ratchet | Execução obrigatória; ratchet do zizmor bloqueante na CI |
| `check:openapi-breaking` | Contrato da API pública em relação aos commits de eventos fixados (merge-base do PR, push anterior, base do merge-group; checkout agendado/manual do primeiro pai); uma medição obrigatória falha de forma fechada                        | **Bloqueante com --ratchet**                             |

### Job: `docs-sync-strict`

É executado para alterações na documentação ou no código em PRs admitidos para `main` ou `release/**`. Impede o merge em caso de falha.  
O job `docs-gates` em `quality.yml` também executa `check:docs-all` para essas alterações.

| Script                         | Valida                                                                                                                                                                                      | Bloqueio                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-gate que executa sequencialmente os 6 subgates abaixo                                                                                                                                  | Sim                           |
| ↳ `check:docs-sync`            | Consistência da versão do CHANGELOG e do OpenAPI, espelhos estritos de `llm.txt` quando o PR edita a raiz e verificações completas de espelhos no modo de release                           | Sim                           |
| ↳ `check:docs-counts`          | Contagens na prosa (quantidade de provedores, quantidade de migrações etc.). Dois modos: `pr` em PRs de funcionalidades, `release` nos demais casos — consulte "Valores derivados" abaixo   | Sim                           |
| ↳ `check:env-doc-sync`         | Toda variável de ambiente em `.env.example` está documentada em uma tabela da documentação, e vice-versa                                                                                    | Sim                           |
| ↳ `check:deprecated-versions`  | Sinaliza versões explicitamente atribuídas ao OmniRoute (3.6.x e anteriores). Ignora datas.                                                                                                 | Somente com `--strict`        |
| ↳ `check:doc-links`            | Links internos de Markdown na documentação resolvem para arquivos reais (formato `[text]`/`(path)`)                                                                                         | Sim                           |
| ↳ `check:fabricated-docs`      | Rotas, variáveis de ambiente, comandos da CLI, nomes de hooks e caminhos de arquivos citados na documentação existem na base de código. Gate rígido via `--strict`; falha suave sem a flag. | Sim (via `--strict` na CI)    |
| `check:cli-i18n`               | As chaves `t()` da CLI existem em `bin/cli/locales/en.json` (ambos os modos); paridade de pt-BR / zh-CN / zh-TW com `en.json` somente no modo de release                                    | Sim                           |
| `check:openapi-coverage`       | A especificação OpenAPI cobre pelo menos um limite mínimo ratcheted das rotas reais                                                                                                         | Sim                           |
| `check:openapi-security-tiers` | As anotações de nível de segurança em `openapi.yaml` são consistentes com as classificações de `routeGuard.ts`                                                                              | **Apenas informativo**        |
| `check:openapi-routes`         | Todo caminho em `openapi.yaml` resolve para um `route.ts` real (anti-alucinação)                                                                                                            | Sim                           |
| `check:docs-symbols`           | Toda referência `/api/...` em `docs/**/*.md` resolve para um `route.ts` real (anti-alucinação)                                                                                              | Sim                           |
| `i18n translation drift`       | Espelhos de `docs/i18n/**` em relação a `.i18n-state.json` — informativo em PRs (os espelhos são atualizados pela onda de tradução), estrito em pushes e execução noturna                   | **Apenas informativo** em PRs |

#### Os espelhos de tradução são arquivos derivados (modo PR vs modo de release)

A onda de tradução (`docs/i18n-*` / `chore/i18n-*`, incluindo o
`i18n-mirror-refresh.yml` agendado) e a atualização da versão reescrevem os espelhos traduzidos e o `.i18n-state.json`.
PRs de funcionalidades que alteram o `llm.txt` raiz também fazem commit de suas cópias mecânicas. Os gates de espelho
resolvem seu modo por meio de `scripts/check/lib/gateMode.mjs`, nesta ordem: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE` e, depois, o evento do Actions. As execuções locais usam `release` por padrão.

- `check:docs-sync` executa todas as verificações no modo de release. O modo PR verifica as versões de package.json/OpenAPI, os títulos do CHANGELOG raiz e a documentação substituída. Uma branch principal declarada como escritora de tradução em `config/quality/derived-paths/*.json` executa ambas as verificações de espelho estritamente. Um PR que edita `llm.txt` ou suas cópias executa a verificação estrita de `llm.txt`, e um PR que edita espelhos traduzidos do CHANGELOG executa a verificação estrita do CHANGELOG. Ambos os jobs de documentação usam o primeiro pai do commit de merge do PR no Actions como base do diff. Quando um PR altera o `llm.txt` raiz, execute
  `node scripts/i18n/sync-llm-mirrors.mjs` e faça commit da saída junto com a alteração raiz. Para outros
  PRs, a verificação de consistência tolera divergências herdadas de `llm.txt` quando todos os espelhos existem,
  mantêm seu separador `---` e contêm o corpo raiz ou o corpo compartilhado pela maioria dos espelhos.
- `check:pr-derived-paths` permite essas cópias mecânicas junto com uma alteração no `llm.txt` raiz quando as cópias submetidas correspondem à saída do copiador a partir das versões-base, incluindo seus cabeçalhos de localidade. Outras traduções seguem as regras existentes da família de derivados.
- O hook de pre-commit executa `check-docs-sync.mjs --mode=pr` porque uma execução local simples usa o modo de release por padrão, no qual um espelho obsoleto herdado da base bloquearia todos os commits subsequentes até a execução da onda de tradução. A mesma regra se aplica a qualquer gate que reconheça modos e seja executado por um hook do Husky, com o hook passando `--mode=pr` e as execuções no modo de release fornecendo o veredito estrito.
- Testes unitários de conteúdo dos espelhos (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — o modo de release valida todas as localidades. O modo PR valida apenas os espelhos que
  estão atualizados com a fonte em inglês de acordo com `.i18n-state.json` (hash do arquivo inteiro ou o hash da
  seção registrada da seção fixada pelo teste) e ignora os obsoletos com um motivo. As verificações de procedência
  `target_hash` são executadas para todas as localidades em ambos os modos. A atualização é por seção `## `,
  que a unidade `run-translation.mjs` calcula por hash; uma seção longa (o inventário de gates deste arquivo tem
  cerca de metade dele) significa que qualquer edição nela deixa esses espelhos obsoletos, e suas asserções no modo PR
  são ignoradas até a próxima onda. Uma âncora que a fonte em inglês não contenha mais recorre à comparação do arquivo inteiro.
- `i18n translation drift` — informativo em PRs, estrito em push, durante a execução noturna e no corte da versão, para que um espelho obsoleto não seja incluído em uma versão.

`scripts/i18n/sync-llm-mirrors.mjs` (também exportado como `syncLlmMirrors()`, com `--dry-run`)
reescreve os espelhos de `llm.txt` no PR que altera sua fonte. A atualização da versão, a onda de tradução e o
`i18n-mirror-refresh.yml` agendado também o executam. A atualização agendada detecta divergências herdadas com uma execução de teste e sincroniza as cópias antes de `check:docs-all`.

Os doze SVGs de README em `docs/diagrams/` são gerados (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` regenera todos). Cada um tem um teste unitário de comparação de bytes
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) que falha quando o arquivo submetido está obsoleto no modo de release; em um PR, `check:generated-artifacts` avalia um SVG editado pelo PR e a divergência da base fica a cargo da atualização da versão (consulte [Arquivos gerados e bases derivadas gravadas na versão](#generated-files-and-derived-baselines-written-at-release)) — e `check:docs-counts` lê os números canônicos de seus nós `<text>` —, motivo pelo qual a etapa de conversão em contornos mantém cada texto convertido no arquivo como `<text>` invisível. A verificação de números canônicos dos SVGs lê os arquivos listados em
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, além de `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`; as afirmações sobre
free-forever, entradas do catálogo, pool recorrente e fatores de pontuação também leem
`promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. As contagens que esses
geradores desenham (total de provedores, ferramentas MCP, estratégias de roteamento, provedores gratuitos para sempre, …) vêm
do snapshot de fatos `docs/reference/derived-facts.json` por meio de `scripts/docs/readmeFacts.mjs`,
não de literais, portanto regenerar um diagrama em qualquer branch reproduz o arquivo submetido.
`free-tier-budget.svg` desenha suas linhas a partir do mesmo snapshot (`code.freeTierBudget`, o resumo do catálogo registrado pela sonda de fatos), portanto uma alteração em `FREE_MODEL_BUDGETS` chega ao cartão na próxima atualização, em vez de deixar o CI vermelho.

### Valores derivados: os modos de gate `pr` e `release`

Um PR de funcionalidade nunca grava um valor que dependa do estado de sua base: contagens de provedores, migrações,
ferramentas MCP e estratégias, números dos SVGs do README e o snapshot de fatos. Uma etapa recalcula todos
eles, `npm run release:refresh-derived`, executada pela versão e pelo PR noturno de atualização de derivados. Portanto, **entre versões a base fica atrás do código ativo por definição**, e um gate ou teste que comparasse a árvore com o código ativo ficaria vermelho em todos os PRs depois que um irmão adicionasse um provedor. Os gates que avaliam valores derivados, portanto, são executados em um de dois modos,
resolvidos por `scripts/check/lib/gateMode.mjs` (a primeira correspondência vence):

1. `--mode=pr|release` na linha de comando;
2. a variável de ambiente `OMNIROUTE_GATE_MODE` (`pr` ou `release`);
3. automaticamente, a partir do evento do GitHub Actions: um `pull_request` cujo head não seja `release/v*`,
   um `merge_group` ou um push para `omni-queue/**` → `pr`; todo o restante (push, schedule,
   dispatch, o PR de release `release/v* → main` e qualquer execução local) → `release`.

O que `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) considera falha em cada modo:

| Modo      | Falha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Precisa dos fatos atuais |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| `release` | Todas as verificações, com igualdade estrita em relação aos fatos coletados da árvore (o comportamento que o gate sempre teve): uma contagem, versão, limite mínimo de cobertura ou número de SVG desatualizado é um desvio ESTRITO                                                                                                                                                                                                                                                                          | Sim                      |
| `pr`      | Somente o que a alteração fez, comparado com a base do PR usando os mesmos extratores de declarações: (1) um valor gerenciado que não existia na base para aquela verificação e arquivo ("o PR editou um número gerenciado — restaure a linha para o texto da base"); (2) uma declaração obrigatória que a base continha e que foi perdida no head. As invariantes de conteúdo que não precisam de fatos são executadas como no modo release; as verificações exclusivas de release são listadas e ignoradas | Não                      |

Os arquivos de instruções do agente não contêm nenhuma contagem derivada: `AGENTS.md`, `llm.txt` (e suas
cópias em `docs/i18n/*/llm.txt`), o fork de `AGENTS.md` do bs,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` e todos os `skills/*/SKILL.md` apontam para a origem (por exemplo,
`ROUTING_STRATEGY_VALUES` em `src/shared/constants/routingStrategies.ts`) e para `npm run facts`.
A invariável "No derived counts (agent-instruction file …)" considera uma contagem nesse local
(provedores, migrações, ferramentas e escopos de MCP, estratégias de roteamento, fatores de pontuação e
pacotes de modo) uma falha em ambos os modos, portanto a atualização de release nunca precisa reescrever um arquivo de instruções.

No modo `pr`, as ramificações de autoria podem editar valores gerenciados: `chore/derived-*` (o PR de
atualização noturna), `release/v*` e as ondas de tradução `docs/i18n-*` e
`chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Os lotes da fila (`merge_group`, rascunhos do Mergify,
`omni-queue/**`) não são avaliados novamente: eles somam PRs que o gate já avaliou individualmente.

Códigos de saída: `0` limpo · `1` desvio ESTRITO (ou desvio flexível com `--strict`) ou violação de valor
gerenciado · `2` infraestrutura — os fatos do código não puderam ser coletados (a sondagem tsx falhou ou
atingiu o tempo limite; o tempo limite é `OMNIROUTE_FACTS_TIMEOUT_MS`, padrão de 600000 ms) ou, no CI, a base
do diff do PR não pôde ser resolvida. Um código de saída 2 nunca é uma divergência da documentação: execute
novamente o job ou corrija o ambiente.

Onde cada modo é executado:

| Onde                                                                                                                     | Modo                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR de recurso — job `ci.yml` `docs-sync-strict`, etapa "Docs accuracy" de `quality.yml`                                  | `pr` (automático); o job passa a base como `BASE_SHA` e faz checkout com `fetch-depth: 2`                                                                                                                           |
| `merge_group`, candidatos `omni-queue/**`, lista completa de gates do merge train                                        | `pr`                                                                                                                                                                                                                |
| PR de release (`release/v* → main`), pushes, execuções agendadas e manuais                                               | `release`                                                                                                                                                                                                           |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                             | Os itens HARD são executados com `OMNIROUTE_GATE_MODE=pr` ("a base causou a quebra?"); o item DRIFT `derived-refresh` executa `npm run release:refresh-derived -- --check` (visão estrita, nunca abre uma base-red) |
| Release (fases 0a e 1 de `/generate-release`; a integração da skill é uma alteração separada aprovada pelo proprietário) | `npm run release:refresh-derived` grava os arquivos derivados; as próprias verificações do PR de release são executadas no modo `release`                                                                           |
| `nightly-derived-refresh.yml` (diário, maior `release/vX.Y.Z`, ignorado durante `release-freeze`)                        | `npm run release:refresh-derived -- --profile=nightly`; quando há uma diferença, mantém UM PR aberto a partir de `chore/derived-refresh`; nunca faz merge                                                           |

Os comandos por trás disso:

- `npm run facts` imprime cada número derivado como JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` imprime um valor, `--snapshot` lê o snapshot commitado em vez da
  árvore ativa. Sai com 2 quando os fatos não podem ser coletados.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recalcula os
  arquivos derivados em uma única passagem, nesta ordem (IDs das etapas para `--only=`):
  `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (o snapshot),
  `docker-pulls`, `numbers` (o plano de reescrita do gate de contagens aplicado à documentação
  e depois propagado para os espelhos em `docs/i18n/`), `readme-diagrams`, `skills` (`SKILL.md`
  gerado), `e2e-timings` (ignorado até que a árvore inclua `syncE2eTimings`), `ui-keys` (remove
  chaves descartadas de `en.json` e, com `--rewritten-since=<ref>` — padrão `origin/main` —
  coloca novamente na fila os valores em inglês reescritos desde o último release; os valores
  são traduzidos na mesma execução pelo backend configurado no ambiente ou em `.env`
  (`OMNIROUTE_TRANSLATION_*`, apenas essas chaves são lidas) ou pelo mecanismo do Google. Sem
  um backend, nunca grava marcadores `__MISSING__`: o perfil de release falha, o nightly ignora
  as chaves e `--allow-untranslated` os grava intencionalmente), `llm-mirrors` e
  `verify-generated` (após uma gravação, `check:generated-artifacts` e
  `check:agent-skills-sync` no modo release devem passar; ignorados em `--check` e quando
  `--only` os deixa de fora; uma falha resulta em saída 2). A etapa `changelog` é opcional
  (`--with-changelog`, somente no perfil de release). `--profile=nightly` nunca altera uma
  declaração de versão. Com `-- --check`, não grava nada e sai com 1 quando algum arquivo
  seria alterado ou quando um valor gerenciado precisa de edição manual (listando ambos);
  sai com 2 em caso de falha de infraestrutura. `--json` imprime o resultado como JSON. A etapa
  `docker-pulls` soma as contagens de pulls de `diegosouzapw/omniroute` e
  `cheaperinference/omniroute` no Docker Hub e grava o badge formatado em
  `docs/badges/docker-pulls.json`. A etapa é ignorada em `--check`, e a atualização continua
  com qualquer arquivo de badge existente intacto se uma solicitação ao Docker Hub falhar.
- `docs/reference/derived-facts.json` é o snapshot dos fatos usados pela última atualização.
  Somente a atualização o grava. Os geradores de SVG do README o leem, e os testes unitários
  executados no PR comparam a documentação commitada e os arquivos gerados com ele — nunca com
  o código ativo. A única comparação ativa da suíte é "a atualização do release fecha o ciclo"
  em `tests/unit/check-docs-counts-sync.test.ts`: com os fatos ativos, o plano de reescrita da
  atualização aplicado em memória não deixa nenhum drift STRICT não reportado, e o
  replanejamento não altera nada.

Para reproduzir localmente (uma execução local usa `release` por padrão):

```bash
npm run check:docs-counts                                       # release: estrito, fatos ativos
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # o que é avaliado em um PR de recurso
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # o que o release reescreveria
```

Sem uma base resolvível (sem `BASE_SHA`/`BASE_REF`, nem um `origin/release/v<version>` local), uma
execução local de `pr` imprime um aviso e ignora a diferença em vez de falhar.

### Job: `i18n-ui-coverage`

| Script                            | Valida                                                                                                                                                                                                              | Bloqueante                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | A cobertura das chaves de i18n da UI é ≥ 65%                                                                                                                                                                        | Sim (ambos os modos)       |
| `check:ui-icu`                    | Cada mensagem de cada catálogo da UI é compilada com `IntlMessageFormat`                                                                                                                                            | Sim (ambos os modos)       |
| `check-ui-value-drift` (inline)   | Uma **value** em inglês reescrita não deixa nenhuma tradução obsoleta                                                                                                                                               | Sim (somente modo release) |
| `check-new-key-coverage` (inline) | Uma chave em inglês **nova** é traduzida em todas as localidades — um marcador `__MISSING__:` é rejeitado                                                                                                           | Sim (somente modo release) |
| `check-key-completeness` (inline) | Cada catálogo da UI (e, com `--catalog=cli`, cada catálogo da CLI) contém exatamente o conjunto de chaves de seu `en.json`; no modo `pr`, cada catálogo alterado pelo PR é comparado consigo mesmo na base de merge | Sim (ambos os modos)       |
| `check-translation-ratio`         | A proporção de traduções reais por localidade (idêntica ao inglês / placeholder / ausente fora da allowlist) não deve exceder `config/quality/i18n-translation-baseline.json` + margem                              | Sim (somente modo release) |

Requer `fetch-depth: 0` — o gate de divergência de valores compara `en.json` com a base de merge.

**Dois modos (desde 2026-11-13).** Um PR de funcionalidade adiciona ou reescreve chaves em `en.json` (e
`bin/cli/locales/en.json`) e não altera nenhuma outra localidade; `check:pr-derived-paths` (job
`pr-test-policy`, família `config/quality/derived-paths/translation.json`) falha em um PR de funcionalidade que
faça isso. As outras localidades são concluídas uma vez por release por `release:refresh-derived`, que chama
`syncUiKeys()` em `scripts/i18n/sync-ui-keys.mjs` (adicionar chaves ausentes, remover as descartadas, marcar
as traduções do inglês reescrito com `rewrittenSinceRef`, traduzir), ou por uma onda de tradução.
Os gates leem o modo de `scripts/check/lib/gateMode.mjs`: no modo `pr` (PRs de funcionalidade,
`merge_group`, `omni-queue/**`), os gates de modo release acima exibem `SKIP reason=pr-mode` e saem com
0; no modo `release` (o PR de release, pushes para `main`, `workflow_dispatch`, execuções locais), eles
continuam rigorosos como antes e, no PR de release, os que consideram diferenças recebem
`BASE_REF=origin/main`, para julgar cada chave adicionada ou reescrita pelo ciclo. Visualize localmente o
resultado do PR de funcionalidade com `--mode=pr`.

Um PR que ainda altere catálogos de localidades no modo `pr` (uma onda de tradução, a atualização do release, uma
correção exclusiva de tradução) não é ignorado: `check-key-completeness` compara cada catálogo alterado
com o mesmo catálogo na base de merge (`scripts/i18n/lib/touched-catalogs.mjs`) e falha quando o catálogo
perde uma chave, quando `en.json` não contém uma chave, quando uma tradução real se transforma em um marcador
`__MISSING__:` ou no texto em inglês, ou quando um valor deixa de interpolar os placeholders/tags de uma
string em inglês que o PR não alterou. Um catálogo novo no PR deve conter todo o conjunto de chaves de `en.json`.
Isso abrange, para os catálogos que um PR altera, o que os gates de proporção e paridade da CLI veriam.

Os testes unitários de paridade de localidades (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) seguem os mesmos modos por meio de `tests/_helpers/localeParityMode.ts`: no
modo `pr`, eles ignoram as asserções de paridade de chaves e deixam para a atualização do release a paridade
de placeholders das chaves cujo inglês mudou desde a base de merge (todas as chaves quando o checkout
superficial do job de teste unitário não consegue lê-la). Esse helper é o **único** skip condicional por modo
sancionado: `check:test-masking` conta `.skip(` e `{ skip: true }`, mas não o
`{ skip: "<reason>" }` calculado que ele retorna, portanto `tests/unit/locale-parity-mode.test.ts` fixa a lista de
testes autorizados a usá-lo — adicionar um item é uma alteração revisada nessa lista.

#### `check-ui-value-drift` — gate de traduções obsoletas

Detecta a regressão de i18n que os outros gates não conseguem identificar estruturalmente: um valor em inglês
é reescrito e as traduções derivadas do inglês _anterior_ permanecem desatualizadas, fazendo com que usuários
que não falam inglês continuem lendo um texto convincente, mas agora incorreto.

Isso foi lançado de fato. `oauthModal.googleOAuthWarning` foi reescrito quando o helper de login do Antigravity
foi adicionado (#5203); **39 das 43 localidades** mantiveram um texto dizendo aos operadores para “copiar a URL completa e colá-la abaixo” — um fluxo que não pode ser concluído para esse provedor. Isso
passou despercebido até #8463 porque:

- `sync-ui-keys` apenas preenche chaves que estão **ausentes**, nunca as que estão **obsoletas**;
- `check-ui-keys-coverage` conta a _presença_ da chave, portanto uma tradução obsoleta é considerada coberta;
- `check-translation-drift` acompanha os espelhos de documentação `docs/i18n/<locale>/**.md` —
  ele nunca lê `src/i18n/messages/*.json`. É executado no job `docs-sync-strict`: consultivo nos PRs,
  rigoroso em pushes e execuções noturnas; a onda de tradução atualiza os espelhos, não o PR de funcionalidade.

**Ciente das diferenças, não baseado em baseline.** Ele compara `en.json` na base de merge com a
árvore de trabalho; para cada chave cujo valor em inglês foi alterado, qualquer localidade que ainda
mantenha uma tradução não modificada está desatualizada. Isso deliberadamente **congela o débito
pré-existente** — uma diferença não pode revelar de qual inglês antigo veio uma tradução de longa
data, portanto o gate julga apenas o que a alteração atual toca. A alternativa (um baseline de hash
por chave) custaria um arquivo gerado de ~600 KB, 3× o maior baseline existente, sofrendo alterações
em cada PR de i18n.

Duas formas de satisfazê-lo:

1. atualize as traduções afetadas, ou
2. defina-as como `__MISSING__:<new english>` — o runtime então fornece o inglês corrigido
   (`src/i18n/request.ts::deepMergeFallback`, #7258) e a chave entra na fila de tradução.

Se o **significado** da string mudou, prefira **renomear a chave**: uma chave nova não pode herdar
uma tradução desatualizada. Esse foi o padrão usado em #8463.

```bash
npm run i18n:check-value-drift          # estrito (o que o CI executa)
npm run i18n:check-value-drift:warn     # apenas relatório
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Sai com 0 e `SKIP reason=base-unresolved` quando o catálogo base não pode ser lido (clone superficial
sem a referência base), seguindo o padrão de `check-openapi-breaking`. Somente no modo de release:
um PR de funcionalidade reescreve o inglês e para por aí; a atualização da release marca as
traduções deixadas para trás (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, mesmo
`findStaleTranslations`).

### Job: `i18n`

Matriz completa de validação de i18n (um job por localidade). Todo o job é consultivo.

| Script                          | Valida                                | Bloqueante                                               |
| ------------------------------- | ------------------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | Completude da tradução por localidade | **Consultivo** (`continue-on-error: true` em todo o job) |

### Job: `pr-test-policy`

Executa somente em pull requests.

| Script                 | Valida                                                                                                                                           | Bloqueante |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `check:pr-test-policy` | PRs que alteram código de produção em `src/`, `open-sse/`, `electron/` ou `bin/` devem incluir ou atualizar testes (Regra Rígida #8)             | Sim        |
| `check:test-masking`   | Arquivos de teste alterados não reduzem a contagem líquida de asserções nem adicionam tautologias `assert.ok(true)`                              | Sim        |
| `check:pr-evidence`    | O corpo do PR cita evidências de teste/VPS para a alteração (mecaniza a Regra Rígida #18 procurando no texto do PR — frágil, consulte o Backlog) | Sim        |

### Job: `test-vitest`

Executa após `build`. Bloqueia o merge em caso de falha.

| Suite            | Valida                                                             | Bloqueante                                                                                                                |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Servidor MCP (110 ferramentas), autoCombo, cache — executor vitest | Sim                                                                                                                       |
| `test:vitest:ui` | Testes de componentes da UI — executor vitest                      | **Bloqueante** — falhas preexistentes são explicitamente excluídas em `vitest.config.ts`; novas falhas fazem o job falhar |

### Job: `test-doc-pinned`

Executa em um pull request sem código que altere documentos ou catálogos de mensagens
(`code != 'true'` e `docs == 'true'` ou `i18n == 'true'`). Bloqueia o merge em caso de falha
(condição de admissão `pr-without-code`, que reflete o `if` do job).

Esse PR ignora os jobs de unitários, Vitest e integração, mas alguns testes leem um documento ou um
catálogo como arquivo (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Até 2026-11-28, eles eram executados apenas no lote omni-queue, em que
um PR de documentação que quebrasse um deles deixava todo o lote vermelho.

| Script                                        | Faz                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lista os arquivos de teste rastreados que nomeiam um documento ou catálogo alterado, ou um diretório que o contenha                          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Executa essa lista com os comandos de `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, lidos de `package.json` |

Os arquivos alterados são lidos do commit de merge do pull request, comparando o primeiro pai com o
merge (`git diff --name-only --no-renames HEAD^1 HEAD`): o que o PR altera sobre a ponta da base,
com ambos os caminhos de uma renomeação. O job não nomeia nenhum SHA de evento nem busca nada, e
falha se o checkout não for um merge com dois pais.

Um teste nomeia um arquivo por um literal de caminho, por uma importação (relativa ou por meio dos
aliases `@/` e `@omniroute/open-sse/`), ou por um template com interpolação, cujo diretório estático
é considerado (`docs/i18n/${locale}/...` nomeia `docs/i18n`). Um nível de auxiliares é seguido: um
módulo que não seja de teste em `tests/` ou `scripts/` que nomeie o arquivo alterado fixa todos os
testes que o importem ou nomeiem seu caminho. A seleção prefere executar um teste a deixá-lo de
fora. Um arquivo que não seja coletado por nenhuma suite deste job (uma especificação e2e, um teste
de um subpacote) é listado no resumo do job e não é executado.

Uma seleção vazia encerra o job antes de qualquer instalação. Com código no diff, o job é ignorado: os jobs
unitário, Vitest e de integração executam todos os testes.

O que a seleção ainda não consegue identificar e, portanto, ainda é executado somente no lote:

- um documento alcançado por meio de dois ou mais módulos auxiliares (um auxiliar de outro auxiliar);
- um documento lido por um script que o teste inicia sem nomear o caminho do script como literal,
  ou por um módulo em `src/` ou `open-sse/` que o teste importa.

### Workflows noturnos (agendados, informativos)

Eles são executados de acordo com uma agenda do cron (e `workflow_dispatch`), nunca em PRs. Todos são informativos.

| Workflow               | Valida                                                                                                                                                                    | Bloqueante      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | testes de propriedade do fast-check com uma seed aleatória + alta contagem de execuções                                                                                   | **Informativo** |
| `nightly-resilience`   | gate de crescimento do heap, injeção caótica de falhas, carga/soak com k6                                                                                                 | **Informativo** |
| `nightly-llm-security` | proteção contra injeção do promptfoo (modo de bloqueio) + sondagens do garak (ignorado sem um segredo do provedor)                                                        | **Informativo** |
| `nightly-schemathesis` | fuzzing de contrato OpenAPI (schemathesis) em um OmniRoute ativo usando `docs/openapi.yaml` — identifica violações da especificação / erros 500 não tratados (Fase 8 B.4) | **Informativo** |
| `nightly-mutation`     | pontuação de mutation testing do Stryker na etapa rápida de testes unitários — mutantes sobreviventes revelam asserts fracos                                              | **Informativo** |
| `nightly-compat`       | matriz de compatibilidade do mecanismo Node entre os intervalos compatíveis de `engines.node`                                                                             | **Informativo** |

As linhas de base de desempenho (heap, TTFB, tempo de compilação) são registradas, não usadas como gate: consulte [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

`workflow_dispatch` é executado, a varredura verde de liberação e o trabalho noturno de headroom não têm base PR e mantêm a comparação absoluta (global). Cobertura, duplicação e cobertura de tipo permanecem globais por enquanto (suas ferramentas não produzem uma comparação por arquivo de maneira barata) candidatos — para o mesmo tratamento.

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

#### porta de paridade com conjunto de chaves `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabalho `i18n-ui-coverage`). Compara o conjunto de chaves folha de cada `src/i18n/messages/<locale>.json` com `en.json` e falha em qualquer folha ausente ou extra, independentemente de quando a chave foi adicionada. Os espaços reservados `__MISSING__:` contam como presentes (seu conteúdo é da conta do portão de proporção). É o complemento absoluto dos dois portões diff-based/percentage : `check-ui-keys-coverage` impõe um limite mínimo de 80% por localidade (43 chaves ausentes de ~ 13.000 ainda leem 99,7%) e `check-new-key-coverage` julga apenas as chaves que um PR adiciona a `en.json`. Um lote de localidade é gerado a partir do `en.json` do dia em que sua ramificação é cortada e é traduzido por dias enquanto a base continua adicionando chaves; o lote PR não adiciona nenhuma chave em si, então ambos os irmãos permaneceram em silêncio quando o lote 1 (#13044) obteve 43 chaves a menos em nove localidades e o lote 2 (#13660) 10 chaves a menos em oito (2026-09-15). Corrija um vermelho com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; uma folha `extra` significa que a fonte a descartou — `sync-ui-keys` a descarta (`--prune-extra`, o padrão). relatórios `--warn` sem falhar. `--catalog=cli` executa a mesma comparação sobre `bin/cli/locales` (`npm run i18n:check-keys:cli`); ambas as etapas residem no trabalho `i18n-ui-coverage`. A verificação absoluta é apenas no modo de lançamento: um recurso PR vê `SKIP reason=pr-mode` e a correção é executada na atualização de lançamento ou em uma onda de tradução, nunca em um recurso PR; um PR que altera os catálogos de localidade tem cada um deles julgado em relação à base de mesclagem (consulte "Dois modos" em job `i18n-ui-coverage`).

#### porta i18n de nova chave `check-new-key-coverage` —

Irmão de `check-ui-value-drift`. Aquele captura um valor inglês que foi** reescrito** enquanto suas traduções foram deixadas para trás; este pega uma chave inglesa que foi** adicionado** enquanto alguns locais nunca o receberam.

`check-ui-keys-coverage` não pode ver esta classe: ela impõe um percentual mínimo por localidade, e onze chaves ausentes de ~ 13.000 deixam a cobertura em 99,9%. Uma porcentagem por idioma não pode expressar "este recurso enviado sem tradução" — um recurso inteiro pode chegar a uma nova localidade sem texto e nunca mover o número.

O incidente que ele codifica: a Fase 3 do Orchestration Canvas traduziu suas onze chaves nas 42 localidades que existiam na época. Horas depois, o lote no idioma da UE (#13044) levou o repositório para 51 localidades, e os nove recém-chegados (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nunca os receberam. `deepMergeFallback` substitui o inglês por uma chave ausente, então o modo de falha foi UI não traduzido em vez de UI — real em branco e silencioso por construção.

Como seu irmão é** ciente de diferenças** , comparando o inglês na base de mesclagem com a árvore de trabalho, de forma que as lacunas pré-existentes permaneçam congeladas e o portão não precise de migração para ser ativado.

**Um marcador `__MISSING__:<english>` não o satisfaz (desde 17/09/2026).** Costumava ser o adiamento documentado — o tempo de execução volta para corrigir o inglês — até oito recursos PRs em 16/09/2026 adicionaram 61 chaves e carimbaram o marcador em todos os 65 locais em vez de traduzir: este portão aceitou cada um, nada bloqueou o PRs, e o portão de taxa de tradução real de bloqueio então falhou na dica de liberação para todos (pt-BR 3,2% > 2,5% + 0,5). Um marcador agora é julgado como uma tradução ausente. Modo de liberação apenas desde 13/11/2026: um recurso PR vê `SKIP reason=pr-mode`, e no lançamento PR (`BASE_REF=origin/main`) o portão julga cada chave que o ciclo adicionou. Corrija um vermelho na atualização da versão ou uma onda de tradução com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ou todas as localidades em paralelo com `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, recusa-se a iniciar sem o `OMNIROUTE_TRANSLATION_*` env). Uma chave que deve permanecer em inglês (um nome product/engine/flag fixado) pertence a `scripts/i18n/untranslatable-keys.json`, nunca atrás de um marcador. `vi` proíbe marcadores completamente (`tests/unit/i18n-vi-completeness.test.ts`).

#### portão de teste estacionado `check-vitest-exclusions` —

Um arquivo na lista `exclude` de `vitest.config.ts` é um teste que não é executado e parece uma cobertura para quem lê a árvore. Sessenta e dois arquivos foram acumulados por trás do comentário `// #8618 — pre-existing failure; remove this exclusion when fixed`. O problema #8618 foi encerrado em 11/08/2026, enquanto a lista rastreada cresceu de 45 entradas para 62, cada nova herdando um comentário apontando para um problema morto. Quando a lista foi finalmente medida arquivo por arquivo (#13204),** 51 dos 62 foram aprovados na árvore atual sem alteração de origem** .

A porta exige que cada exclusão que resolva um arquivo real (a) nomeie um problema de rastreamento e (b) apareça em `config/quality/vitest-exclusions.json` com seu status medido, portanto, adicionar uma é uma comparação revisável em um arquivo dedicado, em vez de mais uma linha em uma matriz de 60 entradas. Ele deliberadamente não executa novamente os testes excluídos — que custam ~ 10 minutos e pertencem a um trabalho periódico; os registros de inventário quando cada um foi medido pela última vez.

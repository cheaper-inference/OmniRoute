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

## Inventário de portas e perfis de execução

### Admissão de candidato

Os fluxos de trabalho CI e Quality Gates emitem, cada um, um veredicto estável: `Gate / CI` e `Gate / Quality`. A sua política de admissão versionada enumera todos os trabalhos a montante, conforme necessário ou consultivo. Um trabalho obrigatório aplicável deve ser bem-sucedido: resultados em falta, cancelados, ignorados, pendentes e desconhecidos não podem ser estabelecidos PASS. Uma classificação válida apenas para documentos ou apenas para catálogo pode tornar uma linha de código inaplicável; um PR sem código deve o trabalho `test-doc-pinned` (condição `pr-without-code`); um rascunho PR não é um candidato aceite. Um rótulo `hotfix` não dispensa provas.

Ambos os fluxos de trabalho abrangem PRs em ramificações main/release, envios para `main`, envio manual e eventos de grupo de fusão. Push, dispatch e merge-group executam a seleção completa. Pushes para `release/**` não os iniciam (2026-10-18): cada alteração já executou a matriz no seu PR e a combinação mesclada é o trabalho de Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). As bifurcações e os grupos de fusão utilizam executores alojados para trabalhos que, de outra forma, selecionam executores auto-hospedados; capacidade alojada suficiente deve ser verificada antes da implementação.

Um PR comum executa a seleção rápida. As pistas `full-code` da política de admissão (artefacto de pacotes, Electron smoke, Bun SQLite, ecossistema e clientes de protocolo) são executadas apenas num rascunho de fila Mergify ou numa execução completa: `gh workflow run ci.yml --ref <branch>`. O conjunto de integração (`test-integration`, dois fragmentos) deixou estas pistas a 28/11/2026 e é executado em todos os códigos prontos PR: embora só tenha sido executado no lote omni-queue, um PR que quebrou um teste de integração ficou verde por si só e vermelho no lote.

O navegador E2E (`test-e2e`, nove fragmentos, condição `e2e-surface`) deixou-os a 29/11/2026 pelo mesmo motivo: #21442 alterou um modal de painel, ignorou E2E no seu próprio CI e falhou uma especificação no lote omni-queue. Uma execução completa ainda o executa para cada comparação com código que não seja apenas de teste. Um PR pronto executa-o, e `Gate / CI` requer-o, quando o diff toca na superfície E2E ; outro PRs ignore. A superfície é uma saída do classificador, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), lida tanto pelo `if` do trabalho como pela condição de admissão. Lê o que o PR altera no topo da dica base: os ficheiros da fusão confirmam a execução, em relação ao seu primeiro pai (`scripts/quality/pr-merge-files.mjs`, passado com `--e2e-surface-from`). As outras flags são lidas `base.sha..head.sha`, e num PR atrás da sua base que diff também lista, invertido, o que a base mudou desde o ponto de ramificação (#21344, 103 commits atrás: 333 ficheiros contra 8). Quando a lista do commit de fusão não pode ser lida, `e2eSurface` é `true`. A superfície:

- a interface: o domínio de mudança `ui` (`src/app/(dashboard)/**` e `src/shared/components/**`), o resto do `src/app/**` sem `src/app/api/**` e sem os manipuladores de rotas (as páginas fora do painel, os layouts, `globals.css`, as páginas de erro) e o kit vendido `packages/ui-kit/**`, em cada caso sem os seus testes e documentos;
- as entradas pelas quais cada página passa: `src/proxy.ts` e `src/server/authz/**` (o pipeline authz decide o acesso a cada página, incluindo o caminho para `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (um aumento de `next`, `react` ou `@playwright/test` altera a aplicação ou o próprio executor da suite), `src/i18n/request.ts` e `src/i18n/routeNamespaces.generated.json`, sem os seus testes e documentos;
- os próprios ficheiros da suite: `tests/e2e/**` sem os ficheiros `*.test.*` (`ecosystem`, `protocol-clients` e `system-failover` pertencem a outros trabalhos; Playwright's `testMatch` é `**/*.spec.ts`, pelo que o que conta são as especificações e os módulos ao lado que importam), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (o servidor Playwright é iniciado).

Deixado de lado de propósito, este PR ainda cumpre as especificações E2E primeiro no lote omni-queue:

- `package.json` sozinho: os seus scripts mudam frequentemente e não alteram a aplicação (um aumento de dependência também altera `package-lock.json`, o que conta);
- `public/**`: ficheiros estáticos que o servidor serve tal como estão;
- `src/i18n/messages/**`: uma comparação apenas de catálogo não é código, pelo que a construção que a tarefa E2E necessita não é executada e a onda de tradução pertence ao lançamento;
- ganchos e armazenamentos partilhados fora destes caminhos: nenhum prefixo de caminho os delimita sem um grafo de importação;
- código de back-end: `src/app/api/**` e todos os manipuladores de rotas Next (`route.ts`, `.tsx`, `.js`, `.mjs`) noutros locais em `src/app/**`, como `src/app/a2a/route.ts` e `src/app/healthz/route.ts`. Um manipulador em `src/app/(dashboard)/**` permanece no domínio `ui`.

PRs que deve os nove fragmentos anteriores `Gate / CI` desde esta condição, para além de apresentar PRs à superfície:

- o PR release para `main`, assim que sai do draft: o seu merge commit carrega todo o ciclo;
- o PRs de sincronização (`main` no próximo `release/vX.Y.Z`) cuja fusão traz um ficheiro de interface ou uma das entradas acima;
- o robô PR de `chore/derived-refresh` quando muda `config/quality/e2e-timings.json`.

Cada recibo JSON identifica o SHA verificado, a execução do fluxo de trabalho e a tentativa. O CLI rejeita uma incompatibilidade checkout/event SHA. Os testes de fluxo de trabalho ligam a associação à política à lista `needs` do trabalho de veredicto, para que uma pista nova ou removida não possa desaparecer silenciosamente. Os recibos cobrem o seu próprio fluxo de trabalho, não publicação, implementação ou aspetos internos de um scanner de consultoria existente. A ativação de ambos os nomes de cheques nas regras da filial é uma alteração administrativa separada; adicionar estes empregos não protege uma filial.

### Mesclar fila

> **19/11/2026: a fila de fusão do Mergify foi desativada** (decisão do proprietário). `.mergify.yml` já não define uma fila e recusa os comandos Mergify que fundem ou reescrevem um pull request. A versão PRs é fundida manualmente sob o conjunto de regras do repositório "Exigir portões verdes na versão ativa" (`Gate / CI` + `Gate / Quality`) até que a omni-queue seja executada no modo ao vivo, e através da omni-queue depois disso ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). A manipulação do fluxo de trabalho dos rascunhos do Mergify descrito abaixo ainda está em `ci.yml` e `quality.yml`, mas nenhum rascunho do Mergify é mais aberto.

O rótulo `queue` envia um PR para a fila Mergify (`.mergify.yml`). Mergify abre um rascunho PR numa ramificação `mergify/merge-queue/`, CI executa a seleção completa aí e o PR original funde-se quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` passam.

Após um desenfileiramento, um push nem sempre recoloca o PR. Comente `@mergifyio queue` sobre isso.

### edições e redireccionamentos PR title/body

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` escutam o evento `pull_request` `edited`, que GitHub envia para duas coisas diferentes:

- **Uma mudança básica** (um redireccionamento, como em todo o congelamento de lançamentos). O evento carrega `changes.base`. A execução utiliza o grupo de simultaneidade partilhado, pelo que cancela a execução obsoleta na base antiga. Como um `synchronize`, testa a fusão de teste do GitHub do PR, mas um redireccionamento nem sempre reconstrói esta fusão: num congelamento de libertação, GitHub mantém um com menos de 12 horas e a execução testa novamente a base antiga. `scripts/release/rehome-open-prs.mjs` espera por essas 12 horas e o seu `--recheck` lista o PRs cujo CI foi executado pela última vez na base antiga. A regra está em `scripts/release/lib/test-merge.mjs`.
- **Um título ou edição do corpo** (`changes.title` ou `changes.body`, e não `changes.base`). Os bots fazem vários por pull request: o Mergify escreve o resumo da fila nos seus rascunhos, CodeRabbit o seu resumo, a aplicação Blacksmith o seu rodapé. Esta execução recebe o seu próprio grupo de simultaneidade (`-metadata-edit-<run_id>`), pelo que não pode cancelar a execução real na mesma cabeça e todos os trabalhos são ignorados, incluindo `Merge integrity`. A corrida termina `skipped`.

Um evento `edited` que não nomeia nenhuma alteração executa tudo.

As duas verificações que leem o texto são novamente executadas numa edição de título ou de corpo, num pequeno fluxo de trabalho próprio, `pr-metadata-checks.yml` (verificar `PR metadata checks`): `check-ai-attribution.mjs` no título e no corpo, e `check-pr-evidence.mjs` no corpo. Ignora rascunhos e pull requests fechadas. Nenhuma regra de ramificação ou fila exige isto, e isto não altera o veredicto de `Gate / CI`: um pull request que está vermelho por causa do seu corpo ainda precisa de um push após a edição.

Um trabalho ignorado é nomeado pela sua expressão `name:` não avaliada, pelo que cada trabalho cuja verificação um consumidor lê por nome (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) tem um nome de expressão. O trabalho ignorado de uma execução de edição nunca assume o nome necessário, e a verificação da execução real permanece com o nome mais recente para as regras de ramificação, Mergify e omni-queue. Uma verificação ignorada com o nome obrigatório seria lida como passada para as regras de ramificação e como falha no Mergify, que retirou #18961 fila em um (04/11/2026). omni-queue não permite que uma execução concluída `skipped` sobrescreva as execuções reais nessa cabeça ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). O contrato é fixado por `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` e `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Evidências retidas no redutor de aceitação

`scripts/quality/validate-release-acceptance.mjs` reduz um plano fornecido e os seus manifestos; não estabelece que o plano cubra todo o pipeline de lançamento. Os seus relatórios definem explicitamente `releaseAcceptance: false`, mesmo quando esse plano é `VERIFIED`. O fluxo de trabalho `release-acceptance.yml` ainda utiliza acessórios de sombra, e não recibos reais de construção, pacote, arranque ou promoção.

O CLI exige que `--evidence-root` verifique as provas retidas. Os ficheiros são resolvidos como `<evidence-root>/<artifact_id>/<member>` e com hash como SHA-256. Um registo PASS sem evidência, um ficheiro em falta ou alterado, um caminho inseguro ou um link simbólico impedem a verificação. Os ficheiros em falta não são equivalentes a registos vazios bem-sucedidos. As verificações SHA/run/attempt existentes permanecem independentes: os bytes correspondentes não podem resgatar um recibo obsoleto. A integridade do arquivo não é prova de autenticidade de execução ou promoção de artefacto.

### Inventário de verificação estática

O inventário npm-alias versionado e a associação de varrimento estático residem em `config/quality/gate-manifest.json`. Execute `npm run check:gate-manifest` para validar os nomes dos scripts e os comandos exatos em `package.json`; adições, remoções e desvios de comando falham tanto no gancho local como nos trabalhos de classificação de mudança em CI. Um alias não é um trabalho de fluxo de trabalho, uma instância de matriz ou um caso de teste: estas contagens não devem ser apresentadas como intercambiáveis.

Utilize `npm run quality:scan -- --list` ou `npm run quality:scan:fast -- --list` para inspecionar os alias selecionados sem os executar. O executor invoca o ponto de entrada npm, pelo que o seu tempo de execução (incluindo Bun onde configurado) é preservado. O manifesto regista os alias fora destes perfis, conforme invocados separadamente, e os comandos de manutenção são proibidos nos perfis de varrimento de leitura apenas.

Estes perfis abrangem apenas a verificação estática. Não certificam testes de produtos, cobertura, embalagem, verificações externas ou aceitação total da libertação de um candidato. A admissão do fluxo de trabalho utiliza `config/quality/admission-policy.json` e `scripts/quality/admission-verdict.mjs` ligados. Os perfis dos observadores de lançamento permanecem separados; inspecionar os seus cheques e recibos aplicáveis de forma independente. Os comandos estáticos completos do observador são declarados em `config/quality/release-green-static-profile.json`, incluindo `audit:deps`, seleção de teste de mutação e verificações de tradução. O carregador valida os comandos npm em relação às declarações package.json e CI/Quality modeladas; rejeita o desvio em vez de executar tokens de shell como argumentos. A saída SKIP/INCOMPLETE do scanner necessária não consegue estabelecer PASS. O perfil regista as suas exclusões externas e não substitui a cobertura alojada, matrizes de teste, pacote ou evidência de implementação. O inventário em prosa abaixo é uma referência, não uma prova de que um portão realmente funcionou.

Os scripts residem em `scripts/check/` (portões de política) e `scripts/quality/` (mecanismo de roquete). A fonte da verdade CI é `.github/workflows/ci.yml`.

### Libertar caminho rápido PR (`quality.yml`)

`.github/workflows/quality.yml` complementa CI em main/release PRs, envia para `main`, despacha e junta grupos. PRs utiliza verificações rápidas filtradas por caminho. A compilação duplicada permanentemente desativada foi removida; as verificações reais build/package/boot permanecem em CI. O conjunto de unidades e o vitest são executados apenas em CI (`Unit Tests (N/16)` e `Vitest`).

| Trabalho                                         | Âmbito                                                                                                                                         | Bloqueio              |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs e docs-all                                                                                                        | Sim                   |
| `Fast Quality Gates`                             | Código PRs; a estática verifica nenhuma execução de trabalho ci.yml, catracas de novo código, catraca TS7, testes de irmãos esquecidos (aviso) | Sim                   |
| `Impacted unit tests (TIA shadow)`               | Código PRs; a unidade testa os impactos da mudança, como evidência para #8084 (fora de `Gate / Quality`)                                       | Não                   |
| `Merge integrity (changelog + generated skills)` | PRs sem rascunho; changelog e sincronização de competências geradas                                                                            | Sim, incluindo garfos |

#### Relatório de testes de irmãos esquecidos

`npm run check:forgotten-sibling-tests` é executado como um passo consultivo do `Fast Quality Gates` e reutiliza o resolvedor de importação por trás do mapa de impacto de teste. Para cada módulo de produção alterado, reporta cadeias `changed module/symbol -> static consumer -> candidate sibling test` determinísticas quando o teste candidato está ausente da comparação de pull request. O resumo do Markdown e o resultado JSON são mantidos como o artefacto do fluxo de trabalho `forgotten-sibling-tests` para calibração antes de qualquer implementação de bloqueio.

As reexportações em barril e as importações dinâmicas são apenas diagnósticos de resolução; nunca criam uma descoberta bloqueadora. As exceções revistas residem em `config/quality/forgotten-sibling-allowlist.json`. Cada entrada deve nomear o teste do consumidor e do candidato, fornecer uma justificação específica e ligar um problema GitHub ou pull request. As entradas malformadas falham no fecho. As exceções não podem suprimir um teste candidato excluído ou uma comparação que adicione `.skip`/`.todo`; o enfraquecimento das asserções e outros mascaramentos permanecem pertencentes ao portão `check:test-masking` de bloqueio independente.

### Trabalho: `lint`

Executa alterações de código no PRs admitido para `main` ou `release/**`. Os blocos fundem-se em caso de falha.

| Guião (`npm run ...`)             | Valida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bloqueio                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | A versão Node.js está dentro do intervalo suportado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:cycles`                    | Importações circulares em todos os `src/` + `open-sse/` (baseado em AST, tsconfig `paths` resolvido). Bare sai 1 sempre que existe qualquer ciclo (fechado com falha desde #15281) e lista o SCCs. `check:cycles:ratchet` (o que CI executa) bloqueia quando a contagem excede o `metrics.cycles` teto em `quality-baseline.json` — atualmente 14, `direction: down`, então só pode cair (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sim (roquete)                              |
| `check:boundary`                  | Acoplamento `open-sse → src` : importações únicas de ficheiro para ficheiro do motor para a aplicação (`scripts/quality/measure-boundary.mjs`; a lista de bordas é o backlog de remediação v4 core/module-split ). Relatório consultivo = simples (igual a `quality:boundary`). `check:boundary:ratchet` (o que CI executa, também no loop de roquete `quality.yml` fast-gates) bloqueia quando a contagem excede o `metrics.boundaryOpenSseToSrc` teto em `quality-baseline.json` — semeado no 771 medido, `direction: down`; `--update` apenas diminui; relativo à base em PRs (`--base-ref`, ver abaixo)                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sim (roquete)                              |
| `check:route-validation:t06`      | Esquemas Zod presentes em todas as rotas (política de nível 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:any-budget:t11`            | a contagem `@ts-expect-error // any` não excede o orçamento (Catraca Nível 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:provider-consistency`      | Cada fornecedor no `providers.ts` tem uma entrada correspondente no `providerRegistry.ts` (e vice-versa, dentro da lista de permissões)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Sim                                        |
| `check:model-lifecycle`           | As três tabelas de encaminhamento mantidas manualmente permanecem consistentes com o instantâneo do ciclo de vida verificado (#11503): `FITNESS_TABLE` (`taskFitness.ts`) não pontua nenhum ID retirado que `REGISTRY` possa encaminhar; todo o alvo `BUILT_IN_ALIASES` está presente em `REGISTRY` e ausente do instantâneo de ID retirado; todo o id retirado ainda em `REGISTRY` é encaminhado ou listado em `allowedRetiredInCatalog`; e nenhuma origem ou destino `DEFAULT_DEGRADATION_MAP` aparece desativado nesse instantâneo. Isto não prova que um modelo seja atualmente servido por um upstream ativo. — offline é comparado com o `config/quality/model-lifecycle.json`, atualizado manualmente com `npm run quality:refresh-model-lifecycle` (rede; não ligado ao CI). `allowedRetiredInCatalog` é uma roquete de queima: adicione uma entrada apenas com um problema de seguimento.                                                                                                                                                                     | Sim                                        |
| `check:fetch-targets`             | Cada `fetch("/api/...")` no `src/` do lado do cliente é resolvido para um `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:deps`                      | Todas as dependências `npm install` -able em cada `package.json` do repositório estão em `dependency-allowlist.json`; novos pacotes não fixados ou desocupados sinalizados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sim                                        |
| `audit:deps`                      | auditoria npm de todos os cinco ficheiros de bloqueio independentes (plugins root, Electron, OpenCode v1/v2 e provider). Avisos altos e críticos bloqueiam um pull request que altera um `package.json` ou `package-lock.json` destas raízes e todas as execuções não PR (o Release-Green noturno abre base-red); outras pull requests recebem um aviso. As exceções revistas e expiradas em `config/quality/dependency-audit-exceptions.json` (partilhadas com `check:vuln-ratchet`) podem abranger avisos listados e não críticos de um pacote apenas para desenvolvimento; consulte "Exceções de aconselhamento sobre dependências" abaixo. As auditorias em falta ou com falha são INCOMPLETE e block. Os hashes e os relatórios de bloqueio por âmbito são retidos.                                                                                                                                                                                                                                                                                               | Sim                                        |
| `check:lockfile`                  | Integridade de cada `package-lock.json` rastreado (pacotes root, Electron e OpenCode ) registo — https, hashes de integridade, endereços que correspondem ao nome do pacote, sem substituições de host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sim                                        |
| `check:licenses`                  | Lista de permissões de licença SPDX para dependências de produção                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:tracked-artifacts`         | Nenhum artefacto de construção/links simbólicos `node_modules` confirmados (também é executado em pré-confirmação husky; pré-push é intencionalmente leve — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `check:ai-attribution`            | Nenhum trailer AI/bot `Co-Authored-By` ou rodapé de geração de IA em commits PR, título ou corpo — Hard Rule #16 (no loop `quality.yml` fast-gates para PR→ `release/**` — lê a carga útil do evento, no-op off PRs — e uma etapa somente PR em `ci.yml` lint para PR→ `main`; também o gancho husky `commit-msg` ; coautores humanos permitidos; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim (quando aplicável)                     |
| `check:vitest-exclusions`         | Cada eliminação Vitest nomeia um problema de rastreio e aparece em `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sim                                        |
| `check:file-size`                 | Os ficheiros de origem (`.ts`/`.tsx` em `src/`, `open-sse/`, `electron/`, `bin/`) estão dentro do `cap` e os ficheiros de teste (`*.test.ts(x)`) dentro do `testCap`; os ficheiros congelados em `file-size-baseline.json` (`frozen` / `testFrozen`) não devem ultrapassar o tamanho registado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `check:error-helper`              | Respostas de erro em executors/handlers usam `buildErrorBody()` / `sanitizeErrorMessage()` (regra rígida #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Sim                                        |
| `check:migration-numbering`       | Nomes dos ficheiros de migração: a antiga série `001`–`241` está congelada e os novos ficheiros são `YYYYMMDDHHMMSS_<description>.sql`. Na base PR rejeita uma migração removida, uma migração renomeada sem entrada de compatibilidade e uma migração fora de ordem ou editada cujo esquema final não comuta. Também é executado no gancho de pré-commit husky quando o commit prepara um ficheiro em `src/lib/db/migrations/` (apenas nomes, duplicados e séries congeladas; a comparação com a base permanece em CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:public-creds`              | Sem chave literal OAuth `client_id`/`client_secret` ou Firebase Web fora `publicCreds.ts` (regra rígida #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Sim                                        |
| `check:db-rules`                  | Nenhum SQL bruto fora dos módulos `src/lib/db/` ; sem importações de barril do `localDb.ts` (regras rígidas #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sim                                        |
| `check:known-symbols`             | Os executores fornecedores, as estratégias de encaminhamento e os tradutores registados nas suas tabelas de despacho correspondem aos ficheiros no disco — sem símbolos órfãos ou não declarados                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:route-guard-membership`    | Cada rota que gera um processo filho é classificada por `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sim                                        |
| `check:test-discovery`            | Cada ficheiro `*.test.ts` / `*.spec.ts` no repositório é recolhido por pelo menos um executor de teste (roquete: a lista órfã no `test-discovery-baseline.json` só pode diminuir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `check:test-tla-order`            | Nenhum ficheiro `node:test` em `tests/unit` regista um teste, atinge um `await` de nível superior e regista mais (#18045; ratchet: `test-tla-order-allowlist.json` só pode encolher)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sim                                        |
| `check:agent-skills-sync`         | Os artefactos de habilidades do agente gerados correspondem ao seu catálogo de origem (sem desvio). O modo Release verifica todas as habilidades; um recurso PR (modo `pr` ) verifica apenas as competências cujo texto gerado edita — consulte [Ficheiros gerados e linhas de base derivadas](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sim (quando aplicável)                     |
| `check:provider-asset-provenance` | O fornecedor logos/assets carrega uma entrada de origem registada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `lint:json`                       | Os ficheiros de configuração JSON analisam e satisfazem as regras do repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sim                                        |
| `typecheck:core`                  | compilação TypeScript sem erros (apenas avisos de aconselhamento)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sim                                        |
| `typecheck:noimplicit:core`       | Estrito `noImplicitAny` — virado para o futuro; muitos call sites pré-existentes ainda precisam de anotações                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | **Consultivo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` com âmbito definido para `src/app/(dashboard)/**` (#7033) — `typecheck:core` a lista de permissões de 27 ficheiros com curadoria não inclui nenhum painel TSX, e `next build` também nunca verifica o tipo (`next.config.mjs` define `ignoreBuildErrors: true`), pelo que as regressões de identificadores órfãos (#6625/#6909) eram invisíveis para CI. Comparações com uma linha de base de contagem per-file/per-TS-code congelada (`config/quality/dashboard-typecheck-baseline.json`, mesmo padrão de aplicação obsoleta de `check:known-symbols`) — apenas NEW erros para além da contagem de linha de base falham no portão; reduza o `--update` quando um erro pré-existente for corrigido.                                                                                                                                                                                                                                                                                                                                                              | Sim                                        |
| `check:build-typecheck`           | A verificação do tipo de produção de toda a aplicação sobre `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), a lista de permissões de 27 ficheiros da superfície `typecheck:core` e o portão do painel não cobrem. Diferenças contra `config/quality/build-typecheck-baseline.json`; uma contagem nova ou aumentada por (ficheiro, código) falha, uma contagem mais baixa solicita que aumente. `--update` recusa enquanto a execução contém um par novo ou elevado, a menos que `--force-regressions` seja aprovado, e recusa um ficheiro recentemente silenciado, a menos que `--force-nocheck` seja aprovado, pelo que alargar a linha de base para ficar verde e conceder um silêncio permanente são dois atos deliberados separados. Um `--force` simples é rejeitado. Verifica também o âmbito de construção do `@ts-nocheck` em relação ao `config/quality/ts-nocheck-baseline.json`, porque um ficheiro que o utiliza não reporta qualquer diagnóstico e, de outra forma, seria invisível para todos os portões. | Sim                                        |

#### Dois programas de verificação de tipo respondem de forma diferente

`typecheck:core` e o `check:build-typecheck` compilam programas diferentes sob opções diferentes, e o mesmo ficheiro pode estar limpo num e cheio de erros no outro.

`tsconfig.build.json` define `"strict": false`, então `noImplicitAny` está desativado. A configuração principal compila uma lista de permissões de 27 ficheiros com opções mais restritas e segue o gráfico de importação de cada entrada, para que os ficheiros que nunca aparecem no programa de compilação ainda sejam verificados aí.

A consequência é importante ao julgar se um ficheiro é digitado:** zero diagnóstico sob `check:build-typecheck` não significa zero** . A remoção `@ts-nocheck` de 26 ficheiros mostrou 23 deles limpos no programa de compilação; dezasseis deles revelaram cerca de 120 erros implícitos no estrito. Verifique ambos antes de chamar um ficheiro limpo.

### Trabalho: `quality-gate`

É executado após `lint` (lê o relatório ESLint do trabalho lint), em paralelo com os fragmentos da unidade e `test-coverage`: não espera pela cobertura. Os blocos fundem-se em caso de falha.

| Argumento                    | Valida                                                                                                                                                                        | Bloqueio                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `quality:collect`            | Emite `quality-metrics.json` (contagens ESLint warning/error do relatório do trabalho lint, cobertura OpenAPI e i18n UI ; nenhum relatório de cobertura neste trabalho)       | Sim (a montante do torniquete) |
| `quality:ratchet`            | Cada métrica em `quality-baseline.json`, exceto `coverage.*`, não regrediu (`--allow-missing --except coverage.`; ESLint warnings linha de base ≤ )                           | Sim                            |
| `check:duplication`          | A duplicação de código (jscpd@4) não excede a linha de base no `quality-baseline.json`                                                                                        | Sim                            |
| `check:complexity`           | A complexidade ciclomática ao nível do ficheiro não excede o limiar (núcleo ESLint `complexity` + `max-lines-per-function`)                                                   | Sim                            |
| `check:cognitive-complexity` | Torniquete de complexidade cognitiva (`eslint-plugin-sonarjs`) — passagem ESLint separada; CI executa ambos fundidos como o único passo `check:complexity-ratchets`           | Sim                            |
| `check:dead-code`            | Torniquete de exportações/ficheiros não utilizados (knip) não regride em relação à linha de base                                                                              | Sim                            |
| `check:compression-budget`   | O orçamento de referência de compressão — por mecanismo de poupança de tokens não deve regredir                                                                               | Sim                            |
| `check:type-coverage`        | A roquete digitada por percentagem (`type-coverage`) não regride; inclui em grande parte `typecheck:noimplicit:core`                                                          | Sim                            |
| `check:codeql-ratchet`       | A contagem de alertas CodeQL abertos não regride (lê via `gh api`; salto gracioso sem token) cadência de atualização — e acionamento manual: consulte "CodeQL roquete" abaixo | Sim                            |
| `check:type-scale-ratchet`   | Escala do tipo de kit: tamanhos abaixo de 12 px e `font-bold` em `src/` apenas diminuem (`typeScaleSubFloorSizes`, `typeScaleFontBold`); também no gancho de pré-confirmação  | Sim                            |

#### A roquete de cobertura funciona em `test-coverage`

As métricas `coverage.*` de `quality-baseline.json` não são julgadas em `quality-gate`. O trabalho `test-coverage` ("Cobertura") julga-os sozinho, logo após o passo que constrói o relatório fundido (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantém as métricas cujo nome começa pelo prefixo, `--except <prefix>` mantém todas as outras métricas (`scripts/quality/lib/metric-filter.mjs`). Com `--only coverage.` o coletor lê o resumo da cobertura e nada mais: nenhum ESLint walk e nenhum artefacto lint, pelo que `test-coverage` não depende de `lint`.
- A execução em `test-coverage` é rigorosa: não tem `--allow-missing`, pelo que uma métrica `coverage.*` da linha de base que o relatório não carrega falha no trabalho. Um filtro que não seleciona nenhuma métrica de base (um erro de digitação no prefixo) sai de 2 em vez de passar com zero métrica.
- Cada métrica da linha de base é avaliada por exatamente um dos dois trabalhos; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lê a linha de base e `ci.yml` e falha quando as duas fatias se sobrepõem ou deixam uma métrica de fora.

Porquê a divisão: `quality-gate` costumava esperar pelo `test-coverage` apenas para ler o resumo da cobertura, o que colocava todo o trabalho no final do caminho crítico CI, e o seu `--allow-missing` transformava um relatório de cobertura em falta numa catraca de cobertura ignorada. As torniquetes determinísticas executam agora o que quer que aconteça com os fragmentos da unidade ou com o trabalho de cobertura. Uma regressão de cobertura falha no trabalho `test-coverage` (assinalar "Cobertura") e já não em "Catraca de qualidade".

#### Cobertura da unidade: fundida por fragmento

Cada fragmento `test-unit` duplica a sua própria cobertura V8 em bruto e `test-coverage` duplica os 16 resultados no relatório que decide. Em cada evento (um pull request, um push, um omni-queue candidato, `merge_group`, um despacho):

- cada fragmento executa o conjunto com cobertura V8 bruta, sela-o (`prepare-v8-coverage.mjs pack`), dobra o artefacto selado num agregado parcial (`prepare-v8-coverage.mjs merge-shard`, com a admissão, a verificação e a dobra `prepare` utiliza) e carrega-o como `coverage-partial-<attempt>-<shard>`. O parcial transporta o manifesto bruto selado a partir do qual foi dobrado (`pack-manifest.json`, byte a byte). Um fragmento verde não transporta mais nada; um fragmento vermelho ainda carrega os seus ficheiros em bruto como `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` escolhe o produtor de cada shard com `select-v8-coverage.mjs <receipt> 16 partial` (a última tentativa do shard, bem-sucedida, com as suas etapas de empacotamento, fusão e upload concluídas: a regra que os artefactos em bruto seguiram, sob a sua própria política de receção `v8-shard-partial-provenance-v1`), descarrega estes 16 parciais por ID do artefacto, dobra-os (`prepare-v8-coverage.mjs combine`) e renderiza o relatório c8 com os limites e a catraca de cobertura acima.

Falha ao fechar. `combine` interrompe o trabalho antes de c8 ser executado quando um parcial está em falta, é de outra tentativa, execução ou candidato, foi alterado (o seu hash comprimido ou em bruto), é um artefacto em bruto sob o nome de um parcial, não é aquele que o recibo escolheu, foi fundido sob outra raiz de checkout que não as outras, ou declara entradas em bruto, bytes ou fontes candidatas diferentes do manifesto selado que carrega. `prepare` e `merge-shard` recusam um parcial sob o nome de um artefacto em bruto, e cada fragmento esperado deve trazer cobertura instrumentada. A verificação do manifesto selado é declarativa: prova que o parcial e o manifesto que transporta concordam, não que o parcial foi dobrado a partir destes ficheiros brutos, pelo que um parcial forjado e selado novamente com um manifesto correspondente passa, como um artefacto bruto forjado passou antes. `tests/unit/build/v8-shard-partials.test.mjs` e `tests/unit/build/v8-partial-selection.test.mjs` fixam as recusas; `tests/unit/build/ci-coverage-per-shard.test.mjs` fixa o fluxo de trabalho e executa os seus passos de ponta a ponta.

Medido nas execuções reais (46251359087 e 46277472990): uma parcial pesa 25–29 MB em que o artefacto bruto do fragmento pesava 2,6–2,8 GB. Um fragmento dura mais 40 a 70 segundos: `merge-shard` demora 55 a 90 segundos e o carregamento em bruto que substitui demora 15 a 26 segundos. O fragmento mais lento medido com a fusão interna demorou 27,8 minutos, cerca de 7 abaixo do limite `test-unit` de 35 (em cada evento). A etapa de fusão tem dois limites, pelo que uma fusão suspensa falha na etapa e o fragmento ainda mantém os seus ficheiros brutos: o comando é executado sob `timeout --kill-after=30s 300` dentro do shell do trabalho, e o `timeout-minutes` de 6 minutos da etapa permanece como backstop do agente executor. O teto do agente por si só não disparou quando o fragmento 3 do candidato b156 bloqueou (trabalho 142010779551, cancelado no limite de trabalho 30 minutos depois). O seu heap é de 2.048 MB por isolado V8: o thread principal e até 4 threads de verificação estão dentro dos 16 GB do executor, onde 8.192 MB cada um permitia 40 GB. O tempo volta em `test-coverage`: já não descarrega os artefactos em bruto (126–259 s; 211 MB de parciais em vez de 21,8 GB), já não liberta o disco do executor primeiro (52–147 s; um executor alojado tinha 87 GB livres antes da execução do passo) e já não executa a dobra em bruto, o que fez com que o Merge + report + gate levasse 711–764 é; `combine` demorou 26–29 s.

**Uma alteração nos números.** A dobra por fragmento concorda com a dobra completa de cada entrada bruta na contagem de execução em cada deslocamento de cada função (87.079 funções comparadas nessa execução, nenhuma com uma contagem diferente), e assim por diante, instruções, linhas e funções, que eram idênticas. Não concorda sobre a forma como os intervalos adjacentes são aninhados: a biblioteca de fusão une intervalos adjacentes de contagem igual em cada passo, pelo que o aninhamento depende da ordem em que as amostras se encontram e c8 conta uma ramificação por intervalo. Nesta execução, a dobra por fragmento contou com mais 1.360 ramos cobertos e mais 1.359 ramos no total: 84,86% passaram a ser 84,93% (+ 0,07 ponto). É uma mudança única no método, não um ruído: reordenar as mesmas entradas da dobra completa moveu a sua contagem de ramos em um máximo de 5 em 10.838 numa amostra de 159 ficheiros brutos. A catraca de cobertura não se move por causa disto: `coverage.branches` (linha de base 65.08, direção para cima) só falha numa queda, e `--require-tighten` é consultivo enquanto `_policy.requireTighten` é `false` (a fase de velocidade). A linha de base é medida novamente pelo lançamento, nunca por esta alteração.

**Como a mudança foi decidida.** Até à mudança, a fusão por fragmento era executada à sombra nas pull requests, junto à dobra completa, e `scripts/ci/compare-v8-coverage-shadow.mjs` comparou os dois (artefacto `coverage-shadow-compare`, mantido durante 14 dias). O seu `acceptable` também exigia que os totais das ramificações permanecessem dentro do ruído de ordem medido (0,05% da referência), que a diferença de aninhamento acima excede por construção, pelo que o critério da mudança é `equivalent`: as mesmas entradas, scripts, funções e mapas de origem, a mesma contagem em cada deslocamento e instruções, linhas e funções idênticas. A dobra completa (`prepare`, que `select-v8-coverage.mjs` ainda serve quando não é nomeado qualquer tipo) e a comparação permanecem para uso local: dobrar os mesmos artefactos em bruto selados nos dois sentidos e comparar.

**Limite conhecido.** Um parcial não transporta qualquer evidência de transformação, pelo que `combine` não pode projectar o layout de um fragmento de uma fonte no de outro: recusa parciais fundidos sob diferentes raízes de checkout antecipadamente (`partial-checkout-roots-differ`). Os executores alojados fazem o check-out de um caminho, para que os fragmentos nunca sejam diferentes. A variável de repositório que envia os fragmentos de teste de um pedido pull para os slots auto-hospedados (desativada desde 28/10/2026) executa-os em caminhos diferentes: ativado, o trabalho de cobertura de cada pedido pull falha com esta recusa até que os parciais carreguem esta evidência (`docs/ops/RUNNER_BOX.md`).

Sabe-se que um caso altera as contagens de execução: uma amostra ao nível da função (sem detalhes de bloco) que transporta uma contagem. O V8 reporta funções sem detalhes de bloco apenas quando nunca foram executadas, e nenhuma com contagem apareceu em 171 mil amostras de funções reais; a fusão incremental manteria a contagem das duas primeiras amostras, pelo que o resultado dependeria de quais as amostras que se encontrassem primeiro.

### Trabalho: `quality-extended`

Trabalho misto, sem nível de trabalho `continue-on-error`: um passo que passa `--ratchet` falha o trabalho numa regressão medida vs `quality-baseline.json`. Apenas `check:circular-deps` e a etapa de instalação do scanner são consultivas (nível de etapa `continue-on-error: true`). Os scanners externos são instalados através de `gh release download`; `check:secrets` salta automaticamente (saída 0) quando gitleaks está ausente, enquanto `check:vuln-ratchet`, `check:workflows` e `check:openapi-breaking` falham quando a sua medição está em falta.

| Argumento                | Valida                                                                                                                                                                                                                          | Bloqueio                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `check:circular-deps`    | Sem dependências circulares (dpdm)                                                                                                                                                                                              | **Consultivo**                                        |
| `check:bundle-size`      | O tamanho do pacote não excede o limite; um tamanho incomensurável também falha                                                                                                                                                 | **Bloqueio com --ratchet**                            |
| `check:secrets`          | Varrimento secreto (gitleaks) — ignora se o binário estiver ausente                                                                                                                                                             | **Bloqueio com --ratchet**                            |
| `check:vuln-ratchet`     | Vulnerabilidades de dependência (osv-scanner) não regridem — `--ratchet` falha como INCOMPLETE (saída 2) se não for medida                                                                                                      | **Bloqueio com --ratchet**                            |
| `check:workflows`        | Lint de workflow (actionlint + zizmor); scanners missing/broken, relatórios inválidos ou linha de base da catraca em falta falham como INCOMPLETE. As descobertas válidas seguem a política strict/advisory/ratchet selecionada | Execução necessária; bloqueio de roquete zizmor em CI |
| `check:openapi-breaking` | Public API contract against pinned event commits (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); required measurement fails closed                                                      | **Bloqueio com --ratchet**                            |

#### Cobertura de digitalização secreta e histórico do Git

`check:secrets` verifica a lista de diretórios limitados (`SECRET_SCAN_DIRS`) e, num diretório temporário, os ficheiros rastreados na raiz do repositório. A lista inclui `tests/` e `docs/`. O diretório raiz temporário mantém `node_modules/` e todos os outros diretórios fora do caminho, para que o portão permaneça dentro do orçamento de tempo do trabalho. Um teste de regressão falha quando um destes locais é eliminado da varredura. Os valores falsos conhecidos nos acessórios de teste e nos exemplos de documentação são listados individualmente em `.gitleaks.toml`, cada um com o seu motivo; um novo valor ainda conta como uma descoberta.

A história completa do Git é** não** digitalizado de acordo com uma programação. A varredura da árvore de trabalho CI cobre todos os locais rastreados acima e a varredura `--staged` pré-commit cobre os ficheiros preparados de cada commit, mas nenhum deles reivindica cobertura histórica. Uma caminhada recorrente no histórico `gitleaks git` verificaria novamente cada blob histórico em cada execução, precisaria da sua própria linha de base para acessórios de teste cujos caminhos mudaram desde que foram confirmados e cresceria sem limites à medida que o histórico cresce; este custo contínuo não foi aceite para este portão. Se houver suspeita de fuga no histórico, execute `gitleaks git` localmente no intervalo afetado e rode a credencial.

### Trabalho: `docs-sync-strict`

É executado para documentos ou alterações de código admitidos PRs para `main` ou `release/**`. Os blocos fundem-se em caso de falha. A tarefa `docs-gates` no `quality.yml` também executa `check:docs-all` para estas alterações.

| Argumento                      | Valida                                                                                                                                                                               | Bloqueio                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `check:docs-all`               | Meta-gate que executa os 6 sub-gates abaixo sequencialmente                                                                                                                          | Sim                        |
| ↳ `check:docs-sync`            | Consistência de versão CHANGELOG e OpenAPI, espelhos `llm.txt` estritos quando o PR edita a raiz e verificações de espelho completo no modo de libertação                            | Sim                        |
| ↳ `check:docs-counts`          | Contagens em prosa (contagem de fornecedores, contagem de migrações, etc.). Dois modos: `pr` no recurso PRs, `release` noutro local — ver "Valores derivados" abaixo                 | Sim                        |
| ↳ `check:env-doc-sync`         | Cada env var em `.env.example` é documentado numa tabela de documentos e vice-versa                                                                                                  | Sim                        |
| ↳ `check:deprecated-versions`  | Sinaliza versões explicitamente atribuídas ao OmniRoute (3.6. x e anteriores). Ignora datas.                                                                                         | Só com `--strict`          |
| ↳ `check:doc-links`            | As ligações de remarcação interna em documentos são resolvidas para ficheiros reais (formato `[text]`/`(path)` )                                                                     | Sim                        |
| ↳ `check:fabricated-docs`      | Rotas, env vars, comandos CLI, nomes de ganchos e caminhos de ficheiros citados nos documentos existem na base de código. Portão rígido via `--strict`; falha suave sem sinalizador. | Sim (via `--strict` em CI) |
| `check:cli-i18n`               | As chaves CLI `t()` existem em `bin/cli/locales/en.json` (ambos os modos); Paridade pt-BR/zh-CN/zh-TW com `en.json` apenas no modo de libertação                                     | Sim                        |
| `check:openapi-coverage`       | A especificação OpenAPI cobre pelo menos um piso reduzido de percursos reais                                                                                                         | Sim                        |
| `check:openapi-security-tiers` | As anotações da camada de segurança no `openapi.yaml` são consistentes com as classificações `routeGuard.ts`                                                                         | **Bloqueio (uma direção)** |
| `check:openapi-routes`         | Cada caminho em `openapi.yaml` resulta num `route.ts` real (anti-alucinação)                                                                                                         | Sim                        |
| `check:docs-symbols`           | Cada referência `/api/...` em `docs/**/*.md` resulta num `route.ts` (anti-alucinação) real                                                                                           | Sim                        |
| `i18n translation drift`       | espelhos `docs/i18n/**` vs `.i18n-state.json` aviso — no PRs (os espelhos são actualizados pela onda de tradução), rigoroso no push e nocturno                                       | **Consultivo** em PRs      |

#### Os espelhos de tradução são ficheiros derivados (modo PR vs modo de libertação)

A onda de tradução (`docs/i18n-*` / `chore/i18n-*`, incluindo o `i18n-mirror-refresh.yml` agendado) e a atualização de lançamento reescrevem os espelhos traduzidos e `.i18n-state.json`. A funcionalidade PRs que altera a raiz `llm.txt` também confirma as suas cópias mecânicas. As portas espelhadas resolvem o seu modo através de `scripts/check/lib/gateMode.mjs` por esta ordem, `--mode=pr|release`, `OMNIROUTE_GATE_MODE` e, em seguida, o evento Actions. As execuções locais são padronizadas como `release`.

- `check:docs-sync` executa todas as verificações no modo de libertação. O modo PR verifica as versões package.json/OpenAPI, os cabeçalhos raiz CHANGELOG e os documentos substituídos. Um branch principal declarado como redator de tradução em `config/quality/derived-paths/*.json` executa ambas as verificações de espelho estritamente. Um PR que edita `llm.txt` ou as suas cópias executa a verificação estrita `llm.txt`, e um PR que edita espelhos CHANGELOG traduzidos executa a verificação estrita CHANGELOG. Ambos os trabalhos de documentos utilizam o primeiro pai do commit de fusão Actions PR como base diff. Quando um PR altera a raiz `llm.txt`, execute `node scripts/i18n/sync-llm-mirrors.mjs` e confirme a sua saída com a alteração da raiz. Para outros PRs a verificação de consistência tolera o desvio `llm.txt` herdado quando cada espelho existe, mantém o seu separador `---` e carrega o corpo raiz ou o corpo partilhado pela maioria dos espelhos.
- `check:pr-derived-paths` permite estas cópias mecânicas juntamente com uma alteração raiz `llm.txt` quando as cópias confirmadas correspondem à saída da fotocopiadora das versões base, incluindo os seus cabeçalhos de localidade. Outras traduções seguem as regras existentes sobre famílias derivadas.
- O gancho de pré-confirmação executa `check-docs-sync.mjs --mode=pr` porque uma execução local simples é padronizada para o modo de libertação, onde um espelho obsoleto herdado da base bloquearia cada confirmação subsequente até que a onda de tradução fosse executada. A mesma regra aplica-se a qualquer portão com reconhecimento de modo executado por um gancho Husky, com o gancho a passar por `--mode=pr` e as execuções de modo de libertação a fornecer o veredicto estrito.
- Testes de unidade de conteúdo espelhado (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) O modo de libertação — afirma cada localidade. O modo PR apenas afirma os espelhos que são atuais com a fonte em inglês de acordo com `.i18n-state.json` (hash de ficheiro inteiro ou o hash da secção gravada da secção dos pinos de teste) e ignora os obsoletos com um motivo. As verificações de proveniência `target_hash` são executadas para cada local em ambos os modos. A frescura é por `##` mais uma secção de espaço, a unidade `run-translation.mjs` hashes; uma secção longa (o inventário de portas deste ficheiro é cerca de metade dele) significa que qualquer edição nele deixa estes espelhos obsoletos e as suas afirmações no modo PR saltam até à próxima onda. Uma âncora que a fonte inglesa já não contém recorre à comparação do ficheiro inteiro.
- `i18n translation drift` — consultivo sobre PRs, rigoroso no push, noturno e no lançamento cortado, portanto, um espelho obsoleto não pode ser enviado num lançamento.

`scripts/i18n/sync-llm-mirrors.mjs` (também exportado como `syncLlmMirrors()`, com `--dry-run`) reescreve os espelhos `llm.txt` no PR que altera a sua origem. A atualização da versão, a onda de tradução e o `i18n-mirror-refresh.yml` agendado também o executam. A atualização agendada deteta desvios herdados com uma simulação e sincroniza cópias antes de `check:docs-all`.

Os doze README SVGs sob `docs/diagrams/` são gerados (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regenera todos eles). Cada um tem um teste de unidade de comparação de bytes (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) que falha quando o ficheiro confirmado está obsoleto no modo de libertação; num PR, `check:generated-artifacts` julga um SVG as edições PR e o desvio da base é deixado para a actualização da versão (consulte [Ficheiros gerados e linhas de base derivadas](#generated-files-and-derived-baselines-written-at-release) ) — e `check:docs-counts` lê números canónicos dos seus nós `<text>` — e é por isso que a etapa de estrutura de tópicos mantém cada string delineada no ficheiro como invisível `<text>`. A verificação de números canónicos SVG lê os ficheiros listados em `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, mais `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`; as declarações free-forever, entrada de catálogo, pool recorrente e fatores de pontuação são também `promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. As contagens que estes geradores extraem (total do fornecedor, ferramentas MCP, estratégias de encaminhamento, fornecedores gratuitos para sempre, …) vêm do instantâneo de factos `docs/reference/derived-facts.json` até `scripts/docs/readmeFacts.mjs`, não de literais, pelo que a regeneração de um diagrama em qualquer ramo reproduz o ficheiro confirmado. `free-tier-budget.svg` extrai as suas linhas do mesmo instantâneo (`code.freeTierBudget`, o resumo do catálogo que os registos da investigação de factos), pelo que uma alteração em `FREE_MODEL_BUDGETS` chega ao cartão na próxima actualização, em vez de tornar CI vermelho.

### Valores derivados: os modos de porta `pr` e `release`

Um recurso PR nunca grava um valor que depende do estado da sua base: fornecedor, migração, contagens de ferramentas e estratégias MCP, os números README SVG, o instantâneo dos factos. Uma etapa recalcula todos eles, `npm run release:refresh-derived`, executados pelo lançamento e pela atualização derivada noturna PR. Então** entre os lançamentos, a base está por detrás do código ativo por design** , e uma porta ou teste que comparasse a árvore com o código ativo ficaria vermelho em cada PR depois de um irmão adicionar um fornecedor. As portas que julgam os valores derivados são, portanto, executadas num de dois modos, resolvidos por `scripts/check/lib/gateMode.mjs` (vitória na primeira partida):

1. `--mode=pr|release` na linha de comandos;
2. a variável de ambiente `OMNIROUTE_GATE_MODE` (`pr` ou `release`);
3. automático, a partir do evento GitHub Actions: um `pull_request` cuja cabeça não é `release/v*`, um `merge_group` ou um push para `omni-queue/**` → `pr`; tudo o resto (push, agendamento, expedição, lançamento PR `release/v* → main`, qualquer execução local) → `release`.

O que `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) falha em cada modo:

| Modo      | Falha                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Precisa dos factos ao vivo |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Cada verificação, igualdade estrita em relação aos factos recolhidos da árvore (o comportamento que o portão sempre teve): uma contagem obsoleta, versão, piso de cobertura ou número SVG é um desvio STRICT                                                                                                                                                                                                                                                                                | Sim                        |
| `pr`      | Apenas o que a alteração fez foi diferente da base PR com os mesmos extratores de declarações: (1) um valor gerido que não existia na base para essa verificação e ficheiro ("PR editou um número gerido — restaurou a linha para o texto base"); (2) uma reivindicação obrigatória da base carregada e da cabeça perdida. Os invariantes de conteúdo que não necessitam de factos são executados como no modo de libertação; as verificações apenas de lançamento são listadas e ignoradas | Não                        |

Os ficheiros de instruções do agente carregam** Não** contagem derivada: `AGENTS.md`, `llm.txt` (e as suas cópias `docs/i18n/*/llm.txt` ), o bs `AGENTS.md` fork, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` e cada `skills/*/SKILL.md` apontam para a fonte (por exemplo `ROUTING_STRATEGY_VALUES` em `src/shared/constants/routingStrategies.ts`) e para `npm run facts` em vez disso. A invariante "Sem contagens derivadas (ficheiro de instrução do agente...)" falha numa contagem (fornecedores, migrações, ferramentas e escopos MCP, estratégias de encaminhamento, fatores de pontuação, pacotes de modo) em ambos os modos, pelo que a atualização da versão nunca necessita de reescrever um ficheiro de instruções.

No modo `pr` as ramificações do escritor podem editar valores geridos: `chore/derived-*` (a atualização noturna PR), `release/v*` e as ondas de tradução `docs/i18n-*` e `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Os lotes de fila (`merge_group`, Mergify drafts, `omni-queue/**`) não são julgados novamente: somam PRs o portão já julgado um a um.

Códigos de saída: `0` clean · `1` STRICT drift (ou soft drift com `--strict`) ou uma violação de valor gerido · infraestrutura `2` — os factos do código não puderam ser recolhidos (a análise tsx falhou ou expirou; o tempo limite é `OMNIROUTE_FACTS_TIMEOUT_MS`, padrão 600000 ms) ou, em CI, a base PR diff não pôde ser resolvida. Uma saída 2 nunca é uma divergência de documentação: execute novamente o trabalho ou repare o ambiente.

Onde cada modo é executado:

| Onde                                                                                                                         | Modo                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recurso PR — `ci.yml` job `docs-sync-strict`, `quality.yml` passo "Precisão dos documentos"                                  | `pr` (automático); o trabalho passa a base como `BASE_SHA` e faz o check-out com `fetch-depth: 2`                                                                                                               |
| `merge_group`, `omni-queue/**` candidatos, a lista completa de portas do trem de fusão                                       | `pr`                                                                                                                                                                                                            |
| Libertar PR (`release/v* → main`), pushes, execuções programadas e manuais                                                   | `release`                                                                                                                                                                                                       |
| Libertação-Verde (`scripts/quality/validate-release-green.mjs`)                                                              | os itens HARD são executados com `OMNIROUTE_GATE_MODE=pr` ("a base partiu?"); o item DRIFT `derived-refresh` executa `npm run release:refresh-derived -- --check` (visão estrita, nunca abre uma base vermelha) |
| Libertação (fases `/generate-release` 0a e 1; a ligação de competências é uma alteração separada aprovada pelo proprietário) | `npm run release:refresh-derived` grava os ficheiros derivados; as próprias verificações do PR release são executadas no modo `release`                                                                         |
| `nightly-derived-refresh.yml` (diariamente, `release/vX.Y.Z` mais elevado, ignorado no release-freeze)                       | `npm run release:refresh-derived -- --profile=nightly`; num diff ele mantém ONE PR aberto em `chore/derived-refresh`; nunca se funde                                                                            |

Os comandos por trás disto:

- `npm run facts` imprime cada número derivado como JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` imprime um valor, `--snapshot` lê o instantâneo confirmado em vez da árvore ativa. Saída 2 quando os factos não puderem ser recolhidos.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recomputa os ficheiros derivados numa passagem, por esta ordem (IDs de passo para `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (o instantâneo), `docker-pulls`, `numbers` (o plano de reescrita do portão de contagem aplicado aos documentos e depois transportado para os seus espelhos `docs/i18n/` ), `readme-diagrams`, `skills` (gerado `SKILL.md`), `e2e-timings` (ignorado até que a árvore envie `syncE2eTimings`), `ui-keys` (remove as chaves `en.json` descartadas e, com `--rewritten-since=<ref>` — padrão `origin/main` — reenfileira os valores em inglês reescritos desde a última versão; os valores são traduzidos na mesma execução pelo back-end configurado no ambiente ou em `.env` (`OMNIROUTE_TRANSLATION_*`, apenas essas chaves são lidas) ou pelo mecanismo Google. Sem um back-end, ele nunca grava marcadores `__MISSING__` : o perfil de lançamento falha, o nightly ignora as chaves e `--allow-untranslated` as grava de propósito), `llm-mirrors` e `verify-generated` (após uma escrita, `check:generated-artifacts` e `check:agent-skills-sync` no modo de libertação devem passar; ignorados em `--check` e quando `--only` o deixam de fora; uma falha é a saída 2). A etapa `changelog` é opcional (`--with-changelog`, apenas perfil de lançamento). `--profile=nightly` nunca toca numa reivindicação de versão. Com `-- --check` não grava nada e sai de 1 quando algum ficheiro é alterado ou um valor gerido necessita de uma edição manual (enumerando ambos); saída 2 em caso de falha da infraestrutura. `--json` imprime o resultado como JSON. O passo `docker-pulls` soma as contagens pull de `diegosouzapw/omniroute` e `cheaperinference/omniroute` no Docker Hub e escreve o crachá formatado em `docs/badges/docker-pulls.json`. O passo é ignorado em `--check` e a atualização continua com qualquer ficheiro de crachá existente intacto se um pedido Docker Hub falhar.
- `docs/reference/derived-facts.json` é o instantâneo dos factos que a última atualização utilizou. Só a atualização escreve. Os geradores README SVG lêem-no e os testes unitários em tempo de PR comparam os documentos confirmados e os ficheiros gerados com ele — nunca com o código activo. A única comparação ao vivo da suite é "a atualização da versão fecha o ciclo" em `tests/unit/check-docs-counts-sync.test.ts`: com os factos ao vivo, o plano de reescrita da atualização aplicado na memória não deixa desvio STRICT que não reporta, e o replaneamento não muda nada.

Para reproduzir localmente (uma execução local é padronizada como `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Sem uma base resolvível (sem `BASE_SHA`/`BASE_REF`, sem `origin/release/v<version>` local ) uma execução local `pr` imprime um aviso e ignora o diff em vez de falhar.

### Trabalho: `i18n-ui-coverage`

| Argumento                         | Valida                                                                                                                                                                                                                | Bloqueio                        |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check-ui-keys-coverage` (inline) | A cobertura da chave UI i18n é ≥ 65%                                                                                                                                                                                  | Sim (ambos os modos)            |
| `check:ui-icu`                    | Cada mensagem de cada catálogo UI é compilada com `IntlMessageFormat`                                                                                                                                                 | Sim (ambos os modos)            |
| `check-ui-value-drift` (inline)   | Um inglês reescrito** valor** não deixa nenhuma tradução obsoleta para trás                                                                                                                                           | Sim (apenas modo de libertação) |
| `check-new-key-coverage` (inline) | UM** novo** A chave inglesa é traduzida em cada localidade — um marcador `__MISSING__:` é rejeitado                                                                                                                   | Sim (apenas modo de libertação) |
| `check-key-completeness` (inline) | Todo o catálogo UI (e, com `--catalog=cli`, todo o catálogo CLI ) transporta exactamente o conjunto de chaves do seu `en.json`; no modo `pr`, cada catálogo que o PR alterou em relação a si próprio na base de fusão | Sim (ambos os modos)            |
| `check-translation-ratio`         | A proporção de tradução real por localidade (idêntica ao inglês/espaço reservado/folhas em falta fora da lista de permissões) não deve exceder `config/quality/i18n-translation-baseline.json` + slack                | Sim (apenas modo de libertação) |

Necessita `fetch-depth: 0` — a porta de desvio de valor compara `en.json` com a base de fusão.

**Dois modos (desde 13/11/2026).** Uma funcionalidade PR adiciona ou reescreve chaves em `en.json` (e `bin/cli/locales/en.json`) e não afeta qualquer outro código de idioma; `check:pr-derived-paths` (trabalho `pr-test-policy`, família `config/quality/derived-paths/translation.json`) falha num recurso PR que faz isto. As outras localizações são concluídas uma vez por versão por `release:refresh-derived`, que chama `syncUiKeys()` em `scripts/i18n/sync-ui-keys.mjs` (adicionar chaves em falta, remover as que foram descartadas, marcar traduções de inglês reescrito com `rewrittenSinceRef`, traduzir) ou por uma onda de tradução. As portas lêem o modo de `scripts/check/lib/gateMode.mjs`: no modo `pr` (recurso PRs, `merge_group`, `omni-queue/**`) as portas do modo de libertação acima imprimem `SKIP reason=pr-mode` e saem 0; no modo `release` (o lançamento PR, push para `main`, `workflow_dispatch`, execuções locais) são rigorosos como antes, e no lançamento PR os que reconhecem diferenças obtêm `BASE_REF=origin/main`, por isso julgam cada chave que o ciclo adicionou ou reescreveu. Visualize o veredicto do recurso PR localmente com `--mode=pr`.

Um PR que ainda altera os catálogos de localidade no modo `pr` (uma onda de tradução, a actualização da versão, uma correcção apenas de tradução) não é ignorado: `check-key-completeness` julga cada catálogo alterado em relação ao mesmo catálogo na base de fusão (`scripts/i18n/lib/touched-catalogs.mjs`) e falha numa chave que o catálogo perdeu, uma chave `en.json` em falta, uma tradução real transformada num marcador `__MISSING__:` ou no texto em inglês, ou um valor que já não interpola o placeholders/tags de uma string em inglês que o PR não tocou. Um catálogo novo no PR deve conter todo o conjunto de chaves `en.json`. Isto abrange, para os catálogos que um PR toca, o que a proporção e as portas de paridade CLI veriam.

Os testes de unidade de paridade de localidade (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) seguem os mesmos modos através de `tests/_helpers/localeParityMode.ts`: no modo `pr` ignoram as asserções de paridade de chave e deixam para o lançamento atualizar a paridade do espaço reservado das chaves cujo inglês mudou desde a base de mesclagem (cada chave quando o checkout superficial do trabalho de teste de unidade não consegue lê-la). Esse ajudante é o** apenas** salto condicional de modo sancionado: `check:test-masking` conta `.skip(` e `{ skip: true }`, mas não o `{ skip: "<reason>" }` calculado que ele retorna, então `tests/unit/locale-parity-mode.test.ts` fixa a lista de testes permitidos para usá-lo — adicionar um é uma edição revista dessa lista.

#### `check-ui-value-drift` — portão de tradução obsoleto

Capta aquela regressão que as outras portas estruturalmente não conseguem ver: um valor em inglês é reescrito e as traduções derivadas do _anterior_ inglês ficam para trás, para que os utilizadores que não falam inglês continuem a ler cópias com palavras fidedignas, agora erradas.

Isto foi enviado de verdade. `oauthModal.googleOAuthWarning` foi reescrito quando chegou o auxiliar de início de sessão Antigravity (#5203);** 39 de 43 localidades** manteve o texto informando os operadores para "copiar o URL completo e colá-lo abaixo" — um fluxo que não pode ser concluído para esse fornecedor. Passou despercebido até #8463 porque:

- `sync-ui-keys` apenas preenche chaves que são** ausente** , nunca aqueles que são** obsoleto** ;
- `check-ui-keys-coverage` conta a _presença_ da chave, pelo que uma tradução obsoleta é considerada coberta;
- `check-translation-drift` rastreia a documentação `docs/i18n/<locale>/**.md` espelha — nunca lê `src/i18n/messages/*.json`. É executado no trabalho `docs-sync-strict`: consultivo em PRs, estrito em push e nocturno; a onda de tradução actualiza os espelhos, não a característica PR.

**Com reconhecimento de diferença, não com base na linha de base.** Compara `en.json` na base de fusão com a árvore de trabalho; para cada chave cujo valor em inglês tenha sido alterado, qualquer localidade que ainda contenha uma tradução intacta será obsoleta. Isto deliberadamente** congela dívidas pré-existentes** — a diff não pode revelar de que inglês antigo veio uma tradução de longa data, pelo que o portão julga apenas o que a mudança actual toca. A alternativa (uma linha de base de hash por chave) custaria um ficheiro gerado ~ 600 KB, 3 × a maior linha de base existente, agitando a cada i18n PR.

Duas formas de o satisfazer:

1. atualizar as traduções afetadas ou
2. configure-os para `__MISSING__:<new english>` — o tempo de execução e depois exibe o inglês corrigido (`src/i18n/request.ts::deepMergeFallback`, #7258) e as filas de chaves para tradução.

Se a string for** significado** mudou, prefiro** renomeando a chave** : uma nova chave não pode herdar uma tradução obsoleta. Este é o padrão utilizado #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Sai de 0 com `SKIP reason=base-unresolved` quando o catálogo base não pode ser lido (clone superficial sem a referência base), espelhando `check-openapi-breaking`. Apenas modo de libertação: um recurso PR reescreve o inglês e fica por aí; a atualização da versão marca as traduções deixadas para trás (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, mesmo `findStaleTranslations`).

### Trabalho: `i18n`

Matriz de validação i18n completa (um trabalho por localidade). Todo o trabalho é consultivo.

| Argumento                       | Valida                                | Bloqueio                                                      |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Completude da tradução por localidade | **Consultivo** (`continue-on-error: true` em todo o trabalho) |

### Trabalho: `pr-test-policy`

É executado apenas em pull requests.

| Argumento              | Valida                                                                                                                                 | Bloqueio |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | PRs que alterem o código de produção em `src/`, `open-sse/`, `electron/` ou `bin/` devem incluir ou atualizar testes (regra rígida #8) | Sim      |
| `check:test-masking`   | Os ficheiros de teste alterados não reduzem a contagem de declarações líquidas nem adicionam tautologias `assert.ok(true)`             | Sim      |
| `check:pr-evidence`    | PR body cita test/VPS evidências para a mudança (mecaniza Hard Rule #18 grep PR prose — frágil, ver Backlog)                           | Sim      |

### Trabalho: `test-vitest`

Corre depois de `build`. Os blocos fundem-se em caso de falha.

| Suíte            | Valida                                         | Bloqueio                                                                                                                 |
| ---------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | servidor MCP, autoCombo, cache — vitest runner | Sim                                                                                                                      |
| `test:vitest:ui` | Componente UI testa — vitest runner            | **Bloqueio** falhas pré-existentes — são explicitamente excluídas em `vitest.config.ts`; novas falhas falham no trabalho |

### Trabalho: `test-doc-pinned`

É executado num pull request sem código que altera documentos ou catálogos de mensagens (`code != 'true'` e `docs == 'true'` ou `i18n == 'true'`). Os blocos são fundidos em caso de falha (condição de admissão `pr-without-code`, que reflete o `if` do trabalho).

Tal PR ignora os trabalhos de unidade, Vitest e integração, mas alguns testes lêem um documento ou catálogo como um ficheiro (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Até 28/11/2026, eram executados apenas no lote omni-queue, onde um docs PR que quebrava um tornava todo o lote vermelho.

| Argumento                                     | Faz                                                                                                                                       |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Lista os ficheiros de teste rastreados que nomeiam um documento ou catálogo alterado ou um diretório que o contém                         |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Executa esta lista com os comandos `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, lidos em `package.json` |

Os ficheiros alterados são lidos a partir do commit de fusão do pull request, primeiro pai em relação à fusão (`git diff --name-only --no-renames HEAD^1 HEAD`): o que o PR altera no topo da ponta base, com ambos os caminhos de uma renomeação. A tarefa não nomeia nenhum evento SHA e não procura nada, e falhará se o checkout não for uma fusão de dois pais.

Um teste nomeia um ficheiro por um caminho literal, por uma importação (relativa ou através dos alias `@/` e `@omniroute/open-sse/` ) ou por um modelo com interpolação, cujo directório estático conta ( nomes `docs/i18n/${locale}/...` `docs/i18n`). É seguido um nível de auxiliares: um módulo que não é de teste em `tests/` ou `scripts/` que nomeia o ficheiro alterado fixa cada teste que o importa ou nomeia o seu caminho. A seleção erra ao executar um teste. Um ficheiro que nenhum conjunto deste trabalho recolhe (uma especificação e2e, um teste de um subpacote) é listado no resumo do trabalho e não é executado.

Uma seleção vazia termina o trabalho antes de qualquer instalação. Com o código no diff, o trabalho é ignorado: os trabalhos de unidade, Vitest e integração executam todos os testes.

O que a seleção ainda não consegue ver, e por isso ainda só corre em batch:

- um documento conseguido através de dois ou mais módulos auxiliares (um auxiliar de um auxiliar);
- um documento lido por um script que o teste gera sem nomear o caminho do script como literal ou por um módulo em `src/` ou `open-sse/` que o teste importa.

### Fluxos de trabalho noturnos (agendados, consultivos)

São executados numa programação cron (e `workflow_dispatch`), nunca em PRs. Todos são consultivos.

| Fluxo de trabalho      | Valida                                                                                                                                                                          | Bloqueio       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | testes de propriedade de verificação rápida com uma contagem aleatória de sementes + elevada                                                                                    | **Consultivo** |
| `nightly-resilience`   | porta de crescimento de heap, injeção de falha de caos, k6 load/soak                                                                                                            | **Consultivo** |
| `nightly-llm-security` | proteção de injeção promptfoo (modo de bloqueio) + garak probes (ignorado sem segredo do fornecedor)                                                                            | **Consultivo** |
| `nightly-schemathesis` | Fuzzing de contrato OpenAPI (esquematese) contra um OmniRoute ativo utilizando violações de especificações de superfícies `docs/openapi.yaml` — /500s não tratadas (Fase 8 B.4) | **Consultivo** |
| `nightly-mutation`     | A pontuação do teste de mutação Stryker na via rápida da unidade — mutantes sobreviventes superam afirmações fracas                                                             | **Consultivo** |
| `nightly-compat`       | Matriz de compatibilidade do mecanismo de nós entre os intervalos `engines.node` suportados                                                                                     | **Consultivo** |

Release-Green (`nightly-release-green.yml`) também executa `check:fresh-install-natives` nas suas varreduras programadas, nunca num push. Resolve as nossas dependências declaradas da mesma forma que `npm install -g omniroute`, sem o nosso lockfile ou `overrides` e não descarrega nenhum pacote. Um pacote nativo que resolve várias versões é HARD. Um pacote nativo mais recente que `package-lock.json` é apenas listado. Quando o npm não é resolvido, o item é reportado como DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` mantém `ci.yml`, `preview-artifact.yml`, o Release-Green e `preflight-build.sh` no pacote fornecido pelo `npm-publish.yml` : os mesmos scripts que alteram o seu conteúdo, pela mesma ordem e as mesmas opções de arranque. `check:pack-boot` gera os comandos CLI para o seu próprio pacote e depois restaura os ficheiros confirmados.

As linhas de base de desempenho (heap, TTFB, tempo de construção) são registadas, não bloqueadas: ver [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

execuções `workflow_dispatch`, a varredura verde de libertação e o trabalho noturno de headroom não têm base PR e mantêm a comparação absoluta (global). A cobertura, duplicação e cobertura de tipo permanecem globais por enquanto (as suas ferramentas não produzem uma comparação por ficheiro de forma barata) candidatos — para o mesmo tratamento.

**Fechar a fase na v4.0 (LTS = mais apertado que antes, não "volta ao normal")**

1. Na dica `release/v4.0.0` pura: `npm run quality:headroom --json` para o registo, então `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, cada portão de verificação de tipo `--update` — cada linha de base cai para o valor medido.
2. Apague `_policy` do `quality-baseline.json` (rearma `--require-tighten` e o banco nocturno), reponha `THRESHOLD = 36` (ou superior) em `check-openapi-coverage.mjs`.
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

### porta de paridade com conjunto de chaves `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabalho `i18n-ui-coverage`). Compara o conjunto de chaves folha de cada `src/i18n/messages/<locale>.json` com `en.json` e falha em qualquer folha em falta ou extra, independentemente do momento em que a chave foi adicionada. Os espaços reservados `__MISSING__:` contam como presentes (o seu conteúdo é da conta do portão de proporção). É o complemento absoluto dos dois portões diff-based/percentage : `check-ui-keys-coverage` impõe um limite mínimo de 80% por localidade (43 chaves em falta de ~ 13.000 ainda lêem 99,7%) e `check-new-key-coverage` julga apenas as chaves que um PR adiciona a `en.json`. Um lote de localidade é gerado a partir do `en.json` do dia em que a sua ramificação é cortada e é traduzido por dias enquanto a base continua a adicionar chaves; o lote PR não acrescenta nenhuma chave em si, pelo que ambos os irmãos permaneceram em silêncio quando o lote 1 (#13044) obteve menos 43 chaves em nove localizações e o lote 2 (#13660) menos 10 chaves em oito (2026-09-15). Corrija um vermelho com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; uma folha `extra` significa que a fonte a descartou — `sync-ui-keys` a descarta (`--prune-extra`, o padrão). relatórios `--warn` sem falhar. `--catalog=cli` executa a mesma comparação sobre `bin/cli/locales` (`npm run i18n:check-keys:cli`); ambas as etapas residem no trabalho `i18n-ui-coverage`. A verificação absoluta é apenas no modo de lançamento: um recurso PR vê `SKIP reason=pr-mode` e a correção é executada na atualização de lançamento ou numa onda de tradução, nunca num recurso PR; um PR que altere os catálogos de localidade tem cada um deles julgado em relação à base de fusão (consulte "Dois modos" em job `i18n-ui-coverage`).

### porta i18n de nova chave `check-new-key-coverage` —

Irmão de `check-ui-value-drift`. Aquele captura um valor inglês que foi** reescrito** enquanto as suas traduções foram deixadas para trás; este pega numa chave inglesa que foi** adicionado** enquanto alguns locais nunca o receberam.

`check-ui-keys-coverage` não consegue ver esta classe: impõe uma percentagem mínima por localidade, e onze chaves em falta de ~ 13.000 deixam a cobertura a 99,9%. Uma percentagem por idioma não pode expressar "este recurso enviado sem tradução" — um recurso inteiro pode chegar a uma nova localidade sem texto e nunca mover o número.

O incidente que codifica: a Fase 3 do Orchestration Canvas traduziu as suas onze chaves nas 42 localizações que existiam na altura. Horas depois, o lote na língua da UE (#13044) levou o repositório a 51 localidades, e os nove recém-chegados (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nunca os receberam. `deepMergeFallback` substitui o inglês por uma chave em falta, pelo que o modo de falha foi UI não traduzido em vez de UI — real em branco e silencioso por construção.

Como o seu irmão é** ciente de diferenças** , comparando o inglês na base de fusão com a árvore de trabalho, de modo a que as lacunas pré-existentes permaneçam congeladas e o portão não necessite de migração para ser ativado.

**Um marcador `__MISSING__:<english>` não o satisfaz (desde 17/09/2026).** Costumava ser o adiamento documentado — o tempo de execução volta para corrigir o inglês — até oito recursos PRs em 16/09/2026 adicionaram 61 chaves e carimbaram o marcador em todos os 65 locais em vez de traduzir: este portão aceitou cada um, nada bloqueou o PRs, e o portão de taxa de tradução real de bloqueio então falhou na dica de liberação para todos (pt-BR 3,2% > 2,5% + 0,5). Um marcador é agora julgado como uma tradução em falta. Modo de libertação apenas desde 13/11/2026: um recurso PR vê `SKIP reason=pr-mode`, e no lançamento PR (`BASE_REF=origin/main`) o portão julga cada chave que o ciclo adicionou. Corrija um vermelho na actualização da versão ou uma onda de tradução com `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ou todas as localizações em paralelo com `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, recusa-se a iniciar sem o `OMNIROUTE_TRANSLATION_*` env). Uma chave que deve permanecer em inglês (um nome product/engine/flag fixado) pertence a `scripts/i18n/untranslatable-keys.json`, nunca atrás de um marcador. `vi` proíbe completamente os marcadores (`tests/unit/i18n-vi-completeness.test.ts`).

### portão de teste estacionado `check-vitest-exclusions` —

Um ficheiro na lista `exclude` do `vitest.config.ts` é um teste que não é executado e parece uma cobertura para quem lê a árvore. Sessenta e dois ficheiros foram acumulados por trás do comentário `// #8618 — pre-existing failure; remove this exclusion when fixed`. O problema #8618 foi encerrado em 11/08/2026, enquanto a lista rastreada cresceu de 45 entradas para 62, cada nova herdando um comentário apontando para um problema morto. Quando a lista foi finalmente medida ficheiro a ficheiro (#13204),** 51 dos 62 foram aprovados na árvore atual sem alteração de origem** .

A porta exige que cada eliminação que resolva um ficheiro real (a) nomeie um problema de rastreio e (b) apareça em `config/quality/vitest-exclusions.json` com o seu estado medido, pelo que adicionar uma é uma comparação revisável num ficheiro dedicado, em vez de mais uma linha numa matriz de 60 entradas. Deliberadamente não volta a executar os testes excluídos — que custam ~ 10 minutos e pertencem a um trabalho periódico; os registos de inventário quando cada um foi medido pela última vez.

# Release Checklist (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Fluxo de lançamento simplificado que aproveita as competências Claude Code para a automatização.
>
> **Mantenha o queue/branch verde entre lançamentos:** ver [RELEASE_GREEN.md](./RELEASE_GREEN.md) (família `/green-prs` + `npm run check:release-green` + `/babysit` + todas as noites). Executando isto periodicamente — e especialmente** antes** esta lista de verificação — faz com que o lançamento PR comece a verde.

## Resumo

```bash
# 1. Incrementar a versão + gerar o CHANGELOG (competência)
/version-bump-cc patch    # ou minor/major

# 2. Executar localmente a validação de qualidade
npm run check              # lint + testes
npm run test:coverage      # validação completa da cobertura (60/60/60/60)

# 3. Compilar e executar testes de verificação
npm run build
npm run test:e2e           # opcional, mas recomendado

# 4. Gerar o lançamento (competência)
/generate-release-cc

# 5. Implementar (competência)
/deploy-vps-both-cc        # ou akamai-cc / local-cc

# 6. Capturar evidências do lançamento (competência)
/capture-release-evidences-cc
```

## npm Trusted Publishing (padrão desde a v3.8.51) — testado mediante pedido, direto como substituto

`npm-publish.yml` publica através** Publicação fidedigna npm (OIDC)** por defeito: o trabalho `stage-npm` (hospedado no github) troca o id-token de GitHub por uma credencial npm de curta duração para essa execução — nenhum token npm de longa duração nos segredos do repositório, nenhum prompt 2FA, proveniência anexada. Este é o desvio das sanções do NPM agora que os tokens que ignoram o 2FA estão a ser retirados; restaura o fluxo totalmente automático que o projeto tinha até à v3.8.48, mantendo a garantia WS1. 3 (um token vazado não pode publicar sozinho — não há token).

**Configuração única (proprietário):** npmjs.com pacote → `omniroute` → Configurações → _Trusted Publisher_ → GitHub: proprietário `diegosouzapw`, repositório `OmniRoute`, fluxo de trabalho `npm-publish.yml` (ambiente: nenhum). Até que tal exista, o passo automático falha com `ENEEDAUTH`: reenviar com `publish_mode=staged` (abaixo) ou `direct`.

**Obrigatório antes de cada etiqueta:** despachar `npm-publish.yml` com `dry_run=true` no commit final. Compila, empacota, inicializa e instala o tarball da mesma forma que a publicação, sem publicar; o resumo da execução regista o SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Verde** significa que `publish` e todos os passos `validate-npm-install` foram bem-sucedidos e os trabalhos de publicação foram ignorados.
- **Vermelho** significa sem tag: corrigir o branch de lançamento e ensaiar o novo cabeçalho.
- Ensaie novamente quando um ficheiro enviado é alterado desde o ensaio ou quando tem mais de 24 horas: `npm install` resolve os intervalos de dependência no dia em que é executado.
- A tag segue um commit de `main`. Execute `git fetch origin main`. Se `git diff --name-only <rehearsed commit> origin/main` listar um ficheiro enviado, ensaie também `main` (`--ref main`).

### Publicação faseada (a pedido — `publish_mode=staged`)

O fluxo de trabalho npm-publish já não publica diretamente: inicializa o tarball comprimido (`check:pack-boot`) e depois executa `npm stage publish` — os bytes exatos são estacionados no registo,** não instalável** até que o proprietário aprove. A porta 2FA humana moveu-se para AFTER a prova, não antes dela.

**Fluxo do proprietário depois de o fluxo de trabalho ficar verde:**

1. `npm stage list omniroute` — encontre o ID do estágio (também impresso no resumo do fluxo de trabalho).
2. Verifique os bytes preparados (recomendado): `npm stage download <id>`, instale o tarball descarregado num prefixo temporário e inicialize-o (`npm run check:pack-boot` automatiza o mesmo pack → install → boot verdict in CI).
3. `npm stage approve <id>` — o prompt 2FA IS a publicação. `npm stage reject <id>` descarta.
4. Rede pós-publicação: o verificador pós-publicação (WS1. 4 do plano v3.8.49) instala a versão publicada do registo público num contentor limpo e inicializa-o.

**Reserva de emergência:** `workflow_dispatch` com `publish_mode=direct` restaura o `npm publish` imediato herdado (utilizar apenas se o próprio teste se comportar mal; registar o porquê).

**Proteção única (proprietário, npmjs.com):** configure o Trusted Publisher para `omniroute` no modo de teste apenas para que um token de longa duração vazado não possa `npm publish` diretamente de qualquer lugar — CI possa apenas ser preparado; apenas as versões 2FA do proprietário.

**Manual de artefactos quebrados (inalterado):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` como reflexo padrão (minutos, reversível); `npm unpublish` apenas dentro da janela 72h/no-dependents e nunca como primeiro movimento. Docker: nunca reescreva uma etiqueta de versão. — rollback está a redirecionar `latest` para o último resumo válido.

**Docker Hub `latest` (obrigatório em cada publicação SemVer estável):** o fluxo de trabalho `docker-publish` deve marcar** ambos** `X.Y.Z` e, quando `should-promote-latest.sh` concorda, este é o SemVer estável mais elevado, `:latest` com o** mesmo resumo** . Após o trabalho: Hub `latest` digest é igual ao novo SemVer digest e `last_updated` movido. Não deixe `:latest` numa versão mais antiga enquanto as notas de lançamento falam de correções que só existem no git. Componha guias de início rápido utilizando `:latest`; GitOps deve continuar a fixar `X.Y.Z`. Consulte [os canais de lançamento Docker](../guides/DOCKER_GUIDE.md#release-channels) e #10317.

**Repositório da organização Docker Hub (`cheaperinference/omniroute`):** Docker Hub não consegue mover um repositório entre namespaces, pelo que `diegosouzapw/omniroute` mantém o seu histórico de pull e cada lançamento, e o `mirror-org-dockerhub` job do `docker-publish` copia cada versão lançada (e `:latest` quando promovida) do `ghcr.io/cheaper-inference/omniroute` para o repositório da organização. Ele precisa dos segredos `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; sem eles, o trabalho permanece verde com um aviso "espelho Docker Hub org ignorado" e os outros registos são publicados normalmente. Para publicar uma versão lançada posteriormente, execute** Ações → Espelhar imagem Docker no Docker Hub org → Executar workflow** com `version=X.Y.Z` (e `promote_latest` para a versão estável mais elevada): copia as imagens existentes, sem reconstrução. A visão geral do Docker Hub deste repositório é definida manualmente: o API que o edita rejeita os tokens de acesso da organização. Cole o conteúdo de `deploy/dockerhub/README.md`, o mesmo ficheiro que o workflow de publicação envia para `diegosouzapw/omniroute`.

O mesmo fluxo de trabalho também copia cada versão para o pacote GHCR herdado `ghcr.io/diegosouzapw/omniroute` até 30/06/2027, pelo que as instalações ainda fixadas no mesmo continuam a ser atualizadas; o seu índice carrega uma descrição "movido para `ghcr.io/cheaper-inference/omniroute`". Ele precisa do `GHCR_LEGACY_TOKEN` secret (um token de acesso pessoal clássico do `diegosouzapw` com `write:packages`); sem ele, o trabalho é ignorado com um aviso "Espelho GHCR legado ignorado".

### Imagem candidata para uma versão congelada

`docker-publish` salta pushes para um branch de lançamento quando este deixa de ser o branch por defeito. Antes de marcar, execute manualmente** imagem candidata Docker** com `ref` definido como o branch de lançamento congelado ou o commit completo SHA. O fluxo de trabalho cria a imagem, testa o login e as chaves de acesso e, por predefinição, mantém a imagem como um artefacto de execução de 3 dias sem a publicar.

### imagem do mercado DigitalOcean

Assim que o fluxo de trabalho atingir a ramificação padrão, o [fluxo de trabalho de imagem DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) poderá seguir um processo bem-sucedido.** Publicar no Docker Hub** executar para obter uma etiqueta estável. A variável de repositório `DO_MARKETPLACE_AUTO` é padronizada para despacho manual apenas quando não está definida ou `off`. Utilize `build` para o instantâneo e HTTPS smoke test ou `submit` para enviar também o instantâneo testado para revisão. As execuções automáticas ignoram as versões com um instantâneo existente.

Despache manualmente com a versão de lançamento para reconstruir. As compilações e testes de fumo padrão `submit=false` ; `submit=true` também envia. Ambos os gatilhos requerem resumos correspondentes para a etiqueta release e `cheaperinference/omniroute:latest`. Consulte o [kit de imagens](../../deploy/digitalocean/README.md) para obter credenciais e verificação de listagem.

## Via Rápida de Hotfix (etiqueta `hotfix`)

Um PR com a etiqueta `hotfix` ignora a matriz de CI pesada (E2E com 9 shards, controlo progressivo da cobertura,
quality-gate, quality-extended) e mantém as verificações rápidas e de sinal elevado: compilação,
shards unitários, integração, vitest, lint/verificação de tipos, sincronização da documentação, `check:pack-artifact`
e o teste básico de arranque do tarball (`check:pack-boot`). Objetivo: ficar verde em ≤15 min, em vez de ~33 min.

**Política de entrada — os quatro requisitos são obrigatórios (baseada nas vias de emergência do Chromium/VS Code/Node):**

1. **Gravidade**: a produção está inoperacional — um artefacto publicado falha no arranque / uma
   correção de segurança / todos os utilizadores da versão são afetados. «Importante» não significa «inoperacional».
2. **Autoridade**: apenas o proprietário do repositório aplica a etiqueta `hotfix`. A etiqueta É
   a aprovação — nunca deve ser aplicada pelo próprio num PR de campanha.
3. **Evidências**: o corpo do PR contém uma ligação para a execução pesada anterior totalmente verde (a suite que
   as tarefas ignoradas voltariam a validar), bem como para o teste da própria correção, primeiro a falhar e depois a passar.
4. **Âmbito**: apenas cherry-pick — a correção mínima, sem refatorações nem alterações adicionais.

A superfície de cobertura/controlo progressivo ignorada é novamente validada pela próxima execução completa no
ramo de lançamento (estado verde contínuo do lançamento) — a via ignora a ESPERA, nunca a validação.
As diferenças apenas em testes (todos os ficheiros em `tests/`, nenhum em `tests/e2e/`) ignoram automaticamente a matriz
E2E, sem qualquer etiqueta.

## Lista de verificação detalhada

### Pré-lançamento

- [ ] Todos PRs direcionados para esta versão são fundidos com o `release/vX.Y.0`
- [ ] Todos os itens Linear/issue abertos para esta versão são fechados ou empurrados para o marco seguinte
- [ ] CI verde no ramo `release/vX.Y.0`
- [ ] Sem marcador `TODO(release)` no código: `grep -r "TODO(release)" src/ open-sse/`
- [ ] imagem base Docker `runtime-os` atualizada (atualmente `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versão e registo de alterações

- [ ] Execute `/version-bump-cc <patch|minor|major>` (habilidade Claude Code )
  - Solavancos `package.json`, `electron/package.json`
  - Regenera `CHANGELOG.md` dos commits do git desde a última tag
  - Atualiza emblemas README.md
- [ ] Reveja manualmente CHANGELOG.md e limpe as mensagens de commit, se necessário
- [ ] Certifique-se de que a secção semver mais recente em `CHANGELOG.md` é igual à versão `package.json`
- [ ] Mantenha `## [Unreleased]` como a primeira secção do changelog para trabalhos futuros
- [ ] Atualizar `docs/openapi.yaml` → `info.version` deve ser igual à versão `package.json`

### Qualidade do código

- [ ] Erros `npm run lint` — 0 (os avisos são pré-existentes)
- [ ] `npm run typecheck:core` — limpo
- [ ] `npm run typecheck:noimplicit:core` — limpo (estrito)
- [ ] `npm run check:cycles:ratchet` — dentro do tecto `metrics.cycles` congelado (bare `check:cycles` sai de 1 em qualquer ciclo, #15281)
- [ ] `npm run check:any-budget:t11` — dentro do orçamento
- [ ] `npm run check:route-validation:t06` — limpo
- [ ] `npm run check:node-runtime` — piso de tempo de execução compatível com `>=22.22.2 <23`, `>=24.0.0 <27`, por `SUPPORTED_NODE_RANGE` em `src/shared/utils/nodeRuntimeSupport.ts`; alinhado com `package.json` `engines`)

### Teste

- [ ] passe `npm run test:unit` —
- [ ] `npm run test:vitest` — pass (servidor MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — portão 60/60/60/60 satisfeito (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (se houver alterações, toque em DB /handlers)
- [ ] `npm run test:combo:matrix` — pass (matriz de estratégia combinada: prova deterministicamente todas as decisões de seleção de todas as 22 estratégias de encaminhamento público; executado ao tocar em encaminhamento combinado, resolução de estratégia ou lógica de fallback)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (fumo real-upstream bloqueado; obtém um instantâneo DB de leitura apenas de VPS `root@192.168.0.15`; atinge fornecedores reais, custa créditos; nunca é executado em CI; salta de forma limpa sem o portão)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 cenários HTTP contra o servidor `.15` ao vivo via nó simples ESM; requer `ssh root@192.168.0.15`; creates/deletes apenas combos `__live_test__*` ; atinge fornecedores reais; nunca corre em CI)
- [ ] passagem `npm run test:e2e` — (alterações UI )
- [ ] passagem `npm run test:protocols:e2e` — (alterações MCP/A2A )
- [ ] passe `npm run test:ecosystem` —

### Ganchos (validados pela Husky)

Os hooks Husky residem no `.husky/` e são executados automaticamente nas operações git.

- **pré-comprometer:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pré-empurrão:** portões determinísticos rápidos — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (ativado em 13/06/2026). Exclui intencionalmente `test:unit` (lento; coberto pelo trabalho CI `test-unit` ).
  - Execute `npm run test:unit` manualmente antes de enviar ramificações de lançamento.

Se um gancho falhar: corrija o problema subjacente, não ignore `--no-verify`.

### Confirmações Convencionais

Todos os commits ligados ao lançamento devem seguir o formato `type(scope): subject`.

**Tipos válidos:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Escopos válidos:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Alterações importantes: adicione `BREAKING CHANGE:` rodapé ou `!` após o âmbito (por exemplo, `feat(api)!: drop /v0`).

### Documentação

- [ ] passes `npm run check:docs-sync` (execução automática por pré-confirmação)
- [ ] `npm run check:docs-all` passa. O seu aviso `check:deprecated-versions` sinaliza versões explicitamente atribuídas ao OmniRoute (3.6. x e anteriores) e ignora datas.
- [ ] `npm run check:env-doc-sync` sai 0 código — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env o contrato está intacto
- [ ] `npm run check:doc-links` sai de 0 — sem referências de remarcação interna quebradas após reestruturação
- [ ] `docs/architecture/ARCHITECTURE.md` revisto para storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` revisto para env var e desvio operacional
- [ ] Se `.env.example` mudou: `docs/reference/ENVIRONMENT.md` atualizado
- [ ] Se o novo recurso tiver um UI: `docs/guides/USER_GUIDE.md` mencione-o
- [ ] Se a nova funcionalidade tiver API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` atualizado
- [ ] Se o novo recurso for um módulo: existe `docs/<MODULE>.md` dedicado
- [ ] Se houver alteração significativa: `docs/guides/TROUBLESHOOTING.md` tem nota de migração

### i18n

- [ ] `npm run i18n:check` sai do estado de tradução 0 — (`.i18n-state.json`) em sincronia com os documentos de origem (sem fontes desviadas no modo estrito; o aviso no modo de aviso é aceitável para retoques de documentos de última hora, mas deve ser 0 antes da marcação)
- [ ] `npm run i18n:check-ui-coverage` sai de 0 — a cada localidade UI igual ou superior ao piso de cobertura de 80%
- [ ] `npm run i18n:sync-ui:dry` reporta 0 chaves em falta em todas as 66 localidades de destino (cada localidade, exceto a origem `en` )
- [ ] Se os documentos de origem em inglês tiverem sido alterados, execute `npm run i18n:run` (requer `OMNIROUTE_TRANSLATION_API_KEY` em `.env`) antes de marcar
- [ ] As contribuições de tradução podem ser adiadas para o próximo lançamento se forem inferiores (faixa em CHANGELOG)

### Migrações de base de dados

- [ ] Se `src/lib/db/migrations/` tiver novos ficheiros:
  - [ ] Cada migração é idempotente (`CREATE TABLE IF NOT EXISTS`, etc.)
  - [ ] Migrações envolvidas em transações
  - [ ] Numerado corretamente (sem lacunas na sequência)
- [ ] Teste na nova instalação: apague `~/.omniroute/omniroute.db` e execute `npm run dev`
- [ ] Teste na instalação existente: faça o backup DB, execute a migração, verifique o esquema
- [ ] ficheiros WAL (`-wal`, `-shm`) tratados correctamente se a migração reescrever tabelas

### Catálogo de Fornecedores (validado por Zod)

- [ ] Esquema `src/shared/constants/providers.ts` Zod válido no tempo de carregamento
  - [ ] Todos os fornecedores possuem campos obrigatórios (`id`, `label`, `kind`, etc.)
  - [ ] `freeNote` fornecido para novos fornecedores gratuitos
  - [ ] os fornecedores OAuth têm `oauthConfig` registado no `src/lib/oauth/constants/oauth.ts`
- [ ] Se for adicionado novo fornecedor: executor correspondente em `open-sse/executors/`
- [ ] Se não for formato OpenAI: tradutor em `open-sse/translator/`
- [ ] Modelos registados no `open-sse/config/providerRegistry.ts`
- [ ] Os testes unitários em `tests/unit/` cobrem a classificação e o encaminhamento de fornecedores

### Área de trabalho (Electron)

Se `electron/` mudou:

- [ ] `npm run electron:smoke:packaged` passa
- [ ] Compilações testadas para pelo menos um dos `:win`, `:mac`, `:linux`
- [ ] Certificados de assinatura de código não expirados (se estiverem a assinar)
- [ ] A versão `electron/package.json` corresponde ao root `package.json`
- [ ] Ponteiro de canal de atualização automática atualizado se for lançado para `stable`

### Layout de construção

O repositório utiliza três diretórios de saída distintos — nunca os mistura:

| Diretório | Finalidade                                                | Rastreado?        |
| --------- | --------------------------------------------------------- | ----------------- |
| `src/`    | Fonte da aplicação (TypeScript / TSX)                     | Sim               |
| `.build/` | Construir intermediários — saída `next build` (`distDir`) | Não (gitignorado) |
| `dist/`   | Pacote npm entregável — montado por `assembleStandalone`  | Não (gitignorado) |

> **Nota do operador:** o diretório de imagem VPS remoto permanece `/usr/lib/node_modules/omniroute/app/`. Apenas o** no repositório** saída de construção movida (`app/` → `dist/`). As competências de implementação rsync `dist/` conteúdos no diretório `app/` remoto — não são necessárias alterações no caminho VPS.

**Fluxo de construção única:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Faça NOT execute `npm run build` seguido de um `npm run build:cli` separado para implantar — use `npm run build:release` que faz uma reconstrução limpa + sentinel num comando.

### Validação de artefacto

- [ ] `npm run build:release` é bem-sucedido e `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ou outro resíduo local
- [ ] `dist/server.js` existe após a construção
- [ ] Smoke de tempo de execução empacotado local opcional: `npm run dev:candidate -- validate` após `npm run dev:candidate -- build` inicializar o tarball compactado num `DATA_DIR` isolado e verificar `/api/health` + `/v1/models` (consulte [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Marcação e libertação

- [ ] Antes de fundir o lançamento PR: cada perna do** validação da instalação Docker** teve sucesso na sua cabeça. Fechar um PR cancela as execuções que ainda está na fila ou em curso
- [ ] Antes da tag: o ensaio `npm-publish.yml` (`dry_run=true`) fica verde para o commit da tag ( [detalhes](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na cabeça do lançamento PR, os trabalhos `Lint`, `Build` e `Unit Tests` terminaram como `success`. `Gate / CI` também passa quando foram ignorados
- [ ] Após a fusão, execute `git fetch origin main` e compare os ficheiros: `git diff --name-only <release PR head> origin/main`. Sem saída significa que `main` tem os mesmos ficheiros que PR. Antes da tag, aguarde pela execução de cada trabalho do `main`, pois alguns apenas correm lá, como `Ecosystem E2E` e `Electron Package Smoke`. As exceções são `Unit Tests`, que já passaram o PR, e os trabalhos que deles necessitam: `Coverage`, `SonarQube`, `Gate / CI` e `CI Dashboard`. Leia-os quando a corrida terminar. Um trabalho vermelho interrompe a etiqueta até que alguém a leia. Qualquer saída significa esperar por toda a execução. De qualquer forma, o ensaio do npm e as instalações Docker acima continuam a ser obrigatórios
- [ ] Execute `/generate-release-cc` (habilidade Claude Code ):
  - Cria a tag `vX.Y.Z`
  - Envia tag e branch
  - Abre GitHub Release com o corpo do changelog
  - Anexa instaladores Electron (se construídos)

As estatísticas de lançamento vêm do `CHANGELOG.md` da tag, por isso verifique os seus totais antes de marcar. Um órgão elaborado antes da última reconciliação pode ter outras contagens. Renderize os dois ficheiros juntos** depois de marcar** e pare se a renderização falhar. O livro-razão completo pode exceder o limite de 125.000 caracteres do GitHub, pelo que vai para o anexo e o corpo mantém o rascunho selecionado com as estatísticas marcadas.

- [ ] Ou manualmente:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

O terceiro argumento é o rascunho do Markdown com curadoria: notas de atualização, destaques e créditos. Sem ele, o corpo tem apenas as estatísticas marcadas e um ponteiro para o anexo.

Utilize um novo diretório de saída. O rascunho deve incluir uma secção `Release by the numbers` com ambas as linhas de contribuidor. Se o seu rótulo `Entries by type` adjacente estiver presente, deverá ser seguido pela sua tabela. O renderizador substitui as tabelas geradas pela versão marcada e mantém os destaques em redor; nunca lê o changelog da árvore de trabalho nem recalcula os totais dos contribuidores. Inspecione o corpo e o ativo renderizados antes de publicar ou atualizar uma versão GitHub. Não publique o rascunho anterior.

### Colocar

As competências de implantação utilizam o fluxo rsync leve — no `npm pack`, no `npm i -g`:

- [ ] Utilize a habilidade de implantação que corresponda ao alvo:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ambos
- [ ] Antes de implantar, confirme `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] A compilação deve ser executada onde `node_modules` é real (checkout principal ou `npm ci`'d worktree — NOT uma árvore de trabalho com link simbólico)
- [ ] Instância implantada de teste de fumo:
  - Abra `/dashboard/health` → verifique se a string da versão corresponde ao lançamento
  - Execute um pedido `/v1/chat/completions` num provedor conhecido
  - Verifique `/api/monitoring/health` devolve os disjuntores `CLOSED`
  - Confirmar a resposta dos transportes MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Pós-lançamento

- [ ] Antes de abrir o PR que traz `main` de volta para o próximo branch de lançamento, execute a regra de catálogo que PR irá enfrentar. Execute-o no próprio branch do PR(no branch release imprime `SKIP`), com `BASE_SHA` definido na ponta do branch release: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, e novamente com `--catalog=cli`. Abra o PR pronto para revisão, não como rascunho
- [ ] Execute `/capture-release-evidences-cc` (habilidade Claude Code )
  - Captura WebP screenshots/recordings de novos recursos
  - Anexa às notas de lançamento/post do blogue
- [ ] Atualize GitHub Discussions/ Discord com anúncio de lançamento
- [ ] Marco aberto para a próxima versão
- [ ] Se for crítico: fixe a discussão ou publique no `news.json` para obter o banner na aplicação

### Portão de lançamento público do radar

O anúncio do Radar foi cometido intencionalmente com `active: false`. A ativação é uma alteração separada após cada item abaixo ser evidenciado:

- [ ] Todos os Radar PRs empilhados são fundidos e a dica de lançamento CI é verde
- [ ] Implemente e confirme se os ecrãs do radar estão visíveis por defeito e a sincronização de feed permanece inativa até à ativação
- [ ] Fume `GET /planos`, `/termos`, `/privacidade` e `/reembolso` no host Radar nomeado
- [ ] Operador de registo identity/contact/address e revisão legal aprovada pelo proprietário no serviço privado
- [ ] Exercite o Stripe Checkout e o webhook assinado apenas no modo de teste
- [ ] Exercite uma entrega de e-mail transacional encriptado com o sender/domain aprovado
- [ ] Comprove a restauração do backup e uma execução de pesquisa supervisionada e com orçamento limitado
- [ ] Aprovar a política de revisão BRL/PIX antes de aceitar provas de doação
- [ ] Ative o Checkout público apenas após os portões anteriores e ative o novo `news.json` ID
- [ ] Verifique se o banner inicial utiliza cópia localizada e se um novo ID reaparece após um ID mais antigo ser descartado

## Teste rápido dos Serviços Incorporados (v3.8.4+)

Antes de disponibilizar qualquer versão que inclua alterações aos serviços incorporados, verifique:

### Arranque com BD nova (deteta colisões de migrações — adicionado após a correção urgente da v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — aguarde 10 s pelo arranque
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` devolve `"9router"` (NÃO 404, NÃO 500). Confirma que a migração `071_services.sql` foi aplicada e que a linha foi inserida.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` devolve 3 linhas.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` devolve 2 linhas (valida que `070_webhooks_kind_metadata.sql` foi aplicada).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` é executado com êxito — protege contra colisões futuras.

### 9Router

- [ ] `POST /api/services/9router/install` devolve 200 com `installedVersion` em menos de 2 min
- [ ] `POST /api/services/9router/start` devolve 200 e `state: "running"` em menos de 30 s
- [ ] `GET /api/services/9router/status` comunica `health: "healthy"`
- [ ] `POST /v1/chat/completions` com `"model": "9router/auto/..."` devolve 200 (encaminhamento de extremo a extremo através do 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` apresenta a interface nativa do 9Router dentro do proxy (sem iframe direto para `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` devolve `{ keyRotated: true }` e o serviço reinicia corretamente
- [ ] `POST /api/services/9router/stop` devolve 200 e `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` devolve um fluxo SSE com um evento `snapshot` que contém linhas recentes
- [ ] A instalação num ambiente sem `npm` em PATH devolve 500 com uma mensagem de erro clara (sem rastreio da pilha)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` devolve 200 em menos de 2 min
- [ ] `POST /api/services/cliproxy/start` devolve 200 e `state: "running"` em menos de 30 s
- [ ] `GET /api/services/cliproxy/status` comunica `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` devolve 200 e `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` devolve um fluxo SSE

### Regressão de segurança

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` devolve `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` devolve `403 LOCAL_ONLY`
- [ ] As respostas de erro de `/api/services/*` não contêm `err.stack` nem caminhos absolutos de ficheiros

## v3.8.0 verificações +

Antes de enviar qualquer versão v3.8. x, verifique estes itens adicionais:

- [ ] `omniroute --tray` arranca no macOS (systray2 instalado no `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` arranca no Linux (requer DISPLAY; erro normal se não estiver definido)
- [ ] `omniroute --tray` no Windows (PowerShell NotifyIcon, sem binários extra)
- [ ] `omniroute config tray enable` cria entrada de arranque automático; desativar remove
- [ ] `npm install -g omniroute@<this-version>` executa postinstall sem saída fatal
- [ ] O caminho de atualização mantém os deps opcionais: `omniroute update --apply` e o atualizador automático executa `npm install -g … --include=optional` para que `optionalDependencies` (better-sqlite3, keytar e a pilha llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) sobrevivam a uma atualização. A camada ultra `modelPath` SLM também precisa do modelo tinybert, descarregado automaticamente para `${DATA_DIR}/models/llmlingua` na primeira utilização. Postinstall (`scripts/build/colocateOptionals.mjs`) coloca então o fecho opcional SLM em `dist/node_modules` para que o trabalhador resolva uma instância SINGLE `@huggingface/transformers` ^4.3.2 — o rastreio independente agrupa apenas os transformadores, não os opcionais importados dinamicamente, pelo que, sem este, o trabalhador carregaria llmlingua-2 nos transformadores da raiz e a camada SLM falharia silenciosamente.
- [ ] `omniroute status` funciona sem `.env` (caminho do token CLI, apenas loopback)
- [ ] `curl http://localhost:20128/api/shutdown` retorna 401 (percurso sempre protegido)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` retorna 401 (proteção de loopback)
- [ ] O tempo de execução SQLite resolve para `bundled` na primeira execução (binário empacotado válido para a plataforma)
- [ ] O tempo de execução SQLite volta `runtime` quando `node_modules/better-sqlite3` é eliminado
- [ ] O filtro MCP inteligente comprime a saída `playwright-mcp browser_snapshot` real (redução de 50%≥)
- [ ] Todos os 10 ficheiros `skills/omniroute*/SKILL.md` podem ser obtidos publicamente através do GitHub URL
- [ ] O assistente de integração mostra a etapa do tour do nível "Como funciona" na nova configuração
- [ ] O widget de cobertura da camada do painel inicial mostra as contagens configured/active

---

## 3.9.0 corte LTS (ensaiado em 3.8.58)

Após a v3.8.59, a versão seguinte é a 3.9.0, e a sua ponta passa a ser duas ramificações de longa duração: `stable/v3` (a linha v3 LTS, npm `latest`) e `develop` (v4, aumentada para 4.0.0, npm `nightly`). O modelo branch/channel, forward-port e labels estão em [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; o plano está no [ROADMAP](../../ROADMAP.md) (Fase 3). O corte é executado uma vez; 3.8.58 ensaia de ponta a ponta numa bifurcação e 3.8.59 fecha com a [lista de verificação GO/NO-GO](./LTS_GO_NO_GO.md).

### Teste (apenas leitura, seguro a qualquer momento)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` não executa nada: lê git e `gh` e imprime toda a sequência — pré-condições (fonte resolve, o repositório de origem tem histórico completo — um clone superficial não pode enviar `stable/v3`, o lado receptor rejeita o pacote no primeiro pai enxertado, então corte de um clone completo ou `git fetch --unshallow origin` primeiro — tag anterior existe, `package.json` é a versão de destino, um problema `release-freeze` está aberto, nenhum problema `Release branch not green` aberto em uma ramificação de lançamento existente — uma ramificação que não existe relatórios `?` desconhecido, nunca verde — omni-queue chega ao lançamento PRs (G11: `config/merge-queue/config.json` válido, seu `bases` gere o branch de lançamento, `mode` `live`, seu rótulo existe), o conjunto de regras `release/*` ainda bloqueia a exclusão e o push forçado, e `stable/v3` e `develop` ainda não existem), as duas etapas de ramificação, que acionam o fluxo de trabalho inativo e as condições `if:` se tornam verdadeiras (e que permanecem bloqueadas por uma variável de repositório ou fixadas no repositório canónico), as tags dist esperadas (`latest` → 3.9.0, `next` e `nightly` vazias) e a reversão. Sair `0` = `RESULT: READY`, `1` = uma pré-condição de bloqueio falhou (`✗`), `2` = erro de utilização. `--advisory <id,...>` faz o downgrade de uma verificação para um aviso (`!`) sem o ocultar.

Execute o teste do corte real enquanto o congelamento da versão 3.9.0 ainda está aberto — as ramificações são criadas após a tag e antes da Fase 12c suspender o congelamento.

### 3.8.58 ensaio (apenas garfo)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

O commit bump de desenvolvimento é construído com git plumbing (nenhuma árvore de trabalho é tocada) e colide os mesmos cinco ficheiros que um commit de abertura de ciclo: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` e `docs/openapi.yaml`. A secção `[4.0.0]` CHANGELOG e os seus espelhos i18n são abertos em `develop` posteriormente, antes do seu primeiro PR. O script nunca muda npm dist-tags — ensaia aqueles num pacote inicial.

### Artefacto de visualização PR (construir uma vez, promover os mesmos bytes)

`.github/workflows/preview-artifact.yml` constrói um tarball de produção a partir de uma cabeça PR e valida esta construção exacta (#8084 slice(a)). Apenas PRs do mesmo repositório; nada é publicado.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

A execução faz `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, empacota o tarball, executa `npm run check:pack-boot` (segredos falsos, diretório de dados efémeros), reembala e falha, a menos que o resumo seja idêntico, depois regista `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy — `scripts/release/artifact-identity.mjs`) e atesta o tarball num trabalho separado. Promover uma visualização significa instalar esse tarball: nunca recompile a partir do código-fonte.

### O corte (3.9.0, após GO)

1. GO gravado em [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` imprime `RESULT: READY`.
3. Crie as ramificações em `origin` manualmente com os comandos que a simulação imprime — o script recusa-se a enviar para `origin`. Para reutilizar um commit de desenvolvimento revisto, execute primeiro o ensaio `--execute` na dica 3.9.0 no seu fork; imprime SHAs e os mesmos commits podem ser enviados:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Proteja `stable/v3` e `develop` (fila de fusão de conjuntos de regras + ) antes da chegada do primeiro PR.
5. Os fluxos de trabalho inativos são ativados pela existência de ramificação: `forward-port.yml` (enviar para `stable/v3`), `validate-stable-pr.yml` (PRs para `stable/v3`) e `nightly-v4-build.yml` (compilar `develop`). Antes de entrar em funcionamento, defina o segredo do repositório `secrets.FORWARD_PORT_TOKEN` (para que CI seja executado na porta de encaminhamento PRs); a publicação noturna permanece desativada até que o proprietário defina a variável do repositório `vars.NIGHTLY_PUBLISH` como `true` e o npm Trusted Publishing aceite `nightly-v4-build.yml`. A resolução do canal é `scripts/release/dist-tag.mjs`, o mesmo resolvedor `npm-publish.yml` utiliza.
6. Verifique os canais: `npm view omniroute dist-tags --json` mostra `latest` = 3.9.0 e nenhum `next` / `nightly` até à publicação da v4.
7. Reverter, se necessário: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` e `npm dist-tag add omniroute@3.8.59 latest`.

---

## Reversão

Se a versão tiver um problema crítico:

1. `gh release edit vX.Y.Z --prerelease` (assinala-a como não sendo a mais recente)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (apenas se ainda não tiver sido adotada pelos utilizadores)
3. Ou: correção urgente em `release/vX.Y.0` → versão de correção `vX.Y.(Z+1)`
4. Comunicar imediatamente nas Discussões do GitHub e no Discord

## Regras Rígidas

- Nunca efetuar commits diretamente em `main`
- Nunca utilizar `git push --force` nos branches `main` ou `release/*`
- Nunca ignorar os hooks do Husky (`--no-verify`)
- Nunca incluir segredos, credenciais ou ficheiros `.env` em commits
- A cobertura deve manter-se ≥60/60/60/60 (instruções/linhas/funções/branches)
- Incluir ou atualizar sempre os testes ao alterar código de produção em `src/`, `open-sse/`, `electron/` ou `bin/`

## Verificação Automatizada de Sincronização

Executar localmente a verificação de sincronização da documentação antes de abrir um PR:

```bash
npm run check:docs-sync
```

O CI também executa esta verificação em `.github/workflows/ci.yml` (tarefa de lint).

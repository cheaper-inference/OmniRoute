# Release Checklist (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Fluxo de lançamento simplificado que aproveita as habilidades Claude Code para automação.
>
> **Mantenha o queue/branch verde entre os lançamentos:** veja [RELEASE_GREEN.md](./RELEASE_GREEN.md) (família `/green-prs` + `npm run check:release-green` + `/babysit` + todas as noites). Executando isso periodicamente — e especialmente** antes** esta lista de verificação — faz com que o lançamento PR comece em verde.

## TL;DR

```bash
# 1. Incrementar a versão + gerar o CHANGELOG (skill)
/version-bump-cc patch    # ou minor/major

# 2. Executar o gate de qualidade localmente
npm run check              # lint + testes
npm run test:coverage      # gate de cobertura completa (60/60/60/60)

# 3. Fazer o build e o teste de fumaça
npm run build
npm run test:e2e           # opcional, mas recomendado

# 4. Gerar a release (skill)
/generate-release-cc

# 5. Fazer o deploy (skill)
/deploy-vps-both-cc        # ou akamai-cc / local-cc

# 6. Capturar evidências da release (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (padrão desde v3.8.51) — testado mediante solicitação, direto como substituto

`npm-publish.yml` publica através** Publicação confiável npm (OIDC)** por padrão: o trabalho `stage-npm` (hospedado no github) troca o id-token de GitHub por uma credencial npm de curta duração para essa execução — nenhum token npm de longa duração nos segredos do repositório, nenhum prompt 2FA, proveniência anexada. Esse é o desvio das sanções do NPM agora que os tokens que ignoram o 2FA estão sendo retirados; ele restaura o fluxo totalmente automático que o projeto tinha até a v3.8.48, mantendo a garantia WS1.3 (um token vazado não pode publicar sozinho — não há token).

**Configuração única (proprietário):** npmjs.com pacote → `omniroute` → Configurações → _Trusted Publisher_ → GitHub: proprietário `diegosouzapw`, repositório `OmniRoute`, fluxo de trabalho `npm-publish.yml` (ambiente: nenhum). Até que isso exista, a etapa automática falha com `ENEEDAUTH`: reenviar com `publish_mode=staged` (abaixo) ou `direct`.

**Obrigatório antes de cada tag:** despache `npm-publish.yml` com `dry_run=true` no commit final. Ele compila, empacota, inicializa e instala o tarball da mesma forma que a publicação, sem publicar; o resumo da execução registra o SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Verde** significa que `publish` e todas as etapas `validate-npm-install` foram bem-sucedidas e os trabalhos de publicação foram ignorados.
- **Vermelho** significa sem tag: corrija o branch de lançamento e ensaie o novo cabeçalho.
- Ensaie novamente quando um arquivo enviado for alterado desde o ensaio ou quando tiver mais de 24 horas: `npm install` resolve os intervalos de dependência no dia em que é executado.
- A tag segue um commit de `main`. Execute `git fetch origin main`. Se `git diff --name-only <rehearsed commit> origin/main` listar um arquivo enviado, ensaie `main` também (`--ref main`).

### Publicação faseada (a pedido — `publish_mode=staged`)

O fluxo de trabalho npm-publish não publica mais diretamente: ele inicializa o tarball compactado (`check:pack-boot`) e depois executa `npm stage publish` — os bytes exatos são estacionados no registro,** não instalável** até que o proprietário aprove. A porta 2FA humana moveu-se para AFTER a prova, não antes dela.

**Fluxo do proprietário depois que o fluxo de trabalho fica verde:**

1. `npm stage list omniroute` — encontre o ID do estágio (também impresso no resumo do fluxo de trabalho).
2. Verifique os bytes preparados (recomendado): `npm stage download <id>`, instale o tarball baixado em um prefixo temporário e inicialize-o (`npm run check:pack-boot` automatiza o mesmo pack → install → boot verdict in CI).
3. `npm stage approve <id>` — o prompt 2FA IS a publicação. `npm stage reject <id>` descarta.
4. Rede pós-publicação: o verificador pós-publicação (WS1.4 do plano v3.8.49) instala a versão publicada do registro público em um contêiner limpo e inicializa-o.

**Reserva de emergência:** `workflow_dispatch` com `publish_mode=direct` restaura o `npm publish` imediato herdado (use apenas se o próprio teste se comportar mal; registre o porquê).

**Proteção única (proprietário, npmjs.com):** configure o Trusted Publisher para `omniroute` no modo somente de teste para que um token de longa duração vazado não possa `npm publish` diretamente de qualquer lugar — CI possa apenas ser preparado; apenas as versões 2FA do proprietário.

**Manual de artefato quebrado (inalterado):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` como reflexo padrão (minutos, reversível); `npm unpublish` apenas dentro da janela 72h/no-dependents e nunca como primeiro movimento. Docker: nunca reescreva uma tag de versão. — rollback está redirecionando `latest` para o último resumo válido.

**Docker Hub `latest` (obrigatório em cada publicação SemVer estável):** o fluxo de trabalho `docker-publish` deve marcar** ambos** `X.Y.Z` e, quando `should-promote-latest.sh` concorda, este é o SemVer estável mais alto, `:latest` com o** mesmo resumo** . Após o trabalho: Hub `latest` digest é igual ao novo SemVer digest e `last_updated` movido. Não deixe `:latest` em uma versão mais antiga enquanto as notas de lançamento falam sobre correções que existem apenas no git. Componha guias de início rápido usando `:latest`; GitOps deve continuar fixando `X.Y.Z`. Consulte [canais de lançamento Docker](../guides/DOCKER_GUIDE.md#release-channels) e #10317.

**Repositório da organização Docker Hub (`cheaperinference/omniroute`):** Docker Hub não pode mover um repositório entre namespaces, então `diegosouzapw/omniroute` mantém seu histórico de pull e cada lançamento, e o trabalho `mirror-org-dockerhub` do `docker-publish` copia cada versão lançada (e `:latest` quando promovido) do `ghcr.io/cheaper-inference/omniroute` para o repositório da organização. Ele precisa dos segredos `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; sem eles, o trabalho permanece verde com um aviso "espelho Docker Hub org ignorado" e os outros registros são publicados normalmente. Para publicar uma versão lançada posteriormente, execute** Ações → Espelhar imagem Docker no Docker Hub org → Executar fluxo de trabalho** com `version=X.Y.Z` (e `promote_latest` para a versão estável mais alta): copia as imagens existentes, sem reconstrução. A visão geral do Docker Hub desse repositório é definida manualmente: o API que o edita rejeita os tokens de acesso da organização. Cole o conteúdo de `deploy/dockerhub/README.md`, o mesmo arquivo que o fluxo de trabalho de publicação envia para `diegosouzapw/omniroute`.

O mesmo fluxo de trabalho também copia cada versão para o pacote GHCR herdado `ghcr.io/diegosouzapw/omniroute` até 30/06/2027, portanto, as instalações ainda fixadas nele continuam sendo atualizadas; seu índice carrega uma descrição "movido para `ghcr.io/cheaper-inference/omniroute`". Ele precisa do segredo `GHCR_LEGACY_TOKEN` (um token de acesso pessoal clássico do `diegosouzapw` com `write:packages`); sem ele, o trabalho é ignorado com um aviso "Espelho GHCR legado ignorado".

### Imagem candidata para uma versão congelada

`docker-publish` pula pushes para um branch de lançamento quando ele deixa de ser o branch padrão. Antes de marcar, execute manualmente** imagem candidata Docker** com `ref` definido como o branch de lançamento congelado ou o commit completo SHA. O fluxo de trabalho cria a imagem, testa o login e as chaves de acesso e, por padrão, mantém a imagem como um artefato de execução de 3 dias sem publicá-la.

### imagem do mercado DigitalOcean

Depois que o fluxo de trabalho atingir a ramificação padrão, o [fluxo de trabalho de imagem DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) poderá seguir um processo bem-sucedido.** Publicar no Docker Hub** execute para obter uma tag estável. A variável do repositório `DO_MARKETPLACE_AUTO` é padronizada para despacho manual somente quando não definida ou `off`. Use `build` para o instantâneo e HTTPS smoke test ou `submit` para enviar também o instantâneo testado para revisão. As execuções automáticas ignoram versões com um instantâneo existente.

Despache manualmente com a versão de lançamento para reconstruir. As compilações e testes de fumaça padrão `submit=false` ; `submit=true` também envia. Ambos os gatilhos exigem resumos correspondentes para a tag release e `cheaperinference/omniroute:latest`. Consulte o [kit de imagens](../../deploy/digitalocean/README.md) para credenciais e verificação de listagem.

## Via Rápida de Hotfix (rótulo `hotfix`)

Um PR rotulado como `hotfix` ignora a matriz pesada de CI (E2E com 9 shards, controle progressivo de cobertura,
quality-gate, quality-extended) e mantém as verificações rápidas e de alto sinal: build,
shards de testes unitários, integração, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
e o teste rápido de inicialização do tarball (`check:pack-boot`). Meta: ficar verde em ≤15min, em vez de ~33min.

**Política de entrada — todos os quatro requisitos são obrigatórios (baseada nas vias de emergência do Chromium/VS Code/Node):**

1. **Gravidade**: a produção está quebrada — um artefato publicado falha na inicialização / uma
   correção de segurança / todos os usuários da versão são afetados. "Importante" não significa "quebrado".
2. **Autoridade**: somente o proprietário do repositório aplica o rótulo `hotfix`. O rótulo É
   a aprovação — nunca deve ser aplicado pelo próprio autor em um PR de campanha.
3. **Evidência**: o corpo do PR contém um link para a execução pesada anterior totalmente verde (a suíte que os
   jobs ignorados revalidariam), além do teste da própria correção, primeiro falhando e depois passando.
4. **Escopo**: somente cherry-pick — a correção mínima, sem refatorações nem alterações adicionais.

A superfície de cobertura/controle progressivo ignorada é revalidada pela próxima execução completa na
branch de release (release continuamente verde) — a via ignora a ESPERA, nunca a validação.
Diffs somente de testes (todos os arquivos em `tests/`, nenhum em `tests/e2e/`) ignoram a matriz
E2E automaticamente, sem qualquer rótulo.

## Lista de verificação detalhada

### Pré-lançamento

- [ ] Todos PRs direcionados a esta versão são mesclados com o `release/vX.Y.0`
- [ ] Todos os itens Linear/issue abertos para esta versão são fechados ou empurrados para o próximo marco
- [ ] CI verde no galho `release/vX.Y.0`
- [ ] Nenhum marcador `TODO(release)` no código: `grep -r "TODO(release)" src/ open-sse/`
- [ ] imagem base Docker `runtime-os` atualizada (atualmente `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versão e registro de alterações

- [ ] Execute `/version-bump-cc <patch|minor|major>` (habilidade Claude Code )
  - Solavancos `package.json`, `electron/package.json`
  - Regenera `CHANGELOG.md` de commits do git desde a última tag
  - Atualiza emblemas README.md
- [ ] Revise manualmente CHANGELOG.md e limpe as mensagens de commit, se necessário
- [ ] Certifique-se de que a seção semver mais recente em `CHANGELOG.md` seja igual à versão `package.json`
- [ ] Mantenha `## [Unreleased]` como a primeira seção do changelog para trabalhos futuros
- [ ] Atualizar `docs/openapi.yaml` → `info.version` deve ser igual à versão `package.json`

### Qualidade do código

- [ ] Erros `npm run lint` — 0 (os avisos são pré-existentes)
- [ ] `npm run typecheck:core` — limpo
- [ ] `npm run typecheck:noimplicit:core` — limpo (estrito)
- [ ] `npm run check:cycles:ratchet` — dentro do teto `metrics.cycles` congelado (bare `check:cycles` sai de 1 em qualquer ciclo, #15281)
- [ ] `npm run check:any-budget:t11` — dentro do orçamento
- [ ] `npm run check:route-validation:t06` — limpo
- [ ] `npm run check:node-runtime` — piso de tempo de execução compatível com `>=22.22.2 <23`, `>=24.0.0 <27`, por `SUPPORTED_NODE_RANGE` em `src/shared/utils/nodeRuntimeSupport.ts`; alinhado com `package.json` `engines`)

### Teste

- [ ] passe `npm run test:unit` —
- [ ] `npm run test:vitest` — pass (servidor MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — portão 60/60/60/60 satisfeito (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (se houver alterações, toque em DB / manipuladores)
- [ ] `npm run test:combo:matrix` — pass (matriz de estratégia combinada: prova deterministicamente todas as decisões de seleção de todas as 22 estratégias de roteamento público; executado ao tocar em roteamento combinado, resolução de estratégia ou lógica de fallback)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (fumaça real-upstream bloqueada; obtém um instantâneo DB somente leitura de VPS `root@192.168.0.15`; atinge provedores reais, custa créditos; nunca é executado em CI; pula de forma limpa sem o portão)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 cenários HTTP contra o servidor `.15` ao vivo via nó simples ESM; requer `ssh root@192.168.0.15`; creates/deletes apenas combos `__live_test__*` ; atinge provedores reais; nunca roda em CI)
- [ ] passagem `npm run test:e2e` — (mudanças UI )
- [ ] passagem `npm run test:protocols:e2e` — (mudanças MCP/A2A )
- [ ] passe `npm run test:ecosystem` —

### Ganchos (validados pela Husky)

Os ganchos Husky residem no `.husky/` e são executados automaticamente nas operações git.

- **pré-comprometer:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pré-empurrão:** portões determinísticos rápidos — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (ativados em 13/06/2026). Exclui intencionalmente `test:unit` (lento; coberto pelo trabalho CI `test-unit` ).
  - Execute `npm run test:unit` manualmente antes de enviar ramificações de lançamento.

Se um gancho falhar: corrija o problema subjacente, não ignore `--no-verify`.

### Confirmações Convencionais

Todos os commits vinculados ao lançamento devem seguir o formato `type(scope): subject`.

**Tipos válidos:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Escopos válidos:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Mudanças importantes: adicione `BREAKING CHANGE:` rodapé ou `!` após o escopo (por exemplo, `feat(api)!: drop /v0`).

### Documentação

- [ ] passes `npm run check:docs-sync` (execução automática por pré-confirmação)
- [ ] `npm run check:docs-all` passa. Seu aviso `check:deprecated-versions` sinaliza versões explicitamente atribuídas ao OmniRoute (3.6.x e anteriores) e ignora datas.
- [ ] `npm run check:env-doc-sync` sai 0 código — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env o contrato está intacto
- [ ] `npm run check:doc-links` sai de 0 — sem referências de remarcação interna quebradas após a reestruturação
- [ ] `docs/architecture/ARCHITECTURE.md` revisado para storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` revisado para env var e desvio operacional
- [ ] Se `.env.example` mudou: `docs/reference/ENVIRONMENT.md` atualizado
- [ ] Se o novo recurso tiver um UI: `docs/guides/USER_GUIDE.md` o menciona
- [ ] Se o novo recurso tiver API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` atualizado
- [ ] Se o novo recurso for um módulo: existe `docs/<MODULE>.md` dedicado
- [ ] Se houver alteração significativa: `docs/guides/TROUBLESHOOTING.md` tem nota de migração

### i18n

- [ ] `npm run i18n:check` sai do estado de tradução 0 — (`.i18n-state.json`) em sincronia com os documentos de origem (sem fontes desviadas no modo estrito; o aviso no modo de aviso é aceitável para retoques de documentos de última hora, mas deve ser 0 antes da marcação)
- [ ] `npm run i18n:check-ui-coverage` sai de 0 — a cada localidade UI igual ou superior ao piso de cobertura de 80%
- [ ] `npm run i18n:sync-ui:dry` relata 0 chaves ausentes em todas as 66 localidades de destino (cada localidade, exceto a origem `en` )
- [ ] Se os documentos de origem em inglês foram alterados, execute `npm run i18n:run` (requer `OMNIROUTE_TRANSLATION_API_KEY` em `.env`) antes de marcar
- [ ] Contribuições de tradução podem ser adiadas para o próximo lançamento se forem menores (faixa em CHANGELOG)

### Migrações de banco de dados

- [ ] Se `src/lib/db/migrations/` tiver novos arquivos:
  - [ ] Cada migração é idempotente (`CREATE TABLE IF NOT EXISTS`, etc.)
  - [ ] Migrações envolvidas em transações
  - [ ] Numerado corretamente (sem lacunas na sequência)
- [ ] Teste na nova instalação: exclua `~/.omniroute/omniroute.db` e execute `npm run dev`
- [ ] Teste na instalação existente: faça backup DB, execute a migração, verifique o esquema
- [ ] arquivos WAL (`-wal`, `-shm`) tratados corretamente se a migração reescrever tabelas

### Catálogo de Provedores (validado por Zod)

- [ ] Esquema `src/shared/constants/providers.ts` Zod válido no tempo de carregamento
  - [ ] Todos os provedores possuem campos obrigatórios (`id`, `label`, `kind`, etc.)
  - [ ] `freeNote` fornecido para novos provedores gratuitos
  - [ ] provedores OAuth têm `oauthConfig` registrado no `src/lib/oauth/constants/oauth.ts`
- [ ] Se novo provedor for adicionado: executor correspondente em `open-sse/executors/`
- [ ] Se não for formato OpenAI: tradutor em `open-sse/translator/`
- [ ] Modelos cadastrados no `open-sse/config/providerRegistry.ts`
- [ ] Testes unitários em `tests/unit/` cobrem classificação e roteamento de provedores

### Área de trabalho (Electron)

Se `electron/` mudou:

- [ ] `npm run electron:smoke:packaged` passa
- [ ] Compilações testadas para pelo menos um de `:win`, `:mac`, `:linux`
- [ ] Certificados de assinatura de código não expirados (se estiverem assinando)
- [ ] A versão `electron/package.json` corresponde ao root `package.json`
- [ ] Ponteiro de canal de atualização automática atualizado se for lançado para `stable`

### Layout de construção

O repositório usa três diretórios de saída distintos — nunca os misture:

| Diretório | Propósito                                                 | Rastreado?        |
| --------- | --------------------------------------------------------- | ----------------- |
| `src/`    | Fonte do aplicativo (TypeScript / TSX)                    | Sim               |
| `.build/` | Construir intermediários — `next build` saída (`distDir`) | Não (gitignorado) |
| `dist/`   | Pacote npm entregável — montado por `assembleStandalone`  | Não (gitignorado) |

> **Nota do operador:** o diretório de imagem VPS remoto permanece `/usr/lib/node_modules/omniroute/app/`. Apenas o** no repositório** saída de construção movida (`app/` → `dist/`). As habilidades de implementação rsync `dist/` conteúdos no diretório `app/` remoto — não são necessárias alterações no caminho VPS.

**Fluxo de construção única:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Faça NOT execute `npm run build` seguido por um `npm run build:cli` separado para implantar — use `npm run build:release` que faz uma reconstrução limpa + sentinel em um comando.

### Validação de artefato

- [ ] `npm run build:release` é bem-sucedido e `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` ou outro resíduo local
- [ ] `dist/server.js` existe após a construção
- [ ] Smoke de tempo de execução empacotado local opcional: `npm run dev:candidate -- validate` após `npm run dev:candidate -- build` inicializar o tarball compactado em um `DATA_DIR` isolado e verificar `/api/health` + `/v1/models` (consulte [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Marcação e liberação

- [ ] Antes de mesclar o lançamento PR: cada perna do** validação de instalação Docker** teve sucesso em sua cabeça. Fechar um PR cancela as execuções que ele ainda está na fila ou em andamento
- [ ] Antes da tag: o ensaio `npm-publish.yml` (`dry_run=true`) fica verde para o commit da tag ( [detalhes](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Na cabeça do lançamento PR, os trabalhos `Lint`, `Build` e `Unit Tests` terminaram como `success`. `Gate / CI` também passa quando eles foram ignorados
- [ ] Após a mesclagem, execute `git fetch origin main` e compare os arquivos: `git diff --name-only <release PR head> origin/main`. Nenhuma saída significa que `main` possui os mesmos arquivos que PR. Antes da tag, aguarde a execução de cada trabalho do `main`, pois alguns rodam apenas lá, como `Ecosystem E2E` e `Electron Package Smoke`. As exceções são `Unit Tests`, que já repassaram o PR, e os jobs que precisam deles: `Coverage`, `SonarQube`, `Gate / CI` e `CI Dashboard`. Leia-os quando a corrida terminar. Um trabalho vermelho interrompe a tag até que alguém a leia. Qualquer saída significa esperar por toda a execução. De qualquer forma, o ensaio do npm e as instalações Docker acima permanecem obrigatórios
- [ ] Execute `/generate-release-cc` (habilidade Claude Code ):
  - Cria a tag `vX.Y.Z`
  - Envia tag e branch
  - Abre GitHub Release com o corpo do changelog
  - Anexa instaladores Electron (se construídos)

As estatísticas de lançamento vêm do `CHANGELOG.md` da tag, portanto verifique seus totais antes de marcar. Um órgão elaborado antes da última reconciliação pode ter outras contagens. Renderize os dois arquivos juntos** depois de marcar** e pare se a renderização falhar. O livro-razão completo pode exceder o limite de 125.000 caracteres do GitHub, então ele vai para o anexo e o corpo mantém o rascunho selecionado com as estatísticas marcadas.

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

O terceiro argumento é o rascunho do Markdown com curadoria: notas de atualização, destaques e créditos. Sem ele, o corpo possui apenas as estatísticas marcadas e um ponteiro para o anexo.

Use um novo diretório de saída. O rascunho deve incluir uma seção `Release by the numbers` com ambas as linhas de contribuidor. Se seu rótulo `Entries by type` adjacente estiver presente, ele deverá ser seguido por sua tabela. O renderizador substitui as tabelas geradas pela versão marcada e mantém os destaques ao redor; ele nunca lê o changelog da árvore de trabalho ou recalcula os totais dos contribuidores. Inspecione o corpo e o ativo renderizados antes de publicar ou atualizar uma versão GitHub. Não publique o rascunho anterior.

### Implantar

As habilidades de implantação usam o fluxo rsync leve — no `npm pack`, no `npm i -g`:

- [ ] Use a habilidade de implantação que corresponda ao alvo:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — ambos
- [ ] Antes de implantar, confirme `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] A compilação deve ser executada onde `node_modules` é real (checkout principal ou `npm ci`'d worktree — NOT uma árvore de trabalho com link simbólico)
- [ ] Instância implantada de teste de fumaça:
  - Abra `/dashboard/health` → verifique se a string da versão corresponde ao lançamento
  - Execute uma solicitação `/v1/chat/completions` em um provedor conhecido
  - Verifique `/api/monitoring/health` retorna os disjuntores `CLOSED`
  - Confirme a resposta dos transportes MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Pós-lançamento

- [ ] Antes de abrir o PR que traz `main` de volta para o próximo branch de lançamento, execute a regra de catálogo que PR enfrentará. Execute-o no próprio branch do PR(no branch release ele imprime `SKIP`), com `BASE_SHA` definido na ponta do branch release: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, e novamente com `--catalog=cli`. Abra o PR pronto para revisão, não como rascunho
- [ ] Execute `/capture-release-evidences-cc` (habilidade Claude Code )
  - Captura WebP screenshots/recordings de novos recursos
  - Anexa às notas de lançamento/postagem do blog
- [ ] Atualize GitHub Discussions / Discord com anúncio de lançamento
- [ ] Marco aberto para a próxima versão
- [ ] Se for crítico: fixe a discussão ou poste no `news.json` para obter o banner no aplicativo

### Portão de lançamento público do radar

O anúncio do Radar foi cometido intencionalmente com `active: false`. A ativação é uma alteração separada após cada item abaixo ser evidenciado:

- [ ] Todos os Radar PRs empilhados são mesclados e a dica de lançamento CI é verde
- [ ] Implante e confirme se as telas do radar estão visíveis por padrão e a sincronização de feed permanece inativa até a ativação
- [ ] Fume `GET /planos`, `/termos`, `/privacidade` e `/reembolso` no host Radar nomeado
- [ ] Operadora de registro identity/contact/address e revisão legal aprovada pelo proprietário no serviço privado
- [ ] Exercite o Stripe Checkout e o webhook assinado apenas no modo de teste
- [ ] Exercite uma entrega de e-mail transacional criptografado com o sender/domain aprovado
- [ ] Comprove a restauração do backup e uma execução de pesquisa supervisionada e com orçamento limitado
- [ ] Aprovar a política de revisão BRL/PIX antes de aceitar provas de doação
- [ ] Habilite o Checkout público somente após os portões anteriores e ative o novo `news.json` ID
- [ ] Verifique se o banner inicial usa cópia localizada e se um novo ID reaparece após um ID mais antigo ser descartado

## Teste de fumaça dos serviços integrados (v3.8.4+)

Antes de publicar qualquer versão que inclua alterações nos serviços integrados, verifique:

### Inicialização com banco de dados novo (detecta colisões de migração — adicionado após o hotfix da v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — aguarde 10 s para a inicialização
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` retorna `"9router"` (NÃO 404, NÃO 500). Confirma que a migração `071_services.sql` foi aplicada e que a linha foi inserida.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` retorna 3 linhas.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` retorna 2 linhas (valida que `070_webhooks_kind_metadata.sql` foi aplicada).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` é executado com sucesso — protege contra colisões futuras.

### 9Router

- [ ] `POST /api/services/9router/install` retorna 200 com `installedVersion` em menos de 2 min
- [ ] `POST /api/services/9router/start` retorna 200 e `state: "running"` em menos de 30 s
- [ ] `GET /api/services/9router/status` informa `health: "healthy"`
- [ ] `POST /v1/chat/completions` com `"model": "9router/auto/..."` retorna 200 (roteamento de ponta a ponta pelo 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` renderiza a interface nativa do 9Router dentro do proxy (sem iframe apontando diretamente para `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` retorna `{ keyRotated: true }` e o serviço reinicia corretamente
- [ ] `POST /api/services/9router/stop` retorna 200 e `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` retorna um fluxo SSE com um evento `snapshot` contendo linhas recentes
- [ ] A instalação em um ambiente sem `npm` no PATH retorna 500 com uma mensagem de erro amigável (sem rastreamento de pilha)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` retorna 200 em menos de 2 min
- [ ] `POST /api/services/cliproxy/start` retorna 200 e `state: "running"` em menos de 30 s
- [ ] `GET /api/services/cliproxy/status` informa `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` retorna 200 e `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` retorna um fluxo SSE

### Regressão de segurança

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` retorna `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` retorna `403 LOCAL_ONLY`
- [ ] As respostas de erro de `/api/services/*` não contêm `err.stack` nem caminhos absolutos de arquivos

## v3.8.0 verificações +

Antes de enviar qualquer versão v3.8.x, verifique estes itens adicionais:

- [ ] `omniroute --tray` inicializa no macOS (systray2 instalado em `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` inicializa no Linux (requer DISPLAY; erro normal se não for definido)
- [ ] `omniroute --tray` no Windows (PowerShell NotifyIcon, sem binários extras)
- [ ] `omniroute config tray enable` cria entrada de inicialização automática; desabilitar remove
- [ ] `npm install -g omniroute@<this-version>` executa postinstall sem saída fatal
- [ ] O caminho de atualização mantém deps opcionais: `omniroute update --apply` e o atualizador automático executa `npm install -g … --include=optional` para que `optionalDependencies` (better-sqlite3, keytar e a pilha llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) sobrevivam a uma atualização. A camada ultra `modelPath` SLM também precisa do modelo tinybert, baixado automaticamente para `${DATA_DIR}/models/llmlingua` no primeiro uso. Postinstall (`scripts/build/colocateOptionals.mjs`) então coloca o fechamento opcional SLM em `dist/node_modules` para que o trabalhador resolva uma instância SINGLE `@huggingface/transformers` ^4.3.2 — o rastreamento independente agrupa apenas transformadores, não os opcionais importados dinamicamente, portanto, sem isso, o trabalhador carregaria llmlingua-2 nos transformadores da raiz e a camada SLM falharia silenciosamente.
- [ ] `omniroute status` funciona sem `.env` (caminho do token CLI, somente loopback)
- [ ] `curl http://localhost:20128/api/shutdown` retorna 401 (rota sempre protegida)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` retorna 401 (proteção de loopback)
- [ ] O tempo de execução SQLite resolve para `bundled` na primeira execução (binário empacotado válido para plataforma)
- [ ] O tempo de execução SQLite volta para `runtime` quando `node_modules/better-sqlite3` é excluído
- [ ] O filtro MCP inteligente comprime a saída `playwright-mcp browser_snapshot` real (redução de 50%≥)
- [ ] Todos os 10 arquivos `skills/omniroute*/SKILL.md` podem ser obtidos publicamente via GitHub URL
- [ ] O assistente de integração mostra a etapa do tour do nível "Como funciona" na nova configuração
- [ ] O widget de cobertura da camada do painel inicial mostra contagens configured/active

---

## 3.9.0 corte LTS (ensaiado em 3.8.58)

Após a v3.8.59, a próxima versão é a 3.9.0, e sua ponta se torna duas ramificações de longa duração: `stable/v3` (a linha v3 LTS, npm `latest`) e `develop` (v4, aumentada para 4.0.0, npm `nightly`). O modelo branch/channel, forward-port e rótulos estão em [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; o plano está no [ROADMAP](../../ROADMAP.md) (Fase 3). O corte é executado uma vez; 3.8.58 ensaia de ponta a ponta em uma bifurcação e 3.8.59 fecha com a [lista de verificação GO/NO-GO](./LTS_GO_NO_GO.md).

### Teste (somente leitura, seguro a qualquer momento)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` não executa nada: ele lê git e `gh` e imprime toda a sequência — pré-condições (fonte resolve, o repositório de origem tem histórico completo — um clone superficial não pode enviar `stable/v3`, o lado receptor rejeita o pacote no primeiro pai enxertado, então corte de um clone completo ou `git fetch --unshallow origin` primeiro — tag anterior existe, `package.json` é a versão de destino, um problema `release-freeze` está aberto, nenhum problema `Release branch not green` aberto em uma ramificação de lançamento existente — uma ramificação que não existe relatórios `?` desconhecido, nunca verde — omni-queue chega ao lançamento PRs (G11: `config/merge-queue/config.json` válido, seu `bases` gerencia o branch de lançamento, `mode` `live`, seu rótulo existe), o conjunto de regras `release/*` ainda bloqueia a exclusão e o push forçado, e `stable/v3` e `develop` ainda não existem), as duas etapas de ramificação, que acionam o fluxo de trabalho inativo e as condições `if:` se tornam verdadeiras (e que permanecem bloqueadas por uma variável de repositório ou fixadas em o repositório canônico), as tags dist esperadas (`latest` → 3.9.0, `next` e `nightly` vazias) e a reversão. Sair `0` = `RESULT: READY`, `1` = uma pré-condição de bloqueio falhou (`✗`), `2` = erro de uso. `--advisory <id,...>` faz o downgrade de uma verificação para um aviso (`!`) sem ocultá-lo.

Execute o teste do corte real enquanto o congelamento da versão 3.9.0 ainda está aberto — as ramificações são criadas após a tag e antes da Fase 12c suspender o congelamento.

### 3.8.58 ensaio (somente garfo)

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

O commit bump de desenvolvimento é construído com git plumbing (nenhuma árvore de trabalho é tocada) e colide os mesmos cinco arquivos que um commit de abertura de ciclo: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` e `docs/openapi.yaml`. A seção `[4.0.0]` CHANGELOG e seus espelhos i18n são abertos em `develop` posteriormente, antes de seu primeiro PR. O script nunca muda npm dist-tags — ensaia aqueles em um pacote inicial.

### Artefato de visualização PR (construir uma vez, promover os mesmos bytes)

`.github/workflows/preview-artifact.yml` constrói um tarball de produção a partir de um cabeçote PR e valida essa construção exata (#8084 slice (a)). Somente PRs do mesmo repositório; nada é publicado.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

A execução faz `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, empacota o tarball, executa `npm run check:pack-boot` (segredos falsos, diretório de dados efêmeros), reembala e falha, a menos que o resumo seja idêntico, então registra `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy — `scripts/release/artifact-identity.mjs`) e atesta o tarball em um trabalho separado. Promover uma visualização significa instalar esse tarball: nunca recompile a partir do código-fonte.

### O corte (3.9.0, após GO)

1. GO gravado em [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` imprime `RESULT: READY`.
3. Crie as ramificações em `origin` manualmente com os comandos que a simulação imprime — o script se recusa a enviar para `origin`. Para reutilizar um commit de desenvolvimento revisado, execute primeiro o ensaio `--execute` na dica 3.9.0 em seu fork; ele imprime SHAs e os mesmos commits podem ser enviados:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Proteja `stable/v3` e `develop` (fila de mesclagem de conjuntos de regras + ) antes que o primeiro PR chegue.
5. Os fluxos de trabalho inativos são ativados pela existência de ramificação: `forward-port.yml` (enviar para `stable/v3`), `validate-stable-pr.yml` (PRs para `stable/v3`) e `nightly-v4-build.yml` (compilar `develop`). Antes de entrar em operação, defina o segredo do repositório `secrets.FORWARD_PORT_TOKEN` (para que CI seja executado na porta de encaminhamento PRs); a publicação noturna permanece desativada até que o proprietário defina a variável do repositório `vars.NIGHTLY_PUBLISH` como `true` e o npm Trusted Publishing aceite `nightly-v4-build.yml`. A resolução do canal é `scripts/release/dist-tag.mjs`, o mesmo resolvedor `npm-publish.yml` usa.
6. Verifique os canais: `npm view omniroute dist-tags --json` mostra `latest` = 3.9.0 e nenhum `next` / `nightly` até a publicação da v4.
7. Reverter, se necessário: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` e `npm dist-tag add omniroute@3.8.59 latest`.

---

## Reversão

Se a versão tiver um problema crítico:

1. `gh release edit vX.Y.Z --prerelease` (marca como não sendo a mais recente)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (somente se ainda não tiver sido adotada pelos usuários)
3. Ou: hotfix em `release/vX.Y.0` → versão de correção `vX.Y.(Z+1)`
4. Comunique imediatamente no GitHub Discussions e no Discord

## Regras Rígidas

- Nunca faça commits diretamente em `main`
- Nunca use `git push --force` nas branches `main` ou `release/*`
- Nunca ignore os hooks do Husky (`--no-verify`)
- Nunca faça commit de segredos, credenciais ou arquivos `.env`
- A cobertura deve permanecer ≥60/60/60/60 (instruções/linhas/funções/branches)
- Sempre inclua ou atualize testes ao alterar código de produção em `src/`, `open-sse/`, `electron/` ou `bin/`

## Verificação Automatizada de Sincronização

Execute localmente a proteção de sincronização da documentação antes de abrir um PR:

```bash
npm run check:docs-sync
```

A CI também executa essa verificação em `.github/workflows/ci.yml` (job de lint).

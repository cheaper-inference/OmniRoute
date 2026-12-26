# Contributing to OmniRoute (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Configuração de desenvolvimento

### Pré-requisitos

- **Node.js** `>=22.22.2 <23` ou `>=24.0.0 <27` (recomendado: 24 LTS)
- **npm** 10 +

> **Windows com Nó 24:** utilize a versão atual do patch 24 LTS (pelo menos 24.20.0). As versões anteriores podem ser abortadas após testes bem-sucedidos quando `--test-force-exit` fecha o processo. [A correção Windows libuv](https://github.com/nodejs/node/pull/61999) do Node resolve esta falha de tempo de execução; mantenha as asserções de teste e as verificações de saída do executor ativadas.

- **Git**

### Clonar e instalar

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Utilize um checkout com a sua própria árvore de dependências para a instalação. Para corresponder à versão npm do CI, utilize o pin em [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` prepara o executável Bun bloqueado, verifica os tempos de execução nativos instalados, sincroniza `.env` e instala os ganchos Husky. Prepare o executável OpenCode antes de executar o conjunto de integração localmente.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variáveis de ambiente

Execute `npm run env:sync` para criar `.env` a partir do modelo ou adicionar entradas em falta. Gera a máquina ID salt para um novo ambiente e preserva os valores existentes. O servidor aprovisiona os segredos das chaves JWT e API no primeiro arranque.

Variáveis-chave para o desenvolvimento:

| Variável               | Padrão de desenvolvimento | Descrição                                                                                                                                                 |
| ---------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                   | Porta do servidor                                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`  | Base URL para front-end                                                                                                                                   |
| `JWT_SECRET`           | (gerado no arranque)      | segredo de assinatura JWT                                                                                                                                 |
| `INITIAL_PASSWORD`     | _(desativado)_            | Palavra-passe opcional de primeira inicialização; deixar sem definição para o assistente de integração (token de arranque único em registos off-loopback) |
| `APP_LOG_LEVEL`        | `info`                    | Nível de detalhe do log                                                                                                                                   |

### Configurações do painel

O painel fornece alternâncias UI para recursos que também podem ser configurados através de variáveis de ambiente:

| Definir localização       | Alternar                      | Descrição                                        |
| ------------------------- | ----------------------------- | ------------------------------------------------ |
| Configurações avançadas → | Modo de depuração             | Ativar registos de solicitação de depuração (UI) |
| Configurações → Geral     | Visibilidade da barra lateral | secções da barra lateral Show/hide               |

Estas definições são armazenadas na base de dados e persistem durante as reinicializações, substituindo os padrões env var quando definidos.

### Executando localmente

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

A compilação do contribuidor executa a validação apenas de compilação: não monta a distribuição autónoma nem cria ativos de empacotamento nativos opcionais. Utilize a compilação de produção regular quando necessitar de validar o pacote entregável.

### Construir layout de saída

| Diretório | Conteúdo                                                              | Rastreado |
| --------- | --------------------------------------------------------------------- | --------- |
| `src/`    | Fonte da aplicação (TypeScript / TSX)                                 | Sim       |
| `.build/` | Saída intermédia — `next build` (gitignored, `distDir = .build/next`) | Não       |
| `dist/`   | Pacote entregável — montado por `assembleStandalone` (gitignored)     | Não       |

O pipeline de build é uma passagem única:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

Além disso,`npm run build:release` limpa primeiro ambos os diretórios e escreve `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) como um sentinela de integridade de implantação.

`npm run build:contributor` utiliza o perfil de construção apenas backend. Faz stubs temporariamente dos ficheiros UI do painel durante a construção, mantém os manipuladores de rotas API e restaura os ficheiros originais após a construção. Utilize `npm run build` para alterações que afetem o painel UI ou para validação completa da versão; o perfil do contribuidor não substitui a versão da versão.

> **Nota de implementação VPS :** o diretório de imagem remota `/usr/lib/node_modules/omniroute/app/` permanece inalterado. As competências de implantação sincronizam novamente o conteúdo do `dist/` nele. Apenas o caminho de saída da compilação no repositório foi movido (`app/` → `dist/`).

URLs padrão:

- **Painel** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Fluxo de Trabalho do Git

> ⚠️ **NUNCA faça commits diretamente em `main`.** Utilize sempre branches de funcionalidade.
>
> **Base do PR:** selecione como destino a branch `release/vX.Y.Z` ativa (não `main`). Consulte
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) para obter informações sobre o
> modelo de uma release por branch + etiqueta aquando da publicação.

```bash
# Crie uma branch a partir da versão mais recente da release ativa (exemplo: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... efetue as alterações ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Abra um Pull Request com base = release/v3.8.49
```

### Nomenclatura das Branches

| Prefixo     | Finalidade                    |
| ----------- | ----------------------------- |
| `feat/`     | Novas funcionalidades         |
| `fix/`      | Correções de erros            |
| `refactor/` | Reestruturação do código      |
| `docs/`     | Alterações à documentação     |
| `test/`     | Adições/correções de testes   |
| `chore/`    | Ferramentas, CI, dependências |

### Mensagens de Commit

Siga a especificação [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: adicionar circuit breaker às chamadas de fornecedores
fix: resolver caso extremo na validação do segredo JWT
docs: atualizar SECURITY.md com proteção de PII
test: adicionar testes unitários de observabilidade
refactor(db): consolidar tabelas de limites de taxa
```

Âmbitos (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Executando testes

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Notas de cobertura:

- `npm run test:coverage` limpa `coverage/` antes de executar `c8`. Mede a cobertura da fonte para o conjunto de testes da unidade principal, exclui `tests/**` e inclui `open-sse/**`.
- Os seus sinalizadores `--check-coverage` impõem 60% statements/lines/functions/branches. Este é o piso absoluto da Hard Rule 9 em [`AGENTS.md`](../../../AGENTS.md), não a barra que decide um pull request.
- A barra de bloqueio é a catraca de cobertura: as métricas `coverage.*` em [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), julgadas pelo CI** Cobertura** verificar. Leia os valores atuais desse ficheiro, não de um documento: o lançamento restringe-os com `npm run quality:ratchet -- --update`. Uma corrida que ultrapasse o piso dos 60% pode ainda falhar o torniquete.
- Numa máquina de desenvolvimento típica, o `npm run test:coverage` monolítico pode não terminar. Todo o conjunto grava dezenas de gigabytes de cobertura bruta do V8, e `c8` duplica tudo no final da execução. CI não funciona dessa forma. Cada fragmento de unidade duplica a sua própria cobertura, e o trabalho Cobertura combina os resultados do fragmento num relatório ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), secções "Cobertura da unidade: fundida por fragmento" e "A roquete de cobertura é executada em `test-coverage`").
- Para ler o resultado que decide um pull request, abra o seu** Cobertura** verificar. O resumo do trabalho contém o relatório de cobertura e o resultado da catraca, e o artefacto `coverage-report` contém `coverage-summary.json` e `coverage-report.md`. O trabalho é executado apenas quando cada fragmento da unidade é executado e aprovado. Num pull request de rascunho, num pull request, o CI classifica como sem alterações de código ou após um fragmento vermelho,** Cobertura** aparece como ignorado, sem resumo ou artefacto. Numa pull request não rascunho que altera o código e foi aberta numa ramificação deste repositório, o** Comentário de cobertura PR** job publica o relatório como um comentário. Quando a Cobertura não foi executada, este comentário indica que o artefacto de cobertura não estava disponível.
- Se um PR alterar o código de produção em `src/`, `open-sse/`, `electron/` ou `bin/`, deverá adicionar ou atualizar testes automatizados no mesmo PR
- `npm run coverage:report` imprime o relatório detalhado ficheiro a ficheiro da última execução de cobertura
- `npm run test:coverage:legacy` preserva a métrica mais antiga para comparação histórica
- Consulte `docs/ops/COVERAGE_PLAN.md` para obter o roteiro de melhoria da cobertura faseada

### Requisitos de pull request

Antes de abrir um PR, utilize o [Caminho Dourado de Contribuição](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) para executar o ciclo focado para o que alterou. O conjunto completo de unidades (fragmentado em CI, ver [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, o piso de cobertura e a catraca (ver "Notas de cobertura" acima) e a construção de produção são da responsabilidade do CI— executá-los localmente não acrescenta qualquer sinal que as verificações PR ainda não fornecerão, e em máquinas mais pequenas pode saturar o host (#8084):

- Execute os ficheiros de teste que cobrem a sua alteração: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Execute `npm run lint`
- Incluir ou atualizar testes automatizados no mesmo PR sempre que o código de produção for alterado
- Nos ficheiros `node:test`, coloque cada `await` de nível superior (como `await import(...)`) antes do primeiro `test()` / `describe()`: em `--test-force-exit`, os testes registados depois dele nunca poderão ser executados silenciosamente (#18045; aplicado por `npm run check:test-tla-order`)
- Incluir os ficheiros de teste alterados ou adicionados na descrição PR quando o código de produção é alterado
- Verifique o resultado SonarQube no PR quando os segredos do projeto são configurados no CI

Estado atual do teste:** 122 ficheiros de teste de unidade** cobertura:

- Fornecedores de tradutores e conversão de formatos
- Limitação de taxa, disjuntor e resiliência
- Cache semântica, idempotência, rastreio de progresso
- Operações e esquema de base de dados (21 módulos DB )
- fluxos e autenticação OAuth
- Validação de endpoint API (Zod v4)
- ferramentas de servidor MCP e aplicação de âmbito
- Sistemas de memória e competências

---

## Estilo de código

- **ESLint** — Execute `npm run lint` antes de fazer commit
- **Prettier** — Formatação automática através de `lint-staged` ao fazer commit (2 espaços, pontos e vírgulas, aspas duplas, largura de 100 caracteres, vírgulas finais es5)
- **TypeScript** — Todo o código em `src/` utiliza `.ts`/`.tsx`; `open-sse/` utiliza `.ts`/`.js`; documente com TSDoc (`@param`, `@returns`, `@throws`)
- **Sem `eval()`** — O ESLint aplica `no-eval`, `no-implied-eval`, `no-new-func`
- **Validação com Zod** — Utilize esquemas Zod v4 para validar todos os dados de entrada da API
- **Nomenclatura**: ficheiros = camelCase/kebab-case, componentes = PascalCase, constantes = UPPER_SNAKE

### Tratamento de erros / blocos catch vazios

Nunca deixe um `catch` sem explicação. Classifique-o numa de duas categorias (operacionaliza
a regra estrita «nunca ignorar silenciosamente erros em streams SSE»):

- **Intencional (a nossa própria limpeza/telemetria de melhor esforço)** — uma falha neste ponto é esperada e
  inofensiva; adicione um comentário de uma linha com a justificação, sem registo (o registo em cada pedido é o
  ruído que esta convenção evita).

  ```ts
  } catch {} // é esperado fechar um controlador já fechado após o cliente se desligar
  ```

- **Deve ser registado (código externo/fornecido pelo autor da chamada, ou quando ignorar o erro altera o fluxo de controlo)** — mantenha
  o catch (nunca permita que interrompa o stream), mas emita um `console.debug`/`warn` contextual para que a
  falha possa ser detetada.

  ```ts
  } catch (e) {
    console.debug("[STREAM] erro na callback onFailure:", e);
  }
  ```

Consulte `open-sse/utils/stream.ts` e `open-sse/utils/streamHandler.ts` para ver exemplos aplicados.

---

## Estrutura do Projeto

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Adicionar um Novo Fornecedor

### Passo 1: Registar Constantes do Fornecedor

Adicione a `src/shared/constants/providers.ts` — validado pelo Zod aquando do carregamento do módulo.

### Passo 2: Adicionar um Executor (se for necessária lógica personalizada)

Crie um executor em `open-sse/executors/your-provider.ts`, estendendo o executor base.

### Passo 3: Adicionar um Tradutor (se o formato não for OpenAI)

Crie tradutores de pedidos/respostas em `open-sse/translator/`.

### Passo 4: Adicionar a Configuração OAuth (se for baseada em OAuth)

Adicione as credenciais OAuth em `src/lib/oauth/constants/oauth.ts` e o serviço em `src/lib/oauth/services/`.

Se o fornecedor a montante distribuir um `client_id`/segredo OAuth público ou uma chave da API Web do Firebase no respetivo CLI público / pacote para navegador, **não** o incorpore como um literal de cadeia de caracteres. Utilize `resolvePublicCred()` de `open-sse/utils/publicCreds.ts` e adicione uma entrada de bytes mascarada a `EMBEDDED_DEFAULTS`. O fluxo de trabalho completo obrigatório está documentado em [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

No interior de processadores/executores, as mensagens de erro que chegam ao cliente têm de passar por `buildErrorBody()` / `sanitizeErrorMessage()` de `open-sse/utils/error.ts` — nunca coloque `err.stack` ou `err.message` em bruto no corpo de uma resposta. Consulte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Passo 5: Registar Modelos

Adicione as definições dos modelos em `open-sse/config/providerRegistry.ts`.

### Passo 6: Adicionar Testes

Escreva testes unitários em `tests/unit/` que abranjam, no mínimo:

- Registo do fornecedor
- Tradução de pedidos/respostas
- Tratamento de erros

---

## Repare um plano gratuito em 10 minutos

1. Abra a página oficial do fornecedor. Copie a frase ou o campo JSON que mostra a alteração.
2. Encontre a linha em `open-sse/config/freeModelCatalog.data.ts`. Atualize `monthlyTokens`, `freeType` ou IDs conforme necessário. Atualize o comentário `// evidence:` com URL, data e citação. Defina `FREE_CATALOG_CURATED_AT` como a data em que verificou a fonte.
3. Para uma linha que ainda conceda acesso gratuito, execute o auxiliar com o fornecedor e o modelo atualizados IDs e a fonte oficial URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Adicione JSON ao array `evidence` em `config/quality/free-catalog-evidence.json`, substituindo qualquer entrada dessa linha. Preencha cada `TODO` com o excerto da fonte, se solicitado, um resumo, as limitações e o seu nome ou identificador GitHub. Retire a chave antiga da linha do `debt`, se presente. Remova os registos obsoletos do modelo IDs que foram removidos, renomeados ou marcados como `discontinued`.

4. No mesmo PR, atualize o probe do fornecedor em `scripts/quality/catalog-drift/manifest.json`. Atualize a frase esperada ou a asserção JSON, `excerpt.sha256_16` e `backs` conforme aplicável. Adicione uma investigação se o prestador não tiver nenhuma. Utilize um GET público para uma página ou API no próprio domínio do fornecedor. Se a fonte de hoje contradizer o catálogo e a correção tiver de esperar, não altere `backs` para o ocultar. Diga isso na edição e na descrição PR. Se o probe ainda detetar a mesma alteração depois de um problema ser resolvido como concluído, o detetor comentará que o probe ainda verá a linha de base antiga.
5. Execute ambas as verificações.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Abra o PR e adicione `Closes #<issue>` à sua descrição.

[Reportar uma alteração a um plano gratuito](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Quando a gravação de problemas está activada, o detector diário abre problemas `catalog-drift` que qualquer pessoa pode detectar.

---

## Lista de verificação de pull request

- [ ] Aprovação nos testes (`npm test`)
- [ ] Passes de linting (`npm run lint`)
- [ ] A compilação foi bem-sucedida (`npm run build`)
- [ ] tipos TypeScript adicionados para novas funções e interfaces públicas
- [ ] Sem segredos codificados ou valores alternativos
- [ ] Credenciais upstream públicas incorporadas através de `resolvePublicCred()` (ver [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nunca como literais
- [ ] As respostas de erro são encaminhadas através de `buildErrorBody()` / `sanitizeErrorMessage()` — sem rastreios de pilha brutos nos corpos de resposta (consulte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Os comandos shell (`exec` / `spawn`) passam valores de tempo de execução através de `env`, e não através de interpolação de strings
- [ ] Todas as entradas validadas com esquemas Zod
- [ ] Registo de alterações** fragmento** adicionado em `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` para alterações orientadas para o utilizador (consulte [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** não** edite `CHANGELOG.md` diretamente; fragmentos são agregados no momento do lançamento e nunca entram em conflito entre PRs
- [ ] Documentação atualizada (se aplicável)
- [ ] Nenhum novo alerta CodeQL /verificação secreta foi aberto ou cada um deles foi descartado com justificação técnica referenciando o documento `docs/security/` relevante
- [ ] Rotas que geram processos filhos (`/api/mcp/`, `/api/cli-tools/runtime/`) classificados como `isLocalOnlyPath()` em `src/server/authz/routeGuard.ts` — ver [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Não há trailers AI/bot `Co-authored-by` em mensagens de commit (regra rígida #16) Os colaboradores humanos — cujo trabalho é reutilizado são creditados com trailers `Co-authored-by: Name <email>` padrão

---

## Lançamentos

Os lançamentos são geridos através do fluxo de trabalho `/generate-release`. Quando é criado um novo GitHub Release, o pacote é **publicado automaticamente no npm** através do GitHub Actions.

Para implementações em VPS, utilize `npm run build:release` (e não `npm run build`) — este comando efetua uma
recompilação limpa, reúne o bundle em `dist/` e escreve o ficheiro sentinela `dist/BUILD_SHA`.
Em seguida, utilize as skills `/deploy-vps-*-cc`, que sincronizam `dist/` através de rsync com o diretório remoto `app/`.

---

## Obtendo ajuda

- **Arquitetura** : Ver [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Referência API** : Ver [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Documentos de segurança** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Documentos de operações** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemas** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

# Database Schema & Operations Guide (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute usa**SQLite com registro no diário WAL** como sua loja principal, com**AES-256-GCM** criptografia em repouso para campos confidenciais. Este guia abrange o esquema, as migrações, backup/recovery e os runbooks operacionais.

**Fontes:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tabelas base)
- migrações versionadas `src/lib/db/migrationRunner.ts` —
- arquivos SQL versionados `src/lib/db/migrations/` —
- ajudantes de criptografia `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — backup export/import
- diagnóstico de saúde `src/lib/db/healthCheck.ts` —

---

## Por que SQLite?

O OmniRoute escolheu o SQLite em vez do PostgreSQL/MySQL por vários motivos:

| Fator            | SQLite                                  | PostgreSQL                                   |
| ---------------- | --------------------------------------- | -------------------------------------------- |
| **Implantação**  | Integrado — sem servidor separado       | Exige configuração de servidor               |
| **Criptografia** | Camada da aplicação (AES-256-GCM)       | TDE integrada                                |
| **Desempenho**   | Mais rápido para cargas pequenas/médias | Melhor para muitas gravações simultâneas     |
| **Concorrência** | O modo WAL permite leituras simultâneas | MVCC completo                                |
| **Backup**       | Cópia de um único arquivo               | `pg_dump` ou snapshot do sistema de arquivos |
| **Caso de uso**  | Instalação por usuário, integrado       | SaaS multilocatário                          |

Para implantações de **usuário único e instância única** (o principal caso de uso do OmniRoute), o SQLite é mais simples e rápido.

### Registro em WAL

O `core.ts` abre o banco de dados no **modo WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

O WAL permite **leituras simultâneas** durante gravações — algo importante para o painel, que executa consultas enquanto as solicitações estão sendo registradas.

O tamanho padrão do cache é de **65.536 KiB (64 MiB)**. O SQLite interpreta um
`cache_size` negativo como um limite superior aproximado em KiB e aloca páginas sob demanda.
**Configurações > Sistema e armazenamento > Tamanho do cache** aceita valores inteiros de **1 a
1.000.000 KiB**; salvar a configuração a aplica à conexão ativa com o banco de dados,
e o OmniRoute restaura o valor persistido durante a inicialização.

---

## Localização do banco de dados

O arquivo SQLite é armazenado em:

| SO      | Caminho                                                  |
| ------- | -------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                            |
| macOS   | `~/.omniroute/storage.sqlite`                            |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                |
| Docker  | `/app/data/storage.sqlite` (configurável via `DATA_DIR`) |

Arquivos associados:

- `storage.sqlite-wal` — log de gravação antecipada
- `storage.sqlite-shm` — arquivo de memória compartilhada
- `call_logs/` — artefatos de payload das solicitações (se habilitado)

**Substitua a localização:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Arquitetura do Módulo de Domínio

O código do banco de dados do OmniRoute reside em módulos TypeScript de nível superior em `src/lib/db/`. Cada módulo de domínio:

- Possui uma ou mais tabelas específicas
- Exporta funções CRUD digitadas
- Nunca toca nas tabelas de outro módulo
- Usa `getDbInstance()` do `core.ts` para acessar o DB

### Módulos DB de nível superior

Abaixo está uma amostra dos módulos principais; veja o diretório `src/lib/db/` para a lista completa:

| Módulo                  | Tabelas                                                        | Responsabilidade                                                                        |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | Registro e credenciais do provedor de chave OAuth/API                                   |
| `models.ts`             | `key_value` (dados do modelo)                                  | Definições de modelo, capacidades, preços                                               |
| `combos.ts`             | `combos`                                                       | Configurações e pedidos de roteamento combinado                                         |
| `apiKeys.ts`            | `api_keys`                                                     | Ciclo de vida da chave API, escopos, rastreamento de cotas                              |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Configuração do sistema e armazenamento KV compartilhado                                |
| `backup.ts`             | —                                                              | Operações de backup export/import                                                       |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Configurações de proxy e regras de roteamento                                           |
| `prompts.ts`            | `prompt_templates`                                             | Modelos de prompt reutilizáveis, controle de versão                                     |
| `webhooks.ts`           | `webhooks`                                                     | Assinaturas e registros de webhook orientados a eventos                                 |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Registro de auditoria por solicitação (opcional, alto volume)                           |
| `domainState.ts`        | `domain_*`                                                     | Orçamentos de domínio, disjuntores, bloqueios, cadeias de fallback, histórico de custos |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Chaves API na lista de permissões para MCP/A2A                                          |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Uso histórico da cota                                                                   |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapear modelos para padrões de combinação                                               |
| `cliToolState.ts`       | `cli_tool_state`                                               | Estado persistente específico da CLI                                                    |
| `encryption.ts`         | —                                                              | Auxiliares para campos encrypting/decrypting                                            |
| `readCache.ts`          | —                                                              | Cache na memória para operações com muita leitura                                       |
| `secrets.ts`            | `key_value` (entradas criptografadas)                          | Armazenamento secreto criptografado                                                     |
| `stateReset.ts`         | —                                                              | estado Wipe/reset DB para teste                                                         |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Contexto de sessão para transferência de agente                                         |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Rastreamento de uso                                                                     |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Configuração de compactação                                                             |

### Limites do módulo

Uma regra arquitetônica central:** módulos não acessam as tabelas uns dos outros diretamente** . Para trabalhar com dados de outro módulo, importe a função desse módulo.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Esta regra é aplicada pela revisão de código — não há verificação estática, mas as violações são sinalizadas.

---

## Esquema Básico

`core.ts` define as tabelas base em `SCHEMA_SQL` e as cria quando abre o banco de dados, antes da execução das migrações. A migração `001_initial_schema.sql` é, portanto, registrada como já aplicada.

### Tabelas principais

| Mesa                       | Propósito                                   | Colunas-chave                                                           |
| -------------------------- | ------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Credenciais do provedor (criptografadas)    | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informações de roteamento do nó do provedor | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Loja geral KV                               | `namespace`, `key`, `value`                                             |
| `combos`                   | Definições de combinação de roteamento      | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | chaves API para o gateway                   | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadados de banco de dados                 | `key`, `value`                                                          |
| `usage_history`            | Solicitar registros de uso                  | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Solicitar cargas e respostas                | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Registros de solicitação de proxy           | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Cadeias de modelo para provedor             | `model`, `chain`                                                        |
| `domain_budgets`           | Orçamentos de gastos por domínio            | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Histórico de redefinição de orçamento       | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Acompanhamento de custos por domínio        | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Estado limite de taxa de domínio            | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Estado do disjuntor por domínio             | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache de resposta LLM                       | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Instantâneos históricos de cotas            | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | modelos de chave API                        | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tabelas Adicionais (adicionadas por migrações posteriores)

As migrações subsequentes adicionam tabelas como:

- `cli_tool_state` (migração 011) estado da ferramenta — CLI
- tabelas `mcp_*` auditoria do servidor — MCP
- tabelas `a2a_*` estado da tarefa — A2A
- tabelas `usage_*` rastreamento de uso —
- sistema de plugin `plugin_*` tabelas —
- histórico de execução da habilidade `skill_executions` —
- tabelas `memory_*` sistema de memória —
- tabelas `compression_*` sistema de compactação —
- tabelas `webhook_*` log de entrega do webhook —
- tabelas `acp_*` protocolo cliente agente —
- tabelas `oneproxy_*` mercado — 1proxy
- Ligações de escopo de proxy `proxy_assignments` —
- metadados de artefatos de log de chamadas `detailed_call_artifacts` —
- auditoria de alerta de cota `quota_alert_history` —
- `command_code_auth_sessions` — Código de comando sessões OAuth

A lista completa de tabelas está em `src/lib/db/migrations/`.

---

## Migrações

OmniRoute usa** migrações versionadas e idempotentes** em `src/lib/db/migrations/`. Cada migração é um único arquivo SQL. Coexistem dois formatos de nomenclatura; a versão registrada em `_omniroute_migrations` é o prefixo numérico.

### Nomenclatura de migração

| Formatar                                           | Exemplo                              | Usado para                                                                                                                                                                                    |
| -------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (exatamente 3 dígitos)       | `241_seen_models.sql`                | A antiga série `001`–`241`. Congelado quando o formato de carimbo de data/hora foi lançado (`240` e `241` foram mesclados pouco antes dele): nenhum novo arquivo recebe um número sequencial. |
| `YYYYMMDDHHMMSS_description.sql` (14 dígitos, UTC) | `20261113120000_add_usage_index.sql` | Todas as migrações criadas a partir de 13/11/2026.                                                                                                                                            |

Por que a mudança: com números sequenciais, PRs paralelo escolheu o mesmo número seguinte e todos, exceto um, tiveram que renumerar antes da fusão. Um carimbo de data/hora UTC fornece a cada PR sua própria versão.

Regras para o formato do carimbo de data/hora (aplicado por `npm run check:migration-numbering`, compartilhado com o gerador em `scripts/check/lib/migrationNaming.mjs`):

- O carimbo de data/hora é uma data e hora UTC reais, não anterior a `20261113000000` e não mais que 10 minutos no futuro.
- A descrição é `snake_case` minúscula começando com uma letra (`a-z`, `0-9`, `_` único entre palavras), no máximo 80 caracteres.
- Dois arquivos com o mesmo carimbo de data/hora são duplicados.
- A regra de não-intervalo aplica-se apenas às séries antigas: todos os números de `001` a `241` devem existir, exceto os intervalos conhecidos `026`, `055` e `121`. A exclusão do `241` (ou de qualquer arquivo antigo) falha no portão. `001` e `241` nunca podem ser adicionados à lista de permissões `KNOWN_GAPS`. Arquivos com carimbo de data/hora nunca criam uma lacuna.
- Cada entrada em `src/lib/db/migrations/` deve ser um arquivo regular com um nome `.sql` válido em minúsculas. Um diretório, um link simbólico, um arquivo `.SQL` ou `.sql.bak`, um arquivo oculto ou um nome com espaço falha no portão, porque o executor o ignoraria silenciosamente ou travaria na inicialização.

**Aplicar pedido.** O executor classifica pelo valor numérico do prefixo, não por texto: primeiro os arquivos `001`–`241` antigos, depois os arquivos com carimbo de data e hora na ordem do carimbo de data e hora e, em seguida, quaisquer diretórios com namespace registrados com `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versões como `ee-001`). Uma migração pendente é qualquer arquivo cuja versão não esteja em `_omniroute_migrations`, portanto, uma migração de uma ramificação mais antiga que se funde após uma mais recente ainda se aplica aos bancos de dados existentes.

**O carimbo de data/hora é a ordem de criação, não a ordem de mesclagem.** Se a sua migração depender de uma tabela ou coluna criada por uma migração com um** mais recente** timestamp (por exemplo, um de outro PR que foi mesclado primeiro), um novo banco de dados executaria o seu primeiro e falharia. Enquanto seu PR ainda estiver aberto, gere novamente o nome do arquivo com `npm run db:new-migration` para obter um carimbo de data/hora mais recente ou torne-o independente. `npm run test:migrations:fresh` aplica todas as migrações a um banco de dados vazio e captura isso.

### Uma migração mesclada nunca é excluída ou renomeada

Uma vez que um arquivo de migração está em uma ramificação de lançamento ou `main`, ele já foi executado em bancos de dados homólogos e de desenvolvedor, em instalações VPS e na sincronização corporativa. A partir daí:

- **Nunca exclua-o.** Novas instalações perderiam seu esquema enquanto os bancos de dados atualizados o manteriam.
- **Nunca renomeie-o.** A versão em `_omniroute_migrations` não corresponderia mais a um arquivo, então cada banco de dados que já o aplicasse o executaria novamente. SQL não idempotente duplica os dados ou interrompe a inicialização.
- **Precisa de um esquema diferente?** Crie uma nova migração com `npm run db:new-migration`.

A renomeação é segura apenas para um arquivo que ainda não foi mesclado, que é o caso ao qual as dicas do portão se referem. Uma tag de lançamento não muda nada aqui: cada push para uma ramificação `release/v*` publica a imagem Docker `:next` e é executado em homologação, instalações VPS e sincronização corporativa, portanto, uma migração mesclada foi executada em bancos de dados reais antes que qualquer tag `vX.Y.Z` exista. O portão falha a cada remoção de um arquivo base, marcado ou não.

- **Revertendo uma migração mesclada.** Um `git revert` que exclui o arquivo falha no portão. Mantenha o arquivo e desfaça seu esquema em uma nova migração: `npm run db:new-migration -- <description>`, com `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` e assim por diante. Os bancos de dados atualizados e novos terminam com o mesmo esquema.
- **A renomeação aceita: uma entrada de compatibilidade e conteúdo idêntico.** Se um arquivo mesclado precisar ser movido (por exemplo, dois arquivos mesclados compartilham um carimbo de data/hora e o executor para com uma colisão de versão), renomeie o último sem tocar em seu SQL e adicione `{ fromVersion, fromName, toVersion, toName }` a `RENAMED_MIGRATION_COMPATIBILITY` em `src/lib/db/migrationRunner/constants.ts`. Os bancos de dados que aplicaram a versão antiga têm sua linha `_omniroute_migrations` movida em vez de executar o arquivo novamente. O portão avisa sobre tal renomeação e sempre executa a verificação de comutação nele, qualquer que seja o novo carimbo de data/hora: novas instalações aplicam o arquivo em sua nova posição, bancos de dados atualizados não, então escolha um novo carimbo de data/hora próximo ao antigo. O portão falha na renomeação se o conteúdo for alterado (uma alteração de esquema ainda ocorre em uma nova migração) ou se o arquivo de destino da entrada não estiver no disco.
- **Nunca renomeie dentro do mesmo carimbo de data/hora.** Uma renomeação que mantém o carimbo de data e hora e altera apenas a descrição falha no portão, com ou sem entrada. Com uma entrada cujo `toVersion` é igual a `fromVersion`, o executor exclui a linha `_omniroute_migrations` antiga e aplica o arquivo novamente em todos os bancos de dados que já o executaram. Sem uma entrada, o executor rastreia apenas a versão: ele ignora o arquivo nesses bancos de dados (o novo conteúdo nunca é executado lá) e registra um erro de renumeração a cada inicialização. Use outro carimbo de data/hora mais uma entrada de compatibilidade ou mantenha o nome.
- **O portão verifica se o arquivo renomeado não é executado novamente.** Para cada renomeação coberta, a porta passa o novo nome do arquivo para a verificação de comutação com `--must-not-apply`. A verificação inicializa o banco de dados atualizado com o executor real, e se o executor aplicar esse arquivo novamente (por exemplo, porque a entrada tem uma versão ou nome errado, ou porque o analisador de texto do portão lê `constants.ts` diferentemente de TypeScript), o portão falha com `migration renomeada rodaria de novo` e solicita que você verifique as versões e nomes antigos e novos da entrada.

### O que o portão verifica na base

Nas execuções de solicitação pull e fila de mesclagem, `npm run check:migration-numbering` compara `src/lib/db/migrations/` no disco com o mesmo diretório na ramificação base. A base é, nesta ordem: `--base-latest-tag`, `--base <ref>`, a variável `MIGRATION_BASE_REF` ou, quando `GITHUB_EVENT_NAME` é `pull_request`, `pull_request_target` ou `merge_group`, o primeiro pai do commit de mesclagem, o `merge_group.base_sha` da carga útil do evento ou `git merge-base HEAD origin/$GITHUB_BASE_REF`. Em uma solicitação pull ou fila de mesclagem executada sem base resolvível, o portão falha. Fora do CI sem `--base` ele imprime `comparação com a base: pulada (sem --base)` e ignora essas regras.

`--base-latest-tag` compara com a tag de lançamento mais recente (`vX.Y.Z` na ordem semver; tags com sufixo como nightlies não contam) que está na história do `HEAD`, com as mesmas regras do `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) executa o portão dessa maneira, porque as execuções push e agendadas não têm base de solicitação pull e uma mesclagem pode ocorrer sem uma nova execução CI. Sem nenhuma etiqueta de liberação no histórico, o portão falha; execute `git fetch --tags` (em CI, `actions/checkout` com `fetch-depth: 0` traz as tags).

| Alteração na solicitação pull                                                                                                | Resultado                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Um arquivo que existe na base é renomeado, com uma entrada `RENAMED_MIGRATION_COMPATIBILITY`                                 | **Aviso** se o conteúdo for idêntico e a verificação de comutação for executada independentemente do novo carimbo de data/hora; ele falhará se a nova posição alterar o esquema final (desfazer a renomeação ou escolher outro novo carimbo de data/hora onde ele comuta) ou se o executor aplicar o arquivo renomeado novamente em um banco de dados atualizado.** Falha** se o conteúdo mudou. |
| Um arquivo que existe na base é renomeado mantendo seu timestamp (apenas a descrição muda)                                   | **Falha** , com ou sem entrada: o executor aplicaria novamente (com a entrada) ou pularia por versão (sem). Use outro carimbo de data/hora mais uma entrada de compatibilidade ou mantenha o nome.                                                                                                                                                                                               |
| Um arquivo que existe na base é excluído ou renomeado sem entrada                                                            | **Falha** , independentemente de o arquivo estar ou não em uma tag de lançamento. Para desfazer, restaure o arquivo com `git checkout <base> -- src/lib/db/migrations/<file>`; para reverter seu esquema, adicione uma nova migração com `DROP ... IF EXISTS`.                                                                                                                                   |
| Um arquivo que existe na base possui conteúdo diferente                                                                      | **Aviso** (uma anotação `::warning` em ações GitHub ) e a verificação de comutação é executada. Falhará se a edição alterar o esquema final, porque os bancos de dados atualizados não aplicam o arquivo editado novamente: coloque a alteração em uma nova migração. Uma edição inofensiva (um comentário, `IF NOT EXISTS`) apenas avisa.                                                       |
| Um arquivo com carimbo de data e hora é adicionado com um carimbo de data e hora não mais recente que o mais recente da base | Executa a verificação de comutação, descrita abaixo.                                                                                                                                                                                                                                                                                                                                             |
| Um arquivo `NNN_` de formato antigo é adicionado com um número abaixo do arquivo de formato antigo mais recente da base      | **Falha** , mesmo que `KNOWN_GAPS` seja editado na mesma solicitação pull: a série antiga está congelada, crie a migração com `npm run db:new-migration`. Arquivos de formato antigo acima do mais recente da base (uma solicitação pull de `release/v*` para `main` ) são aceitos.                                                                                                              |
| Um arquivo fora de ordem, editado ou renomeado contém instruções `INSERT`, `UPDATE`, `DELETE` ou `REPLACE`                   | **Aviso** : a verificação de comutação não compara os dados, portanto, revise se a ordem em que os bancos de dados atualizados e novos são aplicados altera o resultado.                                                                                                                                                                                                                         |

Uma execução da verificação de comutação cobre os arquivos fora de ordem, os editados e os renomeados juntos.

A verificação de comutação (`scripts/check/migration-commutation.ts`) cria dois bancos de dados temporários com o caminho de instalação real: um** atualizado** um (inicialize com as migrações base e, em seguida, inicialize novamente no mesmo arquivo com as migrações da solicitação pull) e um** fresco** one (uma inicialização com as migrações da solicitação pull). Ele compara os esquemas resultantes: tabelas e colunas (ignorando a ordem das colunas), restrições UNIQUE / PRIMARY KEY e FOREIGN KEY, o texto `CREATE TABLE` normalizado de cada tabela (que cobre restrições CHECK, agrupamentos, colunas geradas e opções de tabela), índices, gatilhos e visualizações. Os dados da linha não são comparados. Se corresponderem, o portão imprime que o arquivo está fora de ordem, mas comuta e passa. Se forem diferentes, o portão falha com a diferença e uma dica para o caso: para um arquivo fora de ordem, gere novamente seu nome com `npm run db:new-migration`, o que é seguro porque o arquivo ainda não foi mesclado; para um arquivo base editado, restaure o conteúdo base e coloque a alteração em uma nova migração; para um arquivo renomeado, desfaça a renomeação ou escolha outro novo carimbo de data/hora onde ele comuta, nunca o mesmo carimbo de data/hora com outro nome. Se a verificação em si não puder ser executada, o portão falhará em CI e avisará apenas localmente. Para um arquivo base editado, o banco de dados atualizado é construído com o conteúdo base desse arquivo e a segunda inicialização o ignora porque sua versão já está registrada. Para um arquivo renomeado, o banco de dados atualizado é criado com o arquivo com seu nome antigo e a segunda inicialização move sua linha `_omniroute_migrations` pela entrada de compatibilidade em vez de executá-lo novamente; o portão passa o novo nome com `--must-not-apply`, portanto a verificação falhará se a segunda inicialização o aplicar. Se uma migração de solicitação pull não for aplicada no caminho atualizado, ou seja, após cada migração de base (independentemente de ela também falhar ou não em uma nova instalação), o portão reportará `migration do PR não aplica` e solicitará que você corrija o SQL em relação ao esquema atual da base; se o arquivo depender de outra migração de pull request com um carimbo de data/hora posterior, gere novamente seu nome com `npm run db:new-migration`.

Para executar a mesma comparação localmente, passe a base explicitamente, por exemplo `npm run check:migration-numbering -- --base origin/<base-branch>` ou `npm run check:migration-numbering -- --base-latest-tag` para comparar com a versão mais recente.

### Convertendo uma migração `NNN` do Open PR

Uma solicitação pull aberta antes do switch ainda pode conter um arquivo sequencial como `242_add_widgets.sql`. Os números antigos acima de `241` são rejeitados, então converta-os antes de mesclar:

1. **Renomeie o arquivo com o gerador, mantendo a descrição.** Execute `npm run db:new-migration -- <same description>` para obter o novo nome, mova o SQL para ele e exclua o arquivo `NNN_` antigo. A descrição deve permanecer idêntica: a entrada de compatibilidade abaixo corresponde a ela.
2. **Adicione uma entrada de compatibilidade se um banco de dados persistente executasse o número antigo.** Se algum banco de dados mantido (homólogo, VPS, instalação do próprio contribuidor) executou uma compilação do PR com o arquivo `NNN_`, adicione `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` a `RENAMED_MIGRATION_COMPATIBILITY` em `src/lib/db/migrationRunner/constants.ts`. Isso é** necessário para `237` para `241`** : esses slots agora contêm os canônicos `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` e `241_seen_models.sql`, e sem a entrada tal banco de dados pula a migração canônica para sempre e executa a convertida novamente. Também funciona para um slot que permanece vazio, como `242`, quando o destino é um carimbo de data/hora. Em caso de dúvida, adicione a entrada. Onde você a adiciona na matriz não importa: quando o slot de destino de uma entrada ainda contém uma linha que outra entrada se afasta (por exemplo `237` mantendo uma linha PR enquanto uma linha `usage_history_calculated_cost` mais antiga espera para ser movida para `237`), o executor permite que essa entrada espere até que o slot esteja livre. Somente um conflito real, como um slot mantido por uma linha sem movimentação de entrada ou duas entradas que trocam de slot, interrompe a inicialização com `Cannot reconcile ...`.
3. **Mantenha o SQL idempotente** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), pois a migração convertida pode encontrar um banco de dados onde seu esquema já existe.
4. **Mova casos especiais com chave de versão.** Se o PR adicionou um caso para seu número antigo em `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ou em `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), altere a chave para o novo carimbo de data/hora.

`tests/unit/db/codex-fence-migration-rename.test.ts` é um exemplo prático de teste para uma migração renomeada.

### Backports para filiais antes da mudança

Nunca escolha ou faça backport de um arquivo `YYYYMMDDHHMMSS_` para uma ramificação anterior à troca (por exemplo, uma ramificação `release/v*` mais antiga). O executor classifica os nomes dos arquivos como texto, de modo que um arquivo com carimbo de data e hora seria executado entre `201_` e `202_` em um banco de dados novo, e o portão antigo não entende prefixos de 14 dígitos. Em tal ramificação, escreva a alteração como o próximo arquivo `NNN_` da ramificação, idempotente, para que não haja operação quando a versão com carimbo de data e hora chegar mais tarde.

### Como as migrações são executadas

Na inicialização, `migrationRunner.ts`:

1. Cria tabela `_omniroute_migrations` se não existir
2. Consultas para migrações já aplicadas
3. Aplica quaisquer novas migrações em ordem, cada uma em uma transação
4. Registra cada migração aplicada com carimbo de data/hora

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotência

As migrações devem ser** idempotente** — executá-los duas vezes deve ser autônomo:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Use as cláusulas `IF NOT EXISTS`, `IF EXISTS` e `OR IGNORE` / `OR REPLACE` liberalmente.

### Adicionando uma nova migração

1. **Crie o arquivo com o gerador** : `npm run db:new-migration -- <description>` (por exemplo `npm run db:new-migration -- add combo priority`). Ele grava `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` com a hora UTC atual e um cabeçalho de comentário, avança um segundo se esse carimbo de data e hora for obtido e nunca sobrescreve um arquivo. Não escolha um número manualmente.
2. **Use DDL seguro** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Preencha os dados com cuidado** : use `UPDATE ... WHERE ...` para lidar com linhas existentes
4. **Verifique a ordem e a nomenclatura** : `npm run test:migrations:fresh` (todas as migrações em um banco de dados vazio) e `npm run check:migration-numbering`. O gancho de pré-confirmação husky executa `check:migration-numbering` por conta própria quando o commit prepara um arquivo em `src/lib/db/migrations/`, portanto, um nome escolhido a dedo ou mal formado (por exemplo `242_x.sql`) falha no commit localmente com a mesma mensagem CI impressa. O gancho verifica nomes, duplicatas e apenas as séries `001`–`241` congeladas; a comparação com a base PR (migrações removidas, renomeadas ou fora de ordem) ainda é executada em CI
5. **Teste em uma cópia** : nunca execute migrações não testadas em produção
6. **Uma tabela criada a partir de código também precisa de migração** : se um módulo também cria a tabela preguiçosamente (`CREATE TABLE IF NOT EXISTS`, mantida como um caminho de autocorreção), uma migração deve criá-la com o mesmo DDL. Caso contrário, uma instalação limpa e uma instalação atualizada resultarão em esquemas diferentes, dependendo se o caminho do código foi executado. `tests/unit/db/lazy-table-migration-guard.test.ts` verifica `src/` e `open-sse/` e falha em um `CREATE` preguiçoso sem migração (#20557). Exemplo: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Exemplo:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Alterações incompatíveis com versões anteriores** (por exemplo, eliminar colunas) são complicados. OmniRoute NOT suporta downgrade — depois que uma migração é aplicada, a mudança de esquema é permanente. Planeje adequadamente.

---

## Criptografia em repouso

Campos confidenciais (chaves API, tokens OAuth, cadeias de conexão) são criptografados em repouso usando**AES-256-GCM** .

### Como funciona

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Onde é usado

- `provider_connections.api_key` — criptografado no nível do aplicativo
- `provider_connections.access_token`, `refresh_token`, `id_token` — criptografado no nível do aplicativo
- entradas `key_value` com `namespace = "secrets"` — criptografadas no nível do aplicativo
- `proxy_registry.password` — criptografado no nível do aplicativo
- `webhooks.secret` — criptografado no nível do aplicativo (a chave com a qual a assinatura do webhook é feita)

Senhas de proxy e segredos de webhook são criptografados quando salvos com `STORAGE_ENCRYPTION_KEY` set. As linhas salvas antes da chave ser definida não são reescritas na inicialização: elas permanecem em texto simples até serem editadas e salvas novamente, e continuam funcionando enquanto isso. Para criptografar uma linha antiga, abra o proxy ou webhook no painel e salve-o novamente.

### Chave de criptografia

A chave de criptografia é derivada de um** senha** (definido via `STORAGE_ENCRYPTION_KEY` env var) e um** sal** (armazenado no DB). Ambos são necessários para descriptografar dados.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Crítico** : Perder a chave de criptografia significa perder o acesso a todos os dados criptografados.** Faça backup da chave separadamente do banco de dados** .

### O que é NOT criptografado

Por motivos de desempenho, o seguinte é armazenado em texto simples:

- Nomes de exibição do provedor
- Definições de modelo (já públicas)
- Regras de roteamento
- Registros de uso (sem PII)

---

## Ressalvas sobre criptografia (v3.8.16+)

O OmniRoute usa **`migrateLegacyEncryptedString()`** para lidar com dois esquemas de criptografia de forma transparente:

- **Legado** (anterior à v3.5.0): "criptografia" baseada em XOR (não é criptografia real)
- **Atual**: AES-256-GCM com IV e tag de autenticação adequados

O auxiliar de migração detecta o formato legado e criptografa novamente com o novo esquema na primeira leitura. Isso significa que você pode atualizar um banco de dados antigo sem perder as credenciais.

---

## Cache de leitura

Para dados lidos com frequência (modelos, provedores, configurações), `readCache.ts` fornece um **cache em memória**:

```ts
// Armazenado em cache na inicialização, invalidado na gravação
const providers = await getCachedProviders(); // Rápido, em memória
const fresh = await listProviders(); // Lento, acessa o banco de dados
```

| Entidade armazenada em cache | Chave do cache | TTL              |
| ---------------------------- | -------------- | ---------------- |
| `models`                     | `models:v1`    | Até uma gravação |
| `provider_connections`       | `providers:v1` | Até uma gravação |
| `settings`                   | `settings:v1`  | Até uma gravação |
| `combos`                     | `combos:v1`    | Até uma gravação |

O cache é invalidado a cada gravação na tabela correspondente.

---

## Backup e recuperação

### Backup manual

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

O arquivo de backup inclui:

- Todas as tabelas DB (serializadas para JSON)
- Artefatos de registro de chamadas (base64-encoded, opcional)
- Configurações + segredos (criptografados)
- Configuração do plug-in

### Restaurar

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Aviso** : A restauração substitui todo o DB. Pare clientes e quaisquer outros processos que usem esse diretório de dados, incluindo instâncias em espera, antes de iniciar uma restauração ou importação de backup SQLite. Mantenha esses processos parados até que a operação seja concluída.

A restauração online (`POST /api/db-backups`) e a importação SQLite (`POST /api/db-backups/import`) retornam HTTP 409 se detectarem outra conexão usando o banco de dados SQLite nativo no modo WAL (log write-ahead). Esta é uma verificação de melhor esforço, não um bloqueio exclusivo na substituição do arquivo. Ele pode perder um processo que abriu o arquivo, mas não executou sua primeira instrução SQL, ou um que abre o arquivo após a verificação final. Não está disponível para arquivos não-WAL ou para o driver `sql.js`. Uma restauração ou importação bem-sucedida não é prova de que outros processos foram interrompidos.

### Backups automatizados

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

O agendamento é executado no lado do servidor por um trabalho em segundo plano que funciona a cada 30 segundos (padrão) e avalia a expressão cron em relação ao horário do servidor local.

| Variável                                    | Padrão  | Descrição                                                                                                                          |
| ------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Intervalo de tick em ms (min `5000`). Deve ser menor que 60 s para pousar de forma confiável dentro do minuto cron correspondente. |

### SQLite Hot Backup

Para backup sem tempo de inatividade de um DB ativo:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Isso usa o backup online do SQLite API — safe para ser executado enquanto OmniRoute está em execução.

---

## Ajuste de desempenho

### Modo WAL

WAL está habilitado por padrão. Para cargas de trabalho de alta gravação, considere:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute não define `journal_size_limit`. Um ponto de verificação move os quadros WAL para o arquivo principal, mas o arquivo WAL mantém seu maior tamanho alocado. O `OMNIROUTE_WAL_GUARD_MAX_MB` guard apenas avisa e executa `wal_checkpoint(RESTART)`, que ele ignora enquanto uma verificação de integridade, `VACUUM` ou read trabalhador mantém o arquivo aberto; não é um limite de tamanho de disco.

### Índices

Índices-chave de desempenho (criados automaticamente por migrações):

- pesquisas de modelo `idx_models_provider` — por provedor
- expansão de alvo combo `idx_combo_targets_combo_id` —
- análise de uso `idx_usage_history_api_key_timestamp` —
- rastreamento de cota `idx_quota_snapshots_api_key_window` —
- consultas de registro de chamadas `idx_call_logs_timestamp` —

Para adicionar um novo índice, crie uma migração:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### I/O mapeado em memória

Para bancos de dados muito grandes (> 10GB), o mapeamento de memória pode ser ajustado via SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Compactação

Instâncias OmniRoute de longa execução se beneficiam de `VACUUM` ocasionais:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Execute mensalmente durante janelas de baixo tráfego. (o modo WAL reduz a necessidade, mas não a elimina.)

O servidor também executa o próprio `VACUUM`, na programação da página Armazenamento ou a partir de seu botão (`src/lib/db/vacuumScheduler.ts`). Um `VACUUM` completo é executado em um processo filho, então as solicitações e `/healthz` continuam funcionando, mas SQLite mantém o bloqueio de gravação até terminar:** escreve falhar enquanto isso** , incluindo histórico de uso, registros de solicitação e configurações. Por causa disso:

- Credenciais atualizadas, limite de uso de token, gastos orçamentários e o tempo de espera ou último erro de uma conta são salvos quando o `VACUUM` termina. Até então, um limite não conta esse uso, e uma conta que recusou uma solicitação pode ser tentada novamente na próxima.
- Os limites USD por chave leem o histórico de uso. Suas gravações são repetidas por cerca de 30 segundos e depois descartadas, portanto, a maior parte do uso de um `VACUUM` mais longo nunca conta para elas.
- O último uso de uma conta ou chave API, o pino de afinidade da sessão e o modelo de combinação usado em uma sessão não são salvos, portanto, o round-robin pode escolher a mesma conta novamente.
- Após um `401` uma solicitação aguarda até 30 segundos pelo `VACUUM` antes de tentar a próxima conta.
- Uma solicitação que contém uma concessão de conexão exclusiva falha porque a concessão não pode ser verificada.
- As atualizações OAuth são retidas durante um `VACUUM`, porque alguns provedores aceitam cada token de atualização apenas uma vez e o novo não pode ser salvo. Uma conta cujo token de acesso expira não poderá ser usada até que o `VACUUM` termine.
- Um `VACUUM` é interrompido após 24 horas. SQLite então descarta a reconstrução parcial.
- Em um banco de dados de 128 MiB ou mais, o planejamento nunca inicia um `VACUUM` completo. Ele registra um aviso e deixa a solicitação pendente. Inicie-o na página Armazenamento em uma janela silenciosa ou execute-o offline com o servidor parado, sem perda de gravações. A página pede confirmação primeiro.
- Um banco de dados que já é `auto_vacuum = INCREMENTAL`, sem outro modo salvo, não precisa `VACUUM` completo; a programação recupera um lote limitado de páginas de qualquer tamanho.
- Salvar um modo `auto_vacuum` diferente não reconstrói o arquivo. A alteração é registrada e aplicada no próximo `VACUUM` completo; até então, a página Armazenamento mostra o modo que o arquivo ainda usa. Para converter um grande banco de dados offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Um novo tamanho de página é aplicado ao salvar apenas abaixo de 128 MiB.

Deixe espaço livre em disco com cerca de duas vezes o tamanho do banco de dados, para a cópia temporária do SQLite e o WAL.

---

## Verificação de saúde

`src/lib/db/healthCheck.ts` fornece** Diagnóstico de integridade em nível de banco de dados** :

Ambos os verbos requerem autenticação (`401` caso contrário). apenas diagnósticos `GET` ; `POST` executa a mesma verificação com `autoRepair` habilitado.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

A resposta é o `DbHealthCheckResult` produzido por `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Campo             | Significado                                                                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` quando `issues` está vazio. `driver` nunca influencia isso.                                                                                                                        |
| `issues[].type`   | Um de `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                                                                    |
| `repairedCount`   | Linhas reparadas durante esta execução; sempre `0` quando `autoRepair` é falso.                                                                                                           |
| `backupCreated`   | Se um backup foi feito antes do reparo.                                                                                                                                                   |
| `checkedAt`       | carimbo de data/hora ISO compartilhado pela execução e por qualquer nota de reparo que ela gravar.                                                                                        |
| `driver.name`     | Driver SQLite servindo o banco de dados verificado.                                                                                                                                       |
| `driver.degraded` | `true` quando as gravações não são apoiadas de forma durável pelo arquivo de banco de dados — o fallback `sql.js` WASM (persistência de arquivo inteiro) ou um banco de dados na memória. |

A mesma carga é retornada pela ferramenta `omniroute_db_health_check` MCP.

A verificação também é executada na inicialização e, por padrão, a cada 6 horas. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` altera o intervalo; `0` desativa a verificação periódica. Exceto na inicialização de um banco de dados abaixo de 128 MiB, ele é executado em um processo filho e é interrompido após 30 minutos. Os bancos de dados substitutos e na memória `sql.js` não possuem processos filhos: aí a verificação bloqueia o servidor e não tem limite de tempo. Um banco de dados `sql.js` de qualquer tamanho é verificado antes da primeira solicitação, a menos que `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` esteja ativado. O log mostra o início, o tamanho do banco de dados, a duração e qualquer problema encontrado. Uma restauração de backup é recusada enquanto uma verificação ou `VACUUM` está em execução.

Execute `PRAGMA integrity_check` para detectar corrupção:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Se retornar algo diferente de `ok`,** pare de usar o banco de dados imediatamente** e restaure do backup.

---

## Recuperação de desastres

### Cenário 1: arquivo WAL perdido

O arquivo `-wal` está faltando, mas `-shm` e DB principal estão intactos:

```bash
# Recovers automatically on next open
omniroute
```

Se SQLite não conseguir se recuperar automaticamente:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Cenário 2: arquivo DB principal corrompido

Quando OmniRoute não consegue ler `storage.sqlite`, ele renomeia o arquivo para `storage.sqlite.probe-failed-<timestamp>`, para de abrir o banco de dados e nomeia esse arquivo no erro. Nada é excluído e nenhum banco de dados vazio ocupa seu lugar.

Se você tiver um backup feito com `omniroute backup create` ou `omniroute backup auto enable`, pare OmniRoute e restaure-o:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Caso contrário, utilize uma das cópias automáticas que o servidor mantém em `db_backups/`. O erro nomeia o mais novo que abre e contém dados. Com OmniRoute parado:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Guarde o arquivo `storage.sqlite.probe-failed-*` até verificar seus dados. Para começar com um banco de dados vazio, mova esse arquivo para outra pasta e inicie OmniRoute.

`omniroute sync pull [outPath]` baixa apenas um arquivo `.tar.gz` completo de um servidor em execução (`GET /api/db-backups/exportAll`, é necessária credencial de operador); não restaura nada.

### Cenário 3: Chave de criptografia perdida

**Nenhuma recuperação possível** sem a chave. Os campos criptografados são ilegíveis. Adicione novamente todos os provedores manualmente com novas credenciais.

> **Mitigação** : sempre faça backup da chave de criptografia separadamente, de preferência em um gerenciador de senhas ou KMS.

### Cenário 4: Disco Cheio

SQLite retornará erros `SQLITE_FULL`. Espaço livre em disco, então:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Operações Comuns

### Inspecione uma mesa

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Contar linhas em todas as tabelas

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Redefinir (limpar) todos os dados

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Por um** seletivo** redefinir (manter provedores, limpar uso):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Exportar tabela única

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Solução de Problemas

### "O banco de dados está bloqueado"

Outro processo está mantendo um bloqueio de gravação. Você pode:

- Aguardar a conclusão do outro processo (verifique com `lsof | grep storage.sqlite`)
- Encerrar o outro processo
- Se o problema persistir, reiniciar o OmniRoute

### "Falha na restrição de chave estrangeira"

Um módulo de domínio está violando a integridade referencial. Verifique:

- Linhas órfãs em tabelas dependentes
- Exclusões em cascata que não foram propagadas
- Migração recente que alterou uma chave estrangeira

Execute `PRAGMA foreign_key_check;` para encontrar violações.

### "Memória insuficiente"

A E/S mapeada em memória do SQLite está excedendo o limite do sistema operacional. Reduza-a por meio de um pragma do SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB em vez de 256MB
```

Ou desative-a:

```sql
PRAGMA mmap_size = 0;
```

### "A migração falhou no meio do processo"

A migração foi executada em uma transação, portanto deveria ter sido revertida. Caso isso não tenha ocorrido:

1. **Interrompa o OmniRoute** (para evitar novas tentativas)
2. **Verifique o estado do banco de dados** com `sqlite3`
3. **Corrija manualmente** a migração parcial
4. **Execute novamente** o OmniRoute (a migração será repetida)

Para evitar esse problema, sempre teste primeiro as migrações em uma cópia.

---

## Veja também

- tabelas de uso [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) —
- monitoramento de integridade [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) —
- fluxo de liberação [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) —
- Fonte: `src/lib/db/`

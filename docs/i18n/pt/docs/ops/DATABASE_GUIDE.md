# Database Schema & Operations Guide (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute usa**SQLite com registo no diário WAL** como a sua loja principal, com**AES-256-GCM** encriptação em repouso para campos confidenciais. Este guia abrange o esquema, as migrações, backup/recovery e os runbooks operacionais.

**Fontes:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tabelas base)
- migrações versionadas `src/lib/db/migrationRunner.ts` —
- ficheiros SQL versionados `src/lib/db/migrations/` —
- ajudantes de encriptação `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — backup export/import
- diagnóstico de saúde `src/lib/db/healthCheck.ts` —

---

## Porquê SQLite?

O OmniRoute escolheu SQLite em vez de PostgreSQL/MySQL por vários motivos:

| Fator                  | SQLite                                  | PostgreSQL                                           |
| ---------------------- | --------------------------------------- | ---------------------------------------------------- |
| **Implementação**      | Incorporado — sem servidor separado     | Requer a configuração de um servidor                 |
| **Encriptação**        | Camada da aplicação (AES-256-GCM)       | TDE incorporada                                      |
| **Desempenho**         | Mais rápido para cargas pequenas/médias | Melhor para um grande volume de escritas simultâneas |
| **Concorrência**       | O modo WAL permite leituras simultâneas | MVCC completo                                        |
| **Cópia de segurança** | Cópia de um único ficheiro              | `pg_dump` ou instantâneo do sistema de ficheiros     |
| **Caso de utilização** | Instalação por utilizador, incorporado  | SaaS multi-inquilino                                 |

Para implementações com **um único utilizador e uma única instância** (o principal caso de utilização do OmniRoute), o SQLite é mais simples e mais rápido.

### Journaling WAL

O `core.ts` abre a base de dados no **modo WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

O WAL permite **leituras simultâneas** durante as escritas — importante para o painel, que efetua consultas enquanto os pedidos estão a ser registados.

O tamanho predefinido da cache é de **65 536 KiB (64 MiB)**. O SQLite interpreta um
`cache_size` negativo como um limite superior aproximado em KiB e aloca páginas conforme necessário.
**Definições > Sistema e Armazenamento > Tamanho da Cache** aceita valores inteiros entre **1 e
1 000 000 KiB**; guardar a definição aplica-a à ligação ativa à base de dados,
e o OmniRoute restaura o valor persistido no arranque.

---

## Localização da Base de Dados

O ficheiro SQLite é armazenado em:

| SO      | Caminho                                                         |
| ------- | --------------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                                   |
| macOS   | `~/.omniroute/storage.sqlite`                                   |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                       |
| Docker  | `/app/data/storage.sqlite` (configurável através de `DATA_DIR`) |

Ficheiros associados:

- `storage.sqlite-wal` — registo write-ahead
- `storage.sqlite-shm` — ficheiro de memória partilhada
- `call_logs/` — artefactos dos conteúdos dos pedidos (se ativado)

**Substituir a localização:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Arquitetura do Módulo de Domínio

O código da base de dados do OmniRoute reside nos módulos TypeScript de nível superior no `src/lib/db/`. Cada módulo de domínio:

- Possui uma ou mais tabelas específicas
- Exporta funções CRUD digitadas
- Nunca toca nas tabelas de outro módulo
- Usa `getDbInstance()` do `core.ts` para aceder ao DB

### Módulos DB de nível superior

Abaixo está uma amostra dos módulos principais; consulte o diretório `src/lib/db/` para a lista completa:

| Módulo                  | Tabelas                                                        | Responsabilidade                                                                        |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | Registo e credenciais do fornecedor de chaves OAuth/API                                 |
| `models.ts`             | `key_value` (dados do modelo)                                  | Definições do modelo, capacidades, preços                                               |
| `combos.ts`             | `combos`                                                       | Configurações e pedidos de encaminhamento combinado                                     |
| `apiKeys.ts`            | `api_keys`                                                     | Ciclo de vida da chave API, miras, seguimento de cotas                                  |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Configuração do sistema e armazenamento KV partilhado                                   |
| `backup.ts`             | —                                                              | Operações de backup export/import                                                       |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Configurações de proxy e regras de encaminhamento                                       |
| `prompts.ts`            | `prompt_templates`                                             | Modelos de prompt reutilizáveis, controlo de versão                                     |
| `webhooks.ts`           | `webhooks`                                                     | Assinaturas e registos de webhook orientados a eventos                                  |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Registo de auditoria por pedido (opcional, alto volume)                                 |
| `domainState.ts`        | `domain_*`                                                     | Orçamentos de domínio, disjuntores, bloqueios, cadeias de fallback, histórico de custos |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Chaves API na lista de permissões para MCP/A2A                                          |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Uso histórico da quota                                                                  |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapear modelos para padrões de combinação                                               |
| `cliToolState.ts`       | `cli_tool_state`                                               | Estado persistente específico da CLI                                                    |
| `encryption.ts`         | —                                                              | Auxiliares para campos encrypting/decrypting                                            |
| `readCache.ts`          | —                                                              | Cache na memória para operações com muita leitura                                       |
| `secrets.ts`            | `key_value` (entradas encriptadas)                             | Armazenamento secreto encriptado                                                        |
| `stateReset.ts`         | —                                                              | estado Wipe/reset DB para teste                                                         |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Contexto de sessão para transferência de agente                                         |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Rastreamento de uso                                                                     |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Configuração de compressão                                                              |

### Limites do módulo

Uma regra arquitetónica central:** módulos não acedem às tabelas uns dos outros diretamente** . Para trabalhar com dados de outro módulo, importe a função desse módulo.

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

`core.ts` define as tabelas base em `SCHEMA_SQL` e cria-as quando abre a base de dados, antes da execução das migrações. A migração `001_initial_schema.sql` é, portanto, registada como já aplicada.

### Tabelas principais

| Mesa                       | Finalidade                                        | Colunas-chave                                                           |
| -------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Credenciais do prestador (encriptadas)            | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informações de encaminhamento do nó do fornecedor | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Loja geral KV                                     | `namespace`, `key`, `value`                                             |
| `combos`                   | Definições de combinação de encaminhamento        | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | chaves API para o gateway                         | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadados de base de dados                        | `key`, `value`                                                          |
| `usage_history`            | Solicitar registos de uso                         | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Solicitar cargas e respostas                      | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Registos de solicitação de proxy                  | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Cadeias de modelo para fornecedor                 | `model`, `chain`                                                        |
| `domain_budgets`           | Orçamentos de despesas por domínio                | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Histórico de redefinição de orçamento             | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Acompanhamento de custos por domínio              | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Estado limite de taxa de domínio                  | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Estado do disjuntor por domínio                   | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache de resposta LLM                             | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Instantâneos históricos de cotas                  | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | modelos de chaves API                             | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tabelas Adicionais (adicionadas por migrações posteriores)

As migrações subsequentes adicionam tabelas como:

- `cli_tool_state` (migração 011) estado da ferramenta — CLI
- tabelas `mcp_*` auditoria do servidor — MCP
- tabelas `a2a_*` estado da tarefa — A2A
- tabelas `usage_*` rastreio de utilização —
- sistema plugin `plugin_*` tabelas —
- histórico de execução da habilidade `skill_executions` —
- tabelas `memory_*` sistema de memória —
- tabelas `compression_*` sistema de compressão —
- tabelas `webhook_*` log de entrega do webhook —
- tabelas `acp_*` protocolo cliente agente —
- tabelas `oneproxy_*` mercado — 1proxy
- Ligações de âmbito de proxy `proxy_assignments` —
- metadados de artefactos de registo de chamadas `detailed_call_artifacts` —
- auditoria de alerta de quota `quota_alert_history` —
- `command_code_auth_sessions` — Código de comando sessões OAuth

A lista completa de tabelas está em `src/lib/db/migrations/`.

---

## Migrações

OmniRoute usa** migrações versionadas e idempotentes** em `src/lib/db/migrations/`. Cada migração é um único ficheiro SQL. Coexistem dois formatos de nomenclatura; a versão registada em `_omniroute_migrations` é o prefixo numérico.

### Nomenclatura de migração

| Formatar                                           | Exemplo                              | Usado para                                                                                                                                                                                    |
| -------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (exatamente 3 dígitos)       | `241_seen_models.sql`                | A antiga série `001`–`241`. Congelado quando o formato de carimbo de data/hora foi lançado (`240` e `241` foram fundidos pouco antes dele): nenhum novo ficheiro recebe um número sequencial. |
| `YYYYMMDDHHMMSS_description.sql` (14 dígitos, UTC) | `20261113120000_add_usage_index.sql` | Todas as migrações criadas a partir de 13/11/2026.                                                                                                                                            |

Porquê a mudança: com números sequenciais, PRs paralelo escolheu o mesmo número seguinte e todos, exceto um, tiveram de renumerar antes da fusão. Um carimbo de data/hora UTC fornece a cada PR a sua própria versão.

Regras para o formato do timestamp (aplicado por `npm run check:migration-numbering`, partilhado com o gerador em `scripts/check/lib/migrationNaming.mjs`):

- O carimbo de data/hora é uma data e hora UTC reais, não anterior a `20261113000000` e não mais de 10 minutos no futuro.
- A descrição é `snake_case` minúscula começando por uma letra (`a-z`, `0-9`, `_` único entre palavras), no máximo 80 caracteres.
- Dois ficheiros com o mesmo carimbo de data/hora são duplicados.
- A regra do não intervalo aplica-se apenas às séries antigas: todos os números de `001` a `241` devem existir, excepto os intervalos conhecidos `026`, `055` e `121`. A eliminação do `241` (ou de qualquer ficheiro antigo) falha no portão. `001` e `241` nunca podem ser adicionados à lista de permissões `KNOWN_GAPS`. Os ficheiros com carimbo de data/hora nunca criam uma lacuna.
- Cada entrada em `src/lib/db/migrations/` deve ser um ficheiro regular com um nome `.sql` válido em minúsculas. Um diretório, um link simbólico, um ficheiro `.SQL` ou `.sql.bak`, um ficheiro oculto ou um nome com espaço falha no portão, porque o executor o ignoraria silenciosamente ou travaria no arranque.

**Aplicar pedido.** O executor ordena pelo valor numérico do prefixo, e não por texto: primeiro os ficheiros `001`–`241` antigos, depois os ficheiros com carimbo de data e hora na ordem do carimbo de data e hora e, em seguida, quaisquer diretórios com namespace registados com `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versões como `ee-001`). Uma migração pendente é qualquer ficheiro cuja versão não esteja em `_omniroute_migrations`, pelo que uma migração de uma ramificação mais antiga que se funde após uma mais recente ainda se aplica às bases de dados existentes.

**O carimbo de data/hora é a ordem de criação, não a ordem de fusão.** Se a sua migração depender de uma tabela ou coluna criada por uma migração com um** mais recente** timestamp (por exemplo, um de outro PR que foi fundido primeiro), uma nova base de dados executaria a sua primeira e falharia. Enquanto o seu PR ainda estiver aberto, gere novamente o nome do ficheiro com `npm run db:new-migration` para obter um carimbo de data/hora mais recente ou torne-o independente. `npm run test:migrations:fresh` aplica todas as migrações a uma base de dados vazia e captura isso.

### Uma migração combinada nunca é eliminada ou renomeada

Uma vez que um ficheiro de migração está numa ramificação de lançamento ou `main`, já foi executado em bases de dados homólogas e de programador, em instalações VPS e na sincronização empresarial. A partir daí:

- **Nunca o apague.** As novas instalações perderiam o seu esquema enquanto as bases de dados atualizadas o manteriam.
- **Nunca o renomeie.** A versão em `_omniroute_migrations` deixaria de corresponder a um ficheiro, pelo que cada base de dados que já o aplicasse o executaria novamente. SQL não idempotente duplica os dados ou pára a inicialização.
- **Precisa de um esquema diferente?** Crie uma nova migração com `npm run db:new-migration`.

A renomeação só é segura para um ficheiro que ainda não foi fundido, que é o caso a que as dicas do portão se referem. Uma etiqueta de lançamento não muda nada aqui: cada push para uma ramificação `release/v*` publica a imagem Docker `:next` e é executado em homologação, instalações VPS e sincronização empresarial, pelo que uma migração combinada foi executada em bases de dados reais antes de existir qualquer etiqueta `vX.Y.Z`. O portão falha a cada remoção de um ficheiro base, marcado ou não.

- **Revertendo uma migração fundida.** Um `git revert` que apaga o ficheiro falha no portão. Mantenha o ficheiro e desfaça o seu esquema numa nova migração: `npm run db:new-migration -- <description>`, com `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` e assim por diante. Os bancos de dados atualizados e novos terminam com o mesmo esquema.
- **A renomeação aceite: uma entrada de compatibilidade e conteúdo idêntico.** Se um ficheiro fundido necessitar de ser movido (por exemplo, dois ficheiros fundidos partilham um carimbo de data/hora e o executor pára com uma colisão de versão), renomeie o último sem tocar no seu SQL e adicione `{ fromVersion, fromName, toVersion, toName }` a `RENAMED_MIGRATION_COMPATIBILITY` em `src/lib/db/migrationRunner/constants.ts`. As bases de dados que aplicaram a versão antiga têm a sua linha `_omniroute_migrations` movida em vez de executar o ficheiro novamente. O portão avisa-o sobre tal renomeação e executa sempre a verificação de comutação nele, qualquer que seja o novo carimbo de data/hora: as novas instalações aplicam o ficheiro na sua nova posição, as bases de dados atualizadas não, por isso escolha um novo carimbo de data/hora próximo do antigo. O portão falha a renomeação se o conteúdo for alterado (ainda ocorre uma alteração de esquema numa nova migração) ou se o ficheiro de destino da entrada não estiver no disco.
- **Nunca renomeie dentro do mesmo carimbo de data/hora.** Uma renomeação que mantém o carimbo de data e hora e altera apenas a descrição falha no portão, com ou sem entrada. Com uma entrada cujo `toVersion` é igual a `fromVersion`, o executor elimina a linha `_omniroute_migrations` antiga e aplica o ficheiro novamente a todas as bases de dados que já o tenham executado. Sem uma entrada, o executor apenas rastreia a versão: ignora o ficheiro nestas bases de dados (o novo conteúdo nunca é executado aí) e regista um erro de renumeração a cada inicialização. Utilize outro carimbo de data/hora mais uma entrada de compatibilidade ou mantenha o nome.
- **O portão verifica se o ficheiro renomeado não é executado novamente.** Para cada renomeação coberta, a porta passa o novo nome do ficheiro para a verificação de comutação com `--must-not-apply`. A verificação inicializa a base de dados atualizada com o executor real, e se o executor aplicar esse ficheiro novamente (por exemplo, porque a entrada tem uma versão ou nome errado, ou porque o analisador de texto do portão lê `constants.ts` ao contrário de TypeScript), o portão falha com `migration renomeada rodaria de novo` e solicita que verifique as versões e nomes antigos e novos da entrada.

### O que o portão verifica na base

Nas execuções de pull request e de merge na fila, `npm run check:migration-numbering` compara `src/lib/db/migrations/` no disco com o mesmo diretório na branch base. A base é, por esta ordem: `--base-latest-tag`, `--base <ref>`, a variável `MIGRATION_BASE_REF` ou, quando `GITHUB_EVENT_NAME` é `pull_request`, `pull_request_target` ou `merge_group`, o primeiro pai do commit de fusão, o `merge_group.base_sha` da carga útil do evento ou `git merge-base HEAD origin/$GITHUB_BASE_REF`. Numa solicitação pull ou fila de fusão executada sem base resolvível, o portão falha. Fora do CI sem `--base` imprime `comparação com a base: pulada (sem --base)` e ignora estas regras.

`--base-latest-tag` compara com a tag de lançamento mais recente (`vX.Y.Z` na ordem semver; tags com sufixo como nightlies não contam) que está na história do `HEAD`, com as mesmas regras do `--base`. O Release-Green (`scripts/quality/validate-release-green.mjs`) executa o portão desta forma, porque as execuções push e agendadas não têm uma base de pedido pull e pode ocorrer uma fusão sem uma nova execução CI. Sem qualquer tag de libertação no histórico, o portão falha; execute `git fetch --tags` (em CI, `actions/checkout` com `fetch-depth: 0` traz as tags).

| Alteração na pull request                                                                                                        | Resultado                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Um ficheiro que existe na base é renomeado, com uma entrada `RENAMED_MIGRATION_COMPATIBILITY`                                    | **Aviso** se o conteúdo for idêntico e a verificação de comutação for executada independentemente do novo carimbo de data/hora; falhará se a nova posição alterar o esquema final (desfazer a renomeação ou escolher outro novo carimbo de data/hora onde comuta) ou se o executor aplicar o ficheiro renomeado novamente numa base de dados atualizada.** Falha** se o conteúdo mudou. |
| Um ficheiro que existe na base é renomeado mantendo o seu timestamp (apenas a descrição é alterada)                              | **Falha** , com ou sem entrada: o executor aplicaria novamente (com a entrada) ou saltaria por versão (sem). Utilize outro carimbo de data/hora mais uma entrada de compatibilidade ou mantenha o nome.                                                                                                                                                                                 |
| Um ficheiro que existe na base é eliminado ou renomeado sem entrada                                                              | **Falha** , independentemente de o ficheiro estar ou não numa etiqueta de lançamento. Para desfazer, restaure o ficheiro com `git checkout <base> -- src/lib/db/migrations/<file>`; para reverter o seu esquema, adicione uma nova migração com `DROP ... IF EXISTS`.                                                                                                                   |
| Um ficheiro que existe na base tem conteúdo diferente                                                                            | **Aviso** (uma anotação `::warning` em ações GitHub ) e a verificação de comutação é executada. Falhará se a edição alterar o esquema final, porque as bases de dados atualizadas não aplicam o ficheiro editado novamente: coloque a alteração numa nova migração. Uma edição inofensiva (um comentário, `IF NOT EXISTS`) apenas avisa.                                                |
| Um ficheiro com carimbo de data e hora é adicionado com um carimbo de data e hora não mais recente do que o mais recente da base | Executa a verificação de comutação, descrita abaixo.                                                                                                                                                                                                                                                                                                                                    |
| Um ficheiro `NNN_` de formato antigo é adicionado com um número abaixo do ficheiro de formato antigo mais recente da base        | **Falha** , mesmo que `KNOWN_GAPS` seja editado no mesmo pull request: a série antiga está congelada, crie a migração com `npm run db:new-migration`. Os ficheiros de formato antigo acima do mais recente da base (um pull request de `release/v*` para `main` ) são aceites.                                                                                                          |
| Um ficheiro fora de ordem, editado ou renomeado contém instruções `INSERT`, `UPDATE`, `DELETE` ou `REPLACE`                      | **Aviso** : a verificação de comutação não compara os dados, por isso reveja se a ordem pela qual as bases de dados atualizadas e novas são aplicadas altera o resultado.                                                                                                                                                                                                               |

Uma execução da verificação de comutação cobre os ficheiros fora de ordem, os editados e os renomeados em conjunto.

A verificação de comutação (`scripts/check/migration-commutation.ts`) cria duas bases de dados temporárias com o caminho de instalação real: uma** atualizado** um (inicializar com as migrações base e, em seguida, arrancar novamente para o mesmo ficheiro com as migrações do pull request) e um** fresco** one (uma inicialização com as migrações do pull request). Compara os esquemas resultantes: tabelas e colunas (ignorando a ordem das colunas), restrições UNIQUE / PRIMARY KEY e FOREIGN KEY, o texto `CREATE TABLE` normalizado de cada tabela (que cobre restrições CHECK, agrupamentos, colunas geradas e opções de tabela), índices, triggers e visualizações. Os dados da linha não são comparados. Se corresponderem, o portão imprime que o ficheiro está fora de ordem, mas comuta e passa. Se forem diferentes, o portão falha com a diferença e uma dica para o caso: para um ficheiro fora de ordem, gere novamente o seu nome com `npm run db:new-migration`, o que é seguro porque o ficheiro ainda não foi fundido; para um ficheiro base editado, restaure o conteúdo base e coloque a alteração numa nova migração; para um ficheiro renomeado, desfaça a renomeação ou escolha outro novo carimbo de data/hora onde comuta, nunca o mesmo carimbo de data/hora com outro nome. Se a verificação em si não puder ser executada, o portão falhará em CI e avisará apenas localmente. Para um ficheiro base editado, a base de dados atualizada é construída com o conteúdo base desse ficheiro e a segunda inicialização ignora-a porque a sua versão já está registada. Para um ficheiro renomeado, a base de dados atualizada é criada com o ficheiro com o seu nome antigo e a segunda inicialização move a sua linha `_omniroute_migrations` pela entrada de compatibilidade em vez de a executar novamente; o portão passa o novo nome com `--must-not-apply`, pelo que a verificação falhará se a segunda inicialização o aplicar. Se uma migração de pull request não for aplicada no caminho atualizado, ou seja, após cada migração de base (independentemente de também falhar ou não numa nova instalação), o portão reportará `migration do PR não aplica` e solicitará que corrija o SQL em relação ao esquema atual da base; se o ficheiro depender de outra migração de pull request com um timestamp posterior, gere novamente o seu nome com `npm run db:new-migration`.

Para executar a mesma comparação localmente, passe a base explicitamente, por exemplo `npm run check:migration-numbering -- --base origin/<base-branch>` ou `npm run check:migration-numbering -- --base-latest-tag` para comparar com a versão mais recente.

### Conversão de uma migração `NNN` do Open PR

Um pull request aberto antes do switch pode ainda conter um ficheiro sequencial como `242_add_widgets.sql`. Os números antigos acima de `241` são rejeitados, por isso converta-os antes de fundir:

1. **Renomeie o ficheiro com o gerador, mantendo a descrição.** Execute `npm run db:new-migration -- <same description>` para obter o novo nome, mova o SQL para o mesmo e apague o ficheiro `NNN_` antigo. A descrição deve permanecer idêntica: a entrada de compatibilidade abaixo corresponde a esta.
2. **Adicione uma entrada de compatibilidade se uma base de dados persistente executasse o número antigo.** Se alguma base de dados mantida (homólogo, VPS, instalação do próprio contribuidor) tiver executado uma compilação do PR com o ficheiro `NNN_`, adicione `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` a `RENAMED_MIGRATION_COMPATIBILITY` em `src/lib/db/migrationRunner/constants.ts`. Isso é** necessário para `237` para `241`** : estes slots contêm agora os canónicos `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` e `241_seen_models.sql`, e sem a entrada tal base de dados salta a migração canónica para sempre e executa novamente a convertida. Também funciona para um slot que permanece vazio, como `242`, quando o destino é um carimbo de data/hora. Em caso de dúvida, adicione a entrada. Onde a adiciona na matriz não importa: quando o slot de destino de uma entrada ainda contém uma linha da qual outra entrada se afasta (por exemplo `237` mantendo uma linha PR enquanto uma linha `usage_history_calculated_cost` mais antiga espera para ser movida para `237`), o executor permite que essa entrada aguarde até que o slot esteja livre. Apenas um conflito real, como um slot mantido por uma linha sem movimentação de entrada ou duas entradas que trocam de slot, interrompe a inicialização com `Cannot reconcile ...`.
3. **Mantenha o SQL idempotente** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), pois a migração convertida pode encontrar uma base de dados onde o seu esquema já existe.
4. **Mover casos especiais com chave de versão.** Se o PR tiver adicionado um caso para o seu número antigo em `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ou em `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), altere a chave para o novo carimbo de data/hora.

`tests/unit/db/codex-fence-migration-rename.test.ts` é um exemplo prático de teste para uma migração renomeada.

### Backports para filiais antes da mudança

Nunca escolha ou faça backport de um ficheiro `YYYYMMDDHHMMSS_` para uma ramificação anterior à troca (por exemplo, uma ramificação `release/v*` mais antiga). O executor classifica os nomes dos ficheiros como texto, de modo que um ficheiro com carimbo de data e hora seria executado entre `201_` e `202_` numa base de dados nova, e o portão antigo não compreende prefixos de 14 dígitos. Numa tal ramificação, escreva a alteração como o próximo ficheiro `NNN_` da ramificação, idempotente, para que não haja operação quando a versão com carimbo de data e hora chegar mais tarde.

### Como as migrações são executadas

No arranque, `migrationRunner.ts`:

1. Cria tabela `_omniroute_migrations` se não existir
2. Consultas para migrações já aplicadas
3. Aplica quaisquer novas migrações por ordem, cada uma numa transação
4. Regista cada migração aplicada com um carimbo de data/hora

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

As migrações devem ser** idempotente** — executá-los duas vezes deve ser autónomo:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Utilize as cláusulas `IF NOT EXISTS`, `IF EXISTS` e `OR IGNORE` / `OR REPLACE` liberalmente.

### Adicionando uma nova migração

1. **Crie o ficheiro com o gerador** : `npm run db:new-migration -- <description>` (por exemplo `npm run db:new-migration -- add combo priority`). Escreve `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` com a hora UTC atual e um cabeçalho de comentário, avança um segundo se esse carimbo de data e hora for obtido e nunca sobrescreve um ficheiro. Não escolha um número manualmente.
2. **Use DDL seguro** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Preencha os dados com cuidado** : utilizar `UPDATE ... WHERE ...` para lidar com linhas existentes
4. **Verifique a ordem e a nomenclatura** : `npm run test:migrations:fresh` (todas as migrações numa base de dados vazia) e `npm run check:migration-numbering`. O gancho de pré-confirmação husky executa `check:migration-numbering` por si só quando o commit prepara um ficheiro em `src/lib/db/migrations/`, pelo que um nome escolhido a dedo ou mal formado (por exemplo `242_x.sql`) falha o commit localmente com a mesma mensagem CI impressa. O gancho verifica nomes, duplicados e apenas as séries `001`–`241` congeladas; a comparação com a base PR (migrações removidas, renomeadas ou fora de ordem) ainda é executada em CI
5. **Teste numa cópia** : nunca execute migrações não testadas em produção
6. **Uma tabela criada a partir de código também necessita de migração** : se um módulo também cria a tabela de forma preguiçosa (`CREATE TABLE IF NOT EXISTS`, mantida como um caminho de auto-correcção), uma migração deve criá-la com o mesmo DDL. Caso contrário, uma instalação limpa e uma instalação atualizada resultarão em esquemas diferentes, dependendo se o caminho do código foi executado. `tests/unit/db/lazy-table-migration-guard.test.ts` verifica `src/` e `open-sse/` e falha um `CREATE` preguiçoso sem migração (#20557). Exemplo: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Exemplo:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Alterações incompatíveis com versões anteriores** ex., eliminar colunas) são complicados. OmniRoute NOT suporta o downgrade — depois de uma migração ser aplicada, a mudança de esquema é permanente. Planeie adequadamente.

---

## Encriptação em repouso

Os campos confidenciais (chaves API, tokens OAuth, cadeias de ligação) são encriptados em repouso utilizando**AES-256-GCM** .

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

### Onde é utilizado

- `provider_connections.api_key` — encriptado ao nível do aplicativo
- `provider_connections.access_token`, `refresh_token`, `id_token` — encriptado ao nível da aplicação
- entradas `key_value` com `namespace = "secrets"` — encriptadas ao nível da aplicação
- `proxy_registry.password` — encriptado ao nível do aplicativo
- `webhooks.secret` — encriptado ao nível da aplicação (a chave com a qual a assinatura do webhook é feita)

As palavras-passe de proxy e os segredos de webhook são encriptados quando guardados com `STORAGE_ENCRYPTION_KEY` set. As linhas guardadas antes da chave ser definida não são reescritas no arranque: permanecem em texto não encriptado até serem editadas e guardadas novamente, e continuam a funcionar entretanto. Para encriptar uma linha antiga, abra o proxy ou webhook no painel e guarde-o novamente.

### Chave de encriptação

A chave de encriptação é derivada de um** senha** (definido através de `STORAGE_ENCRYPTION_KEY` env var) e um** sal** (armazenado no DB). Ambos são necessários para desencriptar dados.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Crítico** : Perder a chave de encriptação significa perder o acesso a todos os dados encriptados.** Faça o backup da chave separadamente da base de dados** .

### O que é NOT encriptado

Por motivos de desempenho, o seguinte é armazenado em texto não encriptado:

- Nomes de visualização do provedor
- Definições do modelo (já públicas)
- Regras de encaminhamento
- Registos de utilização (sem PII)

---

## Ressalvas sobre encriptação (v3.8.16+)

O OmniRoute utiliza **`migrateLegacyEncryptedString()`** para processar de forma transparente dois métodos de encriptação:

- **Legado** (anterior à v3.5.0): «encriptação» baseada em XOR (não é criptografia real)
- **Atual**: AES-256-GCM com IV e etiqueta de autenticação adequados

O auxiliar de migração deteta o formato legado e volta a encriptá-lo com o novo método aquando da primeira leitura. Isto significa que pode atualizar uma base de dados antiga sem perder credenciais.

---

## Cache de leitura

Para dados lidos frequentemente (modelos, fornecedores, definições), `readCache.ts` disponibiliza uma **cache em memória**:

```ts
// Colocado em cache no arranque, invalidado na escrita
const providers = await getCachedProviders(); // Rápido, em memória
const fresh = await listProviders(); // Lento, acede à BD
```

| Entidade em cache      | Chave de cache | TTL               |
| ---------------------- | -------------- | ----------------- |
| `models`               | `models:v1`    | Até haver escrita |
| `provider_connections` | `providers:v1` | Até haver escrita |
| `settings`             | `settings:v1`  | Até haver escrita |
| `combos`               | `combos:v1`    | Até haver escrita |

A cache é invalidada em cada escrita na tabela correspondente.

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

O ficheiro de cópia de segurança inclui:

- Todas as tabelas DB (serializadas para JSON)
- Artefactos de registo de chamadas (base64-encoded, opcional)
- Configurações + segredos (encriptado)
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

> **Aviso** : A restauração substitui todo o DB. Pare os clientes e quaisquer outros processos que utilizem este diretório de dados, incluindo instâncias em espera, antes de iniciar uma restauração ou importação de cópia de segurança SQLite. Mantenha estes processos parados até que a operação esteja concluída.

A restauração online (`POST /api/db-backups`) e a importação SQLite (`POST /api/db-backups/import`) devolvem HTTP 409 se detetarem outra ligação utilizando a base de dados SQLite nativa no modo WAL (log write-ahead). Esta é uma verificação de melhor esforço, não um bloqueio exclusivo na substituição do ficheiro. Pode perder um processo que abriu o ficheiro, mas não executou a sua primeira instrução SQL, ou um que abre o ficheiro após a verificação final. Não está disponível para ficheiros não WAL ou para o controlador `sql.js`. Uma restauração ou importação bem-sucedida não é prova de que outros processos foram interrompidos.

### Backups automatizados

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

O agendamento é executado no lado do servidor por um trabalho de fundo que funciona a cada 30 segundos (padrão) e avalia a expressão cron em relação à hora do servidor local.

| Variável                                    | Predefinição | Descrição                                                                                                                         |
| ------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`      | Intervalo de tick em ms (min `5000`). Deve ser inferior a 60 s para aterrar de forma fiável dentro do minuto cron correspondente. |

### SQLite Hot Backup

Para o backup sem tempo de inatividade de um DB ativo:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Este utiliza o backup online do SQLite API — safe para ser executado enquanto OmniRoute está a ser executado.

---

## Ajuste de desempenho

### Modo WAL

WAL está ativado por defeito. Para cargas de trabalho de elevada gravação, considere:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute não define `journal_size_limit`. Um ponto de verificação move os quadros WAL para o ficheiro principal, mas o ficheiro WAL mantém o seu maior tamanho alocado. O `OMNIROUTE_WAL_GUARD_MAX_MB` guard apenas avisa e executa `wal_checkpoint(RESTART)`, que ignora enquanto uma verificação de integridade, `VACUUM` ou read worker mantém o ficheiro aberto; não é um limite de tamanho do disco.

### Índices

Índices-chave de desempenho (criados automaticamente pelas migrações):

- pesquisas de modelo `idx_models_provider` — por fornecedor
- expansão de alvos combo `idx_combo_targets_combo_id` —
- análise de utilização `idx_usage_history_api_key_timestamp` —
- rastreio de cota `idx_quota_snapshots_api_key_window` —
- consultas de registo de chamadas `idx_call_logs_timestamp` —

Para adicionar um novo índice, crie uma migração:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### I/O mapeado em memória

Para bases de dados muito grandes (> 10GB), o mapeamento de memória pode ser ajustado através do SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Compactação

As instâncias OmniRoute de longa execução beneficiam de `VACUUM` ocasionais:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Execute mensalmente durante janelas de baixo tráfego. (o modo WAL reduz a necessidade, mas não a elimina.)

O servidor também executa o próprio `VACUUM`, na programação da página Armazenamento ou a partir do seu botão (`src/lib/db/vacuumScheduler.ts`). Um `VACUUM` completo é executado num processo filho, pelo que os pedidos e `/healthz` continuam a funcionar, mas SQLite mantém o bloqueio de escrita até terminar:** escreve falhar entretanto** , incluindo o histórico de utilização, registos de solicitação e configurações. Por causa disso:

- As credenciais atualizadas, o limite de utilização do token, as despesas orçamentais e o tempo de espera ou último erro de uma conta são guardados quando o `VACUUM` termina. Até lá, um limite não contabiliza esta utilização, e uma conta que recusou um pedido pode ser tentada novamente na próxima.
- Os limites USD por chave lêem o histórico de utilização. As suas gravações são repetidas durante cerca de 30 segundos e depois descartadas, pelo que a maior parte da utilização de um `VACUUM` mais longo nunca conta para elas.
- A última utilização de uma conta ou chave API, o pino de afinidade da sessão e o modelo de combinação utilizado numa sessão não são guardados, pelo que o round-robin pode escolher novamente a mesma conta.
- Após um `401` um pedido aguarda até 30 segundos pelo `VACUUM` antes de tentar a conta seguinte.
- Um pedido que contenha uma concessão de ligação exclusiva falha porque a concessão não pode ser verificada.
- As atualizações OAuth são retidas durante um `VACUUM`, porque alguns fornecedores aceitam cada token de atualização apenas uma vez e o novo não pode ser guardado. Uma conta cujo token de acesso expire não poderá ser utilizada até que o `VACUUM` termine.
- Um `VACUUM` é interrompido após 24 horas. SQLite descarta então a reconstrução parcial.
- Numa base de dados de 128 MiB ou mais, o planeamento nunca inicia um `VACUUM` completo. Regista um aviso e deixa a solicitação pendente. Inicie-o na página Armazenamento numa janela silenciosa ou execute-o offline com o servidor parado, sem perda de gravações. A página pede confirmação primeiro.
- Uma base de dados que já é `auto_vacuum = INCREMENTAL`, sem outro modo guardado, não necessita `VACUUM` completo; a programação recupera um lote limitado de páginas de qualquer tamanho.
- Guardar um modo `auto_vacuum` diferente não reconstrói o ficheiro. A alteração é registada e aplicada no próximo `VACUUM` completo; até lá, a página Armazenamento mostra o modo que o ficheiro ainda utiliza. Para converter uma grande base de dados offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Um novo tamanho de página é aplicado ao guardar apenas abaixo de 128 MiB.

Deixe espaço livre em disco com cerca de duas vezes o tamanho da base de dados, para a cópia temporária do SQLite e o WAL.

---

## Verificação de saúde

`src/lib/db/healthCheck.ts` fornece** Diagnóstico de integridade ao nível de base de dados** :

Ambos os verbos requerem autenticação (`401` caso contrário). apenas diagnósticos `GET` ; `POST` executa a mesma verificação com `autoRepair` ativado.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

A resposta é o `DbHealthCheckResult` produzido pelo `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Campo             | Significado                                                                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` quando `issues` está vazio. `driver` nunca influencia isso.                                                                                                                           |
| `issues[].type`   | Um de `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                                                                       |
| `repairedCount`   | Linhas reparadas durante esta execução; sempre `0` quando `autoRepair` é falso.                                                                                                              |
| `backupCreated`   | Se um backup foi feito antes da reparação.                                                                                                                                                   |
| `checkedAt`       | ISO timestamp partilhado pela execução e por qualquer nota de reparação que esta grave.                                                                                                      |
| `driver.name`     | Driver SQLite que serve a base de dados verificada.                                                                                                                                          |
| `driver.degraded` | `true` quando as gravações não são suportadas de forma durável pelo ficheiro de base de dados — o fallback `sql.js` WASM (persistência de ficheiro inteiro) ou uma base de dados na memória. |

A mesma carga é devolvida pela ferramenta `omniroute_db_health_check` MCP.

A verificação também é executada no arranque e, por predefinição, a cada 6 horas. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` altera o intervalo; `0` desativa a verificação periódica. Exceto na inicialização de uma base de dados abaixo de 128 MiB, é executado num processo filho e é interrompido após 30 minutos. As bases de dados substitutas e na memória `sql.js` não têm processos filhos: aí a verificação bloqueia o servidor e não tem limite de tempo. Uma base de dados `sql.js` de qualquer tamanho é verificada antes do primeiro pedido, a menos que `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` esteja ativado. O registo mostra o início, o tamanho da base de dados, a duração e qualquer problema encontrado. Uma restauração de cópia de segurança é recusada enquanto uma verificação ou `VACUUM` está a ser executada.

Execute `PRAGMA integrity_check` para detetar corrupção:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Se devolver algo diferente de `ok`,** pare de utilizar a base de dados imediatamente** e restaure a partir do backup.

---

## Recuperação de desastres

### Cenário 1: ficheiro WAL perdido

O ficheiro `-wal` está em falta, mas `-shm` e DB principal estão intactos:

```bash
# Recovers automatically on next open
omniroute
```

Se SQLite não conseguir recuperar automaticamente:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Cenário 2: ficheiro DB principal corrompido

Quando OmniRoute não consegue ler `storage.sqlite`, renomeia o ficheiro para `storage.sqlite.probe-failed-<timestamp>`, deixa de abrir a base de dados e nomeia esse ficheiro no erro. Nada é eliminado e nenhuma base de dados vazia ocupa o seu lugar.

Se tiver um backup feito com `omniroute backup create` ou `omniroute backup auto enable`, pare OmniRoute e restaure-o:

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

Guarde o ficheiro `storage.sqlite.probe-failed-*` até verificar os seus dados. Para começar com uma base de dados vazia, mova esse ficheiro para outra pasta e inicie OmniRoute.

`omniroute sync pull [outPath]` descarrega apenas um ficheiro `.tar.gz` completo de um servidor em execução (`GET /api/db-backups/exportAll`, é necessária uma credencial de operador); não restaura nada.

### Cenário 3: Chave de encriptação perdida

**Nenhuma recuperação possível** sem a chave. Os campos encriptados são ilegíveis. Adicione novamente todos os fornecedores manualmente com novas credenciais.

> **Mitigação** : faça sempre o backup da chave de encriptação separadamente, de preferência num gestor de palavras-passe ou KMS.

### Cenário 4: Disco Cheio

SQLite irá retornar erros `SQLITE_FULL`. Espaço livre em disco, então:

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

### Repor (limpar) todos os dados

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Por um** seletivo** repor (manter fornecedores, limpar utilização):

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

## Resolução de Problemas

### "A base de dados está bloqueada"

Outro processo está a manter um bloqueio de escrita. Pode:

- Aguardar que o outro processo termine (verifique com `lsof | grep storage.sqlite`)
- Terminar o outro processo
- Se o problema persistir, reiniciar o OmniRoute

### "Falha na restrição de chave externa"

Um módulo de domínio está a violar a integridade referencial. Verifique:

- Linhas órfãs em tabelas dependentes
- Eliminações em cascata que não foram propagadas
- Uma migração recente que tenha alterado uma chave externa

Execute `PRAGMA foreign_key_check;` para encontrar violações.

### "Memória insuficiente"

A E/S mapeada em memória do SQLite está a exceder o limite do sistema operativo. Reduza-a através de um pragma do SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB em vez de 256MB
```

Ou desative-a:

```sql
PRAGMA mmap_size = 0;
```

### "A migração falhou a meio"

A migração foi executada numa transação, pelo que deverá ter sido revertida. Caso contrário:

1. **Pare o OmniRoute** (para impedir novas tentativas)
2. **Verifique o estado da BD** com `sqlite3`
3. **Corrija manualmente** a migração parcial
4. **Volte a executar** o OmniRoute (a migração será repetida)

Para evitar esta situação, teste sempre primeiro as migrações numa cópia.

---

## Veja também

- tabelas de utilização [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) —
- monitorização de integridade [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) —
- fluxo de libertação [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) —
- Fonte: `src/lib/db/`

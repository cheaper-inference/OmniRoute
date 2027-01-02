# Compliance & Audit (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Fonte da verdade:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registra ações administrativas, eventos de autenticação, alterações no ciclo de vida de credenciais do provedor e invocações da ferramenta MCP para tabelas de auditoria apoiadas por SQLite. Esta página aborda o que é registrado, onde fica, por quanto tempo é retido, como as chaves API podem ser excluídas e como consultar os dados.

A implementação reside em `src/lib/compliance/index.ts` (T-43 — "Controles de conformidade") e `src/lib/compliance/providerAudit.ts`. As gravações de auditoria nunca são lançadas: em qualquer falha, a chamada é engolida silenciosamente, de modo que o log de auditoria não pode interromper o fluxo de solicitação principal.

## O que é registrado

### Eventos de auditoria administrativa (`audit_log`)

Cada chamada para `logAuditEvent({ action, actor, target, details, ... })` produz uma linha. As strings de ação seguem um padrão `domain.verb` (ou `domain.verb.outcome`). Os tipos de ação confirmados na árvore incluem:

| Ação                                 | Fonte                                                               |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Cada entrada captura `action`, `actor` (o padrão é `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` e `timestamp`. Chaves sensíveis (`apiKey`, `accessToken`, `refreshToken`, `password`, qualquer coisa que corresponda `*token`/`*secret`/`*apikey`, etc.) são recursivamente editadas para `"[redacted]"` antes que a linha seja gravada.

As linhas `api_key.auth.touch` registram metadados de chave de API bem-sucedidos e leituras de descoberta (GET/HEAD) que nunca alcançam o log de solicitação: qual chave, quando e o caminho normalizado, unidos e limitados a 1.000 linhas. As chaves com `noLog` e a chave de ambiente são ignoradas. O endereço IP e o agente do usuário do chamador são adicionados somente quando o sinalizador do recurso `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` está ativado (desativado por padrão).

### chamadas de ferramenta MCP (`mcp_tool_audit`)

Cada invocação da ferramenta MCP grava uma linha por meio de `open-sse/mcp-server/audit.ts`. Esquema (de `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Coluna           | Notas                                             |
| ---------------- | ------------------------------------------------- |
| `id`             | incremento automático                             |
| `tool_name`      | identificador da ferramenta MCP                   |
| `input_hash`     | sha256 de entrada (nenhuma carga útil armazenada) |
| `output_summary` | resumo curto e truncado                           |
| `duration_ms`    | hora da parede                                    |
| `api_key_id`     | chamador (anulável)                               |
| `success`        | `1` / `0`                                         |
| `error_code`     | código de erro do terminal em caso de falha       |
| `created_at`     | carimbo de data/hora ISO                          |

### Registros de solicitação/uso

Trata-se de telemetria operacional (não estritamente de auditoria administrativa), mas compartilham o mesmo pipeline de retenção:

- acúmulo de uso por solicitação `usage_history` —
- `call_logs` — log completo por solicitação (sujeito ao limite de linha, veja abaixo)
- log de tráfego do proxy `proxy_logs` — (sujeito ao limite de linha)
- log de solicitação detalhado legado `request_detail_logs` — (ainda removido, se presente)

## Esquema de armazenamento

`audit_log` é criada de forma adiada por `ensureAuditLogSchema()` no primeiro uso:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

São criados índices em `timestamp`, `action`, `actor`, `resource_type`,
`status` e `request_id`. Colunas ausentes em bancos de dados legados são adicionadas via
`ALTER TABLE` conforme necessário.

## Retenção e Limpeza

Os controles de ambiente para retenção de log e limites de linha são:

| Variável ambiente           | Padrão   | Aplica-se a                                      |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Acabamento de linha para `call_logs`             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Acabamento de linha para `proxy_logs`            |

A inicialização e a limpeza agendada do histórico de uso usam `retention.usageHistory`, estendida conforme necessário para cobrir janelas ativas de limite de uso. Se a passagem de inicialização não puder ler essa política, ela ignorará a exclusão do histórico de uso.

`cleanupExpiredLogs()` executa a passagem de retenção. Ele é agendado após a inicialização do servidor a partir `src/instrumentation-node.ts` sem ser aguardado, portanto, a inicialização não espera que um grande backlog expirado `usage_history` seja acumulado e excluído. A passagem é executada em segundo plano um UTC dia por instrução e produz entre dias (o rollup e a exclusão de cada dia ainda são executados de forma síncrona em SQLite), e a passagem de retenção agendada serializa atrás dela em vez de se sobrepor. Cada execução registra um evento de auditoria `compliance.cleanup` com as contagens de exclusão por tabela, e a passagem do histórico de uso registra uma linha de progresso por dia excluído. O corte do log do proxy é feito em lote (`BATCH_SIZE = 5000`) para evitar longos bloqueios de gravação. As linhas `call_logs` expiradas e as linhas acima do limite `call_logs` são excluídas 500 por vez. A passagem retorna ao loop de eventos após cada um desses lotes, de modo que as solicitações são atendidas entre eles.

A limpeza manual do histórico de solicitações é separada da retenção. A página Logs de solicitação chama `POST /api/settings/purge-request-history`, que exclui `call_logs`, `request_detail_logs` herdado e artefatos de solicitação local em `${DATA_DIR}/call_logs/`.

Os padrões são definidos em `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Desativação `noLog` (por chave API )

As chaves API podem ser sinalizadas para que o tráfego de chamadas downstream não seja registrado. O sinalizador fica na tabela `api_keys` (`no_log INTEGER DEFAULT 0`) e é espelhado em um conjunto na memória para pesquisas de hot path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Ajudantes (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — alterna a entrada na memória
- `isNoLog(apiKeyId)` — verificado no caminho da solicitação; volta para uma leitura em cache de 30 s do `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, separado por vírgula) — pré-carregado no conjunto de memória na inicialização; útil quando você não pode alternar a coluna diretamente

Eventos de auditoria administrativa (login, alterações de provedor, chamadas de ferramenta MCP, etc.) são** não** afetado pelo `noLog` — somente o registro de tráfego por solicitação é desativado.

### Desativação por solicitação (`x-omniroute-no-log`)

Um cliente pode optar por uma única solicitação de inferência fora da persistência de carga útil sem criar uma chave dedicada. Envie `x-omniroute-no-log: true` na solicitação (`1` e `yes` também são aceitos, sem distinção entre maiúsculas e minúsculas). Aplica-se a todas as rotas da família de bate-papo que passam pelo manipulador de bate-papo: conclusões de bate-papo, respostas, mensagens, conclusões e o caminho compatível com Gemini. A linha do log de chamadas ainda é gravada com seu carimbo de data/hora, modelo, provedor, status, duração e contagens de token, mas `request_body`, `response_body`, resumos de solicitação e artefatos de pipeline são omitidos.

O cabeçalho é ORed com o sinalizador de chave: uma chave sem registro permanece sem registro, independentemente do cabeçalho, e o cabeçalho não pode reativar o registro em log para uma chave sem registro. O cabeçalho é removido antes que a solicitação seja encaminhada para o upstream.

Este cabeçalho faz** não** desabilitar a extração de memória ou o cache semântico. Envie `x-omniroute-no-memory: true` e `x-omniroute-no-cache: true` junto quando a solicitação também não deve persistir o conteúdo nesses subsistemas.

## REST API

| Ponto final                 | Método | Descrição                                                  | Autenticação  |
| --------------------------- | ------ | ---------------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET`  | Entradas de auditoria administrativa paginadas com filtros | gerenciamento |
| `/api/mcp/audit`            | `GET`  | Entradas de auditoria da ferramenta MCP paginadas          | (aberto)      |
| `/api/mcp/audit/stats`      | `GET`  | Estatísticas agregadas de auditoria MCP                    | (aberto)      |

Nenhum endpoint de exportação CSV é enviado hoje, exportação — do painel ou consulta diretamente o banco de dados SQLite.

### Consultando `/api/compliance/audit-log`

Parâmetros de consulta suportados (todos opcionais, todos usam correspondência `LIKE %value%` para filtros de texto):

- `action`, `actor`, `target`, `resourceType` (ou `resource_type`), `status`, `requestId` (ou `request_id`)
- `from` / `since`, `to` / `until` — ISO carimbos de data e hora ou apenas uma data (`YYYY-MM-DD`). Só uma data começa à meia-noite UTC em `from` / `since` e inclui aquele dia inteiro, em UTC, em `to` / `until`
- `limit` (padrão `50`, min `1`, max `500`)
- `offset` (padrão `0`, máximo `10_000`)

A resposta é uma matriz JSON. Os metadados de paginação são retornados nos cabeçalhos: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Painel

O painel disponibiliza os dados de auditoria em **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). A página tem duas abas:

- **Conformidade** (`ComplianceTab.tsx`) — eventos de auditoria administrativa de
  `/api/compliance/audit-log`. Filtra por tipo de evento, severidade (informação / aviso
  / crítico, derivada da ação + status) e intervalo de datas. A severidade é
  calculada no lado do cliente com base nas strings de ação/status.
- **MCP** (`McpAuditTab.tsx`) — auditoria de ferramentas MCP de `/api/mcp/audit`, com
  filtros por nome da ferramenta e sucesso/falha.

As duas abas usam paginação com tamanhos de página de `50` (conformidade) e `25` (MCP).

## Auxiliares de Credenciais de Provedores

`src/lib/compliance/providerAudit.ts` fornece auxiliares de formatação usados pelas
rotas de gerenciamento de provedores quando elas emitem eventos de credenciais:

- `summarizeProviderConnectionForAudit(connection)` — remove `apiKey`,
  `accessToken`, `refreshToken`, `idToken` e
  `providerSpecificData.consoleApiKey` antes que o instantâneo da conexão seja
  gravado em `details`.
- `getProviderAuditTarget(connection)` — compõe uma string estável
  `"<provider>:<name|id>"` para o campo `target`.
- `extractProviderWarnings(...payloads)` — verifica respostas de provedores em busca de
  avisos de política/segurança (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) e
  retorna até 5 ocorrências, cada uma truncada em 400 caracteres.

## Práticas Recomendadas

- Marque as chaves de API que processam PII (dados jurídicos, médicos etc.) com `noLog: true`.
- Ajuste `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` para atender à sua
  política de retenção. Os padrões de 7 dias são conservadores.
- Exporte a tabela de auditoria para fora da plataforma (`sqlite3 dump`) na frequência
  exigida pelo seu programa de conformidade — não há arquivamento integrado.
- Monitore as contagens de `auth.login.failed` e `auth.login.locked` para detectar
  ataques de força bruta.
- Ao adicionar novos endpoints administrativos, chame `logAuditEvent({ ... })` com uma string de ação
  `domain.verb.outcome` estável e passe o contexto da requisição por meio de
  `getAuditRequestContext(request)` para que o IP e o `requestId` sejam capturados
  automaticamente.

## Veja também

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — mascaramento de PII, injeção de prompt
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — catálogo de ferramentas MCP e escopos
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referência completa das variáveis de ambiente
- Código-fonte: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

# Compliance & Audit (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Fonte da verdade:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute regista ações administrativas, eventos de autenticação, alterações no ciclo de vida das credenciais do fornecedor e invocações da ferramenta MCP para tabelas de auditoria suportadas pelo SQLite. Esta página aborda o que é registado, onde fica, durante quanto tempo é retido, como as chaves API podem ser eliminadas e como consultar os dados.

A implementação reside em `src/lib/compliance/index.ts` (T-43 — "Controlos de conformidade") e `src/lib/compliance/providerAudit.ts`. As gravações de auditoria nunca são lançadas: em qualquer falha, a chamada é engolida silenciosamente, pelo que o registo de auditoria não pode interromper o fluxo de pedido principal.

## O que é registado

### Eventos de auditoria administrativa (`audit_log`)

Cada chamada a `logAuditEvent({ action, actor, target, details, ... })` produz uma linha. As strings de ação seguem um padrão `domain.verb` (ou `domain.verb.outcome`). Os tipos de ação confirmados na árvore incluem:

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

Cada entrada captura `action`, `actor` (o padrão é `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` e `timestamp`. As chaves sensíveis (`apiKey`, `accessToken`, `refreshToken`, `password`, tudo o que corresponda `*token`/`*secret`/`*apikey`, etc.) são recursivamente editadas para `"[redacted]"` antes de a linha ser gravada.

As linhas `api_key.auth.touch` registam metadados de chave API bem-sucedidos e leituras de descoberta (GET/HEAD) que nunca chegam ao registo de pedidos: qual a chave, quando e o caminho normalizado, unidos e limitados a 1.000 linhas. As chaves com `noLog` e a chave de ambiente são ignoradas. O endereço IP e o agente do utilizador do chamador são adicionados apenas quando o sinalizador do recurso `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` está ativado (desativado por predefinição).

### chamadas de ferramentas MCP (`mcp_tool_audit`)

Cada invocação da ferramenta MCP grava uma linha através de `open-sse/mcp-server/audit.ts`. Esquema (de `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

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

### Registos de solicitação/utilização

Trata-se de telemetria operacional (não estritamente de auditoria administrativa), mas partilham o mesmo pipeline de retenção:

- acumulação de utilização por solicitação `usage_history` —
- `call_logs` — log completo por pedido (sujeito ao limite de linha, ver abaixo)
- registo de tráfego do proxy `proxy_logs` — (sujeito ao limite de linha)
- log de pedidos detalhado legado `request_detail_logs` — (ainda removido, se presente)

## Esquema de armazenamento

A tabela `audit_log` é criada de forma diferida por `ensureAuditLogSchema()` na primeira utilização:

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
`status` e `request_id`. As colunas em falta nas bases de dados legadas são adicionadas através de
`ALTER TABLE`, conforme necessário.

## Retenção e Limpeza

Os controlos de ambiente para retenção de registos e limites de linha são:

| Variável ambiente           | Predefinição | Aplica-se a                                      |
| --------------------------- | ------------ | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`          | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`          | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`     | Acabamento de linha para `call_logs`             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`     | Acabamento de linha para `proxy_logs`            |

A inicialização e a limpeza agendada do histórico de utilização utilizam `retention.usageHistory`, estendido conforme necessário para cobrir as janelas ativas de limite de utilização. Se a passagem de arranque não conseguir ler esta política, ignorará a eliminação do histórico de utilização.

`cleanupExpiredLogs()` executa a passagem de retenção. É agendado após a inicialização do servidor a partir `src/instrumentation-node.ts` sem ser aguardado, pelo que a inicialização não espera que um grande backlog expirado `usage_history` seja acumulado e eliminado. A passagem é executada em segundo plano um UTC dia por instrução e produz entre dias (o rollup e a eliminação de cada dia ainda são executados de forma síncrona em SQLite), e a passagem de retenção agendada serializa atrás dela em vez de se sobrepor. Cada execução regista um evento de auditoria `compliance.cleanup` com as contagens de eliminação por tabela, e a passagem do histórico de utilização regista uma linha de progresso por dia eliminado. O corte do registo do proxy é feito em lote (`BATCH_SIZE = 5000`) para evitar longos bloqueios de escrita. As linhas `call_logs` expiradas e as linhas acima do limite `call_logs` são eliminadas 500 de cada vez. A passagem regressa ao ciclo de eventos após cada um destes lotes, de modo a que os pedidos sejam atendidos entre eles.

A limpeza manual do histórico de pedidos é separada da retenção. A página Registos de pedido chama `POST /api/settings/purge-request-history`, que exclui `call_logs`, `request_detail_logs` herdado e artefactos de pedido local em `${DATA_DIR}/call_logs/`.

Os padrões estão definidos em `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Desativação `noLog` (por chave API )

As chaves API podem ser sinalizadas para que o tráfego de chamadas a jusante não seja registado. O sinalizador encontra-se na tabela `api_keys` (`no_log INTEGER DEFAULT 0`) e é espelhado num conjunto na memória para pesquisas de hot path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Ajudantes (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — alterna a entrada na memória
- `isNoLog(apiKeyId)` — verificado no caminho do pedido; volta para uma leitura em cache de 30 s do `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, separado por vírgula) — pré-carregado no conjunto de memória no arranque; útil quando não pode alternar a coluna diretamente

Os eventos de auditoria administrativa (login, alterações de fornecedor, chamadas de ferramenta MCP, etc.) são** não** afetado pelo `noLog` — apenas o registo de tráfego por pedido é desativado.

### Desativação por pedido (`x-omniroute-no-log`)

Um cliente pode optar por um único pedido de inferência fora da persistência da carga útil sem criar uma chave dedicada. Enviar `x-omniroute-no-log: true` no pedido (`1` e `yes` também são aceites, sem distinção entre maiúsculas e minúsculas). Aplica-se a todas as rotas da família de chat que passam pelo manipulador de chat: conclusões de chat, respostas, mensagens, conclusões e o caminho compatível com Gemini. A linha do registo de chamadas ainda é gravada com o seu carimbo de data/hora, modelo, fornecedor, estado, duração e contagens de tokens, mas `request_body`, `response_body`, resumos de pedidos e artefactos de pipeline são omitidos.

O cabeçalho é ORed com o sinalizador de chave: uma chave sem registo permanece sem registo, independentemente do cabeçalho, e o cabeçalho não pode reativar o registo em log para uma chave sem registo. O cabeçalho é removido antes de o pedido ser encaminhado para o upstream.

Este cabeçalho faz** não** desativar a extração de memória ou a cache semântica. Envie `x-omniroute-no-memory: true` e `x-omniroute-no-cache: true` juntos quando o pedido também não deve persistir o conteúdo nestes subsistemas.

## REST API

| Ponto final                 | Método | Descrição                                                  | Autenticação |
| --------------------------- | ------ | ---------------------------------------------------------- | ------------ |
| `/api/compliance/audit-log` | `GET`  | Entradas de auditoria administrativa paginadas com filtros | gestão       |
| `/api/mcp/audit`            | `GET`  | Entradas de auditoria da ferramenta MCP paginadas          | (aberto)     |
| `/api/mcp/audit/stats`      | `GET`  | Estatísticas agregadas de auditoria MCP                    | (aberto)     |

Nenhum endpoint de exportação CSV é enviado hoje, exportação — do painel ou consulta diretamente a base de dados SQLite.

### Consultando `/api/compliance/audit-log`

Parâmetros de consulta suportados (todos opcionais, todos utilizam a correspondência `LIKE %value%` para filtros de texto):

- `action`, `actor`, `target`, `resourceType` (ou `resource_type`), `status`, `requestId` (ou `request_id`)
- `from` / `since`, `to` / `until` — ISO carimbos de data e hora ou apenas uma data (`YYYY-MM-DD`). Só uma data começa à meia-noite UTC em `from` / `since` e inclui esse dia inteiro, em UTC, em `to` / `until`
- `limit` (padrão `50`, min `1`, max `500`)
- `offset` (padrão `0`, máximo `10_000`)

A resposta é uma matriz JSON. Os metadados de paginação são devolvidos nos cabeçalhos: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Painel

O painel disponibiliza os dados de auditoria em **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). A página tem dois separadores:

- **Conformidade** (`ComplianceTab.tsx`) — eventos de auditoria administrativa de
  `/api/compliance/audit-log`. Permite filtrar por tipo de evento, gravidade (informação / aviso
  / crítico, derivada da ação + estado) e intervalo de datas. A gravidade é
  calculada no lado do cliente a partir das cadeias de ação/estado.
- **MCP** (`McpAuditTab.tsx`) — auditoria de ferramentas MCP de `/api/mcp/audit`, com
  filtros por nome da ferramenta e sucesso/falha.

Ambos os separadores utilizam paginação com tamanhos de página de `50` (conformidade) e `25` (MCP).

## Funções auxiliares de credenciais de fornecedores

`src/lib/compliance/providerAudit.ts` fornece funções auxiliares de estruturação utilizadas pelas
rotas de gestão de fornecedores quando emitem eventos de credenciais:

- `summarizeProviderConnectionForAudit(connection)` — remove `apiKey`,
  `accessToken`, `refreshToken`, `idToken` e
  `providerSpecificData.consoleApiKey` antes de o instantâneo da ligação ser
  escrito em `details`.
- `getProviderAuditTarget(connection)` — compõe uma cadeia estável
  `"<provider>:<name|id>"` para o campo `target`.
- `extractProviderWarnings(...payloads)` — analisa as respostas dos fornecedores à procura de
  avisos de políticas/segurança (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) e
  apresenta até 5 ocorrências, cada uma truncada para 400 carateres.

## Boas práticas

- Marque as chaves de API que processam PII (dados jurídicos, médicos, etc.) com `noLog: true`.
- Ajuste `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` para cumprir a sua
  política de retenção. As predefinições de 7 dias são conservadoras.
- Exporte a tabela de auditoria para fora da plataforma (`sqlite3 dump`) com a periodicidade
  exigida pelo seu programa de conformidade — não existe arquivo incorporado.
- Monitorize as contagens de `auth.login.failed` e `auth.login.locked` para detetar
  ataques de força bruta.
- Ao adicionar novos endpoints administrativos, chame `logAuditEvent({ ... })` com uma cadeia de ação
  `domain.verb.outcome` estável e transmita o contexto do pedido através de
  `getAuditRequestContext(request)` para que o IP e o `requestId` sejam capturados
  automaticamente.

## Ver também

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — mascaramento de PII, injeção de prompts
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — catálogo e âmbitos das ferramentas MCP
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referência completa das variáveis de ambiente
- Código-fonte: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

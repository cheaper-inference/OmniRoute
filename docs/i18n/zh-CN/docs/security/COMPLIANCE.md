# Compliance & Audit (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **事实来源：** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute记录管理操作、身份验证事件、提供者凭证生命周期更改以及对 SQLite 支持的审核表的MCP工具调用。本页介绍了记录的内容、记录的位置、保留的时间、 API密钥如何选择退出以及如何查询数据。

实现位于`src/lib/compliance/index.ts` （T-43 — “合规控制”）和`src/lib/compliance/providerAudit.ts`中。审计写入永远不会抛出异常：任何失败都会默默地吞掉调用，因此审计日志记录不会中断主请求流。

## 记录什么

### 行政审计事件（`audit_log`）

每次调用`logAuditEvent({ action, actor, target, details, ... })`都会生成一行。操作字符串遵循`domain.verb` （或`domain.verb.outcome`）模式。已确认的树内操作类型包括：

| 行动                                 | 来源                                                                |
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

每个条目捕获`action`、 `actor` （默认为`"system"`）、 `target`、 `details`/`metadata` (JSON)、 `ip_address`、 `resource_type`、 `status`、 `request_id`和`timestamp`。敏感键（`apiKey`、 `accessToken`、 `refreshToken`、 `password`、任何匹配`*token`/`*secret`/`*apikey`等）在写入行之前都会递归地编辑为`"[redacted]"`。

`api_key.auth.touch`行记录成功的 API 密钥元数据和发现读取 (GET/HEAD)，这些读取永远不会到达请求日志：哪个密钥、何时以及规范化路径，合并并上限为 1,000 行。带有`noLog`密钥和环境密钥将被跳过。仅当`API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`功能标志打开（默认情况下关闭）时，才会添加调用者的IP地址和用户代理。

### MCP工具调用 (`mcp_tool_audit`)

每个MCP工具调用都会通过`open-sse/mcp-server/audit.ts`写入一行。架构（来自`src/lib/db/migrations/002_mcp_a2a_tables.sql`）：

| 柱子             | 笔记                            |
| ---------------- | ------------------------------- |
| `id`             | 自动增量                        |
| `tool_name`      | MCP工具标识符                   |
| `input_hash`     | 输入的 sha256（未存储有效负载） |
| `output_summary` | 简短的、被截断的摘要            |
| `duration_ms`    | 墙上时间                        |
| `api_key_id`     | 调用者（可为空）                |
| `success`        | `1` / `0`                       |
| `error_code`     | 失败时的终端错误代码            |
| `created_at`     | ISO时间戳                       |

### 请求/使用日志

这些是操作遥测（严格来说不是管理审核），但共享相同的保留管道：

- `usage_history` —每个请求使用情况汇总
- `call_logs` —每个请求的完整日志（受 row-cap 限制，见下文）
- `proxy_logs` —代理流量日志（受 row-cap 限制）
- `request_detail_logs` —遗留详细请求日志（如果存在，仍会被删除）

## 存储架构

`audit_log` 会在首次使用时由 `ensureAuditLogSchema()` 延迟创建：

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

系统会为 `timestamp`、`action`、`actor`、`resource_type`、`status` 和 `request_id` 创建索引。旧版数据库中缺失的列会根据需要通过 `ALTER TABLE` 添加。

## 保留和清理

日志保留和行限制的环境控制是：

| 环境变量                    | 默认     | 适用于                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs`的行帽装饰                            |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs`的行帽装饰                           |

启动和计划的使用历史记录清理都使用`retention.usageHistory`，并根据需要进行扩展以覆盖活动的使用限制窗口。如果启动阶段无法读取该策略，它将跳过使用历史记录删除。

`cleanupExpiredLogs()`运行保留通行证。它是在服务器从`src/instrumentation-node.ts`启动后安排的，无需等待，因此启动不会等待大量过期的`usage_history`积压被汇总和删除。该传递在每个语句UTC天的后台运行，并在几天之间产生（每天的汇总和删除仍然在SQLite上同步执行），并且计划的保留传递在其后面序列化而不是重叠。每次运行都会记录一个`compliance.cleanup`审核事件以及每个表的删除计数，并且使用历史记录会在每个删除的日子记录一个进度行。代理日志修剪是批量的（`BATCH_SIZE = 5000`）以避免长时间写入锁定。过期的`call_logs`行和超过`call_logs`上限的行一次删除 500 个。在每个批次之后，传递都会产生事件循环，因此请求会在批次之间得到处理。

手动请求历史记录清理与保留是分开的。请求日志页面调用`POST /api/settings/purge-request-history`，这会删除`call_logs`、旧版`request_detail_logs`和`${DATA_DIR}/call_logs/`下的本地请求工件。

默认值在`src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) 中定义。

## `noLog`选择退出（每个API密钥）

API密钥可以被标记，这样它们的下游调用流量就不会被记录。该标志位于`api_keys`表 (`no_log INTEGER DEFAULT 0`) 上，并被镜像到内存集中以进行热路径查找。

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

帮助者（`src/lib/compliance/index.ts`）：

- `setNoLog(apiKeyId, true|false)` —切换内存条目
- `isNoLog(apiKeyId)` —检查请求路径；回退到`api_keys.no_log`的 30 秒缓存读取
- `NO_LOG_API_KEY_IDS` （env，逗号分隔） —在启动时预加载到内存集中；当您无法直接切换列时很有用

管理审计事件（登录、提供者更改、 MCP工具调用等）**不是**受`noLog` —影响，仅选择退出每个请求的流量日志记录。

### 按请求选择退出 (`x-omniroute-no-log`)

客户端可以从有效负载持久性中选择单个推理请求，而无需创建专用密钥。根据请求发送`x-omniroute-no-log: true` （也接受`1`和`yes` ，不区分大小写）。它适用于通过聊天处理程序运行的每个聊天系列路由：聊天完成、响应、消息、完成和 Gemini 兼容路径。调用日志行仍包含其时间戳、模型、提供程序、状态、持续时间和令牌计数，但省略了`request_body`、 `response_body`、请求摘要和管道工件。

标头是带有密钥标志的ORed ：无论标头如何，无日志密钥都保持无日志，并且标头无法重新启用无日志密钥的日志记录。在将请求转发到上游之前，标头将被剥离。

这个标头的作用是**不是**禁用内存提取或语义缓存。当请求也不能在这些子系统中保留内容时，将`x-omniroute-no-memory: true`和`x-omniroute-no-cache: true`与它一起发送。

## REST API

| 端点                        | 方法  | 描述                       | 授权        |
| --------------------------- | ----- | -------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | 带过滤器的分页管理审核条目 | 管理        |
| `/api/mcp/audit`            | `GET` | 分页MCP工具审核条目        | （开放-SS） |
| `/api/mcp/audit/stats`      | `GET` | 汇总MCP审核统计数据        | （开放-SS） |

今天没有提供CSV导出端点—从仪表板导出或直接查询SQLite数据库。

### 查询`/api/compliance/audit-log`

支持的查询参数（全部可选，全部使用`LIKE %value%`匹配文本过滤器）：

- `action`、 `actor`、 `target`、 `resourceType` （或`resource_type`）、 `status`、 `requestId` （或`request_id`）
- `from` / `since`、 `to` / `until` — ISO时间戳或单独的日期 (`YYYY-MM-DD`)。单独的日期从`from` / `since`中的午夜UTC开始，并包括UTC和`to` / `until`中的这一整天
- `limit` （默认`50`、最小`1`、最大`500`）
- `offset` （默认`0`，最大`10_000`）

响应是一个JSON数组。分页元数据在标头中返回： `x-total-count`、 `x-page-limit`、 `x-page-offset`。

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## 仪表板

仪表板在 **`/dashboard/audit`**
（`src/app/(dashboard)/dashboard/audit/page.tsx`）中提供审计数据。该页面包含两个选项卡：

- **合规性**（`ComplianceTab.tsx`）——来自
  `/api/compliance/audit-log` 的管理员审计事件。可按事件类型、严重性（info / warning
  / critical，由操作 + 状态派生）和日期范围筛选。严重性根据操作/状态字符串
  在客户端计算。
- **MCP**（`McpAuditTab.tsx`）——来自 `/api/mcp/audit` 的 MCP 工具审计，
  可按工具名称和成功/失败状态筛选。

两个选项卡均使用分页，合规性选项卡的每页大小为 `50`，MCP 选项卡为 `25`。

## 提供者凭据辅助函数

`src/lib/compliance/providerAudit.ts` 提供了格式化辅助函数，供
提供者管理路由在发出凭据事件时使用：

- `summarizeProviderConnectionForAudit(connection)`——在将连接快照写入
  `details` 之前，移除 `apiKey`、`accessToken`、`refreshToken`、`idToken`
  和 `providerSpecificData.consoleApiKey`。
- `getProviderAuditTarget(connection)`——为 `target` 字段构造稳定的
  `"<provider>:<name|id>"` 字符串。
- `extractProviderWarnings(...payloads)`——扫描提供者响应中的
  策略/安全警告（`[sanitizer]`、`prompt injection detected`、
  `content has been filtered`、`safety filter`、`policy violation`），并
  提取最多 5 条匹配项，每条截断至 400 个字符。

## 最佳实践

- 对处理 PII（法律、医疗等）的 API 密钥设置 `noLog: true` 标记。
- 调整 `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`，以满足您的
  保留策略。默认的 7 天期限较为保守。
- 按照合规计划要求的频率，将审计表导出至平台外部（`sqlite3 dump`）——
  系统不提供内置归档功能。
- 跟踪 `auth.login.failed` 和 `auth.login.locked` 的计数，以检测暴力破解
  攻击。
- 添加新的管理员端点时，请使用稳定的 `domain.verb.outcome` 操作字符串调用
  `logAuditEvent({ ... })`，并通过 `getAuditRequestContext(request)` 传递
  请求上下文，以便自动捕获 IP 和 `requestId`。

## 另请参阅

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII 脱敏、提示词注入
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP 工具目录和作用域
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — 完整的环境变量参考
- 源代码：`src/lib/compliance/`、`src/app/api/compliance/`、
  `src/app/api/mcp/audit/`、`src/lib/logEnv.ts`

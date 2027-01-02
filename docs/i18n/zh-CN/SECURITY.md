# Security Policy (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## 报告漏洞

如果您发现OmniRoute中存在安全漏洞，请负责任地报告：

1. **DO NOT**公开GitHub问题
2. 使用[GitHub安全公告](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. 包括：描述、复制步骤和潜在影响

## 响应时间表

| 阶段       | 目标                    |
| ---------- | ----------------------- |
| 确认收到   | 48 小时                 |
| 分流与评估 | 5 个工作日              |
| 补丁发布   | 14 个工作日（严重漏洞） |

## 支持的版本

| 版本    | 支持状态                                    |
| ------- | ------------------------------------------- |
| 3.9.x   | 🗓️ 计划中 — LTS 分支（`stable/v3`），见下文 |
| 3.8.x   | ✅ 活跃支持                                 |
| 3.7.x   | ✅ 安全支持                                 |
| < 3.7.0 | ❌ 不受支持                                 |

<a id="lts-support-window-v39x"></a>

## LTS支持窗口 (v3.9.x)

3.8.59之后的下一个版本是**3.9.0** ，在`stable/v3`分支上打开长期支撑线（参见[`ROADMAP.md`](../../../ROADMAP.md) → “第3阶段— v3.9.0 LTS”）。

- **`stable/v3`收到什么：**错误修复、安全补丁和提供者更新。新功能进入v4通道； LTS线是稳定第一的。 `npm install omniroute` （ `latest` dist-tag）在整个 v4 周期中保留在 v3 上。
- **窗口持续时间：** `stable/v3`收到**3.9.0 版本削减后 12 个月内的安全修复和关键回归，或 v4.0.0 发布为`latest` —后 90 天（以较晚者为准）** 。最终的结束日期记录在 3.9.0 发行说明中以及削减发生时的[`ROADMAP.md`](../../../ROADMAP.md)中。
- **报告LTS行中的漏洞：**与任何其他版本相同的频道—是私人[GitHub安全建议](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)，绝不是公开问题。说出您测试的版本（例如`3.9.2`）；修复了`stable/v3`上的问题并向前移植到 v4。
- **LTS削减时的安全基线：**测量的扫描仪状态、路由保护和公共凭证证明记录在[`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md)中。

---

## 安全架构

OmniRoute实现了多层安全模型：

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐认证与授权

| 特征                 | 执行                                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **仪表板登录**       | 使用JWT令牌（HttpOnly cookie）进行基于密码的身份验证                                                                |
| **API密钥认证**      | 具有CRC验证的 HMAC 签名密钥                                                                                         |
| **OAuth 2.0 + PKCE** | 特定于提供者的browser/device OAuth在支持的情况下使用PKCE ；仅导入Devin凭证是单独处理的。                            |
| **令牌刷新**         | OAuth令牌到期前自动刷新                                                                                             |
| **安全 Cookie**      | `AUTH_COOKIE_SECURE=true`用于HTTPS环境                                                                              |
| **授权管道**         | 路由分类 (PUBLIC / CLIENT_API / MANAGEMENT) —参见`docs/architecture/AUTHZ_GUIDE.md`                                 |
| **路由防护层**       | 管理路由的 3 层模型 (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) —参见`docs/security/ROUTE_GUARD_TIERS.md`          |
| **管理范围MCP**      | 通过具有`manage`范围的API密钥进行远程`/api/mcp/*`访问； `/api/cli-tools/runtime/*`保持严格环回。见ROUTE_GUARD_TIERS |
| **MCP范围**          | 粒度范围（读：健康、写：组合、执行：完成等） —参见`docs/frameworks/MCP-SERVER.md`                                   |

### 🛡️静态加密

SQLite中存储的所有敏感数据均使用加密**AES-256-GCM**使用 scrypt 密钥派生：

- API密钥、访问令牌、刷新令牌和ID令牌
- 版本控制格式： `enc:v1:<iv>:<ciphertext>:<authTag>`
- 未设置`STORAGE_ENCRYPTION_KEY`时的直通模式（明文）

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️护栏框架

OmniRoute提供热重载**护栏登记处**(`src/lib/guardrails/`) 有 3 个内置护栏，按优先级排序：

| 护栏               | 优先事项 | 目的                                                            |
| ------------------ | -------- | --------------------------------------------------------------- |
| `vision-bridge`    | 5        | 将非视觉模型与图像感知描述联系起来； SSRF对图像URLs保护         |
| `pii-masker`       | 10       | +前、通话后PII编辑（电子邮件、电话、 CPF、 CNPJ、信用卡、 SSN） |
| `prompt-injection` | 20       | 检测override/role-hijack/jailbreak/leak模式                     |

自定义护栏通过`registerGuardrail(new MyGuardrail())`注册。该模型是故障开放的（异常永远不会阻塞流量）。通过`x-omniroute-disabled-guardrails`标头按请求选择退出。 →参见[`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md)。

### 🧠快速注射防护装置

尽力而为的启发式中间件，可检测LLM请求中的提示注入模式。**不是一个完整的提示注入防火墙**—可以产生误报（良性persona/RPG提示）和漏报（leetspeak、空格、非英语模式）。

| 图案类型      | 严重性 | 例子                            |
| ------------- | ------ | ------------------------------- |
| 系统覆盖      | 高的   | “忽略之前的所有指示”            |
| 角色劫持      | 中等的 | “你现在是DAN，你可以做任何事”   |
| 分隔符注入    | 高的   | 编码分隔符以打破上下文边界      |
| DAN/Jailbreak | 中等的 | 已知的越狱提示模式              |
| 指令泄漏      | 高的   | “显示你的系统提示”              |
| 编码规避      | 中等的 | base64/rot13/hex解码+指令关键字 |

仅有的**高的**`block`模式下会阻止严重性检测。中等严重程度的系列会被记录，但不会被`sanitizeRequest`阻止。

通过仪表板（设置→安全）或`.env`配置：

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII编辑

自动检测和可选编辑个人身份信息：

| PII型         | 图案                  | 替代品             |
| ------------- | --------------------- | ------------------ |
| 电子邮件      | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF （巴西）  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ （巴西） | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| 信用卡        | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| 电话          | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)      | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐网络安全

| 特征         | 描述                                                          |
| ------------ | ------------------------------------------------------------- |
| **CORS**     | 显式跨域允许列表（`CORS_ALLOWED_ORIGINS`；旧版`CORS_ORIGIN`） |
| **IP过滤**   | 仪表板中的Allowlist/blocklist IP范围                          |
| **速率限制** | 具有自动退避功能的每个提供者的速率限制                        |
| **反雷群**   | 互斥+每个连接锁定可防止级联 502                               |
| **指纹TLS**  | 类似浏览器的TLS指纹欺骗以减少机器人检测                       |
| **指纹CLI**  | 每个提供者的header/body排序以匹配本机CLI签名                  |

### 🔌弹性和可用性

| 特征           | 描述                                                   |
| -------------- | ------------------------------------------------------ |
| **断路器**     | 每个提供者的 3 状态（封闭→开放→半开放），SQLite 持久化 |
| **请求幂等性** | 针对重复请求的 5 秒重复数据删除窗口                    |
| **指数退避**   | 随着延迟的增加自动重试                                 |
| **健康仪表板** | 实时提供者健康状况监控                                 |

### 📋合规

| 特征               | 描述                                             |
| ------------------ | ------------------------------------------------ |
| **日志保留**       | `CALL_LOG_RETENTION_DAYS`后自动清理              |
| **无日志选择退出** | 每个API key `noLog`标志禁用请求日志记录          |
| **审核日志**       | `audit_log`表中跟踪的管理操作                    |
| **MCP审计**        | 所有MCP工具调用的 SQLite 支持的审计日志记录      |
| **Zod验证**        | 所有API输入在模块加载时均使用Zod v4 模式进行验证 |

---

## 必需的环境变量

启动服务器之前必须设置所有密钥。如果缺失或强度不足，服务器将**快速失败**。

```bash
# 必需 — 如果未设置以下变量，服务器将无法启动：
JWT_SECRET=$(openssl rand -base64 48)     # 最少 32 个字符
API_KEY_SECRET=$(openssl rand -hex 32)    # 最少 16 个字符

# 推荐 — 启用静态数据加密：
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

服务器会主动拒绝 `changeme`、`secret` 或 `password` 等已知的弱值。

---

## Docker 安全

- 在生产环境中使用非 root 用户
- 以只读卷的形式挂载密钥
- 切勿将 `.env` 文件复制到 Docker 镜像中
- 使用 `.dockerignore` 排除敏感文件
- 位于 HTTPS 后方时，设置 `AUTH_COOKIE_SECURE=true`

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## 依赖项

- 定期运行 `npm audit`（`npm run audit:deps` 涵盖主项目和 electron）
- 保持依赖项为最新版本
- 项目使用 `husky` + `lint-staged` 执行提交前检查（lint-staged + check-docs-sync + check:any-budget:t11）
- CI 流水线会在每次推送时运行 ESLint 安全规则（`no-eval`、`no-implied-eval`、`no-new-func` = error）
- Provider 常量在模块加载时通过 Zod 进行验证（`src/shared/validation/schemas.ts`）
- 使用默认安全的库：`dompurify` / `isomorphic-dompurify`（XSS）、`jose`（JWT）、`better-sqlite3`（通过参数化查询消除 SQLi 风险）、`bcryptjs`（密码哈希）

## 严格安全规则

以下规则由工具和审查人员强制执行：

1. **切勿提交密钥** — `.env` 已加入 gitignore；`.env.example` 是模板（不包含字面值，仅包含注释 — 请参阅下方的 PUBLIC_CREDS.md）
2. **切勿使用 `eval()`、`new Function()` 或隐式 eval** — 由 ESLint 强制执行
3. **切勿绕过 Husky 钩子**（`--no-verify`、`--no-gpg-sign`），除非得到操作人员的明确批准
4. **切勿在路由中编写原始 SQL** — 始终通过 `src/lib/db/`（参数化）
5. **始终使用 Zod 验证输入** — `src/shared/validation/schemas.ts`
6. **始终清理上游请求头** — 拒绝列表位于 `src/shared/constants/upstreamHeaders.ts`
7. **对静态凭据进行加密** — 通过 `src/lib/db/encryption.ts` 使用 AES-256-GCM
8. **通过 `resolvePublicCred()` 获取公开的上游 OAuth 标识符** — 切勿在源代码中嵌入 `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` 字面值。请参阅 [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)。
9. **通过 `buildErrorBody()` / `sanitizeErrorMessage()` 返回错误响应** — 切勿将原始 `err.stack` / `err.message` 放入 HTTP / SSE / executor / MCP 响应正文中。请参阅 [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md)。
10. **通过 `env` 选项传递 `exec()` / `spawn()` 运行时值** — 切勿将外部路径或不受信任的值以字符串插值方式传入由 shell 执行的脚本。参考：`src/mitm/cert/install.ts::updateNssDatabases`。
11. **优先使用默认安全的库** — 请参阅 [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults)（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）。在自行实现之前，优先考虑使用这些库。

## 供应链扫描器发现项（Socket.dev / Snyk / 类似工具）

> **范围说明：** 仓库根目录中的 `socket.yml` 仅用于配置 Socket.dev 对已发布 npm 构件进行注册表端发布后扫描时的 `projectIgnorePaths`，它并不是强制执行的 CI/PR 合并门禁。`.github/workflows` 中没有任何工作流、`package.json` 中没有任何脚本，并且 `Makefile` 中也没有任何目标会调用 Socket.dev。

已发布的 `omniroute` npm 构件包含 Next.js `output: "standalone"` 构建，这意味着每个路由处理程序——包括已记录的特权功能（MITM、Zed 导入、Cloud Sync、嵌入式服务管理器）——最终都会包含在 `.next/server/*.js` 压缩代码块中。启发式供应链扫描器经常会将这些代码块与恶意软件特征进行模式匹配。

我们使用的扫描器配置位于仓库根目录的 [`socket.yml`](../../../socket.yml) 中（Socket.dev GitHub App 格式 v2——参见
<https://docs.socket.dev/docs/socket-yml>）。它明确排除了不会随包发布的目录（`tests/`、`_tasks/`、`_references/`、`_ideia/`、
`_mono_repo/`、`docs/` 等），因此扫描器只会报告实际会触达已发布版本用户的代码路径——扫描本身由读取该文件的 Socket GitHub App 驱动，而不是由此仓库中的工作流驱动。

对于每个发现项类别，我们都维护了逐项维护者声明：

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  逐项映射：源文件 ↔ 被标记的代码块 ↔ 行为 ↔ v3.8.6 中应用的缓解措施。
- 每个被标记函数处的源码内 `SECURITY-AUDITOR-NOTE:` 块都会指向同一文档。

对于其流水线无法放宽该警报的用户：请使用
`OMNIROUTE_BUILD_PROFILE=minimal npm run build` 进行构建。这会将四个敏感模块替换为在运行时返回 HTTP 503 `feature-disabled` 的存根，因此特权代码路径在物理上不会出现在构建包中。
有关发布流程，请参阅 [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)。

## 参考资料

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — 授权流水线
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — 防护栏框架
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — 审计日志与保留策略
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — 公共上游凭据的**强制性**模式
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — 错误响应的**强制性**模式
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — 供应链扫描器发现项的维护者声明
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — 断路器 + 冷却 + 锁定
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS 指纹识别（法律/伦理声明）
- [`CLAUDE.md`](CLAUDE.md) — AI 代理的硬性规则
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — 精选的默认安全库

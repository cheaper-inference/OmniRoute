# CLI Machine-ID Token (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## 概述

OmniRoute CLI 命令通过本地管理 API 进行身份验证，使用通过
`x-omniroute-cli-token` 请求标头发送的
`HMAC-SHA256(machine-id, salt)` 令牌。

这样，CLI 子命令（`omniroute status`、`omniroute providers` 等）
便可调用管理端点，而无需用户在每次调用时提供 JWT 或密码。

## 它是如何运作的

1. `getMachineTokenSync()`通过`node-machine-id`读取硬件机器ID （失败时返回到空字符串，禁用CLI身份验证）。
2. 它计算`HMAC-SHA256(machine_id, salt)`并返回完整的 64 字符十六进制摘要—这是与该机器绑定的确定性、不可逆令牌。
3. CLI仅将令牌作为`x-omniroute-cli-token`发送到本机的服务器：该服务器的端口上的环回URL （`localhost`、 `127.0.0.0/8`或环回IPv6）。这些是`PORT` （未设置时为 20128）、 `DASHBOARD_PORT`和`API_PORT`中的端口，以及正在运行的服务器在`<DATA_DIR>/server/.ports/`中写入的端口。另一个程序可以在任何其他端口上应答，因此请使用API密钥或上下文。您在`OMNIROUTE_CLI_TOKEN`中设置的令牌将转到任何环回URL。携带令牌的请求使用`redirect: error`，因此本地重定向无法将其转发到另一个源。远程上下文使用范围访问令牌代替。如果派生不可用，则CLI会忽略标头，并且`omniroute doctor`会报告失败，而不是将空令牌视为有效。
4. 服务器 (`src/server/authz/policies/management.ts`) 使用相同的盐重新计算预期令牌，并通过`timingSafeEqual`进行比较，以防止基于时间的提取。

## 安全属性

| 财产                            | 细节                                                                                                            |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **仅环回**                      | 仅当服务器的可信对等位置标记（源自真实的TCP对等地址）表示环回时才接受。客户端控制的`Host`标头永远不受本地信任。 |
| **恒定时间比较**                | `crypto.timingSafeEqual`防止定时攻击。                                                                          |
| **不可逆**                      | HMAC输出无法恢复机器 ID。                                                                                       |
| **在`always` -protected路线上** | 与其他管理路由一样，已接受：在`isAlwaysProtectedPath()`之前检查令牌，这仅在禁用登录时锁定这些路由。             |
| **不可出口**                    | 令牌永远不会写入磁盘或记录。                                                                                    |

## 默认盐值（每次安装时随机生成）

当未设置 `OMNIROUTE_CLI_SALT` 时，盐值是一个随机生成的 64 字符十六进制字符串，仅生成一次并持久化到 `<DATA_DIR>/cli-token-salt.json`（权限模式为 `0600`）——而不是使用已签入代码库的字面量 `omniroute-cli-auth-v1`。`src/lib/machineToken.ts` 中的 `getActiveSalt()` 及其在 `bin/cli/utils/cliToken.mjs` 中的对应实现都会读取同一文件，因此服务器和此安装中的每次 CLI 调用最终都会使用相同的值；仅当尚无法获取持久化盐值或环境变量盐值时（例如，仅全新安装了 CLI，且服务器从未运行过），才会使用已签入代码库的字面量作为最后的回退方案。此项改动修复了旧版固定字面量默认值的一个弱点：`/etc/machine-id` 通常可由所有用户读取，因此，任何本地用户原本都可以为每个从未设置 `OMNIROUTE_CLI_SALT` 的安装推导出相同的令牌。

如果无法读取或创建盐值，服务器和 CLI 都会在使用该兼容性回退值之前，每个进程发出一次警告。警告中不包含盐值、令牌、文件系统路径或原始错误。请恢复对 `DATA_DIR` 的访问权限或设置 `OMNIROUTE_CLI_SALT`，然后重启受影响的进程。该警告会使故障变得可见；它不会使公开的回退盐值变为私密，也不会禁用 CLI 身份验证。现有的有效持久化盐值和显式环境变量覆盖将继续保留其原有的令牌值。

## 盐轮换

设置 `OMNIROUTE_CLI_SALT` 即可在不更改代码的情况下轮换派生令牌——它的优先级始终高于持久化的每次安装盐值。轮换后，此计算机上的所有 CLI 进程都会自动使用新令牌。这在进程列表泄露、可能暴露了之前的派生值后非常有用。

```bash
# 持久轮换（添加到 shell 配置文件）
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# 验证新令牌是否已在使用
omniroute status
```

## 旧格式（SHA-256，32 字符）——仍然接受

在采用上述 HMAC 格式之前，CLI 在 `bin/cli/utils/cliToken.mjs` 中通过 `SHA-256(machineId + salt).hex[0..32]`（32 字符前缀）派生令牌（对应 `src/lib/machineToken.ts` 中的 `getLegacyCliTokenSync`）。

为了向后兼容，服务器接受**两种**格式：验证器构建 `expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]`，并使用 `timingSafeEqual` 将传入的请求头与每个令牌进行比较（`src/server/authz/policies/management.ts` 和 `src/lib/middleware/cliTokenAuth.ts`）。因此，只要令牌与 64 字符的 HMAC 摘要或 32 字符的旧版 SHA-256 前缀中的**任意一种**匹配，该令牌即为有效。

**选择退出：**设置 `OMNIROUTE_DISABLE_CLI_TOKEN=true`（通过环境变量或 `.env`）可完全禁用 CLI 令牌机制；此后所有访问都需要显式 API 密钥。对于多用户主机，建议这样做，因为 `machine-id` 是每台设备唯一的（而非每个用户唯一），同一主机上的其他用户可能会计算出相同的令牌。

## 文件

| 文件                                      | 目的                              |
| ----------------------------------------- | --------------------------------- |
| `src/lib/machineToken.ts`                 | 代币衍生（`getMachineTokenSync`） |
| `bin/cli/utils/cliToken.mjs`              | 相同派生的 CLI 端镜像             |
| `<DATA_DIR>/cli-token-salt.json`          | 每次安装时保留随机盐              |
| `<DATA_DIR>/server/.ports/`               | 正在运行的服务器的 pid 和端口     |
| `src/lib/runtime/serverPortsFile.ts`      | 将文件写入`server/.ports/`中      |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER`常数            |
| `src/server/authz/policies/management.ts` | 服务器端验证                      |
| `src/server/authz/routeGuard.ts`          | 环回主机检查 (`isLoopbackHost`)   |

## 另请参阅

- `docs/security/ROUTE_GUARD_TIERS.md` — 路由保护层级
- `docs/architecture/AUTHZ_GUIDE.md` — 完整的授权流程

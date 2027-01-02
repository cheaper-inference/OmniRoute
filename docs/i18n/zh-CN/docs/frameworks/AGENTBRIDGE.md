# AgentBridge (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge是OmniRoute的MITM （中间人）代理。它拦截来自IDE AI代理的HTTPS流量，将其记录在流量检查器中，并通过OmniRoute的路由引擎发送具有模型映射的请求。模型映射适用于Antigravity、 GitHub Copilot、 GHE Copilot、 OpenAI Codex、 Claude Code和开放代码。对于Kiro， AgentBridge只拦截`api.anthropic.com`，而不拦截Kiro发布的主机。 Cursor和Zed仅被捕获，Trae仍在调查中。 §4 包含每个代理的详细信息。

**仪表板位置：** `/dashboard/tools/agent-bridge`**侧边栏组：**工具（云代理之后）**参见：** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) —实时监控所有拦截的流量； `docs/security/MITM-TPROXY-DECRYPT.md` (git; 未编译成`/docs`) —由`/api/tools/agent-bridge/tproxy`路由驱动的Linux TPROXY透明解密捕获模式。

---

## §1 概述

### AgentBridge是什么？

当IDE代理（例如GitHub Copilot、 Cursor、 Claude Code）进行API调用时，它直接连接到上游AI提供程序（OpenAI、 Anthropic等）。 AgentBridge在TLS级别—透明地拦截该连接，无需更改任何代理配置。模型已保存映射的请求将发送至OmniRoute；任何其他请求均不变地继续向原始提供者提出。

这意味着您可以：

- **将代理重新路由到另一个提供者**（对于支持映射的代理，请参阅§4）： Copilot要求OpenAI模型吗？将其发送到Anthropic Claude、 Gemini或OmniRoute的 590 个提供者中的任何一个。
- **应用模型映射**： `gemini-3-flash` → `claude-sonnet-4.7`，无需更换代理。
- **观察所有代理流量**：每个拦截的请求都会发布到[Traffic Inspector](./TRAFFIC_INSPECTOR.md)。
- **应用OmniRoute弹性**：组合路由、断路器、回退和成本跟踪也适用于映射的请求。

### 定位与市场

| 特征           | 9路由器 | 反API | llm拦截器 | **OmniRoute AgentBridge** |
| -------------- | :-----: | :---: | :-------: | :-----------------------: |
| Antigravity    |    ✓    |   ✓   |     —     |             ✓             |
| GitHub Copilot |    ✓    |   ✓   |     —     |             ✓             |
| Kiro (AWS)     |    ✓    |   ✓   |     —     |       有限（见§4）        |
| OpenAI Codex   |    —    |   ✓   |     —     |             ✓             |
| Cursor IDE     |    ✓    |   ✓   |     —     |          仅捕获           |
| Zed实业        |    —    |   ✓   |     —     |          仅捕获           |
| Claude Code    |    —    |   —   |     ✓     |             ✓             |
| 开放代码       |    —    |   —   |     ✓     |             ✓             |
| 特雷           |    —    |   —   |     —     |          🔍调查           |
| 仪表板UI       |    ✓    |   ✗   |     ✗     |             ✓             |
| 交通督察       |    ✗    |   ✗   |     ✓     |             ✓             |
| OmniRoute路由  |    ✗    |   ✗   |     ✗     |             ✓             |
| 模型映射UI     |    ✗    |   ✗   |     ✗     |             ✓             |
| 绕过列表       |    ✗    |   ✗   |     ✓     |             ✓             |
| 上游CA证书     |    ✗    |   ✗   |     ✓     |             ✓             |

---

## §2 架构

### 2.1 组件概述

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 MITM服务器（`src/mitm/server.cjs`）

核心MITM服务器作为Node.js CJS子进程运行（以避免重写现有的CJS代码库）。它：

- 侦听端口 443（需要权限或`authbind`/`setcap`）
- 从OS接收CONNECT隧道（通过`/etc/hosts` DNS重定向）
- 生成由AgentBridge CA (`DATA_DIR/mitm/ca.crt`) 签名的 per-SNI TLS证书
- 通过`targets/index.ts`注册表通过主机标头解析目标代理
- 通过HTTP到`http://127.0.0.1:20128`调度到TypeScript处理程序层

`TARGET_HOSTS`是从`DATA_DIR/mitm/targets.json` （由`targets/index.ts`在启动时写入）加载的，允许动态更新而无需重新启动CJS服务器。

> **根 CA 模型 (#6684)。**上面的 per-SNI-cert-signed-by-a-CA 描述是#6684中添加的持久根 CA 模型（`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`，重用了已经在`src/mitm/tproxy/dynamicCert.ts`中为TPROXY证明的CA/leaf加密） —，它取代了磁盘上裸`server.crt`/`server.key`对指示的旧的单个静态自签名叶（`src/mitm/cert/generate.ts`，仍然仅限于反重力主机）。**迁移行为**：全新安装（没有先前的`server.crt`）会自动获取 root-CA 模型；已经信任旧静态叶子的安装会继续使用它，直到操作员设置`MITM_ROOT_CA_ENABLED=true`并重新启动桥（`src/mitm/cert/migration.ts`是纯决策函数—一个受信任的MITM CA，可以为叶子签名**任何**主机在本质上比旧的固定 SAN 叶子更强大，因此交换机对于已经受信任的安装永远不会保持沉默）。 CA证书安装到旧叶子使用的同一个`omniroute-mitm.crt`信任存储槽 (`cert/install.ts::installCaCert`) —不需要双重信任清理。

### 2.3 处理程序基础（`src/mitm/handlers/base.ts`）

所有代理处理程序都扩展`MitmHandlerBase`：

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

每个处理程序在代理之前调用`hookBufferStart()`，在完成时调用`hookBufferUpdate()`。这些将`InterceptedRequest`条目推送到`globalTrafficBuffer` （请参阅[Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4）。

### 2.4 目标注册表（`src/mitm/targets/`）

每个代理都有一个声明性目标文件：

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

注册表 (`targets/index.ts`) 导出`ALL_TARGETS`并在启动时发出`DATA_DIR/mitm/targets.json`。

### 2.5 直通和旁路列表（`src/mitm/passthrough.ts`）

**绕过列表**（首先检查，优先于目标匹配）：

- 默认模式：银行主机、 `.gov.`、 OAuth/SSO提供者（Okta、Auth0）等。
- 用户模式：存储在DB表`agent_bridge_bypass`中
- 绕过的主机接收透明TCP隧道— TLS是**从未解密**

**默认直通**（没有目标匹配并且不在旁路中）：

- 还接收TCP隧道—连接永远不会中断
- 防止AgentBridge中断一般系统HTTPS流量

路由优先级：

```
bypass list → target match → passthrough
```

### 2.6 上游CA证书（`src/mitm/upstreamTrust.ts`）

对于具有自定义CA企业网络环境：

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

设置后，使用额外的CA证书配置`undici`的全局调度程序，允许AgentBridge通过公司TLS终止代理到达上游提供者。

### 2.7 秘密屏蔽（`src/mitm/maskSecrets.ts`）

独立的洁净室扫描仪应用于请求正文和凭证标头**前**它们进入 Traffic Inspector 缓冲区或任何日志。它执行单次线性传递：

- `sk-` / `ak-` / `pk-`前缀标记 (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>`凭证，具有整体令牌优先级
- 通用长不透明标记（≥ 40 个字符），包括点和填充形式

`sanitizeHeaders()`小写保留名称，确定性地连接数组值，删除共享hop-by-hop/framing拒绝列表（包括代理身份验证），完全编辑`cookie`和`set-cookie`，并将凭证值委托给扫描器。

---

## §3 设置

### 3.1 Start/stop MITM服务器

在`/dashboard/tools/agent-bridge`使用AgentBridge服务器卡：

| 行动         | 描述                                                                                                                                                                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 启动服务器   | 在端口 443 上生成`src/mitm/server.cjs`。在 root-CA 模型下，它会在首次启动时创建`ca.crt`，并在 sudo 密码可用时信任活动证书                                                                                                                                   |
| 停止服务器   | 优雅地关闭子进程                                                                                                                                                                                                                                            |
| 重启服务器   | 停止+启动（获取目标更改和重新生成的证书）                                                                                                                                                                                                                   |
| 信任证书     | 将活动证书安装到OS信任存储中：根 CA 模型下的`DATA_DIR/mitm/ca.crt`，旧叶安装上的`DATA_DIR/mitm/server.crt`                                                                                                                                                  |
| 下载证书     | 下载用于手动安装的活动证书（旧叶安装上的`omniroute-mitm-ca.crt` = `ca.crt`或`omniroute-mitm.crt` = `server.crt` ）                                                                                                                                          |
| 重新生成证书 | 永远不要更改证书模型。 Legacy-leaf 安装：创建一个新的`server.crt`/`server.key` （重新启动服务器以提供服务）。 Root-CA 模型：轮换`ca.crt`/`ca.key`，在服务器运行时拒绝；受信任的旧CA首先不受信任（需要 sudo 密码），或者轮换中止。之后客户必须再次信任新的CA |

### 3.2 信任证书

AgentBridge CA证书必须被OS信任， IDEs才会接受MITM连接。

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS （钥匙扣）：**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows （certmgr）：**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

或者使用仪表板中的“信任证书”按钮（为您的OS运行适当的命令，如果需要，使用 sudo 提示符）。

#### 基于电子的IDEs忽略OS信任存储 (`NODE_EXTRA_CA_CERTS`)

一些IDEs —值得注意**Antigravity IDE** ，以及其他Electron / VS代码派生应用程序—捆绑自己的Node.js运行时**不咨询OS信托商店**对于出站`fetch` /HTTPS。对于IDE的本机来说，在OS/NSS级别信任CA就足够了**后端**（例如，使用OS CA捆绑包的 Go 语言服务器。据报道， macOS上的Antigravity 2.25.0 中的服务器拒绝操作系统信任的CA，请参阅§5 中的已知限制），但是**Electron前端**即使MITM日志显示后端的引导调用返回`200`， TLS —仍然会失败，因为应用程序正在_注销_或显示_“连接错误”_。需要两个步骤，并且都很重要：

1. 将运行时明确指向CA ：

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **从该 shell 启动IDE。**从桌面图标/Dock/开始菜单启动它**不是**继承 shell 导出，并且`~/.config/environment.d/*.conf`仅在全新的图形登录后应用。完全退出IDE第一次— Electron的单例锁意味着第二次启动仅关注现有进程，而忽略新环境。

上面的操作系统信任+ NSS步骤仍然是必要的（某些身份验证流程使用的 Chromium 网络堆栈读取每个用户的NSS存储，并且有自己的`*.googleapis.com`静态引脚，本地可信CA会覆盖该引脚）。 `NODE_EXTRA_CA_CERTS`覆盖了其上的 Node `fetch`路径。

### 3.3 DNS路由

对于您要拦截的每个代理，其API主机必须解析为`127.0.0.1`。当您在设置向导中切换代理的DNS时， AgentBridge会自动管理`/etc/hosts`条目。

GitHub Copilot的`/etc/hosts`条目示例：

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 模型映射

使用每个代理卡中的模型映射表来定义源→目标映射：

| 源模型（代理本机） | 目标模型（OmniRoute） |
| ------------------ | --------------------- |
| `gpt-4o`           | `claude-sonnet-4.7`   |
| `*` （通配符）     | `claude-haiku-4.7`    |

通配符`*`将任何无法识别的模型映射到指定的目标。保留在`agent_bridge_mappings`表中。

代理仅将映射应用于`src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`) 中列出的路径（作为整个路径进行比较）。 Antigravity是例外：包含`:generateContent`或`:streamGenerateContent`的任何路径都匹配。任何其他请求都会原封不动地发送给代理自己的提供者。代理标记**仅捕获**§4 中没有这样的路径：它们的请求出现在流量检查器中，但映射对它们没有影响。

对于Antigravity，此处保存的映射优先于CLI代码页或模型同步为同一模型存储的映射，并且此处保存的`*`优先于它们中的任何映射。在CLI代码页上设置的推理工作仍然适用，直到再次保存Antigravity卡的映射。

> **提示—发现代理的真实模型IDs。** IDE可能会发送与其UI标签不同并且在主要版本之间发生变化的模型名称。例如**Antigravity 2**通过线路—发送`gemini-3.1-pro-low`、 `gemini-pro-agent`和`gemini-3.1-flash-lite`，而不是旧文档中显示的`gemini-2.5-pro`。发送一场没有匹配映射的聊天： MITM记录确切的传入`model:`并传递请求。映射该文字值，然后拦截下一个请求并将其路由到您的目标。

### 3.5 风险提示

AgentBridge拦截IDE用于向上游提供者进行身份验证的凭据（OAuth令牌、 API密钥）。这些都是**记录前屏蔽**（参见§2.7）但对OmniRoute的MITM层可见。每个代理的首次激活都会显示可忽略的风险通知模式。

### 3.6 维护与诊断

仪表板暴露了一个**维护与诊断**卡（`AgentBridgeMaintenanceCard`，在`src/app/(dashboard)/dashboard/tools/agent-bridge/components/`中），显示以前没有UI可操作MITM路线。它的副标题：_“自测试捕获管道，撤消剩余的系统状态，并在机器之间移动您的设置。”_卡客户端助手位于`src/lib/inspector/agentBridgeMaintenanceApi.ts`中。

| 按钮         | 路线                                   | 它的作用                                                                                                             |
| ------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **诊断**     | `GET /api/tools/agent-bridge/diagnose` | 运行捕获管道自检并显示每次检查报告（✓/✗ +修复提示）。                                                                |
| **维修**     | `POST /api/tools/agent-bridge/repair`  | 撤消崩溃或SIGKILL留下的孤立MITM系统状态（DNS欺骗条目、根CA、系统代理）。当状态干净时，幂等—报告“Nothing to Repair”。 |
| **删除CA**   | `DELETE /api/tools/agent-bridge/cert`  | 取消信任MITM根CA并将其从OS信任存储中删除（显式、幂等）。仅当CA当前受信任时显示；需要内联“删除CA？”确认。             |
| **导出配置** | `GET /api/tools/agent-bridge/config`   | 下载可移植配置JSON （参见第 3.7 节）。                                                                               |
| **导入配置** | `POST /api/tools/agent-bridge/config`  | 上传先前导出的配置JSON （请参阅第 3.7 节）。                                                                         |

每个代理卡也有自己的**恢复默认值**按钮 (`POST /api/tools/agent-bridge/agents/{id}/reset`) —一键式、每个代理撤消，仅取消欺骗该代理的主机，清除其保存的模型映射，并重置其`dns_enabled`/`setup_completed`状态，以便IDE在完全重新启动后再次与真正的上游对话。确实如此**不是**触摸共享MITM服务器或根CA （其他代理可能仍依赖于它们） —那些通过服务器卡和**删除CA**上面的动作。在Windows上，它也会尽力运行`ipconfig /flushdns`，因为Windows DNS客户端会缓存主机文件条目，否则不会丢弃刚刚删除的欺骗内容。

**诊断检查**（ `src/mitm/inspector/diagnostics.ts`中的`summarizeDiagnostics()` ）。该路径对每个路径运行有效的探测，并将布尔值输入纯摘要器；返回单个`healthy`判决以及每次失败的提示：

| 检查姓名           | 它验证什么                              | 失败提示                                                                                    |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| `server-running`   | MITM服务器进程处于活动状态              | “ MITM服务器未运行。从AgentBridge选项卡启动它。”                                            |
| `server-reachable` | MITM服务器接受其端口上的连接（TCP探针） | “ MITM服务器不接受其端口上的连接。请检查该端口是否空闲以及您是否有绑定它的权限。”           |
| `cert-exists`      | MITM证书已在磁盘上生成                  | “尚未生成MITM证书。请从AgentBridge选项卡生成一个。”                                         |
| `cert-trusted`     | MITM根CA位于OS信任存储中                | “ MITM根CA不受OS存储信任，因此TLS拦截将失败。信任AgentBridge选项卡中的证书。”               |
| `dns-configured`   | 目标主机名在`/etc/hosts`中被欺骗        | “目标主机名在/etc/hosts中不会被欺骗，因此流量永远不会到达代理。为您想要捕获的代理启用DNS。” |

**孤儿州旗帜：**当页面检测到崩溃留下的状态（DNS spoof / CA / 系统代理）时，该卡会显示琥珀色横幅— *“上一个会话留下系统状态（DNS spoof、 CA或系统代理）。运行修复以将其清理。”* —并突出显示**维修**按钮。 `Repair`是ProxyBridge的`--cleanup`标志的应用层类似物（它委托给`src/mitm/manager.ts`中的`repairMitm()` ）。

> MITM根CA保持安装在stop/start中以避免重复的 sudo 提示（与mitmproxy/Charles行为相同），因此删除它是一个显式的操作**删除CA**动作而不是停止时自动发生的事情。

### 3.7 便携式配置import/export

AgentBridge可以序列化**操作员可调**状态到版本化的JSON blob 中，以便可以跨机器复制设置。序列化器是`src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`)，由`AgentBridgeConfigSchema`验证。

导出正好包含三部分（内置默认值是故意的**NOT**导出，因此导入永远不会重复或对抗它们）：

| 场地             | 来源                                            | 笔记                                                          |
| ---------------- | ----------------------------------------------- | ------------------------------------------------------------- |
| `bypassPatterns` | 用户定义的旁路模式 (`agent_bridge_bypass`)      | 排除默认bank/gov/okta模式                                     |
| `customHosts`    | 流量检查器自定义主机 (`inspector_custom_hosts`) | 每个： `{ host, kind: "llm"\|"app"\|"custom", label? }`       |
| `agentMappings`  | 每个代理模型映射 (`agent_bridge_mappings`)      | `{ [agentId]: [{ source, target }] }`适用于每个具有映射的代理 |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**导入行为**(`POST /api/tools/agent-bridge/config`)：绕过模式和每个代理映射**替换批发**;添加自定义主机**幂等地**（`INSERT OR IGNORE`）。 `400`会拒绝为一个代理多次映射同一模型的文件，并且不会存储任何内容。响应报告了每种应用的数量：

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

什么是**NOT**在配置中：服务器运行状态、证书路径、每个代理DNS状态、上游CA路径和TPROXY设置—这些是host/runtime状态，而不是可移植首选项。

---

## §4 每个代理参考

| #   | 代理人             | 地位       | 主机被拦截                                                         | 模型映射适用于                                                              | 认证类型       |
| --- | ------------------ | ---------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**    | ✅         | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth |
| 2   | **Kiro (AWS)**     | 有限 (1)   | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅         | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth   |
| 4   | **OpenAI Codex**   | 支持✅ (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI键       |
| 5   | **Cursor IDE**     | 仅捕获 (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth   |
| 6   | **Zed实业**        | 仅捕获 (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth      |
| 7   | **Claude Code**    | ✅ (1)     | `api.anthropic.com` （选择加入）                                   | `/v1/messages`                                                              | Anthropic键    |
| 8   | **开放代码**       | ✅         | `opencode.ai`                                                      | `/zen/v1`和`/zen/go/v1`下的`/chat/completions`、 `/responses`、 `/messages` | API键          |
| 9   | **特雷**           | 🔍调查     | TBD —参见§8                                                        | —                                                                           | TBD            |
| 10  | **GHE Copilot**    | ✅ (5)     | 您的GHE Copilot连接的主机                                          | 与GitHub Copilot相同的路径                                                  | GitHub OAuth   |

通过使用假服务器而不是代理自己的应用程序通过代理发送每条路径来检查映射列。

1. Kiro和Claude Code共享`api.anthropic.com`。 `User-Agent`以`claude-cli/`或`claude-code/`开头的请求属于Claude Code；对该主机的任何其他请求都属于Kiro。虽然Claude Code卡没有与目标的映射， Claude Code使用Kiro卡的映射，因此为Claude Code停止它们需要清除两张卡。 Kiro自己的[防火墙文档](https://kiro.dev/docs/privacy-and-security/firewalls/)没有列出`api.anthropic.com`；它列出了`runtime.<region>.kiro.dev`和`q.<region>.amazonaws.com`， AgentBridge不会拦截。
2. 仅HTTP请求。 Codex首先尝试WebSocket ；代理使用`426`拒绝它，然后Codex使用HTTP进行会话（在Codex 0.180.0 的源代码中读取）。扩展超过 16 MiB zstd 主体不会被映射。
3. The Cursor IDE talks to `api2.cursor.sh` over Connect/gRPC protobuf, which the proxy does not read.
4. OmniRoute自己的Zed提供程序调用`cloud.zed.dev`， AgentBridge不会拦截。
5. **启动DNS**不会将这些主机添加到`/etc/hosts`，因为代理没有固定主机。自己添加条目。

### 设置向导步骤（每个代理）

每个代理卡都有一个 3 步设置向导：

1. **验证先决条件**—服务器正在运行吗？证书可信吗？ IDE已安装（自动检测）？
2. **启用DNS** —添加`/etc/hosts`条目（需要 sudo）。准确显示将添加哪些行。
3. **地图模型**—可选型号映射表。接受通配符。

### 代理检测

对于代理 1-8， AgentBridge尝试自动检测IDE安装：

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

检测使用特定于操作系统的路径和二进制检查（例如， `code --list-extensions | grep github.copilot`用于Copilot， `~/.config/antigravity/`用于Antigravity）。

---

## §5 安全

### 应用硬性规则

| 规则                              | 应用                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | 所有处理程序错误在响应或进入缓冲区之前都会被清除                                   |
| **#13** Shell 环境传递            | `/etc/hosts`编辑使用`env`选项—无路径字符串插值                                     |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/`是LOCAL_ONLY + SPAWN_CAPABLE —在身份验证之前强制执行环回 |

### 绕过敏感主机列表

绕过列表可确保金融机构、 OAuth/SSO提供者和其他敏感主机**从未解密**。他们的TLS流量作为透明的TCP隧道— OmniRoute永远不会看到明文。

默认绕过模式包括：

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`、 `*.icloud.com` （苹果系统服务）

用户添加的旁路模式存储在`agent_bridge_bypass`表中，并优先于所有内容。

### 秘密掩蔽

应用`src/mitm/maskSecrets.ts`中的`maskSecrets()` ：

- 在`TrafficBuffer.push()`之前的每个请求正文上
- 在记录或广播之前的每个标头上

模式： `sk-`/`ak-`/`pk-`前缀标记、 `Bearer`标记和通用标记≥ 40 个字符。

### 上游CA证书

设置`AGENTBRIDGE_UPSTREAM_CA_CERT`时，启动时读取该文件。如果路径存在但文件不可读， AgentBridge会记录一个明确的错误并拒绝启动（防止企业环境中出现无提示的TLS故障）。

### 已知的限制

- **端口 443 需要权限**：在Linux上， AgentBridge需要 Node 二进制文件上的`setcap 'cap_net_bind_service=+ep'`，或通过`authbind`运行。设置向导显示操作系统特定的说明。
- **需要重新启动IDE** ： DNS重定向后，必须重新启动IDE才能使新的主机解析生效。
- **硬编码的OAuth令牌**：某些代理（Kiro、 Antigravity）在本地存储OAuth刷新令牌。这些对于AgentBridge —来说是透明的，它可以在每个请求中看到承载令牌，该令牌在记录之前被屏蔽。
- **Electron前端需要`NODE_EXTRA_CA_CERTS`** ：前端在捆绑的Node/Electron运行时上运行的IDEs会忽略OS/NSS信任存储，并且必须从设置了`NODE_EXTRA_CA_CERTS` shell 启动（请参阅第 3.2 节）。缺失时的症状： IDE后端进行身份验证（MITM显示`200`），但UI保持注销状态。
- **macOS上的Antigravity 2.25.0 ：语言服务器不接受桥CA** ：在Antigravity 2.25.0 (#18016) 的报告中，Go `language_server`因`x509: certificate signed by unknown authority`失败，而`security verify-cert`和`curl`在同一台机器上接受桥接证书。该二进制文件带有嵌入的Google根列表，并且没有自定义根的标志。它的字符串命名了一个`ca_cert_path`字段，但没有找到任何设置它的内容。没有已知的支持方式让该构建接受桥接CA，因此AgentBridge无法拦截它。其他Antigravity版本和其他平台未检查。
- **映射无法以OmniRoute在代理自己的主机上到达的提供者为目标**：例如，当OmniRoute在DNS被重定向的机器上运行时， Codex映射到`codex/`模型（`chatgpt.com`）。 OmniRoute自己的请求然后返回到代理。它在证书上失败。如果OmniRoute启动时`NODE_EXTRA_CA_CERTS`指向桥CA，则请求将通过，或者当OmniRoute请求的模型也被映射时，请求将不断重复。映射到另一台主机上的提供者。
- **同一IDE的多次安装是独立的**：系统安装（例如`/usr/share/antigravity/antigravity`）和用户本地“完整”安装（例如`~/AntigravityIDE_Full/antigravity-ide`）是单独的进程，具有自己的运行时—每个进程都必须使用注入的CA重新启动。在重新启动之前，通过二进制路径识别正在运行的程序。
- **身份由代理的系统提示符设置，而不是路由模型**：当您将代理的模型重新映射到不同的提供者时，回复仍然声明代理的本机身份（例如Antigravity回答“我由Gemini提供支持”），因为IDE会将其注入系统提示符中。确认`call_logs` / `proxy_logs` （`provider`、 `model`、 `target_format`）中的真实后端，而不是通过询问模型是谁。

---

## §6 故障排除

### 443端口冲突

如果另一个进程已经在监听端口 443（Web 服务器、 VPN等）：

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

或者将其他服务移至不同的端口。 AgentBridge本身无法移动： DNS重定向将代理的主机发送到`127.0.0.1` `MITM_LOCAL_PORT` OmniRoute更改这一点。

### 证书不受信任

如果启动AgentBridge后IDE显示TLS错误：

1. 验证是否安装了证书： `security find-certificate -c "OmniRoute AgentBridge"` (macOS) 或`certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. 一些应用程序维护自己的信任存储（Firefox、Chrome on Linux）。再次运行“Trust Cert”并检查NSS/Firefox-specific证书存储。
3. 信任—后重新启动IDE正在进行的TLS会话使用旧的信任状态。

### 尽管有受信任的CA，但IDE已注销/“连接错误”

症状：重定向DNS并信任CA后，打开基于 Electron 的IDE （例如Antigravity）**注销**或显示authentication/connection错误，但MITM日志显示引导调用（`loadCodeAssist`、 `fetchAvailableModels`等）返回`200`。

原因： IDE的**捆绑的Node/Electron运行时忽略OS信任存储**。本机后端（Go 语言服务器）信任OS CA并进行身份验证，但Electron前端不信任—因此UI认为它已离线。

如果语言服务器日志（`~/Library/Logs/Antigravity/language_server.log` on macOS）显示`x509: certificate signed by unknown authority`，则后端本身拒绝CA并且以下修复不适用。请参阅第 5 节中的已知限制。

修复（两个步骤）：导出`NODE_EXTRA_CA_CERTS=<ca.crt>`**并从该 shell 重新启动IDE** ，而不是来自桌面图标。完全退出IDE第一次— Electron的单例锁意味着第二次启动仅关注现有进程，而忽略新环境。参见第 3.2 节。这镜像了一个开放的上游报告，其中独立代理通过MITM工作，但IDE变体在相同的设置下失败。

### DNS未传播

检查`/etc/hosts`是否已更新：

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

刷新DNS缓存：

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### 未检测到IDE

自动检测使用通用安装路径。如果检测失败但IDE已安装：

- 检查IDE二进制文件是否位于非标准位置
- 安装向导仍然有效—检测失败只是意味着徽章不会显示安装路径

### 处理程序错误（上游获取失败）

如果AgentBridge拦截但所有请求都失败：

1. 验证`/dashboard/providers`上至少连接了一个提供者
2. 检查OmniRoute服务器日志： `APP_LOG_LEVEL=debug` in `.env`
3. 验证`OMNIROUTE_BASE_URL`指向正确的路由器端点（默认值： `http://127.0.0.1:20128`）

---

## §7 API参考

所有路由都是`LOCAL_ONLY` （仅环回，在身份验证之前强制执行）和`SPAWN_CAPABLE`。参见`src/server/authz/routeGuard.ts`。

基本路径： `/api/tools/agent-bridge/`

| 方法                | 小路                                           | 描述                                                                                              |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | 全局服务器状态+每个代理detection/status                                                           |
| GET                 | `/api/tools/agent-bridge/agents`               | 列出已注册的代理（ID、名称、主机、生存能力、状态）                                                |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | 一个代理的状态（目标配置+检测+存储状态）                                                          |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | 更新代理的`setup_completed`                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | 运行代理检测探针（`installed`、 `version?`、 `path?`）                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS代理 (`{enabled: boolean}`)                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 代理的模型映射                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | 替换模型映射                                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | 恢复默认值：取消欺骗该代理的DNS，清除其映射，重置其状态（参见§3.6）                               |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart服务器（`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`） |
| GET                 | `/api/tools/agent-bridge/cert`                 | 证书状态（`exists`、 `trusted`、 `path`）                                                         |
| POST                | `/api/tools/agent-bridge/cert`                 | 信任（安装） MITM root CA                                                                         |
| DELETE              | `/api/tools/agent-bridge/cert`                 | 不信任（删除） MITM根CA —幂等（参见§3.6）                                                         |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | 重新生成活动证书而不更改证书模型（旧叶或根 CA 轮换—请参阅第 3.1 节）                              |
| GET                 | `/api/tools/agent-bridge/cert/download`        | 流式传输活动PEM证书以供下载（根 CA 模型下的`ca.crt`，旧叶安装上的`server.crt` ）                  |
| GET                 | `/api/tools/agent-bridge/bypass`               | 列出绕过模式 (`default` + `user`)                                                                 |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | 批量替换用户定义的旁路模式；服务器启动时读取它们                                                  |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | 删除单个用户定义的绕过模式                                                                        |
| GET                 | `/api/tools/agent-bridge/diagnose`             | 捕获管道自测试（参见§3.6）                                                                        |
| POST                | `/api/tools/agent-bridge/repair`               | 撤消孤立的MITM系统状态（参见§3.6）                                                                |
| GET                 | `/api/tools/agent-bridge/config`               | 导出可移植配置JSON （参见§3.7）                                                                   |
| POST                | `/api/tools/agent-bridge/config`               | 导入可移植配置JSON （参见§3.7）                                                                   |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | 获取配置的上游CA路径                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | 验证+持续上游CA路径                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | 仅验证（空运行）上游CA路径—不持久                                                                 |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY透明解密捕获模式—参见`docs/security/MITM-TPROXY-DECRYPT.md` （git；未编译到`/docs`中）      |

完整的OpenAPI模式： `docs/openapi.yaml` →标签`AgentBridge`。

---

## §8 路线图

### 特雷调查

Trae 是一个相对较新的AI编码助手。在实现处理程序之前：

1. 识别VS Code / JetBrains市场中的binary/extension或作为独立应用程序
2. 使用 mitmproxy 捕获流量以发现API主机和端点形状
3. 确定认证机制
4. 基于TOS和API可发现性评估go/no-go

在调查完成之前，仪表板中的 Trae 卡会显示“正在调查”徽章以及“报告可行性”链接。 `src/mitm/handlers/trae.ts`处的处理程序存根抛出结构化`Not yet implemented`错误。

### 积压代理（MITM需要—没有自定义基础URL支持）

以下工具当前版本不支持自定义基础URLs ，这使得MITM成为唯一的拦截路径。可行性评估正在进行中：

- **Windsurf** (Codeium/Cognition)
- **放大器**（来源图）
- **Amazon Q / Kiro CLI** （AWS基岩—与Kiro IDE分开）
- **协同办公**（Anthropic桌面）

注意： GitHub Copilot CLI ≥ v1.0.19 支持`COPILOT_PROVIDER_BASE_URL` —使用直接配置而不是该工具的MITM 。

# ACP registry and registered CLI launchers (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute 将 **CLI 发现**、**原生 Agent Client Protocol** 和
**旧版 stdio 适配器**区分开来。发现已安装的二进制文件并不能证明其
身份验证、模型兼容性或处理提示词的就绪状态。

仪表板使用 `GET /api/acp/agents` 和 `POST /api/acp/agents` 进行清单管理
和自定义智能体注册。这些是仅限本地使用的管理路由，并非用于生成进程
或提交提示词的公共 API。内部 `AcpManager` 不会自动成为 HTTP 提供者的后备方案。

## 注册合同

`config/cli-tools-manifest.json`是内置启动二进制文件、参数和后端模式的真实来源。注册表从该清单中得出其定义。检测结果缓存 60 秒。

- `acp`： Gemini合约推出`gemini --acp`。单独的Antigravity CLI条目 (`agy`) 探测`agy --version`并启动`agy acp`。两者都通过官方TypeScript SDK使用换行符分隔的ACP JSON-RPC。
- `stdio-adapter`：其他注册合约保留旧版换行输入、stdout 输出适配器。两秒的输出空闲期结束其响应。这个适配器可以**不是**验证ACP对这些CLIs的本机支持。

请参阅[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/)和[Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/)的官方启动文档。客户端使用[官方的ACP SDK](https://github.com/agentclientprotocol/typescript-sdk)进行初始化、会话创建、提示请求、通知和取消。

自定义代理定义仍然由管理员控制的启动合同。注册二进制文件和参数授予处理服务器用户的本地执行权限；注册不是沙箱。版本探测器仅接受已注册的可执行文件和已识别的版本标志。

## 内部启动API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)`解析注册定义中的可执行文件和参数，并接受`cwd`和`env`作为其启动选项。可信应用程序代码可以通过`httpMcpServers`传递单独的第三个参数以及本机会话的工具更新回调。默认授权为空。代理必须在收到`session/new`中的任何服务器描述符之前通告HTTP MCP支持。管理器在启动时捕获授权并使用相同的值来创建会话。 Antigravity的启动使用`--process-per-session`来获得此类资助。

子进程继承与CLI启动器相同的操作系统、终端、区域设置和证书允许列表。 Server/provider机密不是从父环境复制的。所选CLI所需的凭据必须显式传递或通过该CLI自己的本地身份验证提供。子进程仍然具有本地用户的文件系统权限，并且可以读取自己的配置。

## 本机生命周期和限制

1. 生成已注册的二进制文件，初始化ACP，并创建一个以所选工作目录为根的会话。初始化有十秒的限制。
2. 仅提交该会话的提示并收集文本通知。 `sendPromptResult`返回捕获的文本以及本机提示RPC响应中报告的原因。 `sendPrompt`返回任一后端的文本。
3. 使用一个提示期限，包括任何未完成的初始化；默认值为 120 秒。同一进程中的并发提示将被拒绝。
4. 在本机超时时，尝试`session/cancel`并终止进程。有界的 100 毫秒窗口让通知在终止前刷新。
5. 当初始化失败、连接关闭、进程退出或调用者终止进程时，关闭传输状态并删除会话。

工具权限请求被拒绝。没有公布任何文件系统或终端客户端功能。这些限制不会对子二进制文件本身进行沙箱处理，也不会替换CLI自己的授权设置。

本机文本和旧版stdout/stderr都最多保留 1 个MiB字符，并保留最新的输出并带有截断通知。在SDK解析之前，单个本机线帧限制为 2 MiB字节。根据提示重置缓冲区。

`kill(sessionId)`发送SIGTERM，如果进程尚未退出，则在五秒后SIGKILL。传统的提示超时会释放侦听器和计时器，但使会话可用于另一个提示；完成后，调用者仍对`kill()`或`killAll()`负责。

## 活动及检查

管理器发出`stdout`、 `stderr`和`exit`，每个都带有`sessionId`。 `sessionError`报告已清理的传输错误。兼容性`error`事件仅在具有订阅者时才会发出，因此丢失的二进制文件不会导致未处理的EventEmitter错误。

可选工具更新回调观察原始会话当前回合的`tool_call`和`tool_call_update`通知。每个更新都带有工具调用ID，并且可能包括结果或错误数据。工作人员执行工具调用并直接接收其结果。将所有观察到的有效负载视为不可信数据。

- `getSession(sessionId)`返回托管会话或`undefined`。
- `getActiveSessions()`排除已停止或正在停止的会话。
- `sendInput(sessionId, input)`仅适用于实时旧版适配器；本机ACP拒绝原始输入以保护其 JSON-RPC 流。
- `killAll()`终止该实例管理的每个会话。

## 验证边界

确定性固件涵盖原生握手、文本输出、权限拒绝、取消、并发提示词、
初始化失败、进程退出、输出限制和密钥隔离。现有的旧版缓冲区/监听器
回归场景仍在覆盖范围内。这些测试无法证明 Gemini 实时登录或提供者推理成功；
这些功能需要在目标环境中单独进行已授权的冒烟测试。

## 相关文档

- [智能体协议](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI 启动契约](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI 工具](../reference/CLI-TOOLS.md)
- [A2A 服务器](./A2A-SERVER.md)
- [云端智能体](./CLOUD_AGENT.md)

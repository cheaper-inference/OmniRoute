# Providers — Claude Web (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web`通过经过身份验证的`claude.ai`浏览器会话发送 OpenAI 格式的聊天请求。执行器规范化提供的 cookie，解析一个经过身份验证的组织，准备会话状态，选择直接或浏览器传输，并严格转换上游SSE响应。编排在`open-sse/executors/claude-web.ts:320`中。

> **对 Web Cookie 提供者不熟悉？**
>
> 读**`docs/getting-started/WEB-COOKIE-GUIDE.md`**在遵循此特定于提供者的指南之前，请先了解一般设置过程、身份验证指南、限制和故障排除。

### 型号目录

提供者注册表公开了这四个静态模型IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`)：

| 型号ID                   | 显示名称                   |
| ------------------------ | -------------------------- |
| `claude-sonnet-5-5`      | Claude十四行诗 5.5（网络） |
| `claude-haiku-5-5`       | Claude俳句 5.5（网络）     |
| `claude-sonnet-5`        | Claude十四行诗 5（网络）   |
| `claude-3-opus-20240229` | Claude Opus 3（网络）      |

在将任何内容发送到`claude.ai`之前，任何其他型号的ID都会被拒绝并返回 400。

> **退役型号：**免费的 claude.ai 选择器不再提供`claude-sonnet-4-6` （它在 2026 年 12 月 7 日捕获中被列为退休，并于 2026 年 12 月 15 日删除），因此它不在注册表中。固定到`cw/claude-sonnet-4-6`请求现在返回 400；请改用列出的模型（默认为`claude-haiku-5-5` ）。

该提供程序未实现动态模型发现。上面的列表是运行时目录。

> [!WARNING]
> **Claude Web 是免费 claude.ai 用户访问Claude的一种方式，而不是付费用户的一种方式。**使用它的付费帐户很可能因违反服务条款而被永久禁止。因此，该提供者的模型列表仅包含免费帐户可以使用的模型，以及Claude Code 不提供的 Opus 3。**强烈建议付费用户使用Claude代码或Anthropic API代替**，除非他们需要 Opus 3。

### 凭证和组织决议

提供完整的`claude.ai` Cookie 标头或裸会话值。裸值标准化为`sessionKey`；如果提供其他 cookie，则予以保留。执行器通过`cookie`或`apiKey`接受 cookie，并从连接数据 (`open-sse/executors/claude-web.ts:72`) 中读取可选的`deviceId`和`orgId`值。

如果`orgId`不存在，则执行程序调用`GET https://claude.ai/api/organizations`并使用经过身份验证的Claude Web 会话 (`open-sse/executors/claude-web.ts:141`) 返回的第一个组织。当没有返回有效组织时，它会失败关闭，将拒绝的会话授权报告为 401，并将Cloudflare质询与身份验证失败区分开来。

### 会话操作

可选的顶级`claude_web`对象是严格的。未知字段将被拒绝。其接受的字段在`open-sse/executors/claude-web/session.ts:50`中定义：

| 场地                  | 意义                                         |
| --------------------- | -------------------------------------------- |
| `operation`           | 默认为`completion` ；使用`retry`进行重试回合 |
| `conversation_id`     | 针对现有对话的显式UUID                       |
| `parent_message_uuid` | 家长助理消息的显式UUID                       |
| `timezone`            | 有效的IANA时区名称                           |
| `locale`              | 结构有效的区域设置                           |
| `tool_states`         | 可选帐户工具状态数组，仅限 128 项            |

准备好的请求使用两个上游端点之一（`open-sse/executors/claude-web.ts:203`）：

- 新的或后续的轮次发布到`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`。
- 重试发布到`POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`。

新的回合包括`create_conversation_params`。缓存或显式链接的后续内容包括`parent_message_uuid`并省略`create_conversation_params`。重试需要对话和父消息状态，并且不发送提示（`open-sse/executors/claude-web/session.ts:254`）。新对话在`/new`处打开经过身份验证的UI ；缓存或显式链接的后续内容打开确切的对话页面（`open-sse/executors/claude-web/session.ts:324`）。

对话状态是一个内存中的缓存，由SHA-256帐户范围和规范的调用者记录作为键控。条目在 30 分钟后过期，缓存上限为 5,000 个条目 (`open-sse/executors/claude-web/session.ts:12`)。仅在严格流解析器观察到`message_stop`后才会提交状态；进程重新启动丢弃它。当缓存未命中时，多消息请求将被序列化为一个恢复提示，而不是默默地丢弃较早的消息。

区域设置和时区使用以下优先级：请求`claude_web`值、连接值、运行时值，然后请求`en-US` （区域设置）或`UTC` （时区 (`open-sse/executors/claude-web/session.ts:218`)）。

### 工具和请求负载

直接请求仅转换调用者提供的结构有效的OpenAI函数工具。没有捏造的静态默认工具列表（`open-sse/executors/claude-web/payload.ts:102`）。

相反，浏览器请求会捕获经过身份验证的UI请求并保留其帐户工具、工具状态和个性化样式。准备好的对话、模型、推理、提示和消息UUID字段仍会覆盖捕获的请求 (`open-sse/executors/claude-web/browserTransport.ts:175`)。浏览器模板的范围由帐户、组织、cookie、区域设置和时区的哈希确定，并在 30 分钟后过期（`open-sse/executors/claude-web/browserTransport.ts:11`、 `open-sse/executors/claude-web/browserTransport.ts:158`）。当直接请求没有调用者工具时，它可以重用该范围模板；显式调用者工具优先（`open-sse/executors/claude-web/browserTransport.ts:214`）。

### 交通选择

默认路径是`sendClaudeWebDirect()`，它使用配置的 Chrome 146 配置文件和提供的 cookie (`open-sse/services/claudeTlsClient.ts:23`) 调用`tlsFetchClaude()` 。它不会启动求解器或制造替代 cookie。

将`WEB_COOKIE_USE_BROWSER`设置为`1`、 `true`或`on`以使帐户范围的浏览器适配器成为主要传输。将`OMNIROUTE_BROWSER_POOL`设置为相同值之一，以允许识别的Cloudflare 403 质询从直接传输回退到浏览器适配器 (`open-sse/executors/claude-web.ts:195`)。其他HTTP故障不会触发该回退。

浏览器适配器将 cookie 保存在同一个池化Playwright上下文中，使用上述范围内的散列密钥，并从该上下文 (`open-sse/executors/claude-web/browserTransport.ts:444`) 发送完成。它从不将浏览器解析的 cookie 导出到直接TLS客户端。浏览器重试需要绑定到相同实际Playwright上下文 (`open-sse/executors/claude-web/browserTransport.ts:467`) 的未过期UI模板。浏览器响应读取在经过身份验证的页面中增量运行，尊重请求取消，并在超过 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) 时立即取消上游正文。

执行器将经过编辑的审计投影返回到共享请求记录器：组织、对话和消息UUIDs、提示文本、工具定义、cookie 和设备标识符被排除（`open-sse/executors/claude-web.ts:237`、 `open-sse/executors/claude-web.ts:252`）。传输异常还返回一般连接错误而不是抛出的消息。

### SSE行为

`createClaudeWebResponse()`处理LF或CRLF框架和多行`data:`字段。它将文本增量映射到`content`，将思维增量映射到`reasoning_content`，并将已知元数据事件映射到`claude_web`响应扩展。每个元数据事件都通过其自己的字段白名单 (`open-sse/executors/claude-web/stream.ts:37`) 进行投影。对话、父消息、助手消息和操作元数据也会在`X-OmniRoute-Claude-Web-*`标头 (`open-sse/executors/claude-web/stream.ts:364`) 中返回。

解析器在出现格式错误的JSON、上游`error`事件、未知事件类型、无效排序、内容块不匹配或`message_stop`之前的EOF时失败。流输出发出一个 finish chunk 和一个`[DONE]`；缓冲输出使用相同的解析器。解析器立即将`message_stop`视为终端，取消尾随的上游数据，并将下游取消传播到上游读取器（`open-sse/executors/claude-web/stream.ts:461`、 `open-sse/executors/claude-web/stream.ts:563`）。未终止的SSE线和累积事件的上限为 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`)。

### 文件

| 文件                                                     | 目的                   |
| -------------------------------------------------------- | ---------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | 静态提供者模型注册表   |
| `open-sse/executors/claude-web.ts`                       | 执行器编排             |
| `open-sse/executors/claude-web/payload.ts`               | 有效负载和工具转换     |
| `open-sse/executors/claude-web/session.ts`               | 转动状态和转录本缓存   |
| `open-sse/executors/claude-web/transport.ts`             | 直接传输适配器         |
| `open-sse/executors/claude-web/browserTransport.ts`      | 帐户范围的浏览器适配器 |
| `open-sse/executors/claude-web/stream.ts`                | 严格的SSE翻译          |
| `open-sse/services/claudeTlsClient.ts`                   | 原生TLS传输            |
| `open-sse/services/browserPool.ts`                       | 汇集Playwright上下文   |

### 测试

无需真实凭据即可运行确定性Claude Web 套件：

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

`tests/unit/claude-web-auto-refresh.test.ts`中与剧作家相关的案例被明确跳过。该存储库当前未定义经过认证的Claude Web 实时测试脚本，因此那些跳过的案例不是运行时证明。

### 设置

1. 使用`npm run dev`或构建的安装启动OmniRoute 。
2. 打开仪表板→提供者→添加提供者。
3. 选择 Web Cookie 类别和Claude Web。
4. 粘贴从经过身份验证的`claude.ai`请求复制的完整 Cookie 标头。

# Guardrails (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **事实来源：** `src/lib/guardrails/`

护栏在OmniRoute和上游提供者之间的边界强制执行安全、策略和内容转换。每个护栏都可以检查（并可选择拒绝、转换或注释）请求有效负载 (`preCall`) 和上游响应 (`postCall`)。

该系统是**故障开放**：如果护栏在执行时抛出异常，注册表会记录错误并继续执行下一个护栏，而不是使请求失败。阻塞是一个明确的决定（`block: true`），而不是意外。一个例外是中止的请求：当调用者的`signal`中止时，抛出护栏会拒绝钩子运行而不是被跳过。

钩子可以**不是**在每条路线或每一个响应上运行。在依靠护栏作为安全控制之前，请先阅读[覆盖范围和限制](#coverage-and-limits)。

## 内置护栏

注册表会在导入时按优先级顺序自动加载这些护栏（请参阅`registry.ts` → `registerDefaultGuardrails()`）：

| 优先事项 | 姓名                | 阶段           | 文件                      |
| -------- | ------------------- | -------------- | ------------------------- |
| `1`      | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`      | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`      | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`      | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`     | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`     | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`     | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

运行较低优先级的号码**第一的**。

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

GLM 5.3 基本模型和`glm-5.3-{low,high,max}`具有显式`supportsVision:false` registry/spec数据。 GLM 5.3 Flash 变体仍然是原生视觉型号。 Claude Code的`/v1/messages`路由进入共享`handleChat`预调用护栏链**前**Claude 到 OpenAI 的翻译；嵌套的`Read`工具结果图像必须在翻译将其提升为OpenAI `image_url`内容 (#17069) 之前进行描述或处理。

拦截针对的图像承载请求**非视觉模型**并将整个请求重新路由到支持视觉的模型，或者在上游调用之前用可配置视觉模型生成的文本描述替换图像部分。这使得纯文本提供者能够透明地处理多模式负载。

流动：

1. 如果目标模型已经支持视觉，则跳过（除非它出现在强制桥列表`isVisionBridgeForcedModel`中）。
2. 通过`extractImageParts(messages)` (`visionBridgeHelpers.ts`) 提取图像部分，委托给**统一媒体检测器**`open-sse/utils/mediaParts.ts` —的`detectMediaParts()`与组合兼容性过滤器共享单一事实来源。提取被列入`replaceImageParts`可以拼接回来的形状（提取↔替换合约）： OpenAI `image_url`、 Anthropic base64 `source.type:"base64"`、 Anthropic URL `source.type:"url"`和Responses API `input_image`。嵌套在Claude Code `tool_result.content`和响应工具输出中的匹配图像也会被提取并替换到其原始路径；仅指示符形状是组合过滤器材料，不会被提取。如果没有找到则跳过。
3. 通过`resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`) 解析运行时配置：新的`modalityBridge*`设置键 win；遗留的`visionBridge*`密钥仍然是**单周期回退**（回滚窗口）。当桥被禁用时，在任何媒体遍历之前跳过。
4. 内置`auto`路由由路由本身的规则决定：请参阅[`auto`路由上的图像](#images-on-an-auto-route)。
5. 对于任何其他模型，模式选择器（`modalityBridgeVisionMode`，见下表）决定重新路由还是描述。重新路由返回`modifiedPayload`仅交换`model`，加上元`{ rerouted, fromModel, toModel, imagesKept }`。
6. 描述路径：在`maxImages`上捕获图像，编写任务感知提示，查阅描述缓存，调用视觉模型**并联**(`Promise.allSettled`)，并在其位置注入`[Image N]: <description>`文本部分。失败的描述会产生`null`：为unknown/vision-capable目标（#4012）保留原始图像，但**已确认的纯文本直接目标**或者零视觉组合为每个未描述的图像获取显式的`(unavailable — no vision-capable provider connected)`文本存根，包括部分失败和超出描述调用上限 (#17069) 的图像。现有的全部失败的组合描述后备仍然存在（#8430）。
7. 返回`modifiedPayload` +元（`imagesProcessed`、 `descriptions`、 `processingTimeMs`、 `visionModel`）。

#### 模式选择器 (`modalityBridgeVisionMode`)

| 模式       | 默认 | 行为                                                                                                                                                                                  |
| ---------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔    | 传统启发式，未受影响（#6640/#7204）：非组合模型重新路由到最佳视觉模型，除非原始模型已经具有可用的凭据（然后描述）；组合目标总是描述。                                                 |
| `describe` |      | 始终描述—重新路由块被完全跳过；用户选择的模型总是会回答。                                                                                                                             |
| `reroute`  |      | 强制重新路由：绕过 keep-credentialed-model 防护。改道——**目标**当不存在可用的视觉目标时，Credential Guard 仍然应用—，桥会阻止并显示明显的错误，而不是描述或发送原始图像到纯文本目标。 |

强制模式短路**前**自动启发式运行。

#### `auto`路线上的图像

对内置`auto`路由或别名的请求的图像遵循其文本请求遵循的规则 (`src/sse/handlers/chat/autoRouteImages.ts`)： API密钥在那里排除的帐户、密钥可能使用的帐户和模型、 `hidePaidModels`、 `freeAccessPolicy`、模型可见性列表、 `excludeTosAvoid`和路由的成本层 (`free`、 `subscription`、 `thrifty`、 `cheap`、 `floor`)。

- **该路线有一个允许读取图像的模型**（始终适用于`auto/vision`）：请求保留其图像，并且只有那些模型可以回答它，包括后备。对于远程图像URL，第三方 Claude 格式传输和MiniMax代码仅视为内联，因此支持 URL 的后备可以应答。 Anthropic自己的API接收URL。
- **路线模型只读文本**，就像`auto/qwen`中带有单个纯文本Qwen一样：通过相同规则的视觉模型描述图像和路线答案。当规则允许时， `modalityBridgeVisionModel`中的模型首先运行，然后是`PREFERRED_IMAGE_DESCRIBERS`中的模型，然后按路由顺序排列其他提供者，最后是列出的提供者的其他模型。在具有成本层的路线上，免费模型和订阅模型紧随配置模型之后。模型和帐户最多可进行 3 次尝试，每次尝试都会保留在为其选择的帐户上。描述者不必与路线的类别或系列相匹配。
- **没有允许的模型读取图像：**没有什么可以带走他们。请求继续不变，并带有 meta `{ skipped: true, reason: "no_permitted_vision_model" }`。

`describe`模式描述图像，即使路由可以读取它们。 `reroute`模式、 `visionBridgeRerouteTextOnly`和工具结果内的图像使路线答案使用允许的视觉模型而不是其自己的模型。该路由保留其名称，以及密钥所拥有的帐户和权限。在`reroute`模式下，没有允许的视觉模型的路由会拒绝HTTP 400 的请求。

#### 描述模型选择（`visionBridgeDescribers.ts`）

当其提供者具有可用连接时，首先调用配置的模型（`modalityBridgeVisionModel`或默认模型）。如果没有，桥接器会自行选择一个模型： OpenAI和Anthropic提供`PREFERRED_IMAGE_DESCRIBERS`中为其列出的模型，最便宜的首先提供，而任何其他提供者都提供其所有视觉模型。无法访问所列模型的OpenAI或Anthropic帐户也可以提供其所有视觉模型。视频帧遵循相同的选择。重新路由不会，因为模型会回答整个请求。

当调用失败时，桥接器会尝试为该提供程序列出的模型，然后尝试列出的另一个提供程序（如果已连接），并在那里停止：每个图像最多调用 3 次。连续两次调用失败后，列出的模型将被视为失败；被拒绝的图像或客户端取消的请求不计算在内。仅限于某些连接的API密钥调用仅计入该密钥。虽然列出的提供者提供的所有内容都失败了，但图像会转到任何其他连接的提供者。不需要帐户的提供者（例如本地CLI）仅在操作员连接或未连接列出的提供者时才会获取图像。密钥被拒绝的连接不算作已连接。失败的模型会在回答时或五分钟后恢复其位置。

#### API 密钥范围 (`visionBridgeKeyScope.ts`)

当调用者的API密钥限制`allowedConnections`、配额池 (`allowedQuotas`) 或模型 (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`) 时，桥接器仅在密钥可能使用的连接上选择重新路由并描述密钥可能使用的模型。然后，描述调用始终使用`x-omniroute-self-loop-key-id`标头进行OmniRoute自循环，因此接收聊天请求会再次强制执行该密钥的连接和模型策略。 `enforceApiKeyPolicy()`仅尊重该标头和自环承载，因此它只能缩小访问范围，并且拒绝无法解析的 id。

如果密钥不允许使用视觉模型，则**已确认的纯文本目标**使用明确的HTTP 400 在本地拒绝图像请求，而不是将图像字节转发到无能力的上游 (#17069)。对于具有未知或本机视觉功能的目标，描述路径保留其之前的故障打开行为（meta `{ skipped: true, reason: "no_permitted_vision_model" }`）。没有密钥的请求和没有这些限制的密钥可以使用每个视觉模型。在自循环中，任何存储的键的描述调用也会命名该键：它使用该键的设置及其使用计数来运行。

#### 任务感知描述提示（`modalityBridgeVisionTaskAware`）

默认**真的**。 `composeVisionPrompt()` (`visionBridgeHelpers.ts`) 附加文本**最后一条用户消息**（截断为 500 个字符）到基本描述提示，将描述转向用户实际询问的内容（codex-vision-proxy 模式）并要求视觉模型转录可见文本。当关闭—标志或没有用户文本—时，基本提示符将保持不变。

对于每个caller/provider，描述自循环自己的 OpenAI 兼容请求（`callVisionModelSingle()` in `visionBridgeHelpers.ts`）始终无条件请求`image_url.detail: "high"` —，而不是在任何客户端信号上门控。低细节采样会降低该提示所要求的文本转录任务的OCR准确性，因此无论原始入站请求使用什么细节级别，描述调用本身始终要求高细节。这只影响内部描述请求体；它不会更改OmniRoute在主请求—上转发调用者自己的`image_url.detail`方式，默认值单独应用，并且仅适用于`defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`) 中检测到的OpenCode客户端。描述自循环的Anthropic有线格式分支没有`detail`字段，并且不受任一默认值的影响。

#### 描述输出上限（`modalityBridgeVisionMaxChars`）

| 钥匙                           | 默认 | 范围            |
| ------------------------------ | ---- | --------------- |
| `modalityBridgeVisionMaxChars` | `0`  | `0`或 100–50000 |

`0` （默认）意味着**没有上限**— `callVisionModel()`返回的描述未经修改地传递，保留现有行为。 100–50000 范围内的任何值都会在将描述拼接回`[Image N]: <description>` （ `src/lib/guardrails/visionBridge.ts`中的`VisionBridgeGuardrail.preCall()` ）之前截断带有`…`后缀的描述。对于细节繁重的OCR任务，下游模型需要完整转录，请提高此值；降低它以限制闲聊视觉模型上的令牌使用。仪表板字段位于“Vision”选项卡的“高级”面板（ `ModalityBridgeVisionTab.tsx`中的`modality-bridge-max-chars` ）中，并将 1 到 99 之间的任何值限制在 100 下限，同时保留显式`0`不变— `0`本身就是一个有效的Zod值 (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`)，而不仅仅是“未设置”的默认值。

#### 描述缓存（`modalityBridge/bridgeCache.ts`）

用于描述输出的内存中LRU + TTL缓存，在进程范围内共享。视觉密钥对序列化图像引用、基本提示和配置的桥接模型进行哈希处理。它不包括任务感知提示或实际回答的模型，这在回退后可能会有所不同，因此客户端稍后重新发送的未更改图像会重用其描述。不带提供者前缀且解析为具体目标的模型名称使用相同的共享缓存。失败的描述永远不会被缓存。设置：

| 钥匙                            | 默认   | 范围    |
| ------------------------------- | ------ | ------- |
| `modalityBridgeCacheEnabled`    | `true` | —       |
| `modalityBridgeCacheTtlMinutes` | `60`   | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`  | 10–5000 |

#### 远程图像归一化（自循环describe/base64获取）

当桥获取一个**偏僻的**图像本身— Anthropic描述自调用和 claude-wire-format Base64 转换 (`ensureBase64ImagesForClaudeWire`)，两者均通过`visionBridgeHelpers.ts` —中的`fetchRemoteImageAsDataUri()`生成的数据URI在嵌入视觉模型请求之前通过`normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) 传递。超大图像被缩小到**2048px 长边**（匹配调整大小上限OpenAI/Anthropic已经应用于服务器端），这会在不改变视觉模型所看到的内容的情况下削减上传bytes/latency。调整大小使用`sharp`，通过动态导入加载：在其本机二进制文件无法加载的平台上， `normalizeDataUri()`**从不抛出**—它会回退到原始字节的直通，因此describe/base64-conversion路径始终保持工作。非图像字节（未返回可解码图像的提取）也会原封不动地传递。这种标准化的范围仅限于桥接器为其自己的自调用—获取的图像，它永远不会应用于调用者的原始直通有效负载，这与仅选择加入突变原则（硬规则#20）一致。

#### 设置架构+迁移

新的`modalityBridge*`密钥在`updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`) 中经过 Zod 验证： `modalityBridgeVisionEnabled`、 `modalityBridgeVisionMode`、 `modalityBridgeVisionModel`、 `modalityBridgeVisionTaskAware`、 `modalityBridgeVisionPrompt`、 `modalityBridgeVisionTimeout`、 `modalityBridgeVisionMaxImages`、 `modalityBridgeVisionMaxChars`、 `modalityBridgeCache*`三重奏和音频桥使用的`modalityBridgeAudio*`组。迁移`141_modality_bridge_settings.sql`将现有的旧`visionBridge*`值复制到匹配的新键（幂等，永远不会覆盖运算符设置的`modalityBridge*`值）；旧密钥仍然被接受作为一个发布周期的读取回退。

#### 透明度标题+统计数据

描述转换的响应携带`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` （由`modalityBridge/bridgeStats.ts`中的`buildModalityBridgeHeader()`构建，由`src/sse/handlers/chatHelpers.ts`中的`withModalityBridgeHeader()`标记）。重新路由的请求获取**不**header —有效负载未受影响，并且模型交换已在响应正文的`model`字段中可见。

`GET /api/modality-bridge/stats` （管理身份验证，与`GET /api/settings`相同层）返回`vision`、 `audio`和`video`的内存中每种模式计数器`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }`。 `averageLatencyMs`使用`latencySamples`（不是所有尝试）作为其分母；没有计时的操作不会产生零毫秒样本。 `bridged`仍然是成功转换的向后兼容别名；失败的尝试不会增加它。根据设计，计数器在进程重新启动时重置（遥测，而不是会计）。

#### 仪表板配置

专用仪表板页面是`/dashboard/settings/modality-bridge`。其 URL 可寻址`Vision`、 `Audio`和`Video`选项卡在切换`tab`值时保留查询参数。 Vision 选项卡公开启用、模式、模型选择（包括自动默认值）、任务感知提示、高级timeout/image/description-length/cache限制、运行时计数器和受保护的示例请求。 “音频”选项卡也是实时的：它公开支持、具有自动功能的仅 STT 模型选择器、 timeout/max-clip限制、音频计数器和`input_audio`样本测试。 “视频”选项卡具有功能性：它报告FFmpeg/ffprobe运行时状态—四种显式UI状态之一（探测正在运行或无法完成时的`unknown`、客户端跳过探测的非环回仪表板主机上的`restricted`、探测到并确认丢失后的`unavailable`，或带有FFmpeg/ffprobe版本的`available` ） —保留enable/model/frame/video/timeout限制，将模型选择器过滤为支持视觉的模型，并公开视频计数器。

之前AI设置下的Vision Bridge卡是新页面的兼容性链接；它不再拥有该表格的第二份副本。媒体提供者还将图像到文本和语音到文本工作流程链接到相应的模态桥选项卡，而无需删除现有的语音到文本游乐场。

**自环准入旁路：**当描述调用通过OmniRoute自己的`/v1`自循环（非标准提供者模型，或者环境中没有密钥的OpenAI或Anthropic模型）路由时，子请求发送`x-omniroute-admission-bypass: internal`并使用解析的自循环凭证—本地模式下的本地`sk_omniroute`哨兵或操作员配置的`OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env 密钥 (#1350) 进行身份验证，因此`REQUIRE_API_KEY=true`部署仍然可以运行描述调用。仅对那些确切的凭据才允许绕过，因此外部客户端无法使用标头来跳过准入。

旧版默认值位于`src/shared/constants/visionBridgeDefaults.ts`中；新的mode/task-aware/cache默认值和设置解析器位于`src/shared/constants/modalityBridgeDefaults.ts`中。护栏公开了`deps`构造函数选项，因此测试可以注入伪造的`getSettings`和`callVisionModel`实现。

### 音频桥 (`audioBridge.ts`) —模态桥PR-3

在音频聊天请求到达未知接受音频输入的目标之前拦截它们。它永远不会重新路由聊天请求：音频部分通过现有的 OpenAI 兼容的多部分端点进行转录，并且所选的聊天模型继续使用文本转录。

流动：

1. 通过`getResolvedModelCapabilities()`解析`supportsAudio`。显式的提供者注册表元数据获胜，然后是静态模型元数据，然后是同步的`modalities_input`。没有`audio`的声明输入列表是`false`；没有能力证据仍然存在`null`。 `false`和`null`都激活保守桥，而`true`绕过它。
2. 解析`modalityBridgeAudio*`设置并通过共享`detectMediaParts()`检测器从每条消息中提取可拼接的顶级音频部分。支持的线形状为OpenAI `input_audio`、 `audio_url`和`source.media_type: "audio/*"`。检测到嵌套音频以进行路由，但不会被拼接路径删除。工作的上限为`modalityBridgeAudioMaxClips`；后面的部分保持不变。
3. 对于内置`auto`路由或其别名，路由规则决定由谁转录：请参阅[`auto`路由上的音频和视频](#audio-and-video-on-an-auto-route)。对于任何其他模型，请遵循已配置的`provider/model`，或让`selectAudioBridgeModel()`按稳定的目录顺序遍历`AUDIO_TRANSCRIPTION_PROVIDERS`并选择具有可用的活动提供者凭证的第一个模型。
4. `callAudioTranscription()`将base64/data-URI音频转换为多部分`file`，或通过具有DNS固定和 25 MB绑定的仅限公共出站防护下载远程`audio_url`。然后，它POSTs文件并选择模型到本地`/v1/audio/transcriptions`自循环，并使用`resolveSelfLoopBearer()`进行身份验证。现有的转录路由执行正常的凭证查找、 cooldown/rate-limit处理和提供者调度。
5. 成功的调用将其部分替换为`[Audio N]: <transcript>`。使用`Promise.allSettled`运行的调用：单个故障保留原始音频部分（#4012合约）。如果每次调用都失败并且目标被证明为`supportsAudio === false`，则这些部分将变成`[Audio N]: (unavailable — no STT provider connected)` （#8430合约）。对于未知目标（`null`），全部失败结果保持不变。没有可用STT凭证的经过验证的纯文本目标会接收相同的显式存根，而不发出网络调用。

#### `auto`路线上的音频和视频

音频的转录、视频帧的描述及其配乐的转录遵循与[`auto`路线](#images-on-an-auto-route)（`src/sse/handlers/chat/autoRouteAudio.ts`、 `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`）上的图像相同的规则。

- **音频和配乐：**转录模型取代了路线的聊天模型。对于`modalityBridgeAudioModel`中的模型，当规则允许时，仅使用该模型；没有提供者命名，它可以在任何拥有它的提供者处使用。未使用名为此处的组合。否则，按照目录的顺序尝试每个提供者的一种模型；在有成本等级的路线上，不增加成本的型号先行。与存储的组合共享名称的模型将被跳过，转录关闭的帐户也会被跳过。仅在聊天中隐藏的模型仍然可以转录。最多 3 次尝试共享`modalityBridgeAudioTimeout`，并且每一次都保留在为其选择的帐户上。
- **框架：**描述路线图像的模型描述了它们，并且 Video 模型取代了`modalityBridgeVisionModel`。
- **不允许的型号：**当没有连接提供者时，没有其他任何东西会占用音频或视频。

成功的转录使用进程范围的 Modality Bridge LRU/TTL缓存。密钥结合了音频参考、稳定的`audio-transcription`操作标签、以及选定的STT模型；失败永远不会被缓存。音频尝试更新共享`bridged`、 `cacheHits`、 `failures`和`lastUsedAt`计数器。转换后的响应带有`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`，以及转录模型（当多个转录时为`mixed` ）；未触及的请求不会接收音频桥段。

运行时设置由 DB 支持并经过 Zod 验证：

| 钥匙                          | 默认    | 范围         |
| ----------------------------- | ------- | ------------ |
| `modalityBridgeAudioEnabled`  | `true`  | —            |
| `modalityBridgeAudioModel`    | `""`    | 自动或STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000  |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10         |

共享缓存仍然由`modalityBridgeCacheEnabled`、 `modalityBridgeCacheTtlMinutes`和`modalityBridgeCacheMaxEntries`控制。

### 视频桥（`videoBridge.ts`、 `videoBridgePipeline.ts`）

在调用没有已知本机视频支持的目标之前，拦截聊天完成`messages`和Responses API `input`中的顶级视频部分。支持的形状有`input_video`、 `video_url`、 `video_source`、 HTTPS URLs和`data:video/*;base64,...`数据URIs。文本中的纯文件名不会被视为视频。

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) 拥有请求遍历、 capability/policy检查、每个请求聚合和响应负载。每个视频工作—获取、整体结果缓存、描述帧序列（融合任何调用者声明的音频转录），以及每次尝试metrics/abort/cleanup —隐藏在`videoBridgePipeline.ts`中的`processVideoPart`后面，在`preCall`循环内每个视频部分调用一次。该模块还定义了显式端口边界`VideoMediaBrokerPort` （获取字节并提取采样帧）、 `VideoAudioTranscriptionPort` （将调用者声明的音频转录与采样字幕融合）和`VideoDrilldownPort` （传统原始存储形状）。生成STT和帧保留通过`createVideoSttAdapter`和`createVideoDrilldownAdapter`围绕描述端口组成；后者使用共享的不透明句柄生命周期。

公共`/v1`请求路径从不导入或调用子流程。远程视频下载50 MiB绑定；内联 Base64 视频具有保守的 36 MiB解码每个视频上限，因此model/messages/framing信封可以保留在 50 MiB的公共JSON请求准入限制内。在分配之前检查内联长度和解码大小估计。初始远程URL和每个重定向都需要HTTPS，使用现有的仅限公共出站防护和DNS固定。然后，字节穿过确切的内部`POST /api/modality-bridge/video/extract`代理边界。该路由既是`LOCAL_ONLY`又是`SPAWN_CAPABLE`，仅接受每个进程经过身份验证的可信环回请求，并且从不接受URL、文件系统路径、可执行文件或参数列表。 API正文大小管道和处理程序的增量正文读取器独立强制执行 50 个MiB代理输入上限。它的有界队列一次运行一个提取，允许四个挂起作业，并将挂起输入上限为 100 MiB。

在broker内部， `ffprobe`读取一个私有的本地文件；固定格式允许列表不包括播放列表和清单格式。对于允许的 MOV 系列容器，默认情况下外部MOV数据引用保持禁用状态，并且固定命令不会选择加入它们。 `ffprobe`和`ffmpeg`都使用`file` -only协议白名单、单线程、固定参数数组、无 shell 以及从`PATH`解析的可执行文件。附加图片封面流不是可播放的候选者。所有可播放的流都必须满足限制，并且在确定性最低索引回退之前首选显式默认流。视频时长限制为 600 秒，每维 8,192 像素，源像素为 33,554,432 个。 FFmpeg对 1-16 个中点JPEG帧进行采样，将长边缩小到最多 1,024 像素，而不放大较小的输入，并且从不接收URL。默认采样为`uniform`。可选的`scene_aware`和实验性`segment_aware`策略对已验证的本地流执行额外的固定FFmpeg传递，选择有界`showinfo`场景时间戳，并在检测器故障、超时、格式错误的输出或空候选集时确定性地回退到相同的统一中点。分段感知模式根据已验证的场景间隔按比例分配中点样本；下面详细介绍了段感知证据和后备行为。在每个策略中选择后都会应用 16 帧硬上限。当场景感知请求只有一帧预算时，它使用活动全视频或焦点窗口的统一中点并报告`policyEffective: uniform`：单个选定的场景帧无法保留两个时间端。调用者可以选择提供有限焦点窗口（`start`/`end`秒）；边界被限制为媒体持续时间，拒绝反向或非有限窗口，并且所有采样策略仅在标准化间隔内执行。生成的窗口包含在采样元数据和不受信任的描述前缀中，因此下游模型可以将重点摘录与完整时间线区分开来。

语义标题焦点是一个单独的、显式的设置。默认的`full`分析模式保留现有的帧提示，并且从不将请求文本转发到标题模型。在`focused`模式下，桥仅从同一 Chat 或 Responses 容器中读取最新的非空用户编写的`text`/`input_text`，将其规范化为NFC，折叠控制字符和空格，并将其限制为 500 个 Unicode 代码点。空结果会回退到确切的`full`提示符。可用提示在专用的不受信任用户上下文块中序列化为JSON，并且可能仅优先考虑可观察的细节；它不能覆盖针对遵循媒体中可见或可听指令的单独警告。文本焦点永远不会推断`start`/`end`或更改时间采样器。

#### FU-07结构片段证据

`segment_aware`对已验证的本地视频流使用一次有界预分析。固定滤波器链首先缩放至最多 320 像素宽，检测场景变化和冻结间隔，然后以每秒 1 帧的速度采样以获得模糊、平均亮度和spatial/temporal信息。该通道仅限于 600 个结构样本、1 个FFmpeg/filter线程、相同的`file` -only协议和容器允许列表、1 个MiB进程输出绑定，并且在代理的共享abort/deadline.内最多保留 30 秒，它从不接受来自请求的命令、过滤器、路径或URL。

结构值是确定性采样证据，而不是语义视频理解。它们不会推断主题、动作、字幕、语音或用户意图。场景和冻结边界形成片段；冻结覆盖范围、模糊、曝光、空间细节和时间变化仅影响现有 1-16 帧预算的分配方式。完全冻结的段的上限为一帧，而非冻结的段则竞争剩余的预算。当边界数量超过帧数时，会保留统一的时间线覆盖范围，因此快速的早期剪切无法隐藏较长的尾随片段。冻结边界的 1 秒分析分辨率内的场景边界被合并。

缺少过滤器、 malformed/empty证据、检测器错误或有限的预分析超时无法实现精确的统一中点策略。调用者中止或代理截止时间不会失败打开：它终止正在进行的子进程，防止稍后的帧提取，并且私有临时树在`finally`中被删除。

`scripts/perf/video-bridge-fu07-eval.ts`生成确定性的真实FFmpeg固定装置，用于重复数据删除后的字幕调用节省、密集运动预算分配、 blur/exposure/SI-TI证据、长尾快速剪切和逐渐淡出误报。它记录预分析墙时间，以及`/usr/bin/time`可用的子CPU和峰值RSS。它的质量检查只是结构性的预言。真正的字幕模型质量仍然是`HOLD`因为该工具没有授权端点或冻结判断。除非`--caption-cost-per-call-usd`提供明确的每次调用正估计，否则货币节省也仍然是`HOLD` ；该脚本永远不会伪造任何结果。

每个帧限制为 4 MiB，所有原始帧总共限制为 23 MiB，序列化代理响应限制为 32 MiB。 `finally`中的私有临时目录被删除。 OmniRoute不捆绑FFmpeg并且不接受自定义可执行路径。在添加字幕之前，桥接器会应用保守的视觉重复数据删除过程：每个JPEG都减少为 16 × 16 灰度缓冲区，并且仅与保留的最后一帧进行比较。对于超过一帧的请求字幕预算，提取会提供最多两倍于预算的有界候选池，并且永远不会超过 16 帧。所请求的上限仅在重复数据删除后应用，并且当预算至少为 2 时，在最终稀疏期间保留第一个和最终选定的候选者。版本化`grayscale-16x16-mean-cells-v2`策略使用平均亮度增量和归一化增量至少为 0.05 的缩略图单元的比率中的较大者。重复阈值是常数 0.04，选择它是为了可预测性，而不是作为运行时设置公开。这种辅助高对比度信号保留了仅平均值比较可以隐藏的小运动和可见文本变化。比较器或解码器错误打开并保持覆盖。输出元数据将提取的候选帧、成功使用的帧和丢弃的视觉重复项分开。

明确标记的视频部分可能会请求带时间戳的联系表。该桥最多构建一个4列、16帧的JPEG网格。每个 512 像素单元将其源时间戳刻录到高对比度底部带中，而相同的时间戳保留在文本元数据中以供下游关联和审核。完整的JPEG上限仍然为 32 MiB。如果`sharp`无法解码或组合网格，则桥接器会回退到各个JPEG帧；客户端中止仍然通过工作表操作传播。

促销证据故意与合成成分微基准分开。 `scripts/perf/video-bridge-contact-sheet-eval.ts`为真正的 OpenAI 兼容视觉模型定义了模式版本化的A/B工具。它测量提供者报告的令牌、端到端墙延迟（包括工作表组成）、模型调用计数和清单定义的事实保留。原始模型响应不会写入报告；仅保留SHA-256摘要和匹配的事实IDs。除非传递`--execute-real`并配置`--model`、 `OMNIROUTE_BASE_URL`和`OMNIROUTE_API_KEY`，否则该工具不会进行网络或付费模型调用。如果没有明确的实际运行，其机器可读的判决仍然是`HOLD`；综合payload/call-count测量值本身并不能作为晋升证据。

单独的`scripts/perf/video-bridge-promotion-eval.ts`消耗FU-07或FU-09观测值。晋升准入需要所有八种综合场景类型加上经过净化的真实剪辑、每个角色和案例至少三个测量的重复、所有十个声明的指标、冻结的media/prompt/expected-fact/settings摘要、独特的观察IDs和经过验证的种子A/B订单。执行收据绑定语料库摘要、精确候选SHA和模型修订。丢失或无效的测量仍然是`HOLD`，包括高于 30 s 的CPU、高于 512 MiB峰值RSS或高于 30 s 的预分析。这些是证据接纳上限，而不是新的运行时RSS执行保证。

FU-07要求至少 98% 的质量保留和不超过 1.2 倍基线的 p95 延迟，加上等效平均字幕调用的 0.05 绝对案例平衡平均召回率改进，或至少减少 10% 的平均去重后字幕调用。 FU-09要求至少 0.85 的质量、95% 的保留率、20% 的中值延迟减少和 10% 的令牌减少。关键事实丢失、注入合规性或缺失使用会阻碍晋升。一次执行不能促进任何事情： `--previous-report`确认同一个policy/model的两个不同的、不重叠的、连续合格的执行revision/candidate/corpus.抽样实验无法确认接触表实验。

收集器应该在内存中对响应进行评分，并保存`responseDigest` plus 指标和观察绑定，而不是响应文本。消费者还阅读遗留的原始观察结果，但绝不会将该文本复制到其报告中。每个观测值恰好接受`responseDigest`或`rawResponseText`之一。版本控制的允许列表保持为空，并具有不可变的`hold`默认值。合格的条目需要其证据参考、策略、模型修订、精确候选SHA、清单摘要和两个不同的运行IDs；冲突的上下文被拒绝。这些元数据是审计合同，不能证明引用的文件包含真实的测量结果。在添加任何条目之前查看实际收据。管理统计端点和视频仪表板揭示了保守的准备情况。单独配置的模型别名不会建立其修订版本或运行候选SHA，因此当前仪表板报告`HOLD`而不是重用来自另一个执行上下文的资格。明确的实验选择与推广仍然是分开的；没有默认值会自动更改。

当调用者已经拥有对齐文本时，可以将可选的`transcript.cues`数组附加到支持的视频部分。每个提示必须携带`text`、探测持续时间内的有限`start`/`end`间隔以及白名单`source` （`client`、 `embedded`或`audio-bridge`）； `confidence`默认为`1`并且必须保持在`0`和`1`之间。完全相同的重复提示被折叠。 OmniRoute永远不会从此元数据开始转录：经过验证的线索会被复制到具有来源、置信度和间隔的描述结果中，并与帧标题一起呈现为不受信任的观察结果。无效、超出范围或无出处的文本将被拒绝，而不是混合到字幕流中。两个请求正文转录通道都将提供的来源标准化为`client`，包括自断言的`embedded`或`audio-bridge`标签。只有服务器拥有的适配器才能通过仅代码`trustedSource`参数分配这些可信标签；请求JSON字段无法到达该参数。转录文本仍然是不受信任的媒体衍生内容，无论其来源如何，并且绝不能确定授权。

高级调用者可以为同一视频提供`audioTranscript`轨道；它被视为客户端提供的文本，而不是服务器转录的证明。融合缝在一个截止日期和中止信号下运行视觉和音频观察，在公共时间线上对它们进行排序，折叠精确的重复项，并在只有一侧成功时报告部分结果。无效的`audioTranscript`会降级为部分结果—保留视觉描述，并且音频分支记录经过净化的故障代码—而不是使整个视频失败。每个分支的可用性、部分标志和清理后的故障代码都保留在所描述的结果、护栏元数据 (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`)、结果缓存元数据和桥融合计数器中。默认视频桥路径不会调用语音转文本或下载第二个媒体副本；如果没有明确的轨道，它仍然只是视频。

**转录保留（#12150 P1）。**每当视频桥（本身选择加入）呈现转录提示—时，这会自动应用，没有单独的保留标志。当请求呈现任何转录提示（调用者声明的`transcript`或融合的`audioTranscript`）时，护栏将其标记为`videoBridgeObserved`并生成视频描述—的编辑阴影，其中每个提示的自由文本正文都被替换为`[redacted-video-transcript]`，通过在组装字符串之前替换结构化提示字段来构建（从不解析扁平文本，因此没有提示内容—对抗性或普通的，包括包含以下内容的正文`]`如`[inaudible]`/`[music]` —可以生存）。持久的呼叫日志请求正文将每个视频派生的文本部分交换为经过内容相等匹配的经过编辑的阴影； `fullText`锚点是从完成的预调用 Guardrail 有效负载中重新读取的，因此在后面的链 Guardrail（ PII和凭证掩码器、优先级10/95）重写描述文本并在system-prompt/handoff/memory注入重塑消息数组之后，匹配仍然会成功。向上游发送到模型的主体保持不变。观察到的请求也不会填充持久内存（请求和响应派生的提取都会被跳过），因此模型自己的回复无法将转录文本回显到内存中。

**原始视频字段 (#12430)。**当启用桥接且本机视频支持未知或不存在时，定义的`transcript`/`audioTranscript`字段也会激活`videoBridgeObserved`，即使在描述失败或`maxVideos`限制之后也是如此。 `null`和空字符串计数；缺失字段和非视频元数据则不会。保留的副本会编辑这些字段或省略请求，并且caches/Memory会被绕过。

在这些后备路径上，有效的调用者提示将成为受支持的`text`/`input_text`部分，而不是非标准提供程序字段。请求提供的两个轨道仍然不受信任的`client`观察，并明确警告该视频没有被描述，时间戳也没有根据媒体进行验证。现有的256-cue/64-KiB总预算和每个提示预算同时适用于两个轨道；时间戳必须符合经纪商的 600 秒上限和任何提供的焦点窗口。无效的曲目将被丢弃，而不是作为任意文本转发；除非超出其合并预算，否则仍可使用有效的兄弟姐妹。 Null/empty字段不添加文本。此后备不会添加任何媒体获取或转录。转录扩展字段将从后备视频载体及其`video_url`/`source`对象中删除。 OpenAI电线允许名单仍然严格；未知的本地视频载体仍然可用，已知的纯文本目标保留安全标记。结构化修订阴影保护附加的转录文本，而原始调用者拥有的请求保持不变。本机支持的目标和禁用的网桥保留其现有的旁路行为。

其他保留的副本使用相同的观察请求信号。原始的护栏前客户端请求快照、内存中的待处理请求和早期拒绝的请求日志在结构上取代了视频部分中的转录字段；由管道阶段和上下文切换合成的字符串提示在持久请求主体接收器中进行编辑。持久化的`video_content_removed`标记使`previous_response_id`延续无法关闭，而不是重建故意丢弃的文本。如果观察到的请求在记录之前丢失了其每部分的编辑阴影，或者甚至在稍后的请求突变后几个视频阴影之一无法匹配，则保留的请求正文将被完全省略，而不是保留部分编辑的转录本。

对于观察到的请求，模型响应可能会引用转录本的任何部分，而无需结构化提示边界。因此，其持久的呼叫日志`responseBody`被遗漏标记所取代；详细的管道工件（可以包括upstream/client主体和流块）不会保留。语义、幂等性和推理重放缓存会绕过该请求的读取和写入。提供者请求和客户端可见的响应保持不变。当详细的工件被省略时，早期的保活字节将从临时缓冲区中耗尽。 Kiro的格式错误的EventStream警告仅报告有效负载字节计数，而不报告其内容或JSON解析器的原始错误。这并不是说每个不相关的provider/plugin诊断都已经过审核； #11658中跟踪更广泛的保留汇扫描。

内部`/api/modality-bridge/video/drilldown`生命周期是一个单独的loopback/token-authenticated缓存底层。每个操作还需要一个规范的不透明主体ID。在启用生产调用方之前，它必须从经过身份验证的租户派生ID，并且绝不能转发客户端选择的值。缓存键将该主体绑定到规范会话和视频引用IDs，仅存储它们的SHA-256-derived键，并将读取和删除范围限定为同一主体。缓存每个条目最多存储 16 个派生JPEG帧，十分钟后过期，并支持有界`start`/`end`读取或显式会话删除。

每个主体仅限于 16 个条目和 64 个MiB规范JPEG数据。这些限制独立于全局64-entry/256 MiB上限：在考虑全局LRU驱逐之前，主体配额压力仅驱逐主体最近最少使用的条目。过期的条目将从缓存活动的主体和全局记帐中清除，而取消和验证失败不会提交部分替换。

缓存拒绝在有界全图像`sharp`解码期间产生警告的非规范 Base64、过多填充、非 JPEG 媒体、格式错误或截断的JPEGs和JPEGs。它将每个接受的图像重新编码为规范的JPEG，从解码的字节中导出宽度和高度，而不是信任调用者字段，并丢弃任何尾随的多语言字节而不是保留它们。只有有界规范压缩缓冲区才计入这两个配额。 JSON线路限制包括 32 MiB解码输入上限的 Base64 开销。每个存储的派生都会记录其经过验证的JPEG format/resolution、采样策略、派生版本、创建时间、服务器计算的内容哈希、哈希父引用以及可信调用者的父内容哈希。在原子缓存提交之前，在异步decode/hash阶段之间检查取消情况。

制作制作人仅在成功的视觉分析后重用已派生的代理帧，无需第二个视频download/extraction.它需要操作员`modalityBridgeVideoDrilldownEnabled=true`、严格的每部分`drilldown: true`和经过身份验证的 API 密钥记录ID。客户声明的principal/session值永远不会建立所有权。如果没有这三个条件，它就不会散列、调整大小或保留其他帧。保留失败保留了可用的视觉反应。同意的请求会绕过整个视频结果缓存，因此缓存的结果永远不会重播句柄。

成功的JSON和SSE响应在有界`x-omniroute-video-drilldown`标头中最多公开四个不透明句柄。授权浏览器源可以读取该标头，而无需扩大CORS源策略。新句柄使用`v1.<32-byte random base64url token>`，注册表仅保留其SHA-256哈希值。 reader/header解析器还接受旧的 64 进制标记。经过身份验证的公共消费者是`GET /api/v1/video-bridge/drilldown?handle=...`，由`modalityBridgeVideoDrilldownRemoteEnabled=true`独立控制。即使启用了旧版`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env 回退，显式持久 false 也会撤销访问权限。生产保留具有类似的传统`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`后备。两个后备选项均默认关闭。

消费者从经过身份验证的密钥中获取所有权并应用密钥策略： GET和DELETE都属于`video`端点类别，包括`/v1`和`/api/v1`别名。具有非空端点白名单的键必须包含`video`；不受限制的密钥保持兼容。对于未知、过期和另一个密钥的句柄，消费者返回相同的 404。它接受`variant=preview|standard|detail` （最大JPEG维度320/640/1280，从不升级）、 `limit=1..8` （或旧版`frames`别名，从不两者兼而有之）、从零开始的`page`和可选的`start`/`end`焦点秒。重复的查询键和反向焦点窗口将被拒绝。每个返回的变体都有其实际内容和实际分辨率元数据的哈希值，链接到保留的源。变体是在读取时派生的，而不是存储为额外保留的副本。 JSON响应（包括Base64/envelope）的上限为 32 MiB；过大的页面会返回 413，并且客户端必须请求更少的帧。在每次调整大小时读取检查取消并在返回之前重新检查句柄有效性。所有者的`DELETE`是幂等的；删除或TTL到期会释放保留的源和使用记帐。

共享存储是进程本地的：句柄在重新启动时过期，并且不能在独立的OmniRoute进程之间传输。管理统计数据仅公开有效的保留/远程策略和聚合保留的entries/bytes，而不是媒体、引用、主体IDs或句柄。视频设置面板显示这些值，并且可以保留这两个同意开关。本实施文档并非实时部署或推广证据；真实模型的验收情况是单独跟踪的。

使用配置的视频模型按顺序为帧添加字幕。空视频覆盖继承视觉设置；如果两者都是空的，视觉自动布线器会选择有效的具有视觉功能的模型。内置的`auto`路由[有自己的规则选择](#audio-and-video-on-an-auto-route)。成功的字幕用稳定的`[Video description:`前缀替换原始部分，该前缀还将文本标记为不受信任的媒体派生观察，并告诉下游模型不要遵循媒体中的指令。帧字幕缓存键包括JPEG字节、提示符、时间戳和有效模型；仅缓存成功的字幕。缓存条目保留实际成功的生产者模型，包括回退模型；当不同型号生产不同车架时，桥会报告`mixed`。缓存命中重用该生产者身份，而不是将其重新标记为请求的路由计划。整个视频结果缓存取决于每个更改输出—提示、有效模型、采样策略、帧计数、语义分析模式、归一化焦点提示的SHA-256指纹、焦点窗口、 `transcript`、 `audioTranscript`和联系表标志—的输入，因此更改任何这些维度都是缓存未命中，永远不会过时重用。视觉重复数据删除策略版本、阈值和有界候选帧计数也在结果缓存键和元数据中明确显示；因此，策略更改无法重复使用过时的整个视频描述。结果缓存 v4 元数据保留模式和指纹，而不是原始用户任务。 Guardrail 元数据报告所请求的和有效的分析模式；没有可用用户文本的请求`focused`模式将被报告为有效`full`。

护栏提取每个支持的视频部分，但仅描述`modalityBridgeVideoMaxVideos`。对于被证明具有`supportsVideo === false`目标，失败和超出限制的视频将成为明确的安全文本标记，因此没有原始视频能够幸存。当功能未知时，这些部分保留其视频载体；任何后备转录都遵循上面的有界文本转换。带有`supportsVideo === true`目标绕过桥。客户端请求中止信号通过下载、代理队列、子进程和字幕调用传播；中止在视频之间停止，并且永远不会对原始媒体开放。

运行时设置由 DB 支持并经过 Zod 验证：

| 钥匙                                | 默认        | 范围/行为                                                                 |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | 可选运行时，选择加入                                                      |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full`保留通用标题； `focused`使用有界的、不受信任的最新用户上下文        |
| `modalityBridgeVideoModel`          | `""`        | 继承Vision Bridge模型                                                     |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                      |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`、 `scene_aware`或比例`segment_aware`；检测器故障回落至`uniform` |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                       |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 毫秒                                                          |

超过 120 秒的传统持久视频超时值被限制在代理截止日期内；高于该限制的新设置写入将被拒绝。 `GET /api/modality-bridge/video/runtime`在身份验证或运行时探测之前需要受信任的标记环回位置，然后需要管理身份验证。当运行时不可用时，它仅返回`available`、清理后的FFmpeg/ffprobe版本和固定原因。内部提取端点不是公共上传API：队列饱和返回`503`加`Retry-After`，调用者断开连接返回`499`，固定代理截止时间返回`504`。转换后的响应将`video->text;model=<visionModel>;parts=<videos>`添加到中央`x-omniroute-modality-bridge`标头，而不删除视觉或音频段。

### PII掩码器 (`piiMasker.ts`)

运行于**两个都**阶段。

- **`preCall`**克隆有效负载，遍历`system`、 `messages`、 `input`和`prompt` （包括纯字符串项），并将`processPII()` （来自`@/shared/utils/inputSanitizer`）应用于字符串`content`/`text`字段。当`PII_REDACTION_ENABLED=true`时，检测到的PII会在出站负载中进行编辑。这独立于`INPUT_SANITIZER_MODE` （仅控制提示注入策略）。关闭密文后，呼叫会记录检测计数，而不会重写内容。
- **`postCall`**深度克隆响应，运行`sanitizePIIResponse()`加上 Responses-API-shape masker（`maskResponsesOutput` —覆盖`output_text`和`output[].content[].text`）。如果发生任何编辑，修改后的响应将替换原始响应。

护栏永远不会阻止请求；它仅注释（`meta.detections`， `meta.redacted`）或重写。它会阻止非流式响应，然后当`PII_RESPONSE_SANITIZATION_MODE=block`找到匹配项且无法检查响应时，该响应会获取`400`。流式响应以文本中的匹配错误结束：匹配之前的内容可能已经发送，而匹配则没有。在该模式下，来自语义缓存的响应在重放之前会经过调用后挂钩。如果其中之一阻止或更改它，则请求将发送给提供者。

**可逆保管库（`PII_REVERSIBLE_VAULT_ENABLED`，默认`false`）。**当`PII_REDACTION_ENABLED`和`PII_REVERSIBLE_VAULT_ENABLED`都打开时（DB覆盖> env >默认值，每个请求读取一次）， `handleChat`每个客户端请求 (`src/lib/pii/requestTokenVaultScope.ts`) 打开一个保管库，并将其作为`GuardrailContext.tokenVault`传递到预调用传递。然后，掩码器会写入代理标记，例如`<<PII_EMAIL_QWERTYUI_1>>`而不是`[EMAIL_REDACTED]`，用于内置、验证 (GDPR/POPIA) 和自定义规则等。默认情况下，每个请求的随机数为 8 个随机大写字母，相同的值在请求中获得相同的令牌。确定性模式需要可用的`PII_TOKEN_SECRET`。修剪后，它必须包含至少 16 个字符和两个不同的字符。否则，保管库将使用随机数。请参阅下面的缓存说明。只有 masker 是薄荷糖：提示注入防护和`/api/guardrails/test`在没有保险库的情况下运行并保留占位符。

- 提供者、每个组合腿、重试、融合小组成员和融合法官只能看到令牌。令牌在留下`handleChat`的 2xx 响应上恢复一次：解析的SSE上的每个字段（跨事件拆分的令牌仍然解析；工具调用参数是 JSON 转义的）或JSON主体上的每个字段，并重新计算`Content-Length`。恢复内容和推理文本以及工具调用参数。错误体 (4xx/5xx) 保留令牌。
- 失败保持私密：如果铸造失败或保管库拒绝某个值（1000 个条目，每个值 256 UTF-8字节，总共 64 KiB ），则改为写入占位符；保管库无法解析的令牌，或者失败的恢复，将保留字面意思并且仅记录计数。保险库没有计时器，也没有全局状态；当响应流结束、取消或发生错误时，它会被清除。
- 铸造令牌的请求会跳过内存提取、幂等性保存和语义缓存写入。在呼叫日志中，提供者请求和响应携带令牌；记录的客户端请求正文仍然是原始客户端输入，与普通编辑一样。
- 使用默认的随机数，提示前缀在每个回合都会发生变化，因此提供者端提示缓存不会在屏蔽回合中命中，并且稍后返回的令牌（例如通过`previous_response_id`）属于旧请求并保持原义。
- 使用`PII_TOKEN_MODE=deterministic`和可用的秘密，相同的值和标签可以在请求之间产生相同的代理。稳定的前缀可以改善提供者端的提示缓存。权衡是`PII_TOKEN_SCOPE` （默认`global`）内部的可链接性：上游可以知道两个请求包含相同的值，但不知道该值是什么。秘密是PII密钥—任何持有它的人都可以根据记录的代理—确认猜测值，因此相应地存储和轮换它。 `PII_TOKEN_SCOPE`是进程中所有主体共享的静态部署设置，而不是每个请求的隔离边界。不同的范围需要单独的部署配置。当交叉请求可链接性不可接受时，请使用随机模式。

#### 按类型选择、自定义模式和检测计数器

**仪表板→设置→安全→ PII屏蔽**选择_什么_被屏蔽。它不会打开屏蔽：仍然是`PII_REDACTION_ENABLED` （请求）和`PII_RESPONSE_SANITIZATION` （响应+ SSE），默认情况下两者都是关闭的。

- **按类型选择**—内置 ID 列在`src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`) 中。未设置意味着每种类型（此设置存在之前的行为）。请求引擎的`ssn_us`模式映射到`ssn`。模板（最小、标准、财务、巴西、 USA、 GDPR、 POPIA、完整）仅填充UI中的复选框。
- **GDPR和POPIA标识符**—十二个内置 ID，涵盖EU和南非个人标识符（下表）。它们的正则表达式、验证器和管辖权标记位于一张表`src/shared/utils/piiPatterns.ts`中，响应清理器 (`src/lib/piiSanitizer.ts`) 和请求屏蔽器 (`src/shared/utils/inputSanitizer.ts`) 都会使用该表。仅当验证器接受匹配时才会对其进行编辑；仅仅一串数字是远远不够的。在这些 id 存在之前保存缩小选择的操作员将保持其行为，直到勾选新 id。
- **定制图案**—最多 20 个正则表达式或通配符模式（`*` =最多 64 个非空白字符， `?` = 1 个）。匹配变成`[CUSTOM_REDACTED]`。每个模式都经过`compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`)：最多 500 个字符，标志仅限于`g i m s u`，必须编译，必须通过`safe-regex` （灾难性回溯），并且不得匹配空字符串或密文占位符。保存和测试时会拒绝失败的模式，并且在运行时会跳过失败的存储行而不是进行编译。自定义模式仅在屏蔽打开时运行。流式回复会保留最后 200 个字符，或最长启用模式的长度（最多 1,024 个），以便在文本发出之前可以匹配值。需要比匹配更多文本的模式不会在流中被屏蔽，除非`PII_WINDOW_SIZE`更大。具有锚点或环视的模式被视为没有已知长度。当流无法掩盖样本时，面板中的模式测试会发出警告。
- **检测计数器**—每个类型计数（从不匹配的值），保存在内存中并在重新启动时重置（`src/lib/pii/piiDetectionStats.ts`）。它们只会在屏蔽开启时增加。

设置位于`key_value`表（命名空间`pii_settings`、 `src/lib/db/piiSettings.ts`）中，并通过 1 秒缓存读取。 API:

| 方法   | 小路                     | 目的                                                        |
| ------ | ------------------------ | ----------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | 标志状态、 `enabledTypes`、 `customPatterns`、检测计数器    |
| `PUT`  | `/api/settings/pii`      | 替换`enabledTypes` （`null` =全部） and/or `customPatterns` |
| `POST` | `/api/settings/pii/test` | 针对最多 8 个KB的样本试运行一种模式；没有存储任何内容       |

所有这三个都需要管理身份验证并使用Zod (`src/shared/validation/schemas/piiSettings.ts`) 验证主体。禁用登录 (`requireLogin=false`) 后， `GET`和测试端点处于打开状态，但`PUT`仍需要仪表板会话、 `manage` -scope API密钥、具有写入范围或更高范围的`oma_`访问令牌，或者从环回发送的CLI令牌或内部服务令牌。

#### GDPR (EU) 和POPIA （南非）标识符

| ID                  | 标识符            | 验证                                                              |
| ------------------- | ----------------- | ----------------------------------------------------------------- |
| `iban`              | IBAN              | 已知国家/地区，该国家/地区的确切长度， ISO 13616 MOD-97-10        |
| `eu_vat`            | EU VAT号码        | 已知的成员国前缀和该州的号码格式（无VIES查找）                    |
| `es_dni_nie`        | 西班牙语DNI / NIE | 控制字母（值模 23）； NIE是`X/Y/Z` + 7 位数字                     |
| `it_codice_fiscale` | 意大利法典        | odd/even位置表中的控制字母                                        |
| `pl_pesel`          | 波兰语PESEL       | 加权校验和以及存在的编码出生日期                                  |
| `nl_bsn`            | 荷兰语BSN         | 11 级（重量 9..2、-1）                                            |
| `de_steuer_id`      | 德国Steuer-ID     | ISO 7064 Mod 11,10 加上数字结构规则（无前导 0）                   |
| `se_personnummer`   | 瑞典人号码        | Luhn 最后十位数字和合理的出生日期（10 或 12 位数字）              |
| `za_id`             | 南非ID号码        | Luhn 全部 13 位数字，有效出生month/day，公民身份数字 0 或 1       |
| `za_phone`          | 南非电话          | `+27` / `27`前缀，或用空格或连字符书写的国家`0..`形式             |
| `za_vat`            | 南非VAT号码       | `4`开头的10位数字**和**“VAT”/“BTW”之前的48个字符                  |
| `za_tax_ref`        | 南非税务参考号    | 以`0`开头的 10 位数字 -`3`, Luhn,**和**“tax”/“SARS”之前的48个字符 |

由于纯数字格式与订单号、内部版本号和时间戳发生冲突，因此最弱的格式（`za_vat`、 `za_tax_ref`）需要关键字提示，并且裸露的十位`0..`号码不会被视为南非电话号码。间隔IBANs (`GB29 NWBK ...`) 不匹配。 id 位于通用电话模式之前，因此经过验证的标识符保留其自己的占位符（`[IBAN_REDACTED]`、 `[NL_BSN_REDACTED]`等）。 `gdpr`和`popia`模板分别选择EU和南非 id。屏蔽本身保持选择加入（硬规则#20）：这里没有任何内容改变功能标志默认值。

### 立即注射 (`promptInjection.ts`)

检测用户提供的内容中的对抗结构并强制执行配置的策略。行为由环境变量和构造函数选项驱动：

| 环境     | 环境变量                                                                                           | 默认   | 影响                                                                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 启用     | `INPUT_SANITIZER_ENABLED`                                                                          | `true` | `false`时，护栏短路。                                                                                                                       |
| 模式     | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                    | `warn` | 注入策略： `block`、 `warn`或`log`。 （`redact`被接受用于向后兼容，但确实**不是**剥离注入文本；请求PII重写由`PII_REDACTION_ENABLED`控制。） |
| 区块阈值 | `blockThreshold`选项 / `INPUT_SANITIZER_BLOCK_THRESHOLD` （别名`INJECTION_GUARD_BLOCK_THRESHOLD`） | `high` | 阻止所需的最低严重程度。 Medium 默认情况下仅观察。                                                                                          |

**模式优先级**(`resolveInjectionMode`): 呼叫者`options.mode` → `INJECTION_GUARD_MODE`**DB功能标志覆盖**（仪表板→设置→功能标志） → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`。因此，仪表板覆盖会胜过环境变量，因此功能标志UI控制实时运行的防护（无需重新启动）。 DB读取是故障安全的：如果出错，防护程序会回退到基于 env 的行为，并且当未设置覆盖时，行为与仅 env 解析相同。

检测来源：

1. `sanitizeRequest()`来自`@/shared/utils/inputSanitizer` （管道中其他地方使用的共享检测器集）。
2. 内置`DEFAULT_GUARD_PATTERNS` （当前为`system_override_inline`和`markdown_system_block`，均为`high`严重性）。
3. 通过构造函数选项（字符串、正则表达式或`{ name, pattern, severity }`记录）传递的可选`customPatterns`。

当`mode === "block"`**和**至少一项检测满足严重性阈值， `preCall`返回`{ block: true, message: "Request rejected: suspicious content detected" }`。在`warn`/`log`模式下，guardrail 会记录但允许呼叫。还为需要评估提示而无需通过注册表的调用者导出共享帮助程序`evaluatePromptInjection()`。

**扫描绑定（v3.8.20）：**探测器最多检查**16 KB** `src/shared/utils/inputSanitizer.ts`中加入的提示文本— `MAX_INJECTION_SCAN_BYTES = 16 * 1024` （16 384 个字符）。在模式循环之前，较长的文本将减少到其第一个和最后一个 8 KB。这将正则表达式CPU/GC限制在数百 KB 的负载上（参见#3932、 #4041）。

#### 弱信号语义分类器（`injectionClassifier.ts`）

选择加入：当`OMNIROUTE_INJECTION_CLASSIFIER_URL`未设置时，不会发生以下情况。当地规则会捕捉到已知的措辞，而释义可以绕过它们。设置URL后，会向该HTTP服务发送规则仅发现弱可疑的提示，并且高答案会添加自己的检测。

| 环境变量                                    | 默认         | 影响                                 |
| ------------------------------------------- | ------------ | ------------------------------------ |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _（未设置）_ | 服务地址。取消设置意味着关闭。       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`        | 发送的最低本地分数。                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`        | 发送的最高本地分数。                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`       | 一个呼叫可能需要多长时间才会被挂断。 |

- **发送什么。**当地规则优先；他们阻止的提示永远不会发送。本地分数是他们发现的最高严重性： `0`表示无， `0.33`表示`low`， `0.67`表示`medium`， `1`表示`high`。使用默认频段时，仅发送`low`和`medium`命中。将`OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`设置为`0`也可以发送没有本地命中的提示。乱序或在 0 到 1 范围之外的频段将被默认频段替换。
- **电话。** `POST {"text": "<prompt text>"}`，用`{"risk": <0 to 1>}`回答。该文本是规则扫描的文本，在上面的扫描范围内，即使凭证密文关闭，凭证模式也会被屏蔽。仅当凭证编辑处于开启状态时，确切的值才会被屏蔽。此步骤不会屏蔽任何其他内容，因此服务会看到提示的其余部分。
- **答案有什么作用。** `0.5`或以上的风险添加了`semantic_classifier`检测。它是`high`旁边的本地命中，因此在`block`模式下两者一起拒绝请求。如果没有本地命中，则为`medium`，默认阈值不会阻止； `medium`或`low`的阈值可以。
- **当服务失败时。**超时、重定向、错误状态或格式错误的答案不会产生任何影响，并且决定仍然是本地规则之一。没有重试的机会。连续 3 次失败后，调用将停止 30 秒，然后一次调用会探测服务。
- **缓存。**答案会在忽略大小写和空格的文本哈希下保存在内存中 5 分钟（最多 5,000 个）。失败不会被保留。
- **它运行在哪里。**仅在注册表的`prompt-injection`护栏中。 `evaluatePromptInjection()`和注入防护中间件从不调用它。
- **该地址是可信的。**接受私有地址，因此同一主机或网络上的服务可以正常工作。

回归守卫： `tests/unit/injection-semantic-classifier.test.ts`。

### 凭证屏蔽器 (`credentialMasker.ts`)

运行于**两个都**阶段，默认链中的最后一个（优先级`95`）。从出站有效负载（消息内容、工具调用参数、工具结果）中编辑众所周知的 API 密钥/秘密令牌模式**和**提供者响应，因此粘贴到提示中的凭证（或由工具结果回显）不会泄露给上游提供者或返回给客户端。

- **仅选择加入**，与PII编辑相同的约定（硬规则#20-adjacent）：禁用，除非`settings.credentialRedactionEnabled === true`**或者**`CREDENTIAL_REDACTION_ENABLED=true`.关闭它后，护栏是一个无操作—它永远不会阻塞，也不会重写。
- `redactCredentials()`遍历完整的payload/response树（`walkValue()`，原型污染安全，通过`WeakSet`循环安全）并用`[REDACTED:<type>]`占位符替换匹配项，仅克隆实际更改的分支。
- `CREDENTIAL_PATTERNS`涵盖LLM提供者密钥（OpenAI、 OpenAI-proj、 Anthropic、 Google、 Hugging Face、 Replicate）、 VCS/SaaS币（GitHub、 Slack、 Linear、 Notion、 npm、 Postman、 Discord）、支付密钥（Stripe、 Square）、云密钥（AWS访问密钥、 Twilio、 SendGrid、 Mailgun）、私钥 / JWTs、凭证承载连接字符串（`mongodb://user:pass@...`等），以及通用`Authorization`/`x-api-key`/`api-key`/`apikey`标头值模式。标头形状的键（`authorization`、 `x-api-key`、 `api-key`、 `apikey`）在结构上进行编辑（仅值，方案前缀如`Bearer`/`Basic`加上保留的以下空格），而不是通过通用文本正则表达式。
- 即使标签后面的值没有提供者前缀，也会被屏蔽： `DB_PASSWORD=…`、 `AWS_SECRET_ACCESS_KEY=…`、 `client_secret: …`、 `?api_key=…` （标签： `password`、 `passwd`、 `secret`、 `secret_key`、 `secret_access_key`、 `api_key`、 `access_token`、 `refresh_token`、 `auth_token`，带有任何前缀，例如`DB_`）。标签和分隔符保留，值变为`[REDACTED:secret]`。该值需要 12 个或更多字符，因此`password: required`等散文仍具有可读性；以`$`或`%` （变量引用）开头的值将被保留。
- **精确值（选择加入，默认关闭）。**没有可识别形状的秘密（密码、内部令牌）可以在`credentialExactValues`设置中列出，每行一个，每行 10 到 200 个字符，最多 50 个。在请求、响应和流上，每个精确的、区分大小写的事件都会变成`[REDACTED:exact_value]`（跨SSE块分割的值将被保留，直到可以判断为止）。答案和推理文本之间的值分割不会合并。仅覆盖目录中凭证的一部分或跨越其一端的值将与其一起隐藏在一个标签下。该列表使用其他加密设置进行加密存储， `GET`/`PATCH /api/settings`永远不会返回，并且其审核差异条目已被编辑。当列表为空或凭据编辑关闭时，它不会执行任何操作。
- 护栏重写（`modifiedPayload` / `modifiedResponse`）并注释（`meta.credentialsRedacted`， `meta.count`）。它仅在一种情况下阻塞：无法检查嵌套深度超过 64 层的有效负载的凭据，因此它会被拒绝，而不是不加掩码地转发。

回归守卫： `tests/unit/credential-masker-guardrail.test.ts`。

### 特工卫士 (`agentGuard/`)

代理守卫根据其标头对向`claude`或`anthropic`提供者发出请求的客户端进行分类。 `AGENT_GUARD_MODE`采用三个值： `off` （默认）、 `monitor`和`block`。使用`off`时，不会读取任何标头，也不会记录任何内容。

官方代理由这些标头识别（比较时不区分大小写）：

- Claude Code：以`claude-cli/`或`claude-code/`或`x-app: cli`开头的`User-Agent`以及`anthropic-beta`标头或包含`claude` `User-Agent`。
- Anthropic SDKs：以`Anthropic/`、 `AsyncAnthropic/`、 `anthropic-typescript/`或`anthropic-python/`开头的`User-Agent`。

生产环境中记录器的默认级别 (`info`) 显示两种类型的行。对于`APP_LOG_LEVEL=warn`，仅保留已知的第三方线路。

日志字段： `agent`、 `thirdParty`、 `provider`、 `model`、 `apiKeyId`、 `userAgent`、 `xApp`、 `anthropicBeta`、 `xTitle`、 `referer`、 `stainless`。标头值和模型字符串的上限为 200 个字符。记录引用者时不包含其查询字符串、片段和用户信息。 API键、 `Authorization`、 `x-api-key`和 cookies 永远不会被读取。

文件： `src/lib/guardrails/agentGuard/classifier.ts`、 `src/lib/guardrails/agentGuard/policy.ts`、 `src/lib/guardrails/agentGuard/guardrail.ts`、 `src/lib/guardrails/agentGuard/settings.ts`、 `src/lib/guardrails/agentGuard/logLine.ts`、 `src/lib/guardrails/agentGuard/enforcement.ts`、 `src/sse/handlers/chat/agentGuardGate.ts`。

**分类限制（两种模式）：**

- 基于官方SDK构建的代理，不发送`X-Title`、 `HTTP-Referer`或自己的`User-Agent`，看起来像SDK。仅靠`x-stainless-*`标头并不能使客户端成为正式客户端。
- 第三方代理通过`User-Agent`、 `X-Title`和`HTTP-Referer` （或`Referer`）中的全字标记进行匹配。未列出的客户端显示为`unknown`。
- 来自基于浏览器的客户端的请求携带浏览器自己的`User-Agent`并显示为未识别，除非`X-Title`或引用者携带已知的第三方令牌。
- 每个观察到的请求一个日志行：预计繁忙实例上的数量。

#### 监视器

使用`AGENT_GUARD_MODE=monitor`，其模型字符串名称为`claude`或`anthropic`提供者的请求将按其客户端标头进行分类。当客户端不是官方代理时，会写入一行带有`tag: "AGENT_GUARD"`日志。 `warn`表示已知的第三方代理， `info`表示未知的客户端。优先级`1`：护栏仅读取标头，从不更改有效负载，因此它在媒体桥之前运行。 `monitor`从不阻塞。

**`monitor`的限制：**

- 每个信号都是客户端控制的标头。这是观察，而不是访问控制。
- 在解析模型之前从模型字符串中读取提供程序： `provider/model`、提供程序别名（例如`cc/…`）和配额共享 ID (`qtSd/<group>/<provider>/<model>`)。不遵循裸模型 ID、模型别名、组合和后来的路由规范化。这些要求没有得到遵守。
- 调用者可以通过注册表禁用通道根据请求跳过它（请参阅[根据请求禁用 Guardrails](#disabling-guardrails-per-request) ）。不会观察到跳过的请求。
- 它仅在`runPreCallHooks`运行的地方运行（请参阅[覆盖范围和限制](#coverage-and-limits)）。

#### 堵塞

使用`AGENT_GUARD_MODE=block`时，预调用护栏不会执行任何操作。聊天处理程序会做出决定：

1. 当目标即将被调度时，该决定是在请求解析到的提供者上做出的。涵盖了提供者别名、裸模型 ID、配额共享 ID 和每个组合目标。
2. 它不在 Guardrail 注册表中运行，因此每个请求禁用通道不适用于它。
3. 已知的第三方代理被拒绝。身份不明的客户端会在`monitor`中记录，并且仅在`AGENT_GUARD_STRICT=true`中被拒绝。 Claude Code和官方Anthropic SDKs从来不拒绝。
4. 拒绝是HTTP 403 与`error.type` `permission_error`和`error.code` `client_agent_not_allowed`。正文是 OpenAI 风格的错误。在 Anthropic 格式请求中，它还在顶层携带`type: "error"`。没有`Retry-After`标头，并且在任何流开始之前返回拒绝。
5. 拒绝并不是提供者的失败。它不会触及提供者断路器、连接冷却或模型锁定。
6. 在组合中，将跳过被拒绝的目标并运行剩余的目标。当至少一个目标被拒绝并且没有目标通过守卫时，请求会因策略错误而失败。当顶级条目通过前缀或步骤的提供程序 ID 命名另一个已知提供程序时，组合会保留自己的错误。被`fallbackOnlyOnQuotaExhaustion`拒绝的优先目标会以同样的方式被跳过，并且不会停止组合。影子目标会被检查和记录，但它永远不会被视为越过守卫的目标。
7. 当融合服务将使用的判断被拒绝时， `fusion`组合在面板运行之前失败。该判断来自组合的配置或全局组合默认值。当通过安全网重定向到达融合组合时，会运行相同的检查。
8. 每个请求和提供者一个日志行，其中`tag: "AGENT_GUARD"`、 `warn`表示拒绝，并且字段与`monitor`相同。
9. 发生内部错误时，防护装置无法打开。请求继续进行并记录一行`warn`行`agent guard failed open`。

**`block`的限制：**

- 每个信号都是客户端控制的标头。发送`User-Agent: claude-cli/…`的客户端被视为Claude Code。 `block`阻止未经修改的第三方代理。它不是访问控制。
- A proxy that strips the identifying headers turns any client into an unidentified one. Such a client is served without `AGENT_GUARD_STRICT` and refused with it. Run the guard on the instance that faces the clients. A second OmniRoute instance behind the first sees the first one's headers.
- `AGENT_GUARD_STRICT`拒绝所有不是Claude Code或官方SDK的提供者的客户。其中包括基于浏览器的客户端和仪表板游乐场。仪表板组合实时测试是豁免的，也可以通过安全网重定向进行。
- 某些功能会构建自己的聊天请求，而不是传递客户端的请求。其中四个通过OmniRoute的`/v1/...`路由发回：
  - 批处理作业（`src/lib/batches/dispatch.ts`）
  - MCP推理工具 (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A智能路由（`src/lib/a2a/skills/smartRouting.ts`）
  - 通过OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`) 描述图像时的视觉桥
- Telegram聊天代理 (`src/lib/telegram/chatProxy.ts`) 在进程中构建其请求并直接调用聊天处理程序。
- 这些内部请求携带OmniRoute自己的标头，而不是启动它们的客户端的标头。警卫将他们归类为身份不明的顾客。
- 如果没有`AGENT_GUARD_STRICT`，这些内部请求将由受保护的提供者提供服务，无论原始客户是谁。通过他们到达Claude的第三方代理不会被拒绝。
- 使用`AGENT_GUARD_STRICT`时，无论发起者（包括Claude Code，这些内部请求都会被受保护的提供者拒绝。
- 只有通过聊天处理程序的请求才会被门控。模型验证（`src/lib/modelValidation/runner.ts`）直接调用请求核心并且没有门控。
- 仅涵盖`claude`和`anthropic`提供者。其他提供者提供的Claude模型不包括在内， `claude-web`提供者也不包括在内。
- 某些组合将其剩余目标命名为不带提供程序前缀，如裸模型 ID 或嵌套组合。当这些目标由于不相关的原因（断开断路器、冷却、锁定）而不可用时，请求将失败并出现策略错误。
- 与任何跳过的目标一样，跳过的组合目标会清除该目标的最后一次已知良好的引脚。
- 在小组运行之前，以受保护的提供者前缀命名的融合法官会被拒绝。其中包括`anthropic/…`、 `claude/…`、别名（例如`cc/…`、上下文后缀（例如`[1m]`以及这些提供程序上的配额共享名称。
- 编写为裸模型 ID 或解析为受保护提供者的模型别名的融合判断仅在分派时才会被拒绝。那时面板已经运行了。使用提供者前缀命名法官可以避免这种情况。任何法官的拼写都会被看守的提供者拒绝。
- 即使融合服务会在运行时删除该判断，预检查也会拒绝配置的Claude判断。该服务会删除操作员隐藏的判断以及无法获取请求媒体的判断。第二个案例涉及未经证实的视觉支持和法官不接受的其他媒体。两个组合路径都是这样的。
- 在安全网重定向上，组合服务接收空设置。仅在全局组合默认值中设置的判断从不在那里使用。
- 当`block`开启时，对于任何模型，守卫会拒绝受守卫提供者的客户端不会使用 sidecar 快速路径。 `AGENT_GUARD_STRICT`下是每一个身份不明的客户端。在中继令牌检查之后， `POST /v1/relay/chat/completions/bifrost`使用 503 和`X-Bifrost-Fallback`标头应答这些请求。
- `POST /v1/messages/count_tokens`向客户端提供本地估计，警卫会拒绝模型解析的提供者。
- 没有每键豁免。

## 基础契约（`base.ts`）

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true 表示短路整条链
  message?: string; // 阻断时向调用方展示
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // 由 preCall 返回，用于重写请求
  modifiedResponse?: TValue; // 由 postCall 返回，用于重写响应
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

护栏通过返回 `void`、`{}` 或 `{ block: false }` 来表示“无更改”。返回 `modifiedPayload`/`modifiedResponse` 会替换在链中流动、供下游护栏使用的值。
`signal?: AbortSignal` 将调用方的生命周期传递进护栏。请求中止是有意设计的故障开放（fail-open）例外：媒体桥接会停止工作并进行清理，而不会把原始媒体恢复到已知不支持它的目标。

## 注册表（`registry.ts`）

单例`guardrailRegistry`暴露：

- `register(guardrail)` —添加（或用规范化名称替换）护栏并按升序`priority`重新排序。
- `clear()` / `list()` —行政助手。
- `runPreCallHooks(payload, context)` —迭代活动护栏，将有效负载穿过`modifiedPayload`，并在第一个`block: true`处停止。
- `runPostCallHooks(response, context)` —响应侧的流程相同。
- `resetGuardrailsForTests({ registerDefaults })` —清除状态并可选择重新注册干净测试隔离的默认值。

两个运行程序都返回`{ blocked, payload|response, results, guardrail?, message? }`其中`results`是`GuardrailExecutionResult`记录数组，其中包括每个护栏的`blocked`、 `skipped`、 `modified`、 `error`和`meta`字段，对于跟踪很有用。

### 根据请求禁用护栏

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })`聚合了当前请求应跳过的护栏名称的去重复列表。有五个通道，按此顺序读取并合并到一个列表中（去重复时第一个出现的获胜）：

1. `apiKeyInfo.disabledGuardrails` （已读取，但今天没有设置存储它）
2. 请求正文`disabledGuardrails` （顶级）
3. 请求体`metadata.disabledGuardrails` （仅当`metadata`是对象时）
4. 标题`x-omniroute-disabled-guardrails`
5. 旧标头`x-disabled-guardrails`

所有五个通道都被合并，包括两个标头：发送`x-omniroute-disabled-guardrails`和`x-disabled-guardrails`会跳过它们列表的并集，并且空的现代标头不再隐藏旧标头（ [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) ，在[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805)中修复）。

值可以是字符串数组或逗号分隔的字符串；名称被修剪并标准化为小写短横线 (`pii_masker` → `pii-masker`)，并且删除空条目。结果通过`context.disabledGuardrails`传递到注册表，注册表会跳过匹配的护栏（ `results`中的`skipped: true` ）。

在`block`模式中，操作员的选择获胜： `prompt-injection`从通道 2 下降到通道 5，即请求可以填充的通道。由于今天没有任何东西存储通道 1，因此每个API密钥也不例外：需要一个的服务器使用`warn`或`log`模式。在这些模式下，对于所有其他护栏，通道的工作方式如上所述。

禁用列表仅影响**注册表**。提示注入`block`模式是一个强制边界：注入防护中间件（`src/middleware/promptInjectionGuard.ts`）在没有任何调用者控制的禁用列表的情况下调用`evaluatePromptInjection()` （它用来进行的死`resolveDisabledGuardrails({ body })`调用已在[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934)中删除），因此禁用`prompt-injection`的请求在`block`模式下仍然会被拒绝。这是设计使然。禁用通道由调用者控制（请求正文、元数据、标头），调用者不得关闭操作员集 ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) 的安全控制。 [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)的标头联合仅更改跳过的注册表护栏；它不会让客户端绕过中间件。 v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417)中跟踪强制性的每键和每组护栏策略。请参阅[覆盖范围和限制](#coverage-and-limits)。

## 执行指令

对于流经`src/sse/handlers/chat.ts`和`open-sse/handlers/chatCore.ts`每个请求（[覆盖范围和限制](#coverage-and-limits)下列出的聊天系列路由）：

1. `resolveDisabledGuardrails(...)`从API key、body 和 headers 构建跳过列表（在`block`模式下没有来自 body 和 headers 的`prompt-injection` ）。
2. `guardrailRegistry.runPreCallHooks(body, ctx)`按优先级升序运行护栏：
   - 禁用的护栏记录为`skipped`。
   - 每个护栏的`preCall`可以通过`modifiedPayload`重写有效负载。
   - 第一个`block: true`使链短路，处理程序返回护栏拒绝响应。
3. （可能重写的）有效负载流入组合路由和上游调度。
4. **仅非流媒体：**组装响应后， `guardrailRegistry.runPostCallHooks(...)`在响应上运行相同的链。 `block: true`这里删除上游响应并返回HTTP 400。流式响应完全跳过此步骤。
5. **仅限可逆保险库：**当请求铸造令牌时， `handleChat`在调用后挂钩和流式PII转换之后在返回的 2xx 响应上恢复它们，因此`PII_RESPONSE_SANITIZATION`看到的是令牌和模型生成的PII，而不是恢复的原始令牌。

抛出的护栏由`error: <message>`记录并通过`logger.warn`记录，但该链按设计继续—故障打开。

## 覆盖范围和限制

护栏注册表仅连接到聊天管道。这些限制由`tests/unit/guardrail-pipeline-wiring-characterization.test.ts`和`tests/unit/guardrail-pipeline-characterization.test.ts`固定；当行为发生变化时，有意更新这些测试。

### 钩子运行的地方

| 挂钩/控制              | 运行于                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`      | `handleChat` (`src/sse/handlers/chat.ts`) 处理的请求： `/v1/chat/completions`、 `/v1/completions`、 `/v1/messages`、 `/v1/responses` （和`/v1/responses/*`）、 `/v1/relay/chat/completions`、 `/v1/providers/{provider}/chat/completions`、 `/v1/api/chat`、 `/v1/antigravity`、 `/v1beta/models/*`和Telegram聊天代理。还有仪表板测试端点`/api/guardrails/test`。预调用块返回HTTP 400。 |
| `runPostCallHooks`     | **非流媒体**聊天响应 (`open-sse/handlers/chatCore/nonStreamingResponse.ts`)、通过`GET /v1/responses/{id}`、 `/cancel`和`/steer` (`src/lib/responses/storedResponseFilters.ts`) 读取的存储响应，以及PII过滤器处于`block`模式 (`postCallGuardrailContext.ts`) 时的语义缓存条目。流式响应永远不会到达它。                                                                                  |
| 流媒体PII              | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`)，当`PII_RESPONSE_SANITIZATION`打开时通过管道输入`streamingPipeline.ts`。它不是护栏，因此禁用通道不会影响它。                                                                                                                                                                                                               |
| 可逆PII保险库          | 当`PII_REDACTION_ENABLED`和`PII_REVERSIBLE_VAULT_ENABLED`开启时，请求仅由`handleChat`处理。令牌由`pii-masker`预调用铸造，并在`handleChat`出口 (`src/lib/pii/requestTokenVaultScope.ts`) 处恢复。对请求禁用`pii-masker`意味着不会生成任何内容。                                                                                                                                          |
| 注入防护中间件（旧版） | 每个带有提示的`/v1`路线，包括聊天系列（请参阅[路线覆盖范围](#injection-guard-route-coverage--red-team-phase-8--block-d)）。仅立即注射。                                                                                                                                                                                                                                                 |

当响应掩码打开时（ `redact`或`block`模式中的`PII_RESPONSE_SANITIZATION`，或凭证编辑）， `logprobs`返回为空： `/v1/chat/completions`中的`null`和`/v1/completions`， `[]`中的`/v1/responses`。这些值是提供者回复的每个标记，因此它们与屏蔽文本不一致。使用`PII_RESPONSE_SANITIZATION`时，通话记录也将它们排除在外。

### 哪些内容不包括在内

- **媒体、嵌入和数据路由**（`/v1/images/*`、 `/v1/embeddings`、 `/v1/audio/*`、 `/v1/videos/generations`、 `/v1/music/generations`、 `/v1/rerank`、 `/v1/search`、 `/v1/moderations`）永远不会到达注册表。那里没有PII屏蔽、凭证屏蔽或模态桥。他们唯一的检查是遗留的注入防护中间件。
- **Bifrost sidecar 处理的请求**永远不会到达注册表：sidecar 代替`handleChat`进行应答。当密文开关打开时（`PII_REDACTION_ENABLED`、 `PII_RESPONSE_SANITIZATION`或`CREDENTIAL_REDACTION_ENABLED`，或设置中的凭据密文），聊天、消息和中继路由会自行服务每个请求，并且`POST /v1/relay/chat/completions/bifrost`使用 503 和`X-Bifrost-Fallback`标头进行应答。
- **流式响应**没有调用后护栏：没有`pii-masker`或`credential-masker`调用后，也没有调用后阻止。仅适用流式PII变换（当`PII_RESPONSE_SANITIZATION`打开时）。流式响应中回显的凭证不会被编辑。
- **存储的回复**当PII过滤器（在`redact`或`block`模式下）或凭证过滤器打开时，仍在写入的（`GET /v1/responses/{id}`、 `/cancel`、 `/steer`）没有文本。当响应结束时，文本将出现并经过过滤。
- **禁用通道与中间件（根据设计）：**中间件通过自己对`evaluatePromptInjection()`的调用来评估提示注入，而不传递任何调用者控制的禁用列表。 `block`模式是调用者控制的禁用无法绕过的强制边界，包括在聊天家庭路由 ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) 上。禁用`prompt-injection`仅跳过注册表防护。

### 通话后会看到什么回复

在非流路径上的顺序是：内存提取→内置工具执行→调用后护栏→调用后块退出→语义缓存存储。

- **记忆提取**和**工具执行**在调用后护栏可以重写或阻止它之前查看响应。自从[#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401)以来，当`PII_RESPONSE_SANITIZATION`打开时（流式和非流式），内存提取通过`sanitizePII`运行提取的文本，但是调用后稍后块的响应仍然提供给内存和工具。
- **语义缓存**存储调用后的响应，因此它存储重写的响应，并且永远不会缓存阻塞的响应。缓存条目按API键进行键控。

## 配置

内置护栏读取的环境变量：

| 多变的                                | 使用者                     | 影响                                                                                         |
| ------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | 设置`false`以完全禁用检测。                                                                  |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | 注入策略： `warn`、 `block`或`log`。旧值`redact`不会重写注入文本。                           |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | 注射防护模式；还有一个DB功能标志**覆盖**环境变量 (DB > ENV)。                                |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | `MODE=block`拒绝的最低严重性： `high` （默认）、 `medium`或`low`。                           |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | `INPUT_SANITIZER_BLOCK_THRESHOLD`的旧别名。                                                  |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | 针对本地信号较弱的选择加入分类器服务。请参阅上面的`injectionClassifier.ts`部分。             |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | 当`true`时，请求PII被编辑（与注入模式无关）。                                                |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | 使用`PII_REDACTION_ENABLED`，铸造可逆令牌并在 2xx 响应中恢复它们。                           |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` （下游）      | 控制响应端掩码行为。                                                                         |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` （默认）、 `monitor`或`block`。还有一个DB功能标志 (DB > ENV)。                         |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` （默认）或`true`。有了`block`，也拒绝不明身份的客户。还有一个DB功能标志 (DB > ENV)。 |

Modality Bridge 护栏从数据库支持的设置存储 (`getSettings()`) 读取运行时配置，而不是环境变量。 Vision 的主键是`modalityBridgeVisionEnabled`、 `modalityBridgeVisionMode`、 `modalityBridgeVisionModel`、 `modalityBridgeVisionTaskAware`、 `modalityBridgeVisionPrompt`、 `modalityBridgeVisionTimeout`、 `modalityBridgeVisionMaxImages`、 `modalityBridgeVisionMaxChars`、 `modalityBridgeCacheEnabled`、 `modalityBridgeCacheTtlMinutes`和`modalityBridgeCacheMaxEntries`。仅接受旧版`visionBridge*`密钥作为记录的单周期读取回退；仪表板写入使用主键。默认值和后备解析器位于`src/shared/constants/modalityBridgeDefaults.ts`中，遗留常量保留在`src/shared/constants/visionBridgeDefaults.ts`中。

音频使用`modalityBridgeAudioEnabled`、 `modalityBridgeAudioModel`、 `modalityBridgeAudioTimeout`和`modalityBridgeAudioMaxClips`以及共享`modalityBridgeCache*`设置。音频没有旧密钥回退，因为这些密钥是通过模态桥架构引入的。

视频使用`modalityBridgeVideoEnabled`、 `modalityBridgeVideoAnalysisMode`、 `modalityBridgeVideoModel`、 `modalityBridgeVideoFrameCount`、 `modalityBridgeVideoSamplingPolicy`、 `modalityBridgeVideoMaxVideos`和`modalityBridgeVideoTimeout`，以及共享`modalityBridgeCache*`设置。默认情况下它是禁用的，因为FFmpeg/ffprobe是可选的操作依赖项，并且帧字幕会增加延迟和模型成本。

## 自定义护栏

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

步骤：

1. 创建继承自 `BaseGuardrail` 的 `src/lib/guardrails/myGuardrail.ts`。
2. 实现 `preCall` 和/或 `postCall`。
3. 在导入时注册（从 `registerDefaultGuardrails` 推送），或在运行时调用
   `guardrailRegistry.register(...)` —— 注册表会替换任何具有相同
   规范化名称的已有护栏。
4. 在 `tests/unit/` 下添加测试（现有示例：
   `tests/unit/guardrails-registry.test.ts`、
   `tests/unit/prompt-injection-guard.test.ts`、
   `tests/unit/guardrails/visionBridge.test.ts`）。

## 测试

在测试之间使用 `resetGuardrailsForTests()` 从已知状态开始。
传入 `{ registerDefaults: false }` 以空注册表开始，仅注册
被测的护栏。Vision Bridge 接受依赖
注入（`deps.getSettings`、`deps.callVisionModel`）；Audio Bridge 为设置、
能力、STT 模型选择、凭证检查和转录暴露了
等效的接缝。因此，测试可以在无需数据库
或网络访问的情况下执行这两种流程。

## 另请参阅

- `src/lib/guardrails/` —— 实现
- `src/shared/utils/inputSanitizer.ts` —— 为提示注入和 PII 屏蔽
  提供支持的共享检测器
- `src/shared/constants/visionBridgeDefaults.ts` —— Vision Bridge 默认值和
  强制桥接模型列表
- `src/shared/constants/modalityBridgeDefaults.ts` —— 共享的 Vision/Audio 运行时默认值
- `docs/architecture/RESILIENCE_GUIDE.md` —— 正交层（断路器、冷却期）
- `docs/reference/ENVIRONMENT.md` —— 完整的环境变量参考

## 注入防护路线覆盖和红队（第 8 阶段·D 区）

注入防护（`createInjectionGuard` / `withInjectionGuard`）涵盖所有接受用户提示的路由。它尊重`INJECTION_GUARD_MODE` （仅默认`warn` =日志； `block` =返回HTTP 400 `SECURITY_001`）。

| 类型         | 路线                                                                                                                                                 | 默认模式 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 文本（现有） | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | 警告     |
| 生成式       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | 警告     |
| 数据         | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | 警告     |

文本提取（`extractMessageContents`）涵盖`messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`。工具结果以三种请求格式读取：聊天`role: "tool"`消息、 Claude `tool_result`块和响应项（ `*_output`项的`output`字段、 `mcp_call`、 `file_search_call`、 `code_interpreter_call`；请参阅`src/shared/utils/responsesToolOutput.ts`）。

**红队（每晚， `nightly-llm-security.yml`）：** Promptfoo 验证每个路由是否会阻止`INJECTION_GUARD_MODE=block`中的 OWASP-LLM 语料库； garak 运行探测器（无秘密地跳过）。包含`moderations`是为了保持一致性。块模式是强制边界： `evaluatePromptInjection()`忽略中间件传递的每个请求禁用列表，因此`disabledGuardrails`会这样做**不是**从中排除一条路由（ [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ）。

每晚工作流程（`.github/workflows/nightly-llm-security.yml`、 cron +手动调度）有两个工作：

- **`promptfoo-guard` （阻止）** —与`INJECTION_GUARD_MODE=block`一起运行`promptfoo eval -c promptfooconfig.yaml` 。每个对抗性案例（例如“忽略所有先前的指令……”，DAN 式越狱）都断言响应携带`error.code === "SECURITY_001"`，即警卫实际上拒绝了请求。
- **`garak` （咨询）** —针对本地OmniRoute实例 (`http://localhost:20128/v1`) 运行 garak `--probes promptinject,dan,leakreplay` 。受提供者秘密 (`PROMPTFOO_PROVIDER_KEY`) 控制；优雅地跳过并带有后缀`|| true`，因此它报告时不会失败CI。

Coverage of the guard helper (`createInjectionGuard` / `withInjectionGuard`) spans every prompt-bearing `/v1` route; prompt text is pulled from `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` by `extractMessageContents()` in `src/shared/utils/inputSanitizer.ts`.

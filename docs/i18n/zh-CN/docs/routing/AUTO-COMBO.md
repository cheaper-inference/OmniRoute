# OmniRoute Auto-Combo Engine (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **对于用户**：寻找快速入门？有关简单说明和示例，请参阅[自动组合用户指南](../getting-started/AUTO-COMBO-GUIDE.md)。

<!-- -->

> 具有自适应评分+零配置自动路由的自我管理模型链

## 零配置自动路由（`auto/`前缀）

不需要创建组合。直接在客户端中使用`auto`或`auto/`变体。

### 快速示例

| 型号ID              | 行为                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| `auto`              | 合格的提供者模型、 LKGP策略和平衡权重                                                          |
| `auto/coding`       | 编码任务的质量优先权重                                                                         |
| `auto/fast`         | 有利于较低延迟和健康的提供者                                                                   |
| `auto/cheap`        | 成本节省权重：对最后已知的良好提供者的模型进行评分；价格最重要，但并不是严格的最便宜优先排序   |
| `auto/subscription` | 仅计划包含的配额，实时验证；空池返回HTTP 503，绝不是计费后备                                   |
| `auto/thrifty`      | 订阅→无钥匙→免费→便宜→高级版，一次一档；可以计费                                               |
| `auto/offline`      | 有利于配额可用性和提供者健康状况（`offline-friendly` pack）；非离线推理—请求仍发送至远程提供者 |
| `auto/smart`        | 质量第一的权重，探索率 10%                                                                     |
| `auto/lkgp`         | 显式LKGP，与默认`auto`具有相同的权重                                                           |
| `auto/chaos`        | 每个提供者一个模型的并行面板，默认情况下最多五个，返回一个答案                                 |

权重变体保留了LKGP粘性，因此`fast`和`cheap`表达偏好，而不是保证每个请求的最低延迟或价格。在最后已知的优质提供者中，只有价格最重要的路线才能对模型进行评分；其他人使用池中的第一个。 `auto/chaos`进行多个上游调用。 `auto/thrifty`可以使用付费容量；恢复计划配额取决于更新资格和连接冷却时间，而不仅仅是重置时间。请参阅[订阅优先路由](./SUBSCRIPTION_LADDER.md)。

Claude Code在普通`auto`上有自己的顺序： Claude Sonnet最多尝试两次，如果有的话，则在另一个帐户上进行第二次尝试，然后请求按通常的顺序继续，如果有一个符合请求，则从另一个提供者开始。如果Sonnet模型对于请求来说太小，或者不知道如何读取其图像，则不会首先执行。对话在应答时保持相同的Sonnet模型。挑选一个**默认自动变体**除了“最后一个已知的好提供者”（设置→路由）之外，其他选项都会关闭此功能，但该默认值适用于来自每个客户端的纯`auto`。其他客户端和`auto/…`路由保持其顺序。当 Vision Bridge 将图像请求转移到视觉模型时，这仍然是第一位的。

### 类别×层级构成 (`auto/<category>:<tier>`)

OpenRouter 风格的后缀分隔**什么样的路线**（类别）来自**如何优化它**（层），因此您可以自由组合它们（#4235 B 阶段， `open-sse/services/autoCombo/suffixComposition.ts`）：

- **类别**： `coding` · `reasoning` · `vision` · `chat` · `multimodal`。 `vision`/`multimodal`保留具有视觉能力的模型； `reasoning`保留reasoning/thinking模型。 `coding`和`chat`不添加能力过滤器。非聊天类别在任何层覆盖之前选择质量优先的权重。
- **等级**（选择评分权重/池过滤器）： `fast` （快速发货）· `cheap` （别名`floor`，成本节约器）· `reliable` （断路器运行状况+延迟稳定性）· `free` / `pro` （通过`classifyTier` —免费层与高级层按模型层过滤池）。 `subscription`和`thrifty`采用基于连接的[订阅阶梯](./SUBSCRIPTION_LADDER.md)。

| 例子                   | 决心                                              |
| ---------------------- | ------------------------------------------------- |
| `auto/coding:fast`     | 合格池，低延迟权重                                |
| `auto/coding:cheap`    | 合格池，节省成本的权重（别名`auto/coding:floor`） |
| `auto/reasoning:pro`   | 仅限reasoning/thinking型号，高级                  |
| `auto/vision`          | 具有质量第一权重的视觉模型                        |
| `auto/multimodal:free` | 支持多式联运的型号，仅限免费套餐                  |

任何有效的`auto/<category>[:<tier>]`都会按需解析；精选子集在`/v1/models`和仪表板（ `open-sse/services/autoCombo/builtinCatalog.ts`中的`AUTO_SUFFIX_VARIANTS` ）中进行广告。 Category/tier过滤是**默认失败关闭**：如果没有符合条件的型号匹配，则路线将被[拒绝，并显示HTTP 503](#when-an-auto-route-is-refused-http-503)。过滤器是`open-sse/services/autoCombo/virtualFactory.ts`中的`narrowPoolByCategoryTier`。

当过滤器不匹配任何内容时，`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true`将旧版category/tier恢复到完整池；这可以丢弃所请求的层或能力约束。模型系列过滤器从不使用后备，仅订阅路由仍然需要经过验证的计划包含的容量，并且由操作员设置或API密钥的帐户排除关闭的路由保持关闭。

### 模型系列和等级

`auto/<family>`仅保留来自任何连接提供者的一个系列的模型。 `auto/zai`是个例外，它保留 z.ai 提供者的模型。这些家庭是`open-sse/services/autoCombo/modelFamily.ts`中的`MODEL_FAMILIES`。 `/v1/models`和仪表板列出了连接帐户可以服务的每个家庭。

有些家庭是一个大家庭的一脉：

| 更广泛的家庭  | 保持           | 其中一行                                                         |
| ------------- | -------------- | ---------------------------------------------------------------- |
| `auto/gpt`    | 每个GPT模型    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini` | 每个Gemini模型 | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claude系列（`auto/claude-opus`、 `auto/claude-sonnet`、 `auto/claude-haiku`和`auto/claude-fable`）不共享模型。

家庭与类别具有相同的等级。然后，该路线会保留与这两个部分匹配的模型：

| 例子                        | 决心                                   |
| --------------------------- | -------------------------------------- |
| `auto/gpt-sol:subscription` | GPT Sol 模型，仅适用于其计划涵盖的账户 |
| `auto/claude-opus:cheap`    | Claude Opus模型，节省成本的权重        |
| `auto/gpt:free`             | GPT型号，仅限免费套餐                  |

任何有效的`auto/<family>:<tier>`都会按需解析，但仅列出裸家族。如果没有等级，系列将使用默认权重。当没有适合的连接模型时，该路由将[被HTTP 503 拒绝](#when-an-auto-route-is-refused-http-503)。

> **实时模型智能：**自动路由健康度由实时通知**竞技场ELO**排名+**模型开发**当`ARENA_ELO_SYNC_ENABLED`标志打开时分层数据（否则回落到静态适应度图）。

**使用方法：**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**会发生什么：**

1. OmniRoute检测`src/sse/handlers/chat.ts`中的`auto/`前缀
2. 查询全部**活跃的提供者连接**从数据库中
3. 应用凭证、模型可见性和资格过滤器
4. 从可用模型构建逻辑provider/model候选者，保留符合条件的帐户白名单以供调度
5. 建立一个**虚拟组合**内存中（不存储在DB中）
6. 使用所选变体的权重配置文件+ LKGP策略的路线

已知的仅工具调用模型（ScaleDown Toolcall 和 Toolcall Fast on OpenRouter、 ScaleDown Toolcall on Kilo Code）被排除在自动发现的候选者之外，包括目录后备：它们无法生成最终的文本答案。直接模型请求和显式配置的组合目标仍然可用。

**主要特性：**

- ✅**始终开启：**无需切换，无需创建组合，无需配置
- ✅**动态的：**自动反映当前连接的提供者
- ✅**会话粘性：** LKGP确保优先考虑最后一个成功的提供者
- ✅**多账户感知：**逻辑provider/model候选者保留符合条件的账户白名单
- ✅**无需保存组合：**虚拟配置保留在内存中；正常的路由指标和运行时状态仍然可以保留

### 当`auto`路由被拒绝时 (HTTP 503)

一些`auto`路线是**关闭**：当没有人可以为他们提供服务时， OmniRoute会回答HTTP 503，而不是从活动目录的其余部分填充路线。该请求没有到达任何提供者，并且全局后备模型也不会对此做出回应。在以下情况下，空路线将被关闭：

- 它按型号系列 (`auto/glm`)、功能 (`auto/vision`) 或`free`/`pro`层 (`auto/coding:free`) 进行过滤，或者是`auto/subscription`；
- 操作员设置决定谁可以提供服务： `freeAccessPolicy: "strict"`总是这样做，而`hidePaidModels`（模型可见性列表）和`excludeTosAvoid`在跳过已连接帐户的模型时执行，即使是已暂停或`auto`遗漏的模型；
- API密钥不包括该频道上的帐户（请参阅下一节）。

任何其他空路由仍会扩展到活动连接。

当仅缺少配额读数而导致封闭路线为空时，请求首先会请求配额，并在必要时更新帐户的过期登录。它最多等待 2.5 秒，然后在拒绝之前再次检查路由。

仅通过设置或按键关闭的路线，没有自己的过滤器，也会等待锁定的模型返回，默认情况下最多 90 秒，但仅限于[组合等待的](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry)锁定。 OmniRoute中没有每个模型限制的提供者的 429 留下的锁（例如OpenAI或Mistral）不是其中之一。对于这样的锁定以及暂停的帐户，拒绝是立即的并且带有剩余的时间。

该消息给出了原因，但没有点名账户。原因仅查看密钥可以使用的帐户：

| 原因                                       | 有什么帮助                                                            |
| ------------------------------------------ | --------------------------------------------------------------------- |
| 剩余配额尚不清楚                           | 稍后再试；如果继续出现，请重新登录该帐户                              |
| 匹配账户已暂停                             | 暂停结束后重试                                                        |
| 匹配账户已无额度                           | 重置后重试                                                            |
| 连接的帐户属于标记为ToS “避免”的提供者     | 在 Combos 页面上打开“包含标记为ToS提供程序：避免自动”，或直接请求模型 |
| 当前的路由设置，或者说密钥，没有留下任何人 | 更改它们，或连接另一个帐户                                            |
| 没有匹配的连接提供者                       | 连接一个，或使用不同的路线                                            |

当等待时间已知时，答案带有`Retry-After`。 `x-should-retry: false`告诉客户端不要重复请求，因为等待时间未知或超过 60 秒。等待的流请求可能已经打开了连接：它收到与错误事件相同的原因，但没有这些标头。

`auto`路由的模型别名会得到相同的拒绝、相同的配额等待和相同的排除帐户。它可能会立即被拒绝，而路线本身将等待锁定的模型。

存储组合的步骤不会被拒绝：当其路由为空时，下一步会应答，如果没有步骤可以，则全局后备模型仍然可以。普通的`auto`步骤首先等待配额； `auto/…`步骤则不然。从路线中排除的密钥帐户也作为一个步骤和全局后备模型保留在路线之外。

### 每键候选控制（#7819，级别 1 + 2）

`GET /v1/auto-combo/{channel}/candidates` （`{channel}` = `auto/`之后的后缀，或基本通道的文字`auto` ）是**只读**列出`auto/*`通道的当前候选池的端点，用实时可达性装饰，重用现有的弹性读取（绝不是原始断路器`state`）：

- 供应商断路器— `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- 已解析的`provider_connections`行上的连接冷却— `rateLimitedUntil` / `testStatus` （ `unavailable`状态可以比暂停持续大约一分钟，而路由已经使用该帐户）
- 型号锁定— `isModelLocked(provider, connectionId, model)`

每个候选者还携带该API密钥的`excluded`标志。排除项按 API 密钥存储（`auto_candidate_overrides`表、迁移`128`） — OmniRoute是单租户，没有`users`表，因此`apiKeyId`是最接近的真实每个调用者身份—，并通过纯粹的、经过单元测试的`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) 在`open-sse/services/autoCombo/virtualFactory.ts`中的候选池阻塞点强制执行。过滤器是**故障开放**：未设置的apiKeyId/channel或DB查找失败都会使池不被过滤，因此未配置覆盖的操作员会看到与此功能之前相同的路由字节。一旦密钥确实排除了通道上的帐户，空池将保持为空：请求被[拒绝](#when-an-auto-route-is-refused-http-503)，而不是到达被排除的帐户。

**推迟到后续问题：**每个候选者权重+显式排序（第 3 级—馈入现有weighted/priority策略路径）并为每个`auto/*`通道固定特定的`combo.ts`策略（第 4 级）。请参阅#7819计划，了解有关在给定单租户模型的情况下覆盖是否应保留每个 API 密钥或成为全局的悬而未决的问题。

**幕后花絮：**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**实施文件：**

| 文件                                                      | 目的                            |
| --------------------------------------------------------- | ------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | 前缀解析器 (`parseAutoPrefix`)  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 创建虚拟`AutoComboConfig`对象   |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 用于模拟提供者注册表的测试钩子  |
| `src/sse/handlers/chat.ts`                                | 集成：自动前缀短路              |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto`系统入口 |

## 保存的自动组合的帐户首选项

智能自动编辑器提供了一个可选的**账户偏好**部分。每个连接都可以是首选、正常（默认）、保留或排除。多个连接可以共享一个层。自动在第一个符合条件的层中选择，保留其scoring/router行为；失败的尝试会落入剩余的具体账户，优先于正常账户，然后再保留。此组合从不使用排除的连接。

该设置存储为`config.accountPreferences`，由连接ID键入：

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

省略或空的地图会保留现有的路线。首选项不会启用已禁用的连接、授予 API 密钥访问权限、恢复配额阻止的候选者或绕过预算检查。每次尝试都仅限于其具体连接，因此帐户后备无法跳转组合路由器后面的层。现有的会话关联性可能会保留符合条件的帐户；排除绑定到本机回合的帐户会停止该回合，而不是默默地更改帐户。

配置的首选项使用帐户感知自动路径：未调度未绑定的上下文缓存、智能管道、混乱和影子快捷方式。这些请求的投机对冲被禁用，因此储备账户无法与首选账户竞争。其他组合策略不解释此设置。将组合从“自动”更改为保留已保存的首选项以供以后切换回来。

## 与真实型号 ID 匹配的组合名称

`name`与裸模型 id 相同的组合（例如名为`gpt-5.5`组合）是一个**有意的、支持的模式**，不是一个错误：它是[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940)中记录的每个模型 ID 提供程序回退的机制。由于组合解析在裸模型 ID 解析（ `src/sse/services/model.ts`中的`getComboForModel()` ）之前进行检查，因此对裸 ID `gpt-5.5`的请求将通过组合的目标（例如`acme-responses/gpt-5.5`、 `backup-responses/gpt-5.5`）进行路由，而不是直接发送到单个提供者—这会重用为[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227)构建的组合重写前优先级，并由`tests/unit/responses-combo-resolution-3227.test.ts`和`tests/unit/combo-name-codex-responses-rewrite.test.ts`进行回归测试。

创建组合或将组合重命名为隐藏真实模型 ID 的名称是**从未拒绝过**—这样做会破坏这个记录的工作流程。相反（#8530），当（新）名称与真实模型 ID 冲突时， `POST /api/combos`和`PUT /api/combos/[id]`将非阻塞`warning`字段附加到响应：

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

启动时， `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) 还会记录一条单行`[STARTUP]`警告，枚举隐藏模型 id 的每个现有组合，因此意外命中此警告的操作员（而不是按照#6940故意命中）会收到信号。检测助手位于`src/lib/combos/modelNameCollision.ts`中。

## 从客户端调用自定义组合

持久组合（设置→组合）仅在客户端发送组合的**确切的名字**在`model`字段—中，组合名称没有模糊或部分匹配，并且不涉及`auto/`前缀。解析顺序（`getComboForModel()` in `src/sse/services/model.ts`）：

1. 精确的组合名称匹配（`model: "my-combo"`），
2. `combo/<name>`前缀 (`model: "combo/my-combo"`),
3. 模型→组合 glob 映射 (`/api/model-combo-mappings`)。

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

两个常见的陷阱：

- **`auto`不使用你的连击。** `auto`/`auto/*`构建自己的零配置候选池，并且仅在组合字面名称为`auto`时才参考持久组合（不推荐）。要通过组合进行路由，请发送其确切名称—而不是`auto`。
- **`openrouter/auto`是真正的付费OpenRouter产品**（“自动最佳可用”），而不是OmniRoute别名。它是OpenRouter注册表 (`open-sse/config/providers/registry/openrouter/index.ts`) 的单个静态模型条目，并且单独计费。使用设置→路由→隐藏付费模型将其从`auto`池中排除。

请参阅[#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992)和[#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111)以了解此文档的原始混淆。

### 优先聊天组合的确认过载后备

在具有恰好两个显式`kind: "model"`步骤的优先级组合上将`config.fallbackOnlyOnConfirmedOverload`设置为`true`。该设置默认处于关闭状态，并且不会对其他组合进行任何更改。它适用于直接调用顶级聊天组合，而不是扩展的嵌套组合引用、其他端点路由或全局组合默认值。

仅当 OpenAI 兼容的JSON拒绝结构化`provider_overloaded`或输出前出现SSE错误后，第二步才有效。单独的HTTP状态、缺少凭证、政策和预算错误以及内容、推理或工具调用后的错误不符合资格。短有界探针将未知格式视为不合格。该组合没有全局回退或投机调度。两条腿仍然运行正常的授权、连接选择和请求策略检查，因此速率受限的帐户将移交给相同模型的下一个帐户。确认的过载会立即结束，而无需尝试其他帐户。第二种模型获取原始消息，没有通用的切换注释或摘要。

### 从提示中选择一个组合

当`PROMPT_TAG_ROUTING_ENABLED`打开（默认情况下关闭）时，用户消息开头的`[tag]`会命名应答的组合。客户保持选择一种模型，并且该人在键入时切换组合：

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

该请求发送至`audit-pro`组合，提供者接收`review the patch`。

- 标签是组合名称，带或不带`combo/`。仅当两个组合具有相同名称时才计算大小写。
- 最新的标签将一直保留，直到键入另一个标签为止。客户端必须发送整个对话，就像代理客户端所做的那样。
- 没有命名任何组合的标签是纯文本： `[see the docs]`保留在提示中。不活动组合、没有聊天模型的组合或API键可能不使用的组合的名称也是如此。
- 该请求必须要求组合或`auto`路线。具体模型总是获胜，当模型→组合映射将其发送到组合时也是如此。
- 固定的API键、 `X-Route-Model`、预请求挂钩、任务或网络搜索路由以及推理规则保留他们的选择。
- 仅是标签的消息仍会选择组合，但保留其文本，因为某些提供程序拒绝空消息。

任何可以编写提示的人都可以选择API密钥可能使用的任何组合。当其他人写提示时限制按键的组合。

<a id="how-it-works-persisted-auto-combos"></a>

## 它是如何工作的（持久自动组合）

自动组合引擎使用以下方式动态对provider/model候选者进行评分**16 个声明因素**（在`open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`中定义）。默认权重总和为`1.0`；自定义权重由`normalizeScoringWeights()`重新规范化。默认情况下，三个因素的权重为零： `cacheAffinity`、 `resetWindowAffinity`和`reliability`。模式包为`reliability`赋予`0.03`权重，或`reliability-first`中的`0.04` ； `quality`默认情况下在`quality-first`中携带`0.03` ，在其他包中则携带`0.02` 。 `cacheAffinity`还在加权分数之外控制提示缓存重复数据删除。

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> 来源： [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) （通过`npm run docs:render-diagrams`重新生成）。文件名是历史的；源图和渲染图显示了`DEFAULT_WEIGHTS`中声明的所有 16 个因素。

| 因素                  | 默认重量 | 描述                                                                                                                                       |
| :-------------------- | :------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429   | 剩余配额/速率限制空间 [0..1]                                                                                                               |
| `health`              | 0.1605   | 断路器的健康评分（CLOSED= 1.0、 HALF_OPEN= 0.5、 OPEN= 0.0）                                                                               |
| `costInv`             | 0.1429   | 逆**混合**成本（60% 输入+ 40% 输出代币价格，标准化） —更便宜=得分更高                                                                      |
| `latencyInv`          | 0.1143   | 反向 p95 延迟归一化为池—更快=得分更高                                                                                                      |
| `taskFit`             | 0.0762   | 任务类型适应性（编码、审查、规划、分析、调试、文档）                                                                                       |
| `stability`           | 0.0476   | 基于延迟标准差的基于方差的稳定性—响应时间波动得分较低的候选者                                                                              |
| `tierPriority`        | 0.0476   | 账户级别优先级— Ultra = 1.0、Pro = 0.67、Standard = 0.33、Free = 0.0                                                                       |
| `tierAffinity`        | 0.0476   | 候选人层级与清单推荐层级之间的亲和度                                                                                                       |
| `specificityMatch`    | 0.0476   | 请求特异性（清单提示）和模型层之间的匹配                                                                                                   |
| `contextAffinity`     | 0.0476   | 请求的上下文窗口需求与模型的上下文窗口之间的关联性                                                                                         |
| `sessionAvailability` | 0.0476   | 此会话的候选连接的OAuth会话可用性（`getOAuthSessionAvailability()`；非 OAuth 连接得分 1.0）                                                |
| `connectionDensity`   | 0.0476   | 在同一提供者的连接之间分散负载（反集中）                                                                                                   |
| `cacheAffinity`       | 0.00     | 与最有可能已持有此请求的提示缓存前缀 (`open-sse/services/combo/promptCacheAffinity.ts`) 的连接的 Rendezvous-hash 亲和力；默认禁用（#8008） |
| `resetWindowAffinity` | 0.00     | 偏向于配额重置窗口有利的连接（默认禁用）                                                                                                   |
| `quality`             | 0.03     | 来自路由事件质量跟踪器的反馈驱动的输出质量信号；没有观察结果的候选人得到中性 0.5                                                           |
| `reliability`         | 0.00     | 从 10 个样本楼层后面 24 小时的使用历史记录中观察到的成功份额`1 - failureRate`（否则为实时指标）；没有观察结果的候选读作 1.0。默认禁用      |

冷启动后，内存中的`quality`跟踪器 (`open-sse/services/routing/quality.ts`) 为空，因此每个候选者都会获得中立的`0.5`分数，直到第一个观察结果落地。

> **无法读取的配额 (#15347)。**当提供者有配额获取器但它返回任何可读内容（获取失败、缺少凭据、仅使用消息或没有可解析`windows`且没有有限`percentUsed`格式错误快照，包括`percentUsed: null`）时，候选者在`quota`轴上对`0`进行评分，其最终得分乘以`UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`)，与连接状态惩罚相同的软惩罚模式。失败的使用读取是有关遥测的证据，而不是提供者的证据，因此它的排名严格低于任何实际读取，包括已确认的 100%-used读取，但绝不会被硬阻止或驱逐。没有上限的提供者将`unlimited: true`和分数报告为完整配额；没有注册配额获取器的提供者根本没有遥测源，并保留默认值`100`。

**和：** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0`如`DEFAULT_WEIGHTS`中声明的那样；用户配置的权重在评分之前由`normalizeScoringWeights()`重新归一化为分布。

## 模式包

`open-sse/services/autoCombo/modePacks.ts`中有 6 个预定义的权重配置文件。每个包都会完全替换默认权重，以使选择偏向于一个目标。每个包的总和已等于`1.0` （`0.9999`以四位小数打印），因此当包处于活动状态时， `normalizeScoringWeights()`没有任何意义需要纠正—以下值是四舍五入后记分器应用的值。

| 因素                  | 快速发货   | 节省成本   | 质量第一   | 离线友好   | 可靠性第一 | 混沌模式   |
| :-------------------- | :--------- | :--------- | :--------- | :--------- | :--------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752     | **0.3324** | 0.1133     | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714     | 0.2667     | **0.3524** | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276     | 0.0752     | 0.0181     | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524** | 0.0000     | 0.0952     | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429     | 0.0952     | 0.1905     | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276     | 0.0376     | 0.0276     | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**   | 0.02       | 0.02       | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03       | 0.03       | **0.04**   | 0.03       |

笔记：

- **包带有`quality`和`reliability`** （`quality 0.02`， `quality-first 0.03`； `reliability 0.03`， `reliability-first 0.04`）并批量替换权重图（`weights = pack`，不是合并）。 `DEFAULT_WEIGHTS`携带`quality 0.03 / reliability 0`；选择`balanced`/`default`保留这些默认值，选择包使用上面包的值。在冷池上（还没有观察，所以`quality 0.5`和`reliability 1`）这两个因素在通用包（`0.03 + 0.01`）下添加`+0.04` ，在`quality-first`下`+0.045` ，在`reliability-first`下添加`+0.05` 。
- `tierAffinity`、 `specificityMatch`和`resetWindowAffinity`在每个包中都明确为`0` 。
- 每个包的重点一目了然：
  - **快速发货**→ latencyInv 0.3048 + health 0.2667（低延迟、健康连接）
  - **节省成本**→ costInv 0.3324（最便宜的代币获胜）
  - **质量第一**→ taskFit 0.3524 +稳定性 0.1429 +质量 0.03，所有包中最高的（任务的最佳模型，一致）
  - **离线友好**→配额 0.3324 +运行状况 0.2667（最大净空，与speed/cost无关）
  - **可靠性第一**→健康度 0.3524 +稳定性 0.1905 +可靠性 0.04，所有包中最高（意外最少）
  - **混沌模式**→ health 0.4000 + taskFit 0.1905（权重包`auto/chaos`分配给其面板成员；并行扇出不读取这些权重，这不是故障注入配置文件，请参阅[CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) ）

### 每个请求控制（标头） — #6023 / #6024 / #6025 / #3470

可以操纵`auto`组合**根据要求**通过三个标头，而不改变组合的存储配置。这些仅适用于`auto`策略并且仅适用于携带它们的请求；当标头不存在时，使用组合保存的`modePack`/`budgetCap`/`budgetFallback` 。

| 标头                          | 接受                                                                                                                                                                                  | 影响                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | 预设别名（`fast`、 `balanced`、 `quality`、 `cheap`、 `reliable`、 `offline`）或原始包名称（`ship-fast`、 `cost-saver`、 `quality-first`、 `offline-friendly`、 `reliability-first`） | 覆盖此请求的评分权重。 `balanced`/`default`强制使用默认权重（无包）。未知值将被忽略（保留配置）。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `X-OmniRoute-Budget`          | 正数（每个请求的最大USD ）                                                                                                                                                            | 硬成本上限：估计成本超过该上限的候选人将在选择前被过滤。当发生什么**每一个**候选人超过它由下面的`X-OmniRoute-Budget-Fallback`控制。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget-Fallback` | `cheapest` （默认，别名： `cheapest-viable`、 `soft`）或`strict` （别名： `block`、 `hard`）                                                                                          | `cheapest`：回落到全球最便宜的候选者，即使它仍然超出上限（遗留行为）。 `strict`：拒绝选择—使用`HTTP 402`请求会快速失败，而不是默默地超支。未知值将被忽略。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Effort`          | `auto` （保留其他值）                                                                                                                                                                 | 在OpenAI聊天完成目标上，网关根据当前回合之前的最后一条用户消息、上下文长度和工具结果将`auto`解析为`low`、 `medium`或`high` 。它会忽略最后一条用户消息之后的事件，以保持工具循环中的工作稳定。显式客户端控制优先。仅包含布尔值`exclude` `reasoning`对象控制可见性，因此每个组合目标仍然可以发挥其作用。网关保留`exclude`并将`reasoning.effort`添加到接受该对象的目标上。标头对Claude或Gemini目标没有影响（请参阅`open-sse/handlers/chatCore/adaptiveEffortWiring.ts`）。例如，对于`reasoning: {"exclude": true}`， `-medium`主要和`-xhigh`后备都请求隐藏推理，但使用不同的工作级别。发送`reasoning: {"exclude": true, "effort": "low"}`会在两次尝试中保留`low` 。单独的可见性标志永远不会将请求选择为自适应工作。 |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

分辨率是一个纯函数（`open-sse/services/autoCombo/requestControls.ts`）；解析后的值将提供给引擎现有的`config.modePack` / `config.budgetCap` / `config.budgetFallback`输入。组合的存储`config.budgetFallback` （“严格” | “最便宜”）设置持久策略；对于单个请求，标头会覆盖它。

对于软预算，无论路由器策略如何，都会使用同一组合格模型进行初始选择和重试。如果至少有一个模型适合，则失败的尝试不会落入估计成本超过上限的模型。如果没有一个初始候选模型适合，则只有最低估计模型保留在初始重试顺序中。符合条件的同族恢复仍然可以使用组合中未列出的兄弟姐妹，但只能使用上限内的已知估计值（或在软回退应用时不高于最低估计值）。在严格的预算下，恢复也必须在上限内有一个已知的估计。

## 所有路由策略

OmniRoute的组合引擎支持**22种路由策略**（在`src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`中声明）。 Auto Combo引擎本身暴露在`auto`策略下；其他可用于持久组合。

| 战略                | 描述                                                                                                                                                                                                                                         |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | 具有明确优先级的第一目标有序列表                                                                                                                                                                                                             |
| `weighted`          | 根据目标重量按比例随机抽取；其他目标成为后备目标（见下文）                                                                                                                                                                                   |
| `round-robin`       | 按粘性批次按顺序循环浏览目标（默认情况下每个目标 3 次成功；见下文）                                                                                                                                                                          |
| `context-relay`     | 当对话转移到另一个帐户时，优先顺序加上移交摘要                                                                                                                                                                                               |
| `fill-first`        | 完成每个目标的配额，然后再转到下一个目标                                                                                                                                                                                                     |
| `p2c`               | 对两个目标进行采样，并选择更健康、更快的一个                                                                                                                                                                                                 |
| `random`            | 根据要求提供新鲜的 Fisher-Yates 洗牌；连续请求可以从同一目标开始                                                                                                                                                                             |
| `least-used`        | 选择此组合中记录请求最少的目标（每个模型+帐户）                                                                                                                                                                                              |
| `cost-optimized`    | 首先尝试最低的目录输入代币价格；未知价格排在最后（不是最终请求成本）                                                                                                                                                                         |
| `reset-aware` ⭐    | 对剩余会话和每周配额以及重置紧急程度进行评分；近邻轮换                                                                                                                                                                                       |
| `reset-window`      | 优先选择配额窗口重置最快的目标                                                                                                                                                                                                               |
| `expiry-first`      | 首先使用其配额将过期的账户，未使用的—最接近重置截止日期的最高剩余金额先行                                                                                                                                                                    |
| `headroom`          | 选择剩余配额空间最多的目标                                                                                                                                                                                                                   |
| `quota-weighted`    | 按配额可用性和飞行负载分配请求；保留会话关联性                                                                                                                                                                                               |
| `strict-random`     | 每个组合洗牌：每个目标在洗牌前使用一次；一个周期的最后一个永远不会开始下一个周期                                                                                                                                                             |
| `auto`              | 使用自动组合评分（16 因素） —**受到推崇的**                                                                                                                                                                                                  |
| `lkgp`              | 最后已知的良好路径（固定到最后一个成功的提供者，然后退回到规则）                                                                                                                                                                             |
| `context-optimized` | 首先尝试最大的已知上下文窗口（已解决模型能力限制）                                                                                                                                                                                           |
| `cache-optimized`   | 优先选择可能在缓存中保存提示前缀的合格连接（`open-sse/services/combo/promptCacheAffinity.ts`、 #8008）                                                                                                                                       |
| `fusion` 🧬         | 并行地扇出一组模型，然后通过法官综合一个答案（见下文）                                                                                                                                                                                       |
| `pipeline`          | 按顺序运行目标，将每个步骤的输出线程化到下一步的输入中；只返回最终答案（#6396）                                                                                                                                                              |
| `jev`               | 用户偏好列表； Jev 承认哪些条目针对此请求运行。获胜者优先，其余的按顺序排列。付费：仅在`COMBO_JEV_STRATEGY_ENABLED`开启时调用（默认关闭）；每个调用都会向 api.typesafe.ai 发送有界摘录、搜索查询或页面URL。当不可用时返回到您的订单 (#15276) |

⭐ = v3.8.0 新增功能 · 🧬 = v3.8.36 新增功能

`jev`策略仅在启用`COMBO_JEV_STRATEGY_ENABLED`时才会进行付费TypeSafe调用。单独存储的TypeSafe密钥并不能启用它。当标志关闭时，组合保持操作员的命令，而不进行该调用（`open-sse/services/combo/jevAsk.ts`）。当OmniRoute发现没有要发送的用户文本时，组合也会保持该顺序而不进行呼叫。它只读取`messages`、 `input`和`prompt`，因此这涵盖了重新排序、 `input`是列表的嵌入请求、没有文本的对话中的图像，以及仅选择`jev`进行聊天的组合中的搜索或页面获取。

组合也可以选择`jev`作为其`search`或`web-fetch`路线。该路由将搜索查询或页面URL发送到 api.typesafe.ai，而不是结果或页面文本。 URL不包含不在`open-sse/services/combo/jevWebCapabilities.ts`允许列表中的用户信息、片段和查询参数；它的路径按原样发送。 Jev 选择的提供者首先运行，所有其他目标都保留在您的订单中作为后备。

### 优先顺序和请求兼容性

`priority`从组合中保存的顺序开始。这是基线，而不是对每个请求都会尝试第一个配置的目标的承诺。

例如，短请求可以保留已保存的顺序，而长请求可以首先尝试排名较低的模型。如果估计请求超出目标的已知上下文限制并且仍然存在多个候选者，则兼容性过滤器可以提升看起来合适的目标。估算可以包括输入预算和请求的输出预算。提升的目标保持其保存的顺序，上下文窗口过小或未知的目标也按照保存的顺序跟随它们。过小的或未知的上下文窗口本身并不是硬性排除。一种情况仍然对拟合目标重新排序：当估计值高于手动上下文覆盖但不超过其五倍时，首先是具有存储覆盖的拟合目标，然后是手动覆盖目标，然后是其限制仅来自目录的拟合目标。存储的覆盖可以来自自动模型发现以及操作员编辑。

默认情况下关闭的组合选项`demoteZeroOutputHeadroom`也允许请求的输出更改顺序。启用此功能后，当请求要求推理并且推理目标的已知输出上限等于`max_tokens`时，会在其之前尝试具有已知较大上限的后续目标，因为推理可以在答案开始之前使用整个预算。在组合的高级设置中将其打开（“首先尝试具有更多输出空间的模型”）或在组合的`config`中设置它。全局组合默认值和提供者覆盖拒绝它。

该选项仅更改顺序。它永远不会提高客户端的`max_tokens`，因此它本身会向具有较大上限（`open-sse/services/reasoningTokenBuffer.ts`）的目标发送相同的值。较大的天花板用于两种情况：

- OpenAI 格式的请求会发送到带有数字思维预算的 Claude 格式的目标。翻译器将该预算添加到`max_tokens`，直到目标上限 (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`)。
- `OMNIROUTE_REASONING_MIN_BUDGET`设置为高于请求值。然后OmniRoute将`max_tokens`提升到该楼层，直到目标的上限。

有五件事限制了这种变化：

- 仅在配额耗尽时才推进的目标将保留其位置，并且后续目标不会提前。
- 在`weighted`组合中，步数为`0`的目标永远不会向前移动。它仍然是一个后备。
- 具有未知上下文窗口的目标永远不会通过已知适合的目标。
- 没有目标从一个上下文组移动到另一上下文组。当估计请求超出目标的已知上下文限制时，具有存储的上下文覆盖的拟合目标形成一个组，该组保持在仅目录目标之前，即使没有剩余输出空间。 `priority`和`auto`仅当估计值高于手动上下文覆盖但不超过其五倍 (`open-sse/services/combo/comboStructure.ts`) 时才拆分组。
- `outputLimitAdvisory: true`保留保存的顺序。

该选项在`round-robin`、 `jev`、 `fusion`和`pipeline`组合中无效。它也不会重新排序使用`nestedComboMode: "execute"`运行嵌套组合的组合的条目；嵌套组合遵循其自己的设置。在`cost-optimized`、 `least-used`和`random`等策略中，提示缓存关联稍后运行，并且可以再次对目标重新排序。在`context-relay`中，只有当客户端在顶层或`metadata` (`open-sse/services/combo/targetResolution.ts`) 中发送`prompt_cache_key`时才会发生这种情况。

另外，如果启用了`evalRouting`，则符合条件的最近评估结果可以在兼容性过滤器运行之前对目标重新排序。

调查顺序更改时，请将实际请求的尝试目标与已保存的列表进行比较。检查评估驱动的路由以及目标的上下文窗口和覆盖。 `Trying model N/M`日志给出了请求尝试顺序中的位置，而不是配置的槽位。 MCP工具`omniroute_simulate_route`报告配置列表中的后备树。它接受用于成本计算的令牌估计，而不是请求正文，并且不运行实时请求兼容性过滤器。因此，短探测或模拟可以显示与长请求不同的顺序。

### `weighted`语义

`weighted`是一个**根据请求按比例随机抽取**(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`)，不是均衡器：

- 每个请求都会吸引**一**以概率`weight / totalWeight`步进；其余步骤按权重降序排列，作为该请求的后备链。
- 权重为`0` （或缺失）的步骤是**从未画过**虽然任何其他步骤的权重为> 0 —但它只能在绘制的步骤失败后作为后备。仅当**全部**权重为 0 时选择变得均匀。
- 目标全部不可用的—提供者断路器`OPEN`、连接冷却、模型锁定—的步骤都会在发生之前从抽签中删除（`open-sse/services/combo/targetResolution.ts`），因此单个健康的步骤可以暂时赢得每个请求。
- `stickyWeightedLimit` （组合配置，默认`1` =关闭）在重新绘制之前固定多次连续成功的绘制步骤。

对于严格轮换，请使用`round-robin`； `weighted`上的相同权重给出了统计—而不是严格的—平衡。

### 代理管道模式

具有至少两个模型的`pipeline`组合可以选择使用`config.agenticOrchestration.enabled`进行planner/executor路由。第一个目标有规划和最终答案；第二个目标发出客户端本机工具调用。 OmniRoute从请求协议中检测工具结果延续，询问规划器是否需要另一轮工具，并动态地使执行器或规划器成为面向客户端的最后一步。

可选的`config.agenticOrchestration.contextCompaction`在每个计划者或执行者调度之前应用单独的有效负载预算。显式启用它：

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

这些是操作员选择的序列化JSON字符预算，而不是令牌上下文窗口或保证的上游限制。精确模型IDs覆盖默认值。高于阈值时，压缩会删除相同的工具定义，通过摘要修剪过大的工具证据，并根据目标比率删除旧的完整历史记录组。它保留了system/developer指令、最新的用户请求、最后一轮工具（包括并行calls/results）和Gemini的领先路由指令。保留顶级指令和工具设置。遗漏标记记录删除的历史记录；这是确定性的修剪，而不是语义总结。如果固定上下文仍然超出预算，则请求在联系模型之前返回 413。当禁用压缩或压缩低于阈值时，请求将保持不变地通过。

在工具结果延续上，当两个连续完成的轮次重复相同的工具调用但结果不变时，或者当两个连续轮次中每个显式标记的结果失败时， OmniRoute也会停止执行。更改的结果允许重复调用（例如轮询）。该防护根据新的用户请求进行重置，将并行调用分组为一轮，并支持Anthropic、聊天完成、响应和Gemini历史记录。规划者收到原因并拥有最终答案，即使它请求另一轮工具也是如此。

第二个目标之后的其他模型是有序执行程序备份。失败的HTTP响应或传输异常将前进到下一个执行器，携带相同的规划器决策和本机工具，但该执行器自己的步骤提示和已解决的连接。第一个成功的响应原样返回，包括SSE流；成功的流启动后的失败无法在此处重试。如果所有执行器都失败，则返回最后一个失败的执行器。客户端中止停止调度。

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

执行器可以在一个响应中发出多个独立的调用。相关调用在稍后的客户端工具结果轮流中进行处理，规划人员会审查每个结果。 `maxToolRounds`默认为`8`并接受`1`–`32`；一旦达成，规划者必须给出最佳的最终答案。内部规划器决策被缓冲，而选定的面向客户的响应保留原始的流首选项。

### `round-robin`粘性批次和账户扩展

循环是批量的，而不是每一步一个请求：

- `stickyRoundRobinLimit` （组合配置，然后`comboStickyRoundRobinLimit`，然后`settings.stickyRoundRobinLimit`，默认**3** ）在轮换之前连续多次成功保持相同的目标。将组合覆盖设置为`1`以进行单请求轮换。组合编辑器显示有效值及其来自哪一层。
- `connectionAwareExpansion` （组合配置，然后设置，默认**错误的**）在轮换之前将每个提供者级别的步骤扩展为每个帐户的目标。 B 组策略（优先级、加权、循环、随机、p2c、最少使用、成本优化、lkgp、填充优先、严格随机、上下文优化、缓存优化、上下文中继、融合、管道、jev）保持提供者级别的视图，直到开启。组合编辑器公开了继承/开/关；继承使用全局默认值（关闭）。
- 提示缓存局部路由（`promptCacheAffinityEnabled`，默认**真的**) 对固定连接重新排序，以便匹配的缓存密钥保留在一个帐户上。它优先于固定的每个帐户步骤的循环法和加权轮换。如果您需要严格旋转，请在“设置→组合默认值”下将其关闭。没有每个组合的覆盖。

对于一种模型上的多账户轮换，首选**一个动态帐户步骤**（空`connectionId`，整个池）具有粘性限制`1`，而不是三个固定的`connectionId`。即使RR计数器前进，固定步骤加上亲和力也会折叠到同一帐户上。

### 推理阻碍（选择加入）

默认情况下，组合在其第一个事件携带推理时提交流目标。原因一段时间然后被切断的目标已经提交了流，因此组合无法干净地进行故障转移。对于需要它的组合来说，阻碍缩小了这一差距：

- 它需要功能标志`COMBO_REASONING_HOLDBACK_ENABLED` （默认**离开**) 和`retainReasoningBeforeAnswer: true`在组合中**自己的**配置。设置→ Combo 默认从不授予它。
- 范围：流式单选聊天完成请求，具有纯文本历史记录（无工具、工具结果或媒体）、无绑定会话或固定模型以及顺序调度（无对冲、无受保护的优先级目标）。其他任何事情都会保持今天的行为。它在每个目标的第一输出门内运行，因此它还需要高于`0`每个目标超时：禁用超时后，不会应用保留（推理流照常），并且运行程序会记录一条命名目标的警告。
- 当目标仅发送推理、角色事件或评论时，流将被保留。第一个应答令牌、工具调用、拒绝、完成原因或无法识别的帧提交它，并且每个保存的字节按顺序到达客户端一次。最多**第64 KiB**举行，目标剩余的第一产出预算仍然适用。
- 如果推理时目标被切断、超时或超出上限，则组合将移动到下一个目标。仅在推理后，当回合在输出限制（`finish_reason` `length`或原始`max_tokens`）上关闭时，会发生同样的情况：该目标没有任何内容到达客户端，并且当没有后续目标应答时，组合将返回其聚合的`502`错误。只有切入或暂停才会留下草稿；溢出和输出限制永远不会向前一。该草稿仅转发到其提供者在组合的`reasoningCheckpointProviders`中列出的目标，在领先的系统消息中引用为不受信任的JSON数据，并编辑了凭证形状的字符串。未列出的目标或可以调用工具的请求将获取原始正文。签名、加密或隐藏的推理绝不是草稿的一部分。
- 草稿仅针对请求而存在于内存中。它永远不会被记录，转发它的调度就像无日志请求一样处理：没有调用日志、管道捕获或保留的请求有效负载保留携带它的正文（仍然记录使用计数器和结果）。

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### 恢复剪切流（选择加入）

上面的保留处理推理过程中的中断。在部分答案到达客户端后进行剪切是一种不同的情况：组合可以在下一个目标处恢复它。

- 它需要功能标志`COMBO_STREAM_CHECKPOINT_ENABLED` （默认**离开**), `resumeStreamFromCheckpoint: true`在组合中**自己的**配置和非空`reasoningCheckpointProviders`；只有列出的提供者的后续目标才能接管。它不需要`retainReasoningBeforeAnswer`。
- 范围与保留相同（流式传输、单选聊天完成、纯文本历史记录、无绑定会话或固定模型、顺序调度）。
- 每次切割一次更换，由普通门允许，使用`maxGlobalAttempts`的一个插槽。它必须与所传递的文本中的精确锚点相呼应；然后客户端仅收到以下内容。如果没有匹配的锚点，或者发生任何故障，客户端将保留其前缀并获取原始故障。

相同目标延续的详细信息、限制和优先级： [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in)。

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## 融合策略

`fusion` 是唯一一种**不会**选择单个目标的策略。它会将提示并行分发给
**面板中的每个模型**，然后由一个可配置的**评审模型**综合所有面板响应，
生成单个最终答案。该策略移植自上游 `decolua/9router`
（OpenRouter 的 Fusion 设计）；实现在 `open-sse/services/fusion.ts` 中。

工作原理：

0. **携带工具时绕过** — 如果请求携带非空 `tools` 数组，且
   `tool_choice` 未被显式设为 `"none"`，则完全跳过面板：请求会直接路由到
   单个模型（配置的评审模型，或 `panel[0]`），并原样传递 `tools`/`tool_choice`。
   面板成员无权使用工具，而评审模型的综合指令也不鼓励生成工具调用，因此
   智能体式/工具调用客户端将获得真实的工具调用决策，而不是综合生成的文本 (#6771)。
1. **扇出**（仅限不携带工具的请求）— 提示会同时发送给面板中的每个
   模型，并强制使用非流式模式且移除工具（评审模型需要完整文本才能进行
   综合）。
2. **法定数量与宽限期收集** — 一旦收到 `minPanel` 个答案，就会为尚未响应的模型
   启动一个较短的宽限计时器；计时结束后，融合将使用已收集到的所有答案继续进行。
   这限制了最慢模型对总耗时的影响，同时受硬超时限制。
3. **评审综合** — 面板答案会被匿名化（`Source 1`、`Source 2`、……，使
   评审模型依据内容实质而非模型品牌进行权衡），然后交给评审模型。评审模型会分析
   共识、矛盾、覆盖不完整之处、独到见解和盲点，最后生成**一个**
   权威答案。评审调用会保留客户端原始的 `stream` 标志和工具，因此仍然支持
   流式传输及下游工具使用。
4. **优雅降级** — 0 个面板答案 → `503`；恰好有 1 个成功响应 → 直接返回该答案
   （无需融合）；仅包含单个模型的面板也会直接作答。

面板成员也可以是引用另一个组合的 `combo-ref` 步骤（`{kind: "combo-ref", comboName: "..."}`）
——它会被解析为**一个黑盒面板声音**（对所引用组合执行一次完整的递归调度，而不是将该组合
自身的目标扇出），并使用其他所有消费 combo-ref 的策略已有的相同深度/循环保护
机制 (#6764)。

### 配置

在组合的 `config` 数据块中配置（无需迁移架构——它复用现有的
`combos` 表）：

| 字段                                     | 类型     | 默认值         | 用途                                                               |
| :--------------------------------------- | :------- | :------------- | :----------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | 第一个面板模型 | 用于综合生成最终答案的模型                                         |
| `config.fusionTuning.minPanel`           | `number` | `2`            | 启动宽限计时器前所需的成功答案数（限制在 `[2, panelSize]` 范围内） |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`         | 达到法定数量后等待滞后模型的时长                                   |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`        | 绝对时间上限，防止单个挂起的模型阻塞请求                           |

默认值定义在 `FUSION_DEFAULTS`（`open-sse/services/fusion.ts`）中。

### 示例

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

然后像调用其他组合一样调用它：`{"model":"fusion-panel","messages":[...]}`。

## 虚拟汽车组合工厂

自动组合引擎不需要预定义的组合。相反， `open-sse/services/autoCombo/virtualFactory.ts`即时构建候选：

1. 拉取`getProviderConnections({ isActive: true })` （所有已启用的连接）
2. 过滤具有有效凭证的用户（API密钥或通过`hasUsableOAuthToken()`的未过期OAuth令牌）
3. 与`getProviderRegistry()`交叉引用模型可用性+定价
4. 对于每个元组`(provider, model, connection)`，构建一个`VirtualAutoComboCandidate`
5. 选择`connection.defaultModel` （或注册中心的第一个模型）作为调度目标
6. 使用 16 因素`scorePool()`和变体的权重包对每个候选者进行评分
7. 返回`handleComboChat()`内存中`AutoComboConfig`的结果—从未持久化到DB

这意味着**添加启用`auto/*`的新提供者会自动扩展候选池**—无需手动组合编辑。虚拟组合是根据请求重建的，因此新添加的或新健康的连接会立即被拾取。

仅当当前SQLite值未更改时，候选构建器才会重用已解码的同步和自定义目录行。它不会缓存候选池，因此目录编辑和删除会反映在下一个构建中。

## 自愈

- **临时排除**：分数 < 0.2 → 排除 5 分钟（渐进式退避，最长 30 分钟）
- **感知熔断器状态**：OPEN → 自动排除；HALF_OPEN → 发送探测请求
- **事件模式**：超过 50% 为 OPEN → 禁用探索，最大化稳定性
- **冷却恢复**：排除结束后，第一个请求将作为使用较短超时时间的“探测”请求

## 强盗探索

5% 的请求（可配置）被路由到随机提供者进行探索。在事件模式下禁用。

已经拥有可用帐户的对话不会参与随机抽签：探索或接近分数之间的轮换都不会移动它，因为移动会消耗上游提示缓存。即使有更便宜的型号可用，它也会保留在它打开的型号上：另一种型号的价格优势不会计入移动它，并且较高的价格仍然不利于该型号。当另一个候选者的分数至少高出 0.1 且没有这种优势时（例如，两个都被测量而另一个更快），当其模型高于请求预算，或者当其帐户暂停、超出配额或超出API密钥列表时，它会更改模型。没有测量延迟的模型用假设的延迟进行评分；当假设该比较的任一方时，另一个模型并不比正在使用的模型快。新的对话仍然会参与，当`disableSessionStickiness`开启时每个请求也会参与。这适用于`rules`和`score`路由器。

## API

有**没有专用的`POST /api/combos/auto`端点**— Auto-Combo 有两种消耗方式：

1. **零配置（推荐）：**使用`model: "auto"`或`model: "auto/<variant>"`发送任何聊天完成请求。虚拟工厂根据—请求构建组合，无需持久性，无需API调用。

2. **与`strategy: "auto"`持久组合：**通过`POST /api/combos`创建常规组合并设置`strategy: "auto"`加`config.auto.weights` / `config.auto.candidatePool`。使用相同的评分引擎；该组合存储在`combos`中并可由ID重用。

为了发现， `GET /api/combos/auto`列出了每个变体及其解析的候选池以及候选池窗口中的`context_length` / `max_output_tokens` — MAX。客户端（例如 opencode 插件）必须通告这些值而不是`0`：零上下文完全禁用 opencode 的自动压缩，让会话增长，直到网关的历史清除破坏上下文。 MAX可以安全地进行广告，因为自动组合上下文预过滤器会将超大请求路由到大窗口候选者。

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### 自动布线策略

持久的`strategy: "auto"`组合可以将`config.routerStrategy` （或旧版`config.auto.routerStrategy`）设置为以下之一：

- `rules` —默认加权评分
- `score` —选择最高配置的加权分数。精确的关系保留配置的候选顺序；来自完整排名池的现有`explorationRate`样本。正在进行的对话将停留在其模型上，除非另一个对话在不计算较低价格的情况下得分至少高出 0.1。
- `cost` / `eco` —最便宜的健康提供者
- `latency` / `fast` —最低的 p95 延迟，但具有可靠性损失
- `sla-aware` / `sla` —更喜欢满足 p95 延迟、错误率和可选成本的候选者SLOs
- `lkgp` —最后已知的良好提供者优先
- `nadir` —询问[Nadir](https://getnadir.com)的决定API提示需要池中的哪个模型；选择加入，失败时向`rules`开放
- `decision` —询问配置的决策者（TypeSafe System One、您自己的决策URL或组合自己的模型之一）池中的哪个模型适合请求；在默认关闭`COMBO_DECISION_ROUTER_ENABLED`标志后面，失败打开到`rules`

### 路由器策略详细信息

自动组合引擎公开了 7 个可插拔**RouterStrategy**您可以通过`config.routerStrategy` （或旧版`config.auto.routerStrategy`）交换的实现。每个策略都会从候选池中选择一个提供者，并给出`RoutingContext` （任务类型、 tool/vision提示、令牌估计、可选的SLA策略、可选的最后已知的良好提供者）。

#### 1. `rules` （默认） — 16因素加权评分

包装现有的评分引擎。过滤掉`OPEN`断路器候选者，然后使用当前任务类型和`getTaskFitness()`运行`scorePool()`，选择得分最高的提供者。

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**何时使用**： 默认。当您想要在所有信号之间进行平衡权衡时使用。

**别名**： `rules` （无别名）

---

#### 2. `cost` / `eco` —最便宜的健康提供者

按`costPer1MTokens` （升序）对候选池进行排序，并选择最便宜的。首先过滤掉`OPEN`候选者。

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**何时使用**：成本敏感的工作负载、批处理或后台作业。

**别名**: `cost`, `eco`

---

#### 3. `latency` / `fast` —最低的 p95 延迟，但具有可靠性损失

按`p95LatencyMs + (errorRate * 1000)`排序。错误率惩罚可确保不可靠的提供者排名较低，即使其标称延迟较低。

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**何时使用**：对延迟敏感的工作负载，例如实时聊天、自动完成或交互式编码助手。

**别名**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO合规性

根据每个候选者满足配置的SLO策略的程度对其进行评分：

| 因素       | 重量 | 公式                                              |
| ---------- | ---- | ------------------------------------------------- |
| 延迟分数   | 35%  | `threshold / max(value, ε)`                       |
| 错误分数   | 35%  | `threshold / max(value, ε)`                       |
| 健康评分   | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| 成本分数   | 10%  | `threshold / max(value, ε)`或逆归一化             |
| 稳定性得分 | 5%   | 逆归一化延迟 stddev                               |

当`hardConstraints: true`时，候选者主要按以下顺序排序**违规分数**（他们超过任何SLO程度），然后按综合分数。否则就只是综合分数。

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA字段**（在组合配置上设置）：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**何时使用**：具有严格延迟、错误率或成本预算的生产工作负载。

**别名**: `sla-aware`, `sla`

---

#### 5. `lkgp` —最后已知的良好提供者优先

尝试**最后已知的良好提供者**（如果设置）首先，然后退回到`rules`策略。对于会话粘性很有用—同一提供者处理对话中的后续请求。

当价格具有最大权重（ `cost-saver`包或具有相同功能的自定义权重）时，它会对该提供者的模型进行评分并选择最佳模型。只有当这些模型中的每一个都具有可测量的延迟时，速度才算数。除非另一个对话明显获胜，否则对话将停留在当前模型上。对于任何其他权重，它会选择池中的第一个模型。

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**何时使用**：多轮对话，您希望同一提供者处理后续请求（例如，为了缓存、上下文连续性或定价一致性）。

**别名**： `lkgp` （无别名）

---

#### 6. `nadir` —通过 Nadir 提示感知模型选择

上述每个策略都根据候选人自己的遥测数据对候选人进行排名；他们都没有读取该请求。 `nadir`将最后一个用户回合加上池的模型 ID 发送给[Nadir](https://getnadir.com)的决策API (`POST /v1/bucket`)，并路由到 Nadir 从该菜单中选择的模型（`simple` →最便宜的模型， `complex` →前沿模型）。为该模型提供服务的连接仍然由`rules`选择，因此配额、运行状况和成本不断决定哪个帐户。

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY`和`OMNIROUTE_NADIR_BASE_URL`是两个字符串的 env 后备。仅自托管最低点需要`baseUrl` （允许尾随`/v1` ）。无密钥呼叫位于 Nadir 的匿名层，该层按IP进行速率限制。使用密钥（[创建一个](https://app.getnadir.com/dashboard/api-keys)），每个决定都会记录到您的 Nadir 仪表板中，并算作一个 Nadir 请求：每月前 50 个免费，然后每个决定从预付余额（[当前价格](https://getnadir.com/pricing)）中提取每个请求的费用。在余额为空时，Nadir 回答HTTP 402，日志行包含其`balance_empty`原因，并且组合路由`rules`直到您充值。完整设置和验证： [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/)。

剩下的内容是：最后一条用户消息的文本（前 16k 个字符）、候选模型 ID 和`source: "omniroute"`通道标签。没有系统提示、历史记录、工具或标题。

故障行为是故障开放：超时（默认 2000 毫秒）、 non-2xx、无法访问的主机、格式错误的响应或池外的选择解析为`rules`决策，原因以`NadirStrategy: fallback (…)`为前缀。调用失败后，策略会跳过网络 30 秒，因此中断会导致每 30 秒超时一次，而不是每个请求一次；出现 401、402 或 403（钥匙损坏或余额为空）后，它会等待 5 分钟。仅当 Nadir 实际做出选择时，路由事件才会报告`strategy: "nadir"`。

**何时使用**：跨模型层（小型、中型和前沿模型）的池上的混合难度流量，其中始终前沿是您想要削减的成本。

**别名**： `nadir` （无别名）

---

#### 7. `decision` —可插入决策器选择模型

`decision`问一个**决定者**池中的哪个模型适合请求，然后将池缩小到该模型，并让`rules`选择连接（配额、运行状况和成本仍然选择帐户）。当路由器旋钮位于`config` （仪表板所写的内容）顶部或`config.auto.routerStrategy`旁边的`config.auto.decision`时，决策器在组合的决策块— `config.decision`中设置：

| `decider`     | 谁回答                                                                                                  | 需求                                 |
| ------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `systemone`   | TypeSafe系统一（`POST https://api.typesafe.ai/v1/systemone`），默认型号`jev-latest`                     | `typesafe`连接或 env key             |
| `http`        | 您自己的`baseUrl`决策者： `wire: "systemone"` (`{baseUrl}/v1/systemone`) 或`"openai-chat"` （聊天完成） | `baseUrl` + `model`;关键可选         |
| `combo-model` | 您的提供者模型之一，像融合法官一样在过程中调用                                                          | `model`为`provider/model` （无组合） |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

字段（在保存时通过严格模式验证，并在请求时再次验证）：

- `decider` — `systemone`、 `http`或`combo-model`。
- `model` — TypeSafe模型、 URL处的决策模型或组合模型调用的`provider/model` （最多 200 个字符）。
- 仅限`baseUrl` — `http` ： `http(s)` URL最多 500 个字符，没有凭证、查询或片段。指向此OmniRoute （环回+ `PORT`）的URL被拒绝。
- 仅`wire` — `http` ： `systemone` （默认）或`openai-chat`。
- `connectionId` —使用其密钥的存储连接（仅在调用API密钥的允许连接内）。如果没有它， `systemone`会读取`typesafe`连接，并且每个网络决策者都会回退到`OMNIROUTE_DECISION_API_KEY`。没有`apiKey`字段：密钥永远不会存储在组合中。
- `timeoutMs` —整数，100–5000，默认 2000。
- `minConfidence` — 0–1；置信度较低的答案会回退到`rules` （报告没有置信度的决策者计为 0）。
- `descriptions` —最多 50 个条目（密钥最多 300 个，文本最多 1000 个字符），由型号 id 或`provider/model`键入；未设置的条目会获得生成的成本排名描述。

**旗帜。** `COMBO_DECISION_ROUTER_ENABLED` （默认`false`）控制每个决策者。当它关闭时， `decision`组合不会读取凭证，不会进行呼叫并使用`rules`进行路由；日志显示`fallback (disabled)`。单独存储的钥匙永远不会打开它。没有决策块的组合根本不受影响。

**盒子里剩下什么。**仅最后一条用户消息的文本（最多 8000 个字符； chat/Claude `messages`或 Responses `input`）以及模型 ID 菜单及其描述。绝不是系统提示、响应`instructions`、工具、历史记录、标题或帐户数据。网络调用通过提供者出站防护，无需重试，无需重定向，并且有 64 个KB响应上限。 `combo-model`调用是非流式、免工具的`temperature: 0`，预算为 256 个代币；在决策调用中开始的决策被拒绝。

**Failure behavior** is fail-open: any failure resolves to the `rules` decision, and the reason reads `decision(<decider>): fallback (<reason>)`, with `<reason>` one of `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` or `no_user_text`. After a timeout, HTTP error or network error the endpoint is skipped for 30 s. A successful pick reads `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. No URL, key, prompt or upstream body reaches the log.

当路由器策略为`decision`时，组合构建器显示这些字段，并使用生成的描述作为占位符和**测试决策**使用未保存的设置调用`POST /api/combos/decision-preview`一次的按钮（相同标志）。

**何时使用**：混合难度流量，您希望由您选择的分类器（而不是专门由 Nadir）根据请求选择层。

**别名**： `decision` （无别名）

---

### 自定义路由器策略

您可以通过公共API注册您自己的`RouterStrategy`实现：

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

然后使用它：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### 路由器策略选择指南

| 使用案例           | 战略        | 原因                     |
| ------------------ | ----------- | ------------------------ |
| 平衡工作量         | `rules`     | 默认—考虑所有因素        |
| 成本最小化         | `cost`      | 总是选最便宜的           |
| 最大限度地减少延迟 | `latency`   | 选择最快可靠的提供者     |
| 严格SLOs           | `sla-aware` | 按p95/error/cost阈值过滤 |
| 多轮聊天           | `lkgp`      | 会话粘性                 |
| 混合难度           | `nadir`     | 根据提示选择模型层       |
| 自己的分类器       | `decision`  | 您的决策者选择模型       |

SLA 感知领域：

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## 任务适配度

30 多个模型在 6 种任务类型（`coding`、`review`、`planning`、`analysis`、`debugging`、`documentation`）中进行评分。支持通配符模式（例如，`*-coder` → 较高的编码分数）。

## 汽车变体回顾

`AutoVariant`在`autoPrefix.ts`中声明**7 个值**（`coding`、 `fast`、 `cheap`、 `offline`、 `smart`、 `lkgp`、 `chaos`）。 Together与裸`auto` （由`parseAutoPrefix()`处理为`variant: undefined`）和两个平面层覆盖`auto/subscription`和`auto/thrifty` （ `builtinCatalog.ts`中的`FLAT_TIER_OVERLAY_IDS` ），有**10平款IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

除此之外， `auto/<category>[:<tier>]`和 [`auto/<family>[:<tier>]`](#model-families-and-tiers) 组合以及`builtinCatalog.ts`中的`auto/best-*` / `auto/pro-*`别名也可以解析。

## 层级如何适配 Auto-Combo

16 因子评分函数（`open-sse/services/autoCombo/scoring.ts`）将层级归属视为两个信号：`tierPriority`（0.0476）和 `tierAffinity`（0.0476）。有关完整的 `DEFAULT_WEIGHTS` 集合，请参阅上方的规范[评分因子表](#how-it-works-persisted-auto-combos)——每个配置包的覆盖值（ship-fast/cost-saver/quality-first/offline-friendly）列在“每个配置包的权重配置”表中。

仅凭层级**不会**强制优先选择 Tier 1——如果 Tier 1 的延迟表现不佳，或成本与质量的权衡不是最优，则 Tier 2 会胜出。若要强制按层级排序，请使用组合策略 `priority`，并按层级排列提供者。

若要强烈偏向 Tier 1（订阅），请增加 `tierPriority` 的权重：

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

有关层级定义和提供者分类，请参阅 [`docs/guides/TIERS.md`](../guides/TIERS.md)。

## 测试和覆盖范围

### 确定性路由决策矩阵 (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts`证明路由**决定**它通过真实的组合管道与模拟的上游覆盖端到端的公共策略。承保范围包括：

- 22 种公共`ROUTING_STRATEGY_VALUES`策略中的 18 种（有序、加权、成本、上下文、融合……）； `quota-weighted`、 `cache-optimized`、 `pipeline`和`jev`不由矩阵执行，而是依赖于它们自己的单元测试。
- `quota-share` （内部）端到端：通过真正的`selectQuotaShareTarget`接缝（`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`）进行DRR公平性+饱和度去优先级化。
- `context-relay`通用切换覆盖每个目标计数。

该套件在CI （`test:integration`作业）中与`--test-concurrency=1`和`--test-force-exit`一起运行，因此它是确定性的，不需要实时凭据。

### 门控现场烟雾（NOT中的CI —真实提供者）

| 命令                                   | 它的作用                                                       |
| :------------------------------------- | :------------------------------------------------------------- |
| `npm run test:combo:live`              | 使用`RUN_COMBO_LIVE=1`进行进程内真实路由；快照实时OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP调用实时OmniRoute服务器（设置`COMBO_LIVE_BASE_URL`）       |
| `npm run test:combo:live:vps:failover` | 同样，有故意的故障转移场景                                     |

这些冒烟测试练习真实的线路路径（组合→提供者→完成）。他们被有意排除在CI之外，因为他们需要实时凭证和VPS访问权限。

---

## 文件

| 文件                                                      | 目的                                                                             |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 因素评分函数、 `DEFAULT_WEIGHTS`、池范数                                      |
| `open-sse/services/autoCombo/taskFitness.ts`              | 模型×任务适应度查找                                                              |
| `open-sse/services/autoCombo/engine.ts`                   | 选择逻辑、强盗、预算上限                                                         |
| `open-sse/services/autoCombo/selfHealing.ts`              | 排除、探测、事件模式                                                             |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 种重量配置文件（快速运输、节省成本、质量第一、离线友好、可靠性第一、混沌模式） |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/`前缀解析器+ 6 个变体                                                      |
| `open-sse/services/autoCombo/virtualFactory.ts`           | 从实时连接构建内存中的`AutoComboConfig`                                          |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | 用于模拟提供者注册表的测试钩子                                                   |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` （22个策略）                                           |
| `src/sse/handlers/chat.ts`                                | 集成：自动前缀短路                                                               |

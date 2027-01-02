# Resilience Guide (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute具有三种不同但相关的弹性机制。每个都有不同的范围和目的。调试路由行为时将它们分开。

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> 来源： [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **弹性切换的环境与仪表板优先级。**从环境— `QUOTA_PREFLIGHT_CUTOFF_ENABLED`、 `PROVIDER_COOLDOWN_ENABLED`、 `STREAM_RECOVERY_ENABLED`、 `STREAM_RECOVERY_MIDSTREAM_ENABLED`、 `STREAM_THROUGHPUT_WATCHDOG_ENABLED` —播种的选择加入弹性切换仅提供 *default* （`DEFAULT_RESILIENCE_SETTINGS`、 `src/lib/resilience/settings.ts`）。 `resilienceSettings`中保留了一个布尔值（仪表板→**设置→弹性**/ `PATCH /api/resilience`，存储在`key_value`中）胜过 env 值：规范化（`toBoolean`， `src/lib/resilience/settings/normalize.ts`）在存在时保留存储的布尔值。在仪表板已保存`false`部署上将这样的环境变量设置为`true`因此不会改变任何—翻转切换**设置→弹性**（或清除存储的字段）。

## 1. 提供者熔断机制

**范围：**整个提供者（例如， `glm`、 `openai`、 `anthropic`）。

**目的：**停止向在upstream/service级别反复失败的提供者发送流量。

**执行：**

- 核心类： `src/shared/utils/circuitBreaker.ts`
- 接线： `src/sse/handlers/chatHelpers.ts`、 `src/sse/handlers/chat.ts`
- 状态API: `GET /api/monitoring/health`
- 重置API: `POST /api/resilience/reset`
- 包装： `open-sse/services/accountFallback.ts`
- DB表： `domain_circuit_breakers`

**国家：**

- `CLOSED` —允许正常流量
- `DEGRADED` —流量仍然允许，但正在跟踪增加的提供者故障；在足够成功的情况下、在有效的连接测试中或在最后一种失败类型的最长`OPEN`保持之后（其`cooldownByKind`值，否则`resetTimeout`、 × `maxBackoffMultiplier`，至少一次冷却）后返回`CLOSED` ，而没有新的失败
- `OPEN` —提供者暂时被屏蔽；组合路由会跳过它
- `HALF_OPEN` —重置超时已过；允许探测请求

**可配置的默认值（`open-sse/config/constants.ts`，在仪表板→设置→弹性中公开）：**

| 班级    | 降级于  | 开放时间 | 重置超时 |
| ------- | ------- | -------- | -------- |
| OAuth   | 5次失败 | 8次失败  | 60年代   |
| API密钥 | 7次失败 | 12次失败 | 30秒     |

`degradationThreshold`控制提供者何时进入`DEGRADED`； `failureThreshold`控制何时打开并被跳过。 `PROVIDER_PROFILES.local` （2次失败/15秒）在`open-sse/config/constants.ts`中定义，但是**还没接线**： `getProviderCategory()`仅返回`oauth`或`apikey`，因此本地提供者使用OAuth或 API 密钥配置文件。

**行程代码：**仅提供者级别的状态`[408, 500, 502, 503, 504]`。做NOT行程为账户级错误（大多数401/403/429 —属于冷却或锁定）。

**惰性恢复：**当`OPEN`过期时， `getStatus()`、 `canExecute()`、 `getRetryAfterMs()`刷新状态为`HALF_OPEN`。相同的读取（以及下一次失败）将陈旧的`DEGRADED`衰减回`CLOSED`。无需后台计时器。

---

### 选择加入全球提供者冷却（窗口门）

第四个，**选择加入**层（`PROVIDER_COOLDOWN_ENABLED`，默认**离开**）在`open-sse/services/providerCooldownTracker.ts`中保留失败提供者的交叉请求内存，并通过组合目标解析进行咨询，以便连续的组合请求停止重新遍历刚刚失败的提供者。提供者级别的条目尊重`PROVIDER_PROFILES`窗口门：

| 轮廓  | (`providerFailureThreshold`) 之后的行程 | 里面（`providerFailureWindowMs`） | 冷却 (`providerCooldownMs`) |
| ----- | --------------------------------------: | --------------------------------: | --------------------------: |
| OAuth |                                    `10` |                           `15min` |                      `5min` |
| API键 |                                    `15` |                           `30min` |                     `10min` |

提供者低于阈值**不是**考虑冷却；成功清除了窗口。连接级条目 (`provider:connectionId`) 保留指数`minRetryCooldownMs → maxRetryCooldownMs`退避。覆盖： `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`。回归守卫： `tests/unit/provider-cooldown-window-gate.test.ts`。

## 2. 连接冷却

**范围：**单一提供者connection/account/key.

**目的：**跳过一个坏密钥，同时同一提供者的其他连接继续提供服务。

**执行：**

- 标记不可用： `src/sse/services/auth.ts::markAccountUnavailable()`
- 选择： `getProviderCredentials*`在同一文件中
- 冷却时间计算： `open-sse/services/accountFallback.ts::checkFallbackError()`
- 设置： `src/lib/resilience/settings.ts`

**每个连接的字段：**

- `rateLimitedUntil` —时间戳直到冷却时间结束
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` —指数退避计数器

**默认冷却时间：**

- OAuth基础：5s
- API 密钥基础：3s
- API-key 429：更喜欢上游`Retry-After` /reset headers/parseable重置文本
- 退避： `baseCooldownMs * 2 ** failureIndex`

**每个提供者的重试延迟。**提供者详细信息页面有一个**重试延迟**选择（自动，15 秒至 1 小时）。它保存`resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` （1–21600，到`PATCH /api/resilience`）。当速率限制错误不携带上游重试提示时，该值将替换提供程序的缩放后退并将`backoffLevel`重置为 0 (`open-sse/services/rotationConfig.ts::overrideFor`)。速率限制错误的优先级，最高优先：上游重试提示，然后是每个连接`providerSpecificData.rotationOverrides.rateLimitResetSeconds`，然后是每个提供者重试延迟，然后是 env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`，然后是缩放后的退避。自动删除该字段。它只影响速率限制原因，从不影响终端状态。

**每个提供者的内部`Retry-After`上限。**可选的`resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` （整数，1–2592000， `PATCH /api/resilience`，默认为空）限制来自上游`Retry-After`标头的NEW内部等待： `checkFallbackError()`中的connection/model冷却时间、流式和非流式错误路径 (`internalRetryAfterMs`) 读取的内部等待、key-health 暂停和Codex旋转冷却时间。它解析为有效配置文件`retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`)。规则：

- 仅对保存设置后创建的等待进行限制；已存储的冷却时间将在其原始时间到期。
- 设置上限后， `Retry-After`会被严格读取：正整秒或未来的HTTP日期。 `60junk`、 `-1`、 `0`、 `1.5`和过期日期将被丢弃，并且有效的`X-RateLimit-Reset`仍然适用于其原始持续时间（永远不会上限）。
- 明确的规则冷却时间、每日（TPD）、每周和会话配额路径、正文/`RetryInfo`提示和综合网关重述均保留自己的截止日期。
- 在流式和非流式错误中，发送回客户端的`Retry-After`不受此设置的限制，无论是否有值：它保持上游发送的状态，仅受`CLIENT_RETRY_AFTER_MAX_SECONDS`影响。
- 没有价值的提供者会准确地保留以前的行为。没有功能标志。

**防雷群守卫：**防止因过度延长冷却时间或双倍递增`backoffLevel`而导致并发故障。

**并发限制 429 不会爬上退避阶梯。**一个`429`的主体报告并发限制（“并发请求太多”、“并发限制”、“并行请求限制”、 GLM `并发数过高`）意味着该帐户健康但繁忙。 `checkFallbackError()`返回原因`concurrency_limited`：现在故障转移到下一个连接，冷却此连接以获得固定的`CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) 或上游重试提示，保持`backoffLevel`不变，并设置`skipProviderBreaker`。显式配额主体仍然获胜，因此也匹配配额模式的主体仍保留配额裁决。检测： `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`；结论： `open-sse/services/accountFallback/concurrencyLimit429.ts`。 `classify429()` （断路器的`FailureKind`）未更改，仍然读取这些实体的`rate_limit`。

**流媒体内容停滞不会让帐户冷却。**当内容停顿看门狗 (`open-sse/utils/streamHandler.ts`) 放弃未及时发送模型输出的流时， `markAccountUnavailable()`会记录连接上的错误，但不设置冷却时间：停顿属于该请求，通常是一个尚未输出的长时间推理回合。操作员可以选择使用`resilienceSettings.streamStallCooldown.enabled` （默认`false`）重新加入。

**`p2c`帐户选择的选择加入延迟信号。**每次分派的尝试都会在内存滚动窗口中记录每个连接的首字节时间和结果（以及每个连接+模型）：15 分钟内的最后 20 个样本（`open-sse/services/connectionLatencyTracker.ts`，从`src/sse/handlers/chatHelpers.ts`中的`safeLogEvents()`记录）。当`resilienceSettings.p2cLatency.weight`高于`0` （范围0-20，默认`0` =关闭）时， `src/sse/services/auth.ts`中的`compareP2CConnections()`加起来为该对中每个候选的`weight`点。其中一半来自延迟与较快候选者的比率（慢者的两倍占全部一半），一半来自滚动错误率。该条款仅在两位候选人都拥有至少 3 个样本时适用，因此新账户不会受到处罚，并且其上限低于配额冻结和配额用尽的处罚。这条规则意味着一个缓慢的帐户不断地赢得与从未尝试过的帐户的平局，因此未经尝试的帐户永远不会获得第一个样本。 `p2cLatency.oneSidedFloorMs` （范围 0-600000，默认`0` =关闭）选择进行片面比较：当只有一个候选者有 3 个样本时，如果其平均TTFB高于下限（相对于下限进行测量（下限的两倍占整个一半）），则它会受到延迟惩罚，加上其一半的错误率。未经考验的候选人永远不会受到惩罚。它没有添加自己的电路：失败的帐户仍然由冷却、锁定和断路器层处理。使用`PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`或`{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`设置以添加单面地板。

**推理框架重新启动内容停滞预算。**推理模型可以在第一个可见标记之前思考几分钟： Claude流式传输`thinking_delta`帧，其思考文本可能为空，而Responses API流式传输一个又一个推理项。 `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) 识别这些帧，并且看门狗在每一帧上重新启动其预算，而不是取消回合。它们仍然不是模型输出，因此仅以推理结束的回合仍被报告为空，而停止推理且仅发送心跳的回合仍会使看门狗跳闸。

Kiro的具有非空签名的二进制`reasoningContentEvent`帧通过执行器将推理活动保留为空`reasoning_content`增量。签名不会被转发。元数据、不完整的框架和空签名不会重新启动内容预算；独立的活动流超时和客户端取消仍然适用（`open-sse/executors/kiro/reasoning.ts`）。

**终端状态（NOT冷却时间）：**

- `banned` —通过禁止关键字/帐户禁止检测设置（请参阅[BAN_DETECTION](../security/BAN_DETECTION.md) ）。上游每个请求拒绝（`request_rejected`，例如Anthropic OAuth 403“不允许请求”）从不设置它：它们按连接和模型进行计数，并以`REQUEST_REJECTED_MAX_COOLDOWN_MS` （1 小时）为上限的不断增长的冷却时间使该模型停止旋转，或者在没有已知模型时冷却连接— `open-sse/services/requestRejectedStreak.ts`
- `expired` （在有界重试— `EXPIRED_RETRY_MAX = 3`和指数退避—后转换到终端，因此瞬态OAuth错误可以在帐户永久停用之前自我修复）
- `credits_exhausted`

这些持续存在，直到凭证更改或操作员重置它们为止。不要用瞬态冷却状态覆盖最终状态。

**惰性恢复：**当`rateLimitedUntil`过去时，连接再次变得合格。成功使用后， `clearAccountError()`会清除所有错误字段。

### 每个连接冷却选择退出（`disableCooling`、 #2997）

`providerSpecificData.disableCooling === true`在每次瞬时故障时保持连接可路由。错误仍然被记录（`lastError`， `errorCode`），但是：

- 持续冷却永远不会粘住： `src/lib/db/providers.ts`中的`buildMergedConnectionUpdate()`会丢弃未来的`rateLimitedUntil`、瞬态的`testStatus` (`unavailable` / `rate_limited`) 和`backoffLevel`到`stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`)，无论是由哪个编写者生成的； `setConnectionRateLimitUntil()`是一个空操作；
- 启用该标志会清除已经持久化的内容，并且`clearCoolingForOptedOutConnections()`在启动时会清除这些行；
- 模型锁定（`lockModel`、 `lockExactModel`、 `recordModelLockoutFailure`、 `isModelLocked`）、 Codex子级（codex/spark）冷却、连接范围断路器、组合每个连接冷却跟踪器、帐户信号量块和速率限制管理器的上游暂停所有读取`isConnectionCoolingDisabled()` （`src/lib/db/providers/rateLimit.ts`、2s 缓存）。

终端状态（`banned`、 `expired`、 `credits_exhausted`、 `deactivated`）仍然会断开连接， Claude “阻止额外使用”支出保护（`lastErrorSource: "extra_usage"`）也是如此，这是运营商策略而不是冷却。提供者范围内的机制（提供者断路器、提供者冷却窗口）不受影响。

### Claude OAuth使用墙：低优先级通道+会话限制重置

**范围：**一个Claude订阅 (OAuth) 连接。这两个功能都是**每个连接选择加入**（在`providerSpecificData`中编辑连接→ Claude部分→ `lowPriorityMode` / `autoLimitReset`，两者默认关闭）并镜像Claude Code的`/low-priority`和`/limit-reset`命令（从Claude Code 2.1.263 捕获的电汇合约）。

**执行：**

- 状态机+响应分类： `open-sse/services/claudeLowPriority.ts`
- 重置status/claim客户端： `open-sse/services/claudeLimitReset.ts`
- 执行器hook（头注入+同账号重试）： `open-sse/executors/base.ts::execute()`
- 选择加入持久性： `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**扳机：** 5 小时使用墙— a `429`，其标头带有`anthropic-ratelimit-unified-status: rejected`，当帐户符合条件时，带有`anthropic-ratelimit-unified-slow-offer: treatment`。在第一墙429之前没有发送任何内容；没有统一标头的突发 429 会经历正常的冷却路径。

**低优先级车道**（`lowPriorityMode`）：

- 在墙上 429 执行者接受报价并立即重试**相同的**`anthropic-usage-limit: slow`帐户；该通道保持活动状态，直到宣布`anthropic-ratelimit-unified-reset` （+ 60s 宽限期）并且该窗口中的每个请求都带有标头。拦截到的 429 永远不会到达`handleChatCore`，因此连接是**不是**放入冷却时间并且不会被旋转走。
- `anthropic-ratelimit-unified-slow-status`稍后回应： `active` / `not_needed`保持车道； `slot_busy` (429) 或`529`等待服务器的`anthropic-ratelimit-unified-slow-retry-after` （默认 20 秒，限制 5–600 秒， ± 30% 抖动）并重试，以`anthropic-ratelimit-unified-slow-max-wait` （默认 20 分钟，限制 1 分钟–6 小时） —为界，超过通道结束，10 分钟的冷却会阻止重新接受。等待还受到请求自身上游启动超时（`resolveFetchStartTimeout`，默认为 10 分钟）减去 5 秒余量的剩余部分的限制：如果没有该上限，20 分钟的默认最大等待时间将超过请求，并且睡眠将在等待中中止，出现`TimeoutError`而不是优雅的`max_wait` end +冷静。
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`，5小时窗口翻转，或`ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` （在任何状态下都以`extra_usage`结束，因为付费超额现在覆盖了墙）结束车道；然后响应流向正常的冷却路径。 `budget_exhausted`会被记住，直到宣布预算重置（≤ 8 天）。
- 墙检查在执行器自己的 400 次驱动的内部尝试重试（上下文编辑、 thinking/effort钳位、参数自动学习）之后运行，因此仅在其中一次重试中出现的墙 429 仍然会被拦截，而不是到达冷却路径。
- 每个连接的状态都在内存中（重新启动需要额外花费一堵墙 429 来重新接受）。

**会话限制重置**（`autoLimitReset`，在两者都打开时在车道之前尝试过）：

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide`块；当`arm: "reset"`和`available: true`、 `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits`和`{ "program": "juniper_tide" }` （来自`providerSpecificData.organizationUUID`组织UUID，引导回退）。
- `result: reset|not_limited` →全速重试请求（无慢速标头）。 `already_used` / `not_offered` memoise `next_available_at` （默认一周）；任何失败都会后退 15 分钟。重置每周一次，并且仍计入每周限制。

回归守卫： `tests/unit/claude-low-priority-mode.test.ts`、 `tests/unit/claude-limit-reset.test.ts`、 `tests/unit/claude-low-priority-executor.test.ts`。

### 自动应用存储重置

**范围：** Codex和Claude订阅 (OAuth) 连接。**选择加入**： `bankedResetAutoApply`设置已关闭并默认处于`dry-run`模式（设置→ AI →自动应用分组重置）。

**目的：**当帐户达到使用限制时，银行支出会自行重置，而不是等待操作员在提供者限制页面上按“兑换”。

| 信用类型（`creditTypes`） | 赎回的是什么                   | 它运行在哪里                           |
| ------------------------- | ------------------------------ | -------------------------------------- |
| `codexCredits`            | Codex重置积分                  | 后台作业，每 60 秒                     |
| `claudeCredits`           | Claude银行赠款（`GRANT`学分）  | 后台作业，每 60 秒                     |
| `claudeSessionReset`      | Claude每周会话限制重置（上图） | 请求路径，通过与每个帐户切换相同的策略 |

**执行：**

- 纯决策（一条规则集适用于两条路径）： `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- 后台作业： `src/lib/services/bankedResetAutoApply.ts` （在`src/instrumentation-node.ts`中启动）
- Claude请求路径门： `src/lib/usage/claudeSessionResetPolicy.ts`，通过`setClaudeLimitResetPolicy()`在`open-sse/services/claudeLimitReset.ts`中注册
- 历史、上限和 webhook： `src/lib/usage/bankedResetAudit.ts`
- 历史API： `GET /api/settings/banked-reset-auto/history?limit=50` （管理授权）

**决策顺序**（第一个失败规则是记录的原因）：

1. 功能关闭、信用类型关闭或帐户超出范围（`accountScope` `all` / `selected`加上每个帐户的`connections`映射）。
2. 在可选的UTC时间表之外（`startHourUtc` > `endHourUtc`跨越午夜）。
3. 过去 24 小时内的上限：任意两次兑换之间的`maxPerAccountPerDay` (1)、 `maxPerDay` (3) 和`minSpacingMinutes` (30)。
4. 触发器：受围墙的`session`或`weekly`窗口（从`getQuotaWindowStatus().reachedThreshold`读取，而不是`isAccountQuotaExhausted()`，后者仅报告每个窗口花费的帐户），或至少使用`expiringCreditMinUsedPercent` (50) 的帐户在`expiringCreditHours` (24) 内到期的信用。
5. 自然重置守卫：当`sessionResetGuardMinutes` (90) 内的围墙 5 小时窗口重置或`weeklyResetGuardHours` (12) 内的围墙每周窗口重置时跳过。
6. 每周下限：当每周剩余时间低于`weeklyFloorPercent` (10) 时，跳过 5 小时重置。
7. `last-resort`模式：当同一提供者的另一个范围内帐户在两个窗口中至少保留`poolHeadroomPercent` (10) 时跳过。到期信用触发器绕过了这个。
8. `dry-run`记录了一行并且没有赎回任何东西； `last-resort`和`eager`兑换。

丢失配额数据永远无法解锁兑换：未知的重置时间或每周使用量跳过。

**Claude会话重置：**关闭该功能或关闭`claudeSessionReset`后，每个帐户的`autoLimitReset`切换将按照以前的方式进行决定。启用两者后，该功能将取代每个帐户的切换：范围内的帐户仅在策略允许时才可以提出索赔，并且在`dry-run`模式下不会提出索赔。

**安全：**该作业每次蜱最多兑换一个积分，在列出积分之前决定（跳过的帐户永远不会列出），使用幂等性密钥`auto-reset:<connectionId>:<yyyy-mm-dd>:<n>`，并在列出或兑换失败后将帐户退回 1 小时。每个兑换、失败和试运行决策都会写入`audit_log` （`action: "bankedReset.redeem"`，无代币或信用 ID）；上限是从这些行中计算的，因此它们在重新启动后仍然存在。成功兑换还会触发`provider.reset_redeemed` webhook。

回归守卫： `tests/unit/banked-reset-policy.test.ts`、 `tests/unit/banked-reset-auto-apply.test.ts`、 `tests/unit/claude-limit-reset-policy-gate.test.ts`、 `tests/unit/banked-reset-history-route.test.ts`。

### 会话关联性 (#7274)

**范围：**一个客户端会话（`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session`标头）固定到一个连接，用于**任何**提供者。

**目的：**在跨请求时将多轮代理（Claude Code、 aider 、自定义代理）保留在同一帐户上，从而减少跨帐户上下文丢失以及对具有每个帐户会话状态的提供者重复冷启动 429。

**执行：**

- TTL分辨率： `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- 引脚selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- 新固定： `fill-first`、 `priority`和`cost-optimized`将新会话按优先级顺序固定到第一个符合条件的帐户（在并发上限时跳过帐户），因此较低优先级保持仅故障转移。 `expiry-first`和`expiryFirstOrder: "deadline"`将其固定到首先重置配额的帐户。其他帐户策略以及`expiry-first`的默认`rate`顺序将其固定到最近最少使用的帐户 (`startsNewSessionsOnLru()`)。
- 标头提取（通用，任何提供者）： `src/sse/services/auth.ts::extractSessionAffinityKey()`
- 持久化引脚表： `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- 设置： `sessionAffinityTtlMs` （全局TTL以毫秒为单位， `0`禁用） — `src/lib/db/settings.ts`。通过迁移`124_generic_session_affinity_ttl.sql`从 Codex-only `codexSessionAffinityTtlMs`重命名，它将继承任何先前配置的Codex TTL作为新的默认值。

在#7274之前， `resolveSessionAffinityTtlMs()`对于除`codex`之外的每个提供者都硬绑定到`0`，因此TTL设置（和会话标头）在其他任何地方都没有效果，即使固定机制和标头提取已经与提供者无关。该修复程序取消了提前返回的功能； TTL现在统一适用于在`0`之上全局设置的每个提供者。

三个会话亲和性标头永远不会转发到上游—执行器从头开始构建自己的上游标头，而不是传递客户端标头，因此这仅保留内部相关 ID。

### 撤销凭证后的故障转移 (`revokedCredentialFailover`)

**范围：**一个客户端请求（组合请求的每个目标都共享它）。选择加入；缺席或`any-account`保留默认故障转移。

**目的：**当帐户以撤销级 401（`token_invalidated`、 `token_revoked`、拒绝的刷新令牌、停用帐户）应答时，默认路由器会在下一个帐户上重放该请求。对于共享一个上游工作区的OAuth席位（例如多个ChatGPT Business/Team席位），将重播在同一工作区的同级席位上的已撤销席位上开始的对话。更愿意使用 401 的操作员可以限制或关闭该故障转移。

- 设置： `revokedCredentialFailover: { mode, providers }` — `mode`是`any-account` （默认）、 `other-workspace` （跳过具有相同`providerSpecificData.workspaceId`帐户， Codex值作为`chatgpt-account-id`发送）或`none` （没有提供者的其他帐户；客户端收到 401）。 `providers`会覆盖每个提供者 ID 的`mode`。模式： `src/shared/validation/settingsSchemas.ts`；分辨率： `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`。
- 执行： `src/sse/handlers/chat/revokedCredentialFailover.ts` （分类器和请求范围的防护），连接到`src/sse/handlers/chat.ts`中的`handleSingleModelChat`。守卫阻止的组合目标在本地通过`revoked_credential_failover_blocked`请求范围的代码）进行应答，因此它从未拨打过的帐户不会被冷却。
- 仅请求中的故障转移发生变化。被撤销的账户仍然和之前一样被`markAccountUnavailable`标记，刷新路径也一样，后面的请求也能正常路由。没有工作区 ID 的帐户永远不会被视为共享帐户；当过于宽松时使用`none`。

回归守卫： `tests/unit/revoked-credential-failover.test.ts`。

### 独占托管会话连接租用

**范围：**一个主动管理的HTTP client/session拥有 1 个合格的OmniRoute连接。

**目的：**为需要跨请求的硬路由围栏的客户端提供持久的独占连接所有权。这与会话亲和力不同，会话亲和力是一种软连续性偏好：独占租约在SQLite中保留生命周期状态，强制全局活动所有者和活动连接唯一性，并在提供者分派之前拒绝陈旧的生成。

该功能是根据API密钥选择加入的。托管密钥必须具有`lease:exclusive`范围和显式非空`allowedConnections`列表。任何HTTP客户端都可以使用生命周期端点；不需要客户端名称、用户代理、提供者、 OAuth方法或模型。租约拥有一个连接，而不是一个模型，因此模型更改会保留绑定，而连接通常仍然合格。正常模型、配额、运行状况、冷却时间和许可名单规则仍然具有权威性，并且可能会将同一代过渡到另一个免费的合格连接。

生命周期是`POST /api/v1/session-leases`和JSON操作`acquire`、 `renew`和`release`。托管推理请求提供不透明的`X-OmniRoute-Lease-Owner`值和精确的`X-OmniRoute-Lease-Generation`。所有者使用`vlo_`后跟 43 个 base64url 字符；仅存储其SHA-256哈希值。每个最终调度栅栏还绑定经过身份验证的API密钥ID和活动连接ID。租约控制标头已从日志、保留的请求快照和上游执行程序标头中删除。

如果普通路由具有合格的托管候选，但每个空闲候选都被外部活动租约占用， OmniRoute返回HTTP `429`、租约容量不可用代码、等待容量状态以及从最早相关到期派生的有界`Retry-After`。普通空资格不是租约争用，并且保留其现有的路由错误语义。

相关机制保持独立：

- OAuth会话占用率是OAuth帐户的进程本地软分配。
- 帐户信号量授予请求并发许可并在请求完成时结束。
- 独占托管会话租赁是具有代围栏的持久生命周期所有权。

---

## 3. 模型锁定

**范围：**提供者 + 连接 + 模型三元组。

**按状态确定范围：**失败状态决定锁定写入哪个键
（`open-sse/services/accountFallback/exactModelLock.ts` 中的 `resolveLockoutScope()`）：

- `429` / `403` / `402` — 配额或权益信号 — 锁定**配额族**：
  对于 codex，锁定整个 `codex` / `spark` 范围（该连接的每个
  `gpt-5*` 模型）；对于其他提供者，使用
  `getQuotaScopedModelForProvider()`。
- `404` 锁定裸模型（`getModelLockKey()` 会进一步缩小 `not_found` 范围）。
- 任何其他状态 — `5xx` 传输/服务器故障，以及 OmniRoute 在质量验证中自行
  合成的 `502` — 仅锁定**精确的**提供者/连接/模型元组。某个模型的流异常
  不能证明账户配额存在问题；在此规则之前，`codex/gpt-5.6-luna` 的一次空
  响应会将该连接的所有 `gpt-5*` 模型从路由中移除 2–30 分钟（并逐步延长），
  而其配额并未受到影响。
- 调用方显式指定的 `scope` 选项始终优先（Antigravity 传递 `"exact"`）。

**目的：**避免仅因一个模型不可用或受到配额限制，就禁用整个连接。

**示例：**

- 返回 429 的按模型配额提供者
- 对某个缺失模型返回 404 的本地提供者
- 提供者特定的模式/模型权限失败（例如 Grok 模式）

**实现：**`open-sse/services/accountFallback.ts` — `lockModel()`、`clearModelLock()`、`getAllModelLockouts()`。

### 模型冷却时间面板（v3.8.0）

UI：设置 → 模型冷却时间（`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`）

列出活动锁定项，包括：提供者、连接、模型、原因、expiresAt。操作员可以从卡片中手动重新启用模型。

**REST API：**

- `GET /api/resilience/model-cooldowns` — 列出活动锁定项
- `DELETE /api/resilience/model-cooldowns` — 手动重新启用。请求体：`{provider, connection, model}`。身份验证：management。

### 冷却时间管理器

UI：监控 → 冷却时间管理器（`src/app/(dashboard)/dashboard/resilience/cooldowns/`）。

为每个因临时原因退出路由的连接提供一个统一页面，无需逐个打开提供者页面。该页面列出连接冷却时间、模型锁定项和终止状态，并可按连接、按选定项或按某个提供者的所有连接清除这些状态；还可编辑最常调整的冷却规则：`streamStallCooldown.enabled` 以及 OAuth / API-key 的 `connectionCooldown` 基础冷却时间和最大退避步数（通过 `PATCH /api/resilience` 保存）。终止状态（`banned`、`expired`、`credits_exhausted`）会列出，但永远不会在此处清除。

同一页面上的**错误冷却规则**卡片通过 `PATCH /api/settings` 编辑操作员错误规则（`settings.providerErrorRules`）以及各提供者的兜底默认值（`settings.providerErrorDefaults`）——有关这些规则如何匹配，请参阅第 7 节中的“操作员声明的规则”。时长可以设置为默认值（无显式冷却时间）、30 分钟、1 小时、5 小时、24 小时，或自定义的 1 到 43,200 分钟（30 天）。

**REST API**（`src/lib/resilience/cooldownManager.ts`，身份验证：management）：

- `GET /api/resilience/cooldowns[?provider=]` — 列出连接状态、剩余冷却时间、退避级别、上次错误类型和模型锁定项（不包含凭据）
- `POST /api/resilience/cooldowns` — 请求体 `{connectionIds: string[]}` 或 `{all: true, provider?}`；返回 `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### 锁定设置 UI + 成功衰减恢复（v3.8.23）

模型锁定已从始终启用的硬编码行为，转变为具有独立设置卡片和自愈恢复路径的完全可配置、选择性启用功能。

**设置卡片：**设置 → 模型锁定
（`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`）。
这与上面的只读 `ModelCooldownsCard` **不同**（后者只会
_列出_ 活动锁定项）——新卡片用于_配置参数_。默认值位于
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
（`src/lib/resilience/modelLockoutSettings.ts`）：

| 设置                    | 默认值                           | 含义                                   |
| ----------------------- | -------------------------------- | -------------------------------------- |
| `enabled`               | `false`                          | 主开关 — 模型锁定**默认关闭**。        |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | 被视为模型范围失败的上游状态。         |
| `baseCooldownMs`        | `120_000`（120 秒）              | 首次失败的初始锁定时长。               |
| `maxCooldownMs`         | `1_800_000`（30 分钟）           | 递增冷却时间的上限。                   |
| `maxBackoffSteps`       | `10`                             | 指数退避递增的最大步数。               |
| `useExponentialBackoff` | `true`                           | 重复失败时是否以指数方式延长冷却时间。 |

设置通过常规设置存储持久化，并通过 resilience 设置架构进行验证；该卡片会限制
`baseCooldownMs`/`maxCooldownMs` 的范围（其中 `maxCooldownMs ≥ baseCooldownMs`），
以及 `maxBackoffSteps` 的范围。

**成功衰减恢复：**恢复并不完全依赖计时器到期。健康的
响应会逐步降低模型的失败计数，因此已恢复的模型会停止
递增，并在计时器到期前解除锁定。在成功的组合目标上，
`open-sse/services/combo.ts` 会调用 `decayModelFailureCount()`
（`open-sse/services/accountFallback.ts`），该函数会将存储的
`failureCount` **减半**（`Math.floor(failureCount / 2)`）；当其达到 `0` 时，
会彻底删除锁定项。对应的 `recordModelLockoutFailure()` 会在递增窗口内发生失败时
增加计数（并延长冷却时间）。这种成功衰减机制是在普通计时器到期之外的额外机制 —
两条路径都可以重新启用模型。

### 十字键模型冷却（选择加入，默认关闭）

**范围：**提供者+模型，跨该提供者的每个connection/key 。

**目的：**阻止单个瞬时上游中断乘以密钥池的大小。当提供者的几个不同的密钥以暂时的服务器错误回答相同的模型时，轮换其余的密钥只会烧毁对同一故障的每次尝试。一旦守卫跳闸，它就会在短时间内冷却ALL密钥上的模型，以便路由立即前进到同级模型或目标；同一提供者的其他型号仍然符合资格。

**执行：** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)，从`src/sse/services/auth.ts`中的`markAccountUnavailable()`记录，由`open-sse/services/accountFallback.ts`中的`isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()`查阅，并由`clearModelLock()`、 `decayModelFailureCount()` （健康响应）和`clearAllModelLockouts()`清除。 `scanTransientModelLock()`和组合冷却助手将`cross_key_model_cooldown`原因分类为短暂组合重试等待的瞬态。

**不变量：**

- 关闭，除非`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` （默认`false`）。
- 仅在>= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD`之后行程（默认`2`）**清楚的**`connectionId`未能通过相同的`(provider, model)`并具有`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS`内的合格状态（默认`120000`）。
- 一把钥匙反复失灵永远不会触发它；当冷却时间结束时，失败窗口会重置。
- `429`永远不会被计算在内，即使被列出；仅接受瞬态 5xx 代码（默认`502,503,504`）。
- 冷却时间为`OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` （默认`45000`）；过期是惰性的，过时的failures/entries在读取和写入时会被修剪，并使用有界映射，因此状态不会泄漏内存。
- 可选的提供者过滤器： `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` （逗号分隔的规范 ID，取消设置=所有提供者）。

回归守卫： `tests/unit/cross-key-model-cooldown.test.ts`。

**状态：**锁定状态保存在**内存中**（每个进程的 `Map`s，按
`provider:connectionId:model` 键入 `ModelLockoutEntry`，精确范围锁按
`provider:connectionId:exact:model` 键入），不会持久化到
数据库中——重启后这些状态将丢失。_设置_会持久化；活动锁定_状态_是临时的。

---

## 4. 配额共享并发控制 (v3.8.36)

订阅帐户（GLM、 MiniMax等）通常仅接受~ 1-3 个并发请求；超过会触发 429 秒和冷却时间。这是严重的**配额份额**(`qtSd/…`) 组合，其中多个API密钥共享一个上游帐户。三层保护共享帐户不被淹没。

### 每个连接的并发上限 (`max_concurrent`)

每个提供者连接都可以声明一个`max_concurrent`上限（`provider_connections.max_concurrent`，在连接模式 / API / DB中设置）。将其留空，没有限制。这是驱动—下面的序列化层的单个旋钮，将其设置为帐户的实际并发性（例如GLM ~ 1、 MiniMax ~ 2）。

在具有有序策略的组合中，连接全部达到上限的目标将被忽略，而另一个目标可以服务该请求。当步骤指定没有连接时，提供者的帐户策略会在仍然具有插槽的连接中进行选择。当没有人可以，或者当组合只有一个目标时，指定无连接的步骤会等待一个槽。命名其连接的步骤，或者策略扩展到每个连接一个目标的步骤，不会等待，除非其提供者有自己的帐户队列：当以这种方式跳过每个步骤时，答案是`429 concurrency_limited`。当组合上的`queueDepth`高于`0`时，两种步骤都会在组合继续前进之前等待`queueTimeoutMs`的槽位。

### 每个模型的并发上限 (`modelConcurrency`)

连接还可以在其`rateLimitOverrides`映射中声明精确的每个模型并发上限：

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

在连接模式中设置它（**速率限制覆盖→每个模型的并发上限**，每行一个`model=cap` ）或通过具有相同JSON形状的`PATCH /api/providers/[id]`。关键语义：

- **连接范围与特定模型：** `maxConcurrent`仍然是共享连接范围的上限。当两者都适用时，两个门都在同一个复合门（`global → provider → account → model`）中以原子方式获取；有效行为是更严格的适用限制。
- **精确的型号-密钥匹配：**关键是路由解析—之后传递给执行器的模型字符串，通常是裸露的上游模型 id (`glm-5`)，而不是客户端`provider/model`别名 (`zai/glm-5`与`glm-5`不匹配)。值是正整数并发请求上限。
- **本地排队，没有发现：**多余的请求使用现有的queue/timeout语义在本地排队（输入`SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`准入错误）。 OmniRoute不会发现或推断上游策略—它强制执行操作员配置的确切上限。饱和的模型门永远不会禁用提供者，也永远不会造成永久的模型锁定；上游429/cooldown/fallback行为仍然是错误后备。
- **每个连接、每个进程范围：** caps 是针对每个数据库连接的，并保存在内存中，因此重复使用相同上游API密钥的两个连接不会相互协调。
- **未配置意味着未更改：**省略地图（或将仪表板字段留空）不会添加模型门。不声明任何通用提供程序限制的示例配置：

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### 每个连接每日请求上限 (`rpd`)

`rateLimitOverrides.rpd`限制连接每天发送的聊天请求数。在连接模式中设置它（**速率限制覆盖→ RPD** ) 或通过API; `0`或空白字段表示没有上限：

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **重置：** `rolling` （默认）统计最近24小时； `fixed`在`rpdResetTime` （UTC，默认`00:00`）开始新的一天。
- **窗户：** `rpdWindowHours` （1–24，默认 24）缩短上限涵盖的期限。滚动可以追溯到几个小时前。固定从`rpdResetTime`开始计算该长度的窗口并每天从那里开始： `00:00`中的`5`在 05、10、15、20 和 00 点重置。
- **重要的是：**交付给提供者的每一次聊天尝试，包括失败的聊天尝试和仪表板模型测试。本地队列拒绝的请求会返还其槽位。
- **在上限：**连接得到`rate_limited_until` =的下一次重置，并且请求转到另一个帐户或组合目标。如果没有剩余，客户端会收到速率限制错误。这是本地拒绝：没有断路器故障，没有模型锁定。
- **更换帽子**解除旧的暂停并保留计数。提供者设置的较长冷却时间永远不会缩短或解除。
- **重新启动：**计数保存在`key_value` （命名空间`rpdCounters`）中，在 15 秒内和关闭时写入。

### 配额共享请求序列化

当配额共享调度针对声明正`max_concurrent`连接时，对该连接的并发请求**帐户**通过每个连接信号量（键`qsconn:<connectionId>`）进行序列化：多余的请求**在队列中等待**而不是淹没账户。这是**故障开放**—饱和队列或超时在没有槽的情况下继续进行，而不是拒绝可分派请求。切换进入**设置→弹性→每个连接的配额共享并发数**（`resilienceSettings.quotaShareConcurrencyLimit.enabled`，默认打开）。如果没有`max_concurrent`上限，行为不会改变。

> 配额共享路由门（`selectQuotaShareTarget`、 DRR + P2C）本身是故障开放的，并且仅_deprioritize_具有单连接池的 at-cap 连接—它无法硬限制，因此该信号量实际上包含洪水。

### 组合冷却感知重试

对于除循环、融合和管道（启用时）之外的每个组合策略，将具体化 429 进行SHORT短暂冷却的请求会等待它结束并重新分派，而不是返回 429 —这涵盖了多模型组合上的 Gemini 级TPM/RPM窗口（~ 60 秒重试后），例如 2 模型组合的两个目标都达到了每个模型的速率限制。以`comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) 为界**设置→弹性**; `COMBO_COOLDOWN_WAIT_*` env vars 设置默认值，直到在那里保存一个值。它从不等待`quota_exhausted` （锁定到午夜）或auth/not-found原因。设置`comboTimeoutMs`后，无法在截止日期之前完成的等待不会开始 (#18998)：组合立即使用其终端响应而不是`COMBO_TIMEOUT` 504 进行应答。

当较慢的目标仍在拒绝时锁定已耗尽的目标已经空闲，因此组合会立即开始一轮额外的回合，而不是等待较慢的目标。额外回合不计入`maxAttempts`，但其跟注计入`maxGlobalAttempts`。如果失败，则下一次等待的是启动时仍处于锁定状态的目标，并且该等待计数。如果不允许等待，或者`comboTimeoutMs`留下的时间少于上一轮所用的时间，则不会进行额外的回合。

循环法仍然使用此等待来等待固定到一个连接的本机 Codex 轮次。

组合可以使用`config.comboCooldownWaitEnabled: false`选择退出。只有文字`false`会禁用这些共享组合等待（调度后冷却和调度前circuit-open/model-lock等待）及其等待预算超时下限扩展。缺失或`true`保留全局策略； `true`无法启用全局禁用等待。明确的`targetTimeoutMs`仍然获胜。此选择退出不会更改单独的本机 Codex 转针预调度等待。

相同的门涵盖了预调度情况（#16319）：当组合的每个目标在进行任何尝试之前被跳过时，因为其模型处于短暂的瞬时锁定状态，零尝试路径会在相同的上限下等待锁定并重新调度，而不是回答无提示的`503 ALL_TARGETS_SKIPPED`。当不允许等待时（上限、尝试或预算耗尽、或功能关闭），终端响应从最早的瞬时锁到期开始升级为携带`retry_after` / `reset_at`的`429 rate_limit_error` ；配额、身份验证和未找到锁保留无提示 503。

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. 请求队列准入控制（v3.8.49 · issue #6593）

**范围**：本地的按"提供者+连接"维度划分的限流队列（`open-sse/services/rateLimitManager.ts`，由 Bottleneck 支撑），位于上述三种机制之下的一个层级。

**`maxWaitMs` 约束队列等待；`executionMaxWaitMs` 约束执行。**
两者被有意分开，互不馈入。

`resilienceSettings.requestQueue.maxWaitMs` 是**队列等待预算**：它涵盖等待提供者槽位、随后处于 QUEUED 状态排队的时间，其计时器在任务离开 QUEUED 并开始执行的那一刻被清除（`rateLimitManager.ts`，`wrappedFn`）。超过该预算的请求永远不会到达上游。默认值为 30000ms，由 `src/lib/resilience/settings.ts` 中的 `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` 提供，并被 `tests/unit/ratelimit-admission-control-6593.test.ts` 锁定——因此更改它会让该测试变红，而不是让本段内容悄悄过时。

`resilienceSettings.requestQueue.executionMaxWaitMs` 是作为任务 `expiration` 传给 Bottleneck 的值，其计时器仅在调度后才启动。它是为自身没有上游超时的执行器提供的兜底，并且当执行器自己的 fetch-start 超时更长时会提升到该值，因此它不会切断一个健康的、正在传输中的响应。默认值为 600000ms（10 分钟）。

过去将队列预算馈入 `expiration` 正是曾在传输中途杀死非增量网关的原因——它们在收到首批字节之前合理地运行数分钟——这也是为什么过期会呈现为 `code: "RATE_LIMIT_EXECUTION_TIMEOUT"`（HTTP 504），而队列预算携带的是队列超时错误码。可通过 `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS`（环境变量）或仪表盘（**设置（Settings）→ 弹性（Resilience）**）覆盖任一值。两者在规范化时都会被钳制在 1ms–24h 范围内。

**两者的优先级：**环境变量仅提供_默认值_。持久化在 `resilienceSettings.requestQueue` 中的值（仪表盘 / API patch，存储于 `key_value`）优先于它，而按连接设置的 `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` 又优先于前者。因此，在已有持久化值的部署上设置环境变量不会有任何效果——请改为清除或更新该持久化设置。

队列驻留时间由 `maxWaitMs` 约束；下文的 `maxQueueDepth` 约束同时允许多少调用者排队。

**响应体声明的重试：限速 vs 锁定。**429 响应体可以指定自己的等待时间（Gemini 的 `RetryInfo.retryDelay`、"retry after Ns" 文本），`updateFromResponseBody` 会读取它。能容纳进连接 `maxWaitMs` 的等待属于限速：限流器在该时长内清空其储备量，排队的调用在储备量恢复时被调度。超过 `maxWaitMs` 的等待不是队列能坐等的——Gemini 对耗尽的每日配额会返回 `retryDelay: "86399s"`。重建后的 429 上转发的 `Retry-After`（#16528）已经让回退引擎在该时间窗口内锁定模型，但如果同时为此暂停限流器，仍会让任何提前到达该密钥的调用（例如在弹性重置之后）停滞整整 `maxWaitMs`。当这样的等待来自带类型的 Google `RetryInfo` 详情（`google_rpc_retry_info` 来源）且密钥的限流器已经按模型划分（见 `getLimiterKey`）时，429 会转为对该连接的模型锁定（`open-sse/services/rateLimitManager/bodyRetryPause.ts` 中的 `lockModelForLongBodyRetry`，上限为 24h），限流器保持不暂停。账户选择会通过 `isModelLocked()` 跳过该锁定，针对固定到该连接的目标的组合预调度门控同样如此。在 antigravity 上——其限流器是按配额族划分的——锁定作用于确切的模型，与其其他配额锁定一致。当别名将客户端请求的名称解析到该模型时，该请求名称也会被锁定，因为这些检查使用的是请求的名称；它是被精确锁定的（`lockExactModel`），因此跨越 antigravity 配额族或 codex 作用域的别名永远不会锁定其自身。散文式提示、无类型的 `retryDelay`，或整个连接共享的限流器，则保留暂停行为。当 429 路径刚重建的限流器确实暂停时，剩余排队时间早于暂停结束时间的调用者会立即被以队列超时错误码拒绝（`checkLimiterPause`），而不是干等那段时间耗尽；所记录的结束时间锚定在限流器构建之前——即 Bottleneck 启动其刷新时钟的位置——而之后对储备量的任何更改都会遗忘该锚点。由 `tests/unit/rate-limit-long-body-retry-lockout.test.ts` 和 `tests/unit/rate-limit-body-retry-pause.test.ts` 覆盖。

**`maxQueueDepth`——可选启用的准入上限（新）。**`resilienceSettings.requestQueue.maxQueueDepth`
约束一个"提供者+连接"同时允许多少请求处于排队状态（尚未调度）。当队列已持有 `maxQueueDepth` 个请求时，新请求会在到达 `limiter.schedule()` **之前**被快速拒绝，并携带带类型的 `code: "RATE_LIMIT_QUEUE_FULL"` 错误——因此拒绝的开销很低，并且发生在该请求的任何下游提示词压缩 / 翻译工作之前。默认 `0` = 禁用，保留现有的无界队列行为；取值范围 0–100000。可通过 `RATE_LIMIT_MAX_QUEUE_DEPTH`（环境变量）或 `resilienceSettings.requestQueue.maxQueueDepth`（仪表盘 / API patch）覆盖。

准入检查本身是一个纯函数（`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`），因此无需真实的 Bottleneck 限流器即可进行单元测试。

> 发起 #6593 的 RFC 还提议了一个 `bypassCompressionOnRateLimit` 标志。本仓库的
> `open-sse/services/compression/` 流水线是对出站 LLM 请求进行提示词/上下文压缩（`chatCore.ts` 中
> `resolveCompressionSettings`/`selectCompressionStrategy` 代码块附近），而不是对合成的 429 响应体进行 HTTP 响应压缩——对于字面意义上的绕过标志，不存在匹配的代码路径。该提示词压缩步骤
> 目前在请求流水线中还运行在 `withRateLimit()` _之前_，因此在队列已满而被拒绝时通过重排序来跳过它是一个独立且更大的变更，超出了本问题的范围；此处有意**未**实现，并且如果节省 CPU 的收益值得承担重排序风险，则将其留作后续工作。

### 速率限制自动启用安全网与连接保护 (`rateLimitProtection`)

**自动启用安全网**（`resilienceSettings.requestQueue.autoEnableApiKeyProviders`，默认 `true`）：
默认情况下，OmniRoute 会为所有活动的 API 密钥提供者连接（`getProviderCategory(provider) === "apikey"`）自动启用速率限制队列保护。这可确保发往对速率敏感的上游 API 密钥的传入请求会通过 Bottleneck 排队并限流，而不是突发为上游 429 错误。该安全网可通过 `RATE_LIMIT_AUTO_ENABLE` 环境变量覆盖（`false`/`0`/`off` 禁用，`true`/`1`/`on` 强制开启），其优先级高于持久化的仪表盘设置（**设置 → 弹性** / `PATCH /api/resilience`）。

**每个连接的 `rateLimitProtection` 语义：**
每个连接的速率限制保护通过提供者连接上的 `rateLimitProtection` 布尔字段进行跟踪（在 SQLite 中持久化为 `rate_limit_protection`）：

- **显式开启（`rateLimitProtection === true`）**：无论提供者类别如何，也无论自动启用安全网是否开启，都会为此连接显式启用速率限制保护。
- **显式关闭（`rateLimitProtection === false`）**：会禁用显式保护，但**不会**让活动的 API 密钥连接退出全局自动启用安全网。在 `reconcileEnabledConnections`（`open-sse/services/rateLimitManager.ts`）中，`false` 与 `undefined` 等价：只有 `rateLimitProtection === true` 才被视为显式覆盖。如果 `rateLimitProtection` 为 `false`（或未设置），活动的 API 密钥连接仍会匹配自动启用条件，并继续保持速率限制保护。
- **没有每连接退出选项**：操作员目前无法表达“这一条活动的 API 密钥连接必须在没有速率限制队列保护的情况下运行”，同时为其他连接保持自动启用处于活动状态。要让 API 密钥连接完全在没有速率限制队列的情况下运行，必须全局关闭安全网（`RATE_LIMIT_AUTO_ENABLE=false` 或 `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`）。

**支持的写入路径：**

- **`POST /api/rate-limits`**：用于切换连接 `rateLimitProtection` 的受支持管理写入路径（`{ connectionId: string, enabled: boolean }`）。以 `enabled: true` 调用会开启显式保护；以 `enabled: false` 调用会移除显式保护（不过如果自动启用处于开启状态，活动的 API 密钥连接仍会在全局安全网覆盖之下）。
- **`PUT /api/providers/[id]`**：有意**不**接受或翻转 `rateLimitProtection`（#11278）。通过 `PUT /api/providers/[id]` 更新提供者连接元数据永远不会更改持久化的速率限制保护状态。

---

## 6. 慢流吞吐量看门狗 (#9709)

可选的`resilienceSettings.streamRecovery.throughputWatchdog`防护检测到仍在发送块但生成低于配置的有用输出速率的辅助输出的上游。它故意与空闲超时不同：心跳和元数据都不会重置计时器，也不计为进度。它也与硬尝试截止日期（#9153）不同，无论输出质量如何，它仍然是绝对的安全上限。

看门狗需要一段预热期，然后是一个完整的滚动窗口，然后才能中止。它计算聊天完成和响应API输出事件（保守的UTF-8字节代理）的文本增量，忽略仅使用事件和空事件，并在工具调用或推理事件正在进行时暂停判断。默认情况下它是禁用的，可以通过`STREAM_THROUGHPUT_WATCHDOG_ENABLED=true`启用（该 env 值仅种子默认—保存的`resilienceSettings.streamRecovery.throughputWatchdog.enabled`布尔值获胜；请参阅本指南顶部的 env-vs-dashboard 优先级注释）；窗口、预热、最小速率和最小可测量输出受到正常弹性设置归一化层的限制。

启用后，看门狗中止仅应用于活动的上游尝试。在任何客户端可见字节之前，现有的同一帐户早期恢复路径可能会重新开始尝试。提交后，流不会盲目重放；只有现有的安全中游延续合约才可以拼接后缀。最终确定仍然是单次的，因此使用情况统计和信号量释放不会重复。

---

## 7. 上游状态重述（错误的配额错误状态）

**范围：** 一个使用错误 HTTP 状态报告临时配额耗尽的上游网关。

**目的：** 在分类之前纠正误导性的状态，使下游消费者（回退引擎、组合聚合、面向客户端的响应）看到该失败真正可重试的性质。

一些网关会使用不可重试的 HTTP 状态来表示临时配额耗尽。`agentrouter.org` 返回 `403`（有时为 `400`），并在响应正文中包含中文（`用户额度不足` / `额度不足`），而不是标准的 `429`。诸如 Claude
Code 之类的客户端会将 `403` 视为永久性错误并中止会话；如果不进行纠正，回退引擎会将其分类为 `AUTH_ERROR`，而不是配额事件。

**实现：**

- 注册表+匹配器： `open-sse/config/upstreamStatusRestatement.ts` —每个提供者的规则列表 (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)，通过`applyStatusRestatement()`进行匹配。
- 调用点：`open-sse/handlers/chatCore.ts` 中的 `providerFailure:` 代码块（约第 3654 行），紧接在 `parseUpstreamError()` 解析出带错误 HTTP 状态的上游响应（`!providerResponse.ok`）之后，并且在任何分类运行之前，因此所有下游消费者都会看到纠正后的状态。嵌入 `200` SSE 流中的错误会遵循单独的、稍后的流解析路径，目前**不**包含在此钩子中——这是一个已知限制，目前 agentrouter 的错误状态不会通过该路径出现，因为它会以错误 HTTP 状态的形式暴露。
- 重试资格：`429` 位于 `RETRY_AFTER_ELIGIBLE_STATUSES`（`open-sse/services/combo/unavailableRetryGate.ts`）中，因此重述后的错误会携带一个真实的重试窗口，而不是以失效的 `403` 暴露。
- 合成的 `60s` `defaultRetryAfterMs`（`upstreamStatusRestatement.ts`）只是重述后的响应告知**客户端**的值；它本身不是连接内部的冷却/锁定时长——该时长由实际处理重述错误的机制单独控制（连接冷却的递增退避，第 2 节，API 密钥提供者的基础值为 `3s`；或模型锁定，第 3 节，适用于 agentrouter 这类按模型配额管理的提供者）。路由器可能会在向客户端公布的 60 秒窗口结束之前就具备内部重试资格——这是有意预留的余量，并非错误。

永久性错误（agentrouter 的 `无权访问模型`——无权访问此模型）**绝不会**被重述：即使 `textMarkers` 匹配，`excludeMarkers` 也会否决该规则，因此错误会保留其原始状态，并且不会永远重试。匹配的提供者分类规则（`open-sse/config/providerErrorRules.ts` 中的 `agentrouter-model-access-denied`：`reason: "auth_error"`、`scope: "model"`，声明的基础冷却时间为 `6h`）会由 `checkFallbackError`（`open-sse/services/accountFallback.ts`）在通用 apikey 类别的 `FORBIDDEN` 提前返回之前进行检查，并受 `honorsRuleLockScope(provider)` 的约束（#10334——目前通过 `providerErrorRules.ts` 中的 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允许列表仅对 agentrouter 生效）。该规则声明的 6 小时冷却时间会作为 `fallbackResult.baseCooldownMs` 传递，但它仍会进入现有的按模型配额锁定路径（`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`，#10334 未改变该路径，只改变了冷却时间的来源）：与所有其他模型锁定一样，它会被限制为不超过操作员的 `mlSettings.maxCooldownMs`（默认值为 `1_800_000ms` / 30 分钟），并且_持久化的锁定原因_仍然是预先存在的硬编码值 `"forbidden"`，而不是规则中的 `"auth_error"`——端到端生效的只有冷却时长，原因字符串不会生效。连接本身仍保持活动状态；同一连接上的其他模型不受影响。

重述后的配额错误（`额度不足`）在生产环境中会匹配一个提供者规则（`agentrouter-user-quota-exhausted`：`reason: "quota_exhausted"`、`scope:
"connection"`，自身未声明冷却时间——持久化层的缩放退避默认值会生效）。自 #10334 起，`ProviderErrorRuleMatch` 上的 `scope` 会端到端地被使用，但**仅**适用于 `HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允许列表中的提供者（`providerErrorRules.ts`——目前只有 `"agentrouter"`，通过 `honorsRuleLockScope()` 进行限制）。对于其他所有提供者，`scope` 仍然只是信息性的，与 #10334 之前完全相同。`checkFallbackError` 会将匹配规则的作用域暴露为 `fallbackResult.ruleScope`；`isAgentrouterConnectionQuotaScope()`（`src/sse/services/auth.ts`）是共享的保护条件，用于确认某个 `ruleScope` 确实可以安全地作为一个连接级、可自行恢复的信号来使用（作用域为 `"connection"`，原因为 `quota_exhausted`，绝不能是 `permanent`，也绝不能是 `creditsExhausted`——用于防止未来将作用域 `"connection"` 与永久账户状态配对）。有两个消费者会调用它：

- **坚持**（`markAccountUnavailable()`， `src/sse/services/auth.ts`）：而不是陷入直通提供者**每个模型**锁定分支（agentrouter 是`passthroughModels: true` → `hasPerModelQuota()`返回`true`），它应用**临时连接冷却时间**— `testStatus: "unavailable"` + `rateLimitedUntil`，绝不是终端状态 (`credits_exhausted`/`banned`/`expired`) —因此，一旦冷却时间过去，连接就会自行恢复，而不需要手动重置凭据。跳过与`disableCooling: true` (#2997) 的连接：该选择退出也会跳过每个模型的锁定，因此连接保持可路由（请参阅下面的“每个连接冷却选择退出”）。
- **相同请求组合路由**(`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`)：相同的保护将连接标记到内存中`exhaustedConnections`集，键控`${provider}:${connectionId}`。这只会跳过剩余的 SAME-REQUEST 目标，该目标本身已经在其自己的目标对象上携带了确切的`connectionId`_（`getExhaustedTargetSkipReason()`、 `open-sse/services/combo/comboPredicates.ts`、 `if (provider && connectionId)`在`exhaustedConnections`查找之前） —一个简单的模型列表组合，其中同级目标不携带自己的固定`connectionId` ，并且仅在每次调度时从响应的`X-OmniRoute-Selected-Connection-Id`标头解析一个，永远不会命中该关键匹配。对于这种常见情况，防止剩余分支重用刚刚耗尽的帐户的真正保护是NOT这个 Set —它是上面的持久层（连接的`rateLimitedUntil`现在是未来的）与抑制`transientRateLimitedProviders`失败的相同保护相结合（请参阅“两阶段设计”和`targetExhaustion.ts`中`isAgentrouterConnectionQuotaScope`分支的代码注释）：如果该 Set 未标记，则`combo.ts`的`allowRateLimitedConnection`强制允许（`open-sse/services/combo.ts:1005-1013`， `:2734-2738`） NOT是否会启动提供者的剩余分支，因此凭证选择的`rateLimitedUntil`过滤器 (`src/sse/services/auth.ts:1238`) 会正常生效，剩余分支要么选择不同的、仍然合格的代理路由器连接，要么因没有可用凭证而失败—它不会强制返回到该分支刚刚冷却的连接。

### 两阶段设计：状态重述，然后分类

状态重述（`upstreamStatusRestatement.ts`）和 provider
分类规则（`open-sse/config/providerErrorRules.ts`、
`providerRuleRegistry`）是彼此独立的注册表，虽然都根据 provider id
和文本标记进行匹配，但它们运行在不同位置、服务于不同目的：重述会在
`chatCore.ts` 中较早地重写 HTTP 状态；分类规则则会在
`checkFallbackError()`（`open-sse/services/accountFallback.ts`）中选择备用
`reason` 并锁定 `scope`（`model` / `provider` / `connection`）。

只有对于 `providerErrorRules.ts` 中
`FULL_TEXT_RULE_PROVIDERS` 允许列表所列出的 provider，分类规则才能看到完整的错误**文本**
（这是匹配 `额度不足` 等正文标记所必需的）— 当前只有 `"agentrouter"`。对于其他所有
**内置目录** provider，`checkFallbackError` 只会将结构化错误（`{code, type}`）传递给
`getProviderErrorRuleMatch`；这足以支持基于 header/status/code 的规则，但无法看到正文文本
标记。辅助函数 `resolveRuleMatchBody()` 执行这一选择：对于允许列表中的 provider 使用完整
错误文本，否则使用结构化错误。将**内置** provider 添加到
`FULL_TEXT_RULE_PROVIDERS` 是针对每个 provider 的显式选择加入 — 该机制的存在是为了让
不在列表中的每个 provider 的默认路径保持逐字节不变。

规则的 `scope`（`model` / `provider` / `connection`）与
`FULL_TEXT_RULE_PROVIDERS` 是彼此独立的选择加入项：`checkFallbackError` 只会将其作为
`fallbackResult.ruleScope` 暴露出来；对于同一文件中
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` 允许列表中的 provider，下游使用者才会将其视为不仅仅
是信息标签的内容（通过 `honorsRuleLockScope()` 进行门控 — 目前只有 `"agentrouter"`）。
有关 provider 加入该允许列表后，`scope: "connection"` 匹配实际上会执行什么操作，请参见
上面的“Restated quota errors”。

**#11104 — 运营者声明的规则绕过两个允许列表。** 运营者可以在运行时通过
`settings.providerErrorRules`
（`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`）声明
每个 provider 的规则，而无需编辑此文件。让运营者规则受
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — 这两个旨在保护
**内置目录规则**默认行为的允许列表 — 的限制，会使 settings 机制对除其中已列出的
provider 之外的所有 provider 都失效，因为声明规则本身已经是运营者的明确选择加入。
`resolveRuleMatchBody()` 和 `honorsRuleLockScope()` 都会先检查
`hasOperatorRuleForProvider()`：拥有运营者规则的 provider 会获得原始错误文本，并且其声明的
`scope` 会被遵循，无论它是否同时出现在任一允许列表中。

**运营者声明的规则**（`OperatorProviderErrorRule`）：每条规则都有一个可选的
`status` 和一个可选的 `match`（对错误文本执行普通的不区分大小写的子字符串匹配，绝不会是
RegExp，因此不会导致 ReDoS），并且必须至少设置其中一个。两者都设置时采用 AND 关系；
省略的字段匹配任何内容，因此 `{match: "insufficient_quota"}` 会匹配携带该 code 的任何
status。第一个匹配的规则优先。`cooldownMs` 最长接受 30 天；规则总数最多为 50 条。

**兜底默认值**（`settings.providerErrorDefaults`，选择启用，通过
`setOperatorProviderErrorDefaults` 设置）：`{[provider]: {cooldownMs, scope?, reason?}}`
其中 `cooldownMs` 的范围为 1 分钟到 30 天。仅当没有匹配到操作员规则和内置目录规则时，默认值才会生效，并且仅适用于 402、403、408、429 和 5xx 错误。请求形态错误（400、404、409、413、422）以及单独的 401 错误仍按其自身方式处理。如果未显式指定 `reason`，则原因根据状态码确定，与 `classifyError` 的处理方式相同。声明默认值会被 `hasOperatorRuleForProvider()` 视为操作员规则，因此其 `scope`（默认为 `"connection"`）会生效。默认值的有效冷却时间取其 `cooldownMs` 与提供者自身重试提示（`Retry-After`、`x-ratelimit-reset` 或响应正文中的重置提示，两者使用的是同一个提示；当连接冷却设置“使用上游重试提示”开启时，引擎也会遵循该提示）中较长者，因此默认值可以延长较短的上游提示，但绝不会缩短实际的重置时间。显式操作员规则会保留其准确的 `cooldownMs`。规则和默认值都不会绕过 `markAccountUnavailable` 中的连接冷却保护：活动中的较长冷却时间不会被缩短，终止状态也不会被覆盖。在 `checkFallbackError` 中更早运行的内置文本检测器（积分耗尽、每日配额、账户停用）仍会优先处理其各自的匹配短语。

**已知缺陷 — `providerRuleRegistry` 从未用于 HTTP 400。**
`checkFallbackError` 的 `BAD_REQUEST` 分支完全通过其自身的模式数组（`accountFallback.ts` 中的 `MODEL_ACCESS_DENIED_PATTERNS`、`CONTEXT_OVERFLOW_PATTERNS` 等）对状态 400 进行分类，并在到达其上方的 `configuredRule`/`getProviderErrorRuleMatch` 分支之前返回。包含 `status: 400` 的内置目录规则（或操作员规则）在语法上是有效的，但永远不会触发。目前没有任何现有规则针对 400，因此不会影响生产环境——但未来的 400 规则必须先修改此分支，这比添加规则的改动更大，因为它会重新分类所有已依赖模式数组行为的提供者的 400 错误；对于单个提供者的规则添加而言，这不在范围内。

### 添加一个新的配额误报网关

1. 在 `statusRestatementRegistry`（`open-sse/config/upstreamStatusRestatement.ts`）中注册一个规则数组。保持 `textMarkers`
   具有提供者特异性；绝不要复用会与
   `CREDITS_EXHAUSTED_SIGNALS`（`open-sse/services/accountFallback.ts`）冲突的通用英文短语。
2. 可以选择在 `open-sse/config/providerErrorRules.ts`（`providerRuleRegistry`）中注册分类规则，以选择正确的锁定范围（账户级配额使用 `connection`，按模型的错误使用 `model`）。此步骤只有在规则需要完整错误文本（正文标记）的提供者上才会在生产环境中生效：将提供者 id 添加到同一文件中的 `FULL_TEXT_RULE_PROVIDERS`；否则 `checkFallbackError` 只会向规则提供结构化的
   `{code, type}` 错误，正文文本规则在实际流量中永远不会匹配。
   纯粹按 `status`/`headers` 匹配的规则（例如 Opencode 或 Minimax 的规则）不需要此选择启用。除此之外，如果规则声明了 `scope: "connection"`，并且意图是实现实际的全连接冷却以及同一请求的组合跳过（而不仅仅是信息性标签），请将提供者 id 添加到同一文件中的 `HONORS_RULE_LOCK_SCOPE_PROVIDERS`——该列表控制 `markAccountUnavailable()`（`src/sse/services/auth.ts`）中的 `isAgentrouterConnectionQuotaScope()` 式消费，以及
   `applyComboTargetExhaustion()`
   （`open-sse/services/combo/targetExhaustion.ts`）；如果不添加，`scope`
   仍会通过 `fallbackResult.ruleScope` 传递，但不会产生任何实际作用。
3. 添加与
   `tests/unit/upstream-status-restatement.test.ts`
   和 `tests/unit/agentrouter-error-rules.test.ts` 对应的单元测试（包括
   not-permanent / not-creditsExhausted 保护；如果该提供者需要白名单，还应添加测试，断言 `resolveRuleMatchBody()` 仅对该提供者返回完整文本）。

无需修改 `chatCore.ts`、`classifyError` 或 combo。

#### 出口桶锁 (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` （opencode 系列）中的提供者被视为 IP-bucketed 上游（opencode 免费层是 IP-bucketed，而不是 account-bucketed —请参阅#9611）： status-429分类为`quota_exhausted`**或者**`rate_limit_exceeded`会冷却最后已知出口IP与失败连接的每个允许列表系列连接，然后轮换可以尝试它们—避免N-1保证失败的上游调用（与#10460/#10525形状相同）。 `rate_limit_exceeded` is included deliberately: on the `markAccountUnavailable` path the opencode-specific rules never match (no headers/body handed to `checkFallbackError`, opencode not in `FULL_TEXT_RULE_PROVIDERS`), so a 429 whose body carries the subscription-quota text ("monthly usage limit reached") is classified `quota_exhausted` by the quota-text fallback (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h cooldown) before the `status_429` rule is ever reached — while a quota-text-free 429 (plain rate limiting) classifies via the `status_429` rule as `rate_limit_exceeded` and still cools the IP family down. 对于列入许可名单的提供者，IP 桶速率限制与配额耗尽是相同的信号。 诚实的限度：

- **尽力而为**：锁从`proxy_logs`解析连接的最后已知`egress_ip` （24 小时窗口，同步，无缓存）。冷缓存（出口IP从未探测到）或没有行→失败的连接仍然由分支冷却（像今天一样记录），只是没有同级被锁定。
- **永不终结**：冷却时间是续订配额窗口（`testStatus: "unavailable"`）；永久状态永远不会源自 IP 级信号。 `disableCooling`连接完全跳过该分支。
- **允许列表系列的锁定粒度更改**：这是一个范围变化，而不仅仅是同级优化。 opencode 是一个`passthroughModels`提供者，因此在此分支之前，429 产生了每个模型的锁定；它现在产生一个连接冷却—包括运行单个连接且根本没有同级连接的操作员。这是 opencode 规则表已经声明正确的粒度（`scope: "connection"`、 `providerErrorRules.ts`），但迄今为止从未兑现，因为 opencode 不在`HONORS_RULE_LOCK_SCOPE_PROVIDERS`中。该分支写入失败连接的冷却+ `backoffLevel`本身，镜像连接范围的 agentrouter 分支，并返回—每个模型块和下面的通用路径永远不会到达。
- **包括组合**：与 agentrouter 分支一样，作用域故意忽略组合调用者应用于 429 的`persistUnavailableState`/`isCombo`降级。按模型锁定并不是此作用域的较弱形式，它是错误的单位：它没有提及耗尽的IP，因此组合轮换将继续烧录每个同级的一个保证失败的调用。
- **兄弟姐妹安全**：已经终止的同级（banned/credits_exhausted）或已经处于较长冷却时间的同级永远不会被覆盖。
- **独家许可名单**：扩大`EGRESS_BUCKETED_LOCK_PROVIDERS`是业主的明确决定；没有通用接线（模式#10334/#10419）。同级查询绑定相同的允许列表，而不是将其作为SQL文字重复，因此扩大它仍然是一行更改。
- **出口IP旋转，双向**：查找窗口（24 小时）比出口 IP 缓存TTL （5 分钟）宽得多，因此“最后已知的IP”是历史记录，而不是当前状态。如果连接的代理在窗口内旋转，锁可能会**错过**一个真正共享的IP （记录的IP是新的、未耗尽的） —并且对称地它可能**给已经轮换的兄弟姐妹降温**来自筋疲力尽的IP。第二种情况会导致兄弟姐妹花费一个冷却时间；两者都是基于历史记录的查找的尽力限制。
- **成本**： `proxy_logs`的两次有界扫描（通过`idx_pl_timestamp`进行窗口过滤），仅在 429 频率。没有新索引（迁移 134 YAGNI）。在中等大小的真实流量DB副本上测量；高吞吐量实例在同一窗口中按比例保存更多行。

---

## 其他弹性功能

- **22种路由策略**（优先级、加权、循环、上下文中继、填充优先、p2c、随机、最少使用、成本优化、重置感知、重置窗口、到期优先、净空、配额加权、严格随机、自动、lkgp、上下文优化、缓存优化、融合、管道、jev） —参见[AUTO-COMBO.md](../routing/AUTO-COMBO.md)。
- **重置感知路由**(v3.8.0) —按配额重置时间对连接进行优先级排序。
- **后台模式降级**经过聊天完成的— Responses API请求会丢失`background: true`并同步完成，并在日志中发出警告。直接使用Responses API的提供者尚不支持它：请参阅[故障排除](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored)。
- **动态刀限检测**当工具数量达到限制时， —会拒绝提供者。
- **紧急后备**—由`OMNIROUTE_EMERGENCY_FALLBACK`控制；操作员可以从“功能标志”页面覆盖它，而无需重新启动。组合目标和自动探测（仪表板帐户测试、组合实时测试、评估）从不接受它，因此测试会报告测试帐户自身的错误。

---

## 当OmniRoute本身不可达时

提供者断路器、连接冷却和模型锁定都在网关内运行。如果客户端无法到达网关，则会出现连接错误。 OmniRoute无法拦截该故障。客户端决定是否重试以及显示什么消息。

OmniRoute失败很快，并且不提供自动客户端回退。在网关关闭时直接向提供者发送请求会跳过预算、关键策略、护栏和请求日志，并且会在不通知的情况下向用户自己的提供者帐户计费。要使用不带OmniRoute客户端，请显式切换它：

- `omniroute config disconnect claude` （或`codex`）将客户端指向其自己的提供者。它在网关停止的情况下工作：它仅编辑客户端的配置文件并重用`<DATA_DIR>/backups/<tool>/`中的备份。
- `omniroute config reconnect claude` （或`codex`）将客户端指向OmniRoute ，并在连接时保存设置。

- `GET /api/health`无需身份验证即可检查活性。
- `GET /api/health/ping`检查准备情况，包括数据库是否响应。
- `GET /api/monitoring/health`为经过身份验证的呼叫者提供更深入的健康状况概览。
- `omniroute launch <tool>`在启动客户端之前探测`/api/monitoring/health` 。它可以自动启动本地网关。使用`--no-start`，无法访问的网关会导致`GatewayUnreachable`和退出代码`69`。

要断开客户端与OmniRoute的连接，请遵循[恢复客户端配置](../guides/UNINSTALL.md#revert-client-configuration)。

---

## 调试

- 加权组合（Weighted combo）返回 `503 all_targets_cooling_down`（设置了 `Retry-After`，`diagnostics.excluded` 列出每个目标及其 `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` 状态）→ 说明资源池已配置并连接，只是所有目标都被某个弹性计时器排除了；`[COMBO] Weighted selection: every target excluded before dispatch — …` 警告会给出原因和剩余秒数。同一个组合返回 `404 no_executable_targets` 则表示没有涉及弹性计时器（没有可运行的目标，或者每个账号都未通过可用性探测）。构建逻辑位于 `open-sse/services/combo/pinRecovery.ts`，排除信息收集自 `targetResolution.ts`。
- 某个提供者的所有密钥都被跳过 → 同时检查熔断器状态**和**每个连接的 `rateLimitedUntil`/`testStatus`。
- 提供者在重置窗口之后仍被永久排除 → 代码直接读取原始 `state`，而不是使用 `getStatus()`/`canExecute()`。
- 一个密钥失败，其他密钥应该可用 → 优先使用连接冷却而非熔断器。
- 只有一个模型失败 → 优先使用模型锁定而非连接冷却。
- 状态本应自动恢复但没有恢复 → 检查是否存在未来时间戳，以及读取路径是否会刷新过期状态。永久性状态需要手动修改。

---

## 已确认型号不可用

`MODEL_AVAILABILITY_EVIDENCE_ENABLED`默认关闭，无需重启即可启用。它适用于持久的单键OpenAI连接以及与可验证的上游聊天完成或响应端点的兼容连接。显式HTTP 404 必须识别发送到上游的确切模型。 24 小时内的两个独立请求确认不存在该连接、修订版、端点和模型。确认在第二次观察后 30 天后到期。对于相同范围接受的成功响应会清除它，并且凭据或端点更改将为更新的连接提供新的修订。探针仍然可以检查模型，并且它们的失败不会有助于确认。

路由会跳过已确认的目标，但仍可以选择另一个连接或组合目标。如果由于确认缺席而没有目标仍然符合资格，则直接聊天将返回`404 model_not_found`。到期永远不会提供面向客户的`Retry-After`。目录可见性和普通冷却时间是分开管理的。

<a id="runtime-state--agent-quick-reference"></a>

## 运行时状态—代理快速参考

> 从`AGENTS.md` → “弹性运行时状态”(PR #12743) 中逐字移动，因此代理指南保持在 40k 上下文预算以下。这是上面各部分的面向代理的浓缩视图；编号部分仍然是完整的参考。

OmniRoute具有三种相关但不同的临时故障机制。调试路由行为时，保持它们的作用域是分开的。请参阅[3 层弹性图](../diagrams/exported/resilience-3layers.svg)（来源： [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ）以获得概览图。

### 供应商断路器

**范围**：整个提供者，例如`glm`、 `openai`、 `anthropic`。

**目的**：停止向在upstream/service级别反复失败的提供者发送流量，因此不健康的提供者不会减慢每个请求。

**执行**：

- 核心类： `src/shared/utils/circuitBreaker.ts`
- 聊天gate/execution接线： `src/sse/handlers/chatHelpers.ts`、 `src/sse/handlers/chat.ts`
- 运行时状态API: `src/app/api/monitoring/health/route.ts`
- 共享包装器： `open-sse/services/accountFallback.ts`
- 持久状态表： `domain_circuit_breakers`

**州**(4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`：允许正常流量。
- `DEGRADED`：预警带—故障已超过降级阈值，但尚未达到断路器阈值；交通仍然畅通，仪表板显示警告。有效的连接测试或没有新故障的安静窗口将其返回给`CLOSED` （`docs/architecture/RESILIENCE_GUIDE.md`有该窗口）。
- `OPEN`：提供者被暂时阻止；呼叫者获得提供者电路开放响应或组合路由跳到另一个目标。
- `HALF_OPEN`: 重置超时已过；允许探测请求。成功关闭断路器，失败再次打开断路器。

**默认值**（`open-sse/config/constants.ts` → `PROVIDER_PROFILES`，通过`DEFAULT_RESILIENCE_SETTINGS.providerBreaker` `src/lib/resilience/settings.ts` → in `src/sse/handlers/chatHelpers.ts`中的`getCircuitBreaker(provider, …)`消耗）。整体提供者断路器在`circuitBreakerThreshold` / `circuitBreakerReset`上运行：

| 轮廓  | 降解于 | 开盘于 (`circuitBreakerThreshold`) | 重置（`circuitBreakerReset`） |
| ----- | -----: | ---------------------------------: | ----------------------------: |
| OAuth |    `5` |                                `8` |                         `60s` |
| API键 |    `7` |                               `12` |                         `30s` |

`local`配置文件 (`2` Failures / `15s`) 也存在于`PROVIDER_PROFILES`中，但它没有连接到断路器： `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) 只接受`oauth`或`apikey`，而`getProviderCategory()` (`open-sse/config/providerRegistry.ts`) 返回这两个之一（未注册的提供者获取`apikey`）。

`PROVIDER_PROFILES`还定义了`providerFailureThreshold` (10/15/2)、 `providerFailureWindowMs` (15/30/5 min) 和`providerCooldownMs` (5/10/1 min) — OAuth/API key/local，其中局部值是惰性的，原因与上述相同：这些为**选择加入全球提供者冷却时间的窗口**（`PROVIDER_COOLDOWN_ENABLED`，默认关闭） — `open-sse/services/providerCooldownTracker.ts`中的提供者级别条目仅在`providerFailureWindowMs`内的`providerFailureThreshold`失败后才算作冷却，然后为`providerCooldownMs`冷却。它们是NOT实时断路器的阈值—不会根据期望的断路器行为来调整它们。每个默认值都可以通过`OMNIROUTE_PROVIDER_BREAKER_*`和`OMNIROUTE_CIRCUIT_BREAKER_*`环境变量覆盖；运行时精确的参考表位于`docs/architecture/RESILIENCE_GUIDE.md`中。

只有提供程序级别的故障状态才应使提供程序断路器跳闸：

```ts
(408, 500, 502, 503, 504);
```

不要因正常的account/key/model错误（如大多数`401`、 `403`或`429`情况）而触发整个提供者断路器。这些通常属于连接冷却或模型锁定。通用 API 密钥提供程序`403`应该是可恢复的，除非它被分类为终端provider/account错误。

断路器使用延迟恢复，而不是后台计时器。当`OPEN`过期时， `getStatus()`、 `canExecute()`和`getRetryAfterMs()`等读取会将状态刷新为`HALF_OPEN`，因此仪表板和组合候选构建器不会永远排除过期的提供程序。

### 连接冷却

**范围**： 一位供应商connection/account/key.

**目的**：暂时跳过一个坏的key/account同时允许同一提供者的其他连接继续服务请求。

**执行**：

- Write/update路径： `src/sse/services/auth.ts::markAccountUnavailable()`
- 帐号selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- 冷却时间计算： `open-sse/services/accountFallback.ts::checkFallbackError()`
- 设置： `src/lib/resilience/settings.ts`

提供者连接的重要字段：

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

在帐户选择过程中，在以下情况下会跳过连接：

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

冷却时间也是惰性的：当`rateLimitedUntil`过去时，连接再次变得合格。成功使用后， `clearAccountError()`会清除`testStatus`、 `rateLimitedUntil`、错误字段和`backoffLevel`。

默认连接冷却行为：

- OAuth基础冷却时间： `5s`。
- API 密钥基础冷却时间： `3s`。
- API 密钥`429`应该更喜欢上游重试提示（`Retry-After`、重置标头或可解析重置文本）（如果可用）。
- 重复的可恢复故障使用指数退避：

```ts
baseCooldownMs * 2 ** failureIndex;
```

反雷群保护可防止同一连接上重复延长冷却时间或双倍递增`backoffLevel`而发生并发故障。

终止状态不是冷却时间。 `banned`、 `expired` （仅在通过`EXPIRED_RETRY_MAX` N 次有界重试后才变为终端）和`credits_exhausted`旨在保持不可用，直到credentials/settings更改或操作员重置它们。不要用瞬态冷却状态覆盖最终状态。

### 型号锁定

**范围**：提供者+连接+模型。

**目的**：当只有一个模型不可用或该连接受到配额限制时，避免禁用整个连接。

示例：

- 每个模型的配额提供者返回`429`。
- 本地提供者针对一种缺失型号返回`404` 。
- 特定于提供者的mode/model权限失败，例如选定的Grok模式。

模型锁定存在于`open-sse/services/accountFallback.ts`中，并允许相同的连接继续为其他模型提供服务。

### 调试指导

- 如果跳过提供程序的所有键，请检查提供程序断路器状态和每个连接的`rateLimitedUntil`/`testStatus`。
- 如果提供者在重置窗口后显示为永久排除，请检查代码是否正在读取原始`state`而不是使用`getStatus()`/`canExecute()`。
- 如果一个提供程序密钥失败，但其他提供程序密钥应该可以工作，则优先选择连接冷却而不是提供程序断路器。
- 如果只有一个模型失败，则优先选择模型锁定而不是连接冷却。
- 如果一个状态应该自我恢复，它应该有一个未来的timestamp/reset超时和一个刷新过期状态的读取路径。永久状态需要手动凭据或配置更改。

---

## TLS 指纹识别与隐匿

特定于提供者的隐匿技术（JA3/JA4、CCH、混淆）另有单独文档记载 — 参见 `docs/security/STEALTH_GUIDE.md`（位于 git 中；未编译进 `/docs`）。

---

## 韧性测试（第 8 阶段 · Block C）

除了针对韧性逻辑的单元测试之外，还有三个测试在真实的压力/故障条件下检验运行时（全部为集成/夜间测试 — 均不阻塞 PR）：

| 测试        | 说明                                                                                                                       | 运行方式                               |
| ----------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | 伪上游节点注入真实的延迟/重置/超时/503；验证断路器是否打开/恢复，以及 `checkFallbackError` 是否将 503 归类为可恢复的回退。 | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | 在 `--expose-gc` 下每次 `createSSEStream` 运行约 500 个流；若堆增长超过上限则失败（OOM 防护 #3069）。                      | `npm run test:heap`                    |
| k6 soak     | 对 `/api/monitoring/health` 施加持续负载；检查 p95/错误率阈值。                                                            | `k6 run tests/load/k6-soak.js`（夜间） |

由 `.github/workflows/nightly-resilience.yml`（cron + dispatch）编排。在默认的 `test:integration` 中，chaos 和 heap 测试会自动跳过（缺少 `RUN_CHAOS_INT`/`--expose-gc` 时）。

---

## 另请参阅

- [架构指南](./ARCHITECTURE.md) — 系统架构与内部实现
- [用户指南](../guides/USER_GUIDE.md) — 提供者、组合与 CLI 集成
- [自动组合引擎](../routing/AUTO-COMBO.md) — 16 因子评分与模式包

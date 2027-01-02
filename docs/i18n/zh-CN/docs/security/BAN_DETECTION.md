# Account-Ban / Banned-Keyword Detection (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute扫描上游错误响应以查找指示提供者的信号**帐户永久失效**（暂停/停用/ToS 禁止），并且在匹配时将该连接移至**终端`banned`状态**因此不再为请求选择它。这就是**设置→弹性→禁止关键字**设置卡配置（“触发永久帐户禁止检测的其他关键字。内置关键字始终适用。”）。

本页面记录了内置列表、检测流程、其范围、如何安全添加自定义关键字以及如何恢复标记的连接。终端状态本身是弹性模型—的一部分，参见[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) （“终端状态”）。

**事实来源：** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`)，加上`open-sse/services/errorClassifier.ts`用于非终端验证类 (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) 以及使用它的 403 分支。

## 内置关键词

These 7 substrings always apply (case-insensitive), regardless of any custom list:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> 该列表随着提供者更改其禁令措辞而不断变化。 The authoritative copy is `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; treat the block above as a snapshot.

### 不是禁令：操作员可操作的验证提示

`verify your account to continue`**曾经是**在上面的列表中。 It is not a ban signal and now lives in `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, which classifies as recoverable `PROJECT_ROUTE_ERROR` rather than terminalizing the connection.

Google Cloud Code / Antigravity return it as `403 VALIDATION_REQUIRED`.这是**健康、完全配额的帐户上的短暂和火灾**—在实时部署（2026-09-25， `proxy_logs`）上进行了测量：一个Antigravity连接在 10 分钟内返回了 33 个 403 并保持`active`，而在所有 17 个窗口上持有 100% 配额的同级连接被永久禁止**单身的**一。唯一的区别是哪个尝试碰巧得到了满足。

这种区别很重要，因为终端匹配是`permanent: true` （1 年冷却时间，永不自动恢复），而操作员会在浏览器中清除验证提示。将短语保留在禁止列表中还使得`classifyProviderError`中的可恢复云代码 403 分支对于此措辞无法访问，因为`accountDeactivated`首先评估—因此为[#868](https://github.com/cheaper-inference/OmniRoute/pull/868)和[#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452)中的Gemini Code Assist 添加的项目路由恢复永远无法运行。

三个相邻，**分离**信号表不是禁止关键字检测的一部分：

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota已耗尽（`insufficient_quota`、 `credit_balance_too_low`、 `payment required`……） →终端`credits_exhausted`。
- `OAUTH_INVALID_TOKEN_SIGNALS` —**非终结符**; a token refresh can recover.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —**非终结符**;运营商必须重新验证上游帐户。 Lives in `open-sse/services/errorClassifier.ts` (the other two live in `accountFallback.ts`).请参阅上面的部分。

Note: common transient phrases like**`rate limit`** / `429`由速率限制/连接冷却路径处理，并且是**不是**禁止信号。

## 检测流程

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- 这场比赛是一场**不区分大小写的子字符串**搜索响应**身体**（`isAccountDeactivated`， `accountFallback.ts`）。
- 一个**内置**关键字仅计入提供者自己的字数。 HTML页面来自提供者前面的代理或CDN，因此它不是一个判决。错误仅在引号 (`Unknown value: '...'`) 之间重复的关键字也不是一个。**风俗**关键词也不例外。
- 永久`banned`终端化会在任何HTTP状态下对禁止信号体进行触发**408、429 和 5xx 除外**（仅引用禁令短语的短暂状态不是禁令），通过`markAccountUnavailable` → `checkFallbackError`。越窄**`deactivated`**标签由内联`chatCore.ts`路径写入**HTTP 401 / 403** （通过`classifyProviderError` → `ACCOUNT_DEACTIVATED`分类）当连接没有备用API密钥且上述设置将其关闭时。当设置关闭或超出其范围时，该路径将写入`banned`并保持`isActive`不变。注意`markAccountUnavailable()`路径写入_不同_终端状态—**`expired`** —对于相同的`ACCOUNT_DEACTIVATED`信号（通过`resolveTerminalConnectionStatus`），因此相同的禁令可以表现为`deactivated`或`expired`具体取决于处理响应的路径。 （较旧的代码注释说“当 401 主体包含这些字符串时” —低估了当前的行为。）
- 在任何终端状态被过滤的地方（`isTerminalConnectionStatus`、组合`QUOTA_BLOCKING_CONNECTION_STATUSES`）， `banned`连接都会被排除在选择之外。

## —扫描哪些提供者的范围

**所有提供者。**检查在通用错误处理管道中运行，确保每个失败的上游请求都流过—**不是**门禁到OAuth/subscription刮刀。最终的最终状态是**联系**，不是每个提供者。

也就是说，内置的 _strings_ 面向具有真正禁令风险的subscription/OAuth提供者（ChatGPT Web Codex、 Claude Web、 Codex、 Muse Spark 、 Antigravity）。仅当 API 密钥提供程序的错误正文确实包含子字符串之一时，才会触发检测器。

`autoDisableBannedScope` （`all` | `subscription`，默认`all`）控制匹配是否也翻转`isActive=false`。 `subscription`表示登录式席位（付费订阅和免费帐户，包括网络 cookie 会话）。它仍然记录预付费API密钥的`testStatus=banned`，但将它们保留在路由池中。耐用的设计是针对每个提供者和每个帐户的覆盖；全局枚举是第一个切口。

当`autoDisableBannedAccounts`关闭（默认）或超出范围时，被拒绝的帐户将保留`isActive=true`。它仍然没有流量，因为`banned`状态本身就将其排除在选择之外，并且定期的凭证运行状况测试会跳过它：通过的凭证测试并不能证明上游解除了拒绝。自行调用上游的后台作业（模型同步、模型运行状况检查、配额 ping 和唤醒、重置积分、每日签入）也会跳过`banned`帐户。令牌刷新、失败的连接测试或新的冷却时间不会替换保留的帐户的`banned`状态。

## 自定义禁止关键字

添加或删除关键字**设置→弹性→禁止关键字**（通过`PATCH /api/settings`保留为全局`customBannedSignals`设置）。他们是**添加到**内置列表—永远不会替代—并通过`setCustomBannedSignals()`在保存时（和启动时）进行热重载。每个关键词不得超过200个字符；没有数组长度限制。

**⚠误报风险—选择特定短语。**检测是整个响应主体上的原始子字符串匹配，并且匹配是**永恒的**（1年冷却时间，手动恢复）。宽泛的关键字可能会禁止完全健康的连接：

- **坏的：** `quota`、 `limit`、 `error`、 `denied` —出现在许多瞬时错误中。
- **好的：**完整的禁令句子，例如`your account has been suspended for`、 `account permanently banned`、 `violation of our terms`。

更喜欢提供者在真正的禁令中返回的最长的明确短语。如有疑问，请先查看连接的`lastError`，然后添加准确的措辞。

## 恢复标记的连接

终端`banned` / `deactivated`状态**从不自动恢复**（它们被排除在主动恢复标记—之外，只有`unavailable`冷却时间可以自行恢复）。操作员必须显式清除它们：

1. **重新测试连接**—仪表板**测试**行动（`POST /api/providers/{id}/test`）；成功的探测会将`testStatus`重置为`active`并清除错误字段。
2. **重新验证/编辑凭据**—对于OAuth提供者，重新登录；对于 API 密钥提供者，保存新密钥。提供者create/import路由设置`isActive = true`。仅凭令牌刷新并不能清除保留的帐户。
3. **重新启用连接**—如果自动禁用设置`isActive = false` （范围`all`或`subscription`用于OAuth/cookie/session连接），请在修复帐户后将其重新打开。如果帐户保持打开状态，请将其关闭然后再次打开。无论哪种方式，下一次定期凭证测试都可能会清除状态，但Kimi编码帐户除外，其拒绝连接测试不会清除。

没有单独的“清除禁止标志”按钮—恢复是重新测试、重新验证或重新启用，与[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)中的一般终端状态规则匹配。

## 探测隔离（模型全量测试）

**源自探测的失败**（在 `runAsProbe` 内执行的模型全量测试 / 健康检查调度）永远不会将连接从池中移除（#9817）：系统会**记录该失败以便查看**（`last_error`、`last_error_type`、`error_code`、`last_error_at`），但会跳过**所有**路由状态变更——冷却、终止状态（`banned` / `deactivated` / `credits_exhausted`）、按模型锁定、提供者熔断器、5 分钟配额缓存、OAuth 令牌刷新以及自动禁用。只有真实请求路径上的失败才会停用连接。记录的错误会使被标记的账户显示在仪表板中，同时继续为流量提供服务。

唯一的决策点是 `shouldIsolateProbeFailures()`
（`src/shared/utils/probeOrigin.ts`）；任何可能因源自探测的失败而变更路由状态的位置都会查询它：

- `markAccountUnavailable`（`auth.ts`）——仅记录（`lastError` 原始文本、
  `lastErrorType`、`errorCode`、`lastErrorAt`；刻意**不**设置
  `backoffLevel`，因为它会触发选择时的自动衰减并清除记录）
- `maybeAutoDisableBannedAccount`——不自动禁用
- `chatCore`——FORBIDDEN、ACCOUNT_DEACTIVATED、QUOTA_EXHAUSTED（仅记录，
  不设置终止状态 `credits_exhausted`）、GEO_BLOCKED（不排除 24 小时）、
  MODEL_NOT_FOUND（不调用 `lockModel`）、Codex 429 账户轮换故障转移
  （不调用 `markCodexScopeRateLimited`，不持久化 `rate_limited_until`，
  不清除会话亲和性）、`persistCodexQuotaState`（不写入配额状态，
  不使缓存失效）、`recordKeyHealthStatus`（密钥健康状态轮换器
  不受影响）
- OAuth 刷新——执行器基类中的主动刷新
  （`base.ts` `execute()`，不会消耗刷新令牌轮换）和
  `chatCore` 中的被动 401/403 路径（不会执行 `expired` 停用）
- `chat.ts`——提供者熔断器和 5 分钟配额缓存
  （`markAccountExhaustedFrom429`）永远不会降级

记录的错误会使被标记的账户显示在仪表板中，同时继续为流量提供服务。请注意：探测记录会存储**原始的**（未经截断的）错误文本，这与真实路径中的 `slice(0,100)` 截断不同。

将全量测试用作维护工具的操作人员可通过以下任一方式恢复历史行为（将探测计作一次真实生成）：

- 使用 `probeCanDisable` 设置（向 `POST /api/settings` 提交
  `{"probeCanDisable": true}`，或直接编辑 `key_value` 数据库），或
- 使用功能标志 **`PROBE_CAN_DISABLE=true`**（环境变量或数据库覆盖；其优先级高于该设置）。

故障安全机制：如果标志或设置查询抛出异常，隔离仍将保持开启。

## 源文件

| 关注点                 | 文件                                                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| 信号表 + 匹配          | `open-sse/services/accountFallback.ts`                                                                         |
| 终止化 / 持久化        | `src/sse/services/auth.ts`（`markAccountUnavailable`、`resolveTerminalConnectionStatus`、`clearAccountError`） |
| 自动禁用范围           | `src/shared/utils/autoDisableBanned.ts`、`src/sse/services/autoDisableBannedAccount.ts`                        |
| 内联分类               | `open-sse/handlers/chatCore.ts`、`open-sse/services/errorClassifier.ts`                                        |
| 终止状态恢复排除       | `src/lib/quota/connectionRecovery.ts`                                                                          |
| 自定义关键字运行时加载 | `src/lib/config/runtimeSettings.ts`（`setCustomBannedSignals`）                                                |
| 设置界面               | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                            |

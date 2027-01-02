# Cost & Spend Tracking (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇸 [es](../../../es/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇫🇷 [fr](../../../fr/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇯🇵 [ja](../../../ja/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇳🇴 [no](../../../no/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/COST_TRACKING.md)

---

OmniRoute 如何估算、记录和报告每个请求的成本——以及为什么仪表板中的数字是一个**节省追踪器**，而不是账单。

另请参阅：[用户指南](./USER_GUIDE.md) · [功能展示](./FEATURES.md)

---

## 它是什么（以及不是什么）

OmniRoute 通过将 token 数量乘以模型的定价费率，为每次补全计算以美元计价的单请求成本。这些数字用于支持**成本**仪表板、`omniroute cost` / `omniroute usage` CLI、CSV/JSON 导出以及每个 API 密钥的预算。

> **仪表板中的“成本”是一个节省追踪器，而不是账单。** OmniRoute 绝不会向你收费——它会将你的请求路由到你已经连接的提供者（你自己的订阅、免费套餐和 API 密钥）。如果完全使用免费模型而累计出“$290 总成本”，这意味着你大约有 **$290 _没有支付给_** 付费 API。该数字是对相同流量按标准标价计算时所需成本的_估算_，这样你就能了解使用量集中在哪里，以及通过路由到更便宜或免费的提供者节省了多少钱。

项目的 [README](../../README.md) 中直接说明了这一定位（“仪表板中的‘成本’是一个节省追踪器，而不是账单”）。

由于该数字属于估算值：

- 它取决于 OmniRoute 为每个模型维护的定价表。没有定价条目的模型产生的成本为 `0`（在浏览器中显示为“旧版 / 免费”行）。
- 免费套餐和订阅流量仍会累计_估算_成本——这是你节省的金额，而不是应付金额。

---

## 如何估算成本

### 定价来源

成本来自[`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts)中的合并定价表，按优先顺序排列（**最高的第一个**）：

1. **用户覆盖**—价格在仪表板中或通过`PATCH /api/pricing` （ `pricing`命名空间）设置。
2. **供应商目录**—提供者在`/v1/models`中为其自己的模型发布的价格，在导入或同步时与模型列表一起存储。仅适用于注册表项设置了`catalogPricing`的提供者，因为目录在单位上不一致。今天就是FreeTheAi。当帐户看到某个型号的不同价格时，将使用每种型号的最高费率。
3. **models.dev 同步**—定价从`https://models.dev/api.json` （ `models_dev_pricing`命名空间）获取。
4. **LiteLLM同步**—价格从LiteLLM的公共`model_prices_and_context_window.json` （ `pricing_synced`命名空间）获取。
5. **硬编码默认值**—费率以[`src/shared/constants/pricing/`](../../src/shared/constants/pricing/)发货。

对于相同的provider/model，来自较高优先级层的值会覆盖较低层中的匹配字段；上层缺少的字段仍然可以来自下层。即使两个独立的同步作业同时运行，顺序也是固定的。 `GET /api/pricing?includeSources=1`返回`pricing`和`sourceMap`，其每个模型标签（`user`、 `catalog`、 `modelsDev`、 `litellm`、 `default`）标识包含该模型的最高优先级层。

**LiteLLM同步**是选择加入，默认情况下禁用。它的环境变量（参见[`.env.example`](../../.env.example) ）是：

| 环境变量                | 默认      | 目的                                               |
| ----------------------- | --------- | -------------------------------------------------- |
| `PRICING_SYNC_ENABLED`  | `false`   | 启用后台LiteLLM定价同步。                          |
| `PRICING_SYNC_INTERVAL` | `86400`   | 同步间隔以秒为单位（每天）。                       |
| `PRICING_SYNC_SOURCES`  | `litellm` | 仅用于此同步的源选择；支持`litellm`和`freetheai`。 |

**models.dev 同步**与LiteLLM同步是分开的，默认情况下也是禁用的。在设置（models.dev 同步）中启用它或使用这些变量：

| 环境变量                   | 默认         | 目的                                                                                            |
| -------------------------- | ------------ | ----------------------------------------------------------------------------------------------- |
| `MODELS_DEV_SYNC_ENABLED`  | _（未设置）_ | 取消设置遵循设置切换； `1/true/on/yes`强制打开， `0/false/off/no`强制关闭（即使“设置”启用它）。 |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`      | 默认 models.dev 同步间隔（以秒为单位）（每日）。                                                |

`PRICING_SYNC_SOURCES`确实**不是**启用 models.dev；它仅控制LiteLLM同步。删除用户覆盖不会清除同步的命名空间；下一个可用的定价层将生效。对于未定价的型号，请在添加手动覆盖之前检查同步设置和`sourceMap`。

### 成本公式

成本是根据[`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`) 中的令牌计数和每百万令牌费率计算每个请求的成本：

- **输入令牌**（减去缓存读取和缓存创建令牌） × `input`速率。
- **缓存读取令牌**× `cached`速率（回落到输入速率）。
- **缓存创建令牌**× `cache_creation`速率（回落到输入速率）。
- **输出代币**× `output`率。
- **推理标记**× `reasoning`速率（回落到输出速率）。

所有费率均解释为每 1,000,000 个代币的USD。 Codex “快速”/“优先”或“flex”服务层应用成本乘数 (`getCodexFastCostMultiplier`) —例如，flex 按 50% 代币折扣计费，表现为**弹性储蓄**在仪表板中。

模型名称首先被规范化（提供者路径前缀，例如`openai/`或`accounts/fireworks/models/`被删除），因此历史行仍然与价格匹配。

### 如何记录支出

- 每个请求的成本是在请求完成时计算的。共享配额消耗通过[`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts)安排在下一个事件循环标记上。
- API 密钥支出由[`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts)批量缓冲和刷新（默认 60 秒刷新间隔，1,000 个条目缓冲区）。可通过以下方式调节：

  | 环境变量                            | 默认    | 目的                       |
  | ----------------------------------- | ------- | -------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000` | 刷新间隔（以毫秒为单位）。 |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`  | 刷新前的最大缓冲条目。     |

成本更喜欢提供者报告的确切费用（`provider_cost_usd`），然后是目录定价的请求快照（`calculated_cost_usd`），然后是当前目录中的令牌重新定价。存储的成本不会通过其代币计数再次收取。当目录价格发生变化时，旧的仅令牌行仍然会发生变化。

### OCR和嵌入

- 成功的`/v1/ocr`请求使用上游`usage_info.pages_processed`，而不是请求的页面范围或返回的页面对象的数量。估计是页数× `ocr_cost_per_page` （绝对USD/page，**不是**USD/million）。
- 带有文档或边界框注释的请求需要单独的`ocr_cost_per_annotated_page`关税。如果没有它，成本仍然未知；普通的OCR关税并没有悄然被取代。
- LiteLLM同步 将其上游`annotation_cost_per_page`字段映射到`ocr_cost_per_annotated_page`，保留绝对USD/page值和仅注释条目，包括显式零。提供的规范字段优先；无效的别名值将被忽略。用户定价覆盖保留其正常优先级。请参阅[LiteLLM的OCR定价要点](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking)。
- OCR用法存储页数、单价、计算的USD成本、 API密钥和选定的连接。页面永远不会表示为令牌。呼叫日志包含计费元数据，而不是文档URLs、 PDF字节或提取的文本。
- 成功的`/v1/embeddings`请求会记录每个物理批次的一个使用行，包括在同一毫秒内完成的单独批次。提供者报告的费用优先于代币估算；组合包装不增加费用。
- 使用历史记录、成本分析、 provider/account窗口、API 密钥支出限制、请求成本分类账和每日使用情况汇总包含这些费用。无日志键保留数字记录而不保留源文本。
- 缺少使用量或资费的是**未知**，不是免费的：省略响应成本标头，现有的无价使用策略适用于有限的API密钥。明确配置的零费率仍然有效的零成本使用。

这是仅向前会计。从未写入使用历史记录的旧OCR/embedding调用无法从此迁移中重建。目录估算是USD估算，而不是发票，并且不包括货币兑换、税收或折扣。

### 语音和图像

- 成功的`/v1/audio/transcriptions`、 `/v1/audio/speech`和图像生成尝试共享数值计算。直接和组合呼叫携带呼叫者的API密钥和所选连接；组合包装绝不会增加第二次借记。
- 提供者报告的USD胜过目录估计，包括明确的零收费。 OpenRouter的JSON `usage.cost`标准化为`cost_usd`。否则，测量的令牌使用令牌价格，转录秒数使用每秒价格，语音输入使用 Unicode 字符计数，固定价格图像使用实际返回的数字，而不是请求的`n`。
- 二进制OpenRouter TTS没有JSON使用主体。音频完成或呼叫者取消后， OmniRoute在上查询其生成ID**相同的**配置了OpenRouter原点。 EU请求永远不会回退到全局原点。这是一个有界的、只读的查找；不会重试合成进行记帐。音频结束后会出现计费记录：查找重试在后台运行最多约 52 秒，包括网络截止时间。
- 在该查找过程中，音频响应具有`X-OmniRoute-Cost-Status: pending`并且没有响应成本标头。其最终费用出现在使用历史记录、分析和对账后的关键账本中。如果元数据不可用，则使用配置的费率快照；否则成本仍然未知。
- 秒、字符和图像计数具有单独的计费单位字段，绝不会伪造令牌计数。会计仅保留数字用法，而不保留语音文本、文字记录或图像字节。现有的未定价图像豁免保持不变：真正缺失的图像资费不会新锁定有限密钥，并且响应会省略成本标头而不是声明呼叫免费。定价商店故障仍保留故障关闭执行的使用证据。

历史上的speech/image费用没有被发明或回填。提供者账单仍然是发票和未报告费用的电话的参考。

---

## 仪表板：成本页面

这**成本**页面位于`/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`)。其主要观点是**成本概览**选项卡 (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`)，它加载`GET /api/usage/analytics`中的所有内容。

它显示的内容：

- **花砖**—预计_今天（1 天）_、_7 天_、_30 天_ 和选定窗口的支出。范围选择器： `7d`、 `30d`、 `90d`、 `all`。
- **标题指标**窗口中的—请求、活动提供者、活动模型、每个请求的平均成本。
- **成本管理器**—和sortable/filterable表分组依据**提供者**,**模型**,**API键**,**帐户**， 或者**服务层**，包含成本、请求、代币、平均cost/request和总份额 %。
- **代币使用**—总/输入/输出令牌和输入：输出比率。
- **路由效率**—回退计数、回退率和请求模型覆盖率。
- **每月预测**—本月迄今为止的支出，加上该月剩余每一天的最近日均支出。
- **期间比较**—窗口前半部分和后半部分之间的变化百分比。
- **图表**—每日成本趋势、提供者份额 (饼图)、顶级提供者、顶级型号、 API密钥成本、帐户成本、每周使用模式和活动热图。
- **出口**—当前窗口下载为**CSV**或者**JSON** （一旦存在非零成本数据，按钮就会出现）。

当没有定价流量时，行呈现为“旧版/免费”标签而不是`$0`，反映了节省跟踪器模型。

### 相关费用子页面

成本区域还托管（全部位于`/dashboard/costs/`下）：

- **定价**(`/dashboard/costs/pricing`) —查看并覆盖每个型号的价格（呈现共享定价选项卡）。
- **预算**(`/dashboard/costs/budget`) —设置每个范围的支出限制（呈现共享预算选项卡）。
- **配额份额**(`/dashboard/costs/quota-share`) —共享配额池和燃烧率视图。

---

## API端点

除非另有说明，所有这些都需要管理身份验证（loopback/JWT，通过`requireManagementAuth`）。

### 使用情况和成本分析

| 方法  | 端点                     | 目的                                                                                                                                                                  |
| ----- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET` | `/api/usage/analytics`   | 完整的cost/usage分析：摘要、每日趋势，作者： provider/model/API key/account/tier.查询： `range`、 `startDate`、 `endDate`、 `apiKeyIds`、 `billingType`、 `presets`。 |
| `GET` | `/api/usage/utilization` | 随着时间的推移，每个提供者的配额利用率。查询： `range` （`1h`/`24h`/`7d`/`30d`）， `provider`。                                                                       |
| `GET` | `/api/usage/history`     | 原始使用历史记录行。                                                                                                                                                  |
| `GET` | `/api/usage/call-logs`   | 每个请求的调用日志（模型、令牌、成本、延迟、状态）。                                                                                                                  |
| `GET` | `/api/usage/quota`       | 提供者配额状态。                                                                                                                                                      |
| `GET` | `/api/usage/proxy-logs`  | 代理请求日志。                                                                                                                                                        |

`billingType`是`all` （默认）、 `api`或`subscription`，并且 Analytics 页面具有相同的选择。 `subscription`涵盖固定费率计划、网络会话、 OAuth登录和ClinePass。 `api`涵盖其他所有内容，包括Cline和 Kilo Code，即使在您登录后也会花费预付费积分。存档日不保持连接，因此它们仅按提供者分类：来自Codex上API密钥的流量在存档当天之前计为`api`，之后计为`subscription`。

### 预算

| 方法   | 端点                     | 目的                                                     |
| ------ | ------------------------ | -------------------------------------------------------- |
| `GET`  | `/api/usage/budget`      | 成本摘要+预算检查一个API密钥（需要`apiKeyId`查询参数）。 |
| `POST` | `/api/usage/budget`      | 设置daily/weekly/monthly USD限制API密钥的+警告阈值。     |
| `GET`  | `/api/usage/budget/bulk` | 跨API键的批量预算摘要。                                  |

> 预算API范围为**API键**（`apiKeyId`）。 `GET /api/usage/budget`返回的限制包括`dailyLimitUsd`、 `weeklyLimitUsd`、 `monthlyLimitUsd`、 a `warningThreshold`和运行总计（`totalCostToday`、 `totalCostMonth`……）。

### 定价

| 方法     | 端点                    | 目的                                                                                                              |
| -------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/pricing`          | 合并五层定价（用户、提供者目录、models.dev、 LiteLLM、默认值）。 `?includeSources=1`返回`pricing` + `sourceMap`。 |
| `PATCH`  | `/api/pricing`          | 覆盖`{ provider: { model: { input, output, cached, … } } }`的定价。                                               |
| `DELETE` | `/api/pricing`          | 删除用户价格覆盖（可选范围由`?provider=&model=`确定）；同步利率或内置默认值仍然作为后备。                         |
| `GET`    | `/api/pricing/defaults` | 显示默认per-1M回退率。                                                                                            |
| `GET`    | `/api/pricing/models`   | 定价按型号确定。                                                                                                  |
| `POST`   | `/api/pricing/sync`     | 从外部源触发手动同步 (LiteLLM)。                                                                                  |
| `GET`    | `/api/pricing/sync`     | 当前同步状态。                                                                                                    |
| `DELETE` | `/api/pricing/sync`     | 仅清除 LiteLLM 同步定价 (`pricing_synced`)； models.dev 数据是独立的。                                            |

### 其他与成本相关的终点

| 方法  | 端点                          | 目的                                           |
| ----- | ----------------------------- | ---------------------------------------------- |
| `GET` | `/api/free-tier/summary`      | 本月使用的免费模型代币总数以及剩余的免费配额。 |
| `GET` | `/api/quota/pools/[id]/usage` | 共享配额池的使用。                             |

---

## CLI

OmniRoute的CLI公开成本、使用情况和定价命令（在[`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs)中注册）。

### `omniroute cost`

从`/api/usage/analytics`汇总的成本报告。

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since`和`--until`采用日期或UTC时间戳，例如`2026-06-13T12:00:00Z`。 `--until`中的单独日期包括这一整天，在UTC中： `--until 2026-06-13`持续到 6 月 13 日结束。 `/api/usage/analytics`和`/api/usage/requests-by-provider-date`的`endDate`参数的工作方式相同。

列：组、请求、令牌in/out、成本 (USD) 和总计百分比。最后打印总计行（用`--quiet`或`--output json`抑制）。

`--group-by combo`读取呼叫日志，因此它仅涵盖经过组合且仍在呼叫日志保留范围内的请求。

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

在登录Antigravity CLI的计算机上运行`omniroute usage agy`。它转发来自`agy usage`的[本机配额报告](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22)。 `--json`和`--output json`都返回本机JSON响应。该报告属于登录到该本地CLI帐户。对于购买的信用余额，请打开本机[`/credits`面板](https://antigravity.google/docs/cli/commands/credits/)。信用使用是可选择的。在Antigravity CLI设置中启用[`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration)，以便符合条件的个人帐户可以在计划配额用完后使用积分。

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list`通过 id 或别名匹配`--provider`，通过模型 id 的一部分匹配`--model`。 `pricing diff`仅在上游价格旁边打印您更改的价格。
>
> `pricing defaults show`读取`GET /api/pricing/defaults`。要编辑单个型号的价格，请使用**定价**仪表板页面或`PATCH /api/pricing`。

---

## 故障排除

- **所有成本均显示为 $0 /“旧版 / 免费”。** 当前使用的模型没有定价条目。
  请启用外部同步（`PRICING_SYNC_ENABLED=true`）并运行 `omniroute pricing sync`，或
  通过定价页面 / `PATCH /api/pricing` 手动设置价格。
- **某个历史模型的定价有误。** 请修正价格（覆盖或重新同步）——每次读取分析数据时，都会根据
  token 数重新计算成本，因此估算值会追溯更新。
- **支出数据滞后于实时数据。** 每个密钥的支出采用批量处理；如果需要更新的数据，请降低
  `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS`。

---

有关此功能在整个仪表板中的位置，请参阅[用户指南](./USER_GUIDE.md)和
[功能图库](./FEATURES.md)。

## 更便宜的推理PAYG平衡

提供者限制可以显示 Cheaper Inference 账户的可用和预留USD金额。

1. 打开[Cheaper Inference API Keys](https://api.cheaperinference.com/dashboard/keys)并编辑OmniRoute使用的现有密钥。
2. 使能够**读取账户数据**（`account:read`）并保存。保持**运行推理**如果此键也满足模型请求，则启用。
3. 在OmniRoute中，打开**提供者配额→提供者限制**并刷新**更便宜的推理**。如果提供者发布了替换密钥值，请在刷新之前更新已保存的提供者连接。

该卡使用可消费的`available_usd`**可用的**并显示任何飞行中的等待时间**预订的**。

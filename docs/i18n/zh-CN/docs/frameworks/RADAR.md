# Radar Free-Model Catalog (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **事实来源：** `src/lib/radar/`、`src/lib/db/radar.ts`、`src/app/api/radar/`
> **托管服务证据范围：** 此处描述的服务器端规则已于
> 2026-09-01 针对处于确切修订版本
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` 的特意设为私有的 Radar 服务器完成验证。该实现未分发在此
> OSS 代码库中；托管服务是否可用仍属于独立的运维状态。

Radar 是一个**可选附加组件**，用于在发布基线（`open-sse/config/freeModelCatalog.data.ts` 中的
`FREE_MODEL_BUDGETS`）之上叠加一个经过签名且最新整理的免费模型目录。之所以存在 Radar，是因为免费层级的生态变化速度快于发布节奏——提供者会在两次发布之间新增、缩减或停止免费配额，而基线目录只能在新版本发布时刷新。

无需为 GitHub 点赞即可使用发布目录。Radar 会在读取时刷新限制和状态，并可在两次发布之间添加新发现的模型。运维人员可以在本地隐藏和恢复模型。请参阅[读取时叠加合并规则](#read-time-overlay-merge-rules)。

---

## 交付状态

| 区域       | 客户端行为                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| 已签名目录 | `RADAR_ENABLED` 暴露 Radar。选择加入后，会启动服务器端下载，并进行 Ed25519 验证、本地缓存以及读取时模型覆盖。 |
| 推荐链接   | 单独签名的源会按自身的刷新计划提供固定链接和活动。                                                            |
| 促销       | 签名源会提供促销页面。卡片会显示金额、条件、日期和验证状态。                                                  |
| Intel      | 单独签名的源会提供排名、目录新鲜度和目录变动。缓存可用时，Radar 页面会链接到 Intel。                          |
| CLI        | `omniroute radar status` 和 `omniroute radar sync` 命令使用本地 API。                                         |

---

## 公告阅读器

通用公告阅读器独立于 Radar 功能标志。仪表板主页和变更日志查看器通过普通
`GET` 请求从 `NEWS_JSON_URL`（`src/shared/utils/releaseNotes.ts`）获取仓库的公开
`news.json`。它们不会发送任何 Radar 设置、提示、提供者配置、使用记录或本地关闭状态。

`news.json` 使用由 `parseNewsPayload()` 实现的封闭式 v2 架构：

- `schemaVersion: 2` 和有数量上限的 `items[]` 集合；
- 稳定且唯一的公告 `id` 值；
- 明确的 `active` 和 ISO `publishedAt` 字段；
- 必需的英文文案和可选的本地化文案；
- 可选的无凭据 HTTPS 链接和允许列表中的图标；
- 按最新活动公告优先进行选择、语言环境回退到英文，以及按 ID 保存本地关闭状态。

解析器会暂时接受原先的单数 `{ active, title, message, ... }` 形式，以便旧分支能够迁移，
避免变更日志视图损坏。无效的信息源不会产生任何作用。Radar 发布条目初始为
`active: false`；将其改为 `true` 是一个独立的合并后、部署后发布操作，不会更改
`RADAR_ENABLED` 或独立的信息源同步选择加入设置。

### 严重性和过期时间（v3，选择加入）

启用 `ANNOUNCEMENT_SEVERITY_ENABLED` 功能标志（默认关闭）后，阅读器还会理解同一频道的
v3 表示形式，该表示发布在 `public/announcements/v3.json`
（`src/shared/utils/releaseNotes.ts` 中的 `NEWS_V3_JSON_URL`）。关闭该标志时，仪表板只读取
`news.json`，完全遵循上述行为，且永远不会请求 v3 文件。

`parseSeverityNewsPayload()` 会验证封闭式 v3 架构：

- `schemaVersion: 3`，包含与 v2 相同的条目字段，另外还需要 `severity`，其值为 `info`、`warning`
  或 `critical`，以及可选的 `expiresAt`（ISO 日期时间，且晚于 `publishedAt`）；
- `critical` 条目必须携带 `expiresAt`；不会显示阻塞式模态框，严重条目是一个突出显示且可关闭的横幅；
- 与 v2 相同的限制：ID 唯一、无凭据 HTTPS 链接、允许列表中的图标，以及必需的英文文案。

读取规则（`fetchNewsPayload()`、`listVisibleNews()`、`selectVisibleNews()`）：

- v3 请求是不携带凭据且有字节数限制（64 KiB）和时间限制（5 秒）的 `GET` 请求；
- 有效的 v3 信息源具有权威性，包括空信息源，因此在 v3 中发布的撤回不会让 v2 条目重新出现；不可用、过大或无效的 v3 文件会回退到 `news.json`；
- v2 和原先的单数形式保持其行为，并按 `info` 读取；
- 条目在 `publishedAt <= now < expiresAt` 期间可见；仪表板会在下一个发布时间或过期时间重新评估（`nextNewsTransitionMs()`），因此限时公告会在打开的页面中自动消失，无需重新加载或发起新请求；
- 主页显示一条公告，先按严重性、再按日期排序，并跳过已关闭的 ID（关闭状态仍按 ID 保存）；变更日志的新闻选项卡保持时间顺序，并标明每个条目的严重性。

v3 文件必须与 `news.json` 保持相同的 ID 和激活状态（Radar 条目仍为 `active: false`）；该要求由
`tests/unit/news-feed-contract.test.ts` 固定验证。

---

<a id="flag-radar_enabled-default-off"></a>

## 标志：`RADAR_ENABLED`（默认启用页面；同步需选择加入）

`RADAR_ENABLED` 功能标志默认显示 Radar 页面
（`src/shared/constants/featureFlags/RADAR_ENABLED.ts`，类别为 `policies`，
`defaultValue: "true"`）。Feed 下载需要单独同意。

**当该标志被明确关闭时：**

- Radar API 的读取和写入会在身份验证前返回 `404`，包括本地模型状态端点。
- Radar 目录、组合、优惠和 Intel 页面会渲染 `notFound()`。
  引导式设置在尝试加载提供程序时会显示标志已禁用的消息。
- `getRadarCatalog()`（`src/lib/radar/index.ts`）返回未经修改的基线 —
  条目数量相同、值相同，并且每个条目都标记为 `origin: "baseline"` — 且不会读取 feed 缓存。
- 每个同步模块都会在联系 feed 服务前返回 `{ status: "disabled" }`。

---

## 数据同步是单独的选择加入项——隐私承诺

同步选择加入项存储在 `radar_settings.opt_in`（`src/lib/db/radar.ts`、
迁移文件 `136_radar_cache_settings.sql`）中。`syncRadar()` 在联系订阅源服务前会检查该标志和同意状态：

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

在选择加入之前，调度程序保持空闲，目录提供发布基线，订阅源读取器不会提供缓存数据和元数据。

当标志和选择加入状态均已启用时，服务器端同步会通过 HTTPS 下载已发布的 Radar 订阅源。目录请求使用 `x-omniroute-radar-schema: 2`。自托管用户可以为省略该架构标头的客户端发布单独签名的 v1 工件。

订阅源服务可以看到源 IP。如果你授权了 [Star 解锁](#star-unlock)，OmniRoute 仅会将 GitHub 令牌发送给 Radar 以验证 Star。每次同步目录、促销、优惠或 Intel 时，它都会发送存储的通行凭证，其中包含你的 GitHub 用户 ID 和登录名。健康检查和推荐请求不携带通行凭证。

Radar 同步绝不会发送提示词、响应、对话、提供者凭据、模型流量、运行时间、延迟或本地提供者配置。OmniRoute 会在缓存其有效负载之前验证每个订阅源响应。请参阅[安全模型](#security-model)。

调度程序大约每天检查一次目录、旧版优惠和 Intel。对于这些订阅源，匹配的版本可以更新 `fetchedAt`，而无需替换缓存的有效负载。推荐和促销的时效窗口为六小时。推荐也可以在读取时刷新。关闭同步会清除已签名的订阅源缓存、Star 通行凭证和 GitHub 令牌。本地模型覆盖设置会保留。

---

## 选择加入前显示的访问和安全规则

未激活的控制面板会在选择加入按钮前显示同步访问和隐私规则。有关信息流服务器的访问规则，请参阅 [星标解锁](#star-unlock)。带有结束日期的促销活动会在信息流中记录的时间到期。

---

## 端到端激活和引导式设置

1. 打开 `/dashboard/radar`，然后选择 **保持目录更新**；或者在 `/dashboard/free-tiers` 上接受
   实时更新。这两个操作都会通过
   `POST /api/radar/settings` 和 `{ optIn: true }` 保存同意状态。
2. 等待页面同步目录，或选择 **立即同步**，然后确认显示的版本和获取时间。经过身份验证的
   `GET /api/radar/status` 会显示每个信息源的选择加入状态和缓存状态。`POST /api/radar/sync-all` 可刷新所有信息源。
3. 打开 `/dashboard/radar/setup?provider=<provider>`，并按照提供者的设置指南操作。通过 Providers 仪表板保存连接，返回 Radar，然后选择 **测试连接**。
4. 兼容的提供者连接处于活动状态后，打开 `/dashboard/radar/combos`。
   查看建议的系列并创建组合。
5. 重新加载 Radar 和设置页面，确认选择加入状态、缓存的目录以及提供者连接均已保留。

## 私有管理后台链接

`RADAR_ADMIN_URL` 可选地在 Costs 侧边栏部分的面向用户的 Radar 项目后立即添加 **Radar 管理后台 ↗**。它特意没有默认值：当该变量未设置或无效时，静态侧边栏、命令面板和侧边栏自定义界面中都不会包含管理后台项目，也不会包含私有 URL。

该值在服务器端解析，并通过管理身份验证的 `GET /api/settings` 响应，仅发送给已通过身份验证的控制面板会话，或在本地无登录引导期间发送给受信任的回环地址所有者。CLI、内部服务以及使用 manage 作用域 API 密钥进行身份验证的请求不会接收到该值。浏览器会在生成外部链接前再次验证该响应，并以 `noopener noreferrer` 方式打开链接。

请使用不包含凭据的 HTTPS 隧道/tailnet URL。仅当其用于回环 SSH 转发（例如 `http://127.0.0.1:9351`）时，才接受普通 HTTP；其他协议、嵌入式凭据、格式错误的 URL 以及远程 HTTP 目标都会安全失败，并使导航保持不可用。

---

## 安全模型

### Ed25519 精确字节签名

Feed 有效负载使用 Ed25519 进行签名。 `verifyFeedBytes()` (`src/lib/radar/verify.ts`) 验证签名**确切的响应字节**通过线路—接收到的有效负载在验证之前永远不会重新序列化，因此逐字节重新编码不能默默地使或绕过签名检查。验证失败 (`invalid_signature`) 会在解析或缓存有效负载之前中止同步。

### 固定公钥+轮换

验证公钥固定在`src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`) 中。今天签名的密钥首先出现，并且离线保留密钥已固定在其后，因此轮换不会等待客户端释放。提要会验证任何固定密钥何时接受其签名。在轮换时，新的签名密钥移到前面，旧的签名密钥保留下来，直到每个缓存的提要都重新签名。 `RADAR_FEED_PUBKEY`替换整个数组，因此分叉不会继承保留密钥。

### Fork 友好的环境覆盖

两个环境变量让 fork 和自托管服务将客户端指向自己的 feed，而不是默认的OmniRoute服务—请参阅下面的[如何自托管 feed](#how-to-self-host-a-feed) ：

| 瓦尔                | 目的                                                               |
| ------------------- | ------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | 覆盖 feed 基础URL （默认`https://radar.omniroute.online`）。       |
| `RADAR_FEED_PUBKEY` | 覆盖固定的公钥（base64-DER SPKI或PEM），用此单个密钥替换内置数组。 |

### 版底

`syncRadar()`将下载目录的签名`version`与缓存版本进行比较。 `compareVersions()`一次读取`YYYY.MM.DD.n`一个数字分量。更高版本取代了缓存。旧版本或同等版本返回`{ status: "stale" }`并保留缓存的有效负载。这可以防止受损或配置错误的提要端点将客户端回滚到较旧的有效负载。具有相同层级的同等版本仍会更新`fetchedAt`。

两种兼容情况替换底层或底层的缓存：

- 充当`community`目录会替换缓存的`live`目录，即使其版本较旧。
- 架构 v2 目录将替换具有相同版本和服务层的缓存架构 v1 目录。

### 两个日期，以及为什么保留这两个日期

缓存的提要带有两个不同的日期，混淆它们是保留两者的全部目的：

| 场地          | 来自           | 答案                     |
| ------------- | -------------- | ------------------------ |
| `generatedAt` | 签名的提要正文 | 几岁了**数据**是         |
| `fetchedAt`   | 此安装的时钟   | 此安装上次确认缓存的时间 |

几分钟前获取的提要可以携带几周前的数据，因此`fetchedAt`无法单独告诉操作员覆盖层是否比其所在的基线更新。两者都保存在`radar_feed_cache`中，由`getRadarCatalog().meta`返回，并由`GET /api/radar/status`单独报告。在`generated_at`列存在之前缓存的行（迁移 163）会读回，因为`null` —未知保持未知，而不是借用获取时间。 `radar_referrals_cache`自迁移 142 以来一直保留自己的`generated_at` 。

上面的版本比较的是`version`，而不是任何一个日期。

仪表板显示`Last fetched`。 Offers 和 Intel 缓存仅存储`fetchedAt`，因此它们在`GET /api/radar/status`中的条目省略了`generatedAt`。

### 模式验证

下载的字节根据`RadarFeedSchema` （`src/lib/radar/feedSchema.ts`， Zod模式）进行解析和验证**后**签名验证。模式不匹配返回`{ status: "invalid_schema" }`并且缓存保持不变。每次读取 (`getRadarCatalog()`) —时，缓存的有效负载都会再次进行防御性重新验证，损坏或手动编辑的缓存行会回退到基线而不是被提供服务。

### 响应大小上限 (10 MB)

`syncRadar()`强制执行**10 MB硬顶**在 feed 响应主体—上，签名的 feed 是一个 KB 级的JSON文档，因此超过此范围的任何内容都指向配置错误或恶意的`RADAR_FEED_URL` （或上游服务垃圾），而不是合法的目录。执法分为两层：

1. 当标头已经声明超过上限的值时， `Content-Length`预检检查会完全跳过读取正文。
2. 即使`Content-Length`不存在或低估了—实际大小，读取正文时的运行总计检查也会强制执行上限，而头本身永远不会受到信任。连接累积的块可以保留之后 Ed25519 签名检查所需的确切字节。

超过上限将返回`{ status: "too_large" }`并保持缓存不变，遵循与其他所有同步失败（`invalid_signature`、 `invalid_schema`、 `stale`）相同的非破坏性模式。

---

## 托管和饲料合同

官方 Radar 主机是一个静态站点。它发布签名的JSON文件，并且不会根据每个请求决定其内容。 OmniRoute在解析或缓存提要之前，会根据确切的响应字节验证 Ed25519 签名。请参阅[安全模型](#security-model)。

Feed 主机会回答这些请求。只需要目录。

| 要求                        | OmniRoute读什么                        |
| --------------------------- | -------------------------------------- |
| `GET /v1/catalog/latest`    | 签署的自由模型目录。                   |
| `GET /v1/referrals/latest`  | 签名的推荐链接源。                     |
| `GET /v1/promotions/latest` | 已签署的促销信息。                     |
| `GET /v1/offers/latest`     | 已签名的遗产提供提要。                 |
| `GET /v1/intel/latest`      | 已签名的英特尔源。                     |
| `GET /health`               | `starGate`中的星门状态。此回复未签名。 |

该合约使用三个标头。

| 标头                         | 方向     | 合同                                                                 |
| ---------------------------- | -------- | -------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | 回复     | 每个签名的 feed 上的确切正文字节的 Base64 Ed25519 签名。             |
| `x-omniroute-feed-tier`      | 回复     | 兼容性标签。请参阅[层级](#tiers-community-and-live)。                |
| `x-omniroute-radar-schema`   | 索取目录 | OmniRoute发送`2`。无论有或没有，官方主机都会提供相同的架构 v2 文件。 |

### 版本和发布节奏

官方出版商根据UTC的出版分钟得出目录`version` 。格式为`YYYY.MM.DD.n`，其中`n`是 100 加上自午夜UTC以来经过的分钟数。稍后的一分钟会给出更高的版本，因此即使目录数据没有更改，每个出版物也会通过[版本下限](#version-floor)。官方主办方每天至少发布一次。

选择加入后， OmniRoute每小时检查其缓存的寿命。 24 小时后，它会再次下载目录、旧优惠和英特尔。推荐和促销有六个小时的窗口。

### 添加剂目录字段

`totals.rowSum`、 `totals.socialGatedTokensPerMonth`和`priceReference`是目录中的可选添加项。如果其中之一未通过验证，客户端会将其视为不存在并仍接受提要。 `priceReference`是一个具有两个正数`yearlyUsd`和`lifetimeUsd`以及`YYYY-MM-DD`格式的`checkedAt`日期的对象。

### 有门的行

官方发布者给出了一个目录行，其中列出了`rate_only`的`gates`和`budget.kind` ，其中没有每月分配。当门控配额已知时，该行在`gatedTokensPerMonth`中单独携带它，并带有可选的`gatedPoolId`。 OmniRoute仅当该行具有`new-accounts-only`以外的门时才使用该数量。

---

## 等级： `community`和`live`

静态主机为每个提要发布一个签名文件。每个可以获取提要的客户端都会收到相同的内容。该层是兼容性标签。主机发送包含目录和推荐的`community` ，以及包含促销、旧优惠和 Intel 的`live` 。目录架构仍然接受这两个值。

当星型强制执行处于活动状态时，对星型门控源的请求需要有效的通行证。如果服务因缺少有效通行证而拒绝请求，sync 可以返回`star_required`并保留现有缓存。

### OmniRoute如何读取服务层

服务层来自`x-omniroute-feed-tier`响应标头。在官方主机上，签名的目录主体为`live` ，标头为`community`。 OmniRoute信任标头。

对于目录和引用， `parseServedTierHeader()`接受`community`或`live`。如果标头丢失或无效，目录读取器将使用签名正文的`tier`字段，引用读取器将使用`community`。 OmniRoute缓存解析的值并将其显示在仪表板中。

促销要求标头中包含`live` ，并为任何其他值返回`wrong_tier` 。传统报价和英特尔不读取标头。一旦他们接受签名的 feed，他们就会存储`live` 。

---

## 星标解锁

Feed 的 `GET /health` 会报告包含 `mode`（`off` 或 `enforce`）和
`enforceAfter`（时间戳或 `null`）的 `starGate`。当前 gate 为 `off`。只有当 feed 服务器将
`mode` 设置为 `enforce`，并且任意 `enforceAfter` 时间戳已到达时，访问权限才会发生变化。
将 `enforceAfter` 设置为 `null` 时，会立即开始执行。

执行开始后，实时目录更新、促销、优惠和 Intel
都需要在 [OmniRoute GitHub 仓库](https://github.com/cheaper-inference/OmniRoute) 上点亮星标。
公共页面、目录总数和方法论、推荐，以及 feed 健康状态无需星标即可访问。发布目录仍然可用。
路由、`/v1/models` 和 `auto` 使用发布目录。

### 授权和验证

1. 当解锁卡出现时，在 Radar 或 Free Tiers 仪表板中选择 **Unlock with GitHub**。也可以在终端中运行 `omniroute radar star`。
2. 在 [github.com/login/device](https://github.com/login/device) 中输入显示的代码，并授权设备。GitHub 设备流程不请求任何 OAuth 作用域。
3. OmniRoute 将令牌发送到 Radar feed 服务器。Radar 检查你的星标并返回签名通行证。当检查成功且同步已启用时，仪表板会重试同步。如果 Radar 找不到星标，请为仓库点亮星标，然后选择 **Check again**，或使用 `--recheck` 重用已存储的令牌。

OmniRoute 调用 `POST https://github.com/login/device/code` 请求代码，并调用
`POST https://github.com/login/oauth/access_token` 轮询令牌。Radar
在其 feed 服务器上处理仓库星标检查。在同步期间，OmniRoute
会在通行证即将过期或 feed 报告其已过期后尝试续期。

### 存储和移除

OmniRoute 将通行证、GitHub 令牌、登录名和通行证过期时间存储在本地
SQLite `radar_settings` 表中。当配置了
`STORAGE_ENCRYPTION_KEY` 时，会对静态存储的通行证和令牌进行加密。
没有该密钥时，会以明文存储。Feed 服务器不会持久化令牌或通行证。

要移除授权，请运行 `omniroute radar star --forget`，或向仪表板发送经过身份验证的
`DELETE /api/radar/star`。这两种方式都会清除已存储的
通行证和令牌，以及登录名和通行证过期时间。关闭 Radar 同步也会清除这些内容。

### CLI 选项

| 选项        | 行为                                       |
| ----------- | ------------------------------------------ |
| `--status`  | 显示当前解锁状态。                         |
| `--forget`  | 清除本地授权。                             |
| `--recheck` | 使用已存储的令牌再次验证星标。             |
| `--json`    | 将结果写入 JSON。将设备提示发送到 stderr。 |

每次调用只能使用 `--status`、`--forget` 或 `--recheck` 中的一个。
`--json` 可与其中任意一个组合使用。

### 本地仪表板路由

这些路由需要身份验证，并且需要启用 `RADAR_ENABLED` 标志。

| 方法     | 路由                      | 行为                         |
| -------- | ------------------------- | ---------------------------- |
| `POST`   | `/api/radar/star/start`   | 开始设备授权并返回用户代码。 |
| `POST`   | `/api/radar/star/poll`    | 轮询授权并验证星标。         |
| `POST`   | `/api/radar/star/recheck` | 使用已保存的令牌验证星标。   |
| `DELETE` | `/api/radar/star`         | 清除已保存的授权。           |

---

## 读取时覆盖合并规则

`applyFeed()`（`src/lib/radar/applyFeed.ts`）会在**读取时**，于
`getRadarCatalog()` 内将缓存的 feed 合并到静态基线**之上**。基线数组
（`FREE_MODEL_BUDGETS`）永远不会被修改——每次调用都会重新计算一个 `MergedEntry[]`。

四条规则按优先级顺序排列：

1. **Feed 永远不会覆盖本地覆盖项。** 按字段处理：如果操作员自定义了某个条目的字段（`localOverrides` map，以 `provider:modelId` 为键），则会跳过 feed 对该特定字段提供的值——以操作员的值为准。
2. **`enabled: false` 会禁用条目，并保留来源信息。** 将条目关闭的 feed 条目会在合并结果中设置 `enabled: false` 和 `disabledBy: "radar"`，这样 UI 就能解释某个条目为何从可用变为禁用。
3. **Feed 中不存在的用户添加条目仍会保留。** 仅存在于基线中（或由本地添加）且没有对应 feed 条目的条目会原样通过。
4. **已 tombstone 的条目永远不会被重新恢复。** 如果操作员明确删除了某个条目（`tombstones` set），则后续版本中的 feed 即使重新添加该 `provider:modelId`，也不会将其恢复。

可编辑字段和 tombstone 持久化在
`radar_local_model_state` 中（迁移 `153_radar_local_model_state.sql`）。公共 DB
适配器（`src/lib/db/radar.ts`）会将这些行转换为 `localOverrides` map 和
`tombstones` set，供 `applyFeed()` 使用；生产环境中的 `getRadarCatalog()` 会在 flag、缓存和 schema
门禁通过后加载该状态。只有 `displayName` 和 `enabled` 可由操作员编辑。Provider/model
身份、feed 来源信息、配额、能力、ToS 以及设置数据无法通过此接口写入。

仪表板提供四个本地操作：

- **Edit** 会更改本地显示名称和启用状态。
- **Reset local changes** 会清除两个可编辑字段，但不会更改 tombstone。
- **Hide** 会创建 tombstone，因此后续 feed 更新无法重新创建该行。
- **Restore** 会移除 tombstone；任何单独保存的覆盖项仍然有效。

Feed 的 `enabled: false` 仍是安全例外：它优先于过时的本地
`enabled: true`，会使合并后的条目保持禁用，并记录 `disabledBy: "radar"`。

Catalog 发布使用 `schemaVersion: 2`。`contextWindow` 以及 `tools`、`vision` 和
`thinking` 中的每一项都独立使用 `number | null` / `boolean | null`：`null` 表示未知，而
`false` 表示经 D16 确认的官方 provider 来源明确说明该能力不存在。
内部 OmniRoute registry/model-spec flag 永远不会直接提升为 feed 事实。客户端
仍接受 v1 快照；由于旧版 builder 使用 `false` 作为不存在的占位值，因此 v1 的 `false` 会被
规范化为未知，而 v1 的 `true` 仍保留为事实。未知 schema 版本会安全失败，最后一个有效缓存仍然可用。
每个 context/capability 非 null 的 v2 model 都必须携带不需要凭据的 HTTPS
`metadataEvidenceUrls[]`；否则 schema 验证失败，缓存不会被替换。Catalog 表格会将这三种状态分别
显示为 `✓`、`✕` 和 `?`。

### 引导式组合和 MCP 访问

已确认的 `familyId` 值会在读取时覆盖后保留，并驱动纯函数
`buildRadarComboSuggestions()` 模块（`src/lib/radar/comboSuggestions.ts`）。只有至少两个不同的 provider
拥有活动连接并提供完全匹配的精选 model ID 时，才会建议某个 family。禁用的 model、非活动 provider、
缺失的 model ID、只有单个成员的 family，以及含义不明确的别名/前缀匹配都会安全失败。建议使用现有的
`priority` 策略，优先排列每月重复预算最高的项；UI 仅通过 `POST /api/combos` 创建组合。

引导式 UI 位于 `/dashboard/radar/combos`。它仅读取本地的
`GET /api/radar/catalog` 和 `GET /api/combos/builder/options` endpoint。它不会触发 Radar 同步、
读取 provider 凭据，也不会直接写入 combo 数据库。

MCP 客户端可以通过 `omniroute_radar_catalog`（`read:radar`）读取相同的本地投影。可选的
`provider`、`familyId` 和 `enabledOnly` 过滤器会在一次本地
`GET /api/radar/catalog` 读取之后执行。其封闭式输出包括 catalog 元数据以及 provider/model、
显示名称、`familyId`、配额、能力、启用状态、来源和 `disabledBy`；设置 URL、步骤、连接、
电子邮件地址、密钥和推荐数据永远不会返回。此工具为只读工具，永远不会调用 `/api/radar/sync`。
当缓存的 feed 早于已安装的 catalog 时，`meta.olderThanRelease` 为 `true`，并且
该工具会返回已应用本地覆盖项和 tombstone 的已安装 catalog 中的 model。

### 来源标记

每个合并后的条目都带有一个 `origin` 字段，UI 会将其显示为徽章：

- `"baseline"` — 未经修改，来自静态 release catalog。
- `"radar"` — 一个或多个字段已由 feed 刷新。
- `"local"` — 操作员至少对该条目设置了一个本地覆盖项（根据规则 1，本地
  覆盖项始终优先于 feed，无论 feed 提供什么值）。

---

## 本地界面——绝非订阅源代理

下面的本地 Radar 路由族为 `src/app/api/radar/` 下的 UI 提供支持：

| 路由                                  | 方法   | 用途                                                                                                |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | 从本地缓存返回合并后的目录（`getRadarCatalog()`）。                                                 |
| `/api/radar/sync`                     | POST   | 在服务器端触发 `syncRadar()`；返回执行后的状态。                                                    |
| `/api/radar/settings`                 | GET    | 返回 `{ optIn }`。                                                                                  |
| `/api/radar/settings`                 | POST   | 根据 `{ optIn: boolean }` 设置加入选项。                                                            |
| `/api/radar/referrals`                | GET    | 从本地缓存返回 `{ fixed, campaigns, tier }`——请参阅下方的[推荐链接](#referral-links-free-credits)。 |
| `/api/radar/promotions`               | GET    | 从本地促销缓存返回 `{ promotions, meta }`。                                                         |
| `/api/radar/promotions/sync`          | POST   | 在用户选择加入时，在服务器端运行 `syncRadarPromotions()`。                                          |
| `/api/radar/promotions/{id}/feedback` | POST   | 在用户选择加入 Radar 同步后，提交匿名的 `works` 或 `ended` 投票。                                   |
| `/api/radar/offers`                   | GET    | 返回旧版优惠缓存中的有效条目。                                                                      |
| `/api/radar/offers/sync`              | POST   | 在用户选择加入时，在服务器端运行 `syncRadarOffers()`。                                              |
| `/api/radar/intel`                    | GET    | 返回经过验证的本地 Intel 及其缓存元数据。                                                           |
| `/api/radar/intel/sync`               | POST   | 在用户选择加入时，在服务器端触发 `syncRadarIntel()`。                                               |
| `/api/radar/status`                   | GET    | 返回目录、推荐、优惠和 Intel 的只读本地设置/缓存状态，不包含机密信息。                              |
| `/api/radar/sync-all`                 | POST   | 在服务器端运行目录、推荐、旧版优惠、促销和 Intel 的同步。为每个订阅源返回状态。                     |
| `/api/radar/local-model-state`        | GET    | 列出为编辑/恢复控件持久化的覆盖项和墓碑项。                                                         |
| `/api/radar/local-model-state`        | PATCH  | 设置或清除经过验证的 `displayName`/`enabled` 覆盖字段。                                             |
| `/api/radar/local-model-state`        | PUT    | 使用 `{ provider, modelId, tombstoned }` 创建或移除墓碑项。                                         |
| `/api/radar/local-model-state`        | DELETE | 清除可编辑的覆盖字段，同时保留任何墓碑项。                                                          |

浏览器与本地 OmniRoute 服务器通信。订阅源下载在服务器端的
`src/lib/radar/sync.ts`、`referralsSync.ts`、`offersSync.ts`、`promotionsSync.ts` 和
`intelSync.ts` 中运行。

当 `RADAR_ENABLED` 关闭时，所有 Radar 端点都会返回 `404`（请参阅上面的
[标志](#flag-radar_enabled-default-off)），并根据全仓库错误清理规则
（`docs/security/ERROR_SANITIZATION.md`）通过
`buildErrorBody()`/`sanitizeErrorMessage()` 路由错误响应。

### 身份验证

所有 Radar 端点都要求通过 `isAuthenticated()`
（`src/shared/utils/apiAuth.ts`）进行身份验证——可以是仪表板会话 Cookie，也可以是管理范围的
API 密钥；这与保护 `/api/settings/*` 其余部分的门禁相同。标志关闭时的 `404` 检查始终在
身份验证检查**之前**运行，因此在 `RADAR_ENABLED` 关闭的安装中，不会仅仅为了得知该界面不存在而
弹出身份验证提示，且响应保持逐字节一致；标志开启后，未经身份验证的请求会在任何数据库读取或
写入之前获得 `401`。

`GET /api/free-tier/summary` 提供仪表板使用的免费层目录。
当前的 Radar 覆盖层可供每个调用方使用。当前覆盖层不可用时，发布目录会作为后备。
现有的总计和 `perModel` 会遵循 `?excludeTosAvoid=1`。只有经过身份验证后，才能获取实例的使用量
和剩余令牌。

- `source` 提供目录的 `kind`（`release` 或 `radar`）、`version`、`generatedAt` 和 `servedAt`（UTC）。对于发布目录，`version` 为 `null`，`generatedAt` 是发布目录的整理日期。
- `realTokens` 统计符合条件的周期性代币额度，其中每个共享配额只计一次，并排除 ToS-`avoid` 条目。`socialGatedTokens` 报告受社交门槛限制的独立总数。两者都使用已提供的目录，并且无论查询筛选条件如何，都应用公开摘要规则。
- `rowSum` 包含 `row-sum-v1` 方法、`liveTokens`、`retiredTokens`、`totalTokens` 和 `retiredShare`。它逐行累加周期性配额，包括符合条件但已结束的优惠。`rowSumSource` 标识数据源或发布计算。缺少或不支持的数据源方法会使用发布计算。只有当 `rowSumSource` 与 `source.kind` 匹配时，客户端才应将行总和与 `realTokens` 一起显示。
- 当已提供的 Radar 数据源包含有效参考值时，`priceReference` 为 `{ yearlyUsd, lifetimeUsd, checkedAt }`。否则为 `null`。`checkedAt` 使用 `YYYY-MM-DD`。
- 每个 `perModel` 行都包含用于表示其是否属于随附免费模型目录的 `inRelease`，以及用于表示提供者是否属于本地注册表的 `routable`。
- `activePromotions` 从本地优惠缓存中报告 `{ tokens, count, nextExpiry, asOf }`。当 Radar 被禁用或缓存不可用时，它为 `null`。资格规则列于[优惠](#promotions)下。

### 如何提交优惠线索

使用 [GitHub 上的 Radar 优惠线索表单](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml) 告知我们某个提供者的优惠。填写提供者名称、其官网上的优惠链接，以及优惠包含的内容。如果提供者没有优惠页面，请链接到其主页，并在详细信息中说明你在哪里看到该优惠。

如果你知道结束日期，请一并填写；同时填写你在哪里看到该优惠，以及单独的来源链接（如有）。完成两项确认。奖励复选框为可选项。
推荐链接和推荐计划条款字段均为可选项，且会公开显示。

每条线索都会由人工检查，然后才会发布任何优惠。

### 优惠俱乐部政策

1. 帖子是线索，而不是证明。我们会在每项优惠加入列表前进行检查。如果我们在提供者自己的官网上找到该优惠，就会为其添加“已验证”徽章和检查日期。如果在那里找不到，该优惠仍可加入列表，但会标记为未验证。
2. 可收录的内容：注册赠送额度、周期性赠送额度、限时促销、限时免费的模型、提供者官方推荐计划提供的奖励，以及我们自行协商的优惠。
3. 永不收录的内容：第三方代码、共享密钥、短链接、提供者域名之外的链接、多账号技巧、计费漏洞、“连接你的钱包”类优惠，以及任何需要第三方软件的内容。只收录真实优惠，不使用任何技巧。
4. 部分链接是推荐链接，其中大多数属于我们。如果你推荐一项获我们批准的优惠，并随之提供自己的推荐链接，只要该计划的条款允许公开发布，我们会在该优惠上展示你的链接 7 天。之后，该优惠会恢复使用我们的链接或官方页面。每个推荐链接旁边都会标注“推荐链接”，并在旁边显示官方链接。我们只列出其条款允许公开发布的推荐计划。
5. 促销不会改变我们的免费代币数量。在促销有效期间，它会作为标记的额外内容显示在官方数量之上，促销结束后就会消失。只有提供者明确以代币形式说明的促销才会计入该额外数量。美元额度仍以美元计。
6. 机器人只负责发现优惠。每项优惠都由人工逐一批准。只有在优惠过期，或我们检查过的页面连续两次无法访问时，机器人才会移除优惠。
7. 默认情况下，我们不会保留提交线索者的姓名、用户名或文本。想要奖励？请在线索表单中勾选复选框、添加你的推荐链接，或两者都做。第一个提交最终确认有效的优惠的人，会在该优惠上线后获得奖励。你提交的推荐链接会在该优惠上保留 7 天（见第 4 点），通过该链接注册所产生的计划报酬将归你所有。两个推荐字段都是公开的，与 issue 的其余内容一样。
8. 任何人都可以将优惠标记为“有效”或“已结束”。计数会显示在卡片上，并在我们每次重新检查优惠时重新开始计算。当“已结束”投票达到三票或以上且超过“有效”投票时，该优惠会被移到检查队列前面，并添加“我们正在检查”说明。投票永远不会直接移除优惠。我们不会存储投票者身份。每次投票只保留一个混淆 ID，反滥用限制会保留你 IP 地址的混淆形式 10 分钟。

## 促销活动

在 Radar 中打开 **促销活动**，查看来自已签名的 `GET /v1/promotions/latest`
信息流中的优惠。仪表板页面为 `/dashboard/radar/offers`。页面会在条目到期时隐藏这些条目，
并在信息流提供开始和结束日期时显示它们。

每张卡片都会列出条件，包括所需卡片或电话号码等门槛。仅可在提供者工具内使用的优惠会带有
**仅限在工具内使用**徽章。卡片会根据 `verified` 显示 **已在提供者页面验证** 或 **未验证**。
检查日期会根据检查方式，分别显示在 **已于提供者页面上检查** 或
**已手动检查** 后面。
以美元注明的额度会以美元显示。
当卡片包含推荐链接时，**推荐链接** 会显示在 **注册** 旁边。
**官方页面（无推荐）**链接也会显示在旁边。

浏览器读取 `GET /api/radar/promotions` 以加载本地缓存。它可以通过
`POST /api/radar/promotions/sync` 请求刷新。`syncRadarPromotions()` 会在用户选择加入后下载
信息流，并在解析和缓存有效负载之前验证签名。
每小时调度程序会在促销活动缓存至少过期六小时后刷新该缓存。
相同的信息流版本会更新时间。刷新失败时，缓存仍然可用。

`GET /api/free-tier/summary` 会在 `activePromotions` 中单独统计有效促销活动。
如果优惠已经开始、有未来的结束日期、提供 API 令牌且没有任何门槛，则符合条件。
总和会计入每日、每月和一次性令牌数量。每日数量按 30 天计算。
对于每个提供者，总和会取符合条件的最大数量。
两种验证状态都可能符合条件。经常性数值、`rowSum` 和 `socialGatedTokens` 均根据免费层级目录计算。

## Radar 情报、支持者徽章和 CLI

情报是位于 `GET /v1/intel/latest` 的签名工件。封闭的 `RadarIntelFeedSchema` 仅接受由私有策展人根据已确认的比较结果得出的 Radar 专属 ELO 排名，以及根据已签名目录快照推导出的目录实际年龄/数量差异。该方法固定使用初始评分 1000 和 K=32。当尚未确认任何比较结果时，空排名也是有效的；客户端不会自行生成排名。

用户选择加入后，`syncRadarIntel()` 会下载公共信息源，并在进行架构验证之前使用 Ed25519 校验完全一致的响应字节。较新的版本会替换本地快照，相同版本则只更新其获取时间。上游 `404` 返回 `{ status: "unpublished" }` 并清除情报缓存。其他 HTTP 错误会保留缓存。当本地状态报告存在可用缓存时，Radar 主页面会显示情报链接。直接打开 `/dashboard/radar/intel` 时，如果没有可用快照，则显示空状态。

`radar-supporter` 徽章用于认可早期 Radar 支持者。现有授予记录仍会保留。Radar 同步不再授予该徽章。

CLI 提供 `omniroute radar status` 和 `omniroute radar sync`。两者都与本地 OmniRoute API 通信。`status` 读取 `GET /api/radar/status`。`sync` 发送一次 `POST /api/radar/sync-all`，并打印每个信息源的结果。

---

## 推荐链接（免费额度）

Radar 按自身计划从独立的 `GET /v1/referrals/latest` feed 同步推荐链接。
无需 GitHub Star 即可访问该 feed。

```ts
// GET /v1/referrals/latest 响应正文（Ed25519 签名，使用与目录 feed 相同的固定公钥）：
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — 确定性值：所有推荐链接的 updatedAt 中的最大值，
                                  // 因此两个完全相同的请求会生成完全相同的签名字节/签名
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure 扩展 RadarReferral，并包含可选的披露字段。
```

正文不包含 `tier` 字段。`x-omniroute-feed-tier` 响应标头是所提供层级的
来源（`referralsSync.ts::syncRadarReferrals`）；缺少或无法识别该标头时会降级为
`"community"`，即权限最低的假设。`RadarReferralsFeedSchema`
（`src/lib/radar/referralsFeedSchema.ts`）会验证整个正文。两个列表都使用
`RadarReferralWithDisclosureSchema`，它扩展了 `RadarReferralSchema`，增加了可选的
`officialUrl`、`userBenefit`、`projectBenefit` 和 `termsUrl` 字段。解析器会忽略
格式错误的可选字段，并保留条目的其余内容。每个推荐链接都必须使用 HTTPS。

`RadarFeedSchema`（`feedSchema.ts`）中旧的、嵌入目录的 `referrals` 字段仍会保留，
以兼容已经缓存的目录 feed，但 `getRadarReferrals()` 不再读取该字段 — 请参阅下面的
[访问器](#accessor)。

### 同步

`syncRadarReferrals()`（`src/lib/radar/referralsSync.ts`）是唯一会为推荐链接访问网络的
模块，完全遵循 `syncRadar()` 的契约：功能开关关闭 → `disabled`；选择加入为 false →
`opt_out`；下载 `${RADAR_FEED_URL}/v1/referrals/latest`（与目录相同的
`RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` fork 覆盖）；验证针对确切响应字节的 Ed25519
签名（`verifyFeedBytes`）；根据 `RadarReferralsFeedSchema` 验证；并缓存到
`radar_referrals_cache` 表（迁移 `142_radar_referrals_cache.sql`）— 该表与目录的
`radar_feed_cache` 完全分离。10 MB 响应大小上限以及 `generatedAt` 下限会拒绝比缓存
版本更旧的传入 feed，从而防止重放较旧的已签名制品。相同时间戳会被接受：服务器会有意
为 community 和 live 推荐链接变体提供相同的确定性 `generatedAt`，因此即使底层链接
集合没有变化，签名载荷和提供的层级也可以发生变化。永不抛出异常 — 始终返回状态对象；
错误的 `reason` 中绝不会包含堆栈跟踪。

两个触发器会保持推荐链接缓存处于最新状态，且二者都独立于目录自身的 24 小时周期：

- **读取时同步** — 选择加入后，`GET /api/radar/referrals` 会在缓存缺失或至少已有
  `REFERRALS_STALE_MS` 时间未更新（6 小时，`shouldSyncReferralsOnRead()`）时，
  内联调用 `syncRadarReferrals()`，然后再提供响应。这使固定链接在下一次加载仪表板时
  “始终保持最新”，无需等待任何后台计时器。
- **调度器侧同步** — `radarSchedulerTick()`（`scheduler.ts`）会在用于目录的同一个
  每小时 tick 上独立评估推荐链接的新鲜度，并在到期时调用 `syncRadarReferrals()`。
  无论目录本身是否在该 tick 到期，该逻辑都会运行，并且绝不会影响
  `RadarTickResult` 的结构（仅执行尽力而为的副作用，发生错误时会被吞掉）。

### 访问器

`src/lib/radar/index.ts` 导出两个只读访问器。当功能开关关闭、同步没有获得同意，或缓存
缺失或无效时，它们会返回空结果。

- `getRadarReferrals()` 从 `radar_referrals_cache` 读取固定链接和活动，并使用
  `RadarReferralsFeedSchema` 验证。`filterLiveCampaigns()` 会保留没有结束日期的活动，
  以及 `validUntil` 位于未来的活动。活动在结束时间从响应中移除。
- `getDefaultReferralFor(provider)` → 对于该 provider，返回 `isDefault: true` 的
  `fixed` 推荐链接，否则返回 `null`。它只查看 `fixed` — 活动永远不会被用作某个
  provider 的“默认”链接。

“某个 provider 的默认推荐链接是什么”的实际规则位于
`findDefaultReferral()`（`src/lib/radar/referrals.ts`）中，这是一个不导入 **DB** 的小型
纯函数 — 可以安全地导入到 `"use client"` 组件中。`getRadarReferrals`/
`getDefaultReferralFor`（位于 `index.ts` 中）会引入 `@/lib/db/radar`，因此必须保持为
仅限服务器端；providers 仪表板直接导入 `referrals.ts`，而不是 `index.ts`（见下文），
以避免将 `better-sqlite3` 打包到浏览器中。

### `GET /api/radar/referrals`

遵循所有其他 Radar 路由完全相同的门控顺序：`RADAR_ENABLED` 关闭 →
`404`（首先检查，字节级保持一致）；未进行身份验证 → `401`；否则在缓存过期时触发
读取时同步（见上文），然后返回 `200` 以及 `{ fixed, campaigns, tier }` —
`tier` 直接来自（可能刚刚刷新的）缓存行，仅供参考。绝不会直接代理 feed 服务器 —
该路由自身的源代码不包含 `fetch(` 调用；网络访问只会发生在
`syncRadarReferrals()` 内部，遵循与 `/api/radar/catalog` 相同的仅使用本地缓存原则。

### `/dashboard/radar` 仪表板 UI — “免费额度”选项卡

复用现有的 Radar 页面（`src/app/(dashboard)/dashboard/radar/page.tsx`）作为第二个选项卡，
而不是新增路由 — 对于一个属于页面现有数据变体的功能，这样可以减少路由/i18n 的维护
范围。选择加入后，选项卡栏会提供 **目录**（现有表格）和 **免费额度**：

- `requiredAction` 以 `Referral link · Prefer no referral?` 开头的卡片会在 **Sign up** 旁显示
  **Referral link**，并在旁边显示 **Official page (no referral)**。
  当 `userBenefit` 缺失或为 `null` 时，官方链接为主要操作。若有可用的计划条款，
  则会提供单独的链接。
- 操作以 `No referral ·` 开头的卡片仅显示官方链接。旧版卡片显示其现有说明以及 **Claim credits** 链接。
- 活动在有结束日期时显示该日期。链接会在新标签页中打开，并使用 `noopener noreferrer`。

### 提供者标题

提供者名称链接到其官方网站。当有可用的推荐链接时，
`ReferralDisclosure` 会在 **Sign up** 旁显示 **Referral link**。官方页面是主要操作。
若有可用的计划条款，则会提供单独的链接。

`ProviderDetailPageClient` 从 `GET /api/radar/referrals` 读取固定列表。
当 Radar 条目的 kind 为 `fixo`、`isDefault` 为 true、
`referralDisclosureOf(requiredAction)` 返回 `"referral"`，且存在 `officialUrl` 时，
该条目会为标题提供链接。其官方 URL 和推荐链接优先于目录链接。

如果没有符合条件的 Radar 条目，`resolveProviderHeaderLinks()` 会使用目录中的
`website` 和可选的 `referral`。这涵盖了 Radar 被禁用、未经同意的同步、
缓存为空以及提供者没有默认推荐链接的情况。
旧版赞助商链接使用目录 URL。

`ProviderSchema` 会验证提供者常量中的可选 `referral` 字段：

- `url` 是 HTTPS 推荐链接 URL。
- `userBenefitKey` 是英文 UI 消息中的键，或为 `null`。
- `termsUrl` 是计划条款所需的 HTTPS URL。

---

## 如何自行托管 Feed

想要完全控制目录的分叉或自托管者可以发布自己的提要，而无需接触客户端代码。任何为每个路径设置响应标头的静态主机都可以为其提供服务。

1. 构建满足`RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) 和`schemaVersion: 2` JSON目录。为每个新快照指定比之前更高的`version` 。请参阅[版本地板](#version-floor)。
2. 使用 Ed25519 密钥对对确切的文件字节进行签名。使用`x-omniroute-feed-signature`响应标头中的 base64 签名在`GET /v1/catalog/latest`上提供文件。将文件及其签名一起发布，因为OmniRoute拒绝与其签名不匹配的正文。将`x-omniroute-feed-tier`也设置为`community` 。如果没有该标头， OmniRoute将使用签名正文的`tier`字段。 OmniRoute发送`x-omniroute-radar-schema: 2`和目录请求，静态主机可以忽略它。
3. 将`RADAR_FEED_URL`设置为新的基础URL ，将`RADAR_FEED_PUBKEY`设置为匹配的公钥（base64-DER SPKI或PEM） —请参阅[环境变量参考](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)。
4. 启用雷达屏幕后，通过`POST /api/radar/settings` (`{ optIn: true }`) 选择加入。

无需更改其他代码— `verifyFeedBytes()`自动选择覆盖（ `src/lib/radar/pinnedKeys.ts`中的`getFeedPublicKeys()` ），并且版本比较、架构验证和合并规则同样适用于自托管提要。

推荐链接（请参阅上面的[推荐链接（免费积分）](#referral-links-free-credits) ）是一个单独的可选工件：仅服务`/v1/catalog/latest`分叉仍然可以完全工作— `syncRadarReferrals()`在`404`上从`/v1/referrals/latest`降级为`{ status: "error" }` ，并且缓存只是保持为空，因此`GET /api/radar/referrals`不断返回`{ fixed: [], campaigns: [], tier: null }`而不是使页面的其余部分失败。要同时提供推荐链接，请提供满足`RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) 的`GET /v1/referrals/latest`并使用与目录提要相同的 Ed25519 密钥对对其进行签名。

促销使用可选的`GET /v1/promotions/latest`工件。在`src/lib/radar/promotionsSchema.ts`中提供`parseRadarPromotionsFeed()`接受的形状。将`x-omniroute-feed-tier`响应标头设置为`live`并使用相同的密钥对确切的字节进行签名。

英特尔以同样的方式是可选的。自托管者可以使用`RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) 提供`GET /v1/intel/latest`服务，并使用共享的 Ed25519 密钥对确切的字节进行签名。来自此端点的`404`会清除本地 Intel 缓存。

---

## 相关文档

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — `/api/radar/*` 路由所遵循的错误响应模式。
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` 参考。

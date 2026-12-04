# Plugin Marketplace (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **事实来源：** `src/lib/plugins/` （`marketplace.ts`、 `marketplaceIntegrity.ts`、 `marketplaceArchive.ts`、 `manager.ts`、 `manifest.ts`、 `scanner.ts`、 `loader.ts`）、 `src/app/api/plugins/`和`src/app/(dashboard)/dashboard/plugins/`

OmniRoute提供了一个 WordPress 风格的插件系统。插件是独立的目录—每个目录都有一个`plugin.json`清单和一个入口文件— ，它们挂接到请求管道 (`onRequest` / `onResponse` / `onError`) 和生命周期事件 (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`) 中。

这**插件市场**是该系统之上的发现层。它公开了可安装插件的可浏览目录。默认情况下，目录是一个小型的内置种子注册表；操作员可以将其指向自定义远程注册表URL，在这种情况下，通过 DNS 解析SSRF防护来强化获取（请参阅[安全性](#security)）。

每个插件路由都是**仅环回**（第 1 层— `LOCAL_ONLY`）：插件在子进程中加载和执行代码，因此无论身份验证如何，都无法从非环回源访问路由。参见[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) 。

## 它如何适合Together

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **注册表层**— `src/lib/plugins/marketplace.ts`：列出/搜索目录，在任何失败时回退到种子注册表。
- **生命周期层**— `src/lib/plugins/manager.ts` (`pluginManager` singleton)：安装、升级、激活、停用、卸载、扫描、启动加载。
- **清单层**— `src/lib/plugins/manifest.ts`： Zod模式+默认为`plugin.json`。
- **扫描器**— `src/lib/plugins/scanner.ts`：发现磁盘上插件目录下的插件。
- **装载机**— `src/lib/plugins/loader.ts`：在单独的Node.js子进程中生成每个插件，并通过IPC代理挂钩调用。子级不是沙箱（请参阅下面的“插件执行隔离”）。

## 插件市场目录

`listMarketplacePlugins()`（`src/lib/plugins/marketplace.ts`）返回一个由 `MarketplaceEntry` 对象组成的列表：

| 字段          | 类型     | 说明                       |
| ------------- | -------- | -------------------------- |
| `name`        | string   | kebab-case 格式的插件名称  |
| `version`     | string   | semver                     |
| `description` | string   | 简短摘要                   |
| `author`      | string   | 作者/组织                  |
| `license`     | string   | SPDX 风格的许可证 ID       |
| `downloadUrl` | string   | 源文件下载 URL（可能为空） |
| `repository`  | string?  | 可选的仓库 URL             |
| `tags`        | string[] | 搜索/筛选标签              |
| `downloads`   | number   | 下载次数                   |
| `rating`      | number   | 0–5                        |
| `verified`    | boolean  | 该条目是否标记为已验证     |
| `lastUpdated` | string   | 类 ISO 格式的日期字符串    |

未配置自定义注册表 URL 时，目录使用内置的 `SEED_REGISTRY`（目前包括 `request-logger`、`rate-limiter`、`cost-tracker` 和 `theme-manager`）。种子注册表始终可用——如果已配置的远程注册表无法访问、返回非 `200` 状态，或返回无法识别的响应正文，`listMarketplacePlugins()` 会记录警告并回退到种子列表。

> 注意：插件市场的**目录**功能（浏览/搜索）已实现端到端连接，但尚未实现从目录中一键**安装**插件——目前，仪表板中插件市场条目上的“安装”按钮只会显示“即将推出”通知。当前的安装需要通过本地路径安装流程（`POST /api/plugins`）和磁盘发现流程（`POST /api/plugins/scan`）完成。

## REST API

所有端点都需要管理身份验证（`requireManagementAuth`）**和**仅环回— `/api/plugins`和`/api/plugins/`列在`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) 中。

| 端点                               | 方法   | 描述                                     |
| ---------------------------------- | ------ | ---------------------------------------- |
| `/api/plugins`                     | GET    | 列出已安装的插件（可选`?status=`过滤器） |
| `/api/plugins`                     | POST   | 从插件源目录安装插件                     |
| `/api/plugins/scan`                | POST   | 扫描插件目录并注册新插件                 |
| `/api/plugins/marketplace`         | GET    | 列出市场目录条目                         |
| `/api/plugins/marketplace/install` | POST   | 按名称安装市场插件（+版本）              |
| `/api/plugins/[name]`              | GET    | 获取已安装插件的详细信息                 |
| `/api/plugins/[name]`              | DELETE | 卸载插件                                 |
| `/api/plugins/[name]/activate`     | POST   | 激活（加载+注册钩子）                    |
| `/api/plugins/[name]/deactivate`   | POST   | 停用（触发`onDeactivate`，注销钩子）     |
| `/api/plugins/[name]/config`       | GET    | 获取插件配置+配置模式                    |
| `/api/plugins/[name]/config`       | PUT    | 更新插件配置（根据架构进行验证）         |

`GET /api/plugins` `status`过滤器接受`installed` / `active` / `inactive` / `error`之一。无效值返回`400`。

### 列出已安装的插件

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### 从本地路径安装

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path`必须是**绝对**目录路径**在插件源目录内**： `plugin-sources`位于插件根目录旁边，因此默认情况下为`~/.omniroute/plugin-sources/` ，或者设置该变量时为`<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` （ `src/lib/plugins/installSource.ts`中的`getPluginSourcesDir()` ）。首先复制或克隆插件。当路径包含`..`或空字节、位于该目录外部、通过符号链接在其外部解析、包含目标位于其外部的符号链接或者目录不存在时，将使用`400`拒绝安装。源目录必须包含有效的`plugin.json` （或者是其中一个的父目录）。成功后，响应是`201`以及已安装的插件行。

与其他插件路由不同，即使禁用登录 (`requireLogin=false`)，此路由也需要管理凭据（仪表板会话或管理范围的API密钥）：安装代码永远不是匿名操作。这同样适用于`POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`)。

### 浏览市场

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### 签名安装（选择加入）

在`PLUGIN_MARKETPLACE_INTEGRITY_ENABLED`功能标志（默认情况下关闭）后面， `POST /api/plugins/marketplace/install`仅从**官方签署索引**。关闭标志后，以下任何内容均不适用，并且原始合同（包括自定义注册表URL）不变。

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

在此模式下需要`version` 。步骤，全部在`src/lib/plugins/`中：

1. 获取索引及其独立签名（`marketplace.ts`，通过`safeOutboundFetch`以及`public-only`防护、超时和大小上限）。
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) 检查 Ed25519 签名**精确字节**接收到任何当前受信任的密钥，然后才使用封闭的Zod模式解析它们： HTTPS下载URL、每个包的强制SHA-256 、唯一名称+版本以及必须包含当前时间的`issuedAt` / `expiresAt`窗口。
3. 在已验证的索引中查找确切的`name` + `version` 。
4. 下载包， `verifyMarketplaceArchive()`将其SHA-256与签名索引列出的摘要进行比较。
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) 将相同的字节解压到私有暂存目录中。它只写入常规文件和目录，拒绝链接、绝对或`..`路径、反斜杠、 NUL字节、重复路径、超过 2000 个条目和超过 50 个解压的MiB 。存档必须在根目录或下一个目录中恰好保存一个`plugin.json`，其`name`和`version`等于签名条目。
6. 然后才使用提取的目录调用`pluginManager.install()` 。这包括已安装插件的升级路径。

验证步骤失败会在到达管理器之前引发`MarketplaceIntegrityError` ，因此已安装的插件及其注册版本保持原样。 `pluginManager.install()`引发的错误遵循管理器的现有行为，并且可以使插件保持注册状态。验证失败的响应是一条固定消息（`400`验证失败、 `404`未知名称+版本、 `502`索引或包无法访问、 `503`未配置），失败步骤位于`error.reason`中；上游主机、路径和堆栈跟踪永远不会返回。**签名模式失败永远不会启用未签名安装**：此模式根本不读取`pluginMarketplaceUrl`设置。

#### 所有者在打开旗帜之前提供的内容

信任锚是`src/lib/plugins/marketplaceIntegrity.ts`中的`OFFICIAL_MARKETPLACE_TRUST` 。它发货**空的**:

- `keys`：官方 Ed25519 公钥、base64 SPKI-DER 或PEM。对于旋转，添加新密钥并为旧密钥提供`notAfter`以用于重叠窗口；已失效和格式错误的密钥将被跳过。只有公钥属于存储库。
- `indexUrl`和`signatureUrl`：索引JSON及其分离签名的HTTPS URLs （精确索引字节上的 Base64 Ed25519）。

虽然其中任何一个为空，但启用该标志会使每个安装失败并显示`503` （“未配置”）：该标志不能用于绕过任何内容。

#### 自定义注册表（后续步骤）

签名验证仅涵盖官方索引。使用操作员选择的密钥签名的自定义注册表是一个单独的后续步骤：它将添加由安装请求的显式字段选择的第二个`MarketplaceTrustSource` （索引URL、签名URL、密钥）。扩展点记录在`marketplaceIntegrity.ts`中；它没有被实现，并且`pluginMarketplaceUrl`设置永远不会被视为信任源。

### 更新插件配置

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config`使用`src/lib/plugins/manifest.ts`中的`configSchema`根据插件的`validatePluginConfig()` （在清单中声明）验证主体：每个键都必须在架构中声明，值必须与声明的类型匹配， `number`字段遵循`min`/`max`，而`select`字段必须与声明的`enum`匹配。任何违规都会返回`400`并且不存储任何内容。声明 no `configSchema`插件没有可配置的键，因此使用`400`拒绝请求（“插件未声明任何可配置的键”）。

## 配置

### 插件目录

插件位于 OmniRoute 数据目录下：

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # （或 manifest.main 指向的任何文件）
```

`getDefaultPluginDir()`（`src/lib/plugins/scanner.ts`）通过以下三个步骤解析该目录：

1. 设置了 **`OMNIROUTE_PLUGINS_DIR`** 时——直接使用其原始值，无论 `HOME` 设置为何。这是为 Docker/K8s 提供的显式配置项；在这些环境中，插件目录树通常通过绑定挂载到一个与容器主目录无关的路径（#11827）。
2. `<home>/.omniroute/plugins`，其中 `<home>` 来自 `HOME` / `USERPROFILE` 环境变量。
3. `/tmp/.omniroute/plugins`，当进程完全没有导出主目录时使用。

解析出的目录会在启动时以 `scanner.dir_resolved` 的名称记录一次日志，并标明最终采用的输入（`OMNIROUTE_PLUGINS_DIR`、`home` 或 `no-home-fallback`）——因此，如果某个镜像悄然使用了步骤 3，日志会明确说明，而不是仅报告空的插件列表。`POST /api/plugins/scan` 会发现该目录下包含有效 `plugin.json` 的所有子目录并进行注册；同一目录也是 `pluginManager.install()` 将插件复制到的根目录，因此覆盖此设置会同时移动插件的发现目录和安装目录。

> **`OMNIROUTE_PLUGINS_DIR` 并不是 `OMNIROUTE_PLUGIN_PATH`。** 后者仅由 CLI 命令插件加载器（`bin/cli/plugins.mjs`）读取，用于查找添加 `omniroute` 子命令的 `omniroute-cmd-*` npm 包——它不会影响此处所述的运行时扫描器。有关该部分的信息，请参阅 [PLUGINS.md](./PLUGINS.md)。

### 自定义市场注册表 URL

市场目录源读取自 `pluginMarketplaceUrl` 设置（`src/lib/plugins/marketplace.ts` 读取 `settings.pluginMarketplaceUrl`）。当该设置为 `http(s)` URL 时，`listMarketplacePlugins()` 会获取该 URL，并接受顶层 JSON 条目数组，或包含 `plugins` 数组的对象；没有字符串类型 `name` 的条目会被过滤掉。如果未设置该值（或请求未通过 SSRF 防护检查／返回了无效响应），则使用内置的初始注册表。

控制面板的“市场”选项卡提供了用于填写此 URL 的字段（通过 `GET /api/settings` 回读）。

> 实现说明：控制面板的“保存”操作会将 `pluginMarketplaceUrl` 发送至 `PATCH /api/settings`。在撰写本文时，此键尚未在 `updateSettingsSchema`（`src/shared/validation/settingsSchemas.ts`）中声明，因此，在依赖它之前，请先确认你所用版本是否能够持久保存该设置——一旦该键存在于设置存储中，**读取**路径（`getSettings()` → `listMarketplacePlugins()`）就会识别它。

## 安全

### 仅路由层—环回

插件在生成的子进程中执行代码，因此整个`/api/plugins`表面被分类为`LOCAL_ONLY` （第 1 层）。环回强制执行无条件运行**前**任何身份验证检查，因此通过隧道到达盒子的泄漏管理令牌仍然无法安装、激活或卸载插件。请参阅[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md)和硬规则#15 / #17。

### 市场注册SSRF守卫

自定义注册表URL是受攻击者影响的配置，因此在获取它之前， `listMarketplacePlugins()`通过两层运行它：

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - 拒绝任何不是`http:` / `https:`内容。
   - 拒绝文字private/loopback/link-local/ULA主机 (IPv4**和**IPv6，包括IPv4-mapped）通过规范的`isPrivateHost` （`src/shared/network/outboundUrlGuard.ts`）。
   - 解决**两个都**`A`和`AAAA`记录并拒绝如果**任何**解析的地址是私有—关闭公共主机名→私有 IP 旁路。
   - **失败关闭**： DNS解析失败会拒绝URL。
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`** (`src/shared/network/safeOutboundFetch.ts`)：在获取时重新应用仅限公共的URL防护，并且**阻止重定向**（没有公共→私有`30x`枢轴）。

任一层失败的URL都不会中止请求—市场会默默地退回到内置种子注册表并记录警告。

> 此防护在PR #3774中专门用于解析 A + AAAA并使用规范`isPrivateHost`而不是IPv4-only检查。

### 插件执行隔离

> **Plugins are not sandboxed by default.** The child is an ordinary Node.js process running as the OmniRoute user, with no VM context and no Node.js permission flags, so plugin code can read and write any file that user can, run programs and reach the network. `requires.permissions` only decides which environment variables the child receives; the other permissions are not enforced. The opt-in `PLUGIN_PERMISSION_MODEL_ENABLED` feature flag (off by default) runs each plugin under the Node.js permission model built from those permissions, except `network`, which Node.js cannot restrict (see [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system)). Install only plugins you trust. The process boundary below contains crashes and hangs; it is not a security boundary.

- **进程隔离**— `loadPlugin()` (`src/lib/plugins/loader.ts`) 在单独的Node.js子进程中生成每个插件，并通过IPC进行通信。 Hook 调用会因`SIGTERM` → `SIGKILL`升级而超时。
- **环境白名单**—子进程仅接收一组允许的环境变量；仅当清单请求`env`权限时才会授予更广泛的集。
- **安装源遏制**— `POST /api/plugins`仅从插件源目录中读取（请参阅“从本地路径安装”）：该路径使用`realpath`进行规范化，必须严格保留在该目录内，并且在复制任何内容之前，拒绝携带转义符号链接的源树。
- **路径遏制**— install/upgrade/uninstall断言插件目录和`manifest.main`解析**之内**任何复制或递归删除之前的托管插件根（防止DB路径被篡改和`manifest.main`中的`../`遍历）。激活通过`realpath`解析符号链接并拒绝加载转义插件目录的入口点。
- **可选完整性销**—清单可以声明`integrity` （`sha256-<base64>`、 SRI格式）字段。如果存在，加载程序会在加载时验证条目文件哈希，并在不匹配时拒绝激活。它是选择加入篡改检测，**不是**安全边界：它不限制加载的插件可以执行的操作。
- **钩子中没有客户端凭据**—传递给`onRequest`、 `onResponse`和`onError`上下文已删除`authorization`、 `x-api-key`、 `proxy-authorization`和`cookie`标头，并且API键记录不携带键值（ `src/lib/plugins/hooks.ts`中的`redactPluginContext()` ）。

## 清单 (`plugin.json`)

由`PluginManifestSchema` (`src/lib/plugins/manifest.ts`) 验证：

| 场地               | 类型     | 笔记                                                |
| ------------------ | -------- | --------------------------------------------------- |
| `name`             | 细绳     | 必需的; kebab-case (`^[a-z0-9-]+$`)，1–100 个字符   |
| `version`          | 细绳     | 必需的;塞姆弗（`MAJOR.MINOR.PATCH`）                |
| `description`      | 细绳？   | ≤ 500 个字符                                        |
| `author`           | 细绳？   | ≤ 200 个字符                                        |
| `license`          | 细绳？   | 默认为`MIT`                                         |
| `main`             | 细绳？   | 录入文件；默认为`index.js`                          |
| `source`           | 枚举？   | `local` \| `marketplace` （默认为`local`）          |
| `tags`             | 细绳[]？ | 搜索标签                                            |
| `requires`         | 目的？   | `{ omniroute?, permissions[] }`                     |
| `hooks`            | 目的？   | 布尔值声明插件实现哪个钩子                          |
| `skills`           | 目的[]？ | 可选技能定义                                        |
| `enabledByDefault` | 布尔值？ | 安装时自动激活                                      |
| `configSchema`     | 目的？   | 配置字段映射 (`string`/`number`/`boolean`/`select`) |
| `integrity`        | 细绳？   | 可选的`sha256-<base64>`条目文件 pin                 |

权限来自枚举`network` / `file-read` / `file-write` / `env` / `exec`。只有`env`具有运行时效果（子级的环境变量允许列表稍大）；其他的是声明，不强制执行。

## 生命周期流程

```
安装（POST /api/plugins，路径）
  → 扫描/验证清单 → 复制到暂存区 → 确认主入口位于目录内
  → 原子重命名并移入 ~/.omniroute/plugins/<name> → 插入数据库行
  → 触发 onInstall → 如果 enabledByDefault：激活

激活（POST /api/plugins/{name}/activate）
  → realpath 包含关系检查 → loadPlugin()（生成子进程）
  → 注册声明的钩子 → 状态 = "active" → 触发 onActivate

停用（POST /api/plugins/{name}/deactivate）
  → 触发 onDeactivate（在取消注册之前）→ 取消注册钩子
  → 终止子进程 → 状态 = "inactive"

卸载（DELETE /api/plugins/{name}）
  → 如果处于活动状态则停用 → 触发 onUninstall
  → 在检查包含关系后递归删除插件目录 → 删除数据库行
```

如果对某个目录重新运行 `install`，且其清单版本**严格高于**
已安装版本，则会自动升级（全新重装；配置重置为默认值）。
版本相同或更旧时将被拒绝。

## 数据库

表 `plugins`（迁移 `076_create_plugins.sql`）：

| 列              | 类型    | 说明                                             |
| --------------- | ------- | ------------------------------------------------ |
| `id`            | TEXT PK | UUID                                             |
| `name`          | TEXT    | 唯一                                             |
| `version`       | TEXT    | semver；默认值为 `1.0.0`                         |
| `description`   | TEXT    | 可选                                             |
| `author`        | TEXT    | 可选                                             |
| `license`       | TEXT    | 默认值为 `MIT`                                   |
| `main`          | TEXT    | 入口文件；默认值为 `index.js`                    |
| `source`        | TEXT    | 默认值为 `local`                                 |
| `tags`          | TEXT    | JSON 数组；默认值为 `[]`                         |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error` |
| `enabled`       | INT     | 0/1；默认值为 0                                  |
| `manifest`      | TEXT    | 完整的清单 JSON                                  |
| `config`        | TEXT    | JSON；默认值为 `{}`                              |
| `config_schema` | TEXT    | JSON；默认值为 `{}`                              |
| `hooks`         | TEXT    | 声明的钩子名称 JSON 数组；默认值为 `[]`          |
| `permissions`   | TEXT    | JSON 数组；默认值为 `[]`                         |
| `plugin_dir`    | TEXT    | 绝对安装目录                                     |
| `error_message` | TEXT    | 当 `status = "error"` 时设置                     |
| `installed_at`  | TEXT    | `datetime('now')`                                |
| `updated_at`    | TEXT    | `datetime('now')`                                |
| `activated_at`  | TEXT    | 激活时设置                                       |

插件指标/分析数据记录在其他表中
（`090_plugin_metrics.sql`、`091_plugin_analytics.sql`）。

## 仪表板

`/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) 的仪表板页面提供两个选项卡：

- **已安装**—列出了已安装的插件及其声明的挂钩、 activate/deactivate切换按钮、卸载按钮和“扫描插件”操作 (`POST /api/plugins/scan`)。
- **市场**—显示`GET /api/plugins/marketplace`的目录，其中包含用于设置自定义注册表URL字段。

该页面始终显示警告，提示插件以OmniRoute进程的完全权限运行。

每个插件的配置页面位于`/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`)。

## 另请参阅

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  `/api/plugins` 为何仅允许环回访问（第 1 级）
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — 相关的技能框架
  (`src/lib/skills/`)；插件可以在其清单中声明技能
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — 事件驱动的出站
  集成
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  每个插件路由用于错误响应的 `buildErrorBody()` 模式

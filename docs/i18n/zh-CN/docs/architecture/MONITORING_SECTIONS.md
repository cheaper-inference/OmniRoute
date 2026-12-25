# Monitoring & Costs — Navigation Structure (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> 已在 B 组（计划 16）中实现。请参阅 `src/shared/constants/sidebarVisibility.ts`。

---

## 高层级导航

仪表板侧边栏（B 组完成后）按以下顺序包含这些顶级部分：

```
首页
提供者
组合
API 密钥
设置
分析
成本          ← 新增（B 组，计划 16）
监控          ← 已重组（B 组，计划 16）
...
```

---

## 成本部分（新，1 级）

路径前缀： `/dashboard/costs/`

| 物品     | URL                                  | 描述                                |
| -------- | ------------------------------------ | ----------------------------------- |
| 概述     | `/dashboard/costs`                   | 汇总成本仪表板（从 Analytics 移出） |
| 定价     | `/dashboard/costs/pricing`           | 每个型号的定价表                    |
| 预算     | `/dashboard/costs/budget`            | 预算阈值+警报                       |
| 配额共享 | `/dashboard/costs/quota-share`       | 配额共享池+使用情况                 |
| 计划配置 | `/dashboard/costs/quota-share/plans` | 每个提供者的计划覆盖                |

**基本原理**：定价、预算和配额共享以前属于`Monitoring > Costs Parameters`。将它们移至专用的顶级部分使它们无需通过可观察性工具导航即可被发现。

---

## 监控部分（已重组）

监控部分现在将**活动置于顶部**，后面是 **3 个子组**：

```
监控
├── 活动                 ← 时间线信息流（顶级项目）
├── 日志组
│   ├── 日志（全部）
│   ├── 代理日志
│   └── 控制台日志
├── 审计组
│   ├── 审计日志
│   ├── MCP 审计
│   └── A2A 审计
└── 系统组
    ├── 健康状态
    └── 运行时
```

### 与旧结构相比的变化

| 之前                                                                   | 之后                                          |
| ---------------------------------------------------------------------- | --------------------------------------------- |
| “活动”是“日志”内用于呈现审计日志的选项卡                               | “活动”是独立的信息流（`/dashboard/activity`） |
| “监控”中的“成本参数”组                                                 | 已移至“成本”部分                              |
| 扁平列表：日志、活动（日志）、审计、健康状态、运行时、定价、预算、配额 | 由 3 个组构成的结构 + 独立的“成本”部分        |

---

## 活动与审核日志

这两者现在是不同的：

| 方面           | 活动（`/dashboard/activity`）              | 审核日志（`/dashboard/audit`）            |
| -------------- | ------------------------------------------ | ----------------------------------------- |
| **目的**       | 面向用户的事件源（“最近发生了什么”）       | 合规/安全日志                             |
| **数据来源**   | `GET /api/compliance/audit-log?level=high` | `GET /api/compliance/audit-log?level=all` |
| **格式**       | 时间线，按天分组，人类可读的动词+图标      | 密集分页表， 50/page                      |
| **过滤器**     | 事件类型类别                               | 行动、严重程度、参与者、日期范围          |
| **出口**       | 无法使用                                   | JSON出口                                  |
| **演员过滤器** | 不适用                                     | 可按演员过滤                              |
| **显示的事件** | 仅高级操作（白名单）                       | 所有审计事件                              |

### 高级别行动白名单

在`src/lib/audit/highLevelActions.ts`中定义。控制哪些事件出现在活动源中。允许名单包括：

- 创建、应用、更新、撤销、导入或导出以及阻止SSRF尝试的提供者凭证
- API密钥创建、重新生成、删除、禁止、取消禁止、激活或停用以及范围更改
- 丢失或仍然使用离开提供程序目录的模型的组合，由模型同步找到。创建、编辑和删除组合无记录事件
- 密码登录、大多数失败尝试和注销。 `auth.passkey.*`、 `auth.mfa.*`和`cli.connect.*`事件仅在审核日志中
- 设置更新，包括失败的设置
- Webhook create/update/delete
- 配额池、计划和存储更改（`quota.*`操作，B 组）
- 同步创建或撤销的令牌，并显示服务API密钥

不在此列表中的事件仅出现在审核日志中。

### 添加新的高级操作

编辑`src/lib/audit/highLevelActions.ts`并将操作字符串添加到`HIGH_LEVEL_ACTIONS`。这需要一个PR （列表是代码，不可配置数据库）。可以将相应的图标添加到`src/lib/audit/activityIcons.ts`。

---

## 重定向：`/dashboard/logs/activity`

旧路径 `/dashboard/logs/activity` 通过
`src/app/(dashboard)/dashboard/logs/activity/page.tsx` 中的 `permanentRedirect()`
永久重定向（HTTP 308）到 `/dashboard/activity`。

旧版侧边栏 ID `logs-activity` 保留在 `HIDEABLE_SIDEBAR_ITEM_IDS`
中（但已从 `SIDEBAR_DEFINITIONS` 中移除），以避免破坏引用旧 ID 的用户预设。

---

## i18n

B 组新增的命名空间：

| 命名空间键              | 涵盖内容                                               |
| ----------------------- | ------------------------------------------------------ |
| `sidebar.costsSection`  | “成本”部分标签                                         |
| `sidebar.activity`      | “活动”侧边栏项目                                       |
| `sidebar.logsGroup`     | “日志”子组标签                                         |
| `sidebar.systemGroup`   | “系统”子组标签                                         |
| `sidebar.costsOverview` | “成本概览”项目                                         |
| `activity.*`            | “活动”页面的所有字符串（标题、动词、筛选条件、空状态） |

源文本语言区域为 `pt-BR` 和 `en`。其余 40 个语言区域通过 `next-intl`
回退机制回退到英语（在 `src/i18n/config.ts` 中配置）。

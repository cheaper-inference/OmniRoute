# README (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md)

---

<div align="center">

# OmniRoute —免費的AI網關

**~ 11.8B\* 每月免費代幣。 431 個提供者，其中 74 個可免費存取。 300 個不同的免費模型。一個 OpenAI 相容端點。**

OmniRoute將數十個AI提供者的免費層以及您的付費金鑰和任何自訂 OpenAI 相容端點置於單一`/v1` API後面。它為每個請求選擇一條路線，並在達到限制時轉移到下一個提供者。它會追蹤每個配額，以便您知道還剩下什麼，並且及時壓縮可以使每個配額持續更長時間。密鑰在您的電腦上加密。所有這些都是免費且開源的。

[![npm 版本](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![最新版本](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![星星](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute) [![許可證: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[全方位線上](https://omniroute.online)**· 今天的免費目錄有 343 個可免費存取的目錄行和 33 個已發布配額的池

<sub>\* 目錄中每一行的總和，包括最終優惠，免費層目錄的計數方式。以每個共享配額計算一次，今天每個提供者的一個帳戶每月大約達到~ 134M。[我們如何計算→](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**創作者：[迭戈·蘇薩](https://github.com/diegosouzapw)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/MainOmniRoute-dark.png">
  <img src="./docs/screenshots/MainOmniRoute.png" alt="OmniRoute Dashboard" width="820"/>
</picture>

<br/>
<br/>

<img src="./docs/diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Never stop coding. Every AI tool → 431 providers — 140+ with a free offer — through one endpoint. Claude Code, Codex, Cursor, Cline, Copilot & Antigravity into FREE Claude / GPT / Gemini with auto-fallback. RTK + Caveman stacked compression saves 15–95% tokens (~89% avg) — never hit limits. 431 AI providers · 140+ with a free offer · 22 routing strategies · $0 to start. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~ 11.8B\* 每月免費代幣（跨第三方免費套餐）

</div>

> **這裡的一切都是免費的。沒有付費專區。**<br/> ★[喜歡嗎？在GitHub上給我們加星標](https://github.com/cheaper-inference/OmniRoute)

其他目錄的終身存取即時數據的費用從US 19 美元到US 49 美元不等。這裡一切都是免費的。 <sub>價格於 2026 年 11 月 18 日檢查。</sub>

> **帶上您自己的提供者帳戶。**這些是第三方免費套餐，而不是OmniRoute授予的代幣。註冊，根據提供者的要求取得憑證，然後連接您可以使用的憑證。每個提供者都有自己的限制、可用性和條款。
>
> 手動堆疊免費套餐意味著數十個SDKs、數十個速率限制，並且不清楚您還剩下什麼。 OmniRoute保留 343 個可自由存取的目錄行，並根據已發布配額的 33 個池計算實際數字，每個共享池計數一次。僅在區域身份驗證（今天為ModelScope）後才開放的配額被分開顯示， +~落後於區域身份驗證 12M，並且從未添加到實際數字中。剩下的內容顯示在儀表板上（`/dashboard/free-tiers`）。

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* 目錄中每一行的總和，包括最終優惠，免費層目錄的計數方式。以每個共享配額計算一次，今天每個提供者的一個帳戶每月大約達到~ 134M。[我們如何計算→](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> 即時`/dashboard/free-tiers`頁面的動畫摘要。每個數字的計算方式：** [docs/reference/FREE_TIERS.md#我們如何數數](docs/reference/FREE_TIERS.md#how-we-count)**。
>
> <sub>目錄上次審核時間為 2026 年 12 月 7 日。這些數字是雙向移動的。提供者結束了免費套餐，實際數量下降。一顆新的登陸並爬升。我們發布目錄計算的內容，而不是匯總的最佳情況。</sub>

<br/>

<div align="center">

### 加入社區

**👋關注維護者—首先取得新的提供者、版本和提示：**

[![在LinkedIn上關注迭戈](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/) [![在GitHub上關注 @diegosouzapw](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp全球](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp巴西](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![網站](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**問題、提供者提示、路線圖和支援→ [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢官方管道](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R)/[門戶](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![星](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![明星歷史排名](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub排名](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking) [![開源LLM網關](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## 閘道持續成長

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute 發行軌道。準備期間：v3.8.50 至 v3.8.53（登錄、分解、無頭模式）以及 v3.8.54（發行基礎設施，最後一個準備版本）。驗證期間僅包含修正、文件、翻譯與提供者更新：v3.8.55 特性測試與邊界、v3.8.56 金絲雀與效能基準、v3.8.57 安全性與合規性全面檢查、v3.8.58 3.9.0 切版演練、v3.8.59 最終凍結與 GO/NO-GO。接著是 v3.9.0 LTS：穩定的 v3 分支，而 v4 將在 develop 上開啟。不存在 v3.8.60。"/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>提供者</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>不重複的聊天模型 ID</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>標示提供免費方案的提供者</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>公開路由策略</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>聊天數量統計於 v3.8.55（2026 年 12 月 5 日）：在 3,335 個提供者／模型配對中共有 1,614 個 ID。免費方案標籤依據下方的目錄稽核結果。</sub></td>
  </tr>
</table>

v3.8.55 至 v3.8.59 的提供者與模型總數，會在各版本切版時進行統計。不設目標。

<p align="center"><b><a href="ROADMAP.md">路線圖</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">發行策略</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO 檢查清單</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS 支援期間</a></p>

<br/>

## 可用

<div align="center">

[![npm 版本](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![每月 npm 下載量](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![最新發行版本](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker 提取次數](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![發行資產下載量](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![授權條款：MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

README 的每個區段，依照您想執行的操作分類。

| 目標               | 區段                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **開始使用**       | [安裝、連線、發出第一個請求](#install-connect-a-provider-then-route-through-one-endpoint) · [快速入門](#quick-start) · [更多安裝方式](#more-install-methods--docker-source-pnpm-arch) · [免費層級權杖額度](#free-tokens) · [語言](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **了解**           | [承諾](#the-promise) · [為什麼選擇 OmniRoute？](#why-omniroute) · [OmniRoute 的特色](#what-sets-omniroute-apart) · [閘道持續成長](#the-gateway-keeps-growing) · [最新消息](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **路由**           | [組合](#combos-the-flagship) · [零設定 `auto`](#zero-config-just-use-auto) · [22 種路由策略](#routing-strategies) · [內建的韌性機制](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **提供者與工具**   | [AI 提供者](#ai-providers) · [每個主要實驗室](#every-major-lab--through-one-endpoint) · [每日或每月免費](#free-every-day-or-month) · [試用與註冊額度](#trial-and-signup-credits) · [相容的 CLI 與程式碼代理](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **執行方式**       | [OmniRoute 的執行位置](#where-omniroute-runs) · [適用於 VS Code 的 OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [適用於 macOS 的 OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [私密且以本機優先](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **CLI 與通訊協定** | [完整的 CLI、MCP 與 A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [遠端模式](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [連線代理程式](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **節省 token**     | [壓縮概覽](#save-1595-tokens--automatically) · [運作方式](#how-it-works--pipeline-architecture--savings-math) · [13 個引擎的堆疊](#engine-stack) · [輸出樣式與每個請求的控制](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **查看示範**       | [OmniRoute 實際運作](#omniroute-in-action) · [影片指南](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **參考資料**       | [技術堆疊](#tech-stack) · [文件](#documentation) · [新使用者](#if-you-are-new-to-omniroute) · [操作人員](#if-you-are-deploying-or-operating-a-server) · [路由文件](#if-you-want-to-control-how-requests-are-routed) · [支出與配額](#if-you-want-to-track-spend-and-quota) · [提供者指南](#if-you-are-connecting-a-specific-provider) · [Token 與內容](#if-you-want-to-save-tokens-or-add-context) · [程式設計工具與 CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [擴充功能與流量](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [上游 Proxy](#if-you-route-upstream-traffic-through-proxies) · [安全性檢閱](#if-you-are-reviewing-security) · [程式碼](#if-you-want-to-understand-the-code) · [參與貢獻](#if-you-want-to-contribute) · [資產備註](#if-you-are-looking-for-asset-notes) |
| **社群**           | [社群與協助](#community--help) · [加入社群](#join-the-community) · [主要貢獻者](#top-contributors) · [依合併的提取要求排列](#external-contributors-by-merged-pull-requests) · [依 GitHub 歸屬的提交排列](#github-attributed-commits) · [所有貢獻者](#1200-contributors) · [如何貢獻](#how-to-contribute) · [發行新版本](#releasing-a-new-version) · [星星數](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **支援與致謝**     | [支援 OmniRoute](#support-omniroute) · [贊助者](#sponsors) · [開源好友](#supported-by-our-open-source-friends) · [授權條款](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **致謝**           | [概覽](#acknowledgments) · [血統與閘道](#lineage--gateway) · [壓縮引擎](#context--token-compression--engines) · [精簡格式與程式碼感知工具](#compact-formats-token-research--code-aware-tooling) · [記憶體與 RAG](#memory--rag) · [流量檢查與 MITM／透明代理](#traffic-inspection-mitm--transparent-proxy) · [模型資料、可觀測性與 UI](#model-data-observability--ui) · [安全性](#security) · [互補工具](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                             |

<a id="languages"></a>

<div align="center">
  <b>🌐 67 種語言</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="英語 (en)" title="英語 (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="葡萄牙語 — 巴西 (pt-BR)" title="葡萄牙語 — 巴西 (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="葡萄牙語 (pt)" title="葡萄牙語 (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="西班牙語 (es)" title="西班牙語 (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="法語 (fr)" title="法語 (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="義大利語 (it)" title="義大利語 (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="德語 (de)" title="德語 (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="荷蘭語 (nl)" title="荷蘭語 (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="俄語 (ru)" title="俄語 (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="烏克蘭語 (uk-UA)" title="烏克蘭語 (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="波蘭語 (pl)" title="波蘭語 (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="捷克語 (cs)" title="捷克語 (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="斯洛伐克語 (sk)" title="斯洛伐克語 (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="羅馬尼亞語 (ro)" title="羅馬尼亞語 (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="匈牙利語 (hu)" title="匈牙利語 (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="保加利亞語 (bg)" title="保加利亞語 (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="丹麥語 (da)" title="丹麥語 (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="芬蘭語 (fi)" title="芬蘭語 (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="挪威語 (no)" title="挪威語 (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="瑞典語 (sv)" title="瑞典語 (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="中文 — 簡體 (zh-CN)" title="中文 — 簡體 (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="中文 — 繁體 (zh-TW)" title="中文 — 繁體 (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="日語 (ja)" title="日語 (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="韓語 (ko)" title="韓語 (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="泰語 (th)" title="泰語 (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="越南語 (vi)" title="越南語 (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="印尼語 (id)" title="印尼語 (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="馬來語 (ms)" title="馬來語 (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="菲律賓語 (phi)" title="菲律賓語 (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="印地語 (hi)" title="印地語 (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="古吉拉特語 (gu)" title="古吉拉特語 (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="馬拉地語 (mr)" title="馬拉地語 (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="泰米爾語 (ta)" title="泰米爾語 (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="泰盧固語 (te)" title="泰盧固語 (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="孟加拉語 (bn)" title="孟加拉語 (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="烏爾都語 (ur)" title="烏爾都語 (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="波斯語 (fa)" title="波斯語 (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="阿拉伯語 (ar)" title="阿拉伯語 (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="希伯來語 (he)" title="希伯來語 (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="土耳其語 (tr)" title="土耳其語 (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="亞塞拜然語 (az)" title="亞塞拜然語 (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="斯瓦希里語 (sw)" title="斯瓦希里語 (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="希臘語 (el)" title="希臘語 (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="克羅埃西亞語 (hr)" title="克羅埃西亞語 (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="塞爾維亞語 (sr)" title="塞爾維亞語 (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="立陶宛語 (lt)" title="立陶宛語 (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="愛沙尼亞語 (et)" title="愛沙尼亞語 (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="拉脫維亞語 (lv)" title="拉脫維亞語 (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="斯洛維尼亞語 (sl)" title="斯洛維尼亞語 (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="馬爾他語 (mt)" title="馬爾他語 (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="愛爾蘭語 (ga)" title="愛爾蘭語 (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="卡納達語 (kn)" title="卡納達語 (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="馬拉雅拉姆語 (ml)" title="馬拉雅拉姆語 (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="奧里雅語 (or)" title="奧里雅語 (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="旁遮普語 (pa)" title="旁遮普語 (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="尼泊爾語 (ne)" title="尼泊爾語 (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="僧伽羅語 (si)" title="僧伽羅語 (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="緬甸語 (my)" title="緬甸語 (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="高棉語 (km)" title="高棉語 (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="豪薩語 (ha)" title="豪薩語 (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="約魯巴語 (yo)" title="約魯巴語 (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="伊博語 (ig)" title="伊博語 (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="阿姆哈拉語 (am)" title="阿姆哈拉語 (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="烏茲別克語 (uz)" title="烏茲別克語 (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="喬治亞語 (ka)" title="喬治亞語 (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="亞美尼亞語 (hy)" title="亞美尼亞語 (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="波士尼亞語 (bs)" title="波士尼亞語 (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## 安裝、連接提供者，然後透過一個端點進行路由

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto`需要一條合格的路線。全新安裝可能沒有合格的無金鑰目標，且無金鑰提供者可能會拒絕第三方用戶端。預設情況下，標記為`tos: avoid`提供者（包括Kiro）被排除在自動路由之外；連線帳戶不會覆寫該設定。選擇提供者之前，請參閱[免費套餐指南](docs/getting-started/FREE-TIERS-GUIDE.md)。</sub>

<sub>複製貼上快速入門腳本**Python、 Node.js、 PHP和cURL** : [`examples/quickstart/`](examples/quickstart/).逐步版本：[快速入門](#quick-start)。</sub>

<br/>

<br/>

# 承諾

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# 為什麼是OmniRoute？

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## 由我們的開源夥伴支持

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — 開放前沿智慧 · 2.8T 參數 · 1M token 上下文"/>
  </a>
</p>

> **想成為開源夥伴嗎？** 這些公司支持開源並協助 OmniRoute 持續運作——而且我們會公開說明他們提供的每一個 token 的用途。歡迎聯絡：[diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="public/providers/kimi-logomark-dark.svg">
          <img src="public/providers/kimi-logomark-light.svg" width="64" alt="Kimi（Moonshot AI）"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="創始開源夥伴"/>
    </td>
    <td>
      感謝我們的創始開源夥伴 <b>Kimi（Moonshot AI）</b> 支持本專案！Kimi 是開發開放權重 K2 與 K3 模型系列的 AI 實驗室——<b>Kimi K3</b> 提供 1M token 的上下文視窗、原生視覺能力，以及媲美前沿模型的程式編寫能力，價格僅為封閉模型的一小部分，並且可直接搭配 Claude Code、Codex 及 OmniRoute 支援的所有程式編寫工具使用。
      <br/><br/>
      <b>Kimi 的支持帶來什麼：</b>Kimi 的 API 額度支援 OmniRoute 的 AI 驗證發布流程——也就是<i>由 Kimi K3 支援的合併驗證</i>階段，在每個拉取請求發布前進行審查——以及日常功能開發。OmniRoute 同時提供兩種一級 Kimi 支援方式：直接使用 <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a>（<code>kimi-k3</code>），以及使用 <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code 程式編寫方案</a>（OAuth 與 API 金鑰）。OmniRoute 也是 Kimi 支持計畫中的第一個巴西開源專案。<a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>取得 Kimi API 金鑰，獲得額外 15% 額度 →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="開源夥伴"/>
    </td>
    <td>
      感謝 OmniRoute 的開源夥伴 <b>Cheaper Inference</b> 支持本專案！Cheaper Inference 是依成本排序的閘道，轉售 42 個前沿模型——Claude、GPT-5.x、Gemini、Kimi K3、GLM、DeepSeek、Grok 與 MiniMax——透過單一相容於 OpenAI 的端點提供服務，將每個請求路由至符合條件且價格最低的提供者，而且收費絕不高於模型製造商的牌價。
      <br/><br/>
      <b>OmniRoute 的一級支援：</b>Chat Completions、原生的 <code>/v1/responses</code> 端點、視覺、工具呼叫，以及 3 個影像模型（<code>grok-imagine</code>、<code>nano-banana-pro</code>、<code>nano-banana-2</code>，可透過 <code>cheaperinference/&lt;model&gt;</code> 存取）。<a href="https://cheaperinference.com/?utm_source=omniroute"><b>取得 API 金鑰 →</b></a>
    </td>
  </tr>
</table>

<sub>標有 <code>aff=omniroute</code> 的連結是合作夥伴連結。這些連結會在不增加您任何費用的情況下，為本專案提供資金。</sub>

<br/>

<details open>
<summary><sub><b>🎟️ 聯盟推廣</b> — 來自未贊助我們的提供者的免費註冊優惠券（點擊展開）</sub></summary>

<sub><i>本節僅提供推薦／優惠券代碼。贊助合作關係列於上方的 <b>🤝 由我們的開源夥伴支持</b>。OmniRoute 與此處列出的提供者沒有任何贊助或合作關係——這些是任何人都可以使用的公開優惠券。</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — 推薦連結（官方網站：<a href="https://agentrouter.org">agentrouter.org</a>）· <b>每日 $25 報到額度</b>，使用邀請代碼註冊還可額外獲得 $50（於 2026-11-28 查詢；免費伺服器，預期延遲較高——適合測試，不適合用於正式環境）。自 <b>v3.8.50</b> 起，OmniRoute 提供一級支援：Chat Completions、相容於 Anthropic 的線路格式，以及相容於 OpenAI 的路徑。目前其公開模型清單顯示 <code>gpt-6.1-sol</code> 與 <code>gpt-5.6-sol</code>。<b><a href="https://agentrouter.org/register?aff=70LM">註冊 →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>聯盟連結——OmniRoute 與此提供者沒有任何贊助或合作關係。</i></sub>
    </td>
  </tr>
</table>

<sub>知道其他能提供慷慨免費註冊優惠券、且對 OmniRoute 使用者有幫助的提供者嗎？歡迎建立 issue，我們會將其新增至此處。</sub>

</details>

<br/>

## 組合：旗艦功能

1. **從 `auto` 開始。** 在 OpenAI 相容的用戶端中設定模型。OmniRoute 會從已連線的提供者建立虛擬組合，並即時評分候選項目。
2. **儲存組合以取得更多控制權。** 選擇名稱、目標清單和策略，然後使用該名稱作為模型。策略會設定哪個目標優先，以及如何嘗試其餘目標。

組合會自動在模型之間進行路由。當配額耗盡、提供者失敗或模型遭鎖定時，它會嘗試下一個符合條件且健康的目標。

### 零設定：直接使用 `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

變體可調整權重。最近成功路由會持續使用上次成功的提供者，直到其失敗，然後重新評分。`auto/fast` 和 `auto/cheap` 表達偏好，但不保證使用最快或最便宜的模型。

| 模型 ID             | 行為                                                                                                                                                                                                   |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 平衡的預設權重。                                                                                                                                                                                       |
| `auto/fast`         | 偏好低延遲和健康狀態良好的提供者。                                                                                                                                                                     |
| `auto/cheap`        | 偏好目錄價格較低的模型。                                                                                                                                                                               |
| `auto/coding`       | 以品質優先的程式碼生成權重。                                                                                                                                                                           |
| `auto/smart`        | 以品質優先的權重進行 10% 探索（預設為 5%）。                                                                                                                                                           |
| `auto/lkgp`         | 使用與 `auto` 相同權重的明確最近成功路由。                                                                                                                                                             |
| `auto/subscription` | 僅使用即時驗證的方案配額。沒有可用配額時會傳回 HTTP 503，並避免使用計費式備援。                                                                                                                        |
| `auto/thrifty`      | 方案 → 無金鑰 → 免費 → 便宜 → 進階。可能會使用計費式模型，並在配額和冷卻時間允許時返回方案。                                                                                                           |
| `auto/offline`      | 偏好配額和速率限制的餘裕。請求仍會傳送至您的提供者。                                                                                                                                                   |
| `auto/chaos`        | 並行使用每個提供者的一個模型，預設最多五個，或在設定後最多十個。每個模型各發出一次上游呼叫。傳回排名最高的回覆；若最高排名模型失敗，則傳回最後一個成功的面板回覆。使用 `fusion` 透過裁判模型合成回覆。 |

類別和可選層級的範例包括 `auto/coding:fast`、`auto/coding:free`、`auto/reasoning:pro` 和 `auto/vision`。如果沒有相符的已連線候選項目，請求會傳回 HTTP 503，且候選池會維持精簡。[Auto-Combo 指南](./docs/routing/AUTO-COMBO.md) · [訂閱優先路由](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### 或自行建立：22 種路由策略

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI 接受 22 種策略中的 15 種。儀表板和組合 API 接受全部 22 種。

| 策略                | 行為                                                                                                                                                      |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 使用 16 因素 Auto-Combo 評分器即時排列候選項目。                                                                                                          |
| `cache-optimized`   | 優先選擇可能在快取中保存提示前綴的帳戶。                                                                                                                  |
| `context-optimized` | 優先嘗試已知上下文視窗最大的目標。                                                                                                                        |
| `context-relay`     | 保持您的順序，並在切換帳戶時傳遞對話摘要。                                                                                                                |
| `cost-optimized`    | 依目錄中的輸入權杖價格排序，未知項目置於最後。最終請求成本可能有所不同。                                                                                  |
| `expiry-first`      | 優先使用可能即將到期的配額，先使用距重設時間每小時剩餘量最高的配額。                                                                                      |
| `fill-first`        | 持續使用第一個可用目標，直到其額度用盡或失敗，然後再切換至下一個。                                                                                        |
| `fusion`            | 並行查詢一組目標，並由評審者綜合出一個答案。                                                                                                              |
| `headroom`          | 選擇在 5 小時和每週視窗中可用容量最多的目標。                                                                                                             |
| `jev`               | TypeSafe Jev 會決定您排名清單中的哪些項目執行。開啟 `COMBO_JEV_STRATEGY_ENABLED` 可在每次請求中傳送摘錄，並使用付費 TypeSafe 呼叫。關閉時則套用您的順序。 |
| `least-used`        | 選擇此組合中記錄請求數最少的目標。                                                                                                                        |
| `lkgp`              | 優先嘗試上次成功的提供者，否則維持您的順序。                                                                                                              |
| `p2c`               | 取樣兩個目標，並依成功率和延遲選擇。                                                                                                                      |
| `pipeline`          | 依序將每個步驟的輸出傳送給下一個目標，並僅傳回最終答案。                                                                                                  |
| `priority`          | 依您的順序嘗試目標。工作階段黏著性會保留此順序。                                                                                                          |
| `quota-weighted`    | 略過配額耗盡的帳戶，並依剩餘配額和執行中的負載進行抽取。                                                                                                  |
| `random`            | 每次請求都重新排列。相同的第一個目標可能會重複。                                                                                                          |
| `reset-aware`       | 跨工作階段和每週視窗，評估剩餘配額及距離重設的時間。                                                                                                      |
| `reset-window`      | 嘗試配額視窗最早重設的帳戶。                                                                                                                              |
| `round-robin`       | 依序輪替，預設每個目標連續成功三次。                                                                                                                      |
| `strict-random`     | 從重新洗牌的牌組中發牌，讓每個目標在重複前各自領先一次。                                                                                                  |
| `weighted`          | 依權重抽取第一個目標，其餘目標作為後援。分配結果具有統計性。若需要嚴格輪替，請使用 `round-robin`。                                                        |

配額策略會在提供者回報即時資料時使用這些資料，包括 5 小時和每週訂閱視窗。`fusion` 和 `pipeline` 會為每個請求發出多次上游呼叫。

16 因素評分器會使用配額、健康狀態、成本、延遲、工作適配度、穩定性、層級優先順序、層級親和性、特定性匹配、上下文親和性、快取親和性、工作階段可用性、重設視窗親和性、連線密度、品質和可靠性。權重會依設定檔而異。快取親和性、重設視窗親和性和可靠性預設權重為零。[評分因素](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="顯示所有 22 種公開 OmniRoute 組合路由策略如何選取、排序或串接目標的動畫網格。"/>

在使用 `strategy: "auto"` 的已儲存組合中，`config.routerStrategy` 會選取 `rules`、`score`、`cost` (`eco`)、`latency` (`fast`)、`sla-aware` (`sla`)、`lkgp`、`nadir` 或 `decision`。[自動路由策略](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="八種自動路由策略，以及依群組整理的範例選擇與別名。當 Nadir 和 decision 的決策器無法使用時，會回退至 rules。"/>

### 內建韌性：3 個獨立層級

故障會在三個範圍中分別處理，因此單一故障模型不會拖垮其帳戶，單一故障帳戶也不會拖垮其提供者。

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="OmniRoute 韌性：3 個獨立的自我修復層級，針對不同故障使用適當層級。層級 1，提供者斷路器（整個提供者）：僅在 408/500/502/503/504 時觸發；OAuth 提供者在 8 次失敗後開啟，API 金鑰提供者在 12 次失敗後開啟；60 秒或 30 秒後重設並進入 HALF-OPEN 探測，採用延遲恢復；在 OPEN 期間，組合會重新路由至下一個提供者。層級 2，連線冷卻（單一金鑰或帳戶）：OAuth 的基礎時間為 5 秒，API 金鑰的基礎時間為 3 秒，採用具防止驚群效應保護的指數退避；成功會清除錯誤狀態；一個正在冷卻的金鑰會被跳過，同時其餘的金鑰仍可提供服務。層級 3，模型鎖定（單一模型）：每個模型的 429、404 或存取拒絕只會鎖定該模型，不會鎖定整個連線。終止狀態（遭封禁、已過期、點數耗盡）需等待操作人員處理；它們不是冷卻狀態。"/>

#### 如果整個提供者中斷

**提供者斷路器**在發生 408、500、502、503 或 504 狀態的 8 次（OAuth）或 12 次（API 金鑰）失敗後開啟。組合會在該提供者開啟期間跳過它。經過 60 秒或 30 秒後，會由一次探測請求判斷是否關閉。

#### 如果單一金鑰或帳戶受到速率限制

**連線冷卻**只會暫停該連線，並從 5 秒（OAuth）或 3 秒（API 金鑰）開始採用指數退避。同一提供者的其他金鑰仍會持續提供服務。

#### 如果單一模型遭拒

**模型鎖定**會在該連線上的單一模型發生 429、404 或存取拒絕後，僅封鎖該模型。同一連線上的其他模型仍會持續提供服務。

遭封禁、已過期及點數不足的連線屬於終止狀態，而非冷卻狀態：它們會等待您修復。

<sub>[Auto-Combo 引擎](docs/routing/AUTO-COMBO.md) · [韌性指南](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## OmniRoute有何獨特之處

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊完整方法&amp;每個功能詳細資料與 9router、 OpenRouter、 CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## 支持 OmniRoute

OmniRoute 採用 MIT 授權，並以開放方式維護。如果它為您節省了時間或金錢，以下是協助其保持獨立的方式。贊助絕不會影響路由：贊助買到的是曝光度，而不是排名。

<table>
  <tr><th align="left">方式</th><th align="left">最適合</th><th align="left">連結</th></tr>
  <tr><td nowrap><b>為儲存庫加星號</b></td><td>免費，而且有助於提升曝光度</td><td><a href="https://github.com/cheaper-inference/OmniRoute">為 OmniRoute 加星號</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>一次性或每月贊助。來自個人帳戶的贊助不收取平台費用</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>快速的一次性小費，捐款者無需註冊</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>小額、非正式的心意</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>定期贊助，由非營利組織運作</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>公司、發票</sub></td><td>即將開放：該集體正在等待財務託管方核准，目前尚不接受捐款</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b>（巴西）</td><td>即時且免手續費</td><td>下方的金鑰與 QR 碼</td></tr>
  <tr><td nowrap><b>加密貨幣</b></td><td>BTC、ETH、USDT-TRC20、USDC-Solana（Monero 即將推出）</td><td>下方的地址</td></tr>
</table>

### 以公司身分贊助

公司目前可以透過 GitHub Sponsors，使用 GitHub 組織帳戶進行贊助；該服務為組織提供開立發票的計費方式。[Open Collective 頁面](https://opencollective.com/omniroute) 是為需要發票與公開帳務的公司而設，但必須等財務託管方核准後才會開放。稅務處理方式將取決於該託管方以及您所在的國家／地區。OmniRoute 不保證捐款可享有稅務抵扣。

### PIX（巴西）

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR 碼"/>

金鑰（隨機）：`5d865059-bc44-483a-962d-43ceb80126eb`

Pix 複製貼上：

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### 加密貨幣

<table>
  <tr><th align="left">幣別</th><th align="left">網路</th><th align="left"><img width="2000" height="0" alt=""> 地址</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin（SegWit）</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum（ERC20）</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron（TRC20）</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>地址即將提供</td></tr>
</table>

> [!IMPORTANT]
> 每種幣別只能透過所示的網路傳送。透過錯誤的網路轉帳可能會導致資金遺失。

發現錯誤或有任何意見回饋？請開啟一個[討論](https://github.com/cheaper-inference/OmniRoute/discussions)。

<br/>

<p><strong>開發者備註：</strong>專案可能會在 npm install/postinstall 期間，為方便開發者而產生本機 <code>.env</code> 檔案。此檔案會透過 <code>.gitignore</code> 特意忽略，絕對不可提交。如果意外提交，請輪替任何已暴露的密密，並從歷史記錄中移除該檔案。請參閱 <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>，了解管理本機環境檔案與密密的指引。</p>

## OmniRoute Radar

Radar 是上述免費層級目錄的即時簽署版本，所有人都能免費使用。沒有付費牆，也沒有等待期。它採用選擇加入機制，且僅支援 GET。OmniRoute 用戶端不會向 Radar 傳送任何內容：沒有提示、流量、提供者設定或使用遙測資料。

上述數字來自本版本隨附的目錄。Radar 可在版本發布期間顯示較新的資料。每週都會新增免費方案與促銷活動。請在 Radar 上關注這個實際數字持續增長。

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## 最新消息

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

最新版本。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)。

- **帳戶路由。** 將 Auto 組合帳戶標記為偏好、一般、備援或排除。當偏好的帳戶回應緩慢時，啟用切換至同組其他帳戶的容錯移轉。[Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **新的組合策略。** `expiry-first` 會優先使用即將到期的配額。`jev` 會使用 System One 選擇目標及其備援。[Auto-Combo](docs/routing/AUTO-COMBO.md)
- **依端點設定組合。** 為聊天、搜尋與擷取、嵌入、重新排序、圖片、影片、音樂、OCR 和音訊分別設定目標與策略。[PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **代理式管線。** 如果工具回合重複且結果未變，或連續發生錯誤，控制權會返回規劃器。[PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API 金鑰控制。** 不含密密的情況下儲存可重複使用的原則，並為每個金鑰設定滾動五小時的支出上限。[金鑰範本](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **提供者登入。** 使用「使用 ChatGPT 登入」存取公開的 Responses API，或使用工作或學校帳戶登入 Microsoft 365 Copilot。[PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **新的提供者。** Replicate 新增聊天功能，另有適用於 Cerebrium、Hetzner Inference 和 Grokified 的新連接器。[PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

重新設計的儀表板、團隊成本中心、用於 API 存取的 Entra ID、儀表板雙因素登入，以及 Kubernetes 資訊清單。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)。

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

無頭模式、模型探索篩選條件、依金鑰固定模型、Nadir 路由器，以及 LLMLingua 壓縮 sidecar。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)。

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

訂閱優先路由、`quota-weighted` 策略、協調儀表板、擴充的語言支援，以及 OpenCode v2 外掛程式。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)。

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge、可選加入的 Radar 目錄、OmniConductor 機群委派，以及支援將桌面應用程式連線至執行中的伺服器。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)。

如需所有變更，請參閱 [CHANGELOG.md](CHANGELOG.md)；如需規劃中的工作，請參閱 [ROADMAP.md](ROADMAP.md)。

<br/>

## 相容的 CLI 與程式碼代理

儀表板目錄列出 **39 個整合**（28 個程式碼工具與 11 個代理）。CLI manifest 另外加入 Gemini CLI（使用 `omniroute run` 啟動），以及它只能偵測到的四個工具。在所有這些工具中，**8 個**可使用 `omniroute run` 啟動、**12 個**可使用 `omniroute configure` 設定，且 **16 個**具有專用的 `setup-*` 命令。請選擇符合您需求的方式。

### 如果您想使用一個命令啟動工具

`omniroute run` 會在工具的環境中啟動工具，並設定 OmniRoute 的 URL 與金鑰。不會將任何內容寫入磁碟。

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/anthropics/claude-code"><img src="./public/providers/claude.svg" width="40" height="40" alt="Claude Code"/><br/><sub><b>Claude Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/openai/codex"><img src="./public/providers/codex.svg" width="40" height="40" alt="Codex CLI"/><br/><sub><b>Codex CLI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/gemini.svg" width="40" height="40" alt="Gemini CLI"/><br/><sub><b>Gemini CLI</b></sub></td>
    <td align="center" width="96"><a href="https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" height="40" alt="Qwen Code"/><br/><sub><b>Qwen Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/anomalyco/opencode"><img src="./docs/assets/cli-icons/opencode-tile.svg" width="40" height="40" alt="OpenCode"/><br/><sub><b>OpenCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://aider.chat/docs/config/options.html"><img src="./docs/assets/cli-icons/aider-tile.svg" width="40" height="40" alt="Aider"/><br/><sub><b>Aider</b></sub></a></td>
    <td align="center" width="96"><a href="https://block.github.io/goose/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/goose.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/goose.svg" width="40" height="40" alt="Goose"/></picture><br/><sub><b>Goose</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/whycorporation/whycodes"><img src="./docs/assets/cli-icons/whycodes-tile.svg" width="40" height="40" alt="WhyCodes"/><br/><sub><b>WhyCodes</b></sub></a></td>
  </tr>
</table>

```bash
omniroute run claude   --model openai/gpt-5.4          # Claude Code
omniroute run codex    --model glm/glm-5.2             # Codex CLI
omniroute run aider    --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose    --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen     --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute setup-whycodes && omniroute run whycodes --model glm/glm-5.2

# 或以互動方式選擇提供者與模型，並寫入工具自己的設定：
omniroute configure codex   # 也可以是：claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

每個命令都會遵循目前的遠端內容（`omniroute connect <host>`）。`--dry-run` 會列印確切的環境變數與引數，但不會執行任何操作；`--api-key-env NAME` 則可避免將金鑰留在 shell 歷程記錄中。Qwen Code 與 Gemini CLI 會在結束時刪除的暫時主目錄中執行。WhyCodes 只會從 `config.toml` 讀取其提供者，因此請先執行一次 `setup-whycodes`，再執行 `run whycodes`。→ [CLI 整合](docs/guides/CLI-INTEGRATIONS.md)

### 如果您想讓 OmniRoute 寫入工具的設定

`omniroute configure <tool>` 可讓您選擇提供者與模型，然後寫入工具自己的設定檔。上述八個啟動目標都支援此功能，以下四個工具也支援。另有四個工具改用專用的 `setup-*` 命令。

<table>
  <tr>
    <td align="center" width="96"><a href="https://docs.cline.bot/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/cline.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cline.svg" width="40" height="40" alt="Cline"/></picture><br/><sub><b>Cline</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.continue.dev/"><img src="./public/providers/continue.svg" width="40" height="40" alt="Continue"/><br/><sub><b>Continue</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Kilo-Org/kilocode"><img src="./docs/assets/cli-icons/kilo-tile.svg" width="40" height="40" alt="Kilo Code"/><br/><sub><b>Kilo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://5dive.ai"><img src="./docs/assets/cli-icons/5dive-tile.svg" width="40" height="40" alt="5dive"/><br/><sub><b>5dive</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.cursor.com/settings/models"><img src="./public/providers/cursor.svg" width="40" height="40" alt="Cursor"/><br/><sub><b>Cursor</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.roocode.com/"><img src="./docs/assets/cli-icons/roocode-themed.svg" width="40" height="40" alt="Roo Code"/><br/><sub><b>Roo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/charmbracelet/crush"><img src="./docs/assets/cli-icons/crush-tile.svg" width="40" height="40" alt="Crush"/><br/><sub><b>Crush</b></sub></a></td>
    <td align="center" width="96"><a href="https://zed.dev/docs/ai/llm-providers#openai-api-compatible"><img src="./public/providers/zed-hosted.svg" width="40" height="40" alt="Zed"/><br/><sub><b>Zed</b></sub></a></td>
  </tr>
</table>

| <img width="2000" height="0" alt=""> 工具                                                    | 命令                           | 寫入內容                         |
| -------------------------------------------------------------------------------------------- | ------------------------------ | -------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json          |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml             |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json          |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json            |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml      |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml          |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json   |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml          |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json    |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive 驗證設定檔                 |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | 無；列印 Cursor 設定步驟         |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo 匯入 JSON 和 autoImport 指標 |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json       |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                |

### 如果您的工具僅接受基底 URL

這些目錄項目在儀表板中都有各自的工具指南。將工具的 OpenAI 或 Anthropic 相容基底 URL 設定為 `http://localhost:20128/v1`，並使用 OmniRoute API 金鑰。其中有三個工具（Factory Droid、Cursor Agent CLI 和 Warp AI）僅部分支援自訂基底 URL。

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/Hmbown/CodeWhale"><img src="./docs/assets/cli-icons/codewhale-tile.svg" width="40" height="40" alt="CodeWhale"/><br/><sub><b>CodeWhale</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/hunterbown/deepseek-tui"><img src="./public/providers/deepseek.svg" width="40" height="40" alt="DeepSeek TUI"/><br/><sub><b>DeepSeek TUI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/factory.svg" width="40" height="40" alt="Factory Droid"/><br/><sub><b>Factory Droid</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/antinomyhq/forge"><img src="./docs/assets/cli-icons/forge-tile.svg" width="40" height="40" alt="ForgeCode"/><br/><sub><b>ForgeCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://x.ai/cli"><img src="./public/providers/grok.svg" width="40" height="40" alt="Grok Build"/><br/><sub><b>Grok Build</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes Agent"/></picture><br/><sub><b>Hermes Agent</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/1jehuang/jcode"><img src="./docs/assets/cli-icons/jcode-tile.svg" width="40" height="40" alt="jcode"/><br/><sub><b>jcode</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.letta.com"><img src="./docs/assets/cli-icons/letta-tile.svg" width="40" height="40" alt="Letta CLI"/><br/><sub><b>Letta CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/can1357/oh-my-pi"><img src="./docs/assets/cli-icons/omp-tile.svg" width="40" height="40" alt="Oh My Pi"/><br/><sub><b>Oh My Pi</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/openclaw.svg" width="40" height="40" alt="OpenClaw"/><br/><sub><b>OpenClaw</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://github.com/badlogic/pi"><img src="./docs/assets/cli-icons/pi-tile.svg" width="40" height="40" alt="Pi"/><br/><sub><b>Pi</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/PrimeIntellect-ai/prime-agent"><img src="./docs/assets/cli-icons/prime-agent-tile.svg" width="40" height="40" alt="Prime Agent"/><br/><sub><b>Prime Agent</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/leonardcser/smelt"><img src="./docs/assets/cli-icons/smelt-tile.svg" width="40" height="40" alt="Smelt"/><br/><sub><b>Smelt</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/asheshgoplani/agent-deck"><img src="./docs/assets/cli-icons/agent-deck-tile.svg" width="40" height="40" alt="Agent Deck"/><br/><sub><b>Agent Deck</b></sub></a></td>
    <td align="center" width="96"><a href="https://code.visualstudio.com/docs/copilot/overview"><img src="./public/providers/copilot.svg" width="40" height="40" alt="GitHub Copilot"/><br/><sub><b>GitHub Copilot</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://docs.cursor.com/advanced/api"><img src="./public/providers/cursor.svg" width="40" height="40" alt="Cursor Agent CLI"/><br/><sub><b>Cursor Agent CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.openinterpreter.com/"><img src="./docs/assets/cli-icons/interpreter-tile.svg" width="40" height="40" alt="Open Interpreter"/><br/><sub><b>Open Interpreter</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Gitlawb/openclaude"><img src="./docs/assets/cli-icons/openclaude-tile.svg" width="40" height="40" alt="OpenClaude"/><br/><sub><b>OpenClaude</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.warp.dev/"><img src="./docs/assets/cli-icons/warp-tile.svg" width="40" height="40" alt="Warp AI"/><br/><sub><b>Warp AI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="自訂 CLI"/><br/><sub><b>Custom CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### 如果您的工具沒有基底 URL 設定，或只能被偵測到

這些工具不接受自訂基底 URL。ZCode 會透過其本機應用程式伺服器連線，Antigravity 和 Kiro 則透過 OmniRoute 的 MITM 目標連線，而 Hermes 僅提供指南專用項目（請使用 Hermes Agent 進行基底 URL 設定）。Amp、Devin CLI、Qoder CLI 和 Windsurf 能在您的電腦上被偵測到，但不在目錄中。

<table>
  <tr>
    <td align="center" width="96"><a href="https://zcode.z.ai"><img src="./public/providers/zhipu.svg" width="40" height="40" alt="ZCode"/><br/><sub><b>ZCode</b></sub></a></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes"/></picture><br/><sub><b>Hermes</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/antigravity-tile.svg" width="40" height="40" alt="Antigravity"/><br/><sub><b>Antigravity</b></sub></td>
    <td align="center" width="96"><img src="./public/providers/kiro.svg" width="40" height="40" alt="Kiro"/><br/><sub><b>Kiro</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/amp-tile.svg" width="40" height="40" alt="Amp"/><br/><sub><b>Amp</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/devin-tile.svg" width="40" height="40" alt="Devin CLI"/><br/><sub><b>Devin CLI</b></sub></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="40" height="40" alt="Qoder CLI"/></picture><br/><sub><b>Qoder CLI</b></sub></td>
    <td align="center" width="96"><img src="./public/providers/windsurf.svg" width="40" height="40" alt="Windsurf"/><br/><sub><b>Windsurf</b></sub></td>
  </tr>
</table>

### 另外已回報可正常運作

deyin.ai 和 Zoo Code 不在目錄或 CLI manifest 中。請將它們設定為通用的 OpenAI 相容用戶端。

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>灰色文字圖塊表示其圖示未儲存在此儲存庫中的工具；它們是佔位圖，而非這些專案的標誌。各工具的設定 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode 套件：[`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin)（OpenCode v1，由 `omniroute setup opencode` 安裝）以及 [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2)（OpenCode v2）。較舊的 `@omniroute/opencode-provider` 已淘汰。</sub>

<a id="ai-providers"></a>

## 431 個AI提供者，其中 74 個可免費訪問

每個數字都有不同的意義。它們中沒有一個被添加到另一個。

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>聊天目錄：來自 255 個提供者的靜態模型清單、3,335 個provider/model對、1,614 個不同的原始模型IDs。</sub>

### 每個主要實驗室都透過一個端點—

<div align="center">

<table>
  <tr>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/openai.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/openai.svg" width="40" alt="OpenAI"/></picture><br/><sub>OpenAI</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/claude-color.svg" width="40" alt="Anthropic"/><br/><sub>Anthropic</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/gemini-color.svg" width="40" alt="Gemini"/><br/><sub>Gemini</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/grok.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/grok.svg" width="40" alt="xAI Grok"/></picture><br/><sub>xAI Grok</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/deepseek-color.svg" width="40" alt="DeepSeek"/><br/><sub>DeepSeek</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/mistral-color.svg" width="40" alt="Mistral"/><br/><sub>Mistral</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" alt="Qwen"/><br/><sub>Qwen</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/meta-color.svg" width="40" alt="Meta Llama"/><br/><sub>元Llama</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/groq.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/groq.svg" width="40" alt="Groq"/></picture><br/><sub>Groq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nvidia-color.svg" width="40" alt="NVIDIA"/><br/><sub>NVIDIA</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/minimax-color.svg" width="40" alt="MiniMax"/><br/><sub>MiniMax</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cohere-color.svg" width="40" alt="Cohere"/><br/><sub>Cohere</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>困惑</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>顯示了 431 個註冊提供者中的 18 個。在[Provider Reference](docs/reference/PROVIDER_REFERENCE.md)中查看所有內容。</sub>

</div>

### 每天或每月免費

這些提供者提供定期或無鑰匙免費存取。

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>基洛網關</b><br/><sub>再次發生的<br/>基洛自動免費， Tencent Hy3<br/>12 免費模型，無公開代幣上限</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>有要求的</b><br/><sub>再次發生的<br/>GPT-OSS 120B、Nemotron 3 Nano 30B<br/>約200個requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>AI GLM</b><br/><sub>再次發生的<br/>GLM-4.7-快閃記憶體、 GLM-4.5-快閃記憶體<br/>沒有公佈代幣上限</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>再次發生的<br/>ERNIE 4.0 8K<br/>沒有公佈代幣上限</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>授粉</b><br/><sub>免鑰匙<br/>24款，免鑰匙<br/>盡力匿名訪問</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare工人AI</b><br/><sub>日常的<br/>9 款<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>再次發生的<br/>Gemma 4 31B、Nemotron 3.5 Super<br/>約40個RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>日常的<br/><code>:free</code>模型<br/>一次性充值 10 美元即可將上限提高至 1,000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>再次發生的<br/>Gemini 2.5 Flash、 Gemini 3 Flash 預覽<br/>速率有限，沒有公佈的代幣上限</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>日常的<br/>GPT-OSS 120B、GPT-OSS 20B<br/>每個模型的每日上限</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>每月<br/>指揮A家族<br/>約800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>變形</b><br/><sub>每月<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### 試用和註冊積分

這些試用和註冊積分是一次性優惠，會過期或過期。

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7，GPT-OSS 120B<br/>一次性 5 美元積分，有效期 30 天。需要刷卡。</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-預覽版， Kimi-K3<br/>9 個型號的註冊積分</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow列出的$0型號<br/>1 美元積分，身份驗證後可加 0 美元模型</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro、V4 快閃記憶體<br/>註冊時可獲得 500 萬代幣，無卡</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4、 GLM 5.1<br/>1 美元入門積分</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>雙曲線</b><br/><sub>QwQ 32B、 DeepSeek R1<br/>$1–5 試用積分</sub></td>
  </tr>
</table>

提供者限制和資格變更；在依賴配額之前檢查提供者。完整目錄→[提供者參考](docs/reference/PROVIDER_REFERENCE.md)· 限制、池和預算數學→[免費套餐](docs/reference/FREE_TIERS.md)· 即時使用→ <code>/dashboard/free-tiers</code>

## OmniRoute運行的地方

> 一台伺服器，許多家庭：全域 npm 安裝、容器、桌面應用程式、 macOS選單列或 Android 手機。然後客戶端從瀏覽器、 VS Code 或OpenCode連接到它。

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### 運行伺服器

<table>
  <tr><th align="left">平台</th><th align="left">安裝</th><th align="left">筆記</th></tr>
  <tr><td align="left" nowrap><b>npm（Node.js）</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows、 macOS和Linux。 Node.js <code>&gt;=22.22.2 &lt;23</code>或<code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code>和<code>linux/arm64</code>。早期圖像和<code>next</code>頻道保留在<code>diegosouzapw/omniroute</code>上</td></tr>
  <tr><td align="left" nowrap><b>波德曼</b></td><td align="left" nowrap><code>podman compose</code>或四聯體</td><td align="left">現成單位 <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>無頭伺服器/ VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">僅限API ，儀表板關閉。硬化的 Compose 捆綁包 <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>桌面應用程式（Electron）</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">從發行版下載</a></td><td align="left">Windows <code>.exe</code>、 macOS <code>.dmg</code> （Intel 和 Apple Silicon）、 Linux <code>.AppImage</code>和<code>.deb</code> （x64 和 arm64）</td></tr>
  <tr><td align="left" nowrap><b>來自CLI系統托盤</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS、 Windows和圖形Linux。托盤選單可開啟儀表板和日誌、切換自動啟動、停止伺服器</td></tr>
  <tr><td align="left" nowrap><b>macOS選單列 (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">社區應用程式。監督並自動更新伺服器。蘋果矽， macOS 13 +。 <a href="#omniroutetray">詳情如下</a></td></tr>
  <tr><td align="left" nowrap><b>安卓（Termux）</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">無根。需要 Node 22.x 或 24.x +以及本機模組的建置工具。禁用電池優化以保持其運行</td></tr>
  <tr><td align="left" nowrap><b>從源頭</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">破解它並做出貢獻</td></tr>
</table>

> [!NOTE]
> **Node.js是受支援的運行時。**盡力相容路徑允許`bun install -g omniroute`在`bun:sqlite`上啟動，而無需相同的支援保證。

### 連接到正在運行的伺服器

<table>
  <tr><th align="left">客戶</th><th align="left">如何</th><th align="left">筆記</th></tr>
  <tr><td align="left" nowrap><b>瀏覽器/ PWA</b></td><td align="left" nowrap>打開儀表板→ “新增至主畫面”/“安裝應用程式”</td><td align="left">Android、 iOS和桌面Chrome/Edge.全螢幕運作並快取靜態資源；伺服器必須保持可存取以進行路由</td></tr>
  <tr><td align="left" nowrap><b>VS代碼Copilot聊天</b></td><td align="left" nowrap>安裝 <b>OmniCopilot</b> 擴大</td><td align="left">原生Copilot聊天選擇器中的OmniRoute模型。 <a href="#omnicopilot">詳情如下</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code>或<code>@omniroute/opencode-provider</code></td><td align="left">為您的網關寫入OpenCode提供者配置</td></tr>
</table>

### 分佈快照

採集於2026年12月6日。

| 措施                      |       數數 | 範圍                                                                                               |
| ------------------------- | ---------: | -------------------------------------------------------------------------------------------------- |
| npm 下載量，過去 30 天    |   300,000+ | `omniroute`, 收集日期前 30 天                                                                      |
| Docker拉動，兩個影像      | 2,320,000+ | `diegosouzapw/omniroute`和`cheaperinference/omniroute`，自 2026 年 2 月起                          |
| 所有GitHub發布資產下載    |   677,000+ | 安裝程式以及更新清單、來源檔案、 SBOMs和可選包                                                     |
| 自首次發布以來 npm 下載量 | 1,450,000+ | `omniroute`, 2026 年 2 月 14 日 – 11 月 15 日                                                      |
| Docker拉，歷史形象        |  2,167,893 | `diegosouzapw/omniroute`, 2026 年 2 月 – 11 月 29 日                                               |
| Docker拉動，組織形象      |      7,906 | `cheaperinference/omniroute`，官方圖片，2026 年 11 月 16 日至 29 日                                |
| 桌面安裝程式下載          |   201,000+ | 截至 2026 年 11 月 16 日，已發布以`.exe`、 `.dmg`、 `.AppImage`或`.deb`結尾的資產，共有 283 個版本 |
| OmniCopilot, VS代碼市場   |    54,400+ | 截至 2026 年 12 月 2 日的市場`install`統計數據                                                     |
| OmniCopilot,打開VSX       |    23,800+ | 開放VSX `downloadCount`，截至 2026 年 12 月 2 日                                                   |
| OmniRouteTray DMG下載     |     1,600+ | 截至 2026 年 11 月 16 日的所有`zoispag/omniroute-tray`版本                                         |

<sub>收集器每天更新前三行，其餘每一行都是在其「範圍」儲存格中註明日期的手動調查。下載、安裝和拉取不是唯一的用戶，每行都有自己的範圍，因此行不會添加在一起。來源：npm 下載API、 Docker Hub API、 GitHub發布API、Visual Studio Marketplace 畫廊API、開啟VSX API。上面的徽章即時更新。</sub>

<sub>指南： [Docker](docs/guides/DOCKER_GUIDE.md) ·[無頭模式](docs/guides/HEADLESS.md)·[桌面](docs/guides/ELECTRON_GUIDE.md)· [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) ·[選單列托盤](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: VS程式碼中的OmniRoute原生Copilot聊天

> 沒有新的側邊欄，也沒有新的聊天UI。您的OmniRoute服務的每個聊天模型都會出現在**您已使用的Copilot聊天模型選擇器**，和Copilot的代理模式、工具呼叫、 MCP伺服器和自訂指令繼續在您選擇的模型上工作。

安裝**OmniCopilot** ，啟動你的OmniRoute伺服器（副檔名預設為`http://localhost:20128`），然後開啟Copilot聊天→模型選擇器→**管理模型...** →**OmniRoute**並勾選您想要的型號。您也可以在編輯器中打開**擴充**查看、搜尋**“OmniRoute”**然後單擊**安裝**。

<table>
  <tr><th align="left">店鋪</th><th align="left">安裝</th><th align="left">編輯</th><th align="right">快照，2026 年 12 月 2 日</th></tr>
  <tr><td align="left" nowrap><b>VS代碼市場</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">迭戈蘇扎普w.omnicopilot</a></td><td align="left">VS程式碼穩定和 Insiders</td><td align="right">54,400 個+安裝</td></tr>
  <tr><td align="left" nowrap><b>開啟VSX註冊表</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor、 Windsurf、 VSCodium、Theia、代碼伺服器、Gitpod、 Antigravity、 Kiro</td><td align="right">23,800 次+下載</td></tr>
</table>

<sub>兩家商店的當前版本： <b>1.5.3</b> （發佈於 2026 年 11 月 29 日）。 Marketplace 安裝量和 Open VSX下載量是不同的指標，不會相加。分叉必須實作VS Code 的聊天提供者API才能顯示模型。</sub>

<table>
  <tr><th align="left">能力</th><th align="left">你得到什麼</th></tr>
  <tr><td align="left" nowrap><b>代理模式和工具呼叫</b></td><td align="left">在VS Code 的本地語言模型提供者API上運行，因此Copilot的代理模式、工具、 MCP伺服器和指令保持不變。超過 64 個字元的MCP工具名稱在線路上被縮短並恢復</td></tr>
  <tr><td align="left" nowrap><b>想像</b></td><td align="left">OmniRoute目錄中標記為具有視覺功能的模型接受聊天中的圖像附件</td></tr>
  <tr><td align="left" nowrap><b>流式推理</b></td><td align="left">思考模型將其推理顯示在答案之上。在VS代碼 1.120 +上，a <b>思考努力</b> 菜單發送<code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>選擇器中的價格和組合</b></td><td align="left">每個型號都會顯示其價格和上下文視窗。 OmniRoute組合顯示為模型，及其策略和步驟</td></tr>
  <tr><td align="left" nowrap><b>連接與使用</b></td><td align="left">狀態列點、每日限制百分比和活動列面板，其中包含您的金鑰支出和提供者配額（需要 v3.8.50 或更高版本的OmniRoute伺服器）</td></tr>
  <tr><td align="left" nowrap><b>鑰匙妥善保管</b></td><td align="left">VS代碼SecretStorage （OS鑰匙串）中的API鑰，綁定到保存它的伺服器。每個工作區的可選密鑰</td></tr>
  <tr><td align="left" nowrap><b>編碼CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code>為Codex CLI、 Claude Code、 Cline、Continue、 Cursor、Aider、 OpenCode等編寫OmniRoute設定檔</td></tr>
  <tr><td align="left" nowrap><b>選項卡中的儀表板</b></td><td align="left">當使用<code>DASHBOARD_ALLOW_EMBED=vscode</code>建立伺服器時，在編輯器標籤中開啟OmniRoute儀表板；否則它會回退到瀏覽器</td></tr>
  <tr><td align="left" nowrap><b>42種語言</b></td><td align="left">副檔名UI遵循您的VS程式碼顯示語言</td></tr>
</table>

> [!NOTE]
> **要求。** OmniCopilot需求**VS代碼 1.104 +** 。從**VS代碼1.122** ，提供者模型無需GitHub登入或Copilot方案即可運作；舊版本也需要登入Copilot方案。內聯補全和基於嵌入的功能位於提供者API之外，但仍需要GitHub Copilot。在Copilot Business/Enterprise上，管理員可以停用第三方模型提供者。上游使用遵循每個提供者自己的定價和配額。

<sub>來源、問題和發布： [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT)。設定、選擇器計數、儀表板標籤和故障排除： [VS代碼Copilot聊天指南](docs/guides/VSCODE-COPILOT.md)。</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: macOS選單列中的OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)**讓`omniroute serve`從功能表列運行：它啟動伺服器，在重新啟動後保持活動狀態並就地更新，沒有終端保持開啟狀態。它使用[Tauri v2](https://v2.tauri.app/)構建，提供自己簽署的 Node 24 運行時和應用程式擁有的OmniRoute安裝，並共享您現有的`~/.omniroute/`配置和資料庫。

<table>
  <tr><th align="left">特徵</th><th align="left">它的作用</th></tr>
  <tr><td align="left" nowrap><b>伺服器監管</b></td><td align="left">產生<code>omniroute serve</code>或採用已運行的實例；一鍵重啟</td></tr>
  <tr><td align="left" nowrap><b>網關健康狀況</b></td><td align="left">一條狀態列中的活動提供者、p95 延遲、提示快取率和開路斷路器</td></tr>
  <tr><td align="left" nowrap><b>配額</b></td><td align="left">提供者配額欄和Claude session/weekly限制以及重設倒數計時，顯示為剩餘百分比或已使用百分比；隱藏您不需要的帳戶</td></tr>
  <tr><td align="left" nowrap><b>成本與趨勢</b></td><td align="left">今天、昨天、1D、7D 或 30D 的支出，以美元或代幣形式，加上 30 天的使用迷你圖</td></tr>
  <tr><td align="left" nowrap><b>自動更新</b></td><td align="left">就地安裝新的OmniRoute版本：分階段安裝、原子交換、失敗時回滾。也標記較新的托盤版本</td></tr>
  <tr><td align="left" nowrap><b>醫生、日誌、儀表板</b></td><td align="left">透過連接埠連結進行一鍵診斷、伺服器日誌和儀表板</td></tr>
  <tr><td align="left" nowrap><b>僅托盤，從登入時開始</b></td><td align="left">沒有停靠圖示；跟隨活動空間，包括全螢幕應用程式；登入時可選啟動</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon、 macOS 13 Ventura 或更新版本。最新發布 <b>v0.1.22</b>; <b>1,600 次+ DMG下載</b> 截至 2026 年 11 月 16 日的各個版本。想要下載嗎？從以下位置取得<code>.dmg</code> <a href="https://github.com/zoispag/omniroute-tray/releases">發布</a>;該構建是臨時簽名的，因此運行<code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code>一次（Homebrew 會為您執行此操作）。<br/>一個社區項目 <a href="https://github.com/zoispag">@zoispag</a> (MIT)，不是官方OmniRoute版本。</sub>

<br/>

## 私有且本機優先

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="私有且本機優先 — OmniRoute 的閘道與控制平面在您的電腦上執行。提示會傳送至針對每個請求所選取的上游提供者；OmniRoute 不會加入託管的提示處理跳點，且遙測預設為停用。認證資料會以 AES-256-GCM 靜態加密；控制措施包括 API 金鑰範圍限定、IP 篩選、速率限制、提示注入防護、上游標頭清除、選擇性 PII 編輯、經過清理的錯誤，以及本機 SQLite 稽核追蹤。OmniRoute 採用 MIT 授權並可自行託管。"/>

<sub>📖 [授權](docs/architecture/AUTHZ_GUIDE.md) · [防護措施](docs/security/GUARDRAILS.md) · [合規性](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## 完整 CLI、MCP 與 A2A

> OmniRoute 隨附命令列用戶端，包含 **91 個頂層命令與命令群組**（計入子命令後共 754 個命令）、**具備 110 個工具與 33 個範圍的 MCP 伺服器**，以及 **具備 6 項技能的 A2A 代理程式**。指令碼、終端機與 AI 代理程式都能操作同一個閘道。

### 真正的 CLI，而不只是 `start`

```bash
omniroute                 # 啟動閘道與儀表板（連接埠 20128）
omniroute setup           # 引導式首次執行精靈
omniroute repl            # 終端機中的互動式聊天（/model /combo /skill /memory）
omniroute chat "hello"    # 單次提示；也會讀取 --file 或 --stdin
omniroute doctor          # 檢查設定、資料庫、連接埠、Node 執行環境與原生相依項目
```

全域 `--output table|json|jsonl|csv` 旗標讓相同命令可用於指令碼與 CI。

### 遠端模式：筆記型電腦上的 CLI，伺服器上的 OmniRoute

登入遠端伺服器一次。CLI 會將其儲存為**內容**，之後的命令會一直針對該伺服器執行，直到您切換回來。

```bash
omniroute connect omniroute.example.com          # 詢問密碼，將具範圍限定的權杖儲存為內容
omniroute models                                 # 針對遠端伺服器執行
omniroute configure codex                        # 選取遠端模型，寫入本機 Codex 設定檔
omniroute tokens create --name ci --scope read   # 為另一台機器產生範圍更窄的權杖
omniroute contexts use default                   # 切換回本機伺服器
```

| 權杖範圍 | <img width="2000" height="0" alt=""> 可執行的操作 |
| -------- | ------------------------------------------------- |
| `read`   | 列出與檢查：模型、狀態、記錄、使用量              |
| `write`  | `read` 加上設定與套用：用戶端設定、金鑰、設定     |
| `admin`  | `write` 加上管理：權杖、提供者、服務、原則        |

未指定通訊協定的主機會取得 `http://` 與連接埠 20128；當伺服器位於 TLS 後方時，請傳入完整的 `https://` URL。無論權杖為何，能夠產生程序的路由都僅限於迴路位址。
<sub>[遠端模式指南](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI 執行 omniroute providers list、omniroute combo list 和 omniroute health 並顯示範例資料的動畫終端機示範，背景輪播 91 個頂層命令與群組：providers、oauth、keys、combo、nodes、models、cache、compression、cost、usage、quota、health、resilience、telemetry、logs、audit、mcp、a2a、cloud、memory、skills、eval、doctor、repl、tunnel、backup、sync、webhooks、policy、pricing、translator、simulate 等。"/>

</div>

### 連線代理程式

代理程式或您自己的程式碼，可以透過以下任一介面來驅動路由、提供者、組合、快取、壓縮與記憶體。HTTP 路徑由閘道提供，預設位於 `http://localhost:20128`。

| 介面                     | 端點或命令                 | 用途                                                             |
| ------------------------ | -------------------------- | ---------------------------------------------------------------- |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop、Cursor 與其他本機 MCP 用戶端                     |
| MCP over Streamable HTTP | `/api/mcp/stream`          | 遠端 MCP 用戶端：110 個工具、33 個範圍，每次呼叫都會寫入稽核記錄 |
| MCP over SSE             | `/api/mcp/sse`             | 仍使用 SSE 傳輸的用戶端                                          |
| A2A 探索                 | `/.well-known/agent.json`  | 代理程式卡片：告知其他代理程式 OmniRoute 能做什麼                |
| A2A 執行                 | `POST /a2a`                | JSON-RPC 2.0 工作，可同步執行或透過 SSE 串流，涵蓋 6 項技能      |
| REST API                 | `/v1/*`                    | 相容於 OpenAI 的聊天、Responses、嵌入、影像、音訊與 OCR API      |
| Webhooks                 | `/api/webhooks`            | 傳送至 Slack、Discord、Telegram 或任何具 HMAC 簽章的 URL         |
| 遠端 CLI                 | `omniroute connect <host>` | 使用具範圍限定的存取權杖驅動遠端執行個體                         |

六項 A2A 技能為 `smart-routing`、`quota-management`、`provider-discovery`、`cost-analysis`、`health-report` 與 `list-capabilities`。

**連線前：**

- **MCP over HTTP 預設停用。** 使用 `omniroute mcp enable --transport streamable-http` 啟用，或從儀表板的 Endpoints 頁面啟用。一次只能啟用一個 HTTP 傳輸：`streamable-http` 提供 `/api/mcp/stream`，`sse` 提供 `/api/mcp/sse`。
- **A2A 預設停用。** 請在儀表板的 Endpoints 頁面啟用。之後 `POST /a2a` 會遵循與 `/v1` 相同的 API 金鑰規則。
- **遠端 MCP 需要適用的金鑰。** `/api/mcp/*` 預設只回應迴路位址。從其他主機連線時，請傳送具有 `manage` 或 `admin` 的金鑰（所有工具），或具有 `mcp:connect` 以及您所需工具範圍的金鑰。對於不具備 `manage`/`admin` 的金鑰，一律會強制執行工具範圍。

```bash
# 透過 MCP 將 OmniRoute 工具集提供給 Claude Code：
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP 伺服器](docs/frameworks/MCP-SERVER.md) · [A2A 伺服器](docs/frameworks/A2A-SERVER.md) · [代理程式通訊協定](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [路由防護層級](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## 自動節省 15–95% 的 Token

### 運作方式 — 管線、架構與節省計算

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute 壓縮管線：一個說明性的 10,000-token 用戶端請求會通過 13 個可組合引擎 — Session-Dedup、CCR、Lite、RTK、Responses Tool Output、Headroom、Relevance、Caveman、Aggressive、LLMLingua-2、Ultra 和 OmniGlyph — 在文件所示的堆疊範例中，最終可以以約 1,080 個 token 傳送至提供者。結構化內容受到保留防護機制和逐步保真度閘門的保護；明確的有損或實驗模式可能會轉換符合條件的內容。"/>

預設的堆疊組合會執行 `RTK → Caveman`。當兩者作用於相同的工具／上下文承載內容時，節省效果會相互疊加：

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

程式碼區塊、URL、JSON 和結構化資料受到保留引擎的**始終保護**。

> **為什麼要使用大量 token，當少量 token 就能完成工作？** 每個請求都會**透明地**通過 OmniRoute 的壓縮管線 — 無需變更用戶端。現在它是一個依序執行的**13 個可組合引擎堆疊**，可根據每個路由組合進行混搭 — 建立在 [RTK](https://github.com/rtk-ai/rtk)、[Caveman](https://github.com/JuliusBrussee/caveman)（⭐ 90K+）、[LLMLingua-2](https://github.com/microsoft/LLMLingua) 和 [Troglodita](https://github.com/leninejunior/troglodita)（PT-BR）的理念之上。

<a id="engine-stack"></a>

### 13 個引擎堆疊

引擎會依管線順序執行；每個引擎都可針對每個組合獨立切換與設定：

<table>
  <tr><th align="center">#</th><th align="left">引擎</th><th align="left">功能</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">移除跨回合重複的內容（以內容定址、跨回合）</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">將大型區塊封存於擷取標記後方，並在需要時擷取</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">空白字元 + 圖片 URL 修剪（低延遲基線）</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">智慧型工具結果篩選、去重與截斷（感知命令）</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">針對 shell／修補程式／搜尋／建置輸出的無損優先 JSON + 有界診斷壓縮（Responses API）</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">透過內嵌的 <b>GCF</b> 編解碼器，對 JSON 陣列進行無損表格壓縮（約 30%）</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">根據最近一次使用者查詢進行抽取式句子評分</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">基於規則的散文壓縮（輸出約 65–75%）</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">摘要 + 舊回合的漸進式老化</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">透過 MobileBERT ONNX 進行 ML 語義修剪 — 程式碼安全、非同步</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">使用可選的小型模型（SLM）層級進行啟發式 token 修剪</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">實驗性的上下文轉影像編碼，適用於直接 Anthropic wire 上經測量的 Claude Fable 5；GPT 5.6 transformers 仍會在提供者回執待定期間安全失效。四種壓縮設定檔（預設為積極、平衡、程式碼安全、直通）（最積極；選擇性啟用）</td></tr>
</table>

程式碼區塊、URL 和結構化資料都會以**逐位元組完全一致**的方式保留。**一鍵預設集**會組合這些引擎：

<table>
  <tr><th align="left">模式</th><th align="left">節省量</th><th align="left"><img width="2000" height="0" alt=""> 最適合</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>約 15%</td><td align="left">始終啟用的安全預設值</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>約 30%</td><td align="left">日常程式設計</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>約 50%</td><td align="left">長時間、工具密集的工作階段</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>約 75%</td><td align="left">最大化節省量</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell／測試／建置／git 輸出</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">混合提示 + 工具記錄</td></tr>
</table>

**實際範例 — Standard 模式：**

> **之前（69 個 token）：** _「你的 React 元件重新渲染的原因，很可能是因為你在每個渲染週期都建立了新的物件參照。當你將內嵌物件作為 prop 傳遞時，React 的淺層比較會將它視為每次都不同的物件，因而觸發重新渲染。我建議使用 useMemo 將該物件記憶化。」_
>
> **之後（19 個 token）：** _「每次渲染都產生新的物件參照。內嵌物件 prop = 新參照 = 重新渲染。用 useMemo 包裝。」_
>
> **答案相同。少用 72% 的 token。準確度完全不受影響。** ✅

**PT-BR 範例 — [Troglodita](https://github.com/leninejunior/troglodita) 模式：**

> **之前（42 個 token）：** _「問題在於，元件在每個重新渲染週期中都建立了新的物件參照，因此觸發重新渲染。我建議使用 useMemo。」_
>
> **之後（12 個 token）：** _「重新渲染：每個週期都有新的參照（內嵌物件被重新建立）。使用 `useMemo`。」_
>
> **相同的回答。少了約 70% 的 token。技術精確度不變。** ✅

<br/>

### 超越引擎 — 輸出樣式、自適應調整與每次請求控制

調整回覆形式、指定模型的上下文視窗，或針對每次請求選擇壓縮計畫。

#### 輸出樣式

| 樣式                   | <img width="2000" height="0" alt=""> 功能            |
| ---------------------- | ---------------------------------------------------- |
| 簡潔散文               | 在保留技術細節的同時，刪減贅詞與保守措辭。           |
| 更少程式碼             | 要求最小可行變更，並重複使用現有程式碼。             |
| 馬尾（懶散資深開發者） | 檢查哪些內容可以重複使用或移除，並要求修正根本原因。 |
| 我有 ADHD（行動優先）  | 先提出行動，將步驟編號，最後以一個具體的下一步作結。 |
| 簡潔中日韓（文言）     | 使用簡潔的文言文。適用於 `zh`。                      |

每種樣式都有 `lite`、`full` 和 `ultra` 強度。只要在輸出樣式登錄表中加入一個項目，即可新增樣式。

#### 自適應上下文預算

| 設定 | 選項                                                                                                                          |
| ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| 策略 | `reserve-output`（預設）會為回覆與安全邊界預留空間。`percentage` 使用上下文視窗的一定比例。`absolute` 設定固定的 token 目標。 |
| 模式 | `floor` 可提升所選計畫以符合上下文視窗。`replace-autotrigger` 使用預算進行自動提升。`off` 保留 token 閾值自動觸發。           |

#### 決定壓縮的位置

| 順序 | <img width="2000" height="0" alt=""> 來源   |
| ---- | ------------------------------------------- |
| 1    | 已識別的 `x-omniroute-compression` 請求標頭 |
| 2    | 路由組合覆寫                                |
| 3    | 使用中的命名設定檔                          |
| 4    | 自適應上下文預算或 token 閾值自動觸發       |
| 5    | 壓縮面板預設值                              |
| 6    | 沒有適用計畫時關閉                          |

全域壓縮開關的優先級高於此表。`X-OmniRoute-Compression` 回應標頭會回報 `<mode>; source=<source>`。

[壓縮指南](docs/compression/COMPRESSION_GUIDE.md) · [RTK 壓縮](docs/compression/RTK_COMPRESSION.md) · [壓縮引擎](docs/compression/COMPRESSION_ENGINES.md)

選擇加入的評估工具（`npm run eval:compression`）會在固定語料庫上比較回應保真度與 token 節省量。

<br/>

<a id="quick-start"></a>

# 快速開始

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute 六步驟快速開始。使用 node --version 檢查 Node.js 是否為 22.x 中的 22.22.2 或更新版本，或為 24.x、25.x 或 26.x。執行 npm install -g omniroute，接著執行 omniroute。開啟位於 http://localhost:20128 的儀表板，設定密碼並連線提供者。在 API Keys 中建立 OmniRoute 金鑰，並在顯示時儲存。使用 model auto 向 /v1/chat/completions 傳送 POST。GET /v1/models 會列出金鑰可連線的項目。執行 omniroute configure codex 或 omniroute run claude --model auto，以連線你的程式設計工具。">

<sub>Node.js 版本範圍來自 <code>engines.node</code>（位於 <a href="package.json">package.json</a>）。若未設定儀表板密碼，你將無法在設定期間新增提供者。手動設定工具：<a href="docs/guides/CLI-INTEGRATIONS.md">CLI 整合</a>。</sub>

**第一個請求**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**檢查你的金鑰可連線到哪些模型**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**手動工具設定**

```txt
基礎 URL： http://localhost:20128/v1
API 金鑰：  [來自儀表板 → API Keys 的金鑰]
模型：     auto            （在符合資格的連線之間進行路由 — 或選擇提供者/模型）
```

> [!IMPORTANT]
> **選擇提供者。** 選擇目前條款與配額符合你使用情境的提供者。免費方案可能需要註冊、核准或付款方式。請查看[免費方案指南](docs/getting-started/FREE-TIERS-GUIDE.md)；不保證可免金鑰使用，而標記為 `tos: avoid` 的提供者預設會從 `auto` 中排除。

> [!TIP]
> **安裝警告。** `npm warn ERESOLVE` 和對等相依性警告[沒有影響](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)。
>
> **停用生命週期掛鉤進行安裝。**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm 消費者樹會提供 SQLite 預先建置版本、平台專用的 wreq 繫結，
> 以及選用的 ONNX CPU 執行階段。如果您已經在系統金鑰鏈中儲存 CLI 憑證，
> 請執行 `omniroute runtime repair --keytar` 以明確準備該繫結。請參閱
> [npm 安裝疑難排解](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)。
>
> **Gemini Web 和其他 Web Cookie 提供者。** npm 套件包含 Playwright，但不包含其 Chromium
> 二進位檔。第一次提出 Web 提供者請求前，請參閱 [Playwright Chromium 設定](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium)說明。

<table>
  <tr>
    <td valign="top" width="50%">
      <b>其他安裝方式</b><br/>
      Docker、原始碼、pnpm、Arch Linux 和桌面應用程式。<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">設定指南 → 安裝方式</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker 指南</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>遇到問題嗎？</b><br/>
      <code>omniroute doctor</code> 會檢查資料庫和伺服器健康狀態端點。<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">疑難排解</a></sub>
    </td>
  </tr>
</table>

**無法傳送自訂標頭的用戶端**

OmniRoute 也提供權杖化的相容性別名：

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

僅對無法附加 `Authorization: Bearer ...` 的用戶端使用這些別名。標頭驗證仍是建議的模式。

<br/>

<br/>

## 更多安裝方式 — Docker、原始碼、pnpm、Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` 會跟隨最高的**已發布**穩定 SemVer 版本，不會追蹤 git `main`。若使用 GitOps，請固定使用 `:X.Y.Z`。請參閱 [Docker 發行通道](docs/guides/DOCKER_GUIDE.md#release-channels)。映像固定使用 **`OMNIROUTE_MEMORY_MB=1024`**。這足以支援儀表板和輕量聊天。**程式碼代理**（來自 Claude Code、Codex、Grok 等的 `POST /v1/responses`）需要大得多的 V8 堆積，否則在兩個重疊的長內容環境下，程序會在約 12 GiB 時出現 `FATAL ERROR`。請將容器大小設定為高於堆積的大小（原生緩衝區位於 V8 之外）：

| <img width="2000" height="0" alt=""> 工作負載 | 堆積（`-e OMNIROUTE_MEMORY_MB`） | 容器（`--memory`） |
| --------------------------------------------- | -------------------------------- | ------------------ |
| 儀表板／輕量聊天                              | `1024`（映像預設值）             | ≥2 g               |
| 一個程式碼代理                                | `8192`                           | ≥10 g              |
| 兩個並行的長 `/v1/responses`                  | `10240`–`12288`                  | ≥12–16 g           |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

完整表格：[Docker 指南 — 執行時 RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)。

> **預發布 Docker 通道：** `diegosouzapw/omniroute:next` 和
> `diegosouzapw/omniroute:next-web` 會跟隨目前預設的 `release/v*`
> 分支。這些可變標籤僅用於測試尚未發布的修正，**不支援用於正式環境**。請參閱
> [Docker 發行通道](docs/guides/DOCKER_GUIDE.md#release-channels)。

**🥟 Bun**

透過 Bun 執行環境偵測，支援標準的 `bun install` 和全域安裝（`bun install -g omniroute`）：

- **內建的 `bun:sqlite`**：在 Bun 下執行時，OmniRoute 會使用 Bun 內建的 `bun:sqlite` 驅動程式，在 Node.js 下則退回使用 `better-sqlite3` 或 `sql.js`。
- **開發環境中自動選擇 Webpack 打包工具**：開發模式（`bun run dev`）會自動偵測 Bun，並停用 Turbopack、改用 Webpack，以避免原生 V8 綁定不相容。正式環境建置（`bun run build`）會完全依照 Node 上的 `OMNIROUTE_USE_TURBOPACK`：預設使用 Turbopack，設定 `OMNIROUTE_USE_TURBOPACK=0` 可使用 Webpack 建置（`Dockerfile.bun` 將其公開為 `--build-arg`）。
- **專用的 Bun Dockerfile**：適用於原生 Bun 正式環境部署的多階段 `Dockerfile.bun`（`docker build -f Dockerfile.bun -t omniroute:bun .`）。

```bash
# 使用 Bun 安裝並執行
bun install
bun run dev
```

**🛠️ 從原始碼安裝**

```bash
cp .env.example .env && npm install
PORT=20128 npm run dev
```

**📦 pnpm**

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core && omniroute
```

**🐧 Arch Linux（AUR）**

```bash
yay -S omniroute-bin && systemctl --user enable --now omniroute.service
```

**🔧 Nix（Flake）**

```bash
# 使用 Nix flakes
nix develop
npm run dev

# 或使用 devbox
devbox run npm run dev
```

📖 [Docker 指南](docs/guides/DOCKER_GUIDE.md) — Compose 設定檔、Caddy HTTPS、Cloudflare 通道。

**🦭 Podman**

```bash
# 1. 準備繫結掛載的資料目錄
mkdir -p data

# 2. 僅限 Linux + 本機 rootless Podman（絕不可使用遠端 Podman Machine 用戶端）：
podman unshare chown 1000:1000 ./data

# 3. 設定執行時提示、建置本機 Compose 映像並啟動
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

在 macOS 或 Windows 上，Podman 會使用遠端 Podman Machine：請略過
`podman unshare`，並遵循[依拓撲而定的資料目錄指南](contrib/podman/README.md#data-directory-permissions-by-topology)。

📖 [Podman 指南](contrib/podman/README.md) — Compose 建置、Podman Machine，以及
Linux/systemd Quadlet 設定。

**本機開發**

在原始碼簽出的目錄中執行 `npm ci`，然後執行 `npm run setup:dev`。設定指令會
準備經審查的開發工具、檢查原生相依套件、建立或更新
`.env`，並安裝 Husky hooks。使用 `npm run dev` 啟動應用程式。

若要使用不含儀表板的無頭執行環境，請使用 Docker `base` 設定檔（如上所述）或
[Termux 指南](docs/guides/TERMUX_GUIDE.md)。CLI 和 Web 儀表板由同一個程序在同一個連接埠上提供服務，因此目前沒有獨立的 CLI 專用套件。

<br/>

# OmniRoute 實際運作情形

## 影片指南

社群創建者已經發布了數千個有關OmniRoute的影片。使用符合您需求的清單。

### 如果您想觀看有人設置

最近的攻略。每個連結均於 2026 年 11 月 16 日根據YouTube的oEmbed端點進行檢查。

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>雷米吉烏斯·扎勒夫斯基 · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>阿比·2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>穆斯塔法-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| 創作者                                                               | 它涵蓋什麼                                             | 已發表     | 快照視圖 |
| -------------------------------------------------------------------- | ------------------------------------------------------ | ---------- | -------: |
| [雷米吉烏斯·扎萊夫斯基](https://www.youtube.com/watch?v=1GWGCjrgppI) | 使用免費的LLM APIs for Claude程式碼安裝和設定OmniRoute | 2026-11-04 |   55,951 |
| [阿比](https://www.youtube.com/watch?v=Ib-boTvKCIY)                  | 將Claude、 GPT和Gemini連接到OmniRoute                  | 2026-10-23 |    1,873 |
| [穆斯塔法-喬奧](https://www.youtube.com/watch?v=z5VAMUixQBc)         | 透過OmniRoute運行 Hermes Agent（阿拉伯語）             | 2026-11-05 |   12,711 |

### 如果您想要觀看次數最多的影片

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="Instagram — nick_saraev" width="160"/></a><br/><sub>#1 · 尼克_薩拉耶夫</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="Instagram — nnapier7" width="160"/></a><br/><sub>#2 · nnapier7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="YouTube — Amidia AI & Tech" width="160"/></a><br/><sub>#3 · Amidia AI & 技術</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="YouTube — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · 烏邁爾·阿拉姆·喬杜里</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="Instagram — theopenstack" width="160"/></a><br/><sub>#5 ·openstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="TikTok — migue.baena" width="160"/></a><br/><sub>#6 ·米格·巴埃納</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 ·milereevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 ·瓦伊巴夫·西辛迪</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · 尼克自動化</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt="">創作者                                    | 平台        | 已發表     | 已知的觀點 |
| --: | ----------------------------------------------------------------------------- | ----------- | ---------- | ---------: |
|   1 | [尼克·薩拉耶夫](https://www.instagram.com/reel/Da8ZthUPK98/)                  | Instagram   | 2026-07-18 |  3,042,474 |
|   2 | [納皮爾7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                        | Instagram   | 2026-08-05 |  1,454,535 |
|   3 | [阿米迪亞AI與技術](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)               | YouTube     | 2026-08-21 |  1,073,166 |
|   4 | [烏邁爾·阿拉姆·喬杜里](https://www.youtube.com/watch?v=l3WLKr56gQQ)           | YouTube     | 2026-07-26 |    785,126 |
|   5 | [開放式堆疊](https://www.instagram.com/reel/DaSs65mMrHk/)                     | Instagram   | 2026-07-02 |    692,419 |
|   6 | [米格·巴埃納](https://www.tiktok.com/@migue.baena/video/7670919268216622358)  | TikTok      | 2026-08-06 |    685,788 |
|   7 | [邁爾裡韋塞](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok      | 2026-07-29 |    620,400 |
|   8 | [尼科泰克](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok      | 2026-08-09 |    610,803 |
|   9 | [瓦伊巴夫·西辛迪](https://www.youtube.com/watch?v=QucgvbO5gsM)                | YouTube     | 2026-07-22 |    547,609 |
|  10 | [尼克自動化](https://www.youtube.com/shorts/fZIBK_4fKq8)                      | YouTube短褲 | 2026-07-18 |    426,596 |

創作者的標題和說明是他們自己的。有些承諾比OmniRoute保證還要多；提供者配額和條款決定您實際獲得的內容。

### 如果你想要數字

| <img width="2000" height="0" alt="">平台 |      影片 |     已知的觀點 |
| ---------------------------------------- | --------: | -------------: |
| YouTube                                  |     2,241 |     15,777,751 |
| Instagram                                |       620 |     17,429,503 |
| TikTok                                   |       695 |     11,867,295 |
| **全部的**                               | **3,556** | **45,074,549** |

2026年12月6日快照：** 3,556 個獨特視頻**（YouTube 2,241· TikTok 695·Instagram 620），** 45,074,549 已知觀看次數**,** 2,155 個頻道和設定文件**。重複項由規範URL合併，保持最高計數；尚未統計觀看次數的影片不計入。收集時間因平台而異。

### 如果你製作了視頻

**製作了一個關於OmniRoute的影片？**使用連結開啟[問題](https://github.com/cheaper-inference/OmniRoute/issues/new)或[討論](https://github.com/cheaper-inference/OmniRoute/discussions)，我們會將其添加到此處。

<br/>

<br/>

<div align="center">

# 社區與幫助

> 一切都集中在一個地方—關注維護者、與社區聊天或提出問題。

| 頻道                                | 地點/方式                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** —關注維護者          | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                     |
| 🐙**GitHub** —關注發布和提示        | [@diegosouzapw](https://github.com/diegosouzapw)                                                              |
| 💬 **Discord**                      | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                        |
| ✈️ **Telegram**                     | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                        |
| 🟢**WhatsApp — 🌍全球**             | [加入群組](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                   |
| 🟢**WhatsApp — 🇧🇷巴西**             | [集團內部](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                   |
| 🌍**網站**                          | [全方位線上](https://omniroute.online)                                                                        |
| 🌍**🌍StHub OmniRoute社區（免費）** | [門戶存根](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)             |
| 📦**原始碼**                        | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                      |
| 🐛**報告錯誤**                      | [開啟一個問題](https://github.com/cheaper-inference/OmniRoute/issues)—附加`npm run system-info`輸出           |
| 🤝**貢獻**                          | [CONTRIBUTING.md](CONTRIBUTING.md) ·[分支與發布模型](docs/ops/BRANCHING_MODEL.md)· 選擇一個`good first issue` |
| 💚**支援專案**                      | [支持↑](#-support-omniroute) · [GitHub贊助商的](https://github.com/sponsors/diegosouzapw)方式                 |

</div>

---

<br/>
<br/>

## 技術堆疊

如 `release/v3.8.55` 上的 [`package.json`](package.json) 所宣告，OmniRoute 所採用的技術。

<table>
  <tr><th align="left">層級</th><th align="left">技術</th></tr>
  <tr><td nowrap><b>執行環境</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code>（22.x 從 22.22.2 起，以及 24.x 至 26.x）。Bun 1.4.2 僅固定用於執行少數建置指令碼及盡力而為的相容性路徑；不屬於支援的執行環境</td></tr>
  <tr><td nowrap><b>語言</b></td><td>應用程式與串流引擎（<code>src/</code> 和 <code>open-sse/</code>）使用 TypeScript 6；<code>omniroute</code> CLI 位於 <code>bin/</code>，使用 ES 模組 JavaScript</td></tr>
  <tr><td nowrap><b>框架</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4，搭配內嵌的 Keak CI UI Kit（<code>packages/ui-kit</code>）</td></tr>
  <tr><td nowrap><b>資料庫</b></td><td>透過 better-sqlite3 使用 WAL 日誌記錄的 SQLite，具備驅動程式備援鏈 — <code>src/lib/db/</code> 中有 178 個模組、269 個移轉</td></tr>
  <tr><td nowrap><b>記憶體</b></td><td>SQLite FTS5 全文搜尋 + 具類型衰減的 int8 量化向量嵌入；可選用 Qdrant</td></tr>
  <tr><td nowrap><b>結構描述</b></td><td>Zod 4 — API 合約及 MCP 工具輸入／輸出驗證</td></tr>
  <tr><td nowrap><b>通訊協定</b></td><td>MCP（stdio / SSE / Streamable HTTP，110 個工具）+ A2A v0.3（JSON-RPC 2.0 + SSE），並具備 A2A v1.0 用戶端相容性</td></tr>
  <tr><td nowrap><b>串流</b></td><td>伺服器傳送事件（SSE）+ WebSocket 橋接器（<code>/v1/ws</code>）</td></tr>
  <tr><td nowrap><b>壓縮</b></td><td>15 個內建引擎，包括 RTK、Caveman、LLMLingua-2（ONNX，預設使用 TinyBERT）、headroom 和 OmniGlyph</td></tr>
  <tr><td nowrap><b>驗證與安全性</b></td><td>OAuth 2.0（PKCE）+ JWT + API 金鑰 + MCP 範圍限定驗證 · 可選的 Entra ID、OIDC 和 TOTP 登入 · 靜態資料使用 AES-256-GCM 加密 · DOMPurify</td></tr>
  <tr><td nowrap><b>隱匿性</b></td><td>wreq-js — JA3 / JA4 TLS 指紋模擬、3 層代理</td></tr>
  <tr><td nowrap><b>韌性</b></td><td>提供者斷路器、連線冷卻、模型鎖定、指數退避、自適應准入</td></tr>
  <tr><td nowrap><b>日誌記錄</b></td><td>pino — 具請求內容的結構化 JSON 日誌</td></tr>
  <tr><td nowrap><b>測試</b></td><td>Node.js 測試執行器 + Vitest + Playwright — <code>tests/</code> 下有 9,500+ 個測試檔案（單元、整合、E2E、安全性、生態系統）</td></tr>
  <tr><td nowrap><b>平台</b></td><td>npm（Windows / macOS / Linux）· Docker（linux/amd64、linux/arm64）· Kubernetes（Kustomize + Helm）· 桌面（Electron）· Android（Termux）· PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — 透過 Trusted Publishing（OIDC）發布 npm，以及在發布時推送 Docker Hub 映像</td></tr>
  <tr><td nowrap><b>連結</b></td><td><a href="https://omniroute.online">網站</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## 文件

[`docs/`](docs/)中翻譯之外的每個 Markdown 文件都在下面連結，以及存儲庫中其他位置的文件（貢獻指南、變更日誌、包READMEs、 OpenAPI文件）。可搜尋索引是[`docs/README.md`](docs/README.md) 。 [`docs/i18n/`](docs/i18n/README.md)中有 66 種語言的翻譯。

| 如果你…                       | <img width="2000" height="0" alt="">閱讀           | 然後瀏覽                      |
| ----------------------------- | -------------------------------------------------- | ----------------------------- |
| 是OmniRoute的新手             | [文件索引](docs/README.md)                         | [13份文件](#docs-start)       |
| 正在部署或操作伺服器          | [Docker指南](docs/guides/DOCKER_GUIDE.md)          | [24 個文件](#docs-deploy)     |
| 想要控制請求的路由方式        | [自動組合引擎](docs/routing/AUTO-COMBO.md)         | [20份文件](#docs-routing)     |
| 想要追蹤支出和配額            | [成本和支出跟踪](docs/guides/COST_TRACKING.md)     | [10份文件](#docs-usage)       |
| 正在連接特定提供者            | [提供者參考](docs/reference/PROVIDER_REFERENCE.md) | [33份文件](#docs-providers)   |
| 想要保存令牌或新增上下文      | [壓縮指南](docs/compression/COMPRESSION_GUIDE.md)  | [11份文件](#docs-compression) |
| 使用編碼工具或omniroute CLI   | [CLI集成](docs/guides/CLI-INTEGRATIONS.md)         | [17份文件](#docs-cli)         |
| 正在針對API進行建設           | [API參考](docs/reference/API_REFERENCE.md)         | [17份文件](#docs-api)         |
| 想要延長OmniRoute或觀察其流量 | [插件市場](docs/frameworks/PLUGIN_MARKETPLACE.md)  | [16 個文件](#docs-extend)     |
| 透過代理路由上游流量          | [代理指南](docs/ops/PROXY_GUIDE.md)                | [6份文件](#docs-network)      |
| 正在審查安全性                | [安全政策](SECURITY.md)                            | [17份文件](#docs-security)    |
| 想理解程式碼                  | [建築學](docs/architecture/ARCHITECTURE.md)        | [10份文件](#docs-internals)   |
| 想要做出貢獻                  | [貢獻](CONTRIBUTING.md)                            | [25份文件](#docs-project)     |
| 正在尋找資產票據              | [標誌圖示](docs/assets/flags/README.md)            | [1 個文件](#docs-records)     |

<a id="docs-start"></a>

### 如果您是OmniRoute新手

安裝、連接第一個提供者並學習儀表板。主題：**入門**。

| 文件                                                           | <img width="2000" height="0" alt="">答案是什麼     | 文件                                       |
| -------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| [文件索引](docs/README.md)                                     | 整個文件集的可導航索引，按意圖分組                 | `docs/README.md`                           |
| [快速入門指南](docs/getting-started/QUICK-START.md)            | 安裝、連接合格的提供者並將您的IDE指向OmniRoute     | `docs/getting-started/QUICK-START.md`      |
| [提供者指南](docs/getting-started/PROVIDERS-GUIDE.md)          | 什麼是提供者以及如何將AI模型連接到OmniRoute        | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [免費套餐指南](docs/getting-started/FREE-TIERS-GUIDE.md)       | 提供者免費訪問如何運作以及如何負責任地將其結合起來 | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [自動組合指南](docs/getting-started/AUTO-COMBO-GUIDE.md)       | 初學者介紹讓OmniRoute根據請求選擇模型              | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [網路 Cookie 提供者](docs/getting-started/WEB-COOKIE-GUIDE.md) | 透過現有瀏覽器會話使用AI服務而不是API密鑰          | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [自託管指南](docs/getting-started/SELF_HOST_GUIDE.md)          | 使用Docker Compose 進行五分鐘自託管部署            | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [使用者指南](docs/guides/USER_GUIDE.md)                        | 提供者、組合、 CLI整合和部署                       | `docs/guides/USER_GUIDE.md`                |
| [設定指南](docs/guides/SETUP_GUIDE.md)                         | 每種安裝方法、 CLI工具配置、 MCP/A2A設定和超時調整 | `docs/guides/SETUP_GUIDE.md`               |
| [特色畫廊](docs/guides/FEATURES.md)                            | 每個儀表板部分的視覺遊覽                           | `docs/guides/FEATURES.md`                  |
| [等級](docs/guides/TIERS.md)                                   | 如何將提供者分為三個路由經濟層                     | `docs/guides/TIERS.md`                     |
| [故障排除](docs/guides/TROUBLESHOOTING.md)                     | 常見問題及其修復，包括安裝警告                     | `docs/guides/TROUBLESHOOTING.md`           |
| [解除安裝指南](docs/guides/UNINSTALL.md)                       | 每種安裝方法的乾淨刪除                             | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### 如果您正在部署或操作伺服器

在筆記型電腦、 VPS、容器平台或手機上執行OmniRoute並進行設定。主題：**安裝、部署和配置**。

| <img width="2000" height="0" alt="">文件                   | 它回答什麼                                           | 文件                                      |
| ---------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| [Docker指南](docs/guides/DOCKER_GUIDE.md)                  | Docker run、撰寫設定檔、Caddy HTTPS、隧道和圖像標籤  | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman 指南](contrib/podman/README.md)                    | Podman compose 和 Quadlet systemd 集成， SELinux筆記 | `contrib/podman/README.md`                |
| [無頭Linux VPS捆綁包](contrib/vps/README.md)               | 在沒有桌面的Linux VPS上執行已發佈的伺服器映像        | `contrib/vps/README.md`                   |
| [Windows助手](contrib/windows/README.md)                   | 雙擊腳本以從Windows來源簽出運行OmniRoute             | `contrib/windows/README.md`               |
| [VM部署](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare部署，端對端                  | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io部署](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | 使用持久性儲存部署到 Fly.io                          | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes 部署](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | 為 k3s 和 k8s 客製化疊加層，以及 Helm 圖表           | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [無頭模式](docs/guides/HEADLESS.md)                        | 僅運行`/v1/*`代理程式而不運行儀表板                  | `docs/guides/HEADLESS.md`                 |
| [Electron桌面指南](docs/guides/ELECTRON_GUIDE.md)          | Windows、 macOS和Linux的桌面應用程式                 | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron應用程式來源](electron/README.md)                 | 桌麵包裝器是如何建構和打包的                         | `electron/README.md`                      |
| [Termux 指南](docs/guides/TERMUX_GUIDE.md)                 | 在 Android 上將OmniRoute作為無頭伺服器運行           | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA指南](docs/guides/PWA_GUIDE.md)                        | 將儀表板安裝為漸進式 Web 應用程式                    | `docs/guides/PWA_GUIDE.md`                |
| [本地Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)  | OmniRoute位於Docker中， Ollama在主機上運行           | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker模特兒亞軍](docs/guides/DOCKER_MODEL_RUNNER.md)     | 使用Docker Model Runner 作為本地提供者               | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [瀏覽器登入容器](docker/vnc-browser/README.md)             | 適用於需要互動式 Web 登入的提供者的獨立瀏覽器        | `docker/vnc-browser/README.md`            |
| [遠端模式](docs/guides/REMOTE-MODE.md)                     | 使用範圍令牌從筆記型電腦CLI驅動遠端OmniRoute         | `docs/guides/REMOTE-MODE.md`              |
| [隧道指南](docs/ops/TUNNELS_GUIDE.md)                      | 透過隧道公開本地伺服器                               | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis生產配置](docs/ops/REDIS_PRODUCTION_CONFIG.md)       | 用於快取、關聯性和多實例設定的可選Redis              | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [資料庫指南](docs/ops/DATABASE_GUIDE.md)                   | 架構、遷移和資料庫操作                               | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite運行時](docs/ops/SQLITE_RUNTIME.md)                 | SQLite驅動啟動時如何解析                             | `docs/ops/SQLITE_RUNTIME.md`              |
| [環境變數](docs/reference/ENVIRONMENT.md)                  | 每個`.env`變數及其預設值                             | `docs/reference/ENVIRONMENT.md`           |
| [功能標誌](docs/reference/FEATURE_FLAGS.md)                | 運行時切換以及如何更改它們                           | `docs/reference/FEATURE_FLAGS.md`         |
| [管理認證](docs/guides/MANAGEMENT-AUTH.md)                 | 可以授權管理路由的四個憑證系列                       | `docs/guides/MANAGEMENT-AUTH.md`          |
| [國際化指南](docs/guides/I18N.md)                          | 67 種語言支援、翻譯工作流程和RTL                     | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### 如果您想控制請求的路由方式

組合、策略、後備和三種彈性機制。主題：**路由、組合和彈性**。

| <img width="2000" height="0" alt="">文件                            | 它回答什麼                                               | 文件                                            |
| ------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------- |
| [自動組合引擎](docs/routing/AUTO-COMBO.md)                          | 評分因素、策略、模式包和自我修復                         | `docs/routing/AUTO-COMBO.md`                    |
| [訂閱優先路由](docs/routing/SUBSCRIPTION_LADDER.md)                 | 優先選擇包含計劃的連接，而不是付費連接                   | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                | 拒絕任何不可驗證的免費目標                               | `docs/routing/STRICT_ZERO_COST.md`              |
| [配額共享引擎](docs/routing/QUOTA_SHARE.md)                         | 跨密鑰拆分共享帳戶的基於時間的配額                       | `docs/routing/QUOTA_SHARE.md`                   |
| [API 金鑰連接首選項](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | 將每個項目路由到其自己的主帳戶並進行回退                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [模特兒曝光allow/deny名單](docs/routing/MODEL_EXPOSURE_LIST.md)     | 策劃`/v1/models`為哪些型號做廣告                         | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [模型智能](docs/routing/MODEL_INTELLIGENCE.md)                      | 路由使用的眾包ELO品質訊號                                | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [推理路由](docs/routing/REASONING_ROUTING.md)                       | 根據推理需求進行路由的規則                               | `docs/routing/REASONING_ROUTING.md`             |
| [推理重播](docs/routing/REASONING_REPLAY.md)                        | 向後續需要的提供者重播推理內容                           | `docs/routing/REASONING_REPLAY.md`              |
| [確定性路由](docs/routing/DETERMINISTIC_ROUTING.md)                 | 自託管條目的確定性策略                                   | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [自託管OpenAI條目](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)        | 將`/v1/chat/completions`路由到您自己的 OpenAI 相容伺服器 | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [有效空轉](docs/routing/EMPTY_TURNS.md)                             | 如何保留助理在沒有可見文字的情況下轉彎                   | `docs/routing/EMPTY_TURNS.md`                   |
| [混沌模式](docs/guides/CHAOS-MODE.md)                               | 一次將一項任務發送給多個提供者                           | `docs/guides/CHAOS-MODE.md`                     |
| [思考預算](docs/guides/THINKING_BUDGET.md)                          | 在通往提供者的道路上重寫客戶的思維和推理參數             | `docs/guides/THINKING_BUDGET.md`                |
| [復原力指南](docs/architecture/RESILIENCE_GUIDE.md)                 | 斷路器、連接冷卻和模型鎖定                               | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [自適應路由](docs/architecture/ADAPTIVE_ROUTING.md)                 | 路由事件、品質回饋和可解釋性                             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [入場通道](docs/architecture/admission-lanes.md)                    | 兩個車道系統，每個門的門以及它們報告的位置               | `docs/architecture/admission-lanes.md`          |
| [路由策略](docs/OMNIROUTE_ROUTING_POLICY.md)                        | 分配、運行狀況、配額和延遲規則的應用順序                 | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [提供者故障轉移](docs/OMNIROUTE_PROVIDER_FAILOVER.md)               | 在重試決策之前如何對失敗進行分類                         | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [分配切換](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                    | 分配與提供者配額                                         | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### 如果您想追蹤支出和配額

成本估算、配額追蹤、團隊預算和免費數據。主題：**使用量、配額和費用**。

| <img width="2000" height="0" alt="">文件                   | 它回答什麼                                     | 文件                                       |
| ---------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------ |
| [成本和支出跟踪](docs/guides/COST_TRACKING.md)             | 如何估計、記錄和報告請求成本                   | `docs/guides/COST_TRACKING.md`             |
| [使用量、配額和支出](docs/guides/USAGE_QUOTA_GUIDE.md)     | 使用情況分析、配額卡和每鍵限制                 | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [團隊成本中心](docs/guides/TEAM_COST_CENTERS.md)           | 將金鑰分組到一個計費所有者下並共享預算         | `docs/guides/TEAM_COST_CENTERS.md`         |
| [關鍵模板](docs/guides/KEY-TEMPLATES.md)                   | API金鑰設定的可重複使用、無秘密的快照          | `docs/guides/KEY-TEMPLATES.md`             |
| [快取輸入報告](docs/ops/CACHED_INPUT_REPORTING.md)         | 快取讀取令牌如何在分析中顯示                   | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [配額遙測](docs/OMNIROUTE_QUOTA_TELEMETRY.md)              | 提供者配額遙測與會計                           | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [免費套餐和免費代幣預算](docs/reference/FREE_TIERS.md)     | 33 個已發布配額的池和 343 個可免費存取的目錄行 | `docs/reference/FREE_TIERS.md`             |
| [免費提供者排名](docs/guides/FREE_PROVIDER_RANKINGS.md)    | 免費提供者的 Arena ELO排名和真實流量可靠性     | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [監控和可觀察性](docs/ops/MONITORING_GUIDE.md)             | 健康端點、指標和日誌                           | `docs/ops/MONITORING_GUIDE.md`             |
| [監控和成本導航](docs/architecture/MONITORING_SECTIONS.md) | 監控和成本頁面的結構                           | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### 如果您要連接特定提供者

提供者目錄以及具有特殊設定的提供者的指南。主題：**提供者**。

| <img width="2000" height="0" alt="">文件                                 | 它回答什麼                                                   | 文件                                               |
| ------------------------------------------------------------------------ | ------------------------------------------------------------ | -------------------------------------------------- |
| [提供者參考](docs/reference/PROVIDER_REFERENCE.md)                       | 產生每個註冊提供者的目錄                                     | `docs/reference/PROVIDER_REFERENCE.md`             |
| [已刪除的提供者](docs/reference/REMOVED_PROVIDERS.md)                    | 應運營商要求刪除提供者                                       | `docs/reference/REMOVED_PROVIDERS.md`              |
| [提供者插件清單](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)             | JSON 安全的提供者能力清單                                    | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude代碼 (OAuth)](docs/providers/CLAUDE_CODE.md)                      | 透過Claude代碼帳戶為Claude模型提供服務                       | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude代碼設定令牌](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)          | 使用`claude setup-token`幣連接                               | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude網](docs/providers/CLAUDE_WEB.md)                                 | 透過經過驗證的 claude.ai 會話發出 OpenAI 格式請求            | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT網 (Codex)](docs/providers/CHATGPT_WEB.md)                       | 透過ChatGPT Web 橋接Codex回應                                | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web 持久性CDP設定檔](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md) | 重複使用持久性 Chrome DevTools設定文件                       | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex應用程式伺服器提供者](docs/guides/CODEX-APP-SERVER-PROVIDER.md)    | 透過OmniRoute使用OpenAI Codex兩種方式                        | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                       | 實驗性Copilot提供者及其政策注意事項                          | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                  | 透過Microsoft 365 Copilot發出 OpenAI 格式請求                | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API鑰和CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)            | 將Cursor置於OmniRoute後面，無需IDE會話                       | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker中的Cursor](docs/providers/CURSOR-DOCKER.md)                      | OmniRoute在容器中運行時的Cursor提供者設置                    | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor影像生成](docs/providers/CURSOR_IMAGE.md)                         | `/v1/images/generations`上的Cursor計劃圖像                   | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker中的Zed](docs/providers/ZED-DOCKER.md)                            | OmniRoute在容器中執行時Zed帳戶匯入                           | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity入職](docs/guides/ANTIGRAVITY-ONBOARDING.md)                 | 連接Google 1 個AI (Antigravity) 帳戶                         | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro設定](docs/guides/KIRO_SETUP.md)                                    | 新增Kiro （AWS 託管的編碼助理）帳戶                          | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                             | 設定AgentRouter Anthropic 相容中繼                           | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba和Qwen家族](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba和Qwen提供者係列如何劃分                              | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                       | 透過ChatPlayground的 Azure、 LMSYS和 Perplexity 端點進行路由 | `docs/providers/CHATPLAYGROUND.md`                 |
| [惡魔之路](docs/providers/DEMON_ROUTE.md)                                | 外部託管的 OpenAI 相容網關                                   | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax代碼](docs/providers/MINIMAX_CODE.md)                            | 透過託管MiniMax訂閱網關路由聊天                              | `docs/providers/MINIMAX_CODE.md`                   |
| [複製和大腦](docs/providers/REPLICATE-CEREBRIUM.md)                      | 從 Free-LLM 目錄新增的聊天提供者                             | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok建構OAuth媒體](docs/providers/grok-cli-media.md)                    | 透過Grok建立連結的圖像、視訊和語音                           | `docs/providers/grok-cli-media.md`                 |
| [Grok影像生成](docs/guides/GROK_IMAGES.md)                               | `/v1/images/generations`上的Grok影像                         | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode影像輸入](docs/ops/ZCODE_IMAGES.md)                                | ZCode執行器的本機映像區塊                                    | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude橋](docs/DEVIN_CLAUDE_BRIDGE.md)                            | 透過OmniRoute的Anthropic端點運行真正的Claude程式碼運行時     | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal 本地APIs](docs/integrations/FAL_NATIVE.md)                          | 選擇加入 fal 多式聯運模型APIs                                | `docs/integrations/FAL_NATIVE.md`                  |
| [自訂JSON API節點](docs/guides/CUSTOM_JSON_API.md)                       | 連線不支援OpenAI格式的JSON端點                               | `docs/guides/CUSTOM_JSON_API.md`                   |
| [從CSV或JSON導入提供程序](docs/providers/CSV-IMPORT.md)                  | 從一個檔案建立多個 API 金鑰連接                              | `docs/providers/CSV-IMPORT.md`                     |
| [瀏覽器會話同步擴充](docs/guides/SESSION-SYNC-EXTENSION.md)              | 保持網路提供者會話同步                                       | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [會話同步擴充來源](contrib/session-sync/README.md)                       | Chrome 擴充功能和環回橋同步會話 cookie                       | `contrib/session-sync/README.md`                   |
| [驗證自訂模型](docs/guides/MODEL-VALIDATION.md)                          | 加入模型之前的`omniroute models test-add`                    | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### 如果您想保存令牌或新增上下文

提示壓縮引擎、上下文來源和持久記憶體。主題：**壓縮、情境和記憶**。

| <img width="2000" height="0" alt="">文件                     | 它回答什麼                                | 文件                                             |
| ------------------------------------------------------------ | ----------------------------------------- | ------------------------------------------------ |
| [壓縮指南](docs/compression/COMPRESSION_GUIDE.md)            | 模式、觸發器和主動壓縮管道                | `docs/compression/COMPRESSION_GUIDE.md`          |
| [壓縮發動機](docs/compression/COMPRESSION_ENGINES.md)        | 引擎收縮、堆疊管道和dashboard/API/MCP表面 | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK壓縮](docs/compression/RTK_COMPRESSION.md)               | 命令輸出壓縮、過濾器和原始輸出恢復        | `docs/compression/RTK_COMPRESSION.md`            |
| [壓縮規則格式](docs/compression/COMPRESSION_RULES_FORMAT.md) | Caveman 和RTK的JSON規則套件模式           | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [壓縮語言包](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | 語言偵測與穴居人規則包創作                | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [擴展壓縮](docs/compression/EXTENDING_COMPRESSION.md)        | 將您自己的引擎或步驟添加到管道中          | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [委託上下文編輯](docs/compression/CONTEXT_EDITING.md)        | 僅 Claude 的上下文管理委託給Anthropic     | `docs/compression/CONTEXT_EDITING.md`            |
| [記憶](docs/frameworks/MEMORY.md)                            | 使用FTS5和向量實現持久會話記憶            | `docs/frameworks/MEMORY.md`                      |
| [本地語料庫上下文](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)  | 將一個已批准的文本文件目錄公開為上下文    | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion上下文](docs/frameworks/NOTION_CONTEXT.md)            | 使用Notion工作區作為上下文來源            | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian上下文](docs/frameworks/OBSIDIAN_CONTEXT.md)        | 使用Obsidian作為上下文來源                | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### 如果您使用編碼工具或omniroute CLI

配置編碼CLIs和編輯器，並使用`omniroute`指令。主題：**CLI工具和編碼代理**。

| <img width="2000" height="0" alt="">文件                         | 它回答什麼                                       | 文件                                          |
| ---------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------- |
| [CLI集成](docs/guides/CLI-INTEGRATIONS.md)                       | 每個支援的工具的`setup-*`、 `configure`和`run`   | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI工具參考](docs/reference/CLI-TOOLS.md)                       | 用於CLIs和編輯器編碼的每個工具設定說明           | `docs/reference/CLI-TOOLS.md`                 |
| [Claude代碼配置](docs/guides/CLAUDE-CODE-CONFIGURATION.md)       | 將Claude程式碼指向本地或遠端OmniRoute            | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI配置](docs/guides/CODEX-CLI-CONFIGURATION.md)          | 使用Codex CLI和OmniRoute作為其後端               | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode集成](docs/frameworks/OPENCODE.md)                      | OpenCode如何讀取OmniRoute的目錄                  | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 插件](docs/guides/OPENCODE-V2-PLUGIN.md)            | 安裝和設定`@omniroute/opencode-plugin-v2`        | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2包](@omniroute/opencode-plugin-v2/README.md)  | OpenCode v2 插件的包README                       | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-插件包](@omniroute/opencode-plugin/README.md)          | OpenCode v1 插件的包README                       | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider 套件](@omniroute/opencode-provider/README.md) | OpenCode的舊版配置產生器                         | `@omniroute/opencode-provider/README.md`      |
| [OpenCode會話身份](docs/reference/OPENCODE-SESSION-IDENTITY.md)  | OpenCode對話 ID 如何跨回合保存                   | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS代碼Copilot聊天 (OmniCopilot)](docs/guides/VSCODE-COPILOT.md) | VS Code 的本機Copilot聊天選擇器中的OmniRoute模型 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI伴侶](docs/guides/CLI-COMPANION.md)                          | CLI的僅複製儀表板伴侶                            | `docs/guides/CLI-COMPANION.md`                |
| [CLI型號目錄](docs/guides/CLI-MANUAL-MODELS.md)                  | 從CLI讀取目錄並管理手動模型元數據                | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI啟動合約](docs/guides/CLI-LAUNCH-CONTRACTS.md)               | CLI id、啟動和設定的共享清單                     | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI冒煙測試](docs/guides/CLI-SMOKE-TESTS.md)                    | 用於安裝編碼CLIs隔離線束                         | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI配置預覽](docs/security/CLI-CONFIGURATION.md)                | 如何授權配置預覽和寫入                           | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI機器 ID 令牌](docs/security/CLI_TOKEN.md)                    | CLI指令如何對本機管理API進行身份驗證             | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### 如果您正在針對API進行構建

HTTP API、 OpenAPI、 MCP、 A2A、 ACP和雲代理。主題：**APIs和代理協議**。

| <img width="2000" height="0" alt="">文件                  | 它回答什麼                                     | 文件                                       |
| --------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------ |
| [API參考](docs/reference/API_REFERENCE.md)                | 公共`/v1`表面和最常用的管理端點                | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI規範](docs/openapi.yaml)                          | 機器可讀的OpenAPI 3.1 規範                     | `docs/openapi.yaml`                        |
| [OpenAI相容性](docs/reference/OPENAI_COMPATIBILITY.md)    | `/v1` OpenAI 型客戶端API                       | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [嵌入操作手冊](docs/reference/EMBEDDINGS.md)              | `POST /v1/embeddings`操作員注意事項            | `docs/reference/EMBEDDINGS.md`             |
| [快速入門程式碼範例](examples/quickstart/README.md)       | 複製貼上 Python、 Node.js、 PHP和cURL腳本      | `examples/quickstart/README.md`            |
| [中繼後端策略](docs/reference/RELAY_BACKEND_STRATEGY.md)  | `/api/v1/relay/chat/completions`的三種中繼模式 | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [繼電器故障排除](docs/reference/RELAY_TROUBLESHOOTING.md) | Vercel、 Deno 和Cloudflare中繼問題             | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP伺服器指南](docs/frameworks/MCP-SERVER.md)            | 安裝、運輸和 110 種工具參考                    | `docs/frameworks/MCP-SERVER.md`            |
| [MCP伺服器README](open-sse/mcp-server/README.md)          | 110 個MCP工具、 IDE設定、 Python/TS/Go客戶端   | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)     | 文件到 Markdown MCP伺服器集成                  | `docs/integrations/MARKITDOWN_MCP.md`      |
| [整合指數](docs/integrations/README.md)                   | 與OmniRoute整合的外部服務和工具                | `docs/integrations/README.md`              |
| [A2A伺服器指南](docs/frameworks/A2A-SERVER.md)            | 特務卡、任務、技能和直播                       | `docs/frameworks/A2A-SERVER.md`            |
| [A2A伺服器README](src/lib/a2a/README.md)                  | JSON-RPC 2.0協定、技巧與任務管理               | `src/lib/a2a/README.md`                    |
| [代理協議指南](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)  | 何時使用A2A、 ACP或雲端代理                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                             | 代理客戶端協定註冊表和CLI啟動器                | `docs/frameworks/ACP.md`                   |
| [雲端代理](docs/frameworks/CLOUD_AGENT.md)                | 編排Codex Cloud、 Cursor、 Devin和Jules        | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)             | 透過OmniRoute重新路由IDE代理HTTPS流量          | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### 如果你想擴展OmniRoute或觀察它的流量

插件、技能、嵌入式服務、網路鉤子、導出和工作室。主題：**延伸並觀察**。

| <img width="2000" height="0" alt="">文件                     | 它回答什麼                                   | 文件                                     |
| ------------------------------------------------------------ | -------------------------------------------- | ---------------------------------------- |
| [插件市場](docs/frameworks/PLUGIN_MARKETPLACE.md)            | 獨立的伺服器插件以及如何安裝它們             | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI插件系統](docs/frameworks/PLUGINS.md)                    | 使用`omniroute-cmd-*`插件擴充`omniroute` CLI | `docs/frameworks/PLUGINS.md`             |
| [插件SDK](docs/frameworks/PLUGIN_SDK.md)                     | 插件API參考                                  | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse 外掛程式範例](examples/plugins/langfuse/README.md) | 為每個路由完成發出 Langfuse 追蹤             | `examples/plugins/langfuse/README.md`    |
| [技能框架](docs/frameworks/SKILLS.md)                        | 模型和操作員的可重複使用功能                 | `docs/frameworks/SKILLS.md`              |
| [代理商技能目錄](docs/frameworks/AGENT-SKILLS.md)            | 教代理使用OmniRouteSKILL.md文件              | `docs/frameworks/AGENT-SKILLS.md`        |
| [嵌入式服務](docs/frameworks/EMBEDDED-SERVICES.md)           | OmniRoute安裝和監管的Sidecar工具             | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [路由器後端](docs/architecture/ROUTER_BACKENDS.md)           | 原生、Bifrost、 CLIProxy和其他後端的合約     | `docs/architecture/ROUTER_BACKENDS.md`   |
| [網路鉤子](docs/frameworks/WEBHOOKS.md)                      | 平台事件上的HTTP webhooks                    | `docs/frameworks/WEBHOOKS.md`            |
| [日誌匯出](docs/frameworks/LOG-EXPORT.md)                    | 持續將通話記錄匯出至分析存儲                 | `docs/frameworks/LOG-EXPORT.md`          |
| [埃瓦爾斯](docs/frameworks/EVALS.md)                         | 基準路由和模型質量                           | `docs/frameworks/EVALS.md`               |
| [交通督察](docs/frameworks/TRAFFIC_INSPECTOR.md)             | LLM 感知HTTPS流量調試器                      | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [遊樂場工作室](docs/frameworks/PLAYGROUND_STUDIO.md)         | 儀表板遊樂場                                 | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [搜尋工具工作室](docs/frameworks/SEARCH_TOOLS_STUDIO.md)     | 一個工作室中的網路搜尋和獲取提供者           | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [雷達](docs/frameworks/RADAR.md)                             | 選擇加入簽名的免費模型目錄覆蓋               | `docs/frameworks/RADAR.md`               |
| [遊戲化](docs/frameworks/GAMIFICATION.md)                    | 本地XP、連勝與排行榜                         | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### 如果您透過代理路由上游流量

出站代理、代理池和出口控制。主題：**代理商和網路**。

| <img width="2000" height="0" alt="">文件              | 它回答什麼                         | 文件                                 |
| ----------------------------------------------------- | ---------------------------------- | ------------------------------------ |
| [代理指南](docs/ops/PROXY_GUIDE.md)                   | 上游流量的HTTP、 HTTPS和SOCKS5代理 | `docs/ops/PROXY_GUIDE.md`            |
| [命名批次代理匯入](docs/ops/PROXY_BULK_IMPORT.md)     | 一次貼上多個命名代理               | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [代理負載流量](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)     | 每個代理上傳和下載負載計數器       | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [本地代理核心配置](docs/routing/PROXY_CORE_CONFIG.md) | 從訂閱生成本地核心配置             | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [免費代理API](docs/reference/FREE_PROXIES_API.md)     | 精心策劃的免費代理池及其API        | `docs/reference/FREE_PROXIES_API.md` |
| [出口IP家庭政策](docs/security/EGRESS_POLICY.md)      | 強制每個代理使用IPv4或IPv6         | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### 如果您正在審查安全性

身份驗證、護欄、強化和供應鏈。主題：**安全性和合規性**。

| <img width="2000" height="0" alt="">文件                      | 它回答什麼                             | 文件                                      |
| ------------------------------------------------------------- | -------------------------------------- | ----------------------------------------- |
| [安全政策](SECURITY.md)                                       | 漏洞報告和支援的版本                   | `SECURITY.md`                             |
| [護欄](docs/security/GUARDRAILS.md)                           | PII,即時注入與模式護欄                 | `docs/security/GUARDRAILS.md`             |
| [推理驗證姿勢](docs/security/INFERENCE_AUTH_POSTURE.md)       | `/v1/models`和推理端點如何門控         | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [授權指南](docs/architecture/AUTHZ_GUIDE.md)                  | 路由感知、故障關閉授權管道             | `docs/architecture/AUTHZ_GUIDE.md`        |
| [路線守衛層](docs/security/ROUTE_GUARD_TIERS.md)              | 管理路由的三級保護                     | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [恩特拉· ID SSO](docs/security/ENTRA_SSO.md)                  | Microsoft客戶端API的 Entra ID令牌      | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                 | 哪些瀏覽器來源可以讀取回應             | `docs/security/CORS.md`                   |
| [合規與審計](docs/security/COMPLIANCE.md)                     | 行政和提供者行為的審計記錄             | `docs/security/COMPLIANCE.md`             |
| [隱身指南](docs/security/STEALTH_GUIDE.md)                    | TLS和標頭指紋處理                      | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY解密](docs/security/MITM-TPROXY-DECRYPT.md)       | 忽略代理設定的CLIs透明捕獲             | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [禁止檢測](docs/security/BAN_DETECTION.md)                    | 偵測上游錯誤所導致的帳號禁令           | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)           | Agentrouter 上游基於關鍵字的內容過濾器 | `docs/security/AGENTROUTER_WAF.md`        |
| [錯誤清理](docs/security/ERROR_SANITIZATION.md)               | 使堆疊追蹤遠離回應                     | `docs/security/ERROR_SANITIZATION.md`     |
| [公共憑證](docs/security/PUBLIC_CREDS.md)                     | 如何嵌入公共上游OAuth值                | `docs/security/PUBLIC_CREDS.md`           |
| [供應鏈](docs/security/SUPPLY_CHAIN.md)                       | npm 和Docker的來源和完整性門           | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev 的調查結果](docs/security/SOCKET_DEV_FINDINGS.md) | 供應鏈調查結果的維修者證明             | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS安全基線](docs/security/LTS_SECURITY_BASELINE.md)         | v3.9.x LTS系列的安全準備               | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### 如果你想看懂程式碼

系統是如何組合在一起的以及如何對其進行更改。主題：**架構和內部結構**。

| <img width="2000" height="0" alt="">文件                            | 它回答什麼                      | 文件                                                |
| ------------------------------------------------------------------- | ------------------------------- | --------------------------------------------------- |
| [建築學](docs/architecture/ARCHITECTURE.md)                         | 系統架構、資料流和內部結構      | `docs/architecture/ARCHITECTURE.md`                 |
| [程式碼庫文件](docs/architecture/CODEBASE_DOCUMENTATION.md)         | 演練儲存庫中存在的內容          | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [儲存庫地圖](docs/architecture/REPOSITORY_MAP.md)                   | 程式碼每個部分所在的位置        | `docs/architecture/REPOSITORY_MAP.md`               |
| [開放式SE架構](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)            | 串流引擎工作區                  | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [改裝場景](docs/architecture/MODIFICATION_SCENARIOS.md)             | 常見變更的逐步秘訣              | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [設計系統](docs/architecture/DESIGN_SYSTEM.md)                      | 視覺識別和供應的UI套件          | `docs/architecture/DESIGN_SYSTEM.md`                |
| [持久性邊界ADR](docs/architecture/persistence-backend-boundary.md)  | `src/lib/db/`背後的可插入持久性 | `docs/architecture/persistence-backend-boundary.md` |
| [集群決策](docs/architecture/cluster-decisions.md)                  | 關於可選 sidecar 設定檔的提案   | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute與替代方案](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | 與其他開源路由器的功能比較      | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [圖表](docs/diagrams/README.md)                                     | 美人魚來源和導出SVGs            | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### 如果你想貢獻

工作如何進入專案以及如何削減版本。主題：**貢獻、品質和發布**。

| <img width="2000" height="0" alt="">文件                       | 它回答什麼                            | 文件                                             |
| -------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------ |
| [貢獻](CONTRIBUTING.md)                                        | 開發設定和指南                        | `CONTRIBUTING.md`                                |
| [行為守則](CODE_OF_CONDUCT.md)                                 | 貢獻者契約                            | `CODE_OF_CONDUCT.md`                             |
| [變更日誌](CHANGELOG.md)                                       | 每個版本的發布歷史記錄                | `CHANGELOG.md`                                   |
| [路線圖](ROADMAP.md)                                           | 計劃達到 v3.9.0 LTS及更高版本的里程碑 | `ROADMAP.md`                                     |
| [開發者環境](docs/DEVELOPER-ENVIRONMENT.md)                    | 開發過程中本地`.env`行為與秘密        | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [貢獻黃金之路](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)           | PR的最小可靠開發循環                  | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [分支和發布模型](docs/ops/BRANCHING_MODEL.md)                  | PRs目標在哪裡以及`main`和標籤的含義   | `docs/ops/BRANCHING_MODEL.md`                    |
| [工作樹隔離](docs/ops/WORKTREE_ISOLATION.md)                   | 每個任務一個工作樹和一個分支          | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [硬性規定](docs/ops/HARD_RULES_DETAIL.md)                      | 項目硬性規則的全文和理由              | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [主幹支路保護](docs/ops/BRANCH_PROTECTION_MAIN.md)             | 所需的保護設置                        | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [全方位隊列](docs/ops/OMNI_QUEUE.md)                           | 項目自己的合併隊列                    | `docs/ops/OMNI_QUEUE.md`                         |
| [合併列車運行手冊](docs/ops/MERGE_TRAIN.md)                    | 合併隊列和手動合併訓練程序            | `docs/ops/MERGE_TRAIN.md`                        |
| [中繼整合隊列](docs/ops/RELAY_INTEGRATION_QUEUE.md)            | 預組合整合的選擇加入隊列規則          | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [質量門](docs/architecture/QUALITY_GATES.md)                   | 每個CI質量門                          | `docs/architecture/QUALITY_GATES.md`             |
| [質量門手冊](docs/ops/QUALITY_GATE_PLAYBOOK.md)                | 門禁系統評估與複製指南                | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [品質證據合約](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | 發布驗收報告的版本格式                | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [覆蓋計劃](docs/ops/COVERAGE_PLAN.md)                          | 測試覆蓋策略                          | `docs/ops/COVERAGE_PLAN.md`                      |
| [建構警告](docs/ops/BUILD_WARNINGS.md)                         | 預期的建置警告和Bun故障排除           | `docs/ops/BUILD_WARNINGS.md`                     |
| [發布清單](docs/ops/RELEASE_CHECKLIST.md)                      | 預發布驗證步驟                        | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [發布-綠色](docs/ops/RELEASE_GREEN.md)                         | 保持隊列並釋放分支綠色                | `docs/ops/RELEASE_GREEN.md`                      |
| [發布策略](docs/ops/RELEASE_STRATEGY.md)                       | LTS導軌、通道和標籤                   | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                 | v3.8.59 末尾維護者的決策清單          | `docs/ops/LTS_GO_NO_GO.md`                       |
| [績效基線](docs/ops/PERF_BASELINE.md)                          | LTS導軌的可重複效能基線               | `docs/ops/PERF_BASELINE.md`                      |
| [認證套件](docs/ops/HOMOLOGATION.md)                           | 真實環境E2E驗證                       | `docs/ops/HOMOLOGATION.md`                       |
| [流道箱操作](docs/ops/RUNNER_BOX.md)                           | 自託管CI運行器操作                    | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### 如果您正在尋找資產票據

關於`docs/`中保存的圖像資產的註釋。主題：**工作記錄**。

| 文件                                    | <img width="2000" height="0" alt="">答案是什麼 | 文件                          |
| --------------------------------------- | ---------------------------------------------- | ----------------------------- |
| [標誌圖示](docs/assets/flags/README.md) | 語言選擇器使用的國家標誌                       | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# 傑出貢獻者

> OmniRoute由充滿熱情的開源社群塑造。這些人做出了傑出的貢獻，直接影響了專案的品質、穩定性和影響範圍。**謝謝。**

### 透過合併拉取請求的外部貢獻者

<table>
  <tr><th align="center">秩</th><th align="left">貢獻者</th><th align="center">合併PRs</th><th align="right">~更改線路</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>最大瑪德64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>帕科卡托內斯</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>巴克瑞恩</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>奧伊77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>自己</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>海爾賈薩</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>哈特馬克</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>小燕兒0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>寧靜-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>文章c</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>奇拉格127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>154號區塊</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>伍德森爾</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>魯克茲貝赫</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>人口普查於 2026-11-16 15:55:12 UTC在<code>release/v3.8.54</code>上進行，並於 2026-11-17 00:12 UTC重新檢查後續合併。分頁的GitHub GraphQL人口普查包含 10,685 個合併的PRs：存儲庫所有者 4,399 個， Dependabot 249 個，其他bots/apps 6 個，以及 <b>來自 922 個不同貢獻者的 6,031 個外部PRs</b>。 「更改行」是GitHub新增+刪除，於 2026 年 11 月 17 日閱讀此表中計數的每個PR ，並包括產生的檔案、鎖定檔案、目錄、翻譯和文件；這是流失，而不是LOC創作。此表中的 2,716 個PRs中有 46 個報告GitHub差異超過 500,000 行（例如#13399，單一提供者添加，列出了 2,347 個更改的檔案），這誇大了上面的幾個總數。平局是一起排列的。</sub>

### GitHub 歸屬的提交

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>眩暈</b>
      </a><br/>
      <sub>🥇 429 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>侯敏熙</b>
      </a><br/>
      <sub>🥈 345 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>派約</b>
      </a><br/>
      <sub>🥉 230 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>帕科·卡托內斯</b>
      </a><br/>
      <sub>🏅 222 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>巴克瑞恩</b>
      </a><br/>
      <sub>🏅 202 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>珍·萊昂</b>
      </a><br/>
      <sub>🏅 137 GitHub 歸屬提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>拉維·塔魯馬</b>
      </a><br/>
      <sub>🏅 128 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>馬庫斯·哈同</b>
      </a><br/>
      <sub>🏅 117 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>蘭迪</b>
      </a><br/>
      <sub>🏅 108 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍兒</b>
      </a><br/>
      <sub>🏅 75 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>克里斯</b>
      </a><br/>
      <sub>🏅 70 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>寧靜</b>
      </a><br/>
      <sub>🏅 69 GitHub 歸因提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>庫沙·帕里德普爾</b>
      </a><br/>
      <sub>🏅 68 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>澤諾比特</b>
      </a><br/>
      <sub>🏅 62 GitHub 歸屬提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>和平者</b>
      </a><br/>
      <sub>🏅 51 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>蘭斯·伍德森</b>
      </a><br/>
      <sub>🏅 49 GitHub 歸因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>區塊</b>
      </a><br/>
      <sub>🏅 49 GitHub 歸因提交</sub>
    </td>
  </tr>
</table>

<sub>於 2026-11-17 00:12:50 UTC重新檢查： <code>release/v3.8.54</code>預設分支的儲存庫貢獻者API報告的 GitHub 屬性提交。 API返回 944 個身份（430 個使用者、2 個機器人、512 個匿名身份）；表格不包括維護者、機器人和匿名身份，並保留競爭關係。它與上面的合併 PR 排名和下面的 Git 元數據普查不同。</sub>

> 🙏這些貢獻者的功能、錯誤修復和基礎設施改進是**核心部分**是什麼讓OmniRoute可靠且功能豐富。每個 Pull 請求、每個測試案例和每個 i18n 翻譯檔案都很重要。開源是由像他們這樣的人建構的。

</div>

---

<br/>

## 贊助者

<div align="center">

衷心感謝自掏腰包資助 OmniRoute 的每一位夥伴——每一份貢獻都讓此專案持續免費、獨立並不斷前進。

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 目前的每月贊助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 目前的每月贊助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 目前的一次性贊助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 目前的一次性贊助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 曾經的每月支持者</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Igor Morais 教授</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/PixmaNts">
        <img src="https://github.com/PixmaNts.png?size=140" width="72" style="border-radius:50%" alt="Pixma"/><br/>
        <b>Pixma</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 曾經的一次性支持者</sub>
    </td>
  </tr>
</table>

<sub>……以及其他選擇保持匿名的夥伴 💛</sub>

<sub>GitHub Sponsors 公開贊助資料已透過 GitHub Sponsors GraphQL API 於 2026-11-17 重新驗證：總計 17 筆贊助中有 13 筆公開贊助（4 筆目前有效、9 筆過往贊助）。上方的有效狀態標籤由 GitHub 的 <code>isActive</code> 狀態決定；過往的公開一次性支持者仍會獲得感謝，而私人贊助者則維持匿名。Ko-fi、Buy Me a Coffee、Liberapay、PIX 與加密貨幣捐款未列出，因為它們沒有公開的贊助者紀錄。</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 成為贊助者 →</a></b> — 每一美元都讓 OmniRoute 持續免費且獨立。

</div>

<br/>

<div align="center">

## 1,200+ 位貢獻者

</div>

[![貢獻者](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>於 2026-11-17 在 <code>release/v3.8.54</code> 提交 <code>a9539085bd</code> 上完成稽核（13,520 次提交，完整歷史）：<b>1,317 個正規化的人類 Git 身分</b> — 其中 943 個以提交作者身分出現（包含維護者），另有 374 個僅出現在明確的 <code>Co-authored-by</code> 尾註中。此統計套用 <code>.mailmap</code>，不區分大小寫比對電子郵件地址，僅在數字形式與一般 GitHub noreply 地址編碼相同帳號名稱時合併，排除 138 個機器人／代理程式／服務／佔位身分，以及不是電子郵件地址的尾註值；不會僅因一般電子郵件地址的顯示名稱相同就將其合併。先前在 <code>1c7135e0fb</code> 的數字（1,074）是以僅包含該提交 12,041 次提交中 7,972 次提交的歷史記錄測量；在 <code>1c7135e0fb</code> 的完整歷史上重新執行此方法得到 1,235，因此自那時起的增加來自新貢獻者，而非較寬鬆的方法。上方圖片取自 GitHub Contributors API（944 個身分），顯示的頭像數量少於 Git 統計。</sub>

### 如何貢獻

1. Fork 儲存庫
2. 從**目前作用中的** `release/vX.Y.Z` 頂端分支（不是 `main`）— 請參閱[分支與發布模型](docs/ops/BRANCHING_MODEL.md)
3. 建立您的功能分支（`git checkout -b feat/amazing-feature`）
4. 提交您的變更（`git commit -m 'feat: add amazing feature'`）
5. 將變更推送至該分支（`git push origin feat/amazing-feature`）
6. 開啟 Pull Request，並將**基底 = 該 `release/vX.Y.Z` 分支**

詳細指南請參閱 [CONTRIBUTING.md](CONTRIBUTING.md)。

### 發布新版本

```bash
# 建立發布版本 — npm publish 會自動執行
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## 星星

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="星星歷史圖表" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
 </picture>
</a>

</div>

<br/>

<div align="center">

## StarMapper

<a href="https://starmapper.bruniaux.com/diegosouzapw/omniroute">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute?theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute?theme=light" />
    <img alt="StarMapper" src="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute" />
  </picture>
</a>
</div>

<br/>

## 致謝

OmniRoute 站在巨人的肩膀上。它最初是 **[9router](https://github.com/decolua/9router)** 的分支，以及 Go 專案 **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** 的 TypeScript 移植版本——從那時起，以下每個子系統都受到某個率先完成該工作的開源專案啟發。每個專案都形塑了 OmniRoute 的一個具體部分。這是我們對所有這些專案的感謝。🙏

> ⭐ 星標數已於 2026 年 11 月 16 日透過 GitHub 的 REST API 驗證——請去為這些專案加上星標。數量是特定日期的精確快照，之後自然會變動。GrokBridge 當日在 HTTP 404；其致謝資訊仍予保留。

### 血統與閘道

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">對 OmniRoute 的啟發</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>此分支所建立的原始專案——在此基礎上擴充了多模態 API，並完整改寫為 TypeScript。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>啟發此 JavaScript / TypeScript 移植版本的 Go 實作。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>其公開的定價資料集支援我們的成本追蹤同步功能，而其提供者正規化模型則為我們的路由提供參考的 AI 閘道。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>改編自 MIT 授權原始碼，納入隨附的 ChatGPT Web → Codex Responses 橋接器，包括瀏覽器工作階段、回應框架、使用量與網頁搜尋介面卡。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>其模式被移植至串流復原、無思考別名、備援網頁搜尋、滑動視窗限制、日誌編輯與強化的啟動器流程。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer 的工具選擇、輸出限制與工具提交模式，經調整後納入原生 Cursor 執行器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>全新登入與重新整理權杖輪替模式，被移植至 Codex OAuth 重新驗證流程。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>與 Claude Code 相容的轉換預設值與計費標頭行為，被泛化至 OmniRoute 由設定驅動的橋接器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>其 Grok 模型對應、虛假的 TypeError Statsig 產生器、請求與裝置預設值，以及 NDJSON 回應處理器，都經實質改編後納入 OmniRoute 的 Grok Web 執行器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged 背後的主要傳遞性程式碼來源；其模型、標頭、承載、Statsig 與處理器實作，都保留在 Grok Web 的血統中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok 承載與裝置預設值、Statsig 產生器，以及經由 TQZHR 和 grok2api-merged 延續的 <code>result.response</code> 處理器，其底層 MIT 授權原始碼來源。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged 為其代理集區層所註明的傳遞性來源；OmniRoute 保留該血統聲明，但不宣稱在其受限的 Grok Web 執行器中移植代理集區。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>其以 Cookie 驗證的 Grok 代理與 <code>result.response.token</code> 串流模式，為 OmniRoute 的 Grok Web 傳輸提供參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>其原始的 Grok Web 實作為我們研究 HTTP／瀏覽器上游設計提供參考；其直接 HTTP 路徑源自 GrokProxy，因此不宣稱有獨立的程式碼移植。</td></tr>
</table>

### 上下文與權杖壓縮 — 引擎

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">對 OmniRoute 的啟發</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>病毒式傳播的「為什麼要用很多 token，當少量 token 就能完成工作」專案——其穴居人式語言哲學支援我們的標準壓縮模式，以及 30 多條填充詞／凝縮規則。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>高效能的命令輸出壓縮——啟發了我們的 RTK 引擎、JSON 篩選器 DSL、原始輸出復原功能，以及堆疊式 RTK → Caveman 管線。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>可逆的內容壓縮（SmartCrusher）——啟發了我們的 <code>headroom</code> 引擎和 <code>ccr</code> 擷取標記模式。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>提示壓縮研究（LLMLingua／LLMLingua-2）——啟發了我們非同步、程式碼安全且失敗開放的 <code>llmlingua</code> 引擎。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>作為我們 LLMLingua 引擎工作執行緒後端的 JS/ONNX 移植版本（MobileBERT／XLM-RoBERTa）。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token 壓縮——支援我們的 pt-BR 語言套件：針對巴西葡萄牙語文法調校的贅詞減少與填充詞移除。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>病毒式傳播的「懶惰資深開發者」YAGNI 編碼技能——啟發了我們的 <b>less-code</b> 輸出風格：引導進行最小可行變更，以減少_產生的_程式碼（這是 Caveman 簡潔散文在輸出軸上的對應方案）。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>其以行動優先、適合 ADHD 使用者的回應風格，經調整後融入 OmniRoute 跨五種語言的簡潔輸出風格。</td></tr>
</table>

### 精簡格式、token 研究與具備程式碼感知能力的工具

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">對 OmniRoute 的啟發</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token 導向物件表示法——其欄式、標頭加列的模型形塑了我們的表格式壓縮階段。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>其精簡圖形格式與泛用設定檔設計，為 OmniRoute 的表格式壓縮與 Headroom 編碼格式提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>直接以 MIT TypeScript 實作的形式納入並擴充，作為 Headroom 泛用設定檔編碼器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli／SQLite 快取加上每工作階段的 context-delta——啟發了我們的 <code>session-dedup</code> 引擎。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash 輸出壓縮加上 MCP 設定檔——啟發了我們的壓縮放棄處理原則與 MCP 工具資訊清單縮減。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>具備內容感知能力、按檔案類型進行的輸出壓縮，並能在偵測到失敗時放棄——驗證了我們的按類型分派與最低收益跳過機制。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>「找出幽靈 token」——其卸載加上可復原控制代碼的模式，為我們的 CCR 卸載構想提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>工作階段圖形加上跨回合行去重的藍圖，為我們的 session-dedup 設計提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust 欄式 JSON 加上以內容定址的擷取與跨訊息去重——驗證了我們的 <code>headroom</code>／<code>ccr</code>／<code>session-dedup</code> 引擎設計，以及快取穩定的「壓縮形式與位置無關」不變量。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP 工具結構描述／描述壓縮——為我們的 MCP 工具資訊清單基數縮減提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider 風格的儲存庫對映排名——為我們探索儲存庫對映／擷取排名提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>透過 MCP 以宣告式方式減少 shell 輸出——驗證了我們的宣告式 bash 輸出壓縮。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API 工具組——啟發了我們以剖析器為基礎的註解移除功能，同時保留字串、樣板與正規表示式常值。</td></tr>
</table>

### 記憶體與 RAG

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>通用記憶層——其以代理作為寫入／讀取邊界的模型，形塑了我們的記憶體架構。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>具備分層記憶體的有狀態代理——啟發了我們的 Context Control & Recovery (CCR) 分層模型。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>ProblemMap 對 16 種反覆出現的 RAG/LLM 失敗模式所建立的分類法——也是我們疑難排解指南中的共用詞彙。</td></tr>
</table>

### 流量檢查、MITM 與透明代理

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>對 coding-assistant ↔ LLM 流量進行 MITM 攔截／分析，為早期 Traffic Inspector 需求提供了參考。四個先前衍生的模組——SSE 合併、對話正規化、秘密遮罩與標頭清理——已由根據公開通訊協定標準所建立的獨立、乾淨室實作取代。兩個主機傳遞介面（<code>passthrough.ts</code> 與 <code>_internal/bypass.cjs</code>）仍是 OmniRoute 內部的實作，並獨立分類；它們並未作為該替換工作的一部分而重寫。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>依程序進行透明代理路由——啟發了我們的防崩潰 MITM 拆除機制、socket 閒置逾時、<code>/proc</code> 程序歸屬判定與 TPROXY 擷取。</td></tr>
</table>

### 模型資料、可觀測性與 UI

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI 模型規格、定價與功能的開放資料庫——原生同步至我們的模型目錄。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>為我們的即時 Compression Studio 與 Combo/Routing Studio 提供支援的節點式圖形函式庫。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio 的即時工作流程圖視覺化，啟發了我們各個 Studio 的即時串接檢視。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>其 trace → span → generation 可觀測性模型，形塑了我們的 Compression Studio 瀑布圖。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio 服務網格可觀測性——啟發了我們在 Routing/Combo Studio 中的斷路器徽章與錯誤邊線視覺效果。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>用於在我們的儀表板中呈現提供者圖示的 AI/LLM 品牌標誌。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>提供 README 語言選擇器所使用、採 MIT 授權的 SVG 國旗圖示。</td></tr>
</table>

### 安全性

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>精選的安全預設函式庫清單，為我們的安全性選擇提供指引（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）。</td></tr>
</table>

### 互補工具

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>啟發了請求去重、緊急零成本備援、可插拔的 Auto-Combo 策略與多語言意圖分類。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>其具備帳戶感知能力的模型重新映射、可執行檔路徑驗證與方案標籤行為，為 OmniRoute 的 Antigravity 執行環境提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>其精簡的配額重設倒數格式，啟發了 OmniRoute 中相應的提供者限制顯示方式。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>其 ACP 整合啟發了 OmniRoute 自動偵測已安裝 CLI 代理的功能。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>識別出 Grok Build 配額介面；之後 OmniRoute 獨立驗證並修正了即時線路格式。</td></tr>
</table>

## 執照

MIT許可證 - 有關詳細信息，請參閱[LICENSE](LICENSE) 。

---

<div align="center">

**[⬆回到頂部](#omniroute--the-free-ai-gateway)**· 使用❤️為開源AI社群建構。

<sub>創建者： <a href="https://github.com/diegosouzapw">迭戈·蘇薩</a> · OmniRoute v3.8.56 · 節點≥ 22.22.2 · MIT許可證 · <a href="https://omniroute.online">全方位線上</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

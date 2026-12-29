# README (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — 免费 AI 网关

**由 [Diego Souza](https://github.com/diegosouzapw) 创建**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — 永不停歇地编程。每个 AI 工具 → 541 个提供者 — 其中 140+ 个提供免费方案 — 通过一个端点接入。Claude Code、Codex、Cursor、Cline、Copilot 和 Antigravity 接入免费的 Claude / GPT / Gemini，并支持自动故障转移。RTK + Caveman 叠加压缩可节省 15–95% 的 token（平均约 89%）— 永不触及限制。541 个 AI 提供者 · 140+ 个提供免费方案 · 22 种路由策略 · $0 起步。每月约 11.8B 个免费 token，包含目录中的每一行，已结束的方案也计入其中"/>

<br/>

**每月约 11.8B\* 个免费 token。541 个提供者，其中 78 个提供免费访问权限。311 个不同的免费模型。**

OmniRoute 将数十个 AI 提供者的免费层级置于单一 `/v1` API 之后，同时支持你的付费密钥，以及任何自定义的 OpenAI 兼容或 Anthropic 端点。它会为每个请求选择一条路由，并在某个提供者达到限制时切换到下一个提供者。它会跟踪每个配额，让你知道还剩多少；提示词压缩则让每个配额持续更久。所有这一切都是免费且开源的。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute 控制面板" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="观看 OmniRoute 视频" width="820"/>
</a>

[![npm 版本](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![每月 npm 下载量](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker 拉取次数](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![最新版本](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![发布资源下载量](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![星标](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![许可证：MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="使用 npm 安装 OmniRoute"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="使用 Docker 运行 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="下载适用于 macOS 的 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="下载适用于 Windows 的 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="下载适用于 Linux 的 OmniRoute"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## 第三方免费层每月约 11.8B\* 个免费令牌

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute 免费层级预算卡。每月约 11.8B 个免费 token，包含目录中的每一行，已结束的方案也计入其中；按每个共享配额仅计算一次，则每月约 135M 个。首月使用一次性注册积分，最多可达约 266M 个。一个端点之后提供 34 个已公布配额的池，以及 369 个可免费访问的目录条目；目录审核日期为 2026-12-16。条形图显示实际数字的来源，每个池对应一个分段。注册积分和没有 token 上限的免费提供者会单独列出，绝不会计入其中。在 /dashboard/free-tiers 上查看实时已用和剩余 token。"/>

</div>

> **这里的一切都是免费的。实时目录只要求你点一个 GitHub star。其他目录的收费标准从每年 US$ 19 到终身访问实时数据的 US$ 49 不等。**
> <br/>
> <br/> **使用你自己的提供者账户。** 这些是第三方免费层级，并非 OmniRoute 提供的 token 赠款。注册账户；如果提供者要求，请获取凭据；然后连接你可以使用的账户。每个提供者自行设定限制、可用性和条款。
> `/dashboard/free-tiers` 实时页面的动画摘要。每个数字的计算方式：**[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**。
> <br/> <sub>目录最近一次审核日期为 2026-12-16。数据可能双向变化。某个提供者结束免费层级，实际数字就会下降；新的提供者加入，数字就会上升。我们发布的是目录计算出的数据，从不向上取整来呈现最佳情况。</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 支持 67 种语言</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="英语 (en)" title="英语 (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="葡萄牙语 — 巴西 (pt-BR)" title="葡萄牙语 — 巴西 (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="葡萄牙语 (pt)" title="葡萄牙语 (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="西班牙语 (es)" title="西班牙语 (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="法语 (fr)" title="法语 (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="意大利语 (it)" title="意大利语 (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="德语 (de)" title="德语 (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="荷兰语 (nl)" title="荷兰语 (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="俄语 (ru)" title="俄语 (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="乌克兰语 (uk-UA)" title="乌克兰语 (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="波兰语 (pl)" title="波兰语 (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="捷克语 (cs)" title="捷克语 (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="斯洛伐克语 (sk)" title="斯洛伐克语 (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="罗马尼亚语 (ro)" title="罗马尼亚语 (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="匈牙利语 (hu)" title="匈牙利语 (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="保加利亚语 (bg)" title="保加利亚语 (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="丹麦语 (da)" title="丹麦语 (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="芬兰语 (fi)" title="芬兰语 (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="挪威语 (no)" title="挪威语 (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="瑞典语 (sv)" title="瑞典语 (sv)"></a>
  <a href="README.md"><img src="../../assets/flags/cn.svg" width="30" alt="中文 — 简体 (zh-CN)" title="中文 — 简体 (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="中文 — 繁体 (zh-TW)" title="中文 — 繁体 (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="日语 (ja)" title="日语 (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="韩语 (ko)" title="韩语 (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="泰语 (th)" title="泰语 (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="越南语 (vi)" title="越南语 (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="印度尼西亚语 (id)" title="印度尼西亚语 (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="马来语 (ms)" title="马来语 (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="菲律宾语 (phi)" title="菲律宾语 (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="印地语 (hi)" title="印地语 (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="古吉拉特语 (gu)" title="古吉拉特语 (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="马拉地语 (mr)" title="马拉地语 (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="泰米尔语 (ta)" title="泰米尔语 (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="泰卢固语 (te)" title="泰卢固语 (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="孟加拉语 (bn)" title="孟加拉语 (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="乌尔都语 (ur)" title="乌尔都语 (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="波斯语 (fa)" title="波斯语 (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="阿拉伯语 (ar)" title="阿拉伯语 (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="希伯来语 (he)" title="希伯来语 (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="土耳其语 (tr)" title="土耳其语 (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="阿塞拜疆语 (az)" title="阿塞拜疆语 (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="斯瓦希里语 (sw)" title="斯瓦希里语 (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="希腊语 (el)" title="希腊语 (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="克罗地亚语 (hr)" title="克罗地亚语 (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="塞尔维亚语 (sr)" title="塞尔维亚语 (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="立陶宛语 (lt)" title="立陶宛语 (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="爱沙尼亚语 (et)" title="爱沙尼亚语 (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="拉脱维亚语 (lv)" title="拉脱维亚语 (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="斯洛文尼亚语 (sl)" title="斯洛文尼亚语 (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="马耳他语 (mt)" title="马耳他语 (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="爱尔兰语 (ga)" title="爱尔兰语 (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="卡纳达语 (kn)" title="卡纳达语 (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="马拉雅拉姆语 (ml)" title="马拉雅拉姆语 (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="奥里亚语 (or)" title="奥里亚语 (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="旁遮普语 (pa)" title="旁遮普语 (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="尼泊尔语 (ne)" title="尼泊尔语 (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="僧伽罗语 (si)" title="僧伽罗语 (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="缅甸语 (my)" title="缅甸语 (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="高棉语 (km)" title="高棉语 (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="豪萨语 (ha)" title="豪萨语 (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="约鲁巴语 (yo)" title="约鲁巴语 (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="伊博语 (ig)" title="伊博语 (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="阿姆哈拉语 (am)" title="阿姆哈拉语 (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="乌兹别克语 (uz)" title="乌兹别克语 (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="格鲁吉亚语 (ka)" title="格鲁吉亚语 (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="亚美尼亚语 (hy)" title="亚美尼亚语 (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="波斯尼亚语 (bs)" title="波斯尼亚语 (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### 加入社区

**👋 关注维护者 — 第一时间获取新提供者、版本发布和技巧：**

[![在 LinkedIn 上关注 Diego](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![在 GitHub 上关注 @diegosouzapw](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp 全球](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp 巴西](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![网站](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**问题、提供者建议、路线图和支持 → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 全球](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 巴西](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 官方频道](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [门户](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![星标](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Star History Rank](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub 排名](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![开源 LLM 网关](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute 星标排名：按 GitHub 星标数排列的前五大开源 LLM 网关，其中仅列出 OmniRoute。每日根据 GitHub API 更新。"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## 网关不断壮大

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute 发布轨道。准备窗口：v3.8.50 至 v3.8.53（注册表、分解、无头模式）以及 v3.8.54（发布基础设施，最后一个准备版本）。验证窗口，优先修复，同时持续加入改进：v3.8.55 特征测试和边界，v3.8.56 金丝雀测试和性能基线，v3.8.57 安全与合规检查，v3.8.58 3.9.0 版本切出的演练，v3.8.59 最终冻结和 GO/NO-GO。随后是 v3.9.0 LTS：stable/v3 线路，同时 v4 在 develop 上启动。不存在 v3.8.60。"/>

<p align="center"><b><a href="../../../ROADMAP.md">路线图</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">发布策略</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO 检查清单</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS 支持窗口</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## 安装、连接提供者，然后通过一个端点进行路由

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="使用 OmniRoute 的四个步骤。使用 npm install -g omniroute 进行安装，运行 omniroute，在控制面板中连接提供者并创建 API 密钥，然后使用模型 auto 调用 http://localhost:20128/v1。"/>

```bash
# 连接提供者后，在控制面板 → API Keys 中创建 OmniRoute 密钥：
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` 需要一个符合条件的路由。全新安装可能没有符合条件的免密钥目标，并且免密钥提供者可能会拒绝第三方客户端。默认情况下，标记为 `tos: avoid` 的提供者（包括 Kiro）会被自动路由排除；连接账户不会覆盖此设置。选择提供者前，请参阅 [免费层级指南](docs/getting-started/FREE-TIERS-GUIDE.md)。</sub>

<sub>适用于 **Python、Node.js、PHP 和 cURL** 的复制粘贴式快速入门脚本：[`examples/quickstart/`](../../../examples/quickstart/)。分步版本：[快速入门](#quick-start)。</sub>

<br/>

<br/>

<a id="the-promise"></a>

# 我们的承诺

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="The Promise — 一个端点和 541 个提供者。自动回退功能会在另一个健康目标可用时保持路由。六大支柱：跨 541 个提供者的弹性回退 · 符合条件的工作负载最高可节省 95% 的令牌成本 · $0 起步，140+ 个提供者提供免费方案，59 个提供者永久免费且无需重复付费/密钥 · 通过一个配置支持 39 个 CLI/代理集成 · 在 /v1 提供 OpenAI、Claude、Gemini 和 Responses API 兼容性 · 生产控制包括断路器、TLS 隐身、包含 129 个工具的 MCP、A2A、记忆、护栏、评估，以及覆盖 9,500+ 个受跟踪测试文件的 65,000+ 个静态测试声明。"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# 为什么选择 OmniRoute？

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="为什么选择 OmniRoute — 不再折腾 10 个控制面板、失效的 API 密钥和意外账单。十大日常痛点及解决方案：配额到期未使用 → 最大化订阅价值；编码过程中遇到速率限制 → 4 层自动回退（订阅 → API → 低价 → 免费）；工具输出消耗令牌 → RTK + Caveman 压缩（15–95%）；昂贵的 API → 优先尝试输入令牌价格更低的成本优化路由；每个工具都要单独设置 → 一个端点、一个控制面板；AI 受阻 → 3 级代理 + TLS 隐身；密钥失效 → 3 层弹性机制（断路器、密钥冷却、模型锁定）；团队共享一个订阅 → 通过密钥池实现公平共享配额；提示词经过他人的云端 → 本地优先，并使用 AES-256-GCM 加密密钥；无法查看支出 → 实时分析（使用量、配额、节省金额、p95 延迟）。"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute 请求流程：你的 IDE 或 CLI（Claude Code、Cursor、Cline……）调用一个本地端点（http://localhost:20128/v1）；OmniRoute 智能路由器（RTK + Caveman 压缩、22 种路由策略、断路器、TLS 隐身、MCP、A2A、护栏）可以在 4 个提供者层级之间进行回退，只要仍有符合条件且健康的目标可用即可 — 第 1 层订阅、第 2 层 API 密钥、第 3 层低价和第 4 层免费。"/>

</div>

<br/>

## 可用

README 的每个部分都按你想要执行的操作进行分组。

| 目标             | 章节                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **开始使用**     | [安装、连接提供者，然后通过一个端点路由](#install-connect-a-provider-then-route-through-one-endpoint) · [快速入门](#quick-start) · [更多安装方法](#more-install-methods--docker-source-pnpm-arch) · [免费层令牌额度](#free-tokens) · [语言](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **了解**         | [承诺](#the-promise) · [为什么选择 OmniRoute？](#why-omniroute) · [OmniRoute 的不同之处](#what-sets-omniroute-apart) · [网关不断发展壮大](#the-gateway-keeps-growing) · [最新变化](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **路由**         | [组合](#combos-the-flagship) · [零配置 `auto`](#zero-config-just-use-auto) · [22 种路由策略](#routing-strategies) · [内置弹性机制](#resilience-is-built-in-3-independent-layers) · [OmniRoute 雷达](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **提供者和工具** | [AI 提供者](#ai-providers) · [每个主要实验室](#every-major-lab--through-one-endpoint) · [每天或每月免费](#free-every-day-or-month) · [试用和注册额度](#trial-and-signup-credits) · [兼容的 CLI 和编程代理](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **运行方式**     | [OmniRoute 的运行位置](#where-omniroute-runs) · [适用于 VS Code 的 OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [适用于 macOS 的 OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [私密且本地优先](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **CLI 和协议**   | [完整的 CLI、MCP 和 A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [远程模式](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [连接代理](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **节省令牌**     | [压缩概览](#save-1595-tokens--automatically) · [工作原理](#how-it-works--pipeline-architecture--savings-math) · [13 引擎技术栈](#engine-stack) · [输出样式和按请求控制](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **查看示例**     | [OmniRoute 实战](#omniroute-in-action) · [视频指南](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **参考**         | [技术栈](#tech-stack) · [文档](#documentation) · [新用户](#if-you-are-new-to-omniroute) · [运维人员](#if-you-are-deploying-or-operating-a-server) · [路由文档](#if-you-want-to-control-how-requests-are-routed) · [支出和配额](#if-you-want-to-track-spend-and-quota) · [提供者指南](#if-you-are-connecting-a-specific-provider) · [令牌和上下文](#if-you-want-to-save-tokens-or-add-context) · [编码工具和 CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [扩展和流量](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [上游代理](#if-you-route-upstream-traffic-through-proxies) · [安全审查](#if-you-are-reviewing-security) · [代码](#if-you-want-to-understand-the-code) · [贡献](#if-you-want-to-contribute) · [资源说明](#if-you-are-looking-for-asset-notes) |
| **社区**         | [社区和帮助](#community--help) · [加入社区](#join-the-community) · [顶级贡献者](#top-contributors) · [按合并的拉取请求](#external-contributors-by-merged-pull-requests) · [按 GitHub 归属的提交](#github-attributed-commits) · [所有贡献者](#1200-contributors) · [如何贡献](#how-to-contribute) · [发布新版本](#releasing-a-new-version) · [Star 数](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **支持与致谢**   | [支持 OmniRoute](#support-omniroute) · [赞助者](#sponsors) · [开源伙伴](#supported-by-our-open-source-friends) · [许可证](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **致谢**         | [概览](#acknowledgments) · [传承与网关](#lineage--gateway) · [压缩引擎](#context--token-compression--engines) · [紧凑格式与代码感知工具](#compact-formats-token-research--code-aware-tooling) · [记忆与 RAG](#memory--rag) · [流量检查与 MITM 透明代理](#traffic-inspection-mitm--transparent-proxy) · [模型数据、可观测性与 UI](#model-data-observability--ui) · [安全性](#security) · [辅助工具](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                            |

<br/>

<a id="combos-the-flagship"></a>

## 组合：旗舰功能

1. **从 `auto` 开始。** 在与 OpenAI 兼容的客户端中设置模型。OmniRoute 会根据已连接的提供者构建虚拟组合，并实时为候选项评分。
2. **保存组合以获得更多控制。** 选择名称、目标列表和策略，然后将该名称用作模型。策略决定首先使用哪个目标，以及如何尝试其余目标。

组合会自动在多个模型之间进行路由。当配额耗尽、提供者失败或模型被锁定时，它会尝试下一个符合条件且运行正常的目标。

<a id="zero-config-just-use-auto"></a>

### 零配置：直接使用 `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

不同变体会调整权重。最近已知可用路由会继续使用上一个成功的提供者，直到其失败，然后重新评分。`auto/fast` 和 `auto/cheap` 表示偏好，但不保证使用最快或最便宜的模型。

| 模型 ID             | 行为                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 平衡的默认权重。                                                                                                                                                                                               |
| `auto/fast`         | 偏好低延迟和健康状况良好的提供者。                                                                                                                                                                             |
| `auto/cheap`        | 偏好目录价格较低的模型。                                                                                                                                                                                       |
| `auto/coding`       | 面向代码生成的质量优先权重。                                                                                                                                                                                   |
| `auto/smart`        | 质量优先权重，包含 10% 的探索比例（默认为 5%）。                                                                                                                                                               |
| `auto/lkgp`         | 使用与 `auto` 相同权重的显式最近已知可用路由。                                                                                                                                                                 |
| `auto/subscription` | 仅使用经过实时验证的套餐配额。无可用配额时返回 HTTP 503，并避免使用计费回退。                                                                                                                                  |
| `auto/thrifty`      | 套餐 → 免密钥 → 免费 → 低价 → 高级。可能会使用计费模型，并在配额和冷却时间允许时返回套餐。                                                                                                                     |
| `auto/offline`      | 偏好配额和速率限制余量。请求仍会发送到你的提供者。                                                                                                                                                             |
| `auto/chaos`        | 并行使用每个提供者的一个模型，默认最多五个模型，配置后最多十个模型。每个模型发起一次上游调用。返回排名最高的回复；如果排名最高的模型失败，则返回最后一个成功的面板回复。使用 `fusion` 可通过评审模型综合回复。 |

类别和可选层级示例包括 `auto/coding:fast`、`auto/coding:free`、`auto/reasoning:pro` 和 `auto/vision`。如果没有匹配的已连接候选项，请求会返回 HTTP 503，并且池会保持精简。[自动组合指南](./docs/routing/AUTO-COMBO.md) · [订阅优先路由](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### 或自行构建：22 种路由策略

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI 接受 22 种策略中的 15 种。控制面板和 combos API 接受全部 22 种策略。

| 策略                | 行为                                                                                                                                                        |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 使用 16 因子 Auto-Combo 评分器实时对候选项进行排序。                                                                                                        |
| `cache-optimized`   | 优先选择可能在缓存中保留提示前缀的账户。                                                                                                                    |
| `context-optimized` | 优先尝试已知上下文窗口最大的目标。                                                                                                                          |
| `context-relay`     | 保持你的顺序，并在切换账户时传递对话摘要。                                                                                                                  |
| `cost-optimized`    | 按目录中的输入令牌价格排序，未知项置于末尾。最终请求成本可能有所不同。                                                                                      |
| `expiry-first`      | 优先使用可能即将过期的配额，先使用每小时剩余量最高且距离重置最近的配额。                                                                                    |
| `fill-first`        | 一直使用第一个可用目标，直到其耗尽或失败，然后继续下一个。                                                                                                  |
| `fusion`            | 并行查询一个面板，并让评审器综合生成一个答案。                                                                                                              |
| `headroom`          | 选择在 5 小时和每周窗口中可用容量最多的目标。                                                                                                               |
| `jev`               | TypeSafe Jev 决定运行已排序列表中的哪些条目。启用 `COMBO_JEV_STRATEGY_ENABLED` 后，每次请求都会发送摘录，并使用付费 TypeSafe 调用。关闭时，按你的顺序执行。 |
| `least-used`        | 选择此组合中记录请求数最少的目标。                                                                                                                          |
| `lkgp`              | 优先尝试上次成功的提供者，否则保持你的顺序。                                                                                                                |
| `p2c`               | 采样两个目标，并根据成功率和延迟进行选择。                                                                                                                  |
| `pipeline`          | 按顺序将每个步骤的输出传递给下一个目标，并仅返回最终答案。                                                                                                  |
| `priority`          | 按你的顺序尝试目标。会话粘性会保留该顺序。                                                                                                                  |
| `quota-weighted`    | 跳过已耗尽的账户，并根据剩余配额和进行中的负载进行选择。                                                                                                    |
| `random`            | 每次请求都进行随机排序。相同的第一个目标可能会重复出现。                                                                                                    |
| `reset-aware`       | 综合评估会话窗口和每周窗口中的剩余配额以及距离重置的时间。                                                                                                  |
| `reset-window`      | 尝试配额窗口最早重置的账户。                                                                                                                                |
| `round-robin`       | 按顺序轮换，默认每个目标连续成功三次。                                                                                                                      |
| `strict-random`     | 从随机打乱的牌堆中依次抽取，使每个目标在重复之前都先作为首选一次。                                                                                          |
| `weighted`          | 按权重抽取第一个目标，并将其余目标作为后备。分配结果基于统计。需要严格轮换时，请使用 `round-robin`。                                                        |

配额策略会使用提供者报告的实时数据，包括 5 小时和每周订阅窗口。`fusion` 和 `pipeline` 每个请求会发起多次上游调用。

16 因子评分器使用配额、健康状况、成本、延迟、任务匹配度、稳定性、层级优先级、层级亲和性、特异性匹配度、上下文亲和性、缓存亲和性、会话可用性、重置窗口亲和性、连接密度、质量和可靠性。权重因配置文件而异。默认情况下，缓存亲和性、重置窗口亲和性和可靠性的权重为零。[评分因素](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="展示所有 22 种公开 OmniRoute 组合路由策略如何选择、排序或串联目标的动画网格。"/>

在使用 `strategy: "auto"` 的已保存组合中，`config.routerStrategy` 可选择 `rules`、`score`、`cost`（`eco`）、`latency`（`fast`）、`sla-aware`（`sla`）、`lkgp`、`nadir` 或 `decision`。[自动路由策略](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="八种自动路由策略，以及按组归类的示例选择和别名。Nadir 和 decision 在其决策器不可用时回退到 rules。"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### 内置弹性：3 个独立层

故障会在三个范围内得到处理，因此单个异常模型不会拖垮其账户，单个异常账户也不会拖垮其提供者。

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute 弹性机制：3 个独立的自愈层，为不同故障选择合适的层。第 1 层，提供者熔断器（整个提供者）：仅在 408/500/502/503/504 时触发；OAuth 提供者在失败 8 次后打开，API 密钥提供者在失败 12 次后打开；60 秒或 30 秒后重置并进入 HALF-OPEN 探测状态，采用延迟恢复；处于 OPEN 状态时，组合会将请求重新路由到下一个提供者。第 2 层，连接冷却（单个密钥或账户）：OAuth 的基础时间为 5 秒，API 密钥的基础时间为 3 秒，采用带有防惊群保护的指数退避；成功后清除错误状态；一个正在冷却的密钥会被跳过，同时其他同级密钥继续提供服务。第 3 层，模型锁定（单个模型）：每个模型在遇到 429、404 或访问拒绝时仅锁定该模型，不会影响整个连接。终止状态（被封禁、已过期、额度耗尽）需要等待操作员处理；它们不是冷却状态。"/>

#### 如果整个提供者不可用

**提供者熔断器**在出现状态码 408、500、502、503 或 504 的失败达到 8 次（OAuth）或 12 次（API 密钥）后打开。组合会在该提供者处于打开状态期间跳过它。经过 60 秒或 30 秒后，会发送一次探测请求来决定是否关闭熔断器。

#### 如果某个密钥或账户受到速率限制

**连接冷却**只会暂停该连接，并从 5 秒（OAuth）或 3 秒（API 密钥）开始采用指数退避。同一提供者的其他密钥会继续提供服务。

#### 如果某个模型被拒绝

**模型锁定**会在该连接上的某个模型遇到 429、404 或访问拒绝后，仅阻止该模型。相同连接上的其他模型会继续提供服务。

被封禁、已过期和额度不足的连接属于终止状态，而不是冷却状态：需要等待你修复它们。

<sub>[自动组合引擎](docs/routing/AUTO-COMBO.md) · [弹性指南](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute 的独特之处

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute 的差异化优势 — 与 9router、OpenRouter、CLIProxyAPI 和 LiteLLM 在 13 项能力上的截至当前日期的功能快照对比。OmniRoute：541 个提供者，140+ 个提供者提供免费方案，22 种路由策略，13 引擎令牌压缩，内置包含 129 个工具的 MCP 服务器，A2A 代理协议，持久化记忆，护栏，云代理，TLS 指纹隐身，Desktop/Termux/PWA 以及 67 个 i18n UI 本地化语言。OmniRoute 采用 MIT 许可证并支持自行托管。竞争者的能力和数量可能会发生变化；请参阅链接的方法说明。"/>

<sub>📊 与 9router、OpenRouter、CLIProxyAPI 和 LiteLLM 的完整方法说明及逐项功能详情 → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## 由我们的开源伙伴支持

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — 开放前沿智能 · 2.8T 参数 · 100 万 token 上下文"/>
  </a>
</p>

> **想成为开源伙伴吗？** 这些公司支持开源，并帮助 OmniRoute 持续发展 — 我们会公开说明他们提供的每一枚 token 的去向。欢迎联系：[diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="../../../public/providers/kimi-logomark-dark.svg">
          <img src="../../../public/providers/kimi-logomark-light.svg" width="64" alt="Kimi（Moonshot AI）"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="创始开源伙伴"/>
    </td>
    <td>
      感谢我们的创始开源伙伴 <b>Kimi（Moonshot AI）</b> 对本项目的支持！Kimi 是开放权重 K2 和 K3 模型系列背后的 AI 实验室 — <b>Kimi K3</b> 提供 100 万 token 的上下文窗口、原生视觉能力以及前沿级编码能力，价格仅为闭源模型的一小部分，并且可以开箱即用地配合 Claude Code、Codex 以及 OmniRoute 所支持的所有编码工具。
      <br/><br/>
      <b>Kimi 的支持所推动的工作：</b> Kimi 的 API 额度为 OmniRoute 的 AI 验证发布流程提供支持 — 即 <i>由 Kimi K3 提供支持的合并验证</i>阶段，在每个拉取请求发布前对其进行审查 — 同时也支持日常功能开发。OmniRoute 在两种接入方式上均提供一等支持：直接使用 <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a>（<code>kimi-k3</code>），以及使用 <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code 编码计划</a>（OAuth 和 API key）。OmniRoute 也是 Kimi 支持计划中的首个巴西开源项目。<a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>获取 Kimi API key，额外获得 15% 额度 →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="开源伙伴"/>
    </td>
    <td>
      感谢 OmniRoute 的开源伙伴 <b>Cheaper Inference</b> 对本项目的支持！Cheaper Inference 是一个按成本排名的网关，转售 42 个前沿模型 — Claude、GPT-5.x、Gemini、Kimi K3、GLM、DeepSeek、Grok 和 MiniMax — 通过一个兼容 OpenAI 的端点提供服务，并将每个请求路由至符合条件且价格最低的提供者，同时始终不会收取高于模型厂商标价的费用。
      <br/><br/>
      <b>OmniRoute 中的一等支持：</b> Chat Completions、原生 <code>/v1/responses</code> 端点、视觉能力、工具调用以及 3 个图像模型（<code>grok-imagine</code>、<code>nano-banana-pro</code>、<code>nano-banana-2</code>，可通过 <code>cheaperinference/&lt;model&gt;</code> 访问）。<a href="https://cheaperinference.com/?utm_source=omniroute"><b>获取 API key →</b></a>
    </td>
  </tr>
</table>

<sub>带有 <code>aff=omniroute</code> 的链接为合作伙伴链接。它们不会增加你的任何成本，但会为项目提供资金支持。</sub>

<br/>

<details open>
<summary><sub><b>🎟️ 联盟推广优惠</b> — 来自未赞助我们的提供者的免费注册优惠券（点击展开）</sub></summary>

<sub><i>本部分仅提供推荐/优惠券代码。赞助合作关系位于上方的 <b>🤝 由我们的开源伙伴支持</b> 部分。OmniRoute 与此处列出的提供者没有任何赞助或合作关系 — 这些是任何人都可以使用的公开优惠券。</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — 推荐链接（官方网站：<a href="https://agentrouter.org">agentrouter.org</a>）· <b>每日签到可获得 25 美元额度</b>，使用邀请码注册还可额外获得 50 美元（截至 2026-11-28 已核实；免费服务器，预计延迟较高 — 适合测试，不适合生产环境）。自 <b>v3.8.50</b> 起，OmniRoute 提供一等支持：Chat Completions、兼容 Anthropic 的线路格式以及兼容 OpenAI 的路径。其公开模型列表目前显示 <code>gpt-6.1-sol</code> 和 <code>gpt-5.6-sol</code>。<b><a href="https://agentrouter.org/register?aff=70LM">注册 →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>联盟推广链接 — OmniRoute 与此提供者没有任何赞助或合作关系。</i></sub>
    </td>
  </tr>
</table>

<sub>知道其他能为 OmniRoute 用户提供丰厚免费注册优惠的提供者吗？提交 issue，我们会将其添加到这里。</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## 支持 OmniRoute

OmniRoute 采用 MIT 许可证，并以开放方式维护。如果它为你节省了时间或金钱，以下是帮助其保持独立的方式。赞助不会影响路由：它带来的是曝光度，而不是排名。

<table>
  <tr><th align="left">方式</th><th align="left">适合场景</th><th align="left">链接</th></tr>
  <tr><td nowrap><b>为仓库加星</b></td><td>免费，而且有助于提高曝光度</td><td><a href="https://github.com/cheaper-inference/OmniRoute">为 OmniRoute 加星</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>一次性或每月赞助。个人账户赞助不收取平台费用</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>快速的一次性小额赞助，捐赠者无需注册</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>小额、非正式的支持</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>定期赞助，由非营利组织运营</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>公司、发票</sub></td><td>即将开放：该集体正在等待财务托管方批准，目前尚不接受捐款</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b>（巴西）</td><td>即时到账，无手续费</td><td>下方提供密钥和二维码</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC、ETH、USDT-TRC20、USDC-Solana（Monero 即将推出）</td><td>下方提供地址</td></tr>
</table>

### 以公司身份赞助

公司现在可以通过 GitHub Sponsors 使用 GitHub 组织账户进行赞助，GitHub Sponsors 为组织提供发票结算功能。[Open Collective 页面](https://opencollective.com/omniroute)面向需要发票和公开财务记录的公司，但只有在财务托管方批准后才会开放。税务处理将取决于该托管方以及你所在的国家或地区。OmniRoute 不承诺捐款可以抵税。

### PIX（巴西）

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX 二维码"/>

密钥（随机）：`5d865059-bc44-483a-962d-43ceb80126eb`

PIX 复制粘贴码：

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### 加密货币

<table>
  <tr><th align="left">币种</th><th align="left">网络</th><th align="left"><img width="2000" height="0" alt=""> 地址</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>地址即将公布</td></tr>
</table>

> [!IMPORTANT]
> 每种币只能通过所示网络发送。通过错误的网络转账可能导致资金损失。

发现错误或有反馈？请发起一个[讨论](https://github.com/cheaper-inference/OmniRoute/discussions)。

<br/>

<p><strong>开发者说明：</strong>为了方便开发者，项目可能会在 npm install/postinstall 期间生成本地 <code>.env</code> 文件。该文件会通过 <code>.gitignore</code> 被有意忽略，绝不能提交。如果意外提交，请轮换所有已暴露的密钥，并将该文件从历史记录中移除。有关管理本地环境文件和密钥的指导，请参阅 <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>。</p>

## OmniRoute Radar

Radar 会在版本发布之间持续更新已签名的免费层目录。实时 Radar 目录和优惠俱乐部均免费。作为回报，我们希望您在 GitHub 上点亮 Star。同步采用选择加入机制。启用后，OmniRoute 会下载已签名的源，源服务会看到您的 IP 地址。OmniRoute 会发送一次您的 GitHub 令牌以验证您是否点亮了 Star，然后在每次同步时发送包含您的 GitHub 用户 ID 和登录名的通行凭证。对促销活动进行投票时会发送随机安装 ID。Radar 永远不会接收提示、响应、模型流量、提供者凭据或提供者配置（[Radar 接收的内容](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)）。

上述数字来自此版本随附的目录。Radar 可能会在版本发布之间显示更新的数据。每周都会添加新的免费方案和促销活动。请在 Radar 上关注这个实时增长的数字。

**[打开 Radar 页面 →](https://radar.omniroute.online/)** · **[Radar 的工作方式 →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## 最新动态

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

最新版本。[发布说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)。

- **预算规则。** 在 API 密钥组中按人员设置支出上限，并支持共享池和个人覆盖设置。在您创建规则之前，不会有任何变化。[预算规则](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 模型。** Claude Opus 5.6 和 Claude Sonnet 5.6 已在 Anthropic、Claude Code、Amazon Bedrock 和 Vertex AI 上提供。默认模型保持不变。[PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **持久化推理。** 在 Codex 应用服务器和 OpenAI API 密钥连接的 `/v1/responses` 上选择启用 Persistent 模式，以便单个请求持续推理最长 24 小时。本版本使用流式传输。[PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi。** 从 CLI 设置并启动 `omp`，并在控制面板中为其每个角色选择模型。[CLI 集成](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **搜索和 OCR。** 使用 DeepSeek Search 和 Fetch API，或将文档发送至 OCR.space、LlamaParse、Datalab、Unstructured 和 Nutrient。[搜索工具工作室](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **语音和本地模型。** 文本转语音新增 Azure AI Speech、Vercel AI Gateway 和本地 Ollama。Jan、KoboldCpp、GPT4All、SGLang 和 TabbyAPI 加入本地聊天运行时。[PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **运维。** Webhook 会指出认证失败的账户。当服务器资源不足时，会在交互式请求之前拒绝后台请求。[Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

用于编码工具的 `omniroute launch`、每个 API 密钥的成本和令牌限制、可选的 passkey 登录、面向密钥持有者的选择加入式配额页面、基于时间的组合计划，以及不再需要支持者密钥的 Radar。[发行说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)。

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto 组合的帐户偏好设置、`expiry-first` 和 `jev` 策略、按端点划分的组合、可重复使用的 API 密钥策略，以及使用 ChatGPT 或 Microsoft 365 Copilot 登录。[发行说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)。

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

重新设计的仪表板、团队成本中心、用于 API 访问的 Entra ID、仪表板双因素登录以及 Kubernetes 清单。[发布说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)。

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

无头模式、模型发现筛选器、按密钥固定模型、Nadir 路由器以及 LLMLingua 压缩旁路服务。[发布说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)。

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

订阅优先路由、`quota-weighted` 策略、编排仪表板、扩展的语言支持以及 OpenCode v2 插件。[发布说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)。

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge、自愿加入的 Radar 目录、OmniConductor 集群委派，以及将桌面应用连接到正在运行的服务器的支持。[发布说明](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)。

如需查看所有变更，请参阅 [CHANGELOG.md](CHANGELOG.md)；如需查看计划中的工作，请参阅 [ROADMAP.md](../../../ROADMAP.md)。

<br/>

<a id="compatible-clis--coding-agents"></a>

## 兼容的 CLI 和编码代理

仪表盘目录列出了 **39 个集成**（28 个编码工具和 11 个代理）。CLI 清单还添加了 Gemini CLI（通过 `omniroute run` 启动），以及它只能检测到的四个工具。其中，**8 个**可通过 `omniroute run` 启动，**12 个**可通过 `omniroute configure` 设置，**16 个**拥有专用的 `setup-*` 命令。请选择符合你需求的路径。

### 如果你想通过一条命令启动工具

`omniroute run` 会使用 OmniRoute 的 URL 和密钥，在其环境中启动工具。不会向磁盘写入任何内容。

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/anthropics/claude-code"><img src="../../../public/providers/claude.svg" width="40" height="40" alt="Claude Code"/><br/><sub><b>Claude Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/openai/codex"><img src="../../../public/providers/codex.svg" width="40" height="40" alt="Codex CLI"/><br/><sub><b>Codex CLI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/gemini.svg" width="40" height="40" alt="Gemini CLI"/><br/><sub><b>Gemini CLI</b></sub></td>
    <td align="center" width="96"><a href="https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" height="40" alt="Qwen Code"/><br/><sub><b>Qwen Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/anomalyco/opencode"><img src="../../assets/cli-icons/opencode-tile.svg" width="40" height="40" alt="OpenCode"/><br/><sub><b>OpenCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://aider.chat/docs/config/options.html"><img src="../../assets/cli-icons/aider-tile.svg" width="40" height="40" alt="Aider"/><br/><sub><b>Aider</b></sub></a></td>
    <td align="center" width="96"><a href="https://block.github.io/goose/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/goose.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/goose.svg" width="40" height="40" alt="Goose"/></picture><br/><sub><b>Goose</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/whycorporation/whycodes"><img src="../../assets/cli-icons/whycodes-tile.svg" width="40" height="40" alt="WhyCodes"/><br/><sub><b>WhyCodes</b></sub></a></td>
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
omniroute run omp      --model gemini/gemini-3.7-flash -- -p "reply OK"
omniroute setup-whycodes && omniroute run whycodes --model glm/glm-5.2

# 或以交互方式选择提供者和模型，并写入工具自身的配置：
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

每个命令都会遵循当前的远程上下文（`omniroute connect <host>`）。`--dry-run` 会打印确切的环境变量和参数，但不会运行任何内容；`--api-key-env NAME` 可避免密钥出现在 shell 历史记录中。Qwen Code、Gemini CLI 和 Oh My Pi 会在临时主目录中运行，并在退出时删除该目录。WhyCodes 仅从 `config.toml` 读取其提供者，因此请先运行一次 `setup-whycodes`，再运行 `run whycodes`。→ [CLI 集成](docs/guides/CLI-INTEGRATIONS.md)

### 如果你希望 OmniRoute 写入工具的配置

`omniroute configure <tool>` 允许你选择提供者和模型，然后写入工具自身的配置文件。所有八个启动目标都支持此功能，此外还有下面列出的四个工具。另外四个工具则拥有专用的 `setup-*` 命令。

<table>
  <tr>
    <td align="center" width="96"><a href="https://docs.cline.bot/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/cline.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cline.svg" width="40" height="40" alt="Cline"/></picture><br/><sub><b>Cline</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.continue.dev/"><img src="../../../public/providers/continue.svg" width="40" height="40" alt="Continue"/><br/><sub><b>Continue</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Kilo-Org/kilocode"><img src="../../assets/cli-icons/kilo-tile.svg" width="40" height="40" alt="Kilo Code"/><br/><sub><b>Kilo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://5dive.ai"><img src="../../assets/cli-icons/5dive-tile.svg" width="40" height="40" alt="5dive"/><br/><sub><b>5dive</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.cursor.com/settings/models"><img src="../../../public/providers/cursor.svg" width="40" height="40" alt="Cursor"/><br/><sub><b>Cursor</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.roocode.com/"><img src="../../assets/cli-icons/roocode-themed.svg" width="40" height="40" alt="Roo Code"/><br/><sub><b>Roo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/charmbracelet/crush"><img src="../../assets/cli-icons/crush-tile.svg" width="40" height="40" alt="Crush"/><br/><sub><b>Crush</b></sub></a></td>
    <td align="center" width="96"><a href="https://zed.dev/docs/ai/llm-providers#openai-api-compatible"><img src="../../../public/providers/zed-hosted.svg" width="40" height="40" alt="Zed"/><br/><sub><b>Zed</b></sub></a></td>
  </tr>
</table>

| <img width="2000" height="0" alt=""> 工具                                                    | 命令                           | 写入内容                             |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------ |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json              |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                 |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json              |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json     |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                    |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml          |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml              |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json       |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml              |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json        |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive 身份验证配置文件               |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | 不写入任何内容；打印 Cursor 设置步骤 |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo 导入 JSON 和 autoImport 指针     |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json           |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                    |

### 如果您的工具仅接受基础 URL

这些目录条目在控制面板中都有对应的工具指南。将工具的兼容 OpenAI 或 Anthropic 的基础 URL 设置为 `http://localhost:20128/v1`，并使用 OmniRoute API 密钥。其中有三个工具（Factory Droid、Cursor Agent CLI 和 Warp AI）仅部分支持自定义基础 URL。

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/Hmbown/CodeWhale"><img src="../../assets/cli-icons/codewhale-tile.svg" width="40" height="40" alt="CodeWhale"/><br/><sub><b>CodeWhale</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/hunterbown/deepseek-tui"><img src="../../../public/providers/deepseek.svg" width="40" height="40" alt="DeepSeek TUI"/><br/><sub><b>DeepSeek TUI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/factory.svg" width="40" height="40" alt="Factory Droid"/><br/><sub><b>Factory Droid</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/antinomyhq/forge"><img src="../../assets/cli-icons/forge-tile.svg" width="40" height="40" alt="ForgeCode"/><br/><sub><b>ForgeCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://x.ai/cli"><img src="../../../public/providers/grok.svg" width="40" height="40" alt="Grok Build"/><br/><sub><b>Grok Build</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes Agent"/></picture><br/><sub><b>Hermes Agent</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/1jehuang/jcode"><img src="../../assets/cli-icons/jcode-tile.svg" width="40" height="40" alt="jcode"/><br/><sub><b>jcode</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.letta.com"><img src="../../assets/cli-icons/letta-tile.svg" width="40" height="40" alt="Letta CLI"/><br/><sub><b>Letta CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/can1357/oh-my-pi"><img src="../../assets/cli-icons/omp-tile.svg" width="40" height="40" alt="Oh My Pi"/><br/><sub><b>Oh My Pi</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/openclaw.svg" width="40" height="40" alt="OpenClaw"/><br/><sub><b>OpenClaw</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://github.com/badlogic/pi"><img src="../../assets/cli-icons/pi-tile.svg" width="40" height="40" alt="Pi"/><br/><sub><b>Pi</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/PrimeIntellect-ai/prime-agent"><img src="../../assets/cli-icons/prime-agent-tile.svg" width="40" height="40" alt="Prime Agent"/><br/><sub><b>Prime Agent</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/leonardcser/smelt"><img src="../../assets/cli-icons/smelt-tile.svg" width="40" height="40" alt="Smelt"/><br/><sub><b>Smelt</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/asheshgoplani/agent-deck"><img src="../../assets/cli-icons/agent-deck-tile.svg" width="40" height="40" alt="Agent Deck"/><br/><sub><b>Agent Deck</b></sub></a></td>
    <td align="center" width="96"><a href="https://code.visualstudio.com/docs/copilot/overview"><img src="../../../public/providers/copilot.svg" width="40" height="40" alt="GitHub Copilot"/><br/><sub><b>GitHub Copilot</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://docs.cursor.com/advanced/api"><img src="../../../public/providers/cursor.svg" width="40" height="40" alt="Cursor Agent CLI"/><br/><sub><b>Cursor Agent CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.openinterpreter.com/"><img src="../../assets/cli-icons/interpreter-tile.svg" width="40" height="40" alt="Open Interpreter"/><br/><sub><b>Open Interpreter</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Gitlawb/openclaude"><img src="../../assets/cli-icons/openclaude-tile.svg" width="40" height="40" alt="OpenClaude"/><br/><sub><b>OpenClaude</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.warp.dev/"><img src="../../assets/cli-icons/warp-tile.svg" width="40" height="40" alt="Warp AI"/><br/><sub><b>Warp AI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="自定义 CLI"/><br/><sub><b>自定义 CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### 如果你的工具没有基础 URL 设置，或者只能被检测到

这些工具不接受自定义基础 URL。ZCode 通过其本地应用服务器连接，Antigravity 和 Kiro 通过 OmniRoute 的 MITM 目标连接，而 Hermes 仅提供指南入口（使用 Hermes Agent 进行基础 URL 设置）。Amp、Devin CLI、Qoder CLI 和 Windsurf 可以在你的计算机上被检测到，但不在目录中。

<table>
  <tr>
    <td align="center" width="96"><a href="https://zcode.z.ai"><img src="../../../public/providers/zhipu.svg" width="40" height="40" alt="ZCode"/><br/><sub><b>ZCode</b></sub></a></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes"/></picture><br/><sub><b>Hermes</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/antigravity-tile.svg" width="40" height="40" alt="Antigravity"/><br/><sub><b>Antigravity</b></sub></td>
    <td align="center" width="96"><img src="../../../public/providers/kiro.svg" width="40" height="40" alt="Kiro"/><br/><sub><b>Kiro</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/amp-tile.svg" width="40" height="40" alt="Amp"/><br/><sub><b>Amp</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/devin-tile.svg" width="40" height="40" alt="Devin CLI"/><br/><sub><b>Devin CLI</b></sub></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="40" height="40" alt="Qoder CLI"/></picture><br/><sub><b>Qoder CLI</b></sub></td>
    <td align="center" width="96"><img src="../../../public/providers/windsurf.svg" width="40" height="40" alt="Windsurf"/><br/><sub><b>Windsurf</b></sub></td>
  </tr>
</table>

### 另有报告称可正常工作

deyin.ai 和 Zoo Code 不在目录或 CLI 清单中。请将它们配置为通用的 OpenAI 兼容客户端。

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>灰色文字图块表示其图标未存储在此仓库中的工具；它们是占位图，并非这些项目的徽标。各工具的设置 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode 软件包：[`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin)（OpenCode v1，通过 `omniroute setup opencode` 安装）和 [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2)（OpenCode v2）。旧版 `@omniroute/opencode-provider` 已弃用。</sub>

<a id="ai-providers"></a>

## 541 个 AI 提供者，其中 78 个提供免费访问

每个数字统计的对象不同，彼此不会相加。

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="每个数字统计的内容。541 个已注册的提供者。140+ 个标记为提供免费服务。78 个提供免费访问：其中 75 个需要 API 密钥，1 个无需密钥，2 个通过工具帐户提供，0 个通过网页聊天提供。369 个提供免费访问的目录条目，311 个不同的免费模型，40 个定期提供或无需密钥的提供者，以及 34 个公布配额的资源池。每月约 11.8B 个免费令牌，合计计算目录中的每个条目，包括已结束的服务；如果每个共享配额只计算一次，则每月约 135M 个。"/>

<sub>聊天目录：来自 255 个提供者的静态模型列表，3,335 个提供者/模型对，1,614 个不同的原始模型 ID。</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### 每个主要实验室——通过一个端点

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/meta-color.svg" width="40" alt="Meta Llama"/><br/><sub>Meta Llama</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/groq.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/groq.svg" width="40" alt="Groq"/></picture><br/><sub>Groq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nvidia-color.svg" width="40" alt="NVIDIA"/><br/><sub>NVIDIA</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/minimax-color.svg" width="40" alt="MiniMax"/><br/><sub>MiniMax</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cohere-color.svg" width="40" alt="Cohere"/><br/><sub>Cohere</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Perplexity</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>显示了 541 个已注册提供者中的 18 个。请在[提供者参考](docs/reference/PROVIDER_REFERENCE.md)中查看全部提供者。</sub>

</div>

<a id="free-every-day-or-month"></a>

### 每天或每月免费

这些提供者提供定期免费访问或无需密钥的免费访问。

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>周期性<br/>Kilo Auto Free、Tencent Hy3<br/>12 个免费模型，无已公布的令牌上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>周期性<br/>GPT-OSS 120B、Nemotron 3 Nano 30B<br/>每天约 200 次请求</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>周期性<br/>GLM-4.7-Flash、GLM-4.5-Flash<br/>无已公布的令牌上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>周期性<br/>ERNIE 4.0 8K<br/>无已公布的令牌上限</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>无需密钥<br/>24 个模型，无需密钥<br/>匿名访问不保证可用</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>每日<br/>9 个模型<br/>每天 10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>周期性<br/>Gemma 4 31B、Nemotron 3.5 Super<br/>约 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>每日<br/><code>:free</code> 模型<br/>一次性充值 $10 可将上限提高至每天 1,000 次请求</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>周期性<br/>Gemini 2.5 Flash、Gemini 3 Flash Preview<br/>受速率限制，无已公布的令牌上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>每日<br/>GPT-OSS 120B、GPT-OSS 20B<br/>每个模型有每日上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>每月<br/>Command A 系列<br/>每月约 800K 个令牌</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>每月<br/>morph-v3-large、morph-v3-fast<br/>每月 200 次请求</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### 试用和注册赠送额度

这些试用和注册赠送额度是一次性优惠，用完或到期后失效。

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7、GPT-OSS 120B<br/>一次性 $5 额度，有效期 30 天。需要绑定卡片。</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview、Kimi-K3<br/>9 个模型提供注册赠送额度</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow 列出的 $0 模型<br/>$1 额度，完成身份验证后还可使用 $0 模型</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro、V4 Flash<br/>注册赠送 5M 个令牌，无需绑定卡片</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4、GLM 5.1<br/>$1 入门额度</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B、DeepSeek R1<br/>$1–5 试用额度</sub></td>
  </tr>
</table>

提供者的限制和资格条件会发生变化；在依赖某项额度之前，请先向提供者确认。完整目录 → [提供者参考](docs/reference/PROVIDER_REFERENCE.md) · 限制、额度池和预算计算 → [免费层级](docs/reference/FREE_TIERS.md) · 实时使用情况 → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute 的运行位置

> 一台服务器，多种使用方式：全局 npm 安装、容器、桌面应用、macOS 菜单栏或 Android 手机。随后，客户端可通过浏览器、VS Code 或 OpenCode 连接到它。

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="每月 npm 下载量"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute 和 cheaperinference/omniroute 的 Docker 拉取次数总和"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub 发布资源下载量"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX 上的 OmniCopilot 版本"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG 下载量"/></a>
</p>

### 运行服务器

<table>
  <tr><th align="left">平台</th><th align="left">安装</th><th align="left">备注</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows、macOS 和 Linux。Node.js <code>&gt;=22.22.2 &lt;23</code> 或 <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> 和 <code>linux/arm64</code>。早期镜像和 <code>next</code> 通道仍使用 <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> 或 Quadlet</td><td align="left">可直接使用的单元文件位于 <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>无头服务器 / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">仅提供 API，关闭仪表板。强化版 Compose 配置包位于 <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>桌面应用（Electron）</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">从 Releases 下载</a></td><td align="left">Windows <code>.exe</code>、macOS <code>.dmg</code>（Intel 和 Apple Silicon）、Linux <code>.AppImage</code> 和 <code>.deb</code>（x64 和 arm64）</td></tr>
  <tr><td align="left" nowrap><b>通过 CLI 使用系统托盘</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS、Windows 和图形化 Linux。托盘菜单可打开仪表板和日志、切换自动启动以及停止服务器</td></tr>
  <tr><td align="left" nowrap><b>macOS 菜单栏（OmniRouteTray）</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">社区应用。负责监控服务器并自动更新。Apple Silicon，macOS 13+。<a href="#omniroutetray">详情如下</a></td></tr>
  <tr><td align="left" nowrap><b>Linux 托盘（omniroute-tray-linux）</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">从其代码仓库安装</a></td><td align="left">社区应用。KDE Plasma 6 小组件，以及适用于 GNOME、XFCE 和平铺式窗口管理器的 Qt 托盘。负责监控服务器并显示配额和日志。其作者已在 KDE Plasma 6 上进行测试</td></tr>
  <tr><td align="left" nowrap><b>Android（Termux）</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">无需 root。需要 Node 22.x 或 24.x+，以及用于原生模块的构建工具。请关闭电池优化以保持其运行</td></tr>
  <tr><td align="left" nowrap><b>从源代码运行</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">修改代码并参与贡献</td></tr>
</table>

> [!NOTE]
> **Node.js 是受支持的运行时。** 通过尽力而为的兼容路径，`bun install -g omniroute` 可以在 `bun:sqlite` 上启动，但不提供同等的支持保证。

### 连接到正在运行的服务器

<table>
  <tr><th align="left">客户端</th><th align="left">操作方式</th><th align="left">备注</th></tr>
  <tr><td align="left" nowrap><b>浏览器 / PWA</b></td><td align="left" nowrap>打开仪表板 → “添加到主屏幕” / “安装应用”</td><td align="left">Android、iOS 以及桌面版 Chrome/Edge。以全屏模式运行并缓存静态资源；服务器必须保持可访问才能进行路由</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>安装 <b>OmniCopilot</b> 扩展</td><td align="left">OmniRoute 模型会显示在原生 Copilot Chat 选择器中。<a href="#omnicopilot">详情如下</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> 或 <code>@omniroute/opencode-provider</code></td><td align="left">为你的网关写入 OpenCode 提供者配置</td></tr>
</table>

### 分发概览

收集时间：2026-12-23。

| 指标                             |       数量 | 范围                                                                                              |
| -------------------------------- | ---------: | ------------------------------------------------------------------------------------------------- |
| npm 下载量，最近 30 天           |   249,000+ | `omniroute`，采集日期前的 30 天                                                                   |
| Docker 拉取次数，两个镜像        | 2,688,000+ | `diegosouzapw/omniroute` 和 `cheaperinference/omniroute`，自 2026 年 2 月起                       |
| 所有 GitHub 发布资源下载量       |   775,000+ | 安装程序及更新清单、源代码归档、SBOM 和可选资源包                                                 |
| Discord 成员数                   |      2,578 | 项目 Discord 服务器的成员                                                                         |
| Telegram 成员数                  |      2,414 | 项目 Telegram 群组的成员                                                                          |
| WhatsApp 关注者数                |        379 | 项目 WhatsApp 频道的关注者                                                                        |
| npm 下载量，自首次发布以来       | 1,450,000+ | `omniroute`，2026 年 2 月 14 日至 11 月 15 日                                                     |
| Docker 拉取量，历史镜像          |  2,167,893 | `diegosouzapw/omniroute`，2026 年 2 月至 11 月 29 日                                              |
| Docker 拉取量，组织镜像          |      7,906 | `cheaperinference/omniroute`，官方镜像，2026 年 11 月 16 日至 29 日                               |
| 桌面安装程序下载量               |   201,000+ | 以 `.exe`、`.dmg`、`.AppImage` 或 `.deb` 结尾的发布资源，283 个发布版本，截至 2026 年 11 月 16 日 |
| OmniCopilot，VS Code Marketplace |    54,400+ | Marketplace 的 `install` 统计，截至 2026 年 12 月 2 日                                            |
| OmniCopilot，Open VSX            |    23,800+ | Open VSX 的 `downloadCount`，截至 2026 年 12 月 2 日                                              |
| OmniRouteTray DMG 下载量         |     1,600+ | `zoispag/omniroute-tray` 的所有发布版本，截至 2026 年 11 月 16 日                                 |

<sub>采集器每天更新前六行，其余每一行都是手动调查结果，日期记录在其“范围”单元格中。下载量、安装量和拉取次数并不代表唯一用户数；成员数和关注者数按频道分别统计。每一行都有自己的统计范围，因此各行不能相加。来源：npm 下载 API、Docker Hub API、GitHub Releases API、Discord、Telegram 和 WhatsApp 的成员数、Visual Studio Marketplace Gallery API、Open VSX API。上方的徽章会实时更新。</sub>

<sub>指南：[Docker](docs/guides/DOCKER_GUIDE.md) · [无头模式](../../guides/HEADLESS.md) · [桌面端](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [菜单栏托盘](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot：VS Code 原生 Copilot Chat 中的 OmniRoute

> 没有新的侧边栏，也没有新的聊天界面。OmniRoute 提供的每个聊天模型都会显示在**你已经在使用的 Copilot Chat 模型选择器中**，而 Copilot 的代理模式、工具调用、MCP 服务器和自定义指令仍可在你选择的模型上正常运行。

安装 **OmniCopilot**，启动 OmniRoute 服务器（扩展默认使用 `http://localhost:20128`），然后打开 Copilot Chat → 模型选择器 → **管理模型…** → **OmniRoute**，勾选所需的模型。在编辑器中，你也可以打开 **扩展**视图，搜索 **"OmniRoute"**，然后点击 **安装**。

<table>
  <tr><th align="left">商店</th><th align="left">安装</th><th align="left">编辑器</th><th align="right">快照，2026 年 12 月 2 日</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code 稳定版和 Insiders</td><td align="right">54,400+ 次安装</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor、Windsurf、VSCodium、Theia、code-server、Gitpod、Antigravity、Kiro</td><td align="right">23,800+ 次下载</td></tr>
</table>

<sub>两个商店当前的版本：<b>1.5.5</b>（发布于 2026 年 12 月 13 日）。Marketplace 安装量和 Open VSX 下载量是不同的指标，不会合并计算。要让模型显示出来，分支版本必须实现 VS Code 的聊天提供者 API。</sub>

<table>
  <tr><th align="left">功能</th><th align="left">可获得的能力</th></tr>
  <tr><td align="left" nowrap><b>代理模式和工具调用</b></td><td align="left">基于 VS Code 的原生语言模型提供程序 API 运行，因此 Copilot 的代理模式、工具、MCP 服务器和指令均可正常工作。长度超过 64 个字符的 MCP 工具名称会在传输时缩短，并在之后恢复</td></tr>
  <tr><td align="left" nowrap><b>视觉</b></td><td align="left">OmniRoute 目录中标记为支持视觉的模型可在聊天中接受图像附件</td></tr>
  <tr><td align="left" nowrap><b>流式推理</b></td><td align="left">思考模型会在答案流式输出时，在答案上方显示其推理过程。在 VS Code 1.120+ 中，<b>思考强度</b>菜单会发送 <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>模型选择器中的价格和组合</b></td><td align="left">每个模型都会显示其价格和上下文窗口。OmniRoute 组合会作为模型显示，并列出其策略和步骤</td></tr>
  <tr><td align="left" nowrap><b>连接和使用情况</b></td><td align="left">状态栏圆点、每日限额百分比，以及一个 Activity Bar 面板，其中显示您的密钥支出和提供程序配额（需要运行 v3.8.50 或更高版本的 OmniRoute 服务器）</td></tr>
  <tr><td align="left" nowrap><b>安全保存密钥</b></td><td align="left">API 密钥保存在 VS Code SecretStorage（操作系统密钥链）中，并与保存该密钥的服务器绑定。可选择为每个工作区设置单独的密钥</td></tr>
  <tr><td align="left" nowrap><b>编码 CLI</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> 会为 Codex CLI、Claude Code、Cline、Continue、Cursor、Aider、OpenCode 等写入 OmniRoute 配置</td></tr>
  <tr><td align="left" nowrap><b>标签页中的仪表板</b></td><td align="left">当服务器使用 <code>DASHBOARD_ALLOW_EMBED=vscode</code> 构建时，会在编辑器标签页中打开 OmniRoute 仪表板；否则会回退到浏览器</td></tr>
  <tr><td align="left" nowrap><b>42 种语言</b></td><td align="left">扩展界面会使用您的 VS Code 显示语言</td></tr>
</table>

> [!NOTE]
> **要求。** OmniCopilot 需要 **VS Code 1.104+**。从 **VS Code 1.122** 开始，无需登录 GitHub 或拥有 Copilot 计划即可使用提供程序模型；较旧版本还需要登录 Copilot 计划。内联补全和基于嵌入的功能不属于提供程序 API，仍需要 GitHub Copilot。在 Copilot Business/Enterprise 中，管理员可以禁用第三方模型提供程序。上游使用情况遵循各提供程序自身的价格和配额。

<sub>源代码、问题和版本发布：[cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot)（MIT）。设置、选择器计数、仪表板标签页和故障排除：[VS Code Copilot Chat 指南](docs/guides/VSCODE-COPILOT.md)。</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray：macOS 菜单栏中的 OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** 可从菜单栏持续运行 `omniroute serve`：它会启动服务器，使其在重启后继续运行，并在原位置更新，无需一直打开终端。它使用 [Tauri v2](https://v2.tauri.app/) 构建，附带经过签名的 Node 24 运行时和由应用管理的 OmniRoute 安装，并共享您现有的 `~/.omniroute/` 配置和数据库。

<table>
  <tr><th align="left">功能</th><th align="left">作用</th></tr>
  <tr><td align="left" nowrap><b>服务器监控</b></td><td align="left">启动 <code>omniroute serve</code>，或接管已经运行的实例；支持一键重启</td></tr>
  <tr><td align="left" nowrap><b>网关健康状况</b></td><td align="left">在一行状态信息中显示活跃的提供程序、p95 延迟、提示缓存命中率和已打开的熔断器</td></tr>
  <tr><td align="left" nowrap><b>配额</b></td><td align="left">显示提供程序配额条，以及 Claude 会话/每周限额和重置倒计时，可显示剩余百分比或已使用百分比；可隐藏不需要的账户</td></tr>
  <tr><td align="left" nowrap><b>成本和趋势</b></td><td align="left">显示今天、昨天、1D、7D 或 30D 的支出，单位可选美元或令牌，并提供 30 天使用情况迷你折线图</td></tr>
  <tr><td align="left" nowrap><b>自动更新</b></td><td align="left">在原位置安装新的 OmniRoute 版本：分阶段安装、原子交换，失败时回滚。也会提示有更新版本的托盘应用</td></tr>
  <tr><td align="left" nowrap><b>诊断、日志、仪表板</b></td><td align="left">通过端口链接提供一键诊断、服务器日志和仪表板</td></tr>
  <tr><td align="left" nowrap><b>仅托盘运行，登录时启动</b></td><td align="left">不显示 Dock 图标；跟随当前桌面空间，包括全屏应用；可选择登录时启动</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon，macOS 13 Ventura 或更高版本。截至 2026 年 11 月 16 日，最新版本为 <b>v0.1.22</b>；各版本的 <b>DMG 下载量超过 1,600 次</b>。更喜欢直接下载？请从 <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> 获取 <code>.dmg</code>；该构建使用临时签名，因此请运行一次 <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code>（Homebrew 会自动执行此操作）。<br/>这是由 <a href="https://github.com/zoispag">@zoispag</a> 发起的社区项目（MIT），并非 OmniRoute 的官方版本。</sub>

<br/>

<a id="private--local-first"></a>

## 隐私与本地优先

<img src="../../diagrams/privacy-local.svg" width="100%" alt="私密且本地优先——OmniRoute 的网关和控制平面运行在你的计算机上。提示会发送到为每个请求选择的上游提供者；OmniRoute 不会增加托管式提示处理环节，遥测默认处于禁用状态；默认的更新和目录检查为只读操作。当设置了 STORAGE_ENCRYPTION_KEY 时，凭据会使用 AES-256-GCM 进行静态加密（CLI、启动脚本、Docker 镜像和桌面应用会在首次运行时生成该密钥）；未设置该密钥时，凭据会以明文存储；可用控制措施包括 API 密钥范围限定、IP 过滤、速率限制、提示注入防护、上游请求头清理、选择加入式个人身份信息（PII）脱敏、经过清理的错误信息以及本地 SQLite 审计跟踪。OmniRoute 采用 MIT 许可证，并支持自行托管。"/>

<sub>📖 [授权](docs/architecture/AUTHZ_GUIDE.md) · [防护措施](docs/security/GUARDRAILS.md) · [合规性](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## 完整 CLI、MCP 和 A2A

> OmniRoute 提供一个命令行客户端，其中包含 **91 个顶级命令和命令组**（计算子命令后共 754 个命令）、一个包含 **129 个工具和 34 个范围**的 **MCP 服务器**，以及一个拥有 **6 项技能**的 **A2A 代理**。脚本、终端和 AI 代理都可以操作同一个网关。

<a id="a-real-cli-not-just-start"></a>

### 真正的 CLI，而不只是 `start`

```bash
omniroute                 # 启动网关和仪表板（端口 20128）
omniroute setup           # 引导式首次运行向导
omniroute repl            # 在终端中进行交互式聊天（/model /combo /skill /memory）
omniroute chat "hello"    # 单次提示；也会读取 --file 或 --stdin
omniroute doctor          # 检查配置、数据库、端口、Node 运行时和原生依赖
```

全局 `--output table|json|jsonl|csv` 标志使相同的命令可用于脚本和 CI。

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### 远程模式：笔记本电脑上的 CLI，服务器上的 OmniRoute

登录远程服务器一次。CLI 会将其保存为一个**上下文**，之后的命令都会针对该服务器运行，直到您切换回来。

```bash
omniroute connect omniroute.example.com          # 请求密码，并将范围受限的令牌保存为上下文
omniroute models                                 # 针对远程服务器运行
omniroute configure codex                        # 选择远程模型，并写入本地 Codex 配置文件
omniroute tokens create --name ci --scope read   # 为另一台机器创建范围更窄的令牌
omniroute contexts use default                   # 切换回本地服务器
```

| 令牌范围 | <img width="2000" height="0" alt=""> 允许的操作          |
| -------- | -------------------------------------------------------- |
| `read`   | 列出并检查：模型、状态、日志、使用情况                   |
| `write`  | 在 `read` 的基础上进行配置和应用：客户端设置、密钥、配置 |
| `admin`  | 在 `write` 的基础上进行管理：令牌、提供者、服务、策略    |

裸主机会获得 `http://` 和端口 20128；当服务器位于 TLS 后方时，请传入完整的 `https://` URL。无论使用何种令牌，可创建进程的路由都仅限环回地址。
<sub>[远程模式指南](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI 运行 omniroute providers list、omniroute combo list 和 omniroute health 的动画终端演示，包含示例数据；背景滚动显示 91 个顶级命令和命令组：providers、oauth、keys、combo、nodes、models、cache、compression、cost、usage、quota、health、resilience、telemetry、logs、audit、mcp、a2a、cloud、memory、skills、eval、doctor、repl、tunnel、backup、sync、webhooks、policy、pricing、translator、simulate 等。"/>

</div>

<a id="connect-an-agent"></a>

### 连接代理

代理或您自己的代码可以通过以下任一接口驱动路由、提供者、组合、缓存、压缩和记忆功能。HTTP 路径由网关提供，默认地址为 `http://localhost:20128`。

| 接口                     | 端点或命令                 | 用途                                                             |
| ------------------------ | -------------------------- | ---------------------------------------------------------------- |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop、Cursor 和其他本地 MCP 客户端                     |
| MCP over Streamable HTTP | `/api/mcp/stream`          | 远程 MCP 客户端：129 个工具、34 个范围，每次调用都会写入审计日志 |
| MCP over SSE             | `/api/mcp/sse`             | 仍使用 SSE 传输的客户端                                          |
| A2A discovery            | `/.well-known/agent.json`  | 代理卡片：告知其他代理 OmniRoute 能做什么                        |
| A2A execution            | `POST /a2a`                | JSON-RPC 2.0 任务，可通过 SSE 同步执行或流式传输，支持 6 项技能  |
| REST API                 | `/v1/*`                    | 兼容 OpenAI 的聊天、Responses、嵌入、图像、音频和 OCR            |
| Webhooks                 | `/api/webhooks`            | 向 Slack、Discord、Telegram 或任意 URL 发送带 HMAC 签名的事件    |
| Remote CLI               | `omniroute connect <host>` | 使用范围受限的访问令牌操作远程实例                               |

六项 A2A 技能分别为 `smart-routing`、`quota-management`、`provider-discovery`、`cost-analysis`、`health-report` 和 `list-capabilities`。

**连接前须知：**

- **默认禁用 HTTP 上的 MCP。** 使用 `omniroute mcp enable --transport streamable-http` 启用，或从仪表板的 Endpoints 页面启用。一次只能启用一种 HTTP 传输：`streamable-http` 提供 `/api/mcp/stream`，`sse` 提供 `/api/mcp/sse`。
- **默认禁用 A2A。** 请在仪表板的 Endpoints 页面启用。之后，`POST /a2a` 会遵循与 `/v1` 相同的 API 密钥规则。
- **远程 MCP 需要合适的密钥。** 默认情况下，`/api/mcp/*` 仅响应环回请求。从其他主机访问时，请发送具有 `manage` 或 `admin` 权限的密钥（可使用所有工具），或者发送具有 `mcp:connect` 权限以及所需工具范围的密钥。对于不具备 `manage`/`admin` 权限的密钥，工具范围始终会被强制执行。

```bash
# 通过 MCP 为 Claude Code 提供 OmniRoute 工具集：
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP 服务器](docs/frameworks/MCP-SERVER.md) · [A2A 服务器](docs/frameworks/A2A-SERVER.md) · [智能体协议](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [路由防护层级](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## 节省 15–95% Token — 自动完成

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### 工作原理 — 流水线、架构与节省计算

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute 压缩流水线：一个包含 10,000 个 token 的客户端请求依次通过 13 个可组合引擎 — Session-Dedup、CCR、Lite、RTK、Responses Tool Output、Headroom、Relevance、Caveman、Aggressive、LLMLingua-2、Ultra 和 OmniGlyph — 在文档所述的堆叠示例中，最终可仅以约 1,080 个 token 到达提供者。结构化内容受保留保护机制和逐步保真度门控保护；明确指定的有损或实验模式可能会转换符合条件的内容。"/>

默认的堆叠组合运行 `RTK → Caveman`。当两者作用于同一个工具/上下文负载时，节省效果会叠加：

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

代码块、URL、JSON 和结构化数据始终受到保留引擎的保护。

> **能用少量 token 完成，为什么要用那么多？** 每个请求都会**透明地**通过 OmniRoute 的压缩流水线 — 无需修改客户端。现在，它已经是一个按顺序运行的**由 13 个可组合引擎组成的堆栈**，可根据路由组合灵活混搭 — 其理念源自 [RTK](https://github.com/rtk-ai/rtk)、[Caveman](https://github.com/JuliusBrussee/caveman)（⭐ 90K+）、[LLMLingua-2](https://github.com/microsoft/LLMLingua) 和 [Troglodita](https://github.com/leninejunior/troglodita)（PT-BR）。

<a id="engine-stack"></a>

### 13 个引擎堆栈

引擎按流水线顺序运行；每个引擎都可以独立切换，并可针对每个组合进行配置：

<table>
  <tr><th align="center">#</th><th align="left">引擎</th><th align="left">功能</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">丢弃跨轮次重复的内容（基于内容寻址，跨轮次）</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">将大型代码块存档在检索标记后方，并按需获取</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">空白字符 + 图片 URL 裁剪（低延迟基线）</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">智能工具结果过滤、去重和截断（感知命令）</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">针对 shell/补丁/搜索/构建输出的优先无损 JSON + 有界诊断压缩（Responses API）</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">通过内置的 <b>GCF</b> 编解码器对 JSON 数组进行无损表格压缩（约 30%）</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">根据上一条用户查询进行抽取式句子评分</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">基于规则的散文压缩（输出约 65–75%）</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">对旧轮次进行摘要和渐进式老化</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">通过 MobileBERT ONNX 进行机器学习语义裁剪 — 安全处理代码，异步运行</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">基于启发式的 token 裁剪，可选用小模型（SLM）层</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">实验性的上下文转图像编码，用于直连 Anthropic 线路上经过测量的 Claude Fable 5；GPT 5.6 transformers 在获得提供者回执前仍保持故障关闭。提供四种压缩配置文件（默认激进、平衡、编码安全、直通）（最激进；选择启用）</td></tr>
</table>

代码块、URL 和结构化数据始终以字节级精确方式保留。**一键预设**可组合这些引擎：

<table>
  <tr><th align="left">模式</th><th align="left">节省</th><th align="left"><img width="2000" height="0" alt=""> 最适合</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">始终启用的安全默认模式</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">日常编码</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">工具调用密集的长会话</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">最大限度节省</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell/测试/构建/git 输出</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">混合提示词 + 工具日志</td></tr>
</table>

**真实示例 — Standard 模式：**

> **之前（69 个 token）：** _"你的 React 组件之所以重新渲染，很可能是因为你在每个渲染周期中都创建了一个新的对象引用。当你将内联对象作为 prop 传递时，React 的浅比较会将其视为每次都不同的对象，从而触发重新渲染。我建议使用 useMemo 将该对象记忆化。"_
>
> **之后（19 个 token）：** _"每次渲染都会产生新的对象引用。内联对象 prop = 新引用 = 重新渲染。用 useMemo 包装。"_
>
> **答案相同。Token 减少 72%。准确性零损失。** ✅

**PT-BR 示例 — [Troglodita](https://github.com/leninejunior/troglodita) 模式：**

> **之前（42 个 token）：** _"问题在于，该组件在每个渲染周期都会重新渲染，因为每次都会创建一个新的对象引用。我建议使用 useMemo。"_
>
> **之后（12 个 token）：** _"重新渲染：每个周期都有新引用（内联对象被重新创建）。使用 `useMemo`。"_
>
> **相同的回答。节省约 70% 的 token。技术准确性不变。** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### 超越引擎 — 输出样式、自适应调节与按请求控制

调整回复形式、针对模型的上下文窗口，或按请求选择压缩方案。

#### 输出样式

| 样式                       | <img width="2000" height="0" alt=""> 功能说明      |
| -------------------------- | -------------------------------------------------- |
| 简洁 prose                 | 在保留技术细节的同时，删减填充语和模棱两可的措辞。 |
| 更少代码                   | 要求进行最小可行更改，并复用现有代码。             |
| 马尾辫（懒惰的资深开发者） | 检查哪些内容可以复用或删除，并要求修复根本原因。   |
| 我有 ADHD（行动优先）      | 先给出行动，按步骤编号，并以一个明确的下一步结束。 |
| 简洁 CJK（文言）           | 使用简洁的文言文。可用于 `zh`。                    |

每种样式都有 `lite`、`full` 和 `ultra` 三种强度。通过在输出样式注册表中添加条目来新增样式。

#### 自适应上下文预算

| 设置 | 选项                                                                                                                          |
| ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| 策略 | `reserve-output`（默认）为回复和安全余量预留空间。`percentage` 使用上下文窗口的一定比例。`absolute` 设置固定的 token 目标。   |
| 模式 | `floor` 可以提升所选方案以适应上下文窗口。`replace-autotrigger` 使用该预算进行自动提升。`off` 保留基于 token 阈值的自动触发。 |

#### 压缩决策的位置

| 顺序 | <img width="2000" height="0" alt=""> 来源   |
| ---- | ------------------------------------------- |
| 1    | 已识别的 `x-omniroute-compression` 请求标头 |
| 2    | 路由组合覆盖                                |
| 3    | 当前启用的命名配置                          |
| 4    | 自适应上下文预算或基于 token 阈值的自动触发 |
| 5    | 压缩面板默认设置                            |
| 6    | 没有适用方案时关闭                          |

全局压缩开关的优先级高于此表。`X-OmniRoute-Compression` 响应标头会报告 `<mode>; source=<source>`。

[压缩指南](docs/compression/COMPRESSION_GUIDE.md) · [RTK 压缩](docs/compression/RTK_COMPRESSION.md) · [压缩引擎](docs/compression/COMPRESSION_ENGINES.md)

可选启用的评估工具（`npm run eval:compression`）会在固定语料库上比较响应保真度和 token 节省量。

<br/>

<a id="quick-start"></a>

# 快速开始

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute 六步快速开始。使用 node --version 检查 Node.js 版本是否为 22.22.2 或更高的 22.x，或 24.x、25.x 或 26.x。运行 npm install -g omniroute，然后运行 omniroute。在 http://localhost:20128 打开仪表板，设置密码并连接提供者。在 API Keys 中创建 OmniRoute 密钥，并在显示时保存。向 /v1/chat/completions 发送 POST 请求，使用模型 auto。GET /v1/models 会列出你的密钥可以访问的内容。运行 omniroute configure codex 或 omniroute run claude --model auto 来连接你的编码工具。">

<sub>Node.js 版本范围来自 <code>engines.node</code>（位于 <a href="../../../package.json">package.json</a>）。如果没有设置仪表板密码，就无法在设置过程中添加提供者。手动设置工具：<a href="docs/guides/CLI-INTEGRATIONS.md">CLI 集成</a>。</sub>

**第一个请求**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**检查你的密钥可以访问哪些模型**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**手动设置工具**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **选择提供者。** 选择当前条款和配额符合你使用场景的提供者。免费层级可能需要注册、审批或支付方式。请查看[免费层级指南](docs/getting-started/FREE-TIERS-GUIDE.md)；无法保证无需密钥即可使用，并且标记为 `tos: avoid` 的提供者默认会从 `auto` 中排除。

> [!TIP]
> **安装警告。** `npm warn ERESOLVE` 和对等依赖警告[可以忽略](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)。
>
> **阻止生命周期钩子运行的安装方式。**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm 消费者依赖树会提供 SQLite 预构建包、平台特定的 wreq 绑定以及可选的 ONNX CPU 运行时。如果你已经将 CLI 凭据存储在系统密钥链中，请运行 `omniroute runtime repair --keytar` 以显式准备该绑定。请参阅 [npm 安装故障排除](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)。
>
> **Gemini Web 和其他 Web Cookie 提供者。** npm 软件包包含 Playwright，但不包含其 Chromium 二进制文件。在首次请求 Web 提供者之前，请参阅 [Playwright Chromium 设置](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium)说明。

<table>
  <tr>
    <td valign="top" width="50%">
      <b>其他安装方式</b><br/>
      Docker、源代码、pnpm、Arch Linux 和桌面应用。<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">设置指南 → 安装方式</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker 指南</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>遇到问题？</b><br/>
      <code>omniroute doctor</code> 会检查数据库和服务器健康端点。<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">故障排除</a></sub>
    </td>
  </tr>
</table>

**无法发送自定义标头的客户端**

OmniRoute 还提供了带令牌的兼容别名：

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

仅对无法附加 `Authorization: Bearer ...` 的客户端使用这些别名。标头身份验证仍是首选方式。

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## 更多安装方式 — Docker、源码、pnpm、Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` 跟随最高的**已发布**稳定 SemVer 版本，不跟踪 git `main`。对于 GitOps，请固定使用 `:X.Y.Z`。请参阅 [Docker 发布渠道](docs/guides/DOCKER_GUIDE.md#release-channels)。该镜像固定使用 **`OMNIROUTE_MEMORY_MB=1024`**。这足以支持仪表板和轻量级聊天。**编码代理**（来自 Claude Code、Codex、Grok 等的 `POST /v1/responses`）需要大得多的 V8 堆，否则在两个相互重叠的长上下文下，进程会在约 12 GiB 处出现 `FATAL ERROR`。容器内存应大于堆内存（原生缓冲区位于 V8 之外）：

| <img width="2000" height="0" alt=""> 工作负载 | 堆（`-e OMNIROUTE_MEMORY_MB`） | 容器（`--memory`） |
| --------------------------------------------- | ------------------------------ | ------------------ |
| 仪表板 / 轻量级聊天                           | `1024`（镜像默认值）           | ≥2 g               |
| 一个编码代理                                  | `8192`                         | ≥10 g              |
| 两个并发的长 `/v1/responses`                  | `10240`–`12288`                | ≥12–16 g           |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

完整表格：[Docker 指南 — 运行时 RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)。

> **预发布 Docker 渠道：**`diegosouzapw/omniroute:next` 和
> `diegosouzapw/omniroute:next-web` 跟随当前默认的 `release/v*`
> 分支。这些可变标签仅用于测试尚未发布的修复，**不支持用于生产环境**。请参阅
> [Docker 发布渠道](docs/guides/DOCKER_GUIDE.md#release-channels)。

**🥟 Bun**

通过 Bun 运行时检测支持标准的 `bun install` 和全局安装（`bun install -g omniroute`）：

- **内置 `bun:sqlite`**：在 Bun 下运行时，OmniRoute 使用 Bun 内置的 `bun:sqlite` 驱动；在 Node.js 下则回退到 `better-sqlite3` 或 `sql.js`。
- **开发环境中自动选择 Webpack 打包器**：开发模式（`bun run dev`）会自动检测 Bun，并停用 Turbopack、改用 Webpack，以避免原生 V8 绑定不兼容。生产构建（`bun run build`）会严格遵循 Node 下的 `OMNIROUTE_USE_TURBOPACK`：默认使用 Turbopack，使用 `OMNIROUTE_USE_TURBOPACK=0` 则使用 Webpack 构建（`Dockerfile.bun` 将其作为 `--build-arg` 暴露）。
- **专用 Bun Dockerfile**：用于原生 Bun 生产部署的多阶段 `Dockerfile.bun`（`docker build -f Dockerfile.bun -t omniroute:bun .`）。

```bash
# 使用 Bun 安装并运行
bun install
bun run dev
```

**🛠️ 从源码安装**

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

📖 [Docker 指南](docs/guides/DOCKER_GUIDE.md) — Compose 配置文件、Caddy HTTPS、Cloudflare 隧道。

**🦭 Podman**

```bash
# 1. 准备绑定挂载的数据目录
mkdir -p data

# 2. 仅限 Linux + 本地无根 Podman（切勿使用远程 Podman Machine 客户端）：
podman unshare chown 1000:1000 ./data

# 3. 设置运行时提示，构建本地 Compose 镜像并启动
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

在 macOS 或 Windows 上，Podman 使用远程 Podman Machine：跳过 `podman unshare`，并遵循
[针对拓扑的数据目录指南](../../../contrib/podman/README.md#data-directory-permissions-by-topology)。

📖 [Podman 指南](../../../contrib/podman/README.md) — Compose 构建、Podman Machine 以及
Linux/systemd Quadlet 设置。

**本地开发**

在源码检出目录中运行 `npm ci`，然后运行 `npm run setup:dev`。设置命令会准备经过审核的开发工具，检查原生依赖，创建或更新
`.env`，并安装 Husky 钩子。使用 `npm run dev` 启动应用。

如需不带仪表板的无头运行时，请使用上面的 Docker `base` 配置文件或
[Termux 指南](docs/guides/TERMUX_GUIDE.md)。CLI 和 Web 仪表板由同一进程在同一端口上提供服务，因此目前没有单独的仅 CLI 软件包。

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute 实战示例

<a id="video-guides"></a>

## 视频指南

社区创作者已经发布了数千个关于 OmniRoute 的视频。请使用与您的需求匹配的列表。

### 如果您想观看他人进行设置

近期演示。每个链接均已于 2026-11-16 通过 YouTube 的 oEmbed 端点检查。

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| 创作者                                                            | 内容                                                   | 发布日期   | 快照时观看次数 |
| ----------------------------------------------------------------- | ------------------------------------------------------ | ---------- | -------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | 使用免费的 LLM API 为 Claude Code 安装和配置 OmniRoute | 2026-11-04 |         55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | 将 Claude、GPT 和 Gemini 连接到 OmniRoute              | 2026-10-23 |          1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | 通过 OmniRoute 运行 Hermes Agent（阿拉伯语）           | 2026-11-05 |         12,711 |

### 如果您想观看观看次数最多的视频

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="Instagram — nick_saraev" width="160"/></a><br/><sub>#1 · nick_saraev</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="Instagram — nnapier7" width="160"/></a><br/><sub>#2 · nnapier7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="YouTube — Amidia AI & Tech" width="160"/></a><br/><sub>#3 · Amidia AI & Tech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="YouTube — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · Umair Alam Chaudhry</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="Instagram — theopenstack" width="160"/></a><br/><sub>#5 · theopenstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="TikTok — migue.baena" width="160"/></a><br/><sub>#6 · migue.baena</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · milesreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automates</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> 创作者                                      | 平台           | 发布日期   | 已知观看次数 |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | -----------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |    3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |    1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |    1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |      785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |      692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |      685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |      620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |      610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |      547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |      426,596 |

创作者标题和说明文字由其自行撰写。其中一些内容承诺的功能超出 OmniRoute 的保证范围；实际可用内容取决于提供者的配额和条款。

### 如果你想了解具体数字

| <img width="2000" height="0" alt=""> 平台 |    视频数 |   已知观看次数 |
| ----------------------------------------- | --------: | -------------: |
| YouTube                                   |     2,547 |     17,527,377 |
| Instagram                                 |       680 |     18,210,203 |
| TikTok                                    |       838 |     13,668,846 |
| **总计**                                  | **4,065** | **49,406,426** |

截至 2026-12-23 的快照：**4,065 个唯一视频**（YouTube 2,547 · TikTok 838 · Instagram 680）、**49,406,426 次已知观看**、**2,505 个频道和个人资料**。重复项按规范 URL 合并，并保留最高观看次数；尚无观看次数的视频不计入统计。各平台的收集时间有所不同。

### 如果你制作了视频

**制作了关于 OmniRoute 的视频？** 请通过带有链接的 [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) 或 [讨论](https://github.com/cheaper-inference/OmniRoute/discussions) 联系我们，我们会将其添加到这里。

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# 社区与帮助

> 一站式获取所有信息——关注维护者、与社区交流或提交 issue。

| 渠道                                  | 位置 / 方式                                                                                                      |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn — 关注维护者**          | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                        |
| 🐙 **GitHub — 获取发布信息和技巧**    | [@diegosouzapw](https://github.com/diegosouzapw)                                                                 |
| 💬 **Discord**                        | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                           |
| ✈️ **Telegram**                       | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                           |
| 🟢 **WhatsApp — 🌍 全球**             | [加入群组](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                      |
| 🟢 **WhatsApp — 🇧🇷 巴西**             | [加入群组](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                      |
| 🌍 **网站**                           | [omniroute.online](https://omniroute.online)                                                                     |
| 🌍 **🌍StHub OmniRoute 社区（免费）** | [StHub 门户](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)              |
| 📦 **源代码**                         | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                         |
| 🐛 **报告错误**                       | [提交 issue](https://github.com/cheaper-inference/OmniRoute/issues) — 附上 `npm run system-info` 的输出          |
| 🤝 **参与贡献**                       | [CONTRIBUTING.md](CONTRIBUTING.md) · [分支与发布模型](docs/ops/BRANCHING_MODEL.md) · 选择一个 `good first issue` |
| 💚 **支持项目**                       | [支持方式 ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                  |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## 技术栈

根据 `release/v3.8.56` 分支中 [`package.json`](../../../package.json) 的声明，OmniRoute 构建所使用的技术。

<table>
  <tr><th align="left">层</th><th align="left">技术</th></tr>
  <tr><td nowrap><b>运行时</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code>（22.x 从 22.22.2 开始，24.x 至 26.x）。Bun 1.4.5 仅固定用于运行少量构建脚本和尽力而为的兼容路径；它不是受支持的运行时</td></tr>
  <tr><td nowrap><b>语言</b></td><td>用于应用和流式引擎的 TypeScript 6（<code>src/</code> 和 <code>open-sse/</code>）；<code>omniroute</code> CLI 位于 <code>bin/</code> 中，使用 ES 模块 JavaScript</td></tr>
  <tr><td nowrap><b>框架</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4，以及随附的 Keak CI UI Kit（<code>packages/ui-kit</code>）</td></tr>
  <tr><td nowrap><b>数据库</b></td><td>通过 better-sqlite3 使用 WAL 日志记录的 SQLite，并采用驱动回退链 — <code>src/lib/db/</code> 中有 213 个模块，281 个迁移</td></tr>
  <tr><td nowrap><b>内存</b></td><td>SQLite FTS5 全文搜索 + 带类型衰减的 int8 量化向量嵌入；可选 Qdrant</td></tr>
  <tr><td nowrap><b>模式</b></td><td>Zod 4——用于 API 契约以及 MCP 工具输入/输出验证</td></tr>
  <tr><td nowrap><b>协议</b></td><td>MCP（stdio / SSE / Streamable HTTP，129 个工具）+ A2A v0.3（JSON-RPC 2.0 + SSE），并兼容 A2A v1.0 客户端</td></tr>
  <tr><td nowrap><b>流式传输</b></td><td>服务器发送事件（SSE）+ WebSocket 桥接（<code>/v1/ws</code>）</td></tr>
  <tr><td nowrap><b>压缩</b></td><td>15 个内置引擎，包括 RTK、Caveman、LLMLingua-2（ONNX，默认使用 TinyBERT）、headroom 和 OmniGlyph</td></tr>
  <tr><td nowrap><b>身份验证与安全</b></td><td>OAuth 2.0（PKCE）+ JWT + API 密钥 + MCP 作用域身份验证 · 可选 Entra ID、OIDC 和 TOTP 登录 · 静态数据使用 AES-256-GCM 加密 · DOMPurify</td></tr>
  <tr><td nowrap><b>隐身</b></td><td>wreq-js——JA3 / JA4 TLS 指纹模拟，三级代理</td></tr>
  <tr><td nowrap><b>弹性</b></td><td>提供者熔断器、连接冷却、模型锁定、指数退避、自适应准入</td></tr>
  <tr><td nowrap><b>日志记录</b></td><td>pino——带请求上下文的结构化 JSON 日志</td></tr>
  <tr><td nowrap><b>测试</b></td><td>Node.js 测试运行器 + Vitest + Playwright——<code>tests/</code> 下有 9,500+ 个测试文件（单元、集成、E2E、安全、生态系统）</td></tr>
  <tr><td nowrap><b>平台</b></td><td>npm（Windows / macOS / Linux） · Docker（linux/amd64、linux/arm64） · Kubernetes（Kustomize + Helm） · 桌面端（Electron） · Android（Termux） · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions——通过 Trusted Publishing（OIDC）发布 npm，并在发布时推送 Docker Hub 镜像</td></tr>
  <tr><td nowrap><b>链接</b></td><td><a href="https://omniroute.online">网站</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## 文档

下面列出了 [`docs/`](docs/) 中除翻译文件之外的每个 Markdown 文件，以及仓库中其他位置的文档（贡献指南、变更日志、各软件包的 README 和 OpenAPI 文件）。可搜索的索引位于 [`docs/README.md`](../../README.md)。66 种语言的翻译位于 [`docs/i18n/`](../README.md)。

| 如果你……                        | <img width="2000" height="0" alt=""> 首先阅读      | 然后浏览                       |
| ------------------------------- | -------------------------------------------------- | ------------------------------ |
| 刚开始使用 OmniRoute            | [文档索引](../../README.md)                        | [13 个文档](#docs-start)       |
| 正在部署或运行服务器            | [Docker 指南](docs/guides/DOCKER_GUIDE.md)         | [24 个文档](#docs-deploy)      |
| 想要控制请求的路由方式          | [Auto-Combo 引擎](docs/routing/AUTO-COMBO.md)      | [20 个文档](#docs-routing)     |
| 想要跟踪支出和配额              | [成本与支出跟踪](docs/guides/COST_TRACKING.md)     | [10 个文档](#docs-usage)       |
| 正在连接特定的提供者            | [提供者参考](docs/reference/PROVIDER_REFERENCE.md) | [33 个文档](#docs-providers)   |
| 想要节省令牌或添加上下文        | [压缩指南](docs/compression/COMPRESSION_GUIDE.md)  | [11 个文档](#docs-compression) |
| 使用编码工具或 omniroute CLI    | [CLI 集成](docs/guides/CLI-INTEGRATIONS.md)        | [17 个文档](#docs-cli)         |
| 正在基于 API 构建应用           | [API 参考](docs/reference/API_REFERENCE.md)        | [17 个文档](#docs-api)         |
| 想要扩展 OmniRoute 或监控其流量 | [插件市场](docs/frameworks/PLUGIN_MARKETPLACE.md)  | [16 个文档](#docs-extend)      |
| 通过代理路由上游流量            | [代理指南](docs/ops/PROXY_GUIDE.md)                | [6 个文档](#docs-network)      |
| 正在审查安全性                  | [安全策略](SECURITY.md)                            | [17 个文档](#docs-security)    |
| 想要了解代码                    | [架构](docs/architecture/ARCHITECTURE.md)          | [10 个文档](#docs-internals)   |
| 想要贡献代码                    | [贡献指南](CONTRIBUTING.md)                        | [25 个文档](#docs-project)     |
| 正在查找资源说明                | [标志图标](../../assets/flags/README.md)           | [1 个文档](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### 如果你刚开始使用 OmniRoute

安装并连接第一个提供者，然后了解仪表板。主题：**入门**。

| 文档                                                          | <img width="2000" height="0" alt=""> 解答的问题     | 文件                                       |
| ------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------ |
| [文档索引](../../README.md)                                   | 按使用意图分组的整套文档可导航索引                  | `docs/README.md`                           |
| [快速入门指南](docs/getting-started/QUICK-START.md)           | 安装、连接符合条件的提供者，并将 IDE 指向 OmniRoute | `docs/getting-started/QUICK-START.md`      |
| [提供者指南](docs/getting-started/PROVIDERS-GUIDE.md)         | 什么是提供者，以及如何将 AI 模型连接到 OmniRoute    | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [免费层级指南](docs/getting-started/FREE-TIERS-GUIDE.md)      | 提供者的免费访问如何运作，以及如何负责任地组合使用  | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo 指南](docs/getting-started/AUTO-COMBO-GUIDE.md)   | 让 OmniRoute 为每个请求选择模型的入门介绍           | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie 提供者](docs/getting-started/WEB-COOKIE-GUIDE.md) | 使用现有浏览器会话访问 AI 服务，而不是使用 API 密钥 | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [自行托管指南](../../getting-started/SELF_HOST_GUIDE.md)      | 使用 Docker Compose 在五分钟内完成自行托管部署      | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [用户指南](docs/guides/USER_GUIDE.md)                         | 提供者、组合、CLI 集成和部署                        | `docs/guides/USER_GUIDE.md`                |
| [设置指南](docs/guides/SETUP_GUIDE.md)                        | 所有安装方式、CLI 工具配置、MCP/A2A 设置和超时调整  | `docs/guides/SETUP_GUIDE.md`               |
| [功能展示](docs/guides/FEATURES.md)                           | 仪表板每个部分的可视化介绍                          | `docs/guides/FEATURES.md`                  |
| [层级](docs/guides/TIERS.md)                                  | 提供者如何被分为三个经济层级以进行路由              | `docs/guides/TIERS.md`                     |
| [故障排除](docs/guides/TROUBLESHOOTING.md)                    | 常见问题及其解决方法，包括安装警告                  | `docs/guides/TROUBLESHOOTING.md`           |
| [卸载指南](docs/guides/UNINSTALL.md)                          | 针对每种安装方式的彻底移除                          | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### 如果你正在部署或运行服务器

在笔记本电脑、VPS、容器平台或手机上运行 OmniRoute，并进行配置。主题：**安装、部署和配置**。

| <img width="2000" height="0" alt=""> 文档                   | 说明                                                          | 文件                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------- |
| [Docker 指南](docs/guides/DOCKER_GUIDE.md)                  | Docker 运行、Compose 配置文件、Caddy HTTPS、隧道和镜像标签    | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman 指南](../../../contrib/podman/README.md)            | Podman compose 和 Quadlet systemd 集成，以及 SELinux 注意事项 | `contrib/podman/README.md`                |
| [无头 Linux VPS 捆绑包](../../../contrib/vps/README.md)     | 在 Linux VPS 上运行已发布的服务器镜像，无需桌面环境           | `contrib/vps/README.md`                   |
| [Windows 辅助工具](../../../contrib/windows/README.md)      | 通过双击脚本从 Windows 源代码检出目录运行 OmniRoute           | `contrib/windows/README.md`               |
| [VM 部署](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare 端到端部署                            | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io 部署](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | 使用持久化存储部署到 Fly.io                                   | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes 部署](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | 适用于 k3s 和 k8s 的 Kustomize overlay，以及 Helm chart       | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [无头模式](../../guides/HEADLESS.md)                        | 仅运行 `/v1/*` 代理，不运行控制面板                           | `docs/guides/HEADLESS.md`                 |
| [Electron 桌面指南](docs/guides/ELECTRON_GUIDE.md)          | 适用于 Windows、macOS 和 Linux 的桌面应用                     | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron 应用源代码](../../../electron/README.md)          | 桌面封装器的构建和打包方式                                    | `electron/README.md`                      |
| [Termux 指南](docs/guides/TERMUX_GUIDE.md)                  | 在 Android 上将 OmniRoute 作为无头服务器运行                  | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA 指南](docs/guides/PWA_GUIDE.md)                        | 将控制面板安装为渐进式 Web 应用                               | `docs/guides/PWA_GUIDE.md`                |
| [本地 Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md) | 在 Docker 中运行 OmniRoute，同时让 Ollama 在主机上运行        | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)  | 使用 Docker Model Runner 作为本地提供者                       | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [浏览器登录容器](../../../docker/vnc-browser/README.md)     | 为需要交互式 Web 登录的提供者提供隔离浏览器                   | `docker/vnc-browser/README.md`            |
| [远程模式](docs/guides/REMOTE-MODE.md)                      | 通过带有作用域限制令牌的本地 CLI 驱动远程 OmniRoute           | `docs/guides/REMOTE-MODE.md`              |
| [隧道指南](docs/ops/TUNNELS_GUIDE.md)                       | 通过隧道将本地服务器公开到公网                                | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis 生产配置](docs/ops/REDIS_PRODUCTION_CONFIG.md)       | 用于缓存、亲和性和多实例设置的可选 Redis                      | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [数据库指南](docs/ops/DATABASE_GUIDE.md)                    | 架构、迁移和数据库操作                                        | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite 运行时](docs/ops/SQLITE_RUNTIME.md)                 | 启动时如何解析 SQLite 驱动                                    | `docs/ops/SQLITE_RUNTIME.md`              |
| [环境变量](docs/reference/ENVIRONMENT.md)                   | 每个 `.env` 变量及其默认值                                    | `docs/reference/ENVIRONMENT.md`           |
| [功能标志](docs/reference/FEATURE_FLAGS.md)                 | 运行时开关及其修改方式                                        | `docs/reference/FEATURE_FLAGS.md`         |
| [管理身份验证](docs/guides/MANAGEMENT-AUTH.md)              | 可授权管理路由的四类凭据                                      | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n 指南](docs/guides/I18N.md)                            | 支持 67 种语言、翻译工作流和 RTL                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### 如果你希望控制请求的路由方式

组合、策略、回退机制和三种弹性机制。主题：**路由、组合和弹性**。

| <img width="2000" height="0" alt=""> 文档                          | 解答内容                                                   | 文件                                            |
| ------------------------------------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------- |
| [自动组合引擎](docs/routing/AUTO-COMBO.md)                         | 评分因素、策略、模式包和自我修复                           | `docs/routing/AUTO-COMBO.md`                    |
| [订阅优先路由](docs/routing/SUBSCRIPTION_LADDER.md)                | 优先使用计划包含的连接，然后才使用付费连接                 | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)               | 拒绝任何无法验证为免费的目标                               | `docs/routing/STRICT_ZERO_COST.md`              |
| [配额共享引擎](docs/routing/QUOTA_SHARE.md)                        | 将共享账户的基于时间的配额分配到多个密钥                   | `docs/routing/QUOTA_SHARE.md`                   |
| [API 密钥连接偏好](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | 将每个项目路由到其自己的主账户，并提供回退                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [模型公开允许/拒绝列表](docs/routing/MODEL_EXPOSURE_LIST.md)       | 管理 `/v1/models` 所公布的模型                             | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [模型智能](../../routing/MODEL_INTELLIGENCE.md)                    | 路由使用的众包 ELO 质量信号                                | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [推理路由](docs/routing/REASONING_ROUTING.md)                      | 根据推理需求进行路由的规则                                 | `docs/routing/REASONING_ROUTING.md`             |
| [推理重放](docs/routing/REASONING_REPLAY.md)                       | 将推理内容重放给后续轮次中要求提供该内容的提供者           | `docs/routing/REASONING_REPLAY.md`              |
| [确定性路由](../../routing/DETERMINISTIC_ROUTING.md)               | 用于自托管入口的确定性策略                                 | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [自托管 OpenAI 入口](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)    | 将 `/v1/chat/completions` 路由到你自己的 OpenAI 兼容服务器 | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [有效的空轮次](../../routing/EMPTY_TURNS.md)                       | 如何保留不含可见文本的助手轮次                             | `docs/routing/EMPTY_TURNS.md`                   |
| [混沌模式](docs/guides/CHAOS-MODE.md)                              | 同时将一个任务发送给多个提供者                             | `docs/guides/CHAOS-MODE.md`                     |
| [思考预算](docs/guides/THINKING_BUDGET.md)                         | 在发送给提供者的过程中重写客户端的思考和推理参数           | `docs/guides/THINKING_BUDGET.md`                |
| [弹性指南](docs/architecture/RESILIENCE_GUIDE.md)                  | 断路器、连接冷却和模型锁定                                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [自适应路由](docs/architecture/ADAPTIVE_ROUTING.md)                | 路由事件、质量反馈和可解释性                               | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [接入通道](docs/architecture/admission-lanes.md)                   | 两个通道系统、各自的准入条件及其报告位置                   | `docs/architecture/admission-lanes.md`          |
| [路由策略](docs/OMNIROUTE_ROUTING_POLICY.md)                       | 分配、健康状态、配额和延迟规则的应用顺序                   | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [提供者故障转移](docs/OMNIROUTE_PROVIDER_FAILOVER.md)              | 重试决策前如何对故障进行分类                               | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [分配交接](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                   | 分配与提供者配额的区别                                     | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### 如果你想跟踪支出和配额

成本估算、配额跟踪、团队预算和免费层数据。主题：**用量、配额和成本**。

| <img width="2000" height="0" alt=""> 文档                  | 解答的问题                                             | 文件                                       |
| ---------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ |
| [成本与支出跟踪](docs/guides/COST_TRACKING.md)             | 如何估算、记录和报告请求成本                           | `docs/guides/COST_TRACKING.md`             |
| [使用量、配额与支出](docs/guides/USAGE_QUOTA_GUIDE.md)     | 使用量分析、配额卡片和按密钥设置的限制                 | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [团队成本中心](../../guides/TEAM_COST_CENTERS.md)          | 将密钥归入同一计费所有者，并共享预算                   | `docs/guides/TEAM_COST_CENTERS.md`         |
| [密钥模板](../../guides/KEY-TEMPLATES.md)                  | 可重复使用且不含密钥的 API 密钥设置快照                | `docs/guides/KEY-TEMPLATES.md`             |
| [缓存输入报告](../../ops/CACHED_INPUT_REPORTING.md)        | 如何在分析中显示缓存读取令牌                           | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [配额遥测](docs/OMNIROUTE_QUOTA_TELEMETRY.md)              | 提供者配额遥测与计费之间的区别                         | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [免费层级与免费令牌预算](docs/reference/FREE_TIERS.md)     | 34 个具有公开配额的池，以及 369 个可免费访问的目录条目 | `docs/reference/FREE_TIERS.md`             |
| [免费提供者排名](docs/guides/FREE_PROVIDER_RANKINGS.md)    | 免费提供者的 Arena ELO 排名和真实流量可靠性            | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [监控与可观测性](docs/ops/MONITORING_GUIDE.md)             | 健康检查端点、指标和日志                               | `docs/ops/MONITORING_GUIDE.md`             |
| [监控与成本导航](docs/architecture/MONITORING_SECTIONS.md) | 监控和成本页面的结构                                   | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### 如果你要连接特定的提供者

提供者目录，以及针对需要特殊设置的提供者编写的指南。主题：**提供者**。

| <img width="2000" height="0" alt=""> 文档                                     | 回答的问题                                                     | 文件                                               |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                    | 每个已注册 provider 的生成目录                                 | `docs/reference/PROVIDER_REFERENCE.md`             |
| [已移除的 provider](docs/reference/REMOVED_PROVIDERS.md)                      | 应其运营方请求而移除的 provider                                | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)        | JSON 安全的 provider 能力清单                                  | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code（OAuth）](../../providers/CLAUDE_CODE.md)                        | 通过 Claude Code 账户提供 Claude 模型                          | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)         | 使用 `claude setup-token` token 进行连接                       | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                    | 通过已认证的 claude.ai 会话发送 OpenAI 格式的请求              | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web（Codex）](docs/providers/CHATGPT_WEB.md)                         | 通过 ChatGPT Web 转发 Codex Responses 交互                     | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web 持久化 CDP 配置文件](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | 重用持久化的 Chrome DevTools 配置文件                          | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)         | 通过 OmniRoute 使用 OpenAI Codex 的两种方式                    | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                           | 实验性的 Copilot provider 及其策略注意事项                     | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                       | 通过 Microsoft 365 Copilot 发送 OpenAI 格式的请求              | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key 和 CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)             | 无需 IDE 会话即可将 Cursor 接入 OmniRoute                      | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker 中的 Cursor](docs/providers/CURSOR-DOCKER.md)                         | OmniRoute 在容器中运行时的 Cursor provider 设置                | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor 图像生成](docs/providers/CURSOR_IMAGE.md)                             | 在 `/v1/images/generations` 上使用 Cursor 计划生成图像         | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker 中的 Zed](docs/providers/ZED-DOCKER.md)                               | OmniRoute 在容器中运行时导入 Zed 账户                          | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity 入门](docs/guides/ANTIGRAVITY-ONBOARDING.md)                     | 连接 Google One AI（Antigravity）账户                          | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro 设置](docs/guides/KIRO_SETUP.md)                                        | 添加 Kiro（AWS 托管的编码助手）账户                            | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                  | 设置 AgentRouter Anthropic 兼容中继                            | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba 和 Qwen 系列](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)      | Alibaba 和 Qwen provider 系列的划分方式                        | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                           | 通过 ChatPlayground 的 Azure、LMSYS 和 Perplexity 端点进行路由 | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                 | 外部托管的 OpenAI 兼容网关                                     | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                               | 通过托管的 MiniMax 订阅网关路由聊天                            | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate 和 Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)              | 从 Free-LLM 目录添加的聊天 provider                            | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth 媒体](../../providers/grok-cli-media.md)                    | 通过 Grok Build 连接处理图像、视频和语音                       | `docs/providers/grok-cli-media.md`                 |
| [Grok 图像生成](../../guides/GROK_IMAGES.md)                                  | 在 `/v1/images/generations` 上生成 Grok 图像                   | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode 图像输入](../../ops/ZCODE_IMAGES.md)                                   | 为 ZCode 执行器提供原生图像块                                  | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                            | 通过 OmniRoute 的 Anthropic 端点运行真实的 Claude Code 运行时  | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal 原生 API](../../integrations/FAL_NATIVE.md)                              | 可选启用 fal 多模态模型 API                                    | `docs/integrations/FAL_NATIVE.md`                  |
| [自定义 JSON API 节点](docs/guides/CUSTOM_JSON_API.md)                        | 连接不使用 OpenAI 格式的 JSON 端点                             | `docs/guides/CUSTOM_JSON_API.md`                   |
| [从 CSV 或 JSON 导入提供者](docs/providers/CSV-IMPORT.md)                     | 从一个文件创建多个 API 密钥连接                                | `docs/providers/CSV-IMPORT.md`                     |
| [浏览器会话同步扩展](../../guides/SESSION-SYNC-EXTENSION.md)                  | 保持 Web 提供者会话同步                                        | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [会话同步扩展源代码](../../../contrib/session-sync/README.md)                 | 可同步会话 Cookie 的 Chrome 扩展和回环桥接                     | `contrib/session-sync/README.md`                   |
| [验证自定义模型](../../guides/MODEL-VALIDATION.md)                            | 添加模型前运行 `omniroute models test-add`                     | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### 如果你想节省令牌或添加上下文

提示压缩引擎、上下文源和持久化记忆。主题：**压缩、上下文和记忆**。

| <img width="2000" height="0" alt=""> 文档                    | 解答的问题                                    | 文件                                             |
| ------------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------ |
| [压缩指南](docs/compression/COMPRESSION_GUIDE.md)            | 模式、触发器和主动压缩管道                    | `docs/compression/COMPRESSION_GUIDE.md`          |
| [压缩引擎](docs/compression/COMPRESSION_ENGINES.md)          | 引擎契约、堆叠管道以及 dashboard/API/MCP 界面 | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK 压缩](docs/compression/RTK_COMPRESSION.md)              | 命令输出压缩、过滤器和原始输出恢复            | `docs/compression/RTK_COMPRESSION.md`            |
| [压缩规则格式](docs/compression/COMPRESSION_RULES_FORMAT.md) | Caveman 和 RTK 的 JSON 规则包架构             | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [压缩语言包](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | 语言检测和 Caveman 规则包编写                 | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [扩展压缩](docs/compression/EXTENDING_COMPRESSION.md)        | 向管道添加你自己的引擎或步骤                  | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [委托上下文编辑](docs/compression/CONTEXT_EDITING.md)        | 委托给 Anthropic 的仅限 Claude 的上下文管理   | `docs/compression/CONTEXT_EDITING.md`            |
| [记忆](docs/frameworks/MEMORY.md)                            | 使用 FTS5 和向量实现持久化对话记忆            | `docs/frameworks/MEMORY.md`                      |
| [本地语料库上下文](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)  | 将一个经过批准的文本文件目录公开为上下文      | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion 上下文](docs/frameworks/NOTION_CONTEXT.md)           | 使用 Notion 工作区作为上下文源                | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian 上下文](docs/frameworks/OBSIDIAN_CONTEXT.md)       | 使用 Obsidian vault 作为上下文源              | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### 如果你使用编码工具或 omniroute CLI

配置编码 CLI 和编辑器，并使用 `omniroute` 命令。主题：**CLI 工具和编码代理**。

| <img width="2000" height="0" alt=""> 文档                                     | 用于回答的问题                                      | 文件                                          |
| ----------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------- |
| [CLI 集成](docs/guides/CLI-INTEGRATIONS.md)                                   | 每个受支持工具的 `setup-*`、`configure` 和 `run`    | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI 工具参考](docs/reference/CLI-TOOLS.md)                                   | 面向编码 CLI 和编辑器的各工具设置说明               | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code 配置](docs/guides/CLAUDE-CODE-CONFIGURATION.md)                  | 将 Claude Code 指向本地或远程 OmniRoute             | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI 配置](docs/guides/CODEX-CLI-CONFIGURATION.md)                      | 使用 Codex CLI，并将 OmniRoute 作为其后端           | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode 集成](docs/frameworks/OPENCODE.md)                                  | OpenCode 如何读取 OmniRoute 的目录                  | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 插件](docs/guides/OPENCODE-V2-PLUGIN.md)                         | 安装和配置 `@omniroute/opencode-plugin-v2`          | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 软件包](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 插件的软件包 README                     | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin 软件包](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 插件的软件包 README                     | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider 软件包](../../../@omniroute/opencode-provider/README.md)   | OpenCode 的旧版配置生成器                           | `@omniroute/opencode-provider/README.md`      |
| [OpenCode 会话身份](../../reference/OPENCODE-SESSION-IDENTITY.md)             | OpenCode 的对话 ID 如何在多轮对话中保持             | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | VS Code 原生 Copilot Chat 选择器中的 OmniRoute 模型 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                | CLI 的仅复制仪表板伴侣                              | `docs/guides/CLI-COMPANION.md`                |
| [CLI 模型目录](../../guides/CLI-MANUAL-MODELS.md)                             | 从 CLI 读取目录并管理手动模型元数据                 | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI 启动契约](docs/guides/CLI-LAUNCH-CONTRACTS.md)                           | 用于 CLI ID、启动和配置的共享清单                   | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI 冒烟测试](../../guides/CLI-SMOKE-TESTS.md)                               | 面向已安装编码 CLI 的隔离测试工具                   | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI 配置预览](../../security/CLI-CONFIGURATION.md)                           | 配置预览和写入的授权方式                            | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI 机器 ID 令牌](docs/security/CLI_TOKEN.md)                                | CLI 命令向本地管理 API 进行身份验证的方式           | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### 如果你要基于 API 构建

HTTP API、OpenAPI、MCP、A2A、ACP 和云代理。主题：**API 和代理协议**。

| <img width="2000" height="0" alt=""> 文档                   | 解答的问题                                      | 文件                                       |
| ----------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------ |
| [API 参考](docs/reference/API_REFERENCE.md)                 | 公共 `/v1` 接口和最常用的管理端点               | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI 规范](../../openapi.yaml)                          | 机器可读的 OpenAPI 3.1 规范                     | `docs/openapi.yaml`                        |
| [OpenAI 兼容性](../../reference/OPENAI_COMPATIBILITY.md)    | `/v1` 上与 OpenAI 形式一致的客户端 API          | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [嵌入运行手册](docs/reference/EMBEDDINGS.md)                | `POST /v1/embeddings` 的运维说明                | `docs/reference/EMBEDDINGS.md`             |
| [快速入门代码示例](../../../examples/quickstart/README.md)  | 可复制粘贴的 Python、Node.js、PHP 和 cURL 脚本  | `examples/quickstart/README.md`            |
| [中继后端策略](docs/reference/RELAY_BACKEND_STRATEGY.md)    | `/api/v1/relay/chat/completions` 的三种中继模式 | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [中继故障排除](docs/reference/RELAY_TROUBLESHOOTING.md)     | Vercel、Deno 和 Cloudflare 中继问题             | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP 服务器指南](docs/frameworks/MCP-SERVER.md)             | 安装、传输方式和 129 个工具参考                 | `docs/frameworks/MCP-SERVER.md`            |
| [MCP 服务器 README](../../../open-sse/mcp-server/README.md) | MCP 工具、IDE 配置、Python/TS/Go 客户端         | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)      | 文档到 Markdown 的 MCP 服务器集成               | `docs/integrations/MARKITDOWN_MCP.md`      |
| [集成索引](../../integrations/README.md)                    | 与 OmniRoute 集成的外部服务和工具               | `docs/integrations/README.md`              |
| [A2A 服务器指南](docs/frameworks/A2A-SERVER.md)             | Agent 卡片、任务、技能和流式传输                | `docs/frameworks/A2A-SERVER.md`            |
| [A2A 服务器 README](../../../src/lib/a2a/README.md)         | JSON-RPC 2.0 协议、技能和任务管理               | `src/lib/a2a/README.md`                    |
| [Agent 协议指南](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)  | 何时使用 A2A、ACP 或云端 Agent                  | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                               | Agent Client Protocol 注册表和 CLI 启动器       | `docs/frameworks/ACP.md`                   |
| [云端 Agent](docs/frameworks/CLOUD_AGENT.md)                | 编排 Codex Cloud、Cursor、Devin 和 Jules        | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)               | 通过 OmniRoute 重新路由 IDE Agent 的 HTTPS 流量 | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### 如果你想扩展 OmniRoute 或监控其流量

插件、技能、嵌入式服务、webhook、导出和工作室。主题：**扩展和观测**。

| <img width="2000" height="0" alt=""> 文档                         | 它解答的问题                                    | 文件                                     |
| ----------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------- |
| [插件市场](docs/frameworks/PLUGIN_MARKETPLACE.md)                 | 自包含服务器插件及其安装方式                    | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI 插件系统](docs/frameworks/PLUGINS.md)                        | 使用 `omniroute-cmd-*` 插件扩展 `omniroute` CLI | `docs/frameworks/PLUGINS.md`             |
| [插件 SDK](docs/frameworks/PLUGIN_SDK.md)                         | 插件 API 参考                                   | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse 插件示例](../../../examples/plugins/langfuse/README.md) | 为每次路由的完成请求发送 Langfuse 跟踪信息      | `examples/plugins/langfuse/README.md`    |
| [技能框架](docs/frameworks/SKILLS.md)                             | 面向模型和操作员的可复用功能                    | `docs/frameworks/SKILLS.md`              |
| [Agent 技能目录](docs/frameworks/AGENT-SKILLS.md)                 | 教会 Agent 使用 OmniRoute 的 SKILL.md 文件      | `docs/frameworks/AGENT-SKILLS.md`        |
| [嵌入式服务](docs/frameworks/EMBEDDED-SERVICES.md)                | OmniRoute 安装并监管的边车工具                  | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [路由器后端](docs/architecture/ROUTER_BACKENDS.md)                | 原生、Bifrost、CLIProxy 及其他后端的契约        | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                           | 平台事件上的 HTTP Webhooks                      | `docs/frameworks/WEBHOOKS.md`            |
| [日志导出](docs/frameworks/LOG-EXPORT.md)                         | 将调用日志持续导出到分析存储                    | `docs/frameworks/LOG-EXPORT.md`          |
| [评估](docs/frameworks/EVALS.md)                                  | 对路由和模型质量进行基准测试                    | `docs/frameworks/EVALS.md`               |
| [流量检查器](docs/frameworks/TRAFFIC_INSPECTOR.md)                | 了解 LLM 的 HTTPS 流量调试器                    | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)         | 仪表板 Playground                               | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [搜索工具 Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)         | 在一个 Studio 中使用 Web 搜索和抓取提供者       | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                 | 可选启用的签名免费模型目录覆盖层                | `docs/frameworks/RADAR.md`               |
| [游戏化](docs/frameworks/GAMIFICATION.md)                         | 本地 XP、连续记录和排行榜                       | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### 如果你通过代理路由上游流量

出站代理、代理池和出口控制。主题：**代理和网络**。

| <img width="2000" height="0" alt=""> 文档                  | 它解答的问题                              | 文件                                 |
| ---------------------------------------------------------- | ----------------------------------------- | ------------------------------------ |
| [代理指南](docs/ops/PROXY_GUIDE.md)                        | 用于上游流量的 HTTP、HTTPS 和 SOCKS5 代理 | `docs/ops/PROXY_GUIDE.md`            |
| [命名批量代理导入](../../ops/PROXY_BULK_IMPORT.md)         | 一次性粘贴多个命名代理                    | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [代理负载流量](../../ops/PROXY_PAYLOAD_TRAFFIC.md)         | 每个代理的上传和下载负载计数器            | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [本地 proxy-core 配置](../../routing/PROXY_CORE_CONFIG.md) | 根据订阅生成本地核心配置                  | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [免费代理 API](docs/reference/FREE_PROXIES_API.md)         | 精选免费代理池及其 API                    | `docs/reference/FREE_PROXIES_API.md` |
| [出口 IP 族策略](docs/security/EGRESS_POLICY.md)           | 为每个代理强制使用 IPv4 或 IPv6           | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### 如果你正在进行安全审查

身份验证、防护措施、加固和供应链。主题：**安全与合规**。

| <img width="2000" height="0" alt=""> 文档                    | 回答的问题                                | 文件                                      |
| ------------------------------------------------------------ | ----------------------------------------- | ----------------------------------------- |
| [安全策略](SECURITY.md)                                      | 漏洞报告和受支持的版本                    | `SECURITY.md`                             |
| [防护措施](docs/security/GUARDRAILS.md)                      | PII、提示注入和模态防护                   | `docs/security/GUARDRAILS.md`             |
| [推理身份验证策略](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` 和推理端点的访问控制方式     | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [授权指南](docs/architecture/AUTHZ_GUIDE.md)                 | 路由感知、默认拒绝的授权流水线            | `docs/architecture/AUTHZ_GUIDE.md`        |
| [路由防护层级](docs/security/ROUTE_GUARD_TIERS.md)           | 管理路由的三个防护层级                    | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                  | 用于客户端 API 的 Microsoft Entra ID 令牌 | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                | 哪些浏览器来源可以读取响应                | `docs/security/CORS.md`                   |
| [合规与审计](docs/security/COMPLIANCE.md)                    | 管理操作和提供者操作的审计记录            | `docs/security/COMPLIANCE.md`             |
| [隐匿指南](docs/security/STEALTH_GUIDE.md)                   | TLS 和标头指纹处理                        | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY 解密](docs/security/MITM-TPROXY-DECRYPT.md)     | 为忽略代理设置的 CLI 进行透明捕获         | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [封禁检测](docs/security/BAN_DETECTION.md)                   | 从上游错误中检测账户封禁                  | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)          | agentrouter 上游基于关键词的内容过滤器    | `docs/security/AGENTROUTER_WAF.md`        |
| [错误清理](docs/security/ERROR_SANITIZATION.md)              | 防止堆栈跟踪出现在响应中                  | `docs/security/ERROR_SANITIZATION.md`     |
| [公开凭据](docs/security/PUBLIC_CREDS.md)                    | 公共上游 OAuth 值的嵌入方式               | `docs/security/PUBLIC_CREDS.md`           |
| [供应链](docs/security/SUPPLY_CHAIN.md)                      | npm 和 Docker 的来源证明与完整性门禁      | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev 调查结果](docs/security/SOCKET_DEV_FINDINGS.md)  | 针对供应链调查结果的维护者证明            | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS 安全基线](../../security/LTS_SECURITY_BASELINE.md)      | 为 v3.9.x LTS 系列进行安全准备            | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### 如果你想了解代码

系统的组成方式以及如何对其进行更改。主题：**架构与内部实现**。

| <img width="2000" height="0" alt=""> 文档                            | 回答的问题                     | 文件                                                |
| -------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------- |
| [架构](docs/architecture/ARCHITECTURE.md)                            | 系统架构、数据流和内部实现     | `docs/architecture/ARCHITECTURE.md`                 |
| [代码库文档](docs/architecture/CODEBASE_DOCUMENTATION.md)            | 仓库中现有内容的介绍           | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [仓库地图](docs/architecture/REPOSITORY_MAP.md)                      | 代码的各个部分位于何处         | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse 架构](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)            | 流式处理引擎工作区             | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [修改场景](../../architecture/MODIFICATION_SCENARIOS.md)             | 常见更改的分步操作方案         | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [设计系统](docs/architecture/DESIGN_SYSTEM.md)                       | 视觉标识和随附的 UI 工具包     | `docs/architecture/DESIGN_SYSTEM.md`                |
| [持久化边界 ADR](docs/architecture/persistence-backend-boundary.md)  | `src/lib/db/` 后的可插拔持久化 | `docs/architecture/persistence-backend-boundary.md` |
| [集群决策](docs/architecture/cluster-decisions.md)                   | 可选 sidecar 配置的提案        | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute 与替代方案](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | 与其他开源路由器的功能比较     | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [图表](../../diagrams/README.md)                                     | Mermaid 源文件和导出的 SVG     | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### 如果你想参与贡献

项目如何接收工作以及如何制作发布版本。主题：**贡献、质量与发布**。

| <img width="2000" height="0" alt=""> 文档                       | 解答的问题                                 | 文件                                             |
| --------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------ |
| [贡献指南](CONTRIBUTING.md)                                     | 开发环境设置和指南                         | `CONTRIBUTING.md`                                |
| [行为准则](CODE_OF_CONDUCT.md)                                  | 贡献者契约                                 | `CODE_OF_CONDUCT.md`                             |
| [变更日志](CHANGELOG.md)                                        | 按版本记录的发布历史                       | `CHANGELOG.md`                                   |
| [路线图](../../../ROADMAP.md)                                   | 规划中的里程碑，涵盖 v3.9.0 LTS 及后续版本 | `ROADMAP.md`                                     |
| [开发者环境](docs/DEVELOPER-ENVIRONMENT.md)                     | 开发期间本地 `.env` 的行为和机密           | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [贡献黄金路径](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)            | PR 最小且可靠的开发循环                    | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [分支与发布模型](docs/ops/BRANCHING_MODEL.md)                   | PR 的目标分支，以及 `main` 和标签的含义    | `docs/ops/BRANCHING_MODEL.md`                    |
| [工作树隔离](../../ops/WORKTREE_ISOLATION.md)                   | 每个任务使用一个工作树和分支               | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [硬性规则](../../ops/HARD_RULES_DETAIL.md)                      | 项目硬性规则的完整文本及其依据             | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main 分支保护](docs/ops/BRANCH_PROTECTION_MAIN.md)             | 必需的保护设置                             | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                           | 项目自有的合并队列                         | `docs/ops/OMNI_QUEUE.md`                         |
| [合并列车运行手册](docs/ops/MERGE_TRAIN.md)                     | 合并队列和手动合并列车流程                 | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay 集成队列](../../ops/RELAY_INTEGRATION_QUEUE.md)          | 预组合集成的自愿加入队列规则               | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [质量门](docs/architecture/QUALITY_GATES.md)                    | 每个 CI 质量门                             | `docs/architecture/QUALITY_GATES.md`             |
| [质量门操作手册](docs/ops/QUALITY_GATE_PLAYBOOK.md)             | 质量门系统的评估和复制指南                 | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [质量证据契约](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | 发布验收报告的版本化格式                   | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [覆盖率计划](docs/ops/COVERAGE_PLAN.md)                         | 测试覆盖率策略                             | `docs/ops/COVERAGE_PLAN.md`                      |
| [构建警告](../../ops/BUILD_WARNINGS.md)                         | 预期的构建警告和 Bun 故障排除              | `docs/ops/BUILD_WARNINGS.md`                     |
| [发布检查清单](docs/ops/RELEASE_CHECKLIST.md)                   | 发布前验证步骤                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                      | 保持队列和发布分支为绿色                   | `docs/ops/RELEASE_GREEN.md`                      |
| [发布策略](../../ops/RELEASE_STRATEGY.md)                       | LTS 轨道、渠道和标签                       | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                 | v3.8.59 结束时维护者的决策检查清单         | `docs/ops/LTS_GO_NO_GO.md`                       |
| [性能基线](../../ops/PERF_BASELINE.md)                          | LTS 轨道的可复现性能基线                   | `docs/ops/PERF_BASELINE.md`                      |
| [同源测试套件](docs/ops/HOMOLOGATION.md)                        | 真实环境 E2E 验证                          | `docs/ops/HOMOLOGATION.md`                       |
| [运行器盒操作](docs/ops/RUNNER_BOX.md)                          | 自托管 CI 运行器操作                       | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### 如果你正在查找资产说明

关于存放在 `docs/` 中的图像资产的说明。主题：**工作记录**。

| 文档                                     | <img width="2000" height="0" alt=""> 解答的问题 | 文件                          |
| ---------------------------------------- | ----------------------------------------------- | ----------------------------- |
| [旗帜图标](../../assets/flags/README.md) | 语言选择器使用的国家旗帜                        | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# 顶级贡献者

> OmniRoute 由一个充满热情的开源社区共同塑造。这些个人做出了卓越贡献，直接影响了项目的质量、稳定性和覆盖范围。**感谢你们。**

<a id="external-contributors-by-merged-pull-requests"></a>

### 外部贡献者（按已合并拉取请求数）

<table>
  <tr><th align="center">排名</th><th align="left">贡献者</th><th align="center">已合并 PR</th><th align="right">~变更行数</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pacocartones</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>rdself</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>hartmark</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>serenity-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>woodsonl</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>统计时间为 2026-11-16 15:55:12 UTC，统计对象为 <code>release/v3.8.54</code>，并于 2026-11-17 00:12 UTC 重新检查了之后的合并情况。分页的 GitHub GraphQL 统计包含 10,685 个已合并 PR：其中 4,399 个由仓库所有者提交，249 个由 Dependabot 提交，6 个由其他机器人/应用提交，另有来自 922 位不同贡献者的 <b>6,031 个外部 PR</b>。“变更行数”是 GitHub 新增行数 + 删除行数的总和，于 2026-11-17 读取，涵盖此表中统计的每个 PR，并包括生成文件、锁文件、目录、翻译和文档；它表示变更量，而非作者编写的代码行数。此表中的 2,716 个 PR 中有 46 个报告的 GitHub 差异超过 500,000 行（例如 #13399，这是一次单独的提供程序添加，却列出了 2,347 个变更文件），导致上方的若干总数被显著抬高。排名相同的项目并列。</sub>

<a id="github-attributed-commits"></a>

### GitHub 归属的提交

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 个 GitHub 归因提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 个 GitHub 归因提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 个 GitHub 归因提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 个 GitHub 归因提交</sub>
    </td>
  </tr>
</table>

<sub>重新检查时间：2026-11-17 00:12:50 UTC：GitHub 归因提交由仓库 Contributors API 针对 <code>release/v3.8.54</code> 默认分支报告。API 返回了 944 个身份（430 个用户、2 个机器人、512 个匿名身份）；此表排除了维护者、机器人和匿名身份，并保留并列名次。该表不同于上方的已合并 PR 排名和下方的 Git 元数据普查。</sub>

> 🙏 这些贡献者提供的功能、错误修复和基础设施改进，是 OmniRoute 可靠且功能丰富的**核心组成部分**。每个拉取请求、每个测试用例以及每个 i18n 翻译文件都至关重要。开源项目正是由像他们这样的人共同构建的。

</div>

---

<br/>

<a id="sponsors"></a>

## 赞助者

<div align="center">

衷心感谢那些自掏腰包资助 OmniRoute 的人们——每一份贡献都让项目保持免费、独立并持续发展。

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 活跃的月度赞助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 活跃的月度赞助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 活跃的一次性赞助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 活跃的一次性赞助者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 曾经的月度支持者</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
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
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 曾经的一次性支持者</sub>
    </td>
  </tr>
</table>

<sub>……以及其他希望保持匿名的人 💛</sub>

<sub>通过 GitHub Sponsors GraphQL API 于 2026-11-17 重新验证的公开 GitHub Sponsors 数据：总计 17 笔赞助中有 13 笔公开赞助（4 笔活跃，9 笔过往赞助）。上方的活跃标签由 GitHub 的 <code>isActive</code> 状态决定；过去的公开一次性支持者仍会得到感谢，私密赞助者则保持匿名。由于 Ko-fi、Buy Me a Coffee、Liberapay、PIX 和加密货币捐赠没有公开的赞助者记录，因此未将其列出。</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 成为赞助者 →</a></b> — 每一美元都能让 OmniRoute 保持免费和独立。

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ 位贡献者

</div>

[![贡献者](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>审核于 2026-11-17，基于 <code>release/v3.8.54</code> 提交 <code>a9539085bd</code>（13,520 次提交，完整历史）：<b>1,317 个规范化的人类 Git 身份</b> — 其中 943 个作为提交作者出现（包括维护者），另有 374 个仅出现在明确的 <code>Co-authored-by</code> 尾注中。统计应用了 <code>.mailmap</code>，以不区分大小写的方式比较电子邮件地址，仅当数字形式和普通形式的 GitHub noreply 地址编码相同用户名时才将它们合并；排除了 138 个机器人/代理/服务/占位符身份，以及不是电子邮件地址的尾注值；不会仅因为显示名称相同就合并普通电子邮件地址。之前的数字（<code>1c7135e0fb</code> 时为 1,074）是在仅包含该提交 12,041 次提交中的 7,972 次的历史上测得的；在 <code>1c7135e0fb</code> 的完整历史上重新运行此方法得到 1,235，因此此后的增长来自新贡献者，而不是统计方法变得宽松。上面的图片取自 GitHub Contributors API（944 个身份），显示的人脸数量少于 Git 统计结果。</sub>

<a id="how-to-contribute"></a>

### 如何贡献

1. Fork 此仓库
2. 从**当前活动的** `release/vX.Y.Z` 分支尖端创建分支（而不是 `main`）— 请参阅[分支与发布模型](docs/ops/BRANCHING_MODEL.md)
3. 创建功能分支 (`git checkout -b feat/amazing-feature`)
4. 提交更改 (`git commit -m 'feat: add amazing feature'`)
5. 推送到该分支 (`git push origin feat/amazing-feature`)
6. 创建 Pull Request，并将**基分支设为该 `release/vX.Y.Z` 分支**

详细指南请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

<a id="releasing-a-new-version"></a>

### 发布新版本

```bash
# 创建发布版本 — npm publish 会自动执行
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## Star 数量

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Star 历史图表" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

<a id="acknowledgments"></a>

## 致谢

OmniRoute 站在巨人的肩膀上。它最初是 **[9router](https://github.com/decolua/9router)** 的一个分支，也是 Go 项目 **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** 的 TypeScript 移植版——从那以后，下面的每个子系统都受到某个率先实现了相应功能的开源项目启发。每个项目都塑造了 OmniRoute 的一个具体部分。这是我们对它们的感谢。🙏

> ⭐ star 数量已通过 GitHub REST API 于 2026 年 11 月 16 日验证——欢迎为这些项目点 star。数量是截至该日期的精确快照，之后自然会发生变化。GrokBridge 在当天返回了 HTTP 404；我们仍保留对它的致谢。

<a id="lineage--gateway"></a>

### 血缘与网关

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>本分支所基于的原始项目——在此基础上扩展了多模态 API，并完整重写为 TypeScript。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>启发了此次 JavaScript / TypeScript 移植的 Go 实现。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>其公开定价数据集为我们的成本跟踪同步提供数据，其提供者规范化模型则为我们的路由提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>其 MIT 源代码被改编到内置的 ChatGPT Web → Codex Responses 桥接中，包括浏览器会话、响应帧、用量和网页搜索适配器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>其模式被移植到流恢复、无思考别名、备用网页搜索、滑动窗口限制、日志脱敏和强化的启动器流程中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>其 Cursor Composer 工具选择、输出约束和工具提交模式被改编到原生 Cursor 执行器中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>其首次登录和刷新令牌轮换模式被移植到 Codex OAuth 重新认证中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>其兼容 Claude Code 的转换默认值和计费标头行为被泛化到 OmniRoute 的配置驱动桥接中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>其 Grok 模型映射、模拟 TypeError 的 Statsig 生成器、请求和设备默认值，以及 NDJSON 响应处理器，都经过实质性改编并纳入 OmniRoute 的 Grok Web 执行器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged 背后的主要传递代码来源；其模型、标头、负载、Statsig 和处理器实现均保留在 Grok Web 血缘中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok 负载和设备默认值、Statsig 生成器以及 <code>result.response</code> 处理器所基于的 MIT 源代码，这些内容经由 TQZHR 和 grok2api-merged 延续下来。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged 为其代理池层标注的传递来源；OmniRoute 保留了这一血缘说明，但在其有边界的 Grok Web 执行器中并未声称移植代理池。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>其基于 Cookie 认证的 Grok 代理和 <code>result.response.token</code> 流式传输模式为 OmniRoute 的 Grok Web 传输提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>其原始 Grok Web 实现为我们参考 HTTP/浏览器上游设计；其直接 HTTP 路径源自 GrokProxy，因此不声称存在独立的代码移植。</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### 上下文与令牌压缩——引擎

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>病毒式传播的“为什么要用很多 token，少量 token 就能搞定”项目——其穴居人式表达理念为我们的标准压缩模式和 30 多条填充词/凝缩规则提供了动力。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>高性能命令输出压缩——启发了我们的 RTK 引擎、JSON 过滤器 DSL、原始输出恢复，以及 RTK → Caveman 堆叠管线。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>可逆的上下文压缩（SmartCrusher）——启发了我们的 <code>headroom</code> 引擎和 <code>ccr</code> 检索标记模式。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>提示词压缩研究（LLMLingua / LLMLingua-2）——启发了我们的异步、代码安全、失败开放式 <code>llmlingua</code> 引擎。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>JS/ONNX 移植版（MobileBERT / XLM-RoBERTa），用作我们 LLMLingua 引擎的工作线程后端。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token 压缩——为我们的 pt-BR 语言包提供支持：针对巴西葡萄牙语语法调优的赘词缩减和填充词移除。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>病毒式传播的“懒惰资深开发者”YAGNI 编码技能——启发了我们的 <b>less-code</b> 输出风格：通过引导实现最小可行变更来减少_生成的_代码（这是与 Caveman 简洁文字相对应的输出轴版本）。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>其行动优先、适合 ADHD 用户的响应风格被改编为 OmniRoute 跨五种语言的简洁输出风格。</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### 紧凑格式、token 研究与代码感知工具

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>面向 Token 的对象表示法——其按列组织、由表头加行组成的模型塑造了我们的表格压缩阶段。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>其紧凑图格式和通用配置文件设计为 OmniRoute 的表格压缩和 Headroom 编解码格式提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>直接以 vendored 方式引入并扩展的 MIT TypeScript 实现，作为 Headroom 通用配置文件编解码器。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite 缓存 + 按会话记录的上下文增量——启发了我们的 <code>session-dedup</code> 引擎。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash 输出压缩 + MCP 配置文件——启发了我们的压缩放弃规范和 MCP 工具清单缩减。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>按内容感知、按文件类型进行输出压缩，并在失败时放弃——验证了我们的按类型分派和最低收益跳过机制。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>“找出幽灵 token”——其卸载 + 可恢复句柄模式为我们的 CCR 卸载思路提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>会话图 + 跨轮次行去重蓝图，为我们的 session-dedup 设计提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust 列式 JSON + 内容寻址检索 + 跨消息去重——验证了我们的 <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> 引擎设计，以及缓存稳定的“不依赖位置的压缩形式”不变量。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP 工具模式/描述压缩——为我们的 MCP 工具清单基数缩减提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider 风格的仓库映射排名——为我们的仓库映射 / 检索排名探索提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>通过 MCP 以声明方式减少 shell 输出——验证了我们的声明式 bash 输出压缩。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript 编译器 API 工具包——启发了我们基于解析器的注释移除方案，同时保留字符串、模板和正则字面量。</td></tr>
</table>

<a id="memory--rag"></a>

### 记忆与 RAG

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>通用记忆层——其代理即写入/读取边界的模型塑造了我们的记忆架构。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>具有分层记忆的有状态代理——启发了我们的上下文控制与恢复（CCR）分层模型。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>ProblemMap 对 16 种反复出现的 RAG/LLM 故障模式进行的分类——构成了我们故障排查指南中的共享词汇。</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### 流量检查、MITM 与透明代理

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>对编码助手 ↔ LLM 流量的 MITM 拦截/分析为早期 Traffic Inspector 需求提供了参考。此前推导出的四个模块——SSE 合并、对话规范化、密钥屏蔽和标头清理——现已由基于公开协议标准的独立洁净室实现所替代。两个主机直通接口（<code>passthrough.ts</code> 和 <code>_internal/bypass.cjs</code>）仍是 OmniRoute 内部实现，并单独归类；它们并未作为该替换工作的一部分进行重写。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>按进程进行透明代理路由——启发了我们的崩溃安全 MITM 拆除、套接字空闲超时、<code>/proc</code> 进程归属和 TPROXY 捕获。</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### 模型数据、可观测性与 UI

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>包含 AI 模型规格、定价和能力的开放数据库——已原生同步到我们的模型目录中。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>为我们的实时 Compression Studio 和 Combo/Routing Studio 提供支持的基于节点的图形库。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio 的实时工作流图可视化启发了我们各个 Studio 的实时级联视图。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>其 trace → span → generation 可观测性模型塑造了我们的 Compression Studio 瀑布图。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio 服务网格可观测性——启发了我们在 Routing/Combo Studio 中使用的熔断器徽章和错误边视觉效果。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>用于在我们的仪表板中渲染提供者图标的 AI/LLM 品牌徽标。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>提供 README 语言选择器使用的 MIT 许可 SVG 国旗图标。</td></tr>
</table>

<a id="security"></a>

### 安全性

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>精心整理的安全默认库列表，为我们的安全选型提供指导（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）。</td></tr>
</table>

<a id="complementary-tools"></a>

### 互补工具

<table>
  <tr><th align="left">项目</th><th align="center">⭐</th><th align="left">对 OmniRoute 的启发</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>启发了请求去重、紧急零成本回退、可插拔的 Auto-Combo 策略和多语言意图分类。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>其账户感知的模型重映射、可执行文件路径验证和方案标签行为为 OmniRoute 的 Antigravity 运行时提供了参考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>其紧凑的配额重置倒计时格式启发了 OmniRoute 中相应的提供者限制显示。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>其 ACP 集成为 OmniRoute 自动检测已安装 CLI 代理提供了启发。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>识别出了 Grok Build 配额接口；随后 OmniRoute 独立验证并修正了实际线上数据格式。</td></tr>
</table>

<a id="license"></a>

## 许可证

MIT 许可证 - 详情请参阅 [LICENSE](../../../LICENSE)。

---

<div align="center">

**[⬆ 返回顶部](#omniroute--the-free-ai-gateway)** · 用 ❤️ 为开源 AI 社区打造。

<sub>由 <a href="https://github.com/diegosouzapw">Diego Souza</a> 创建 · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT 许可证 · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- 已启用 GitHub Discussions，供社区问答使用 -->

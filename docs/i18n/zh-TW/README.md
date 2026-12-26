# README (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — 免費 AI 閘道

**由 [Diego Souza](https://github.com/diegosouzapw) 建立**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — 永不停止編碼。每個 AI 工具 → 541 個提供者 — 其中 140+ 提供免費方案 — 透過單一端點使用。將 Claude Code、Codex、Cursor、Cline、Copilot 與 Antigravity 導入免費的 Claude / GPT / Gemini，並自動回退。RTK + Caveman 堆疊式壓縮可節省 15–95% 的 token（平均約 89%）— 永遠不會觸及限制。541 個 AI 提供者 · 140+ 提供免費方案 · 22 種路由策略 · $0 即可開始。每月約 11.8B 個免費 token，累計目錄中的每一列，包含已結束的方案"/>

<br/>

**每月約 11.8B\* 個免費 token。541 個提供者，其中 78 個提供免費存取。311 個不同的免費模型。**

OmniRoute 將數十個 AI 提供者的免費方案置於單一 `/v1` API 之後，同時支援您的付費金鑰，以及任何自訂的 OpenAI 相容或 Anthropic 端點。它會為每個請求選擇路由，當某個提供者達到限制時，便切換至下一個提供者。它會追蹤每項配額，讓您知道剩餘額度，提示壓縮則能讓每項配額使用更久。這一切都是免費且開放原始碼。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute 儀表板" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="觀看 OmniRoute 影片" width="820"/>
</a>

[![npm 版本](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![每月 npm 下載量](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker 提取次數](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![最新發行版本](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![發行資產下載量](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![星星](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![授權條款：MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="使用 npm 安裝 OmniRoute"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="使用 Docker 執行 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="下載 macOS 版 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="下載 Windows 版 OmniRoute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="下載 Linux 版 OmniRoute"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## 第三方免費方案每月約有 11.8B\* 個免費 Token

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute 免費方案預算卡。每月約 11.8B 個免費 token，累計目錄中的每一列，包含已結束的方案；若每項共用配額只計算一次，則每月約 135M。首月使用一次性註冊點數，最高約可達 266M。單一端點後方有 34 個已發布配額的池，以及 369 個可免費存取的目錄列；目錄最後稽核日期為 2026-12-16。長條圖顯示實際數字的來源，每個區段代表一個池。註冊點數與沒有 token 上限的免費提供者會另行列出，且永遠不會計入其中。可在 /dashboard/free-tiers 查看即時的已使用與剩餘 token。"/>

</div>

> **這裡的一切都是免費的。即時目錄只要求您在 GitHub 點一顆星。其他目錄則從每年 US$ 19 收費，最高為終身存取即時資料的 US$ 49。**
> <br/>
> <br/> **請使用您自己的提供者帳戶。** 這些是第三方免費方案，而不是 OmniRoute 提供的 token 額度。註冊帳戶，在提供者要求時取得憑證，並連接您可以使用的服務。每個提供者都會自行設定限制、可用性與條款。
> `/dashboard/free-tiers` 即時頁面的動畫摘要。每個數字的計算方式：**[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**。
> <br/> <sub>目錄最後稽核日期為 2026-12-16。數字會朝兩個方向變動。提供者結束免費方案，實際數字就會下降；新的方案加入，數字就會上升。我們發布的是目錄計算出的結果，而不是向上取整的最佳情況。</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67 種語言</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="英語 (en)" title="英語 (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="葡萄牙語 — 巴西 (pt-BR)" title="葡萄牙語 — 巴西 (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="葡萄牙語 (pt)" title="葡萄牙語 (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="西班牙語 (es)" title="西班牙語 (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="法語 (fr)" title="法語 (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="義大利語 (it)" title="義大利語 (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="德語 (de)" title="德語 (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="荷蘭語 (nl)" title="荷蘭語 (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="俄語 (ru)" title="俄語 (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="烏克蘭語 (uk-UA)" title="烏克蘭語 (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="波蘭語 (pl)" title="波蘭語 (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="捷克語 (cs)" title="捷克語 (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="斯洛伐克語 (sk)" title="斯洛伐克語 (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="羅馬尼亞語 (ro)" title="羅馬尼亞語 (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="匈牙利語 (hu)" title="匈牙利語 (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="保加利亞語 (bg)" title="保加利亞語 (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="丹麥語 (da)" title="丹麥語 (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="芬蘭語 (fi)" title="芬蘭語 (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="挪威語 (no)" title="挪威語 (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="瑞典語 (sv)" title="瑞典語 (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="中文 — 簡體 (zh-CN)" title="中文 — 簡體 (zh-CN)"></a>
  <a href="README.md"><img src="../../assets/flags/tw.svg" width="30" alt="中文 — 繁體 (zh-TW)" title="中文 — 繁體 (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="日語 (ja)" title="日語 (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="韓語 (ko)" title="韓語 (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="泰語 (th)" title="泰語 (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="越南語 (vi)" title="越南語 (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="印尼語 (id)" title="印尼語 (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="馬來語 (ms)" title="馬來語 (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="菲律賓語 (phi)" title="菲律賓語 (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="印地語 (hi)" title="印地語 (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="古吉拉特語 (gu)" title="古吉拉特語 (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="馬拉地語 (mr)" title="馬拉地語 (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="泰米爾語 (ta)" title="泰米爾語 (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="泰盧固語 (te)" title="泰盧固語 (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="孟加拉語 (bn)" title="孟加拉語 (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="烏爾都語 (ur)" title="烏爾都語 (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="波斯語 (fa)" title="波斯語 (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="阿拉伯語 (ar)" title="阿拉伯語 (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="希伯來語 (he)" title="希伯來語 (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="土耳其語 (tr)" title="土耳其語 (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="亞塞拜然語 (az)" title="亞塞拜然語 (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="斯瓦希里語 (sw)" title="斯瓦希里語 (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="希臘語 (el)" title="希臘語 (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="克羅埃西亞語 (hr)" title="克羅埃西亞語 (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="塞爾維亞語 (sr)" title="塞爾維亞語 (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="立陶宛語 (lt)" title="立陶宛語 (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="愛沙尼亞語 (et)" title="愛沙尼亞語 (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="拉脫維亞語 (lv)" title="拉脫維亞語 (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="斯洛維尼亞語 (sl)" title="斯洛維尼亞語 (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="馬爾他語 (mt)" title="馬爾他語 (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="愛爾蘭語 (ga)" title="愛爾蘭語 (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="卡納達語 (kn)" title="卡納達語 (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="馬拉雅拉姆語 (ml)" title="馬拉雅拉姆語 (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="奧里雅語 (or)" title="奧里雅語 (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="旁遮普語 (pa)" title="旁遮普語 (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="尼泊爾語 (ne)" title="尼泊爾語 (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="僧伽羅語 (si)" title="僧伽羅語 (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="緬甸語 (my)" title="緬甸語 (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="高棉語 (km)" title="高棉語 (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="豪薩語 (ha)" title="豪薩語 (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="約魯巴語 (yo)" title="約魯巴語 (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="伊博語 (ig)" title="伊博語 (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="阿姆哈拉語 (am)" title="阿姆哈拉語 (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="烏茲別克語 (uz)" title="烏茲別克語 (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="喬治亞語 (ka)" title="喬治亞語 (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="亞美尼亞語 (hy)" title="亞美尼亞語 (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="波士尼亞語 (bs)" title="波士尼亞語 (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### 加入社群

**👋 追蹤維護者 — 第一時間取得新提供者、版本更新與技巧：**

[![在 LinkedIn 上追蹤 Diego](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![在 GitHub 上追蹤 @diegosouzapw](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![網站](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**問題、提供者建議、路線圖與支援 → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 全球](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 巴西](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 官方頻道](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [入口網站](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![星星](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![星星歷史排名](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub 排名](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![開放原始碼 LLM 閘道](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute 星星排名：GitHub 星星數最高的前五大開放原始碼 LLM 閘道，其中僅列出 OmniRoute 的名稱。每日透過 GitHub API 更新。"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## 閘道持續成長

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute 發布流程。準備期間：v3.8.50 至 v3.8.53（registry、分解、無頭模式），以及 v3.8.54（發布基礎設施，最後一個準備版本）。驗證期間，優先處理修正，同時持續加入改進：v3.8.55 特徵測試與邊界、v3.8.56 金絲雀版本與效能基準、v3.8.57 安全性與合規性全面檢查、v3.8.58 3.9.0 版本切出的演練、v3.8.59 最終凍結與 GO/NO-GO。接著是 v3.9.0 LTS：穩定的 stable/v3 分支，而 v4 則在 develop 上開啟。沒有 v3.8.60。"/>

<p align="center"><b><a href="../../../ROADMAP.md">路線圖</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">發行策略</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO 檢查清單</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS 支援期間</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## 安裝、連線提供者，然後透過單一端點進行路由

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="使用 OmniRoute 的四個步驟。使用 npm install -g omniroute 進行安裝、執行 omniroute、在儀表板中連線提供者並建立 API 金鑰，然後使用 model auto 呼叫 http://localhost:20128/v1。"/>

```bash
# 連線提供者後，在儀表板 → API 金鑰中建立您的 OmniRoute 金鑰：
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` 需要符合資格的路由。全新安裝可能沒有任何符合資格的免金鑰目標，而免金鑰提供者可能會拒絕第三方用戶端。標記為 `tos: avoid` 的提供者（包括 Kiro）預設會從自動路由中排除；連線帳戶不會覆寫此設定。選擇提供者前，請參閱 [免費方案指南](docs/getting-started/FREE-TIERS-GUIDE.md)。</sub>

<sub>可複製貼上的 **Python、Node.js、PHP 和 cURL** 快速入門指令碼：[`examples/quickstart/`](../../../examples/quickstart/)。逐步版本：[快速入門](#quick-start)。</sub>

<br/>

<br/>

<a id="the-promise"></a>

# OmniRoute 的承諾

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="OmniRoute 的承諾 — 單一端點與 541 個提供者。當仍有其他健康的目標可用時，自動備援會持續進行路由。六大支柱：涵蓋 541 個提供者的高韌性備援 · 符合資格的工作負載最高可節省 95% 的權杖 · $0 起步，140 多個提供者提供免費方案，另有 59 個可持續／免金鑰永久免費的提供者 · 透過單一設定支援 39 個 CLI／代理程式整合 · 在 /v1 提供 OpenAI、Claude、Gemini 和 Responses API 相容性 · 生產環境控制項，包括斷路器、TLS 隱匿、MCP 129 個工具、A2A、記憶體、防護機制、評估，以及涵蓋 9,500 多個受追蹤測試檔案的 65,000 多個靜態測試宣告。"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# 為什麼選擇 OmniRoute？

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="為什麼選擇 OmniRoute — 不再周旋於 10 個儀表板、失效的 API 金鑰和意外帳單之間。十大日常痛點與解決方案：配額到期未使用 → 最大化訂閱方案效益；編碼期間遭遇速率限制 → 4 層自動備援（訂閱 → API → 低價 → 免費）；工具輸出耗用權杖 → RTK + Caveman 壓縮（15–95%）；昂貴的 API → 以成本最佳化的路由優先嘗試輸入權杖價格較低的選項；每個工具都要個別設定 → 單一端點、單一儀表板；AI 受到封鎖 → 3 層代理 + TLS 隱匿；金鑰失效 → 3 層韌性（斷路器、金鑰冷卻、模型鎖定）；團隊共用單一訂閱方案 → 具公平共用配額的金鑰集區；提示詞經過他人的雲端 → 以本機優先，並使用 AES-256-GCM 加密金鑰；無法掌握支出 → 即時分析（使用量、配額、節省金額、p95 延遲）。"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute 請求流程：您的 IDE 或 CLI（Claude Code、Cursor、Cline…）呼叫單一本機端點（http://localhost:20128/v1）；OmniRoute 智慧路由器（RTK + Caveman 壓縮、22 種路由策略、斷路器、TLS 隱匿、MCP、A2A、防護機制）可在 4 個提供者層級之間進行備援，只要仍有符合資格且健康的目標可用即可 — 第 1 層 訂閱、第 2 層 API 金鑰、第 3 層 低價，以及第 4 層 免費。"/>

</div>

<br/>

## 可用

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

<br/>

<a id="combos-the-flagship"></a>

## 組合：旗艦功能

1. **從 `auto` 開始。** 在 OpenAI 相容的用戶端中設定模型。OmniRoute 會從已連線的提供者建立虛擬組合，並即時評分候選項目。
2. **儲存組合以取得更多控制權。** 選擇名稱、目標清單和策略，然後使用該名稱作為模型。策略會設定哪個目標優先，以及如何嘗試其餘目標。

組合會自動在模型之間進行路由。當配額耗盡、提供者失敗或模型遭鎖定時，它會嘗試下一個符合條件且健康的目標。

<a id="zero-config-just-use-auto"></a>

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

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="顯示所有 22 種公開 OmniRoute 組合路由策略如何選取、排序或串接目標的動畫網格。"/>

在使用 `strategy: "auto"` 的已儲存組合中，`config.routerStrategy` 會選取 `rules`、`score`、`cost` (`eco`)、`latency` (`fast`)、`sla-aware` (`sla`)、`lkgp`、`nadir` 或 `decision`。[自動路由策略](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="八種自動路由策略，以及依群組整理的範例選擇與別名。當 Nadir 和 decision 的決策器無法使用時，會回退至 rules。"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### 內建韌性：3 個獨立層級

故障會在三個範圍中分別處理，因此單一故障模型不會拖垮其帳戶，單一故障帳戶也不會拖垮其提供者。

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute 韌性：3 個獨立的自我修復層級，針對不同故障使用適當層級。層級 1，提供者斷路器（整個提供者）：僅在 408/500/502/503/504 時觸發；OAuth 提供者在 8 次失敗後開啟，API 金鑰提供者在 12 次失敗後開啟；60 秒或 30 秒後重設並進入 HALF-OPEN 探測，採用延遲恢復；在 OPEN 期間，組合會重新路由至下一個提供者。層級 2，連線冷卻（單一金鑰或帳戶）：OAuth 的基礎時間為 5 秒，API 金鑰的基礎時間為 3 秒，採用具防止驚群效應保護的指數退避；成功會清除錯誤狀態；一個正在冷卻的金鑰會被跳過，同時其餘的金鑰仍可提供服務。層級 3，模型鎖定（單一模型）：每個模型的 429、404 或存取拒絕只會鎖定該模型，不會鎖定整個連線。終止狀態（遭封禁、已過期、點數耗盡）需等待操作人員處理；它們不是冷卻狀態。"/>

#### 如果整個提供者中斷

**提供者斷路器**在發生 408、500、502、503 或 504 狀態的 8 次（OAuth）或 12 次（API 金鑰）失敗後開啟。組合會在該提供者開啟期間跳過它。經過 60 秒或 30 秒後，會由一次探測請求判斷是否關閉。

#### 如果單一金鑰或帳戶受到速率限制

**連線冷卻**只會暫停該連線，並從 5 秒（OAuth）或 3 秒（API 金鑰）開始採用指數退避。同一提供者的其他金鑰仍會持續提供服務。

#### 如果單一模型遭拒

**模型鎖定**會在該連線上的單一模型發生 429、404 或存取拒絕後，僅封鎖該模型。同一連線上的其他模型仍會持續提供服務。

遭封禁、已過期及點數不足的連線屬於終止狀態，而非冷卻狀態：它們會等待您修復。

<sub>[Auto-Combo 引擎](docs/routing/AUTO-COMBO.md) · [韌性指南](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute 的特色

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute 的獨特之處 — 與 9router、OpenRouter、CLIProxyAPI 和 LiteLLM 在 13 項功能上的截至特定日期功能快照比較。OmniRoute：541 個提供者、140+ 個提供免費方案的提供者、22 種路由策略、支援 13 種引擎的 token 壓縮、內建含 129 個工具的 MCP 伺服器、A2A 代理程式通訊協定、持久記憶、護欄、雲端代理程式、TLS 指紋隱匿、Desktop/Termux/PWA，以及 67 種 i18n UI 語系。OmniRoute 採用 MIT 授權並可自行託管。競爭產品的功能與數量可能變動；請參閱連結的方法說明。"/>

<sub>📊 完整方法論與相較於 9router、OpenRouter、CLIProxyAPI 和 LiteLLM 的各功能詳細資訊 → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## 由我們的開源夥伴支持

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — 開放前沿智慧 · 2.8T 參數 · 1M token 上下文"/>
  </a>
</p>

> **想成為開源夥伴嗎？** 這些公司支持開源並協助 OmniRoute 持續運作——而且我們會公開說明他們提供的每一個 token 的用途。歡迎聯絡：[diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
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
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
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

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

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

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR 碼"/>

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

Radar 會在版本發布之間持續更新已簽署的免費方案目錄。即時 Radar 目錄與 offers club 均為免費。作為回饋，我們希望您在 GitHub 上點擊星號。同步功能採選擇加入。啟用後，OmniRoute 會下載已簽署的資訊源，而資訊源服務會看到您的 IP 位址。OmniRoute 會傳送一次您的 GitHub token 以驗證您是否點擊星號，之後每次同步會傳送包含您的 GitHub 使用者 ID 和登入名稱的通行憑證。對促銷活動投票時會傳送隨機安裝 ID。Radar 絕不會接收提示、回應、模型流量、提供者憑證或提供者設定（[Radar 會接收哪些資料](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)）。

上述數字來自本版本隨附的目錄。Radar 可在版本發布期間顯示較新的資料。每週都會新增免費方案與促銷活動。請在 Radar 上關注這個實際數字持續增長。

**[開啟 Radar 頁面 →](https://radar.omniroute.online/)** · **[Radar 的運作方式 →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## 最新消息

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

最新版本。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)。

- **預算規則。** 為 API 金鑰群組中的每位人員設定支出上限，並支援共用額度池與個人覆寫設定。除非您建立規則，否則不會有任何變更。[預算規則](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 模型。** Claude Opus 5.6 和 Claude Sonnet 5.6 現已可在 Anthropic、Claude Code、Amazon Bedrock 和 Vertex AI 上使用。預設模型維持不變。[PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **持久推理。** 在 Codex app-server 和 OpenAI API 金鑰連線上，於 `/v1/responses` 選擇啟用 Persistent 模式，讓單一請求最多可持續推理 24 小時。此版本請使用串流。[PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi。** 從 CLI 設定並啟動 `omp`，並在儀表板中為其各個角色選擇模型。[CLI 整合](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **搜尋與 OCR。** 使用 DeepSeek Search 和 Fetch API，或將文件傳送至 OCR.space、LlamaParse、Datalab、Unstructured 和 Nutrient。[搜尋工具工作室](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **語音與本機模型。** 文字轉語音新增 Azure AI Speech、Vercel AI Gateway 和本機 Ollama。Jan、KoboldCpp、GPT4All、SGLang 和 TabbyAPI 加入本機聊天執行環境。[PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **作業。** Webhook 會指出驗證失敗的帳戶。當伺服器資源不足時，背景請求會在互動式請求之前遭到拒絕。[Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

適用於編碼工具的 `omniroute launch`、每個 API 金鑰的成本與 token 限制、選用的 passkey 登入、供金鑰持有者使用的選擇加入配額頁面、以時間為基礎的組合排程，以及不再需要 supporter key 的 Radar。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)。

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto 組合的帳戶偏好設定、`expiry-first` 和 `jev` 策略、依端點設定的組合、可重複使用的 API 金鑰政策，以及使用 ChatGPT 或 Microsoft 365 Copilot 登入。[版本資訊](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)。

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

如需所有變更，請參閱 [CHANGELOG.md](CHANGELOG.md)；如需規劃中的工作，請參閱 [ROADMAP.md](../../../ROADMAP.md)。

<br/>

<a id="compatible-clis--coding-agents"></a>

## 相容的 CLI 與程式碼代理

儀表板目錄列出 **39 個整合**（28 個程式碼工具與 11 個代理）。CLI manifest 另外加入 Gemini CLI（使用 `omniroute run` 啟動），以及它只能偵測到的四個工具。在所有這些工具中，**8 個**可使用 `omniroute run` 啟動、**12 個**可使用 `omniroute configure` 設定，且 **16 個**具有專用的 `setup-*` 命令。請選擇符合您需求的方式。

### 如果您想使用一個命令啟動工具

`omniroute run` 會在工具的環境中啟動工具，並設定 OmniRoute 的 URL 與金鑰。不會將任何內容寫入磁碟。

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

# 或以互動方式選擇提供者與模型，並寫入工具自己的設定：
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

每個命令都會遵循作用中的遠端內容環境（`omniroute connect <host>`）。`--dry-run` 會列印確切的環境變數與引數，但不執行任何操作，而 `--api-key-env NAME` 可避免金鑰出現在 Shell 歷程記錄中。Qwen Code、Gemini CLI 和 Oh My Pi 會在結束時刪除的暫存主目錄中執行。WhyCodes 只會從 `config.toml` 讀取其提供者，因此請先執行一次 `setup-whycodes`，再執行 `run whycodes`。→ [CLI 整合](docs/guides/CLI-INTEGRATIONS.md)

### 如果您想讓 OmniRoute 寫入工具的設定

`omniroute configure <tool>` 可讓您選擇提供者與模型，然後寫入工具自己的設定檔。上述八個啟動目標都支援此功能，以下四個工具也支援。另有四個工具改用專用的 `setup-*` 命令。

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="自訂 CLI"/><br/><sub><b>Custom CLI</b></sub></td>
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

### 另外已回報可正常運作

deyin.ai 和 Zoo Code 不在目錄或 CLI manifest 中。請將它們設定為通用的 OpenAI 相容用戶端。

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>灰色文字圖塊表示其圖示未儲存在此儲存庫中的工具；它們是佔位圖，而非這些專案的標誌。各工具的設定 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode 套件：[`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin)（OpenCode v1，由 `omniroute setup opencode` 安裝）以及 [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2)（OpenCode v2）。較舊的 `@omniroute/opencode-provider` 已淘汰。</sub>

<a id="ai-providers"></a>

## 541 個 AI 提供者，其中 78 個提供免費存取

每個數字代表不同的統計項目，彼此不會相加。

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="每個數字所統計的項目。541 個已註冊提供者。140+ 個標記為提供免費方案。78 個提供免費存取：其中 75 個需要 API 金鑰、1 個不需要金鑰、2 個透過工具帳戶，以及 0 個透過網頁聊天。369 個目錄列提供免費存取、311 個不同的免費模型、40 個定期提供或免金鑰的提供者，以及 34 個公布配額的資源池。每月約 11.8B 個免費 token，計入目錄中的每一列，包含已結束的方案；若每個共用配額只計算一次，則每月約 135M 個。"/>

<sub>聊天目錄：來自 255 個提供者的靜態模型清單、3,335 個提供者/模型配對，以及 1,614 個不同的原始模型 ID。</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### 每個主要實驗室 — 透過單一端點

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

<sub>顯示 541 個已註冊提供者中的 18 個。請在[提供者參考](docs/reference/PROVIDER_REFERENCE.md)中查看所有提供者。</sub>

</div>

<a id="free-every-day-or-month"></a>

### 每天或每月免費

這些提供者提供定期或免金鑰的免費存取。

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>定期<br/>Kilo Auto Free、Tencent Hy3<br/>12 個免費模型，沒有公開的 token 上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>定期<br/>GPT-OSS 120B、Nemotron 3 Nano 30B<br/>每天約 200 次請求</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>定期<br/>GLM-4.7-Flash、GLM-4.5-Flash<br/>沒有公開的 token 上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>定期<br/>ERNIE 4.0 8K<br/>沒有公開的 token 上限</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>免金鑰<br/>24 個模型，不需金鑰<br/>匿名存取盡力而為</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>每日<br/>9 個模型<br/>每天 10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>定期<br/>Gemma 4 31B、Nemotron 3.5 Super<br/>約 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>每日<br/><code>:free</code> 模型<br/>一次性儲值 $10 可將上限提高至每天 1,000 次請求</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>定期<br/>Gemini 2.5 Flash、Gemini 3 Flash Preview<br/>受速率限制，沒有公開的 token 上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>每日<br/>GPT-OSS 120B、GPT-OSS 20B<br/>每個模型每日上限</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>每月<br/>Command A 系列<br/>每月約 800K 個 token</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>每月<br/>morph-v3-large、morph-v3-fast<br/>每月 200 次請求</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### 試用與註冊額度

這些試用與註冊額度是一次性優惠，使用完畢或到期後即失效。

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7、GPT-OSS 120B<br/>一次性 $5 額度，有效期 30 天。需要信用卡。</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview、Kimi-K3<br/>9 個模型提供註冊額度</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow 列出的 $0 模型<br/>$1 額度，完成身分驗證後另有 $0 模型</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro、V4 Flash<br/>註冊時獲得 5M 個 token，不需信用卡</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4、GLM 5.1<br/>$1 起始額度</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B、DeepSeek R1<br/>$1–5 試用額度</sub></td>
  </tr>
</table>

Provider 的限制與資格可能變更；依賴配額前請先確認 Provider。完整目錄 → [Provider 參考](docs/reference/PROVIDER_REFERENCE.md) · 限制、資源池與預算計算方式 → [免費方案](docs/reference/FREE_TIERS.md) · 即時使用量 → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute 的執行位置

> 一台伺服器，多種使用方式：全域 npm 安裝、容器、桌面應用程式、macOS 選單列或 Android 手機。接著，客戶端可以從瀏覽器、VS Code 或 OpenCode 連線至它。

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="每月 npm 下載次數"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute 與 cheaperinference/omniroute 的 Docker 下載總數"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub 發行資產下載次數"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX 上的 OmniCopilot 版本"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG 下載次數"/></a>
</p>

### 執行伺服器

<table>
  <tr><th align="left">平台</th><th align="left">安裝</th><th align="left">備註</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows、macOS 與 Linux。Node.js <code>&gt;=22.22.2 &lt;23</code> 或 <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> 與 <code>linux/arm64</code>。較早的映像檔與 <code>next</code> 頻道仍使用 <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> 或 Quadlet</td><td align="left">已準備好的單元檔位於 <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>無頭伺服器 / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">僅提供 API，關閉儀表板。強化版 Compose 套件位於 <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>桌面應用程式 (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">從 Releases 下載</a></td><td align="left">Windows <code>.exe</code>、macOS <code>.dmg</code>（Intel 與 Apple Silicon）、Linux <code>.AppImage</code> 與 <code>.deb</code>（x64 與 arm64）</td></tr>
  <tr><td align="left" nowrap><b>從 CLI 使用系統匣</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS、Windows 與圖形化 Linux。系統匣選單會開啟儀表板與記錄、切換自動啟動，以及停止伺服器</td></tr>
  <tr><td align="left" nowrap><b>macOS 選單列 (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">社群應用程式。監控伺服器並自動更新。Apple Silicon、macOS 13+。<a href="#omniroutetray">以下詳述</a></td></tr>
  <tr><td align="left" nowrap><b>Linux 系統匣（omniroute-tray-linux）</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">從其儲存庫安裝</a></td><td align="left">社群應用程式。KDE Plasma 6 小工具，另提供適用於 GNOME、XFCE 和平鋪式視窗管理員的 Qt 系統匣。監督伺服器並顯示配額與記錄。其作者已在 KDE Plasma 6 上完成測試</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">不需要 root。需要 Node 22.x 或 24.x+，以及原生模組所需的建置工具。停用電池最佳化以維持執行</td></tr>
  <tr><td align="left" nowrap><b>從原始碼</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">修改程式並參與貢獻</td></tr>
</table>

> [!NOTE]
> **Node.js 是受支援的執行環境。** 盡力提供的相容性路徑可讓 `bun install -g omniroute` 在 `bun:sqlite` 上啟動，但不保證提供相同程度的支援。

### 連線至執行中的伺服器

<table>
  <tr><th align="left">客戶端</th><th align="left">方式</th><th align="left">備註</th></tr>
  <tr><td align="left" nowrap><b>瀏覽器 / PWA</b></td><td align="left" nowrap>開啟儀表板 →「新增至主畫面」/「安裝應用程式」</td><td align="left">Android、iOS 與桌面版 Chrome/Edge。以全螢幕執行並快取靜態資產；伺服器必須持續可連線才能進行路由</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>安裝 <b>OmniCopilot</b> 擴充功能</td><td align="left">OmniRoute 模型會出現在原生 Copilot Chat 選擇器中。<a href="#omnicopilot">以下詳述</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> 或 <code>@omniroute/opencode-provider</code></td><td align="left">為您的閘道寫入 OpenCode 提供者設定</td></tr>
</table>

### 發行方式概覽

收集日期：2026-12-23。

| 指標                             |       數量 | 範圍                                                                                          |
| -------------------------------- | ---------: | --------------------------------------------------------------------------------------------- |
| npm 近 30 天下載量               |   249,000+ | `omniroute`，收集日期前的 30 天                                                               |
| Docker 下載次數，兩個映像檔      | 2,688,000+ | `diegosouzapw/omniroute` and `cheaperinference/omniroute`, 自 2026 年 2 月起                  |
| 所有 GitHub 發行資產下載量       |   775,000+ | 安裝程式、更新資訊清單、原始碼封存檔、SBOM 和選用套件                                         |
| Discord 成員                     |      2,578 | 專案 Discord 伺服器的成員                                                                     |
| Telegram 成員                    |      2,414 | 專案 Telegram 群組的成員                                                                      |
| WhatsApp 追蹤者                  |        379 | 專案 WhatsApp 頻道的追蹤者                                                                    |
| npm 自首次發布以來的下載量       | 1,450,000+ | `omniroute`，2026 年 2 月 14 日 – 11 月 15 日                                                 |
| Docker 歷史映像拉取次數          |  2,167,893 | `diegosouzapw/omniroute`，2026 年 2 月 – 11 月 29 日                                          |
| Docker 組織映像拉取次數          |      7,906 | `cheaperinference/omniroute`，官方映像，2026 年 11 月 16 – 29 日                              |
| 桌面安裝程式下載量               |   201,000+ | 以 `.exe`、`.dmg`、`.AppImage` 或 `.deb` 結尾的發行資產，283 個版本，截至 2026 年 11 月 16 日 |
| OmniCopilot，VS Code Marketplace |    54,400+ | Marketplace 的 `install` 統計，截至 2026 年 12 月 2 日                                        |
| OmniCopilot，Open VSX            |    23,800+ | Open VSX 的 `downloadCount`，截至 2026 年 12 月 2 日                                          |
| OmniRouteTray DMG 下載量         |     1,600+ | 所有 `zoispag/omniroute-tray` 發行版本，截至 2026 年 11 月 16 日                              |

<sub>收集器每天更新前六列，其餘每列都是在 Scope 儲存格中標示日期的手動調查。下載、安裝和拉取次數並不代表不重複使用者，而成員和追蹤者則按頻道計算。每列都保留自己的範圍，因此各列不會相加。來源：npm 下載 API、Docker Hub API、GitHub Releases API、Discord、Telegram 和 WhatsApp 的成員數、Visual Studio Marketplace gallery API、Open VSX API。上方的徽章會即時更新。</sub>

<sub>指南：[Docker](docs/guides/DOCKER_GUIDE.md) · [無頭模式](../../guides/HEADLESS.md) · [桌面版](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [選單列工具列](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot：VS Code 原生 Copilot Chat 中的 OmniRoute

> 不會新增側邊欄，也不會新增聊天介面。OmniRoute 提供的每個聊天模型，都會出現在**你目前使用的 Copilot Chat 模型選擇器中**；Copilot 的代理程式模式、工具呼叫、MCP 伺服器和自訂指示，仍可在你選取的模型上正常運作。

安裝 **OmniCopilot**、啟動 OmniRoute 伺服器（此擴充功能預設使用 `http://localhost:20128`），然後開啟 Copilot Chat → 模型選擇器 → **管理模型…** → **OmniRoute**，並勾選你想要的模型。在編輯器中，你也可以開啟 **擴充功能** 檢視，搜尋 **「OmniRoute」**，然後按一下 **安裝**。

<table>
  <tr><th align="left">商店</th><th align="left">安裝</th><th align="left">編輯器</th><th align="right">快照，2026 年 12 月 2 日</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code 穩定版和 Insiders</td><td align="right">54,400+ 次安裝</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor、Windsurf、VSCodium、Theia、code-server、Gitpod、Antigravity、Kiro</td><td align="right">23,800+ 次下載</td></tr>
</table>

<sub>兩個商店目前的版本：<b>1.5.5</b>（發布於 2026 年 12 月 13 日）。Marketplace 安裝次數和 Open VSX 下載次數是不同的指標，不會相加。分支必須實作 VS Code 的 chat-provider API，模型才會顯示。</sub>

<table>
  <tr><th align="left">功能</th><th align="left">提供內容</th></tr>
  <tr><td align="left" nowrap><b>代理程式模式與工具呼叫</b></td><td align="left">在 VS Code 的原生語言模型提供者 API 上執行，因此 Copilot 的代理程式模式、工具、MCP 伺服器與指示都能照常運作。超過 64 個字元的 MCP 工具名稱會在傳輸時縮短，並還原</td></tr>
  <tr><td align="left" nowrap><b>視覺功能</b></td><td align="left">在 OmniRoute 目錄中標記為具備視覺功能的模型，可在聊天中接受圖片附件</td></tr>
  <tr><td align="left" nowrap><b>串流推理</b></td><td align="left">思考模型會在答案串流期間，於答案上方顯示其推理內容。在 VS Code 1.120+ 中，<b>思考強度</b>選單會傳送 <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>模型選擇器中的價格與組合</b></td><td align="left">每個模型都會顯示其價格與上下文視窗。OmniRoute 組合會以模型形式顯示，並列出其策略與步驟</td></tr>
  <tr><td align="left" nowrap><b>連線與使用量</b></td><td align="left">狀態列圓點、每日限制百分比，以及 Activity Bar 面板，顯示您的金鑰支出與提供者配額（需要 v3.8.50 或更新版本的 OmniRoute 伺服器）</td></tr>
  <tr><td align="left" nowrap><b>安全保存金鑰</b></td><td align="left">API 金鑰儲存在 VS Code SecretStorage（作業系統金鑰鏈）中，並繫結至其儲存所在的伺服器。可選擇為每個工作區設定金鑰</td></tr>
  <tr><td align="left" nowrap><b>程式設計 CLI</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> 會為 Codex CLI、Claude Code、Cline、Continue、Cursor、Aider、OpenCode 等工具寫入 OmniRoute 設定檔</td></tr>
  <tr><td align="left" nowrap><b>分頁中的儀表板</b></td><td align="left">若伺服器建置時使用了 <code>DASHBOARD_ALLOW_EMBED=vscode</code>，便會在編輯器分頁中開啟 OmniRoute 儀表板；否則會改用瀏覽器開啟</td></tr>
  <tr><td align="left" nowrap><b>42 種語言</b></td><td align="left">擴充功能介面會使用您的 VS Code 顯示語言</td></tr>
</table>

> [!NOTE]
> **需求。** OmniCopilot 需要 **VS Code 1.104+**。從 **VS Code 1.122** 起，提供者模型不需要 GitHub 登入或 Copilot 方案即可運作；較舊版本還需要已登入的 Copilot 方案。行內完成與以嵌入為基礎的功能不在提供者 API 範圍內，仍需要 GitHub Copilot。在 Copilot Business/Enterprise 上，管理員可以停用第三方模型提供者。上游使用量遵循各提供者自身的價格與配額。

<sub>原始碼、問題與版本發行：[cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot)（MIT）。設定、模型選擇器數量、儀表板分頁與疑難排解：[VS Code Copilot Chat 指南](docs/guides/VSCODE-COPILOT.md)。</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray：macOS 選單列中的 OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** 會從選單列持續執行 `omniroute serve`：它會啟動伺服器、讓伺服器在重新開機後持續運作，並就地更新，不需要一直開啟終端機。它使用 [Tauri v2](https://v2.tauri.app/) 建置，隨附自行簽署的 Node 24 執行環境與應用程式專屬的 OmniRoute 安裝，並共用您現有的 `~/.omniroute/` 設定與資料庫。

<table>
  <tr><th align="left">功能</th><th align="left">作用</th></tr>
  <tr><td align="left" nowrap><b>伺服器監督</b></td><td align="left">啟動 <code>omniroute serve</code>，或接管已在執行的執行個體；一鍵重新啟動</td></tr>
  <tr><td align="left" nowrap><b>閘道健康狀態</b></td><td align="left">在單一狀態列中顯示啟用中的提供者、p95 延遲、提示快取率與開啟中的斷路器</td></tr>
  <tr><td align="left" nowrap><b>配額</b></td><td align="left">顯示提供者配額列，以及 Claude 工作階段／每週限制與重設倒數，可顯示剩餘百分比或已使用百分比；可隱藏不需要的帳戶</td></tr>
  <tr><td align="left" nowrap><b>成本與趨勢</b></td><td align="left">以美元或權杖顯示 Today、Yesterday、1D、7D 或 30D 的支出，另附 30 天使用量迷你折線圖</td></tr>
  <tr><td align="left" nowrap><b>自動更新</b></td><td align="left">就地安裝新的 OmniRoute 版本：分階段安裝、原子交換，失敗時復原。也會標示較新的選單列應用程式版本</td></tr>
  <tr><td align="left" nowrap><b>診斷、記錄、儀表板</b></td><td align="left">透過連接埠連結提供一鍵診斷、伺服器記錄與儀表板</td></tr>
  <tr><td align="left" nowrap><b>僅選單列、登入時啟動</b></td><td align="left">不顯示 Dock 圖示；會跟隨目前的空間，包括全螢幕應用程式；可選擇在登入時啟動</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon，macOS 13 Ventura 或更新版本。截至 2026 年 11 月 16 日，最新版本為 <b>v0.1.22</b>；各版本合計 <b>1,600+ 次 DMG 下載</b>。偏好下載檔案？請從 <a href="https://github.com/zoispag/omniroute-tray/releases">版本發行</a>取得 <code>.dmg</code>；此建置為臨時簽署，因此請執行一次 <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code>（Homebrew 會為您完成此操作）。<br/>這是由 <a href="https://github.com/zoispag">@zoispag</a> 建立的社群專案（MIT），並非 OmniRoute 官方版本。</sub>

<br/>

<a id="private--local-first"></a>

## 私有且本機優先

<img src="../../diagrams/privacy-local.svg" width="100%" alt="私密且以本機優先 — OmniRoute 的閘道和控制平面會在您的電腦上執行。提示會傳送至針對每個請求所選取的上游提供者；OmniRoute 不會加入任何託管的提示處理中繼站，且遙測預設為停用；預設的更新和目錄檢查為唯讀。當設定 STORAGE_ENCRYPTION_KEY 時，憑證會使用 AES-256-GCM 進行靜態加密（CLI、啟動指令碼、Docker 映像和桌面應用程式會在首次執行時產生該金鑰）；若沒有該金鑰，憑證會以純文字儲存；控制項包括 API 金鑰範圍設定、IP 篩選、速率限制、提示注入防護、上游標頭清除、選擇性 PII 編輯、經清理的錯誤，以及本機 SQLite 稽核記錄。OmniRoute 採用 MIT 授權並可自行託管。"/>

<sub>📖 [授權](docs/architecture/AUTHZ_GUIDE.md) · [防護措施](docs/security/GUARDRAILS.md) · [合規性](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## 完整 CLI、MCP 與 A2A

> OmniRoute 隨附命令列用戶端，包含 **91 個頂層命令與命令群組**（計入子命令後共 754 個命令）、**具備 129 個工具與 34 個範圍的 MCP 伺服器**，以及 **具備 6 項技能的 A2A 代理程式**。指令碼、終端機與 AI 代理程式都能操作同一個閘道。

<a id="a-real-cli-not-just-start"></a>

### 真正的 CLI，而不只是 `start`

```bash
omniroute                 # 啟動閘道與儀表板（連接埠 20128）
omniroute setup           # 引導式首次執行精靈
omniroute repl            # 終端機中的互動式聊天（/model /combo /skill /memory）
omniroute chat "hello"    # 單次提示；也會讀取 --file 或 --stdin
omniroute doctor          # 檢查設定、資料庫、連接埠、Node 執行環境與原生相依項目
```

全域 `--output table|json|jsonl|csv` 旗標讓相同命令可用於指令碼與 CI。

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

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

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI 執行 omniroute providers list、omniroute combo list 和 omniroute health 並顯示範例資料的動畫終端機示範，背景輪播 91 個頂層命令與群組：providers、oauth、keys、combo、nodes、models、cache、compression、cost、usage、quota、health、resilience、telemetry、logs、audit、mcp、a2a、cloud、memory、skills、eval、doctor、repl、tunnel、backup、sync、webhooks、policy、pricing、translator、simulate 等。"/>

</div>

<a id="connect-an-agent"></a>

### 連線代理程式

代理程式或您自己的程式碼，可以透過以下任一介面來驅動路由、提供者、組合、快取、壓縮與記憶體。HTTP 路徑由閘道提供，預設位於 `http://localhost:20128`。

| 介面                     | 端點或命令                 | 用途                                                             |
| ------------------------ | -------------------------- | ---------------------------------------------------------------- |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop、Cursor 與其他本機 MCP 用戶端                     |
| MCP over Streamable HTTP | `/api/mcp/stream`          | 遠端 MCP 用戶端：129 個工具、34 個範圍，每次呼叫都會寫入稽核記錄 |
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

<a id="save-1595-tokens--automatically"></a>

## 自動節省 15–95% 的 Token

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### 運作方式 — 管線、架構與節省計算

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute 壓縮管線：一個說明性的 10,000-token 用戶端請求會通過 13 個可組合引擎 — Session-Dedup、CCR、Lite、RTK、Responses Tool Output、Headroom、Relevance、Caveman、Aggressive、LLMLingua-2、Ultra 和 OmniGlyph — 在文件所示的堆疊範例中，最終可以以約 1,080 個 token 傳送至提供者。結構化內容受到保留防護機制和逐步保真度閘門的保護；明確的有損或實驗模式可能會轉換符合條件的內容。"/>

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

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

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

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute 六步驟快速開始。使用 node --version 檢查 Node.js 是否為 22.x 中的 22.22.2 或更新版本，或為 24.x、25.x 或 26.x。執行 npm install -g omniroute，接著執行 omniroute。開啟位於 http://localhost:20128 的儀表板，設定密碼並連線提供者。在 API Keys 中建立 OmniRoute 金鑰，並在顯示時儲存。使用 model auto 向 /v1/chat/completions 傳送 POST。GET /v1/models 會列出金鑰可連線的項目。執行 omniroute configure codex 或 omniroute run claude --model auto，以連線你的程式設計工具。">

<sub>Node.js 版本範圍來自 <code>engines.node</code>（位於 <a href="../../../package.json">package.json</a>）。若未設定儀表板密碼，你將無法在設定期間新增提供者。手動設定工具：<a href="docs/guides/CLI-INTEGRATIONS.md">CLI 整合</a>。</sub>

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

<a id="more-install-methods--docker-source-pnpm-arch"></a>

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
`podman unshare`，並遵循[依拓撲而定的資料目錄指南](../../../contrib/podman/README.md#data-directory-permissions-by-topology)。

📖 [Podman 指南](../../../contrib/podman/README.md) — Compose 建置、Podman Machine，以及
Linux/systemd Quadlet 設定。

**本機開發**

在原始碼簽出的目錄中執行 `npm ci`，然後執行 `npm run setup:dev`。設定指令會
準備經審查的開發工具、檢查原生相依套件、建立或更新
`.env`，並安裝 Husky hooks。使用 `npm run dev` 啟動應用程式。

若要使用不含儀表板的無頭執行環境，請使用 Docker `base` 設定檔（如上所述）或
[Termux 指南](docs/guides/TERMUX_GUIDE.md)。CLI 和 Web 儀表板由同一個程序在同一個連接埠上提供服務，因此目前沒有獨立的 CLI 專用套件。

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute 實際運作情形

<a id="video-guides"></a>

## 影片指南

社群創作者已發布數千部關於 OmniRoute 的影片。請使用符合您需求的清單。

### 如果您想觀看他人進行設定

近期的操作示範。每個連結都已於 2026-11-16 對照 YouTube 的 oEmbed 端點進行檢查。

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| 創作者                                                            | 涵蓋內容                                                   | 發布日期   | 快照中的觀看次數 |
| ----------------------------------------------------------------- | ---------------------------------------------------------- | ---------- | ---------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | 為 Claude Code 安裝並設定搭配免費 LLM API 使用的 OmniRoute | 2026-11-04 |           55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | 將 Claude、GPT 和 Gemini 連接至 OmniRoute                  | 2026-10-23 |            1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | 透過 OmniRoute 執行 Hermes Agent（阿拉伯文）               | 2026-11-05 |           12,711 |

### 如果您想觀看觀看次數最多的影片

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

|   # | <img width="2000" height="0" alt=""> 創作者                                      | 平台           | 發布日期   | 已知觀看次數 |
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

創作者的標題與說明文字由其自行撰寫。有些內容承諾的功能超出 OmniRoute 的保證範圍；實際可用內容取決於提供者的配額與條款。

### 如果你想查看數據

| <img width="2000" height="0" alt=""> 平台 |    影片數 |   已知觀看次數 |
| ----------------------------------------- | --------: | -------------: |
| YouTube                                   |     2,547 |     17,527,377 |
| Instagram                                 |       680 |     18,210,203 |
| TikTok                                    |       838 |     13,668,846 |
| **總計**                                  | **4,065** | **49,406,426** |

2026-12-23 的快照：**4,065 部不重複影片**（YouTube 2,547 · TikTok 838 · Instagram 680）、**49,406,426 次已知觀看**、**2,505 個頻道與個人檔案**。重複項目會依標準 URL 合併，並保留最高計數；尚未有觀看次數的影片不列入計算。各平台的收集時間有所不同。

### 如果你製作了影片

**製作了關於 OmniRoute 的影片嗎？** 請開啟 [問題](https://github.com/cheaper-inference/OmniRoute/issues/new) 或 [討論](https://github.com/cheaper-inference/OmniRoute/discussions)，附上連結，我們會將其新增至此處。

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# 社群與協助

> 一站式取得所有資訊 — 關注維護者、與社群聊天，或開啟問題。

| 頻道                                     | 位置／方式                                                                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — 關注維護者             | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                        |
| 🐙 **GitHub** — 關注以取得發布資訊與技巧 | [@diegosouzapw](https://github.com/diegosouzapw)                                                                 |
| 💬 **Discord**                           | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                           |
| ✈️ **Telegram**                          | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                           |
| 🟢 **WhatsApp — 🌍 全球**                | [加入群組](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                      |
| 🟢 **WhatsApp — 🇧🇷 巴西**                | [加入群組](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                      |
| 🌍 **網站**                              | [omniroute.online](https://omniroute.online)                                                                     |
| 🌍 **🌍StHub OmniRoute 社群（免費）**    | [StHub 入口網站](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)          |
| 📦 **原始碼**                            | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                         |
| 🐛 **回報錯誤**                          | [開啟問題](https://github.com/cheaper-inference/OmniRoute/issues) — 附上 `npm run system-info` 的輸出            |
| 🤝 **參與貢獻**                          | [CONTRIBUTING.md](CONTRIBUTING.md) · [分支與發布模型](docs/ops/BRANCHING_MODEL.md) · 挑選一個 `good first issue` |
| 💚 **支持專案**                          | [支持方式 ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                  |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## 技術堆疊

如 `release/v3.8.56` 上的 [`package.json`](../../../package.json) 所宣告，OmniRoute 所採用的技術。

<table>
  <tr><th align="left">層級</th><th align="left">技術</th></tr>
  <tr><td nowrap><b>執行環境</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code>（22.x 從 22.22.2 起，以及 24.x 至 26.x）。Bun 1.4.5 僅固定用於執行少數建置指令碼及盡力而為的相容性路徑；不屬於支援的執行環境</td></tr>
  <tr><td nowrap><b>語言</b></td><td>應用程式與串流引擎（<code>src/</code> 和 <code>open-sse/</code>）使用 TypeScript 6；<code>omniroute</code> CLI 位於 <code>bin/</code>，使用 ES 模組 JavaScript</td></tr>
  <tr><td nowrap><b>框架</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4，搭配內嵌的 Keak CI UI Kit（<code>packages/ui-kit</code>）</td></tr>
  <tr><td nowrap><b>資料庫</b></td><td>透過 better-sqlite3 使用具 WAL 日誌功能的 SQLite，並具備驅動程式後備鏈 — <code>src/lib/db/</code> 中有 213 個模組、281 個遷移</td></tr>
  <tr><td nowrap><b>記憶體</b></td><td>SQLite FTS5 全文搜尋 + 具類型衰減的 int8 量化向量嵌入；可選用 Qdrant</td></tr>
  <tr><td nowrap><b>結構描述</b></td><td>Zod 4 — API 合約及 MCP 工具輸入／輸出驗證</td></tr>
  <tr><td nowrap><b>通訊協定</b></td><td>MCP（stdio / SSE / Streamable HTTP，129 個工具）+ A2A v0.3（JSON-RPC 2.0 + SSE），並具備 A2A v1.0 用戶端相容性</td></tr>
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

<a id="documentation"></a>

## 文件

以下列出 [`docs/`](docs/) 中所有不屬於翻譯內容的 Markdown 檔案，以及儲存庫其他位置的文件（貢獻指南、變更日誌、套件 README、OpenAPI 檔案）。可搜尋的索引是 [`docs/README.md`](../../README.md)。66 種語言的翻譯位於 [`docs/i18n/`](../README.md)。

| 如果您……                        | <img width="2000" height="0" alt=""> 先閱讀        | 接著瀏覽                       |
| ------------------------------- | -------------------------------------------------- | ------------------------------ |
| 初次使用 OmniRoute              | [文件索引](../../README.md)                        | [13 份文件](#docs-start)       |
| 正在部署或操作伺服器            | [Docker 指南](docs/guides/DOCKER_GUIDE.md)         | [24 份文件](#docs-deploy)      |
| 想要控制要求的路由方式          | [Auto-Combo 引擎](docs/routing/AUTO-COMBO.md)      | [20 份文件](#docs-routing)     |
| 想要追蹤支出與配額              | [成本與支出追蹤](docs/guides/COST_TRACKING.md)     | [10 份文件](#docs-usage)       |
| 正在連接特定提供者              | [提供者參考](docs/reference/PROVIDER_REFERENCE.md) | [33 份文件](#docs-providers)   |
| 想要節省 token 或新增上下文     | [壓縮指南](docs/compression/COMPRESSION_GUIDE.md)  | [11 份文件](#docs-compression) |
| 使用程式碼工具或 omniroute CLI  | [CLI 整合](docs/guides/CLI-INTEGRATIONS.md)        | [17 份文件](#docs-cli)         |
| 正在針對 API 進行開發           | [API 參考](docs/reference/API_REFERENCE.md)        | [17 份文件](#docs-api)         |
| 想要擴充 OmniRoute 或監看其流量 | [外掛市集](docs/frameworks/PLUGIN_MARKETPLACE.md)  | [16 份文件](#docs-extend)      |
| 透過 Proxy 路由上游流量         | [Proxy 指南](docs/ops/PROXY_GUIDE.md)              | [6 份文件](#docs-network)      |
| 正在檢閱安全性                  | [安全性政策](SECURITY.md)                          | [17 份文件](#docs-security)    |
| 想要了解程式碼                  | [架構](docs/architecture/ARCHITECTURE.md)          | [10 份文件](#docs-internals)   |
| 想要貢獻                        | [貢獻指南](CONTRIBUTING.md)                        | [25 份文件](#docs-project)     |
| 正在尋找資產備註                | [旗幟圖示](../../assets/flags/README.md)           | [1 份文件](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### 如果您是 OmniRoute 的新使用者

安裝、連接第一個提供者並了解儀表板。主題：**開始使用**。

| 文件                                                          | <img width="2000" height="0" alt=""> 它能解答什麼問題   | 檔案                                       |
| ------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------ |
| [文件索引](../../README.md)                                   | 可瀏覽的完整文件集索引，依使用目的分組                  | `docs/README.md`                           |
| [快速入門指南](docs/getting-started/QUICK-START.md)           | 安裝、連接符合資格的提供者，並將 IDE 指向 OmniRoute     | `docs/getting-started/QUICK-START.md`      |
| [提供者指南](docs/getting-started/PROVIDERS-GUIDE.md)         | 什麼是提供者，以及如何將 AI 模型連接至 OmniRoute        | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [免費方案指南](docs/getting-started/FREE-TIERS-GUIDE.md)      | 提供者的免費存取如何運作，以及如何負責任地加以組合      | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo 指南](docs/getting-started/AUTO-COMBO-GUIDE.md)   | 讓 OmniRoute 為每個要求選擇模型的入門介紹               | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie 提供者](docs/getting-started/WEB-COOKIE-GUIDE.md) | 透過現有的瀏覽器工作階段使用 AI 服務，而非使用 API 金鑰 | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [自行代管指南](../../getting-started/SELF_HOST_GUIDE.md)      | 使用 Docker Compose 在五分鐘內完成自行代管部署          | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [使用者指南](docs/guides/USER_GUIDE.md)                       | 提供者、組合、CLI 整合與部署                            | `docs/guides/USER_GUIDE.md`                |
| [設定指南](docs/guides/SETUP_GUIDE.md)                        | 所有安裝方法、CLI 工具設定、MCP/A2A 設定與逾時調整      | `docs/guides/SETUP_GUIDE.md`               |
| [功能展示](docs/guides/FEATURES.md)                           | 儀表板每個區段的視覺導覽                                | `docs/guides/FEATURES.md`                  |
| [層級](docs/guides/TIERS.md)                                  | 提供者如何分為三個經濟層級以進行路由                    | `docs/guides/TIERS.md`                     |
| [疑難排解](docs/guides/TROUBLESHOOTING.md)                    | 常見問題及其修正方式，包括安裝警告                      | `docs/guides/TROUBLESHOOTING.md`           |
| [解除安裝指南](docs/guides/UNINSTALL.md)                      | 針對每種安裝方法進行完整移除                            | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### 如果您正在部署或操作伺服器

在筆記型電腦、VPS、容器平台或手機上執行 OmniRoute，並進行設定。主題：**安裝、部署與設定**。

| <img width="2000" height="0" alt=""> 文件                   | 可解答的問題                                             | 檔案                                      |
| ----------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------- |
| [Docker 指南](docs/guides/DOCKER_GUIDE.md)                  | Docker 執行、Compose 設定檔、Caddy HTTPS、通道與映像標籤 | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman 指南](../../../contrib/podman/README.md)            | Podman compose 與 Quadlet systemd 整合、SELinux 注意事項 | `contrib/podman/README.md`                |
| [無頭 Linux VPS 套件](../../../contrib/vps/README.md)       | 在 Linux VPS 上執行已發布的伺服器映像，不使用桌面環境    | `contrib/vps/README.md`                   |
| [Windows 輔助工具](../../../contrib/windows/README.md)      | 從 Windows 原始碼簽出目錄中以雙擊指令碼執行 OmniRoute    | `contrib/windows/README.md`               |
| [VM 部署](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare 的端到端部署                     | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io 部署](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | 使用持久化儲存部署至 Fly.io                              | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes 部署](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | k3s 和 k8s 的 Kustomize 覆寫，以及 Helm 圖表             | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [無頭模式](../../guides/HEADLESS.md)                        | 僅執行 `/v1/*` Proxy，不啟用儀表板                       | `docs/guides/HEADLESS.md`                 |
| [Electron 桌面版指南](docs/guides/ELECTRON_GUIDE.md)        | 適用於 Windows、macOS 和 Linux 的桌面應用程式            | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron 應用程式原始碼](../../../electron/README.md)      | 桌面包裝程式的建置與封裝方式                             | `electron/README.md`                      |
| [Termux 指南](docs/guides/TERMUX_GUIDE.md)                  | 在 Android 上將 OmniRoute 作為無頭伺服器執行             | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA 指南](docs/guides/PWA_GUIDE.md)                        | 將儀表板安裝為漸進式網頁應用程式                         | `docs/guides/PWA_GUIDE.md`                |
| [本機 Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md) | 在 Docker 中執行 OmniRoute，並使用主機上執行的 Ollama    | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)  | 使用 Docker Model Runner 作為本機提供者                  | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [瀏覽器登入容器](../../../docker/vnc-browser/README.md)     | 為需要互動式網頁登入的提供者提供隔離的瀏覽器             | `docker/vnc-browser/README.md`            |
| [遠端模式](docs/guides/REMOTE-MODE.md)                      | 使用具有限定範圍權杖的本機 CLI 操控遠端 OmniRoute        | `docs/guides/REMOTE-MODE.md`              |
| [通道指南](docs/ops/TUNNELS_GUIDE.md)                       | 透過通道將本機伺服器公開至網際網路                       | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis 生產環境設定](docs/ops/REDIS_PRODUCTION_CONFIG.md)   | 用於快取、親和性與多執行個體設定的選用 Redis             | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [資料庫指南](docs/ops/DATABASE_GUIDE.md)                    | 結構描述、遷移與資料庫操作                               | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite 執行階段](docs/ops/SQLITE_RUNTIME.md)               | 啟動時解析 SQLite 驅動程式的方式                         | `docs/ops/SQLITE_RUNTIME.md`              |
| [環境變數](docs/reference/ENVIRONMENT.md)                   | 所有 `.env` 變數及其預設值                               | `docs/reference/ENVIRONMENT.md`           |
| [功能旗標](docs/reference/FEATURE_FLAGS.md)                 | 執行階段切換選項及其變更方式                             | `docs/reference/FEATURE_FLAGS.md`         |
| [管理驗證](docs/guides/MANAGEMENT-AUTH.md)                  | 可授權管理路由的四種認證憑證族群                         | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n 指南](docs/guides/I18N.md)                            | 支援 67 種語言、翻譯工作流程與 RTL                       | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### 如果您想控制要求的路由方式

組合、策略、備援與三種復原機制。主題：**路由、組合與復原能力**。

| <img width="2000" height="0" alt=""> 文件                              | 可回答的問題                                               | 檔案                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------- |
| [自動組合引擎](docs/routing/AUTO-COMBO.md)                             | 評分因素、策略、模式套件與自我修復                         | `docs/routing/AUTO-COMBO.md`                    |
| [訂閱優先路由](docs/routing/SUBSCRIPTION_LADDER.md)                    | 在付費連線之前優先使用方案內含的連線                       | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                   | 拒絕任何無法驗證為免費的目標                               | `docs/routing/STRICT_ZERO_COST.md`              |
| [配額共享引擎](docs/routing/QUOTA_SHARE.md)                            | 將共享帳戶的時間型配額分配至各金鑰                         | `docs/routing/QUOTA_SHARE.md`                   |
| [API 金鑰連線偏好設定](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | 將每個專案路由至其專屬的主要帳戶，並提供備援               | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [模型公開允許／拒絕清單](docs/routing/MODEL_EXPOSURE_LIST.md)          | 管理 `/v1/models` 宣告可用的模型                           | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [模型智慧](../../routing/MODEL_INTELLIGENCE.md)                        | 路由使用的群眾協作 ELO 品質訊號                            | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [推理路由](docs/routing/REASONING_ROUTING.md)                          | 根據推理需求進行路由的規則                                 | `docs/routing/REASONING_ROUTING.md`             |
| [推理重播](docs/routing/REASONING_REPLAY.md)                           | 將推理內容重播給後續回合要求該內容的提供者                 | `docs/routing/REASONING_REPLAY.md`              |
| [確定性路由](../../routing/DETERMINISTIC_ROUTING.md)                   | 自行託管入口使用的確定性策略                               | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [自行託管的 OpenAI 入口](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)    | 將 `/v1/chat/completions` 路由至您自己的 OpenAI 相容伺服器 | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [有效的空回合](../../routing/EMPTY_TURNS.md)                           | 如何保留沒有可見文字的助理回合                             | `docs/routing/EMPTY_TURNS.md`                   |
| [混沌模式](docs/guides/CHAOS-MODE.md)                                  | 同時將一項工作傳送給數個提供者                             | `docs/guides/CHAOS-MODE.md`                     |
| [思考預算](docs/guides/THINKING_BUDGET.md)                             | 在傳送至提供者的過程中重寫用戶端的思考與推理參數           | `docs/guides/THINKING_BUDGET.md`                |
| [復原能力指南](docs/architecture/RESILIENCE_GUIDE.md)                  | 斷路器、連線冷卻與模型鎖定                                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [自適應路由](docs/architecture/ADAPTIVE_ROUTING.md)                    | 路由事件、品質回饋與可解釋性                               | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [准入通道](docs/architecture/admission-lanes.md)                       | 兩套通道系統、各自的閘門以及回報位置                       | `docs/architecture/admission-lanes.md`          |
| [路由原則](docs/OMNIROUTE_ROUTING_POLICY.md)                           | 配置、健康狀態、配額與延遲規則的套用順序                   | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [提供者故障轉移](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                  | 在決定重試之前如何分類故障                                 | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [配置交接](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                       | 配置與提供者配額的區別                                     | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### 如果您想追蹤支出與配額

成本估算、配額追蹤、團隊預算與免費方案資料。主題：**使用量、配額與成本**。

| <img width="2000" height="0" alt=""> 文件                  | 回答的問題                                               | 檔案                                       |
| ---------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------ |
| [成本與支出追蹤](docs/guides/COST_TRACKING.md)             | 如何估算、記錄及報告請求成本                             | `docs/guides/COST_TRACKING.md`             |
| [用量、配額與支出](docs/guides/USAGE_QUOTA_GUIDE.md)       | 用量分析、配額卡片及每個金鑰的限制                       | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [團隊成本中心](../../guides/TEAM_COST_CENTERS.md)          | 將金鑰分組至同一個計費擁有者，並共用預算                 | `docs/guides/TEAM_COST_CENTERS.md`         |
| [金鑰範本](../../guides/KEY-TEMPLATES.md)                  | 可重複使用、不含密密的 API 金鑰設定快照                  | `docs/guides/KEY-TEMPLATES.md`             |
| [快取輸入報告](../../ops/CACHED_INPUT_REPORTING.md)        | 快取讀取權杖如何顯示於分析資料中                         | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [配額遙測](docs/OMNIROUTE_QUOTA_TELEMETRY.md)              | 提供者配額遙測與帳務記錄的差異                           | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [免費層級與免費權杖預算](docs/reference/FREE_TIERS.md)     | 34 個已公布配額的資源池，以及 369 個可免費存取的目錄項目 | `docs/reference/FREE_TIERS.md`             |
| [免費提供者排名](docs/guides/FREE_PROVIDER_RANKINGS.md)    | 免費提供者的 Arena ELO 排名與實際流量可靠性              | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [監控與可觀測性](docs/ops/MONITORING_GUIDE.md)             | 健康狀態端點、指標與日誌                                 | `docs/ops/MONITORING_GUIDE.md`             |
| [監控與成本導覽](docs/architecture/MONITORING_SECTIONS.md) | 監控與成本頁面的結構                                     | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### 如果您要連線至特定提供者

提供者目錄，以及針對需要特殊設定之提供者的指南。主題：**提供者**。

| <img width="2000" height="0" alt=""> 文件                                        | 說明內容                                                        | 檔案                                               |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                       | 每個已註冊 provider 的產生式目錄                                | `docs/reference/PROVIDER_REFERENCE.md`             |
| [已移除的 provider](docs/reference/REMOVED_PROVIDERS.md)                         | 應其運營方要求移除的 provider                                   | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | JSON 安全的 provider 功能清單                                   | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | 透過 Claude Code 帳戶提供 Claude 模型                           | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | 使用 `claude setup-token` token 進行連線                        | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | 透過已驗證的 claude.ai 工作階段傳送 OpenAI 格式的請求           | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | 透過 ChatGPT Web 中介 Codex Responses 回合                      | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web persistent CDP profile](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | 重複使用持久化的 Chrome DevTools 設定檔                         | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | 透過 OmniRoute 使用 OpenAI Codex 的兩種方式                     | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | 實驗性的 Copilot provider 及其政策注意事項                      | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | 透過 Microsoft 365 Copilot 傳送 OpenAI 格式的請求               | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key and CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)               | 無需 IDE 工作階段即可將 Cursor 置於 OmniRoute 後方              | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                              | OmniRoute 在容器中執行時的 Cursor provider 設定                 | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image generation](docs/providers/CURSOR_IMAGE.md)                        | 在 `/v1/images/generations` 上使用 Cursor 方案產生圖片          | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                    | OmniRoute 在容器中執行時匯入 Zed 帳戶                           | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                  | 連線 Google One AI (Antigravity) 帳戶                           | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro setup](docs/guides/KIRO_SETUP.md)                                          | 新增 Kiro（AWS 託管的程式設計助理）帳戶                         | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | 設定 AgentRouter Anthropic 相容的中繼服務                       | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba and Qwen families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba 和 Qwen provider 系列的拆分方式                         | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | 透過 ChatPlayground 的 Azure、LMSYS 和 Perplexity 端點進行路由  | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | 外部託管的 OpenAI 相容閘道                                      | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | 透過託管的 MiniMax 訂閱閘道路由聊天                             | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate and Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                | 從 Free-LLM 目錄新增的聊天 provider                             | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth media](../../providers/grok-cli-media.md)                      | 透過 Grok Build 連線處理圖片、影片和語音                        | `docs/providers/grok-cli-media.md`                 |
| [Grok image generation](../../guides/GROK_IMAGES.md)                             | 在 `/v1/images/generations` 上使用 Grok 產生圖片                | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode image input](../../ops/ZCODE_IMAGES.md)                                   | ZCode 執行器的原生圖片區塊                                      | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | 透過 OmniRoute 的 Anthropic 端點執行實際的 Claude Code 執行環境 | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal 原生 API](../../integrations/FAL_NATIVE.md)                                 | 選擇性啟用 fal 多模態模型 API                                   | `docs/integrations/FAL_NATIVE.md`                  |
| [自訂 JSON API 節點](docs/guides/CUSTOM_JSON_API.md)                             | 連接不使用 OpenAI 格式的 JSON 端點                              | `docs/guides/CUSTOM_JSON_API.md`                   |
| [從 CSV 或 JSON 匯入提供者](docs/providers/CSV-IMPORT.md)                        | 從單一檔案建立多個 API 金鑰連線                                 | `docs/providers/CSV-IMPORT.md`                     |
| [瀏覽器工作階段同步擴充功能](../../guides/SESSION-SYNC-EXTENSION.md)             | 讓 Web 提供者工作階段保持同步                                   | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [工作階段同步擴充功能原始碼](../../../contrib/session-sync/README.md)            | 可同步工作階段 Cookie 的 Chrome 擴充功能與迴路橋接器            | `contrib/session-sync/README.md`                   |
| [驗證自訂模型](../../guides/MODEL-VALIDATION.md)                                 | 新增模型前執行 `omniroute models test-add`                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### 如果您想節省 Token 或新增內容

提示壓縮引擎、內容來源與持久記憶體。主題：**壓縮、內容與記憶體**。

| <img width="2000" height="0" alt=""> 文件                      | 可回答的問題                              | 檔案                                             |
| -------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------ |
| [壓縮指南](docs/compression/COMPRESSION_GUIDE.md)              | 模式、觸發條件與主動式壓縮管線            | `docs/compression/COMPRESSION_GUIDE.md`          |
| [壓縮引擎](docs/compression/COMPRESSION_ENGINES.md)            | 引擎契約、堆疊式管線與儀表板/API/MCP 介面 | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK 壓縮](docs/compression/RTK_COMPRESSION.md)                | 命令輸出壓縮、篩選器與原始輸出復原        | `docs/compression/RTK_COMPRESSION.md`            |
| [壓縮規則格式](docs/compression/COMPRESSION_RULES_FORMAT.md)   | Caveman 與 RTK 的 JSON 規則套件結構描述   | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [壓縮語言套件](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | 語言偵測與 Caveman 規則套件撰寫           | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [擴充壓縮功能](docs/compression/EXTENDING_COMPRESSION.md)      | 將您自己的引擎或步驟新增至管線            | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [委派內容編輯](docs/compression/CONTEXT_EDITING.md)            | 委派給 Anthropic、僅限 Claude 的內容管理  | `docs/compression/CONTEXT_EDITING.md`            |
| [記憶體](docs/frameworks/MEMORY.md)                            | 使用 FTS5 與向量的持久對話記憶體          | `docs/frameworks/MEMORY.md`                      |
| [本機語料庫內容](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)      | 將一個核准的文字檔案目錄公開為內容        | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion 內容](docs/frameworks/NOTION_CONTEXT.md)               | 將 Notion 工作區用作內容來源              | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian 內容](docs/frameworks/OBSIDIAN_CONTEXT.md)           | 將 Obsidian 保存庫用作內容來源            | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### 如果您使用程式碼工具或 omniroute CLI

設定程式碼 CLI 與編輯器，並使用 `omniroute` 命令。主題：**CLI 工具與程式碼代理**。

| <img width="2000" height="0" alt=""> 文件                                   | 回答的問題                                          | 檔案                                          |
| --------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------- |
| [CLI 整合](docs/guides/CLI-INTEGRATIONS.md)                                 | 每個支援工具的 `setup-*`、`configure` 和 `run`      | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI 工具參考](docs/reference/CLI-TOOLS.md)                                 | 適用於程式碼 CLI 和編輯器的各工具設定備註           | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code 設定](docs/guides/CLAUDE-CODE-CONFIGURATION.md)                | 將 Claude Code 指向本機或遠端 OmniRoute             | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI 設定](docs/guides/CODEX-CLI-CONFIGURATION.md)                    | 使用 Codex CLI，並以 OmniRoute 作為其後端           | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode 整合](docs/frameworks/OPENCODE.md)                                | OpenCode 如何讀取 OmniRoute 的目錄                  | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 外掛程式](docs/guides/OPENCODE-V2-PLUGIN.md)                   | 安裝並設定 `@omniroute/opencode-plugin-v2`          | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 套件](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 外掛程式的套件 README                   | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin 套件](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 外掛程式的套件 README                   | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider 套件](../../../@omniroute/opencode-provider/README.md)   | OpenCode 的舊版設定產生器                           | `@omniroute/opencode-provider/README.md`      |
| [OpenCode 工作階段識別](../../reference/OPENCODE-SESSION-IDENTITY.md)       | OpenCode 對話 ID 如何在多個回合間持續保留           | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)         | VS Code 原生 Copilot Chat 選擇器中的 OmniRoute 模型 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI 伴侶](../../guides/CLI-COMPANION.md)                                   | 僅供複製的 CLI 儀表板伴侶                           | `docs/guides/CLI-COMPANION.md`                |
| [CLI 模型目錄](../../guides/CLI-MANUAL-MODELS.md)                           | 從 CLI 讀取目錄並管理手動模型中繼資料               | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI 啟動合約](docs/guides/CLI-LAUNCH-CONTRACTS.md)                         | CLI ID、啟動和設定的共用資訊清單                    | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI 冒煙測試](../../guides/CLI-SMOKE-TESTS.md)                             | 已安裝程式碼 CLI 的隔離測試工具                     | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI 設定預覽](../../security/CLI-CONFIGURATION.md)                         | 設定預覽和寫入的授權方式                            | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID 權杖](docs/security/CLI_TOKEN.md)                           | CLI 命令如何向本機管理 API 進行驗證                 | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### 如果您正在針對 API 進行建置

HTTP API、OpenAPI、MCP、A2A、ACP 和雲端代理程式。主題：**API 與代理程式協定**。

| <img width="2000" height="0" alt=""> 文件                      | 可回答的問題                                       | 檔案                                       |
| -------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| [API 參考](docs/reference/API_REFERENCE.md)                    | 公開的 `/v1` 介面與最常用的管理端點                | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI 規格](../../openapi.yaml)                             | 可由機器讀取的 OpenAPI 3.1 規格                    | `docs/openapi.yaml`                        |
| [OpenAI 相容性](../../reference/OPENAI_COMPATIBILITY.md)       | `/v1` 下採用 OpenAI 形狀的用戶端 API               | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings 操作手冊](docs/reference/EMBEDDINGS.md)            | `POST /v1/embeddings` 的操作人員注意事項           | `docs/reference/EMBEDDINGS.md`             |
| [快速入門程式碼範例](../../../examples/quickstart/README.md)   | 可複製貼上的 Python、Node.js、PHP 與 cURL 指令碼   | `examples/quickstart/README.md`            |
| [Relay 後端策略](docs/reference/RELAY_BACKEND_STRATEGY.md)     | `/api/v1/relay/chat/completions` 的三種 relay 模式 | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay 疑難排解](docs/reference/RELAY_TROUBLESHOOTING.md)      | Vercel、Deno 與 Cloudflare relay 問題              | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server 指南](docs/frameworks/MCP-SERVER.md)               | 安裝、傳輸方式與 129 個工具的參考                  | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](../../../open-sse/mcp-server/README.md)    | MCP 工具、IDE 設定、Python/TS/Go 用戶端            | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)         | 文件轉 Markdown 的 MCP Server 整合                 | `docs/integrations/MARKITDOWN_MCP.md`      |
| [整合索引](../../integrations/README.md)                       | 與 OmniRoute 整合的外部服務與工具                  | `docs/integrations/README.md`              |
| [A2A Server 指南](docs/frameworks/A2A-SERVER.md)               | Agent card、工作、技能與串流                       | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)            | JSON-RPC 2.0 通訊協定、技能與工作管理              | `src/lib/a2a/README.md`                    |
| [Agent 通訊協定指南](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | 何時使用 A2A、ACP 或雲端代理                       | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                  | Agent Client Protocol 登錄表與 CLI 啟動器          | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                 | 協調 Codex Cloud、Cursor、Devin 與 Jules           | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                  | 透過 OmniRoute 重新路由 IDE 代理程式的 HTTPS 流量  | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### 如果您想擴充 OmniRoute 或監看其流量

外掛程式、技能、嵌入式服務、webhook、匯出功能與工作室。主題：**擴充與觀察**。

| <img width="2000" height="0" alt=""> 文件                               | 說明內容                                            | 檔案                                     |
| ----------------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)             | 自包含的伺服器外掛程式及其安裝方式                  | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                         | 使用 `omniroute-cmd-*` 外掛程式擴充 `omniroute` CLI | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | 外掛程式 API 參考                                   | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plugin example](../../../examples/plugins/langfuse/README.md) | 為每個路由完成請求發出 Langfuse 追蹤資訊            | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                           | 提供模型與操作人員使用的可重複使用功能              | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)                 | 教導代理程式使用 OmniRoute 的 SKILL.md 檔案         | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)               | OmniRoute 安裝並監督的伴隨工具                      | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)                 | 原生、Bifrost、CLIProxy 及其他後端的契約            | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | 平台事件上的 HTTP Webhook                           | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                             | 將呼叫記錄持續匯出至分析資料儲存區                  | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | 路由與模型品質的基準測試                            | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)               | 具備 LLM 感知能力的 HTTPS 流量偵錯工具              | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | 儀表板遊樂場                                        | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | 在單一工作室中提供網頁搜尋與擷取服務                | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | 可選擇啟用且經簽署的免費模型目錄覆蓋層              | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                         | 本機 XP、連續紀錄與排行榜                           | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### 如果您透過 Proxy 路由上游流量

輸出 Proxy、Proxy 集區與出口控制。主題：**Proxy 與網路**。

| <img width="2000" height="0" alt=""> 文件                            | 說明內容                                   | 檔案                                 |
| -------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | 用於上游流量的 HTTP、HTTPS 與 SOCKS5 Proxy | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | 一次貼上多個具名 Proxy                     | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | 每個 Proxy 的上傳與下載 payload 計數器     | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | 從訂閱產生本機核心設定                     | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | 精選的免費 Proxy 集區及其 API              | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | 強制每個 Proxy 使用 IPv4 或 IPv6           | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### 如果您正在檢閱安全性

驗證、護欄、強化與供應鏈。主題：**安全性與合規性**。

| <img width="2000" height="0" alt=""> 文件                   | 回答的問題                                 | 檔案                                      |
| ----------------------------------------------------------- | ------------------------------------------ | ----------------------------------------- |
| [安全性政策](SECURITY.md)                                   | 漏洞回報與支援的版本                       | `SECURITY.md`                             |
| [防護措施](docs/security/GUARDRAILS.md)                     | PII、提示注入與模態防護措施                | `docs/security/GUARDRAILS.md`             |
| [推論驗證狀態](../../security/INFERENCE_AUTH_POSTURE.md)    | `/v1/models` 與推論端點如何受到管控        | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [授權指南](docs/architecture/AUTHZ_GUIDE.md)                | 路由感知、失敗關閉的授權管線               | `docs/architecture/AUTHZ_GUIDE.md`        |
| [路由防護層級](docs/security/ROUTE_GUARD_TIERS.md)          | 管理路由的三個防護層級                     | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                 | 用於用戶端 API 的 Microsoft Entra ID 權杖  | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                               | 哪些瀏覽器來源可以讀取回應                 | `docs/security/CORS.md`                   |
| [合規性與稽核](docs/security/COMPLIANCE.md)                 | 管理與提供者動作的稽核記錄                 | `docs/security/COMPLIANCE.md`             |
| [隱匿指南](docs/security/STEALTH_GUIDE.md)                  | TLS 與標頭指紋處理                         | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY 解密](docs/security/MITM-TPROXY-DECRYPT.md)    | 為忽略代理設定的 CLI 進行透明擷取          | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [封禁偵測](docs/security/BAN_DETECTION.md)                  | 從上游錯誤中偵測帳戶封禁                   | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)         | agentrouter 上游以關鍵字為基礎的內容篩選器 | `docs/security/AGENTROUTER_WAF.md`        |
| [錯誤清理](docs/security/ERROR_SANITIZATION.md)             | 避免在回應中包含堆疊追蹤                   | `docs/security/ERROR_SANITIZATION.md`     |
| [公開憑證](docs/security/PUBLIC_CREDS.md)                   | 公開上游 OAuth 值的嵌入方式                | `docs/security/PUBLIC_CREDS.md`           |
| [供應鏈](docs/security/SUPPLY_CHAIN.md)                     | npm 與 Docker 的來源與完整性管控           | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev 調查結果](docs/security/SOCKET_DEV_FINDINGS.md) | 維護者對供應鏈調查結果的聲明               | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS 安全性基準](../../security/LTS_SECURITY_BASELINE.md)   | v3.9.x LTS 系列的安全準備                  | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### 如果您想了解程式碼

系統的組成方式以及如何進行變更。主題：**架構與內部機制**。

| <img width="2000" height="0" alt=""> 文件                            | 回答的問題                         | 檔案                                                |
| -------------------------------------------------------------------- | ---------------------------------- | --------------------------------------------------- |
| [架構](docs/architecture/ARCHITECTURE.md)                            | 系統架構、資料流與內部機制         | `docs/architecture/ARCHITECTURE.md`                 |
| [程式碼庫文件](docs/architecture/CODEBASE_DOCUMENTATION.md)          | 儲存庫中現有內容的導覽             | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [儲存庫地圖](docs/architecture/REPOSITORY_MAP.md)                    | 程式碼各部分所在的位置             | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse 架構](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)            | 串流引擎工作區                     | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [修改情境](../../architecture/MODIFICATION_SCENARIOS.md)             | 常見變更的逐步操作方式             | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [設計系統](docs/architecture/DESIGN_SYSTEM.md)                       | 視覺識別與隨附的 UI 套件           | `docs/architecture/DESIGN_SYSTEM.md`                |
| [持久性邊界 ADR](docs/architecture/persistence-backend-boundary.md)  | `src/lib/db/` 背後可插拔的持久性層 | `docs/architecture/persistence-backend-boundary.md` |
| [叢集決策](docs/architecture/cluster-decisions.md)                   | 選用側車設定檔的提案               | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute 與替代方案](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | 與其他開放原始碼路由器的功能比較   | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [圖表](../../diagrams/README.md)                                     | Mermaid 原始檔與匯出的 SVG         | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### 如果您想參與貢獻

工作如何納入專案，以及如何建立發行版本。主題：**貢獻、品質與發行版本**。

| <img width="2000" height="0" alt=""> 文件                       | 說明內容                                | 檔案                                             |
| --------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------ |
| [貢獻指南](CONTRIBUTING.md)                                     | 開發環境設定與指南                      | `CONTRIBUTING.md`                                |
| [行為準則](CODE_OF_CONDUCT.md)                                  | 貢獻者公約                              | `CODE_OF_CONDUCT.md`                             |
| [變更記錄](CHANGELOG.md)                                        | 各版本的發行歷程                        | `CHANGELOG.md`                                   |
| [路線圖](../../../ROADMAP.md)                                   | v3.9.0 LTS 及後續版本的規劃里程碑       | `ROADMAP.md`                                     |
| [開發者環境](docs/DEVELOPER-ENVIRONMENT.md)                     | 開發期間本機 `.env` 行為與密碼          | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [貢獻黃金路徑](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)            | PR 的最小可靠開發迴圈                   | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [分支與發行模型](docs/ops/BRANCHING_MODEL.md)                   | PR 的目標位置，以及 `main` 和標籤的含義 | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree 隔離](../../ops/WORKTREE_ISOLATION.md)                | 每項任務各使用一個 worktree 與分支      | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [硬性規則](../../ops/HARD_RULES_DETAIL.md)                      | 專案硬性規則的完整內容與理由            | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main 的分支保護](docs/ops/BRANCH_PROTECTION_MAIN.md)           | 必要的保護設定                          | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                           | 專案自有的合併佇列                      | `docs/ops/OMNI_QUEUE.md`                         |
| [合併列車操作手冊](docs/ops/MERGE_TRAIN.md)                     | 合併佇列與手動合併列車程序              | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay 整合佇列](../../ops/RELAY_INTEGRATION_QUEUE.md)          | 預組合整合的選擇性加入佇列規則          | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [品質閘門](docs/architecture/QUALITY_GATES.md)                  | 每個 CI 品質閘門                        | `docs/architecture/QUALITY_GATES.md`             |
| [品質閘門操作手冊](docs/ops/QUALITY_GATE_PLAYBOOK.md)           | 閘門系統的評估與複製指南                | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [品質證據合約](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | 發行驗收報告的版本化格式                | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [涵蓋率計畫](docs/ops/COVERAGE_PLAN.md)                         | 測試涵蓋率策略                          | `docs/ops/COVERAGE_PLAN.md`                      |
| [建置警告](../../ops/BUILD_WARNINGS.md)                         | 預期的建置警告與 Bun 疑難排解           | `docs/ops/BUILD_WARNINGS.md`                     |
| [發行檢查清單](docs/ops/RELEASE_CHECKLIST.md)                   | 發行前驗證步驟                          | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                      | 維持佇列與發行分支為綠燈                | `docs/ops/RELEASE_GREEN.md`                      |
| [發行策略](../../ops/RELEASE_STRATEGY.md)                       | LTS 軌道、頻道與標籤                    | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                 | 維護者在 v3.8.59 結束時的決策檢查清單   | `docs/ops/LTS_GO_NO_GO.md`                       |
| [效能基準](../../ops/PERF_BASELINE.md)                          | LTS 軌道可重現的效能基準                | `docs/ops/PERF_BASELINE.md`                      |
| [驗證套件](docs/ops/HOMOLOGATION.md)                            | 真實環境 E2E 驗證                       | `docs/ops/HOMOLOGATION.md`                       |
| [執行器機器作業](docs/ops/RUNNER_BOX.md)                        | 自託管 CI 執行器作業                    | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### 如果您正在尋找資產說明

關於存放於 `docs/` 中的影像資產之說明。主題：**工作記錄**。

| 文件                                     | <img width="2000" height="0" alt=""> 說明內容 | 檔案                          |
| ---------------------------------------- | --------------------------------------------- | ----------------------------- |
| [旗幟圖示](../../assets/flags/README.md) | 語言選擇器使用的國旗                          | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# 頂尖貢獻者

> OmniRoute 由充滿熱情的開源社群共同塑造。這些人士做出了卓越的貢獻，直接影響了專案的品質、穩定性與觸及範圍。**謝謝你們。**

<a id="external-contributors-by-merged-pull-requests"></a>

### 依合併 pull request 統計的外部貢獻者

<table>
  <tr><th align="center">排名</th><th align="left">貢獻者</th><th align="center">已合併 PR</th><th align="right">~變更行數</th></tr>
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

<sub>統計於 2026-11-16 15:55:12 UTC 在 <code>release/v3.8.54</code> 上進行，並於 2026-11-17 00:12 UTC 重新檢查後續合併內容。分頁的 GitHub GraphQL 統計包含 10,685 個已合併 PR：其中 4,399 個由儲存庫擁有者提交、249 個由 Dependabot 提交、6 個由其他機器人／應用程式提交，以及 <b>來自 922 位不同貢獻者的 6,031 個外部 PR</b>。「變更行數」是 GitHub 的新增行數加刪除行數，於 2026-11-17 讀取此表所統計的每個 PR，並包含產生的檔案、鎖定檔、目錄、翻譯與文件；它代表變動量，而非作者撰寫的程式碼行數。此表的 2,716 個 PR 中，有 46 個回報的 GitHub 差異超過 500,000 行（例如 #13399，單一提供者的新增內容，就列出 2,347 個變更檔案），因此使上方的數個總數膨脹。排名相同者並列。</sub>

<a id="github-attributed-commits"></a>

### GitHub 計入的提交

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 個歸屬於 GitHub 的提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 個歸屬於 GitHub 的提交</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 個歸屬於 GitHub 的提交</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 個歸屬於 GitHub 的提交</sub>
    </td>
  </tr>
</table>

<sub>於 2026-11-17 00:12:50 UTC 重新檢查：GitHub 貢獻者 API 針對 <code>release/v3.8.54</code> 預設分支回報的歸屬於 GitHub 的提交。本 API 回傳了 944 個身分（430 位使用者、2 個機器人、512 個匿名身分）；此表格排除了維護者、機器人和匿名身分，並保留競賽並列名次。此表格不同於上方的已合併 PR 排名以及下方的 Git 中繼資料普查。</sub>

> 🙏 這些貢獻者所提供的功能、錯誤修正與基礎架構改進，是 OmniRoute 可靠且功能豐富的**核心要素**。每個提取要求、每個測試案例，以及每個 i18n 翻譯檔案都至關重要。開放原始碼是由像他們這樣的人共同建立的。

</div>

---

<br/>

<a id="sponsors"></a>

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

<a id="1200-contributors"></a>

## 1,200+ 位貢獻者

</div>

[![貢獻者](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>於 2026-11-17 在 <code>release/v3.8.54</code> 提交 <code>a9539085bd</code> 上完成稽核（13,520 次提交，完整歷史）：<b>1,317 個正規化的人類 Git 身分</b> — 其中 943 個以提交作者身分出現（包含維護者），另有 374 個僅出現在明確的 <code>Co-authored-by</code> 尾註中。此統計套用 <code>.mailmap</code>，不區分大小寫比對電子郵件地址，僅在數字形式與一般 GitHub noreply 地址編碼相同帳號名稱時合併，排除 138 個機器人／代理程式／服務／佔位身分，以及不是電子郵件地址的尾註值；不會僅因一般電子郵件地址的顯示名稱相同就將其合併。先前在 <code>1c7135e0fb</code> 的數字（1,074）是以僅包含該提交 12,041 次提交中 7,972 次提交的歷史記錄測量；在 <code>1c7135e0fb</code> 的完整歷史上重新執行此方法得到 1,235，因此自那時起的增加來自新貢獻者，而非較寬鬆的方法。上方圖片取自 GitHub Contributors API（944 個身分），顯示的頭像數量少於 Git 統計。</sub>

<a id="how-to-contribute"></a>

### 如何貢獻

1. Fork 儲存庫
2. 從**目前作用中的** `release/vX.Y.Z` 頂端分支（不是 `main`）— 請參閱[分支與發布模型](docs/ops/BRANCHING_MODEL.md)
3. 建立您的功能分支（`git checkout -b feat/amazing-feature`）
4. 提交您的變更（`git commit -m 'feat: add amazing feature'`）
5. 將變更推送至該分支（`git push origin feat/amazing-feature`）
6. 開啟 Pull Request，並將**基底 = 該 `release/vX.Y.Z` 分支**

詳細指南請參閱 [CONTRIBUTING.md](CONTRIBUTING.md)。

<a id="releasing-a-new-version"></a>

### 發布新版本

```bash
# 建立發布版本 — npm publish 會自動執行
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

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

<a id="acknowledgments"></a>

## 致謝

OmniRoute 站在巨人的肩膀上。它最初是 **[9router](https://github.com/decolua/9router)** 的分支，以及 Go 專案 **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** 的 TypeScript 移植版本——從那時起，以下每個子系統都受到某個率先完成該工作的開源專案啟發。每個專案都形塑了 OmniRoute 的一個具體部分。這是我們對所有這些專案的感謝。🙏

> ⭐ 星標數已於 2026 年 11 月 16 日透過 GitHub 的 REST API 驗證——請去為這些專案加上星標。數量是特定日期的精確快照，之後自然會變動。GrokBridge 當日在 HTTP 404；其致謝資訊仍予保留。

<a id="lineage--gateway"></a>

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

<a id="context--token-compression--engines"></a>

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

<a id="compact-formats-token-research--code-aware-tooling"></a>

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

<a id="memory--rag"></a>

### 記憶體與 RAG

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>通用記憶層——其以代理作為寫入／讀取邊界的模型，形塑了我們的記憶體架構。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>具備分層記憶體的有狀態代理——啟發了我們的 Context Control & Recovery (CCR) 分層模型。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>ProblemMap 對 16 種反覆出現的 RAG/LLM 失敗模式所建立的分類法——也是我們疑難排解指南中的共用詞彙。</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### 流量檢查、MITM 與透明代理

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>對 coding-assistant ↔ LLM 流量進行 MITM 攔截／分析，為早期 Traffic Inspector 需求提供了參考。四個先前衍生的模組——SSE 合併、對話正規化、秘密遮罩與標頭清理——已由根據公開通訊協定標準所建立的獨立、乾淨室實作取代。兩個主機傳遞介面（<code>passthrough.ts</code> 與 <code>_internal/bypass.cjs</code>）仍是 OmniRoute 內部的實作，並獨立分類；它們並未作為該替換工作的一部分而重寫。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>依程序進行透明代理路由——啟發了我們的防崩潰 MITM 拆除機制、socket 閒置逾時、<code>/proc</code> 程序歸屬判定與 TPROXY 擷取。</td></tr>
</table>

<a id="model-data-observability--ui"></a>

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

<a id="security"></a>

### 安全性

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>精選的安全預設函式庫清單，為我們的安全性選擇提供指引（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）。</td></tr>
</table>

<a id="complementary-tools"></a>

### 互補工具

<table>
  <tr><th align="left">專案</th><th align="center">⭐</th><th align="left">如何啟發 OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>啟發了請求去重、緊急零成本備援、可插拔的 Auto-Combo 策略與多語言意圖分類。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>其具備帳戶感知能力的模型重新映射、可執行檔路徑驗證與方案標籤行為，為 OmniRoute 的 Antigravity 執行環境提供了參考。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>其精簡的配額重設倒數格式，啟發了 OmniRoute 中相應的提供者限制顯示方式。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>其 ACP 整合啟發了 OmniRoute 自動偵測已安裝 CLI 代理的功能。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>識別出 Grok Build 配額介面；之後 OmniRoute 獨立驗證並修正了即時線路格式。</td></tr>
</table>

<a id="license"></a>

## 授權條款

MIT 授權條款 - 詳情請參閱 [LICENSE](../../../LICENSE)。

---

<div align="center">

**[⬆ 返回頂端](#omniroute--the-free-ai-gateway)** · 為開源 AI 社群用 ❤️ 打造。

<sub>由 <a href="https://github.com/diegosouzapw">Diego Souza</a> 建立 · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT License · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- 已啟用 GitHub 討論區，供社群問答使用 -->

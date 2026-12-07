# README (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Cổng AI miễn phí

**~ 11,8B\* mã thông báo miễn phí mỗi tháng. 431 nhà cung cấp, 74 nhà cung cấp được truy cập miễn phí. 300 mô hình miễn phí khác biệt. Một điểm cuối tương thích với OpenAI.**

OmniRoute đặt các cấp độ miễn phí của hàng chục nhà cung cấp AI sau một `/v1` API duy nhất, cùng với các khóa trả phí của bạn và bất kỳ điểm cuối tương thích OpenAI tùy chỉnh nào. Nó chọn một lộ trình cho mỗi yêu cầu và chuyển sang nhà cung cấp tiếp theo khi đạt đến giới hạn. Nó theo dõi mọi hạn ngạch để bạn biết còn lại những gì và việc nén nhanh chóng sẽ giúp mỗi hạn ngạch tồn tại lâu hơn. Khóa được mã hóa trên máy của bạn. Tất cả đều miễn phí và là nguồn mở.

[![npm version](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Bản phát hành mới nhất](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Stars](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Giấy phép: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · Danh mục miễn phí ngày nay có 343 hàng danh mục có quyền truy cập miễn phí và 33 nhóm có hạn ngạch được công bố

<sub>\* Tổng của mỗi hàng trong danh mục, bao gồm các ưu đãi đã kết thúc, cách tính danh mục cấp miễn phí. Tính từng hạn ngạch được chia sẻ một lần, hiện nay, một tài khoản trên mỗi nhà cung cấp đạt khoảng ~ 134 triệu mỗi tháng. [Cách chúng tôi đếm →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Tạo bởi [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11.8B\* Token miễn phí / Tháng trên các bậc miễn phí của bên thứ ba

</div>

> **Mọi thứ ở đây đều miễn phí. Không có tường phí.**<br/> ★ [Thích nó? Gắn dấu sao cho chúng tôi trên GitHub](https://github.com/cheaper-inference/OmniRoute)

Các danh mục khác tính phí từ US$ 19 một năm đến US$ 49 để truy cập dữ liệu trực tiếp trọn đời. Ở đây mọi thứ đều miễn phí. <sub> Giá được kiểm tra vào ngày 18-11-2026.</sub>

> **Mang theo tài khoản nhà cung cấp của riêng bạn.** Đây là các bậc miễn phí của bên thứ ba, không phải cấp mã thông báo từ OmniRoute. Đăng ký, nhận thông tin xác thực mà nhà cung cấp yêu cầu và kết nối những thông tin bạn có thể sử dụng. Mỗi nhà cung cấp đặt ra các giới hạn, tính khả dụng và điều khoản riêng.
>
> Việc xếp chồng các bậc miễn phí bằng tay có nghĩa là có hàng tá SDKs, hàng chục giới hạn tỷ lệ và không biết rõ bạn còn lại những gì. OmniRoute giữ 343 hàng danh mục với quyền truy cập miễn phí và tính toán con số thực từ 33 nhóm có hạn ngạch được công bố, mỗi nhóm dùng chung được tính một lần. Hạn ngạch chỉ mở sau khi kiểm tra danh tính khu vực (ngày nay, ModelScope) được hiển thị tách biệt, +~ 12 triệu sau xác minh danh tính khu vực và không bao giờ được thêm vào con số thực. Những gì còn lại hiển thị trên bảng điều khiển (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Tổng của mỗi hàng trong danh mục, bao gồm các ưu đãi đã kết thúc, cách tính danh mục cấp miễn phí. Tính từng hạn ngạch được chia sẻ một lần, hiện nay, một tài khoản trên mỗi nhà cung cấp đạt khoảng ~ 134 triệu mỗi tháng. [Cách chúng tôi đếm →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Tóm tắt hoạt hình của trang `/dashboard/free-tiers` trực tiếp. Cách tính từng số:** [docs/reference/FREE_TIERS.md#chúng ta đếm như thế nào](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> Danh mục <sub> được kiểm toán lần cuối vào ngày 2026-12-07. Các số liệu di chuyển theo cả hai cách. Nhà cung cấp kết thúc bậc miễn phí và số lượng thực giảm xuống. Một cái mới hạ cánh và nó leo lên. Chúng tôi xuất bản những gì danh mục tính toán, không bao giờ là trường hợp tốt nhất được làm tròn.</sub>

<br/>

<div align="center">

### Tham gia cộng đồng

**👋 Theo dõi người bảo trì — trước tiên hãy nhận nhà cung cấp, bản phát hành và mẹo mới:**

[![Theo dõi Diego trên LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Theo dõi @diegosouzapw trên GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Trang web](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Câu hỏi, mẹo của nhà cung cấp, lộ trình và hỗ trợ → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Kênh chính thức](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Cổng thông tin](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Sao](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Xếp hạng lịch sử sao](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub xếp hạng](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Cổng LLM nguồn mở](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## Gateway Không Ngừng Phát Triển

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="Lộ trình phát hành OmniRoute. Cửa sổ chuẩn bị: v3.8.50 đến v3.8.53 (registry, phân rã, chế độ không đầu) và v3.8.54 (hạ tầng phát hành, bản phát hành chuẩn bị cuối cùng). Cửa sổ xác thực, chỉ các bản sửa lỗi, tài liệu, bản dịch và cập nhật nhà cung cấp: v3.8.55 kiểm thử đặc tả và ranh giới, v3.8.56 canary và đường cơ sở hiệu năng, v3.8.57 rà soát bảo mật và tuân thủ, v3.8.58 chạy thử việc cắt bản 3.9.0, v3.8.59 đóng băng cuối cùng và GO/NO-GO. Sau đó là v3.9.0 LTS: dòng stable/v3, với v4 bắt đầu trên develop. Không có v3.8.60."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>nhà cung cấp</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>ID mô hình trò chuyện duy nhất</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>nhà cung cấp được gắn cờ có ưu đãi miễn phí</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>chiến lược định tuyến công khai</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Số lượng trò chuyện được đo trong v3.8.55 (ngày 5 tháng 12 năm 2026): 1,614 ID trên 3,335 cặp nhà cung cấp/mô hình. Nhãn ưu đãi miễn phí tuân theo đợt kiểm tra danh mục bên dưới.</sub></td>
  </tr>
</table>

Tổng số nhà cung cấp và mô hình cho v3.8.55 đến v3.8.59 được đo tại thời điểm mỗi bản phát hành được tạo. Không có mục tiêu nào.

<p align="center"><b><a href="ROADMAP.md">Lộ trình</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Chiến lược phát hành</a> · <a href="docs/ops/LTS_GO_NO_GO.md">Danh sách kiểm tra GO/NO-GO của LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Cửa sổ hỗ trợ LTS</a></p>

<br/>

## Có sẵn

<div align="center">

[![phiên bản npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![lượt tải npm mỗi tháng](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![bản phát hành mới nhất](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![lượt kéo Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![lượt tải tài sản phát hành](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Giấy phép: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Mỗi phần của README này được nhóm theo việc bạn muốn thực hiện.

| Mục tiêu                    | Các phần                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Bắt đầu**                 | [Cài đặt, kết nối nhà cung cấp rồi định tuyến qua một endpoint](#install-connect-a-provider-then-route-through-one-endpoint) · [Bắt đầu nhanh](#quick-start) · [Các phương thức cài đặt khác](#more-install-methods--docker-source-pnpm-arch) · [Ngân sách token gói miễn phí](#free-tokens) · [Ngôn ngữ](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Tìm hiểu**                | [Lời hứa](#the-promise) · [Tại sao OmniRoute?](#why-omniroute) · [Điều gì làm OmniRoute khác biệt](#what-sets-omniroute-apart) · [Cổng kết nối không ngừng phát triển](#the-gateway-keeps-growing) · [Có gì mới](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Định tuyến**              | [Các tổ hợp](#combos-the-flagship) · [`auto` không cần cấu hình](#zero-config-just-use-auto) · [22 chiến lược định tuyến](#routing-strategies) · [Các lớp khả năng chống chịu](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Nhà cung cấp và công cụ** | [Nhà cung cấp AI](#ai-providers) · [Mọi phòng thí nghiệm lớn · qua một endpoint](#every-major-lab--through-one-endpoint) · [Miễn phí mỗi ngày hoặc mỗi tháng](#free-every-day-or-month) · [Bản dùng thử và tín dụng đăng ký](#trial-and-signup-credits) · [CLI và tác nhân lập trình tương thích](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Chạy ứng dụng**           | [OmniRoute chạy ở đâu](#where-omniroute-runs) · [OmniCopilot cho VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray cho macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Riêng tư và ưu tiên chạy cục bộ](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **CLI và giao thức**        | [CLI, MCP và A2A đầy đủ](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Chế độ từ xa](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Kết nối một agent](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Tiết kiệm token**         | [Tổng quan về tính năng nén](#save-1595-tokens--automatically) · [Cách hoạt động](#how-it-works--pipeline-architecture--savings-math) · [Stack 13 engine](#engine-stack) · [Kiểu đầu ra và quyền kiểm soát theo từng yêu cầu](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Trải nghiệm**             | [OmniRoute trong thực tế](#omniroute-in-action) · [Video hướng dẫn](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Tham khảo**               | [Stack công nghệ](#tech-stack) · [Tài liệu](#documentation) · [Người dùng mới](#if-you-are-new-to-omniroute) · [Nhà vận hành](#if-you-are-deploying-or-operating-a-server) · [Tài liệu định tuyến](#if-you-want-to-control-how-requests-are-routed) · [Chi phí và hạn ngạch](#if-you-want-to-track-spend-and-quota) · [Hướng dẫn nhà cung cấp](#if-you-are-connecting-a-specific-provider) · [Token và ngữ cảnh](#if-you-want-to-save-tokens-or-add-context) · [Công cụ lập trình và CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Tiện ích mở rộng và lưu lượng](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Proxy upstream](#if-you-route-upstream-traffic-through-proxies) · [Đánh giá bảo mật](#if-you-are-reviewing-security) · [Mã nguồn](#if-you-want-to-understand-the-code) · [Đóng góp](#if-you-want-to-contribute) · [Ghi chú tài sản](#if-you-are-looking-for-asset-notes) |
| **Cộng đồng**               | [Cộng đồng và trợ giúp](#community--help) · [Tham gia cộng đồng](#join-the-community) · [Những người đóng góp hàng đầu](#top-contributors) · [Theo pull request đã được hợp nhất](#external-contributors-by-merged-pull-requests) · [Theo commit được GitHub ghi nhận](#github-attributed-commits) · [Tất cả người đóng góp](#1200-contributors) · [Cách đóng góp](#how-to-contribute) · [Phát hành phiên bản mới](#releasing-a-new-version) · [Lượt gắn sao](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Hỗ trợ và ghi công**      | [Hỗ trợ OmniRoute](#support-omniroute) · [Nhà tài trợ](#sponsors) · [Những người bạn mã nguồn mở](#supported-by-our-open-source-friends) · [Giấy phép](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Lời cảm ơn**              | [Tổng quan](#acknowledgments) · [Nguồn gốc và gateway](#lineage--gateway) · [Công cụ nén](#context--token-compression--engines) · [Định dạng compact và công cụ nhận biết mã](#compact-formats-token-research--code-aware-tooling) · [Bộ nhớ và RAG](#memory--rag) · [Kiểm tra lưu lượng và MITM](#traffic-inspection-mitm--transparent-proxy) · [Dữ liệu mô hình, khả năng quan sát và giao diện người dùng](#model-data-observability--ui) · [Bảo mật](#security) · [Công cụ bổ trợ](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<a id="languages"></a>

<div align="center">
  <b>🌐 Bằng 67 ngôn ngữ</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Tiếng Anh (en)" title="Tiếng Anh (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Tiếng Bồ Đào Nha — Brasil (pt-BR)" title="Tiếng Bồ Đào Nha — Brasil (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Tiếng Bồ Đào Nha (pt)" title="Tiếng Bồ Đào Nha (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Tiếng Tây Ban Nha (es)" title="Tiếng Tây Ban Nha (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Tiếng Pháp (fr)" title="Tiếng Pháp (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Tiếng Ý (it)" title="Tiếng Ý (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Tiếng Đức (de)" title="Tiếng Đức (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Tiếng Hà Lan (nl)" title="Tiếng Hà Lan (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Tiếng Nga (ru)" title="Tiếng Nga (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Tiếng Ukraina (uk-UA)" title="Tiếng Ukraina (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Tiếng Ba Lan (pl)" title="Tiếng Ba Lan (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Tiếng Séc (cs)" title="Tiếng Séc (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Tiếng Slovak (sk)" title="Tiếng Slovak (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Tiếng Romania (ro)" title="Tiếng Romania (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Tiếng Hungary (hu)" title="Tiếng Hungary (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Tiếng Bulgaria (bg)" title="Tiếng Bulgaria (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Tiếng Đan Mạch (da)" title="Tiếng Đan Mạch (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Tiếng Phần Lan (fi)" title="Tiếng Phần Lan (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Tiếng Na Uy (no)" title="Tiếng Na Uy (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Tiếng Thụy Điển (sv)" title="Tiếng Thụy Điển (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Tiếng Trung — Giản thể (zh-CN)" title="Tiếng Trung — Giản thể (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Tiếng Trung — Phồn thể (zh-TW)" title="Tiếng Trung — Phồn thể (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Tiếng Nhật (ja)" title="Tiếng Nhật (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Tiếng Hàn (ko)" title="Tiếng Hàn (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Tiếng Thái (th)" title="Tiếng Thái (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Tiếng Việt (vi)" title="Tiếng Việt (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Tiếng Indonesia (id)" title="Tiếng Indonesia (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Tiếng Mã Lai (ms)" title="Tiếng Mã Lai (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Tiếng Filipino (phi)" title="Tiếng Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Hindi (hi)" title="Tiếng Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Gujarati (gu)" title="Tiếng Gujarati (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Marathi (mr)" title="Tiếng Marathi (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Tamil (ta)" title="Tiếng Tamil (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Telugu (te)" title="Tiếng Telugu (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Tiếng Bengal (bn)" title="Tiếng Bengal (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Tiếng Urdu (ur)" title="Tiếng Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Tiếng Ba Tư (fa)" title="Tiếng Ba Tư (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Tiếng Ả Rập (ar)" title="Tiếng Ả Rập (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Tiếng Hebrew (he)" title="Tiếng Hebrew (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Tiếng Thổ Nhĩ Kỳ (tr)" title="Tiếng Thổ Nhĩ Kỳ (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Tiếng Azerbaijan (az)" title="Tiếng Azerbaijan (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Tiếng Swahili (sw)" title="Tiếng Swahili (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Tiếng Hy Lạp (el)" title="Tiếng Hy Lạp (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Tiếng Croatia (hr)" title="Tiếng Croatia (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Tiếng Serbia (sr)" title="Tiếng Serbia (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Tiếng Litva (lt)" title="Tiếng Litva (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Tiếng Estonia (et)" title="Tiếng Estonia (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Tiếng Latvia (lv)" title="Tiếng Latvia (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Tiếng Slovenia (sl)" title="Tiếng Slovenia (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Tiếng Malta (mt)" title="Tiếng Malta (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Tiếng Ireland (ga)" title="Tiếng Ireland (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Kannada (kn)" title="Tiếng Kannada (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Malayalam (ml)" title="Tiếng Malayalam (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Odia (or)" title="Tiếng Odia (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tiếng Punjab (pa)" title="Tiếng Punjab (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Tiếng Nepal (ne)" title="Tiếng Nepal (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Tiếng Sinhala (si)" title="Tiếng Sinhala (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Tiếng Myanmar (my)" title="Tiếng Myanmar (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Tiếng Khmer (km)" title="Tiếng Khmer (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Tiếng Hausa (ha)" title="Tiếng Hausa (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Tiếng Yoruba (yo)" title="Tiếng Yoruba (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Tiếng Igbo (ig)" title="Tiếng Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Tiếng Amharic (am)" title="Tiếng Amharic (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Tiếng Uzbek (uz)" title="Tiếng Uzbek (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Tiếng Gruzia (ka)" title="Tiếng Gruzia (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Tiếng Armenia (hy)" title="Tiếng Armenia (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Tiếng Bosnia (bs)" title="Tiếng Bosnia (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Cài đặt, kết nối nhà cung cấp, sau đó định tuyến qua một điểm cuối

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` cần một tuyến đường đủ điều kiện. Bản cài đặt mới có thể không có mục tiêu không cần chìa khóa đủ điều kiện và nhà cung cấp không cần chìa khóa có thể từ chối ứng dụng khách của bên thứ ba. Các nhà cung cấp được đánh dấu `tos: avoid`, bao gồm Kiro, được loại trừ khỏi định tuyến tự động theo mặc định; việc kết nối một tài khoản sẽ không ghi đè cài đặt đó. Xem [Hướng dẫn về bậc miễn phí](docs/getting-started/FREE-TIERS-GUIDE.md) trước khi chọn nhà cung cấp.</sub>

<sub>Sao chép-dán tập lệnh khởi động nhanh cho** Python, Node.js, PHP và cURL** : [`examples/quickstart/`](examples/quickstart/). Phiên bản từng bước: [Bắt đầu nhanh](#quick-start).</sub>

<br/>

<br/>

# Lời hứa

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Tại sao OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Được hỗ trợ bởi những Người bạn Mã nguồn mở của chúng tôi

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Trí tuệ tiên phong mở · 2.8T tham số · ngữ cảnh 1M token"/>
  </a>
</p>

> **Bạn muốn tham gia với tư cách Người bạn Mã nguồn mở?** Đây là những công ty ủng hộ mã nguồn mở và giúp OmniRoute tiếp tục phát triển — và chúng tôi công khai cách sử dụng từng token mà họ hỗ trợ. Hãy liên hệ: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="public/providers/kimi-logomark-dark.svg">
          <img src="public/providers/kimi-logomark-light.svg" width="64" alt="Kimi (Moonshot AI)"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Người bạn Mã nguồn mở sáng lập"/>
    </td>
    <td>
      Xin cảm ơn <b>Kimi (Moonshot AI)</b>, Người bạn Mã nguồn mở sáng lập của chúng tôi, vì đã ủng hộ dự án này! Kimi là phòng thí nghiệm AI đứng sau các dòng mô hình K2 và K3 có trọng số mở — <b>Kimi K3</b> cung cấp cửa sổ ngữ cảnh 1M token, khả năng nhìn ảnh gốc và năng lực lập trình cấp độ tiên phong với mức giá chỉ bằng một phần nhỏ so với các mô hình đóng, đồng thời hoạt động ngay với Claude Code, Codex và mọi công cụ lập trình mà OmniRoute hỗ trợ.
      <br/><br/>
      <b>Sự hỗ trợ của Kimi giúp ích cho:</b> Tín dụng API của Kimi hỗ trợ quy trình phát hành được AI xác thực của OmniRoute — giai đoạn <i>xác thực việc hợp nhất do Kimi K3 hỗ trợ</i>, trong đó mọi pull request đều được kiểm tra trước khi phát hành — cũng như việc phát triển tính năng hằng ngày. OmniRoute cung cấp hỗ trợ Kimi chính thức trên cả hai phương thức: <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> trực tiếp (<code>kimi-k3</code>) và <a href="https://www.kimi.ai/code?aff=omniroute">gói lập trình Kimi Code</a> (OAuth và API key). OmniRoute cũng là dự án mã nguồn mở đầu tiên của Brazil tham gia chương trình hỗ trợ của Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Nhận API key Kimi với thêm 15% tín dụng →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Người bạn Mã nguồn mở"/>
    </td>
    <td>
      Xin cảm ơn <b>Cheaper Inference</b>, một Người bạn Mã nguồn mở của OmniRoute, vì đã ủng hộ dự án này! Cheaper Inference là một cổng kết nối được xếp hạng theo chi phí, bán lại 42 mô hình tiên phong — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok và MiniMax — thông qua một endpoint tương thích với OpenAI, định tuyến mỗi yêu cầu đến nhà cung cấp đủ điều kiện có chi phí thấp nhất mà không bao giờ tính phí cao hơn giá niêm yết của nhà phát triển mô hình.
      <br/><br/>
      <b>Hỗ trợ chính thức trong OmniRoute:</b> Chat Completions, endpoint <code>/v1/responses</code> gốc, khả năng nhìn ảnh, gọi công cụ và 3 mô hình tạo ảnh (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, có thể truy cập dưới dạng <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Nhận API key →</b></a>
    </td>
  </tr>
</table>

<sub>Các liên kết có gắn thẻ <code>aff=omniroute</code> là liên kết đối tác. Chúng hỗ trợ kinh phí cho dự án mà bạn không phải trả thêm chi phí.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Khuyến mãi liên kết</b> — mã ưu đãi đăng ký miễn phí từ các nhà cung cấp không tài trợ cho chúng tôi (nhấp để mở rộng)</sub></summary>

<sub><i>Phần này chỉ dành cho mã giới thiệu/mã ưu đãi. Các quan hệ hợp tác được tài trợ nằm trong mục <b>🤝 Được hỗ trợ bởi những Người bạn Mã nguồn mở của chúng tôi</b> ở trên. OmniRoute không có hoạt động tài trợ hay quan hệ hợp tác nào với các nhà cung cấp được liệt kê tại đây — đây là các mã ưu đãi công khai mà bất kỳ ai cũng có thể sử dụng.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Liên kết giới thiệu (trang chính thức: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>tín dụng điểm danh hằng ngày $25</b>, và đăng ký bằng mã mời sẽ nhận thêm $50 (kiểm tra ngày 2026-11-28; máy chủ miễn phí, dự kiến độ trễ cao hơn — phù hợp nhất để thử nghiệm, không dành cho môi trường production). Được OmniRoute hỗ trợ chính thức từ <b>v3.8.50</b>: Chat Completions, định dạng giao tiếp tương thích với Anthropic và đường dẫn tương thích với OpenAI. Danh sách mô hình công khai hiện hiển thị <code>gpt-6.1-sol</code> và <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Đăng ký →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Liên kết liên kết — OmniRoute không có hoạt động tài trợ hay quan hệ hợp tác nào với nhà cung cấp này.</i></sub>
    </td>
  </tr>
</table>

<sub>Biết nhà cung cấp nào khác có mã ưu đãi đăng ký miễn phí hào phóng và mang lại lợi ích cho người dùng OmniRoute? Hãy mở một issue và chúng tôi sẽ thêm vào đây.</sub>

</details>

<br/>

## Combo: tính năng chủ lực

1. **Bắt đầu với `auto`.** Thiết lập model trong client tương thích với OpenAI của bạn. OmniRoute xây dựng một combo ảo từ các provider đã kết nối và chấm điểm các ứng viên theo thời gian thực.
2. **Lưu một combo để kiểm soát nhiều hơn.** Chọn tên, danh sách target và chiến lược, sau đó dùng tên đó làm model. Chiến lược xác định target nào được thử trước và cách thử các target còn lại.

Một combo tự động định tuyến qua các model. Khi hết quota, provider gặp lỗi hoặc model bị khóa, combo sẽ thử target tiếp theo đủ điều kiện và đang hoạt động bình thường.

### Không cần cấu hình: chỉ cần dùng `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Các biến thể điều chỉnh trọng số. Định tuyến theo provider hoạt động tốt gần đây nhất sẽ tiếp tục dùng provider thành công gần nhất cho đến khi provider đó gặp lỗi, sau đó chấm điểm lại. `auto/fast` và `auto/cheap` thể hiện mức ưu tiên mà không đảm bảo model nhanh nhất hoặc rẻ nhất.

| Model ID            | Hành vi                                                                                                                                                                                                                                                                                                                                       |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Trọng số mặc định cân bằng.                                                                                                                                                                                                                                                                                                                   |
| `auto/fast`         | Ưu tiên độ trễ thấp và tình trạng hoạt động của provider.                                                                                                                                                                                                                                                                                     |
| `auto/cheap`        | Ưu tiên mức giá thấp hơn trong danh mục.                                                                                                                                                                                                                                                                                                      |
| `auto/coding`       | Trọng số ưu tiên chất lượng cho việc sinh mã.                                                                                                                                                                                                                                                                                                 |
| `auto/smart`        | Trọng số ưu tiên chất lượng với 10% khám phá (mặc định 5%).                                                                                                                                                                                                                                                                                   |
| `auto/lkgp`         | Định tuyến rõ ràng đến provider hoạt động tốt gần đây nhất, với cùng trọng số như `auto`.                                                                                                                                                                                                                                                     |
| `auto/subscription` | Chỉ sử dụng quota gói đăng ký đã được xác minh trực tiếp. Trả về HTTP 503 khi không có quota khả dụng và tránh chuyển sang phương án dự phòng tính phí.                                                                                                                                                                                       |
| `auto/thrifty`      | Gói đăng ký → không cần key → miễn phí → rẻ → cao cấp. Có thể sử dụng các model tính phí và quay lại gói đăng ký khi quota và thời gian chờ cho phép.                                                                                                                                                                                         |
| `auto/offline`      | Ưu tiên dung lượng quota và giới hạn tốc độ còn lại. Các request vẫn được gửi đến provider của bạn.                                                                                                                                                                                                                                           |
| `auto/chaos`        | Một model cho mỗi provider chạy song song, tối đa năm model theo mặc định hoặc mười model khi được cấu hình. Mỗi model thực hiện một lần gọi upstream. Trả về câu trả lời được xếp hạng cao nhất hoặc câu trả lời cuối cùng thành công trong nhóm nếu model đứng đầu gặp lỗi. Dùng `fusion` để tổng hợp các câu trả lời bằng một bộ đánh giá. |

Các ví dụ về danh mục và tier tùy chọn gồm `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` và `auto/vision`. Nếu không có ứng viên đã kết nối nào phù hợp, request sẽ trả về HTTP 503 và pool vẫn được giữ ở phạm vi hẹp. [Hướng dẫn Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Định tuyến ưu tiên gói đăng ký](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Hoặc tự xây dựng: 22 chiến lược định tuyến

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI hỗ trợ 15 trong số 22 chiến lược. Dashboard và API combos hỗ trợ cả 22 chiến lược.

| Strategy            | Behavior                                                                                                                                                                                                                                 |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Xếp hạng các ứng viên trực tiếp bằng bộ chấm điểm Auto-Combo 16 yếu tố.                                                                                                                                                                  |
| `cache-optimized`   | Ưu tiên tài khoản có khả năng lưu tiền tố prompt trong bộ nhớ đệm.                                                                                                                                                                       |
| `context-optimized` | Thử cửa sổ ngữ cảnh lớn nhất đã biết trước.                                                                                                                                                                                              |
| `context-relay`     | Giữ nguyên thứ tự của bạn và truyền bản tóm tắt cuộc hội thoại khi chuyển đổi tài khoản.                                                                                                                                                 |
| `cost-optimized`    | Sắp xếp theo giá token đầu vào trong danh mục, các giá trị chưa biết xếp cuối. Chi phí yêu cầu cuối cùng có thể khác.                                                                                                                    |
| `expiry-first`      | Sử dụng hạn ngạch có khả năng hết hạn trước, ưu tiên phần hạn ngạch còn lại cao nhất tính theo mỗi giờ cho đến khi đặt lại.                                                                                                              |
| `fill-first`        | Tiếp tục dùng mục tiêu khả dụng đầu tiên cho đến khi mục tiêu đó hết hạn ngạch hoặc gặp lỗi, sau đó chuyển sang mục tiêu tiếp theo.                                                                                                      |
| `fusion`            | Truy vấn một nhóm song song và yêu cầu một bộ phán xét tổng hợp thành một câu trả lời.                                                                                                                                                   |
| `headroom`          | Chọn dung lượng còn trống nhiều nhất trong các cửa sổ 5 giờ và hàng tuần.                                                                                                                                                                |
| `jev`               | TypeSafe Jev chọn các mục nào trong danh sách đã xếp hạng của bạn sẽ chạy. Bật `COMBO_JEV_STRATEGY_ENABLED` để gửi một đoạn trích cho mỗi yêu cầu và sử dụng các lệnh gọi TypeSafe có tính phí. Khi tắt, thứ tự của bạn sẽ được áp dụng. |
| `least-used`        | Chọn mục tiêu có ít yêu cầu được ghi nhận nhất trong combo này.                                                                                                                                                                          |
| `lkgp`              | Thử nhà cung cấp thành công gần nhất trước; nếu không, giữ nguyên thứ tự của bạn.                                                                                                                                                        |
| `p2c`               | Lấy mẫu hai mục tiêu và chọn dựa trên tỷ lệ thành công và độ trễ.                                                                                                                                                                        |
| `pipeline`          | Truyền đầu ra của từng bước vào mục tiêu tiếp theo theo trình tự và chỉ trả về câu trả lời cuối cùng.                                                                                                                                    |
| `priority`          | Thử các mục tiêu theo thứ tự của bạn. Tính cố định của phiên sẽ giữ nguyên thứ tự đó.                                                                                                                                                    |
| `quota-weighted`    | Bỏ qua các tài khoản đã hết hạn ngạch và phân bổ dựa trên hạn ngạch còn lại cùng tải đang xử lý.                                                                                                                                         |
| `random`            | Xáo trộn cho mỗi yêu cầu. Mục tiêu đầu tiên giống nhau có thể được lặp lại.                                                                                                                                                              |
| `reset-aware`       | Chấm điểm hạn ngạch còn lại và thời gian đến lúc đặt lại trong các cửa sổ phiên và hàng tuần.                                                                                                                                            |
| `reset-window`      | Thử tài khoản có cửa sổ hạn ngạch được đặt lại sớm nhất.                                                                                                                                                                                 |
| `round-robin`       | Luân phiên theo thứ tự, mặc định ba lần thành công cho mỗi mục tiêu.                                                                                                                                                                     |
| `strict-random`     | Rút từ một bộ bài đã xáo trộn để mỗi mục tiêu dẫn đầu một lần trước khi lặp lại.                                                                                                                                                         |
| `weighted`          | Chọn mục tiêu đầu tiên theo trọng số và giữ các mục tiêu còn lại làm phương án dự phòng. Phân bổ mang tính thống kê. Sử dụng `round-robin` để luân phiên nghiêm ngặt.                                                                    |

Các chiến lược hạn ngạch sử dụng dữ liệu trực tiếp khi nhà cung cấp báo cáo dữ liệu đó, bao gồm các cửa sổ đăng ký 5 giờ và hàng tuần. `fusion` và `pipeline` thực hiện nhiều lệnh gọi đến hệ thống upstream cho mỗi yêu cầu.

Bộ chấm điểm 16 yếu tố sử dụng hạn ngạch, tình trạng, chi phí, độ trễ, mức độ phù hợp với tác vụ, tính ổn định, mức độ ưu tiên của tier, mức độ tương thích với tier, mức độ khớp về tính cụ thể, mức độ tương thích với ngữ cảnh, mức độ tương thích với bộ nhớ đệm, tính khả dụng của phiên, mức độ tương thích với cửa sổ đặt lại, mật độ kết nối, chất lượng và độ tin cậy. Trọng số thay đổi theo từng hồ sơ. Mức độ tương thích với bộ nhớ đệm, mức độ tương thích với cửa sổ đặt lại và độ tin cậy có trọng số bằng không theo mặc định. [Các yếu tố chấm điểm](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Lưới động hiển thị cách tất cả 22 chiến lược định tuyến combo công khai của OmniRoute chọn, sắp xếp hoặc liên kết các mục tiêu."/>

Trong một combo đã lưu với `strategy: "auto"`, `config.routerStrategy` sẽ chọn `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` hoặc `decision`. [Các chiến lược router tự động](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Tám chiến lược router tự động cùng các lựa chọn mẫu và bí danh được nhóm lại. Nadir và decision chuyển về rules khi các bộ quyết định tương ứng không khả dụng."/>

### Khả năng phục hồi được tích hợp sẵn: 3 lớp độc lập

Các lỗi được xử lý ở ba phạm vi, vì vậy một model lỗi không làm gián đoạn tài khoản của nó, và một tài khoản lỗi không làm gián đoạn nhà cung cấp của nó.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="Khả năng phục hồi của OmniRoute: 3 lớp tự phục hồi độc lập, mỗi lớp phù hợp với một loại lỗi. Lớp 1, bộ ngắt mạch của nhà cung cấp (toàn bộ nhà cung cấp): chỉ kích hoạt với 408/500/502/503/504, mở sau 8 lỗi đối với nhà cung cấp OAuth hoặc 12 lỗi đối với nhà cung cấp dùng khóa API, đặt lại sau 60 giây hoặc 30 giây để chuyển sang một lần thăm dò HALF-OPEN, khôi phục trì hoãn; khi ở trạng thái OPEN, combo định tuyến lại sang nhà cung cấp tiếp theo. Lớp 2, thời gian hạ nhiệt kết nối (một khóa hoặc tài khoản): cơ sở là 5 giây đối với OAuth hoặc 3 giây đối với khóa API, backoff lũy thừa với cơ chế bảo vệ chống bầy đàn truy cập đồng thời, thành công sẽ xóa trạng thái lỗi; một khóa đang hạ nhiệt sẽ bị bỏ qua trong khi các khóa cùng nhóm vẫn tiếp tục phục vụ. Lớp 3, khóa model (một model): lỗi 429, 404 hoặc từ chối quyền truy cập theo từng model chỉ khóa model đó, không bao giờ khóa toàn bộ kết nối. Các trạng thái kết thúc (bị cấm, hết hạn, hết tín dụng) sẽ chờ người vận hành; chúng không phải là thời gian hạ nhiệt."/>

#### Nếu toàn bộ nhà cung cấp ngừng hoạt động

**Bộ ngắt mạch của nhà cung cấp** sẽ mở sau 8 lỗi (OAuth) hoặc 12 lỗi (khóa API) với trạng thái 408, 500, 502, 503 hoặc 504. Các combo sẽ bỏ qua nhà cung cấp đó trong khi bộ ngắt đang mở. Sau 60 giây hoặc 30 giây, một yêu cầu thăm dò sẽ quyết định liệu bộ ngắt có đóng lại hay không.

#### Nếu một khóa hoặc tài khoản bị giới hạn tốc độ

**Thời gian hạ nhiệt kết nối** chỉ tạm ngừng kết nối đó, với backoff lũy thừa bắt đầu từ 5 giây (OAuth) hoặc 3 giây (khóa API). Các khóa khác của cùng nhà cung cấp vẫn tiếp tục phục vụ.

#### Nếu một model bị từ chối

**Khóa model** chỉ chặn model đó trên kết nối tương ứng sau lỗi 429, 404 hoặc từ chối quyền truy cập theo từng model. Các model khác trên cùng kết nối vẫn tiếp tục phục vụ.

Các kết nối bị cấm, hết hạn và hết tín dụng là trạng thái kết thúc, không phải thời gian hạ nhiệt: chúng sẽ chờ bạn khắc phục.

<sub>[Công cụ Auto-Combo](docs/routing/AUTO-COMBO.md) · [Hướng dẫn về khả năng phục hồi](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Điều gì đặt ra OmniRoute ngoài

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Phương pháp đầy đủ &amp; chi tiết từng tính năng so với 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Hỗ trợ OmniRoute

OmniRoute được cấp phép MIT và được duy trì công khai. Nếu dự án giúp bạn tiết kiệm thời gian hoặc chi phí, đây là những cách bạn có thể giúp duy trì tính độc lập của dự án. Việc tài trợ không bao giờ ảnh hưởng đến định tuyến: tài trợ chỉ mang lại khả năng hiển thị, không ảnh hưởng đến thứ hạng.

<table>
  <tr><th align="left">Phương thức</th><th align="left">Phù hợp nhất cho</th><th align="left">Liên kết</th></tr>
  <tr><td nowrap><b>Đánh dấu sao cho repo</b></td><td>Miễn phí và giúp tăng khả năng hiển thị</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Đánh dấu sao cho OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Một lần hoặc hàng tháng. Không mất phí nền tảng khi tài trợ từ tài khoản cá nhân</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Tiền boa một lần nhanh chóng, người tặng không cần đăng ký</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Một cử chỉ nhỏ, không trang trọng</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Định kỳ, do một tổ chức phi lợi nhuận vận hành</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>công ty, hóa đơn</sub></td><td>Sắp mở: nền tảng tập thể đang chờ đơn vị quản lý tài chính phê duyệt và hiện chưa tiếp nhận đóng góp</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazil)</td><td>Ngay lập tức, không phí</td><td>Mã khóa và mã QR bên dưới</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero sắp có)</td><td>Các địa chỉ bên dưới</td></tr>
</table>

### Tài trợ với tư cách công ty

Các công ty có thể tài trợ ngay hôm nay từ tài khoản tổ chức GitHub thông qua GitHub Sponsors, nền tảng này cung cấp hình thức thanh toán theo hóa đơn cho các tổ chức. [Trang Open Collective](https://opencollective.com/omniroute) được thiết lập cho các công ty cần hóa đơn và hoạt động kế toán công khai, nhưng chỉ mở sau khi được một đơn vị quản lý tài chính phê duyệt. Việc xử lý thuế sẽ phụ thuộc vào đơn vị đó và quốc gia của bạn. OmniRoute không cam kết rằng khoản đóng góp sẽ được khấu trừ thuế.

### PIX (Brazil)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="Mã QR PIX của OmniRoute"/>

Mã khóa (ngẫu nhiên): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix sao chép và dán:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">Coin</th><th align="left">Mạng</th><th align="left"><img width="2000" height="0" alt=""> Địa chỉ</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Địa chỉ sẽ có sớm</td></tr>
</table>

> [!IMPORTANT]
> Chỉ gửi mỗi loại coin trên đúng mạng được hiển thị. Chuyển tiền trên sai mạng có thể khiến mất tiền.

Bạn phát hiện lỗi hoặc có phản hồi? Hãy mở một [Thảo luận](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Ghi chú dành cho nhà phát triển:</strong> Dự án có thể tạo một tệp cục bộ <code>.env</code> trong quá trình npm install/postinstall để thuận tiện cho nhà phát triển. Tệp này được cố ý bỏ qua thông qua <code>.gitignore</code> và tuyệt đối không được commit. Nếu tệp này vô tình được commit, hãy thay đổi mọi bí mật bị lộ và xóa tệp khỏi lịch sử. Xem <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> để biết hướng dẫn quản lý các tệp môi trường cục bộ và bí mật.</p>

## OmniRoute Radar

Radar là bản sao trực tiếp, có chữ ký của danh mục gói miễn phí ở trên và miễn phí cho tất cả mọi người. Không có tường phí và không có thời gian chờ. Radar hoạt động theo cơ chế tự nguyện và chỉ cho phép GET. Ứng dụng khách OmniRoute không gửi gì đến Radar: không lời nhắc, lưu lượng truy cập, cấu hình nhà cung cấp hay dữ liệu đo từ xa về mức sử dụng.

Các con số ở trên lấy từ danh mục đi kèm với bản phát hành này. Radar có thể hiển thị dữ liệu mới hơn giữa các bản phát hành. Các ưu đãi và chương trình khuyến mãi miễn phí mới được bổ sung mỗi tuần. Hãy theo dõi con số thực tế tăng lên trên Radar.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Có gì mới

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Bản phát hành mới nhất. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Định tuyến tài khoản.** Đánh dấu các tài khoản combo Auto là Ưu tiên, Bình thường, Dự phòng hoặc Loại trừ. Bật chuyển đổi dự phòng sang tài khoản cùng nhóm khi tài khoản ưu tiên phản hồi chậm. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Chiến lược combo mới.** `expiry-first` ưu tiên hạn ngạch sắp hết hạn. `jev` sử dụng System One để chọn mục tiêu và các phương án dự phòng cho mục tiêu đó. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Combo theo endpoint.** Đặt các mục tiêu và chiến lược riêng cho chat, tìm kiếm và truy xuất, embeddings, rerank, hình ảnh, video, nhạc, OCR và âm thanh. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Pipeline tác vụ tự chủ.** Các vòng công cụ lặp lại với kết quả không thay đổi hoặc các lần thất bại liên tiếp sẽ chuyển quyền điều khiển về cho bộ lập kế hoạch. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **Điều khiển khóa API.** Lưu các chính sách có thể tái sử dụng mà không chứa thông tin bí mật và đặt giới hạn chi tiêu luân phiên trong năm giờ cho từng khóa. [Mẫu khóa](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Đăng nhập nhà cung cấp.** Sử dụng Đăng nhập bằng ChatGPT cho Responses API công khai hoặc đăng nhập vào Microsoft 365 Copilot bằng tài khoản cơ quan hoặc trường học. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Nhà cung cấp mới.** Replicate bổ sung chat, cùng các trình kết nối mới cho Cerebrium, Hetzner Inference và Grokified. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Bảng điều khiển được thiết kế lại, trung tâm chi phí nhóm, Entra ID cho quyền truy cập API, đăng nhập bảng điều khiển bằng xác thực hai yếu tố và các manifest Kubernetes. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Chế độ headless, bộ lọc khám phá model, ghim model theo từng khóa, bộ định tuyến Nadir và sidecar nén LLMLingua. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Định tuyến ưu tiên gói đăng ký, chiến lược `quota-weighted`, bảng điều khiển điều phối, hỗ trợ ngôn ngữ mở rộng và plugin OpenCode v2. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, danh mục Radar tự nguyện, ủy quyền đội máy OmniConductor và hỗ trợ kết nối ứng dụng máy tính với một máy chủ đang chạy. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Xem [CHANGELOG.md](CHANGELOG.md) để biết tất cả thay đổi và [ROADMAP.md](ROADMAP.md) để biết các công việc đã lên kế hoạch.

<br/>

## CLI & tác nhân lập trình tương thích

Danh mục dashboard liệt kê **39 tích hợp** (28 công cụ lập trình và 11 tác nhân). Tệp kê khai CLI bổ sung Gemini CLI, khởi chạy bằng `omniroute run`, cùng bốn công cụ mà hệ thống chỉ có thể phát hiện. Trong số đó, **8** công cụ khởi chạy bằng `omniroute run`, **12** công cụ có thể được thiết lập bằng `omniroute configure`, và **16** công cụ có lệnh `setup-*` riêng. Hãy chọn cách phù hợp với nhu cầu của bạn.

### Nếu bạn muốn khởi chạy một công cụ bằng một lệnh

`omniroute run` khởi động công cụ với URL và khóa của OmniRoute trong môi trường của công cụ. Không có dữ liệu nào được ghi vào đĩa.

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

# Hoặc chọn nhà cung cấp và mô hình một cách tương tác, rồi ghi cấu hình riêng của công cụ:
omniroute configure codex   # cũng có: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Mọi lệnh đều tuân theo ngữ cảnh từ xa đang hoạt động (`omniroute connect <host>`). `--dry-run` in ra chính xác các biến môi trường và đối số mà không chạy bất kỳ thao tác nào, còn `--api-key-env NAME` giữ khóa khỏi lịch sử shell của bạn. Qwen Code và Gemini CLI chạy trong một thư mục home tạm thời, thư mục này sẽ bị xóa khi thoát. WhyCodes chỉ đọc nhà cung cấp từ `config.toml`, vì vậy hãy chạy `setup-whycodes` một lần trước `run whycodes`. → [Tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)

### Nếu bạn muốn OmniRoute ghi cấu hình của công cụ

`omniroute configure <tool>` cho phép bạn chọn nhà cung cấp và mô hình, sau đó ghi tệp cấu hình riêng của công cụ. Tám mục tiêu khởi chạy đều hỗ trợ lệnh này, cùng với bốn công cụ bên dưới. Bốn công cụ khác thay vào đó có lệnh `setup-*` riêng.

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

| <img width="2000" height="0" alt=""> Công cụ                                                 | Lệnh                           | Nội dung được ghi                       |
| -------------------------------------------------------------------------------------------- | ------------------------------ | --------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                 |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                    |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                   |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json        |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                       |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml             |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                 |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json          |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                 |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json           |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | hồ sơ xác thực 5dive                    |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Không có; in các bước cài đặt Cursor    |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON nhập của Roo và con trỏ autoImport |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json              |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json của Zed                   |

### Nếu công cụ của bạn chỉ nhận URL cơ sở

Các mục trong danh mục này có hướng dẫn riêng cho từng công cụ trên bảng điều khiển. Đặt URL cơ sở tương thích với OpenAI hoặc Anthropic của công cụ thành `http://localhost:20128/v1` và sử dụng khóa API OmniRoute. Ba công cụ trong số đó (Factory Droid, Cursor Agent CLI và Warp AI) chỉ hỗ trợ một phần URL cơ sở tùy chỉnh.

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
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="CLI tùy chỉnh"/><br/><sub><b>CLI tùy chỉnh</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Nếu công cụ của bạn không có tùy chọn URL cơ sở hoặc chỉ được phát hiện

Các công cụ này không chấp nhận URL cơ sở tùy chỉnh. ZCode kết nối thông qua máy chủ ứng dụng cục bộ của mình, Antigravity và Kiro kết nối thông qua các đích MITM của OmniRoute, còn Hermes có một mục chỉ dành cho hướng dẫn (hãy sử dụng Hermes Agent để thiết lập URL cơ sở). Amp, Devin CLI, Qoder CLI và Windsurf được phát hiện trên máy của bạn nhưng không có trong danh mục.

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

### Cũng được báo cáo là hoạt động

deyin.ai và Zoo Code không có trong danh mục hoặc bản kê khai CLI. Hãy cấu hình chúng dưới dạng các ứng dụng khách tương thích với OpenAI chung.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Các ô văn bản màu xám đánh dấu những công cụ có biểu tượng không được lưu trữ trong kho lưu trữ này; chúng là các trình giữ chỗ, không phải logo của dự án. Hướng dẫn thiết lập theo từng công cụ → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Các gói OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, được cài đặt bằng `omniroute setup opencode`) và [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). `@omniroute/opencode-provider` phiên bản cũ đã bị ngừng hỗ trợ.</sub>

<a id="ai-providers"></a>

## 431 nhà cung cấp AI, 74 có quyền truy cập miễn phí

Mỗi số đếm một cái gì đó khác nhau. Không ai trong số họ được thêm vào cái khác.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Danh mục trò chuyện: danh sách mô hình tĩnh từ 255 nhà cung cấp, 3.335 cặp provider/model, 1.614 mô hình thô riêng biệt IDs.</sub>

### Mỗi phòng thí nghiệm lớn — thông qua một điểm cuối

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>bối rối</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>18 trong số 431 nhà cung cấp đã đăng ký được hiển thị. Xem tất cả chúng trong [Tài liệu tham khảo nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Miễn phí hàng ngày hoặc hàng tháng

Các nhà cung cấp này cung cấp quyền truy cập miễn phí định kỳ hoặc không cần chìa khóa.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Cổng Kilo</b><br/><sub>Định kỳ<br/>Kilo Auto miễn phí, Tencent Hy3<br/>12 mô hình miễn phí, không có giới hạn mã thông báo được công bố</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>yêu cầu</b><br/><sub>Định kỳ<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Khoảng 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Định kỳ<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Không có giới hạn mã thông báo được công bố</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Định kỳ<br/>ERNIE 4.0 8K<br/>Không có giới hạn mã thông báo được công bố</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Thụ phấn</b><br/><sub>Không cần chìa khóa<br/>24 mẫu, không có chìa khóa<br/>Truy cập ẩn danh là nỗ lực tốt nhất</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Công nhân AI</b><br/><sub>Hằng ngày<br/>9 mẫu<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Định kỳ<br/>Gemma 4 31B, Nemotron 3.5 Siêu<br/>Khoảng 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Hằng ngày<br/>mô hình <code>:free</code><br/>Khoản nạp thêm $10 một lần sẽ tăng giới hạn lên 1.000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Định kỳ<br/>Gemini 2.5 Flash, xem trước flash Gemini 3<br/>Tỷ lệ giới hạn, không có giới hạn mã thông báo được xuất bản</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Hằng ngày<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Giới hạn hàng ngày cho mỗi mô hình</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>hàng tháng<br/>Lệnh Một gia đình<br/>Khoảng 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Biến hình</b><br/><sub>hàng tháng<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Tín dụng dùng thử và đăng ký

Các bản dùng thử và tín dụng đăng ký này là các ưu đãi một lần sắp hết hoặc hết hạn.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Khoản tín dụng $5 một lần, có giá trị trong 30 ngày. Cần có thẻ.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Tín dụng đăng ký trên 9 mô hình</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Các mẫu $0 được liệt kê bởi SiliconFlow<br/>Khoản tín dụng $1, cộng thêm $0 cho các mẫu xe sau khi xác minh danh tính</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 triệu token khi đăng ký, không cần thẻ</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Tín dụng ban đầu $1</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbol</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Tín dụng dùng thử $1–5</sub></td>
  </tr>
</table>

Các giới hạn của nhà cung cấp và thay đổi về tính đủ điều kiện; kiểm tra nhà cung cấp trước khi bạn dựa vào hạn ngạch. Danh mục đầy đủ → [Tham khảo nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md) · Giới hạn, nhóm và toán học ngân sách → [Bậc miễn phí](docs/reference/FREE_TIERS.md) · Sử dụng trực tiếp → <code>/dashboard/free-tiers</code>

## OmniRoute chạy ở đâu

> Một máy chủ, nhiều ngôi nhà: cài đặt npm toàn cầu, vùng chứa, ứng dụng dành cho máy tính để bàn, thanh menu macOS hoặc điện thoại Android. Sau đó, khách hàng sẽ kết nối với nó từ trình duyệt, VS Code hoặc OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Chạy máy chủ

<table>
  <tr><th align="left">Nền tảng</th><th align="left">Cài đặt</th><th align="left">Ghi chú</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS và Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> hoặc <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> và <code>linux/arm64</code>. Hình ảnh trước đó và kênh <code>next</code> vẫn ở trên <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> hoặc Quadlet</td><td align="left">Các đơn vị làm sẵn ở <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Máy chủ không đầu / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">chỉ API, tắt bảng điều khiển. Gói Compose được tăng cường trong <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Ứng dụng máy tính để bàn (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Tải xuống từ bản phát hành</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel và Apple Silicon), Linux <code>.AppImage</code> và <code>.deb</code> (x64 và arm64)</td></tr>
  <tr><td align="left" nowrap><b>Khay hệ thống từ CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows và đồ họa Linux. Menu khay mở bảng điều khiển và nhật ký, bật tắt tự động khởi động, dừng máy chủ</td></tr>
  <tr><td align="left" nowrap><b>thanh menu macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Ứng dụng cộng đồng. Giám sát và tự động cập nhật máy chủ. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Chi tiết bên dưới</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Không có gốc. Cần Node 22.x hoặc 24.x + và xây dựng các công cụ cho mô-đun gốc. Vô hiệu hóa tối ưu hóa pin để duy trì hoạt động</td></tr>
  <tr><td align="left" nowrap><b>Từ nguồn</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Hack nó và đóng góp</td></tr>
</table>

> [!NOTE]
> **Node.js là thời gian chạy được hỗ trợ.** Đường dẫn tương thích với nỗ lực tốt nhất cho phép `bun install -g omniroute` bắt đầu trên `bun:sqlite` mà không có đảm bảo hỗ trợ tương tự.

### Kết nối với máy chủ đang chạy

<table>
  <tr><th align="left">Khách hàng</th><th align="left">Làm sao</th><th align="left">Ghi chú</th></tr>
  <tr><td align="left" nowrap><b>Trình duyệt / PWA</b></td><td align="left" nowrap>Mở bảng điều khiển → "Thêm vào màn hình chính" / "Cài đặt ứng dụng"</td><td align="left">Android, iOS và Chrome/Edge. trên máy tính để bàn Chạy toàn màn hình và lưu trữ nội dung tĩnh; máy chủ phải luôn có thể truy cập được để định tuyến</td></tr>
  <tr><td align="left" nowrap><b>VS Mã số Copilot Trò chuyện</b></td><td align="left" nowrap>Cài đặt <b>OmniCopilot</b> sự mở rộng</td><td align="left">mô hình OmniRoute trong bộ chọn Trò chuyện Copilot gốc. <a href="#omnicopilot">Chi tiết bên dưới</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> hoặc <code>@omniroute/opencode-provider</code></td><td align="left">Viết cấu hình nhà cung cấp OpenCode cho cổng của bạn</td></tr>
</table>

### Ảnh chụp nhanh phân phối

Thu thập vào ngày 2026-12-06.

| Đo lường                                       |        Đếm | Phạm vi                                                                                                                         |
| ---------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------------- |
| lượt tải xuống npm, 30 ngày qua                |   300,000+ | `omniroute`, 30 ngày trước ngày thu thập                                                                                        |
| Docker kéo, cả hai hình ảnh                    | 2,320,000+ | `diegosouzapw/omniroute` và `cheaperinference/omniroute`, kể từ tháng 2 năm 2026                                                |
| Tất cả tải xuống tài sản phát hành GitHub      |   677,000+ | Trình cài đặt cộng với bản kê khai cập nhật, kho lưu trữ nguồn, SBOMs và các gói tùy chọn                                       |
| lượt tải xuống npm kể từ lần xuất bản đầu tiên | 1,450,000+ | `omniroute`, 14 tháng 2 – 15 tháng 11 năm 2026                                                                                  |
| kéo Docker, hình ảnh lịch sử                   |  2,167,893 | `diegosouzapw/omniroute`, Tháng 2 – 29 tháng 11 năm 2026                                                                        |
| Docker kéo, hình ảnh tổ chức                   |      7,906 | `cheaperinference/omniroute`, hình ảnh chính thức, 16 – 29 tháng 11 năm 2026                                                    |
| Tải xuống trình cài đặt máy tính để bàn        |   201,000+ | Phát hành nội dung kết thúc bằng `.exe`, `.dmg`, `.AppImage` hoặc `.deb`, 283 bản phát hành, tính đến ngày 16 tháng 11 năm 2026 |
| OmniCopilot, VS Thị trường mã                  |    54,400+ | Thống kê `install` trên thị trường, tính đến ngày 2 tháng 12 năm 2026                                                           |
| OmniCopilot, Mở VSX                            |    23,800+ | Mở VSX `downloadCount`, kể từ ngày 2 tháng 12 năm 2026                                                                          |
| OmniRouteTray DMG tải về                       |     1,600+ | Tất cả các bản phát hành `zoispag/omniroute-tray`, kể từ ngày 16 tháng 11 năm 2026                                              |

<sub>Trình thu thập cập nhật ba hàng đầu tiên hàng ngày và mỗi hàng còn lại là một khảo sát thủ công được ghi ngày trong ô Phạm vi của nó. Lượt tải xuống, lượt cài đặt và lượt kéo không phải là người dùng duy nhất và mỗi hàng giữ phạm vi riêng nên các hàng không được thêm vào cùng nhau. Nguồn: npm tải xuống API, Docker Hub API, GitHub Phát hành API, Thư viện Visual Studio Marketplace API, Mở VSX API. Các huy hiệu ở trên cập nhật trực tiếp.</sub>

<sub>Hướng dẫn: [Docker](docs/guides/DOCKER_GUIDE.md) · [Chế độ không đầu](docs/guides/HEADLESS.md) · [Máy tính để bàn](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Khay thanh menu](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute bên trong VS Mã gốc Copilot Trò chuyện

> Không có thanh bên mới và không có cuộc trò chuyện mới UI. Mọi mô hình trò chuyện của bạn OmniRoute giao bóng xuất hiện trong **Copilot Bộ chọn mô hình trò chuyện bạn đã sử dụng**, Và Copilotchế độ đại lý, gọi công cụ, MCP máy chủ và hướng dẫn tùy chỉnh tiếp tục hoạt động trên mô hình bạn chọn.

Cài đặt**OmniCopilot** , khởi động máy chủ OmniRoute của bạn (tiện ích mở rộng mặc định là `http://localhost:20128`), sau đó mở bộ chọn mô hình Copilot Trò chuyện → →** Quản lý mô hình…** →**OmniRoute** và đánh dấu vào những mẫu bạn muốn. Trong trình chỉnh sửa, bạn cũng có thể mở** Tiện ích mở rộng** xem, tìm kiếm** "OmniRoute"** và nhấp vào** Cài đặt** .

<table>
  <tr><th align="left">Cửa hàng</th><th align="left">Cài đặt</th><th align="left">biên tập viên</th><th align="right">Ảnh chụp nhanh, ngày 2 tháng 12 năm 2026</th></tr>
  <tr><td align="left" nowrap><b>Thị trường mã VS</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">Mã VS ổn định và Người dùng nội bộ</td><td align="right">54.400 lượt cài đặt +</td></tr>
  <tr><td align="left" nowrap><b>Mở sổ đăng ký VSX</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, máy chủ mã, Gitpod, Antigravity, Kiro</td><td align="right">23.800 lượt tải +</td></tr>
</table>

<sub>Bản phát hành hiện tại trên cả hai cửa hàng: <b>1.5.3</b> (xuất bản ngày 29 tháng 11 năm 2026). Cài đặt và mở Marketplace VSX lượt tải xuống là các số liệu khác nhau và không được cộng lại với nhau. Một ngã ba phải thực hiện VS Nhà cung cấp trò chuyện của mã API để người mẫu xuất hiện.</sub>

<table>
  <tr><th align="left">Khả năng</th><th align="left">Những gì bạn nhận được</th></tr>
  <tr><td align="left" nowrap><b>Chế độ đại lý và gọi công cụ</b></td><td align="left">Chạy trên nhà cung cấp mô hình ngôn ngữ gốc của VS Code API, vì vậy chế độ tác nhân, công cụ, máy chủ Copilot và hướng dẫn của MCP hoạt động không thay đổi. Tên công cụ MCP trên 64 ký tự được rút ngắn trên dây và được khôi phục</td></tr>
  <tr><td align="left" nowrap><b>Tầm nhìn</b></td><td align="left">Những người mẫu được gắn cờ là có khả năng nhìn trong danh mục OmniRoute chấp nhận tệp đính kèm hình ảnh trong cuộc trò chuyện</td></tr>
  <tr><td align="left" nowrap><b>Truyền trực tuyến lý luận</b></td><td align="left">Các mô hình tư duy thể hiện lý luận của họ bên trên câu trả lời khi nó phát trực tiếp. Trên Mã VS 1.120 +, a <b>Nỗ lực tư duy</b> menu gửi <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Giá và combo trong bộ chọn</b></td><td align="left">Mỗi mô hình hiển thị giá và cửa sổ ngữ cảnh của nó. Combo OmniRoute xuất hiện dưới dạng mô hình, với chiến lược và các bước của chúng</td></tr>
  <tr><td align="left" nowrap><b>Kết nối và sử dụng</b></td><td align="left">Dấu chấm trên thanh trạng thái, tỷ lệ phần trăm giới hạn hàng ngày và bảng điều khiển Thanh hoạt động với hạn mức chi tiêu và nhà cung cấp của khóa của bạn (cần máy chủ OmniRoute trên v3.8.50 trở lên)</td></tr>
  <tr><td align="left" nowrap><b>Chìa khóa được giữ an toàn</b></td><td align="left">Khóa API trong Mã VS SecretStorage (móc khóa OS ), được gắn với máy chủ mà nó đã được lưu. Khóa tùy chọn cho mỗi không gian làm việc</td></tr>
  <tr><td align="left" nowrap><b>Mã hóa CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> viết hồ sơ OmniRoute cho Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode và hơn thế nữa</td></tr>
  <tr><td align="left" nowrap><b>Trang tổng quan trong một tab</b></td><td align="left">Mở bảng điều khiển OmniRoute trong tab trình chỉnh sửa khi máy chủ được xây dựng bằng <code>DASHBOARD_ALLOW_EMBED=vscode</code>; nếu không nó sẽ quay trở lại trình duyệt</td></tr>
  <tr><td align="left" nowrap><b>42 ngôn ngữ</b></td><td align="left">Tiện ích mở rộng UI tuân theo ngôn ngữ hiển thị Mã VS của bạn</td></tr>
</table>

> [!NOTE]
> **Yêu cầu.**OmniCopilot nhu cầu**VS Mã 1.104+**. Từ **VS Mã 1.122**, các mô hình nhà cung cấp hoạt động mà không cần GitHub đăng nhập hoặc một Copilot kế hoạch; phiên bản cũ hơn cũng cần đăng nhập Copilot kế hoạch. Các tính năng hoàn thành nội tuyến và dựa trên nội dung nhúng nằm ngoài nhà cung cấp API và vẫn cần GitHub Copilot. TRÊN Copilot Business/Enterprise, quản trị viên có thể vô hiệu hóa nhà cung cấp mô hình bên thứ ba. Việc sử dụng ngược dòng tuân theo định giá và hạn ngạch riêng của mỗi nhà cung cấp.

<sub>Nguồn, số phát hành và bản phát hành: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Thiết lập, số lượng bộ chọn, tab trang tổng quan và khắc phục sự cố: [VS Code Copilot Hướng dẫn trò chuyện](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute trong thanh menu macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** giữ cho `omniroute serve` chạy từ thanh menu: nó khởi động máy chủ, duy trì hoạt động trong suốt quá trình khởi động lại và cập nhật tại chỗ mà không có thiết bị đầu cuối nào được mở. Được xây dựng bằng [Tauri v2](https://v2.tauri.app/), nó vận chuyển thời gian chạy Node 24 đã ký của riêng mình và bản cài đặt OmniRoute do ứng dụng sở hữu, đồng thời chia sẻ cấu hình và cơ sở dữ liệu `~/.omniroute/` hiện có của bạn.

<table>
  <tr><th align="left">Tính năng</th><th align="left">Nó làm gì</th></tr>
  <tr><td align="left" nowrap><b>Giám sát máy chủ</b></td><td align="left">Sinh ra <code>omniroute serve</code> hoặc sử dụng một phiên bản đã chạy; khởi động lại bằng một cú nhấp chuột</td></tr>
  <tr><td align="left" nowrap><b>Sức khỏe cổng</b></td><td align="left">Nhà cung cấp đang hoạt động, độ trễ p95, tốc độ bộ đệm nhanh và bộ ngắt mạch mở trong một dòng trạng thái</td></tr>
  <tr><td align="left" nowrap><b>hạn ngạch</b></td><td align="left">Thanh hạn ngạch của nhà cung cấp và giới hạn Claude session/weekly với bộ đếm ngược đặt lại, được hiển thị dưới dạng % còn lại hoặc % đã sử dụng; ẩn tài khoản bạn không cần</td></tr>
  <tr><td align="left" nowrap><b>Chi phí và xu hướng</b></td><td align="left">Chi tiêu cho Hôm nay, Hôm qua, 1D, 7D hoặc 30D, bằng đô la hoặc mã thông báo, cộng với thời hạn sử dụng trong 30 ngày</td></tr>
  <tr><td align="left" nowrap><b>Tự động cập nhật</b></td><td align="left">Cài đặt các bản phát hành OmniRoute mới tại chỗ: cài đặt theo giai đoạn, trao đổi nguyên tử, khôi phục khi thất bại. Cũng gắn cờ bản phát hành khay mới hơn</td></tr>
  <tr><td align="left" nowrap><b>Bác sĩ, nhật ký, bảng điều khiển</b></td><td align="left">Chẩn đoán bằng một cú nhấp chuột, nhật ký máy chủ và bảng điều khiển từ liên kết cổng</td></tr>
  <tr><td align="left" nowrap><b>Chỉ dành cho khay, bắt đầu khi đăng nhập</b></td><td align="left">Không có biểu tượng bến tàu; tuân theo không gian hoạt động, bao gồm các ứng dụng toàn màn hình; khởi chạy tùy chọn khi đăng nhập</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura hoặc mới hơn. Bản phát hành mới nhất <b>v0.1.22</b>; <b>1.600 lượt tải + DMG</b> trên các bản phát hành kể từ ngày 16 tháng 11 năm 2026. Bạn muốn tải xuống? Nhận <code>.dmg</code> từ <a href="https://github.com/zoispag/omniroute-tray/releases">phát hành</a>; bản dựng đã được ký đặc biệt, vì vậy hãy chạy <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> một lần (Homebrew thực hiện việc này cho bạn).<br/>Một dự án cộng đồng của <a href="https://github.com/zoispag">@zoispag</a> (MIT), không phải là bản phát hành OmniRoute chính thức.</sub>

<br/>

## Riêng tư & Ưu tiên cục bộ

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Riêng tư và ưu tiên cục bộ — gateway và control plane của OmniRoute chạy trên máy của bạn. Prompt được gửi đến nhà cung cấp upstream được chọn cho từng yêu cầu; OmniRoute không thêm bước xử lý prompt nào trên máy chủ lưu trữ và telemetry bị tắt theo mặc định. Thông tin xác thực được mã hóa khi lưu trữ bằng AES-256-GCM; các cơ chế kiểm soát bao gồm giới hạn phạm vi API key, lọc IP, giới hạn tốc độ, bảo vệ chống prompt injection, loại bỏ header upstream, che giấu PII khi người dùng chọn, lỗi đã được làm sạch và nhật ký kiểm toán SQLite cục bộ. OmniRoute được cấp phép theo MIT và có thể tự lưu trữ."/>

<sub>📖 [Ủy quyền](docs/architecture/AUTHZ_GUIDE.md) · [Cơ chế bảo vệ](docs/security/GUARDRAILS.md) · [Tuân thủ](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## CLI đầy đủ, MCP và A2A

> OmniRoute cung cấp một ứng dụng dòng lệnh với **91 lệnh và nhóm lệnh cấp cao nhất** (754 lệnh nếu tính cả các lệnh con), một **máy chủ MCP với 110 công cụ và 33 phạm vi**, cùng một **agent A2A với 6 kỹ năng**. Script, terminal và agent AI đều có thể vận hành cùng một gateway.

### CLI thực thụ, không chỉ có `start`

```bash
omniroute                 # khởi động gateway và dashboard (cổng 20128)
omniroute setup           # trình hướng dẫn thiết lập lần chạy đầu tiên
omniroute repl            # trò chuyện tương tác trong terminal (/model /combo /skill /memory)
omniroute chat "hello"    # prompt một lần; cũng đọc --file hoặc --stdin
omniroute doctor          # kiểm tra cấu hình, cơ sở dữ liệu, cổng, runtime Node và các phụ thuộc native
```

Cờ toàn cục `--output table|json|jsonl|csv` giúp sử dụng cùng các lệnh này trong script và CI.

### Chế độ từ xa: CLI trên máy tính xách tay, OmniRoute trên máy chủ

Đăng nhập một lần vào máy chủ từ xa. CLI lưu máy chủ đó dưới dạng một **context**, sau đó các lệnh tiếp theo sẽ chạy trên máy chủ đó cho đến khi bạn chuyển lại.

```bash
omniroute connect omniroute.example.com          # yêu cầu mật khẩu, lưu token có phạm vi giới hạn dưới dạng context
omniroute models                                 # chạy trên máy chủ từ xa
omniroute configure codex                        # chọn model từ xa, ghi một profile Codex cục bộ
omniroute tokens create --name ci --scope read   # tạo token hẹp hơn cho một máy khác
omniroute contexts use default                   # chuyển lại máy chủ cục bộ
```

| Phạm vi token | <img width="2000" height="0" alt=""> Quyền được cấp                  |
| ------------- | -------------------------------------------------------------------- |
| `read`        | Liệt kê và kiểm tra: model, trạng thái, nhật ký, mức sử dụng         |
| `write`       | `read` cùng với cấu hình và áp dụng: thiết lập client, key, cấu hình |
| `admin`       | `write` cùng với quản lý: token, nhà cung cấp, dịch vụ, chính sách   |

Một host không kèm giao thức sẽ được gắn `http://` và cổng 20128; truyền URL đầy đủ dạng `https://` khi máy chủ nằm sau TLS. Các route có thể tạo tiến trình luôn chỉ hoạt động trên loopback, bất kể token.
<sub>[Hướng dẫn Chế độ từ xa](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Bản demo terminal động của CLI OmniRoute đang chạy omniroute providers list, omniroute combo list và omniroute health với dữ liệu mẫu, trên nền danh sách luân phiên gồm 91 lệnh và nhóm lệnh cấp cao nhất: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate và nhiều lệnh khác."/>

</div>

### Kết nối một agent

Một agent hoặc mã nguồn của riêng bạn có thể điều khiển việc định tuyến, nhà cung cấp, combo, bộ nhớ đệm, nén và memory thông qua bất kỳ giao diện nào sau đây. Các đường dẫn HTTP được gateway cung cấp, mặc định tại `http://localhost:20128`.

| Giao diện               | Endpoint hoặc lệnh         | Dùng cho                                                                                   |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------ |
| MCP qua stdio           | `omniroute --mcp`          | Claude Desktop, Cursor và các client MCP cục bộ khác                                       |
| MCP qua Streamable HTTP | `/api/mcp/stream`          | Client MCP từ xa: 110 công cụ, 33 phạm vi, mọi lệnh gọi đều được ghi vào nhật ký kiểm toán |
| MCP qua SSE             | `/api/mcp/sse`             | Các client vẫn sử dụng giao thức truyền tải SSE                                            |
| Khám phá A2A            | `/.well-known/agent.json`  | Agent Card: cho các agent khác biết OmniRoute có thể làm gì                                |
| Thực thi A2A            | `POST /a2a`                | Tác vụ JSON-RPC 2.0, đồng bộ hoặc truyền theo luồng qua SSE, trên 6 kỹ năng                |
| REST API                | `/v1/*`                    | Chat, Responses, embeddings, hình ảnh, âm thanh và OCR tương thích với OpenAI              |
| Webhook                 | `/api/webhooks`            | Sự kiện gửi đến Slack, Discord, Telegram hoặc bất kỳ URL nào có ký HMAC                    |
| CLI từ xa               | `omniroute connect <host>` | Điều khiển một instance từ xa bằng token truy cập có phạm vi                               |

Sáu kỹ năng A2A là `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` và `list-capabilities`.

**Trước khi kết nối:**

- **MCP qua HTTP được tắt khi khởi động.** Bật bằng `omniroute mcp enable --transport streamable-http` hoặc từ trang Endpoints của dashboard. Mỗi lần chỉ có một giao thức truyền tải HTTP hoạt động: `streamable-http` cung cấp `/api/mcp/stream`, còn `sse` cung cấp `/api/mcp/sse`.
- **A2A được tắt khi khởi động.** Bật tính năng này trên trang Endpoints của dashboard. Khi đó, `POST /a2a` tuân theo cùng các quy tắc API key như `/v1`.
- **MCP từ xa cần key phù hợp.** Theo mặc định, `/api/mcp/*` chỉ phản hồi các yêu cầu từ loopback. Từ một host khác, hãy gửi key có `manage` hoặc `admin` (tất cả công cụ), hoặc có `mcp:connect` cùng các phạm vi của những công cụ bạn cần. Với các key không có `manage`/`admin`, phạm vi công cụ luôn được thực thi.

```bash
# Cung cấp bộ công cụ OmniRoute cho Claude Code thông qua MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[Máy chủ MCP](docs/frameworks/MCP-SERVER.md) · [Máy chủ A2A](docs/frameworks/A2A-SERVER.md) · [Các giao thức tác tử](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhook](docs/frameworks/WEBHOOKS.md) · [Các cấp độ bảo vệ tuyến](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## Tiết kiệm 15–95% token — Tự động

### Cách hoạt động — pipeline, kiến trúc & phép tính mức tiết kiệm

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="Pipeline nén OmniRoute: một yêu cầu 10.000 token từ client đi qua 13 engine có thể kết hợp — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra và OmniGlyph — và có thể đến nhà cung cấp với khoảng 1.080 token trong ví dụ xếp chồng được ghi nhận. Nội dung có cấu trúc được bảo vệ bằng các bộ bảo toàn và cổng độ trung thực theo từng bước; các chế độ mất mát hoặc thử nghiệm được chỉ định rõ có thể biến đổi nội dung đủ điều kiện."/>

Combo xếp chồng mặc định chạy `RTK → Caveman`. Khi cả hai cùng tác động lên payload tool/context, mức tiết kiệm được cộng dồn:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Các khối mã, URL, JSON và dữ liệu có cấu trúc **luôn được engine bảo toàn bảo vệ**.

> **Tại sao phải dùng nhiều token khi chỉ vài token là đủ?** Mọi yêu cầu đều đi qua **pipeline nén** của OmniRoute một cách **minh bạch** — không cần thay đổi client. Hiện pipeline này là một **stack gồm 13 engine có thể kết hợp**, chạy theo thứ tự và có thể phối hợp tùy từng combo định tuyến — dựa trên các ý tưởng từ [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua), và [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### Stack gồm 13 engine

Các engine chạy theo thứ tự trong pipeline; mỗi engine có thể được bật/tắt và cấu hình độc lập cho từng combo:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">Chức năng</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Loại bỏ nội dung lặp lại giữa các lượt (dựa trên địa chỉ nội dung, xuyên suốt các lượt)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Lưu trữ các khối lớn phía sau các marker truy xuất, chỉ lấy khi cần</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Cắt khoảng trắng + URL hình ảnh (baseline nhẹ về độ trễ)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Lọc, loại trùng lặp và cắt ngắn kết quả tool thông minh (nhận biết command)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON ưu tiên không mất dữ liệu + nén chẩn đoán có giới hạn cho đầu ra shell/patch/search/build (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Nén dạng bảng không mất dữ liệu cho các mảng JSON (~30%) thông qua codec <b>GCF</b> được vendored</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Chấm điểm câu theo phương pháp trích xuất dựa trên truy vấn cuối cùng của người dùng</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Nén văn bản theo quy tắc (~65–75% trên đầu ra)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Tóm tắt + làm cũ dần các lượt trước</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Loại bỏ ngữ nghĩa bằng ML thông qua MobileBERT ONNX — an toàn với code, bất đồng bộ</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Loại bỏ token theo heuristic với một tầng model nhỏ (SLM) tùy chọn</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Mã hóa context thành hình ảnh mang tính thử nghiệm cho Claude Fable 5 đã được đo lường trên đường truyền Anthropic trực tiếp; các transformer GPT 5.6 vẫn fail-closed trong khi chờ biên nhận từ nhà cung cấp. Bốn profile nén (aggressive mặc định, balanced, coding-safe, passthrough) (mạnh nhất; phải opt-in)</td></tr>
</table>

Các khối mã, URL và dữ liệu có cấu trúc **luôn được bảo toàn chính xác từng byte**. **Preset một lần nhấp** kết hợp các engine:

<table>
  <tr><th align="left">Chế độ</th><th align="left">Mức tiết kiệm</th><th align="left"><img width="2000" height="0" alt=""> Phù hợp nhất cho</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Mặc định an toàn, luôn bật</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Lập trình hằng ngày</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Các phiên làm việc dài, nhiều tool</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Mức tiết kiệm tối đa</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Đầu ra shell/test/build/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Prompt kết hợp + log tool</td></tr>
</table>

**Ví dụ thực tế — chế độ Standard:**

> **Trước (69 token):** _"Lý do component React của bạn render lại có thể là vì bạn đang tạo một tham chiếu object mới ở mỗi chu kỳ render. Khi truyền một object inline làm prop, phép so sánh nông của React sẽ thấy đó là một object khác mỗi lần, từ đó kích hoạt việc render lại. Tôi khuyến nghị sử dụng useMemo để ghi nhớ object."_
>
> **Sau (19 token):** _"Tham chiếu object mới ở mỗi lần render. Prop object inline = tham chiếu mới = render lại. Bọc bằng useMemo."_
>
> **Cùng một câu trả lời. Ít hơn 72% token. Không mất độ chính xác.** ✅

**Ví dụ PT-BR — chế độ [Troglodita](https://github.com/leninejunior/troglodita):**

> **Trước (42 token):** _"Vấn đề là component đang re-render vì một tham chiếu object mới được tạo trong mỗi chu kỳ render. Tôi khuyên dùng useMemo."_
>
> **Sau (12 token):** _"Re-render: tham chiếu mới mỗi chu kỳ (object inline được tạo lại). Dùng `useMemo`."_
>
> **Cùng một câu trả lời. Ít hơn ~70% token. Độ chính xác kỹ thuật vẫn nguyên vẹn.** ✅

<br/>

### Vượt ra ngoài các engine — kiểu đầu ra, bộ điều chỉnh thích ứng và quyền kiểm soát theo từng request

Định hình câu trả lời, nhắm đến context window của model hoặc chọn kế hoạch nén cho từng request.

#### Kiểu đầu ra

| Kiểu                            | <img width="2000" height="0" alt=""> Mô tả                                           |
| ------------------------------- | ------------------------------------------------------------------------------------ |
| Văn xuôi súc tích               | Cắt bỏ phần thừa và cách diễn đạt dè dặt nhưng vẫn giữ chi tiết kỹ thuật.            |
| Ít code hơn                     | Yêu cầu thay đổi nhỏ nhất có thể hoạt động và tái sử dụng code hiện có.              |
| Ponytail (senior dev lười)      | Kiểm tra những gì có thể tái sử dụng hoặc loại bỏ và yêu cầu sửa nguyên nhân gốc.    |
| Tôi bị ADHD (ưu tiên hành động) | Bắt đầu bằng hành động, đánh số các bước và kết thúc bằng một bước tiếp theo cụ thể. |
| CJK súc tích (文言)             | Sử dụng tiếng Trung cổ điển súc tích. Có sẵn cho `zh`.                               |

Mỗi kiểu có các cường độ `lite`, `full` và `ultra`. Thêm một kiểu bằng một mục trong registry kiểu đầu ra.

#### Ngân sách context thích ứng

| Thiết lập | Các tùy chọn                                                                                                                                                                                       |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Policy    | `reserve-output` (mặc định) dành riêng chỗ cho câu trả lời và một khoảng an toàn. `percentage` sử dụng một phần context window. `absolute` đặt một mục tiêu token cố định.                         |
| Mode      | `floor` có thể nâng kế hoạch đã chọn để phù hợp với context window. `replace-autotrigger` sử dụng ngân sách cho việc tự động nâng cấp. `off` giữ nguyên trình kích hoạt tự động theo ngưỡng token. |

#### Nơi quyết định việc nén

| Thứ tự | <img width="2000" height="0" alt=""> Nguồn                                 |
| ------ | -------------------------------------------------------------------------- |
| 1      | Header request `x-omniroute-compression` được nhận diện                    |
| 2      | Ghi đè routing combo                                                       |
| 3      | Profile có tên đang hoạt động                                              |
| 4      | Ngân sách context thích ứng hoặc trình kích hoạt tự động theo ngưỡng token |
| 5      | Mặc định của bảng điều khiển nén                                           |
| 6      | Tắt khi không có kế hoạch nào được áp dụng                                 |

Công tắc nén toàn cục được ưu tiên hơn bảng này. Header response `X-OmniRoute-Compression` báo cáo `<mode>; source=<source>`.

[Hướng dẫn nén](docs/compression/COMPRESSION_GUIDE.md) · [Nén RTK](docs/compression/RTK_COMPRESSION.md) · [Các engine nén](docs/compression/COMPRESSION_ENGINES.md)

Bộ kiểm thử eval tùy chọn (`npm run eval:compression`) so sánh độ trung thực của response và mức tiết kiệm token trên một corpus cố định.

<br/>

<a id="quick-start"></a>

# Bắt đầu nhanh

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="Bắt đầu nhanh với OmniRoute trong sáu bước. Kiểm tra bằng node --version để xác nhận Node.js 22.22.2 trở lên trong nhánh 22.x, hoặc 24.x, 25.x hay 26.x. Chạy npm install -g omniroute, sau đó chạy omniroute. Mở bảng điều khiển tại http://localhost:20128, đặt mật khẩu và kết nối một provider. Trong API Keys, tạo một khóa OmniRoute và lưu lại khi được hiển thị. Gửi một POST đến /v1/chat/completions với model auto. GET /v1/models liệt kê những gì khóa của bạn có thể truy cập. Chạy omniroute configure codex hoặc omniroute run claude --model auto để kết nối công cụ lập trình của bạn.">

<sub>Phạm vi Node.js lấy từ <code>engines.node</code> trong <a href="package.json">package.json</a>. Nếu không có mật khẩu bảng điều khiển, bạn không thể thêm provider trong quá trình thiết lập. Thiết lập công cụ thủ công: <a href="docs/guides/CLI-INTEGRATIONS.md">Tích hợp CLI</a>.</sub>

**Request đầu tiên**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Kiểm tra những model mà khóa của bạn có thể truy cập**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Thiết lập công cụ thủ công**

```txt
Base URL: http://localhost:20128/v1
API Key:  [khóa lấy từ Dashboard → API Keys]
Model:    auto            (định tuyến giữa các kết nối đủ điều kiện — hoặc chọn provider/model)
```

> [!IMPORTANT]
> **Chọn provider.** Chọn provider có điều khoản hiện tại và hạn mức phù hợp với trường hợp sử dụng của bạn. Các gói miễn phí có thể yêu cầu đăng ký, phê duyệt hoặc phương thức thanh toán. Xem [Hướng dẫn về các gói miễn phí](docs/getting-started/FREE-TIERS-GUIDE.md); khả năng sử dụng không cần khóa không được đảm bảo và các provider được đánh dấu `tos: avoid` sẽ bị loại khỏi `auto` theo mặc định.

> [!TIP]
> **Cảnh báo khi cài đặt.** `npm warn ERESOLVE` và các cảnh báo về dependency ngang hàng [không gây hại](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Cài đặt khi đã chặn các lifecycle hook.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> Cây consumer của npm cung cấp bản dựng sẵn SQLite, liên kết wreq dành riêng cho từng nền tảng
> và runtime CPU ONNX tùy chọn. Nếu bạn đã lưu thông tin xác thực CLI trong chuỗi khóa
> hệ thống, hãy chạy `omniroute runtime repair --keytar` để chuẩn bị liên kết đó
> một cách rõ ràng. Xem [khắc phục sự cố khi cài đặt npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web và các nhà cung cấp cookie web khác.** Gói npm bao gồm Playwright nhưng không bao gồm tệp nhị phân Chromium. Xem ghi chú [thiết lập Chromium cho Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) trước khi thực hiện yêu cầu đầu tiên tới nhà cung cấp web.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Các phương thức cài đặt khác</b><br/>
      Docker, mã nguồn, pnpm, Arch Linux và ứng dụng máy tính.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Hướng dẫn thiết lập → Phương thức cài đặt</a> · <a href="docs/guides/DOCKER_GUIDE.md">Hướng dẫn Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Có vấn đề gì không?</b><br/>
      <code>omniroute doctor</code> kiểm tra cơ sở dữ liệu và endpoint kiểm tra tình trạng máy chủ.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Khắc phục sự cố</a></sub>
    </td>
  </tr>
</table>

**Các ứng dụng không thể gửi header tùy chỉnh**

OmniRoute cũng cung cấp các bí danh tương thích có gắn mã thông báo:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Chỉ sử dụng các bí danh này cho những ứng dụng không thể đính kèm `Authorization: Bearer ...`. Xác thực bằng header vẫn là phương thức được ưu tiên.

<br/>

<br/>

## Thêm phương thức cài đặt — Docker, mã nguồn, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` theo dõi SemVer ổn định **đã phát hành** cao nhất. Nó không theo dõi git `main`. Ghim `:X.Y.Z` cho GitOps. Xem [Các kênh phát hành Docker](docs/guides/DOCKER_GUIDE.md#release-channels). Image cố định **`OMNIROUTE_MEMORY_MB=1024`**. Mức này đủ cho dashboard và một phiên trò chuyện nhẹ. Các **tác nhân lập trình** (`POST /v1/responses` từ Claude Code, Codex, Grok, …) cần heap V8 lớn hơn nhiều, nếu không tiến trình sẽ gặp `FATAL ERROR` ở khoảng ~12 GiB khi có hai ngữ cảnh dài chồng lấn. Đặt kích thước container lớn hơn heap (các bộ đệm native nằm ngoài V8):

| <img width="2000" height="0" alt=""> Khối lượng công việc | Heap (`-e OMNIROUTE_MEMORY_MB`) | Container (`--memory`) |
| --------------------------------------------------------- | ------------------------------- | ---------------------- |
| Dashboard / trò chuyện nhẹ                                | `1024` (mặc định của image)     | ≥2 g                   |
| Một tác nhân lập trình                                    | `8192`                          | ≥10 g                  |
| Hai `/v1/responses` dài chạy đồng thời                    | `10240`–`12288`                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Bảng đầy đủ: [Hướng dẫn Docker — RAM thời gian chạy](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Kênh Docker tiền phát hành:** `diegosouzapw/omniroute:next` và
> `diegosouzapw/omniroute:next-web` theo dõi nhánh `release/v*`
> mặc định hiện tại. Các tag có thể thay đổi này chỉ dành cho việc kiểm thử các bản sửa
> chưa phát hành và **không được hỗ trợ cho môi trường production**. Xem
> [Các kênh phát hành Docker](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Lệnh cài đặt tiêu chuẩn `bun install` và cài đặt toàn cục (`bun install -g omniroute`) được hỗ trợ thông qua việc phát hiện runtime Bun:

- **`bun:sqlite` tích hợp sẵn**: OmniRoute sử dụng driver `bun:sqlite` tích hợp sẵn của Bun khi chạy dưới Bun, và chuyển sang `better-sqlite3` trên Node.js hoặc `sql.js`.
- **Tự động chọn bundler Webpack trong môi trường dev**: Môi trường phát triển (`bun run dev`) tự động phát hiện Bun và tắt Turbopack để dùng Webpack, nhằm tránh các lỗi không tương thích với binding V8 native. Bản build production (`bun run build`) tuân theo chính xác `OMNIROUTE_USE_TURBOPACK` như trên Node: mặc định dùng Turbopack, dùng `OMNIROUTE_USE_TURBOPACK=0` để build bằng Webpack (`Dockerfile.bun` cung cấp biến này dưới dạng `--build-arg`).
- **Dockerfile chuyên dụng cho Bun**: `Dockerfile.bun` nhiều giai đoạn dành cho các bản triển khai production native trên Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Cài đặt và chạy bằng Bun
bun install
bun run dev
```

**🛠️ Từ mã nguồn**

```bash
cp .env.example .env && npm install
PORT=20128 npm run dev
```

**📦 pnpm**

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core && omniroute
```

**🐧 Arch Linux (AUR)**

```bash
yay -S omniroute-bin && systemctl --user enable --now omniroute.service
```

**🔧 Nix (Flake)**

```bash
# Sử dụng Nix flakes
nix develop
npm run dev

# Hoặc sử dụng devbox
devbox run npm run dev
```

📖 [Hướng dẫn Docker](docs/guides/DOCKER_GUIDE.md) — các profile Compose, HTTPS Caddy, tunnel Cloudflare.

**🦭 Podman**

```bash
# 1. Chuẩn bị thư mục dữ liệu được bind-mount
mkdir -p data

# 2. Chỉ dành cho Podman rootless cục bộ trên Linux (không bao giờ dùng với client Podman Machine từ xa):
podman unshare chown 1000:1000 ./data

# 3. Đặt gợi ý runtime, build image Compose cục bộ và khởi động
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

Trên macOS hoặc Windows, Podman sử dụng Podman Machine từ xa: bỏ qua `podman unshare` và
làm theo [hướng dẫn thư mục dữ liệu theo topology](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Hướng dẫn Podman](contrib/podman/README.md) — build Compose, Podman Machine và
thiết lập Linux/systemd Quadlet.

**Phát triển cục bộ**

Chạy `npm ci`, sau đó chạy `npm run setup:dev` trong bản checkout mã nguồn. Lệnh thiết lập
chuẩn bị các công cụ dev đã được rà soát, kiểm tra các dependency native, tạo hoặc cập nhật
`.env` và cài đặt các hook Husky. Khởi động ứng dụng bằng `npm run dev`.

Để sử dụng runtime headless, không có dashboard, hãy dùng profile Docker `base` (ở trên) hoặc
[Hướng dẫn Termux](docs/guides/TERMUX_GUIDE.md). CLI và dashboard web được phục vụ bởi
cùng một tiến trình trên một cổng, vì vậy hiện chưa có package chỉ dành cho CLI riêng biệt.

<br/>

# OmniRoute trong thực tế

## Hướng dẫn bằng video

Những người sáng tạo cộng đồng đã xuất bản hàng nghìn video về OmniRoute. Sử dụng danh sách phù hợp với những gì bạn cần.

### Nếu bạn muốn xem ai đó thiết lập nó

Hướng dẫn gần đây. Mỗi liên kết đã được kiểm tra YouTube'S oEmbed điểm cuối vào ngày 16-11-2026.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Người sáng tạo                                                    | Nó bao gồm những gì                                                    | Đã xuất bản | Lượt xem tại ảnh chụp nhanh |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------- | --------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Cài đặt và định cấu hình OmniRoute với LLM APIs miễn phí cho Mã Claude | 2026-11-04  |                      55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Kết nối Claude, GPT và Gemini với OmniRoute                            | 2026-10-23  |                       1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Điều hành Đại lý Hermes thông qua OmniRoute (bằng tiếng Ả Rập)         | 2026-11-05  |                      12,711 |

### Nếu bạn muốn những video được xem nhiều nhất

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
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · dặmreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automats</sub></td>
  </tr>
</table>

|   # | người tạo <img width="2000" height="0" alt="">                                 | Nền tảng           | Đã xuất bản | Lượt xem đã biết |
| --: | ------------------------------------------------------------------------------ | ------------------ | ----------- | ---------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                     | Instagram          | 2026-07-18  |        3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                        | Instagram          | 2026-08-05  |        1,454,535 |
|   3 | [Amidia AI & Công nghệ](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)           | YouTube            | 2026-08-21  |        1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)             | YouTube            | 2026-07-26  |          785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                    | Instagram          | 2026-07-02  |          692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)   | TikTok             | 2026-08-06  |          685,788 |
|   7 | [dặmreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok             | 2026-07-29  |          620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)   | TikTok             | 2026-08-09  |          610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                 | YouTube            | 2026-07-22  |          547,609 |
|  10 | [Nick tự động hóa](https://www.youtube.com/shorts/fZIBK_4fKq8)                 | quần short YouTube | 2026-07-18  |          426,596 |

Tiêu đề và chú thích của người sáng tạo là của riêng họ. Một số hứa hẹn nhiều hơn là đảm bảo OmniRoute ; hạn ngạch và điều khoản của nhà cung cấp quyết định những gì bạn thực sự nhận được.

### Nếu bạn muốn những con số

| Nền tảng <img width="2000" height="0" alt=""> |     Video | Lượt xem đã biết |
| --------------------------------------------- | --------: | ---------------: |
| YouTube                                       |     2,241 |       15,777,751 |
| Instagram                                     |       620 |       17,429,503 |
| TikTok                                        |       695 |       11,867,295 |
| **Tổng cộng**                                 | **3,556** |   **45,074,549** |

Ảnh chụp ngày 06-12-2026:** 3.556 video độc đáo** (YouTube 2.241 · TikTok 695 · Instagram 620),** 45.074.549 lượt xem đã biết** ,** 2.155 kênh và hồ sơ** . Các bản sao được hợp nhất theo chuẩn URL, giữ số lượng cao nhất; video chưa có lượt xem vẫn chưa được tính. Thời gian thu thập khác nhau tùy theo nền tảng.

### Nếu bạn làm một video

**Làm một video về OmniRoute?** Mở một [vấn đề](https://github.com/cheaper-inference/OmniRoute/issues/new) hoặc một [cuộc thảo luận](https://github.com/cheaper-inference/OmniRoute/discussions) có liên kết và chúng tôi sẽ thêm nó vào đây.

<br/>

<br/>

<div align="center">

# Cộng đồng & Trợ giúp

> Mọi thứ ở một nơi — đều theo dõi người bảo trì, trò chuyện với cộng đồng hoặc mở một vấn đề.

| Kênh                                                     | Ở đâu/như thế nào                                                                                                             |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — theo người bảo trì                      | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                     |
| 🐙**GitHub** — theo dõi để biết các bản phát hành và mẹo | [@diegosouzapw](https://github.com/diegosouzapw)                                                                              |
| 💬 **Discord**                                           | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                        |
| ✈️ **Telegram**                                          | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                        |
| 🟢**WhatsApp — 🌍 cầu**                                  | [tham gia nhóm](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                              |
| 🟢**WhatsApp — 🇧🇷 Brasil**                               | [tham gia nhóm](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                              |
| 🌍** Trang web**                                         | [omniroute.online](https://omniroute.online)                                                                                  |
| 🌍** Cộng đồng 🌍StHub OmniRoute (miễn phí)**            | [cổng thông tin](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                       |
| 📦** Mã nguồn**                                          | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                      |
| 🐛** Báo cáo lỗi**                                       | [mở một vấn đề](https://github.com/cheaper-inference/OmniRoute/issues) — đính kèm đầu ra `npm run system-info`                |
| 🤝** Đóng góp**                                          | [CONTRIBUTING.md](CONTRIBUTING.md) · [Mô hình phân nhánh và phát hành](docs/ops/BRANCHING_MODEL.md) · chọn `good first issue` |
| 💚** Hỗ trợ dự án**                                      | [Các cách hỗ trợ ↑](#-support-omniroute) · [GitHub Nhà tài trợ](https://github.com/sponsors/diegosouzapw)                     |

</div>

---

<br/>
<br/>

## Ngăn xếp công nghệ

OmniRoute được xây dựng bằng những công nghệ sau, như được khai báo trong [`package.json`](package.json) trên `release/v3.8.55`.

<table>
  <tr><th align="left">Lớp</th><th align="left">Công nghệ</th></tr>
  <tr><td nowrap><b>Runtime</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x từ 22.22.2 và 24.x đến 26.x). Bun 1.4.2 chỉ được ghim để chạy một vài tập lệnh build và một nhánh tương thích ở mức cố gắng tối đa; đây không phải là runtime được hỗ trợ</td></tr>
  <tr><td nowrap><b>Ngôn ngữ</b></td><td>TypeScript 6 cho ứng dụng và streaming engine (<code>src/</code> và <code>open-sse/</code>); CLI <code>omniroute</code> trong <code>bin/</code> là JavaScript dạng ES module</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, cùng với Keak CI UI Kit được vendored (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Cơ sở dữ liệu</b></td><td>SQLite với cơ chế ghi nhật ký WAL thông qua better-sqlite3, cùng chuỗi dự phòng driver — 178 module trong <code>src/lib/db/</code>, 269 migration</td></tr>
  <tr><td nowrap><b>Bộ nhớ</b></td><td>Tìm kiếm toàn văn SQLite FTS5 + vector embedding được lượng tử hóa int8 với typed decay; Qdrant tùy chọn</td></tr>
  <tr><td nowrap><b>Schema</b></td><td>Zod 4 — hợp đồng API và xác thực đầu vào/đầu ra của công cụ MCP</td></tr>
  <tr><td nowrap><b>Giao thức</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 công cụ) + A2A v0.3 (JSON-RPC 2.0 + SSE) với khả năng tương thích client A2A v1.0</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + cầu nối WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Nén</b></td><td>15 engine tích hợp sẵn, bao gồm RTK, Caveman, LLMLingua-2 (ONNX, mặc định là TinyBERT), headroom và OmniGlyph</td></tr>
  <tr><td nowrap><b>Xác thực &amp; bảo mật</b></td><td>OAuth 2.0 (PKCE) + JWT + API key + xác thực theo phạm vi MCP · tùy chọn đăng nhập Entra ID, OIDC và TOTP · AES-256-GCM khi lưu trữ · DOMPurify</td></tr>
  <tr><td nowrap><b>Ẩn danh</b></td><td>wreq-js — giả lập dấu vân tay TLS JA3 / JA4, proxy 3 cấp</td></tr>
  <tr><td nowrap><b>Khả năng phục hồi</b></td><td>Circuit breaker cho provider, cooldown kết nối, khóa model, exponential backoff, adaptive admission</td></tr>
  <tr><td nowrap><b>Ghi nhật ký</b></td><td>pino — nhật ký JSON có cấu trúc với ngữ cảnh request</td></tr>
  <tr><td nowrap><b>Kiểm thử</b></td><td>Trình chạy kiểm thử Node.js + Vitest + Playwright — hơn 9.500 tệp kiểm thử trong <code>tests/</code> (unit, integration, E2E, bảo mật, hệ sinh thái)</td></tr>
  <tr><td nowrap><b>Nền tảng</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — phát hành npm thông qua Trusted Publishing (OIDC) và image Docker Hub khi phát hành</td></tr>
  <tr><td nowrap><b>Liên kết</b></td><td><a href="https://omniroute.online">Trang web</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Tài liệu

Mọi tệp Markdown trong [`docs/`](docs/) bên ngoài bản dịch đều được liên kết bên dưới, cộng với các tài liệu nằm ở nơi khác trong kho lưu trữ (hướng dẫn đóng góp, nhật ký thay đổi, gói READMEs, tệp OpenAPI ). Chỉ mục có thể tìm kiếm là [`docs/README.md`](docs/README.md). Bản dịch sang 66 ngôn ngữ đều ở dạng [`docs/i18n/`](docs/i18n/README.md).

| Nếu bạn…                                                  | <img width="2000" height="0" alt=""> Đọc đầu tiên              | Sau đó duyệt                     |
| --------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------- |
| mới làm quen với OmniRoute                                | [chỉ mục tài liệu](docs/README.md)                             | [13 tài liệu](#docs-start)       |
| đang triển khai hoặc vận hành máy chủ                     | [hướng dẫn Docker](docs/guides/DOCKER_GUIDE.md)                | [24 tài liệu](#docs-deploy)      |
| muốn kiểm soát cách các yêu cầu được định tuyến           | [Động cơ tự động kết hợp](docs/routing/AUTO-COMBO.md)          | [20 tài liệu](#docs-routing)     |
| muốn theo dõi chi tiêu và hạn ngạch                       | [Theo dõi chi phí và chi tiêu](docs/guides/COST_TRACKING.md)   | [10 tài liệu](#docs-usage)       |
| đang kết nối một nhà cung cấp cụ thể                      | [Tham khảo nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md) | [33 tài liệu](#docs-providers)   |
| muốn lưu mã thông báo hoặc thêm ngữ cảnh                  | [Hướng dẫn nén](docs/compression/COMPRESSION_GUIDE.md)         | [11 tài liệu](#docs-compression) |
| sử dụng công cụ mã hóa hoặc CLI đa tuyến                  | [tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)                | [17 tài liệu](#docs-cli)         |
| đang xây dựng để chống lại API                            | [tham khảo API](docs/reference/API_REFERENCE.md)               | [17 tài liệu](#docs-api)         |
| muốn mở rộng OmniRoute hoặc xem lưu lượng truy cập của nó | [Thị trường plugin](docs/frameworks/PLUGIN_MARKETPLACE.md)     | [16 tài liệu](#docs-extend)      |
| định tuyến lưu lượng truy cập ngược dòng thông qua proxy  | [Hướng dẫn ủy quyền](docs/ops/PROXY_GUIDE.md)                  | [6 tài liệu](#docs-network)      |
| đang xem xét an ninh                                      | [Chính sách bảo mật](SECURITY.md)                              | [17 tài liệu](#docs-security)    |
| muốn hiểu mật mã                                          | [Ngành kiến trúc](docs/architecture/ARCHITECTURE.md)           | [10 tài liệu](#docs-internals)   |
| muốn đóng góp                                             | [Đóng góp](CONTRIBUTING.md)                                    | [25 tài liệu](#docs-project)     |
| đang tìm kiếm ghi chú tài sản                             | [Biểu tượng cờ](docs/assets/flags/README.md)                   | [1 tài liệu](#docs-records)      |

<a id="docs-start"></a>

### Nếu bạn chưa quen với OmniRoute

Cài đặt, kết nối nhà cung cấp đầu tiên và tìm hiểu bảng điều khiển. Chủ thể:** Bắt đầu** .

| Tài liệu                                                              | <img width="2000" height="0" alt=""> Nó trả lời cái gì                                                      | Tài liệu                                   |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [chỉ mục tài liệu](docs/README.md)                                    | Chỉ mục có thể điều hướng của toàn bộ bộ tài liệu, được nhóm theo mục đích                                  | `docs/README.md`                           |
| [Hướng dẫn bắt đầu nhanh](docs/getting-started/QUICK-START.md)        | Cài đặt, kết nối nhà cung cấp đủ điều kiện và trỏ IDE của bạn vào OmniRoute                                 | `docs/getting-started/QUICK-START.md`      |
| [Hướng dẫn nhà cung cấp](docs/getting-started/PROVIDERS-GUIDE.md)     | Nhà cung cấp là gì và cách kết nối các mô hình AI với OmniRoute                                             | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Hướng dẫn về bậc miễn phí](docs/getting-started/FREE-TIERS-GUIDE.md) | Cách thức hoạt động của quyền truy cập miễn phí của nhà cung cấp và cách kết hợp nó một cách có trách nhiệm | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Hướng dẫn tự động kết hợp](docs/getting-started/AUTO-COMBO-GUIDE.md) | Giới thiệu cho người mới bắt đầu về việc cho phép OmniRoute chọn mô hình theo yêu cầu                       | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Nhà cung cấp cookie web](docs/getting-started/WEB-COOKIE-GUIDE.md)   | Sử dụng dịch vụ AI thông qua phiên trình duyệt hiện tại của bạn thay vì khóa API                            | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Hướng dẫn tự lưu trữ](docs/getting-started/SELF_HOST_GUIDE.md)       | Triển khai tự lưu trữ trong 5 phút với Docker Compose                                                       | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Hướng dẫn sử dụng](docs/guides/USER_GUIDE.md)                        | Nhà cung cấp, combo, tích hợp và triển khai CLI                                                             | `docs/guides/USER_GUIDE.md`                |
| [Hướng dẫn thiết lập](docs/guides/SETUP_GUIDE.md)                     | Mọi phương pháp cài đặt, cấu hình công cụ CLI, thiết lập MCP/A2A và điều chỉnh thời gian chờ                | `docs/guides/SETUP_GUIDE.md`               |
| [Thư viện tính năng](docs/guides/FEATURES.md)                         | Tham quan trực quan từng phần bảng điều khiển                                                               | `docs/guides/FEATURES.md`                  |
| [Bậc](docs/guides/TIERS.md)                                           | Cách các nhà cung cấp được nhóm thành ba tầng kinh tế để định tuyến                                         | `docs/guides/TIERS.md`                     |
| [Khắc phục sự cố](docs/guides/TROUBLESHOOTING.md)                     | Các sự cố thường gặp và cách khắc phục, bao gồm cả cảnh báo cài đặt                                         | `docs/guides/TROUBLESHOOTING.md`           |
| [Hướng dẫn gỡ cài đặt](docs/guides/UNINSTALL.md)                      | Loại bỏ sạch cho mọi phương pháp cài đặt                                                                    | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Nếu bạn đang triển khai hoặc vận hành một máy chủ

Chạy OmniRoute trên máy tính xách tay, VPS, nền tảng container hoặc điện thoại và định cấu hình nó. Chủ thể:** Cài đặt, triển khai và cấu hình** .

| Tài liệu <img width="2000" height="0" alt="">                       | Nó trả lời cái gì                                                                 | Tài liệu                                  |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------- |
| [hướng dẫn Docker](docs/guides/DOCKER_GUIDE.md)                     | chạy Docker, Soạn hồ sơ, Caddy HTTPS, đường hầm và thẻ hình ảnh                   | `docs/guides/DOCKER_GUIDE.md`             |
| [Hướng dẫn Podman](contrib/podman/README.md)                        | Podman soạn thảo và tích hợp hệ thống Quadlet, ghi chú SELinux                    | `contrib/podman/README.md`                |
| [Gói Linux VPS không đầu](contrib/vps/README.md)                    | Chạy hình ảnh máy chủ đã xuất bản trên Linux VPS mà không cần máy tính để bàn     | `contrib/vps/README.md`                   |
| [người trợ giúp Windows](contrib/windows/README.md)                 | Bấm đúp vào tập lệnh để chạy OmniRoute từ kiểm tra nguồn Windows                  | `contrib/windows/README.md`               |
| [VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                               | triển khai VM + nginx + Cloudflare, từ đầu đến cuối                               | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Triển khai Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)            | Triển khai lên Fly.io với bộ lưu trữ liên tục                                     | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Triển khai Kubernetes](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)    | Tùy chỉnh lớp phủ cho k3 và k8, cùng với biểu đồ Helm                             | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Chế độ không đầu](docs/guides/HEADLESS.md)                         | Chỉ chạy proxy `/v1/*` mà không có bảng điều khiển                                | `docs/guides/HEADLESS.md`                 |
| [Hướng dẫn máy tính để bàn Electron](docs/guides/ELECTRON_GUIDE.md) | Ứng dụng máy tính để bàn cho Windows, macOS và Linux                              | `docs/guides/ELECTRON_GUIDE.md`           |
| [nguồn ứng dụng Electron](electron/README.md)                       | Cách xây dựng và đóng gói trình bao bọc máy tính để bàn                           | `electron/README.md`                      |
| [Hướng dẫn về Termux](docs/guides/TERMUX_GUIDE.md)                  | Chạy OmniRoute dưới dạng máy chủ không đầu trên Android                           | `docs/guides/TERMUX_GUIDE.md`             |
| [hướng dẫn PWA](docs/guides/PWA_GUIDE.md)                           | Cài đặt bảng thông tin dưới dạng Ứng dụng web lũy tiến                            | `docs/guides/PWA_GUIDE.md`                |
| [Ollama + Docker địa phương](docs/guides/LOCAL_OLLAMA_DOCKER.md)    | OmniRoute trong Docker với Ollama chạy trên máy chủ                               | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Á hậu người mẫu Docker](docs/guides/DOCKER_MODEL_RUNNER.md)        | Sử dụng Docker Model Runner làm nhà cung cấp địa phương                           | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Vùng chứa đăng nhập trình duyệt](docker/vnc-browser/README.md)     | Trình duyệt riêng biệt dành cho nhà cung cấp cần đăng nhập web tương tác          | `docker/vnc-browser/README.md`            |
| [Chế độ từ xa](docs/guides/REMOTE-MODE.md)                          | Lái OmniRoute từ xa từ CLI máy tính xách tay của bạn bằng mã thông báo có phạm vi | `docs/guides/REMOTE-MODE.md`              |
| [Hướng dẫn đường hầm](docs/ops/TUNNELS_GUIDE.md)                    | Hiển thị công khai máy chủ cục bộ thông qua các đường hầm                         | `docs/ops/TUNNELS_GUIDE.md`               |
| [Cấu hình sản xuất Redis](docs/ops/REDIS_PRODUCTION_CONFIG.md)      | Redis tùy chọn cho bộ nhớ đệm, mối quan hệ và thiết lập đa phiên bản              | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Hướng dẫn cơ sở dữ liệu](docs/ops/DATABASE_GUIDE.md)               | Lược đồ, di chuyển và hoạt động cơ sở dữ liệu                                     | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Thời gian chạy](docs/ops/SQLITE_RUNTIME.md)                 | Trình điều khiển SQLite được giải quyết như thế nào khi khởi động                 | `docs/ops/SQLITE_RUNTIME.md`              |
| [Biến môi trường](docs/reference/ENVIRONMENT.md)                    | Mỗi biến `.env` và mặc định của nó                                                | `docs/reference/ENVIRONMENT.md`           |
| [Cờ tính năng](docs/reference/FEATURE_FLAGS.md)                     | Chuyển đổi thời gian chạy và cách thay đổi chúng                                  | `docs/reference/FEATURE_FLAGS.md`         |
| [Xác thực quản lý](docs/guides/MANAGEMENT-AUTH.md)                  | Bốn họ thông tin xác thực có thể ủy quyền các tuyến quản lý                       | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Hướng dẫn i18n](docs/guides/I18N.md)                               | Hỗ trợ 67 ngôn ngữ, quy trình dịch thuật và RTL                                   | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Nếu bạn muốn kiểm soát cách các yêu cầu được định tuyến

Sự kết hợp, chiến lược, dự phòng và ba cơ chế phục hồi. Chủ thể:** Định tuyến, kết hợp và khả năng phục hồi** .

| Tài liệu <img width="2000" height="0" alt="">                                    | Nó trả lời cái gì                                                                   | Tài liệu                                        |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Động cơ tự động kết hợp](docs/routing/AUTO-COMBO.md)                            | Các yếu tố ghi điểm, chiến lược, gói chế độ và khả năng tự phục hồi                 | `docs/routing/AUTO-COMBO.md`                    |
| [Định tuyến đăng ký đầu tiên](docs/routing/SUBSCRIPTION_LADDER.md)               | Ưu tiên các kết nối có gói trước các kết nối trả phí                                | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                             | Từ chối bất kỳ mục tiêu nào không được kiểm chứng miễn phí                          | `docs/routing/STRICT_ZERO_COST.md`              |
| [Công cụ chia sẻ hạn ngạch](docs/routing/QUOTA_SHARE.md)                         | Chia hạn ngạch theo thời gian của tài khoản dùng chung cho các khóa                 | `docs/routing/QUOTA_SHARE.md`                   |
| [Tùy chọn kết nối khóa API](docs/routing/API_KEY_CONNECTION_PREFERENCE.md)       | Định tuyến từng dự án đến tài khoản chính của chính nó với dự phòng                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Danh sách allow/deny tiếp xúc với mô hình](docs/routing/MODEL_EXPOSURE_LIST.md) | Quản lý những mô hình `/v1/models` quảng cáo                                        | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Người mẫu thông minh](docs/routing/MODEL_INTELLIGENCE.md)                       | Tín hiệu chất lượng ELO có nguồn gốc từ đám đông được sử dụng bằng cách định tuyến  | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Định tuyến lý luận](docs/routing/REASONING_ROUTING.md)                          | Quy tắc định tuyến theo nhu cầu lý luận                                             | `docs/routing/REASONING_ROUTING.md`             |
| [Phát lại lý luận](docs/routing/REASONING_REPLAY.md)                             | Phát lại nội dung lý luận cho các nhà cung cấp yêu cầu ở các lượt tiếp theo         | `docs/routing/REASONING_REPLAY.md`              |
| [Định tuyến xác định](docs/routing/DETERMINISTIC_ROUTING.md)                     | Các chiến lược xác định cho mục tự lưu trữ                                          | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Mục nhập OpenAI tự lưu trữ](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)           | Định tuyến `/v1/chat/completions` đến các máy chủ tương thích OpenAI của riêng bạn  | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Lượt trống hợp lệ](docs/routing/EMPTY_TURNS.md)                                 | Cách trợ lý quay mà không có văn bản hiển thị được giữ nguyên                       | `docs/routing/EMPTY_TURNS.md`                   |
| [Chế độ hỗn loạn](docs/guides/CHAOS-MODE.md)                                     | Gửi một nhiệm vụ cho nhiều nhà cung cấp cùng một lúc                                | `docs/guides/CHAOS-MODE.md`                     |
| [Suy nghĩ về ngân sách](docs/guides/THINKING_BUDGET.md)                          | Viết lại các tham số suy nghĩ và lý luận của khách hàng trên đường đến nhà cung cấp | `docs/guides/THINKING_BUDGET.md`                |
| [Hướng dẫn về khả năng phục hồi](docs/architecture/RESILIENCE_GUIDE.md)          | Bộ ngắt mạch, thời gian hồi chiêu kết nối và khóa mô hình                           | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Định tuyến thích ứng](docs/architecture/ADAPTIVE_ROUTING.md)                    | Định tuyến sự kiện, phản hồi chất lượng và khả năng giải thích                      | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Làn đường vào](docs/architecture/admission-lanes.md)                            | Hệ thống hai làn đường, mỗi cổng có cổng nào và báo cáo ở đâu                       | `docs/architecture/admission-lanes.md`          |
| [Chính sách định tuyến](docs/OMNIROUTE_ROUTING_POLICY.md)                        | Thứ tự áp dụng các quy tắc phân bổ, tình trạng, hạn ngạch và độ trễ                 | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Chuyển đổi dự phòng của nhà cung cấp](docs/OMNIROUTE_PROVIDER_FAILOVER.md)      | Cách phân loại lỗi trước khi đưa ra quyết định thử lại                              | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Chuyển giao phân bổ](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                      | Phân bổ so với hạn ngạch nhà cung cấp                                               | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Nếu bạn muốn theo dõi chi tiêu và hạn ngạch

Ước tính chi phí, theo dõi hạn ngạch, ngân sách nhóm và dữ liệu cấp miễn phí. Chủ thể:** Cách sử dụng, hạn ngạch và chi phí** .

| Tài liệu <img width="2000" height="0" alt="">                                   | Nó trả lời cái gì                                                                                       | Tài liệu                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Theo dõi chi phí và chi tiêu](docs/guides/COST_TRACKING.md)                    | Cách ước tính, ghi lại và báo cáo chi phí yêu cầu                                                       | `docs/guides/COST_TRACKING.md`             |
| [Cách sử dụng, hạn ngạch và chi tiêu](docs/guides/USAGE_QUOTA_GUIDE.md)         | Phân tích mức sử dụng, thẻ hạn ngạch và giới hạn cho mỗi khóa                                           | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Trung tâm chi phí nhóm](docs/guides/TEAM_COST_CENTERS.md)                      | Nhóm các khóa dưới một chủ sở hữu thanh toán với ngân sách được chia sẻ                                 | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Mẫu chính](docs/guides/KEY-TEMPLATES.md)                                       | Ảnh chụp nhanh có thể tái sử dụng, không có bí mật của cài đặt khóa API                                 | `docs/guides/KEY-TEMPLATES.md`             |
| [Báo cáo đầu vào được lưu trong bộ nhớ đệm](docs/ops/CACHED_INPUT_REPORTING.md) | Cách hiển thị mã thông báo đọc bộ đệm trong phân tích                                                   | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Hạn ngạch từ xa](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                            | Đo lường từ xa hạn ngạch nhà cung cấp so với kế toán                                                    | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Cấp miễn phí & ngân sách mã thông báo miễn phí](docs/reference/FREE_TIERS.md)  | 33 nhóm có hạn ngạch được công bố và 343 hàng danh mục có quyền truy cập miễn phí                       | `docs/reference/FREE_TIERS.md`             |
| [Xếp hạng nhà cung cấp miễn phí](docs/guides/FREE_PROVIDER_RANKINGS.md)         | Bảng xếp hạng Arena ELO và độ tin cậy của lưu lượng truy cập thực tế dành cho các nhà cung cấp miễn phí | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Giám sát & Khả năng quan sát](docs/ops/MONITORING_GUIDE.md)                    | Điểm cuối, số liệu và nhật ký sức khỏe                                                                  | `docs/ops/MONITORING_GUIDE.md`             |
| [Điều hướng Giám sát & Chi phí](docs/architecture/MONITORING_SECTIONS.md)       | Cấu trúc của trang giám sát và chi phí                                                                  | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Nếu bạn đang kết nối một nhà cung cấp cụ thể

Danh mục nhà cung cấp cộng với hướng dẫn dành cho nhà cung cấp có thiết lập đặc biệt. Chủ thể:** Nhà cung cấp** .

| Tài liệu <img width="2000" height="0" alt="">                                           | Nó trả lời cái gì                                                            | Tài liệu                                           |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------- |
| [Tham khảo nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md)                          | Danh mục được tạo của mọi nhà cung cấp đã đăng ký                            | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Nhà cung cấp đã xóa](docs/reference/REMOVED_PROVIDERS.md)                              | Nhà cung cấp bị xóa theo yêu cầu của nhà điều hành                           | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Bản kê khai plugin nhà cung cấp](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | Bản kê khai khả năng của nhà cung cấp an toàn JSON                           | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude (OAuth)](docs/providers/CLAUDE_CODE.md)                                         | Phục vụ các mô hình Claude thông qua tài khoản Mã Claude                     | `docs/providers/CLAUDE_CODE.md`                    |
| [Mã thông báo thiết lập mã Claude](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)           | Kết nối với mã thông báo `claude setup-token`                                | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [web Claude](docs/providers/CLAUDE_WEB.md)                                              | Yêu cầu định dạng OpenAI thông qua phiên claude.ai đã được xác thực          | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                    | Cầu Codex Phản hồi chuyển qua ChatGPT Web                                    | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web hồ sơ CDP liên tục](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)             | Sử dụng lại cấu hình DevTools Chrome liên tục                                | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Nhà cung cấp máy chủ ứng dụng Codex](docs/guides/CODEX-APP-SERVER-PROVIDER.md)         | Hai cách sử dụng OpenAI Codex qua OmniRoute                                  | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                      | Nhà cung cấp Copilot thử nghiệm và những lưu ý về chính sách của nó          | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                 | Yêu cầu định dạng OpenAI thông qua Microsoft 365 Copilot                     | `docs/providers/COPILOT-M365.md`                   |
| [khóa Cursor API và CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                      | Đặt Cursor đằng sau OmniRoute mà không cần phiên IDE                         | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor trong Docker](docs/providers/CURSOR-DOCKER.md)                                  | thiết lập nhà cung cấp Cursor khi OmniRoute chạy trong vùng chứa             | `docs/providers/CURSOR-DOCKER.md`                  |
| [tạo hình ảnh Cursor](docs/providers/CURSOR_IMAGE.md)                                   | hình ảnh kế hoạch Cursor trên `/v1/images/generations`                       | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed trong Docker](docs/providers/ZED-DOCKER.md)                                        | Nhập tài khoản Zed khi OmniRoute chạy trong vùng chứa                        | `docs/providers/ZED-DOCKER.md`                     |
| [giới thiệu Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                         | Kết nối tài khoản Google One AI (Antigravity)                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [thiết lập Kiro](docs/guides/KIRO_SETUP.md)                                             | Thêm tài khoản Kiro (trợ lý mã hóa được lưu trữ trên máy chủ AWS)            | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                            | Thiết lập rơle tương thích với con người AgentRouter                         | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba và Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)                     | Cách phân chia nhóm nhà cung cấp Alibaba và Qwen                             | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                      | Lộ trình qua ChatPlaygroundAzure của, LMSYS và điểm cuối bối rối             | `docs/providers/CHATPLAYGROUND.md`                 |
| [Con đường quỷ](docs/providers/DEMON_ROUTE.md)                                          | Cổng tương thích OpenAI được lưu trữ bên ngoài                               | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax](docs/providers/MINIMAX_CODE.md)                                               | Định tuyến trò chuyện qua cổng đăng ký MiniMax được quản lý                  | `docs/providers/MINIMAX_CODE.md`                   |
| [Sao chép và Cerebrium](docs/providers/REPLICATE-CEREBRIUM.md)                          | Nhà cung cấp trò chuyện được thêm từ thư mục Free-LLM                        | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Xây dựng phương tiện truyền thông OAuth](docs/providers/grok-cli-media.md)        | Hình ảnh, video và lời nói thông qua kết nối Grok Build                      | `docs/providers/grok-cli-media.md`                 |
| [tạo hình ảnh Grok](docs/guides/GROK_IMAGES.md)                                         | hình ảnh Grok trên `/v1/images/generations`                                  | `docs/guides/GROK_IMAGES.md`                       |
| [đầu vào hình ảnh ZCode](docs/ops/ZCODE_IMAGES.md)                                      | Khối hình ảnh gốc cho người thực thi ZCode                                   | `docs/ops/ZCODE_IMAGES.md`                         |
| [cầu Devin Claude](docs/DEVIN_CLAUDE_BRIDGE.md)                                         | Chạy thật Claude Thời gian chạy mã thông qua OmniRoute'S Anthropic điểm cuối | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal bản địa APIs](docs/integrations/FAL_NATIVE.md)                                     | Chọn tham gia mô hình đa phương thức fal APIs                                | `docs/integrations/FAL_NATIVE.md`                  |
| [Các nút JSON API tùy chỉnh](docs/guides/CUSTOM_JSON_API.md)                            | Kết nối các điểm cuối JSON không nói định dạng OpenAI                        | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Nhập nhà cung cấp từ CSV hoặc JSON](docs/providers/CSV-IMPORT.md)                      | Tạo nhiều kết nối khóa API từ một tệp                                        | `docs/providers/CSV-IMPORT.md`                     |
| [Tiện ích mở rộng đồng bộ hóa phiên trình duyệt](docs/guides/SESSION-SYNC-EXTENSION.md) | Giữ các phiên của nhà cung cấp web được đồng bộ hóa                          | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Nguồn tiện ích đồng bộ hóa phiên](contrib/session-sync/README.md)                      | Tiện ích mở rộng và cầu vòng lặp của Chrome đồng bộ hóa cookie phiên         | `contrib/session-sync/README.md`                   |
| [Xác thực một mô hình tùy chỉnh](docs/guides/MODEL-VALIDATION.md)                       | `omniroute models test-add` trước khi thêm mô hình                           | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Nếu bạn muốn lưu mã thông báo hoặc thêm ngữ cảnh

Công cụ nén nhắc nhở, nguồn ngữ cảnh và bộ nhớ liên tục. Chủ thể:** Nén, bối cảnh và bộ nhớ** .

| Tài liệu <img width="2000" height="0" alt="">                           | Nó trả lời cái gì                                                          | Tài liệu                                         |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------ |
| [Hướng dẫn nén](docs/compression/COMPRESSION_GUIDE.md)                  | Các chế độ, trình kích hoạt và quy trình nén chủ động                      | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Động cơ nén](docs/compression/COMPRESSION_ENGINES.md)                  | Hợp đồng động cơ, đường ống xếp chồng lên nhau và bề mặt dashboard/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK](docs/compression/RTK_COMPRESSION.md)                              | Nén đầu ra lệnh, bộ lọc và phục hồi đầu ra thô                             | `docs/compression/RTK_COMPRESSION.md`            |
| [Định dạng quy tắc nén](docs/compression/COMPRESSION_RULES_FORMAT.md)   | lược đồ gói quy tắc JSON cho Caveman và RTK                                | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Gói ngôn ngữ nén](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)      | Phát hiện ngôn ngữ và soạn thảo gói quy tắc Caveman                        | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Nén mở rộng](docs/compression/EXTENDING_COMPRESSION.md)                | Thêm công cụ hoặc bước của riêng bạn vào đường ống                         | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Chỉnh sửa bối cảnh được ủy quyền](docs/compression/CONTEXT_EDITING.md) | Quản lý bối cảnh chỉ dành cho Claude được ủy quyền cho Anthropic           | `docs/compression/CONTEXT_EDITING.md`            |
| [Ký ức](docs/frameworks/MEMORY.md)                                      | Bộ nhớ đàm thoại liên tục với FTS5 và vectơ                                | `docs/frameworks/MEMORY.md`                      |
| [Bối cảnh Corpus địa phương](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)   | Hiển thị một thư mục tệp văn bản đã được phê duyệt dưới dạng ngữ cảnh      | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [bối cảnh Notion](docs/frameworks/NOTION_CONTEXT.md)                    | Sử dụng không gian làm việc Notion làm nguồn ngữ cảnh                      | `docs/frameworks/NOTION_CONTEXT.md`              |
| [bối cảnh Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                | Sử dụng Obsidian vault làm nguồn ngữ cảnh                                  | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Nếu bạn sử dụng công cụ mã hóa hoặc CLI đa tuyến

Định cấu hình mã hóa CLIs và trình soạn thảo, đồng thời sử dụng lệnh `omniroute`. Chủ thể:** công cụ CLI và tác nhân mã hóa** .

| Tài liệu <img width="2000" height="0" alt="">                           | Nó trả lời cái gì                                                   | Tài liệu                                      |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------- |
| [tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)                         | `setup-*`, `configure` và `run` cho từng công cụ được hỗ trợ        | `docs/guides/CLI-INTEGRATIONS.md`             |
| [tham khảo công cụ CLI](docs/reference/CLI-TOOLS.md)                    | Ghi chú thiết lập cho mỗi công cụ để mã hóa CLIs và trình soạn thảo | `docs/reference/CLI-TOOLS.md`                 |
| [Cấu hình mã Claude](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Trỏ mã Claude vào OmniRoute cục bộ hoặc từ xa                       | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [cấu hình Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)            | Sử dụng Codex CLI với OmniRoute làm phần phụ trợ của nó             | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [tích hợp OpenCode](docs/frameworks/OPENCODE.md)                        | Cách OpenCode đọc danh mục của OmniRoute                            | `docs/frameworks/OPENCODE.md`                 |
| [plugin OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                 | Cài đặt và cấu hình `@omniroute/opencode-plugin-v2`                 | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [gói opencode-plugin-v2](@omniroute/opencode-plugin-v2/README.md)       | Gói README cho plugin OpenCode v2                                   | `@omniroute/opencode-plugin-v2/README.md`     |
| [gói plugin opencode](@omniroute/opencode-plugin/README.md)             | Gói README cho plugin OpenCode v1                                   | `@omniroute/opencode-plugin/README.md`        |
| [gói nhà cung cấp mã mở](@omniroute/opencode-provider/README.md)        | Trình tạo cấu hình kế thừa cho OpenCode                             | `@omniroute/opencode-provider/README.md`      |
| [nhận dạng phiên OpenCode](docs/reference/OPENCODE-SESSION-IDENTITY.md) | Cách giữ id cuộc hội thoại OpenCode qua các lượt                    | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Copilot chuyện (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)        | OmniRoute người mẫu ở VS Mã gốc Copilot Bộ chọn cuộc trò chuyện     | `docs/guides/VSCODE-COPILOT.md`               |
| [đồng hành CLI](docs/guides/CLI-COMPANION.md)                           | Đồng hành bảng điều khiển chỉ sao chép cho CLI                      | `docs/guides/CLI-COMPANION.md`                |
| [danh mục mô hình CLI](docs/guides/CLI-MANUAL-MODELS.md)                | Đọc danh mục và quản lý siêu dữ liệu mô hình thủ công từ CLI        | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [hợp đồng ra mắt CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)              | Bảng kê khai được chia sẻ cho id CLI, khởi chạy và cấu hình         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [kiểm tra khói CLI](docs/guides/CLI-SMOKE-TESTS.md)                     | Khai thác riêng biệt để cài đặt mã hóa CLIs                         | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [xem trước cấu hình CLI](docs/security/CLI-CONFIGURATION.md)            | Cách ủy quyền xem trước và ghi cấu hình                             | `docs/security/CLI-CONFIGURATION.md`          |
| [mã thông báo ID máy CLI](docs/security/CLI_TOKEN.md)                   | Cách các lệnh CLI xác thực với API quản lý cục bộ                   | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Nếu bạn đang xây dựng chống lại API

HTTP API, OpenAPI, MCP, A2A, ACP và các tác nhân đám mây. Chủ thể:**APIs và giao thức đại lý** .

| Tài liệu <img width="2000" height="0" alt="">                              | Nó trả lời cái gì                                                       | Tài liệu                                   |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| [tham khảo API](docs/reference/API_REFERENCE.md)                           | Bề mặt `/v1` công khai và các điểm cuối quản lý được sử dụng nhiều nhất | `docs/reference/API_REFERENCE.md`          |
| [thông số OpenAPI](docs/openapi.yaml)                                      | Thông số kỹ thuật OpenAPI 3.1 có thể đọc được bằng máy                  | `docs/openapi.yaml`                        |
| [khả năng tương thích OpenAI](docs/reference/OPENAI_COMPATIBILITY.md)      | Máy khách API hình OpenAI tại `/v1`                                     | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Sổ tay nhúng](docs/reference/EMBEDDINGS.md)                               | Ghi chú của nhà điều hành cho `POST /v1/embeddings`                     | `docs/reference/EMBEDDINGS.md`             |
| [Ví dụ về mã khởi động nhanh](examples/quickstart/README.md)               | Sao chép-dán các tập lệnh Python, Node.js, PHP và cURL                  | `examples/quickstart/README.md`            |
| [Chiến lược phụ trợ chuyển tiếp](docs/reference/RELAY_BACKEND_STRATEGY.md) | Ba chế độ chuyển tiếp cho `/api/v1/relay/chat/completions`              | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Xử lý sự cố rơle](docs/reference/RELAY_TROUBLESHOOTING.md)                | vấn đề về chuyển tiếp Vercel, Deno và Cloudflare                        | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Hướng dẫn máy chủ MCP](docs/frameworks/MCP-SERVER.md)                     | Lắp đặt, vận chuyển và tham khảo 110 công cụ                            | `docs/frameworks/MCP-SERVER.md`            |
| [Máy chủ MCP README](open-sse/mcp-server/README.md)                        | 110 công cụ MCP, cấu hình IDE, máy khách Python/TS/Go                   | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                      | Tích hợp máy chủ MCP từ tài liệu sang Markdown                          | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Chỉ số tích hợp](docs/integrations/README.md)                             | Các dịch vụ và công cụ bên ngoài tích hợp với OmniRoute                 | `docs/integrations/README.md`              |
| [Hướng dẫn máy chủ A2A](docs/frameworks/A2A-SERVER.md)                     | Thẻ đại lý, nhiệm vụ, kỹ năng và phát trực tuyến                        | `docs/frameworks/A2A-SERVER.md`            |
| [Máy chủ A2A README](src/lib/a2a/README.md)                                | Giao thức, kỹ năng và quản lý tác vụ JSON-RPC 2.0                       | `src/lib/a2a/README.md`                    |
| [Hướng dẫn giao thức đại lý](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)     | Khi nào nên sử dụng A2A, ACP hoặc tác nhân đám mây                      | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                              | Cơ quan đăng ký Giao thức Khách hàng Đại lý và trình khởi chạy CLI      | `docs/frameworks/ACP.md`                   |
| [Đại lý đám mây](docs/frameworks/CLOUD_AGENT.md)                           | Phối hợp Codex Cloud, Cursor, Devin và Jules                            | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                              | Định tuyến lại lưu lượng truy cập IDE của đại lý HTTPS qua OmniRoute    | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Nếu bạn muốn mở rộng OmniRoute hoặc xem lưu lượng truy cập của nó

Plugin, kỹ năng, dịch vụ nhúng, webhook, xuất và studio. Chủ thể:** Mở rộng và quan sát** .

| Tài liệu <img width="2000" height="0" alt="">                     | Nó trả lời cái gì                                                            | Tài liệu                                 |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------- |
| [Thị trường plugin](docs/frameworks/PLUGIN_MARKETPLACE.md)        | Các plugin máy chủ độc lập và cách cài đặt chúng                             | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [Hệ thống plugin CLI](docs/frameworks/PLUGINS.md)                 | Mở rộng `omniroute` CLI bằng các plugin `omniroute-cmd-*`                    | `docs/frameworks/PLUGINS.md`             |
| [plugin SDK](docs/frameworks/PLUGIN_SDK.md)                       | Tham khảo plugin API                                                         | `docs/frameworks/PLUGIN_SDK.md`          |
| [Ví dụ về plugin Langfuse](examples/plugins/langfuse/README.md)   | Phát ra dấu vết Langfuse cho mỗi lần hoàn thành định tuyến                   | `examples/plugins/langfuse/README.md`    |
| [Khung kỹ năng](docs/frameworks/SKILLS.md)                        | Khả năng tái sử dụng cho các mô hình và người vận hành                       | `docs/frameworks/SKILLS.md`              |
| [Danh mục kỹ năng đại lý](docs/frameworks/AGENT-SKILLS.md)        | Tệp SKILL.md dạy các tác nhân sử dụng OmniRoute                              | `docs/frameworks/AGENT-SKILLS.md`        |
| [Dịch vụ nhúng](docs/frameworks/EMBEDDED-SERVICES.md)             | Các công cụ sidecar mà OmniRoute cài đặt và giám sát                         | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Phụ trợ bộ định tuyến](docs/architecture/ROUTER_BACKENDS.md)     | Hợp đồng dành cho bản địa, Birost, CLIProxy và các chương trình phụ trợ khác | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhook](docs/frameworks/WEBHOOKS.md)                            | webhooks HTTP trên các sự kiện nền tảng                                      | `docs/frameworks/WEBHOOKS.md`            |
| [Xuất nhật ký](docs/frameworks/LOG-EXPORT.md)                     | Xuất liên tục nhật ký cuộc gọi tới các cửa hàng phân tích                    | `docs/frameworks/LOG-EXPORT.md`          |
| [Đánh giá](docs/frameworks/EVALS.md)                              | Định tuyến điểm chuẩn và chất lượng mô hình                                  | `docs/frameworks/EVALS.md`               |
| [Thanh tra giao thông](docs/frameworks/TRAFFIC_INSPECTOR.md)      | Trình gỡ lỗi lưu lượng HTTPS nhận biết LLM                                   | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Xưởng sân chơi](docs/frameworks/PLAYGROUND_STUDIO.md)            | Sân chơi bảng điều khiển                                                     | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Studio công cụ tìm kiếm](docs/frameworks/SEARCH_TOOLS_STUDIO.md) | Nhà cung cấp tìm kiếm và tìm nạp trên web trong một studio                   | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [ra đa](docs/frameworks/RADAR.md)                                 | Lớp phủ danh mục mô hình miễn phí có chữ ký chọn tham gia                    | `docs/frameworks/RADAR.md`               |
| [Trò chơi hóa](docs/frameworks/GAMIFICATION.md)                   | XP địa phương, các chuỗi và bảng xếp hạng                                    | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Nếu bạn định tuyến lưu lượng truy cập ngược dòng thông qua proxy

Proxy gửi đi, nhóm proxy và kiểm soát đầu ra. Chủ thể:** Proxy và mạng** .

| Tài liệu <img width="2000" height="0" alt="">                         | Nó trả lời cái gì                                             | Tài liệu                             |
| --------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------ |
| [Hướng dẫn ủy quyền](docs/ops/PROXY_GUIDE.md)                         | proxy HTTP, HTTPS và SOCKS5 cho lưu lượng truy cập ngược dòng | `docs/ops/PROXY_GUIDE.md`            |
| [Nhập proxy số lượng lớn được đặt tên](docs/ops/PROXY_BULK_IMPORT.md) | Dán nhiều proxy được đặt tên cùng một lúc                     | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Lưu lượng tải trọng proxy](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)        | Bộ đếm tải trọng tải lên và tải xuống trên mỗi proxy          | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Cấu hình lõi proxy cục bộ](docs/routing/PROXY_CORE_CONFIG.md)        | Tạo cấu hình lõi cục bộ từ đăng ký                            | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Proxy miễn phí API](docs/reference/FREE_PROXIES_API.md)              | Nhóm proxy miễn phí được quản lý và API của nó                | `docs/reference/FREE_PROXIES_API.md` |
| [Chính sách gia đình IP đi ra](docs/security/EGRESS_POLICY.md)        | Buộc IPv4 hoặc IPv6 trên mỗi proxy                            | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Nếu bạn đang xem xét bảo mật

Xác thực, lan can, tăng cường và chuỗi cung ứng. Chủ thể:** Bảo mật và tuân thủ** .

| Tài liệu <img width="2000" height="0" alt="">                       | Nó trả lời cái gì                                                    | Tài liệu                                  |
| ------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------- |
| [Chính sách bảo mật](SECURITY.md)                                   | Báo cáo lỗ hổng bảo mật và các phiên bản được hỗ trợ                 | `SECURITY.md`                             |
| [Lan can](docs/security/GUARDRAILS.md)                              | PII, lan can tiêm nhanh và phương thức                               | `docs/security/GUARDRAILS.md`             |
| [Tư thế xác thực suy luận](docs/security/INFERENCE_AUTH_POSTURE.md) | Cách `/v1/models` và điểm cuối suy luận được kiểm soát               | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Hướng dẫn ủy quyền](docs/architecture/AUTHZ_GUIDE.md)              | Đường dẫn ủy quyền nhận biết tuyến đường, không đóng được            | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Cấp độ bảo vệ tuyến đường](docs/security/ROUTE_GUARD_TIERS.md)     | Ba tầng bảo vệ cho các tuyến quản lý                                 | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Nhập ID SSO](docs/security/ENTRA_SSO.md)                           | Microsoft Entra mã thông báo ID cho khách hàng API                   | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                       | Nguồn gốc trình duyệt nào có thể đọc phản hồi                        | `docs/security/CORS.md`                   |
| [Tuân thủ & Kiểm toán](docs/security/COMPLIANCE.md)                 | Hồ sơ kiểm tra các hoạt động hành chính và nhà cung cấp              | `docs/security/COMPLIANCE.md`             |
| [Hướng dẫn lén lút](docs/security/STEALTH_GUIDE.md)                 | xử lý dấu vân tay TLS và tiêu đề                                     | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)                 | Chụp trong suốt cho CLIs bỏ qua cài đặt proxy                        | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Cấm phát hiện](docs/security/BAN_DETECTION.md)                     | Phát hiện lệnh cấm tài khoản từ lỗi ngược dòng                       | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                 | Bộ lọc nội dung dựa trên từ khóa trên bộ định tuyến ngược dòng       | `docs/security/AGENTROUTER_WAF.md`        |
| [Vệ sinh lỗi](docs/security/ERROR_SANITIZATION.md)                  | Loại bỏ dấu vết ngăn xếp khỏi phản hồi                               | `docs/security/ERROR_SANITIZATION.md`     |
| [Thông tin công khai](docs/security/PUBLIC_CREDS.md)                | Cách nhúng các giá trị OAuth ngược dòng công khai                    | `docs/security/PUBLIC_CREDS.md`           |
| [Chuỗi cung ứng](docs/security/SUPPLY_CHAIN.md)                     | Cổng xuất xứ và tính toàn vẹn cho npm và Docker                      | `docs/security/SUPPLY_CHAIN.md`           |
| [Phát hiện của Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)    | Chứng thực của người bảo trì về những phát hiện trong chuỗi cung ứng | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [cơ sở bảo mật LTS](docs/security/LTS_SECURITY_BASELINE.md)         | Chuẩn bị bảo mật cho dòng LTS v3.9.x                                 | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Nếu bạn muốn hiểu mã

Hệ thống được kết hợp với nhau như thế nào và thay đổi nó như thế nào. Chủ thể:** Kiến trúc và nội thất** .

| Tài liệu <img width="2000" height="0" alt="">                                       | Nó trả lời cái gì                                     | Tài liệu                                            |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------- |
| [Ngành kiến trúc](docs/architecture/ARCHITECTURE.md)                                | Kiến trúc hệ thống, luồng dữ liệu và nội bộ           | `docs/architecture/ARCHITECTURE.md`                 |
| [Tài liệu cơ sở mã](docs/architecture/CODEBASE_DOCUMENTATION.md)                    | Hướng dẫn về những gì tồn tại trong kho lưu trữ       | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Bản đồ kho lưu trữ](docs/architecture/REPOSITORY_MAP.md)                           | Nơi mỗi phần của mã tồn tại                           | `docs/architecture/REPOSITORY_MAP.md`               |
| [kiến trúc mở](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                            | Không gian làm việc của công cụ phát trực tuyến       | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Kịch bản sửa đổi](docs/architecture/MODIFICATION_SCENARIOS.md)                     | Công thức nấu ăn từng bước cho những thay đổi chung   | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Hệ thống thiết kế](docs/architecture/DESIGN_SYSTEM.md)                             | Nhận dạng trực quan và bộ UI được cung cấp            | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Ranh giới bền vững ADR](docs/architecture/persistence-backend-boundary.md)         | Sự kiên trì có thể cắm được đằng sau `src/lib/db/`    | `docs/architecture/persistence-backend-boundary.md` |
| [Quyết định cụm](docs/architecture/cluster-decisions.md)                            | Đề xuất về cấu hình sidecar tùy chọn                  | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute với các lựa chọn thay thế](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | So sánh tính năng với các bộ định tuyến nguồn mở khác | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Sơ đồ](docs/diagrams/README.md)                                                    | Nguồn nàng tiên cá và SVGs xuất khẩu                  | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Nếu bạn muốn đóng góp

Làm thế nào công việc được đưa vào dự án và các bản phát hành được cắt giảm như thế nào. Chủ thể:** Đóng góp, chất lượng và phát hành** .

| Tài liệu <img width="2000" height="0" alt="">                                    | Nó trả lời cái gì                                                      | Tài liệu                                         |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------ |
| [Đóng góp](CONTRIBUTING.md)                                                      | Thiết lập và hướng dẫn phát triển                                      | `CONTRIBUTING.md`                                |
| [Quy tắc ứng xử](CODE_OF_CONDUCT.md)                                             | Giao ước cộng tác viên                                                 | `CODE_OF_CONDUCT.md`                             |
| [Nhật ký thay đổi](CHANGELOG.md)                                                 | Lịch sử phát hành trên mỗi phiên bản                                   | `CHANGELOG.md`                                   |
| [Lộ trình](ROADMAP.md)                                                           | Các mốc quan trọng được lên kế hoạch lên tới v3.9.0 LTS và hơn thế nữa | `ROADMAP.md`                                     |
| [Môi trường nhà phát triển](docs/DEVELOPER-ENVIRONMENT.md)                       | Hành vi và bí mật `.env` địa phương trong quá trình phát triển         | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Đóng góp con đường vàng](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                  | Vòng lặp phát triển đáng tin cậy nhỏ nhất cho PR                       | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Mô hình phân nhánh và phát hành](docs/ops/BRANCHING_MODEL.md)                   | Mục tiêu PRs ở đâu và ý nghĩa của `main` và thẻ                        | `docs/ops/BRANCHING_MODEL.md`                    |
| [Cách ly cây làm việc](docs/ops/WORKTREE_ISOLATION.md)                           | Một cây công việc và nhánh cho mỗi nhiệm vụ                            | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Quy tắc cứng](docs/ops/HARD_RULES_DETAIL.md)                                    | Toàn văn và cơ sở lý luận của các quy tắc cứng của dự án               | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Bảo vệ chi nhánh cho chính](docs/ops/BRANCH_PROTECTION_MAIN.md)                 | Cài đặt bảo vệ bắt buộc                                                | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Hàng đợi chung](docs/ops/OMNI_QUEUE.md)                                         | Hàng đợi hợp nhất của dự án                                            | `docs/ops/OMNI_QUEUE.md`                         |
| [Hợp nhất sổ chạy tàu](docs/ops/MERGE_TRAIN.md)                                  | Hợp nhất hàng đợi và quy trình hợp nhất đào tạo thủ công               | `docs/ops/MERGE_TRAIN.md`                        |
| [Hàng đợi tích hợp chuyển tiếp](docs/ops/RELAY_INTEGRATION_QUEUE.md)             | Quy tắc xếp hàng chọn tham gia cho các tiện ích tích hợp được soạn sẵn | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Cổng chất lượng](docs/architecture/QUALITY_GATES.md)                            | Mỗi cổng chất lượng CI                                                 | `docs/architecture/QUALITY_GATES.md`             |
| [Sách hướng dẫn cổng chất lượng](docs/ops/QUALITY_GATE_PLAYBOOK.md)              | Hướng dẫn đánh giá và nhân rộng hệ thống cổng                          | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Hợp đồng bằng chứng chất lượng](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Định dạng phiên bản của báo cáo chấp nhận phát hành                    | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Gói bảo hiểm](docs/ops/COVERAGE_PLAN.md)                                        | Chiến lược bao phủ thử nghiệm                                          | `docs/ops/COVERAGE_PLAN.md`                      |
| [Xây dựng cảnh báo](docs/ops/BUILD_WARNINGS.md)                                  | Cảnh báo bản dựng dự kiến và khắc phục sự cố Bun                       | `docs/ops/BUILD_WARNINGS.md`                     |
| [Danh sách kiểm tra phát hành](docs/ops/RELEASE_CHECKLIST.md)                    | Các bước xác thực trước khi phát hành                                  | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Phát hành-màu xanh lá cây](docs/ops/RELEASE_GREEN.md)                           | Giữ hàng đợi và phát hành nhánh xanh                                   | `docs/ops/RELEASE_GREEN.md`                      |
| [Chiến lược phát hành](docs/ops/RELEASE_STRATEGY.md)                             | đường sắt LTS, kênh và nhãn                                            | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                                   | Danh sách kiểm tra quyết định của người bảo trì ở cuối v3.8.59         | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Đường cơ sở hiệu suất](docs/ops/PERF_BASELINE.md)                               | Đường cơ sở hiệu suất có thể tái tạo cho đường ray LTS                 | `docs/ops/PERF_BASELINE.md`                      |
| [Bộ tương đồng](docs/ops/HOMOLOGATION.md)                                        | Xác thực E2E môi trường thực                                           | `docs/ops/HOMOLOGATION.md`                       |
| [Hoạt động của hộp chạy](docs/ops/RUNNER_BOX.md)                                 | Hoạt động chạy CI tự lưu trữ                                           | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Nếu bạn đang tìm kiếm ghi chú tài sản

Lưu ý về nội dung hình ảnh được lưu giữ trong `docs/`. Chủ thể:** Hồ sơ làm việc** .

| Tài liệu                                     | <img width="2000" height="0" alt=""> Nó trả lời cái gì | Tài liệu                      |
| -------------------------------------------- | ------------------------------------------------------ | ----------------------------- |
| [Biểu tượng cờ](docs/assets/flags/README.md) | Cờ quốc gia được bộ chọn ngôn ngữ sử dụng              | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Những người đóng góp hàng đầu

> OmniRoute được định hình bởi một cộng đồng nguồn mở đầy nhiệt huyết. Những cá nhân này đã có những đóng góp đặc biệt ảnh hưởng trực tiếp đến chất lượng, tính ổn định và tầm ảnh hưởng của dự án.** Cảm ơn.**

### Những người đóng góp bên ngoài bằng các yêu cầu kéo được hợp nhất

<table>
  <tr><th align="center">Thứ hạng</th><th align="left">Người đóng góp</th><th align="center">PRs hợp nhất</th><th align="right">~ Đã thay đổi dòng</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pacocarton</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>chính mình</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>dấu vết</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>thanh thản-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>Artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>khối0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>gỗ</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Điều tra dân số được thực hiện vào ngày 16-11-2026 15:55:12 UTC trên <code>release/v3.8.54</code> và được kiểm tra lại để hợp nhất sau đó vào lúc 2026-11-17 00:12 UTC. Cuộc điều tra dân số GitHub GraphQL được phân trang chứa 10.685 PRs được hợp nhất: 4.399 bởi chủ sở hữu kho lưu trữ, 249 bởi Dependabot, 6 bởi bots/apps khác và <b>6.031 PRs bên ngoài từ 922 người đóng góp khác nhau</b>. “Các dòng đã thay đổi” là các bổ sung GitHub xóa +, đọc vào ngày 17-11-2026 cho mỗi PR được tính trong bảng này và bao gồm các tệp được tạo, tệp khóa, danh mục, bản dịch và tài liệu; nó đang bị xáo trộn, không phải là tác giả LOC. 46 trong số 2.716 PRs trong bảng này báo cáo GitHub khác biệt trên 500.000 dòng (ví dụ #13399, một phần bổ sung của nhà cung cấp duy nhất, liệt kê 2.347 tệp đã thay đổi), làm tăng tổng số ở trên. Các mối quan hệ được xếp hạng cùng nhau.</sub>

### Cam kết do GitHub quy định

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>chóng mặt</b>
      </a><br/>
      <sub>🥇 429 Cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Hộp Paco</b>
      </a><br/>
      <sub>🏅 222 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 cam kết do GitHub quy định</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>sự thanh thản</b>
      </a><br/>
      <sub>🏅 69 cam kết do GitHub quy định</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Tương Triết</b>
      </a><br/>
      <sub>🏅 51 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 cam kết do GitHub quy định</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>khối</b>
      </a><br/>
      <sub>🏅 49 cam kết do GitHub quy định</sub>
    </td>
  </tr>
</table>

<sub>Được kiểm tra lại vào lúc 2026-11-17 00:12:50 UTC: Các cam kết do GitHub báo cáo bởi Người đóng góp kho lưu trữ API cho nhánh mặc định <code>release/v3.8.54</code>. API trả về 944 danh tính (430 người dùng, 2 bot, 512 ẩn danh); bảng này loại trừ người bảo trì, bot và danh tính ẩn danh, đồng thời duy trì mối quan hệ cạnh tranh. Nó khác với cả xếp hạng PR hợp nhất ở trên và điều tra dân số siêu dữ liệu Git bên dưới.</sub>

> 🙏 Các tính năng, sửa lỗi và cải tiến cơ sở hạ tầng của những người đóng góp này là một** phần cốt lõi** về những gì làm cho OmniRoute trở nên đáng tin cậy và giàu tính năng. Mọi yêu cầu kéo, mọi trường hợp thử nghiệm và mọi tệp dịch i18n đều quan trọng. Nguồn mở được xây dựng bởi những người như họ.

</div>

---

<br/>

## Nhà tài trợ

<div align="center">

Xin chân thành cảm ơn những người đã tự bỏ tiền túi để tài trợ cho OmniRoute — mọi đóng góp đều giúp dự án luôn miễn phí, độc lập và không ngừng phát triển.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Nhà tài trợ hàng tháng đang hoạt động</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Nhà tài trợ hàng tháng đang hoạt động</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Nhà tài trợ một lần đang hoạt động</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Nhà tài trợ một lần đang hoạt động</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Người ủng hộ hàng tháng trước đây</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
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
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Người ủng hộ một lần trước đây</sub>
    </td>
  </tr>
</table>

<sub>… và những người khác muốn giữ kín danh tính 💛</sub>

<sub>Thông tin các nhà tài trợ công khai trên GitHub được xác thực lại vào 2026-11-17 thông qua GitHub Sponsors GraphQL API: có 13 lượt tài trợ công khai (4 đang hoạt động, 9 trước đây) trong tổng số 17 lượt. Trạng thái <code>isActive</code> của GitHub quyết định các nhãn đang hoạt động ở trên; những người ủng hộ công khai một lần trước đây vẫn được cảm ơn, còn các nhà tài trợ riêng tư vẫn được ẩn danh. Các khoản quyên góp qua Ko-fi, Buy Me a Coffee, Liberapay, PIX và tiền mã hóa không được liệt kê vì không có hồ sơ nhà tài trợ công khai.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Trở thành nhà tài trợ →</a></b> — mỗi đô la đều giúp OmniRoute duy trì miễn phí và độc lập.

</div>

<br/>

<div align="center">

## Hơn 1.200 người đóng góp

</div>

[![Người đóng góp](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Được kiểm tra vào ngày 2026-11-17 tại commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commit, toàn bộ lịch sử): <b>1.317 danh tính Git của con người đã được chuẩn hóa</b> — 943 xuất hiện với vai trò tác giả commit (bao gồm cả người duy trì) và 374 chỉ xuất hiện trong các trailer <code>Co-authored-by</code> rõ ràng. Việc thống kê áp dụng <code>.mailmap</code>, so sánh địa chỉ email không phân biệt chữ hoa chữ thường, chỉ liên kết các địa chỉ GitHub noreply dạng số và dạng thuần túy khi chúng mã hóa cùng một tên tài khoản, loại trừ 138 danh tính bot/agent/dịch vụ/placeholder và các giá trị trailer không phải địa chỉ email, đồng thời không gộp các địa chỉ email thông thường chỉ vì tên hiển thị của chúng trùng nhau. Con số trước đó (1.074 tại <code>1c7135e0fb</code>) được đo trên một lịch sử chỉ chứa 7.972 trong số 12.041 commit của commit đó; khi chạy lại phương pháp này trên toàn bộ lịch sử của <code>1c7135e0fb</code>, kết quả là 1.235, vì vậy mức tăng kể từ đó đến từ những người đóng góp mới, không phải do phương pháp lỏng lẻo hơn. Hình ảnh trên được tạo từ GitHub Contributors API (944 danh tính) và hiển thị ít khuôn mặt hơn so với thống kê Git.</sub>

### Cách đóng góp

1. Tạo fork cho repository
2. Tạo branch từ tip `release/vX.Y.Z` **đang hoạt động** (không phải `main`) — xem [Mô hình Branch và Phát hành](docs/ops/BRANCHING_MODEL.md)
3. Tạo branch tính năng của bạn (`git checkout -b feat/amazing-feature`)
4. Commit các thay đổi của bạn (`git commit -m 'feat: add amazing feature'`)
5. Push lên branch (`git push origin feat/amazing-feature`)
6. Mở Pull Request với **base = branch `release/vX.Y.Z` đó**

Xem [CONTRIBUTING.md](CONTRIBUTING.md) để biết hướng dẫn chi tiết.

### Phát hành phiên bản mới

```bash
# Tạo một bản phát hành — npm publish sẽ tự động được thực hiện
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Lượt đánh dấu sao

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Biểu đồ lịch sử lượt đánh dấu sao" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Lời cảm ơn

OmniRoute được xây dựng dựa trên thành quả của những người đi trước. Dự án bắt đầu là một fork của **[9router](https://github.com/decolua/9router)** và một bản chuyển đổi TypeScript của dự án Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — từ đó, mỗi hệ thống con dưới đây đều được lấy cảm hứng từ một dự án mã nguồn mở đã đi trước. Mỗi dự án đều góp phần định hình một thành phần cụ thể của OmniRoute. Đây là lời cảm ơn của chúng tôi dành cho tất cả các dự án đó. 🙏

> ⭐ số lượt star được xác minh từ GitHub's REST API vào ngày 16 tháng 11 năm 2026 — hãy trao cho các dự án này một star. Các con số là ảnh chụp chính xác tại ngày đó và đương nhiên sẽ thay đổi theo thời gian. GrokBridge trả về HTTP 404 vào ngày đó; thông tin ghi nhận tác giả vẫn được giữ lại.

### Nguồn gốc & gateway

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cảm hứng dành cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Dự án gốc mà fork này được xây dựng dựa trên — được mở rộng tại đây với các API đa phương thức và một bản viết lại hoàn chỉnh bằng TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Bản triển khai bằng Go đã truyền cảm hứng cho bản chuyển đổi JavaScript / TypeScript này.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>AI gateway có bộ dữ liệu giá công khai cung cấp dữ liệu cho quá trình đồng bộ theo dõi chi phí của chúng tôi, đồng thời mô hình chuẩn hóa nhà cung cấp của dự án đã định hướng cho cơ chế định tuyến.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Mã nguồn MIT được điều chỉnh thành cầu nối ChatGPT Web → Codex Responses được vendored, bao gồm các adapter cho phiên trình duyệt, đóng khung phản hồi, mức sử dụng và tìm kiếm web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Các mẫu thiết kế được chuyển vào cơ chế khôi phục luồng, bí danh no-thinking, tìm kiếm web dự phòng, giới hạn cửa sổ trượt, che giấu dữ liệu trong log và các luồng khởi chạy được tăng cường bảo mật.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Các mẫu lựa chọn công cụ Cursor Composer, ràng buộc đầu ra và commit công cụ được điều chỉnh vào executor Cursor gốc.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Các mẫu đăng nhập mới và xoay vòng refresh-token được chuyển vào quá trình xác thực lại OAuth của Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Các mặc định chuyển đổi tương thích với Claude Code và hành vi billing-header được khái quát hóa thành bridge dựa trên cấu hình của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Các ánh xạ model Grok, trình tạo Statsig fake-TypeError, các mặc định request và device, cùng bộ xử lý phản hồi NDJSON của dự án đã được điều chỉnh đáng kể vào executor Grok Web của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>Nguồn mã chuyển tiếp chính đứng sau grok2api-merged; các phần triển khai model, header, payload, Statsig và processor của dự án được giữ lại trong dòng kế thừa Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Nguồn MIT nền tảng cho các mặc định payload và device của Grok, trình tạo Statsig và processor <code>result.response</code> được truyền qua TQZHR và grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Nguồn chuyển tiếp được grok2api-merged ghi nhận cho lớp proxy-pool; OmniRoute giữ lại thông báo về dòng kế thừa đó nhưng không tuyên bố đã chuyển cổng proxy-pool vào executor Grok Web có phạm vi giới hạn của mình.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Proxy Grok xác thực bằng cookie và mẫu streaming <code>result.response.token</code> của dự án đã định hướng cho transport Grok Web của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Bản triển khai Grok Web gốc được tham khảo về thiết kế upstream HTTP/trình duyệt; đường dẫn HTTP trực tiếp của dự án bắt nguồn từ GrokProxy, vì vậy không tuyên bố có bản chuyển cổng mã độc lập.</td></tr>
</table>

### Ngữ cảnh & nén token — các engine

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Dự án lan truyền với triết lý "why use many token when few token do trick" — triết lý nói năng kiểu người tiền sử của dự án này vận hành chế độ nén tiêu chuẩn cùng hơn 30 quy tắc loại bỏ/ cô đọng phần dư thừa của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Nén đầu ra lệnh hiệu năng cao — truyền cảm hứng cho engine RTK, DSL bộ lọc JSON, cơ chế khôi phục đầu ra thô và pipeline RTK → Caveman xếp chồng của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Nén ngữ cảnh có thể đảo ngược (SmartCrusher) — truyền cảm hứng cho engine <code>headroom</code> và mẫu đánh dấu truy xuất <code>ccr</code> của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Nghiên cứu nén prompt (LLMLingua / LLMLingua-2) — truyền cảm hứng cho engine <code>llmlingua</code> bất đồng bộ, an toàn với mã và tự động mở khi thất bại của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>Bản chuyển cổng JS/ONNX (MobileBERT / XLM-RoBERTa), được dùng làm backend luồng worker cho engine LLMLingua của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Nén token PT-BR — vận hành gói ngôn ngữ pt-BR của chúng tôi: giảm lối diễn đạt thừa và loại bỏ từ đệm, được tinh chỉnh cho ngữ pháp tiếng Bồ Đào Nha Brazil.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Kỹ năng viết mã YAGNI của "lập trình viên cấp cao lười biếng" lan truyền trên mạng — truyền cảm hứng cho Kiểu đầu ra <b>less-code</b> của chúng tôi: định hướng thay đổi nhỏ nhất nhưng vẫn hoạt động, giúp cắt giảm mã _được tạo_ (biến thể theo trục đầu ra tương ứng với văn phong súc tích của Caveman).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Phong cách phản hồi ưu tiên hành động, thân thiện với người ADHD của dự án này đã được điều chỉnh thành phong cách đầu ra súc tích của OmniRoute trên năm ngôn ngữ.</td></tr>
</table>

### Định dạng cô đọng, nghiên cứu token & công cụ nhận biết mã

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — mô hình dạng cột gồm phần tiêu đề và các hàng của dự án đã định hình giai đoạn cô đọng dạng bảng của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Định dạng đồ thị cô đọng và thiết kế hồ sơ tổng quát của dự án đã cung cấp thông tin cho quá trình cô đọng dạng bảng và định dạng codec Headroom của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Bản triển khai TypeScript theo giấy phép MIT được tích hợp trực tiếp và mở rộng thành codec hồ sơ tổng quát Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Bộ nhớ đệm Brotli/SQLite + delta ngữ cảnh theo từng phiên — truyền cảm hứng cho engine <code>session-dedup</code> của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Cô đọng đầu ra Bash + các hồ sơ MCP — truyền cảm hứng cho nguyên tắc thoát sớm khi nén không hiệu quả và việc giảm manifest công cụ MCP của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Nén đầu ra nhận biết nội dung theo từng loại tệp, có thoát sớm khi thất bại — xác thực cơ chế phân phối theo loại và bỏ qua khi mức lợi ích tối thiểu không đạt của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Find the ghost tokens" — mẫu chuyển tải + handle có thể khôi phục của dự án đã cung cấp thông tin cho tư duy chuyển tải CCR của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Bản thiết kế đồ thị phiên + loại bỏ trùng dòng xuyên lượt, cung cấp thông tin cho thiết kế session-dedup của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON dạng cột trong Rust + truy xuất dựa trên địa chỉ nội dung + loại bỏ trùng lặp xuyên thông điệp — xác thực thiết kế engine <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> của chúng tôi và bất biến "dạng nén không phụ thuộc vị trí" ổn định với bộ nhớ đệm.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Nén schema/mô tả công cụ MCP — cung cấp thông tin cho việc giảm số lượng manifest công cụ MCP của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Xếp hạng sơ đồ repo theo phong cách Aider — cung cấp thông tin cho quá trình khám phá sơ đồ repo / xếp hạng truy xuất của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Giảm đầu ra shell khai báo thông qua MCP — xác thực cơ chế cô đọng đầu ra bash khai báo của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Bộ công cụ API trình biên dịch TypeScript — truyền cảm hứng cho việc loại bỏ chú thích dựa trên trình phân tích cú pháp, đồng thời bảo toàn các literal chuỗi, template và regex.</td></tr>
</table>

### Bộ nhớ & RAG

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Lớp bộ nhớ phổ quát — mô hình proxy làm ranh giới ghi/đọc của dự án đã định hình kiến trúc bộ nhớ của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Các tác nhân có trạng thái với bộ nhớ phân tầng — truyền cảm hứng cho mô hình phân tầng Context Control & Recovery (CCR) của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>Phân loại ProblemMap gồm 16 chế độ lỗi RAG/LLM thường lặp lại — cung cấp từ vựng chung trong hướng dẫn khắc phục sự cố của chúng tôi.</td></tr>
</table>

### Kiểm tra lưu lượng, MITM và proxy trong suốt

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Việc chặn/phân tích MITM lưu lượng giữa trợ lý lập trình và LLM đã cung cấp thông tin cho các yêu cầu ban đầu của Traffic Inspector. Bốn mô-đun trước đây được xây dựng dựa trên đó — hợp nhất SSE, chuẩn hóa hội thoại, che giấu bí mật và làm sạch header — đã được thay thế bằng các triển khai độc lập, được xây dựng trong môi trường clean-room dựa trên các tiêu chuẩn giao thức công khai. Hai bề mặt chuyển tiếp máy chủ (<code>passthrough.ts</code> và <code>_internal/bypass.cjs</code>) vẫn là các triển khai nội bộ của OmniRoute, được phân loại độc lập; chúng không được viết lại trong khuôn khổ thay thế đó.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Định tuyến proxy trong suốt theo từng tiến trình — truyền cảm hứng cho việc tháo dỡ MITM an toàn khi gặp sự cố, thời gian chờ socket không hoạt động, nhận diện tiến trình qua <code>/proc</code> và thu thập TPROXY.</td></tr>
</table>

### Dữ liệu mô hình, khả năng quan sát và giao diện người dùng

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Cơ sở dữ liệu mở về thông số kỹ thuật, giá và khả năng của các mô hình AI — được đồng bộ nguyên bản vào danh mục mô hình của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Thư viện đồ thị dựa trên nút cung cấp nền tảng cho Compression Studio và Combo/Routing Studio theo thời gian thực của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>Phần trực quan hóa đồ thị quy trình làm việc trực tiếp của LangGraph Studio đã truyền cảm hứng cho chế độ xem xếp tầng theo thời gian thực trong các Studio của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Mô hình khả năng quan sát trace → span → generation của dự án đã định hình thác nước của Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Khả năng quan sát service mesh Istio — truyền cảm hứng cho các huy hiệu bộ ngắt mạch và hình ảnh cạnh lỗi trong Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Các logo thương hiệu AI/LLM dùng để hiển thị biểu tượng nhà cung cấp trên toàn bộ bảng điều khiển của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Cung cấp các cờ SVG được cấp phép MIT, được trình chọn ngôn ngữ của README sử dụng.</td></tr>
</table>

### Bảo mật

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Danh sách được tuyển chọn các thư viện có cấu hình mặc định an toàn, định hướng cho các lựa chọn bảo mật của chúng tôi (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Công cụ bổ trợ

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Truyền cảm hứng cho việc loại bỏ trùng lặp yêu cầu, cơ chế dự phòng khẩn cấp không tốn chi phí, các chiến lược Auto-Combo có thể cắm thêm và phân loại ý định đa ngôn ngữ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Việc ánh xạ lại mô hình theo tài khoản, xác thực đường dẫn tệp thực thi và hành vi nhãn gói của dự án đã cung cấp thông tin cho runtime Antigravity của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Định dạng đếm ngược ngắn gọn đến thời điểm đặt lại hạn ngạch của dự án đã truyền cảm hứng cho phần hiển thị giới hạn nhà cung cấp tương ứng trong OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Các tích hợp ACP của dự án đã truyền cảm hứng cho khả năng tự động phát hiện các tác nhân CLI đã cài đặt của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Đã xác định bề mặt hạn ngạch Grok Build; sau đó OmniRoute độc lập xác minh và hiệu chỉnh định dạng wire trực tiếp.</td></tr>
</table>

## Giấy phép

Giấy phép MIT - xem [LICENSE](LICENSE) để biết chi tiết.

---

<div align="center">

**[⬆ Quay lại đầu trang](#omniroute--the-free-ai-gateway)** · Được xây dựng bằng ❤️ cho cộng đồng AI nguồn mở.

<sub>Tạo bởi <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · Nút ≥22.22.2 · MIT Giấy phép · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

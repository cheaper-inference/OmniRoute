# README (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — Cổng AI Miễn phí

**Được tạo bởi [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Không bao giờ ngừng viết mã. Mọi công cụ AI → 541 nhà cung cấp — hơn 140 nhà cung cấp có ưu đãi miễn phí — thông qua một endpoint duy nhất. Claude Code, Codex, Cursor, Cline, Copilot & Antigravity kết nối với Claude / GPT / Gemini MIỄN PHÍ cùng cơ chế tự động chuyển dự phòng. Nén chồng RTK + Caveman tiết kiệm 15–95% token (~89% trung bình) — không bao giờ chạm giới hạn. 541 nhà cung cấp AI · hơn 140 nhà cung cấp có ưu đãi miễn phí · 22 chiến lược định tuyến · bắt đầu từ $0. ~11,8B token miễn phí mỗi tháng, cộng dồn từ mọi dòng trong danh mục, bao gồm cả các ưu đãi đã kết thúc"/>

<br/>

**~11,8B\* token miễn phí mỗi tháng. 541 nhà cung cấp, 78 nhà cung cấp có quyền truy cập miễn phí. 311 model miễn phí riêng biệt.**

OmniRoute đưa các gói miễn phí của hàng chục nhà cung cấp AI vào phía sau một API `/v1` duy nhất, cùng với các khóa trả phí của bạn và mọi endpoint tùy chỉnh tương thích với OpenAI hoặc Anthropic. OmniRoute chọn một tuyến cho mỗi yêu cầu và chuyển sang nhà cung cấp tiếp theo khi một nhà cung cấp đạt giới hạn. OmniRoute theo dõi mọi hạn mức để bạn biết còn lại bao nhiêu, đồng thời tính năng nén prompt giúp mỗi hạn mức sử dụng được lâu hơn. Tất cả đều miễn phí và là mã nguồn mở.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="Bảng điều khiển OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="Xem video OmniRoute" width="820"/>
</a>

[![phiên bản npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![lượt tải npm mỗi tháng](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![lượt kéo Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![bản phát hành mới nhất](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![lượt tải tài sản phát hành](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Ngôi sao](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![Giấy phép: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="Cài đặt OmniRoute bằng npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Chạy OmniRoute bằng Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="Tải OmniRoute cho macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Tải OmniRoute cho Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Tải OmniRoute cho Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11,8B\* Token Miễn phí / Tháng Trên Các Gói Miễn phí Của Bên Thứ Ba

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="Thẻ ngân sách gói miễn phí của OmniRoute. ~11,8B token miễn phí mỗi tháng, cộng dồn từ mọi dòng trong danh mục, bao gồm cả các ưu đãi đã kết thúc; ~135M mỗi tháng khi tính mỗi hạn mức dùng chung một lần. Lên đến ~266M trong tháng đầu tiên với các khoản tín dụng đăng ký dùng một lần. 34 nhóm có hạn mức được công bố và 369 dòng danh mục có quyền truy cập miễn phí phía sau một endpoint duy nhất, danh mục được kiểm tra vào ngày 2026-12-16. Thanh hiển thị nguồn hình thành con số thực, mỗi đoạn tương ứng với một nhóm. Tín dụng đăng ký và các nhà cung cấp miễn phí không có giới hạn token được liệt kê riêng và không bao giờ được cộng vào con số này. Token đã dùng và còn lại được cập nhật trực tiếp tại /dashboard/free-tiers."/>

</div>

> **Mọi thứ ở đây đều miễn phí. Danh mục trực tiếp yêu cầu một lượt gắn sao trên GitHub. Các danh mục khác tính phí từ US$ 19 mỗi năm đến US$ 49 cho quyền truy cập trọn đời vào dữ liệu trực tiếp.**
> <br/>
> <br/> **Sử dụng tài khoản nhà cung cấp của riêng bạn.** Đây là các gói miễn phí của bên thứ ba, không phải khoản cấp token từ OmniRoute. Hãy đăng ký, lấy thông tin xác thực khi nhà cung cấp yêu cầu và kết nối những nhà cung cấp bạn có thể sử dụng. Mỗi nhà cung cấp tự quy định giới hạn, tình trạng khả dụng và điều khoản riêng.
> Tóm tắt dạng hoạt ảnh của trang `/dashboard/free-tiers` trực tiếp. Cách tính từng con số: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Danh mục được kiểm tra lần cuối vào ngày 2026-12-16. Các con số có thể tăng hoặc giảm. Một nhà cung cấp kết thúc gói miễn phí và con số thực tế giảm xuống. Một nhà cung cấp mới xuất hiện và con số tăng lên. Chúng tôi công bố những gì danh mục tính toán được, không bao giờ làm tròn tăng trong trường hợp tốt nhất.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 Bằng 67 ngôn ngữ</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="Tiếng Anh (en)" title="Tiếng Anh (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="Tiếng Bồ Đào Nha — Brasil (pt-BR)" title="Tiếng Bồ Đào Nha — Brasil (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="Tiếng Bồ Đào Nha (pt)" title="Tiếng Bồ Đào Nha (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="Tiếng Tây Ban Nha (es)" title="Tiếng Tây Ban Nha (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="Tiếng Pháp (fr)" title="Tiếng Pháp (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="Tiếng Ý (it)" title="Tiếng Ý (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="Tiếng Đức (de)" title="Tiếng Đức (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="Tiếng Hà Lan (nl)" title="Tiếng Hà Lan (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="Tiếng Nga (ru)" title="Tiếng Nga (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="Tiếng Ukraina (uk-UA)" title="Tiếng Ukraina (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="Tiếng Ba Lan (pl)" title="Tiếng Ba Lan (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="Tiếng Séc (cs)" title="Tiếng Séc (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="Tiếng Slovak (sk)" title="Tiếng Slovak (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="Tiếng Romania (ro)" title="Tiếng Romania (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="Tiếng Hungary (hu)" title="Tiếng Hungary (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="Tiếng Bulgaria (bg)" title="Tiếng Bulgaria (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="Tiếng Đan Mạch (da)" title="Tiếng Đan Mạch (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="Tiếng Phần Lan (fi)" title="Tiếng Phần Lan (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="Tiếng Na Uy (no)" title="Tiếng Na Uy (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="Tiếng Thụy Điển (sv)" title="Tiếng Thụy Điển (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="Tiếng Trung — Giản thể (zh-CN)" title="Tiếng Trung — Giản thể (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="Tiếng Trung — Phồn thể (zh-TW)" title="Tiếng Trung — Phồn thể (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="Tiếng Nhật (ja)" title="Tiếng Nhật (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="Tiếng Hàn (ko)" title="Tiếng Hàn (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="Tiếng Thái (th)" title="Tiếng Thái (th)"></a>
  <a href="README.md"><img src="../../assets/flags/vn.svg" width="30" alt="Tiếng Việt (vi)" title="Tiếng Việt (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="Tiếng Indonesia (id)" title="Tiếng Indonesia (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="Tiếng Mã Lai (ms)" title="Tiếng Mã Lai (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="Tiếng Filipino (phi)" title="Tiếng Filipino (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Hindi (hi)" title="Tiếng Hindi (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Gujarati (gu)" title="Tiếng Gujarati (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Marathi (mr)" title="Tiếng Marathi (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Tamil (ta)" title="Tiếng Tamil (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Telugu (te)" title="Tiếng Telugu (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="Tiếng Bengal (bn)" title="Tiếng Bengal (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="Tiếng Urdu (ur)" title="Tiếng Urdu (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="Tiếng Ba Tư (fa)" title="Tiếng Ba Tư (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="Tiếng Ả Rập (ar)" title="Tiếng Ả Rập (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="Tiếng Hebrew (he)" title="Tiếng Hebrew (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="Tiếng Thổ Nhĩ Kỳ (tr)" title="Tiếng Thổ Nhĩ Kỳ (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="Tiếng Azerbaijan (az)" title="Tiếng Azerbaijan (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="Tiếng Swahili (sw)" title="Tiếng Swahili (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="Tiếng Hy Lạp (el)" title="Tiếng Hy Lạp (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="Tiếng Croatia (hr)" title="Tiếng Croatia (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="Tiếng Serbia (sr)" title="Tiếng Serbia (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="Tiếng Litva (lt)" title="Tiếng Litva (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="Tiếng Estonia (et)" title="Tiếng Estonia (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="Tiếng Latvia (lv)" title="Tiếng Latvia (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="Tiếng Slovenia (sl)" title="Tiếng Slovenia (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="Tiếng Malta (mt)" title="Tiếng Malta (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="Tiếng Ireland (ga)" title="Tiếng Ireland (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Kannada (kn)" title="Tiếng Kannada (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Malayalam (ml)" title="Tiếng Malayalam (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Odia (or)" title="Tiếng Odia (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tiếng Punjab (pa)" title="Tiếng Punjab (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="Tiếng Nepal (ne)" title="Tiếng Nepal (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="Tiếng Sinhala (si)" title="Tiếng Sinhala (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="Tiếng Myanmar (my)" title="Tiếng Myanmar (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="Tiếng Khmer (km)" title="Tiếng Khmer (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Tiếng Hausa (ha)" title="Tiếng Hausa (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Tiếng Yoruba (yo)" title="Tiếng Yoruba (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Tiếng Igbo (ig)" title="Tiếng Igbo (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="Tiếng Amharic (am)" title="Tiếng Amharic (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="Tiếng Uzbek (uz)" title="Tiếng Uzbek (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="Tiếng Gruzia (ka)" title="Tiếng Gruzia (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="Tiếng Armenia (hy)" title="Tiếng Armenia (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="Tiếng Bosnia (bs)" title="Tiếng Bosnia (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### Tham gia cộng đồng

**👋 Theo dõi người duy trì dự án — nhận thông tin về nhà cung cấp mới, bản phát hành & mẹo sớm nhất:**

[![Theo dõi Diego trên LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![Theo dõi @diegosouzapw trên GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Toàn cầu](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Trang web](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**Câu hỏi, mẹo về nhà cung cấp, lộ trình & hỗ trợ → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Toàn cầu](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Kênh chính thức](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Cổng thông tin](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Ngôi sao](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Xếp hạng lịch sử ngôi sao](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![Xếp hạng GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![Cổng LLM mã nguồn mở](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="Xếp hạng ngôi sao OmniRoute: năm cổng LLM mã nguồn mở hàng đầu theo số lượng ngôi sao GitHub, trong đó chỉ có OmniRoute được nêu tên. Được cập nhật hằng ngày từ API GitHub."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## Gateway Không Ngừng Phát Triển

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="Lộ trình phát hành OmniRoute. Cửa sổ chuẩn bị: v3.8.50 đến v3.8.53 (registry, phân rã, chế độ không giao diện) và v3.8.54 (hạ tầng phát hành, bản phát hành chuẩn bị cuối cùng). Cửa sổ xác thực, ưu tiên các bản sửa lỗi trong khi vẫn tiếp tục bổ sung cải tiến: v3.8.55 kiểm thử đặc tả và ranh giới, v3.8.56 canary và đường cơ sở hiệu năng, v3.8.57 rà soát bảo mật và tuân thủ, v3.8.58 chạy thử việc phát hành 3.9.0, v3.8.59 đóng băng cuối cùng và GO/NO-GO. Sau đó là v3.9.0 LTS: dòng stable/v3, với v4 mở trên develop. Không có v3.8.60."/>

<p align="center"><b><a href="../../../ROADMAP.md">Lộ trình</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">Chiến lược phát hành</a> · <a href="../../ops/LTS_GO_NO_GO.md">Danh sách kiểm tra GO/NO-GO của LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Cửa sổ hỗ trợ LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## Cài đặt, kết nối nhà cung cấp, sau đó định tuyến qua một endpoint

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="Bốn bước để sử dụng OmniRoute. Cài đặt bằng npm install -g omniroute, chạy omniroute, kết nối một nhà cung cấp và tạo API key trong bảng điều khiển, sau đó gọi http://localhost:20128/v1 với model auto."/>

```bash
# Sau khi kết nối một nhà cung cấp, hãy tạo key OmniRoute của bạn trong Bảng điều khiển → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` cần một route đủ điều kiện. Một bản cài đặt mới có thể không có target đủ điều kiện nào không cần key, và một nhà cung cấp không cần key có thể từ chối các client bên thứ ba. Các nhà cung cấp được đánh dấu `tos: avoid`, bao gồm Kiro, mặc định bị loại khỏi việc định tuyến tự động; việc kết nối tài khoản không ghi đè cài đặt đó. Hãy xem [Hướng dẫn về các gói miễn phí](docs/getting-started/FREE-TIERS-GUIDE.md) trước khi chọn nhà cung cấp.</sub>

<sub>Các script khởi động nhanh có thể sao chép-dán cho **Python, Node.js, PHP và cURL**: [`examples/quickstart/`](../../../examples/quickstart/). Phiên bản hướng dẫn từng bước: [Bắt đầu nhanh](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# Lời hứa

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="Lời hứa — Một endpoint và 541 nhà cung cấp. Tự động chuyển dự phòng duy trì việc định tuyến khi còn một mục tiêu lành mạnh khác. Sáu trụ cột: chuyển dự phòng linh hoạt giữa 541 nhà cung cấp · tiết kiệm tối đa 95% token trên các workload đủ điều kiện · bắt đầu với $0 cùng hơn 140 nhà cung cấp có ưu đãi miễn phí và 59 nhà cung cấp miễn phí vĩnh viễn định kỳ/không cần khóa · 39 tích hợp CLI/agent thông qua một cấu hình · khả năng tương thích với OpenAI, Claude, Gemini và Responses API tại /v1 · các tính năng kiểm soát production bao gồm circuit breaker, TLS stealth, 129 công cụ MCP, A2A, bộ nhớ, guardrail, eval và hơn 65.000 khai báo kiểm thử tĩnh trên hơn 9.500 tệp kiểm thử được theo dõi."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# Tại sao chọn OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="Tại sao chọn OmniRoute — không còn phải xoay xở với 10 bảng điều khiển, API key đã chết và các hóa đơn bất ngờ. Mười vấn đề thường gặp hằng ngày và cách khắc phục: hạn ngạch hết hạn khi chưa dùng → tối đa hóa các gói đăng ký; giới hạn tốc độ giữa lúc lập trình → dự phòng tự động 4 tầng (Gói đăng ký → API → Giá rẻ → Miễn phí); đầu ra công cụ tiêu tốn token → nén RTK + Caveman (15–95%); API đắt đỏ → định tuyến tối ưu chi phí, ưu tiên thử các mức giá token đầu vào thấp hơn trước; mỗi công cụ có một thiết lập riêng → một endpoint, một bảng điều khiển; AI bị chặn → proxy 3 cấp + TLS stealth; key đã chết → khả năng chống chịu 3 lớp (circuit breaker, thời gian chờ key, khóa model); cả nhóm dùng chung một gói đăng ký → các pool key với hạn ngạch chia sẻ công bằng; prompt đi qua cloud của người khác → ưu tiên cục bộ với key được mã hóa bằng AES-256-GCM; không thấy được chi tiêu → phân tích trực tiếp (mức sử dụng, hạn ngạch, khoản tiết kiệm, độ trễ p95)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="Luồng yêu cầu OmniRoute: IDE hoặc CLI của bạn (Claude Code, Cursor, Cline…) gọi một endpoint cục bộ (http://localhost:20128/v1); OmniRoute Smart Router (nén RTK + Caveman, 22 chiến lược định tuyến, circuit breaker, TLS stealth, MCP, A2A, guardrail) có thể chuyển dự phòng qua 4 tầng nhà cung cấp khi vẫn còn target đủ điều kiện và khả dụng — Tầng 1 Gói đăng ký, Tầng 2 API Key, Tầng 3 Giá rẻ và Tầng 4 Miễn phí."/>

</div>

<br/>

## Có sẵn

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

<br/>

<a id="combos-the-flagship"></a>

## Combo: tính năng chủ lực

1. **Bắt đầu với `auto`.** Thiết lập model trong client tương thích với OpenAI của bạn. OmniRoute xây dựng một combo ảo từ các provider đã kết nối và chấm điểm các ứng viên theo thời gian thực.
2. **Lưu một combo để kiểm soát nhiều hơn.** Chọn tên, danh sách target và chiến lược, sau đó dùng tên đó làm model. Chiến lược xác định target nào được thử trước và cách thử các target còn lại.

Một combo tự động định tuyến qua các model. Khi hết quota, provider gặp lỗi hoặc model bị khóa, combo sẽ thử target tiếp theo đủ điều kiện và đang hoạt động bình thường.

<a id="zero-config-just-use-auto"></a>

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

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="Lưới động hiển thị cách tất cả 22 chiến lược định tuyến combo công khai của OmniRoute chọn, sắp xếp hoặc liên kết các mục tiêu."/>

Trong một combo đã lưu với `strategy: "auto"`, `config.routerStrategy` sẽ chọn `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` hoặc `decision`. [Các chiến lược router tự động](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="Tám chiến lược router tự động cùng các lựa chọn mẫu và bí danh được nhóm lại. Nadir và decision chuyển về rules khi các bộ quyết định tương ứng không khả dụng."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### Khả năng phục hồi được tích hợp sẵn: 3 lớp độc lập

Các lỗi được xử lý ở ba phạm vi, vì vậy một model lỗi không làm gián đoạn tài khoản của nó, và một tài khoản lỗi không làm gián đoạn nhà cung cấp của nó.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="Khả năng phục hồi của OmniRoute: 3 lớp tự phục hồi độc lập, mỗi lớp phù hợp với một loại lỗi. Lớp 1, bộ ngắt mạch của nhà cung cấp (toàn bộ nhà cung cấp): chỉ kích hoạt với 408/500/502/503/504, mở sau 8 lỗi đối với nhà cung cấp OAuth hoặc 12 lỗi đối với nhà cung cấp dùng khóa API, đặt lại sau 60 giây hoặc 30 giây để chuyển sang một lần thăm dò HALF-OPEN, khôi phục trì hoãn; khi ở trạng thái OPEN, combo định tuyến lại sang nhà cung cấp tiếp theo. Lớp 2, thời gian hạ nhiệt kết nối (một khóa hoặc tài khoản): cơ sở là 5 giây đối với OAuth hoặc 3 giây đối với khóa API, backoff lũy thừa với cơ chế bảo vệ chống bầy đàn truy cập đồng thời, thành công sẽ xóa trạng thái lỗi; một khóa đang hạ nhiệt sẽ bị bỏ qua trong khi các khóa cùng nhóm vẫn tiếp tục phục vụ. Lớp 3, khóa model (một model): lỗi 429, 404 hoặc từ chối quyền truy cập theo từng model chỉ khóa model đó, không bao giờ khóa toàn bộ kết nối. Các trạng thái kết thúc (bị cấm, hết hạn, hết tín dụng) sẽ chờ người vận hành; chúng không phải là thời gian hạ nhiệt."/>

#### Nếu toàn bộ nhà cung cấp ngừng hoạt động

**Bộ ngắt mạch của nhà cung cấp** sẽ mở sau 8 lỗi (OAuth) hoặc 12 lỗi (khóa API) với trạng thái 408, 500, 502, 503 hoặc 504. Các combo sẽ bỏ qua nhà cung cấp đó trong khi bộ ngắt đang mở. Sau 60 giây hoặc 30 giây, một yêu cầu thăm dò sẽ quyết định liệu bộ ngắt có đóng lại hay không.

#### Nếu một khóa hoặc tài khoản bị giới hạn tốc độ

**Thời gian hạ nhiệt kết nối** chỉ tạm ngừng kết nối đó, với backoff lũy thừa bắt đầu từ 5 giây (OAuth) hoặc 3 giây (khóa API). Các khóa khác của cùng nhà cung cấp vẫn tiếp tục phục vụ.

#### Nếu một model bị từ chối

**Khóa model** chỉ chặn model đó trên kết nối tương ứng sau lỗi 429, 404 hoặc từ chối quyền truy cập theo từng model. Các model khác trên cùng kết nối vẫn tiếp tục phục vụ.

Các kết nối bị cấm, hết hạn và hết tín dụng là trạng thái kết thúc, không phải thời gian hạ nhiệt: chúng sẽ chờ bạn khắc phục.

<sub>[Công cụ Auto-Combo](docs/routing/AUTO-COMBO.md) · [Hướng dẫn về khả năng phục hồi](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## Điều gì làm OmniRoute khác biệt

<img src="../../diagrams/comparison-table.svg" width="100%" alt="Điểm khác biệt của OmniRoute — Ảnh chụp tính năng có ghi ngày tháng so với 9router, OpenRouter, CLIProxyAPI và LiteLLM trên 13 khả năng. OmniRoute: 541 nhà cung cấp, hơn 140 nhà cung cấp có ưu đãi miễn phí, 22 chiến lược định tuyến, tính năng nén token 13 engine, máy chủ MCP tích hợp với 129 công cụ, giao thức agent A2A, bộ nhớ bền vững, guardrail, cloud agent, TLS fingerprint stealth, Desktop/Termux/PWA và 67 locale giao diện i18n. OmniRoute được cấp phép MIT và có thể tự host. Các khả năng và số lượng của đối thủ có thể thay đổi; xem phương pháp luận được liên kết."/>

<sub>📊 Phương pháp luận đầy đủ &amp; chi tiết từng tính năng so với 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## Được hỗ trợ bởi những Người bạn Mã nguồn mở của chúng tôi

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Trí tuệ tiên phong mở · 2.8T tham số · ngữ cảnh 1M token"/>
  </a>
</p>

> **Bạn muốn tham gia với tư cách Người bạn Mã nguồn mở?** Đây là những công ty ủng hộ mã nguồn mở và giúp OmniRoute tiếp tục phát triển — và chúng tôi công khai cách sử dụng từng token mà họ hỗ trợ. Hãy liên hệ: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="../../../public/providers/kimi-logomark-dark.svg">
          <img src="../../../public/providers/kimi-logomark-light.svg" width="64" alt="Kimi (Moonshot AI)"/>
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
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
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
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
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

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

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

<img src="../../assets/pix-qr.png" width="140" align="right" alt="Mã QR PIX của OmniRoute"/>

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

Radar giữ cho danh mục tầng miễn phí đã ký luôn được cập nhật giữa các bản phát hành. Danh mục Radar trực tiếp và câu lạc bộ ưu đãi đều miễn phí. Đổi lại, chúng tôi mong bạn đánh dấu sao trên GitHub. Việc đồng bộ là tùy chọn. Khi bật, OmniRoute tải xuống các feed đã ký và dịch vụ feed sẽ thấy địa chỉ IP của bạn. OmniRoute gửi token GitHub của bạn một lần để xác minh việc bạn đã đánh dấu sao, sau đó gửi một pass kèm ID người dùng GitHub và thông tin đăng nhập của bạn trong mỗi lần đồng bộ. Việc bình chọn cho một chương trình khuyến mãi sẽ gửi một ID cài đặt ngẫu nhiên. Radar không bao giờ nhận prompt, response, lưu lượng model, thông tin xác thực của nhà cung cấp hoặc cấu hình nhà cung cấp ([Radar nhận được gì](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

Các con số ở trên lấy từ danh mục đi kèm với bản phát hành này. Radar có thể hiển thị dữ liệu mới hơn giữa các bản phát hành. Các ưu đãi và chương trình khuyến mãi miễn phí mới được bổ sung mỗi tuần. Hãy theo dõi con số thực tế tăng lên trên Radar.

**[Mở trang Radar →](https://radar.omniroute.online/)** · **[Radar hoạt động như thế nào →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## Có gì mới

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

Bản phát hành mới nhất. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Quy tắc ngân sách.** Đặt giới hạn chi tiêu cho từng người trên các nhóm API key, với các pool dùng chung và tùy chỉnh cá nhân. Không có gì thay đổi cho đến khi bạn tạo một quy tắc. [Quy tắc ngân sách](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Các model Claude 5.6.** Claude Opus 5.6 và Claude Sonnet 5.6 hiện có trên Anthropic, Claude Code, Amazon Bedrock và Vertex AI. Các model mặc định vẫn giữ nguyên. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Suy luận bền vững.** Chọn chế độ Persistent trên `/v1/responses` cho Codex app-server và các kết nối bằng khóa API OpenAI, để một yêu cầu có thể duy trì việc suy luận trong tối đa 24 giờ. Sử dụng tính năng truyền phát trong phiên bản này. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** Thiết lập và khởi chạy `omp` từ CLI, đồng thời chọn model cho từng vai trò của nó trong dashboard. [Tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Tìm kiếm và OCR.** Sử dụng các API DeepSeek Search và Fetch, hoặc gửi tài liệu đến OCR.space, LlamaParse, Datalab, Unstructured và Nutrient. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Giọng nói và model cục bộ.** Tính năng chuyển văn bản thành giọng nói bổ sung Azure AI Speech, Vercel AI Gateway và Ollama cục bộ. Jan, KoboldCpp, GPT4All, SGLang và TabbyAPI tham gia với vai trò các runtime chat cục bộ. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Vận hành.** Một webhook nêu tên tài khoản không vượt qua được bước xác thực. Khi máy chủ thiếu tài nguyên, các request nền sẽ bị từ chối trước các request tương tác. [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` cho các công cụ lập trình, giới hạn chi phí và token theo từng API key, tùy chọn đăng nhập bằng passkey, trang quota tùy chọn dành cho chủ sở hữu key, lịch kết hợp theo thời gian và Radar không còn yêu cầu supporter key. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Tùy chọn tài khoản cho các combo Auto, các chiến lược `expiry-first` và `jev`, combo theo endpoint, chính sách API key có thể tái sử dụng và đăng nhập bằng ChatGPT hoặc Microsoft 365 Copilot. [Ghi chú phát hành](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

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

Xem [CHANGELOG.md](CHANGELOG.md) để biết tất cả thay đổi và [ROADMAP.md](../../../ROADMAP.md) để biết các công việc đã lên kế hoạch.

<br/>

<a id="compatible-clis--coding-agents"></a>

## CLI & tác nhân lập trình tương thích

Danh mục dashboard liệt kê **39 tích hợp** (28 công cụ lập trình và 11 tác nhân). Tệp kê khai CLI bổ sung Gemini CLI, khởi chạy bằng `omniroute run`, cùng bốn công cụ mà hệ thống chỉ có thể phát hiện. Trong số đó, **8** công cụ khởi chạy bằng `omniroute run`, **12** công cụ có thể được thiết lập bằng `omniroute configure`, và **16** công cụ có lệnh `setup-*` riêng. Hãy chọn cách phù hợp với nhu cầu của bạn.

### Nếu bạn muốn khởi chạy một công cụ bằng một lệnh

`omniroute run` khởi động công cụ với URL và khóa của OmniRoute trong môi trường của công cụ. Không có dữ liệu nào được ghi vào đĩa.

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

# Hoặc chọn nhà cung cấp và mô hình một cách tương tác, rồi ghi cấu hình riêng của công cụ:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

Mọi lệnh đều sử dụng remote context đang hoạt động (`omniroute connect <host>`). `--dry-run` in ra chính xác env và args mà không chạy bất kỳ thứ gì, còn `--api-key-env NAME` giữ key không xuất hiện trong lịch sử shell của bạn. Qwen Code, Gemini CLI và Oh My Pi chạy trong một home tạm thời sẽ bị xóa khi thoát. WhyCodes chỉ đọc provider từ `config.toml`, vì vậy hãy chạy `setup-whycodes` một lần trước `run whycodes`. → [Tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)

### Nếu bạn muốn OmniRoute ghi cấu hình của công cụ

`omniroute configure <tool>` cho phép bạn chọn nhà cung cấp và mô hình, sau đó ghi tệp cấu hình riêng của công cụ. Tám mục tiêu khởi chạy đều hỗ trợ lệnh này, cùng với bốn công cụ bên dưới. Bốn công cụ khác thay vào đó có lệnh `setup-*` riêng.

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="CLI tùy chỉnh"/><br/><sub><b>CLI tùy chỉnh</b></sub></td>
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

### Cũng được báo cáo là hoạt động

deyin.ai và Zoo Code không có trong danh mục hoặc bản kê khai CLI. Hãy cấu hình chúng dưới dạng các ứng dụng khách tương thích với OpenAI chung.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Các ô văn bản màu xám đánh dấu những công cụ có biểu tượng không được lưu trữ trong kho lưu trữ này; chúng là các trình giữ chỗ, không phải logo của dự án. Hướng dẫn thiết lập theo từng công cụ → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Các gói OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, được cài đặt bằng `omniroute setup opencode`) và [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). `@omniroute/opencode-provider` phiên bản cũ đã bị ngừng hỗ trợ.</sub>

<a id="ai-providers"></a>

## 541 Nhà cung cấp AI, 78 nhà cung cấp có quyền truy cập miễn phí

Mỗi con số đếm một khía cạnh khác nhau. Không có con số nào được cộng vào con số khác.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="Mỗi con số đếm gì. 541 provider đã đăng ký. Hơn 140 provider được đánh dấu có ưu đãi miễn phí. 78 provider có quyền truy cập miễn phí: 75 provider yêu cầu API key, 1 provider không yêu cầu key, 2 provider thông qua tài khoản công cụ và 0 provider thông qua web chat. 369 hàng trong catalog có quyền truy cập miễn phí, 311 model miễn phí riêng biệt, 40 provider định kỳ hoặc không cần key, và 34 pool có quota được công bố. Khoảng 11,8 tỷ token miễn phí mỗi tháng khi cộng mọi hàng trong catalog, bao gồm cả các ưu đãi đã kết thúc; khoảng 135 triệu mỗi tháng khi chỉ tính mỗi quota dùng chung một lần."/>

<sub>Danh mục trò chuyện: danh sách mô hình tĩnh từ 255 trong số các nhà cung cấp, 3.335 cặp nhà cung cấp/mô hình, 1.614 ID mô hình thô riêng biệt.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### Mọi phòng thí nghiệm lớn — thông qua một endpoint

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

<sub>Đã hiển thị 18 trong số 541 nhà cung cấp đã đăng ký. Xem tất cả trong [Tài liệu tham khảo về nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

<a id="free-every-day-or-month"></a>

### Miễn phí mỗi ngày hoặc mỗi tháng

Các nhà cung cấp này cung cấp quyền truy cập miễn phí định kỳ hoặc không cần khóa.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Định kỳ<br/>Kilo Auto Free, Tencent Hy3<br/>12 mô hình miễn phí, không có giới hạn token được công bố</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>Định kỳ<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Khoảng 200 yêu cầu/ngày</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Định kỳ<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Không có giới hạn token được công bố</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Định kỳ<br/>ERNIE 4.0 8K<br/>Không có giới hạn token được công bố</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>Không cần khóa<br/>24 mô hình, không cần khóa<br/>Quyền truy cập ẩn danh được cung cấp trên cơ sở nỗ lực tốt nhất</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>Hằng ngày<br/>9 mô hình<br/>10K Neurons/ngày</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Định kỳ<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Khoảng 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Hằng ngày<br/>Các mô hình <code>:free</code><br/>Nạp thêm $10 một lần sẽ nâng giới hạn lên 1.000 yêu cầu/ngày</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Định kỳ<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Bị giới hạn tốc độ, không có giới hạn token được công bố</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Hằng ngày<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Giới hạn hằng ngày cho mỗi mô hình</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Hằng tháng<br/>Dòng Command A<br/>Khoảng 800K token/tháng</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Hằng tháng<br/>morph-v3-large, morph-v3-fast<br/>200 yêu cầu/tháng</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### Tín dụng dùng thử và khi đăng ký

Các gói dùng thử và tín dụng khi đăng ký này là những ưu đãi một lần, sẽ hết hoặc hết hạn.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Tín dụng $5 dùng một lần, có hiệu lực trong 30 ngày. Yêu cầu thẻ.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Tín dụng khi đăng ký cho 9 mô hình</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Các mô hình $0 do SiliconFlow liệt kê<br/>Tín dụng $1, cùng các mô hình $0 sau khi xác minh danh tính</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M token khi đăng ký, không cần thẻ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Tín dụng khởi đầu $1</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Tín dụng dùng thử $1–5</sub></td>
  </tr>
</table>

Giới hạn và điều kiện đủ điều kiện của nhà cung cấp có thể thay đổi; hãy kiểm tra nhà cung cấp trước khi dựa vào một hạn ngạch. Danh mục đầy đủ → [Tài liệu tham khảo nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md) · Giới hạn, nhóm và phép tính ngân sách → [Các gói miễn phí](docs/reference/FREE_TIERS.md) · Mức sử dụng trực tiếp → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute chạy ở đâu

> Một máy chủ, nhiều nơi sử dụng: cài đặt npm toàn cục, container, ứng dụng desktop, thanh menu macOS hoặc điện thoại Android. Sau đó, các client kết nối với máy chủ từ trình duyệt, VS Code hoặc OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="lượt tải npm mỗi tháng"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="lượt tải Docker tổng hợp của diegosouzapw/omniroute và cheaperinference/omniroute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="lượt tải nội dung phát hành GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="phiên bản OmniCopilot trên Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="lượt tải DMG của OmniRouteTray"/></a>
</p>

### Chạy máy chủ

<table>
  <tr><th align="left">Nền tảng</th><th align="left">Cài đặt</th><th align="left">Ghi chú</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS và Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> hoặc <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> và <code>linux/arm64</code>. Các image trước đó và kênh <code>next</code> vẫn dùng <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> hoặc Quadlet</td><td align="left">Các unit dựng sẵn trong <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Máy chủ không giao diện / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Chỉ API, tắt dashboard. Gói Compose được tăng cường bảo mật trong <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Ứng dụng desktop (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Tải xuống từ Releases</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel và Apple Silicon), Linux <code>.AppImage</code> và <code>.deb</code> (x64 và arm64)</td></tr>
  <tr><td align="left" nowrap><b>Khay hệ thống từ CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows và Linux có giao diện đồ họa. Menu khay mở dashboard và nhật ký, bật/tắt tự khởi động, dừng máy chủ</td></tr>
  <tr><td align="left" nowrap><b>Thanh menu macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Ứng dụng do cộng đồng phát triển. Giám sát và tự động cập nhật máy chủ. Apple Silicon, macOS 13+. <a href="#omniroutetray">Chi tiết bên dưới</a></td></tr>
  <tr><td align="left" nowrap><b>Linux tray (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">Cài đặt từ repository của ứng dụng</a></td><td align="left">Ứng dụng cộng đồng. Widget KDE Plasma 6, cùng với khay Qt cho GNOME, XFCE và các trình quản lý cửa sổ dạng xếp lớp. Giám sát server và hiển thị quota cùng nhật ký. Được tác giả kiểm thử trên KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Không cần root. Cần Node 22.x hoặc 24.x+ và các công cụ build cho module gốc. Tắt tính năng tối ưu hóa pin để ứng dụng tiếp tục chạy</td></tr>
  <tr><td align="left" nowrap><b>Từ mã nguồn</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Phát triển và đóng góp cho dự án</td></tr>
</table>

> [!NOTE]
> **Node.js là runtime được hỗ trợ.** Một cơ chế tương thích ở mức nỗ lực tốt nhất cho phép `bun install -g omniroute` khởi động trên `bun:sqlite`, nhưng không có cùng mức đảm bảo hỗ trợ.

### Kết nối với máy chủ đang chạy

<table>
  <tr><th align="left">Client</th><th align="left">Cách thực hiện</th><th align="left">Ghi chú</th></tr>
  <tr><td align="left" nowrap><b>Trình duyệt / PWA</b></td><td align="left" nowrap>Mở dashboard → "Thêm vào Màn hình chính" / "Cài đặt ứng dụng"</td><td align="left">Android, iOS và Chrome/Edge trên desktop. Chạy toàn màn hình và lưu vào bộ nhớ đệm các nội dung tĩnh; máy chủ phải luôn có thể truy cập để định tuyến</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Cài đặt extension <b>OmniCopilot</b></td><td align="left">Các model OmniRoute xuất hiện trong bộ chọn Copilot Chat gốc. <a href="#omnicopilot">Chi tiết bên dưới</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> hoặc <code>@omniroute/opencode-provider</code></td><td align="left">Ghi cấu hình provider OpenCode cho gateway của bạn</td></tr>
</table>

### Tổng quan phân phối

Thu thập vào 2026-12-23.

| Số liệu                                       |   Số lượng | Phạm vi                                                                                                                          |
| --------------------------------------------- | ---------: | -------------------------------------------------------------------------------------------------------------------------------- |
| lượt tải npm trong 30 ngày qua                |   249,000+ | `omniroute`, 30 ngày trước ngày thu thập                                                                                         |
| Lượt pull Docker, cả hai image                | 2,688,000+ | `diegosouzapw/omniroute` và `cheaperinference/omniroute`, kể từ tháng 2 năm 2026                                                 |
| Tổng lượt tải các asset phát hành trên GitHub |   775,000+ | Trình cài đặt cùng manifest cập nhật, kho lưu trữ mã nguồn, SBOM và các gói tùy chọn                                             |
| Thành viên Discord                            |      2,578 | Thành viên máy chủ Discord của dự án                                                                                             |
| Thành viên Telegram                           |      2,414 | Thành viên nhóm Telegram của dự án                                                                                               |
| Người theo dõi WhatsApp                       |        379 | Người theo dõi kênh WhatsApp của dự án                                                                                           |
| lượt tải npm kể từ lần phát hành đầu tiên     | 1,450,000+ | `omniroute`, 14 tháng 2 – 15 tháng 11 năm 2026                                                                                   |
| lượt kéo Docker, image lịch sử                |  2,167,893 | `diegosouzapw/omniroute`, tháng 2 – 29 tháng 11 năm 2026                                                                         |
| lượt kéo Docker, image của tổ chức            |      7,906 | `cheaperinference/omniroute`, image chính thức, 16 – 29 tháng 11 năm 2026                                                        |
| lượt tải trình cài đặt cho máy tính để bàn    |   201,000+ | Các asset phát hành kết thúc bằng `.exe`, `.dmg`, `.AppImage` hoặc `.deb`, 283 bản phát hành, tính đến ngày 16 tháng 11 năm 2026 |
| OmniCopilot, VS Code Marketplace              |    54,400+ | Số liệu `install` trên Marketplace, tính đến ngày 2 tháng 12 năm 2026                                                            |
| OmniCopilot, Open VSX                         |    23,800+ | `downloadCount` trên Open VSX, tính đến ngày 2 tháng 12 năm 2026                                                                 |
| lượt tải DMG OmniRouteTray                    |     1,600+ | Tất cả bản phát hành `zoispag/omniroute-tray`, tính đến ngày 16 tháng 11 năm 2026                                                |

<sub>Bộ thu thập cập nhật sáu hàng đầu tiên mỗi ngày, còn mỗi hàng tiếp theo là một khảo sát thủ công được ghi ngày trong ô Phạm vi của hàng đó. Lượt tải xuống, lượt cài đặt và lượt pull không đại diện cho số người dùng riêng biệt, còn thành viên và người theo dõi được tính riêng theo từng kênh. Mỗi hàng giữ phạm vi riêng, vì vậy các hàng không được cộng dồn. Nguồn: API lượt tải xuống npm, API Docker Hub, API GitHub Releases, số lượng thành viên từ Discord, Telegram và WhatsApp, API thư viện Visual Studio Marketplace, API Open VSX. Các badge bên trên được cập nhật trực tiếp.</sub>

<sub>Hướng dẫn: [Docker](docs/guides/DOCKER_GUIDE.md) · [Chế độ không giao diện](../../guides/HEADLESS.md) · [Máy tính để bàn](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Khay trên thanh menu](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute bên trong Copilot Chat gốc của VS Code

> Không có thanh bên mới và cũng không có giao diện trò chuyện mới. Mọi mô hình trò chuyện mà OmniRoute cung cấp đều xuất hiện trong **bộ chọn mô hình Copilot Chat bạn vẫn dùng**, đồng thời chế độ tác nhân, gọi công cụ, máy chủ MCP và hướng dẫn tùy chỉnh của Copilot vẫn hoạt động trên mô hình bạn chọn.

Cài đặt **OmniCopilot**, khởi động máy chủ OmniRoute (tiện ích mở rộng mặc định sử dụng `http://localhost:20128`), sau đó mở Copilot Chat → bộ chọn mô hình → **Quản lý mô hình…** → **OmniRoute** và đánh dấu các mô hình bạn muốn. Trong trình chỉnh sửa, bạn cũng có thể mở chế độ xem **Tiện ích mở rộng**, tìm kiếm **"OmniRoute"** và nhấp vào **Cài đặt**.

<table>
  <tr><th align="left">Kho</th><th align="left">Cài đặt</th><th align="left">Trình chỉnh sửa</th><th align="right">Ảnh chụp, 2 tháng 12 năm 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code bản ổn định và Insiders</td><td align="right">54,400+ lượt cài đặt</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ lượt tải xuống</td></tr>
</table>

<sub>Bản phát hành hiện tại trên cả hai store: <b>1.5.5</b> (phát hành ngày 13 tháng 12 năm 2026). Lượt cài đặt trên Marketplace và lượt tải xuống Open VSX là các chỉ số khác nhau và không được cộng dồn. Một fork phải triển khai API chat-provider của VS Code để các model xuất hiện.</sub>

<table>
  <tr><th align="left">Khả năng</th><th align="left">Bạn nhận được gì</th></tr>
  <tr><td align="left" nowrap><b>Chế độ tác nhân và gọi công cụ</b></td><td align="left">Chạy trên API nhà cung cấp mô hình ngôn ngữ gốc của VS Code, nên chế độ tác nhân, công cụ, máy chủ MCP và các chỉ dẫn của Copilot hoạt động không thay đổi. Tên công cụ MCP dài hơn 64 ký tự sẽ được rút ngắn khi truyền và khôi phục lại</td></tr>
  <tr><td align="left" nowrap><b>Thị giác</b></td><td align="left">Các mô hình được đánh dấu có khả năng xử lý hình ảnh trong danh mục OmniRoute sẽ chấp nhận tệp đính kèm hình ảnh trong cuộc trò chuyện</td></tr>
  <tr><td align="left" nowrap><b>Suy luận trực tuyến</b></td><td align="left">Các mô hình tư duy hiển thị quá trình suy luận phía trên câu trả lời trong khi nội dung được truyền trực tuyến. Trên VS Code 1.120+, menu <b>Mức độ suy luận</b> sẽ gửi <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Giá và tổ hợp trong bộ chọn</b></td><td align="left">Mỗi mô hình hiển thị giá và cửa sổ ngữ cảnh. Các tổ hợp OmniRoute xuất hiện dưới dạng mô hình, cùng với chiến lược và các bước của chúng</td></tr>
  <tr><td align="left" nowrap><b>Kết nối và mức sử dụng</b></td><td align="left">Chấm trên thanh trạng thái, tỷ lệ phần trăm giới hạn hằng ngày và bảng trong Thanh hoạt động hiển thị chi phí của khóa cùng hạn ngạch của nhà cung cấp (cần máy chủ OmniRoute phiên bản v3.8.50 trở lên)</td></tr>
  <tr><td align="left" nowrap><b>Bảo mật khóa</b></td><td align="left">Khóa API được lưu trong VS Code SecretStorage (chuỗi khóa của hệ điều hành), gắn với máy chủ mà khóa được lưu cho. Có thể tùy chọn một khóa cho từng workspace</td></tr>
  <tr><td align="left" nowrap><b>CLI lập trình</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> ghi các cấu hình OmniRoute cho Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode và nhiều công cụ khác</td></tr>
  <tr><td align="left" nowrap><b>Bảng điều khiển trong tab</b></td><td align="left">Mở bảng điều khiển OmniRoute trong một tab trình soạn thảo khi máy chủ được xây dựng với <code>DASHBOARD_ALLOW_EMBED=vscode</code>; nếu không, sẽ chuyển sang trình duyệt</td></tr>
  <tr><td align="left" nowrap><b>42 ngôn ngữ</b></td><td align="left">Giao diện tiện ích mở rộng sử dụng ngôn ngữ hiển thị của VS Code</td></tr>
</table>

> [!NOTE]
> **Yêu cầu.** OmniCopilot cần **VS Code 1.104+**. Từ **VS Code 1.122**, các mô hình của nhà cung cấp hoạt động mà không cần đăng nhập GitHub hoặc gói Copilot; các phiên bản cũ hơn cũng cần một gói Copilot đã đăng nhập. Tính năng hoàn thành nội tuyến và các tính năng dựa trên embedding nằm ngoài API nhà cung cấp và vẫn cần GitHub Copilot. Với Copilot Business/Enterprise, quản trị viên có thể vô hiệu hóa các nhà cung cấp mô hình bên thứ ba. Mức sử dụng ở nhà cung cấp nguồn tuân theo giá và hạn ngạch riêng của từng nhà cung cấp.

<sub>Mã nguồn, vấn đề và bản phát hành: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Hướng dẫn thiết lập, số lượng trong bộ chọn, tab bảng điều khiển và khắc phục sự cố: [Hướng dẫn Copilot Chat của VS Code](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute trên thanh menu macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** giữ cho `omniroute serve` chạy từ thanh menu: khởi động máy chủ, duy trì hoạt động qua các lần khởi động lại và cập nhật ngay tại chỗ mà không cần mở terminal. Được xây dựng bằng [Tauri v2](https://v2.tauri.app/), ứng dụng đi kèm runtime Node 24 được ký riêng và bản cài đặt OmniRoute thuộc ứng dụng, đồng thời dùng chung cấu hình và cơ sở dữ liệu hiện có trong `~/.omniroute/` của bạn.

<table>
  <tr><th align="left">Tính năng</th><th align="left">Tính năng này thực hiện gì</th></tr>
  <tr><td align="left" nowrap><b>Giám sát máy chủ</b></td><td align="left">Khởi chạy <code>omniroute serve</code> hoặc tiếp nhận một phiên bản đang chạy; khởi động lại bằng một cú nhấp</td></tr>
  <tr><td align="left" nowrap><b>Tình trạng gateway</b></td><td align="left">Nhà cung cấp đang hoạt động, độ trễ p95, tỷ lệ bộ nhớ đệm lời nhắc và các bộ ngắt mạch đang mở trong một dòng trạng thái</td></tr>
  <tr><td align="left" nowrap><b>Hạn ngạch</b></td><td align="left">Thanh hạn ngạch của nhà cung cấp và giới hạn phiên/hằng tuần của Claude cùng đồng hồ đếm ngược đến lúc đặt lại, hiển thị dưới dạng % còn lại hoặc % đã dùng; ẩn những tài khoản bạn không cần</td></tr>
  <tr><td align="left" nowrap><b>Chi phí và xu hướng</b></td><td align="left">Chi phí Hôm nay, Hôm qua, 1D, 7D hoặc 30D, tính bằng đô la hoặc token, cùng biểu đồ đường thu gọn về mức sử dụng trong 30 ngày</td></tr>
  <tr><td align="left" nowrap><b>Tự động cập nhật</b></td><td align="left">Cài đặt các bản phát hành OmniRoute mới ngay tại chỗ: cài đặt theo giai đoạn, hoán đổi nguyên tử, khôi phục khi thất bại. Đồng thời thông báo khi có bản phát hành tray mới hơn</td></tr>
  <tr><td align="left" nowrap><b>Chẩn đoán, nhật ký, bảng điều khiển</b></td><td align="left">Chẩn đoán bằng một cú nhấp, nhật ký máy chủ và bảng điều khiển từ liên kết cổng</td></tr>
  <tr><td align="left" nowrap><b>Chỉ trên tray, khởi động khi đăng nhập</b></td><td align="left">Không có biểu tượng trên dock; hoạt động theo space hiện tại, bao gồm cả các ứng dụng toàn màn hình; tùy chọn khởi chạy khi đăng nhập</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura trở lên. Bản phát hành mới nhất <b>v0.1.22</b>; <b>hơn 1.600 lượt tải DMG</b> trên tất cả các bản phát hành tính đến ngày 16 tháng 11 năm 2026. Muốn tải xuống? Lấy tệp <code>.dmg</code> từ <a href="https://github.com/zoispag/omniroute-tray/releases">Các bản phát hành</a>; bản dựng được ký ad-hoc, vì vậy hãy chạy <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> một lần (Homebrew thực hiện việc này cho bạn).<br/>Dự án cộng đồng của <a href="https://github.com/zoispag">@zoispag</a> (MIT), không phải bản phát hành chính thức của OmniRoute.</sub>

<br/>

<a id="private--local-first"></a>

## Riêng tư & Ưu tiên cục bộ

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Riêng tư và ưu tiên chạy cục bộ — gateway và control plane của OmniRoute chạy trên máy của bạn. Prompt được gửi đến upstream provider được chọn cho từng request; OmniRoute không thêm một bước xử lý prompt được lưu trữ nào và telemetry bị tắt theo mặc định; các bước kiểm tra bản cập nhật và catalog mặc định chỉ đọc. Credential được mã hóa khi lưu trữ bằng AES-256-GCM khi STORAGE_ENCRYPTION_KEY được thiết lập (CLI, các script khởi động, Docker image và ứng dụng desktop sẽ tạo biến này trong lần chạy đầu tiên); nếu không có key, chúng được lưu dưới dạng văn bản thuần túy; các biện pháp kiểm soát bao gồm giới hạn phạm vi API key, lọc IP, giới hạn tốc độ, lớp bảo vệ chống prompt injection, loại bỏ upstream header, che giấu PII khi người dùng chọn, lỗi đã được làm sạch và audit trail SQLite cục bộ. OmniRoute được cấp phép theo MIT và có thể tự lưu trữ."/>

<sub>📖 [Ủy quyền](docs/architecture/AUTHZ_GUIDE.md) · [Cơ chế bảo vệ](docs/security/GUARDRAILS.md) · [Tuân thủ](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## CLI đầy đủ, MCP và A2A

> OmniRoute cung cấp một ứng dụng dòng lệnh với **91 lệnh và nhóm lệnh cấp cao nhất** (754 lệnh nếu tính cả các lệnh con), một **máy chủ MCP với 129 công cụ và 34 phạm vi**, cùng một **agent A2A với 6 kỹ năng**. Script, terminal và agent AI đều có thể vận hành cùng một gateway.

<a id="a-real-cli-not-just-start"></a>

### CLI thực thụ, không chỉ có `start`

```bash
omniroute                 # khởi động gateway và dashboard (cổng 20128)
omniroute setup           # trình hướng dẫn thiết lập lần chạy đầu tiên
omniroute repl            # trò chuyện tương tác trong terminal (/model /combo /skill /memory)
omniroute chat "hello"    # prompt một lần; cũng đọc --file hoặc --stdin
omniroute doctor          # kiểm tra cấu hình, cơ sở dữ liệu, cổng, runtime Node và các phụ thuộc native
```

Cờ toàn cục `--output table|json|jsonl|csv` giúp sử dụng cùng các lệnh này trong script và CI.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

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

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="Bản demo terminal động của CLI OmniRoute đang chạy omniroute providers list, omniroute combo list và omniroute health với dữ liệu mẫu, trên nền danh sách luân phiên gồm 91 lệnh và nhóm lệnh cấp cao nhất: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate và nhiều lệnh khác."/>

</div>

<a id="connect-an-agent"></a>

### Kết nối một agent

Một agent hoặc mã nguồn của riêng bạn có thể điều khiển việc định tuyến, nhà cung cấp, combo, bộ nhớ đệm, nén và memory thông qua bất kỳ giao diện nào sau đây. Các đường dẫn HTTP được gateway cung cấp, mặc định tại `http://localhost:20128`.

| Giao diện               | Endpoint hoặc lệnh         | Dùng cho                                                                                   |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------ |
| MCP qua stdio           | `omniroute --mcp`          | Claude Desktop, Cursor và các client MCP cục bộ khác                                       |
| MCP qua Streamable HTTP | `/api/mcp/stream`          | Client MCP từ xa: 129 công cụ, 34 phạm vi, mọi lệnh gọi đều được ghi vào nhật ký kiểm toán |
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

<a id="save-1595-tokens--automatically"></a>

## Tiết kiệm 15–95% token — Tự động

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### Cách hoạt động — pipeline, kiến trúc & phép tính mức tiết kiệm

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="Pipeline nén OmniRoute: một yêu cầu 10.000 token từ client đi qua 13 engine có thể kết hợp — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra và OmniGlyph — và có thể đến nhà cung cấp với khoảng 1.080 token trong ví dụ xếp chồng được ghi nhận. Nội dung có cấu trúc được bảo vệ bằng các bộ bảo toàn và cổng độ trung thực theo từng bước; các chế độ mất mát hoặc thử nghiệm được chỉ định rõ có thể biến đổi nội dung đủ điều kiện."/>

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

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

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

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="Bắt đầu nhanh với OmniRoute trong sáu bước. Kiểm tra bằng node --version để xác nhận Node.js 22.22.2 trở lên trong nhánh 22.x, hoặc 24.x, 25.x hay 26.x. Chạy npm install -g omniroute, sau đó chạy omniroute. Mở bảng điều khiển tại http://localhost:20128, đặt mật khẩu và kết nối một provider. Trong API Keys, tạo một khóa OmniRoute và lưu lại khi được hiển thị. Gửi một POST đến /v1/chat/completions với model auto. GET /v1/models liệt kê những gì khóa của bạn có thể truy cập. Chạy omniroute configure codex hoặc omniroute run claude --model auto để kết nối công cụ lập trình của bạn.">

<sub>Phạm vi Node.js lấy từ <code>engines.node</code> trong <a href="../../../package.json">package.json</a>. Nếu không có mật khẩu bảng điều khiển, bạn không thể thêm provider trong quá trình thiết lập. Thiết lập công cụ thủ công: <a href="docs/guides/CLI-INTEGRATIONS.md">Tích hợp CLI</a>.</sub>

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

<a id="more-install-methods--docker-source-pnpm-arch"></a>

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
làm theo [hướng dẫn thư mục dữ liệu theo topology](../../../contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Hướng dẫn Podman](../../../contrib/podman/README.md) — build Compose, Podman Machine và
thiết lập Linux/systemd Quadlet.

**Phát triển cục bộ**

Chạy `npm ci`, sau đó chạy `npm run setup:dev` trong bản checkout mã nguồn. Lệnh thiết lập
chuẩn bị các công cụ dev đã được rà soát, kiểm tra các dependency native, tạo hoặc cập nhật
`.env` và cài đặt các hook Husky. Khởi động ứng dụng bằng `npm run dev`.

Để sử dụng runtime headless, không có dashboard, hãy dùng profile Docker `base` (ở trên) hoặc
[Hướng dẫn Termux](docs/guides/TERMUX_GUIDE.md). CLI và dashboard web được phục vụ bởi
cùng một tiến trình trên một cổng, vì vậy hiện chưa có package chỉ dành cho CLI riêng biệt.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute trong thực tế

<a id="video-guides"></a>

## Hướng dẫn bằng video

Các nhà sáng tạo trong cộng đồng đã xuất bản hàng nghìn video về OmniRoute. Hãy sử dụng danh sách phù hợp với nhu cầu của bạn.

### Nếu bạn muốn xem cách thiết lập

Các video hướng dẫn gần đây. Mỗi liên kết đã được kiểm tra với endpoint oEmbed của YouTube vào ngày 2026-11-16.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Nhà sáng tạo                                                      | Nội dung                                                               | Ngày xuất bản | Lượt xem tại thời điểm chụp |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------- | --------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Cài đặt và cấu hình OmniRoute với các API LLM miễn phí cho Claude Code | 2026-11-04    |                      55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Kết nối Claude, GPT và Gemini với OmniRoute                            | 2026-10-23    |                       1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Chạy Hermes Agent thông qua OmniRoute (bằng tiếng Ả Rập)               | 2026-11-05    |                      12,711 |

### Nếu bạn muốn xem các video có nhiều lượt xem nhất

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

|   # | <img width="2000" height="0" alt=""> Người sáng tạo                              | Nền tảng       | Ngày đăng  | Lượt xem đã biết |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ---------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |        3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |        1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |        1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |          785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |          692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |          685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |          620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |          610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |          547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |          426,596 |

Tiêu đề và chú thích của người sáng tạo là nội dung riêng của họ. Một số nội dung hứa hẹn nhiều hơn những gì OmniRoute đảm bảo; hạn ngạch và điều khoản của nhà cung cấp quyết định những gì bạn thực sự nhận được.

### Nếu bạn muốn xem các con số

| <img width="2000" height="0" alt=""> Nền tảng |     Video | Lượt xem đã biết |
| --------------------------------------------- | --------: | ---------------: |
| YouTube                                       |     2,547 |       17,527,377 |
| Instagram                                     |       680 |       18,210,203 |
| TikTok                                        |       838 |       13,668,846 |
| **Tổng**                                      | **4,065** |   **49,406,426** |

Ảnh chụp dữ liệu ngày 2026-12-23: **4,065 video duy nhất** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 lượt xem đã biết**, **2,505 kênh và hồ sơ**. Các mục trùng lặp được hợp nhất theo URL chuẩn, giữ lại số lượt xem cao nhất; những video chưa có số lượt xem chưa được tính. Thời điểm thu thập dữ liệu khác nhau tùy nền tảng.

### Nếu bạn đã tạo một video

**Bạn đã tạo video về OmniRoute?** Hãy mở một [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) hoặc một [discussion](https://github.com/cheaper-inference/OmniRoute/discussions) kèm liên kết và chúng tôi sẽ thêm video đó vào đây.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# Cộng đồng & Trợ giúp

> Mọi thứ ở một nơi — theo dõi người bảo trì, trò chuyện với cộng đồng hoặc mở một issue.

| Kênh                                                  | Ở đâu / bằng cách nào                                                                                                            |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — theo dõi người bảo trì              | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                        |
| 🐙 **GitHub** — theo dõi để nhận bản phát hành và mẹo | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                 |
| 💬 **Discord**                                        | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                           |
| ✈️ **Telegram**                                       | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                           |
| 🟢 **WhatsApp — 🌍 Toàn cầu**                         | [tham gia nhóm](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                                 |
| 🟢 **WhatsApp — 🇧🇷 Brazil**                           | [tham gia nhóm](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                 |
| 🌍 **Trang web**                                      | [omniroute.online](https://omniroute.online)                                                                                     |
| 🌍 **🌍Cộng đồng StHub OmniRoute (miễn phí)**         | [cổng StHub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                              |
| 📦 **Mã nguồn**                                       | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                         |
| 🐛 **Báo cáo lỗi**                                    | [mở một issue](https://github.com/cheaper-inference/OmniRoute/issues) — đính kèm đầu ra của `npm run system-info`                |
| 🤝 **Đóng góp**                                       | [CONTRIBUTING.md](CONTRIBUTING.md) · [Mô hình phân nhánh & phát hành](docs/ops/BRANCHING_MODEL.md) · chọn một `good first issue` |
| 💚 **Hỗ trợ dự án**                                   | [Các cách hỗ trợ ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                           |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## Ngăn xếp công nghệ

OmniRoute được xây dựng bằng những công nghệ sau, như được khai báo trong [`package.json`](../../../package.json) trên `release/v3.8.56`.

<table>
  <tr><th align="left">Lớp</th><th align="left">Công nghệ</th></tr>
  <tr><td nowrap><b>Runtime</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x từ 22.22.2 và 24.x đến 26.x). Bun 1.4.5 chỉ được ghim để chạy một vài tập lệnh build và một nhánh tương thích ở mức cố gắng tối đa; đây không phải là runtime được hỗ trợ</td></tr>
  <tr><td nowrap><b>Ngôn ngữ</b></td><td>TypeScript 6 cho ứng dụng và streaming engine (<code>src/</code> và <code>open-sse/</code>); CLI <code>omniroute</code> trong <code>bin/</code> là JavaScript dạng ES module</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, cùng với Keak CI UI Kit được vendored (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Cơ sở dữ liệu</b></td><td>SQLite với cơ chế ghi nhật ký WAL thông qua better-sqlite3, cùng chuỗi dự phòng trình điều khiển — 213 mô-đun trong <code>src/lib/db/</code>, 281 bản di chuyển</td></tr>
  <tr><td nowrap><b>Bộ nhớ</b></td><td>Tìm kiếm toàn văn SQLite FTS5 + vector embedding được lượng tử hóa int8 với typed decay; Qdrant tùy chọn</td></tr>
  <tr><td nowrap><b>Schema</b></td><td>Zod 4 — hợp đồng API và xác thực đầu vào/đầu ra của công cụ MCP</td></tr>
  <tr><td nowrap><b>Giao thức</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 công cụ) + A2A v0.3 (JSON-RPC 2.0 + SSE) với khả năng tương thích client A2A v1.0</td></tr>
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

<a id="documentation"></a>

## Tài liệu

Mọi tệp Markdown trong [`docs/`](docs/) ngoại trừ các bản dịch đều được liên kết bên dưới, cùng với các tài liệu nằm ở nơi khác trong kho lưu trữ (hướng dẫn đóng góp, nhật ký thay đổi, README của các gói và tệp OpenAPI). Chỉ mục có thể tìm kiếm là [`docs/README.md`](../../README.md). Các bản dịch sang 66 ngôn ngữ nằm trong [`docs/i18n/`](../README.md).

| Nếu bạn…                                              | <img width="2000" height="0" alt=""> Đọc trước                           | Sau đó xem                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------- |
| mới làm quen với OmniRoute                            | [Chỉ mục tài liệu](../../README.md)                                      | [13 tài liệu](#docs-start)       |
| đang triển khai hoặc vận hành máy chủ                 | [Hướng dẫn Docker](docs/guides/DOCKER_GUIDE.md)                          | [24 tài liệu](#docs-deploy)      |
| muốn kiểm soát cách định tuyến các yêu cầu            | [Động cơ Auto-Combo](docs/routing/AUTO-COMBO.md)                         | [20 tài liệu](#docs-routing)     |
| muốn theo dõi chi phí và hạn ngạch                    | [Theo dõi chi phí và mức sử dụng](docs/guides/COST_TRACKING.md)          | [10 tài liệu](#docs-usage)       |
| đang kết nối một nhà cung cấp cụ thể                  | [Tài liệu tham chiếu nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md) | [33 tài liệu](#docs-providers)   |
| muốn tiết kiệm token hoặc thêm ngữ cảnh               | [Hướng dẫn nén](docs/compression/COMPRESSION_GUIDE.md)                   | [11 tài liệu](#docs-compression) |
| sử dụng công cụ lập trình hoặc CLI omniroute          | [Tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)                          | [17 tài liệu](#docs-cli)         |
| đang xây dựng dựa trên API                            | [Tài liệu tham chiếu API](docs/reference/API_REFERENCE.md)               | [17 tài liệu](#docs-api)         |
| muốn mở rộng OmniRoute hoặc theo dõi lưu lượng của nó | [Chợ plugin](docs/frameworks/PLUGIN_MARKETPLACE.md)                      | [16 tài liệu](#docs-extend)      |
| định tuyến lưu lượng hướng lên qua proxy              | [Hướng dẫn proxy](docs/ops/PROXY_GUIDE.md)                               | [6 tài liệu](#docs-network)      |
| đang xem xét bảo mật                                  | [Chính sách bảo mật](SECURITY.md)                                        | [17 tài liệu](#docs-security)    |
| muốn hiểu mã nguồn                                    | [Kiến trúc](docs/architecture/ARCHITECTURE.md)                           | [10 tài liệu](#docs-internals)   |
| muốn đóng góp                                         | [Hướng dẫn đóng góp](CONTRIBUTING.md)                                    | [25 tài liệu](#docs-project)     |
| đang tìm ghi chú về tài sản                           | [Biểu tượng cờ](../../assets/flags/README.md)                            | [1 tài liệu](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### Nếu bạn mới làm quen với OmniRoute

Cài đặt, kết nối nhà cung cấp đầu tiên và tìm hiểu bảng điều khiển. Chủ đề: **Bắt đầu**.

| Tài liệu                                                                | <img width="2000" height="0" alt=""> Tài liệu này giải đáp                                                   | Tệp                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Chỉ mục tài liệu](../../README.md)                                     | Chỉ mục có thể điều hướng của toàn bộ bộ tài liệu, được nhóm theo mục đích                                   | `docs/README.md`                           |
| [Hướng dẫn bắt đầu nhanh](docs/getting-started/QUICK-START.md)          | Cài đặt, kết nối một nhà cung cấp đủ điều kiện và trỏ IDE của bạn đến OmniRoute                              | `docs/getting-started/QUICK-START.md`      |
| [Hướng dẫn nhà cung cấp](docs/getting-started/PROVIDERS-GUIDE.md)       | Nhà cung cấp là gì và cách kết nối các mô hình AI với OmniRoute                                              | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Hướng dẫn các gói miễn phí](docs/getting-started/FREE-TIERS-GUIDE.md)  | Quyền truy cập miễn phí của nhà cung cấp hoạt động như thế nào và cách kết hợp chúng một cách có trách nhiệm | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Hướng dẫn Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)        | Giới thiệu cho người mới bắt đầu về việc để OmniRoute chọn mô hình cho từng yêu cầu                          | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Nhà cung cấp qua cookie web](docs/getting-started/WEB-COOKIE-GUIDE.md) | Sử dụng một dịch vụ AI thông qua phiên trình duyệt hiện có thay vì khóa API                                  | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Hướng dẫn tự lưu trữ](../../getting-started/SELF_HOST_GUIDE.md)        | Triển khai tự lưu trữ trong năm phút với Docker Compose                                                      | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Hướng dẫn người dùng](docs/guides/USER_GUIDE.md)                       | Nhà cung cấp, combo, tích hợp CLI và triển khai                                                              | `docs/guides/USER_GUIDE.md`                |
| [Hướng dẫn thiết lập](docs/guides/SETUP_GUIDE.md)                       | Mọi phương thức cài đặt, cấu hình công cụ CLI, thiết lập MCP/A2A và điều chỉnh thời gian chờ                 | `docs/guides/SETUP_GUIDE.md`               |
| [Thư viện tính năng](docs/guides/FEATURES.md)                           | Tham quan trực quan mọi phần của bảng điều khiển                                                             | `docs/guides/FEATURES.md`                  |
| [Các gói](docs/guides/TIERS.md)                                         | Cách các nhà cung cấp được nhóm vào ba gói kinh tế để định tuyến                                             | `docs/guides/TIERS.md`                     |
| [Khắc phục sự cố](docs/guides/TROUBLESHOOTING.md)                       | Các vấn đề thường gặp và cách khắc phục, bao gồm cả cảnh báo cài đặt                                         | `docs/guides/TROUBLESHOOTING.md`           |
| [Hướng dẫn gỡ cài đặt](docs/guides/UNINSTALL.md)                        | Gỡ bỏ hoàn toàn cho mọi phương thức cài đặt                                                                  | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### Nếu bạn đang triển khai hoặc vận hành máy chủ

Chạy OmniRoute trên laptop, VPS, nền tảng container hoặc điện thoại, và cấu hình ứng dụng. Chủ đề: **Cài đặt, triển khai và cấu hình**.

| <img width="2000" height="0" alt=""> Tài liệu                                   | Nội dung được giải đáp                                                 | Tệp                                       |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------- |
| [Hướng dẫn Docker](docs/guides/DOCKER_GUIDE.md)                                 | Chạy Docker, các profile Compose, HTTPS với Caddy, tunnel và thẻ image | `docs/guides/DOCKER_GUIDE.md`             |
| [Hướng dẫn Podman](../../../contrib/podman/README.md)                           | Podman compose và tích hợp Quadlet systemd, các lưu ý về SELinux       | `contrib/podman/README.md`                |
| [Gói Linux VPS không giao diện](../../../contrib/vps/README.md)                 | Chạy image máy chủ đã phát hành trên Linux VPS mà không cần desktop    | `contrib/vps/README.md`                   |
| [Các công cụ hỗ trợ Windows](../../../contrib/windows/README.md)                | Các script nhấp đúp để chạy OmniRoute từ bản checkout mã nguồn Windows | `contrib/windows/README.md`               |
| [Triển khai VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                                | Triển khai VM + nginx + Cloudflare từ đầu đến cuối                     | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Triển khai Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                        | Triển khai lên Fly.io với bộ nhớ lưu trữ liên tục                      | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Triển khai Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)               | Các lớp phủ Kustomize cho k3s và k8s, cùng với một biểu đồ Helm        | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Chế độ không giao diện](../../guides/HEADLESS.md)                              | Chỉ chạy proxy `/v1/*` mà không có dashboard                           | `docs/guides/HEADLESS.md`                 |
| [Hướng dẫn Electron Desktop](docs/guides/ELECTRON_GUIDE.md)                     | Ứng dụng desktop cho Windows, macOS và Linux                           | `docs/guides/ELECTRON_GUIDE.md`           |
| [Mã nguồn ứng dụng Electron](../../../electron/README.md)                       | Cách wrapper desktop được xây dựng và đóng gói                         | `electron/README.md`                      |
| [Hướng dẫn Termux](docs/guides/TERMUX_GUIDE.md)                                 | Chạy OmniRoute như một máy chủ không giao diện trên Android            | `docs/guides/TERMUX_GUIDE.md`             |
| [Hướng dẫn PWA](docs/guides/PWA_GUIDE.md)                                       | Cài đặt dashboard dưới dạng Progressive Web App                        | `docs/guides/PWA_GUIDE.md`                |
| [Ollama cục bộ + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)                   | OmniRoute trong Docker với Ollama chạy trên máy chủ                    | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                      | Sử dụng Docker Model Runner làm nhà cung cấp cục bộ                    | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Container đăng nhập trình duyệt](../../../docker/vnc-browser/README.md)        | Trình duyệt biệt lập cho các nhà cung cấp cần đăng nhập web tương tác  | `docker/vnc-browser/README.md`            |
| [Chế độ từ xa](docs/guides/REMOTE-MODE.md)                                      | Điều khiển OmniRoute từ xa bằng CLI trên laptop với token giới hạn     | `docs/guides/REMOTE-MODE.md`              |
| [Hướng dẫn tunnel](docs/ops/TUNNELS_GUIDE.md)                                   | Công khai máy chủ cục bộ thông qua tunnel                              | `docs/ops/TUNNELS_GUIDE.md`               |
| [Cấu hình Redis cho môi trường production](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Redis tùy chọn cho bộ nhớ đệm, affinity và thiết lập nhiều instance    | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Hướng dẫn cơ sở dữ liệu](docs/ops/DATABASE_GUIDE.md)                           | Schema, migration và các thao tác cơ sở dữ liệu                        | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                                    | Cách trình điều khiển SQLite được phân giải khi khởi động              | `docs/ops/SQLITE_RUNTIME.md`              |
| [Biến môi trường](docs/reference/ENVIRONMENT.md)                                | Mọi biến `.env` và giá trị mặc định                                    | `docs/reference/ENVIRONMENT.md`           |
| [Cờ tính năng](docs/reference/FEATURE_FLAGS.md)                                 | Các tùy chọn chuyển đổi khi chạy và cách thay đổi chúng                | `docs/reference/FEATURE_FLAGS.md`         |
| [Xác thực quản lý](docs/guides/MANAGEMENT-AUTH.md)                              | Bốn nhóm thông tin xác thực có thể ủy quyền cho các route quản lý      | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Hướng dẫn i18n](docs/guides/I18N.md)                                           | Hỗ trợ 67 ngôn ngữ, quy trình dịch và RTL                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### Nếu bạn muốn kiểm soát cách các request được định tuyến

Các tổ hợp, chiến lược, phương án dự phòng và ba cơ chế khả năng phục hồi. Chủ đề: **Định tuyến, tổ hợp và khả năng phục hồi**.

| <img width="2000" height="0" alt=""> Tài liệu                                      | Nội dung giải đáp                                                                         | Tệp                                             |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Công cụ Auto-Combo](docs/routing/AUTO-COMBO.md)                                   | Các yếu tố chấm điểm, chiến lược, gói chế độ và khả năng tự phục hồi                      | `docs/routing/AUTO-COMBO.md`                    |
| [Định tuyến ưu tiên gói đăng ký](docs/routing/SUBSCRIPTION_LADDER.md)              | Ưu tiên các kết nối được bao gồm trong gói trước các kết nối trả phí                      | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                               | Từ chối mọi đích không được xác minh là miễn phí                                          | `docs/routing/STRICT_ZERO_COST.md`              |
| [Công cụ chia sẻ hạn ngạch](docs/routing/QUOTA_SHARE.md)                           | Phân bổ hạn ngạch theo thời gian của một tài khoản dùng chung cho các khóa                | `docs/routing/QUOTA_SHARE.md`                   |
| [Tùy chọn kết nối bằng khóa API](../../routing/API_KEY_CONNECTION_PREFERENCE.md)   | Định tuyến mỗi dự án đến tài khoản chính riêng, kèm tài khoản dự phòng                    | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Danh sách cho phép/từ chối hiển thị mô hình](docs/routing/MODEL_EXPOSURE_LIST.md) | Chọn lọc các mô hình được `/v1/models` quảng bá                                           | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Trí tuệ mô hình](../../routing/MODEL_INTELLIGENCE.md)                             | Tín hiệu chất lượng ELO do cộng đồng đóng góp được sử dụng bởi bộ định tuyến              | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Định tuyến suy luận](docs/routing/REASONING_ROUTING.md)                           | Các quy tắc định tuyến theo nhu cầu suy luận                                              | `docs/routing/REASONING_ROUTING.md`             |
| [Phát lại suy luận](docs/routing/REASONING_REPLAY.md)                              | Phát lại nội dung suy luận cho các nhà cung cấp yêu cầu nội dung này ở các lượt tiếp theo | `docs/routing/REASONING_REPLAY.md`              |
| [Định tuyến xác định](../../routing/DETERMINISTIC_ROUTING.md)                      | Các chiến lược xác định cho điểm truy cập tự lưu trữ                                      | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Điểm truy cập OpenAI tự lưu trữ](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)       | Định tuyến `/v1/chat/completions` đến các máy chủ tương thích với OpenAI của bạn          | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Các lượt trống hợp lệ](../../routing/EMPTY_TURNS.md)                              | Cách các lượt của trợ lý không có văn bản hiển thị được bảo toàn                          | `docs/routing/EMPTY_TURNS.md`                   |
| [Chế độ Chaos](docs/guides/CHAOS-MODE.md)                                          | Gửi một tác vụ đến nhiều nhà cung cấp cùng lúc                                            | `docs/guides/CHAOS-MODE.md`                     |
| [Ngân sách suy nghĩ](docs/guides/THINKING_BUDGET.md)                               | Viết lại các tham số suy nghĩ và suy luận của máy khách trên đường đến các nhà cung cấp   | `docs/guides/THINKING_BUDGET.md`                |
| [Hướng dẫn khả năng phục hồi](docs/architecture/RESILIENCE_GUIDE.md)               | Bộ ngắt mạch, thời gian hạ nhiệt kết nối và khóa mô hình                                  | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Định tuyến thích ứng](docs/architecture/ADAPTIVE_ROUTING.md)                      | Các sự kiện định tuyến, phản hồi chất lượng và khả năng giải thích                        | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Các làn tiếp nhận](docs/architecture/admission-lanes.md)                          | Hai hệ thống làn, điều kiện kiểm soát từng hệ thống và nơi chúng báo cáo                  | `docs/architecture/admission-lanes.md`          |
| [Chính sách định tuyến](docs/OMNIROUTE_ROUTING_POLICY.md)                          | Thứ tự áp dụng các quy tắc phân bổ, tình trạng, hạn ngạch và độ trễ                       | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Chuyển đổi dự phòng nhà cung cấp](docs/OMNIROUTE_PROVIDER_FAILOVER.md)            | Cách các lỗi được phân loại trước khi đưa ra quyết định thử lại                           | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Bàn giao phân bổ](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                           | Phân bổ so với hạn ngạch của nhà cung cấp                                                 | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### Nếu bạn muốn theo dõi chi tiêu và hạn ngạch

Ước tính chi phí, theo dõi hạn ngạch, ngân sách nhóm và dữ liệu gói miễn phí. Chủ đề: **Mức sử dụng, hạn ngạch và chi phí**.

| <img width="2000" height="0" alt=""> Tài liệu                                    | Giải đáp vấn đề                                                                       | Tệp                                        |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Theo dõi chi phí & mức chi tiêu](docs/guides/COST_TRACKING.md)                  | Cách ước tính, ghi nhận và báo cáo chi phí yêu cầu                                    | `docs/guides/COST_TRACKING.md`             |
| [Mức sử dụng, hạn ngạch & mức chi tiêu](docs/guides/USAGE_QUOTA_GUIDE.md)        | Phân tích mức sử dụng, thẻ hạn ngạch và giới hạn theo từng khóa                       | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Trung tâm chi phí nhóm](../../guides/TEAM_COST_CENTERS.md)                      | Nhóm các khóa dưới cùng một chủ sở hữu thanh toán với ngân sách dùng chung            | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Mẫu khóa](../../guides/KEY-TEMPLATES.md)                                        | Các bản chụp cài đặt khóa API có thể tái sử dụng và không chứa bí mật                 | `docs/guides/KEY-TEMPLATES.md`             |
| [Báo cáo đầu vào được lưu trong bộ nhớ đệm](../../ops/CACHED_INPUT_REPORTING.md) | Cách các token đọc từ bộ nhớ đệm được hiển thị trong phần phân tích                   | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Telemetry hạn ngạch](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                         | Telemetry hạn ngạch của nhà cung cấp so với hoạt động ghi nhận                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Các gói miễn phí & ngân sách token miễn phí](docs/reference/FREE_TIERS.md)      | 34 nhóm có hạn ngạch được công bố và 369 hàng danh mục có quyền truy cập miễn phí     | `docs/reference/FREE_TIERS.md`             |
| [Xếp hạng nhà cung cấp miễn phí](docs/guides/FREE_PROVIDER_RANKINGS.md)          | Xếp hạng Arena ELO và độ tin cậy theo lưu lượng thực tế của các nhà cung cấp miễn phí | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Giám sát & khả năng quan sát](docs/ops/MONITORING_GUIDE.md)                     | Các endpoint tình trạng, chỉ số và nhật ký                                            | `docs/ops/MONITORING_GUIDE.md`             |
| [Điều hướng Giám sát & Chi phí](docs/architecture/MONITORING_SECTIONS.md)        | Cấu trúc của các trang giám sát và chi phí                                            | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### Nếu bạn đang kết nối một nhà cung cấp cụ thể

Danh mục nhà cung cấp cùng các hướng dẫn dành cho những nhà cung cấp có thiết lập đặc biệt. Chủ đề: **Nhà cung cấp**.

| <img width="2000" height="0" alt=""> Tài liệu                                    | Nội dung giải đáp                                                               | Tệp                                                |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Tài liệu tham khảo về nhà cung cấp](docs/reference/PROVIDER_REFERENCE.md)       | Danh mục được tạo tự động của mọi nhà cung cấp đã đăng ký                       | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Nhà cung cấp đã bị xóa](docs/reference/REMOVED_PROVIDERS.md)                    | Các nhà cung cấp bị xóa theo yêu cầu của đơn vị vận hành                        | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Tệp kê khai plugin nhà cung cấp](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)    | Tệp kê khai khả năng của nhà cung cấp an toàn với JSON                          | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Cung cấp các model Claude thông qua tài khoản Claude Code                       | `docs/providers/CLAUDE_CODE.md`                    |
| [Token thiết lập Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)        | Kết nối bằng token `claude setup-token`                                         | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | Các yêu cầu định dạng OpenAI thông qua phiên claude.ai đã xác thực              | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | Chuyển tiếp các lượt Responses của Codex thông qua ChatGPT Web                  | `docs/providers/CHATGPT_WEB.md`                    |
| [Hồ sơ CDP bền vững của ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | Tái sử dụng hồ sơ Chrome DevTools bền vững                                      | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Nhà cung cấp Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)        | Hai cách sử dụng OpenAI Codex thông qua OmniRoute                               | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | Nhà cung cấp Copilot thử nghiệm và các lưu ý về chính sách                      | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Các yêu cầu định dạng OpenAI thông qua Microsoft 365 Copilot                    | `docs/providers/COPILOT-M365.md`                   |
| [API key và CLI của Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)            | Đặt Cursor phía sau OmniRoute mà không cần phiên IDE                            | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor trong Docker](docs/providers/CURSOR-DOCKER.md)                           | Thiết lập nhà cung cấp Cursor khi OmniRoute chạy trong container                | `docs/providers/CURSOR-DOCKER.md`                  |
| [Tạo ảnh bằng Cursor](docs/providers/CURSOR_IMAGE.md)                            | Ảnh từ gói Cursor trên `/v1/images/generations`                                 | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed trong Docker](docs/providers/ZED-DOCKER.md)                                 | Nhập tài khoản Zed khi OmniRoute chạy trong container                           | `docs/providers/ZED-DOCKER.md`                     |
| [Hướng dẫn bắt đầu với Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)       | Kết nối các tài khoản Google One AI (Antigravity)                               | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Thiết lập Kiro](docs/guides/KIRO_SETUP.md)                                      | Thêm các tài khoản Kiro (trợ lý lập trình do AWS lưu trữ)                       | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | Thiết lập relay tương thích với Anthropic của AgentRouter                       | `docs/providers/AGENTROUTER.md`                    |
| [Các họ Alibaba và Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)       | Cách phân tách các họ nhà cung cấp Alibaba và Qwen                              | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | Định tuyến thông qua các endpoint Azure, LMSYS và Perplexity của ChatPlayground | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | Gateway tương thích với OpenAI được lưu trữ bên ngoài                           | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | Định tuyến cuộc trò chuyện thông qua gateway gói đăng ký MiniMax được quản lý   | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate và Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                 | Các nhà cung cấp trò chuyện được thêm từ thư mục Free-LLM                       | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Phương tiện Grok Build OAuth](../../providers/grok-cli-media.md)                | Hình ảnh, video và giọng nói thông qua kết nối Grok Build                       | `docs/providers/grok-cli-media.md`                 |
| [Tạo ảnh bằng Grok](../../guides/GROK_IMAGES.md)                                 | Ảnh Grok trên `/v1/images/generations`                                          | `docs/guides/GROK_IMAGES.md`                       |
| [Đầu vào hình ảnh ZCode](../../ops/ZCODE_IMAGES.md)                              | Các khối hình ảnh gốc cho trình thực thi ZCode                                  | `docs/ops/ZCODE_IMAGES.md`                         |
| [Cầu nối Devin Claude](docs/DEVIN_CLAUDE_BRIDGE.md)                              | Chạy runtime Claude Code thực thông qua endpoint Anthropic của OmniRoute        | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [API fal native](../../integrations/FAL_NATIVE.md)                               | API mô hình đa phương thức fal tùy chọn                                         | `docs/integrations/FAL_NATIVE.md`                  |
| [Nút API JSON tùy chỉnh](docs/guides/CUSTOM_JSON_API.md)                         | Kết nối các endpoint JSON không sử dụng định dạng OpenAI                        | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Nhập provider từ CSV hoặc JSON](docs/providers/CSV-IMPORT.md)                   | Tạo nhiều kết nối khóa API từ một tệp                                           | `docs/providers/CSV-IMPORT.md`                     |
| [Tiện ích đồng bộ phiên trình duyệt](../../guides/SESSION-SYNC-EXTENSION.md)     | Giữ các phiên của nhà cung cấp web được đồng bộ                                 | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Mã nguồn tiện ích đồng bộ phiên](../../../contrib/session-sync/README.md)       | Tiện ích Chrome và cầu nối loopback đồng bộ cookie phiên                        | `contrib/session-sync/README.md`                   |
| [Xác thực mô hình tùy chỉnh](../../guides/MODEL-VALIDATION.md)                   | `omniroute models test-add` trước khi thêm mô hình                              | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### Nếu bạn muốn tiết kiệm token hoặc thêm ngữ cảnh

Các engine nén prompt, nguồn ngữ cảnh và bộ nhớ liên tục. Chủ đề: **Nén, ngữ cảnh và bộ nhớ**.

| <img width="2000" height="0" alt=""> Tài liệu                           | Nội dung giải đáp                                                          | Tệp                                              |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------ |
| [Hướng dẫn nén](docs/compression/COMPRESSION_GUIDE.md)                  | Các chế độ, trigger và pipeline nén chủ động                               | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Engine nén](docs/compression/COMPRESSION_ENGINES.md)                   | Các hợp đồng engine, pipeline xếp chồng và các giao diện dashboard/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Nén RTK](docs/compression/RTK_COMPRESSION.md)                          | Nén đầu ra lệnh, bộ lọc và khôi phục đầu ra thô                            | `docs/compression/RTK_COMPRESSION.md`            |
| [Định dạng quy tắc nén](docs/compression/COMPRESSION_RULES_FORMAT.md)   | Schema gói quy tắc JSON cho Caveman và RTK                                 | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Gói ngôn ngữ nén](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)      | Phát hiện ngôn ngữ và biên soạn gói quy tắc Caveman                        | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Mở rộng tính năng nén](docs/compression/EXTENDING_COMPRESSION.md)      | Thêm engine hoặc bước riêng của bạn vào pipeline                           | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Chỉnh sửa ngữ cảnh được ủy quyền](docs/compression/CONTEXT_EDITING.md) | Quản lý ngữ cảnh chỉ dành cho Claude được ủy quyền cho Anthropic           | `docs/compression/CONTEXT_EDITING.md`            |
| [Bộ nhớ](docs/frameworks/MEMORY.md)                                     | Bộ nhớ hội thoại liên tục với FTS5 và vector                               | `docs/frameworks/MEMORY.md`                      |
| [Ngữ cảnh kho dữ liệu cục bộ](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)  | Cung cấp một thư mục tệp văn bản được phê duyệt làm ngữ cảnh               | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Ngữ cảnh Notion](docs/frameworks/NOTION_CONTEXT.md)                    | Sử dụng workspace Notion làm nguồn ngữ cảnh                                | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Ngữ cảnh Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                | Sử dụng vault Obsidian làm nguồn ngữ cảnh                                  | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### Nếu bạn sử dụng công cụ lập trình hoặc CLI omniroute

Cấu hình CLI lập trình và trình soạn thảo, đồng thời sử dụng lệnh `omniroute`. Chủ đề: **Công cụ CLI và agent lập trình**.

| <img width="2000" height="0" alt=""> Tài liệu                              | Nội dung giải đáp                                                | Tệp                                           |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------- |
| [Tích hợp CLI](docs/guides/CLI-INTEGRATIONS.md)                            | `setup-*`, `configure` và `run` cho từng công cụ được hỗ trợ     | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Tài liệu tham khảo về công cụ CLI](docs/reference/CLI-TOOLS.md)           | Ghi chú thiết lập cho từng CLI lập trình và trình soạn thảo      | `docs/reference/CLI-TOOLS.md`                 |
| [Cấu hình Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)           | Trỏ Claude Code đến một OmniRoute cục bộ hoặc từ xa              | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Cấu hình Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)               | Sử dụng Codex CLI với OmniRoute làm back-end                     | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [Tích hợp OpenCode](docs/frameworks/OPENCODE.md)                           | Cách OpenCode đọc danh mục của OmniRoute                         | `docs/frameworks/OPENCODE.md`                 |
| [Plugin OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                    | Cài đặt và cấu hình `@omniroute/opencode-plugin-v2`              | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [gói opencode-plugin-v2](../../../@omniroute/opencode-plugin-v2/README.md) | README của gói dành cho plugin OpenCode v2                       | `@omniroute/opencode-plugin-v2/README.md`     |
| [gói opencode-plugin](../../../@omniroute/opencode-plugin/README.md)       | README của gói dành cho plugin OpenCode v1                       | `@omniroute/opencode-plugin/README.md`        |
| [gói opencode-provider](../../../@omniroute/opencode-provider/README.md)   | Trình tạo cấu hình cũ cho OpenCode                               | `@omniroute/opencode-provider/README.md`      |
| [Định danh phiên OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md)   | Cách duy trì id cuộc trò chuyện OpenCode qua các lượt            | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)        | Các mô hình OmniRoute trong bộ chọn Copilot Chat gốc của VS Code | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                             | Bảng điều khiển đồng hành chỉ hỗ trợ sao chép cho CLI            | `docs/guides/CLI-COMPANION.md`                |
| [Danh mục mô hình CLI](../../guides/CLI-MANUAL-MODELS.md)                  | Đọc danh mục và quản lý siêu dữ liệu mô hình thủ công từ CLI     | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [Các hợp đồng khởi chạy CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)          | Tệp kê khai dùng chung cho id, khởi chạy và cấu hình CLI         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [Kiểm thử nhanh CLI](../../guides/CLI-SMOKE-TESTS.md)                      | Bộ công cụ cô lập cho các CLI lập trình đã cài đặt               | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [Bản xem trước cấu hình CLI](../../security/CLI-CONFIGURATION.md)          | Cách cấp quyền cho việc xem trước và ghi cấu hình                | `docs/security/CLI-CONFIGURATION.md`          |
| [Mã thông báo machine-ID của CLI](docs/security/CLI_TOKEN.md)              | Cách các lệnh CLI xác thực với API quản lý cục bộ                | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### Nếu bạn đang xây dựng dựa trên API

API HTTP, OpenAPI, MCP, A2A, ACP và các tác tử đám mây. Chủ đề: **API và các giao thức tác tử**.

| <img width="2000" height="0" alt=""> Tài liệu                              | Nội dung được giải đáp                                                   | Tệp                                        |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------ |
| [Tài liệu tham khảo API](docs/reference/API_REFERENCE.md)                  | Giao diện `/v1` công khai và các endpoint quản lý được dùng nhiều nhất   | `docs/reference/API_REFERENCE.md`          |
| [Đặc tả OpenAPI](../../openapi.yaml)                                       | Đặc tả OpenAPI 3.1 có thể đọc bằng máy                                   | `docs/openapi.yaml`                        |
| [Khả năng tương thích với OpenAI](../../reference/OPENAI_COMPATIBILITY.md) | API client theo cấu trúc OpenAI tại `/v1`                                | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Runbook Embeddings](docs/reference/EMBEDDINGS.md)                         | Ghi chú vận hành cho `POST /v1/embeddings`                               | `docs/reference/EMBEDDINGS.md`             |
| [Ví dụ mã Quickstart](../../../examples/quickstart/README.md)              | Các script Python, Node.js, PHP và cURL có thể sao chép và dán           | `examples/quickstart/README.md`            |
| [Chiến lược backend Relay](docs/reference/RELAY_BACKEND_STRATEGY.md)       | Ba chế độ relay cho `/api/v1/relay/chat/completions`                     | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Khắc phục sự cố Relay](docs/reference/RELAY_TROUBLESHOOTING.md)           | Các vấn đề relay trên Vercel, Deno và Cloudflare                         | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Hướng dẫn MCP Server](docs/frameworks/MCP-SERVER.md)                      | Cài đặt, các phương thức truyền tải và tài liệu tham khảo về 129 công cụ | `docs/frameworks/MCP-SERVER.md`            |
| [README Máy chủ MCP](../../../open-sse/mcp-server/README.md)               | Các công cụ MCP, cấu hình IDE, các client Python/TS/Go                   | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                     | Tích hợp máy chủ MCP chuyển tài liệu thành Markdown                      | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Chỉ mục tích hợp](../../integrations/README.md)                           | Các dịch vụ và công cụ bên ngoài tích hợp với OmniRoute                  | `docs/integrations/README.md`              |
| [Hướng dẫn A2A Server](docs/frameworks/A2A-SERVER.md)                      | Thẻ agent, tác vụ, kỹ năng và tính năng streaming                        | `docs/frameworks/A2A-SERVER.md`            |
| [README A2A Server](../../../src/lib/a2a/README.md)                        | Giao thức JSON-RPC 2.0, kỹ năng và quản lý tác vụ                        | `src/lib/a2a/README.md`                    |
| [Hướng dẫn giao thức agent](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)      | Khi nào nên sử dụng A2A, ACP hoặc cloud agent                            | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                              | Registry Agent Client Protocol và các launcher CLI                       | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                             | Điều phối Codex Cloud, Cursor, Devin và Jules                            | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                              | Định tuyến lại lưu lượng HTTPS của IDE agent qua OmniRoute               | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### Nếu bạn muốn mở rộng OmniRoute hoặc theo dõi lưu lượng của nó

Plugin, kỹ năng, dịch vụ nhúng, webhook, hoạt động xuất và studio. Chủ đề: **Mở rộng và quan sát**.

| <img width="2000" height="0" alt=""> Tài liệu                         | Nội dung giải đáp                                                      | Tệp                                      |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)           | Các plugin máy chủ độc lập và cách cài đặt chúng                       | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                       | Mở rộng CLI `omniroute` với các plugin `omniroute-cmd-*`               | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                           | Tài liệu tham khảo API plugin                                          | `docs/frameworks/PLUGIN_SDK.md`          |
| [Ví dụ plugin Langfuse](../../../examples/plugins/langfuse/README.md) | Phát các trace Langfuse cho mọi completion được định tuyến             | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                         | Các khả năng có thể tái sử dụng cho model và operator                  | `docs/frameworks/SKILLS.md`              |
| [Danh mục Agent Skills](docs/frameworks/AGENT-SKILLS.md)              | Các tệp SKILL.md hướng dẫn agent sử dụng OmniRoute                     | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)             | Các công cụ sidecar được OmniRoute cài đặt và giám sát                 | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)               | Hợp đồng cho các backend native, Bifrost, CLIProxy và các backend khác | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                               | Webhook HTTP trên các sự kiện nền tảng                                 | `docs/frameworks/WEBHOOKS.md`            |
| [Xuất log](docs/frameworks/LOG-EXPORT.md)                             | Xuất liên tục log cuộc gọi sang các kho phân tích                      | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                     | Đánh giá benchmark việc định tuyến và chất lượng model                 | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)             | Trình gỡ lỗi lưu lượng HTTPS nhận biết LLM                             | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)             | Playground của dashboard                                               | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)         | Các nhà cung cấp tìm kiếm và truy xuất web trong một studio            | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                     | Lớp phủ danh mục model miễn phí có chữ ký, chỉ bật khi chọn            | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                       | XP, chuỗi hoạt động và bảng xếp hạng cục bộ                            | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### Nếu bạn định tuyến lưu lượng upstream qua proxy

Proxy outbound, nhóm proxy và các kiểm soát egress. Chủ đề: **Proxy và mạng**.

| <img width="2000" height="0" alt=""> Tài liệu                     | Nội dung giải đáp                                   | Tệp                                  |
| ----------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| [Hướng dẫn Proxy](docs/ops/PROXY_GUIDE.md)                        | Proxy HTTP, HTTPS và SOCKS5 cho lưu lượng upstream  | `docs/ops/PROXY_GUIDE.md`            |
| [Nhập hàng loạt proxy có tên](../../ops/PROXY_BULK_IMPORT.md)     | Dán nhiều proxy có tên cùng lúc                     | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Lưu lượng payload qua proxy](../../ops/PROXY_PAYLOAD_TRAFFIC.md) | Bộ đếm payload tải lên và tải xuống theo từng proxy | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Cấu hình proxy-core cục bộ](../../routing/PROXY_CORE_CONFIG.md)  | Tạo cấu hình core cục bộ từ một subscription        | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [API Proxy miễn phí](docs/reference/FREE_PROXIES_API.md)          | Pool proxy miễn phí được tuyển chọn và API của pool | `docs/reference/FREE_PROXIES_API.md` |
| [Chính sách họ địa chỉ IP egress](docs/security/EGRESS_POLICY.md) | Buộc IPv4 hoặc IPv6 cho từng proxy                  | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### Nếu bạn đang rà soát bảo mật

Xác thực, các cơ chế bảo vệ, tăng cường bảo mật và chuỗi cung ứng. Chủ đề: **Bảo mật và tuân thủ**.

| <img width="2000" height="0" alt=""> Tài liệu                         | Nội dung giải đáp                                               | Tệp                                       |
| --------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| [Chính sách bảo mật](SECURITY.md)                                     | Báo cáo lỗ hổng và các phiên bản được hỗ trợ                    | `SECURITY.md`                             |
| [Guardrails](docs/security/GUARDRAILS.md)                             | Các guardrail về PII, prompt injection và modality              | `docs/security/GUARDRAILS.md`             |
| [Tư thế xác thực inference](../../security/INFERENCE_AUTH_POSTURE.md) | Cách `/v1/models` và các endpoint inference được kiểm soát      | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Hướng dẫn phân quyền](docs/architecture/AUTHZ_GUIDE.md)              | Pipeline phân quyền nhận biết route, mặc định từ chối khi lỗi   | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Các cấp độ bảo vệ route](docs/security/ROUTE_GUARD_TIERS.md)         | Ba cấp độ bảo vệ cho các route quản trị                         | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                           | Token Microsoft Entra ID cho client API                         | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                         | Những origin trình duyệt nào được phép đọc phản hồi             | `docs/security/CORS.md`                   |
| [Tuân thủ & kiểm toán](docs/security/COMPLIANCE.md)                   | Bản ghi kiểm toán cho các thao tác quản trị và nhà cung cấp     | `docs/security/COMPLIANCE.md`             |
| [Hướng dẫn Stealth](docs/security/STEALTH_GUIDE.md)                   | Xử lý dấu vân tay TLS và header                                 | `docs/security/STEALTH_GUIDE.md`          |
| [Giải mã MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)           | Thu thập minh bạch cho các CLI bỏ qua cài đặt proxy             | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Phát hiện lệnh cấm](docs/security/BAN_DETECTION.md)                  | Phát hiện tài khoản bị cấm từ các lỗi upstream                  | `docs/security/BAN_DETECTION.md`          |
| [WAF của AgentRouter](docs/security/AGENTROUTER_WAF.md)               | Bộ lọc nội dung dựa trên từ khóa trên upstream agentrouter      | `docs/security/AGENTROUTER_WAF.md`        |
| [Làm sạch lỗi](docs/security/ERROR_SANITIZATION.md)                   | Ngăn stack trace xuất hiện trong phản hồi                       | `docs/security/ERROR_SANITIZATION.md`     |
| [Thông tin xác thực công khai](docs/security/PUBLIC_CREDS.md)         | Cách các giá trị OAuth upstream công khai được nhúng            | `docs/security/PUBLIC_CREDS.md`           |
| [Chuỗi cung ứng](docs/security/SUPPLY_CHAIN.md)                       | Các bước kiểm tra nguồn gốc và tính toàn vẹn cho npm và Docker  | `docs/security/SUPPLY_CHAIN.md`           |
| [Các phát hiện từ Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)   | Xác nhận của maintainer đối với các phát hiện về chuỗi cung ứng | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [Baseline bảo mật LTS](../../security/LTS_SECURITY_BASELINE.md)       | Chuẩn bị bảo mật cho dòng LTS v3.9.x                            | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### Nếu bạn muốn tìm hiểu về mã nguồn

Cách hệ thống được cấu thành và cách thay đổi hệ thống. Chủ đề: **Kiến trúc và nội bộ**.

| <img width="2000" height="0" alt=""> Tài liệu                                      | Nội dung giải đáp                                          | Tệp                                                 |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------- |
| [Kiến trúc](docs/architecture/ARCHITECTURE.md)                                     | Kiến trúc hệ thống, luồng dữ liệu và các thành phần nội bộ | `docs/architecture/ARCHITECTURE.md`                 |
| [Tài liệu cơ sở mã](docs/architecture/CODEBASE_DOCUMENTATION.md)                   | Hướng dẫn về những gì hiện có trong repository             | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Bản đồ repository](docs/architecture/REPOSITORY_MAP.md)                           | Vị trí của từng phần mã nguồn                              | `docs/architecture/REPOSITORY_MAP.md`               |
| [Kiến trúc open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                     | Không gian làm việc của streaming engine                   | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Các kịch bản sửa đổi](../../architecture/MODIFICATION_SCENARIOS.md)               | Công thức từng bước cho các thay đổi phổ biến              | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Hệ thống thiết kế](docs/architecture/DESIGN_SYSTEM.md)                            | Nhận diện trực quan và bộ UI kit được vendored             | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR về ranh giới persistence](docs/architecture/persistence-backend-boundary.md)  | Persistence có thể cắm phía sau `src/lib/db/`              | `docs/architecture/persistence-backend-boundary.md` |
| [Các quyết định về cluster](docs/architecture/cluster-decisions.md)                | Đề xuất cho các profile sidecar tùy chọn                   | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute và các lựa chọn thay thế](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | So sánh tính năng với các router mã nguồn mở khác          | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Sơ đồ](../../diagrams/README.md)                                                  | Nguồn Mermaid và các SVG đã xuất                           | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### Nếu bạn muốn đóng góp

Cách công việc được đưa vào dự án và cách các bản phát hành được tạo. Chủ đề: **Đóng góp, chất lượng và bản phát hành**.

| <img width="2000" height="0" alt=""> Tài liệu                                     | Giải đáp                                                           | Tệp                                              |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| [Đóng góp](CONTRIBUTING.md)                                                       | Thiết lập và hướng dẫn phát triển                                  | `CONTRIBUTING.md`                                |
| [Quy tắc ứng xử](CODE_OF_CONDUCT.md)                                              | Contributor Covenant                                               | `CODE_OF_CONDUCT.md`                             |
| [Nhật ký thay đổi](CHANGELOG.md)                                                  | Lịch sử phát hành theo từng phiên bản                              | `CHANGELOG.md`                                   |
| [Lộ trình](../../../ROADMAP.md)                                                   | Các mốc dự kiến đến v3.9.0 LTS và sau đó                           | `ROADMAP.md`                                     |
| [Môi trường nhà phát triển](docs/DEVELOPER-ENVIRONMENT.md)                        | Hành vi của `.env` cục bộ và các secret trong quá trình phát triển | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Lộ trình đóng góp chuẩn](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                   | Vòng lặp phát triển đáng tin cậy nhỏ nhất cho một PR               | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Mô hình nhánh & phát hành](docs/ops/BRANCHING_MODEL.md)                          | PR nhắm đến đâu và ý nghĩa của `main` cùng các tag                 | `docs/ops/BRANCHING_MODEL.md`                    |
| [Cô lập worktree](../../ops/WORKTREE_ISOLATION.md)                                | Một worktree và nhánh cho mỗi tác vụ                               | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Quy tắc bắt buộc](../../ops/HARD_RULES_DETAIL.md)                                | Toàn văn và cơ sở lý luận của các quy tắc bắt buộc của dự án       | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Bảo vệ nhánh main](docs/ops/BRANCH_PROTECTION_MAIN.md)                           | Các thiết lập bảo vệ bắt buộc                                      | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                             | Hàng đợi merge riêng của dự án                                     | `docs/ops/OMNI_QUEUE.md`                         |
| [Runbook merge train](docs/ops/MERGE_TRAIN.md)                                    | Quy trình hàng đợi merge và merge train thủ công                   | `docs/ops/MERGE_TRAIN.md`                        |
| [Hàng đợi tích hợp Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)                   | Quy tắc hàng đợi tự nguyện cho các tích hợp được soạn sẵn          | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Cổng chất lượng](docs/architecture/QUALITY_GATES.md)                             | Mọi cổng chất lượng của CI                                         | `docs/architecture/QUALITY_GATES.md`             |
| [Sổ tay cổng chất lượng](docs/ops/QUALITY_GATE_PLAYBOOK.md)                       | Hướng dẫn đánh giá và tái tạo hệ thống cổng                        | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Hợp đồng bằng chứng chất lượng](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | Định dạng có phiên bản của báo cáo chấp nhận bản phát hành         | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Kế hoạch độ bao phủ](docs/ops/COVERAGE_PLAN.md)                                  | Chiến lược độ bao phủ kiểm thử                                     | `docs/ops/COVERAGE_PLAN.md`                      |
| [Cảnh báo build](../../ops/BUILD_WARNINGS.md)                                     | Các cảnh báo build dự kiến và khắc phục sự cố với Bun              | `docs/ops/BUILD_WARNINGS.md`                     |
| [Danh sách kiểm tra phát hành](docs/ops/RELEASE_CHECKLIST.md)                     | Các bước xác thực trước khi phát hành                              | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                        | Giữ cho hàng đợi và nhánh phát hành ở trạng thái xanh              | `docs/ops/RELEASE_GREEN.md`                      |
| [Chiến lược phát hành](../../ops/RELEASE_STRATEGY.md)                             | Nhánh LTS, các kênh và nhãn                                        | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS ĐI/KHÔNG ĐI](../../ops/LTS_GO_NO_GO.md)                                | Danh sách kiểm tra quyết định của maintainer vào cuối v3.8.59      | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Đường cơ sở hiệu năng](../../ops/PERF_BASELINE.md)                               | Đường cơ sở hiệu năng có thể tái lập cho nhánh LTS                 | `docs/ops/PERF_BASELINE.md`                      |
| [Bộ kiểm thử tương thích](docs/ops/HOMOLOGATION.md)                               | Xác thực E2E trong môi trường thực                                 | `docs/ops/HOMOLOGATION.md`                       |
| [Vận hành máy runner](docs/ops/RUNNER_BOX.md)                                     | Vận hành runner CI tự lưu trữ                                      | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### Nếu bạn đang tìm ghi chú về tài sản

Ghi chú về các tài sản hình ảnh được lưu trong `docs/`. Chủ đề: **Bản ghi làm việc**.

| Tài liệu                                      | <img width="2000" height="0" alt=""> Giải đáp | Tệp                           |
| --------------------------------------------- | --------------------------------------------- | ----------------------------- |
| [Biểu tượng cờ](../../assets/flags/README.md) | Quốc kỳ được sử dụng bởi bộ chọn ngôn ngữ     | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# Những người đóng góp hàng đầu

> OmniRoute được định hình bởi một cộng đồng nguồn mở đầy nhiệt huyết. Những cá nhân này đã có những đóng góp xuất sắc, tác động trực tiếp đến chất lượng, tính ổn định và phạm vi tiếp cận của dự án. **Xin cảm ơn.**

<a id="external-contributors-by-merged-pull-requests"></a>

### Cộng tác viên bên ngoài theo số lượng pull request đã hợp nhất

<table>
  <tr><th align="center">Hạng</th><th align="left">Cộng tác viên</th><th align="center">PR đã hợp nhất</th><th align="right">~Dòng đã thay đổi</th></tr>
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

<sub>Điều tra dân số được thực hiện vào lúc 15:55:12 UTC ngày 2026-11-16 trên <code>release/v3.8.54</code> và kiểm tra lại các lần hợp nhất sau đó vào lúc 00:12 UTC ngày 2026-11-17. Điều tra dân số GitHub được phân trang chứa 10,685 PR đã hợp nhất: 4,399 do chủ sở hữu kho lưu trữ thực hiện, 249 do Dependabot thực hiện, 6 do các bot/ứng dụng khác thực hiện và <b>6,031 PR bên ngoài từ 922 cộng tác viên riêng biệt</b>. “Dòng đã thay đổi” là tổng số dòng được thêm + xóa trên GitHub, được đọc vào ngày 2026-11-17 cho mọi PR được tính trong bảng này, và bao gồm các tệp được tạo tự động, tệp khóa, danh mục, bản dịch và tài liệu; đây là mức độ biến động, không phải LOC do tác giả viết. 46 trong số 2,716 PR trong bảng này báo cáo diff GitHub trên 500,000 dòng (ví dụ #13399, một lần bổ sung provider đơn lẻ, liệt kê 2,347 tệp đã thay đổi), làm tăng đáng kể một số tổng số ở trên. Các trường hợp bằng nhau được xếp cùng hạng.</sub>

<a id="github-attributed-commits"></a>

### Các commit do GitHub ghi nhận

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 lượt commit được GitHub quy cho tác giả</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 lượt commit được GitHub quy cho tác giả</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 lượt commit được GitHub quy cho tác giả</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 lượt commit được GitHub quy cho tác giả</sub>
    </td>
  </tr>
</table>

<sub>Được kiểm tra lại vào 2026-11-17 00:12:50 UTC: các lượt commit được GitHub quy cho tác giả do API Contributors của repository báo cáo cho nhánh mặc định <code>release/v3.8.54</code>. API đã trả về 944 danh tính (430 người dùng, 2 bot, 512 ẩn danh); bảng này loại trừ maintainer, bot và các danh tính ẩn danh, đồng thời giữ lại các trường hợp đồng hạng. Bảng này khác với cả bảng xếp hạng PR đã hợp nhất ở trên và cuộc thống kê siêu dữ liệu Git bên dưới.</sub>

> 🙏 Các tính năng, bản sửa lỗi và cải tiến cơ sở hạ tầng của những người đóng góp này là **một phần cốt lõi** tạo nên độ tin cậy và sự phong phú về tính năng của OmniRoute. Mỗi pull request, mỗi trường hợp kiểm thử và mỗi tệp bản dịch i18n đều quan trọng. Mã nguồn mở được xây dựng bởi những người như họ.

</div>

---

<br/>

<a id="sponsors"></a>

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

<a id="1200-contributors"></a>

## Hơn 1.200 người đóng góp

</div>

[![Người đóng góp](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Được kiểm tra vào ngày 2026-11-17 tại commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commit, toàn bộ lịch sử): <b>1.317 danh tính Git của con người đã được chuẩn hóa</b> — 943 xuất hiện với vai trò tác giả commit (bao gồm cả người duy trì) và 374 chỉ xuất hiện trong các trailer <code>Co-authored-by</code> rõ ràng. Việc thống kê áp dụng <code>.mailmap</code>, so sánh địa chỉ email không phân biệt chữ hoa chữ thường, chỉ liên kết các địa chỉ GitHub noreply dạng số và dạng thuần túy khi chúng mã hóa cùng một tên tài khoản, loại trừ 138 danh tính bot/agent/dịch vụ/placeholder và các giá trị trailer không phải địa chỉ email, đồng thời không gộp các địa chỉ email thông thường chỉ vì tên hiển thị của chúng trùng nhau. Con số trước đó (1.074 tại <code>1c7135e0fb</code>) được đo trên một lịch sử chỉ chứa 7.972 trong số 12.041 commit của commit đó; khi chạy lại phương pháp này trên toàn bộ lịch sử của <code>1c7135e0fb</code>, kết quả là 1.235, vì vậy mức tăng kể từ đó đến từ những người đóng góp mới, không phải do phương pháp lỏng lẻo hơn. Hình ảnh trên được tạo từ GitHub Contributors API (944 danh tính) và hiển thị ít khuôn mặt hơn so với thống kê Git.</sub>

<a id="how-to-contribute"></a>

### Cách đóng góp

1. Tạo fork cho repository
2. Tạo branch từ tip `release/vX.Y.Z` **đang hoạt động** (không phải `main`) — xem [Mô hình Branch và Phát hành](docs/ops/BRANCHING_MODEL.md)
3. Tạo branch tính năng của bạn (`git checkout -b feat/amazing-feature`)
4. Commit các thay đổi của bạn (`git commit -m 'feat: add amazing feature'`)
5. Push lên branch (`git push origin feat/amazing-feature`)
6. Mở Pull Request với **base = branch `release/vX.Y.Z` đó**

Xem [CONTRIBUTING.md](CONTRIBUTING.md) để biết hướng dẫn chi tiết.

<a id="releasing-a-new-version"></a>

### Phát hành phiên bản mới

```bash
# Tạo một bản phát hành — npm publish sẽ tự động được thực hiện
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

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

<a id="acknowledgments"></a>

## Lời cảm ơn

OmniRoute được xây dựng dựa trên thành quả của những người đi trước. Dự án bắt đầu là một fork của **[9router](https://github.com/decolua/9router)** và một bản chuyển đổi TypeScript của dự án Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — từ đó, mỗi hệ thống con dưới đây đều được lấy cảm hứng từ một dự án mã nguồn mở đã đi trước. Mỗi dự án đều góp phần định hình một thành phần cụ thể của OmniRoute. Đây là lời cảm ơn của chúng tôi dành cho tất cả các dự án đó. 🙏

> ⭐ số lượt star được xác minh từ GitHub's REST API vào ngày 16 tháng 11 năm 2026 — hãy trao cho các dự án này một star. Các con số là ảnh chụp chính xác tại ngày đó và đương nhiên sẽ thay đổi theo thời gian. GrokBridge trả về HTTP 404 vào ngày đó; thông tin ghi nhận tác giả vẫn được giữ lại.

<a id="lineage--gateway"></a>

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

<a id="context--token-compression--engines"></a>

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

<a id="compact-formats-token-research--code-aware-tooling"></a>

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

<a id="memory--rag"></a>

### Bộ nhớ & RAG

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Lớp bộ nhớ phổ quát — mô hình proxy làm ranh giới ghi/đọc của dự án đã định hình kiến trúc bộ nhớ của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Các tác nhân có trạng thái với bộ nhớ phân tầng — truyền cảm hứng cho mô hình phân tầng Context Control & Recovery (CCR) của chúng tôi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>Phân loại ProblemMap gồm 16 chế độ lỗi RAG/LLM thường lặp lại — cung cấp từ vựng chung trong hướng dẫn khắc phục sự cố của chúng tôi.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### Kiểm tra lưu lượng, MITM và proxy trong suốt

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Việc chặn/phân tích MITM lưu lượng giữa trợ lý lập trình và LLM đã cung cấp thông tin cho các yêu cầu ban đầu của Traffic Inspector. Bốn mô-đun trước đây được xây dựng dựa trên đó — hợp nhất SSE, chuẩn hóa hội thoại, che giấu bí mật và làm sạch header — đã được thay thế bằng các triển khai độc lập, được xây dựng trong môi trường clean-room dựa trên các tiêu chuẩn giao thức công khai. Hai bề mặt chuyển tiếp máy chủ (<code>passthrough.ts</code> và <code>_internal/bypass.cjs</code>) vẫn là các triển khai nội bộ của OmniRoute, được phân loại độc lập; chúng không được viết lại trong khuôn khổ thay thế đó.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Định tuyến proxy trong suốt theo từng tiến trình — truyền cảm hứng cho việc tháo dỡ MITM an toàn khi gặp sự cố, thời gian chờ socket không hoạt động, nhận diện tiến trình qua <code>/proc</code> và thu thập TPROXY.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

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

<a id="security"></a>

### Bảo mật

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Danh sách được tuyển chọn các thư viện có cấu hình mặc định an toàn, định hướng cho các lựa chọn bảo mật của chúng tôi (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### Công cụ bổ trợ

<table>
  <tr><th align="left">Dự án</th><th align="center">⭐</th><th align="left">Cách dự án truyền cảm hứng cho OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Truyền cảm hứng cho việc loại bỏ trùng lặp yêu cầu, cơ chế dự phòng khẩn cấp không tốn chi phí, các chiến lược Auto-Combo có thể cắm thêm và phân loại ý định đa ngôn ngữ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Việc ánh xạ lại mô hình theo tài khoản, xác thực đường dẫn tệp thực thi và hành vi nhãn gói của dự án đã cung cấp thông tin cho runtime Antigravity của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Định dạng đếm ngược ngắn gọn đến thời điểm đặt lại hạn ngạch của dự án đã truyền cảm hứng cho phần hiển thị giới hạn nhà cung cấp tương ứng trong OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Các tích hợp ACP của dự án đã truyền cảm hứng cho khả năng tự động phát hiện các tác nhân CLI đã cài đặt của OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Đã xác định bề mặt hạn ngạch Grok Build; sau đó OmniRoute độc lập xác minh và hiệu chỉnh định dạng wire trực tiếp.</td></tr>
</table>

<a id="license"></a>

## Giấy phép

Giấy phép MIT - xem [LICENSE](../../../LICENSE) để biết chi tiết.

---

<div align="center">

**[⬆ Quay lại đầu trang](#omniroute--the-free-ai-gateway)** · Được xây dựng ❤️ dành cho cộng đồng AI mã nguồn mở.

<sub>Được tạo bởi <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · Giấy phép MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions đã được bật để cộng đồng hỏi đáp -->

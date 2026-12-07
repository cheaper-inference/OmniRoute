# README (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Pulsuz AI Gateway

**~ 11.8B\* ayda pulsuz tokenlər. 431 provayder, 74-ü pulsuz çıxışla. 300 fərqli pulsuz model. OpenAI-a uyğun bir son nöqtə.**

OmniRoute ödənişli açarlarınız və istənilən xüsusi OpenAI-a uyğun son nöqtə ilə birlikdə onlarla AI provayderinin pulsuz səviyyələrini tək bir `/v1` API arxasına qoyur. O, hər sorğu üçün marşrut seçir və limitə çatdıqda növbəti provayderə keçir. O, hər bir kvotanı izləyir, ona görə də nəyin qaldığını bilirsiniz və tez sıxılma hər kvotanın daha uzun müddət davam etməsinə səbəb olur. Açarlar maşınınızda şifrələnir. Bütün bunlar pulsuz və açıq mənbədir.

[![npm versiyası](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Son buraxılış](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Ulduzlar](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Lisenziya: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · bu gün pulsuz kataloqda pulsuz girişi olan 343 kataloq sırası və dərc edilmiş kvota ilə 33 hovuz var.

<sub>\* Kataloqdakı hər sətirin cəmi, bitmiş təkliflər daxil olmaqla, pulsuz səviyyəli kataloqların sayı. Hər paylaşılan kvotanı bir dəfə hesablasaq, hər provayder üçün bir hesab bu gün ayda təxminən 134 milyon ~ çatır. [Necə → sayırıq](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**[Diego Souza](https://github.com/diegosouzapw) tərəfindən yaradılmışdır**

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

## ~ 11.8B\* Üçüncü Tərəf Pulsuz Səviyyələri üzrə Aylıq Pulsuz Tokenlər

</div>

> **Burada hər şey pulsuzdur. Ödəniş divarı yoxdur.**<br/> ★ [Bəyəndinizmi? Bizi GitHub-də ulduzlayın](https://github.com/cheaper-inference/OmniRoute)

Digər kataloqlar canlı məlumatlara ömür boyu daxil olmaq üçün ildə US dollardan US 49 dollara qədər ödəniş alır. Burada hər şey pulsuzdur. <sub> Qiymətlər 2026-11-18 tarixində yoxlanılıb.</sub>

> **Öz provayder hesablarınızı gətirin.** Bunlar üçüncü tərəfin pulsuz səviyyələridir, OmniRoute dan əlamət qrantı deyil. Qeydiyyatdan keçin, provayderin tələb etdiyi etimadnamələri əldə edin və istifadə edə biləcəyiniz məlumatları birləşdirin. Hər bir provayder öz məhdudiyyətlərini, mövcudluğunu və şərtlərini təyin edir.
>
> Pulsuz pillələri əl ilə yığmaq onlarla SDKs, onlarla tarif limiti və qalanlarınız haqqında aydın təsəvvürün olmaması deməkdir. OmniRoute pulsuz girişi olan 343 kataloq sıralarını saxlayır və dərc edilmiş kvota ilə 33 hovuzdan real rəqəmi hesablayır, hər bir paylaşılan hovuz bir dəfə hesablanır. Yalnız regional şəxsiyyət yoxlanışından sonra açılan kvotalar (bu gün ModelScope) ayrı göstərilir, +~ 12M regional identifikasiyanın arxasındadır və əsl rəqəmə heç vaxt əlavə edilmir. Qalanlar tablosunda görünür (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Kataloqdakı hər sətirin cəmi, bitmiş təkliflər daxil olmaqla, pulsuz səviyyəli kataloqların sayı. Hər paylaşılan kvotanı bir dəfə hesablasaq, hər provayder üçün bir hesab bu gün ayda təxminən 134 milyon ~ çatır. [Necə → sayırıq](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Canlı `/dashboard/free-tiers` səhifəsinin animasiya xülasəsi. Hər bir rəqəm necə hesablanır:** [docs/reference/FREE_TIERS.md#necə-sayırıq](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> <sub> Kataloq sonuncu dəfə 2026-12-07 tarixində yoxlanılıb. Rəqəmlər hər iki istiqamətdə hərəkət edir. Provayder pulsuz səviyyəni bitirir və real rəqəm azalır. Yenisi enir və dırmaşır. Biz kataloqun hesabladığını dərc edirik, heç vaxt yuvarlaqlaşdırılmış ən yaxşı hal deyil.</sub>

<br/>

<div align="center">

### İcmaya qoşulun

**👋 Baxıcını izləyin — əvvəlcə yeni provayderlər, buraxılışlar və məsləhətlər əldə edin:**

[![Dieqonu LinkedIn-da izləyin](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![ GitHub də @diegosouzapw-u izləyin](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Qlobal](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Vebsayt](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Suallar, provayder məsləhətləri, yol xəritəsi və dəstək → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Rəsmi Kanal](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Ulduzlar](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Star History Rank](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub rank](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Açıq mənbəli LLM şlüzləri](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## Gateway böyüməyə davam edir

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute buraxılış xətti. Hazırlıq pəncərəsi: v3.8.50-dən v3.8.53-ə qədər (reyestr, dekompozisiya, başsız rejim) və v3.8.54 (buraxılış infrastrukturu, son hazırlıq buraxılışı). Yalnız doğrulama pəncərəsi, düzəlişlər, sənədlər, tərcümələr və provayder yeniləmələri: v3.8.55 xarakterizasiya testləri və sərhədlər, v3.8.56 kanareyka və məhsuldarlıq bazası, v3.8.57 təhlükəsizlik və uyğunluq yoxlaması, v3.8.58 3.9.0 buraxılışının sınaq icrası, v3.8.59 yekun dondurma və GO/NO-GO. Sonra v3.9.0 LTS: stable/v3 xətti, v4 isə develop üzərində açılır. v3.8.60 mövcud deyil."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>provayder</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>unikal çat model ID-ləri</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>pulsuz təklif kimi işarələnmiş provayder</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>ictimai marşrutlaşdırma strategiyası</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Çat sayları v3.8.55-də (5 dekabr 2026) ölçülüb: 3,335 provayder/model cütü üzrə 1,614 ID. Pulsuz təklif etiketi aşağıdakı kataloq auditinə əsaslanır.</sub></td>
  </tr>
</table>

v3.8.55-dən v3.8.59-a qədər provayder və model ümumi sayları hər buraxılış hazırlanarkən ölçülür. Heç bir hədəf yoxdur.

<p align="center"><b><a href="ROADMAP.md">Yol xəritəsi</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Buraxılış strategiyası</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO yoxlama siyahısı</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS dəstək pəncərəsi</a></p>

<br/>

## Mövcuddur

<div align="center">

[![npm versiyası](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![aylıq npm yükləmələri](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Ən son buraxılış](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker yükləmələri](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Buraxılış aktivinin yüklənməsi](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Lisenziya: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Bu README-nin hər bölməsi görmək istədiyiniz əməliyyata görə qruplaşdırılıb.

| Məqsəd                      | Bölmələr                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Başla**                   | [Quraşdırın, provayderə qoşulun, sonra bir endpoint üzərindən yönləndirin](#install-connect-a-provider-then-route-through-one-endpoint) · [Sürətli başlanğıc](#quick-start) · [Daha çox quraşdırma üsulu](#more-install-methods--docker-source-pnpm-arch) · [Pulsuz səviyyə token limiti](#free-tokens) · [Dillər](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Anlayın**                 | [Vəd](#the-promise) · [Niyə OmniRoute?](#why-omniroute) · [OmniRoute-u fərqləndirən nədir](#what-sets-omniroute-apart) · [Gateway daim inkişaf edir](#the-gateway-keeps-growing) · [Yeniliklər](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Yönləndirin**             | [Kombinasiyalar](#combos-the-flagship) · [Sıfır konfiqurasiya ilə `auto` istifadə edin](#zero-config-just-use-auto) · [22 yönləndirmə strategiyası](#routing-strategies) · [Dayanıqlılıq daxili olaraq təmin edilir](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Provayderlər və alətlər** | [Süni intellekt provayderləri](#ai-providers) · [Bütün əsas laboratoriyalar](#every-major-lab--through-one-endpoint) · [Hər gün və ya ay pulsuz](#free-every-day-or-month) · [Sınaq və qeydiyyat kreditləri](#trial-and-signup-credits) · [Uyğun CLI-lər və kodlaşdırma agentləri](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **İşə salın**               | [OmniRoute harada işləyir](#where-omniroute-runs) · [VS Code üçün OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS üçün OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Məxfi və lokal prioritetli](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **CLI və protokollar**      | [Tam CLI, MCP və A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Uzaq rejim](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Agent qoşun](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Tokenlərə qənaət edin**   | [Sıxışdırmaya ümumi baxış](#save-1595-tokens--automatically) · [İş prinsipi](#how-it-works--pipeline-architecture--savings-math) · [13 mühərrikdən ibarət stek](#engine-stack) · [Çıxış üslubları və hər sorğu üçün idarəetmə](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Baxın**                   | [OmniRoute fəaliyyətdə](#omniroute-in-action) · [Video təlimatlar](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Məlumat**                 | [Texnoloji stek](#tech-stack) · [Sənədləşmə](#documentation) · [Yeni istifadəçilər](#if-you-are-new-to-omniroute) · [Operatorlar](#if-you-are-deploying-or-operating-a-server) · [Marşrutlaşdırma sənədləri](#if-you-want-to-control-how-requests-are-routed) · [Xərclər və kvota](#if-you-want-to-track-spend-and-quota) · [Provayder təlimatları](#if-you-are-connecting-a-specific-provider) · [Tokenlər və kontekst](#if-you-want-to-save-tokens-or-add-context) · [Kodlaşdırma alətləri və CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Genişləndirmələr və trafik](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Yuxarı axın proksiləri](#if-you-route-upstream-traffic-through-proxies) · [Təhlükəsizlik yoxlaması](#if-you-are-reviewing-security) · [Kod](#if-you-want-to-understand-the-code) · [Töhfə vermək](#if-you-want-to-contribute) · [Aktiv qeydləri](#if-you-are-looking-for-asset-notes) |
| **İcma**                    | [İcma və yardım](#community--help) · [İcmaya qoşulun](#join-the-community) · [Ən çox töhfə verənlər](#top-contributors) · [Birləşdirilmiş pull request-lərə görə](#external-contributors-by-merged-pull-requests) · [GitHub-a aid edilən kommitlərə görə](#github-attributed-commits) · [Bütün töhfə verənlər](#1200-contributors) · [Necə töhfə vermək olar](#how-to-contribute) · [Yeni versiyanın buraxılması](#releasing-a-new-version) · [Ulduzlar](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Dəstək və müəlliflər**    | [OmniRoute-a dəstək](#support-omniroute) · [Sponsorlar](#sponsors) · [Açıq mənbə dostları](#supported-by-our-open-source-friends) · [Lisenziya](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Təşəkkürlər**             | [İcmal](#acknowledgments) · [Mənşə və şlüz](#lineage--gateway) · [Sıxılma mühərrikləri](#context--token-compression--engines) · [Yığcam formatlar və kodu nəzərə alan alətlər](#compact-formats-token-research--code-aware-tooling) · [Yaddaş və RAG](#memory--rag) · [Trafikin yoxlanılması və MITM](#traffic-inspection-mitm--transparent-proxy) · [Model məlumatları, müşahidəolunma və UI](#model-data-observability--ui) · [Təhlükəsizlik](#security) · [Tamamlayıcı alətlər](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

<a id="languages"></a>

<div align="center">
  <b>🌐 67 dildə</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="İngilis dili (en)" title="İngilis dili (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Portuqal dili — Braziliya (pt-BR)" title="Portuqal dili — Braziliya (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Portuqal dili (pt)" title="Portuqal dili (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="İspan dili (es)" title="İspan dili (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Fransız dili (fr)" title="Fransız dili (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="İtalyan dili (it)" title="İtalyan dili (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Alman dili (de)" title="Alman dili (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Niderland dili (nl)" title="Niderland dili (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Rus dili (ru)" title="Rus dili (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ukrayna dili (uk-UA)" title="Ukrayna dili (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Polyak dili (pl)" title="Polyak dili (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Çex dili (cs)" title="Çex dili (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Slovak dili (sk)" title="Slovak dili (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Rumın dili (ro)" title="Rumın dili (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Macar dili (hu)" title="Macar dili (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Bolqar dili (bg)" title="Bolqar dili (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Danimarka dili (da)" title="Danimarka dili (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Fin dili (fi)" title="Fin dili (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norveç dili (no)" title="Norveç dili (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="İsveç dili (sv)" title="İsveç dili (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Çin dili — sadələşdirilmiş (zh-CN)" title="Çin dili — sadələşdirilmiş (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Çin dili — ənənəvi (zh-TW)" title="Çin dili — ənənəvi (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Yapon dili (ja)" title="Yapon dili (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Koreya dili (ko)" title="Koreya dili (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Tay dili (th)" title="Tay dili (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vyetnam dili (vi)" title="Vyetnam dili (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="İndoneziya dili (id)" title="İndoneziya dili (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malay dili (ms)" title="Malay dili (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filippin dili (phi)" title="Filippin dili (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hind dili (hi)" title="Hind dili (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Qucarat dili (gu)" title="Qucarat dili (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Marathi dili (mr)" title="Marathi dili (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tamil dili (ta)" title="Tamil dili (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Teluq dili (te)" title="Teluq dili (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Benqal dili (bn)" title="Benqal dili (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu dili (ur)" title="Urdu dili (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Fars dili (fa)" title="Fars dili (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Ərəb dili (ar)" title="Ərəb dili (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="İvrit dili (he)" title="İvrit dili (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Türk dili (tr)" title="Türk dili (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azərbaycan dili (az)" title="Azərbaycan dili (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Suahili dili (sw)" title="Suahili dili (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Yunan dili (el)" title="Yunan dili (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Xorvat dili (hr)" title="Xorvat dili (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Serb dili (sr)" title="Serb dili (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Litva dili (lt)" title="Litva dili (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Eston dili (et)" title="Eston dili (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Latış dili (lv)" title="Latış dili (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Sloven dili (sl)" title="Sloven dili (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Malta dili (mt)" title="Malta dili (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="İrland dili (ga)" title="İrland dili (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Kannada dili (kn)" title="Kannada dili (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malayalam dili (ml)" title="Malayalam dili (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Odiya dili (or)" title="Odiya dili (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Pəncab dili (pa)" title="Pəncab dili (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepal dili (ne)" title="Nepal dili (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Sinhala dili (si)" title="Sinhala dili (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Birma dili (my)" title="Birma dili (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Kxmer dili (km)" title="Kxmer dili (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausa dili (ha)" title="Hausa dili (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Yoruba dili (yo)" title="Yoruba dili (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="İqbo dili (ig)" title="İqbo dili (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amhar dili (am)" title="Amhar dili (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Özbək dili (uz)" title="Özbək dili (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Gürcü dili (ka)" title="Gürcü dili (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Erməni dili (hy)" title="Erməni dili (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosniya dili (bs)" title="Bosniya dili (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Quraşdırın, provayderi birləşdirin, sonra bir son nöqtədən keçin

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` uyğun marşruta ehtiyac duyur. Təzə quraşdırmanın uyğun açarsız hədəfləri ola bilməz və açarsız provayder üçüncü tərəf müştərilərini rədd edə bilər. `tos: avoid` ilə işarələnmiş provayderlər, o cümlədən Kiro, defolt olaraq avtomatik marşrutlaşdırmadan xaric edilir; hesabın qoşulması həmin parametri ləğv etmir. Provayderi seçməzdən əvvəl [Pulsuz Tiers Bələdçisinə](docs/getting-started/FREE-TIERS-GUIDE.md) baxın.</sub>

<sub>üçün sürətli başlanğıc skriptlərini kopyalayın-yapışdırın** Python, Node.js, PHP və cURL** : [`examples/quickstart/`](examples/quickstart/). Addım-addım versiya: [Tez Başlanğıc](#quick-start).</sub>

<br/>

<br/>

# Söz

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Niyə OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Açıq Mənbə Dostlarımız tərəfindən dəstəklənir

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Açıq Sərhəd Kəşfiyyatı · 2.8T parametr · 1M-token konteksti"/>
  </a>
</p>

> **Açıq Mənbə Dostu kimi qoşulmaq istəyirsiniz?** Bunlar açıq mənbəni dəstəkləyən və OmniRoute-un fəaliyyətini davam etdirməsinə kömək edən şirkətlərdir — onların bizə verdiyi hər tokenin hara xərcləndiyini açıq şəkildə bildiririk. Bizimlə əlaqə saxlayın: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Təsisçi Açıq Mənbə Dostu"/>
    </td>
    <td>
      Layihəmizi dəstəklədiyi üçün ilk Açıq Mənbə Dostumuz olan <b>Kimi (Moonshot AI)</b>-yə təşəkkür edirik! Kimi açıq çəkilişli K2 və K3 model ailələrinin arxasında duran süni intellekt laboratoriyasıdır — <b>Kimi K3</b> 1M-token kontekst pəncərəsi, yerli görüntü dəstəyi və qapalı model qiymətlərinin cüzi bir hissəsinə qabaqcıl səviyyədə kodlaşdırma imkanları təqdim edir, həmçinin Claude Code, Codex və OmniRoute-un xidmət göstərdiyi bütün kodlaşdırma alətləri ilə əlavə konfiqurasiya tələb etmədən işləyir.
      <br/><br/>
      <b>Kimi-nin dəstəyi nələri təmin edir:</b> Kimi-nin API kreditləri OmniRoute-un süni intellekt tərəfindən təsdiqlənən buraxılış prosesini — hər pull request-in yayımlanmamışdan əvvəl nəzərdən keçirildiyi <i>Kimi K3 tərəfindən təmin edilən merge yoxlaması</i> mərhələsini — və gündəlik funksiyaların hazırlanmasını maliyyələşdirir. Kimi üçün tam dəstək hər iki kanalda təqdim olunur: birbaşa <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) və <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code kodlaşdırma planı</a> (OAuth və API açarı). OmniRoute həmçinin Kimi-nin dəstək proqramına qoşulan ilk Braziliya açıq mənbə layihəsidir. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% əlavə kreditlə Kimi API açarı əldə edin →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Açıq Mənbə Dostu"/>
    </td>
    <td>
      Bu layihəni dəstəklədiyi üçün OmniRoute-un Açıq Mənbə Dostu olan <b>Cheaper Inference</b>-ə təşəkkür edirik! Cheaper Inference 42 qabaqcıl modeli — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok və MiniMax — bir OpenAI-uyğun endpoint arxasında yenidən satan, qiymətə görə sıralanan keçiddir. O, hər sorğunu heç vaxt model istehsalçısının siyahı qiymətindən baha olmadan, uyğun provayderlər arasında ən ucuzuna yönləndirir.
      <br/><br/>
      <b>OmniRoute-da tam dəstək:</b> Chat Completions, yerli <code>/v1/responses</code> endpoint-i, görüntü dəstəyi, alət çağırışı və 3 görüntü modeli (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code> kimi əlçatandır). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API açarı əldə edin →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> ilə işarələnmiş keçidlər tərəfdaş keçidləridir. Onlar sizə heç bir əlavə xərc yaratmadan layihəni maliyyələşdirir.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Tərəfdaşlıq promosu</b> — sponsor olmadığımız provayderlərdən pulsuz qeydiyyat kuponları (genişləndirmək üçün klikləyin)</sub></summary>

<sub><i>Bu bölmə yalnız yönləndirmə/kupon kodları üçündür. Sponsorlu tərəfdaşlıqlar yuxarıdakı <b>🤝 Açıq Mənbə Dostlarımız tərəfindən dəstəklənir</b> bölməsində yerləşir. OmniRoute-un burada sadalanan provayderlərlə heç bir sponsorluğu və ya tərəfdaşlığı yoxdur — bunlar hər kəsin istifadə edə biləcəyi açıq kuponlardır.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Yönləndirmə keçidi (rəsmi sayt: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>gündəlik $25 giriş krediti</b>; dəvət kodu ilə qeydiyyatdan keçənlər əlavə $50 əldə edir (2026-11-28 tarixində yoxlanılıb; pulsuz serverdir, daha yüksək gecikmə gözlənilir — istehsal üçün deyil, sınaq üçün ən uyğundur). OmniRoute-da <b>v3.8.50</b> versiyasından etibarən tam dəstək: Chat Completions, Anthropic-uyğun naqil formatı və OpenAI-uyğun yol. Onun açıq model siyahısında hazırda <code>gpt-6.1-sol</code> və <code>gpt-5.6-sol</code> göstərilir. <b><a href="https://agentrouter.org/register?aff=70LM">Qeydiyyatdan keçin →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Tərəfdaş keçidi — OmniRoute-un bu provayderlə heç bir sponsorluğu və ya tərəfdaşlığı yoxdur.</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute istifadəçiləri üçün faydalı olan səxavətli pulsuz qeydiyyat kuponu təqdim edən başqa provayder tanıyırsınız? Məsələ yaradın, biz də onu buraya əlavə edək.</sub>

</details>

<br/>

## Kombolar: əsas xüsusiyyət

1. **`auto` ilə başlayın.** Modeli OpenAI ilə uyğun müştərinizdə təyin edin. OmniRoute qoşulmuş provayderlərdən virtual kombinasiya yaradır və namizədləri canlı şəkildə qiymətləndirir.
2. **Daha çox nəzarət üçün kombinasiya yadda saxlayın.** Ad, hədəf siyahısı və strategiya seçin, sonra həmin adı model kimi istifadə edin. Strategiya əvvəlcə hansı hədəfin yoxlanacağını və qalan hədəflərin necə sınaqdan keçiriləcəyini müəyyənləşdirir.

Kombinasiya modellər arasında avtomatik marşrutlaşdırma aparır. Kvota tükəndikdə, provayder uğursuz olduqda və ya model bloklandıqda, növbəti uyğun və sağlam hədəfi sınaqdan keçirir.

### Sıfır konfiqurasiya: sadəcə `auto` istifadə edin

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Variantlar çəkiləri tənzimləyir. Son uğurlu provayder marşrutlaşdırması son uğurlu provayderdə qalır, provayder uğursuz olduqda isə yenidən qiymətləndirmə aparılır. `auto/fast` və `auto/cheap` ən sürətli və ya ən ucuz modelə zəmanət vermədən üstünlükləri ifadə edir.

| Model ID            | Davranış                                                                                                                                                                                                                                                                                                                                          |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Balanslaşdırılmış standart çəkilər.                                                                                                                                                                                                                                                                                                               |
| `auto/fast`         | Aşağı gecikməyə və provayderin sağlamlığına üstünlük verir.                                                                                                                                                                                                                                                                                       |
| `auto/cheap`        | Kataloqda daha aşağı qiymətlərə üstünlük verir.                                                                                                                                                                                                                                                                                                   |
| `auto/coding`       | Kod generasiyası üçün keyfiyyətə üstünlük verən çəkilər.                                                                                                                                                                                                                                                                                          |
| `auto/smart`        | 10% kəşfiyyatla keyfiyyətə üstünlük verən çəkilər (standart olaraq 5%).                                                                                                                                                                                                                                                                           |
| `auto/lkgp`         | `auto` ilə eyni çəkilərdən istifadə edən, açıq şəkildə son uğurlu provayder marşrutlaşdırması.                                                                                                                                                                                                                                                    |
| `auto/subscription` | Yalnız canlı şəkildə təsdiqlənmiş plan kvotasından istifadə edir. Heç biri əlçatan olmadıqda HTTP 503 qaytarır və ödənişli ehtiyat variantından yayınır.                                                                                                                                                                                          |
| `auto/thrifty`      | Plan → açarsız → pulsuz → ucuz → premium. Ödənişli modellərə çata və kvota ilə gözləmə müddəti imkan verdikdə plana qayıda bilər.                                                                                                                                                                                                                 |
| `auto/offline`      | Kvotaya və sürət limiti ehtiyatına üstünlük verir. Sorğular yenə də sizin provayderlərinizə göndərilir.                                                                                                                                                                                                                                           |
| `auto/chaos`        | Paralel olaraq hər provayder üçün bir model — standart olaraq ən çox beş, konfiqurasiya edildikdə isə on model. Hər model üçün bir upstream çağırışı edilir. Ən yüksək reytinqli cavabı və ya ən yüksək reytinqli model uğursuz olduqda panelin son uğurlu cavabını qaytarır. Cavabları hakim model ilə sintez etmək üçün `fusion` istifadə edin. |

Kateqoriya və ixtiyari səviyyə nümunələrinə `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` və `auto/vision` daxildir. Heç bir qoşulmuş namizəd uyğun gəlmədikdə, sorğu HTTP 503 qaytarır və hovuz dar olaraq qalır. [Auto-Combo bələdçisi](./docs/routing/AUTO-COMBO.md) · [Abunəlik-əsaslı marşrutlaşdırma](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Və ya özünüz yaradın: 22 marşrutlaşdırma strategiyası

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI 22 strategiyadan 15-ni qəbul edir. İdarə paneli və kombinasiyalar API-si 22 strategiyanın hamısını qəbul edir.

| Strategy            | Behavior                                                                                                                                                                                                                                                                      |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Namizədləri 16 amilli Auto-Combo qiymətləndiricisi ilə canlı şəkildə sıralayır.                                                                                                                                                                                               |
| `cache-optimized`   | Sorğu prefiksini keşdə saxlama ehtimalı yüksək olan hesabı üstün tutur.                                                                                                                                                                                                       |
| `context-optimized` | Əvvəlcə məlum olan ən böyük kontekst pəncərəsini sınayır.                                                                                                                                                                                                                     |
| `context-relay`     | Sıranızı qoruyur və hesablar arasında keçid edərkən söhbət xülasəsini ötürür.                                                                                                                                                                                                 |
| `cost-optimized`    | Kataloq üzrə giriş tokeninin qiymətinə əsasən sıralayır, naməlumları sona saxlayır. Son sorğunun dəyəri fərqli ola bilər.                                                                                                                                                     |
| `expiry-first`      | Müddətinin bitməsi ehtimalı olan kvotanı xərcləyir; sıfırlanmaya qədər saat başına ən çox qalıq kvotası olanı əvvəl seçir.                                                                                                                                                    |
| `fill-first`        | İlk əlçatan hədəfdə kvota bitənə və ya sorğu uğursuz olana qədər qalır, sonra növbəti hədəfə keçir.                                                                                                                                                                           |
| `fusion`            | Paralel olaraq bir panelə sorğu göndərir və hakimə bir cavab sintez etdirməsini tapşırır.                                                                                                                                                                                     |
| `headroom`          | 5 saatlıq və həftəlik pəncərələr üzrə ən çox boş tutuma malik olanı seçir.                                                                                                                                                                                                    |
| `jev`               | TypeSafe Jev sıralanmış siyahınızdakı hansı girişlərin işlədiləcəyini seçir. Hər sorğu üçün bir çıxarış göndərmək və ödənişli TypeSafe çağırışlarından istifadə etmək üçün `COMBO_JEV_STRATEGY_ENABLED` dəyişənini aktivləşdirin. Söndürülmüş olduqda, sıranız tətbiq edilir. |
| `least-used`        | Bu komboda qeydə alınmış sorğuların sayı ən az olan hədəfi seçir.                                                                                                                                                                                                             |
| `lkgp`              | Əvvəlcə son uğurlu provayderi sınayır, əks halda sıranızı qoruyur.                                                                                                                                                                                                            |
| `p2c`               | İki hədəfi nümunə kimi seçir və uğur dərəcəsi ilə gecikməyə əsasən birini müəyyənləşdirir.                                                                                                                                                                                    |
| `pipeline`          | Hər addımın çıxışını ardıcıllıqla növbəti hədəfə ötürür və yalnız son cavabı qaytarır.                                                                                                                                                                                        |
| `priority`          | Hədəfləri sizin sıranızla sınayır. Sessiyaya bağlılıq bu sıranı qoruyur.                                                                                                                                                                                                      |
| `quota-weighted`    | Kvotası bitmiş hesabları ötürür və qalan kvota ilə icra olunan sorğuların yükünə əsasən seçim edir.                                                                                                                                                                           |
| `random`            | Hər sorğu üçün sıranı qarışdırır. Eyni ilk hədəf təkrar seçilə bilər.                                                                                                                                                                                                         |
| `reset-aware`       | Sessiya və həftəlik pəncərələr üzrə qalan kvotanı və sıfırlanmaya qədər olan vaxtı qiymətləndirir.                                                                                                                                                                            |
| `reset-window`      | Kvota pəncərəsi ən tez sıfırlanacaq hesabı sınayır.                                                                                                                                                                                                                           |
| `round-robin`       | Sıra ilə dövr edir; standart olaraq hər hədəf üçün üç uğurlu sorğu icra edir.                                                                                                                                                                                                 |
| `strict-random`     | Qarışdırılmış dəstdən seçim edir ki, təkrarlar başlamazdan əvvəl hər hədəf bir dəfə öndə olsun.                                                                                                                                                                               |
| `weighted`          | İlk hədəfi çəkiyə əsasən seçir və qalanlarını ehtiyat variantları kimi saxlayır. Bölüşdürmə statistik xarakter daşıyır. Sərt növbəli seçim üçün `round-robin` istifadə edin.                                                                                                  |

Kvota strategiyaları provayderlərin bildirdiyi hallarda canlı məlumatlardan, o cümlədən 5 saatlıq və həftəlik abunə pəncərələrindən istifadə edir. `fusion` və `pipeline` hər sorğu üçün bir neçə upstream çağırışı yerinə yetirir.

16 amilli qiymətləndirici kvotanı, sağlamlığı, dəyəri, gecikməni, tapşırığa uyğunluğu, sabitliyi, səviyyə prioritetini, səviyyə uyğunluğunu, spesifiklik uyğunluğunu, kontekst uyğunluğunu, keş uyğunluğunu, sessiya əlçatanlığını, sıfırlanma pəncərəsi uyğunluğunu, bağlantı sıxlığını, keyfiyyəti və etibarlılığı nəzərə alır. Çəkilər profildən asılı olaraq dəyişir. Keş uyğunluğu, sıfırlanma pəncərəsi uyğunluğu və etibarlılıq standart olaraq sıfır çəkiyə malikdir. [Qiymətləndirmə amilləri](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Bütün 22 ictimai OmniRoute kombinasiyalı yönləndirmə strategiyasının hədəfləri necə seçdiyini, sıraladığını və ya zəncirə qoşduğunu göstərən animasiyalı tor."/>

`strategy: "auto"` olan saxlanmış komboda `config.routerStrategy`, `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` və ya `decision` seçimlərindən birini müəyyən edir. [Avtomatik marşrutlaşdırıcı strategiyalar](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Nümunə seçimləri və ləqəbləri qruplaşdırılmış səkkiz avtomatik marşrutlaşdırıcı strategiya. Nadir və decision strategiyaları, decider-lər əlçatan olmadıqda rules strategiyasına keçir."/>

### Davamlılıq daxili olaraq təmin edilir: 3 müstəqil qat

Xətalar üç əhatə dairəsində idarə olunur; beləliklə, bir nasaz model onun hesabını, bir nasaz hesab isə onun provayderini sıradan çıxarmır.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="OmniRoute davamlılığı: 3 müstəqil, özünü bərpa edən qat; hər xəta üçün düzgün qat. Qat 1, provayder circuit breaker-i (bütün provayder): yalnız 408/500/502/503/504 xətalarında işə düşür, OAuth provayderləri üçün 8, API-key provayderləri üçün 12 xətadan sonra açılır, 60 saniyədən və ya 30 saniyədən sonra HALF-OPEN yoxlamasına keçir, tənbəl bərpa; OPEN vəziyyətində combo növbəti provayderə yönləndirilir. Qat 2, bağlantı cooldown-u (bir açar və ya hesab): OAuth üçün əsas müddət 5 saniyə, API-key üçün 3 saniyədir; anti-thundering-herd qoruması ilə eksponensial geriçəkmə tətbiq olunur, uğur xəta vəziyyətini təmizləyir; soyumaqda olan bir açar buraxılır, digər qardaş açarlar isə xidmət göstərməyə davam edir. Qat 3, model lockout-u (bir model): model üzrə 429, 404 və ya giriş qadağası yalnız həmin modeli kilidləyir, heç vaxt bütün bağlantını deyil. Terminal vəziyyətlər (banlanmış, müddəti bitmiş, kreditləri tükənmiş) operatoru gözləyir; bunlar cooldown deyil."/>

#### Bütün provayder sıradan çıxıbsa

**Provayder circuit breaker-i** 408, 500, 502, 503 və ya 504 statuslu 8 (OAuth) və ya 12 (API açarı) xətadan sonra açılır. Combo açıq olduğu müddətdə həmin provayderi buraxır. 60 və ya 30 saniyədən sonra bir yoxlama sorğusu onun bağlanıb-bağlanmayacağını müəyyən edir.

#### Bir açar və ya hesab sürət limiti ilə məhdudlaşdırılıbsa

**Bağlantı cooldown-u** yalnız həmin bağlantını kənarlaşdırır və 5 saniyədən (OAuth) və ya 3 saniyədən (API açarı) başlayan eksponensial geriçəkmə tətbiq edir. Eyni provayderə aid digər açarlar xidmət göstərməyə davam edir.

#### Bir model rədd edilirsə

**Model lockout-u** model üzrə 429, 404 və ya giriş qadağasından sonra yalnız həmin bağlantıdakı modeli bloklayır. Eyni bağlantıdakı digər modellər xidmət göstərməyə davam edir.

Banlanmış, müddəti bitmiş və krediti tükənmiş bağlantılar cooldown deyil, terminal vəziyyətlərdir: onları düzəltməyinizi gözləyirlər.

<sub>[Auto-Combo mühərriki](docs/routing/AUTO-COMBO.md) · [Davamlılıq təlimatı](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## OmniRoute nı nə ayırır

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Tam metodologiya &amp; hər bir xüsusiyyət təfərrüatı vs 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## OmniRoute-u dəstəkləyin

OmniRoute MIT lisenziyalıdır və açıq şəkildə saxlanılır. Vaxtınıza və ya pulunuza qənaət edirsə, onun müstəqil qalmasına kömək etməyin yolları bunlardır. Sponsorluq marşrutlaşdırmaya heç vaxt təsir etmir: sponsorluq reytinq deyil, görünürlük qazandırır.

<table>
  <tr><th align="left">Metod</th><th align="left">Ən uyğun olduğu hal</th><th align="left">Keçid</th></tr>
  <tr><td nowrap><b>Repozitoriyaya ulduz verin</b></td><td>Pulsuzdur və görünürlüğə kömək edir</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute-a ulduz verin</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Birdəfəlik və ya aylıq. Şəxsi hesablardan edilən sponsorluqlarda platforma haqqı yoxdur</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Tez bir birdəfəlik ianə, ianə edən üçün qeydiyyat tələb olunmur</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Kiçik, qeyri-rəsmi jest</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Qeyri-kommersiya təşkilatı tərəfindən idarə olunan təkrarlanan ödəniş</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>şirkətlər, hesab-fakturalar</sub></td><td>Tezliklə açılacaq: kollektiv fiskal hostun təsdiqini gözləyir və hələlik töhfələri qəbul etmir</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Braziliya)</td><td>Ani, komissiyasız</td><td>Açar və QR aşağıdadır</td></tr>
  <tr><td nowrap><b>Kriptovalyuta</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero tezliklə əlavə olunacaq)</td><td>Ünvanlar aşağıdadır</td></tr>
</table>

### Şirkət kimi sponsorluq

Şirkətlər bu gün GitHub Sponsors vasitəsilə GitHub təşkilat hesabından sponsorluq edə bilərlər; bu xidmət təşkilatlar üçün hesab-faktura əsasında ödəniş imkanı təqdim edir. [Open Collective səhifəsi](https://opencollective.com/omniroute) hesab-fakturaya və ictimai maliyyə hesabatlarına ehtiyacı olan şirkətlər üçün hazırlanıb, lakin yalnız fiskal host onu təsdiqlədikdən sonra açılacaq. Vergi rejimi həmin hostdan və ölkənizdən asılı olacaq. OmniRoute töhfənin vergidən çıxıla biləcəyinə zəmanət vermir.

### PIX (Braziliya)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR kodu"/>

Açar (təsadüfi): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Kriptovalyuta

<table>
  <tr><th align="left">Sikkə</th><th align="left">Şəbəkə</th><th align="left"><img width="2000" height="0" alt=""> Ünvan</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Ünvan tezliklə əlavə olunacaq</td></tr>
</table>

> [!IMPORTANT]
> Hər sikkəni yalnız göstərilən şəbəkə üzərindən göndərin. Yanlış şəbəkə üzərindən edilən köçürmə vəsaitin itirilməsinə səbəb ola bilər.

Xəta tapmısınız və ya rəyiniz var? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) açın.

<br/>

<p><strong>Developer notes:</strong> Layihə developer rahatlığı üçün npm install/postinstall zamanı lokal <code>.env</code> faylı yarada bilər. Bu fayl qəsdən <code>.gitignore</code> vasitəsilə nəzərə alınmır və heç vaxt commit edilməməlidir. Səhvən commit edilərsə, ifşa olunmuş bütün məxfi məlumatları yeniləyin və faylı tarixçədən silin. Lokal mühit fayllarını və məxfi məlumatları idarə etmək barədə təlimatlar üçün <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> səhifəsinə baxın.</p>

## OmniRoute Radar

Radar yuxarıdakı pulsuz tarif kataloğunun canlı, imzalanmış nüsxəsidir və hamı üçün pulsuzdur. Ödəniş divarı və ya gözləmə müddəti yoxdur. İştirak könüllüdür və yalnız GET sorğularına icazə verilir. OmniRoute müştərisi Radar-a heç nə göndərmir: nə promptlar, nə trafik, nə provayder konfiqurasiyası, nə də istifadə telemetriyası.

Yuxarıdakı rəqəmlər bu buraxılışla göndərilən kataloqdan götürülüb. Radar buraxılışlar arasında daha yeni məlumatları göstərə bilər. Yeni pulsuz təkliflər və kampaniyalar hər həftə əlavə olunur. Radar-da real rəqəmin artmasını izləyin.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Yeniliklər

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Son buraxılış. [Buraxılış qeydləri](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Hesab marşrutlaşdırması.** Auto kombinasiyalı hesabları Preferred, Normal, Reserve və ya Excluded kimi işarələyin. Üstünlük verilən hesabın cavab verməsi ləng olduqda, əlaqəli hesaba keçidi aktivləşdirin. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Yeni kombinasiya strategiyaları.** `expiry-first` bitməsinə az qalmış kvotaya üstünlük verir. `jev` hədəfi və onun ehtiyat variantlarını seçmək üçün System One-dan istifadə edir. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Endpoint-lər üzrə kombinasiyalar.** Chat, axtarış və əldəetmə, embedding-lər, rerank, şəkillər, video, musiqi, OCR və audio üçün ayrıca hədəflər və strategiyalar təyin edin. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Agent yönümlü pipeline-lar.** Dəyişməz nəticələrlə təkrarlanan alət mərhələləri və ya ardıcıl uğursuzluqlar idarəetməni planlayıcıya qaytarır. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API açarı nəzarətləri.** Sirlər olmadan təkrar istifadə edilə bilən siyasətləri yadda saxlayın və hər açar üzrə sürüşən beş saatlıq xərcləmə limitləri təyin edin. [Açar şablonları](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Provayderə giriş.** İctimai Responses API üçün ChatGPT ilə daxil olun və ya iş və ya məktəb hesabı ilə Microsoft 365 Copilot-a daxil olun. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Yeni provayderlər.** Replicate chat dəstəyini əlavə edir; həmçinin Cerebrium, Hetzner Inference və Grokified üçün yeni konnektorlar təqdim olunur. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Yenilənmiş idarə paneli, komanda xərc mərkəzləri, API girişləri üçün Entra ID, iki faktorlu idarə paneli girişi və Kubernetes manifestləri. [Buraxılış qeydləri](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Başsız rejim, model aşkarlama filtrləri, açar üzrə model sabitlənməsi, Nadir marşrutlaşdırıcısı və LLMLingua sıxışdırma sidecar-ı. [Buraxılış qeydləri](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Abunəliyə üstünlük verən marşrutlaşdırma, `quota-weighted` strategiyası, orkestrasiya idarə paneli, genişləndirilmiş dil dəstəyi və OpenCode v2 plaqini. [Buraxılış qeydləri](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, könüllü Radar kataloqu, OmniConductor park delegasiyası və masaüstü tətbiqini işlək serverə qoşmaq dəstəyi. [Buraxılış qeydləri](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Bütün dəyişikliklər üçün [CHANGELOG.md](CHANGELOG.md), planlaşdırılan işlər üçün isə [ROADMAP.md](ROADMAP.md) faylına baxın.

<br/>

## Uyğun CLI-lər və kodlaşdırma agentləri

Dashboard kataloqunda **39 inteqrasiya** (28 kodlaşdırma aləti və 11 agent) sadalanır. CLI manifestinə `omniroute run` ilə işə salınan Gemini CLI və yalnız aşkarlaya bildiyi dörd alət əlavə olunur. Onların hamısından **8-i** `omniroute run` ilə işə salınır, **12-si** `omniroute configure` ilə quraşdırıla bilər və **16-sı** üçün xüsusi `setup-*` əmri mövcuddur. İstəyinizə uyğun yolu seçin.

### Aləti bir əmrlə işə salmaq istəyirsinizsə

`omniroute run` aləti OmniRoute-un URL-i və açarını mühitində istifadə edərək başladır. Diskə heç nə yazılmır.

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

# Və ya provayderi və modeli interaktiv şəkildə seçib alətin öz konfiqurasiyasını yazın:
omniroute configure codex   # həmçinin: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Hər əmr aktiv uzaq kontekstə (`omniroute connect <host>`) uyğun işləyir. `--dry-run` heç nə işə salmadan dəqiq mühiti və arqumentləri göstərir, `--api-key-env NAME` isə açarı shell tarixçənizdən kənarda saxlayır. Qwen Code və Gemini CLI çıxış zamanı silinən müvəqqəti home kataloqunda işləyir. WhyCodes provayderini yalnız `config.toml` faylından oxuyur, buna görə də `run whycodes` əmrindən əvvəl bir dəfə `setup-whycodes` işə salın. → [CLI İnteqrasiyaları](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute-un alətin konfiqurasiyasını yazmasını istəyirsinizsə

`omniroute configure <tool>` provayder və model seçməyə, sonra isə alətin öz konfiqurasiya faylını yazmağa imkan verir. Səkkiz işə salma hədəvinin hamısı və aşağıdakı dörd alət bunu dəstəkləyir. Daha dörd alət üçün isə bunun əvəzinə xüsusi `setup-*` əmri mövcuddur.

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

| <img width="2000" height="0" alt=""> Alət                                                    | Əmr                            | Nə yazır                                            |
| -------------------------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                             |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                                |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                             |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                               |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json                    |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                                   |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                         |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                             |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                      |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                             |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                       |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive autentifikasiya profili                       |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Heç nə; Cursor parametrləri üzrə addımları çap edir |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo idxal JSON-u və autoImport göstəricisi          |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                          |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                                   |

### Alətiniz yalnız baza URL-i qəbul edirsə

Bu kataloq qeydləri paneldə hər alət üçün təlimat təqdim edir. Alətin OpenAI və ya Anthropic ilə uyğun baza URL-ini `http://localhost:20128/v1` olaraq təyin edin və OmniRoute API açarından istifadə edin. Onlardan üçü (Factory Droid, Cursor Agent CLI və Warp AI) xüsusi baza URL-ini yalnız qismən dəstəkləyir.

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
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="Fərdi CLI"/><br/><sub><b>Fərdi CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Alətinizdə əsas URL ayarı yoxdursa və ya yalnız aşkarlanırsa

Bu alətlər xüsusi əsas URL-i qəbul etmir. ZCode yerli tətbiq serveri vasitəsilə, Antigravity və Kiro isə OmniRoute-un MITM hədəfləri vasitəsilə qoşulur; Hermes üçün isə yalnız təlimat xarakterli giriş mövcuddur (əsas URL-i qurmaq üçün Hermes Agent-dən istifadə edin). Amp, Devin CLI, Qoder CLI və Windsurf kompüterinizdə aşkarlanır, lakin kataloqda yoxdur.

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

### İşlədiyi bildirilən digər vasitələr

deyin.ai və Zoo Code kataloqda və CLI manifestində yoxdur. Onları ümumi OpenAI-uyğun müştərilər kimi konfiqurasiya edin.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Boz mətnli plitələr ikonu bu repozitoriyada saxlanılmayan alətləri göstərir; bunlar layihələrin loqoları deyil, yer tutuculardır. Hər alətin quraşdırılması → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode paketləri: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (`omniroute setup opencode` əmri ilə quraşdırılan OpenCode v1) və [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Daha köhnə `@omniroute/opencode-provider` köhnəlmişdir.</sub>

<a id="ai-providers"></a>

## 431 AI Provayder, 74 Pulsuz Girişlə

Hər bir nömrə fərqli bir şey hesablayır. Onların heç biri digərinə əlavə edilmir.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Çat kataloqu: 255 provayderdən statik model siyahıları, 3335 provider/model cütü, 1614 fərqli xam model IDs.</sub>

### Hər bir əsas laboratoriya bir son nöqtədən —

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Çaşqınlıq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>431 qeydiyyatdan keçmiş provayderdən 18-i göstərilir. Onların hamısına [Provayder Arayışında](docs/reference/PROVIDER_REFERENCE.md) baxın.</sub>

</div>

### Hər gün və ya ay pulsuz

Bu provayderlər təkrarlanan və ya açarsız pulsuz giriş təklif edirlər.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Təkrarlanan<br/>Kilo Avto Pulsuz, Tencent Hy3<br/>12 pulsuz model, dərc edilmiş nişan qapağı yoxdur</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Sorğu</b><br/><sub>Təkrarlanan<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Təxminən 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Təkrarlanan<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Dərc edilmiş nişan qapağı yoxdur</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Təkrarlanan<br/>ERNIE 4.0 8K<br/>Dərc edilmiş nişan qapağı yoxdur</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Tozlanmalar</b><br/><sub>Açarsız<br/>24 model, açar yoxdur<br/>Anonim giriş ən yaxşı səydir</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare İşçilər AI</b><br/><sub>Gündəlik<br/>9 model<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Təkrarlanan<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Təxminən 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Gündəlik<br/><code>:free</code> modelləri<br/>Birdəfəlik 10 ABŞ dolları məbləğində artım həddi 1000 requests/day-ya qədər artırır</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Təkrarlanan<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Məhdud dərəcəsi, dərc edilmiş nişan qapağı yoxdur</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Gündəlik<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Hər model üçün gündəlik qapaq</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Aylıq<br/>Bir ailəyə əmr verin<br/>Təxminən 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morf</b><br/><sub>Aylıq<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Sınaq və qeydiyyat kreditləri

Bu sınaqlar və qeydiyyat kreditləri bitən və ya müddəti bitən birdəfəlik təkliflərdir.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Birdəfəlik $5 kredit, etibarlılıq müddəti 30 gün. Kart tələb olunur.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Önizləmə, Kimi-K3<br/>9 model üzrə qeydiyyat krediti</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow tərəfindən siyahıya alınmış $0 modellər<br/>$1 kredit, üstəgəl şəxsiyyət təsdiqindən sonra $0 modellər</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>Qeydiyyat zamanı 5M token, kart yoxdur</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 başlanğıc krediti</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hiperbolik</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1-5 sınaq krediti</sub></td>
  </tr>
</table>

Provayder limitləri və uyğunluq dəyişikliyi; kvotaya etibar etməzdən əvvəl provayderi yoxlayın. Tam kataloq → [Provayder Arayışı](docs/reference/PROVIDER_REFERENCE.md) · Limitlər, hovuzlar və büdcə riyaziyyatı → [Pulsuz Səviyyələr](docs/reference/FREE_TIERS.md) · Canlı istifadə → <code>/dashboard/free-tiers</code>

## Harada OmniRoute qaçır

> Bir server, bir çox ev: qlobal npm quraşdırması, konteyner, masaüstü proqramı, macOS menyu paneli və ya Android telefonu. Müştərilər daha sonra ona brauzerdən, VS Code və ya OpenCode qoşulurlar.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Serveri işə salın

<table>
  <tr><th align="left">Platforma</th><th align="left">Quraşdırın</th><th align="left">Qeydlər</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS və Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> və ya <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> və <code>linux/arm64</code>. Əvvəlki şəkillər və <code>next</code> kanalı <code>diegosouzapw/omniroute</code> də qalır</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> və ya Quadlet</td><td align="left">Hazır bölmələr <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Başsız server / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">yalnız API, idarə paneli söndürülür. Sərtləşdirilmiş Kompozisiya dəsti <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Masaüstü proqramı (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Buraxılışlardan yükləyin</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel və Apple Silicon), Linux <code>.AppImage</code> və <code>.deb</code> (x64 və arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI dan sistem tepsisi</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows və qrafik Linux. Tabla menyusu tablosunu açır və qeyd edir, avtomatik işə salır, serveri dayandırır</td></tr>
  <tr><td align="left" nowrap><b>macOS menyu çubuğu (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">İcma proqramı. Serverə nəzarət edir və avtomatik yeniləyir. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Aşağıdakı təfərrüatlar</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Kök yoxdur. Node 22.x və ya 24.x + və yerli modullar üçün alətlər qurmaq lazımdır. Batareyanın işini davam etdirmək üçün optimallaşdırmanı söndürün</td></tr>
  <tr><td align="left" nowrap><b>Mənbədən</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Hack edin və töhfə verin</td></tr>
</table>

> [!NOTE]
> **Node.js dəstəklənən iş vaxtıdır.** Ən yaxşı səy uyğunluq yolu eyni dəstək zəmanəti olmadan `bun install -g omniroute` -yə `bun:sqlite`-də başlamağa imkan verir.

### Çalışan serverə qoşulun

<table>
  <tr><th align="left">Müştəri</th><th align="left">Necə</th><th align="left">Qeydlər</th></tr>
  <tr><td align="left" nowrap><b>Brauzer / PWA</b></td><td align="left" nowrap>İdarə panelini açın → "Əsas ekrana əlavə et" / "Tətbiqi quraşdırın"</td><td align="left">Android, iOS və desktop Chrome/Edge. Tam ekranda işləyir və statik aktivləri keşləyir; server marşrutlaşdırma üçün əlçatan olmalıdır</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>quraşdırın <b>OmniCopilot</b> uzadılması</td><td align="left">yerli Copilot Chat seçicisində OmniRoute modelləri. <a href="#omnicopilot">Aşağıdakı təfərrüatlar</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> və ya <code>@omniroute/opencode-provider</code></td><td align="left">Şlüzünüz üçün OpenCode provayder konfiqurasiyasını yazır</td></tr>
</table>

### Paylama snapshot

2026-12-06 tarixində toplanıb.

| Ölçmək                                   |     saymaq | Əhatə dairəsi                                                                                                     |
| ---------------------------------------- | ---------: | ----------------------------------------------------------------------------------------------------------------- |
| npm endirmələri, son 30 gün              |   300,000+ | `omniroute`, toplama tarixindən 30 gün əvvəl                                                                      |
| Docker çəkər, həm şəkillər               | 2,320,000+ | `diegosouzapw/omniroute` və `cheaperinference/omniroute`, 2026-cı ilin fevralından                                |
| Bütün GitHub reliz aktivləri yükləmələri |   677,000+ | Quraşdırıcılar üstəgəl yeniləmə manifestləri, mənbə arxivləri, SBOMs və əlavə paketlər                            |
| ilk nəşrdən bəri npm endirmələri         | 1,450,000+ | `omniroute`, 14 fevral – 15 noyabr 2026                                                                           |
| Docker çəkir, tarixi obraz               |  2,167,893 | `diegosouzapw/omniroute`, fevral – 29 noyabr 2026                                                                 |
| Docker çəkir, təşkilat imici             |      7,906 | `cheaperinference/omniroute`, rəsmi şəkil, 16-29 noyabr 2026-cı il                                                |
| Masa üstü quraşdırıcı yükləmələri        |   201,000+ | 16 noyabr 2026-cı il tarixinə `.exe`, `.dmg`, `.AppImage` və ya `.deb` ilə bitən aktivləri buraxın, 283 buraxılış |
| OmniCopilot, VS Code Marketplace         |    54,400+ | Marketplace `install` statistikası, 2 dekabr 2026-cı il tarixinə                                                  |
| OmniCopilot, VSX açın                    |    23,800+ | 2 dekabr 2026-cı il tarixinə VSX `downloadCount` açın                                                             |
| OmniRouteTray DMG yükləmələri            |     1,600+ | 16 noyabr 2026-cı il tarixinə olan bütün `zoispag/omniroute-tray` buraxılışları                                   |

<sub>Kollektor hər gün ilk üç cərgəni yeniləyir və qalan hər bir sıra onun Əhatə dairəsi xanasındakı tarixli əl sorğusudur. Yükləmələr, quraşdırmalar və çəkmələr unikal istifadəçilər deyil və hər bir sıra öz əhatə dairəsini saxlayır, buna görə də sətirlər bir-birinə əlavə edilmir. Mənbələr: npm yükləmələri API, Docker Hub API, GitHub Relizlər API, Visual Studio Marketplace qalereyası API, Açıq VSX API. Yuxarıdakı nişanlar canlı olaraq yenilənir.</sub>

<sub>Bələdçilər: [Docker](docs/guides/DOCKER_GUIDE.md) · [Başsız rejim](docs/guides/HEADLESS.md) · [İş masası](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Menyu paneli tepsisi](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute daxilində VS Kodunun doğma Copilot Çatı

> Yeni yan panel və yeni söhbət UI yoxdur. OmniRoute nin xidmət etdiyi hər bir söhbət modeli görünür** artıq istifadə etdiyiniz Copilot Chat model seçicisi** , və Copilot-nin agent rejimi, alət çağırışı, MCP serverləri və fərdi təlimatlar seçdiyiniz model üzərində işləməyə davam edir.

Quraşdırın**OmniCopilot** , OmniRoute serverinizi işə salın (uzatma defolt olaraq `http://localhost:20128`), sonra Copilot Chat → model seçicisini → açın** Modelləri idarə edin...** →**OmniRoute** və istədiyiniz modelləri işarələyin. Redaktorda siz də aça bilərsiniz** Genişləndiricilər** baxmaq, axtarmaq** "OmniRoute"** və basın** Quraşdırın** .

<table>
  <tr><th align="left">Mağaza</th><th align="left">Quraşdırın</th><th align="left">Redaktorlar</th><th align="right">Snapshot, 2 dekabr 2026-cı il</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Kodu sabit və İnsayderlər</td><td align="right">54,400 + quraşdırma</td></tr>
  <tr><td align="left" nowrap><b>VSX Qeydiyyatını açın</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, kod serveri, Gitpod, Antigravity, Kiro</td><td align="right">23,800 + endirmə</td></tr>
</table>

<sub>Hər iki mağazada cari buraxılış: <b>1.5.3</b> (29 noyabr 2026-cı ildə dərc edilmişdir). Marketplace quraşdırmaları və Açıq VSX yükləmələri fərqli ölçülərdir və bir-birinə əlavə edilmir. Modellərin görünməsi üçün çəngəl VS Kodunun chat-provayderi API tətbiq etməlidir.</sub>

<table>
  <tr><th align="left">Bacarıq</th><th align="left">Nə əldə edirsən</th></tr>
  <tr><td align="left" nowrap><b>Agent rejimi və alət çağırışı</b></td><td align="left">VS Code-un ana dil-model provayderi API üzərində işləyir, buna görə də Copilot-nin agent rejimi, alətləri, MCP serverləri və təlimatları dəyişməz işləyir. 64 simvoldan çox olan MCP alət adları teldə qısaldılır və bərpa edilir</td></tr>
  <tr><td align="left" nowrap><b>Görmə</b></td><td align="left">OmniRoute kataloqunda görmə qabiliyyətli kimi qeyd olunan modellər söhbətdə şəkil qoşmalarını qəbul edir</td></tr>
  <tr><td align="left" nowrap><b>Streaming əsaslandırma</b></td><td align="left">Düşünən modellər cavabın üstündə öz mülahizələrini göstərirlər. On VS Code 1.120 +, a <b>Düşüncə səyi</b> menyu <code>reasoning_effort</code> göndərir</td></tr>
  <tr><td align="left" nowrap><b>Seçicidə qiymətlər və kombinlər</b></td><td align="left">Hər bir model öz qiymətini və kontekst pəncərəsini göstərir. OmniRoute kombinləri öz strategiyası və addımları ilə model kimi görünür</td></tr>
  <tr><td align="left" nowrap><b>Bağlantı və istifadə</b></td><td align="left">Status çubuğu nöqtəsi, gündəlik limit faizi və açarınızın xərclənməsi və provayder kvotaları ilə Fəaliyyət Paneli paneli (v3.8.50 və ya daha yeni versiyada OmniRoute serverinə ehtiyac var)</td></tr>
  <tr><td align="left" nowrap><b>Açarlar təhlükəsiz saxlanılır</b></td><td align="left">VS Kodundakı API açarı SecretStorage (OS brelok), saxlanıldığı serverə bağlıdır. İş sahəsi üçün isteğe bağlı açar</td></tr>
  <tr><td align="left" nowrap><b>Kodlaşdırma CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> Codex CLI, Claude Code, Cline, Davam et, Cursor, Aider, OpenCode və sair üçün OmniRoute profilləri yazır</td></tr>
  <tr><td align="left" nowrap><b>Nişanda idarə paneli</b></td><td align="left">Server <code>DASHBOARD_ALLOW_EMBED=vscode</code> ilə qurulduqda OmniRoute tablosunu redaktor nişanında açır; əks halda brauzerə qayıdır</td></tr>
  <tr><td align="left" nowrap><b>42 dil</b></td><td align="left">Uzatma UI VS Code ekran dilinizi izləyir</td></tr>
</table>

> [!NOTE]
> **Tələblər.** OmniCopilot lazımdır**VS Kodu 1.104 +** . From**VS Kodu 1.122** , provayder modelləri GitHub girişi və ya Copilot planı olmadan işləyir; köhnə versiyalar da daxil olmuş Copilot planına ehtiyac duyur. Daxili tamamlamalar və əlavələrə əsaslanan xüsusiyyətlər API provayderindən kənarda qalır və hələ də GitHub Copilot lazımdır. Copilot Business/Enterprise-də adminlər üçüncü tərəf model provayderlərini söndürə bilər. Upstream istifadə hər bir provayderin öz qiymətlərini və kvotalarını izləyir.

<sub>Mənbə, məsələlər və buraxılışlar: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Quraşdırma, seçicilərin sayları, idarə paneli nişanı və problemlərin həlli: [VS Code Copilot Chat guide](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: macOS menyu çubuğunda OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** `omniroute serve` menyu çubuğundan işləməyə davam etdirir: o, serveri işə salır, onu yenidən yükləmələr zamanı canlı saxlayır və heç bir terminal açıq qalmadan yerində yeniləyir. [Tauri v2](https://v2.tauri.app/) ilə qurulmuş, o, özünün imzalanmış Node 24 iş vaxtını və proqrama məxsus OmniRoute quraşdırmasını göndərir və mövcud `~/.omniroute/` konfiqurasiyanızı və verilənlər bazanızı paylaşır.

<table>
  <tr><th align="left">Xüsusiyyət</th><th align="left">Nə edir</th></tr>
  <tr><td align="left" nowrap><b>Server nəzarəti</b></td><td align="left"><code>omniroute serve</code> yaradır və ya artıq işləyən nümunəni qəbul edir; bir kliklə yenidən başladın</td></tr>
  <tr><td align="left" nowrap><b>Gateway sağlamlıq</b></td><td align="left">Bir status xəttində aktiv provayderlər, p95 gecikmə, operativ keş sürəti və açıq elektrik açarları</td></tr>
  <tr><td align="left" nowrap><b>Kvotalar</b></td><td align="left">Provayder kvota çubuqları və Claude session/weekly limitləri geriyə saymaların sıfırlanması ilə, qalan % və ya istifadə % olaraq göstərilir; ehtiyacınız olmayan hesabları gizlədin</td></tr>
  <tr><td align="left" nowrap><b>Xərc və trend</b></td><td align="left">Bu gün, dünən, 1D, 7D və ya 30D üçün dollar və ya tokenlə xərcləyin, üstəlik 30 günlük istifadə sparkline</td></tr>
  <tr><td align="left" nowrap><b>Avtomatik yeniləmə</b></td><td align="left">Yeni OmniRoute buraxılışlarını yerində quraşdırır: mərhələli quraşdırma, atom dəyişdirmə, uğursuzluqla geri qaytarma. Daha yeni tray buraxılışını da qeyd edir</td></tr>
  <tr><td align="left" nowrap><b>Həkim, qeydlər, tablosuna</b></td><td align="left">Bir kliklə diaqnostika, server qeydləri və port keçidindən idarə paneli</td></tr>
  <tr><td align="left" nowrap><b>Yalnız tray üçün, girişdən başlayın</b></td><td align="left">Dok işarəsi yoxdur; aktiv məkanı izləyir, tam ekran tətbiqləri daxildir; giriş zamanı isteğe bağlı işə salın</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura və ya daha yeni. Ən son buraxılış <b>v0.1.22</b>; <b>1600 + DMG endirmə</b> 16 noyabr 2026-cı il tarixinə olan buraxılışlar arasında. Endirməyə üstünlük verirsiniz? <code>.dmg</code> nı əldə edin <a href="https://github.com/zoispag/omniroute-tray/releases">Buraxılışlar</a>; quruluş ad-hoc imzalanıb, ona görə də bir dəfə <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> işə salın (Homebrew bunu sizin üçün edir).<br/>İcma layihəsi <a href="https://github.com/zoispag">@zoispag</a> (MIT), rəsmi OmniRoute buraxılışı deyil.</sub>

<br/>

## Məxfilik və lokallıq öncə

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Məxfi və lokal yanaşma — OmniRoute-un şlüzü və idarəetmə müstəvisi sizin kompüterinizdə işləyir. Sorğular hər sorğu üçün seçilmiş yuxarı axın provayderinə göndərilir; OmniRoute heç bir hostinq edilmiş sorğu emalı mərhələsi əlavə etmir və telemetriya defolt olaraq deaktivdir. Etimadnamələr AES-256-GCM ilə saxlanılarkən şifrələnir; nəzarət vasitələrinə API açarlarının əhatə dairəsinin müəyyənləşdirilməsi, IP filtrasiyası, sürət limitləri, prompt inyeksiyasından qorunma, yuxarı axın başlıqlarının təmizlənməsi, seçimə bağlı PII redaktəsi, təmizlənmiş xətalar və lokal SQLite audit izi daxildir. OmniRoute MIT lisenziyalıdır və öz serverinizdə yerləşdirilə bilər."/>

<sub>📖 [Avtorizasiya](docs/architecture/AUTHZ_GUIDE.md) · [Qoruyucu tədbirlər](docs/security/GUARDRAILS.md) · [Uyğunluq](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## Tam CLI, MCP və A2A

> OmniRoute **91 üst səviyyəli əmr və əmr qrupuna** (alt əmrlərlə birlikdə 754 əmr), **110 alət və 33 əhatə dairəsinə malik MCP serverinə** və **6 bacarığa malik A2A agentinə** sahibdir. Skriptlər, terminallar və AI agentləri eyni şlüzü idarə edə bilər.

### Sadəcə `start` deyil, həqiqi CLI

```bash
omniroute                 # şlüzü və idarəetmə panelini başladır (port 20128)
omniroute setup           # ilk işə salınma üçün istiqamətləndirilən sehrbaz
omniroute repl            # terminalda interaktiv söhbət (/model /combo /skill /memory)
omniroute chat "hello"    # tək sorğu; həmçinin --file və ya --stdin oxuyur
omniroute doctor          # konfiqurasiyanı, verilənlər bazasını, portları, Node iş vaxtını və yerli asılılıqları yoxlayır
```

Qlobal `--output table|json|jsonl|csv` bayrağı eyni əmrləri skriptlərdə və CI-də istifadə etməyə imkan verir.

### Uzaq rejim: noutbukunuzda CLI, serverdə OmniRoute

Uzaq serverə bir dəfə daxil olun. CLI onu **kontekst** kimi saxlayır və siz dəyişənədək sonrakı əmrləri həmin serverdə icra edir.

```bash
omniroute connect omniroute.example.com          # parolu soruşur, əhatə dairəsi məhdud tokeni kontekst kimi saxlayır
omniroute models                                 # uzaq serverdə icra olunur
omniroute configure codex                        # uzaq modeli seçir, lokal Codex profilini yazır
omniroute tokens create --name ci --scope read   # başqa kompüter üçün daha məhdud token yaradır
omniroute contexts use default                   # lokal serverə qayıdır
```

| Token əhatə dairəsi | <img width="2000" height="0" alt=""> Nəyə imkan verir                                       |
| ------------------- | ------------------------------------------------------------------------------------------- |
| `read`              | Siyahıya alma və yoxlama: modellər, status, jurnallar, istifadə                             |
| `write`             | `read` və əlavə olaraq konfiqurasiya və tətbiq: klient quraşdırması, açarlar, konfiqurasiya |
| `admin`             | `write` və əlavə olaraq idarəetmə: tokenlər, provayderlər, xidmətlər, siyasət               |

Sadə host üçün `http://` və 20128 portu istifadə olunur; server TLS arxasındadırsa, tam `https://` URL-i ötürün. Proses yarada bilən marşrutlar tokenindən asılı olmayaraq yalnız loopback ilə məhdud qalır.
<sub>[Uzaq rejim təlimatı](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Nümunə məlumatlarla omniroute providers list, omniroute combo list və omniroute health işlədən OmniRoute CLI-nin animasiyalı terminal demosu; 91 üst səviyyəli əmr və qrupdan ibarət ticker üzərində: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate və s."/>

</div>

### Agent qoşun

Agent və ya öz kodunuz bu interfeyslərdən hər hansı biri vasitəsilə marşrutlaşdırmanı, provayderləri, kombinasiyaları, keşi, sıxılmanı və yaddaşı idarə edə bilər. HTTP yolları defolt olaraq `http://localhost:20128` ünvanında şlüz tərəfindən təqdim olunur.

| İnterfeys                | Son nöqtə və ya əmr        | Nə üçün istifadə olunur                                                              |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------------------ |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop, Cursor və digər lokal MCP klientləri                                 |
| MCP over Streamable HTTP | `/api/mcp/stream`          | Uzaq MCP klientləri: 110 alət, 33 əhatə dairəsi, hər çağırış audit jurnalına yazılır |
| MCP over SSE             | `/api/mcp/sse`             | Hələ də SSE nəqliyyatından istifadə edən klientlər                                   |
| A2A discovery            | `/.well-known/agent.json`  | Agent Card: digər agentlərə OmniRoute-un nələr edə bildiyini bildirir                |
| A2A execution            | `POST /a2a`                | 6 bacarıq üzrə JSON-RPC 2.0 tapşırıqları, sinxron və ya SSE üzərindən axın şəklində  |
| REST API                 | `/v1/*`                    | OpenAI ilə uyğun çat, Responses, embedding-lər, şəkillər, audio və OCR               |
| Webhooks                 | `/api/webhooks`            | Slack, Discord, Telegram və ya HMAC imzalı istənilən URL-ə hadisələr                 |
| Remote CLI               | `omniroute connect <host>` | Əhatə dairəsi məhdud giriş tokenləri ilə uzaq instansı idarə etmək                   |

Altı A2A bacarığı bunlardır: `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` və `list-capabilities`.

**Qoşulmazdan əvvəl:**

- **HTTP üzərindən MCP deaktiv vəziyyətdə başlayır.** Onu `omniroute mcp enable --transport streamable-http` ilə və ya idarəetmə panelinin Endpoints səhifəsindən aktivləşdirin. Eyni anda yalnız bir HTTP nəqliyyatı aktiv olur: `streamable-http` `/api/mcp/stream`, `sse` isə `/api/mcp/sse` təqdim edir.
- **A2A deaktiv vəziyyətdə başlayır.** Onu idarəetmə panelinin Endpoints səhifəsində aktivləşdirin. Bundan sonra `POST /a2a`, `/v1` ilə eyni API açarı qaydalarına tabe olur.
- **Uzaq MCP üçün uyğun açar tələb olunur.** `/api/mcp/*` defolt olaraq yalnız loopback sorğularına cavab verir. Başqa hostdan bütün alətlər üçün `manage` və ya `admin` olan açar, yaxud ehtiyacınız olan alətlərin əhatə dairələri ilə birlikdə `mcp:connect` olan açar göndərin. `manage`/`admin` olmayan açarlar üçün alət əhatə dairələri həmişə tətbiq edilir.

```bash
# Claude Code-a OmniRoute alətlər dəstini MCP vasitəsilə təqdim edin:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP Server](docs/frameworks/MCP-SERVER.md) · [A2A Server](docs/frameworks/A2A-SERVER.md) · [Agent Protocols](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Route guard tiers](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## 15–95% tokenə qənaət — avtomatik

### Necə işləyir — konveyer, arxitektura və qənaət hesablaması

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute sıxılma konveyeri: təsviri 10 000 tokenlik müştəri sorğusu — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra və OmniGlyph olmaqla 13 kompozisiya edilə bilən mühərrikdən keçərək sənədləşdirilmiş nümunədə provayderə təxminən 1 080 tokenlə çata bilər. Strukturlaşdırılmış məzmun qoruma mühafizəçiləri və hər addım üzrə dəqiqlik yoxlamaları ilə qorunur; açıq şəkildə itkilə işləyən və ya eksperimental rejimlər uyğun məzmunu dəyişdirə bilər."/>

Standart yığılmış kombinasiya `RTK → Caveman` işlədir. Hər ikisi eyni alət/kontekst yükü üzərində işlədikdə qənaət bir-birinin üzərinə yığılır:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Kod blokları, URL-lər, JSON və strukturlaşdırılmış məlumatlar qoruma mühərriki tərəfindən **həmişə qorunur**.

> **Az token kifayət etdiyi halda niyə çox token istifadə edəsiniz?** Hər sorğu OmniRoute-un sıxılma konveyerindən **şəffaf şəkildə** keçir — müştəri tərəfdə heç bir dəyişiklik tələb olunmur. İndi bu, ardıcıllıqla işləyən və hər marşrutlaşdırma kombinasiyası üçün qarışdırılıb uyğunlaşdırıla bilən **13 kompozisiya edilə bilən mühərrikdən ibarət yığındır** — [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) və [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) ideyaları əsasında qurulub.

<a id="engine-stack"></a>

### 13 mühərrikli yığın

Mühərriklər konveyer ardıcıllığı ilə işləyir; hər biri ayrıca aktivləşdirilə və hər kombinasiya üçün konfiqurasiya edilə bilər:

<table>
  <tr><th align="center">#</th><th align="left">Mühərrik</th><th align="left">Gördüyü iş</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Dövrələr arasında təkrarlanan məzmunu silir (məzmun ünvanlı, dövrlərarası)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Böyük blokları götürmə markerlərinin arxasında arxivləşdirir, tələb olunduqda əldə edir</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Boşluqları və şəkil URL-lərini ixtisar edir (gecikməsi az əsas səviyyə)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Ağıllı alət nəticəsi filtrasiyası, deduplikasiya və kəsilmə (əmr məlumatlı)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Shell/patch/search/build nəticələri üçün itkisiz yanaşmanı əsas götürən JSON və məhdud diaqnostik sıxılma (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Vendora daxil edilmiş <b>GCF</b> kodeki vasitəsilə JSON massivlərinin itkisiz cədvəl yığcamlaşdırılması (~30%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Son istifadəçi sorğusuna əsasən ekstraktiv cümlə qiymətləndirilməsi</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Qayda əsaslı nəsr sıxılması (çıxışda ~65–75%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Köhnə dövrlərin xülasələşdirilməsi və tədricən köhnəldilməsi</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX vasitəsilə ML semantik budaması — kod üçün təhlükəsiz, asinxron</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">İstəyə bağlı kiçik model (SLM) səviyyəsi ilə evristik token budaması</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Birbaşa Anthropic kanalında ölçülmüş Claude Fable 5 üçün konteksti şəkil kimi kodlaşdıran eksperimental yanaşma; GPT 5.6 transformerləri provayder təsdiqləri gözlənilənədək uğursuzluqda təhlükəsiz şəkildə dayandırılır. Dörd sıxılma profili (aqressiv — standart, balanslaşdırılmış, kodlaşdırma üçün təhlükəsiz, ötürmə) (ən aqressiv; istəyə bağlı)</td></tr>
</table>

Kod blokları, URL-lər və strukturlaşdırılmış məlumatlar **bayt səviyyəsində həmişə qorunur**. **Bir kliklə tətbiq olunan presetlər** mühərrikləri birləşdirir:

<table>
  <tr><th align="left">Rejim</th><th align="left">Qənaət</th><th align="left"><img width="2000" height="0" alt=""> Ən uyğun istifadə sahəsi</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Həmişə aktiv təhlükəsiz standart</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Gündəlik proqramlaşdırma</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Uzun, alətlərin çox istifadə olunduğu sessiyalar</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Maksimum qənaət</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell/test/build/git çıxışı</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Qarışıq promptlar + alət jurnalları</td></tr>
</table>

**Real nümunə — Standard rejimi:**

> **Əvvəl (69 token):** _"React komponentinizin yenidən render olunmasının səbəbi, çox güman ki, hər render dövründə yeni obyekt istinadı yaratmağınızdır. Sətirdaxili obyekti prop kimi ötürdükdə, React-in səthi müqayisəsi onu hər dəfə fərqli obyekt kimi görür və bu da yenidən render olunmanı işə salır. Obyekti memoizasiya etmək üçün useMemo istifadə etməyinizi tövsiyə edərdim."_
>
> **Sonra (19 token):** _"Hər renderdə yeni obyekt istinadı. Sətirdaxili obyekt prop-u = yeni istinad = yenidən render. useMemo ilə əhatə edin."_
>
> **Eyni cavab. 72% daha az token. Dəqiqlik itkisi sıfırdır.** ✅

**PT-BR nümunəsi — [Troglodita](https://github.com/leninejunior/troglodita) rejimi:**

> **Əvvəl (42 token):** _"Problem ondadır ki, komponent hər render dövründə yeni obyekt referensiyası yaradıldığı üçün yenidən render olunur. `useMemo` istifadə etməyi tövsiyə edərdim."_
>
> **Sonra (12 token):** _"Yenidən render: hər dövrdə yeni ref (inline obyekt yenidən yaradılır). `useMemo` istifadə et."_
>
> **Eyni cavab. Təxminən 70% daha az token. Texniki dəqiqlik qorunub.** ✅

<br/>

### Mühərriklərdən kənar — çıxış üslubları, adaptiv tənzimləyici və hər sorğu üçün idarəetmə

Cavabı formalaşdırın, modelin kontekst pəncərəsini hədəfləyin və ya hər sorğu üçün sıxışdırma planı seçin.

#### Çıxış üslubları

| Üslub                                | <img width="2000" height="0" alt=""> Nə edir                                                   |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Yığcam nəsr                          | Texniki təfərrüatı qoruyaraq doldurucu ifadələri və ehtiyatlı dili azaldır.                    |
| Daha az kod                          | Ən kiçik işlək dəyişikliyi istəyir və mövcud kodu yenidən istifadə edir.                       |
| Atquyruğu (tənbəl senior proqramçı)  | Nəyin yenidən istifadə və ya silinə biləcəyini yoxlayır və kök səbəbin düzəldilməsini istəyir. |
| Məndə ADHD var (fəaliyyət öncəlikli) | Fəaliyyətlə başlayır, addımları nömrələyir və konkret növbəti addımla bitir.                   |
| Yığcam CJK (文言)                    | Yığcam klassik Çin dilindən istifadə edir. `zh` üçün əlçatandır.                               |

Hər üslubun `lite`, `full` və `ultra` intensivlikləri var. Çıxış üslubları reyestrinə giriş əlavə etməklə üslub əlavə edin.

#### Adaptiv kontekst büdcəsi

| Parametr | Seçimlər                                                                                                                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Siyasət  | `reserve-output` (standart) cavab və təhlükəsizlik marjası üçün yer ayırır. `percentage` kontekst pəncərəsinin bir hissəsindən istifadə edir. `absolute` sabit token hədəfi təyin edir.                  |
| Rejim    | `floor` kontekst pəncərəsinə uyğunlaşmaq üçün seçilmiş planı yüksəldə bilər. `replace-autotrigger` büdcədən avtomatik yüksəltmə üçün istifadə edir. `off` token həddi üzrə avtomatik tətikləni saxlayır. |

#### Sıxışdırmanın harada müəyyən edilməsi

| Sıra | <img width="2000" height="0" alt=""> Mənbə                      |
| ---- | --------------------------------------------------------------- |
| 1    | Tanınan `x-omniroute-compression` sorğu başlığı                 |
| 2    | Marşrutlaşdırma kombinasiyasının əvəzləməsi                     |
| 3    | Aktiv adlandırılmış profil                                      |
| 4    | Adaptiv kontekst büdcəsi və ya token həddi üzrə avtomatik tətik |
| 5    | Sıxışdırma panelinin standartı                                  |
| 6    | Heç bir plan tətbiq olunmadıqda söndürülür                      |

Qlobal sıxışdırma açarı bu cədvəldən üstünə malikdir. `X-OmniRoute-Compression` cavab başlığı `<mode>; source=<source>` məlumatını bildirir.

[Sıxışdırma təlimatı](docs/compression/COMPRESSION_GUIDE.md) · [RTK sıxışdırması](docs/compression/RTK_COMPRESSION.md) · [Sıxışdırma mühərrikləri](docs/compression/COMPRESSION_ENGINES.md)

İstəyə bağlı eval harness (`npm run eval:compression`) sabit korpus üzrə cavabın uyğunluğunu və token qənaətini müqayisə edir.

<br/>

<a id="quick-start"></a>

# Sürətli başlanğıc

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute üçün altı addımda sürətli başlanğıc. Node.js 22.x-də 22.22.2 və ya daha sonrakı versiyanı, yaxud 24.x, 25.x və ya 26.x versiyasını yoxlamaq üçün node --version əmrindən istifadə edin. npm install -g omniroute əmrini, sonra isə omniroute əmrini icra edin. http://localhost:20128 ünvanında idarə panelini açın, parol təyin edin və provayderə qoşulun. API Keys bölməsində OmniRoute açarı yaradın və göstərildikdə onu yadda saxlayın. model auto olmaqla /v1/chat/completions ünvanına POST göndərin. GET /v1/models açarınızın hansı resurslara çata bildiyini sadalayır. Kodlaşdırma alətinizə qoşulmaq üçün omniroute configure codex və ya omniroute run claude --model auto əmrini icra edin.">

<sub><code>engines.node</code> aralığı <a href="package.json">package.json</a> faylındandır. İdarə paneli parolu olmadan quraşdırma zamanı provayder əlavə edə bilməzsiniz. Alətin əl ilə quraşdırılması: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI inteqrasiyaları</a>.</sub>

**İlk sorğu**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Açarınızın hansı modellərə çata bildiyini yoxlayın**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Alət üçün əl ilə parametrlər**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Provayder seçimi.** Cari şərtləri və kvotası istifadə ssenarinizə uyğun olanı seçin. Pulsuz səviyyələr qeydiyyat, təsdiq və ya ödəniş üsulu tələb edə bilər. [Pulsuz səviyyələr təlimatını](docs/getting-started/FREE-TIERS-GUIDE.md) nəzərdən keçirin; açarsız əlçatanlığa zəmanət verilmir və `tos: avoid` işarəli provayderlər standart olaraq `auto` seçimindən xaric edilir.

> [!TIP]
> **Quraşdırma xəbərdarlıqları.** `npm warn ERESOLVE` və peer-dependency xəbərdarlıqları [zərərsizdir](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Həyat dövrü qarmaqları bloklanmaqla quraşdırın.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm consumer ağacı SQLite prebuild-ini, platformaya xas wreq binding-ini
> və əlavə ONNX CPU runtime-ını təmin edir. Əgər CLI etimadnamələrini artıq
> sistem keychain-ində saxlayırsınızsa, həmin binding-i açıq şəkildə hazırlamaq
> üçün `omniroute runtime repair --keytar` əmrini icra edin. [npm quraşdırılması ilə bağlı problemlərin aradan qaldırılmasına](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) baxın.
>
> **Gemini Web və digər web-cookie provayderləri.** npm paketi Playwright-ı ehtiva edir,
> lakin onun Chromium binarını ehtiva etmir. İlk web-provayder sorğusunu göndərməzdən əvvəl
> [Playwright Chromium quraşdırılması](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) qeydinə baxın.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Digər quraşdırma üsulları</b><br/>
      Docker, mənbə kodu, pnpm, Arch Linux və masaüstü tətbiqi.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Quraşdırma təlimatı → Quraşdırma üsulları</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker təlimatı</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Nəsə işləmir?</b><br/>
      <code>omniroute doctor</code> verilənlər bazasını və serverin sağlamlıq endpoint-ini yoxlayır.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Problemlərin aradan qaldırılması</a></sub>
    </td>
  </tr>
</table>

**Fərdi başlıqlar göndərə bilməyən klientlər**

OmniRoute həmçinin tokenləşdirilmiş uyğunluq ləqəbləri təqdim edir:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Bunlardan yalnız `Authorization: Bearer ...` əlavə edə bilməyən klientlər üçün istifadə edin. Başlıq autentifikasiyası üstünlük verilən rejim olaraq qalır.

<br/>

<br/>

## Daha çox quraşdırma üsulu — Docker, mənbə kodu, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` ən yüksək **published** stabil SemVer versiyasını izləyir. O, git `main` budağını izləmir. GitOps üçün `:X.Y.Z` versiyasını sabitləyin. [Docker Release Channels](docs/guides/DOCKER_GUIDE.md#release-channels) bölməsinə baxın. Təsvir **`OMNIROUTE_MEMORY_MB=1024`** dəyərini sabit təyin edir. Bu, idarə paneli və yüngül söhbət üçün kifayətdir. **Kodlaşdırma agentləri** (Claude Code, Codex, Grok və s. tərəfindən `POST /v1/responses`) daha böyük V8 heap tələb edir; əks halda iki üst-üstə düşən uzun kontekst zamanı proses təxminən 12 GiB-də `FATAL ERROR` verir. Konteyneri heap ölçüsündən böyük təyin edin (native buferlər V8-dən kənarda yerləşir):

| <img width="2000" height="0" alt=""> İş yükü | Heap (`-e OMNIROUTE_MEMORY_MB`) | Konteyner (`--memory`) |
| -------------------------------------------- | ------------------------------- | ---------------------- |
| İdarə paneli / yüngül söhbət                 | `1024` (standart image dəyəri)  | ≥2 g                   |
| Bir kodlaşdırma agenti                       | `8192`                          | ≥10 g                  |
| İki paralel uzun `/v1/responses` sorğusu     | `10240`–`12288`                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Tam cədvəl: [Docker Guide — runtime RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Docker-un ilkin buraxılış kanalı:** `diegosouzapw/omniroute:next` və
> `diegosouzapw/omniroute:next-web` cari standart `release/v*`
> budağını izləyir. Bu dəyişkən teqlər yalnız buraxılmamış düzəlişləri sınaqdan keçirmək
> üçün nəzərdə tutulub və **production üçün dəstəklənmir**. [Docker Release Channels](docs/guides/DOCKER_GUIDE.md#release-channels) bölməsinə baxın.

**🥟 Bun**

Standart `bun install` və qlobal quraşdırma (`bun install -g omniroute`) Bun runtime aşkarlanması vasitəsilə dəstəklənir:

- **Daxili `bun:sqlite`**: OmniRoute Bun altında işləyərkən Bun-un daxili `bun:sqlite` drayverindən istifadə edir, Node.js-də isə `better-sqlite3` və ya `sql.js`-ə keçir.
- **Dev mühitində Webpack bundler-in avtomatik seçilməsi**: İnkişaf (`bun run dev`) zamanı Bun avtomatik aşkarlanır və native V8 binding uyğunsuzluqlarının qarşısını almaq üçün Turbopack deaktiv edilərək Webpack istifadə olunur. Production build-ləri (`bun run build`) Node-da olduğu kimi `OMNIROUTE_USE_TURBOPACK` parametrini dəqiq izləyir: standart olaraq Turbopack, Webpack ilə build etmək üçün isə `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` bunu `--build-arg` kimi təqdim edir).
- **Bun üçün xüsusi Dockerfile**: Native Bun production yerləşdirmələri üçün çoxmərhələli `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Bun ilə quraşdırın və işə salın
bun install
bun run dev
```

**🛠️ Mənbə kodundan**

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
# Nix flake-lərindən istifadə
nix develop
npm run dev

# Və ya devbox-dan istifadə
devbox run npm run dev
```

📖 [Docker Guide](docs/guides/DOCKER_GUIDE.md) — Compose profilləri, Caddy HTTPS, Cloudflare tunelləri.

**🦭 Podman**

```bash
# 1. Bind-mounted data kataloqunu hazırlayın
mkdir -p data

# 2. Yalnız Linux + lokal rootless Podman üçün (uzaq Podman Machine klientindən heç vaxt istifadə etməyin):
podman unshare chown 1000:1000 ./data

# 3. Runtime ipucunu təyin edin, lokal Compose image-ını build edin və başladın
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS və ya Windows-da Podman uzaq Podman Machine istifadə edir: `podman unshare` əmrini ötürün və [topologiyaya xas data kataloqu təlimatına](contrib/podman/README.md#data-directory-permissions-by-topology) əməl edin.

📖 [Podman Guide](contrib/podman/README.md) — Compose build-ləri, Podman Machine və
Linux/systemd Quadlet quraşdırması.

**Lokal inkişaf**

Mənbə checkout-unda `npm ci`, sonra isə `npm run setup:dev` əmrini icra edin. Quraşdırma əmri nəzərdən keçirilmiş dev alətlərini hazırlayır, native asılılıqları yoxlayır, `.env` faylını yaradır və ya yeniləyir, həmçinin Husky hook-larını quraşdırır. Tətbiqi `npm run dev` ilə başladın.

İdarə paneli olmayan, headless runtime üçün yuxarıdakı Docker `base` profilindən və ya
[Termux təlimatından](docs/guides/TERMUX_GUIDE.md) istifadə edin. CLI və veb idarə paneli
eyni proses tərəfindən bir port üzərindən təqdim olunur, buna görə hazırda yalnız CLI üçün ayrıca paket yoxdur.

<br/>

# OmniRoute iş başında

## Video təlimatlar

İcma yaradıcıları OmniRoute haqqında minlərlə video dərc ediblər. Lazım olanlara uyğun siyahıdan istifadə edin.

### Kiminsə onu qurduğunu izləmək istəyirsinizsə

Son addımlar. Hər bir keçid 2026-11-16 tarixində YouTube-nın oEmbed son nöqtəsi ilə yoxlanılıb.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Əbi · 23-10-2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Yaradan                                                           | Nəyi əhatə edir                                                                 | Nəşr edilmişdir | Snapshotda baxışlar |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------- | ------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Kodu üçün pulsuz LLM APIs ilə OmniRoute quraşdırın və konfiqurasiya edin | 2026-11-04      |              55,951 |
| [Əbi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT və Gemini OmniRoute-ə birləşdirin                                   | 2026-10-23      |               1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Hermes Agentini OmniRoute vasitəsilə işə salın (ərəb dilində)                   | 2026-11-05      |              12,711 |

### Ən çox baxılan videoları istəyirsinizsə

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
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · milreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automates</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> Yaradan                                   | Platforma    | Nəşr edilmişdir | Məlum baxışlar |
| --: | ------------------------------------------------------------------------------ | ------------ | --------------- | -------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                     | Instagram    | 2026-07-18      |      3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                        | Instagram    | 2026-08-05      |      1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                | YouTube      | 2026-08-21      |      1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)             | YouTube      | 2026-07-26      |        785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                    | Instagram    | 2026-07-02      |        692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)   | TikTok       | 2026-08-06      |        685,788 |
|   7 | [milreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok       | 2026-07-29      |        620,400 |
|   8 | [nikotex](https://www.tiktok.com/@nikothetech/video/7671890769665477918)       | TikTok       | 2026-08-09      |        610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                 | YouTube      | 2026-07-22      |        547,609 |
|  10 | [Nick avtomatlaşdırır](https://www.youtube.com/shorts/fZIBK_4fKq8)             | YouTube şort | 2026-07-18      |        426,596 |

Yaradıcı başlıqları və başlıqları özlərinə məxsusdur. Bəziləri OmniRoute zəmanətindən daha çox söz verir; provayder kvotaları və şərtləri həqiqətən nə əldə etdiyinizə qərar verir.

### Nömrələri istəsən

| <img width="2000" height="0" alt=""> Platforması |  Videolar | Məlum baxışlar |
| ------------------------------------------------ | --------: | -------------: |
| YouTube                                          |     2,241 |     15,777,751 |
| Instagram                                        |       620 |     17,429,503 |
| TikTok                                           |       695 |     11,867,295 |
| **Cəmi**                                         | **3,556** | **45,074,549** |

12-06-2026-cı il tarixli fotoşəkil:** 3556 unikal video** (YouTube 2,241 · TikTok 695 · Instagram 620),** 45.074.549 məlum baxış** ,** 2155 kanal və profil** . Dublikatlar kanonik URL ilə birləşdirilir, ən yüksək sayı saxlanılır; baxış sayı olmayan videolar hələ nəzərə alınmır. Toplama vaxtları platformaya görə dəyişir.

### Əgər video çəksən

**OmniRoute haqqında video çəkmisiniz ?** Link ilə [məsələ](https://github.com/cheaper-inference/OmniRoute/issues/new) və ya [müzakirə](https://github.com/cheaper-inference/OmniRoute/discussions) açın və biz onu buraya əlavə edəcəyik.

<br/>

<br/>

<div align="center">

# İcma və Yardım

> Hər şey bir yerdə — baxıcını izləyin, icma ilə söhbət edin və ya bir məsələ açın.

| Kanal                                                   | Harada / necə                                                                                                                 |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — baxıcıya əməl edin                     | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                     |
| 🐙**GitHub** — buraxılışlar və məsləhətlər üçün izləyin | [@diegosouzapw](https://github.com/diegosouzapw)                                                                              |
| 💬 **Discord**                                          | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                        |
| ✈️ **Telegram**                                         | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                        |
| 🟢**WhatsApp — 🌍 Qlobal**                              | [qrupa qoşulun](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                              |
| 🟢**WhatsApp — 🇧🇷 Braziliya**                           | [qrupa daxil olma](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                           |
| 🌍** Veb sayt**                                         | [omniroute.online](https://omniroute.online)                                                                                  |
| 🌍**🌍StHub OmniRoute İcması (pulsuz)**                 | [portal stub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                          |
| 📦** Mənbə kodu**                                       | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                      |
| 🐛** Səhv barədə məlumat verin**                        | [məsələni açın](https://github.com/cheaper-inference/OmniRoute/issues) — əlavə edin `npm run system-info` çıxışı              |
| 🤝** töhfə verin**                                      | [CONTRIBUTING.md](CONTRIBUTING.md) · [Budaqlanma və Buraxılış Modeli](docs/ops/BRANCHING_MODEL.md) · `good first issue` seçin |
| 💚** Layihəni dəstəkləyin**                             | [Ways to support ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                        |

</div>

---

<br/>
<br/>

## Texnoloji yığını

`release/v3.8.55` versiyasında [`package.json`](package.json) faylında bəyan edildiyi kimi, OmniRoute-un qurulduğu texnologiyalar.

<table>
  <tr><th align="left">Təbəqə</th><th align="left">Texnologiya</th></tr>
  <tr><td nowrap><b>İşləmə mühiti</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x üçün 22.22.2-dən başlayaraq və 24.x-dən 26.x-ə qədər). Bun 1.4.2 yalnız bir neçə qurma skriptini işə salmaq və ən yaxşı cəhd əsasında uyğunluq yolu üçün sabitlənib; dəstəklənən işləmə mühiti deyil</td></tr>
  <tr><td nowrap><b>Dil</b></td><td>Tətbiq və axın mühərriki üçün TypeScript 6 (<code>src/</code> və <code>open-sse/</code>); <code>bin/</code> kataloqundakı <code>omniroute</code> CLI-ı ES-modul JavaScript-dir</td></tr>
  <tr><td nowrap><b>Freymvork</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, vendora daxil edilmiş Keak CI UI Kit (<code>packages/ui-kit</code>) ilə</td></tr>
  <tr><td nowrap><b>Verilənlər bazası</b></td><td>better-sqlite3 vasitəsilə WAL jurnallaşdırması ilə SQLite, sürücü üçün ehtiyat zənciri ilə — <code>src/lib/db/</code> daxilində 178 modul, 269 miqrasiya</td></tr>
  <tr><td nowrap><b>Yaddaş</b></td><td>SQLite FTS5 tam mətn axtarışı + tiplənmiş köhnəlmə ilə int8-kvantlaşdırılmış vektor embeddinqləri; əlavə olaraq Qdrant</td></tr>
  <tr><td nowrap><b>Sxemlər</b></td><td>Zod 4 — API müqavilələri və MCP alətlərinin giriş/çıxışlarının yoxlanılması</td></tr>
  <tr><td nowrap><b>Protokollar</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 alət) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 müştəri uyğunluğu ilə</td></tr>
  <tr><td nowrap><b>Axın ötürülməsi</b></td><td>Server tərəfindən göndərilən hadisələr (SSE) + WebSocket körpüsü (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Sıxlaşdırma</b></td><td>RTK, Caveman, LLMLingua-2 (standart olaraq ONNX, TinyBERT), headroom və OmniGlyph daxil olmaqla 15 daxili mühərrik</td></tr>
  <tr><td nowrap><b>Autentifikasiya və təhlükəsizlik</b></td><td>OAuth 2.0 (PKCE) + JWT + API açarları + MCP əhatə dairəli autentifikasiya · əlavə olaraq Entra ID, OIDC və TOTP ilə giriş · saxlanılan məlumatlar üçün AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>Gizlilik</b></td><td>wreq-js — JA3 / JA4 TLS barmaq izi təqlidi, 3 səviyyəli proksi</td></tr>
  <tr><td nowrap><b>Davamlılıq</b></td><td>Təchizatçı üçün circuit breaker, bağlantının soyudulması, modelin bloklanması, eksponensial geri çəkilmə, adaptiv qəbul</td></tr>
  <tr><td nowrap><b>Jurnallaşdırma</b></td><td>pino — sorğu konteksti ilə strukturlaşdırılmış JSON jurnalları</td></tr>
  <tr><td nowrap><b>Test</b></td><td>Node.js test işə salıcısı + Vitest + Playwright — <code>tests/</code> altında 9,500-dən çox test faylı (vahid, inteqrasiya, E2E, təhlükəsizlik, ekosistem)</td></tr>
  <tr><td nowrap><b>Platformalar</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Masaüstü (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) vasitəsilə npm nəşri və buraxılış zamanı Docker Hub imiclərinin yayımlanması</td></tr>
  <tr><td nowrap><b>Bağlantılar</b></td><td><a href="https://omniroute.online">Veb-sayt</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Sənədləşdirmə

Tərcümələrdən kənar [`docs/`](docs/) dakı hər bir Markdown faylı, üstəlik, deponun başqa yerində yaşayan sənədlər (töhfə verən bələdçi, dəyişiklik jurnalı, READMEs paketi, OpenAPI faylı) aşağıda əlaqələndirilir. Axtarıla bilən indeks [`docs/README.md`](docs/README.md) dir. 66 dilə tərcümələr [`docs/i18n/`](docs/i18n/README.md) dilindədir.

| Əgər siz…                                                  | <img width="2000" height="0" alt=""> Əvvəlcə oxuyun         | Sonra gözdən keçirin          |
| ---------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------- |
| OmniRoute üçün yenidir                                     | [Sənədləşdirmə indeksi](docs/README.md)                     | [13 sənəd](#docs-start)       |
| server yerləşdirir və ya işləyir                           | [Docker bələdçisi](docs/guides/DOCKER_GUIDE.md)             | [24 sənəd](#docs-deploy)      |
| sorğuların necə yönləndirilməsinə nəzarət etmək istəyirlər | [Avtomatik Kombo Mühərrik](docs/routing/AUTO-COMBO.md)      | [20 sənəd](#docs-routing)     |
| xərcləmə və kvota izləmək istəyirəm                        | [Xərc və Xərclərin İzlənməsi](docs/guides/COST_TRACKING.md) | [10 sənəd](#docs-usage)       |
| xüsusi bir provayderi birləşdirirlər                       | [Provayder arayışı](docs/reference/PROVIDER_REFERENCE.md)   | [33 sənəd](#docs-providers)   |
| ayələr saxlamaq və ya kontekst əlavə etmək istəyirəm       | [Sıxılma təlimatı](docs/compression/COMPRESSION_GUIDE.md)   | [11 sənəd](#docs-compression) |
| kodlaşdırma alətindən və ya omniroute CLI istifadə edin    | [CLI İnteqrasiyaları](docs/guides/CLI-INTEGRATIONS.md)      | [17 sənəd](#docs-cli)         |
| API qarşı qururlar                                         | [API İstinad](docs/reference/API_REFERENCE.md)              | [17 sənəd](#docs-api)         |
| OmniRoute uzatmaq və ya onun trafikinə baxmaq istəyirəm    | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 sənəd](#docs-extend)      |
| proksilər vasitəsilə yuxarı axını istiqamətləndirin        | [Proksi bələdçi](docs/ops/PROXY_GUIDE.md)                   | [6 sənəd](#docs-network)      |
| təhlükəsizliyi nəzərdən keçirirlər                         | [Təhlükəsizlik Siyasəti](SECURITY.md)                       | [17 sənəd](#docs-security)    |
| kodu anlamaq istəyirəm                                     | [Memarlıq](docs/architecture/ARCHITECTURE.md)               | [10 sənəd](#docs-internals)   |
| töhfə vermək istəyir                                       | [Töhfə vermək](CONTRIBUTING.md)                             | [25 sənəd](#docs-project)     |
| aktiv qeydləri axtarırlar                                  | [Bayraq nişanları](docs/assets/flags/README.md)             | [1 sənəd](#docs-records)      |

<a id="docs-start"></a>

### Əgər siz OmniRoute yenisinizsə

Quraşdırın, ilk provayderi birləşdirin və tablosunu öyrənin. Mövzu:** Başlanır** .

| Sənəd                                                                 | <img width="2000" height="0" alt=""> Nə cavab verir                                                  | Fayl                                       |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Sənədləşdirmə indeksi](docs/README.md)                               | Niyyətə görə qruplaşdırılmış bütün sənədlər dəstinin naviqasiya edilə bilən indeksi                  | `docs/README.md`                           |
| [Sürətli başlanğıc bələdçisi](docs/getting-started/QUICK-START.md)    | Quraşdırın, uyğun provayderi birləşdirin və IDE nı OmniRoute ə yönəldin                              | `docs/getting-started/QUICK-START.md`      |
| [Provayderlər Bələdçisi](docs/getting-started/PROVIDERS-GUIDE.md)     | Provayder nədir və AI modellərini OmniRoute-ə necə qoşmaq olar                                       | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Pulsuz pillələr bələdçisi](docs/getting-started/FREE-TIERS-GUIDE.md) | Provayderin pulsuz girişi necə işləyir və onu necə məsuliyyətlə birləşdirə bilər                     | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Avtomatik Kombo Bələdçisi](docs/getting-started/AUTO-COMBO-GUIDE.md) | OmniRoute hər istəyə görə modeli seçmək imkanı verən başlanğıc giriş                                 | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Veb Kuki Provayderləri](docs/getting-started/WEB-COOKIE-GUIDE.md)    | API açarı əvəzinə mövcud brauzer sessiyanız vasitəsilə AI xidmətindən istifadə edin                  | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Özünə Host Bələdçisi](docs/getting-started/SELF_HOST_GUIDE.md)       | Docker Compose ilə beş dəqiqəlik öz-özünə yerləşdirmə                                                | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [İstifadəçi təlimatı](docs/guides/USER_GUIDE.md)                      | Provayderlər, kombinasiyalar, CLI inteqrasiyası və yerləşdirilməsi                                   | `docs/guides/USER_GUIDE.md`                |
| [Quraşdırma Bələdçisi](docs/guides/SETUP_GUIDE.md)                    | Hər quraşdırma metodu, CLI alətinin konfiqurasiyası, MCP/A2A quraşdırması və vaxt aşımı tənzimləməsi | `docs/guides/SETUP_GUIDE.md`               |
| [Xüsusiyyətlər Qalereyası](docs/guides/FEATURES.md)                   | Hər tablosuna vizual tur                                                                             | `docs/guides/FEATURES.md`                  |
| [Mərtəbələr](docs/guides/TIERS.md)                                    | Provayderlər marşrutlaşdırma üçün üç iqtisadi səviyyəyə necə qruplaşdırılıb                          | `docs/guides/TIERS.md`                     |
| [Problemlərin aradan qaldırılması](docs/guides/TROUBLESHOOTING.md)    | Ümumi problemlər və onların həlli, o cümlədən quraşdırma xəbərdarlıqları                             | `docs/guides/TROUBLESHOOTING.md`           |
| [Silinmə Bələdçisi](docs/guides/UNINSTALL.md)                         | Hər quraşdırma metodu üçün təmiz silmə                                                               | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Əgər siz server yerləşdirirsinizsə və ya işlədirsinizsə

Noutbuk, VPS, konteyner platforması və ya telefonda OmniRoute işə salın və konfiqurasiya edin. Mövzu:** Quraşdırın, yerləşdirin və konfiqurasiya edin** .

| <img width="2000" height="0" alt=""> Sənədi                           | Nə cavab verir                                                                      | Fayl                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker bələdçisi](docs/guides/DOCKER_GUIDE.md)                       | Docker run, Profillər yaradın, Caddy HTTPS, tunellər və şəkil teqləri               | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman bələdçisi](contrib/podman/README.md)                          | Podman tərtib və Quadlet sistem inteqrasiyası, SELinux qeydləri                     | `contrib/podman/README.md`                |
| [Başsız Linux VPS paketi](contrib/vps/README.md)                      | Dərc edilmiş server şəklini iş masası olmadan Linux VPS -də işə salın               | `contrib/vps/README.md`                   |
| [Windows köməkçiləri](contrib/windows/README.md)                      | Windows mənbə yoxlamasından OmniRoute işə salmaq üçün skriptlərə iki dəfə klikləyin | `contrib/windows/README.md`               |
| [VM Yerləşdirmə](docs/ops/VM_DEPLOYMENT_GUIDE.md)                     | VM + nginx + Cloudflare yerləşdirmə, başdan sona                                    | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io Yerləşdirmə](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)             | Davamlı yaddaşla Fly.io-da yerləşdirin                                              | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes Yerləşdirmə](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)     | k3s və k8s üçün üst-üstə düşmələri, üstəlik, Helm diaqramını fərdiləşdirin          | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Başsız rejimi](docs/guides/HEADLESS.md)                              | İdarə paneli olmadan yalnız `/v1/*` proxy-ni işə salın                              | `docs/guides/HEADLESS.md`                 |
| [Electron masa üstü bələdçi](docs/guides/ELECTRON_GUIDE.md)           | Windows, macOS və Linux üçün masaüstü proqramı                                      | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron proqram mənbəyi](electron/README.md)                        | Masa üstü sarğı necə qurulur və qablaşdırılır                                       | `electron/README.md`                      |
| [Termux bələdçisi](docs/guides/TERMUX_GUIDE.md)                       | Android-də OmniRoute başsız server kimi işlədin                                     | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA bələdçisi](docs/guides/PWA_GUIDE.md)                             | İdarə panelini Proqressiv Veb Tətbiqi kimi quraşdırın                               | `docs/guides/PWA_GUIDE.md`                |
| [Yerli Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)           | OmniRoute in Docker ilə Ollama hostda işləyir                                       | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](docs/guides/DOCKER_MODEL_RUNNER.md)             | Yerli provayder kimi Docker Model Runner istifadə edin                              | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Brauzer-giriş konteyneri](docker/vnc-browser/README.md)              | İnteraktiv veb girişinə ehtiyacı olan provayderlər üçün təcrid olunmuş brauzer      | `docker/vnc-browser/README.md`            |
| [Uzaqdan idarəetmə rejimi](docs/guides/REMOTE-MODE.md)                | Genişlənmiş nişanlarla laptop CLI dən uzaqdan OmniRoute idarə edin                  | `docs/guides/REMOTE-MODE.md`              |
| [Tunellər bələdçisi](docs/ops/TUNNELS_GUIDE.md)                       | Yerli serveri tunellər vasitəsilə ictimaiyyətə açıqlayın                            | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis İstehsal Konfiqurasiyası](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Keşlər, yaxınlıq və çox nümunəli quraşdırmalar üçün əlavə Redis                     | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Verilənlər bazası bələdçisi](docs/ops/DATABASE_GUIDE.md)             | Sxem, köçürmələr və verilənlər bazası əməliyyatları                                 | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                          | Başlanğıcda SQLite sürücüsü necə həll olunur                                        | `docs/ops/SQLITE_RUNTIME.md`              |
| [Ətraf Mühit Dəyişənləri](docs/reference/ENVIRONMENT.md)              | Hər bir `.env` dəyişəni və onun standartı                                           | `docs/reference/ENVIRONMENT.md`           |
| [Xüsusiyyət Bayraqları](docs/reference/FEATURE_FLAGS.md)              | İş vaxtı keçidləri və onları necə dəyişdirmək olar                                  | `docs/reference/FEATURE_FLAGS.md`         |
| [İdarəetmə Doğrulaması](docs/guides/MANAGEMENT-AUTH.md)               | İdarəetmə marşrutlarına icazə verə bilən dörd etimadnamə ailəsi                     | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n Bələdçisi](docs/guides/I18N.md)                                 | 67 dil dəstəyi, tərcümə iş axını və RTL                                             | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Əgər sorğuların necə yönləndirilməsinə nəzarət etmək istəyirsinizsə

Kombolar, strategiyalar, geri dönüşlər və üç möhkəmlik mexanizmi. Mövzu:** Marşrutlaşdırma, kombinasiya və möhkəmlik** .

| <img width="2000" height="0" alt=""> Sənədi                                   | Nə cavab verir                                                                         | Fayl                                            |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Avtomatik Kombo Mühərrik](docs/routing/AUTO-COMBO.md)                        | Qiymətləndirmə faktorları, strategiyalar, rejim paketləri və özünü sağaltma            | `docs/routing/AUTO-COMBO.md`                    |
| [Abunə-ilk marşrutlaşdırma](docs/routing/SUBSCRIPTION_LADDER.md)              | Ödənişli bağlantılardan əvvəl plana daxil olan əlaqələrə üstünlük verin                | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                          | Təsdiq edilə bilən pulsuz olmayan hər hansı bir hədəfdən imtina edin                   | `docs/routing/STRICT_ZERO_COST.md`              |
| [Kvota Paylaşma Mühərriki](docs/routing/QUOTA_SHARE.md)                       | Paylaşılan hesabın vaxta əsaslanan kvotasını açarlar arasında bölün                    | `docs/routing/QUOTA_SHARE.md`                   |
| [API açarı əlaqə üstünlükləri](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | Hər bir layihəni geri qaytarmaqla öz əsas hesabına yönləndirin                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Model məruz qalma allow/deny siyahısı](docs/routing/MODEL_EXPOSURE_LIST.md)  | `/v1/models` hansı modelləri reklam edir                                               | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Model İntellekt](docs/routing/MODEL_INTELLIGENCE.md)                         | Marşrutlaşdırma tərəfindən istifadə edilən izdiham mənbəyi ELO keyfiyyət siqnalı       | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Reasoning Routing](docs/routing/REASONING_ROUTING.md)                        | Ehtiyacları əsaslandırmaqla yolu idarə edir                                            | `docs/routing/REASONING_ROUTING.md`             |
| [Müzakirə təkrarı](docs/routing/REASONING_REPLAY.md)                          | Təqib növbələrində bunu tələb edən provayderlərə əsaslandırıcı məzmunu təkrarlayın     | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministik marşrutlaşdırma](docs/routing/DETERMINISTIC_ROUTING.md)        | Özünə ev sahibliyi edən giriş üçün deterministik strategiyalar                         | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Öz-özünə OpenAI girişi](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)            | `/v1/chat/completions` öz OpenAI-a uyğun serverlərinizə yönləndirin                    | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Etibarlı boş dönmələr](docs/routing/EMPTY_TURNS.md)                          | Görünən mətn olmadan köməkçinin necə dönməsi qorunur                                   | `docs/routing/EMPTY_TURNS.md`                   |
| [Xaos rejimi](docs/guides/CHAOS-MODE.md)                                      | Eyni anda bir neçə provayderə bir tapşırığı göndərin                                   | `docs/guides/CHAOS-MODE.md`                     |
| [Düşünən Büdcə](docs/guides/THINKING_BUDGET.md)                               | Provayderlərə gedən yolda müştəri düşüncə və əsaslandırma parametrlərini yenidən yazın | `docs/guides/THINKING_BUDGET.md`                |
| [Dözümlülük Bələdçisi](docs/architecture/RESILIENCE_GUIDE.md)                 | Devre açarı, əlaqənin soyudulması və modelin kilidlənməsi                              | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptiv marşrutlaşdırma](docs/architecture/ADAPTIVE_ROUTING.md)              | Hadisələrin istiqamətləndirilməsi, keyfiyyətli rəy və izahat                           | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Qəbul zolaqları](docs/architecture/admission-lanes.md)                       | İki zolaqlı sistemlər, hər birinin hansı qapıları və harada hesabat verdikləri         | `docs/architecture/admission-lanes.md`          |
| [Marşrutlaşdırma Siyasəti](docs/OMNIROUTE_ROUTING_POLICY.md)                  | Bölmə, sağlamlıq, kvota və gecikmə qaydalarının tətbiq olunduğu sıra                   | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Provayder Failover](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                     | Yenidən cəhd qərarlarından əvvəl uğursuzluqlar necə təsnif edilir                      | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Ayrılmanın ötürülməsi](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                 | Provayder kvotasına qarşı ayırma                                                       | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Xərcləri və kvotaları izləmək istəyirsinizsə

Xərclərin qiymətləndirilməsi, kvota izləmə, komanda büdcələri və pulsuz səviyyəli məlumatlar. Mövzu:** İstifadə, kvota və qiymət** .

| <img width="2000" height="0" alt=""> Sənədi                                    | Nə cavab verir                                                             | Fayl                                       |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ------------------------------------------ |
| [Xərc və Xərclərin İzlənməsi](docs/guides/COST_TRACKING.md)                    | Sorğunun dəyəri necə hesablanır, qeydə alınır və hesabat verilir           | `docs/guides/COST_TRACKING.md`             |
| [İstifadə, Kvota və Xərcləmə](docs/guides/USAGE_QUOTA_GUIDE.md)                | İstifadə analitikası, kvota kartları və açar başına limitlər               | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Komanda Xərcləri Mərkəzləri](docs/guides/TEAM_COST_CENTERS.md)                | Açarları paylaşılan büdcələrlə bir faktura sahibinin altında qruplaşdırın  | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Əsas Şablonlar](docs/guides/KEY-TEMPLATES.md)                                 | API açar parametrlərinin təkrar istifadə oluna bilən, gizli şəkilləri      | `docs/guides/KEY-TEMPLATES.md`             |
| [Keşlənmiş giriş hesabatı](docs/ops/CACHED_INPUT_REPORTING.md)                 | Keş oxunan tokenlər analitikada necə göstərilir                            | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Kvota telemetriyası](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                       | Provayder kvota telemetriyasına qarşı mühasibat uçotu                      | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Pulsuz Səviyyələr və Pulsuz Token Büdcəsi](docs/reference/FREE_TIERS.md)      | Nəşr edilmiş kvota ilə 33 hovuz və pulsuz girişi olan 343 kataloq sırası   | `docs/reference/FREE_TIERS.md`             |
| [Pulsuz Provayder Reytinqləri](docs/guides/FREE_PROVIDER_RANKINGS.md)          | Arena ELO reytinqləri və pulsuz provayderlər üçün real trafik etibarlılığı | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitorinq və Müşahidə Olunabilirlik](docs/ops/MONITORING_GUIDE.md)           | Sağlamlığın son nöqtələri, ölçüləri və qeydləri                            | `docs/ops/MONITORING_GUIDE.md`             |
| [Monitorinq və Xərclər naviqasiyası](docs/architecture/MONITORING_SECTIONS.md) | Monitorinq və xərc səhifələrinin strukturu                                 | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Müəyyən bir provayderi bağlayırsınızsa

Provayder kataloqu və xüsusi quraşdırma ilə təchizatçılar üçün təlimatlar. Mövzu:** Provayderlər** .

| <img width="2000" height="0" alt=""> Sənədi                                                      | Nə cavab verir                                                                           | Fayl                                               |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Provayder arayışı](docs/reference/PROVIDER_REFERENCE.md)                                        | Hər bir qeydiyyatdan keçmiş provayderin yaradılan kataloqu                               | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Silinmiş provayderlər](docs/reference/REMOVED_PROVIDERS.md)                                     | Provayderlər operatorun tələbi ilə çıxarılır                                             | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provayder Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)                          | JSON təhlükəsiz provayder qabiliyyəti manifestidir                                       | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Kodu (OAuth)](docs/providers/CLAUDE_CODE.md)                                             | Claude Code hesabı vasitəsilə Claude modellərinə xidmət edin                             | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Kodu quraşdırma nişanı](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)                       | `claude setup-token` nişanı ilə əlaqə qurun                                              | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                                       | Doğrulanmış claude.ai sessiyası vasitəsilə OpenAI formatlı sorğular                      | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                             | Bridge Codex Responses ChatGPT Web vasitəsilə çevrilir                                   | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web davamlı CDP profili](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)                     | Davamlı Chrome DevTools profilindən yenidən istifadə edin                                | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provayderi](docs/guides/CODEX-APP-SERVER-PROVIDER.md)                          | OpenAI Codex dən OmniRoute vasitəsilə istifadə etməyin iki yolu                          | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                               | Eksperimental Copilot provayderi və onun siyasət xəbərdarlıqları                         | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                          | Microsoft 365 Copilot vasitəsilə OpenAI formatlı sorğular                                | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API açarı və CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                              | IDE seansı olmadan Cursor OmniRoute arxasına qoyun                                       | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker-də Cursor](docs/providers/CURSOR-DOCKER.md)                                              | OmniRoute konteynerdə işləyərkən Cursor provayderinin quraşdırılması                     | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image nəsil](docs/providers/CURSOR_IMAGE.md)                                             | `/v1/images/generations`-də Cursor plan şəkilləri                                        | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker-də Zed](docs/providers/ZED-DOCKER.md)                                                    | OmniRoute konteynerdə işlədiyi zaman Zed hesabının idxalı                                | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                                  | Google One AI (Antigravity) hesablarını birləşdirin                                      | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro quraşdırma](docs/guides/KIRO_SETUP.md)                                                     | Kiro (AWS hosted kodlaşdırma köməkçisi) hesablarını əlavə edin                           | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                                     | AgentRouter Antropik uyğun relay qurun                                                   | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba və Qwen ailələri](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)                     | Alibaba və Qwen provayder ailələri necə bölünür                                          | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                               | ChatPlayground-nın Azure, LMSYS və Perplexity son nöqtələri vasitəsilə marşrutlaşdırın   | `docs/providers/CHATPLAYGROUND.md`                 |
| [Şeytan Yolu](docs/providers/DEMON_ROUTE.md)                                                     | Xarici olaraq yerləşdirilən OpenAI-a uyğun şlüz                                          | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax kodu](docs/providers/MINIMAX_CODE.md)                                                   | Söhbəti idarə olunan MiniMax abunə şluzundan keçirin                                     | `docs/providers/MINIMAX_CODE.md`                   |
| [Replikasiya və Serebrium](docs/providers/REPLICATE-CEREBRIUM.md)                                | Pulsuz LLM kataloqundan söhbət provayderləri əlavə edildi                                | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok OAuth media qurun](docs/providers/grok-cli-media.md)                                       | Grok Build bağlantısı vasitəsilə şəkillər, video və nitq                                 | `docs/providers/grok-cli-media.md`                 |
| [Grok image nəsil](docs/guides/GROK_IMAGES.md)                                                   | `/v1/images/generations`-də Grok şəkilləri                                               | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode şəkil girişi](docs/ops/ZCODE_IMAGES.md)                                                   | ZCode icraçısı üçün yerli şəkil blokları                                                 | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude körpüsü](docs/DEVIN_CLAUDE_BRIDGE.md)                                              | OmniRoute-nin Anthropic son nöqtəsi vasitəsilə real Claude Code işləmə vaxtını işə salın | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal doğma APIs](docs/integrations/FAL_NATIVE.md)                                                | APIs multimodal modelinə qoşulun                                                         | `docs/integrations/FAL_NATIVE.md`                  |
| [Fərdi JSON API qovşaqları](docs/guides/CUSTOM_JSON_API.md)                                      | OpenAI formatında danışmayan JSON son nöqtələrini birləşdirin                            | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Provayderləri CSV və ya JSON-dən idxal edin](docs/providers/CSV-IMPORT.md)                      | Bir fayldan çoxlu API açarı əlaqələri yaradın                                            | `docs/providers/CSV-IMPORT.md`                     |
| [Brauzer Sessiyasının Sinxronizasiyası genişləndirilməsi](docs/guides/SESSION-SYNC-EXTENSION.md) | Veb-provayder seanslarını sinxronlaşdırın                                                | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync genişləndirmə mənbəyi](contrib/session-sync/README.md)                             | Sessiya kukilərini sinxronlaşdıran Chrome genişləndirilməsi və geri dönmə körpüsü        | `contrib/session-sync/README.md`                   |
| [Fərdi modeli təsdiqləyin](docs/guides/MODEL-VALIDATION.md)                                      | model əlavə etməzdən əvvəl `omniroute models test-add`                                   | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Tokenləri saxlamaq və ya kontekst əlavə etmək istəyirsinizsə

Tez sıxılma mühərrikləri, kontekst mənbələri və davamlı yaddaş. Mövzu:** Sıxılma, kontekst və yaddaş** .

| <img width="2000" height="0" alt=""> Sənədi                               | Nə cavab verir                                                               | Fayl                                             |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------ |
| [Sıxılma təlimatı](docs/compression/COMPRESSION_GUIDE.md)                 | Rejimlər, tetikleyiciler və proaktiv sıxılma boru kəməri                     | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Sıxılma Mühərrikləri](docs/compression/COMPRESSION_ENGINES.md)           | Mühərrik müqavilələri, yığılmış boru kəmərləri və dashboard/API/MCP səthləri | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK sıxılma](docs/compression/RTK_COMPRESSION.md)                        | Komanda-çıxış sıxılma, filtrlər və xam-çıxış bərpası                         | `docs/compression/RTK_COMPRESSION.md`            |
| [Sıxılma qaydaları formatı](docs/compression/COMPRESSION_RULES_FORMAT.md) | Caveman və RTK üçün JSON qayda paketi sxemləri                               | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Sıxılma Dil Paketləri](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)   | Dil aşkarlanması və Caveman qayda paketinin müəllifi                         | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Sıxılmanın uzadılması](docs/compression/EXTENDING_COMPRESSION.md)        | Boru kəmərinə öz mühərrikinizi və ya addımınızı əlavə edin                   | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Təqdim edilmiş Kontekst Redaktəsi](docs/compression/CONTEXT_EDITING.md)  | Yalnız Claude kontekstinin idarə edilməsi Anthropic-ya həvalə edilmişdir     | `docs/compression/CONTEXT_EDITING.md`            |
| [Yaddaş](docs/frameworks/MEMORY.md)                                       | FTS5 və vektorlarla davamlı danışıq yaddaşı                                  | `docs/frameworks/MEMORY.md`                      |
| [Yerli Korpus konteksti](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)         | Mətn fayllarının təsdiqlənmiş bir kataloqunu kontekst kimi təqdim edin       | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion konteksti](docs/frameworks/NOTION_CONTEXT.md)                     | Kontekst mənbəyi kimi Notion iş yerindən istifadə edin                       | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian konteksti](docs/frameworks/OBSIDIAN_CONTEXT.md)                 | Kontekst mənbəyi kimi Obsidian kassasından istifadə edin                     | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Əgər kodlaşdırma alətindən və ya omniroute CLI istifadə edirsinizsə

Kodlaşdırma CLIs və redaktorları konfiqurasiya edin və `omniroute` əmrindən istifadə edin. Mövzu:**CLI alətləri və kodlaşdırma agentləri** .

| <img width="2000" height="0" alt=""> Sənədi                                | Nə cavab verir                                                      | Fayl                                          |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------- |
| [CLI İnteqrasiyaları](docs/guides/CLI-INTEGRATIONS.md)                     | hər dəstəklənən alət üçün `setup-*`, `configure` və `run`           | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools arayışı](docs/reference/CLI-TOOLS.md)                           | CLIs və redaktorları kodlaşdırmaq üçün hər alət quraşdırma qeydləri | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Kodu konfiqurasiyası](docs/guides/CLAUDE-CODE-CONFIGURATION.md)    | Yerli və ya uzaq OmniRoute-də Claude Kodunu göstərin                | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI konfiqurasiyası](docs/guides/CODEX-CLI-CONFIGURATION.md)        | Codex CLI arxa tərəf kimi OmniRoute ilə istifadə edin               | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode inteqrasiyası](docs/frameworks/OPENCODE.md)                      | OpenCode OmniRoute-nin kataloqunu necə oxuyur                       | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 plagin](docs/guides/OPENCODE-V2-PLUGIN.md)                    | `@omniroute/opencode-plugin-v2` quraşdırın və konfiqurasiya edin    | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 paketi](@omniroute/opencode-plugin-v2/README.md)       | OpenCode v2 plagini üçün README paketi                              | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin paketi](@omniroute/opencode-plugin/README.md)             | OpenCode v1 plagini üçün README paketi                              | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provayder paketi](@omniroute/opencode-provider/README.md)        | OpenCode üçün köhnə konfiqurasiya generatoru                        | `@omniroute/opencode-provider/README.md`      |
| [OpenCode sessiya şəxsiyyəti](docs/reference/OPENCODE-SESSION-IDENTITY.md) | OpenCode söhbət idləri növbələr arasında necə saxlanılır            | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Kodu Copilot Söhbət (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)      | VS Kodunun yerli Copilot Çat seçicisində OmniRoute modelləri        | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI yoldaşı](docs/guides/CLI-COMPANION.md)                                | CLI üçün yalnız kopyalanan idarə paneli köməkçisi                   | `docs/guides/CLI-COMPANION.md`                |
| [CLI model kataloqu](docs/guides/CLI-MANUAL-MODELS.md)                     | Kataloqu oxuyun və CLI dan manuel model metadatasını idarə edin     | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI başlanğıc müqavilələri](docs/guides/CLI-LAUNCH-CONTRACTS.md)          | CLI id-ləri, işə salma və konfiqurasiya üçün paylaşılan manifest    | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI tüstü testləri](docs/guides/CLI-SMOKE-TESTS.md)                       | Quraşdırılmış kodlaşdırma CLIs üçün izolyasiya edilmiş qoşqu        | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI konfiqurasiyasına baxış](docs/security/CLI-CONFIGURATION.md)          | Konfiqurasiyanın ilkin baxışlarına və yazılarına necə icazə verilir | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI maşın-ID nişanı](docs/security/CLI_TOKEN.md)                          | CLI əmrləri API yerli idarəetməyə necə autentifikasiya edir         | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Əgər siz API qarşı qurursunuzsa

HTTP API, OpenAPI, MCP, A2A, ACP və bulud agentləri. Mövzu:**APIs və agent protokolları** .

| <img width="2000" height="0" alt=""> Sənədi                                        | Nə cavab verir                                                           | Fayl                                       |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------ |
| [API İstinad](docs/reference/API_REFERENCE.md)                                     | İctimai `/v1` səthi və ən çox istifadə edilən idarəetmə son nöqtələri    | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI spesifikasiyası](docs/openapi.yaml)                                       | Maşınla oxuna bilən OpenAPI 3.1 spesifikasiyası                          | `docs/openapi.yaml`                        |
| [OpenAI uyğunluğu](docs/reference/OPENAI_COMPATIBILITY.md)                         | OpenAI formalı müştəri API at `/v1`                                      | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Yerləşdirmə runbook](docs/reference/EMBEDDINGS.md)                                | `POST /v1/embeddings` üçün operator qeydləri                             | `docs/reference/EMBEDDINGS.md`             |
| [Sürətli başlanğıc kodu nümunələri](examples/quickstart/README.md)                 | Python, Node.js, PHP və cURL skriptlərini kopyalayıb yapışdırın          | `examples/quickstart/README.md`            |
| [Relay backend strategiyası](docs/reference/RELAY_BACKEND_STRATEGY.md)             | `/api/v1/relay/chat/completions` üçün üç relay rejimi                    | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Rele problemlərinin aradan qaldırılması](docs/reference/RELAY_TROUBLESHOOTING.md) | Vercel, Deno və Cloudflare relay məsələləri                              | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server Bələdçisi](docs/frameworks/MCP-SERVER.md)                              | Quraşdırma, nəqliyyat və 110 alət arayışı                                | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](open-sse/mcp-server/README.md)                                 | 110 MCP alətləri, IDE konfiqurasiyaları, Python/TS/Go müştəriləri        | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                              | Document-to-Markdown MCP server inteqrasiyası                            | `docs/integrations/MARKITDOWN_MCP.md`      |
| [İnteqrasiya indeksi](docs/integrations/README.md)                                 | OmniRoute ilə inteqrasiya edən xarici xidmətlər və alətlər               | `docs/integrations/README.md`              |
| [A2A Server Bələdçisi](docs/frameworks/A2A-SERVER.md)                              | Agent kartı, tapşırıqlar, bacarıqlar və axın                             | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](src/lib/a2a/README.md)                                         | JSON-RPC 2.0 protokolu, bacarıq və tapşırıqların idarə edilməsi          | `src/lib/a2a/README.md`                    |
| [Agent protokolları təlimatı](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)            | A2A, ACP və ya bulud agentlərindən nə vaxt istifadə edilməlidir          | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                      | Agent Müştəri Protokolu reyestri və CLI işəsalma qurğuları               | `docs/frameworks/ACP.md`                   |
| [Bulud agentləri](docs/frameworks/CLOUD_AGENT.md)                                  | Codex Cloud, Cursor, Devin və Jules ni orkestrləşdirin                   | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                      | IDE agent HTTPS trafikini OmniRoute vasitəsilə yenidən istiqamətləndirin | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Əgər OmniRoute uzatmaq və ya onun trafikinə baxmaq istəyirsinizsə

Pluginlər, bacarıqlar, quraşdırılmış xidmətlər, veb-qancalar, ixraclar və studiyalar. Mövzu:** Genişləndirin və müşahidə edin** .

| <img width="2000" height="0" alt=""> Sənədi                       | Nə cavab verir                                                        | Fayl                                     |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)       | Öz-özünə daxil olan server plaginləri və onları necə quraşdırmaq olar | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin Sistemi](docs/frameworks/PLUGINS.md)                  | `omniroute` CLI `omniroute-cmd-*` plaginləri ilə genişləndirin        | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                       | Plugin API arayışı                                                    | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plagin nümunəsi](examples/plugins/langfuse/README.md)   | Hər yönləndirilmiş tamamlama üçün Langfuse izlərini buraxın           | `examples/plugins/langfuse/README.md`    |
| [Bacarıqlar Çərçivəsi](docs/frameworks/SKILLS.md)                 | Modellər və operatorlar üçün təkrar istifadə edilə bilən imkanlar     | `docs/frameworks/SKILLS.md`              |
| [Agent bacarıqları kataloqu](docs/frameworks/AGENT-SKILLS.md)     | agentlərə OmniRoute istifadə etməyi öyrədən SKILL.md faylları         | `docs/frameworks/AGENT-SKILLS.md`        |
| [Daxili Xidmətlər](docs/frameworks/EMBEDDED-SERVICES.md)          | OmniRoute quraşdıran və nəzarət edən yan avtomobil alətləri           | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router arxa uçları](docs/architecture/ROUTER_BACKENDS.md)        | Doğma, Bifrost, CLIProxy və digər backendlər üçün müqavilə            | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Veb kancalar](docs/frameworks/WEBHOOKS.md)                       | platforma tədbirlərində HTTP webhooks                                 | `docs/frameworks/WEBHOOKS.md`            |
| [Qeydiyyat İxrac](docs/frameworks/LOG-EXPORT.md)                  | Zəng qeydlərinin analitik mağazalara davamlı ixracı                   | `docs/frameworks/LOG-EXPORT.md`          |
| [Qiymətləndirmələr](docs/frameworks/EVALS.md)                     | Benchmark marşrutlaşdırma və model keyfiyyəti                         | `docs/frameworks/EVALS.md`               |
| [Yol müfəttişi](docs/frameworks/TRAFFIC_INSPECTOR.md)             | LLM-dən xəbərdar HTTPS trafik sazlayıcısı                             | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Oyun meydançası studiyası](docs/frameworks/PLAYGROUND_STUDIO.md) | Tablosu oyun meydançası                                               | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Axtarış Alətləri Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md) | Veb axtarışı və provayderləri bir studiyada gətirin                   | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                 | İmzalanmış pulsuz model kataloqu örtüyünə daxil olun                  | `docs/frameworks/RADAR.md`               |
| [Oyunlaşdırma](docs/frameworks/GAMIFICATION.md)                   | Yerli XP, zolaqlar və liderlər lövhələri                              | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Proksilər vasitəsilə yuxarı axını istiqamətləndirirsinizsə

Giden proksilər, proxy hovuzları və çıxış nəzarətləri. Mövzu:** Proksilər və şəbəkə** .

| <img width="2000" height="0" alt=""> Sənədi                            | Nə cavab verir                                      | Fayl                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| [Proksi bələdçi](docs/ops/PROXY_GUIDE.md)                              | yuxarı trafik üçün HTTP, HTTPS və SOCKS5 proksiləri | `docs/ops/PROXY_GUIDE.md`            |
| [Adlı toplu proxy idxalı](docs/ops/PROXY_BULK_IMPORT.md)               | Birdən çox adda proksi yapışdırın                   | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proksi yükü trafiki](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)               | Proksi başına yükləmə və yükləmə sayğacları         | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Yerli proksi-nüvə konfiqurasiyası](docs/routing/PROXY_CORE_CONFIG.md) | Abunəlikdən yerli əsas konfiqurasiya yaradın        | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Pulsuz proksilər API](docs/reference/FREE_PROXIES_API.md)             | Kurasiya edilmiş pulsuz proxy hovuzu və onun API    | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP ailə siyasəti](docs/security/EGRESS_POLICY.md)              | Proksi başına IPv4 və ya IPv6 məcbur edin           | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Təhlükəsizliyi nəzərdən keçirirsinizsə

Doğrulama, qoruyucu barmaqlıqlar, sərtləşdirmə və təchizat zənciri. Mövzu:** Təhlükəsizlik və uyğunluq** .

| <img width="2000" height="0" alt=""> Sənədi                        | Nə cavab verir                                                   | Fayl                                      |
| ------------------------------------------------------------------ | ---------------------------------------------------------------- | ----------------------------------------- |
| [Təhlükəsizlik Siyasəti](SECURITY.md)                              | Zəiflik barədə hesabat və dəstəklənən versiyalar                 | `SECURITY.md`                             |
| [Korkuluklar](docs/security/GUARDRAILS.md)                         | PII, tez enjeksiyon və modallıq qoruyucuları                     | `docs/security/GUARDRAILS.md`             |
| [Nəticə auth duruşu](docs/security/INFERENCE_AUTH_POSTURE.md)      | `/v1/models` və nəticənin son nöqtələri necə bağlanır            | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Avtorizasiya Bələdçisi](docs/architecture/AUTHZ_GUIDE.md)         | Marşrutdan xəbərdar, uğursuz bağlı icazə boru kəməri             | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Marşrut mühafizəsi pillələri](docs/security/ROUTE_GUARD_TIERS.md) | İdarəetmə marşrutları üçün üç qorunma səviyyəsi                  | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Giriş ID SSO](docs/security/ENTRA_SSO.md)                         | müştəri API üçün Microsoft Entra ID tokenləri                    | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                      | Hansı brauzer mənşəli cavabları oxuya bilər                      | `docs/security/CORS.md`                   |
| [Uyğunluq və Audit](docs/security/COMPLIANCE.md)                   | İnzibati və provayder hərəkətləri üçün audit qeydləri            | `docs/security/COMPLIANCE.md`             |
| [Gizli bələdçi](docs/security/STEALTH_GUIDE.md)                    | TLS və başlıq barmaq izi ilə işləmə                              | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY şifrəsini aç](docs/security/MITM-TPROXY-DECRYPT.md)   | Proksi parametrlərinə məhəl qoymayan CLIs üçün şəffaf çəkiliş    | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Qadağa aşkarlanması](docs/security/BAN_DETECTION.md)              | Hesab qadağalarını yuxarı xətalardan aşkar edin                  | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                | Yuxarı agent yönləndiricisində açar sözə əsaslanan məzmun filtri | `docs/security/AGENTROUTER_WAF.md`        |
| [Səhv sanitarizasiya](docs/security/ERROR_SANITIZATION.md)         | Cavablardan yığın izlərini saxlayın                              | `docs/security/ERROR_SANITIZATION.md`     |
| [İctimai etimadnamələr](docs/security/PUBLIC_CREDS.md)             | İctimai yuxarı OAuth dəyərləri necə daxil edilir                 | `docs/security/PUBLIC_CREDS.md`           |
| [Təchizat zənciri](docs/security/SUPPLY_CHAIN.md)                  | Npm və Docker üçün mənşə və bütövlük qapıları                    | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev tapıntıları](docs/security/SOCKET_DEV_FINDINGS.md)     | Təchizat zəncirinin tapıntıları üçün baxıcı attestasiyası        | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS təhlükəsizlik bazası](docs/security/LTS_SECURITY_BASELINE.md) | v3.9.x LTS xətti üçün təhlükəsizlik hazırlığı                    | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Kodu başa düşmək istəyirsinizsə

Sistem necə qurulur və onu necə dəyişdirmək olar. Mövzu:** Memarlıq və daxili** .

| <img width="2000" height="0" alt=""> Sənədi                                    | Nə cavab verir                                                      | Fayl                                                |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------- | --------------------------------------------------- |
| [Memarlıq](docs/architecture/ARCHITECTURE.md)                                  | Sistem arxitekturası, məlumat axını və daxili                       | `docs/architecture/ARCHITECTURE.md`                 |
| [Kod Bazasının Sənədləşdirilməsi](docs/architecture/CODEBASE_DOCUMENTATION.md) | Anbarda mövcud olanların gedişi                                     | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repozitoriya xəritəsi](docs/architecture/REPOSITORY_MAP.md)                   | Kodun hər bir hissəsinin yaşadığı yer                               | `docs/architecture/REPOSITORY_MAP.md`               |
| [açıq memarlıq](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                      | Axın mühərriki iş sahəsi                                            | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Modifikasiya ssenariləri](docs/architecture/MODIFICATION_SCENARIOS.md)        | Ümumi dəyişikliklər üçün addım-addım reseptlər                      | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Dizayn Sistemi](docs/architecture/DESIGN_SYSTEM.md)                           | Vizual şəxsiyyət və satıcı UI dəsti                                 | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Davamlılıq sərhədi ADR](docs/architecture/persistence-backend-boundary.md)    | `src/lib/db/` arxasında Pluggable davamlılıq                        | `docs/architecture/persistence-backend-boundary.md` |
| [Klaster qərarları](docs/architecture/cluster-decisions.md)                    | Opsiyonel yan profillər üçün təklif                                 | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternativlər](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)     | Digər açıq mənbəli marşrutlaşdırıcılarla xüsusiyyətlərin müqayisəsi | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diaqramlar](docs/diagrams/README.md)                                          | Su pərisi mənbələri və ixrac edilən SVGs                            | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Əgər töhfə vermək istəyirsinizsə

Layihəyə iş necə daxil olur və buraxılışlar necə kəsilir. Mövzu:** Töhfə, keyfiyyət və buraxılışlar** .

| <img width="2000" height="0" alt=""> Sənədi                                  | Nə cavab verir                                                             | Fayl                                             |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------ |
| [Töhfə vermək](CONTRIBUTING.md)                                              | İnkişafın qurulması və təlimatları                                         | `CONTRIBUTING.md`                                |
| [Davranış Kodeksi](CODE_OF_CONDUCT.md)                                       | Contributor Covenant                                                       | `CODE_OF_CONDUCT.md`                             |
| [Dəyişikliklər jurnalı](CHANGELOG.md)                                        | Hər versiyanın buraxılış tarixçəsi                                         | `CHANGELOG.md`                                   |
| [Yol xəritəsi](ROADMAP.md)                                                   | v3.9.0 LTS və ondan sonrakı planlaşdırılmış mərhələlər                     | `ROADMAP.md`                                     |
| [Tərtibatçı mühiti](docs/DEVELOPER-ENVIRONMENT.md)                           | İnkişaf zamanı yerli `.env` davranışı və sirləri                           | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Töhfə qızıl yol](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                      | PR üçün ən kiçik etibarlı inkişaf dövrü                                    | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Budaqlanma və Buraxılış Modeli](docs/ops/BRANCHING_MODEL.md)                | PRs hədəfi harada və `main` və teqlər nə deməkdir                          | `docs/ops/BRANCHING_MODEL.md`                    |
| [İş ağacının izolyasiyası](docs/ops/WORKTREE_ISOLATION.md)                   | Hər tapşırıq üçün bir iş ağacı və filial                                   | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Sərt qaydalar](docs/ops/HARD_RULES_DETAIL.md)                               | Layihənin sərt qaydalarının tam mətni və əsaslandırması                    | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Əsas üçün filial mühafizəsi](docs/ops/BRANCH_PROTECTION_MAIN.md)            | Tələb olunan qoruma parametrləri                                           | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni növbəsi](docs/ops/OMNI_QUEUE.md)                                       | Layihənin öz birləşmə növbəsi                                              | `docs/ops/OMNI_QUEUE.md`                         |
| [Qatar qaçış kitabını birləşdirin](docs/ops/MERGE_TRAIN.md)                  | Birləşmə növbəsi və əl ilə birləşmə-qatar proseduru                        | `docs/ops/MERGE_TRAIN.md`                        |
| [Rele inteqrasiya növbəsi](docs/ops/RELAY_INTEGRATION_QUEUE.md)              | Əvvəlcədən qurulmuş inteqrasiyalar üçün qoşulma növbəsi qaydası            | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Keyfiyyətli Qapılar](docs/architecture/QUALITY_GATES.md)                    | Hər CI keyfiyyətli qapısı                                                  | `docs/architecture/QUALITY_GATES.md`             |
| [Keyfiyyət qapısı oyun kitabı](docs/ops/QUALITY_GATE_PLAYBOOK.md)            | Qapı sistemi üçün qiymətləndirmə və təkrarlama təlimatı                    | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Keyfiyyətli sübut müqavilə](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Buraxılış-qəbul hesabatının versiyalı formatı                              | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Əhatə Planı](docs/ops/COVERAGE_PLAN.md)                                     | Test əhatə strategiyası                                                    | `docs/ops/COVERAGE_PLAN.md`                      |
| [Xəbərdarlıqlar qurun](docs/ops/BUILD_WARNINGS.md)                           | Gözlənilən qurma xəbərdarlıqları və Bun problemlərinin aradan qaldırılması | `docs/ops/BUILD_WARNINGS.md`                     |
| [Buraxılış Yoxlama Siyahısı](docs/ops/RELEASE_CHECKLIST.md)                  | Buraxılışdan əvvəl doğrulama addımları                                     | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Buraxılış - Yaşıl](docs/ops/RELEASE_GREEN.md)                               | Növbəni saxlayın və budağı yaşıl buraxın                                   | `docs/ops/RELEASE_GREEN.md`                      |
| [Buraxılış strategiyası](docs/ops/RELEASE_STRATEGY.md)                       | LTS dəmir yolu, kanallar və etiketlər                                      | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                               | v3.8.59-un sonunda baxıcının qərar yoxlama siyahısı                        | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Performans bazası](docs/ops/PERF_BASELINE.md)                               | LTS dəmir yolu üçün təkrarlana bilən performans bazası                     | `docs/ops/PERF_BASELINE.md`                      |
| [Homoloqasiya dəsti](docs/ops/HOMOLOGATION.md)                               | Real mühitin E2E                                                           | `docs/ops/HOMOLOGATION.md`                       |
| [Qaçış qutusu əməliyyatları](docs/ops/RUNNER_BOX.md)                         | Öz-özünə idarə olunan CI runner əməliyyatları                              | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Aktiv qeydləri axtarırsınızsa

`docs/`-da saxlanılan təsvir aktivləri haqqında qeydlər. Mövzu:** İş qeydləri** .

| Sənəd                                           | <img width="2000" height="0" alt=""> Nə cavab verir     | Fayl                          |
| ----------------------------------------------- | ------------------------------------------------------- | ----------------------------- |
| [Bayraq nişanları](docs/assets/flags/README.md) | Dil seçicisi tərəfindən istifadə edilən ölkə bayraqları | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Ən çox ianəçilər

> OmniRoute ehtiraslı açıq mənbə icması tərəfindən formalaşır. Bu şəxslər layihənin keyfiyyətinə, sabitliyinə və əhatə dairəsinə birbaşa təsir edən müstəsna töhfələr vermişlər.** təşəkkür edirəm.**

### Birləşdirilmiş çəkmə sorğuları ilə xarici töhfəçilər

<table>
  <tr><th align="center">Rütbə</th><th align="left">Töhfəçi</th><th align="center">Birləşdirilmiş PRs</th><th align="right">~ Dəyişən xətlər</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pakokartonlar</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>rd özü</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>hartmark</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>sakitlik-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>məqaləc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>çiraq127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>Woodsonl</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Siyahıyaalma 2026-11-16 15:55:12 UTC tarixində <code>release/v3.8.54</code> də aparılıb və sonrakı birləşmələr üçün 2026-11-17 00:12 UTC tarixində yenidən yoxlanılıb. Səhifələnmiş GitHub GraphQL siyahıyaalınması 10,685 birləşdirilmiş PRs ehtiva edir: 4,399 depo sahibi, 249 Dependabot, 6 digər bots/apps və <b>922 fərqli ianəçidən 6,031 xarici PRs</b>. “Dəyişdirilmiş sətirlər” GitHub əlavələri + silinmələridir, bu cədvəldə hesablanmış hər PR üçün 2026-11-17 tarixində oxunur və yaradılan fayllar, kilid faylları, kataloqlar, tərcümələr və sənədlər daxildir; bu chrn deyil, müəllif LOC. Bu cədvəl hesabatındakı 2,716 PRs -dən 46-sı GitHub 500,000 sətirdən yuxarı fərqlənir (məsələn, #13399, tək provayder əlavəsi, 2,347 dəyişdirilmiş faylı siyahıya alır), bu da yuxarıdakı bir neçə cəmi şişirdir. Bağlar birlikdə sıralanır.</sub>

### GitHub atributlu öhdəliklər

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Baş döndərmək</b>
      </a><br/>
      <sub>🥇 429 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Yan Leon</b>
      </a><br/>
      <sub>🏅 137 GitHub atributlu öhdəliklər</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Taruma</b>
      </a><br/>
      <sub>🏅 128 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartunq</b>
      </a><br/>
      <sub>🏅 117 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>sükunət</b>
      </a><br/>
      <sub>🏅 69 GitHub atributlu öhdəliklər</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 GitHub atributlu öhdəliklər</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 GitHub atributlu öhdəliklər</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12: UTC də yenidən yoxlanılıb: <code>release/v3.8.54</code> defolt filialı üçün Contributors API deposu tərəfindən GitHub atributlu öhdəliklər. API 944 şəxsiyyəti qaytardı (430 istifadəçi, 2 bot, 512 anonim); bu cədvəl baxıcını, botları və anonim şəxsiyyətləri istisna edir və rəqabət əlaqələrini saxlayır. O, həm yuxarıdakı birləşmiş PR reytinqindən, həm də aşağıdakı Git-metadata siyahıyaalmasından fərqlidir.</sub>

> 🙏 Bu töhfə verənlərin xüsusiyyətləri, səhv düzəlişləri və infrastruktur təkmilləşdirmələri a** əsas hissəsi** OmniRoute etibarlı və xüsusiyyətlərlə zəngin edən. Hər çəkmə sorğusu, hər test işi və hər i18n tərcümə faylı vacibdir. Açıq mənbə onlar kimi insanlar tərəfindən qurulur.

</div>

---

<br/>

## Sponsorlar

<div align="center">

OmniRoute-u öz cibindən maliyyələşdirən insanlara səmimi təşəkkürümüzü bildiririk — hər bir töhfə layihənin pulsuz, müstəqil və inkişafda qalmasına kömək edir.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktiv aylıq sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktiv aylıq sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktiv birdəfəlik sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktiv birdəfəlik sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Keçmiş aylıq dəstəkçi</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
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
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Keçmiş birdəfəlik dəstəkçi</sub>
    </td>
  </tr>
</table>

<sub>… və məxfi qalmağa üstünlük verən digər şəxslər 💛</sub>

<sub>İctimai GitHub Sponsors məlumatları GitHub Sponsors GraphQL API vasitəsilə 2026-11-17 tarixində yenidən yoxlanılıb: ümumilikdə 17 sponsorluqdan 13-ü ictimaidir (4 aktiv, 9 keçmiş). Yuxarıdakı aktiv etiketləri GitHub-un <code>isActive</code> statusu müəyyən edir; keçmiş ictimai birdəfəlik dəstəkçilərə təşəkkür edilməyə davam olunur, məxfi sponsorlar isə anonim qalır. Ko-fi, Buy Me a Coffee, Liberapay, PIX və kriptovalyuta ianələri ictimai sponsor qeydləri olmadığı üçün siyahıya daxil edilməyib.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Sponsor olun →</a></b> — hər dollar OmniRoute-un pulsuz və müstəqil qalmasına kömək edir.

</div>

<br/>

<div align="center">

## 1,200+ Töhfəçi

</div>

[![Töhfəçilər](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17 tarixində <code>release/v3.8.54</code> commit-i <code>a9539085bd</code> üzrə audit edilib (13,520 commit, tam tarixçə): <b>1,317 normallaşdırılmış real Git identikliyi</b> — 943-ü commit müəllifi kimi (maintainer daxil olmaqla) görünür, 374-ü isə yalnız açıq <code>Co-authored-by</code> treylerlərində qeyd olunub. Siyahıyaalma <code>.mailmap</code>-i tətbiq edir, e-poçt ünvanlarını registrə həssas olmadan müqayisə edir, rəqəmli və adi GitHub noreply ünvanlarını yalnız eyni istifadəçi adını kodlaşdırdıqları halda birləşdirir, 138 bot/agent/xidmət/yer tutucu identikliyini və e-poçt ünvanı olmayan treyler dəyərlərini istisna edir, həmçinin adi e-poçt ünvanlarını yalnız göstərilən adları uyğun gəldiyinə görə birləşdirmir. Əvvəlki rəqəm (<code>1c7135e0fb</code> üzrə 1,074) həmin commit-in 12,041 commit-indən yalnız 7,972-ni ehtiva edən tarixçədə ölçülmüşdü; <code>1c7135e0fb</code>-nin tam tarixçəsində bu metodun yenidən tətbiqi 1,235 nəticəsini verir. Buna görə də həmin vaxtdan artım daha yumşaq metoddan deyil, yeni töhfəçilərdən qaynaqlanır. Yuxarıdakı şəkil GitHub Contributors API-dən (944 identiklik) götürülüb və Git siyahılamasından daha az üz göstərir.</sub>

### Töhfə vermək qaydası

1. Repozitoriyanı fork edin
2. **Aktiv** `release/vX.Y.Z` ucundan ( `main`-dən deyil) branch yaradın — [Branching & Release Model](docs/ops/BRANCHING_MODEL.md) bölməsinə baxın
3. Funksional branch yaradın (`git checkout -b feat/amazing-feature`)
4. Dəyişikliklərinizi commit edin (`git commit -m 'feat: add amazing feature'`)
5. Branch-ə göndərin (`git push origin feat/amazing-feature`)
6. **base = həmin `release/vX.Y.Z` branch-i** olmaqla Pull Request açın

Ətraflı təlimatlar üçün [CONTRIBUTING.md](CONTRIBUTING.md) faylına baxın.

### Yeni versiyanın buraxılması

```bash
# Buraxılış yaradın — npm publish avtomatik icra olunur
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Ulduzlar

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Ulduz tarixçəsi qrafiki" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Təşəkkürlər

OmniRoute nəhənglərin çiyinləri üzərində dayanır. O, **[9router](https://github.com/decolua/9router)** layihəsinin fork-u və Go layihəsi **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)**-nin TypeScript portu kimi başladı — daha sonra isə aşağıda sadalanan hər bir altsistem bu işi bizdən əvvəl həyata keçirmiş açıq mənbəli bir layihədən ilham aldı. Onların hər biri OmniRoute-un konkret bir hissəsini formalaşdırdı. Bu, onların hamısına minnətdarlığımızdır. 🙏

> ⭐ ulduz sayları 16 noyabr 2026-cı ildə GitHub-un REST API-si vasitəsilə yoxlanılıb — gedib bu layihələrə ulduz verin. Saylar konkret tarixə aid dəqiq görüntüdür və təbii olaraq dəyişəcək. GrokBridge həmin tarixdə HTTP 404 qaytardı; ona istinad saxlanılıb.

### Mənşə və gateway

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verib</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Bu fork-un əsaslandığı orijinal layihə — burada multi-modal API-lər və tam TypeScript yenidən yazılması ilə genişləndirilib.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Bu JavaScript / TypeScript portuna ilham verən Go implementasiyası.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Açıq qiymət dataset-i xərc izləmə sinxronizasiyamızı təmin edən və provayderlərin normallaşdırılması modeli marşrutlaşdırmamıza təsir edən AI gateway-i.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT mənbə kodu vendored ChatGPT Web → Codex Responses körpüsünə uyğunlaşdırılıb; buraya brauzer sessiyası, cavab çərçivələndirməsi, istifadə və veb-axtarış adapterləri daxildir.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Nümunələr axın bərpasına, no-thinking alias-larına, ehtiyat veb-axtarışına, sürüşən pəncərə məhdudiyyətlərinə, jurnalların redaktəsinə və gücləndirilmiş başladıcı axınlarına port edilib.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer alət seçimi, çıxış məhdudiyyəti və alət commit nümunələri native Cursor icraedicisinə uyğunlaşdırılıb.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Yeni giriş və refresh-token rotasiyası nümunələri Codex OAuth yenidən autentifikasiyasına port edilib.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code ilə uyğun transformasiya defoltları və billing-header davranışı OmniRoute-un konfiqurasiya əsaslı körpüsündə ümumiləşdirilib.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Onun Grok model uyğunlaşdırmaları, saxta-TypeError Statsig generatoru, sorğu və cihaz defoltları, eləcə də NDJSON cavab prosessoru OmniRoute-un Grok Web icraedicisinə əhəmiyyətli dərəcədə uyğunlaşdırılıb.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged-in arxasındakı əsas transitive kod mənbəyidir; onun model, header, payload, Statsig və prosessor implementasiyaları Grok Web mənşəyində qorunub saxlanılıb.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok payload və cihaz defoltları, Statsig generatoru və TQZHR, eləcə də grok2api-merged vasitəsilə daşınan <code>result.response</code> prosessoru üçün əsas MIT mənbə kodudur.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Proxy-pool layı üçün grok2api-merged tərəfindən istinad edilən transitive mənbədir; OmniRoute bu mənşə qeydinə istinad edir, lakin məhdudlaşdırılmış Grok Web icraedicisində proxy-pool portu olduğunu iddia etmir.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Onun cookie ilə autentifikasiya olunan Grok proxy-si və <code>result.response.token</code> axın nümunəsi OmniRoute-un Grok Web nəqliyyatına ilham verib.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Orijinal Grok Web implementasiyasının HTTP/brauzer upstream dizaynı nəzərdən keçirilib; onun birbaşa HTTP yolu GrokProxy-dən törəyir, buna görə ayrıca kod portu iddia edilmir.</td></tr>
</table>

### Kontekst və token sıxlaşdırılması — mühərriklər

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Viral "çox token istifadə etməkdənsə, niyə az token istifadə edib işi görməyək" layihəsi — onun mağara adamı danışığı fəlsəfəsi standart sıxılma rejimimizi və 30-dan çox doldurucu/kondensasiya qaydasını təmin edir.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Yüksək məhsuldarlıqlı əmr çıxışının sıxılması — RTK mühərrikimizə, JSON filter DSL-inə, xam çıxışın bərpasına və RTK → Caveman ardıcıl pipeline-ına ilham verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Bərpa edilə bilən kontekst sıxılması (SmartCrusher) — <code>headroom</code> mühərrikimizə və <code>ccr</code> bərpa marker nümunəsinə ilham verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Prompt sıxılması üzrə tədqiqat (LLMLingua / LLMLingua-2) — asinxron, kod üçün təhlükəsiz, uğursuzluqda açıq davranan <code>llmlingua</code> mühərrikimizə ilham verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>LLMLingua mühərrikimiz üçün worker-thread backend-i kimi istifadə edilən JS/ONNX portu (MobileBERT / XLM-RoBERTa).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token sıxılması — Braziliya-portuqal qrammatikası üçün uyğunlaşdırılmış pleonazm azaldılması və doldurucuların silinməsi ilə pt-BR dil paketimizi təmin edir.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Viral "tənbəl təcrübəli developerlər" YAGNI-koder bacarığı — <b>less-code</b> Output Style-a ilham verdi: Caveman-ın yığcam nəsrinin çıxış oxu üzrə analoqu olan və _yaradılan_ kodu azaldan, işlək ən kiçik dəyişiklik yönləndirməsi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Onun fəaliyyətə üstünlük verən, ADHD-yə uyğun cavab üslubu beş dildə OmniRoute-un yığcam çıxış üslubuna uyğunlaşdırıldı.</td></tr>
</table>

### Yığcam formatlar, token tədqiqatı və kodu nəzərə alan alətlər

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — onun sütun əsaslı, başlıq və sətirlərdən ibarət modeli cədvəl sıxlaşdırma mərhələmizi formalaşdırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Onun yığcam qraf formatı və ümumi profil dizaynı OmniRoute-un cədvəl sıxlaşdırmasına və Headroom kodek formatına istiqamət verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT TypeScript implementasiyası Headroom-un ümumi profil kodeki kimi birbaşa vendora daxil edildi və genişləndirildi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite keşi və sessiya üzrə kontekst deltası — <code>session-dedup</code> mühərrikimizə ilham verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash çıxışının sıxlaşdırılması və MCP profilləri — sıxılmadan imtina intizamımıza və MCP alət manifestinin azaldılmasına ilham verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Məzmunu nəzərə alan, hər fayl növü üzrə uğursuzluqdan xəbərdar çıxış sıxılması — növ üzrə yönləndirməmizi və minimum qazanc olduqda ötürməni təsdiqlədi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Xəyal tokenlərini tapın" — onun kənara yükləmə və bərpa edilə bilən handle nümunəsi CCR kənara yükləmə yanaşmamıza istiqamət verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Sessiya qrafı və gedişlərarası sətir deduplikasiyası üzrə plan sessiya deduplikasiyası dizaynımıza istiqamət verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust sütun əsaslı JSON, məzmun ünvanlı bərpa və mesajlararası deduplikasiya — <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> mühərrik dizaynımızı və keş baxımından sabit "sıxılmış forma mövqedən asılı deyil" invariantını təsdiqlədi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP alət sxeminin/təsvirinin sıxılması — MCP alət manifestinin kardinalitetinin azaldılmasına istiqamət verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider üslubunda repo-xəritəsi sıralaması — repo-xəritəsi / bərpa sıralaması araşdırmamıza istiqamət verdi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP üzərindən deklarativ shell çıxışının azaldılması — deklarativ bash çıxışı sıxlaşdırmamızı təsdiqlədi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API alətlər dəsti — sətir, template və regex literallarını qoruyan parser əsaslı şərh silmə mexanizmimizə ilham verdi.</td></tr>
</table>

### Yaddaş və RAG

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Universal yaddaş qatı — onun proksi-yazma/oxuma-sərhədi modeli yaddaş arxitekturamızı formalaşdırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Çoxsəviyyəli yaddaşa malik vəziyyətli agentlər — Context Control & Recovery (CCR) çoxsəviyyəli modelimizi ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>16 təkrarlanan RAG/LLM uğursuzluq rejimindən ibarət ProblemMap taksonomiyası — problemlərin aradan qaldırılması təlimatımızdakı ortaq terminologiya.</td></tr>
</table>

### Trafikin yoxlanması, MITM və şəffaf proksi

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Kodlaşdırma köməkçisi ↔ LLM trafikinə MITM müdaxiləsi və təhlili ilkin Traffic Inspector tələblərini formalaşdırdı. Əvvəllər əldə edilmiş dörd modul — SSE birləşdirməsi, söhbətin normallaşdırılması, məxfi məlumatların maskalanması və başlıqların sanitarlaşdırılması — ictimai protokol standartlarına əsaslanan müstəqil, təmiz otaq tətbiqləri ilə əvəz edilib. İki host-keçid səthi (<code>passthrough.ts</code> və <code>_internal/bypass.cjs</code>) OmniRoute-a məxsus daxili tətbiqlər olaraq ayrıca təsnif edilir; onlar həmin əvəzləmənin bir hissəsi kimi yenidən yazılmayıb.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Proses üzrə şəffaf proksi marşrutlaşdırması — qəzaya davamlı MITM sökülməsini, soketlərin boş qalma vaxtı limitlərini, <code>/proc</code> proses aidiyyətini və TPROXY tutmasını ilhamlandırdı.</td></tr>
</table>

### Model məlumatları, müşahidəolunma və UI

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI modellərinin spesifikasiyaları, qiymətləri və imkanlarından ibarət açıq verilənlər bazası — model kataloqumuza yerli şəkildə sinxronlaşdırılır.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Real vaxt rejimində işləyən Compression Studio və Combo/Routing Studio-nu təmin edən düyün əsaslı qraf kitabxanası.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio-nun canlı iş axını-qraf vizuallaşdırması Studiyalarımızın real vaxt rejimində kaskad görünüşünü ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Onun trace → span → generation müşahidəolunma modeli Compression Studio waterfall görünüşümüzü formalaşdırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio servis-mesh müşahidəolunması — Routing/Combo Studio-da dövrə kəsici nişanlarımızı və xəta-kənarı vizuallarımızı ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>İdarə panelimizdə provayder ikonlarını göstərən AI/LLM brend loqoları.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README dil seçicisində istifadə olunan MIT lisenziyalı SVG bayraqlarını təmin edir.</td></tr>
</table>

### Təhlükəsizlik

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Təhlükəsizliyi standart olaraq təmin edən, təhlükəsizlik seçimlərimizə istiqamət verən kitabxanaların seçilmiş siyahısı (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Tamamlayıcı alətlər

<table>
  <tr><th align="left">Layihə</th><th align="center">⭐</th><th align="left">OmniRoute-a necə ilham verdi</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Sorğaların deduplikasiyasını, fövqəladə hallarda sıfır xərcli ehtiyat variantını, plaginləşdirilə bilən Auto-Combo strategiyalarını və çoxdilli məqsəd təsnifatını ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Onun hesabdan xəbərdar model yenidən xəritələndirməsi, icra olunan fayl yolunun yoxlanılması və plan etiketi davranışı OmniRoute-un Antigravity icra mühitini formalaşdırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Onun yığcam kvota-sıfırlama geri sayım formatı OmniRoute-dakı müvafiq provayder limiti göstəricisini ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Onun ACP inteqrasiyaları OmniRoute-un quraşdırılmış CLI agentlərini avtomatik aşkarlamasını ilhamlandırdı.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build kvota səthini müəyyənləşdirdi; OmniRoute daha sonra canlı wire formatını müstəqil şəkildə yoxladı və düzəltdi.</td></tr>
</table>

## Lisenziya

MIT lisenziyası — ətraflı məlumat üçün [LICENSE](LICENSE) faylına baxın.

---

<div align="center">

**[⬆ Yuxarı qayıt](#omniroute--the-free-ai-gateway)** · Açıq mənbəli süni intellekt icması üçün ❤️ ilə hazırlanıb.

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> tərəfindən yaradılıb · OmniRoute v3.8.56 · Node ≥22.22.2 · MIT lisenziyası · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- İcma sual-cavabları üçün GitHub Discussions aktivləşdirilib -->

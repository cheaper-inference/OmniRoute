# README (한국어)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — 무료 AI 게이트웨이

**[Diego Souza](https://github.com/diegosouzapw)가 제작**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — 코딩을 멈추지 마세요. 모든 AI 도구 → 541개 제공업체 — 140개 이상이 무료 혜택 제공 — 를 하나의 엔드포인트로 연결합니다. Claude Code, Codex, Cursor, Cline, Copilot 및 Antigravity를 자동 폴백을 지원하는 무료 Claude / GPT / Gemini로 연결합니다. RTK + Caveman 스택 압축으로 토큰을 15–95% 절약(~89% 평균)하여 한도에 도달하지 않습니다. 541개 AI 제공업체 · 140개 이상이 무료 혜택 제공 · 22개 라우팅 전략 · $0부터 시작. 카탈로그의 모든 행을 합산하면 월 ~11.8B 무료 토큰, 종료된 혜택 포함"/>

<br/>

**월 ~11.8B\* 무료 토큰. 541개 제공업체, 78개는 무료 액세스 제공. 311개의 고유 무료 모델.**

OmniRoute는 수십 개 AI 제공업체의 무료 티어를 단일 `/v1` API 뒤에서 제공하며, 유료 키와 사용자 지정 OpenAI 호환 또는 Anthropic 엔드포인트도 함께 사용할 수 있습니다. 각 요청에 대한 라우트를 선택하고, 한 제공업체가 한도에 도달하면 다음 제공업체로 이동합니다. 모든 할당량을 추적하므로 남은 양을 확인할 수 있으며, 프롬프트 압축으로 각 할당량을 더 오래 사용할 수 있습니다. 이 모든 기능은 무료이며 오픈 소스입니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute 대시보드" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute 동영상 보기" width="820"/>
</a>

[![npm 버전](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![월간 npm 다운로드 수](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker 풀 수](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![최신 릴리스](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![릴리스 자산 다운로드 수](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![별](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![라이선스: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm으로 OmniRoute 설치"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker로 OmniRoute 실행"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS용 OmniRoute 다운로드"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows용 OmniRoute 다운로드"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux용 OmniRoute 다운로드"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## 타사 무료 요금제 전체에서 월 약 11.8B\*개의 무료 토큰

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute 무료 티어 예산 카드. 카탈로그의 모든 행을 합산하면 월 ~11.8B 무료 토큰, 종료된 혜택 포함; 공유 할당량을 한 번씩만 계산하면 월 ~135M. 일회성 가입 크레딧을 포함하면 첫 달 최대 ~266M. 게시된 할당량이 있는 34개 풀과 무료 액세스를 제공하는 369개 카탈로그 행을 하나의 엔드포인트 뒤에서 사용할 수 있으며, 카탈로그는 2026-12-16에 감사되었습니다. 막대는 실제 수치가 어디에서 나오는지 보여주며, 풀마다 하나의 세그먼트로 표시됩니다. 가입 크레딧과 토큰 상한이 없는 무료 제공업체는 별도로 표시하며 수치에 절대 합산하지 않습니다. /dashboard/free-tiers에서 실시간 사용량 및 잔여 토큰을 확인할 수 있습니다."/>

</div>

> **여기의 모든 것은 무료입니다. 실시간 카탈로그는 GitHub star 하나를 요청합니다. 다른 카탈로그는 실시간 데이터 액세스에 연 US$ 19부터 평생 액세스에 US$ 49까지 요금을 부과합니다.**
> <br/>
> <br/> **자신의 제공업체 계정을 사용하세요.** 이는 OmniRoute가 제공하는 토큰이 아니라 서드파티 무료 티어입니다. 가입하고, 제공업체가 요구하는 경우 인증 정보를 발급받은 다음, 사용할 수 있는 계정을 연결하세요. 각 제공업체가 자체 한도, 이용 가능 여부 및 약관을 정합니다.
> 실시간 `/dashboard/free-tiers` 페이지의 애니메이션 요약입니다. 각 수치의 계산 방법: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>카탈로그는 2026-12-16에 마지막으로 감사되었습니다. 수치는 양방향으로 변동합니다. 제공업체가 무료 티어를 종료하면 실제 수치는 낮아집니다. 새로운 제공업체가 추가되면 수치는 높아집니다. 반올림하여 부풀린 최상의 경우가 아니라 카탈로그가 계산한 결과를 게시합니다.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67개 언어 지원</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="영어 (en)" title="영어 (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="포르투갈어 — 브라질 (pt-BR)" title="포르투갈어 — 브라질 (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="포르투갈어 (pt)" title="포르투갈어 (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="스페인어 (es)" title="스페인어 (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="프랑스어 (fr)" title="프랑스어 (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="이탈리아어 (it)" title="이탈리아어 (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="독일어 (de)" title="독일어 (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="네덜란드어 (nl)" title="네덜란드어 (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="러시아어 (ru)" title="러시아어 (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="우크라이나어 (uk-UA)" title="우크라이나어 (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="폴란드어 (pl)" title="폴란드어 (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="체코어 (cs)" title="체코어 (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="슬로바키아어 (sk)" title="슬로바키아어 (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="루마니아어 (ro)" title="루마니아어 (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="헝가리어 (hu)" title="헝가리어 (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="불가리아어 (bg)" title="불가리아어 (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="덴마크어 (da)" title="덴마크어 (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="핀란드어 (fi)" title="핀란드어 (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="노르웨이어 (no)" title="노르웨이어 (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="스웨덴어 (sv)" title="스웨덴어 (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="중국어 — 간체 (zh-CN)" title="중국어 — 간체 (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="중국어 — 번체 (zh-TW)" title="중국어 — 번체 (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="일본어 (ja)" title="일본어 (ja)"></a>
  <a href="README.md"><img src="../../assets/flags/kr.svg" width="30" alt="한국어 (ko)" title="한국어 (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="태국어 (th)" title="태국어 (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="베트남어 (vi)" title="베트남어 (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="인도네시아어 (id)" title="인도네시아어 (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="말레이어 (ms)" title="말레이어 (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="필리핀어 (phi)" title="필리핀어 (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="힌디어 (hi)" title="힌디어 (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="구자라트어 (gu)" title="구자라트어 (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="마라티어 (mr)" title="마라티어 (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="타밀어 (ta)" title="타밀어 (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="텔루구어 (te)" title="텔루구어 (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="벵골어 (bn)" title="벵골어 (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="우르두어 (ur)" title="우르두어 (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="페르시아어 (fa)" title="페르시아어 (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="아랍어 (ar)" title="아랍어 (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="히브리어 (he)" title="히브리어 (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="튀르키예어 (tr)" title="튀르키예어 (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="아제르바이잔어 (az)" title="아제르바이잔어 (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="스와힐리어 (sw)" title="스와힐리어 (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="그리스어 (el)" title="그리스어 (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="크로아티아어 (hr)" title="크로아티아어 (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="세르비아어 (sr)" title="세르비아어 (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="리투아니아어 (lt)" title="리투아니아어 (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="에스토니아어 (et)" title="에스토니아어 (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="라트비아어 (lv)" title="라트비아어 (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="슬로베니아어 (sl)" title="슬로베니아어 (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="몰타어 (mt)" title="몰타어 (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="아일랜드어 (ga)" title="아일랜드어 (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="칸나다어 (kn)" title="칸나다어 (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="말라얄람어 (ml)" title="말라얄람어 (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="오디아어 (or)" title="오디아어 (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="펀자브어 (pa)" title="펀자브어 (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="네팔어 (ne)" title="네팔어 (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="싱할라어 (si)" title="싱할라어 (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="버마어 (my)" title="버마어 (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="크메르어 (km)" title="크메르어 (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="하우사어 (ha)" title="하우사어 (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="요루바어 (yo)" title="요루바어 (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="이그보어 (ig)" title="이그보어 (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="암하라어 (am)" title="암하라어 (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="우즈베크어 (uz)" title="우즈베크어 (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="조지아어 (ka)" title="조지아어 (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="아르메니아어 (hy)" title="아르메니아어 (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="보스니아어 (bs)" title="보스니아어 (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### 커뮤니티 참여

**👋 유지 관리자 팔로우 — 새로운 제공업체, 릴리스 및 팁을 가장 먼저 확인하세요:**

[![LinkedIn에서 Diego 팔로우](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![GitHub에서 @diegosouzapw 팔로우](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![웹사이트](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**질문, 제공업체 팁, 로드맵 및 지원 → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Official Channel](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![별](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![별 기록 순위](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub 순위](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![오픈 소스 LLM 게이트웨이](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="GitHub 별을 기준으로 선정한 상위 5개 오픈 소스 LLM 게이트웨이의 OmniRoute 별 순위입니다. OmniRoute만 이름이 표시됩니다. GitHub API에서 매일 업데이트됩니다."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## 게이트웨이는 계속 성장합니다

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute 릴리스 레일. 준비 기간: v3.8.50~v3.8.53 (레지스트리, 분해, 헤드리스 모드) 및 v3.8.54 (릴리스 인프라, 마지막 준비 릴리스). 검증 기간: 개선 사항이 계속 반영되는 가운데 수정 사항을 우선 적용합니다. v3.8.55 특성화 테스트 및 경계 조건, v3.8.56 카나리 및 성능 기준선, v3.8.57 보안 및 규정 준수 점검, v3.8.58 3.9.0 릴리스의 드라이 런, v3.8.59 최종 동결 및 GO/NO-GO. 이후 v3.9.0 LTS: stable/v3 라인이 되며, v4는 develop에서 시작됩니다. v3.8.60은 없습니다."/>

<p align="center"><b><a href="../../../ROADMAP.md">로드맵</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">릴리스 전략</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO 체크리스트</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS 지원 기간</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## 설치하고, 제공자를 연결한 다음 하나의 엔드포인트로 라우팅하세요

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute를 사용하는 네 단계. npm install -g omniroute로 설치하고, omniroute를 실행한 다음, 대시보드에서 제공자를 연결하고 API 키를 생성하고, model auto를 사용해 http://localhost:20128/v1을 호출합니다."/>

```bash
# 제공자를 연결한 후 대시보드 → API 키에서 OmniRoute 키를 생성합니다:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto`에는 적합한 라우트가 필요합니다. 새로 설치한 환경에는 적합한 키리스 대상이 없을 수 있으며, 키리스 제공자는 타사 클라이언트를 거부할 수 있습니다. Kiro를 포함해 `tos: avoid`로 표시된 제공자는 기본적으로 자동 라우팅에서 제외되며, 계정을 연결해도 이 설정은 재정의되지 않습니다. 제공자를 선택하기 전에 [무료 티어 가이드](docs/getting-started/FREE-TIERS-GUIDE.md)를 참조하세요.</sub>

<sub>**Python, Node.js, PHP 및 cURL**용 복사-붙여넣기 빠른 시작 스크립트: [`examples/quickstart/`](../../../examples/quickstart/). 단계별 버전: [빠른 시작](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# 약속

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="약속 — 하나의 엔드포인트와 541개의 제공자. 다른 정상 대상이 사용 가능한 동안 자동 폴백이 라우팅을 유지합니다. 여섯 가지 핵심 요소: 541개 제공자에 걸친 복원력 있는 폴백 · 적합한 워크로드에서 최대 95% 토큰 절감 · 무료 혜택을 제공하는 140개 이상의 제공자와 무료로 영구 사용 가능한 59개의 반복/키리스 제공자를 통해 $0로 시작 · 하나의 구성으로 39개의 CLI/에이전트 통합 · /v1에서 OpenAI, Claude, Gemini 및 Responses API 호환 · 회로 차단기, TLS 스텔스, MCP 129개 도구, A2A, 메모리, 가드레일, 평가, 9,500개 이상의 추적 테스트 파일에 걸친 65,000개 이상의 정적 테스트 선언을 포함한 프로덕션 제어 기능."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# OmniRoute를 사용해야 하는 이유

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="OmniRoute를 사용해야 하는 이유 — 10개의 대시보드, 만료된 API 키, 예상치 못한 요금에 더 이상 매달리지 마세요. 매일 겪는 10가지 문제와 해결책: 사용하지 않아 만료되는 할당량 → 구독 최대 활용; 코딩 중 발생하는 속도 제한 → 4단계 자동 폴백(구독 → API → 저가 → 무료); 토큰을 소모하는 도구 출력 → RTK + Caveman 압축(15–95%); 비싼 API → 입력 토큰 가격이 더 낮은 경로를 우선 시도하는 비용 최적화 라우팅; 도구마다 별도의 설정 필요 → 하나의 엔드포인트, 하나의 대시보드; AI 차단 → 3단계 프록시 + TLS 스텔스; 만료된 키 → 3계층 복원력(회로 차단기, 키 쿨다운, 모델 차단); 하나의 구독을 팀에서 공유 → 공정 할당량을 지원하는 키 풀; 다른 사람의 클라우드를 거치는 프롬프트 → AES-256-GCM으로 암호화된 키를 사용하는 로컬 우선 방식; 지출 가시성 부족 → 실시간 분석(사용량, 할당량, 절감액, p95 지연 시간)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute 요청 흐름: IDE 또는 CLI(Claude Code, Cursor, Cline…)가 하나의 로컬 엔드포인트(http://localhost:20128/v1)를 호출합니다. OmniRoute 스마트 라우터(RTK + Caveman 압축, 22가지 라우팅 전략, 회로 차단기, TLS 스텔스, MCP, A2A, 가드레일)는 적합하고 정상 상태인 대상이 남아 있는 동안 4개 제공자 티어에 걸쳐 폴백할 수 있습니다 — 티어 1 구독, 티어 2 API 키, 티어 3 저가, 티어 4 무료."/>

</div>

<br/>

## 사용 가능

이 README의 모든 섹션은 원하는 작업을 기준으로 그룹화되어 있습니다.

| 목표                   | 섹션                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **시작하기**           | [설치, 연결, 첫 번째 요청](#install-connect-a-provider-then-route-through-one-endpoint) · [빠른 시작](#quick-start) · [추가 설치 방법](#more-install-methods--docker-source-pnpm-arch) · [무료 티어 토큰 예산](#free-tokens) · [언어](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **이해하기**           | [약속](#the-promise) · [왜 OmniRoute인가요?](#why-omniroute) · [OmniRoute를 차별화하는 요소](#what-sets-omniroute-apart) · [게이트웨이는 계속 성장합니다](#the-gateway-keeps-growing) · [새로운 기능](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **라우팅**             | [조합](#combos-the-flagship) · [구성 없이 `auto` 사용](#zero-config-just-use-auto) · [22가지 라우팅 전략](#routing-strategies) · [복원력 계층](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **프로바이더 및 도구** | [AI 프로바이더](#ai-providers) · [모든 주요 연구소](#every-major-lab--through-one-endpoint) · [매일 또는 매월 무료](#free-every-day-or-month) · [체험판 및 가입 크레딧](#trial-and-signup-credits) · [호환되는 CLI 및 코딩 에이전트](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **실행**               | [OmniRoute가 실행되는 위치](#where-omniroute-runs) · [VS Code용 OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS용 OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [비공개 및 로컬 우선](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **CLI 및 프로토콜**    | [전체 CLI, MCP 및 A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [원격 모드](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [에이전트 연결](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **토큰 절약**          | [압축 개요](#save-1595-tokens--automatically) · [작동 방식](#how-it-works--pipeline-architecture--savings-math) · [13개 엔진 스택](#engine-stack) · [출력 스타일 및 요청별 제어](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **확인하기**           | [OmniRoute 실제 사용](#omniroute-in-action) · [동영상 가이드](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **참조**               | [기술 스택](#tech-stack) · [문서](#documentation) · [신규 사용자](#if-you-are-new-to-omniroute) · [운영자](#if-you-are-deploying-or-operating-a-server) · [라우팅 문서](#if-you-want-to-control-how-requests-are-routed) · [지출 및 할당량](#if-you-want-to-track-spend-and-quota) · [제공자 가이드](#if-you-are-connecting-a-specific-provider) · [토큰 및 컨텍스트](#if-you-want-to-save-tokens-or-add-context) · [코딩 도구 및 CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [확장 및 트래픽](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [업스트림 프록시](#if-you-route-upstream-traffic-through-proxies) · [보안 검토](#if-you-are-reviewing-security) · [코드](#if-you-want-to-understand-the-code) · [기여](#if-you-want-to-contribute) · [에셋 참고 사항](#if-you-are-looking-for-asset-notes) |
| **커뮤니티**           | [커뮤니티 및 도움말](#community--help) · [커뮤니티 참여](#join-the-community) · [주요 기여자](#top-contributors) · [병합된 pull request 기준](#external-contributors-by-merged-pull-requests) · [GitHub에 기여자로 표시된 커밋 기준](#github-attributed-commits) · [모든 기여자](#1200-contributors) · [기여 방법](#how-to-contribute) · [새 버전 릴리스](#releasing-a-new-version) · [Star](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **지원 및 크레딧**     | [OmniRoute 지원](#support-omniroute) · [후원자](#sponsors) · [오픈 소스 친구들](#supported-by-our-open-source-friends) · [라이선스](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **감사의 말**          | [개요](#acknowledgments) · [계보 및 게이트웨이](#lineage--gateway) · [압축 엔진](#context--token-compression--engines) · [압축 형식 및 코드 인식 도구](#compact-formats-token-research--code-aware-tooling) · [메모리 및 RAG](#memory--rag) · [트래픽 검사 및 MITM](#traffic-inspection-mitm--transparent-proxy) · [모델 데이터, 관측 가능성 및 UI](#model-data-observability--ui) · [보안](#security) · [보완 도구](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                  |

<br/>

<a id="combos-the-flagship"></a>

## 콤보: 대표 기능

1. **`auto`로 시작하세요.** OpenAI 호환 클라이언트에서 모델을 설정하세요. OmniRoute는 연결된 제공자로부터 가상 콤보를 구성하고 후보를 실시간으로 평가합니다.
2. **더 세밀하게 제어하려면 콤보를 저장하세요.** 이름, 대상 목록, 전략을 선택한 다음 해당 이름을 모델로 사용하세요. 전략은 어떤 대상이 먼저 사용되고 나머지 대상이 어떤 순서로 시도되는지 결정합니다.

콤보는 모델 전체를 자동으로 라우팅합니다. 할당량 소진, 제공자 오류 또는 모델 잠금이 발생하면 다음으로 사용 가능하고 정상 상태인 대상을 시도합니다.

<a id="zero-config-just-use-auto"></a>

### 설정 없이 사용: `auto`만 사용

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

변형을 사용하면 가중치를 조정할 수 있습니다. 마지막 정상 작동 라우팅은 마지막으로 성공한 제공자를 유지하다가 실패하면 다시 점수를 계산합니다. `auto/fast`와 `auto/cheap`은 가장 빠르거나 가장 저렴한 모델을 보장하지 않고 선호 사항을 표현합니다.

| 모델 ID             | 동작                                                                                                                                                                                                                                                                                                  |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 균형 잡힌 기본 가중치입니다.                                                                                                                                                                                                                                                                          |
| `auto/fast`         | 낮은 지연 시간과 제공자 상태를 우선합니다.                                                                                                                                                                                                                                                            |
| `auto/cheap`        | 카탈로그 가격이 낮은 대상을 우선합니다.                                                                                                                                                                                                                                                               |
| `auto/coding`       | 코드 생성을 위한 품질 우선 가중치입니다.                                                                                                                                                                                                                                                              |
| `auto/smart`        | 탐색 비율 10%(기본값 5%)를 적용한 품질 우선 가중치입니다.                                                                                                                                                                                                                                             |
| `auto/lkgp`         | `auto`와 동일한 가중치를 사용하는 명시적 마지막 정상 작동 라우팅입니다.                                                                                                                                                                                                                               |
| `auto/subscription` | 실시간으로 확인된 요금제 할당량만 사용합니다. 사용할 수 있는 할당량이 없으면 HTTP 503을 반환하고 유료 대체 경로를 사용하지 않습니다.                                                                                                                                                                  |
| `auto/thrifty`      | 요금제 → 키리스 → 무료 → 저가 → 프리미엄 순서입니다. 유료 모델에 도달할 수 있으며, 할당량과 쿨다운이 허용되면 요금제로 돌아갑니다.                                                                                                                                                                    |
| `auto/offline`      | 할당량과 속도 제한 여유를 우선합니다. 요청은 계속 사용자의 제공자로 전송됩니다.                                                                                                                                                                                                                       |
| `auto/chaos`        | 제공자별로 모델 하나를 병렬 실행하며, 기본값은 최대 5개이고 구성에 따라 최대 10개까지 실행합니다. 모델마다 업스트림 호출을 한 번씩 수행합니다. 가장 높은 순위의 응답을 반환하거나, 최상위 모델이 실패하면 마지막으로 성공한 패널 응답을 반환합니다. 응답을 판정자와 합성하려면 `fusion`을 사용하세요. |

카테고리 및 선택적 티어의 예로는 `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` 및 `auto/vision`이 있습니다. 연결된 후보 중 일치하는 항목이 없으면 요청은 HTTP 503을 반환하며 풀은 좁게 유지됩니다. [Auto-Combo 가이드](./docs/routing/AUTO-COMBO.md) · [구독 우선 라우팅](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### 직접 구성하기: 22가지 라우팅 전략

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI는 22가지 전략 중 15가지를 지원합니다. 대시보드와 콤보 API는 22가지 전략을 모두 지원합니다.

| Strategy            | 동작                                                                                                                                                                                    |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16개 요소로 구성된 Auto-Combo 스코어러를 사용해 후보를 실시간으로 순위화합니다.                                                                                                         |
| `cache-optimized`   | 프롬프트 접두사를 캐시에 보유하고 있을 가능성이 높은 계정을 우선합니다.                                                                                                                 |
| `context-optimized` | 알려진 컨텍스트 윈도우가 가장 큰 대상을 먼저 시도합니다.                                                                                                                                |
| `context-relay`     | 순서를 유지하고 계정을 전환할 때 대화 요약을 전달합니다.                                                                                                                                |
| `cost-optimized`    | 카탈로그 입력 토큰 가격을 기준으로 정렬하며, 알 수 없는 항목은 마지막에 둡니다. 최종 요청 비용은 달라질 수 있습니다.                                                                    |
| `expiry-first`      | 만료될 가능성이 높은 할당량을 사용하며, 재설정 시점까지 시간당 잔여량이 가장 높은 항목부터 처리합니다.                                                                                  |
| `fill-first`        | 첫 번째 사용 가능한 대상이 소진되거나 실패할 때까지 해당 대상에 머문 다음 다음 대상으로 이동합니다.                                                                                     |
| `fusion`            | 패널에 병렬로 질의하고 심판이 하나의 답변으로 종합하도록 합니다.                                                                                                                        |
| `headroom`          | 5시간 및 주간 윈도우에서 사용 가능한 용량이 가장 많은 대상을 선택합니다.                                                                                                                |
| `jev`               | TypeSafe Jev가 순위 목록에서 실행할 항목을 선택합니다. 요청마다 발췌문을 전송하고 유료 TypeSafe 호출을 사용하려면 `COMBO_JEV_STRATEGY_ENABLED`를 켭니다. 끄면 지정한 순서가 적용됩니다. |
| `least-used`        | 이 콤보에서 기록된 요청 수가 가장 적은 대상을 선택합니다.                                                                                                                               |
| `lkgp`              | 마지막으로 성공한 제공자를 먼저 시도하고, 그렇지 않으면 지정한 순서를 유지합니다.                                                                                                       |
| `p2c`               | 두 대상을 샘플링하고 성공률과 지연 시간으로 선택합니다.                                                                                                                                 |
| `pipeline`          | 각 단계의 출력을 순서대로 다음 대상에 전달하고 최종 답변만 반환합니다.                                                                                                                  |
| `priority`          | 지정한 순서대로 대상을 시도합니다. 세션 고정성이 이 순서를 유지합니다.                                                                                                                  |
| `quota-weighted`    | 소진된 계정을 건너뛰고 잔여 할당량과 처리 중인 부하를 기준으로 선택합니다.                                                                                                              |
| `random`            | 요청마다 순서를 섞습니다. 같은 첫 번째 대상이 반복될 수 있습니다.                                                                                                                       |
| `reset-aware`       | 세션 및 주간 윈도우에서 잔여 할당량과 재설정까지 남은 시간을 기준으로 점수를 계산합니다.                                                                                                |
| `reset-window`      | 할당량 윈도우가 가장 먼저 재설정되는 계정을 시도합니다.                                                                                                                                 |
| `round-robin`       | 순서대로 순환하며, 기본적으로 대상당 3번 성공합니다.                                                                                                                                    |
| `strict-random`     | 섞인 덱에서 선택하여 반복하기 전에 각 대상이 한 번씩 선두가 되도록 합니다.                                                                                                              |
| `weighted`          | 가중치에 따라 첫 번째 대상을 선택하고 나머지는 대체 대상으로 유지합니다. 분배는 통계적입니다. 엄격한 순환에는 `round-robin`을 사용하세요.                                               |

할당량 전략은 제공자가 보고하는 경우 5시간 및 주간 구독 윈도우를 포함한 실시간 데이터를 사용합니다. `fusion` 및 `pipeline`은 요청마다 여러 업스트림 호출을 수행합니다.

16개 요소 스코어러는 할당량, 상태, 비용, 지연 시간, 작업 적합성, 안정성, 티어 우선순위, 티어 친화성, 특수성 일치, 컨텍스트 친화성, 캐시 친화성, 세션 가용성, 재설정 윈도우 친화성, 연결 밀도, 품질 및 신뢰성을 사용합니다. 프로필에 따라 가중치가 달라집니다. 캐시 친화성, 재설정 윈도우 친화성 및 신뢰성의 가중치는 기본적으로 0입니다. [스코어링 요소](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="22개의 모든 공개 OmniRoute 콤보 라우팅 전략이 대상을 선택, 정렬 또는 연결하는 방식을 보여 주는 애니메이션 그리드"/>

저장된 콤보에서 `strategy: "auto"`를 사용하는 경우, `config.routerStrategy`는 `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` 또는 `decision`을 선택합니다. [자동 라우터 전략](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="예시 선택 항목과 별칭이 그룹으로 묶인 8가지 자동 라우터 전략. 결정자가 사용 불가능한 경우 nadir와 decision은 rules로 대체됩니다."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### 복원력은 기본 제공됩니다: 3개의 독립적인 계층

장애는 세 가지 범위에서 처리되므로, 하나의 잘못된 모델이 해당 계정을 중단시키지 않고 하나의 잘못된 계정이 해당 프로바이더를 중단시키지 않습니다.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute 복원력: 3개의 독립적인 자가 복구 계층으로, 장애에 맞는 계층을 사용합니다. 계층 1, 프로바이더 회로 차단기(전체 프로바이더): 408/500/502/503/504에서만 작동하며, OAuth 프로바이더는 8회, API 키 프로바이더는 12회의 실패 후 열리고, 60초 또는 30초 후 HALF-OPEN 프로브 상태로 재설정되며 지연 복구됩니다. OPEN 상태에서는 콤보가 다음 프로바이더로 라우팅됩니다. 계층 2, 연결 쿨다운(하나의 키 또는 계정): OAuth는 기본 5초, API 키는 3초이며, 동시 폭주 방지 가드가 적용된 지수 백오프를 사용하고 성공하면 오류 상태가 초기화됩니다. 쿨다운 중인 하나의 키는 건너뛰고 형제 키는 계속 요청을 처리합니다. 계층 3, 모델 잠금(하나의 모델): 모델별 429, 404 또는 액세스 거부가 발생하면 해당 모델만 잠기며 연결 전체는 잠기지 않습니다. 차단됨, 만료됨, 크레딧 소진됨 상태는 운영자의 조치를 기다리는 최종 상태이며 쿨다운이 아닙니다."/>

#### 전체 프로바이더가 중단된 경우

**프로바이더 회로 차단기**는 상태 코드 408, 500, 502, 503 또는 504 오류가 OAuth의 경우 8회, API 키의 경우 12회 발생하면 열립니다. 콤보는 회로가 열린 동안 해당 프로바이더를 건너뜁니다. 60초 또는 30초 후 하나의 프로브 요청으로 회로를 닫을지 결정합니다.

#### 하나의 키 또는 계정이 속도 제한된 경우

**연결 쿨다운**은 해당 연결만 대기 상태로 전환하며, OAuth는 5초, API 키는 3초부터 지수 백오프를 적용합니다. 동일한 프로바이더의 다른 키는 계속 요청을 처리합니다.

#### 하나의 모델이 거부된 경우

**모델 잠금**은 연결에서 모델별 429, 404 또는 액세스 거부가 발생한 후 해당 모델만 차단합니다. 동일한 연결의 다른 모델은 계속 요청을 처리합니다.

차단됨, 만료됨, 크레딧 부족 상태의 연결은 쿨다운이 아니라 최종 상태이며, 이를 해결할 때까지 기다립니다.

<sub>[Auto-Combo 엔진](docs/routing/AUTO-COMBO.md) · [복원력 가이드](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute를 차별화하는 요소

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute를 차별화하는 요소 — 9router, OpenRouter, CLIProxyAPI 및 LiteLLM과 13개 기능을 비교한 시점별 기능 스냅샷. OmniRoute: 541개 제공업체, 무료 혜택을 제공하는 140개 이상의 제공업체, 22가지 라우팅 전략, 13개 엔진 토큰 압축, 129개 도구가 내장된 MCP 서버, A2A 에이전트 프로토콜, 영구 메모리, 가드레일, 클라우드 에이전트, TLS 지문 스텔스, Desktop/Termux/PWA 및 67개 i18n UI 로케일. OmniRoute는 MIT 라이선스를 따르며 자체 호스팅할 수 있습니다. 경쟁 제품의 기능과 수는 변경될 수 있으므로, 링크된 방법론을 참조하세요."/>

<sub>📊 9router, OpenRouter, CLIProxyAPI 및 LiteLLM과의 전체 방법론 및 기능별 상세 비교 → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## 오픈 소스를 지원하는 친구들

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — 개방형 프런티어 인텔리전스 · 2.8T개 파라미터 · 1M 토큰 컨텍스트"/>
  </a>
</p>

> **오픈 소스 친구로 참여하고 싶으신가요?** 오픈 소스를 지원하고 OmniRoute가 계속 발전할 수 있도록 돕는 기업들입니다. 또한 이들이 제공하는 모든 토큰이 어디에 사용되는지 공개적으로 밝히고 있습니다. 문의: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="창립 오픈 소스 친구"/>
    </td>
    <td>
      프로젝트를 지원해 주신 창립 오픈 소스 친구 <b>Kimi (Moonshot AI)</b>에 감사드립니다! Kimi는 오픈 웨이트 K2 및 K3 모델 제품군을 개발한 AI 연구소입니다. <b>Kimi K3</b>는 1M 토큰 컨텍스트 윈도우, 네이티브 비전, 최첨단 수준의 코딩 기능을 폐쇄형 모델보다 훨씬 저렴한 가격으로 제공하며, Claude Code, Codex 및 OmniRoute가 지원하는 모든 코딩 도구에서 별도의 설정 없이 사용할 수 있습니다.
      <br/><br/>
      <b>Kimi의 지원으로 가능한 것:</b> Kimi의 API 크레딧은 OmniRoute의 AI 검증 릴리스 파이프라인, 즉 모든 풀 리퀘스트가 배포되기 전에 검토하는 <i>Kimi K3 기반 병합 검증</i> 단계와 일상적인 기능 개발을 지원합니다. OmniRoute는 두 가지 방식 모두에서 Kimi를 일급으로 지원합니다. 직접 사용하는 <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a>(<code>kimi-k3</code>)와 <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code 코딩 플랜</a>(OAuth 및 API 키)입니다. 또한 OmniRoute는 Kimi의 지원 프로그램에 참여한 최초의 브라질 오픈 소스 프로젝트입니다. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% 추가 크레딧이 제공되는 Kimi API 키 받기 →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="오픈 소스 친구"/>
    </td>
    <td>
      프로젝트를 지원해 주신 OmniRoute 오픈 소스 친구 <b>Cheaper Inference</b>에 감사드립니다! Cheaper Inference는 42개의 최첨단 모델(Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok 및 MiniMax)을 재판매하는 비용 순위 기반 게이트웨이입니다. 하나의 OpenAI 호환 엔드포인트를 통해 각 요청을 적격 제공자 중 가장 저렴한 곳으로 라우팅하며, 모델 제작사의 정가보다 높은 금액을 청구하지 않습니다.
      <br/><br/>
      <b>OmniRoute의 일급 지원:</b> Chat Completions, 네이티브 <code>/v1/responses</code> 엔드포인트, 비전, 도구 호출 및 3개의 이미지 모델(<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code>로 사용 가능)을 지원합니다. <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API 키 받기 →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code>가 포함된 링크는 파트너 링크입니다. 사용자에게 추가 비용 없이 프로젝트에 자금을 지원합니다.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ 제휴 프로모션</b> — 후원하지 않는 제공업체의 무료 가입 쿠폰(클릭하여 펼치기)</sub></summary>

<sub><i>이 섹션은 추천/쿠폰 코드만을 위한 공간입니다. 후원 파트너십은 위의 <b>🤝 오픈 소스를 지원하는 친구들</b>에 표시됩니다. OmniRoute는 여기에 나열된 제공업체와 후원 또는 파트너십을 맺고 있지 않습니다. 누구나 사용할 수 있는 공개 쿠폰입니다.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — 추천 링크(공식 사이트: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>매일 $25 체크인 크레딧</b>을 제공하며, 초대 코드로 가입하면 $50를 추가로 받을 수 있습니다(2026-11-28 확인 기준. 무료 서버이므로 지연 시간이 더 길 수 있으며, 프로덕션보다는 테스트에 적합합니다). OmniRoute는 <b>v3.8.50</b>부터 Chat Completions, Anthropic 호환 와이어 형식 및 OpenAI 호환 경로를 일급으로 지원합니다. 현재 공개된 모델 목록에는 <code>gpt-6.1-sol</code> 및 <code>gpt-5.6-sol</code>이 표시되어 있습니다. <b><a href="https://agentrouter.org/register?aff=70LM">가입하기 →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>제휴 링크 — OmniRoute는 이 제공업체와 후원 또는 파트너십을 맺고 있지 않습니다.</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute 사용자에게 도움이 되는 넉넉한 무료 가입 쿠폰을 제공하는 다른 제공업체를 알고 계신가요? 이슈를 열어 주시면 여기에 추가하겠습니다.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute 후원

OmniRoute는 MIT 라이선스를 따르며 공개적으로 유지 관리됩니다. 시간이나 비용을 절약해 준다면, 독립성을 유지하는 데 도움을 줄 수 있는 방법은 다음과 같습니다. 후원은 라우팅에 영향을 주지 않습니다. 후원은 순위가 아닌 노출을 위한 것입니다.

<table>
  <tr><th align="left">방법</th><th align="left">적합한 경우</th><th align="left">링크</th></tr>
  <tr><td nowrap><b>저장소에 Star 남기기</b></td><td>무료이며 노출에 도움이 됩니다</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute에 Star 남기기</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>일회성 또는 월간 후원. 개인 계정에서 이루어진 후원에는 플랫폼 수수료가 없습니다</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>간편한 일회성 후원이며 후원자는 가입할 필요가 없습니다</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>소액의 비공식적인 후원</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>비영리 단체가 운영하는 정기 후원</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>기업, 청구서</sub></td><td>곧 개설 예정: 현재 재정 호스트 승인을 기다리고 있으며 아직 기부를 받지 않습니다</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (브라질)</td><td>즉시 처리되며 수수료가 없습니다</td><td>아래의 키 및 QR</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero는 곧 지원 예정)</td><td>아래의 주소</td></tr>
</table>

### 기업 후원

기업은 GitHub Sponsors를 통해 GitHub 조직 계정에서 지금 바로 후원할 수 있으며, GitHub Sponsors는 조직을 위한 청구서 기반 결제를 제공합니다. [Open Collective 페이지](https://opencollective.com/omniroute)는 청구서와 공개 회계가 필요한 기업을 위해 마련되어 있지만, 재정 호스트의 승인이 있어야 개설됩니다. 세금 처리는 해당 호스트와 귀하의 국가에 따라 달라집니다. OmniRoute는 기부금이 세금 공제 대상이라고 보장하지 않습니다.

### PIX (브라질)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR 코드"/>

키(무작위): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix 복사 및 붙여넣기:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">코인</th><th align="left">네트워크</th><th align="left"><img width="2000" height="0" alt=""> 주소</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>주소는 곧 제공됩니다</td></tr>
</table>

> [!IMPORTANT]
> 각 코인은 표시된 네트워크에서만 전송하세요. 잘못된 네트워크로 전송하면 자금을 잃을 수 있습니다.

버그를 발견했거나 의견이 있으신가요? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions)을 열어 주세요.

<br/>

<p><strong>개발자 참고 사항:</strong> 개발 편의를 위해 npm install/postinstall 중 프로젝트에서 로컬 <code>.env</code> 파일이 생성될 수 있습니다. 이 파일은 의도적으로 <code>.gitignore</code>를 통해 무시되며 절대 커밋해서는 안 됩니다. 실수로 커밋한 경우 노출된 모든 시크릿을 교체하고 기록에서 파일을 제거하세요. 로컬 환경 파일과 시크릿 관리에 대한 지침은 <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>를 참조하세요.</p>

## OmniRoute Radar

Radar는 릴리스 사이에도 서명된 무료 티어 카탈로그를 최신 상태로 유지합니다. 실시간 Radar 카탈로그와 offers club은 무료입니다. 그 대가로 GitHub에서 별표를 눌러 주시기를 요청합니다. 동기화는 선택 사항입니다. 동기화를 켜면 OmniRoute가 서명된 피드를 다운로드하고 피드 서비스에서 사용자의 IP 주소를 확인할 수 있습니다. OmniRoute는 별표를 확인하기 위해 GitHub 토큰을 한 번 전송한 다음, 각 동기화 시 GitHub 사용자 ID와 로그인 정보가 포함된 패스를 전송합니다. 프로모션에 투표하면 무작위 설치 ID가 전송됩니다. Radar는 프롬프트, 응답, 모델 트래픽, 제공업체 자격 증명 또는 제공업체 설정을 절대 수신하지 않습니다 ([Radar가 수신하는 정보](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

위의 수치는 이 릴리스와 함께 제공된 카탈로그에서 가져온 것입니다. Radar에는 릴리스 사이에도 최신 데이터가 표시될 수 있습니다. 새로운 무료 혜택과 프로모션은 매주 추가됩니다. Radar에서 실제 수가 증가하는 모습을 확인해 보세요.

**[Radar 페이지 열기 →](https://radar.omniroute.online/)** · **[Radar 작동 방식 →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## 새로운 기능

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

최신 릴리스입니다. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **예산 규칙.** API 키 그룹에서 사용자별 지출 한도를 설정하고, 공유 풀과 개인별 재정의를 사용할 수 있습니다. 규칙을 만들기 전까지는 아무것도 변경되지 않습니다. [예산 규칙](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 모델.** Claude Opus 5.6 및 Claude Sonnet 5.6을 Anthropic, Claude Code, Amazon Bedrock 및 Vertex AI에서 사용할 수 있습니다. 기본 모델은 그대로 유지됩니다. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **지속적 추론.** Codex app-server 및 OpenAI API 키 연결에서 `/v1/responses`의 Persistent 모드를 선택하면 하나의 요청에서 최대 24시간 동안 추론을 계속할 수 있습니다. 이 버전에서는 스트리밍을 사용하세요. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** CLI에서 `omp`를 설정하고 실행한 다음, 대시보드에서 각 역할에 사용할 모델을 선택할 수 있습니다. [CLI 통합](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **검색 및 OCR.** DeepSeek Search 및 Fetch API를 사용하거나, 문서를 OCR.space, LlamaParse, Datalab, Unstructured 및 Nutrient로 보낼 수 있습니다. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **음성 및 로컬 모델.** 텍스트 음성 변환에 Azure AI Speech, Vercel AI Gateway 및 로컬 Ollama가 추가됩니다. Jan, KoboldCpp, GPT4All, SGLang 및 TabbyAPI가 로컬 채팅 런타임으로 추가됩니다. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **운영.** 웹훅에서 인증에 실패한 계정의 이름을 표시합니다. 서버 리소스가 부족하면 백그라운드 요청이 대화형 요청보다 먼저 거부됩니다. [웹훅](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

코딩 도구를 위한 `omniroute launch`, API 키별 비용 및 토큰 한도, 선택적 패스키 로그인, 키 보유자를 위한 선택적 할당량 페이지, 시간 기반 콤보 일정, 그리고 더 이상 supporter key가 필요하지 않은 Radar. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto 콤보의 계정 환경설정, `expiry-first` 및 `jev` 전략, 엔드포인트별 콤보, 재사용 가능한 API 키 정책, ChatGPT 또는 Microsoft 365 Copilot을 통한 로그인. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

대시보드 재설계, 팀 비용 센터, API 액세스를 위한 Entra ID, 대시보드 2단계 로그인 및 Kubernetes 매니페스트가 추가되었습니다. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

헤드리스 모드, 모델 검색 필터, 키별 모델 고정, Nadir 라우터 및 LLMLingua 압축 사이드카가 추가되었습니다. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

구독 우선 라우팅, `quota-weighted` 전략, 오케스트레이션 대시보드, 확장된 언어 지원 및 OpenCode v2 플러그인이 추가되었습니다. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, 옵트인 Radar 카탈로그, OmniConductor 플릿 위임 및 데스크톱 앱을 실행 중인 서버에 연결하는 기능이 추가되었습니다. [릴리스 노트](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

모든 변경 사항은 [CHANGELOG.md](CHANGELOG.md)에서, 예정된 작업은 [ROADMAP.md](../../../ROADMAP.md)에서 확인할 수 있습니다.

<br/>

<a id="compatible-clis--coding-agents"></a>

## 호환되는 CLI 및 코딩 에이전트

대시보드 카탈로그에는 **39개의 통합**(코딩 도구 28개 및 에이전트 11개)이 나열되어 있습니다. CLI 매니페스트에는 `omniroute run`으로 실행되는 Gemini CLI와, OmniRoute가 감지만 할 수 있는 4개의 도구가 추가됩니다. 전체 도구 중 **8개**는 `omniroute run`으로 실행되고, **12개**는 `omniroute configure`로 설정할 수 있으며, **16개**에는 전용 `setup-*` 명령이 있습니다. 원하는 작업에 맞는 경로를 선택하세요.

### 한 번의 명령으로 도구를 실행하려는 경우

`omniroute run`은 환경에 OmniRoute의 URL과 키를 설정한 상태로 도구를 시작합니다. 디스크에는 아무것도 기록되지 않습니다.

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

# 또는 대화형으로 제공자와 모델을 선택하고 도구 자체의 설정을 기록합니다:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

모든 명령은 활성 원격 컨텍스트(`omniroute connect <host>`)를 따릅니다. `--dry-run`은 아무것도 실행하지 않고 정확한 환경 변수와 인자를 출력하며, `--api-key-env NAME`은 셸 기록에 키가 남지 않도록 합니다. Qwen Code, Gemini CLI 및 Oh My Pi는 종료 시 삭제되는 임시 홈 디렉터리에서 실행됩니다. WhyCodes는 `config.toml`에서만 공급자를 읽으므로 `run whycodes`를 실행하기 전에 `setup-whycodes`를 한 번 실행하세요. → [CLI 통합](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute가 도구의 설정을 기록하도록 하려는 경우

`omniroute configure <tool>`을 사용하면 제공자와 모델을 선택한 다음 도구 자체의 설정 파일을 기록할 수 있습니다. 위의 8개 실행 대상 모두와 아래의 4개 도구가 이를 지원합니다. 추가로 4개의 도구에는 대신 전용 `setup-*` 명령이 있습니다.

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

| <img width="2000" height="0" alt=""> 도구                                                    | 명령                           | 기록하는 항목                          |
| -------------------------------------------------------------------------------------------- | ------------------------------ | -------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                   |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                  |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json       |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                      |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml            |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json         |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json          |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive 인증 프로필                      |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | 없음; Cursor 설정 단계 출력            |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo 가져오기 JSON 및 autoImport 포인터 |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json             |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                      |

### 도구가 기본 URL만 사용하는 경우

이 카탈로그 항목에는 대시보드에 도구별 가이드가 있습니다. 도구의 OpenAI 또는 Anthropic 호환 기본 URL을 `http://localhost:20128/v1`로 설정하고 OmniRoute API 키를 사용하세요. 이 중 세 가지(Factory Droid, Cursor Agent CLI, Warp AI)는 사용자 지정 기본 URL을 부분적으로만 지원합니다.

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="사용자 지정 CLI"/><br/><sub><b>사용자 지정 CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### 도구에 기본 URL 설정이 없거나 감지만 되는 경우

이러한 도구는 사용자 지정 기본 URL을 허용하지 않습니다. ZCode는 로컬 앱 서버를 통해 연결하고, Antigravity와 Kiro는 OmniRoute의 MITM 대상 through 연결하며, Hermes에는 가이드 전용 항목이 있습니다(기본 URL 설정에는 Hermes Agent를 사용하세요). Amp, Devin CLI, Qoder CLI 및 Windsurf는 컴퓨터에서 감지되지만 카탈로그에는 포함되어 있지 않습니다.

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

### 추가로 작동이 확인된 항목

deyin.ai와 Zoo Code는 카탈로그나 CLI 매니페스트에 포함되어 있지 않습니다. 일반적인 OpenAI 호환 클라이언트로 구성하세요.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>회색 텍스트 타일은 아이콘이 이 저장소에 저장되어 있지 않은 도구를 나타내며, 프로젝트 로고가 아닌 자리 표시자입니다. 도구별 설정 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode 패키지: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (`omniroute setup opencode`로 설치되는 OpenCode v1) 및 [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). 이전 버전인 `@omniroute/opencode-provider`는 더 이상 사용되지 않습니다.</sub>

<a id="ai-providers"></a>

## 541개의 AI 제공업체, 무료 액세스가 가능한 78곳

각 숫자는 서로 다른 항목을 집계합니다. 어느 숫자도 다른 숫자에 더해지지 않습니다.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="각 숫자가 집계하는 항목. 등록된 제공업체 541곳. 무료 혜택이 표시된 곳 140곳 이상. 무료 액세스가 가능한 곳 78곳: API 키가 필요한 곳 75곳, 키가 필요 없는 곳 1곳, 도구 계정을 통한 곳 2곳, 웹 채팅을 통한 곳 0곳. 무료 액세스가 가능한 카탈로그 행 369개, 서로 다른 무료 모델 311개, 반복 제공 또는 키가 필요 없는 제공업체 40곳, 게시된 할당량이 있는 풀 34개. 종료된 혜택을 포함해 모든 카탈로그 행을 합산한 월간 무료 토큰 약 11.8B개; 공유 할당량을 한 번씩만 계산한 월간 약 135M개."/>

<sub>채팅 카탈로그: 255개 제공업체의 정적 모델 목록, 3,335개의 제공업체/모델 쌍, 1,614개의 서로 다른 원시 모델 ID.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### 모든 주요 연구소 — 하나의 엔드포인트를 통해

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

<sub>등록된 제공업체 541곳 중 18곳이 표시되어 있습니다. 전체 목록은 [제공업체 참조](docs/reference/PROVIDER_REFERENCE.md)에서 확인하세요.</sub>

</div>

<a id="free-every-day-or-month"></a>

### 매일 또는 매월 무료

이 제공업체들은 반복 제공되거나 키가 필요 없는 무료 액세스를 제공합니다.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>반복 제공<br/>Kilo Auto Free, Tencent Hy3<br/>무료 모델 12개, 공개된 토큰 한도 없음</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>반복 제공<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>하루 약 200회 요청</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>반복 제공<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>공개된 토큰 한도 없음</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>반복 제공<br/>ERNIE 4.0 8K<br/>공개된 토큰 한도 없음</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>키 불필요<br/>모델 24개, 키 없음<br/>익명 액세스는 최선의 노력으로 제공됨</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>일일<br/>모델 9개<br/>하루 10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>반복 제공<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>약 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>일일<br/><code>:free</code> 모델<br/>일회성 $10 충전 시 한도가 하루 1,000회 요청으로 증가</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>반복 제공<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>속도 제한이 있으며 공개된 토큰 한도 없음</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>일일<br/>GPT-OSS 120B, GPT-OSS 20B<br/>모델별 일일 한도</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>월간<br/>Command A 제품군<br/>월 약 800K 토큰</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>월간<br/>morph-v3-large, morph-v3-fast<br/>월 200회 요청</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### 체험 및 가입 크레딧

이러한 체험 및 가입 크레딧은 소진되거나 만료되는 일회성 혜택입니다.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>일회성 $5 크레딧, 30일 동안 유효. 카드가 필요합니다.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>모델 9개에 대한 가입 크레딧</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow에 등록된 $0 모델<br/>$1 크레딧 및 본인 인증 후 제공되는 $0 모델</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>가입 시 5M 토큰, 카드 불필요</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 시작 크레딧</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5 체험 크레딧</sub></td>
  </tr>
</table>

제공업체의 한도와 이용 자격은 변경될 수 있으므로, 할당량에 의존하기 전에 제공업체를 확인하세요. 전체 카탈로그 → [제공업체 참조](docs/reference/PROVIDER_REFERENCE.md) · 한도, 풀 및 예산 계산 → [무료 티어](docs/reference/FREE_TIERS.md) · 실시간 사용량 → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute가 실행되는 위치

> 하나의 서버, 다양한 환경: 전역 npm 설치, 컨테이너, 데스크톱 앱, macOS 메뉴 막대 또는 Android 휴대폰. 그런 다음 브라우저, VS Code 또는 OpenCode에서 클라이언트가 서버에 연결됩니다.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="월간 npm 다운로드"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute 및 cheaperinference/omniroute의 Docker 풀 합계"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub 릴리스 자산 다운로드"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX의 OmniCopilot 버전"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG 다운로드"/></a>
</p>

### 서버 실행

<table>
  <tr><th align="left">플랫폼</th><th align="left">설치</th><th align="left">참고</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS 및 Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> 또는 <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> 및 <code>linux/arm64</code>. 이전 이미지와 <code>next</code> 채널은 계속 <code>diegosouzapw/omniroute</code>에 있습니다</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> 또는 Quadlet</td><td align="left"><a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a>에 바로 사용할 수 있는 단위 파일 제공</td></tr>
  <tr><td align="left" nowrap><b>헤드리스 서버 / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">API만 활성화되고 대시보드는 비활성화됩니다. 강화된 Compose 번들은 <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a>에 있습니다</td></tr>
  <tr><td align="left" nowrap><b>데스크톱 앱 (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases에서 다운로드</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel 및 Apple Silicon), Linux <code>.AppImage</code> 및 <code>.deb</code> (x64 및 arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI에서 시스템 트레이 실행</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows 및 그래픽 Linux. 트레이 메뉴에서 대시보드와 로그를 열고, 자동 시작을 전환하며, 서버를 중지할 수 있습니다</td></tr>
  <tr><td align="left" nowrap><b>macOS 메뉴 막대 (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">커뮤니티 앱입니다. 서버를 감독하고 자동으로 업데이트합니다. Apple Silicon, macOS 13 이상. <a href="#omniroutetray">자세한 내용은 아래 참조</a></td></tr>
  <tr><td align="left" nowrap><b>Linux 트레이 (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">리포지토리에서 설치</a></td><td align="left">커뮤니티 앱입니다. KDE Plasma 6 위젯과 GNOME, XFCE 및 타일링 창 관리자를 위한 Qt 트레이를 제공합니다. 서버를 감독하고 할당량과 로그를 표시합니다. 작성자가 KDE Plasma 6에서 테스트했습니다.</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">루트 권한이 필요하지 않습니다. Node 22.x 또는 24.x 이상과 네이티브 모듈용 빌드 도구가 필요합니다. 계속 실행되도록 배터리 최적화를 비활성화하세요</td></tr>
  <tr><td align="left" nowrap><b>소스에서 실행</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">직접 수정하고 기여할 수 있습니다</td></tr>
</table>

> [!NOTE]
> **Node.js가 지원되는 런타임입니다.** 최선의 노력으로 제공되는 호환성 경로를 사용하면 `bun install -g omniroute`가 `bun:sqlite`에서 시작되지만, 동일한 지원이 보장되지는 않습니다.

### 실행 중인 서버에 연결

<table>
  <tr><th align="left">클라이언트</th><th align="left">방법</th><th align="left">참고</th></tr>
  <tr><td align="left" nowrap><b>브라우저 / PWA</b></td><td align="left" nowrap>대시보드 열기 → "홈 화면에 추가" / "앱 설치"</td><td align="left">Android, iOS 및 데스크톱 Chrome/Edge. 전체 화면으로 실행되고 정적 자산을 캐시합니다. 라우팅을 위해 서버에 계속 연결할 수 있어야 합니다</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> 확장 설치</td><td align="left">기본 Copilot Chat 선택기에 OmniRoute 모델이 표시됩니다. <a href="#omnicopilot">자세한 내용은 아래 참조</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> 또는 <code>@omniroute/opencode-provider</code></td><td align="left">게이트웨이에 사용할 OpenCode 공급자 구성을 작성합니다</td></tr>
</table>

### 배포 현황

2026-12-23에 수집되었습니다.

| 측정 항목                        |       수치 | 범위                                                                                              |
| -------------------------------- | ---------: | ------------------------------------------------------------------------------------------------- |
| 최근 30일간 npm 다운로드         |   249,000+ | `omniroute`, 수집일 이전 30일                                                                     |
| Docker 풀, 두 이미지 모두        | 2,688,000+ | `diegosouzapw/omniroute` 및 `cheaperinference/omniroute`, 2026년 2월부터                          |
| 모든 GitHub 릴리스 자산 다운로드 |   775,000+ | 설치 프로그램 및 업데이트 매니페스트, 소스 아카이브, SBOM 및 선택적 팩                            |
| Discord 멤버                     |      2,578 | 프로젝트의 Discord 서버 멤버                                                                      |
| Telegram 멤버                    |      2,414 | 프로젝트의 Telegram 그룹 멤버                                                                     |
| WhatsApp 팔로워                  |        379 | 프로젝트의 WhatsApp 채널 팔로워                                                                   |
| 최초 게시 이후 npm 다운로드      | 1,450,000+ | `omniroute`, 2026년 2월 14일 – 11월 15일                                                          |
| Docker 풀, 기존 이미지           |  2,167,893 | `diegosouzapw/omniroute`, 2026년 2월 – 11월 29일                                                  |
| Docker 풀, 조직 이미지           |      7,906 | `cheaperinference/omniroute`, 공식 이미지, 2026년 11월 16일 – 29일                                |
| 데스크톱 설치 프로그램 다운로드  |   201,000+ | `.exe`, `.dmg`, `.AppImage` 또는 `.deb`로 끝나는 릴리스 자산, 283개 릴리스, 2026년 11월 16일 기준 |
| OmniCopilot, VS Code Marketplace |    54,400+ | Marketplace `install` 통계, 2026년 12월 2일 기준                                                  |
| OmniCopilot, Open VSX            |    23,800+ | Open VSX `downloadCount`, 2026년 12월 2일 기준                                                    |
| OmniRouteTray DMG 다운로드       |     1,600+ | 모든 `zoispag/omniroute-tray` 릴리스, 2026년 11월 16일 기준                                       |

<sub>수집기는 처음 여섯 행을 매일 업데이트하며, 나머지 각 행은 Scope 셀에 날짜가 표시된 수동 조사 결과입니다. 다운로드, 설치 및 풀 수는 순 사용자 수가 아니며, 멤버와 팔로워는 채널별로 집계됩니다. 각 행은 자체 범위를 유지하므로 행별 수치를 합산하지 않습니다. 출처: npm 다운로드 API, Docker Hub API, GitHub Releases API, Discord·Telegram·WhatsApp 멤버 수, Visual Studio Marketplace 갤러리 API, Open VSX API. 위 배지는 실시간으로 업데이트됩니다.</sub>

<sub>가이드: [Docker](docs/guides/DOCKER_GUIDE.md) · [헤드리스 모드](../../guides/HEADLESS.md) · [데스크톱](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [메뉴 표시줄 트레이](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code의 기본 Copilot Chat 안에서 OmniRoute 사용

> 새로운 사이드바나 새로운 채팅 UI가 필요하지 않습니다. OmniRoute가 제공하는 모든 채팅 모델이 **이미 사용 중인 Copilot Chat 모델 선택기**에 표시되며, Copilot의 에이전트 모드, 도구 호출, MCP 서버 및 사용자 지정 지침은 선택한 모델에서 계속 작동합니다.

**OmniCopilot**을 설치하고 OmniRoute 서버를 시작한 다음(확장 프로그램의 기본값은 `http://localhost:20128`), Copilot Chat → 모델 선택기 → **모델 관리…** → **OmniRoute**를 열고 원하는 모델을 선택하세요. 편집기에서는 **확장** 보기를 열고 **"OmniRoute"**를 검색한 다음 **설치**를 클릭할 수도 있습니다.

<table>
  <tr><th align="left">스토어</th><th align="left">설치</th><th align="left">편집기</th><th align="right">스냅샷, 2026년 12월 2일</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code 안정 버전 및 Insiders</td><td align="right">54,400+ 설치</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ 다운로드</td></tr>
</table>

<sub>두 스토어의 현재 릴리스: <b>1.5.5</b> (2026년 12월 13일 게시). Marketplace 설치 수와 Open VSX 다운로드 수는 서로 다른 지표이므로 합산하지 않습니다. 포크에서 모델이 표시되도록 하려면 VS Code의 채팅 공급자 API를 구현해야 합니다.</sub>

<table>
  <tr><th align="left">기능</th><th align="left">제공되는 기능</th></tr>
  <tr><td align="left" nowrap><b>에이전트 모드 및 도구 호출</b></td><td align="left">VS Code의 네이티브 언어 모델 공급자 API에서 실행되므로 Copilot의 에이전트 모드, 도구, MCP 서버 및 지침이 변경 없이 작동합니다. 64자를 초과하는 MCP 도구 이름은 전송 시 단축되었다가 복원됩니다</td></tr>
  <tr><td align="left" nowrap><b>비전</b></td><td align="left">OmniRoute 카탈로그에서 비전 기능을 지원하는 것으로 표시된 모델은 채팅에서 이미지 첨부 파일을 허용합니다</td></tr>
  <tr><td align="left" nowrap><b>스트리밍 추론</b></td><td align="left">사고 모델은 답변이 스트리밍되는 동안 답변 위에 추론 과정을 표시합니다. VS Code 1.120+에서는 <b>사고 강도</b> 메뉴가 <code>reasoning_effort</code>를 전송합니다</td></tr>
  <tr><td align="left" nowrap><b>모델 선택기에 표시되는 가격 및 조합</b></td><td align="left">각 모델에 가격과 컨텍스트 창이 표시됩니다. OmniRoute 조합은 전략과 단계가 포함된 모델로 표시됩니다</td></tr>
  <tr><td align="left" nowrap><b>연결 및 사용량</b></td><td align="left">상태 표시줄 점, 일일 한도 백분율 및 키의 지출과 공급자 할당량을 보여 주는 활동 표시줄 패널을 제공합니다(v3.8.50 이상으로 실행되는 OmniRoute 서버 필요)</td></tr>
  <tr><td align="left" nowrap><b>안전하게 보관되는 키</b></td><td align="left">VS Code SecretStorage(OS 키체인)에 API 키를 저장하며, 저장한 서버에 연결합니다. 워크스페이스별 키를 선택적으로 설정할 수 있습니다</td></tr>
  <tr><td align="left" nowrap><b>코딩 CLI</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code>가 Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode 등의 OmniRoute 프로필을 작성합니다</td></tr>
  <tr><td align="left" nowrap><b>탭의 대시보드</b></td><td align="left"><code>DASHBOARD_ALLOW_EMBED=vscode</code>로 서버를 빌드한 경우 OmniRoute 대시보드를 편집기 탭에서 엽니다. 그렇지 않으면 브라우저로 전환됩니다</td></tr>
  <tr><td align="left" nowrap><b>42개 언어</b></td><td align="left">확장 프로그램 UI가 VS Code 표시 언어를 따릅니다</td></tr>
</table>

> [!NOTE]
> **요구 사항.** OmniCopilot에는 **VS Code 1.104+**가 필요합니다. **VS Code 1.122**부터는 GitHub 로그인이나 Copilot 플랜 없이도 공급자 모델을 사용할 수 있으며, 이전 버전에서는 로그인된 Copilot 플랜도 필요합니다. 인라인 완성 및 임베딩 기반 기능은 공급자 API에 포함되지 않으며 여전히 GitHub Copilot이 필요합니다. Copilot Business/Enterprise에서는 관리자가 타사 모델 공급자를 비활성화할 수 있습니다. 업스트림 사용량에는 각 공급자의 자체 가격 및 할당량이 적용됩니다.

<sub>소스, 이슈 및 릴리스: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). 설정, 선택기 개수, 대시보드 탭 및 문제 해결: [VS Code Copilot Chat 가이드](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS 메뉴 막대의 OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)**는 메뉴 막대에서 `omniroute serve`를 계속 실행합니다. 서버를 시작하고, 재부팅 후에도 실행 상태를 유지하며, 터미널을 열어 두지 않고 제자리에서 업데이트합니다. [Tauri v2](https://v2.tauri.app/)로 빌드되었으며, 자체 서명된 Node 24 런타임과 앱 전용 OmniRoute 설치본을 포함하고, 기존 `~/.omniroute/` 구성 및 데이터베이스를 공유합니다.

<table>
  <tr><th align="left">기능</th><th align="left">작동 방식</th></tr>
  <tr><td align="left" nowrap><b>서버 감독</b></td><td align="left"><code>omniroute serve</code>를 실행하거나 이미 실행 중인 인스턴스를 인계받습니다. 한 번 클릭하여 재시작할 수 있습니다</td></tr>
  <tr><td align="left" nowrap><b>게이트웨이 상태</b></td><td align="left">활성 공급자, p95 지연 시간, 프롬프트 캐시 적중률 및 열린 회로 차단기를 하나의 상태 줄에 표시합니다</td></tr>
  <tr><td align="left" nowrap><b>할당량</b></td><td align="left">공급자 할당량 막대와 Claude 세션/주간 한도를 재설정 카운트다운과 함께 표시하며, 남은 비율 또는 사용 비율로 나타냅니다. 필요하지 않은 계정은 숨길 수 있습니다</td></tr>
  <tr><td align="left" nowrap><b>비용 및 추세</b></td><td align="left">오늘, 어제, 1D, 7D 또는 30D의 지출을 달러 또는 토큰으로 표시하며, 30일 사용량 스파크라인도 제공합니다</td></tr>
  <tr><td align="left" nowrap><b>자동 업데이트</b></td><td align="left">새 OmniRoute 릴리스를 제자리에서 설치합니다. 단계적 설치, 원자적 교체 및 실패 시 롤백을 지원합니다. 더 최신 버전의 트레이 릴리스도 알려 줍니다</td></tr>
  <tr><td align="left" nowrap><b>진단, 로그, 대시보드</b></td><td align="left">한 번 클릭하여 진단, 서버 로그 및 포트 링크의 대시보드를 이용할 수 있습니다</td></tr>
  <tr><td align="left" nowrap><b>트레이 전용, 로그인 시 시작</b></td><td align="left">Dock 아이콘이 없으며 전체 화면 앱을 포함해 활성 공간을 따릅니다. 로그인 시 선택적으로 실행할 수 있습니다</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura 이상. 최신 릴리스 <b>v0.1.22</b>; 2026년 11월 16일 기준 릴리스 전체에서 <b>DMG 1,600건 이상 다운로드</b>. 다운로드를 선호하시나요? <a href="https://github.com/zoispag/omniroute-tray/releases">릴리스</a>에서 <code>.dmg</code>를 받으세요. 빌드는 임시 서명되어 있으므로 <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code>를 한 번 실행해야 합니다(Homebrew에서는 자동으로 처리합니다).<br/><a href="https://github.com/zoispag">@zoispag</a>가 만든 커뮤니티 프로젝트(MIT)이며 공식 OmniRoute 릴리스가 아닙니다.</sub>

<br/>

<a id="private--local-first"></a>

## 비공개 및 로컬 우선

<img src="../../diagrams/privacy-local.svg" width="100%" alt="비공개 및 로컬 우선 — OmniRoute의 게이트웨이와 제어 플레인은 사용자의 컴퓨터에서 실행됩니다. 프롬프트는 각 요청에 대해 선택된 업스트림 공급자로 전송되며, OmniRoute는 호스팅된 프롬프트 처리 중계 단계를 추가하지 않습니다. 원격 측정은 기본적으로 비활성화되어 있으며, 기본 업데이트 및 카탈로그 확인은 읽기 전용입니다. STORAGE_ENCRYPTION_KEY가 설정되면 자격 증명은 AES-256-GCM으로 저장 시 암호화됩니다(CLI, 시작 스크립트, Docker 이미지 및 데스크톱 앱이 첫 실행 시 이를 생성합니다). 키가 없으면 평문으로 저장됩니다. 제어 기능에는 API 키 범위 지정, IP 필터링, 속도 제한, 프롬프트 인젝션 방어, 업스트림 헤더 제거, 선택적 PII 삭제, 정제된 오류 및 로컬 SQLite 감사 추적이 포함됩니다. OmniRoute는 MIT 라이선스를 따르며 자체 호스팅할 수 있습니다."/>

<sub>📖 [권한 부여](docs/architecture/AUTHZ_GUIDE.md) · [가드레일](docs/security/GUARDRAILS.md) · [컴플라이언스](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## 완전한 CLI, MCP 및 A2A

> OmniRoute는 **최상위 명령 및 명령 그룹 91개**(하위 명령까지 포함하면 754개)를 제공하는 **명령줄 클라이언트**, **도구 129개와 범위 34개를 갖춘 MCP 서버**, **스킬 6개를 갖춘 A2A 에이전트**를 함께 제공합니다. 스크립트, 터미널 및 AI 에이전트가 모두 동일한 게이트웨이를 사용할 수 있습니다.

<a id="a-real-cli-not-just-start"></a>

### 단순한 `start`가 아닌 실제 CLI

```bash
omniroute                 # 게이트웨이와 대시보드 시작 (포트 20128)
omniroute setup           # 첫 실행 안내 마법사
omniroute repl            # 터미널에서 대화형 채팅 (/model /combo /skill /memory)
omniroute chat "hello"    # 일회성 프롬프트; --file 또는 --stdin도 읽음
omniroute doctor          # 구성, 데이터베이스, 포트, Node 런타임 및 네이티브 종속성 확인
```

전역 `--output table|json|jsonl|csv` 플래그를 사용하면 동일한 명령을 스크립트와 CI에서도 사용할 수 있습니다.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### 원격 모드: 노트북의 CLI, 서버의 OmniRoute

원격 서버에 한 번 로그인하세요. CLI가 이를 **컨텍스트**로 저장하며, 이후 명령은 다시 전환할 때까지 해당 서버에서 실행됩니다.

```bash
omniroute connect omniroute.example.com          # 비밀번호를 요청하고, 범위가 지정된 토큰을 컨텍스트로 저장
omniroute models                                 # 원격 서버에서 실행
omniroute configure codex                        # 원격 모델을 선택하고 로컬 Codex 프로필 작성
omniroute tokens create --name ci --scope read   # 다른 컴퓨터를 위한 더 제한적인 토큰 발급
omniroute contexts use default                   # 로컬 서버로 다시 전환
```

| 토큰 범위 | <img width="2000" height="0" alt=""> 허용되는 작업    |
| --------- | ----------------------------------------------------- |
| `read`    | 나열 및 검사: 모델, 상태, 로그, 사용량                |
| `write`   | `read`에 더해 구성 및 적용: 클라이언트 설정, 키, 구성 |
| `admin`   | `write`에 더해 관리: 토큰, 제공자, 서비스, 정책       |

호스트만 입력하면 `http://` 및 포트 20128이 사용됩니다. 서버가 TLS 뒤에 있다면 전체 `https://` URL을 전달하세요. 프로세스를 생성할 수 있는 라우트는 토큰과 관계없이 루프백 전용으로 유지됩니다.
<sub>[원격 모드 가이드](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="샘플 데이터와 함께 omniroute providers list, omniroute combo list 및 omniroute health를 실행하는 OmniRoute CLI의 애니메이션 터미널 데모. providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate 등 91개의 최상위 명령 및 그룹이 순환 표시됩니다."/>

</div>

<a id="connect-an-agent"></a>

### 에이전트 연결

에이전트 또는 직접 작성한 코드를 사용하면 다음 인터페이스 중 하나를 통해 라우팅, 제공자, 콤보, 캐시, 압축 및 메모리를 제어할 수 있습니다. HTTP 경로는 기본적으로 `http://localhost:20128`에서 게이트웨이가 제공합니다.

| 인터페이스                 | 엔드포인트 또는 명령       | 용도                                                                       |
| -------------------------- | -------------------------- | -------------------------------------------------------------------------- |
| stdio를 통한 MCP           | `omniroute --mcp`          | Claude Desktop, Cursor 및 기타 로컬 MCP 클라이언트                         |
| Streamable HTTP를 통한 MCP | `/api/mcp/stream`          | 원격 MCP 클라이언트: 도구 129개, 범위 34개, 모든 호출이 감사 로그에 기록됨 |
| SSE를 통한 MCP             | `/api/mcp/sse`             | 여전히 SSE 전송을 사용하는 클라이언트                                      |
| A2A 검색                   | `/.well-known/agent.json`  | 에이전트 카드: 다른 에이전트에 OmniRoute의 기능을 알림                     |
| A2A 실행                   | `POST /a2a`                | 6개 스킬에 걸친 JSON-RPC 2.0 작업, 동기식 또는 SSE를 통한 스트리밍         |
| REST API                   | `/v1/*`                    | OpenAI 호환 채팅, Responses, 임베딩, 이미지, 오디오 및 OCR                 |
| 웹훅                       | `/api/webhooks`            | Slack, Discord, Telegram 또는 HMAC 서명이 적용된 모든 URL로 이벤트 전송    |
| 원격 CLI                   | `omniroute connect <host>` | 범위가 지정된 액세스 토큰으로 원격 인스턴스 제어                           |

6개의 A2A 스킬은 `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` 및 `list-capabilities`입니다.

**연결하기 전에:**

- **HTTP를 통한 MCP는 기본적으로 비활성화되어 있습니다.** `omniroute mcp enable --transport streamable-http`를 사용하거나 대시보드의 Endpoints 페이지에서 활성화하세요. 한 번에 하나의 HTTP 전송만 활성화됩니다. `streamable-http`는 `/api/mcp/stream`을 제공하고 `sse`는 `/api/mcp/sse`를 제공합니다.
- **A2A는 기본적으로 비활성화되어 있습니다.** 대시보드의 Endpoints 페이지에서 활성화하세요. 그러면 `POST /a2a`는 `/v1`과 동일한 API 키 규칙을 따릅니다.
- **원격 MCP에는 적절한 키가 필요합니다.** `/api/mcp/*`는 기본적으로 루프백 요청에만 응답합니다. 다른 호스트에서는 `manage` 또는 `admin`이 있는 키(모든 도구 사용 가능), 또는 필요한 도구의 범위와 함께 `mcp:connect`가 있는 키를 보내세요. `manage`/`admin`이 없는 키에서는 도구 범위가 항상 적용됩니다.

```bash
# MCP를 통해 Claude Code에 OmniRoute 도구 모음 제공:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP 서버](docs/frameworks/MCP-SERVER.md) · [A2A 서버](docs/frameworks/A2A-SERVER.md) · [에이전트 프로토콜](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [웹훅](docs/frameworks/WEBHOOKS.md) · [라우트 가드 등급](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## 토큰 15–95% 절감 — 자동으로

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### 작동 방식 — 파이프라인, 아키텍처 및 절감량 계산

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute 압축 파이프라인: 10,000토큰의 클라이언트 요청이 13개의 조합 가능한 엔진(Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra 및 OmniGlyph)을 거쳐, 문서화된 스택 예시에서 약 1,080토큰으로 프로바이더에 도달할 수 있습니다. 구조화된 콘텐츠는 보존 가드와 단계별 충실도 게이트로 보호되며, 명시적인 손실형 또는 실험적 모드에서는 적격 콘텐츠가 변환될 수 있습니다."/>

기본 스택 조합은 `RTK → Caveman`을 실행합니다. 두 엔진이 동일한 도구/컨텍스트 페이로드에 작동하면 절감 효과가 누적됩니다.

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

코드 블록, URL, JSON 및 구조화된 데이터는 **항상** 보존 엔진으로 보호됩니다.

> **적은 토큰으로 해결할 수 있는데 왜 많은 토큰을 사용하나요?** 모든 요청은 클라이언트 변경 없이 **투명하게** OmniRoute의 압축 파이프라인을 통과합니다. 이제 이 파이프라인은 순서대로 실행되고 각 라우팅 조합에 따라 자유롭게 조합되는 **13개의 조합 가능한 엔진 스택**이며, [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman)(⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) 및 [Troglodita](https://github.com/leninejunior/troglodita)(PT-BR)의 아이디어를 기반으로 합니다.

<a id="engine-stack"></a>

### 13개 엔진 스택

엔진은 파이프라인 순서대로 실행되며, 각 엔진은 조합별로 독립적으로 활성화하거나 비활성화하고 구성할 수 있습니다.

<table>
  <tr><th align="center">#</th><th align="left">엔진</th><th align="left">기능</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">턴 간 반복되는 콘텐츠를 제거합니다(콘텐츠 주소 기반, 턴 간 적용).</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">대규모 블록을 검색 마커 뒤에 보관하고 필요할 때 가져옵니다.</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">공백 및 이미지 URL을 정리합니다(지연 시간이 낮은 기본 구성).</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">스마트 도구 결과 필터링, 중복 제거 및 잘라내기를 수행합니다(명령 인식).</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">셸/패치/검색/빌드 출력에 대해 손실 없는 처리를 우선 적용하고 진단 정보를 제한적으로 압축합니다(Responses API).</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">벤더링된 <b>GCF</b> 코덱을 사용해 JSON 배열을 손실 없이 표 형식으로 압축합니다(~30%).</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">마지막 사용자 쿼리를 기준으로 문장을 추출하고 점수를 매깁니다.</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">규칙 기반 산문 압축을 수행합니다(출력 기준 약 65–75%).</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">오래된 턴을 요약하고 점진적으로 축약합니다.</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX를 사용해 ML 의미 기반 가지치기를 수행합니다 — 코드 안전, 비동기.</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">선택적 소형 모델(SLM) 계층을 사용하는 휴리스틱 토큰 가지치기입니다.</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">직접 Anthropic 와이어에서 측정된 Claude Fable 5를 위한 실험적 컨텍스트-이미지 인코딩입니다. GPT 5.6 트랜스포머는 프로바이더 영수증이 제공될 때까지 fail-closed 상태로 유지됩니다. 네 가지 압축 프로필(공격적 기본값, 균형, 코딩 안전, 통과)(가장 공격적이며 옵트인).</td></tr>
</table>

코드 블록, URL 및 구조화된 데이터는 **항상** 바이트 단위로 완벽하게 보존됩니다. **원클릭 프리셋**으로 엔진을 조합할 수 있습니다.

<table>
  <tr><th align="left">모드</th><th align="left">절감량</th><th align="left"><img width="2000" height="0" alt=""> 적합한 용도</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">항상 켜 두는 안전한 기본값</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">일상적인 코딩</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">도구 사용이 많은 긴 세션</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">최대 절감</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">셸/테스트/빌드/git 출력</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">혼합 프롬프트 및 도구 로그</td></tr>
</table>

**실제 예시 — Standard 모드:**

> **변환 전(69토큰):** _"React 컴포넌트가 다시 렌더링되는 이유는 각 렌더링 주기마다 새로운 객체 참조를 생성하기 때문일 가능성이 높습니다. 인라인 객체를 prop으로 전달하면 React의 얕은 비교에서 매번 다른 객체로 인식하므로 다시 렌더링됩니다. 객체를 메모이제이션하려면 useMemo를 사용하는 것이 좋습니다."_
>
> **변환 후(19토큰):** _"렌더링마다 새 객체 참조. 인라인 객체 prop = 새 참조 = 다시 렌더링. useMemo로 감싸세요."_
>
> **동일한 답변. 토큰 72% 감소. 정확도 손실 없음.** ✅

**PT-BR 예시 — [Troglodita](https://github.com/leninejunior/troglodita) 모드:**

> **이전 (42 토큰):** _"문제는 각 렌더링 주기마다 새로운 객체 참조가 생성되기 때문에 컴포넌트가 다시 렌더링된다는 것입니다. `useMemo`를 사용하는 것을 권장합니다."_
>
> **이후 (12 토큰):** _"다시 렌더링: 매 주기마다 새 참조(인라인 객체 재생성). `useMemo` 사용."_
>
> **같은 응답. 약 70% 적은 토큰. 기술적 정확성은 그대로.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### 엔진을 넘어 — 출력 스타일, 적응형 다이얼 및 요청별 제어

응답의 형태를 조정하고, 모델의 컨텍스트 창을 고려하거나, 요청별로 압축 계획을 선택할 수 있습니다.

#### 출력 스타일

| 스타일                          | <img width="2000" height="0" alt=""> 기능                                      |
| ------------------------------- | ------------------------------------------------------------------------------ |
| 간결한 문장                     | 기술적 세부 정보는 유지하면서 군더더기와 완곡한 표현을 줄입니다.               |
| 코드 줄이기                     | 작동에 필요한 최소 변경을 요청하고 기존 코드를 재사용합니다.                   |
| 포니테일 (느긋한 시니어 개발자) | 재사용하거나 제거할 수 있는 항목을 확인하고 근본 원인 수정을 요청합니다.       |
| ADHD가 있음 (행동 우선)         | 행동부터 제시하고 단계를 번호로 매기며 구체적인 다음 단계 하나로 마무리합니다. |
| 간결한 CJK (文言)               | 간결한 고전 중국어를 사용합니다. `zh`에서 사용할 수 있습니다.                  |

각 스타일에는 `lite`, `full`, `ultra` 강도가 있습니다. 출력 스타일 레지스트리에 항목을 추가하여 스타일을 추가합니다.

#### 적응형 컨텍스트 예산

| 설정 | 옵션                                                                                                                                                                            |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 정책 | `reserve-output` (기본값)은 응답과 안전 여유 공간을 확보합니다. `percentage`는 컨텍스트 창의 일정 비율을 사용합니다. `absolute`는 고정된 토큰 목표를 설정합니다.                |
| 모드 | `floor`는 컨텍스트 창에 맞도록 선택한 계획을 상향 조정할 수 있습니다. `replace-autotrigger`는 예산을 자동 상향 조정에 사용합니다. `off`는 토큰 임계값 자동 트리거를 유지합니다. |

#### 압축 결정 위치

| 순서 | <img width="2000" height="0" alt=""> 출처         |
| ---- | ------------------------------------------------- |
| 1    | 인식된 `x-omniroute-compression` 요청 헤더        |
| 2    | 라우팅 조합 재정의                                |
| 3    | 활성 명명 프로필                                  |
| 4    | 적응형 컨텍스트 예산 또는 토큰 임계값 자동 트리거 |
| 5    | 압축 패널 기본값                                  |
| 6    | 적용할 계획이 없을 때 해제                        |

전역 압축 스위치가 이 표보다 우선합니다. `X-OmniRoute-Compression` 응답 헤더는 `<mode>; source=<source>`를 보고합니다.

[압축 가이드](docs/compression/COMPRESSION_GUIDE.md) · [RTK 압축](docs/compression/RTK_COMPRESSION.md) · [압축 엔진](docs/compression/COMPRESSION_ENGINES.md)

선택적 평가 하니스(`npm run eval:compression`)는 고정 코퍼스에서 응답 충실도와 토큰 절약량을 비교합니다.

<br/>

<a id="quick-start"></a>

# 빠른 시작

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="6단계로 진행하는 OmniRoute 빠른 시작. node --version으로 22.x의 Node.js 22.22.2 이상 또는 24.x, 25.x, 26.x인지 확인합니다. npm install -g omniroute를 실행한 다음 omniroute를 실행합니다. http://localhost:20128에서 대시보드를 열고 비밀번호를 설정한 후 제공업체에 연결합니다. API Keys에서 OmniRoute 키를 생성하고 표시될 때 저장합니다. model auto로 /v1/chat/completions에 POST를 보냅니다. GET /v1/models는 키로 연결할 수 있는 항목을 나열합니다. omniroute configure codex 또는 omniroute run claude --model auto를 실행하여 코딩 도구를 연결합니다.">

<sub><code>engines.node</code>의 Node.js 범위는 <a href="../../../package.json">package.json</a>에 있습니다. 대시보드 비밀번호가 없으면 설정 중에 제공업체를 추가할 수 없습니다. 도구를 직접 설정하려면 <a href="docs/guides/CLI-INTEGRATIONS.md">CLI 통합</a>을 참조하세요.</sub>

**첫 번째 요청**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**키로 연결할 수 있는 모델 확인**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**수동 도구 설정**

```txt
기본 URL: http://localhost:20128/v1
API 키:  [대시보드 → API Keys의 키]
모델:    auto            (사용 가능한 연결 중에서 라우팅 — 또는 제공업체/모델 선택)
```

> [!IMPORTANT]
> **제공업체 선택.** 현재 약관과 할당량이 사용 사례에 맞는 제공업체를 선택하세요. 무료 요금제는 가입, 승인 또는 결제 수단을 요구할 수 있습니다. [무료 요금제 가이드](docs/getting-started/FREE-TIERS-GUIDE.md)를 확인하세요. 키 없이 사용할 수 있다고 보장되지 않으며, `tos: avoid`로 표시된 제공업체는 기본적으로 `auto`에서 제외됩니다.

> [!TIP]
> **설치 경고.** `npm warn ERESOLVE` 및 피어 종속성 경고는 [무해합니다](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **수명 주기 훅을 차단한 상태로 설치합니다.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm 소비자 트리는 SQLite 사전 빌드, 플랫폼별 wreq 바인딩 및 선택적 ONNX CPU 런타임을 제공합니다. CLI 자격 증명을 이미 시스템 키체인에 저장하고 있다면 `omniroute runtime repair --keytar`를 실행하여 해당 바인딩을 명시적으로 준비하세요. [npm 설치 문제 해결](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)을 참조하세요.
>
> **Gemini Web 및 기타 웹 쿠키 제공자.** npm 패키지에는 Playwright가 포함되어 있지만 Chromium 바이너리는 포함되어 있지 않습니다. 첫 번째 웹 제공자 요청을 수행하기 전에 [Playwright Chromium 설정](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) 참고 사항을 확인하세요.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>기타 설치 방법</b><br/>
      Docker, 소스, pnpm, Arch Linux 및 데스크톱 앱입니다.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">설정 가이드 → 설치 방법</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker 가이드</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>무언가 작동하지 않나요?</b><br/>
      <code>omniroute doctor</code>는 데이터베이스와 서버 상태 엔드포인트를 확인합니다.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">문제 해결</a></sub>
    </td>
  </tr>
</table>

**사용자 지정 헤더를 보낼 수 없는 클라이언트**

OmniRoute는 토큰화된 호환성 별칭도 제공합니다.

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

`Authorization: Bearer ...`를 첨부할 수 없는 클라이언트에만 사용하세요. 헤더 인증이 여전히 권장되는 방식입니다.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## 추가 설치 방법 — Docker, 소스, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest`는 가장 높은 **게시된** 안정적인 SemVer를 따릅니다. git `main`은 추적하지 않습니다. GitOps에는 `:X.Y.Z`를 고정해서 사용하세요. [Docker 릴리스 채널](docs/guides/DOCKER_GUIDE.md#release-channels)을 참조하세요. 이미지는 **`OMNIROUTE_MEMORY_MB=1024`**로 고정되어 있습니다. 대시보드와 가벼운 채팅에는 충분합니다. **코딩 에이전트**(Claude Code, Codex, Grok, …에서 `POST /v1/responses`)는 훨씬 더 큰 V8 힙이 필요합니다. 그렇지 않으면 겹치는 긴 컨텍스트 두 개가 실행될 때 프로세스에서 약 12 GiB 지점에 `FATAL ERROR`가 발생합니다. 네이티브 버퍼는 V8 외부에 있으므로 컨테이너 크기를 힙보다 크게 설정하세요.

| <img width="2000" height="0" alt=""> 워크로드 | 힙 (`-e OMNIROUTE_MEMORY_MB`) | 컨테이너 (`--memory`) |
| --------------------------------------------- | ----------------------------- | --------------------- |
| 대시보드 / 가벼운 채팅                        | `1024` (이미지 기본값)        | ≥2 g                  |
| 코딩 에이전트 하나                            | `8192`                        | ≥10 g                 |
| 동시에 실행되는 긴 `/v1/responses` 두 개      | `10240`–`12288`               | ≥12–16 g              |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

전체 표: [Docker 가이드 — 런타임 RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **시험판 Docker 채널:** `diegosouzapw/omniroute:next` 및
> `diegosouzapw/omniroute:next-web`은 현재 기본 `release/v*`
> 브랜치를 따릅니다. 이러한 변경 가능한 태그는 출시되지 않은 수정 사항을 테스트할 때만
> 사용해야 하며 **프로덕션에서는 지원되지 않습니다**. [Docker 릴리스 채널](docs/guides/DOCKER_GUIDE.md#release-channels)을
> 참조하세요.

**🥟 Bun**

표준 `bun install` 및 전역 설치(`bun install -g omniroute`)는 Bun 런타임 감지를 통해 지원됩니다.

- **내장 `bun:sqlite`**: OmniRoute는 Bun에서 실행될 때 Bun의 내장 `bun:sqlite` 드라이버를 사용하며, Node.js에서는 `better-sqlite3`로, 또는 `sql.js`로 대체됩니다.
- **개발 환경에서 Webpack 번들러 자동 선택**: 개발(`bun run dev`)에서는 Bun을 자동으로 감지하고 네이티브 V8 바인딩 비호환을 방지하기 위해 Turbopack 대신 Webpack을 사용합니다. 프로덕션 빌드(`bun run build`)는 Node에서와 동일하게 `OMNIROUTE_USE_TURBOPACK`을 정확히 따릅니다. 기본적으로 Turbopack을 사용하고, `OMNIROUTE_USE_TURBOPACK=0`으로 Webpack을 사용해 빌드할 수 있습니다(`Dockerfile.bun`에서는 이를 `--build-arg`로 노출합니다).
- **전용 Bun Dockerfile**: 네이티브 Bun 프로덕션 배포를 위한 다단계 `Dockerfile.bun`입니다(`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Bun으로 설치 및 실행
bun install
bun run dev
```

**🛠️ 소스에서 설치**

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
# Nix flakes 사용
nix develop
npm run dev

# 또는 devbox 사용
devbox run npm run dev
```

📖 [Docker 가이드](docs/guides/DOCKER_GUIDE.md) — Compose 프로필, Caddy HTTPS, Cloudflare 터널.

**🦭 Podman**

```bash
# 1. 바인드 마운트할 데이터 디렉터리 준비
mkdir -p data

# 2. Linux + 로컬 루트리스 Podman에서만 사용 (원격 Podman Machine 클라이언트에서는 절대 사용하지 않음):
podman unshare chown 1000:1000 ./data

# 3. 런타임 힌트를 설정하고, 로컬 Compose 이미지를 빌드한 다음 시작
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS 또는 Windows에서는 Podman이 원격 Podman Machine을 사용합니다. `podman unshare`를 건너뛰고
[토폴로지별 데이터 디렉터리 안내](../../../contrib/podman/README.md#data-directory-permissions-by-topology)를
따르세요.

📖 [Podman 가이드](../../../contrib/podman/README.md) — Compose 빌드, Podman Machine 및
Linux/systemd Quadlet 설정.

**로컬 개발**

소스 체크아웃에서 `npm ci`를 실행한 다음 `npm run setup:dev`를 실행하세요. 설정 명령은
검토된 개발 도구를 준비하고, 네이티브 종속성을 확인하며, `.env`를 생성하거나 업데이트하고,
Husky 훅을 설치합니다. `npm run dev`로 앱을 시작하세요.

대시보드가 없는 헤드리스 런타임을 사용하려면 Docker `base` 프로필(위 참조) 또는
[Termux 가이드](docs/guides/TERMUX_GUIDE.md)를 사용하세요. CLI와 웹 대시보드는
하나의 포트에서 동일한 프로세스가 제공하므로 현재 별도의 CLI 전용 패키지는 없습니다.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute 사용 예시

<a id="video-guides"></a>

## 동영상 가이드

커뮤니티 제작자들이 OmniRoute에 관한 수천 개의 동영상을 게시했습니다. 필요한 내용에 맞는 목록을 사용하세요.

### 설정 과정을 보고 싶은 경우

최근 둘러보기 가이드입니다. 각 링크는 2026-11-16에 YouTube의 oEmbed 엔드포인트를 통해 확인되었습니다.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| 제작자                                                            | 다루는 내용                                         | 게시일     | 스냅샷 시점 조회수 |
| ----------------------------------------------------------------- | --------------------------------------------------- | ---------- | -----------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code용 무료 LLM API로 OmniRoute 설치 및 구성 | 2026-11-04 |             55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT 및 Gemini를 OmniRoute에 연결            | 2026-10-23 |              1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute를 통해 Hermes Agent 실행(아랍어)          | 2026-11-05 |             12,711 |

### 조회수가 가장 높은 동영상을 보고 싶은 경우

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

|   # | <img width="2000" height="0" alt=""> 제작자                                      | 플랫폼         | 게시일     | 확인된 조회수 |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |     3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |     1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |     1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |       785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |       692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |       685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |       620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |       610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |       547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |       426,596 |

제작자 제목과 캡션은 각 제작자가 작성한 것입니다. 일부는 OmniRoute가 보장하는 것보다 더 많은 것을 약속할 수 있으며, 실제로 제공되는 내용은 제공업체의 할당량과 약관에 따라 결정됩니다.

### 수치를 확인하려면

| <img width="2000" height="0" alt=""> 플랫폼 |    동영상 |  확인된 조회수 |
| ------------------------------------------- | --------: | -------------: |
| YouTube                                     |     2,547 |     17,527,377 |
| Instagram                                   |       680 |     18,210,203 |
| TikTok                                      |       838 |     13,668,846 |
| **합계**                                    | **4,065** | **49,406,426** |

2026-12-23 기준 스냅샷: **고유 동영상 4,065개**(YouTube 2,547 · TikTok 838 · Instagram 680), **확인된 조회수 49,406,426회**, **채널 및 프로필 2,505개**입니다. 중복 항목은 표준 URL을 기준으로 통합하며, 가장 높은 조회수를 유지합니다. 아직 조회수가 집계되지 않은 동영상은 포함되지 않습니다. 수집 시간은 플랫폼마다 다릅니다.

### 동영상을 제작했다면

**OmniRoute에 관한 동영상을 제작하셨나요?** 링크와 함께 [이슈](https://github.com/cheaper-inference/OmniRoute/issues/new) 또는 [토론](https://github.com/cheaper-inference/OmniRoute/discussions)을 열어 주시면 여기에 추가하겠습니다.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# 커뮤니티 및 도움말

> 모든 것이 한곳에 있습니다 — 유지 관리자를 팔로우하거나, 커뮤니티에서 대화하거나, 이슈를 열어 보세요.

| 채널                                           | 위치 / 방법                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn — 유지 관리자 팔로우**           | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                           |
| 🐙 **GitHub — 릴리스 및 팁을 받으려면 팔로우** | [@diegosouzapw](https://github.com/diegosouzapw)                                                                    |
| 💬 **Discord**                                 | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                              |
| ✈️ **Telegram**                                | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                              |
| 🟢 **WhatsApp — 🌍 글로벌**                    | [그룹 참여](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                        |
| 🟢 **WhatsApp — 🇧🇷 브라질**                    | [그룹 참여](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                        |
| 🌍 **웹사이트**                                | [omniroute.online](https://omniroute.online)                                                                        |
| 🌍 **🌍StHub OmniRoute 커뮤니티(무료)**        | [sthub 포털](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                 |
| 📦 **소스 코드**                               | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                            |
| 🐛 **버그 신고**                               | [이슈 열기](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` 출력 첨부                |
| 🤝 **기여하기**                                | [CONTRIBUTING.md](CONTRIBUTING.md) · [브랜치 및 릴리스 모델](docs/ops/BRANCHING_MODEL.md) · `good first issue` 선택 |
| 💚 **프로젝트 후원**                           | [후원 방법 ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                    |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## 기술 스택

`release/v3.8.56`의 [`package.json`](../../../package.json)에 선언된 OmniRoute의 구성 기술입니다.

<table>
  <tr><th align="left">계층</th><th align="left">기술</th></tr>
  <tr><td nowrap><b>런타임</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x는 22.22.2부터, 24.x는 26.x까지). Bun 1.4.5는 일부 빌드 스크립트와 최선의 호환성 경로를 실행하는 용도로만 고정되어 있으며, 지원되는 런타임이 아닙니다</td></tr>
  <tr><td nowrap><b>언어</b></td><td>앱과 스트리밍 엔진(<code>src/</code> 및 <code>open-sse/</code>)에는 TypeScript 6을 사용하며, <code>bin/</code>의 <code>omniroute</code> CLI는 ES 모듈 JavaScript입니다</td></tr>
  <tr><td nowrap><b>프레임워크</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, 벤더링된 Keak CI UI Kit(<code>packages/ui-kit</code>) 포함</td></tr>
  <tr><td nowrap><b>데이터베이스</b></td><td>better-sqlite3를 통한 WAL 저널링을 사용하는 SQLite이며, 드라이버 대체 체인을 제공합니다 — <code>src/lib/db/</code>에 213개 모듈, 281개 마이그레이션</td></tr>
  <tr><td nowrap><b>메모리</b></td><td>SQLite FTS5 전문 검색 + 타입이 지정된 감쇠 기능을 사용하는 int8 양자화 벡터 임베딩; 선택 사항인 Qdrant</td></tr>
  <tr><td nowrap><b>스키마</b></td><td>Zod 4 — API 계약 및 MCP 도구 입력/출력 검증</td></tr>
  <tr><td nowrap><b>프로토콜</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129개 도구) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 클라이언트 호환성 지원</td></tr>
  <tr><td nowrap><b>스트리밍</b></td><td>Server-Sent Events (SSE) + WebSocket 브리지(<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>압축</b></td><td>RTK, Caveman, LLMLingua-2(기본적으로 ONNX, TinyBERT 사용), headroom 및 OmniGlyph를 포함한 15개의 기본 제공 엔진</td></tr>
  <tr><td nowrap><b>인증 및 보안</b></td><td>OAuth 2.0 (PKCE) + JWT + API 키 + MCP 범위 지정 인증 · 선택 사항인 Entra ID, OIDC 및 TOTP 로그인 · 저장 데이터 암호화를 위한 AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>스텔스</b></td><td>wreq-js — JA3 / JA4 TLS 지문 위장, 3단계 프록시</td></tr>
  <tr><td nowrap><b>복원력</b></td><td>공급자 회로 차단기, 연결 쿨다운, 모델 잠금, 지수 백오프, 적응형 승인</td></tr>
  <tr><td nowrap><b>로깅</b></td><td>pino — 요청 컨텍스트가 포함된 구조화된 JSON 로그</td></tr>
  <tr><td nowrap><b>테스트</b></td><td>Node.js 테스트 러너 + Vitest + Playwright — <code>tests/</code> 아래 9,500개 이상의 테스트 파일(단위, 통합, E2E, 보안, 생태계)</td></tr>
  <tr><td nowrap><b>플랫폼</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · 데스크톱(Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing(OIDC)을 통한 npm 게시 및 릴리스 시 Docker Hub 이미지 게시</td></tr>
  <tr><td nowrap><b>링크</b></td><td><a href="https://omniroute.online">웹사이트</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## 문서

번역 문서를 제외한 [`docs/`](docs/)의 모든 Markdown 파일과 저장소의 다른 위치에 있는 문서(기여 가이드, 변경 로그, 패키지 README, OpenAPI 파일)가 아래에 연결되어 있습니다. 검색 가능한 색인은 [`docs/README.md`](../../README.md)입니다. 66개 언어로 번역된 문서는 [`docs/i18n/`](../README.md)에 있습니다.

| 다음에 해당한다면…                                | <img width="2000" height="0" alt=""> 먼저 읽을 문서            | 그런 다음 찾아볼 문서          |
| ------------------------------------------------- | -------------------------------------------------------------- | ------------------------------ |
| OmniRoute를 처음 사용함                           | [문서 색인](../../README.md)                                   | [문서 13개](#docs-start)       |
| 서버를 배포하거나 운영함                          | [Docker 가이드](docs/guides/DOCKER_GUIDE.md)                   | [문서 24개](#docs-deploy)      |
| 요청 라우팅 방식을 제어하고 싶음                  | [Auto-Combo 엔진](docs/routing/AUTO-COMBO.md)                  | [문서 20개](#docs-routing)     |
| 지출 및 할당량을 추적하고 싶음                    | [비용 및 지출 추적](docs/guides/COST_TRACKING.md)              | [문서 10개](#docs-usage)       |
| 특정 프로바이더에 연결하려고 함                   | [프로바이더 레퍼런스](docs/reference/PROVIDER_REFERENCE.md)    | [문서 33개](#docs-providers)   |
| 토큰을 절약하거나 컨텍스트를 추가하고 싶음        | [압축 가이드](docs/compression/COMPRESSION_GUIDE.md)           | [문서 11개](#docs-compression) |
| 코딩 도구 또는 omniroute CLI를 사용함             | [CLI 통합](docs/guides/CLI-INTEGRATIONS.md)                    | [문서 17개](#docs-cli)         |
| API를 기반으로 개발함                             | [API 레퍼런스](docs/reference/API_REFERENCE.md)                | [문서 17개](#docs-api)         |
| OmniRoute를 확장하거나 트래픽을 모니터링하고 싶음 | [플러그인 마켓플레이스](docs/frameworks/PLUGIN_MARKETPLACE.md) | [문서 16개](#docs-extend)      |
| 프록시를 통해 업스트림 트래픽을 라우팅함          | [프록시 가이드](docs/ops/PROXY_GUIDE.md)                       | [문서 6개](#docs-network)      |
| 보안을 검토함                                     | [보안 정책](SECURITY.md)                                       | [문서 17개](#docs-security)    |
| 코드를 이해하고 싶음                              | [아키텍처](docs/architecture/ARCHITECTURE.md)                  | [문서 10개](#docs-internals)   |
| 기여하고 싶음                                     | [기여 가이드](CONTRIBUTING.md)                                 | [문서 25개](#docs-project)     |
| 에셋 관련 참고 사항을 찾고 있음                   | [플래그 아이콘](../../assets/flags/README.md)                  | [문서 1개](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### OmniRoute를 처음 사용하는 경우

설치하고, 첫 번째 프로바이더에 연결한 다음 대시보드를 알아봅니다. 주제: **시작하기**.

| 문서                                                           | <img width="2000" height="0" alt=""> 답변하는 내용                        | 파일                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------ |
| [문서 색인](../../README.md)                                   | 전체 문서 모음을 목적별로 그룹화한 탐색 가능한 색인                       | `docs/README.md`                           |
| [빠른 시작 가이드](docs/getting-started/QUICK-START.md)        | 설치하고, 적합한 프로바이더에 연결한 다음 IDE를 OmniRoute에 연결하는 방법 | `docs/getting-started/QUICK-START.md`      |
| [프로바이더 가이드](docs/getting-started/PROVIDERS-GUIDE.md)   | 프로바이더란 무엇이며 AI 모델을 OmniRoute에 연결하는 방법                 | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [무료 티어 가이드](docs/getting-started/FREE-TIERS-GUIDE.md)   | 프로바이더의 무료 액세스가 작동하는 방식과 이를 책임감 있게 결합하는 방법 | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo 가이드](docs/getting-started/AUTO-COMBO-GUIDE.md)  | 요청마다 OmniRoute가 모델을 선택하도록 하는 방법에 대한 초보자용 소개     | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [웹 쿠키 프로바이더](docs/getting-started/WEB-COOKIE-GUIDE.md) | API 키 대신 기존 브라우저 세션을 통해 AI 서비스를 사용하는 방법           | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [셀프 호스팅 가이드](../../getting-started/SELF_HOST_GUIDE.md) | Docker Compose를 사용한 5분 셀프 호스팅 배포                              | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [사용자 가이드](docs/guides/USER_GUIDE.md)                     | 프로바이더, 콤보, CLI 통합 및 배포                                        | `docs/guides/USER_GUIDE.md`                |
| [설정 가이드](docs/guides/SETUP_GUIDE.md)                      | 모든 설치 방법, CLI 도구 구성, MCP/A2A 설정 및 시간 제한 조정             | `docs/guides/SETUP_GUIDE.md`               |
| [기능 갤러리](docs/guides/FEATURES.md)                         | 모든 대시보드 섹션을 시각적으로 둘러보기                                  | `docs/guides/FEATURES.md`                  |
| [티어](docs/guides/TIERS.md)                                   | 라우팅을 위해 프로바이더를 세 가지 경제적 티어로 그룹화하는 방법          | `docs/guides/TIERS.md`                     |
| [문제 해결](docs/guides/TROUBLESHOOTING.md)                    | 설치 경고를 포함한 일반적인 문제와 해결 방법                              | `docs/guides/TROUBLESHOOTING.md`           |
| [제거 가이드](docs/guides/UNINSTALL.md)                        | 모든 설치 방법에 대한 완전한 제거                                         | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### 서버를 배포하거나 운영하는 경우

노트북, VPS, 컨테이너 플랫폼 또는 휴대폰에서 OmniRoute를 실행하고 구성합니다. 주제: **설치, 배포 및 구성**.

| <img width="2000" height="0" alt=""> 문서                         | 답변하는 내용                                                     | 파일                                      |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------- |
| [Docker 가이드](docs/guides/DOCKER_GUIDE.md)                      | Docker 실행, Compose 프로필, Caddy HTTPS, 터널 및 이미지 태그     | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman 가이드](../../../contrib/podman/README.md)                | Podman compose 및 Quadlet systemd 통합, SELinux 참고 사항         | `contrib/podman/README.md`                |
| [헤드리스 Linux VPS 번들](../../../contrib/vps/README.md)         | 데스크톱 없이 Linux VPS에서 게시된 서버 이미지 실행               | `contrib/vps/README.md`                   |
| [Windows 도우미](../../../contrib/windows/README.md)              | Windows 소스 체크아웃에서 OmniRoute를 실행하는 더블 클릭 스크립트 | `contrib/windows/README.md`               |
| [VM 배포](docs/ops/VM_DEPLOYMENT_GUIDE.md)                        | VM + nginx + Cloudflare를 사용한 엔드투엔드 배포                  | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io 배포](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                | 영구 스토리지를 사용하여 Fly.io에 배포                            | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes 배포](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)       | k3s 및 k8s용 Kustomize 오버레이와 Helm 차트                       | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [헤드리스 모드](../../guides/HEADLESS.md)                         | 대시보드 없이 `/v1/*` 프록시만 실행                               | `docs/guides/HEADLESS.md`                 |
| [Electron 데스크톱 가이드](docs/guides/ELECTRON_GUIDE.md)         | Windows, macOS 및 Linux용 데스크톱 앱                             | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron 앱 소스](../../../electron/README.md)                   | 데스크톱 래퍼의 빌드 및 패키징 방법                               | `electron/README.md`                      |
| [Termux 가이드](docs/guides/TERMUX_GUIDE.md)                      | Android에서 OmniRoute를 헤드리스 서버로 실행                      | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA 가이드](docs/guides/PWA_GUIDE.md)                            | 대시보드를 프로그레시브 웹 앱으로 설치                            | `docs/guides/PWA_GUIDE.md`                |
| [로컬 Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)       | 호스트에서 Ollama를 실행하면서 Docker에서 OmniRoute 실행          | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)        | Docker Model Runner를 로컬 제공자로 사용                          | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [브라우저 로그인 컨테이너](../../../docker/vnc-browser/README.md) | 대화형 웹 로그인이 필요한 제공자를 위한 격리된 브라우저           | `docker/vnc-browser/README.md`            |
| [원격 모드](docs/guides/REMOTE-MODE.md)                           | 범위가 지정된 토큰으로 노트북 CLI에서 원격 OmniRoute 제어         | `docs/guides/REMOTE-MODE.md`              |
| [터널 가이드](docs/ops/TUNNELS_GUIDE.md)                          | 터널을 통해 로컬 서버를 공개적으로 노출                           | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis 프로덕션 구성](docs/ops/REDIS_PRODUCTION_CONFIG.md)        | 캐시, 어피니티 및 다중 인스턴스 설정을 위한 선택적 Redis          | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [데이터베이스 가이드](docs/ops/DATABASE_GUIDE.md)                 | 스키마, 마이그레이션 및 데이터베이스 작업                         | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite 런타임](docs/ops/SQLITE_RUNTIME.md)                       | 시작 시 SQLite 드라이버가 확인되는 방식                           | `docs/ops/SQLITE_RUNTIME.md`              |
| [환경 변수](docs/reference/ENVIRONMENT.md)                        | 모든 `.env` 변수와 기본값                                         | `docs/reference/ENVIRONMENT.md`           |
| [기능 플래그](docs/reference/FEATURE_FLAGS.md)                    | 런타임 토글 및 변경 방법                                          | `docs/reference/FEATURE_FLAGS.md`         |
| [관리 인증](docs/guides/MANAGEMENT-AUTH.md)                       | 관리 라우트를 인증할 수 있는 네 가지 자격 증명 계열               | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n 가이드](docs/guides/I18N.md)                                | 67개 언어 지원, 번역 워크플로 및 RTL                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### 요청 라우팅 방식을 제어하려는 경우

콤보, 전략, 폴백 및 세 가지 복원력 메커니즘입니다. 주제: **라우팅, 콤보 및 복원력**.

| <img width="2000" height="0" alt=""> 문서                               | 답변하는 내용                                                          | 파일                                            |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------- |
| [자동 콤보 엔진](docs/routing/AUTO-COMBO.md)                            | 점수 요소, 전략, 모드 팩 및 자체 복구                                  | `docs/routing/AUTO-COMBO.md`                    |
| [구독 우선 라우팅](docs/routing/SUBSCRIPTION_LADDER.md)                 | 유료 연결보다 요금제에 포함된 연결 우선                                | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                    | 검증 가능한 무료 대상이 아닌 경우 모두 거부                            | `docs/routing/STRICT_ZERO_COST.md`              |
| [쿼터 공유 엔진](docs/routing/QUOTA_SHARE.md)                           | 공유 계정의 시간 기반 쿼터를 키 간에 분할                              | `docs/routing/QUOTA_SHARE.md`                   |
| [API 키 연결 기본 설정](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | 각 프로젝트를 자체 기본 계정으로 라우팅하고 대체 경로 제공             | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [모델 노출 허용/거부 목록](docs/routing/MODEL_EXPOSURE_LIST.md)         | `/v1/models`에서 광고할 모델 선별                                      | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [모델 인텔리전스](../../routing/MODEL_INTELLIGENCE.md)                  | 라우팅에 사용되는 크라우드소싱 ELO 품질 신호                           | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [추론 라우팅](docs/routing/REASONING_ROUTING.md)                        | 추론 요구 사항에 따라 라우팅하는 규칙                                  | `docs/routing/REASONING_ROUTING.md`             |
| [추론 재생](docs/routing/REASONING_REPLAY.md)                           | 후속 턴에서 추론 내용을 요구하는 제공자에게 해당 내용 재생             | `docs/routing/REASONING_REPLAY.md`              |
| [결정적 라우팅](../../routing/DETERMINISTIC_ROUTING.md)                 | 자체 호스팅 진입점에 대한 결정적 전략                                  | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [자체 호스팅 OpenAI 진입점](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)  | `/v1/chat/completions`를 자체 OpenAI 호환 서버로 라우팅                | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [유효한 빈 턴](../../routing/EMPTY_TURNS.md)                            | 표시되는 텍스트가 없는 어시스턴트 턴을 보존하는 방법                   | `docs/routing/EMPTY_TURNS.md`                   |
| [카오스 모드](docs/guides/CHAOS-MODE.md)                                | 하나의 작업을 여러 제공자에게 동시에 전송                              | `docs/guides/CHAOS-MODE.md`                     |
| [사고 예산](docs/guides/THINKING_BUDGET.md)                             | 제공자에게 전달되는 과정에서 클라이언트의 사고 및 추론 매개변수 재작성 | `docs/guides/THINKING_BUDGET.md`                |
| [복원력 가이드](docs/architecture/RESILIENCE_GUIDE.md)                  | 회로 차단기, 연결 쿨다운 및 모델 차단                                  | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [적응형 라우팅](docs/architecture/ADAPTIVE_ROUTING.md)                  | 라우팅 이벤트, 품질 피드백 및 설명 가능성                              | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [접수 레인](docs/architecture/admission-lanes.md)                       | 두 레인 시스템, 각 시스템의 게이트 및 보고 위치                        | `docs/architecture/admission-lanes.md`          |
| [라우팅 정책](docs/OMNIROUTE_ROUTING_POLICY.md)                         | 할당, 상태, 쿼터 및 지연 시간 규칙이 적용되는 순서                     | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [제공자 장애 조치](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                 | 재시도 결정 전에 장애를 분류하는 방법                                  | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [할당 인계](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                       | 할당과 제공자 쿼터의 차이                                              | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### 지출 및 쿼터를 추적하려는 경우

비용 추정, 쿼터 추적, 팀 예산 및 무료 티어 데이터입니다. 주제: **사용량, 쿼터 및 비용**.

| <img width="2000" height="0" alt=""> 문서                         | 답변하는 내용                                                         | 파일                                       |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ |
| [비용 및 지출 추적](docs/guides/COST_TRACKING.md)                 | 요청 비용의 추정, 기록 및 보고 방법                                   | `docs/guides/COST_TRACKING.md`             |
| [사용량, 할당량 및 지출](docs/guides/USAGE_QUOTA_GUIDE.md)        | 사용량 분석, 할당량 카드 및 키별 제한                                 | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [팀 비용 센터](../../guides/TEAM_COST_CENTERS.md)                 | 공유 예산으로 하나의 결제 소유자 아래에 키를 그룹화                   | `docs/guides/TEAM_COST_CENTERS.md`         |
| [키 템플릿](../../guides/KEY-TEMPLATES.md)                        | 재사용 가능한 비밀 정보가 없는 API 키 설정 스냅샷                     | `docs/guides/KEY-TEMPLATES.md`             |
| [캐시된 입력 보고](../../ops/CACHED_INPUT_REPORTING.md)           | 캐시 읽기 토큰이 분석에 표시되는 방식                                 | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [할당량 텔레메트리](docs/OMNIROUTE_QUOTA_TELEMETRY.md)            | 제공업체 할당량 텔레메트리와 회계 처리의 차이                         | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [무료 티어 및 무료 토큰 예산](docs/reference/FREE_TIERS.md)       | 게시된 할당량이 있는 34개 풀과 무료 액세스가 가능한 카탈로그 행 369개 | `docs/reference/FREE_TIERS.md`             |
| [무료 제공업체 순위](docs/guides/FREE_PROVIDER_RANKINGS.md)       | 무료 제공업체의 Arena ELO 순위 및 실제 트래픽 안정성                  | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [모니터링 및 관찰 가능성](docs/ops/MONITORING_GUIDE.md)           | 상태 엔드포인트, 메트릭 및 로그                                       | `docs/ops/MONITORING_GUIDE.md`             |
| [모니터링 및 비용 탐색](docs/architecture/MONITORING_SECTIONS.md) | 모니터링 및 비용 페이지의 구조                                        | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### 특정 제공업체에 연결하는 경우

특별한 설정이 필요한 제공업체를 위한 제공업체 카탈로그 및 가이드입니다. 주제: **제공업체**.

| <img width="2000" height="0" alt=""> 문서                                        | 답변하는 내용                                                        | 파일                                               |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                       | 등록된 모든 공급자의 생성된 카탈로그                                 | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Removed providers](docs/reference/REMOVED_PROVIDERS.md)                         | 운영자의 요청으로 제거된 공급자                                      | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | JSON 안전 공급자 기능 매니페스트                                     | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Claude Code 계정을 통해 Claude 모델 제공                             | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | `claude setup-token` 토큰으로 연결                                   | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | 인증된 claude.ai 세션을 통한 OpenAI 형식 요청                        | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | ChatGPT Web을 통해 Codex Responses 턴 연결                           | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web persistent CDP profile](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | 영구 Chrome DevTools 프로필 재사용                                   | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | OmniRoute를 통해 OpenAI Codex를 사용하는 두 가지 방법                | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | 실험적 Copilot 공급자와 관련 정책상의 주의 사항                      | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilot을 통한 OpenAI 형식 요청                        | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key and CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)               | IDE 세션 없이 OmniRoute 뒤에 Cursor 배치                             | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                              | OmniRoute가 컨테이너에서 실행될 때의 Cursor 공급자 설정              | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image generation](docs/providers/CURSOR_IMAGE.md)                        | `/v1/images/generations`에서 Cursor 플랜 이미지 사용                 | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                    | OmniRoute가 컨테이너에서 실행될 때의 Zed 계정 가져오기               | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                  | Google One AI (Antigravity) 계정 연결                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro setup](docs/guides/KIRO_SETUP.md)                                          | Kiro (AWS 호스팅 코딩 어시스턴트) 계정 추가                          | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouter Anthropic 호환 릴레이 설정                               | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba and Qwen families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba 및 Qwen 공급자 제품군이 분리되는 방식                        | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | ChatPlayground의 Azure, LMSYS 및 Perplexity 엔드포인트를 통한 라우팅 | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | 외부에서 호스팅되는 OpenAI 호환 게이트웨이                           | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | 관리형 MiniMax 구독 게이트웨이를 통한 채팅 라우팅                    | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate and Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                | Free-LLM 디렉터리에서 추가된 채팅 공급자                             | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth media](../../providers/grok-cli-media.md)                      | Grok Build 연결을 통한 이미지, 동영상 및 음성                        | `docs/providers/grok-cli-media.md`                 |
| [Grok image generation](../../guides/GROK_IMAGES.md)                             | `/v1/images/generations`의 Grok 이미지                               | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode image input](../../ops/ZCODE_IMAGES.md)                                   | ZCode 실행기를 위한 네이티브 이미지 블록                             | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | OmniRoute의 Anthropic 엔드포인트를 통해 실제 Claude Code 런타임 실행 | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal 네이티브 API](../../integrations/FAL_NATIVE.md)                             | 옵트인 fal 멀티모달 모델 API                                         | `docs/integrations/FAL_NATIVE.md`                  |
| [사용자 지정 JSON API 노드](docs/guides/CUSTOM_JSON_API.md)                      | OpenAI 형식을 사용하지 않는 JSON 엔드포인트 연결                     | `docs/guides/CUSTOM_JSON_API.md`                   |
| [CSV 또는 JSON에서 공급자 가져오기](docs/providers/CSV-IMPORT.md)                | 하나의 파일에서 여러 API 키 연결 생성                                | `docs/providers/CSV-IMPORT.md`                     |
| [브라우저 세션 동기화 확장 프로그램](../../guides/SESSION-SYNC-EXTENSION.md)     | 웹 공급자 세션을 동기화 상태로 유지                                  | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [세션 동기화 확장 프로그램 소스](../../../contrib/session-sync/README.md)        | 세션 쿠키를 동기화하는 Chrome 확장 프로그램 및 루프백 브리지         | `contrib/session-sync/README.md`                   |
| [사용자 지정 모델 유효성 검사](../../guides/MODEL-VALIDATION.md)                 | 모델을 추가하기 전에 `omniroute models test-add` 실행                | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### 토큰을 절약하거나 컨텍스트를 추가하려는 경우

프롬프트 압축 엔진, 컨텍스트 소스 및 영구 메모리입니다. 주제: **압축, 컨텍스트 및 메모리**.

| <img width="2000" height="0" alt=""> 문서                       | 답변하는 내용                                               | 파일                                             |
| --------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------ |
| [압축 가이드](docs/compression/COMPRESSION_GUIDE.md)            | 모드, 트리거 및 사전 예방적 압축 파이프라인                 | `docs/compression/COMPRESSION_GUIDE.md`          |
| [압축 엔진](docs/compression/COMPRESSION_ENGINES.md)            | 엔진 계약, 스택형 파이프라인 및 대시보드/API/MCP 인터페이스 | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK 압축](docs/compression/RTK_COMPRESSION.md)                 | 명령 출력 압축, 필터 및 원시 출력 복구                      | `docs/compression/RTK_COMPRESSION.md`            |
| [압축 규칙 형식](docs/compression/COMPRESSION_RULES_FORMAT.md)  | Caveman 및 RTK용 JSON 규칙 팩 스키마                        | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [압축 언어 팩](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)  | 언어 감지 및 Caveman 규칙 팩 작성                           | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [압축 확장](docs/compression/EXTENDING_COMPRESSION.md)          | 파이프라인에 자체 엔진 또는 단계 추가                       | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [위임된 컨텍스트 편집](docs/compression/CONTEXT_EDITING.md)     | Anthropic에 위임된 Claude 전용 컨텍스트 관리                | `docs/compression/CONTEXT_EDITING.md`            |
| [메모리](docs/frameworks/MEMORY.md)                             | FTS5 및 벡터를 사용하는 영구 대화형 메모리                  | `docs/frameworks/MEMORY.md`                      |
| [로컬 코퍼스 컨텍스트](docs/frameworks/LOCAL_CORPUS_CONTEXT.md) | 승인된 하나의 텍스트 파일 디렉터리를 컨텍스트로 노출        | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion 컨텍스트](docs/frameworks/NOTION_CONTEXT.md)            | Notion 워크스페이스를 컨텍스트 소스로 사용                  | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian 컨텍스트](docs/frameworks/OBSIDIAN_CONTEXT.md)        | Obsidian 볼트를 컨텍스트 소스로 사용                        | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### 코딩 도구 또는 omniroute CLI를 사용하는 경우

코딩 CLI 및 편집기를 구성하고 `omniroute` 명령을 사용합니다. 주제: **CLI 도구 및 코딩 에이전트**.

| <img width="2000" height="0" alt=""> 문서                                     | 답변하는 내용                                                | 파일                                          |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------- |
| [CLI 통합](docs/guides/CLI-INTEGRATIONS.md)                                   | 지원되는 각 도구의 `setup-*`, `configure` 및 `run`           | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI 도구 참조](docs/reference/CLI-TOOLS.md)                                  | 코딩 CLI 및 편집기의 도구별 설정 참고 사항                   | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code 구성](docs/guides/CLAUDE-CODE-CONFIGURATION.md)                  | 로컬 또는 원격 OmniRoute를 가리키도록 Claude Code 구성       | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI 구성](docs/guides/CODEX-CLI-CONFIGURATION.md)                      | OmniRoute를 백엔드로 사용하여 Codex CLI 사용                 | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode 통합](docs/frameworks/OPENCODE.md)                                  | OpenCode가 OmniRoute의 카탈로그를 읽는 방법                  | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 플러그인](docs/guides/OPENCODE-V2-PLUGIN.md)                     | `@omniroute/opencode-plugin-v2` 설치 및 구성                 | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 패키지](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 플러그인용 패키지 README                         | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin 패키지](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 플러그인용 패키지 README                         | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider 패키지](../../../@omniroute/opencode-provider/README.md)   | OpenCode용 레거시 구성 생성기                                | `@omniroute/opencode-provider/README.md`      |
| [OpenCode 세션 ID](../../reference/OPENCODE-SESSION-IDENTITY.md)              | OpenCode 대화 ID가 대화 차례 간에 유지되는 방법              | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | VS Code의 기본 Copilot Chat 선택기에 표시되는 OmniRoute 모델 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                | CLI용 복사 전용 대시보드 컴패니언                            | `docs/guides/CLI-COMPANION.md`                |
| [CLI 모델 카탈로그](../../guides/CLI-MANUAL-MODELS.md)                        | CLI에서 카탈로그를 읽고 수동 모델 메타데이터 관리            | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI 실행 계약](docs/guides/CLI-LAUNCH-CONTRACTS.md)                          | CLI ID, 실행 및 구성을 위한 공유 매니페스트                  | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI 스모크 테스트](../../guides/CLI-SMOKE-TESTS.md)                          | 설치된 코딩 CLI를 위한 격리된 하네스                         | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI 구성 미리 보기](../../security/CLI-CONFIGURATION.md)                     | 구성 미리 보기 및 쓰기 작업이 승인되는 방법                  | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI 시스템 ID 토큰](docs/security/CLI_TOKEN.md)                              | CLI 명령이 로컬 관리 API에 인증하는 방법                     | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### API를 기반으로 빌드하는 경우

HTTP API, OpenAPI, MCP, A2A, ACP 및 클라우드 에이전트. 주제: **API 및 에이전트 프로토콜**.

| <img width="2000" height="0" alt=""> 문서                            | 답변하는 내용                                                    | 파일                                       |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------ |
| [API 레퍼런스](docs/reference/API_REFERENCE.md)                      | 공개 `/v1` 표면 및 가장 많이 사용되는 관리 엔드포인트            | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI 사양](../../openapi.yaml)                                   | 기계 판독 가능한 OpenAPI 3.1 사양                                | `docs/openapi.yaml`                        |
| [OpenAI 호환성](../../reference/OPENAI_COMPATIBILITY.md)             | `/v1`의 OpenAI 형태 클라이언트 API                               | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [임베딩 운영 가이드](docs/reference/EMBEDDINGS.md)                   | `POST /v1/embeddings` 운영자 참고 사항                           | `docs/reference/EMBEDDINGS.md`             |
| [빠른 시작 코드 예제](../../../examples/quickstart/README.md)        | 복사하여 붙여 넣을 수 있는 Python, Node.js, PHP 및 cURL 스크립트 | `examples/quickstart/README.md`            |
| [릴레이 백엔드 전략](docs/reference/RELAY_BACKEND_STRATEGY.md)       | `/api/v1/relay/chat/completions`의 세 가지 릴레이 모드           | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [릴레이 문제 해결](docs/reference/RELAY_TROUBLESHOOTING.md)          | Vercel, Deno 및 Cloudflare 릴레이 문제                           | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server 가이드](docs/frameworks/MCP-SERVER.md)                   | 설치, 전송 방식 및 129개 도구 레퍼런스                           | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](../../../open-sse/mcp-server/README.md)          | MCP 도구, IDE 구성, Python/TS/Go 클라이언트                      | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)               | 문서를 Markdown으로 변환하는 MCP 서버 통합                       | `docs/integrations/MARKITDOWN_MCP.md`      |
| [통합 색인](../../integrations/README.md)                            | OmniRoute와 통합되는 외부 서비스 및 도구                         | `docs/integrations/README.md`              |
| [A2A Server 가이드](docs/frameworks/A2A-SERVER.md)                   | 에이전트 카드, 작업, 스킬 및 스트리밍                            | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                  | JSON-RPC 2.0 프로토콜, 스킬 및 작업 관리                         | `src/lib/a2a/README.md`                    |
| [에이전트 프로토콜 가이드](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | A2A, ACP 또는 클라우드 에이전트를 사용할 시점                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                        | 에이전트 클라이언트 프로토콜 레지스트리 및 CLI 런처              | `docs/frameworks/ACP.md`                   |
| [클라우드 에이전트](docs/frameworks/CLOUD_AGENT.md)                  | Codex Cloud, Cursor, Devin 및 Jules 오케스트레이션               | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                        | OmniRoute를 통해 IDE 에이전트 HTTPS 트래픽을 다시 라우팅         | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### OmniRoute를 확장하거나 트래픽을 모니터링하려는 경우

플러그인, 스킬, 임베디드 서비스, 웹훅, 내보내기 및 스튜디오. 주제: **확장 및 관찰**.

| <img width="2000" height="0" alt=""> 문서                              | 답변하는 내용                                             | 파일                                     |
| ---------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------- |
| [플러그인 마켓플레이스](docs/frameworks/PLUGIN_MARKETPLACE.md)         | 독립 실행형 서버 플러그인 및 설치 방법                    | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI 플러그인 시스템](docs/frameworks/PLUGINS.md)                      | `omniroute-cmd-*` 플러그인으로 `omniroute` CLI 확장       | `docs/frameworks/PLUGINS.md`             |
| [플러그인 SDK](docs/frameworks/PLUGIN_SDK.md)                          | 플러그인 API 참조                                         | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse 플러그인 예제](../../../examples/plugins/langfuse/README.md) | 라우팅된 모든 completion에 대해 Langfuse trace 생성       | `examples/plugins/langfuse/README.md`    |
| [Skills 프레임워크](docs/frameworks/SKILLS.md)                         | 모델과 운영자를 위한 재사용 가능한 기능                   | `docs/frameworks/SKILLS.md`              |
| [Agent Skills 카탈로그](docs/frameworks/AGENT-SKILLS.md)               | 에이전트에게 OmniRoute 사용 방법을 가르치는 SKILL.md 파일 | `docs/frameworks/AGENT-SKILLS.md`        |
| [임베디드 서비스](docs/frameworks/EMBEDDED-SERVICES.md)                | OmniRoute가 설치하고 감독하는 사이드카 도구               | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [라우터 백엔드](docs/architecture/ROUTER_BACKENDS.md)                  | 네이티브, Bifrost, CLIProxy 및 기타 백엔드를 위한 계약    | `docs/architecture/ROUTER_BACKENDS.md`   |
| [웹훅](docs/frameworks/WEBHOOKS.md)                                    | 플랫폼 이벤트에 대한 HTTP 웹훅                            | `docs/frameworks/WEBHOOKS.md`            |
| [로그 내보내기](docs/frameworks/LOG-EXPORT.md)                         | 호출 로그를 분석 저장소로 지속적으로 내보내기             | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                      | 라우팅 및 모델 품질 벤치마크                              | `docs/frameworks/EVALS.md`               |
| [트래픽 검사기](docs/frameworks/TRAFFIC_INSPECTOR.md)                  | LLM을 인식하는 HTTPS 트래픽 디버거                        | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)              | 대시보드 플레이그라운드                                   | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)          | 하나의 스튜디오에서 웹 검색 및 fetch 제공업체 사용        | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                      | 옵트인 방식의 서명된 무료 모델 카탈로그 오버레이          | `docs/frameworks/RADAR.md`               |
| [게이미피케이션](docs/frameworks/GAMIFICATION.md)                      | 로컬 XP, 연속 기록 및 리더보드                            | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### 프록시를 통해 업스트림 트래픽을 라우팅하는 경우

아웃바운드 프록시, 프록시 풀 및 이그레스 제어. 주제: **프록시 및 네트워크**.

| <img width="2000" height="0" alt=""> 문서                            | 답변하는 내용                                       | 파일                                 |
| -------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| [프록시 가이드](docs/ops/PROXY_GUIDE.md)                             | 업스트림 트래픽을 위한 HTTP, HTTPS 및 SOCKS5 프록시 | `docs/ops/PROXY_GUIDE.md`            |
| [이름이 지정된 대량 프록시 가져오기](../../ops/PROXY_BULK_IMPORT.md) | 이름이 지정된 여러 프록시를 한 번에 붙여넣기        | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [프록시 페이로드 트래픽](../../ops/PROXY_PAYLOAD_TRAFFIC.md)         | 프록시별 업로드 및 다운로드 페이로드 카운터         | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [로컬 proxy-core 구성](../../routing/PROXY_CORE_CONFIG.md)           | 구독에서 로컬 core 구성 생성                        | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [무료 프록시 API](docs/reference/FREE_PROXIES_API.md)                | 엄선된 무료 프록시 풀 및 해당 API                   | `docs/reference/FREE_PROXIES_API.md` |
| [이그레스 IP 제품군 정책](docs/security/EGRESS_POLICY.md)            | 프록시별 IPv4 또는 IPv6 강제                        | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### 보안을 검토하는 경우

인증, 가드레일, 강화 및 공급망. 주제: **보안 및 규정 준수**.

| <img width="2000" height="0" alt=""> 문서                    | 답변하는 내용                                      | 파일                                      |
| ------------------------------------------------------------ | -------------------------------------------------- | ----------------------------------------- |
| [보안 정책](SECURITY.md)                                     | 취약점 보고 및 지원 버전                           | `SECURITY.md`                             |
| [가드레일](docs/security/GUARDRAILS.md)                      | PII, 프롬프트 인젝션 및 모달리티 가드레일          | `docs/security/GUARDRAILS.md`             |
| [추론 인증 상태](../../security/INFERENCE_AUTH_POSTURE.md)   | `/v1/models` 및 추론 엔드포인트의 게이트 방식      | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [권한 부여 가이드](docs/architecture/AUTHZ_GUIDE.md)         | 경로 인식 및 기본 거부 방식의 권한 부여 파이프라인 | `docs/architecture/AUTHZ_GUIDE.md`        |
| [경로 가드 등급](docs/security/ROUTE_GUARD_TIERS.md)         | 관리 경로를 위한 세 가지 보호 등급                 | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                  | 클라이언트 API를 위한 Microsoft Entra ID 토큰      | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                | 응답을 읽을 수 있는 브라우저 오리진                | `docs/security/CORS.md`                   |
| [규정 준수 및 감사](docs/security/COMPLIANCE.md)             | 관리자 및 공급자 작업을 위한 감사 기록             | `docs/security/COMPLIANCE.md`             |
| [스텔스 가이드](docs/security/STEALTH_GUIDE.md)              | TLS 및 헤더 핑거프린트 처리                        | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY 복호화](docs/security/MITM-TPROXY-DECRYPT.md)   | 프록시 설정을 무시하는 CLI를 위한 투명 캡처        | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [차단 감지](docs/security/BAN_DETECTION.md)                  | 업스트림 오류에서 계정 차단 감지                   | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)          | agentrouter 업스트림의 키워드 기반 콘텐츠 필터     | `docs/security/AGENTROUTER_WAF.md`        |
| [오류 정제](docs/security/ERROR_SANITIZATION.md)             | 응답에 스택 추적이 포함되지 않도록 함              | `docs/security/ERROR_SANITIZATION.md`     |
| [공개 자격 증명](docs/security/PUBLIC_CREDS.md)              | 공개 업스트림 OAuth 값이 삽입되는 방식             | `docs/security/PUBLIC_CREDS.md`           |
| [공급망](docs/security/SUPPLY_CHAIN.md)                      | npm 및 Docker를 위한 출처 및 무결성 게이트         | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev 조사 결과](docs/security/SOCKET_DEV_FINDINGS.md) | 공급망 조사 결과에 대한 유지 관리자 증명           | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS 보안 기준선](../../security/LTS_SECURITY_BASELINE.md)   | v3.9.x LTS 라인을 위한 보안 준비                   | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### 코드를 이해하고 싶은 경우

시스템이 어떻게 구성되어 있고 어떻게 변경하는지 설명합니다. 주제: **아키텍처 및 내부 구조**.

| <img width="2000" height="0" alt=""> 문서                             | 답변하는 내용                             | 파일                                                |
| --------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------- |
| [아키텍처](docs/architecture/ARCHITECTURE.md)                         | 시스템 아키텍처, 데이터 흐름 및 내부 구조 | `docs/architecture/ARCHITECTURE.md`                 |
| [코드베이스 문서](docs/architecture/CODEBASE_DOCUMENTATION.md)        | 저장소에 존재하는 항목에 대한 단계별 설명 | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [저장소 맵](docs/architecture/REPOSITORY_MAP.md)                      | 코드의 각 부분이 위치한 곳                | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse 아키텍처](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)         | 스트리밍 엔진 작업 공간                   | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [수정 시나리오](../../architecture/MODIFICATION_SCENARIOS.md)         | 일반적인 변경을 위한 단계별 레시피        | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [디자인 시스템](docs/architecture/DESIGN_SYSTEM.md)                   | 시각적 아이덴티티 및 벤더 제공 UI 키트    | `docs/architecture/DESIGN_SYSTEM.md`                |
| [영속성 경계 ADR](docs/architecture/persistence-backend-boundary.md)  | `src/lib/db/` 뒤에서 플러그형 영속성 제공 | `docs/architecture/persistence-backend-boundary.md` |
| [클러스터 결정 사항](docs/architecture/cluster-decisions.md)          | 선택적 사이드카 프로필에 대한 제안        | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute와 대안 비교](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | 다른 오픈 소스 라우터와의 기능 비교       | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [다이어그램](../../diagrams/README.md)                                | Mermaid 소스 및 내보낸 SVG                | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### 기여하고 싶은 경우

작업이 프로젝트에 반영되는 방식과 릴리스가 생성되는 방식을 설명합니다. 주제: **기여, 품질 및 릴리스**.

| <img width="2000" height="0" alt=""> 문서                         | 답변하는 내용                                      | 파일                                             |
| ----------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ |
| [기여하기](CONTRIBUTING.md)                                       | 개발 환경 설정 및 지침                             | `CONTRIBUTING.md`                                |
| [행동 강령](CODE_OF_CONDUCT.md)                                   | 기여자 규약                                        | `CODE_OF_CONDUCT.md`                             |
| [변경 로그](CHANGELOG.md)                                         | 버전별 릴리스 기록                                 | `CHANGELOG.md`                                   |
| [로드맵](../../../ROADMAP.md)                                     | v3.9.0 LTS까지 및 그 이후의 계획된 마일스톤        | `ROADMAP.md`                                     |
| [개발자 환경](docs/DEVELOPER-ENVIRONMENT.md)                      | 개발 중 로컬 `.env` 동작 및 보안 비밀              | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [기여 골든 패스](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)            | PR을 위한 가장 작고 신뢰할 수 있는 개발 루프       | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [브랜치 및 릴리스 모델](docs/ops/BRANCHING_MODEL.md)              | PR의 대상과 `main` 및 태그의 의미                  | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree 격리](../../ops/WORKTREE_ISOLATION.md)                  | 작업별 하나의 worktree 및 브랜치                   | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [엄격한 규칙](../../ops/HARD_RULES_DETAIL.md)                     | 프로젝트의 엄격한 규칙에 대한 전체 내용 및 근거    | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main 브랜치 보호](docs/ops/BRANCH_PROTECTION_MAIN.md)            | 필수 보호 설정                                     | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                             | 프로젝트 자체의 병합 큐                            | `docs/ops/OMNI_QUEUE.md`                         |
| [병합 트레인 런북](docs/ops/MERGE_TRAIN.md)                       | 병합 큐 및 수동 병합 트레인 절차                   | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay 통합 큐](../../ops/RELAY_INTEGRATION_QUEUE.md)             | 사전 구성된 통합을 위한 선택적 큐 규칙             | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [품질 게이트](docs/architecture/QUALITY_GATES.md)                 | 모든 CI 품질 게이트                                | `docs/architecture/QUALITY_GATES.md`             |
| [품질 게이트 플레이북](docs/ops/QUALITY_GATE_PLAYBOOK.md)         | 게이트 시스템의 평가 및 재현 가이드                | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [품질 증거 계약](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | 릴리스 승인 보고서의 버전 관리 형식                | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [커버리지 계획](docs/ops/COVERAGE_PLAN.md)                        | 테스트 커버리지 전략                               | `docs/ops/COVERAGE_PLAN.md`                      |
| [빌드 경고](../../ops/BUILD_WARNINGS.md)                          | 예상되는 빌드 경고 및 Bun 문제 해결                | `docs/ops/BUILD_WARNINGS.md`                     |
| [릴리스 체크리스트](docs/ops/RELEASE_CHECKLIST.md)                | 릴리스 전 검증 단계                                | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                        | 큐와 릴리스 브랜치를 green 상태로 유지             | `docs/ops/RELEASE_GREEN.md`                      |
| [릴리스 전략](../../ops/RELEASE_STRATEGY.md)                      | LTS 레일, 채널 및 레이블                           | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                   | v3.8.59 종료 시 유지 관리자의 의사 결정 체크리스트 | `docs/ops/LTS_GO_NO_GO.md`                       |
| [성능 기준선](../../ops/PERF_BASELINE.md)                         | LTS 레일을 위한 재현 가능한 성능 기준선            | `docs/ops/PERF_BASELINE.md`                      |
| [호몰로게이션 스위트](docs/ops/HOMOLOGATION.md)                   | 실제 환경 E2E 검증                                 | `docs/ops/HOMOLOGATION.md`                       |
| [Runner box 운영](docs/ops/RUNNER_BOX.md)                         | 자체 호스팅 CI runner 운영                         | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### 에셋 관련 메모를 찾고 있다면

`docs/`에 보관된 이미지 에셋에 대한 메모입니다. 주제: **작업 기록**.

| 문서                                          | <img width="2000" height="0" alt=""> 답변하는 내용 | 파일                          |
| --------------------------------------------- | -------------------------------------------------- | ----------------------------- |
| [플래그 아이콘](../../assets/flags/README.md) | 언어 선택기에서 사용하는 국가 플래그               | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# 주요 기여자

> OmniRoute는 열정적인 오픈 소스 커뮤니티에 의해 만들어집니다. 이들은 프로젝트의 품질, 안정성 및 도달 범위에 직접적인 영향을 미치는 탁월한 기여를 해 왔습니다. **감사합니다.**

<a id="external-contributors-by-merged-pull-requests"></a>

### 병합된 pull request 기준 외부 기여자

<table>
  <tr><th align="center">순위</th><th align="left">기여자</th><th align="center">병합된 PR</th><th align="right">~변경된 줄</th></tr>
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

<sub>2026-11-16 15:55:12 UTC에 <code>release/v3.8.54</code>에서 집계했으며, 2026-11-17 00:12 UTC에 이후 병합을 다시 확인했습니다. 페이지가 매겨진 GitHub GraphQL 집계에는 병합된 PR이 10,685개 포함되어 있습니다. 이 중 저장소 소유자가 작성한 PR은 4,399개, Dependabot이 작성한 PR은 249개, 다른 봇/앱이 작성한 PR은 6개이며, <b>서로 다른 기여자 922명이 작성한 외부 PR은 6,031개</b>입니다. “변경된 줄”은 GitHub의 추가 줄 수와 삭제 줄 수를 합한 값으로, 이 표에 포함된 모든 PR에 대해 2026-11-17에 확인했으며 생성된 파일, 잠금 파일, 카탈로그, 번역 및 문서가 포함됩니다. 이는 변경량(churn)이지 작성자가 직접 작성한 LOC가 아닙니다. 이 표의 PR 2,716개 중 46개는 GitHub diff가 500,000줄을 초과한다고 보고합니다(예: 단일 provider 추가인 #13399는 변경된 파일을 2,347개로 표시함). 이로 인해 위의 일부 합계가 부풀려졌습니다. 동률은 공동 순위로 표시합니다.</sub>

<a id="github-attributed-commits"></a>

### GitHub에서 귀속한 커밋

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub 기여로 집계된 커밋 429개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub 기여로 집계된 커밋 345개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub 기여로 집계된 커밋 230개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 222개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 202개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 137개</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 128개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 117개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 108개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 75개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 70개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 69개</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 68개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 68개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 62개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 51개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 49개</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub 기여로 집계된 커밋 49개</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC에 재확인함: GitHub 기여로 집계된 커밋은 저장소 Contributors API가 <code>release/v3.8.54</code> 기본 브랜치에 대해 보고한 결과입니다. API는 944개의 식별자(사용자 430명, 봇 2개, 익명 512개)를 반환했으며, 이 표에서는 유지 관리자, 봇 및 익명 식별자를 제외하고 공동 순위를 유지합니다. 이 표는 위의 병합된 PR 순위 및 아래의 Git 메타데이터 조사 결과와는 별개입니다.</sub>

> 🙏 이러한 기여자들의 기능, 버그 수정, 인프라 개선은 OmniRoute를 안정적이고 풍부한 기능을 갖춘 도구로 만드는 **핵심 요소**입니다. 모든 풀 리퀘스트, 모든 테스트 케이스, 모든 i18n 번역 파일이 중요합니다. 오픈 소스는 이들과 같은 사람들이 만들어 갑니다.

</div>

---

<br/>

<a id="sponsors"></a>

## 후원자

<div align="center">

OmniRoute를 자비로 후원해 주시는 모든 분께 진심으로 감사드립니다 — 여러분의 모든 후원이 프로젝트를 무료이자 독립적으로 유지하고 계속 발전시킵니다.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 현재 월간 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 현재 월간 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 현재 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 현재 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 과거 월간 후원자</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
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
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 과거 일회성 후원자</sub>
    </td>
  </tr>
</table>

<sub>… 그리고 익명으로 남기를 선호하는 다른 후원자분들께도 감사드립니다 💛</sub>

<sub>2026-11-17에 GitHub Sponsors GraphQL API를 통해 공개 GitHub Sponsors 후원 내역을 재검증했습니다. 전체 17건 중 공개 후원은 13건(현재 후원 4건, 과거 후원 9건)입니다. 위의 현재 후원자 라벨은 GitHub의 <code>isActive</code> 상태에 따라 결정됩니다. 과거 공개 일회성 후원자에게도 계속 감사의 뜻을 전하며, 비공개 후원자는 익명으로 표시됩니다. Ko-fi, Buy Me a Coffee, Liberapay, PIX 및 암호화폐 후원은 공개 후원자 기록이 없으므로 표시되지 않습니다.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 후원자가 되어 주세요 →</a></b> — 여러분의 모든 후원이 OmniRoute를 무료이자 독립적으로 유지합니다.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200명 이상의 기여자

</div>

[![기여자](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17에 <code>release/v3.8.54</code> 커밋 <code>a9539085bd</code>에서 감사됨(13,520개 커밋, 전체 기록): <b>정규화된 인간 Git ID 1,317개</b> — 943개는 커밋 작성자(메인테이너 포함)로 나타나며, 374개는 명시적인 <code>Co-authored-by</code> 트레일러에만 나타납니다. 이 집계에는 <code>.mailmap</code>이 적용되고, 이메일 주소를 대소문자를 구분하지 않고 비교하며, 숫자 형식과 일반 GitHub noreply 주소는 동일한 핸들을 인코딩하는 경우에만 통합합니다. 또한 138개의 봇/에이전트/서비스/자리 표시자 ID와 이메일 주소가 아닌 트레일러 값을 제외하며, 표시 이름이 일치한다는 이유만으로 일반 이메일 주소를 병합하지 않습니다. 이전 수치(<code>1c7135e0fb</code>에서 1,074개)는 해당 커밋의 12,041개 커밋 중 7,972개만 포함된 기록에서 측정되었습니다. 이 방법을 <code>1c7135e0fb</code>의 전체 기록에 다시 적용하면 1,235개가 되므로, 이후의 증가는 느슨한 방법 때문이 아니라 새로운 기여자 때문입니다. 위 이미지는 GitHub Contributors API(944개 ID)에서 생성되었으며 Git 집계보다 적은 수의 얼굴을 보여 줍니다.</sub>

<a id="how-to-contribute"></a>

### 기여 방법

1. 저장소를 포크합니다
2. **활성** `release/vX.Y.Z` 팁에서 분기합니다(`main`이 아님) — [브랜치 및 릴리스 모델](docs/ops/BRANCHING_MODEL.md) 참조
3. 기능 브랜치를 생성합니다(`git checkout -b feat/amazing-feature`)
4. 변경 사항을 커밋합니다(`git commit -m 'feat: add amazing feature'`)
5. 브랜치에 푸시합니다(`git push origin feat/amazing-feature`)
6. **base = 해당 `release/vX.Y.Z` 브랜치**로 풀 리퀘스트를 엽니다

자세한 지침은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요.

<a id="releasing-a-new-version"></a>

### 새 버전 릴리스

```bash
# 릴리스를 생성합니다 — npm publish가 자동으로 실행됩니다
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## 별표

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="별표 기록 차트" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## 감사의 말

OmniRoute는 거인들의 어깨 위에 서 있습니다. **[9router](https://github.com/decolua/9router)**의 포크이자 Go 프로젝트 **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)**의 TypeScript 포트로 시작했으며, 그곳에서부터 아래의 각 서브시스템은 먼저 길을 닦은 오픈 소스 프로젝트에서 영감을 받았습니다. 각각의 프로젝트는 OmniRoute의 구체적인 구성 요소를 형성하는 데 기여했습니다. 이 모든 프로젝트에 감사의 마음을 전합니다. 🙏

> ⭐ 별 수는 2026년 11월 16일 GitHub REST API를 통해 확인되었습니다. 이 프로젝트들에 별을 눌러 주세요. 별 수는 해당 날짜의 정확한 스냅샷이며 자연스럽게 변경될 수 있습니다. GrokBridge는 해당 날짜에 HTTP 404를 반환했으며, 이에 대한 출처 표기는 유지합니다.

<a id="lineage--gateway"></a>

### 계보 및 게이트웨이

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>이 포크가 기반으로 구축된 최초의 프로젝트로, 여기에서 멀티모달 API와 완전한 TypeScript 재작성이 추가되었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>이 JavaScript / TypeScript 포트에 영감을 준 Go 구현입니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>공개 가격 데이터 세트를 통해 비용 추적 동기화에 데이터를 제공하고, 프로바이더 정규화 모델을 통해 라우팅 방식에 영향을 준 AI 게이트웨이입니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>브라우저 세션, 응답 프레이밍, 사용량 및 웹 검색 어댑터를 포함하여, 벤더링된 ChatGPT Web → Codex Responses 브리지에 MIT 소스를 적용했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>스트림 복구, 사고 없음 별칭, 대체 웹 검색, 슬라이딩 윈도우 제한, 로그 비식별화 및 강화된 런처 흐름에 패턴을 포팅했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer의 도구 선택, 출력 제약 및 도구 커밋 패턴을 네이티브 Cursor 실행기에 맞게 적용했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>신규 로그인 및 갱신 토큰 순환 패턴을 Codex OAuth 재인증에 포팅했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code 호환 변환 기본값과 결제 헤더 동작을 OmniRoute의 구성 기반 브리지에 일반화했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Grok 모델 매핑, 가짜 TypeError Statsig 생성기, 요청 및 디바이스 기본값, NDJSON 응답 프로세서가 OmniRoute의 Grok Web 실행기에 실질적으로 적용되었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged의 주요 간접 코드 출처이며, 해당 프로젝트의 모델, 헤더, 페이로드, Statsig 및 프로세서 구현은 Grok Web 계보에 보존되어 있습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>TQZHR과 grok2api-merged를 거쳐 이어진 Grok 페이로드 및 디바이스 기본값, Statsig 생성기, <code>result.response</code> 프로세서의 기반 MIT 소스입니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged가 프록시 풀 계층의 출처로 명시한 간접 소스입니다. OmniRoute는 해당 계보 고지를 유지하지만, 제한된 Grok Web 실행기에 프록시 풀을 포팅했다고 주장하지 않습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>쿠키 인증 방식의 Grok 프록시와 <code>result.response.token</code> 스트리밍 패턴이 OmniRoute의 Grok Web 전송 방식에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>최초의 Grok Web 구현으로서 HTTP/브라우저 업스트림 설계를 검토하는 데 참고되었습니다. 직접적인 HTTP 경로는 GrokProxy에서 파생되었으므로 독립적인 코드 포팅은 주장하지 않습니다.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### 컨텍스트 및 토큰 압축 — 엔진---

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>바이럴 문구인 "왜 많은 토큰을 사용하나, 적은 토큰으로도 충분한데"를 구현한 프로젝트 — 동굴인식 화법 철학이 표준 압축 모드와 30개 이상의 불필요한 표현 제거/축약 규칙의 기반이 되었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>고성능 명령 출력 압축 — RTK 엔진, JSON 필터 DSL, 원시 출력 복구 및 RTK → Caveman 스택형 파이프라인에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>가역적 컨텍스트 압축(SmartCrusher) — <code>headroom</code> 엔진과 <code>ccr</code> 검색 마커 패턴에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>프롬프트 압축 연구(LLMLingua / LLMLingua-2) — 비동기식, 코드 안전, 실패 시 원본 사용 방식의 <code>llmlingua</code> 엔진에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>LLMLingua 엔진의 워커 스레드 백엔드로 사용되는 JS/ONNX 포트(MobileBERT / XLM-RoBERTa)입니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR 토큰 압축 — 브라질 포르투갈어 문법에 맞게 조정된 중복 표현 축소 및 불필요한 표현 제거 기능으로 pt-BR 언어 팩을 지원합니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>바이럴한 "게으른 시니어 개발자" YAGNI 코더 스킬 — <b>less-code</b> Output Style에 영감을 주었습니다. 이는 Caveman의 간결한 문체에 대응하는 출력 축으로, _생성된_ 코드를 줄이는 가장 작은 동작 변경 방식을 유도합니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>행동 우선의 ADHD 친화적 응답 스타일을 OmniRoute의 5개 언어 전반에 걸친 간결한 출력 스타일에 적용했습니다.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### 압축 형식, 토큰 연구 및 코드 인식 도구

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — 열 기반의 헤더+행 모델이 표 형식 압축 단계를 구성하는 데 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>간결한 그래프 형식과 일반 프로필 설계가 OmniRoute의 표 형식 압축 및 Headroom 코덱 형식에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT TypeScript 구현을 Headroom 일반 프로필 코덱으로 직접 벤더링하고 확장했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite 캐시와 세션별 컨텍스트 델타 — <code>session-dedup</code> 엔진에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash 출력 압축 및 MCP 프로필 — 압축 중단 규율과 MCP 도구 매니페스트 축소에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>콘텐츠 인식 및 파일 형식별 출력 압축과 실패 인식형 중단 방식 — 형식별 디스패치와 최소 이득 미달 시 건너뛰기를 검증했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"유령 토큰 찾기" — 오프로드 및 복구 가능한 핸들 패턴이 CCR 오프로드 구상에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>세션 그래프 및 턴 간 줄 중복 제거 청사진이 session-dedup 설계에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust 열 기반 JSON, 콘텐츠 주소 기반 검색 및 메시지 간 중복 제거 — <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> 엔진 설계와 캐시 안정적인 "압축 형식은 위치와 무관하다"는 불변 조건을 검증했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP 도구 스키마/설명 압축 — MCP 도구 매니페스트 카디널리티 축소에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider 스타일의 리포지토리 맵 순위 지정 — 리포지토리 맵 및 검색 순위 지정 탐색에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP를 통한 선언적 셸 출력 축소 — 선언적 bash 출력 압축을 검증했습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API 도구 키트 — 문자열, 템플릿 및 정규식 리터럴을 보존하는 파서 기반 주석 제거에 영감을 주었습니다.</td></tr>
</table>

<a id="memory--rag"></a>

### 메모리 및 RAG

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>범용 메모리 계층 — 프록시를 쓰기/읽기 경계로 사용하는 모델이 메모리 아키텍처에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>계층화된 메모리를 사용하는 상태 유지 에이전트 — Context Control & Recovery (CCR) 계층 모델에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>반복적으로 발생하는 16가지 RAG/LLM 실패 모드의 ProblemMap 분류 체계 — 문제 해결 가이드에서 사용하는 공통 용어에 영감을 주었습니다.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### 트래픽 검사, MITM 및 투명 프록시

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>코딩 어시스턴트 ↔ LLM 트래픽의 MITM 가로채기/분석은 초기 Traffic Inspector 요구 사항에 영향을 주었습니다. 이전에 도출된 네 가지 모듈 — SSE 병합, 대화 정규화, 시크릿 마스킹 및 헤더 정리 — 은 공개 프로토콜 표준을 기반으로 한 독립적인 클린룸 구현으로 대체되었습니다. 두 호스트 패스스루 표면(<code>passthrough.ts</code> 및 <code>_internal/bypass.cjs</code>)은 OmniRoute 내부에서 독립적으로 분류된 구현으로 계속 유지되며, 해당 대체 작업의 일부로 다시 작성되지 않았습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>프로세스별 투명 프록시 라우팅 — 충돌 안전 MITM 해제, 소켓 유휴 시간 제한, <code>/proc</code> 프로세스 귀속 및 TPROXY 캡처에 영감을 주었습니다.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### 모델 데이터, 관측 가능성 및 UI

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI 모델 사양, 가격 및 기능을 제공하는 공개 데이터베이스 — 모델 카탈로그에 기본적으로 동기화됩니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>실시간 Compression Studio 및 Combo/Routing Studio를 구동하는 노드 기반 그래프 라이브러리입니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio의 실시간 워크플로 그래프 시각화는 Studios의 실시간 캐스케이드 뷰에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>트레이스 → 스팬 → 생성 관측 가능성 모델이 Compression Studio 폭포수에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio 서비스 메시 관측 가능성 — Routing/Combo Studio의 회로 차단기 배지 및 오류 엣지 시각화에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>대시보드 전반에서 공급자 아이콘으로 렌더링되는 AI/LLM 브랜드 로고를 제공합니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README 언어 선택기에서 사용하는 MIT 라이선스 SVG 국기를 제공합니다.</td></tr>
</table>

<a id="security"></a>

### 보안

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>보안을 기본값으로 제공하는 엄선된 라이브러리 목록으로, 보안 관련 선택(Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink)을 안내합니다.</td></tr>
</table>

<a id="complementary-tools"></a>

### 보완 도구

<table>
  <tr><th align="left">프로젝트</th><th align="center">⭐</th><th align="left">OmniRoute에 영감을 준 방식</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>요청 중복 제거, 긴급 무비용 폴백, 플러그형 Auto-Combo 전략 및 다국어 의도 분류에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>계정 인식 모델 재매핑, 실행 파일 경로 검증 및 플랜 레이블 동작이 OmniRoute의 Antigravity 런타임에 영향을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>간결한 할당량 재설정 카운트다운 형식이 OmniRoute의 해당 공급자 제한 표시에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>ACP 통합이 설치된 CLI 에이전트의 자동 감지 기능에 영감을 주었습니다.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build 할당량 표면을 식별했으며, 이후 OmniRoute에서 라이브 와이어 형식을 독립적으로 검증하고 수정했습니다.</td></tr>
</table>

<a id="license"></a>

## 라이선스

MIT 라이선스 - 자세한 내용은 [LICENSE](../../../LICENSE)를 참조하세요.

---

<div align="center">

**[⬆ 맨 위로 돌아가기](#omniroute--the-free-ai-gateway)** · 오픈 소스 AI 커뮤니티를 위해 ❤️로 만들었습니다.

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a>가 제작 · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT 라이선스 · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- 커뮤니티 Q&A를 위한 GitHub Discussions가 활성화되어 있습니다 -->

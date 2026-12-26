# README (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — Darmowa bramka AI

**Utworzona przez [Diego Souzę](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Nigdy nie przestawaj programować. Każde narzędzie AI → 541 dostawców — 140+ z bezpłatną ofertą — przez jeden endpoint. Claude Code, Codex, Cursor, Cline, Copilot i Antigravity w bezpłatne Claude / GPT / Gemini z automatycznym przełączaniem awaryjnym. Kompresja warstwowa RTK + Caveman oszczędza 15–95% tokenów (średnio ~89%) — nigdy nie osiągaj limitów. 541 dostawców AI · 140+ z bezpłatną ofertą · 22 strategie routingu · $0 na start. ~11,8B bezpłatnych tokenów miesięcznie po zsumowaniu każdego wiersza katalogu, w tym zakończonych ofert"/>

<br/>

**~11,8B\* bezpłatnych tokenów miesięcznie. 541 dostawców, 78 z bezpłatnym dostępem. 311 różnych bezpłatnych modeli.**

OmniRoute udostępnia bezpłatne pule dziesiątek dostawców AI za pośrednictwem jednego interfejsu API `/v1`, wraz z płatnymi kluczami oraz dowolnym niestandardowym endpointem zgodnym z OpenAI lub Anthropic. Dla każdego żądania wybiera trasę i przechodzi do kolejnego dostawcy, gdy jeden z nich osiągnie swój limit. Śledzi każdy limit, dzięki czemu wiesz, ile jeszcze pozostało, a kompresja promptów pozwala wykorzystać każdy limit dłużej. Wszystko to jest bezpłatne i ma otwarty kod źródłowy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="Panel OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="Obejrzyj film o OmniRoute" width="820"/>
</a>

[![wersja npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![pobrania npm miesięcznie](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Pobrania obrazów Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Najnowsze wydanie](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Pobrania zasobów wydania](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Gwiazdki](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![Licencja: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="Zainstaluj OmniRoute za pomocą npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Uruchom OmniRoute za pomocą Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="Pobierz OmniRoute dla macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Pobierz OmniRoute dla Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Pobierz OmniRoute dla Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11,8B\* bezpłatnych tokenów miesięcznie w bezpłatnych pulach dostawców zewnętrznych

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="Karta bezpłatnego budżetu OmniRoute. ~11,8B bezpłatnych tokenów miesięcznie po zsumowaniu każdego wiersza katalogu, w tym zakończonych ofert; ~135M miesięcznie przy jednokrotnym uwzględnieniu każdego współdzielonego limitu. Do ~266M w pierwszym miesiącu dzięki jednorazowym kredytom za rejestrację. 34 pule z opublikowanym limitem oraz 369 wierszy katalogu z bezpłatnym dostępem za jednym endpointem, katalog skontrolowany 2026-12-16. Pasek pokazuje, skąd pochodzi rzeczywista liczba — jeden segment na pulę. Kredyty za rejestrację i bezpłatni dostawcy bez limitu tokenów są wymienieni osobno i nigdy nie są do niej dodawani. Aktualnie wykorzystane i pozostałe tokeny są dostępne pod /dashboard/free-tiers."/>

</div>

> **Wszystko tutaj jest bezpłatne. Dostęp do aktualnego katalogu wymaga jednego oznaczenia repozytorium GitHub gwiazdką. Inne katalogi pobierają opłaty od US$ 19 rocznie do US$ 49 za dożywotni dostęp do aktualnych danych.**
> <br/>
> <br/> **Korzystaj z własnych kont dostawców.** Są to bezpłatne pule dostawców zewnętrznych, a nie przydział tokenów od OmniRoute. Zarejestruj się, uzyskaj dane uwierzytelniające tam, gdzie dostawca ich wymaga, i połącz te konta, z których możesz korzystać. Każdy dostawca ustala własne limity, dostępność i warunki.
> Animowane podsumowanie aktualnej strony `/dashboard/free-tiers`. Jak liczona jest każda wartość: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Katalog ostatnio skontrolowano 2026-12-16. Wartości zmieniają się w obie strony. Dostawca kończy bezpłatną pulę i rzeczywista liczba spada. Pojawia się nowy dostawca i liczba rośnie. Publikujemy wartości obliczone przez katalog, nigdy zaokrąglony w górę najlepszy przypadek.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 W 67 językach</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="English (en)" title="English (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="Português — Brasil (pt-BR)" title="Português — Brasil (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="Português (pt)" title="Português (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="Español (es)" title="Español (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="Français (fr)" title="Français (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="Italiano (it)" title="Italiano (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="Deutsch (de)" title="Deutsch (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="Nederlands (nl)" title="Nederlands (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="Русский (ru)" title="Русский (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="Українська (uk-UA)" title="Українська (uk-UA)"></a>
  <a href="README.md"><img src="../../assets/flags/pl.svg" width="30" alt="Polski (pl)" title="Polski (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="Čeština (cs)" title="Čeština (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="Slovenčina (sk)" title="Slovenčina (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="Română (ro)" title="Română (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="Magyar (hu)" title="Magyar (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="Български (bg)" title="Български (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="Dansk (da)" title="Dansk (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="Suomi (fi)" title="Suomi (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="Norsk (no)" title="Norsk (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="Svenska (sv)" title="Svenska (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="中文 — 简体 (zh-CN)" title="中文 — 简体 (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="中文 — 繁體 (zh-TW)" title="中文 — 繁體 (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="日本語 (ja)" title="日本語 (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="한국어 (ko)" title="한국어 (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="ไทย (th)" title="ไทย (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="Tiếng Việt (vi)" title="Tiếng Việt (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="Bahasa Indonesia (id)" title="Bahasa Indonesia (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="Bahasa Melayu (ms)" title="Bahasa Melayu (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="हिन्दी (hi)" title="हिन्दी (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ગુજરાતી (gu)" title="ગુજરાતી (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="मराठी (mr)" title="मराठी (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="தமிழ் (ta)" title="தமிழ் (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="తెలుగు (te)" title="తెలుగు (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="বাংলা (bn)" title="বাংলা (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="اردو (ur)" title="اردو (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="فارسی (fa)" title="فارسی (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="العربية (ar)" title="العربية (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="עברית (he)" title="עברית (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="Türkçe (tr)" title="Türkçe (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="Azərbaycan (az)" title="Azərbaycan (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="Kiswahili (sw)" title="Kiswahili (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="Ελληνικά (el)" title="Ελληνικά (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="Hrvatski (hr)" title="Hrvatski (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="Српски (sr)" title="Српски (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="Lietuvių (lt)" title="Lietuvių (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="Eesti (et)" title="Eesti (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="Latviešu (lv)" title="Latviešu (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="Slovenščina (sl)" title="Slovenščina (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="Malti (mt)" title="Malti (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="Gaeilge (ga)" title="Gaeilge (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ಕನ್ನಡ (kn)" title="ಕನ್ನಡ (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="മലയാളം (ml)" title="മലയാളം (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ଓଡ଼ିଆ (or)" title="ଓଡ଼ିଆ (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ਪੰਜਾਬੀ (pa)" title="ਪੰਜਾਬੀ (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="नेपाली (ne)" title="नेपाली (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="සිංහල (si)" title="සිංහල (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="မြန်မာ (my)" title="မြန်မာ (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="ខ្មែរ (km)" title="ខ្មែរ (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Yorùbá (yo)" title="Yorùbá (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="አማርኛ (am)" title="አማርኛ (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="Oʻzbekcha (uz)" title="Oʻzbekcha (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="ქართული (ka)" title="ქართული (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="Հայերեն (hy)" title="Հայերեն (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="Bosanski (bs)" title="Bosanski (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### Dołącz do społeczności

**👋 Obserwuj twórcę — jako pierwszy dowiaduj się o nowych dostawcach, wydaniach i wskazówkach:**

[![Obserwuj Diego na LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![Obserwuj @diegosouzapw na GitHubie](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Polska](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Strona internetowa](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**Pytania, wskazówki dotyczące dostawców, plan rozwoju i pomoc → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Globalny](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brazylia](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Oficjalny kanał](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Gwiazdki](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Ranking według historii gwiazdek](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![Ranking GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![Brama LLM typu open source](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="Ranking bram LLM typu open source według liczby gwiazdek GitHub: pięć najlepszych, z wyszczególnionym wyłącznie OmniRoute. Aktualizowany codziennie za pomocą API GitHub."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## Brama wciąż się rozwija

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="Ścieżka wydań OmniRoute. Okno przygotowań: v3.8.50 do v3.8.53 (rejestr, dekompozycja, tryb bezgłowy) oraz v3.8.54 (infrastruktura wydań, ostatnie wydanie przygotowawcze). Okno walidacji, najpierw poprawki, a usprawnienia nadal są wdrażane: v3.8.55 testy charakteryzujące i wartości graniczne, v3.8.56 testy canary i punkt odniesienia wydajności, v3.8.57 przegląd bezpieczeństwa i zgodności, v3.8.58 próba generalna wydania 3.9.0, v3.8.59 ostateczne zamrożenie i GO/NO-GO. Następnie v3.9.0 LTS: stabilna linia stable/v3, a v4 otwiera się na develop. Nie ma wersji v3.8.60."/>

<p align="center"><b><a href="../../../ROADMAP.md">Mapa drogowa</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">Strategia wydań</a> · <a href="../../ops/LTS_GO_NO_GO.md">Lista kontrolna GO/NO-GO dla LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Okno wsparcia LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## Zainstaluj, połącz dostawcę, a następnie kieruj ruch przez jeden endpoint

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="Cztery kroki korzystania z OmniRoute. Zainstaluj za pomocą npm install -g omniroute, uruchom omniroute, połącz dostawcę i utwórz klucz API w panelu, a następnie wywołaj http://localhost:20128/v1 z modelem auto."/>

```bash
# Po połączeniu dostawcy utwórz klucz OmniRoute w Panelu → Klucze API:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` wymaga odpowiedniej trasy. Świeża instalacja może nie mieć żadnych odpowiednich celów bezkluczowych, a dostawca bezkluczowy może odrzucać klientów zewnętrznych. Dostawcy oznaczeni jako `tos: avoid`, w tym Kiro, są domyślnie wykluczeni z automatycznego routingu; połączenie konta nie zmienia tego ustawienia. Przed wyborem dostawcy zapoznaj się z [Przewodnikiem po bezpłatnych pakietach](docs/getting-started/FREE-TIERS-GUIDE.md).</sub>

<sub>Skrypty szybkiego uruchomienia do kopiowania i wklejania dla **Python, Node.js, PHP i cURL**: [`examples/quickstart/`](../../../examples/quickstart/). Wersja krok po kroku: [Szybki start](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# Obietnica

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="The Promise — Jeden endpoint i 541 dostawców. Automatyczny fallback utrzymuje routing, dopóki dostępny jest inny zdrowy cel. Sześć filarów: odporny fallback między 541 dostawcami · do 95% oszczędności tokenów w kwalifikujących się obciążeniach · $0 na start z ponad 140 dostawcami z bezpłatną ofertą i 59 dostawcami oferującymi bezpłatny dostęp bezterminowo, bez cyklicznych opłat i kluczy · 39 integracji CLI/agentów przez jedną konfigurację · zgodność z OpenAI, Claude, Gemini i Responses API pod adresem /v1 · kontrolki produkcyjne obejmujące wyłączniki obwodu, TLS stealth, MCP z 129 narzędziami, A2A, pamięć, guardrails, ewaluacje oraz ponad 65 000 statycznych deklaracji testów w ponad 9500 śledzonych plikach testowych."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# Dlaczego OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="Dlaczego OmniRoute — przestań zarządzać 10 panelami, nieaktywnymi kluczami API i nieoczekiwanymi rachunkami. Dziesięć codziennych problemów i rozwiązań: wygasający niewykorzystany limit → maksymalizuj wykorzystanie subskrypcji; limity szybkości w środku kodowania → automatyczny fallback w 4 warstwach (Subskrypcja → API → Tanie → Bezpłatne); wyniki narzędzi zużywające tokeny → kompresja RTK + Caveman (15–95%); drogie API → routing zoptymalizowany pod kątem kosztów, który najpierw próbuje niższych cen tokenów wejściowych; każde narzędzie wymaga własnej konfiguracji → jeden endpoint, jeden panel; blokady AI → proxy w 3 poziomach + ukrywanie TLS; nieaktywne klucze → odporność w 3 warstwach (wyłączniki obwodu, czasowe wyciszenie klucza, blokada modelu); zespół korzystający z jednej subskrypcji → pule kluczy z limitami sprawiedliwego udziału; prompty przesyłane przez chmurę innej osoby → podejście local-first z kluczami szyfrowanymi za pomocą AES-256-GCM; brak widoczności wydatków → analityka na żywo (wykorzystanie, limit, oszczędności, opóźnienie p95)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="Przepływ żądania OmniRoute: Twoje IDE lub CLI (Claude Code, Cursor, Cline…) wywołuje jeden lokalny endpoint (http://localhost:20128/v1); inteligentny router OmniRoute (kompresja RTK + Caveman, 22 strategie routingu, wyłączniki obwodu, ukrywanie TLS, MCP, A2A, zabezpieczenia) może przełączać się awaryjnie między 4 warstwami dostawców, dopóki istnieje odpowiedni sprawny cel — Warstwa 1: Subskrypcja, Warstwa 2: Klucz API, Warstwa 3: Tanie i Warstwa 4: Bezpłatne."/>

</div>

<br/>

## Dostępne

Każda sekcja tego pliku README jest pogrupowana według tego, co chcesz zrobić.

| Cel                          | Sekcje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Rozpocznij**               | [Instalacja, połączenie, pierwsze żądanie](#install-connect-a-provider-then-route-through-one-endpoint) · [Szybki start](#quick-start) · [Więcej metod instalacji](#more-install-methods--docker-source-pnpm-arch) · [Budżet tokenów bezpłatnego planu](#free-tokens) · [Języki](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Zrozum**                   | [Obietnica](#the-promise) · [Dlaczego OmniRoute?](#why-omniroute) · [Co wyróżnia OmniRoute](#what-sets-omniroute-apart) · [Brama stale się rozwija](#the-gateway-keeps-growing) · [Co nowego](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Kieruj**                   | [Kombinacje](#combos-the-flagship) · [`auto` bez konfiguracji](#zero-config-just-use-auto) · [22 strategie routingu](#routing-strategies) · [Warstwy odporności](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Dostawcy i narzędzia**     | [Dostawcy AI](#ai-providers) · [Każde duże laboratorium](#every-major-lab--through-one-endpoint) · [Bezpłatnie codziennie lub co miesiąc](#free-every-day-or-month) · [Okresy próbne i środki za rejestrację](#trial-and-signup-credits) · [Zgodne interfejsy CLI i agenci programistyczni](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Uruchom**                  | [Gdzie działa OmniRoute](#where-omniroute-runs) · [OmniCopilot dla VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray dla macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Prywatność i lokalność przede wszystkim](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **CLI i protokoły**          | [Pełne CLI, MCP i A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Tryb zdalny](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Podłącz agenta](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Oszczędzaj tokeny**        | [Przegląd kompresji](#save-1595-tokens--automatically) · [Jak to działa](#how-it-works--pipeline-architecture--savings-math) · [Stos 13 silników](#engine-stack) · [Style wyjścia i kontrola dla poszczególnych żądań](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Zobacz**                   | [OmniRoute w działaniu](#omniroute-in-action) · [Przewodniki wideo](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Materiały referencyjne**   | [Stos technologiczny](#tech-stack) · [Dokumentacja](#documentation) · [Nowi użytkownicy](#if-you-are-new-to-omniroute) · [Operatorzy](#if-you-are-deploying-or-operating-a-server) · [Dokumentacja routingu](#if-you-want-to-control-how-requests-are-routed) · [Wydatki i limity](#if-you-want-to-track-spend-and-quota) · [Przewodniki po dostawcach](#if-you-are-connecting-a-specific-provider) · [Tokeny i kontekst](#if-you-want-to-save-tokens-or-add-context) · [Narzędzia do kodowania i CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Rozszerzenia i ruch](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Serwery proxy upstream](#if-you-route-upstream-traffic-through-proxies) · [Przegląd bezpieczeństwa](#if-you-are-reviewing-security) · [Kod](#if-you-want-to-understand-the-code) · [Współtworzenie](#if-you-want-to-contribute) · [Informacje o zasobach](#if-you-are-looking-for-asset-notes) |
| **Społeczność**              | [Społeczność i pomoc](#community--help) · [Dołącz do społeczności](#join-the-community) · [Najaktywniejsi współtwórcy](#top-contributors) · [Według scalonych pull requestów](#external-contributors-by-merged-pull-requests) · [Według commitów przypisanych do GitHub](#github-attributed-commits) · [Wszyscy współtwórcy](#1200-contributors) · [Jak współtworzyć](#how-to-contribute) · [Wydawanie nowej wersji](#releasing-a-new-version) · [Gwiazdki](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Wsparcie i podziękowania** | [Wesprzyj OmniRoute](#support-omniroute) · [Sponsorzy](#sponsors) · [Przyjaciele open source](#supported-by-our-open-source-friends) · [Licencja](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Podziękowania**            | [Przegląd](#acknowledgments) · [Pochodzenie i brama](#lineage--gateway) · [Silniki kompresji](#context--token-compression--engines) · [Kompaktowe formaty i narzędzia uwzględniające kod](#compact-formats-token-research--code-aware-tooling) · [Pamięć i RAG](#memory--rag) · [Inspekcja ruchu i MITM](#traffic-inspection-mitm--transparent-proxy) · [Dane modeli, obserwowalność i interfejs użytkownika](#model-data-observability--ui) · [Bezpieczeństwo](#security) · [Narzędzia uzupełniające](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

<br/>

<a id="combos-the-flagship"></a>

## Combos: sztandarowa funkcja

1. **Zacznij od `auto`.** Ustaw model w swoim kliencie zgodnym z OpenAI. OmniRoute tworzy wirtualne combo z połączonych dostawców i na bieżąco ocenia kandydatów.
2. **Zapisz combo, aby uzyskać większą kontrolę.** Wybierz nazwę, listę celów i strategię, a następnie używaj tej nazwy jako modelu. Strategia określa, który cel zostanie wypróbowany jako pierwszy oraz w jakiej kolejności będą testowane pozostałe.

Combo automatycznie kieruje żądania między modelami. Po wyczerpaniu limitu, awarii dostawcy lub zablokowaniu modelu próbuje następnego kwalifikującego się, sprawnego celu.

<a id="zero-config-just-use-auto"></a>

### Zero konfiguracji: po prostu użyj `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Warianty dostosowują wagi. Routing według ostatniego poprawnie działającego dostawcy pozostaje przy ostatnim dostawcy, który zakończył działanie powodzeniem, dopóki ten nie zawiedzie — następnie ponownie ocenia kandydatów. `auto/fast` i `auto/cheap` wyrażają preferencje, ale nie gwarantują wyboru najszybszego ani najtańszego modelu.

| Model ID            | Działanie                                                                                                                                                                                                                                                                                                                                        |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Zrównoważone wagi domyślne.                                                                                                                                                                                                                                                                                                                      |
| `auto/fast`         | Preferuje niskie opóźnienia i dobrą kondycję dostawcy.                                                                                                                                                                                                                                                                                           |
| `auto/cheap`        | Preferuje niższe ceny w katalogu.                                                                                                                                                                                                                                                                                                                |
| `auto/coding`       | Wagi skoncentrowane przede wszystkim na jakości generowania kodu.                                                                                                                                                                                                                                                                                |
| `auto/smart`        | Wagi skoncentrowane przede wszystkim na jakości, z 10% eksploracji (domyślnie 5%).                                                                                                                                                                                                                                                               |
| `auto/lkgp`         | Jawny routing według ostatniego poprawnie działającego dostawcy, z takimi samymi wagami jak `auto`.                                                                                                                                                                                                                                              |
| `auto/subscription` | Używa wyłącznie aktywnie zweryfikowanego limitu planu. Zwraca HTTP 503, gdy żaden limit nie jest dostępny, i unika płatnego fallbacku.                                                                                                                                                                                                           |
| `auto/thrifty`      | Plan → bez klucza → bezpłatne → tanie → premium. Może kierować żądania do płatnych modeli i wraca do planu, gdy pozwalają na to limit oraz czas odnowienia.                                                                                                                                                                                      |
| `auto/offline`      | Preferuje zapas limitu i limitu częstotliwości. Żądania nadal trafiają do Twoich dostawców.                                                                                                                                                                                                                                                      |
| `auto/chaos`        | Równolegle uruchamia po jednym modelu na dostawcę — domyślnie maksymalnie pięć lub dziesięć po odpowiedniej konfiguracji. Jedno wywołanie upstream na model. Zwraca najwyżej ocenioną odpowiedź lub ostatnią pomyślną odpowiedź panelu, jeśli najlepszy model zawiedzie. Użyj `fusion`, aby połączyć odpowiedzi przy użyciu modelu oceniającego. |

Przykłady kategorii i opcjonalnych poziomów obejmują `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` oraz `auto/vision`. Jeśli żaden połączony kandydat nie pasuje, żądanie zwraca HTTP 503, a pula pozostaje wąska. [Przewodnik po Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Routing przede wszystkim według subskrypcji](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Lub zbuduj własne: 22 strategie routingu

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI obsługuje 15 z 22 strategii. Panel i API combos obsługują wszystkie 22.

| Strategy            | Behavior                                                                                                                                                                                                                                                   |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Rankinguj kandydatów na żywo za pomocą 16-czynnikowego mechanizmu oceny Auto-Combo.                                                                                                                                                                        |
| `cache-optimized`   | Preferuj konto, które prawdopodobnie ma prefiks promptu w pamięci podręcznej.                                                                                                                                                                              |
| `context-optimized` | Najpierw wypróbuj największe znane okno kontekstu.                                                                                                                                                                                                         |
| `context-relay`     | Zachowaj swoją kolejność i podczas przełączania kont przekazuj podsumowanie rozmowy.                                                                                                                                                                       |
| `cost-optimized`    | Sortuj według katalogowej ceny tokena wejściowego, umieszczając nieznane wartości na końcu. Końcowy koszt żądania może się różnić.                                                                                                                         |
| `expiry-first`      | Wykorzystuj limit, który prawdopodobnie wygaśnie, zaczynając od największej pozostałej liczby jednostek na godzinę do resetu.                                                                                                                              |
| `fill-first`        | Pozostań przy pierwszym dostępnym celu, dopóki nie wyczerpie limitu lub nie wystąpi błąd, a następnie przejdź dalej.                                                                                                                                       |
| `fusion`            | Równolegle wysyłaj zapytania do panelu i zlecaj sędziemu syntezę jednej odpowiedzi.                                                                                                                                                                        |
| `headroom`          | Wybierz największą wolną przepustowość w oknach pięciogodzinnym i tygodniowym.                                                                                                                                                                             |
| `jev`               | TypeSafe Jev wybiera, które wpisy z Twojej uporządkowanej listy zostaną uruchomione. Włącz `COMBO_JEV_STRATEGY_ENABLED`, aby wysyłać fragment przy każdym żądaniu i korzystać z płatnych wywołań TypeSafe. Gdy jest wyłączona, obowiązuje Twoja kolejność. |
| `least-used`        | Wybierz cel z najmniejszą liczbą zarejestrowanych żądań w tym combo.                                                                                                                                                                                       |
| `lkgp`              | Najpierw wypróbuj ostatniego dostawcę, który zakończył się powodzeniem; w przeciwnym razie zachowaj swoją kolejność.                                                                                                                                       |
| `p2c`               | Wylosuj dwa cele i wybierz na podstawie współczynnika powodzenia oraz opóźnienia.                                                                                                                                                                          |
| `pipeline`          | Przekazuj wynik każdego kroku do kolejnego celu w sekwencji i zwracaj wyłącznie końcową odpowiedź.                                                                                                                                                         |
| `priority`          | Wypróbuj cele w swojej kolejności. Trwałość sesji ją zachowuje.                                                                                                                                                                                            |
| `quota-weighted`    | Pomijaj wyczerpane konta i losuj na podstawie pozostałego limitu oraz obciążenia żądaniami w toku.                                                                                                                                                         |
| `random`            | Mieszaj kolejność przy każdym żądaniu. Ten sam pierwszy cel może się powtórzyć.                                                                                                                                                                            |
| `reset-aware`       | Oceniaj pozostały limit i czas do resetu w oknach sesji oraz tygodniowych.                                                                                                                                                                                 |
| `reset-window`      | Wypróbuj konto, którego okno limitu zresetuje się najwcześniej.                                                                                                                                                                                            |
| `round-robin`       | Rotacyjnie wybieraj cele w kolejności, domyślnie po trzy pomyślne operacje na cel.                                                                                                                                                                         |
| `strict-random`     | Losuj z potasowanej talii, tak aby każdy cel był pierwszy raz, zanim nastąpią powtórzenia.                                                                                                                                                                 |
| `weighted`          | Wybierz pierwszy cel na podstawie wag, a pozostałe zachowaj jako alternatywy. Podział ma charakter statystyczny. Użyj `round-robin`, aby uzyskać ścisłą rotację.                                                                                           |

Strategie limitów wykorzystują dane na żywo, gdy dostawcy je raportują, w tym pięciogodzinne i tygodniowe okna subskrypcji. `fusion` i `pipeline` wykonują wiele wywołań upstream na żądanie.

Mechanizm oceny wykorzystuje 16 czynników: limit, kondycję, koszt, opóźnienie, dopasowanie do zadania, stabilność, priorytet poziomu, powiązanie z poziomem, dopasowanie specyficzności, powiązanie z kontekstem, powiązanie z pamięcią podręczną, dostępność sesji, powiązanie z oknem resetu, zagęszczenie połączeń, jakość i niezawodność. Wagi różnią się w zależności od profilu. Powiązanie z pamięcią podręczną, powiązanie z oknem resetu i niezawodność mają domyślnie wagę zero. [Czynniki oceny](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="Animowana siatka pokazująca, jak wszystkie 22 publiczne strategie routingu combo OmniRoute wybierają, porządkują lub łańcuchują cele."/>

W zapisanym combo z `strategy: "auto"` wartość `config.routerStrategy` wybiera `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` lub `decision`. [Strategie automatycznego routingu](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="Osiem automatycznych strategii routingu z przykładowymi wyborami i pogrupowanymi aliasami. Strategie nadir i decision przechodzą w tryb rules, gdy ich moduły decyzyjne są niedostępne."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### Wbudowana odporność: 3 niezależne warstwy

Błędy są obsługiwane w trzech zakresach, dzięki czemu jeden wadliwy model nie wyłącza jego konta, a jedno wadliwe konto nie wyłącza dostawcy.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="Odporność OmniRoute: 3 niezależne, samonaprawiające się warstwy — właściwa warstwa dla właściwego błędu. Warstwa 1, wyłącznik obwodu dostawcy (cały dostawca): uruchamia się tylko dla 408/500/502/503/504, otwiera się po 8 błędach dla dostawców OAuth lub 12 dla dostawców z kluczem API, resetuje się po 60 s lub 30 s do próby HALF-OPEN, odzyskiwanie jest leniwe; gdy jest OPEN, combo przekierowuje żądanie do następnego dostawcy. Warstwa 2, czasowe wyłączenie połączenia (jeden klucz lub konto): bazowo 5 s dla OAuth lub 3 s dla klucza API, wykładniczy backoff z zabezpieczeniem przed lawiną żądań, powodzenie usuwa stan błędu; jeden chłodzony klucz jest pomijany, podczas gdy sąsiednie klucze nadal obsługują żądania. Warstwa 3, blokada modelu (jeden model): błędy 429, 404 lub odmowy dostępu są rejestrowane osobno dla modelu i blokują tylko ten model, nigdy całe połączenie. Stany terminalne (zablokowane, wygasłe, wyczerpane kredyty) wymagają interwencji operatora; nie są czasowym wyłączeniem."/>

#### Jeśli cały dostawca jest niedostępny

**Wyłącznik obwodu dostawcy** otwiera się po 8 (OAuth) lub 12 (klucz API) błędach o statusie 408, 500, 502, 503 lub 504. Comba pomijają tego dostawcę, gdy wyłącznik jest otwarty. Po 60 s lub 30 s jedno żądanie testowe decyduje, czy zostanie zamknięty.

#### Jeśli jeden klucz lub konto ma ograniczenie częstotliwości

**Czasowe wyłączenie połączenia** obejmuje tylko to połączenie, z wykładniczym backoffem rozpoczynającym się od 5 s (OAuth) lub 3 s (klucz API). Inne klucze tego samego dostawcy nadal obsługują żądania.

#### Jeśli jeden model odmawia działania

**Blokada modelu** blokuje tylko ten model w danym połączeniu po wystąpieniu błędu 429, 404 lub odmowy dostępu dotyczących tego modelu. Inne modele w tym samym połączeniu nadal obsługują żądania.

Połączenia zablokowane, wygasłe i bez kredytów znajdują się w stanach terminalnych, a nie w czasowym wyłączeniu: czekają, aż je naprawisz.

<sub>[Silnik Auto-Combo](docs/routing/AUTO-COMBO.md) · [Przewodnik po odporności](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## Co wyróżnia OmniRoute

<img src="../../diagrams/comparison-table.svg" width="100%" alt="Co wyróżnia OmniRoute — aktualny na daną datę przegląd funkcji w porównaniu z 9router, OpenRouter, CLIProxyAPI i LiteLLM w zakresie 13 możliwości. OmniRoute: 541 dostawców, ponad 140 dostawców z bezpłatną ofertą, 22 strategie routingu, kompresja tokenów z wykorzystaniem 13 silników, wbudowany serwer MCP ze 129 narzędziami, protokół agentów A2A, trwała pamięć, guardrails, agenci chmurowi, stealth odcisku TLS, Desktop/Termux/PWA oraz 67 lokalizacji interfejsu i18n. OmniRoute jest objęty licencją MIT i można go hostować samodzielnie. Możliwości i liczby dotyczące konkurencyjnych rozwiązań mogą się zmieniać; zobacz podaną metodologię."/>

<sub>📊 Pełna metodologia i szczegóły poszczególnych funkcji w porównaniu z 9router, OpenRouter, CLIProxyAPI i LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## Wspierane przez naszych Przyjaciół Open Source

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — otwarta inteligencja z pogranicza możliwości · 2,8 T parametrów · kontekst 1 mln tokenów"/>
  </a>
</p>

> **Chcesz dołączyć jako Przyjaciel Open Source?** To firmy, które wspierają open source i pomagają rozwijać OmniRoute — a my publicznie informujemy, na co przeznaczany jest każdy przekazany nam token. Napisz do nas: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Założycielski Przyjaciel Open Source"/>
    </td>
    <td>
      Dziękujemy <b>Kimi (Moonshot AI)</b>, naszemu założycielskiemu Przyjacielowi Open Source, za wsparcie tego projektu! Kimi to laboratorium AI stojące za rodzinami modeli K2 i K3 z otwartymi wagami — <b>Kimi K3</b> oferuje okno kontekstu o długości 1 mln tokenów, natywną obsługę wizji oraz programowanie na poziomie modeli z pogranicza możliwości, a wszystko to za ułamek cen zamkniętych modeli; działa od razu z Claude Code, Codex i każdym narzędziem programistycznym obsługiwanym przez OmniRoute.
      <br/><br/>
      <b>Co umożliwia wsparcie Kimi:</b> Kredyty API Kimi finansują oparty na AI, zatwierdzany przez AI potok wydań OmniRoute — etap <i>weryfikacji scalania obsługiwany przez Kimi K3</i>, który sprawdza każde żądanie pull request przed wydaniem — a także codzienny rozwój funkcji. Pełne wsparcie Kimi jest dostępne na obu ścieżkach: bezpośrednim <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">API Kimi</a> (<code>kimi-k3</code>) oraz <a href="https://www.kimi.ai/code?aff=omniroute">planie programistycznym Kimi Code</a> (OAuth i klucz API). OmniRoute jest również pierwszym brazylijskim projektem open source objętym programem wsparcia Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Uzyskaj klucz API Kimi z dodatkowymi 15% kredytów →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Przyjaciel Open Source"/>
    </td>
    <td>
      Dziękujemy <b>Cheaper Inference</b>, Przyjacielowi Open Source OmniRoute, za wsparcie tego projektu! Cheaper Inference to sortowana według kosztów bramka, która odsprzedaje 42 modele z pogranicza możliwości — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok i MiniMax — za pośrednictwem jednego punktu końcowego zgodnego z OpenAI, kierując każde żądanie do najtańszego kwalifikującego się dostawcy i nigdy nie pobierając opłat wyższych niż cena katalogowa twórcy modelu.
      <br/><br/>
      <b>Pełne wsparcie w OmniRoute:</b> Chat Completions, natywny punkt końcowy <code>/v1/responses</code>, obsługa wizji, wywoływanie narzędzi oraz 3 modele generowania obrazów (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, dostępne jako <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Uzyskaj klucz API →</b></a>
    </td>
  </tr>
</table>

<sub>Linki zawierające oznaczenie <code>aff=omniroute</code> są linkami partnerskimi. Finansują one projekt bez dodatkowych kosztów po Twojej stronie.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Promocje afiliacyjne</b> — bezpłatne kupony rejestracyjne od dostawców, których nie sponsorujemy (kliknij, aby rozwinąć)</sub></summary>

<sub><i>Ta sekcja zawiera wyłącznie kody polecające/kupony. Sponsorowane partnerstwa znajdują się powyżej, w sekcji <b>🤝 Wspierane przez naszych Przyjaciół Open Source</b>. OmniRoute nie ma sponsoringu ani partnerstwa z wymienionymi tutaj dostawcami — są to publiczne kupony, z których każdy może skorzystać.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — link polecający (oficjalna strona: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>codzienny kredyt w wysokości 25 USD za zameldowanie</b>, a rejestracje z kodem zaproszenia otrzymują dodatkowe 50 USD (sprawdzone 2026-11-28; bezpłatny serwer, należy spodziewać się większych opóźnień — najlepsze do testów, nie do produkcji). Pełne wsparcie w OmniRoute od wersji <b>v3.8.50</b>: Chat Completions, format komunikacji zgodny z Anthropic oraz ścieżka zgodna z OpenAI. Jego publiczna lista modeli zawiera obecnie <code>gpt-6.1-sol</code> i <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Zarejestruj się →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Link afiliacyjny — OmniRoute nie ma sponsoringu ani partnerstwa z tym dostawcą.</i></sub>
    </td>
  </tr>
</table>

<sub>Znasz innego dostawcę oferującego hojny bezpłatny kupon rejestracyjny, z którego mogą skorzystać użytkownicy OmniRoute? Otwórz zgłoszenie, a dodamy go tutaj.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## Wesprzyj OmniRoute

OmniRoute jest objęty licencją MIT i rozwijany w sposób otwarty. Jeśli oszczędza Ci czas lub pieniądze, oto sposoby, by pomóc mu zachować niezależność. Wsparcie finansowe nigdy nie wpływa na routing: zapewnia widoczność, a nie wyższą pozycję w rankingu.

<table>
  <tr><th align="left">Metoda</th><th align="left">Najlepsza dla</th><th align="left">Link</th></tr>
  <tr><td nowrap><b>Dodaj gwiazdkę repozytorium</b></td><td>Bezpłatne i zwiększa widoczność</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Dodaj gwiazdkę OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Jednorazowego lub miesięcznego wsparcia. Brak opłaty platformowej za sponsoring z kont osobistych</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Szybkiej jednorazowej wpłaty, bez konieczności rejestracji przez darczyńcę</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Małego, nieformalnego gestu</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Wpłat cyklicznych, obsługiwanych przez organizację non-profit</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>firmy, faktury</sub></td><td>Wkrótce: kolektyw oczekuje na zatwierdzenie gospodarza fiskalnego i jeszcze nie przyjmuje wpłat</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazylia)</td><td>Natychmiastowych wpłat bez opłat</td><td>Numer i kod QR poniżej</td></tr>
  <tr><td nowrap><b>Kryptowaluty</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero wkrótce)</td><td>Adresy poniżej</td></tr>
</table>

### Sponsoring jako firma

Firmy mogą już dziś sponsorować projekt z konta organizacji GitHub za pośrednictwem GitHub Sponsors, które oferuje organizacjom rozliczenia na podstawie faktur. Strona [Open Collective](https://opencollective.com/omniroute) jest przeznaczona dla firm, które potrzebują faktur i publicznej księgowości, ale zostanie otwarta dopiero po zatwierdzeniu przez gospodarza fiskalnego. Sposób opodatkowania będzie zależeć od tego gospodarza oraz kraju użytkownika. OmniRoute nie gwarantuje, że wpłata podlega odliczeniu od podatku.

### PIX (Brazylia)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="Kod QR PIX OmniRoute"/>

Numer (losowy): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Kryptowaluty

<table>
  <tr><th align="left">Moneta</th><th align="left">Sieć</th><th align="left"><img width="2000" height="0" alt=""> Adres</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Adres wkrótce</td></tr>
</table>

> [!IMPORTANT]
> Każdą monetę wysyłaj wyłącznie w przedstawionej sieci. Transfer w niewłaściwej sieci może doprowadzić do utraty środków.

Znalazłeś błąd lub masz uwagi? Otwórz [dyskusję](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Uwagi dla deweloperów:</strong> Projekt może wygenerować lokalny plik <code>.env</code> podczas npm install/postinstall dla wygody deweloperów. Ten plik jest celowo ignorowany za pośrednictwem <code>.gitignore</code> i nigdy nie może zostać zatwierdzony. Jeśli zostanie przypadkowo zatwierdzony, zmień wszystkie ujawnione sekrety i usuń plik z historii. Wskazówki dotyczące zarządzania lokalnymi plikami środowiskowymi i sekretami znajdziesz w <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>.</p>

## OmniRoute Radar

Radar utrzymuje podpisany katalog bezpłatnych planów na bieżąco między wydaniami. Katalog Radar na żywo i klub ofert są bezpłatne. W zamian prosimy o oznaczenie repozytorium gwiazdką na GitHubie. Synchronizacja jest dobrowolna. Po jej włączeniu OmniRoute pobiera podpisane kanały danych, a usługa kanałów widzi Twój adres IP. OmniRoute wysyła Twój token GitHub raz, aby zweryfikować oznaczenie gwiazdką, a następnie przy każdej synchronizacji wysyła identyfikator użytkownika GitHub i login. Głosowanie nad promocją wysyła losowy identyfikator instalacji. Radar nigdy nie otrzymuje promptów, odpowiedzi, ruchu modeli, danych uwierzytelniających dostawców ani konfiguracji dostawców ([co otrzymuje Radar](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

Powyższe liczby pochodzą z katalogu dołączonego do tego wydania. Radar może wyświetlać nowsze dane pomiędzy wydaniami. Co tydzień dodawane są nowe bezpłatne oferty i promocje. Obserwuj, jak rzeczywista liczba rośnie w Radar.

**[Otwórz stronę Radar →](https://radar.omniroute.online/)** · **[Jak działa Radar →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## Co nowego

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

Najnowsze wydanie. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Reguły budżetowe.** Ustawiaj limity wydatków dla poszczególnych osób w grupach kluczy API, korzystając ze wspólnych pul i osobistych nadpisań. Nic się nie zmieni, dopóki nie utworzysz reguły. [Reguły budżetowe](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Modele Claude 5.6.** Claude Opus 5.6 i Claude Sonnet 5.6 są dostępne w Anthropic, Claude Code, Amazon Bedrock i Vertex AI. Domyślne modele pozostają bez zmian. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Trwałe rozumowanie.** Włącz tryb Persistent dla `/v1/responses` w aplikacji Codex oraz połączeń wykorzystujących klucz API OpenAI, aby jedno żądanie mogło kontynuować rozumowanie przez maksymalnie 24 godziny. W tej wersji używaj strumieniowania. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** Skonfiguruj i uruchom `omp` z CLI, a następnie wybierz model dla każdej z jego ról w panelu. [Integracje CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Wyszukiwanie i OCR.** Korzystaj z interfejsów DeepSeek Search i Fetch albo wysyłaj dokumenty do OCR.space, LlamaParse, Datalab, Unstructured i Nutrient. [Studio narzędzi wyszukiwania](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Mowa i modele lokalne.** Zamiana tekstu na mowę obejmuje teraz Azure AI Speech, Vercel AI Gateway i lokalny Ollama. Jan, KoboldCpp, GPT4All, SGLang i TabbyAPI dołączają jako lokalne środowiska uruchomieniowe czatu. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Operacje.** Webhook wskazuje konto, dla którego uwierzytelnianie zakończyło się niepowodzeniem. Gdy serwerowi brakuje zasobów, żądania działające w tle są odrzucane przed żądaniami interaktywnymi. [Webhooki](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` dla narzędzi programistycznych, limity kosztów i tokenów dla każdego klucza API, opcjonalne logowanie za pomocą passkey, opcjonalna strona limitów dla posiadaczy kluczy, harmonogramy kombinacji zależne od czasu oraz Radar, który nie wymaga już klucza wspierającego. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Preferencje konta dla automatycznych kombinacji, strategie `expiry-first` i `jev`, kombinacje według endpointu, wielokrotnego użytku zasady kluczy API oraz logowanie za pomocą ChatGPT lub Microsoft 365 Copilot. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Przeprojektowany pulpit, centra kosztów zespołów, Entra ID na potrzeby dostępu do API, logowanie do pulpitu z uwierzytelnianiem dwuskładnikowym oraz manifesty Kubernetes. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Tryb bez interfejsu, filtry wykrywania modeli, przypinanie modeli dla poszczególnych kluczy, router Nadir oraz sidecar kompresji LLMLingua. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Routing z priorytetem subskrypcji, strategia `quota-weighted`, pulpit orkiestracji, rozszerzona obsługa języków oraz wtyczka OpenCode v2. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, opcjonalny katalog Radar, delegowanie floty OmniConductor oraz obsługa łączenia aplikacji desktopowej z działającym serwerem. [Informacje o wydaniu](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Zobacz [CHANGELOG.md](CHANGELOG.md), aby poznać wszystkie zmiany, oraz [ROADMAP.md](../../../ROADMAP.md), aby zapoznać się z planowanymi pracami.

<br/>

<a id="compatible-clis--coding-agents"></a>

## Zgodne interfejsy CLI i agenci programistyczni

Katalog pulpitu nawigacyjnego zawiera **39 integracji** (28 narzędzi programistycznych i 11 agentów). Manifest CLI dodaje Gemini CLI, które uruchamia się za pomocą `omniroute run`, oraz cztery narzędzia, które może tylko wykrywać. Spośród wszystkich **8** uruchamia się za pomocą `omniroute run`, **12** można skonfigurować za pomocą `omniroute configure`, a **16** ma dedykowane polecenie `setup-*`. Wybierz ścieżkę odpowiadającą Twoim potrzebom.

### Jeśli chcesz uruchamiać narzędzie jednym poleceniem

`omniroute run` uruchamia narzędzie z adresem URL i kluczem OmniRoute w jego środowisku. Nic nie jest zapisywane na dysku.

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

# Lub interaktywnie wybierz dostawcę i model oraz zapisz własną konfigurację narzędzia:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

Każde polecenie respektuje aktywny zdalny kontekst (`omniroute connect <host>`). `--dry-run` wyświetla dokładne zmienne środowiskowe i argumenty bez uruchamiania czegokolwiek, a `--api-key-env NAME` nie umieszcza klucza w historii powłoki. Qwen Code, Gemini CLI i Oh My Pi działają w tymczasowym katalogu domowym, który jest usuwany po zakończeniu. WhyCodes odczytuje dostawcę wyłącznie z `config.toml`, dlatego przed `run whycodes` uruchom raz `setup-whycodes`. → [Integracje CLI](docs/guides/CLI-INTEGRATIONS.md)

### Jeśli chcesz, aby OmniRoute zapisał konfigurację narzędzia

`omniroute configure <tool>` umożliwia wybranie dostawcy i modelu, a następnie zapisuje własny plik konfiguracyjny narzędzia. Obsługiwane jest wszystkich osiem celów uruchamiania oraz cztery poniższe narzędzia. Kolejne cztery narzędzia mają zamiast tego dedykowane polecenie `setup-*`.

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

| <img width="2000" height="0" alt=""> Narzędzie                                               | Polecenie                      | Co zapisuje                              |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                  |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                     |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                  |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                    |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json         |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                        |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml              |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                  |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json           |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                  |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json            |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | profil uwierzytelniania 5dive            |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nic; wyświetla kroki konfiguracji Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON importu Roo i wskaźnik autoImport   |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json               |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                        |

### Jeśli Twoje narzędzie obsługuje tylko bazowy URL

Te wpisy katalogu mają przewodnik dotyczący poszczególnych narzędzi w panelu. Ustaw zgodny z OpenAI lub Anthropic bazowy URL narzędzia na `http://localhost:20128/v1` i użyj klucza API OmniRoute. Trzy z nich (Factory Droid, Cursor Agent CLI i Warp AI) obsługują niestandardowy bazowy URL tylko częściowo.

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="Custom CLI"/><br/><sub><b>Custom CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Jeśli Twoje narzędzie nie ma ustawienia bazowego adresu URL lub jest tylko wykrywane

Te narzędzia nie akceptują niestandardowego bazowego adresu URL. ZCode łączy się za pośrednictwem lokalnego serwera aplikacji, Antigravity i Kiro za pośrednictwem celów MITM OmniRoute, a Hermes ma wpis zawierający wyłącznie przewodnik (do konfiguracji bazowego adresu URL użyj Hermes Agent). Amp, Devin CLI, Qoder CLI i Windsurf są wykrywane na Twoim komputerze, ale nie znajdują się w katalogu.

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

### Zgłoszono również działanie

deyin.ai i Zoo Code nie znajdują się w katalogu ani w manifeście CLI. Skonfiguruj je jako ogólnych klientów kompatybilnych z OpenAI.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Szare kafelki tekstowe oznaczają narzędzia, których ikona nie jest przechowywana w tym repozytorium; są to symbole zastępcze, a nie logotypy projektów. Konfiguracja poszczególnych narzędzi → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Pakiety OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, instalowany przez `omniroute setup opencode`) oraz [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Starszy `@omniroute/opencode-provider` jest przestarzały.</sub>

<a id="ai-providers"></a>

## 541 dostawców AI, 78 z bezpłatnym dostępem

Każda liczba oznacza coś innego. Żadna z nich nie jest dodawana do innej.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="Co oznacza każda liczba. 541 zarejestrowanych dostawców. Ponad 140 oznaczonych jako oferujące bezpłatną usługę. 78 z bezpłatnym dostępem: 75 za pomocą klucza API, 1 bez klucza, 2 przez konto narzędzia i 0 przez czat internetowy. 369 wierszy katalogu z bezpłatnym dostępem, 311 odrębnych bezpłatnych modeli, 40 cyklicznych dostawców lub dostawców niewymagających klucza oraz 34 pule z opublikowanym limitem. Około 11,8 mld bezpłatnych tokenów miesięcznie po zsumowaniu każdego wiersza katalogu, wliczając zakończone oferty; około 135 mln miesięcznie przy liczeniu każdej współdzielonej puli tylko raz."/>

<sub>Katalog czatu: statyczne listy modeli od 255 dostawców, 3 335 par dostawca/model, 1 614 odrębnych identyfikatorów surowych modeli.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### Każde duże laboratorium — przez jeden endpoint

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

<sub>Pokazano 18 z 541 zarejestrowanych dostawców. Zobacz wszystkie w [Reference dostawców](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

<a id="free-every-day-or-month"></a>

### Bezpłatnie każdego dnia lub miesiąca

Ci dostawcy oferują cykliczny lub niewymagający klucza bezpłatny dostęp.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Cyklicznie<br/>Kilo Auto Free, Tencent Hy3<br/>12 bezpłatnych modeli, brak opublikowanego limitu tokenów</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>Cyklicznie<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Około 200 żądań dziennie</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Cyklicznie<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Brak opublikowanego limitu tokenów</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Cyklicznie<br/>ERNIE 4.0 8K<br/>Brak opublikowanego limitu tokenów</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>Bez klucza<br/>24 modele, bez klucza<br/>Anonimowy dostęp jest oferowany bez gwarancji</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>Dziennie<br/>9 modeli<br/>10 tys. neuronów dziennie</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Cyklicznie<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Około 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Dziennie<br/>modele <code>:free</code><br/>Jednorazowe doładowanie w wysokości 10 USD zwiększa limit do 1000 żądań dziennie</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Cyklicznie<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Ograniczenie częstotliwości, brak opublikowanego limitu tokenów</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Dziennie<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Dzienny limit dla każdego modelu</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Miesięcznie<br/>Rodzina Command A<br/>Około 800 tys. tokenów miesięcznie</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Miesięcznie<br/>morph-v3-large, morph-v3-fast<br/>200 żądań miesięcznie</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### Kredyty testowe i za rejestrację

Te wersje próbne i kredyty za rejestrację to jednorazowe oferty, które się wyczerpują lub wygasają.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Jednorazowy kredyt w wysokości 5 USD, ważny przez 30 dni. Wymagana karta.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Kredyty za rejestrację dla 9 modeli</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Modele za 0 USD wymienione przez SiliconFlow<br/>Kredyt w wysokości 1 USD oraz modele za 0 USD po weryfikacji tożsamości</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 mln tokenów za rejestrację, karta niewymagana</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Kredyt powitalny w wysokości 1 USD</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Kredyt testowy w wysokości 1–5 USD</sub></td>
  </tr>
</table>

Limity i kwalifikowalność dostawców ulegają zmianom; przed poleganiem na limicie sprawdź dostawcę. Pełny katalog → [Materiały referencyjne dostawców](docs/reference/PROVIDER_REFERENCE.md) · Limity, pule i obliczenia budżetu → [Bezpłatne poziomy](docs/reference/FREE_TIERS.md) · Bieżące użycie → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## Gdzie działa OmniRoute

> Jeden serwer, wiele miejsc: globalna instalacja npm, kontener, aplikacja desktopowa, pasek menu macOS lub telefon z Androidem. Następnie klienci łączą się z nim z poziomu przeglądarki, VS Code lub OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="miesięczna liczba pobrań npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="łączna liczba pobrań obrazów Docker diegosouzapw/omniroute i cheaperinference/omniroute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="pobrania zasobów wydań GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="wersja OmniCopilot w Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="pobrania plików DMG OmniRouteTray"/></a>
</p>

### Uruchamianie serwera

<table>
  <tr><th align="left">Platforma</th><th align="left">Instalacja</th><th align="left">Uwagi</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS i Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> lub <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> i <code>linux/arm64</code>. Wcześniejsze obrazy i kanał <code>next</code> pozostają w <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> lub Quadlet</td><td align="left">Gotowe jednostki znajdują się w <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Serwer bez interfejsu / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Tylko API, pulpit wyłączony. Utwardzony pakiet Compose znajduje się w <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Aplikacja desktopowa (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Pobierz z wydań</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel i Apple Silicon), Linux <code>.AppImage</code> i <code>.deb</code> (x64 i arm64)</td></tr>
  <tr><td align="left" nowrap><b>Zasobnik systemowy z CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows i graficzny Linux. Menu zasobnika otwiera pulpit i dzienniki, przełącza automatyczny start oraz zatrzymuje serwer</td></tr>
  <tr><td align="left" nowrap><b>Pasek menu macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Aplikacja społecznościowa. Nadzoruje serwer i automatycznie go aktualizuje. Apple Silicon, macOS 13+. <a href="#omniroutetray">Szczegóły poniżej</a></td></tr>
  <tr><td align="left" nowrap><b>Taca systemowa Linux (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">Zainstaluj z jego repozytorium</a></td><td align="left">Aplikacja społecznościowa. Widżet dla KDE Plasma 6 oraz ikona w zasobniku Qt dla GNOME, XFCE i menedżerów okien kafelkowych. Nadzoruje serwer oraz wyświetla limity i dzienniki. Przetestowana przez autora w KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Bez roota. Wymaga Node 22.x lub 24.x+ oraz narzędzi kompilacyjnych dla modułów natywnych. Wyłącz optymalizację baterii, aby utrzymać działanie</td></tr>
  <tr><td align="left" nowrap><b>Ze źródeł</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Rozwijaj projekt i współtwórz go</td></tr>
</table>

> [!NOTE]
> **Node.js jest obsługiwanym środowiskiem uruchomieniowym.** Ścieżka zgodności zapewniająca działanie w najlepszym możliwym zakresie pozwala uruchomić `bun install -g omniroute` z użyciem `bun:sqlite`, bez takiej samej gwarancji wsparcia.

### Łączenie z działającym serwerem

<table>
  <tr><th align="left">Klient</th><th align="left">Jak</th><th align="left">Uwagi</th></tr>
  <tr><td align="left" nowrap><b>Przeglądarka / PWA</b></td><td align="left" nowrap>Otwórz pulpit → „Dodaj do ekranu głównego” / „Zainstaluj aplikację”</td><td align="left">Android, iOS oraz Chrome/Edge na komputerach. Działa w trybie pełnoekranowym i buforuje zasoby statyczne; serwer musi pozostać osiągalny na potrzeby routingu</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Zainstaluj rozszerzenie <b>OmniCopilot</b></td><td align="left">Modele OmniRoute w natywnym selektorze Copilot Chat. <a href="#omnicopilot">Szczegóły poniżej</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> lub <code>@omniroute/opencode-provider</code></td><td align="left">Zapisuje konfigurację dostawcy OpenCode dla bramy</td></tr>
</table>

### Przegląd dystrybucji

Zebrano 2026-12-23.

| Miara                                   |     Liczba | Zakres                                                                                                      |
| --------------------------------------- | ---------: | ----------------------------------------------------------------------------------------------------------- |
| Pobrania npm, ostatnie 30 dni           |   249,000+ | `omniroute`, 30 dni przed datą zebrania danych                                                              |
| Pobrania obrazów Dockera, oba obrazy    | 2,688,000+ | `diegosouzapw/omniroute` i `cheaperinference/omniroute`, od lutego 2026                                     |
| Wszystkie pobrania zasobów wydań GitHub |   775,000+ | Instalatory oraz manifesty aktualizacji, archiwa źródłowe, SBOM-y i opcjonalne pakiety                      |
| Członkowie Discorda                     |      2,578 | Członkowie serwera Discord projektu                                                                         |
| Członkowie Telegrama                    |      2,414 | Członkowie grupy Telegram projektu                                                                          |
| Obserwujący WhatsApp                    |        379 | Obserwujący kanał WhatsApp projektu                                                                         |
| Pobrania npm od pierwszej publikacji    | 1,450,000+ | `omniroute`, 14 lutego – 15 listopada 2026                                                                  |
| Pobrania historycznego obrazu Dockera   |  2,167,893 | `diegosouzapw/omniroute`, luty – 29 listopada 2026                                                          |
| Pobrania obrazu organizacji Dockera     |      7,906 | `cheaperinference/omniroute`, oficjalny obraz, 16 – 29 listopada 2026                                       |
| Pobrania instalatorów desktopowych      |   201,000+ | Zasoby wydań kończące się na `.exe`, `.dmg`, `.AppImage` lub `.deb`, 283 wydania, stan na 16 listopada 2026 |
| OmniCopilot, VS Code Marketplace        |    54,400+ | Statystyka `install` w Marketplace, stan na 2 grudnia 2026                                                  |
| OmniCopilot, Open VSX                   |    23,800+ | `downloadCount` Open VSX, stan na 2 grudnia 2026                                                            |
| Pobrania DMG OmniRouteTray              |     1,600+ | Wszystkie wydania `zoispag/omniroute-tray`, stan na 16 listopada 2026                                       |

<sub>Kolektor aktualizuje codziennie pierwszych sześć wierszy, a każdy pozostały wiersz jest ręcznym badaniem z datą podaną w komórce Zakres. Pobrania, instalacje i pull nie oznaczają unikatowych użytkowników, a członkowie i obserwujący są liczeni osobno dla każdego kanału. Każdy wiersz zachowuje własny zakres, dlatego wiersze nie są sumowane. Źródła: API pobrań npm, API Docker Hub, API GitHub Releases, liczby członków z Discorda, Telegrama i WhatsAppa, API galerii Visual Studio Marketplace, API Open VSX. Powyższe odznaki aktualizują się na żywo.</sub>

<sub>Przewodniki: [Docker](docs/guides/DOCKER_GUIDE.md) · [Tryb bez interfejsu](../../guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Zasobnik paska menu](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute we wbudowanym czacie Copilot w VS Code

> Bez nowego paska bocznego i bez nowego interfejsu czatu. Każdy model czatu udostępniany przez OmniRoute pojawia się w **używanym już przez Ciebie selektorze modeli czatu Copilot**, a tryb agenta Copilot, wywoływanie narzędzi, serwery MCP i niestandardowe instrukcje nadal działają z wybranym modelem.

Zainstaluj **OmniCopilot**, uruchom serwer OmniRoute (domyślnie rozszerzenie używa `http://localhost:20128`), a następnie otwórz Czat Copilot → selektor modeli → **Zarządzaj modelami…** → **OmniRoute** i zaznacz wybrane modele. W edytorze możesz także otworzyć widok **Rozszerzenia**, wyszukać **„OmniRoute”** i kliknąć **Zainstaluj**.

<table>
  <tr><th align="left">Sklep</th><th align="left">Instalacja</th><th align="left">Edytory</th><th align="right">Stan na 2 grudnia 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable i Insiders</td><td align="right">54,400+ instalacji</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ pobrań</td></tr>
</table>

<sub>Bieżące wydanie w obu sklepach: <b>1.5.5</b> (opublikowane 13 grudnia 2026 r.). Instalacje z Marketplace i pobrania z Open VSX to różne dane i nie są sumowane. Fork musi implementować API dostawcy czatu VS Code, aby modele były widoczne.</sub>

<table>
  <tr><th align="left">Możliwość</th><th align="left">Co otrzymujesz</th></tr>
  <tr><td align="left" nowrap><b>Tryb agenta i wywoływanie narzędzi</b></td><td align="left">Działa w oparciu o natywne API dostawcy modeli językowych VS Code, więc tryb agenta Copilota, narzędzia, serwery MCP i instrukcje działają bez zmian. Nazwy narzędzi MCP dłuższe niż 64 znaki są skracane podczas przesyłania i przywracane</td></tr>
  <tr><td align="left" nowrap><b>Widzenie</b></td><td align="left">Modele oznaczone w katalogu OmniRoute jako obsługujące widzenie przyjmują załączniki graficzne na czacie</td></tr>
  <tr><td align="left" nowrap><b>Strumieniowanie rozumowania</b></td><td align="left">Modele myślące pokazują swoje rozumowanie nad odpowiedzią w miarę jej strumieniowania. W VS Code 1.120+ menu <b>Poziom intensywności myślenia</b> wysyła <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Ceny i kombinacje w selektorze</b></td><td align="left">Każdy model wyświetla swoją cenę i okno kontekstu. Kombinacje OmniRoute pojawiają się jako modele wraz ze swoją strategią i krokami</td></tr>
  <tr><td align="left" nowrap><b>Połączenie i użycie</b></td><td align="left">Kropka na pasku stanu, procent dziennego limitu oraz panel na pasku aktywności z wydatkami dla Twojego klucza i limitami dostawców (wymaga serwera OmniRoute w wersji 3.8.50 lub nowszej)</td></tr>
  <tr><td align="left" nowrap><b>Bezpieczne przechowywanie kluczy</b></td><td align="left">Klucz API w VS Code SecretStorage (pęku kluczy systemu operacyjnego), powiązany z serwerem, dla którego został zapisany. Opcjonalny klucz dla każdego obszaru roboczego</td></tr>
  <tr><td align="left" nowrap><b>Narzędzia CLI do kodowania</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> zapisuje profile OmniRoute dla Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode i innych</td></tr>
  <tr><td align="left" nowrap><b>Pulpit nawigacyjny na karcie</b></td><td align="left">Otwiera pulpit nawigacyjny OmniRoute na karcie edytora, gdy serwer został zbudowany z użyciem <code>DASHBOARD_ALLOW_EMBED=vscode</code>; w przeciwnym razie otwiera go w przeglądarce</td></tr>
  <tr><td align="left" nowrap><b>42 języki</b></td><td align="left">Interfejs rozszerzenia korzysta z języka wyświetlania VS Code</td></tr>
</table>

> [!NOTE]
> **Wymagania.** OmniCopilot wymaga **VS Code 1.104+**. Od **VS Code 1.122** modele dostawców działają bez logowania do GitHub lub planu Copilot; starsze wersje wymagają również zalogowanego planu Copilot. Uzupełnianie w tekście i funkcje oparte na osadzaniu pozostają poza API dostawcy i nadal wymagają GitHub Copilot. W Copilot Business/Enterprise administratorzy mogą wyłączyć dostawców modeli innych firm. Użycie usług upstream podlega cenom i limitom poszczególnych dostawców.

<sub>Źródło, zgłoszenia i wydania: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Konfiguracja, liczba modeli w selektorze, karta pulpitu nawigacyjnego i rozwiązywanie problemów: [przewodnik VS Code Copilot Chat](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute na pasku menu macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** utrzymuje `omniroute serve` uruchomione z poziomu paska menu: uruchamia serwer, utrzymuje go przy życiu po ponownym uruchomieniu systemu i aktualizuje go w miejscu, bez pozostawiania otwartego terminala. Zbudowany przy użyciu [Tauri v2](https://v2.tauri.app/), zawiera własne podpisane środowisko Node 24 oraz instalację OmniRoute należącą do aplikacji, a także współdzieli istniejącą konfigurację i bazę danych `~/.omniroute/`.

<table>
  <tr><th align="left">Funkcja</th><th align="left">Działanie</th></tr>
  <tr><td align="left" nowrap><b>Nadzór nad serwerem</b></td><td align="left">Uruchamia <code>omniroute serve</code> lub przejmuje instancję, która już działa; ponowne uruchomienie jednym kliknięciem</td></tr>
  <tr><td align="left" nowrap><b>Kondycja bramy</b></td><td align="left">Aktywni dostawcy, opóźnienie p95, współczynnik pamięci podręcznej promptów i otwarte wyłączniki obwodu w jednym wierszu stanu</td></tr>
  <tr><td align="left" nowrap><b>Limity</b></td><td align="left">Paski limitów dostawców oraz limity sesji/tygodniowe Claude z odliczaniem do resetu, wyświetlane jako pozostały lub wykorzystany procent; ukrywanie niepotrzebnych kont</td></tr>
  <tr><td align="left" nowrap><b>Koszt i trend</b></td><td align="left">Wydatki dla okresów Dzisiaj, Wczoraj, 1D, 7D lub 30D, w dolarach lub tokenach, oraz wykres zmian użycia z 30 dni</td></tr>
  <tr><td align="left" nowrap><b>Automatyczne aktualizacje</b></td><td align="left">Instaluje nowe wydania OmniRoute w miejscu: instalacja etapowa, atomowa zamiana, wycofanie w przypadku niepowodzenia. Sygnalizuje również nowsze wydanie aplikacji tray</td></tr>
  <tr><td align="left" nowrap><b>Diagnostyka, logi, pulpit nawigacyjny</b></td><td align="left">Diagnostyka jednym kliknięciem, logi serwera i pulpit nawigacyjny dostępny przez odnośnik do portu</td></tr>
  <tr><td align="left" nowrap><b>Tylko w zasobniku, uruchamianie przy logowaniu</b></td><td align="left">Brak ikony w Docku; podąża za aktywną przestrzenią, w tym aplikacjami pełnoekranowymi; opcjonalne uruchamianie przy logowaniu</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura lub nowszy. Najnowsze wydanie <b>v0.1.22</b>; <b>ponad 1 600 pobrań DMG</b> we wszystkich wydaniach według stanu na 16 listopada 2026 r. Wolisz pobieranie? Pobierz plik <code>.dmg</code> ze strony <a href="https://github.com/zoispag/omniroute-tray/releases">wydań</a>; kompilacja jest podpisana ad hoc, więc raz uruchom <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> (Homebrew robi to za Ciebie).<br>Projekt społeczności autorstwa <a href="https://github.com/zoispag">@zoispag</a> (MIT), nieoficjalne wydanie OmniRoute.</sub>

<br/>

<a id="private--local-first"></a>

## Prywatność i lokalność przede wszystkim

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Prywatność i lokalność przede wszystkim — brama OmniRoute oraz płaszczyzna sterowania działają na Twoim komputerze. Monity są wysyłane do dostawcy nadrzędnego wybranego dla każdego żądania; OmniRoute nie dodaje hostowanego pośrednika przetwarzającego monity, a telemetria jest domyślnie wyłączona; domyślne sprawdzanie aktualizacji i katalogu jest tylko do odczytu. Dane uwierzytelniające są szyfrowane w spoczynku za pomocą AES-256-GCM, gdy ustawiono STORAGE_ENCRYPTION_KEY (CLI, skrypty uruchamiające, obraz Docker i aplikacja komputerowa generują ją przy pierwszym uruchomieniu); bez tego klucza są przechowywane w postaci jawnej; dostępne mechanizmy obejmują ograniczanie zakresu kluczy API, filtrowanie adresów IP, limity szybkości, zabezpieczenia przed prompt injection, usuwanie nagłówków dostawcy nadrzędnego, opcjonalne usuwanie danych osobowych, oczyszczone komunikaty błędów oraz lokalny dziennik audytowy SQLite. OmniRoute jest objęty licencją MIT i można go hostować samodzielnie."/>

<sub>📖 [Autoryzacja](docs/architecture/AUTHZ_GUIDE.md) · [Mechanizmy ochronne](docs/security/GUARDRAILS.md) · [Zgodność](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## Pełny interfejs CLI, MCP i A2A

> OmniRoute zawiera klienta wiersza poleceń z **91 poleceniami najwyższego poziomu i grupami poleceń** (754 polecenia po uwzględnieniu podpoleceń), **serwer MCP ze 129 narzędziami i 34 zakresami** oraz **agenta A2A z 6 umiejętnościami**. Skrypty, terminale i agenci AI mogą obsługiwać tę samą bramę.

<a id="a-real-cli-not-just-start"></a>

### Prawdziwy interfejs CLI, nie tylko `start`

```bash
omniroute                 # uruchamia bramę i pulpit nawigacyjny (port 20128)
omniroute setup           # przeprowadzany kreator pierwszego uruchomienia
omniroute repl            # interaktywny czat w terminalu (/model /combo /skill /memory)
omniroute chat "hello"    # monit jednorazowy; odczytuje również dane z --file lub --stdin
omniroute doctor          # sprawdza konfigurację, bazę danych, porty, środowisko uruchomieniowe Node i zależności natywne
```

Globalna flaga `--output table|json|jsonl|csv` pozwala używać tych samych poleceń w skryptach i CI.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### Tryb zdalny: interfejs CLI na laptopie, OmniRoute na serwerze

Zaloguj się raz do zdalnego serwera. Interfejs CLI zapisze go jako **kontekst**, a kolejne polecenia będą wykonywane na tym serwerze, dopóki nie przełączysz się z powrotem.

```bash
omniroute connect omniroute.example.com          # pyta o hasło i zapisuje token o ograniczonym zakresie jako kontekst
omniroute models                                 # wykonuje polecenie na zdalnym serwerze
omniroute configure codex                        # wybiera zdalny model i zapisuje lokalny profil Codex
omniroute tokens create --name ci --scope read   # tworzy węższy token dla innego komputera
omniroute contexts use default                   # przełącza z powrotem na serwer lokalny
```

| Zakres tokenu | <img width="2000" height="0" alt=""> Dozwolone operacje                             |
| ------------- | ----------------------------------------------------------------------------------- |
| `read`        | Wyświetlanie i sprawdzanie: modeli, stanu, dzienników, użycia                       |
| `write`       | `read` oraz konfigurowanie i stosowanie: konfiguracji klienta, kluczy, konfiguracji |
| `admin`       | `write` oraz zarządzanie: tokenami, dostawcami, usługami, zasadami                  |

Sam host otrzymuje `http://` i port 20128; przekaż pełny adres URL `https://`, gdy serwer znajduje się za TLS. Trasy, które mogą uruchamiać procesy, pozostają dostępne wyłącznie przez loopback, niezależnie od tokenu.
<sub>[Przewodnik po trybie zdalnym](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="Animowana prezentacja terminala z działającym interfejsem CLI OmniRoute i poleceniami omniroute providers list, omniroute combo list oraz omniroute health z przykładowymi danymi, na tle przewijanej listy 91 poleceń najwyższego poziomu i grup: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate i innych."/>

</div>

<a id="connect-an-agent"></a>

### Podłącz agenta

Agent lub własny kod może obsługiwać routing, dostawców, zestawy, pamięć podręczną, kompresję i pamięć za pośrednictwem dowolnego z tych interfejsów. Ścieżki HTTP są obsługiwane przez bramę, domyślnie pod adresem `http://localhost:20128`.

| Interfejs                 | Punkt końcowy lub polecenie | Zastosowanie                                                                                |
| ------------------------- | --------------------------- | ------------------------------------------------------------------------------------------- |
| MCP przez stdio           | `omniroute --mcp`           | Claude Desktop, Cursor i inni lokalni klienci MCP                                           |
| MCP przez Streamable HTTP | `/api/mcp/stream`           | Zdalni klienci MCP: 129 narzędzi, 34 zakresy, każde wywołanie zapisywane w dzienniku audytu |
| MCP przez SSE             | `/api/mcp/sse`              | Klienci, którzy nadal korzystają z transportu SSE                                           |
| Wykrywanie A2A            | `/.well-known/agent.json`   | Karta agenta: informuje innych agentów o możliwościach OmniRoute                            |
| Wykonywanie A2A           | `POST /a2a`                 | Zadania JSON-RPC 2.0, synchroniczne lub strumieniowane przez SSE, obejmujące 6 umiejętności |
| REST API                  | `/v1/*`                     | Czat, Responses, osadzania, obrazy, dźwięk i OCR zgodne z OpenAI                            |
| Webhooki                  | `/api/webhooks`             | Zdarzenia do Slacka, Discorda, Telegrama lub dowolnego adresu URL z podpisywaniem HMAC      |
| Zdalny interfejs CLI      | `omniroute connect <host>`  | Obsługa zdalnej instancji za pomocą tokenów dostępu o określonym zakresie                   |

Sześć umiejętności A2A to `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` oraz `list-capabilities`.

**Zanim się połączysz:**

- **MCP przez HTTP jest domyślnie wyłączony.** Włącz go za pomocą `omniroute mcp enable --transport streamable-http` lub na stronie Endpoints pulpitu nawigacyjnego. Jednocześnie aktywny jest tylko jeden transport HTTP: `streamable-http` obsługuje `/api/mcp/stream`, a `sse` obsługuje `/api/mcp/sse`.
- **A2A jest domyślnie wyłączone.** Włącz je na stronie Endpoints pulpitu nawigacyjnego. `POST /a2a` stosuje następnie te same zasady kluczy API co `/v1`.
- **Zdalny MCP wymaga odpowiedniego klucza.** `/api/mcp/*` domyślnie odpowiada wyłącznie przez loopback. Z innego hosta prześlij klucz z uprawnieniem `manage` lub `admin` (wszystkie narzędzia), albo z `mcp:connect` oraz zakresami narzędzi, których potrzebujesz. W przypadku kluczy bez `manage`/`admin` zakresy narzędzi są zawsze egzekwowane.

```bash
# Udostępnij Claude Code zestaw narzędzi OmniRoute za pośrednictwem MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[Serwer MCP](docs/frameworks/MCP-SERVER.md) · [Serwer A2A](docs/frameworks/A2A-SERVER.md) · [Protokoły agentów](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooki](docs/frameworks/WEBHOOKS.md) · [Poziomy ochrony tras](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## Oszczędność 15–95% tokenów — automatycznie

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### Jak to działa — potok, architektura i matematyka oszczędności

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="Potok kompresji OmniRoute: przykładowe żądanie klienta zawierające 10 000 tokenów przechodzi przez 13 kompozycyjnych silników — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra i OmniGlyph — i może dotrzeć do dostawcy z około 1 080 tokenami w opisanym przykładzie warstwowym. Zawartość strukturalna jest chroniona przez mechanizmy ochrony zachowania i bramki wierności dla poszczególnych etapów; jawne tryby stratne lub eksperymentalne mogą przekształcać kwalifikującą się zawartość."/>

Domyślna kombinacja warstwowa uruchamia `RTK → Caveman`. Gdy oba silniki działają na tym samym ładunku narzędzia/kontekstu, oszczędności się kumulują:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Bloki kodu, adresy URL, JSON i dane strukturalne są **zawsze chronione** przez silnik zachowania.

> **Po co używać wielu tokenów, skoro wystarczy ich niewiele?** Każde żądanie przechodzi przez potok kompresji OmniRoute **w sposób transparentny** — bez zmian po stronie klienta. To teraz **zestaw 13 kompozycyjnych silników**, które działają w kolejności i można je dowolnie łączyć dla poszczególnych kombinacji routingu — bazując na pomysłach z [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ ponad 90 tys.), [LLMLingua-2](https://github.com/microsoft/LLMLingua) i [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### Zestaw 13 silników

Silniki działają w kolejności potoku; każdy z nich można niezależnie włączać, wyłączać i konfigurować dla poszczególnych kombinacji:

<table>
  <tr><th align="center">#</th><th align="left">Silnik</th><th align="left">Działanie</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Usuwa zawartość powtarzającą się między turami (adresowanie na podstawie zawartości, między turami)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Archiwizuje duże bloki za znacznikami pobierania, pobieranymi na żądanie</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Usuwanie zbędnych białych znaków i skracanie adresów URL obrazów (lekka podstawa o niskim opóźnieniu)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Inteligentne filtrowanie wyników narzędzi, usuwanie duplikatów i obcinanie (świadomość poleceń)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Przede wszystkim bezstratna kompresja JSON + ograniczona kompresja diagnostyczna wyników powłoki/łatek/wyszukiwania/kompilacji (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Bezstratna kompaktowa reprezentacja tabelaryczna tablic JSON (około 30%) za pomocą dołączonego kodeka <b>GCF</b></td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Ekstrakcyjne ocenianie zdań względem ostatniego zapytania użytkownika</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Oparta na regułach kompresja prozy (około 65–75% dla danych wyjściowych)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Podsumowywanie + stopniowe „starzenie” wcześniejszych tur</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Semantyczne przycinanie ML za pomocą MobileBERT ONNX — bezpieczne dla kodu, asynchroniczne</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heurystyczne przycinanie tokenów z opcjonalnym poziomem małego modelu (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Eksperymentalne kodowanie kontekstu jako obrazu dla zmierzonego Claude Fable 5 w bezpośredniej komunikacji z Anthropic; transformatory GPT 5.6 pozostają w trybie fail-closed do czasu otrzymania potwierdzeń od dostawcy. Cztery profile kompresji (domyślnie agresywny, zrównoważony, bezpieczny dla kodu, przekazywanie bez zmian) (najbardziej agresywny; wymaga jawnego włączenia)</td></tr>
</table>

Bloki kodu, adresy URL i dane strukturalne są **zawsze zachowywane** bit po bicie. **Gotowe ustawienia jednym kliknięciem** łączą silniki:

<table>
  <tr><th align="left">Tryb</th><th align="left">Oszczędność</th><th align="left"><img width="2000" height="0" alt=""> Najlepsze zastosowanie</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Bezpieślna opcja domyślna działająca zawsze</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Codzienne programowanie</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Długie sesje z dużą liczbą narzędzi</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Maksymalna oszczędność</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Dane wyjściowe powłoki/testów/kompilacji/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Warstwowy (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Mieszane prompty + logi narzędzi</td></tr>
</table>

**Przykład z życia — tryb Standard:**

> **Przed (69 tokenów):** _„Powodem ponownego renderowania komponentu React jest prawdopodobnie tworzenie nowej referencji obiektu podczas każdego cyklu renderowania. Gdy przekazujesz obiekt zdefiniowany bezpośrednio w kodzie jako właściwość, płytkie porównanie Reacta za każdym razem uznaje go za inny obiekt, co wywołuje ponowne renderowanie. Zalecam użycie useMemo do zapamiętania obiektu.”_
>
> **Po (19 tokenach):** _„Nowa referencja obiektu przy każdym renderowaniu. Obiekt zdefiniowany bezpośrednio jako właściwość = nowa referencja = ponowne renderowanie. Owiń w useMemo.”_
>
> **Ta sama odpowiedź. O 72% mniej tokenów. Zero utraty dokładności.** ✅

**Przykład PT-BR — tryb [Troglodita](https://github.com/leninejunior/troglodita):**

> **Wcześniej (42 tokeny):** _„Problem polega na tym, że komponent renderuje się ponownie, ponieważ w każdym cyklu renderowania tworzona jest nowa referencja obiektu. Zalecam użycie useMemo.”_
>
> **Później (12 tokenów):** _„Ponowne renderowanie: nowa referencja w każdym cyklu (obiekt inline tworzony ponownie). Użyj `useMemo`.”_
>
> **Ta sama odpowiedź. Około 70% mniej tokenów. Precyzja techniczna zachowana.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### Poza silnikami — style wyjściowe, adaptacyjne pokrętło i sterowanie na żądanie

Kształtuj odpowiedź, dostosuj ją do okna kontekstu modelu lub wybierz plan kompresji dla każdego żądania.

#### Style wyjściowe

| Styl                               | <img width="2000" height="0" alt=""> Co robi                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| Zwięzła proza                      | Usuwa wypełniacze i asekuracyjne sformułowania, zachowując szczegóły techniczne.           |
| Mniej kodu                         | Prosi o najmniejszą działającą zmianę i ponownie wykorzystuje istniejący kod.              |
| Kucyk (leniwy starszy programista) | Sprawdza, co można ponownie wykorzystać lub usunąć, i prosi o naprawę przyczyny źródłowej. |
| Mam ADHD (najpierw działanie)      | Zaczyna od działania, numeruje kroki i kończy jednym konkretnym następnym krokiem.         |
| Zwięzły CJK (文言)                 | Używa zwięzłego klasycznego chińskiego. Dostępny dla `zh`.                                 |

Każdy styl ma intensywności `lite`, `full` i `ultra`. Dodaj styl, umieszczając wpis w rejestrze stylów wyjściowych.

#### Adaptacyjny budżet kontekstu

| Ustawienie | Opcje                                                                                                                                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Zasada     | `reserve-output` (domyślnie) rezerwuje miejsce na odpowiedź i margines bezpieczeństwa. `percentage` używa części okna kontekstu. `absolute` ustawia stały docelowy limit tokenów.                                  |
| Tryb       | `floor` może zwiększyć wybrany plan, aby zmieścić go w oknie kontekstu. `replace-autotrigger` używa budżetu do automatycznego zwiększania poziomu. `off` zachowuje automatyczny wyzwalacz oparty na progu tokenów. |

#### Gdzie podejmowana jest decyzja o kompresji

| Kolejność | <img width="2000" height="0" alt=""> Źródło                                     |
| --------- | ------------------------------------------------------------------------------- |
| 1         | Rozpoznany nagłówek żądania `x-omniroute-compression`                           |
| 2         | Nadpisanie kombinacji routingu                                                  |
| 3         | Aktywny nazwany profil                                                          |
| 4         | Adaptacyjny budżet kontekstu lub automatyczny wyzwalacz oparty na progu tokenów |
| 5         | Domyślne ustawienie panelu kompresji                                            |
| 6         | Wyłączone, gdy nie ma zastosowania żaden plan                                   |

Globalny przełącznik kompresji ma pierwszeństwo przed tą tabelą. Nagłówek odpowiedzi `X-OmniRoute-Compression` zawiera `<mode>; source=<source>`.

[Przewodnik po kompresji](docs/compression/COMPRESSION_GUIDE.md) · [Kompresja RTK](docs/compression/RTK_COMPRESSION.md) · [Silniki kompresji](docs/compression/COMPRESSION_ENGINES.md)

Opcjonalny mechanizm ewaluacyjny (`npm run eval:compression`) porównuje wierność odpowiedzi i oszczędność tokenów na stałym korpusie.

<br/>

<a id="quick-start"></a>

# Szybki start

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="Szybki start OmniRoute w sześciu krokach. Sprawdź za pomocą node --version, czy używasz Node.js 22.22.2 lub nowszej wersji w 22.x albo wersji 24.x, 25.x lub 26.x. Uruchom npm install -g omniroute, a następnie omniroute. Otwórz panel pod adresem http://localhost:20128, ustaw hasło i połącz dostawcę. W sekcji Klucze API utwórz klucz OmniRoute i zapisz go, gdy zostanie wyświetlony. Wyślij żądanie POST do /v1/chat/completions z modelem auto. GET /v1/models wyświetla, do czego może uzyskać dostęp Twój klucz. Uruchom omniroute configure codex lub omniroute run claude --model auto, aby połączyć swoje narzędzie programistyczne.">

<sub>Zakres Node.js pochodzi z <code>engines.node</code> w pliku <a href="../../../package.json">package.json</a>. Bez hasła do panelu nie można dodawać dostawców podczas konfiguracji. Ręczna konfiguracja narzędzi: <a href="docs/guides/CLI-INTEGRATIONS.md">Integracje CLI</a>.</sub>

**Pierwsze żądanie**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Sprawdź, do których modeli może uzyskać dostęp Twój klucz**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Ręczne ustawienia narzędzia**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Wybór dostawcy.** Wybierz dostawcę, którego aktualne warunki i limit odpowiadają Twojemu przypadkowi użycia. Darmowe plany mogą wymagać rejestracji, zatwierdzenia lub metody płatności. Zapoznaj się z [Przewodnikiem po darmowych planach](docs/getting-started/FREE-TIERS-GUIDE.md); dostępność bez klucza nie jest gwarantowana, a dostawcy oznaczeni jako `tos: avoid` są domyślnie wykluczeni z `auto`.

> [!TIP]
> **Ostrzeżenia dotyczące instalacji.** `npm warn ERESOLVE` i ostrzeżenia dotyczące zależności peer [są nieszkodliwe](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Instalacja z zablokowanymi hookami cyklu życia.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> Drzewo zależności npm dostarcza prebuild SQLite, powiązanie wreq specyficzne dla platformy
> oraz opcjonalne środowisko uruchomieniowe ONNX CPU. Jeśli przechowujesz już dane uwierzytelniające CLI w
> systemowym pęku kluczy, uruchom `omniroute runtime repair --keytar`, aby jawnie przygotować to powiązanie. Zobacz [rozwiązywanie problemów z instalacją npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web i inni dostawcy wykorzystujący pliki cookie przeglądarki.** Pakiet npm zawiera Playwright, ale nie zawiera pliku binarnego Chromium. Przed wykonaniem pierwszego żądania do dostawcy internetowego zapoznaj się z informacją [Konfiguracja Chromium dla Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium).

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Inne metody instalacji</b><br/>
      Docker, kod źródłowy, pnpm, Arch Linux i aplikacja desktopowa.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Przewodnik konfiguracji → Metody instalacji</a> · <a href="docs/guides/DOCKER_GUIDE.md">Przewodnik Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Coś nie działa?</b><br/>
      <code>omniroute doctor</code> sprawdza bazę danych i punkt końcowy kontroli stanu serwera.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Rozwiązywanie problemów</a></sub>
    </td>
  </tr>
</table>

**Klienci, którzy nie mogą wysyłać niestandardowych nagłówków**

OmniRoute udostępnia również aliasy zgodności zawierające token:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Używaj ich wyłącznie w przypadku klientów, którzy nie mogą dołączać `Authorization: Bearer ...`. Uwierzytelnianie za pomocą nagłówka pozostaje preferowanym trybem.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## Więcej metod instalacji — Docker, źródło, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` śledzi najwyższą **opublikowaną** stabilną wersję SemVer. Nie śledzi gałęzi git `main`. Przypnij `:X.Y.Z` na potrzeby GitOps. Zobacz [Kanały wydań Dockera](docs/guides/DOCKER_GUIDE.md#release-channels). Obraz przypina **`OMNIROUTE_MEMORY_MB=1024`**. To wystarcza do pulpitu i lekkiego czatu. **Agenty kodujące** (`POST /v1/responses` z Claude Code, Codex, Grok, …) potrzebują znacznie większego sterty V8, w przeciwnym razie proces kończy się błędem `FATAL ERROR` przy około 12 GiB podczas działania dwóch nakładających się długich kontekstów. Ustaw rozmiar kontenera powyżej rozmiaru sterty (bufory natywne znajdują się poza V8):

| <img width="2000" height="0" alt=""> Obciążenie | Sterta (`-e OMNIROUTE_MEMORY_MB`) | Kontener (`--memory`) |
| ----------------------------------------------- | --------------------------------- | --------------------- |
| Pulpit / lekki czat                             | `1024` (domyślna wartość obrazu)  | ≥2 g                  |
| Jeden agent kodujący                            | `8192`                            | ≥10 g                 |
| Dwóch jednoczesnych długich `/v1/responses`     | `10240`–`12288`                   | ≥12–16 g              |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Pełna tabela: [Przewodnik Dockera — pamięć RAM w czasie działania](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Kanał przedpremierowy Dockera:** `diegosouzapw/omniroute:next` i
> `diegosouzapw/omniroute:next-web` śledzą bieżącą domyślną gałąź `release/v*`.
> Te zmienne tagi są przeznaczone wyłącznie do testowania nieopublikowanych poprawek i
> **nie są obsługiwane w środowisku produkcyjnym**. Zobacz
> [Kanały wydań Dockera](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Standardowa instalacja `bun install` oraz instalacja globalna (`bun install -g omniroute`) są obsługiwane dzięki wykrywaniu środowiska wykonawczego Bun:

- **Wbudowany `bun:sqlite`**: OmniRoute używa wbudowanego sterownika Bun `bun:sqlite` podczas działania pod Bun, a w Node.js korzysta z `better-sqlite3` lub `sql.js`.
- **Automatyczny wybór bundlera Webpack w trybie deweloperskim**: Tryb deweloperski (`bun run dev`) automatycznie wykrywa Bun i wyłącza Turbopack na rzecz Webpacka, aby zapobiec niezgodnościom natywnych powiązań V8. Kompilacje produkcyjne (`bun run build`) dokładnie stosują `OMNIROUTE_USE_TURBOPACK`, tak jak w Node: domyślnie używają Turbopack, a `OMNIROUTE_USE_TURBOPACK=0` służy do kompilacji z użyciem Webpacka (`Dockerfile.bun` udostępnia tę opcję jako `--build-arg`).
- **Dedykowany Dockerfile dla Bun**: Wieloetapowy `Dockerfile.bun` dla natywnych wdrożeń produkcyjnych Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Zainstaluj i uruchom za pomocą Bun
bun install
bun run dev
```

**🛠️ Ze źródeł**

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
# Korzystanie z flake'ów Nix
nix develop
npm run dev

# Lub korzystanie z devbox
devbox run npm run dev
```

📖 [Przewodnik Dockera](docs/guides/DOCKER_GUIDE.md) — profile Compose, HTTPS Caddy, tunele Cloudflare.

**🦭 Podman**

```bash
# 1. Przygotuj katalog danych montowany przez powiązanie
mkdir -p data

# 2. Tylko Linux + lokalny Podman bez roota (nigdy zdalny klient Podman Machine):
podman unshare chown 1000:1000 ./data

# 3. Ustaw wskazówkę środowiska wykonawczego, zbuduj lokalny obraz Compose i uruchom
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

W systemach macOS lub Windows Podman korzysta ze zdalnej maszyny Podman Machine: pomiń
`podman unshare` i postępuj zgodnie z [wskazówkami dotyczącymi katalogu danych dla konkretnej topologii](../../../contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Przewodnik Podmana](../../../contrib/podman/README.md) — kompilacje Compose, Podman Machine oraz
konfiguracja Linux/systemd Quadlet.

**Programowanie lokalne**

Uruchom `npm ci`, a następnie `npm run setup:dev` w kopii roboczej źródeł. Polecenie konfiguracji
przygotowuje zweryfikowane narzędzia deweloperskie, sprawdza zależności natywne, tworzy lub aktualizuje
`.env` oraz instaluje hooki Husky. Uruchom aplikację za pomocą `npm run dev`.

Aby korzystać ze środowiska bez pulpitu, użyj profilu Dockera `base` (powyżej) lub
[przewodnika Termux](docs/guides/TERMUX_GUIDE.md). CLI i pulpit internetowy są obsługiwane przez
ten sam proces na jednym porcie, dlatego obecnie nie ma osobnego pakietu przeznaczonego wyłącznie dla CLI.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute w działaniu

<a id="video-guides"></a>

## Przewodniki wideo

Twórcy ze społeczności opublikowali tysiące filmów na temat OmniRoute. Skorzystaj z listy odpowiadającej Twoim potrzebom.

### Jeśli chcesz zobaczyć, jak ktoś konfiguruje OmniRoute

Najnowsze poradniki. Każdy link został sprawdzony za pomocą punktu końcowego oEmbed YouTube w dniu 2026-11-16.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Twórca                                                            | Zakres materiału                                                                           | Opublikowano | Wyświetlenia w chwili sprawdzenia |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------ | --------------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Instalowanie i konfigurowanie OmniRoute z bezpłatnymi interfejsami API LLM dla Claude Code | 2026-11-04   |                            55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Łączenie Claude, GPT i Gemini z OmniRoute                                                  | 2026-10-23   |                             1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Uruchamianie Hermes Agent za pośrednictwem OmniRoute (po arabsku)                          | 2026-11-05   |                            12,711 |

### Jeśli chcesz obejrzeć filmy z największą liczbą wyświetleń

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

|   # | <img width="2000" height="0" alt=""> Twórca                                      | Platforma      | Opublikowano | Znane wyświetlenia |
| --: | -------------------------------------------------------------------------------- | -------------- | ------------ | -----------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18   |          3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05   |          1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21   |          1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26   |            785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02   |            692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06   |            685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29   |            620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09   |            610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22   |            547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18   |            426,596 |

Tytuły i opisy twórców należą do nich. Niektóre obiecują więcej, niż gwarantuje OmniRoute; o tym, co faktycznie otrzymasz, decydują limity i warunki dostawców.

### Jeśli chcesz poznać liczby

| <img width="2000" height="0" alt=""> Platforma |     Filmy | Znane wyświetlenia |
| ---------------------------------------------- | --------: | -----------------: |
| YouTube                                        |     2,547 |         17,527,377 |
| Instagram                                      |       680 |         18,210,203 |
| TikTok                                         |       838 |         13,668,846 |
| **Razem**                                      | **4,065** |     **49,406,426** |

Stan na dzień 2026-12-23: **4,065 unikalnych filmów** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 znanych wyświetleń**, **2,505 kanałów i profili**. Duplikaty są scalane według kanonicznego adresu URL, z zachowaniem najwyższej liczby; filmy, dla których nie ma jeszcze liczby wyświetleń, nie są uwzględniane. Czasy zbierania danych różnią się w zależności od platformy.

### Jeśli nagrałeś film

**Nagrałeś film o OmniRoute?** Otwórz [zgłoszenie](https://github.com/cheaper-inference/OmniRoute/issues/new) lub [dyskusję](https://github.com/cheaper-inference/OmniRoute/discussions) z linkiem, a dodamy go tutaj.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# Społeczność i pomoc

> Wszystko w jednym miejscu — obserwuj opiekuna projektu, porozmawiaj ze społecznością lub otwórz zgłoszenie.

| Kanał                                                                       | Gdzie / jak                                                                                                                  |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — obserwuj opiekuna projektu                                | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                    |
| 🐙 **GitHub** — obserwuj, aby otrzymywać informacje o wydaniach i wskazówki | [@diegosouzapw](https://github.com/diegosouzapw)                                                                             |
| 💬 **Discord**                                                              | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                       |
| ✈️ **Telegram**                                                             | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                       |
| 🟢 **WhatsApp — 🌍 Globalny**                                               | [dołącz do grupy](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                           |
| 🟢 **WhatsApp — 🇧🇷 Brazylia**                                               | [dołącz do grupy](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                           |
| 🌍 **Strona internetowa**                                                   | [omniroute.online](https://omniroute.online)                                                                                 |
| 🌍 **🌍StHub — społeczność OmniRoute (bezpłatna)**                          | [portal sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                        |
| 📦 **Kod źródłowy**                                                         | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                     |
| 🐛 **Zgłoś błąd**                                                           | [otwórz zgłoszenie](https://github.com/cheaper-inference/OmniRoute/issues) — dołącz wynik `npm run system-info`              |
| 🤝 **Współtwórz projekt**                                                   | [CONTRIBUTING.md](CONTRIBUTING.md) · [Model rozgałęziania i wydań](docs/ops/BRANCHING_MODEL.md) · wybierz `good first issue` |
| 💚 **Wesprzyj projekt**                                                     | [Sposoby wsparcia ↑](#-support-omniroute) · [Sponsorzy GitHub](https://github.com/sponsors/diegosouzapw)                     |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## Stos technologiczny

Informacje o tym, z czego zbudowano OmniRoute, zgodnie z deklaracją w [`package.json`](../../../package.json) w gałęzi `release/v3.8.56`.

<table>
  <tr><th align="left">Warstwa</th><th align="left">Technologia</th></tr>
  <tr><td nowrap><b>Środowisko uruchomieniowe</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x od 22.22.2 oraz 24.x do 26.x). Bun 1.4.5 jest przypięty wyłącznie do uruchamiania kilku skryptów kompilacji oraz ścieżki zgodności działającej w trybie best effort; nie jest obsługiwanym środowiskiem uruchomieniowym</td></tr>
  <tr><td nowrap><b>Język</b></td><td>TypeScript 6 dla aplikacji i silnika strumieniowania (<code>src/</code> oraz <code>open-sse/</code>); interfejs wiersza poleceń <code>omniroute</code> w <code>bin/</code> to JavaScript w modułach ES</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, wraz z dołączonym zestawem interfejsu użytkownika Keak CI (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Baza danych</b></td><td>SQLite z rejestrowaniem WAL przez better-sqlite3, z łańcuchem awaryjnego przełączania sterowników — 213 modułów w <code>src/lib/db/</code>, 281 migracji</td></tr>
  <tr><td nowrap><b>Pamięć</b></td><td>Wyszukiwanie pełnotekstowe SQLite FTS5 + wektory osadzeń kwantyzowane do int8 z typowanym wygaszaniem; opcjonalnie Qdrant</td></tr>
  <tr><td nowrap><b>Schematy</b></td><td>Zod 4 — kontrakty API oraz walidacja danych wejściowych/wyjściowych narzędzi MCP</td></tr>
  <tr><td nowrap><b>Protokoły</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 narzędzi) + A2A v0.3 (JSON-RPC 2.0 + SSE) ze zgodnością klienta A2A v1.0</td></tr>
  <tr><td nowrap><b>Strumieniowanie</b></td><td>Server-Sent Events (SSE) + most WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Kompresja</b></td><td>15 wbudowanych silników, w tym RTK, Caveman, LLMLingua-2 (ONNX, domyślnie TinyBERT), headroom i OmniGlyph</td></tr>
  <tr><td nowrap><b>Uwierzytelnianie i bezpieczeństwo</b></td><td>OAuth 2.0 (PKCE) + JWT + klucze API + uwierzytelnianie zakresowe MCP · opcjonalne logowanie za pomocą Entra ID, OIDC i TOTP · AES-256-GCM w spoczynku · DOMPurify</td></tr>
  <tr><td nowrap><b>Ukrywanie</b></td><td>wreq-js — podszywanie się pod odciski TLS JA3 / JA4, 3-poziomowe proxy</td></tr>
  <tr><td nowrap><b>Odporność</b></td><td>Wyłącznik obwodu dostawcy, czas schładzania połączenia, blokada modelu, wykładnicze zwiększanie opóźnienia, adaptacyjne dopuszczanie</td></tr>
  <tr><td nowrap><b>Rejestrowanie</b></td><td>pino — strukturyzowane dzienniki JSON z kontekstem żądania</td></tr>
  <tr><td nowrap><b>Testowanie</b></td><td>Uruchamiacz testów Node.js + Vitest + Playwright — ponad 9500 plików testów w <code>tests/</code> (jednostkowe, integracyjne, E2E, bezpieczeństwa, ekosystemu)</td></tr>
  <tr><td nowrap><b>Platformy</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · komputer stacjonarny (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — publikowanie w npm za pośrednictwem Trusted Publishing (OIDC) oraz obrazów w Docker Hub przy wydaniu</td></tr>
  <tr><td nowrap><b>Linki</b></td><td><a href="https://omniroute.online">Witryna internetowa</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## Dokumentacja

Każdy plik Markdown w katalogu [`docs/`](docs/) poza tłumaczeniami jest wymieniony poniżej, podobnie jak dokumenty znajdujące się w innych miejscach repozytorium (przewodnik współtworzenia, dziennik zmian, pliki README pakietów oraz plik OpenAPI). Przeszukiwalny indeks znajduje się w [`docs/README.md`](docs/README.md). Tłumaczenia na 66 języków znajdują się w [`docs/i18n/`](../README.md).

| Jeśli…                                                | <img width="2000" height="0" alt=""> Najpierw przeczytaj       | Następnie przejrzyj                |
| ----------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| dopiero poznajesz OmniRoute                           | [Indeks dokumentacji](docs/README.md)                          | [13 dokumentów](#docs-start)       |
| wdrażasz serwer lub nim zarządzasz                    | [Przewodnik Docker](docs/guides/DOCKER_GUIDE.md)               | [24 dokumenty](#docs-deploy)       |
| chcesz kontrolować sposób routowania żądań            | [Silnik Auto-Combo](docs/routing/AUTO-COMBO.md)                | [20 dokumentów](#docs-routing)     |
| chcesz śledzić wydatki i limity                       | [Śledzenie kosztów i wydatków](docs/guides/COST_TRACKING.md)   | [10 dokumentów](#docs-usage)       |
| łączysz konkretnego dostawcę                          | [Dokumentacja dostawców](docs/reference/PROVIDER_REFERENCE.md) | [33 dokumenty](#docs-providers)    |
| chcesz oszczędzać tokeny lub dodawać kontekst         | [Przewodnik kompresji](docs/compression/COMPRESSION_GUIDE.md)  | [11 dokumentów](#docs-compression) |
| używasz narzędzia do programowania lub CLI omniroute  | [Integracje CLI](docs/guides/CLI-INTEGRATIONS.md)              | [17 dokumentów](#docs-cli)         |
| tworzysz integrację z API                             | [Dokumentacja API](docs/reference/API_REFERENCE.md)            | [17 dokumentów](#docs-api)         |
| chcesz rozszerzyć OmniRoute lub monitorować jego ruch | [Rynek wtyczek](docs/frameworks/PLUGIN_MARKETPLACE.md)         | [16 dokumentów](#docs-extend)      |
| kierujesz ruch upstream przez proxy                   | [Przewodnik po proxy](docs/ops/PROXY_GUIDE.md)                 | [6 dokumentów](#docs-network)      |
| przeprowadzasz przegląd bezpieczeństwa                | [Zasady bezpieczeństwa](SECURITY.md)                           | [17 dokumentów](#docs-security)    |
| chcesz zrozumieć kod                                  | [Architektura](docs/architecture/ARCHITECTURE.md)              | [10 dokumentów](#docs-internals)   |
| chcesz współtworzyć projekt                           | [Współtworzenie](CONTRIBUTING.md)                              | [25 dokumentów](#docs-project)     |
| szukasz informacji o zasobach                         | [Ikony flag](../../assets/flags/README.md)                     | [1 dokument](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### Jeśli dopiero poznajesz OmniRoute

Zainstaluj aplikację, połącz pierwszego dostawcę i poznaj pulpit nawigacyjny. Temat: **Pierwsze kroki**.

| Dokument                                                                        | <img width="2000" height="0" alt=""> Na jakie pytanie odpowiada                                          | Plik                                       |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Indeks dokumentacji](docs/README.md)                                           | Możliwy do przeglądania indeks całego zestawu dokumentacji, pogrupowany według celu                      | `docs/README.md`                           |
| [Przewodnik szybkiego startu](docs/getting-started/QUICK-START.md)              | Instalacja, połączenie kwalifikującego się dostawcy i wskazanie OmniRoute w IDE                          | `docs/getting-started/QUICK-START.md`      |
| [Przewodnik po dostawcach](docs/getting-started/PROVIDERS-GUIDE.md)             | Czym jest dostawca i jak połączyć modele AI z OmniRoute                                                  | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Przewodnik po bezpłatnych poziomach](docs/getting-started/FREE-TIERS-GUIDE.md) | Jak działa bezpłatny dostęp u dostawców i jak odpowiedzialnie go łączyć                                  | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Przewodnik Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)               | Wprowadzenie dla początkujących do wyboru modelu przez OmniRoute dla każdego żądania                     | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Dostawcy Web Cookie](docs/getting-started/WEB-COOKIE-GUIDE.md)                 | Korzystanie z usługi AI za pośrednictwem istniejącej sesji przeglądarki zamiast klucza API               | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Przewodnik Self-Host](../../getting-started/SELF_HOST_GUIDE.md)                | Pięciominutowe wdrożenie na własnym serwerze za pomocą Docker Compose                                    | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Przewodnik użytkownika](docs/guides/USER_GUIDE.md)                             | Dostawcy, kombinacje, integracja CLI i wdrażanie                                                         | `docs/guides/USER_GUIDE.md`                |
| [Przewodnik konfiguracji](docs/guides/SETUP_GUIDE.md)                           | Wszystkie metody instalacji, konfiguracja narzędzi CLI, konfiguracja MCP/A2A i dostrajanie limitów czasu | `docs/guides/SETUP_GUIDE.md`               |
| [Galeria funkcji](docs/guides/FEATURES.md)                                      | Wizualny przegląd każdej sekcji pulpitu nawigacyjnego                                                    | `docs/guides/FEATURES.md`                  |
| [Poziomy](docs/guides/TIERS.md)                                                 | Jak dostawcy są grupowani w trzy poziomy ekonomiczne na potrzeby routowania                              | `docs/guides/TIERS.md`                     |
| [Rozwiązywanie problemów](docs/guides/TROUBLESHOOTING.md)                       | Typowe problemy i ich rozwiązania, w tym ostrzeżenia dotyczące instalacji                                | `docs/guides/TROUBLESHOOTING.md`           |
| [Przewodnik odinstalowywania](docs/guides/UNINSTALL.md)                         | Całkowite usunięcie dla każdej metody instalacji                                                         | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### Jeśli wdrażasz serwer lub nim zarządzasz

Uruchamiaj OmniRoute na laptopie, VPS-ie, platformie kontenerowej lub telefonie i konfiguruj go. Temat: **Instalacja, wdrażanie i konfiguracja**.

| <img width="2000" height="0" alt=""> Dokument                                          | Na jakie pytania odpowiada                                                                                | Plik                                      |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Przewodnik Docker](docs/guides/DOCKER_GUIDE.md)                                       | Uruchamianie Docker, profile Compose, HTTPS w Caddy, tunele i tagi obrazów                                | `docs/guides/DOCKER_GUIDE.md`             |
| [Przewodnik Podman](../../../contrib/podman/README.md)                                 | Compose w Podman i integracja Quadlet z systemd, uwagi dotyczące SELinux                                  | `contrib/podman/README.md`                |
| [Pakiet bez interfejsu dla VPS z systemem Linux](../../../contrib/vps/README.md)       | Uruchamianie opublikowanego obrazu serwera na VPS-ie z systemem Linux bez aplikacji desktopowej           | `contrib/vps/README.md`                   |
| [Narzędzia pomocnicze dla Windows](../../../contrib/windows/README.md)                 | Skrypty uruchamiane dwukrotnym kliknięciem do uruchamiania OmniRoute z lokalnej kopii źródłowej w Windows | `contrib/windows/README.md`               |
| [Wdrażanie na maszynie wirtualnej](docs/ops/VM_DEPLOYMENT_GUIDE.md)                    | Wdrażanie VM + nginx + Cloudflare od początku do końca                                                    | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Wdrażanie na Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                             | Wdrażanie na Fly.io z trwałą pamięcią                                                                     | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Wdrażanie na Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)                    | Nakładki Kustomize dla k3s i k8s oraz wykres Helm                                                         | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Tryb bez interfejsu](../../guides/HEADLESS.md)                                        | Uruchamianie wyłącznie proxy `/v1/*` bez panelu                                                           | `docs/guides/HEADLESS.md`                 |
| [Przewodnik po aplikacji Electron Desktop](docs/guides/ELECTRON_GUIDE.md)              | Aplikacja desktopowa dla Windows, macOS i Linux                                                           | `docs/guides/ELECTRON_GUIDE.md`           |
| [Kod źródłowy aplikacji Electron](../../../electron/README.md)                         | Sposób budowania i pakowania powłoki desktopowej                                                          | `electron/README.md`                      |
| [Przewodnik Termux](docs/guides/TERMUX_GUIDE.md)                                       | Uruchamianie OmniRoute jako serwera bez interfejsu na Androidzie                                          | `docs/guides/TERMUX_GUIDE.md`             |
| [Przewodnik PWA](docs/guides/PWA_GUIDE.md)                                             | Instalowanie panelu jako aplikacji Progressive Web App                                                    | `docs/guides/PWA_GUIDE.md`                |
| [Lokalny Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)                         | OmniRoute w Docker z Ollama uruchomionym na hoście                                                        | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                             | Używanie Docker Model Runner jako lokalnego dostawcy                                                      | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Kontener z logowaniem przez przeglądarkę](../../../docker/vnc-browser/README.md)      | Izolowana przeglądarka dla dostawców wymagających interaktywnego logowania w witrynie                     | `docker/vnc-browser/README.md`            |
| [Tryb zdalny](docs/guides/REMOTE-MODE.md)                                              | Sterowanie zdalnym OmniRoute z poziomu CLI laptopa za pomocą tokenów o ograniczonym zakresie              | `docs/guides/REMOTE-MODE.md`              |
| [Przewodnik po tunelach](docs/ops/TUNNELS_GUIDE.md)                                    | Publiczne udostępnianie lokalnego serwera przez tunele                                                    | `docs/ops/TUNNELS_GUIDE.md`               |
| [Konfiguracja Redis dla środowiska produkcyjnego](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Opcjonalny Redis dla pamięci podręcznych, reguł koligacji i konfiguracji wieloinstancyjnych               | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Przewodnik po bazie danych](docs/ops/DATABASE_GUIDE.md)                               | Schemat, migracje i operacje na bazie danych                                                              | `docs/ops/DATABASE_GUIDE.md`              |
| [Środowisko uruchomieniowe SQLite](docs/ops/SQLITE_RUNTIME.md)                         | Sposób rozwiązywania sterownika SQLite podczas uruchamiania                                               | `docs/ops/SQLITE_RUNTIME.md`              |
| [Zmienne środowiskowe](docs/reference/ENVIRONMENT.md)                                  | Każda zmienna `.env` i jej wartość domyślna                                                               | `docs/reference/ENVIRONMENT.md`           |
| [Flagi funkcji](docs/reference/FEATURE_FLAGS.md)                                       | Przełączniki środowiska uruchomieniowego i sposób ich zmiany                                              | `docs/reference/FEATURE_FLAGS.md`         |
| [Uwierzytelnianie zarządzania](docs/guides/MANAGEMENT-AUTH.md)                         | Cztery rodziny poświadczeń, które mogą autoryzować trasy zarządzania                                      | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Przewodnik i18n](docs/guides/I18N.md)                                                 | Obsługa 67 języków, proces tłumaczenia i RTL                                                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### Jeśli chcesz kontrolować sposób routowania żądań

Kombinacje, strategie, mechanizmy awaryjne i trzy mechanizmy odporności. Temat: **Routing, kombinacje i odporność**.

| <img width="2000" height="0" alt=""> Dokument                                            | Na jakie pytania odpowiada                                                       | Plik                                            |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Silnik Auto-Combo](docs/routing/AUTO-COMBO.md)                                          | Czynniki oceny, strategie, pakiety trybów i samonaprawianie                      | `docs/routing/AUTO-COMBO.md`                    |
| [Routing oparty najpierw na subskrypcji](docs/routing/SUBSCRIPTION_LADDER.md)            | Preferowanie połączeń uwzględnionych w planie przed płatnymi                     | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                     | Odrzucanie każdego celu, który nie jest weryfikowalnie bezpłatny                 | `docs/routing/STRICT_ZERO_COST.md`              |
| [Silnik współdzielenia limitu](docs/routing/QUOTA_SHARE.md)                              | Dzielenie limitu czasowego współdzielonego konta między klucze                   | `docs/routing/QUOTA_SHARE.md`                   |
| [Preferencje połączeń klucza API](../../routing/API_KEY_CONNECTION_PREFERENCE.md)        | Kierowanie każdego projektu do własnego głównego konta z mechanizmem awaryjnym   | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Lista dozwolonych i blokowanych modeli](docs/routing/MODEL_EXPOSURE_LIST.md)            | Wybór modeli reklamowanych przez `/v1/models`                                    | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Inteligencja modeli](../../routing/MODEL_INTELLIGENCE.md)                               | Współtworzony przez społeczność sygnał jakości ELO używany przez routing         | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Routing rozumowania](docs/routing/REASONING_ROUTING.md)                                 | Reguły kierowania na podstawie wymagań dotyczących rozumowania                   | `docs/routing/REASONING_ROUTING.md`             |
| [Odtwarzanie rozumowania](docs/routing/REASONING_REPLAY.md)                              | Odtwarzanie treści rozumowania dostawcom, którzy wymagają jej w kolejnych turach | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministyczny routing](../../routing/DETERMINISTIC_ROUTING.md)                       | Deterministyczne strategie dla samodzielnie hostowanego punktu wejścia           | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Samodzielnie hostowany punkt wejścia OpenAI](../../routing/SELF_HOSTED_OPENAI_ENTRY.md) | Kierowanie `/v1/chat/completions` do własnych serwerów zgodnych z OpenAI         | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Prawidłowe puste tury](../../routing/EMPTY_TURNS.md)                                    | Sposób zachowania tur asystenta bez widocznego tekstu                            | `docs/routing/EMPTY_TURNS.md`                   |
| [Tryb Chaos](docs/guides/CHAOS-MODE.md)                                                  | Wysyłanie jednego zadania jednocześnie do kilku dostawców                        | `docs/guides/CHAOS-MODE.md`                     |
| [Budżet myślenia](docs/guides/THINKING_BUDGET.md)                                        | Przepisywanie parametrów myślenia i rozumowania klienta w drodze do dostawców    | `docs/guides/THINKING_BUDGET.md`                |
| [Przewodnik po odporności](docs/architecture/RESILIENCE_GUIDE.md)                        | Wyłącznik obwodu, czas ochłodzenia połączenia i blokada modelu                   | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptacyjny routing](docs/architecture/ADAPTIVE_ROUTING.md)                             | Zdarzenia routingu, informacje zwrotne dotyczące jakości i objaśnialność         | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Ścieżki dopuszczania](docs/architecture/admission-lanes.md)                             | Dwa systemy ścieżek, elementy kontrolujące każdą z nich i miejsce raportowania   | `docs/architecture/admission-lanes.md`          |
| [Polityka routingu](docs/OMNIROUTE_ROUTING_POLICY.md)                                    | Kolejność stosowania reguł alokacji, kondycji, limitu i opóźnienia               | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Przełączanie awaryjne dostawcy](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                    | Sposób klasyfikowania awarii przed podjęciem decyzji o ponowieniu                | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Przekazanie alokacji](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                             | Alokacja a limit dostawcy                                                        | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### Jeśli chcesz śledzić wydatki i limit

Szacowanie kosztów, śledzenie limitów, budżety zespołów i dane dotyczące bezpłatnych planów. Temat: **Wykorzystanie, limity i koszty**.

| <img width="2000" height="0" alt=""> Dokument                                       | Na jakie pytania odpowiada                                                       | Plik                                       |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------ |
| [Śledzenie kosztów i wydatków](docs/guides/COST_TRACKING.md)                        | Jak szacowane, rejestrowane i raportowane są koszty żądań                        | `docs/guides/COST_TRACKING.md`             |
| [Wykorzystanie, limity i wydatki](docs/guides/USAGE_QUOTA_GUIDE.md)                 | Analityka wykorzystania, karty limitów i limity dla poszczególnych kluczy        | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Centra kosztów zespołu](../../guides/TEAM_COST_CENTERS.md)                         | Grupowanie kluczy pod jednym właścicielem rozliczeń ze współdzielonymi budżetami | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Szablony kluczy](../../guides/KEY-TEMPLATES.md)                                    | Wielokrotnego użytku, pozbawione sekretów migawki ustawień kluczy API            | `docs/guides/KEY-TEMPLATES.md`             |
| [Raportowanie buforowanych danych wejściowych](../../ops/CACHED_INPUT_REPORTING.md) | Jak tokeny odczytane z pamięci podręcznej są wyświetlane w analityce             | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Telemetria limitów](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                             | Telemetria limitów dostawcy a rozliczenia                                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Bezpłatne poziomy i budżet bezpłatnych tokenów](docs/reference/FREE_TIERS.md)      | 34 pul z opublikowanym limitem i 369 pozycji katalogu z bezpłatnym dostępem      | `docs/reference/FREE_TIERS.md`             |
| [Rankingi bezpłatnych dostawców](docs/guides/FREE_PROVIDER_RANKINGS.md)             | Rankingi Arena ELO i niezawodność bezpłatnych dostawców przy rzeczywistym ruchu  | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitorowanie i obserwowalność](docs/ops/MONITORING_GUIDE.md)                      | Punkty końcowe stanu, metryki i dzienniki                                        | `docs/ops/MONITORING_GUIDE.md`             |
| [Nawigacja po monitorowaniu i kosztach](docs/architecture/MONITORING_SECTIONS.md)   | Struktura stron monitorowania i kosztów                                          | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### Jeśli łączysz konkretnego dostawcę

Katalog dostawców oraz przewodniki dotyczące dostawców wymagających specjalnej konfiguracji. Temat: **Dostawcy**.

| <img width="2000" height="0" alt=""> Dokument                                     | Na jakie pytanie odpowiada                                                                              | Plik                                               |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Informacje o dostawcach](docs/reference/PROVIDER_REFERENCE.md)                   | Wygenerowany katalog wszystkich zarejestrowanych dostawców                                              | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Usunięci dostawcy](docs/reference/REMOVED_PROVIDERS.md)                          | Dostawcy usunięci na prośbę swoich operatorów                                                           | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Manifest wtyczki dostawcy](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | Manifest możliwości dostawcy bezpieczny dla JSON                                                        | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                             | Udostępnianie modeli Claude za pośrednictwem konta Claude Code                                          | `docs/providers/CLAUDE_CODE.md`                    |
| [Token konfiguracji Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)      | Nawiązywanie połączenia za pomocą tokenu `claude setup-token`                                           | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                        | Żądania w formacie OpenAI za pośrednictwem uwierzytelnionej sesji claude.ai                             | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                              | Przekazywanie tur Responses Codex za pośrednictwem ChatGPT Web                                          | `docs/providers/CHATGPT_WEB.md`                    |
| [Trwały profil CDP ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md)       | Ponowne używanie trwałego profilu Chrome DevTools                                                       | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Dostawca Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)             | Dwa sposoby korzystania z OpenAI Codex za pośrednictwem OmniRoute                                       | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                               | Eksperymentalny dostawca Copilot i zastrzeżenia dotyczące jego zasad                                    | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                           | Żądania w formacie OpenAI za pośrednictwem Microsoft 365 Copilot                                        | `docs/providers/COPILOT-M365.md`                   |
| [Klucz API i CLI Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)                | Umieszczenie Cursor za OmniRoute bez sesji IDE                                                          | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor w Dockerze](docs/providers/CURSOR-DOCKER.md)                              | Konfiguracja dostawcy Cursor, gdy OmniRoute działa w kontenerze                                         | `docs/providers/CURSOR-DOCKER.md`                  |
| [Generowanie obrazów w Cursor](docs/providers/CURSOR_IMAGE.md)                    | Obrazy w ramach planu Cursor pod adresem `/v1/images/generations`                                       | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed w Dockerze](docs/providers/ZED-DOCKER.md)                                    | Import konta Zed, gdy OmniRoute działa w kontenerze                                                     | `docs/providers/ZED-DOCKER.md`                     |
| [Wprowadzenie do Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)              | Łączenie kont Google One AI (Antigravity)                                                               | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Konfiguracja Kiro](docs/guides/KIRO_SETUP.md)                                    | Dodawanie kont Kiro (hostowanego przez AWS asystenta programistycznego)                                 | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                      | Konfiguracja przekaźnika AgentRouter zgodnego z Anthropic                                               | `docs/providers/AGENTROUTER.md`                    |
| [Rodziny Alibaba i Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)        | Sposób podziału rodzin dostawców Alibaba i Qwen                                                         | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                               | Kierowanie ruchu przez punkty końcowe Azure, LMSYS i Perplexity usługi ChatPlayground                   | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                     | Zewnętrznie hostowana brama zgodna z OpenAI                                                             | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                   | Kierowanie czatu przez zarządzaną bramę subskrypcji MiniMax                                             | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate i Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                   | Dostawcy czatu dodani z katalogu Free-LLM                                                               | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Media Grok Build OAuth](../../providers/grok-cli-media.md)                       | Obrazy, wideo i mowa za pośrednictwem połączenia Grok Build                                             | `docs/providers/grok-cli-media.md`                 |
| [Generowanie obrazów Grok](../../guides/GROK_IMAGES.md)                           | Obrazy Grok pod adresem `/v1/images/generations`                                                        | `docs/guides/GROK_IMAGES.md`                       |
| [Dane wejściowe obrazu ZCode](../../ops/ZCODE_IMAGES.md)                          | Natywne bloki obrazów dla wykonawcy ZCode                                                               | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                                | Uruchamiaj rzeczywiste środowisko wykonawcze Claude Code za pośrednictwem endpointu Anthropic OmniRoute | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [Natywne API fal](../../integrations/FAL_NATIVE.md)                               | Opcjonalne wielomodalne API modeli fal                                                                  | `docs/integrations/FAL_NATIVE.md`                  |
| [Niestandardowe węzły JSON API](docs/guides/CUSTOM_JSON_API.md)                   | Łącz endpointy JSON, które nie obsługują formatu OpenAI                                                 | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importowanie dostawców z CSV lub JSON](docs/providers/CSV-IMPORT.md)             | Twórz wiele połączeń z kluczami API na podstawie jednego pliku                                          | `docs/providers/CSV-IMPORT.md`                     |
| [Rozszerzenie Browser Session Sync](../../guides/SESSION-SYNC-EXTENSION.md)       | Utrzymuj synchronizację sesji dostawców internetowych                                                   | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Kod źródłowy rozszerzenia Session Sync](../../../contrib/session-sync/README.md) | Rozszerzenie Chrome i most pętli zwrotnej synchronizujące pliki cookie sesji                            | `contrib/session-sync/README.md`                   |
| [Weryfikowanie niestandardowego modelu](../../guides/MODEL-VALIDATION.md)         | `omniroute models test-add` przed dodaniem modelu                                                       | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### Jeśli chcesz oszczędzać tokeny lub dodawać kontekst

Silniki kompresji promptów, źródła kontekstu i trwała pamięć. Temat: **Kompresja, kontekst i pamięć**.

| <img width="2000" height="0" alt=""> Dokument                                | Na jakie pytanie odpowiada                                              | Plik                                             |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------ |
| [Przewodnik po kompresji](docs/compression/COMPRESSION_GUIDE.md)             | Tryby, wyzwalacze i proaktywny potok kompresji                          | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Silniki kompresji](docs/compression/COMPRESSION_ENGINES.md)                 | Kontrakty silników, potoki warstwowe oraz interfejsy dashboardu/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Kompresja RTK](docs/compression/RTK_COMPRESSION.md)                         | Kompresja wyników poleceń, filtry i odzyskiwanie surowych wyników       | `docs/compression/RTK_COMPRESSION.md`            |
| [Format reguł kompresji](docs/compression/COMPRESSION_RULES_FORMAT.md)       | Schematy pakietów reguł JSON dla Caveman i RTK                          | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Pakiety językowe kompresji](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Wykrywanie języka i tworzenie pakietów reguł Caveman                    | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Rozszerzanie kompresji](docs/compression/EXTENDING_COMPRESSION.md)          | Dodaj własny silnik lub krok do potoku                                  | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegowane edytowanie kontekstu](docs/compression/CONTEXT_EDITING.md)       | Zarządzanie kontekstem wyłącznie dla Claude delegowane do Anthropic     | `docs/compression/CONTEXT_EDITING.md`            |
| [Pamięć](docs/frameworks/MEMORY.md)                                          | Trwała pamięć konwersacji z użyciem FTS5 i wektorów                     | `docs/frameworks/MEMORY.md`                      |
| [Kontekst lokalnego korpusu](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)        | Udostępniaj jako kontekst jeden zatwierdzony katalog plików tekstowych  | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Kontekst Notion](docs/frameworks/NOTION_CONTEXT.md)                         | Używaj obszaru roboczego Notion jako źródła kontekstu                   | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Kontekst Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                     | Używaj skarbca Obsidian jako źródła kontekstu                           | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### Jeśli używasz narzędzia do kodowania lub interfejsu CLI omniroute

Konfiguruj interfejsy CLI i edytory do kodowania oraz używaj polecenia `omniroute`. Temat: **Narzędzia CLI i agenci programistyczni**.

| <img width="2000" height="0" alt=""> Dokument                                  | Na jakie pytania odpowiada                                                                | Plik                                          |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------- |
| [Integracje CLI](docs/guides/CLI-INTEGRATIONS.md)                              | `setup-*`, `configure` i `run` dla każdego obsługiwanego narzędzia                        | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Dokumentacja CLI Tools](docs/reference/CLI-TOOLS.md)                          | Informacje dotyczące konfiguracji poszczególnych narzędzi dla CLI do kodowania i edytorów | `docs/reference/CLI-TOOLS.md`                 |
| [Konfiguracja Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)           | Wskazywanie lokalnego lub zdalnego OmniRoute w Claude Code                                | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Konfiguracja Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)               | Używanie Codex CLI z OmniRoute jako zapleczem                                             | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [Integracja z OpenCode](docs/frameworks/OPENCODE.md)                           | Sposób, w jaki OpenCode odczytuje katalog OmniRoute                                       | `docs/frameworks/OPENCODE.md`                 |
| [Wtyczka OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                       | Instalowanie i konfigurowanie `@omniroute/opencode-plugin-v2`                             | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 package](../../../@omniroute/opencode-plugin-v2/README.md) | README pakietu wtyczki OpenCode v2                                                        | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin package](../../../@omniroute/opencode-plugin/README.md)       | README pakietu wtyczki OpenCode v1                                                        | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider package](../../../@omniroute/opencode-provider/README.md)   | Starszy generator konfiguracji dla OpenCode                                               | `@omniroute/opencode-provider/README.md`      |
| [Tożsamość sesji OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md)       | Sposób zachowywania identyfikatorów rozmów OpenCode między kolejnymi turami               | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | Modele OmniRoute w natywnym selektorze Copilot Chat w VS Code                             | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                 | Towarzyszący panel CLI przeznaczony wyłącznie do kopiowania                               | `docs/guides/CLI-COMPANION.md`                |
| [Katalog modeli CLI](../../guides/CLI-MANUAL-MODELS.md)                        | Odczytywanie katalogu i zarządzanie metadanymi modeli ręcznych z poziomu CLI              | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [Kontrakty uruchamiania CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)              | Wspólny manifest identyfikatorów CLI, uruchamiania i konfiguracji                         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [Testy dymne CLI](../../guides/CLI-SMOKE-TESTS.md)                             | Odizolowany moduł testowy dla zainstalowanych CLI do kodowania                            | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [Podglądy konfiguracji CLI](../../security/CLI-CONFIGURATION.md)               | Sposób autoryzowania podglądów i zapisów konfiguracji                                     | `docs/security/CLI-CONFIGURATION.md`          |
| [Token machine-ID CLI](docs/security/CLI_TOKEN.md)                             | Sposób uwierzytelniania poleceń CLI względem lokalnego API zarządzania                    | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### Jeśli tworzysz integrację z API

API HTTP, OpenAPI, MCP, A2A, ACP i agenci chmurowi. Temat: **API i protokoły agentów**.

| <img width="2000" height="0" alt=""> Dokument                                 | Na jakie pytania odpowiada                                            | Plik                                       |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ |
| [Dokumentacja API](docs/reference/API_REFERENCE.md)                           | Publiczny interfejs `/v1` i najczęściej używane endpointy zarządzania | `docs/reference/API_REFERENCE.md`          |
| [Specyfikacja OpenAPI](../../openapi.yaml)                                    | Czytelna maszynowo specyfikacja OpenAPI 3.1                           | `docs/openapi.yaml`                        |
| [Zgodność z OpenAI](../../reference/OPENAI_COMPATIBILITY.md)                  | Interfejs API klienta zgodny z OpenAI pod adresem `/v1`               | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Instrukcja obsługi embeddings](docs/reference/EMBEDDINGS.md)                 | Uwagi dla operatorów dotyczące `POST /v1/embeddings`                  | `docs/reference/EMBEDDINGS.md`             |
| [Przykłady kodu Quickstart](../../../examples/quickstart/README.md)           | Skrypty Python, Node.js, PHP i cURL do kopiowania i wklejania         | `examples/quickstart/README.md`            |
| [Strategia backendu relay](docs/reference/RELAY_BACKEND_STRATEGY.md)          | Trzy tryby relay dla `/api/v1/relay/chat/completions`                 | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Rozwiązywanie problemów z relay](docs/reference/RELAY_TROUBLESHOOTING.md)    | Problemy z relay w Vercel, Deno i Cloudflare                          | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Przewodnik po serwerze MCP](docs/frameworks/MCP-SERVER.md)                   | Instalacja, transporty i dokumentacja 129 narzędzi                    | `docs/frameworks/MCP-SERVER.md`            |
| [README serwera MCP](../../../open-sse/mcp-server/README.md)                  | Narzędzia MCP, konfiguracje IDE, klienci Python/TS/Go                 | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                        | Integracja serwera MCP do konwersji dokumentów na Markdown            | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Indeks integracji](../../integrations/README.md)                             | Usługi zewnętrzne i narzędzia integrujące się z OmniRoute             | `docs/integrations/README.md`              |
| [Przewodnik po serwerze A2A](docs/frameworks/A2A-SERVER.md)                   | Karta agenta, zadania, umiejętności i strumieniowanie                 | `docs/frameworks/A2A-SERVER.md`            |
| [README serwera A2A](../../../src/lib/a2a/README.md)                          | Protokół JSON-RPC 2.0, umiejętności i zarządzanie zadaniami           | `src/lib/a2a/README.md`                    |
| [Przewodnik po protokołach agentów](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Kiedy używać A2A, ACP lub agentów chmurowych                          | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                 | Rejestr Agent Client Protocol i programy uruchamiające CLI            | `docs/frameworks/ACP.md`                   |
| [Agenci chmurowi](docs/frameworks/CLOUD_AGENT.md)                             | Orkiestracja Codex Cloud, Cursor, Devin i Jules                       | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                 | Przekierowywanie ruchu HTTPS agentów IDE przez OmniRoute              | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### Jeśli chcesz rozszerzyć OmniRoute lub monitorować jego ruch

Wtyczki, umiejętności, osadzone usługi, webhooki, eksporty i studia. Temat: **Rozszerzanie i monitorowanie**.

| <img width="2000" height="0" alt=""> Dokument                           | Na jakie pytanie odpowiada                                                  | Plik                                     |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)             | Samodzielne wtyczki serwera i sposób ich instalacji                         | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                         | Rozszerzanie interfejsu CLI `omniroute` za pomocą wtyczek `omniroute-cmd-*` | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | Dokumentacja referencyjna API wtyczek                                       | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plugin example](../../../examples/plugins/langfuse/README.md) | Emitowanie śladów Langfuse dla każdego przekierowanego żądania ukończenia   | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                           | Wielokrotnego użytku możliwości dla modeli i operatorów                     | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)                 | Pliki SKILL.md uczące agentów korzystania z OmniRoute                       | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)               | Narzędzia sidecar instalowane i nadzorowane przez OmniRoute                 | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)                 | Kontrakt dla natywnych backendów, Bifrost, CLIProxy i innych                | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | Haki HTTP na potrzeby zdarzeń platformy                                     | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                             | Ciągły eksport logów wywołań do magazynów analitycznych                     | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | Testy porównawcze routingu i jakości modeli                                 | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)               | Debugger ruchu HTTPS uwzględniający LLM                                     | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | Playground panelu                                                           | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | Dostawcy wyszukiwania i pobierania treści z sieci w jednym studio           | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | Opcjonalny katalog podpisanych bezpłatnych modeli                           | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                         | Lokalne PD, serie aktywności i rankingi                                     | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### Jeśli przekierowujesz ruch upstream przez proxy

Proxy wychodzące, pule proxy i mechanizmy kontroli ruchu wychodzącego. Temat: **Proxy i sieć**.

| <img width="2000" height="0" alt=""> Dokument                        | Na jakie pytanie odpowiada                                      | Plik                                 |
| -------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | Proxy HTTP, HTTPS i SOCKS5 dla ruchu upstream                   | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | Jednoczesne wklejanie wielu nazwanych proxy                     | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | Liczniki przesłanych i pobranych danych dla każdego proxy       | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | Generowanie lokalnej konfiguracji core na podstawie subskrypcji | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | Wyselekcjonowana pula bezpłatnych proxy i jej API               | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | Wymuszanie IPv4 lub IPv6 dla każdego proxy                      | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### Jeśli przeprowadzasz przegląd bezpieczeństwa

Uwierzytelnianie, mechanizmy ochronne, wzmacnianie zabezpieczeń i łańcuch dostaw. Temat: **Bezpieczeństwo i zgodność**.

| <img width="2000" height="0" alt=""> Dokument                                  | Na jakie pytania odpowiada                                          | Plik                                      |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ----------------------------------------- |
| [Polityka bezpieczeństwa](SECURITY.md)                                         | Zgłaszanie luk i obsługiwane wersje                                 | `SECURITY.md`                             |
| [Mechanizmy ochronne](docs/security/GUARDRAILS.md)                             | PII, wstrzykiwanie promptów i mechanizmy ochronne modalności        | `docs/security/GUARDRAILS.md`             |
| [Stan uwierzytelniania wnioskowania](../../security/INFERENCE_AUTH_POSTURE.md) | Sposób ochrony `/v1/models` i punktów końcowych wnioskowania        | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Przewodnik po autoryzacji](docs/architecture/AUTHZ_GUIDE.md)                  | Świadomy tras, domyślnie odmawiający potok autoryzacji              | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Poziomy ochrony tras](docs/security/ROUTE_GUARD_TIERS.md)                     | Trzy poziomy ochrony tras zarządzania                               | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                                    | Tokeny Microsoft Entra ID dla API klienta                           | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                  | Które źródła przeglądarki mogą odczytywać odpowiedzi                | `docs/security/CORS.md`                   |
| [Zgodność i audyt](docs/security/COMPLIANCE.md)                                | Rejestry audytowe działań administracyjnych i dostawców             | `docs/security/COMPLIANCE.md`             |
| [Przewodnik po trybie ukrytym](docs/security/STEALTH_GUIDE.md)                 | Obsługa odcisków TLS i nagłówków                                    | `docs/security/STEALTH_GUIDE.md`          |
| [Deszyfrowanie MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)              | Przezroczyste przechwytywanie dla CLI ignorujących ustawienia proxy | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Wykrywanie blokad](docs/security/BAN_DETECTION.md)                            | Wykrywanie blokad kont na podstawie błędów upstream                 | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                            | Oparty na słowach kluczowych filtr treści w upstreamie agentrouter  | `docs/security/AGENTROUTER_WAF.md`        |
| [Sanityzacja błędów](docs/security/ERROR_SANITIZATION.md)                      | Usuwanie śladów stosu z odpowiedzi                                  | `docs/security/ERROR_SANITIZATION.md`     |
| [Publiczne dane uwierzytelniające](docs/security/PUBLIC_CREDS.md)              | Sposób osadzania publicznych wartości OAuth upstreamu               | `docs/security/PUBLIC_CREDS.md`           |
| [Łańcuch dostaw](docs/security/SUPPLY_CHAIN.md)                                | Bramy pochodzenia i integralności dla npm i Docker                  | `docs/security/SUPPLY_CHAIN.md`           |
| [Ustalenia Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)                   | Poświadczenie opiekuna dotyczące ustaleń łańcucha dostaw            | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [Bazowy poziom bezpieczeństwa LTS](../../security/LTS_SECURITY_BASELINE.md)    | Przygotowanie pod względem bezpieczeństwa dla linii LTS v3.9.x      | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### Jeśli chcesz zrozumieć kod

Jak zbudowany jest system i jak go zmieniać. Temat: **Architektura i elementy wewnętrzne**.

| <img width="2000" height="0" alt=""> Dokument                                     | Na jakie pytania odpowiada                                  | Plik                                                |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------- |
| [Architektura](docs/architecture/ARCHITECTURE.md)                                 | Architektura systemu, przepływ danych i elementy wewnętrzne | `docs/architecture/ARCHITECTURE.md`                 |
| [Dokumentacja bazy kodu](docs/architecture/CODEBASE_DOCUMENTATION.md)             | Omówienie zawartości repozytorium                           | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Mapa repozytorium](docs/architecture/REPOSITORY_MAP.md)                          | Gdzie znajduje się każda część kodu                         | `docs/architecture/REPOSITORY_MAP.md`               |
| [Architektura open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                 | Obszar roboczy silnika strumieniowania                      | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Scenariusze modyfikacji](../../architecture/MODIFICATION_SCENARIOS.md)           | Instrukcje krok po kroku dla typowych zmian                 | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [System projektowy](docs/architecture/DESIGN_SYSTEM.md)                           | Identyfikacja wizualna i dołączony zestaw UI                | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR granicy trwałości danych](docs/architecture/persistence-backend-boundary.md) | Wymienna trwałość danych za `src/lib/db/`                   | `docs/architecture/persistence-backend-boundary.md` |
| [Decyzje dotyczące klastra](docs/architecture/cluster-decisions.md)               | Propozycja opcjonalnych profili sidecar                     | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute a alternatywy](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)           | Porównanie funkcji z innymi routerami open source           | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramy](../../diagrams/README.md)                                              | Źródła Mermaid i wyeksportowane pliki SVG                   | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### Jeśli chcesz współtworzyć projekt

Jak praca trafia do projektu i jak przygotowywane są wydania. Temat: **Współtworzenie, jakość i wydania**.

| <img width="2000" height="0" alt=""> Dokument                               | Na jakie pytanie odpowiada                                        | Plik                                             |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------ |
| [Współtworzenie](CONTRIBUTING.md)                                           | Konfiguracja środowiska deweloperskiego i wytyczne                | `CONTRIBUTING.md`                                |
| [Kodeks postępowania](CODE_OF_CONDUCT.md)                                   | Contributor Covenant                                              | `CODE_OF_CONDUCT.md`                             |
| [Dziennik zmian](CHANGELOG.md)                                              | Historia wydań według wersji                                      | `CHANGELOG.md`                                   |
| [Mapa drogowa](../../../ROADMAP.md)                                         | Planowane kamienie milowe do wersji v3.9.0 LTS i później          | `ROADMAP.md`                                     |
| [Środowisko deweloperskie](docs/DEVELOPER-ENVIRONMENT.md)                   | Działanie lokalnego pliku `.env` i sekretów podczas prac          | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Złota ścieżka współtworzenia](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)        | Najmniejsza niezawodna pętla deweloperska dla PR                  | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Model gałęzi i wydań](docs/ops/BRANCHING_MODEL.md)                         | Do czego kierowane są PR-y oraz co oznaczają `main` i tagi        | `docs/ops/BRANCHING_MODEL.md`                    |
| [Izolacja worktree](../../ops/WORKTREE_ISOLATION.md)                        | Jedno worktree i jedna gałąź na zadanie                           | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Twarde reguły](../../ops/HARD_RULES_DETAIL.md)                             | Pełny tekst i uzasadnienie twardych reguł projektu                | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Ochrona gałęzi main](docs/ops/BRANCH_PROTECTION_MAIN.md)                   | Wymagane ustawienia ochrony                                       | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                       | Własna kolejka scalania projektu                                  | `docs/ops/OMNI_QUEUE.md`                         |
| [Podręcznik scalania](docs/ops/MERGE_TRAIN.md)                              | Procedura kolejki scalania i ręcznego scalania                    | `docs/ops/MERGE_TRAIN.md`                        |
| [Kolejka integracji Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)            | Opcjonalna reguła kolejki dla gotowych integracji                 | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Bramki jakości](docs/architecture/QUALITY_GATES.md)                        | Każda bramka jakości CI                                           | `docs/architecture/QUALITY_GATES.md`             |
| [Podręcznik bramek jakości](docs/ops/QUALITY_GATE_PLAYBOOK.md)              | Przewodnik po ocenie i odtwarzaniu systemu bramek                 | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Kontrakt dowodów jakości](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | Wersjonowany format raportu akceptacji wydania                    | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Plan pokrycia](docs/ops/COVERAGE_PLAN.md)                                  | Strategia pokrycia testami                                        | `docs/ops/COVERAGE_PLAN.md`                      |
| [Ostrzeżenia kompilacji](../../ops/BUILD_WARNINGS.md)                       | Oczekiwane ostrzeżenia kompilacji i rozwiązywanie problemów z Bun | `docs/ops/BUILD_WARNINGS.md`                     |
| [Lista kontrolna wydania](docs/ops/RELEASE_CHECKLIST.md)                    | Kroki walidacji przed wydaniem                                    | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                  | Utrzymywanie zielonego stanu kolejki i gałęzi wydania             | `docs/ops/RELEASE_GREEN.md`                      |
| [Strategia wydań](../../ops/RELEASE_STRATEGY.md)                            | Linia LTS, kanały i etykiety                                      | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                             | Lista kontrolna decyzji opiekuna na koniec wersji v3.8.59         | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Wzorzec wydajności](../../ops/PERF_BASELINE.md)                            | Odtwarzalny wzorzec wydajności dla linii LTS                      | `docs/ops/PERF_BASELINE.md`                      |
| [Pakiet homologacyjny](docs/ops/HOMOLOGATION.md)                            | Walidacja E2E w rzeczywistym środowisku                           | `docs/ops/HOMOLOGATION.md`                       |
| [Obsługa serwera runnera](docs/ops/RUNNER_BOX.md)                           | Obsługa własnego runnera CI                                       | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### Jeśli szukasz informacji o zasobach

Informacje o zasobach obrazów przechowywanych w `docs/`. Temat: **Dokumentacja robocza**.

| Dokument                                   | <img width="2000" height="0" alt=""> Na jakie pytanie odpowiada | Plik                          |
| ------------------------------------------ | --------------------------------------------------------------- | ----------------------------- |
| [Ikony flag](../../assets/flags/README.md) | Flagi państw używane przez selektor języka                      | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# Najwięksi współtwórcy

> OmniRoute powstaje dzięki zaangażowanej społeczności open source. Te osoby wniosły wyjątkowy wkład, który bezpośrednio wpływa na jakość, stabilność i zasięg projektu. **Dziękujemy.**

<a id="external-contributors-by-merged-pull-requests"></a>

### Zewnętrzni współtwórcy według scalonych pull requestów

<table>
  <tr><th align="center">Miejsce</th><th align="left">Współtwórca</th><th align="center">Scalone PR-y</th><th align="right">~Zmienione wiersze</th></tr>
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

<sub>Spis wykonano 2026-11-16 15:55:12 UTC dla <code>release/v3.8.54</code> i ponownie sprawdzono pod kątem późniejszych scaleń 2026-11-17 00:12 UTC. Stronicowany spis GitHub GraphQL zawiera 10,685 scalonych PR-ów: 4,399 autorstwa właściciela repozytorium, 249 autorstwa Dependabot, 6 autorstwa innych botów/aplikacji oraz <b>6,031 zewnętrznych PR-ów od 922 różnych współtwórców</b>. „Zmienione wiersze” to suma dodatków i usunięć w GitHubie, odczytana 2026-11-17 dla każdego PR-a uwzględnionego w tej tabeli; obejmuje wygenerowane pliki, pliki blokad, katalogi, tłumaczenia i dokumentację. Jest to skala zmian, a nie liczba LOC autorstwa twórców. 46 z 2,716 PR-ów w tej tabeli zgłasza w GitHubie różnice obejmujące ponad 500,000 wierszy (na przykład #13399, pojedyncze dodanie dostawcy, zawiera 2,347 zmienionych plików), co zawyża kilka powyższych sum. Remisy mają wspólne miejsce.</sub>

<a id="github-attributed-commits"></a>

### Commity przypisane przez GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 commitów przypisanych przez GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 commitów przypisanych przez GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 commitów przypisanych przez GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 commitów przypisanych przez GitHub</sub>
    </td>
  </tr>
</table>

<sub>Sprawdzono ponownie: 2026-11-17 00:12:50 UTC: commity przypisane przez GitHub, zgłoszone przez API Contributors repozytorium dla domyślnej gałęzi <code>release/v3.8.54</code>. API zwróciło 944 tożsamości (430 użytkowników, 2 boty, 512 anonimowych); ta tabela nie uwzględnia opiekuna projektu, botów ani anonimowych tożsamości i zachowuje remisy w rankingu. Różni się zarówno od przedstawionego powyżej rankingu scalonych PR-ów, jak i od przeprowadzonego poniżej spisu metadanych Git.</sub>

> 🙏 Funkcje, poprawki błędów i ulepszenia infrastruktury tych współtwórców stanowią **nieodłączną część** tego, co sprawia, że OmniRoute jest niezawodny i bogaty w funkcje. Każdy pull request, każdy przypadek testowy i każdy plik tłumaczenia i18n ma znaczenie. Otwarte oprogramowanie tworzą tacy ludzie jak oni.

</div>

---

<br/>

<a id="sponsors"></a>

## Sponsorzy

<div align="center">

Serdeczne podziękowania dla osób, które finansują OmniRoute z własnej kieszeni — każda wpłata pomaga utrzymać projekt bezpłatnym, niezależnym i rozwijającym się.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktywny sponsor miesięczny</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktywny sponsor miesięczny</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktywny sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktywny sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Były sponsor miesięczny</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Profesor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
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
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Były sponsor jednorazowy</sub>
    </td>
  </tr>
</table>

<sub>… oraz inne osoby, które wolą pozostać anonimowe 💛</sub>

<sub>Publiczni sponsorzy GitHub Sponsors zostali ponownie zweryfikowani 2026-11-17 za pośrednictwem interfejsu GitHub Sponsors GraphQL API: 13 publicznych sponsorów (4 aktywnych, 9 byłych) spośród 17 wszystkich. Oznaczenie <code>isActive</code> w GitHub określa powyższe etykiety aktywności; byli publiczni sponsorzy jednorazowi nadal są uwzględniani w podziękowaniach, a prywatni sponsorzy pozostają anonimowi. Darowizny za pośrednictwem Ko-fi, Buy Me a Coffee, Liberapay, PIX i kryptowalut nie są wymienione, ponieważ nie mają publicznego wpisu sponsora.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Zostań sponsorem →</a></b> — każdy dolar pomaga utrzymać OmniRoute bezpłatnym i niezależnym.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## Ponad 1 200 współtwórców

</div>

[![Współtwórcy](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Audyt przeprowadzony 2026-11-17 dla commita <code>release/v3.8.54</code> <code>a9539085bd</code> (13 520 commitów, pełna historia): <b>1 317 znormalizowanych ludzkich tożsamości Git</b> — 943 występują jako autorzy commitów (w tym opiekun projektu), a 374 wyłącznie w jawnych trailerach <code>Co-authored-by</code>. Spis uwzględnia <code>.mailmap</code>, porównuje adresy e-mail bez rozróżniania wielkości liter, łączy numeryczne i zwykłe adresy GitHub noreply tylko wtedy, gdy kodują ten sam uchwyt, wyklucza 138 tożsamości botów, agentów, usług i wartości zastępczych oraz wartości trailerów, które nie są adresami e-mail, a także nie scala zwykłych adresów e-mail tylko dlatego, że ich wyświetlane nazwy są takie same. Poprzednia liczba (1 074 dla <code>1c7135e0fb</code>) została zmierzona na historii zawierającej zaledwie 7 972 z 12 041 commitów tego commita; ponowne zastosowanie tej metody do pełnej historii <code>1c7135e0fb</code> daje wynik 1 235, więc wzrost od tamtej pory wynika z pojawienia się nowych współtwórców, a nie z mniej restrykcyjnej metody. Powyższy obraz pochodzi z API współtwórców GitHub (944 tożsamości) i przedstawia mniej twarzy niż spis Git.</sub>

<a id="how-to-contribute"></a>

### Jak współtworzyć projekt

1. Utwórz fork repozytorium
2. Utwórz gałąź na podstawie **aktywnego** punktu `release/vX.Y.Z` (nie `main`) — zobacz [Model gałęzi i wydań](docs/ops/BRANCHING_MODEL.md)
3. Utwórz gałąź funkcji (`git checkout -b feat/amazing-feature`)
4. Zacommituj zmiany (`git commit -m 'feat: add amazing feature'`)
5. Wypchnij gałąź (`git push origin feat/amazing-feature`)
6. Otwórz Pull Request z **base = ta gałąź `release/vX.Y.Z`**

Szczegółowe wytyczne znajdziesz w pliku [CONTRIBUTING.md](CONTRIBUTING.md).

<a id="releasing-a-new-version"></a>

### Wydawanie nowej wersji

```bash
# Utwórz wydanie — publikacja npm odbywa się automatycznie
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## Gwiazdki

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Wykres historii gwiazdek" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Podziękowania

OmniRoute stoi na barkach gigantów. Projekt rozpoczął się jako fork **[9router](https://github.com/decolua/9router)** oraz port projektu Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** do TypeScriptu — a następnie każdy z poniższych podsystemów czerpał inspirację z projektu open source, który przetarł szlak. Każdy z nich ukształtował konkretny element OmniRoute. To nasze podziękowanie dla wszystkich tych projektów. 🙏

> ⭐ liczby gwiazdek zweryfikowane za pomocą REST API GitHuba 16 listopada 2026 r. — odwiedź te projekty i dodaj im gwiazdkę. Liczby stanowią dokładny zrzut stanu z podanej daty i z czasem naturalnie się zmienią. GrokBridge zwracał HTTP 404 tego dnia; jego przypisanie zostało zachowane.

<a id="lineage--gateway"></a>

### Pochodzenie i brama

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Oryginalny projekt, na którym opiera się ten fork — rozszerzony tutaj o API multimodalne i pełne przepisanie w TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Implementacja w Go, która zainspirowała ten port do JavaScriptu / TypeScriptu.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Brama AI, której publiczny zbiór danych o cenach zasila naszą synchronizację śledzenia kosztów, a model normalizacji dostawców wpłynął na nasz routing.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Źródło na licencji MIT zaadaptowane do dołączonego mostu ChatGPT Web → Codex Responses, w tym adapterów sesji przeglądarki, formatowania odpowiedzi, użycia i wyszukiwania w sieci.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Wzorce przeniesione do odzyskiwania strumienia, aliasów no-thinking, zapasowego wyszukiwania w sieci, limitów z oknem przesuwnym, redagowania logów i wzmocnionych przepływów uruchamiania.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Wzorce wyboru narzędzi Cursor Composer, ograniczeń wyjścia i zatwierdzania narzędzi zaadaptowane do natywnego wykonawcy Cursor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Wzorce nowego logowania i rotacji tokenów odświeżania przeniesione do ponownego uwierzytelniania OAuth Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Domyślne ustawienia transformacji zgodne z Claude Code oraz zachowanie nagłówków rozliczeniowych uogólniono w sterowanym konfiguracją moście OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Mapowania modeli Grok, generator Statsig oparty na fałszywym TypeError, domyślne ustawienia żądań i urządzeń oraz procesor odpowiedzi NDJSON zostały w istotnym zakresie zaadaptowane do wykonawcy Grok Web w OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>Główne przechodnie źródło kodu stojące za grok2api-merged; jego implementacje modeli, nagłówków, ładunków, Statsig i procesora zostały zachowane w linii Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Podstawowe źródło na licencji MIT dla domyślnych ustawień ładunku i urządzenia Grok, generatora Statsig oraz procesora <code>result.response</code> przejętego przez TQZHR i grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Przechodnie źródło wskazane przez grok2api-merged jako źródło warstwy puli serwerów proxy; OmniRoute zachowuje tę informację o pochodzeniu, ale nie twierdzi, że przeniosło pulę serwerów proxy do swojego ograniczonego wykonawcy Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Uwierzytelniany za pomocą plików cookie serwer proxy Grok oraz wzorzec strumieniowania <code>result.response.token</code> wpłynęły na transport Grok Web w OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Oryginalna implementacja Grok Web posłużyła jako punkt odniesienia dla projektu warstwy HTTP/przeglądarki po stronie upstream; jej bezpośrednia ścieżka HTTP wywodzi się z GrokProxy, dlatego nie przypisujemy sobie niezależnego portu kodu.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### Kontekst i kompresja tokenów — silniki

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Wiralowy projekt „why use many token when few token do trick” — jego filozofia mowy jaskiniowca zasila nasz standardowy tryb kompresji oraz ponad 30 reguł usuwania wypełniaczy i kondensacji.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Wysokowydajna kompresja wyników poleceń — zainspirowała nasz silnik RTK, język DSL filtrów JSON, odzyskiwanie surowych wyników oraz potok RTK → Caveman.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Odwracalna kompresja kontekstu (SmartCrusher) — zainspirowała nasz silnik <code>headroom</code> oraz wzorzec znaczników odzyskiwania <code>ccr</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Badania nad kompresją promptów (LLMLingua / LLMLingua-2) — zainspirowały nasz asynchroniczny, bezpieczny dla kodu i odporny na błędy silnik <code>llmlingua</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>Port JS/ONNX (MobileBERT / XLM-RoBERTa) używany jako backend wątku roboczego dla naszego silnika LLMLingua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Kompresja tokenów PT-BR — zasila nasz pakiet językowy pt-BR: redukcję pleonazmów i usuwanie wypełniaczy dostosowane do gramatyki brazylijskiego portugalskiego.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Wiralowa umiejętność kodowania YAGNI w stylu „leniwego starszego programisty” — zainspirowała nasz styl wyjścia <b>less-code</b>: sterowanie najmniejszą działającą zmianą, które ogranicza _wygenerowany_ kod (odpowiednik zwięzłej prozy Cavemana na osi wyjściowej).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Jego styl odpowiedzi stawiający działania na pierwszym miejscu i przyjazny osobom z ADHD został zaadaptowany do zwięzłego stylu wyjścia OmniRoute w pięciu językach.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### Kompaktowe formaty, badania nad tokenami i narzędzia świadome kodu

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — jego kolumnowy model z nagłówkiem i wierszami ukształtował nasz etap kompakcji danych tabelarycznych.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Jego kompaktowy format grafów i projekt profili ogólnych wpłynęły na kompakcję danych tabelarycznych OmniRoute oraz format kodeka Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Implementacja MIT w TypeScript bezpośrednio dołączona i rozszerzona jako kodek profili ogólnych Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Pamięć podręczna Brotli/SQLite oraz różnice kontekstu dla poszczególnych sesji — zainspirowały nasz silnik <code>session-dedup</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Kompakcja wyników Bash oraz profile MCP — zainspirowały nasze zasady rezygnacji z kompresji i redukcję manifestu narzędzi MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Świadoma treści, zależna od typu pliku kompresja wyników z rezygnacją w przypadku błędu — potwierdziła zasadność naszego rozdzielania według typu i pomijania przy minimalnym zysku.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>„Znajdź tokeny-widma” — jego wzorzec odłączania i odzyskiwalnego uchwytu wpłynął na nasze podejście do odłączania CCR.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Projekt referencyjny grafu sesji i deduplikacji wierszy między turami, który wpłynął na projekt naszego session-dedup.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Kolumnowy JSON w Rust, odzyskiwanie adresowane treścią oraz deduplikacja między komunikatami — potwierdziły zasadność projektu naszych silników <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> oraz niezmiennika stabilnej pamięci podręcznej: „skompresowana postać jest niezależna od pozycji”.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Kompresja schematu i opisu narzędzi MCP — wpłynęła na redukcję liczby elementów manifestu narzędzi MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Ranking mapy repozytorium w stylu Aider — wpłynął na nasze badania nad mapą repozytorium i rankingiem wyszukiwania.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Deklaratywna redukcja wyników powłoki przez MCP — potwierdziła zasadność naszej deklaratywnej kompakcji wyników bash.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Zestaw narzędzi TypeScript Compiler API — zainspirował nasze oparte na parserze usuwanie komentarzy, które zachowuje literały łańcuchowe, szablonowe i wyrażeń regularnych.</td></tr>
</table>

<a id="memory--rag"></a>

### Pamięć i RAG

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Uniwersalna warstwa pamięci — jej model proxy jako granicy zapisu/odczytu ukształtował naszą architekturę pamięci.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Agenci ze stanem i warstwową pamięcią — zainspirowali nasz warstwowy model Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>Taksonomia ProblemMap obejmująca 16 powtarzających się trybów awarii RAG/LLM — wspólny słownik w naszym przewodniku rozwiązywania problemów.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### Inspekcja ruchu, MITM i przezroczysty proxy

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Przechwytywanie/analiza MITM ruchu między asystentem programistycznym a LLM wpłynęły na wczesne wymagania dotyczące Traffic Inspector. Cztery wcześniej wyprowadzone moduły — scalanie SSE, normalizacja konwersacji, maskowanie sekretów i sanityzacja nagłówków — zostały zastąpione niezależnymi implementacjami opracowanymi od podstaw na podstawie publicznych standardów protokołów. Dwie powierzchnie przekazywania hostów (<code>passthrough.ts</code> i <code>_internal/bypass.cjs</code>) pozostają wewnętrznymi implementacjami OmniRoute, sklasyfikowanymi niezależnie; nie zostały przepisane w ramach tej zamiany.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Przezroczyste przekierowywanie proxy dla poszczególnych procesów — zainspirowało nasze bezpieczne przy awariach zamykanie MITM, limity bezczynności gniazd, przypisywanie procesów przez <code>/proc</code> i przechwytywanie TPROXY.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### Dane modeli, obserwowalność i interfejs użytkownika

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Otwarta baza danych specyfikacji, cen i możliwości modeli AI — natywnie synchronizowana z naszym katalogiem modeli.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Biblioteka grafów opartych na węzłach, zasilająca nasze działające w czasie rzeczywistym Compression Studio i Combo/Routing Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>Wizualizacja grafu przepływu pracy na żywo w LangGraph Studio zainspirowała działający w czasie rzeczywistym widok kaskadowy w naszych Studios.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Model obserwowalności trace → span → generation ukształtował widok wodospadowy naszego Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Obserwowalność service mesh Istio — zainspirowała nasze oznaczenia circuit-breakerów i wizualizacje krawędzi błędów w Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Logotypy marek AI/LLM wyświetlające ikony dostawców w całym naszym dashboardzie.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Udostępnia flagi SVG na licencji MIT używane przez selektor języka w README.</td></tr>
</table>

<a id="security"></a>

### Bezpieczeństwo

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Starannie wybrana lista bibliotek bezpiecznych domyślnie, która kieruje naszymi decyzjami dotyczącymi bezpieczeństwa (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### Narzędzia uzupełniające

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Jak zainspirował OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Zainspirował deduplikację żądań, awaryjny bezkosztowy fallback, wymienne strategie Auto-Combo i wielojęzyczną klasyfikację intencji.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Jego uwzględniające konta remapowanie modeli, walidacja ścieżek plików wykonywalnych i zachowanie etykiet planów wpłynęły na środowisko uruchomieniowe Antigravity w OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Jego kompaktowy format odliczania do resetu limitu zainspirował odpowiadający mu sposób wyświetlania limitu dostawcy w OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Jego integracje ACP zainspirowały automatyczne wykrywanie zainstalowanych agentów CLI w OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Zidentyfikował powierzchnię limitu Grok Build; OmniRoute następnie niezależnie zweryfikował i skorygował format przewodowy używany na żywo.</td></tr>
</table>

<a id="license"></a>

## Licencja

Licencja MIT — szczegóły znajdziesz w pliku [LICENSE](../../../LICENSE).

---

<div align="center">

**[⬆ Powrót na górę](#omniroute--the-free-ai-gateway)** · Stworzone ❤️ dla społeczności open source AI.

<sub>Utworzone przez <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · Licencja MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- Dyskusje GitHub włączone na potrzeby pytań i odpowiedzi społeczności -->

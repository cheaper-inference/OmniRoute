# README (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — නොමිලේ AI ද්වාරය

**නිර්මාණය කළේ [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — කේතකරණය කිසිදා නවත්වන්න එපා. සෑම AI මෙවලමක්ම → සැපයුම්කරුවන් 541ක් — නොමිලේ දීමනාවක් සහිත 140කට වැඩි ප්රමාණයක් — එක් endpoint එකක් හරහා. Claude Code, Codex, Cursor, Cline, Copilot සහ Antigravity, ස්වයංක්රීය fallback සමඟ FREE Claude / GPT / Gemini වෙත. RTK + Caveman ස්ථරගත සම්පීඩනය මඟින් tokens 15–95%ක් (~89% සාමාන්යයෙන්) ඉතිරි කරයි — සීමාවන් කිසිදා නොඉක්මවන්න. AI සැපයුම්කරුවන් 541ක් · නොමිලේ දීමනාවක් සහිත 140කට වැඩි ප්රමාණයක් · routing strategies 22ක් · ආරම්භ කිරීමට $0. catalog පේළි සියල්ල එකතු කළ විට මාසයකට ~11.8B නොමිලේ tokens — අවසන් වූ දීමනාද ඇතුළුව"/>

<br/>

**මාසයකට ~11.8B\* නොමිලේ tokens. සැපයුම්කරුවන් 541ක්, නොමිලේ ප්රවේශය සහිත 78ක්. වෙනස් නොමිලේ models 311ක්.**

OmniRoute මඟින් AI සැපයුම්කරුවන් දුසිම් ගණනක නොමිලේ tiers තනි `/v1` API එකක් පිටුපසට ගෙන එයි. එයට ඔබගේ ගෙවන keys සහ ඕනෑම custom OpenAI-compatible හෝ Anthropic endpoint එකක්ද ඇතුළත් වේ. එය සෑම request එකක් සඳහාම route එකක් තෝරා, එක් සැපයුම්කරුවෙකු එහි සීමාවට ළඟා වූ විට ඊළඟ සැපයුම්කරු වෙත මාරු වේ. ඔබට ඉතිරිව ඇති ප්රමාණය දැනගැනීමට එය සෑම quota එකක්ම track කරන අතර, prompt compression මඟින් සෑම quota එකක්ම දිගු කාලයක් පවතින ලෙස සලසයි. මේ සියල්ල නොමිලේ සහ open source වේ.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute උපකරණ පුවරුව" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute වීඩියෝව නරඹන්න" width="820"/>
</a>

[![npm අනුවාදය](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![මසකට npm බාගැනීම්](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![නවතම නිකුතුව](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![නිකුතු වත්කම් බාගැනීම්](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![තරු](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![බලපත්රය: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm සමඟ OmniRoute ස්ථාපනය කරන්න"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker සමඟ OmniRoute ධාවනය කරන්න"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS සඳහා OmniRoute බාගන්න"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows සඳහා OmniRoute බාගන්න"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux සඳහා OmniRoute බාගන්න"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## තෙවන පාර්ශ්වීය නොමිලේ ස්ථර හරහා මසකට ~11.8B\* නොමිලේ Tokens

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute නොමිලේ-tier budget කාඩ්පත. catalog පේළි සියල්ල එකතු කළ විට මාසයකට ~11.8B නොමිලේ tokens — අවසන් වූ දීමනාද ඇතුළුව; සෑම shared quota එකක්ම එක් වරක් පමණක් ගණනය කළ විට මාසයකට ~135M. එක් වරක් ලියාපදිංචි වීමේ credits සමඟ ඔබගේ පළමු මාසයේ ~266M දක්වා. ප්රකාශිත quota එකක් සහිත pools 34ක් සහ නොමිලේ ප්රවේශය සහිත catalog පේළි 369ක් එක් endpoint එකක් පිටුපස, catalog audit කළ දිනය 2026-12-16. සත්ය අගය පැමිණෙන්නේ කොතැනින්දැයි තීරුව පෙන්වයි — එක් pool එකකට එක් segment එකක්. ලියාපදිංචි වීමේ credits සහ token cap එකක් නොමැති නොමිලේ සැපයුම්කරුවන් වෙන වෙනම ලැයිස්තුගත කර ඇති අතර ඒවා කිසිදා එයට එකතු නොකෙරේ. /dashboard/free-tiers හි සජීවීව භාවිත කළ සහ ඉතිරි tokens."/>

</div>

> **මෙහි ඇති සියල්ල නොමිලේ. සජීවී catalog එක සඳහා එක් GitHub star එකක් ඉල්ලා සිටී. අනෙකුත් catalogs සජීවී දත්ත වෙත ප්රවේශය සඳහා වසරකට US$ 19 සිට ජීවිතකාලීන ප්රවේශය සඳහා US$ 49 දක්වා අය කරයි.**
> <br/>
> <br/> **ඔබගේම provider accounts රැගෙන එන්න.** මේවා තෙවන පාර්ශ්වීය නොමිලේ tiers වන අතර OmniRoute වෙතින් ලැබෙන token grant එකක් නොවේ. ලියාපදිංචි වී, provider කෙනෙකු ඉල්ලා සිටින තැන්වල credentials ලබාගෙන, ඔබට භාවිත කළ හැකි ඒවා සම්බන්ධ කරන්න. සෑම provider කෙනෙකුම තමන්ගේම limits, availability සහ terms තීරණය කරයි.
> සජීවී `/dashboard/free-tiers` පිටුවේ සජීවීකරණය කළ සාරාංශය. සෑම අගයක්ම ගණනය කරන ආකාරය: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Catalog එක අවසන් වරට audit කළේ 2026-12-16 දිනයි. සංඛ්යා දෙපසටම වෙනස් වේ. provider කෙනෙකු නොමිලේ tier එකක් අවසන් කළ විට සත්ය සංඛ්යාව පහළ යයි. නව එකක් එක් වූ විට එය ඉහළ යයි. අපි ප්රකාශ කරන්නේ catalog එක ගණනය කරන අගයයි — ඉහළට වට කළ හොඳම අවස්ථාවක් කිසිදා නොවේ.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 භාෂා 67කින්</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="ඉංග්රීසි (en)" title="ඉංග්රීසි (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="පෘතුගීසි — බ්රසීලය (pt-BR)" title="පෘතුගීසි — බ්රසීලය (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="පෘතුගීසි (pt)" title="පෘතුගීසි (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="ස්පාඤ්ඤ (es)" title="ස්පාඤ්ඤ (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="ප්රංශ (fr)" title="ප්රංශ (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="ඉතාලි (it)" title="ඉතාලි (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="ජර්මානු (de)" title="ජර්මානු (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="ලන්දේසි (nl)" title="ලන්දේසි (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="රුසියානු (ru)" title="රුසියානු (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="යුක්රේනියානු (uk-UA)" title="යුක්රේනියානු (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="පෝලන්ත (pl)" title="පෝලන්ත (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="චෙක් (cs)" title="චෙක් (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="ස්ලෝවැක් (sk)" title="ස්ලෝවැක් (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="රොමේනියානු (ro)" title="රොමේනියානු (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="හංගේරියානු (hu)" title="හංගේරියානු (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="බල්ගේරියානු (bg)" title="බල්ගේරියානු (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="ඩෙන්මාර්ක් (da)" title="ඩෙන්මාර්ක් (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="ෆින්ලන්ත (fi)" title="ෆින්ලන්ත (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="නෝර්වීජියානු (no)" title="නෝර්වීජියානු (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="ස්වීඩන් (sv)" title="ස්වීඩන් (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="චීන — සරල (zh-CN)" title="චීන — සරල (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="චීන — සාම්ප්රදායික (zh-TW)" title="චීන — සාම්ප්රදායික (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="ජපන් (ja)" title="ජපන් (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="කොරියානු (ko)" title="කොරියානු (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="තායි (th)" title="තායි (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="වියට්නාම (vi)" title="වියට්නාම (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="ඉන්දුනීසියානු (id)" title="ඉන්දුනීසියානු (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="මැලේ (ms)" title="මැලේ (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="ෆිලිපීනෝ (phi)" title="ෆිලිපීනෝ (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="හින්දි (hi)" title="හින්දි (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ගුජරාටි (gu)" title="ගුජරාටි (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="මරාඨි (mr)" title="මරාඨි (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="දෙමළ (ta)" title="දෙමළ (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="තෙළිඟු (te)" title="තෙළිඟු (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="බෙංගාලි (bn)" title="බෙංගාලි (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="උර්දු (ur)" title="උර්දු (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="පර්සියානු (fa)" title="පර්සියානු (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="අරාබි (ar)" title="අරාබි (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="හීබෲ (he)" title="හීබෲ (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="තුර්කි (tr)" title="තුර්කි (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="අසර්බයිජානියානු (az)" title="අසර්බයිජානියානු (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="ස්වাহීලි (sw)" title="ස්වాహීලි (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="ග්රීක (el)" title="ග්රීක (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="ක්රොඒෂියානු (hr)" title="ක්රොඒෂියානු (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="සර්බියානු (sr)" title="සර්බියානු (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="ලිතුවේනියානු (lt)" title="ලිතුවේනියානු (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="එස්තෝනියානු (et)" title="එස්තෝනියානු (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="ලැට්වියානු (lv)" title="ලැට්වියානු (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="ස්ලෝවේනියානු (sl)" title="ස්ලෝවේනියානු (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="මෝල්ටිස් (mt)" title="මෝල්ටිස් (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="අයර්ලන්ත (ga)" title="අයර්ලන්ත (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="කන්නඩ (kn)" title="කන්නඩ (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="මලයාලම් (ml)" title="මලයාලම් (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ඔඩියා (or)" title="ඔඩියා (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="පන්ජාබි (pa)" title="පන්ජාබි (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="නේපාලි (ne)" title="නේපාලි (ne)"></a>
  <a href="README.md"><img src="../../assets/flags/lk.svg" width="30" alt="සිංහල (si)" title="සිංහල (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="බුරුම (my)" title="බුරුම (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="ඛමර් (km)" title="ඛමර් (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="හවුසා (ha)" title="හවුසා (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="යොරූබා (yo)" title="යොරූබා (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ඉග්බෝ (ig)" title="ඉග්බෝ (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="අම්හාරික් (am)" title="අම්හාරික් (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="උස්බෙක් (uz)" title="උස්බෙක් (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="ජෝර්ජියානු (ka)" title="ජෝර්ජියානු (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="ආර්මේනියානු (hy)" title="ආර්මේනියානු (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="බොස්නියානු (bs)" title="බොස්නියානු (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### ප්රජාවට එක්වන්න

**👋 නඩත්තුකරු අනුගමනය කරන්න — නව providers, නිකුතු සහ උපදෙස් මුලින්ම ලබාගන්න:**

[![LinkedIn හි Diego අනුගමනය කරන්න](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![@diegosouzapw GitHub හි අනුගමනය කරන්න](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![වෙබ් අඩවිය](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**ප්රශ්න, provider උපදෙස්, roadmap සහ සහාය → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 නිල නාලිකාව](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![තරු](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![තරු ඉතිහාස ශ්රේණිය](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub ශ්රේණිය](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![විවෘත මූලාශ්ර LLM ද්වාර](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="GitHub තරු අනුව ඉහළම විවෘත මූලාශ්ර LLM ද්වාර පහ අතරින් නම් කර ඇත්තේ OmniRoute පමණි. දිනපතා GitHub API වෙතින් යාවත්කාලීන කෙරේ."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## ගේට්වේය දිගටම වර්ධනය වෙයි

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute release rail එක. සූදානම් කිරීමේ කවුළුව: v3.8.50 සිට v3.8.53 දක්වා (registry, decomposition, headless mode) සහ v3.8.54 (release infrastructure, අවසන් prepare release එක). Validate කවුළුව — වැඩිදියුණු කිරීම් තවමත් පැමිණෙමින් තිබියදී fixes ප්රථමයෙන්: v3.8.55 characterization tests සහ boundaries, v3.8.56 canary සහ performance baseline, v3.8.57 security සහ compliance sweep, v3.8.58 3.9.0 cut එකේ dry run, v3.8.59 final freeze සහ GO/NO-GO. ඉන්පසු v3.9.0 LTS: stable/v3 line එක, v4 develop මත විවෘත වේ. v3.8.60 නොමැත."/>

<p align="center"><b><a href="../../../ROADMAP.md">මාර්ගසටහන</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">නිකුතු උපායමාර්ගය</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO පිරික්සුම් ලැයිස්තුව</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS සහාය කාලසීමාව</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## ස්ථාපනය කර, provider කෙනෙකු සම්බන්ධ කර, එක් endpoint එකක් හරහා route කරන්න

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute භාවිත කිරීමට පියවර හතරක්. npm install -g omniroute සමඟ ස්ථාපනය කරන්න, omniroute ධාවනය කරන්න, provider කෙනෙකු සම්බන්ධ කර dashboard තුළ API key එකක් සාදන්න, පසුව model auto සමඟ http://localhost:20128/v1 වෙත call කරන්න."/>

```bash
# provider කෙනෙකු සම්බන්ධ කිරීමෙන් පසු, Dashboard → API Keys තුළ ඔබේ OmniRoute key එක සාදන්න:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` සඳහා සුදුසු route එකක් අවශ්ය වේ. අලුත් ස්ථාපනයකට සුදුසු keyless targets කිසිවක් නොතිබිය හැකි අතර, keyless provider කෙනෙකු third-party clients ප්රතික්ෂේප කළ හැක. Kiro ඇතුළුව `tos: avoid` ලෙස සලකුණු කර ඇති providers, පෙරනිමියෙන් automatic routing වෙතින් ඉවත් කර ඇත; account එකක් සම්බන්ධ කිරීමෙන් එම සැකසුම වෙනස් නොවේ. Provider කෙනෙකු තෝරා ගැනීමට පෙර [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md) බලන්න.</sub>

<sub>**Python, Node.js, PHP සහ cURL** සඳහා copy-paste කළ හැකි quickstart scripts: [`examples/quickstart/`](../../../examples/quickstart/). පියවරෙන් පියවර අනුවාදය: [Quick Start](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# පොරොන්දුව

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="පොරොන්දුව — එක් endpoint එකක් සහ providers 541ක්. තවත් සෞඛ්ය සම්පන්න target එකක් පවතින අතර automatic fallback මඟින් routing අඛණ්ඩව පවත්වා ගනී. ප්රධාන කුළුණු හය: providers 541ක් හරහා resilient fallback · සුදුසු workloads මත token savings 95% දක්වා · නොමිලේ offer එකක් සහිත providers 140කට වැඩි ප්රමාණයක් සහ සදාකාලිකව නොමිලේ පවතින recurring/keyless providers 59ක් සමඟ ආරම්භ කිරීමට $0 · එක් config එකක් හරහා CLI/agent integrations 39ක් · /v1 හි OpenAI, Claude, Gemini සහ Responses API compatibility · circuit breakers, TLS stealth, MCP 129 tools, A2A, memory, guardrails, evals සහ tracked test files 9,500කට වැඩි ප්රමාණයක් හරහා static test declarations 65,000කට වැඩි ප්රමාණයක් ඇතුළත් production controls."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# OmniRoute ඇයි?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="OmniRoute ඇයි — dashboards 10ක්, ක්රියා විරහිත API keys සහ අනපේක්ෂිත බිල්පත් සමඟ අරගල කිරීම නවත්වන්න. දෛනික වේදනා 10ක් සහ විසඳුම්: භාවිත නොකර quota කල් ඉකුත් වීම → subscriptions උපරිම ලෙස භාවිත කරන්න; coding අතරතුර rate limits වලට ළඟා වීම → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs මඟින් tokens වැය වීම → RTK + Caveman compression (15–95%); මිල අධික APIs → මුලින් අඩු input-token මිල ගණන් උත්සාහ කරන cost-optimized routing; සෑම tool එකකටම වෙනම setup එකක් → එක් endpoint එකක්, එක් dashboard එකක්; AI අවහිර වීම → 3-level proxy + TLS stealth; ක්රියා විරහිත keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); කණ්ඩායමක් එක් subscription එකක් බෙදා ගැනීම → fair-share quotas සහිත key pools; prompts වෙනත් කෙනෙකුගේ cloud එක හරහා යාම → AES-256-GCM මඟින් encrypt කළ keys සහිත local-first ප්රවේශය; වියදම් දෘශ්යතාවක් නොමැති වීම → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: ඔබේ IDE හෝ CLI (Claude Code, Cursor, Cline…) එක් local endpoint එකක් (http://localhost:20128/v1) call කරයි; OmniRoute Smart Router (RTK + Caveman compression, routing strategies 22ක්, circuit breakers, TLS stealth, MCP, A2A, guardrails) සුදුසු සෞඛ්ය සම්පන්න target එකක් පවතින තුරු provider tiers 4ක් හරහා fallback කළ හැක — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap සහ Tier 4 Free."/>

</div>

<br/>

## ලබා ගත හැකි දේ

මෙම README හි සෑම කොටසක්ම, ඔබට කිරීමට අවශ්ය දේ අනුව කාණ්ඩගත කර ඇත.

| අරමුණ                   | කොටස්                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ආරම්භ කරන්න**          | [ස්ථාපනය, සම්බන්ධ කිරීම, පළමු ඉල්ලීම](#install-connect-a-provider-then-route-through-one-endpoint) · [ඉක්මන් ආරම්භය](#quick-start) · [තවත් ස්ථාපන ක්රම](#more-install-methods--docker-source-pnpm-arch) · [නොමිලේ ස්තරයේ ටෝකන අයවැය](#free-tokens) · [භාෂා](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **අවබෝධ කරගන්න**        | [පොරොන්දුව](#the-promise) · [OmniRoute ඇයි?](#why-omniroute) · [OmniRoute වෙනස් කරන්නේ කුමක්ද](#what-sets-omniroute-apart) · [ගේට්වේ එක අඛණ්ඩව වර්ධනය වේ](#the-gateway-keeps-growing) · [අලුත් දේ](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **මාර්ගගත කරන්න**        | [සංයෝජන](#combos-the-flagship) · [වින්යාසයකින් තොර `auto`](#zero-config-just-use-auto) · [මාර්ගගත කිරීමේ උපායමාර්ග 22ක්](#routing-strategies) · [ප්රතිරෝධීතාවේ ස්තර](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **සපයන්නන් සහ මෙවලම්**    | [AI සපයන්නන්](#ai-providers) · [සෑම ප්රධාන පර්යේෂණාගාරයක්ම](#every-major-lab--through-one-endpoint) · [සෑම දිනකම හෝ මාසයකම නොමිලේ](#free-every-day-or-month) · [අත්හදා බැලීම් සහ ලියාපදිංචි වීමේ ක්රෙඩිට්](#trial-and-signup-credits) · [අනුකූල CLI සහ කේතකරණ නියෝජිතයන්](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **එය ධාවනය කරන්න**      | [OmniRoute ධාවනය වන ස්ථානය](#where-omniroute-runs) · [VS Code සඳහා OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS සඳහා OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [පෞද්ගලික සහ දේශීයත්වයට-ප්රමුඛ](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **CLI සහ ප්රොටෝකෝල**    | [සම්පූර්ණ CLI, MCP සහ A2A](#full-cli-mcp-and-a2a) · [CLI එක](#a-real-cli-not-just-start) · [දුරස්ථ මාදිලිය](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Agent එකක් සම්බන්ධ කරන්න](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **ටෝකන ඉතිරි කරන්න**      | [සම්පීඩන දළ විශ්ලේෂණය](#save-1595-tokens--automatically) · [එය ක්රියා කරන ආකාරය](#how-it-works--pipeline-architecture--savings-math) · [එන්ජින් 13ක ස්ටැක් එක](#engine-stack) · [ප්රතිදාන රටා සහ එක් ඉල්ලීමකට පාලනය](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **එය බලන්න**            | [ක්රියාත්මක OmniRoute](#omniroute-in-action) · [වීඩියෝ මාර්ගෝපදේශ](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **යොමු**                | [තාක්ෂණික ස්ටැක්](#tech-stack) · [ලේඛන](#documentation) · [නව පරිශීලකයන්](#if-you-are-new-to-omniroute) · [ක්රියාකරුවන්](#if-you-are-deploying-or-operating-a-server) · [රවුටින් ලේඛන](#if-you-want-to-control-how-requests-are-routed) · [වියදම් සහ කෝටාව](#if-you-want-to-track-spend-and-quota) · [Provider මාර්ගෝපදේශ](#if-you-are-connecting-a-specific-provider) · [ටෝකන සහ සන්දර්භය](#if-you-want-to-save-tokens-or-add-context) · [කේතකරණ මෙවලම් සහ CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [දිගු සහ ගමනාගමනය](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [උඩුගත ප්රොක්සි](#if-you-route-upstream-traffic-through-proxies) · [ආරක්ෂක සමාලෝචනය](#if-you-are-reviewing-security) · [කේතය](#if-you-want-to-understand-the-code) · [දායක වීම](#if-you-want-to-contribute) · [වත්කම් සටහන්](#if-you-are-looking-for-asset-notes) |
| **ප්රජාව**              | [ප්රජාව සහ සහාය](#community--help) · [ප්රජාවට එක්වන්න](#join-the-community) · [ප්රමුඛ දායකයන්](#top-contributors) · [ඒකාබද්ධ කළ pull requests අනුව](#external-contributors-by-merged-pull-requests) · [GitHub-ට ආරෝපිත commits අනුව](#github-attributed-commits) · [සියලු දායකයන්](#1200-contributors) · [දායක වන්නේ කෙසේද](#how-to-contribute) · [නව අනුවාදයක් නිකුත් කිරීම](#releasing-a-new-version) · [තරු](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **සහාය සහ ගෞරව ප්රකාශ** | [OmniRoute සඳහා සහාය](#support-omniroute) · [අනුග්රාහකයන්](#sponsors) · [විවෘත මූලාශ්ර මිතුරන්](#supported-by-our-open-source-friends) · [බලපත්රය](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **ස්තූති ප්රකාශ**          | [දළ විශ්ලේෂණය](#acknowledgments) · [පරම්පරාව සහ ගේට්වේ](#lineage--gateway) · [සම්පීඩන එන්ජින්](#context--token-compression--engines) · [සංයුක්ත ආකෘති සහ කේත-දැනුවත් මෙවලම්](#compact-formats-token-research--code-aware-tooling) · [මතකය සහ RAG](#memory--rag) · [ගමනාගමන පරීක්ෂාව සහ MITM](#traffic-inspection-mitm--transparent-proxy) · [මාදිලි දත්ත, නිරීක්ෂණ හැකියාව සහ UI](#model-data-observability--ui) · [ආරක්ෂාව](#security) · [අනුපූරක මෙවලම්](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                            |

<br/>

<a id="combos-the-flagship"></a>

## Combo: ප්රධාන විශේෂාංගය

1. **`auto` සමඟ ආරම්භ කරන්න.** ඔබගේ OpenAI-අනුකූල client එකේ model එක සකසන්න. සම්බන්ධිත providers වෙතින් OmniRoute අතථ්ය combo එකක් සාදා, අපේක්ෂකයන් සජීවීව ලකුණු කරයි.
2. **වැඩි පාලනයක් සඳහා combo එකක් සුරකින්න.** නමක්, ඉලක්ක ලැයිස්තුවක් සහ උපායමාර්ගයක් තෝරා, එම නම model එක ලෙස භාවිත කරන්න. කුමන ඉලක්කය පළමුව උත්සාහ කළ යුතුද සහ ඉතිරි ඒවා උත්සාහ කළ යුතු ආකාරය උපායමාර්ගය තීරණය කරයි.

Combo එකක් models අතර ස්වයංක්රීයව routing සිදු කරයි. quota අවසන් වූ විට, provider අසාර්ථක වූ විට හෝ model එක lockout වූ විට, එය ඊළඟ සුදුසු, සෞඛ්ය සම්පන්න ඉලක්කය උත්සාහ කරයි.

<a id="zero-config-just-use-auto"></a>

### ශුන්ය-වින්යාසය: `auto` භාවිත කරන්න

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Variants මඟින් weights සකස් කරයි. අවසන් වරට සාර්ථක වූ provider අසාර්ථක වන තෙක් last-known-good routing එම provider සමඟ රැඳී සිටිමින්, ඉන්පසු නැවත ලකුණු කරයි. `auto/fast` සහ `auto/cheap` මඟින් වේගවත්ම හෝ ලාභදායීම model එක සහතික නොකර, මනාපයන් ප්රකාශ කරයි.

| Model ID            | හැසිරීම                                                                                                                                                                                                                                                                               |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | සමතුලිත පෙරනිමි weights.                                                                                                                                                                                                                                                                |
| `auto/fast`         | අඩු latency සහ provider සෞඛ්ය තත්ත්වයට මනාපය දෙයි.                                                                                                                                                                                                                                       |
| `auto/cheap`        | අඩු catalog මිල ගණන්වලට මනාපය දෙයි.                                                                                                                                                                                                                                                     |
| `auto/coding`       | code generation සඳහා ගුණාත්මකභාවයට ප්රමුඛත්වය දෙන weights.                                                                                                                                                                                                                               |
| `auto/smart`        | 10% exploration සහිත ගුණාත්මකභාවයට ප්රමුඛත්වය දෙන weights (පෙරනිමිය 5%).                                                                                                                                                                                                                    |
| `auto/lkgp`         | `auto` හි ඇති weights ම භාවිත කරන, පැහැදිලි last-known-good routing.                                                                                                                                                                                                                     |
| `auto/subscription` | සජීවීව තහවුරු කළ plan quota පමණක් භාවිත කරයි. කිසිවක් ලබා ගත නොහැකි විට HTTP 503 ලබා දෙන අතර billed fallback මඟ හරියි.                                                                                                                                                                            |
| `auto/thrifty`      | Plan → keyless → free → cheap → premium. Billed models වෙත ළඟා විය හැකි අතර quota සහ cooldown ඉඩ දෙන විට plan වෙත ආපසු යයි.                                                                                                                                                              |
| `auto/offline`      | quota සහ rate-limit headroom සඳහා මනාපය දෙයි. Requests තවමත් ඔබගේ providers වෙත යවනු ලැබේ.                                                                                                                                                                                             |
| `auto/chaos`        | providers එකකට එක් model බැගින් සමාන්තරව, පෙරනිමියෙන් පහක් දක්වා හෝ configured විට දහයක් දක්වා ධාවනය කරයි. model එකකට එක් upstream call එකක් සිදු කරයි. ඉහළම ශ්රේණිගත reply එක හෝ ඉහළම model එක අසාර්ථක වුවහොත් අවසන් සාර්ථක panel reply එක ලබා දෙයි. judge එකක් සමඟ replies සංශ්ලේෂණය කිරීමට `fusion` භාවිත කරන්න. |

Category සහ විකල්ප tier උදාහරණ අතර `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` සහ `auto/vision` ඇතුළත් වේ. සම්බන්ධිත candidate එකකටවත් ගැළපීමක් නොමැති නම්, request එක HTTP 503 ලබා දෙන අතර pool එක සීමිතව පවතී. [Auto-Combo මාර්ගෝපදේශය](./docs/routing/AUTO-COMBO.md) · [Subscription-පළමු routing](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### නැතහොත් ඔබේම එකක් සාදන්න: routing strategies 22ක්

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI එක strategies 22කින් 15ක් පිළිගනී. dashboard සහ combos API එක strategies 22ම පිළිගනී.

| Strategy            | Behavior                                                                                                                                                                                            |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16-සාධක Auto-Combo ලකුණුකරණය සමඟ අපේක්ෂකයන් සජීවීව ශ්රේණිගත කරන්න.                                                                                                                                           |
| `cache-optimized`   | ප්රොම්ප්ට් උපසර්ගය හැඹිලියේ තබාගෙන සිටීමට ඉඩ ඇති ගිණුමට ප්රමුඛත්වය දෙන්න.                                                                                                                                           |
| `context-optimized` | දන්නා විශාලතම සන්දර්භ කවුළුව පළමුව උත්සාහ කරන්න.                                                                                                                                                             |
| `context-relay`     | ඔබේ අනුපිළිවෙළ පවත්වාගෙන යමින්, ගිණුම් මාරු කරන විට සංවාද සාරාංශයක් යවන්න.                                                                                                                                       |
| `cost-optimized`    | නාමාවලියේ ආදාන-ටෝකන් මිල අනුව වර්ග කරන්න; නොදන්නා ඒවා අවසානයේ තබන්න. අවසන් ඉල්ලීමේ පිරිවැය වෙනස් විය හැක.                                                                                                          |
| `expiry-first`      | කල් ඉකුත් වීමට ඉඩ ඇති කෝටාව වැය කරන්න; යළි සැකසීම දක්වා පැයකට ඉතිරි වැඩිම ප්රමාණය ඇති එක පළමුව තෝරන්න.                                                                                                              |
| `fill-first`        | පළමු ලබාගත හැකි ඉලක්කය අවසන් වන තුරු හෝ අසාර්ථක වන තුරු එහි රැඳී සිටින්න, ඉන්පසු ඊළඟ එකට යන්න.                                                                                                                       |
| `fusion`            | පැනලයක් සමාන්තරව විමසා, එක් පිළිතුරක් සංශ්ලේෂණය කිරීමට විනිශ්චයකරුවෙකු භාවිත කරන්න.                                                                                                                                   |
| `headroom`          | පැය 5ක සහ සතිපතා කවුළු අතරින් වඩාත්ම නිදහස් ධාරිතාව තෝරන්න.                                                                                                                                                   |
| `jev`               | ඔබේ ශ්රේණිගත ලැයිස්තුවේ කුමන ඇතුළත් කිරීම් ක්රියාත්මක වන්නේදැයි TypeSafe Jev තෝරයි. එක් එක් ඉල්ලීමකට උපුටනයක් යවා ගෙවන TypeSafe ඇමතුම් භාවිත කිරීමට `COMBO_JEV_STRATEGY_ENABLED` සක්රිය කරන්න. එය අක්රිය නම්, ඔබේ අනුපිළිවෙළ ක්රියාත්මක වේ. |
| `least-used`        | මෙම සංයෝජනය තුළ වාර්තා වී ඇති ඉල්ලීම් අඩුම ගණනක් ඇති ඉලක්කය තෝරන්න.                                                                                                                                             |
| `lkgp`              | අවසන් වරට සාර්ථක වූ සැපයුම්කරු පළමුව උත්සාහ කරන්න; එසේ නොමැති නම් ඔබේ අනුපිළිවෙළ පවත්වාගෙන යන්න.                                                                                                                    |
| `p2c`               | ඉලක්ක දෙකක් නියැදි කර, සාර්ථකත්ව අනුපාතය සහ ප්රමාදය අනුව එකක් තෝරන්න.                                                                                                                                          |
| `pipeline`          | එක් එක් පියවරේ ප්රතිදානය අනුපිළිවෙළේ ඊළඟ ඉලක්කයට යවා අවසන් පිළිතුර පමණක් ආපසු ලබා දෙන්න.                                                                                                                            |
| `priority`          | ඔබේ අනුපිළිවෙළේ ඉලක්ක උත්සාහ කරන්න. සැසි ඇලෙනසුලුභාවය එය පවත්වාගෙන යයි.                                                                                                                                        |
| `quota-weighted`    | අවසන් වූ ගිණුම් මඟහැර, ඉතිරි කෝටාව සහ ක්රියාත්මක වෙමින් පවතින භාරය අනුව තෝරන්න.                                                                                                                                    |
| `random`            | එක් එක් ඉල්ලීම සඳහා අනුපිළිවෙළ අහඹු ලෙස වෙනස් කරන්න. එකම පළමු ඉලක්කය නැවත නැවතත් තේරිය හැක.                                                                                                                       |
| `reset-aware`       | සැසි සහ සතිපතා කවුළු හරහා ඉතිරි කෝටාව සහ යළි සැකසීමට ඇති කාලය ලකුණු කරන්න.                                                                                                                                      |
| `reset-window`      | කෝටා කවුළුව ඉක්මනින්ම යළි සැකසෙන ගිණුම උත්සාහ කරන්න.                                                                                                                                                          |
| `round-robin`       | අනුපිළිවෙළට මාරුවෙමින්, පෙරනිමියෙන් එක් ඉලක්කයකට සාර්ථක උත්සාහ තුනක් ලබා දෙන්න.                                                                                                                                     |
| `strict-random`     | මාරු කළ කාඩ්පත් තට්ටුවකින් තෝරන්න; නැවත නැවත වීමට පෙර සෑම ඉලක්කයක්ම එක් වරක් ප්රමුඛ වීමට සලස්වන්න.                                                                                                                    |
| `weighted`          | බර අනුව පළමු ඉලක්කයක් තෝරාගෙන, ඉතිරි ඒවා පසුබැසීම් ලෙස තබාගන්න. බෙදීම සංඛ්යානමය වේ. දැඩි මාරුවීමක් සඳහා `round-robin` භාවිත කරන්න.                                                                                    |

කෝටා උපායමාර්ග සැපයුම්කරුවන් එය වාර්තා කරන විට සජීවී දත්ත භාවිත කරයි; මෙයට පැය 5ක සහ සතිපතා දායකත්ව කවුළු ඇතුළත් වේ. `fusion` සහ `pipeline` එක් ඉල්ලීමකට ඉහළ ප්රවාහ ඇමතුම් කිහිපයක් සිදු කරයි.

16-සාධක ලකුණුකරණය කෝටාව, සෞඛ්යය, පිරිවැය, ප්රමාදය, කාර්ය ගැළපීම, ස්ථායිතාව, ස්ථර ප්රමුඛතාව, ස්ථර සම්බන්ධතාව, විශේෂිතතා ගැළපීම, සන්දර්භ සම්බන්ධතාව, හැඹිලි සම්බන්ධතාව, සැසි ලබාගත හැකිභාවය, යළි-සැකසුම්-කවුළු සම්බන්ධතාව, සම්බන්ධතා ඝනත්වය, ගුණාත්මකභාවය සහ විශ්වසනීයත්වය භාවිත කරයි. පැතිකඩ අනුව බර වෙනස් වේ. හැඹිලි සම්බන්ධතාව, යළි-සැකසුම්-කවුළු සම්බන්ධතාව සහ විශ්වසනීයත්වයට පෙරනිමියෙන් බරක් නොමැත. [ලකුණුකරණ සාධක](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="සියලුම පොදු OmniRoute සංයෝජන මාර්ගගත කිරීමේ උපායමාර්ග 22 ඉලක්ක තෝරන, අනුපිළිවෙළගත කරන හෝ දාමගත කරන ආකාරය පෙන්වන සජීවීකරණය කළ ජාලය."/>

`strategy: "auto"` සහිත සුරැකි combo එකක, `config.routerStrategy` මඟින් `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` හෝ `decision` තෝරයි. [ස්වයංක්රීය router උපායමාර්ග](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="උදාහරණ තේරීම් සහ අන්වර්ථ නාම සමූහගත කර පෙන්වන ස්වයංක්රීය router උපායමාර්ග අටක්. ඒවායේ decider ලබාගත නොහැකි විට Nadir සහ decision, rules වෙත fallback වේ."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### ප්රතිරෝධශීලීත්වය ගොඩනගා ඇත: ස්වාධීන ස්ථර 3ක්

දෝෂ විෂය පථ තුනකදී හසුරුවනු ලබන බැවින්, එක් දෝෂ සහිත model එකක් එහි account එක අක්රිය නොකරන අතර, එක් දෝෂ සහිත account එකක් එහි provider එක අක්රිය නොකරයි.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute ප්රතිරෝධශීලීත්වය: ස්වාධීන self-healing ස්ථර 3ක්, එක් එක් දෝෂය සඳහා නිවැරදි ස්ථරය. ස්ථර 1, provider circuit breaker (සම්පූර්ණ provider එක): 408/500/502/503/504 මත පමණක් ක්රියාත්මක වේ, OAuth providers සඳහා දෝෂ 8කට පසුව හෝ API-key providers සඳහා 12කට පසුව විවෘත වේ, 60s හෝ 30sකට පසුව HALF-OPEN probe තත්ත්වයට reset වේ, lazy recovery; OPEN තත්ත්වයේදී combo එක ඊළඟ provider වෙත නැවත route වේ. ස්ථර 2, connection cooldown (එක් key එකක් හෝ account එකක්): OAuth සඳහා මූලික 5s හෝ API-key සඳහා 3s, anti-thundering-herd guard එකක් සහිත exponential backoff, සාර්ථකත්වය දෝෂ තත්ත්වය ඉවත් කරයි; cooling තත්ත්වයේ එක් key එකක් මඟහරින අතර sibling keys සේවය සපයයි. ස්ථර 3, model lockout (එක් model එකක්): එක් model එකකට අදාළ 429, 404 හෝ access denials එම model එක පමණක් lock කරයි, සම්පූර්ණ connection එක කිසිවිටෙකත් නොවේ. Terminal states (banned, expired, credits exhausted) සඳහා operatorගේ ක්රියාමාර්ගය බලා සිටී; ඒවා cooldowns නොවේ."/>

#### සම්පූර්ණ provider එකක් අක්රිය නම්

**provider circuit breaker** එක status 408, 500, 502, 503 හෝ 504 සහිත දෝෂ 8කට (OAuth) හෝ 12කට (API key) පසුව විවෘත වේ. එය විවෘතව ඇති අතරතුර combos එම provider එක මඟහරියි. තත්පර 60ක් හෝ 30ක් පසුව, එය වසා දැමිය යුතුදැයි එක් probe request එකක් තීරණය කරයි.

#### එක් key එකක් හෝ account එකක් rate-limited නම්

**connection cooldown** එක එම connection එක පමණක් bench කරයි; OAuth සඳහා තත්පර 5කින් හෝ API key සඳහා තත්පර 3කින් ආරම්භ වන exponential backoff එකක් භාවිත කරයි. එම provider එකේ අනෙකුත් keys සේවය සපයමින් පවතී.

#### එක් model එකක් ප්රතික්ෂේප කළහොත්

**model lockout** එක per-model 429, 404 හෝ access denial එකකට පසුව එම connection එකේ එම model එක පමණක් අවහිර කරයි. එම connection එකේ අනෙකුත් models සේවය සපයමින් පවතී.

Banned, expired සහ out-of-credit connections යනු cooldowns නොව terminal states වේ: ඒවා නිවැරදි කරන තෙක් බලා සිටී.

<sub>[Auto-Combo engine](docs/routing/AUTO-COMBO.md) · [ප්රතිරෝධශීලීත්ව මාර්ගෝපදේශය](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute වෙනස් කරන දේ

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute වෙනස් වන්නේ කෙසේද — 9router, OpenRouter, CLIProxyAPI සහ LiteLLM සමඟ හැකියාවන් 13ක් හරහා දින සඳහන් කළ විශේෂාංග සැසඳීමක්. OmniRoute: providers 541ක්, නොමිලේ දීමනාවක් ඇති providers 140කට වැඩි ගණනක්, routing strategies 22ක්, engines 13ක් සඳහා token compression, tools 129ක් සහිත අන්තර්ගත MCP server, A2A agent protocol, ස්ථිර memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA සහ i18n UI locales 67ක්. OmniRoute MIT බලපත්රය යටතේ වන අතර ඔබටම host කළ හැක. තරගකරුවන්ගේ හැකියාවන් සහ ගණන් වෙනස් විය හැක; සබැඳි methodology බලන්න."/>

<sub>📊 සම්පූර්ණ ක්රමවේදය සහ 9router, OpenRouter, CLIProxyAPI සහ LiteLLM සමඟ එක් එක් විශේෂාංගයේ විස්තරය → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## අපගේ විවෘත මූලාශ්ර මිතුරන්ගේ සහාය

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — විවෘත මායිම් බුද්ධිය · පරාමිතීන් 2.8T · ටෝකන මිලියන 1ක සන්දර්භය"/>
  </a>
</p>

> **විවෘත මූලාශ්ර මිතුරෙකු ලෙස එක් වීමට අවශ්යද?** විවෘත මූලාශ්රයට සහාය දක්වමින් OmniRoute ඉදිරියට ගෙන යාමට උපකාර කරන සමාගම් මේවායි — ඔවුන් අපට ලබා දෙන සෑම ටෝකනයක්ම යන්නේ කොතැනටදැයි අපි ප්රසිද්ධියේ පවසමු. අප අමතන්න: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="ආරම්භක විවෘත මූලාශ්ර මිතුරා"/>
    </td>
    <td>
      අපගේ ආරම්භක විවෘත මූලාශ්ර මිතුරා වන <b>Kimi (Moonshot AI)</b>, මෙම ව්යාපෘතියට සහාය දැක්වීම පිළිබඳව ස්තූතියි! Kimi යනු විවෘත බර සහිත K2 සහ K3 මාදිලි පවුල් පිටුපස සිටින AI පර්යේෂණාගාරයයි — <b>Kimi K3</b> ටෝකන මිලියන 1ක සන්දර්භ කවුළුවක්, ස්වදේශීය දෘශ්ය හැකියාවක් සහ සංවෘත මාදිලිවල මිලෙන් සුළු කොටසකට මායිම් මට්ටමේ කේතකරණ හැකියාවක් සපයන අතර, Claude Code, Codex සහ OmniRoute සපයන සෑම කේතකරණ මෙවලමක් සමඟම සෘජුවම ක්රියා කරයි.
      <br/><br/>
      <b>Kimi හි සහාය බලගන්වන්නේ කුමක්ද:</b> Kimi හි API ණය OmniRoute හි AI මගින් වලංගු කරන ලද නිකුතු ක්රියාවලිය බලගන්වයි — නිකුත් කිරීමට පෙර සෑම pull request එකක්ම සමාලෝචනය කරන <i> Kimi K3 මගින් බලගන්වන merge validation</i> අදියර — මෙන්ම දෛනික විශේෂාංග සංවර්ධනයද. පළමු පන්තියේ Kimi සහාය මාර්ග දෙකෙහිම ලබා ගත හැකිය: සෘජු <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) සහ <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code කේතකරණ සැලසුම</a> (OAuth සහ API key). Kimi හි සහාය වැඩසටහනට එක් වූ පළමු බ්රසීලියානු විවෘත මූලාශ්ර ව්යාපෘතියද OmniRoute වේ. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% අමතර ණය සමඟ Kimi API යතුරක් ලබා ගන්න →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="විවෘත මූලාශ්ර මිතුරා"/>
    </td>
    <td>
      OmniRoute හි විවෘත මූලාශ්ර මිතුරෙකු වන <b>Cheaper Inference</b>, මෙම ව්යාපෘතියට සහාය දැක්වීම පිළිබඳව ස්තූතියි! Cheaper Inference යනු මායිම් මාදිලි 42ක් — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok සහ MiniMax — නැවත අලෙවි කරන, පිරිවැය අනුව ශ්රේණිගත කළ gateway එකකි. එය සියල්ල එක් OpenAI-compatible endpoint එකක් පිටුපස තබා, ආදර්ශ නිෂ්පාදකයාගේ ලැයිස්තු මිලට වඩා කිසිවිටෙක අය නොකර, සෑම ඉල්ලීමක්ම සුදුසුකම් ලබන අඩුම මිලැති provider වෙත යොමු කරයි.
      <br/><br/>
      <b>OmniRoute තුළ පළමු පන්තියේ සහාය:</b> Chat Completions, ස්වදේශීය <code>/v1/responses</code> endpoint එක, vision, tool calling සහ රූප මාදිලි 3ක් (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code> ලෙස ප්රවේශ විය හැක). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API යතුරක් ලබා ගන්න →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> ටැගය සහිත සබැඳි හවුල්කාර සබැඳි වේ. ඒවා ඔබට අමතර වියදමක් නොමැතිව ව්යාපෘතියට අරමුදල් සපයයි.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ අනුබද්ධ ප්රවර්ධන</b> — අපට අනුග්රහය නොදක්වන providers වෙතින් නොමිලේ ලියාපදිංචි වීමේ කූපන් (පුළුල් කිරීමට ක්ලික් කරන්න)</sub></summary>

<sub><i>මෙම කොටස යොමුකිරීම්/කූපන් කේත සඳහා පමණි. අනුග්රහය දක්වන හවුල්කාරිත්වයන් ඉහත <b>🤝 අපගේ විවෘත මූලාශ්ර මිතුරන්ගේ සහාය</b> කොටසේ ඇත. OmniRoute හට මෙහි ලැයිස්තුගත කර ඇති providers සමඟ කිසිදු අනුග්රාහකත්වයක් හෝ හවුල්කාරිත්වයක් නොමැත — මේවා ඕනෑම කෙනෙකුට භාවිත කළ හැකි පොදු කූපන් වේ.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — යොමුකිරීමේ සබැඳිය (නිල වෙබ් අඩවිය: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>දිනපතා $25 check-in ණය</b>, සහ ආරාධනා කේතයක් සමඟ ලියාපදිංචි වන අයට තවත් $50ක් ලැබේ (2026-11-28 දින පරීක්ෂා කරන ලදී; නොමිලේ server එකක්, වැඩි latency එකක් අපේක්ෂා කරන්න — production සඳහා නොව, පරීක්ෂණ සඳහා වඩාත් සුදුසුය). OmniRoute තුළ <b>v3.8.50</b> සිට පළමු පන්තියේ සහාය: Chat Completions, Anthropic-compatible wire format සහ OpenAI-compatible path. එහි පොදු මාදිලි ලැයිස්තුවේ දැනට <code>gpt-6.1-sol</code> සහ <code>gpt-5.6-sol</code> පෙන්වයි. <b><a href="https://agentrouter.org/register?aff=70LM">ලියාපදිංචි වන්න →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>අනුබද්ධ සබැඳියකි — OmniRoute හට මෙම provider සමඟ කිසිදු අනුග්රාහකත්වයක් හෝ හවුල්කාරිත්වයක් නොමැත.</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute භාවිත කරන්නන්ට ප්රයෝජනවත් වන ත්යාගශීලී නොමිලේ ලියාපදිංචි වීමේ කූපනයක් සහිත වෙනත් provider කෙනෙකු ගැන දන්නවාද? Issue එකක් විවෘත කරන්න, අපි එය මෙහි එක් කරන්නෙමු.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute වෙත සහාය වන්න

OmniRoute MIT බලපත්රය යටතේ වන අතර විවෘතව නඩත්තු කෙරේ. එය ඔබගේ කාලය හෝ මුදල් ඉතිරි කරන්නේ නම්, එහි ස්වාධීනත්වය පවත්වා ගැනීමට උපකාර කළ හැකි ක්රම මෙන්න. අනුග්රාහකත්වය routing වෙත කිසිවිටෙක බලපාන්නේ නැත: එය ranking නොව දෘශ්යතාව මිලදී ගනී.

<table>
  <tr><th align="left">ක්රමය</th><th align="left">වඩාත් සුදුසු වන්නේ</th><th align="left">සබැඳිය</th></tr>
  <tr><td nowrap><b>repo වෙත Star එකක් ලබා දෙන්න</b></td><td>නොමිලේ වන අතර දෘශ්යතාව වැඩි කිරීමට උපකාරී වේ</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute වෙත Star එකක් ලබා දෙන්න</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>එක්වරක් හෝ මාසිකව. පුද්ගලික ගිණුම්වලින් ලැබෙන අනුග්රාහකත්ව සඳහා platform ගාස්තුවක් නැත</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>ඉක්මන් එක්වරක දායකත්වයක්, දායකයාට ලියාපදිංචි වීම අවශ්ය නැත</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>කුඩා, අවිධිමත් අභිනයක්</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>පුනරාවර්තන දායකත්වයක්, ලාභ නොලබන ආයතනයක් විසින් පවත්වාගෙන යනු ලබයි</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>සමාගම්, ඉන්වොයිසි</sub></td><td>ඉක්මනින් විවෘත වේ: collective එක fiscal-host අනුමැතිය බලා සිටින අතර තවමත් දායකත්ව පිළිගන්නේ නැත</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (බ්රසීලය)</td><td>ක්ෂණික, ගාස්තු රහිත</td><td>පහත Key සහ QR</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero ඉක්මනින් පැමිණේ)</td><td>පහත Addresses</td></tr>
</table>

### සමාගමක් ලෙස අනුග්රාහකත්වය ලබා දීම

සමාගම්වලට GitHub Sponsors හරහා GitHub organization ගිණුමකින් අදම අනුග්රාහකත්වය ලබා දිය හැකි අතර, එය organizations සඳහා invoiced billing සපයයි. [Open Collective පිටුව](https://opencollective.com/omniroute) ඉන්වොයිසි සහ පොදු ගිණුම්කරණය අවශ්ය සමාගම් සඳහා සකසා ඇත, නමුත් fiscal host එකක් එය අනුමත කළ පසුව පමණක් විවෘත වේ. බදු සැලකීම එම host එක සහ ඔබගේ රට මත රඳා පවතී. දායකත්වයක් බදු අඩු කළ හැකි බවට OmniRoute පොරොන්දු නොවේ.

### PIX (බ්රසීලය)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR කේතය"/>

Key (අහඹු): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix පිටපත්-කර-අලවන්න:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">කාසිය</th><th align="left">ජාලය</th><th align="left"><img width="2000" height="0" alt=""> ලිපිනය</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>ලිපිනය ඉක්මනින් පැමිණේ</td></tr>
</table>

> [!IMPORTANT]
> එක් එක් කාසිය පෙන්වා ඇති ජාලය මත පමණක් යවන්න. වැරදි ජාලයක් හරහා සිදු කරන හුවමාරුවකදී මුදල් අහිමි විය හැක.

දෝෂයක් හමු වූවාද, නැතහොත් ප්රතිචාරයක් තිබේද? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) එකක් විවෘත කරන්න.

<br/>

<p><strong>සංවර්ධක සටහන්:</strong> සංවර්ධක පහසුව සඳහා npm install/postinstall අතරතුර ව්යාපෘතිය මඟින් දේශීය <code>.env</code> ගොනුවක් ජනනය කළ හැක. මෙම ගොනුව <code>.gitignore</code> හරහා හිතාමතාම නොසලකා හරින අතර කිසිවිටෙක commit නොකළ යුතුය. එය අහම්බෙන් commit කළහොත්, හෙළි වූ ඕනෑම රහසක් rotate කර ගොනුව history වෙතින් ඉවත් කරන්න. දේශීය environment files සහ secrets කළමනාකරණය කිරීම පිළිබඳ මාර්ගෝපදේශ සඳහා <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> බලන්න.</p>

## OmniRoute Radar

Radar විසින් releases අතරතුර signed free-tier catalog එක යාවත්කාලීනව තබා ගනී. සජීවී Radar catalog එක සහ offers club එක නොමිලේය. ඒ වෙනුවට, GitHub හි star එකක් ලබා දෙන ලෙස අපි ඉල්ලා සිටිමු. Sync කිරීම opt-in වේ. එය සක්රිය කළ පසු, OmniRoute විසින් signed feeds බාගත කරන අතර feed service එකට ඔබේ IP address එක පෙනේ. ඔබේ star එක තහවුරු කිරීම සඳහා OmniRoute ඔබේ GitHub token එක එක් වරක් යවා, සෑම sync එකකදීම ඔබේ GitHub user ID සහ login සමඟ pass එකක් යවයි. Promotion එකකට vote කිරීමෙන් අහඹු installation ID එකක් යවනු ලැබේ. Radar වෙත කිසිවිටෙක prompts, responses, model traffic, provider credentials හෝ provider configuration නොලැබේ ([Radar වෙත ලැබෙන්නේ කුමක්ද](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

ඉහත සංඛ්යා පැමිණෙන්නේ මෙම නිකුතුව සමඟ ඇතුළත් කළ නාමාවලියෙනි. නිකුතු අතරතුර Radar හට වඩාත් නව දත්ත පෙන්විය හැක. සෑම සතියකම නව නොමිලේ දීමනා සහ ප්රවර්ධන එක් කෙරේ. Radar හි සැබෑ සංඛ්යාව වර්ධනය වන ආකාරය නිරීක්ෂණය කරන්න.

**[Radar පිටුව විවෘත කරන්න →](https://radar.omniroute.online/)** · **[Radar ක්රියා කරන ආකාරය →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## අලුත් දෑ

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

නවතම නිකුතුව. [නිකුතු සටහන්](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **අයවැය නීති.** API-key groups මත එක් එක් පුද්ගලයා සඳහා වියදම් සීමා සකසන්න; shared pools සහ පුද්ගලික overrides ද ඇත. ඔබ rule එකක් සාදන තුරු කිසිවක් වෙනස් නොවේ. [අයවැය නීති](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 models.** Claude Opus 5.6 සහ Claude Sonnet 5.6 Anthropic, Claude Code, Amazon Bedrock සහ Vertex AI මත ලබා ගත හැක. Default models එලෙසම පවතී. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **ස්ථිර reasoning.** Codex app-server සහ OpenAI API-key සම්බන්ධතා සඳහා `/v1/responses` මත Persistent මාදිලිය සක්රීය කරන්න, එවිට එක් ඉල්ලීමකට පැය 24ක් දක්වා තර්කනය පවත්වාගෙන යා හැක. මෙම අනුවාදයේ streaming භාවිත කරන්න. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** CLI වෙතින් `omp` සකසා launch කර, dashboard එකේ එහි එක් එක් role සඳහා model එකක් තෝරන්න. [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **සෙවීම සහ OCR.** DeepSeek Search සහ Fetch APIs භාවිත කරන්න, නැතහොත් documents OCR.space, LlamaParse, Datalab, Unstructured සහ Nutrient වෙත යවන්න. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Speech සහ local models.** Text-to-speech සඳහා Azure AI Speech, Vercel AI Gateway සහ local Ollama එක් කර ඇත. Jan, KoboldCpp, GPT4All, SGLang සහ TabbyAPI local chat runtimes ලෙස එක් වී ඇත. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **මෙහෙයුම්.** Authentication අසාර්ථක වූ account එක webhook එකක් නම් කරයි. Server එකට සම්පත් හිඟ වූ විට, interactive requests වලට පෙර background requests ප්රතික්ෂේප කරනු ලැබේ. [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

coding tools සඳහා `omniroute launch`, එක් එක් API key සඳහා cost සහ token limits, විකල්ප passkey sign-in, key holders සඳහා opt-in quota page එකක්, කාලය මත පදනම් වූ combo schedules සහ supporter key එකක් තවදුරටත් අවශ්ය නොවන Radar එක. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto combos සඳහා account preferences, `expiry-first` සහ `jev` strategies, endpoint අනුව combos, නැවත භාවිත කළ හැකි API key policies සහ ChatGPT හෝ Microsoft 365 Copilot සමඟ sign-in වීම. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

නැවත සැලසුම් කළ ඩෑෂ්බෝඩය, කණ්ඩායම් වියදම් මධ්යස්ථාන, API ප්රවේශය සඳහා Entra ID, ද්වි-සාධක ඩෑෂ්බෝඩ් පුරනය වීම සහ Kubernetes මැනිෆෙස්ට්. [නිකුතු සටහන්](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless මාදිලිය, ආකෘති සොයාගැනීමේ පෙරහන්, එක් එක් යතුර සඳහා ආකෘති pin කිරීම, Nadir router සහ LLMLingua සම්පීඩන sidecar. [නිකුතු සටහන්](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

දායකත්වයට ප්රමුඛතාව දෙන මාර්ගගත කිරීම, `quota-weighted` උපායමාර්ගය, orchestration ඩෑෂ්බෝඩය, පුළුල් කළ භාෂා සහාය සහ OpenCode v2 ප්ලගිනය. [නිකුතු සටහන්](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, තෝරාගැනීමෙන් සක්රිය වන Radar නාමාවලිය, OmniConductor fleet delegation සහ ධාවනය වන සේවාදායකයකට ඩෙස්ක්ටොප් යෙදුම සම්බන්ධ කිරීමේ සහාය. [නිකුතු සටහන්](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

සියලු වෙනස්කම් සඳහා [CHANGELOG.md](CHANGELOG.md) සහ සැලසුම් කළ කාර්යයන් සඳහා [ROADMAP.md](../../../ROADMAP.md) බලන්න.

<br/>

<a id="compatible-clis--coding-agents"></a>

## අනුකූල CLIs සහ කේතකරණ නියෝජිතයන්

Dashboard නාමාවලිය **අනුකලන 39ක්** (කේතකරණ මෙවලම් 28ක් සහ නියෝජිතයන් 11ක්) ලැයිස්තුගත කරයි. CLI manifest එක මඟින් `omniroute run` සමඟ ආරම්භ වන Gemini CLI ද, එයට හඳුනාගත හැකි පමණක් මෙවලම් හතරක් ද එක් කරයි. ඒ සියල්ලෙන් **8ක්** `omniroute run` සමඟ ආරම්භ කළ හැකි අතර, **12ක්** `omniroute configure` සමඟ සැකසිය හැකි අතර, **16කට** වෙන් කළ `setup-*` විධානයක් ඇත. ඔබට අවශ්ය දේට ගැළපෙන මාර්ගය තෝරන්න.

### ඔබට මෙවලමක් එක් විධානයකින් ආරම්භ කිරීමට අවශ්ය නම්

`omniroute run` මඟින් OmniRoute හි URL සහ යතුර එහි පරිසරයට එක් කර මෙවලම ආරම්භ කරයි. කිසිවක් තැටියට ලියනු නොලැබේ.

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

# නැතහොත් provider සහ model අන්තර්ක්රියාකාරීව තෝරා මෙවලමේම config එක ලියන්න:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

සෑම විධානයක්ම සක්රිය දුරස්ථ සන්දර්භයට (`omniroute connect <host>`) ගරු කරයි. `--dry-run` කිසිවක් ක්රියාත්මක නොකර නිවැරදි env සහ args මුද්රණය කරන අතර, `--api-key-env NAME` මඟින් යතුර ඔබේ shell ඉතිහාසයෙන් බැහැරව තබයි. Qwen Code, Gemini CLI සහ Oh My Pi පිටවීමේදී මකා දමන තාවකාලික home එකක ක්රියාත්මක වේ. WhyCodes එහි provider එක කියවන්නේ `config.toml` වෙතින් පමණක් බැවින්, `run whycodes` කිරීමට පෙර `setup-whycodes` එක් වරක් ක්රියාත්මක කරන්න. → [CLI ඒකාබද්ධ කිරීම්](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute මඟින් මෙවලමේ config එක ලිවීමට ඔබට අවශ්ය නම්

`omniroute configure <tool>` මඟින් provider එකක් සහ model එකක් තෝරා, ඉන්පසු මෙවලමේම config ගොනුව ලියයි. ආරම්භක ඉලක්ක අටම මෙයට සහය දක්වන අතර, පහත මෙවලම් හතර ද සහය දක්වයි. තවත් මෙවලම් හතරකට ඒ වෙනුවට වෙන් කළ `setup-*` විධානයක් ඇත.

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

| <img width="2000" height="0" alt=""> මෙවලම                                                   | විධානය                          | එය ලියන දේ                             |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json               |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                  |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json               |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                 |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json      |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                     |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml           |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml               |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json        |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml               |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json         |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive සත්යාපන පැතිකඩ                    |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | කිසිවක් නැත; Cursor සැකසුම් පියවර මුද්රණය කරයි |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo ආයාත JSON සහ autoImport පොයින්ටරය   |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json            |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                     |

### ඔබේ මෙවලමට මූලික URL එකක් පමණක් ගත හැකි නම්

මෙම නාමාවලි ඇතුළත් කිරීම් සඳහා dashboard තුළ එක් එක් මෙවලමට අදාළ මාර්ගෝපදේශයක් ඇත. මෙවලමේ OpenAI- හෝ Anthropic-අනුකූල මූලික URL එක `http://localhost:20128/v1` ලෙස සකසා OmniRoute API යතුරක් භාවිත කරන්න. ඒවායින් තුනක් (Factory Droid, Cursor Agent CLI සහ Warp AI) අභිරුචි මූලික URL එකකට සහාය දක්වන්නේ අර්ධ වශයෙන් පමණි.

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

### ඔබේ මෙවලමට මූලික URL සැකසුමක් නොමැති නම් හෝ එය හඳුනාගැනීම පමණක් සිදු කරන්නේ නම්

මෙම මෙවලම් අභිරුචි මූලික URL එකක් පිළිගන්නේ නැත. ZCode එහි දේශීය යෙදුම් සේවාදායකය හරහා සම්බන්ධ වේ, Antigravity සහ Kiro OmniRoute හි MITM ඉලක්ක හරහා සම්බන්ධ වේ, එමෙන්ම Hermes සඳහා මාර්ගෝපදේශයක් පමණක් ඇතුළත් වේ (මූලික URL සැකසීම සඳහා Hermes Agent භාවිත කරන්න). Amp, Devin CLI, Qoder CLI සහ Windsurf ඔබේ යන්ත්රයේ හඳුනාගනු ලබන නමුත් නාමාවලියෙහි ඇතුළත් නොවේ.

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

### ක්රියා කරන බවට වාර්තා වූ අනෙකුත් ඒවා

deyin.ai සහ Zoo Code නාමාවලියේ හෝ CLI manifest එකේ නොමැත. ඒවා සාමාන්ය OpenAI-compatible clients ලෙස වින්යාස කරන්න.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>අළු පැහැති පෙළ සහිත ටයිල් මඟින් මෙම repository තුළ අයිකනය ගබඩා කර නොමැති මෙවලම් සලකුණු කරයි; ඒවා ව්යාපෘතිවල ලාංඡන නොව, ස්ථානපන්න වේ. එක් එක් මෙවලම සඳහා සැකසුම → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode packages: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, `omniroute setup opencode` මඟින් ස්ථාපනය කෙරේ) සහ [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). පැරණි `@omniroute/opencode-provider` අවලංගු කර ඇත.</sub>

<a id="ai-providers"></a>

## AI සපයන්නන් 541ක්, නොමිලේ ප්රවේශය සහිත 78ක්

සෑම සංඛ්යාවකින්ම ගණන් කරන්නේ වෙනස් දෙයකි. ඒවා කිසිවක් තවත් සංඛ්යාවකට එකතු කර නැත.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="සෑම සංඛ්යාවකින්ම ගණන් කරන්නේ කුමක්ද. ලියාපදිංචි සපයන්නන් 541ක්. නොමිලේ පිරිනැමීමක් සලකුණු කර ඇති 140කට වැඩි සංඛ්යාවක්. නොමිලේ ප්රවේශය සහිත 78ක්: API යතුරක් සහිත 75ක්, යතුරක් නොමැති 1ක්, මෙවලම් ගිණුමක් හරහා 2ක් සහ වෙබ් සංවාදයක් හරහා 0ක්. නොමිලේ ප්රවේශය සහිත catalog පේළි 369ක්, වෙනස් නොමිලේ models 311ක්, නැවත නැවත ලැබෙන හෝ යතුරු රහිත සපයන්නන් 40ක් සහ ප්රකාශිත quota එකක් සහිත pools 34ක්. සෑම catalog පේළියක්ම ගණන් කළ විට මසකට ~11.8B නොමිලේ tokens, අවසන් වූ පිරිනැමීම් ද ඇතුළුව; බෙදාගත් quota එකක් එක් වරක් පමණක් ගණන් කළ විට මසකට ~135M."/>

<sub>Chat catalog: සපයන්නන් 255කින් ලැබෙන ස්ථිතික model ලැයිස්තු, සපයන්නා/model යුගල 3,335ක්, වෙනස් raw model IDs 1,614ක්.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### සෑම ප්රධාන lab එකක්ම — එක් endpoint එකක් හරහා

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

<sub>ලියාපදිංචි සපයන්නන් 541 දෙනාගෙන් 18ක් පෙන්වා ඇත. ඔවුන් සියලු දෙනා [සපයන්නන්ගේ යොමුව](docs/reference/PROVIDER_REFERENCE.md) තුළ බලන්න.</sub>

</div>

<a id="free-every-day-or-month"></a>

### සෑම දිනකම හෝ මාසයකම නොමිලේ

මෙම සපයන්නන් නැවත නැවත ලැබෙන හෝ යතුරු රහිත නොමිලේ ප්රවේශය පිරිනමයි.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>පුනරාවර්තී<br/>Kilo Auto Free, Tencent Hy3<br/>නොමිලේ මාදිලි 12ක්, ප්රකාශිත ටෝකන් සීමාවක් නැත</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>පුනරාවර්තී<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>දිනකට ඉල්ලීම් 200ක් පමණ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>පුනරාවර්තී<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>ප්රකාශිත ටෝකන් සීමාවක් නැත</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>පුනරාවර්තී<br/>ERNIE 4.0 8K<br/>ප්රකාශිත ටෝකන් සීමාවක් නැත</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>යතුරු රහිත<br/>මාදිලි 24ක්, යතුරක් අවශ්ය නැත<br/>නිර්නාමික ප්රවේශය උපරිම උත්සාහයක් මත පදනම් වේ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>දෛනික<br/>මාදිලි 9ක්<br/>දිනකට Neurons 10Kක්</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>පුනරාවර්තී<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>මිනිත්තුවකට ඉල්ලීම් 40ක් පමණ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>දෛනික<br/><code>:free</code> මාදිලි<br/>එක් වරක් $10ක් එකතු කළ විට සීමාව දිනකට ඉල්ලීම් 1,000ක් දක්වා ඉහළ යයි</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>පුනරාවර්තී<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>අනුපාත සීමා සහිතයි, ප්රකාශිත ටෝකන් සීමාවක් නැත</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>දෛනික<br/>GPT-OSS 120B, GPT-OSS 20B<br/>එක් එක් මාදිලිය සඳහා දෛනික සීමාවක් ඇත</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>මාසික<br/>Command A පවුල<br/>මසකට ටෝකන් 800Kක් පමණ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>මාසික<br/>morph-v3-large, morph-v3-fast<br/>මසකට ඉල්ලීම් 200ක්</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### අත්හදා බැලීම් සහ ලියාපදිංචි වීමේ ණය

මෙම අත්හදා බැලීම් සහ ලියාපදිංචි වීමේ ණය එක් වරක් පමණක් ලබා දෙන අතර, අවසන් වීමට හෝ කල් ඉකුත් වීමට හැකිය.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>දින 30ක් වලංගු එක් වරක් පමණක් ලබා දෙන $5ක ණයක්. කාඩ්පතක් අවශ්යයි.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>මාදිලි 9ක් සඳහා ලියාපදිංචි වීමේ ණය</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow විසින් ලැයිස්තුගත කර ඇති $0 මාදිලි<br/>$1ක ණයක්, අනන්යතා සත්යාපනයෙන් පසු $0 මාදිලි ද ලබා ගත හැක</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>ලියාපදිංචි වීමේදී ටෝකන් 5Mක්, කාඩ්පතක් අවශ්ය නැත</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>ආරම්භක ණය $1ක්</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5ක අත්හදා බැලීමේ ණයක්</sub></td>
  </tr>
</table>

සපයන්නන්ගේ සීමා සහ සුදුසුකම් වෙනස් විය හැකිය; කෝටාවක් මත විශ්වාසය තැබීමට පෙර සපයන්නා පරීක්ෂා කරන්න. සම්පූර්ණ නාමාවලිය → [සපයන්නාගේ යොමු](docs/reference/PROVIDER_REFERENCE.md) · සීමා, සංචිත සහ අයවැය ගණනය → [නොමිලේ ස්ථර](docs/reference/FREE_TIERS.md) · සජීවී භාවිතය → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute ක්රියාත්මක වන ස්ථාන

> එක් සේවාදායකයක්, භාවිත ස්ථාන රැසක්: ගෝලීය npm ස්ථාපනයක්, container එකක්, desktop යෙදුමක්, macOS මෙනු තීරුව හෝ Android දුරකථනයක්. ඉන්පසු clients browser, VS Code හෝ OpenCode වෙතින් එයට සම්බන්ධ වේ.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="මාසික npm downloads"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute සහ cheaperinference/omniroute හි ඒකාබද්ධ Docker pulls"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX හි OmniCopilot අනුවාදය"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### සේවාදායකය ක්රියාත්මක කරන්න

<table>
  <tr><th align="left">වේදිකාව</th><th align="left">ස්ථාපනය</th><th align="left">සටහන්</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS සහ Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> හෝ <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> සහ <code>linux/arm64</code>. පෙර images සහ <code>next</code> channel එක <code>diegosouzapw/omniroute</code> මත පවතී</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> හෝ Quadlet</td><td align="left">සූදානම් units <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> තුළ ඇත</td></tr>
  <tr><td align="left" nowrap><b>Headless server / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">API පමණි, dashboard අක්රියයි. ශක්තිමත් කළ Compose bundle එක <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> තුළ ඇත</td></tr>
  <tr><td align="left" nowrap><b>Desktop app (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases වෙතින් බාගන්න</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel සහ Apple Silicon), Linux <code>.AppImage</code> සහ <code>.deb</code> (x64 සහ arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI වෙතින් system tray</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows සහ graphical Linux. Tray මෙනුවෙන් dashboard සහ logs විවෘත කර, auto-start මාරු කර, සේවාදායකය නවත්වයි</td></tr>
  <tr><td align="left" nowrap><b>macOS මෙනු තීරුව (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">ප්රජා යෙදුමකි. සේවාදායකය අධීක්ෂණය කර ස්වයංක්රීයව යාවත්කාලීන කරයි. Apple Silicon, macOS 13+. <a href="#omniroutetray">විස්තර පහතින්</a></td></tr>
  <tr><td align="left" nowrap><b>Linux ට්රේ (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">එහි repository වෙතින් ස්ථාපනය කරන්න</a></td><td align="left">ප්රජා යෙදුමකි. KDE Plasma 6 widget එකක් සමඟ GNOME, XFCE සහ tiling window managers සඳහා Qt ට්රේ එකක්ද සපයයි. සේවාදායකය අධීක්ෂණය කර quotas සහ logs පෙන්වයි. එහි කර්තෘ විසින් KDE Plasma 6 මත පරීක්ෂා කර ඇත</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">root අවශ්ය නොවේ. Node 22.x හෝ 24.x+ සහ native modules සඳහා build tools අවශ්ය වේ. එය ක්රියාත්මකව තබා ගැනීමට battery optimization අක්රිය කරන්න</td></tr>
  <tr><td align="left" nowrap><b>මූලාශ්ර කේතයෙන්</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">එය මත සංවර්ධනය කර දායක වන්න</td></tr>
</table>

> [!NOTE]
> **Node.js සහාය දක්වන runtime එකයි.** සමාන සහාය සහතිකයක් නොමැති වුවද, `bun install -g omniroute` මඟින් `bun:sqlite` මත ආරම්භ වීමට උපරිම උත්සාහයක් දරන compatibility මාර්ගයක් ඇත.

### ක්රියාත්මක වන සේවාදායකයකට සම්බන්ධ වන්න

<table>
  <tr><th align="left">Client</th><th align="left">ක්රමය</th><th align="left">සටහන්</th></tr>
  <tr><td align="left" nowrap><b>Browser / PWA</b></td><td align="left" nowrap>dashboard විවෘත කරන්න → "මුල් තිරයට එක් කරන්න" / "යෙදුම ස්ථාපනය කරන්න"</td><td align="left">Android, iOS සහ desktop Chrome/Edge. fullscreen ලෙස ක්රියාත්මක වී static assets cache කරයි; routing සඳහා සේවාදායකය වෙත සම්බන්ධ විය හැකිව තිබිය යුතුය</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> extension එක ස්ථාපනය කරන්න</td><td align="left">OmniRoute models native Copilot Chat picker තුළ පෙන්වයි. <a href="#omnicopilot">විස්තර පහතින්</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> හෝ <code>@omniroute/opencode-provider</code></td><td align="left">ඔබේ gateway සඳහා OpenCode provider config ලියයි</td></tr>
</table>

### බෙදාහැරීම් සාරාංශය

2026-12-23 දින එකතු කරන ලදී.

| මිනුම                              |        ගණන | පරාසය                                                                                       |
| -------------------------------- | ---------: | ------------------------------------------------------------------------------------------- |
| පසුගිය දින 30 තුළ npm බාගත කිරීම්       |   249,000+ | `omniroute`, එකතු කළ දිනයට පෙර දින 30                                                          |
| Docker pulls, රූප දෙකම            | 2,688,000+ | `diegosouzapw/omniroute` සහ `cheaperinference/omniroute`, 2026 පෙබරවාරි සිට                   |
| සියලුම GitHub නිකුතු වත්කම් බාගත කිරීම්    |   775,000+ | ස්ථාපක සහ යාවත්කාලීන මැනිෆෙස්ට්, මූලාශ්ර සංරක්ෂිත, SBOM සහ විකල්ප පැකේජ                                 |
| Discord සාමාජිකයන්                 |      2,578 | ව්යාපෘතියේ Discord සේවාදායකයේ සාමාජිකයන්                                                        |
| Telegram සාමාජිකයන්                |      2,414 | ව්යාපෘතියේ Telegram කණ්ඩායමේ සාමාජිකයන්                                                          |
| WhatsApp අනුගාමිකයන්                |        379 | ව්යාපෘතියේ WhatsApp නාලිකාවේ අනුගාමිකයන්                                                          |
| පළමු ප්රකාශනයේ සිට npm බාගත කිරීම්     | 1,450,000+ | `omniroute`, 2026 පෙබරවාරි 14 – නොවැම්බර් 15                                                   |
| Docker pulls, ඉතිහාසගත රූපය        |  2,167,893 | `diegosouzapw/omniroute`, 2026 පෙබරවාරි – නොවැම්බර් 29                                         |
| Docker pulls, සංවිධාන රූපය         |      7,906 | `cheaperinference/omniroute`, නිල රූපය, 2026 නොවැම්බර් 16 – 29                                  |
| ඩෙස්ක්ටොප් ස්ථාපක බාගත කිරීම්           |   201,000+ | `.exe`, `.dmg`, `.AppImage` හෝ `.deb` වලින් අවසන් වන නිකුතු වත්කම්, නිකුතු 283ක්, 2026 නොවැම්බර් 16 වන විට |
| OmniCopilot, VS Code Marketplace |    54,400+ | Marketplace `install` සංඛ්යාලේඛනය, 2026 දෙසැම්බර් 2 වන විට                                      |
| OmniCopilot, Open VSX            |    23,800+ | Open VSX `downloadCount`, 2026 දෙසැම්බර් 2 වන විට                                              |
| OmniRouteTray DMG බාගත කිරීම්       |     1,600+ | සියලුම `zoispag/omniroute-tray` නිකුතු, 2026 නොවැම්බර් 16 වන විට                                    |

<sub>එකතුකරන්නා පළමු පේළි හය දිනපතා යාවත්කාලීන කරන අතර, ඉතිරි සෑම පේළියක්ම එහි Scope කොටුවේ සඳහන් දිනය සහිත අතින් සිදු කරන ලද සමීක්ෂණයකි. Downloads, installs සහ pulls අද්විතීය පරිශීලකයන් නොවන අතර, සාමාජිකයන් සහ අනුගාමිකයන් එක් එක් නාලිකාව අනුව ගණනය කෙරේ. සෑම පේළියක්ම තමන්ගේම scope එක තබා ගන්නා බැවින්, පේළි එකට එකතු නොකෙරේ. මූලාශ්ර: npm downloads API, Docker Hub API, GitHub Releases API, Discord, Telegram සහ WhatsApp වෙතින් සාමාජික සංඛ්යා, Visual Studio Marketplace gallery API, Open VSX API. ඉහත badges සජීවීව යාවත්කාලීන වේ.</sub>

<sub>මාර්ගෝපදේශ: [Docker](docs/guides/DOCKER_GUIDE.md) · [Headless මාදිලිය](../../guides/HEADLESS.md) · [ඩෙස්ක්ටොප්](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [මෙනු-තීරු tray](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code හි ස්වදේශීය Copilot Chat තුළ OmniRoute

> නව පැති තීරුවක් හෝ නව chat UI එකක් නැත. ඔබේ OmniRoute සපයන සෑම chat ආකෘතියක්ම ඔබ දැනටමත් භාවිත කරන **Copilot Chat ආකෘති තේරීමේ මෙවලම තුළ** දිස්වන අතර, Copilot හි agent mode, tool calling, MCP servers සහ custom instructions ඔබ තෝරන ආකෘතිය මත දිගටම ක්රියා කරයි.

**OmniCopilot** ස්ථාපනය කර, ඔබේ OmniRoute server එක ආරම්භ කරන්න (extension එකේ පෙරනිමි අගය `http://localhost:20128` වේ), ඉන්පසු Copilot Chat → ආකෘති තේරීමේ මෙවලම → **ආකෘති කළමනාකරණය…** → **OmniRoute** විවෘත කර ඔබට අවශ්ය ආකෘති තෝරන්න. සංස්කාරකය තුළ ඔබට **Extensions** දසුන විවෘත කර, **"OmniRoute"** සොයා **ස්ථාපනය** ක්ලික් කළ හැක.

<table>
  <tr><th align="left">ගබඩාව</th><th align="left">ස්ථාපනය</th><th align="left">සංස්කාරක</th><th align="right">2026 දෙසැම්බර් 2 වන දින ඡායාරූපය</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable සහ Insiders</td><td align="right">ස්ථාපන 54,400+</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">බාගත කිරීම් 23,800+</td></tr>
</table>

<sub>ගබඩා දෙකෙහිම වත්මන් release එක: <b>1.5.5</b> (2026 දෙසැම්බර් 13 දින ප්රකාශයට පත් කරන ලදී). Marketplace installs සහ Open VSX downloads වෙනස් metrics වන අතර එකට එකතු නොකෙරේ. ආකෘති පෙන්වීමට fork එකක් VS Code හි chat-provider API ක්රියාත්මක කළ යුතුය.</sub>

<table>
  <tr><th align="left">හැකියාව</th><th align="left">ඔබට ලැබෙන්නේ</th></tr>
  <tr><td align="left" nowrap><b>Agent මාදිලිය සහ මෙවලම් ඇමතීම</b></td><td align="left">VS Code හි ස්වදේශීය භාෂා-ආකෘති සැපයුම්කරු API මත ක්රියා කරන බැවින්, Copilot හි agent මාදිලිය, මෙවලම්, MCP servers සහ උපදෙස් වෙනසකින් තොරව ක්රියා කරයි. අක්ෂර 64කට වඩා දිගු MCP මෙවලම් නාම wire මත කෙටි කර පසුව ප්රතිසාධනය කෙරේ</td></tr>
  <tr><td align="left" nowrap><b>දෘශ්ය හැකියාව</b></td><td align="left">OmniRoute නාමාවලියේ දෘශ්ය හැකියාව ඇති බවට සලකුණු කර ඇති ආකෘති, chat තුළ රූප ඇමුණුම් භාරගනී</td></tr>
  <tr><td align="left" nowrap><b>ප්රවාහගත තර්කනය</b></td><td align="left">Thinking models මඟින් පිළිතුර ප්රවාහගත වන අතරතුර එයට ඉහළින් ඔවුන්ගේ තර්කනය පෙන්වයි. VS Code 1.120+ හි, <b>Thinking effort</b> මෙනුවක් මඟින් <code>reasoning_effort</code> යවයි</td></tr>
  <tr><td align="left" nowrap><b>picker තුළ මිල සහ සංයෝජන</b></td><td align="left">සෑම ආකෘතියක්ම එහි මිල සහ සන්දර්භ කවුළුව පෙන්වයි. OmniRoute සංයෝජන ආකෘති ලෙස දිස්වන අතර, ඒවායේ උපායමාර්ගය සහ පියවර ද පෙන්වයි</td></tr>
  <tr><td align="left" nowrap><b>සම්බන්ධතාව සහ භාවිතය</b></td><td align="left">තත්ත්ව-තීරු තිත, දෛනික සීමාවේ ප්රතිශතය සහ ඔබේ key හි වියදම හා සැපයුම්කරු කෝටා පෙන්වන Activity Bar පැනලයක් (OmniRoute server එකක් v3.8.50 හෝ ඊට පසු අනුවාදයක ක්රියාත්මක විය යුතුය)</td></tr>
  <tr><td align="left" nowrap><b>Keys ආරක්ෂිතව තබා ගැනීම</b></td><td align="left">VS Code SecretStorage (OS keychain) තුළ ඇති API key, එය සුරැකූ server එකට සම්බන්ධ වේ. එක් එක් workspace සඳහා විකල්ප key එකක්</td></tr>
  <tr><td align="left" nowrap><b>Coding CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> මඟින් Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode සහ තවත් ඒවා සඳහා OmniRoute profiles ලියයි</td></tr>
  <tr><td align="left" nowrap><b>tab එකක dashboard</b></td><td align="left">server එක <code>DASHBOARD_ALLOW_EMBED=vscode</code> සමඟ build කර තිබේ නම් OmniRoute dashboard එක editor tab එකක විවෘත කරයි; එසේ නොමැති නම් browser වෙත මාරු වේ</td></tr>
  <tr><td align="left" nowrap><b>භාෂා 42ක්</b></td><td align="left">Extension UI එක ඔබේ VS Code display language එක අනුගමනය කරයි</td></tr>
</table>

> [!NOTE]
> **අවශ්යතා.** OmniCopilot සඳහා **VS Code 1.104+** අවශ්ය වේ. **VS Code 1.122** සිට, GitHub sign-in එකක් හෝ Copilot plan එකක් නොමැතිව provider models ක්රියා කරයි; පැරණි අනුවාද සඳහා sign-in කළ Copilot plan එකක් ද අවශ්ය වේ. Inline completions සහ embeddings මත පදනම් වූ විශේෂාංග provider API එකෙන් පිටත පවතින අතර තවමත් GitHub Copilot අවශ්ය වේ. Copilot Business/Enterprise හිදී, පරිපාලකයන්ට තෙවන පාර්ශ්ව ආකෘති සැපයුම්කරුවන් අබල කළ හැක. Upstream භාවිතය එක් එක් සැපයුම්කරුගේම මිලකරණය සහ කෝටා අනුගමනය කරයි.

<sub>මූලාශ්රය, ගැටලු සහ නිකුතු: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). සැකසුම, picker ගණන්, dashboard tab සහ දෝෂ නිරාකරණය: [VS Code Copilot Chat මාර්ගෝපදේශය](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS මෙනු තීරුවේ OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** මෙනු තීරුවෙන් `omniroute serve` ක්රියාත්මකව තබා ගනී: එය server එක ආරම්භ කර, නැවත පණගැන්වීම් අතරතුර එය ක්රියාත්මකව තබා, terminal එකක් විවෘතව තැබීමකින් තොරව එය එම ස්ථානයේම යාවත්කාලීන කරයි. [Tauri v2](https://v2.tauri.app/) මඟින් ගොඩනගා ඇති මෙය, තමන්ගේම අත්සන් කළ Node 24 runtime එකක් සහ app-owned OmniRoute ස්ථාපනයක් සමඟ පැමිණෙන අතර, ඔබගේ පවතින `~/.omniroute/` config සහ database බෙදා ගනී.

<table>
  <tr><th align="left">විශේෂාංගය</th><th align="left">එය කරන දේ</th></tr>
  <tr><td align="left" nowrap><b>Server අධීක්ෂණය</b></td><td align="left"><code>omniroute serve</code> ආරම්භ කරයි හෝ දැනටමත් ක්රියාත්මක වන instance එකක් භාරගනී; එක් ක්ලික් කිරීමකින් restart කිරීම</td></tr>
  <tr><td align="left" nowrap><b>Gateway සෞඛ්යය</b></td><td align="left">සක්රීය providers, p95 latency, prompt-cache අනුපාතය සහ විවෘත circuit breakers එකම තත්ත්ව පේළියක පෙන්වයි</td></tr>
  <tr><td align="left" nowrap><b>කෝටා</b></td><td align="left">Provider quota bars සහ reset countdowns සමඟ Claude session/weekly limits, ඉතිරි % හෝ භාවිත කළ % ලෙස පෙන්වයි; අවශ්ය නොවන accounts සඟවන්න</td></tr>
  <tr><td align="left" nowrap><b>වියදම සහ ප්රවණතාව</b></td><td align="left">Today, Yesterday, 1D, 7D හෝ 30D සඳහා වියදම, dollars හෝ tokens වලින්, සහ දින 30ක භාවිත sparkline එකක්</td></tr>
  <tr><td align="left" nowrap><b>ස්වයංක්රීය යාවත්කාලීන කිරීම</b></td><td align="left">නව OmniRoute releases එම ස්ථානයේම ස්ථාපනය කරයි: staged install, atomic swap, අසාර්ථක වුවහොත් rollback. නව tray release එකක් ද සලකුණු කරයි</td></tr>
  <tr><td align="left" nowrap><b>Doctor, logs, dashboard</b></td><td align="left">එක් ක්ලික් කිරීමකින් diagnostics, server logs සහ port link එකෙන් dashboard විවෘත කිරීම</td></tr>
  <tr><td align="left" nowrap><b>Tray-only, login වන විට ආරම්භය</b></td><td align="left">dock icon එකක් නැත; full-screen apps ඇතුළුව සක්රීය space එක අනුගමනය කරයි; login වන විට විකල්ප launch කිරීම</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura හෝ ඊට නවතම අනුවාදයක්. නවතම නිකුතුව <b>v0.1.22</b>; 2026 නොවැම්බර් 16 වන විට releases අතර <b>1,600+ DMG downloads</b>. Download එකකට කැමතිද? <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> වෙතින් <code>.dmg</code> ලබා ගන්න; build එක ad-hoc signed බැවින්, එක් වරක් <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> ක්රියාත්මක කරන්න (Homebrew මෙය ඔබ වෙනුවෙන් කරයි).<br/>මෙය <a href="https://github.com/zoispag">@zoispag</a> (MIT) විසින් නිර්මාණය කළ community project එකක් වන අතර නිල OmniRoute release එකක් නොවේ.</sub>

<br/>

<a id="private--local-first"></a>

## පෞද්ගලික සහ දේශීය-ප්රමුඛ

<img src="../../diagrams/privacy-local.svg" width="100%" alt="පුද්ගලික සහ local-first — OmniRoute හි gateway සහ control plane ඔබේ යන්ත්රය මත ක්රියාත්මක වේ. සෑම ඉල්ලීමක් සඳහාම තෝරාගත් upstream provider වෙත prompts යවනු ලැබේ; OmniRoute විසින් hosted prompt-processing hop එකක් එක් නොකරන අතර telemetry පෙරනිමියෙන් අක්රිය කර ඇත; පෙරනිමි update සහ catalog checks කියවීමට පමණි. STORAGE_ENCRYPTION_KEY සකසා ඇති විට credentials AES-256-GCM සමඟ rest හිදී සංකේතනය කරනු ලැබේ (CLI, start scripts, Docker image සහ desktop app පළමු ධාවනයේදී එය ජනනය කරයි); යතුර නොමැති විට ඒවා plaintext ලෙස ගබඩා වේ; controls අතර API-key scoping, IP filtering, rate limits, prompt-injection guards, upstream-header scrubbing, opt-in PII redaction, sanitized errors සහ local SQLite audit trail ඇතුළත් වේ. OmniRoute MIT-බලපත්රලාභී වන අතර self-host කළ හැක."/>

<sub>📖 [අවසරකරණය](docs/architecture/AUTHZ_GUIDE.md) · [ආරක්ෂක සීමා](docs/security/GUARDRAILS.md) · [අනුකූලතාව](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## සම්පූර්ණ CLI, MCP සහ A2A

> OmniRoute විසින් **ඉහළම මට්ටමේ commands සහ command groups 91ක්** (subcommands ගණනය කළ විට commands 754ක්), **tools 129ක් සහ scopes 34ක් සහිත MCP server එකක්**, සහ **skills 6ක් සහිත A2A agent එකක්** සපයයි. Scripts, terminals සහ AI agents සියල්ලටම එකම gateway එක ක්රියාත්මක කළ හැකිය.

<a id="a-real-cli-not-just-start"></a>

### `start` පමණක් නොවන සැබෑ CLI එකක්

```bash
omniroute                 # gateway සහ dashboard ආරම්භ කරයි (port 20128)
omniroute setup           # පළමු ධාවනය සඳහා මඟපෙන්වන wizard
omniroute repl            # terminal තුළ අන්තර්ක්රියාකාරී chat (/model /combo /skill /memory)
omniroute chat "hello"    # එක් වරක් භාවිත කරන prompt එක; --file හෝ --stdin ද කියවයි
omniroute doctor          # config, database, ports, Node runtime සහ native deps පරීක්ෂා කරයි
```

ගෝලීය `--output table|json|jsonl|csv` flag එක මඟින් එම commands scripts සහ CI වෙතින්ද භාවිත කළ හැකිය.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### Remote mode: ඔබේ laptop එකේ CLI, server එකක OmniRoute

දුරස්ථ server එකකට එක් වරක් log in වන්න. CLI එක එය **context** එකක් ලෙස සුරකින අතර, ඔබ නැවත මාරු වන තෙක් පසුව ඇති commands එම server එකට එරෙහිව ක්රියාත්මක වේ.

```bash
omniroute connect omniroute.example.com          # password එක ඉල්ලා, scoped token එකක් context එකක් ලෙස සුරකියි
omniroute models                                 # දුරස්ථ server එකට එරෙහිව ක්රියාත්මක වේ
omniroute configure codex                        # දුරස්ථ model එකක් තෝරා, දේශීය Codex profile එකක් ලියයි
omniroute tokens create --name ci --scope read   # වෙනත් යන්ත්රයක් සඳහා වඩා සීමිත token එකක් නිර්මාණය කරයි
omniroute contexts use default                   # දේශීය server එකට නැවත මාරු වේ
```

| Token scope | <img width="2000" height="0" alt=""> එය ඉඩ දෙන්නේ කුමකටද      |
| ----------- | ----------------------------------------------------------- |
| `read`      | ලැයිස්තුගත කිරීම සහ පරීක්ෂා කිරීම: models, status, logs, usage       |
| `write`     | `read` සමඟ configure සහ apply ද: client setup, keys, config |
| `admin`     | `write` සමඟ manage ද: tokens, providers, services, policy   |

හිස් host එකකට `http://` සහ port 20128 ලැබේ; server එක TLS පිටුපස තිබේ නම් සම්පූර්ණ `https://` URL එකක් ලබා දෙන්න. Processes ආරම්භ කළ හැකි routes, token එක කුමක් වුවත්, loopback-only ලෙස පවතී.
<sub>[Remote Mode මාර්ගෝපදේශය](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI ක්රියාත්මක වන animated terminal demo එකක්: sample data සමඟ omniroute providers list, omniroute combo list සහ omniroute health ධාවනය කරයි; providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate සහ තවත් දෑ ඇතුළත් ඉහළම මට්ටමේ commands සහ groups 91ක ticker එකක් මත."/>

</div>

<a id="connect-an-agent"></a>

### Agent එකක් සම්බන්ධ කරන්න

Agent එකකට හෝ ඔබේම code එකකට, මෙම interfaces වලින් ඕනෑම එකක් හරහා routing, providers, combos, cache, compression සහ memory පාලනය කළ හැකිය. HTTP paths gateway එක මඟින් සේවය කරනු ලබන අතර, පෙරනිමියෙන් `http://localhost:20128` හි ඇත.

| Interface                | Endpoint හෝ command        | එය භාවිත කරන්නේ                                                                  |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------------ |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop, Cursor සහ අනෙකුත් දේශීය MCP clients                               |
| MCP over Streamable HTTP | `/api/mcp/stream`          | දුරස්ථ MCP clients: tools 129ක්, scopes 34ක්, සෑම call එකක්ම audit log වෙත ලියනු ලැබේ |
| MCP over SSE             | `/api/mcp/sse`             | තවමත් SSE transport භාවිත කරන clients                                            |
| A2A discovery            | `/.well-known/agent.json`  | Agent Card: OmniRoute හට කළ හැකි දේ අනෙකුත් agents වෙත දන්වයි                       |
| A2A execution            | `POST /a2a`                | skills 6ක් හරහා JSON-RPC 2.0 tasks, synchronous හෝ SSE හරහා streamed            |
| REST API                 | `/v1/*`                    | OpenAI-compatible chat, Responses, embeddings, images, audio සහ OCR            |
| Webhooks                 | `/api/webhooks`            | Slack, Discord, Telegram හෝ HMAC signing සහිත ඕනෑම URL එකකට events              |
| Remote CLI               | `omniroute connect <host>` | scoped access tokens සමඟ දුරස්ථ instance එකක් පාලනය කිරීම                           |

A2A skills හය වන්නේ `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` සහ `list-capabilities` ය.

**සම්බන්ධ වීමට පෙර:**

- **MCP over HTTP ආරම්භයේදී අක්රිය වේ.** `omniroute mcp enable --transport streamable-http` සමඟින් හෝ dashboard හි Endpoints පිටුවෙන් එය සක්රිය කරන්න. එක් අවස්ථාවක සක්රිය වන්නේ එක් HTTP transport එකක් පමණි: `streamable-http` මඟින් `/api/mcp/stream` සේවය කරයි, `sse` මඟින් `/api/mcp/sse` සේවය කරයි.
- **A2A ආරම්භයේදී අක්රිය වේ.** Dashboard හි Endpoints පිටුවෙන් එය සක්රිය කරන්න. ඉන්පසු `POST /a2a`, `/v1` සඳහා ඇති එකම API-key නීති අනුගමනය කරයි.
- **Remote MCP සඳහා සුදුසු key එකක් අවශ්ය වේ.** `/api/mcp/*` පෙරනිමියෙන් loopback වෙත පමණක් පිළිතුරු සපයයි. වෙනත් host එකකින් යවන විට, සියලු tools සඳහා `manage` හෝ `admin` සහිත key එකක්, නැතහොත් ඔබට අවශ්ය tools හි scopes සමඟ `mcp:connect` සහිත key එකක් යවන්න. `manage`/`admin` නොමැති keys සඳහා tool scopes සෑම විටම බලාත්මක වේ.

```bash
# MCP හරහා Claude Code වෙත OmniRoute මෙවලම් කට්ටලය ලබා දෙන්න:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP සේවාදායකය](docs/frameworks/MCP-SERVER.md) · [A2A සේවාදායකය](docs/frameworks/A2A-SERVER.md) · [Agent ප්රොටෝකෝල](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Route guard ස්තර](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## ටෝකන 15–95% දක්වා ඉතිරි කරන්න — ස්වයංක්රීයව

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### මෙය ක්රියා කරන ආකාරය — pipeline, architecture සහ ඉතිරි කිරීමේ ගණිතය

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute compression pipeline: උපමාත්මක 10,000-token client request එකක් composable engines 13ක් — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra සහ OmniGlyph — හරහා ගමන් කර, ලේඛනගත කළ stacked උදාහරණයේදී ටෝකන 1,080ක් පමණක් සමඟ provider වෙත ළඟා විය හැක. Structured content preservation guards සහ එක් එක් පියවරේ fidelity gates මගින් ආරක්ෂා කෙරේ; explicit lossy හෝ experimental modes මඟින් සුදුසු content පරිවර්තනය කළ හැක." />

Default stacked combo එක `RTK → Caveman` ධාවනය කරයි. දෙකම එකම tool/context payload මත ක්රියා කරන විට, ඉතිරි කිරීම් සංයුක්ත වේ:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Code blocks, URLs, JSON සහ structured data preservation engine මගින් **සෑම විටම ආරක්ෂා කෙරේ**.

> **ටෝකන කිහිපයකින් කාර්යය කළ හැකි විට ටෝකන බොහෝමයක් භාවිත කරන්නේ ඇයි?** සෑම request එකක්ම **විනිවිද පෙනෙන ලෙස** — client වෙනස්කම් කිසිවක් නොමැතිව — OmniRoute හි compression pipeline හරහා ගමන් කරයි. දැන් එය අනුපිළිවෙළින් ධාවනය වන සහ එක් එක් routing combo අනුව මිශ්ර කර ගැළපිය හැකි **සංයුක්ත engines 13ක stack එකකි** — [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) සහ [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) හි අදහස් මත ගොඩනගා ඇත.

<a id="engine-stack"></a>

### engine 13ක stack එක

Engines pipeline අනුපිළිවෙළට ධාවනය වේ; එක් එක් engine එක combo එකකට අනුව ස්වාධීනව toggle කර configure කළ හැක:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">එය කරන දේ</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">turn අතර නැවත නැවත පෙනෙන content ඉවත් කරයි (content-addressed, cross-turn)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">විශාල blocks retrieve markers පිටුපස archive කර, අවශ්ය විට ලබා ගනී</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Whitespace + image-URL trimming (latency-light baseline)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Smart tool-result filtering, dedup සහ truncation (command-aware)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">shell/patch/search/build outputs සඳහා lossless-first JSON + සීමා කළ diagnostic compression (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">vendored <b>GCF</b> codec එකක් හරහා JSON arrays හි lossless tabular compaction (~30%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">අවසන් user query එකට සාපේක්ෂව extractive sentence scoring</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Rule-based prose compression (output මත ~65–75%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">පැරණි turns සඳහා summarization + progressive aging</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX හරහා ML semantic pruning — code-safe, async</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">විකල්ප small-model (SLM) tier එකක් සහිත heuristic token pruning</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">direct Anthropic wire මත මිනුම් කළ Claude Fable 5 සඳහා experimental context-as-image encoding; GPT 5.6 transformers provider receipts ලැබෙන තෙක් fail-closed ලෙස පවතී. Compression profiles හතරක් (aggressive default, balanced, coding-safe, passthrough) (වඩාත් aggressive; opt-in)</td></tr>
</table>

Code blocks, URLs සහ structured data **සෑම විටම byte-perfect ලෙස සංරක්ෂණය කෙරේ**. **එක් ක්ලික් කිරීමකින් presets** engines ඒකාබද්ධ කරයි:

<table>
  <tr><th align="left">Mode</th><th align="left">ඉතිරි කිරීම</th><th align="left"><img width="2000" height="0" alt=""> වඩාත් සුදුසු</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">සෑම විටම ක්රියාත්මක ආරක්ෂිත default එක</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">දෛනික coding</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">දිගු tool-heavy sessions</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">උපරිම ඉතිරි කිරීම</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell/test/build/git output</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">මිශ්ර prompts + tool logs</td></tr>
</table>

**සැබෑ උදාහරණය — Standard mode:**

> **පෙර (ටෝකන 69):** _"ඔබේ React component එක නැවත render වන්නේ, එක් එක් render cycle එකකදී නව object reference එකක් සාදන නිසා විය හැක. Inline object එකක් prop එකක් ලෙස යවන විට, React හි shallow comparison එක එය සෑම අවස්ථාවකම වෙනස් object එකක් ලෙස දකින අතර, එය re-render එකක් trigger කරයි. Object එක memoize කිරීමට useMemo භාවිත කරන ලෙස මම නිර්දේශ කරමි."_
>
> **පසු (ටෝකන 19):** _"සෑම render එකකදීම නව object ref එකක්. Inline object prop = නව ref = re-render. useMemo තුළ wrap කරන්න."_
>
> **එකම පිළිතුර. ටෝකන 72%ක් අඩුයි. නිරවද්යතාවේ කිසිදු අලාභයක් නැත.** ✅

**PT-BR උදාහරණය — [Troglodita](https://github.com/leninejunior/troglodita) mode:**

> **පෙර (ටෝකන 42):** _"ගැටලුව වන්නේ සෑම rendering cycle එකකදීම නව object reference එකක් නිර්මාණය වන නිසා component එක නැවත render වීමයි. `useMemo` භාවිතා කිරීම මම නිර්දේශ කරමි."_
>
> **පසු (ටෝකන 12):** _"නැවත render: සෑම cycle එකකදීම නව ref එකක් (inline object එක නැවත නිර්මාණය වේ). `useMemo` භාවිතා කරන්න."_
>
> **එකම පිළිතුර. ටෝකන ~70% කින් අඩුයි. තාක්ෂණික නිරවද්යතාව නොවෙනස්ව පවතී.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### එන්ජින්වලින් ඔබ්බට — ප්රතිදාන ශෛලීන්, අනුවර්තී ඩයල් සහ එක් එක් ඉල්ලීම සඳහා පාලනය

පිළිතුරේ ආකෘතිය සකසන්න, model එකේ context window එක ඉලක්ක කරන්න, නැතහොත් එක් එක් ඉල්ලීම සඳහා compression සැලැස්මක් තෝරන්න.

#### ප්රතිදාන ශෛලීන්

| ශෛලිය                        | <img width="2000" height="0" alt=""> එය කරන දේ                               |
| --------------------------- | ---------------------------------------------------------------------------- |
| සංක්ෂිප්ත ගද්ය                  | තාක්ෂණික විස්තර රඳවා ගනිමින් අනවශ්ය පිරවුම් සහ අතිශය සුපරීක්ෂාකාරී වාක්ය අඩු කරයි.              |
| අඩු code                     | ක්රියාකරන අවම වෙනස ඉල්ලා සිටින අතර පවතින code නැවත භාවිතා කරයි.                      |
| Ponytail (අලස senior dev)   | නැවත භාවිතා කිරීමට හෝ ඉවත් කිරීමට හැකි දේ පරීක්ෂා කර, මූලික හේතුව නිවැරදි කරන ලෙස ඉල්ලා සිටී. |
| මට ADHD ඇත (ක්රියාමාර්ගය පළමුව) | ක්රියාමාර්ගයෙන් ආරම්භ කර, පියවර අංකනය කර, එක් නිශ්චිත මීළඟ පියවරකින් අවසන් කරයි.             |
| සංක්ෂිප්ත CJK (文言)           | සංක්ෂිප්ත සම්භාව්ය චීන භාෂාව භාවිතා කරයි. `zh` සඳහා ලබා ගත හැක.                      |

සෑම ශෛලියකටම `lite`, `full` සහ `ultra` තීව්රතා ඇත. ප්රතිදාන ශෛලි registry එකට entry එකක් එක් කර ශෛලියක් එක් කරන්න.

#### අනුවර්තී context budget

| සැකසුම  | විකල්ප                                                                                                                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Policy | `reserve-output` (පෙරනිමිය) පිළිතුර සහ ආරක්ෂිත අමතර ඉඩක් සඳහා ඉඩ වෙන් කරයි. `percentage` context window එකේ කොටසක් භාවිතා කරයි. `absolute` ස්ථාවර token ඉලක්කයක් සකසයි.                                          |
| Mode   | `floor` මඟින් context window එකට ගැළපෙන ලෙස තෝරාගත් plan එක ඉහළ මට්ටමකට ගෙන යා හැක. `replace-autotrigger` ස්වයංක්රීය ඉහළ නැංවීම සඳහා budget එක භාවිතා කරයි. `off` token-threshold auto-trigger එක තබා ගනී. |

#### Compression තීරණය කරන ස්ථානය

| අනුපිළිවෙළ | <img width="2000" height="0" alt=""> මූලාශ්රය             |
| ------- | ------------------------------------------------------- |
| 1       | හඳුනාගත් `x-omniroute-compression` request header         |
| 2       | Routing combo override                                  |
| 3       | සක්රිය නම් කළ profile                                      |
| 4       | Adaptive context budget හෝ token-threshold auto-trigger |
| 5       | Compression panel default                               |
| 6       | කිසිදු plan එකක් අදාළ නොවන විට Off                           |

ගෝලීය compression switch එකට මෙම වගුවට වඩා ප්රමුඛත්වය ඇත. `X-OmniRoute-Compression` response header එක `<mode>; source=<source>` වාර්තා කරයි.

[Compression මාර්ගෝපදේශය](docs/compression/COMPRESSION_GUIDE.md) · [RTK compression](docs/compression/RTK_COMPRESSION.md) · [Compression engines](docs/compression/COMPRESSION_ENGINES.md)

Opt-in eval harness එක (`npm run eval:compression`) ස්ථාවර corpus එකක් මත response fidelity සහ token savings සංසන්දනය කරයි.

<br/>

<a id="quick-start"></a>

# ඉක්මන් ආරම්භය

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute ඉක්මන් ආරම්භය පියවර හයකින්. 22.x හි Node.js 22.22.2 හෝ පසුව, නැතහොත් 24.x, 25.x හෝ 26.x සඳහා node --version සමඟ පරීක්ෂා කරන්න. npm install -g omniroute ධාවනය කර, පසුව omniroute ධාවනය කරන්න. http://localhost:20128 හි dashboard එක විවෘත කර, password එකක් සකසා provider එකක් සම්බන්ධ කරන්න. API Keys තුළ OmniRoute key එකක් සාදා, එය පෙන්වූ විට සුරකින්න. model auto සමඟ /v1/chat/completions වෙත POST එකක් යවන්න. GET /v1/models මඟින් ඔබේ key එකට ළඟා විය හැකි දේ ලැයිස්තුගත කරයි. ඔබේ coding tool එක සම්බන්ධ කිරීමට omniroute configure codex හෝ omniroute run claude --model auto ධාවනය කරන්න.">

<sub><a href="../../../package.json">package.json</a> හි <code>engines.node</code> වෙතින් Node.js පරාසය. Dashboard password එකක් නොමැති නම් setup අතරතුර providers එක් කළ නොහැක. Tool setup අතින්: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI Integrations</a>.</sub>

**පළමු ඉල්ලීම**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**ඔබේ key එකට ළඟා විය හැකි models පරීක්ෂා කරන්න**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Tool සැකසුම් අතින්**

```txt
Base URL: http://localhost:20128/v1
API Key:  [Dashboard → API Keys වෙතින් ලබාගත් key එක]
Model:    auto            (සුදුසු connections අතර routing කරයි — හෝ provider/model තෝරන්න)
```

> [!IMPORTANT]
> **Provider එකක් තෝරා ගැනීම.** ඔබේ භාවිත අවශ්යතාවට ගැළපෙන වත්මන් කොන්දේසි සහ quota සහිත එකක් තෝරන්න. Free tiers සඳහා signup, approval හෝ payment method එකක් අවශ්ය විය හැක. [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md) බලන්න; keyless availability සහතික කර නොමැති අතර `tos: avoid` ලෙස සලකුණු කළ providers පෙරනිමියෙන් `auto` වෙතින් බැහැර කර ඇත.

> [!TIP]
> **ස්ථාපන අනතුරු ඇඟවීම්.** `npm warn ERESOLVE` සහ peer-dependency අනතුරු ඇඟවීම් [හානිකර නොවේ](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **ජීවනචක්ර hooks අවහිර කර ස්ථාපනය කරන්න.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm පාරිභෝගික ගස SQLite prebuild, වේදිකාවට-විශේෂිත wreq binding සහ විකල්ප ONNX CPU runtime සපයයි. ඔබ දැනටමත් CLI අක්තපත්ර පද්ධති keychain තුළ ගබඩා කරන්නේ නම්, එම binding එක පැහැදිලිව සූදානම් කිරීමට `omniroute runtime repair --keytar` ධාවනය කරන්න. [npm ස්ථාපන දෝෂ නිරාකරණය](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) බලන්න.
>
> **Gemini Web සහ අනෙකුත් web-cookie සපයන්නන්.** npm පැකේජයට Playwright ඇතුළත් වන නමුත් එහි Chromium binary ඇතුළත් නොවේ. පළමු web-provider ඉල්ලීම කිරීමට පෙර [Playwright Chromium සැකසුම](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) සටහන බලන්න.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>වෙනත් ස්ථාපන ක්රම</b><br/>
      Docker, මූලාශ්ර කේතය, pnpm, Arch Linux සහ desktop යෙදුම.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">සැකසුම් මාර්ගෝපදේශය → ස්ථාපන ක්රම</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker මාර්ගෝපදේශය</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>යමක් ක්රියා නොකරන්නේද?</b><br/>
      <code>omniroute doctor</code> දත්ත සමුදාය සහ සේවාදායකයේ health endpoint පරීක්ෂා කරයි.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">දෝෂ නිරාකරණය</a></sub>
    </td>
  </tr>
</table>

**අභිරුචි headers යැවිය නොහැකි clients**

OmniRoute ටෝකන සහිත අනුකූලතා aliases ද සපයයි:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

මේවා භාවිත කරන්නෙ `Authorization: Bearer ...` එක් කළ නොහැකි clients සඳහා පමණි. Header authentication තවදුරටත් නිර්දේශිත ක්රමයයි.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## තවත් ස්ථාපන ක්රම — Docker, මූලාශ්ර කේතය, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` ඉහළම **ප්රකාශිත** ස්ථාවර SemVer අනුව යාවත්කාලීන වේ. එය git `main` අනුගමනය නොකරයි. GitOps සඳහා `:X.Y.Z` නිශ්චිතව යොදන්න. [Docker නිකුතු නාලිකා](docs/guides/DOCKER_GUIDE.md#release-channels) බලන්න. රූපය **`OMNIROUTE_MEMORY_MB=1024`** අගයට සකසා ඇත. එය dashboard සහ සැහැල්ලු chat සඳහා ප්රමාණවත් වේ. **කේතීකරණ agents** (Claude Code, Codex, Grok, … වෙතින් `POST /v1/responses`) සඳහා වඩා විශාල V8 heap එකක් අවශ්ය වේ; එසේ නොමැතිනම් දිගු context දෙකක් එකිනෙක අතිච්ඡාදනය වන විට ~12 GiB දී process `FATAL ERROR` වේ. native buffers V8 වලින් පිටත පවතින බැවින්, container එක heap එකට වඩා විශාල ලෙස සකසන්න:

| <img width="2000" height="0" alt=""> කාර්යභාරය | Heap (`-e OMNIROUTE_MEMORY_MB`) | Container (`--memory`) |
| --------------------------------------------- | ------------------------------- | ---------------------- |
| Dashboard / සැහැල්ලු chat                       | `1024` (රූපයේ පෙරනිමිය)            | ≥2 g                   |
| එක් කේතීකරණ agent                               | `8192`                          | ≥10 g                  |
| එකවර දිගු `/v1/responses` දෙකක්                  | `10240`–`12288`                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

සම්පූර්ණ වගුව: [Docker මාර්ගෝපදේශය — ධාවන කාලයේ RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **පූර්ව-නිකුතු Docker නාලිකාව:** `diegosouzapw/omniroute:next` සහ
> `diegosouzapw/omniroute:next-web` වත්මන් පෙරනිමි `release/v*`
> branch එක අනුගමනය කරයි. මෙම වෙනස් කළ හැකි tags නිකුත් නොකළ දෝෂ නිවැරදි කිරීම් පරීක්ෂා කිරීම සඳහා පමණක් වන අතර
> **නිෂ්පාදන භාවිතය සඳහා සහාය නොදක්වයි**. [Docker නිකුතු නාලිකා](docs/guides/DOCKER_GUIDE.md#release-channels) බලන්න.

**🥟 Bun**

Bun runtime හඳුනාගැනීම හරහා සම්මත `bun install` සහ ගෝලීය ස්ථාපනය (`bun install -g omniroute`) සඳහා සහාය දක්වයි:

- **ඇතුළත් `bun:sqlite`**: Bun යටතේ ධාවනය වන විට OmniRoute Bun හි ඇතුළත් `bun:sqlite` driver එක භාවිත කරයි; Node.js මත `better-sqlite3` වෙත හෝ `sql.js` වෙත fallback වේ.
- **dev තුළ ස්වයංක්රීය Webpack bundler තේරීම**: සංවර්ධනයේදී (`bun run dev`) Bun ස්වයංක්රීයව හඳුනාගෙන native V8 binding නොගැළපීම් වැළැක්වීම සඳහා Turbopack අක්රිය කර Webpack භාවිත කරයි. නිෂ්පාදන builds (`bun run build`) Node මත මෙන්ම `OMNIROUTE_USE_TURBOPACK` නිවැරදිව අනුගමනය කරයි: පෙරනිමියෙන් Turbopack, Webpack සමඟ build කිරීමට `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` එය `--build-arg` ලෙස නිරාවරණය කරයි).
- **Bun සඳහා වෙන් කළ Dockerfile**: native Bun නිෂ්පාදන deployments සඳහා බහු-අදියර `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Bun සමඟ ස්ථාපනය කර ධාවනය කරන්න
bun install
bun run dev
```

**🛠️ මූලාශ්ර කේතයෙන්**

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
# Nix flakes භාවිතයෙන්
nix develop
npm run dev

# නැතහොත් devbox භාවිතයෙන්
devbox run npm run dev
```

📖 [Docker මාර්ගෝපදේශය](docs/guides/DOCKER_GUIDE.md) — Compose profiles, Caddy HTTPS, Cloudflare tunnels.

**🦭 Podman**

```bash
# 1. bind-mounted data directory එක සූදානම් කරන්න
mkdir -p data

# 2. Linux + දේශීය rootless Podman සඳහා පමණි (remote Podman Machine client එකක් කිසිවිටෙක භාවිත නොකරන්න):
podman unshare chown 1000:1000 ./data

# 3. runtime hint එක සකසා, දේශීය Compose image එක build කර ආරම්භ කරන්න
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS හෝ Windows මත Podman remote Podman Machine එකක් භාවිත කරයි: `podman unshare` මඟහැර
[topology-විශේෂිත data directory මාර්ගෝපදේශය](../../../contrib/podman/README.md#data-directory-permissions-by-topology) අනුගමනය කරන්න.

📖 [Podman මාර්ගෝපදේශය](../../../contrib/podman/README.md) — Compose builds, Podman Machine සහ
Linux/systemd Quadlet සැකසුම.

**දේශීය සංවර්ධනය**

මූලාශ්ර checkout එක තුළ `npm ci` ධාවනය කර පසුව `npm run setup:dev` ධාවනය කරන්න. setup command එක
සමාලෝචනය කළ dev tooling සූදානම් කරයි, native dependencies පරීක්ෂා කරයි, `.env` නිර්මාණය කර හෝ යාවත්කාලීන කරයි,
සහ Husky hooks ස්ථාපනය කරයි. `npm run dev` සමඟ app එක ආරම්භ කරන්න.

dashboard නොමැති, headless runtime එකක් සඳහා ඉහත Docker `base` profile එක හෝ
[Termux මාර්ගෝපදේශය](docs/guides/TERMUX_GUIDE.md) භාවිත කරන්න. CLI සහ web dashboard එක
එකම port එකක එකම process එකෙන් සේවා සපයන බැවින්, අද වෙනම CLI-only package එකක් නොමැත.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute ක්රියාත්මක වන අයුරු

<a id="video-guides"></a>

## වීඩියෝ මාර්ගෝපදේශ

ප්රජාවේ නිර්මාපකයන් OmniRoute පිළිබඳ වීඩියෝ දහස් ගණනක් ප්රකාශයට පත් කර ඇත. ඔබට අවශ්ය දේට ගැළපෙන ලැයිස්තුව භාවිත කරන්න.

### කෙනෙකු එය සකසන ආකාරය නැරඹීමට අවශ්ය නම්

මෑත පියවරෙන්-පියවර මාර්ගෝපදේශ. සෑම සබැඳියක්ම 2026-11-16 දින YouTube හි oEmbed endpoint සමඟ පරීක්ෂා කරන ලදී.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| නිර්මාපකයා                                                          | ආවරණය කරන දේ                                                      | ප්රකාශිත දිනය | snapshot අවස්ථාවේ නැරඹීම් |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ---------- | ---------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code සඳහා නොමිලේ LLM APIs සමඟ OmniRoute ස්ථාපනය කර වින්යාස කිරීම | 2026-11-04 |                 55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT සහ Gemini OmniRoute වෙත සම්බන්ධ කිරීම                     | 2026-10-23 |                  1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute හරහා Hermes Agent ධාවනය කිරීම (අරාබි භාෂාවෙන්)              | 2026-11-05 |                 12,711 |

### වැඩිම නැරඹීම් සහිත වීඩියෝ අවශ්ය නම්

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

|   # | <img width="2000" height="0" alt=""> නිර්මාතෘ                                      | වේදිකාව         | ප්රකාශිත දිනය | දන්නා නැරඹීම් |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ---------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |  3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |  1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |  1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |    785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |    692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |    685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |    620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |    610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |    547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |    426,596 |

නිර්මාතෘවරුන්ගේ මාතෘකා සහ සිරස්තල ඔවුන්ගේම ඒවා වේ. සමහරක් OmniRoute සහතික කරන ප්රමාණයට වඩා වැඩි දේ පොරොන්දු වෙති; ඔබට සැබවින්ම ලැබෙන්නේ සැපයුම්කරුගේ සීමාවන් සහ කොන්දේසි අනුවය.

### ඔබට සංඛ්යා අවශ්ය නම්

| <img width="2000" height="0" alt=""> වේදිකාව |      වීඩියෝ |     දන්නා නැරඹීම් |
| ------------------------------------------- | --------: | -------------: |
| YouTube                                     |     2,547 |     17,527,377 |
| Instagram                                   |       680 |     18,210,203 |
| TikTok                                      |       838 |     13,668,846 |
| **එකතුව**                                    | **4,065** | **49,406,426** |

2026-12-23 දින තත්ත්ව සටහන: **අද්විතීය වීඩියෝ 4,065ක්** (YouTube 2,547 · TikTok 838 · Instagram 680), **දන්නා නැරඹීම් 49,406,426ක්**, **නාලිකා සහ පැතිකඩ 2,505ක්**. අනුපිටපත් canonical URL අනුව ඒකාබද්ධ කර, ඉහළම ගණන තබා ඇත; තවමත් නැරඹීම් ගණනක් නොමැති වීඩියෝ ගණනය නොකෙරේ. එකතු කිරීමේ වේලාවන් වේදිකාව අනුව වෙනස් වේ.

### ඔබ වීඩියෝවක් සාදා ඇත්නම්

**OmniRoute පිළිබඳ වීඩියෝවක් සාදා තිබේද?** සබැඳිය සමඟ [issue එකක්](https://github.com/cheaper-inference/OmniRoute/issues/new) හෝ [සාකච්ඡාවක්](https://github.com/cheaper-inference/OmniRoute/discussions) විවෘත කරන්න, එවිට අපි එය මෙහි එක් කරන්නෙමු.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# ප්රජාව සහ උපකාර

> සියල්ල එකම ස්ථානයක — නඩත්තුකරු අනුගමනය කරන්න, ප්රජාව සමඟ කතාබස් කරන්න, නැතහොත් issue එකක් විවෘත කරන්න.

| නාලිකාව                                     | කොතැනද / කෙසේද                                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — නඩත්තුකරු අනුගමනය කරන්න       | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                               |
| 🐙 **GitHub** — නිකුතු සහ ඉඟි සඳහා අනුගමනය කරන්න | [@diegosouzapw](https://github.com/diegosouzapw)                                                                        |
| 💬 **Discord**                             | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                  |
| ✈️ **Telegram**                            | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                  |
| 🟢 **WhatsApp — 🌍 ගෝලීය**                  | [කණ්ඩායමට එක්වන්න](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                        |
| 🟢 **WhatsApp — 🇧🇷 බ්රසීලය**                 | [කණ්ඩායමට ඇතුළු වන්න](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                      |
| 🌍 **වෙබ් අඩවිය**                            | [omniroute.online](https://omniroute.online)                                                                            |
| 🌍 **🌍StHub OmniRoute ප්රජාව (නොමිලේ)**     | [portal sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                   |
| 📦 **මූලාශ්ර කේතය**                          | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                |
| 🐛 **දෝෂයක් වාර්තා කරන්න**                    | [issue එකක් විවෘත කරන්න](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` ප්රතිදානය අමුණන්න      |
| 🤝 **දායක වන්න**                            | [CONTRIBUTING.md](CONTRIBUTING.md) · [ශාඛාකරණ සහ නිකුතු ආකෘතිය](docs/ops/BRANCHING_MODEL.md) · `good first issue` එකක් තෝරන්න |
| 💚 **ව්යාපෘතියට සහාය වන්න**                   | [සහාය දැක්වීමට ක්රම ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                  |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## තාක්ෂණික ස්ටැක්

`release/v3.8.56` මත [`package.json`](../../../package.json) හි ප්රකාශ කර ඇති පරිදි OmniRoute ගොඩනගා ඇති තාක්ෂණ.

<table>
  <tr><th align="left">ස්තරය</th><th align="left">තාක්ෂණය</th></tr>
  <tr><td nowrap><b>ධාවන පරිසරය</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x, 22.22.2 සිට; සහ 24.x සිට 26.x දක්වා). Bun 1.4.5 භාවිත වන්නේ build scripts කිහිපයක් ධාවනය කිරීමට සහ හැකි උපරිම ගැළපුම් මාර්ගයක් සඳහා පමණි; එය සහාය දක්වන ධාවන පරිසරයක් නොවේ</td></tr>
  <tr><td nowrap><b>භාෂාව</b></td><td>යෙදුම සහ streaming engine සඳහා TypeScript 6 (<code>src/</code> සහ <code>open-sse/</code>); <code>omniroute</code> CLI එක <code>bin/</code> තුළ ES-module JavaScript වේ</td></tr>
  <tr><td nowrap><b>රාමුව</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, vendored Keak CI UI Kit (<code>packages/ui-kit</code>) සමඟ</td></tr>
  <tr><td nowrap><b>දත්ත සමුදාය</b></td><td>better-sqlite3 හරහා WAL journaling සහිත SQLite, driver fallback chain එකක් සමඟ — <code>src/lib/db/</code> හි modules 213ක්, migrations 281ක්</td></tr>
  <tr><td nowrap><b>මතකය</b></td><td>SQLite FTS5 full-text search + typed decay සහිත int8-quantized vector embeddings; විකල්ප Qdrant</td></tr>
  <tr><td nowrap><b>ස්කීමා</b></td><td>Zod 4 — API contracts සහ MCP tool input/output validation</td></tr>
  <tr><td nowrap><b>ප්රොටොකෝල</b></td><td>MCP (stdio / SSE / Streamable HTTP, tools 129ක්) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 client compatibility සමඟ</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + WebSocket bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>සම්පීඩනය</b></td><td>RTK, Caveman, LLMLingua-2 (පෙරනිමියෙන් ONNX, TinyBERT), headroom සහ OmniGlyph ඇතුළුව built-in engines 15ක්</td></tr>
  <tr><td nowrap><b>සත්යාපනය සහ ආරක්ෂාව</b></td><td>OAuth 2.0 (PKCE) + JWT + API keys + MCP scoped auth · විකල්ප Entra ID, OIDC සහ TOTP sign-in · විවේකයේදී AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>රහසිගතභාවය</b></td><td>wreq-js — JA3 / JA4 TLS fingerprint impersonation, මට්ටම් 3ක proxy</td></tr>
  <tr><td nowrap><b>ප්රතිරෝධී හැකියාව</b></td><td>Provider circuit breaker, connection cooldown, model lockout, exponential backoff, adaptive admission</td></tr>
  <tr><td nowrap><b>ලොග්කරණය</b></td><td>pino — request context සහිත ව්යුහගත JSON logs</td></tr>
  <tr><td nowrap><b>පරීක්ෂණ</b></td><td>Node.js test runner + Vitest + Playwright — <code>tests/</code> යටතේ test files 9,500කට වැඩි ප්රමාණයක් (unit, integration, E2E, security, ecosystem)</td></tr>
  <tr><td nowrap><b>වේදිකා</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) හරහා npm publish සහ release අවස්ථාවේ Docker Hub images</td></tr>
  <tr><td nowrap><b>සබැඳි</b></td><td><a href="https://omniroute.online">වෙබ් අඩවිය</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## ලේඛනගත කිරීම

පරිවර්තනවලින් බැහැර [`docs/`](docs/) තුළ ඇති සෑම Markdown ගොනුවක්ම පහතින් සබැඳි කර ඇත. එමෙන්ම repository හි වෙනත් ස්ථානවල ඇති ලේඛනද (contributing guide, changelog, package READMEs, OpenAPI ගොනුව) ඇතුළත් කර ඇත. සෙවිය හැකි දර්ශකය [`docs/README.md`](../../README.md) වේ. භාෂා 66කට පරිවර්තන [`docs/i18n/`](../README.md) තුළ ඇත.

| ඔබ…                                                  | <img width="2000" height="0" alt=""> පළමුව කියවන්න                 | ඉන්පසු පිරික්සන්න                   |
| ---------------------------------------------------- | --------------------------------------------------------------- | ----------------------------- |
| OmniRoute වෙත අලුතින් පැමිණි අයෙක් නම්                      | [ලේඛන දර්ශකය](../../README.md)                                   | [ලේඛන 13ක්](#docs-start)       |
| server එකක් යෙදවීම හෝ මෙහෙයවීම සිදු කරන්නේ නම්              | [Docker මාර්ගෝපදේශය](docs/guides/DOCKER_GUIDE.md)                | [ලේඛන 24ක්](#docs-deploy)      |
| requests route වන ආකාරය පාලනය කිරීමට අවශ්ය නම්           | [Auto-Combo එන්ජිම](docs/routing/AUTO-COMBO.md)                   | [ලේඛන 20ක්](#docs-routing)     |
| වියදම් සහ quota නිරීක්ෂණය කිරීමට අවශ්ය නම්                    | [වියදම් සහ Spend Tracking](docs/guides/COST_TRACKING.md)          | [ලේඛන 10ක්](#docs-usage)       |
| නිශ්චිත provider කෙනෙකුට සම්බන්ධ වන්නේ නම්                   | [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)      | [ලේඛන 33ක්](#docs-providers)   |
| tokens ඉතිරි කිරීමට හෝ context එක් කිරීමට අවශ්ය නම්           | [Compression මාර්ගෝපදේශය](docs/compression/COMPRESSION_GUIDE.md) | [ලේඛන 11ක්](#docs-compression) |
| coding tool එකක් හෝ omniroute CLI භාවිත කරන්නේ නම්       | [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)             | [ලේඛන 17ක්](#docs-cli)         |
| API එකට එරෙහිව ගොඩනඟන්නේ නම්                            | [API Reference](docs/reference/API_REFERENCE.md)                | [ලේඛන 17ක්](#docs-api)         |
| OmniRoute පුළුල් කිරීමට හෝ එහි traffic නිරීක්ෂණය කිරීමට අවශ්ය නම් | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)     | [ලේඛන 16ක්](#docs-extend)      |
| upstream traffic proxies හරහා route කරන්නේ නම්         | [Proxy මාර්ගෝපදේශය](docs/ops/PROXY_GUIDE.md)                     | [ලේඛන 6ක්](#docs-network)      |
| security සමාලෝචනය කරන්නේ නම්                           | [Security Policy](SECURITY.md)                                  | [ලේඛන 17ක්](#docs-security)    |
| code එක තේරුම් ගැනීමට අවශ්ය නම්                           | [Architecture](docs/architecture/ARCHITECTURE.md)               | [ලේඛන 10ක්](#docs-internals)   |
| දායක වීමට අවශ්ය නම්                                     | [Contributing](CONTRIBUTING.md)                                 | [ලේඛන 25ක්](#docs-project)     |
| asset සම්බන්ධ සටහන් සොයන්නේ නම්                           | [Flag icons](../../assets/flags/README.md)                      | [ලේඛනය 1ක්](#docs-records)     |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### ඔබ OmniRoute වෙත අලුතින් පැමිණි අයෙක් නම්

ස්ථාපනය කරන්න, පළමු provider කෙනෙකුට සම්බන්ධ වන්න සහ dashboard එක ඉගෙන ගන්න. විෂය: **ආරම්භ කිරීම**.

| ලේඛනය                                                             | <img width="2000" height="0" alt=""> එය පිළිතුරු දෙන්නේ කුමකටද                        | ගොනුව                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------ |
| [ලේඛන දර්ශකය](../../README.md)                                     | අරමුණ අනුව කාණ්ඩගත කළ සම්පූර්ණ ලේඛන කට්ටලයේ සැරිසැරිය හැකි දර්ශකය                          | `docs/README.md`                           |
| [ඉක්මන් ආරම්භක මාර්ගෝපදේශය](docs/getting-started/QUICK-START.md)      | ස්ථාපනය කිරීම, සුදුසු provider කෙනෙකු සම්බන්ධ කිරීම සහ ඔබේ IDE එක OmniRoute වෙත යොමු කිරීම    | `docs/getting-started/QUICK-START.md`      |
| [Providers මාර්ගෝපදේශය](docs/getting-started/PROVIDERS-GUIDE.md)   | provider කෙනෙකු යනු කුමක්ද සහ AI models OmniRoute වෙත සම්බන්ධ කරන්නේ කෙසේද             | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Free Tiers මාර්ගෝපදේශය](docs/getting-started/FREE-TIERS-GUIDE.md) | provider ගේ නොමිලේ ප්රවේශය ක්රියා කරන ආකාරය සහ එය වගකීමෙන් යුතුව ඒකාබද්ධ කරන ආකාරය       | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo මාර්ගෝපදේශය](docs/getting-started/AUTO-COMBO-GUIDE.md) | එක් එක් request එක සඳහා model එක තෝරා ගැනීමට OmniRoute වෙත ඉඩ දීම පිළිබඳ ආරම්භක හැඳින්වීම | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie Providers](docs/getting-started/WEB-COOKIE-GUIDE.md)  | API key එකක් වෙනුවට ඔබේ පවතින browser session එක හරහා AI service එකක් භාවිත කිරීම      | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Self-Host මාර්ගෝපදේශය](../../getting-started/SELF_HOST_GUIDE.md)  | Docker Compose සමඟ මිනිත්තු පහකින් self-hosted deployment එකක් සිදු කිරීම                  | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [පරිශීලක මාර්ගෝපදේශය](docs/guides/USER_GUIDE.md)                     | Providers, combos, CLI integration සහ deployment                                | `docs/guides/USER_GUIDE.md`                |
| [Setup මාර්ගෝපදේශය](docs/guides/SETUP_GUIDE.md)                    | සෑම ස්ථාපන ක්රමයක්ම, CLI tool configuration, MCP/A2A setup සහ timeout tuning       | `docs/guides/SETUP_GUIDE.md`               |
| [විශේෂාංග ගැලරිය](docs/guides/FEATURES.md)                          | dashboard හි සෑම කොටසක්ම දෘශ්යමය ලෙස පෙන්වන සංචාරයක්                                 | `docs/guides/FEATURES.md`                  |
| [Tiers](docs/guides/TIERS.md)                                     | routing සඳහා providers ආර්ථික tiers තුනකට කාණ්ඩගත කරන ආකාරය                         | `docs/guides/TIERS.md`                     |
| [දෝෂ නිරාකරණය](docs/guides/TROUBLESHOOTING.md)                     | ස්ථාපන අනතුරු ඇඟවීම් ඇතුළුව පොදු ගැටලු සහ ඒවාට විසඳුම්                                      | `docs/guides/TROUBLESHOOTING.md`           |
| [Uninstall මාර්ගෝපදේශය](docs/guides/UNINSTALL.md)                  | සෑම ස්ථාපන ක්රමයක් සඳහාම පිරිසිදු ඉවත් කිරීමක්                                             | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### ඔබ server එකක් යෙදවීම හෝ මෙහෙයවීම සිදු කරන්නේ නම්

OmniRoute ලැප්ටොප් එකක, VPS එකක, container platform එකක හෝ දුරකථනයක ධාවනය කර එය වින්යාස කරන්න. විෂය: **ස්ථාපනය, යෙදවීම සහ වින්යාස කිරීම**.

| <img width="2000" height="0" alt=""> ලේඛනය                       | එය පිළිතුරු සපයන්නේ කුමකටද                                                   | ගොනුව                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------- |
| [Docker මාර්ගෝපදේශය](docs/guides/DOCKER_GUIDE.md)                 | Docker ධාවනය, Compose profiles, Caddy HTTPS, tunnels සහ image tags     | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman මාර්ගෝපදේශය](../../../contrib/podman/README.md)           | Podman compose සහ Quadlet systemd ඒකාබද්ධ කිරීම, SELinux සටහන්             | `contrib/podman/README.md`                |
| [Headless Linux VPS bundle](../../../contrib/vps/README.md)      | desktop එක නොමැති Linux VPS එකක ප්රකාශිත server image එක ධාවනය කිරීම        | `contrib/vps/README.md`                   |
| [Windows උපකාරක මෙවලම්](../../../contrib/windows/README.md)       | Windows source checkout එකකින් OmniRoute ධාවනය කිරීමට double-click scripts | `contrib/windows/README.md`               |
| [VM යෙදවීම](docs/ops/VM_DEPLOYMENT_GUIDE.md)                      | VM + nginx + Cloudflare යෙදවීම, ආරම්භයේ සිට අවසානය දක්වා                   | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io යෙදවීම](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)              | ස්ථිර storage සමඟ Fly.io වෙත යෙදවීම                                       | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes යෙදවීම](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)     | k3s සහ k8s සඳහා Kustomize overlays, එමෙන්ම Helm chart එකක්               | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless මාදිලිය](../../guides/HEADLESS.md)                       | dashboard එක නොමැතිව `/v1/*` proxy එක පමණක් ධාවනය කිරීම                    | `docs/guides/HEADLESS.md`                 |
| [Electron Desktop මාර්ගෝපදේශය](docs/guides/ELECTRON_GUIDE.md)     | Windows, macOS සහ Linux සඳහා desktop app එක                            | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron app මූලාශ්රය](../../../electron/README.md)               | desktop wrapper එක ගොඩනඟා package කරන ආකාරය                            | `electron/README.md`                      |
| [Termux මාර්ගෝපදේශය](docs/guides/TERMUX_GUIDE.md)                 | Android මත OmniRoute headless server එකක් ලෙස ධාවනය කිරීම                 | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA මාර්ගෝපදේශය](docs/guides/PWA_GUIDE.md)                       | dashboard එක Progressive Web App එකක් ලෙස ස්ථාපනය කිරීම                    | `docs/guides/PWA_GUIDE.md`                |
| [Local Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)     | host එකේ Ollama ධාවනය වන අතරතුර Docker තුළ OmniRoute භාවිත කිරීම            | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)       | local provider එකක් ලෙස Docker Model Runner භාවිත කිරීම                    | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Browser-login container](../../../docker/vnc-browser/README.md) | අන්තර්ක්රියාකාරී web login එකක් අවශ්ය providers සඳහා වෙන් කළ browser එක        | `docker/vnc-browser/README.md`            |
| [දුරස්ථ මාදිලිය](docs/guides/REMOTE-MODE.md)                         | සීමා කළ tokens සමඟ ඔබේ ලැප්ටොප් CLI එකෙන් දුරස්ථ OmniRoute එකක් පාලනය කිරීම     | `docs/guides/REMOTE-MODE.md`              |
| [Tunnels මාර්ගෝපදේශය](docs/ops/TUNNELS_GUIDE.md)                  | tunnels හරහා local server එක public ලෙස නිරාවරණය කිරීම                    | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis නිෂ්පාදන වින්යාසය](docs/ops/REDIS_PRODUCTION_CONFIG.md)       | caches, affinity සහ multi-instance සැකසුම් සඳහා විකල්ප Redis භාවිතය         | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Database මාර්ගෝපදේශය](docs/ops/DATABASE_GUIDE.md)                | Schema, migrations සහ database මෙහෙයුම්                                  | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                     | ආරම්භයේදී SQLite driver එක resolve කරන ආකාරය                             | `docs/ops/SQLITE_RUNTIME.md`              |
| [Environment Variables](docs/reference/ENVIRONMENT.md)           | සෑම `.env` variable එකක්ම සහ එහි default අගය                             | `docs/reference/ENVIRONMENT.md`           |
| [Feature Flags](docs/reference/FEATURE_FLAGS.md)                 | Runtime toggles සහ ඒවා වෙනස් කරන ආකාරය                                  | `docs/reference/FEATURE_FLAGS.md`         |
| [Management Authentication](docs/guides/MANAGEMENT-AUTH.md)      | management routes authorize කළ හැකි credential පවුල් හතර                  | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n මාර්ගෝපදේශය](../../guides/I18N.md)                          | භාෂා 67කට සහාය, පරිවර්තන workflow සහ RTL                                 | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### ඔබට requests route කරන ආකාරය පාලනය කිරීමට අවශ්ය නම්

Combos, strategies, fallbacks සහ resilience mechanisms තුන. විෂය: **Routing, combos සහ resilience**.

| <img width="2000" height="0" alt=""> ලේඛනය                              | එය පිළිතුරු සපයන්නේ කුමකටද                                                 | ගොනුව                                            |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------- |
| [ස්වයං-Combo එන්ජිම](docs/routing/AUTO-COMBO.md)                           | ලකුණුකරණ සාධක, උපායමාර්ග, මාදිලි පැකේජ සහ ස්වයං-ප්රතිසාධනය                   | `docs/routing/AUTO-COMBO.md`                    |
| [දායකත්වය-ප්රමුඛ රවුටීකරණය](docs/routing/SUBSCRIPTION_LADDER.md)             | ගෙවීම් සහිත සම්බන්ධතා වලට පෙර සැලසුමට ඇතුළත් සම්බන්ධතා තෝරාගැනීම                | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                    | සත්යාපනය කළ හැකි ලෙස නොමිලේ නොවන ඕනෑම ඉලක්කයක් ප්රතික්ෂේප කිරීම                | `docs/routing/STRICT_ZERO_COST.md`              |
| [කෝටා බෙදාගැනීමේ එන්ජිම](docs/routing/QUOTA_SHARE.md)                      | හවුල් ගිණුමක කාලය මත පදනම් වූ කෝටාව යතුරු අතර බෙදාහැරීම                       | `docs/routing/QUOTA_SHARE.md`                   |
| [API-key සම්බන්ධතා මනාපය](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | එක් එක් ව්යාපෘතිය තමන්ගේම ප්රාථමික ගිණුමකට, fallback එකක් සහිතව රවුට් කිරීම         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [මාදිලි නිරාවරණ අවසර/ප්රතික්ෂේප ලැයිස්තුව](docs/routing/MODEL_EXPOSURE_LIST.md)  | `/v1/models` මඟින් ප්රචාරණය කරන මාදිලි තෝරා සකස් කිරීම                       | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [මාදිලි බුද්ධිමත්කරණය](../../routing/MODEL_INTELLIGENCE.md)                   | රවුටීකරණය සඳහා භාවිත කරන සමූහ මූලාශ්ර ELO ගුණාත්මක සංඥාව                     | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [තර්කන රවුටීකරණය](docs/routing/REASONING_ROUTING.md)                       | තර්කන අවශ්යතා අනුව රවුට් කරන නීති                                           | `docs/routing/REASONING_ROUTING.md`             |
| [තර්කන නැවත ධාවනය](docs/routing/REASONING_REPLAY.md)                     | පසු විපරම් වාරවලදී එය අවශ්ය කරන සැපයුම්කරුවන් වෙත තර්කන අන්තර්ගතය නැවත ධාවනය කිරීම | `docs/routing/REASONING_REPLAY.md`              |
| [නිර්ණායක රවුටීකරණය](../../routing/DETERMINISTIC_ROUTING.md)                | self-hosted ප්රවේශය සඳහා නිර්ණායක උපායමාර්ග                              | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Self-hosted OpenAI ප්රවේශය](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)  | `/v1/chat/completions` ඔබේම OpenAI-අනුකූල සේවාදායක වෙත රවුට් කිරීම         | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [වලංගු හිස් වාර](../../routing/EMPTY_TURNS.md)                             | දෘශ්යමාන පෙළ නොමැති සහායක වාර සංරක්ෂණය කරන ආකාරය                        | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaos Mode](docs/guides/CHAOS-MODE.md)                                 | එක් කාර්යයක් සැපයුම්කරුවන් කිහිපදෙනෙකු වෙත එකවර යැවීම                           | `docs/guides/CHAOS-MODE.md`                     |
| [සිතීමේ අයවැය](docs/guides/THINKING_BUDGET.md)                            | සැපයුම්කරුවන් වෙත යන අතරතුර සේවාදායකයාගේ සිතීමේ සහ තර්කන පරාමිතීන් නැවත ලිවීම     | `docs/guides/THINKING_BUDGET.md`                |
| [ප්රතිරෝධශීලීතා මාර්ගෝපදේශය](docs/architecture/RESILIENCE_GUIDE.md)          | පරිපථ බිඳීමේකය, සම්බන්ධතා සිසිල් කිරීම සහ මාදිලි අගුළු දැමීම                        | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [අනුවර්තන රවුටීකරණය](docs/architecture/ADAPTIVE_ROUTING.md)                 | රවුටීකරණ සිදුවීම්, ගුණාත්මක ප්රතිපෝෂණ සහ පැහැදිලි කළ හැකියාව                      | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [ඇතුළත් කිරීමේ මංතීරු](docs/architecture/admission-lanes.md)                  | මංතීරු පද්ධති දෙක, එක් එක් පද්ධතියට අදාළ දොරටු සහ ඒවා වාර්තා කරන ස්ථාන          | `docs/architecture/admission-lanes.md`          |
| [රවුටීකරණ ප්රතිපත්තිය](docs/OMNIROUTE_ROUTING_POLICY.md)                      | වෙන්කිරීම, සෞඛ්යය, කෝටාව සහ ප්රමාද නීති යෙදෙන අනුපිළිවෙළ                       | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [සැපයුම්කරු අසාර්ථක වීමේදී මාරුවීම](docs/OMNIROUTE_PROVIDER_FAILOVER.md)        | නැවත උත්සාහ කිරීමේ තීරණවලට පෙර අසාර්ථක වීම් වර්ගීකරණය කරන ආකාරය               | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [වෙන්කිරීම් භාරදීම](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                    | වෙන්කිරීම සහ සැපයුම්කරුගේ කෝටාව අතර වෙනස                                   | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### වියදම් සහ කෝටාව නිරීක්ෂණය කිරීමට ඔබට අවශ්ය නම්

වියදම් ඇස්තමේන්තු කිරීම, කෝටා නිරීක්ෂණය, කණ්ඩායම් අයවැය සහ නොමිලේ ස්ථර දත්ත. විෂය: **භාවිතය, කෝටාව සහ වියදම**.

| <img width="2000" height="0" alt=""> ලේඛනය                          | එය පිළිතුරු සපයන්නේ කුමක් සඳහාද                                            | ගොනුව                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------ |
| [පිරිවැය සහ වියදම් ලුහුබැඳීම](docs/guides/COST_TRACKING.md)                | ඉල්ලීම් පිරිවැය ඇස්තමේන්තු කර, වාර්තා කර සහ ඉදිරිපත් කරන ආකාරය                  | `docs/guides/COST_TRACKING.md`             |
| [භාවිතය, කෝටාව සහ වියදම්](docs/guides/USAGE_QUOTA_GUIDE.md)            | භාවිත විශ්ලේෂණ, කෝටා කාඩ්පත් සහ එක් යතුරකට අදාළ සීමා                        | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [කණ්ඩායම් පිරිවැය මධ්යස්ථාන](../../guides/TEAM_COST_CENTERS.md)           | හවුල් අයවැය සහිත එක් බිල්පත් හිමිකරුවෙකු යටතේ යතුරු සමූහගත කිරීම                    | `docs/guides/TEAM_COST_CENTERS.md`         |
| [යතුරු සැකිලි](../../guides/KEY-TEMPLATES.md)                           | නැවත භාවිත කළ හැකි, රහස්ය තොරතුරු රහිත API යතුරු සැකසුම් ස්නැප්ෂොට්              | `docs/guides/KEY-TEMPLATES.md`             |
| [කැෂ් කළ ආදාන වාර්තාකරණය](../../ops/CACHED_INPUT_REPORTING.md)        | කැෂ් කියවීම් ටෝකන විශ්ලේෂණවල පෙන්වන ආකාරය                                  | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [කෝටා ටෙලිමෙට්රිය](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                  | සැපයුම්කරුගේ කෝටා ටෙලිමෙට්රිය සහ ගිණුම්කරණය අතර වෙනස                         | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [නොමිලේ ස්ථර සහ නොමිලේ ටෝකන අයවැය](docs/reference/FREE_TIERS.md)       | ප්රකාශිත කෝටාවක් සහිත සංචිත 34ක් සහ නොමිලේ ප්රවේශය සහිත නාමාවලි පේළි 369ක්      | `docs/reference/FREE_TIERS.md`             |
| [නොමිලේ සැපයුම්කරු ශ්රේණිගත කිරීම්](docs/guides/FREE_PROVIDER_RANKINGS.md)   | නොමිලේ සැපයුම්කරුවන් සඳහා Arena ELO ශ්රේණිගත කිරීම් සහ සැබෑ ගමනාගමන විශ්වසනීයත්වය | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [අධීක්ෂණය සහ නිරීක්ෂණ හැකියාව](docs/ops/MONITORING_GUIDE.md)              | සෞඛ්ය අන්ත ලක්ෂ්ය, මිනුම් සහ ලොග                                           | `docs/ops/MONITORING_GUIDE.md`             |
| [අධීක්ෂණය සහ පිරිවැය සංචාලනය](docs/architecture/MONITORING_SECTIONS.md) | අධීක්ෂණ සහ පිරිවැය පිටු වල ව්යුහය                                           | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### ඔබ නිශ්චිත සැපයුම්කරුවෙකු සම්බන්ධ කරන්නේ නම්

විශේෂ සැකසුම් සහිත සැපයුම්කරුවන් සඳහා සැපයුම්කරු නාමාවලිය සහ මාර්ගෝපදේශ. විෂය: **සැපයුම්කරුවන්**.

| <img width="2000" height="0" alt=""> ලේඛනය                                       | එය පිළිතුරු සපයන්නේ කුමකටද                                                    | ගොනුව                                               |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                       | ලියාපදිංචි කර ඇති සෑම provider එකකම ජනනය කළ නාමාවලිය                         | `docs/reference/PROVIDER_REFERENCE.md`             |
| [ඉවත් කළ providers](docs/reference/REMOVED_PROVIDERS.md)                          | ඒවායේ operator ගේ ඉල්ලීම මත ඉවත් කළ providers                              | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | JSON-සුරක්ෂිත provider හැකියා manifest                                      | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Claude Code ගිණුමක් හරහා Claude models සේවය කිරීම                            | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | `claude setup-token` token එකක් සමඟ සම්බන්ධ වීම                             | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | සත්යාපනය කළ claude.ai session එකක් හරහා OpenAI-format ඉල්ලීම්                | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | ChatGPT Web හරහා Codex Responses turns සම්බන්ධ කිරීම                        | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web persistent CDP profile](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | ස්ථිර Chrome DevTools profile එකක් නැවත භාවිත කිරීම                           | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | OmniRoute හරහා OpenAI Codex භාවිත කිරීමට ඇති ක්රම දෙක                        | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | පරීක්ෂණාත්මක Copilot provider සහ එහි ප්රතිපත්තිමය සීමා                           | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilot හරහා OpenAI-format ඉල්ලීම්                           | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key and CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)               | IDE session එකක් නොමැතිව Cursor, OmniRoute පිටුපස තැබීම                      | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                              | OmniRoute container එකක ධාවනය වන විට Cursor provider සැකසුම               | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image generation](docs/providers/CURSOR_IMAGE.md)                        | `/v1/images/generations` මත Cursor plan images                          | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                    | OmniRoute container එකක ධාවනය වන විට Zed ගිණුම් ආනයනය                       | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                  | Google One AI (Antigravity) ගිණුම් සම්බන්ධ කිරීම                               | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro setup](docs/guides/KIRO_SETUP.md)                                          | Kiro (AWS-hosted coding assistant) ගිණුම් එක් කිරීම                           | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouter Anthropic-compatible relay සැකසීම                            | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba and Qwen families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba සහ Qwen provider පවුල් වෙන් කර ඇති ආකාරය                            | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | ChatPlayground හි Azure, LMSYS සහ Perplexity endpoints හරහා routing කිරීම  | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | බාහිරව සත්කාරකත්වය සපයන OpenAI-compatible gateway                          | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | කළමනාකරණය කරන MiniMax subscription gateway හරහා chat routing කිරීම        | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate and Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                | Free-LLM directory වෙතින් එක් කළ chat providers                            | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth media](../../providers/grok-cli-media.md)                      | Grok Build connection එකක් හරහා images, video සහ speech                  | `docs/providers/grok-cli-media.md`                 |
| [Grok image generation](../../guides/GROK_IMAGES.md)                             | `/v1/images/generations` මත Grok images                                 | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode image input](../../ops/ZCODE_IMAGES.md)                                   | ZCode executor සඳහා native image blocks                                 | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | OmniRoute හි Anthropic endpoint හරහා සැබෑ Claude Code runtime ධාවනය කරන්න | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                              | විකල්ප වශයෙන් සක්රිය කළ හැකි fal බහුමාධ්ය ආකෘති APIs                             | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                          | OpenAI ආකෘතිය භාවිත නොකරන JSON endpoints සම්බන්ධ කරන්න                       | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)                | එක් ගොනුවකින් API-key සම්බන්ධතා බොහොමයක් සාදන්න                                 | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)         | වෙබ්-සපයන්නන්ගේ sessions සමමුහුර්තව තබා ගන්න                                   | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)         | session cookies සමමුහුර්ත කරන Chrome extension සහ loopback bridge එක       | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                      | ආකෘතියක් එක් කිරීමට පෙර `omniroute models test-add` භාවිත කරන්න                | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### ඔබට tokens ඉතිරි කිරීමට හෝ context එක් කිරීමට අවශ්ය නම්

Prompt compression engines, context sources සහ persistent memory. විෂය: **Compression, context සහ memory**.

| <img width="2000" height="0" alt=""> ලේඛනය                                   | එය පිළිතුරු දෙන දේ                                                    | ගොනුව                                             |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | Modes, triggers සහ proactive compression pipeline                 | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | Engine contracts, stacked pipelines සහ dashboard/API/MCP surfaces | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | Command-output compression, filters සහ raw-output recovery        | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Caveman සහ RTK සඳහා JSON rule-pack schemas                        | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Language detection සහ Caveman rule-pack authoring                 | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | pipeline වෙත ඔබේම engine එකක් හෝ step එකක් එක් කරන්න                  | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | Anthropic වෙත පවරන ලද Claude-පමණක් context management              | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | FTS5 සහ vectors සහිත persistent conversational memory              | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | අනුමත කළ text files සහිත එක් directory එකක් context ලෙස නිරාවරණය කරන්න  | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | Notion workspace එකක් context source එකක් ලෙස භාවිත කරන්න             | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Obsidian vault එකක් context source එකක් ලෙස භාවිත කරන්න               | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### ඔබ coding tool එකක් හෝ omniroute CLI එක භාවිත කරන්නේ නම්

Coding CLIs සහ editors configure කර `omniroute` command එක භාවිත කරන්න. විෂය: **CLI tools සහ coding agents**.

| <img width="2000" height="0" alt=""> ලේඛනය                                    | එය පිළිතුරු දෙන්නේ                                              | ගොනුව                                          |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| [CLI ඒකාබද්ධ කිරීම්](docs/guides/CLI-INTEGRATIONS.md)                             | සහාය දක්වන සෑම මෙවලමක් සඳහාම `setup-*`, `configure` සහ `run` | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI මෙවලම් යොමුව](docs/reference/CLI-TOOLS.md)                                 | කේතකරණ CLI සහ සංස්කාරක සඳහා එක් එක් මෙවලමේ සැකසුම් සටහන්         | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code වින්යාසකරණය](docs/guides/CLAUDE-CODE-CONFIGURATION.md)             | Claude Code දේශීය හෝ දුරස්ථ OmniRoute එකක් වෙත යොමු කිරීම         | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI වින්යාසකරණය](docs/guides/CODEX-CLI-CONFIGURATION.md)                 | OmniRoute එහි backend එක ලෙස භාවිත කරමින් Codex CLI භාවිත කිරීම   | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode ඒකාබද්ධ කිරීම](docs/frameworks/OPENCODE.md)                            | OpenCode OmniRoute හි නාමාවලිය කියවන ආකාරය                    | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 ප්ලගිනය](docs/guides/OPENCODE-V2-PLUGIN.md)                        | `@omniroute/opencode-plugin-v2` ස්ථාපනය කර වින්යාස කිරීම        | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 පැකේජය](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 ප්ලගිනය සඳහා පැකේජ README                        | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin පැකේජය](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 ප්ලගිනය සඳහා පැකේජ README                        | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider පැකේජය](../../../@omniroute/opencode-provider/README.md)   | OpenCode සඳහා පැරණි වින්යාස ජනකය                              | `@omniroute/opencode-provider/README.md`      |
| [OpenCode සැසි අනන්යතාව](../../reference/OPENCODE-SESSION-IDENTITY.md)          | හැරීම් අතර OpenCode සංවාද හැඳුනුම් තබා ගන්නා ආකාරය               | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | VS Code හි ස්වදේශීය Copilot Chat තේරීම්කාරකයේ OmniRoute ආකෘති    | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                | CLI සඳහා පිටපත් කිරීමට පමණක් භාවිත කළ හැකි උපකරණ පුවරු සහායකය       | `docs/guides/CLI-COMPANION.md`                |
| [CLI ආකෘති නාමාවලිය](../../guides/CLI-MANUAL-MODELS.md)                         | නාමාවලිය කියවා CLI වෙතින් අතින් ආකෘති පාරදත්ත කළමනාකරණය කිරීම        | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI ආරම්භක ගිවිසුම්](docs/guides/CLI-LAUNCH-CONTRACTS.md)                         | CLI හැඳුනුම්, ආරම්භය සහ වින්යාසකරණය සඳහා හවුල් මැනිෆෙස්ටය            | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI smoke පරීක්ෂණ](../../guides/CLI-SMOKE-TESTS.md)                            | ස්ථාපිත කේතකරණ CLI සඳහා හුදකලා පරීක්ෂණ රාමුව                     | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI වින්යාස පෙරදසුන්](../../security/CLI-CONFIGURATION.md)                       | වින්යාස පෙරදසුන් සහ ලිවීම් අනුමත කරනු ලබන ආකාරය                     | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID ටෝකනය](docs/security/CLI_TOKEN.md)                            | CLI විධාන දේශීය කළමනාකරණ API වෙත සත්යාපනය වන ආකාරය            | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### ඔබ API එක මත ගොඩනඟන්නේ නම්

HTTP API, OpenAPI, MCP, A2A, ACP සහ cloud agents. විෂය: **API සහ agent ප්රොටෝකෝල**.

| <img width="2000" height="0" alt=""> ලේඛනය                             | එය පිළිතුරු සපයන දේ                                        | ගොනුව                                       |
| ---------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ |
| [API යොමුව](docs/reference/API_REFERENCE.md)                            | පොදු `/v1` මතුපිට සහ බහුලව භාවිත වන කළමනාකරණ අන්ත ලක්ෂ්ය       | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI පිරිවිතරය](../../openapi.yaml)                                   | යන්ත්රයට කියවිය හැකි OpenAPI 3.1 පිරිවිතරය                     | `docs/openapi.yaml`                        |
| [OpenAI අනුකූලතාව](../../reference/OPENAI_COMPATIBILITY.md)              | `/v1` හි OpenAI ආකාරයේ සේවාදායක API                     | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings මෙහෙයුම් මාර්ගෝපදේශය](docs/reference/EMBEDDINGS.md)           | `POST /v1/embeddings` සඳහා ක්රියාකරුගේ සටහන්               | `docs/reference/EMBEDDINGS.md`             |
| [ඉක්මන් ආරම්භක කේත උදාහරණ](../../../examples/quickstart/README.md)        | පිටපත් කර ඇලවිය හැකි Python, Node.js, PHP සහ cURL ස්ක්රිප්ට්    | `examples/quickstart/README.md`            |
| [Relay පසුබිම් උපායමාර්ගය](docs/reference/RELAY_BACKEND_STRATEGY.md)       | `/api/v1/relay/chat/completions` සඳහා වන relay ආකාර තුන | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay දෝෂ නිරාකරණය](docs/reference/RELAY_TROUBLESHOOTING.md)           | Vercel, Deno සහ Cloudflare relay ගැටලු                  | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server මාර්ගෝපදේශය](docs/frameworks/MCP-SERVER.md)                 | ස්ථාපනය, ප්රවාහන ක්රම සහ මෙවලම් 129 සඳහා යොමුව              | `docs/frameworks/MCP-SERVER.md`            |
| [MCP සේවාදායක README](../../../open-sse/mcp-server/README.md)          | MCP මෙවලම්, IDE වින්යාසයන්, Python/TS/Go සේවාදායකයන්        | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                 | ලේඛනයෙන් Markdown බවට පරිවර්තනය කරන MCP server ඒකාබද්ධ කිරීම | `docs/integrations/MARKITDOWN_MCP.md`      |
| [ඒකාබද්ධ කිරීම් දර්ශකය](../../integrations/README.md)                       | OmniRoute සමඟ ඒකාබද්ධ වන බාහිර සේවා සහ මෙවලම්             | `docs/integrations/README.md`              |
| [A2A Server මාර්ගෝපදේශය](docs/frameworks/A2A-SERVER.md)                 | Agent card, කාර්යයන්, කුසලතා සහ ප්රවාහය                    | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                    | JSON-RPC 2.0 ප්රොටෝකෝලය, කුසලතා සහ කාර්ය කළමනාකරණය        | `src/lib/a2a/README.md`                    |
| [Agent Protocols මාර්ගෝපදේශය](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | A2A, ACP හෝ cloud agents භාවිත කළ යුත්තේ කවදාද            | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                          | Agent Client Protocol registry සහ CLI launchers        | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                         | Codex Cloud, Cursor, Devin සහ Jules සම්බන්ධීකරණය කිරීම      | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                          | IDE agent HTTPS traffic OmniRoute හරහා නැවත යොමු කිරීම    | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### ඔබට OmniRoute පුළුල් කිරීමට හෝ එහි ගමනාගමනය නිරීක්ෂණය කිරීමට අවශ්ය නම්

ප්ලගින, කුසලතා, embedded services, webhooks, exports සහ studios. විෂය: **පුළුල් කිරීම සහ නිරීක්ෂණය**.

| <img width="2000" height="0" alt=""> ලේඛනය                              | එය පිළිතුරු දෙන්නේ කුමකටද                                      | ගොනුව                                     |
| ----------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)             | ස්වයං අන්තර්ගත සේවාදායක ප්ලගින සහ ඒවා ස්ථාපනය කරන ආකාරය        | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                         | `omniroute-cmd-*` ප්ලගින සමඟ `omniroute` CLI දිගු කිරීම        | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | ප්ලගින API යොමු කිරීම                                         | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plugin example](../../../examples/plugins/langfuse/README.md) | සෑම යොමු කළ completion එකක් සඳහාම Langfuse traces නිකුත් කිරීම  | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                           | models සහ operators සඳහා නැවත භාවිත කළ හැකි හැකියාවන්        | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)                 | OmniRoute භාවිත කරන ආකාරය agents හට උගන්වන SKILL.md ගොනු    | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)               | OmniRoute ස්ථාපනය කර අධීක්ෂණය කරන sidecar මෙවලම්             | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)                 | native, Bifrost, CLIProxy සහ අනෙකුත් backends සඳහා ගිවිසුම    | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | platform සිදුවීම් මත HTTP webhooks                           | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                             | call logs analytics stores වෙත අඛණ්ඩව export කිරීම          | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | routing සහ model ගුණාත්මකභාවය benchmark කිරීම                | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)               | LLM-දැනුවත් HTTPS traffic debugger                         | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | dashboard playground                                     | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | එක් studio එකක Web search සහ fetch providers              | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | තෝරාගැනීමෙන් සක්රිය කළ හැකි signed free-model catalog overlay | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                         | local XP, streaks සහ leaderboards                        | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### ඔබ upstream traffic proxies හරහා route කරන්නේ නම්

Outbound proxies, proxy pools සහ egress controls. විෂය: **Proxies සහ network**.

| <img width="2000" height="0" alt=""> ලේඛනය                           | එය පිළිතුරු දෙන්නේ කුමකටද                                  | ගොනුව                                 |
| -------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | upstream traffic සඳහා HTTP, HTTPS සහ SOCKS5 proxies  | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | නම් කළ proxies බොහොමයක් එකවර paste කිරීම                 | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | එක් එක් proxy සඳහා upload සහ download payload counters | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | subscription එකකින් local core config එකක් ජනනය කිරීම     | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | තෝරාගත් free proxy pool එක සහ එහි API                  | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | එක් එක් proxy සඳහා IPv4 හෝ IPv6 බලෙන් භාවිත කිරීම          | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### ඔබ ආරක්ෂාව සමාලෝචනය කරන්නේ නම්

Authentication, guardrails, hardening සහ supply chain. විෂය: **ආරක්ෂාව සහ අනුකූලතාව**.

| <img width="2000" height="0" alt=""> ලේඛනය                         | එය පිළිතුරු සපයන්නේ කුමකටද                                    | ගොනුව                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------- | ----------------------------------------- |
| [ආරක්ෂක ප්රතිපත්තිය](SECURITY.md)                                       | අවදානම් වාර්තා කිරීම සහ සහාය දක්වන අනුවාද                     | `SECURITY.md`                             |
| [ආරක්ෂක සීමා](docs/security/GUARDRAILS.md)                           | PII, prompt-injection සහ modality සඳහා වන ආරක්ෂක සීමා     | `docs/security/GUARDRAILS.md`             |
| [Inference auth posture](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` සහ inference endpoints සීමා කර ඇති ආකාරය     | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [අවසරකරණ මාර්ගෝපදේශය](docs/architecture/AUTHZ_GUIDE.md)             | මාර්ග-දැනුවත්, fail-closed අවසරකරණ pipeline                | `docs/architecture/AUTHZ_GUIDE.md`        |
| [මාර්ග ආරක්ෂක මට්ටම්](docs/security/ROUTE_GUARD_TIERS.md)              | කළමනාකරණ මාර්ග සඳහා වන ආරක්ෂණ මට්ටම් තුන                     | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                        | client API සඳහා Microsoft Entra ID tokens               | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                      | ප්රතිචාර කියවිය හැකි browser origins                         | `docs/security/CORS.md`                   |
| [අනුකූලතාව සහ විගණනය](docs/security/COMPLIANCE.md)                    | පරිපාලන සහ provider ක්රියා සඳහා විගණන වාර්තා                 | `docs/security/COMPLIANCE.md`             |
| [Stealth මාර්ගෝපදේශය](docs/security/STEALTH_GUIDE.md)               | TLS සහ header fingerprint හැසිරවීම                        | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY decrypt](docs/security/MITM-TPROXY-DECRYPT.md)        | proxy settings නොසලකා හරින CLIs සඳහා පාරදෘශ්ය capture     | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Ban හඳුනාගැනීම](docs/security/BAN_DETECTION.md)                     | upstream errors වෙතින් ගිණුම් bans හඳුනාගැනීම                  | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                | agentrouter upstream හි keyword මත පදනම් වූ content filter | `docs/security/AGENTROUTER_WAF.md`        |
| [දෝෂ sanitization](docs/security/ERROR_SANITIZATION.md)            | stack traces ප්රතිචාරවලට ඇතුළත් නොවීමට තබාගැනීම               | `docs/security/ERROR_SANITIZATION.md`     |
| [පොදු credentials](docs/security/PUBLIC_CREDS.md)                   | පොදු upstream OAuth values embed කරන ආකාරය               | `docs/security/PUBLIC_CREDS.md`           |
| [Supply chain](docs/security/SUPPLY_CHAIN.md)                      | npm සහ Docker සඳහා provenance සහ integrity gates        | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev findings](docs/security/SOCKET_DEV_FINDINGS.md)        | supply-chain findings සඳහා Maintainer attestation       | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS ආරක්ෂක මූලික පදනම](../../security/LTS_SECURITY_BASELINE.md)      | v3.9.x LTS line සඳහා ආරක්ෂක සූදානම                        | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### ඔබට code එක තේරුම් ගැනීමට අවශ්ය නම්

පද්ධතිය සකස් කර ඇති ආකාරය සහ එය වෙනස් කරන ආකාරය. විෂය: **ගෘහනිර්මාණය සහ අභ්යන්තර ක්රියාකාරිත්වය**.

| <img width="2000" height="0" alt=""> ලේඛනය                                    | එය පිළිතුරු සපයන්නේ කුමකටද                            | ගොනුව                                                |
| ----------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| [ගෘහනිර්මාණය](docs/architecture/ARCHITECTURE.md)                                | පද්ධති ගෘහනිර්මාණය, දත්ත ප්රවාහය සහ අභ්යන්තර ක්රියාකාරිත්වය | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase Documentation](docs/architecture/CODEBASE_DOCUMENTATION.md)         | repository තුළ පවතින දේ පිළිබඳ walkthrough          | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository Map](docs/architecture/REPOSITORY_MAP.md)                         | code හි එක් එක් කොටස පිහිටා ඇති ස්ථානය                 | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse architecture](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)             | streaming engine workspace                      | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [වෙනස්කම් අවස්ථා](../../architecture/MODIFICATION_SCENARIOS.md)                  | සාමාන්ය වෙනස්කම් සඳහා පියවරෙන් පියවර recipes          | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Design System](docs/architecture/DESIGN_SYSTEM.md)                           | දෘශ්ය අනන්යතාව සහ vendored UI kit                 | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistence boundary ADR](docs/architecture/persistence-backend-boundary.md) | `src/lib/db/` පිටුපස pluggable persistence        | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster decisions](docs/architecture/cluster-decisions.md)                   | විකල්ප sidecar profiles සඳහා වන යෝජනාව            | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternatives](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)     | වෙනත් open-source routers සමඟ feature comparison | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [රූප සටහන්](../../diagrams/README.md)                                           | Mermaid sources සහ exported SVGs                | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### ඔබට දායක වීමට අවශ්ය නම්

කාර්යය project එකට ඇතුළත් වන ආකාරය සහ releases cut කරන ආකාරය. විෂය: **දායකත්වය, ගුණාත්මකභාවය සහ releases**.

| <img width="2000" height="0" alt=""> ලේඛනය                         | එය පිළිතුරු සපයන්නේ කුමකටද                                    | ගොනුව                                             |
| ------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------------------------ |
| [දායක වීම](CONTRIBUTING.md)                                         | සංවර්ධන සැකසුම සහ මාර්ගෝපදේශ                               | `CONTRIBUTING.md`                                |
| [චර්යාධර්ම සංග්රහය](CODE_OF_CONDUCT.md)                               | Contributor Covenant                                    | `CODE_OF_CONDUCT.md`                             |
| [වෙනස්කම් ලේඛනය](CHANGELOG.md)                                       | එක් එක් අනුවාදයට අදාළ නිකුතු ඉතිහාසය                           | `CHANGELOG.md`                                   |
| [මාර්ග සිතියම](../../../ROADMAP.md)                                   | v3.9.0 LTS සහ ඉන් ඔබ්බට සැලසුම් කර ඇති සන්ධිස්ථාන               | `ROADMAP.md`                                     |
| [සංවර්ධක පරිසරය](docs/DEVELOPER-ENVIRONMENT.md)                      | සංවර්ධනය අතරතුර දේශීය `.env` හැසිරීම සහ රහස්                  | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [දායකත්වයේ සම්මත මාර්ගය](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)        | PR එකක් සඳහා විශ්වාසදායක සංවර්ධන චක්රයේ කුඩාම ආකෘතිය           | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [ශාඛාකරණ සහ නිකුතු ආකෘතිය](docs/ops/BRANCHING_MODEL.md)                | PR යොමු වන්නේ කොතැනටද සහ `main` හා ටැග්වල අර්ථය කුමක්ද        | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree හුදකලාකරණය](../../ops/WORKTREE_ISOLATION.md)              | එක් කාර්යයක් සඳහා එක් worktree එකක් සහ ශාඛාවක්                | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [දැඩි නීති](../../ops/HARD_RULES_DETAIL.md)                           | ව්යාපෘතියේ දැඩි නීතිවල සම්පූර්ණ පාඨය සහ තාර්කික පදනම              | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main සඳහා ශාඛා ආරක්ෂණය](docs/ops/BRANCH_PROTECTION_MAIN.md)        | අවශ්ය ආරක්ෂණ සැකසුම්                                        | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                              | ව්යාපෘතියේම merge queue එක                                | `docs/ops/OMNI_QUEUE.md`                         |
| [Merge train ධාවන පොත](docs/ops/MERGE_TRAIN.md)                    | Merge queue සහ manual merge-train ක්රියාපටිපාටිය            | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay ඒකාබද්ධකරණ queue](../../ops/RELAY_INTEGRATION_QUEUE.md)      | පෙර සංයෝජිත ඒකාබද්ධකරණ සඳහා තෝරාගැනීමෙන් සක්රිය කරන queue නීතිය | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [තත්ත්ව දොරටු](docs/architecture/QUALITY_GATES.md)                    | සෑම CI තත්ත්ව දොරටුවක්ම                                     | `docs/architecture/QUALITY_GATES.md`             |
| [තත්ත්ව-දොරටු ක්රියාමාර්ග මාර්ගෝපදේශය](docs/ops/QUALITY_GATE_PLAYBOOK.md) | දොරටු පද්ධතිය ඇගයීම සහ ප්රතිනිර්මාණය කිරීමේ මාර්ගෝපදේශය            | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [තත්ත්ව සාක්ෂි ගිවිසුම](../../architecture/QUALITY_EVIDENCE_CONTRACT.md)  | නිකුතු-පිළිගැනීමේ වාර්තාවේ අනුවාදගත ආකෘතිය                       | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [ආවරණ සැලැස්ම](docs/ops/COVERAGE_PLAN.md)                           | පරීක්ෂණ ආවරණ උපායමාර්ගය                                    | `docs/ops/COVERAGE_PLAN.md`                      |
| [Build අනතුරු ඇඟවීම්](../../ops/BUILD_WARNINGS.md)                     | අපේක්ෂිත build අනතුරු ඇඟවීම් සහ Bun දෝෂ නිරාකරණය               | `docs/ops/BUILD_WARNINGS.md`                     |
| [නිකුතු පිරික්සුම් ලැයිස්තුව](docs/ops/RELEASE_CHECKLIST.md)                  | නිකුතුවට පෙර වලංගුකරණ පියවර                                  | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                         | queue එක සහ නිකුතු ශාඛාව green තත්ත්වයේ තබා ගැනීම             | `docs/ops/RELEASE_GREEN.md`                      |
| [නිකුතු උපායමාර්ගය](../../ops/RELEASE_STRATEGY.md)                     | LTS rail, channels සහ labels                            | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                    | v3.8.59 අවසානයේ නඩත්තුකරුගේ තීරණ පිරික්සුම් ලැයිස්තුව               | `docs/ops/LTS_GO_NO_GO.md`                       |
| [කාර්යසාධන මූලික මට්ටම](../../ops/PERF_BASELINE.md)                    | LTS rail සඳහා ප්රතිනිෂ්පාදනය කළ හැකි කාර්යසාධන මූලික මට්ටම       | `docs/ops/PERF_BASELINE.md`                      |
| [Homologation කට්ටලය](docs/ops/HOMOLOGATION.md)                     | සැබෑ-පරිසර E2E වලංගුකරණය                                  | `docs/ops/HOMOLOGATION.md`                       |
| [Runner box මෙහෙයුම්](docs/ops/RUNNER_BOX.md)                        | ස්වයං-සත්කාරක CI runner මෙහෙයුම්                            | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### ඔබ සොයන්නේ asset සටහන් නම්

`docs/` තුළ තබා ඇති රූප asset පිළිබඳ සටහන්. විෂය: **වැඩ සටහන්**.

| ලේඛනය                                   | <img width="2000" height="0" alt=""> එය පිළිතුරු සපයන්නේ කුමකටද | ගොනුව                          |
| --------------------------------------- | --------------------------------------------------------- | ----------------------------- |
| [ධජ අයිකන](../../assets/flags/README.md) | භාෂා තේරීම්කාරකය භාවිත කරන රටවල ධජ                           | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# ප්රමුඛ දායකයින්

> OmniRoute හැඩගැසෙන්නේ කැපවූ open-source ප්රජාවක් විසිනි. ව්යාපෘතියේ ගුණාත්මකභාවය, ස්ථාවරත්වය සහ ව්යාප්තිය කෙරෙහි සෘජු බලපෑමක් ඇති කරන සුවිශේෂී දායකත්වයන් මෙම පුද්ගලයන් ලබා දී ඇත. **ස්තුතියි.**

<a id="external-contributors-by-merged-pull-requests"></a>

### ඒකාබද්ධ කළ pull request අනුව බාහිර දායකයින්

<table>
  <tr><th align="center">ශ්රේණිය</th><th align="left">දායකයා</th><th align="center">ඒකාබද්ධ කළ PR</th><th align="right">~වෙනස් කළ පේළි</th></tr>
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

<sub>ජනගණනය 2026-11-16 15:55:12 UTC දින <code>release/v3.8.54</code> මත සිදු කර, පසුව සිදු කළ merges සඳහා 2026-11-17 00:12 UTC දින නැවත පරීක්ෂා කරන ලදී. පිටු අනුව වෙන් කළ GitHub GraphQL ජනගණනයේ ඒකාබද්ධ කළ PR 10,685ක් අඩංගු වේ: repository හි හිමිකරු විසින් 4,399ක්, Dependabot විසින් 249ක්, වෙනත් bots/apps විසින් 6ක් සහ <b>විවිධ දායකයින් 922 දෙනෙකුගෙන් බාහිර PR 6,031ක්</b> වේ. “වෙනස් කළ පේළි” යනු GitHub additions + deletions වන අතර, මෙම වගුවේ ගණන් කළ සෑම PR එකක් සඳහාම 2026-11-17 දින කියවා ඇත; එයට generated files, lockfiles, catalogs, translations සහ documentation ඇතුළත් වේ. එය churn එකක් මිස authored LOC නොවේ. මෙම වගුවේ ඇති PR 2,716න් 46ක් GitHub diffs පේළි 500,000කට වඩා වැඩි බව වාර්තා කරයි (උදාහරණයක් ලෙස, තනි provider addition එකක් වන #13399 හි වෙනස් කළ files 2,347ක් ලෙස දැක්වේ), එමඟින් ඉහත totals කිහිපයක් ඉහළ යයි. සමාන ප්රතිඵල එකට ශ්රේණිගත කර ඇත.</sub>

<a id="github-attributed-commits"></a>

### GitHub-විසින් ආරෝපිත commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub වෙත ආරෝපිත commits 429ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub වෙත ආරෝපිත commits 345ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub වෙත ආරෝපිත commits 230ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 222ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 202ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 137ක්</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 128ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 117ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 108ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 75ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 70ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 69ක්</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 68ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 68ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 62ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 51ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 49ක්</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub වෙත ආරෝපිත commits 49ක්</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC දින නැවත පරීක්ෂා කරන ලදී: <code>release/v3.8.54</code> පෙරනිමි ශාඛාව සඳහා repository Contributors API විසින් වාර්තා කළ GitHub වෙත ආරෝපිත commits. API මඟින් අනන්යතා 944ක් (පරිශීලකයන් 430ක්, bots 2ක්, නිර්නාමික අනන්යතා 512ක්) ආපසු ලබා දුන්නේය; මෙම වගුවෙන් maintainer, bots සහ නිර්නාමික අනන්යතා ඉවත් කර ඇති අතර, තරගයේ සම ලකුණු රඳවා ඇත. මෙය ඉහත ඒකාබද්ධ කළ PR ශ්රේණිගත කිරීමෙන් සහ පහත Git-metadata සංගණනයෙන් වෙනස් වේ.</sub>

> 🙏 මෙම දායකයින්ගේ විශේෂාංග, දෝෂ නිවැරදි කිරීම් සහ යටිතල පහසුකම් වැඩිදියුණු කිරීම්, OmniRoute විශ්වාසනීය සහ විශේෂාංගවලින් සපිරි එකක් බවට පත් කරන දෙයෙහි **මූලික කොටසකි**. සෑම pull request එකක්ම, සෑම පරීක්ෂණ අවස්ථාවක්ම සහ සෑම i18n පරිවර්තන ගොනුවක්ම වැදගත් වේ. විවෘත මූලාශ්රය ගොඩනඟන්නේ ඔවුන් වැනි පුද්ගලයන් විසිනි.

</div>

---

<br/>

<a id="sponsors"></a>

## අනුග්රාහකයන්

<div align="center">

OmniRoute සඳහා තමන්ගේම මුදලින් සහාය දක්වන සියලු දෙනාට හෘදයාංගම ස්තුතිය — සෑම දායකත්වයක්ම ව්යාපෘතිය නොමිලේ, ස්වාධීනව සහ අඛණ්ඩව පවත්වාගෙන යාමට උපකාරී වේ.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 සක්රීය මාසික අනුග්රාහක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 සක්රීය මාසික අනුග්රාහක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 සක්රීය එක්වර අනුග්රාහක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 සක්රීය එක්වර අනුග්රාහක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 පසුගිය මාසික සහායක</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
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
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 පසුගිය එක්වර සහායක</sub>
    </td>
  </tr>
</table>

<sub>… සහ පෞද්ගලිකව සිටීමට කැමති අනෙකුත් අය 💛</sub>

<sub>GitHub Sponsors GraphQL API හරහා 2026-11-17 දින නැවත සත්යාපනය කළ පොදු GitHub Sponsors වාර්තා: මුළු 17කින් පොදු අනුග්රාහකත්ව 13ක් (සක්රීය 4ක්, පසුගිය 9ක්). ඉහත සක්රීය ලේබල තීරණය කරන්නේ GitHub හි <code>isActive</code> තත්ත්වයයි; පසුගිය පොදු එක්වර සහායකයන්ට තවදුරටත් ස්තුතිය පළ කරන අතර, පෞද්ගලික අනුග්රාහකයන් නිර්නාමිකව තබනු ලැබේ. Ko-fi, Buy Me a Coffee, Liberapay, PIX සහ ක්රිප්ටෝ මුදල් දායකත්ව ඇතුළත් කර නැත්තේ ඒවාට පොදු අනුග්රාහක වාර්තාවක් නොමැති බැවිනි.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 අනුග්රාහකයෙකු වන්න →</a></b> — සෑම ඩොලරයක්ම OmniRoute නොමිලේ සහ ස්වාධීනව පවත්වාගෙන යාමට උපකාරී වේ.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## දායකයන් 1,200+

</div>

[![දායකයන්](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17 දින <code>release/v3.8.54</code> commit <code>a9539085bd</code> හිදී විගණනය කරන ලදී (commits 13,520ක්, සම්පූර්ණ ඉතිහාසය): <b>සාමාන්යකරණය කළ මානව Git අනන්යතා 1,317ක්</b> — 943ක් commit කතුවරුන් ලෙස (maintainer ද ඇතුළුව) දිස්වන අතර 374ක් පැහැදිලි <code>Co-authored-by</code> trailers තුළ පමණක් දිස්වේ. මෙම ගණනය <code>.mailmap</code> යොදා, e-mail ලිපිනවල විශාල-කුඩා අකුරු නොසලකා සසඳයි, සංඛ්යාත්මක සහ සාමාන්ය GitHub noreply ලිපින එකම handle එක සංකේතවත් කරන විට පමණක් ඒවා සම්බන්ධ කරයි, bot/agent/service/placeholder අනන්යතා 138ක් සහ e-mail ලිපින නොවන trailer අගයන් බැහැර කරයි, එසේම ප්රදර්ශන නාම ගැළපෙන පමණින් සාමාන්ය e-mail ලිපින ඒකාබද්ධ නොකරයි. පෙර සංඛ්යාව (<code>1c7135e0fb</code> හි 1,074) මනිනු ලැබුවේ එම commit හි commits 12,041කින් 7,972ක් පමණක් අඩංගු වූ ඉතිහාසයක් මතය; <code>1c7135e0fb</code> හි සම්පූර්ණ ඉතිහාසය මත මෙම ක්රමය නැවත යෙදූ විට 1,235ක් ලැබේ. එබැවින් එතැන් සිට සිදුවූ වැඩිවීම ලිහිල් ක්රමයක් නිසා නොව, නව දායකයන් නිසාය. ඉහත රූපය GitHub Contributors API (අනන්යතා 944ක්) වෙතින් ලබාගත් එකක් වන අතර Git ගණනයට වඩා අඩු මුහුණු සංඛ්යාවක් පෙන්වයි.</sub>

<a id="how-to-contribute"></a>

### දායක වන්නේ කෙසේද

1. repository එක fork කරන්න
2. **සක්රිය** `release/vX.Y.Z` tip එකෙන් branch කරන්න (`main` වෙතින් නොවේ) — [Branching & Release Model](docs/ops/BRANCHING_MODEL.md) බලන්න
3. ඔබේ feature branch එක සාදන්න (`git checkout -b feat/amazing-feature`)
4. ඔබේ වෙනස්කම් commit කරන්න (`git commit -m 'feat: add amazing feature'`)
5. branch එකට push කරන්න (`git push origin feat/amazing-feature`)
6. **base = එම `release/vX.Y.Z` branch** ලෙස Pull Request එකක් විවෘත කරන්න

විස්තරාත්මක මාර්ගෝපදේශ සඳහා [CONTRIBUTING.md](CONTRIBUTING.md) බලන්න.

<a id="releasing-a-new-version"></a>

### නව අනුවාදයක් නිකුත් කිරීම

```bash
# නිකුතුවක් සාදන්න — npm publish ස්වයංක්රීයව සිදු වේ
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## තරු

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="තරු ඉතිහාස සටහන" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## පිළිගැනීම්

OmniRoute නිර්මාණය වී ඇත්තේ විශිෂ්ට පූර්වගාමී ව්යාපෘති මතය. එය ආරම්භ වූයේ **[9router](https://github.com/decolua/9router)** හි fork එකක් ලෙසත්, Go ව්යාපෘතියක් වන **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** හි TypeScript port එකක් ලෙසත්ය — එතැන් සිට පහත දැක්වෙන සෑම උපපද්ධතියක්ම, එම ක්ෂේත්රයට මුලින්ම පැමිණි open-source ව්යාපෘතියකින් ආභාසය ලබා ඇත. ඒ සෑම එකක්ම OmniRoute හි නිශ්චිත කොටසක් හැඩගැස්වීය. මේ සියල්ල වෙනුවෙන් අපගේ ස්තූතිය මෙසේ පිරිනමමු. 🙏

> ⭐ තරු ගණන් 2026 නොවැම්බර් 16 දින GitHub හි REST API වෙතින් සත්යාපනය කරන ලදී — මෙම ව්යාපෘතිවලට ගොස් තරුවක් ලබා දෙන්න. මෙම ගණන් නිශ්චිත දිනයකට අදාළ snapshot එකක් වන අතර ස්වභාවිකව වෙනස් වනු ඇත. එදින GrokBridge වෙතින් HTTP 404 ලැබුණු බැවින්, එයට අදාළ පිළිගැනීම මෙහි තබා ඇත.

<a id="lineage--gateway"></a>

### උරුමය සහ gateway

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබා දුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>මෙම fork එක ගොඩනගා ඇති මුල් ව්යාපෘතිය — බහු-මාදිලි APIs සහ සම්පූර්ණ TypeScript නැවත-ලිවීමක් සමඟ මෙහිදී පුළුල් කරන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>මෙම JavaScript / TypeScript port එකට ආභාසය ලබා දුන් Go ක්රියාත්මක කිරීම.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>අපගේ පිරිවැය-ලුහුබැඳීමේ සමමුහුර්තකරණයට පොදු මිලකරණ දත්ත කට්ටලය සපයන සහ අපගේ routing සඳහා provider-normalization ආකෘතියට මඟ පෙන්වූ AI gateway එක.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>විකුණුම් සමඟ ඇතුළත් කර ඇති ChatGPT Web → Codex Responses bridge එකට අනුවර්තනය කළ MIT මූලාශ්රය; browser-session, response-framing, usage සහ web-search adapters ද ඇතුළත්ය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>stream recovery, no-thinking aliases, fallback web search, sliding-window limits, log redaction සහ ශක්තිමත් කළ launcher flows වෙත port කරන ලද රටා.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer හි tool-choice, output-constraint සහ tool-commit රටා native Cursor executor වෙත අනුවර්තනය කරන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Codex OAuth නැවත-සත්යාපනය වෙත port කරන ලද fresh-login සහ refresh-token rotation රටා.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code සමඟ අනුකූල transform defaults සහ billing-header හැසිරීම OmniRoute හි config-driven bridge එකට සාමාන්යකරණය කරන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>එහි Grok model mappings, fake-TypeError Statsig generator, request සහ device defaults, සහ NDJSON response processor OmniRoute හි Grok Web executor වෙත වැදගත් ලෙස අනුවර්තනය කරන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged පිටුපස ඇති ප්රධාන transitive code source එක; එහි model, header, payload, Statsig සහ processor ක්රියාත්මක කිරීම් Grok Web උරුමය තුළ සංරක්ෂණය කර ඇත.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>TQZHR සහ grok2api-merged හරහා ගෙන එන ලද Grok payload සහ device defaults, Statsig generator සහ <code>result.response</code> processor සඳහා වූ මූලික MIT මූලාශ්රය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>එහි proxy-pool ස්තරය සඳහා grok2api-merged විසින් සඳහන් කළ transitive source එකක්; OmniRoute එම උරුම දැනුම්දීම සංරක්ෂණය කරන නමුත්, සීමා කළ Grok Web executor තුළ proxy-pool port එකක් බවට හිමිකම් නොකියයි.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>එහි cookie-authenticated Grok proxy සහ <code>result.response.token</code> streaming රටාව OmniRoute හි Grok Web transport සඳහා ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>එහි මුල් Grok Web implementation හි HTTP/browser upstream සැලසුම පරිශීලනය කරන ලදී; එහි සෘජු HTTP path එක GrokProxy වෙතින් ව්යුත්පන්න වන බැවින්, ස්වාධීන code port එකක් සඳහා හිමිකම් නොකියයි.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### සන්දර්භය සහ token compression — engines

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute සඳහා ආභාසය වූ ආකාරය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>වෛරල් වූ "why use many token when few token do trick" ව්යාපෘතිය — එහි caveman-speak දර්ශනය අපගේ සම්මත compression mode එකට සහ filler/condensation rules 30කට වැඩි ප්රමාණයකට බලපායි.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>ඉහළ කාර්යසාධන command-output compression — අපගේ RTK engine, JSON filter DSL, raw-output recovery සහ එකට ගොඩනැගූ RTK → Caveman pipeline සඳහා ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>ප්රතිවර්තනය කළ හැකි context-compression (SmartCrusher) — අපගේ <code>headroom</code> engine එකට සහ <code>ccr</code> retrieve-marker pattern එකට ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Prompt-compression පර්යේෂණය (LLMLingua / LLMLingua-2) — අපගේ async, code-safe, fail-open <code>llmlingua</code> engine එකට ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>අපගේ LLMLingua engine එක සඳහා worker-thread backend ලෙස භාවිතා කරන JS/ONNX port එක (MobileBERT / XLM-RoBERTa).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token compression — බ්රසීලියානු-පෘතුගීසි ව්යාකරණයට සකස් කළ pleonasm reduction සහ filler removal සහිත අපගේ pt-BR language pack එක බලගන්වයි.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>වෛරල් වූ "lazy senior dev" YAGNI-coder skill එක — අපගේ <b>less-code</b> Output Style සඳහා ආභාසය විය: Caveman හි terse prose සඳහා output-axis sibling එක වන, _උත්පාදිත_ code එක අඩු කරන smallest-working-change steering.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>එහි action-first, ADHD-friendly response style එක භාෂා පහක් පුරා OmniRoute හි concise output style එකට අනුවර්තනය කරන ලදී.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### සංක්ෂිප්ත ආකෘති, token පර්යේෂණය සහ code-aware tooling

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute සඳහා ආභාසය වූ ආකාරය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — එහි columnar, header-plus-rows model එක අපගේ tabular compaction stage එක හැඩගැස්වීය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>එහි compact graph format සහ generic-profile design එක OmniRoute හි tabular compaction සහ Headroom codec format සඳහා තොරතුරු සපයන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Headroom generic-profile codec ලෙස සෘජුවම vendored කර දිගු කළ MIT TypeScript implementation එක.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite cache + per-session context-delta — අපගේ <code>session-dedup</code> engine එකට ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-output compaction + MCP profiles — අපගේ compression bail-out discipline සහ MCP tool-manifest reduction සඳහා ආභාසය විය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Content-aware, per-file-type output compression සහ failure-aware bail-out — අපගේ per-type dispatch සහ minimum-gain skip තහවුරු කළේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Find the ghost tokens" — එහි offload + recoverable-handle pattern එක අපගේ CCR offload සංකල්පයට තොරතුරු සපයන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>අපගේ session-dedup design එකට තොරතුරු සැපයූ session-graph + cross-turn line-dedup blueprint එකක්.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust columnar-JSON + content-addressed retrieve + cross-message dedup — අපගේ <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> engine design එක සහ cache-stable "compressed form is position-independent" invariant එක තහවුරු කළේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP tool-schema/description compression — අපගේ MCP tool-manifest cardinality reduction සඳහා තොරතුරු සපයන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-style repo-map ranking — අපගේ repo-map / retrieval-ranking ගවේෂණයට තොරතුරු සපයන ලදී.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP හරහා declarative shell-output reduction — අපගේ declarative bash-output compaction තහවුරු කළේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API toolkit — string, template සහ regex literals ආරක්ෂා කරමින් parser-based comment removal සඳහා ආභාසය විය.</td></tr>
</table>

<a id="memory--rag"></a>

### මතකය සහ RAG

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබාදුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>විශ්වීය මතක ස්තරය — එහි proxy-as-write/read-boundary ආකෘතිය අපගේ මතක වාස්තු විද්යාව හැඩගැස්වීය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>ස්තරගත මතකයක් සහිත stateful agents — අපගේ Context Control & Recovery (CCR) ස්තරගත ආකෘතියට ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>නිතර නැවත සිදුවන RAG/LLM අසාර්ථකතා ආකාර 16ක ProblemMap වර්ගීකරණය — අපගේ දෝෂ නිරාකරණ මාර්ගෝපදේශයේ හවුල් පාරිභාෂික වචන මාලාව.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### ගමනාගමන පරීක්ෂාව, MITM සහ පාරදෘශ්ය proxy

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබාදුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>coding-assistant ↔ LLM ගමනාගමනයේ MITM අතුරුහසුකම්/විශ්ලේෂණය මඟින් මුල් Traffic Inspector අවශ්යතා හැඩගැස්විණි. මීට පෙර ව්යුත්පන්න කර තිබූ මොඩියුල හතරක් — SSE ඒකාබද්ධ කිරීම, සංවාද සාමාන්යකරණය, රහස් ආවරණය කිරීම සහ ශීර්ෂ පිරිසිදුකරණය — පොදු protocol ප්රමිතීන් මත පදනම් වූ ස්වාධීන clean-room ක්රියාත්මක කිරීම් මඟින් ප්රතිස්ථාපනය කර ඇත. host-passthrough පෘෂ්ඨ දෙක (<code>passthrough.ts</code> සහ <code>_internal/bypass.cjs</code>) OmniRoute-අභ්යන්තර ක්රියාත්මක කිරීම් ලෙස ස්වාධීනව වර්ගීකරණය කර ඇති අතර ඒවා එම ප්රතිස්ථාපනයේ කොටසක් ලෙස නැවත ලියා නොමැත.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>එක් එක් ක්රියාවලිය අනුව සිදුවන පාරදෘශ්ය proxy routing — අපගේ crash-safe MITM teardown, socket idle-timeouts, <code>/proc</code> ක්රියාවලි ආරෝපණය සහ TPROXY capture සඳහා ආභාසය ලබාදුන්නේය.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### ආකෘති දත්ත, නිරීක්ෂණ හැකියාව සහ UI

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබාදුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI ආකෘති පිරිවිතර, මිලකරණය සහ හැකියාවන් පිළිබඳ විවෘත දත්ත සමුදාය — අපගේ ආකෘති නාමාවලියට ස්වදේශීයව සමමුහුර්ත කර ඇත.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>අපගේ තත්ය-කාලීන Compression Studio සහ Combo/Routing Studio බලගන්වන node-පාදක graph library.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio හි සජීවී workflow-graph දෘශ්යකරණය අපගේ Studios හි තත්ය-කාලීන cascade දසුනට ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>එහි trace → span → generation නිරීක්ෂණ ආකෘතිය අපගේ Compression Studio waterfall එක හැඩගැස්වීය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio service-mesh නිරීක්ෂණ හැකියාව — Routing/Combo Studio හි අපගේ circuit-breaker badges සහ error-edge visuals සඳහා ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>අපගේ dashboard පුරා provider icons ලෙස දර්ශනය වන AI/LLM brand logos.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README භාෂා තේරීමේ මෙවලම භාවිත කරන MIT-බලපත්ර සහිත SVG flags සපයයි.</td></tr>
</table>

<a id="security"></a>

### ආරක්ෂාව

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබාදුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>ආරක්ෂිත-පෙරනිමි libraries පිළිබඳ තෝරාගත් ලැයිස්තුවක් වන අතර එය අපගේ ආරක්ෂක තේරීම් (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink) සඳහා මඟපෙන්වයි.</td></tr>
</table>

<a id="complementary-tools"></a>

### පරිපූරක මෙවලම්

<table>
  <tr><th align="left">ව්යාපෘතිය</th><th align="center">⭐</th><th align="left">එය OmniRoute වෙත ලබාදුන් ආභාසය</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>ඉල්ලීම් deduplication, හදිසි zero-cost fallback, pluggable Auto-Combo strategies සහ බහුභාෂා intent classification සඳහා ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>එහි account-aware model remapping, executable-path validation සහ plan-label හැසිරීම OmniRoute හි Antigravity runtime වෙත තොරතුරු ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>එහි සංක්ෂිප්ත quota-reset countdown ආකෘතිය OmniRoute හි අදාළ provider-limit දර්ශනයට ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>එහි ACP integrations මඟින් ස්ථාපනය කර ඇති CLI agents ස්වයංක්රීයව හඳුනාගැනීමට OmniRoute වෙත ආභාසය ලබාදුන්නේය.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build quota surface හඳුනාගත්තේය; ඉන්පසු OmniRoute සජීවී wire format එක ස්වාධීනව සත්යාපනය කර නිවැරදි කළේය.</td></tr>
</table>

<a id="license"></a>

## බලපත්රය

MIT බලපත්රය - විස්තර සඳහා [LICENSE](../../../LICENSE) බලන්න.

---

<div align="center">

**[⬆ ඉහළට ආපසු](#omniroute--the-free-ai-gateway)** · විවෘත මූලාශ්ර AI ප්රජාව වෙනුවෙන් ❤️ සමඟ නිර්මාණය කරන ලදී.

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> විසින් නිර්මාණය කරන ලදී · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT License · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- ප්රජා ප්රශ්න සහ පිළිතුරු සඳහා GitHub Discussions සක්රීය කර ඇත -->

# README (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — De gratis AI-gateway

**Gemaakt door [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Stop nooit met coderen. Elke AI-tool → 541 providers — 140+ met een gratis aanbod — via één endpoint. Claude Code, Codex, Cursor, Cline, Copilot & Antigravity naar GRATIS Claude / GPT / Gemini met automatische fallback. RTK + Caveman gestapelde compressie bespaart 15–95% tokens (~89% gemiddeld) — bereik nooit limieten. 541 AI-providers · 140+ met een gratis aanbod · 22 routeringsstrategieën · $0 om te beginnen. ~11,8B gratis tokens per maand, opgeteld over elke catalogusregel, inclusief beëindigde aanbiedingen"/>

<br/>

**~11,8B\* gratis tokens per maand. 541 providers, 78 met gratis toegang. 311 unieke gratis modellen.**

OmniRoute plaatst de gratis niveaus van tientallen AI-providers achter één `/v1` API, samen met je betaalde sleutels en elk aangepast OpenAI-compatibel of Anthropic-endpoint. Het kiest voor elk verzoek een route en gaat naar de volgende provider wanneer een provider zijn limiet bereikt. Het houdt elk quotum bij, zodat je weet wat er nog over is, en promptcompressie zorgt ervoor dat elk quotum langer meegaat. Dit alles is gratis en open source.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute-dashboard" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="Bekijk de OmniRoute-video" width="820"/>
</a>

[![npm-versie](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![npm-downloads per maand](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker-pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Laatste release](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Downloads van release-assets](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Sterren](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![Licentie: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="Installeer OmniRoute met npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Voer OmniRoute uit met Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="Download OmniRoute voor macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Download OmniRoute voor Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Download OmniRoute voor Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11,8B\* gratis tokens / maand via gratis niveaus van derden

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute-kaart voor het budget van gratis niveaus. ~11,8B gratis tokens per maand, opgeteld over elke catalogusregel, inclusief beëindigde aanbiedingen; ~135M per maand wanneer elk gedeeld quotum slechts één keer wordt geteld. Tot ~266M in je eerste maand met eenmalige aanmeldingscredits. 34 pools met een gepubliceerd quotum en 369 catalogusregels met gratis toegang achter één endpoint, catalogus gecontroleerd op 2026-12-16. De balk toont waar het werkelijke cijfer vandaan komt, met één segment per pool. Aanmeldingscredits en gratis providers zonder tokenlimiet worden afzonderlijk vermeld en nooit bij het totaal opgeteld. Live gebruikte en resterende tokens op /dashboard/free-tiers."/>

</div>

> **Alles hier is gratis. De livecatalogus vraagt om één GitHub-ster. Andere catalogi brengen US$ 19 per jaar tot US$ 49 voor levenslange toegang tot livegegevens in rekening.**
> <br/>
> <br/> **Gebruik je eigen provideraccounts.** Dit zijn gratis niveaus van derden, geen tokenuitkering van OmniRoute. Meld je aan, verkrijg inloggegevens waar een provider daar om vraagt en verbind de providers die je kunt gebruiken. Elke provider bepaalt zijn eigen limieten, beschikbaarheid en voorwaarden.
> Geanimeerde samenvatting van de live-pagina `/dashboard/free-tiers`. Hoe elk cijfer wordt geteld: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Catalogus voor het laatst gecontroleerd op 2026-12-16. De cijfers kunnen beide kanten op bewegen. Een provider beëindigt een gratis niveau en het werkelijke aantal daalt. Er komt een nieuwe bij en het stijgt. We publiceren wat de catalogus berekent, nooit een naar boven afgerond bestcasescenario.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 In 67 talen</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="Engels (en)" title="Engels (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="Portugees — Brazilië (pt-BR)" title="Portugees — Brazilië (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="Portugees (pt)" title="Portugees (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="Spaans (es)" title="Spaans (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="Frans (fr)" title="Frans (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="Italiaans (it)" title="Italiaans (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="Duits (de)" title="Duits (de)"></a>
  <a href="README.md"><img src="../../assets/flags/nl.svg" width="30" alt="Nederlands (nl)" title="Nederlands (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="Russisch (ru)" title="Russisch (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="Oekraïens (uk-UA)" title="Oekraïens (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="Pools (pl)" title="Pools (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="Tsjechisch (cs)" title="Tsjechisch (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="Slowaaks (sk)" title="Slowaaks (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="Roemeens (ro)" title="Roemeens (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="Hongaars (hu)" title="Hongaars (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="Bulgaars (bg)" title="Bulgaars (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="Deens (da)" title="Deens (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="Fins (fi)" title="Fins (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="Noors (no)" title="Noors (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="Zweeds (sv)" title="Zweeds (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="Chinees — Vereenvoudigd (zh-CN)" title="Chinees — Vereenvoudigd (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="Chinees — Traditioneel (zh-TW)" title="Chinees — Traditioneel (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="Japans (ja)" title="Japans (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="Koreaans (ko)" title="Koreaans (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="Thais (th)" title="Thais (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="Vietnamees (vi)" title="Vietnamees (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="Indonesisch (id)" title="Indonesisch (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="Maleis (ms)" title="Maleis (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Gujarati (gu)" title="Gujarati (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Marathi (mr)" title="Marathi (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tamil (ta)" title="Tamil (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Telugu (te)" title="Telugu (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="Bengaals (bn)" title="Bengaals (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="Perzisch (fa)" title="Perzisch (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="Arabisch (ar)" title="Arabisch (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="Hebreeuws (he)" title="Hebreeuws (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="Turks (tr)" title="Turks (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="Azerbeidzjaans (az)" title="Azerbeidzjaans (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="Swahili (sw)" title="Swahili (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="Grieks (el)" title="Grieks (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="Kroatisch (hr)" title="Kroatisch (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="Servisch (sr)" title="Servisch (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="Litouws (lt)" title="Litouws (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="Estisch (et)" title="Estisch (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="Lets (lv)" title="Lets (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="Sloveens (sl)" title="Sloveens (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="Maltees (mt)" title="Maltees (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="Iers (ga)" title="Iers (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Kannada (kn)" title="Kannada (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Malayalam (ml)" title="Malayalam (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Odia (or)" title="Odia (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Punjabi (pa)" title="Punjabi (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="Nepalees (ne)" title="Nepalees (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="Singalees (si)" title="Singalees (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="Birmaans (my)" title="Birmaans (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="Khmer (km)" title="Khmer (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Yoruba (yo)" title="Yoruba (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="Amhaars (am)" title="Amhaars (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="Oezbeeks (uz)" title="Oezbeeks (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="Georgisch (ka)" title="Georgisch (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="Armeens (hy)" title="Armeens (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="Bosnisch (bs)" title="Bosnisch (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### Word lid van de community

**👋 Volg de maintainer — ontvang nieuwe providers, releases & tips als eerste:**

[![Volg Diego op LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![Volg @diegosouzapw op GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brazilië](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Website](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**Vragen, tips over providers, roadmap & ondersteuning → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brazilië](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Officieel kanaal](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portaal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Sterren](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Ranglijst stergeschiedenis](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub-ranglijst](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![Open-source LLM-gateways](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="Sterrenranglijst van OmniRoute: de vijf beste open-source LLM-gateways op basis van GitHub-sterren, waarbij alleen OmniRoute bij naam wordt genoemd. Dagelijks bijgewerkt via de GitHub API."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## De gateway blijft groeien

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="De OmniRoute-releasecyclus. Voorbereidingsvenster: v3.8.50 tot v3.8.53 (registry, decompositie, headless-modus) en v3.8.54 (release-infrastructuur, laatste voorbereidingsrelease). Validatievenster, eerst fixes terwijl verbeteringen nog worden toegevoegd: v3.8.55 karakteriseringstests en grenzen, v3.8.56 canary en prestatiebaseline, v3.8.57 beveiligings- en compliancecontrole, v3.8.58 dry run van de 3.9.0-release, v3.8.59 definitieve freeze en GO/NO-GO. Daarna v3.9.0 LTS: de stable/v3-lijn, met v4 die op develop wordt geopend. Er is geen v3.8.60."/>

<p align="center"><b><a href="../../../ROADMAP.md">Roadmap</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">Releasestrategie</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO-checklist</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS-ondersteuningsvenster</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## Installeer, verbind een provider en routeer vervolgens via één endpoint

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="Vier stappen om OmniRoute te gebruiken. Installeer met npm install -g omniroute, voer omniroute uit, verbind een provider en maak een API-sleutel aan in het dashboard en roep vervolgens http://localhost:20128/v1 aan met model auto."/>

```bash
# Maak na het verbinden van een provider je OmniRoute-sleutel aan in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>Voor `auto` is een geschikte route nodig. Een nieuwe installatie kan geen geschikte doelen zonder sleutel hebben en een provider zonder sleutel kan clients van derden weigeren. Providers met de markering `tos: avoid`, waaronder Kiro, worden standaard uitgesloten van automatische routering; het verbinden van een account overschrijft die instelling niet. Raadpleeg de [Handleiding voor gratis tiers](docs/getting-started/FREE-TIERS-GUIDE.md) voordat je een provider kiest.</sub>

<sub>Quickstartscripts om te kopiëren en te plakken voor **Python, Node.js, PHP en cURL**: [`examples/quickstart/`](../../../examples/quickstart/). Stapsgewijze versie: [Snel aan de slag](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# De belofte

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="The Promise — Eén endpoint en 541 providers. Automatische fallback houdt de routering actief zolang er een andere gezonde doelprovider beschikbaar is. Zes pijlers: veerkrachtige fallback over 541 providers · tot 95% tokenbesparing bij geschikte workloads · $0 om te starten met 140+ providers met een gratis aanbod en 59 terugkerende/keyless providers die voor altijd gratis zijn · 39 CLI/agentintegraties via één configuratie · compatibiliteit met OpenAI, Claude, Gemini en de Responses API op /v1 · productiecontroles waaronder circuit breakers, TLS-stealth, MCP met 129 tools, A2A, geheugen, guardrails, evals en meer dan 65.000 statische testdeclaraties verspreid over meer dan 9.500 bijgehouden testbestanden."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# Waarom OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="Waarom OmniRoute — stop met het beheren van 10 dashboards, verlopen API-sleutels en onverwachte rekeningen. Tien dagelijkse problemen tegenover oplossingen: quota verloopt ongebruikt → maximaliseer abonnementen; rate limits tijdens het coderen → automatische fallback met 4 niveaus (Abonnement → API → Goedkoop → Gratis); tooluitvoer verbruikt tokens → RTK + Caveman-compressie (15–95%); dure API's → kostengeoptimaliseerde routering die eerst lagere prijzen voor inputtokens probeert; elke tool heeft een eigen configuratie → één endpoint, één dashboard; AI geblokkeerd → proxy met 3 niveaus + TLS-stealth; verlopen sleutels → veerkracht met 3 lagen (circuit breakers, afkoeling van sleutels, modeluitsluiting); team deelt één abonnement → sleutelgroepen met quota voor een eerlijk aandeel; prompts via de cloud van iemand anders → lokaal als uitgangspunt met AES-256-GCM-versleutelde sleutels; geen zicht op uitgaven → live-analyses (gebruik, quota, besparingen, p95-latentie)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute-aanvraagstroom: je IDE of CLI (Claude Code, Cursor, Cline…) roept één lokaal endpoint aan (http://localhost:20128/v1); de OmniRoute Smart Router (RTK + Caveman-compressie, 22 routeringsstrategieën, circuit breakers, TLS-stealth, MCP, A2A, guardrails) kan terugvallen op 4 providerlagen zolang er een geschikte gezonde bestemming beschikbaar blijft — Niveau 1 Abonnement, Niveau 2 API-sleutel, Niveau 3 Goedkoop en Niveau 4 Gratis."/>

</div>

<br/>

## Beschikbaar

Elke sectie van deze README, gegroepeerd op wat je wilt doen.

| Doel                         | Secties                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Starten**                  | [Installeren, verbinden, een provider instellen en vervolgens via één endpoint routeren](#install-connect-a-provider-then-route-through-one-endpoint) · [Snel aan de slag](#quick-start) · [Meer installatiemethoden](#more-install-methods--docker-source-pnpm-arch) · [Tokenbudget voor de gratis laag](#free-tokens) · [Talen](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Begrijpen**                | [De belofte](#the-promise) · [Waarom OmniRoute?](#why-omniroute) · [Wat OmniRoute onderscheidt](#what-sets-omniroute-apart) · [De gateway blijft groeien](#the-gateway-keeps-growing) · [Wat is er nieuw](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Routeren**                 | [Combinaties](#combos-the-flagship) · [Zonder configuratie: gebruik gewoon `auto`](#zero-config-just-use-auto) · [22 routeringsstrategieën](#routing-strategies) · [Veerkracht is ingebouwd: 3 onafhankelijke lagen](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Providers en tools**       | [AI-providers](#ai-providers) · [Elk belangrijk lab](#every-major-lab--through-one-endpoint) · [Elke dag of maand gratis](#free-every-day-or-month) · [Proefversies en registratiecredits](#trial-and-signup-credits) · [Compatibele CLI's en codeeragents](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Voer het uit**             | [Waar OmniRoute wordt uitgevoerd](#where-omniroute-runs) · [OmniCopilot voor VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray voor macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privé en lokaal als uitgangspunt](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **CLI en protocollen**       | [Volledige CLI, MCP en A2A](#full-cli-mcp-and-a2a) · [De CLI](#a-real-cli-not-just-start) · [Externe modus](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Een agent verbinden](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Tokens besparen**          | [Overzicht van compressie](#save-1595-tokens--automatically) · [Hoe het werkt](#how-it-works--pipeline-architecture--savings-math) · [De stack met 13 engines](#engine-stack) · [Uitvoerstijlen en beheer per verzoek](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Bekijk het**               | [OmniRoute in actie](#omniroute-in-action) · [Videohandleidingen](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Naslaginformatie**         | [Techstack](#tech-stack) · [Documentatie](#documentation) · [Nieuwe gebruikers](#if-you-are-new-to-omniroute) · [Operators](#if-you-are-deploying-or-operating-a-server) · [Documentatie over routering](#if-you-want-to-control-how-requests-are-routed) · [Uitgaven en quota](#if-you-want-to-track-spend-and-quota) · [Handleidingen voor providers](#if-you-are-connecting-a-specific-provider) · [Tokens en context](#if-you-want-to-save-tokens-or-add-context) · [Codeertools en CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Extensies en verkeer](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Upstream-proxy's](#if-you-route-upstream-traffic-through-proxies) · [Beveiligingsbeoordeling](#if-you-are-reviewing-security) · [Code](#if-you-want-to-understand-the-code) · [Bijdragen](#if-you-want-to-contribute) · [Notities over assets](#if-you-are-looking-for-asset-notes) |
| **Community**                | [Community en hulp](#community--help) · [Word lid van de community](#join-the-community) · [Belangrijkste bijdragers](#top-contributors) · [Op basis van samengevoegde pull requests](#external-contributors-by-merged-pull-requests) · [Op GitHub toegeschreven commits](#github-attributed-commits) · [Alle bijdragers](#1200-contributors) · [Zo draag je bij](#how-to-contribute) · [Een nieuwe versie uitbrengen](#releasing-a-new-version) · [Stars](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Ondersteuning en credits** | [OmniRoute ondersteunen](#support-omniroute) · [Sponsors](#sponsors) · [Open-sourcevrienden](#supported-by-our-open-source-friends) · [Licentie](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Dankbetuigingen**          | [Overzicht](#acknowledgments) · [Afkomst en gateway](#lineage--gateway) · [Compressie-engines](#context--token-compression--engines) · [Compacte indelingen en codebewuste tooling](#compact-formats-token-research--code-aware-tooling) · [Geheugen en RAG](#memory--rag) · [Verkeersinspectie en MITM](#traffic-inspection-mitm--transparent-proxy) · [Modelgegevens, observeerbaarheid en UI](#model-data-observability--ui) · [Beveiliging](#security) · [Aanvullende tools](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

<br/>

<a id="combos-the-flagship"></a>

## Combo's: het paradepaardje

1. **Begin met `auto`.** Stel het model in je OpenAI-compatibele client in. OmniRoute bouwt een virtuele combo op basis van verbonden providers en beoordeelt kandidaten live.
2. **Sla een combo op voor meer controle.** Kies een naam, doellijst en strategie en gebruik die naam vervolgens als model. De strategie bepaalt welk doel als eerste wordt gebruikt en hoe de overige doelen worden geprobeerd.

Een combo routeert automatisch over modellen. Bij uitgeputte quota, een providerfout of een modelblokkering probeert het volgende geschikte, gezonde doel.

<a id="zero-config-just-use-auto"></a>

### Zonder configuratie: gebruik gewoon `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Varianten passen de gewichten aan. Routing op basis van de laatst bekende goede provider blijft bij de laatst succesvolle provider totdat deze faalt; daarna worden de scores opnieuw berekend. `auto/fast` en `auto/cheap` drukken voorkeuren uit zonder het snelste of goedkoopste model te garanderen.

| Model-ID            | Gedrag                                                                                                                                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Gebalanceerde standaardgewichten.                                                                                                                                                                                                                                                                                                |
| `auto/fast`         | Geeft de voorkeur aan lage latentie en providergezondheid.                                                                                                                                                                                                                                                                       |
| `auto/cheap`        | Geeft de voorkeur aan lagere catalogusprijzen.                                                                                                                                                                                                                                                                                   |
| `auto/coding`       | Kwaliteitsgerichte gewichten voor codegeneratie.                                                                                                                                                                                                                                                                                 |
| `auto/smart`        | Kwaliteitsgerichte gewichten met 10% exploratie (standaard 5%).                                                                                                                                                                                                                                                                  |
| `auto/lkgp`         | Expliciete routing op basis van de laatst bekende goede provider, met dezelfde gewichten als `auto`.                                                                                                                                                                                                                             |
| `auto/subscription` | Gebruikt alleen live geverifieerde abonnementsquota. Geeft HTTP 503 terug wanneer er geen beschikbaar is en voorkomt gefactureerde fallback.                                                                                                                                                                                     |
| `auto/thrifty`      | Abonnement → sleutelloos → gratis → goedkoop → premium. Kan gefactureerde modellen bereiken en keert terug naar het abonnement wanneer quota en cooldown dit toestaan.                                                                                                                                                           |
| `auto/offline`      | Geeft de voorkeur aan beschikbare quota en ruimte binnen snelheidslimieten. Verzoeken gaan nog steeds naar je providers.                                                                                                                                                                                                         |
| `auto/chaos`        | Eén model per provider parallel, standaard maximaal vijf of tien wanneer dit is geconfigureerd. Eén upstream-aanroep per model. Geeft het hoogst gerangschikte antwoord terug, of het laatste succesvolle antwoord uit het panel wanneer het topmodel faalt. Gebruik `fusion` om antwoorden met een beoordelaar samen te voegen. |

Voorbeelden van categorieën en optionele niveaus zijn `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` en `auto/vision`. Als geen enkele verbonden kandidaat overeenkomt, geeft het verzoek HTTP 503 terug en blijft de pool beperkt. [Handleiding voor Auto-Combo's](./docs/routing/AUTO-COMBO.md) · [Routing met voorrang voor abonnementen](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Of bouw je eigen combo: 22 routingstrategieën

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

De CLI accepteert 15 van de 22 strategieën. Het dashboard en de combos-API accepteren alle 22.

| Strategie           | Gedrag                                                                                                                                                                                                                                                                    |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Rangschik kandidaten live met de 16-factor Auto-Combo-scorer.                                                                                                                                                                                                             |
| `cache-optimized`   | Geef de voorkeur aan het account dat waarschijnlijk de promptprefix in de cache heeft.                                                                                                                                                                                    |
| `context-optimized` | Probeer eerst het grootst bekende contextvenster.                                                                                                                                                                                                                         |
| `context-relay`     | Behoud je volgorde en geef een gesprekssamenvatting door wanneer je van account wisselt.                                                                                                                                                                                  |
| `cost-optimized`    | Sorteer op de catalogusprijs per invoertoken, met onbekende waarden achteraan. De kosten van het uiteindelijke verzoek kunnen verschillen.                                                                                                                                |
| `expiry-first`      | Verbruik quota dat waarschijnlijk verloopt: het hoogste resterende quotum per uur tot de reset komt eerst.                                                                                                                                                                |
| `fill-first`        | Blijf bij het eerste beschikbare doel totdat het uitgeput raakt of mislukt en ga dan verder met het volgende.                                                                                                                                                             |
| `fusion`            | Bevraag parallel een panel en laat een beoordelaar één antwoord samenstellen.                                                                                                                                                                                             |
| `headroom`          | Kies de meeste vrije capaciteit over vensters van 5 uur en wekelijkse vensters.                                                                                                                                                                                           |
| `jev`               | TypeSafe Jev bepaalt welke vermeldingen in je gerangschikte lijst worden uitgevoerd. Schakel `COMBO_JEV_STRATEGY_ENABLED` in om per verzoek een fragment te verzenden en betaalde TypeSafe-aanroepen te gebruiken. Als dit is uitgeschakeld, wordt je volgorde toegepast. |
| `least-used`        | Kies het doel met de minste geregistreerde verzoeken in deze combinatie.                                                                                                                                                                                                  |
| `lkgp`              | Probeer eerst de laatst succesvolle provider en behoud anders je volgorde.                                                                                                                                                                                                |
| `p2c`               | Neem twee doelen en kies op basis van succespercentage en latentie.                                                                                                                                                                                                       |
| `pipeline`          | Geef de uitvoer van elke stap door aan het volgende doel in de reeks en retourneer alleen het uiteindelijke antwoord.                                                                                                                                                     |
| `priority`          | Probeer doelen in je volgorde. Sessievastheid behoudt deze volgorde.                                                                                                                                                                                                      |
| `quota-weighted`    | Sla uitgeputte accounts over en verdeel op basis van resterend quota en belasting van lopende aanvragen.                                                                                                                                                                  |
| `random`            | Schud voor elk verzoek. Hetzelfde eerste doel kan opnieuw worden gekozen.                                                                                                                                                                                                 |
| `reset-aware`       | Beoordeel resterend quota en de tijd tot de reset over sessie- en wekelijkse vensters.                                                                                                                                                                                    |
| `reset-window`      | Probeer het account waarvan het quotavenster het eerst wordt gereset.                                                                                                                                                                                                     |
| `round-robin`       | Roteer in volgorde, standaard drie succesvolle verzoeken per doel.                                                                                                                                                                                                        |
| `strict-random`     | Deel uit een geschud kaartspel, zodat elk doel één keer als eerste wordt gekozen voordat er herhalingen plaatsvinden.                                                                                                                                                     |
| `weighted`          | Kies een eerste doel op basis van gewicht en behoud de rest als terugvalopties. De verdeling is statistisch. Gebruik `round-robin` voor strikte rotatie.                                                                                                                  |

Quotastrategieën gebruiken livegegevens wanneer providers die rapporteren, waaronder abonnementsvensters van 5 uur en wekelijkse abonnementsvensters. `fusion` en `pipeline` voeren meerdere upstream-aanroepen per verzoek uit.

De 16-factor-scorer gebruikt quota, status, kosten, latentie, taakgeschiktheid, stabiliteit, tierprioriteit, tieraffiniteit, specificiteitsovereenkomst, contextaffiniteit, cacheaffiniteit, sessiebeschikbaarheid, resetvensteraffiniteit, verbindingsdichtheid, kwaliteit en betrouwbaarheid. Gewichten variëren per profiel. Cacheaffiniteit, resetvensteraffiniteit en betrouwbaarheid hebben standaard een gewicht van nul. [Scoringsfactoren](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="Geanimeerd raster dat laat zien hoe alle 22 openbare OmniRoute-combinatierouteringsstrategieën doelen selecteren, ordenen of aan elkaar koppelen."/>

In een opgeslagen combo met `strategy: "auto"` selecteert `config.routerStrategy` `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` of `decision`. [Automatische routerstrategieën](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="Acht automatische routerstrategieën met voorbeeldkeuzes en gegroepeerde aliassen. Nadir en decision vallen terug op rules wanneer hun beslissers niet beschikbaar zijn."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### Ingebouwde veerkracht: 3 onafhankelijke lagen

Storingen worden op drie niveaus afgehandeld, zodat één defect model het account niet uitschakelt en één defect account de provider niet uitschakelt.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute-veerkracht: 3 onafhankelijke zelfherstellende lagen, de juiste laag voor de juiste storing. Laag 1, provider-circuitbreaker (hele provider): wordt alleen geactiveerd bij 408/500/502/503/504, opent na 8 storingen voor OAuth-providers of 12 voor API-key-providers, wordt na 60 sec. of 30 sec. gereset naar een HALF-OPEN-probe, lui herstel; terwijl de status OPEN is, routeert de combo opnieuw naar de volgende provider. Laag 2, verbindingscooldown (één sleutel of account): basisduur 5 sec. voor OAuth of 3 sec. voor API-sleutels, exponentiële backoff met bescherming tegen een stormloop, bij succes wordt de foutstatus gewist; één afkoelende sleutel wordt overgeslagen terwijl de overige sleutels blijven serveren. Laag 3, modellockout (één model): per-model-429-, 404- of toegangsweigeringen vergrendelen alleen dat model, nooit de hele verbinding. Terminale statussen (verbannen, verlopen, credits uitgeput) wachten op de operator; het zijn geen cooldowns."/>

#### Als een hele provider offline is

De **provider-circuitbreaker** opent na 8 (OAuth) of 12 (API-sleutel) storingen met status 408, 500, 502, 503 of 504. Combo's slaan die provider over zolang deze open is. Na 60 sec. of 30 sec. bepaalt één probeverzoek of de verbinding wordt gesloten.

#### Als één sleutel of account aan een snelheidslimiet zit

De **verbindingscooldown** zet alleen die verbinding op de reservebank, met exponentiële backoff vanaf 5 sec. (OAuth) of 3 sec. (API-sleutel). Andere sleutels voor dezelfde provider blijven serveren.

#### Als één model wordt geweigerd

De **modellockout** blokkeert alleen dat model op die verbinding na een 429, 404 of toegangsweigering voor dat model. Andere modellen op dezelfde verbinding blijven serveren.

Verbannen, verlopen en verbindingen zonder credits zijn terminale statussen, geen cooldowns: ze wachten totdat je ze herstelt.

<sub>[Auto-Combo-engine](docs/routing/AUTO-COMBO.md) · [Gids voor veerkracht](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## Wat OmniRoute onderscheidt

<img src="../../diagrams/comparison-table.svg" width="100%" alt="Wat OmniRoute onderscheidt — een gedateerde momentopname van functies versus 9router, OpenRouter, CLIProxyAPI en LiteLLM voor 13 mogelijkheden. OmniRoute: 541 providers, 140+ providers met een gratis aanbod, 22 routeringsstrategieën, tokencompressie met 13 engines, een ingebouwde MCP-server met 129 tools, het A2A-agentprotocol, persistent geheugen, guardrails, cloudagents, TLS-fingerprint-stealth, Desktop/Termux/PWA en 67 i18n-UI-lokalisaties. OmniRoute heeft een MIT-licentie en kan zelf worden gehost. Functies en aantallen van concurrenten kunnen veranderen; zie de gekoppelde methodologie."/>

<sub>📊 Volledige methodologie en details per functie versus 9router, OpenRouter, CLIProxyAPI en LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## Ondersteund door onze Open Source-vrienden

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Open Frontier Intelligence · 2.8T parameters · 1M-token context"/>
  </a>
</p>

> **Wil je lid worden als Open Source-vriend?** Dit zijn de bedrijven die open source steunen en helpen OmniRoute draaiende te houden — en we maken publiekelijk bekend waar elk token dat ze ons geven naartoe gaat. Neem contact op: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Oorspronkelijke Open Source-vriend"/>
    </td>
    <td>
      Dank aan <b>Kimi (Moonshot AI)</b>, onze oorspronkelijke Open Source-vriend, voor de steun aan dit project! Kimi is het AI-lab achter de open-weight-modelreeksen K2 en K3 — <b>Kimi K3</b> biedt een contextvenster van 1M tokens, native vision en programmeren op frontierniveau tegen een fractie van de prijzen van gesloten modellen, en werkt direct met Claude Code, Codex en elke programmeertool die OmniRoute ondersteunt.
      <br/><br/>
      <b>Waar Kimi's steun voor zorgt:</b> De API-credits van Kimi maken OmniRoute's door AI gevalideerde release-pipeline mogelijk — de fase <i>mergevalidatie mogelijk gemaakt door Kimi K3</i>, waarin elke pull request wordt beoordeeld voordat deze wordt uitgebracht — en ondersteunen daarnaast de dagelijkse featureontwikkeling. Eersteklas Kimi-ondersteuning is op beide manieren beschikbaar: via de directe <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) en via het <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code-programmeerplan</a> (OAuth en API-sleutel). OmniRoute is ook het eerste Braziliaanse open-sourceproject in Kimi's ondersteuningsprogramma. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Ontvang een Kimi API-sleutel met 15% extra credits →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Open Source-vriend"/>
    </td>
    <td>
      Dank aan <b>Cheaper Inference</b>, een Open Source-vriend van OmniRoute, voor de steun aan dit project! Cheaper Inference is een op kosten gerangschikte gateway die 42 frontiermodellen doorverkoopt — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok en MiniMax — via één met OpenAI compatibel eindpunt, waarbij elk verzoek wordt doorgestuurd naar de goedkoopste geschikte provider zonder ooit meer in rekening te brengen dan de openbare prijs van de maker van het model.
      <br/><br/>
      <b>Eersteklas ondersteuning in OmniRoute:</b> Chat Completions, het native <code>/v1/responses</code>-eindpunt, vision, toolaanroepen en 3 beeldmodellen (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, bereikbaar als <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Ontvang een API-sleutel →</b></a>
    </td>
  </tr>
</table>

<sub>Links met de tag <code>aff=omniroute</code> zijn partnerlinks. Ze financieren het project zonder extra kosten voor jou.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Affiliates-promotie</b> — gratis aanmeldcoupons van providers die ons niet sponsoren (klik om uit te vouwen)</sub></summary>

<sub><i>Deze sectie is uitsluitend bedoeld voor verwijzings- en kortingscodes. Gesponsorde samenwerkingen staan hierboven bij <b>🤝 Ondersteund door onze Open Source-vrienden</b>. OmniRoute heeft geen sponsoring of samenwerking met de providers die hier worden vermeld — dit zijn openbare coupons die iedereen kan gebruiken.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Verwijzingslink (officiële site: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>dagelijks $25 tegoed bij het inchecken</b>, en aanmeldingen met een uitnodigingscode ontvangen nog eens $50 (gecontroleerd op 2026-11-28; gratis server, verwacht een hogere latentie — het beste voor testen, niet voor productie). Eersteklas ondersteuning in OmniRoute sinds <b>v3.8.50</b>: Chat Completions, het met Anthropic compatibele wire-formaat en het met OpenAI compatibele pad. De openbare modellijst vermeldt momenteel <code>gpt-6.1-sol</code> en <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Aanmelden →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Affiliate-link — OmniRoute heeft geen sponsoring of samenwerking met deze provider.</i></sub>
    </td>
  </tr>
</table>

<sub>Ken je nog een provider met een royale gratis aanmeldcoupon waar OmniRoute-gebruikers baat bij hebben? Open een issue en we voegen deze hier toe.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## Steun OmniRoute

OmniRoute heeft een MIT-licentie en wordt in alle openheid onderhouden. Als het je tijd of geld bespaart, zijn dit manieren om te helpen het onafhankelijk te houden. Sponsoring heeft nooit invloed op de routering: het koopt zichtbaarheid, geen rangschikking.

<table>
  <tr><th align="left">Methode</th><th align="left">Geschikt voor</th><th align="left">Link</th></tr>
  <tr><td nowrap><b>Geef de repository een ster</b></td><td>Gratis en het vergroot de zichtbaarheid</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Geef OmniRoute een ster</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Eenmalig of maandelijks. Geen platformkosten voor sponsoring vanuit persoonlijke accounts</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Snelle eenmalige bijdrage, de donateur hoeft zich niet te registreren</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Klein, informeel gebaar</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Periodiek, beheerd door een non-profitorganisatie</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>bedrijven, facturen</sub></td><td>Komt binnenkort: de collective wacht op goedkeuring van een fiscale host en accepteert nog geen bijdragen</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazilië)</td><td>Direct, zonder kosten</td><td>Sleutel en QR hieronder</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero volgt binnenkort)</td><td>Adressen hieronder</td></tr>
</table>

### Sponsoring als bedrijf

Bedrijven kunnen vandaag sponsoren via een GitHub-organisatieaccount met GitHub Sponsors, dat facturering op rekening voor organisaties biedt. De [Open Collective-pagina](https://opencollective.com/omniroute) is ingericht voor bedrijven die facturen en openbare boekhouding nodig hebben, maar wordt pas geopend nadat een fiscale host goedkeuring heeft gegeven. De fiscale behandeling hangt af van die host en van je land. OmniRoute belooft niet dat een bijdrage fiscaal aftrekbaar is.

### PIX (Brazilië)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR-code"/>

Sleutel (willekeurig): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix kopiëren en plakken:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">Munt</th><th align="left">Netwerk</th><th align="left"><img width="2000" height="0" alt=""> Adres</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Adres volgt binnenkort</td></tr>
</table>

> [!IMPORTANT]
> Stuur elke munt uitsluitend via het weergegeven netwerk. Een transactie via het verkeerde netwerk kan ertoe leiden dat het geld verloren gaat.

Een bug gevonden of feedback? Open een [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Opmerkingen voor ontwikkelaars:</strong> Het project kan tijdens npm install/postinstall lokaal een <code>.env</code>-bestand genereren voor het gemak van ontwikkelaars. Dit bestand wordt bewust genegeerd via <code>.gitignore</code> en mag nooit worden gecommit. Als het per ongeluk wordt gecommit, roteer dan alle blootgestelde geheimen en verwijder het bestand uit de geschiedenis. Zie <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> voor richtlijnen voor het beheren van lokale omgevingsbestanden en geheimen.</p>

## OmniRoute Radar

Radar houdt de ondertekende catalogus met gratis aanbiedingen actueel tussen releases. De live Radarcatalogus en de offers club zijn gratis. In ruil daarvoor vragen we om een ster op GitHub. Synchronisatie is opt-in. Zodra deze is ingeschakeld, downloadt OmniRoute de ondertekende feeds en ziet de feedservice je IP-adres. OmniRoute stuurt je GitHub-token eenmaal om je ster te verifiëren, en vervolgens bij elke synchronisatie een pass met je GitHub-gebruikers-ID en login. Stemmen op een promotie verstuurt een willekeurige installatie-ID. Radar ontvangt nooit prompts, antwoorden, modelverkeer, providerreferenties of providerconfiguratie ([wat Radar ontvangt](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

De bovenstaande aantallen komen uit de catalogus die met deze release is meegeleverd. Radar kan tussen releases door nieuwere gegevens tonen. Elke week worden nieuwe gratis aanbiedingen en promoties toegevoegd. Bekijk het werkelijke aantal groeien op Radar.

**[Open de Radar-pagina →](https://radar.omniroute.online/)** · **[Hoe Radar werkt →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## Wat is er nieuw

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

Laatste release. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Budgetregels.** Stel bestedingslimieten per persoon in voor API-keygroepen, met gedeelde pools en persoonlijke overschrijvingen. Er verandert niets totdat je een regel maakt. [Budgetregels](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6-modellen.** Claude Opus 5.6 en Claude Sonnet 5.6 zijn beschikbaar op Anthropic, Claude Code, Amazon Bedrock en Vertex AI. De standaardmodellen blijven hetzelfde. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Persistent redeneren.** Schakel de persistente modus in op `/v1/responses` voor de Codex-appserver en verbindingen met OpenAI API-sleutels, zodat één verzoek maximaal 24 uur kan blijven redeneren. Gebruik streaming in deze versie. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** Stel `omp` in en start het vanuit de CLI, en kies in het dashboard een model voor elk van de rollen. [CLI-integraties](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Zoeken en OCR.** Gebruik de DeepSeek Search- en Fetch-API's, of stuur documenten naar OCR.space, LlamaParse, Datalab, Unstructured en Nutrient. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Spraak en lokale modellen.** Tekst-naar-spraak voegt Azure AI Speech, Vercel AI Gateway en lokale Ollama toe. Jan, KoboldCpp, GPT4All, SGLang en TabbyAPI worden toegevoegd als lokale chatruntimes. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Operaties.** Een webhook vermeldt het account waarvoor de authenticatie is mislukt. Wanneer de server weinig resources heeft, worden achtergrondverzoeken geweigerd vóór interactieve verzoeken. [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` voor codeertools, kosten- en tokenlimieten per API-sleutel, optioneel aanmelden met een passkey, een optionele quotapagina voor houders van een sleutel, tijdgebaseerde combinatieschema's en een Radar waarvoor geen supportersleutel meer nodig is. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Accountvoorkeuren voor Auto-combinaties, de strategieën `expiry-first` en `jev`, combinaties per endpoint, herbruikbare API-sleutelbeleidsregels en aanmelden met ChatGPT of Microsoft 365 Copilot. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Vernieuwd dashboard, kostenplaatsen voor teams, Entra ID voor API-toegang, tweefactorauthenticatie voor dashboardaanmelding en Kubernetes-manifesten. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headlessmodus, filters voor modeldetectie, modelvastlegging per sleutel, de Nadir-router en de LLMLingua-compressiesidecar. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Routering met abonnementen als eerste keuze, de strategie `quota-weighted`, het orkestratiedashboard, uitgebreide taalondersteuning en de OpenCode v2-plugin. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, de opt-in-Radarcatalogus, vlootdelegatie met OmniConductor en ondersteuning voor het verbinden van de desktopapp met een actieve server. [Release-opmerkingen](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Bekijk [CHANGELOG.md](CHANGELOG.md) voor alle wijzigingen en [ROADMAP.md](../../../ROADMAP.md) voor gepland werk.

<br/>

<a id="compatible-clis--coding-agents"></a>

## Compatibele CLI's en codeeragents

De dashboardcatalogus bevat **39 integraties** (28 codeertools en 11 agents). Het CLI-manifest voegt Gemini CLI toe, dat wordt gestart met `omniroute run`, en vier tools die alleen kunnen worden gedetecteerd. Van al deze tools kunnen er **8** worden gestart met `omniroute run`, kunnen **12** worden ingesteld met `omniroute configure` en hebben **16** een speciale opdracht `setup-*`. Kies het pad dat past bij wat u wilt doen.

### Als u een tool met één opdracht wilt starten

`omniroute run` start de tool met de URL en sleutel van OmniRoute in de omgeving. Er wordt niets naar schijf geschreven.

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

# Of kies interactief een provider en model en schrijf de eigen configuratie van de tool:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

Elke opdracht gebruikt de actieve externe context (`omniroute connect <host>`). `--dry-run` toont de exacte omgeving en argumenten zonder iets uit te voeren, en met `--api-key-env NAME` blijft de sleutel uit je shellgeschiedenis. Qwen Code, Gemini CLI en Oh My Pi worden uitgevoerd in een tijdelijke homedirectory die bij het afsluiten wordt verwijderd. WhyCodes leest zijn provider uitsluitend uit `config.toml`, dus voer `setup-whycodes` eenmaal uit vóór `run whycodes`. → [CLI-integraties](docs/guides/CLI-INTEGRATIONS.md)

### Als u wilt dat OmniRoute de configuratie van de tool schrijft

Met `omniroute configure <tool>` kunt u een provider en model kiezen, waarna het configuratiebestand van de tool zelf wordt geschreven. Alle acht startdoelen ondersteunen dit, plus de vier onderstaande tools. Vier andere tools hebben in plaats daarvan een speciale opdracht `setup-*`.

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

| <img width="2000" height="0" alt=""> Tool                                                    | Opdracht                       | Wat het schrijft                             |
| -------------------------------------------------------------------------------------------- | ------------------------------ | -------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                      |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                         |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                      |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                        |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json             |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                            |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                  |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                      |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json               |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                      |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive-authenticatieprofiel                   |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Niets; drukt de Cursor-instellingsstappen af |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo-import-JSON en autoImport-verwijzing     |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                   |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                            |

### Als je hulpprogramma alleen een basis-URL accepteert

Deze catalogusvermeldingen hebben een handleiding per hulpprogramma in het dashboard. Stel de OpenAI- of Anthropic-compatibele basis-URL van het hulpprogramma in op `http://localhost:20128/v1` en gebruik een OmniRoute API-sleutel. Drie daarvan (Factory Droid, Cursor Agent CLI en Warp AI) bieden slechts gedeeltelijke ondersteuning voor een aangepaste basis-URL.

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="Aangepaste CLI"/><br/><sub><b>Aangepaste CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Als je tool geen instelling voor de base-URL heeft of alleen wordt gedetecteerd

Deze tools accepteren geen aangepaste base-URL. ZCode maakt verbinding via de lokale appserver, Antigravity en Kiro via de MITM-doelen van OmniRoute, en Hermes heeft alleen een handleidingvermelding (gebruik Hermes Agent om de base-URL in te stellen). Amp, Devin CLI, Qoder CLI en Windsurf worden op je computer gedetecteerd, maar staan niet in de catalogus.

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

### Ook werkend gemeld

deyin.ai en Zoo Code staan niet in de catalogus of het CLI-manifest. Configureer ze als generieke OpenAI-compatibele clients.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Grijze teksttegels verwijzen naar tools waarvan het pictogram niet in deze repository is opgeslagen; het zijn tijdelijke aanduidingen en niet de logo's van de projecten. Installatie per tool → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode-pakketten: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, geïnstalleerd met `omniroute setup opencode`) en [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Het oudere `@omniroute/opencode-provider` is verouderd.</sub>

<a id="ai-providers"></a>

## 541 AI-providers, 78 met gratis toegang

Elk getal telt iets anders. Geen enkel getal wordt bij een ander opgeteld.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="Wat elk getal telt. 541 geregistreerde providers. 140+ gemarkeerd met een gratis aanbod. 78 met gratis toegang: 75 met een API-sleutel, 1 zonder sleutel, 2 via een toolaccount en 0 via een webchat. 369 catalogusregels met gratis toegang, 311 verschillende gratis modellen, 40 terugkerende of sleutelvrije providers en 34 pools met een gepubliceerde quota. ~11.8B gratis tokens per maand als elke catalogusregel wordt opgeteld, inclusief beëindigde aanbiedingen; ~135M per maand als elke gedeelde quota één keer wordt geteld."/>

<sub>Chatcatalogus: statische modellijsten van 255 van de providers, 3,335 provider/model-paren, 1,614 verschillende onbewerkte model-ID's.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### Elk belangrijk lab — via één endpoint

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

<sub>18 van de 541 geregistreerde providers worden weergegeven. Bekijk ze allemaal in de [Providerreferentie](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

<a id="free-every-day-or-month"></a>

### Elke dag of maand gratis

Deze providers bieden terugkerende of sleutelvrije gratis toegang.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Terugkerend<br/>Kilo Auto Free, Tencent Hy3<br/>12 gratis modellen, geen gepubliceerde tokenlimiet</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>Terugkerend<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Ongeveer 200 verzoeken/dag</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Terugkerend<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Geen gepubliceerde tokenlimiet</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Terugkerend<br/>ERNIE 4.0 8K<br/>Geen gepubliceerde tokenlimiet</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>Zonder sleutel<br/>24 modellen, geen sleutel<br/>Anonieme toegang wordt naar beste kunnen geleverd</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>Dagelijks<br/>9 modellen<br/>10K Neurons/dag</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Terugkerend<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Ongeveer 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Dagelijks<br/><code>:free</code>-modellen<br/>Een eenmalige opwaardering van $10 verhoogt de limiet naar 1.000 verzoeken/dag</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Terugkerend<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Beperkt door een snelheidslimiet, geen gepubliceerde tokenlimiet</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Dagelijks<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Dagelijkse limiet per model</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Maandelijks<br/>Command A-familie<br/>Ongeveer 800K tokens/maand</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Maandelijks<br/>morph-v3-large, morph-v3-fast<br/>200 verzoeken/maand</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### Proefversies en aanmeldingscredits

Deze proefversies en aanmeldingscredits zijn eenmalige aanbiedingen die opraken of verlopen.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Eenmalig tegoed van $5, 30 dagen geldig. Kaart vereist.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Aanmeldingscredits voor 9 modellen</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>$0-modellen vermeld door SiliconFlow<br/>$1 tegoed plus $0-modellen na identiteitsverificatie</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M tokens bij aanmelding, geen kaart vereist</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 starttegoed</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5 proeftegoed</sub></td>
  </tr>
</table>

Limieten en geschiktheidsvoorwaarden van providers veranderen; controleer de provider voordat je op een quotum vertrouwt. Volledige catalogus → [Providerreferentie](docs/reference/PROVIDER_REFERENCE.md) · Limieten, pools en de budgetberekening → [Gratis niveaus](docs/reference/FREE_TIERS.md) · Livegebruik → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## Waar OmniRoute draait

> Eén server, overal beschikbaar: een globale npm-installatie, een container, een desktopapp, de macOS-menubalk of een Android-telefoon. Clients maken er vervolgens vanuit de browser, VS Code of OpenCode verbinding mee.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm-downloads per maand"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker-pulls van diegosouzapw/omniroute en cheaperinference/omniroute samen"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="Downloads van GitHub-release-assets"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot-versie op Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="Downloads van OmniRouteTray-DMG's"/></a>
</p>

### De server uitvoeren

<table>
  <tr><th align="left">Platform</th><th align="left">Installatie</th><th align="left">Opmerkingen</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS en Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> of <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> en <code>linux/arm64</code>. Eerdere images en het <code>next</code>-kanaal blijven beschikbaar via <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> of Quadlet</td><td align="left">Kant-en-klare units in <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Headless server / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Alleen API, dashboard uitgeschakeld. Versterkte Compose-bundel in <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Desktopapp (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Downloaden via Releases</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel en Apple Silicon), Linux <code>.AppImage</code> en <code>.deb</code> (x64 en arm64)</td></tr>
  <tr><td align="left" nowrap><b>Systeemvak vanuit de CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows en grafisch Linux. Het systeemvakmenu opent het dashboard en de logboeken, schakelt automatisch starten in of uit en stopt de server</td></tr>
  <tr><td align="left" nowrap><b>macOS-menubalk (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Community-app. Beheert de server en werkt deze automatisch bij. Apple Silicon, macOS 13+. <a href="#omniroutetray">Details hieronder</a></td></tr>
  <tr><td align="left" nowrap><b>Linux-systeemvak (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">Installeren vanuit de repository</a></td><td align="left">Community-app. KDE Plasma 6-widget, plus een Qt-systeemvak voor GNOME, XFCE en tiling-windowmanagers. Houdt toezicht op de server en toont quota en logboeken. Getest door de auteur op KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Geen root nodig. Vereist Node 22.x of 24.x+ en buildtools voor native modules. Schakel batterijoptimalisatie uit om de server actief te houden</td></tr>
  <tr><td align="left" nowrap><b>Vanuit de broncode</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Werk eraan en draag bij</td></tr>
</table>

> [!NOTE]
> **Node.js is de ondersteunde runtime.** Dankzij een compatibiliteitspad dat zonder garanties wordt geleverd, kan `bun install -g omniroute` starten met `bun:sqlite`, maar dit biedt niet dezelfde ondersteuningsgarantie.

### Verbinding maken met een actieve server

<table>
  <tr><th align="left">Client</th><th align="left">Methode</th><th align="left">Opmerkingen</th></tr>
  <tr><td align="left" nowrap><b>Browser / PWA</b></td><td align="left" nowrap>Open het dashboard → "Aan startscherm toevoegen" / "App installeren"</td><td align="left">Android, iOS en desktopversies van Chrome/Edge. Draait in volledig scherm en slaat statische assets in de cache op; de server moet bereikbaar blijven voor routering</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Installeer de extensie <b>OmniCopilot</b></td><td align="left">OmniRoute-modellen in de systeemeigen Copilot Chat-modelkiezer. <a href="#omnicopilot">Details hieronder</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> of <code>@omniroute/opencode-provider</code></td><td align="left">Schrijft de OpenCode-providerconfiguratie voor je gateway</td></tr>
</table>

### Distributieoverzicht

Verzameld op 2026-12-23.

| Maatstaf                                    |     Aantal | Bereik                                                                                                   |
| ------------------------------------------- | ---------: | -------------------------------------------------------------------------------------------------------- |
| npm-downloads, afgelopen 30 dagen           |   249,000+ | `omniroute`, de 30 dagen vóór de verzameldatum                                                           |
| Docker-pulls, beide images                  | 2,688,000+ | `diegosouzapw/omniroute` en `cheaperinference/omniroute`, sinds februari 2026                            |
| Downloads van alle GitHub-release-assets    |   775,000+ | Installatieprogramma's plus updatemanifesten, bronarchieven, SBOM's en optionele pakketten               |
| Discord-leden                               |      2,578 | Leden van de Discord-server van het project                                                              |
| Telegram-leden                              |      2,414 | Leden van de Telegram-groep van het project                                                              |
| WhatsApp-volgers                            |        379 | Volgers van het WhatsApp-kanaal van het project                                                          |
| npm-downloads sinds eerste publicatie       | 1.450.000+ | `omniroute`, 14 februari – 15 november 2026                                                              |
| Docker-pulls, historisch image              |  2.167.893 | `diegosouzapw/omniroute`, februari – 29 november 2026                                                    |
| Docker-pulls, image van organisatie         |      7.906 | `cheaperinference/omniroute`, het officiële image, 16 – 29 november 2026                                 |
| Downloads van desktopinstallatieprogramma's |   201.000+ | Release-assets die eindigen op `.exe`, `.dmg`, `.AppImage` of `.deb`, 283 releases, per 16 november 2026 |
| OmniCopilot, VS Code Marketplace            |    54.400+ | Marketplace-statistiek `install`, per 2 december 2026                                                    |
| OmniCopilot, Open VSX                       |    23.800+ | Open VSX `downloadCount`, per 2 december 2026                                                            |
| OmniRouteTray DMG-downloads                 |     1.600+ | Alle releases van `zoispag/omniroute-tray`, per 16 november 2026                                         |

<sub>De verzamelaar werkt de eerste zes rijen dagelijks bij; elke resterende rij is een handmatige peiling met een datum in de cel Scope. Downloads, installaties en pulls zijn geen unieke gebruikers, en leden en volgers worden per kanaal geteld. Elke rij behoudt zijn eigen scope, dus de rijen worden niet bij elkaar opgeteld. Bronnen: npm Downloads API, Docker Hub API, GitHub Releases API, ledentellingen van Discord, Telegram en WhatsApp, Visual Studio Marketplace Gallery API, Open VSX API. De badges hierboven worden live bijgewerkt.</sub>

<sub>Handleidingen: [Docker](docs/guides/DOCKER_GUIDE.md) · [Headless-modus](../../guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Tray in de menubalk](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute in de native Copilot Chat van VS Code

> Geen nieuwe zijbalk en geen nieuwe chatinterface. Elk chatmodel dat je OmniRoute aanbiedt, verschijnt in de **modelkiezer van Copilot Chat die je al gebruikt**, en de agentmodus, toolaanroepen, MCP-servers en aangepaste instructies van Copilot blijven werken voor het model dat je kiest.

Installeer **OmniCopilot**, start je OmniRoute-server (de extensie gebruikt standaard `http://localhost:20128`), open vervolgens Copilot Chat → modelkiezer → **Manage Models…** → **OmniRoute** en vink de gewenste modellen aan. In de editor kun je ook de weergave **Extensions** openen, zoeken naar **"OmniRoute"** en op **Install** klikken.

<table>
  <tr><th align="left">Winkel</th><th align="left">Installatie</th><th align="left">Editors</th><th align="right">Momentopname, 2 dec 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable en Insiders</td><td align="right">54.400+ installaties</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23.800+ downloads</td></tr>
</table>

<sub>Huidige release in beide stores: <b>1.5.5</b> (gepubliceerd op 13 december 2026). Marketplace-installaties en Open VSX-downloads zijn verschillende statistieken en worden niet bij elkaar opgeteld. Een fork moet de chat-provider-API van VS Code implementeren om de modellen zichtbaar te maken.</sub>

<table>
  <tr><th align="left">Mogelijkheid</th><th align="left">Wat je krijgt</th></tr>
  <tr><td align="left" nowrap><b>Agentmodus en tool-aanroepen</b></td><td align="left">Werkt met de native API voor taalmodelproviders van VS Code, waardoor de agentmodus, tools, MCP-servers en instructies van Copilot ongewijzigd werken. MCP-toolnamen van meer dan 64 tekens worden tijdens verzending verkort en daarna hersteld</td></tr>
  <tr><td align="left" nowrap><b>Visie</b></td><td align="left">Modellen die in de OmniRoute-catalogus als geschikt voor vision zijn gemarkeerd, accepteren afbeeldingsbijlagen in de chat</td></tr>
  <tr><td align="left" nowrap><b>Streaming van redeneringen</b></td><td align="left">Denkmodellen tonen hun redenering boven het antwoord terwijl dit wordt gestreamd. In VS Code 1.120+ verstuurt een menu voor <b>Inspanningsniveau voor denken</b> <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Prijzen en combinaties in de kiezer</b></td><td align="left">Elk model toont zijn prijs en contextvenster. OmniRoute-combinaties verschijnen als modellen, met hun strategie en stappen</td></tr>
  <tr><td align="left" nowrap><b>Verbinding en gebruik</b></td><td align="left">Punt in de statusbalk, percentage van de dagelijkse limiet en een paneel in de activiteitenbalk met de uitgaven van je sleutel en provideroquota (hiervoor is een OmniRoute-server op v3.8.50 of nieuwer nodig)</td></tr>
  <tr><td align="left" nowrap><b>Sleutels veilig bewaard</b></td><td align="left">API-sleutel in VS Code SecretStorage (OS-sleutelhanger), gekoppeld aan de server waarvoor deze is opgeslagen. Optionele sleutel per werkruimte</td></tr>
  <tr><td align="left" nowrap><b>CLI's voor coderen</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> schrijft OmniRoute-profielen voor Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode en meer</td></tr>
  <tr><td align="left" nowrap><b>Dashboard in een tabblad</b></td><td align="left">Opent het OmniRoute-dashboard in een editor-tabblad wanneer de server is gebouwd met <code>DASHBOARD_ALLOW_EMBED=vscode</code>; anders wordt de browser gebruikt</td></tr>
  <tr><td align="left" nowrap><b>42 talen</b></td><td align="left">De interface van de extensie volgt de weergavetaal van VS Code</td></tr>
</table>

> [!NOTE]
> **Vereisten.** OmniCopilot heeft **VS Code 1.104+** nodig. Vanaf **VS Code 1.122** werken providermodellen zonder GitHub-aanmelding of Copilot-abonnement; oudere versies hebben ook een aangemeld Copilot-abonnement nodig. Inline-aanvullingen en functies op basis van embeddings vallen buiten de provider-API en hebben nog steeds GitHub Copilot nodig. Bij Copilot Business/Enterprise kunnen beheerders externe modelproviders uitschakelen. Gebruik bij upstream volgt de eigen prijzen en quota van elke provider.

<sub>Bron, issues en releases: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Installatie, aantallen in de kiezer, dashboardtabblad en probleemoplossing: [VS Code Copilot Chat-handleiding](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute in de macOS-menubalk

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** houdt `omniroute serve` actief vanuit de menubalk: de server wordt gestart, blijft actief na herstarts en wordt ter plekke bijgewerkt, zonder dat er een terminal geopend hoeft te blijven. Gebouwd met [Tauri v2](https://v2.tauri.app/), met een eigen ondertekende Node 24-runtime en een installatie van OmniRoute die eigendom is van de app. De bestaande configuratie en database in `~/.omniroute/` worden gedeeld.

<table>
  <tr><th align="left">Functie</th><th align="left">Wat deze doet</th></tr>
  <tr><td align="left" nowrap><b>Serverbewaking</b></td><td align="left">Start <code>omniroute serve</code> of neemt een al actieve instantie over; herstarten met één klik</td></tr>
  <tr><td align="left" nowrap><b>Gatewaystatus</b></td><td align="left">Actieve providers, p95-latentie, prompt-cachepercentage en geopende circuitbreakers in één statusregel</td></tr>
  <tr><td align="left" nowrap><b>Quota</b></td><td align="left">Balken voor provideroquota en Claude-sessie-/wekelijkse limieten met aftellende resets, weergegeven als % resterend of % gebruikt; verberg accounts die je niet nodig hebt</td></tr>
  <tr><td align="left" nowrap><b>Kosten en trend</b></td><td align="left">Uitgaven voor Vandaag, Gisteren, 1D, 7D of 30D, in dollars of tokens, plus een sparkline voor 30 dagen gebruik</td></tr>
  <tr><td align="left" nowrap><b>Automatisch bijwerken</b></td><td align="left">Installeert nieuwe OmniRoute-releases ter plekke: gefaseerde installatie, atomische wissel, terugdraaien bij fouten. Geeft ook een nieuwere tray-release aan</td></tr>
  <tr><td align="left" nowrap><b>Diagnose, logs, dashboard</b></td><td align="left">Diagnostiek met één klik, serverlogs en het dashboard via de poortlink</td></tr>
  <tr><td align="left" nowrap><b>Alleen tray, starten bij aanmelden</b></td><td align="left">Geen dockpictogram; volgt de actieve Space, inclusief schermvullende apps; optioneel starten bij aanmelden</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura of nieuwer. Nieuwste release <b>v0.1.22</b>; <b>meer dan 1.600 DMG-downloads</b> voor alle releases samen per 16 november 2026. Liever downloaden? Haal de <code>.dmg</code> op via <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a>; de build is ad-hoc ondertekend, dus voer eenmaal <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> uit (Homebrew doet dit voor je).<br/>Een communityproject van <a href="https://github.com/zoispag">@zoispag</a> (MIT), geen officiële OmniRoute-release.</sub>

<br/>

<a id="private--local-first"></a>

## Privé en local-first

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Privé en local-first — de gateway en het besturingsvlak van OmniRoute draaien op je computer. Prompts worden verzonden naar de upstream-provider die voor elk verzoek is geselecteerd; OmniRoute voegt geen gehoste hop voor promptverwerking toe en telemetrie is standaard uitgeschakeld; de standaardcontroles op updates en catalogi zijn alleen-lezen. Referenties worden at rest versleuteld met AES-256-GCM wanneer STORAGE_ENCRYPTION_KEY is ingesteld (de CLI, de startscripts, de Docker-image en de desktopapp genereren deze bij de eerste uitvoering); zonder de sleutel worden ze als platte tekst opgeslagen; de beschikbare controles omvatten API-sleutelafbakening, IP-filtering, snelheidslimieten, bescherming tegen promptinjectie, het opschonen van upstream-headers, optionele PII-redactie, opgeschoonde fouten en een lokaal SQLite-auditspoor. OmniRoute heeft een MIT-licentie en kan zelf worden gehost."/>

<sub>📖 [Autorisatie](docs/architecture/AUTHZ_GUIDE.md) · [Beveiligingsmaatregelen](docs/security/GUARDRAILS.md) · [Compliance](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## Volledige CLI, MCP en A2A

> OmniRoute wordt geleverd met een opdrachtregelclient met **91 opdrachten en opdrachtgroepen op het hoogste niveau** (754 opdrachten inclusief subopdrachten), een **MCP-server met 129 tools en 34 scopes**, en een **A2A-agent met 6 vaardigheden**. Scripts, terminals en AI-agents kunnen allemaal dezelfde gateway gebruiken.

<a id="a-real-cli-not-just-start"></a>

### Een echte CLI, niet alleen `start`

```bash
omniroute                 # start de gateway en het dashboard (poort 20128)
omniroute setup           # begeleide wizard voor de eerste uitvoering
omniroute repl            # interactieve chat in de terminal (/model /combo /skill /memory)
omniroute chat "hello"    # eenmalige prompt; leest ook --file of --stdin
omniroute doctor          # controleer configuratie, database, poorten, Node-runtime en native afhankelijkheden
```

De globale vlag `--output table|json|jsonl|csv` maakt dezelfde opdrachten bruikbaar vanuit scripts en CI.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### Modus op afstand: de CLI op je laptop, OmniRoute op een server

Log één keer in op een externe server. De CLI slaat deze op als een **context**, waarna latere opdrachten tegen die server worden uitgevoerd totdat je terugschakelt.

```bash
omniroute connect omniroute.example.com          # vraagt om het wachtwoord en slaat een token met beperkte scope op als context
omniroute models                                 # wordt uitgevoerd tegen de externe server
omniroute configure codex                        # kiest een extern model en schrijft een lokaal Codex-profiel
omniroute tokens create --name ci --scope read   # maakt een beperkter token aan voor een andere machine
omniroute contexts use default                   # schakelt terug naar de lokale server
```

| Tokenscope | <img width="2000" height="0" alt=""> Wat het toestaat                             |
| ---------- | --------------------------------------------------------------------------------- |
| `read`     | Lijsten en inspecteren: modellen, status, logs, gebruik                           |
| `write`    | `read` plus configureren en toepassen: clientinstellingen, sleutels, configuratie |
| `admin`    | `write` plus beheren: tokens, providers, services, beleid                         |

Bij een kale host worden `http://` en poort 20128 gebruikt; geef een volledige `https://`-URL door wanneer de server achter TLS staat. Routes die processen kunnen starten blijven uitsluitend aan loopback gebonden, ongeacht het token.
<sub>[Handleiding voor de modus op afstand](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="Geanimeerde terminaldemo van de OmniRoute CLI waarop omniroute providers list, omniroute combo list en omniroute health met voorbeeldgegevens worden uitgevoerd, boven een ticker met de 91 opdrachten en groepen op het hoogste niveau: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate en meer."/>

</div>

<a id="connect-an-agent"></a>

### Een agent verbinden

Een agent, of je eigen code, kan routing, providers, combo's, cache, compressie en geheugen aansturen via een van deze interfaces. HTTP-paden worden door de gateway aangeboden, standaard op `http://localhost:20128`.

| Interface               | Endpoint of opdracht       | Gebruik dit voor                                                                            |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| MCP via stdio           | `omniroute --mcp`          | Claude Desktop, Cursor en andere lokale MCP-clients                                         |
| MCP via Streamable HTTP | `/api/mcp/stream`          | Externe MCP-clients: 129 tools, 34 scopes, elke aanroep wordt naar het auditlog geschreven  |
| MCP via SSE             | `/api/mcp/sse`             | Clients die nog steeds het SSE-transport gebruiken                                          |
| A2A-discovery           | `/.well-known/agent.json`  | Agent Card: vertelt andere agents wat OmniRoute kan doen                                    |
| A2A-uitvoering          | `POST /a2a`                | JSON-RPC 2.0-taken, synchroon of gestreamd via SSE, voor alle 6 vaardigheden                |
| REST API                | `/v1/*`                    | OpenAI-compatibele chat, Responses, embeddings, afbeeldingen, audio en OCR                  |
| Webhooks                | `/api/webhooks`            | Gebeurtenissen naar Slack, Discord, Telegram of een willekeurige URL met HMAC-ondertekening |
| Externe CLI             | `omniroute connect <host>` | Een externe instantie aansturen met tokens met beperkte scopes                              |

De zes A2A-vaardigheden zijn `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` en `list-capabilities`.

**Voordat je verbinding maakt:**

- **MCP via HTTP is standaard uitgeschakeld.** Schakel dit in met `omniroute mcp enable --transport streamable-http` of via de pagina Endpoints van het dashboard. Er is telkens één HTTP-transport actief: `streamable-http` biedt `/api/mcp/stream`, `sse` biedt `/api/mcp/sse`.
- **A2A is standaard uitgeschakeld.** Schakel dit in op de pagina Endpoints van het dashboard. `POST /a2a` volgt daarna dezelfde API-sleutelregels als `/v1`.
- **Voor externe MCP is een geschikte sleutel nodig.** `/api/mcp/*` accepteert standaard alleen aanvragen via loopback. Stuur vanaf een andere host een sleutel met `manage` of `admin` (alle tools), of met `mcp:connect` plus de scopes van de tools die je nodig hebt. Voor sleutels zonder `manage`/`admin` worden toolscopes altijd afgedwongen.

```bash
# Geef Claude Code de OmniRoute-toolset via MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP-server](docs/frameworks/MCP-SERVER.md) · [A2A-server](docs/frameworks/A2A-SERVER.md) · [Agentprotocollen](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Routeringsbeveiligingsniveaus](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## Bespaar 15–95% tokens — automatisch

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### Zo werkt het — pipeline, architectuur en berekening van besparingen

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute-compressiepipeline: een illustratief clientverzoek van 10.000 tokens doorloopt 13 combineerbare engines — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra en OmniGlyph — en kan de provider bereiken met ongeveer 1.080 tokens in het gedocumenteerde gestapelde voorbeeld. Gestructureerde inhoud wordt beschermd door behoudscontroles en getrouwheidscontroles per stap; expliciet verliesgevende of experimentele modi kunnen daarvoor in aanmerking komende inhoud transformeren."/>

De standaard gestapelde combinatie voert `RTK → Caveman` uit. Wanneer beide op dezelfde tool-/contextpayload werken, stapelen de besparingen zich op:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Codeblokken, URL's, JSON en gestructureerde gegevens worden **altijd beschermd** door de behoudsengine.

> **Waarom veel tokens gebruiken als een paar tokens volstaan?** Elk verzoek doorloopt de compressiepipeline van OmniRoute **transparant** — zonder wijzigingen aan de client. Het is nu een **stack van 13 combineerbare engines** die in volgorde worden uitgevoerd en per routeringscombinatie kunnen worden gemengd en gecombineerd — voortbouwend op ideeën uit [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) en [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### De stack met 13 engines

Engines worden uitgevoerd in pipelinevolgorde; elke engine kan onafhankelijk worden in- en uitgeschakeld en per combinatie worden geconfigureerd:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">Wat deze doet</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Verwijdert inhoud die in meerdere beurten wordt herhaald (content-addressed, beurtoverschrijdend)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Archiveert grote blokken achter ophaalmarkeringen, die op aanvraag worden opgehaald</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Trimt witruimte en afbeeldings-URL's (latentiearme basislijn)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Slim filteren, dedupliceren en afkappen van toolresultaten (opdrachtbewust)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Lossless-first JSON + begrensde diagnostische compressie voor shell-/patch-/zoek-/build-uitvoer (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Lossless tabulaire compactie van JSON-arrays (~30%) via een meegeleverde <b>GCF</b>-codec</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Extractieve scores van zinnen op basis van de laatste gebruikersquery</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Regelgebaseerde compressie van proza (~65–75% op uitvoer)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Samenvatting + progressieve veroudering van oude beurten</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">ML-semantische snoeiing via MobileBERT ONNX — codeveilig, asynchroon</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heuristische tokensnoeiing met een optionele small-model-laag (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Experimentele context-als-afbeelding-codering voor gemeten Claude Fable 5 op de directe Anthropic-wire; GPT 5.6-transformers blijven fail-closed in afwachting van providerbevestigingen. Vier compressieprofielen (standaard agressief, gebalanceerd, codeveilig, passthrough) (meest agressief; opt-in)</td></tr>
</table>

Codeblokken, URL's en gestructureerde gegevens worden **altijd byte-perfect behouden**. **Voorinstellingen met één klik** combineren de engines:

<table>
  <tr><th align="left">Modus</th><th align="left">Besparing</th><th align="left"><img width="2000" height="0" alt=""> Ideaal voor</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Veilige standaard die altijd actief is</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Dagelijks programmeren</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Lange sessies met veel tools</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Maximale besparing</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell-/test-/build-/git-uitvoer</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Gemengde prompts + toollogs</td></tr>
</table>

**Praktijkvoorbeeld — Standard-modus:**

> **Voor (69 tokens):** _"De reden dat je React-component opnieuw wordt gerenderd, is waarschijnlijk dat je bij elke rendercyclus een nieuwe objectreferentie aanmaakt. Wanneer je een inline-object als prop doorgeeft, ziet React's oppervlakkige vergelijking dit elke keer als een ander object, waardoor een nieuwe render wordt geactiveerd. Ik raad aan useMemo te gebruiken om het object te memoizen."_
>
> **Na (19 tokens):** _"Nieuwe objectref bij elke render. Inline-objectprop = nieuwe ref = opnieuw renderen. Verpak in useMemo."_
>
> **Hetzelfde antwoord. 72% minder tokens. Geen verlies aan nauwkeurigheid.** ✅

**PT-BR-voorbeeld — [Troglodita](https://github.com/leninejunior/troglodita)-modus:**

> **Eerder (42 tokens):** _"Het probleem is dat de component opnieuw wordt gerenderd omdat er in elke rendercyclus een nieuwe objectreferentie wordt aangemaakt. Ik zou aanraden `useMemo` te gebruiken."_
>
> **Daarna (12 tokens):** _"Opnieuw renderen: nieuwe ref elke cyclus (inline object opnieuw aangemaakt). `useMemo` gebruiken."_
>
> **Hetzelfde antwoord. ~70% minder tokens. Technische precisie intact.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### Voorbij de engines — uitvoerstijlen, de adaptieve knop en controle per verzoek

Vorm het antwoord, stem het af op het contextvenster van het model of kies per verzoek een compressieplan.

#### Uitvoerstijlen

| Stijl                           | <img width="2000" height="0" alt=""> Wat het doet                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| Beknopte proza                  | Verwijdert opvulling en voorbehoud, met behoud van technische details.                          |
| Minder code                     | Vraagt om de kleinste werkende wijziging en hergebruikt bestaande code.                         |
| Paardenstaart (luie senior-dev) | Controleert wat kan worden hergebruikt of verwijderd en vraagt om een oplossing bij de oorzaak. |
| Ik heb ADHD (actie eerst)       | Begint met de actie, nummert de stappen en eindigt met één concrete volgende stap.              |
| Beknopt CJK (文言)              | Gebruikt beknopt klassiek Chinees. Beschikbaar voor `zh`.                                       |

Elke stijl heeft de intensiteiten `lite`, `full` en `ultra`. Voeg een stijl toe met een item in het register voor uitvoerstijlen.

#### Adaptief contextbudget

| Instelling | Opties                                                                                                                                                                                                                            |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Beleid     | `reserve-output` (standaard) reserveert ruimte voor het antwoord en een veiligheidsmarge. `percentage` gebruikt een deel van het contextvenster. `absolute` stelt een vast token-doel in.                                         |
| Modus      | `floor` kan het geselecteerde plan opschalen zodat het binnen het contextvenster past. `replace-autotrigger` gebruikt het budget voor automatische opschaling. `off` behoudt de automatische trigger op basis van de tokenlimiet. |

#### Waar compressie wordt bepaald

| Volgorde | <img width="2000" height="0" alt=""> Bron                                  |
| -------- | -------------------------------------------------------------------------- |
| 1        | Herkende `x-omniroute-compression`-requestheader                           |
| 2        | Overschrijving van de routeringscombinatie                                 |
| 3        | Actief benoemd profiel                                                     |
| 4        | Adaptief contextbudget of automatische trigger op basis van de tokenlimiet |
| 5        | Standaardinstelling van het compressiepaneel                               |
| 6        | Uit wanneer geen plan van toepassing is                                    |

De globale compressieschakelaar heeft voorrang op deze tabel. De `X-OmniRoute-Compression`-responseheader rapporteert `<mode>; source=<source>`.

[Compressiegids](docs/compression/COMPRESSION_GUIDE.md) · [RTK-compressie](docs/compression/RTK_COMPRESSION.md) · [Compressie-engines](docs/compression/COMPRESSION_ENGINES.md)

De opt-in-evaluatieharnas (`npm run eval:compression`) vergelijkt responstrouw en tokenbesparing op een vaste corpus.

<br/>

<a id="quick-start"></a>

# Snel aan de slag

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="Snel aan de slag met OmniRoute in zes stappen. Controleer met node --version of Node.js 22.22.2 of later in 22.x, of 24.x, 25.x of 26.x wordt gebruikt. Voer npm install -g omniroute uit en daarna omniroute. Open het dashboard op http://localhost:20128, stel een wachtwoord in en verbind een provider. Maak in API Keys een OmniRoute-sleutel aan en sla deze op wanneer die wordt weergegeven. Stuur een POST naar /v1/chat/completions met model auto. GET /v1/models toont waartoe je sleutel toegang heeft. Voer omniroute configure codex of omniroute run claude --model auto uit om je codeertool te verbinden.">

<sub>Node.js-bereik uit <code>engines.node</code> in <a href="../../../package.json">package.json</a>. Zonder dashboardwachtwoord kun je tijdens de configuratie geen providers toevoegen. Toolconfiguratie met de hand: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI-integraties</a>.</sub>

**Eerste verzoek**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Controleer welke modellen je sleutel kan bereiken**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Handmatige toolinstellingen**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Een provider kiezen.** Kies er een waarvan de huidige voorwaarden en quota passen bij jouw gebruikssituatie. Voor gratis abonnementen kan registratie, goedkeuring of een betaalmethode vereist zijn. Bekijk de [Handleiding voor gratis abonnementen](docs/getting-started/FREE-TIERS-GUIDE.md); beschikbaarheid zonder sleutel is niet gegarandeerd en providers met de markering `tos: avoid` worden standaard uitgesloten van `auto`.

> [!TIP]
> **Waarschuwingen bij installatie.** `npm warn ERESOLVE` en waarschuwingen over peer-afhankelijkheden [zijn onschadelijk](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Installeren met geblokkeerde lifecycle-hooks.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> De npm-consumerboom levert de SQLite-prebuild, de platform-specifieke wreq-binding
> en de optionele ONNX CPU-runtime. Als je al CLI-inloggegevens opslaat in de
> systeem-sleutelhanger, voer je `omniroute runtime repair --keytar` uit om die binding
> expliciet voor te bereiden. Zie [probleemoplossing voor npm-installatie](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web en andere providers die webcookies gebruiken.** Het npm-pakket bevat Playwright, maar niet het Chromium-binary. Bekijk de notitie over de [Playwright Chromium-configuratie](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) voordat je voor het eerst een webprovider-aanvraag doet.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Andere installatiemethoden</b><br/>
      Docker, broncode, pnpm, Arch Linux en de desktopapp.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Installatiehandleiding → Installatiemethoden</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker-handleiding</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Werkt er iets niet?</b><br/>
      <code>omniroute doctor</code> controleert de database en het health-endpoint van de server.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Probleemoplossing</a></sub>
    </td>
  </tr>
</table>

**Clients die geen aangepaste headers kunnen verzenden**

OmniRoute biedt ook compatibiliteitsaliassen met tokens:

```txt
OpenAI-catalogus:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI-modellen:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI-chat:        http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI-responses:   http://localhost:20128/vscode/YOUR_KEY/responses
Ollama-chat:        http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama-tags:        http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Gebruik deze alleen voor clients die geen `Authorization: Bearer ...` kunnen meesturen. Verificatie via headers blijft de voorkeursmethode.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## Meer installatiemethoden — Docker, broncode, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` volgt de hoogste **gepubliceerde** stabiele SemVer. Het volgt git `main` niet. Gebruik `:X.Y.Z` voor GitOps. Zie [Docker-releasekanalen](docs/guides/DOCKER_GUIDE.md#release-channels).De image gebruikt **`OMNIROUTE_MEMORY_MB=1024`**. Dat is voldoende voor het dashboard en licht chatgebruik. **Codeeragents** (`POST /v1/responses` vanuit Claude Code, Codex, Grok, …) hebben een veel grotere V8-heap nodig, anders eindigt het proces met `FATAL ERROR` bij ongeveer 12 GiB onder twee overlappende lange contexten. Maak de container groter dan de heap (native buffers bevinden zich buiten V8):

| <img width="2000" height="0" alt=""> Werklast | Heap (`-e OMNIROUTE_MEMORY_MB`)       | Container (`--memory`) |
| --------------------------------------------- | ------------------------------------- | ---------------------- |
| Dashboard / licht chatgebruik                 | `1024` (standaardwaarde van de image) | ≥2 g                   |
| Eén codeeragent                               | `8192`                                | ≥10 g                  |
| Twee gelijktijdige lange `/v1/responses`      | `10240`–`12288`                       | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Volledige tabel: [Docker-handleiding — RAM tijdens runtime](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Docker-kanaal voor pre-releases:** `diegosouzapw/omniroute:next` en
> `diegosouzapw/omniroute:next-web` volgen de huidige standaardbranch `release/v*`.
> Deze veranderlijke tags zijn uitsluitend bedoeld voor het testen van nog niet
> uitgebrachte oplossingen en worden **niet ondersteund voor productiegebruik**. Zie
> [Docker-releasekanalen](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Standaardinstallatie met `bun install` en globale installatie (`bun install -g omniroute`) worden ondersteund via detectie van de Bun-runtime:

- **Ingebouwde `bun:sqlite`**: OmniRoute gebruikt de ingebouwde `bun:sqlite`-driver van Bun wanneer het onder Bun draait, en valt terug op `better-sqlite3` onder Node.js of `sql.js`.
- **Automatische selectie van de Webpack-bundler tijdens development**: Development (`bun run dev`) detecteert Bun automatisch en schakelt Turbopack uit ten gunste van Webpack om incompatibiliteit met native V8-bindings te voorkomen. Productieb builds (`bun run build`) volgen `OMNIROUTE_USE_TURBOPACK` precies zoals bij Node: standaard Turbopack, `OMNIROUTE_USE_TURBOPACK=0` om met Webpack te bouwen (`Dockerfile.bun` stelt dit beschikbaar als een `--build-arg`).
- **Toegewijde Bun-Dockerfile**: Meerstaps-`Dockerfile.bun` voor native Bun-productiedeployments (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Installeren en uitvoeren met Bun
bun install
bun run dev
```

**🛠️ Vanuit de broncode**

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
# Nix-flakes gebruiken
nix develop
npm run dev

# Of devbox gebruiken
devbox run npm run dev
```

📖 [Docker-handleiding](docs/guides/DOCKER_GUIDE.md) — Compose-profielen, Caddy HTTPS, Cloudflare-tunnels.

**🦭 Podman**

```bash
# 1. De aan de host gekoppelde gegevensmap voorbereiden
mkdir -p data

# 2. Alleen Linux + lokale rootless Podman (nooit een externe Podman Machine-client):
podman unshare chown 1000:1000 ./data

# 3. De runtime-aanwijzing instellen, de lokale Compose-image bouwen en starten
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

Op macOS of Windows gebruikt Podman een externe Podman Machine: sla `podman unshare` over en
volg de [topologiespecifieke richtlijnen voor gegevensmappen](../../../contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Podman-handleiding](../../../contrib/podman/README.md) — Compose-builds, Podman Machine en
Linux/systemd Quadlet-configuratie.

**Lokale ontwikkeling**

Voer `npm ci` en vervolgens `npm run setup:dev` uit in de checkout van de broncode. De setupopdracht
bereidt de gecontroleerde ontwikkeltools voor, controleert native afhankelijkheden, maakt
`.env` aan of werkt dit bij en installeert de Husky-hooks. Start de app met `npm run dev`.

Gebruik voor een runtime zonder dashboard het Docker-`base`-profiel (hierboven) of de
[Termux-handleiding](docs/guides/TERMUX_GUIDE.md). De CLI en het webdashboard worden door hetzelfde
proces op één poort aangeboden, dus er is momenteel geen afzonderlijk pakket dat alleen de CLI bevat.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute in actie

<a id="video-guides"></a>

## Videogidsen

Communitymakers hebben duizenden video's over OmniRoute gepubliceerd. Gebruik de lijst die aansluit bij wat je nodig hebt.

### Als je wilt zien hoe iemand het instelt

Recente walkthroughs. Elke link is op 2026-11-16 gecontroleerd met het oEmbed-eindpunt van YouTube.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Maker                                                             | Wat het behandelt                                                           | Gepubliceerd | Weergaven op momentopname |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------ | ------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | OmniRoute installeren en configureren met gratis LLM-API's voor Claude Code | 2026-11-04   |                    55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT en Gemini verbinden met OmniRoute                               | 2026-10-23   |                     1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Hermes Agent uitvoeren via OmniRoute (in het Arabisch)                      | 2026-11-05   |                    12,711 |

### Als je de meest bekeken video's wilt zien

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

|   # | <img width="2000" height="0" alt=""> Maker                                       | Platform       | Gepubliceerd | Bekende weergaven |
| --: | -------------------------------------------------------------------------------- | -------------- | ------------ | ----------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18   |         3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05   |         1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21   |         1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26   |           785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02   |           692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06   |           685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29   |           620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09   |           610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22   |           547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18   |           426,596 |

Titels en bijschriften van makers zijn van henzelf. Sommige beloven meer dan OmniRoute garandeert; quota en voorwaarden van providers bepalen wat je daadwerkelijk krijgt.

### Als je de cijfers wilt

| <img width="2000" height="0" alt=""> Platform |   Video's | Bekende weergaven |
| --------------------------------------------- | --------: | ----------------: |
| YouTube                                       |     2,547 |        17,527,377 |
| Instagram                                     |       680 |        18,210,203 |
| TikTok                                        |       838 |        13,668,846 |
| **Totaal**                                    | **4,065** |    **49,406,426** |

Momentopname van 2026-12-23: **4,065 unieke video's** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 bekende weergaven**, **2,505 kanalen en profielen**. Duplicaten worden samengevoegd op basis van de canonieke URL, waarbij het hoogste aantal wordt behouden; video's waarvoor nog geen weergaveaantal beschikbaar is, worden niet meegeteld. De verzameltijden verschillen per platform.

### Als je een video hebt gemaakt

**Een video over OmniRoute gemaakt?** Open een [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) of een [discussie](https://github.com/cheaper-inference/OmniRoute/discussions) met de link en we voegen hem hier toe.

<br/>

<br/>

<div align="center">

# Community & Help

> Alles op één plek — volg de maintainer, praat met de community of open een issue.

| Kanaal                                      | Waar / hoe                                                                                                                   |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — volg de maintainer        | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                    |
| 🐙 **GitHub** — volg voor releases en tips  | [@diegosouzapw](https://github.com/diegosouzapw)                                                                             |
| 💬 **Discord**                              | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                       |
| ✈️ **Telegram**                             | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                       |
| 🟢 **WhatsApp — 🌍 wereldwijd**             | [deelnemen aan de groep](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                    |
| 🟢 **WhatsApp — 🇧🇷 Brazilië**               | [deelnemen aan de groep](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                    |
| 🌍 **Website**                              | [omniroute.online](https://omniroute.online)                                                                                 |
| 🌍 **🌍StHub OmniRoute Community (gratis)** | [portal sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                        |
| 📦 **Broncode**                             | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                     |
| 🐛 **Een bug melden**                       | [een issue openen](https://github.com/cheaper-inference/OmniRoute/issues) — voeg de uitvoer van `npm run system-info` toe    |
| 🤝 **Bijdragen**                            | [CONTRIBUTING.md](CONTRIBUTING.md) · [Branching- en releasemodel](docs/ops/BRANCHING_MODEL.md) · kies een `good first issue` |
| 💚 **Het project steunen**                  | [Manieren om te steunen ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## Technologiestack

Waarmee OmniRoute is gebouwd, zoals gedeclareerd in [`package.json`](../../../package.json) op `release/v3.8.56`.

<table>
  <tr><th align="left">Laag</th><th align="left">Technologie</th></tr>
  <tr><td nowrap><b>Runtime</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x vanaf 22.22.2 en 24.x tot en met 26.x). Bun 1.4.5 is uitsluitend vastgezet voor het uitvoeren van enkele buildscripts en een compatibiliteitspad met best effort; het is geen ondersteunde runtime</td></tr>
  <tr><td nowrap><b>Taal</b></td><td>TypeScript 6 voor de app en de streamingengine (<code>src/</code> en <code>open-sse/</code>); de <code>omniroute</code>-CLI in <code>bin/</code> is ES-module-JavaScript</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, met de meegeleverde Keak CI UI Kit (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Database</b></td><td>SQLite met WAL-journaling via better-sqlite3, met een fallbackketen voor stuurprogramma's — 213 modules in <code>src/lib/db/</code>, 281 migraties</td></tr>
  <tr><td nowrap><b>Geheugen</b></td><td>SQLite FTS5 full-text search + int8-gekwantiseerde vector-embeddings met getypeerd verval; optioneel Qdrant</td></tr>
  <tr><td nowrap><b>Schemata</b></td><td>Zod 4 — API-contracten en validatie van MCP-toolinvoer en -uitvoer</td></tr>
  <tr><td nowrap><b>Protocollen</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 tools) + A2A v0.3 (JSON-RPC 2.0 + SSE) met clientcompatibiliteit voor A2A v1.0</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + WebSocket-bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Compressie</b></td><td>15 ingebouwde engines, waaronder RTK, Caveman, LLMLingua-2 (ONNX, standaard TinyBERT), headroom en OmniGlyph</td></tr>
  <tr><td nowrap><b>Authenticatie &amp; beveiliging</b></td><td>OAuth 2.0 (PKCE) + JWT + API-sleutels + MCP-authenticatie met scope · optioneel aanmelden met Entra ID, OIDC en TOTP · AES-256-GCM voor gegevens in rust · DOMPurify</td></tr>
  <tr><td nowrap><b>Stealth</b></td><td>wreq-js — JA3 / JA4 TLS-fingerprintimitatie, proxy met 3 niveaus</td></tr>
  <tr><td nowrap><b>Veerkracht</b></td><td>Circuit breaker voor providers, afkoelperiode voor verbindingen, modelblokkering, exponentiële backoff, adaptieve toelating</td></tr>
  <tr><td nowrap><b>Logboekregistratie</b></td><td>pino — gestructureerde JSON-logs met requestcontext</td></tr>
  <tr><td nowrap><b>Testen</b></td><td>Node.js-testrunner + Vitest + Playwright — meer dan 9.500 testbestanden onder <code>tests/</code> (unit, integratie, E2E, beveiliging, ecosysteem)</td></tr>
  <tr><td nowrap><b>Platforms</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — publiceren naar npm via Trusted Publishing (OIDC) en Docker Hub-images bij releases</td></tr>
  <tr><td nowrap><b>Links</b></td><td><a href="https://omniroute.online">Website</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## Documentatie

Elk Markdown-bestand in [`docs/`](docs/) buiten de vertalingen staat hieronder vermeld, evenals de documenten die elders in de repository staan (bijdragershandleiding, changelog, package-README's en het OpenAPI-bestand). De doorzoekbare index is [`docs/README.md`](../../README.md). Vertalingen in 66 talen staan in [`docs/i18n/`](../README.md).

| Als je…                                                    | <img width="2000" height="0" alt=""> Eerst lezen               | Daarna bekijken                    |
| ---------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| nieuw bent met OmniRoute                                   | [Documentatie-index](../../README.md)                          | [13 documenten](#docs-start)       |
| een server implementeert of beheert                        | [Docker-handleiding](docs/guides/DOCKER_GUIDE.md)              | [24 documenten](#docs-deploy)      |
| wilt bepalen hoe aanvragen worden gerouteerd               | [Auto-Combo-engine](docs/routing/AUTO-COMBO.md)                | [20 documenten](#docs-routing)     |
| uitgaven en quota wilt bijhouden                           | [Kosten- en uitgavenregistratie](docs/guides/COST_TRACKING.md) | [10 documenten](#docs-usage)       |
| een specifieke provider wilt verbinden                     | [Providerreferentie](docs/reference/PROVIDER_REFERENCE.md)     | [33 documenten](#docs-providers)   |
| tokens wilt besparen of context wilt toevoegen             | [Compressiehandleiding](docs/compression/COMPRESSION_GUIDE.md) | [11 documenten](#docs-compression) |
| een codingtool of de omniroute CLI gebruikt                | [CLI-integraties](docs/guides/CLI-INTEGRATIONS.md)             | [17 documenten](#docs-cli)         |
| tegen de API bouwt                                         | [API-referentie](docs/reference/API_REFERENCE.md)              | [17 documenten](#docs-api)         |
| OmniRoute wilt uitbreiden of het verkeer ervan wilt volgen | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)    | [16 documenten](#docs-extend)      |
| upstreamverkeer via proxy's routeert                       | [Proxyhandleiding](docs/ops/PROXY_GUIDE.md)                    | [6 documenten](#docs-network)      |
| de beveiliging beoordeelt                                  | [Beveiligingsbeleid](SECURITY.md)                              | [17 documenten](#docs-security)    |
| de code wilt begrijpen                                     | [Architectuur](docs/architecture/ARCHITECTURE.md)              | [10 documenten](#docs-internals)   |
| wilt bijdragen                                             | [Bijdragen](CONTRIBUTING.md)                                   | [25 documenten](#docs-project)     |
| op zoek bent naar notities over assets                     | [Vlagpictogrammen](../../assets/flags/README.md)               | [1 document](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### Als je nieuw bent met OmniRoute

Installeer OmniRoute, verbind een eerste provider en leer het dashboard kennen. Onderwerp: **Aan de slag**.

| Document                                                                         | <img width="2000" height="0" alt=""> Welke vragen het beantwoordt                                     | Bestand                                    |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Documentatie-index](../../README.md)                                            | Navigeerbare index van de volledige documentatieset, gegroepeerd op intentie                          | `docs/README.md`                           |
| [Snelstartgids](docs/getting-started/QUICK-START.md)                             | Installeer, verbind een geschikte provider en richt je IDE op OmniRoute                               | `docs/getting-started/QUICK-START.md`      |
| [Providershandleiding](docs/getting-started/PROVIDERS-GUIDE.md)                  | Wat een provider is en hoe je AI-modellen met OmniRoute verbindt                                      | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Handleiding voor gratis abonnementen](docs/getting-started/FREE-TIERS-GUIDE.md) | Hoe gratis toegang van providers werkt en hoe je die verantwoord combineert                           | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo-handleiding](docs/getting-started/AUTO-COMBO-GUIDE.md)               | Inleiding voor beginners tot het per aanvraag laten kiezen van het model door OmniRoute               | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Webcookie-providers](docs/getting-started/WEB-COOKIE-GUIDE.md)                  | Gebruik een AI-service via je bestaande browsersessie in plaats van een API-sleutel                   | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Handleiding voor zelf hosten](../../getting-started/SELF_HOST_GUIDE.md)         | In vijf minuten zelf hosten met Docker Compose                                                        | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Gebruikershandleiding](docs/guides/USER_GUIDE.md)                               | Providers, combinaties, CLI-integratie en implementatie                                               | `docs/guides/USER_GUIDE.md`                |
| [Installatiehandleiding](docs/guides/SETUP_GUIDE.md)                             | Elke installatiemethode, configuratie van CLI-tools, MCP/A2A-configuratie en afstelling van time-outs | `docs/guides/SETUP_GUIDE.md`               |
| [Functieoverzicht](docs/guides/FEATURES.md)                                      | Visuele rondleiding door elk dashboardonderdeel                                                       | `docs/guides/FEATURES.md`                  |
| [Niveaus](docs/guides/TIERS.md)                                                  | Hoe providers voor routering in drie economische niveaus worden gegroepeerd                           | `docs/guides/TIERS.md`                     |
| [Probleemoplossing](docs/guides/TROUBLESHOOTING.md)                              | Veelvoorkomende problemen en hun oplossingen, inclusief waarschuwingen bij installatie                | `docs/guides/TROUBLESHOOTING.md`           |
| [Verwijderingshandleiding](docs/guides/UNINSTALL.md)                             | Schone verwijdering voor elke installatiemethode                                                      | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### Als je een server implementeert of beheert

Voer OmniRoute uit op een laptop, VPS, containerplatform of telefoon en configureer het. Onderwerp: **Installeren, implementeren en configureren**.

| <img width="2000" height="0" alt=""> Document                        | Wat het beantwoordt                                                                    | Bestand                                   |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker-handleiding](docs/guides/DOCKER_GUIDE.md)                    | Docker uitvoeren, Compose-profielen, Caddy HTTPS, tunnels en imagetags                 | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman-handleiding](../../../contrib/podman/README.md)              | Podman Compose en Quadlet-systemd-integratie, SELinux-opmerkingen                      | `contrib/podman/README.md`                |
| [Headless Linux VPS-bundel](../../../contrib/vps/README.md)          | De gepubliceerde serverimage uitvoeren op een Linux-VPS zonder desktop                 | `contrib/vps/README.md`                   |
| [Windows-hulpprogramma's](../../../contrib/windows/README.md)        | Scripts die met dubbelklikken OmniRoute uitvoeren vanuit een Windows-broncodecheckout  | `contrib/windows/README.md`               |
| [VM-implementatie](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare-implementatie, van begin tot eind                              | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io-implementatie](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | Implementeren op Fly.io met permanente opslag                                          | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes-implementatie](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | Kustomize-overlays voor k3s en k8s, plus een Helm-chart                                | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless-modus](../../guides/HEADLESS.md)                           | Alleen de `/v1/*`-proxy uitvoeren zonder dashboard                                     | `docs/guides/HEADLESS.md`                 |
| [Electron-desktophandleiding](docs/guides/ELECTRON_GUIDE.md)         | Desktopapp voor Windows, macOS en Linux                                                | `docs/guides/ELECTRON_GUIDE.md`           |
| [Broncode van de Electron-app](../../../electron/README.md)          | Hoe de desktopwrapper wordt gebouwd en verpakt                                         | `electron/README.md`                      |
| [Termux-handleiding](docs/guides/TERMUX_GUIDE.md)                    | OmniRoute uitvoeren als headless server op Android                                     | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA-handleiding](docs/guides/PWA_GUIDE.md)                          | Het dashboard installeren als Progressive Web App                                      | `docs/guides/PWA_GUIDE.md`                |
| [Lokale Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)        | OmniRoute in Docker met Ollama op de host                                              | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)           | Docker Model Runner gebruiken als lokale provider                                      | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Container voor browserlogin](../../../docker/vnc-browser/README.md) | Geïsoleerde browser voor providers die een interactieve weblogin nodig hebben          | `docker/vnc-browser/README.md`            |
| [Externe modus](docs/guides/REMOTE-MODE.md)                          | Een externe OmniRoute vanaf de CLI op je laptop bedienen met tokens met beperkte scope | `docs/guides/REMOTE-MODE.md`              |
| [Tunnels-handleiding](docs/ops/TUNNELS_GUIDE.md)                     | De lokale server openbaar beschikbaar maken via tunnels                                | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis-productieconfiguratie](docs/ops/REDIS_PRODUCTION_CONFIG.md)   | Optionele Redis voor caches, affiniteit en configuraties met meerdere instanties       | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Databasehandleiding](docs/ops/DATABASE_GUIDE.md)                    | Schema, migraties en databasebewerkingen                                               | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite-runtime](docs/ops/SQLITE_RUNTIME.md)                         | Hoe het SQLite-stuurprogramma bij het opstarten wordt gevonden                         | `docs/ops/SQLITE_RUNTIME.md`              |
| [Omgevingsvariabelen](docs/reference/ENVIRONMENT.md)                 | Elke `.env`-variabele en de standaardwaarde                                            | `docs/reference/ENVIRONMENT.md`           |
| [Functievlaggen](docs/reference/FEATURE_FLAGS.md)                    | Runtime-schakelaars en hoe je ze wijzigt                                               | `docs/reference/FEATURE_FLAGS.md`         |
| [Beheerauthenticatie](docs/guides/MANAGEMENT-AUTH.md)                | De vier groepen aanmeldgegevens die beheer-routes kunnen autoriseren                   | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n-handleiding](docs/guides/I18N.md)                              | Ondersteuning voor 67 talen, vertaalworkflow en RTL                                    | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### Als je wilt bepalen hoe verzoeken worden gerouteerd

Combinaties, strategieën, fallbacks en de drie mechanismen voor veerkracht. Onderwerp: **Routing, combinaties en veerkracht**.

| <img width="2000" height="0" alt=""> Document                                           | Waar het antwoord op geeft                                                                 | Bestand                                         |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [Auto-combinatie-engine](docs/routing/AUTO-COMBO.md)                                    | Scorefactoren, strategieën, modepakketten en zelfherstel                                   | `docs/routing/AUTO-COMBO.md`                    |
| [Abonnement-eerst-routering](docs/routing/SUBSCRIPTION_LADDER.md)                       | Verbindingen die bij het abonnement inbegrepen zijn verkiezen boven betaalde               | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                    | Elk doel weigeren dat niet aantoonbaar gratis is                                           | `docs/routing/STRICT_ZERO_COST.md`              |
| [Quota Sharing Engine](docs/routing/QUOTA_SHARE.md)                                     | Het tijdgebaseerde quota van een gedeeld account over sleutels verdelen                    | `docs/routing/QUOTA_SHARE.md`                   |
| [Voorkeur voor API-sleutelverbindingen](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | Elk project naar het eigen primaire account routeren, met fallback                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Allow-/deny-lijst voor modelblootstelling](docs/routing/MODEL_EXPOSURE_LIST.md)        | Bepalen welke modellen door `/v1/models` worden geadverteerd                               | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Modelintelligentie](../../routing/MODEL_INTELLIGENCE.md)                               | Door de community verzameld ELO-kwaliteitssignaal dat door routering wordt gebruikt        | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Routering op basis van redeneervermogen](docs/routing/REASONING_ROUTING.md)            | Regels die routeren op basis van redeneerbehoeften                                         | `docs/routing/REASONING_ROUTING.md`             |
| [Redeneerreplay](docs/routing/REASONING_REPLAY.md)                                      | Redeneerinhoud opnieuw afspelen voor providers die dit bij vervolgrondes vereisen          | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministische routering](../../routing/DETERMINISTIC_ROUTING.md)                    | Deterministische strategieën voor de self-hosted ingang                                    | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Self-hosted OpenAI-ingang](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)                  | `/v1/chat/completions` routeren naar uw eigen OpenAI-compatibele servers                   | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Geldige lege beurten](../../routing/EMPTY_TURNS.md)                                    | Hoe assistentbeurten zonder zichtbare tekst behouden blijven                               | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaotische modus](docs/guides/CHAOS-MODE.md)                                           | Eén taak tegelijk naar meerdere providers sturen                                           | `docs/guides/CHAOS-MODE.md`                     |
| [Denkbudget](docs/guides/THINKING_BUDGET.md)                                            | Denk- en redeneerparameters van de client onderweg naar providers herschrijven             | `docs/guides/THINKING_BUDGET.md`                |
| [Handleiding voor veerkracht](docs/architecture/RESILIENCE_GUIDE.md)                    | Circuit breaker, afkoelperiode voor verbindingen en modelblokkering                        | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptieve routering](docs/architecture/ADAPTIVE_ROUTING.md)                            | Routeringsgebeurtenissen, kwaliteitsfeedback en uitlegbaarheid                             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Toelatingslanen](docs/architecture/admission-lanes.md)                                 | De twee lanensystemen, wat elk systeem reguleert en waarover ze rapporteren                | `docs/architecture/admission-lanes.md`          |
| [Routeringsbeleid](docs/OMNIROUTE_ROUTING_POLICY.md)                                    | De volgorde waarin allocatie-, gezondheids-, quota- en latentiteitsregels worden toegepast | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Provider-failover](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                                | Hoe fouten worden geclassificeerd vóór beslissingen over opnieuw proberen                  | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Overdracht van allocatie](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                        | Allocatie versus providerquota                                                             | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### Als u uitgaven en quota wilt bijhouden

Kostenraming, quotabijhouden, team- en gratis-tiergegevens. Onderwerp: **Gebruik, quota en kosten**.

| <img width="2000" height="0" alt=""> Document                                   | Waar het antwoord op geeft                                                               | Bestand                                    |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Kosten- en uitgaventracking](docs/guides/COST_TRACKING.md)                     | Hoe aanvraagkosten worden geschat, vastgelegd en gerapporteerd                           | `docs/guides/COST_TRACKING.md`             |
| [Gebruik, quota en uitgaven](docs/guides/USAGE_QUOTA_GUIDE.md)                  | Gebruiksanalyses, quotakaarten en limieten per sleutel                                   | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Teamkostenplaatsen](../../guides/TEAM_COST_CENTERS.md)                         | Sleutels groeperen onder één factureringseigenaar met gedeelde budgetten                 | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Sleutelsjablonen](../../guides/KEY-TEMPLATES.md)                               | Herbruikbare, geheimvrije momentopnamen van API-sleutelinstellingen                      | `docs/guides/KEY-TEMPLATES.md`             |
| [Rapportage van gecachte invoer](../../ops/CACHED_INPUT_REPORTING.md)           | Hoe tokens voor het lezen uit de cache in analyses worden weergegeven                    | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Quotatelemetrie](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                            | Quotatelemetrie van providers versus boekhouding                                         | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Gratis niveaus en budget voor gratis tokens](docs/reference/FREE_TIERS.md)     | 34 pools met een gepubliceerd quota en 369 catalogusregels met gratis toegang            | `docs/reference/FREE_TIERS.md`             |
| [Ranglijsten van gratis providers](docs/guides/FREE_PROVIDER_RANKINGS.md)       | Arena ELO-ranglijsten en betrouwbaarheid op basis van echt verkeer voor gratis providers | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitoring en observeerbaarheid](docs/ops/MONITORING_GUIDE.md)                 | Health-endpoints, metrieken en logs                                                      | `docs/ops/MONITORING_GUIDE.md`             |
| [Navigatie voor monitoring en kosten](docs/architecture/MONITORING_SECTIONS.md) | Structuur van de monitoring- en kostenpagina's                                           | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### Als u verbinding maakt met een specifieke provider

Providercatalogus plus handleidingen voor providers met een speciale configuratie. Onderwerp: **Providers**.

| <img width="2000" height="0" alt=""> Document                                         | Wat het beantwoordt                                                            | Bestand                                            |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------- |
| [Providerreferentie](docs/reference/PROVIDER_REFERENCE.md)                            | Gegenereerde catalogus van elke geregistreerde provider                        | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Verwijderde providers](docs/reference/REMOVED_PROVIDERS.md)                          | Providers die op verzoek van hun operator zijn verwijderd                      | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider-pluginmanifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)                 | JSON-veilige manifest met providerfuncties                                     | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                                 | Claude-modellen aanbieden via een Claude Code-account                          | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code-installatietoken](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | Verbinding maken met een `claude setup-token`-token                            | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                            | Aanvragen in OpenAI-indeling via een geauthenticeerde claude.ai-sessie         | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                  | Codex Responses-beurten doorsturen via ChatGPT Web                             | `docs/providers/CHATGPT_WEB.md`                    |
| [Persistent CDP-profiel voor ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | Een persistent Chrome DevTools-profiel hergebruiken                            | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server-provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)                 | De twee manieren om OpenAI Codex via OmniRoute te gebruiken                    | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                                   | Experimentele Copilot-provider en de beleidsbeperkingen ervan                  | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                               | Aanvragen in OpenAI-indeling via Microsoft 365 Copilot                         | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API-sleutel en CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                 | Cursor via OmniRoute aanbieden zonder IDE-sessie                               | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                                   | Cursor-provider instellen wanneer OmniRoute in een container draait            | `docs/providers/CURSOR-DOCKER.md`                  |
| [Afbeeldingen genereren met Cursor](docs/providers/CURSOR_IMAGE.md)                   | Cursor-planafbeeldingen op `/v1/images/generations`                            | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                         | Een Zed-account importeren wanneer OmniRoute in een container draait           | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity-onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                       | Verbinding maken met Google One AI (Antigravity)-accounts                      | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro instellen](docs/guides/KIRO_SETUP.md)                                           | Kiro-accounts toevoegen (door AWS gehoste codeerassistent)                     | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                          | De Anthropic-compatibele AgentRouter-relay instellen                           | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba- en Qwen-families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)         | Hoe de Alibaba- en Qwen-providerfamilies zijn opgesplitst                      | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                                   | Routeren via de Azure-, LMSYS- en Perplexity-eindpunten van ChatPlayground     | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                         | Extern gehoste OpenAI-compatibele gateway                                      | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                       | Chat routeren via de beheerde MiniMax-abonnementsgateway                       | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate en Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                      | Chatproviders die zijn toegevoegd vanuit de Free-LLM-directory                 | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth-media](../../providers/grok-cli-media.md)                           | Afbeeldingen, video en spraak via een Grok Build-verbinding                    | `docs/providers/grok-cli-media.md`                 |
| [Afbeeldingen genereren met Grok](../../guides/GROK_IMAGES.md)                        | Grok-afbeeldingen op `/v1/images/generations`                                  | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode-afbeeldingsinvoer](../../ops/ZCODE_IMAGES.md)                                  | Native afbeeldingsblokken voor de ZCode-executor                               | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                                    | Voer de echte Claude Code-runtime uit via het Anthropic-eindpunt van OmniRoute | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                                   | Opt-in fal-multimodale model-API's                                             | `docs/integrations/FAL_NATIVE.md`                  |
| [Aangepaste JSON API-nodes](docs/guides/CUSTOM_JSON_API.md)                           | Verbind JSON-eindpunten die niet het OpenAI-formaat gebruiken                  | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Providers importeren vanuit CSV of JSON](docs/providers/CSV-IMPORT.md)               | Maak meerdere API-sleutelverbindingen vanuit één bestand                       | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync-extensie](../../guides/SESSION-SYNC-EXTENSION.md)               | Houd sessies van webproviders gesynchroniseerd                                 | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Broncode van de Session Sync-extensie](../../../contrib/session-sync/README.md)      | Chrome-extensie en loopback-brug die sessiecookies synchroniseert              | `contrib/session-sync/README.md`                   |
| [Een aangepast model valideren](../../guides/MODEL-VALIDATION.md)                     | `omniroute models test-add` voordat je een model toevoegt                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### Als je tokens wilt besparen of context wilt toevoegen

Promptcompressie-engines, contextbronnen en persistent geheugen. Onderwerp: **Compressie, context en geheugen**.

| <img width="2000" height="0" alt=""> Document                             | Wat het beantwoordt                                                         | Bestand                                          |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------ |
| [Compressiegids](docs/compression/COMPRESSION_GUIDE.md)                   | Modi, triggers en de proactieve compressiepijplijn                          | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compressie-engines](docs/compression/COMPRESSION_ENGINES.md)             | Enginecontracten, gestapelde pijplijnen en dashboard-/API-/MCP-oppervlakken | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK-compressie](docs/compression/RTK_COMPRESSION.md)                     | Compressie van opdrachtuitvoer, filters en herstel van onbewerkte uitvoer   | `docs/compression/RTK_COMPRESSION.md`            |
| [Compressieregelsindeling](docs/compression/COMPRESSION_RULES_FORMAT.md)  | JSON-regelpackschema's voor Caveman en RTK                                  | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compressietaalpakketten](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Taalherkenning en het schrijven van Caveman-regelpacks                      | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Compressie uitbreiden](docs/compression/EXTENDING_COMPRESSION.md)        | Voeg je eigen engine of stap aan de pijplijn toe                            | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Gedelegeerd context bewerken](docs/compression/CONTEXT_EDITING.md)       | Claude-only contextbeheer dat is gedelegeerd aan Anthropic                  | `docs/compression/CONTEXT_EDITING.md`            |
| [Geheugen](docs/frameworks/MEMORY.md)                                     | Persistent gespreksgeheugen met FTS5 en vectoren                            | `docs/frameworks/MEMORY.md`                      |
| [Lokale corpuscontext](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)           | Stel één goedgekeurde map met tekstbestanden beschikbaar als context        | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion-context](docs/frameworks/NOTION_CONTEXT.md)                       | Gebruik een Notion-werkruimte als contextbron                               | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian-context](docs/frameworks/OBSIDIAN_CONTEXT.md)                   | Gebruik een Obsidian-vault als contextbron                                  | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### Als je een programmeertool of de omniroute CLI gebruikt

Configureer programmeer-CLI's en editors en gebruik de opdracht `omniroute`. Onderwerp: **CLI-tools en programmeeragents**.

| <img width="2000" height="0" alt=""> Document                                  | Waar het antwoord op geeft                                             | Bestand                                       |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | --------------------------------------------- |
| [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)                            | `setup-*`, `configure` en `run` voor elke ondersteunde tool            | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools reference](docs/reference/CLI-TOOLS.md)                             | Installatie-instructies per tool voor codeer-CLI's en editors          | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code configuration](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Claude Code verwijzen naar een lokale of externe OmniRoute             | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI configuration](docs/guides/CODEX-CLI-CONFIGURATION.md)              | De Codex CLI gebruiken met OmniRoute als backend                       | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integration](docs/frameworks/OPENCODE.md)                            | Hoe OpenCode de catalogus van OmniRoute leest                          | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 plugin](docs/guides/OPENCODE-V2-PLUGIN.md)                        | `@omniroute/opencode-plugin-v2` installeren en configureren            | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 package](../../../@omniroute/opencode-plugin-v2/README.md) | README van het pakket voor de OpenCode v2-plugin                       | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin package](../../../@omniroute/opencode-plugin/README.md)       | README van het pakket voor de OpenCode v1-plugin                       | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider package](../../../@omniroute/opencode-provider/README.md)   | Verouderde configuratiegenerator voor OpenCode                         | `@omniroute/opencode-provider/README.md`      |
| [OpenCode session identity](../../reference/OPENCODE-SESSION-IDENTITY.md)      | Hoe gespreks-id's van OpenCode tussen beurten worden behouden          | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | OmniRoute-modellen in de native Copilot Chat-kiezer van VS Code        | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                 | Dashboardbegeleider voor de CLI die alleen kan kopiëren                | `docs/guides/CLI-COMPANION.md`                |
| [CLI model catalog](../../guides/CLI-MANUAL-MODELS.md)                         | De catalogus lezen en handmatige modelmetadata beheren vanuit de CLI   | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI launch contracts](docs/guides/CLI-LAUNCH-CONTRACTS.md)                    | Gedeeld manifest voor CLI-id's, starten en configuratie                | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI smoke tests](../../guides/CLI-SMOKE-TESTS.md)                             | Geïsoleerde testomgeving voor geïnstalleerde codeer-CLI's              | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI configuration previews](../../security/CLI-CONFIGURATION.md)              | Hoe configuratievoorbeelden en schrijfbewerkingen worden geautoriseerd | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID token](docs/security/CLI_TOKEN.md)                             | Hoe CLI-opdrachten zich authenticeren bij de lokale management-API     | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### Als je tegen de API bouwt

HTTP API, OpenAPI, MCP, A2A, ACP en cloudagents. Onderwerp: **API's en agentprotocollen**.

| <img width="2000" height="0" alt=""> Document                                 | Waar het antwoord op geeft                                                     | Bestand                                    |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------ |
| [API-referentie](docs/reference/API_REFERENCE.md)                             | Publieke `/v1`-interface en de meest gebruikte beheereindpunten                | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI-specificatie](../../openapi.yaml)                                    | Machineleesbare OpenAPI 3.1-specificatie                                       | `docs/openapi.yaml`                        |
| [OpenAI-compatibiliteit](../../reference/OPENAI_COMPATIBILITY.md)             | De OpenAI-vormgegeven client-API op `/v1`                                      | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings-runbook](docs/reference/EMBEDDINGS.md)                            | Operatornotities voor `POST /v1/embeddings`                                    | `docs/reference/EMBEDDINGS.md`             |
| [Quickstart-codevoorbeelden](../../../examples/quickstart/README.md)          | Python-, Node.js-, PHP- en cURL-scripts om te kopiëren en plakken              | `examples/quickstart/README.md`            |
| [Relay-backendstrategie](docs/reference/RELAY_BACKEND_STRATEGY.md)            | De drie relaymodi voor `/api/v1/relay/chat/completions`                        | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Probleemoplossing voor relay](docs/reference/RELAY_TROUBLESHOOTING.md)       | Vercel-, Deno- en Cloudflare-relayproblemen                                    | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server-handleiding](docs/frameworks/MCP-SERVER.md)                       | Installatie, transporten en de referentie voor 129 tools                       | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server-README](../../../open-sse/mcp-server/README.md)                   | MCP-tools, IDE-configuraties, Python/TS/Go-clients                             | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                        | Integratie van de MCP-server voor het converteren van documenten naar Markdown | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Index van integraties](../../integrations/README.md)                         | Externe services en tools die met OmniRoute integreren                         | `docs/integrations/README.md`              |
| [A2A Server-handleiding](docs/frameworks/A2A-SERVER.md)                       | Agentkaart, taken, vaardigheden en streaming                                   | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server-README](../../../src/lib/a2a/README.md)                           | JSON-RPC 2.0-protocol, vaardigheden en taakbeheer                              | `src/lib/a2a/README.md`                    |
| [Handleiding voor agentprotocollen](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Wanneer A2A, ACP of cloudagents te gebruiken                                   | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                 | Agent Client Protocol-register en CLI-launchers                                | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                                | Codex Cloud, Cursor, Devin en Jules orkestreren                                | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                 | HTTPS-verkeer van IDE-agents via OmniRoute omleiden                            | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### Als je OmniRoute wilt uitbreiden of het verkeer ervan wilt volgen

Plug-ins, vaardigheden, ingesloten services, webhooks, exports en studio's. Onderwerp: **Uitbreiden en observeren**.

| <img width="2000" height="0" alt=""> Document                                     | Wat het beantwoordt                                               | Bestand                                  |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------- |
| [Pluginmarktplaats](docs/frameworks/PLUGIN_MARKETPLACE.md)                        | Zelfstandige serverplug-ins en hoe je ze installeert              | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI-plug-insysteem](docs/frameworks/PLUGINS.md)                                  | Breid de `omniroute` CLI uit met `omniroute-cmd-*`-plug-ins       | `docs/frameworks/PLUGINS.md`             |
| [Plugin-SDK](docs/frameworks/PLUGIN_SDK.md)                                       | Referentie voor de plugin-API                                     | `docs/frameworks/PLUGIN_SDK.md`          |
| [Voorbeeld van een Langfuse-plugin](../../../examples/plugins/langfuse/README.md) | Langfuse-traces registreren voor elke gerouteerde voltooiing      | `examples/plugins/langfuse/README.md`    |
| [Skills-framework](docs/frameworks/SKILLS.md)                                     | Herbruikbare mogelijkheden voor modellen en operators             | `docs/frameworks/SKILLS.md`              |
| [Catalogus met agentskills](docs/frameworks/AGENT-SKILLS.md)                      | SKILL.md-bestanden die agents leren OmniRoute te gebruiken        | `docs/frameworks/AGENT-SKILLS.md`        |
| [Ingebedde services](docs/frameworks/EMBEDDED-SERVICES.md)                        | Sidecartools die OmniRoute installeert en beheert                 | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router-backends](docs/architecture/ROUTER_BACKENDS.md)                           | Contract voor native, Bifrost-, CLIProxy- en andere backends      | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                           | HTTP-webhooks voor platformgebeurtenissen                         | `docs/frameworks/WEBHOOKS.md`            |
| [Logexport](docs/frameworks/LOG-EXPORT.md)                                        | Continue export van aanroeplogboeken naar analyticsopslag         | `docs/frameworks/LOG-EXPORT.md`          |
| [Evaluaties](docs/frameworks/EVALS.md)                                            | Routering en modelkwaliteit benchmarken                           | `docs/frameworks/EVALS.md`               |
| [Verkeersinspectie](docs/frameworks/TRAFFIC_INSPECTOR.md)                         | LLM-bewuste debugger voor HTTPS-verkeer                           | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)                         | De playground van het dashboard                                   | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)                     | Providers voor webzoekopdrachten en ophalen in één studio         | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                                 | Opt-in-overlay met een ondertekende catalogus van gratis modellen | `docs/frameworks/RADAR.md`               |
| [Gamificatie](docs/frameworks/GAMIFICATION.md)                                    | Lokale XP, reeksen en klassementen                                | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### Als je upstream-verkeer via proxy's routeert

Uitgaande proxy's, proxypools en egress-beheer. Onderwerp: **Proxy's en netwerk**.

| <img width="2000" height="0" alt=""> Document                       | Wat het beantwoordt                                             | Bestand                              |
| ------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------ |
| [Proxyhandleiding](docs/ops/PROXY_GUIDE.md)                         | HTTP-, HTTPS- en SOCKS5-proxy's voor upstream-verkeer           | `docs/ops/PROXY_GUIDE.md`            |
| [Benoemde bulkimport van proxy's](../../ops/PROXY_BULK_IMPORT.md)   | Veel benoemde proxy's tegelijk plakken                          | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy-payloadverkeer](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | Tellers voor upload- en downloadpayloads per proxy              | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Lokale proxy-coreconfiguratie](../../routing/PROXY_CORE_CONFIG.md) | Een lokale coreconfiguratie genereren vanuit een abonnement     | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [API voor gratis proxy's](docs/reference/FREE_PROXIES_API.md)       | De samengestelde pool van gratis proxy's en de bijbehorende API | `docs/reference/FREE_PROXIES_API.md` |
| [Beleid voor egress-IP-families](docs/security/EGRESS_POLICY.md)    | IPv4 of IPv6 per proxy afdwingen                                | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### Als je de beveiliging beoordeelt

Authenticatie, beveiligingsmaatregelen, hardening en de toeleveringsketen. Onderwerp: **Beveiliging en compliance**.

| <img width="2000" height="0" alt=""> Document                                    | Wat het beantwoordt                                                    | Bestand                                   |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------- |
| [Beveiligingsbeleid](SECURITY.md)                                                | Kwetsbaarheidsmeldingen en ondersteunde versies                        | `SECURITY.md`                             |
| [Guardrails](docs/security/GUARDRAILS.md)                                        | Guardrails voor PII, promptinjectie en modaliteit                      | `docs/security/GUARDRAILS.md`             |
| [Authenticatiepositie voor inferentie](../../security/INFERENCE_AUTH_POSTURE.md) | Hoe `/v1/models` en inferentie-eindpunten worden afgeschermd           | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Autorisatiehandleiding](docs/architecture/AUTHZ_GUIDE.md)                       | Routebewuste, fail-closed-autorisatiepipeline                          | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Routeguard-niveaus](docs/security/ROUTE_GUARD_TIERS.md)                         | De drie beschermingsniveaus voor beheerroutes                          | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                                      | Microsoft Entra ID-tokens voor de client-API                           | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                    | Welke browseroorsprongen responses mogen lezen                         | `docs/security/CORS.md`                   |
| [Compliance en audit](docs/security/COMPLIANCE.md)                               | Auditrecords voor beheer- en provideracties                            | `docs/security/COMPLIANCE.md`             |
| [Stealthhandleiding](docs/security/STEALTH_GUIDE.md)                             | Verwerking van TLS- en headerfingerprints                              | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY-decryptie](docs/security/MITM-TPROXY-DECRYPT.md)                    | Transparante vastlegging voor CLI's die proxy-instellingen negeren     | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Detectie van bans](docs/security/BAN_DETECTION.md)                              | Accountbans detecteren aan de hand van upstreamfouten                  | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                              | Het op trefwoorden gebaseerde inhoudsfilter op de agentrouter-upstream | `docs/security/AGENTROUTER_WAF.md`        |
| [Foutopschoning](docs/security/ERROR_SANITIZATION.md)                            | Stacktraces uit responses houden                                       | `docs/security/ERROR_SANITIZATION.md`     |
| [Openbare inloggegevens](docs/security/PUBLIC_CREDS.md)                          | Hoe openbare upstream-OAuth-waarden worden ingebed                     | `docs/security/PUBLIC_CREDS.md`           |
| [Softwaretoeleveringsketen](docs/security/SUPPLY_CHAIN.md)                       | Herkomst- en integriteitscontroles voor npm en Docker                  | `docs/security/SUPPLY_CHAIN.md`           |
| [Bevindingen van Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)               | Bevestiging door maintainers van bevindingen in de toeleveringsketen   | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS-beveiligingsbaseline](../../security/LTS_SECURITY_BASELINE.md)              | Beveiligingsvoorbereiding voor de v3.9.x LTS-lijn                      | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### Als je de code wilt begrijpen

Hoe het systeem is opgebouwd en hoe je het kunt wijzigen. Onderwerp: **Architectuur en interne werking**.

| <img width="2000" height="0" alt=""> Document                                      | Wat het beantwoordt                                    | Bestand                                             |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| [Architectuur](docs/architecture/ARCHITECTURE.md)                                  | Systeemarchitectuur, gegevensstroom en interne werking | `docs/architecture/ARCHITECTURE.md`                 |
| [Documentatie van de codebase](docs/architecture/CODEBASE_DOCUMENTATION.md)        | Rondleiding door wat er in de repository aanwezig is   | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repositoryoverzicht](docs/architecture/REPOSITORY_MAP.md)                         | Waar elk onderdeel van de code zich bevindt            | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse-architectuur](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                  | De werkruimte van de streamingengine                   | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Wijzigingsscenario's](../../architecture/MODIFICATION_SCENARIOS.md)               | Stapsgewijze recepten voor veelvoorkomende wijzigingen | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Designsysteem](docs/architecture/DESIGN_SYSTEM.md)                                | Visuele identiteit en de meegeleverde UI-kit           | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR voor de persistentiegrens](docs/architecture/persistence-backend-boundary.md) | Verwisselbare persistentie achter `src/lib/db/`        | `docs/architecture/persistence-backend-boundary.md` |
| [Clusterbeslissingen](docs/architecture/cluster-decisions.md)                      | Voorstel voor optionele sidecarprofielen               | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute versus alternatieven](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)     | Functievergelijking met andere opensourcerouters       | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagrammen](../../diagrams/README.md)                                             | Mermaid-bronnen en geëxporteerde SVG's                 | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### Als je wilt bijdragen

Hoe werk in het project terechtkomt en hoe releases worden samengesteld. Onderwerp: **Bijdragen, kwaliteit en releases**.

| <img width="2000" height="0" alt=""> Document                                     | Wat het beantwoordt                                                   | Bestand                                          |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------ |
| [Bijdragen](CONTRIBUTING.md)                                                      | Ontwikkelomgeving en richtlijnen                                      | `CONTRIBUTING.md`                                |
| [Gedragscode](CODE_OF_CONDUCT.md)                                                 | Contributor Covenant                                                  | `CODE_OF_CONDUCT.md`                             |
| [Wijzigingslogboek](CHANGELOG.md)                                                 | Releasegeschiedenis per versie                                        | `CHANGELOG.md`                                   |
| [Roadmap](../../../ROADMAP.md)                                                    | Geplande mijlpalen tot en met v3.9.0 LTS en daarna                    | `ROADMAP.md`                                     |
| [Ontwikkelomgeving](docs/DEVELOPER-ENVIRONMENT.md)                                | Lokaal gedrag van `.env` en secrets tijdens ontwikkeling              | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Gouden pad voor bijdragen](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                 | De kleinst betrouwbare ontwikkellus voor een PR                       | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Branching- en releasemodel](docs/ops/BRANCHING_MODEL.md)                         | Waar PR's naartoe gaan en wat `main` en tags betekenen                | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree-isolatie](../../ops/WORKTREE_ISOLATION.md)                              | Eén worktree en branch per taak                                       | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Strikte regels](../../ops/HARD_RULES_DETAIL.md)                                  | Volledige tekst en onderbouwing van de strikte regels van het project | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Branchbeveiliging voor main](docs/ops/BRANCH_PROTECTION_MAIN.md)                 | Vereiste beveiligingsinstellingen                                     | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                             | De eigen merge queue van het project                                  | `docs/ops/OMNI_QUEUE.md`                         |
| [Runbook voor de merge train](docs/ops/MERGE_TRAIN.md)                            | Procedure voor de merge queue en handmatige merge train               | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay-integratiequeue](../../ops/RELAY_INTEGRATION_QUEUE.md)                     | Opt-in-queueregel voor vooraf samengestelde integraties               | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Kwaliteitscontroles](docs/architecture/QUALITY_GATES.md)                         | Elke kwaliteitscontrole in CI                                         | `docs/architecture/QUALITY_GATES.md`             |
| [Draaiboek voor kwaliteitscontroles](docs/ops/QUALITY_GATE_PLAYBOOK.md)           | Gids voor beoordeling en reproductie van het controlesysteem          | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Contract voor kwaliteitsbewijs](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | Versiebeheerd formaat van het release-acceptatierapport               | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Dekkingsplan](docs/ops/COVERAGE_PLAN.md)                                         | Strategie voor testdekking                                            | `docs/ops/COVERAGE_PLAN.md`                      |
| [Buildwaarschuwingen](../../ops/BUILD_WARNINGS.md)                                | Verwachte buildwaarschuwingen en probleemoplossing voor Bun           | `docs/ops/BUILD_WARNINGS.md`                     |
| [Releasechecklist](docs/ops/RELEASE_CHECKLIST.md)                                 | Validatiestappen vóór de release                                      | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                        | Houd de queue en releasebranch groen                                  | `docs/ops/RELEASE_GREEN.md`                      |
| [Releasestrategie](../../ops/RELEASE_STRATEGY.md)                                 | LTS-traject, kanalen en labels                                        | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                                   | De beslissingschecklist van de maintainer aan het einde van v3.8.59   | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Performancebaseline](../../ops/PERF_BASELINE.md)                                 | Reproduceerbare performancebaseline voor het LTS-traject              | `docs/ops/PERF_BASELINE.md`                      |
| [Homologatiesuite](docs/ops/HOMOLOGATION.md)                                      | E2E-validatie in een echte omgeving                                   | `docs/ops/HOMOLOGATION.md`                       |
| [Runnerboxbewerkingen](docs/ops/RUNNER_BOX.md)                                    | Bewerkingen voor self-hosted CI-runners                               | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### Als je op zoek bent naar assetnotities

Notities over de afbeeldingsassets in `docs/`. Onderwerp: **Werkdocumentatie**.

| Document                                         | <img width="2000" height="0" alt=""> Wat het beantwoordt | Bestand                       |
| ------------------------------------------------ | -------------------------------------------------------- | ----------------------------- |
| [Vlagpictogrammen](../../assets/flags/README.md) | Landenvlaggen die door de taalkeuze worden gebruikt      | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# Belangrijkste bijdragers

> OmniRoute wordt gevormd door een gepassioneerde opensourcecommunity. Deze personen hebben uitzonderlijke bijdragen geleverd die rechtstreeks van invloed zijn op de kwaliteit, stabiliteit en het bereik van het project. **Bedankt.**

<a id="external-contributors-by-merged-pull-requests"></a>

### Externe bijdragers op basis van samengevoegde pull requests

<table>
  <tr><th align="center">Rang</th><th align="left">Bijdrager</th><th align="center">Samengevoegde PR's</th><th align="right">~Gewijzigde regels</th></tr>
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

<sub>De telling is uitgevoerd op 2026-11-16 15:55:12 UTC op <code>release/v3.8.54</code> en opnieuw gecontroleerd op latere merges op 2026-11-17 00:12 UTC. De gepagineerde GitHub GraphQL-telling bevat 10,685 samengevoegde PR's: 4,399 door de eigenaar van de repository, 249 door Dependabot, 6 door andere bots/apps en <b>6,031 externe PR's van 922 verschillende bijdragers</b>. “Gewijzigde regels” zijn de GitHub-toevoegingen + verwijderingen, gelezen op 2026-11-17 voor elke PR die in deze tabel is meegeteld, en omvatten gegenereerde bestanden, lockfiles, catalogi, vertalingen en documentatie; het betreft churn, niet door auteurs geschreven LOC. 46 van de 2,716 PR's in deze tabel melden GitHub-diffs van meer dan 500,000 regels (bijvoorbeeld #13399, een enkele providertoevoeging, vermeldt 2,347 gewijzigde bestanden), waardoor verschillende totalen hierboven hoger uitvallen. Gelijke standen krijgen dezelfde rang.</sub>

<a id="github-attributed-commits"></a>

### Aan GitHub toegeschreven commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 aan GitHub toegekende commits</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 aan GitHub toegekende commits</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 aan GitHub toegekende commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 aan GitHub toegekende commits</sub>
    </td>
  </tr>
</table>

<sub>Opnieuw gecontroleerd op 2026-11-17 00:12:50 UTC: aan GitHub toegekende commits, gerapporteerd door de Contributors API van de repository voor de standaardbranch <code>release/v3.8.54</code>. De API retourneerde 944 identiteiten (430 gebruikers, 2 bots, 512 anonieme identiteiten); deze tabel sluit de maintainer, bots en anonieme identiteiten uit en behoudt gelijke standen. Deze tabel staat los van zowel de bovenstaande rangschikking van gemergede PR's als de onderstaande inventarisatie van Git-metadata.</sub>

> 🙏 De functies, bugfixes en infrastructuurverbeteringen van deze bijdragers vormen een **essentieel onderdeel** van wat OmniRoute betrouwbaar en veelzijdig maakt. Elke pull request, elke testcase en elk i18n-vertaalbestand is belangrijk. Open source wordt gebouwd door mensen zoals zij.

</div>

---

<br/>

<a id="sponsors"></a>

## Sponsoren

<div align="center">

Een hartelijke dank aan de mensen die OmniRoute uit eigen zak financieren — elke bijdrage houdt het project gratis, onafhankelijk en in beweging.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Actieve maandelijkse sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Actieve maandelijkse sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Actieve eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Actieve eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Voormalige maandelijkse sponsor</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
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
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Voormalige eenmalige sponsor</sub>
    </td>
  </tr>
</table>

<sub>… en anderen die liever anoniem blijven 💛</sub>

<sub>Openbare GitHub Sponsors-sponsorschappen opnieuw gevalideerd op 2026-11-17 via de GitHub Sponsors GraphQL API: 13 openbare sponsorschappen (4 actief, 9 voormalig) van in totaal 17. De <code>isActive</code>-status van GitHub bepaalt de bovenstaande actieve labels; voormalige openbare eenmalige sponsors blijven bedankt worden en privésponsors blijven anoniem. Donaties via Ko-fi, Buy Me a Coffee, Liberapay, PIX en crypto worden niet vermeld, omdat hiervoor geen openbaar sponsorrecord bestaat.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Word sponsor →</a></b> — elke dollar houdt OmniRoute gratis en onafhankelijk.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1.200+ bijdragers

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Gecontroleerd op 2026-11-17 bij commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commits, volledige geschiedenis): <b>1.317 genormaliseerde menselijke Git-identiteiten</b> — 943 verschijnen als auteurs van commits (inclusief de beheerder) en 374 alleen in expliciete <code>Co-authored-by</code>-trailers. De telling past <code>.mailmap</code> toe, vergelijkt e-mailadressen hoofdletterongevoelig, voegt numerieke en gewone GitHub-noreplyadressen alleen samen wanneer ze dezelfde gebruikersnaam coderen, sluit 138 bot-/agent-/service-/placeholderidentiteiten en trailerwaarden die geen e-mailadressen zijn uit, en voegt gewone e-mailadressen niet samen alleen omdat hun weergavenamen overeenkomen. Het vorige aantal (1.074 bij <code>1c7135e0fb</code>) was gemeten op een geschiedenis die slechts 7.972 van de 12.041 commits van die commit bevatte; deze methode opnieuw uitgevoerd op de volledige geschiedenis van <code>1c7135e0fb</code> geeft 1.235, dus de toename sindsdien komt door nieuwe bijdragers en niet door een soepelere methode. De afbeelding hierboven is afkomstig van de GitHub Contributors API (944 identiteiten) en toont minder gezichten dan de Git-telling.</sub>

<a id="how-to-contribute"></a>

### Bijdragen

1. Fork de repository
2. Maak een branch vanaf de **actieve** `release/vX.Y.Z`-tip (niet `main`) — zie [Branching- en releasemodel](docs/ops/BRANCHING_MODEL.md)
3. Maak je featurebranch aan (`git checkout -b feat/amazing-feature`)
4. Commit je wijzigingen (`git commit -m 'feat: add amazing feature'`)
5. Push naar de branch (`git push origin feat/amazing-feature`)
6. Open een pullrequest met **base = die `release/vX.Y.Z`-branch**

Zie [CONTRIBUTING.md](CONTRIBUTING.md) voor gedetailleerde richtlijnen.

<a id="releasing-a-new-version"></a>

### Een nieuwe versie releasen

```bash
# Een release aanmaken — npm publish wordt automatisch uitgevoerd
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## Sterren

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Stergeschiedenischart" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Dankbetuigingen

OmniRoute staat op de schouders van reuzen. Het begon als een fork van **[9router](https://github.com/decolua/9router)** en een TypeScript-port van het Go-project **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — en vanaf daar werd elk subsysteem hieronder geïnspireerd door een opensourceproject dat er als eerste was. Elk project heeft een concreet onderdeel van OmniRoute gevormd. Dit is onze dank aan al deze projecten. 🙏

> ⭐ aantallen sterren geverifieerd via de REST API van GitHub op 16 november 2026 — geef deze projecten vooral een ster. De aantallen zijn een exacte momentopname op die datum en zullen natuurlijk veranderen. GrokBridge gaf op die datum HTTP 404 terug; de bronvermelding is behouden.

<a id="lineage--gateway"></a>

### Afstamming & gateway

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Het oorspronkelijke project waarop deze fork is gebouwd — hier uitgebreid met multimodale API's en een volledige herschrijving in TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>De Go-implementatie die deze JavaScript / TypeScript-port heeft geïnspireerd.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>De AI-gateway waarvan de openbare prijsgegevensset onze synchronisatie voor kostenregistratie voedt en waarvan het model voor provider-normalisatie onze routering heeft beïnvloed.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT-broncode aangepast voor de meegeleverde ChatGPT Web → Codex Responses-bridge, inclusief adapters voor browsersessies, response-framing, gebruik en webzoekopdrachten.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Patronen overgezet naar streamherstel, no-thinking-aliases, fallback-webzoekopdrachten, limieten met een schuivend venster, logredactie en geharde launcherflows.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Patronen voor toolkeuze, outputbeperkingen en tool-commit in Cursor Composer aangepast voor de native Cursor-executor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Patronen voor nieuwe aanmeldingen en rotatie van refresh-tokens overgezet naar OAuth-herauthenticatie voor Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code-compatibele standaardwaarden voor transformaties en gedrag rond factureringsheaders gegeneraliseerd naar OmniRoute's configuratiegestuurde bridge.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>De modeltoewijzingen voor Grok, de fake-TypeError Statsig-generator, de aanvraag- en apparaatstandaardwaarden en de NDJSON-responseprocessor zijn wezenlijk aangepast voor OmniRoute's Grok Web-executor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>De voornaamste transitieve broncode achter grok2api-merged; de implementaties voor modellen, headers, payloads, Statsig en verwerking zijn behouden in de Grok Web-afstamming.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>De onderliggende MIT-broncode voor Grok-payloads en apparaatstandaardwaarden, de Statsig-generator en de <code>result.response</code>-processor die via TQZHR en grok2api-merged zijn overgenomen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Een transitieve bron die door grok2api-merged wordt vermeld voor de proxy-poollaag; OmniRoute behoudt deze afstammingsvermelding, maar claimt geen port van een proxy-pool in zijn begrensde Grok Web-executor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>De cookie-geauthenticeerde Grok-proxy en het streamingpatroon voor <code>result.response.token</code> hebben het Grok Web-transport van OmniRoute beïnvloed.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>De oorspronkelijke Grok Web-implementatie is geraadpleegd voor het ontwerp van de HTTP/browser-upstream; het directe HTTP-pad is afgeleid van GrokProxy, dus er wordt geen onafhankelijke port geclaimd.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### Context- & tokencompressie — engines

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute inspireerde</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Het virale project "waarom veel tokens gebruiken als weinig tokens het werk doen" — de filosofie van de holbewoner vormt de basis voor onze standaardcompressiemodus en meer dan 30 regels voor het verwijderen van opvulling en het condenseren.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Compressie van commandoutput met hoge prestaties — inspireerde onze RTK-engine, JSON-filter-DSL, herstel van onbewerkte uitvoer en de gestapelde RTK → Caveman-pipeline.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Omkeerbare contextcompressie (SmartCrusher) — inspireerde onze <code>headroom</code>-engine en het patroon met <code>ccr</code>-ophaalmarkeringen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Onderzoek naar promptcompressie (LLMLingua / LLMLingua-2) — inspireerde onze asynchrone, codeveilige, fail-open <code>llmlingua</code>-engine.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>De JS/ONNX-port (MobileBERT / XLM-RoBERTa) die als worker-threadbackend voor onze LLMLingua-engine wordt gebruikt.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR-tokencompressie — vormt de basis voor ons pt-BR-taalpakket: vermindering van pleonasmen en verwijdering van opvulling, afgestemd op de Braziliaans-Portugese grammatica.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>De virale YAGNI-coderingsvaardigheid van de "luie senior developer" — inspireerde onze <b>less-code</b>-uitvoerstijl: aansturing voor de kleinst mogelijke werkende wijziging die _gegenereerde_ code vermindert (de uitvoergerichte tegenhanger van Cavemans beknopte proza).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>De actiegerichte, ADHD-vriendelijke antwoordstijl werd aangepast voor de beknopte uitvoerstijl van OmniRoute in vijf talen.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### Compacte indelingen, tokenonderzoek en codebewuste tooling

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute inspireerde</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — het kolomgebaseerde model met koptekst en rijen vormde onze tabelvormige compactiefase.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>De compacte graafindeling en het ontwerp met generieke profielen vormden de basis voor de tabelvormige compactie en de Headroom-codecindeling van OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>De MIT TypeScript-implementatie die rechtstreeks als de codec voor generieke Headroom-profielen is opgenomen en uitgebreid.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite-cache + contextdelta's per sessie — inspireerde onze <code>session-dedup</code>-engine.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Compressie van Bash-uitvoer + MCP-profielen — inspireerde onze discipline voor het afbreken van compressie en het verkleinen van MCP-toolmanifesten.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Inhoudsbewuste compressie van uitvoer per bestandstype met afbreken bij fouten — bevestigde onze dispatch per type en het overslaan bij minimale winst.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Vind de spooktokens" — het patroon voor offloaden + herstelbare handles vormde de basis voor ons denken over CCR-offloading.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Een blauwdruk voor sessiegrafieken + deduplicatie van regels over meerdere beurten die onze session-dedup-architectuur vormde.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust-kolomgebaseerde JSON + inhoudgeadresseerd ophalen + deduplicatie over berichten heen — bevestigde het ontwerp van onze <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code>-engines en de cache-stabiele invariant dat de "gecomprimeerde vorm positieonafhankelijk is".</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Compressie van MCP-tool-schema's/beschrijvingen — vormde de basis voor onze vermindering van de kardinaliteit van MCP-toolmanifesten.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Repo-maprangschikking in Aider-stijl — vormde de basis voor onze verkenning van repo-maps en rangschikking voor ophalen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Declaratieve vermindering van shell-uitvoer via MCP — bevestigde onze declaratieve compactie van Bash-uitvoer.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Toolkit voor de TypeScript Compiler API — inspireerde onze parsergebaseerde verwijdering van commentaar, waarbij tekenreeks-, template- en regex-literals behouden blijven.</td></tr>
</table>

<a id="memory--rag"></a>

### Geheugen en RAG

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Universele geheugenlaag — het proxy-als-schrijf-/leesgrensmodel vormde onze geheugenarchitectuur.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Stateful agents met gelaagd geheugen — dit inspireerde ons gelaagde Context Control & Recovery (CCR)-model.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>De ProblemMap-taxonomie van 16 terugkerende RAG/LLM-faalmodi — het gedeelde vocabulaire in onze gids voor probleemoplossing.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### Verkeersinspectie, MITM & transparante proxy

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>MITM-onderschepping/-analyse van verkeer tussen codeerassistenten en LLM's vormde de basis voor de eerste vereisten van Traffic Inspector. Vier eerder afgeleide modules — SSE-samenvoeging, conversatienormalisatie, geheimmaskering en headeropschoning — zijn vervangen door onafhankelijke clean-roomimplementaties op basis van openbare protocolstandaarden. De twee host-passthrough-oppervlakken (<code>passthrough.ts</code> en <code>_internal/bypass.cjs</code>) blijven OmniRoute-interne implementaties die afzonderlijk zijn geclassificeerd; ze zijn niet herschreven als onderdeel van die vervanging.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Transparante proxyroutering per proces — dit inspireerde onze crashveilige MITM-afbouw, socket-idle-time-outs, procesattributie via <code>/proc</code> en TPROXY-captatie.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### Modelgegevens, observeerbaarheid & UI

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Open database met AI-modelspecificaties, prijzen en mogelijkheden — native gesynchroniseerd met onze modelcatalogus.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>De nodegebaseerde grafiekbibliotheek die onze realtime Compression Studio en Combo/Routing Studio aandrijft.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>De live workflowgrafiekvisualisatie van LangGraph Studio inspireerde de realtime cascadeweergave van onze Studio's.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Het trace → span → generation-observeerbaarheidsmodel vormde onze watervalweergave in Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Observeerbaarheid van Istio-service meshes — dit inspireerde onze circuit-breakerbadges en fout-randvisualisaties in de Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>AI/LLM-merklogo's die de providerpictogrammen in ons dashboard weergeven.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Levert de MIT-gelicentieerde SVG-vlaggen voor de taalselector van de README.</td></tr>
</table>

<a id="security"></a>

### Beveiliging

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Een samengestelde lijst met bibliotheken die standaard veilig zijn en richting geeft aan onze beveiligingskeuzes (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### Aanvullende tools

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">Hoe het OmniRoute heeft geïnspireerd</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Dit inspireerde deduplicatie van aanvragen, een noodfallback zonder kosten, inplugbare Auto-Combo-strategieën en meertalige intentieclassificatie.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>De accountbewuste modelremapping, validatie van uitvoerbare paden en het gedrag van plannaamlabels vormden de basis voor de Antigravity-runtime van OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>De compacte indeling voor het aftellen tot het resetten van quota inspireerde de overeenkomstige weergave van providerlimieten in OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>De ACP-integraties inspireerden de automatische detectie van geïnstalleerde CLI-agents door OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Identificeerde het quota-oppervlak van Grok Build; OmniRoute heeft vervolgens de live wire-indeling onafhankelijk geverifieerd en gecorrigeerd.</td></tr>
</table>

<a id="license"></a>

## Licentie

MIT-licentie - zie [LICENSE](../../../LICENSE) voor meer informatie.

---

<div align="center">

**[⬆ Terug naar boven](#omniroute--the-free-ai-gateway)** · Gebouwd met ❤️ voor de open-source AI-community.

<sub>Gemaakt door <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT-licentie · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions ingeschakeld voor community-vragen en -antwoorden -->

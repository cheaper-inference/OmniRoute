# README (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — இலவச AI கேட்வே

**[Diego Souza](https://github.com/diegosouzapw) உருவாக்கியது**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — குறியீட்டாக்கத்தை ஒருபோதும் நிறுத்த வேண்டாம். ஒவ்வொரு AI கருவியும் → 541 வழங்குநர்கள் — 140+ இலவச சலுகையுடன் — ஒரே endpoint வழியாக. Claude Code, Codex, Cursor, Cline, Copilot & Antigravity ஆகியவற்றை தானியங்கி fallback உடன் இலவச Claude / GPT / Gemini-க்கு இணைக்கிறது. RTK + Caveman அடுக்கப்பட்ட சுருக்கம் 15–95% டோக்கன்களை (~89% சராசரி) சேமிக்கிறது — வரம்புகளை ஒருபோதும் எட்ட வேண்டாம். 541 AI வழங்குநர்கள் · 140+ இலவச சலுகையுடன் · 22 routing strategies · தொடங்க $0. அட்டவணையின் ஒவ்வொரு வரியையும் சேர்த்து மாதத்திற்கு ~11.8B இலவச டோக்கன்கள், முடிவடைந்த சலுகைகளும் உட்பட"/>

<br/>

**மாதத்திற்கு ~11.8B\* இலவச டோக்கன்கள். 541 வழங்குநர்கள், 78 இலவச அணுகலுடன். 311 தனித்துவமான இலவச மாதிரிகள்.**

OmniRoute, பல டஜன் AI வழங்குநர்களின் இலவச அடுக்குகளை ஒரே `/v1` API-க்குப் பின்னால் வழங்குகிறது; அதனுடன் உங்கள் கட்டண விசைகள் மற்றும் தனிப்பயன் OpenAI-compatible அல்லது Anthropic endpoint-களையும் இணைக்கலாம். ஒவ்வொரு கோரிக்கைக்கும் ஒரு route-ஐத் தேர்ந்தெடுத்து, ஒரு வழங்குநர் தனது வரம்பை எட்டும்போது அடுத்த வழங்குநருக்குச் செல்கிறது. ஒவ்வொரு quota-வையும் கண்காணிப்பதால், எவ்வளவு மீதமுள்ளது என்பதை நீங்கள் அறிந்துகொள்ளலாம்; prompt compression ஒவ்வொரு quota-வும் நீண்ட நேரம் நீடிக்கச் செய்கிறது. இவை அனைத்தும் இலவசமும் open source-உம் ஆகும்.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute டாஷ்போர்டு" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute வீடியோவைப் பார்க்கவும்" width="820"/>
</a>

[![npm பதிப்பு](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![மாதத்திற்கு npm பதிவிறக்கங்கள்](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![சமீபத்திய வெளியீடு](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![வெளியீட்டு சொத்து பதிவிறக்கங்கள்](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![நட்சத்திரங்கள்](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![உரிமம்: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm உடன் OmniRoute-ஐ நிறுவவும்"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker உடன் OmniRoute-ஐ இயக்கவும்"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS-க்கான OmniRoute-ஐ பதிவிறக்கவும்"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows-க்கான OmniRoute-ஐ பதிவிறக்கவும்"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux-க்கான OmniRoute-ஐ பதிவிறக்கவும்"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## மூன்றாம் தரப்பு இலவச அடுக்குகள் முழுவதும் மாதத்திற்கு ~11.8B\* இலவச Tokens

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute இலவச-tier budget அட்டை. அட்டவணையின் ஒவ்வொரு வரியையும் சேர்த்து மாதத்திற்கு ~11.8B இலவச டோக்கன்கள், முடிவடைந்த சலுகைகளும் உட்பட; ஒவ்வொரு பகிரப்பட்ட quota-வையும் ஒருமுறை மட்டுமே கணக்கிடும்போது மாதத்திற்கு ~135M. ஒருமுறை signup credits உடன் உங்கள் முதல் மாதத்தில் ~266M வரை. வெளியிடப்பட்ட quota-வுடன் 34 pools மற்றும் இலவச அணுகலுடன் 369 catalog rows ஆகியவை ஒரே endpoint-க்குப் பின்னால் உள்ளன; catalog 2026-12-16 அன்று தணிக்கை செய்யப்பட்டது. உண்மையான எண்ணிக்கை எங்கிருந்து வருகிறது என்பதை bar காட்டுகிறது; ஒவ்வொரு pool-க்கும் ஒரு segment. Signup credits மற்றும் token cap இல்லாத இலவச வழங்குநர்கள் தனியாகப் பட்டியலிடப்பட்டு, இதில் ஒருபோதும் சேர்க்கப்படுவதில்லை. /dashboard/free-tiers இல் நேரடியாகப் பயன்படுத்தப்பட்ட மற்றும் மீதமுள்ள டோக்கன்கள்."/>

</div>

> **இங்கே உள்ள அனைத்தும் இலவசம். நேரடிக் catalog-க்கு ஒரு GitHub star தேவை. பிற catalog-கள் நேரடித் தரவுக்காக ஆண்டுக்கு US$ 19 முதல் lifetime access-க்கு US$ 49 வரை கட்டணம் வசூலிக்கின்றன.**
> <br/>
> <br/> **உங்கள் சொந்த provider accounts-ஐக் கொண்டு வாருங்கள்.** இவை மூன்றாம் தரப்பு இலவச அடுக்குகள்; OmniRoute வழங்கும் token grant அல்ல. பதிவுசெய்து, வழங்குநர் கேட்கும் இடங்களில் credentials-ஐப் பெற்று, நீங்கள் பயன்படுத்தக்கூடியவற்றை இணைக்கவும். ஒவ்வொரு வழங்குநரும் தங்களுக்கான limits, availability மற்றும் terms-ஐ நிர்ணயிக்கின்றனர்.
> நேரலையில் உள்ள `/dashboard/free-tiers` பக்கத்தின் animated summary. ஒவ்வொரு எண்ணிக்கையும் எவ்வாறு கணக்கிடப்படுகிறது: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Catalog கடைசியாக 2026-12-16 அன்று தணிக்கை செய்யப்பட்டது. எண்ணிக்கைகள் இரு திசைகளிலும் மாறும். ஒரு வழங்குநர் இலவச tier-ஐ முடித்தால் உண்மையான எண்ணிக்கை குறையும். புதிய ஒன்று வந்தால் அது உயரும். catalog கணக்கிடும் மதிப்பையே நாங்கள் வெளியிடுகிறோம்; மேலாக round செய்யப்பட்ட best case-ஐ ஒருபோதும் வெளியிடுவதில்லை.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67 மொழிகளில்</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="ஆங்கிலம் (en)" title="ஆங்கிலம் (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="போர்த்துகீசியம் — பிரேசில் (pt-BR)" title="போர்த்துகீசியம் — பிரேசில் (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="போர்த்துகீசியம் (pt)" title="போர்த்துகீசியம் (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="ஸ்பானிஷ் (es)" title="ஸ்பானிஷ் (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="பிரெஞ்சு (fr)" title="பிரெஞ்சு (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="இத்தாலியன் (it)" title="இத்தாலியன் (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="ஜெர்மன் (de)" title="ஜெர்மன் (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="டச்சு (nl)" title="டச்சு (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="ரஷ்யன் (ru)" title="ரஷ்யன் (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="உக்ரைனியன் (uk-UA)" title="உக்ரைனியன் (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="போலிஷ் (pl)" title="போலிஷ் (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="செக் (cs)" title="செக் (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="ஸ்லோவாக் (sk)" title="ஸ்லோவாக் (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="ருமேனியன் (ro)" title="ருமேனியன் (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="ஹங்கேரியன் (hu)" title="ஹங்கேரியன் (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="பல்கேரியன் (bg)" title="பல்கேரியன் (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="டேனிஷ் (da)" title="டேனிஷ் (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="ஃபின்னிஷ் (fi)" title="ஃபின்னிஷ் (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="நார்வேஜியன் (no)" title="நார்வேஜியன் (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="ஸ்வீடிஷ் (sv)" title="ஸ்வீடிஷ் (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="சீனம் — எளிமைப்படுத்தப்பட்டது (zh-CN)" title="சீனம் — எளிமைப்படுத்தப்பட்டது (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="சீனம் — பாரம்பரியமானது (zh-TW)" title="சீனம் — பாரம்பரியமானது (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="ஜப்பானியம் (ja)" title="ஜப்பானியம் (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="கொரியன் (ko)" title="கொரியன் (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="தாய் (th)" title="தாய் (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="வியட்நாமியம் (vi)" title="வியட்நாமியம் (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="இந்தோனேசியம் (id)" title="இந்தோனேசியம் (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="மலாய் (ms)" title="மலாய் (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="ஃபிலிப்பினோ (phi)" title="ஃபிலிப்பினோ (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="இந்தி (hi)" title="இந்தி (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="குஜராத்தி (gu)" title="குஜராத்தி (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="மராத்தி (mr)" title="மராத்தி (mr)"></a>
  <a href="README.md"><img src="../../assets/flags/in.svg" width="30" alt="தமிழ் (ta)" title="தமிழ் (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="தெலுங்கு (te)" title="தெலுங்கு (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="வங்காளம் (bn)" title="வங்காளம் (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="உருது (ur)" title="உருது (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="பாரசீகம் (fa)" title="பாரசீகம் (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="அரபு (ar)" title="அரபு (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="ஹீப்ரு (he)" title="ஹீப்ரு (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="துருக்கியம் (tr)" title="துருக்கியம் (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="அசர்பைஜானி (az)" title="அசர்பைஜானி (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="சுவாஹிலி (sw)" title="சுவாஹிலி (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="கிரேக்கம் (el)" title="கிரேக்கம் (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="குரோஷியன் (hr)" title="குரோஷியன் (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="செர்பியன் (sr)" title="செர்பியன் (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="லிதுவேனியன் (lt)" title="லிதுவேனியன் (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="எஸ்டோனியன் (et)" title="எஸ்டோனியன் (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="லாட்வியன் (lv)" title="லாட்வியன் (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="ஸ்லோவேனியன் (sl)" title="ஸ்லோவேனியன் (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="மால்டிஸ் (mt)" title="மால்டிஸ் (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="ஐரிஷ் (ga)" title="ஐரிஷ் (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="கன்னடம் (kn)" title="கன்னடம் (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="மலையாளம் (ml)" title="மலையாளம் (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ஒடியா (or)" title="ஒடியா (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="பஞ்சாபி (pa)" title="பஞ்சாபி (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="நேபாளி (ne)" title="நேபாளி (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="சிங்களம் (si)" title="சிங்களம் (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="பர்மியம் (my)" title="பர்மியம் (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="கெமர் (km)" title="கெமர் (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ஹவுசா (ha)" title="ஹவுசா (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="யொருபா (yo)" title="யொருபா (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="இக்போ (ig)" title="இக்போ (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="அம்ஹாரிக் (am)" title="அம்ஹாரிக் (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="உஸ்பெக் (uz)" title="உஸ்பெக் (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="ஜார்ஜியன் (ka)" title="ஜார்ஜியன் (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="ஆர்மீனியன் (hy)" title="ஆர்மீனியன் (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="போஸ்னியன் (bs)" title="போஸ்னியன் (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### சமூகத்தில் இணையுங்கள்

**👋 Maintainer-ஐப் பின்தொடருங்கள் — புதிய providers, releases & tips-ஐ முதலில் பெறுங்கள்:**

[![LinkedIn-ல் Diego-வைப் பின்தொடருங்கள்](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![@diegosouzapw-ஐ GitHub-ல் பின்தொடருங்கள்](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Website](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**கேள்விகள், provider tips, roadmap & support → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Official Channel](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![நட்சத்திரங்கள்](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![நட்சத்திர வரலாறு தரவரிசை](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub தரவரிசை](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![திறந்த மூல LLM நுழைவாயில்கள்](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute நட்சத்திர தரவரிசை: GitHub நட்சத்திரங்களின் அடிப்படையில் முன்னணி ஐந்து திறந்த மூல LLM நுழைவாயில்கள், அவற்றில் OmniRoute மட்டுமே பெயரிடப்பட்டுள்ளது. GitHub API இலிருந்து தினமும் புதுப்பிக்கப்படுகிறது."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## கேட்வே தொடர்ந்து வளர்கிறது

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute release rail. Prepare window: v3.8.50 முதல் v3.8.53 வரை (registry, decomposition, headless mode) மற்றும் v3.8.54 (release infrastructure, கடைசி prepare release). Validate window: மேம்பாடுகள் தொடர்ந்து சேர்க்கப்பட்டாலும், முதலில் fixes: v3.8.55 characterization tests மற்றும் boundaries, v3.8.56 canary மற்றும் performance baseline, v3.8.57 security மற்றும் compliance sweep, v3.8.58 3.9.0 cut-ன் dry run, v3.8.59 இறுதி freeze மற்றும் GO/NO-GO. பின்னர் v3.9.0 LTS: stable/v3 line, develop-இல் v4 திறக்கப்படுகிறது. v3.8.60 இல்லை."/>

<p align="center"><b><a href="../../../ROADMAP.md">வழித்தடம்</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">வெளியீட்டு உத்தி</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO சரிபார்ப்புப் பட்டியல்</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS ஆதரவு சாளரம்</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## நிறுவி, வழங்குநரை இணைத்து, பின்னர் ஒரு endpoint வழியாக வழிமாற்றுங்கள்

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute-ஐப் பயன்படுத்துவதற்கான நான்கு படிகள். npm install -g omniroute மூலம் நிறுவி, omniroute-ஐ இயக்கி, dashboard-ல் ஒரு வழங்குநரை இணைத்து API key-ஐ உருவாக்கி, பின்னர் model auto உடன் http://localhost:20128/v1-ஐ அழைக்கவும்."/>

```bash
# ஒரு வழங்குநரை இணைத்த பிறகு, Dashboard → API Keys-ல் உங்கள் OmniRoute key-ஐ உருவாக்கவும்:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto`-க்கு தகுதியான route தேவை. புதிதாக நிறுவிய நிலையில் தகுதியான keyless இலக்குகள் எதுவும் இல்லாமல் இருக்கலாம்; மேலும் keyless வழங்குநர் மூன்றாம் தரப்பு clients-ஐ நிராகரிக்கலாம். `tos: avoid` எனக் குறிக்கப்பட்ட வழங்குநர்கள், Kiro உட்பட, இயல்புநிலையாக தானியங்கி வழிமாற்றத்திலிருந்து விலக்கப்படுகின்றனர்; ஒரு account-ஐ இணைப்பது அந்த அமைப்பை மாற்றாது. வழங்குநரைத் தேர்ந்தெடுப்பதற்கு முன் [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md)-ஐப் பார்க்கவும்.</sub>

<sub>**Python, Node.js, PHP மற்றும் cURL**-க்கான copy-paste quickstart scripts: [`examples/quickstart/`](../../../examples/quickstart/). படிப்படியான பதிப்பு: [Quick Start](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# வாக்குறுதி

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="வாக்குறுதி — ஒரே endpoint மற்றும் 541 வழங்குநர்கள். மற்றொரு ஆரோக்கியமான இலக்கு கிடைக்கும் வரை தானியங்கி fallback வழிமாற்றத்தைத் தொடரச் செய்கிறது. ஆறு தூண்கள்: 541 வழங்குநர்களில் resilient fallback · தகுதியான பணிச்சுமைகளில் 95% வரை token சேமிப்பு · தொடங்க $0; இலவச சலுகையுடன் 140+ வழங்குநர்கள் மற்றும் மீண்டும் கிடைக்கும்/keyless இலவசமாக எப்போதும் வழங்கப்படும் 59 வழங்குநர்கள் · ஒரே config மூலம் 39 CLI/agent ஒருங்கிணைப்புகள் · /v1-ல் OpenAI, Claude, Gemini மற்றும் Responses API compatibility · circuit breakers, TLS stealth, MCP 129 tools, A2A, memory, guardrails, evals மற்றும் 9,500+ கண்காணிக்கப்படும் test files முழுவதும் 65,000+ static test declarations உள்ளிட்ட production controls."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# ஏன் OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="ஏன் OmniRoute — 10 dashboard-கள், செயலிழந்த API keys மற்றும் எதிர்பாராத bills ஆகியவற்றை நிர்வகிப்பதை நிறுத்துங்கள். பத்து தினசரி சிக்கல்கள் மற்றும் தீர்வுகள்: பயன்படுத்தப்படாமல் காலாவதியாகும் quota → subscriptions-ஐ அதிகபட்சமாகப் பயன்படுத்துதல்; coding நடுவில் rate limits → 4-tier auto-fallback (Subscription → API → Cheap → Free); tokens-ஐ அதிகமாகப் பயன்படுத்தும் tool outputs → RTK + Caveman compression (15–95%); அதிக விலையுள்ள APIs → குறைந்த input-token விலைகளை முதலில் முயற்சிக்கும் cost-optimized routing; ஒவ்வொரு tool-க்கும் தனித்தனி setup → ஒரே endpoint, ஒரே dashboard; தடுக்கப்படும் AI → 3-level proxy + TLS stealth; செயலிழந்த keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); ஒரே subscription-ஐப் பகிரும் குழு → fair-share quotas உடைய key pools; prompts ஒருவரின் cloud வழியாகச் செல்லுதல் → AES-256-GCM encrypted keys உடன் local-first; செலவினத் தெரிவுநிலை இல்லாமை → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: உங்கள் IDE அல்லது CLI (Claude Code, Cursor, Cline…) ஒரே local endpoint-ஐ (http://localhost:20128/v1) அழைக்கிறது; OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) தகுதியான ஆரோக்கியமான இலக்கு இருக்கும் வரை 4 provider tiers முழுவதும் fallback செய்ய முடியும் — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap மற்றும் Tier 4 Free."/>

</div>

<br/>

## கிடைக்கிறது

இந்த README-யின் ஒவ்வொரு பிரிவும், நீங்கள் செய்ய விரும்புவதை அடிப்படையாகக் கொண்டு தொகுக்கப்பட்டுள்ளது.

| இலக்கு                       | பிரிவுகள்                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **தொடக்கம்**                  | [நிறுவுதல், இணைத்தல், முதல் கோரிக்கை](#install-connect-a-provider-then-route-through-one-endpoint) · [விரைவு தொடக்கம்](#quick-start) · [மேலும் நிறுவல் முறைகள்](#more-install-methods--docker-source-pnpm-arch) · [இலவச அடுக்கு டோக்கன் பட்ஜெட்](#free-tokens) · [மொழிகள்](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **புரிந்துகொள்ளுதல்**          | [வாக்குறுதி](#the-promise) · [OmniRoute ஏன்?](#why-omniroute) · [OmniRoute-ஐ வேறுபடுத்துவது என்ன](#what-sets-omniroute-apart) · [கேட்வே தொடர்ந்து வளர்கிறது](#the-gateway-keeps-growing) · [புதியவை என்ன](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **வழிப்படுத்துதல்**            | [கலவைகள்](#combos-the-flagship) · [பூஜ்ய-கட்டமைப்பு `auto`](#zero-config-just-use-auto) · [22 வழிப்படுத்தல் உத்திகள்](#routing-strategies) · [மீள்திறன் அடுக்குகள்](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **வழங்குநர்கள் மற்றும் கருவிகள்** | [AI வழங்குநர்கள்](#ai-providers) · [ஒவ்வொரு முக்கிய ஆய்வகமும்](#every-major-lab--through-one-endpoint) · [தினமும் அல்லது மாதமும் இலவசம்](#free-every-day-or-month) · [சோதனைக் காலங்கள் மற்றும் பதிவுபெறுதல் வரவுகள்](#trial-and-signup-credits) · [இணக்கமான CLI-கள் மற்றும் குறியீட்டு முகவர்கள்](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **இதை இயக்கவும்**             | [OmniRoute எங்கு இயங்குகிறது](#where-omniroute-runs) · [VS Code-க்கான OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS-க்கான OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [தனிப்பட்ட மற்றும் உள்ளூரை முதன்மைப்படுத்தியது](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **CLI மற்றும் நெறிமுறைகள்**    | [முழுமையான CLI, MCP மற்றும் A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [தொலைநிலைப் பயன்முறை](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [ஒரு agent-ஐ இணைக்கவும்](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **டோக்கன்களைச் சேமிக்கவும்**     | [சுருக்க மேலோட்டம்](#save-1595-tokens--automatically) · [இது எவ்வாறு செயல்படுகிறது](#how-it-works--pipeline-architecture--savings-math) · [13-engine அடுக்கு](#engine-stack) · [வெளியீட்டு பாணிகள் மற்றும் ஒவ்வொரு கோரிக்கைக்கான கட்டுப்பாடு](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **பார்க்கவும்**                | [செயல்பாட்டில் OmniRoute](#omniroute-in-action) · [வீடியோ வழிகாட்டிகள்](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **குறிப்பு**                 | [தொழில்நுட்ப அடுக்கு](#tech-stack) · [ஆவணப்படுத்தல்](#documentation) · [புதிய பயனர்கள்](#if-you-are-new-to-omniroute) · [நிர்வாகிகள்](#if-you-are-deploying-or-operating-a-server) · [வழித்தட ஆவணங்கள்](#if-you-want-to-control-how-requests-are-routed) · [செலவு மற்றும் ஒதுக்கீடு](#if-you-want-to-track-spend-and-quota) · [வழங்குநர் வழிகாட்டிகள்](#if-you-are-connecting-a-specific-provider) · [டோக்கன்கள் மற்றும் சூழல்](#if-you-want-to-save-tokens-or-add-context) · [குறியீட்டு கருவிகள் மற்றும் CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [நீட்டிப்புகள் மற்றும் போக்குவரத்து](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [மேல்நிலைப் proxy-கள்](#if-you-route-upstream-traffic-through-proxies) · [பாதுகாப்பு மதிப்பாய்வு](#if-you-are-reviewing-security) · [குறியீடு](#if-you-want-to-understand-the-code) · [பங்களிப்பு](#if-you-want-to-contribute) · [Asset குறிப்புகள்](#if-you-are-looking-for-asset-notes) |
| **சமூகம்**                   | [சமூகம் மற்றும் உதவி](#community--help) · [சமூகத்தில் இணையவும்](#join-the-community) · [முக்கிய பங்களிப்பாளர்கள்](#top-contributors) · [ஒன்றிணைக்கப்பட்ட pull request-களின்படி](#external-contributors-by-merged-pull-requests) · [GitHub-க்கு உரிய commits-களின்படி](#github-attributed-commits) · [அனைத்து பங்களிப்பாளர்களும்](#1200-contributors) · [பங்களிப்பது எப்படி](#how-to-contribute) · [புதிய பதிப்பை வெளியிடுதல்](#releasing-a-new-version) · [Stars](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **ஆதரவு மற்றும் பாராட்டுகள்**   | [OmniRoute-க்கு ஆதரவு](#support-omniroute) · [ஆதரவாளர்கள்](#sponsors) · [திறந்த மூல நண்பர்கள்](#supported-by-our-open-source-friends) · [உரிமம்](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **நன்றியறிதல்கள்**             | [மேலோட்டம்](#acknowledgments) · [வம்சாவளி மற்றும் நுழைவாயில்](#lineage--gateway) · [சுருக்க இயந்திரங்கள்](#context--token-compression--engines) · [சுருக்கமான வடிவங்கள் மற்றும் குறியீடு-விழிப்புணர்வு கருவிகள்](#compact-formats-token-research--code-aware-tooling) · [நினைவகம் மற்றும் RAG](#memory--rag) · [போக்குவரத்து ஆய்வு மற்றும் MITM](#traffic-inspection-mitm--transparent-proxy) · [மாதிரி தரவு, கண்காணிப்புத்திறன் மற்றும் UI](#model-data-observability--ui) · [பாதுகாப்பு](#security) · [துணை கருவிகள்](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                           |

<br/>

<a id="combos-the-flagship"></a>

## காம்போக்கள்: முதன்மை அம்சம்

1. **`auto` மூலம் தொடங்குங்கள்.** உங்கள் OpenAI-இணக்கமான கிளையண்டில் மாதிரியை அமைக்கவும். இணைக்கப்பட்ட வழங்குநர்களிலிருந்து OmniRoute ஒரு மெய்நிகர் காம்போவை உருவாக்கி, வேட்பாளர்களை நேரடியாக மதிப்பெண் கணக்கிடுகிறது.
2. **மேலும் கட்டுப்பாட்டிற்கு ஒரு காம்போவைச் சேமிக்கவும்.** ஒரு பெயர், இலக்கு பட்டியல் மற்றும் உத்தியைத் தேர்ந்தெடுத்து, அந்தப் பெயரை மாதிரியாகப் பயன்படுத்தவும். எந்த இலக்கு முதலில் முயற்சிக்கப்பட வேண்டும், மீதமுள்ளவை எவ்வாறு முயற்சிக்கப்பட வேண்டும் என்பதை உத்தி அமைக்கிறது.

ஒரு காம்போ தானாகவே பல மாதிரிகளுக்கு இடையே வழிமாற்றுகிறது. ஒதுக்கீடு தீர்ந்துவிட்டால், வழங்குநர் தோல்வியடைந்தால் அல்லது மாதிரி பூட்டப்பட்டால், அடுத்த தகுதியான, ஆரோக்கியமான இலக்கை முயற்சிக்கிறது.

<a id="zero-config-just-use-auto"></a>

### கட்டமைப்பு தேவையில்லை: `auto`-வைப் பயன்படுத்துங்கள்

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

மாறுபாடுகள் எடைகளைச் சரிசெய்கின்றன. கடைசியாக அறியப்பட்ட நல்ல வழிமாற்றம், கடைசியாக வெற்றியடைந்த வழங்குநருடன் அது தோல்வியடையும் வரை தொடர்கிறது; பின்னர் மதிப்பெண்கள் மீண்டும் கணக்கிடப்படுகின்றன. `auto/fast` மற்றும் `auto/cheap` ஆகியவை விருப்பங்களை வெளிப்படுத்துகின்றன; ஆனால் அவை அதிவேகமான அல்லது குறைந்த விலையுள்ள மாதிரிக்கு உத்தரவாதம் அளிக்காது.

| Model ID            | நடத்தை                                                                                                                                                                                                                                                                                                                                         |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | சமநிலைப்படுத்தப்பட்ட இயல்புநிலை எடைகள்.                                                                                                                                                                                                                                                                                                             |
| `auto/fast`         | குறைந்த தாமதத்திற்கும் வழங்குநர் ஆரோக்கியத்திற்கும் முன்னுரிமை அளிக்கிறது.                                                                                                                                                                                                                                                                                |
| `auto/cheap`        | பட்டியலில் உள்ள குறைந்த விலைகளுக்கு முன்னுரிமை அளிக்கிறது.                                                                                                                                                                                                                                                                                           |
| `auto/coding`       | குறியீடு உருவாக்கத்திற்கான தரத்திற்கு முன்னுரிமை அளிக்கும் எடைகள்.                                                                                                                                                                                                                                                                                      |
| `auto/smart`        | தரத்திற்கு முன்னுரிமை அளிக்கும் எடைகள்; 10% ஆய்வுடன் (இயல்புநிலை 5%).                                                                                                                                                                                                                                                                                  |
| `auto/lkgp`         | `auto`-வுக்கு இணையான எடைகளுடன், கடைசியாக அறியப்பட்ட நல்ல வழிமாற்றத்தை வெளிப்படையாகப் பயன்படுத்துகிறது.                                                                                                                                                                                                                                                   |
| `auto/subscription` | நேரடியாகச் சரிபார்க்கப்பட்ட திட்ட ஒதுக்கீட்டை மட்டுமே பயன்படுத்துகிறது. எதுவும் கிடைக்காதபோது HTTP 503-ஐத் திருப்பி, கட்டணம் வசூலிக்கப்படும் மாற்று வழியைத் தவிர்க்கிறது.                                                                                                                                                                                              |
| `auto/thrifty`      | திட்டம் → விசையில்லா → இலவசம் → குறைந்த விலை → பிரீமியம். கட்டணம் வசூலிக்கப்படும் மாதிரிகளை அடையக்கூடும்; ஒதுக்கீடும் குளிர்விப்பு காலமும் அனுமதிக்கும்போது திட்டத்திற்குத் திரும்புகிறது.                                                                                                                                                                               |
| `auto/offline`      | ஒதுக்கீடு மற்றும் விகித வரம்பு மீதமுள்ள திறனுக்கு முன்னுரிமை அளிக்கிறது. கோரிக்கைகள் இன்னும் உங்கள் வழங்குநர்களுக்கே அனுப்பப்படுகின்றன.                                                                                                                                                                                                                             |
| `auto/chaos`        | ஒவ்வொரு வழங்குநருக்கும் ஒரு மாதிரியை இணையாக இயக்குகிறது; இயல்பாக அதிகபட்சம் ஐந்து மாதிரிகள் அல்லது உள்ளமைக்கப்பட்டால் பத்து மாதிரிகள் வரை. ஒவ்வொரு மாதிரிக்கும் ஒரு upstream அழைப்பு. முதலிடம் பெற்ற பதிலைத் திருப்புகிறது; அல்லது முதன்மை மாதிரி தோல்வியடைந்தால், கடைசியாக வெற்றியடைந்த குழுப் பதிலைத் திருப்புகிறது. பதில்களை ஒரு நீதிபதியுடன் ஒருங்கிணைக்க `fusion`-ஐப் பயன்படுத்தவும். |

வகை மற்றும் விருப்ப அடுக்கு எடுத்துக்காட்டுகளில் `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` மற்றும் `auto/vision` ஆகியவை அடங்கும். இணைக்கப்பட்ட எந்த வேட்பாளரும் பொருந்தவில்லை என்றால், கோரிக்கை HTTP 503-ஐத் திருப்புகிறது; மேலும் தொகுப்பு குறுகியதாகவே இருக்கும். [Auto-Combo வழிகாட்டி](./docs/routing/AUTO-COMBO.md) · [சந்தா-முன்னுரிமை வழிமாற்றம்](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### அல்லது நீங்களே உருவாக்குங்கள்: 22 வழிமாற்ற உத்திகள்

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI 22 உத்திகளில் 15-ஐ ஏற்கிறது. டாஷ்போர்டும் combos API-யும் 22 உத்திகளையும் ஏற்கின்றன.

| Strategy            | Behavior                                                                                                                                                                                                                                                        |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16-காரணி Auto-Combo மதிப்பீட்டாளர் மூலம் வேட்பாளர்களை நேரலையில் வரிசைப்படுத்தும்.                                                                                                                                                                                          |
| `cache-optimized`   | prompt முன்னொட்டை தற்காலிகச் சேமிப்பில் வைத்திருக்கக்கூடிய கணக்கிற்கு முன்னுரிமை அளிக்கும்.                                                                                                                                                                                   |
| `context-optimized` | அறியப்பட்ட மிகப்பெரிய context சாளரத்தை முதலில் முயற்சிக்கும்.                                                                                                                                                                                                           |
| `context-relay`     | உங்கள் வரிசையைத் தக்கவைத்து, கணக்குகளை மாற்றும்போது உரையாடல் சுருக்கத்தை அனுப்பும்.                                                                                                                                                                                          |
| `cost-optimized`    | catalog உள்ளீட்டு-token விலையின் அடிப்படையில் வரிசைப்படுத்தும்; தெரியாதவை இறுதியில் வரும். இறுதி கோரிக்கைச் செலவு மாறுபடலாம்.                                                                                                                                                 |
| `expiry-first`      | காலாவதியாக வாய்ப்புள்ள quota-வைச் செலவிடும்; மீட்டமைக்கும் நேரம் வரை ஒரு மணிநேரத்திற்கு மீதமுள்ள அளவு அதிகமானதை முதலில் தேர்ந்தெடுக்கும்.                                                                                                                                          |
| `fill-first`        | முதலில் கிடைக்கும் இலக்கில் அது தீரும் அல்லது தோல்வியடையும் வரை தொடரும்; பின்னர் அடுத்ததிற்குச் செல்லும்.                                                                                                                                                                         |
| `fusion`            | ஒரு panel-ஐ இணையாக வினவிச், ஒரு judge மூலம் ஒரே பதிலைத் தொகுக்கும்.                                                                                                                                                                                                  |
| `headroom`          | 5-மணி மற்றும் வாராந்திர சாளரங்களில் அதிகம் காலியாக உள்ள திறனைத் தேர்ந்தெடுக்கும்.                                                                                                                                                                                           |
| `jev`               | TypeSafe Jev உங்கள் வரிசைப்படுத்தப்பட்ட பட்டியலில் எந்த உள்ளீடுகள் இயங்க வேண்டும் என்பதைத் தேர்ந்தெடுக்கும். ஒவ்வொரு கோரிக்கைக்கும் ஒரு பகுதியை அனுப்பவும், கட்டண TypeSafe அழைப்புகளைப் பயன்படுத்தவும் `COMBO_JEV_STRATEGY_ENABLED`-ஐ இயக்கவும். இது முடக்கப்பட்டிருந்தால், உங்கள் வரிசையே பயன்படுத்தப்படும். |
| `least-used`        | இந்த combo-வில் பதிவுசெய்யப்பட்ட கோரிக்கைகள் மிகக் குறைவாக உள்ள இலக்கைத் தேர்ந்தெடுக்கும்.                                                                                                                                                                                     |
| `lkgp`              | கடைசியாக வெற்றியடைந்த provider-ஐ முதலில் முயற்சிக்கும்; இல்லையெனில் உங்கள் வரிசையைத் தக்கவைக்கும்.                                                                                                                                                                            |
| `p2c`               | இரண்டு இலக்குகளை மாதிரியாகத் தேர்ந்தெடுத்து, வெற்றி விகிதம் மற்றும் தாமதத்தின் அடிப்படையில் ஒன்றைத் தேர்ந்தெடுக்கும்.                                                                                                                                                               |
| `pipeline`          | ஒவ்வொரு படியின் வெளியீட்டையும் வரிசையில் அடுத்த இலக்கிற்கு வழங்கி, இறுதி பதிலை மட்டும் திருப்பி அளிக்கும்.                                                                                                                                                                     |
| `priority`          | உங்கள் வரிசைப்படி இலக்குகளை முயற்சிக்கும். அமர்வு ஒட்டுதன்மை அந்த வரிசையைப் பாதுகாக்கும்.                                                                                                                                                                                     |
| `quota-weighted`    | தீர்ந்த கணக்குகளைத் தவிர்த்து, மீதமுள்ள quota மற்றும் செயல்பாட்டிலுள்ள சுமையின் அடிப்படையில் தேர்ந்தெடுக்கும்.                                                                                                                                                                       |
| `random`            | ஒவ்வொரு கோரிக்கைக்கும் வரிசையைச் சீரற்றதாக்கும். அதே முதல் இலக்கு மீண்டும் வரலாம்.                                                                                                                                                                                             |
| `reset-aware`       | அமர்வு மற்றும் வாராந்திர சாளரங்களில் மீதமுள்ள quota மற்றும் மீட்டமைக்கும் நேரத்தை மதிப்பிடும்.                                                                                                                                                                                   |
| `reset-window`      | quota சாளரம் மிக விரைவில் மீட்டமைக்கப்படும் கணக்கை முயற்சிக்கும்.                                                                                                                                                                                                          |
| `round-robin`       | வரிசைப்படி சுழற்றும்; இயல்புநிலையாக ஒவ்வொரு இலக்கிற்கும் மூன்று வெற்றிகள் வழங்கப்படும்.                                                                                                                                                                                       |
| `strict-random`     | சீரற்றதாக்கப்பட்ட தொகுப்பிலிருந்து தேர்ந்தெடுத்து, மீண்டும் வருவதற்கு முன் ஒவ்வொரு இலக்கும் ஒருமுறை முன்னிலை பெறுவதை உறுதிசெய்யும்.                                                                                                                                                  |
| `weighted`          | எடையின் அடிப்படையில் முதல் இலக்கைத் தேர்ந்தெடுத்து, மீதமுள்ளவற்றை மாற்று இலக்குகளாக வைத்திருக்கும். பிரிப்பு புள்ளிவிவர அடிப்படையிலானது. கட்டுப்படுத்தப்பட்ட சுழற்சிக்கு `round-robin`-ஐப் பயன்படுத்தவும்.                                                                                     |

Provider-கள் தகவலைப் பதிவுசெய்யும் இடங்களில், 5-மணி மற்றும் வாராந்திர subscription சாளரங்கள் உட்பட, quota உத்திகள் நேரலைத் தரவைப் பயன்படுத்துகின்றன. `fusion` மற்றும் `pipeline` ஒவ்வொரு கோரிக்கைக்கும் பல upstream அழைப்புகளைச் செய்கின்றன.

16-காரணி மதிப்பீட்டாளர் quota, நிலை, செலவு, தாமதம், பணிக்குப் பொருத்தம், நிலைத்தன்மை, tier முன்னுரிமை, tier affinity, specificity பொருத்தம், context affinity, cache affinity, அமர்வு கிடைப்புநிலை, reset-window affinity, connection density, தரம் மற்றும் நம்பகத்தன்மை ஆகியவற்றைப் பயன்படுத்துகிறது. சுயவிவரத்தைப் பொறுத்து எடைகள் மாறுபடும். Cache affinity, reset-window affinity மற்றும் reliability ஆகியவற்றுக்கு இயல்புநிலையாக எடை பூஜ்யமாகும். [மதிப்பீட்டுக் காரணிகள்](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="அனைத்து 22 பொது OmniRoute combo routing strategies இலக்குகளை எவ்வாறு தேர்ந்தெடுக்கின்றன, வரிசைப்படுத்துகின்றன அல்லது சங்கிலியாக இணைக்கின்றன என்பதைக் காட்டும் அசையும் கட்டம்."/>

சேமிக்கப்பட்ட combo-வில் `strategy: "auto"` என இருந்தால், `config.routerStrategy` என்பது `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` அல்லது `decision` ஆகியவற்றைத் தேர்ந்தெடுக்கிறது. [தானியங்கி router உத்திகள்](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="எடுத்துக்காட்டு தேர்வுகள் மற்றும் மாற்றுப்பெயர்கள் குழுவாக்கப்பட்டுள்ள எட்டு தானியங்கி router உத்திகள். அவற்றின் தீர்மானிப்பான்கள் கிடைக்காதபோது Nadir மற்றும் decision ஆகியவை rules-க்கு மீள்கின்றன."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### பின்னடைவு கையாளுதல் உள்ளமைந்தது: 3 சுயாதீன அடுக்குகள்

தோல்விகள் மூன்று நிலைகளில் கையாளப்படுகின்றன; இதனால் ஒரு தவறான model அதன் account-ஐ முடக்காது, மேலும் ஒரு தவறான account அதன் provider-ஐ முடக்காது.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute பின்னடைவு கையாளுதல்: 3 சுய-மீட்பு அடுக்குகள், ஒவ்வொரு தோல்விக்கும் சரியான அடுக்கு. அடுக்கு 1, provider circuit breaker (முழு provider): 408/500/502/503/504 நிலைகளில் மட்டுமே செயல்படும்; OAuth provider-களில் 8 தோல்விகளுக்குப் பிறகும், API-key provider-களில் 12 தோல்விகளுக்குப் பிறகும் திறக்கும்; 60s அல்லது 30s கழித்து HALF-OPEN probe நிலைக்கு மீட்டமைக்கப்படும், சோம்பேறி மீட்பு; OPEN நிலையில் combo அடுத்த provider-க்கு reroute செய்யும். அடுக்கு 2, connection cooldown (ஒரு key அல்லது account): OAuth-க்கு அடிப்படை 5s அல்லது API-key-க்கு 3s, anti-thundering-herd பாதுகாப்புடன் exponential backoff, வெற்றி பிழை நிலையை அழிக்கும்; cooldown நிலையில் உள்ள ஒரு key தவிர்க்கப்படும், அதே நேரத்தில் sibling key-கள் சேவையைத் தொடரும். அடுக்கு 3, model lockout (ஒரு model): ஒவ்வொரு model-க்குமான 429, 404 அல்லது அணுகல் மறுப்புகள் அந்த model-ஐ மட்டும் lock செய்யும், முழு connection-ஐ ஒருபோதும் lock செய்யாது. Terminal நிலைகள் (banned, expired, credits exhausted) operator-க்காகக் காத்திருக்கும்; அவை cooldown-கள் அல்ல."/>

#### முழு provider செயலிழந்தால்

**provider circuit breaker**, 408, 500, 502, 503 அல்லது 504 நிலைகளுடன் 8 (OAuth) அல்லது 12 (API key) தோல்விகளுக்குப் பிறகு திறக்கும். அது திறந்திருக்கும் வரை combo-கள் அந்த provider-ஐத் தவிர்க்கும். 60 s அல்லது 30 s கழித்து, ஒரு probe request அது மூடப்பட வேண்டுமா என்பதைத் தீர்மானிக்கும்.

#### ஒரு key அல்லது account rate-limit செய்யப்பட்டால்

**connection cooldown**, அந்த connection-ஐ மட்டும் 5 s (OAuth) அல்லது 3 s (API key) இலிருந்து தொடங்கும் exponential backoff மூலம் தற்காலிகமாகத் தடுத்து வைக்கும். அதே provider-க்கான பிற key-கள் சேவையைத் தொடரும்.

#### ஒரு model மறுக்கப்பட்டால்

ஒவ்வொரு model-க்குமான 429, 404 அல்லது அணுகல் மறுப்புக்குப் பிறகு, **model lockout** அந்த connection-ல் அந்த model-ஐ மட்டும் தடுக்கிறது. அதே connection-ல் உள்ள பிற model-கள் சேவையைத் தொடரும்.

Banned, expired மற்றும் credits இல்லாத connection-கள் terminal நிலைகள், cooldown-கள் அல்ல: அவற்றைச் சரிசெய்யும் வரை அவை காத்திருக்கும்.

<sub>[Auto-Combo engine](docs/routing/AUTO-COMBO.md) · [Resilience guide](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute-ஐ வேறுபடுத்துவது என்ன

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute-ஐ வேறுபடுத்துவது என்ன — 13 திறன்களில் 9router, OpenRouter, CLIProxyAPI மற்றும் LiteLLM-உடனான தேதியிட்ட அம்சச் snapshot. OmniRoute: 541 வழங்குநர்கள், இலவச சலுகை வழங்கும் 140+ வழங்குநர்கள், 22 வழிமுறைத் திட்டங்கள், 13-engine token compression, 129 கருவிகளுடன் உள்ளமைந்த MCP server, A2A agent protocol, நிலையான memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA மற்றும் 67 i18n UI locales. OmniRoute MIT உரிமம் பெற்றது, மேலும் self-host செய்யலாம். போட்டியாளர்களின் திறன்களும் எண்ணிக்கைகளும் மாறக்கூடும்; இணைக்கப்பட்ட methodology-ஐப் பார்க்கவும்."/>

<sub>📊 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM உடனான முழு வழிமுறை மற்றும் ஒவ்வொரு அம்சத்தின் விவரங்கள் → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## எங்கள் திறந்த மூல நண்பர்களின் ஆதரவு

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — திறந்த முன்னணி நுண்ணறிவு · 2.8T அளவுருக்கள் · 1M-டோக்கன் சூழல்"/>
  </a>
</p>

> **திறந்த மூல நண்பராக இணைய விரும்புகிறீர்களா?** இவை திறந்த மூலத்தை ஆதரித்து OmniRoute தொடர்ந்து இயங்க உதவும் நிறுவனங்கள் — மேலும் அவை எங்களுக்கு வழங்கும் ஒவ்வொரு டோக்கனும் எங்கு செல்கிறது என்பதை நாங்கள் பொதுவாகத் தெரிவிக்கிறோம். தொடர்புகொள்ளவும்: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="நிறுவனர் திறந்த மூல நண்பர்"/>
    </td>
    <td>
      எங்கள் நிறுவனர் திறந்த மூல நண்பரான <b>Kimi (Moonshot AI)</b>, இந்தத் திட்டத்தை ஆதரிப்பதற்கு நன்றி! திறந்த எடை கொண்ட K2 மற்றும் K3 மாதிரிக் குடும்பங்களுக்குப் பின்னால் இருக்கும் AI ஆய்வகம் Kimi — <b>Kimi K3</b> ஆனது 1M-டோக்கன் சூழல் சாளரம், இயல்புநிலை பார்வைத் திறன் மற்றும் மூடப்பட்ட மாதிரிகளின் விலையில் ஒரு பகுதியிலேயே முன்னணி நிலை குறியீட்டாக்கத்தை வழங்குகிறது; மேலும் Claude Code, Codex மற்றும் OmniRoute வழங்கும் ஒவ்வொரு குறியீட்டாக்கக் கருவியுடனும் உடனடியாக இயங்குகிறது.
      <br/><br/>
      <b>Kimi-யின் ஆதரவு எதற்கு உதவுகிறது:</b> Kimi-யின் API கிரெடிட்கள் OmniRoute-ன் AI மூலம் சரிபார்க்கப்படும் வெளியீட்டுக் குழாயை இயக்குகின்றன — ஒவ்வொரு pull request-உம் வெளியிடப்படுவதற்கு முன் மதிப்பாய்வு செய்யப்படும் <i>Kimi K3 மூலம் இயக்கப்படும் merge validation</i> கட்டத்துடன் — அன்றாட அம்ச மேம்பாட்டிற்கும் உதவுகின்றன. முதல் தர Kimi ஆதரவு இரு வழிகளிலும் கிடைக்கிறது: நேரடி <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) மற்றும் <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code குறியீட்டாக்கத் திட்டம்</a> (OAuth மற்றும் API key). Kimi-யின் ஆதரவுத் திட்டத்தில் இடம்பெறும் முதல் பிரேசிலிய திறந்த மூலத் திட்டமும் OmniRoute ஆகும். <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% கூடுதல் கிரெடிட்களுடன் Kimi API key-ஐப் பெறுங்கள் →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="திறந்த மூல நண்பர்"/>
    </td>
    <td>
      OmniRoute-ன் திறந்த மூல நண்பரான <b>Cheaper Inference</b>, இந்தத் திட்டத்தை ஆதரிப்பதற்கு நன்றி! Cheaper Inference என்பது செலவு அடிப்படையில் வரிசைப்படுத்தப்பட்ட gateway ஆகும்; இது Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok மற்றும் MiniMax ஆகிய 42 முன்னணி மாதிரிகளை ஒரே OpenAI-இணக்கமான endpoint-க்குப் பின்னால் மறுவிற்பனை செய்கிறது. மாதிரி உருவாக்குநரின் பட்டியல் விலையை விட ஒருபோதும் அதிகமாகக் கட்டணம் வசூலிக்காமல், ஒவ்வொரு கோரிக்கையையும் தகுதியான வழங்குநர்களில் குறைந்த விலை கொண்டவரிடம் இது வழிமாற்றுகிறது.
      <br/><br/>
      <b>OmniRoute-ல் முதல் தர ஆதரவு:</b> Chat Completions, இயல்புநிலை <code>/v1/responses</code> endpoint, பார்வைத் திறன், கருவி அழைப்பு மற்றும் 3 பட மாதிரிகள் (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code> ஆக அணுகலாம்). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API key-ஐப் பெறுங்கள் →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> குறியிடப்பட்ட இணைப்புகள் கூட்டாளர் இணைப்புகள். உங்களுக்கு எந்தக் கூடுதல் செலவும் இல்லாமல் அவை இந்தத் திட்டத்திற்கு நிதியளிக்கின்றன.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Affiliate விளம்பரம்</b> — எங்களை ஆதரிக்காத வழங்குநர்களிடமிருந்து இலவசப் பதிவு கூப்பன்கள் (விரிவாக்க கிளிக் செய்யவும்)</sub></summary>

<sub><i>இந்தப் பகுதி பரிந்துரை/கூப்பன் குறியீடுகளுக்காக மட்டுமே. ஆதரவு கூட்டாண்மைகள் மேலே உள்ள <b>🤝 எங்கள் திறந்த மூல நண்பர்களின் ஆதரவு</b> பகுதியில் இடம்பெறுகின்றன. இங்கே பட்டியலிடப்பட்டுள்ள வழங்குநர்களுடன் OmniRoute-க்கு எந்த ஆதரவு அல்லது கூட்டாண்மையும் இல்லை — இவை யார் வேண்டுமானாலும் பயன்படுத்தக்கூடிய பொது கூப்பன்கள்.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — பரிந்துரை இணைப்பு (அதிகாரப்பூர்வ தளம்: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>தினசரி $25 check-in கிரெடிட்</b>, மேலும் அழைப்புக் குறியீட்டுடன் பதிவு செய்பவர்களுக்கு கூடுதலாக $50 கிடைக்கும் (2026-11-28 அன்று சரிபார்க்கப்பட்டது; இலவச server, அதிக latency-ஐ எதிர்பார்க்கவும் — production-க்கு அல்ல, சோதனைக்கு சிறந்தது). <b>v3.8.50</b> முதல் OmniRoute-ல் முதல் தர ஆதரவு: Chat Completions, Anthropic-இணக்கமான wire format மற்றும் OpenAI-இணக்கமான பாதை. இதன் பொது மாதிரிப் பட்டியலில் தற்போது <code>gpt-6.1-sol</code> மற்றும் <code>gpt-5.6-sol</code> ஆகியவை காட்டப்படுகின்றன. <b><a href="https://agentrouter.org/register?aff=70LM">பதிவு செய்யுங்கள் →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Affiliate இணைப்பு — இந்த வழங்குநருடன் OmniRoute-க்கு எந்த ஆதரவு அல்லது கூட்டாண்மையும் இல்லை.</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute பயனர்களுக்குப் பயனளிக்கும் தாராளமான இலவசப் பதிவு கூப்பனை வழங்கும் வேறு வழங்குநர் தெரியுமா? ஒரு issue-ஐத் திறக்கவும்; அதை இங்கே சேர்ப்போம்.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute-ஐ ஆதரிக்கவும்

OmniRoute MIT உரிமம் பெற்றது மற்றும் திறந்த நிலையில் பராமரிக்கப்படுகிறது. இது உங்கள் நேரத்தையோ பணத்தையையோ சேமித்தால், இதைச் சுயாதீனமாகத் தொடர்ந்து இயங்கச் செய்ய உதவும் வழிகள் இவை. ஆதரவு வழங்குதல் வழிமுறையை ஒருபோதும் பாதிக்காது: அது தெரிவுநிலையை வாங்குகிறது, தரவரிசையை அல்ல.

<table>
  <tr><th align="left">முறை</th><th align="left">எதற்கு சிறந்தது</th><th align="left">இணைப்பு</th></tr>
  <tr><td nowrap><b>களஞ்சியத்திற்கு நட்சத்திரம் வழங்கவும்</b></td><td>இலவசம், மேலும் இது தெரிவுநிலைக்கு உதவுகிறது</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute-க்கு நட்சத்திரம் வழங்கவும்</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>ஒருமுறை அல்லது மாதாந்திரம். தனிப்பட்ட கணக்குகளிலிருந்து வழங்கப்படும் ஆதரவுகளுக்கு தளக் கட்டணம் இல்லை</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>விரைவான ஒருமுறை உதவி, நன்கொடையாளருக்கு பதிவு தேவையில்லை</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>சிறிய, முறைசாரா ஆதரவு</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>மீள்மீளும் ஆதரவு, இலாப நோக்கற்ற அமைப்பால் நடத்தப்படுகிறது</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>நிறுவனங்கள், விலைப்பட்டியல்கள்</sub></td><td>விரைவில் திறக்கப்படும்: கூட்டமைப்பு நிதி ஹோஸ்ட் ஒப்புதலுக்காகக் காத்திருக்கிறது; தற்போது பங்களிப்புகளை ஏற்கவில்லை</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazil)</td><td>உடனடி, கட்டணம் இல்லை</td><td>கீழே உள்ள விசையும் QR குறியீடும்</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero விரைவில் வரவுள்ளது)</td><td>கீழே உள்ள முகவரிகள்</td></tr>
</table>

### நிறுவனமாக ஆதரவு வழங்குதல்

நிறுவனங்கள் GitHub Sponsors மூலம் GitHub நிறுவனக் கணக்கிலிருந்து இன்றே ஆதரவு வழங்கலாம்; இது நிறுவனங்களுக்கு விலைப்பட்டியல் அடிப்படையிலான கட்டணத்தை வழங்குகிறது. [Open Collective பக்கம்](https://opencollective.com/omniroute) விலைப்பட்டியல்களும் பொது கணக்குப்பதிவும் தேவைப்படும் நிறுவனங்களுக்காக அமைக்கப்பட்டுள்ளது, ஆனால் நிதி ஹோஸ்ட் ஒப்புதல் அளித்த பிறகே அது திறக்கப்படும். வரி தொடர்பான நடைமுறை அந்த ஹோஸ்ட் மற்றும் உங்கள் நாட்டைப் பொறுத்தது. பங்களிப்பு வரி விலக்குக்குத் தகுதியானது என்று OmniRoute உறுதியளிக்கவில்லை.

### PIX (Brazil)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR குறியீடு"/>

விசை (சீரற்றது): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix நகலெடுத்து ஒட்டுக:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">நாணயம்</th><th align="left">நெட்வொர்க்</th><th align="left"><img width="2000" height="0" alt=""> முகவரி</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>முகவரி விரைவில் வரவுள்ளது</td></tr>
</table>

> [!IMPORTANT]
> ஒவ்வொரு நாணயத்தையும் காட்டப்பட்டுள்ள நெட்வொர்க்கில் மட்டுமே அனுப்பவும். தவறான நெட்வொர்க்கில் செய்யப்படும் பரிமாற்றத்தால் நிதி இழக்கப்படலாம்.

பிழையைக் கண்டறிந்தீர்களா அல்லது கருத்து உள்ளதா? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) ஒன்றைத் தொடங்கவும்.

<br/>

<p><strong>டெவலப்பர் குறிப்புகள்:</strong> டெவலப்பர் வசதிக்காக npm install/postinstall செயல்முறையின் போது திட்டம் உள்ளூர் <code>.env</code> கோப்பை உருவாக்கக்கூடும். இந்தக் கோப்பு <code>.gitignore</code> மூலம் வேண்டுமென்றே புறக்கணிக்கப்படுகிறது; இது ஒருபோதும் commit செய்யப்படக்கூடாது. தவறுதலாக commit செய்யப்பட்டால், வெளிப்பட்ட ரகசியங்களைச் சுழற்சி செய்து, கோப்பை வரலாற்றிலிருந்து அகற்றவும். உள்ளூர் சூழல் கோப்புகள் மற்றும் ரகசியங்களை நிர்வகிப்பதற்கான வழிகாட்டுதலுக்கு <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> ஐப் பார்க்கவும்.</p>

## OmniRoute Radar

Radar வெளியீடுகளுக்கிடையில் கையொப்பமிடப்பட்ட இலவச tier catalog-ஐ தற்போதைய நிலையில் வைத்திருக்கிறது. நேரடி Radar catalog மற்றும் offers club இலவசம். அதற்குப் பதிலாக, GitHub-இல் star வழங்குமாறு கேட்டுக்கொள்கிறோம். Sync என்பது opt-in. அது இயக்கப்பட்டதும், OmniRoute கையொப்பமிடப்பட்ட feeds-ஐப் பதிவிறக்கும்; feed service உங்கள் IP முகவரியைப் பார்க்கும். உங்கள் star-ஐச் சரிபார்க்க OmniRoute உங்கள் GitHub token-ஐ ஒருமுறை அனுப்பும்; அதன் பிறகு ஒவ்வொரு sync-இலும் உங்கள் GitHub user ID மற்றும் login அடங்கிய pass-ஐ அனுப்பும். ஒரு promotion-க்கு வாக்களிக்கும்போது random installation ID அனுப்பப்படும். Radar எப்போதும் prompts, responses, model traffic, provider credentials அல்லது provider configuration-ஐப் பெறாது ([Radar பெறுவது என்ன](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

மேலே உள்ள எண்கள் இந்த வெளியீட்டுடன் வழங்கப்பட்ட பட்டியலிலிருந்து பெறப்பட்டவை. வெளியீடுகளுக்கு இடையில் Radar புதிய தரவைக் காட்டக்கூடும். புதிய இலவசச் சலுகைகளும் விளம்பரங்களும் ஒவ்வொரு வாரமும் சேர்க்கப்படுகின்றன. Radar-ல் உண்மையான எண்ணிக்கை வளர்வதைப் பாருங்கள்.

**[Radar பக்கத்தைத் திறக்கவும் →](https://radar.omniroute.online/)** · **[Radar எவ்வாறு செயல்படுகிறது →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## புதிதாக என்ன உள்ளது

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

சமீபத்திய வெளியீடு. [வெளியீட்டுக் குறிப்புகள்](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Budget rules.** API-key groups-இல் ஒவ்வொருவருக்கும் spending caps-ஐ அமைக்கவும்; shared pools மற்றும் personal overrides-ஐப் பயன்படுத்தலாம். நீங்கள் ஒரு rule-ஐ உருவாக்கும் வரை எதுவும் மாறாது. [Budget Rules](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 models.** Claude Opus 5.6 மற்றும் Claude Sonnet 5.6 ஆகியவை Anthropic, Claude Code, Amazon Bedrock மற்றும் Vertex AI-இல் கிடைக்கின்றன. இயல்புநிலை models மாறாமல் இருக்கும். [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Persistent reasoning.** Codex app-server மற்றும் OpenAI API-key இணைப்புகளுக்கான `/v1/responses` இல் Persistent பயன்முறையைத் தேர்ந்தெடுக்கவும்; இதனால் ஒரு கோரிக்கை 24 மணிநேரம் வரை பகுத்தறிதலைத் தொடர முடியும். இந்தப் பதிப்பில் streaming-ஐப் பயன்படுத்தவும். [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** CLI-இலிருந்து `omp`-ஐ அமைத்து launch செய்யவும்; dashboard-இல் அதன் ஒவ்வொரு role-க்கும் ஒரு model-ஐத் தேர்ந்தெடுக்கவும். [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Search and OCR.** DeepSeek Search மற்றும் Fetch APIs-ஐப் பயன்படுத்தவும்; அல்லது documents-ஐ OCR.space, LlamaParse, Datalab, Unstructured மற்றும் Nutrient-க்கு அனுப்பவும். [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Speech and local models.** Text-to-speech-இல் Azure AI Speech, Vercel AI Gateway மற்றும் local Ollama சேர்க்கப்பட்டுள்ளன. Jan, KoboldCpp, GPT4All, SGLang மற்றும் TabbyAPI ஆகியவை local chat runtimes ஆக இணைந்துள்ளன. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Operations.** Authentication தோல்வியடைந்த account-ஐ webhook குறிப்பிடும். Server-இல் resources குறைவாக இருக்கும்போது, interactive requests-க்கு முன்பாகவே background requests மறுக்கப்படும். [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

Coding tools-க்கான `omniroute launch`, ஒவ்வொரு API key-க்கும் cost மற்றும் token limits, விருப்பத்தேர்வு passkey sign-in, key holders-க்கான opt-in quota page, time-based combo schedules மற்றும் supporter key இனி தேவையில்லாத Radar. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto combos-க்கான account preferences, `expiry-first` மற்றும் `jev` strategies, endpoint அடிப்படையிலான combos, மீண்டும் பயன்படுத்தக்கூடிய API key policies மற்றும் ChatGPT அல்லது Microsoft 365 Copilot மூலம் sign-in. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

மறுவடிவமைக்கப்பட்ட dashboard, team cost centers, API அணுகலுக்கான Entra ID, இரண்டு-காரணி dashboard உள்நுழைவு மற்றும் Kubernetes manifests. [வெளியீட்டுக் குறிப்புகள்](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless mode, model discovery filters, ஒவ்வொரு key-க்குமான model pinning, Nadir router மற்றும் LLMLingua compression sidecar. [வெளியீட்டுக் குறிப்புகள்](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Subscription-first routing, `quota-weighted` strategy, orchestration dashboard, விரிவாக்கப்பட்ட மொழி ஆதரவு மற்றும் OpenCode v2 plugin. [வெளியீட்டுக் குறிப்புகள்](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, விருப்பத்தேர்வு Radar catalog, OmniConductor fleet delegation மற்றும் desktop app-ஐ இயங்கிக் கொண்டிருக்கும் server-உடன் இணைப்பதற்கான ஆதரவு. [வெளியீட்டுக் குறிப்புகள்](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

அனைத்து மாற்றங்களுக்கும் [CHANGELOG.md](CHANGELOG.md)-ஐயும், திட்டமிடப்பட்ட பணிகளுக்கு [ROADMAP.md](../../../ROADMAP.md)-ஐயும் பார்க்கவும்.

<br/>

<a id="compatible-clis--coding-agents"></a>

## இணக்கமான CLI-கள் மற்றும் குறியீட்டு முகவர்கள்

டாஷ்போர்டு பட்டியல் **39 ஒருங்கிணைப்புகளை** (28 குறியீட்டுக் கருவிகள் மற்றும் 11 முகவர்கள்) காட்டுகிறது. CLI manifest-ல் `omniroute run` மூலம் தொடங்கும் Gemini CLI மற்றும் அதனால் கண்டறிய மட்டுமே முடியும் நான்கு கருவிகள் சேர்க்கப்பட்டுள்ளன. இவற்றில், **8** `omniroute run` மூலம் தொடங்குகின்றன, **12** `omniroute configure` மூலம் அமைக்கப்படலாம், மேலும் **16** கருவிகளுக்கென தனிப்பட்ட `setup-*` கட்டளை உள்ளது. நீங்கள் விரும்புவதற்குப் பொருந்தும் வழியைத் தேர்ந்தெடுக்கவும்.

### ஒரு கட்டளையில் கருவியைத் தொடங்க விரும்பினால்

`omniroute run` கருவியை அதன் சூழலில் OmniRoute-ன் URL மற்றும் விசையுடன் தொடங்குகிறது. வட்டில் எதுவும் எழுதப்படாது.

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

# அல்லது வழங்குநரையும் மாதிரியையும் ஊடாடும் முறையில் தேர்ந்தெடுத்து, கருவியின் சொந்த கட்டமைப்பை எழுதவும்:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

ஒவ்வொரு கட்டளையும் செயலில் உள்ள தொலைநிலைச் சூழலை (`omniroute connect <host>`) மதிக்கிறது. எதையும் இயக்காமல் துல்லியமான env மற்றும் args-ஐ `--dry-run` அச்சிடுகிறது, மேலும் `--api-key-env NAME` விசையை உங்கள் shell வரலாற்றிலிருந்து வெளியே வைத்திருக்கிறது. Qwen Code, Gemini CLI மற்றும் Oh My Pi ஆகியவை வெளியேறும்போது நீக்கப்படும் தற்காலிக home-ல் இயங்குகின்றன. WhyCodes அதன் provider-ஐ `config.toml`-இலிருந்து மட்டுமே படிக்கிறது; ஆகவே `run whycodes` இயக்குவதற்கு முன் ஒருமுறை `setup-whycodes` இயக்கவும். → [CLI ஒருங்கிணைப்புகள்](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute கருவியின் கட்டமைப்பை எழுத வேண்டும் என விரும்பினால்

`omniroute configure <tool>` மூலம் வழங்குநரையும் மாதிரியையும் தேர்ந்தெடுத்து, கருவியின் சொந்த கட்டமைப்பு கோப்பை எழுதலாம். அனைத்து எட்டு தொடக்க இலக்குகளும், கீழே உள்ள நான்கு கருவிகளும் இதை ஆதரிக்கின்றன. மேலும் நான்கு கருவிகளுக்குப் பதிலாக தனிப்பட்ட `setup-*` கட்டளை உள்ளது.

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

| <img width="2000" height="0" alt=""> கருவி                                                   | கட்டளை                          | அது எழுதுவது                                  |
| -------------------------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                       |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                          |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                       |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                         |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json              |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                             |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                   |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                       |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                       |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                 |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive auth profile                            |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | எதுவுமில்லை; Cursor அமைப்புப் படிகளை அச்சிடுகிறது |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo இறக்குமதி JSON மற்றும் autoImport சுட்டி      |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                    |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                             |

### உங்கள் கருவி அடிப்படை URL-ஐ மட்டுமே ஏற்றுக்கொண்டால்

இந்தப் பட்டியல் உள்ளீடுகளுக்கான ஒவ்வொரு கருவி வழிகாட்டியும் டாஷ்போர்டில் உள்ளது. கருவியின் OpenAI- அல்லது Anthropic-இணக்கமான அடிப்படை URL-ஐ `http://localhost:20128/v1` என அமைத்து, OmniRoute API விசையைப் பயன்படுத்தவும். இவற்றில் மூன்று கருவிகள் (Factory Droid, Cursor Agent CLI மற்றும் Warp AI) தனிப்பயன் அடிப்படை URL-ஐப் பகுதியளவில் மட்டுமே ஆதரிக்கின்றன.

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

### உங்கள் கருவியில் base URL அமைப்பு இல்லையெனில் அல்லது அது கண்டறியப்படுவது மட்டுமே சாத்தியமானால்

இந்தக் கருவிகள் தனிப்பயன் base URL-ஐ ஏற்காது. ZCode அதன் உள்ளக app server மூலம் இணைகிறது; Antigravity மற்றும் Kiro ஆகியவை OmniRoute-ன் MITM targets மூலம் இணைகின்றன; Hermes-க்கு வழிகாட்டி மட்டுமே வழங்கப்பட்டுள்ளது (base-URL அமைப்புக்கு Hermes Agent-ஐப் பயன்படுத்தவும்). Amp, Devin CLI, Qoder CLI மற்றும் Windsurf ஆகியவை உங்கள் கணினியில் கண்டறியப்படுகின்றன, ஆனால் அவை catalog-ல் இல்லை.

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

### செயல்படுவதாகவும் தெரிவிக்கப்பட்டவை

deyin.ai மற்றும் Zoo Code ஆகியவை பட்டியலிலோ CLI manifest-லோ இல்லை. அவற்றை பொதுவான OpenAI-இணக்கமான கிளையண்டுகளாக உள்ளமைக்கவும்.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>சாம்பல் நிற உரை ஓடுகள், இந்தக் களஞ்சியத்தில் அதன் ஐகான் சேமிக்கப்படாத கருவிகளைக் குறிக்கின்றன; அவை இடம்நிரப்பிகள், திட்டங்களின் லோகோக்கள் அல்ல. ஒவ்வொரு கருவிக்குமான அமைப்பு → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode தொகுப்புகள்: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, `omniroute setup opencode` மூலம் நிறுவப்படும்) மற்றும் [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). பழைய `@omniroute/opencode-provider` கைவிடப்பட்டுள்ளது.</sub>

<a id="ai-providers"></a>

## 541 AI வழங்குநர்கள், இலவச அணுகலுடன் 78

ஒவ்வொரு எண்ணும் வெவ்வேறு ஒன்றைக் கணக்கிடுகிறது. அவற்றில் எதுவும் மற்றொன்றுடன் சேர்க்கப்படவில்லை.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="ஒவ்வொரு எண்ணும் எதைக் கணக்கிடுகிறது. 541 பதிவுசெய்யப்பட்ட வழங்குநர்கள். 140+ பேர் இலவச சலுகையுடன் குறிக்கப்பட்டுள்ளனர். இலவச அணுகலுடன் 78 பேர்: API key உடன் 75, key இல்லாமல் 1, ஒரு tool account மூலம் 2, web chat மூலம் 0. இலவச அணுகலுடன் 369 catalog rows, 311 தனித்துவமான இலவச models, தொடர்ச்சியான அல்லது keyless வழங்குநர்கள் 40, வெளியிடப்பட்ட quota கொண்ட pools 34. ஒவ்வொரு catalog row-ஐயும் சேர்த்துக் கணக்கிடும்போது மாதத்திற்கு ~11.8B இலவச tokens, முடிவடைந்த offers உட்பட; ஒவ்வொரு shared quota-வையும் ஒருமுறை மட்டுமே கணக்கிடும்போது மாதத்திற்கு ~135M."/>

<sub>Chat catalog: 255 வழங்குநர்களின் static model lists, 3,335 provider/model pairs, 1,614 தனித்துவமான raw model IDs.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### ஒவ்வொரு முக்கிய lab-மும் — ஒரே endpoint மூலம்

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

<sub>பதிவுசெய்யப்பட்ட 541 வழங்குநர்களில் 18 பேர் காட்டப்பட்டுள்ளனர். அனைவரையும் [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)-ல் காண்க.</sub>

</div>

<a id="free-every-day-or-month"></a>

### ஒவ்வொரு நாளும் அல்லது மாதமும் இலவசம்

இந்த வழங்குநர்கள் தொடர்ச்சியான அல்லது keyless இலவச அணுகலை வழங்குகின்றனர்.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>தொடர்ச்சியானது<br/>Kilo Auto Free, Tencent Hy3<br/>12 இலவச மாதிரிகள், வெளியிடப்பட்ட டோக்கன் வரம்பு இல்லை</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>தொடர்ச்சியானது<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>ஒரு நாளுக்கு சுமார் 200 கோரிக்கைகள்</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>தொடர்ச்சியானது<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>வெளியிடப்பட்ட டோக்கன் வரம்பு இல்லை</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>தொடர்ச்சியானது<br/>ERNIE 4.0 8K<br/>வெளியிடப்பட்ட டோக்கன் வரம்பு இல்லை</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>விசை தேவையில்லை<br/>24 மாதிரிகள், விசை தேவையில்லை<br/>அநாமதேய அணுகல் சிறந்த முயற்சியின் அடிப்படையிலானது</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>தினசரி<br/>9 மாதிரிகள்<br/>ஒரு நாளுக்கு 10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>தொடர்ச்சியானது<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>சுமார் 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>தினசரி<br/><code>:free</code> மாதிரிகள்<br/>ஒருமுறை $10 செலுத்தினால், வரம்பு ஒரு நாளுக்கு 1,000 கோரிக்கைகளாக உயரும்</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>தொடர்ச்சியானது<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>விகித வரம்புடன், வெளியிடப்பட்ட டோக்கன் வரம்பு இல்லை</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>தினசரி<br/>GPT-OSS 120B, GPT-OSS 20B<br/>ஒவ்வொரு மாதிரிக்கும் தினசரி வரம்பு</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>மாதாந்திரம்<br/>Command A குடும்பம்<br/>மாதத்திற்கு சுமார் 800K டோக்கன்கள்</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>மாதாந்திரம்<br/>morph-v3-large, morph-v3-fast<br/>மாதத்திற்கு 200 கோரிக்கைகள்</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### சோதனை மற்றும் பதிவுசெய்தல் கிரெடிட்கள்

இந்தச் சோதனைகளும் பதிவுசெய்தல் கிரெடிட்களும் ஒருமுறை மட்டுமே வழங்கப்படும் சலுகைகள்; அவை தீர்ந்துவிடும் அல்லது காலாவதியாகும்.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>ஒருமுறை வழங்கப்படும் $5 கிரெடிட், 30 நாட்களுக்கு செல்லுபடியாகும். அட்டை தேவை.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>9 மாதிரிகளில் பதிவுசெய்தல் கிரெடிட்கள்</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow பட்டியலிட்டுள்ள $0 மாதிரிகள்<br/>$1 கிரெடிட், மேலும் அடையாளச் சரிபார்ப்புக்குப் பிறகு $0 மாதிரிகள்</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>பதிவுசெய்யும்போது 5M டோக்கன்கள், அட்டை தேவையில்லை</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 தொடக்க கிரெடிட்</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5 சோதனை கிரெடிட்</sub></td>
  </tr>
</table>

வழங்குநர் வரம்புகளும் தகுதிகளும் மாறக்கூடும்; ஒதுக்கீட்டை நம்புவதற்கு முன் வழங்குநரைச் சரிபார்க்கவும். முழுமையான பட்டியல் → [வழங்குநர் குறிப்பு](docs/reference/PROVIDER_REFERENCE.md) · வரம்புகள், தொகுப்புகள் மற்றும் பட்ஜெட் கணக்கு → [இலவச அடுக்குகள்](docs/reference/FREE_TIERS.md) · நேரலைப் பயன்பாடு → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute இயங்கும் இடங்கள்

> ஒரே சேவையகம், பல இடங்கள்: உலகளாவிய npm நிறுவல், ஒரு container, desktop app, macOS menu bar அல்லது Android phone. பின்னர் clients browser, VS Code அல்லது OpenCode இலிருந்து அதனுடன் இணைகின்றன.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="மாதாந்திர npm பதிவிறக்கங்கள்"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute மற்றும் cheaperinference/omniroute ஆகியவற்றின் ஒருங்கிணைந்த Docker pull-கள்"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset பதிவிறக்கங்கள்"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX இல் OmniCopilot பதிப்பு"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG பதிவிறக்கங்கள்"/></a>
</p>

### சேவையகத்தை இயக்குதல்

<table>
  <tr><th align="left">தளம்</th><th align="left">நிறுவல்</th><th align="left">குறிப்புகள்</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS மற்றும் Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> அல்லது <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> மற்றும் <code>linux/arm64</code>. முந்தைய images மற்றும் <code>next</code> channel ஆகியவை <code>diegosouzapw/omniroute</code> இல் தொடர்கின்றன</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> அல்லது Quadlet</td><td align="left"><a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> இல் தயார்நிலை units உள்ளன</td></tr>
  <tr><td align="left" nowrap><b>Headless server / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">API மட்டும், dashboard முடக்கப்பட்டுள்ளது. பாதுகாப்பு வலுப்படுத்தப்பட்ட Compose bundle <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> இல் உள்ளது</td></tr>
  <tr><td align="left" nowrap><b>Desktop app (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases இலிருந்து பதிவிறக்கவும்</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel மற்றும் Apple Silicon), Linux <code>.AppImage</code> மற்றும் <code>.deb</code> (x64 மற்றும் arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI இலிருந்து System tray</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows மற்றும் graphical Linux. Tray menu dashboard மற்றும் logs-ஐத் திறக்கும், auto-start-ஐ மாற்றும், சேவையகத்தை நிறுத்தும்</td></tr>
  <tr><td align="left" nowrap><b>macOS menu bar (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Community app. சேவையகத்தை கண்காணித்து தானாகப் புதுப்பிக்கும். Apple Silicon, macOS 13+. <a href="#omniroutetray">விவரங்கள் கீழே</a></td></tr>
  <tr><td align="left" nowrap><b>Linux tray (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">அதன் repository-யிலிருந்து நிறுவவும்</a></td><td align="left">சமூகத்தால் உருவாக்கப்பட்ட செயலி. KDE Plasma 6 widget, மேலும் GNOME, XFCE மற்றும் tiling window managers-க்கான Qt tray. சேவையகத்தை கண்காணித்து quotas மற்றும் logs-ஐக் காட்டுகிறது. இதன் ஆசிரியரால் KDE Plasma 6-ல் சோதிக்கப்பட்டது</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Root தேவையில்லை. Native modules-க்கு Node 22.x அல்லது 24.x+ மற்றும் build tools தேவை. தொடர்ந்து இயங்க battery optimization-ஐ முடக்கவும்</td></tr>
  <tr><td align="left" nowrap><b>மூலக் குறியீட்டிலிருந்து</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">இதில் மாற்றங்கள் செய்து பங்களிக்கவும்</td></tr>
</table>

> [!NOTE]
> **Node.js ஆதரிக்கப்படும் runtime ஆகும்.** சிறந்த முயற்சி அடிப்படையிலான compatibility path, `bun install -g omniroute` கட்டளையை `bun:sqlite` இல் தொடங்க அனுமதிக்கிறது; ஆனால் இதே அளவிலான ஆதரவு உத்தரவாதம் வழங்கப்படாது.

### இயங்கும் சேவையகத்துடன் இணைத்தல்

<table>
  <tr><th align="left">Client</th><th align="left">எப்படி</th><th align="left">குறிப்புகள்</th></tr>
  <tr><td align="left" nowrap><b>Browser / PWA</b></td><td align="left" nowrap">dashboard-ஐத் திறக்கவும் → "முகப்புத் திரையில் சேர்" / "app-ஐ நிறுவு"</td><td align="left">Android, iOS மற்றும் desktop Chrome/Edge. முழுத்திரையில் இயங்கி static assets-ஐ cache செய்கிறது; routing-க்கு சேவையகம் தொடர்ந்து அணுகக்கூடியதாக இருக்க வேண்டும்</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> extension-ஐ நிறுவவும்</td><td align="left">Native Copilot Chat picker-இல் OmniRoute models கிடைக்கும். <a href="#omnicopilot">விவரங்கள் கீழே</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> அல்லது <code>@omniroute/opencode-provider</code></td><td align="left">உங்கள் gateway-க்கான OpenCode provider config-ஐ எழுதுகிறது</td></tr>
</table>

### Distribution snapshot

2026-12-23 அன்று சேகரிக்கப்பட்டது.

| அளவீடு                                    |    எண்ணிக்கை | வரம்பு                                                                                                        |
| ---------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------ |
| கடந்த 30 நாட்களின் npm பதிவிறக்கங்கள்          |   249,000+ | `omniroute`, சேகரிப்பு தேதிக்கு முந்தைய 30 நாட்கள்                                                                |
| இரு படங்களின் Docker pull-கள்               | 2,688,000+ | `diegosouzapw/omniroute` மற்றும் `cheaperinference/omniroute`, பிப்ரவரி 2026 முதல்                               |
| அனைத்து GitHub வெளியீட்டு சொத்து பதிவிறக்கங்கள் |   775,000+ | நிறுவிகள் மற்றும் புதுப்பிப்பு மேனிஃபெஸ்ட்கள், மூலக் காப்பகங்கள், SBOM-கள் மற்றும் விருப்பத் தொகுப்புகள்                        |
| Discord உறுப்பினர்கள்                       |      2,578 | திட்டத்தின் Discord சேவையகத்தின் உறுப்பினர்கள்                                                                       |
| Telegram உறுப்பினர்கள்                      |      2,414 | திட்டத்தின் Telegram குழுவின் உறுப்பினர்கள்                                                                         |
| WhatsApp பின்தொடர்பவர்கள்                    |        379 | திட்டத்தின் WhatsApp சேனலைப் பின்தொடர்பவர்கள்                                                                        |
| முதல் வெளியீட்டிலிருந்து npm பதிவிறக்கங்கள்     | 1,450,000+ | `omniroute`, 14 பிப்ரவரி – 15 நவம்பர் 2026                                                                      |
| வரலாற்றுப் படத்தின் Docker pull-கள்           |  2,167,893 | `diegosouzapw/omniroute`, பிப்ரவரி – 29 நவம்பர் 2026                                                            |
| நிறுவனப் படத்தின் Docker pull-கள்            |      7,906 | `cheaperinference/omniroute`, அதிகாரப்பூர்வப் படம், 16 – 29 நவம்பர் 2026                                           |
| டெஸ்க்டாப் நிறுவி பதிவிறக்கங்கள்               |   201,000+ | `.exe`, `.dmg`, `.AppImage` அல்லது `.deb`-இல் முடியும் வெளியீட்டு சொத்துகள், 283 வெளியீடுகள், 16 நவம்பர் 2026 நிலவரப்படி |
| OmniCopilot, VS Code Marketplace         |    54,400+ | Marketplace `install` புள்ளிவிவரம், 2 டிசம்பர் 2026 நிலவரப்படி                                                    |
| OmniCopilot, Open VSX                    |    23,800+ | Open VSX `downloadCount`, 2 டிசம்பர் 2026 நிலவரப்படி                                                            |
| OmniRouteTray DMG பதிவிறக்கங்கள்            |     1,600+ | அனைத்து `zoispag/omniroute-tray` வெளியீடுகளும், 16 நவம்பர் 2026 நிலவரப்படி                                         |

<sub>Collector முதல் ஆறு வரிசைகளை தினமும் புதுப்பிக்கிறது; மீதமுள்ள ஒவ்வொரு வரிசையும் அதன் Scope கலத்தில் குறிப்பிடப்பட்ட தேதியிட்ட கைமுறை survey ஆகும். Downloads, installs மற்றும் pulls தனித்துவமான பயனர்கள் அல்ல; உறுப்பினர்களும் பின்தொடர்பவர்களும் ஒவ்வொரு சேனலின் அடிப்படையில் எண்ணப்படுகிறார்கள். ஒவ்வொரு வரிசையும் அதன் சொந்த scope-ஐக் கொண்டிருப்பதால், வரிசைகளை ஒன்றாகக் கூட்டக் கூடாது. ஆதாரங்கள்: npm downloads API, Docker Hub API, GitHub Releases API, Discord, Telegram மற்றும் WhatsApp உறுப்பினர் எண்ணிக்கைகள், Visual Studio Marketplace gallery API, Open VSX API. மேலுள்ள badges நேரடியாகப் புதுப்பிக்கப்படுகின்றன.</sub>

<sub>வழிகாட்டிகள்: [Docker](docs/guides/DOCKER_GUIDE.md) · [Headless பயன்முறை](../../guides/HEADLESS.md) · [டெஸ்க்டாப்](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [மெனு-பட்டி tray](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code-இன் சொந்த Copilot Chat-க்குள் OmniRoute

> புதிய sidebar இல்லை, புதிய chat UI-யும் இல்லை. உங்கள் OmniRoute வழங்கும் ஒவ்வொரு chat model-உம், நீங்கள் ஏற்கனவே பயன்படுத்தும் **Copilot Chat model picker-ல்** தோன்றும்; மேலும் Copilot-இன் agent mode, tool calling, MCP servers மற்றும் custom instructions ஆகியவை நீங்கள் தேர்ந்தெடுக்கும் model-ல் தொடர்ந்து செயல்படும்.

**OmniCopilot**-ஐ நிறுவி, உங்கள் OmniRoute server-ஐத் தொடங்கவும் (extension இயல்பாக `http://localhost:20128`-ஐப் பயன்படுத்துகிறது); பின்னர் Copilot Chat → model picker → **Manage Models…** → **OmniRoute** என்பதற்குச் சென்று, உங்களுக்குத் தேவையான models-ஐத் தேர்வு செய்யவும். editor-ல் **Extensions** view-ஐத் திறந்து, **"OmniRoute"** என்று தேடி, **Install** என்பதைக் கிளிக் செய்யவும்.

<table>
  <tr><th align="left">Store</th><th align="left">Install</th><th align="left">Editors</th><th align="right">2 டிசம்பர் 2026 நிலவரச் சுருக்கம்</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable மற்றும் Insiders</td><td align="right">54,400+ நிறுவல்கள்</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ பதிவிறக்கங்கள்</td></tr>
</table>

<sub>இரு stores-இலுமான தற்போதைய release: <b>1.5.5</b> (13 December 2026 அன்று வெளியிடப்பட்டது). Marketplace installs மற்றும் Open VSX downloads வெவ்வேறு metrics ஆகும்; அவற்றை ஒன்றாகக் கூட்டக் கூடாது. Models தோன்றுவதற்கு, ஒரு fork VS Code-ன் chat-provider API-ஐ செயல்படுத்த வேண்டும்.</sub>

<table>
  <tr><th align="left">திறன்</th><th align="left">நீங்கள் பெறுவது</th></tr>
  <tr><td align="left" nowrap><b>Agent பயன்முறை மற்றும் கருவி அழைப்பு</b></td><td align="left">VS Code-இன் நேட்டிவ் மொழி-மாதிரி வழங்குநர் API-யில் இயங்குவதால், Copilot-இன் agent பயன்முறை, கருவிகள், MCP சேவையகங்கள் மற்றும் வழிமுறைகள் மாற்றமின்றி செயல்படும். 64 எழுத்துகளுக்கு மேற்பட்ட MCP கருவிப் பெயர்கள் wire-இல் சுருக்கப்பட்டு, பின்னர் மீட்டமைக்கப்படும்</td></tr>
  <tr><td align="left" nowrap><b>பார்வை</b></td><td align="left">OmniRoute பட்டியலில் பார்வைத் திறன் கொண்டதாகக் குறிக்கப்பட்ட மாதிரிகள், உரையாடலில் பட இணைப்புகளை ஏற்கும்</td></tr>
  <tr><td align="left" nowrap><b>ஸ்ட்ரீமிங் பகுத்தறிதல்</b></td><td align="left">Thinking மாதிரிகள், பதில் ஸ்ட்ரீம் ஆகும் போது அதன் மேலே தங்களது பகுத்தறிதலைக் காட்டும். VS Code 1.120+ இல், <b>பகுத்தறிதல் முயற்சி</b> மெனு <code>reasoning_effort</code> என்பதை அனுப்பும்</td></tr>
  <tr><td align="left" nowrap><b>தேர்வியில் விலைகளும் சேர்க்கைகளும்</b></td><td align="left">ஒவ்வொரு மாதிரியும் அதன் விலையையும் சூழல் சாளரத்தையும் காட்டும். OmniRoute சேர்க்கைகள் மாதிரிகளாகவும், அவற்றின் உத்தி மற்றும் படிகளுடனும் தோன்றும்</td></tr>
  <tr><td align="left" nowrap><b>இணைப்பு மற்றும் பயன்பாடு</b></td><td align="left">நிலைப்பட்டி புள்ளி, தினசரி வரம்பு சதவீதம் மற்றும் உங்கள் விசையின் செலவு, வழங்குநர் ஒதுக்கீடுகளைக் காட்டும் Activity Bar பலகம் (OmniRoute சேவையகம் v3.8.50 அல்லது அதற்குப் பிந்தைய பதிப்பில் இயங்க வேண்டும்)</td></tr>
  <tr><td align="left" nowrap><b>விசைகள் பாதுகாப்பாக வைக்கப்படும்</b></td><td align="left">VS Code SecretStorage-இல் உள்ள API விசை (OS keychain), அது சேமிக்கப்பட்ட சேவையகத்துடன் இணைக்கப்பட்டுள்ளது. ஒவ்வொரு பணியிடத்திற்கும் விருப்ப விசை</td></tr>
  <tr><td align="left" nowrap><b>குறியீட்டு CLI-கள்</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code>, Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode மற்றும் பலவற்றிற்கான OmniRoute சுயவிவரங்களை எழுதும்</td></tr>
  <tr><td align="left" nowrap><b>தாவலில் டாஷ்போர்டு</b></td><td align="left"><code>DASHBOARD_ALLOW_EMBED=vscode</code> உடன் சேவையகம் உருவாக்கப்பட்டிருந்தால், OmniRoute டாஷ்போர்டை எடிட்டர் தாவலில் திறக்கும்; இல்லையெனில் உலாவிக்கு மாற்றாகத் திறக்கும்</td></tr>
  <tr><td align="left" nowrap><b>42 மொழிகள்</b></td><td align="left">நீட்டிப்பின் UI, உங்கள் VS Code காட்சி மொழியைப் பின்பற்றும்</td></tr>
</table>

> [!NOTE]
> **தேவைகள்.** OmniCopilot-க்கு **VS Code 1.104+** தேவை. **VS Code 1.122** முதல், GitHub உள்நுழைவு அல்லது Copilot திட்டம் இல்லாமலேயே வழங்குநர் மாதிரிகள் செயல்படும்; பழைய பதிப்புகளுக்கு உள்நுழைந்த Copilot திட்டமும் தேவை. Inline completions மற்றும் embeddings அடிப்படையிலான அம்சங்கள் வழங்குநர் API-க்கு வெளியே இருப்பதால், அவற்றிற்கு இன்னும் GitHub Copilot தேவை. Copilot Business/Enterprise இல், நிர்வாகிகள் மூன்றாம் தரப்பு மாதிரி வழங்குநர்களை முடக்கலாம். Upstream பயன்பாடு ஒவ்வொரு வழங்குநரின் சொந்த விலை நிர்ணயம் மற்றும் ஒதுக்கீடுகளைப் பின்பற்றும்.

<sub>மூலம், சிக்கல்கள் மற்றும் வெளியீடுகள்: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). அமைப்பு, தேர்வி எண்ணிக்கைகள், டாஷ்போர்டு தாவல் மற்றும் சிக்கல் தீர்வு: [VS Code Copilot Chat வழிகாட்டி](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS மெனு பட்டியில் OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)**, மெனு பட்டியிலிருந்து `omniroute serve` இயங்கிக்கொண்டிருக்குமாறு செய்கிறது: இது சேவையகத்தைத் தொடங்கி, மறுதொடக்கங்களுக்குப் பிறகும் அதை இயங்கவைத்து, இடத்திலேயே புதுப்பிக்கும்; திறந்த நிலையில் டெர்மினல் எதுவும் தேவையில்லை. [Tauri v2](https://v2.tauri.app/) மூலம் உருவாக்கப்பட்ட இது, கையொப்பமிடப்பட்ட Node 24 runtime மற்றும் செயலிக்குச் சொந்தமான OmniRoute நிறுவலைக் கொண்டுள்ளது; ஏற்கனவே உள்ள `~/.omniroute/` உள்ளமைவு மற்றும் தரவுத்தளத்தைப் பகிர்ந்து கொள்கிறது.

<table>
  <tr><th align="left">அம்சம்</th><th align="left">அது செய்வது</th></tr>
  <tr><td align="left" nowrap><b>சேவையகக் கண்காணிப்பு</b></td><td align="left"><code>omniroute serve</code> ஐத் தொடங்குகிறது அல்லது ஏற்கனவே இயங்கிக்கொண்டிருக்கும் நிகழ்வை ஏற்றுக்கொள்கிறது; ஒரே கிளிக்கில் மறுதொடக்கம்</td></tr>
  <tr><td align="left" nowrap><b>Gateway ஆரோக்கியம்</b></td><td align="left">செயலில் உள்ள வழங்குநர்கள், p95 தாமதம், prompt-cache விகிதம் மற்றும் திறந்த circuit breaker-கள் அனைத்தையும் ஒரே நிலைவரியில் காட்டும்</td></tr>
  <tr><td align="left" nowrap><b>ஒதுக்கீடுகள்</b></td><td align="left">வழங்குநர் ஒதுக்கீட்டு பட்டைகள் மற்றும் Claude அமர்வு/வாராந்திர வரம்புகளை, மீட்டமைப்பு கவுண்ட்டவுன்களுடன், மீதமுள்ள % அல்லது பயன்படுத்தப்பட்ட % ஆகக் காட்டும்; தேவையில்லாத கணக்குகளை மறைக்கலாம்</td></tr>
  <tr><td align="left" nowrap><b>செலவும் போக்கும்</b></td><td align="left">Today, Yesterday, 1D, 7D அல்லது 30D-க்கான செலவை டாலர்கள் அல்லது டோக்கன்களில் காட்டுவதுடன், 30 நாள் பயன்பாட்டு sparkline-ஐயும் காட்டும்</td></tr>
  <tr><td align="left" nowrap><b>தானியங்கிப் புதுப்பிப்பு</b></td><td align="left">புதிய OmniRoute வெளியீடுகளை இடத்திலேயே நிறுவும்: நிலைப்படுத்தப்பட்ட நிறுவல், அணு மாற்றம், தோல்வியின்போது rollback. புதிய tray வெளியீடும் இருப்பதைச் சுட்டிக்காட்டும்</td></tr>
  <tr><td align="left" nowrap><b>Doctor, பதிவுகள், டாஷ்போர்டு</b></td><td align="left">ஒரே கிளிக்கில் கண்டறிதல்கள், சேவையகப் பதிவுகள் மற்றும் port இணைப்பிலிருந்து டாஷ்போர்டு</td></tr>
  <tr><td align="left" nowrap><b>Tray மட்டும், உள்நுழையும்போது தொடக்கம்</b></td><td align="left">dock ஐகான் இல்லை; முழுத்திரை செயலிகள் உட்பட, செயலில் உள்ள space-ஐப் பின்பற்றும்; உள்நுழையும்போது விருப்பத்திற்கேற்ப தொடங்கும்</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura அல்லது அதற்குப் பிந்தைய பதிப்பு. சமீபத்திய வெளியீடு <b>v0.1.22</b>; 16 November 2026 நிலவரப்படி வெளியீடுகள் முழுவதும் <b>1,600+ DMG பதிவிறக்கங்கள்</b>. பதிவிறக்கத்தை விரும்புகிறீர்களா? <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a>-இலிருந்து <code>.dmg</code> ஐப் பெறுங்கள்; build ad-hoc கையொப்பமிடப்பட்டதால், ஒருமுறை <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> ஐ இயக்குங்கள் (Homebrew இதை உங்களுக்காகச் செய்கிறது).<br/> <a href="https://github.com/zoispag">@zoispag</a> உருவாக்கிய சமூகத் திட்டம் (MIT); இது அதிகாரப்பூர்வ OmniRoute வெளியீடு அல்ல.</sub>

<br/>

<a id="private--local-first"></a>

## தனிப்பட்டது & உள்ளூரை முதன்மைப்படுத்தியது

<img src="../../diagrams/privacy-local.svg" width="100%" alt="தனிப்பட்டதும் local-first-ஆனதும் — OmniRoute-ன் gateway மற்றும் control plane உங்கள் கணினியில் இயங்குகின்றன. ஒவ்வொரு request-க்கும் தேர்ந்தெடுக்கப்பட்ட upstream provider-க்கு prompts அனுப்பப்படுகின்றன; OmniRoute hosted prompt-processing hop எதையும் சேர்ப்பதில்லை, மேலும் telemetry இயல்பாக முடக்கப்பட்டுள்ளது; இயல்புநிலை update மற்றும் catalog checks read-only ஆகும். STORAGE_ENCRYPTION_KEY அமைக்கப்பட்டிருக்கும்போது credentials AES-256-GCM மூலம் at rest நிலையில் encrypt செய்யப்படுகின்றன (CLI, start scripts, Docker image மற்றும் desktop app ஆகியவை முதல் இயக்கத்தில் இதை உருவாக்குகின்றன); key இல்லாமல் அவை plaintext-ஆகச் சேமிக்கப்படுகின்றன; controls-ல் API-key scoping, IP filtering, rate limits, prompt-injection guards, upstream-header scrubbing, opt-in PII redaction, sanitized errors மற்றும் local SQLite audit trail ஆகியவை அடங்கும். OmniRoute MIT-licensed மற்றும் self-hostable ஆகும்."/>

<sub>📖 [அங்கீகாரம்](docs/architecture/AUTHZ_GUIDE.md) · [பாதுகாப்பு வரம்புகள்](docs/security/GUARDRAILS.md) · [இணக்கத்தன்மை](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## முழுமையான CLI, MCP மற்றும் A2A

> OmniRoute-இல் **91 உயர்நிலை கட்டளைகள் மற்றும் கட்டளைத் தொகுதிகள்** (துணைக் கட்டளைகளைக் கணக்கிட்டால் 754 கட்டளைகள்), **129 கருவிகள் மற்றும் 34 வரம்புகளைக் கொண்ட MCP சேவையகம்**, மேலும் **6 திறன்களைக் கொண்ட A2A முகவர்** ஆகியவை அடங்கும். ஸ்கிரிப்ட்கள், முனையங்கள் மற்றும் AI முகவர்கள் அனைத்தும் ஒரே நுழைவாயிலை இயக்க முடியும்.

<a id="a-real-cli-not-just-start"></a>

### `start` மட்டும் அல்ல, உண்மையான CLI

```bash
omniroute                 # நுழைவாயிலையும் டாஷ்போர்டையும் தொடங்கு (port 20128)
omniroute setup           # முதல் இயக்கத்திற்கான வழிகாட்டி நிரல்
omniroute repl            # முனையத்தில் ஊடாடும் உரையாடல் (/model /combo /skill /memory)
omniroute chat "hello"    # ஒருமுறை பயன்படுத்தும் தூண்டல்; --file அல்லது --stdin-ஐயும் படிக்கும்
omniroute doctor          # கட்டமைப்பு, தரவுத்தளம், துறைமுகங்கள், Node இயக்கநேரம் மற்றும் native deps ஆகியவற்றைச் சரிபார்
```

உலகளாவிய `--output table|json|jsonl|csv` கொடி, அதே கட்டளைகளை ஸ்கிரிப்ட்கள் மற்றும் CI-யிலிருந்தும் பயன்படுத்தக்கூடியதாக மாற்றுகிறது.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### தொலைநிலை முறை: உங்கள் மடிக்கணினியில் CLI, சேவையகத்தில் OmniRoute

தொலைநிலைச் சேவையகத்தில் ஒருமுறை உள்நுழையவும். CLI அதை ஒரு **context** ஆகச் சேமிக்கும்; பின்னர் நீங்கள் மீண்டும் மாற்றும் வரை கட்டளைகள் அந்தச் சேவையகத்தில் இயக்கப்படும்.

```bash
omniroute connect omniroute.example.com          # கடவுச்சொல்லைக் கேட்டு, வரம்பமைக்கப்பட்ட token-ஐ context ஆகச் சேமிக்கும்
omniroute models                                 # தொலைநிலைச் சேவையகத்தில் இயக்கப்படும்
omniroute configure codex                        # தொலைநிலை model-ஐத் தேர்ந்தெடுத்து, உள்ளூர் Codex profile-ஐ எழுதும்
omniroute tokens create --name ci --scope read   # மற்றொரு கணினிக்காகக் குறுகிய வரம்புள்ள token-ஐ உருவாக்கும்
omniroute contexts use default                   # உள்ளூர் சேவையகத்திற்குத் திரும்பும்
```

| Token scope | <img width="2000" height="0" alt=""> இது அனுமதிப்பது                              |
| ----------- | -------------------------------------------------------------------------------- |
| `read`      | பட்டியலிடவும் ஆய்வு செய்யவும்: models, status, logs, usage                            |
| `write`     | `read` உடன் configure மற்றும் apply ஆகியவற்றையும் செய்யலாம்: client setup, keys, config |
| `admin`     | `write` உடன் manage ஆகியவற்றையும் செய்யலாம்: tokens, providers, services, policy      |

வெறும் host-க்கு `http://` மற்றும் port 20128 பயன்படுத்தப்படும்; சேவையகம் TLS-க்குப் பின்னால் இருந்தால் முழுமையான `https://` URL-ஐ வழங்கவும். செயல்முறைகளை உருவாக்கக்கூடிய routes, token எதுவாக இருந்தாலும் loopback-only ஆகவே இருக்கும்.
<sub>[தொலைநிலை முறை வழிகாட்டி](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="மாதிரித் தரவுடன் omniroute providers list, omniroute combo list மற்றும் omniroute health ஆகியவற்றை இயக்கும் OmniRoute CLI-யின் அசையும் முனைய விளக்கம்; providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate மற்றும் பல உள்ளிட்ட 91 உயர்நிலை கட்டளைகள் மற்றும் குழுக்களின் தொடர்ச்சியான பட்டியலின் மீது இது காட்டப்படுகிறது."/>

</div>

<a id="connect-an-agent"></a>

### ஒரு முகவரை இணைக்கவும்

ஒரு முகவர் அல்லது உங்கள் சொந்தக் குறியீடு, routing, providers, combos, cache, compression மற்றும் memory ஆகியவற்றை இந்த இடைமுகங்களில் ஏதேனும் ஒன்றின் மூலம் இயக்கலாம். HTTP paths நுழைவாயிலால் வழங்கப்படுகின்றன; இயல்பாக `http://localhost:20128` இல் கிடைக்கும்.

| Interface                | Endpoint or command        | இதற்குப் பயன்படுத்தவும்                                                                |
| ------------------------ | -------------------------- | --------------------------------------------------------------------------------- |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop, Cursor மற்றும் பிற உள்ளூர் MCP clients                                |
| MCP over Streamable HTTP | `/api/mcp/stream`          | தொலைநிலை MCP clients: 129 tools, 34 scopes, ஒவ்வொரு அழைப்பும் audit log-இல் எழுதப்படும் |
| MCP over SSE             | `/api/mcp/sse`             | SSE transport-ஐ இன்னும் பயன்படுத்தும் clients                                          |
| A2A discovery            | `/.well-known/agent.json`  | Agent Card: OmniRoute என்ன செய்ய முடியும் என்பதை பிற agents-க்குத் தெரிவிக்கும்           |
| A2A execution            | `POST /a2a`                | 6 skills முழுவதும் JSON-RPC 2.0 tasks, synchronous அல்லது SSE வழியாக streamed       |
| REST API                 | `/v1/*`                    | OpenAI-compatible chat, Responses, embeddings, images, audio மற்றும் OCR            |
| Webhooks                 | `/api/webhooks`            | HMAC signing உடன் Slack, Discord, Telegram அல்லது ஏதேனும் URL-க்கு events             |
| Remote CLI               | `omniroute connect <host>` | வரம்பமைக்கப்பட்ட access tokens மூலம் தொலைநிலை instance-ஐ இயக்குதல்                       |

ஆறு A2A skills: `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` மற்றும் `list-capabilities`.

**இணைப்பதற்கு முன்:**

- **HTTP வழியிலான MCP இயல்பாக முடக்கப்பட்டிருக்கும்.** `omniroute mcp enable --transport streamable-http` மூலம் அல்லது டாஷ்போர்டின் Endpoints பக்கத்திலிருந்து அதை இயக்கவும். ஒரே நேரத்தில் ஒரு HTTP transport மட்டுமே செயல்படும்: `streamable-http` `/api/mcp/stream`-ஐ வழங்கும், `sse` `/api/mcp/sse`-ஐ வழங்கும்.
- **A2A இயல்பாக முடக்கப்பட்டிருக்கும்.** டாஷ்போர்டின் Endpoints பக்கத்தில் அதை இயக்கவும். அதன் பின்னர் `POST /a2a`, `/v1` போன்ற அதே API-key விதிகளைப் பின்பற்றும்.
- **தொலைநிலை MCP-க்கு பொருத்தமான key தேவை.** `/api/mcp/*` இயல்பாக loopback-க்கு மட்டுமே பதிலளிக்கும். மற்றொரு host-இலிருந்து, அனைத்து tools-க்கும் `manage` அல்லது `admin` கொண்ட key-ஐ அனுப்பவும்; அல்லது உங்களுக்குத் தேவையான tools-ன் scopes உடன் `mcp:connect`-ஐ அனுப்பவும். `manage`/`admin` இல்லாத keys-க்கு tool scopes எப்போதும் அமல்படுத்தப்படும்.

```bash
# MCP வழியாக Claude Code-க்கு OmniRoute கருவித் தொகுப்பை வழங்கவும்:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP சேவையகம்](docs/frameworks/MCP-SERVER.md) · [A2A சேவையகம்](docs/frameworks/A2A-SERVER.md) · [Agent நெறிமுறைகள்](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Route guard அடுக்குகள்](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## 15–95% டோக்கன்களைச் சேமிக்கவும் — தானாகவே

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### இது எவ்வாறு செயல்படுகிறது — pipeline, architecture & savings math

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute compression pipeline: ஒரு விளக்கமான 10,000-டோக்கன் கிளையன்ட் கோரிக்கை 13 இணைக்கக்கூடிய engine-கள் — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra மற்றும் OmniGlyph — வழியாகச் செல்கிறது; ஆவணப்படுத்தப்பட்ட stacked எடுத்துக்காட்டில் provider-ஐ சுமார் 1,080 டோக்கன்களுடன் அடைய முடியும். Structured content, preservation guards மற்றும் ஒவ்வொரு படிநிலைக்குமான fidelity gates மூலம் பாதுகாக்கப்படுகிறது; வெளிப்படையாகத் தேர்ந்தெடுக்கப்படும் lossy அல்லது experimental modes, தகுதியுள்ள content-ஐ மாற்றக்கூடும்."/>

Default stacked combo `RTK → Caveman`-ஐ இயக்குகிறது. இரண்டும் ஒரே tool/context payload மீது செயல்படும்போது, savings compound ஆகும்:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Code blocks, URLs, JSON மற்றும் structured data ஆகியவை **எப்போதும் பாதுகாப்பு engine மூலம் பாதுகாக்கப்படுகின்றன**.

> **சில டோக்கன்களிலேயே வேலை முடிந்துவிடும்போது ஏன் பல டோக்கன்களைப் பயன்படுத்த வேண்டும்?** ஒவ்வொரு கோரிக்கையும் OmniRoute-ன் compression pipeline வழியாக **வெளிப்படையாக** — client மாற்றங்கள் எதுவுமின்றி — செல்கிறது. இப்போது இது வரிசையாக இயங்கும் **13 இணைக்கக்கூடிய engine-களின் stack** ஆகும்; ஒவ்வொரு routing combo-க்கும் இவை ஒன்றிணைக்கப்பட்டு, தேவைக்கேற்ப கலந்து பயன்படுத்தப்படுகின்றன — [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua), மற்றும் [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) ஆகியவற்றின் கருத்துகளை அடிப்படையாகக் கொண்டு.

<a id="engine-stack"></a>

### 13-engine stack

Engine-கள் pipeline வரிசையில் இயங்குகின்றன; ஒவ்வொன்றையும் தனித்தனியாக toggle செய்து, ஒவ்வொரு combo-க்கும் அமைக்கலாம்:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">இது செய்வது</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Turns முழுவதும் மீண்டும் வரும் content-ஐ நீக்குகிறது (content-addressed, cross-turn)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">பெரிய blocks-ஐ retrieve markers-ன் பின்னால் archive செய்து, தேவைக்கேற்ப fetch செய்கிறது</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Whitespace + image-URL trimming (latency-light baseline)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Smart tool-result filtering, dedup & truncation (command-aware)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Shell/patch/search/build outputs-க்கான lossless-first JSON + bounded diagnostic compression (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Vendored <b>GCF</b> codec மூலம் JSON arrays-ன் lossless tabular compaction (~30%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">கடைசி user query-க்கு எதிரான extractive sentence scoring</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Rule-based prose compression (output-ல் ~65–75%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Summarization + பழைய turns-ன் progressive aging</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX மூலம் ML semantic pruning — code-safe, async</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">விருப்பத்தேர்வான சிறிய-model (SLM) tier உடன் heuristic token pruning</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">நேரடி Anthropic wire-ல் அளவிடப்பட்ட Claude Fable 5-க்கான experimental context-as-image encoding; provider receipts நிலுவையில் இருப்பதால் GPT 5.6 transformers fail-closed நிலையில் தொடர்கின்றன. நான்கு compression profiles (aggressive default, balanced, coding-safe, passthrough) (மிகவும் aggressive; opt-in)</td></tr>
</table>

Code blocks, URLs மற்றும் structured data ஆகியவை **எப்போதும் byte-perfect ஆகப் பாதுகாக்கப்படுகின்றன**. **One-click presets** engine-களை இணைக்கின்றன:

<table>
  <tr><th align="left">Mode</th><th align="left">Savings</th><th align="left"><img width="2000" height="0" alt=""> எதற்கு சிறந்தது</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">எப்போதும் இயக்கப்பட்டிருக்கும் பாதுகாப்பான default</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">தினசரி coding</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">நீண்ட tool-heavy sessions</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">அதிகபட்ச savings</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell/test/build/git output</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">கலவையான prompts + tool logs</td></tr>
</table>

**உண்மையான எடுத்துக்காட்டு — Standard mode:**

> **முன்பு (69 டோக்கன்கள்):** _"உங்கள் React component மீண்டும் render செய்யப்படுவதற்கான காரணம், ஒவ்வொரு render cycle-லும் நீங்கள் புதிய object reference-ஐ உருவாக்குவதாக இருக்கலாம். Inline object-ஐ prop ஆக அனுப்பும்போது, React-ன் shallow comparison ஒவ்வொரு முறையும் அதை வேறுபட்ட object-ஆகக் காண்கிறது; இதனால் re-render தூண்டப்படுகிறது. Object-ஐ memoize செய்ய useMemo-ஐ பயன்படுத்துமாறு பரிந்துரைக்கிறேன்."_
>
> **பிறகு (19 டோக்கன்கள்):** _"ஒவ்வொரு render-லும் புதிய object ref. Inline object prop = புதிய ref = re-render. useMemo-ல் wrap செய்யவும்."_
>
> **அதே பதில். 72% குறைவான டோக்கன்கள். துல்லிய இழப்பு ஏதுமில்லை.** ✅

**PT-BR எடுத்துக்காட்டு — [Troglodita](https://github.com/leninejunior/troglodita) mode:**

> **முன் (42 டோக்கன்கள்):** _"ஒவ்வொரு ரெண்டர் சுழற்சியிலும் புதிய ஆப்ஜெக்ட் ரெஃபரன்ஸ் உருவாக்கப்படுவதால் காம்போனென்ட் மீண்டும் ரெண்டர் ஆகிறது. `useMemo` பயன்படுத்த பரிந்துரைக்கிறேன்."_
>
> **பின் (12 டோக்கன்கள்):** _"மீண்டும் ரெண்டர்: ஒவ்வொரு சுழற்சியிலும் புதிய ரெஃபரன்ஸ் (inline ஆப்ஜெக்ட் மீண்டும் உருவாக்கப்படுகிறது). `useMemo` பயன்படுத்தவும்."_
>
> **அதே பதில். ~70% குறைவான டோக்கன்கள். தொழில்நுட்பத் துல்லியம் மாறவில்லை.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### இன்ஜின்களுக்கு அப்பால் — வெளியீட்டு பாணிகள், ஏற்புமுறை டயல் மற்றும் ஒவ்வொரு கோரிக்கைக்கான கட்டுப்பாடு

பதிலின் வடிவத்தை மாற்றுங்கள், மாடலின் கான்டெக்ஸ்ட் விண்டோவை இலக்காகக் கொள்ளுங்கள் அல்லது ஒவ்வொரு கோரிக்கைக்கும் ஒரு சுருக்கத் திட்டத்தைத் தேர்ந்தெடுக்குங்கள்.

#### வெளியீட்டு பாணிகள்

| பாணி                              | <img width="2000" height="0" alt=""> இது செய்வது                                       |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| சுருக்கமான உரை                     | தொழில்நுட்ப விவரங்களைத் தக்கவைத்தபடி நிரப்புச் சொற்களையும் தயக்கத்தையும் குறைக்கிறது.               |
| குறைவான குறியீடு                   | செயல்படும் குறைந்தபட்ச மாற்றத்தைக் கோருகிறது மற்றும் ஏற்கனவே உள்ள குறியீட்டை மீண்டும் பயன்படுத்துகிறது. |
| போனிடெயில் (சோம்பேறி மூத்த டெவலப்பர்)  | எதை மீண்டும் பயன்படுத்தலாம் அல்லது அகற்றலாம் என்பதைச் சரிபார்த்து, மூலக் காரணத் தீர்வைக் கோருகிறது.     |
| எனக்கு ADHD உள்ளது (செயல்-முன்னுரிமை) | செயலுடன் தொடங்கி, படிகளை எண்ணி, ஒரு தெளிவான அடுத்த படியுடன் முடிகிறது.                     |
| சுருக்கமான CJK (文言)              | சுருக்கமான பாரம்பரிய சீனத்தைப் பயன்படுத்துகிறது. `zh`-க்கு கிடைக்கிறது.                        |

ஒவ்வொரு பாணிக்கும் `lite`, `full` மற்றும் `ultra` தீவிரநிலைகள் உள்ளன. வெளியீட்டு பாணி பதிவேட்டில் ஒரு பதிவுடன் பாணியைச் சேர்க்கவும்.

#### ஏற்புமுறை கான்டெக்ஸ்ட் பட்ஜெட்

| அமைப்பு  | விருப்பங்கள்                                                                                                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| கொள்கை   | `reserve-output` (இயல்புநிலை) பதிலுக்கும் பாதுகாப்பு இடைவெளிக்கும் இடம் ஒதுக்குகிறது. `percentage` கான்டெக்ஸ்ட் விண்டோவின் ஒரு பகுதியைப் பயன்படுத்துகிறது. `absolute` ஒரு நிலையான டோக்கன் இலக்கை அமைக்கிறது.          |
| பயன்முறை | `floor` கான்டெக்ஸ்ட் விண்டோவில் பொருந்துமாறு தேர்ந்தெடுக்கப்பட்ட திட்டத்தை மேம்படுத்தலாம். `replace-autotrigger` தானியங்கி மேம்பாட்டுக்கு பட்ஜெட்டைப் பயன்படுத்துகிறது. `off` டோக்கன்-வரம்பு தானியங்கி தூண்டுதலை வைத்திருக்கிறது. |

#### சுருக்கம் எங்கு தீர்மானிக்கப்படுகிறது

| வரிசை | <img width="2000" height="0" alt=""> மூலம்                  |
| ----- | ---------------------------------------------------------- |
| 1     | அங்கீகரிக்கப்பட்ட `x-omniroute-compression` கோரிக்கைத் தலைப்பு     |
| 2     | ரூட்டிங் காம்போ மேலெழுத்து                                     |
| 3     | செயல்பாட்டில் உள்ள பெயரிடப்பட்ட சுயவிவரம்                         |
| 4     | ஏற்புமுறை கான்டெக்ஸ்ட் பட்ஜெட் அல்லது டோக்கன்-வரம்பு தானியங்கி தூண்டுதல் |
| 5     | சுருக்கப் பேனல் இயல்புநிலை                                     |
| 6     | எந்தத் திட்டமும் பொருந்தாதபோது முடக்கப்பட்டது                      |

உலகளாவிய சுருக்க மாற்று இந்த அட்டவணைக்கு முன்னுரிமை பெறுகிறது. `X-OmniRoute-Compression` பதில் தலைப்பு `<mode>; source=<source>` என்பதைப் புகாரளிக்கிறது.

[சுருக்க வழிகாட்டி](docs/compression/COMPRESSION_GUIDE.md) · [RTK சுருக்கம்](docs/compression/RTK_COMPRESSION.md) · [சுருக்க இன்ஜின்கள்](docs/compression/COMPRESSION_ENGINES.md)

விருப்பத்துடன் செயல்படுத்தப்படும் மதிப்பீட்டு ஹார்னஸ் (`npm run eval:compression`), நிலையான கார்பஸில் பதில் நம்பகத்தன்மையையும் டோக்கன் சேமிப்பையும் ஒப்பிடுகிறது.

<br/>

<a id="quick-start"></a>

# விரைவு தொடக்கம்

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="ஆறு படிகளில் OmniRoute விரைவு தொடக்கம். 22.x இல் Node.js 22.22.2 அல்லது அதற்குப் பிந்தைய பதிப்பு, அல்லது 24.x, 25.x அல்லது 26.x உள்ளதா என்பதை node --version மூலம் சரிபார்க்கவும். npm install -g omniroute ஐ இயக்கி, பின்னர் omniroute ஐ இயக்கவும். http://localhost:20128 இல் டாஷ்போர்டைத் திறந்து, கடவுச்சொல்லை அமைத்து ஒரு வழங்குநரை இணைக்கவும். API Keys இல், OmniRoute விசையை உருவாக்கி, காட்டப்படும் போது சேமிக்கவும். auto மாடலுடன் /v1/chat/completions க்கு POST அனுப்பவும். GET /v1/models உங்கள் விசை அணுகக்கூடியவற்றைப் பட்டியலிடுகிறது. உங்கள் கோடிங் கருவியை இணைக்க omniroute configure codex அல்லது omniroute run claude --model auto ஐ இயக்கவும்.">

<sub><code>engines.node</code> இல் உள்ள Node.js வரம்பு <a href="../../../package.json">package.json</a> இலிருந்து பெறப்படுகிறது. டாஷ்போர்டு கடவுச்சொல் இல்லாமல் அமைப்பின்போது வழங்குநர்களைச் சேர்க்க முடியாது. கருவி அமைப்பை கைமுறையாகச் செய்ய: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI ஒருங்கிணைப்புகள்</a>.</sub>

**முதல் கோரிக்கை**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**உங்கள் விசை எந்த மாடல்களை அணுக முடியும் என்பதைச் சரிபார்க்கவும்**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**கைமுறை கருவி அமைப்புகள்**

```txt
Base URL: http://localhost:20128/v1
API Key:  [டாஷ்போர்டு → API Keys இலிருந்து பெறப்பட்ட விசை]
Model:    auto            (தகுதியுள்ள இணைப்புகளுக்கிடையே ரூட் செய்கிறது — அல்லது வழங்குநர்/மாடலைத் தேர்ந்தெடுக்கவும்)
```

> [!IMPORTANT]
> **வழங்குநரைத் தேர்ந்தெடுத்தல்.** உங்கள் பயன்பாட்டு வழக்கத்திற்கு ஏற்ற தற்போதைய விதிமுறைகளும் ஒதுக்கீடும் உள்ள ஒருவரைத் தேர்ந்தெடுக்கவும். இலவச அடுக்குகளுக்கு பதிவு, ஒப்புதல் அல்லது கட்டண முறை தேவைப்படலாம். [இலவச அடுக்குகள் வழிகாட்டியை](docs/getting-started/FREE-TIERS-GUIDE.md) மதிப்பாய்வு செய்யவும்; விசையில்லா கிடைப்புத் தன்மை உறுதிசெய்யப்படவில்லை, மேலும் `tos: avoid` எனக் குறிக்கப்பட்ட வழங்குநர்கள் இயல்பாக `auto` இலிருந்து விலக்கப்படுகிறார்கள்.

> [!TIP]
> **நிறுவல் எச்சரிக்கைகள்.** `npm warn ERESOLVE` மற்றும் peer-dependency எச்சரிக்கைகள் [பாதிப்பற்றவை](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **lifecycle hooks தடுக்கப்பட்ட நிலையில் நிறுவவும்.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm consumer tree, SQLite prebuild, இயங்குதளத்துக்கேற்ப wreq binding,
> மற்றும் விருப்பமான ONNX CPU runtime ஆகியவற்றை வழங்குகிறது. CLI சான்றுகளை ஏற்கனவே
> system keychain-ல் சேமித்து வைத்திருந்தால், அந்த binding-ஐ வெளிப்படையாகத் தயார் செய்ய
> `omniroute runtime repair --keytar` கட்டளையை இயக்கவும். [npm நிறுவல் தொடர்பான பிழைத்திருத்தத்தை](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) காண்க.
>
> **Gemini Web மற்றும் பிற web-cookie வழங்குநர்கள்.** npm package-ல் Playwright உள்ளது, ஆனால் அதன் Chromium binary இல்லை. முதல் web-provider கோரிக்கையைச் செய்வதற்கு முன் [Playwright Chromium அமைப்பு](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) குறிப்பைப் பார்க்கவும்.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>பிற நிறுவல் முறைகள்</b><br/>
      Docker, source, pnpm, Arch Linux மற்றும் desktop app.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">அமைப்பு வழிகாட்டி → நிறுவல் முறைகள்</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker வழிகாட்டி</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>ஏதேனும் செயல்படவில்லையா?</b><br/>
      <code>omniroute doctor</code> தரவுத்தளத்தையும் server health endpoint-ஐயும் சரிபார்க்கிறது.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">பிழைத்திருத்தம்</a></sub>
    </td>
  </tr>
</table>

**தனிப்பயன் headers-ஐ அனுப்ப முடியாத clients**

OmniRoute tokenized compatibility aliases-ஐயும் வழங்குகிறது:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

`Authorization: Bearer ...`-ஐ இணைக்க முடியாத clients-க்கு மட்டும் இவற்றைப் பயன்படுத்தவும். Header auth தொடர்ந்து பரிந்துரைக்கப்படும் முறையாகும்.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## மேலும் நிறுவல் முறைகள் — Docker, மூலக் குறியீடு, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` மிக உயர்ந்த **வெளியிடப்பட்ட** நிலையான SemVer-ஐப் பின்பற்றுகிறது. இது git `main`-ஐப் பின்பற்றாது. GitOps-க்கு `:X.Y.Z`-ஐக் குறிப்பிடவும். [Docker வெளியீட்டு சேனல்கள்](docs/guides/DOCKER_GUIDE.md#release-channels)-ஐப் பார்க்கவும். இந்தப் படிமம் **`OMNIROUTE_MEMORY_MB=1024`**-ஐப் பயன்படுத்துகிறது. டாஷ்போர்டுக்கும் எளிய உரையாடலுக்கும் இது போதுமானது. **குறியீட்டு முகவர்கள்** (`POST /v1/responses` from Claude Code, Codex, Grok, …) க்கு மிகவும் பெரிய V8 heap தேவை; இல்லையெனில் இரண்டு ஒன்றோடொன்று மேலிடும் நீண்ட சூழல்களின் கீழ் சுமார் 12 GiB-ல் செயல்முறை `FATAL ERROR`s ஏற்படுத்தும். கண்டெய்னரின் அளவை heap-ஐ விட அதிகமாக அமைக்கவும் (native buffers V8-க்கு வெளியே உள்ளன):

| <img width="2000" height="0" alt=""> பணிச்சுமை | Heap (`-e OMNIROUTE_MEMORY_MB`) | கண்டெய்னர் (`--memory`) |
| --------------------------------------------- | ------------------------------- | -------------------- |
| டாஷ்போர்டு / எளிய உரையாடல்                       | `1024` (படிமத்தின் இயல்புநிலை)     | ≥2 g                 |
| ஒரு குறியீட்டு முகவர்                            | `8192`                          | ≥10 g                |
| ஒரே நேரத்தில் இரண்டு நீண்ட `/v1/responses`         | `10240`–`12288`                 | ≥12–16 g             |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

முழு அட்டவணை: [Docker வழிகாட்டி — இயக்கநேர RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **முன்-வெளியீட்டு Docker சேனல்:** `diegosouzapw/omniroute:next` மற்றும்
> `diegosouzapw/omniroute:next-web` தற்போதைய இயல்புநிலை `release/v*`
> கிளையைப் பின்பற்றுகின்றன. வெளியிடப்படாத திருத்தங்களைச் சோதிப்பதற்காக மட்டுமே இந்த மாற்றக்கூடிய குறிச்சொற்கள்
> பயன்படுத்தப்பட வேண்டும்; அவை **உற்பத்திச் சூழலுக்கு ஆதரிக்கப்படுவதில்லை**. [Docker வெளியீட்டு சேனல்கள்](docs/guides/DOCKER_GUIDE.md#release-channels)-ஐப் பார்க்கவும்.

**🥟 Bun**

Bun இயக்கநேரக் கண்டறிதல் மூலம் நிலையான `bun install` மற்றும் உலகளாவிய நிறுவல் (`bun install -g omniroute`) ஆதரிக்கப்படுகின்றன:

- **உள்ளமைக்கப்பட்ட `bun:sqlite`**: Bun-ன் கீழ் இயங்கும்போது OmniRoute, Bun-ன் உள்ளமைக்கப்பட்ட `bun:sqlite` இயக்கியைப் பயன்படுத்துகிறது; Node.js-ல் `better-sqlite3` அல்லது `sql.js`-க்கு மாற்றாகச் செல்கிறது.
- **dev-ல் தானியங்கி Webpack bundler தேர்வு**: மேம்பாடு (`bun run dev`) Bun-ஐத் தானாகக் கண்டறிந்து, native V8 binding பொருந்தாமைகளைத் தவிர்க்க Turbopack-ஐ முடக்கி, அதற்குப் பதிலாக Webpack-ஐப் பயன்படுத்துகிறது. உற்பத்தி build-கள் (`bun run build`) Node-ல் இருப்பதைப் போலவே `OMNIROUTE_USE_TURBOPACK`-ஐத் துல்லியமாகப் பின்பற்றுகின்றன: இயல்பாக Turbopack, Webpack மூலம் build செய்ய `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` இதை `--build-arg` ஆக வெளிப்படுத்துகிறது).
- **Bun-க்கான தனிப்பட்ட Dockerfile**: native Bun உற்பத்தி deployment-களுக்கான பல-நிலை `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Bun மூலம் நிறுவி இயக்கவும்
bun install
bun run dev
```

**🛠️ மூலக் குறியீட்டிலிருந்து**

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
# Nix flakes-ஐப் பயன்படுத்துதல்
nix develop
npm run dev

# அல்லது devbox-ஐப் பயன்படுத்துதல்
devbox run npm run dev
```

📖 [Docker வழிகாட்டி](docs/guides/DOCKER_GUIDE.md) — Compose சுயவிவரங்கள், Caddy HTTPS, Cloudflare tunnels.

**🦭 Podman**

```bash
# 1. bind-mounted தரவு கோப்பகத்தைத் தயார் செய்யவும்
mkdir -p data

# 2. Linux + உள்ளூர் rootless Podman மட்டும் (remote Podman Machine client-ஐ ஒருபோதும் பயன்படுத்த வேண்டாம்):
podman unshare chown 1000:1000 ./data

# 3. இயக்கநேரக் குறிப்பை அமைத்து, உள்ளூர் Compose image-ஐ build செய்து தொடங்கவும்
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS அல்லது Windows-ல், Podman remote Podman Machine-ஐப் பயன்படுத்துகிறது: `podman unshare`-ஐத் தவிர்த்து, [topology-க்கேற்ப தரவு கோப்பக வழிகாட்டுதலை](../../../contrib/podman/README.md#data-directory-permissions-by-topology) பின்பற்றவும்.

📖 [Podman வழிகாட்டி](../../../contrib/podman/README.md) — Compose build-கள், Podman Machine, மற்றும்
Linux/systemd Quadlet அமைப்பு.

**உள்ளூர் மேம்பாடு**

மூல checkout-ல் `npm ci`-ஐ இயக்கி, பின்னர் `npm run setup:dev`-ஐ இயக்கவும். அமைப்பு கட்டளை
மதிப்பாய்வு செய்யப்பட்ட dev tooling-ஐத் தயார் செய்து, native dependencies-ஐச் சரிபார்த்து, `.env`-ஐ உருவாக்குகிறது அல்லது புதுப்பிக்கிறது, மேலும் Husky hooks-ஐ நிறுவுகிறது. `npm run dev` மூலம் பயன்பாட்டைத் தொடங்கவும்.

டாஷ்போர்டு இல்லாத, headless runtime-க்கு Docker `base` profile-ஐ (மேலே) அல்லது
[Termux வழிகாட்டியை](docs/guides/TERMUX_GUIDE.md) பயன்படுத்தவும். CLI மற்றும் web dashboard ஆகியவை
ஒரே port-ல் ஒரே செயல்முறையால் வழங்கப்படுகின்றன; எனவே தற்போது தனியான CLI-only package இல்லை.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute செயல்பாட்டில்

<a id="video-guides"></a>

## வீடியோ வழிகாட்டிகள்

சமூகத்தைச் சேர்ந்த உருவாக்குநர்கள் OmniRoute குறித்து ஆயிரக்கணக்கான வீடியோக்களை வெளியிட்டுள்ளனர். உங்களுக்குத் தேவையானவற்றுடன் பொருந்தும் பட்டியலைப் பயன்படுத்தவும்.

### யாராவது இதை அமைப்பதைப் பார்க்க விரும்பினால்

சமீபத்திய வழிகாட்டி வீடியோக்கள். ஒவ்வொரு இணைப்பும் 2026-11-16 அன்று YouTube-இன் oEmbed endpoint-க்கு எதிராகச் சரிபார்க்கப்பட்டது.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| உருவாக்குநர்                                                        | இதில் உள்ளவை                                                    | வெளியிடப்பட்டது | snapshot-இல் பார்வைகள் |
| ----------------------------------------------------------------- | ------------------------------------------------------------- | ------------- | ------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code-க்கான இலவச LLM API-களுடன் OmniRoute-ஐ நிறுவி அமைத்தல் | 2026-11-04    |              55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT மற்றும் Gemini-ஐ OmniRoute-உடன் இணைத்தல்               | 2026-10-23    |               1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute மூலம் Hermes Agent-ஐ இயக்குதல் (அரபியில்)               | 2026-11-05    |              12,711 |

### அதிகம் பார்க்கப்பட்ட வீடியோக்களை விரும்பினால்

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

|   # | <img width="2000" height="0" alt=""> உருவாக்கியவர்                                 | தளம்            | வெளியிடப்பட்டது | அறியப்பட்ட பார்வைகள் |
| --: | -------------------------------------------------------------------------------- | -------------- | ------------- | ---------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18    |        3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05    |        1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21    |        1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26    |          785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02    |          692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06    |          685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29    |          620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09    |          610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22    |          547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18    |          426,596 |

உருவாக்கியவர்களின் தலைப்புகளும் விளக்கங்களும் அவர்களுக்கே சொந்தமானவை. சிலர் OmniRoute உத்தரவாதம் அளிப்பதைவிட அதிகமானவற்றை உறுதியளிக்கலாம்; நீங்கள் உண்மையில் பெறுவது வழங்குநர்களின் ஒதுக்கீடுகள் மற்றும் விதிமுறைகளால் தீர்மானிக்கப்படுகிறது.

### எண்ணிக்கைகளைப் பார்க்க விரும்பினால்

| <img width="2000" height="0" alt=""> தளம் |  வீடியோக்கள் | அறியப்பட்ட பார்வைகள் |
| ---------------------------------------- | --------: | ---------------: |
| YouTube                                  |     2,547 |       17,527,377 |
| Instagram                                |       680 |       18,210,203 |
| TikTok                                   |       838 |       13,668,846 |
| **மொத்தம்**                                | **4,065** |   **49,406,426** |

2026-12-23 நிலவரப் பதிவு: **4,065 தனித்துவமான வீடியோக்கள்** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 அறியப்பட்ட பார்வைகள்**, **2,505 சேனல்கள் மற்றும் சுயவிவரங்கள்**. நகல்கள் canonical URL அடிப்படையில் ஒன்றிணைக்கப்பட்டு, அதிகபட்ச எண்ணிக்கை வைத்துக்கொள்ளப்படுகிறது; இதுவரை பார்வை எண்ணிக்கை இல்லாத வீடியோக்கள் கணக்கில் சேர்க்கப்படவில்லை. சேகரிப்பு நேரங்கள் தளத்திற்கு ஏற்ப மாறுபடும்.

### நீங்கள் ஒரு வீடியோவை உருவாக்கியிருந்தால்

**OmniRoute குறித்து வீடியோ உருவாக்கியுள்ளீர்களா?** இணைப்புடன் ஒரு [சிக்கலை](https://github.com/cheaper-inference/OmniRoute/issues/new) அல்லது [கலந்துரையாடலை](https://github.com/cheaper-inference/OmniRoute/discussions) தொடங்குங்கள்; அதை இங்கே சேர்ப்போம்.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# சமூகம் & உதவி

> அனைத்தும் ஒரே இடத்தில் — பராமரிப்பாளரைப் பின்தொடருங்கள், சமூகத்துடன் உரையாடுங்கள் அல்லது ஒரு சிக்கலைத் திறக்குங்கள்.

| சேனல்                                                           | எங்கே / எப்படி                                                                                                                                  |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — பராமரிப்பாளரைப் பின்தொடரவும்                     | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                                     |
| 🐙 **GitHub** — வெளியீடுகள் மற்றும் உதவிக்குறிப்புகளுக்குப் பின்தொடரவும் | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                              |
| 💬 **Discord**                                                 | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                                        |
| ✈️ **Telegram**                                                | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                                        |
| 🟢 **WhatsApp — 🌍 உலகளாவிய**                                  | [குழுவில் சேரவும்](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                                             |
| 🟢 **WhatsApp — 🇧🇷 பிரேசில்**                                   | [குழுவில் சேரவும்](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                             |
| 🌍 **வலைத்தளம்**                                                 | [omniroute.online](https://omniroute.online)                                                                                                  |
| 🌍 **🌍StHub OmniRoute சமூகம் (இலவசம்)**                         | [sthub போர்டல்](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                                          |
| 📦 **மூலக் குறியீடு**                                            | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                                      |
| 🐛 **பிழையைப் புகாரளிக்கவும்**                                    | [ஒரு சிக்கலைத் திறக்கவும்](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` வெளியீட்டை இணைக்கவும்                       |
| 🤝 **பங்களிக்கவும்**                                              | [CONTRIBUTING.md](CONTRIBUTING.md) · [கிளையாக்கம் மற்றும் வெளியீட்டு மாதிரி](docs/ops/BRANCHING_MODEL.md) · ஒரு `good first issue`-ஐத் தேர்ந்தெடுக்கவும் |
| 💚 **திட்டத்தை ஆதரிக்கவும்**                                       | [ஆதரிப்பதற்கான வழிகள் ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                                      |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## தொழில்நுட்ப அடுக்கு

`release/v3.8.56` இல் உள்ள [`package.json`](../../../package.json) இல் குறிப்பிடப்பட்டுள்ளபடி, OmniRoute உருவாக்கப்பட்டுள்ள தொழில்நுட்பங்கள்.

<table>
  <tr><th align="left">அடுக்கு</th><th align="left">தொழில்நுட்பம்</th></tr>
  <tr><td nowrap><b>இயக்க நேரம்</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x ஆனது 22.22.2 முதல், 24.x ஆனது 26.x வரை). சில உருவாக்க ஸ்கிரிப்ட்களை இயக்கவும், சிறந்த முயற்சியிலான இணக்கத்தன்மைப் பாதைக்காகவும் மட்டும் Bun 1.4.5 pin செய்யப்பட்டுள்ளது; இது ஆதரிக்கப்படும் இயக்க நேரம் அல்ல</td></tr>
  <tr><td nowrap><b>மொழி</b></td><td>பயன்பாடு மற்றும் ஸ்ட்ரீமிங் என்ஜினுக்கான TypeScript 6 (<code>src/</code> மற்றும் <code>open-sse/</code>); <code>omniroute</code> CLI ஆனது <code>bin/</code> இல் உள்ள ES-module JavaScript</td></tr>
  <tr><td nowrap><b>கட்டமைப்பு</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, vendored Keak CI UI Kit (<code>packages/ui-kit</code>) உடன்</td></tr>
  <tr><td nowrap><b>Database</b></td><td>better-sqlite3 மூலம் WAL journaling கொண்ட SQLite, driver fallback chain உடன் — <code>src/lib/db/</code>-ல் 213 modules, 281 migrations</td></tr>
  <tr><td nowrap><b>நினைவகம்</b></td><td>SQLite FTS5 முழு உரைத் தேடல் + typed decay கொண்ட int8-quantized vector embeddings; விருப்பத்தேர்வாக Qdrant</td></tr>
  <tr><td nowrap><b>ஸ்கீமாக்கள்</b></td><td>Zod 4 — API ஒப்பந்தங்கள் மற்றும் MCP tool உள்ளீடு/வெளியீட்டு சரிபார்ப்பு</td></tr>
  <tr><td nowrap><b>நெறிமுறைகள்</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 tools) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 client compatibility உடன்</td></tr>
  <tr><td nowrap><b>ஸ்ட்ரீமிங்</b></td><td>Server-Sent Events (SSE) + WebSocket bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>சுருக்கம்</b></td><td>RTK, Caveman, LLMLingua-2 (ONNX, இயல்புநிலையாக TinyBERT), headroom மற்றும் OmniGlyph உட்பட 15 உள்ளமைக்கப்பட்ட engines</td></tr>
  <tr><td nowrap><b>அங்கீகாரம் &amp; பாதுகாப்பு</b></td><td>OAuth 2.0 (PKCE) + JWT + API keys + MCP scoped auth · விருப்பத்தேர்வாக Entra ID, OIDC மற்றும் TOTP sign-in · AES-256-GCM at rest · DOMPurify</td></tr>
  <tr><td nowrap><b>மறைநிலை</b></td><td>wreq-js — JA3 / JA4 TLS fingerprint impersonation, 3-level proxy</td></tr>
  <tr><td nowrap><b>தாங்குதிறன்</b></td><td>Provider circuit breaker, connection cooldown, model lockout, exponential backoff, adaptive admission</td></tr>
  <tr><td nowrap><b>பதிவேற்றம்</b></td><td>pino — request context கொண்ட structured JSON logs</td></tr>
  <tr><td nowrap><b>சோதனை</b></td><td>Node.js test runner + Vitest + Playwright — <code>tests/</code> இன் கீழ் 9,500+ test files (unit, integration, E2E, security, ecosystem)</td></tr>
  <tr><td nowrap><b>தளங்கள்</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) மூலம் npm publish மற்றும் வெளியீட்டின்போது Docker Hub images</td></tr>
  <tr><td nowrap><b>இணைப்புகள்</b></td><td><a href="https://omniroute.online">வலைத்தளம்</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## ஆவணப்படுத்தல்

மொழிபெயர்ப்புகளுக்கு வெளியே உள்ள [`docs/`](docs/) கோப்பகத்தில் இருக்கும் ஒவ்வொரு Markdown கோப்பும், களஞ்சியத்தின் பிற இடங்களில் இருக்கும் ஆவணங்களும் (contributing guide, changelog, package READMEs, OpenAPI கோப்பு) கீழே இணைக்கப்பட்டுள்ளன. தேடக்கூடிய அட்டவணை [`docs/README.md`](../../README.md) ஆகும். 66 மொழிகளுக்கான மொழிபெயர்ப்புகள் [`docs/i18n/`](../README.md) இல் உள்ளன.

| நீங்கள்…                                                             | <img width="2000" height="0" alt=""> முதலில் படிக்கவும்            | பின்னர் உலாவவும்                  |
| ----------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------ |
| OmniRoute-க்கு புதியவராக இருந்தால்                                   | [ஆவண அட்டவணை](../../README.md)                                   | [13 ஆவணங்கள்](#docs-start)       |
| சேவையகத்தை நிறுவுகிறீர்கள் அல்லது இயக்குகிறீர்கள் என்றால்                    | [Docker வழிகாட்டி](docs/guides/DOCKER_GUIDE.md)                  | [24 ஆவணங்கள்](#docs-deploy)      |
| கோரிக்கைகள் எவ்வாறு வழிமாற்றப்பட வேண்டும் என்பதை கட்டுப்படுத்த விரும்பினால்    | [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)                 | [20 ஆவணங்கள்](#docs-routing)     |
| செலவு மற்றும் ஒதுக்கீட்டைக் கண்காணிக்க விரும்பினால்                         | [செலவு மற்றும் பயன்பாட்டுக் கண்காணிப்பு](docs/guides/COST_TRACKING.md) | [10 ஆவணங்கள்](#docs-usage)       |
| குறிப்பிட்ட வழங்குநரை இணைக்கிறீர்கள் என்றால்                               | [வழங்குநர் குறிப்பு](docs/reference/PROVIDER_REFERENCE.md)         | [33 ஆவணங்கள்](#docs-providers)   |
| டோக்கன்களைச் சேமிக்க அல்லது சூழலைச் சேர்க்க விரும்பினால்                    | [சுருக்க வழிகாட்டி](docs/compression/COMPRESSION_GUIDE.md)        | [11 ஆவணங்கள்](#docs-compression) |
| குறியீட்டு கருவி அல்லது omniroute CLI-ஐப் பயன்படுத்தினால்                | [CLI ஒருங்கிணைப்புகள்](docs/guides/CLI-INTEGRATIONS.md)            | [17 ஆவணங்கள்](#docs-cli)         |
| API-ஐ அடிப்படையாகக் கொண்டு உருவாக்குகிறீர்கள் என்றால்                      | [API குறிப்பு](docs/reference/API_REFERENCE.md)                  | [17 ஆவணங்கள்](#docs-api)         |
| OmniRoute-ஐ விரிவுபடுத்த அல்லது அதன் போக்குவரத்தைக் கண்காணிக்க விரும்பினால் | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)     | [16 ஆவணங்கள்](#docs-extend)      |
| ப்ராக்ஸிகள் வழியாக மேல்நிலைப் போக்குவரத்தை வழிமாற்றினால்                   | [ப்ராக்ஸி வழிகாட்டி](docs/ops/PROXY_GUIDE.md)                      | [6 ஆவணங்கள்](#docs-network)      |
| பாதுகாப்பை மதிப்பாய்வு செய்கிறீர்கள் என்றால்                               | [பாதுகாப்புக் கொள்கை](SECURITY.md)                                 | [17 ஆவணங்கள்](#docs-security)    |
| குறியீட்டைப் புரிந்துகொள்ள விரும்பினால்                                  | [கட்டமைப்பு](docs/architecture/ARCHITECTURE.md)                   | [10 ஆவணங்கள்](#docs-internals)   |
| பங்களிக்க விரும்பினால்                                                | [பங்களிப்பு](CONTRIBUTING.md)                                     | [25 ஆவணங்கள்](#docs-project)     |
| சொத்து குறிப்புகளைத் தேடுகிறீர்கள் என்றால்                                | [கொடி சின்னங்கள்](../../assets/flags/README.md)                    | [1 ஆவணம்](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### நீங்கள் OmniRoute-க்கு புதியவராக இருந்தால்

நிறுவி, முதல் வழங்குநரை இணைத்து, டாஷ்போர்டைப் பயன்படுத்தக் கற்றுக்கொள்ளுங்கள். தலைப்பு: **தொடங்குதல்**.

| ஆவணம்                                                               | <img width="2000" height="0" alt=""> இது பதிலளிக்கும் கேள்வி                                      | கோப்பு                                      |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [ஆவண அட்டவணை](../../README.md)                                      | முழு ஆவணத் தொகுப்பின் நோக்க அடிப்படையில் தொகுக்கப்பட்ட, வழிசெலுத்தக்கூடிய அட்டவணை                          | `docs/README.md`                           |
| [விரைவு தொடக்க வழிகாட்டி](docs/getting-started/QUICK-START.md)       | நிறுவி, தகுதியுள்ள வழங்குநரை இணைத்து, உங்கள் IDE-ஐ OmniRoute-க்கு சுட்டிக்காட்டுவது                     | `docs/getting-started/QUICK-START.md`      |
| [வழங்குநர்கள் வழிகாட்டி](docs/getting-started/PROVIDERS-GUIDE.md)      | வழங்குநர் என்றால் என்ன, AI மாதிரிகளை OmniRoute-உடன் எவ்வாறு இணைப்பது                                   | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [இலவச அடுக்குகள் வழிகாட்டி](docs/getting-started/FREE-TIERS-GUIDE.md) | வழங்குநரின் இலவச அணுகல் எவ்வாறு செயல்படுகிறது, அதை பொறுப்புடன் எவ்வாறு இணைப்பது                         | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo வழிகாட்டி](docs/getting-started/AUTO-COMBO-GUIDE.md)    | ஒவ்வொரு கோரிக்கைக்கும் மாதிரியை OmniRoute தேர்ந்தெடுக்க அனுமதிப்பதற்கான தொடக்கநிலை அறிமுகம்               | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie வழங்குநர்கள்](docs/getting-started/WEB-COOKIE-GUIDE.md)   | API விசைக்குப் பதிலாக, ஏற்கனவே உள்ள உலாவி அமர்வின் மூலம் AI சேவையைப் பயன்படுத்துவது                      | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Self-Host வழிகாட்டி](../../getting-started/SELF_HOST_GUIDE.md)     | Docker Compose மூலம் ஐந்து நிமிடங்களில் சுயமாக வழங்கப்படும் நிறுவல்                                    | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [பயனர் வழிகாட்டி](docs/guides/USER_GUIDE.md)                         | வழங்குநர்கள், combos, CLI ஒருங்கிணைப்பு மற்றும் நிறுவல்                                                | `docs/guides/USER_GUIDE.md`                |
| [அமைப்பு வழிகாட்டி](docs/guides/SETUP_GUIDE.md)                      | ஒவ்வொரு நிறுவல் முறையும், CLI கருவி உள்ளமைவும், MCP/A2A அமைப்பும், நேரம் முடிவடையும் அமைப்பைச் சரிசெய்தலும் | `docs/guides/SETUP_GUIDE.md`               |
| [அம்சங்கள் தொகுப்பு](docs/guides/FEATURES.md)                          | ஒவ்வொரு டாஷ்போர்டு பிரிவின் காட்சிசார் சுற்றுப்பயணம்                                                    | `docs/guides/FEATURES.md`                  |
| [அடுக்குகள்](docs/guides/TIERS.md)                                   | வழிமாற்றலுக்காக வழங்குநர்கள் மூன்று பொருளாதார அடுக்குகளாக எவ்வாறு தொகுக்கப்படுகிறார்கள்                    | `docs/guides/TIERS.md`                     |
| [சிக்கல் தீர்வு](docs/guides/TROUBLESHOOTING.md)                       | நிறுவல் எச்சரிக்கைகள் உள்ளிட்ட பொதுவான சிக்கல்கள் மற்றும் அவற்றுக்கான தீர்வுகள்                                | `docs/guides/TROUBLESHOOTING.md`           |
| [நிறுவல் நீக்க வழிகாட்டி](docs/guides/UNINSTALL.md)                    | ஒவ்வொரு நிறுவல் முறையையும் முழுமையாக அகற்றுவது                                                     | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### நீங்கள் சேவையகத்தை நிறுவுகிறீர்கள் அல்லது இயக்குகிறீர்கள் என்றால்

லேப்டாப், VPS, கண்டெய்னர் தளம் அல்லது தொலைபேசியில் OmniRoute-ஐ இயக்கி, அதை உள்ளமைக்கவும். தலைப்பு: **நிறுவல், பயன்படுத்தல் மற்றும் உள்ளமைவு**.

| <img width="2000" height="0" alt=""> ஆவணம்                             | இது பதிலளிக்கும் கேள்வி                                                           | கோப்பு                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------- |
| [Docker வழிகாட்டி](docs/guides/DOCKER_GUIDE.md)                        | Docker இயக்கம், Compose சுயவிவரங்கள், Caddy HTTPS, சுரங்கங்கள் மற்றும் image குறிச்சொற்கள் | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman வழிகாட்டி](../../../contrib/podman/README.md)                  | Podman compose மற்றும் Quadlet systemd ஒருங்கிணைப்பு, SELinux குறிப்புகள்            | `contrib/podman/README.md`                |
| [Headless Linux VPS தொகுப்பு](../../../contrib/vps/README.md)          | desktop இல்லாமல் Linux VPS-இல் வெளியிடப்பட்ட server image-ஐ இயக்குதல்                 | `contrib/vps/README.md`                   |
| [Windows உதவிக் கருவிகள்](../../../contrib/windows/README.md)           | Windows source checkout-இலிருந்து OmniRoute-ஐ இயக்க double-click scripts         | `contrib/windows/README.md`               |
| [VM பயன்படுத்தல்](docs/ops/VM_DEPLOYMENT_GUIDE.md)                       | VM + nginx + Cloudflare பயன்படுத்தல், தொடக்கம் முதல் முடிவு வரை                      | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io பயன்படுத்தல்](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)               | நிலையான சேமிப்பகத்துடன் Fly.io-இல் பயன்படுத்துதல்                                     | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes பயன்படுத்தல்](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)      | k3s மற்றும் k8s-க்கான Kustomize overlays, மேலும் Helm chart                        | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless பயன்முறை](../../guides/HEADLESS.md)                          | dashboard இல்லாமல் `/v1/*` proxy-ஐ மட்டும் இயக்குதல்                                 | `docs/guides/HEADLESS.md`                 |
| [Electron desktop வழிகாட்டி](docs/guides/ELECTRON_GUIDE.md)            | Windows, macOS மற்றும் Linux-க்கான desktop app                                    | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron app source](../../../electron/README.md)                    | desktop wrapper எவ்வாறு உருவாக்கப்பட்டு package செய்யப்படுகிறது                      | `electron/README.md`                      |
| [Termux வழிகாட்டி](docs/guides/TERMUX_GUIDE.md)                        | Android-இல் OmniRoute-ஐ headless server ஆக இயக்குதல்                              | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA வழிகாட்டி](docs/guides/PWA_GUIDE.md)                              | dashboard-ஐ Progressive Web App ஆக நிறுவுதல்                                    | `docs/guides/PWA_GUIDE.md`                |
| [Local Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)          | host-இல் Ollama இயங்கும் நிலையில் Docker-இல் OmniRoute                              | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)            | Docker Model Runner-ஐ local provider ஆகப் பயன்படுத்துதல்                           | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Browser-login container](../../../docker/vnc-browser/README.md)      | interactive web login தேவைப்படும் providers-க்கான தனிமைப்படுத்தப்பட்ட browser         | `docker/vnc-browser/README.md`            |
| [Remote Mode](docs/guides/REMOTE-MODE.md)                             | scoped tokens மூலம் உங்கள் laptop CLI-இலிருந்து தொலைநிலை OmniRoute-ஐ இயக்குதல்       | `docs/guides/REMOTE-MODE.md`              |
| [Tunnels வழிகாட்டி](docs/ops/TUNNELS_GUIDE.md)                         | tunnels மூலம் local server-ஐ பொதுவில் அணுகக்கூடியதாக மாற்றுதல்                      | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis Production Configuration](docs/ops/REDIS_PRODUCTION_CONFIG.md) | caches, affinity மற்றும் பல-instance அமைப்புகளுக்கான விருப்ப Redis                  | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Database வழிகாட்டி](docs/ops/DATABASE_GUIDE.md)                       | Schema, migrations மற்றும் database செயல்பாடுகள்                                   | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                          | தொடக்கத்தில் SQLite driver எவ்வாறு தீர்மானிக்கப்படுகிறது                               | `docs/ops/SQLITE_RUNTIME.md`              |
| [Environment Variables](docs/reference/ENVIRONMENT.md)                | ஒவ்வொரு `.env` மாறியும் அதன் இயல்புநிலையும்                                         | `docs/reference/ENVIRONMENT.md`           |
| [Feature Flags](docs/reference/FEATURE_FLAGS.md)                      | Runtime மாற்றுக் கட்டுப்பாடுகள் மற்றும் அவற்றை மாற்றும் முறை                             | `docs/reference/FEATURE_FLAGS.md`         |
| [Management Authentication](docs/guides/MANAGEMENT-AUTH.md)           | management routes-ஐ அங்கீகரிக்கக்கூடிய நான்கு credential குடும்பங்கள்                  | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n வழிகாட்டி](docs/guides/I18N.md)                                  | 67 மொழி ஆதரவு, மொழிபெயர்ப்பு பணிப்பாய்வு மற்றும் RTL                                 | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### கோரிக்கைகள் எவ்வாறு வழிமாற்றப்படுகின்றன என்பதைக் கட்டுப்படுத்த விரும்பினால்

Combos, strategies, fallbacks மற்றும் மூன்று resilience mechanisms. தலைப்பு: **வழிமாற்றம், combos மற்றும் resilience**.

| <img width="2000" height="0" alt=""> ஆவணம்                                       | இது பதிலளிப்பது                                                                         | கோப்பு                                           |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)                                 | மதிப்பீட்டுக் காரணிகள், உத்திகள், mode packs மற்றும் self-healing                               | `docs/routing/AUTO-COMBO.md`                    |
| [Subscription-first routing](docs/routing/SUBSCRIPTION_LADDER.md)               | கட்டண இணைப்புகளுக்கு முன் திட்டத்தில் சேர்க்கப்பட்டுள்ள இணைப்புகளுக்கு முன்னுரிமை அளித்தல்              | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                            | சரிபார்க்கக்கூடிய வகையில் இலவசமல்லாத எந்த இலக்கையும் நிராகரித்தல்                                | `docs/routing/STRICT_ZERO_COST.md`              |
| [Quota Sharing Engine](docs/routing/QUOTA_SHARE.md)                             | பகிரப்பட்ட கணக்கின் நேர அடிப்படையிலான quota-வை keys முழுவதும் பிரித்தல்                        | `docs/routing/QUOTA_SHARE.md`                   |
| [API-key connection preference](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | ஒவ்வொரு project-ஐயும் fallback உடன் அதன் சொந்த முதன்மைக் கணக்கிற்கு route செய்தல்                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Model exposure allow/deny list](docs/routing/MODEL_EXPOSURE_LIST.md)           | `/v1/models` விளம்பரப்படுத்தும் models-ஐத் தேர்ந்தெடுத்தல்                                      | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Model Intelligence](../../routing/MODEL_INTELLIGENCE.md)                       | routing பயன்படுத்தும், சமூகத்தால் சேகரிக்கப்படும் ELO தரக் குறியீடு                              | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Reasoning Routing](docs/routing/REASONING_ROUTING.md)                          | reasoning தேவைகளின் அடிப்படையில் route செய்யும் விதிகள்                                      | `docs/routing/REASONING_ROUTING.md`             |
| [Reasoning Replay](docs/routing/REASONING_REPLAY.md)                            | follow-up turns-இல் reasoning தேவைப்படும் providers-க்கு reasoning உள்ளடக்கத்தை மீண்டும் இயக்குதல் | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministic routing](../../routing/DETERMINISTIC_ROUTING.md)                 | self-hosted entry-க்கான deterministic உத்திகள்                                            | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Self-hosted OpenAI entry](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)           | `/v1/chat/completions`-ஐ உங்கள் சொந்த OpenAI-compatible servers-க்கு route செய்தல்           | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Valid empty turns](../../routing/EMPTY_TURNS.md)                               | காணக்கூடிய உரை இல்லாத assistant turns எவ்வாறு பாதுகாக்கப்படுகின்றன                           | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaos Mode](docs/guides/CHAOS-MODE.md)                                         | ஒரே task-ஐ ஒரே நேரத்தில் பல providers-க்கு அனுப்புதல்                                       | `docs/guides/CHAOS-MODE.md`                     |
| [Thinking Budget](docs/guides/THINKING_BUDGET.md)                               | providers-க்கு செல்லும் வழியில் client thinking மற்றும் reasoning parameters-ஐ மீண்டும் எழுதுதல் | `docs/guides/THINKING_BUDGET.md`                |
| [Resilience Guide](docs/architecture/RESILIENCE_GUIDE.md)                       | circuit breaker, connection cooldown மற்றும் model lockout                               | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptive Routing](docs/architecture/ADAPTIVE_ROUTING.md)                       | routing events, தரத் பின்னூட்டம் மற்றும் விளக்கத்தன்மை                                          | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Admission lanes](docs/architecture/admission-lanes.md)                         | இரண்டு lane systems, ஒவ்வொன்றையும் gate செய்வது மற்றும் அவை எங்கு report செய்கின்றன              | `docs/architecture/admission-lanes.md`          |
| [Routing Policy](docs/OMNIROUTE_ROUTING_POLICY.md)                              | allocation, health, quota மற்றும் latency விதிகள் பயன்படுத்தப்படும் வரிசை                     | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Provider Failover](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                        | retry முடிவுகளுக்கு முன் failures எவ்வாறு வகைப்படுத்தப்படுகின்றன                              | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Allocation Handoff](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                      | allocation மற்றும் provider quota ஆகியவற்றுக்கு இடையிலான வேறுபாடு                          | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### செலவு மற்றும் quota-வை கண்காணிக்க விரும்பினால்

செலவு மதிப்பீடு, quota கண்காணிப்பு, team budgets மற்றும் free-tier தரவு. பொருள்: **Usage, quota and cost**.

| <img width="2000" height="0" alt=""> ஆவணம்                                        | இது பதிலளிப்பது                                                                         | கோப்பு                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| [செலவு மற்றும் செலவினக் கண்காணிப்பு](docs/guides/COST_TRACKING.md)                    | கோரிக்கைச் செலவு எவ்வாறு மதிப்பிடப்பட்டு, பதிவுசெய்யப்பட்டு, அறிக்கையிடப்படுகிறது                 | `docs/guides/COST_TRACKING.md`             |
| [பயன்பாடு, ஒதுக்கீடு மற்றும் செலவினம்](docs/guides/USAGE_QUOTA_GUIDE.md)               | பயன்பாட்டு பகுப்பாய்வு, ஒதுக்கீட்டு அட்டைகள் மற்றும் ஒவ்வொரு விசைக்குமான வரம்புகள்                    | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [குழுச் செலவு மையங்கள்](../../guides/TEAM_COST_CENTERS.md)                          | பகிரப்பட்ட வரவு-செலவுத் திட்டங்களுடன் ஒரே பில்லிங் உரிமையாளரின் கீழ் விசைகளைத் தொகுத்தல்             | `docs/guides/TEAM_COST_CENTERS.md`         |
| [விசை வார்ப்புருக்கள்](../../guides/KEY-TEMPLATES.md)                                | மீண்டும் பயன்படுத்தக்கூடிய, ரகசியமற்ற API விசை அமைப்புகளின் நிலைப்படங்கள்                          | `docs/guides/KEY-TEMPLATES.md`             |
| [தற்காலிகச் சேமிக்கப்பட்ட உள்ளீட்டுப் புகாரளிப்பு](../../ops/CACHED_INPUT_REPORTING.md)    | தற்காலிகச் சேமிப்பிலிருந்து வாசிக்கப்பட்ட டோக்கன்கள் பகுப்பாய்வில் எவ்வாறு காட்டப்படுகின்றன             | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [ஒதுக்கீட்டு தொலைஅளவியல்](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                         | வழங்குநர் ஒதுக்கீட்டு தொலைஅளவியல் மற்றும் கணக்கீடு                                               | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [இலவச அடுக்குகள் மற்றும் இலவச-டோக்கன் வரவு-செலவுத் திட்டம்](docs/reference/FREE_TIERS.md) | வெளியிடப்பட்ட ஒதுக்கீட்டைக் கொண்ட 34 தொகுப்புகள் மற்றும் இலவச அணுகலுடன் கூடிய பட்டியலின் 369 வரிசைகள் | `docs/reference/FREE_TIERS.md`             |
| [இலவச வழங்குநர் தரவரிசைகள்](docs/guides/FREE_PROVIDER_RANKINGS.md)                  | இலவச வழங்குநர்களுக்கான Arena ELO தரவரிசைகள் மற்றும் உண்மையான போக்குவரத்து நம்பகத்தன்மை             | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [கண்காணிப்பு மற்றும் பார்வைத்திறன்](docs/ops/MONITORING_GUIDE.md)                       | ஆரோக்கிய முனைப்புள்ளிகள், அளவீடுகள் மற்றும் பதிவுகள்                                            | `docs/ops/MONITORING_GUIDE.md`             |
| [கண்காணிப்பு மற்றும் செலவுகள் வழிசெலுத்தல்](docs/architecture/MONITORING_SECTIONS.md)   | கண்காணிப்பு மற்றும் செலவுப் பக்கங்களின் கட்டமைப்பு                                               | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### நீங்கள் குறிப்பிட்ட வழங்குநரை இணைக்கிறீர்கள் என்றால்

சிறப்பு அமைப்பு தேவைப்படும் வழங்குநர்களுக்கான வழங்குநர் பட்டியல் மற்றும் வழிகாட்டிகள். பொருள்: **வழங்குநர்கள்**.

| <img width="2000" height="0" alt=""> ஆவணம்                                        | இது பதிலளிப்பது                                                             | கோப்பு                                              |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------- |
| [வழங்குநர் குறிப்பு](docs/reference/PROVIDER_REFERENCE.md)                          | பதிவுசெய்யப்பட்ட ஒவ்வொரு வழங்குநரின் உருவாக்கப்பட்ட பட்டியல்                          | `docs/reference/PROVIDER_REFERENCE.md`             |
| [நீக்கப்பட்ட வழங்குநர்கள்](docs/reference/REMOVED_PROVIDERS.md)                         | அவற்றின் இயக்குநரின் கோரிக்கையின் பேரில் நீக்கப்பட்ட வழங்குநர்கள்                        | `docs/reference/REMOVED_PROVIDERS.md`              |
| [வழங்குநர் Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)            | JSON-க்கு பாதுகாப்பான வழங்குநர் திறன் manifest                                  | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Claude Code கணக்கின் மூலம் Claude மாதிரிகளை வழங்குதல்                           | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | `claude setup-token` token மூலம் இணைத்தல்                                     | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | அங்கீகரிக்கப்பட்ட claude.ai அமர்வின் மூலம் OpenAI-வடிவக் கோரிக்கைகள்                  | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | Codex Responses திருப்பங்களை ChatGPT Web வழியாக இணைத்தல்                       | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web persistent CDP profile](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | நிலையான Chrome DevTools சுயவிவரத்தை மீண்டும் பயன்படுத்துதல்                       | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | OmniRoute மூலம் OpenAI Codex-ஐ பயன்படுத்துவதற்கான இரண்டு வழிகள்                  | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | பரிசோதனை Copilot வழங்குநரும் அதன் கொள்கை வரம்புகளும்                             | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilot மூலம் OpenAI-வடிவக் கோரிக்கைகள்                          | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key and CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)               | IDE அமர்வின்றி Cursor-ஐ OmniRoute-க்குப் பின்னால் வைத்தல்                          | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                              | OmniRoute ஒரு container-ல் இயங்கும்போது Cursor வழங்குநர் அமைப்பு                 | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image generation](docs/providers/CURSOR_IMAGE.md)                        | `/v1/images/generations` இல் Cursor திட்டப் படங்கள்                             | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                    | OmniRoute ஒரு container-ல் இயங்கும்போது Zed கணக்கு இறக்குமதி                    | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                  | Google One AI (Antigravity) கணக்குகளை இணைத்தல்                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro setup](docs/guides/KIRO_SETUP.md)                                          | Kiro (AWS-இல் வழங்கப்படும் coding assistant) கணக்குகளைச் சேர்த்தல்                  | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouter Anthropic-உடன் இணக்கமான relay-ஐ அமைத்தல்                           | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba and Qwen families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba மற்றும் Qwen வழங்குநர் குடும்பங்கள் எவ்வாறு பிரிக்கப்பட்டுள்ளன                 | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | ChatPlayground-ன் Azure, LMSYS மற்றும் Perplexity endpoints வழியாக வழிமாற்றுதல் | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | வெளிப்புறமாக வழங்கப்படும் OpenAI-உடன் இணக்கமான gateway                           | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | நிர்வகிக்கப்படும் MiniMax சந்தா gateway வழியாக chat-ஐ வழிமாற்றுதல்                | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate and Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                | Free-LLM directory-யிலிருந்து சேர்க்கப்பட்ட chat வழங்குநர்கள்                      | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth media](../../providers/grok-cli-media.md)                      | Grok Build இணைப்பு மூலம் படங்கள், video மற்றும் speech                           | `docs/providers/grok-cli-media.md`                 |
| [Grok image generation](../../guides/GROK_IMAGES.md)                             | `/v1/images/generations` இல் Grok படங்கள்                                     | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode image input](../../ops/ZCODE_IMAGES.md)                                   | ZCode executor-க்கான நேட்டிவ் படத் தொகுதிகள்                                    | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | OmniRoute-ன் Anthropic endpoint மூலம் உண்மையான Claude Code runtime-ஐ இயக்கவும்  | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                              | விருப்பத்துடன் பயன்படுத்தக்கூடிய fal multimodal model APIs                       | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                          | OpenAI வடிவத்தில் பேசாத JSON endpoints-ஐ இணைக்கவும்                            | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)                | ஒரே கோப்பிலிருந்து பல API-key இணைப்புகளை உருவாக்கவும்                           | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)         | web-provider sessions-ஐ ஒத்திசைவில் வைத்திருக்கவும்                             | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)         | session cookies-ஐ ஒத்திசைக்கும் Chrome extension மற்றும் loopback bridge        | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                      | model-ஐ சேர்ப்பதற்கு முன் `omniroute models test-add` ஐ இயக்கவும்                | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### நீங்கள் tokens-ஐ சேமிக்க அல்லது context-ஐ சேர்க்க விரும்பினால்

Prompt compression engines, context sources மற்றும் persistent memory. தலைப்பு: **Compression, context and memory**.

| <img width="2000" height="0" alt=""> ஆவணம்                                    | இது எதற்குப் பதிலளிக்கிறது                                                 | கோப்பு                                            |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | Modes, triggers மற்றும் proactive compression pipeline                    | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | Engine contracts, stacked pipelines மற்றும் dashboard/API/MCP surfaces    | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | Command-output compression, filters மற்றும் raw-output recovery           | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Caveman மற்றும் RTK-க்கான JSON rule-pack schemas                           | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Language detection மற்றும் Caveman rule-pack authoring                    | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | Pipeline-க்கு உங்கள் சொந்த engine அல்லது step-ஐச் சேர்க்கவும்                    | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | Anthropic-க்கு ஒப்படைக்கப்பட்ட Claude-only context management                | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | FTS5 மற்றும் vectors உடன் persistent conversational memory                 | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | அங்கீகரிக்கப்பட்ட ஒரு directory-யிலுள்ள text files-ஐ context ஆக வெளிப்படுத்தவும் | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | Notion workspace-ஐ context source ஆகப் பயன்படுத்தவும்                       | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Obsidian vault-ஐ context source ஆகப் பயன்படுத்தவும்                         | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### நீங்கள் coding tool அல்லது omniroute CLI-ஐப் பயன்படுத்தினால்

Coding CLIs மற்றும் editors-ஐ configure செய்து, `omniroute` command-ஐப் பயன்படுத்தவும். தலைப்பு: **CLI tools and coding agents**.

| <img width="2000" height="0" alt=""> ஆவணம்                                      | இது எதற்குப் பதிலளிக்கிறது                                             | கோப்பு                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------- | --------------------------------------------- |
| [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)                            | ஒவ்வொரு ஆதரிக்கப்படும் கருவிக்கும் `setup-*`, `configure` மற்றும் `run`     | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools reference](docs/reference/CLI-TOOLS.md)                             | coding CLI-கள் மற்றும் editors-க்கான ஒவ்வொரு கருவியின் setup குறிப்புகள்    | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code configuration](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Claude Code-ஐ உள்ளூர் அல்லது தொலைநிலை OmniRoute-க்கு சுட்டிக்காட்டுவது     | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI configuration](docs/guides/CODEX-CLI-CONFIGURATION.md)              | OmniRoute-ஐ backend ஆகப் பயன்படுத்தி Codex CLI-ஐப் பயன்படுத்துவது         | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integration](docs/frameworks/OPENCODE.md)                            | OpenCode, OmniRoute-ன் catalog-ஐ எவ்வாறு படிக்கிறது                    | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 plugin](docs/guides/OPENCODE-V2-PLUGIN.md)                        | `@omniroute/opencode-plugin-v2`-ஐ நிறுவி configure செய்வது           | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 package](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 plugin-க்கான package README                              | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin package](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 plugin-க்கான package README                              | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider package](../../../@omniroute/opencode-provider/README.md)   | OpenCode-க்கான மரபுவழி config generator                              | `@omniroute/opencode-provider/README.md`      |
| [OpenCode session identity](../../reference/OPENCODE-SESSION-IDENTITY.md)      | OpenCode உரையாடல் ids-ஐ turns-க்கு இடையில் எவ்வாறு வைத்திருக்கிறது        | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | VS Code-ன் native Copilot Chat picker-ல் உள்ள OmniRoute models         | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                 | CLI-க்கான copy-only dashboard companion                              | `docs/guides/CLI-COMPANION.md`                |
| [CLI model catalog](../../guides/CLI-MANUAL-MODELS.md)                         | catalog-ஐப் படித்து, CLI-யிலிருந்து manual model metadata-ஐ நிர்வகிப்பது | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI launch contracts](docs/guides/CLI-LAUNCH-CONTRACTS.md)                    | CLI ids, launch மற்றும் configuration-க்கான பகிரப்பட்ட manifest          | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI smoke tests](../../guides/CLI-SMOKE-TESTS.md)                             | நிறுவப்பட்ட coding CLI-களுக்கான தனிமைப்படுத்தப்பட்ட harness                | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI configuration previews](../../security/CLI-CONFIGURATION.md)              | config previews மற்றும் writes எவ்வாறு authorized செய்யப்படுகின்றன        | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID token](docs/security/CLI_TOKEN.md)                             | CLI commands, உள்ளூர் management API-க்கு எவ்வாறு authenticate செய்கின்றன | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### நீங்கள் API-ஐ அடிப்படையாகக் கொண்டு உருவாக்குகிறீர்கள் என்றால்

HTTP API, OpenAPI, MCP, A2A, ACP மற்றும் cloud agents. தலைப்பு: **APIs மற்றும் agent protocols**.

| <img width="2000" height="0" alt=""> ஆவணம்                                        | இது பதிலளிக்கும் கேள்வி                                              | கோப்பு                                      |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------ |
| [API குறிப்பு](docs/reference/API_REFERENCE.md)                                   | பொது `/v1` மேற்பரப்பு மற்றும் அதிகம் பயன்படுத்தப்படும் மேலாண்மை endpoint-கள் | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI விவரக்குறிப்பு](../../openapi.yaml)                                       | இயந்திரம் படிக்கக்கூடிய OpenAPI 3.1 விவரக்குறிப்பு                      | `docs/openapi.yaml`                        |
| [OpenAI இணக்கத்தன்மை](../../reference/OPENAI_COMPATIBILITY.md)                      | `/v1` இல் உள்ள OpenAI வடிவிலான client API                           | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings இயக்கக் கையேடு](docs/reference/EMBEDDINGS.md)                          | `POST /v1/embeddings` க்கான ஆபரேட்டர் குறிப்புகள்                      | `docs/reference/EMBEDDINGS.md`             |
| [விரைவுத் தொடக்கக் குறியீட்டு எடுத்துக்காட்டுகள்](../../../examples/quickstart/README.md) | நகலெடுத்து ஒட்டக்கூடிய Python, Node.js, PHP மற்றும் cURL scripts       | `examples/quickstart/README.md`            |
| [Relay backend உத்தி](docs/reference/RELAY_BACKEND_STRATEGY.md)                   | `/api/v1/relay/chat/completions` க்கான மூன்று relay முறைகள்          | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay சிக்கல் தீர்வு](docs/reference/RELAY_TROUBLESHOOTING.md)                      | Vercel, Deno மற்றும் Cloudflare relay சிக்கல்கள்                       | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server வழிகாட்டி](docs/frameworks/MCP-SERVER.md)                             | நிறுவல், transports மற்றும் 129 கருவிகளுக்கான குறிப்பு                 | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](../../../open-sse/mcp-server/README.md)                      | MCP கருவிகள், IDE கட்டமைப்புகள், Python/TS/Go கிளையண்டுகள்              | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                           | ஆவணத்தை Markdown ஆக மாற்றும் MCP server ஒருங்கிணைப்பு                  | `docs/integrations/MARKITDOWN_MCP.md`      |
| [ஒருங்கிணைப்புகளின் அட்டவணை](../../integrations/README.md)                           | OmniRoute உடன் ஒருங்கிணையும் வெளிப்புற சேவைகள் மற்றும் கருவிகள்           | `docs/integrations/README.md`              |
| [A2A Server வழிகாட்டி](docs/frameworks/A2A-SERVER.md)                             | agent card, பணிகள், திறன்கள் மற்றும் streaming                         | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                              | JSON-RPC 2.0 protocol, திறன்கள் மற்றும் பணி மேலாண்மை                   | `src/lib/a2a/README.md`                    |
| [Agent Protocols வழிகாட்டி](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)             | A2A, ACP அல்லது cloud agents-ஐ எப்போது பயன்படுத்த வேண்டும்              | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                    | Agent Client Protocol registry மற்றும் CLI launchers                | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                                   | Codex Cloud, Cursor, Devin மற்றும் Jules-ஐ ஒருங்கிணைத்தல்              | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                    | IDE agent HTTPS traffic-ஐ OmniRoute வழியாக மறுவழிமாற்றுதல்          | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### நீங்கள் OmniRoute-ஐ விரிவுபடுத்த அல்லது அதன் traffic-ஐ கண்காணிக்க விரும்பினால்

Plugins, skills, embedded services, webhooks, exports மற்றும் studios. தலைப்பு: **விரிவுபடுத்துதல் மற்றும் கண்காணித்தல்**.

| <img width="2000" height="0" alt=""> ஆவணம்                               | இது பதிலளிக்கும் கேள்வி                                            | கோப்பு                                    |
| ----------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)             | தன்னிறைவான server plugins மற்றும் அவற்றை நிறுவும் முறை               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                         | `omniroute` CLI-ஐ `omniroute-cmd-*` plugins மூலம் விரிவாக்குதல்    | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | Plugin API குறிப்பு                                              | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plugin example](../../../examples/plugins/langfuse/README.md) | ஒவ்வொரு routed completion-க்கும் Langfuse traces-ஐ வெளியிடுதல்      | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                           | models மற்றும் operators-க்கான மறுபயன்படுத்தக்கூடிய திறன்கள்            | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)                 | OmniRoute-ஐப் பயன்படுத்த agents-க்குக் கற்பிக்கும் SKILL.md கோப்புகள்     | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)               | OmniRoute நிறுவி கண்காணிக்கும் sidecar tools                       | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)                 | native, Bifrost, CLIProxy மற்றும் பிற backends-க்கான ஒப்பந்தம்        | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | platform events மீதான HTTP webhooks                              | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                             | call logs-ஐ analytics stores-க்கு தொடர்ச்சியாக export செய்தல்        | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | routing மற்றும் model quality-ஐ benchmark செய்தல்                   | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)               | LLM-aware HTTPS traffic debugger                                | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | dashboard playground                                            | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | web search மற்றும் fetch providers அனைத்தும் ஒரே studio-வில்         | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | விருப்பத்திற்கேற்ப பயன்படுத்தக்கூடிய signed free-model catalog overlay | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                         | உள்ளக XP, streaks மற்றும் leaderboards                             | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### upstream traffic-ஐ proxies வழியாக route செய்தால்

Outbound proxies, proxy pools மற்றும் egress controls. தலைப்பு: **Proxies மற்றும் network**.

| <img width="2000" height="0" alt=""> ஆவணம்                            | இது பதிலளிக்கும் கேள்வி                                       | கோப்பு                                |
| -------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | upstream traffic-க்கான HTTP, HTTPS மற்றும் SOCKS5 proxies     | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | ஒரே நேரத்தில் பல named proxies-ஐ paste செய்தல்                 | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | ஒவ்வொரு proxy-க்குமான upload மற்றும் download payload counters | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | subscription-இலிருந்து local core config-ஐ உருவாக்குதல்       | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | தேர்ந்தெடுக்கப்பட்ட free proxy pool மற்றும் அதன் API               | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | ஒவ்வொரு proxy-க்கும் IPv4 அல்லது IPv6-ஐ கட்டாயப்படுத்துதல்         | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### security-ஐ மதிப்பாய்வு செய்கிறீர்கள் என்றால்

Authentication, guardrails, hardening மற்றும் supply chain. தலைப்பு: **Security மற்றும் compliance**.

| <img width="2000" height="0" alt=""> ஆவணம்                              | இது பதிலளிக்கும் கேள்வி                                              | கோப்பு                                     |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------- |
| [பாதுகாப்புக் கொள்கை](SECURITY.md)                                        | பாதிப்புகளைப் புகாரளித்தல் மற்றும் ஆதரிக்கப்படும் பதிப்புகள்                 | `SECURITY.md`                             |
| [பாதுகாப்புத் தடுப்புகள்](docs/security/GUARDRAILS.md)                     | PII, prompt-injection மற்றும் modality பாதுகாப்புத் தடுப்புகள்          | `docs/security/GUARDRAILS.md`             |
| [Inference அங்கீகார நிலைப்பாடு](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` மற்றும் inference endpoints எவ்வாறு கட்டுப்படுத்தப்படுகின்றன | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [அங்கீகார வழிகாட்டி](docs/architecture/AUTHZ_GUIDE.md)                    | route-aware, fail-closed அங்கீகார pipeline                          | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Route guard அடுக்குகள்](docs/security/ROUTE_GUARD_TIERS.md)             | management routes-க்கான மூன்று பாதுகாப்பு அடுக்குகள்                   | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                            | client API-க்கான Microsoft Entra ID tokens                         | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                          | எந்த browser origins பதில்களைப் படிக்கலாம்                             | `docs/security/CORS.md`                   |
| [இணக்கத்தன்மை & தணிக்கை](docs/security/COMPLIANCE.md)                      | நிர்வாக மற்றும் provider செயல்களுக்கான தணிக்கைப் பதிவுகள்                 | `docs/security/COMPLIANCE.md`             |
| [Stealth வழிகாட்டி](docs/security/STEALTH_GUIDE.md)                     | TLS மற்றும் header fingerprint கையாளுதல்                             | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY decrypt](docs/security/MITM-TPROXY-DECRYPT.md)            | proxy அமைப்புகளைப் புறக்கணிக்கும் CLI-களுக்கான வெளிப்படையான capture      | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [தடை கண்டறிதல்](docs/security/BAN_DETECTION.md)                          | upstream பிழைகளிலிருந்து கணக்கு தடைகளை கண்டறிதல்                      | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                    | agentrouter upstream-இல் உள்ள keyword அடிப்படையிலான உள்ளடக்க வடிகட்டி   | `docs/security/AGENTROUTER_WAF.md`        |
| [பிழைத் தூய்மைப்படுத்தல்](docs/security/ERROR_SANITIZATION.md)              | stack traces பதில்களில் இடம்பெறாமல் வைத்தல்                             | `docs/security/ERROR_SANITIZATION.md`     |
| [பொது credentials](docs/security/PUBLIC_CREDS.md)                      | பொது upstream OAuth மதிப்புகள் எவ்வாறு உட்பொதிக்கப்படுகின்றன             | `docs/security/PUBLIC_CREDS.md`           |
| [Supply chain](docs/security/SUPPLY_CHAIN.md)                          | npm மற்றும் Docker-க்கான தோற்றச்சான்று மற்றும் ஒருமைப்பாட்டுத் தடைகள்         | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev கண்டறிதல்கள்](docs/security/SOCKET_DEV_FINDINGS.md)           | supply-chain கண்டறிதல்களுக்கான பராமரிப்பாளர் சான்றளிப்பு                 | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS பாதுகாப்பு அடிப்படை](../../security/LTS_SECURITY_BASELINE.md)       | v3.9.x LTS வரிசைக்கான பாதுகாப்புத் தயாரிப்பு                          | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### நீங்கள் code-ஐப் புரிந்துகொள்ள விரும்பினால்

கணினி எவ்வாறு அமைக்கப்பட்டுள்ளது, அதை எவ்வாறு மாற்றுவது. தலைப்பு: **கட்டமைப்பு மற்றும் உள் செயல்பாடுகள்**.

| <img width="2000" height="0" alt=""> ஆவணம்                                     | இது பதிலளிக்கும் கேள்வி                            | கோப்பு                                               |
| ----------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| [கட்டமைப்பு](docs/architecture/ARCHITECTURE.md)                                 | கணினி கட்டமைப்பு, data flow மற்றும் உள் செயல்பாடுகள்   | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase ஆவணப்படுத்தல்](docs/architecture/CODEBASE_DOCUMENTATION.md)            | repository-இல் உள்ளவற்றின் வழிகாட்டிச் சுற்றுப்பார்வை    | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository வரைபடம்](docs/architecture/REPOSITORY_MAP.md)                      | code-இன் ஒவ்வொரு பகுதியும் எங்கு உள்ளது              | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse கட்டமைப்பு](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                 | streaming engine workspace                      | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [மாற்றக் காட்சிநிலைகள்](../../architecture/MODIFICATION_SCENARIOS.md)             | பொதுவான மாற்றங்களுக்கான படிப்படியான செயல்முறைகள்      | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [வடிவமைப்பு அமைப்பு](docs/architecture/DESIGN_SYSTEM.md)                        | காட்சி அடையாளம் மற்றும் vendored UI kit             | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistence boundary ADR](docs/architecture/persistence-backend-boundary.md) | `src/lib/db/`-க்குப் பின்னால் pluggable persistence | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster முடிவுகள்](docs/architecture/cluster-decisions.md)                    | விருப்ப sidecar profiles-க்கான முன்மொழிவு          | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute மற்றும் மாற்றுகள்](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)       | பிற open-source routers-உடனான அம்ச ஒப்பீடு         | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [வரைபடங்கள்](../../diagrams/README.md)                                          | Mermaid sources மற்றும் ஏற்றுமதி செய்யப்பட்ட SVGs     | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### நீங்கள் பங்களிக்க விரும்பினால்

பணி project-இல் எவ்வாறு சேர்க்கப்படுகிறது, releases எவ்வாறு உருவாக்கப்படுகின்றன. தலைப்பு: **பங்களிப்பு, தரம் மற்றும் releases**.

| <img width="2000" height="0" alt=""> ஆவணம்                           | இது பதிலளிப்பது                                                      | கோப்பு                                            |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------ |
| [பங்களிப்பு](CONTRIBUTING.md)                                         | மேம்பாட்டு அமைப்பு மற்றும் வழிகாட்டுதல்கள்                                  | `CONTRIBUTING.md`                                |
| [நடத்தை விதிமுறை](CODE_OF_CONDUCT.md)                                | பங்களிப்பாளர் உடன்படிக்கை                                                | `CODE_OF_CONDUCT.md`                             |
| [மாற்றப் பதிவு](CHANGELOG.md)                                         | பதிப்பு வாரியான வெளியீட்டு வரலாறு                                      | `CHANGELOG.md`                                   |
| [செயல்திட்டப் பாதை](../../../ROADMAP.md)                               | v3.9.0 LTS மற்றும் அதற்கு அப்பாலான திட்டமிடப்பட்ட மைல்கற்கள்                  | `ROADMAP.md`                                     |
| [மேம்பாட்டாளர் சூழல்](docs/DEVELOPER-ENVIRONMENT.md)                    | மேம்பாட்டின்போது உள்ளூர் `.env` செயல்பாடு மற்றும் ரகசியங்கள்                  | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [பங்களிப்புக்கான தங்கப் பாதை](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)      | PR-க்கான மிகச்சிறிய நம்பகமான மேம்பாட்டு சுழற்சி                           | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [கிளை பிரித்தல் மற்றும் வெளியீட்டு மாதிரி](docs/ops/BRANCHING_MODEL.md)   | PR-கள் எங்கு இலக்கிடப்படுகின்றன, `main` மற்றும் குறிச்சொற்கள் எதைக் குறிக்கின்றன | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree தனிமைப்படுத்தல்](../../ops/WORKTREE_ISOLATION.md)            | ஒவ்வொரு பணிக்கும் ஒரு worktree மற்றும் கிளை                              | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [கடுமையான விதிகள்](../../ops/HARD_RULES_DETAIL.md)                   | திட்டத்தின் கடுமையான விதிகளின் முழு உரையும் காரண விளக்கமும்                | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main-க்கான கிளைப் பாதுகாப்பு](docs/ops/BRANCH_PROTECTION_MAIN.md)     | தேவையான பாதுகாப்பு அமைப்புகள்                                          | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                               | திட்டத்தின் சொந்த merge queue                                           | `docs/ops/OMNI_QUEUE.md`                         |
| [Merge train செயல்முறை வழிகாட்டி](docs/ops/MERGE_TRAIN.md)            | Merge queue மற்றும் கைமுறை merge-train செயல்முறை                       | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay ஒருங்கிணைப்பு queue](../../ops/RELAY_INTEGRATION_QUEUE.md)     | முன்கூட்டியே தொகுக்கப்பட்ட ஒருங்கிணைப்புகளுக்கான விருப்பத் தேர்வு queue விதி   | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [தர நுழைவாயில்கள்](docs/architecture/QUALITY_GATES.md)                | ஒவ்வொரு CI தர நுழைவாயிலும்                                            | `docs/architecture/QUALITY_GATES.md`             |
| [தர நுழைவாயில் செயல்முறை வழிகாட்டி](docs/ops/QUALITY_GATE_PLAYBOOK.md) | நுழைவாயில் அமைப்புக்கான மதிப்பீடு மற்றும் மறுஉருவாக்க வழிகாட்டி              | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [தரச் சான்று ஒப்பந்தம்](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | வெளியீட்டு ஏற்றுக்கொள்ளல் அறிக்கையின் பதிப்பிடப்பட்ட வடிவம்                     | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [கவரேஜ் திட்டம்](docs/ops/COVERAGE_PLAN.md)                            | சோதனைக் கவரேஜ் உத்தி                                                   | `docs/ops/COVERAGE_PLAN.md`                      |
| [Build எச்சரிக்கைகள்](../../ops/BUILD_WARNINGS.md)                     | எதிர்பார்க்கப்படும் build எச்சரிக்கைகள் மற்றும் Bun பிழைத்திருத்தம்              | `docs/ops/BUILD_WARNINGS.md`                     |
| [வெளியீட்டு சரிபார்ப்புப் பட்டியல்](docs/ops/RELEASE_CHECKLIST.md)         | வெளியீட்டுக்கு முந்தைய சரிபார்ப்பு படிகள்                                  | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                          | queue மற்றும் வெளியீட்டுக் கிளையை green நிலையில் வைத்திருத்தல்               | `docs/ops/RELEASE_GREEN.md`                      |
| [வெளியீட்டு உத்தி](../../ops/RELEASE_STRATEGY.md)                      | LTS rail, channel-கள் மற்றும் label-கள்                                 | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                     | v3.8.59 முடிவில் பராமரிப்பாளரின் முடிவுச் சரிபார்ப்புப் பட்டியல்             | `docs/ops/LTS_GO_NO_GO.md`                       |
| [செயல்திறன் அடிப்படை அளவுகோல்](../../ops/PERF_BASELINE.md)              | LTS rail-க்கான மீண்டும் உருவாக்கக்கூடிய செயல்திறன் அடிப்படை அளவுகோல்          | `docs/ops/PERF_BASELINE.md`                      |
| [Homologation தொகுப்பு](docs/ops/HOMOLOGATION.md)                    | உண்மையான சூழல் E2E சரிபார்ப்பு                                          | `docs/ops/HOMOLOGATION.md`                       |
| [Runner box செயல்பாடுகள்](docs/ops/RUNNER_BOX.md)                     | சுய-ஹோஸ்ட் செய்யப்பட்ட CI runner செயல்பாடுகள்                              | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### நீங்கள் asset குறிப்புகளைத் தேடுகிறீர்களானால்

`docs/`-ல் வைக்கப்பட்டுள்ள பட asset-கள் பற்றிய குறிப்புகள். பொருள்: **பணிப் பதிவுகள்**.

| ஆவணம்                                         | <img width="2000" height="0" alt=""> இது பதிலளிப்பது | கோப்பு                         |
| -------------------------------------------- | --------------------------------------------------- | ----------------------------- |
| [கொடி சின்னங்கள்](../../assets/flags/README.md) | மொழித் தேர்வி பயன்படுத்தும் நாட்டுக் கொடிகள்                | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# சிறந்த பங்களிப்பாளர்கள்

> OmniRoute ஒரு ஆர்வமிக்க திறந்த மூல சமூகத்தால் வடிவமைக்கப்படுகிறது. திட்டத்தின் தரம், நிலைத்தன்மை மற்றும் பரவலை நேரடியாகப் பாதிக்கும் சிறப்பான பங்களிப்புகளை இந்த நபர்கள் வழங்கியுள்ளனர். **நன்றி.**

<a id="external-contributors-by-merged-pull-requests"></a>

### இணைக்கப்பட்ட pull request-களின்படி வெளிப்புற பங்களிப்பாளர்கள்

<table>
  <tr><th align="center">தரவரிசை</th><th align="left">பங்களிப்பாளர்</th><th align="center">இணைக்கப்பட்ட PR-கள்</th><th align="right">~மாற்றப்பட்ட வரிகள்</th></tr>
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

<sub>2026-11-16 15:55:12 UTC அன்று <code>release/v3.8.54</code> இல் கணக்கெடுப்பு எடுக்கப்பட்டது; பின்னர் இணைக்கப்பட்டவற்றுக்காக 2026-11-17 00:12 UTC அன்று மீண்டும் சரிபார்க்கப்பட்டது. பக்கங்களாகப் பிரிக்கப்பட்ட GitHub GraphQL கணக்கெடுப்பில் 10,685 இணைக்கப்பட்ட PR-கள் உள்ளன: களஞ்சிய உரிமையாளர் செய்தவை 4,399, Dependabot செய்தவை 249, பிற bot/app-கள் செய்தவை 6, மேலும் <b>922 தனித்துவமான பங்களிப்பாளர்களிடமிருந்து 6,031 வெளிப்புற PR-கள்</b>. “மாற்றப்பட்ட வரிகள்” என்பது GitHub-இன் சேர்த்தல்கள் + நீக்கல்கள் ஆகும்; இந்த அட்டவணையில் கணக்கிடப்பட்ட ஒவ்வொரு PR-க்கும் 2026-11-17 அன்று வாசிக்கப்பட்டது. இதில் உருவாக்கப்பட்ட கோப்புகள், lockfile-கள், பட்டியல்கள், மொழிபெயர்ப்புகள் மற்றும் ஆவணங்கள் அடங்கும்; இது churn ஆகும், ஆசிரியர் எழுதிய LOC அல்ல. இந்த அட்டவணையில் உள்ள 2,716 PR-களில் 46, GitHub வேறுபாடுகள் 500,000 வரிகளுக்கு மேல் இருப்பதாகத் தெரிவிக்கின்றன (எடுத்துக்காட்டாக, ஒற்றை provider சேர்த்தலான #13399, 2,347 மாற்றப்பட்ட கோப்புகளைப் பட்டியலிடுகிறது); இதனால் மேலுள்ள பல மொத்தங்கள் அதிகரிக்கின்றன. சமநிலைகள் ஒன்றாகத் தரவரிசைப்படுத்தப்பட்டுள்ளன.</sub>

<a id="github-attributed-commits"></a>

### GitHub-ஆல் குறிப்பிடப்பட்ட commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub-க்கு உரிய 429 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub-க்கு உரிய 345 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub-க்கு உரிய 230 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 222 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 202 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 137 கமிட்கள்</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 128 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 117 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 108 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 75 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 70 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 69 கமிட்கள்</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 68 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 68 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 62 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 51 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 49 கமிட்கள்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub-க்கு உரிய 49 கமிட்கள்</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC அன்று மறுசரிபார்க்கப்பட்டது: <code>release/v3.8.54</code> இயல்புநிலை கிளைக்கான repository Contributors API அறிக்கையிட்ட GitHub-க்கு உரிய கமிட்கள். API 944 அடையாளங்களைத் திருப்பி அளித்தது (430 பயனர்கள், 2 போட்கள், 512 அநாமதேயர்கள்); இந்த அட்டவணையில் பராமரிப்பாளர், போட்கள் மற்றும் அநாமதேய அடையாளங்கள் விலக்கப்பட்டுள்ளன, மேலும் போட்டியில் சமநிலைகள் தக்கவைக்கப்பட்டுள்ளன. இது மேலே உள்ள இணைக்கப்பட்ட-PR தரவரிசையிலிருந்தும் கீழே உள்ள Git-மெட்டாடேட்டா கணக்கெடுப்பிலிருந்தும் வேறுபட்டது.</sub>

> 🙏 இந்தப் பங்களிப்பாளர்களின் அம்சங்கள், பிழைத்திருத்தங்கள் மற்றும் உள்கட்டமைப்பு மேம்பாடுகள், OmniRoute நம்பகமானதாகவும் பல அம்சங்களைக் கொண்டதாகவும் இருப்பதற்கான **முக்கிய அங்கமாகும்**. ஒவ்வொரு pull request-உம், ஒவ்வொரு சோதனை வழக்கும், ஒவ்வொரு i18n மொழிபெயர்ப்புக் கோப்பும் முக்கியமானவை. இவர்களைப் போன்றவர்களால்தான் திறந்த மூல மென்பொருள் உருவாக்கப்படுகிறது.

</div>

---

<br/>

<a id="sponsors"></a>

## ஆதரவாளர்கள்

<div align="center">

OmniRoute-ஐ தங்கள் சொந்தப் பணத்தில் ஆதரிக்கும் அனைவருக்கும் மனமார்ந்த நன்றி — ஒவ்வொரு பங்களிப்பும் இந்தத் திட்டத்தை இலவசமாகவும், சுயாதீனமாகவும், தொடர்ந்து முன்னேறவும் உதவுகிறது.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 செயலிலுள்ள மாதாந்திர ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 செயலிலுள்ள மாதாந்திர ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 செயலிலுள்ள ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 செயலிலுள்ள ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 முன்னாள் மாதாந்திர ஆதரவாளர்</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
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
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 முன்னாள் ஒருமுறை ஆதரவாளர்</sub>
    </td>
  </tr>
</table>

<sub>… மேலும் தனிப்பட்டவர்களாக இருக்க விரும்பும் பலரும் உள்ளனர் 💛</sub>

<sub>2026-11-17 அன்று GitHub Sponsors GraphQL API மூலம் மீண்டும் சரிபார்க்கப்பட்ட பொது GitHub Sponsors விவரம்: மொத்தம் 17 ஆதரவுகளில் 13 பொது ஆதரவுகள் (4 செயலிலுள்ளவை, 9 முன்னையவை). மேலே உள்ள செயலிலுள்ள குறிச்சொற்களை GitHub-இன் <code>isActive</code> நிலை தீர்மானிக்கிறது; முன்னைய பொது ஒருமுறை ஆதரவாளர்களுக்கு தொடர்ந்து நன்றி தெரிவிக்கப்படுகிறது, மேலும் தனிப்பட்ட ஆதரவாளர்களின் அடையாளம் வெளியிடப்படுவதில்லை. Ko-fi, Buy Me a Coffee, Liberapay, PIX மற்றும் கிரிப்டோ நன்கொடைகள் பொது ஆதரவாளர் பதிவு இல்லாததால் பட்டியலிடப்படவில்லை.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 ஆதரவாளராகுங்கள் →</a></b> — ஒவ்வொரு டாலரும் OmniRoute-ஐ இலவசமாகவும் சுயாதீனமாகவும் வைத்திருக்க உதவுகிறது.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ பங்களிப்பாளர்கள்

</div>

[![பங்களிப்பாளர்கள்](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17 அன்று <code>release/v3.8.54</code> கமிட் <code>a9539085bd</code> இல் தணிக்கை செய்யப்பட்டது (13,520 கமிட்கள், முழு வரலாறு): <b>1,317 இயல்பாக்கப்பட்ட மனித Git அடையாளங்கள்</b> — 943 கமிட் ஆசிரியர்களாக (பராமரிப்பாளர் உட்பட) தோன்றுகின்றனர், மேலும் 374 பேர் வெளிப்படையான <code>Co-authored-by</code> டிரெய்லர்களில் மட்டுமே உள்ளனர். இந்தக் கணக்கெடுப்பு <code>.mailmap</code>-ஐப் பயன்படுத்துகிறது, மின்னஞ்சல் முகவரிகளை எழுத்து உணர்வின்றி ஒப்பிடுகிறது, ஒரே கைப்பிடியைக் குறிக்கும் போது மட்டுமே எண் மற்றும் சாதாரண GitHub noreply முகவரிகளை இணைக்கிறது, 138 bot/agent/service/placeholder அடையாளங்களையும் மின்னஞ்சல் முகவரிகள் அல்லாத டிரெய்லர் மதிப்புகளையும் விலக்குகிறது, மேலும் காட்சி பெயர்கள் பொருந்துகின்றன என்பதற்காக மட்டும் சாதாரண மின்னஞ்சல் முகவரிகளை ஒன்றிணைக்காது. முந்தைய எண்ணிக்கை (<code>1c7135e0fb</code> இல் 1,074) அந்தக் கமிட்டின் 12,041 கமிட்களில் 7,972 மட்டுமே கொண்டிருந்த வரலாற்றில் அளக்கப்பட்டது; <code>1c7135e0fb</code>-ன் முழு வரலாற்றில் இந்த முறையை மீண்டும் செயல்படுத்தியதில் 1,235 கிடைக்கிறது. ஆகவே அதன்பிறகான அதிகரிப்பு புதிய பங்களிப்பாளர்களால் ஏற்பட்டது, தளர்வான முறையால் அல்ல. மேலுள்ள படம் GitHub Contributors API-யிலிருந்து (944 அடையாளங்கள்) உருவாக்கப்பட்டது; Git கணக்கெடுப்பை விட இதில் குறைவான முகங்களே காட்டப்படுகின்றன.</sub>

<a id="how-to-contribute"></a>

### எவ்வாறு பங்களிப்பது

1. களஞ்சியத்தை Fork செய்யவும்
2. **செயலில் உள்ள** `release/vX.Y.Z` முனையிலிருந்து branch உருவாக்கவும் (`main` இலிருந்து அல்ல) — [Branching & Release Model](docs/ops/BRANCHING_MODEL.md)-ஐப் பார்க்கவும்
3. உங்கள் feature branch-ஐ உருவாக்கவும் (`git checkout -b feat/amazing-feature`)
4. உங்கள் மாற்றங்களை commit செய்யவும் (`git commit -m 'feat: add amazing feature'`)
5. branch-க்கு push செய்யவும் (`git push origin feat/amazing-feature`)
6. **base = அந்த `release/vX.Y.Z` branch** என அமைத்து Pull Request-ஐத் திறக்கவும்

விரிவான வழிகாட்டுதல்களுக்கு [CONTRIBUTING.md](CONTRIBUTING.md)-ஐப் பார்க்கவும்.

<a id="releasing-a-new-version"></a>

### புதிய பதிப்பை வெளியிடுதல்

```bash
# வெளியீட்டை உருவாக்கவும் — npm publish தானாகவே நடைபெறும்
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## நட்சத்திரங்கள்

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="நட்சத்திர வரலாற்று விளக்கப்படம்" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## நன்றியறிதல்கள்

OmniRoute முன்னோடிகளின் தோள்களில் நிற்கிறது. இது முதலில் **[9router](https://github.com/decolua/9router)**-இன் fork ஆகவும், Go திட்டமான **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)**-இன் TypeScript port ஆகவும் தொடங்கியது — அதிலிருந்து, கீழே உள்ள ஒவ்வொரு subsystem-மும் முதலில் அந்தப் பாதையை அமைத்த open-source திட்டத்தால் ஈர்க்கப்பட்டது. ஒவ்வொன்றும் OmniRoute-இன் ஒரு குறிப்பிட்ட பகுதியை வடிவமைத்தது. அவர்கள் அனைவருக்கும் எங்களின் நன்றியிது. 🙏

> ⭐ நட்சத்திர எண்ணிக்கைகள் GitHub-இன் REST API மூலம் நவம்பர் 16, 2026 அன்று சரிபார்க்கப்பட்டவை — இந்தத் திட்டங்களுக்கு சென்று ஒரு நட்சத்திரம் வழங்குங்கள். எண்ணிக்கைகள் குறிப்பிடப்பட்ட தேதியிலான துல்லியமான snapshot ஆகும்; அவை இயல்பாகவே மாறும். அந்தத் தேதியில் GrokBridge HTTP 404-ஐத் திருப்பியது; அதன் attribution தக்கவைக்கப்பட்டுள்ளது.

<a id="lineage--gateway"></a>

### மரபுவழி & gateway

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஈர்த்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>இந்த fork கட்டமைக்கப்பட்ட அசல் திட்டம் — பல-மாதிரி APIகள் மற்றும் முழுமையான TypeScript மறுஎழுத்துடன் இங்கு விரிவுபடுத்தப்பட்டது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>இந்த JavaScript / TypeScript port-ஐ ஊக்குவித்த Go செயலாக்கம்.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>எங்களின் செலவுக் கண்காணிப்பு ஒத்திசைவுக்கு பொதுவான pricing dataset-ஐ வழங்கும் AI gateway; மேலும் அதன் provider-normalization மாதிரி எங்களின் routing-ஐ வழிநடத்தியது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Vendored ChatGPT Web → Codex Responses bridge-இல் ஏற்றுக்கொள்ளப்பட்ட MIT source; இதில் browser-session, response-framing, usage மற்றும் web-search adapters அடங்கும்.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Stream recovery, no-thinking aliases, fallback web search, sliding-window limits, log redaction மற்றும் வலுப்படுத்தப்பட்ட launcher flows ஆகியவற்றில் port செய்யப்பட்ட patterns.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer tool-choice, output-constraint மற்றும் tool-commit patterns, native Cursor executor-இல் ஏற்றுக்கொள்ளப்பட்டன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Codex OAuth reauthentication-இல் port செய்யப்பட்ட fresh-login மற்றும் refresh-token rotation patterns.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code-compatible transform defaults மற்றும் billing-header behavior, OmniRoute-இன் config-driven bridge-இல் பொதுமைப்படுத்தப்பட்டன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>அதன் Grok model mappings, fake-TypeError Statsig generator, request மற்றும் device defaults, மேலும் NDJSON response processor ஆகியவை OmniRoute-இன் Grok Web executor-இல் குறிப்பிடத்தக்க வகையில் ஏற்றுக்கொள்ளப்பட்டன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged-க்கு பின்னால் உள்ள முதன்மையான transitive code source; அதன் model, header, payload, Statsig மற்றும் processor implementations, Grok Web lineage-இல் தக்கவைக்கப்பட்டுள்ளன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>TQZHR மற்றும் grok2api-merged வழியாகக் கொண்டு செல்லப்பட்ட Grok payload மற்றும் device defaults, Statsig generator, மேலும் <code>result.response</code> processor ஆகியவற்றுக்கான அடிப்படை MIT source.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>அதன் proxy-pool layer-க்காக grok2api-merged மூலம் attribution செய்யப்பட்ட transitive source; OmniRoute அந்த lineage notice-ஐத் தக்கவைக்கிறது, ஆனால் அதன் bounded Grok Web executor-இல் proxy-pool port செய்ததாகக் கோரவில்லை.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>அதன் cookie-authenticated Grok proxy மற்றும் <code>result.response.token</code> streaming pattern, OmniRoute-இன் Grok Web transport-ஐ வழிநடத்தியது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>அதன் HTTP/browser upstream வடிவமைப்பு குறித்து அசல் Grok Web implementation ஆலோசிக்கப்பட்டது; அதன் direct HTTP path GrokProxy-இலிருந்து பெறப்பட்டது, எனவே தனித்த code port எதுவும் கோரப்படவில்லை.</td></tr>
</table>

### Context & token compression — engines

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>வைரலான "பல token-களை ஏன் பயன்படுத்த வேண்டும், சில token-களே போதுமானபோது" திட்டம் — இதன் caveman-பேச்சுத் தத்துவம் எங்களின் நிலையான சுருக்கப் பயன்முறைக்கும், 30+ நிரப்பு/செறிவூட்டல் விதிகளுக்கும் அடிப்படையாக உள்ளது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>உயர் செயல்திறன் கொண்ட command-output சுருக்கம் — எங்களின் RTK engine, JSON filter DSL, raw-output recovery மற்றும் அடுக்கப்பட்ட RTK → Caveman pipeline ஆகியவற்றுக்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>மீளமைக்கக்கூடிய context-compression (SmartCrusher) — எங்களின் <code>headroom</code> engine மற்றும் <code>ccr</code> retrieve-marker pattern-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Prompt-compression ஆய்வு (LLMLingua / LLMLingua-2) — எங்களின் asynchronous, code-safe, fail-open <code>llmlingua</code> engine-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>எங்களின் LLMLingua engine-க்கான worker-thread backend ஆகப் பயன்படுத்தப்படும் JS/ONNX port (MobileBERT / XLM-RoBERTa).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token compression — எங்களின் pt-BR language pack-ஐ இயக்குகிறது: Brazilian-Portuguese இலக்கணத்திற்கேற்ப pleonasm reduction மற்றும் filler removal ஆகியவை மேம்படுத்தப்பட்டுள்ளன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>வைரலான "lazy senior dev" YAGNI-coder திறன் — எங்களின் <b>less-code</b> Output Style-க்கு ஊக்கமளித்தது: Caveman-ன் சுருக்கமான உரைக்கு இணையான output-axis அணுகுமுறையாக, _உருவாக்கப்பட்ட_ code-ஐக் குறைக்கும் smallest-working-change steering.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>இதன் action-first, ADHD-friendly response style, ஐந்து மொழிகளில் OmniRoute-ன் சுருக்கமான output style-ஆக மாற்றியமைக்கப்பட்டது.</td></tr>
</table>

### Compact formats, token research & code-aware tooling

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — இதன் columnar, header-plus-rows model எங்களின் tabular compaction stage-ஐ வடிவமைத்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>இதன் compact graph format மற்றும் generic-profile design, OmniRoute-ன் tabular compaction மற்றும் Headroom codec format-க்கு வழிகாட்டின.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Headroom generic-profile codec ஆக நேரடியாக vendored செய்து விரிவாக்கப்பட்ட MIT TypeScript implementation.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite cache + per-session context-delta — எங்களின் <code>session-dedup</code> engine-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-output compaction + MCP profiles — எங்களின் compression bail-out discipline மற்றும் MCP tool-manifest reduction-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Content-aware, per-file-type output compression with failure-aware bail-out — எங்களின் per-type dispatch மற்றும் minimum-gain skip அணுகுமுறையைச் சரிபார்த்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Find the ghost tokens" — இதன் offload + recoverable-handle pattern, எங்களின் CCR offload சிந்தனைக்கு வழிகாட்டியது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>எங்களின் session-dedup design-க்கு வழிகாட்டிய session-graph + cross-turn line-dedup blueprint.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust columnar-JSON + content-addressed retrieve + cross-message dedup — எங்களின் <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> engine design மற்றும் cache-stable "compressed form is position-independent" invariant ஆகியவற்றைச் சரிபார்த்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP tool-schema/description compression — எங்களின் MCP tool-manifest cardinality reduction-க்கு வழிகாட்டியது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-style repo-map ranking — எங்களின் repo-map / retrieval-ranking ஆய்வுக்கு வழிகாட்டியது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP வழியாக declarative shell-output reduction — எங்களின் declarative bash-output compaction-ஐச் சரிபார்த்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API toolkit — string, template மற்றும் regex literals-ஐப் பாதுகாக்கும் parser-based comment removal-க்கு ஊக்கமளித்தது.</td></tr>
</table>

<a id="memory--rag"></a>

### நினைவகம் & RAG

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>உலகளாவிய நினைவக அடுக்கு — அதன் proxy-as-write/read-boundary மாதிரி எங்கள் நினைவகக் கட்டமைப்பை வடிவமைத்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>அடுக்குநிலை நினைவகத்துடன் கூடிய நிலைமையுள்ள முகவர்கள் — எங்கள் Context Control & Recovery (CCR) அடுக்குநிலை மாதிரிக்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>மீண்டும் மீண்டும் ஏற்படும் 16 RAG/LLM தோல்வி நிலைகளின் ProblemMap வகைப்பாடு — எங்கள் சிக்கல் தீர்வு வழிகாட்டியில் பயன்படுத்தப்படும் பகிரப்பட்ட சொல்வளம்.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### போக்குவரத்து ஆய்வு, MITM மற்றும் வெளிப்படையான proxy

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>coding-assistant ↔ LLM போக்குவரத்தின் MITM இடைமறிப்பு/பகுப்பாய்வு, ஆரம்ப Traffic Inspector தேவைகளைத் தீர்மானிக்க உதவியது. முன்பு பெறப்பட்ட நான்கு தொகுதிகள் — SSE merging, conversation normalization, secret masking மற்றும் header sanitization — பொது நெறிமுறைத் தரநிலைகளை அடிப்படையாகக் கொண்ட, சுயாதீனமான clean-room செயலாக்கங்களால் மாற்றப்பட்டுள்ளன. இரண்டு host-passthrough மேற்பரப்புகள் (<code>passthrough.ts</code> மற்றும் <code>_internal/bypass.cjs</code>) OmniRoute-ன் உள்சார் செயலாக்கங்களாகத் தனித்தனியாக வகைப்படுத்தப்பட்டுள்ளன; அந்த மாற்றத்தின் ஒரு பகுதியாக அவை மீண்டும் எழுதப்படவில்லை.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>ஒவ்வொரு செயல்முறைக்கும் வெளிப்படையான proxy routing — crash-safe MITM teardown, socket idle-timeouts, <code>/proc</code> process attribution மற்றும் TPROXY capture ஆகியவற்றுக்கு ஊக்கமளித்தது.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### மாதிரி தரவு, கண்காணிப்புத்திறன் மற்றும் UI

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI மாதிரிகளின் விவரக்குறிப்புகள், விலை நிர்ணயம் மற்றும் திறன்களுக்கான திறந்த தரவுத்தளம் — எங்கள் மாதிரி பட்டியலில் இயல்பாக ஒத்திசைக்கப்பட்டது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>எங்கள் நேரடி Compression Studio மற்றும் Combo/Routing Studio-வை இயக்கும் node-based graph library.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio-வின் நேரடி workflow-graph visualization, எங்கள் Studios-ன் நேரடி cascade view-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>அதன் trace → span → generation observability மாதிரி, எங்கள் Compression Studio waterfall-ஐ வடிவமைத்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio service-mesh observability — Routing/Combo Studio-வில் உள்ள எங்கள் circuit-breaker badges மற்றும் error-edge visuals-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>எங்கள் dashboard முழுவதும் provider icons-ஆகக் காட்டப்படும் AI/LLM brand logos.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README மொழித் தேர்வி பயன்படுத்தும் MIT-உரிமம் பெற்ற SVG கொடிகளை வழங்குகிறது.</td></tr>
</table>

<a id="security"></a>

### பாதுகாப்பு

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>இயல்புநிலையாகப் பாதுகாப்பான libraries-ன் தொகுக்கப்பட்ட பட்டியல், எங்கள் பாதுகாப்புத் தேர்வுகளுக்கு வழிகாட்டுகிறது (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### துணை கருவிகள்

<table>
  <tr><th align="left">திட்டம்</th><th align="center">⭐</th><th align="left">இது OmniRoute-ஐ எவ்வாறு ஊக்கமளித்தது</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>request deduplication, emergency zero-cost fallback, pluggable Auto-Combo strategies மற்றும் multilingual intent classification ஆகியவற்றுக்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>அதன் account-aware model remapping, executable-path validation மற்றும் plan-label behavior, OmniRoute-ன் Antigravity runtime-ஐத் தீர்மானிக்க உதவின.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>அதன் சுருக்கமான quota-reset countdown format, OmniRoute-ல் தொடர்புடைய provider-limit display-க்கு ஊக்கமளித்தது.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>அதன் ACP integrations, நிறுவப்பட்ட CLI agents-ஐ OmniRoute தானாகக் கண்டறிவதற்கு ஊக்கமளித்தன.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build quota surface-ஐ அடையாளம் கண்டது; பின்னர் OmniRoute live wire format-ஐ சுயாதீனமாகச் சரிபார்த்து திருத்தியது.</td></tr>
</table>

<a id="license"></a>

## உரிமம்

MIT உரிமம் - விவரங்களுக்கு [LICENSE](../../../LICENSE)-ஐப் பார்க்கவும்.

---

<div align="center">

**[⬆ மேலே திரும்புக](#omniroute--the-free-ai-gateway)** · திறந்த மூல AI சமூகத்திற்காக ❤️ உடன் உருவாக்கப்பட்டது.

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> உருவாக்கியது · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT License · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- சமூகத்திற்கான GitHub Discussions இயக்கப்பட்டுள்ளது; கேள்வி-பதில்களுக்கு -->

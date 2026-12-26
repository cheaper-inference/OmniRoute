# README (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — મફત AI ગેટવે

**[Diego Souza](https://github.com/diegosouzapw) દ્વારા બનાવાયેલ**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — કોડિંગ ક્યારેય બંધ ન કરો. દરેક AI ટૂલ → 541 પ્રદાતાઓ — જેમાંથી 140+ પાસે મફત ઓફર છે — એક endpoint મારફતે. Claude Code, Codex, Cursor, Cline, Copilot અને Antigravity ને auto-fallback સાથે મફત Claude / GPT / Gemini માં જોડો. RTK + Caveman stacked compression 15–95% tokens (~89% સરેરાશ) બચાવે છે — મર્યાદાઓ ક્યારેય ન વટાવો. 541 AI પ્રદાતાઓ · 140+ પાસે મફત ઓફર · 22 routing strategies · શરૂ કરવા માટે $0. દર catalog row નો સરવાળો કરીને દર મહિને ~11.8B મફત tokens — સમાપ્ત થયેલી offers સહિત"/>

<br/>

**દર મહિને ~11.8B\* મફત tokens. 541 પ્રદાતાઓ, 78 પાસે મફત ઍક્સેસ. 311 અલગ મફત models.**

OmniRoute ડઝનેક AI પ્રદાતાઓના મફત tiers ને એક જ `/v1` API પાછળ ઉપલબ્ધ કરાવે છે, સાથે તમારી paid keys અને કોઈપણ custom OpenAI-compatible અથવા Anthropic endpoint પણ. તે દરેક request માટે એક route પસંદ કરે છે અને કોઈ provider તેની મર્યાદા સુધી પહોંચે ત્યારે આગલા provider પર જાય છે. તે દરેક quota ને track કરે છે, જેથી શું બાકી છે તે તમને ખબર રહે, અને prompt compression દરેક quota ને વધુ લાંબો સમય ચાલવા દે છે. આ બધું મફત અને open source છે.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute ડેશબોર્ડ" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute વિડિયો જુઓ" width="820"/>
</a>

[![npm સંસ્કરણ](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![દર મહિને npm ડાઉનલોડ્સ](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![નવીનતમ રિલીઝ](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![રિલીઝ એસેટ ડાઉનલોડ્સ](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![તારાઓ](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![લાઇસન્સ: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm સાથે OmniRoute ઇન્સ્ટોલ કરો"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker સાથે OmniRoute ચલાવો"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS માટે OmniRoute ડાઉનલોડ કરો"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows માટે OmniRoute ડાઉનલોડ કરો"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux માટે OmniRoute ડાઉનલોડ કરો"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## તૃતીય-પક્ષના મફત સ્તરોમાં દર મહિને ~11.8B\* મફત ટોકન્સ

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. દર મહિને ~11.8B મફત tokens, દરેક catalog row નો સરવાળો કરીને, સમાપ્ત થયેલી offers સહિત; દરેક shared quota ને એક જ વાર ગણતાં દર મહિને ~135M. એક વખતના signup credits સાથે તમારા પ્રથમ મહિને ~266M સુધી. પ્રકાશિત quota ધરાવતા 34 pools અને મફત ઍક્સેસ ધરાવતી 369 catalog rows એક endpoint પાછળ, catalog નું audit 2026-12-16 ના રોજ થયું. Bar બતાવે છે કે વાસ્તવિક આંકડો ક્યાંથી આવે છે, દરેક pool માટે એક segment. Signup credits અને token cap વગરના મફત providers અલગથી સૂચિબદ્ધ છે અને તેમાં ક્યારેય ઉમેરાતા નથી. /dashboard/free-tiers પર વપરાયેલા અને બાકી રહેલા tokens live જુઓ."/>

</div>

> **અહીં બધું મફત છે. Live catalog એક GitHub star માગે છે. અન્ય catalogs live data માટે વર્ષે US$ 19 થી lifetime access માટે US$ 49 સુધી ચાર્જ કરે છે.**
> <br/>
> <br/> **તમારા પોતાના provider accounts લાવો.** આ third-party free tiers છે, OmniRoute તરફથી મળતું token grant નથી. Sign up કરો, જ્યાં provider માગે ત્યાં credentials મેળવો અને જેનો ઉપયોગ કરી શકો તે connect કરો. દરેક provider પોતાની મર્યાદાઓ, ઉપલબ્ધતા અને terms નક્કી કરે છે.
> લાઇવ `/dashboard/free-tiers` પૃષ્ઠનો એનિમેટેડ સારાંશ. દરેક આંકડો કેવી રીતે ગણવામાં આવે છે: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Catalog નું છેલ્લું audit 2026-12-16 ના રોજ થયું. આ આંકડા બંને દિશામાં બદલાય છે. કોઈ provider free tier બંધ કરે અને વાસ્તવિક સંખ્યા ઘટે. નવો provider ઉમેરાય અને તે વધે. Catalog જે ગણતરી કરે છે તે જ અમે પ્રકાશિત કરીએ છીએ, ક્યારેય ઉપર તરફ round કરેલો best case નહીં.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67 ભાષાઓમાં</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="અંગ્રેજી (en)" title="અંગ્રેજી (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="પોર્ટુગીઝ — બ્રાઝિલ (pt-BR)" title="પોર્ટુગીઝ — બ્રાઝિલ (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="પોર્ટુગીઝ (pt)" title="પોર્ટુગીઝ (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="સ્પેનિશ (es)" title="સ્પેનિશ (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="ફ્રેન્ચ (fr)" title="ફ્રેન્ચ (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="ઇટાલિયન (it)" title="ઇટાલિયન (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="જર્મન (de)" title="જર્મન (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="ડચ (nl)" title="ડચ (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="રશિયન (ru)" title="રશિયન (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="યુક્રેનિયન (uk-UA)" title="યુક્રેનિયન (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="પોલિશ (pl)" title="પોલિશ (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="ચેક (cs)" title="ચેક (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="સ્લોવાક (sk)" title="સ્લોવાક (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="રોમાનિયન (ro)" title="રોમાનિયન (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="હંગેરિયન (hu)" title="હંગેરિયન (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="બલ્ગેરિયન (bg)" title="બલ્ગેરિયન (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="ડેનિશ (da)" title="ડેનિશ (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="ફિનિશ (fi)" title="ફિનિશ (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="નોર્વેજિયન (no)" title="નોર્વેજિયન (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="સ્વીડિશ (sv)" title="સ્વીડિશ (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="ચીની — સરળ (zh-CN)" title="ચીની — સરળ (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="ચીની — પરંપરાગત (zh-TW)" title="ચીની — પરંપરાગત (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="જાપાનીઝ (ja)" title="જાપાનીઝ (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="કોરિયન (ko)" title="કોરિયન (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="થાઈ (th)" title="થાઈ (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="વિયેતનામીસ (vi)" title="વિયેતનામીસ (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="ઇન્ડોનેશિયન (id)" title="ઇન્ડોનેશિયન (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="મલય (ms)" title="મલય (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="ફિલિપિનો (phi)" title="ફિલિપિનો (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="હિન્દી (hi)" title="હિન્દી (hi)"></a>
  <a href="README.md"><img src="../../assets/flags/in.svg" width="30" alt="ગુજરાતી (gu)" title="ગુજરાતી (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="મરાઠી (mr)" title="મરાઠી (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="તમિલ (ta)" title="તમિલ (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="તેલુગુ (te)" title="તેલુગુ (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="બંગાળી (bn)" title="બંગાળી (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="ઉર્દૂ (ur)" title="ઉર્દૂ (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="ફારસી (fa)" title="ફારસી (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="અરબી (ar)" title="અરબી (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="હીબ્રુ (he)" title="હીબ્રુ (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="ટર્કિશ (tr)" title="ટર્કિશ (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="અઝરબૈજાની (az)" title="અઝરબૈજાની (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="સ્વાહિલી (sw)" title="સ્વાહિલી (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="ગ્રીક (el)" title="ગ્રીક (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="ક્રોએશિયન (hr)" title="ક્રોએશિયન (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="સર્બિયન (sr)" title="સર્બિયન (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="લિથુઆનિયન (lt)" title="લિથુઆનિયન (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="એસ્ટોનિયન (et)" title="એસ્ટોનિયન (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="લાતવિયન (lv)" title="લાતવિયન (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="સ્લોવેનિયન (sl)" title="સ્લોવેનિયન (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="માલ્ટિઝ (mt)" title="માલ્ટિઝ (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="આઇરિશ (ga)" title="આઇરિશ (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="કન્નડ (kn)" title="કન્નડ (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="મલયાલમ (ml)" title="મલયાલમ (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ઓડિયા (or)" title="ઓડિયા (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="પંજાબી (pa)" title="પંજાબી (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="નેપાળી (ne)" title="નેપાળી (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="સિંહલા (si)" title="સિંહલા (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="બર્મીઝ (my)" title="બર્મીઝ (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="ખ્મેર (km)" title="ખ્મેર (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="હૌસા (ha)" title="હૌસા (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="યોરૂબા (yo)" title="યોરૂબા (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ઇગ્બો (ig)" title="ઇગ્બો (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="અમ્હારિક (am)" title="અમ્હારિક (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="ઉઝ્બેક (uz)" title="ઉઝ્બેક (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="જ્યોર્જિયન (ka)" title="જ્યોર્જિયન (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="આર્મેનિયન (hy)" title="આર્મેનિયન (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="બોસ્નિયન (bs)" title="બોસ્નિયન (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### સમુદાયમાં જોડાઓ

**👋 મેન્ટેનરને અનુસરો — નવા પ્રદાતાઓ, રિલીઝ અને ટિપ્સ સૌથી પહેલાં મેળવો:**

[![LinkedIn પર Diego ને અનુસરો](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![GitHub પર @diegosouzapw ને અનુસરો](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![વેબસાઇટ](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**પ્રશ્નો, પ્રદાતા સંબંધિત ટિપ્સ, રોડમૅપ અને સપોર્ટ → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Official Channel](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [પોર્ટલ](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![તારાઓ](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![સ્ટાર ઇતિહાસ રેન્ક](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub રેન્ક](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![ઓપન-સોર્સ LLM ગેટવેઝ](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute સ્ટાર રેન્કિંગ: GitHub સ્ટાર્સ અનુસાર ટોચના પાંચ ઓપન-સોર્સ LLM ગેટવેઝ, જેમાં માત્ર OmniRouteનું નામ દર્શાવવામાં આવ્યું છે. GitHub APIમાંથી દરરોજ અપડેટ થાય છે."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## ગેટવે સતત વિસ્તરી રહ્યું છે

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute release rail. Prepare window: v3.8.50 થી v3.8.53 (registry, decomposition, headless mode) અને v3.8.54 (release infrastructure, છેલ્લું prepare release). Validate window, સુધારાઓ પ્રથમ અને improvements હજુ પણ આવી રહ્યા છે: v3.8.55 characterization tests અને boundaries, v3.8.56 canary અને performance baseline, v3.8.57 security અને compliance sweep, v3.8.58 3.9.0 cut નું dry run, v3.8.59 final freeze અને GO/NO-GO. ત્યારબાદ v3.9.0 LTS: stable/v3 line, જ્યારે v4 develop પર ખુલશે. અહીં v3.8.60 નથી."/>

<p align="center"><b><a href="../../../ROADMAP.md">રોડમૅપ</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">રિલીઝ વ્યૂહરચના</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO ચેકલિસ્ટ</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS સપોર્ટ વિન્ડો</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## પ્રોવાઇડર ઇન્સ્ટોલ કરો, કનેક્ટ કરો અને પછી એક એન્ડપોઇન્ટ મારફતે રૂટ કરો

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute વાપરવા માટેના ચાર પગલાં. npm install -g omniroute વડે ઇન્સ્ટોલ કરો, omniroute ચલાવો, ડેશબોર્ડમાં પ્રોવાઇડરને કનેક્ટ કરો અને API કી બનાવો, પછી model auto સાથે http://localhost:20128/v1 ને કૉલ કરો."/>

```bash
# પ્રોવાઇડરને કનેક્ટ કર્યા પછી, Dashboard → API Keys માં તમારી OmniRoute કી બનાવો:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` માટે યોગ્ય રૂટ જરૂરી છે. નવા ઇન્સ્ટોલેશનમાં કોઈ યોગ્ય keyless લક્ષ્યો ન હોઈ શકે અને keyless પ્રોવાઇડર third-party ક્લાયન્ટ્સને નકારી શકે છે. `tos: avoid` તરીકે ચિહ્નિત પ્રોવાઇડર્સ, જેમાં Kiro પણ સામેલ છે, ડિફૉલ્ટ રૂપે સ્વચાલિત રૂટિંગમાંથી બાકાત રાખવામાં આવે છે; એકાઉન્ટ કનેક્ટ કરવાથી આ સેટિંગ બદલાતી નથી. પ્રોવાઇડર પસંદ કરતાં પહેલાં [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md) જુઓ.</sub>

<sub>**Python, Node.js, PHP અને cURL** માટે કૉપી-પેસ્ટ કરી શકાય તેવી ઝડપી શરૂઆતની સ્ક્રિપ્ટ્સ: [`examples/quickstart/`](../../../examples/quickstart/). પગલું-દર-પગલું સંસ્કરણ: [ઝડપી શરૂઆત](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# વચન

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="વચન — એક એન્ડપોઇન્ટ અને 541 પ્રોવાઇડર્સ. બીજું સ્વસ્થ લક્ષ્ય ઉપલબ્ધ હોય ત્યાં સુધી સ્વચાલિત ફૉલબૅક રૂટિંગ ચાલુ રાખે છે. છ આધારસ્તંભ: 541 પ્રોવાઇડર્સમાં સ્થિતિસ્થાપક ફૉલબૅક · યોગ્ય વર્કલોડ્સ પર 95% સુધીની ટોકન બચત · મફત ઑફર ધરાવતા 140+ પ્રોવાઇડર્સ અને 59 પુનરાવર્તિત/keyless મફત-કાયમ પ્રોવાઇડર્સ સાથે શરૂ કરવા માટે $0 · એક કૉન્ફિગ દ્વારા 39 CLI/agent ઇન્ટિગ્રેશન્સ · /v1 પર OpenAI, Claude, Gemini અને Responses API સુસંગતતા · સર્કિટ બ્રેકર્સ, TLS stealth, MCP 129 ટૂલ્સ, A2A, મેમરી, guardrails, evals અને 9,500+ ટ્રૅક કરેલી ટેસ્ટ ફાઇલોમાં 65,000+ સ્ટેટિક ટેસ્ટ ઘોષણાઓ સહિતના પ્રોડક્શન નિયંત્રણો."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# OmniRoute શા માટે?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="OmniRoute શા માટે — 10 ડેશબોર્ડ્સ, બંધ API કીઓ અને અણધાર્યા બિલ્સ સંભાળવાનું બંધ કરો. દૈનિક 10 સમસ્યાઓ અને તેમના ઉકેલો: વપરાયા વિના સમાપ્ત થતો ક્વોટા → સબ્સ્ક્રિપ્શન્સનો મહત્તમ ઉપયોગ; કોડિંગ દરમિયાન રેટ લિમિટ્સ → 4-સ્તરીય સ્વચાલિત ફૉલબૅક (Subscription → API → Cheap → Free); ટૂલ આઉટપુટ્સથી ટોકન્સનો વપરાશ → RTK + Caveman કમ્પ્રેશન (15–95%); મોંઘા APIs → પહેલાં ઓછી input-token કિંમતો અજમાવતું ખર્ચ-ઑપ્ટિમાઇઝ્ડ રૂટિંગ; દરેક ટૂલનું પોતાનું સેટઅપ → એક એન્ડપોઇન્ટ, એક ડેશબોર્ડ; AI અવરોધિત → 3-સ્તરીય પ્રૉક્સી + TLS stealth; બંધ કીઓ → 3-સ્તરીય સ્થિતિસ્થાપકતા (સર્કિટ બ્રેકર્સ, કી કૂલડાઉન, મોડેલ લોકઆઉટ); એક જ સબ્સ્ક્રિપ્શન શેર કરતી ટીમ → fair-share ક્વોટા ધરાવતા કી પૂલ્સ; કોઈની ક્લાઉડમાંથી પસાર થતા prompts → AES-256-GCM એન્ક્રિપ્ટેડ કીઓ સાથે local-first; ખર્ચની દૃશ્યતા નહીં → live analytics (વપરાશ, ક્વોટા, બચત, p95 લેટન્સી)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute વિનંતી પ્રવાહ: તમારું IDE અથવા CLI (Claude Code, Cursor, Cline…) એક સ્થાનિક એન્ડપોઇન્ટ (http://localhost:20128/v1) ને કૉલ કરે છે; OmniRoute Smart Router (RTK + Caveman કમ્પ્રેશન, 22 રૂટિંગ વ્યૂહરચનાઓ, સર્કિટ બ્રેકર્સ, TLS stealth, MCP, A2A, guardrails) 4 પ્રોવાઇડર ટિયર્સમાં ફૉલબૅક કરી શકે છે, જ્યાં સુધી યોગ્ય સ્વસ્થ લક્ષ્ય ઉપલબ્ધ રહે — ટિયર 1 Subscription, ટિયર 2 API Key, ટિયર 3 Cheap અને ટિયર 4 Free."/>

</div>

<br/>

## ઉપલબ્ધ

આ READMEનો દરેક વિભાગ, તમે શું કરવા માંગો છો તેના આધારે ગોઠવાયેલો છે.

| ધ્યેય                  | વિભાગો                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **શરૂઆત કરો**         | [ઇન્સ્ટોલ કરો, કનેક્ટ કરો, પ્રથમ વિનંતી](#install-connect-a-provider-then-route-through-one-endpoint) · [ઝડપી શરૂઆત](#quick-start) · [વધુ ઇન્સ્ટોલ પદ્ધતિઓ](#more-install-methods--docker-source-pnpm-arch) · [મફત-સ્તરનું ટોકન બજેટ](#free-tokens) · [ભાષાઓ](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **સમજો**             | [વચન](#the-promise) · [OmniRoute શા માટે?](#why-omniroute) · [OmniRouteને અલગ બનાવતી બાબતો](#what-sets-omniroute-apart) · [ગેટવે સતત વિકસતું રહે છે](#the-gateway-keeps-growing) · [નવું શું છે](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **રૂટ કરો**           | [કોમ્બોઝ](#combos-the-flagship) · [શૂન્ય-કન્ફિગરેશન `auto`](#zero-config-just-use-auto) · [22 રૂટિંગ વ્યૂહરચનાઓ](#routing-strategies) · [સ્થિતિસ્થાપકતા સ્તરો](#resilience-is-built-in-3-independent-layers) · [OmniRoute રડાર](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **પ્રદાતાઓ અને ટૂલ્સ**   | [AI પ્રદાતાઓ](#ai-providers) · [દરેક મુખ્ય લૅબ](#every-major-lab--through-one-endpoint) · [દરરોજ અથવા દર મહિને મફત](#free-every-day-or-month) · [ટ્રાયલ અને સાઇનઅપ ક્રેડિટ્સ](#trial-and-signup-credits) · [સુસંગત CLI અને કોડિંગ એજન્ટ્સ](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **તે ચલાવો**          | [OmniRoute ક્યાં ચાલે છે](#where-omniroute-runs) · [VS Code માટે OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS માટે OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [ખાનગી અને લોકલ-ફર્સ્ટ](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **CLI અને પ્રોટોકોલ્સ** | [સંપૂર્ણ CLI, MCP અને A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [રિમોટ મોડ](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [એજન્ટને કનેક્ટ કરો](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **ટોકન્સ બચાવો**      | [કમ્પ્રેશનનું અવલોકન](#save-1595-tokens--automatically) · [તે કેવી રીતે કાર્ય કરે છે](#how-it-works--pipeline-architecture--savings-math) · [13-એન્જિન સ્ટેક](#engine-stack) · [આઉટપુટ શૈલીઓ અને દરેક વિનંતી માટેનું નિયંત્રણ](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **જુઓ**               | [OmniRoute કાર્યરત](#omniroute-in-action) · [વિડિયો માર્ગદર્શિકાઓ](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **સંદર્ભ**             | [ટેક સ્ટેક](#tech-stack) · [દસ્તાવેજીકરણ](#documentation) · [નવા વપરાશકર્તાઓ](#if-you-are-new-to-omniroute) · [ઑપરેટર્સ](#if-you-are-deploying-or-operating-a-server) · [રાઉટિંગ દસ્તાવેજીકરણ](#if-you-want-to-control-how-requests-are-routed) · [ખર્ચ અને ક્વોટા](#if-you-want-to-track-spend-and-quota) · [પ્રોવાઇડર માર્ગદર્શિકાઓ](#if-you-are-connecting-a-specific-provider) · [ટોકન્સ અને સંદર્ભ](#if-you-want-to-save-tokens-or-add-context) · [કોડિંગ ટૂલ્સ અને CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [એક્સ્ટેન્શન્સ અને ટ્રાફિક](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [અપસ્ટ્રીમ પ્રોક્સીઓ](#if-you-route-upstream-traffic-through-proxies) · [સુરક્ષા સમીક્ષા](#if-you-are-reviewing-security) · [કોડ](#if-you-want-to-understand-the-code) · [યોગદાન](#if-you-want-to-contribute) · [એસેટ નોંધો](#if-you-are-looking-for-asset-notes) |
| **સમુદાય**            | [સમુદાય અને મદદ](#community--help) · [સમુદાયમાં જોડાઓ](#join-the-community) · [મુખ્ય યોગદાનકર્તાઓ](#top-contributors) · [મર્જ કરેલી pull requests મુજબ](#external-contributors-by-merged-pull-requests) · [GitHub-ને આભારી commits મુજબ](#github-attributed-commits) · [બધા યોગદાનકર્તાઓ](#1200-contributors) · [યોગદાન કેવી રીતે આપવું](#how-to-contribute) · [નવું સંસ્કરણ રિલીઝ કરવું](#releasing-a-new-version) · [સ્ટાર્સ](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **સપોર્ટ અને ક્રેડિટ્સ**  | [OmniRoute ને સપોર્ટ કરો](#support-omniroute) · [સ્પોન્સર્સ](#sponsors) · [ઓપન સોર્સ મિત્રો](#supported-by-our-open-source-friends) · [લાઇસન્સ](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **આભારવિદિઓ**        | [વિહંગાવલોકન](#acknowledgments) · [વંશાવળી અને ગેટવે](#lineage--gateway) · [કમ્પ્રેશન એન્જિનો](#context--token-compression--engines) · [કોમ્પેક્ટ ફોર્મેટ્સ અને કોડ-જાગૃત ટૂલિંગ](#compact-formats-token-research--code-aware-tooling) · [મેમરી અને RAG](#memory--rag) · [ટ્રાફિક નિરીક્ષણ અને MITM](#traffic-inspection-mitm--transparent-proxy) · [મોડેલ ડેટા, ઑબ્ઝર્વેબિલિટી અને UI](#model-data-observability--ui) · [સુરક્ષા](#security) · [પૂરક ટૂલ્સ](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                             |

<br/>

<a id="combos-the-flagship"></a>

## કોમ્બોઝ: મુખ્ય વિશેષતા

1. **`auto` થી શરૂઆત કરો.** તમારા OpenAI-compatible ક્લાયન્ટમાં મોડેલ સેટ કરો. OmniRoute જોડાયેલા પ્રોવાઇડર્સમાંથી વર્ચ્યુઅલ કોમ્બો બનાવે છે અને ઉમેદવારોને લાઇવ સ્કોર કરે છે.
2. **વધુ નિયંત્રણ માટે કોમ્બો સાચવો.** નામ, લક્ષ્ય સૂચિ અને વ્યૂહરચના પસંદ કરો, પછી તે નામનો ઉપયોગ મોડેલ તરીકે કરો. વ્યૂહરચના નક્કી કરે છે કે કયું લક્ષ્ય પ્રથમ અજમાવવું અને બાકીનાં કેવી રીતે અજમાવવા.

કોમ્બો મોડેલોમાં આપમેળે રૂટ કરે છે. ક્વોટા સમાપ્ત થાય, પ્રોવાઇડર નિષ્ફળ જાય અથવા મોડેલ લૉકઆઉટ થાય ત્યારે, તે આગળના પાત્ર અને સ્વસ્થ લક્ષ્યને અજમાવે છે.

<a id="zero-config-just-use-auto"></a>

### શૂન્ય-રૂપરેખાંકન: ફક્ત `auto` નો ઉપયોગ કરો

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

વેરિઅન્ટ્સ વજનમાં ફેરફાર કરે છે. છેલ્લે-જાણીતું-સફળ રૂટિંગ છેલ્લે સફળ થયેલા પ્રોવાઇડર સાથે રહે છે જ્યાં સુધી તે નિષ્ફળ ન જાય, પછી ફરી સ્કોર કરે છે. `auto/fast` અને `auto/cheap` પસંદગીઓ વ્યક્ત કરે છે, પરંતુ સૌથી ઝડપી અથવા સૌથી સસ્તા મોડેલની ખાતરી આપતા નથી.

| મોડેલ ID             | વર્તણૂક                                                                                                                                                                                                                                                           |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | સંતુલિત ડિફૉલ્ટ વજન.                                                                                                                                                                                                                                               |
| `auto/fast`         | ઓછી લેટન્સી અને પ્રોવાઇડરની સ્થિતિને પ્રાધાન્ય આપે છે.                                                                                                                                                                                                                    |
| `auto/cheap`        | કેટલોગની ઓછી કિંમતોને પ્રાધાન્ય આપે છે.                                                                                                                                                                                                                                |
| `auto/coding`       | કોડ જનરેશન માટે ગુણવત્તા-પ્રથમ વજન.                                                                                                                                                                                                                                  |
| `auto/smart`        | 10% અન્વેષણ સાથે ગુણવત્તા-પ્રથમ વજન (ડિફૉલ્ટ 5%).                                                                                                                                                                                                                      |
| `auto/lkgp`         | `auto` જેવા જ વજન સાથે સ્પષ્ટ છેલ્લે-જાણીતું-સફળ રૂટિંગ.                                                                                                                                                                                                                   |
| `auto/subscription` | ફક્ત લાઇવ-ચકાસાયેલ પ્લાન ક્વોટાનો ઉપયોગ કરે છે. કંઈ ઉપલબ્ધ ન હોય ત્યારે HTTP 503 પરત કરે છે અને બિલવાળા ફૉલબૅકને ટાળે છે.                                                                                                                                                        |
| `auto/thrifty`      | પ્લાન → કીલેસ → મફત → સસ્તું → પ્રીમિયમ. બિલવાળા મોડેલો સુધી પહોંચી શકે છે અને ક્વોટા તથા કૂલડાઉન મંજૂરી આપે ત્યારે પ્લાન પર પાછું ફરે છે.                                                                                                                                              |
| `auto/offline`      | ક્વોટા અને રેટ-લિમિટ હેડરૂમને પ્રાધાન્ય આપે છે. વિનંતીઓ હજુ પણ તમારા પ્રોવાઇડર્સને જ મોકલવામાં આવે છે.                                                                                                                                                                            |
| `auto/chaos`        | દરેક પ્રોવાઇડર માટે એક મોડેલ સમાંતર રીતે ચલાવે છે, ડિફૉલ્ટ રૂપે વધુમાં વધુ પાંચ અથવા ગોઠવેલ હોય ત્યારે દસ સુધી. દરેક મોડેલ માટે એક અપસ્ટ્રીમ કૉલ. ટોચના ક્રમનો જવાબ પરત કરે છે અથવા ટોચનું મોડેલ નિષ્ફળ જાય તો છેલ્લો સફળ પેનલ જવાબ પરત કરે છે. જજ સાથે જવાબોનું સંશ્લેષણ કરવા માટે `fusion` નો ઉપયોગ કરો. |

કૅટેગરી અને વૈકલ્પિક ટિયરનાં ઉદાહરણોમાં `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` અને `auto/vision` શામેલ છે. જો જોડાયેલા ઉમેદવારોમાંથી કોઈ મેળ ખાતો ન હોય, તો વિનંતી HTTP 503 પરત કરે છે અને પૂલ સંકુચિત રહે છે. [Auto-Combo માર્ગદર્શિકા](./docs/routing/AUTO-COMBO.md) · [સબ્સ્ક્રિપ્શન-પ્રથમ રૂટિંગ](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### અથવા પોતાનું બનાવો: 22 રૂટિંગ વ્યૂહરચનાઓ

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI 22માંથી 15 વ્યૂહરચનાઓ સ્વીકારે છે. ડૅશબોર્ડ અને combos API તમામ 22 સ્વીકારે છે.

| Strategy            | Behavior                                                                                                                                                                                                   |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16-ફેક્ટર Auto-Combo સ્કોરર વડે ઉમેદવારોને લાઇવ રેન્ક કરો.                                                                                                                                                         |
| `cache-optimized`   | પ્રોમ્પ્ટ પ્રીફિક્સ કૅશમાં રાખવાની સંભાવના ધરાવતા એકાઉન્ટને પ્રાધાન્ય આપો.                                                                                                                                             |
| `context-optimized` | પહેલા સૌથી મોટી જાણીતી કૉન્ટેક્સ્ટ વિન્ડો અજમાવો.                                                                                                                                                                |
| `context-relay`     | તમારો ક્રમ જાળવો અને એકાઉન્ટ બદલતી વખતે વાર્તાલાપનો સારાંશ મોકલો.                                                                                                                                                |
| `cost-optimized`    | કૅટલૉગના ઇનપુટ-ટોકન ભાવ મુજબ સૉર્ટ કરો, અજ્ઞાત મૂલ્યોને છેલ્લે રાખો. અંતિમ વિનંતીની કિંમત અલગ હોઈ શકે છે.                                                                                                                  |
| `expiry-first`      | સમાપ્ત થવાની સંભાવના ધરાવતો ક્વોટા ખર્ચો; રીસેટ સુધી બાકી રહેલા પ્રતિ કલાકના સૌથી વધુ ક્વોટાથી શરૂઆત કરો.                                                                                                             |
| `fill-first`        | પ્રથમ ઉપલબ્ધ લક્ષ્ય પર ત્યાં સુધી રહો જ્યાં સુધી તે સમાપ્ત ન થાય અથવા નિષ્ફળ ન જાય, પછી આગળ વધો.                                                                                                                        |
| `fusion`            | એક પેનલને સમાંતર રીતે ક્વેરી કરો અને એક જજ પાસેથી એક સંશ્લેષિત જવાબ મેળવો.                                                                                                                                             |
| `headroom`          | 5-કલાકની અને સાપ્તાહિક વિન્ડોમાં સૌથી વધુ મુક્ત ક્ષમતા પસંદ કરો.                                                                                                                                                    |
| `jev`               | તમારી રેન્ક કરેલી યાદીમાંની કઈ એન્ટ્રીઓ ચલાવવી તે TypeSafe Jev પસંદ કરે છે. દરેક વિનંતી સાથે એક અંશ મોકલવા અને પેઇડ TypeSafe કૉલ્સનો ઉપયોગ કરવા માટે `COMBO_JEV_STRATEGY_ENABLED` ચાલુ કરો. તે બંધ હોય ત્યારે તમારો ક્રમ લાગુ પડે છે. |
| `least-used`        | આ કૉમ્બોમાં સૌથી ઓછી નોંધાયેલી વિનંતીઓ ધરાવતું લક્ષ્ય પસંદ કરો.                                                                                                                                                      |
| `lkgp`              | છેલ્લે સફળ થયેલા પ્રોવાઇડરને પહેલા અજમાવો, અન્યથા તમારો ક્રમ જાળવો.                                                                                                                                                 |
| `p2c`               | બે લક્ષ્યોના નમૂના લો અને સફળતા દર તથા વિલંબના આધારે પસંદ કરો.                                                                                                                                                     |
| `pipeline`          | દરેક પગલાનું આઉટપુટ ક્રમમાં આવતા આગલા લક્ષ્યને આપો અને માત્ર અંતિમ જવાબ પરત કરો.                                                                                                                                       |
| `priority`          | તમારા ક્રમમાં લક્ષ્યો અજમાવો. સેશન સ્ટિકીનેસ તેને જાળવી રાખે છે.                                                                                                                                                      |
| `quota-weighted`    | સમાપ્ત થયેલા એકાઉન્ટ્સ છોડો અને બાકી રહેલા ક્વોટા તથા ઇન-ફ્લાઇટ લોડ અનુસાર પસંદગી કરો.                                                                                                                               |
| `random`            | દરેક વિનંતી માટે શફલ કરો. એ જ પ્રથમ લક્ષ્ય ફરી આવી શકે છે.                                                                                                                                                         |
| `reset-aware`       | સેશન અને સાપ્તાહિક વિન્ડોમાં બાકી રહેલા ક્વોટા તથા રીસેટ સુધીના સમયના આધારે સ્કોર કરો.                                                                                                                                |
| `reset-window`      | જે એકાઉન્ટની ક્વોટા વિન્ડો સૌથી વહેલી રીસેટ થાય તે અજમાવો.                                                                                                                                                        |
| `round-robin`       | ક્રમમાં ફેરબદલી કરો; ડિફૉલ્ટ તરીકે દરેક લક્ષ્ય માટે ત્રણ સફળતાઓ.                                                                                                                                                     |
| `strict-random`     | શફલ કરેલા ડેકમાંથી પસંદ કરો, જેથી પુનરાવર્તન પહેલાં દરેક લક્ષ્ય એક વાર આગેવાની કરે.                                                                                                                                      |
| `weighted`          | વજનના આધારે પ્રથમ લક્ષ્ય પસંદ કરો અને બાકીનાને ફૉલબૅક તરીકે રાખો. વિભાજન આંકડાકીય છે. કડક ફેરબદલી માટે `round-robin` વાપરો.                                                                                             |

ક્વોટા સ્ટ્રેટેજી પ્રોવાઇડર્સ જ્યાં માહિતી આપે છે ત્યાં લાઇવ ડેટાનો ઉપયોગ કરે છે, જેમાં 5-કલાકની અને સાપ્તાહિક સબ્સ્ક્રિપ્શન વિન્ડોનો સમાવેશ થાય છે. `fusion` અને `pipeline` દરેક વિનંતી દીઠ અનેક અપસ્ટ્રીમ કૉલ કરે છે.

16-ફેક્ટર સ્કોરર ક્વોટા, હેલ્થ, કિંમત, વિલંબ, કાર્ય-યોગ્યતા, સ્થિરતા, ટિયર પ્રાથમિકતા, ટિયર એફિનિટી, વિશિષ્ટતા મેળ, કૉન્ટેક્સ્ટ એફિનિટી, કૅશ એફિનિટી, સેશન ઉપલબ્ધતા, રીસેટ-વિન્ડો એફિનિટી, કનેક્શન ઘનતા, ગુણવત્તા અને વિશ્વસનીયતાનો ઉપયોગ કરે છે. પ્રોફાઇલ પ્રમાણે વજનો બદલાય છે. કૅશ એફિનિટી, રીસેટ-વિન્ડો એફિનિટી અને વિશ્વસનીયતાનું ડિફૉલ્ટ વજન શૂન્ય છે. [સ્કોરિંગ ફેક્ટર્સ](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="બધી 22 જાહેર OmniRoute કૉમ્બો રૂટિંગ સ્ટ્રેટેજી લક્ષ્યોને કેવી રીતે પસંદ કરે છે, ક્રમબદ્ધ કરે છે અથવા સાંકળે છે તે દર્શાવતું એનિમેટેડ ગ્રીડ."/>

`strategy: "auto"` ધરાવતા સાચવેલા કોમ્બોમાં, `config.routerStrategy` `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` અથવા `decision` પસંદ કરે છે. [ઑટો રાઉટર વ્યૂહરચનાઓ](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="ઉદાહરણરૂપ પસંદગીઓ અને ઉપનામો સાથે જૂથબદ્ધ આઠ ઑટો રાઉટર વ્યૂહરચનાઓ. જ્યારે તેમના નિર્ણાયક ઉપલબ્ધ ન હોય ત્યારે nadir અને decision rules પર પાછા ફરે છે."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### સ્થિતિસ્થાપકતા બિલ્ટ-ઇન છે: 3 સ્વતંત્ર સ્તરો

નિષ્ફળતાઓને ત્રણ સ્તરો પર સંભાળવામાં આવે છે, જેથી એક ખરાબ મૉડલ તેનું એકાઉન્ટ બંધ ન કરાવે અને એક ખરાબ એકાઉન્ટ તેના પ્રદાતાને બંધ ન કરાવે.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute સ્થિતિસ્થાપકતા: 3 સ્વતંત્ર સ્વ-સુધારણા સ્તરો, દરેક નિષ્ફળતા માટે યોગ્ય સ્તર. સ્તર 1, પ્રદાતા સર્કિટ બ્રેકર (આખો પ્રદાતા): ફક્ત 408/500/502/503/504 પર ટ્રિગર થાય છે, OAuth પ્રદાતાઓ માટે 8 નિષ્ફળતાઓ પછી અથવા API-key પ્રદાતાઓ માટે 12 નિષ્ફળતાઓ પછી ખુલે છે, 60s અથવા 30s પછી HALF-OPEN પ્રોબમાં રીસેટ થાય છે, આળસુ પુનઃપ્રાપ્તિ; જ્યારે OPEN હોય ત્યારે કોમ્બો આગલા પ્રદાતા પર ફરી રૂટ થાય છે. સ્તર 2, કનેક્શન કૂલડાઉન (એક કી અથવા એકાઉન્ટ): મૂળભૂત સમય OAuth માટે 5s અથવા API-key માટે 3s, એન્ટી-થન્ડરિંગ-હર્ડ ગાર્ડ સાથે ઘાતાંકીય બૅકઑફ, સફળતા ભૂલની સ્થિતિ સાફ કરે છે; એક કૂલિંગ કી છોડવામાં આવે છે જ્યારે સહયોગી કીઓ સેવા આપતી રહે છે. સ્તર 3, મૉડલ લૉકઆઉટ (એક મૉડલ): પ્રતિ-મૉડલ 429, 404 અથવા ઍક્સેસ અસ્વીકારથી ફક્ત તે મૉડલ લૉક થાય છે, આખું કનેક્શન ક્યારેય નહીં. ટર્મિનલ સ્થિતિઓ (બૅન્ડ, સમાપ્ત થયેલી, ક્રેડિટ ખૂટી ગયેલી) ઑપરેટરની રાહ જુએ છે; તે કૂલડાઉન નથી."/>

#### જો આખો પ્રદાતા બંધ હોય

**પ્રદાતા સર્કિટ બ્રેકર** 408, 500, 502, 503 અથવા 504 સ્ટેટસ સાથેની 8 (OAuth) અથવા 12 (API કી) નિષ્ફળતાઓ પછી ખુલે છે. તે ખુલ્લો હોય ત્યાં સુધી કોમ્બો તે પ્રદાતાને છોડે છે. 60 s અથવા 30 s પછી, એક પ્રોબ વિનંતી તે બંધ થાય કે નહીં તે નક્કી કરે છે.

#### જો એક કી અથવા એકાઉન્ટ રેટ-લિમિટેડ હોય

**કનેક્શન કૂલડાઉન** ફક્ત તે કનેક્શનને બાજુ પર મૂકે છે અને 5 s (OAuth) અથવા 3 s (API કી)થી ઘાતાંકીય બૅકઑફ શરૂ કરે છે. તે જ પ્રદાતા માટેની અન્ય કીઓ સેવા આપતી રહે છે.

#### જો એક મૉડલ અસ્વીકારવામાં આવે

**મૉડલ લૉકઆઉટ** પ્રતિ-મૉડલ 429, 404 અથવા ઍક્સેસ અસ્વીકાર પછી તે કનેક્શન પર ફક્ત તે મૉડલને અવરોધે છે. તે જ કનેક્શન પરનાં અન્ય મૉડલ સેવા આપતાં રહે છે.

બૅન્ડ, સમાપ્ત થયેલાં અને ક્રેડિટ વિનાનાં કનેક્શન ટર્મિનલ સ્થિતિઓ છે, કૂલડાઉન નહીં: તેમને ઠીક કરવા માટે તેઓ તમારી રાહ જુએ છે.

<sub>[ઑટો-કોમ્બો એન્જિન](docs/routing/AUTO-COMBO.md) · [સ્થિતિસ્થાપકતા માર્ગદર્શિકા](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute ને અલગ શું બનાવે છે

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRouteને અલગ શું બનાવે છે — 9router, OpenRouter, CLIProxyAPI અને LiteLLMની સરખામણીમાં 13 ક્ષમતાઓનું તારીખવાળું ફીચર સ્નૅપશૉટ. OmniRoute: 541 પ્રદાતાઓ, મફત ઑફર ધરાવતા 140થી વધુ પ્રદાતાઓ, 22 રૂટિંગ વ્યૂહરચનાઓ, 13-એન્જિન ટોકન કમ્પ્રેશન, 129 ટૂલ્સવાળો બિલ્ટ-ઇન MCP સર્વર, A2A એજન્ટ પ્રોટોકોલ, સતત મેમરી, ગાર્ડરેલ્સ, ક્લાઉડ એજન્ટ્સ, TLS ફિંગરપ્રિન્ટ સ્ટેલ્થ, Desktop/Termux/PWA અને 67 i18n UI લોકેલ. OmniRoute MIT-લાઇસન્સ ધરાવે છે અને તેને સ્વયં હોસ્ટ કરી શકાય છે. સ્પર્ધકોની ક્ષમતાઓ અને ગણતરીઓ બદલાઈ શકે છે; લિંક કરેલી પદ્ધતિ જુઓ."/>

<sub>📊 9router, OpenRouter, CLIProxyAPI અને LiteLLM સામેની સંપૂર્ણ પદ્ધતિ અને દરેક ફીચરની વિગત → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## અમારા ઓપન સોર્સ મિત્રો દ્વારા સમર્થિત

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — ઓપન ફ્રન્ટિયર ઇન્ટેલિજન્સ · 2.8T પેરામીટર્સ · 1M-ટોકન સંદર્ભ"/>
  </a>
</p>

> **ઓપન સોર્સ મિત્ર તરીકે જોડાવા માંગો છો?** આ એવી કંપનીઓ છે જે ઓપન સોર્સને સમર્થન આપે છે અને OmniRoute ને આગળ વધતું રાખવામાં મદદ કરે છે — અને તેઓ અમને આપેલા દરેક ટોકનનો ઉપયોગ ક્યાં થાય છે તે અમે જાહેરમાં જણાવીએ છીએ. સંપર્ક કરો: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="સ્થાપક ઓપન સોર્સ મિત્ર"/>
    </td>
    <td>
      આ પ્રોજેક્ટને સમર્થન આપવા બદલ અમારા સ્થાપક ઓપન સોર્સ મિત્ર <b>Kimi (Moonshot AI)</b> નો આભાર! Kimi એ ઓપન-વેઇટ K2 અને K3 મોડેલ પરિવારો પાછળની AI લેબ છે — <b>Kimi K3</b> 1M-ટોકન સંદર્ભ વિન્ડો, નેટિવ વિઝન અને બંધ-મોડેલની કિંમતોના એક અંશમાં ફ્રન્ટિયર-સ્તરનું કોડિંગ પ્રદાન કરે છે, અને Claude Code, Codex તથા OmniRoute દ્વારા પૂરા પાડવામાં આવતા દરેક કોડિંગ ટૂલ સાથે સીધું કાર્ય કરે છે.
      <br/><br/>
      <b>Kimiનું સમર્થન શું શક્ય બનાવે છે:</b> Kimiના API ક્રેડિટ્સ OmniRouteની AI-માન્યિત રિલીઝ પાઇપલાઇનને શક્તિ આપે છે — <i>Kimi K3 દ્વારા સંચાલિત મર્જ માન્યતા</i> તબક્કો, જે દરેક pull request રિલીઝ થાય તે પહેલાં તેની સમીક્ષા કરે છે — તેમજ દૈનિક ફીચર વિકાસને પણ. બંને માર્ગો પર પ્રથમ-શ્રેણીનું Kimi સમર્થન ઉપલબ્ધ છે: સીધું <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) અને <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code કોડિંગ પ્લાન</a> (OAuth અને API key). OmniRoute, Kimiના સમર્થન કાર્યક્રમમાં સામેલ થનારું પ્રથમ બ્રાઝિલિયન ઓપન-સોર્સ પ્રોજેક્ટ પણ છે. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% વધારાના ક્રેડિટ્સ સાથે Kimi API key મેળવો →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="ઓપન સોર્સ મિત્ર"/>
    </td>
    <td>
      આ પ્રોજેક્ટને સમર્થન આપવા બદલ OmniRouteના ઓપન સોર્સ મિત્ર <b>Cheaper Inference</b> નો આભાર! Cheaper Inference એ ખર્ચના આધારે ક્રમબદ્ધ gateway છે, જે 42 ફ્રન્ટિયર મોડેલ્સ — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok અને MiniMax — ને એક OpenAI-સુસંગત endpoint પાછળ ફરી વેચે છે અને દરેક વિનંતીને પાત્ર સૌથી સસ્તા પ્રોવાઇડર તરફ રૂટ કરે છે, જેમાં મોડેલ નિર્માતાની સૂચિ કિંમત કરતાં ક્યારેય વધુ ચાર્જ કરવામાં આવતો નથી.
      <br/><br/>
      <b>OmniRouteમાં પ્રથમ-શ્રેણીનું સમર્થન:</b> Chat Completions, નેટિવ <code>/v1/responses</code> endpoint, વિઝન, ટૂલ કૉલિંગ અને 3 ઇમેજ મોડેલ્સ (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code> તરીકે ઉપલબ્ધ). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API key મેળવો →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> સાથે ટૅગ કરેલી લિંક્સ પાર્ટનર લિંક્સ છે. તમારા માટે કોઈ વધારાના ખર્ચ વિના તે પ્રોજેક્ટને ભંડોળ પૂરું પાડે છે.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ એફિલિયેટ્સ પ્રમોશન</b> — અમે પ્રાયોજિત ન કરતા પ્રોવાઇડર્સ તરફથી મફત સાઇનઅપ કૂપન્સ (વિસ્તારવા માટે ક્લિક કરો)</sub></summary>

<sub><i>આ વિભાગ માત્ર રેફરલ/કૂપન કોડ્સ માટે છે. પ્રાયોજિત ભાગીદારીઓ ઉપરના <b>🤝 અમારા ઓપન સોર્સ મિત્રો દ્વારા સમર્થિત</b> વિભાગમાં છે. OmniRouteની અહીં સૂચિબદ્ધ પ્રોવાઇડર્સ સાથે કોઈ પ્રાયોજકતા અથવા ભાગીદારી નથી — આ જાહેર કૂપન્સ છે, જે કોઈપણ વ્યક્તિ ઉપયોગ કરી શકે છે.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — રેફરલ લિંક (અધિકૃત સાઇટ: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>દરરોજ $25 ચેક-ઇન ક્રેડિટ</b>, અને આમંત્રણ કોડ સાથે સાઇન અપ કરનારાઓને વધુ $50 મળે છે (2026-11-28ના રોજ ચકાસાયેલ; મફત સર્વર, વધુ latencyની અપેક્ષા રાખો — ઉત્પાદન માટે નહીં, પરીક્ષણ માટે શ્રેષ્ઠ). OmniRouteમાં <b>v3.8.50</b>થી પ્રથમ-શ્રેણીનું સમર્થન: Chat Completions, Anthropic-સુસંગત વાયર ફોર્મેટ અને OpenAI-સુસંગત પાથ. તેની જાહેર મોડેલ સૂચિ હાલમાં <code>gpt-6.1-sol</code> અને <code>gpt-5.6-sol</code> દર્શાવે છે. <b><a href="https://agentrouter.org/register?aff=70LM">સાઇન અપ કરો →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>એફિલિયેટ લિંક — OmniRouteની આ પ્રોવાઇડર સાથે કોઈ પ્રાયોજકતા અથવા ભાગીદારી નથી.</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute વપરાશકર્તાઓ માટે લાભદાયી ઉદાર મફત સાઇનઅપ કૂપન ધરાવતા અન્ય કોઈ પ્રોવાઇડરને જાણો છો? એક issue ખોલો અને અમે તેને અહીં ઉમેરીશું.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute ને સપોર્ટ કરો

OmniRoute MIT-લાઇસન્સ ધરાવે છે અને ખુલ્લેઆમ જાળવવામાં આવે છે. જો તે તમારો સમય અથવા નાણાં બચાવે છે, તો તેને સ્વતંત્ર રાખવામાં મદદ કરવાની આ રીતો છે. સ્પૉન્સરશિપ રાઉટિંગને ક્યારેય અસર કરતી નથી: તે દૃશ્યતા ખરીદે છે, રેન્કિંગ નહીં.

<table>
  <tr><th align="left">રીત</th><th align="left">આ માટે શ્રેષ્ઠ</th><th align="left">લિંક</th></tr>
  <tr><td nowrap><b>રિપોઝિટરીને સ્ટાર આપો</b></td><td>મફત છે અને દૃશ્યતા વધારવામાં મદદ કરે છે</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute ને સ્ટાર આપો</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>એક વખતનું અથવા માસિક. વ્યક્તિગત અકાઉન્ટ્સમાંથી મળતી સ્પૉન્સરશિપ પર કોઈ પ્લેટફોર્મ ફી નથી</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>ઝડપી એક વખતની ટિપ, દાતા માટે સાઇનઅપ જરૂરી નથી</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>નાની, અનૌપચારિક સહાય</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>નિયમિત, બિન-નફાકારક સંસ્થા દ્વારા સંચાલિત</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>કંપનીઓ, ઇન્વૉઇસ</sub></td><td>ટૂંક સમયમાં શરૂ થશે: કલેક્ટિવ fiscal-hostની મંજૂરીની રાહ જોઈ રહ્યું છે અને હજી સુધી યોગદાન સ્વીકારતું નથી</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (બ્રાઝિલ)</td><td>તાત્કાલિક, કોઈ ફી નહીં</td><td>નીચે કી અને QR</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero ટૂંક સમયમાં આવશે)</td><td>નીચે સરનામાં</td></tr>
</table>

### કંપની તરીકે સ્પૉન્સરશિપ

કંપનીઓ આજે GitHub Sponsors દ્વારા GitHub organization accountમાંથી સ્પૉન્સર કરી શકે છે, જે સંસ્થાઓ માટે ઇન્વૉઇસવાળું બિલિંગ પ્રદાન કરે છે. [Open Collective પેજ](https://opencollective.com/omniroute) ઇન્વૉઇસ અને જાહેર હિસાબી વ્યવસ્થા જરૂરી હોય તેવી કંપનીઓ માટે તૈયાર છે, પરંતુ fiscal host તેની મંજૂરી આપે ત્યાર પછી જ તે ખુલશે. કર સંબંધિત વ્યવહાર તે host અને તમારા દેશ પર આધારિત રહેશે. OmniRoute એ વચન આપતું નથી કે યોગદાન કર કપાતપાત્ર છે.

### PIX (બ્રાઝિલ)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR કોડ"/>

કી (રેન્ડમ): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix કૉપિયા-ઇ-કોલા:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">કૉઇન</th><th align="left">નેટવર્ક</th><th align="left"><img width="2000" height="0" alt=""> સરનામું</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>સરનામું ટૂંક સમયમાં આવશે</td></tr>
</table>

> [!IMPORTANT]
> દરેક કૉઇન માત્ર દર્શાવેલા નેટવર્ક પર જ મોકલો. ખોટા નેટવર્ક પર કરાયેલ ટ્રાન્સફરથી નાણાં ગુમાઈ શકે છે.

કોઈ બગ મળ્યો છે અથવા પ્રતિસાદ છે? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) ખોલો.

<br/>

<p><strong>ડેવલપર નોંધો:</strong> ડેવલપરની સુવિધા માટે પ્રોજેક્ટ npm install/postinstall દરમિયાન સ્થાનિક <code>.env</code> ફાઇલ બનાવી શકે છે. આ ફાઇલને ઈરાદાપૂર્વક <code>.gitignore</code> દ્વારા અવગણવામાં આવે છે અને તેને ક્યારેય કમિટ કરવી નહીં. જો તે ભૂલથી કમિટ થઈ જાય, તો બહાર પડેલા કોઈપણ સિક્રેટને બદલો અને ફાઇલને ઇતિહાસમાંથી દૂર કરો. સ્થાનિક environment files અને secretsનું સંચાલન કરવા માટેની માર્ગદર્શિકા માટે <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> જુઓ.</p>

## OmniRoute Radar

Radar રિલીઝ વચ્ચે સહી કરેલા મફત-સ્તરના કેટલોગને વર્તમાન રાખે છે. જીવંત Radar કેટલોગ અને ઑફર્સ ક્લબ મફત છે. તેના બદલામાં, અમે GitHub પર star આપવા વિનંતી કરીએ છીએ. સિંક વૈકલ્પિક છે. તે ચાલુ કર્યા પછી, OmniRoute સહી કરેલા ફીડ્સ ડાઉનલોડ કરે છે અને ફીડ સેવા તમારું IP સરનામું જોઈ શકે છે. તમારા starની ચકાસણી કરવા માટે OmniRoute તમારું GitHub ટોકન એકવાર મોકલે છે, ત્યારબાદ દરેક સિંક પર તમારા GitHub user ID અને login ધરાવતો pass મોકલે છે. પ્રમોશન પર મત આપવાથી એક રેન્ડમ installation ID મોકલાય છે. Radarને ક્યારેય prompts, responses, model traffic, provider credentials અથવા provider configuration પ્રાપ્ત થતા નથી ([Radarને શું પ્રાપ્ત થાય છે](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

ઉપરના આંકડા આ રિલીઝ સાથે મોકલવામાં આવેલા કેટલોગમાંથી લેવામાં આવ્યા છે. રિલીઝ વચ્ચે Radar વધુ નવો ડેટા દર્શાવી શકે છે. દર અઠવાડિયે નવા મફત ઑફરો અને પ્રમોશનો ઉમેરવામાં આવે છે. Radar પર વાસ્તવિક સંખ્યા વધતી જુઓ.

**[Radar પેજ ખોલો →](https://radar.omniroute.online/)** · **[Radar કેવી રીતે કાર્ય કરે છે →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## નવું શું છે

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

નવીનતમ રિલીઝ. [રિલીઝ નોંધો](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **બજેટ નિયમો.** API-key જૂથો પર વ્યક્તિદીઠ ખર્ચની મર્યાદા સેટ કરો, જેમાં શેર કરેલા પૂલ્સ અને વ્યક્તિગત ઓવરરાઇડ્સનો સમાવેશ થાય છે. તમે કોઈ નિયમ બનાવો ત્યાં સુધી કંઈ બદલાતું નથી. [Budget Rules](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 મોડલ્સ.** Claude Opus 5.6 અને Claude Sonnet 5.6 Anthropic, Claude Code, Amazon Bedrock અને Vertex AI પર ઉપલબ્ધ છે. ડિફૉલ્ટ મોડલ્સ એ જ રહે છે. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **સતત reasoning.** Codex app-server અને OpenAI API-key કનેક્શન્સ માટે `/v1/responses` પર Persistent mode પસંદ કરો, જેથી એક વિનંતી 24 કલાક સુધી રીઝનિંગ ચાલુ રાખી શકે. આ વર્ઝનમાં સ્ટ્રીમિંગનો ઉપયોગ કરો. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** CLIમાંથી `omp` સેટ અપ કરો અને લૉન્ચ કરો, તેમજ ડૅશબોર્ડમાં તેની દરેક ભૂમિકા માટે એક મોડલ પસંદ કરો. [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **શોધ અને OCR.** DeepSeek Search અને Fetch APIsનો ઉપયોગ કરો અથવા દસ્તાવેજો OCR.space, LlamaParse, Datalab, Unstructured અને Nutrientને મોકલો. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **સ્પીચ અને સ્થાનિક મોડલ્સ.** Text-to-speechમાં Azure AI Speech, Vercel AI Gateway અને સ્થાનિક Ollama ઉમેરાયા છે. Jan, KoboldCpp, GPT4All, SGLang અને TabbyAPI સ્થાનિક ચેટ રનટાઇમ્સ તરીકે જોડાય છે. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **ઑપરેશન્સ.** authentication નિષ્ફળ થયેલા એકાઉન્ટનું નામ webhook આપે છે. જ્યારે સર્વર પાસે સંસાધનો ઓછા હોય, ત્યારે બૅકગ્રાઉન્ડ વિનંતીઓ interactive વિનંતીઓ પહેલાં જ નકારી કાઢવામાં આવે છે. [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

કોડિંગ ટૂલ્સ માટે `omniroute launch`, દરેક API key માટે ખર્ચ અને ટોકન મર્યાદાઓ, વૈકલ્પિક passkey sign-in, key holders માટે opt-in quota પેજ, સમય આધારિત combo શેડ્યૂલ્સ અને હવે supporter keyની જરૂર ન ધરાવતું Radar. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto combos માટે account preferences, `expiry-first` અને `jev` વ્યૂહરચનાઓ, endpoint પ્રમાણે combos, ફરીથી ઉપયોગ કરી શકાય તેવી API key policies અને ChatGPT અથવા Microsoft 365 Copilot સાથે sign-in. [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

નવું ડિઝાઇન કરાયેલ ડૅશબોર્ડ, ટીમ કૉસ્ટ સેન્ટર્સ, API ઍક્સેસ માટે Entra ID, દ્વિ-પરિબળ ડૅશબોર્ડ સાઇન-ઇન અને Kubernetes મેનિફેસ્ટ્સ. [રિલીઝ નોંધો](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

હેડલેસ મોડ, મોડેલ શોધ ફિલ્ટર્સ, પ્રતિ-કી મોડેલ પિનિંગ, Nadir રૂટર અને LLMLingua કમ્પ્રેશન સાઇડકાર. [રિલીઝ નોંધો](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

સબ્સ્ક્રિપ્શન-ફર્સ્ટ રૂટિંગ, `quota-weighted` વ્યૂહરચના, ઑર્કેસ્ટ્રેશન ડૅશબોર્ડ, વિસ્તૃત ભાષા સપોર્ટ અને OpenCode v2 પ્લગિન. [રિલીઝ નોંધો](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, વૈકલ્પિક Radar કેટલોગ, OmniConductor ફ્લીટ ડેલિગેશન અને ડેસ્કટૉપ ઍપને ચાલુ સર્વર સાથે કનેક્ટ કરવા માટેનો સપોર્ટ. [રિલીઝ નોંધો](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

બધા ફેરફારો માટે [CHANGELOG.md](CHANGELOG.md) અને આયોજનબદ્ધ કાર્ય માટે [ROADMAP.md](../../../ROADMAP.md) જુઓ.

<br/>

<a id="compatible-clis--coding-agents"></a>

## સુસંગત CLIs અને કોડિંગ એજન્ટ્સ

ડેશબોર્ડ કેટલોગમાં **39 ઇન્ટિગ્રેશન્સ** (28 કોડિંગ ટૂલ્સ અને 11 એજન્ટ્સ)ની સૂચિ છે. CLI મેનિફેસ્ટમાં Gemini CLI ઉમેરાયેલું છે, જે `omniroute run` સાથે લૉન્ચ થાય છે, તેમજ ચાર એવા ટૂલ્સ છે જેને તે માત્ર શોધી શકે છે. આ બધામાંથી **8** `omniroute run` સાથે લૉન્ચ થાય છે, **12**ને `omniroute configure` સાથે સેટ અપ કરી શકાય છે, અને **16** માટે સમર્પિત `setup-*` કમાન્ડ છે. તમને જે જોઈએ છે તે મુજબનો માર્ગ પસંદ કરો.

### જો તમે ટૂલને એક કમાન્ડમાં લૉન્ચ કરવા માંગતા હો

`omniroute run` ટૂલને તેના પર્યાવરણમાં OmniRouteનું URL અને કી સાથે શરૂ કરે છે. ડિસ્ક પર કંઈપણ લખાતું નથી.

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

# અથવા પ્રોવાઇડર અને મોડેલ ઇન્ટરેક્ટિવ રીતે પસંદ કરો અને ટૂલનું પોતાનું કન્ફિગ લખો:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

દરેક કમાન્ડ સક્રિય રિમોટ સંદર્ભનું પાલન કરે છે (`omniroute connect <host>`). `--dry-run` કંઈપણ ચલાવ્યા વિના ચોક્કસ env અને args પ્રિન્ટ કરે છે, અને `--api-key-env NAME` કીને તમારા શેલ ઇતિહાસથી બહાર રાખે છે. Qwen Code, Gemini CLI અને Oh My Pi એક અસ્થાયી હોમમાં ચાલે છે, જે બહાર નીકળતી વખતે કાઢી નાખવામાં આવે છે. WhyCodes તેના પ્રોવાઇડરને માત્ર `config.toml`માંથી વાંચે છે, તેથી `run whycodes` ચલાવતા પહેલાં એક વાર `setup-whycodes` ચલાવો. → [CLI ઇન્ટિગ્રેશન્સ](docs/guides/CLI-INTEGRATIONS.md)

### જો તમે ઇચ્છતા હો કે OmniRoute ટૂલનું કન્ફિગ લખે

`omniroute configure <tool>` તમને પ્રોવાઇડર અને મોડેલ પસંદ કરવા દે છે, પછી ટૂલની પોતાની કન્ફિગ ફાઇલ લખે છે. તમામ આઠ લૉન્ચ ટાર્ગેટ્સ તેને સપોર્ટ કરે છે, તેમજ નીચેના ચાર ટૂલ્સ પણ. વધુ ચાર ટૂલ્સ માટે તેના બદલે સમર્પિત `setup-*` કમાન્ડ છે.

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

| <img width="2000" height="0" alt=""> સાધન                                                    | આદેશ                            | તે શું લખે છે                             |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive પ્રમાણીકરણ પ્રોફાઇલ              |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | કંઈ નહીં; Cursor સેટિંગ્સના પગલાં છાપે છે    |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo ઇમ્પોર્ટ JSON અને autoImport પોઇન્ટર |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json           |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                    |

### જો તમારું સાધન માત્ર બેઝ URL સ્વીકારે

આ કેટલોગ એન્ટ્રીઓ માટે ડેશબોર્ડમાં દરેક સાધન માટે માર્ગદર્શિકા ઉપલબ્ધ છે. સાધનનું OpenAI- અથવા Anthropic-સુસંગત બેઝ URL `http://localhost:20128/v1` પર સેટ કરો અને OmniRoute API કીનો ઉપયોગ કરો. તેમાંથી ત્રણ (Factory Droid, Cursor Agent CLI અને Warp AI) કસ્ટમ બેઝ URLને માત્ર આંશિક રીતે સપોર્ટ કરે છે.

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

### જો તમારા ટૂલમાં બેઝ URL સેટ કરવાની સુવિધા ન હોય, અથવા તે ફક્ત શોધાયેલું હોય

આ ટૂલ્સ કસ્ટમ બેઝ URL સ્વીકારતા નથી. ZCode તેના સ્થાનિક ઍપ સર્વર દ્વારા કનેક્ટ થાય છે, Antigravity અને Kiro OmniRouteના MITM લક્ષ્યો દ્વારા કનેક્ટ થાય છે, અને Hermes માટે માત્ર માર્ગદર્શિકા-આધારિત એન્ટ્રી ઉપલબ્ધ છે (બેઝ-URL સેટઅપ માટે Hermes Agentનો ઉપયોગ કરો). Amp, Devin CLI, Qoder CLI અને Windsurf તમારા મશીન પર શોધાય છે, પરંતુ તે કેટલૉગમાં નથી.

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

### કાર્યરત હોવાની પણ જાણ કરવામાં આવી છે

deyin.ai અને Zoo Code કૅટલોગ અથવા CLI મેનિફેસ્ટમાં નથી. તેમને સામાન્ય OpenAI-સુસંગત ક્લાયન્ટ તરીકે ગોઠવો.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>ગ્રે ટેક્સ્ટ ટાઇલ્સ એવા ટૂલ્સ દર્શાવે છે જેમનું આઇકન આ રિપોઝિટરીમાં સંગ્રહિત નથી; તે પ્લેસહોલ્ડર છે, પ્રોજેક્ટના લોગો નથી. દરેક ટૂલનું સેટઅપ → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode પૅકેજ: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, `omniroute setup opencode` વડે ઇન્સ્ટોલ કરેલું) અને [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). જૂનું `@omniroute/opencode-provider` હવે ડિપ્રિકેટેડ છે.</sub>

<a id="ai-providers"></a>

## 541 AI પ્રદાતાઓ, 78 મફત ઍક્સેસ સાથે

દરેક સંખ્યા કંઈક અલગ ગણે છે. તેમાંથી કોઈ પણ બીજી સંખ્યામાં ઉમેરવામાં આવતી નથી.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="દરેક સંખ્યા શું ગણે છે. 541 નોંધાયેલા પ્રદાતાઓ. 140+ પ્રદાતાઓને મફત ઑફર સાથે ચિહ્નિત કરવામાં આવ્યા છે. 78 મફત ઍક્સેસ સાથે: 75 API કી સાથે, 1 કી વિના, 2 ટૂલ એકાઉન્ટ દ્વારા અને 0 વેબ ચૅટ દ્વારા. મફત ઍક્સેસ ધરાવતી 369 કૅટલૉગ પંક્તિઓ, 311 અલગ મફત મૉડલ, 40 આવર્તિત અથવા કીવિહોણા પ્રદાતાઓ અને પ્રકાશિત ક્વોટા ધરાવતા 34 પૂલ. દરેક કૅટલૉગ પંક્તિ ઉમેરીને દર મહિને ~11.8B મફત ટોકન, જેમાં સમાપ્ત થયેલી ઑફરોનો પણ સમાવેશ થાય છે; દરેક શેર કરેલા ક્વોટાને એક જ વાર ગણતાં દર મહિને ~135M."/>

<sub>ચૅટ કૅટલૉગ: 255 પ્રદાતાઓની સ્થિર મૉડલ યાદીઓ, 3,335 પ્રદાતા/મૉડલ જોડી, 1,614 અલગ કાચા મૉડલ ID.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### દરેક મુખ્ય લૅબ — એક જ એન્ડપૉઇન્ટ દ્વારા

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

<sub>નોંધાયેલા 541 પ્રદાતાઓમાંથી 18 અહીં દર્શાવવામાં આવ્યા છે. તે બધાને [પ્રદાતા સંદર્ભ](docs/reference/PROVIDER_REFERENCE.md)માં જુઓ.</sub>

</div>

<a id="free-every-day-or-month"></a>

### દરરોજ અથવા દર મહિને મફત

આ પ્રદાતાઓ આવર્તિત અથવા કીવિહોણી મફત ઍક્સેસ આપે છે.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>પુનરાવર્તિત<br/>Kilo Auto Free, Tencent Hy3<br/>12 મફત મોડેલ, પ્રકાશિત ટોકન મર્યાદા નથી</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>પુનરાવર્તિત<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>દિવસે આશરે 200 વિનંતીઓ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>પુનરાવર્તિત<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>પ્રકાશિત ટોકન મર્યાદા નથી</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>પુનરાવર્તિત<br/>ERNIE 4.0 8K<br/>પ્રકાશિત ટોકન મર્યાદા નથી</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>કી વિના<br/>24 મોડેલ, કી વિના<br/>અનામી ઍક્સેસ શ્રેષ્ઠ પ્રયાસના આધારે</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>દૈનિક<br/>9 મોડેલ<br/>દિવસે 10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>પુનરાવર્તિત<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>આશરે 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>દૈનિક<br/><code>:free</code> મોડેલ<br/>એક વખતના $10 ટોપ-અપથી મર્યાદા વધીને દિવસની 1,000 વિનંતીઓ થાય છે</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>પુનરાવર્તિત<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>દર-મર્યાદિત, પ્રકાશિત ટોકન મર્યાદા નથી</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>દૈનિક<br/>GPT-OSS 120B, GPT-OSS 20B<br/>દરેક મોડેલ માટે દૈનિક મર્યાદા</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>માસિક<br/>Command A પરિવાર<br/>દર મહિને આશરે 800K ટોકન</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>માસિક<br/>morph-v3-large, morph-v3-fast<br/>દર મહિને 200 વિનંતીઓ</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### અજમાયશ અને સાઇનઅપ ક્રેડિટ

આ અજમાયશો અને સાઇનઅપ ક્રેડિટ એક વખતની ઑફર છે, જે સમાપ્ત થઈ જાય છે અથવા સમયસીમા વટાવી દે છે.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>એક વખતની $5 ક્રેડિટ, 30 દિવસ માટે માન્ય. કાર્ડ જરૂરી.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>9 મોડેલ પર સાઇનઅપ ક્રેડિટ</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow દ્વારા સૂચિબદ્ધ $0 મોડેલ<br/>$1 ક્રેડિટ, ઉપરાંત ઓળખ ચકાસણી પછી $0 મોડેલ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>સાઇનઅપ પર 5M ટોકન, કાર્ડ જરૂરી નથી</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 પ્રારંભિક ક્રેડિટ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5 અજમાયશ ક્રેડિટ</sub></td>
  </tr>
</table>

પ્રદાતાની મર્યાદાઓ અને પાત્રતા બદલાઈ શકે છે; કોઈ ક્વોટા પર આધાર રાખતા પહેલાં પ્રદાતા તપાસો. સંપૂર્ણ સૂચિ → [પ્રદાતા સંદર્ભ](docs/reference/PROVIDER_REFERENCE.md) · મર્યાદાઓ, પૂલ અને બજેટનું ગણિત → [મફત સ્તરો](docs/reference/FREE_TIERS.md) · લાઇવ ઉપયોગ → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute ક્યાં ચાલે છે

> એક સર્વર, અનેક સ્થળો: વૈશ્વિક npm ઇન્સ્ટોલેશન, કન્ટેનર, ડેસ્કટોપ એપ, macOS મેનુ બાર અથવા Android ફોન. ત્યારબાદ ક્લાયન્ટ્સ બ્રાઉઝર, VS Code અથવા OpenCode પરથી તેની સાથે જોડાય છે.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="દર મહિને npm ડાઉનલોડ્સ"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute અને cheaperinference/omniroute ના સંયુક્ત Docker પુલ્સ"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub રિલીઝ એસેટ ડાઉનલોડ્સ"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX પર OmniCopilot વર્ઝન"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG ડાઉનલોડ્સ"/></a>
</p>

### સર્વર ચલાવો

<table>
  <tr><th align="left">પ્લેટફોર્મ</th><th align="left">ઇન્સ્ટોલ</th><th align="left">નોંધો</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS અને Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> અથવા <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> અને <code>linux/arm64</code>. અગાઉની ઇમેજ અને <code>next</code> ચેનલ <code>diegosouzapw/omniroute</code> પર જ રહે છે</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> અથવા Quadlet</td><td align="left"><a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> માં તૈયાર યુનિટ્સ</td></tr>
  <tr><td align="left" nowrap><b>હેડલેસ સર્વર / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">માત્ર API, ડેશબોર્ડ બંધ. <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> માં મજબૂત બનાવેલું Compose બંડલ</td></tr>
  <tr><td align="left" nowrap><b>ડેસ્કટોપ એપ (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases માંથી ડાઉનલોડ કરો</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel અને Apple Silicon), Linux <code>.AppImage</code> અને <code>.deb</code> (x64 અને arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLIમાંથી સિસ્ટમ ટ્રે</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows અને ગ્રાફિકલ Linux. ટ્રે મેનુ ડેશબોર્ડ અને લૉગ્સ ખોલે છે, ઑટો-સ્ટાર્ટ ટૉગલ કરે છે અને સર્વર બંધ કરે છે</td></tr>
  <tr><td align="left" nowrap><b>macOS મેનુ બાર (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">સમુદાયની એપ. સર્વરનું નિરીક્ષણ કરે છે અને તેને આપમેળે અપડેટ કરે છે. Apple Silicon, macOS 13+. <a href="#omniroutetray">વિગતો નીચે</a></td></tr>
  <tr><td align="left" nowrap><b>Linux ટ્રે (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">તેના રિપોઝિટરીમાંથી ઇન્સ્ટોલ કરો</a></td><td align="left">સમુદાય એપ. KDE Plasma 6 વિજેટ, તેમજ GNOME, XFCE અને ટાઇલિંગ વિન્ડો મેનેજરો માટે Qt ટ્રે. સર્વરને મોનિટર કરે છે અને ક્વોટા તથા લૉગ્સ દર્શાવે છે. તેના લેખક દ્વારા KDE Plasma 6 પર પરીક્ષણ કરવામાં આવ્યું છે</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">રૂટની જરૂર નથી. મૂળ મોડ્યુલો માટે Node 22.x અથવા 24.x+ અને બિલ્ડ ટૂલ્સ જરૂરી છે. તેને ચાલુ રાખવા માટે બૅટરી ઑપ્ટિમાઇઝેશન બંધ કરો</td></tr>
  <tr><td align="left" nowrap><b>સ્રોતમાંથી</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">તેમાં ફેરફાર કરો અને યોગદાન આપો</td></tr>
</table>

> [!NOTE]
> **Node.js સમર્થિત રનટાઇમ છે.** શ્રેષ્ઠ પ્રયાસ આધારિત સુસંગતતા પાથ `bun install -g omniroute` ને `bun:sqlite` પર શરૂ થવા દે છે, પરંતુ સમાન સપોર્ટની ખાતરી આપતો નથી.

### ચાલી રહેલા સર્વર સાથે જોડાઓ

<table>
  <tr><th align="left">ક્લાયન્ટ</th><th align="left">રીત</th><th align="left">નોંધો</th></tr>
  <tr><td align="left" nowrap><b>બ્રાઉઝર / PWA</b></td><td align="left" nowrap>ડેશબોર્ડ ખોલો → "હોમ સ્ક્રીનમાં ઉમેરો" / "એપ ઇન્સ્ટોલ કરો"</td><td align="left">Android, iOS અને ડેસ્કટોપ Chrome/Edge. ફુલસ્ક્રીનમાં ચાલે છે અને સ્થિર એસેટ્સ કૅશ કરે છે; રૂટિંગ માટે સર્વર પહોંચમાં રહેવું આવશ્યક છે</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> એક્સ્ટેન્શન ઇન્સ્ટોલ કરો</td><td align="left">મૂળ Copilot Chat પિકરમાં OmniRoute મોડલ્સ. <a href="#omnicopilot">વિગતો નીચે</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> અથવા <code>@omniroute/opencode-provider</code></td><td align="left">તમારા ગેટવે માટે OpenCode પ્રોવાઇડર કૉન્ફિગરેશન લખે છે</td></tr>
</table>

### વિતરણનો સ્નૅપશૉટ

2026-12-23ના રોજ એકત્રિત.

| માપદંડ                            |      ગણતરી | વ્યાપ                                                                                          |
| -------------------------------- | ---------: | --------------------------------------------------------------------------------------------- |
| npm ડાઉનલોડ્સ, છેલ્લા 30 દિવસ       |   249,000+ | `omniroute`, સંગ્રહ તારીખ પહેલાંના 30 દિવસ                                                        |
| Docker પુલ્સ, બંને ઇમેજ               | 2,688,000+ | `diegosouzapw/omniroute` અને `cheaperinference/omniroute`, ફેબ્રુઆરી 2026થી                       |
| તમામ GitHub રિલીઝ એસેટ ડાઉનલોડ્સ   |   775,000+ | ઇન્સ્ટોલર્સ ઉપરાંત અપડેટ મેનિફેસ્ટ્સ, સ્રોત આર્કાઇવ્સ, SBOMs અને વૈકલ્પિક પૅક્સ                                |
| Discord સભ્યો                     |      2,578 | પ્રોજેક્ટના Discord સર્વરના સભ્યો                                                                  |
| Telegram સભ્યો                    |      2,414 | પ્રોજેક્ટના Telegram જૂથના સભ્યો                                                                   |
| WhatsApp અનુયાયીઓ                 |        379 | પ્રોજેક્ટની WhatsApp ચેનલના અનુયાયીઓ                                                               |
| પ્રથમ પ્રકાશનથી npm ડાઉનલોડ્સ       | 1,450,000+ | `omniroute`, 14 ફેબ્રુઆરી – 15 નવેમ્બર 2026                                                        |
| Docker પુલ્સ, ઐતિહાસિક ઇમેજ         |  2,167,893 | `diegosouzapw/omniroute`, ફેબ્રુઆરી – 29 નવેમ્બર 2026                                              |
| Docker પુલ્સ, સંસ્થાની ઇમેજ           |      7,906 | `cheaperinference/omniroute`, સત્તાવાર ઇમેજ, 16 – 29 નવેમ્બર 2026                                 |
| ડેસ્કટૉપ ઇન્સ્ટોલર ડાઉનલોડ્સ          |   201,000+ | `.exe`, `.dmg`, `.AppImage` અથવા `.deb` પર સમાપ્ત થતા રિલીઝ એસેટ્સ, 283 રિલીઝ, 16 નવેમ્બર 2026 સુધી |
| OmniCopilot, VS Code Marketplace |    54,400+ | Marketplace `install` આંકડા, 2 ડિસેમ્બર 2026 સુધી                                                 |
| OmniCopilot, Open VSX            |    23,800+ | Open VSX `downloadCount`, 2 ડિસેમ્બર 2026 સુધી                                                   |
| OmniRouteTray DMG ડાઉનલોડ્સ       |     1,600+ | તમામ `zoispag/omniroute-tray` રિલીઝ, 16 નવેમ્બર 2026 સુધી                                        |

<sub>કલેક્ટર દરરોજ પ્રથમ છ પંક્તિઓ અપડેટ કરે છે, અને બાકીની દરેક પંક્તિ તેના Scope સેલમાં દર્શાવેલી તારીખ સાથેનું મેન્યુઅલ સર્વે છે. ડાઉનલોડ્સ, ઇન્સ્ટોલ્સ અને પુલ્સ અનન્ય વપરાશકર્તાઓ નથી, અને સભ્યો તથા અનુયાયીઓની ગણતરી પ્રતિ ચેનલ કરવામાં આવે છે. દરેક પંક્તિ પોતાનો સ્કોપ જાળવી રાખે છે, તેથી પંક્તિઓને એકસાથે ઉમેરવામાં આવતી નથી. સ્ત્રોતો: npm downloads API, Docker Hub API, GitHub Releases API, Discord, Telegram અને WhatsAppના સભ્ય આંકડા, Visual Studio Marketplace gallery API, Open VSX API. ઉપરના બૅજ લાઇવ અપડેટ થાય છે.</sub>

<sub>માર્ગદર્શિકાઓ: [Docker](docs/guides/DOCKER_GUIDE.md) · [હેડલેસ મોડ](../../guides/HEADLESS.md) · [ડેસ્કટૉપ](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [મેનુ-બાર ટ્રે](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Codeના મૂળ Copilot Chatની અંદર OmniRoute

> કોઈ નવી સાઇડબાર અને કોઈ નવું ચેટ UI નથી. તમારું OmniRoute સેવા આપતું દરેક ચેટ મોડલ તમે પહેલેથી ઉપયોગ કરો છો તે **Copilot Chatના મોડલ પિકરમાં દેખાય છે**, અને Copilotનો એજન્ટ મોડ, ટૂલ કૉલિંગ, MCP સર્વર્સ અને કસ્ટમ સૂચનાઓ તમે પસંદ કરેલા મોડલ પર કાર્યરત રહે છે.

**OmniCopilot** ઇન્સ્ટોલ કરો, તમારું OmniRoute સર્વર શરૂ કરો (એક્સ્ટેન્શનનું ડિફૉલ્ટ `http://localhost:20128` છે), પછી Copilot Chat → મોડલ પિકર → **મોડલ્સ મેનેજ કરો…** → **OmniRoute** ખોલો અને તમને જોઈતાં મોડલ્સ પસંદ કરો. એડિટરમાં તમે **એક્સ્ટેન્શન્સ** વ્યૂ પણ ખોલી શકો છો, **"OmniRoute"** શોધી શકો છો અને **ઇન્સ્ટોલ** પર ક્લિક કરી શકો છો.

<table>
  <tr><th align="left">સ્ટોર</th><th align="left">ઇન્સ્ટોલ</th><th align="left">એડિટર્સ</th><th align="right">સ્નૅપશૉટ, 2 ડિસેમ્બર 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable અને Insiders</td><td align="right">54,400+ ઇન્સ્ટોલ્સ</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ ડાઉનલોડ્સ</td></tr>
</table>

<sub>બંને સ્ટોર્સ પર વર્તમાન રિલીઝ: <b>1.5.5</b> (13 December 2026ના રોજ પ્રકાશિત). Marketplace ઇન્સ્ટોલ્સ અને Open VSX ડાઉનલોડ્સ અલગ મેટ્રિક્સ છે અને તેમને એકસાથે ઉમેરવામાં આવતા નથી. મોડલ્સ દેખાય તે માટે ફોર્કે VS Codeનું chat-provider API અમલમાં મૂકવું આવશ્યક છે.</sub>

<table>
  <tr><th align="left">ક્ષમતા</th><th align="left">તમને શું મળે છે</th></tr>
  <tr><td align="left" nowrap><b>એજન્ટ મોડ અને ટૂલ કૉલિંગ</b></td><td align="left">VS Codeના મૂળ ભાષા-મૉડલ પ્રોવાઇડર API પર ચાલે છે, તેથી Copilotનો એજન્ટ મોડ, ટૂલ્સ, MCP સર્વર્સ અને સૂચનાઓમાં કોઈ ફેરફાર વિના કામ કરે છે. 64 અક્ષરોથી લાંબા MCP ટૂલ નામો વાયર પર ટૂંકાવવામાં આવે છે અને ફરીથી પુનઃસ્થાપિત થાય છે</td></tr>
  <tr><td align="left" nowrap><b>વિઝન</b></td><td align="left">OmniRoute કૅટલૉગમાં વિઝન-સક્ષમ તરીકે ચિહ્નિત મૉડલ્સ ચેટમાં છબી જોડાણો સ્વીકારે છે</td></tr>
  <tr><td align="left" nowrap><b>સ્ટ્રીમિંગ રીઝનિંગ</b></td><td align="left">વિચારશીલ મૉડલ્સ જવાબ સ્ટ્રીમ થતો હોય ત્યારે તેની ઉપર પોતાનું રીઝનિંગ દર્શાવે છે. VS Code 1.120+ પર, <b>વિચાર પ્રયત્ન</b> મેનૂ <code>reasoning_effort</code> મોકલે છે</td></tr>
  <tr><td align="left" nowrap><b>પિકરમાં કિંમતો અને કોમ્બોઝ</b></td><td align="left">દરેક મૉડલ તેની કિંમત અને કૉન્ટેક્સ્ટ વિન્ડો દર્શાવે છે. OmniRoute કોમ્બોઝ મૉડલ્સ તરીકે, તેમની વ્યૂહરચના અને પગલાં સાથે દેખાય છે</td></tr>
  <tr><td align="left" nowrap><b>કનેક્શન અને ઉપયોગ</b></td><td align="left">સ્ટેટસ-બાર ડોટ, દૈનિક મર્યાદાની ટકાવારી અને તમારી કીનો ખર્ચ તથા પ્રોવાઇડર ક્વોટા દર્શાવતી Activity Bar પેનલ (OmniRoute સર્વરનું v3.8.50 અથવા પછીનું સંસ્કરણ જરૂરી છે)</td></tr>
  <tr><td align="left" nowrap><b>કીઓ સુરક્ષિત રાખવામાં આવે છે</b></td><td align="left">VS Code SecretStorage (OS કીચેન)માં API કી, જે સર્વર માટે તેને સાચવવામાં આવી હતી તેની સાથે જોડાયેલી હોય છે. વર્કસ્પેસ દીઠ વૈકલ્પિક કી</td></tr>
  <tr><td align="left" nowrap><b>કોડિંગ CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode અને અન્ય માટે OmniRoute પ્રોફાઇલ્સ લખે છે</td></tr>
  <tr><td align="left" nowrap><b>ટૅબમાં ડૅશબોર્ડ</b></td><td align="left"><code>DASHBOARD_ALLOW_EMBED=vscode</code> સાથે સર્વર બનાવવામાં આવ્યું હોય ત્યારે OmniRoute ડૅશબોર્ડને એડિટર ટૅબમાં ખોલે છે; અન્યથા બ્રાઉઝર પર પાછું જાય છે</td></tr>
  <tr><td align="left" nowrap><b>42 ભાષાઓ</b></td><td align="left">એક્સ્ટેન્શન UI તમારી VS Code ડિસ્પ્લે ભાષાને અનુસરે છે</td></tr>
</table>

> [!NOTE]
> **આવશ્યકતાઓ.** OmniCopilot માટે **VS Code 1.104+** જરૂરી છે. **VS Code 1.122**થી, પ્રોવાઇડર મૉડલ્સ GitHub સાઇન-ઇન અથવા Copilot પ્લાન વિના કામ કરે છે; જૂના સંસ્કરણો માટે સાઇન-ઇન કરેલો Copilot પ્લાન પણ જરૂરી છે. ઇનલાઇન કમ્પ્લીશન્સ અને embeddings-આધારિત સુવિધાઓ પ્રોવાઇડર APIની બહાર રહે છે અને હજુ પણ GitHub Copilot જરૂરી છે. Copilot Business/Enterprise પર, એડમિન્સ તૃતીય-પક્ષ મૉડલ પ્રોવાઇડર્સને અક્ષમ કરી શકે છે. અપસ્ટ્રીમ ઉપયોગ દરેક પ્રોવાઇડરની પોતાની કિંમતો અને ક્વોટાને અનુસરે છે.

<sub>સ્રોત, ઇશ્યૂઝ અને રિલીઝ: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). સેટઅપ, પિકર ગણતરીઓ, ડૅશબોર્ડ ટૅબ અને મુશ્કેલીનિવારણ: [VS Code Copilot Chat guide](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS મેનૂ બારમાં OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** મેનૂ બારમાંથી `omniroute serve` ચાલુ રાખે છે: તે સર્વર શરૂ કરે છે, રીબૂટ પછી પણ તેને ચાલુ રાખે છે અને તેને ત્યાં જ અપડેટ કરે છે, ટર્મિનલ ખુલ્લું રાખવાની જરૂર વિના. [Tauri v2](https://v2.tauri.app/)થી બનાવવામાં આવેલું, તે પોતાનું સહી કરેલું Node 24 રનટાઇમ અને એપ્લિકેશનનું પોતાનું OmniRoute ઇન્સ્ટોલેશન મોકલે છે, અને તમારી હાલની `~/.omniroute/` કૉન્ફિગરેશન તથા ડેટાબેઝ શેર કરે છે.

<table>
  <tr><th align="left">સુવિધા</th><th align="left">તે શું કરે છે</th></tr>
  <tr><td align="left" nowrap><b>સર્વર દેખરેખ</b></td><td align="left"><code>omniroute serve</code> શરૂ કરે છે અથવા પહેલેથી ચાલુ ઇન્સ્ટન્સ અપનાવે છે; એક-ક્લિક રીસ્ટાર્ટ</td></tr>
  <tr><td align="left" nowrap><b>ગેટવે સ્વાસ્થ્ય</b></td><td align="left">સક્રિય પ્રોવાઇડર્સ, p95 લેટન્સી, પ્રોમ્પ્ટ-કૅશ દર અને ખુલ્લા સર્કિટ બ્રેકર્સ એક જ સ્ટેટસ લાઇનમાં</td></tr>
  <tr><td align="left" nowrap><b>ક્વોટા</b></td><td align="left">પ્રોવાઇડર ક્વોટા બાર્સ અને રીસેટ કાઉન્ટડાઉન સાથેની Claude સેશન/સાપ્તાહિક મર્યાદાઓ, બાકી રહેલી % અથવા વપરાયેલી % તરીકે દર્શાવવામાં આવે છે; જરૂરી ન હોય તેવા એકાઉન્ટ્સ છુપાવો</td></tr>
  <tr><td align="left" nowrap><b>કિંમત અને ટ્રેન્ડ</b></td><td align="left">Today, Yesterday, 1D, 7D અથવા 30D માટેનો ખર્ચ, ડૉલર અથવા ટોકનમાં, ઉપરાંત 30-દિવસની ઉપયોગ સ્પાર્કલાઇન</td></tr>
  <tr><td align="left" nowrap><b>ઑટો-અપડેટ</b></td><td align="left">નવા OmniRoute રિલીઝને ત્યાં જ ઇન્સ્ટોલ કરે છે: સ્ટેજ્ડ ઇન્સ્ટોલ, ઍટોમિક સ્વૅપ, નિષ્ફળતા પર રોલબૅક. નવા ટ્રે રિલીઝની પણ સૂચના આપે છે</td></tr>
  <tr><td align="left" nowrap><b>ડૉક્ટર, લૉગ્સ, ડૅશબોર્ડ</b></td><td align="left">એક-ક્લિક ડાયગ્નોસ્ટિક્સ, સર્વર લૉગ્સ અને પોર્ટ લિંક પરથી ડૅશબોર્ડ</td></tr>
  <tr><td align="left" nowrap><b>માત્ર ટ્રે, લૉગિન સમયે શરૂ</b></td><td align="left">ડૉક આઇકન નહીં; પૂર્ણ-સ્ક્રીન એપ્લિકેશન્સ સહિત સક્રિય સ્પેસને અનુસરે છે; લૉગિન સમયે વૈકલ્પિક લૉન્ચ</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura અથવા નવું. નવીનતમ રિલીઝ <b>v0.1.22</b>; 16 November 2026 સુધીની રિલીઝોમાં <b>1,600+ DMG downloads</b>. ડાઉનલોડ પસંદ છે? <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a>માંથી <code>.dmg</code> મેળવો; બિલ્ડ ad-hoc signed છે, તેથી એક વાર <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> ચલાવો (Homebrew તમારા માટે આ કરે છે).<br/><a href="https://github.com/zoispag">@zoispag</a>નો સમુદાય પ્રોજેક્ટ (MIT), સત્તાવાર OmniRoute રિલીઝ નથી.</sub>

<br/>

<a id="private--local-first"></a>

## ખાનગી અને સ્થાનિક-પ્રથમ

<img src="../../diagrams/privacy-local.svg" width="100%" alt="ખાનગી અને લોકલ-ફર્સ્ટ — OmniRouteનું ગેટવે અને કંટ્રોલ પ્લેન તમારા કમ્પ્યુટર પર ચાલે છે. દરેક વિનંતી માટે પસંદ કરાયેલા અપસ્ટ્રીમ પ્રોવાઇડરને પ્રોમ્પ્ટ મોકલવામાં આવે છે; OmniRoute કોઈ હોસ્ટેડ પ્રોમ્પ્ટ-પ્રોસેસિંગ હૉપ ઉમેરતું નથી અને ટેલિમેટ્રી ડિફૉલ્ટ રૂપે અક્ષમ છે; ડિફૉલ્ટ અપડેટ અને કેટલોગ ચેક્સ ફક્ત વાંચવા માટે છે. જ્યારે STORAGE_ENCRYPTION_KEY સેટ હોય ત્યારે ક્રેડેન્શિયલ્સને AES-256-GCM વડે સ્થિર સ્થિતિમાં એન્ક્રિપ્ટ કરવામાં આવે છે (CLI, સ્ટાર્ટ સ્ક્રિપ્ટ્સ, Docker ઇમેજ અને ડેસ્કટોપ એપ પ્રથમ રન પર તેને જનરેટ કરે છે); કી વિના તે સાદા લખાણમાં સંગ્રહિત થાય છે; નિયંત્રણોમાં API-કી સ્કોપિંગ, IP ફિલ્ટરિંગ, રેટ લિમિટ્સ, પ્રોમ્પ્ટ-ઇન્જેક્શન ગાર્ડ્સ, અપસ્ટ્રીમ-હેડર સ્ક્રબિંગ, ઑપ્ટ-ઇન PII રિડક્શન, સૅનિટાઇઝ્ડ ભૂલો અને લોકલ SQLite ઑડિટ ટ્રેલનો સમાવેશ થાય છે. OmniRoute MIT-લાઇસન્સ ધરાવે છે અને તેને સ્વયં હોસ્ટ કરી શકાય છે."/>

<sub>📖 [અધિકૃતતા](docs/architecture/AUTHZ_GUIDE.md) · [ગાર્ડરેલ્સ](docs/security/GUARDRAILS.md) · [અનુપાલન](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## સંપૂર્ણ CLI, MCP અને A2A

> OmniRouteમાં **91 ટોપ-લેવલ કમાન્ડ્સ અને કમાન્ડ જૂથો** (સબકમાન્ડ્સ ગણતાં કુલ 754 કમાન્ડ્સ), **129 ટૂલ્સ અને 34 સ્કોપ્સ ધરાવતો MCP સર્વર**, અને **6 કુશળતાઓ ધરાવતો A2A એજન્ટ** સામેલ છે. સ્ક્રિપ્ટ્સ, ટર્મિનલ્સ અને AI એજન્ટ્સ સૌ એક જ ગેટવેનું સંચાલન કરી શકે છે.

<a id="a-real-cli-not-just-start"></a>

### માત્ર `start` નહીં, એક વાસ્તવિક CLI

```bash
omniroute                 # ગેટવે અને ડેશબોર્ડ શરૂ કરે છે (પોર્ટ 20128)
omniroute setup           # માર્ગદર્શિત પ્રથમ-રન વિઝાર્ડ
omniroute repl            # ટર્મિનલમાં ઇન્ટરેક્ટિવ ચેટ (/model /combo /skill /memory)
omniroute chat "hello"    # એક-વખતનો પ્રોમ્પ્ટ; --file અથવા --stdin પણ વાંચે છે
omniroute doctor          # કન્ફિગરેશન, ડેટાબેઝ, પોર્ટ્સ, Node રનટાઇમ અને નેટિવ ડિપેન્ડન્સીઝ તપાસે છે
```

વૈશ્વિક `--output table|json|jsonl|csv` ફ્લેગથી આ જ કમાન્ડ્સ સ્ક્રિપ્ટ્સ અને CIમાંથી ઉપયોગ કરી શકાય છે.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### રિમોટ મોડ: તમારા લેપટોપ પર CLI, સર્વર પર OmniRoute

રિમોટ સર્વરમાં એક વાર લૉગ ઇન કરો. CLI તેને **કૉન્ટેક્સ્ટ** તરીકે સાચવે છે, અને તમે પાછા સ્વિચ ન કરો ત્યાં સુધી પછીના કમાન્ડ્સ તે સર્વર સામે ચાલે છે.

```bash
omniroute connect omniroute.example.com          # પાસવર્ડ પૂછે છે અને સ્કોપ કરેલું ટોકન કૉન્ટેક્સ્ટ તરીકે સાચવે છે
omniroute models                                 # રિમોટ સર્વર સામે ચાલે છે
omniroute configure codex                        # રિમોટ મોડેલ પસંદ કરે છે અને સ્થાનિક Codex પ્રોફાઇલ લખે છે
omniroute tokens create --name ci --scope read   # બીજા મશીન માટે વધુ મર્યાદિત ટોકન બનાવે છે
omniroute contexts use default                   # સ્થાનિક સર્વર પર પાછા સ્વિચ કરે છે
```

| ટોકન સ્કોપ | <img width="2000" height="0" alt=""> તે શું કરવાની મંજૂરી આપે છે  |
| --------- | ---------------------------------------------------------- |
| `read`    | સૂચિબદ્ધ કરવું અને તપાસવું: મોડેલ્સ, સ્થિતિ, લૉગ્સ, વપરાશ             |
| `write`   | `read` ઉપરાંત કન્ફિગર અને લાગુ કરવું: ક્લાયન્ટ સેટઅપ, કીઓ, કન્ફિગરેશન |
| `admin`   | `write` ઉપરાંત સંચાલન કરવું: ટોકન્સ, પ્રોવાઇડર્સ, સર્વિસિસ, પોલિસી |

સાદા હોસ્ટને `http://` અને પોર્ટ 20128 મળે છે; સર્વર TLS પાછળ હોય ત્યારે સંપૂર્ણ `https://` URL આપો. પ્રોસેસ શરૂ કરી શકતા રૂટ્સ, ટોકન ગમે તે હોય, માત્ર લૂપબેક સુધી મર્યાદિત રહે છે.
<sub>[રિમોટ મોડ માર્ગદર્શિકા](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLIનું એનિમેટેડ ટર્મિનલ ડેમો, જેમાં નમૂના ડેટા સાથે omniroute providers list, omniroute combo list અને omniroute health ચાલી રહ્યા છે; પૃષ્ઠભૂમિમાં 91 ટોપ-લેવલ કમાન્ડ્સ અને જૂથોની ટિકર છે: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate અને વધુ."/>

</div>

<a id="connect-an-agent"></a>

### એજન્ટને કનેક્ટ કરો

એજન્ટ અથવા તમારો પોતાનો કોડ, આમાંથી કોઈપણ ઇન્ટરફેસ દ્વારા રૂટિંગ, પ્રોવાઇડર્સ, કોમ્બોઝ, કૅશ, કમ્પ્રેશન અને મેમરીનું સંચાલન કરી શકે છે. HTTP પાથ્સ ગેટવે દ્વારા સર્વ કરવામાં આવે છે, મૂળભૂત રીતે `http://localhost:20128` પર.

| ઇન્ટરફેસ                   | એન્ડપૉઇન્ટ અથવા કમાન્ડ        | તેનો ઉપયોગ                                                       |
| ------------------------ | -------------------------- | --------------------------------------------------------------- |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop, Cursor અને અન્ય સ્થાનિક MCP ક્લાયન્ટ્સ                |
| MCP over Streamable HTTP | `/api/mcp/stream`          | રિમોટ MCP ક્લાયન્ટ્સ: 129 ટૂલ્સ, 34 સ્કોપ્સ, દરેક કૉલ ઑડિટ લૉગમાં લખાય છે |
| MCP over SSE             | `/api/mcp/sse`             | એવા ક્લાયન્ટ્સ જે હજુ પણ SSE ટ્રાન્સપોર્ટનો ઉપયોગ કરે છે                  |
| A2A discovery            | `/.well-known/agent.json`  | એજન્ટ કાર્ડ: OmniRoute શું કરી શકે છે તે અન્ય એજન્ટ્સને જણાવે છે             |
| A2A execution            | `POST /a2a`                | JSON-RPC 2.0 કાર્યો, SSE મારફતે સિંક્રોનસ અથવા સ્ટ્રીમ્ડ, 6 કુશળતાઓમાં   |
| REST API                 | `/v1/*`                    | OpenAI-સુસંગત ચેટ, Responses, embeddings, images, audio અને OCR     |
| Webhooks                 | `/api/webhooks`            | HMAC સહી સાથે Slack, Discord, Telegram અથવા કોઈપણ URL પર ઇવેન્ટ્સ   |
| Remote CLI               | `omniroute connect <host>` | સ્કોપ કરેલા ઍક્સેસ ટોકન્સ વડે રિમોટ ઇન્સ્ટન્સનું સંચાલન                     |

છ કુશળતાઓ `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` અને `list-capabilities` છે.

**કનેક્ટ કરતાં પહેલાં:**

- **HTTP મારફતે MCP મૂળભૂત રીતે અક્ષમ હોય છે.** તેને `omniroute mcp enable --transport streamable-http` વડે અથવા ડેશબોર્ડના Endpoints પેજમાંથી ચાલુ કરો. એક સમયે એક જ HTTP ટ્રાન્સપોર્ટ સક્રિય હોય છે: `streamable-http` `/api/mcp/stream` સર્વ કરે છે, જ્યારે `sse` `/api/mcp/sse` સર્વ કરે છે.
- **A2A મૂળભૂત રીતે અક્ષમ હોય છે.** તેને ડેશબોર્ડના Endpoints પેજ પરથી સક્ષમ કરો. ત્યારબાદ `POST /a2a` `/v1` જેવા જ API-કી નિયમો અનુસરે છે.
- **રિમોટ MCP માટે યોગ્ય કી જરૂરી છે.** `/api/mcp/*` મૂળભૂત રીતે માત્ર લૂપબેકને જવાબ આપે છે. બીજા હોસ્ટ પરથી, `manage` અથવા `admin` ધરાવતી કી (બધા ટૂલ્સ માટે), અથવા તમને જરૂરી ટૂલ્સના સ્કોપ્સ સાથે `mcp:connect` ધરાવતી કી મોકલો. `manage`/`admin` વિનાની કીઓ માટે ટૂલ સ્કોપ્સ હંમેશાં લાગુ કરવામાં આવે છે.

```bash
# MCP મારફતે Claude Code ને OmniRoute ટૂલસેટ આપો:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP સર્વર](docs/frameworks/MCP-SERVER.md) · [A2A સર્વર](docs/frameworks/A2A-SERVER.md) · [એજન્ટ પ્રોટોકોલ્સ](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [વેબહૂક્સ](docs/frameworks/WEBHOOKS.md) · [રૂટ ગાર્ડ સ્તરો](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## 15–95% ટોકન બચાવો — આપમેળે

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### તે કેવી રીતે કાર્ય કરે છે — પાઇપલાઇન, આર્કિટેક્ચર અને બચતનું ગણિત

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute કમ્પ્રેશન પાઇપલાઇન: એક ઉદાહરણરૂપ 10,000-ટોકન ક્લાયન્ટ વિનંતી 13 કમ્પોઝેબલ એન્જિનો — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra અને OmniGlyph —માંથી પસાર થાય છે અને દસ્તાવેજીકૃત સ્ટેક્ડ ઉદાહરણમાં પ્રોવાઇડર સુધી લગભગ 1,080 ટોકનમાં પહોંચી શકે છે. સ્ટ્રક્ચર્ડ કન્ટેન્ટને પ્રિઝર્વેશન ગાર્ડ્સ અને દરેક પગલાના ફિડેલિટી ગેટ્સ દ્વારા સુરક્ષિત રાખવામાં આવે છે; સ્પષ્ટ રીતે લૉસી અથવા પ્રાયોગિક મોડ્સ યોગ્ય કન્ટેન્ટને રૂપાંતરિત કરી શકે છે."/>

ડિફૉલ્ટ સ્ટેક્ડ કોમ્બો `RTK → Caveman` ચલાવે છે. જ્યારે બંને એક જ ટૂલ/કૉન્ટેક્સ્ટ પેલોડ પર કાર્ય કરે છે, ત્યારે બચત સંચિત થાય છે:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

કોડ બ્લૉક્સ, URLs, JSON અને સ્ટ્રક્ચર્ડ ડેટા **હંમેશાં સુરક્ષિત** રહે છે.

> **થોડા ટોકનથી કામ થઈ શકે ત્યારે ઘણા ટોકન શા માટે વાપરવા?** દરેક વિનંતી OmniRouteની કમ્પ્રેશન પાઇપલાઇનમાંથી **પારદર્શક રીતે** પસાર થાય છે — ક્લાયન્ટમાં કોઈ ફેરફાર જરૂરી નથી. હવે તે **13 કમ્પોઝેબલ એન્જિનોનો સ્ટેક** છે, જે ક્રમમાં ચાલે છે અને દરેક રાઉટિંગ કોમ્બો મુજબ મિક્સ અને મેચ થઈ શકે છે — [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) અને [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR)ના વિચારો પર આધારિત.

<a id="engine-stack"></a>

### 13-એન્જિન સ્ટેક

એન્જિનો પાઇપલાઇનના ક્રમમાં ચાલે છે; દરેકને સ્વતંત્ર રીતે ટૉગલ કરી શકાય છે અને દરેક કોમ્બો મુજબ કૉન્ફિગર કરી શકાય છે:

<table>
  <tr><th align="center">#</th><th align="left">એન્જિન</th><th align="left">તે શું કરે છે</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">વળાંકો દરમિયાન પુનરાવર્તિત કન્ટેન્ટ દૂર કરે છે (કન્ટેન્ટ-એડ્રેસ્ડ, ક્રૉસ-ટર્ન)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">મોટા બ્લૉક્સને રિટ્રીવ માર્કર્સ પાછળ આર્કાઇવ કરે છે, જરૂર પડે ત્યારે મેળવે છે</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">વ્હાઇટસ્પેસ અને ઇમેજ-URL ટ્રિમિંગ (લેટન્સી-લાઇટ બેઝલાઇન)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">સ્માર્ટ ટૂલ-રિઝલ્ટ ફિલ્ટરિંગ, ડીડુપ અને ટ્રંક્શન (કમાન્ડ-અવેર)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">શેલ/પૅચ/સર્ચ/બિલ્ડ આઉટપુટ માટે લૉસલેસ-ફર્સ્ટ JSON અને મર્યાદિત ડાયગ્નૉસ્ટિક કમ્પ્રેશન (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">વેન્ડર્ડ <b>GCF</b> કોડેક દ્વારા JSON એરેનું લૉસલેસ ટૅબ્યુલર કમ્પેક્શન (~30%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">છેલ્લી યુઝર ક્વેરી સામે એક્સ્ટ્રેક્ટિવ વાક્ય સ્કોરિંગ</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">નિયમ-આધારિત ગદ્ય કમ્પ્રેશન (આઉટપુટ પર ~65–75%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">જૂના વળાંકોનું સારાંશીકરણ અને ક્રમશઃ એજિંગ</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX દ્વારા ML સેમેન્ટિક પ્રુનિંગ — કોડ-સેફ, અસિંક્રોનસ</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">વૈકલ્પિક નાના-મૉડલ (SLM) ટિયર સાથે હ્યુરિસ્ટિક ટોકન પ્રુનિંગ</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">ડાયરેક્ટ Anthropic વાયર પર માપવામાં આવેલ Claude Fable 5 માટે પ્રાયોગિક કૉન્ટેક્સ્ટ-એઝ-ઇમેજ એન્કોડિંગ; પ્રોવાઇડર રસીદો મળવાની રાહમાં GPT 5.6 ટ્રાન્સફોર્મર્સ ફેઇલ-ક્લોઝ્ડ રહે છે. ચાર કમ્પ્રેશન પ્રોફાઇલ (આક્રમક ડિફૉલ્ટ, સંતુલિત, કોડિંગ-સેફ, પાસથ્રૂ) (સૌથી આક્રમક; ઑપ્ટ-ઇન)</td></tr>
</table>

કોડ બ્લૉક્સ, URLs અને સ્ટ્રક્ચર્ડ ડેટા **હંમેશાં બાઇટ-પરફેક્ટ રીતે જાળવવામાં આવે છે**. **વન-ક્લિક પ્રીસેટ્સ** એન્જિનોને જોડે છે:

<table>
  <tr><th align="left">મોડ</th><th align="left">બચત</th><th align="left"><img width="2000" height="0" alt=""> આ માટે શ્રેષ્ઠ</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">હંમેશાં ચાલુ રહેતું સુરક્ષિત ડિફૉલ્ટ</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">દૈનિક કોડિંગ</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">લાંબા ટૂલ-હેવી સેશન</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">મહત્તમ બચત</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">શેલ/ટેસ્ટ/બિલ્ડ/ગિટ આઉટપુટ</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">મિશ્ર પ્રૉમ્પ્ટ્સ અને ટૂલ લૉગ્સ</td></tr>
</table>

**વાસ્તવિક ઉદાહરણ — Standard મોડ:**

> **પહેલાં (69 ટોકન):** _"તમારો React કમ્પોનન્ટ ફરીથી રેન્ડર થવાનું કારણ કદાચ એ છે કે તમે દરેક રેન્ડર સાયકલમાં નવો ઑબ્જેક્ટ રેફરન્સ બનાવી રહ્યા છો. જ્યારે તમે ઇનલાઇન ઑબ્જેક્ટને પ્રૉપ તરીકે પાસ કરો છો, ત્યારે Reactની શેલો કમ્પેરિઝન તેને દરેક વખતે અલગ ઑબ્જેક્ટ તરીકે જુએ છે, જેના કારણે ફરીથી રેન્ડર થાય છે. હું ઑબ્જેક્ટને મેમોઇઝ કરવા માટે useMemo વાપરવાની ભલામણ કરીશ."_
>
> **પછી (19 ટોકન):** _"દરેક રેન્ડર પર નવો ઑબ્જેક્ટ રેફ. ઇનલાઇન ઑબ્જેક્ટ પ્રૉપ = નવો રેફ = ફરીથી રેન્ડર. useMemoમાં રૅપ કરો."_
>
> **એ જ જવાબ. 72% ઓછા ટોકન. ચોકસાઈમાં શૂન્ય ઘટાડો.** ✅

**PT-BR ઉદાહરણ — [Troglodita](https://github.com/leninejunior/troglodita) મોડ:**

> **પહેલાં (42 ટોકન):** _"સમસ્યા એ છે કે ઘટક દરેક રેન્ડરિંગ ચક્રમાં ઑબ્જેક્ટનો નવો સંદર્ભ બનાવવામાં આવતો હોવાથી ફરીથી રેન્ડર થઈ રહ્યો છે. હું `useMemo` નો ઉપયોગ કરવાની ભલામણ કરીશ."_
>
> **પછી (12 ટોકન):** _"ફરી રેન્ડર: દરેક ચક્રમાં નવો સંદર્ભ (inline ઑબ્જેક્ટ ફરી બનાવાય છે). `useMemo` નો ઉપયોગ કરો."_
>
> **સમાન જવાબ. ~70% ઓછા ટોકન. તકનીકી ચોકસાઈ જળવાઈ.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### એન્જિનો ઉપરાંત — આઉટપુટ શૈલીઓ, અનુકૂલનશીલ ડાયલ અને પ્રતિ-વિનંતી નિયંત્રણ

જવાબનો આકાર બદલો, મોડેલની કૉન્ટેક્સ્ટ વિન્ડરને લક્ષ્ય બનાવો અથવા દરેક વિનંતી માટે કમ્પ્રેશન યોજના પસંદ કરો.

#### આઉટપુટ શૈલીઓ

| શૈલી                    | <img width="2000" height="0" alt=""> તે શું કરે છે                      |
| ---------------------- | ------------------------------------------------------------------ |
| સંક્ષિપ્ત ગદ્ય             | તકનીકી વિગતો જાળવીને વધારાના અને અનિશ્ચિતતા દર્શાવતા શબ્દો ઘટાડે છે.      |
| ઓછો કોડ                | સૌથી નાનો કાર્યરત ફેરફાર માંગે છે અને અસ્તિત્વમાં રહેલા કોડનો પુનઃઉપયોગ કરે છે. |
| પોનીટેલ (આળસુ સિનિયર ડેવ) | શું પુનઃઉપયોગ અથવા દૂર કરી શકાય તે તપાસે છે અને મૂળ કારણનું નિરાકરણ માંગે છે.    |
| મને ADHD છે (ઍક્શન-ફર્સ્ટ)  | ક્રિયાથી શરૂઆત કરે છે, પગલાંને ક્રમાંકિત કરે છે અને એક નક્કર આગલું પગલું આપે છે.     |
| સંક્ષિપ્ત CJK (文言)      | સંક્ષિપ્ત શાસ્ત્રીય ચીનીનો ઉપયોગ કરે છે. `zh` માટે ઉપલબ્ધ.                  |

દરેક શૈલીમાં `lite`, `full` અને `ultra` તીવ્રતા હોય છે. આઉટપુટ શૈલી રજિસ્ટ્રીમાં એન્ટ્રી સાથે શૈલી ઉમેરો.

#### અનુકૂલનશીલ કૉન્ટેક્સ્ટ બજેટ

| સેટિંગ | વિકલ્પો                                                                                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| નીતિ | `reserve-output` (ડિફૉલ્ટ) જવાબ અને સુરક્ષા માર્જિન માટે જગ્યા અલગ રાખે છે. `percentage` કૉન્ટેક્સ્ટ વિન્ડરનો હિસ્સો વાપરે છે. `absolute` નિશ્ચિત ટોકન લક્ષ્ય નક્કી કરે છે.                     |
| મોડ  | `floor` કૉન્ટેક્સ્ટ વિન્ડરમાં ફિટ થવા માટે પસંદ કરેલી યોજનાને વધુ સ્તરે લઈ જઈ શકે છે. `replace-autotrigger` બજેટનો ઉપયોગ સ્વચાલિત એસ્કેલેશન માટે કરે છે. `off` ટોકન-થ્રેશોલ્ડ ઑટો-ટ્રિગર ચાલુ રાખે છે. |

#### કમ્પ્રેશન ક્યાં નક્કી થાય છે

| ક્રમ | <img width="2000" height="0" alt=""> સ્રોત       |
| --- | ----------------------------------------------- |
| 1   | માન્ય `x-omniroute-compression` વિનંતી હેડર        |
| 2   | રૂટિંગ કૉમ્બો ઓવરરાઇડ                              |
| 3   | સક્રિય નામિત પ્રોફાઇલ                             |
| 4   | અનુકૂલનશીલ કૉન્ટેક્સ્ટ બજેટ અથવા ટોકન-થ્રેશોલ્ડ ઑટો-ટ્રિગર |
| 5   | કમ્પ્રેશન પેનલ ડિફૉલ્ટ                               |
| 6   | કોઈ યોજના લાગુ ન પડે ત્યારે બંધ                      |

વૈશ્વિક કમ્પ્રેશન સ્વિચ આ કોષ્ટક કરતાં પ્રાથમિક છે. `X-OmniRoute-Compression` પ્રતિસાદ હેડર `<mode>; source=<source>` દર્શાવે છે.

[કમ્પ્રેશન માર્ગદર્શિકા](docs/compression/COMPRESSION_GUIDE.md) · [RTK કમ્પ્રેશન](docs/compression/RTK_COMPRESSION.md) · [કમ્પ્રેશન એન્જિનો](docs/compression/COMPRESSION_ENGINES.md)

ઑપ્ટ-ઇન મૂલ્યાંકન હાર્નેસ (`npm run eval:compression`) એક નિશ્ચિત કોર્પસ પર પ્રતિસાદની વિશ્વસનીયતા અને ટોકન બચતની તુલના કરે છે.

<br/>

<a id="quick-start"></a>

# ઝડપી શરૂઆત

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute છ પગલાંમાં ઝડપી શરૂઆત. 22.22.2 અથવા ત્યાર પછીના Node.js માટે 22.x, અથવા 24.x, 25.x અથવા 26.x માં `node --version` વડે તપાસો. પછી `npm install -g omniroute` ચલાવો, ત્યારબાદ `omniroute` ચલાવો. http://localhost:20128 પર ડૅશબોર્ડ ખોલો, પાસવર્ડ સેટ કરો અને પ્રદાતા જોડો. API Keys માં OmniRoute કી બનાવો અને દેખાય ત્યારે તેને સાચવો. `auto` મોડેલ સાથે /v1/chat/completions પર POST મોકલો. GET /v1/models તમારી કી કયા મોડેલો સુધી પહોંચી શકે છે તે દર્શાવે છે. તમારા કોડિંગ ટૂલને જોડવા માટે `omniroute configure codex` અથવા `omniroute run claude --model auto` ચલાવો.">

<sub><a href="../../../package.json">package.json</a> માં <code>engines.node</code> પરથી Node.js શ્રેણી. ડૅશબોર્ડ પાસવર્ડ વિના સેટઅપ દરમિયાન તમે પ્રદાતાઓ ઉમેરી શકતા નથી. ટૂલનું હાથથી સેટઅપ: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI ઇન્ટિગ્રેશન્સ</a>.</sub>

**પ્રથમ વિનંતી**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**તમારી કી કયા મોડેલો સુધી પહોંચી શકે છે તે તપાસો**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**હાથથી ટૂલ સેટિંગ્સ**

```txt
Base URL: http://localhost:20128/v1
API Key:  [ડૅશબોર્ડ → API Keys માંથી મળેલી કી]
Model:    auto            (પાત્ર કનેક્શનો વચ્ચે રૂટ કરે છે — અથવા પ્રદાતા/મોડેલ પસંદ કરો)
```

> [!IMPORTANT]
> **પ્રદાતા પસંદ કરવો.** એવો પ્રદાતા પસંદ કરો જેના વર્તમાન નિયમો અને ક્વોટા તમારા ઉપયોગના હેતુને અનુરૂપ હોય. મફત સ્તરો માટે સાઇનઅપ, મંજૂરી અથવા ચુકવણીની પદ્ધતિ જરૂરી હોઈ શકે છે. [મફત સ્તરોની માર્ગદર્શિકા](docs/getting-started/FREE-TIERS-GUIDE.md) જુઓ; કી વિના ઉપલબ્ધતા નિશ્ચિત નથી, અને `tos: avoid` તરીકે ચિહ્નિત પ્રદાતાઓને ડિફૉલ્ટ રીતે `auto`માંથી બહાર રાખવામાં આવે છે.

> [!TIP]
> **ઇન્સ્ટોલ ચેતવણીઓ.** `npm warn ERESOLVE` અને peer-dependency ચેતવણીઓ [હાનિરહિત છે](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **લાઇફસાઇકલ હૂક્સ અવરોધિત રાખીને ઇન્સ્ટોલ કરો.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm consumer tree SQLite prebuild, પ્લેટફોર્મ-વિશિષ્ટ wreq binding અને વૈકલ્પિક ONNX CPU runtime પૂરા પાડે છે. જો તમે પહેલેથી જ સિસ્ટમ કીચેનમાં CLI credentials સંગ્રહિત કરતા હો, તો તે binding ને સ્પષ્ટ રીતે તૈયાર કરવા માટે `omniroute runtime repair --keytar` ચલાવો. [npm ઇન્સ્ટોલ સમસ્યાનિવારણ](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) જુઓ.
>
> **Gemini Web અને અન્ય web-cookie providers.** npm પેકેજમાં Playwright શામેલ છે, પરંતુ તેનું Chromium binary શામેલ નથી. પ્રથમ web-provider વિનંતી કરતા પહેલાં [Playwright Chromium સેટઅપ](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) નોંધ જુઓ.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>અન્ય ઇન્સ્ટોલ પદ્ધતિઓ</b><br/>
      Docker, સ્રોત, pnpm, Arch Linux અને ડેસ્કટોપ ઍપ.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">સેટઅપ માર્ગદર્શિકા → ઇન્સ્ટોલ પદ્ધતિઓ</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker માર્ગદર્શિકા</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>કંઈક કામ કરતું નથી?</b><br/>
      <code>omniroute doctor</code> ડેટાબેઝ અને સર્વરના health endpoint ની તપાસ કરે છે.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">સમસ્યાનિવારણ</a></sub>
    </td>
  </tr>
</table>

**કસ્ટમ હેડર્સ મોકલી ન શકતા ક્લાયન્ટ્સ**

OmniRoute tokenized compatibility aliases પણ ઉપલબ્ધ કરાવે છે:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

આનો ઉપયોગ માત્ર એવા ક્લાયન્ટ્સ માટે કરો જે `Authorization: Bearer ...` જોડાઈ શકતા નથી. હેડર auth હજુ પણ પસંદગીનો મોડ છે.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## વધુ ઇન્સ્ટોલ પદ્ધતિઓ — Docker, સ્રોત, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` સૌથી ઊંચા **પ્રકાશિત** સ્થિર SemVer ને અનુસરે છે. તે git `main` ને ટ્રૅક કરતું નથી. GitOps માટે `:X.Y.Z` પિન કરો. [Docker રિલીઝ ચૅનલ્સ](docs/guides/DOCKER_GUIDE.md#release-channels) જુઓ. ઇમેજમાં **`OMNIROUTE_MEMORY_MB=1024`** પિન કરેલું છે. ડૅશબોર્ડ અને હળવી ચૅટ માટે તે પૂરતું છે. **કોડિંગ એજન્ટ્સ** (Claude Code, Codex, Grok, … તરફથી `POST /v1/responses`) માટે ઘણો મોટો V8 heap જરૂરી છે, નહિતર બે એકબીજા પર ઓવરલેપ થતા લાંબા કૉન્ટેક્સ્ટ હેઠળ આશરે 12 GiB પર પ્રક્રિયા `FATAL ERROR` આપે છે. કન્ટેનરનું કદ heap કરતાં વધારે રાખો (નેટિવ બફર્સ V8ની બહાર રહે છે):

| <img width="2000" height="0" alt=""> વર્કલોડ | Heap (`-e OMNIROUTE_MEMORY_MB`) | કન્ટેનર (`--memory`) |
| ------------------------------------------- | ------------------------------- | ------------------ |
| ડૅશબોર્ડ / હળવી ચૅટ                            | `1024` (ઇમેજ ડિફૉલ્ટ)             | ≥2 g               |
| એક કોડિંગ એજન્ટ                               | `8192`                          | ≥10 g              |
| એકસાથે ચાલતા બે લાંબા `/v1/responses`          | `10240`–`12288`                 | ≥12–16 g           |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

સંપૂર્ણ કોષ્ટક: [Docker માર્ગદર્શિકા — રનટાઇમ RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **પ્રી-રિલીઝ Docker ચૅનલ:** `diegosouzapw/omniroute:next` અને
> `diegosouzapw/omniroute:next-web` વર્તમાન ડિફૉલ્ટ `release/v*`
> બ્રાન્ચને અનુસરે છે. આ બદલાઈ શકતા ટૅગ્સ માત્ર રિલીઝ ન થયેલા ફિક્સના પરીક્ષણ માટે છે અને
> **પ્રોડક્શન માટે સપોર્ટેડ નથી**. [Docker રિલીઝ ચૅનલ્સ](docs/guides/DOCKER_GUIDE.md#release-channels)
> જુઓ.

**🥟 Bun**

Bun રનટાઇમ શોધ દ્વારા પ્રમાણભૂત `bun install` અને વૈશ્વિક ઇન્સ્ટોલેશન (`bun install -g omniroute`) સપોર્ટેડ છે:

- **બિલ્ટ-ઇન `bun:sqlite`**: Bun હેઠળ ચાલતી વખતે OmniRoute Bunના બિલ્ટ-ઇન `bun:sqlite` ડ્રાઇવરનો ઉપયોગ કરે છે અને Node.js પર `better-sqlite3` અથવા `sql.js` પર ફૉલબૅક કરે છે.
- **dev માં આપમેળે Webpack બંડલર પસંદગી**: વિકાસ (`bun run dev`) દરમિયાન Bun આપમેળે શોધાય છે અને નેટિવ V8 બાઇન્ડિંગ અસંગતતાઓ ટાળવા Turbopack ને અક્ષમ કરીને Webpack નો ઉપયોગ કરે છે. પ્રોડક્શન બિલ્ડ્સ (`bun run build`) Nodeની જેમ જ `OMNIROUTE_USE_TURBOPACK` ને ચોક્કસ રીતે અનુસરે છે: ડિફૉલ્ટ રૂપે Turbopack, અને Webpack સાથે બિલ્ડ કરવા માટે `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` તેને `--build-arg` તરીકે એક્સપોઝ કરે છે).
- **સમર્પિત Bun Dockerfile**: નેટિવ Bun પ્રોડક્શન ડિપ્લોયમેન્ટ્સ માટે મલ્ટી-સ્ટેજ `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Bun સાથે ઇન્સ્ટોલ કરીને ચલાવો
bun install
bun run dev
```

**🛠️ સ્રોતમાંથી**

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
# Nix flakes નો ઉપયોગ કરીને
nix develop
npm run dev

# અથવા devbox નો ઉપયોગ કરીને
devbox run npm run dev
```

📖 [Docker માર્ગદર્શિકા](docs/guides/DOCKER_GUIDE.md) — Compose પ્રોફાઇલ્સ, Caddy HTTPS, Cloudflare ટનલ્સ.

**🦭 Podman**

```bash
# 1. bind-mounted ડેટા ડિરેક્ટરી તૈયાર કરો
mkdir -p data

# 2. માત્ર Linux + સ્થાનિક rootless Podman માટે (remote Podman Machine ક્લાયન્ટનો ક્યારેય ઉપયોગ કરશો નહીં):
podman unshare chown 1000:1000 ./data

# 3. રનટાઇમ સંકેત સેટ કરો, સ્થાનિક Compose ઇમેજ બિલ્ડ કરો અને શરૂ કરો
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS અથવા Windows પર, Podman remote Podman Machine નો ઉપયોગ કરે છે: `podman unshare` છોડો અને
[ટોપોલૉજી-વિશિષ્ટ ડેટા ડિરેક્ટરી માર્ગદર્શન](../../../contrib/podman/README.md#data-directory-permissions-by-topology) અનુસરો.

📖 [Podman માર્ગદર્શિકા](../../../contrib/podman/README.md) — Compose બિલ્ડ્સ, Podman Machine અને
Linux/systemd Quadlet સેટઅપ.

**સ્થાનિક વિકાસ**

સ્રોત ચેકઆઉટમાં `npm ci` ચલાવો અને પછી `npm run setup:dev` ચલાવો. સેટઅપ કમાન્ડ
સમીક્ષિત dev ટૂલિંગ તૈયાર કરે છે, નેટિવ ડિપેન્ડન્સીઝ તપાસે છે, `.env` બનાવે અથવા અપડેટ કરે છે,
અને Husky hooks ઇન્સ્ટોલ કરે છે. ઍપને `npm run dev` સાથે શરૂ કરો.

ડૅશબોર્ડ વિનાના, headless રનટાઇમ માટે ઉપરની Docker `base` પ્રોફાઇલ અથવા
[Termux માર્ગદર્શિકા](docs/guides/TERMUX_GUIDE.md) નો ઉપયોગ કરો. CLI અને વેબ ડૅશબોર્ડ એક જ
પોર્ટ પર એક જ પ્રક્રિયા દ્વારા સર્વ કરવામાં આવે છે, તેથી હાલમાં અલગ CLI-only પૅકેજ નથી.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute કાર્યરત સ્થિતિમાં

<a id="video-guides"></a>

## વિડિયો માર્ગદર્શિકાઓ

સમુદાયના સર્જકોએ OmniRoute વિશે હજારો વિડિયો પ્રકાશિત કર્યા છે. તમને જેની જરૂર હોય તેની સાથે મેળ ખાતી સૂચિનો ઉપયોગ કરો.

### જો તમે કોઈને તેને સેટ અપ કરતા જોવાનું ઇચ્છતા હો

તાજેતરના માર્ગદર્શન વિડિયો. દરેક લિંકને 2026-11-16ના રોજ YouTubeના oEmbed એન્ડપોઇન્ટ સામે ચકાસવામાં આવી હતી.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| સર્જક                                                              | તેમાં શું આવરી લેવામાં આવ્યું છે                                    | પ્રકાશિત તારીખ | સ્નૅપશૉટ સમયે જોવાયેલી સંખ્યા |
| ----------------------------------------------------------------- | --------------------------------------------------------- | ------------- | ----------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code માટે મફત LLM API સાથે OmniRoute ઇન્સ્ટોલ અને ગોઠવો | 2026-11-04    |                  55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT અને Gemini ને OmniRoute સાથે જોડો                | 2026-10-23    |                   1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute મારફતે Hermes Agent ચલાવો (અરબીમાં)               | 2026-11-05    |                  12,711 |

### જો તમે સૌથી વધુ જોવાયેલા વિડિયો ઇચ્છતા હો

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

|   # | <img width="2000" height="0" alt=""> સર્જક                                        | પ્લેટફોર્મ        | પ્રકાશિત    | જાણીતા વ્યૂઝ |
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

સર્જકોના શીર્ષકો અને કૅપ્શન્સ તેમના પોતાના છે. કેટલાક OmniRouteની ખાતરી કરતાં વધુ વચનો આપે છે; તમને વાસ્તવમાં શું મળે તે પ્રદાતાની મર્યાદાઓ અને શરતો નક્કી કરે છે.

### જો તમને આંકડા જોઈએ

| <img width="2000" height="0" alt=""> પ્લેટફોર્મ |    વિડિઓઝ |     જાણીતા વ્યૂઝ |
| -------------------------------------------- | --------: | -------------: |
| YouTube                                      |     2,547 |     17,527,377 |
| Instagram                                    |       680 |     18,210,203 |
| TikTok                                       |       838 |     13,668,846 |
| **કુલ**                                       | **4,065** | **49,406,426** |

2026-12-23નો સ્નૅપશૉટ: **4,065 અનન્ય વિડિઓઝ** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 જાણીતા વ્યૂઝ**, **2,505 ચૅનલ્સ અને પ્રોફાઇલ્સ**. કેનોનિકલ URL દ્વારા ડુપ્લિકેટ્સને મર્જ કરવામાં આવે છે અને સૌથી વધુ ગણતરી જાળવવામાં આવે છે; હજી સુધી વ્યૂ કાઉન્ટ ન ધરાવતા વિડિઓઝની ગણતરી કરવામાં આવતી નથી. સંગ્રહનો સમય પ્લેટફોર્મ પ્રમાણે અલગ હોય છે.

### જો તમે વિડિઓ બનાવ્યો હોય

**OmniRoute વિશે વિડિઓ બનાવ્યો છે?** લિંક સાથે [ઇશ્યૂ](https://github.com/cheaper-inference/OmniRoute/issues/new) અથવા [ચર્ચા](https://github.com/cheaper-inference/OmniRoute/discussions) શરૂ કરો અને અમે તેને અહીં ઉમેરીશું.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# સમુદાય અને મદદ

> બધું એક જ સ્થળે — મેન્ટેનરને અનુસરો, સમુદાય સાથે વાતચીત કરો અથવા ઇશ્યૂ ખોલો.

| ચૅનલ                                      | ક્યાં / કેવી રીતે                                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — મેન્ટરને અનુસરો            | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                              |
| 🐙 **GitHub** — રિલીઝ અને ટિપ્સ માટે અનુસરો  | [@diegosouzapw](https://github.com/diegosouzapw)                                                                       |
| 💬 **Discord**                           | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                 |
| ✈️ **Telegram**                          | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                 |
| 🟢 **WhatsApp — 🌍 Global**              | [જૂથમાં જોડાઓ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                          |
| 🟢 **WhatsApp — 🇧🇷 Brasil**              | [જૂથમાં પ્રવેશો](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                          |
| 🌍 **વેબસાઇટ**                            | [omniroute.online](https://omniroute.online)                                                                           |
| 🌍 **🌍StHub OmniRoute Community (મફત)** | [પોર્ટલ sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                   |
| 📦 **સોર્સ કોડ**                          | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                               |
| 🐛 **બગની જાણ કરો**                      | [ઇશ્યૂ ખોલો](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info`નું આઉટપુટ જોડો                  |
| 🤝 **યોગદાન આપો**                        | [CONTRIBUTING.md](CONTRIBUTING.md) · [બ્રાન્ચિંગ અને રિલીઝ મોડેલ](docs/ops/BRANCHING_MODEL.md) · `good first issue` પસંદ કરો |
| 💚 **પ્રોજેક્ટને સમર્થન આપો**                 | [સમર્થન કરવાની રીતો ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)               |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## ટેક સ્ટૅક

`release/v3.8.56` પર [`package.json`](../../../package.json) માં જાહેર કર્યા મુજબ OmniRoute શેનાથી બનાવવામાં આવ્યું છે.

<table>
  <tr><th align="left">સ્તર</th><th align="left">ટેક્નોલોજી</th></tr>
  <tr><td nowrap><b>રનટાઇમ</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x, 22.22.2થી અને 24.xથી 26.x સુધી). Bun 1.4.5ને માત્ર કેટલીક બિલ્ડ સ્ક્રિપ્ટ ચલાવવા અને શ્રેષ્ઠ-પ્રયાસ સુસંગતતા માર્ગ માટે પિન કરવામાં આવ્યું છે; તે સપોર્ટેડ રનટાઇમ નથી</td></tr>
  <tr><td nowrap><b>ભાષા</b></td><td>ઍપ અને સ્ટ્રીમિંગ એન્જિન (<code>src/</code> અને <code>open-sse/</code>) માટે TypeScript 6; <code>omniroute</code> CLI <code>bin/</code>માં ES-module JavaScript છે</td></tr>
  <tr><td nowrap><b>ફ્રેમવર્ક</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, vendored Keak CI UI Kit (<code>packages/ui-kit</code>) સાથે</td></tr>
  <tr><td nowrap><b>ડેટાબેઝ</b></td><td>better-sqlite3 મારફતે WAL જર્નલિંગ સાથે SQLite, ડ્રાઇવર ફૉલબૅક ચેઇન સાથે — <code>src/lib/db/</code>માં 213 મોડ્યુલો, 281 માઇગ્રેશન્સ</td></tr>
  <tr><td nowrap><b>મેમરી</b></td><td>SQLite FTS5 full-text search + typed decay સાથે int8-quantized vector embeddings; વૈકલ્પિક Qdrant</td></tr>
  <tr><td nowrap><b>સ્કીમા</b></td><td>Zod 4 — API contracts અને MCP tool input/output validation</td></tr>
  <tr><td nowrap><b>પ્રોટોકોલ્સ</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 tools) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 client compatibility સાથે</td></tr>
  <tr><td nowrap><b>સ્ટ્રીમિંગ</b></td><td>Server-Sent Events (SSE) + WebSocket bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>કમ્પ્રેશન</b></td><td>15 બિલ્ટ-ઇન engines, જેમાં RTK, Caveman, LLMLingua-2 (ONNX, મૂળભૂત રીતે TinyBERT), headroom અને OmniGlyphનો સમાવેશ થાય છે</td></tr>
  <tr><td nowrap><b>ઑથેન્ટિકેશન અને સુરક્ષા</b></td><td>OAuth 2.0 (PKCE) + JWT + API keys + MCP scoped auth · વૈકલ્પિક Entra ID, OIDC અને TOTP sign-in · at rest AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>સ્ટેલ્થ</b></td><td>wreq-js — JA3 / JA4 TLS fingerprint impersonation, 3-level proxy</td></tr>
  <tr><td nowrap><b>સ્થિતિસ્થાપકતા</b></td><td>Provider circuit breaker, connection cooldown, model lockout, exponential backoff, adaptive admission</td></tr>
  <tr><td nowrap><b>લૉગિંગ</b></td><td>pino — request context સાથે structured JSON logs</td></tr>
  <tr><td nowrap><b>ટેસ્ટિંગ</b></td><td>Node.js test runner + Vitest + Playwright — <code>tests/</code> હેઠળ 9,500+ test files (unit, integration, E2E, security, ecosystem)</td></tr>
  <tr><td nowrap><b>પ્લૅટફૉર્મ્સ</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) મારફતે npm publish અને release સમયે Docker Hub images</td></tr>
  <tr><td nowrap><b>લિંક્સ</b></td><td><a href="https://omniroute.online">વેબસાઇટ</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## દસ્તાવેજીકરણ

અનુવાદો સિવાય [`docs/`](docs/) માં રહેલી દરેક Markdown ફાઇલ નીચે લિંક કરવામાં આવી છે, ઉપરાંત રિપોઝિટરીમાં અન્યત્ર રહેલા દસ્તાવેજો (contributing guide, changelog, package READMEs, OpenAPI ફાઇલ) પણ સામેલ છે. શોધી શકાય તેવું ઇન્ડેક્સ [`docs/README.md`](../../README.md) છે. 66 ભાષાઓમાં અનુવાદો [`docs/i18n/`](../README.md) માં છે.

| જો તમે…                                                | <img width="2000" height="0" alt=""> પહેલાં વાંચો             | પછી જુઓ                          |
| ----------------------------------------------------- | ---------------------------------------------------------- | ------------------------------- |
| OmniRoute માટે નવા હોવ                                 | [દસ્તાવેજીકરણ ઇન્ડેક્સ](../../README.md)                        | [13 દસ્તાવેજો](#docs-start)       |
| સર્વર ડિપ્લોય અથવા સંચાલિત કરી રહ્યા હોવ                  | [Docker માર્ગદર્શિકા](docs/guides/DOCKER_GUIDE.md)           | [24 દસ્તાવેજો](#docs-deploy)      |
| વિનંતીઓ કેવી રીતે રૂટ થાય છે તે નિયંત્રિત કરવા માંગતા હોવ      | [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)            | [20 દસ્તાવેજો](#docs-routing)     |
| ખર્ચ અને ક્વોટા ટ્રૅક કરવા માંગતા હોવ                       | [ખર્ચ અને વપરાશ ટ્રૅકિંગ](docs/guides/COST_TRACKING.md)         | [10 દસ્તાવેજો](#docs-usage)       |
| ચોક્કસ પ્રોવાઇડર સાથે કનેક્ટ થઈ રહ્યા હોવ                   | [પ્રોવાઇડર સંદર્ભ](docs/reference/PROVIDER_REFERENCE.md)      | [33 દસ્તાવેજો](#docs-providers)   |
| ટોકન બચાવવા અથવા સંદર્ભ ઉમેરવા માંગતા હોવ                 | [કમ્પ્રેશન માર્ગદર્શિકા](docs/compression/COMPRESSION_GUIDE.md) | [11 દસ્તાવેજો](#docs-compression) |
| કોડિંગ ટૂલ અથવા omniroute CLI નો ઉપયોગ કરતા હોવ         | [CLI ઇન્ટિગ્રેશન્સ](docs/guides/CLI-INTEGRATIONS.md)           | [17 દસ્તાવેજો](#docs-cli)         |
| API સામે બિલ્ડ કરી રહ્યા હોવ                             | [API સંદર્ભ](docs/reference/API_REFERENCE.md)                | [17 દસ્તાવેજો](#docs-api)         |
| OmniRoute ને વિસ્તૃત કરવા અથવા તેનો ટ્રાફિક જોવા માંગતા હોવ | [પ્લગિન માર્કેટપ્લેસ](docs/frameworks/PLUGIN_MARKETPLACE.md)    | [16 દસ્તાવેજો](#docs-extend)      |
| અપસ્ટ્રીમ ટ્રાફિકને પ્રોક્સી દ્વારા રૂટ કરતા હોવ              | [પ્રોક્સી માર્ગદર્શિકા](docs/ops/PROXY_GUIDE.md)               | [6 દસ્તાવેજો](#docs-network)      |
| સુરક્ષાની સમીક્ષા કરી રહ્યા હોવ                           | [સુરક્ષા નીતિ](SECURITY.md)                                  | [17 દસ્તાવેજો](#docs-security)    |
| કોડ સમજવા માંગતા હોવ                                   | [આર્કિટેક્ચર](docs/architecture/ARCHITECTURE.md)              | [10 દસ્તાવેજો](#docs-internals)   |
| યોગદાન આપવા માંગતા હોવ                                 | [યોગદાન માર્ગદર્શિકા](CONTRIBUTING.md)                       | [25 દસ્તાવેજો](#docs-project)     |
| એસેટ સંબંધિત નોંધો શોધી રહ્યા હોવ                          | [ફ્લેગ આઇકન્સ](../../assets/flags/README.md)                  | [1 દસ્તાવેજ](#docs-records)       |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### જો તમે OmniRoute માટે નવા હોવ

ઇન્સ્ટોલ કરો, પ્રથમ પ્રોવાઇડરને કનેક્ટ કરો અને ડૅશબોર્ડ શીખો. વિષય: **પ્રારંભ કરવું**.

| દસ્તાવેજ                                                            | <img width="2000" height="0" alt=""> તે કયા પ્રશ્નોના જવાબ આપે છે                 | ફાઇલ                                       |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| [દસ્તાવેજીકરણ ઇન્ડેક્સ](../../README.md)                               | સંપૂર્ણ દસ્તાવેજીકરણ સંગ્રહનો હેતુ અનુસાર ગોઠવાયેલ નેવિગેબલ ઇન્ડેક્સ                         | `docs/README.md`                           |
| [ઝડપી શરૂઆત માર્ગદર્શિકા](docs/getting-started/QUICK-START.md)       | ઇન્સ્ટોલ કરો, યોગ્ય પ્રોવાઇડરને કનેક્ટ કરો અને તમારા IDE ને OmniRoute તરફ નિર્દેશિત કરો | `docs/getting-started/QUICK-START.md`      |
| [પ્રોવાઇડર્સ માર્ગદર્શિકા](docs/getting-started/PROVIDERS-GUIDE.md)   | પ્રોવાઇડર શું છે અને AI મોડલ્સને OmniRoute સાથે કેવી રીતે કનેક્ટ કરવા                    | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [ફ્રી ટિયર્સ માર્ગદર્શિકા](docs/getting-started/FREE-TIERS-GUIDE.md)  | પ્રોવાઇડરની મફત ઍક્સેસ કેવી રીતે કાર્ય કરે છે અને તેને જવાબદારીપૂર્વક કેવી રીતે જોડવી       | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo માર્ગદર્શિકા](docs/getting-started/AUTO-COMBO-GUIDE.md) | દરેક વિનંતી માટે OmniRoute ને મોડલ પસંદ કરવા દેવાનો શરૂઆતનો પરિચય                   | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [વેબ કૂકી પ્રોવાઇડર્સ](docs/getting-started/WEB-COOKIE-GUIDE.md)      | API કી ને બદલે તમારા હાલના બ્રાઉઝર સત્ર દ્વારા AI સેવાનો ઉપયોગ કરો                 | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [સેલ્ફ-હોસ્ટ માર્ગદર્શિકા](../../getting-started/SELF_HOST_GUIDE.md)   | Docker Compose સાથે પાંચ મિનિટમાં સેલ્ફ-હોસ્ટેડ ડિપ્લોયમેન્ટ                           | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [વપરાશકર્તા માર્ગદર્શિકા](docs/guides/USER_GUIDE.md)                 | પ્રોવાઇડર્સ, કોમ્બોઝ, CLI ઇન્ટિગ્રેશન અને ડિપ્લોયમેન્ટ                                 | `docs/guides/USER_GUIDE.md`                |
| [સેટઅપ માર્ગદર્શિકા](docs/guides/SETUP_GUIDE.md)                     | દરેક ઇન્સ્ટોલ પદ્ધતિ, CLI ટૂલ કન્ફિગરેશન, MCP/A2A સેટઅપ અને ટાઇમઆઉટ ટ્યુનિંગ             | `docs/guides/SETUP_GUIDE.md`               |
| [ફીચર્સ ગૅલેરી](docs/guides/FEATURES.md)                             | ડૅશબોર્ડના દરેક વિભાગની દૃશ્યાત્મક મુલાકાત                                          | `docs/guides/FEATURES.md`                  |
| [ટિયર્સ](docs/guides/TIERS.md)                                     | રૂટિંગ માટે પ્રોવાઇડર્સને ત્રણ આર્થિક ટિયર્સમાં કેવી રીતે જૂથબદ્ધ કરવામાં આવે છે              | `docs/guides/TIERS.md`                     |
| [સમસ્યા નિવારણ](docs/guides/TROUBLESHOOTING.md)                    | ઇન્સ્ટોલ ચેતવણીઓ સહિત સામાન્ય સમસ્યાઓ અને તેમના ઉકેલો                                | `docs/guides/TROUBLESHOOTING.md`           |
| [અનઇન્સ્ટોલ માર્ગદર્શિકા](docs/guides/UNINSTALL.md)                   | દરેક ઇન્સ્ટોલ પદ્ધતિ માટે સંપૂર્ણપણે દૂર કરવાની રીત                                    | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### જો તમે સર્વર ડિપ્લોય અથવા સંચાલિત કરી રહ્યા હોવ

લૅપટોપ, VPS, કન્ટેનર પ્લેટફોર્મ અથવા ફોન પર OmniRoute ચલાવો અને તેને ગોઠવો. વિષય: **ઇન્સ્ટોલ, ડિપ્લોય અને ગોઠવણી**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                      | તે કયા પ્રશ્નોના જવાબ આપે છે                                              | ફાઇલ                                      |
| ---------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------- |
| [Docker માર્ગદર્શિકા](docs/guides/DOCKER_GUIDE.md)                 | Docker run, Compose પ્રોફાઇલ્સ, Caddy HTTPS, ટનલ્સ અને ઇમેજ ટૅગ્સ           | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman માર્ગદર્શિકા](../../../contrib/podman/README.md)           | Podman compose અને Quadlet systemd એકીકરણ, SELinux નોંધો               | `contrib/podman/README.md`                |
| [Headless Linux VPS બંડલ](../../../contrib/vps/README.md)         | ડેસ્કટૉપ વિના Linux VPS પર પ્રકાશિત સર્વર ઇમેજ ચલાવો                      | `contrib/vps/README.md`                   |
| [Windows સહાયક સ્ક્રિપ્ટ્સ](../../../contrib/windows/README.md)      | Windows સોર્સ ચેકઆઉટમાંથી OmniRoute ચલાવવા માટે ડબલ-ક્લિક સ્ક્રિપ્ટ્સ         | `contrib/windows/README.md`               |
| [VM ડિપ્લોયમેન્ટ](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare ડિપ્લોયમેન્ટ, શરૂઆતથી અંત સુધી                     | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io ડિપ્લોયમેન્ટ](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | સતત સ્ટોરેજ સાથે Fly.io પર ડિપ્લોય કરો                                   | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes ડિપ્લોયમેન્ટ](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | k3s અને k8s માટે Kustomize ઓવરલે, ઉપરાંત Helm ચાર્ટ                       | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless મોડ](../../guides/HEADLESS.md)                         | ડેશબોર્ડ વિના માત્ર `/v1/*` પ્રૉક્સી ચલાવો                                | `docs/guides/HEADLESS.md`                 |
| [Electron ડેસ્કટૉપ માર્ગદર્શિકા](docs/guides/ELECTRON_GUIDE.md)      | Windows, macOS અને Linux માટે ડેસ્કટૉપ ઍપ                                | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron ઍપ સોર્સ](../../../electron/README.md)                  | ડેસ્કટૉપ રૅપર કેવી રીતે બનાવવામાં અને પૅક કરવામાં આવે છે                        | `electron/README.md`                      |
| [Termux માર્ગદર્શિકા](docs/guides/TERMUX_GUIDE.md)                 | Android પર OmniRoute ને headless સર્વર તરીકે ચલાવો                      | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA માર્ગદર્શિકા](docs/guides/PWA_GUIDE.md)                       | ડેશબોર્ડને Progressive Web App તરીકે ઇન્સ્ટોલ કરો                          | `docs/guides/PWA_GUIDE.md`                |
| [સ્થાનિક Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)    | હોસ્ટ પર Ollama ચલાવીને Docker માં OmniRoute                            | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)       | સ્થાનિક પ્રોવાઇડર તરીકે Docker Model Runner નો ઉપયોગ કરો                | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [બ્રાઉઝર-લૉગિન કન્ટેનર](../../../docker/vnc-browser/README.md)      | ઇન્ટરેક્ટિવ વેબ લૉગિનની જરૂર ધરાવતા પ્રોવાઇડર્સ માટે અલગ બ્રાઉઝર              | `docker/vnc-browser/README.md`            |
| [રિમોટ મોડ](docs/guides/REMOTE-MODE.md)                          | સ્કોપ કરેલા ટોકન્સ સાથે તમારા લૅપટોપ CLI પરથી રિમોટ OmniRoute નિયંત્રિત કરો | `docs/guides/REMOTE-MODE.md`              |
| [ટનલ્સ માર્ગદર્શિકા](docs/ops/TUNNELS_GUIDE.md)                     | ટનલ્સ દ્વારા સ્થાનિક સર્વરને જાહેરમાં ઉપલબ્ધ કરો                             | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis પ્રોડક્શન ગોઠવણી](docs/ops/REDIS_PRODUCTION_CONFIG.md)      | કૅશ, એફિનિટી અને મલ્ટિ-ઇન્સ્ટન્સ સેટઅપ માટે વૈકલ્પિક Redis                     | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [ડેટાબેઝ માર્ગદર્શિકા](docs/ops/DATABASE_GUIDE.md)                   | સ્કીમા, માઇગ્રેશન અને ડેટાબેઝ ઑપરેશન્સ                                       | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite રનટાઇમ](docs/ops/SQLITE_RUNTIME.md)                      | સ્ટાર્ટઅપ સમયે SQLite ડ્રાઇવર કેવી રીતે ઉકેલવામાં આવે છે                       | `docs/ops/SQLITE_RUNTIME.md`              |
| [એન્વાયર્નમેન્ટ વેરિએબલ્સ](docs/reference/ENVIRONMENT.md)              | દરેક `.env` વેરિએબલ અને તેનું ડિફૉલ્ટ                                       | `docs/reference/ENVIRONMENT.md`           |
| [ફીચર ફ્લૅગ્સ](docs/reference/FEATURE_FLAGS.md)                     | રનટાઇમ ટૉગલ્સ અને તેમને કેવી રીતે બદલવા                                    | `docs/reference/FEATURE_FLAGS.md`         |
| [મેનેજમેન્ટ ઑથેન્ટિકેશન](docs/guides/MANAGEMENT-AUTH.md)                | મેનેજમેન્ટ રૂટ્સને અધિકૃત કરી શકતા ચાર ક્રેડેન્શિયલ પરિવારો                      | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n માર્ગદર્શિકા](docs/guides/I18N.md)                           | 67 ભાષાઓ માટે સપોર્ટ, અનુવાદ વર્કફ્લો અને RTL                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### જો તમે વિનંતીઓ કેવી રીતે રૂટ કરવામાં આવે છે તે નિયંત્રિત કરવા માંગતા હો

કોમ્બોઝ, વ્યૂહરચનાઓ, ફૉલબૅક્સ અને સ્થિતિસ્થાપકતાની ત્રણ પદ્ધતિઓ. વિષય: **રૂટિંગ, કોમ્બોઝ અને સ્થિતિસ્થાપકતા**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                          | તે કયા પ્રશ્નનો જવાબ આપે છે                                               | ફાઇલ                                            |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------- |
| [ઑટો-કોમ્બો એન્જિન](docs/routing/AUTO-COMBO.md)                        | સ્કોરિંગ પરિબળો, વ્યૂહરચનાઓ, મોડ પૅક્સ અને સ્વ-ઉપચાર                         | `docs/routing/AUTO-COMBO.md`                    |
| [સબ્સ્ક્રિપ્શન-પ્રથમ રૂટિંગ](docs/routing/SUBSCRIPTION_LADDER.md)           | ચૂકવેલ કનેક્શનો પહેલાં પ્લાનમાં સમાવિષ્ટ કનેક્શનોને પ્રાધાન્ય આપવું                  | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                 | જે લક્ષ્ય મફત છે તેની ચકાસણી ન થઈ શકે તેને નકારવું                             | `docs/routing/STRICT_ZERO_COST.md`              |
| [ક્વોટા શેરિંગ એન્જિન](docs/routing/QUOTA_SHARE.md)                      | શેર કરેલા એકાઉન્ટના સમય-આધારિત ક્વોટાને કીઓ વચ્ચે વહેંચવું                      | `docs/routing/QUOTA_SHARE.md`                   |
| [API-કી કનેક્શન પસંદગી](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | દરેક પ્રોજેક્ટને ફૉલબૅક સાથે તેના પોતાના પ્રાથમિક એકાઉન્ટ પર રૂટ કરવું            | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [મોડલ એક્સપોઝર મંજૂર/નામંજૂર સૂચિ](docs/routing/MODEL_EXPOSURE_LIST.md)    | `/v1/models` કયા મોડલોની જાહેરાત કરે છે તે પસંદ કરવું                       | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [મોડલ ઇન્ટેલિજન્સ](../../routing/MODEL_INTELLIGENCE.md)                 | રૂટિંગ દ્વારા ઉપયોગમાં લેવાતો સમુદાય-આધારિત ELO ગુણવત્તા સંકેત                 | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [રીઝનિંગ રૂટિંગ](docs/routing/REASONING_ROUTING.md)                     | રીઝનિંગની જરૂરિયાતો અનુસાર રૂટ કરતા નિયમો                                | `docs/routing/REASONING_ROUTING.md`             |
| [રીઝનિંગ રીપ્લે](docs/routing/REASONING_REPLAY.md)                      | અનુગામી ટર્ન પર તેની જરૂરિયાત ધરાવતા પ્રોવાઇડર્સને રીઝનિંગ સામગ્રી ફરી ચલાવવી | `docs/routing/REASONING_REPLAY.md`              |
| [નિર્ધારિત રૂટિંગ](../../routing/DETERMINISTIC_ROUTING.md)              | સ્વ-હોસ્ટેડ એન્ટ્રી માટેની નિર્ધારિત વ્યૂહરચનાઓ                               | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [સ્વ-હોસ્ટેડ OpenAI એન્ટ્રી](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)   | `/v1/chat/completions` ને તમારા પોતાના OpenAI-સુસંગત સર્વર્સ પર રૂટ કરવું    | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [માન્ય ખાલી ટર્ન્સ](../../routing/EMPTY_TURNS.md)                       | દેખાતું લખાણ ન ધરાવતા આસિસ્ટન્ટ ટર્ન્સ કેવી રીતે જાળવવામાં આવે છે                | `docs/routing/EMPTY_TURNS.md`                   |
| [કેઓસ મોડ](docs/guides/CHAOS-MODE.md)                                 | એક જ કાર્યને એકસાથે અનેક પ્રોવાઇડર્સને મોકલવું                                | `docs/guides/CHAOS-MODE.md`                     |
| [થિંકિંગ બજેટ](docs/guides/THINKING_BUDGET.md)                          | પ્રોવાઇડર્સ સુધી પહોંચતી વખતે ક્લાયન્ટના થિંકિંગ અને રીઝનિંગ પરિમાણોને ફરી લખવા  | `docs/guides/THINKING_BUDGET.md`                |
| [રેઝિલિયન્સ માર્ગદર્શિકા](docs/architecture/RESILIENCE_GUIDE.md)         | સર્કિટ બ્રેકર, કનેક્શન કૂલડાઉન અને મોડલ લૉકઆઉટ                              | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [અનુકૂલનશીલ રૂટિંગ](docs/architecture/ADAPTIVE_ROUTING.md)               | રૂટિંગ ઇવેન્ટ્સ, ગુણવત્તા પ્રતિસાદ અને સમજાવટક્ષમતા                            | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [એડમિશન લેન](docs/architecture/admission-lanes.md)                    | બે લેન સિસ્ટમ્સ, દરેકને શું નિયંત્રિત કરે છે અને તે ક્યાં રિપોર્ટ કરે છે                | `docs/architecture/admission-lanes.md`          |
| [રૂટિંગ નીતિ](docs/OMNIROUTE_ROUTING_POLICY.md)                        | ફાળવણી, હેલ્થ, ક્વોટા અને લેટન્સીના નિયમો કયા ક્રમમાં લાગુ પડે છે               | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [પ્રોવાઇડર ફેલઓવર](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                | પુનઃપ્રયાસના નિર્ણયો પહેલાં નિષ્ફળતાઓનું વર્ગીકરણ કેવી રીતે થાય છે               | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [ફાળવણી હેન્ડઑફ](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                 | ફાળવણી અને પ્રોવાઇડર ક્વોટા વચ્ચેનો તફાવત                                 | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### જો તમે ખર્ચ અને ક્વોટાને ટ્રૅક કરવા માંગતા હો

ખર્ચનો અંદાજ, ક્વોટા ટ્રૅકિંગ, ટીમ બજેટ્સ અને ફ્રી-ટિયર ડેટા. વિષય: **ઉપયોગ, ક્વોટા અને ખર્ચ**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                        | તે કયા પ્રશ્નનો જવાબ આપે છે                                                       | ફાઇલ                                       |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------ |
| [ખર્ચ અને વપરાશ ટ્રેકિંગ](docs/guides/COST_TRACKING.md)                 | વિનંતીની કિંમતનો અંદાજ કેવી રીતે લગાવવામાં આવે છે, નોંધવામાં આવે છે અને અહેવાલ આપવામાં આવે છે | `docs/guides/COST_TRACKING.md`             |
| [વપરાશ, ક્વોટા અને ખર્ચ](docs/guides/USAGE_QUOTA_GUIDE.md)            | વપરાશ વિશ્લેષણ, ક્વોટા કાર્ડ્સ અને પ્રતિ-કી મર્યાદાઓ                                 | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [ટીમ ખર્ચ કેન્દ્રો](../../guides/TEAM_COST_CENTERS.md)                 | વહેંચાયેલા બજેટ સાથે એક બિલિંગ માલિક હેઠળ કીઓને જૂથબદ્ધ કરવી                           | `docs/guides/TEAM_COST_CENTERS.md`         |
| [કી ટેમ્પ્લેટ્સ](../../guides/KEY-TEMPLATES.md)                         | API કી સેટિંગ્સના ફરીથી ઉપયોગ કરી શકાય તેવા, સિક્રેટ-મુક્ત સ્નેપશોટ્સ                   | `docs/guides/KEY-TEMPLATES.md`             |
| [કૅશ્ડ ઇનપુટ રિપોર્ટિંગ](../../ops/CACHED_INPUT_REPORTING.md)           | કૅશ-રીડ ટોકન્સ વિશ્લેષણમાં કેવી રીતે દર્શાવવામાં આવે છે                                 | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [ક્વોટા ટેલિમેટ્રી](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                 | પ્રોવાઇડર ક્વોટા ટેલિમેટ્રી વિરુદ્ધ હિસાબકિતાબ                                      | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [મફત સ્તરો અને મફત-ટોકન બજેટ](docs/reference/FREE_TIERS.md)           | પ્રકાશિત ક્વોટા ધરાવતા 34 પૂલ્સ અને મફત ઍક્સેસ ધરાવતી કૅટલૉગની 369 પંક્તિઓ             | `docs/reference/FREE_TIERS.md`             |
| [મફત પ્રોવાઇડર રેન્કિંગ્સ](docs/guides/FREE_PROVIDER_RANKINGS.md)       | મફત પ્રોવાઇડર્સ માટે Arena ELO રેન્કિંગ્સ અને વાસ્તવિક-ટ્રાફિક વિશ્વસનીયતા              | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [મોનિટરિંગ અને ઑબ્ઝર્વેબિલિટી](docs/ops/MONITORING_GUIDE.md)            | હેલ્થ એન્ડપોઇન્ટ્સ, મેટ્રિક્સ અને લૉગ્સ                                                | `docs/ops/MONITORING_GUIDE.md`             |
| [મોનિટરિંગ અને ખર્ચ નેવિગેશન](docs/architecture/MONITORING_SECTIONS.md) | મોનિટરિંગ અને ખર્ચ પૃષ્ઠોની રચના                                                  | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### જો તમે કોઈ ચોક્કસ પ્રોવાઇડરને કનેક્ટ કરી રહ્યા હોવ

વિશિષ્ટ સેટઅપ ધરાવતા પ્રોવાઇડર્સ માટે પ્રોવાઇડર કૅટલૉગ અને માર્ગદર્શિકાઓ. વિષય: **પ્રોવાઇડર્સ**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                                | તે કયા પ્રશ્નનો જવાબ આપે છે                                                | ફાઇલ                                               |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------- |
| [પ્રોવાઇડર સંદર્ભ](docs/reference/PROVIDER_REFERENCE.md)                      | નોંધાયેલા દરેક પ્રોવાઇડરનો જનરેટ થયેલો કેટલોગ                                | `docs/reference/PROVIDER_REFERENCE.md`             |
| [દૂર કરાયેલા પ્રોવાઇડર્સ](docs/reference/REMOVED_PROVIDERS.md)                 | ઓપરેટરની વિનંતી પર દૂર કરાયેલા પ્રોવાઇડર્સ                                  | `docs/reference/REMOVED_PROVIDERS.md`              |
| [પ્રોવાઇડર પ્લગઇન મેનિફેસ્ટ](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)        | JSON-સુરક્ષિત પ્રોવાઇડર ક્ષમતા મેનિફેસ્ટ                                     | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                      | Claude Code એકાઉન્ટ મારફતે Claude મોડલ્સ સર્વ કરવું                         | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code સેટઅપ ટોકન](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)        | `claude setup-token` ટોકન સાથે કનેક્ટ કરવું                                | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                 | પ્રમાણિત claude.ai સત્ર મારફતે OpenAI-ફોર્મેટ વિનંતીઓ                       | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                       | ChatGPT Web મારફતે Codex Responses ટર્ન્સને બ્રિજ કરવું                      | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web સતત CDP પ્રોફાઇલ](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md)  | સતત Chrome DevTools પ્રોફાઇલનો પુનઃઉપયોગ કરવો                           | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server પ્રોવાઇડર](docs/guides/CODEX-APP-SERVER-PROVIDER.md)      | OmniRoute મારફતે OpenAI Codex વાપરવાની બે રીતો                          | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                        | પ્રાયોગિક Copilot પ્રોવાઇડર અને તેની નીતિ સંબંધિત મર્યાદાઓ                   | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                    | Microsoft 365 Copilot મારફતે OpenAI-ફોર્મેટ વિનંતીઓ                       | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API કી અને CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)           | IDE સત્ર વિના Cursor ને OmniRoute પાછળ મૂકવું                              | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker માં Cursor](docs/providers/CURSOR-DOCKER.md)                        | OmniRoute કન્ટેનરમાં ચાલે ત્યારે Cursor પ્રોવાઇડર સેટઅપ                       | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor ઇમેજ જનરેશન](docs/providers/CURSOR_IMAGE.md)                         | `/v1/images/generations` પર Cursor પ્લાનની ઇમેજો                        | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker માં Zed](docs/providers/ZED-DOCKER.md)                              | OmniRoute કન્ટેનરમાં ચાલે ત્યારે Zed એકાઉન્ટ આયાત                            | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity ઓનબોર્ડિંગ](docs/guides/ANTIGRAVITY-ONBOARDING.md)              | Google One AI (Antigravity) એકાઉન્ટ્સને કનેક્ટ કરવું                         | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro સેટઅપ](docs/guides/KIRO_SETUP.md)                                     | Kiro (AWS-હોસ્ટેડ કોડિંગ સહાયક) એકાઉન્ટ્સ ઉમેરવા                            | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                               | AgentRouter Anthropic-સુસંગત રિલે સેટઅપ કરવું                               | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba અને Qwen પરિવાર](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md) | Alibaba અને Qwen પ્રોવાઇડર પરિવારો કેવી રીતે વિભાજિત છે                    | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                        | ChatPlayground ના Azure, LMSYS અને Perplexity એન્ડપોઇન્ટ્સ મારફતે રૂટ કરવું   | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                              | બાહ્ય રીતે હોસ્ટ કરાયેલ OpenAI-સુસંગત ગેટવે                                   | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                            | મેનેજ કરાયેલા MiniMax સબ્સ્ક્રિપ્શન ગેટવે મારફતે ચેટ રૂટ કરવી                     | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate અને Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)           | Free-LLM ડિરેક્ટરીમાંથી ઉમેરાયેલા ચેટ પ્રોવાઇડર્સ                             | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth મીડિયા](../../providers/grok-cli-media.md)               | Grok Build કનેક્શન મારફતે ઇમેજ, વિડિયો અને સ્પીચ                            | `docs/providers/grok-cli-media.md`                 |
| [Grok ઇમેજ જનરેશન](../../guides/GROK_IMAGES.md)                              | `/v1/images/generations` પર Grok ઇમેજો                                 | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode ઇમેજ ઇનપુટ](../../ops/ZCODE_IMAGES.md)                                | ZCode એક્ઝિક્યુટર માટે મૂળ ઇમેજ બ્લોક્સ                                       | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                         | OmniRouteના Anthropic એન્ડપોઇન્ટ દ્વારા વાસ્તવિક Claude Code રનટાઇમ ચલાવો | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                        | વૈકલ્પિક fal મલ્ટિમોડલ મોડેલ API                                          | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                    | OpenAI ફોર્મેટમાં વાત ન કરતા JSON એન્ડપોઇન્ટ્સ સાથે કનેક્ટ કરો                 | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)          | એક ફાઇલમાંથી અનેક API-કી કનેક્શન બનાવો                                    | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)   | વેબ-પ્રોવાઇડર સત્રોને સિંક્રનાઇઝ રાખો                                       | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)   | સત્ર કૂકીઝને સિંક્રનાઇઝ કરતું Chrome એક્સ્ટેન્શન અને લૂપબેક બ્રિજ                    | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                | મોડેલ ઉમેરતા પહેલાં `omniroute models test-add` ચલાવો                     | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### જો તમે ટોકન્સ બચાવવા અથવા સંદર્ભ ઉમેરવા માંગતા હો

પ્રોમ્પ્ટ કમ્પ્રેશન એન્જિનો, સંદર્ભ સ્રોતો અને કાયમી મેમરી. વિષય: **કમ્પ્રેશન, સંદર્ભ અને મેમરી**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                                  | તે કયા પ્રશ્નોના જવાબ આપે છે                                | ફાઇલ                                             |
| ---------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | મોડ્સ, ટ્રિગર અને સક્રિય કમ્પ્રેશન પાઇપલાઇન                   | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | એન્જિન કોન્ટ્રાક્ટ, સ્ટૅક્ડ પાઇપલાઇન અને ડેશબોર્ડ/API/MCP સપાટીઓ | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | કમાન્ડ-આઉટપુટ કમ્પ્રેશન, ફિલ્ટર્સ અને કાચા આઉટપુટની પુનઃપ્રાપ્તિ   | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Caveman અને RTK માટે JSON નિયમ-પૅક સ્કીમા                  | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | ભાષા શોધ અને Caveman નિયમ-પૅક લેખન                        | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | પાઇપલાઇનમાં તમારું પોતાનું એન્જિન અથવા પગલું ઉમેરો              | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | Anthropicને સોંપાયેલ Claude-માત્ર સંદર્ભ વ્યવસ્થાપન            | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | FTS5 અને વેક્ટર્સ સાથેની કાયમી સંવાદાત્મક મેમરી                | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | ટેક્સ્ટ ફાઇલોની એક મંજૂર ડિરેક્ટરીને સંદર્ભ તરીકે ઉપલબ્ધ કરાવો     | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | Notion વર્કસ્પેસનો સંદર્ભ સ્રોત તરીકે ઉપયોગ કરો               | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Obsidian વૉલ્ટનો સંદર્ભ સ્રોત તરીકે ઉપયોગ કરો               | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### જો તમે કોડિંગ ટૂલ અથવા omniroute CLIનો ઉપયોગ કરો છો

કોડિંગ CLI અને એડિટર્સ ગોઠવો અને `omniroute` કમાન્ડનો ઉપયોગ કરો. વિષય: **CLI ટૂલ્સ અને કોડિંગ એજન્ટ્સ**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                                | તે કયા પ્રશ્નોના જવાબ આપે છે                                            | ફાઇલ                                          |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------- |
| [CLI ઇન્ટિગ્રેશન્સ](docs/guides/CLI-INTEGRATIONS.md)                           | દરેક સપોર્ટેડ ટૂલ માટે `setup-*`, `configure` અને `run`                  | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI ટૂલ્સ સંદર્ભ](docs/reference/CLI-TOOLS.md)                                | કોડિંગ CLI અને એડિટર્સ માટે દરેક ટૂલની સેટઅપ નોંધો                         | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code ગોઠવણી](docs/guides/CLAUDE-CODE-CONFIGURATION.md)             | Claude Code ને સ્થાનિક અથવા રિમોટ OmniRoute તરફ નિર્દેશિત કરો          | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI ગોઠવણી](docs/guides/CODEX-CLI-CONFIGURATION.md)                 | OmniRoute ને બેકએન્ડ તરીકે ઉપયોગ કરીને Codex CLI વાપરો                  | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode ઇન્ટિગ્રેશન](docs/frameworks/OPENCODE.md)                           | OpenCode OmniRouteના કેટલોગને કેવી રીતે વાંચે છે                          | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 પ્લગઇન](docs/guides/OPENCODE-V2-PLUGIN.md)                     | `@omniroute/opencode-plugin-v2` ઇન્સ્ટોલ અને ગોઠવો                    | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 પેકેજ](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 પ્લગઇન માટેનું પેકેજ README                                  | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin પેકેજ](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 પ્લગઇન માટેનું પેકેજ README                                  | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider પેકેજ](../../../@omniroute/opencode-provider/README.md)   | OpenCode માટેનું લેગસી કન્ફિગરેશન જનરેટર                                  | `@omniroute/opencode-provider/README.md`      |
| [OpenCode સેશન ઓળખ](../../reference/OPENCODE-SESSION-IDENTITY.md)           | OpenCode ના વાર્તાલાપના ids વિવિધ ટર્ન દરમિયાન કેવી રીતે જાળવવામાં આવે છે | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)        | VS Codeના મૂળ Copilot Chat પિકરમાં OmniRoute મોડલ્સ                   | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI કમ્પેનિયન](../../guides/CLI-COMPANION.md)                               | CLI માટે માત્ર-કૉપી ડેશબોર્ડ કમ્પેનિયન                                   | `docs/guides/CLI-COMPANION.md`                |
| [CLI મોડલ કેટલોગ](../../guides/CLI-MANUAL-MODELS.md)                        | કેટલોગ વાંચો અને CLIમાંથી મેન્યુઅલ મોડલ મેટાડેટા મેનેજ કરો                    | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI લૉન્ચ કોન્ટ્રાક્ટ્સ](docs/guides/CLI-LAUNCH-CONTRACTS.md)                  | CLI ids, લૉન્ચ અને ગોઠવણી માટેનું શેર કરેલું મેનિફેસ્ટ                         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI સ્મોક ટેસ્ટ્સ](../../guides/CLI-SMOKE-TESTS.md)                           | ઇન્સ્ટોલ કરેલા કોડિંગ CLI માટેનું અલગ કરેલું હાર્નેસ                           | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI ગોઠવણી પ્રીવ્યૂઝ](../../security/CLI-CONFIGURATION.md)                   | કન્ફિગરેશન પ્રીવ્યૂ અને લખાણને કેવી રીતે અધિકૃત કરવામાં આવે છે                  | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID ટોકન](docs/security/CLI_TOKEN.md)                          | CLI કમાન્ડ્સ સ્થાનિક મેનેજમેન્ટ API સાથે કેવી રીતે ઑથેન્ટિકેટ થાય છે             | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### જો તમે API સામે બિલ્ડ કરી રહ્યા હો

HTTP API, OpenAPI, MCP, A2A, ACP અને ક્લાઉડ એજન્ટ્સ. વિષય: **APIs અને એજન્ટ પ્રોટોકોલ્સ**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                           | તે કયા પ્રશ્નોના જવાબ આપે છે                                    | ફાઇલ                                       |
| --------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| [API સંદર્ભ](docs/reference/API_REFERENCE.md)                           | જાહેર `/v1` સપાટી અને સૌથી વધુ ઉપયોગમાં લેવાતા મેનેજમેન્ટ એન્ડપૉઇન્ટ્સ | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI વિશિષ્ટીકરણ](../../openapi.yaml)                              | મશીન-વાંચનીય OpenAPI 3.1 વિશિષ્ટીકરણ                         | `docs/openapi.yaml`                        |
| [OpenAI સુસંગતતા](../../reference/OPENAI_COMPATIBILITY.md)              | `/v1` પરનું OpenAI-આકારનું ક્લાયન્ટ API                          | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings રનબુક](docs/reference/EMBEDDINGS.md)                       | `POST /v1/embeddings` માટે ઑપરેટર નોંધો                       | `docs/reference/EMBEDDINGS.md`             |
| [ઝડપી શરૂઆતના કોડ ઉદાહરણો](../../../examples/quickstart/README.md)     | કૉપી-પેસ્ટ કરી શકાય તેવી Python, Node.js, PHP અને cURL સ્ક્રિપ્ટ્સ | `examples/quickstart/README.md`            |
| [Relay બૅકએન્ડ વ્યૂહરચના](docs/reference/RELAY_BACKEND_STRATEGY.md)       | `/api/v1/relay/chat/completions` માટેના ત્રણ relay મોડ્સ      | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay સમસ્યાનિવારણ](docs/reference/RELAY_TROUBLESHOOTING.md)          | Vercel, Deno અને Cloudflare relay સમસ્યાઓ                    | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP સર્વર માર્ગદર્શિકા](docs/frameworks/MCP-SERVER.md)                  | ઇન્સ્ટોલેશન, ટ્રાન્સપોર્ટ્સ અને 129-ટૂલ સંદર્ભ                        | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](../../../open-sse/mcp-server/README.md)           | MCP ટૂલ્સ, IDE કૉન્ફિગ્સ, Python/TS/Go ક્લાયન્ટ્સ                 | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                | દસ્તાવેજથી-Markdown MCP સર્વરનું એકીકરણ                         | `docs/integrations/MARKITDOWN_MCP.md`      |
| [એકીકરણોની અનુક્રમણિકા](../../integrations/README.md)                   | OmniRoute સાથે એકીકૃત થતી બાહ્ય સેવાઓ અને ટૂલ્સ                   | `docs/integrations/README.md`              |
| [A2A સર્વર માર્ગદર્શિકા](docs/frameworks/A2A-SERVER.md)                  | એજન્ટ કાર્ડ, કાર્યો, કુશળતાઓ અને સ્ટ્રીમિંગ                        | `docs/frameworks/A2A-SERVER.md`            |
| [A2A સર્વર README](../../../src/lib/a2a/README.md)                     | JSON-RPC 2.0 પ્રોટોકોલ, કુશળતાઓ અને કાર્ય વ્યવસ્થાપન             | `src/lib/a2a/README.md`                    |
| [એજન્ટ પ્રોટોકોલ્સ માર્ગદર્શિકા](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | A2A, ACP અથવા ક્લાઉડ એજન્ટ્સનો ઉપયોગ ક્યારે કરવો                | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                         | Agent Client Protocol રજિસ્ટ્રી અને CLI લૉન્ચર્સ                | `docs/frameworks/ACP.md`                   |
| [ક્લાઉડ એજન્ટ્સ](docs/frameworks/CLOUD_AGENT.md)                         | Codex Cloud, Cursor, Devin અને Julesનું ઓર્કેસ્ટ્રેશન              | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                         | IDE એજન્ટના HTTPS ટ્રાફિકને OmniRoute મારફતે ફરી રૂટ કરે છે       | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### જો તમે OmniRouteનો વિસ્તાર કરવા અથવા તેના ટ્રાફિક પર નજર રાખવા માંગતા હો

પ્લગિન્સ, કુશળતાઓ, એમ્બેડેડ સેવાઓ, વેબહૂક્સ, નિકાસ અને સ્ટુડિયો. વિષય: **વિસ્તાર કરો અને અવલોકન કરો**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                           | તે કયા પ્રશ્નોના જવાબ આપે છે                                     | ફાઇલ                                     |
| --------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| [પ્લગિન માર્કેટપ્લેસ](docs/frameworks/PLUGIN_MARKETPLACE.md)               | સ્વયંસંપૂર્ણ સર્વર પ્લગિન અને તેમને કેવી રીતે ઇન્સ્ટોલ કરવા               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI પ્લગિન સિસ્ટમ](docs/frameworks/PLUGINS.md)                         | `omniroute-cmd-*` પ્લગિન સાથે `omniroute` CLI ને વિસ્તૃત કરવું     | `docs/frameworks/PLUGINS.md`             |
| [પ્લગિન SDK](docs/frameworks/PLUGIN_SDK.md)                            | પ્લગિન API સંદર્ભ                                              | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse પ્લગિન ઉદાહરણ](../../../examples/plugins/langfuse/README.md) | દરેક રૂટ કરેલા completion માટે Langfuse traces ઉત્સર્જિત કરવું      | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                         | મોડેલ્સ અને ઑપરેટર્સ માટે ફરીથી ઉપયોગ કરી શકાય તેવી ક્ષમતાઓ         | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)               | OmniRouteનો ઉપયોગ કરવાનું એજન્ટ્સને શીખવતી SKILL.md ફાઇલો        | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)             | OmniRoute ઇન્સ્ટોલ અને દેખરેખ રાખે તેવા સાઇડકાર ટૂલ્સ                | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)               | native, Bifrost, CLIProxy અને અન્ય બૅકએન્ડ્સ માટેનો કરાર          | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                               | પ્લેટફોર્મ ઇવેન્ટ્સ પર HTTP વેબહુક્સ                                 | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                           | કૉલ લૉગ્સને analytics storesમાં સતત export કરવું                 | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                     | રૂટિંગ અને મોડેલ ગુણવત્તાનું બેન્ચમાર્કિંગ                              | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)             | LLM-aware HTTPS ટ્રાફિક ડિબગર                                | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)             | ડૅશબોર્ડ પ્લેગ્રાઉન્ડ                                             | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)         | એક જ સ્ટુડિયોમાં વેબ શોધ અને fetch પ્રોવાઇડર્સ                     | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                     | પસંદગીથી સક્રિય કરી શકાય તેવું signed free-model catalog overlay | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                       | સ્થાનિક XP, streaks અને leaderboards                          | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### જો તમે upstream ટ્રાફિકને proxies મારફતે રૂટ કરો છો

આઉટબાઉન્ડ proxies, proxy pools અને egress controls. વિષય: **Proxies અને network**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                          | તે કયા પ્રશ્નોના જવાબ આપે છે                           | ફાઇલ                                 |
| -------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | upstream ટ્રાફિક માટે HTTP, HTTPS અને SOCKS5 proxies | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | એકસાથે ઘણા નામવાળા proxies પેસ્ટ કરવા                | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | દરેક proxy માટે upload અને download payload counters | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | subscriptionમાંથી સ્થાનિક core config જનરેટ કરવું      | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | પસંદ કરાયેલો free proxy pool અને તેનું API              | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | દરેક proxy માટે IPv4 અથવા IPv6 ફરજિયાત કરવું          | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### જો તમે securityની સમીક્ષા કરી રહ્યા છો

Authentication, guardrails, hardening અને supply chain. વિષય: **Security અને compliance**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                        | તે કયા પ્રશ્નોના જવાબ આપે છે                               | ફાઇલ                                      |
| ------------------------------------------------------------------ | ----------------------------------------------------- | ----------------------------------------- |
| [સુરક્ષા નીતિ](SECURITY.md)                                          | નબળાઈની જાણ કરવી અને સમર્થિત આવૃત્તિઓ                     | `SECURITY.md`                             |
| [Guardrails](docs/security/GUARDRAILS.md)                          | PII, prompt-injection અને modality guardrails          | `docs/security/GUARDRAILS.md`             |
| [Inference auth posture](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` અને inference endpoints કેવી રીતે સુરક્ષિત છે  | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Authorization Guide](docs/architecture/AUTHZ_GUIDE.md)            | Route-aware, fail-closed authorization pipeline       | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Route guard tiers](docs/security/ROUTE_GUARD_TIERS.md)            | management routes માટેના ત્રણ સુરક્ષા સ્તરો                | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                        | client API માટે Microsoft Entra ID tokens              | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                      | કયા browser origins પ્રતિસાદો વાંચી શકે                  | `docs/security/CORS.md`                   |
| [Compliance & Audit](docs/security/COMPLIANCE.md)                  | વહીવટી અને provider ક્રિયાઓ માટેના audit records         | `docs/security/COMPLIANCE.md`             |
| [Stealth Guide](docs/security/STEALTH_GUIDE.md)                    | TLS અને header fingerprint handling                    | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY decrypt](docs/security/MITM-TPROXY-DECRYPT.md)        | proxy settings અવગણતી CLIs માટે transparent capture    | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Ban detection](docs/security/BAN_DETECTION.md)                    | upstream errors પરથી account bans શોધવા               | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                | agentrouter upstream પરનું keyword-based content filter | `docs/security/AGENTROUTER_WAF.md`        |
| [Error sanitization](docs/security/ERROR_SANITIZATION.md)          | stack traces ને responsesની બહાર રાખવા                 | `docs/security/ERROR_SANITIZATION.md`     |
| [Public credentials](docs/security/PUBLIC_CREDS.md)                | public upstream OAuth values કેવી રીતે embed થાય છે      | `docs/security/PUBLIC_CREDS.md`           |
| [Supply chain](docs/security/SUPPLY_CHAIN.md)                      | npm અને Docker માટે provenance અને integrity gates       | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev findings](docs/security/SOCKET_DEV_FINDINGS.md)        | supply-chain findings માટે maintainer attestation      | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS security baseline](../../security/LTS_SECURITY_BASELINE.md)   | v3.9.x LTS line માટેની security preparation            | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### જો તમે code સમજવા માંગતા હો

સિસ્ટમ કેવી રીતે ગોઠવાયેલી છે અને તેમાં ફેરફાર કેવી રીતે કરવો. વિષય: **Architecture and internals**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                                   | તે કયા પ્રશ્નોના જવાબ આપે છે                        | ફાઇલ                                                |
| ----------------------------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------- |
| [Architecture](docs/architecture/ARCHITECTURE.md)                             | System architecture, data flow અને internals    | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase Documentation](docs/architecture/CODEBASE_DOCUMENTATION.md)         | repositoryમાં શું અસ્તિત્વમાં છે તેનું walkthrough       | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository Map](docs/architecture/REPOSITORY_MAP.md)                         | codeનો દરેક ભાગ ક્યાં આવેલો છે                      | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse architecture](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)             | streaming engine workspace                     | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Modification scenarios](../../architecture/MODIFICATION_SCENARIOS.md)        | સામાન્ય ફેરફારો માટે step-by-step recipes         | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Design System](docs/architecture/DESIGN_SYSTEM.md)                           | Visual identity અને vendored UI kit             | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistence boundary ADR](docs/architecture/persistence-backend-boundary.md) | `src/lib/db/` પાછળનું pluggable persistence      | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster decisions](docs/architecture/cluster-decisions.md)                   | વૈકલ્પિક sidecar profiles માટેનો પ્રસ્તાવ           | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternatives](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)     | અન્ય open-source routers સાથે feature comparison | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagrams](../../diagrams/README.md)                                          | Mermaid sources અને exported SVGs               | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### જો તમે યોગદાન આપવા માંગતા હો

કામ projectમાં કેવી રીતે સામેલ થાય છે અને releases કેવી રીતે તૈયાર કરવામાં આવે છે. વિષય: **Contributing, quality and releases**.

| <img width="2000" height="0" alt=""> દસ્તાવેજ                          | તે કયા પ્રશ્નોના જવાબ આપે છે                            | ફાઇલ                                             |
| -------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ |
| [યોગદાન](CONTRIBUTING.md)                                            | વિકાસ સેટઅપ અને માર્ગદર્શિકાઓ                          | `CONTRIBUTING.md`                                |
| [આચારસંહિતા](CODE_OF_CONDUCT.md)                                      | યોગદાનકર્તા કરાર                                    | `CODE_OF_CONDUCT.md`                             |
| [ફેરફારોનો ઇતિહાસ](CHANGELOG.md)                                      | આવૃત્તિ પ્રમાણેનું રિલીઝ ઇતિહાસ                          | `CHANGELOG.md`                                   |
| [રોડમેપ](../../../ROADMAP.md)                                         | v3.9.0 LTS સુધી અને ત્યારપછીના આયોજિત માઇલસ્ટોન        | `ROADMAP.md`                                     |
| [વિકાસકર્તા પર્યાવરણ](docs/DEVELOPER-ENVIRONMENT.md)                   | વિકાસ દરમિયાન સ્થાનિક `.env` વર્તન અને રહસ્યો          | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [યોગદાનનો સુવર્ણ માર્ગ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)           | PR માટેનું સૌથી નાનું વિશ્વસનીય વિકાસ ચક્ર                | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [બ્રાન્ચિંગ અને રિલીઝ મોડેલ](docs/ops/BRANCHING_MODEL.md)                 | PR કયા સ્થળે લક્ષિત થાય છે અને `main` તથા ટૅગ્સનો અર્થ શું છે | `docs/ops/BRANCHING_MODEL.md`                    |
| [વર્કટ્રી અલગાવ](../../ops/WORKTREE_ISOLATION.md)                      | દરેક કાર્ય માટે એક વર્કટ્રી અને બ્રાન્ચ                    | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [કડક નિયમો](../../ops/HARD_RULES_DETAIL.md)                          | પ્રોજેક્ટના કડક નિયમોનો સંપૂર્ણ પાઠ અને તર્ક               | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main માટે બ્રાન્ચ સુરક્ષા](docs/ops/BRANCH_PROTECTION_MAIN.md)           | જરૂરી સુરક્ષા સેટિંગ્સ                                   | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                | પ્રોજેક્ટની પોતાની મર્જ કતાર                           | `docs/ops/OMNI_QUEUE.md`                         |
| [મર્જ ટ્રેન રનબુક](docs/ops/MERGE_TRAIN.md)                              | મર્જ કતાર અને મેન્યુઅલ મર્જ-ટ્રેન પ્રક્રિયા                  | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay ઇન્ટિગ્રેશન કતાર](../../ops/RELAY_INTEGRATION_QUEUE.md)          | પૂર્વરચિત ઇન્ટિગ્રેશન માટેનો વૈકલ્પિક કતાર નિયમ            | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [ગુણવત્તા ગેટ્સ](docs/architecture/QUALITY_GATES.md)                     | દરેક CI ગુણવત્તા ગેટ                                   | `docs/architecture/QUALITY_GATES.md`             |
| [ગુણવત્તા-ગેટ પ્લેબુક](docs/ops/QUALITY_GATE_PLAYBOOK.md)                  | ગેટ સિસ્ટમ માટેનું મૂલ્યાંકન અને પુનરાવર્તન માર્ગદર્શિકા        | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [ગુણવત્તા પુરાવા કરાર](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | રિલીઝ-સ્વીકૃતિ અહેવાલનું આવૃત્તિયુક્ત ફોર્મેટ                 | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [કવરેજ યોજના](docs/ops/COVERAGE_PLAN.md)                              | ટેસ્ટ કવરેજ વ્યૂહરચના                                   | `docs/ops/COVERAGE_PLAN.md`                      |
| [બિલ્ડ ચેતવણીઓ](../../ops/BUILD_WARNINGS.md)                           | અપેક્ષિત બિલ્ડ ચેતવણીઓ અને Bun મુશ્કેલીનિવારણ              | `docs/ops/BUILD_WARNINGS.md`                     |
| [રિલીઝ ચેકલિસ્ટ](docs/ops/RELEASE_CHECKLIST.md)                        | રિલીઝ-પૂર્વ માન્યતા પગલાં                              | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                           | કતાર અને રિલીઝ બ્રાન્ચને ગ્રીન રાખવી                    | `docs/ops/RELEASE_GREEN.md`                      |
| [રિલીઝ વ્યૂહરચના](../../ops/RELEASE_STRATEGY.md)                       | LTS રેલ, ચૅનલ્સ અને લેબલ્સ                               | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                      | v3.8.59ના અંતે જાળવણીકર્તાની નિર્ણય ચેકલિસ્ટ             | `docs/ops/LTS_GO_NO_GO.md`                       |
| [પ્રદર્શન બેઝલાઇન](../../ops/PERF_BASELINE.md)                          | LTS રેલ માટે પુનઃઉત્પાદન કરી શકાય તેવી પ્રદર્શન બેઝલાઇન    | `docs/ops/PERF_BASELINE.md`                      |
| [હોમોલોગેશન સ્યુટ](docs/ops/HOMOLOGATION.md)                            | વાસ્તવિક-પર્યાવરણ E2E માન્યતા                         | `docs/ops/HOMOLOGATION.md`                       |
| [રનર બૉક્સ ઑપરેશન્સ](docs/ops/RUNNER_BOX.md)                            | સ્વ-હોસ્ટેડ CI રનર ઑપરેશન્સ                             | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### જો તમે એસેટ નોંધો શોધી રહ્યા હો

`docs/`માં રાખવામાં આવેલી ઇમેજ એસેટ્સ વિશેની નોંધો. વિષય: **કાર્યકારી રેકોર્ડ્સ**.

| દસ્તાવેજ                                    | <img width="2000" height="0" alt=""> તે કયા પ્રશ્નોના જવાબ આપે છે | ફાઇલ                          |
| ----------------------------------------- | ------------------------------------------------------------ | ----------------------------- |
| [ધ્વજ આઇકન્સ](../../assets/flags/README.md) | ભાષા પસંદગીકાર દ્વારા ઉપયોગમાં લેવાતા દેશોના ધ્વજો                 | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# ટોચના યોગદાનકર્તાઓ

> OmniRoute એક ઉત્સાહી ઓપન-સોર્સ સમુદાય દ્વારા ઘડાય છે. આ વ્યક્તિઓએ અસાધારણ યોગદાન આપ્યું છે, જે પ્રોજેક્ટની ગુણવત્તા, સ્થિરતા અને પહોંચ પર સીધી અસર કરે છે. **આભાર.**

<a id="external-contributors-by-merged-pull-requests"></a>

### મર્જ કરેલી પુલ રિક્વેસ્ટ્સ મુજબ બાહ્ય યોગદાનકર્તાઓ

<table>
  <tr><th align="center">ક્રમ</th><th align="left">યોગદાનકર્તા</th><th align="center">મર્જ કરેલી PRs</th><th align="right">~બદલાયેલી લાઇનો</th></tr>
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

<sub>2026-11-16 15:55:12 UTCના રોજ <code>release/v3.8.54</code> પર ગણતરી કરવામાં આવી અને 2026-11-17 00:12 UTC સુધીના પછીના મર્જ માટે ફરી તપાસવામાં આવી. પૃષ્ઠાંકિત GitHub GraphQL ગણતરીમાં કુલ 10,685 મર્જ કરેલી PRs છે: રિપોઝિટરી માલિક દ્વારા 4,399, Dependabot દ્વારા 249, અન્ય બોટ્સ/એપ્સ દ્વારા 6 અને <b>922 અલગ યોગદાનકર્તાઓ તરફથી 6,031 બાહ્ય PRs</b>. “બદલાયેલી લાઇનો” એટલે GitHub additions + deletions, જે આ કોષ્ટકમાં ગણાયેલી દરેક PR માટે 2026-11-17ના રોજ વાંચવામાં આવી હતી, અને તેમાં જનરેટ કરેલી ફાઇલો, lockfiles, catalogs, અનુવાદો અને દસ્તાવેજીકરણનો સમાવેશ થાય છે; આ churn છે, authored LOC નથી. આ કોષ્ટકમાંની 2,716 PRsમાંથી 46માં GitHub diffs 500,000 લાઇનો કરતાં વધુ દર્શાવે છે (ઉદાહરણ તરીકે #13399, જેમાં એક provider ઉમેરવા માટે 2,347 બદલાયેલી ફાઇલો દર્શાવવામાં આવી છે), જે ઉપરના કેટલાક કુલ આંકડાઓને વધારે છે. સમાન પરિણામ ધરાવતા ક્રમને એકસાથે દર્શાવવામાં આવ્યા છે.</sub>

<a id="github-attributed-commits"></a>

### GitHubને આભારી commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub દ્વારા ગણાયેલા 429 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub દ્વારા ગણાયેલા 345 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub દ્વારા ગણાયેલા 230 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 222 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 202 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 137 કમિટ્સ</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 128 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 117 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 108 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 75 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 70 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 69 કમિટ્સ</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 68 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 68 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 62 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 51 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 49 કમિટ્સ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub દ્વારા ગણાયેલા 49 કમિટ્સ</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC પર ફરી તપાસેલ: ડિફૉલ્ટ બ્રાન્ચ <code>release/v3.8.54</code> માટે રિપોઝિટરીના Contributors API દ્વારા અહેવાલિત GitHub દ્વારા ગણાયેલા કમિટ્સ. API એ 944 ઓળખો પરત કરી (430 વપરાશકર્તાઓ, 2 બૉટ્સ, 512 અનામી); આ કોષ્ટક મેન્ટેનર, બૉટ્સ અને અનામી ઓળખોને બાકાત રાખે છે અને સ્પર્ધાત્મક ટાઈઝ જાળવી રાખે છે. તે ઉપરના મર્જ કરાયેલા PR રૅન્કિંગ અને નીચેના Git-મેટાડેટા સર્વેથી અલગ છે.</sub>

> 🙏 આ યોગદાનકર્તાઓની સુવિધાઓ, બગ સુધારાઓ અને ઇન્ફ્રાસ્ટ્રક્ચરમાં કરાયેલા સુધારાઓ OmniRoute ને વિશ્વસનીય અને સુવિધાસભર બનાવવામાં **મુખ્ય ભૂમિકા ભજવે છે**. દરેક પુલ રિક્વેસ્ટ, દરેક ટેસ્ટ કેસ અને દરેક i18n અનુવાદ ફાઇલ મહત્વ ધરાવે છે. ઓપન સોર્સ તેમના જેવા લોકો દ્વારા બનાવવામાં આવે છે.

</div>

---

<br/>

<a id="sponsors"></a>

## પ્રાયોજકો

<div align="center">

OmniRoute ને પોતાના ખિસ્સામાંથી ભંડોળ પૂરું પાડતા લોકોને હાર્દિક આભાર — દરેક યોગદાન પ્રોજેક્ટને મફત, સ્વતંત્ર અને સતત પ્રગતિશીલ રાખે છે.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 સક્રિય માસિક પ્રાયોજક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 સક્રિય માસિક પ્રાયોજક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 સક્રિય એક-વખતના પ્રાયોજક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 સક્રિય એક-વખતના પ્રાયોજક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 અગાઉના માસિક સહાયક</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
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
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 અગાઉના એક-વખતના સહાયક</sub>
    </td>
  </tr>
</table>

<sub>… અને એવા અન્ય લોકો, જેઓ ખાનગી રહેવાનું પસંદ કરે છે 💛</sub>

<sub>GitHub Sponsors GraphQL API દ્વારા 2026-11-17ના રોજ જાહેર GitHub Sponsorsની પુનઃચકાસણી કરવામાં આવી: કુલ 17માંથી 13 જાહેર પ્રાયોજકતાઓ (4 સક્રિય, 9 અગાઉની). GitHubની <code>isActive</code> સ્થિતિ ઉપરના સક્રિય લેબલ નક્કી કરે છે; અગાઉના જાહેર એક-વખતના સહાયકોનો આભાર માનવાનું ચાલુ રહે છે, જ્યારે ખાનગી પ્રાયોજકો અનામ રહે છે. Ko-fi, Buy Me a Coffee, Liberapay, PIX અને ક્રિપ્ટો દાનની યાદી આપવામાં આવી નથી, કારણ કે તેમનો કોઈ જાહેર પ્રાયોજક રેકોર્ડ નથી.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 પ્રાયોજક બનો →</a></b> — દરેક ડૉલર OmniRoute ને મફત અને સ્વતંત્ર રાખે છે.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ યોગદાનકર્તાઓ

</div>

[![યોગદાનકર્તાઓ](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17ના રોજ <code>release/v3.8.54</code> કમિટ <code>a9539085bd</code> પર ઑડિટ કરવામાં આવ્યું (13,520 કમિટ્સ, સંપૂર્ણ ઇતિહાસ): <b>1,317 સામાન્યકૃત માનવીય Git ઓળખો</b> — 943 કમિટ લેખક તરીકે દેખાય છે (મેન્ટેનર સહિત) અને 374 માત્ર સ્પષ્ટ <code>Co-authored-by</code> ટ્રેલર્સમાં છે. આ ગણતરીમાં <code>.mailmap</code> લાગુ કરવામાં આવે છે, ઇ-મેઇલ સરનામાંઓની સરખામણી કેસ-ઇન્સેન્સિટિવ રીતે કરવામાં આવે છે, સંખ્યાત્મક અને સાદા GitHub noreply સરનામાંઓને માત્ર ત્યારે જોડવામાં આવે છે જ્યારે તેઓ સમાન હેન્ડલ એન્કોડ કરતા હોય, 138 બોટ/એજન્ટ/સેવા/પ્લેસહોલ્ડર ઓળખો અને ઇ-મેઇલ સરનામાં ન હોય તેવા ટ્રેલર મૂલ્યોને બાકાત રાખવામાં આવે છે, અને માત્ર તેમના ડિસ્પ્લે નામો મેળ ખાતા હોવાથી સામાન્ય ઇ-મેઇલ સરનામાંઓને મર્જ કરવામાં આવતા નથી. અગાઉનો આંકડો (<code>1c7135e0fb</code> પર 1,074) એવા ઇતિહાસ પર માપવામાં આવ્યો હતો જેમાં તે કમિટના 12,041 કમિટ્સમાંથી માત્ર 7,972 કમિટ્સ હતાં; <code>1c7135e0fb</code>ના સંપૂર્ણ ઇતિહાસ પર આ પદ્ધતિ ફરી ચલાવતાં 1,235 મળે છે, તેથી ત્યારથી થયેલો વધારો નવી યોગદાનકર્તાઓને કારણે છે, વધુ ઢીલી પદ્ધતિને કારણે નહીં. ઉપરનું ચિત્ર GitHub Contributors API (944 ઓળખો) પરથી બનાવવામાં આવ્યું છે અને Git ગણતરી કરતાં ઓછા ચહેરા દર્શાવે છે.</sub>

<a id="how-to-contribute"></a>

### યોગદાન કેવી રીતે આપવું

1. રિપોઝિટરીને Fork કરો
2. **સક્રિય** `release/vX.Y.Z` ટિપ પરથી બ્રાન્ચ બનાવો (`main` પરથી નહીં) — [બ્રાન્ચિંગ અને રિલીઝ મોડેલ](docs/ops/BRANCHING_MODEL.md) જુઓ
3. તમારી ફીચર બ્રાન્ચ બનાવો (`git checkout -b feat/amazing-feature`)
4. તમારા ફેરફારો કમિટ કરો (`git commit -m 'feat: add amazing feature'`)
5. બ્રાન્ચ પર Push કરો (`git push origin feat/amazing-feature`)
6. **base = તે `release/vX.Y.Z` બ્રાન્ચ** સાથે Pull Request ખોલો

વિગતવાર માર્ગદર્શિકા માટે [CONTRIBUTING.md](CONTRIBUTING.md) જુઓ.

<a id="releasing-a-new-version"></a>

### નવું વર્ઝન રિલીઝ કરવું

```bash
# રિલીઝ બનાવો — npm publish આપમેળે થાય છે
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## સ્ટાર્સ

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="સ્ટાર ઇતિહાસ ચાર્ટ" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## આભારવિધિ

OmniRoute દિગ્ગજોના ખભા પર ઊભું છે. તેની શરૂઆત **[9router](https://github.com/decolua/9router)** ના ફોર્ક અને Go પ્રોજેક્ટ **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** ના TypeScript પોર્ટ તરીકે થઈ હતી — અને ત્યાંથી, નીચેની દરેક સબસિસ્ટમ એવા ઓપન-સોર્સ પ્રોજેક્ટથી પ્રેરિત છે, જેણે તે કાર્ય સૌપ્રથમ કર્યું હતું. દરેક પ્રોજેક્ટે OmniRoute ના એક ચોક્કસ ભાગને આકાર આપ્યો છે. આ સૌનો આભાર માનવાની અમારી રીત છે. 🙏

> ⭐ સ્ટારની સંખ્યાઓ 16 નવેમ્બર, 2026 ના રોજ GitHub ના REST API પરથી ચકાસવામાં આવી હતી — આ પ્રોજેક્ટ્સને સ્ટાર આપો. સંખ્યાઓ ચોક્કસ તારીખનો સ્નૅપશૉટ છે અને સ્વાભાવિક રીતે બદલાતી રહેશે. તે તારીખે GrokBridge એ HTTP 404 પરત કર્યું હતું; તેમ છતાં તેનો શ્રેય જાળવી રાખવામાં આવ્યો છે.

<a id="lineage--gateway"></a>

### વંશાવળી અને ગેટવે

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેમાંથી OmniRoute ને કેવી પ્રેરણા મળી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>આ ફોર્ક જેના પર આધારિત છે તે મૂળ પ્રોજેક્ટ — અહીં બહુવિધ-મોડલ API અને સંપૂર્ણ TypeScript પુનર્લેખન સાથે વિસ્તૃત કરવામાં આવ્યો છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>આ JavaScript / TypeScript પોર્ટને પ્રેરણા આપનાર Go અમલીકરણ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>AI ગેટવે, જેના જાહેર ભાવ-નિર્ધારણ ડેટાસેટથી અમારી ખર્ચ-ટ્રૅકિંગ સમન્વય પ્રક્રિયાને ડેટા મળે છે અને જેના પ્રદાતા-સામાન્યીકરણ મોડલે અમારા રૂટિંગને પ્રભાવિત કર્યું છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT સ્રોતને vendored ChatGPT Web → Codex Responses બ્રિજમાં અપનાવવામાં આવ્યો છે, જેમાં બ્રાઉઝર-સત્ર, પ્રતિભાવ-ફ્રેમિંગ, ઉપયોગ અને વેબ-શોધ ઍડેપ્ટરોનો સમાવેશ થાય છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>સ્ટ્રીમ પુનઃપ્રાપ્તિ, no-thinking ઉપનામો, ફૉલબૅક વેબ શોધ, સ્લાઇડિંગ-વિન્ડો મર્યાદાઓ, લૉગ રિડૅક્શન અને વધુ સુરક્ષિત લૉન્ચર પ્રવાહોમાંથી પેટર્ન અપનાવવામાં આવ્યા છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer ના ટૂલ-પસંદગી, આઉટપુટ-મર્યાદા અને ટૂલ-કમિટ પેટર્નને મૂળ Cursor એક્ઝિક્યુટરમાં અપનાવવામાં આવ્યા છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Codex OAuth પુનઃપ્રમાણીકરણમાં નવા લૉગિન અને refresh-token રોટેશન પેટર્નને અપનાવવામાં આવ્યા છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code-સુસંગત ટ્રાન્સફોર્મ ડિફૉલ્ટ્સ અને બિલિંગ-હેડર વર્તણૂકને OmniRoute ના કૉન્ફિગરેશન-આધારિત બ્રિજમાં સામાન્ય બનાવવામાં આવી છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>તેના Grok મોડલ મૅપિંગ્સ, નકલી-TypeError Statsig જનરેટર, વિનંતી અને ડિવાઇસ ડિફૉલ્ટ્સ તેમજ NDJSON પ્રતિભાવ પ્રોસેસરને OmniRoute ના Grok Web એક્ઝિક્યુટરમાં મહત્વપૂર્ણ રીતે અપનાવવામાં આવ્યા છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged પાછળનો મુખ્ય ટ્રાન્ઝિટિવ કોડ સ્રોત; તેના મોડલ, હેડર, પેલોડ, Statsig અને પ્રોસેસર અમલીકરણો Grok Web વંશાવળીમાં જાળવી રાખવામાં આવ્યા છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok પેલોડ અને ડિવાઇસ ડિફૉલ્ટ્સ, Statsig જનરેટર અને <code>result.response</code> પ્રોસેસર માટેનો મૂળભૂત MIT સ્રોત, જેને TQZHR અને grok2api-merged મારફતે આગળ લાવવામાં આવ્યો છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>તેના પ્રૉક્સી-પૂલ સ્તર માટે grok2api-merged દ્વારા શ્રેય આપવામાં આવેલ ટ્રાન્ઝિટિવ સ્રોત; OmniRoute આ વંશાવળી સૂચના જાળવી રાખે છે, પરંતુ તેના મર્યાદિત Grok Web એક્ઝિક્યુટરમાં પ્રૉક્સી-પૂલ પોર્ટ કરવાનો દાવો કરતું નથી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>તેના કૂકી-પ્રમાણિત Grok પ્રૉક્સી અને <code>result.response.token</code> સ્ટ્રીમિંગ પેટર્નથી OmniRoute ના Grok Web ટ્રાન્સપોર્ટને પ્રેરણા મળી છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>મૂળ Grok Web અમલીકરણના HTTP/બ્રાઉઝર અપસ્ટ્રીમ ડિઝાઇનનો સંદર્ભ લેવામાં આવ્યો હતો; તેનો સીધો HTTP માર્ગ GrokProxy પરથી ઉતરી આવ્યો છે, તેથી સ્વતંત્ર કોડ પોર્ટ કરવાનો કોઈ દાવો કરવામાં આવતો નથી.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### સંદર્ભ અને ટોકન સંકોચન — એન્જિનો

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેને OmniRoute માટે કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>વાયરલ "થોડા ટોકન કામ કરતા હોય તો ઘણા ટોકન શા માટે વાપરવા" પ્રોજેક્ટ — તેની caveman-ભાષા ફિલસૂફી અમારા પ્રમાણભૂત કમ્પ્રેશન મોડ અને 30+ ફિલર/સંક્ષેપ નિયમોને શક્તિ આપે છે.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>ઉચ્ચ-પ્રદર્શન કમાન્ડ-આઉટપુટ કમ્પ્રેશન — તેનાથી અમારા RTK એન્જિન, JSON ફિલ્ટર DSL, કાચા-આઉટપુટ પુનઃપ્રાપ્તિ અને સ્ટૅક્ડ RTK → Caveman પાઇપલાઇનને પ્રેરણા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>પુનઃપ્રાપ્ય કૉન્ટેક્સ્ટ-કમ્પ્રેશન (SmartCrusher) — તેનાથી અમારા <code>headroom</code> એન્જિન અને <code>ccr</code> પુનઃપ્રાપ્તિ-માર્કર પેટર્નને પ્રેરણા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>પ્રોમ્પ્ટ-કમ્પ્રેશન સંશોધન (LLMLingua / LLMLingua-2) — તેનાથી અમારા અસિંક્રોનસ, કોડ-સુરક્ષિત, fail-open <code>llmlingua</code> એન્જિનને પ્રેરણા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>અમારા LLMLingua એન્જિન માટે worker-thread બૅકએન્ડ તરીકે વપરાતો JS/ONNX પોર્ટ (MobileBERT / XLM-RoBERTa).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR ટોકન કમ્પ્રેશન — અમારા pt-BR ભાષા પૅકને શક્તિ આપે છે: બ્રાઝિલિયન-પોર્ટુગીઝ વ્યાકરણ માટે સુસંગત બનાવાયેલ પુનરુક્તિ ઘટાડો અને ફિલર દૂર કરવું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>વાયરલ "lazy senior dev" YAGNI-coder કૌશલ્ય — તેનાથી અમારી <b>less-code</b> Output Styleને પ્રેરણા મળી: _ઉત્પાદિત_ કોડ ઘટાડતું smallest-working-change સ્ટિયરિંગ (Cavemanની સંક્ષિપ્ત ગદ્ય-શૈલીનું output-axis સમકક્ષ).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>તેની action-first, ADHD-friendly પ્રતિભાવ-શૈલીને પાંચ ભાષાઓમાં OmniRouteની સંક્ષિપ્ત output styleમાં અપનાવવામાં આવી.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### સંક્ષિપ્ત ફૉર્મેટ્સ, ટોકન સંશોધન અને કોડ-જાગૃત ટૂલિંગ

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેને OmniRoute માટે કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — તેના કૉલમર, હેડર-પ્લસ-રો મોડલે અમારા ટૅબ્યુલર કમ્પેક્શન તબક્કાને આકાર આપ્યો.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>તેના સંક્ષિપ્ત ગ્રાફ ફૉર્મેટ અને generic-profile ડિઝાઇને OmniRouteના ટૅબ્યુલર કમ્પેક્શન અને Headroom કોડેક ફૉર્મેટને માર્ગદર્શન આપ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT TypeScript અમલીકરણ, જેને Headroom generic-profile કોડેક તરીકે સીધું vendored કરીને વિસ્તૃત કરવામાં આવ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite કૅશ + પ્રતિ-સેશન context-delta — તેનાથી અમારા <code>session-dedup</code> એન્જિનને પ્રેરણા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-આઉટપુટ કમ્પેક્શન + MCP પ્રોફાઇલ્સ — તેનાથી અમારી કમ્પ્રેશન bail-out શિસ્ત અને MCP ટૂલ-મૅનિફેસ્ટ ઘટાડાને પ્રેરણા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>વિષયવસ્તુ-જાગૃત, પ્રતિ-ફાઇલ-પ્રકાર આઉટપુટ કમ્પ્રેશન અને નિષ્ફળતા-જાગૃત bail-out — તેનાથી અમારી પ્રતિ-પ્રકાર dispatch અને minimum-gain skip માન્ય થઈ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"ભૂતિયા ટોકન શોધો" — તેના offload + પુનઃપ્રાપ્ય-handle પેટર્ને અમારી CCR offload વિચારસરણીને માર્ગદર્શન આપ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>સેશન-ગ્રાફ + cross-turn line-dedup બ્લૂપ્રિન્ટ, જેણે અમારી session-dedup ડિઝાઇનને માર્ગદર્શન આપ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust columnar-JSON + content-addressed retrieve + cross-message dedup — તેનાથી અમારા <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> એન્જિન ડિઝાઇન અને કૅશ-સ્થિર "compressed form is position-independent" ઇનવેરિયન્ટને માન્યતા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP ટૂલ-સ્કીમા/વર્ણન કમ્પ્રેશન — તેનાથી અમારા MCP ટૂલ-મૅનિફેસ્ટ cardinality ઘટાડાને માર્ગદર્શન મળ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-શૈલી repo-map રૅન્કિંગ — તેનાથી અમારી repo-map / retrieval-ranking શોધખોળને માર્ગદર્શન મળ્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP પર declarative shell-output ઘટાડો — તેનાથી અમારા declarative bash-output કમ્પેક્શનને માન્યતા મળી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API ટૂલકિટ — તેનાથી string, template અને regex literals જાળવી રાખતું parser-based ટિપ્પણી દૂરકરણ પ્રેરિત થયું.</td></tr>
</table>

<a id="memory--rag"></a>

### મેમરી અને RAG

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેણે OmniRouteને કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>સાર્વત્રિક મેમરી સ્તર — તેના proxy-as-write/read-boundary મોડલે અમારા મેમરી આર્કિટેક્ચરને આકાર આપ્યો.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>સ્તરીકૃત મેમરી ધરાવતા સ્ટેટફુલ એજન્ટ્સ — તેણે અમારા Context Control & Recovery (CCR) સ્તરીકૃત મોડલને પ્રેરણા આપી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>વારંવાર ઊભી થતી 16 RAG/LLM નિષ્ફળતા સ્થિતિઓનું ProblemMap વર્ગીકરણ — અમારા મુશ્કેલીનિવારણ માર્ગદર્શિકામાં ઉપયોગમાં લેવાતી સામાયિક શબ્દાવલી.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### ટ્રાફિક નિરીક્ષણ, MITM અને પારદર્શક પ્રૉક્સી

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેણે OmniRouteને કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>કોડિંગ-સહાયક ↔ LLM ટ્રાફિકના MITM અવરોધન/વિશ્લેષણે પ્રારંભિક Traffic Inspector આવશ્યકતાઓને પ્રભાવિત કરી. અગાઉ મેળવાયેલા ચાર મોડ્યુલો — SSE મર્જિંગ, વાતચીત સામાન્યકરણ, સિક્રેટ માસ્કિંગ અને હેડર સેનિટાઇઝેશન — હવે જાહેર પ્રોટોકોલ ધોરણો પર આધારિત સ્વતંત્ર ક્લીન-રૂમ અમલીકરણોથી બદલવામાં આવ્યા છે. બે હોસ્ટ-પાસથ્રૂ સપાટીઓ (<code>passthrough.ts</code> અને <code>_internal/bypass.cjs</code>) OmniRouteના આંતરિક અમલીકરણો તરીકે સ્વતંત્ર રીતે વર્ગીકૃત છે; તે બદલાવના ભાગરૂપે તેમને ફરીથી લખવામાં આવ્યા નથી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>દરેક પ્રક્રિયા માટેનું પારદર્શક પ્રૉક્સી રૂટિંગ — તેણે અમારા ક્રેશ-સેફ MITM ટિયરડાઉન, સૉકેટ આઈડલ-ટાઇમઆઉટ્સ, <code>/proc</code> પ્રક્રિયા એટ્રિબ્યુશન અને TPROXY કૅપ્ચરને પ્રેરણા આપી.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### મોડલ ડેટા, અવલોકનક્ષમતા અને UI

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેણે OmniRouteને કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI મોડલના સ્પેક્સ, કિંમતો અને ક્ષમતાઓનો ખુલ્લો ડેટાબેઝ — અમારા મોડલ કૅટલૉગમાં મૂળરૂપે સિંક્રનાઇઝ કરાયેલ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>અમારા રિયલ-ટાઇમ Compression Studio અને Combo/Routing Studioને શક્તિ આપતી નોડ-આધારિત ગ્રાફ લાઇબ્રેરી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studioનું લાઇવ વર્કફ્લો-ગ્રાફ વિઝ્યુઅલાઇઝેશન અમારા Studiosના રિયલ-ટાઇમ કૅસ્કેડ વ્યૂ માટે પ્રેરણારૂપ બન્યું.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>તેના trace → span → generation અવલોકનક્ષમતા મોડલે અમારા Compression Studio વૉટરફૉલને આકાર આપ્યો.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio સર્વિસ-મેશ અવલોકનક્ષમતા — તેણે Routing/Combo Studioમાં અમારા સર્કિટ-બ્રેકર બૅજ અને ભૂલ-એજ વિઝ્યુઅલ્સને પ્રેરણા આપી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>અમારા ડૅશબોર્ડમાં પ્રોવાઇડર આઇકન્સ દર્શાવતા AI/LLM બ્રાન્ડ લોગોઝ.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README ભાષા પસંદગી માટે ઉપયોગમાં લેવાતા MIT-લાઇસન્સવાળા SVG ફ્લૅગ્સ પ્રદાન કરે છે.</td></tr>
</table>

<a id="security"></a>

### સુરક્ષા

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેણે OmniRouteને કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>સુરક્ષિત-બાય-ડિફૉલ્ટ લાઇબ્રેરીઓની ક્યુરેટેડ સૂચિ, જે અમારી સુરક્ષા પસંદગીઓને માર્ગદર્શન આપે છે (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### પૂરક સાધનો

<table>
  <tr><th align="left">પ્રોજેક્ટ</th><th align="center">⭐</th><th align="left">તેણે OmniRouteને કેવી રીતે પ્રેરણા આપી</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>રિક્વેસ્ટ ડીડુપ્લિકેશન, કટોકટીના સમયે શૂન્ય-ખર્ચ ફૉલબૅક, પ્લગેબલ Auto-Combo વ્યૂહરચનાઓ અને બહુભાષી ઇન્ટેન્ટ વર્ગીકરણ માટે પ્રેરણા આપી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>તેના એકાઉન્ટ-જાગૃત મોડલ રીમૅપિંગ, એક્ઝિક્યુટેબલ-પાથ માન્યકરણ અને પ્લાન-લેબલ વર્તણૂકે OmniRouteના Antigravity રનટાઇમને પ્રભાવિત કર્યો.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>તેના સંક્ષિપ્ત ક્વોટા-રીસેટ કાઉન્ટડાઉન ફૉર્મેટે OmniRouteમાં સંબંધિત પ્રોવાઇડર-લિમિટ ડિસ્પ્લેને પ્રેરણા આપી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>તેના ACP ઇન્ટિગ્રેશન્સે OmniRouteમાં ઇન્સ્ટોલ કરાયેલા CLI એજન્ટ્સની સ્વચાલિત શોધને પ્રેરણા આપી.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build ક્વોટા સપાટી ઓળખી; ત્યારબાદ OmniRouteએ લાઇવ વાયર ફૉર્મેટની સ્વતંત્ર રીતે ચકાસણી અને સુધારણા કરી.</td></tr>
</table>

<a id="license"></a>

## લાઇસન્સ

MIT લાઇસન્સ - વિગતો માટે [LICENSE](../../../LICENSE) જુઓ.

---

<div align="center">

**[⬆ ટોચ પર પાછા જાઓ](#omniroute--the-free-ai-gateway)** · ઓપન-સોર્સ AI સમુદાય માટે ❤️ સાથે બનાવેલ.

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> દ્વારા બનાવાયેલ · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT લાઇસન્સ · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- સમુદાયના પ્રશ્નો અને જવાબો માટે GitHub Discussions સક્ષમ કરેલ છે -->

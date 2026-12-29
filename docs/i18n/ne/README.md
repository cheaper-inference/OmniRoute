# README (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — निःशुल्क AI गेटवे

**[Diego Souza](https://github.com/diegosouzapw) द्वारा निर्मित**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — कोडिङ कहिल्यै नरोक्नुहोस्। प्रत्येक AI उपकरण → 541 प्रदायक — 140+ मा निःशुल्क प्रस्ताव — एउटै endpoint मार्फत। Claude Code, Codex, Cursor, Cline, Copilot र Antigravity लाई स्वतः fallback सहित FREE Claude / GPT / Gemini मा जोड्नुहोस्। RTK + Caveman को तहगत सङ्कुचनले 15–95% टोकन (~89% औसत) बचत गर्छ — सीमामा कहिल्यै नपुग्नुहोस्। 541 AI प्रदायक · 140+ मा निःशुल्क प्रस्ताव · 22 routing strategies · सुरु गर्न $0। क्याटलगका प्रत्येक पङ्क्ति जोड्दा महिनामा ~11.8B निःशुल्क टोकन — समाप्त भएका प्रस्तावहरू समेत"/>

<br/>

**महिनामा ~11.8B\* निःशुल्क टोकन। 541 प्रदायक, 78 मा निःशुल्क पहुँच। 311 फरक निःशुल्क मोडेल।**

OmniRoute ले दर्जनौँ AI प्रदायकका निःशुल्क तहहरूलाई एउटै `/v1` API पछाडि राख्छ, साथै तपाईंका सशुल्क keys र कुनै पनि custom OpenAI-compatible वा Anthropic endpoint लाई पनि। यसले प्रत्येक अनुरोधका लागि एउटा route चयन गर्छ र कुनै प्रदायक आफ्नो सीमामा पुगेपछि अर्को प्रदायकमा सर्छ। यसले प्रत्येक quota ट्र्याक गर्छ, त्यसैले बाँकी के छ भन्ने तपाईंलाई थाहा हुन्छ, र prompt compression ले प्रत्येक quota लाई अझ लामो समय टिकाउँछ। यी सबै निःशुल्क र open source छन्।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute ड्यासबोर्ड" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute भिडियो हेर्नुहोस्" width="820"/>
</a>

[![npm संस्करण](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![प्रति महिना npm डाउनलोडहरू](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker पुलहरू](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![नवीनतम रिलिज](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![रिलिज सम्पत्ति डाउनलोडहरू](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![ताराहरू](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![इजाजतपत्र: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm मार्फत OmniRoute स्थापना गर्नुहोस्"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker मार्फत OmniRoute चलाउनुहोस्"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS का लागि OmniRoute डाउनलोड गर्नुहोस्"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows का लागि OmniRoute डाउनलोड गर्नुहोस्"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux का लागि OmniRoute डाउनलोड गर्नुहोस्"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## तेस्रो-पक्षका निःशुल्क तहहरूमा महिनामा ~11.8B\* निःशुल्क टोकन

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute निःशुल्क-तह बजेट कार्ड। क्याटलगका प्रत्येक पङ्क्ति जोड्दा महिनामा ~11.8B निःशुल्क टोकन — समाप्त भएका प्रस्तावहरू समेत; प्रत्येक shared quota लाई एकपटक मात्र गन्दा महिनामा ~135M। एकपटकका signup credits सहित तपाईंको पहिलो महिनामा ~266M सम्म। एउटा endpoint पछाडि प्रकाशित quota भएका 34 pools र निःशुल्क पहुँच भएका 369 catalog rows, क्याटलगको audit 2026-12-16 मा गरिएको। बारले वास्तविक आँकडा कहाँबाट आउँछ देखाउँछ, प्रत्येक pool का लागि एउटा segment। Signup credits र token cap नभएका निःशुल्क प्रदायकहरू छुट्टै सूचीबद्ध छन् र यसमा कहिल्यै जोडिँदैनन्। /dashboard/free-tiers मा प्रयोग भएका र बाँकी टोकनहरू live रूपमा हेर्नुहोस्।"/>

</div>

> **यहाँ सबै कुरा निःशुल्क छ। Live catalog ले एउटा GitHub star माग्छ। अन्य catalogs ले live data पहुँचका लागि वर्षको US$ 19 देखि lifetime access का लागि US$ 49 सम्म शुल्क लिन्छन्।**
> <br/>
> <br/> **आफ्ना provider accounts आफैँ ल्याउनुहोस्।** यी तेस्रो-पक्षका निःशुल्क तहहरू हुन्, OmniRoute बाट दिइने token grant होइनन्। साइन अप गर्नुहोस्, प्रदायकले मागेको ठाउँमा credentials प्राप्त गर्नुहोस्, र प्रयोग गर्न सक्नेहरूलाई connect गर्नुहोस्। प्रत्येक प्रदायकले आफ्नै limits, availability र terms निर्धारण गर्छ।
> live `/dashboard/free-tiers` page को animated summary। प्रत्येक figure कसरी गणना गरिन्छ: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**।
> <br/> <sub>क्याटलगको पछिल्लो audit 2026-12-16 मा गरिएको हो। आँकडाहरू दुवै दिशामा परिवर्तन हुन्छन्। कुनै प्रदायकले निःशुल्क तह समाप्त गर्यो भने वास्तविक सङ्ख्या घट्छ। नयाँ प्रदायक आएमा बढ्छ। हामी क्याटलगले गणना गरेको आँकडा प्रकाशित गर्छौँ, कहिल्यै बढाएर देखाइएको best case होइन।</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 ६७ भाषाहरूमा</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="अङ्ग्रेजी (en)" title="अङ्ग्रेजी (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="पोर्तुगाली — ब्राजिल (pt-BR)" title="पोर्तुगाली — ब्राजिल (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="पोर्तुगाली (pt)" title="पोर्तुगाली (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="स्पेनी (es)" title="स्पेनी (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="फ्रान्सेली (fr)" title="फ्रान्सेली (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="इटालियन (it)" title="इटालियन (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="जर्मन (de)" title="जर्मन (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="डच (nl)" title="डच (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="रूसी (ru)" title="रूसी (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="युक्रेनी (uk-UA)" title="युक्रेनी (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="पोलिस (pl)" title="पोलिस (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="चेक (cs)" title="चेक (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="स्लोभाक (sk)" title="स्लोभाक (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="रोमानीयाली (ro)" title="रोमानीयाली (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="हङ्गेरियाली (hu)" title="हङ्गेरियाली (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="बुल्गेरियाली (bg)" title="बुल्गेरियाली (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="डेनिस (da)" title="डेनिस (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="फिनिस (fi)" title="फिनिस (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="नर्वेजियाली (no)" title="नर्वेजियाली (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="स्विडिस (sv)" title="स्विडिस (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="चिनियाँ — सरल (zh-CN)" title="चिनियाँ — सरल (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="चिनियाँ — परम्परागत (zh-TW)" title="चिनियाँ — परम्परागत (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="जापानी (ja)" title="जापानी (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="कोरियाली (ko)" title="कोरियाली (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="थाई (th)" title="थाई (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="भियतनामी (vi)" title="भियतनामी (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="इन्डोनेसियाली (id)" title="इन्डोनेसियाली (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="मलाय (ms)" title="मलाय (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="फिलिपिनो (phi)" title="फिलिपिनो (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="हिन्दी (hi)" title="हिन्दी (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="गुजराती (gu)" title="गुजराती (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="मराठी (mr)" title="मराठी (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="तमिल (ta)" title="तमिल (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="तेलुगु (te)" title="तेलुगु (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="बङ्गाली (bn)" title="बङ्गाली (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="उर्दू (ur)" title="उर्दू (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="फारसी (fa)" title="फारसी (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="अरबी (ar)" title="अरबी (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="हिब्रु (he)" title="हिब्रु (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="टर्किस (tr)" title="टर्किस (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="अजरबैजानी (az)" title="अजरबैजानी (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="स्वाहिली (sw)" title="स्वाहिली (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="ग्रीक (el)" title="ग्रीक (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="क्रोएसियाली (hr)" title="क्रोएसियाली (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="सर्बियाली (sr)" title="सर्बियाली (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="लिथुआनियाली (lt)" title="लिथुआनियाली (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="इस्टोनियाली (et)" title="इस्टोनियाली (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="लाट्भियाली (lv)" title="लाट्भियाली (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="स्लोभेनियाली (sl)" title="स्लोभेनियाली (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="माल्टिज (mt)" title="माल्टिज (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="आयरिस (ga)" title="आयरिस (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="कन्नड (kn)" title="कन्नड (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="मलयालम (ml)" title="मलयालम (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ओडिया (or)" title="ओडिया (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="पञ्जाबी (pa)" title="पञ्जाबी (pa)"></a>
  <a href="README.md"><img src="../../assets/flags/np.svg" width="30" alt="नेपाली (ne)" title="नेपाली (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="सिन्हाला (si)" title="सिन्हाला (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="बर्मेली (my)" title="बर्मेली (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="खमेर (km)" title="खमेर (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="हाउसा (ha)" title="हाउसा (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="योरुबा (yo)" title="योरुबा (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="इग्बो (ig)" title="इग्बो (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="अम्हारिक (am)" title="अम्हारिक (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="उज्बेकी (uz)" title="उज्बेकी (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="जर्जियाली (ka)" title="जर्जियाली (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="आर्मेनियाली (hy)" title="आर्मेनियाली (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="बोस्नियाली (bs)" title="बोस्नियाली (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### समुदायमा सामेल हुनुहोस्

**👋 maintainer लाई follow गर्नुहोस् — नयाँ प्रदायकहरू, releases र tips सबैभन्दा पहिले प्राप्त गर्नुहोस्:**

[![Diego लाई LinkedIn मा follow गर्नुहोस्](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![@diegosouzapw लाई GitHub मा follow गर्नुहोस्](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Website](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**प्रश्नहरू, प्रदायकसम्बन्धी tips, roadmap र support → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Official Channel](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![ताराहरू](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![स्टार इतिहास श्रेणी](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHub श्रेणी](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![खुला-स्रोत LLM गेटवेहरू](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute को स्टार श्रेणी: GitHub ताराहरूका आधारमा शीर्ष पाँच खुला-स्रोत LLM गेटवेहरू, जसमा OmniRoute को मात्र नाम उल्लेख गरिएको छ। GitHub API बाट दैनिक अद्यावधिक गरिन्छ।"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## गेटवे निरन्तर विस्तार हुँदैछ

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute release rail। Prepare window: v3.8.50 देखि v3.8.53 सम्म (registry, decomposition, headless mode) र v3.8.54 (release infrastructure, अन्तिम prepare release)। Validate window, सुधारहरू पहिले र improvements अझै आउँदैछन्: v3.8.55 characterization tests र boundaries, v3.8.56 canary र performance baseline, v3.8.57 security र compliance sweep, v3.8.58 3.9.0 cut को dry run, v3.8.59 अन्तिम freeze र GO/NO-GO। त्यसपछि v3.9.0 LTS: stable/v3 line, र v4 develop मा खुल्छ। v3.8.60 छैन।"/>

<p align="center"><b><a href="../../../ROADMAP.md">रोडम्याप</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">रिलिज रणनीति</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO जाँचसूची</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS समर्थन विन्डो</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## स्थापना गर्नुहोस्, प्रदायक जडान गर्नुहोस्, त्यसपछि एउटा एन्डपोइन्टमार्फत रुट गर्नुहोस्

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute प्रयोग गर्ने चार चरणहरू। npm install -g omniroute मार्फत स्थापना गर्नुहोस्, omniroute चलाउनुहोस्, ड्यासबोर्डमा प्रदायक जडान गरी API कुञ्जी सिर्जना गर्नुहोस्, त्यसपछि model auto सहित http://localhost:20128/v1 मा कल गर्नुहोस्।"/>

```bash
# प्रदायक जडान गरेपछि, ड्यासबोर्ड → API कुञ्जीहरूमा आफ्नो OmniRoute कुञ्जी सिर्जना गर्नुहोस्:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` का लागि योग्य रुट आवश्यक हुन्छ। नयाँ स्थापनामा कुनै योग्य keyless लक्ष्य नहुन सक्छ, र keyless प्रदायकले तेस्रो-पक्षका क्लाइन्टहरू अस्वीकार गर्न सक्छ। `tos: avoid` द्वारा चिनो लगाइएका प्रदायकहरू, Kiro सहित, पूर्वनिर्धारित रूपमा स्वचालित रुटिङबाट हटाइन्छन्; खाता जडान गर्दा त्यो सेटिङ ओभरराइड हुँदैन। प्रदायक छनोट गर्नुअघि [निःशुल्क तहहरूको मार्गदर्शिका](docs/getting-started/FREE-TIERS-GUIDE.md) हेर्नुहोस्।</sub>

<sub>**Python, Node.js, PHP र cURL** का लागि प्रतिलिपि गरेर चलाउन मिल्ने द्रुतसुरुवात स्क्रिप्टहरू: [`examples/quickstart/`](../../../examples/quickstart/)। चरणबद्ध संस्करण: [द्रुत सुरुवात](#quick-start)।</sub>

<br/>

<br/>

<a id="the-promise"></a>

# प्रतिज्ञा

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="प्रतिज्ञा — एउटा एन्डपोइन्ट र 541 प्रदायकहरू। अर्को स्वस्थ लक्ष्य उपलब्ध हुँदासम्म स्वचालित फलब्याकले रुटिङ कायम राख्छ। छवटा आधारस्तम्भहरू: 541 प्रदायकहरूमा लचिलो फलब्याक · योग्य कार्यभारमा 95% सम्म टोकन बचत · निःशुल्क प्रस्ताव भएका 140+ प्रदायकहरू र निःशुल्क रूपमा सधैँ उपलब्ध 59 recurring/keyless प्रदायकहरूसहित सुरु गर्न $0 · एउटा कन्फिगमार्फत 39 CLI/agent एकीकरणहरू · /v1 मा OpenAI, Claude, Gemini र Responses API अनुकूलता · सर्किट ब्रेकर, TLS stealth, MCP का 129 उपकरणहरू, A2A, मेमोरी, guardrails, evals तथा 9,500+ ट्र्याक गरिएका परीक्षण फाइलहरूमा 65,000+ स्थिर परीक्षण घोषणासहित उत्पादन नियन्त्रणहरू।"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# OmniRoute किन?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="OmniRoute किन — 10 वटा ड्यासबोर्ड, निष्क्रिय API कुञ्जीहरू र अप्रत्याशित बिलहरू व्यवस्थापन गर्न छोड्नुहोस्। दैनिक 10 समस्याहरू र समाधानहरू: प्रयोग नभई कोटा समाप्त हुनु → सदस्यताहरूको अधिकतम उपयोग; कोड लेख्दै गर्दा दर सीमा पुग्नु → 4-तहको स्वचालित फलब्याक (Subscription → API → Cheap → Free); उपकरणका आउटपुटहरूले टोकन खपत गर्नु → RTK + Caveman कम्प्रेसन (15–95%); महँगा API हरू → पहिले कम input-token मूल्यहरू प्रयास गर्ने लागत-अप्टिमाइज्ड रुटिङ; प्रत्येक उपकरणको आफ्नै सेटअप → एउटा एन्डपोइन्ट, एउटा ड्यासबोर्ड; AI अवरुद्ध हुनु → 3-स्तरीय प्रोक्सी + TLS stealth; निष्क्रिय कुञ्जीहरू → 3-तहको लचिलोपन (सर्किट ब्रेकर, कुञ्जी cooldown, model lockout); टोलीले एउटै सदस्यता साझा गर्नु → उचित-हिस्सा कोटासहितका कुञ्जी पूलहरू; कसैको क्लाउडमार्फत prompt पठाइनु → AES-256-GCM इन्क्रिप्ट गरिएका कुञ्जीसहित local-first; खर्चको दृश्यता नहुनु → प्रत्यक्ष विश्लेषण (प्रयोग, कोटा, बचत, p95 विलम्बता)।"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute अनुरोध प्रवाह: तपाईंको IDE वा CLI (Claude Code, Cursor, Cline…) ले एउटा स्थानीय एन्डपोइन्ट (http://localhost:20128/v1) मा कल गर्छ; OmniRoute Smart Router (RTK + Caveman कम्प्रेसन, 22 रुटिङ रणनीतिहरू, सर्किट ब्रेकरहरू, TLS stealth, MCP, A2A, guardrails) ले योग्य स्वस्थ लक्ष्य उपलब्ध रहँदासम्म 4 प्रदायक तहहरूमा फलब्याक गर्न सक्छ — तह 1 Subscription, तह 2 API Key, तह 3 Cheap र तह 4 Free।"/>

</div>

<br/>

## उपलब्ध

तपाईंले गर्न चाहेको कामअनुसार समूहबद्ध गरिएको यस README को प्रत्येक खण्ड।

| लक्ष्य                   | खण्डहरू                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **सुरु गर्नुहोस्**          | [इन्स्टल गर्नुहोस्, जडान गर्नुहोस्, पहिलो अनुरोध पठाउनुहोस्](#install-connect-a-provider-then-route-through-one-endpoint) · [छिटो सुरुवात](#quick-start) · [थप इन्स्टल विधिहरू](#more-install-methods--docker-source-pnpm-arch) · [निःशुल्क-स्तर टोकन बजेट](#free-tokens) · [भाषाहरू](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **बुझ्नुहोस्**             | [प्रतिज्ञा](#the-promise) · [OmniRoute किन?](#why-omniroute) · [OmniRoute लाई के कुराले फरक बनाउँछ](#what-sets-omniroute-apart) · [गेटवे निरन्तर विस्तार हुँदैछ](#the-gateway-keeps-growing) · [नयाँ के छ](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **रुट गर्नुहोस्**          | [संयोजनहरू](#combos-the-flagship) · [शून्य-कन्फिगरेसन `auto`](#zero-config-just-use-auto) · [२२ रुटिङ रणनीतिहरू](#routing-strategies) · [लचकताका तहहरू](#resilience-is-built-in-3-independent-layers) · [OmniRoute राडार](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **प्रदायकहरू र उपकरणहरू** | [AI प्रदायकहरू](#ai-providers) · [हरेक प्रमुख ल्याब](#every-major-lab--through-one-endpoint) · [हरेक दिन वा महिना निःशुल्क](#free-every-day-or-month) · [परीक्षण र साइनअप क्रेडिटहरू](#trial-and-signup-credits) · [संगत CLI हरू र कोडिङ एजेन्टहरू](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **यसलाई चलाउनुहोस्**     | [OmniRoute कहाँ चल्छ](#where-omniroute-runs) · [VS Code का लागि OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS का लागि OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [निजी र local-first](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **CLI र प्रोटोकलहरू**    | [पूर्ण CLI, MCP र A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [रिमोट मोड](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [एजेन्ट जडान गर्नुहोस्](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **टोकन बचत गर्नुहोस्**    | [कम्प्रेसनको अवलोकन](#save-1595-tokens--automatically) · [यसले कसरी काम गर्छ](#how-it-works--pipeline-architecture--savings-math) · [१३ इन्जिनहरूको स्ट्याक](#engine-stack) · [आउटपुट शैलीहरू र प्रत्येक अनुरोधको नियन्त्रण](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **हेर्नुहोस्**             | [कार्यरत OmniRoute](#omniroute-in-action) · [भिडियो मार्गदर्शिकाहरू](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **सन्दर्भ**              | [प्राविधिक स्ट्याक](#tech-stack) · [दस्तावेजीकरण](#documentation) · [नयाँ प्रयोगकर्ताहरू](#if-you-are-new-to-omniroute) · [अपरेटरहरू](#if-you-are-deploying-or-operating-a-server) · [रुटिङसम्बन्धी दस्तावेज](#if-you-want-to-control-how-requests-are-routed) · [खर्च र कोटा](#if-you-want-to-track-spend-and-quota) · [प्रदायकसम्बन्धी मार्गदर्शिकाहरू](#if-you-are-connecting-a-specific-provider) · [टोकन र सन्दर्भ](#if-you-want-to-save-tokens-or-add-context) · [कोडिङ उपकरणहरू र CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [एक्सटेन्सनहरू र ट्राफिक](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [अपस्ट्रिम प्रोक्सीहरू](#if-you-route-upstream-traffic-through-proxies) · [सुरक्षा समीक्षा](#if-you-are-reviewing-security) · [कोड](#if-you-want-to-understand-the-code) · [योगदान](#if-you-want-to-contribute) · [एसेटसम्बन्धी टिप्पणीहरू](#if-you-are-looking-for-asset-notes) |
| **समुदाय**              | [समुदाय र सहायता](#community--help) · [समुदायमा सामेल हुनुहोस्](#join-the-community) · [शीर्ष योगदानकर्ताहरू](#top-contributors) · [मर्ज गरिएका pull request अनुसार](#external-contributors-by-merged-pull-requests) · [GitHub-आरोपित कमिटअनुसार](#github-attributed-commits) · [सबै योगदानकर्ताहरू](#1200-contributors) · [योगदान कसरी गर्ने](#how-to-contribute) · [नयाँ संस्करण जारी गर्नुहोस्](#releasing-a-new-version) · [स्टारहरू](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **समर्थन र श्रेय**        | [OmniRoute लाई समर्थन गर्नुहोस्](#support-omniroute) · [प्रायोजकहरू](#sponsors) · [ओपन सोर्स मित्रहरू](#supported-by-our-open-source-friends) · [इजाजतपत्र](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **आभार**               | [अवलोकन](#acknowledgments) · [वंशावली र गेटवे](#lineage--gateway) · [कम्प्रेसन इन्जिनहरू](#context--token-compression--engines) · [संक्षिप्त ढाँचाहरू र कोड-सचेत उपकरणहरू](#compact-formats-token-research--code-aware-tooling) · [मेमोरी र RAG](#memory--rag) · [ट्राफिक निरीक्षण र MITM](#traffic-inspection-mitm--transparent-proxy) · [मोडेल डेटा, अवलोकनयोग्यता र UI](#model-data-observability--ui) · [सुरक्षा](#security) · [पूरक उपकरणहरू](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

<br/>

<a id="combos-the-flagship"></a>

## कम्बोहरू: प्रमुख सुविधा

1. **`auto` बाट सुरु गर्नुहोस्।** आफ्नो OpenAI-compatible क्लाइन्टमा मोडेल सेट गर्नुहोस्। OmniRoute ले जडान गरिएका प्रदायकहरूबाट भर्चुअल कम्बो बनाउँछ र उम्मेदवारहरूको प्रत्यक्ष मूल्याङ्कन गर्छ।
2. **थप नियन्त्रणका लागि कम्बो सुरक्षित गर्नुहोस्।** नाम, लक्ष्य सूची र रणनीति छनोट गर्नुहोस्, त्यसपछि त्यो नामलाई मोडेलका रूपमा प्रयोग गर्नुहोस्। रणनीतिले कुन लक्ष्य पहिले प्रयोग गर्ने र बाँकीलाई कसरी प्रयास गर्ने भन्ने निर्धारण गर्छ।

कम्बोले मोडेलहरूबीच स्वचालित रूपमा रुट गर्छ। कोटा सकिएमा, प्रदायक असफल भएमा वा मोडेल लकआउट भएमा, यसले अर्को योग्य र स्वस्थ लक्ष्य प्रयास गर्छ।

<a id="zero-config-just-use-auto"></a>

### शून्य-कन्फिगरेसन: `auto` मात्र प्रयोग गर्नुहोस्

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

भेरियन्टहरूले भारहरू समायोजन गर्छन्। अन्तिम-ज्ञात-सफल रुटिङले असफल नहुँदासम्म अन्तिम सफल प्रदायकमै रहन्छ, त्यसपछि पुनः मूल्याङ्कन गर्छ। `auto/fast` र `auto/cheap` ले प्राथमिकता व्यक्त गर्छन्, तर सबैभन्दा छिटो वा सस्तो मोडेलको ग्यारेन्टी गर्दैनन्।

| Model ID            | व्यवहार                                                                                                                                                                                                                                                            |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | सन्तुलित डिफल्ट भारहरू।                                                                                                                                                                                                                                               |
| `auto/fast`         | कम विलम्बता र प्रदायकको स्वास्थ्यलाई प्राथमिकता दिन्छ।                                                                                                                                                                                                                   |
| `auto/cheap`        | कम क्याटलग मूल्यहरूलाई प्राथमिकता दिन्छ।                                                                                                                                                                                                                                |
| `auto/coding`       | कोड उत्पादनका लागि गुणस्तर-प्राथमिक भारहरू।                                                                                                                                                                                                                            |
| `auto/smart`        | १०% अन्वेषणसहित गुणस्तर-प्राथमिक भारहरू (डिफल्ट ५%)।                                                                                                                                                                                                                     |
| `auto/lkgp`         | `auto` जस्तै भारहरूसहित स्पष्ट अन्तिम-ज्ञात-सफल रुटिङ।                                                                                                                                                                                                                    |
| `auto/subscription` | प्रत्यक्ष रूपमा प्रमाणित गरिएको योजनाको कोटा मात्र प्रयोग गर्छ। कुनै पनि उपलब्ध नभएमा HTTP 503 फर्काउँछ र बिल लाग्ने फलब्याकबाट बचाउँछ।                                                                                                                                            |
| `auto/thrifty`      | योजना → कीलेस → निःशुल्क → सस्तो → प्रिमियम। बिल लाग्ने मोडेलसम्म पुग्न सक्छ र कोटा तथा कूलडाउनले अनुमति दिएमा योजनामा फर्कन्छ।                                                                                                                                                    |
| `auto/offline`      | कोटा र दर-सीमा हेडरूमलाई प्राथमिकता दिन्छ। अनुरोधहरू अझै पनि तपाईंका प्रदायकहरूमा पठाइन्छन्।                                                                                                                                                                                  |
| `auto/chaos`        | समानान्तर रूपमा प्रत्येक प्रदायकका लागि एउटा मोडेल, डिफल्ट रूपमा पाँचसम्म वा कन्फिगर गरिएमा दससम्म। प्रत्येक मोडेलका लागि एउटा अपस्ट्रिम कल। उत्कृष्ट-र्याङ्क भएको जवाफ फर्काउँछ, वा उत्कृष्ट मोडेल असफल भएमा अन्तिम सफल प्यानल जवाफ फर्काउँछ। जज प्रयोग गरी जवाफहरू संश्लेषण गर्न `fusion` प्रयोग गर्नुहोस्। |

श्रेणी र वैकल्पिक तहका उदाहरणहरूमा `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` र `auto/vision` समावेश छन्। जडान गरिएका उम्मेदवारहरूमध्ये कुनै पनि मेल नखाएमा, अनुरोधले HTTP 503 फर्काउँछ र पूल सीमित नै रहन्छ। [Auto-Combo मार्गदर्शिका](./docs/routing/AUTO-COMBO.md) · [सदस्यता-प्राथमिक रुटिङ](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### वा आफ्नै बनाउनुहोस्: २२ रुटिङ रणनीतिहरू

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI ले २२ मध्ये १५ रणनीतिहरू स्वीकार गर्छ। ड्यासबोर्ड र कम्बोज API ले सबै २२ रणनीतिहरू स्वीकार गर्छन्।

| Strategy            | Behavior                                                                                                                                                                                                    |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16-factor Auto-Combo स्कोररद्वारा उम्मेदवारहरूलाई लाइभ रूपमा क्रमबद्ध गर्नुहोस्।                                                                                                                                       |
| `cache-optimized`   | प्रम्प्ट प्रिफिक्स क्यासमा राख्ने सम्भावना भएको खातालाई प्राथमिकता दिनुहोस्।                                                                                                                                            |
| `context-optimized` | पहिला सबैभन्दा ठूलो ज्ञात कन्टेक्स्ट विन्डो प्रयास गर्नुहोस्।                                                                                                                                                            |
| `context-relay`     | आफ्नो क्रम कायम राख्नुहोस् र खाताहरू बदल्दा कुराकानीको सारांश पठाउनुहोस्।                                                                                                                                              |
| `cost-optimized`    | क्याटलग इनपुट-टोकन मूल्यअनुसार क्रमबद्ध गर्नुहोस्, अज्ञातहरूलाई अन्त्यमा राख्नुहोस्। अन्तिम अनुरोधको लागत फरक हुन सक्छ।                                                                                                          |
| `expiry-first`      | समाप्त हुने सम्भावना भएको कोटा खर्च गर्नुहोस्—रिसेट हुनुअघिसम्म प्रति घण्टा बाँकी सबैभन्दा धेरै कोटा पहिला।                                                                                                                    |
| `fill-first`        | पहिलो उपलब्ध लक्ष्यमा त्यो सकिएसम्म वा असफल नभएसम्म रहनुहोस्, त्यसपछि अर्कोमा जानुहोस्।                                                                                                                                 |
| `fusion`            | समानान्तर रूपमा एउटा प्यानललाई क्वेरी गर्नुहोस् र एउटा निर्णायकबाट एक उत्तर संश्लेषण गराउनुहोस्।                                                                                                                           |
| `headroom`          | 5-hour र साप्ताहिक विन्डोमध्ये सबैभन्दा धेरै खाली क्षमता भएको छान्नुहोस्।                                                                                                                                               |
| `jev`               | TypeSafe Jev ले तपाईंको क्रमबद्ध सूचीका कुन प्रविष्टिहरू चल्ने भनेर छनोट गर्छ। प्रत्येक अनुरोधमा एउटा अंश पठाउन र सशुल्क TypeSafe कलहरू प्रयोग गर्न `COMBO_JEV_STRATEGY_ENABLED` सक्रिय गर्नुहोस्। यसलाई बन्द राख्दा तपाईंको क्रम लागू हुन्छ। |
| `least-used`        | यस कम्बोमा रेकर्ड गरिएका अनुरोधहरू सबैभन्दा कम भएको लक्ष्य छान्नुहोस्।                                                                                                                                                  |
| `lkgp`              | अन्तिम पटक सफल भएको प्रदायकलाई पहिला प्रयास गर्नुहोस्, अन्यथा आफ्नो क्रम कायम राख्नुहोस्।                                                                                                                               |
| `p2c`               | दुईवटा लक्ष्यको नमुना लिएर सफलता दर र विलम्बताका आधारमा छनोट गर्नुहोस्।                                                                                                                                             |
| `pipeline`          | प्रत्येक चरणको आउटपुटलाई क्रमअनुसार अर्को लक्ष्यमा पठाउनुहोस् र अन्तिम उत्तर मात्र फर्काउनुहोस्।                                                                                                                             |
| `priority`          | आफ्नै क्रममा लक्ष्यहरू प्रयास गर्नुहोस्। सत्रको स्थायित्वले यो क्रम कायम राख्छ।                                                                                                                                             |
| `quota-weighted`    | समाप्त भएका खाताहरू छोड्नुहोस् र बाँकी कोटा तथा चलिरहेका लोडका आधारमा छनोट गर्नुहोस्।                                                                                                                                 |
| `random`            | प्रत्येक अनुरोधका लागि क्रम फेरबदल गर्नुहोस्। एउटै पहिलो लक्ष्य दोहोरिन सक्छ।                                                                                                                                            |
| `reset-aware`       | सत्र र साप्ताहिक विन्डोहरूमा बाँकी कोटा तथा रिसेट हुन लाग्ने समयका आधारमा स्कोर गर्नुहोस्।                                                                                                                               |
| `reset-window`      | जसको कोटा विन्डो सबैभन्दा चाँडो रिसेट हुन्छ, त्यो खाता प्रयास गर्नुहोस्।                                                                                                                                                |
| `round-robin`       | क्रमअनुसार घुमाउँदै जानुहोस्, पूर्वनिर्धारित रूपमा प्रत्येक लक्ष्यका लागि तीन सफलताहरू।                                                                                                                                      |
| `strict-random`     | फेरबदल गरिएको डेकबाट छनोट गर्नुहोस्, ताकि दोहोरिनुअघि प्रत्येक लक्ष्यले एकपटक नेतृत्व गरोस्।                                                                                                                                |
| `weighted`          | भारका आधारमा पहिलो लक्ष्य छनोट गर्नुहोस् र बाँकीलाई फलब्याकका रूपमा राख्नुहोस्। विभाजन सांख्यिकीय हुन्छ। कडा घुम्तीका लागि `round-robin` प्रयोग गर्नुहोस्।                                                                       |

कोटा रणनीतिहरूले प्रदायकहरूले रिपोर्ट गरेको अवस्थामा 5-hour र साप्ताहिक सदस्यता विन्डोसहित लाइभ डेटा प्रयोग गर्छन्। `fusion` र `pipeline` ले प्रत्येक अनुरोधका लागि धेरै अपस्ट्रिम कलहरू गर्छन्।

16-factor स्कोररले कोटा, स्वास्थ्य, लागत, विलम्बता, कार्यअनुकूलता, स्थिरता, तह प्राथमिकता, तह आत्मीयता, विशिष्टता मिलान, कन्टेक्स्ट आत्मीयता, क्यास आत्मीयता, सत्र उपलब्धता, रिसेट-विन्डो आत्मीयता, कनेक्सन घनत्व, गुणस्तर र विश्वसनीयता प्रयोग गर्छ। प्रोफाइलअनुसार भारहरू फरक हुन्छन्। क्यास आत्मीयता, रिसेट-विन्डो आत्मीयता र विश्वसनीयताको पूर्वनिर्धारित भार शून्य हुन्छ। [स्कोरिङ कारकहरू](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="सबै 22 सार्वजनिक OmniRoute कम्बो राउटिङ रणनीतिहरूले लक्ष्यहरू कसरी छनोट, क्रमबद्ध वा शृङ्खलाबद्ध गर्छन् भन्ने देखाउने एनिमेटेड ग्रिड।"/>

सुरक्षित गरिएको कम्बोमा `strategy: "auto"` हुँदा, `config.routerStrategy` ले `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` वा `decision` चयन गर्छ। [स्वचालित राउटर रणनीतिहरू](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="उदाहरण छनोटहरू र उपनामहरूसहित समूहबद्ध आठ स्वचालित राउटर रणनीतिहरू। तिनका निर्णयकर्ता उपलब्ध नभएमा nadir र decision rules मा फर्किन्छन्।"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### लचकता अन्तर्निर्मित छ: 3 स्वतन्त्र तहहरू

विफलताहरू तीनवटा दायरामा व्यवस्थापन गरिन्छन्, त्यसैले एउटा खराब मोडेलले यसको खातालाई बन्द गराउँदैन, र एउटा खराब खाताले यसको प्रदायकलाई बन्द गराउँदैन।

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute को लचकता: 3 स्वतन्त्र स्व-उपचार तहहरू, प्रत्येक विफलताका लागि उपयुक्त तह। तह 1, प्रदायक सर्किट ब्रेकर (सम्पूर्ण प्रदायक): 408/500/502/503/504 मा मात्र सक्रिय हुन्छ, OAuth प्रदायकहरूका लागि 8 वा API-कुञ्जी प्रदायकहरूका लागि 12 विफलतापछि खुल्छ, 60s वा 30s पछि HALF-OPEN परीक्षणमा रिसेट हुन्छ, र रिकभरी सुस्त रूपमा हुन्छ; OPEN हुँदा कम्बोले अर्को प्रदायकमा रुट गर्छ। तह 2, कनेक्सन कूलडाउन (एउटा कुञ्जी वा खाता): OAuth का लागि आधार 5s वा API-कुञ्जीका लागि 3s, anti-thundering-herd सुरक्षा सहितको घाताङ्कीय ब्याकअफ, सफलताले त्रुटि अवस्था हटाउँछ; एउटा कूलिङ कुञ्जीलाई छोडेर सहोदर कुञ्जीहरूले सेवा दिइरहन्छन्। तह 3, मोडेल लकआउट (एउटा मोडेल): प्रत्येक मोडेलको 429, 404 वा पहुँच अस्वीकृतिमा केवल त्यो मोडेल लक हुन्छ, सम्पूर्ण कनेक्सन कहिल्यै हुँदैन। टर्मिनल अवस्थाहरू (प्रतिबन्धित, म्याद सकिएको, क्रेडिट समाप्त) अपरेटरको प्रतीक्षामा रहन्छन्; ती कूलडाउन होइनन्।"/>

#### सम्पूर्ण प्रदायक बन्द हुँदा

**प्रदायक सर्किट ब्रेकर** 408, 500, 502, 503 वा 504 स्थिति भएका 8 (OAuth) वा 12 (API कुञ्जी) विफलतापछि खुल्छ। खुला रहुञ्जेल कम्बोहरूले त्यो प्रदायकलाई छोड्छन्। 60 s वा 30 s पछि, एउटा परीक्षण अनुरोधले यो बन्द हुने कि नहुने निर्णय गर्छ।

#### एउटा कुञ्जी वा खाता दर-सीमित हुँदा

**कनेक्सन कूलडाउन** ले 5 s (OAuth) वा 3 s (API कुञ्जी) बाट सुरु हुने घाताङ्कीय ब्याकअफसहित केवल त्यही कनेक्सनलाई निष्क्रिय राख्छ। त्यही प्रदायकका अन्य कुञ्जीहरूले सेवा दिइरहन्छन्।

#### एउटा मोडेल अस्वीकार हुँदा

**मोडेल लकआउट** ले प्रत्येक मोडेलको 429, 404 वा पहुँच अस्वीकृतिपछि त्यही कनेक्सनमा केवल त्यो मोडेललाई रोक्छ। त्यही कनेक्सनका अन्य मोडेलहरूले सेवा दिइरहन्छन्।

प्रतिबन्धित, म्याद सकिएका र क्रेडिट समाप्त भएका कनेक्सनहरू कूलडाउन होइनन्, टर्मिनल अवस्थाहरू हुन्: तिनलाई ठीक गर्न तपाईंको प्रतीक्षामा रहन्छन्।

<sub>[Auto-Combo इन्जिन](docs/routing/AUTO-COMBO.md) · [लचकता मार्गदर्शिका](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute लाई अलग बनाउने विशेषताहरू

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute लाई अलग बनाउने कुरा — 13 वटा क्षमतामा 9router, OpenRouter, CLIProxyAPI र LiteLLM सँगको मिति-सहितको सुविधा झलक। OmniRoute: 541 प्रदायक, निःशुल्क प्रस्ताव भएका 140+ प्रदायक, 22 राउटिङ रणनीति, 13-इन्जिन टोकन कम्प्रेसन, 129 उपकरणसहितको बिल्ट-इन MCP सर्भर, A2A एजेन्ट प्रोटोकल, स्थायी मेमोरी, गार्डरेल, क्लाउड एजेन्ट, TLS फिङ्गरप्रिन्ट स्टेल्थ, Desktop/Termux/PWA र 67 i18n UI लोकेल। OmniRoute MIT-लाइसेन्स प्राप्त र आफैं होस्ट गर्न मिल्ने छ। प्रतिस्पर्धीका क्षमता र संख्या परिवर्तन हुन सक्छन्; लिङ्क गरिएको विधि हेर्नुहोस्।"/>

<sub>📊 9router, OpenRouter, CLIProxyAPI र LiteLLM सँगको पूर्ण विधिशास्त्र र प्रत्येक सुविधाको विवरण → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## हाम्रा Open Source Friends द्वारा समर्थित

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — खुला सीमावर्ती बुद्धिमत्ता · 2.8T प्यारामिटर · 1M-टोकन सन्दर्भ"/>
  </a>
</p>

> **Open Source Friend का रूपमा सहभागी हुन चाहनुहुन्छ?** यी कम्पनीहरूले open source लाई समर्थन गर्छन् र OmniRoute लाई अघि बढ्न मद्दत गर्छन् — र उनीहरूले दिएको प्रत्येक टोकन कहाँ प्रयोग हुन्छ भनेर हामी सार्वजनिक रूपमा बताउँछौँ। सम्पर्क गर्नुहोस्: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="संस्थापक Open Source Friend"/>
    </td>
    <td>
      यो परियोजनालाई समर्थन गरेकोमा हाम्रा संस्थापक Open Source Friend, <b>Kimi (Moonshot AI)</b> लाई धन्यवाद! Kimi खुला-वेट K2 र K3 मोडेल परिवारहरू पछाडिको AI प्रयोगशाला हो — <b>Kimi K3</b> ले 1M-टोकनको सन्दर्भ विन्डो, नेटिभ भिजन र बन्द-मोडेलहरूको मूल्यको अंशमै सीमावर्ती-स्तरको कोडिङ उपलब्ध गराउँछ, साथै Claude Code, Codex र OmniRoute ले सेवा दिने प्रत्येक कोडिङ उपकरणसँग सिधै काम गर्छ।
      <br/><br/>
      <b>Kimi को समर्थनले के सम्भव बनाउँछ:</b> Kimi का API क्रेडिटहरूले OmniRoute को AI-प्रमाणित रिलिज पाइपलाइनलाई सक्षम बनाउँछन् — रिलिज हुनुअघि प्रत्येक pull request समीक्षा गर्ने <i>Kimi K3 द्वारा सञ्चालित merge validation</i> चरण — साथै दैनिक सुविधा विकासलाई पनि। दुवै माध्यममा पहिलो-श्रेणीको Kimi समर्थन उपलब्ध छ: प्रत्यक्ष <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) र <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code coding plan</a> (OAuth र API key)। Kimi को समर्थन कार्यक्रममा OmniRoute पहिलो ब्राजिलियन open-source परियोजना पनि हो। <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% अतिरिक्त क्रेडिटसहित Kimi API key प्राप्त गर्नुहोस् →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Open Source Friend"/>
    </td>
    <td>
      यो परियोजनालाई समर्थन गरेकोमा OmniRoute Open Source Friend, <b>Cheaper Inference</b> लाई धन्यवाद! Cheaper Inference लागतअनुसार क्रमबद्ध गरिएको gateway हो, जसले Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok र MiniMax गरी 42 वटा सीमावर्ती मोडेलहरू पुनः बिक्री गर्छ — एउटै OpenAI-compatible endpoint पछाडि, र मोडेल निर्माताको सूची मूल्यभन्दा बढी शुल्क कहिल्यै नलिई प्रत्येक अनुरोधलाई सबैभन्दा सस्तो योग्य प्रदायकमा पठाउँछ।
      <br/><br/>
      <b>OmniRoute मा पहिलो-श्रेणीको समर्थन:</b> Chat Completions, नेटिभ <code>/v1/responses</code> endpoint, vision, tool calling र 3 image models (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, <code>cheaperinference/&lt;model&gt;</code> का रूपमा पहुँचयोग्य)। <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API key प्राप्त गर्नुहोस् →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> ट्याग भएका लिङ्कहरू साझेदार लिङ्क हुन्। तपाईंलाई कुनै अतिरिक्त लागत नपारी तिनले परियोजनालाई आर्थिक सहयोग गर्छन्।</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Affiliates Promo</b> — हामीलाई प्रायोजन नगर्ने प्रदायकहरूका निःशुल्क साइनअप कुपनहरू (विस्तार गर्न क्लिक गर्नुहोस्)</sub></summary>

<sub><i>यो खण्ड केवल referral/coupon codes का लागि हो। प्रायोजित साझेदारीहरू माथिको <b>🤝 हाम्रा Open Source Friends द्वारा समर्थित</b> खण्डमा छन्। यहाँ सूचीबद्ध प्रदायकहरूसँग OmniRoute को कुनै प्रायोजन वा साझेदारी छैन — यी जोसुकैले प्रयोग गर्न सक्ने सार्वजनिक कुपनहरू हुन्।</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Referral link (आधिकारिक साइट: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>दैनिक $25 check-in credit</b>, र invite code प्रयोग गरेर साइन अप गर्दा थप $50 प्राप्त हुन्छ (2026-11-28 मा जाँच गरिएको; निःशुल्क server, बढी latency को अपेक्षा गर्नुहोस् — production का लागि होइन, परीक्षणका लागि उत्तम)। OmniRoute मा <b>v3.8.50</b> देखि पहिलो-श्रेणीको समर्थन: Chat Completions, Anthropic-compatible wire format र OpenAI-compatible path। यसको सार्वजनिक मोडेल सूचीमा हाल <code>gpt-6.1-sol</code> र <code>gpt-5.6-sol</code> देखिन्छन्। <b><a href="https://agentrouter.org/register?aff=70LM">साइन अप गर्नुहोस् →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Affiliate link — OmniRoute को यस प्रदायकसँग कुनै प्रायोजन वा साझेदारी छैन।</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRoute प्रयोगकर्ताहरूलाई लाभ हुने उदार निःशुल्क साइनअप कुपन भएको अर्को प्रदायकबारे थाहा छ? एउटा issue खोल्नुहोस्, हामी यसलाई यहाँ थप्नेछौँ।</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute लाई सहयोग गर्नुहोस्

OmniRoute MIT-लाइसेन्स प्राप्त परियोजना हो र खुला रूपमा सञ्चालन तथा मर्मत गरिन्छ। यसले तपाईंको समय वा पैसा बचत गर्छ भने, यसलाई स्वतन्त्र राख्न सहयोग गर्ने यी उपायहरू छन्। प्रायोजनले राउटिङलाई कहिल्यै प्रभाव पार्दैन: यसले दृश्यता किन्छ, श्रेणीकरण होइन।

<table>
  <tr><th align="left">विधि</th><th align="left">उपयुक्त</th><th align="left">लिङ्क</th></tr>
  <tr><td nowrap><b>रिपोजिटरीलाई Star गर्नुहोस्</b></td><td>निःशुल्क, र यसले दृश्यता बढाउन सहयोग गर्छ</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute लाई Star गर्नुहोस्</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>एकपटक वा मासिक। व्यक्तिगत खाताबाट गरिएका प्रायोजनमा प्लेटफर्म शुल्क लाग्दैन</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>छिटो एकपटकको सहयोग, दाताले साइनअप गर्नुपर्दैन</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>सानो, अनौपचारिक सहयोग</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>नियमित सहयोग, गैर-नाफामूलक संस्थाद्वारा सञ्चालित</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>कम्पनीहरू, इनभ्वाइसहरू</sub></td><td>चाँडै खुल्दैछ: कलेक्टिभले वित्तीय होस्टको स्वीकृति पर्खिरहेको छ र हालसम्म योगदान स्वीकार गर्दैन</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (ब्राजिल)</td><td>तत्काल, कुनै शुल्क छैन</td><td>तलको कुञ्जी र QR</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero चाँडै उपलब्ध हुनेछ)</td><td>तलका ठेगानाहरू</td></tr>
</table>

### कम्पनीको रूपमा प्रायोजन

कम्पनीहरूले GitHub Sponsors मार्फत GitHub संगठन खाताबाट आजै प्रायोजन गर्न सक्छन्, जसले संगठनहरूका लागि इनभ्वाइससहितको बिलिङ उपलब्ध गराउँछ। [Open Collective पृष्ठ](https://opencollective.com/omniroute) इनभ्वाइस र सार्वजनिक लेखाङ्कन आवश्यक पर्ने कम्पनीहरूका लागि तयार गरिएको हो, तर वित्तीय होस्टले स्वीकृति दिएपछि मात्र खुल्नेछ। करसम्बन्धी व्यवस्था उक्त होस्ट र तपाईंको देशमा निर्भर हुनेछ। OmniRoute ले कुनै योगदान कर-कटौतीयोग्य हुन्छ भनेर वाचा गर्दैन।

### PIX (ब्राजिल)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR कोड"/>

कुञ्जी (अनियमित): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">सिक्का</th><th align="left">नेटवर्क</th><th align="left"><img width="2000" height="0" alt=""> ठेगाना</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>ठेगाना चाँडै उपलब्ध हुनेछ</td></tr>
</table>

> [!IMPORTANT]
> प्रत्येक सिक्का देखाइएको नेटवर्कमै मात्र पठाउनुहोस्। गलत नेटवर्कमार्फत गरिएको स्थानान्तरणले रकम गुम्न सक्छ।

त्रुटि भेट्टाउनुभयो वा प्रतिक्रिया दिन चाहनुहुन्छ? [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) खोल्नुहोस्।

<br/>

<p><strong>डेभलपर नोटहरू:</strong> विकासकर्ताको सुविधाका लागि npm install/postinstall को क्रममा परियोजनाले स्थानीय <code>.env</code> फाइल सिर्जना गर्न सक्छ। यो फाइललाई <code>.gitignore</code> मार्फत जानाजानी बेवास्ता गरिएको छ र यसलाई कहिल्यै कमिट गर्नुहुँदैन। गल्तीले कमिट भएमा, बाहिरिएका कुनै पनि गोप्य जानकारी परिवर्तन गर्नुहोस् र फाइललाई इतिहासबाट हटाउनुहोस्। स्थानीय वातावरण फाइल र गोप्य जानकारी व्यवस्थापनसम्बन्धी मार्गदर्शनका लागि <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> हेर्नुहोस्।</p>

## OmniRoute Radar

Radar ले रिलिजहरूबीच हस्ताक्षरित निःशुल्क-टियर क्याटलगलाई अद्यावधिक राख्छ। लाइभ Radar क्याटलग र offers club निःशुल्क छन्। यसको बदलामा, हामी GitHub मा स्टार दिन अनुरोध गर्छौं। Sync ऐच्छिक हो। यो सक्रिय भएपछि, OmniRoute ले हस्ताक्षरित फिडहरू डाउनलोड गर्छ र फिड सेवाले तपाईंको IP ठेगाना देख्छ। OmniRoute ले तपाईंको स्टार प्रमाणित गर्न तपाईंको GitHub token एक पटक पठाउँछ, त्यसपछि प्रत्येक sync मा तपाईंको GitHub user ID र login सहितको pass पठाउँछ। कुनै promotion मा मतदान गर्दा अनियमित installation ID पठाइन्छ। Radar ले prompts, responses, model traffic, provider credentials वा provider configuration कहिल्यै प्राप्त गर्दैन ([Radar ले के प्राप्त गर्छ](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise))।

माथिका संख्याहरू यस release सँग पठाइएको क्याटलगबाट आएका हुन्। Radar ले releases बीचमा अझ नयाँ डेटा देखाउन सक्छ। हरेक हप्ता नयाँ निःशुल्क प्रस्तावहरू र promotions थपिन्छन्। Radar मा वास्तविक संख्या बढेको हेर्नुहोस्।

**[Radar पृष्ठ खोल्नुहोस् →](https://radar.omniroute.online/)** · **[Radar कसरी काम गर्छ →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## नयाँ के छ

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

सबैभन्दा नयाँ release। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)।

- **बजेट नियमहरू।** साझा पूल र व्यक्तिगत ओभरराइडसहित API-key समूहहरूमा प्रत्येक व्यक्तिका लागि खर्च सीमा सेट गर्नुहोस्। तपाईंले नियम नबनाएसम्म केही पनि परिवर्तन हुँदैन। [बजेट नियमहरू](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 मोडेलहरू।** Claude Opus 5.6 र Claude Sonnet 5.6 Anthropic, Claude Code, Amazon Bedrock र Vertex AI मा उपलब्ध छन्। डिफल्ट मोडेलहरू उस्तै रहन्छन्। [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **स्थायी रिजनिङ।** Codex app-server र OpenAI API-key जडानहरूका लागि `/v1/responses` मा Persistent मोड रोज्नुहोस्, ताकि एउटै अनुरोधले २४ घण्टासम्म तर्क कायम राख्न सकोस्। यस संस्करणमा streaming प्रयोग गर्नुहोस्। [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi।** CLI बाट `omp` सेटअप गरी सुरु गर्नुहोस्, र ड्यासबोर्डमा यसको प्रत्येक भूमिकाका लागि मोडेल छान्नुहोस्। [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **खोज र OCR।** DeepSeek Search र Fetch APIs प्रयोग गर्नुहोस्, वा कागजातहरू OCR.space, LlamaParse, Datalab, Unstructured र Nutrient मा पठाउनुहोस्। [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **स्पिच र स्थानीय मोडेलहरू।** Text-to-speech मा Azure AI Speech, Vercel AI Gateway र स्थानीय Ollama थपिएका छन्। Jan, KoboldCpp, GPT4All, SGLang र TabbyAPI स्थानीय chat runtime का रूपमा समावेश भएका छन्। [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **सञ्चालन।** एउटा webhook ले authentication असफल भएको account को नाम दिन्छ। सर्भरमा स्रोतसाधन कम हुँदा background requests लाई interactive ones भन्दा पहिले नै अस्वीकार गरिन्छ। [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

कोडिङ उपकरणका लागि `omniroute launch`, प्रत्येक API key का लागि लागत र टोकन सीमा, ऐच्छिक passkey sign-in, key holders का लागि opt-in quota page, समय-आधारित combo schedules र supporter key आवश्यक नपर्ने Radar। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)।

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto combos का लागि account preferences, `expiry-first` र `jev` strategies, endpoint अनुसार combos, पुनः प्रयोग गर्न मिल्ने API key policies र ChatGPT वा Microsoft 365 Copilot मार्फत sign-in। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)।

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

पुनःडिजाइन गरिएको dashboard, team cost centers, API access का लागि Entra ID, dashboard sign-in का लागि two-factor authentication र Kubernetes manifests। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)।

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless mode, model discovery filters, प्रति-key model pinning, Nadir router र LLMLingua compression sidecar। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)।

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Subscription-first routing, `quota-weighted` strategy, orchestration dashboard, विस्तारित language support र OpenCode v2 plugin। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)।

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, opt-in Radar catalog, OmniConductor fleet delegation र desktop app लाई चलिरहेको server सँग जडान गर्ने support। [Release notes](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)।

सबै परिवर्तनका लागि [CHANGELOG.md](CHANGELOG.md) र योजनाबद्ध कामका लागि [ROADMAP.md](../../../ROADMAP.md) हेर्नुहोस्।

<br/>

<a id="compatible-clis--coding-agents"></a>

## मिल्दो CLIs र कोडिङ एजेन्टहरू

ड्यासबोर्ड क्याटलगमा **39 वटा इन्टिग्रेसनहरू** (28 वटा कोडिङ टुलहरू र 11 वटा एजेन्टहरू) सूचीबद्ध छन्। CLI manifest मा `omniroute run` मार्फत सुरु हुने Gemini CLI र यसले पत्ता लगाउन मात्र सक्ने चारवटा टुलहरू थपिन्छन्। यी सबैमध्ये **8 वटा** `omniroute run` मार्फत सुरु हुन्छन्, **12 वटा** `omniroute configure` मार्फत सेटअप गर्न सकिन्छन्, र **16 वटाका** लागि छुट्टै `setup-*` कमान्ड छ। तपाईंलाई चाहिने विकल्पअनुसार मार्ग छान्नुहोस्।

### यदि तपाईं एउटा कमान्डमा टुल सुरु गर्न चाहनुहुन्छ भने

`omniroute run` ले OmniRoute को URL र key लाई आफ्नो वातावरणमा राखेर टुल सुरु गर्छ। डिस्कमा केही पनि लेखिँदैन।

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

# वा प्रदायक र मोडेल अन्तरक्रियात्मक रूपमा छानेर टुलको आफ्नै कन्फिग लेख्नुहोस्:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

हरेक command ले सक्रिय remote context (`omniroute connect <host>`) लाई मान्यता दिन्छ। `--dry-run` ले केही पनि नचलाइकन ठ्याक्कै env र args प्रिन्ट गर्छ, र `--api-key-env NAME` ले key लाई shell history बाट बाहिर राख्छ। Qwen Code, Gemini CLI र Oh My Pi अस्थायी home मा चल्छन्, जुन exit भएपछि मेटाइन्छ। WhyCodes ले आफ्नो provider `config.toml` बाट मात्र पढ्छ, त्यसैले `run whycodes` अघि एकपटक `setup-whycodes` चलाउनुहोस्। → [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)

### यदि तपाईं OmniRoute बाट टुलको कन्फिग लेखाउन चाहनुहुन्छ भने

`omniroute configure <tool>` ले तपाईंलाई provider र model छान्न दिन्छ, त्यसपछि टुलको आफ्नै कन्फिग फाइल लेख्छ। माथिका सबै आठवटा launch target ले यसलाई समर्थन गर्छन्, साथै तलका चारवटा टुलहरूले पनि। थप चारवटा टुलका लागि यसको सट्टा छुट्टै `setup-*` कमान्ड छ।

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

| <img width="2000" height="0" alt=""> उपकरण                                                   | आदेश                            | यसले लेख्ने कुरा                                 |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                     |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                        |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                     |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                       |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json            |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                           |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                 |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                     |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json              |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                     |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json               |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive प्रमाणीकरण प्रोफाइल                     |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | केही पनि होइन; Cursor सेटिङका चरणहरू प्रिन्ट गर्छ |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo आयात JSON र autoImport pointer          |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                  |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                           |

### तपाईंको उपकरणले base URL मात्र लिन्छ भने

यी catalog प्रविष्टिहरूका लागि dashboard मा प्रत्येक उपकरणको मार्गदर्शिका उपलब्ध छ। उपकरणको OpenAI- वा Anthropic-compatible base URL लाई `http://localhost:20128/v1` मा सेट गर्नुहोस् र OmniRoute API कुञ्जी प्रयोग गर्नुहोस्। यीमध्ये तीनवटा (Factory Droid, Cursor Agent CLI र Warp AI) ले custom base URL लाई आंशिक रूपमा मात्र समर्थन गर्छन्।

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

### तपाईंको उपकरणमा आधार URL सेटिङ छैन वा केवल पत्ता लगाइन्छ भने

यी उपकरणहरूले अनुकूलित आधार URL स्वीकार गर्दैनन्। ZCode ले आफ्नो स्थानीय एप सर्भरमार्फत जडान गर्छ, Antigravity र Kiro ले OmniRoute का MITM लक्ष्यहरूमार्फत जडान गर्छन्, र Hermes मा केवल मार्गदर्शिका-आधारित प्रविष्टि छ (आधार-URL सेटअपका लागि Hermes Agent प्रयोग गर्नुहोस्)। Amp, Devin CLI, Qoder CLI र Windsurf तपाईंको मेसिनमा पत्ता लगाइन्छन्, तर क्याटलगमा छैनन्।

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

### काम गरिरहेको भनेर पनि रिपोर्ट गरिएका

deyin.ai र Zoo Code क्याटलग वा CLI manifest मा छैनन्। तिनलाई जेनेरिक OpenAI-compatible client का रूपमा कन्फिगर गर्नुहोस्।

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>खैरो पाठ भएका टाइलहरूले यस repository मा icon भण्डारण नगरिएका उपकरणहरूलाई जनाउँछन्; ती placeholder हुन्, परियोजनाहरूका logo होइनन्। प्रत्येक उपकरणको सेटअप → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode का package हरू: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (`omniroute setup opencode` द्वारा install गरिने OpenCode v1) र [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2)। पुरानो `@omniroute/opencode-provider` deprecated छ।</sub>

<a id="ai-providers"></a>

## 541 AI प्रदायक, 78 लाई निःशुल्क पहुँच

प्रत्येक सङ्ख्याले फरक कुरा गन्छ। तीमध्ये कुनै पनि अर्कोमा जोडिएको छैन।

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="हरेक सङ्ख्याले के गन्छ। 541 दर्ता भएका providers। 140+ मा निःशुल्क offer को चिनो लगाइएको छ। 78 मा निःशुल्क पहुँच: 75 मा API key सहित, 1 मा key बिना, 2 मा tool account मार्फत र 0 मा web chat मार्फत। निःशुल्क पहुँच भएका 369 catalog rows, 311 फरक free models, 40 recurring वा keyless providers, र प्रकाशित quota भएका 34 pools। प्रत्येक catalog row जोड्दा महिनामा ~11.8B निःशुल्क tokens, समाप्त भएका offers समेत; प्रत्येक shared quota लाई एकपटक मात्र गन्दा महिनामा ~135M।"/>

<sub>च्याट क्याटलग: 255 प्रदायकका स्थिर मोडेल सूचीहरू, 3,335 प्रदायक/मोडेल जोडीहरू, 1,614 फरक कच्चा मोडेल ID हरू।</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### एउटै endpoint मार्फत — हरेक प्रमुख प्रयोगशाला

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

<sub>दर्ता भएका 541 प्रदायकमध्ये 18 देखाइएका छन्। ती सबैलाई [प्रदायक सन्दर्भ](docs/reference/PROVIDER_REFERENCE.md) मा हेर्नुहोस्।</sub>

</div>

<a id="free-every-day-or-month"></a>

### हरेक दिन वा महिना निःशुल्क

यी प्रदायकहरूले आवर्ती वा कुञ्जीविहीन निःशुल्क पहुँच प्रदान गर्छन्।

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>पुनरावर्ती<br/>Kilo Auto Free, Tencent Hy3<br/>१२ वटा निःशुल्क मोडेल, प्रकाशित टोकन सीमा छैन</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>पुनरावर्ती<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>प्रतिदिन करिब २०० अनुरोध</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>पुनरावर्ती<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>प्रकाशित टोकन सीमा छैन</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>पुनरावर्ती<br/>ERNIE 4.0 8K<br/>प्रकाशित टोकन सीमा छैन</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>कुञ्जीविहीन<br/>२४ वटा मोडेल, कुञ्जी आवश्यक छैन<br/>अनाम पहुँच उपलब्ध गराउन सकिने हदसम्म मात्र</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>दैनिक<br/>९ वटा मोडेल<br/>प्रतिदिन १०K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>पुनरावर्ती<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>करिब ४० RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>दैनिक<br/><code>:free</code> मोडेलहरू<br/>एकपटकको $10 टप-अपले सीमा बढाएर प्रतिदिन १,००० अनुरोध पुर्याउँछ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>पुनरावर्ती<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>दर-सीमित, प्रकाशित टोकन सीमा छैन</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>दैनिक<br/>GPT-OSS 120B, GPT-OSS 20B<br/>प्रत्येक मोडेलका लागि दैनिक सीमा</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>मासिक<br/>Command A परिवार<br/>प्रतिमहिना करिब ८००K टोकन</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>मासिक<br/>morph-v3-large, morph-v3-fast<br/>प्रतिमहिना २०० अनुरोध</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### परीक्षण र साइनअप क्रेडिटहरू

यी परीक्षणहरू र साइनअप क्रेडिटहरू सकिने वा म्याद समाप्त हुने एकपटकका प्रस्तावहरू हुन्।

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>एकपटकको $5 क्रेडिट, ३० दिनका लागि मान्य। कार्ड आवश्यक छ।</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>९ वटा मोडेलमा साइनअप क्रेडिट</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow द्वारा सूचीकृत $0 मोडेलहरू<br/>पहिचान प्रमाणीकरणपछि $1 क्रेडिट र थप $0 मोडेलहरू</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>साइनअप गर्दा 5M टोकन, कार्ड आवश्यक छैन</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>$1 प्रारम्भिक क्रेडिट</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>$1–5 परीक्षण क्रेडिट</sub></td>
  </tr>
</table>

प्रदायकका सीमाहरू र योग्यताहरू परिवर्तन हुन सक्छन्; कोटामा निर्भर हुनुअघि प्रदायक जाँच गर्नुहोस्। पूर्ण सूची → [प्रदायक सन्दर्भ](docs/reference/PROVIDER_REFERENCE.md) · सीमाहरू, पूलहरू र बजेटको गणित → [निःशुल्क तहहरू](docs/reference/FREE_TIERS.md) · प्रत्यक्ष प्रयोग → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute कहाँ चल्छ

> एउटा सर्भर, धेरै ठाउँ: विश्वव्यापी npm इन्स्टल, कन्टेनर, डेस्कटप एप, macOS मेनु बार वा Android फोन। त्यसपछि क्लाइन्टहरू ब्राउजर, VS Code वा OpenCode बाट यसमा जडान हुन्छन्।

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="प्रति महिना npm डाउनलोडहरू"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute र cheaperinference/omniroute का संयुक्त Docker pull हरू"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub रिलिज सम्पत्ति डाउनलोडहरू"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX मा OmniCopilot संस्करण"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG डाउनलोडहरू"/></a>
</p>

### सर्भर चलाउनुहोस्

<table>
  <tr><th align="left">प्लेटफर्म</th><th align="left">इन्स्टल</th><th align="left">टिप्पणीहरू</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS र Linux। Node.js <code>&gt;=22.22.2 &lt;23</code> वा <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> र <code>linux/arm64</code>। पुराना इमेजहरू र <code>next</code> च्यानल <code>diegosouzapw/omniroute</code> मै रहन्छन्</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> वा Quadlet</td><td align="left"><a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> मा तयार युनिटहरू</td></tr>
  <tr><td align="left" nowrap><b>हेडलेस सर्भर / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">API मात्र, ड्यासबोर्ड बन्द। <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> मा सुरक्षित Compose बन्डल</td></tr>
  <tr><td align="left" nowrap><b>डेस्कटप एप (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases बाट डाउनलोड गर्नुहोस्</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel र Apple Silicon), Linux <code>.AppImage</code> र <code>.deb</code> (x64 र arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI बाट सिस्टम ट्रे</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows र ग्राफिकल Linux। ट्रे मेनुले ड्यासबोर्ड र लगहरू खोल्छ, स्वचालित सुरुआत टगल गर्छ, सर्भर रोक्छ</td></tr>
  <tr><td align="left" nowrap><b>macOS मेनु बार (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">समुदायले बनाएको एप। सर्भरको निगरानी र स्वचालित अपडेट गर्छ। Apple Silicon, macOS 13+। <a href="#omniroutetray">विवरण तल</a></td></tr>
  <tr><td align="left" nowrap><b>Linux tray (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">यसको repository बाट install गर्नुहोस्</a></td><td align="left">Community app। KDE Plasma 6 widget, साथै GNOME, XFCE र tiling window managers का लागि Qt tray। Server को निगरानी गर्छ र quotas तथा logs देखाउँछ। यसको लेखकले KDE Plasma 6 मा परीक्षण गरेको</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">रूट आवश्यक छैन। Node 22.x वा 24.x+ र नेटिभ मोड्युलहरूका लागि बिल्ड उपकरणहरू आवश्यक छन्। यसलाई चलिराख्न ब्याट्री अप्टिमाइजेसन बन्द गर्नुहोस्</td></tr>
  <tr><td align="left" nowrap><b>स्रोतबाट</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">यसमा काम गर्नुहोस् र योगदान दिनुहोस्</td></tr>
</table>

> [!NOTE]
> **Node.js समर्थित रनटाइम हो।** प्रयासमा आधारित अनुकूलता मार्गले `bun install -g omniroute` लाई `bun:sqlite` मा सुरु हुन दिन्छ, तर समान समर्थनको ग्यारेन्टी दिँदैन।

### चलिरहेको सर्भरमा जडान गर्नुहोस्

<table>
  <tr><th align="left">क्लाइन्ट</th><th align="left">कसरी</th><th align="left">टिप्पणीहरू</th></tr>
  <tr><td align="left" nowrap><b>ब्राउजर / PWA</b></td><td align="left" nowrap>ड्यासबोर्ड खोल्नुहोस् → "होम स्क्रिनमा थप्नुहोस्" / "एप इन्स्टल गर्नुहोस्"</td><td align="left">Android, iOS र डेस्कटप Chrome/Edge। फुलस्क्रिनमा चल्छ र स्थिर सम्पत्तिहरू क्यास गर्छ; राउटिङका लागि सर्भर पहुँचयोग्य रहनुपर्छ</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> एक्सटेन्सन इन्स्टल गर्नुहोस्</td><td align="left">नेटिभ Copilot Chat चयनकर्तामा OmniRoute मोडेलहरू। <a href="#omnicopilot">विवरण तल</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> वा <code>@omniroute/opencode-provider</code></td><td align="left">तपाईंको गेटवेको OpenCode प्रदायक कन्फिगरेसन लेख्छ</td></tr>
</table>

### वितरणको संक्षिप्त स्थिति

2026-12-23 मा सङ्कलन गरिएको।

| मापन                             |       संख्या | दायरा                                                                                                     |
| -------------------------------- | ---------: | --------------------------------------------------------------------------------------------------------- |
| npm downloads, पछिल्ला 30 दिन     |   249,000+ | `omniroute`, collection date अघिका 30 दिन                                                                 |
| Docker पुल, दुवै इमेज                | 2,688,000+ | `diegosouzapw/omniroute` र `cheaperinference/omniroute`, February 2026 देखि                                |
| सबै GitHub release asset डाउनलोड  |   775,000+ | इन्स्टलरहरू तथा अपडेट म्यानिफेस्टहरू, स्रोत अभिलेखहरू, SBOM हरू र वैकल्पिक प्याकहरू                                       |
| Discord members                  |      2,578 | Project को Discord server का members                                                                      |
| Telegram members                 |      2,414 | Project को Telegram group का members                                                                      |
| WhatsApp followers               |        379 | Project को WhatsApp channel का followers                                                                  |
| पहिलो प्रकाशनदेखि npm डाउनलोड      | 1,450,000+ | `omniroute`, 14 February – 15 November 2026                                                               |
| Docker पुल, ऐतिहासिक इमेज          |  2,167,893 | `diegosouzapw/omniroute`, February – 29 November 2026                                                     |
| Docker पुल, संस्थाको इमेज            |      7,906 | `cheaperinference/omniroute`, आधिकारिक इमेज, 16 – 29 November 2026                                         |
| डेस्कटप इन्स्टलर डाउनलोड             |   201,000+ | `.exe`, `.dmg`, `.AppImage` वा `.deb` मा समाप्त हुने release asset हरू, 283 वटा release, 16 November 2026 सम्म |
| OmniCopilot, VS Code Marketplace |    54,400+ | Marketplace को `install` तथ्याङ्क, 2 December 2026 सम्म                                                      |
| OmniCopilot, Open VSX            |    23,800+ | Open VSX को `downloadCount`, 2 December 2026 सम्म                                                          |
| OmniRouteTray DMG डाउनलोड        |     1,600+ | `zoispag/omniroute-tray` का सबै release हरू, 16 November 2026 सम्म                                           |

<sub>Collector ले पहिलो छवटा rows दैनिक update गर्छ, र बाँकी प्रत्येक row यसको Scope cell मा दिइएको मितिको manual survey हो। Downloads, installs र pulls अद्वितीय users होइनन्, र members तथा followers प्रत्येक channel अनुसार गनिन्छन्। प्रत्येक row ले आफ्नै scope कायम राख्छ, त्यसैले rows लाई जोडिँदैन। Sources: npm downloads API, Docker Hub API, GitHub Releases API, Discord, Telegram र WhatsApp का member counts, Visual Studio Marketplace gallery API, Open VSX API। माथिका badges live update हुन्छन्।</sub>

<sub>मार्गदर्शिकाहरू: [Docker](docs/guides/DOCKER_GUIDE.md) · [Headless mode](../../guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Menu-bar tray](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code को नेटिभ Copilot Chat भित्र OmniRoute

> नयाँ sidebar र नयाँ chat UI आवश्यक छैन। तपाईंको OmniRoute ले सेवा दिने प्रत्येक chat model तपाईंले पहिल्यै प्रयोग गर्ने **Copilot Chat model picker मा देखा पर्छ**, र Copilot को agent mode, tool calling, MCP servers तथा custom instructions तपाईंले चयन गरेको model मा काम गरिरहन्छन्।

**OmniCopilot** इन्स्टल गर्नुहोस्, आफ्नो OmniRoute server सुरु गर्नुहोस् (extension को पूर्वनिर्धारित ठेगाना `http://localhost:20128` हो), त्यसपछि Copilot Chat → model picker → **Manage Models…** → **OmniRoute** खोल्नुहोस् र आफूले चाहेका model हरूमा टिक लगाउनुहोस्। editor मा तपाईं **Extensions** view पनि खोल्न सक्नुहुन्छ, **"OmniRoute"** खोज्न सक्नुहुन्छ र **Install** मा क्लिक गर्न सक्नुहुन्छ।

<table>
  <tr><th align="left">स्टोर</th><th align="left">इन्स्टल</th><th align="left">एडिटरहरू</th><th align="right">स्न्यापसट, 2 Dec 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable र Insiders</td><td align="right">54,400+ इन्स्टल</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23,800+ डाउनलोड</td></tr>
</table>

<sub>दुवै stores मा हालको release: <b>1.5.5</b> (13 December 2026 मा प्रकाशित)। Marketplace installs र Open VSX downloads फरक metrics हुन् र तिनलाई जोडिँदैन। Models देखिनका लागि fork ले VS Code को chat-provider API कार्यान्वयन गर्नुपर्छ।</sub>

<table>
  <tr><th align="left">क्षमता</th><th align="left">तपाईंले पाउने कुरा</th></tr>
  <tr><td align="left" nowrap><b>एजेन्ट मोड र उपकरण कलिङ</b></td><td align="left">VS Code को नेटिभ भाषा-मोडेल प्रदायक API मा चल्छ, त्यसैले Copilot को एजेन्ट मोड, उपकरणहरू, MCP सर्भरहरू र निर्देशनहरू कुनै परिवर्तनबिना काम गर्छन्। 64 वर्णभन्दा लामो MCP उपकरणका नामहरू वायरमा छोट्याइन्छन् र पुनःस्थापित गरिन्छन्</td></tr>
  <tr><td align="left" nowrap><b>भिजन</b></td><td align="left">OmniRoute क्याटलगमा भिजन-सक्षम भनेर चिन्ह लगाइएका मोडेलहरूले च्याटमा छवि संलग्नकहरू स्वीकार गर्छन्</td></tr>
  <tr><td align="left" nowrap><b>स्ट्रिमिङ रिजनिङ</b></td><td align="left">सोच्ने मोडेलहरूले उत्तर स्ट्रिम हुँदै गर्दा आफ्नो रिजनिङ माथि देखाउँछन्। VS Code 1.120+ मा, <b>Thinking effort</b> मेनुले <code>reasoning_effort</code> पठाउँछ</td></tr>
  <tr><td align="left" nowrap><b>पिकरमा मूल्य र कम्बोहरू</b></td><td align="left">प्रत्येक मोडेलले आफ्नो मूल्य र कन्टेक्स्ट विन्डो देखाउँछ। OmniRoute कम्बोहरू तिनको रणनीति र चरणहरूसहित मोडेलका रूपमा देखिन्छन्</td></tr>
  <tr><td align="left" nowrap><b>जडान र प्रयोग</b></td><td align="left">स्टेटस-बार डट, दैनिक सीमाको प्रतिशत र तपाईंको key को खर्च तथा प्रदायकका कोटासहितको Activity Bar प्यानल (v3.8.50 वा सोभन्दा पछिल्लो OmniRoute सर्भर आवश्यक)</td></tr>
  <tr><td align="left" nowrap><b>सुरक्षित राखिएका कीहरू</b></td><td align="left">VS Code SecretStorage (OS keychain) मा API key, जुन यसलाई सुरक्षित गरिएको सर्भरसँग सम्बद्ध हुन्छ। प्रत्येक workspace का लागि वैकल्पिक key</td></tr>
  <tr><td align="left" nowrap><b>कोडिङ CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> ले Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode र अन्यका लागि OmniRoute प्रोफाइलहरू लेख्छ</td></tr>
  <tr><td align="left" nowrap><b>ट्याबमा ड्यासबोर्ड</b></td><td align="left">सर्भर <code>DASHBOARD_ALLOW_EMBED=vscode</code> सहित बनाइएको अवस्थामा OmniRoute ड्यासबोर्डलाई सम्पादक ट्याबमा खोल्छ; अन्यथा ब्राउजरमा खोल्छ</td></tr>
  <tr><td align="left" nowrap><b>42 भाषाहरू</b></td><td align="left">एक्सटेन्सन UI ले तपाईंको VS Code प्रदर्शन भाषा प्रयोग गर्छ</td></tr>
</table>

> [!NOTE]
> **आवश्यकताहरू।** OmniCopilot का लागि **VS Code 1.104+** आवश्यक छ। **VS Code 1.122** देखि, प्रदायकका मोडेलहरू GitHub मा साइन इन नगरी वा Copilot योजना बिना काम गर्छन्; पुराना संस्करणहरूमा साइन इन गरिएको Copilot योजना पनि आवश्यक हुन्छ। इनलाइन कम्प्लिसनहरू र embeddings-आधारित सुविधाहरू प्रदायक API बाहिर रहन्छन् र अझै GitHub Copilot आवश्यक पर्छ। Copilot Business/Enterprise मा, प्रशासकहरूले तेस्रो-पक्ष मोडेल प्रदायकहरू असक्षम गर्न सक्छन्। अपस्ट्रिम प्रयोग प्रत्येक प्रदायकको आफ्नै मूल्य निर्धारण र कोटाअनुसार हुन्छ।

<sub>स्रोत, समस्याहरू र रिलिजहरू: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT)। सेटअप, पिकर गणना, ड्यासबोर्ड ट्याब र समस्या समाधान: [VS Code Copilot Chat guide](docs/guides/VSCODE-COPILOT.md)।</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS मेनु बारमा OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** ले मेनु बारबाट `omniroute serve` चलिरहने बनाउँछ: यसले सर्भर सुरु गर्छ, रिबुटपछि पनि चलिरहने बनाउँछ र टर्मिनल खुला नराखी त्यसलाई त्यहीँ अपडेट गर्छ। [Tauri v2](https://v2.tauri.app/) बाट निर्मित, यसले आफ्नै हस्ताक्षर गरिएको Node 24 रनटाइम र एप-स्वामित्वको OmniRoute स्थापना समावेश गर्छ, र तपाईंको विद्यमान `~/.omniroute/` कन्फिगरेसन तथा डाटाबेस साझा गर्छ।

<table>
  <tr><th align="left">सुविधा</th><th align="left">यसले गर्ने काम</th></tr>
  <tr><td align="left" nowrap><b>सर्भर सुपरभिजन</b></td><td align="left"><code>omniroute serve</code> सुरु गर्छ वा पहिल्यै चलिरहेको इन्स्ट्यान्स अपनाउँछ; एक-क्लिक रिस्टार्ट</td></tr>
  <tr><td align="left" nowrap><b>गेटवे स्वास्थ्य</b></td><td align="left">एउटै स्टेटस लाइनमा सक्रिय प्रदायकहरू, p95 लेटेन्सी, प्रम्प्ट-क्यास दर र खुला सर्किट ब्रेकरहरू</td></tr>
  <tr><td align="left" nowrap><b>कोटाहरू</b></td><td align="left">प्रदायक कोटा बारहरू र Claude सत्र/साप्ताहिक सीमाहरू, रिसेट काउन्टडाउनसहित, बाँकी % वा प्रयोग भएको % का रूपमा देखाइन्छन्; आवश्यक नभएका खाताहरू लुकाउनुहोस्</td></tr>
  <tr><td align="left" nowrap><b>लागत र प्रवृत्ति</b></td><td align="left">Today, Yesterday, 1D, 7D वा 30D को खर्च, डलर वा टोकनमा, साथै 30-दिने प्रयोग स्पार्कलाइन</td></tr>
  <tr><td align="left" nowrap><b>स्वतः-अपडेट</b></td><td align="left">नयाँ OmniRoute रिलिजहरू त्यहीँ स्थापना गर्छ: स्टेज गरिएको स्थापना, एटोमिक स्वाप, असफलतामा रोलब्याक। नयाँ ट्रे रिलिज पनि सूचित गर्छ</td></tr>
  <tr><td align="left" nowrap><b>Doctor, लगहरू, ड्यासबोर्ड</b></td><td align="left">एक-क्लिक डायग्नोस्टिक्स, सर्भर लगहरू र पोर्ट लिङ्कबाट ड्यासबोर्ड</td></tr>
  <tr><td align="left" nowrap><b>ट्रे-मात्र, लगइनमा सुरु</b></td><td align="left">डक आइकन हुँदैन; फुल-स्क्रिन एपहरू समावेश गरी सक्रिय स्पेसअनुसार चल्छ; लगइनमा वैकल्पिक सुरुवात</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura वा सोभन्दा नयाँ। पछिल्लो रिलिज <b>v0.1.22</b>; 16 November 2026 सम्मका रिलिजहरूमा <b>1,600+ DMG downloads</b>। डाउनलोड गर्न चाहनुहुन्छ? <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> बाट <code>.dmg</code> प्राप्त गर्नुहोस्; बिल्ड ad-hoc हस्ताक्षर गरिएको छ, त्यसैले एकपटक <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> चलाउनुहोस् (Homebrew ले यो तपाईंका लागि गर्छ)।<br/> <a href="https://github.com/zoispag">@zoispag</a> को सामुदायिक परियोजना (MIT), आधिकारिक OmniRoute रिलिज होइन।</sub>

<br/>

<a id="private--local-first"></a>

## निजी र स्थानीय-प्रथम

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Private र local-first — OmniRoute को gateway र control plane तपाईंको machine मा चल्छन्। प्रत्येक request का लागि चयन गरिएको upstream provider मा prompts पठाइन्छ; OmniRoute ले कुनै hosted prompt-processing hop थप्दैन र telemetry default रूपमा disabled हुन्छ; default update र catalog checks read-only हुन्छन्। STORAGE_ENCRYPTION_KEY सेट हुँदा credentials लाई AES-256-GCM प्रयोग गरी at rest encrypt गरिन्छ (CLI, start scripts, Docker image र desktop app ले first run मा यसलाई generate गर्छन्); key बिना तिनलाई plaintext मा store गरिन्छ; controls मा API-key scoping, IP filtering, rate limits, prompt-injection guards, upstream-header scrubbing, opt-in PII redaction, sanitized errors र local SQLite audit trail समावेश छन्। OmniRoute MIT-licensed र self-hostable छ।"/>

<sub>📖 [प्राधिकरण](docs/architecture/AUTHZ_GUIDE.md) · [गार्डरेलहरू](docs/security/GUARDRAILS.md) · [अनुपालन](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## पूर्ण CLI, MCP र A2A

> OmniRoute ले **91 वटा शीर्ष-स्तरीय कमान्ड र कमान्ड समूहहरू** (सबकमान्डहरू गन्दा 754 कमान्ड), **129 वटा टुल र 34 वटा स्कोप भएको MCP सर्भर**, र **6 वटा स्किल भएको A2A एजेन्ट** प्रदान गर्छ। स्क्रिप्टहरू, टर्मिनलहरू र AI एजेन्टहरूले एउटै गेटवे सञ्चालन गर्न सक्छन्।

<a id="a-real-cli-not-just-start"></a>

### `start` मात्र होइन, वास्तविक CLI

```bash
omniroute                 # गेटवे र ड्यासबोर्ड सुरु गर्नुहोस् (पोर्ट 20128)
omniroute setup           # निर्देशित पहिलो-रन विजार्ड
omniroute repl            # टर्मिनलमा अन्तरक्रियात्मक च्याट (/model /combo /skill /memory)
omniroute chat "hello"    # एकपटक चल्ने प्रम्प्ट; --file वा --stdin पनि पढ्छ
omniroute doctor          # कन्फिग, डाटाबेस, पोर्टहरू, Node रनटाइम र नेटिभ निर्भरताहरू जाँच गर्नुहोस्
```

विश्वव्यापी `--output table|json|jsonl|csv` फ्ल्यागले उही कमान्डहरूलाई स्क्रिप्ट र CI बाट प्रयोगयोग्य बनाउँछ।

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### रिमोट मोड: तपाईंको ल्यापटपमा CLI, सर्भरमा OmniRoute

रिमोट सर्भरमा एकपटक लग इन गर्नुहोस्। CLI ले त्यसलाई **कन्टेक्स्ट** का रूपमा सुरक्षित गर्छ, र तपाईंले फेरि परिवर्तन नगरेसम्म पछिल्ला कमान्डहरू त्यही सर्भरमा चल्छन्।

```bash
omniroute connect omniroute.example.com          # पासवर्ड माग्छ, स्कोप गरिएको टोकनलाई कन्टेक्स्टका रूपमा सुरक्षित गर्छ
omniroute models                                 # रिमोट सर्भरमा चल्छ
omniroute configure codex                        # रिमोट मोडेल चयन गर्छ, स्थानीय Codex प्रोफाइल लेख्छ
omniroute tokens create --name ci --scope read   # अर्को मेसिनका लागि अझ सीमित टोकन बनाउँछ
omniroute contexts use default                   # स्थानीय सर्भरमा फर्किन्छ
```

| टोकन स्कोप | <img width="2000" height="0" alt=""> यसले अनुमति दिने कार्य |
| --------- | ------------------------------------------------------- |
| `read`    | सूचीकरण र निरीक्षण: मोडेलहरू, स्थिति, लगहरू, प्रयोग            |
| `write`   | `read` साथै कन्फिगर र लागू गर्ने: क्लाइन्ट सेटअप, कुञ्जीहरू, कन्फिग |
| `admin`   | `write` साथै व्यवस्थापन: टोकनहरू, प्रदायकहरू, सेवाहरू, नीति     |

साधारण होस्टमा `http://` र पोर्ट 20128 प्रयोग हुन्छ; सर्भर TLS पछाडि भएमा पूर्ण `https://` URL पास गर्नुहोस्। प्रक्रियाहरू सुरु गर्न सक्ने रुटहरू टोकन जे भए पनि लूपब्याकमै सीमित रहन्छन्।
<sub>[रिमोट मोड गाइड](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI ले omniroute providers list, omniroute combo list र omniroute health लाई नमुना डाटासहित चलाइरहेको एनिमेटेड टर्मिनल डेमो, 91 वटा शीर्ष-स्तरीय कमान्ड र समूहहरूको टिकरमाथि: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate र अन्य।"/>

</div>

<a id="connect-an-agent"></a>

### एजेन्ट जडान गर्नुहोस्

एजेन्ट वा तपाईंको आफ्नै कोडले यीमध्ये कुनै पनि इन्टरफेसमार्फत राउटिङ, प्रदायकहरू, कम्बोहरू, क्यास, कम्प्रेसन र मेमोरी सञ्चालन गर्न सक्छ। HTTP पाथहरू गेटवेले सेवा दिन्छ, पूर्वनिर्धारित रूपमा `http://localhost:20128` मा।

| इन्टरफेस                     | एन्डपोइन्ट वा कमान्ड          | यसको प्रयोग                                                            |
| -------------------------- | -------------------------- | --------------------------------------------------------------------- |
| stdio माथिको MCP           | `omniroute --mcp`          | Claude Desktop, Cursor र अन्य स्थानीय MCP क्लाइन्टहरू                      |
| Streamable HTTP माथिको MCP | `/api/mcp/stream`          | रिमोट MCP क्लाइन्टहरू: 129 वटा टुल, 34 वटा स्कोप, प्रत्येक कल अडिट लगमा लेखिन्छ |
| SSE माथिको MCP             | `/api/mcp/sse`             | अझै SSE ट्रान्सपोर्ट प्रयोग गर्ने क्लाइन्टहरू                                   |
| A2A डिस्कभरी                | `/.well-known/agent.json`  | एजेन्ट कार्ड: OmniRoute ले के गर्न सक्छ भनेर अन्य एजेन्टहरूलाई बताउँछ              |
| A2A कार्यान्वयन              | `POST /a2a`                | 6 वटा स्किलमा JSON-RPC 2.0 टास्कहरू, SSE मार्फत समकालिक वा स्ट्रिम गरिएका   |
| REST API                   | `/v1/*`                    | OpenAI-संगत च्याट, Responses, embeddings, images, audio र OCR           |
| वेबहुकहरू                     | `/api/webhooks`            | Slack, Discord, Telegram वा HMAC हस्ताक्षर भएको कुनै पनि URL मा घटनाहरू    |
| रिमोट CLI                  | `omniroute connect <host>` | स्कोप गरिएको पहुँच टोकनमार्फत रिमोट इन्स्ट्यान्स सञ्चालन गर्नुहोस्                |

छ वटा A2A स्किलहरू `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` र `list-capabilities` हुन्।

**जडान गर्नुअघि:**

- **HTTP माथिको MCP सुरुमा अक्षम हुन्छ।** यसलाई `omniroute mcp enable --transport streamable-http` मार्फत वा ड्यासबोर्डको Endpoints पृष्ठबाट सक्षम गर्नुहोस्। एकपटकमा एउटा HTTP ट्रान्सपोर्ट मात्र सक्रिय हुन्छ: `streamable-http` ले `/api/mcp/stream` सेवा दिन्छ, `sse` ले `/api/mcp/sse` सेवा दिन्छ।
- **A2A सुरुमा अक्षम हुन्छ।** यसलाई ड्यासबोर्डको Endpoints पृष्ठमा सक्षम गर्नुहोस्। त्यसपछि `POST /a2a` ले `/v1` का जस्तै API-कुञ्जी नियमहरू पालना गर्छ।
- **रिमोट MCP का लागि उपयुक्त कुञ्जी आवश्यक हुन्छ।** `/api/mcp/*` ले पूर्वनिर्धारित रूपमा लूपब्याकबाट मात्र जवाफ दिन्छ। अर्को होस्टबाट `manage` वा `admin` भएको कुञ्जी (सबै टुलका लागि), वा तपाईंलाई आवश्यक टुलहरूको स्कोपसहित `mcp:connect` भएको कुञ्जी पठाउनुहोस्। `manage`/`admin` नभएका कुञ्जीहरूका लागि टुल स्कोपहरू सधैँ लागू हुन्छन्।

```bash
# MCP मार्फत Claude Code लाई OmniRoute टुलसेट दिनुहोस्:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP सर्भर](docs/frameworks/MCP-SERVER.md) · [A2A सर्भर](docs/frameworks/A2A-SERVER.md) · [एजेन्ट प्रोटोकलहरू](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [वेबहुकहरू](docs/frameworks/WEBHOOKS.md) · [रुट गार्ड तहहरू](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## १५–९५% टोकन बचत — स्वचालित रूपमा

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### यसले कसरी काम गर्छ — पाइपलाइन, आर्किटेक्चर र बचतको गणित

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute कम्प्रेसन पाइपलाइन: एउटा उदाहरणात्मक १०,०००-टोकन क्लाइन्ट अनुरोध १३ वटा संयोज्य इन्जिनहरू — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra र OmniGlyph — हुँदै जान्छ र दस्तावेजीकृत स्ट्याक गरिएको उदाहरणमा करिब १,०८० टोकनमा प्रदायकसम्म पुग्न सक्छ। संरचित सामग्रीलाई संरक्षण गार्डहरू र प्रत्येक चरणका फिडेलिटी गेटहरूद्वारा सुरक्षित राखिन्छ; स्पष्ट रूपमा lossy वा प्रयोगात्मक मोडहरूले योग्य सामग्रीलाई रूपान्तरण गर्न सक्छन्।"/>

पूर्वनिर्धारित स्ट्याक गरिएको संयोजन `RTK → Caveman` चलाउँछ। दुवैले एउटै टुल/कन्टेक्स्ट पेलोडमा काम गर्दा बचतहरू एक-अर्कासँग संयोजित हुन्छन्:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

कोड ब्लकहरू, URL हरू, JSON र संरचित डेटा संरक्षण इन्जिनद्वारा **सधैँ सुरक्षित** हुन्छन्।

> **थोरै टोकनले काम चल्छ भने धेरै टोकन किन प्रयोग गर्ने?** प्रत्येक अनुरोध OmniRoute को कम्प्रेसन पाइपलाइन हुँदै **पारदर्शी रूपमा** जान्छ — क्लाइन्टमा कुनै परिवर्तन आवश्यक पर्दैन। अहिले यो **१३ वटा संयोज्य इन्जिनहरूको स्ट्याक** हो, जुन क्रमिक रूपमा चल्छन् र प्रत्येक राउटिङ संयोजनअनुसार मिलाउन सकिन्छ — [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua), र [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) का विचारहरूमा आधारित।

<a id="engine-stack"></a>

### १३-इन्जिन स्ट्याक

इन्जिनहरू पाइपलाइनको क्रममा चल्छन्; प्रत्येकलाई छुट्टाछुट्टै सक्रिय वा निष्क्रिय गर्न र प्रत्येक संयोजनअनुसार कन्फिगर गर्न सकिन्छ:

<table>
  <tr><th align="center">#</th><th align="left">इन्जिन</th><th align="left">यसले के गर्छ</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">टर्नहरूबीच दोहोरिएको सामग्री हटाउँछ (कन्टेन्ट-एड्रेस्ड, क्रस-टर्न)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">ठूला ब्लकहरूलाई पुनःप्राप्ति मार्करहरू पछाडि अभिलेख गर्छ, आवश्यक पर्दा ल्याउँछ</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">ह्वाइटस्पेस + इमेज-URL ट्रिमिङ (ल्याटेन्सी-कम आधाररेखा)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">स्मार्ट टुल-रिजल्ट फिल्टरिङ, डिडुप र ट्रन्केसन (कमाण्ड-सचेत)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">shell/patch/search/build आउटपुटका लागि lossless-first JSON + सीमित डायग्नोस्टिक कम्प्रेसन (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">भेन्डर गरिएको <b>GCF</b> कोडेकमार्फत JSON array हरूको lossless ट्याबुलर कम्प्याक्सन (~३०%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">अन्तिम प्रयोगकर्ता क्वेरीसँग तुलना गरी extractive वाक्य स्कोरिङ</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">नियममा आधारित गद्य कम्प्रेसन (आउटपुटमा ~६५–७५%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">पुराना टर्नहरूको सारांशकरण + क्रमिक aging</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX मार्फत ML semantic pruning — कोड-सुरक्षित, async</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">वैकल्पिक सानो-मोडेल (SLM) तहसहित heuristic token pruning</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">प्रत्यक्ष Anthropic wire मा मापन गरिएको Claude Fable 5 का लागि प्रयोगात्मक context-as-image encoding; GPT 5.6 transformers प्रदायकका receipts नआएसम्म fail-closed रहन्छन्। चारवटा compression profile (aggressive पूर्वनिर्धारित, balanced, coding-safe, passthrough) (सबैभन्दा aggressive; opt-in)</td></tr>
</table>

कोड ब्लकहरू, URL हरू र संरचित डेटा **सधैँ byte-perfect रूपमा सुरक्षित** राखिन्छन्। **एक-क्लिक preset** हरूले इन्जिनहरूलाई संयोजन गर्छन्:

<table>
  <tr><th align="left">मोड</th><th align="left">बचत</th><th align="left"><img width="2000" height="0" alt=""> यसको लागि उत्तम</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~१५%</td><td align="left">सधैँ सक्रिय सुरक्षित पूर्वनिर्धारित विकल्प</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~३०%</td><td align="left">दैनिक कोडिङ</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~५०%</td><td align="left">लामो, टुल-केन्द्रित सत्रहरू</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~७५%</td><td align="left">अधिकतम बचत</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>६०–९०%</td><td align="left">Shell/test/build/git आउटपुट</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>७८–९५%</b></td><td align="left">मिश्रित prompt + टुल लगहरू</td></tr>
</table>

**वास्तविक उदाहरण — Standard मोड:**

> **पहिले (६९ टोकन):** _"तपाईंको React component पुनः render हुनुको सम्भावित कारण प्रत्येक render cycle मा नयाँ object reference सिर्जना हुनु हो। जब तपाईं inline object लाई prop का रूपमा पास गर्नुहुन्छ, React को shallow comparison ले यसलाई हरेक पटक फरक object का रूपमा देख्छ, जसले पुनः render गराउँछ। object लाई memoize गर्न useMemo प्रयोग गर्न म सिफारिस गर्छु।"_
>
> **पछि (१९ टोकन):** _"प्रत्येक render मा नयाँ object ref। Inline object prop = नयाँ ref = पुनः render। useMemo मा wrap गर्नुहोस्।"_
>
> **उही उत्तर। ७२% कम टोकन। शुद्धतामा शून्य ह्रास।** ✅

**PT-BR उदाहरण — [Troglodita](https://github.com/leninejunior/troglodita) मोड:**

> **पहिले (42 टोकन):** _"समस्या के हो भने प्रत्येक रेन्डरिङ चक्रमा वस्तुको नयाँ सन्दर्भ सिर्जना भइरहेकाले कम्पोनेन्ट पुनः-रेन्डर भइरहेको छ। म `useMemo` प्रयोग गर्न सिफारिस गर्छु।"_
>
> **पछि (12 टोकन):** _"पुनः-रेन्डर: प्रत्येक चक्रमा नयाँ सन्दर्भ (इनलाइन वस्तु पुनःसिर्जित)। `useMemo` प्रयोग गर्नुहोस्।"_
>
> **उही उत्तर। ~70% कम टोकन। प्राविधिक शुद्धता यथावत्।** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### इन्जिनहरूभन्दा पर — आउटपुट शैलीहरू, अनुकूलनशील डायल र प्रति-अनुरोध नियन्त्रण

उत्तरको स्वरूप निर्धारण गर्नुहोस्, मोडेलको सन्दर्भ विन्डोलाई लक्षित गर्नुहोस् वा प्रत्येक अनुरोधका लागि सङ्कुचन योजना छनोट गर्नुहोस्।

#### आउटपुट शैलीहरू

| शैली                     | <img width="2000" height="0" alt=""> यसले के गर्छ                       |
| ----------------------- | -------------------------------------------------------------------- |
| संक्षिप्त गद्य              | प्राविधिक विवरण जोगाउँदै अनावश्यक शब्द र अनिश्चितता हटाउँछ।                 |
| कम कोड                  | सबैभन्दा सानो कार्यशील परिवर्तन माग्छ र विद्यमान कोड पुनः प्रयोग गर्छ।        |
| पोनीटेल (अल्छी वरिष्ठ डेभ)  | के पुनः प्रयोग वा हटाउन सकिन्छ जाँच्छ र मूल-कारण समाधान माग्छ।               |
| मलाई ADHD छ (कार्य-प्रथम) | कार्यबाट सुरु गर्छ, चरणहरूलाई सङ्ख्या दिन्छ र एउटा ठोस अर्को चरणमा समाप्त हुन्छ। |
| संक्षिप्त CJK (文言)       | संक्षिप्त शास्त्रीय चिनियाँ प्रयोग गर्छ। `zh` का लागि उपलब्ध।                 |

प्रत्येक शैलीमा `lite`, `full` र `ultra` तीव्रताहरू छन्। आउटपुट शैली रजिस्ट्रीमा एउटा प्रविष्टिसहित शैली थप्नुहोस्।

#### अनुकूलनशील सन्दर्भ बजेट

| सेटिङ | विकल्पहरू                                                                                                                                                                            |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| नीति | `reserve-output` (पूर्वनिर्धारित) ले उत्तर र सुरक्षा मार्जिनका लागि स्थान छुट्याउँछ। `percentage` ले सन्दर्भ विन्डोको एक हिस्सा प्रयोग गर्छ। `absolute` ले निश्चित टोकन लक्ष्य निर्धारण गर्छ।               |
| मोड  | `floor` ले सन्दर्भ विन्डोमा अटाउन चयन गरिएको योजनालाई माथिल्लो स्तरमा लैजान सक्छ। `replace-autotrigger` ले स्वचालित स्तरवृद्धिका लागि बजेट प्रयोग गर्छ। `off` ले टोकन-सीमा स्वतः-ट्रिगरलाई कायम राख्छ। |

#### सङ्कुचन कहाँ निर्धारण गरिन्छ

| क्रम | <img width="2000" height="0" alt=""> स्रोत         |
| --- | ------------------------------------------------- |
| 1   | पहिचान गरिएको `x-omniroute-compression` अनुरोध हेडर |
| 2   | राउटिङ कम्बो ओभरराइड                               |
| 3   | सक्रिय नामित प्रोफाइल                               |
| 4   | अनुकूलनशील सन्दर्भ बजेट वा टोकन-सीमा स्वतः-ट्रिगर        |
| 5   | सङ्कुचन प्यानलको पूर्वनिर्धारित सेटिङ                    |
| 6   | कुनै योजना लागू नभएमा बन्द                            |

विश्वव्यापी सङ्कुचन स्विचले यस तालिकामाथि प्राथमिकता राख्छ। `X-OmniRoute-Compression` प्रतिक्रिया हेडरले `<mode>; source=<source>` रिपोर्ट गर्छ।

[सङ्कुचन मार्गदर्शिका](docs/compression/COMPRESSION_GUIDE.md) · [RTK सङ्कुचन](docs/compression/RTK_COMPRESSION.md) · [सङ्कुचन इन्जिनहरू](docs/compression/COMPRESSION_ENGINES.md)

ऐच्छिक मूल्याङ्कन हार्नेस (`npm run eval:compression`) ले निश्चित कर्पसमा प्रतिक्रिया विश्वसनीयता र टोकन बचतको तुलना गर्छ।

<br/>

<a id="quick-start"></a>

# द्रुत सुरुआत

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="छ चरणमा OmniRoute द्रुत सुरुआत। 22.22.2 वा सोभन्दा पछिल्लो Node.js का लागि 22.x, वा 24.x, 25.x वा 26.x मा node --version मार्फत जाँच गर्नुहोस्। npm install -g omniroute चलाउनुहोस्, त्यसपछि omniroute चलाउनुहोस्। http://localhost:20128 मा ड्यासबोर्ड खोल्नुहोस्, पासवर्ड सेट गर्नुहोस् र प्रदायक जडान गर्नुहोस्। API Keys मा OmniRoute कुञ्जी सिर्जना गर्नुहोस् र देखाइँदा सुरक्षित गर्नुहोस्। model auto सहित /v1/chat/completions मा POST पठाउनुहोस्। GET /v1/models ले तपाईंको कुञ्जीले पहुँच गर्न सक्ने कुराहरू सूचीबद्ध गर्छ। आफ्नो कोडिङ उपकरण जडान गर्न omniroute configure codex वा omniroute run claude --model auto चलाउनुहोस्।">

<sub><code>engines.node</code> in <a href="../../../package.json">package.json</a> बाट Node.js को दायरा। ड्यासबोर्ड पासवर्डबिना सेटअपका क्रममा प्रदायकहरू थप्न सकिँदैन। उपकरणको हातैले सेटअप: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI एकीकरणहरू</a>।</sub>

**पहिलो अनुरोध**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**तपाईंको कुञ्जीले कुन मोडेलहरूमा पहुँच गर्न सक्छ जाँच गर्नुहोस्**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**उपकरणका म्यानुअल सेटिङहरू**

```txt
Base URL: http://localhost:20128/v1
API Key:  [ड्यासबोर्ड → API Keys बाट प्राप्त कुञ्जी]
Model:    auto            (योग्य जडानहरूबीच राउट गर्छ — वा प्रदायक/मोडेल छनोट गर्नुहोस्)
```

> [!IMPORTANT]
> **प्रदायक छनोट।** तपाईंको प्रयोगको उद्देश्यअनुसार हालका सर्त र कोटा मिल्ने प्रदायक छान्नुहोस्। निःशुल्क तहहरूमा साइनअप, स्वीकृति वा भुक्तानी विधि आवश्यक हुन सक्छ। [निःशुल्क तह मार्गदर्शिका](docs/getting-started/FREE-TIERS-GUIDE.md) हेर्नुहोस्; कुञ्जीबिनाको उपलब्धताको ग्यारेन्टी छैन, र `tos: avoid` ले चिन्हित प्रदायकहरू पूर्वनिर्धारित रूपमा `auto` बाट बाहिर राखिन्छन्।

> [!TIP]
> **स्थापना चेतावनीहरू।** `npm warn ERESOLVE` र peer-dependency चेतावनीहरू [हानिरहित छन्](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)।
>
> **लाइफसाइकल हुकहरू रोकिएको अवस्थामा स्थापना गर्नुहोस्।**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm consumer tree ले SQLite prebuild, platform-specific wreq binding,
> र optional ONNX CPU runtime उपलब्ध गराउँछ। यदि तपाईंले CLI credentials पहिले नै
> system keychain मा भण्डारण गर्नुभएको छ भने, उक्त binding स्पष्ट रूपमा तयार गर्न
> `omniroute runtime repair --keytar` चलाउनुहोस्। [npm स्थापना समस्या निवारण](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) हेर्नुहोस्।
>
> **Gemini Web र अन्य web-cookie providers।** npm package मा Playwright समावेश छ, तर यसको Chromium binary समावेश छैन। पहिलो web-provider request गर्नु अघि [Playwright Chromium setup](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) सम्बन्धी टिप्पणी हेर्नुहोस्।

<table>
  <tr>
    <td valign="top" width="50%">
      <b>अन्य स्थापना विधिहरू</b><br/>
      Docker, source, pnpm, Arch Linux र desktop app।<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">सेटअप गाइड → स्थापना विधिहरू</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker गाइड</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>केही काम गरिरहेको छैन?</b><br/>
      <code>omniroute doctor</code> ले database र server health endpoint जाँच गर्छ।<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">समस्या निवारण</a></sub>
    </td>
  </tr>
</table>

**कस्टम headers पठाउन नसक्ने clients**

OmniRoute ले tokenized compatibility aliases पनि उपलब्ध गराउँछ:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

यी केवल `Authorization: Bearer ...` जोड्न नसक्ने clients का लागि प्रयोग गर्नुहोस्। Header auth अझै पनि प्राथमिक विधि हो।

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## थप स्थापना विधिहरू — Docker, स्रोत, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` ले सबैभन्दा उच्च **प्रकाशित** स्थिर SemVer पछ्याउँछ। यसले git `main` लाई पछ्याउँदैन। GitOps का लागि `:X.Y.Z` पिन गर्नुहोस्। [Docker रिलिज च्यानलहरू](docs/guides/DOCKER_GUIDE.md#release-channels) हेर्नुहोस्। इमेजले **`OMNIROUTE_MEMORY_MB=1024`** पिन गर्छ। यो ड्यासबोर्ड र हल्का च्याटका लागि पर्याप्त छ। **कोडिङ एजेन्टहरू** (`POST /v1/responses` from Claude Code, Codex, Grok, …) लाई धेरै ठूलो V8 heap आवश्यक पर्छ, नत्र दुईवटा ओभरल्याप हुने लामो कन्टेक्स्टअन्तर्गत करिब १२ GiB मा प्रक्रियाले `FATAL ERROR` दिन्छ। कन्टेनरको आकार heap भन्दा ठूलो राख्नुहोस् (नेटिभ बफरहरू V8 बाहिर रहन्छन्):

| <img width="2000" height="0" alt=""> कार्यभार | Heap (`-e OMNIROUTE_MEMORY_MB`) | कन्टेनर (`--memory`) |
| -------------------------------------------- | ------------------------------- | ------------------ |
| ड्यासबोर्ड / हल्का च्याट                         | `1024` (इमेजको पूर्वनिर्धारित)      | ≥2 g               |
| एउटा कोडिङ एजेन्ट                              | `8192`                          | ≥10 g              |
| एकैपटक चल्ने दुईवटा लामो `/v1/responses`         | `10240`–`12288`                 | ≥12–16 g           |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

पूरा तालिका: [Docker गाइड — रनटाइम RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)।

> **पूर्व-रिलिज Docker च्यानल:** `diegosouzapw/omniroute:next` र
> `diegosouzapw/omniroute:next-web` ले हालको पूर्वनिर्धारित `release/v*`
> शाखा पछ्याउँछन्। यी परिवर्तनशील ट्यागहरू अप्रकाशित सुधारहरू परीक्षण गर्नका लागि मात्र
> हुन् र **उत्पादनका लागि समर्थित छैनन्**। [Docker रिलिज च्यानलहरू](docs/guides/DOCKER_GUIDE.md#release-channels) हेर्नुहोस्।

**🥟 Bun**

मानक `bun install` र विश्वव्यापी स्थापना (`bun install -g omniroute`) Bun रनटाइम पहिचानमार्फत समर्थित छन्:

- **निर्मित `bun:sqlite`**: Bun अन्तर्गत चल्दा OmniRoute ले Bun को निर्मित `bun:sqlite` ड्राइभर प्रयोग गर्छ, र Node.js मा `better-sqlite3` वा `sql.js` मा fallback गर्छ।
- **dev मा स्वचालित Webpack bundler चयन**: विकास (`bun run dev`) ले Bun स्वतः पहिचान गर्छ र नेटिभ V8 binding असंगतिहरू रोक्न Webpack को पक्षमा Turbopack निष्क्रिय गर्छ। उत्पादन build हरू (`bun run build`) ले Node मा जस्तै `OMNIROUTE_USE_TURBOPACK` लाई ठ्याक्कै पछ्याउँछन्: पूर्वनिर्धारित रूपमा Turbopack, Webpack बाट build गर्न `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` ले यसलाई `--build-arg` का रूपमा उपलब्ध गराउँछ)।
- **समर्पित Bun Dockerfile**: नेटिभ Bun उत्पादन deployment का लागि बहु-चरणीय `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`)।

```bash
# Bun सँग स्थापना र चलाउनुहोस्
bun install
bun run dev
```

**🛠️ स्रोतबाट**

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
# Nix flakes प्रयोग गर्दै
nix develop
npm run dev

# वा devbox प्रयोग गर्दै
devbox run npm run dev
```

📖 [Docker गाइड](docs/guides/DOCKER_GUIDE.md) — Compose प्रोफाइलहरू, Caddy HTTPS, Cloudflare tunnels।

**🦭 Podman**

```bash
# १. bind-mounted data directory तयार गर्नुहोस्
mkdir -p data

# २. Linux + स्थानीय rootless Podman मात्र (remote Podman Machine client कहिल्यै होइन):
podman unshare chown 1000:1000 ./data

# ३. runtime hint सेट गर्नुहोस्, स्थानीय Compose image build गर्नुहोस् र सुरु गर्नुहोस्
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS वा Windows मा Podman ले remote Podman Machine प्रयोग गर्छ: `podman unshare` छोड्नुहोस् र
[टोपोलोजी-विशिष्ट data directory मार्गदर्शन](../../../contrib/podman/README.md#data-directory-permissions-by-topology) पालना गर्नुहोस्।

📖 [Podman गाइड](../../../contrib/podman/README.md) — Compose builds, Podman Machine, र
Linux/systemd Quadlet सेटअप।

**स्थानीय विकास**

स्रोत checkout मा `npm ci` चलाउनुहोस् र त्यसपछि `npm run setup:dev` चलाउनुहोस्। सेटअप command ले
समीक्षा गरिएको dev tooling तयार गर्छ, नेटिभ dependencies जाँच गर्छ, `.env` सिर्जना वा अद्यावधिक गर्छ,
र Husky hooks स्थापना गर्छ। `npm run dev` बाट एप सुरु गर्नुहोस्।

ड्यासबोर्डबिनाको headless runtime का लागि Docker `base` profile (माथि) वा
[Termux गाइड](docs/guides/TERMUX_GUIDE.md) प्रयोग गर्नुहोस्। CLI र web dashboard एउटै पोर्टमा
एउटै प्रक्रियाद्वारा serve गरिन्छ, त्यसैले हाल छुट्टै CLI-only package छैन।

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute प्रयोगमा

<a id="video-guides"></a>

## भिडियो मार्गदर्शिकाहरू

समुदायका सिर्जनाकर्ताहरूले OmniRoute बारे हजारौँ भिडियो प्रकाशित गरेका छन्। तपाईंलाई आवश्यक पर्ने विषयसँग मिल्ने सूची प्रयोग गर्नुहोस्।

### यदि तपाईं कसैले यसलाई सेटअप गरेको हेर्न चाहनुहुन्छ भने

हालैका walkthrough हरू। प्रत्येक लिङ्कलाई 2026-11-16 मा YouTube को oEmbed endpoint विरुद्ध जाँच गरिएको थियो।

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| सिर्जनाकर्ता                                                        | यसमा समेटिएको विषय                                                    | प्रकाशित मिति | स्न्यापसटमा हेराइहरू |
| ----------------------------------------------------------------- | -------------------------------------------------------------------- | ------------ | ---------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code का लागि निःशुल्क LLM API हरूसँग OmniRoute इन्स्टल र कन्फिगर गर्ने | 2026-11-04   |           55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude, GPT र Gemini लाई OmniRoute मा जडान गर्ने                       | 2026-10-23   |            1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute मार्फत Hermes Agent चलाउने (अरबी भाषामा)                     | 2026-11-05   |           12,711 |

### यदि तपाईं सबैभन्दा धेरै हेरिएका भिडियोहरू चाहनुहुन्छ भने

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

|   # | <img width="2000" height="0" alt=""> सिर्जनाकर्ता                                  | प्लेटफर्म         | प्रकाशित    | ज्ञात हेराइहरू |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ----------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |   3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |   1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |   1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |     785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |     692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |     685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |     620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |     610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |     547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |     426,596 |

सिर्जनाकर्ताहरूका शीर्षक र क्याप्सनहरू उनीहरूकै आफ्नै हुन्। केहीले OmniRoute ले सुनिश्चित गर्नेभन्दा बढी वाचा गर्छन्; तपाईंले वास्तवमा के पाउनुहुन्छ भन्ने कुरा प्रदायकका कोटा र सर्तहरूले निर्धारण गर्छन्।

### तपाईंलाई सङ्ख्याहरू चाहिएको भए

| <img width="2000" height="0" alt=""> प्लेटफर्म |  भिडियोहरू |    ज्ञात हेराइहरू |
| ------------------------------------------- | --------: | -------------: |
| YouTube                                     |     2,547 |     17,527,377 |
| Instagram                                   |       680 |     18,210,203 |
| TikTok                                      |       838 |     13,668,846 |
| **जम्मा**                                    | **4,065** | **49,406,426** |

2026-12-23 को स्न्यापसट: **4,065 अद्वितीय भिडियोहरू** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 ज्ञात हेराइहरू**, **2,505 च्यानल र प्रोफाइलहरू**। डुप्लिकेटहरू क्यानोनिकल URL का आधारमा एउटै बनाइएका छन् र सबैभन्दा ठूलो गणना राखिएको छ; अहिलेसम्म हेराइ सङ्ख्या नभएका भिडियोहरू गणनामा समावेश गरिएका छैनन्। सङ्कलन समय प्लेटफर्मअनुसार फरक हुन्छ।

### तपाईंले भिडियो बनाउनुभएको भए

**OmniRoute बारे भिडियो बनाउनुभएको छ?** लिङ्कसहित [इश्यू खोल्नुहोस्](https://github.com/cheaper-inference/OmniRoute/issues/new) वा [छलफल सुरु गर्नुहोस्](https://github.com/cheaper-inference/OmniRoute/discussions), हामी यसलाई यहाँ थप्नेछौँ।

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# समुदाय र सहायता

> सबै कुरा एउटै ठाउँमा — मर्मतकर्तालाई फलो गर्नुहोस्, समुदायद्वारा कुराकानी गर्नुहोस् वा इश्यू खोल्नुहोस्।

| च्यानल                                            | कहाँ / कसरी                                                                                                                 |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn — मर्मतकर्तालाई फलो गर्नुहोस्**         | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                  |
| 🐙 **GitHub — रिलिज र सुझावहरूका लागि फलो गर्नुहोस्** | [@diegosouzapw](https://github.com/diegosouzapw)                                                                           |
| 💬 **Discord**                                   | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                     |
| ✈️ **Telegram**                                  | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                     |
| 🟢 **WhatsApp — 🌍 विश्वव्यापी**                   | [समूहमा सामेल हुनुहोस्](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                        |
| 🟢 **WhatsApp — 🇧🇷 ब्राजिल**                      | [समूहमा प्रवेश गर्नुहोस्](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                       |
| 🌍 **वेबसाइट**                                    | [omniroute.online](https://omniroute.online)                                                                               |
| 🌍 **🌍StHub OmniRoute समुदाय (निःशुल्क)**          | [StHub पोर्टल](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                       |
| 📦 **स्रोत कोड**                                  | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                   |
| 🐛 **बग रिपोर्ट गर्नुहोस्**                          | [इश्यू खोल्नुहोस्](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` को आउटपुट संलग्न गर्नुहोस्          |
| 🤝 **योगदान गर्नुहोस्**                             | [CONTRIBUTING.md](CONTRIBUTING.md) · [ब्रान्चिङ र रिलिज मोडेल](docs/ops/BRANCHING_MODEL.md) · एउटा `good first issue` छान्नुहोस् |
| 💚 **परियोजनालाई सहयोग गर्नुहोस्**                  | [सहयोग गर्ने तरिकाहरू ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                   |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## प्रविधि स्ट्याक

`release/v3.8.56` मा [`package.json`](../../../package.json) मा घोषणा गरिएअनुसार OmniRoute निर्माण गर्न प्रयोग गरिएका प्रविधिहरू।

<table>
  <tr><th align="left">तह</th><th align="left">प्रविधि</th></tr>
  <tr><td nowrap><b>रनटाइम</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x मा 22.22.2 बाट, र 24.x देखि 26.x सम्म)। Bun 1.4.5 केही बिल्ड स्क्रिप्टहरू चलाउन र उत्तम-प्रयास अनुकूलता मार्गका लागि मात्र पिन गरिएको हो; यो समर्थित रनटाइम होइन</td></tr>
  <tr><td nowrap><b>भाषा</b></td><td>एप र स्ट्रिमिङ इन्जिनका लागि TypeScript 6 (<code>src/</code> र <code>open-sse/</code>); <code>omniroute</code> CLI <code>bin/</code> मा ES-मोड्युल JavaScript हो</td></tr>
  <tr><td nowrap><b>फ्रेमवर्क</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, vendored Keak CI UI Kit (<code>packages/ui-kit</code>) सहित</td></tr>
  <tr><td nowrap><b>Database</b></td><td>better-sqlite3 मार्फत WAL journaling सहित SQLite, driver fallback chain सहित — <code>src/lib/db/</code> मा 213 modules, 281 migrations</td></tr>
  <tr><td nowrap><b>मेमोरी</b></td><td>SQLite FTS5 पूर्ण-पाठ खोज + typed decay सहित int8-quantized भेक्टर एम्बेडिङहरू; वैकल्पिक Qdrant</td></tr>
  <tr><td nowrap><b>स्किमा</b></td><td>Zod 4 — API सम्झौता तथा MCP उपकरण इनपुट/आउटपुट प्रमाणीकरण</td></tr>
  <tr><td nowrap><b>प्रोटोकलहरू</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 उपकरणहरू) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 क्लाइन्ट अनुकूलतासहित</td></tr>
  <tr><td nowrap><b>स्ट्रिमिङ</b></td><td>Server-Sent Events (SSE) + WebSocket ब्रिज (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>सङ्कुचन</b></td><td>RTK, Caveman, LLMLingua-2 (ONNX, पूर्वनिर्धारित रूपमा TinyBERT), headroom र OmniGlyph सहित 15 निर्मित इन्जिनहरू</td></tr>
  <tr><td nowrap><b>प्रमाणीकरण र सुरक्षा</b></td><td>OAuth 2.0 (PKCE) + JWT + API keys + MCP scoped auth · वैकल्पिक Entra ID, OIDC र TOTP साइन-इन · स्थिर अवस्थामा AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>स्टिल्थ</b></td><td>wreq-js — JA3 / JA4 TLS फिङ्गरप्रिन्ट प्रतिरूपण, 3-स्तरीय प्रोक्सी</td></tr>
  <tr><td nowrap><b>लचकता</b></td><td>प्रदायक सर्किट ब्रेकर, कनेक्सन कूलडाउन, मोडेल लकआउट, घाताङ्कीय ब्याकअफ, अनुकूलनशील प्रवेश</td></tr>
  <tr><td nowrap><b>लगिङ</b></td><td>pino — अनुरोध सन्दर्भसहित संरचित JSON लगहरू</td></tr>
  <tr><td nowrap><b>परीक्षण</b></td><td>Node.js test runner + Vitest + Playwright — <code>tests/</code> अन्तर्गत 9,500+ परीक्षण फाइलहरू (युनिट, इन्टिग्रेसन, E2E, सुरक्षा, इकोसिस्टम)</td></tr>
  <tr><td nowrap><b>प्लेटफर्महरू</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · डेस्कटप (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) मार्फत npm प्रकाशन र रिलिजका बेला Docker Hub इमेजहरू</td></tr>
  <tr><td nowrap><b>लिङ्कहरू</b></td><td><a href="https://omniroute.online">वेबसाइट</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## दस्तावेजीकरण

अनुवादहरू बाहेक [`docs/`](docs/) भित्रका प्रत्येक Markdown फाइल तल लिङ्क गरिएको छ, साथै रिपोजिटरीका अन्य स्थानमा रहेका दस्तावेजहरू (contributing guide, changelog, package READMEs, OpenAPI फाइल) पनि समावेश छन्। खोजीयोग्य अनुक्रमणिका [`docs/README.md`](../../README.md) हो। ६६ भाषामा गरिएका अनुवादहरू [`docs/i18n/`](../README.md) मा छन्।

| यदि तपाईं…                                               | <img width="2000" height="0" alt=""> पहिले पढ्नुहोस्           | त्यसपछि हेर्नुहोस्                    |
| ------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------- |
| OmniRoute का लागि नयाँ हुनुहुन्छ                             | [दस्तावेजीकरण अनुक्रमणिका](../../README.md)                    | [१३ दस्तावेजहरू](#docs-start)       |
| सर्भर डिप्लोय वा सञ्चालन गर्दै हुनुहुन्छ                         | [Docker मार्गदर्शिका](docs/guides/DOCKER_GUIDE.md)           | [२४ दस्तावेजहरू](#docs-deploy)      |
| अनुरोधहरू कसरी रुट हुन्छन् भन्ने नियन्त्रण गर्न चाहनुहुन्छ            | [Auto-Combo इन्जिन](docs/routing/AUTO-COMBO.md)             | [२० दस्तावेजहरू](#docs-routing)     |
| खर्च र कोटा ट्र्याक गर्न चाहनुहुन्छ                            | [लागत र खर्च ट्र्याकिङ](docs/guides/COST_TRACKING.md)         | [१० दस्तावेजहरू](#docs-usage)       |
| कुनै विशेष प्रदायकसँग जडान गर्दै हुनुहुन्छ                         | [प्रदायक सन्दर्भ](docs/reference/PROVIDER_REFERENCE.md)       | [३३ दस्तावेजहरू](#docs-providers)   |
| टोकनहरू बचत गर्न वा सन्दर्भ थप्न चाहनुहुन्छ                     | [कम्प्रेसन मार्गदर्शिका](docs/compression/COMPRESSION_GUIDE.md) | [११ दस्तावेजहरू](#docs-compression) |
| कोडिङ उपकरण वा omniroute CLI प्रयोग गर्नुहुन्छ               | [CLI एकीकरणहरू](docs/guides/CLI-INTEGRATIONS.md)            | [१७ दस्तावेजहरू](#docs-cli)         |
| API विरुद्ध निर्माण गर्दै हुनुहुन्छ                              | [API सन्दर्भ](docs/reference/API_REFERENCE.md)               | [१७ दस्तावेजहरू](#docs-api)         |
| OmniRoute विस्तार गर्न वा यसको ट्राफिक निगरानी गर्न चाहनुहुन्छ | [प्लगइन मार्केटप्लेस](docs/frameworks/PLUGIN_MARKETPLACE.md)    | [१६ दस्तावेजहरू](#docs-extend)      |
| अपस्ट्रिम ट्राफिकलाई प्रोक्सीमार्फत रुट गर्नुहुन्छ                 | [प्रोक्सी मार्गदर्शिका](docs/ops/PROXY_GUIDE.md)               | [६ दस्तावेजहरू](#docs-network)      |
| सुरक्षा समीक्षा गर्दै हुनुहुन्छ                                  | [सुरक्षा नीति](SECURITY.md)                                  | [१७ दस्तावेजहरू](#docs-security)    |
| कोड बुझ्न चाहनुहुन्छ                                         | [आर्किटेक्चर](docs/architecture/ARCHITECTURE.md)              | [१० दस्तावेजहरू](#docs-internals)   |
| योगदान गर्न चाहनुहुन्छ                                      | [योगदान](CONTRIBUTING.md)                                  | [२५ दस्तावेजहरू](#docs-project)     |
| एसेटसम्बन्धी नोटहरू खोज्दै हुनुहुन्छ                              | [झण्डाका आइकनहरू](../../assets/flags/README.md)              | [१ दस्तावेज](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### यदि तपाईं OmniRoute का लागि नयाँ हुनुहुन्छ

इन्स्टल गर्नुहोस्, पहिलो प्रदायक जडान गर्नुहोस् र ड्यासबोर्डबारे जान्नुहोस्। विषय: **सुरुवात गर्दै**।

| दस्तावेज                                                               | <img width="2000" height="0" alt=""> यसले के जवाफ दिन्छ                     | फाइल                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------ |
| [दस्तावेजीकरण अनुक्रमणिका](../../README.md)                              | सम्पूर्ण दस्तावेजीकरण सेटको उद्देश्यअनुसार समूहबद्ध गरिएको, नेभिगेट गर्न सकिने अनुक्रमणिका | `docs/README.md`                           |
| [छोटो सुरुवात मार्गदर्शिका](docs/getting-started/QUICK-START.md)         | इन्स्टल गर्ने, योग्य प्रदायक जडान गर्ने र आफ्नो IDE लाई OmniRoute मा पोइन्ट गर्ने    | `docs/getting-started/QUICK-START.md`      |
| [प्रदायक मार्गदर्शिका](docs/getting-started/PROVIDERS-GUIDE.md)         | प्रदायक भनेको के हो र AI मोडेलहरूलाई OmniRoute मा कसरी जडान गर्ने               | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [निःशुल्क तहहरूको मार्गदर्शिका](docs/getting-started/FREE-TIERS-GUIDE.md) | प्रदायकको निःशुल्क पहुँचले कसरी काम गर्छ र त्यसलाई जिम्मेवार रूपमा कसरी संयोजन गर्ने   | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo मार्गदर्शिका](docs/getting-started/AUTO-COMBO-GUIDE.md)    | प्रत्येक अनुरोधका लागि OmniRoute लाई मोडेल छान्न दिनेबारे शुरुआती परिचय            | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [वेब कुकी प्रदायकहरू](docs/getting-started/WEB-COOKIE-GUIDE.md)          | API key को सट्टा आफ्नो विद्यमान ब्राउजर सेसनमार्फत AI सेवा प्रयोग गर्ने तरिका      | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Self-Host मार्गदर्शिका](../../getting-started/SELF_HOST_GUIDE.md)     | Docker Compose सहित पाँच मिनेटमा आफ्नै होस्ट गरिएको डिप्लोयमेन्ट                 | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [प्रयोगकर्ता मार्गदर्शिका](docs/guides/USER_GUIDE.md)                    | प्रदायकहरू, कम्बोहरू, CLI एकीकरण र डिप्लोयमेन्ट                                 | `docs/guides/USER_GUIDE.md`                |
| [सेटअप मार्गदर्शिका](docs/guides/SETUP_GUIDE.md)                        | प्रत्येक इन्स्टल विधि, CLI उपकरण कन्फिगरेसन, MCP/A2A सेटअप र टाइमआउट ट्युनिङ       | `docs/guides/SETUP_GUIDE.md`               |
| [सुविधाहरूको ग्यालरी](docs/guides/FEATURES.md)                          | ड्यासबोर्डका प्रत्येक खण्डको दृश्यात्मक भ्रमण                                      | `docs/guides/FEATURES.md`                  |
| [तहहरू](docs/guides/TIERS.md)                                         | रुटिङका लागि प्रदायकहरूलाई तीन आर्थिक तहमा कसरी समूहबद्ध गरिन्छ                 | `docs/guides/TIERS.md`                     |
| [समस्या समाधान](docs/guides/TROUBLESHOOTING.md)                       | इन्स्टलसम्बन्धी चेतावनीसहितका सामान्य समस्याहरू र तिनका समाधान                   | `docs/guides/TROUBLESHOOTING.md`           |
| [अनइन्स्टल मार्गदर्शिका](docs/guides/UNINSTALL.md)                       | प्रत्येक इन्स्टल विधिका लागि स्वच्छ रूपमा हटाउने प्रक्रिया                          | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### यदि तपाईं सर्भर डिप्लोय वा सञ्चालन गर्दै हुनुहुन्छ

OmniRoute लाई ल्यापटप, VPS, कन्टेनर प्लेटफर्म वा फोनमा चलाउनुहोस् र कन्फिगर गर्नुहोस्। विषय: **स्थापना, डिप्लोय र कन्फिगर गर्नुहोस्**।

| <img width="2000" height="0" alt=""> दस्तावेज                           | यसले केको उत्तर दिन्छ                                                            | फाइल                                      |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker Guide](docs/guides/DOCKER_GUIDE.md)                           | Docker run, Compose प्रोफाइलहरू, Caddy HTTPS, टनेलहरू र इमेज ट्यागहरू               | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman Guide](../../../contrib/podman/README.md)                     | Podman compose र Quadlet systemd एकीकरण, SELinux सम्बन्धी टिप्पणीहरू             | `contrib/podman/README.md`                |
| [Headless Linux VPS bundle](../../../contrib/vps/README.md)           | डेस्कटपबिना Linux VPS मा प्रकाशित सर्भर इमेज चलाउने तरिका                          | `contrib/vps/README.md`                   |
| [Windows helpers](../../../contrib/windows/README.md)                 | Windows स्रोत चेकआउटबाट OmniRoute चलाउन डबल-क्लिक गर्ने स्क्रिप्टहरू                  | `contrib/windows/README.md`               |
| [VM Deployment](docs/ops/VM_DEPLOYMENT_GUIDE.md)                      | VM + nginx + Cloudflare डिप्लोयमेन्ट, सुरुदेखि अन्त्यसम्म                             | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io Deployment](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)              | स्थायी भण्डारणसहित Fly.io मा डिप्लोय गर्ने तरिका                                  | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes Deployment](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)     | k3s र k8s का लागि Kustomize overlays, साथै Helm chart                         | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless Mode](../../guides/HEADLESS.md)                             | ड्यासबोर्डबिना `/v1/*` प्रोक्सी मात्र चलाउने तरिका                                 | `docs/guides/HEADLESS.md`                 |
| [Electron Desktop Guide](docs/guides/ELECTRON_GUIDE.md)               | Windows, macOS र Linux का लागि डेस्कटप एप                                      | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron app source](../../../electron/README.md)                    | डेस्कटप wrapper कसरी निर्माण र प्याकेज गरिन्छ                                      | `electron/README.md`                      |
| [Termux Guide](docs/guides/TERMUX_GUIDE.md)                           | Android मा OmniRoute लाई headless सर्भरका रूपमा चलाउने तरिका                    | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA Guide](docs/guides/PWA_GUIDE.md)                                 | ड्यासबोर्डलाई Progressive Web App का रूपमा स्थापना गर्ने तरिका                     | `docs/guides/PWA_GUIDE.md`                |
| [Local Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)          | होस्टमा Ollama चलिरहेको अवस्थामा Docker मा OmniRoute                            | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)            | स्थानीय प्रदायकका रूपमा Docker Model Runner प्रयोग गर्ने तरिका                     | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Browser-login container](../../../docker/vnc-browser/README.md)      | अन्तरक्रियात्मक वेब लगइन आवश्यक पर्ने प्रदायकहरूका लागि पृथक ब्राउजर                    | `docker/vnc-browser/README.md`            |
| [Remote Mode](docs/guides/REMOTE-MODE.md)                             | scoped token हरूसहित आफ्नो ल्यापटपको CLI बाट remote OmniRoute नियन्त्रण गर्ने तरिका | `docs/guides/REMOTE-MODE.md`              |
| [Tunnels Guide](docs/ops/TUNNELS_GUIDE.md)                            | टनेलमार्फत स्थानीय सर्भरलाई सार्वजनिक रूपमा उपलब्ध गराउने तरिका                      | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis Production Configuration](docs/ops/REDIS_PRODUCTION_CONFIG.md) | cache, affinity र बहु-इन्स्ट्यान्स सेटअपका लागि वैकल्पिक Redis                       | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Database Guide](docs/ops/DATABASE_GUIDE.md)                          | स्किमा, माइग्रेसन र डाटाबेस सञ्चालन                                               | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                          | स्टार्टअपको समयमा SQLite ड्राइभर कसरी resolve गरिन्छ                             | `docs/ops/SQLITE_RUNTIME.md`              |
| [Environment Variables](docs/reference/ENVIRONMENT.md)                | प्रत्येक `.env` भेरिएबल र यसको पूर्वनिर्धारित मान                                   | `docs/reference/ENVIRONMENT.md`           |
| [Feature Flags](docs/reference/FEATURE_FLAGS.md)                      | रनटाइम टगलहरू र तिनलाई परिवर्तन गर्ने तरिका                                      | `docs/reference/FEATURE_FLAGS.md`         |
| [Management Authentication](docs/guides/MANAGEMENT-AUTH.md)           | management route हरूलाई authorize गर्न सक्ने चार credential family               | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n Guide](../../guides/I18N.md)                                    | ६७ भाषाको समर्थन, अनुवाद कार्यप्रवाह र RTL                                       | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### तपाईं अनुरोधहरू कसरी route गरिन्छन् भन्ने नियन्त्रण गर्न चाहनुहुन्छ भने

संयोजनहरू, रणनीतिहरू, fallback हरू र resilience का तीन संयन्त्रहरू। विषय: **Routing, संयोजन र resilience**।

| <img width="2000" height="0" alt=""> दस्तावेज                                | यसले के उत्तर दिन्छ                                                       | फाइल                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------- |
| [अटो-कम्बो इन्जिन](docs/routing/AUTO-COMBO.md)                               | स्कोरिङ कारकहरू, रणनीतिहरू, मोड प्याकहरू र स्व-उपचार                        | `docs/routing/AUTO-COMBO.md`                    |
| [सब्स्क्रिप्सन-प्रथम राउटिङ](docs/routing/SUBSCRIPTION_LADDER.md)               | भुक्तानी गरिएका कनेक्सनहरूभन्दा पहिले योजनामा समावेश कनेक्सनहरूलाई प्राथमिकता दिने | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                       | प्रमाणित रूपमा निःशुल्क नभएको कुनै पनि लक्ष्य अस्वीकार गर्ने                     | `docs/routing/STRICT_ZERO_COST.md`              |
| [कोटा साझेदारी इन्जिन](docs/routing/QUOTA_SHARE.md)                          | साझा खाताको समय-आधारित कोटालाई कुञ्जीहरूबीच विभाजन गर्ने                   | `docs/routing/QUOTA_SHARE.md`                   |
| [API-कुञ्जी कनेक्सन प्राथमिकता](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | प्रत्येक परियोजनालाई फलब्याकसहित आफ्नै प्राथमिक खातामा रुट गर्ने                | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [मोडेल एक्सपोजर अनुमति/अस्वीकृति सूची](docs/routing/MODEL_EXPOSURE_LIST.md)      | `/v1/models` ले कुन मोडेलहरू देखाउने भन्ने छनोट गर्ने                           | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [मोडेल इन्टेलिजेन्स](../../routing/MODEL_INTELLIGENCE.md)                       | राउटिङद्वारा प्रयोग गरिने समुदाय-आधारित ELO गुणस्तर संकेत                     | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [रीजनिङ राउटिङ](docs/routing/REASONING_ROUTING.md)                         | रीजनिङ आवश्यकताका आधारमा रुट गर्ने नियमहरू                                 | `docs/routing/REASONING_ROUTING.md`             |
| [रीजनिङ रिप्ले](docs/routing/REASONING_REPLAY.md)                            | फलो-अप टर्नहरूमा आवश्यक पर्ने प्रदायकहरूलाई रीजनिङ सामग्री पुनः पठाउने          | `docs/routing/REASONING_REPLAY.md`              |
| [नियतात्मक राउटिङ](../../routing/DETERMINISTIC_ROUTING.md)                  | स्व-होस्ट गरिएको प्रवेशका लागि नियतात्मक रणनीतिहरू                          | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [स्व-होस्ट गरिएको OpenAI प्रवेश](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)    | `/v1/chat/completions` लाई आफ्नै OpenAI-संगत सर्भरहरूमा रुट गर्ने             | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [मान्य खाली टर्नहरू](../../routing/EMPTY_TURNS.md)                            | देखिने पाठ नभएका सहायक टर्नहरू कसरी सुरक्षित राखिन्छन्                        | `docs/routing/EMPTY_TURNS.md`                   |
| [केओस मोड](docs/guides/CHAOS-MODE.md)                                       | एउटै कार्यलाई एकैपटक धेरै प्रदायकहरूमा पठाउने                                 | `docs/guides/CHAOS-MODE.md`                     |
| [थिङ्किङ बजेट](docs/guides/THINKING_BUDGET.md)                               | प्रदायकतर्फ जाने क्रममा क्लाइन्टका थिङ्किङ र रीजनिङ प्यारामिटरहरू पुनर्लेखन गर्ने   | `docs/guides/THINKING_BUDGET.md`                |
| [लचिलोपन मार्गदर्शिका](docs/architecture/RESILIENCE_GUIDE.md)                | सर्किट ब्रेकर, कनेक्सन कूलडाउन र मोडेल लकआउट                                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [अनुकूलनशील राउटिङ](docs/architecture/ADAPTIVE_ROUTING.md)                   | राउटिङ घटनाहरू, गुणस्तर प्रतिक्रिया र व्याख्येयता                             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [प्रवेश लेनहरू](docs/architecture/admission-lanes.md)                          | दुई लेन प्रणालीहरू, प्रत्येकलाई के कुराले नियन्त्रण गर्छ र तिनले कहाँ रिपोर्ट गर्छन्    | `docs/architecture/admission-lanes.md`          |
| [राउटिङ नीति](docs/OMNIROUTE_ROUTING_POLICY.md)                            | विनियोजन, स्वास्थ्य, कोटा र विलम्बताका नियमहरू लागू हुने क्रम                  | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [प्रदायक फलब्याक](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                       | पुनःप्रयासका निर्णयहरू अघि असफलताहरूलाई कसरी वर्गीकरण गरिन्छ                 | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [विनियोजन हस्तान्तरण](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                  | विनियोजन र प्रदायक कोटाबीचको भिन्नता                                    | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### यदि तपाईं खर्च र कोटा ट्र्याक गर्न चाहनुहुन्छ भने

लागत अनुमान, कोटा ट्र्याकिङ, टोली बजेटहरू र निःशुल्क-स्तरसम्बन्धी डेटा। विषय: **प्रयोग, कोटा र लागत**।

| <img width="2000" height="0" alt=""> दस्तावेज                         | यसले के जवाफ दिन्छ                                                        | फाइल                                       |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| [लागत तथा खर्च ट्र्याकिङ](docs/guides/COST_TRACKING.md)                | अनुरोधको लागत कसरी अनुमान, अभिलेख र रिपोर्ट गरिन्छ                          | `docs/guides/COST_TRACKING.md`             |
| [प्रयोग, कोटा तथा खर्च](docs/guides/USAGE_QUOTA_GUIDE.md)             | प्रयोग विश्लेषण, कोटा कार्डहरू र प्रति-कुञ्जी सीमाहरू                           | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [टोली लागत केन्द्रहरू](../../guides/TEAM_COST_CENTERS.md)               | साझा बजेटसहित एउटै बिलिङ स्वामीअन्तर्गत कुञ्जीहरू समूहबद्ध गर्ने                   | `docs/guides/TEAM_COST_CENTERS.md`         |
| [कुञ्जी टेम्प्लेटहरू](../../guides/KEY-TEMPLATES.md)                       | पुनःप्रयोग गर्न मिल्ने, गोप्य-रहित API कुञ्जी सेटिङका स्न्यापसटहरू                 | `docs/guides/KEY-TEMPLATES.md`             |
| [क्यास गरिएको इनपुट रिपोर्टिङ](../../ops/CACHED_INPUT_REPORTING.md)    | क्यास-पठन टोकनहरू विश्लेषणमा कसरी देखाइन्छ                                   | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [कोटा टेलिमेट्री](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                   | प्रदायकको कोटा टेलिमेट्री र लेखाङ्कनबीचको भिन्नता                             | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Free Tiers & Free-Token Budget](docs/reference/FREE_TIERS.md)      | प्रकाशित quota भएका 34 pools र निःशुल्क पहुँच भएका 369 catalog rows         | `docs/reference/FREE_TIERS.md`             |
| [निःशुल्क प्रदायक र्याङ्किङहरू](docs/guides/FREE_PROVIDER_RANKINGS.md)    | निःशुल्क प्रदायकहरूका लागि Arena ELO र्याङ्किङहरू र वास्तविक-ट्राफिक विश्वसनीयता | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [निगरानी तथा अवलोकनीयता](docs/ops/MONITORING_GUIDE.md)              | स्वास्थ्यसम्बन्धी एन्डपोइन्टहरू, मेट्रिक्स र लगहरू                                 | `docs/ops/MONITORING_GUIDE.md`             |
| [निगरानी तथा लागत नेभिगेसन](docs/architecture/MONITORING_SECTIONS.md) | निगरानी र लागत पृष्ठहरूको संरचना                                           | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### तपाईं कुनै विशिष्ट प्रदायकसँग जडान गर्दै हुनुहुन्छ भने

विशेष सेटअप आवश्यक पर्ने प्रदायकहरूका लागि प्रदायक क्याटलग तथा मार्गदर्शिकाहरू। विषय: **प्रदायकहरू**।

| <img width="2000" height="0" alt=""> दस्तावेज                                 | यसले केको उत्तर दिन्छ                                                          | फाइल                                               |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                  | दर्ता गरिएका प्रत्येक प्रदायकको स्वचालित रूपमा सिर्जना गरिएको सूची                  | `docs/reference/PROVIDER_REFERENCE.md`             |
| [हटाइएका प्रदायकहरू](docs/reference/REMOVED_PROVIDERS.md)                     | सञ्चालकको अनुरोधमा हटाइएका प्रदायकहरू                                          | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)      | JSON-सुरक्षित प्रदायक क्षमता म्यानिफेस्ट                                          | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                       | Claude Code खातामार्फत Claude मोडेलहरू उपलब्ध गराउने                            | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code सेटअप टोकन](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)         | `claude setup-token` टोकनमार्फत जडान गर्ने                                    | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                  | प्रमाणीकृत claude.ai सत्रमार्फत OpenAI-ढाँचाका अनुरोधहरू                          | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                        | ChatGPT Web मार्फत Codex Responses टर्नहरू ब्रिज गर्ने                           | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web स्थायी CDP प्रोफाइल](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | स्थायी Chrome DevTools प्रोफाइल पुनःप्रयोग गर्ने                                 | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server प्रदायक](docs/guides/CODEX-APP-SERVER-PROVIDER.md)         | OmniRoute मार्फत OpenAI Codex प्रयोग गर्ने दुई तरिकाहरू                          | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                         | प्रयोगात्मक Copilot प्रदायक र यसका नीति-सम्बन्धी सीमाहरू                         | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                     | Microsoft 365 Copilot मार्फत OpenAI-ढाँचाका अनुरोधहरू                          | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key र CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)            | IDE सत्रबिना Cursor लाई OmniRoute पछाडि राख्ने                                | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker मा Cursor](docs/providers/CURSOR-DOCKER.md)                         | OmniRoute कन्टेनरमा चल्दा Cursor प्रदायक सेटअप                                  | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor छवि सिर्जना](docs/providers/CURSOR_IMAGE.md)                         | `/v1/images/generations` मा Cursor योजनाका छविहरू                           | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker मा Zed](docs/providers/ZED-DOCKER.md)                               | OmniRoute कन्टेनरमा चल्दा Zed खाता आयात                                       | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity अनबोर्डिङ](docs/guides/ANTIGRAVITY-ONBOARDING.md)               | Google One AI (Antigravity) खाताहरू जडान गर्ने                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro सेटअप](docs/guides/KIRO_SETUP.md)                                      | Kiro (AWS द्वारा होस्ट गरिएको कोडिङ सहायक) खाताहरू थप्ने                        | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                | AgentRouter को Anthropic-compatible relay सेटअप गर्ने                         | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba र Qwen परिवारहरू](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md) | Alibaba र Qwen प्रदायक परिवारहरू कसरी विभाजित छन्                             | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                         | ChatPlayground का Azure, LMSYS र Perplexity endpoint मार्फत रुट गर्ने          | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                               | बाह्य रूपमा होस्ट गरिएको OpenAI-compatible gateway                            | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                             | व्यवस्थापित MiniMax सदस्यता gateway मार्फत च्याट रुट गर्ने                         | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate र Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)             | Free-LLM डाइरेक्टरीबाट थपिएका च्याट प्रदायकहरू                                  | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth मिडिया](../../providers/grok-cli-media.md)                | Grok Build जडानमार्फत छवि, भिडियो र आवाज                                    | `docs/providers/grok-cli-media.md`                 |
| [Grok छवि सिर्जना](../../guides/GROK_IMAGES.md)                              | `/v1/images/generations` मा Grok छविहरू                                     | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode छवि इनपुट](../../ops/ZCODE_IMAGES.md)                                 | ZCode executor का लागि नेटिभ छवि ब्लकहरू                                      | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                          | OmniRoute को Anthropic endpoint मार्फत वास्तविक Claude Code runtime चलाउनुहोस् | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                         | ऐच्छिक fal multimodal model APIs                                            | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                     | OpenAI format मा सञ्चार नगर्ने JSON endpoints जडान गर्नुहोस्                     | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)           | एउटै फाइलबाट धेरै API-key connections सिर्जना गर्नुहोस्                           | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)    | web-provider sessions लाई समक्रमणमा राख्नुहोस्                                 | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)    | session cookies समक्रमण गर्ने Chrome extension र loopback bridge              | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                 | model थप्नुअघि `omniroute models test-add` चलाउनुहोस्                          | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### यदि तपाईं tokens बचत गर्न वा context थप्न चाहनुहुन्छ भने

Prompt compression engines, context sources र persistent memory। विषय: **Compression, context र memory**।

| <img width="2000" height="0" alt=""> Document                                | यसले के बताउँछ                                                             | File                                             |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | Modes, triggers र proactive compression pipeline                        | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | Engine contracts, stacked pipelines र dashboard/API/MCP surfaces        | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | Command-output compression, filters र raw-output recovery               | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Caveman र RTK का लागि JSON rule-pack schemas                            | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Language detection र Caveman rule-pack authoring                        | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | Pipeline मा आफ्नै engine वा step थप्नुहोस्                                   | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | Anthropic लाई सुम्पिएको Claude-only context management                    | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | FTS5 र vectors सहितको persistent conversational memory                  | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | स्वीकृत text files भएको एउटा directory लाई context का रूपमा उपलब्ध गराउनुहोस् | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | Notion workspace लाई context source का रूपमा प्रयोग गर्नुहोस्                | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Obsidian vault लाई context source का रूपमा प्रयोग गर्नुहोस्                  | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### यदि तपाईं coding tool वा omniroute CLI प्रयोग गर्नुहुन्छ भने

Coding CLIs र editors configure गर्नुहोस्, र `omniroute` command प्रयोग गर्नुहोस्। विषय: **CLI tools र coding agents**।

| <img width="2000" height="0" alt=""> दस्तावेज                                    | यसले के जवाफ दिन्छ                                          | फाइल                                          |
| ------------------------------------------------------------------------------ | -------------------------------------------------------- | --------------------------------------------- |
| [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)                            | प्रत्येक समर्थित उपकरणका लागि `setup-*`, `configure` र `run` | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools reference](docs/reference/CLI-TOOLS.md)                             | कोडिङ CLI र सम्पादकहरूका लागि प्रत्येक उपकरणको सेटअप विवरण     | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code configuration](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Claude Code लाई स्थानीय वा रिमोट OmniRoute सँग जडान गर्ने    | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI configuration](docs/guides/CODEX-CLI-CONFIGURATION.md)              | OmniRoute लाई ब्याकएन्डका रूपमा प्रयोग गरी Codex CLI चलाउने   | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integration](docs/frameworks/OPENCODE.md)                            | OpenCode ले OmniRoute को क्याटलग कसरी पढ्छ                  | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 plugin](docs/guides/OPENCODE-V2-PLUGIN.md)                        | `@omniroute/opencode-plugin-v2` स्थापना र कन्फिगर गर्ने      | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 package](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 प्लगइनका लागि प्याकेज README                    | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin package](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 प्लगइनका लागि प्याकेज README                    | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider package](../../../@omniroute/opencode-provider/README.md)   | OpenCode का लागि लेगेसी कन्फिगरेसन जनरेटर                     | `@omniroute/opencode-provider/README.md`      |
| [OpenCode session identity](../../reference/OPENCODE-SESSION-IDENTITY.md)      | OpenCode का कुराकानी ID हरू टर्नहरूबीच कसरी कायम राखिन्छन्     | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | VS Code को नेटिभ Copilot Chat पिकरमा OmniRoute मोडेलहरू     | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                 | CLI का लागि केवल-कपी ड्यासबोर्ड सहायक                       | `docs/guides/CLI-COMPANION.md`                |
| [CLI model catalog](../../guides/CLI-MANUAL-MODELS.md)                         | क्याटलग पढ्ने र CLI बाट म्यानुअल मोडेल मेटाडेटा व्यवस्थापन गर्ने     | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI launch contracts](docs/guides/CLI-LAUNCH-CONTRACTS.md)                    | CLI ID, सुरुवात र कन्फिगरेसनका लागि साझा म्यानिफेस्ट            | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI smoke tests](../../guides/CLI-SMOKE-TESTS.md)                             | स्थापना गरिएका कोडिङ CLI हरूका लागि पृथक परीक्षण संरचना       | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI configuration previews](../../security/CLI-CONFIGURATION.md)              | कन्फिगरेसनका पूर्वावलोकन र लेखाइहरू कसरी अधिकृत गरिन्छन्          | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID token](docs/security/CLI_TOKEN.md)                             | CLI आदेशहरूले स्थानीय व्यवस्थापन API मा प्रमाणीकरण कसरी गर्छन्    | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### तपाईं API विरुद्ध निर्माण गर्दै हुनुहुन्छ भने

HTTP API, OpenAPI, MCP, A2A, ACP र क्लाउड एजेन्टहरू। विषय: **API र एजेन्ट प्रोटोकलहरू**।

| <img width="2000" height="0" alt=""> कागजात                            | यसले के बताउँछ                                                      | फाइल                                       |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------ |
| [API सन्दर्भ](docs/reference/API_REFERENCE.md)                           | सार्वजनिक `/v1` सतह र सबैभन्दा धेरै प्रयोग हुने व्यवस्थापन endpoint हरू     | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI विशिष्टता](../../openapi.yaml)                                 | मेसिनले पढ्न सक्ने OpenAPI 3.1 विशिष्टता                               | `docs/openapi.yaml`                        |
| [OpenAI अनुकूलता](../../reference/OPENAI_COMPATIBILITY.md)               | `/v1` मा रहेको OpenAI-जस्तो client API                             | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings सञ्चालन पुस्तिका](docs/reference/EMBEDDINGS.md)               | `POST /v1/embeddings` का सञ्चालकसम्बन्धी टिप्पणीहरू                   | `docs/reference/EMBEDDINGS.md`             |
| [Quickstart कोड उदाहरणहरू](../../../examples/quickstart/README.md)      | प्रतिलिपि गरेर प्रयोग गर्न मिल्ने Python, Node.js, PHP र cURL स्क्रिप्टहरू | `examples/quickstart/README.md`            |
| [Relay backend रणनीति](docs/reference/RELAY_BACKEND_STRATEGY.md)       | `/api/v1/relay/chat/completions` का लागि तीनवटा relay मोडहरू      | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay समस्या समाधान](docs/reference/RELAY_TROUBLESHOOTING.md)          | Vercel, Deno र Cloudflare relay समस्याहरू                          | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server मार्गदर्शिका](docs/frameworks/MCP-SERVER.md)                 | स्थापना, transport र 129 वटा tool को सन्दर्भ                        | `docs/frameworks/MCP-SERVER.md`            |
| [MCP सर्भर README](../../../open-sse/mcp-server/README.md)              | MCP उपकरणहरू, IDE कन्फिगरेसनहरू, Python/TS/Go क्लाइन्टहरू               | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                 | Document-to-Markdown MCP server एकीकरण                           | `docs/integrations/MARKITDOWN_MCP.md`      |
| [एकीकरणहरूको अनुक्रमणिका](../../integrations/README.md)                   | OmniRoute सँग एकीकृत हुने बाह्य सेवा र tool हरू                         | `docs/integrations/README.md`              |
| [A2A Server मार्गदर्शिका](docs/frameworks/A2A-SERVER.md)                 | Agent card, task, skill र streaming                              | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                    | JSON-RPC 2.0 protocol, skill र task management                   | `src/lib/a2a/README.md`                    |
| [Agent Protocols मार्गदर्शिका](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | A2A, ACP वा cloud agent कहिले प्रयोग गर्ने                           | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                          | Agent Client Protocol registry र CLI launcher                    | `docs/frameworks/ACP.md`                   |
| [Cloud Agents](docs/frameworks/CLOUD_AGENT.md)                         | Codex Cloud, Cursor, Devin र Jules लाई समन्वय गर्ने                 | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                          | IDE agent HTTPS traffic लाई OmniRoute मार्फत पुनःमार्गनिर्देशन गर्ने    | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### यदि तपाईं OmniRoute विस्तार गर्न वा यसको traffic हेर्न चाहनुहुन्छ भने

Plugins, skills, embedded services, webhooks, exports र studios। विषय: **विस्तार र अवलोकन**।

| <img width="2000" height="0" alt=""> दस्तावेज                             | यसले के बताउँछ                                                   | फाइल                                     |
| ----------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)             | स्वयंपूर्ण सर्भर प्लगइनहरू र तिनलाई स्थापना गर्ने तरिका                 | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                         | `omniroute-cmd-*` प्लगइनहरूद्वारा `omniroute` CLI विस्तार गर्ने     | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | प्लगइन API सन्दर्भ                                               | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse plugin example](../../../examples/plugins/langfuse/README.md) | प्रत्येक रुट गरिएका completion का लागि Langfuse traces उत्सर्जन गर्ने | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                           | मोडेलहरू र अपरेटरहरूका लागि पुनःप्रयोगयोग्य क्षमताहरू                  | `docs/frameworks/SKILLS.md`              |
| [Agent Skills Catalog](docs/frameworks/AGENT-SKILLS.md)                 | एजेन्टहरूलाई OmniRoute प्रयोग गर्न सिकाउने SKILL.md फाइलहरू          | `docs/frameworks/AGENT-SKILLS.md`        |
| [Embedded Services](docs/frameworks/EMBEDDED-SERVICES.md)               | OmniRoute ले स्थापना र सुपरिवेक्षण गर्ने साइडकार उपकरणहरू             | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router backends](docs/architecture/ROUTER_BACKENDS.md)                 | native, Bifrost, CLIProxy र अन्य ब्याकएन्डहरूका लागि अनुबन्ध        | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | प्लेटफर्मका घटनाहरूमा HTTP webhooks                               | `docs/frameworks/WEBHOOKS.md`            |
| [Log Export](docs/frameworks/LOG-EXPORT.md)                             | कल लगहरूलाई analytics stores मा निरन्तर निर्यात गर्ने              | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | रुटिङ र मोडेलको गुणस्तरको benchmark गर्ने                           | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)               | LLM-सचेत HTTPS ट्राफिक debugger                                 | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | dashboard playground                                          | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | एउटै studio मा वेब खोजी र fetch प्रदायकहरू                        | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | opt-in हस्ताक्षरित निःशुल्क-मोडेल catalog overlay                  | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                         | स्थानीय XP, streaks र leaderboards                             | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### यदि तपाईंले upstream ट्राफिकलाई proxies मार्फत रुट गर्नुहुन्छ भने

आउटबाउन्ड proxies, proxy pools र egress controls। विषय: **Proxies र नेटवर्क**।

| <img width="2000" height="0" alt=""> दस्तावेज                          | यसले के बताउँछ                                         | फाइल                                 |
| -------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| [Proxy Guide](docs/ops/PROXY_GUIDE.md)                               | upstream ट्राफिकका लागि HTTP, HTTPS र SOCKS5 proxies | `docs/ops/PROXY_GUIDE.md`            |
| [Named bulk proxy import](../../ops/PROXY_BULK_IMPORT.md)            | एकैपटक धेरै नामित proxies paste गर्ने                    | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy payload traffic](../../ops/PROXY_PAYLOAD_TRAFFIC.md)          | प्रत्येक proxy का upload र download payload counters   | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Local proxy-core configuration](../../routing/PROXY_CORE_CONFIG.md) | subscription बाट स्थानीय core config उत्पन्न गर्ने       | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)               | छनोट गरिएको निःशुल्क proxy pool र यसको API            | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP family policy](docs/security/EGRESS_POLICY.md)            | प्रत्येक proxy का लागि IPv4 वा IPv6 अनिवार्य गर्ने        | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### यदि तपाईं सुरक्षा समीक्षा गर्दै हुनुहुन्छ भने

प्रमाणीकरण, guardrails, hardening र supply chain। विषय: **सुरक्षा र अनुपालन**।

| <img width="2000" height="0" alt=""> कागजात                        | यसले के बताउँछ                                               | फाइल                                      |
| ------------------------------------------------------------------ | --------------------------------------------------------- | ----------------------------------------- |
| [सुरक्षा नीति](SECURITY.md)                                          | कमजोरी रिपोर्टिङ र समर्थित संस्करणहरू                          | `SECURITY.md`                             |
| [गार्डरेलहरू](docs/security/GUARDRAILS.md)                            | PII, prompt-injection र modality guardrails               | `docs/security/GUARDRAILS.md`             |
| [Inference auth posture](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` र inference endpoints कसरी नियन्त्रित छन्       | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [प्राधिकरण मार्गदर्शिका](docs/architecture/AUTHZ_GUIDE.md)            | Route-aware, fail-closed authorization pipeline           | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Route guard tiers](docs/security/ROUTE_GUARD_TIERS.md)            | व्यवस्थापन routes का लागि तीन सुरक्षा तहहरू                    | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                        | client API का लागि Microsoft Entra ID tokens              | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                      | कुन browser origins ले responses पढ्न सक्छन्                   | `docs/security/CORS.md`                   |
| [अनुपालन र अडिट](docs/security/COMPLIANCE.md)                       | प्रशासनिक र provider कार्यहरूका लागि audit records           | `docs/security/COMPLIANCE.md`             |
| [Stealth Guide](docs/security/STEALTH_GUIDE.md)                    | TLS र header fingerprint handling                         | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY डिक्रिप्ट](docs/security/MITM-TPROXY-DECRYPT.md)        | proxy settings बेवास्ता गर्ने CLIs का लागि पारदर्शी capture    | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [प्रतिबन्ध पहिचान](docs/security/BAN_DETECTION.md)                   | upstream errors बाट account bans पहिचान गर्ने               | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                | agentrouter upstream मा रहेको keyword-based content filter | `docs/security/AGENTROUTER_WAF.md`        |
| [त्रुटि sanitization](docs/security/ERROR_SANITIZATION.md)           | stack traces लाई responses बाहिर राख्ने                     | `docs/security/ERROR_SANITIZATION.md`     |
| [सार्वजनिक credentials](docs/security/PUBLIC_CREDS.md)              | सार्वजनिक upstream OAuth values कसरी समावेश गरिन्छ           | `docs/security/PUBLIC_CREDS.md`           |
| [Supply chain](docs/security/SUPPLY_CHAIN.md)                      | npm र Docker का लागि provenance र integrity gates         | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev findings](docs/security/SOCKET_DEV_FINDINGS.md)        | supply-chain findings का लागि maintainer attestation      | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS सुरक्षा baseline](../../security/LTS_SECURITY_BASELINE.md)      | v3.9.x LTS line का लागि सुरक्षा तयारी                       | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### यदि तपाईं code बुझ्न चाहनुहुन्छ

प्रणाली कसरी बनाइएको छ र यसलाई कसरी परिवर्तन गर्ने। विषय: **वास्तुकला र आन्तरिक संरचना**।

| <img width="2000" height="0" alt=""> कागजात                                   | यसले के बताउँछ                                   | फाइल                                                |
| ----------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------------------- |
| [वास्तुकला](docs/architecture/ARCHITECTURE.md)                                  | प्रणाली वास्तुकला, data flow र आन्तरिक संरचना      | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase Documentation](docs/architecture/CODEBASE_DOCUMENTATION.md)         | repository मा विद्यमान कुराहरूको walkthrough     | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository Map](docs/architecture/REPOSITORY_MAP.md)                         | code को प्रत्येक भाग कहाँ अवस्थित छ                | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse वास्तुकला](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                  | streaming engine workspace                    | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Modification scenarios](../../architecture/MODIFICATION_SCENARIOS.md)        | सामान्य परिवर्तनहरूका लागि चरणबद्ध recipes        | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Design System](docs/architecture/DESIGN_SYSTEM.md)                           | दृश्य पहिचान र vendored UI kit                  | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistence boundary ADR](docs/architecture/persistence-backend-boundary.md) | `src/lib/db/` पछाडिको pluggable persistence   | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster decisions](docs/architecture/cluster-decisions.md)                   | वैकल्पिक sidecar profiles का लागि प्रस्ताव        | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute बनाम विकल्पहरू](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)        | अन्य open-source routers सँग feature comparison | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [रेखाचित्रहरू](../../diagrams/README.md)                                         | Mermaid sources र exported SVGs               | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### यदि तपाईं योगदान गर्न चाहनुहुन्छ

काम project मा कसरी समावेश हुन्छ र releases कसरी तयार गरिन्छ। विषय: **योगदान, गुणस्तर र releases**।

| <img width="2000" height="0" alt=""> दस्तावेज                           | यसले के बताउँछ                                          | फाइल                                             |
| --------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------ |
| [योगदान](CONTRIBUTING.md)                                             | विकास सेटअप र दिशानिर्देश                               | `CONTRIBUTING.md`                                |
| [आचारसंहिता](CODE_OF_CONDUCT.md)                                       | Contributor Covenant                                 | `CODE_OF_CONDUCT.md`                             |
| [परिवर्तन विवरण](CHANGELOG.md)                                         | संस्करणअनुसारको रिलिज इतिहास                            | `CHANGELOG.md`                                   |
| [रोडम्याप](../../../ROADMAP.md)                                        | v3.9.0 LTS र त्यसपछिका योजनाबद्ध माइलस्टोन              | `ROADMAP.md`                                     |
| [डेभलपर वातावरण](docs/DEVELOPER-ENVIRONMENT.md)                        | विकासको क्रममा स्थानीय `.env` को व्यवहार र गोप्य जानकारी | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [योगदानको स्वर्णिम मार्ग](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)          | PR का लागि सबैभन्दा सानो भरपर्दो विकास चक्र              | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [ब्रान्चिङ र रिलिज मोडल](docs/ops/BRANCHING_MODEL.md)                   | PR हरू कहाँ लक्षित हुन्छन् र `main` तथा ट्यागहरूको अर्थ के हो  | `docs/ops/BRANCHING_MODEL.md`                    |
| [वर्कट्री आइसोलेसन](../../ops/WORKTREE_ISOLATION.md)                     | प्रत्येक कार्यका लागि एउटा वर्कट्री र ब्रान्च                | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [कडा नियमहरू](../../ops/HARD_RULES_DETAIL.md)                          | परियोजनाका कडा नियमहरूको पूर्ण पाठ र औचित्य              | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main का लागि ब्रान्च सुरक्षा](docs/ops/BRANCH_PROTECTION_MAIN.md)        | आवश्यक सुरक्षा सेटिङहरू                                   | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                 | परियोजनाको आफ्नै मर्ज कतार                              | `docs/ops/OMNI_QUEUE.md`                         |
| [मर्ज ट्रेन रनबुक](docs/ops/MERGE_TRAIN.md)                               | मर्ज कतार र म्यानुअल मर्ज-ट्रेन प्रक्रिया                    | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay एकीकरण कतार](../../ops/RELAY_INTEGRATION_QUEUE.md)             | पूर्वसंयोजित एकीकरणका लागि वैकल्पिक कतार नियम             | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [गुणस्तर गेटहरू](docs/architecture/QUALITY_GATES.md)                      | प्रत्येक CI गुणस्तर गेट                                    | `docs/architecture/QUALITY_GATES.md`             |
| [गुणस्तर-गेट प्लेबुक](docs/ops/QUALITY_GATE_PLAYBOOK.md)                    | गेट प्रणालीको मूल्याङ्कन र पुनरुत्पादन मार्गदर्शिका            | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [गुणस्तर प्रमाण सम्झौता](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | रिलिज स्वीकृति प्रतिवेदनको संस्करणयुक्त ढाँचा                 | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [कभरेज योजना](docs/ops/COVERAGE_PLAN.md)                               | परीक्षण कभरेज रणनीति                                   | `docs/ops/COVERAGE_PLAN.md`                      |
| [बिल्ड चेतावनीहरू](../../ops/BUILD_WARNINGS.md)                          | अपेक्षित बिल्ड चेतावनीहरू र Bun समस्या समाधान              | `docs/ops/BUILD_WARNINGS.md`                     |
| [रिलिज चेकलिस्ट](docs/ops/RELEASE_CHECKLIST.md)                         | रिलिजपूर्व प्रमाणीकरण चरणहरू                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                            | कतार र रिलिज ब्रान्चलाई हरियो अवस्थामा राख्नुहोस्          | `docs/ops/RELEASE_GREEN.md`                      |
| [रिलिज रणनीति](../../ops/RELEASE_STRATEGY.md)                         | LTS रेल, च्यानलहरू र लेबलहरू                              | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                       | v3.8.59 को अन्त्यमा मेन्टेनरको निर्णय चेकलिस्ट               | `docs/ops/LTS_GO_NO_GO.md`                       |
| [कार्यसम्पादन आधाररेखा](../../ops/PERF_BASELINE.md)                      | LTS रेलका लागि पुनरुत्पादनयोग्य कार्यसम्पादन आधाररेखा        | `docs/ops/PERF_BASELINE.md`                      |
| [Homologation suite](docs/ops/HOMOLOGATION.md)                        | वास्तविक वातावरणमा E2E प्रमाणीकरण                      | `docs/ops/HOMOLOGATION.md`                       |
| [Runner box सञ्चालन](docs/ops/RUNNER_BOX.md)                           | स्व-होस्ट गरिएको CI रनर सञ्चालन                         | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### यदि तपाईं एसेटसम्बन्धी नोटहरू खोज्दै हुनुहुन्छ भने

`docs/` मा राखिएका छवि एसेटसम्बन्धी नोटहरू। विषय: **कार्य अभिलेखहरू**।

| दस्तावेज                                      | <img width="2000" height="0" alt=""> यसले के बताउँछ | फाइल                          |
| ------------------------------------------- | ------------------------------------------------ | ----------------------------- |
| [झण्डा आइकनहरू](../../assets/flags/README.md) | भाषा चयनकर्ताले प्रयोग गर्ने देशका झण्डाहरू              | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# शीर्ष योगदानकर्ताहरू

> OmniRoute एक उत्साही खुला-स्रोत समुदायले आकार दिएको हो। यी व्यक्तिहरूले परियोजनाको गुणस्तर, स्थिरता र पहुँचमा प्रत्यक्ष प्रभाव पार्ने असाधारण योगदानहरू गरेका छन्। **धन्यवाद।**

<a id="external-contributors-by-merged-pull-requests"></a>

### मर्ज गरिएका pull request अनुसार बाह्य योगदानकर्ताहरू

<table>
  <tr><th align="center">स्थान</th><th align="left">योगदानकर्ता</th><th align="center">मर्ज गरिएका PR</th><th align="right">~परिवर्तित लाइनहरू</th></tr>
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

<sub>जनगणना 2026-11-16 15:55:12 UTC मा <code>release/v3.8.54</code> मा गरिएको थियो र 2026-11-17 00:12 UTC मा पछि भएका मर्जहरूका लागि पुनःजाँच गरिएको थियो। पृष्ठाङ्कित GitHub GraphQL जनगणनामा जम्मा 10,685 मर्ज गरिएका PR छन्: रिपोजिटरीका मालिकद्वारा 4,399, Dependabot द्वारा 249, अन्य bot/app द्वारा 6, र <b>922 फरक योगदानकर्ताहरूबाट 6,031 बाह्य PR</b> छन्। “परिवर्तित लाइनहरू” भनेको GitHub का additions + deletions हुन्, यस तालिकामा गणना गरिएका प्रत्येक PR का लागि 2026-11-17 मा पढिएको, र यसमा उत्पन्न फाइलहरू, lockfiles, catalogs, अनुवादहरू तथा दस्तावेजीकरण समावेश छन्; यो churn हो, लेखिएका LOC होइन। यस तालिकाका 2,716 PR मध्ये 46 वटाले GitHub diffs मा 500,000 भन्दा बढी लाइनहरू देखाउँछन् (उदाहरणका लागि #13399, एकल provider addition, मा 2,347 परिवर्तित फाइलहरू सूचीकृत छन्), जसले माथिका केही कुल सङ्ख्याहरू बढाएको छ। बराबरी भएका स्थानहरू सँगै राखिएका छन्।</sub>

<a id="github-attributed-commits"></a>

### GitHub-मा श्रेय दिइएका commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub द्वारा श्रेय दिइएका 429 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub द्वारा श्रेय दिइएका 345 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub द्वारा श्रेय दिइएका 230 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 222 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 202 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 137 कमिट</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 128 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 117 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 108 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 75 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 70 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 69 कमिट</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 68 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 68 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 62 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 51 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 49 कमिट</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub द्वारा श्रेय दिइएका 49 कमिट</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC मा पुनः जाँच गरिएको: <code>release/v3.8.54</code> डिफल्ट शाखाका लागि रिपोजिटरी Contributors API द्वारा रिपोर्ट गरिएका GitHub-श्रेययुक्त कमिटहरू। API ले 944 पहिचानहरू (430 प्रयोगकर्ता, 2 बोट, 512 अज्ञात) फर्कायो; यस तालिकाले मेन्टेनर, बोट र अज्ञात पहिचानहरूलाई समावेश गर्दैन र प्रतियोगिताका बराबरीहरू कायम राख्छ। यो माथिको मर्ज गरिएका PR को श्रेणीकरण र तलको Git-मेटाडेटा गणनादुवैभन्दा भिन्न छ।</sub>

> 🙏 यी योगदानकर्ताहरूका सुविधाहरू, बग समाधानहरू, र पूर्वाधार सुधारहरू OmniRoute लाई भरपर्दो र सुविधासम्पन्न बनाउने कुराको **मुख्य हिस्सा** हुन्। हरेक पुल अनुरोध, हरेक परीक्षण केस, र हरेक i18n अनुवाद फाइल महत्त्वपूर्ण हुन्छ। ओपन सोर्स यिनीजस्ता मानिसहरूले निर्माण गर्छन्।

</div>

---

<br/>

<a id="sponsors"></a>

## प्रायोजकहरू

<div align="center">

OmniRoute लाई आफ्नै खल्तीबाट आर्थिक सहयोग गर्ने सबैलाई हार्दिक धन्यवाद — प्रत्येक योगदानले परियोजनालाई निःशुल्क, स्वतन्त्र र निरन्तर अघि बढ्न मद्दत गर्छ।

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 सक्रिय मासिक प्रायोजक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 सक्रिय मासिक प्रायोजक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 सक्रिय एकपटकको प्रायोजक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 सक्रिय एकपटकको प्रायोजक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 विगतका मासिक समर्थक</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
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
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 विगतका एकपटकका समर्थक</sub>
    </td>
  </tr>
</table>

<sub>… र आफ्नो पहिचान गोप्य राख्न रुचाउने अन्य सहयोगीहरूलाई पनि 💛</sub>

<sub>GitHub Sponsors GraphQL API मार्फत 2026-11-17 मा पुनः प्रमाणित गरिएका सार्वजनिक GitHub Sponsors: कुल 17 मध्ये 13 सार्वजनिक प्रायोजनहरू (4 सक्रिय, 9 विगतका)। माथिका सक्रिय लेबलहरू GitHub को <code>isActive</code> स्थितिले निर्धारण गर्छन्; विगतका सार्वजनिक एकपटकका समर्थकहरूलाई धन्यवाद दिइरहिएको छ, र निजी प्रायोजकहरूको पहिचान गोप्य राखिएको छ। Ko-fi, Buy Me a Coffee, Liberapay, PIX र क्रिप्टो दानहरू सार्वजनिक प्रायोजक रेकर्ड नभएकाले सूचीबद्ध गरिएका छैनन्।</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 प्रायोजक बन्नुहोस् →</a></b> — प्रत्येक डलरले OmniRoute लाई निःशुल्क र स्वतन्त्र राख्न मद्दत गर्छ।

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ योगदानकर्ताहरू

</div>

[![योगदानकर्ताहरू](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17 मा <code>release/v3.8.54</code> कमिट <code>a9539085bd</code> (13,520 कमिट, पूर्ण इतिहास) मा अडिट गरिएको: <b>1,317 सामान्यीकृत मानव Git पहिचानहरू</b> — 943 कमिट लेखकका रूपमा (मेन्टेनरसहित) देखिन्छन् र 374 केवल स्पष्ट <code>Co-authored-by</code> ट्रेलरहरूमा छन्। यस गणनाले <code>.mailmap</code> लागू गर्छ, इ-मेल ठेगानाहरूलाई केस-असंवेदनशील रूपमा तुलना गर्छ, संख्यात्मक र सामान्य GitHub noreply ठेगानाहरूले एउटै ह्यान्डल सङ्केत गर्दा मात्र तिनलाई जोड्छ, 138 बोट/एजेन्ट/सेवा/प्लेसहोल्डर पहिचानहरू तथा इ-मेल ठेगाना नभएका ट्रेलर मानहरूलाई हटाउँछ, र प्रदर्शन नामहरू मिलेका कारण मात्र सामान्य इ-मेल ठेगानाहरूलाई एकीकृत गर्दैन। अघिल्लो सङ्ख्या (<code>1c7135e0fb</code> मा 1,074) त्यस कमिटका 12,041 मध्ये केवल 7,972 कमिट भएको इतिहासमा मापन गरिएको थियो; <code>1c7135e0fb</code> को पूर्ण इतिहासमा यही विधि पुनः चलाउँदा 1,235 प्राप्त हुन्छ, त्यसैले त्यसयताको वृद्धि ढिलो विधिका कारण नभई नयाँ योगदानकर्ताहरूका कारण भएको हो। माथिको तस्बिर GitHub Contributors API (944 पहिचानहरू) बाट बनाइएको हो र Git गणनाभन्दा कम अनुहारहरू देखाउँछ।</sub>

<a id="how-to-contribute"></a>

### योगदान कसरी गर्ने

1. रिपोजिटरी फोर्क गर्नुहोस्
2. **सक्रिय** `release/vX.Y.Z` टिपबाट ब्रान्च बनाउनुहोस् (`main` बाट होइन) — [ब्रान्चिङ र रिलिज मोडेल](docs/ops/BRANCHING_MODEL.md) हेर्नुहोस्
3. आफ्नो फिचर ब्रान्च सिर्जना गर्नुहोस् (`git checkout -b feat/amazing-feature`)
4. आफ्ना परिवर्तनहरू कमिट गर्नुहोस् (`git commit -m 'feat: add amazing feature'`)
5. ब्रान्चमा पुश गर्नुहोस् (`git push origin feat/amazing-feature`)
6. **base = त्यो `release/vX.Y.Z` ब्रान्च** राखेर पुल रिक्वेस्ट खोल्नुहोस्

विस्तृत दिशानिर्देशका लागि [CONTRIBUTING.md](CONTRIBUTING.md) हेर्नुहोस्।

<a id="releasing-a-new-version"></a>

### नयाँ संस्करण रिलिज गर्ने

```bash
# रिलिज सिर्जना गर्नुहोस् — npm publish स्वचालित रूपमा हुन्छ
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## स्टारहरू

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="स्टार इतिहास चार्ट" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## आभार

OmniRoute दिग्गजहरूको योगदानमा उभिएको छ। यसको सुरुवात **[9router](https://github.com/decolua/9router)** को fork र Go project **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** को TypeScript port का रूपमा भएको थियो — र त्यसपछि, तलका प्रत्येक subsystem पहिले नै अघि बढिसकेको कुनै open-source project बाट प्रेरित भएको छ। प्रत्येकले OmniRoute को एउटा ठोस भागलाई आकार दिएको छ। यो हामी सबैप्रतिको हाम्रो धन्यवाद हो। 🙏

> ⭐ star गणनाहरू GitHub को REST API बाट November 16, 2026 मा प्रमाणित गरिएका हुन् — यी project हरूलाई star दिनुहोस्। गणनाहरू उक्त मितिको सटीक snapshot हुन् र स्वाभाविक रूपमा परिवर्तन हुनेछन्। त्यस मितिमा GrokBridge ले HTTP 404 फर्कायो; यसको attribution राखिएको छ।

<a id="lineage--gateway"></a>

### वंशावली र gateway

<table>
  <tr><th align="left">Project</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>यो fork आधारित मूल project — यहाँ multi-modal APIs र पूर्ण TypeScript rewrite सहित विस्तार गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>यस JavaScript / TypeScript port लाई प्रेरणा दिने Go implementation।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>AI gateway, जसको सार्वजनिक pricing dataset ले हाम्रो cost-tracking sync लाई data दिन्छ र जसको provider-normalization model ले हाम्रो routing लाई मार्गदर्शन गरेको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT source लाई vendored ChatGPT Web → Codex Responses bridge मा अनुकूलित गरिएको छ, जसमा browser-session, response-framing, usage र web-search adapters समावेश छन्।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>यसका patterns लाई stream recovery, no-thinking aliases, fallback web search, sliding-window limits, log redaction र hardened launcher flows मा port गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer का tool-choice, output-constraint र tool-commit patterns लाई native Cursor executor मा अनुकूलित गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Fresh-login र refresh-token rotation patterns लाई Codex OAuth reauthentication मा port गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code-compatible transform defaults र billing-header behavior लाई OmniRoute को config-driven bridge मा सामान्यीकृत गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>यसका Grok model mappings, fake-TypeError Statsig generator, request र device defaults, तथा NDJSON response processor लाई OmniRoute को Grok Web executor मा महत्वपूर्ण रूपमा अनुकूलित गरिएको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged पछाडिको प्रमुख transitive code source; यसको model, header, payload, Statsig र processor implementations Grok Web lineage मा सुरक्षित राखिएका छन्।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok payload र device defaults, Statsig generator, तथा TQZHR र grok2api-merged मार्फत ल्याइएको <code>result.response</code> processor का लागि अन्तर्निहित MIT source।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>यसको proxy-pool layer का लागि grok2api-merged ले श्रेय दिएको transitive source; OmniRoute ले उक्त lineage notice सुरक्षित राख्छ, तर आफ्नो bounded Grok Web executor मा proxy-pool port गरेको दाबी गर्दैन।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>यसको cookie-authenticated Grok proxy र <code>result.response.token</code> streaming pattern ले OmniRoute को Grok Web transport लाई मार्गदर्शन गरेको छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>मूल Grok Web implementation को HTTP/browser upstream design का लागि परामर्श गरिएको थियो; यसको direct HTTP path GrokProxy बाट व्युत्पन्न भएकाले कुनै स्वतन्त्र code port को दाबी गरिएको छैन।</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### Context र token compression — engines

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>भाइरल "धेरै टोकन किन प्रयोग गर्ने, थोरै टोकनले काम चल्छ" परियोजना — यसको caveman-स्पिक दर्शनले हाम्रो मानक सङ्कुचन मोड र 30+ filler/condensation नियमहरूलाई शक्ति दिन्छ।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>उच्च-प्रदर्शन command-output सङ्कुचन — यसले हाम्रो RTK इन्जिन, JSON filter DSL, raw-output recovery र stacked RTK → Caveman pipeline लाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>पुनःउल्ट्याउन मिल्ने context-compression (SmartCrusher) — यसले हाम्रो <code>headroom</code> इन्जिन र <code>ccr</code> retrieve-marker pattern लाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Prompt-compression अनुसन्धान (LLMLingua / LLMLingua-2) — यसले हाम्रो async, code-safe, fail-open <code>llmlingua</code> इन्जिनलाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>हाम्रो LLMLingua इन्जिनका लागि worker-thread backend का रूपमा प्रयोग गरिएको JS/ONNX port (MobileBERT / XLM-RoBERTa)।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR token compression — यसले हाम्रो pt-BR language pack लाई शक्ति दिन्छ: Brazilian-Portuguese व्याकरणका लागि अनावश्यक पुनरुक्ति घटाउने र filler हटाउने कार्यमा अनुकूलित।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>भाइरल "lazy senior dev" YAGNI-coder skill — यसले हाम्रो <b>less-code</b> Output Style लाई प्रेरित गर्यो: Caveman को संक्षिप्त prose को output-axis sibling का रूपमा _उत्पन्न_ code घटाउने smallest-working-change steering।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>यसको action-first, ADHD-friendly response style लाई पाँच भाषामा OmniRoute को concise output style मा अनुकूलित गरियो।</td></tr>
</table>

### Compact formats, token research & code-aware tooling

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — यसको columnar, header-plus-rows model ले हाम्रो tabular compaction stage को स्वरूप निर्धारण गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>यसको compact graph format र generic-profile design ले OmniRoute को tabular compaction र Headroom codec format लाई दिशानिर्देश गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Headroom generic-profile codec का रूपमा सिधै vendored र विस्तारित गरिएको MIT TypeScript implementation।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite cache + per-session context-delta — यसले हाम्रो <code>session-dedup</code> इन्जिनलाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-output compaction + MCP profiles — यसले हाम्रो compression bail-out discipline र MCP tool-manifest reduction लाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Failure-aware bail-out सहित content-aware, per-file-type output compression — यसले हाम्रो per-type dispatch र minimum-gain skip लाई प्रमाणित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"ghost tokens खोज्नुहोस्" — यसको offload + recoverable-handle pattern ले हाम्रो CCR offload सोचलाई दिशानिर्देश गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>हाम्रो session-dedup design लाई दिशानिर्देश गर्ने session-graph + cross-turn line-dedup blueprint।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust columnar-JSON + content-addressed retrieve + cross-message dedup — यसले हाम्रो <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> इन्जिन design र cache-stable "compressed form is position-independent" invariant लाई प्रमाणित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP tool-schema/description compression — यसले हाम्रो MCP tool-manifest cardinality reduction लाई दिशानिर्देश गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-style repo-map ranking — यसले हाम्रो repo-map / retrieval-ranking अन्वेषणलाई दिशानिर्देश गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP माथिको declarative shell-output reduction — यसले हाम्रो declarative bash-output compaction लाई प्रमाणित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API toolkit — यसले string, template र regex literals सुरक्षित राख्ने हाम्रो parser-based comment removal लाई प्रेरित गर्यो।</td></tr>
</table>

### Memory & RAG

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>विश्वव्यापी मेमोरी तह — यसको proxy-as-write/read-boundary मोडेलले हाम्रो मेमोरी आर्किटेक्चरलाई आकार दियो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>तहगत मेमोरी भएका stateful एजेन्टहरू — यसले हाम्रो Context Control & Recovery (CCR) तहगत मोडेललाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>बारम्बार देखिने 16 वटा RAG/LLM असफलता मोडहरूको ProblemMap वर्गीकरण — हाम्रो समस्या-समाधान मार्गदर्शिकामा साझा शब्दावली।</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### ट्राफिक निरीक्षण, MITM र पारदर्शी प्रोक्सी

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>कोडिङ-सहायक ↔ LLM ट्राफिकको MITM अवरोधन/विश्लेषणले प्रारम्भिक Traffic Inspector आवश्यकताहरूलाई सूचित गर्यो। पहिलेबाट व्युत्पन्न चारवटा मोड्युलहरू — SSE मर्जिङ, कुराकानी सामान्यीकरण, गोप्य जानकारी मास्किङ र हेडर सफाइकरण — सार्वजनिक प्रोटोकल मापदण्डमा आधारित स्वतन्त्र clean-room कार्यान्वयनहरूले प्रतिस्थापन गरेका छन्। दुईवटा host-passthrough सतहहरू (<code>passthrough.ts</code> र <code>_internal/bypass.cjs</code>) OmniRoute-आन्तरिक कार्यान्वयनका रूपमा स्वतन्त्र रूपमा वर्गीकृत छन्; उक्त प्रतिस्थापनको भागका रूपमा तिनलाई पुनर्लेखन गरिएको थिएन।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>प्रति-प्रक्रिया पारदर्शी प्रोक्सी राउटिङ — यसले हाम्रो crash-safe MITM teardown, socket idle-timeouts, <code>/proc</code> प्रक्रिया attribution र TPROXY capture लाई प्रेरित गर्यो।</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### मोडेल डेटा, अवलोकनयोग्यता र UI

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI मोडेलका विशिष्टता, मूल्य निर्धारण र क्षमताहरूको खुला डाटाबेस — हाम्रो मोडेल क्याटलगमा स्वाभाविक रूपमा सिंक गरिएको।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>हाम्रो वास्तविक-समय Compression Studio र Combo/Routing Studio सञ्चालन गर्ने नोड-आधारित ग्राफ लाइब्रेरी।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio को प्रत्यक्ष workflow-graph दृश्यांकनले हाम्रो Studios को वास्तविक-समय cascade दृश्यलाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>यसको trace → span → generation अवलोकनयोग्यता मोडेलले हाम्रो Compression Studio waterfall लाई आकार दियो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio service-mesh अवलोकनयोग्यता — यसले Routing/Combo Studio मा हाम्रो circuit-breaker ब्याज र error-edge दृश्यहरूलाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>हाम्रो ड्यासबोर्डभरि प्रदायकका आइकनहरू देखाउने AI/LLM ब्रान्ड लोगोहरू।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README भाषा चयनकर्ताले प्रयोग गर्ने MIT-licensed SVG झण्डाहरू उपलब्ध गराउँछ।</td></tr>
</table>

<a id="security"></a>

### सुरक्षा

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>सुरक्षित-पूर्वनिर्धारित पुस्तकालयहरूको छनोट गरिएको सूची, जसले हाम्रा सुरक्षा छनोटहरूलाई मार्गदर्शन गर्छ (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink)।</td></tr>
</table>

<a id="complementary-tools"></a>

### पूरक उपकरणहरू

<table>
  <tr><th align="left">परियोजना</th><th align="center">⭐</th><th align="left">यसले OmniRoute लाई कसरी प्रेरित गर्यो</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>अनुरोध deduplication, आपत्कालीन शून्य-लागत fallback, pluggable Auto-Combo रणनीतिहरू र बहुभाषिक intent classification लाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>यसको account-aware मोडेल remapping, executable-path प्रमाणीकरण र plan-label व्यवहारले OmniRoute को Antigravity runtime लाई सूचित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>यसको compact quota-reset countdown ढाँचाले OmniRoute मा सम्बन्धित provider-limit प्रदर्शनलाई प्रेरित गर्यो।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>यसका ACP integrations ले OmniRoute को स्थापित CLI agents को स्वचालित पहिचानलाई प्रेरित गरे।</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build quota सतह पहिचान गर्यो; त्यसपछि OmniRoute ले live wire format स्वतन्त्र रूपमा प्रमाणीकरण र सुधार गर्यो।</td></tr>
</table>

<a id="license"></a>

## इजाजतपत्र

MIT इजाजतपत्र - विवरणका लागि [LICENSE](../../../LICENSE) हेर्नुहोस्।

---

<div align="center">

**[⬆ माथि फर्कनुहोस्](#omniroute--the-free-ai-gateway)** · खुला स्रोत AI समुदायका लागि ❤️ सहित निर्माण गरिएको।

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> द्वारा सिर्जना गरिएको · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT इजाजतपत्र · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- समुदायका लागि GitHub Discussions सक्षम गरिएको छ -->

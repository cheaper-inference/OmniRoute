# README (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — مفت AI گیٹ وے

**تخلیق کار [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — کوڈنگ کبھی نہ روکیں۔ ہر AI ٹول → 541 فراہم کنندگان — 140+ مفت پیشکش کے ساتھ — ایک endpoint کے ذریعے۔ Claude Code، Codex، Cursor، Cline، Copilot اور Antigravity کو خودکار fallback کے ساتھ مفت Claude / GPT / Gemini میں جوڑیں۔ RTK + Caveman کی stacked compression سے 15–95% tokens (~89% اوسط) کی بچت — limits کبھی نہ پہنچیں۔ 541 AI فراہم کنندگان · 140+ مفت پیشکش کے ساتھ · 22 routing strategies · شروع کرنے کے لیے $0۔ ہر catalog row کو جمع کرتے ہوئے ماہانہ ~11.8B مفت tokens، ختم شدہ پیشکشیں بھی شامل"/>

<br/>

**ماہانہ ~11.8B\* مفت tokens۔ 541 فراہم کنندگان، 78 کو مفت رسائی حاصل ہے۔ 311 منفرد مفت models۔**

OmniRoute درجنوں AI فراہم کنندگان کے مفت tiers کو ایک واحد `/v1` API کے پیچھے رکھتا ہے، ساتھ ہی آپ کی paid keys اور کوئی بھی custom OpenAI-compatible یا Anthropic endpoint بھی شامل کرتا ہے۔ یہ ہر request کے لیے ایک route منتخب کرتا ہے اور جب کوئی فراہم کنندہ اپنی limit تک پہنچ جائے تو اگلے فراہم کنندہ پر منتقل ہو جاتا ہے۔ یہ ہر quota کو track کرتا ہے، تاکہ آپ کو معلوم رہے کہ کتنا باقی ہے، اور prompt compression ہر quota کو زیادہ دیر تک چلنے دیتی ہے۔ یہ سب مفت اور open source ہے۔

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute ڈیش بورڈ" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute کی ویڈیو دیکھیں" width="820"/>
</a>

[![npm ورژن](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![ماہانہ npm ڈاؤن لوڈز](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![تازہ ترین ریلیز](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![ریلیز اثاثہ ڈاؤن لوڈز](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![ستارے](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![لائسنس: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="npm کے ساتھ OmniRoute انسٹال کریں"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Docker کے ساتھ OmniRoute چلائیں"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="macOS کے لیے OmniRoute ڈاؤن لوڈ کریں"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Windows کے لیے OmniRoute ڈاؤن لوڈ کریں"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Linux کے لیے OmniRoute ڈاؤن لوڈ کریں"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## تھرڈ پارٹی مفت ٹئیرز میں ماہانہ ~11.8B\* مفت ٹوکنز

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute مفت-tier budget card۔ ہر catalog row کو جمع کرتے ہوئے ماہانہ ~11.8B مفت tokens، ختم شدہ پیشکشیں بھی شامل؛ ہر shared quota کو صرف ایک بار شمار کرنے پر ماہانہ ~135M۔ ایک بار کے signup credits کے ساتھ پہلے ماہ میں ~266M تک۔ شائع شدہ quota والے 34 pools اور مفت رسائی والی 369 catalog rows ایک endpoint کے پیچھے، catalog کا audit 2026-12-16 کو کیا گیا۔ bar دکھاتی ہے کہ اصل figure کہاں سے آتا ہے، ہر pool کے لیے ایک segment۔ Signup credits اور ایسے مفت فراہم کنندگان جن کی token cap نہیں ہے، الگ درج ہیں اور اس میں کبھی شامل نہیں کیے جاتے۔ /dashboard/free-tiers پر استعمال شدہ اور باقی tokens براہِ راست دیکھیں۔"/>

</div>

> **یہاں سب کچھ مفت ہے۔ live catalog صرف ایک GitHub star مانگتا ہے۔ دیگر catalogs live data تک رسائی کے لیے سالانہ US$ 19 سے lifetime access کے لیے US$ 49 تک وصول کرتے ہیں۔**
> <br/>
> <br/> **اپنے provider accounts لائیں۔** یہ third-party مفت tiers ہیں، OmniRoute کی طرف سے token grant نہیں۔ سائن اپ کریں، جہاں کوئی provider مانگے وہاں credentials حاصل کریں، اور جنہیں آپ استعمال کر سکتے ہیں انہیں connect کریں۔ ہر provider اپنی limits، دستیابی اور شرائط خود مقرر کرتا ہے۔
> لائیو `/dashboard/free-tiers` صفحے کا متحرک خلاصہ۔ ہر تعداد کیسے شمار کی جاتی ہے: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**۔
> <br/> <sub>Catalog کا آخری audit 2026-12-16 کو کیا گیا۔ اعداد و شمار دونوں سمتوں میں بدلتے رہتے ہیں۔ کوئی provider مفت tier ختم کرتا ہے تو اصل تعداد کم ہو جاتی ہے۔ نیا provider شامل ہوتا ہے تو یہ بڑھ جاتی ہے۔ ہم وہی شائع کرتے ہیں جو catalog compute کرتا ہے، کبھی بڑھا چڑھا کر پیش کیا گیا best case نہیں۔</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67 زبانوں میں</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="انگریزی (en)" title="انگریزی (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="پرتگالی — برازیل (pt-BR)" title="پرتگالی — برازیل (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="پرتگالی (pt)" title="پرتگالی (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="ہسپانوی (es)" title="ہسپانوی (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="فرانسیسی (fr)" title="فرانسیسی (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="اطالوی (it)" title="اطالوی (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="جرمن (de)" title="جرمن (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="ڈچ (nl)" title="ڈچ (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="روسی (ru)" title="روسی (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="یوکرینی (uk-UA)" title="یوکرینی (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="پولش (pl)" title="پولش (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="چیک (cs)" title="چیک (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="سلوواک (sk)" title="سلوواک (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="رومانیائی (ro)" title="رومانیائی (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="ہنگیرین (hu)" title="ہنگیرین (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="بلغاری (bg)" title="بلغاری (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="ڈینش (da)" title="ڈینش (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="فنش (fi)" title="فنش (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="ناروے کی زبان (no)" title="ناروے کی زبان (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="سویڈش (sv)" title="سویڈش (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="چینی — آسان (zh-CN)" title="چینی — آسان (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="چینی — روایتی (zh-TW)" title="چینی — روایتی (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="جاپانی (ja)" title="جاپانی (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="کوریائی (ko)" title="کوریائی (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="تھائی (th)" title="تھائی (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="ویتنامی (vi)" title="ویتنامی (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="انڈونیشیائی (id)" title="انڈونیشیائی (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="ملائی (ms)" title="ملائی (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="فلیپینو (phi)" title="فلیپینو (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ہندی (hi)" title="ہندی (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="گجراتی (gu)" title="گجراتی (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="مراٹھی (mr)" title="مراٹھی (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="تمل (ta)" title="تمل (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="تیلگو (te)" title="تیلگو (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="بنگالی (bn)" title="بنگالی (bn)"></a>
  <a href="README.md"><img src="../../assets/flags/pk.svg" width="30" alt="اردو (ur)" title="اردو (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="فارسی (fa)" title="فارسی (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="عربی (ar)" title="عربی (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="عبرانی (he)" title="عبرانی (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="ترکی (tr)" title="ترکی (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="آذری (az)" title="آذری (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="سواحلی (sw)" title="سواحلی (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="یونانی (el)" title="یونانی (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="کروشیائی (hr)" title="کروشیائی (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="صربی (sr)" title="صربی (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="لتھوانیائی (lt)" title="لتھوانیائی (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="اسٹونین (et)" title="اسٹونین (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="لٹوین (lv)" title="لٹوین (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="سلووینیائی (sl)" title="سلووینیائی (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="مالٹی (mt)" title="مالٹی (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="آئرش (ga)" title="آئرش (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="کنڑ (kn)" title="کنڑ (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ملیالم (ml)" title="ملیالم (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="اوڈیا (or)" title="اوڈیا (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="پنجابی (pa)" title="پنجابی (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="نیپالی (ne)" title="نیپالی (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="سنہالا (si)" title="سنہالا (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="برمی (my)" title="برمی (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="خمیر (km)" title="خمیر (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ہاؤسا (ha)" title="ہاؤسا (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="یوروبا (yo)" title="یوروبا (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="اِگبو (ig)" title="اِگبو (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="امہاری (am)" title="امہاری (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="ازبکی (uz)" title="ازبکی (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="جارجیائی (ka)" title="جارجیائی (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="آرمینیائی (hy)" title="آرمینیائی (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="بوسنیائی (bs)" title="بوسنیائی (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### کمیونٹی میں شامل ہوں

**👋 مینٹینر کو فالو کریں — نئے فراہم کنندگان، ریلیزز اور تجاویز سب سے پہلے حاصل کریں:**

[![Diego کو LinkedIn پر فالو کریں](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![@diegosouzapw کو GitHub پر فالو کریں](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![ویب سائٹ](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**سوالات، فراہم کنندہ سے متعلق تجاویز، روڈ میپ اور معاونت → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Official Channel](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![ستارے](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | ٹرینڈ شفٹ" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![اسٹار ہسٹری رینک](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![گٹ ہب رینک](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![اوپن سورس LLM گیٹ ویز](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute اسٹار رینکنگ: GitHub ستاروں کے لحاظ سے سرفہرست پانچ اوپن سورس LLM گیٹ ویز، جن میں صرف OmniRoute کا نام دیا گیا ہے۔ GitHub API سے روزانہ اپ ڈیٹ ہوتی ہے۔"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## گیٹ وے مسلسل بڑھ رہا ہے

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute کا release rail۔ Prepare window: v3.8.50 سے v3.8.53 تک (registry، decomposition، headless mode) اور v3.8.54 (release infrastructure، آخری prepare release)۔ Validate window، پہلے fixes اور ساتھ improvements کا مسلسل شامل ہونا: v3.8.55 characterization tests اور boundaries، v3.8.56 canary اور performance baseline، v3.8.57 security اور compliance sweep، v3.8.58 3.9.0 cut کا dry run، v3.8.59 final freeze اور GO/NO-GO۔ پھر v3.9.0 LTS: stable/v3 line، جبکہ v4 develop پر کھلتا ہے۔ v3.8.60 موجود نہیں ہے۔"/>

<p align="center"><b><a href="../../../ROADMAP.md">روڈ میپ</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">ریلیز حکمتِ عملی</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO چیک لسٹ</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS معاونتی ونڈو</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## انسٹال کریں، ایک فراہم کنندہ منسلک کریں، پھر ایک اینڈ پوائنٹ کے ذریعے روٹ کریں

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRoute استعمال کرنے کے چار مراحل۔ npm install -g omniroute کے ذریعے انسٹال کریں، omniroute چلائیں، ڈیش بورڈ میں ایک فراہم کنندہ منسلک کریں اور API key بنائیں، پھر model auto کے ساتھ http://localhost:20128/v1 کو کال کریں۔"/>

```bash
# ایک فراہم کنندہ منسلک کرنے کے بعد، ڈیش بورڈ → API Keys میں اپنی OmniRoute key بنائیں:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` کے لیے ایک اہل روٹ درکار ہے۔ تازہ انسٹالیشن میں کوئی اہل keyless ہدف موجود نہ ہو سکتا ہے، اور کوئی keyless فراہم کنندہ فریقِ ثالث کے کلائنٹس کو مسترد کر سکتا ہے۔ `tos: avoid` سے نشان زد فراہم کنندگان، بشمول Kiro، بطورِ طے شدہ خودکار روٹنگ سے خارج رہتے ہیں؛ کسی اکاؤنٹ کو منسلک کرنے سے یہ ترتیب تبدیل نہیں ہوتی۔ کسی فراہم کنندہ کا انتخاب کرنے سے پہلے [مفت درجات کی رہنما](docs/getting-started/FREE-TIERS-GUIDE.md) دیکھیں۔</sub>

<sub>**Python، Node.js، PHP اور cURL** کے لیے کاپی پیسٹ کرنے کے قابل فوری آغاز اسکرپٹس: [`examples/quickstart/`](../../../examples/quickstart/). مرحلہ وار ورژن: [فوری آغاز](#quick-start)۔</sub>

<br/>

<br/>

<a id="the-promise"></a>

# وعدہ

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="وعدہ — ایک اینڈ پوائنٹ اور 541 فراہم کنندگان۔ خودکار فال بیک اس وقت تک روٹنگ جاری رکھتا ہے جب تک کوئی دوسرا صحت مند ہدف دستیاب ہو۔ چھ ستون: 541 فراہم کنندگان کے درمیان مضبوط فال بیک · اہل ورک لوڈز پر ٹوکن کی بچت 95% تک · 0 ڈالر سے آغاز، 140+ فراہم کنندگان کے ساتھ جن میں مفت پیشکش موجود ہے، اور 59 ایسے فراہم کنندگان جو مستقل یا keyless طور پر ہمیشہ مفت ہیں · ایک کنفیگ کے ذریعے 39 CLI/agent انٹیگریشنز · /v1 پر OpenAI، Claude، Gemini اور Responses API مطابقت · پروڈکشن کنٹرولز، جن میں سرکٹ بریکرز، TLS stealth، MCP کے 129 ٹولز، A2A، میموری، گارڈ ریلز، ایولز، اور 9,500+ ٹریک کیے گئے ٹیسٹ فائلز میں 65,000+ جامد ٹیسٹ ڈیکلریشنز شامل ہیں۔"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# OmniRoute کیوں؟

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="OmniRoute کیوں — 10 ڈیش بورڈز، ناکارہ API keys اور اچانک آنے والے بلز کو سنبھالنا چھوڑ دیں۔ روزمرہ کی دس مشکلات بمقابلہ حل: استعمال کیے بغیر ختم ہونے والا کوٹا → سبسکرپشنز کا زیادہ سے زیادہ استعمال؛ کوڈنگ کے دوران ریٹ لمٹس → 4 درجوں والا خودکار فال بیک (Subscription → API → Cheap → Free)؛ ٹول آؤٹ پٹس سے ٹوکنز کا ضیاع → RTK + Caveman کمپریشن (15–95%)؛ مہنگی APIs → لاگت کے لحاظ سے بہتر روٹنگ جو پہلے کم input-token قیمتیں آزماتی ہے؛ ہر ٹول کا اپنا سیٹ اپ → ایک اینڈ پوائنٹ، ایک ڈیش بورڈ؛ AI بلاک ہو جائے → 3 سطحی پراکسی + TLS stealth؛ ناکارہ keys → 3 سطحی مضبوطی (سرکٹ بریکرز، key cooldown، model lockout)؛ ایک سبسکرپشن شیئر کرنے والی ٹیم → منصفانہ حصے والے کوٹے کے ساتھ key pools؛ کسی اور کے کلاؤڈ سے گزرنے والے prompts → AES-256-GCM سے انکرپٹ شدہ keys کے ساتھ local-first؛ اخراجات کی کوئی بصیرت نہیں → لائیو تجزیات (استعمال، کوٹا، بچت، p95 تاخیر)۔"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRoute درخواست کا بہاؤ: آپ کا IDE یا CLI (Claude Code، Cursor، Cline…) ایک مقامی اینڈ پوائنٹ (http://localhost:20128/v1) کو کال کرتا ہے؛ OmniRoute Smart Router (RTK + Caveman کمپریشن، 22 روٹنگ حکمتِ عملیاں، سرکٹ بریکرز، TLS stealth، MCP، A2A، گارڈ ریلز) 4 فراہم کنندہ درجات میں فال بیک کر سکتا ہے، جب تک کوئی اہل صحت مند ہدف موجود رہے — درجہ 1 سبسکرپشن، درجہ 2 API Key، درجہ 3 سستا اور درجہ 4 مفت۔"/>

</div>

<br/>

## دستیاب

اس README کا ہر سیکشن، اس بنیاد پر مرتب کیا گیا ہے کہ آپ کیا کرنا چاہتے ہیں۔

| مقصد                       | حصے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **آغاز**                   | [انسٹال کریں، کنیکٹ کریں، پہلی درخواست بھیجیں](#install-connect-a-provider-then-route-through-one-endpoint) · [فوری آغاز](#quick-start) · [انسٹال کرنے کے مزید طریقے](#more-install-methods--docker-source-pnpm-arch) · [مفت درجے کا ٹوکن بجٹ](#free-tokens) · [زبانیں](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **سمجھیں**                 | [وعدہ](#the-promise) · [OmniRoute کیوں؟](#why-omniroute) · [OmniRoute کو منفرد کیا بناتا ہے](#what-sets-omniroute-apart) · [گیٹ وے مسلسل بڑھ رہا ہے](#the-gateway-keeps-growing) · [نیا کیا ہے](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **روٹ کریں**               | [کمبینیشنز](#combos-the-flagship) · [صفر-ترتیب `auto`](#zero-config-just-use-auto) · [روٹنگ کی 22 حکمتِ عملیاں](#routing-strategies) · [لچک کی پرتیں](#resilience-is-built-in-3-independent-layers) · [OmniRoute ریڈار](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **فراہم کنندگان اور ٹولز** | [AI فراہم کنندگان](#ai-providers) · [ہر بڑا لیب](#every-major-lab--through-one-endpoint) · [ہر روز یا ہر ماہ مفت](#free-every-day-or-month) · [آزمائشی مدت اور سائن اپ کریڈٹس](#trial-and-signup-credits) · [ہم آہنگ CLI اور کوڈنگ ایجنٹس](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **اسے چلائیں**             | [OmniRoute کہاں چلتا ہے](#where-omniroute-runs) · [VS Code کے لیے OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS کے لیے OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [نجی اور مقامی ترجیح](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **CLI اور پروٹوکولز**      | [مکمل CLI، MCP اور A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [ریموٹ موڈ](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [کسی ایجنٹ کو مربوط کریں](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **ٹوکنز بچائیں**           | [کمپریشن کا جائزہ](#save-1595-tokens--automatically) · [یہ کیسے کام کرتا ہے](#how-it-works--pipeline-architecture--savings-math) · [13 انجنوں کا اسٹیک](#engine-stack) · [آؤٹ پٹ اسٹائلز اور فی درخواست کنٹرول](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **دیکھیں**                 | [عملی طور پر OmniRoute](#omniroute-in-action) · [ویڈیو رہنما](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **حوالہ**                  | [ٹیک اسٹیک](#tech-stack) · [دستاویزات](#documentation) · [نئے صارفین](#if-you-are-new-to-omniroute) · [آپریٹرز](#if-you-are-deploying-or-operating-a-server) · [روٹنگ کی دستاویزات](#if-you-want-to-control-how-requests-are-routed) · [اخراجات اور کوٹا](#if-you-want-to-track-spend-and-quota) · [فراہم کنندگان کے رہنما](#if-you-are-connecting-a-specific-provider) · [ٹوکنز اور سیاق](#if-you-want-to-save-tokens-or-add-context) · [کوڈنگ ٹولز اور CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [ایکسٹینشنز اور ٹریفک](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [اپ اسٹریم پراکسیز](#if-you-route-upstream-traffic-through-proxies) · [سیکیورٹی جائزہ](#if-you-are-reviewing-security) · [کوڈ](#if-you-want-to-understand-the-code) · [شراکت](#if-you-want-to-contribute) · [اثاثہ نوٹس](#if-you-are-looking-for-asset-notes) |
| **کمیونٹی**                | [کمیونٹی اور مدد](#community--help) · [کمیونٹی میں شامل ہوں](#join-the-community) · [سرفہرست معاونین](#top-contributors) · [مرج شدہ پل ریکوئسٹس کے لحاظ سے](#external-contributors-by-merged-pull-requests) · [GitHub سے منسوب کمٹس کے لحاظ سے](#github-attributed-commits) · [تمام معاونین](#1200-contributors) · [شراکت کیسے کریں](#how-to-contribute) · [نیا ورژن جاری کرنا](#releasing-a-new-version) · [ستارے](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **معاونت اور کریڈٹس**      | [OmniRoute کی معاونت کریں](#support-omniroute) · [اسپانسرز](#sponsors) · [اوپن سورس دوست](#supported-by-our-open-source-friends) · [لائسنس](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **اظہارِ تشکر**             | [جائزہ](#acknowledgments) · [نسب اور گیٹ وے](#lineage--gateway) · [کمپریشن انجنز](#context--token-compression--engines) · [مختصر فارمیٹس اور کوڈ سے باخبر ٹولنگ](#compact-formats-token-research--code-aware-tooling) · [میموری اور RAG](#memory--rag) · [ٹریفک معائنہ اور MITM](#traffic-inspection-mitm--transparent-proxy) · [ماڈل ڈیٹا، آبزرویبلٹی اور UI](#model-data-observability--ui) · [سیکیورٹی](#security) · [تکمیلی ٹولز](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<br/>

<a id="combos-the-flagship"></a>

## کومبو: نمایاں خصوصیت

1. **`auto` سے شروع کریں۔** اپنے OpenAI-compatible کلائنٹ میں ماڈل سیٹ کریں۔ OmniRoute منسلک فراہم کنندگان سے ایک ورچوئل کومبو بناتا ہے اور امیدواروں کی براہِ راست درجہ بندی کرتا ہے۔
2. **زیادہ کنٹرول کے لیے کومبو محفوظ کریں۔** ایک نام، ہدفوں کی فہرست اور حکمتِ عملی منتخب کریں، پھر اس نام کو ماڈل کے طور پر استعمال کریں۔ حکمتِ عملی طے کرتی ہے کہ کون سا ہدف پہلے آزمایا جائے گا اور باقی اہداف کس طرح آزمائے جائیں گے۔

کومبو خودکار طور پر مختلف ماڈلز کے درمیان روٹنگ کرتا ہے۔ کوٹے کے ختم ہونے، فراہم کنندہ کی ناکامی یا ماڈل کے لاک آؤٹ ہونے پر، یہ اگلے اہل اور صحت مند ہدف کو آزماتا ہے۔

<a id="zero-config-just-use-auto"></a>

### صفر ترتیب: صرف `auto` استعمال کریں

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

متبادل وزن کو ایڈجسٹ کرتے ہیں۔ آخری معلوم کامیاب روٹنگ آخری کامیاب فراہم کنندہ کے ساتھ اس وقت تک برقرار رہتی ہے جب تک وہ ناکام نہ ہو جائے، پھر دوبارہ درجہ بندی کی جاتی ہے۔ `auto/fast` اور `auto/cheap` ترجیحات کا اظہار کرتے ہیں، لیکن تیز ترین یا سستے ترین ماڈل کی ضمانت نہیں دیتے۔

| Model ID            | Behavior                                                                                                                                                                                                                                                                                                    |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | متوازن ڈیفالٹ وزن۔                                                                                                                                                                                                                                                                                          |
| `auto/fast`         | کم تاخیر اور فراہم کنندہ کی صحت کو ترجیح دیتا ہے۔                                                                                                                                                                                                                                                           |
| `auto/cheap`        | کیٹلاگ میں کم قیمتوں کو ترجیح دیتا ہے۔                                                                                                                                                                                                                                                                      |
| `auto/coding`       | کوڈ تیار کرنے کے لیے معیار کو اولین ترجیح دینے والے وزن۔                                                                                                                                                                                                                                                    |
| `auto/smart`        | معیار کو اولین ترجیح دینے والے وزن، جن میں 10% تلاش شامل ہے (ڈیفالٹ 5%)۔                                                                                                                                                                                                                                    |
| `auto/lkgp`         | `auto` جیسے ہی وزن کے ساتھ آخری معلوم کامیاب روٹنگ کو واضح طور پر استعمال کرتا ہے۔                                                                                                                                                                                                                          |
| `auto/subscription` | صرف براہِ راست تصدیق شدہ پلان کوٹے کو استعمال کرتا ہے۔ دستیاب کوٹہ نہ ہونے پر HTTP 503 واپس کرتا ہے اور بل والے متبادل سے گریز کرتا ہے۔                                                                                                                                                                      |
| `auto/thrifty`      | پلان → keyless → مفت → سستا → پریمیم۔ بل والے ماڈلز تک پہنچ سکتا ہے اور کوٹے اور کول ڈاؤن کی اجازت ہونے پر پلان پر واپس آتا ہے۔                                                                                                                                                                             |
| `auto/offline`      | کوٹے اور شرح کی حد کے اضافی گنجائش کو ترجیح دیتا ہے۔ درخواستیں پھر بھی آپ کے فراہم کنندگان کو بھیجی جاتی ہیں۔                                                                                                                                                                                               |
| `auto/chaos`        | ہر فراہم کنندہ کے لیے متوازی طور پر ایک ماڈل، ڈیفالٹ طور پر زیادہ سے زیادہ پانچ یا کنفیگر ہونے پر دس۔ ہر ماڈل کے لیے ایک اپ اسٹریم کال۔ اعلیٰ درجہ بندی والا جواب واپس کرتا ہے، یا اعلیٰ ماڈل ناکام ہونے پر آخری کامیاب پینل جواب واپس کرتا ہے۔ جوابات کو جج کے ذریعے یکجا کرنے کے لیے `fusion` استعمال کریں۔ |

زمرے اور اختیاری درجے کی مثالوں میں `auto/coding:fast`، `auto/coding:free`، `auto/reasoning:pro` اور `auto/vision` شامل ہیں۔ اگر کوئی منسلک امیدوار مطابقت نہ رکھتا ہو تو درخواست HTTP 503 واپس کرتی ہے اور پول محدود رہتا ہے۔ [Auto-Combo guide](./docs/routing/AUTO-COMBO.md) · [Subscription-first routing](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### یا اپنا کومبو بنائیں: 22 روٹنگ حکمتِ عملیاں

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI، 22 میں سے 15 حکمتِ عملیوں کو قبول کرتا ہے۔ ڈیش بورڈ اور combos API تمام 22 حکمتِ عملیوں کو قبول کرتے ہیں۔

| Strategy            | Behavior                                                                                                                                                                                                                                                    |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16-factor Auto-Combo اسکورر کے ذریعے امیدواروں کی لائیو درجہ بندی کریں۔                                                                                                                                                                                     |
| `cache-optimized`   | اس اکاؤنٹ کو ترجیح دیں جس کے کیش میں پرامپٹ کا سابقہ موجود ہونے کا امکان ہو۔                                                                                                                                                                                |
| `context-optimized` | پہلے سب سے بڑی معلوم کانٹیکسٹ ونڈو آزمائیں۔                                                                                                                                                                                                                 |
| `context-relay`     | اپنی ترتیب برقرار رکھیں اور اکاؤنٹس تبدیل کرتے وقت گفتگو کا خلاصہ منتقل کریں۔                                                                                                                                                                               |
| `cost-optimized`    | کیٹلاگ میں موجود ان پٹ ٹوکن کی قیمت کے لحاظ سے ترتیب دیں، نامعلوم قیمتوں کو آخر میں رکھیں۔ حتمی درخواست کی لاگت مختلف ہو سکتی ہے۔                                                                                                                           |
| `expiry-first`      | ختم ہونے والے کوٹے کو پہلے استعمال کریں؛ ری سیٹ ہونے تک فی گھنٹہ سب سے زیادہ باقی ماندہ کوٹہ پہلے خرچ کریں۔                                                                                                                                                 |
| `fill-first`        | پہلے دستیاب ہدف پر اس وقت تک رہیں جب تک وہ ختم نہ ہو جائے یا ناکام نہ ہو، پھر اگلے ہدف کی طرف جائیں۔                                                                                                                                                        |
| `fusion`            | ایک پینل سے متوازی طور پر استفسار کریں اور ایک جج سے ایک جواب مرتب کروائیں۔                                                                                                                                                                                 |
| `headroom`          | 5 گھنٹے اور ہفتہ وار ونڈوز میں سب سے زیادہ خالی گنجائش کا انتخاب کریں۔                                                                                                                                                                                      |
| `jev`               | TypeSafe Jev آپ کی درجہ بند فہرست میں سے یہ منتخب کرتا ہے کہ کون سی اندراجات چلیں۔ ہر درخواست کے ساتھ ایک اقتباس بھیجنے اور معاوضہ شدہ TypeSafe کالز استعمال کرنے کے لیے `COMBO_JEV_STRATEGY_ENABLED` کو آن کریں۔ اسے آف رکھنے پر آپ کی ترتیب لاگو ہوتی ہے۔ |
| `least-used`        | اس کومبو میں ریکارڈ شدہ درخواستوں کی سب سے کم تعداد والے ہدف کا انتخاب کریں۔                                                                                                                                                                                |
| `lkgp`              | پہلے آخری کامیاب فراہم کنندہ کو آزمائیں، بصورتِ دیگر اپنی ترتیب برقرار رکھیں۔                                                                                                                                                                                |
| `p2c`               | دو اہداف کا نمونہ لیں اور کامیابی کی شرح اور تاخیر کی بنیاد پر انتخاب کریں۔                                                                                                                                                                                 |
| `pipeline`          | ہر مرحلے کے آؤٹ پٹ کو ترتیب کے مطابق اگلے ہدف میں منتقل کریں اور صرف حتمی جواب واپس کریں۔                                                                                                                                                                   |
| `priority`          | اہداف کو اپنی ترتیب میں آزمائیں۔ سیشن کی چپکاؤ اسے برقرار رکھتی ہے۔                                                                                                                                                                                         |
| `quota-weighted`    | ختم شدہ اکاؤنٹس کو چھوڑ دیں اور باقی ماندہ کوٹے اور زیرِ عمل لوڈ کی بنیاد پر انتخاب کریں۔                                                                                                                                                                    |
| `random`            | ہر درخواست کے لیے ترتیب کو خلط ملط کریں۔ وہی پہلا ہدف دوبارہ آ سکتا ہے۔                                                                                                                                                                                     |
| `reset-aware`       | سیشن اور ہفتہ وار ونڈوز میں باقی ماندہ کوٹے اور ری سیٹ ہونے تک کے وقت کو اسکور کریں۔                                                                                                                                                                        |
| `reset-window`      | اس اکاؤنٹ کو آزمائیں جس کی کوٹے کی ونڈو سب سے پہلے ری سیٹ ہونے والی ہو۔                                                                                                                                                                                     |
| `round-robin`       | ترتیب کے مطابق باری باری استعمال کریں، پہلے سے طے شدہ طور پر ہر ہدف کے لیے تین کامیابیاں۔                                                                                                                                                                   |
| `strict-random`     | خلط ملط کیے گئے ڈیک سے انتخاب کریں تاکہ تکرار سے پہلے ہر ہدف ایک بار آگے رہے۔                                                                                                                                                                               |
| `weighted`          | وزن کی بنیاد پر پہلے ہدف کا انتخاب کریں اور باقی کو متبادل کے طور پر رکھیں۔ تقسیم شماریاتی ہوتی ہے۔ سخت گردش کے لیے `round-robin` استعمال کریں۔                                                                                                             |

کوٹے کی حکمتِ عملیاں وہاں لائیو ڈیٹا استعمال کرتی ہیں جہاں فراہم کنندگان یہ ڈیٹا رپورٹ کرتے ہیں، جن میں 5 گھنٹے اور ہفتہ وار سبسکرپشن ونڈوز شامل ہیں۔ `fusion` اور `pipeline` ہر درخواست کے لیے متعدد اپ اسٹریم کالز کرتی ہیں۔

16-factor scorer کوٹے، صحت، لاگت، تاخیر، کام سے مطابقت، استحکام، درجے کی ترجیح، درجے کی وابستگی، تخصصی مطابقت، کانٹیکسٹ کی وابستگی، کیش کی وابستگی، سیشن کی دستیابی، ری سیٹ ونڈو کی وابستگی، کنکشن کی کثافت، معیار اور قابلِ اعتماد ہونے کو استعمال کرتا ہے۔ پروفائل کے لحاظ سے وزن مختلف ہوتے ہیں۔ کیش کی وابستگی، ری سیٹ ونڈو کی وابستگی اور قابلِ اعتماد ہونے کا وزن پہلے سے طے شدہ طور پر صفر ہے۔ [اسکورنگ کے عوامل](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="متحرک گرڈ جو دکھاتا ہے کہ تمام 22 عوامی OmniRoute کومبو روٹنگ حکمتِ عملیاں اہداف کا انتخاب، ترتیب یا سلسلہ بندی کیسے کرتی ہیں۔"/>

محفوظ شدہ کومبو میں `strategy: "auto"` کے ساتھ، `config.routerStrategy`، `rules`، `score`، `cost` (`eco`)، `latency` (`fast`)، `sla-aware` (`sla`)، `lkgp`، `nadir` یا `decision` منتخب کرتا ہے۔ [خودکار راؤٹر حکمتِ عملیاں](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="آٹھ خودکار راؤٹر حکمتِ عملیوں کو مثال کے انتخاب اور گروپ شدہ عرفی ناموں کے ساتھ دکھایا گیا ہے۔ جب ان کے فیصلہ کنندگان دستیاب نہ ہوں تو Nadir اور decision، rules پر واپس آ جاتے ہیں۔"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### مضبوطی پہلے سے شامل ہے: 3 آزاد پرتیں

ناکامیوں کو تین دائرۂ کار میں سنبھالا جاتا ہے، تاکہ ایک خراب ماڈل اس کے اکاؤنٹ کو بند نہ کرے، اور ایک خراب اکاؤنٹ اس کے فراہم کنندہ کو بند نہ کرے۔

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRoute کی مضبوطی: 3 آزاد، خود کو ٹھیک کرنے والی پرتیں، ہر ناکامی کے لیے درست پرت۔ پرت 1، فراہم کنندہ سرکٹ بریکر (پورا فراہم کنندہ): صرف 408/500/502/503/504 پر فعال ہوتا ہے، OAuth فراہم کنندگان کے لیے 8 ناکامیوں یا API-key فراہم کنندگان کے لیے 12 ناکامیوں کے بعد کھلتا ہے، 60s یا 30s بعد HALF-OPEN پروب میں ری سیٹ ہوتا ہے، اور بحالی سست روی سے ہوتی ہے؛ OPEN حالت میں کومبو اگلے فراہم کنندہ کو منتخب کرتا ہے۔ پرت 2، کنکشن کول ڈاؤن (ایک کلید یا اکاؤنٹ): بنیادی مدت OAuth کے لیے 5s یا API-key کے لیے 3s، anti-thundering-herd گارڈ کے ساتھ ایکسپونینشل بیک آف، کامیابی خرابی کی حالت صاف کر دیتی ہے؛ کول ڈاؤن میں موجود ایک کلید کو چھوڑ دیا جاتا ہے جبکہ ساتھی کلیدیں سروس جاری رکھتی ہیں۔ پرت 3، ماڈل لاک آؤٹ (ایک ماڈل): فی ماڈل 429، 404 یا رسائی سے انکار کی صورت میں صرف وہ ماڈل لاک ہوتا ہے، پوری کنکشن نہیں۔ آخری حالتیں (banned، expired، credits exhausted) آپریٹر کا انتظار کرتی ہیں؛ یہ کول ڈاؤن نہیں ہیں۔"/>

#### اگر پورا فراہم کنندہ بند ہو

**فراہم کنندہ سرکٹ بریکر** status 408، 500، 502، 503 یا 504 والی 8 (OAuth) یا 12 (API key) ناکامیوں کے بعد کھلتا ہے۔ کومبو اس فراہم کنندہ کے کھلے رہنے تک اسے چھوڑ دیتے ہیں۔ 60 s یا 30 s بعد ایک پروب درخواست فیصلہ کرتی ہے کہ آیا یہ بند ہو جائے۔

#### اگر ایک کلید یا اکاؤنٹ شرح کی حد سے متاثر ہو

**کنکشن کول ڈاؤن** صرف اس کنکشن کو عارضی طور پر روکتا ہے، جس میں 5 s (OAuth) یا 3 s (API key) سے شروع ہونے والا ایکسپونینشل بیک آف ہوتا ہے۔ اسی فراہم کنندہ کی دیگر کلیدیں سروس جاری رکھتی ہیں۔

#### اگر ایک ماڈل مسترد کر دیا جائے

**ماڈل لاک آؤٹ** فی ماڈل 429، 404 یا رسائی سے انکار کے بعد صرف اسی کنکشن پر اس ماڈل کو روک دیتا ہے۔ اسی کنکشن کے دیگر ماڈلز سروس جاری رکھتے ہیں۔

banned، expired اور out-of-credit کنکشن آخری حالتیں ہیں، کول ڈاؤن نہیں: انہیں درست کرنے کی ذمہ داری آپ کی ہے۔

<sub>[Auto-Combo انجن](docs/routing/AUTO-COMBO.md) · [مضبوطی کی رہنما دستاویز](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRoute کو ممتاز کیا بناتا ہے

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRoute کو ممتاز کرنے والی خصوصیات — 9router، OpenRouter، CLIProxyAPI اور LiteLLM کے مقابلے میں 13 صلاحیتوں کا تاریخ زدہ فیچر اسنیپ شاٹ۔ OmniRoute: 541 فراہم کنندگان، 140+ فراہم کنندگان جن کی مفت پیشکش موجود ہے، 22 روٹنگ حکمتِ عملیاں، 13-انجن ٹوکن کمپریشن، 129 ٹولز کے ساتھ بلٹ اِن MCP سرور، A2A ایجنٹ پروٹوکول، مستقل میموری، گارڈ ریلز، کلاؤڈ ایجنٹس، TLS فنگرپرنٹ اسٹیلتھ، Desktop/Termux/PWA اور 67 i18n UI لوکیلز۔ OmniRoute MIT لائسنس یافتہ اور خود میزبانی کے قابل ہے۔ حریفوں کی صلاحیتیں اور تعداد تبدیل ہو سکتی ہیں؛ منسلک طریقۂ کار دیکھیں۔"/>

<sub>📊 مکمل طریقۂ کار اور فی فیچر تفصیل بمقابلہ 9router، OpenRouter، CLIProxyAPI اور LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## ہمارے اوپن سورس دوستوں کی جانب سے تعاون

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — اوپن فرنٹیئر انٹیلی جنس · 2.8T پیرامیٹرز · 1M-ٹوکن سیاق"/>
  </a>
</p>

> **کیا آپ اوپن سورس دوست کے طور پر شامل ہونا چاہتے ہیں؟** یہ وہ کمپنیاں ہیں جو اوپن سورس کی پشت پناہی کرتی ہیں اور OmniRoute کو رواں رکھنے میں مدد دیتی ہیں — اور ہم عوامی طور پر بتاتے ہیں کہ ان کی دی ہوئی ہر رقم کہاں خرچ ہوتی ہے۔ رابطہ کریں: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="بانی اوپن سورس دوست"/>
    </td>
    <td>
      ہمارے بانی اوپن سورس دوست <b>Kimi (Moonshot AI)</b> کا اس منصوبے کی پشت پناہی کرنے پر شکریہ! Kimi وہ AI لیب ہے جو اوپن ویٹ K2 اور K3 ماڈل فیملیز کے پیچھے ہے — <b>Kimi K3</b> بند ماڈلز کی قیمتوں کے ایک حصے میں 1M-ٹوکن سیاقی ونڈو، مقامی وژن اور فرنٹیئر سطح کی کوڈنگ فراہم کرتا ہے، اور Claude Code، Codex اور OmniRoute کی فراہم کردہ ہر کوڈنگ ٹول کے ساتھ فوراً کام کرتا ہے۔
      <br/><br/>
      <b>Kimi کی معاونت سے کیا ممکن ہوتا ہے:</b> Kimi کے API کریڈٹس OmniRoute کی AI سے توثیق شدہ ریلیز پائپ لائن کو طاقت دیتے ہیں — <i>merge validation powered by Kimi K3</i> مرحلہ، جو ہر pull request کے جاری ہونے سے پہلے اس کا جائزہ لیتا ہے — نیز روزمرہ فیچر ڈیولپمنٹ کو بھی۔ Kimi کی فرسٹ کلاس معاونت دونوں راستوں پر دستیاب ہے: براہِ راست <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) اور <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code کوڈنگ پلان</a> (OAuth اور API key)۔ OmniRoute، Kimi کے معاونتی پروگرام میں شامل ہونے والا پہلا برازیلی اوپن سورس منصوبہ بھی ہے۔ <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>15% اضافی کریڈٹس کے ساتھ Kimi API key حاصل کریں →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="اوپن سورس دوست"/>
    </td>
    <td>
      ہمارے OmniRoute اوپن سورس دوست <b>Cheaper Inference</b> کا اس منصوبے کی پشت پناہی کرنے پر شکریہ! Cheaper Inference لاگت کے لحاظ سے درجہ بند ایک گیٹ وے ہے جو 42 فرنٹیئر ماڈلز — Claude، GPT-5.x، Gemini، Kimi K3، GLM، DeepSeek، Grok اور MiniMax — کو ایک OpenAI-compatible endpoint کے پیچھے دوبارہ فروخت کرتا ہے، اور ہر درخواست کو اس اہل فراہم کنندہ کی جانب بھیجتا ہے جو سب سے کم قیمت پیش کرتا ہو، جبکہ ماڈل بنانے والے کی فہرست شدہ قیمت سے کبھی زیادہ وصول نہیں کرتا۔
      <br/><br/>
      <b>OmniRoute میں فرسٹ کلاس معاونت:</b> Chat Completions، مقامی <code>/v1/responses</code> endpoint، وژن، tool calling اور 3 تصویری ماڈلز (<code>grok-imagine</code>، <code>nano-banana-pro</code>، <code>nano-banana-2</code>، جنہیں <code>cheaperinference/&lt;model&gt;</code> کے طور پر استعمال کیا جا سکتا ہے)۔ <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API key حاصل کریں →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code> سے نشان زد لنکس پارٹنر لنکس ہیں۔ یہ آپ کے لیے بغیر کسی اضافی لاگت کے منصوبے کے لیے فنڈ فراہم کرتے ہیں۔</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Affiliate پروموز</b> — ان فراہم کنندگان کی جانب سے مفت سائن اپ کوپن جو ہماری اسپانسرشپ نہیں کرتے (کھولنے کے لیے کلک کریں)</sub></summary>

<sub><i>یہ حصہ صرف referral/coupon codes کے لیے ہے۔ اسپانسر شدہ شراکت داریاں اوپر موجود <b>🤝 ہمارے اوپن سورس دوستوں کی جانب سے تعاون</b> میں درج ہیں۔ OmniRoute کی یہاں درج فراہم کنندگان کے ساتھ کوئی اسپانسرشپ یا شراکت داری نہیں ہے — یہ عوامی کوپن ہیں جنہیں کوئی بھی استعمال کر سکتا ہے۔</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Referral link (official site: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>روزانہ $25 چیک اِن کریڈٹ</b>، اور invite code کے ساتھ سائن اپ کرنے والوں کو مزید $50 ملتے ہیں (2026-11-28 کو جانچا گیا؛ مفت سرور، زیادہ latency کی توقع رکھیں — پروڈکشن کے بجائے ٹیسٹنگ کے لیے بہترین)۔ OmniRoute میں <b>v3.8.50</b> سے فرسٹ کلاس معاونت: Chat Completions، Anthropic-compatible wire format اور OpenAI-compatible path۔ اس کی عوامی ماڈل فہرست میں فی الحال <code>gpt-6.1-sol</code> اور <code>gpt-5.6-sol</code> دکھائے جاتے ہیں۔ <b><a href="https://agentrouter.org/register?aff=70LM">سائن اپ کریں →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Affiliate link — OmniRoute کی اس فراہم کنندہ کے ساتھ کوئی اسپانسرشپ یا شراکت داری نہیں ہے۔</i></sub>
    </td>
  </tr>
</table>

<sub>کیا آپ کسی ایسے اور فراہم کنندہ کو جانتے ہیں جو OmniRoute صارفین کے لیے فائدہ مند فیاض مفت سائن اپ کوپن دیتا ہو؟ ایک issue کھولیں اور ہم اسے یہاں شامل کر دیں گے۔</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## OmniRoute کی معاونت کریں

OmniRoute MIT لائسنس یافتہ ہے اور عوامی طور پر برقرار رکھا جاتا ہے۔ اگر یہ آپ کا وقت یا پیسہ بچاتا ہے، تو اسے آزاد رکھنے میں مدد دینے کے یہ طریقے ہیں۔ اسپانسرشپ روٹنگ پر کبھی اثر انداز نہیں ہوتی: یہ مرئیت خریدتی ہے، درجہ بندی نہیں۔

<table>
  <tr><th align="left">طریقہ</th><th align="left">کس کے لیے موزوں</th><th align="left">لنک</th></tr>
  <tr><td nowrap><b>ریپو کو اسٹار دیں</b></td><td>مفت، اور اس سے مرئیت میں مدد ملتی ہے</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute کو اسٹار دیں</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>ایک بار یا ماہانہ۔ ذاتی اکاؤنٹس سے ہونے والی اسپانسرشپس پر پلیٹ فارم فیس نہیں</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>فوری ایک بار کی عطیہ رقم، عطیہ دہندہ کے لیے سائن اپ کی ضرورت نہیں</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>چھوٹا، غیر رسمی اظہارِ تشکر</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>بار بار ہونے والی معاونت، غیر منافع بخش ادارے کے زیر انتظام</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>کمپنیاں، انوائسز</sub></td><td>جلد کھل رہا ہے: کلیکٹو مالی میزبان کی منظوری کا منتظر ہے اور فی الحال تعاون قبول نہیں کرتا</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (برازیل)</td><td>فوری، کوئی فیس نہیں</td><td>کلید اور QR نیچے</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC، ETH، USDT-TRC20، USDC-Solana (Monero جلد آ رہا ہے)</td><td>پتے نیچے</td></tr>
</table>

### کمپنی کے طور پر اسپانسرشپ

کمپنیاں آج ہی GitHub Sponsors کے ذریعے GitHub تنظیمی اکاؤنٹ سے اسپانسر کر سکتی ہیں، جو تنظیموں کے لیے انوائس شدہ بلنگ فراہم کرتا ہے۔ [Open Collective صفحہ](https://opencollective.com/omniroute) ان کمپنیوں کے لیے تیار ہے جنہیں انوائسز اور عوامی حسابات درکار ہیں، لیکن یہ صرف مالی میزبان کی منظوری کے بعد کھلے گا۔ ٹیکس سے متعلق سلوک اس میزبان اور آپ کے ملک پر منحصر ہوگا۔ OmniRoute یہ وعدہ نہیں کرتا کہ کوئی تعاون ٹیکس میں قابلِ کٹوتی ہوگا۔

### PIX (برازیل)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR code"/>

کلید (بے ترتیب): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">سکہ</th><th align="left">نیٹ ورک</th><th align="left"><img width="2000" height="0" alt=""> پتہ</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>پتہ جلد دستیاب ہوگا</td></tr>
</table>

> [!IMPORTANT]
> ہر سکے کو صرف دکھائے گئے نیٹ ورک پر بھیجیں۔ غلط نیٹ ورک پر کی گئی منتقلی سے رقم ضائع ہو سکتی ہے۔

کوئی بگ ملا یا رائے ہے؟ [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions) کھولیں۔

<br/>

<p><strong>ڈیولپر کے نوٹس:</strong> پروجیکٹ ڈیولپر کی سہولت کے لیے npm install/postinstall کے دوران مقامی <code>.env</code> فائل بنا سکتا ہے۔ اس فائل کو دانستہ طور پر <code>.gitignore</code> کے ذریعے نظرانداز کیا جاتا ہے اور اسے کبھی commit نہیں کیا جانا چاہیے۔ اگر یہ غلطی سے commit ہو جائے تو افشا شدہ رازوں کو تبدیل کریں اور فائل کو تاریخ سے ہٹا دیں۔ مقامی ماحول کی فائلوں اور رازوں کے انتظام سے متعلق رہنمائی کے لیے <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> دیکھیں۔</p>

## OmniRoute Radar

Radar ریلیزز کے درمیان دستخط شدہ مفت درجۂ خدمت کے کیٹلاگ کو تازہ رکھتا ہے۔ لائیو Radar کیٹلاگ اور offers club مفت ہیں۔ اس کے بدلے میں، ہم GitHub پر اسٹار دینے کی درخواست کرتے ہیں۔ ہم وقت سازی اختیاری ہے۔ فعال ہونے کے بعد، OmniRoute دستخط شدہ فیڈز ڈاؤن لوڈ کرتا ہے اور فیڈ سروس کو آپ کا IP پتہ نظر آتا ہے۔ OmniRoute آپ کا GitHub ٹوکن آپ کے اسٹار کی تصدیق کے لیے ایک بار بھیجتا ہے، پھر ہر ہم وقت سازی پر آپ کی GitHub صارف ID اور لاگ اِن کے ساتھ ایک پاس بھیجتا ہے۔ کسی پروموشن پر ووٹ دینے سے ایک بے ترتیب installation ID بھیجی جاتی ہے۔ Radar کو کبھی بھی prompts، responses، model traffic، provider credentials یا provider configuration موصول نہیں ہوتیں ([Radar کو کیا موصول ہوتا ہے](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise))۔

اوپر دیے گئے اعداد و شمار اس ریلیز کے ساتھ فراہم کیے گئے کیٹلاگ سے لیے گئے ہیں۔ Radar ریلیزز کے درمیان زیادہ تازہ ڈیٹا دکھا سکتا ہے۔ ہر ہفتے نئی مفت پیشکشیں اور پروموشنز شامل کی جاتی ہیں۔ Radar پر اصل تعداد کو بڑھتے ہوئے دیکھیں۔

**[Radar صفحہ کھولیں →](https://radar.omniroute.online/)** · **[Radar کیسے کام کرتا ہے →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## کیا نیا ہے

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

تازہ ترین ریلیز۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)۔

- **بجٹ کے قواعد۔** API-key گروپس پر فی فرد خرچ کی حد مقرر کریں، مشترکہ پولز اور ذاتی اووررائڈز کے ساتھ۔ جب تک آپ کوئی قاعدہ نہیں بناتے، کچھ بھی تبدیل نہیں ہوتا۔ [بجٹ کے قواعد](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6 ماڈلز۔** Claude Opus 5.6 اور Claude Sonnet 5.6، Anthropic، Claude Code، Amazon Bedrock اور Vertex AI پر دستیاب ہیں۔ ڈیفالٹ ماڈلز وہی رہتے ہیں۔ [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **مستقل استدلال۔** Codex app-server اور OpenAI API-key کنکشنز کے لیے `/v1/responses` پر Persistent موڈ فعال کریں، تاکہ ایک درخواست 24 گھنٹے تک استدلال جاری رکھ سکے۔ اس ورژن میں streaming استعمال کریں۔ [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi۔** CLI سے `omp` کو سیٹ اپ اور لانچ کریں، اور ڈیش بورڈ میں اس کے ہر کردار کے لیے ایک ماڈل منتخب کریں۔ [CLI انٹیگریشنز](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **تلاش اور OCR۔** DeepSeek Search اور Fetch APIs استعمال کریں، یا دستاویزات OCR.space، LlamaParse، Datalab، Unstructured اور Nutrient کو بھیجیں۔ [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **اسپیچ اور مقامی ماڈلز۔** Text-to-speech میں Azure AI Speech، Vercel AI Gateway اور مقامی Ollama شامل ہو گئے ہیں۔ Jan، KoboldCpp، GPT4All، SGLang اور TabbyAPI مقامی چیٹ رن ٹائمز کے طور پر شامل ہو گئے ہیں۔ [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **آپریشنز۔** ایک webhook اس اکاؤنٹ کا نام بتاتا ہے جس کی authentication ناکام ہوئی۔ جب سرور کے وسائل کم ہوں، تو background requests کو interactive requests سے پہلے ہی مسترد کر دیا جاتا ہے۔ [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

کوڈنگ ٹولز کے لیے `omniroute launch`، فی API key لاگت اور ٹوکن کی حدود، اختیاری passkey سائن اِن، key holders کے لیے اختیاری quota صفحہ، وقت پر مبنی combo schedules اور ایسا Radar جسے اب supporter key کی ضرورت نہیں۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)۔

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Auto combos کے لیے اکاؤنٹ کی ترجیحات، `expiry-first` اور `jev` حکمتِ عملیاں، endpoint کے لحاظ سے combos، قابلِ استعمال API key policies اور ChatGPT یا Microsoft 365 Copilot کے ذریعے سائن اِن۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)۔

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

نئے سرے سے تیار کردہ ڈیش بورڈ، ٹیم کے لاگت مراکز، API رسائی کے لیے Entra ID، ڈیش بورڈ سائن اِن کے لیے دو مرحلہ تصدیق، اور Kubernetes manifests۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)۔

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless mode، model discovery filters، فی key model pinning، Nadir router، اور LLMLingua compression sidecar۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)۔

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Subscription-first routing، `quota-weighted` حکمتِ عملی، orchestration dashboard، وسیع تر زبانوں کی معاونت، اور OpenCode v2 plugin۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)۔

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge، اختیاری Radar catalog، OmniConductor fleet delegation، اور ڈیسک ٹاپ ایپ کو چلتے ہوئے سرور سے منسلک کرنے کی معاونت۔ [ریلیز نوٹس](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)۔

تمام تبدیلیوں کے لیے [CHANGELOG.md](CHANGELOG.md) اور منصوبہ بند کام کے لیے [ROADMAP.md](../../../ROADMAP.md) دیکھیں۔

<br/>

<a id="compatible-clis--coding-agents"></a>

## مطابقت رکھنے والے CLIs اور کوڈنگ ایجنٹس

ڈیش بورڈ کیٹلاگ میں **39 انٹیگریشنز** (28 کوڈنگ ٹولز اور 11 ایجنٹس) شامل ہیں۔ CLI manifest میں Gemini CLI بھی شامل ہے، جو `omniroute run` کے ساتھ شروع ہوتا ہے، اور چار ایسے ٹولز بھی شامل ہیں جنہیں یہ صرف شناخت کر سکتا ہے۔ ان سب میں سے **8** `omniroute run` کے ساتھ شروع ہوتے ہیں، **12** کو `omniroute configure` کے ذریعے ترتیب دیا جا سکتا ہے، اور **16** کے لیے مخصوص `setup-*` کمانڈ موجود ہے۔ اپنی ضرورت کے مطابق راستہ منتخب کریں۔

### اگر آپ کسی ٹول کو ایک کمانڈ میں شروع کرنا چاہتے ہیں

`omniroute run` ٹول کو اس کے ماحول میں OmniRoute کا URL اور کلید دے کر شروع کرتا ہے۔ ڈسک پر کچھ بھی نہیں لکھا جاتا۔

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

# یا فراہم کنندہ اور ماڈل کو باہمی طور پر منتخب کریں اور ٹول کی اپنی config لکھیں:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

ہر کمانڈ فعال ریموٹ سیاق و سباق (`omniroute connect <host>`) کا احترام کرتی ہے۔ `--dry-run` کچھ بھی چلائے بغیر عین env اور args دکھاتا ہے، اور `--api-key-env NAME` کلید کو آپ کی شیل ہسٹری سے باہر رکھتا ہے۔ Qwen Code، Gemini CLI اور Oh My Pi ایک عارضی ہوم میں چلتے ہیں جسے باہر نکلنے پر حذف کر دیا جاتا ہے۔ WhyCodes اپنا provider صرف `config.toml` سے پڑھتا ہے، اس لیے `run whycodes` سے پہلے ایک بار `setup-whycodes` چلائیں۔ → [CLI انٹیگریشنز](docs/guides/CLI-INTEGRATIONS.md)

### اگر آپ چاہتے ہیں کہ OmniRoute ٹول کی config لکھے

`omniroute configure <tool>` آپ کو provider اور model منتخب کرنے دیتا ہے، پھر ٹول کی اپنی config file لکھتا ہے۔ تمام آٹھ launch targets اس کی معاونت کرتے ہیں، نیز ذیل کے چار ٹولز بھی۔ مزید چار ٹولز کے لیے اس کے بجائے مخصوص `setup-*` کمانڈ موجود ہے۔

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

| <img width="2000" height="0" alt=""> ٹول                                                     | کمانڈ                          | یہ کیا لکھتا ہے                                |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                        |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                           |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                        |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                          |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json               |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                              |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                    |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                        |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                 |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                        |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                  |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive auth profile                             |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | کچھ نہیں؛ Cursor کی ترتیبات کے مراحل دکھاتا ہے |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo امپورٹ JSON اور autoImport پوائنٹر         |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                     |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                              |

### اگر آپ کا ٹول صرف بنیادی URL لیتا ہے

ان کیٹلاگ اندراجات کے لیے ڈیش بورڈ میں فی ٹول رہنما موجود ہے۔ ٹول کا OpenAI- یا Anthropic-مطابق بنیادی URL `http://localhost:20128/v1` پر سیٹ کریں اور OmniRoute API key استعمال کریں۔ ان میں سے تین (Factory Droid، Cursor Agent CLI اور Warp AI) حسبِ ضرورت بنیادی URL کو صرف جزوی طور پر سپورٹ کرتے ہیں۔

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
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="حسبِ ضرورت CLI"/><br/><sub><b>حسبِ ضرورت CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### اگر آپ کے ٹول میں base URL کی ترتیب موجود نہیں، یا اسے صرف دریافت کیا جاتا ہے

یہ ٹولز حسبِ ضرورت base URL قبول نہیں کرتے۔ ZCode اپنے مقامی app server کے ذریعے، Antigravity اور Kiro، OmniRoute کے MITM targets کے ذریعے جڑتے ہیں، جبکہ Hermes کے لیے صرف رہنما اندراج موجود ہے (base-URL کی ترتیب کے لیے Hermes Agent استعمال کریں)۔ Amp، Devin CLI، Qoder CLI اور Windsurf آپ کی مشین پر دریافت ہو جاتے ہیں، لیکن catalog میں شامل نہیں ہیں۔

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

### کام کرتے ہوئے بھی رپورٹ کیے گئے

deyin.ai اور Zoo Code کیٹلاگ یا CLI manifest میں شامل نہیں ہیں۔ انہیں عمومی OpenAI-compatible clients کے طور پر تشکیل دیں۔

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>سرمئی متن والے ٹائلز ان ٹولز کی نشان دہی کرتے ہیں جن کا آئیکن اس repository میں محفوظ نہیں ہے؛ یہ صرف placeholders ہیں، پروجیکٹس کے logos نہیں۔ ہر ٹول کی ترتیب کے لیے → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode packages: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1، `omniroute setup opencode` کے ذریعے انسٹال ہوتا ہے) اور [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2)۔ پرانا `@omniroute/opencode-provider` deprecated ہے۔</sub>

<a id="ai-providers"></a>

## 541 AI فراہم کنندگان، 78 کو مفت رسائی حاصل ہے

ہر عدد کسی مختلف چیز کو شمار کرتا ہے۔ ان میں سے کسی کو دوسرے میں شامل نہیں کیا گیا۔

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="ہر عدد کیا شمار کرتا ہے۔ 541 رجسٹرڈ فراہم کنندگان۔ 140+ کو مفت پیشکش کے ساتھ نشان زد کیا گیا ہے۔ 78 کو مفت رسائی حاصل ہے: 75 کو API key کے ساتھ، 1 کو key کے بغیر، 2 کو tool account کے ذریعے، اور 0 کو web chat کے ذریعے۔ مفت رسائی والی 369 catalog rows، 311 منفرد مفت models، 40 recurring یا keyless providers، اور شائع شدہ quota والے 34 pools۔ ہر catalog row کو شامل کرتے ہوئے، ختم شدہ پیشکشوں سمیت، ماہانہ تقریباً ~11.8B مفت tokens؛ ہر مشترکہ quota کو صرف ایک بار شمار کرتے ہوئے ماہانہ تقریباً ~135M۔"/>

<sub>Chat catalog: 255 providers کی static model lists، 3,335 provider/model pairs، 1,614 منفرد raw model IDs۔</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### ہر بڑا lab — ایک endpoint کے ذریعے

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

<sub>541 رجسٹرڈ providers میں سے 18 دکھائے گئے ہیں۔ ان سب کو [Provider Reference](docs/reference/PROVIDER_REFERENCE.md) میں دیکھیں۔</sub>

</div>

<a id="free-every-day-or-month"></a>

### ہر روز یا ماہانہ مفت

یہ providers recurring یا keyless مفت رسائی فراہم کرتے ہیں۔

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>بار بار<br/>Kilo Auto Free، Tencent Hy3<br/>12 مفت ماڈلز، ٹوکن کی کوئی شائع شدہ حد نہیں</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>بار بار<br/>GPT-OSS 120B، Nemotron 3 Nano 30B<br/>تقریباً 200 درخواستیں/دن</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>بار بار<br/>GLM-4.7-Flash، GLM-4.5-Flash<br/>ٹوکن کی کوئی شائع شدہ حد نہیں</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>بار بار<br/>ERNIE 4.0 8K<br/>ٹوکن کی کوئی شائع شدہ حد نہیں</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>کلید کے بغیر<br/>24 ماڈلز، کلید کی ضرورت نہیں<br/>گمنام رسائی بہترین کوشش کی بنیاد پر ہے</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>روزانہ<br/>9 ماڈلز<br/>10K Neurons/دن</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>بار بار<br/>Gemma 4 31B، Nemotron 3.5 Super<br/>تقریباً 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>روزانہ<br/><code>:free</code> ماڈلز<br/>ایک بار $10 جمع کرنے سے حد بڑھ کر 1,000 درخواستیں/دن ہو جاتی ہے</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>بار بار<br/>Gemini 2.5 Flash، Gemini 3 Flash Preview<br/>شرح کی حد کے ساتھ، ٹوکن کی کوئی شائع شدہ حد نہیں</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>روزانہ<br/>GPT-OSS 120B، GPT-OSS 20B<br/>ہر ماڈل کے لیے روزانہ کی حد</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>ماہانہ<br/>Command A خاندان<br/>تقریباً 800K ٹوکن/ماہ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>ماہانہ<br/>morph-v3-large، morph-v3-fast<br/>200 درخواستیں/ماہ</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### آزمائشی اور سائن اپ کریڈٹس

یہ آزمائشی سہولیات اور سائن اپ کریڈٹس ایک بار کی پیشکشیں ہیں جو ختم ہو جاتی ہیں یا میعاد پوری کر لیتی ہیں۔

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7، GPT-OSS 120B<br/>ایک بار کا $5 کریڈٹ، 30 دن تک مؤثر۔ کارڈ درکار ہے۔</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview، Kimi-K3<br/>9 ماڈلز پر سائن اپ کریڈٹس</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlow کی فہرست میں شامل $0 ماڈلز<br/>$1 کریڈٹ، نیز شناخت کی تصدیق کے بعد $0 ماڈلز</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro، V4 Flash<br/>سائن اپ پر 5M ٹوکن، کارڈ کی ضرورت نہیں</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4، GLM 5.1<br/>$1 ابتدائی کریڈٹ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B، DeepSeek R1<br/>$1–5 آزمائشی کریڈٹ</sub></td>
  </tr>
</table>

فراہم کنندگان کی حدود اور اہلیت تبدیل ہو سکتی ہیں؛ کسی کوٹے پر انحصار کرنے سے پہلے فراہم کنندہ کو چیک کریں۔ مکمل کیٹلاگ → [فراہم کنندگان کا حوالہ](docs/reference/PROVIDER_REFERENCE.md) · حدود، پولز اور بجٹ کا حساب → [مفت درجات](docs/reference/FREE_TIERS.md) · براہِ راست استعمال → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute کہاں چلتا ہے

> ایک سرور، کئی جگہیں: عالمی npm انسٹالیشن، کنٹینر، ڈیسک ٹاپ ایپ، macOS مینو بار یا Android فون۔ پھر کلائنٹس براؤزر، VS Code یا OpenCode سے اس سے جڑتے ہیں۔

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="ہر ماہ npm ڈاؤن لوڈز"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute اور cheaperinference/omniroute کے مشترکہ Docker پلز"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub ریلیز اثاثہ ڈاؤن لوڈز"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX پر OmniCopilot ورژن"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG ڈاؤن لوڈز"/></a>
</p>

### سرور چلائیں

<table>
  <tr><th align="left">پلیٹ فارم</th><th align="left">انسٹال کریں</th><th align="left">نوٹس</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows، macOS اور Linux۔ Node.js <code>&gt;=22.22.2 &lt;23</code> یا <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> اور <code>linux/arm64</code>۔ سابقہ امیجز اور <code>next</code> چینل <code>diegosouzapw/omniroute</code> پر برقرار رہتے ہیں</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> یا Quadlet</td><td align="left">تیار شدہ یونٹس <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> میں موجود ہیں</td></tr>
  <tr><td align="left" nowrap><b>ہیڈ لیس سرور / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">صرف API، ڈیش بورڈ بند۔ مضبوط Compose بنڈل <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> میں موجود ہے</td></tr>
  <tr><td align="left" nowrap><b>ڈیسک ٹاپ ایپ (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">ریلیزز سے ڈاؤن لوڈ کریں</a></td><td align="left">Windows <code>.exe</code>، macOS <code>.dmg</code> (Intel اور Apple Silicon)، Linux <code>.AppImage</code> اور <code>.deb</code> (x64 اور arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLI سے سسٹم ٹرے</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS، Windows اور گرافیکل Linux۔ ٹرے مینو ڈیش بورڈ اور لاگز کھولتا ہے، خودکار آغاز کو ٹوگل کرتا ہے اور سرور روکتا ہے</td></tr>
  <tr><td align="left" nowrap><b>macOS مینو بار (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">کمیونٹی ایپ۔ سرور کی نگرانی اور خودکار اپ ڈیٹ کرتی ہے۔ Apple Silicon، macOS 13+۔ <a href="#omniroutetray">تفصیلات ذیل میں</a></td></tr>
  <tr><td align="left" nowrap><b>Linux ٹرے (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">اس کی repository سے انسٹال کریں</a></td><td align="left">کمیونٹی ایپ۔ KDE Plasma 6 widget، نیز GNOME، XFCE اور tiling window managers کے لیے Qt tray۔ سرور کی نگرانی کرتی ہے اور quotas اور logs دکھاتی ہے۔ اس کے مصنف نے KDE Plasma 6 پر تجربہ کیا ہے</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">روٹ کی ضرورت نہیں۔ مقامی ماڈیولز کے لیے Node 22.x یا 24.x+ اور بلڈ ٹولز درکار ہیں۔ اسے چلتا رکھنے کے لیے بیٹری کی اصلاح غیر فعال کریں</td></tr>
  <tr><td align="left" nowrap><b>سورس سے</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">اس میں تبدیلیاں کریں اور تعاون دیں</td></tr>
</table>

> [!NOTE]
> **Node.js معاون رن ٹائم ہے۔** بہترین کوشش پر مبنی مطابقت کا راستہ `bun install -g omniroute` کو `bun:sqlite` پر شروع ہونے دیتا ہے، تاہم اسی سطح کی معاونت کی ضمانت نہیں دیتا۔

### چلتے ہوئے سرور سے جڑیں

<table>
  <tr><th align="left">کلائنٹ</th><th align="left">طریقہ</th><th align="left">نوٹس</th></tr>
  <tr><td align="left" nowrap><b>براؤزر / PWA</b></td><td align="left" nowrap>ڈیش بورڈ کھولیں → "ہوم اسکرین پر شامل کریں" / "ایپ انسٹال کریں"</td><td align="left">Android، iOS اور ڈیسک ٹاپ Chrome/Edge۔ فل اسکرین چلتا ہے اور جامد اثاثے کیش کرتا ہے؛ روٹنگ کے لیے سرور کا قابل رسائی رہنا ضروری ہے</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> ایکسٹینشن انسٹال کریں</td><td align="left">OmniRoute ماڈلز مقامی Copilot Chat سلیکٹر میں دستیاب ہوتے ہیں۔ <a href="#omnicopilot">تفصیلات ذیل میں</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> یا <code>@omniroute/opencode-provider</code></td><td align="left">آپ کے گیٹ وے کے لیے OpenCode فراہم کنندہ کی تشکیل لکھتا ہے</td></tr>
</table>

### تقسیم کا خلاصہ

2026-12-23 کو جمع کیا گیا۔

| پیمانہ                                |      تعداد | دائرۂ کار                                                                                        |
| ------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------ |
| npm ڈاؤن لوڈز، گزشتہ 30 دن            |   249,000+ | `omniroute`، جمع کرنے کی تاریخ سے پہلے کے 30 دن                                                  |
| Docker پلز، دونوں امیجز               | 2,688,000+ | `diegosouzapw/omniroute` اور `cheaperinference/omniroute`، فروری 2026 سے                         |
| تمام GitHub ریلیز اثاثوں کے ڈاؤن لوڈز |   775,000+ | انسٹالرز کے علاوہ اپ ڈیٹ مینی فیسٹس، سورس آرکائیوز، SBOMs اور اختیاری پیکجز                      |
| Discord ممبران                        |      2,578 | پروجیکٹ کے Discord server کے ممبران                                                              |
| Telegram ممبران                       |      2,414 | پروجیکٹ کے Telegram group کے ممبران                                                              |
| WhatsApp followers                    |        379 | پروجیکٹ کے WhatsApp channel کے followers                                                         |
| پہلی اشاعت سے npm ڈاؤن لوڈز           | 1,450,000+ | `omniroute`، 14 فروری – 15 نومبر 2026                                                            |
| Docker پلز، تاریخی امیج               |  2,167,893 | `diegosouzapw/omniroute`، فروری – 29 نومبر 2026                                                  |
| Docker پلز، تنظیمی امیج               |      7,906 | `cheaperinference/omniroute`، آفیشل امیج، 16 – 29 نومبر 2026                                     |
| ڈیسک ٹاپ انسٹالر ڈاؤن لوڈز            |   201,000+ | `.exe`، `.dmg`، `.AppImage` یا `.deb` پر ختم ہونے والے ریلیز اثاثے، 283 ریلیزز، 16 نومبر 2026 تک |
| OmniCopilot، VS Code Marketplace      |    54,400+ | Marketplace کا `install` شماریہ، 2 دسمبر 2026 تک                                                 |
| OmniCopilot، Open VSX                 |    23,800+ | Open VSX کا `downloadCount`، 2 دسمبر 2026 تک                                                     |
| OmniRouteTray DMG ڈاؤن لوڈز           |     1,600+ | `zoispag/omniroute-tray` کی تمام ریلیزز، 16 نومبر 2026 تک                                        |

<sub>کلیکٹر روزانہ پہلی چھ قطاروں کو اپ ڈیٹ کرتا ہے، جبکہ باقی ہر قطار ایک دستی سروے ہے جس کی تاریخ اس کے Scope cell میں درج ہے۔ Downloads، installs اور pulls منفرد صارفین کی تعداد نہیں ہیں، اور ممبران اور followers کو ہر channel کے حساب سے شمار کیا جاتا ہے۔ ہر قطار اپنا الگ scope رکھتی ہے، اس لیے قطاروں کو باہم جمع نہیں کیا جاتا۔ ذرائع: npm downloads API، Docker Hub API، GitHub Releases API، Discord، Telegram اور WhatsApp کے member counts، Visual Studio Marketplace gallery API، Open VSX API۔ اوپر موجود badges براہِ راست اپ ڈیٹ ہوتے ہیں۔</sub>

<sub>رہنما کتابچے: [Docker](docs/guides/DOCKER_GUIDE.md) · [ہیڈ لیس موڈ](../../guides/HEADLESS.md) · [ڈیسک ٹاپ](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [مینو بار ٹرے](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code کے مقامی Copilot Chat کے اندر OmniRoute

> کوئی نیا سائڈبار اور کوئی نیا چیٹ UI نہیں۔ OmniRoute کے فراہم کردہ ہر چیٹ ماڈل کو **Copilot Chat کے اسی ماڈل پکر میں دکھایا جائے گا جسے آپ پہلے ہی استعمال کرتے ہیں**، اور Copilot کا ایجنٹ موڈ، ٹول کالنگ، MCP سرورز اور حسبِ ضرورت ہدایات آپ کے منتخب کردہ ماڈل پر کام کرتے رہیں گے۔

**OmniCopilot** انسٹال کریں، اپنا OmniRoute سرور شروع کریں (ایکسٹینشن کا ڈیفالٹ `http://localhost:20128` ہے)، پھر Copilot Chat → ماڈل پکر → **Manage Models…** → **OmniRoute** کھولیں اور مطلوبہ ماڈلز کو منتخب کریں۔ ایڈیٹر میں آپ **Extensions** ویو بھی کھول سکتے ہیں، **"OmniRoute"** تلاش کر سکتے ہیں اور **Install** پر کلک کر سکتے ہیں۔

<table>
  <tr><th align="left">اسٹور</th><th align="left">انسٹال</th><th align="left">ایڈیٹرز</th><th align="right">اسنیپ شاٹ، 2 دسمبر 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stable اور Insiders</td><td align="right">54,400+ انسٹالز</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor، Windsurf، VSCodium، Theia، code-server، Gitpod، Antigravity، Kiro</td><td align="right">23,800+ ڈاؤن لوڈز</td></tr>
</table>

<sub>دونوں stores پر موجودہ release: <b>1.5.5</b> (13 December 2026 کو شائع ہوا)۔ Marketplace installs اور Open VSX downloads مختلف metrics ہیں اور انہیں باہم جمع نہیں کیا جاتا۔ کسی fork کو models کے ظاہر ہونے کے لیے VS Code کی chat-provider API نافذ کرنا ہوگی۔</sub>

<table>
  <tr><th align="left">صلاحیت</th><th align="left">آپ کو کیا ملتا ہے</th></tr>
  <tr><td align="left" nowrap><b>ایجنٹ موڈ اور ٹول کالنگ</b></td><td align="left">VS Code کے مقامی language-model provider API پر چلتا ہے، اس لیے Copilot کا ایجنٹ موڈ، ٹولز، MCP سرورز اور ہدایات بغیر کسی تبدیلی کے کام کرتے ہیں۔ 64 حروف سے زیادہ طویل MCP ٹول نام wire پر مختصر کیے جاتے ہیں اور پھر بحال کر دیے جاتے ہیں</td></tr>
  <tr><td align="left" nowrap><b>ویژن</b></td><td align="left">OmniRoute کیٹلاگ میں vision-capable کے طور پر نشان زد ماڈلز چیٹ میں تصویری منسلقات قبول کرتے ہیں</td></tr>
  <tr><td align="left" nowrap><b>اسٹریمنگ ریزننگ</b></td><td align="left">Thinking ماڈلز جواب stream ہونے کے دوران اس کے اوپر اپنی reasoning دکھاتے ہیں۔ VS Code 1.120+ پر، <b>Thinking effort</b> مینو <code>reasoning_effort</code> بھیجتا ہے</td></tr>
  <tr><td align="left" nowrap><b>پکر میں قیمتیں اور کومبو</b></td><td align="left">ہر ماڈل اپنی قیمت اور context window دکھاتا ہے۔ OmniRoute کومبو ماڈلز کے طور پر ظاہر ہوتے ہیں، جن کے ساتھ ان کی حکمتِ عملی اور مراحل بھی دکھائے جاتے ہیں</td></tr>
  <tr><td align="left" nowrap><b>کنکشن اور استعمال</b></td><td align="left">اسٹیٹس بار ڈاٹ، روزانہ حد کا فیصد اور Activity Bar پینل، جس میں آپ کی key کا خرچ اور provider quotas شامل ہیں (اس کے لیے v3.8.50 یا بعد کے ورژن پر OmniRoute سرور درکار ہے)</td></tr>
  <tr><td align="left" nowrap><b>Keys محفوظ رہتی ہیں</b></td><td align="left">VS Code SecretStorage (OS keychain) میں API key، اس سرور کے ساتھ منسلک جس کے لیے اسے محفوظ کیا گیا تھا۔ ہر workspace کے لیے اختیاری key</td></tr>
  <tr><td align="left" nowrap><b>کوڈنگ CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code>، Codex CLI، Claude Code، Cline، Continue، Cursor، Aider، OpenCode اور دیگر کے لیے OmniRoute پروفائلز لکھتا ہے</td></tr>
  <tr><td align="left" nowrap><b>ٹیب میں ڈیش بورڈ</b></td><td align="left">جب سرور <code>DASHBOARD_ALLOW_EMBED=vscode</code> کے ساتھ بنایا گیا ہو تو OmniRoute ڈیش بورڈ کو ایڈیٹر ٹیب میں کھولتا ہے؛ بصورتِ دیگر براؤزر پر منتقل ہو جاتا ہے</td></tr>
  <tr><td align="left" nowrap><b>42 زبانیں</b></td><td align="left">ایکسٹینشن کا UI آپ کی VS Code ڈسپلے زبان کے مطابق ہوتا ہے</td></tr>
</table>

> [!NOTE]
> **تقاضے۔** OmniCopilot کے لیے **VS Code 1.104+** درکار ہے۔ **VS Code 1.122** سے provider models، GitHub سائن اِن یا Copilot پلان کے بغیر کام کرتے ہیں؛ پرانے ورژنز کے لیے سائن اِن شدہ Copilot پلان بھی درکار ہے۔ Inline completions اور embeddings پر مبنی خصوصیات provider API سے باہر رہتی ہیں اور اب بھی GitHub Copilot کی ضرورت ہوتی ہے۔ Copilot Business/Enterprise پر منتظمین تھرڈ پارٹی ماڈل providers کو غیر فعال کر سکتے ہیں۔ Upstream استعمال ہر provider کی اپنی قیمتوں اور quotas کے مطابق ہوتا ہے۔

<sub>ماخذ، مسائل اور ریلیزز: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT)۔ سیٹ اپ، picker counts، ڈیش بورڈ ٹیب اور مسائل حل کرنے کی رہنمائی: [VS Code Copilot Chat guide](docs/guides/VSCODE-COPILOT.md)۔</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: macOS مینو بار میں OmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** مینو بار سے `omniroute serve` کو چلتا رکھتا ہے: یہ سرور شروع کرتا ہے، ریبوٹ کے دوران اسے فعال رکھتا ہے اور اسے وہیں اپ ڈیٹ کرتا ہے، جبکہ ٹرمینل کھلا رکھنے کی ضرورت نہیں ہوتی۔ [Tauri v2](https://v2.tauri.app/) کے ساتھ بنایا گیا ہے، اس میں اپنا signed Node 24 runtime اور ایپ کی ملکیت والی OmniRoute installation شامل ہے، اور یہ آپ کی موجودہ `~/.omniroute/` config اور database شیئر کرتا ہے۔

<table>
  <tr><th align="left">خصوصیت</th><th align="left">یہ کیا کرتی ہے</th></tr>
  <tr><td align="left" nowrap><b>سرور نگرانی</b></td><td align="left"><code>omniroute serve</code> شروع کرتی ہے یا پہلے سے چلنے والے instance کو اختیار میں لے لیتی ہے؛ ایک کلک سے restart</td></tr>
  <tr><td align="left" nowrap><b>گیٹ وے کی صحت</b></td><td align="left">فعال providers، p95 latency، prompt-cache rate اور کھلے circuit breakers ایک ہی status line میں</td></tr>
  <tr><td align="left" nowrap><b>Quotas</b></td><td align="left">Provider quota bars اور Claude session/weekly limits، reset countdowns کے ساتھ، % باقی یا % استعمال شدہ کے طور پر دکھائے جاتے ہیں؛ جن accounts کی ضرورت نہ ہو انہیں چھپائیں</td></tr>
  <tr><td align="left" nowrap><b>لاگت اور رجحان</b></td><td align="left">Today، Yesterday، 1D، 7D یا 30D کا خرچ، dollars یا tokens میں، نیز 30 دن کے استعمال کی sparkline</td></tr>
  <tr><td align="left" nowrap><b>خودکار اپ ڈیٹ</b></td><td align="left">نئی OmniRoute releases کو وہیں install کرتی ہے: staged install، atomic swap، ناکامی پر rollback۔ نئی tray release کی بھی اطلاع دیتی ہے</td></tr>
  <tr><td align="left" nowrap><b>Doctor، logs، dashboard</b></td><td align="left">ایک کلک سے diagnostics، server logs اور port link سے dashboard</td></tr>
  <tr><td align="left" nowrap><b>صرف ٹرے، لاگ اِن پر شروع</b></td><td align="left">dock icon نہیں؛ active space، بشمول full-screen apps، کی پیروی کرتی ہے؛ لاگ اِن پر اختیاری آغاز</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon، macOS 13 Ventura یا اس کے بعد کا ورژن۔ تازہ ترین ریلیز <b>v0.1.22</b>؛ 16 نومبر 2026 تک تمام releases میں <b>1,600+ DMG downloads</b>۔ ڈاؤن لوڈ کو ترجیح دیتے ہیں؟ <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> سے <code>.dmg</code> حاصل کریں؛ build ad-hoc signed ہے، اس لیے ایک بار <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> چلائیں (Homebrew یہ کام آپ کے لیے کر دیتا ہے)۔<br/>یہ <a href="https://github.com/zoispag">@zoispag</a> (MIT) کا کمیونٹی پروجیکٹ ہے، سرکاری OmniRoute release نہیں۔</sub>

<br/>

<a id="private--local-first"></a>

## نجی اور مقامی-اول

<img src="../../diagrams/privacy-local.svg" width="100%" alt="نجی اور local-first — OmniRoute کا gateway اور control plane آپ کی مشین پر چلتے ہیں۔ Prompts ہر request کے لیے منتخب کیے گئے upstream provider کو بھیجے جاتے ہیں؛ OmniRoute کوئی hosted prompt-processing hop شامل نہیں کرتا اور telemetry بطورِ ڈیفالٹ غیر فعال ہے؛ default update اور catalog checks صرف read-only ہیں۔ Credentials کو AES-256-GCM کے ساتھ at rest encrypt کیا جاتا ہے جب STORAGE_ENCRYPTION_KEY سیٹ ہو (CLI، start scripts، Docker image اور desktop app اسے پہلی بار چلنے پر generate کرتے ہیں)؛ key کے بغیر انہیں plaintext میں محفوظ کیا جاتا ہے؛ controls میں API-key scoping، IP filtering، rate limits، prompt-injection guards، upstream-header scrubbing، opt-in PII redaction، sanitized errors اور local SQLite audit trail شامل ہیں۔ OmniRoute MIT-licensed اور self-hostable ہے۔"/>

<sub>📖 [اجازت کاری](docs/architecture/AUTHZ_GUIDE.md) · [گارڈ ریلز](docs/security/GUARDRAILS.md) · [تعمیل](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## مکمل CLI، MCP اور A2A

> OmniRoute ایک کمانڈ لائن کلائنٹ فراہم کرتا ہے جس میں **91 اعلیٰ سطحی کمانڈز اور کمانڈ گروپس** (ذیلی کمانڈز سمیت 754 کمانڈز)، **129 ٹولز اور 34 اسکوپس والا MCP سرور**، اور **6 مہارتوں والا A2A ایجنٹ** شامل ہیں۔ اسکرپٹس، ٹرمینلز اور AI ایجنٹس ایک ہی گیٹ وے کو چلا سکتے ہیں۔

<a id="a-real-cli-not-just-start"></a>

### حقیقی CLI، صرف `start` نہیں

```bash
omniroute                 # گیٹ وے اور ڈیش بورڈ شروع کریں (پورٹ 20128)
omniroute setup           # پہلی بار چلانے کا رہنمائی والا وزرڈ
omniroute repl            # ٹرمینل میں انٹرایکٹو چیٹ (/model /combo /skill /memory)
omniroute chat "hello"    # ایک بار چلنے والا پرامپٹ؛ --file یا --stdin بھی پڑھتا ہے
omniroute doctor          # کنفیگ، ڈیٹابیس، پورٹس، Node رن ٹائم اور مقامی انحصارات کی جانچ کریں
```

عالمی `--output table|json|jsonl|csv` فلیگ انہی کمانڈز کو اسکرپٹس اور CI میں قابلِ استعمال بناتا ہے۔

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### ریموٹ موڈ: آپ کے لیپ ٹاپ پر CLI، سرور پر OmniRoute

ایک بار ریموٹ سرور میں لاگ اِن کریں۔ CLI اسے ایک **کانٹیکسٹ** کے طور پر محفوظ کرتا ہے، اور بعد کی کمانڈز اسی سرور پر چلتی ہیں جب تک آپ واپس سوئچ نہ کریں۔

```bash
omniroute connect omniroute.example.com          # پاس ورڈ پوچھتا ہے، ایک محدود اسکوپ والا ٹوکن کانٹیکسٹ کے طور پر محفوظ کرتا ہے
omniroute models                                 # ریموٹ سرور کے خلاف چلتا ہے
omniroute configure codex                        # ریموٹ ماڈل منتخب کرتا ہے، مقامی Codex پروفائل لکھتا ہے
omniroute tokens create --name ci --scope read   # دوسری مشین کے لیے زیادہ محدود ٹوکن بناتا ہے
omniroute contexts use default                   # مقامی سرور پر واپس سوئچ کریں
```

| ٹوکن اسکوپ | <img width="2000" height="0" alt=""> یہ کیا کرنے دیتا ہے          |
| ---------- | ----------------------------------------------------------------- |
| `read`     | فہرست بنانا اور معائنہ کرنا: ماڈلز، اسٹیٹس، لاگز، استعمال         |
| `write`    | `read` کے علاوہ کنفیگر اور لاگو کرنا: کلائنٹ سیٹ اپ، کیز، کنفیگ   |
| `admin`    | `write` کے علاوہ انتظام کرنا: ٹوکنز، فراہم کنندگان، سروسز، پالیسی |

سادہ ہوسٹ کو `http://` اور پورٹ 20128 ملتا ہے؛ جب سرور TLS کے پیچھے ہو تو مکمل `https://` URL دیں۔ ایسے روٹس جو پراسیسز شروع کر سکتے ہیں، ٹوکن سے قطع نظر، صرف لوپ بیک تک محدود رہتے ہیں۔
<sub>[ریموٹ موڈ گائیڈ](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="OmniRoute CLI کا متحرک ٹرمینل ڈیمو، جس میں omniroute providers list، omniroute combo list اور omniroute health کو نمونہ ڈیٹا کے ساتھ چلتے دکھایا گیا ہے، جبکہ 91 اعلیٰ سطحی کمانڈز اور گروپس کی ٹکر چل رہی ہے: providers، oauth، keys، combo، nodes، models، cache، compression، cost، usage، quota، health، resilience، telemetry، logs، audit، mcp، a2a، cloud، memory، skills، eval، doctor، repl، tunnel، backup، sync، webhooks، policy، pricing، translator، simulate اور مزید۔"/>

</div>

<a id="connect-an-agent"></a>

### ایک ایجنٹ کو مربوط کریں

کوئی ایجنٹ یا آپ کا اپنا کوڈ، ان میں سے کسی بھی انٹرفیس کے ذریعے روٹنگ، فراہم کنندگان، کومبوز، کیش، کمپریشن اور میموری چلا سکتا ہے۔ HTTP پاتھز گیٹ وے کے ذریعے فراہم کیے جاتے ہیں، بطورِ ڈیفالٹ `http://localhost:20128` پر۔

| انٹرفیس                  | اینڈ پوائنٹ یا کمانڈ       | اسے کس لیے استعمال کریں                                                  |
| ------------------------ | -------------------------- | ------------------------------------------------------------------------ |
| MCP over stdio           | `omniroute --mcp`          | Claude Desktop، Cursor اور دیگر مقامی MCP کلائنٹس                        |
| MCP over Streamable HTTP | `/api/mcp/stream`          | ریموٹ MCP کلائنٹس: 129 ٹولز، 34 اسکوپس، ہر کال آڈٹ لاگ میں لکھی جاتی ہے  |
| MCP over SSE             | `/api/mcp/sse`             | وہ کلائنٹس جو اب بھی SSE ٹرانسپورٹ استعمال کرتے ہیں                      |
| A2A discovery            | `/.well-known/agent.json`  | ایجنٹ کارڈ: دوسرے ایجنٹس کو بتاتا ہے کہ OmniRoute کیا کر سکتا ہے         |
| A2A execution            | `POST /a2a`                | JSON-RPC 2.0 ٹاسکس، ہم وقت ساز یا SSE کے ذریعے اسٹریم شدہ، 6 مہارتوں میں |
| REST API                 | `/v1/*`                    | OpenAI-compatible چیٹ، Responses، ایمبیڈنگز، تصاویر، آڈیو اور OCR        |
| Webhooks                 | `/api/webhooks`            | Slack، Discord، Telegram یا HMAC سائننگ والے کسی بھی URL کو ایونٹس       |
| Remote CLI               | `omniroute connect <host>` | محدود اسکوپ والے ایکسیس ٹوکنز کے ساتھ ریموٹ انسٹنس چلائیں                |

چھ مہارتیں یہ ہیں: `smart-routing`، `quota-management`، `provider-discovery`، `cost-analysis`، `health-report` اور `list-capabilities`۔

**کنیکٹ کرنے سے پہلے:**

- **HTTP پر MCP بطورِ ڈیفالٹ غیر فعال ہوتا ہے۔** اسے `omniroute mcp enable --transport streamable-http` کے ذریعے یا ڈیش بورڈ کے Endpoints صفحے سے فعال کریں۔ ایک وقت میں صرف ایک HTTP ٹرانسپورٹ فعال ہوتی ہے: `streamable-http`، `/api/mcp/stream` فراہم کرتا ہے، جبکہ `sse`، `/api/mcp/sse` فراہم کرتا ہے۔
- **A2A بطورِ ڈیفالٹ غیر فعال ہوتا ہے۔** اسے ڈیش بورڈ کے Endpoints صفحے پر فعال کریں۔ اس کے بعد `POST /a2a`، `/v1` جیسے ہی API-key قواعد پر عمل کرتا ہے۔
- **ریموٹ MCP کے لیے موزوں کی درکار ہوتی ہے۔** `/api/mcp/*` بطورِ ڈیفالٹ صرف لوپ بیک سے جواب دیتا ہے۔ کسی دوسرے ہوسٹ سے ایسی کی بھیجیں جس میں `manage` یا `admin` ہو (تمام ٹولز)، یا `mcp:connect` کے ساتھ ان ٹولز کے اسکوپس ہوں جن کی آپ کو ضرورت ہے۔ `manage`/`admin` کے بغیر کیز کے لیے ٹول اسکوپس ہمیشہ نافذ کیے جاتے ہیں۔

```bash
# MCP کے ذریعے Claude Code کو OmniRoute ٹول سیٹ دیں:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP سرور](docs/frameworks/MCP-SERVER.md) · [A2A سرور](docs/frameworks/A2A-SERVER.md) · [ایجنٹ پروٹوکولز](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [ویب ہُکس](docs/frameworks/WEBHOOKS.md) · [روٹ گارڈ درجات](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## 15–95% ٹوکنز بچائیں — خودکار طور پر

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### یہ کیسے کام کرتا ہے — پائپ لائن، آرکیٹیکچر اور بچت کا حساب

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute کمپریشن پائپ لائن: ایک illustrative 10,000-token کلائنٹ درخواست 13 composable engines — Session-Dedup، CCR، Lite، RTK، Responses Tool Output، Headroom، Relevance، Caveman، Aggressive، LLMLingua-2، Ultra اور OmniGlyph — سے گزرتی ہے اور دستاویزی stacked مثال میں تقریباً 1,080 ٹوکنز پر provider تک پہنچ سکتی ہے۔ Structured content کو preservation guards اور فی-step fidelity gates کے ذریعے محفوظ رکھا جاتا ہے؛ واضح lossy یا experimental modes اہل content کو تبدیل کر سکتے ہیں۔"/>

ڈیفالٹ stacked combo `RTK → Caveman` چلاتا ہے۔ جب دونوں ایک ہی tool/context payload پر عمل کرتے ہیں تو بچت باہم مرکب ہو جاتی ہے:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Code blocks، URLs، JSON اور structured data کو preservation engine کے ذریعے **ہمیشہ محفوظ** رکھا جاتا ہے۔

> **جب کم ٹوکنز سے کام چل سکتا ہے تو زیادہ ٹوکنز کیوں استعمال کریں؟** ہر درخواست OmniRoute کی compression pipeline سے **شفاف طور پر** گزرتی ہے — کلائنٹ میں کسی تبدیلی کی ضرورت نہیں۔ اب یہ **13 composable engines کا stack** ہے جو ترتیب سے چلتے ہیں اور ہر routing combo کے مطابق باہم ملائے جا سکتے ہیں — [RTK](https://github.com/rtk-ai/rtk)، [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+)، [LLMLingua-2](https://github.com/microsoft/LLMLingua) اور [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) کے خیالات پر مبنی۔

<a id="engine-stack"></a>

### 13-engine stack

Engines پائپ لائن کی ترتیب میں چلتے ہیں؛ ہر engine کو الگ سے فعال یا غیر فعال کیا جا سکتا ہے اور ہر combo کے مطابق configure کیا جا سکتا ہے:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">یہ کیا کرتا ہے</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Turns کے دوران دہرائے گئے content کو ہٹا دیتا ہے (content-addressed، cross-turn)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">بڑے blocks کو retrieve markers کے پیچھے archive کرتا ہے، اور ضرورت پر fetch کرتا ہے</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Whitespace اور image-URL trimming (latency-light baseline)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Smart tool-result filtering، dedup اور truncation (command-aware)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Shell/patch/search/build outputs کے لیے lossless-first JSON اور bounded diagnostic compression (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">ایک vendored <b>GCF</b> codec کے ذریعے JSON arrays کی lossless tabular compaction (~30%)</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">آخری user query کے مقابلے میں extractive sentence scoring</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Rule-based prose compression (output پر ~65–75%)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">پرانے turns کی summarization اور progressive aging</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX کے ذریعے ML semantic pruning — code-safe، async</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">اختیاری small-model (SLM) tier کے ساتھ heuristic token pruning</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">براہِ راست Anthropic wire پر measured Claude Fable 5 کے لیے experimental context-as-image encoding؛ provider receipts کے زیرِ التوا GPT 5.6 transformers fail-closed رہتے ہیں۔ چار compression profiles (aggressive default، balanced، coding-safe، passthrough) (سب سے زیادہ aggressive؛ opt-in)</td></tr>
</table>

Code blocks، URLs اور structured data کو **ہمیشہ byte-perfect محفوظ** رکھا جاتا ہے۔ **One-click presets** engines کو یکجا کرتے ہیں:

<table>
  <tr><th align="left">Mode</th><th align="left">بچت</th><th align="left"><img width="2000" height="0" alt=""> کس کے لیے بہترین</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">ہمیشہ فعال محفوظ default</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">روزمرہ coding</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">طویل، tools سے بھرپور sessions</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">زیادہ سے زیادہ بچت</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell/test/build/git output</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">ملے جلے prompts اور tool logs</td></tr>
</table>

**حقیقی مثال — Standard mode:**

> **پہلے (69 ٹوکنز):** _"آپ کے React component کے دوبارہ render ہونے کی غالباً وجہ یہ ہے کہ آپ ہر render cycle پر ایک نیا object reference بنا رہے ہیں۔ جب آپ inline object کو prop کے طور پر pass کرتے ہیں تو React کا shallow comparison اسے ہر بار ایک مختلف object سمجھتا ہے، جس سے دوبارہ render ہوتا ہے۔ میری تجویز ہے کہ object کو memoize کرنے کے لیے useMemo استعمال کریں۔"_
>
> **بعد میں (19 ٹوکنز):** _"ہر render پر نیا object ref۔ Inline object prop = نیا ref = دوبارہ render۔ اسے useMemo میں wrap کریں۔"_
>
> **وہی جواب۔ 72% کم ٹوکنز۔ accuracy میں صفر نقصان۔** ✅

**PT-BR مثال — [Troglodita](https://github.com/leninejunior/troglodita) mode:**

> **پہلے (42 ٹوکن):** _"مسئلہ یہ ہے کہ جزو دوبارہ رینڈر ہو رہا ہے کیونکہ ہر رینڈر سائیکل میں آبجیکٹ کا ایک نیا حوالہ بنایا جا رہا ہے۔ میں `useMemo` استعمال کرنے کی تجویز دوں گا۔"_
>
> **بعد میں (12 ٹوکن):** _"دوبارہ رینڈر: ہر سائیکل میں نیا حوالہ (inline آبجیکٹ دوبارہ بنایا گیا)۔ `useMemo` استعمال کریں۔"_
>
> **وہی جواب۔ تقریباً 70% کم ٹوکنز۔ تکنیکی درستگی برقرار۔** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### انجنز سے آگے — آؤٹ پٹ اسٹائلز، موافق ڈائل اور فی-درخواست کنٹرول

جواب کی ساخت بنائیں، ماڈل کی context window کو ہدف بنائیں، یا ہر درخواست کے لیے compression plan منتخب کریں۔

#### آؤٹ پٹ اسٹائلز

| اسٹائل                       | <img width="2000" height="0" alt=""> یہ کیا کرتا ہے                                     |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| مختصر نثر                    | تکنیکی تفصیل برقرار رکھتے ہوئے اضافی الفاظ اور غیر یقینی زبان کم کرتا ہے۔               |
| کم کوڈ                       | سب سے چھوٹی کام کرنے والی تبدیلی طلب کرتا ہے اور موجودہ کوڈ دوبارہ استعمال کرتا ہے۔     |
| پونی ٹیل (سست سینئر ڈویلپر)  | دیکھتا ہے کہ کیا دوبارہ استعمال یا حذف کیا جا سکتا ہے اور بنیادی وجہ کا حل طلب کرتا ہے۔ |
| مجھے ADHD ہے (کارروائی پہلے) | کارروائی سے آغاز کرتا ہے، مراحل کو نمبر دیتا ہے اور ایک واضح اگلے قدم پر ختم ہوتا ہے۔   |
| مختصر CJK (文言)             | جامع کلاسیکی چینی استعمال کرتا ہے۔ `zh` کے لیے دستیاب ہے۔                               |

ہر اسٹائل میں `lite`، `full` اور `ultra` شدتیں ہوتی ہیں۔ آؤٹ پٹ اسٹائل رجسٹری میں ایک اندراج کے ساتھ اسٹائل شامل کریں۔

#### موافق context budget

| ترتیب  | اختیارات                                                                                                                                                                                                 |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| پالیسی | `reserve-output` (پہلے سے طے شدہ) جواب اور حفاظتی مارجن کے لیے جگہ مختص کرتا ہے۔ `percentage` context window کا ایک حصہ استعمال کرتا ہے۔ `absolute` ٹوکن کا ایک مقررہ ہدف متعین کرتا ہے۔                 |
| موڈ    | `floor` منتخب کردہ plan کو context window میں فٹ ہونے تک بڑھا سکتا ہے۔ `replace-autotrigger` خودکار escalation کے لیے budget استعمال کرتا ہے۔ `off` ٹوکن threshold کے خودکار trigger کو برقرار رکھتا ہے۔ |

#### Compression کا فیصلہ کہاں ہوتا ہے

| ترتیب | <img width="2000" height="0" alt=""> ماخذ               |
| ----- | ------------------------------------------------------- |
| 1     | تسلیم شدہ `x-omniroute-compression` request header      |
| 2     | Routing combo override                                  |
| 3     | فعال named profile                                      |
| 4     | Adaptive context budget یا token-threshold auto-trigger |
| 5     | Compression panel default                               |
| 6     | جب کوئی plan لاگو نہ ہو تو Off                          |

عالمی compression switch کو اس جدول پر ترجیح حاصل ہے۔ `X-OmniRoute-Compression` response header `<mode>; source=<source>` رپورٹ کرتا ہے۔

[Compression guide](docs/compression/COMPRESSION_GUIDE.md) · [RTK compression](docs/compression/RTK_COMPRESSION.md) · [Compression engines](docs/compression/COMPRESSION_ENGINES.md)

اختیاری eval harness (`npm run eval:compression`) ایک مقررہ corpus پر response fidelity اور token savings کا موازنہ کرتا ہے۔

<br/>

<a id="quick-start"></a>

# فوری آغاز

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute کا چھ مراحل پر مشتمل فوری آغاز۔ 22.22.2 یا اس کے بعد کا Node.js ورژن 22.x، یا 24.x، 25.x یا 26.x میں استعمال ہو رہا ہے، یہ جانچنے کے لیے node --version سے چیک کریں۔ npm install -g omniroute چلائیں، پھر omniroute۔ http://localhost:20128 پر dashboard کھولیں، پاس ورڈ مقرر کریں اور ایک provider سے مربوط ہوں۔ API Keys میں OmniRoute key بنائیں اور دکھائے جانے پر اسے محفوظ کریں۔ model auto کے ساتھ /v1/chat/completions پر POST بھیجیں۔ GET /v1/models ان ماڈلز کی فہرست دیتا ہے جن تک آپ کی key رسائی حاصل کر سکتی ہے۔ اپنے coding tool کو مربوط کرنے کے لیے omniroute configure codex یا omniroute run claude --model auto چلائیں۔">

<sub><code>engines.node</code> میں موجود Node.js range، <a href="../../../package.json">package.json</a> سے لی جاتی ہے۔ Dashboard password کے بغیر آپ setup کے دوران providers شامل نہیں کر سکتے۔ Tool setup دستی طور پر کرنے کے لیے: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI Integrations</a>۔</sub>

**پہلی درخواست**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**چیک کریں کہ آپ کی key کن ماڈلز تک رسائی حاصل کر سکتی ہے**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Tool کی دستی ترتیبات**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Provider کا انتخاب۔** ایسا provider منتخب کریں جس کی موجودہ شرائط اور quota آپ کے استعمال کے مقصد سے مطابقت رکھتے ہوں۔ Free tiers کے لیے signup، approval یا payment method درکار ہو سکتا ہے۔ [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md) دیکھیں؛ keyless availability کی ضمانت نہیں ہے، اور `tos: avoid` سے نشان زد providers کو بطور ڈیفالٹ `auto` سے خارج کر دیا جاتا ہے۔

> [!TIP]
> **انسٹال کی تنبیہات۔** `npm warn ERESOLVE` اور peer-dependency کی تنبیہات [بے ضرر ہیں](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)۔
>
> **لائف سائیکل ہُکس کو مسدود کر کے انسٹال کریں۔**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm consumer tree، SQLite prebuild، پلیٹ فارم کے لیے مخصوص wreq binding،
> اور اختیاری ONNX CPU runtime فراہم کرتا ہے۔ اگر آپ CLI credentials پہلے ہی
> system keychain میں محفوظ کرتے ہیں، تو اس binding کو واضح طور پر تیار کرنے کے لیے
> `omniroute runtime repair --keytar` چلائیں۔ [npm install troubleshooting](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) دیکھیں۔
>
> **Gemini Web اور دیگر web-cookie providers۔** npm package میں Playwright شامل ہے، لیکن اس کا Chromium binary شامل نہیں ہے۔ پہلی web-provider request کرنے سے پہلے [Playwright Chromium setup](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) نوٹ دیکھیں۔

<table>
  <tr>
    <td valign="top" width="50%">
      <b>انسٹال کرنے کے دیگر طریقے</b><br/>
      Docker، source، pnpm، Arch Linux اور desktop app۔<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Setup Guide → انسٹال کرنے کے طریقے</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker Guide</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>کچھ کام نہیں کر رہا؟</b><br/>
      <code>omniroute doctor</code> database اور server health endpoint کی جانچ کرتا ہے۔<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">مسائل کا حل</a></sub>
    </td>
  </tr>
</table>

**وہ clients جو custom headers نہیں بھیج سکتے**

OmniRoute tokenized compatibility aliases بھی فراہم کرتا ہے:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

انہیں صرف ان clients کے لیے استعمال کریں جو `Authorization: Bearer ...` شامل نہیں کر سکتے۔ Header auth اب بھی ترجیحی طریقہ ہے۔

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## مزید تنصیب کے طریقے — Docker، سورس، pnpm، Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` سب سے زیادہ **شائع شدہ** مستحکم SemVer کی پیروی کرتا ہے۔ یہ git `main` کو ٹریک نہیں کرتا۔ GitOps کے لیے `:X.Y.Z` کو پن کریں۔ [Docker ریلیز چینلز](docs/guides/DOCKER_GUIDE.md#release-channels) دیکھیں۔ امیج میں **`OMNIROUTE_MEMORY_MB=1024`** مقرر ہے۔ یہ ڈیش بورڈ اور ہلکی چیٹ کے لیے کافی ہے۔ **کوڈنگ ایجنٹس** (Claude Code، Codex، Grok، … سے `POST /v1/responses`) کو V8 کے لیے کہیں زیادہ بڑا heap درکار ہوتا ہے، ورنہ دو ایک دوسرے پر چڑھے ہوئے طویل کانٹیکسٹس کے تحت تقریباً 12 GiB پر پراسیس `FATAL ERROR`s دیتا ہے۔ کنٹینر کا سائز heap سے زیادہ رکھیں (native buffers، V8 سے باہر ہوتے ہیں):

| <img width="2000" height="0" alt=""> ورک لوڈ | Heap (`-e OMNIROUTE_MEMORY_MB`) | کنٹینر (`--memory`) |
| -------------------------------------------- | ------------------------------- | ------------------- |
| ڈیش بورڈ / ہلکی چیٹ                          | `1024` (امیج ڈیفالٹ)            | ≥2 g                |
| ایک کوڈنگ ایجنٹ                              | `8192`                          | ≥10 g               |
| دو بیک وقت طویل `/v1/responses`              | `10240`–`12288`                 | ≥12–16 g            |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

مکمل جدول: [Docker گائیڈ — رن ٹائم RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)۔

> **پری ریلیز Docker چینل:** `diegosouzapw/omniroute:next` اور
> `diegosouzapw/omniroute:next-web` موجودہ ڈیفالٹ `release/v*`
> برانچ کی پیروی کرتے ہیں۔ یہ تبدیل پذیر ٹیگز صرف غیر ریلیز شدہ اصلاحات کی جانچ کے لیے ہیں اور
> **پروڈکشن کے لیے معاونت یافتہ نہیں ہیں**۔ [Docker ریلیز چینلز](docs/guides/DOCKER_GUIDE.md#release-channels) دیکھیں۔

**🥟 Bun**

معیاری `bun install` اور عالمی تنصیب (`bun install -g omniroute`)، Bun رن ٹائم کی شناخت کے ذریعے معاونت یافتہ ہیں:

- **بلٹ اِن `bun:sqlite`**: Bun کے تحت چلنے پر OmniRoute، Bun کا بلٹ اِن `bun:sqlite` ڈرائیور استعمال کرتا ہے، جبکہ Node.js پر `better-sqlite3` یا `sql.js` پر واپس آ جاتا ہے۔
- **dev میں Webpack bundler کا خودکار انتخاب**: ڈیولپمنٹ (`bun run dev`) خودکار طور پر Bun کی شناخت کرتا ہے اور native V8 binding کی عدم مطابقت سے بچنے کے لیے Turbopack کو غیر فعال کر کے Webpack استعمال کرتا ہے۔ پروڈکشن builds (`bun run build`) `OMNIROUTE_USE_TURBOPACK` کی بالکل Node کے مطابق پیروی کرتے ہیں: ڈیفالٹ طور پر Turbopack، اور Webpack کے ساتھ build کرنے کے لیے `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` اسے `--build-arg` کے طور پر ظاہر کرتا ہے)۔
- **Bun کے لیے مخصوص Dockerfile**: native Bun پروڈکشن deployments کے لیے multi-stage `Dockerfile.bun` (`docker build -f Dockerfile.bun -t omniroute:bun .`)۔

```bash
# Bun کے ساتھ انسٹال اور چلائیں
bun install
bun run dev
```

**🛠️ سورس سے**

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
# Nix flakes استعمال کرنا
nix develop
npm run dev

# یا devbox استعمال کرنا
devbox run npm run dev
```

📖 [Docker گائیڈ](docs/guides/DOCKER_GUIDE.md) — Compose پروفائلز، Caddy HTTPS، Cloudflare tunnels۔

**🦭 Podman**

```bash
# 1. bind-mounted data directory تیار کریں
mkdir -p data

# 2. صرف Linux + مقامی rootless Podman (کبھی بھی remote Podman Machine client نہیں):
podman unshare chown 1000:1000 ./data

# 3. runtime hint مقرر کریں، مقامی Compose image build کریں، اور شروع کریں
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS یا Windows پر Podman ایک remote Podman Machine استعمال کرتا ہے: `podman unshare` کو چھوڑ دیں اور [ٹاپولوجی کے لحاظ سے مخصوص data directory رہنمائی](../../../contrib/podman/README.md#data-directory-permissions-by-topology) پر عمل کریں۔

📖 [Podman گائیڈ](../../../contrib/podman/README.md) — Compose builds، Podman Machine، اور Linux/systemd Quadlet setup۔

**مقامی ڈیولپمنٹ**

سورس checkout میں `npm ci` چلائیں، پھر `npm run setup:dev` چلائیں۔ setup command جائزہ لیے گئے dev tooling کو تیار کرتا ہے، native dependencies کی جانچ کرتا ہے، `.env` بناتا یا اپ ڈیٹ کرتا ہے، اور Husky hooks انسٹال کرتا ہے۔ ایپ کو `npm run dev` کے ساتھ شروع کریں۔

ڈیش بورڈ کے بغیر headless runtime کے لیے اوپر دیا گیا Docker `base` پروفائل یا [Termux گائیڈ](docs/guides/TERMUX_GUIDE.md) استعمال کریں۔ CLI اور web dashboard ایک ہی پورٹ پر اسی process کے ذریعے فراہم کیے جاتے ہیں، اس لیے فی الحال CLI-only کا کوئی الگ package نہیں ہے۔

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute عملی طور پر

<a id="video-guides"></a>

## ویڈیو گائیڈز

کمیونٹی کے تخلیق کاروں نے OmniRoute کے بارے میں ہزاروں ویڈیوز شائع کی ہیں۔ اپنی ضرورت کے مطابق فہرست استعمال کریں۔

### اگر آپ کسی کو اسے سیٹ اپ کرتے ہوئے دیکھنا چاہتے ہیں

حالیہ walkthroughs۔ ہر لنک کو 2026-11-16 کو YouTube کے oEmbed endpoint کے ذریعے چیک کیا گیا تھا۔

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| تخلیق کار                                                         | اس میں کیا شامل ہے                                                       | شائع شدہ   | اسنیپ شاٹ کے وقت ملاحظات |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- | -----------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code کے لیے مفت LLM APIs کے ساتھ OmniRoute انسٹال اور کنفیگر کریں | 2026-11-04 |                   55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude، GPT اور Gemini کو OmniRoute سے مربوط کریں                        | 2026-10-23 |                    1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute کے ذریعے Hermes Agent چلائیں (عربی میں)                        | 2026-11-05 |                   12,711 |

### اگر آپ سب سے زیادہ دیکھی جانے والی ویڈیوز چاہتے ہیں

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

|   # | <img width="2000" height="0" alt=""> تخلیق کار                                   | پلیٹ فارم      | اشاعت      | معلوم ویوز |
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

تخلیق کاروں کے عنوانات اور کیپشنز ان کے اپنے ہیں۔ کچھ میں OmniRoute کی ضمانت سے زیادہ وعدے کیے گئے ہیں؛ آپ کو حقیقت میں کیا حاصل ہوتا ہے، اس کا فیصلہ فراہم کنندگان کی کوٹہ حدود اور شرائط کرتی ہیں۔

### اگر آپ اعداد چاہتے ہیں

| <img width="2000" height="0" alt=""> پلیٹ فارم |    ویڈیوز |     معلوم ویوز |
| ---------------------------------------------- | --------: | -------------: |
| YouTube                                        |     2,547 |     17,527,377 |
| Instagram                                      |       680 |     18,210,203 |
| TikTok                                         |       838 |     13,668,846 |
| **کل**                                         | **4,065** | **49,406,426** |

2026-12-23 کا اسنیپ شاٹ: **4,065 منفرد ویڈیوز** (YouTube 2,547 · TikTok 838 · Instagram 680)، **49,406,426 معلوم ویوز**، **2,505 چینلز اور پروفائلز**۔ ڈپلیکیٹس کو کینونیکل URL کے ذریعے ضم کیا گیا ہے اور سب سے زیادہ تعداد برقرار رکھی گئی ہے؛ جن ویڈیوز کے ویوز کی تعداد ابھی دستیاب نہیں، انہیں شمار نہیں کیا گیا۔ جمع کرنے کے اوقات پلیٹ فارم کے لحاظ سے مختلف ہوتے ہیں۔

### اگر آپ نے ویڈیو بنائی ہے

**کیا آپ نے OmniRoute کے بارے میں ویڈیو بنائی ہے؟** لنک کے ساتھ ایک [ایشو](https://github.com/cheaper-inference/OmniRoute/issues/new) یا [گفتگو](https://github.com/cheaper-inference/OmniRoute/discussions) شروع کریں، ہم اسے یہاں شامل کر دیں گے۔

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# کمیونٹی اور مدد

> سب کچھ ایک جگہ — مینٹینر کو فالو کریں، کمیونٹی سے گفتگو کریں، یا ایک ایشو کھولیں۔

| چینل                                               | کہاں / کیسے                                                                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 💼 **LinkedIn** — مینٹینر کو فالو کریں             | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                      |
| 🐙 **GitHub** — ریلیزز اور تجاویز کے لیے فالو کریں | [@diegosouzapw](https://github.com/diegosouzapw)                                                                               |
| 💬 **Discord**                                     | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                         |
| ✈️ **Telegram**                                    | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                         |
| 🟢 **WhatsApp — 🌍 عالمی**                         | [گروپ میں شامل ہوں](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                           |
| 🟢 **WhatsApp — 🇧🇷 برازیل**                        | [گروپ میں شامل ہوں](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                           |
| 🌍 **ویب سائٹ**                                    | [omniroute.online](https://omniroute.online)                                                                                   |
| 🌍 **🌍StHub OmniRoute کمیونٹی (مفت)**             | [sthub پورٹل](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                           |
| 📦 **ماخذ کوڈ**                                    | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                       |
| 🐛 **بگ رپورٹ کریں**                               | [ایشو کھولیں](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` کا آؤٹ پٹ منسلک کریں              |
| 🤝 **تعاون کریں**                                  | [CONTRIBUTING.md](CONTRIBUTING.md) · [برانچنگ اور ریلیز ماڈل](docs/ops/BRANCHING_MODEL.md) · ایک `good first issue` منتخب کریں |
| 💚 **پروجیکٹ کی معاونت کریں**                      | [معاونت کے طریقے ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                         |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## ٹیک اسٹیک

OmniRoute کن ٹیکنالوجیز کے ساتھ بنایا گیا ہے، جیسا کہ `release/v3.8.56` پر [`package.json`](../../../package.json) میں بیان کیا گیا ہے۔

<table>
  <tr><th align="left">تہہ</th><th align="left">ٹیکنالوجی</th></tr>
  <tr><td nowrap><b>رن ٹائم</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x، 22.22.2 سے، اور 24.x سے 26.x تک)۔ Bun 1.4.5 صرف چند build scripts چلانے اور بہترین کوشش پر مبنی مطابقت کے راستے کے لیے پن کیا گیا ہے؛ یہ معاونت یافتہ رن ٹائم نہیں ہے</td></tr>
  <tr><td nowrap><b>زبان</b></td><td>ایپ اور اسٹریمنگ انجن کے لیے TypeScript 6 (<code>src/</code> اور <code>open-sse/</code>)؛ <code>bin/</code> میں موجود <code>omniroute</code> CLI، ES-module JavaScript ہے</td></tr>
  <tr><td nowrap><b>فریم ورک</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4، جس میں vendored Keak CI UI Kit (<code>packages/ui-kit</code>) شامل ہے</td></tr>
  <tr><td nowrap><b>Database</b></td><td>better-sqlite3 کے ذریعے WAL journaling کے ساتھ SQLite، اور driver fallback chain — <code>src/lib/db/</code> میں 213 modules، 281 migrations</td></tr>
  <tr><td nowrap><b>میموری</b></td><td>SQLite FTS5 فل ٹیکسٹ سرچ + typed decay کے ساتھ int8-quantized ویکٹر embeddings؛ اختیاری Qdrant</td></tr>
  <tr><td nowrap><b>اسکیماز</b></td><td>Zod 4 — API contracts اور MCP ٹول کے input/output کی توثیق</td></tr>
  <tr><td nowrap><b>پروٹوکولز</b></td><td>MCP (stdio / SSE / Streamable HTTP، 129 ٹولز) + A2A v0.3 (JSON-RPC 2.0 + SSE)، A2A v1.0 کلائنٹ مطابقت کے ساتھ</td></tr>
  <tr><td nowrap><b>اسٹریمنگ</b></td><td>Server-Sent Events (SSE) + WebSocket bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>کمپریشن</b></td><td>15 بلٹ اِن انجنز، جن میں RTK، Caveman، LLMLingua-2 (ONNX، بطور ڈیفالٹ TinyBERT)، headroom اور OmniGlyph شامل ہیں</td></tr>
  <tr><td nowrap><b>تصدیق اور سیکیورٹی</b></td><td>OAuth 2.0 (PKCE) + JWT + API keys + MCP scoped auth · اختیاری Entra ID، OIDC اور TOTP سائن اِن · AES-256-GCM at rest · DOMPurify</td></tr>
  <tr><td nowrap><b>خفیہ کاری</b></td><td>wreq-js — JA3 / JA4 TLS fingerprint impersonation، 3-level proxy</td></tr>
  <tr><td nowrap><b>لچک</b></td><td>Provider circuit breaker، connection cooldown، model lockout، exponential backoff، adaptive admission</td></tr>
  <tr><td nowrap><b>لاگنگ</b></td><td>pino — request context کے ساتھ ساخت یافتہ JSON logs</td></tr>
  <tr><td nowrap><b>ٹیسٹنگ</b></td><td>Node.js test runner + Vitest + Playwright — <code>tests/</code> کے تحت 9,500+ test files (unit، integration، E2E، security، ecosystem)</td></tr>
  <tr><td nowrap><b>پلیٹ فارمز</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · ڈیسک ٹاپ (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing (OIDC) کے ذریعے npm publish اور ریلیز کے وقت Docker Hub images</td></tr>
  <tr><td nowrap><b>لنکس</b></td><td><a href="https://omniroute.online">ویب سائٹ</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## دستاویزات

ترجموں کے علاوہ [`docs/`](docs/) میں موجود ہر Markdown فائل ذیل میں منسلک ہے، نیز وہ دستاویزات بھی جو repository میں دیگر مقامات پر موجود ہیں (contributing guide، changelog، package READMEs، OpenAPI فائل)۔ قابلِ تلاش index [`docs/README.md`](../../README.md) ہے۔ 66 زبانوں میں ترجمے [`docs/i18n/`](../README.md) میں موجود ہیں۔

| اگر آپ…                                                    | <img width="2000" height="0" alt=""> پہلے یہ پڑھیں          | پھر یہ دیکھیں                     |
| ---------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------- |
| OmniRoute میں نئے ہیں                                      | [دستاویزات کا index](../../README.md)                       | [13 دستاویزات](#docs-start)       |
| سرور deploy یا operate کر رہے ہیں                          | [Docker گائیڈ](docs/guides/DOCKER_GUIDE.md)                 | [24 دستاویزات](#docs-deploy)      |
| یہ کنٹرول کرنا چاہتے ہیں کہ requests کیسے route ہوں        | [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)             | [20 دستاویزات](#docs-routing)     |
| اخراجات اور quota کو track کرنا چاہتے ہیں                  | [Cost & Spend Tracking](docs/guides/COST_TRACKING.md)       | [10 دستاویزات](#docs-usage)       |
| کسی مخصوص provider سے connect ہو رہے ہیں                   | [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)  | [33 دستاویزات](#docs-providers)   |
| tokens محفوظ کرنا یا context شامل کرنا چاہتے ہیں           | [Compression گائیڈ](docs/compression/COMPRESSION_GUIDE.md)  | [11 دستاویزات](#docs-compression) |
| coding tool یا omniroute CLI استعمال کرتے ہیں              | [CLI Integrations](docs/guides/CLI-INTEGRATIONS.md)         | [17 دستاویزات](#docs-cli)         |
| API کے خلاف build کر رہے ہیں                               | [API Reference](docs/reference/API_REFERENCE.md)            | [17 دستاویزات](#docs-api)         |
| OmniRoute کو extend کرنا یا اس کی traffic دیکھنا چاہتے ہیں | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 دستاویزات](#docs-extend)      |
| upstream traffic کو proxies کے ذریعے route کرنا چاہتے ہیں  | [Proxy گائیڈ](docs/ops/PROXY_GUIDE.md)                      | [6 دستاویزات](#docs-network)      |
| security کا جائزہ لے رہے ہیں                               | [Security Policy](SECURITY.md)                              | [17 دستاویزات](#docs-security)    |
| code سمجھنا چاہتے ہیں                                      | [Architecture](docs/architecture/ARCHITECTURE.md)           | [10 دستاویزات](#docs-internals)   |
| contribute کرنا چاہتے ہیں                                  | [Contributing](CONTRIBUTING.md)                             | [25 دستاویزات](#docs-project)     |
| assets سے متعلق notes تلاش کر رہے ہیں                      | [Flag icons](../../assets/flags/README.md)                  | [1 دستاویز](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### اگر آپ OmniRoute میں نئے ہیں

Install کریں، پہلے provider سے connect ہوں اور dashboard سیکھیں۔ موضوع: **شروعات کرنا**۔

| دستاویز                                                          | <img width="2000" height="0" alt=""> یہ کس سوال کا جواب دیتی ہے                           | فائل                                       |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------ |
| [دستاویزات کا index](../../README.md)                            | ارادے کے لحاظ سے منظم، دستاویزات کے پورے مجموعے کا قابلِ نیویگیشن index                    | `docs/README.md`                           |
| [Quick Start گائیڈ](docs/getting-started/QUICK-START.md)         | Install کریں، کسی اہل provider سے connect ہوں اور اپنے IDE کو OmniRoute کی طرف point کریں | `docs/getting-started/QUICK-START.md`      |
| [Providers گائیڈ](docs/getting-started/PROVIDERS-GUIDE.md)       | provider کیا ہوتا ہے اور AI models کو OmniRoute سے کیسے connect کیا جائے                  | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Free Tiers گائیڈ](docs/getting-started/FREE-TIERS-GUIDE.md)     | provider کی مفت رسائی کیسے کام کرتی ہے اور اسے ذمہ داری سے کیسے combine کیا جائے          | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo گائیڈ](docs/getting-started/AUTO-COMBO-GUIDE.md)     | OmniRoute کو ہر request کے لیے model منتخب کرنے دینے کا ابتدائی تعارف                     | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie Providers](docs/getting-started/WEB-COOKIE-GUIDE.md) | API key کے بجائے اپنے موجودہ browser session کے ذریعے AI service استعمال کریں             | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Self-Host گائیڈ](../../getting-started/SELF_HOST_GUIDE.md)      | Docker Compose کے ساتھ پانچ منٹ میں self-hosted deployment                                | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [User گائیڈ](docs/guides/USER_GUIDE.md)                          | Providers، combos، CLI integration اور deployment                                         | `docs/guides/USER_GUIDE.md`                |
| [Setup گائیڈ](docs/guides/SETUP_GUIDE.md)                        | ہر install method، CLI tool configuration، MCP/A2A setup اور timeout tuning               | `docs/guides/SETUP_GUIDE.md`               |
| [Features Gallery](docs/guides/FEATURES.md)                      | dashboard کے ہر section کا بصری جائزہ                                                     | `docs/guides/FEATURES.md`                  |
| [Tiers](docs/guides/TIERS.md)                                    | routing کے لیے providers کو تین معاشی tiers میں کیسے گروپ کیا جاتا ہے                     | `docs/guides/TIERS.md`                     |
| [Troubleshooting](docs/guides/TROUBLESHOOTING.md)                | عام مسائل اور ان کے حل، بشمول install warnings                                            | `docs/guides/TROUBLESHOOTING.md`           |
| [Uninstall گائیڈ](docs/guides/UNINSTALL.md)                      | ہر install method کے لیے صاف طریقے سے removal                                             | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### اگر آپ سرور deploy یا operate کر رہے ہیں

لیپ ٹاپ، VPS، کنٹینر پلیٹ فارم یا فون پر OmniRoute چلائیں اور اسے ترتیب دیں۔ موضوع: **انسٹال، تعینات اور ترتیب دیں**۔

| <img width="2000" height="0" alt=""> دستاویز                   | یہ کن سوالات کے جواب دیتی ہے                                                      | فائل                                      |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker گائیڈ](docs/guides/DOCKER_GUIDE.md)                    | Docker چلانا، Compose پروفائلز، Caddy HTTPS، ٹنلز اور امیج ٹیگز                   | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman گائیڈ](../../../contrib/podman/README.md)              | Podman compose اور Quadlet systemd انضمام، SELinux نوٹس                           | `contrib/podman/README.md`                |
| [ہیڈ لیس Linux VPS بنڈل](../../../contrib/vps/README.md)       | ڈیسک ٹاپ کے بغیر Linux VPS پر شائع شدہ سرور امیج چلائیں                           | `contrib/vps/README.md`                   |
| [Windows مددگار](../../../contrib/windows/README.md)           | Windows سورس چیک آؤٹ سے OmniRoute چلانے کے لیے ڈبل کلک اسکرپٹس                    | `contrib/windows/README.md`               |
| [VM تعیناتی](docs/ops/VM_DEPLOYMENT_GUIDE.md)                  | VM + nginx + Cloudflare تعیناتی، ابتدا سے انتہا تک                                | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io تعیناتی](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)          | مستقل اسٹوریج کے ساتھ Fly.io پر تعیناتی                                           | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes تعیناتی](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | k3s اور k8s کے لیے Kustomize اوورلیز، نیز ایک Helm چارٹ                           | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [ہیڈ لیس موڈ](../../guides/HEADLESS.md)                        | ڈیش بورڈ کے بغیر صرف `/v1/*` پراکسی چلائیں                                        | `docs/guides/HEADLESS.md`                 |
| [Electron ڈیسک ٹاپ گائیڈ](docs/guides/ELECTRON_GUIDE.md)       | Windows، macOS اور Linux کے لیے ڈیسک ٹاپ ایپ                                      | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron ایپ کا سورس](../../../electron/README.md)            | ڈیسک ٹاپ ریپر کیسے بنایا اور پیکیج کیا جاتا ہے                                    | `electron/README.md`                      |
| [Termux گائیڈ](docs/guides/TERMUX_GUIDE.md)                    | Android پر OmniRoute کو ہیڈ لیس سرور کے طور پر چلائیں                             | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA گائیڈ](docs/guides/PWA_GUIDE.md)                          | ڈیش بورڈ کو پروگریسو ویب ایپ کے طور پر انسٹال کریں                                | `docs/guides/PWA_GUIDE.md`                |
| [مقامی Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)   | میزبان پر چلنے والے Ollama کے ساتھ Docker میں OmniRoute                           | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)     | مقامی فراہم کنندہ کے طور پر Docker Model Runner استعمال کریں                      | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [براؤزر لاگ اِن کنٹینر](../../../docker/vnc-browser/README.md)  | ایسے فراہم کنندگان کے لیے الگ تھلگ براؤزر جنہیں تعامل پر مبنی ویب لاگ اِن درکار ہو | `docker/vnc-browser/README.md`            |
| [ریموٹ موڈ](docs/guides/REMOTE-MODE.md)                        | محدود دائرۂ کار والے ٹوکنز کے ساتھ اپنے لیپ ٹاپ CLI سے ریموٹ OmniRoute چلائیں     | `docs/guides/REMOTE-MODE.md`              |
| [ٹنلز گائیڈ](docs/ops/TUNNELS_GUIDE.md)                        | ٹنلز کے ذریعے مقامی سرور کو عوامی طور پر قابل رسائی بنائیں                        | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis پروڈکشن کنفیگریشن](docs/ops/REDIS_PRODUCTION_CONFIG.md) | کیشز، افینیٹی اور متعدد انسٹینس سیٹ اپس کے لیے اختیاری Redis                      | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Database گائیڈ](docs/ops/DATABASE_GUIDE.md)                   | اسکیما، مائیگریشنز اور ڈیٹابیس آپریشنز                                            | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite رن ٹائم](docs/ops/SQLITE_RUNTIME.md)                   | آغاز کے وقت SQLite ڈرائیور کیسے حل کیا جاتا ہے                                    | `docs/ops/SQLITE_RUNTIME.md`              |
| [ماحولیاتی متغیرات](docs/reference/ENVIRONMENT.md)             | ہر `.env` متغیر اور اس کی ڈیفالٹ قدر                                              | `docs/reference/ENVIRONMENT.md`           |
| [فیچر فلیگز](docs/reference/FEATURE_FLAGS.md)                  | رن ٹائم ٹوگلز اور انہیں تبدیل کرنے کا طریقہ                                       | `docs/reference/FEATURE_FLAGS.md`         |
| [مینجمنٹ توثیق](docs/guides/MANAGEMENT-AUTH.md)                | وہ چار اسناد کے خاندان جو مینجمنٹ روٹس کو مجاز بنا سکتے ہیں                       | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n گائیڈ](docs/guides/I18N.md)                              | 67 زبانوں کی معاونت، ترجمے کا ورک فلو اور RTL                                     | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### اگر آپ یہ کنٹرول کرنا چاہتے ہیں کہ درخواستیں کیسے روٹ کی جائیں

کمبوز، حکمت عملیاں، فال بیکس اور لچک کے تین طریقۂ کار۔ موضوع: **روٹنگ، کمبوز اور لچک**۔

| <img width="2000" height="0" alt=""> دستاویز                               | یہ کیا بتاتی ہے                                                                            | فائل                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [آٹو-کمبو انجن](docs/routing/AUTO-COMBO.md)                                | اسکورنگ عوامل، حکمتِ عملیاں، موڈ پیکس اور خودکار اصلاح                                      | `docs/routing/AUTO-COMBO.md`                    |
| [سبسکرپشن کو ترجیح دینے والی روٹنگ](docs/routing/SUBSCRIPTION_LADDER.md)   | ادائیگی والی کنکشنز سے پہلے پلان میں شامل کنکشنز کو ترجیح دینا                             | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                       | ایسے کسی بھی ہدف سے انکار کرنا جو قابلِ تصدیق طور پر مفت نہ ہو                              | `docs/routing/STRICT_ZERO_COST.md`              |
| [کوٹا شیئرنگ انجن](docs/routing/QUOTA_SHARE.md)                            | مشترکہ اکاؤنٹ کے وقت پر مبنی کوٹے کو کیز کے درمیان تقسیم کرنا                              | `docs/routing/QUOTA_SHARE.md`                   |
| [API-key کنکشن کی ترجیح](../../routing/API_KEY_CONNECTION_PREFERENCE.md)   | ہر پروجیکٹ کو فال بیک کے ساتھ اس کے اپنے بنیادی اکاؤنٹ پر روٹ کرنا                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [ماڈل کی نمائش کی اجازت/ممانعت فہرست](docs/routing/MODEL_EXPOSURE_LIST.md) | یہ منتخب کرنا کہ `/v1/models` کن ماڈلز کی تشہیر کرے                                        | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [ماڈل انٹیلیجنس](../../routing/MODEL_INTELLIGENCE.md)                      | روٹنگ میں استعمال ہونے والا ہجوم سے حاصل کردہ ELO معیار کا اشارہ                           | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [ریزننگ روٹنگ](docs/routing/REASONING_ROUTING.md)                          | ریزننگ کی ضروریات کے مطابق روٹ کرنے کے قواعد                                               | `docs/routing/REASONING_ROUTING.md`             |
| [ریزننگ ری پلے](docs/routing/REASONING_REPLAY.md)                          | فالو اَپ ٹرنز پر مطلوبہ فراہم کنندگان کو ریزننگ کا مواد دوبارہ بھیجنا                       | `docs/routing/REASONING_REPLAY.md`              |
| [متعین روٹنگ](../../routing/DETERMINISTIC_ROUTING.md)                      | خود میزبان انٹری کے لیے متعین حکمتِ عملیاں                                                  | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [خود میزبان OpenAI انٹری](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)       | `/v1/chat/completions` کو اپنے OpenAI-مطابق سرورز پر روٹ کرنا                              | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [درست خالی ٹرنز](../../routing/EMPTY_TURNS.md)                             | نظر آنے والے متن کے بغیر اسسٹنٹ ٹرنز کو محفوظ رکھنے کا طریقہ                               | `docs/routing/EMPTY_TURNS.md`                   |
| [افراتفری موڈ](docs/guides/CHAOS-MODE.md)                                  | ایک ہی ٹاسک بیک وقت متعدد فراہم کنندگان کو بھیجنا                                          | `docs/guides/CHAOS-MODE.md`                     |
| [تھنکنگ بجٹ](docs/guides/THINKING_BUDGET.md)                               | فراہم کنندگان تک پہنچنے کے راستے میں کلائنٹ کی تھنکنگ اور ریزننگ پیرامیٹرز کو دوبارہ لکھنا | `docs/guides/THINKING_BUDGET.md`                |
| [لچک پذیری کی رہنما](docs/architecture/RESILIENCE_GUIDE.md)                | سرکٹ بریکر، کنکشن کول ڈاؤن اور ماڈل لاک آؤٹ                                                | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [مطابقت پذیر روٹنگ](docs/architecture/ADAPTIVE_ROUTING.md)                 | روٹنگ ایونٹس، معیار کا فیڈبیک اور قابلِ وضاحتیت                                             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [داخلہ لینز](docs/architecture/admission-lanes.md)                         | دو لین سسٹمز، ہر ایک کو کنٹرول کرنے والے گیٹس اور ان کی رپورٹنگ کی جگہ                     | `docs/architecture/admission-lanes.md`          |
| [روٹنگ پالیسی](docs/OMNIROUTE_ROUTING_POLICY.md)                           | الاٹمنٹ، صحت، کوٹے اور تاخیر کے قواعد کے اطلاق کی ترتیب                                    | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [فراہم کنندہ فال اوور](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                | دوبارہ کوشش کے فیصلوں سے پہلے ناکامیوں کی درجہ بندی کیسے کی جاتی ہے                        | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [الاٹمنٹ ہینڈ آف](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                    | الاٹمنٹ بمقابلہ فراہم کنندہ کا کوٹا                                                        | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### اگر آپ اخراجات اور کوٹے کا سراغ رکھنا چاہتے ہیں

لاگت کا تخمینہ، کوٹے کی نگرانی، ٹیم کے بجٹس اور مفت درجے کا ڈیٹا۔ موضوع: **استعمال، کوٹا اور لاگت**۔

| <img width="2000" height="0" alt=""> دستاویز                              | یہ کس سوال کا جواب دیتی ہے                                                             | فائل                                       |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| [لاگت اور خرچ کی ٹریکنگ](docs/guides/COST_TRACKING.md)                    | درخواست کی لاگت کا تخمینہ، ریکارڈ اور رپورٹ کیسے تیار کی جاتی ہے                       | `docs/guides/COST_TRACKING.md`             |
| [استعمال، کوٹا اور خرچ](docs/guides/USAGE_QUOTA_GUIDE.md)                 | استعمال کے تجزیات، کوٹا کارڈز اور فی کلید حدود                                         | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [ٹیم کے لاگت مراکز](../../guides/TEAM_COST_CENTERS.md)                    | مشترکہ بجٹس کے ساتھ کلیدوں کو ایک بلنگ مالک کے تحت گروپ کرنا                           | `docs/guides/TEAM_COST_CENTERS.md`         |
| [کلیدی ٹیمپلیٹس](../../guides/KEY-TEMPLATES.md)                           | API کلید کی ترتیبات کے قابلِ دوبارہ استعمال، راز سے پاک اسنیپ شاٹس                      | `docs/guides/KEY-TEMPLATES.md`             |
| [کیش شدہ ان پٹ کی رپورٹنگ](../../ops/CACHED_INPUT_REPORTING.md)           | کیش سے پڑھے گئے ٹوکنز کو تجزیات میں کیسے دکھایا جاتا ہے                                | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [کوٹا ٹیلی میٹری](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                      | فراہم کنندہ کی کوٹا ٹیلی میٹری بمقابلہ اکاؤنٹنگ                                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [مفت درجات اور مفت ٹوکن بجٹ](docs/reference/FREE_TIERS.md)                | شائع شدہ کوٹے والے 34 پولز اور مفت رسائی والی کیٹلاگ کی 369 قطاریں                     | `docs/reference/FREE_TIERS.md`             |
| [مفت فراہم کنندگان کی درجہ بندیاں](docs/guides/FREE_PROVIDER_RANKINGS.md) | مفت فراہم کنندگان کے لیے Arena ELO درجہ بندیاں اور حقیقی ٹریفک کی قابلِ اعتماد کارکردگی | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [نگرانی اور آبزرویبلٹی](docs/ops/MONITORING_GUIDE.md)                     | صحت کے اینڈ پوائنٹس، میٹرکس اور لاگز                                                   | `docs/ops/MONITORING_GUIDE.md`             |
| [نگرانی اور لاگت کی نیویگیشن](docs/architecture/MONITORING_SECTIONS.md)   | نگرانی اور لاگت کے صفحات کی ساخت                                                       | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### اگر آپ کسی مخصوص فراہم کنندہ سے کنیکٹ کر رہے ہیں

فراہم کنندگان کا کیٹلاگ اور خصوصی سیٹ اپ والے فراہم کنندگان کے لیے رہنما۔ موضوع: **فراہم کنندگان**۔

| <img width="2000" height="0" alt=""> دستاویز                                     | یہ کس سوال کا جواب دیتی ہے                                                  | فائل                                               |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                       | رجسٹر کیے گئے ہر provider کا تیار کردہ کیٹلاگ                               | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Removed providers](docs/reference/REMOVED_PROVIDERS.md)                         | آپریٹر کی درخواست پر ہٹائے گئے providers                                    | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | JSON کے لیے محفوظ provider کی صلاحیتوں کا manifest                          | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Claude Code اکاؤنٹ کے ذریعے Claude ماڈلز فراہم کرنا                         | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Code setup token](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | `claude setup-token` ٹوکن کے ساتھ کنیکٹ کرنا                                | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | تصدیق شدہ claude.ai سیشن کے ذریعے OpenAI فارمیٹ میں درخواستیں               | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | ChatGPT Web کے ذریعے Codex Responses turns کو برج کرنا                      | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web persistent CDP profile](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | مستقل Chrome DevTools پروفائل دوبارہ استعمال کرنا                           | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server provider](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | OmniRoute کے ذریعے OpenAI Codex استعمال کرنے کے دو طریقے                    | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | تجرباتی Copilot provider اور اس سے متعلق پالیسی کی پابندیاں                 | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilot کے ذریعے OpenAI فارمیٹ میں درخواستیں                  | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API key and CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)               | IDE سیشن کے بغیر Cursor کو OmniRoute کے پیچھے رکھنا                         | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                              | OmniRoute کے کنٹینر میں چلنے پر Cursor provider کا سیٹ اپ                   | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor image generation](docs/providers/CURSOR_IMAGE.md)                        | `/v1/images/generations` پر Cursor پلان کی تصاویر                           | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                    | OmniRoute کے کنٹینر میں چلنے پر Zed اکاؤنٹ درآمد کرنا                       | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                  | Google One AI (Antigravity) اکاؤنٹس کنیکٹ کرنا                              | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro setup](docs/guides/KIRO_SETUP.md)                                          | Kiro (AWS پر میزبانی شدہ coding assistant) اکاؤنٹس شامل کرنا                | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouter کے Anthropic-compatible relay کو سیٹ اپ کرنا                    | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba and Qwen families](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibaba اور Qwen provider families کو کس طرح تقسیم کیا گیا ہے               | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | ChatPlayground کے Azure، LMSYS اور Perplexity endpoints کے ذریعے روٹنگ      | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | بیرونی طور پر میزبانی شدہ OpenAI-compatible gateway                         | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | managed MiniMax subscription gateway کے ذریعے چیٹ کی روٹنگ                  | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate and Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                | Free-LLM directory سے شامل کیے گئے چیٹ providers                            | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuth media](../../providers/grok-cli-media.md)                      | Grok Build کنکشن کے ذریعے تصاویر، ویڈیو اور آواز                            | `docs/providers/grok-cli-media.md`                 |
| [Grok image generation](../../guides/GROK_IMAGES.md)                             | `/v1/images/generations` پر Grok تصاویر                                     | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode image input](../../ops/ZCODE_IMAGES.md)                                   | ZCode executor کے لیے مقامی image blocks                                    | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | OmniRoute کے Anthropic endpoint کے ذریعے حقیقی Claude Code runtime چلائیں   | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                              | اختیاری fal ملٹی موڈل model APIs                                            | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                          | ایسے JSON endpoints کو مربوط کریں جو OpenAI format استعمال نہیں کرتے        | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)                | ایک فائل سے متعدد API-key connections بنائیں                                | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)         | web-provider sessions کو ہم آہنگ رکھیں                                      | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)         | Chrome extension اور loopback bridge جو session cookies کو ہم آہنگ کرتے ہیں | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                      | model شامل کرنے سے پہلے `omniroute models test-add` چلائیں                  | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### اگر آپ tokens محفوظ کرنا یا context شامل کرنا چاہتے ہیں

Prompt compression engines، context sources اور persistent memory۔ موضوع: **Compression، context اور memory**۔

| <img width="2000" height="0" alt=""> Document                                | یہ کس سوال کا جواب دیتا ہے                                           | File                                             |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | Modes، triggers اور proactive compression pipeline                   | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | Engine contracts، stacked pipelines اور dashboard/API/MCP surfaces   | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | Command-output compression، filters اور raw-output recovery          | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Caveman اور RTK کے لیے JSON rule-pack schemas                        | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Language detection اور Caveman rule-pack authoring                   | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | pipeline میں اپنا engine یا step شامل کریں                           | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | Claude-only context management کو Anthropic کے سپرد کریں             | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | FTS5 اور vectors کے ساتھ persistent conversational memory            | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | text files کی ایک منظور شدہ directory کو context کے طور پر ظاہر کریں | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | Notion workspace کو context source کے طور پر استعمال کریں            | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Obsidian vault کو context source کے طور پر استعمال کریں              | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### اگر آپ coding tool یا omniroute CLI استعمال کرتے ہیں

coding CLIs اور editors کو configure کریں، اور `omniroute` command استعمال کریں۔ موضوع: **CLI tools اور coding agents**۔

| <img width="2000" height="0" alt=""> دستاویز                                 | یہ کس سوال کا جواب دیتی ہے                                        | فائل                                          |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| [CLI انضمامات](docs/guides/CLI-INTEGRATIONS.md)                              | ہر معاون ٹول کے لیے `setup-*`، `configure` اور `run`              | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI ٹولز کا حوالہ](docs/reference/CLI-TOOLS.md)                             | کوڈنگ CLI اور ایڈیٹرز کے لیے فی ٹول سیٹ اپ نوٹس                   | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code کی تشکیل](docs/guides/CLAUDE-CODE-CONFIGURATION.md)             | Claude Code کو مقامی یا ریموٹ OmniRoute سے مربوط کرنا             | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI کی تشکیل](docs/guides/CODEX-CLI-CONFIGURATION.md)                 | OmniRoute کو بیک اینڈ کے طور پر استعمال کرتے ہوئے Codex CLI چلانا | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode انضمام](docs/frameworks/OPENCODE.md)                               | OpenCode کا OmniRoute کے کیٹلاگ کو پڑھنے کا طریقہ                 | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 پلگ اِن](docs/guides/OPENCODE-V2-PLUGIN.md)                      | `@omniroute/opencode-plugin-v2` کو انسٹال اور تشکیل دینا          | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 پیکیج](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 پلگ اِن کے لیے پیکیج README                            | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin پیکیج](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 پلگ اِن کے لیے پیکیج README                            | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider پیکیج](../../../@omniroute/opencode-provider/README.md)   | OpenCode کے لیے پرانا تشکیل جنریٹر                                | `@omniroute/opencode-provider/README.md`      |
| [OpenCode سیشن شناخت](../../reference/OPENCODE-SESSION-IDENTITY.md)          | مختلف مراحل کے دوران OpenCode گفتگو کی IDs برقرار رکھنے کا طریقہ  | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)          | VS Code کے مقامی Copilot Chat سلیکٹر میں OmniRoute ماڈلز          | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI ساتھی](../../guides/CLI-COMPANION.md)                                   | CLI کے لیے صرف نقل کرنے والا ڈیش بورڈ ساتھی                       | `docs/guides/CLI-COMPANION.md`                |
| [CLI ماڈل کیٹلاگ](../../guides/CLI-MANUAL-MODELS.md)                         | کیٹلاگ پڑھنا اور CLI سے دستی ماڈل میٹا ڈیٹا کا نظم کرنا           | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI لانچ معاہدے](docs/guides/CLI-LAUNCH-CONTRACTS.md)                       | CLI IDs، لانچ اور تشکیل کے لیے مشترکہ مینی فیسٹ                   | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI اسموک ٹیسٹس](../../guides/CLI-SMOKE-TESTS.md)                           | انسٹال شدہ کوڈنگ CLI کے لیے الگ تھلگ ہارنس                        | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI تشکیل کے پیش مناظر](../../security/CLI-CONFIGURATION.md)                | تشکیل کے پیش مناظر اور تحریروں کی اجازت دینے کا طریقہ             | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI machine-ID ٹوکن](docs/security/CLI_TOKEN.md)                            | CLI کمانڈز مقامی مینجمنٹ API سے تصدیق کیسے کرتے ہیں               | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### اگر آپ API کے ساتھ تعمیر کر رہے ہیں

HTTP API، OpenAPI، MCP، A2A، ACP اور کلاؤڈ ایجنٹس۔ موضوع: **APIs اور ایجنٹ پروٹوکولز**۔

| <img width="2000" height="0" alt=""> دستاویز                         | یہ کس سوال کا جواب دیتی ہے                                            | فائل                                       |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ |
| [API حوالہ](docs/reference/API_REFERENCE.md)                         | عوامی `/v1` سطح اور سب سے زیادہ استعمال ہونے والے انتظامی اینڈپوائنٹس | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI تفصیلات](../../openapi.yaml)                                | مشین کے ذریعے قابلِ مطالعہ OpenAPI 3.1 تفصیلات                         | `docs/openapi.yaml`                        |
| [OpenAI مطابقت](../../reference/OPENAI_COMPATIBILITY.md)             | `/v1` پر OpenAI طرز کی کلائنٹ API                                     | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings رن بُک](docs/reference/EMBEDDINGS.md)                     | `POST /v1/embeddings` کے لیے آپریٹر کے نوٹس                           | `docs/reference/EMBEDDINGS.md`             |
| [فوری آغاز کے کوڈ کی مثالیں](../../../examples/quickstart/README.md) | کاپی پیسٹ کے لیے Python، Node.js، PHP اور cURL اسکرپٹس                | `examples/quickstart/README.md`            |
| [Relay بیک اینڈ حکمتِ عملی](docs/reference/RELAY_BACKEND_STRATEGY.md) | `/api/v1/relay/chat/completions` کے لیے Relay کے تین طریقے            | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay خرابیوں کا ازالہ](docs/reference/RELAY_TROUBLESHOOTING.md)    | Vercel، Deno اور Cloudflare Relay کے مسائل                            | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server گائیڈ](docs/frameworks/MCP-SERVER.md)                    | تنصیب، ٹرانسپورٹس اور 129 ٹولز کا حوالہ                               | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](../../../open-sse/mcp-server/README.md)          | MCP tools، IDE configs، Python/TS/Go clients                          | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)               | دستاویز سے Markdown بنانے والے MCP Server کا انضمام                   | `docs/integrations/MARKITDOWN_MCP.md`      |
| [انضمامات کا اشاریہ](../../integrations/README.md)                   | بیرونی سروسز اور وہ ٹولز جو OmniRoute کے ساتھ مربوط ہوتے ہیں          | `docs/integrations/README.md`              |
| [A2A Server گائیڈ](docs/frameworks/A2A-SERVER.md)                    | ایجنٹ کارڈ، ٹاسکس، مہارتیں اور اسٹریمنگ                               | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                  | JSON-RPC 2.0 پروٹوکول، مہارتیں اور ٹاسک مینجمنٹ                       | `src/lib/a2a/README.md`                    |
| [ایجنٹ پروٹوکولز گائیڈ](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)    | A2A، ACP یا کلاؤڈ ایجنٹس کب استعمال کرنے ہیں                          | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                        | Agent Client Protocol رجسٹری اور CLI لانچرز                           | `docs/frameworks/ACP.md`                   |
| [کلاؤڈ ایجنٹس](docs/frameworks/CLOUD_AGENT.md)                       | Codex Cloud، Cursor، Devin اور Jules کو مربوط کرنا                    | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                        | IDE ایجنٹ کے HTTPS ٹریفک کو OmniRoute کے ذریعے دوبارہ روٹ کرنا        | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### اگر آپ OmniRoute کو وسعت دینا یا اس کی ٹریفک کی نگرانی کرنا چاہتے ہیں

پلگ اِنز، مہارتیں، ایمبیڈڈ سروسز، ویب ہُکس، ایکسپورٹس اور اسٹوڈیوز۔ موضوع: **وسعت دیں اور مشاہدہ کریں**۔

| <img width="2000" height="0" alt=""> دستاویز                            | یہ کس سوال کا جواب دیتی ہے                                          | فائل                                     |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| [پلگ اِن مارکیٹ پلیس](docs/frameworks/PLUGIN_MARKETPLACE.md)             | خود کفیل سرور پلگ اِنز اور انہیں انسٹال کرنے کا طریقہ                | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI پلگ اِن سسٹم](docs/frameworks/PLUGINS.md)                           | `omniroute` CLI کو `omniroute-cmd-*` پلگ اِنز کے ساتھ توسیع دیں      | `docs/frameworks/PLUGINS.md`             |
| [پلگ اِن SDK](docs/frameworks/PLUGIN_SDK.md)                             | پلگ اِن API کا حوالہ                                                 | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse پلگ اِن کی مثال](../../../examples/plugins/langfuse/README.md) | ہر روٹ کی گئی تکمیل کے لیے Langfuse ٹریسز جاری کریں                 | `examples/plugins/langfuse/README.md`    |
| [Skills فریم ورک](docs/frameworks/SKILLS.md)                            | ماڈلز اور آپریٹرز کے لیے دوبارہ قابلِ استعمال صلاحیتیں               | `docs/frameworks/SKILLS.md`              |
| [Agent Skills کیٹلاگ](docs/frameworks/AGENT-SKILLS.md)                  | ایسی SKILL.md فائلیں جو ایجنٹس کو OmniRoute استعمال کرنا سکھاتی ہیں | `docs/frameworks/AGENT-SKILLS.md`        |
| [ایمبیڈڈ سروسز](docs/frameworks/EMBEDDED-SERVICES.md)                   | ایسے سائیڈ کار ٹولز جنہیں OmniRoute انسٹال اور زیرِ نگرانی رکھتا ہے  | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [راؤٹر بیک اینڈز](docs/architecture/ROUTER_BACKENDS.md)                 | مقامی، Bifrost، CLIProxy اور دیگر بیک اینڈز کے لیے معاہدہ           | `docs/architecture/ROUTER_BACKENDS.md`   |
| [ویب ہُکس](docs/frameworks/WEBHOOKS.md)                                  | پلیٹ فارم ایونٹس پر HTTP ویب ہُکس                                    | `docs/frameworks/WEBHOOKS.md`            |
| [لاگ ایکسپورٹ](docs/frameworks/LOG-EXPORT.md)                           | کال لاگز کو مسلسل اینالیٹکس اسٹورز میں ایکسپورٹ کرنا                | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | روٹنگ اور ماڈل کے معیار کی بینچ مارکنگ                              | `docs/frameworks/EVALS.md`               |
| [ٹریفک انسپکٹر](docs/frameworks/TRAFFIC_INSPECTOR.md)                   | LLM سے آگاہ HTTPS ٹریفک ڈیبگر                                       | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | ڈیش بورڈ پلے گراؤنڈ                                                 | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | ایک ہی اسٹوڈیو میں ویب سرچ اور فِچ فراہم کنندگان                     | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | اختیاری دستخط شدہ مفت ماڈلز کے کیٹلاگ کی اوورلے                     | `docs/frameworks/RADAR.md`               |
| [گیمیفیکیشن](docs/frameworks/GAMIFICATION.md)                           | مقامی XP، مسلسل سلسلے اور لیڈر بورڈز                                | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### اگر آپ پراکسیز کے ذریعے اپ اسٹریم ٹریفک روٹ کرتے ہیں

آؤٹ باؤنڈ پراکسیز، پراکسی پولز اور ایگریس کنٹرولز۔ موضوع: **پراکسیز اور نیٹ ورک**۔

| <img width="2000" height="0" alt=""> دستاویز                     | یہ کس سوال کا جواب دیتی ہے                            | فائل                                 |
| ---------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------ |
| [پراکسی گائیڈ](docs/ops/PROXY_GUIDE.md)                          | اپ اسٹریم ٹریفک کے لیے HTTP، HTTPS اور SOCKS5 پراکسیز | `docs/ops/PROXY_GUIDE.md`            |
| [نامزد بلک پراکسی امپورٹ](../../ops/PROXY_BULK_IMPORT.md)        | ایک ہی بار میں متعدد نامزد پراکسیز پیسٹ کریں          | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [پراکسی پے لوڈ ٹریفک](../../ops/PROXY_PAYLOAD_TRAFFIC.md)        | فی پراکسی اپ لوڈ اور ڈاؤن لوڈ پے لوڈ کاؤنٹرز          | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [مقامی پراکسی-کور کنفیگریشن](../../routing/PROXY_CORE_CONFIG.md) | سبسکرپشن سے مقامی کور کنفیگ تیار کریں                 | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [مفت پراکسیز API](docs/reference/FREE_PROXIES_API.md)            | منتخب کردہ مفت پراکسی پول اور اس کا API               | `docs/reference/FREE_PROXIES_API.md` |
| [ایگریس IP فیملی پالیسی](docs/security/EGRESS_POLICY.md)         | فی پراکسی IPv4 یا IPv6 کو لازمی بنائیں                | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### اگر آپ سیکیورٹی کا جائزہ لے رہے ہیں

تصدیق، حفاظتی پابندیاں، ہارڈننگ اور سپلائی چین۔ موضوع: **سیکیورٹی اور تعمیل**۔

| <img width="2000" height="0" alt=""> دستاویز                       | یہ کس سوال کا جواب دیتی ہے                                     | فائل                                      |
| ------------------------------------------------------------------ | -------------------------------------------------------------- | ----------------------------------------- |
| [سیکیورٹی پالیسی](SECURITY.md)                                     | کمزوریوں کی رپورٹنگ اور معاونت یافتہ ورژنز                     | `SECURITY.md`                             |
| [گارڈ ریلز](docs/security/GUARDRAILS.md)                           | PII، پرامپٹ انجیکشن اور موڈیلیٹی گارڈ ریلز                     | `docs/security/GUARDRAILS.md`             |
| [Inference auth posture](../../security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` اور inference endpoints کو کیسے محدود کیا جاتا ہے | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Authorization Guide](docs/architecture/AUTHZ_GUIDE.md)            | روٹ سے آگاہ، fail-closed authorization pipeline                | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Route guard tiers](docs/security/ROUTE_GUARD_TIERS.md)            | management routes کے لیے تحفظ کی تین سطحیں                     | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                        | client API کے لیے Microsoft Entra ID tokens                    | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                      | کون سے browser origins responses پڑھ سکتے ہیں                  | `docs/security/CORS.md`                   |
| [Compliance & Audit](docs/security/COMPLIANCE.md)                  | انتظامی اور provider actions کے لیے audit records              | `docs/security/COMPLIANCE.md`             |
| [Stealth Guide](docs/security/STEALTH_GUIDE.md)                    | TLS اور header fingerprint handling                            | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY decrypt](docs/security/MITM-TPROXY-DECRYPT.md)        | proxy settings کو نظرانداز کرنے والے CLIs کے لیے شفاف capture  | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Ban detection](docs/security/BAN_DETECTION.md)                    | upstream errors سے account bans کا پتا لگانا                   | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                | agentrouter upstream پر keyword-based content filter           | `docs/security/AGENTROUTER_WAF.md`        |
| [Error sanitization](docs/security/ERROR_SANITIZATION.md)          | stack traces کو responses سے باہر رکھنا                        | `docs/security/ERROR_SANITIZATION.md`     |
| [Public credentials](docs/security/PUBLIC_CREDS.md)                | public upstream OAuth values کو کیسے شامل کیا جاتا ہے          | `docs/security/PUBLIC_CREDS.md`           |
| [Supply chain](docs/security/SUPPLY_CHAIN.md)                      | npm اور Docker کے لیے provenance اور integrity gates           | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev findings](docs/security/SOCKET_DEV_FINDINGS.md)        | supply-chain findings کے لیے Maintainer attestation            | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS security baseline](../../security/LTS_SECURITY_BASELINE.md)   | v3.9.x LTS line کے لیے سیکیورٹی کی تیاری                       | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### اگر آپ کوڈ کو سمجھنا چاہتے ہیں

سسٹم کیسے ترتیب دیا گیا ہے اور اسے کیسے تبدیل کیا جائے۔ موضوع: **Architecture اور internals**۔

| <img width="2000" height="0" alt=""> دستاویز                                  | یہ کس سوال کا جواب دیتی ہے                          | فائل                                                |
| ----------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| [Architecture](docs/architecture/ARCHITECTURE.md)                             | System architecture، data flow اور internals        | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase Documentation](docs/architecture/CODEBASE_DOCUMENTATION.md)         | repository میں موجود چیزوں کا walkthrough           | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository Map](docs/architecture/REPOSITORY_MAP.md)                         | code کا ہر حصہ کہاں موجود ہے                        | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse architecture](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)             | streaming engine workspace                          | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Modification scenarios](../../architecture/MODIFICATION_SCENARIOS.md)        | عام تبدیلیوں کے لیے step-by-step recipes            | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Design System](docs/architecture/DESIGN_SYSTEM.md)                           | بصری شناخت اور vendored UI kit                      | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistence boundary ADR](docs/architecture/persistence-backend-boundary.md) | `src/lib/db/` کے پیچھے pluggable persistence        | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster decisions](docs/architecture/cluster-decisions.md)                   | optional sidecar profiles کی تجویز                  | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternatives](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)     | دیگر open-source routers کے ساتھ feature comparison | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagrams](../../diagrams/README.md)                                          | Mermaid sources اور exported SVGs                   | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### اگر آپ تعاون کرنا چاہتے ہیں

کام project میں کیسے شامل ہوتا ہے اور releases کیسے تیار کی جاتی ہیں۔ موضوع: **Contributing، quality اور releases**۔

| <img width="2000" height="0" alt=""> دستاویز                              | یہ کس سوال کا جواب دیتی ہے                              | فائل                                             |
| ------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------ |
| [شراکت کا طریقہ](CONTRIBUTING.md)                                         | ترقیاتی سیٹ اپ اور رہنما اصول                           | `CONTRIBUTING.md`                                |
| [ضابطۂ اخلاق](CODE_OF_CONDUCT.md)                                         | شراکت داروں کا عہد                                      | `CODE_OF_CONDUCT.md`                             |
| [تبدیلیوں کا ریکارڈ](CHANGELOG.md)                                        | ہر ورژن کی ریلیز کی تاریخ                               | `CHANGELOG.md`                                   |
| [روڈمیپ](../../../ROADMAP.md)                                             | v3.9.0 LTS اور اس کے بعد کے لیے منصوبہ بند سنگِ میل      | `ROADMAP.md`                                     |
| [ڈیولپر ماحول](docs/DEVELOPER-ENVIRONMENT.md)                             | ترقی کے دوران مقامی `.env` کا رویہ اور راز              | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [شراکت کا سنہری راستہ](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)              | PR کے لیے سب سے چھوٹا قابلِ اعتماد ترقیاتی چکر           | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [برانچنگ اور ریلیز ماڈل](docs/ops/BRANCHING_MODEL.md)                     | PRs کہاں بھیجے جائیں اور `main` اور ٹیگز کا کیا مطلب ہے | `docs/ops/BRANCHING_MODEL.md`                    |
| [ورک ٹری کی علیحدگی](../../ops/WORKTREE_ISOLATION.md)                     | ہر کام کے لیے ایک ورک ٹری اور برانچ                     | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [سخت قواعد](../../ops/HARD_RULES_DETAIL.md)                               | منصوبے کے سخت قواعد کا مکمل متن اور جواز                | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main کے لیے برانچ تحفظ](docs/ops/BRANCH_PROTECTION_MAIN.md)              | مطلوبہ حفاظتی ترتیبات                                   | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                     | منصوبے کی اپنی مرج قطار                                 | `docs/ops/OMNI_QUEUE.md`                         |
| [مرج ٹرین رن بُک](docs/ops/MERGE_TRAIN.md)                                 | مرج قطار اور دستی مرج ٹرین کا طریقۂ کار                 | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay انضمامی قطار](../../ops/RELAY_INTEGRATION_QUEUE.md)                | پہلے سے مرکب انضمامات کے لیے اختیاری قطار کا قاعدہ      | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [معیار کے دروازے](docs/architecture/QUALITY_GATES.md)                     | CI کے ہر معیار کے دروازے                                | `docs/architecture/QUALITY_GATES.md`             |
| [معیار کے دروازے کی رہنما کتاب](docs/ops/QUALITY_GATE_PLAYBOOK.md)        | دروازہ نظام کے جائزے اور نقل کے لیے رہنما               | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [معیاری شواہد کا معاہدہ](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | ریلیز قبولیت رپورٹ کا ورژن شدہ فارمیٹ                   | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [کوریج منصوبہ](docs/ops/COVERAGE_PLAN.md)                                 | ٹیسٹ کوریج کی حکمتِ عملی                                 | `docs/ops/COVERAGE_PLAN.md`                      |
| [بلڈ انتباہات](../../ops/BUILD_WARNINGS.md)                               | متوقع بلڈ انتباہات اور Bun کی خرابیوں کا ازالہ          | `docs/ops/BUILD_WARNINGS.md`                     |
| [ریلیز چیک لسٹ](docs/ops/RELEASE_CHECKLIST.md)                            | ریلیز سے قبل توثیق کے مراحل                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                | قطار اور ریلیز برانچ کو گرین رکھنا                      | `docs/ops/RELEASE_GREEN.md`                      |
| [ریلیز حکمتِ عملی](../../ops/RELEASE_STRATEGY.md)                          | LTS ریل، چینلز اور لیبلز                                | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                           | v3.8.59 کے اختتام پر مینٹینر کی فیصلہ جاتی چیک لسٹ      | `docs/ops/LTS_GO_NO_GO.md`                       |
| [کارکردگی کی بنیادی سطح](../../ops/PERF_BASELINE.md)                      | LTS ریل کے لیے قابلِ تکرار کارکردگی کی بنیادی سطح        | `docs/ops/PERF_BASELINE.md`                      |
| [ہم سطحی توثیقی مجموعہ](docs/ops/HOMOLOGATION.md)                         | حقیقی ماحول میں E2E توثیق                               | `docs/ops/HOMOLOGATION.md`                       |
| [رنر باکس آپریشنز](docs/ops/RUNNER_BOX.md)                                | خود میزبان CI رنر آپریشنز                               | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### اگر آپ اثاثوں کے نوٹس تلاش کر رہے ہیں

`docs/` میں رکھے گئے تصویری اثاثوں کے بارے میں نوٹس۔ موضوع: **کام کے ریکارڈ**۔

| دستاویز                                        | <img width="2000" height="0" alt=""> یہ کس سوال کا جواب دیتی ہے | فائل                          |
| ---------------------------------------------- | --------------------------------------------------------------- | ----------------------------- |
| [پرچم کے آئیکنز](../../assets/flags/README.md) | زبان کے انتخاب کنندہ کے ذریعے استعمال ہونے والے ملکی پرچم       | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# سرفہرست شراکت دار

> OmniRoute ایک پُرجوش اوپن سورس کمیونٹی کی تشکیل ہے۔ ان افراد نے ایسی غیر معمولی شراکتیں کی ہیں جو منصوبے کے معیار، استحکام اور رسائی پر براہِ راست اثرانداز ہوتی ہیں۔ **شکریہ۔**

<a id="external-contributors-by-merged-pull-requests"></a>

### ضم شدہ پل ریکوئسٹس کے لحاظ سے بیرونی معاونین

<table>
  <tr><th align="center">درجہ</th><th align="left">معاون</th><th align="center">ضم شدہ PRs</th><th align="right">~تبدیل شدہ لائنیں</th></tr>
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

<sub>2026-11-16 15:55:12 UTC کو <code>release/v3.8.54</code> پر مردم شماری کی گئی اور 2026-11-17 00:12 UTC پر بعد میں ہونے والے انضمامات کے لیے دوبارہ جانچ کی گئی۔ صفحہ وار GitHub GraphQL مردم شماری میں 10,685 ضم شدہ PRs شامل ہیں: 4,399 ریپوزٹری کے مالک کی جانب سے، 249 Dependabot کی جانب سے، 6 دیگر بوٹس/ایپس کی جانب سے، اور <b>922 منفرد معاونین کی جانب سے 6,031 بیرونی PRs</b>۔ “تبدیل شدہ لائنیں” GitHub کی additions + deletions ہیں، جنہیں اس جدول میں شمار کیے گئے ہر PR کے لیے 2026-11-17 کو پڑھا گیا، اور ان میں تیار کردہ فائلیں، lockfiles، کیٹلاگز، تراجم اور دستاویزات شامل ہیں؛ یہ churn ہے، مصنف کی LOC نہیں۔ اس جدول میں موجود 2,716 PRs میں سے 46 میں GitHub diffs کی تعداد 500,000 لائنوں سے زیادہ بتائی گئی ہے (مثلاً #13399، جو ایک واحد provider addition ہے، 2,347 تبدیل شدہ فائلیں دکھاتا ہے)، جس سے اوپر دیے گئے کئی مجموعے بڑھ جاتے ہیں۔ برابر نتائج کو مشترکہ درجہ دیا گیا ہے۔</sub>

<a id="github-attributed-commits"></a>

### GitHub سے منسوب commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHub سے منسوب 429 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHub سے منسوب 345 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHub سے منسوب 230 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 222 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 202 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 137 کمٹ</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 128 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 117 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 108 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 75 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 70 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 69 کمٹ</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 68 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 68 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 62 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 51 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 49 کمٹ</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHub سے منسوب 49 کمٹ</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTC پر دوبارہ جانچ کی گئی: GitHub سے منسوب کمٹ، repository Contributors API کی جانب سے <code>release/v3.8.54</code> ڈیفالٹ برانچ کے لیے رپورٹ کیے گئے ہیں۔ API نے 944 شناختیں واپس کیں (430 صارفین، 2 بوٹس، 512 گمنام)؛ اس جدول میں مینٹینر، بوٹس اور گمنام شناختیں شامل نہیں ہیں، اور مقابلے میں برابر نتائج برقرار رکھے گئے ہیں۔ یہ اوپر دی گئی merged-PR درجہ بندی اور نیچے دی گئی Git-metadata مردم شماری، دونوں سے الگ ہے۔</sub>

> 🙏 ان معاونین کی خصوصیات، بگ فکسز، اور بنیادی ڈھانچے میں کی گئی بہتریاں اس چیز کا **مرکزی حصہ** ہیں جو OmniRoute کو قابلِ اعتماد اور خصوصیات سے بھرپور بناتی ہیں۔ ہر پل ریکویسٹ، ہر ٹیسٹ کیس، اور ہر i18n ترجمہ فائل اہم ہے۔ اوپن سورس انہی جیسے لوگوں کی کاوشوں سے تشکیل پاتا ہے۔

</div>

---

<br/>

<a id="sponsors"></a>

## اسپانسرز

<div align="center">

ان لوگوں کا دل کی گہرائیوں سے شکریہ جو اپنی جیب سے OmniRoute کی معاونت کرتے ہیں — ہر تعاون اس منصوبے کو مفت، خودمختار اور رواں رکھنے میں مدد دیتا ہے۔

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 فعال ماہانہ اسپانسر</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 فعال ماہانہ اسپانسر</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 فعال یک وقتی اسپانسر</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 فعال یک وقتی اسپانسر</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 سابقہ ماہانہ معاون</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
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
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 سابقہ یک وقتی معاون</sub>
    </td>
  </tr>
</table>

<sub>… اور وہ دیگر افراد بھی جو نجی رہنا پسند کرتے ہیں 💛</sub>

<sub>عوامی GitHub Sponsors کی 2026-11-17 کو GitHub Sponsors GraphQL API کے ذریعے دوبارہ تصدیق کی گئی: مجموعی طور پر 17 میں سے 13 عوامی اسپانسرشپس (4 فعال، 9 سابقہ)۔ GitHub کی <code>isActive</code> حیثیت اوپر دیے گئے فعال لیبلز کا تعین کرتی ہے؛ سابقہ عوامی یک وقتی معاونین کا شکریہ ادا کرنا جاری ہے، جبکہ نجی اسپانسرز گمنام رہتے ہیں۔ Ko-fi، Buy Me a Coffee، Liberapay، PIX اور کرپٹو عطیات شامل نہیں کیے گئے کیونکہ ان کا کوئی عوامی اسپانسر ریکارڈ موجود نہیں ہے۔</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 اسپانسر بنیں →</a></b> — ہر ڈالر OmniRoute کو مفت اور خودمختار رکھنے میں مدد دیتا ہے۔

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ معاونین

</div>

[![معاونین](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17 کو <code>release/v3.8.54</code> کمٹ <code>a9539085bd</code> پر آڈٹ کیا گیا (13,520 کمٹس، مکمل تاریخ): <b>1,317 معمول پر لائی گئی انسانی Git شناختیں</b> — 943 کمٹ مصنفین کے طور پر ظاہر ہوتی ہیں (مینٹینر سمیت) اور 374 صرف واضح <code>Co-authored-by</code> ٹریلرز میں موجود ہیں۔ مردم شماری میں <code>.mailmap</code> کا اطلاق کیا گیا ہے، ای میل پتوں کا موازنہ حروف کے بڑے یا چھوٹے ہونے سے قطع نظر کیا گیا ہے، عددی اور سادہ GitHub noreply پتوں کو صرف اس وقت یکجا کیا گیا ہے جب وہ ایک ہی ہینڈل کو ظاہر کرتے ہوں، 138 بوٹ/ایجنٹ/سروس/عارضی شناختوں اور ایسے ٹریلر اقدار کو خارج کیا گیا ہے جو ای میل پتے نہیں ہیں، اور عام ای میل پتوں کو محض اس لیے یکجا نہیں کیا گیا کہ ان کے ڈسپلے نام ایک جیسے ہیں۔ پچھلا عدد (<code>1c7135e0fb</code> پر 1,074) ایسی تاریخ پر ناپا گیا تھا جس میں اس کمٹ کے 12,041 کمٹس میں سے صرف 7,972 موجود تھے؛ <code>1c7135e0fb</code> کی مکمل تاریخ پر اس طریقے کو دوبارہ چلانے سے تعداد 1,235 بنتی ہے، لہٰذا اس کے بعد کا اضافہ نئے معاونین کی وجہ سے ہے، کسی زیادہ ڈھیلے طریقے کی وجہ سے نہیں۔ اوپر دی گئی تصویر GitHub Contributors API (944 شناختیں) سے حاصل کی گئی ہے اور Git مردم شماری کے مقابلے میں کم چہرے دکھاتی ہے۔</sub>

<a id="how-to-contribute"></a>

### تعاون کیسے کریں

1. ریپوزٹری کو فورک کریں
2. **فعال** `release/vX.Y.Z` ٹِپ سے برانچ بنائیں (`main` سے نہیں) — [برانچنگ اور ریلیز ماڈل](docs/ops/BRANCHING_MODEL.md) دیکھیں
3. اپنی فیچر برانچ بنائیں (`git checkout -b feat/amazing-feature`)
4. اپنی تبدیلیاں کمٹ کریں (`git commit -m 'feat: add amazing feature'`)
5. برانچ پر پُش کریں (`git push origin feat/amazing-feature`)
6. **base = اسی `release/vX.Y.Z` برانچ** کے ساتھ پل ریکویسٹ کھولیں

تفصیلی رہنما خطوط کے لیے [CONTRIBUTING.md](CONTRIBUTING.md) دیکھیں۔

<a id="releasing-a-new-version"></a>

### نیا ورژن جاری کرنا

```bash
# ریلیز بنائیں — npm publish خودکار طور پر ہو جاتا ہے
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## ستارے

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="ستار ہسٹری چارٹ" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## اعترافات

OmniRoute دیو قامت منصوبوں کے کندھوں پر قائم ہے۔ اس کا آغاز **[9router](https://github.com/decolua/9router)** کے فورک اور Go منصوبے **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** کے TypeScript پورٹ کے طور پر ہوا — اور وہاں سے نیچے دیا گیا ہر ذیلی نظام کسی ایسے اوپن سورس منصوبے سے متاثر ہوا جس نے یہ کام پہلے انجام دیا تھا۔ ہر منصوبے نے OmniRoute کے ایک ٹھوس حصے کی تشکیل میں کردار ادا کیا۔ یہ ان سب کے لیے ہمارا شکریہ ہے۔ 🙏

> ⭐ ستاروں کی تعداد 16 نومبر 2026 کو GitHub کی REST API سے تصدیق شدہ ہے — ان منصوبوں کو جا کر ستارہ دیں۔ تعداد ایک مخصوص تاریخ کا درست عکس ہے اور وقت کے ساتھ فطری طور پر تبدیل ہوگی۔ اس تاریخ کو GrokBridge نے HTTP 404 واپس کیا؛ اس کا انتساب برقرار رکھا گیا ہے۔

<a id="lineage--gateway"></a>

### نسب اور گیٹ وے

<table>
  <tr><th align="left">منصوبہ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>وہ اصل منصوبہ جس پر یہ فورک بنایا گیا ہے — یہاں اسے ملٹی موڈل APIs اور مکمل TypeScript ازسرِنو تحریر کے ساتھ توسیع دی گئی ہے۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>وہ Go نفاذ جس نے اس JavaScript / TypeScript پورٹ کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>وہ AI گیٹ وے جس کا عوامی قیمتوں کا ڈیٹاسیٹ ہماری لاگت سے باخبر رکھنے والی ہم زمانی کو ڈیٹا فراہم کرتا ہے، اور جس کے فراہم کنندہ کو معمول پر لانے کے ماڈل نے ہماری روٹنگ کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT ماخذ کو vendored ChatGPT Web → Codex Responses برج میں ڈھالا گیا، جس میں براؤزر-سیشن، رسپانس-فریمنگ، استعمال اور ویب-سرچ اڈاپٹرز شامل ہیں۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>اس کے پیٹرنز کو اسٹریم کی بحالی، no-thinking aliases، فال بیک ویب سرچ، سلائیڈنگ-ونڈو حدود، لاگ ریڈیکشن اور مضبوط لانچر فلو میں پورٹ کیا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer کے ٹول-چوائس، آؤٹ پٹ-کنسٹرینٹ اور ٹول-کمیٹ پیٹرنز کو مقامی Cursor executor میں ڈھالا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>نئے لاگ اِن اور refresh-token گردش کے پیٹرنز کو Codex OAuth کی دوبارہ توثیق میں پورٹ کیا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code سے ہم آہنگ ٹرانسفارم ڈیفالٹس اور بلنگ-ہیڈر کے رویے کو OmniRoute کے config-driven برج میں عمومی شکل دی گئی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>اس کی Grok ماڈل میپنگز، جعلی-TypeError Statsig جنریٹر، درخواست اور ڈیوائس ڈیفالٹس، اور NDJSON رسپانس پروسیسر کو OmniRoute کے Grok Web executor میں بامعنی طور پر ڈھالا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged کے پیچھے بنیادی بالواسطہ کوڈ ماخذ؛ اس کے ماڈل، ہیڈر، پے لوڈ، Statsig اور پروسیسر کے نفاذ Grok Web نسب میں محفوظ ہیں۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok پے لوڈ اور ڈیوائس ڈیفالٹس، Statsig جنریٹر، اور <code>result.response</code> پروسیسر کے لیے بنیادی MIT ماخذ، جو TQZHR اور grok2api-merged کے ذریعے منتقل ہوا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged کی جانب سے اس کے proxy-pool پرت کے لیے ایک بالواسطہ ماخذ کے طور پر کریڈٹ کیا گیا؛ OmniRoute اس نسب کے نوٹس کو محفوظ رکھتا ہے، لیکن اپنے محدود Grok Web executor میں proxy-pool پورٹ کا دعویٰ نہیں کرتا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>اس کے cookie-authenticated Grok پراکسی اور <code>result.response.token</code> اسٹریمنگ پیٹرن نے OmniRoute کے Grok Web ٹرانسپورٹ کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>اس کے اصل Grok Web نفاذ سے اس کے HTTP/براؤزر اپ اسٹریم ڈیزائن کے لیے رجوع کیا گیا؛ اس کا براہِ راست HTTP راستہ GrokProxy سے ماخوذ ہے، اس لیے کسی آزاد کوڈ پورٹ کا دعویٰ نہیں کیا جاتا۔</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### سیاق و سباق اور ٹوکن کمپریشن — انجن

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>وائرل "جب کم ٹوکن سے کام ہو جائے تو زیادہ ٹوکن کیوں استعمال کریں" پروجیکٹ — اس کا غار کے انسان جیسا بولنے کا فلسفہ ہمارے معیاری کمپریشن موڈ اور 30+ غیر ضروری مواد/اختصار کے قواعد کو طاقت دیتا ہے۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>کمانڈ کے آؤٹ پٹ کی اعلیٰ کارکردگی والی کمپریشن — اس نے ہمارے RTK انجن، JSON فلٹر DSL، خام آؤٹ پٹ کی بازیابی اور تہہ در تہہ RTK → Caveman پائپ لائن کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>قابلِ واپسی context-compression (SmartCrusher) — اس نے ہمارے <code>headroom</code> انجن اور <code>ccr</code> بازیابی-مارکر پیٹرن کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>پرامپٹ-کمپریشن تحقیق (LLMLingua / LLMLingua-2) — اس نے ہمارے غیر متزامن، کوڈ-محفوظ، fail-open <code>llmlingua</code> انجن کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>JS/ONNX پورٹ (MobileBERT / XLM-RoBERTa)، جسے ہمارے LLMLingua انجن کے worker-thread بیک اینڈ کے طور پر استعمال کیا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR ٹوکن کمپریشن — ہمارے pt-BR لینگویج پیک کو طاقت دیتا ہے: برازیلی-پرتگالی قواعد کے مطابق غیر ضروری تکرار میں کمی اور filler کی حذف کاری۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>وائرل "سست سینئر ڈویلپر" YAGNI-coder مہارت — اس نے ہمارے <b>less-code</b> Output Style کو متاثر کیا: کم سے کم کام کرنے والی تبدیلی کی رہنمائی، جو _تیار کردہ_ کوڈ کو کم کرتی ہے (Caveman کی مختصر نثر کے مقابل آؤٹ پٹ-محور ہم پلہ)۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>اس کے عمل-اول، ADHD-دوست جوابی انداز کو پانچ زبانوں میں OmniRoute کے مختصر آؤٹ پٹ اسٹائل میں ڈھالا گیا۔</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### مختصر فارمیٹس، ٹوکن تحقیق اور کوڈ سے باخبر ٹولنگ

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — اس کے کالمی، ہیڈر-جمع-قطار ماڈل نے ہمارے ٹیبلر کمپیکشن مرحلے کی تشکیل کی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>اس کے مختصر گراف فارمیٹ اور عمومی-پروفائل ڈیزائن نے OmniRoute کی ٹیبلر کمپیکشن اور Headroom کوڈیک فارمیٹ سے آگاہ کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT TypeScript نفاذ، جسے Headroom کے عمومی-پروفائل کوڈیک کے طور پر براہِ راست شامل کر کے توسیع دی گئی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite کیش + فی-سیشن context-delta — اس نے ہمارے <code>session-dedup</code> انجن کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-output compaction + MCP profiles — اس نے ہماری کمپریشن bail-out حکمتِ عملی اور MCP tool-manifest میں کمی کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>مواد سے باخبر، فی-فائل-قسم آؤٹ پٹ کمپریشن مع failure-aware bail-out — اس نے ہماری فی-قسم dispatch اور minimum-gain skip کی توثیق کی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"چھپے ہوئے ٹوکن تلاش کریں" — اس کے offload + recoverable-handle پیٹرن نے ہماری CCR offload سوچ کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>سیشن-گراف + cross-turn لائن-dedup خاکہ، جس نے ہمارے session-dedup ڈیزائن کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust columnar-JSON + مواد پر مبنی retrieve + cross-message dedup — اس نے ہمارے <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> انجن ڈیزائن اور کیش-مستحکم invariant کی توثیق کی کہ "compressed form پوزیشن سے آزاد ہے"۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP tool-schema/description کمپریشن — اس نے ہماری MCP tool-manifest cardinality میں کمی کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider طرز کی repo-map درجہ بندی — اس نے ہماری repo-map / retrieval-ranking کی کھوج کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP پر اعلانیہ shell-output reduction — اس نے ہماری اعلانیہ bash-output compaction کی توثیق کی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API toolkit — اس نے ہمارے parser-based comment removal کو متاثر کیا، جو string، template اور regex literals کو محفوظ رکھتا ہے۔</td></tr>
</table>

<a id="memory--rag"></a>

### میموری اور RAG

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>یونیورسل میموری لیئر — اس کے proxy-as-write/read-boundary ماڈل نے ہمارے میموری آرکیٹیکچر کی تشکیل کی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>درجہ بہ درجہ میموری رکھنے والے اسٹیٹ فُل ایجنٹس — اس نے ہمارے Context Control & Recovery (CCR) کے درجہ بہ درجہ ماڈل کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>RAG/LLM کی 16 بار بار پیش آنے والی ناکامی کی صورتوں کی ProblemMap درجہ بندی — ہماری troubleshooting گائیڈ میں مشترکہ اصطلاحات کا ذخیرہ۔</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### ٹریفک معائنہ، MITM اور شفاف پراکسی

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>coding-assistant ↔ LLM ٹریفک کی MITM مداخلت/تجزیے نے ابتدائی Traffic Inspector تقاضوں سے آگاہ کیا۔ پہلے سے اخذ کیے گئے چار ماڈیولز — SSE merging، conversation normalization، secret masking اور header sanitization — کو عوامی پروٹوکول معیارات پر مبنی آزاد clean-room implementations سے تبدیل کر دیا گیا ہے۔ میزبان کو passthrough کرنے والی دو سطحیں (<code>passthrough.ts</code> اور <code>_internal/bypass.cjs</code>) OmniRoute کی اندرونی implementations کے طور پر برقرار ہیں اور الگ سے درجہ بند ہیں؛ اس تبدیلی کے حصے کے طور پر انہیں دوبارہ نہیں لکھا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>ہر عمل کے لیے شفاف پراکسی روٹنگ — اس نے ہمارے crash-safe MITM teardown، socket idle-timeouts، <code>/proc</code> کے عمل سے نسبت اور TPROXY capture کو متاثر کیا۔</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### ماڈل ڈیٹا، مشاہد پذیری اور UI

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI ماڈل کی specifications، قیمتوں اور صلاحیتوں کا کھلا ڈیٹا بیس — ہمارے model catalog میں مقامی طور پر ہم وقت کیا گیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>نوڈ پر مبنی گراف لائبریری جو ہمارے real-time Compression Studio اور Combo/Routing Studio کو طاقت فراہم کرتی ہے۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio کی live workflow-graph visualization نے ہمارے Studios کے real-time cascade view کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>اس کے trace → span → generation observability model نے ہمارے Compression Studio waterfall کی تشکیل کی۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio service-mesh observability — اس نے Routing/Combo Studio میں ہمارے circuit-breaker badges اور error-edge visuals کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>AI/LLM برانڈ لوگوز جو ہمارے dashboard میں provider icons کو ظاہر کرتے ہیں۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>README کے language selector میں استعمال ہونے والے MIT-licensed SVG flags فراہم کرتا ہے۔</td></tr>
</table>

<a id="security"></a>

### سکیورٹی

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>محفوظ-by-default لائبریریوں کی مرتب کردہ فہرست جو ہماری سکیورٹی سے متعلق ترجیحات (Helmet.js، DOMPurify، ssrf-req-filter، safe-regex، Google Tink) کی رہنمائی کرتی ہے۔</td></tr>
</table>

<a id="complementary-tools"></a>

### تکمیلی ٹولز

<table>
  <tr><th align="left">پروجیکٹ</th><th align="center">⭐</th><th align="left">اس نے OmniRoute کو کیسے متاثر کیا</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>request deduplication، emergency zero-cost fallback، pluggable Auto-Combo strategies اور multilingual intent classification کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>اس کی account-aware model remapping، executable-path validation اور plan-label behavior نے OmniRoute کے Antigravity runtime سے آگاہ کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>اس کے compact quota-reset countdown format نے OmniRoute میں متعلقہ provider-limit display کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>اس کے ACP integrations نے OmniRoute کے installed CLI agents کی automatic detection کو متاثر کیا۔</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Build quota surface کی نشان دہی کی؛ اس کے بعد OmniRoute نے live wire format کی آزادانہ طور پر تصدیق اور درستی کی۔</td></tr>
</table>

<a id="license"></a>

## لائسنس

MIT لائسنس — تفصیلات کے لیے [LICENSE](../../../LICENSE) دیکھیں۔

---

<div align="center">

**[⬆ واپس اوپر جائیں](#omniroute--the-free-ai-gateway)** · اوپن سورس AI کمیونٹی کے لیے ❤️ سے تیار کردہ۔

<sub><a href="https://github.com/diegosouzapw">Diego Souza</a> کے ذریعے تخلیق کردہ · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT License · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- کمیونٹی کے سوال و جواب کے لیے GitHub Discussions فعال ہیں -->

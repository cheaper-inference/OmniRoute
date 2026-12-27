# README (فارسی)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — درگاه رایگان هوش مصنوعی

**ساختهشده توسط [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — هرگز کدنویسی را متوقف نکنید. هر ابزار هوش مصنوعی → 541 ارائهدهنده — 140+ مورد با پیشنهاد رایگان — از طریق یک endpoint. Claude Code، Codex، Cursor، Cline، Copilot و Antigravity به Claude / GPT / Gemini رایگان با بازگشت خودکار. فشردهسازی ترکیبی RTK + Caveman بین 15 تا 95٪ از توکنها را ذخیره میکند (بهطور میانگین ~89٪) — هرگز به محدودیتها نرسید. 541 ارائهدهنده هوش مصنوعی · 140+ مورد با پیشنهاد رایگان · 22 راهبرد مسیریابی · شروع با 0 دلار. ~11.8B توکن رایگان در ماه با جمعزدن هر ردیف کاتالوگ، از جمله پیشنهادهای پایانیافته"/>

<br/>

**~11.8B\* توکن رایگان در ماه. 541 ارائهدهنده، 78 مورد با دسترسی رایگان. 311 مدل رایگان متمایز.**

OmniRoute سطوح رایگان دهها ارائهدهنده هوش مصنوعی را پشت یک API واحد `/v1` قرار میدهد و همزمان از کلیدهای پولی شما و هر endpoint سفارشی سازگار با OpenAI یا Anthropic نیز پشتیبانی میکند. برای هر درخواست یک مسیر انتخاب میکند و وقتی یک ارائهدهنده به محدودیت خود میرسد، به ارائهدهنده بعدی میرود. هر سهمیه را ردیابی میکند تا بدانید چه مقدار باقی مانده است و فشردهسازی prompt باعث میشود هر سهمیه مدت بیشتری دوام بیاورد. همه اینها رایگان و متنباز است.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="داشبورد OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="تماشای ویدیوی OmniRoute" width="820"/>
</a>

[![نسخه npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![دانلودهای npm در ماه](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![دریافتهای Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![آخرین انتشار](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![دریافت داراییهای انتشار](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![ستارهها](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![مجوز: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="نصب OmniRoute با npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="اجرای OmniRoute با Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="دانلود OmniRoute برای macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="دانلود OmniRoute برای Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="دانلود OmniRoute برای Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11.8B\* توکن رایگان در ماه در میان سطوح رایگان شخص ثالث

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="کارت بودجه سطوح رایگان OmniRoute. ~11.8B توکن رایگان در ماه با جمعزدن هر ردیف کاتالوگ، از جمله پیشنهادهای پایانیافته؛ ~135M در ماه با شمارش هر سهمیه مشترک فقط یکبار. در ماه اول شما با اعتبارهای ثبتنام یکباره، حداکثر ~266M. 34 استخر با سهمیه منتشرشده و 369 ردیف کاتالوگ با دسترسی رایگان پشت یک endpoint، کاتالوگ در 2026-12-16 حسابرسی شده است. نوار نشان میدهد رقم واقعی از کجا میآید؛ یک بخش برای هر استخر. اعتبارهای ثبتنام و ارائهدهندگان رایگان بدون سقف توکن جداگانه فهرست میشوند و هرگز به این رقم اضافه نمیشوند. توکنهای مصرفشده و باقیمانده بهصورت زنده در /dashboard/free-tiers."/>

</div>

> **همهچیز در اینجا رایگان است. کاتالوگ زنده فقط یک ستاره GitHub میخواهد. کاتالوگهای دیگر برای دسترسی به دادههای زنده، از 19 دلار آمریکا در سال تا 49 دلار آمریکا برای دسترسی مادامالعمر هزینه دریافت میکنند.**
> <br/>
> <br/> **حسابهای ارائهدهنده خودتان را بیاورید.** اینها سطوح رایگان شخص ثالث هستند، نه اعطای توکن از سوی OmniRoute. ثبتنام کنید، هر جا ارائهدهنده از شما خواست اطلاعات ورود دریافت کنید و مواردی را که میتوانید استفاده کنید متصل کنید. هر ارائهدهنده محدودیتها، دسترسپذیری و شرایط خاص خود را تعیین میکند.
> خلاصه متحرک صفحه زنده `/dashboard/free-tiers`. نحوه شمارش هر رقم: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>آخرین حسابرسی کاتالوگ در 2026-12-16 انجام شده است. ارقام در هر دو جهت تغییر میکنند. اگر ارائهدهندهای سطح رایگان خود را پایان دهد، عدد واقعی کاهش مییابد. اگر مورد جدیدی اضافه شود، افزایش مییابد. ما چیزی را منتشر میکنیم که کاتالوگ محاسبه میکند، نه یک بهترین حالت گردشده به بالا.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 در ۶۷ زبان</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="انگلیسی (en)" title="انگلیسی (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="پرتغالی — برزیل (pt-BR)" title="پرتغالی — برزیل (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="پرتغالی (pt)" title="پرتغالی (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="اسپانیایی (es)" title="اسپانیایی (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="فرانسوی (fr)" title="فرانسوی (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="ایتالیایی (it)" title="ایتالیایی (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="آلمانی (de)" title="آلمانی (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="هلندی (nl)" title="هلندی (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="روسی (ru)" title="روسی (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="اوکراینی (uk-UA)" title="اوکراینی (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="لهستانی (pl)" title="لهستانی (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="چکی (cs)" title="چکی (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="اسلواکی (sk)" title="اسلواکی (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="رومانیایی (ro)" title="رومانیایی (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="مجاری (hu)" title="مجاری (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="بلغاری (bg)" title="بلغاری (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="دانمارکی (da)" title="دانمارکی (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="فنلاندی (fi)" title="فنلاندی (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="نروژی (no)" title="نروژی (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="سوئدی (sv)" title="سوئدی (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="چینی — سادهشده (zh-CN)" title="چینی — سادهشده (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="چینی — سنتی (zh-TW)" title="چینی — سنتی (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="ژاپنی (ja)" title="ژاپنی (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="کرهای (ko)" title="کرهای (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="تایلندی (th)" title="تایلندی (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="ویتنامی (vi)" title="ویتنامی (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="اندونزیایی (id)" title="اندونزیایی (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="مالایی (ms)" title="مالایی (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="فیلیپینی (phi)" title="فیلیپینی (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="هندی (hi)" title="هندی (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="گجراتی (gu)" title="گجراتی (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="مراتی (mr)" title="مراتی (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="تامیل (ta)" title="تامیل (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="تلوگو (te)" title="تلوگو (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="بنگالی (bn)" title="بنگالی (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="اردو (ur)" title="اردو (ur)"></a>
  <a href="README.md"><img src="../../assets/flags/ir.svg" width="30" alt="فارسی (fa)" title="فارسی (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="عربی (ar)" title="عربی (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="عبری (he)" title="عبری (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="ترکی (tr)" title="ترکی (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="آذری (az)" title="آذری (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="سواحیلی (sw)" title="سواحیلی (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="یونانی (el)" title="یونانی (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="کرواتی (hr)" title="کرواتی (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="صربی (sr)" title="صربی (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="لیتوانیایی (lt)" title="لیتوانیایی (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="استونیایی (et)" title="استونیایی (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="لتونیایی (lv)" title="لتونیایی (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="اسلوونیایی (sl)" title="اسلوونیایی (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="مالتی (mt)" title="مالتی (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="ایرلندی (ga)" title="ایرلندی (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="کانادا (kn)" title="کانادا (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="مالایالم (ml)" title="مالایالم (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="اودیا (or)" title="اودیا (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="پنجابی (pa)" title="پنجابی (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="نپالی (ne)" title="نپالی (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="سینهالی (si)" title="سینهالی (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="برمهای (my)" title="برمهای (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="خِمِری (km)" title="خِمِری (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="هوسه (ha)" title="هوسه (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="یوروبا (yo)" title="یوروبا (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ایگبو (ig)" title="ایگبو (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="امهری (am)" title="امهری (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="ازبکی (uz)" title="ازبکی (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="گرجی (ka)" title="گرجی (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="ارمنی (hy)" title="ارمنی (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="بوسنیایی (bs)" title="بوسنیایی (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### به جامعه بپیوندید

**👋 نگهدارنده پروژه را دنبال کنید — ارائهدهندگان جدید، انتشارها و نکتهها را زودتر از همه دریافت کنید:**

[![دنبال کردن Diego در LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![دنبال کردن @diegosouzapw در GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp جهانی](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp برزیل](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![وبسایت](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**پرسشها، نکتههای ارائهدهندگان، نقشه راه و پشتیبانی → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 جهانی](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 برزیل](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 کانال رسمی](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [پرتال](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![ستارهها](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![رتبه در تاریخچهٔ ستارهها](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![رتبهٔ GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![درگاههای LLM متنباز](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="رتبهبندی OmniRoute بر اساس ستارهها: پنج درگاه برتر LLM متنباز بر پایهٔ ستارههای GitHub، که فقط نام OmniRoute در آن آمده است. هر روز از API گیتهاب بهروزرسانی میشود."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## دروازه همچنان در حال رشد است

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="مسیر انتشار OmniRoute. پنجره آمادهسازی: v3.8.50 تا v3.8.53 (registry، تجزیه و حالت headless) و v3.8.54 (زیرساخت انتشار، آخرین انتشار آمادهسازی). پنجره اعتبارسنجی، ابتدا اصلاحات و در عین حال ادامه انتشار بهبودها: v3.8.55 آزمونهای مشخصهسازی و مرزها، v3.8.56 canary و خط مبنای عملکرد، v3.8.57 بررسی امنیت و انطباق، v3.8.58 اجرای آزمایشی برش 3.9.0، v3.8.59 توقف نهایی و GO/NO-GO. سپس v3.9.0 LTS: خط stable/v3، و v4 در develop باز میشود. v3.8.60 وجود ندارد."/>

<p align="center"><b><a href="../../../ROADMAP.md">نقشه راه</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">راهبرد انتشار</a> · <a href="../../ops/LTS_GO_NO_GO.md">فهرست بررسی GO/NO-GO برای LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">بازه پشتیبانی LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## نصب، اتصال یک ارائهدهنده، سپس مسیریابی از طریق یک endpoint

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="چهار مرحله برای استفاده از OmniRoute. نصب با npm install -g omniroute، اجرای omniroute، اتصال یک ارائهدهنده و ایجاد یک API key در داشبورد، سپس فراخوانی http://localhost:20128/v1 با مدل auto."/>

```bash
# پس از اتصال یک ارائهدهنده، کلید OmniRoute خود را در Dashboard → API Keys ایجاد کنید:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` به یک مسیر واجد شرایط نیاز دارد. یک نصب تازه ممکن است هیچ هدف بدون کلید واجد شرایطی نداشته باشد و یک ارائهدهنده بدون کلید ممکن است کلاینتهای شخص ثالث را رد کند. ارائهدهندگانی که با `tos: avoid` علامتگذاری شدهاند، از جمله Kiro، بهطور پیشفرض از مسیریابی خودکار کنار گذاشته میشوند؛ اتصال یک حساب این تنظیم را لغو نمیکند. پیش از انتخاب یک ارائهدهنده، [راهنمای سطوح رایگان](docs/getting-started/FREE-TIERS-GUIDE.md) را ببینید.</sub>

<sub>اسکریپتهای شروع سریع قابل کپی و جایگذاری برای **Python، Node.js، PHP و cURL**: [`examples/quickstart/`](../../../examples/quickstart/). نسخه گامبهگام: [شروع سریع](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# وعده

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="وعده — یک endpoint و 541 ارائهدهنده. بازگشت خودکار، تا زمانی که یک هدف سالم دیگر در دسترس باشد، مسیریابی را ادامه میدهد. شش ستون: بازگشتپذیری پایدار در میان 541 ارائهدهنده · تا 95٪ صرفهجویی در توکن برای بارهای کاری واجد شرایط · شروع با هزینه 0 دلار، با بیش از 140 ارائهدهنده دارای پیشنهاد رایگان و 59 ارائهدهنده رایگان دائمیِ تکرارشونده/بدون کلید · 39 یکپارچهسازی CLI/agent از طریق یک پیکربندی · سازگاری با OpenAI، Claude، Gemini و Responses API در /v1 · کنترلهای تولیدی شامل قطعکنندههای مدار، پنهانسازی TLS، 129 ابزار MCP، A2A، حافظه، محافظها، ارزیابیها و بیش از 65,000 اعلان آزمون ایستا در بیش از 9,500 فایل آزمون تحت ردیابی."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# چرا OmniRoute؟

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="چرا OmniRoute — دیگر لازم نیست 10 داشبورد، کلیدهای API ازکارافتاده و صورتحسابهای غیرمنتظره را مدیریت کنید. ده مشکل روزمره در برابر راهحلها: منقضی شدن سهمیه بدون استفاده → بیشینهسازی اشتراکها؛ محدودیتهای نرخ در میانه کدنویسی → بازگشت خودکار 4 سطحی (Subscription → API → Cheap → Free)؛ هدر رفتن توکنها بهدلیل خروجی ابزارها → فشردهسازی RTK + Caveman (15–95٪)؛ APIهای گران → مسیریابی بهینهشده از نظر هزینه که ابتدا قیمتهای پایینتر توکن ورودی را امتحان میکند؛ تنظیمات جداگانه برای هر ابزار → یک endpoint، یک داشبورد؛ مسدود شدن AI → پروکسی 3 سطحی + پنهانسازی TLS؛ کلیدهای ازکارافتاده → تابآوری 3 لایهای (قطعکنندههای مدار، خنکسازی کلید، قفل مدل)؛ اشتراکگذاری یک اشتراک توسط تیم → مجموعههای کلید با سهمیههای منصفانه؛ عبور promptها از ابر شخصی دیگران → اولویت محلی با کلیدهای رمزنگاریشده با AES-256-GCM؛ نبود دید نسبت به هزینهها → تحلیلهای زنده (مصرف، سهمیه، صرفهجویی، تأخیر p95)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="جریان درخواست OmniRoute: IDE یا CLI شما (Claude Code، Cursor، Cline…) یک endpoint محلی واحد (http://localhost:20128/v1) را فراخوانی میکند؛ Smart Router متعلق به OmniRoute (فشردهسازی RTK + Caveman، 22 راهبرد مسیریابی، قطعکنندههای مدار، پنهانسازی TLS، MCP، A2A، محافظها) میتواند در میان 4 سطح ارائهدهنده بازگشت انجام دهد، تا زمانی که یک هدف سالم و واجد شرایط باقی مانده باشد — سطح 1 اشتراک، سطح 2 API Key، سطح 3 ارزان و سطح 4 رایگان."/>

</div>

<br/>

## در دسترس

هر بخش از این README، بر اساس کاری که میخواهید انجام دهید، دستهبندی شده است.

| هدف                        | بخشها                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **شروع**                   | [نصب، اتصال، نخستین درخواست](#install-connect-a-provider-then-route-through-one-endpoint) · [شروع سریع](#quick-start) · [روشهای بیشتر نصب](#more-install-methods--docker-source-pnpm-arch) · [سهمیهٔ توکن رایگان](#free-tokens) · [زبانها](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **درک**                    | [وعده](#the-promise) · [چرا OmniRoute؟](#why-omniroute) · [چه چیزی OmniRoute را متمایز میکند](#what-sets-omniroute-apart) · [دروازه همچنان در حال گسترش است](#the-gateway-keeps-growing) · [تازهها](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **مسیریابی**               | [ترکیبها](#combos-the-flagship) · [`auto` بدون پیکربندی](#zero-config-just-use-auto) · [۲۲ راهبرد مسیریابی](#routing-strategies) · [لایههای تابآوری](#resilience-is-built-in-3-independent-layers) · [رادار OmniRoute](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **ارائهدهندگان و ابزارها** | [ارائهدهندگان هوش مصنوعی](#ai-providers) · [تمام آزمایشگاههای مهم](#every-major-lab--through-one-endpoint) · [رایگان هر روز یا هر ماه](#free-every-day-or-month) · [آزمایشی و اعتبار ثبتنام](#trial-and-signup-credits) · [CLIها و عاملهای کدنویسی سازگار](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **اجرای آن**               | [OmniRoute در کجا اجرا میشود](#where-omniroute-runs) · [OmniCopilot برای VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray برای macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [خصوصی و محلیمحور](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **CLI و پروتکلها**         | [CLI کامل، MCP و A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [حالت راه دور](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [اتصال یک عامل](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **صرفهجویی در توکنها**     | [مروری بر فشردهسازی](#save-1595-tokens--automatically) · [نحوه کار](#how-it-works--pipeline-architecture--savings-math) · [پشته ۱۳ موتور](#engine-stack) · [سبکهای خروجی و کنترل هر درخواست](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **مشاهده**                 | [OmniRoute در عمل](#omniroute-in-action) · [راهنماهای ویدیویی](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **مرجع**                   | [پشته فناوری](#tech-stack) · [مستندات](#documentation) · [کاربران جدید](#if-you-are-new-to-omniroute) · [اپراتورها](#if-you-are-deploying-or-operating-a-server) · [مستندات مسیریابی](#if-you-want-to-control-how-requests-are-routed) · [هزینه و سهمیه](#if-you-want-to-track-spend-and-quota) · [راهنماهای ارائهدهندگان](#if-you-are-connecting-a-specific-provider) · [توکنها و زمینه](#if-you-want-to-save-tokens-or-add-context) · [ابزارهای کدنویسی و CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [افزونهها و ترافیک](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [پروکسیهای بالادستی](#if-you-route-upstream-traffic-through-proxies) · [بازبینی امنیتی](#if-you-are-reviewing-security) · [کد](#if-you-want-to-understand-the-code) · [مشارکت](#if-you-want-to-contribute) · [یادداشتهای داراییها](#if-you-are-looking-for-asset-notes) |
| **انجمن**                  | [انجمن و دریافت کمک](#community--help) · [پیوستن به انجمن](#join-the-community) · [مشارکتکنندگان برتر](#top-contributors) · [بر اساس درخواستهای pull ادغامشده](#external-contributors-by-merged-pull-requests) · [بر اساس commitهای منتسب به GitHub](#github-attributed-commits) · [همه مشارکتکنندگان](#1200-contributors) · [نحوه مشارکت](#how-to-contribute) · [انتشار نسخه جدید](#releasing-a-new-version) · [ستارهها](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **پشتیبانی و اعتبارها**    | [پشتیبانی از OmniRoute](#support-omniroute) · [حامیان](#sponsors) · [دوستان متنباز](#supported-by-our-open-source-friends) · [مجوز](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **قدردانیها**              | [مرور کلی](#acknowledgments) · [تبار و درگاه](#lineage--gateway) · [موتورهای فشردهسازی](#context--token-compression--engines) · [قالبهای فشرده و ابزارهای آگاه از کد](#compact-formats-token-research--code-aware-tooling) · [حافظه و RAG](#memory--rag) · [بازرسی ترافیک و MITM](#traffic-inspection-mitm--transparent-proxy) · [دادههای مدل، مشاهدهپذیری و رابط کاربری](#model-data-observability--ui) · [امنیت](#security) · [ابزارهای مکمل](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<br/>

<a id="combos-the-flagship"></a>

## ترکیبها: قابلیت شاخص

1. **با `auto` شروع کنید.** مدل را در کلاینت سازگار با OpenAI خود تنظیم کنید. OmniRoute از ارائهدهندگان متصل یک ترکیب مجازی میسازد و گزینهها را بهصورت زنده امتیازدهی میکند.
2. **برای کنترل بیشتر، یک ترکیب ذخیره کنید.** یک نام، فهرست هدف و راهبرد انتخاب کنید، سپس از آن نام بهعنوان مدل استفاده کنید. راهبرد تعیین میکند کدام هدف ابتدا انتخاب شود و سایر هدفها چگونه امتحان شوند.

یک ترکیب بهصورت خودکار بین مدلها مسیریابی میکند. هنگام تمامشدن سهمیه، شکست ارائهدهنده یا قفلشدن مدل، ترکیب هدف واجد شرایط و سالم بعدی را امتحان میکند.

<a id="zero-config-just-use-auto"></a>

### بدون پیکربندی: فقط از `auto` استفاده کنید

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

گونههای مختلف، وزنها را تنظیم میکنند. مسیریابی بر اساس آخرین ارائهدهنده موفق، تا زمان شکست آن روی همان ارائهدهنده باقی میماند و سپس امتیازدهی را دوباره انجام میدهد. `auto/fast` و `auto/cheap` ترجیحها را بیان میکنند، اما سریعترین یا ارزانترین مدل را تضمین نمیکنند.

| شناسه مدل           | رفتار                                                                                                                                                                                                                                                                                                   |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | وزنهای پیشفرض متعادل.                                                                                                                                                                                                                                                                                   |
| `auto/fast`         | latency پایین و سلامت ارائهدهنده را ترجیح میدهد.                                                                                                                                                                                                                                                        |
| `auto/cheap`        | قیمتهای پایینتر کاتالوگ را ترجیح میدهد.                                                                                                                                                                                                                                                                 |
| `auto/coding`       | وزنهای کیفیتمحور برای تولید کد.                                                                                                                                                                                                                                                                         |
| `auto/smart`        | وزنهای کیفیتمحور با ۱۰٪ کاوش (پیشفرض ۵٪).                                                                                                                                                                                                                                                               |
| `auto/lkgp`         | مسیریابی صریح بر اساس آخرین مورد موفق شناختهشده، با همان وزنهای `auto`.                                                                                                                                                                                                                                 |
| `auto/subscription` | فقط از سهمیه طرح تأییدشده بهصورت زنده استفاده میکند. هنگامی که هیچ سهمیهای در دسترس نباشد، HTTP 503 برمیگرداند و از جایگزین دارای هزینه اجتناب میکند.                                                                                                                                                   |
| `auto/thrifty`      | طرح → بدون کلید → رایگان → ارزان → ممتاز. ممکن است به مدلهای دارای هزینه برسد و هنگامی که سهمیه و زمان سردشدن اجازه دهند، به طرح بازمیگردد.                                                                                                                                                             |
| `auto/offline`      | فضای خالی سهمیه و محدودیت نرخ را ترجیح میدهد. درخواستها همچنان به ارائهدهندگان شما ارسال میشوند.                                                                                                                                                                                                        |
| `auto/chaos`        | بهصورت موازی یک مدل از هر ارائهدهنده را امتحان میکند؛ بهطور پیشفرض حداکثر پنج مدل یا در صورت پیکربندی، ده مدل. برای هر مدل یک فراخوانی بالادستی انجام میشود. پاسخ با بالاترین رتبه یا در صورت شکست مدل برتر، آخرین پاسخ موفق پنل را برمیگرداند. برای ترکیب پاسخها با یک داور، از `fusion` استفاده کنید. |

نمونههای دسته و سطح اختیاری شامل `auto/coding:fast`، `auto/coding:free`، `auto/reasoning:pro` و `auto/vision` هستند. اگر هیچ گزینه متصل و منطبقی پیدا نشود، درخواست HTTP 503 برمیگرداند و مجموعه محدود باقی میماند. [راهنمای Auto-Combo](./docs/routing/AUTO-COMBO.md) · [مسیریابی مبتنی بر اشتراک](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### یا ترکیب خودتان را بسازید: ۲۲ راهبرد مسیریابی

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

رابط خط فرمان ۱۵ مورد از ۲۲ راهبرد را میپذیرد. داشبورد و API ترکیبها هر ۲۲ راهبرد را میپذیرند.

| Strategy            | Behavior                                                                                                                                                                                                                                      |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | رتبهبندی زندهٔ نامزدها با امتیازدهی Auto-Combo دارای ۱۶ عامل.                                                                                                                                                                                  |
| `cache-optimized`   | ترجیح حسابی که احتمال میرود پیشوند درخواست را در حافظهٔ پنهان نگه دارد.                                                                                                                                                                        |
| `context-optimized` | ابتدا بزرگترین پنجرهٔ زمینهٔ شناختهشده را امتحان میکند.                                                                                                                                                                                         |
| `context-relay`     | ترتیب شما را حفظ میکند و هنگام جابهجایی بین حسابها، خلاصهای از مکالمه را ارسال میکند.                                                                                                                                                         |
| `cost-optimized`    | بر اساس قیمت توکن ورودی در فهرست مرتب میکند و موارد ناشناخته را در انتها قرار میدهد. هزینهٔ درخواست نهایی ممکن است متفاوت باشد.                                                                                                                |
| `expiry-first`      | سهمیهای را که احتمالاً منقضی میشود مصرف میکند؛ ابتدا بیشترین سهمیهٔ باقیمانده بهازای هر ساعت تا زمان بازنشانی را در نظر میگیرد.                                                                                                                 |
| `fill-first`        | تا زمانی که نخستین هدف در دسترس تمام شود یا شکست بخورد، روی آن میماند و سپس به هدف بعدی میرود.                                                                                                                                                |
| `fusion`            | بهصورت موازی از یک پنل پرسوجو میکند و از یک داور میخواهد یک پاسخ را ترکیب کند.                                                                                                                                                                |
| `headroom`          | بیشترین ظرفیت آزاد را در پنجرههای ۵ساعته و هفتگی انتخاب میکند.                                                                                                                                                                                |
| `jev`               | TypeSafe Jev انتخاب میکند کدام ورودیهای فهرست رتبهبندیشدهٔ شما اجرا شوند. برای ارسال گزیدهای بهازای هر درخواست و استفاده از فراخوانیهای پولی TypeSafe، `COMBO_JEV_STRATEGY_ENABLED` را فعال کنید. در صورت غیرفعال بودن، ترتیب شما اعمال میشود. |
| `least-used`        | هدفی را انتخاب میکند که کمترین تعداد درخواست ثبتشده را در این ترکیب داشته باشد.                                                                                                                                                               |
| `lkgp`              | ابتدا آخرین ارائهدهندهٔ موفق را امتحان میکند؛ در غیر این صورت ترتیب شما را حفظ میکند.                                                                                                                                                          |
| `p2c`               | دو هدف را نمونهبرداری میکند و بر اساس نرخ موفقیت و تأخیر یکی را انتخاب میکند.                                                                                                                                                                 |
| `pipeline`          | خروجی هر مرحله را بهترتیب به هدف بعدی میدهد و فقط پاسخ نهایی را برمیگرداند.                                                                                                                                                                   |
| `priority`          | اهداف را به ترتیب شما امتحان میکند. چسبندگی نشست این ترتیب را حفظ میکند.                                                                                                                                                                      |
| `quota-weighted`    | حسابهای تمامشده را نادیده میگیرد و بر اساس سهمیهٔ باقیمانده و بار درخواستهای در حال اجرا انتخاب میکند.                                                                                                                                         |
| `random`            | برای هر درخواست ترتیب را درهم میریزد. ممکن است همان هدف نخست دوباره انتخاب شود.                                                                                                                                                               |
| `reset-aware`       | سهمیهٔ باقیمانده و زمان تا بازنشانی را در پنجرههای نشست و هفتگی امتیازدهی میکند.                                                                                                                                                               |
| `reset-window`      | حسابی را امتحان میکند که پنجرهٔ سهمیهٔ آن زودتر بازنشانی میشود.                                                                                                                                                                                 |
| `round-robin`       | بهترتیب چرخشی عمل میکند؛ بهطور پیشفرض، برای هر هدف سه موفقیت در نظر میگیرد.                                                                                                                                                                   |
| `strict-random`     | از یک دستهٔ درهمریخته انتخاب میکند تا هر هدف پیش از تکرارها، یکبار در جایگاه نخست قرار گیرد.                                                                                                                                                   |
| `weighted`          | نخستین هدف را بر اساس وزن انتخاب میکند و بقیه را بهعنوان جایگزین نگه میدارد. این تقسیم آماری است. برای چرخش دقیق از `round-robin` استفاده کنید.                                                                                               |

راهبردهای سهمیه از دادههای زنده، در مواردی که ارائهدهندگان آن را گزارش میکنند، استفاده میکنند؛ از جمله پنجرههای اشتراک ۵ساعته و هفتگی. `fusion` و `pipeline` برای هر درخواست چندین فراخوانی بالادستی انجام میدهند.

امتیازدهی ۱۶عاملی از سهمیه، سلامت، هزینه، تأخیر، تناسب با وظیفه، پایداری، اولویت سطح، وابستگی به سطح، تطابق ویژگی، وابستگی به زمینه، وابستگی به حافظهٔ پنهان، دسترسپذیری نشست، وابستگی به پنجرهٔ بازنشانی، تراکم اتصال، کیفیت و قابلیت اطمینان استفاده میکند. وزنها بر اساس نمایه متفاوت هستند. وابستگی به حافظهٔ پنهان، وابستگی به پنجرهٔ بازنشانی و قابلیت اطمینان بهطور پیشفرض وزن صفر دارند. [عوامل امتیازدهی](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="جدول متحرکی که نشان میدهد هر ۲۲ راهبرد عمومی مسیریابی ترکیبی OmniRoute چگونه اهداف را انتخاب، مرتب یا زنجیرهای میکند."/>

در یک ترکیب ذخیرهشده با `strategy: "auto"`، `config.routerStrategy` گزینههای `rules`، `score`، `cost` (`eco`)، `latency` (`fast`)، `sla-aware` (`sla`)، `lkgp`، `nadir` یا `decision` را انتخاب میکند. [راهبردهای مسیریابی خودکار](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="هشت راهبرد مسیریابی خودکار بههمراه نمونه انتخابها و نامهای مستعار گروهبندیشده. اگر تصمیمگیرندههای nadir و decision در دسترس نباشند، به rules بازمیگردند."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### تابآوری بهصورت داخلی تعبیه شده است: ۳ لایه مستقل

خطاها در سه دامنه مدیریت میشوند؛ بنابراین یک مدل خراب حساب آن را از کار نمیاندازد و یک حساب خراب نیز ارائهدهنده آن را از کار نمیاندازد.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="تابآوری OmniRoute: ۳ لایه مستقل خودترمیمشونده، با لایه مناسب برای هر خرابی. لایه ۱، قطعکننده مدار ارائهدهنده (کل ارائهدهنده): فقط در خطاهای 408/500/502/503/504 فعال میشود، پس از 8 خطا برای ارائهدهندگان OAuth یا 12 خطا برای ارائهدهندگان دارای کلید API باز میشود، پس از 60s یا 30s به یک کاوشگر HALF-OPEN بازنشانی میشود و بازیابی تنبل دارد؛ درحالیکه OPEN است، ترکیب مسیر را به ارائهدهنده بعدی تغییر میدهد. لایه ۲، خنکسازی اتصال (یک کلید یا حساب): مقدار پایه 5s برای OAuth یا 3s برای کلید API، با عقبنشینی نمایی و محافظی برای جلوگیری از هجوم همزمان؛ موفقیت وضعیت خطا را پاک میکند؛ یک کلید در حال خنکشدن رد میشود، درحالیکه کلیدهای همتا به ارائه سرویس ادامه میدهند. لایه ۳، قفل مدل (یک مدل): خطاهای 429، 404 یا رد دسترسی برای هر مدل، فقط همان مدل را قفل میکنند، نه کل اتصال را. وضعیتهای نهایی (مسدودشده، منقضیشده، تمامشدن اعتبار) منتظر اپراتور میمانند؛ آنها خنکسازی نیستند."/>

#### اگر یک ارائهدهنده کاملاً از دسترس خارج شود

**قطعکننده مدار ارائهدهنده** پس از 8 خطا (OAuth) یا 12 خطا (کلید API) با وضعیتهای 408، 500، 502، 503 یا 504 باز میشود. ترکیبها تا زمانی که مدار باز است، آن ارائهدهنده را رد میکنند. پس از 60 s یا 30 s، یک درخواست کاوشگر تعیین میکند که آیا مدار بسته شود یا نه.

#### اگر یک کلید یا حساب با محدودیت نرخ مواجه شود

**خنکسازی اتصال** فقط همان اتصال را از چرخه خارج میکند و با عقبنشینی نمایی از 5 s (OAuth) یا 3 s (کلید API) آغاز میشود. کلیدهای دیگر همان ارائهدهنده همچنان به ارائه سرویس ادامه میدهند.

#### اگر یک مدل رد شود

**قفل مدل** پس از خطای 429، 404 یا رد دسترسی برای یک مدل، فقط همان مدل را روی آن اتصال مسدود میکند. مدلهای دیگر روی همان اتصال همچنان به ارائه سرویس ادامه میدهند.

اتصالهای مسدودشده، منقضیشده و فاقد اعتبار، وضعیتهای نهایی هستند، نه خنکسازی؛ آنها منتظر میمانند تا مشکلشان را برطرف کنید.

<sub>[موتور Auto-Combo](docs/routing/AUTO-COMBO.md) · [راهنمای تابآوری](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## چه چیزی OmniRoute را متمایز میکند

<img src="../../diagrams/comparison-table.svg" width="100%" alt="چه چیزی OmniRoute را متمایز میکند — تصویری بهروز از قابلیتها در مقایسه با 9router، OpenRouter، CLIProxyAPI و LiteLLM در 13 قابلیت. OmniRoute: 541 ارائهدهنده، بیش از 140 ارائهدهنده با پیشنهاد رایگان، 22 راهبرد مسیریابی، فشردهسازی توکن با 13 موتور، سرور MCP داخلی با 129 ابزار، پروتکل عامل A2A، حافظه پایدار، محافظها، عاملهای ابری، پنهانسازی اثرانگشت TLS، Desktop/Termux/PWA و 67 زبان رابط کاربری i18n. مجوز OmniRoute از نوع MIT است و میتوان آن را روی زیرساخت خودتان میزبانی کرد. قابلیتها و تعدادهای رقبا ممکن است تغییر کنند؛ به روششناسی پیوند دادهشده مراجعه کنید."/>

<sub>📊 روششناسی کامل و جزئیات هر ویژگی در مقایسه با 9router، OpenRouter، CLIProxyAPI و LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## پشتیبانیشده توسط دوستان متنباز ما

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — هوش مرزی متنباز · 2.8T پارامتر · زمینهٔ 1M توکنی"/>
  </a>
</p>

> **میخواهید بهعنوان یک دوست متنباز به ما بپیوندید؟** اینها شرکتهایی هستند که از متنباز حمایت میکنند و به پیشبرد OmniRoute کمک میکنند — و ما بهصورت عمومی اعلام میکنیم هر توکنی که به ما میدهند کجا هزینه میشود. با ما تماس بگیرید: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="دوست بنیانگذار متنباز"/>
    </td>
    <td>
      از <b>Kimi (Moonshot AI)</b>، دوست بنیانگذار متنباز ما، برای حمایت از این پروژه سپاسگزاریم! Kimi آزمایشگاه هوش مصنوعی پشت خانوادهٔ مدلهای open-weight یعنی K2 و K3 است — <b>Kimi K3</b> پنجرهٔ زمینهٔ 1M توکنی، بینش بصری بومی و کدنویسی در سطح پیشرو را با کسری از قیمت مدلهای بسته ارائه میدهد و بدون نیاز به تنظیمات اضافی با Claude Code، Codex و تمام ابزارهای کدنویسیای که OmniRoute ارائه میکند کار میکند.
      <br/><br/>
      <b>پشتیبانی Kimi چه چیزهایی را ممکن میکند:</b> اعتبارهای API Kimi، خط لولهٔ انتشار اعتبارسنجیشده با هوش مصنوعی OmniRoute را تأمین میکنند — مرحلهٔ <i>اعتبارسنجی ادغام با قدرت Kimi K3</i> که هر pull request را پیش از انتشار بررسی میکند — و همچنین توسعهٔ روزمرهٔ قابلیتها را. پشتیبانی درجهیک Kimi در هر دو مسیر ارائه میشود: <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> مستقیم (<code>kimi-k3</code>) و <a href="https://www.kimi.ai/code?aff=omniroute">برنامهٔ کدنویسی Kimi Code</a> (OAuth و کلید API). OmniRoute همچنین نخستین پروژهٔ متنباز برزیلی در برنامهٔ پشتیبانی Kimi است. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>کلید Kimi API را با 15% اعتبار اضافه دریافت کنید →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="دوست متنباز"/>
    </td>
    <td>
      از <b>Cheaper Inference</b>، دوست متنباز OmniRoute، برای حمایت از این پروژه سپاسگزاریم! Cheaper Inference یک درگاه رتبهبندیشده بر اساس هزینه است که 42 مدل پیشرو — Claude، GPT-5.x، Gemini، Kimi K3، GLM، DeepSeek، Grok و MiniMax — را پشت یک endpoint سازگار با OpenAI بازفروشی میکند و هر درخواست را بدون دریافت مبلغی بیشتر از قیمت فهرست سازندهٔ مدل، به ارزانترین ارائهدهندهٔ واجد شرایط مسیریابی میکند.
      <br/><br/>
      <b>پشتیبانی درجهیک در OmniRoute:</b> Chat Completions، endpoint بومی <code>/v1/responses</code>، بینش بصری، فراخوانی ابزار و 3 مدل تصویر (<code>grok-imagine</code>، <code>nano-banana-pro</code>، <code>nano-banana-2</code> که با شکل <code>cheaperinference/&lt;model&gt;</code> قابل دسترسی هستند). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>کلید API دریافت کنید →</b></a>
    </td>
  </tr>
</table>

<sub>پیوندهایی که با <code>aff=omniroute</code> برچسبگذاری شدهاند، پیوندهای همکاری هستند. این پیوندها بدون هیچ هزینهٔ اضافی برای شما، پروژه را تأمین مالی میکنند.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ پیشنهادهای همکاری</b> — کوپنهای ثبتنام رایگان از ارائهدهندگانی که حامی مالی ما نیستند (برای باز کردن کلیک کنید)</sub></summary>

<sub><i>این بخش فقط برای کدهای ارجاع/کوپن است. همکاریهای حمایتشده در بخش <b>🤝 پشتیبانیشده توسط دوستان متنباز ما</b> در بالا قرار دارند. OmniRoute هیچ حمایت مالی یا همکاریای با ارائهدهندگان فهرستشده در اینجا ندارد — اینها کوپنهای عمومیای هستند که همه میتوانند استفاده کنند.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — پیوند ارجاع (وبسایت رسمی: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>اعتبار روزانهٔ $25 برای ورود</b>، و ثبتنام با کد دعوت، $50 اعتبار بیشتر دریافت میکند (بررسیشده در 2026-11-28؛ سرور رایگان، انتظار تأخیر بیشتر را داشته باشید — مناسب آزمایش است، نه محیط عملیاتی). پشتیبانی درجهیک در OmniRoute از <b>v3.8.50</b>: Chat Completions، قالب wire سازگار با Anthropic و مسیر سازگار با OpenAI. فهرست عمومی مدلهای آن در حال حاضر <code>gpt-6.1-sol</code> و <code>gpt-5.6-sol</code> را نشان میدهد. <b><a href="https://agentrouter.org/register?aff=70LM">ثبتنام کنید →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>پیوند همکاری — OmniRoute هیچ حمایت مالی یا همکاریای با این ارائهدهنده ندارد.</i></sub>
    </td>
  </tr>
</table>

<sub>ارائهدهندهٔ دیگری را با کوپن سخاوتمندانهٔ ثبتنام رایگان میشناسید که به کاربران OmniRoute سود برساند؟ یک issue باز کنید تا آن را به اینجا اضافه کنیم.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## حمایت از OmniRoute

OmniRoute با مجوز MIT ارائه میشود و بهصورت عمومی نگهداری میشود. اگر در زمان یا هزینه شما صرفهجویی میکند، اینها راههایی برای کمک به مستقل ماندن آن هستند. حمایت مالی هرگز بر مسیریابی تأثیر نمیگذارد: این حمایت فقط باعث دیدهشدن میشود، نه ارتقای رتبه.

<table>
  <tr><th align="left">روش</th><th align="left">مناسب برای</th><th align="left">پیوند</th></tr>
  <tr><td nowrap><b>ستارهزدن به مخزن</b></td><td>رایگان است و به دیدهشدن کمک میکند</td><td><a href="https://github.com/cheaper-inference/OmniRoute">به OmniRoute ستاره بدهید</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>پرداخت یکباره یا ماهانه. برای حمایتهای مالی از حسابهای شخصی، کارمزدی از طرف پلتفرم دریافت نمیشود</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>انعام سریع و یکباره، بدون نیاز اهداکننده به ثبتنام</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>ژستی کوچک و غیررسمی</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>پرداخت دورهای، ادارهشده توسط یک سازمان غیرانتفاعی</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>شرکتها، فاکتورها</sub></td><td>بهزودی فعال میشود: این مجموعه در انتظار تأیید میزبان مالی است و هنوز مشارکتها را نمیپذیرد</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (برزیل)</td><td>فوری و بدون کارمزد</td><td>کلید و QR در پایین</td></tr>
  <tr><td nowrap><b>رمزارز</b></td><td>BTC، ETH، USDT-TRC20، USDC-Solana (Monero بهزودی اضافه میشود)</td><td>نشانیها در پایین</td></tr>
</table>

### حمایت مالی بهعنوان یک شرکت

شرکتها میتوانند همین امروز از طریق یک حساب سازمانی GitHub و با استفاده از GitHub Sponsors حمایت مالی کنند؛ GitHub Sponsors برای سازمانها امکان صدور فاکتور را فراهم میکند. [صفحه Open Collective](https://opencollective.com/omniroute) برای شرکتهایی راهاندازی شده است که به فاکتور و حسابداری عمومی نیاز دارند، اما تنها پس از تأیید یک میزبان مالی فعال میشود. نحوه برخورد مالیاتی به آن میزبان و کشور شما بستگی دارد. OmniRoute تضمین نمیکند که یک مشارکت از مالیات معاف باشد.

### PIX (برزیل)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="کد QR مربوط به PIX برای OmniRoute"/>

کلید (تصادفی): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### رمزارز

<table>
  <tr><th align="left">ارز</th><th align="left">شبکه</th><th align="left"><img width="2000" height="0" alt=""> نشانی</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>نشانی بهزودی ارائه میشود</td></tr>
</table>

> [!IMPORTANT]
> هر ارز را فقط روی شبکه نشاندادهشده ارسال کنید. انتقال روی شبکه اشتباه ممکن است باعث از دست رفتن وجوه شود.

باگ پیدا کردهاید یا بازخوردی دارید؟ یک [گفتوگو](https://github.com/cheaper-inference/OmniRoute/discussions) باز کنید.

<br/>

<p><strong>یادداشتهای توسعهدهنده:</strong> پروژه ممکن است هنگام npm install/postinstall برای سهولت توسعهدهندگان یک فایل محلی <code>.env</code> ایجاد کند. این فایل عمداً از طریق <code>.gitignore</code> نادیده گرفته میشود و هرگز نباید commit شود. اگر بهاشتباه commit شد، همه اسرار افشاشده را تغییر دهید و فایل را از تاریخچه حذف کنید. برای راهنمای مدیریت فایلهای محیط محلی و اسرار، به <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> مراجعه کنید.</p>

## OmniRoute Radar

Radar فهرست امضاشده لایه رایگان را بین انتشارها بهروز نگه میدارد. فهرست زنده Radar و باشگاه پیشنهادها رایگان هستند. در عوض، از شما میخواهیم در GitHub ستاره بدهید. همگامسازی اختیاری است. پس از فعالسازی، OmniRoute فیدهای امضاشده را دانلود میکند و سرویس فید نشانی IP شما را میبیند. OmniRoute توکن GitHub شما را یکبار برای تأیید ستارهتان ارسال میکند و سپس در هر همگامسازی، یک pass شامل شناسه کاربر و نام کاربری GitHub شما میفرستد. رأی دادن به یک پیشنهاد، یک شناسه نصب تصادفی ارسال میکند. Radar هرگز promptها، پاسخها، ترافیک مدل، اعتبارنامههای ارائهدهندگان یا پیکربندی ارائهدهندگان را دریافت نمیکند ([Radar چه چیزی دریافت میکند](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

اعداد بالا از کاتالوگ همراه این انتشار گرفته شدهاند. Radar میتواند بین انتشارها دادههای جدیدتری نمایش دهد. پیشنهادها و تبلیغات رایگان جدید هر هفته اضافه میشوند. رشد عدد واقعی را در Radar دنبال کنید.

**[باز کردن صفحه Radar →](https://radar.omniroute.online/)** · **[Radar چگونه کار میکند →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## چه چیزهایی جدید است

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

آخرین انتشار. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **قوانین بودجه.** برای هر فرد روی گروههای کلید API سقف هزینه تعیین کنید، با استخرهای اشتراکی و لغو تنظیمات شخصی. تا زمانی که قانونی ایجاد نکنید، هیچچیز تغییر نمیکند. [قوانین بودجه](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **مدلهای Claude 5.6.** Claude Opus 5.6 و Claude Sonnet 5.6 در Anthropic، Claude Code، Amazon Bedrock و Vertex AI در دسترس هستند. مدلهای پیشفرض بدون تغییر باقی میمانند. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **استدلال پایدار.** حالت Persistent را در `/v1/responses` برای اتصالهای Codex app-server و OpenAI API-key فعال کنید تا یک درخواست بتواند تا ۲۴ ساعت به استدلال ادامه دهد. در این نسخه از streaming استفاده کنید. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** `omp` را از CLI راهاندازی و اجرا کنید و برای هر نقش آن در داشبورد یک مدل انتخاب کنید. [یکپارچهسازیهای CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **جستوجو و OCR.** از APIهای Search و Fetch در DeepSeek استفاده کنید یا اسناد را به OCR.space، LlamaParse، Datalab، Unstructured و Nutrient ارسال کنید. [استودیو ابزارهای جستوجو](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **گفتار و مدلهای محلی.** تبدیل متن به گفتار، Azure AI Speech، Vercel AI Gateway و Ollama محلی را اضافه میکند. Jan، KoboldCpp، GPT4All، SGLang و TabbyAPI بهعنوان محیطهای اجرای گفتوگوی محلی اضافه میشوند. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **عملیات.** یک webhook حسابی را که احراز هویتش ناموفق بوده است مشخص میکند. وقتی سرور با کمبود منابع مواجه باشد، درخواستهای پسزمینه پیش از درخواستهای تعاملی رد میشوند. [Webhookها](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` برای ابزارهای کدنویسی، محدودیت هزینه و توکن برای هر کلید API، ورود اختیاری با passkey، صفحه اختیاری سهمیه برای دارندگان کلید، زمانبندیهای ترکیبی مبتنی بر زمان و Radar که دیگر به کلید حامی نیاز ندارد. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

ترجیحات حساب برای ترکیبهای Auto، راهبردهای `expiry-first` و `jev`، ترکیبها بر اساس endpoint، سیاستهای قابل استفاده مجدد برای کلید API و ورود با ChatGPT یا Microsoft 365 Copilot. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

داشبورد بازطراحیشده، مراکز هزینهٔ تیمی، Entra ID برای دسترسی API، ورود دومرحلهای به داشبورد و مانیفستهای Kubernetes. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

حالت بدون رابط کاربری، فیلترهای کشف مدل، تثبیت مدل برای هر کلید، مسیریاب Nadir و sidecar فشردهسازی LLMLingua. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

مسیریابی اشتراکمحور، راهبرد `quota-weighted`، داشبورد ارکستراسیون، پشتیبانی گستردهتر از زبانها و افزونهٔ OpenCode v2. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

پل Modality، کاتالوگ اختیاری Radar، واگذاری ناوگان OmniConductor و پشتیبانی از اتصال برنامهٔ دسکتاپ به یک سرور در حال اجرا. [یادداشتهای انتشار](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

برای مشاهدهٔ همهٔ تغییرات به [CHANGELOG.md](CHANGELOG.md) و برای کارهای برنامهریزیشده به [ROADMAP.md](../../../ROADMAP.md) مراجعه کنید.

<br/>

<a id="compatible-clis--coding-agents"></a>

## CLIها و عاملهای کدنویسی سازگار

کاتالوگ داشبورد **39 یکپارچهسازی** را فهرست میکند (28 ابزار کدنویسی و 11 عامل). مانیفست CLI، Gemini CLI را نیز اضافه میکند که با `omniroute run` اجرا میشود، همچنین چهار ابزاری را که فقط میتواند شناسایی کند. از میان همهٔ آنها، **8** مورد با `omniroute run` اجرا میشوند، **12** مورد را میتوان با `omniroute configure` راهاندازی کرد و **16** مورد نیز فرمان اختصاصی `setup-*` دارند. مسیری را انتخاب کنید که با نیاز شما مطابقت دارد.

### اگر میخواهید ابزاری را با یک فرمان اجرا کنید

`omniroute run` ابزار را با URL و کلید OmniRoute در محیط آن اجرا میکند. هیچ چیزی روی دیسک نوشته نمیشود.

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

# یا ارائهدهنده و مدل را بهصورت تعاملی انتخاب کنید و پیکربندی خود ابزار را بنویسید:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

هر فرمان از زمینهٔ راه دور فعال پیروی میکند (`omniroute connect <host>`). گزینهٔ `--dry-run` متغیرهای محیطی و آرگومانهای دقیق را بدون اجرای هیچ کاری چاپ میکند و `--api-key-env NAME` کلید را از تاریخچهٔ پوستهٔ شما خارج نگه میدارد. Qwen Code، Gemini CLI و Oh My Pi در یک home موقت اجرا میشوند که هنگام خروج حذف میشود. WhyCodes ارائهدهندهٔ خود را فقط از `config.toml` میخواند؛ بنابراین پیش از اجرای `run whycodes`، یکبار `setup-whycodes` را اجرا کنید. → [یکپارچهسازیهای CLI](docs/guides/CLI-INTEGRATIONS.md)

### اگر میخواهید OmniRoute پیکربندی ابزار را بنویسد

`omniroute configure <tool>` به شما امکان میدهد یک ارائهدهنده و مدل را انتخاب کنید و سپس فایل پیکربندی خود ابزار را بنویسید. هر هشت هدف اجرا از آن پشتیبانی میکنند، بهعلاوهٔ چهار ابزار زیر. چهار ابزار دیگر نیز بهجای آن، فرمان اختصاصی `setup-*` دارند.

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

| <img width="2000" height="0" alt=""> ابزار                                                   | فرمان                          | چه چیزی مینویسد                        |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | نمایه احراز هویت 5dive                 |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | هیچ؛ مراحل تنظیمات Cursor را چاپ میکند |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON واردسازی Roo و اشارهگر autoImport |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json             |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json مربوط به Zed             |

### اگر ابزار شما فقط یک نشانی پایه میپذیرد

این ورودیهای کاتالوگ، راهنمایی اختصاصی برای هر ابزار در داشبورد دارند. نشانی پایه سازگار با OpenAI یا Anthropic ابزار را روی `http://localhost:20128/v1` تنظیم کنید و از یک کلید API برای OmniRoute استفاده کنید. سه مورد از آنها (Factory Droid، Cursor Agent CLI و Warp AI) فقط بهصورت جزئی از نشانی پایه سفارشی پشتیبانی میکنند.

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

### اگر ابزار شما تنظیمی برای نشانی پایه ندارد، یا فقط شناسایی میشود

این ابزارها نشانی پایهٔ سفارشی را نمیپذیرند. ZCode از طریق سرور برنامهٔ محلی خود متصل میشود، Antigravity و Kiro از طریق هدفهای MITM متعلق به OmniRoute متصل میشوند و Hermes فقط یک ورودی راهنما دارد (برای تنظیم نشانی پایه از Hermes Agent استفاده کنید). Amp، Devin CLI، Qoder CLI و Windsurf در دستگاه شما شناسایی میشوند، اما در فهرست قرار ندارند.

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

### موارد دیگری که عملکرد آنها گزارش شده است

deyin.ai و Zoo Code در فهرست یا مانیفست CLI قرار ندارند. آنها را بهعنوان کلاینتهای عمومی سازگار با OpenAI پیکربندی کنید.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>کاشیهای متنی خاکستری ابزارهایی را نشان میدهند که نماد آنها در این مخزن ذخیره نشده است؛ اینها جایگزین هستند و لوگوی پروژهها نیستند. راهاندازی هر ابزار → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · بستههای OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1، با `omniroute setup opencode` نصب میشود) و [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). بسته قدیمیتر `@omniroute/opencode-provider` منسوخ شده است.</sub>

<a id="ai-providers"></a>

## 541 ارائهدهندهٔ هوش مصنوعی، 78 مورد با دسترسی رایگان

هر عدد چیز متفاوتی را میشمارد. هیچکدام از آنها به عدد دیگری اضافه نمیشود.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="هر عدد چه چیزی را شمارش میکند. 541 ارائهدهندهٔ ثبتشده. بیش از 140 مورد دارای پیشنهاد رایگان. 78 مورد با دسترسی رایگان: 75 مورد با کلید API، 1 مورد بدون کلید، 2 مورد از طریق حساب یک ابزار و 0 مورد از طریق گفتوگوی وب. 369 ردیف کاتالوگ با دسترسی رایگان، 311 مدل رایگان متمایز، 40 ارائهدهندهٔ تکرارشونده یا بدون کلید و 34 مخزن با سهمیهٔ منتشرشده. حدود 11.8B توکن رایگان در ماه با جمعزدن هر ردیف کاتالوگ، شامل پیشنهادهای پایانیافته؛ حدود 135M در ماه با شمارش هر سهمیهٔ مشترک فقط یکبار."/>

<sub>کاتالوگ گفتوگو: فهرستهای ایستای مدلها از ۲۵۵ ارائهدهنده، ۳٬۳۳۵ جفت ارائهدهنده/مدل، ۱٬۶۱۴ شناسهٔ خام متمایز مدل.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### هر آزمایشگاه بزرگ — از طریق یک نقطهٔ پایانی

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

<sub>18 مورد از 541 ارائهدهندهٔ ثبتشده نمایش داده شدهاند. همهٔ آنها را در [مرجع ارائهدهندگان](docs/reference/PROVIDER_REFERENCE.md) ببینید.</sub>

</div>

<a id="free-every-day-or-month"></a>

### رایگان، هر روز یا هر ماه

این ارائهدهندگان دسترسی رایگان دورهای یا بدون کلید ارائه میدهند.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>تکرارشونده<br/>Kilo Auto Free، Tencent Hy3<br/>۱۲ مدل رایگان، بدون سقف توکن اعلامشده</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>تکرارشونده<br/>GPT-OSS 120B، Nemotron 3 Nano 30B<br/>حدود ۲۰۰ درخواست در روز</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>تکرارشونده<br/>GLM-4.7-Flash، GLM-4.5-Flash<br/>بدون سقف توکن اعلامشده</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>تکرارشونده<br/>ERNIE 4.0 8K<br/>بدون سقف توکن اعلامشده</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>بدون کلید<br/>۲۴ مدل، بدون نیاز به کلید<br/>دسترسی ناشناس بدون تضمین است</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>روزانه<br/>۹ مدل<br/>۱۰ هزار نورون در روز</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>تکرارشونده<br/>Gemma 4 31B، Nemotron 3.5 Super<br/>حدود ۴۰ درخواست در دقیقه</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>روزانه<br/>مدلهای <code>:free</code><br/>با یک شارژ ۱۰ دلاری، سقف به ۱٬۰۰۰ درخواست در روز افزایش مییابد</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>تکرارشونده<br/>Gemini 2.5 Flash، Gemini 3 Flash Preview<br/>محدودشده بر اساس نرخ، بدون سقف توکن اعلامشده</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>روزانه<br/>GPT-OSS 120B، GPT-OSS 20B<br/>سقف روزانه برای هر مدل</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>ماهانه<br/>خانواده Command A<br/>حدود ۸۰۰ هزار توکن در ماه</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>ماهانه<br/>morph-v3-large، morph-v3-fast<br/>۲۰۰ درخواست در ماه</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### اعتبارهای آزمایشی و ثبتنام

این دورههای آزمایشی و اعتبارهای ثبتنام، پیشنهادهای یکبارهای هستند که تمام یا منقضی میشوند.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7، GPT-OSS 120B<br/>اعتبار یکباره ۵ دلاری، معتبر بهمدت ۳۰ روز. کارت الزامی است.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview، Kimi-K3<br/>اعتبار ثبتنام برای ۹ مدل</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>مدلهای ۰ دلاری فهرستشده توسط SiliconFlow<br/>اعتبار ۱ دلاری، بهعلاوه مدلهای ۰ دلاری پس از تأیید هویت</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro، V4 Flash<br/>۵ میلیون توکن هنگام ثبتنام، بدون نیاز به کارت</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4، GLM 5.1<br/>اعتبار آغازین ۱ دلاری</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B، DeepSeek R1<br/>اعتبار آزمایشی ۱ تا ۵ دلاری</sub></td>
  </tr>
</table>

محدودیتها و شرایط احراز صلاحیت ارائهدهندگان تغییر میکنند؛ پیش از اتکا به یک سهمیه، ارائهدهنده را بررسی کنید. فهرست کامل → [مرجع ارائهدهندگان](docs/reference/PROVIDER_REFERENCE.md) · محدودیتها، مخازن و محاسبات بودجه → [سطوح رایگان](docs/reference/FREE_TIERS.md) · مصرف زنده → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute کجا اجرا میشود

> یک سرور، در مکانهای مختلف: نصب سراسری npm، یک کانتینر، یک برنامه دسکتاپ، نوار منوی macOS یا یک گوشی Android. سپس کلاینتها از مرورگر، VS Code یا OpenCode به آن متصل میشوند.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="تعداد دانلودهای ماهانه npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="مجموع دریافتهای Docker برای diegosouzapw/omniroute و cheaperinference/omniroute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="تعداد دانلود داراییهای انتشار GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="نسخه OmniCopilot در Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="تعداد دانلودهای DMG مربوط به OmniRouteTray"/></a>
</p>

### اجرای سرور

<table>
  <tr><th align="left">پلتفرم</th><th align="left">نصب</th><th align="left">یادداشتها</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows، macOS و Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> یا <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> و <code>linux/arm64</code>. تصاویر قدیمیتر و کانال <code>next</code> همچنان روی <code>diegosouzapw/omniroute</code> باقی میمانند</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> یا Quadlet</td><td align="left">واحدهای آماده در <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>سرور بدون واسط / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">فقط API، داشبورد خاموش است. بسته Compose مقاومسازیشده در <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>برنامه دسکتاپ (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">دانلود از Releases</a></td><td align="left">Windows <code>.exe</code>، macOS <code>.dmg</code> (Intel و Apple Silicon)، Linux <code>.AppImage</code> و <code>.deb</code> (x64 و arm64)</td></tr>
  <tr><td align="left" nowrap><b>سینی سیستم از CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS، Windows و Linux گرافیکی. منوی سینی داشبورد و گزارشها را باز میکند، شروع خودکار را فعال یا غیرفعال میکند و سرور را متوقف میکند</td></tr>
  <tr><td align="left" nowrap><b>نوار منوی macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">برنامهای جامعهمحور. سرور را نظارت و بهصورت خودکار بهروزرسانی میکند. Apple Silicon، macOS 13+. <a href="#omniroutetray">جزئیات در ادامه</a></td></tr>
  <tr><td align="left" nowrap><b>سینی لینوکس (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">نصب از مخزن آن</a></td><td align="left">برنامهای جامعهمحور. ویجت KDE Plasma 6، بههمراه یک سینی Qt برای GNOME، XFCE و مدیران پنجرهٔ کاشیای. سرور را نظارت میکند و سهمیهها و گزارشها را نمایش میدهد. نویسندهٔ آن این برنامه را روی KDE Plasma 6 آزمایش کرده است</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">بدون نیاز به root. به Node 22.x یا 24.x+ و ابزارهای ساخت برای ماژولهای بومی نیاز دارد. برای روشن نگهداشتن آن، بهینهسازی باتری را غیرفعال کنید</td></tr>
  <tr><td align="left" nowrap><b>از کد منبع</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">روی آن کار کنید و مشارکت داشته باشید</td></tr>
</table>

> [!NOTE]
> **Node.js محیط اجرای پشتیبانیشده است.** یک مسیر سازگاری با تلاش معقول وجود دارد که اجازه میدهد `bun install -g omniroute` با `bun:sqlite` اجرا شود، اما همان تضمین پشتیبانی را ندارد.

### اتصال به سرور در حال اجرا

<table>
  <tr><th align="left">کلاینت</th><th align="left">روش</th><th align="left">یادداشتها</th></tr>
  <tr><td align="left" nowrap><b>مرورگر / PWA</b></td><td align="left" nowrap>داشبورد را باز کنید → «افزودن به صفحه اصلی» / «نصب برنامه»</td><td align="left">Android، iOS و Chrome/Edge دسکتاپ. بهصورت تمامصفحه اجرا میشود و داراییهای ایستا را ذخیره میکند؛ برای مسیریابی، سرور باید همچنان در دسترس باشد</td></tr>
  <tr><td align="left" nowrap><b>گفتوگوی Copilot در VS Code</b></td><td align="left" nowrap>افزونه <b>OmniCopilot</b> را نصب کنید</td><td align="left">مدلهای OmniRoute در انتخابگر بومی Copilot Chat. <a href="#omnicopilot">جزئیات در ادامه</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> یا <code>@omniroute/opencode-provider</code></td><td align="left">پیکربندی ارائهدهنده OpenCode را برای دروازه شما مینویسد</td></tr>
</table>

### نمای کلی توزیع

در تاریخ 2026-12-23 گردآوری شده است.

| معیار                                 |      تعداد | دامنه                                                                                                |
| ------------------------------------- | ---------: | ---------------------------------------------------------------------------------------------------- |
| دانلودهای npm، در 30 روز گذشته        |   249,000+ | `omniroute`، 30 روز پیش از تاریخ گردآوری                                                             |
| دریافتهای Docker، هر دو تصویر         | 2,688,000+ | `diegosouzapw/omniroute` و `cheaperinference/omniroute` از فوریهٔ 2026                                |
| همهٔ دانلودهای داراییهای انتشار GitHub |   775,000+ | نصبکنندهها بهعلاوهٔ مانیفستهای بهروزرسانی، آرشیوهای منبع، SBOMها و بستههای اختیاری                    |
| اعضای Discord                         |      2,578 | اعضای سرور Discord پروژه                                                                             |
| اعضای Telegram                        |      2,414 | اعضای گروه Telegram پروژه                                                                            |
| دنبالکنندگان WhatsApp                 |        379 | دنبالکنندگان کانال WhatsApp پروژه                                                                    |
| دانلودهای npm از نخستین انتشار        | 1,450,000+ | `omniroute`، ۱۴ فوریه تا ۱۵ نوامبر 2026                                                              |
| دریافتهای Docker، تصویر تاریخی        |  2,167,893 | `diegosouzapw/omniroute`، فوریه تا ۲۹ نوامبر 2026                                                    |
| دریافتهای Docker، تصویر سازمان        |      7,906 | `cheaperinference/omniroute`، تصویر رسمی، ۱۶ تا ۲۹ نوامبر 2026                                       |
| دانلودهای نصبکنندهٔ دسکتاپ             |   201,000+ | داراییهای انتشار با پایانهای `.exe`، `.dmg`، `.AppImage` یا `.deb`، در ۲۸۳ انتشار، تا ۱۶ نوامبر 2026 |
| OmniCopilot، بازارچهٔ VS Code          |    54,400+ | آمار `install` بازارچه، تا ۲ دسامبر 2026                                                             |
| OmniCopilot، Open VSX                 |    23,800+ | `downloadCount` در Open VSX، تا ۲ دسامبر 2026                                                        |
| دانلودهای DMG مربوط به OmniRouteTray  |     1,600+ | همهٔ انتشارهای `zoispag/omniroute-tray`، تا ۱۶ نوامبر 2026                                            |

<sub>گردآورنده هر روز شش ردیف نخست را بهروزرسانی میکند و هر ردیف باقیمانده یک بررسی دستی است که تاریخ آن در سلول محدودهٔ آن درج شده است. دانلودها، نصبها و دریافتها کاربران یکتا نیستند و اعضا و دنبالکنندگان بهازای هر کانال شمارش میشوند. هر ردیف محدودهٔ خاص خود را دارد، بنابراین ردیفها با هم جمع نمیشوند. منابع: API دانلودهای npm، API داکر هاب، API انتشارهای GitHub، شمارش اعضا از Discord، Telegram و WhatsApp، API گالری Visual Studio Marketplace و API Open VSX. نشانهای بالا بهصورت زنده بهروزرسانی میشوند.</sub>

<sub>راهنماها: [Docker](docs/guides/DOCKER_GUIDE.md) · [حالت بدون رابط](../../guides/HEADLESS.md) · [دسکتاپ](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [سینی نوار منو](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: اجرای OmniRoute در Copilot Chat بومی VS Code

> بدون نوار کناری جدید و بدون رابط گفتوگوی جدید. هر مدل گفتوگویی که OmniRoute ارائه میکند در **انتخابگر مدل Copilot Chat که از قبل استفاده میکنید** ظاهر میشود و حالت عامل، فراخوانی ابزار، سرورهای MCP و دستورالعملهای سفارشی Copilot روی مدلی که انتخاب میکنید همچنان کار میکنند.

**OmniCopilot** را نصب کنید، سرور OmniRoute خود را راهاندازی کنید (افزونه بهطور پیشفرض از `http://localhost:20128` استفاده میکند)، سپس Copilot Chat → انتخابگر مدل → **مدیریت مدلها…** → **OmniRoute** را باز کنید و مدلهای موردنظر خود را علامت بزنید. در ویرایشگر نیز میتوانید نمای **افزونهها** را باز کنید، عبارت **"OmniRoute"** را جستوجو کنید و روی **نصب** کلیک کنید.

<table>
  <tr><th align="left">فروشگاه</th><th align="left">نصب</th><th align="left">ویرایشگرها</th><th align="right">گزارش، ۲ دسامبر 2026</th></tr>
  <tr><td align="left" nowrap><b>بازارچهٔ VS Code</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code پایدار و Insiders</td><td align="right">54,400+ نصب</td></tr>
  <tr><td align="left" nowrap><b>رجیستری Open VSX</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor، Windsurf، VSCodium، Theia، code-server، Gitpod، Antigravity، Kiro</td><td align="right">23,800+ دانلود</td></tr>
</table>

<sub>نسخهٔ فعلی در هر دو فروشگاه: <b>1.5.5</b> (منتشرشده در 13 دسامبر 2026). نصبهای Marketplace و دانلودهای Open VSX معیارهای متفاوتی هستند و با هم جمع نمیشوند. یک fork باید API ارائهدهندهٔ گفتوگوی VS Code را پیادهسازی کند تا مدلها نمایش داده شوند.</sub>

<table>
  <tr><th align="left">قابلیت</th><th align="left">آنچه دریافت میکنید</th></tr>
  <tr><td align="left" nowrap><b>حالت عامل و فراخوانی ابزار</b></td><td align="left">بر بستر API بومی ارائهدهنده مدل زبان در VS Code اجرا میشود؛ بنابراین حالت عامل، ابزارها، سرورهای MCP و دستورالعملهای Copilot بدون تغییر کار میکنند. نام ابزارهای MCP با بیش از ۶۴ نویسه هنگام انتقال کوتاه میشوند و دوباره به حالت اصلی بازمیگردند</td></tr>
  <tr><td align="left" nowrap><b>بینایی</b></td><td align="left">مدلهایی که در کاتالوگ OmniRoute بهعنوان دارای قابلیت بینایی علامتگذاری شدهاند، پیوستهای تصویری را در گفتوگو میپذیرند</td></tr>
  <tr><td align="left" nowrap><b>استدلال جریانی</b></td><td align="left">مدلهای دارای قابلیت تفکر، استدلال خود را همزمان با جریان یافتن پاسخ، بالای آن نمایش میدهند. در VS Code 1.120 و نسخههای جدیدتر، منوی <b>میزان تلاش برای تفکر</b> مقدار <code>reasoning_effort</code> را ارسال میکند</td></tr>
  <tr><td align="left" nowrap><b>نمایش قیمتها و ترکیبها در انتخابگر</b></td><td align="left">قیمت و پنجره زمینه هر مدل نمایش داده میشود. ترکیبهای OmniRoute بهصورت مدل، همراه با راهبرد و مراحلشان، ظاهر میشوند</td></tr>
  <tr><td align="left" nowrap><b>اتصال و میزان استفاده</b></td><td align="left">نقطه نوار وضعیت، درصد محدودیت روزانه و پنل نوار فعالیت با هزینهکرد کلید شما و سهمیههای ارائهدهنده (نیازمند سرور OmniRoute نسخه 3.8.50 یا جدیدتر)</td></tr>
  <tr><td align="left" nowrap><b>امنیت کلیدها</b></td><td align="left">کلید API در SecretStorage مربوط به VS Code (زنجیره کلید سیستمعامل) نگهداری میشود و به سروری که برای آن ذخیره شده، وابسته است. امکان استفاده از کلید جداگانه برای هر فضای کاری نیز وجود دارد</td></tr>
  <tr><td align="left" nowrap><b>CLIهای کدنویسی</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> پروفایلهای OmniRoute را برای Codex CLI، Claude Code، Cline، Continue، Cursor، Aider، OpenCode و موارد دیگر مینویسد</td></tr>
  <tr><td align="left" nowrap><b>داشبورد در یک زبانه</b></td><td align="left">وقتی سرور با <code>DASHBOARD_ALLOW_EMBED=vscode</code> ساخته شده باشد، داشبورد OmniRoute را در یک زبانه ویرایشگر باز میکند؛ در غیر این صورت، به مرورگر بازمیگردد</td></tr>
  <tr><td align="left" nowrap><b>۴۲ زبان</b></td><td align="left">رابط کاربری افزونه از زبان نمایشی VS Code پیروی میکند</td></tr>
</table>

> [!NOTE]
> **الزامات.** OmniCopilot به **VS Code 1.104+** نیاز دارد. از **VS Code 1.122** به بعد، مدلهای ارائهدهنده بدون ورود به حساب GitHub یا داشتن طرح Copilot کار میکنند؛ نسخههای قدیمیتر به طرح Copilot واردشده نیز نیاز دارند. تکمیلهای درونخطی و قابلیتهای مبتنی بر embedding خارج از API ارائهدهنده باقی میمانند و همچنان به GitHub Copilot نیاز دارند. در Copilot Business/Enterprise، مدیران میتوانند ارائهدهندگان مدل شخص ثالث را غیرفعال کنند. میزان استفاده از بالادست از قیمتگذاری و سهمیههای اختصاصی هر ارائهدهنده پیروی میکند.

<sub>منبع، مسائل و انتشارها: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). راهاندازی، تعداد مدلها در انتخابگر، زبانه داشبورد و عیبیابی: [راهنمای VS Code Copilot Chat](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute در نوار منوی macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** اجرای `omniroute serve` را از نوار منو حفظ میکند: سرور را راهاندازی میکند، پس از راهاندازی مجدد سیستم آن را فعال نگه میدارد و بدون باز ماندن ترمینال، آن را در همان محل بهروزرسانی میکند. این برنامه با [Tauri v2](https://v2.tauri.app/) ساخته شده، runtime امضاشده Node 24 و نصب OmniRoute اختصاصی خود را ارائه میدهد و پیکربندی و پایگاهداده موجود شما در `~/.omniroute/` را به اشتراک میگذارد.

<table>
  <tr><th align="left">ویژگی</th><th align="left">کاری که انجام میدهد</th></tr>
  <tr><td align="left" nowrap><b>نظارت بر سرور</b></td><td align="left"><code>omniroute serve</code> را اجرا میکند یا نمونهای را که از قبل در حال اجراست به کار میگیرد؛ راهاندازی مجدد با یک کلیک</td></tr>
  <tr><td align="left" nowrap><b>سلامت درگاه</b></td><td align="left">ارائهدهندگان فعال، تأخیر p95، نرخ حافظه نهان درخواست و قطعکنندههای مدار باز را در یک خط وضعیت نمایش میدهد</td></tr>
  <tr><td align="left" nowrap><b>سهمیهها</b></td><td align="left">نوارهای سهمیه ارائهدهندگان و محدودیتهای جلسه/هفتگی Claude را با شمارش معکوس بازنشانی نمایش میدهد؛ مقدار بهصورت درصد باقیمانده یا درصد استفادهشده نشان داده میشود و میتوانید حسابهای غیرضروری را پنهان کنید</td></tr>
  <tr><td align="left" nowrap><b>هزینه و روند</b></td><td align="left">هزینه امروز، دیروز، 1D، 7D یا 30D را به دلار یا توکن، بهعلاوه نمودار خطی کوچک استفاده در ۳۰ روز، نمایش میدهد</td></tr>
  <tr><td align="left" nowrap><b>بهروزرسانی خودکار</b></td><td align="left">نسخههای جدید OmniRoute را در همان محل نصب میکند: نصب مرحلهای، جابهجایی اتمی و بازگشت به نسخه قبلی در صورت شکست. انتشار جدیدتر tray را نیز علامتگذاری میکند</td></tr>
  <tr><td align="left" nowrap><b>عیبیابی، گزارشها و داشبورد</b></td><td align="left">عیبیابی با یک کلیک، گزارشهای سرور و داشبورد را از پیوند پورت ارائه میدهد</td></tr>
  <tr><td align="left" nowrap><b>فقط در سینی، اجرا هنگام ورود</b></td><td align="left">بدون آیکون Dock؛ از فضای فعال، از جمله برنامههای تمامصفحه، پیروی میکند؛ اجرای اختیاری هنگام ورود</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon، macOS 13 Ventura یا جدیدتر. جدیدترین انتشار <b>v0.1.22</b>؛ <b>بیش از ۱٬۶۰۰ دانلود DMG</b> در تمام انتشارها تا ۱۶ نوامبر ۲۰۲۶. دانلود را ترجیح میدهید؟ فایل <code>.dmg</code> را از <a href="https://github.com/zoispag/omniroute-tray/releases">انتشارها</a> دریافت کنید؛ این ساخت بهصورت ad-hoc امضا شده است، بنابراین یکبار <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> را اجرا کنید (Homebrew این کار را برای شما انجام میدهد).<br/>پروژهای جامعهمحور از <a href="https://github.com/zoispag">@zoispag</a> (MIT)، و نه یک انتشار رسمی OmniRoute.</sub>

<br/>

<a id="private--local-first"></a>

## خصوصی و محلیمحور

<img src="../../diagrams/privacy-local.svg" width="100%" alt="خصوصی و محلیمحور — دروازه و صفحهٔ کنترل OmniRoute روی دستگاه شما اجرا میشوند. درخواستها به ارائهدهندهٔ بالادستی انتخابشده برای هر درخواست ارسال میشوند؛ OmniRoute هیچ مرحلهٔ میزبانیشدهای برای پردازش درخواست اضافه نمیکند و تلهمتری بهطور پیشفرض غیرفعال است؛ بررسیهای پیشفرض بهروزرسانی و کاتالوگ فقط خواندنی هستند. هنگامی که STORAGE_ENCRYPTION_KEY تنظیم شده باشد، اطلاعات محرمانه در حالت سکون با AES-256-GCM رمزگذاری میشوند (CLI، اسکریپتهای راهاندازی، تصویر Docker و برنامهٔ دسکتاپ آن را در نخستین اجرا تولید میکنند)؛ بدون این کلید، اطلاعات بهصورت متن ساده ذخیره میشوند؛ کنترلها شامل تعیین دامنهٔ کلید API، فیلتر IP، محدودیت نرخ، محافظهای تزریق درخواست، پاکسازی سربرگهای بالادستی، حذف اختیاری اطلاعات هویتی، خطاهای پاکسازیشده و ردپای حسابرسی محلی SQLite هستند. OmniRoute دارای مجوز MIT است و میتوان آن را روی زیرساخت خود میزبانی کرد."/>

<sub>📖 [مجوزدهی](docs/architecture/AUTHZ_GUIDE.md) · [محافظها](docs/security/GUARDRAILS.md) · [انطباق](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## CLI کامل، MCP و A2A

> OmniRoute یک کلاینت خط فرمان با **91 فرمان و گروه فرمان سطح بالا** (754 فرمان با احتساب زیرفرمانها)، یک **سرور MCP با 129 ابزار و 34 دامنه** و یک **عامل A2A با 6 مهارت** ارائه میکند. اسکریپتها، پایانهها و عاملهای هوش مصنوعی همگی میتوانند همان دروازه را کنترل کنند.

<a id="a-real-cli-not-just-start"></a>

### یک CLI واقعی، نه فقط `start`

```bash
omniroute                 # دروازه و داشبورد را راهاندازی میکند (درگاه 20128)
omniroute setup           # جادوگر هدایتشدهٔ اجرای نخست
omniroute repl            # گفتوگوی تعاملی در پایانه (/model /combo /skill /memory)
omniroute chat "hello"    # اعلان یکباره؛ همچنین --file یا --stdin را میخواند
omniroute doctor          # پیکربندی، پایگاهداده، درگاهها، زمان اجرای Node و وابستگیهای بومی را بررسی میکند
```

پرچم سراسری `--output table|json|jsonl|csv` استفاده از همین فرمانها را در اسکریپتها و CI ممکن میکند.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### حالت راهدور: CLI روی لپتاپ شما، OmniRoute روی یک سرور

یکبار به یک سرور راهدور وارد شوید. CLI آن را بهعنوان یک **context** ذخیره میکند و فرمانهای بعدی تا زمان بازگشت شما، روی همان سرور اجرا میشوند.

```bash
omniroute connect omniroute.example.com          # گذرواژه را میپرسد و یک توکن محدودشده را بهعنوان context ذخیره میکند
omniroute models                                 # روی سرور راهدور اجرا میشود
omniroute configure codex                        # یک مدل راهدور را انتخاب میکند و یک نمایهٔ محلی Codex مینویسد
omniroute tokens create --name ci --scope read   # یک توکن محدودتر برای دستگاهی دیگر ایجاد میکند
omniroute contexts use default                   # به سرور محلی بازمیگردد
```

| دامنهٔ توکن | <img width="2000" height="0" alt=""> موارد مجاز                     |
| ---------- | ------------------------------------------------------------------- |
| `read`     | فهرستکردن و بررسی: مدلها، وضعیت، گزارشها، میزان استفاده             |
| `write`    | `read` بهعلاوهٔ پیکربندی و اعمال: راهاندازی کلاینت، کلیدها، پیکربندی |
| `admin`    | `write` بهعلاوهٔ مدیریت: توکنها، ارائهدهندگان، سرویسها، خطمشی        |

برای یک میزبان ساده، `http://` و درگاه 20128 استفاده میشود؛ وقتی سرور پشت TLS قرار دارد، یک نشانی کامل `https://` ارسال کنید. مسیرهایی که میتوانند فرایند ایجاد کنند، صرفنظر از توکن، فقط روی loopback در دسترس هستند.
<sub>[راهنمای حالت راهدور](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="نمایش متحرک پایانه از CLI مربوط به OmniRoute که omniroute providers list، omniroute combo list و omniroute health را با دادههای نمونه اجرا میکند و روی نواری از 91 فرمان و گروه سطح بالای زیر نمایش داده میشود: providers، oauth، keys، combo، nodes، models، cache، compression، cost، usage، quota، health، resilience، telemetry، logs، audit، mcp، a2a، cloud، memory، skills، eval، doctor، repl، tunnel، backup، sync، webhooks، policy، pricing، translator، simulate و موارد دیگر."/>

</div>

<a id="connect-an-agent"></a>

### اتصال یک عامل

یک عامل یا کد اختصاصی شما میتواند از طریق هر یک از این رابطها، مسیریابی، ارائهدهندگان، ترکیبها، کش، فشردهسازی و حافظه را کنترل کند. مسیرهای HTTP توسط دروازه ارائه میشوند و بهطور پیشفرض در `http://localhost:20128` قرار دارند.

| رابط                        | نقطهٔ پایانی یا فرمان       | کاربرد                                                                      |
| --------------------------- | -------------------------- | --------------------------------------------------------------------------- |
| MCP از طریق stdio           | `omniroute --mcp`          | Claude Desktop، Cursor و دیگر کلاینتهای محلی MCP                            |
| MCP از طریق Streamable HTTP | `/api/mcp/stream`          | کلاینتهای MCP راهدور: 129 ابزار، 34 دامنه، ثبت هر فراخوانی در گزارش حسابرسی |
| MCP از طریق SSE             | `/api/mcp/sse`             | کلاینتهایی که همچنان از انتقال SSE استفاده میکنند                           |
| A2A discovery               | `/.well-known/agent.json`  | کارت عامل: به عاملهای دیگر میگوید OmniRoute چه کارهایی میتواند انجام دهد    |
| A2A execution               | `POST /a2a`                | وظایف JSON-RPC 2.0، همگام یا جریانی از طریق SSE، در 6 مهارت                 |
| REST API                    | `/v1/*`                    | چت، Responses، embeddingها، تصاویر، صدا و OCR سازگار با OpenAI              |
| Webhooks                    | `/api/webhooks`            | رویدادها برای Slack، Discord، Telegram یا هر URL با امضای HMAC              |
| Remote CLI                  | `omniroute connect <host>` | کنترل یک نمونهٔ راهدور با توکنهای دسترسی محدودشده                            |

شش مهارت A2A عبارتاند از `smart-routing`، `quota-management`، `provider-discovery`، `cost-analysis`، `health-report` و `list-capabilities`.

**پیش از اتصال:**

- **MCP از طریق HTTP در ابتدا غیرفعال است.** آن را با `omniroute mcp enable --transport streamable-http` یا از صفحهٔ Endpoints داشبورد فعال کنید. در هر زمان فقط یک انتقال HTTP فعال است: `streamable-http` مسیر `/api/mcp/stream` را ارائه میکند و `sse` مسیر `/api/mcp/sse` را.
- **A2A در ابتدا غیرفعال است.** آن را از صفحهٔ Endpoints داشبورد فعال کنید. سپس `POST /a2a` همان قوانین کلید API مربوط به `/v1` را دنبال میکند.
- **MCP راهدور به یک کلید مناسب نیاز دارد.** `/api/mcp/*` بهطور پیشفرض فقط به loopback پاسخ میدهد. از میزبان دیگری، کلیدی با `manage` یا `admin` (همهٔ ابزارها)، یا کلیدی با `mcp:connect` بههمراه دامنههای ابزارهای موردنیازتان ارسال کنید. برای کلیدهای فاقد `manage`/`admin`، دامنههای ابزار همیشه اعمال میشوند.

```bash
# مجموعهابزار OmniRoute را از طریق MCP در اختیار Claude Code قرار دهید:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[سرور MCP](docs/frameworks/MCP-SERVER.md) · [سرور A2A](docs/frameworks/A2A-SERVER.md) · [پروتکلهای عامل](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [وبهوکها](docs/frameworks/WEBHOOKS.md) · [سطوح محافظ مسیر](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## صرفهجویی ۱۵–۹۵٪ در توکنها — بهصورت خودکار

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### نحوه کار — خط لوله، معماری و محاسبات صرفهجویی

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="خط لوله فشردهسازی OmniRoute: یک درخواست نمونه ۱۰٬۰۰۰ توکنی از سوی کلاینت از ۱۳ موتور ترکیبپذیر — Session-Dedup، CCR، Lite، RTK، Responses Tool Output، Headroom، Relevance، Caveman، Aggressive، LLMLingua-2، Ultra و OmniGlyph — عبور میکند و در نمونهٔ پشتهای مستندشده میتواند با حدود ۱٬۰۸۰ توکن به ارائهدهنده برسد. محتوای ساختاریافته با محافظهای نگهداشت و دروازههای وفاداری در هر مرحله محافظت میشود؛ حالتهای صریحاً اتلافی یا آزمایشی ممکن است محتوای واجد شرایط را تبدیل کنند."/>

ترکیب پیشفرض پشتهای `RTK → Caveman` را اجرا میکند. وقتی هر دو روی یک payload ابزار/زمینه یکسان عمل کنند، صرفهجوییها روی هم انباشته میشوند:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

بلوکهای کد، URLها، JSON و دادههای ساختاریافته با موتور نگهداشت **همیشه محافظت میشوند**.

> **وقتی چند توکن کار چندانی انجام نمیدهند، چرا از توکنهای زیاد استفاده کنیم؟** هر درخواست **بهصورت شفاف** از خط لوله فشردهسازی OmniRoute عبور میکند — بدون نیاز به تغییر در کلاینت. اکنون این خط لوله یک **پشتهٔ ۱۳ موتور ترکیبپذیر** است که بهترتیب اجرا میشوند و در هر ترکیب مسیریابی میتوان آنها را با هم ترکیب کرد — با بهرهگیری از ایدههای [RTK](https://github.com/rtk-ai/rtk)، [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ بیش از ۹۰K)، [LLMLingua-2](https://github.com/microsoft/LLMLingua) و [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### پشتهٔ ۱۳ موتوره

موتورها بهترتیب خط لوله اجرا میشوند؛ هر موتور را میتوان بهصورت مستقل و برای هر ترکیب فعال یا غیرفعال و پیکربندی کرد:

<table>
  <tr><th align="center">#</th><th align="left">موتور</th><th align="left">کاری که انجام میدهد</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">محتوای تکرارشده در طول نوبتها را حذف میکند (مبتنی بر آدرس محتوا، بین نوبتها)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">بلوکهای بزرگ را پشت نشانگرهای بازیابی بایگانی میکند تا در صورت نیاز دریافت شوند</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">حذف فاصلههای خالی و کوتاهسازی نشانی تصویر (مبنای کمتأخیر)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">فیلتر هوشمند نتایج ابزار، حذف موارد تکراری و کوتاهسازی (آگاه از فرمان)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON با اولویت بدون اتلاف و فشردهسازی محدودشدهٔ تشخیصی برای خروجیهای shell/patch/search/build (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">فشردهسازی بدون اتلاف دادههای جدولی JSON (حدود ۳۰٪) با استفاده از کُدک <b>GCF</b> همراهشده</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">امتیازدهی استخراجی جملهها بر اساس آخرین پرسوجوی کاربر</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">فشردهسازی نثر مبتنی بر قواعد (حدود ۶۵–۷۵٪ در خروجی)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">خلاصهسازی و پیرسازی تدریجی نوبتهای قدیمی</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">هرس معنایی مبتنی بر ML از طریق MobileBERT ONNX — ایمن برای کد، ناهمگام</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">هرس توکن اکتشافی با یک سطح اختیاری از مدل کوچک (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">کُدگذاری آزمایشی زمینه بهصورت تصویر برای Claude Fable 5 اندازهگیریشده روی سیم مستقیم Anthropic؛ ترنسفورمرهای GPT 5.6 تا زمان دریافت رسیدهای ارائهدهنده همچنان در حالت fail-closed باقی میمانند. چهار پروفایل فشردهسازی (پیشفرض تهاجمی، متعادل، ایمن برای کدنویسی، عبوری) (تهاجمیترین؛ انتخابی)</td></tr>
</table>

بلوکهای کد، URLها و دادههای ساختاریافته **همیشه بهصورت بایتبهبایت حفظ میشوند**. **پیشتنظیمهای تککلیکی** موتورها را با هم ترکیب میکنند:

<table>
  <tr><th align="left">حالت</th><th align="left">صرفهجویی</th><th align="left"><img width="2000" height="0" alt=""> مناسب برای</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~۱۵٪</td><td align="left">پیشفرض امن و همیشه فعال</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~۳۰٪</td><td align="left">کدنویسی روزمره</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~۵۰٪</td><td align="left">جلسههای طولانی با ابزارهای متعدد</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~۷۵٪</td><td align="left">بیشترین صرفهجویی</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>۶۰–۹۰٪</td><td align="left">خروجی shell/test/build/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>۷۸–۹۵٪</b></td><td align="left">پرامپتهای ترکیبی + گزارشهای ابزار</td></tr>
</table>

**نمونهٔ واقعی — حالت Standard:**

> **پیش از فشردهسازی (۶۹ توکن):** _"دلیل re-render شدن کامپوننت React شما احتمالاً این است که در هر چرخهٔ render یک مرجع شیء جدید ایجاد میکنید. وقتی یک شیء inline را بهعنوان prop ارسال میکنید، مقایسهٔ سطحی React هر بار آن را شیئی متفاوت میبیند و همین باعث re-render میشود. پیشنهاد میکنم برای memoize کردن شیء از useMemo استفاده کنید."_
>
> **پس از فشردهسازی (۱۹ توکن):** _"مرجع شیء جدید در هر render. prop شیء inline = مرجع جدید = re-render. آن را در useMemo قرار دهید."_
>
> **همان پاسخ. ۷۲٪ توکن کمتر. بدون هیچ افت دقتی.** ✅

**نمونهٔ PT-BR — حالت [Troglodita](https://github.com/leninejunior/troglodita):**

> **قبل (42 توکن):** _«مشکل این است که کامپوننت دوباره رندر میشود، چون در هر چرخهٔ رندر یک رفرنس جدید از شیء ایجاد میشود. پیشنهاد میکنم از useMemo استفاده کنید.»_
>
> **بعد (12 توکن):** _«رندر مجدد: رفرنس جدید در هر چرخه (شیء inline دوباره ایجاد میشود). استفاده از `useMemo`.»_
>
> **همان پاسخ. حدود ۷۰٪ توکن کمتر. دقت فنی بدون تغییر.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### فراتر از موتورها — سبکهای خروجی، پیچ تنظیم تطبیقی و کنترل برای هر درخواست

پاسخ را شکل دهید، پنجرهٔ context مدل را هدف بگیرید یا برای هر درخواست یک برنامهٔ فشردهسازی انتخاب کنید.

#### سبکهای خروجی

| سبک                           | <img width="2000" height="0" alt=""> چه کاری انجام میدهد                             |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| نثر فشرده                     | حشو و عبارتهای احتیاطی را حذف میکند و جزئیات فنی را حفظ میکند.                       |
| کد کمتر                       | کوچکترین تغییرِ قابلاجرا را درخواست میکند و از کد موجود دوباره استفاده میکند.         |
| دماسبی (توسعهدهندهٔ ارشد تنبل) | بررسی میکند چه چیزهایی قابل استفادهٔ مجدد یا حذف هستند و راهحلِ علت ریشهای را میخواهد. |
| من ADHD دارم (اول اقدام)      | با اقدام شروع میکند، مراحل را شمارهگذاری میکند و با یک گام بعدیِ مشخص پایان میدهد.    |
| CJK فشرده (文言)              | از چینی کلاسیکِ فشرده استفاده میکند. برای `zh` در دسترس است.                          |

هر سبک دارای شدتهای `lite`، `full` و `ultra` است. برای افزودن یک سبک، ورودیای در رجیستری سبکهای خروجی اضافه کنید.

#### بودجهٔ تطبیقی context

| تنظیم | گزینهها                                                                                                                                                                                               |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| سیاست | `reserve-output` (پیشفرض) فضایی برای پاسخ و حاشیهٔ ایمنی کنار میگذارد. `percentage` از سهمی از پنجرهٔ context استفاده میکند. `absolute` یک هدف ثابت توکن تعیین میکند.                                   |
| حالت  | `floor` میتواند برنامهٔ انتخابشده را برای جا شدن در پنجرهٔ context ارتقا دهد. `replace-autotrigger` از بودجه برای ارتقای خودکار استفاده میکند. `off` راهاندازی خودکار بر اساس آستانهٔ توکن را حفظ میکند. |

#### فشردهسازی در کجا تصمیمگیری میشود

| ترتیب | <img width="2000" height="0" alt=""> منبع                    |
| ----- | ------------------------------------------------------------ |
| 1     | هدر درخواست `x-omniroute-compression` شناساییشده             |
| 2     | بازنویسی ترکیب مسیریابی                                      |
| 3     | پروفایل نامگذاریشدهٔ فعال                                     |
| 4     | بودجهٔ تطبیقی context یا راهاندازی خودکار بر اساس آستانهٔ توکن |
| 5     | پیشفرض پنل فشردهسازی                                         |
| 6     | زمانی که هیچ برنامهای اعمال نمیشود، خاموش است                |

کلید سراسری فشردهسازی نسبت به این جدول اولویت دارد. هدر پاسخ `X-OmniRoute-Compression` مقدار `<mode>; source=<source>` را گزارش میکند.

[راهنمای فشردهسازی](docs/compression/COMPRESSION_GUIDE.md) · [فشردهسازی RTK](docs/compression/RTK_COMPRESSION.md) · [موتورهای فشردهسازی](docs/compression/COMPRESSION_ENGINES.md)

ابزار ارزیابی اختیاری (`npm run eval:compression`) وفاداری پاسخ و صرفهجویی توکن را روی یک پیکرهٔ ثابت مقایسه میکند.

<br/>

<a id="quick-start"></a>

# شروع سریع

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="شروع سریع OmniRoute در شش مرحله. با node --version بررسی کنید که Node.js 22.22.2 یا جدیدتر در 22.x، یا 24.x، 25.x یا 26.x باشد. npm install -g omniroute و سپس omniroute را اجرا کنید. داشبورد را در http://localhost:20128 باز کنید، یک گذرواژه تعیین کنید و یک ارائهدهنده متصل کنید. در API Keys، یک کلید OmniRoute ایجاد کنید و هنگام نمایش آن را ذخیره کنید. یک POST به /v1/chat/completions با model auto ارسال کنید. GET /v1/models فهرست مواردی را که کلید شما میتواند به آنها دسترسی داشته باشد نشان میدهد. omniroute configure codex یا omniroute run claude --model auto را اجرا کنید تا ابزار کدنویسی خود را متصل کنید.">

<sub>بازهٔ Node.js از <code>engines.node</code> در <a href="../../../package.json">package.json</a> گرفته شده است. بدون گذرواژهٔ داشبورد، نمیتوانید هنگام راهاندازی ارائهدهندهای اضافه کنید. راهاندازی دستی ابزار: <a href="docs/guides/CLI-INTEGRATIONS.md">یکپارچهسازیهای CLI</a>.</sub>

**نخستین درخواست**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**بررسی مدلهایی که کلید شما میتواند به آنها دسترسی داشته باشد**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**تنظیمات دستی ابزار**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **انتخاب ارائهدهنده.** ارائهدهندهای را انتخاب کنید که شرایط فعلی و سهمیهٔ آن با مورد استفادهٔ شما سازگار باشد. سطوح رایگان ممکن است به ثبتنام، تأیید یا روش پرداخت نیاز داشته باشند. [راهنمای سطوح رایگان](docs/getting-started/FREE-TIERS-GUIDE.md) را بررسی کنید؛ دسترسی بدون کلید تضمینشده نیست و ارائهدهندگانی که با `tos: avoid` علامتگذاری شدهاند، بهطور پیشفرض از `auto` حذف میشوند.

> [!TIP]
> **هشدارهای نصب.** `npm warn ERESOLVE` و هشدارهای وابستگی peer [بیضرر هستند](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **نصب با مسدود بودن هوکهای چرخهٔ حیات.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> درخت مصرفکنندهٔ npm، پیشساخت SQLite، اتصال wreq مخصوص پلتفرم و زمان اجرای اختیاری ONNX CPU را فراهم میکند. اگر از قبل اطلاعات احراز هویت CLI را در keychain سیستم ذخیره میکنید، برای آمادهسازی صریح این اتصال، `omniroute runtime repair --keytar` را اجرا کنید. به [راهنمای رفع اشکال نصب npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install) مراجعه کنید.
>
> **Gemini Web و دیگر ارائهدهندگان مبتنی بر کوکی وب.** بستهٔ npm شامل Playwright است، اما باینری Chromium آن را شامل نمیشود. پیش از نخستین درخواست به ارائهدهندهٔ وب، یادداشت [راهاندازی Playwright Chromium](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) را ببینید.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>روشهای دیگر نصب</b><br/>
      Docker، کد منبع، pnpm، Arch Linux و برنامهٔ دسکتاپ.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">راهنمای راهاندازی → روشهای نصب</a> · <a href="docs/guides/DOCKER_GUIDE.md">راهنمای Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>چیزی کار نمیکند؟</b><br/>
      <code>omniroute doctor</code> پایگاه داده و نقطهٔ پایانی سلامت سرور را بررسی میکند.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">راهنمای رفع اشکال</a></sub>
    </td>
  </tr>
</table>

**کلاینتهایی که نمیتوانند هدرهای سفارشی ارسال کنند**

OmniRoute همچنین نامهای مستعار سازگاری توکنیشده را ارائه میدهد:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

این موارد را فقط برای کلاینتهایی استفاده کنید که نمیتوانند `Authorization: Bearer ...` را پیوست کنند. احراز هویت با هدر همچنان روش ترجیحی است.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## روشهای بیشتر نصب — Docker، سورس، pnpm، Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` از بالاترین نسخهٔ پایدار **منتشرشده** SemVer پیروی میکند. این برچسب git `main` را دنبال نمیکند. برای GitOps، `:X.Y.Z` را ثابت کنید. [کانالهای انتشار Docker](docs/guides/DOCKER_GUIDE.md#release-channels) را ببینید. ایمیج مقدار **`OMNIROUTE_MEMORY_MB=1024`** را تنظیم میکند. این مقدار برای داشبورد و یک گفتوگوی سبک کافی است. **عاملهای کدنویسی** (`POST /v1/responses` از Claude Code، Codex، Grok، …) به heap بسیار بزرگتری برای V8 نیاز دارند؛ در غیر این صورت، فرایند در حدود ۱۲ گیگابایت، هنگام اجرای دو context طولانیِ همپوشان، دچار `FATAL ERROR` میشود. اندازهٔ کانتینر را بزرگتر از heap تنظیم کنید (بافرهای بومی خارج از V8 قرار دارند):

| <img width="2000" height="0" alt=""> بار کاری | Heap (`-e OMNIROUTE_MEMORY_MB`) | کانتینر (`--memory`) |
| --------------------------------------------- | ------------------------------- | -------------------- |
| داشبورد / گفتوگوی سبک                         | `1024` (پیشفرض ایمیج)           | ≥2 g                 |
| یک عامل کدنویسی                               | `8192`                          | ≥10 g                |
| دو `/v1/responses` طولانی همزمان              | `10240`–`12288`                 | ≥12–16 g             |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

جدول کامل: [راهنمای Docker — RAM زمان اجرا](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **کانال Docker پیشانتشار:** `diegosouzapw/omniroute:next` و
> `diegosouzapw/omniroute:next-web` از شاخهٔ پیشفرض فعلی `release/v*`
> پیروی میکنند. این برچسبهای قابلتغییر فقط برای آزمایش اصلاحات منتشرنشده در نظر گرفته شدهاند و
> **برای محیط تولید پشتیبانی نمیشوند**. [کانالهای انتشار Docker](docs/guides/DOCKER_GUIDE.md#release-channels) را ببینید.

**🥟 Bun**

نصب استاندارد `bun install` و نصب سراسری (`bun install -g omniroute`) از طریق تشخیص runtime مربوط به Bun پشتیبانی میشوند:

- **`bun:sqlite` داخلی**: OmniRoute هنگام اجرا تحت Bun از درایور داخلی Bun یعنی `bun:sqlite` استفاده میکند و هنگام اجرا روی Node.js به `better-sqlite3` یا `sql.js` بازمیگردد.
- **انتخاب خودکار bundler وبپک در حالت توسعه**: حالت توسعه (`bun run dev`) بهصورت خودکار Bun را تشخیص میدهد و برای جلوگیری از ناسازگاریهای اتصال بومی V8، Turbopack را غیرفعال کرده و بهجای آن از Webpack استفاده میکند. بیلدهای تولید (`bun run build`) دقیقاً مانند Node از `OMNIROUTE_USE_TURBOPACK` پیروی میکنند: بهطور پیشفرض Turbopack و برای ساخت با Webpack مقدار `OMNIROUTE_USE_TURBOPACK=0` (`Dockerfile.bun` آن را بهعنوان `--build-arg` در دسترس قرار میدهد).
- **Dockerfile اختصاصی Bun**: `Dockerfile.bun` چندمرحلهای برای استقرارهای تولیدی بومی Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# نصب و اجرا با Bun
bun install
bun run dev
```

**🛠️ از سورس**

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
# استفاده از flakeهای Nix
nix develop
npm run dev

# یا استفاده از devbox
devbox run npm run dev
```

📖 [راهنمای Docker](docs/guides/DOCKER_GUIDE.md) — پروفایلهای Compose، HTTPS با Caddy و تونلهای Cloudflare.

**🦭 Podman**

```bash
# ۱. آمادهسازی پوشهٔ دادهٔ متصلشده
mkdir -p data

# ۲. فقط Linux بههمراه Podman محلی rootless (هرگز یک کلاینت Podman Machine راه دور نباشد):
podman unshare chown 1000:1000 ./data

# ۳. تنظیم راهنمای runtime، ساخت ایمیج محلی Compose و راهاندازی
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

در macOS یا Windows، Podman از یک Podman Machine راه دور استفاده میکند: از `podman unshare` صرفنظر کنید و
[راهنمای اختصاصی توپولوژی برای پوشهٔ داده](../../../contrib/podman/README.md#data-directory-permissions-by-topology) را دنبال کنید.

📖 [راهنمای Podman](../../../contrib/podman/README.md) — ساختهای Compose، Podman Machine و
راهاندازی Linux/systemd Quadlet.

**توسعهٔ محلی**

در checkout سورس، `npm ci` و سپس `npm run setup:dev` را اجرا کنید. فرمان setup ابزارهای توسعهٔ بررسیشده را آماده میکند، وابستگیهای بومی را بررسی میکند، فایل `.env` را ایجاد یا بهروزرسانی میکند و hookهای Husky را نصب میکند. برنامه را با `npm run dev` اجرا کنید.

برای runtime بدون داشبورد، از پروفایل Docker `base` (بالا) یا
[راهنمای Termux](docs/guides/TERMUX_GUIDE.md) استفاده کنید. CLI و داشبورد وب توسط
همان فرایند روی یک پورت ارائه میشوند؛ بنابراین در حال حاضر بستهٔ جداگانهای فقط برای CLI وجود ندارد.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute در عمل

<a id="video-guides"></a>

## راهنماهای ویدیویی

سازندگان جامعهٔ کاربری هزاران ویدیو دربارهٔ OmniRoute منتشر کردهاند. از فهرستی استفاده کنید که با نیاز شما مطابقت دارد.

### اگر میخواهید نحوهٔ راهاندازی آن را تماشا کنید

راهنماهای ویدیویی اخیر. هر پیوند در تاریخ 2026-11-16 در برابر نقطهٔ پایانی oEmbed یوتیوب بررسی شده است.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="یوتیوب — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="یوتیوب — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="یوتیوب — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| سازنده                                                            | محتوای ویدیو                                                   | تاریخ انتشار | تعداد بازدید هنگام ثبت |
| ----------------------------------------------------------------- | -------------------------------------------------------------- | ------------ | ---------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | نصب و پیکربندی OmniRoute با APIهای رایگان LLM برای Claude Code | 2026-11-04   |                 55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | اتصال Claude، GPT و Gemini به OmniRoute                        | 2026-10-23   |                  1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | اجرای Hermes Agent از طریق OmniRoute (به زبان عربی)            | 2026-11-05   |                 12,711 |

### اگر میخواهید پربازدیدترین ویدیوها را تماشا کنید

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="اینستاگرام — nick_saraev" width="160"/></a><br/><sub>#1 · nick_saraev</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="اینستاگرام — nnapier7" width="160"/></a><br/><sub>#2 · nnapier7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="یوتیوب — Amidia AI & Tech" width="160"/></a><br/><sub>#3 · Amidia AI & Tech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="یوتیوب — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · Umair Alam Chaudhry</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="اینستاگرام — theopenstack" width="160"/></a><br/><sub>#5 · theopenstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="تیکتاک — migue.baena" width="160"/></a><br/><sub>#6 · migue.baena</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="تیکتاک — milesreevesai" width="160"/></a><br/><sub>#7 · milesreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="تیکتاک — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="یوتیوب — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automates</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> سازنده                                      | پلتفرم         | تاریخ انتشار | بازدیدهای شناختهشده |
| --: | -------------------------------------------------------------------------------- | -------------- | ------------ | ------------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18   |           3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05   |           1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21   |           1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26   |             785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02   |             692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06   |             685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29   |             620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09   |             610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22   |             547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18   |             426,596 |

عنوانها و کپشنهای سازندگان متعلق به خودشان است. برخی از آنها وعدهای فراتر از تضمین OmniRoute میدهند؛ سهمیهها و شرایط ارائهدهندگان تعیین میکنند که در عمل چه چیزی دریافت میکنید.

### اگر اعداد را میخواهید

| <img width="2000" height="0" alt=""> پلتفرم |   ویدیوها | بازدیدهای شناختهشده |
| ------------------------------------------- | --------: | ------------------: |
| YouTube                                     |     2,547 |          17,527,377 |
| Instagram                                   |       680 |          18,210,203 |
| TikTok                                      |       838 |          13,668,846 |
| **مجموع**                                   | **4,065** |      **49,406,426** |

وضعیت در 2026-12-23: **4,065 ویدیوی منحصربهفرد** (YouTube 2,547 · TikTok 838 · Instagram 680)، **49,406,426 بازدید شناختهشده** و **2,505 کانال و پروفایل**. موارد تکراری بر اساس URL متعارف ادغام شدهاند و بیشترین تعداد حفظ شده است؛ ویدیوهایی که هنوز تعداد بازدید ندارند محاسبه نشدهاند. زمانهای گردآوری داده در پلتفرمهای مختلف متفاوت است.

### اگر ویدیویی ساختهاید

**درباره OmniRoute ویدیو ساختهاید؟** یک [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) یا [discussion](https://github.com/cheaper-inference/OmniRoute/discussions) با لینک آن ایجاد کنید تا آن را به اینجا اضافه کنیم.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# انجمن و دریافت کمک

> همهچیز در یک مکان — توسعهدهنده را دنبال کنید، با انجمن گفتگو کنید یا یک issue باز کنید.

| کانال                                          | کجا / چگونه                                                                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — دنبالکردن توسعهدهنده         | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                     |
| 🐙 **GitHub** — دنبالکردن برای انتشارها و نکات | [@diegosouzapw](https://github.com/diegosouzapw)                                                                              |
| 💬 **Discord**                                 | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                        |
| ✈️ **Telegram**                                | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                        |
| 🟢 **WhatsApp — 🌍 جهانی**                     | [پیوستن به گروه](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                             |
| 🟢 **WhatsApp — 🇧🇷 برزیل**                     | [ورود به گروه](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                               |
| 🌍 **وبسایت**                                  | [omniroute.online](https://omniroute.online)                                                                                  |
| 🌍 **🌍انجمن StHub OmniRoute (رایگان)**        | [پورتال sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                         |
| 📦 **کد منبع**                                 | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                      |
| 🐛 **گزارش باگ**                               | [باز کردن یک issue](https://github.com/cheaper-inference/OmniRoute/issues) — خروجی `npm run system-info` را پیوست کنید        |
| 🤝 **مشارکت**                                  | [CONTRIBUTING.md](CONTRIBUTING.md) · [مدل شاخهبندی و انتشار](docs/ops/BRANCHING_MODEL.md) · یک `good first issue` انتخاب کنید |
| 💚 **پشتیبانی از پروژه**                       | [روشهای پشتیبانی ↑](#-support-omniroute) · [حامیان GitHub](https://github.com/sponsors/diegosouzapw)                          |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## پشتهٔ فناوری

آنچه OmniRoute با آن ساخته شده است، مطابق [`package.json`](../../../package.json) در `release/v3.8.56`.

<table>
  <tr><th align="left">لایه</th><th align="left">فناوری</th></tr>
  <tr><td nowrap><b>محیط اجرا</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (نسخههای 22.x از 22.22.2، و نسخههای 24.x تا 26.x). Bun 1.4.5 فقط برای اجرای چند اسکریپت ساخت و یک مسیر سازگاری با بهترین تلاش ثابت شده است؛ محیط اجرای پشتیبانیشده نیست</td></tr>
  <tr><td nowrap><b>زبان</b></td><td>TypeScript 6 برای برنامه و موتور استریم (<code>src/</code> و <code>open-sse/</code>)؛ CLI با نام <code>omniroute</code> در <code>bin/</code>، جاوااسکریپت ماژول ES است</td></tr>
  <tr><td nowrap><b>چارچوب</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4، همراه با Keak CI UI Kit موجود در مخزن (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>پایگاه داده</b></td><td>SQLite با ثبت ژورنال WAL از طریق better-sqlite3، همراه با زنجیرهٔ جایگزینی درایورها — 213 ماژول در <code>src/lib/db/</code> و 281 مهاجرت</td></tr>
  <tr><td nowrap><b>حافظه</b></td><td>جستوجوی تماممتنی SQLite FTS5 + تعبیههای برداری کوانتیزهشدهٔ int8 با زوال نوعدار؛ Qdrant اختیاری</td></tr>
  <tr><td nowrap><b>طرحوارهها</b></td><td>Zod 4 — قراردادهای API و اعتبارسنجی ورودی/خروجی ابزار MCP</td></tr>
  <tr><td nowrap><b>پروتکلها</b></td><td>MCP (stdio / SSE / Streamable HTTP، شامل 129 ابزار) + A2A v0.3 (JSON-RPC 2.0 + SSE) با سازگاری کلاینت A2A v1.0</td></tr>
  <tr><td nowrap><b>استریم</b></td><td>رویدادهای ارسالی از سرور (SSE) + پل WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>فشردهسازی</b></td><td>15 موتور داخلی، شامل RTK، Caveman، LLMLingua-2 (ONNX، بهصورت پیشفرض TinyBERT)، headroom و OmniGlyph</td></tr>
  <tr><td nowrap><b>احراز هویت و امنیت</b></td><td>OAuth 2.0 (PKCE) + JWT + کلیدهای API + احراز هویت محدودهدار MCP · ورود اختیاری با Entra ID، OIDC و TOTP · AES-256-GCM برای دادههای ذخیرهشده · DOMPurify</td></tr>
  <tr><td nowrap><b>مخفیکاری</b></td><td>wreq-js — جعل اثرانگشت TLS با JA3 / JA4، پروکسی 3 سطحی</td></tr>
  <tr><td nowrap><b>تابآوری</b></td><td>مدارشکن ارائهدهنده، زمان خنکشدن اتصال، قفل مدل، عقبنشینی نمایی، پذیرش تطبیقی</td></tr>
  <tr><td nowrap><b>گزارشگیری</b></td><td>pino — گزارشهای JSON ساختیافته همراه با زمینهٔ درخواست</td></tr>
  <tr><td nowrap><b>آزمون</b></td><td>اجراکنندهٔ آزمون Node.js + Vitest + Playwright — بیش از 9,500 فایل آزمون در <code>tests/</code> (واحد، یکپارچهسازی، E2E، امنیت، اکوسیستم)</td></tr>
  <tr><td nowrap><b>سکوها</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64، linux/arm64) · Kubernetes (Kustomize + Helm) · دسکتاپ (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — انتشار npm از طریق Trusted Publishing (OIDC) و انتشار ایمیجهای Docker Hub هنگام انتشار نسخه</td></tr>
  <tr><td nowrap><b>پیوندها</b></td><td><a href="https://omniroute.online">وبسایت</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## مستندات

هر فایل Markdown در [`docs/`](docs/) خارج از ترجمهها در زیر پیوند داده شده است؛ همچنین اسنادی که در بخشهای دیگری از مخزن قرار دارند (راهنمای مشارکت، گزارش تغییرات، READMEهای بستهها و فایل OpenAPI) نیز آمدهاند. نمایه قابل جستوجو در [`docs/README.md`](../../README.md) قرار دارد. ترجمهها به 66 زبان در [`docs/i18n/`](../README.md) موجود هستند.

| اگر شما…                                                     | <img width="2000" height="0" alt=""> ابتدا این را بخوانید  | سپس مرور کنید               |
| ------------------------------------------------------------ | ---------------------------------------------------------- | --------------------------- |
| با OmniRoute تازه آشنا شدهاید                                | [نمایه مستندات](../../README.md)                           | [13 سند](#docs-start)       |
| در حال استقرار یا بهرهبرداری از یک سرور هستید                | [راهنمای Docker](docs/guides/DOCKER_GUIDE.md)              | [24 سند](#docs-deploy)      |
| میخواهید نحوه مسیریابی درخواستها را کنترل کنید               | [موتور Auto-Combo](docs/routing/AUTO-COMBO.md)             | [20 سند](#docs-routing)     |
| میخواهید هزینه و سهمیه مصرف را پیگیری کنید                   | [ردگیری هزینه و مصرف](docs/guides/COST_TRACKING.md)        | [10 سند](#docs-usage)       |
| به یک ارائهدهنده مشخص متصل میشوید                            | [مرجع ارائهدهندگان](docs/reference/PROVIDER_REFERENCE.md)  | [33 سند](#docs-providers)   |
| میخواهید توکن ذخیره کنید یا زمینه اضافه کنید                 | [راهنمای فشردهسازی](docs/compression/COMPRESSION_GUIDE.md) | [11 سند](#docs-compression) |
| از یک ابزار کدنویسی یا CLI مربوط به omniroute استفاده میکنید | [یکپارچهسازیهای CLI](docs/guides/CLI-INTEGRATIONS.md)      | [17 سند](#docs-cli)         |
| در حال ساختن برنامه بر پایه API هستید                        | [مرجع API](docs/reference/API_REFERENCE.md)                | [17 سند](#docs-api)         |
| میخواهید OmniRoute را توسعه دهید یا ترافیک آن را مشاهده کنید | [بازارچه افزونهها](docs/frameworks/PLUGIN_MARKETPLACE.md)  | [16 سند](#docs-extend)      |
| ترافیک بالادستی را از طریق پروکسیها مسیریابی میکنید          | [راهنمای پروکسی](docs/ops/PROXY_GUIDE.md)                  | [6 سند](#docs-network)      |
| در حال بررسی امنیت هستید                                     | [خطمشی امنیتی](SECURITY.md)                                | [17 سند](#docs-security)    |
| میخواهید کد را درک کنید                                      | [معماری](docs/architecture/ARCHITECTURE.md)                | [10 سند](#docs-internals)   |
| میخواهید مشارکت کنید                                         | [مشارکت](CONTRIBUTING.md)                                  | [25 سند](#docs-project)     |
| به دنبال یادداشتهای داراییها هستید                           | [نمادهای پرچم](../../assets/flags/README.md)               | [1 سند](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### اگر با OmniRoute تازه آشنا شدهاید

نصب کنید، به نخستین ارائهدهنده متصل شوید و داشبورد را یاد بگیرید. موضوع: **شروع به کار**.

| سند                                                                 | <img width="2000" height="0" alt=""> به چه پرسشی پاسخ میدهد                 | فایل                                       |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------ |
| [نمایه مستندات](../../README.md)                                    | نمایهای قابل پیمایش از مجموعه کامل مستندات، دستهبندیشده بر اساس هدف         | `docs/README.md`                           |
| [راهنمای شروع سریع](docs/getting-started/QUICK-START.md)            | نصب، اتصال یک ارائهدهنده واجد شرایط و متصل کردن IDE به OmniRoute            | `docs/getting-started/QUICK-START.md`      |
| [راهنمای ارائهدهندگان](docs/getting-started/PROVIDERS-GUIDE.md)     | ارائهدهنده چیست و چگونه مدلهای هوش مصنوعی را به OmniRoute متصل کنیم         | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [راهنمای سطوح رایگان](docs/getting-started/FREE-TIERS-GUIDE.md)     | دسترسی رایگان ارائهدهنده چگونه کار میکند و چگونه آن را مسئولانه ترکیب کنیم  | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [راهنمای Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)      | مقدمهای برای مبتدیان درباره واگذاری انتخاب مدل برای هر درخواست به OmniRoute | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [ارائهدهندگان Web Cookie](docs/getting-started/WEB-COOKIE-GUIDE.md) | استفاده از یک سرویس هوش مصنوعی از طریق نشست فعلی مرورگر، بهجای کلید API     | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [راهنمای میزبانی شخصی](../../getting-started/SELF_HOST_GUIDE.md)    | استقرار خودمیزبان در پنج دقیقه با Docker Compose                            | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [راهنمای کاربر](docs/guides/USER_GUIDE.md)                          | ارائهدهندگان، ترکیبها، یکپارچهسازی CLI و استقرار                            | `docs/guides/USER_GUIDE.md`                |
| [راهنمای راهاندازی](docs/guides/SETUP_GUIDE.md)                     | همه روشهای نصب، پیکربندی ابزار CLI، راهاندازی MCP/A2A و تنظیم زمانمهلت      | `docs/guides/SETUP_GUIDE.md`               |
| [گالری قابلیتها](docs/guides/FEATURES.md)                           | گشتوگذاری تصویری در همه بخشهای داشبورد                                      | `docs/guides/FEATURES.md`                  |
| [سطحها](docs/guides/TIERS.md)                                       | نحوه گروهبندی ارائهدهندگان در سه سطح اقتصادی برای مسیریابی                  | `docs/guides/TIERS.md`                     |
| [عیبیابی](docs/guides/TROUBLESHOOTING.md)                           | مشکلات رایج و راهحلهای آنها، از جمله هشدارهای نصب                           | `docs/guides/TROUBLESHOOTING.md`           |
| [راهنمای حذف نصب](docs/guides/UNINSTALL.md)                         | حذف کامل برای هر روش نصب                                                    | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### اگر در حال استقرار یا بهرهبرداری از یک سرور هستید

OmniRoute را روی لپتاپ، VPS، پلتفرم کانتینری یا تلفن اجرا و آن را پیکربندی کنید. موضوع: **نصب، استقرار و پیکربندی**.

| <img width="2000" height="0" alt=""> سند                                   | به چه پرسشی پاسخ میدهد                                                    | فایل                                      |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------- |
| [راهنمای Docker](docs/guides/DOCKER_GUIDE.md)                              | اجرای Docker، پروفایلهای Compose، HTTPS با Caddy، تونلها و برچسبهای image | `docs/guides/DOCKER_GUIDE.md`             |
| [راهنمای Podman](../../../contrib/podman/README.md)                        | compose در Podman و یکپارچهسازی Quadlet با systemd، نکات SELinux          | `contrib/podman/README.md`                |
| [بستهی Headless Linux VPS](../../../contrib/vps/README.md)                 | اجرای image منتشرشدهی سرور روی VPS لینوکس بدون desktop                    | `contrib/vps/README.md`                   |
| [ابزارهای Windows](../../../contrib/windows/README.md)                     | اسکریپتهای اجرای OmniRoute با دوبارکلیک از checkout منبع Windows          | `contrib/windows/README.md`               |
| [استقرار VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                              | استقرار کامل VM + nginx + Cloudflare                                      | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [استقرار Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                      | استقرار روی Fly.io با ذخیرهسازی پایدار                                    | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [استقرار Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)             | overlayهای Kustomize برای k3s و k8s، بههمراه chart مربوط به Helm          | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [حالت Headless](../../guides/HEADLESS.md)                                  | اجرای تنها proxy مربوط به `/v1/*` بدون dashboard                          | `docs/guides/HEADLESS.md`                 |
| [راهنمای دسکتاپ Electron](docs/guides/ELECTRON_GUIDE.md)                   | برنامهی دسکتاپ برای Windows، macOS و Linux                                | `docs/guides/ELECTRON_GUIDE.md`           |
| [منبع برنامهی Electron](../../../electron/README.md)                       | نحوهی ساخت و بستهبندی wrapper دسکتاپ                                      | `electron/README.md`                      |
| [راهنمای Termux](docs/guides/TERMUX_GUIDE.md)                              | اجرای OmniRoute بهعنوان سرور headless روی Android                         | `docs/guides/TERMUX_GUIDE.md`             |
| [راهنمای PWA](docs/guides/PWA_GUIDE.md)                                    | نصب dashboard بهعنوان یک Progressive Web App                              | `docs/guides/PWA_GUIDE.md`                |
| [Ollama محلی + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)                | اجرای OmniRoute در Docker با Ollama در حال اجرا روی host                  | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                 | استفاده از Docker Model Runner بهعنوان provider محلی                      | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [کانتینر ورود به سیستم مرورگر](../../../docker/vnc-browser/README.md)      | مرورگر ایزوله برای providerهایی که به ورود تعاملی به وب نیاز دارند        | `docker/vnc-browser/README.md`            |
| [حالت Remote](docs/guides/REMOTE-MODE.md)                                  | کنترل OmniRoute راه دور از CLI لپتاپ با tokenهای دارای محدوده             | `docs/guides/REMOTE-MODE.md`              |
| [راهنمای تونلها](docs/ops/TUNNELS_GUIDE.md)                                | در دسترس عموم قرار دادن سرور محلی از طریق تونلها                          | `docs/ops/TUNNELS_GUIDE.md`               |
| [پیکربندی Redis برای محیط Production](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Redis اختیاری برای cacheها، affinity و راهاندازیهای چندنمونهای            | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [راهنمای پایگاه داده](docs/ops/DATABASE_GUIDE.md)                          | schema، migrationها و عملیات پایگاه داده                                  | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                               | نحوهی resolve شدن driver مربوط به SQLite هنگام راهاندازی                  | `docs/ops/SQLITE_RUNTIME.md`              |
| [متغیرهای محیطی](docs/reference/ENVIRONMENT.md)                            | همهی متغیرهای `.env` و مقدار پیشفرض آنها                                  | `docs/reference/ENVIRONMENT.md`           |
| [Feature Flagها](docs/reference/FEATURE_FLAGS.md)                          | toggleهای زمان اجرا و نحوهی تغییر آنها                                    | `docs/reference/FEATURE_FLAGS.md`         |
| [احراز هویت مدیریت](docs/guides/MANAGEMENT-AUTH.md)                        | چهار خانوادهی اعتبارنامه که میتوانند routeهای مدیریت را مجاز کنند         | `docs/guides/MANAGEMENT-AUTH.md`          |
| [راهنمای i18n](docs/guides/I18N.md)                                        | پشتیبانی از ۶۷ زبان، گردشکار ترجمه و RTL                                  | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### اگر میخواهید نحوهی مسیریابی درخواستها را کنترل کنید

ترکیبها، راهبردها، fallbackها و سه سازوکار تابآوری. موضوع: **مسیریابی، ترکیبها و تابآوری**.

| <img width="2000" height="0" alt=""> سند                               | به چه پرسشی پاسخ میدهد                                                       | فایل                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------- |
| [موتور Auto-Combo](docs/routing/AUTO-COMBO.md)                         | عوامل امتیازدهی، راهبردها، بستههای حالت و خودترمیمی                          | `docs/routing/AUTO-COMBO.md`                    |
| [مسیریابی مبتنی بر اشتراک](docs/routing/SUBSCRIPTION_LADDER.md)        | ترجیح اتصالهای شامل طرح پیش از اتصالهای پولی                                 | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                   | رد کردن هر هدفی که رایگان بودن آن بهطور قابلراستیآزمایی تأیید نشده باشد      | `docs/routing/STRICT_ZERO_COST.md`              |
| [موتور اشتراک سهمیه](docs/routing/QUOTA_SHARE.md)                      | تقسیم سهمیه زمانی یک حساب مشترک میان کلیدها                                  | `docs/routing/QUOTA_SHARE.md`                   |
| [ترجیح اتصال کلید API](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | مسیریابی هر پروژه به حساب اصلی خودش با امکان بازگشت                          | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [فهرست مجاز/غیرمجاز نمایش مدلها](docs/routing/MODEL_EXPOSURE_LIST.md)  | مشخص کردن مدلهایی که `/v1/models` معرفی میکند                                | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [هوشمندی مدل](../../routing/MODEL_INTELLIGENCE.md)                     | سیگنال کیفیت ELO مبتنی بر مشارکت جمعی که در مسیریابی استفاده میشود           | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [مسیریابی استدلال](docs/routing/REASONING_ROUTING.md)                  | قوانینی برای مسیریابی بر اساس نیازهای استدلال                                | `docs/routing/REASONING_ROUTING.md`             |
| [بازپخش استدلال](docs/routing/REASONING_REPLAY.md)                     | بازپخش محتوای استدلال برای ارائهدهندگانی که در نوبتهای بعدی به آن نیاز دارند | `docs/routing/REASONING_REPLAY.md`              |
| [مسیریابی قطعی](../../routing/DETERMINISTIC_ROUTING.md)                | راهبردهای قطعی برای ورودی خودمیزبان                                          | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [ورودی OpenAI خودمیزبان](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)    | مسیریابی `/v1/chat/completions` به سرورهای سازگار با OpenAI خودتان           | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [نوبتهای خالی معتبر](../../routing/EMPTY_TURNS.md)                     | نحوه حفظ نوبتهای دستیار بدون متن قابلمشاهده                                  | `docs/routing/EMPTY_TURNS.md`                   |
| [حالت آشوب](docs/guides/CHAOS-MODE.md)                                 | ارسال همزمان یک کار به چند ارائهدهنده                                        | `docs/guides/CHAOS-MODE.md`                     |
| [بودجه تفکر](docs/guides/THINKING_BUDGET.md)                           | بازنویسی پارامترهای تفکر و استدلال کلاینت هنگام ارسال به ارائهدهندگان        | `docs/guides/THINKING_BUDGET.md`                |
| [راهنمای تابآوری](docs/architecture/RESILIENCE_GUIDE.md)               | قطعکننده مدار، خنکسازی اتصال و مسدودسازی مدل                                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [مسیریابی تطبیقی](docs/architecture/ADAPTIVE_ROUTING.md)               | رویدادهای مسیریابی، بازخورد کیفیت و توضیحپذیری                               | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [مسیرهای پذیرش](docs/architecture/admission-lanes.md)                  | دو سامانه مسیر، دروازه هرکدام و محل گزارشدهی آنها                            | `docs/architecture/admission-lanes.md`          |
| [خطمشی مسیریابی](docs/OMNIROUTE_ROUTING_POLICY.md)                     | ترتیب اعمال قوانین تخصیص، سلامت، سهمیه و تأخیر                               | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [بازگشت در خطای ارائهدهنده](docs/OMNIROUTE_PROVIDER_FAILOVER.md)       | نحوه دستهبندی خطاها پیش از تصمیمگیری درباره تلاش مجدد                        | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [تحویل تخصیص](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                    | تفاوت تخصیص و سهمیه ارائهدهنده                                               | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### اگر میخواهید هزینه و سهمیه را پیگیری کنید

برآورد هزینه، پیگیری سهمیه، بودجههای تیمی و دادههای سطح رایگان. موضوع: **استفاده، سهمیه و هزینه**.

| <img width="2000" height="0" alt=""> سند                                     | به چه پرسشی پاسخ میدهد                                                                | فایل                                       |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| [ردیابی هزینه و مخارج](docs/guides/COST_TRACKING.md)                         | هزینه درخواست چگونه برآورد، ثبت و گزارش میشود                                         | `docs/guides/COST_TRACKING.md`             |
| [استفاده، سهمیه و مخارج](docs/guides/USAGE_QUOTA_GUIDE.md)                   | تحلیلهای استفاده، کارتهای سهمیه و محدودیتهای هر کلید                                  | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [مراکز هزینه تیم](../../guides/TEAM_COST_CENTERS.md)                         | گروهبندی کلیدها زیر نظر یک مالک صورتحساب با بودجههای مشترک                            | `docs/guides/TEAM_COST_CENTERS.md`         |
| [قالبهای کلید](../../guides/KEY-TEMPLATES.md)                                | نماهای قابل استفاده مجدد و بدون دادههای محرمانه از تنظیمات کلید API                   | `docs/guides/KEY-TEMPLATES.md`             |
| [گزارشدهی ورودی ذخیرهشده در حافظه نهان](../../ops/CACHED_INPUT_REPORTING.md) | توکنهای خواندهشده از حافظه نهان چگونه در تحلیلها نمایش داده میشوند                    | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [تلهمتری سهمیه](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                           | تلهمتری سهمیه ارائهدهنده در مقایسه با حسابداری                                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [سطوح رایگان و بودجهٔ توکن رایگان](docs/reference/FREE_TIERS.md)              | 34 مخزن با سهمیهٔ منتشرشده و 369 ردیف کاتالوگ با دسترسی رایگان                         | `docs/reference/FREE_TIERS.md`             |
| [رتبهبندی ارائهدهندگان رایگان](docs/guides/FREE_PROVIDER_RANKINGS.md)        | رتبهبندیهای Arena ELO و قابلیت اطمینان مبتنی بر ترافیک واقعی برای ارائهدهندگان رایگان | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [پایش و مشاهدهپذیری](docs/ops/MONITORING_GUIDE.md)                           | نقاط پایانی سلامت، معیارها و گزارشها                                                  | `docs/ops/MONITORING_GUIDE.md`             |
| [ناوبری پایش و هزینهها](docs/architecture/MONITORING_SECTIONS.md)            | ساختار صفحات پایش و هزینه                                                             | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### اگر به یک ارائهدهنده خاص متصل میشوید

کاتالوگ ارائهدهندگان بههمراه راهنماهایی برای ارائهدهندگانی که به راهاندازی ویژه نیاز دارند. موضوع: **ارائهدهندگان**.

| <img width="2000" height="0" alt=""> سند                                        | به چه پرسشی پاسخ میدهد                                                   | فایل                                               |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------- |
| [مرجع Provider](docs/reference/PROVIDER_REFERENCE.md)                           | فهرست تولیدشده از همه providerهای ثبتشده                                 | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Providerهای حذفشده](docs/reference/REMOVED_PROVIDERS.md)                       | Providerهایی که به درخواست اپراتورشان حذف شدهاند                         | `docs/reference/REMOVED_PROVIDERS.md`              |
| [مانیفست افزونه Provider](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)           | مانیفست قابلیتهای provider سازگار با JSON                                | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                           | ارائه مدلهای Claude از طریق حساب Claude Code                             | `docs/providers/CLAUDE_CODE.md`                    |
| [توکن راهاندازی Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)        | اتصال با یک توکن `claude setup-token`                                    | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                      | درخواستهای با قالب OpenAI از طریق نشست احراز هویتشده claude.ai           | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                            | انتقال نوبتهای Codex Responses از طریق ChatGPT Web                       | `docs/providers/CHATGPT_WEB.md`                    |
| [پروفایل پایدار CDP در ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | استفاده مجدد از یک پروفایل پایدار Chrome DevTools                        | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Provider مربوط به Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)  | دو روش استفاده از OpenAI Codex از طریق OmniRoute                         | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                             | Provider آزمایشی Copilot و ملاحظات سیاستی آن                             | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                         | درخواستهای با قالب OpenAI از طریق Microsoft 365 Copilot                  | `docs/providers/COPILOT-M365.md`                   |
| [کلید API و CLI مربوط به Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)      | قرار دادن Cursor پشت OmniRoute بدون نشست IDE                             | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor در Docker](docs/providers/CURSOR-DOCKER.md)                             | راهاندازی Provider مربوط به Cursor هنگام اجرای OmniRoute در یک container | `docs/providers/CURSOR-DOCKER.md`                  |
| [تولید تصویر Cursor](docs/providers/CURSOR_IMAGE.md)                            | تصاویر طرح Cursor در `/v1/images/generations`                            | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed در Docker](docs/providers/ZED-DOCKER.md)                                   | وارد کردن حساب Zed هنگام اجرای OmniRoute در یک container                 | `docs/providers/ZED-DOCKER.md`                     |
| [آغاز به کار Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                | اتصال حسابهای Google One AI (Antigravity)                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [راهاندازی Kiro](docs/guides/KIRO_SETUP.md)                                     | افزودن حسابهای Kiro (دستیار کدنویسی میزبانیشده توسط AWS)                 | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                    | راهاندازی رله AgentRouter سازگار با Anthropic                            | `docs/providers/AGENTROUTER.md`                    |
| [خانوادههای Alibaba و Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)   | نحوه تفکیک خانوادههای provider مربوط به Alibaba و Qwen                   | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                             | مسیریابی از طریق endpointهای Azure، LMSYS و Perplexity در ChatPlayground | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                   | درگاه سازگار با OpenAI که خارج از اینجا میزبانی میشود                    | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                 | مسیریابی گفتگو از طریق درگاه اشتراکی مدیریتشده MiniMax                   | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate و Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                 | Providerهای گفتگو که از فهرست Free-LLM اضافه شدهاند                      | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [رسانه Grok Build OAuth](../../providers/grok-cli-media.md)                     | تصاویر، ویدئو و گفتار از طریق اتصال Grok Build                           | `docs/providers/grok-cli-media.md`                 |
| [تولید تصویر Grok](../../guides/GROK_IMAGES.md)                                 | تصاویر Grok در `/v1/images/generations`                                  | `docs/guides/GROK_IMAGES.md`                       |
| [ورودی تصویر ZCode](../../ops/ZCODE_IMAGES.md)                                  | بلوکهای تصویر بومی برای اجراکننده ZCode                                  | `docs/ops/ZCODE_IMAGES.md`                         |
| [پل Claude دویین](docs/DEVIN_CLAUDE_BRIDGE.md)                                  | اجرای runtime واقعی Claude Code از طریق endpoint آنتروپیک OmniRoute      | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [APIهای بومی fal](../../integrations/FAL_NATIVE.md)                             | APIهای چندوجهی fal با فعالسازی اختیاری                                   | `docs/integrations/FAL_NATIVE.md`                  |
| [گرههای API سفارشی JSON](docs/guides/CUSTOM_JSON_API.md)                        | اتصال endpointهای JSON که با قالب OpenAI کار نمیکنند                     | `docs/guides/CUSTOM_JSON_API.md`                   |
| [وارد کردن providerها از CSV یا JSON](docs/providers/CSV-IMPORT.md)             | ایجاد چندین اتصال کلید API از یک فایل                                    | `docs/providers/CSV-IMPORT.md`                     |
| [افزونه همگامسازی نشست مرورگر](../../guides/SESSION-SYNC-EXTENSION.md)          | همگام نگهداشتن نشستهای providerهای وب                                    | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [کد منبع افزونه همگامسازی نشست](../../../contrib/session-sync/README.md)        | افزونه Chrome و پل loopback برای همگامسازی کوکیهای نشست                  | `contrib/session-sync/README.md`                   |
| [اعتبارسنجی یک مدل سفارشی](../../guides/MODEL-VALIDATION.md)                    | اجرای `omniroute models test-add` پیش از افزودن مدل                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### اگر میخواهید در توکنها صرفهجویی کنید یا context اضافه کنید

موتورهای فشردهسازی prompt، منابع context و حافظه پایدار. موضوع: **فشردهسازی، context و حافظه**.

| <img width="2000" height="0" alt=""> سند                                  | به چه پرسشی پاسخ میدهد                                          | فایل                                             |
| ------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| [راهنمای فشردهسازی](docs/compression/COMPRESSION_GUIDE.md)                | حالتها، محرکها و pipeline فشردهسازی پیشدستانه                   | `docs/compression/COMPRESSION_GUIDE.md`          |
| [موتورهای فشردهسازی](docs/compression/COMPRESSION_ENGINES.md)             | قراردادهای موتور، pipelineهای زنجیرهای و سطوح dashboard/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [فشردهسازی RTK](docs/compression/RTK_COMPRESSION.md)                      | فشردهسازی خروجی فرمان، فیلترها و بازیابی خروجی خام              | `docs/compression/RTK_COMPRESSION.md`            |
| [قالب قوانین فشردهسازی](docs/compression/COMPRESSION_RULES_FORMAT.md)     | schemaهای بسته قوانین JSON برای Caveman و RTK                   | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [بستههای زبانی فشردهسازی](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | تشخیص زبان و نگارش بسته قوانین Caveman                          | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [گسترش فشردهسازی](docs/compression/EXTENDING_COMPRESSION.md)              | افزودن موتور یا گام اختصاصی به pipeline                         | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [ویرایش واگذارشده context](docs/compression/CONTEXT_EDITING.md)           | مدیریت context مختص Claude که به Anthropic واگذار شده است       | `docs/compression/CONTEXT_EDITING.md`            |
| [حافظه](docs/frameworks/MEMORY.md)                                        | حافظه مکالمهای پایدار با FTS5 و بردارها                         | `docs/frameworks/MEMORY.md`                      |
| [context پیکره محلی](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)             | ارائه یک پوشه تأییدشده از فایلهای متنی بهعنوان context          | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [context نُوشن](docs/frameworks/NOTION_CONTEXT.md)                         | استفاده از یک فضای کاری نُوشن بهعنوان منبع context               | `docs/frameworks/NOTION_CONTEXT.md`              |
| [context آبسیدین](docs/frameworks/OBSIDIAN_CONTEXT.md)                    | استفاده از یک vault آبسیدین بهعنوان منبع context                | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### اگر از ابزار کدنویسی یا CLI `omniroute` استفاده میکنید

CLIهای کدنویسی و ویرایشگرها را پیکربندی کنید و از فرمان `omniroute` استفاده کنید. موضوع: **ابزارهای CLI و agentهای کدنویسی**.

| <img width="2000" height="0" alt=""> سند                                    | به چه پرسشهایی پاسخ میدهد                                  | فایل                                          |
| --------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| [یکپارچهسازیهای CLI](docs/guides/CLI-INTEGRATIONS.md)                       | `setup-*`، `configure` و `run` برای هر ابزار پشتیبانیشده   | `docs/guides/CLI-INTEGRATIONS.md`             |
| [مرجع ابزارهای CLI](docs/reference/CLI-TOOLS.md)                            | نکات راهاندازی هر ابزار برای CLIها و ویرایشگرهای کدنویسی   | `docs/reference/CLI-TOOLS.md`                 |
| [پیکربندی Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)            | اتصال Claude Code به یک OmniRoute محلی یا راهدور           | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [پیکربندی Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)                | استفاده از Codex CLI با OmniRoute بهعنوان backend          | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [یکپارچهسازی OpenCode](docs/frameworks/OPENCODE.md)                         | OpenCode چگونه کاتالوگ OmniRoute را میخواند                | `docs/frameworks/OPENCODE.md`                 |
| [افزونه OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                     | نصب و پیکربندی `@omniroute/opencode-plugin-v2`             | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [بسته opencode-plugin-v2](../../../@omniroute/opencode-plugin-v2/README.md) | README بسته برای افزونه OpenCode v2                        | `@omniroute/opencode-plugin-v2/README.md`     |
| [بسته opencode-plugin](../../../@omniroute/opencode-plugin/README.md)       | README بسته برای افزونه OpenCode v1                        | `@omniroute/opencode-plugin/README.md`        |
| [بسته opencode-provider](../../../@omniroute/opencode-provider/README.md)   | تولیدکننده قدیمی پیکربندی برای OpenCode                    | `@omniroute/opencode-provider/README.md`      |
| [شناسه جلسه OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md)         | شناسههای مکالمه OpenCode چگونه در نوبتهای مختلف حفظ میشوند | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [گفتوگوی Copilot در VS Code (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)   | مدلهای OmniRoute در انتخابگر بومی Copilot Chat در VS Code  | `docs/guides/VSCODE-COPILOT.md`               |
| [همراه CLI](../../guides/CLI-COMPANION.md)                                  | همراه داشبورد فقط برای کپیکردن در CLI                      | `docs/guides/CLI-COMPANION.md`                |
| [کاتالوگ مدل CLI](../../guides/CLI-MANUAL-MODELS.md)                        | خواندن کاتالوگ و مدیریت فراداده مدلهای دستی از CLI         | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [قراردادهای راهاندازی CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)             | مانیفست مشترک برای شناسههای CLI، راهاندازی و پیکربندی      | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [آزمونهای smoke برای CLI](../../guides/CLI-SMOKE-TESTS.md)                  | harness ایزوله برای CLIهای کدنویسی نصبشده                  | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [پیشنمایشهای پیکربندی CLI](../../security/CLI-CONFIGURATION.md)             | نحوه مجازشدن پیشنمایشها و نوشتن پیکربندی                   | `docs/security/CLI-CONFIGURATION.md`          |
| [توکن شناسه دستگاه CLI](docs/security/CLI_TOKEN.md)                         | نحوه احراز هویت فرمانهای CLI در برابر API مدیریت محلی      | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### اگر در حال ساخت بر پایه API هستید

API HTTP، OpenAPI، MCP، A2A، ACP و agentهای ابری. موضوع: **APIها و پروتکلهای agent**.

| <img width="2000" height="0" alt=""> سند                           | پاسخ به چه چیزی میدهد                                       | فایل                                       |
| ------------------------------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------ |
| [مرجع API](docs/reference/API_REFERENCE.md)                        | سطح عمومی `/v1` و پراستفادهترین نقاط پایانی مدیریتی         | `docs/reference/API_REFERENCE.md`          |
| [مشخصات OpenAPI](../../openapi.yaml)                               | مشخصات OpenAPI 3.1 قابل خواندن توسط ماشین                   | `docs/openapi.yaml`                        |
| [سازگاری با OpenAI](../../reference/OPENAI_COMPATIBILITY.md)       | API کلاینت مشابه OpenAI در `/v1`                            | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [راهنمای عملیاتی Embeddings](docs/reference/EMBEDDINGS.md)         | نکات اپراتوری برای `POST /v1/embeddings`                    | `docs/reference/EMBEDDINGS.md`             |
| [نمونهکدهای شروع سریع](../../../examples/quickstart/README.md)     | اسکریپتهای قابل کپی و اجرا برای Python، Node.js، PHP و cURL | `examples/quickstart/README.md`            |
| [راهبرد بکاند Relay](docs/reference/RELAY_BACKEND_STRATEGY.md)     | سه حالت Relay برای `/api/v1/relay/chat/completions`         | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [عیبیابی Relay](docs/reference/RELAY_TROUBLESHOOTING.md)           | مشکلات Relay در Vercel، Deno و Cloudflare                   | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [راهنمای MCP Server](docs/frameworks/MCP-SERVER.md)                | نصب، انتقالها و مرجع 129 ابزار                              | `docs/frameworks/MCP-SERVER.md`            |
| [راهنمای سرور MCP](../../../open-sse/mcp-server/README.md)         | ابزارهای MCP، پیکربندیهای IDE، کلاینتهای Python/TS/Go       | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)             | یکپارچهسازی سرور MCP برای تبدیل سند به Markdown             | `docs/integrations/MARKITDOWN_MCP.md`      |
| [فهرست یکپارچهسازیها](../../integrations/README.md)                | سرویسها و ابزارهای خارجی یکپارچهشونده با OmniRoute          | `docs/integrations/README.md`              |
| [راهنمای A2A Server](docs/frameworks/A2A-SERVER.md)                | کارت عامل، وظایف، مهارتها و پخش جریانی                      | `docs/frameworks/A2A-SERVER.md`            |
| [README مربوط به A2A Server](../../../src/lib/a2a/README.md)       | پروتکل JSON-RPC 2.0، مهارتها و مدیریت وظایف                 | `src/lib/a2a/README.md`                    |
| [راهنمای پروتکلهای عامل](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | زمان استفاده از A2A، ACP یا عاملهای ابری                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                      | رجیستری Agent Client Protocol و راهاندازهای CLI             | `docs/frameworks/ACP.md`                   |
| [عاملهای ابری](docs/frameworks/CLOUD_AGENT.md)                     | هماهنگسازی Codex Cloud، Cursor، Devin و Jules               | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                      | تغییر مسیر ترافیک HTTPS عامل IDE از طریق OmniRoute          | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### اگر میخواهید OmniRoute را گسترش دهید یا ترافیک آن را مشاهده کنید

افزونهها، مهارتها، سرویسهای تعبیهشده، وبهوکها، خروجیها و استودیوها. موضوع: **گسترش و مشاهده**.

| <img width="2000" height="0" alt=""> سند                              | به چه پرسشی پاسخ میدهد                                                  | فایل                                     |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------- |
| [بازارچه افزونهها](docs/frameworks/PLUGIN_MARKETPLACE.md)             | افزونههای سرور مستقل و نحوه نصب آنها                                    | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [سیستم افزونه CLI](docs/frameworks/PLUGINS.md)                        | گسترش CLI `omniroute` با افزونههای `omniroute-cmd-*`                    | `docs/frameworks/PLUGINS.md`             |
| [SDK افزونه](docs/frameworks/PLUGIN_SDK.md)                           | مرجع API افزونه                                                         | `docs/frameworks/PLUGIN_SDK.md`          |
| [نمونه افزونه Langfuse](../../../examples/plugins/langfuse/README.md) | ارسال ردگیریهای Langfuse برای هر تکمیل مسیریابیشده                      | `examples/plugins/langfuse/README.md`    |
| [چارچوب مهارتها](docs/frameworks/SKILLS.md)                           | قابلیتهای قابل استفاده مجدد برای مدلها و اپراتورها                      | `docs/frameworks/SKILLS.md`              |
| [کاتالوگ مهارتهای عامل](docs/frameworks/AGENT-SKILLS.md)              | فایلهای SKILL.md که به عاملها نحوه استفاده از OmniRoute را آموزش میدهند | `docs/frameworks/AGENT-SKILLS.md`        |
| [سرویسهای تعبیهشده](docs/frameworks/EMBEDDED-SERVICES.md)             | ابزارهای سایدکار که OmniRoute نصب و بر آنها نظارت میکند                 | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [بکاندهای روتر](docs/architecture/ROUTER_BACKENDS.md)                 | قرارداد مربوط به بکاندهای native، Bifrost، CLIProxy و سایر بکاندها      | `docs/architecture/ROUTER_BACKENDS.md`   |
| [وبهوکها](docs/frameworks/WEBHOOKS.md)                                | وبهوکهای HTTP برای رویدادهای پلتفرم                                     | `docs/frameworks/WEBHOOKS.md`            |
| [خروجیگیری لاگ](docs/frameworks/LOG-EXPORT.md)                        | خروجیگیری پیوسته لاگ فراخوانیها به مخازن تحلیلی                         | `docs/frameworks/LOG-EXPORT.md`          |
| [ارزیابیها](docs/frameworks/EVALS.md)                                 | ارزیابی معیار مسیریابی و کیفیت مدل                                      | `docs/frameworks/EVALS.md`               |
| [بازرس ترافیک](docs/frameworks/TRAFFIC_INSPECTOR.md)                  | اشکالزدای ترافیک HTTPS آگاه از LLM                                      | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [استودیوی Playground](docs/frameworks/PLAYGROUND_STUDIO.md)           | محیط Playground داشبورد                                                 | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [استودیوی ابزارهای جستوجو](docs/frameworks/SEARCH_TOOLS_STUDIO.md)    | ارائهدهندگان جستوجو و دریافت وب در یک استودیو                           | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [رادار](docs/frameworks/RADAR.md)                                     | لایه همپوشان کاتالوگ مدلهای رایگان امضاشده و اختیاری                    | `docs/frameworks/RADAR.md`               |
| [بازیوارسازی](docs/frameworks/GAMIFICATION.md)                        | XP محلی، زنجیرهها و جدولهای رتبهبندی                                    | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### اگر ترافیک بالادستی را از طریق پروکسیها مسیریابی میکنید

پروکسیهای خروجی، استخرهای پروکسی و کنترلهای خروجی. موضوع: **پروکسیها و شبکه**.

| <img width="2000" height="0" alt=""> سند                               | به چه پرسشی پاسخ میدهد                              | فایل                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| [راهنمای پروکسی](docs/ops/PROXY_GUIDE.md)                              | پروکسیهای HTTP، HTTPS و SOCKS5 برای ترافیک بالادستی | `docs/ops/PROXY_GUIDE.md`            |
| [درونریزی گروهی پروکسیهای نامگذاریشده](../../ops/PROXY_BULK_IMPORT.md) | چسباندن همزمان تعداد زیادی پروکسی نامگذاریشده       | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [ترافیک payload پروکسی](../../ops/PROXY_PAYLOAD_TRAFFIC.md)            | شمارندههای payload آپلود و دانلود برای هر پروکسی    | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [پیکربندی محلی proxy-core](../../routing/PROXY_CORE_CONFIG.md)         | تولید پیکربندی هسته محلی از یک اشتراک               | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [API پروکسیهای رایگان](docs/reference/FREE_PROXIES_API.md)             | استخر پالایششده پروکسیهای رایگان و API آن           | `docs/reference/FREE_PROXIES_API.md` |
| [خطمشی خانواده IP خروجی](docs/security/EGRESS_POLICY.md)               | اجبار IPv4 یا IPv6 برای هر پروکسی                   | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### اگر در حال بررسی امنیت هستید

احراز هویت، حفاظها، ایمنسازی و زنجیره تأمین. موضوع: **امنیت و انطباق**.

| <img width="2000" height="0" alt=""> سند                               | به چه پرسشی پاسخ میدهد                                          | فایل                                      |
| ---------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| [خطمشی امنیتی](SECURITY.md)                                            | گزارش آسیبپذیریها و نسخههای پشتیبانیشده                         | `SECURITY.md`                             |
| [محافظهای ایمنی](docs/security/GUARDRAILS.md)                          | محافظهای ایمنی مربوط به PII، تزریق پرامپت و شیوه عملکرد         | `docs/security/GUARDRAILS.md`             |
| [وضعیت احراز هویت inference](../../security/INFERENCE_AUTH_POSTURE.md) | نحوه محافظت از `/v1/models` و endpointهای inference             | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [راهنمای مجوزدهی](docs/architecture/AUTHZ_GUIDE.md)                    | خط لوله مجوزدهی آگاه از مسیر با حالت عدم اعتماد پیشفرض          | `docs/architecture/AUTHZ_GUIDE.md`        |
| [سطوح محافظ مسیر](docs/security/ROUTE_GUARD_TIERS.md)                  | سه سطح حفاظتی برای مسیرهای مدیریتی                              | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [SSO در Entra ID](../../security/ENTRA_SSO.md)                         | توکنهای Microsoft Entra ID برای API کلاینت                      | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                          | کدام مبدأهای مرورگر میتوانند پاسخها را بخوانند                  | `docs/security/CORS.md`                   |
| [انطباق و ممیزی](docs/security/COMPLIANCE.md)                          | سوابق ممیزی برای اقدامات مدیریتی و ارائهدهنده                   | `docs/security/COMPLIANCE.md`             |
| [راهنمای Stealth](docs/security/STEALTH_GUIDE.md)                      | مدیریت اثرانگشت TLS و header                                    | `docs/security/STEALTH_GUIDE.md`          |
| [رمزگشایی MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)           | ضبط شفاف برای CLIهایی که تنظیمات پروکسی را نادیده میگیرند       | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [تشخیص مسدودسازی](docs/security/BAN_DETECTION.md)                      | تشخیص مسدود شدن حسابها از خطاهای upstream                       | `docs/security/BAN_DETECTION.md`          |
| [WAF مربوط به AgentRouter](docs/security/AGENTROUTER_WAF.md)           | فیلتر محتوای مبتنی بر کلیدواژه در upstream مربوط به agentrouter | `docs/security/AGENTROUTER_WAF.md`        |
| [پاکسازی خطاها](docs/security/ERROR_SANITIZATION.md)                   | جلوگیری از نمایش stack traceها در پاسخها                        | `docs/security/ERROR_SANITIZATION.md`     |
| [اعتبارنامههای عمومی](docs/security/PUBLIC_CREDS.md)                   | نحوه درج مقادیر عمومی OAuth مربوط به upstream                   | `docs/security/PUBLIC_CREDS.md`           |
| [زنجیره تأمین](docs/security/SUPPLY_CHAIN.md)                          | دروازههای منشأ و یکپارچگی برای npm و Docker                     | `docs/security/SUPPLY_CHAIN.md`           |
| [یافتههای Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)            | تأییدیه نگهدارنده برای یافتههای زنجیره تأمین                    | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [خط مبنای امنیتی LTS](../../security/LTS_SECURITY_BASELINE.md)         | آمادهسازی امنیتی برای خط LTS نسخه v3.9.x                        | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### اگر میخواهید کد را درک کنید

نحوه کنار هم قرار گرفتن سیستم و روش تغییر آن. موضوع: **معماری و اجزای داخلی**.

| <img width="2000" height="0" alt=""> سند                                          | به چه پرسشی پاسخ میدهد                      | فایل                                                |
| --------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------- |
| [معماری](docs/architecture/ARCHITECTURE.md)                                       | معماری سیستم، جریان داده و اجزای داخلی      | `docs/architecture/ARCHITECTURE.md`                 |
| [مستندات کد](docs/architecture/CODEBASE_DOCUMENTATION.md)                         | شرح گامبهگام آنچه در مخزن وجود دارد         | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [نقشه مخزن](docs/architecture/REPOSITORY_MAP.md)                                  | محل قرارگیری هر بخش از کد                   | `docs/architecture/REPOSITORY_MAP.md`               |
| [معماری open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                       | فضای کاری موتور streaming                   | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [سناریوهای تغییر](../../architecture/MODIFICATION_SCENARIOS.md)                   | دستورالعملهای گامبهگام برای تغییرات رایج    | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [سیستم طراحی](docs/architecture/DESIGN_SYSTEM.md)                                 | هویت بصری و کیت UI فروشنده                  | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR مرز persistence](docs/architecture/persistence-backend-boundary.md)          | persistence قابل اتصال در پشت `src/lib/db/` | `docs/architecture/persistence-backend-boundary.md` |
| [تصمیمهای کلاستر](docs/architecture/cluster-decisions.md)                         | پیشنهاد برای پروفایلهای sidecar اختیاری     | `docs/architecture/cluster-decisions.md`            |
| [مقایسه OmniRoute با گزینههای دیگر](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | مقایسه قابلیتها با routerهای متنباز دیگر    | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [نمودارها](../../diagrams/README.md)                                              | منابع Mermaid و SVGهای exportشده            | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### اگر میخواهید مشارکت کنید

نحوه ورود کارها به پروژه و چگونگی آمادهسازی releaseها. موضوع: **مشارکت، کیفیت و releaseها**.

| <img width="2000" height="0" alt=""> سند                               | پاسخ به چه چیزی میدهد                                       | فایل                                             |
| ---------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------ |
| [مشارکت](CONTRIBUTING.md)                                              | راهاندازی و دستورالعملهای توسعه                             | `CONTRIBUTING.md`                                |
| [آییننامه رفتاری](CODE_OF_CONDUCT.md)                                  | پیمان مشارکتکنندگان                                         | `CODE_OF_CONDUCT.md`                             |
| [گزارش تغییرات](CHANGELOG.md)                                          | تاریخچه انتشار هر نسخه                                      | `CHANGELOG.md`                                   |
| [نقشه راه](../../../ROADMAP.md)                                        | نقاط عطف برنامهریزیشده تا v3.9.0 LTS و پس از آن             | `ROADMAP.md`                                     |
| [محیط توسعهدهنده](docs/DEVELOPER-ENVIRONMENT.md)                       | رفتار محلی `.env` و اسرار در طول توسعه                      | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [مسیر طلایی مشارکت](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)              | کوچکترین چرخه قابلاعتماد توسعه برای یک PR                   | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [مدل شاخهبندی و انتشار](docs/ops/BRANCHING_MODEL.md)                   | PRها به کجا هدفگذاری میشوند و `main` و تگها چه معنایی دارند | `docs/ops/BRANCHING_MODEL.md`                    |
| [ایزولهسازی Worktree](../../ops/WORKTREE_ISOLATION.md)                 | یک worktree و شاخه برای هر وظیفه                            | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [قوانین سختگیرانه](../../ops/HARD_RULES_DETAIL.md)                     | متن کامل و منطق قوانین سختگیرانه پروژه                      | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [محافظت از شاخه main](docs/ops/BRANCH_PROTECTION_MAIN.md)              | تنظیمات حفاظتی موردنیاز                                     | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [صف Omni](../../ops/OMNI_QUEUE.md)                                     | صف ادغام اختصاصی پروژه                                      | `docs/ops/OMNI_QUEUE.md`                         |
| [راهنمای اجرای قطار ادغام](docs/ops/MERGE_TRAIN.md)                    | صف ادغام و رویه دستی قطار ادغام                             | `docs/ops/MERGE_TRAIN.md`                        |
| [صف یکپارچهسازی Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)           | قانون صف اختیاری برای یکپارچهسازیهای ازپیشترکیبشده          | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [دروازههای کیفیت](docs/architecture/QUALITY_GATES.md)                  | هر دروازه کیفیت CI                                          | `docs/architecture/QUALITY_GATES.md`             |
| [راهنمای عملیاتی دروازه کیفیت](docs/ops/QUALITY_GATE_PLAYBOOK.md)      | راهنمای ارزیابی و بازتولید سیستم دروازهها                   | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [قرارداد شواهد کیفیت](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | قالب نسخهبندیشده گزارش پذیرش انتشار                         | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [برنامه پوشش](docs/ops/COVERAGE_PLAN.md)                               | راهبرد پوشش آزمون                                           | `docs/ops/COVERAGE_PLAN.md`                      |
| [هشدارهای ساخت](../../ops/BUILD_WARNINGS.md)                           | هشدارهای موردانتظار ساخت و عیبیابی Bun                      | `docs/ops/BUILD_WARNINGS.md`                     |
| [چکلیست انتشار](docs/ops/RELEASE_CHECKLIST.md)                         | مراحل اعتبارسنجی پیش از انتشار                              | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [سبز نگهداشتن انتشار](docs/ops/RELEASE_GREEN.md)                       | سبز نگهداشتن صف و شاخه انتشار                               | `docs/ops/RELEASE_GREEN.md`                      |
| [راهبرد انتشار](../../ops/RELEASE_STRATEGY.md)                         | مسیر LTS، کانالها و برچسبها                                 | `docs/ops/RELEASE_STRATEGY.md`                   |
| [GO/NO-GO نسخه 3.9.0 LTS](../../ops/LTS_GO_NO_GO.md)                   | چکلیست تصمیمگیری نگهدارنده در پایان v3.8.59                 | `docs/ops/LTS_GO_NO_GO.md`                       |
| [خط مبنای عملکرد](../../ops/PERF_BASELINE.md)                          | خط مبنای عملکرد قابلبازتولید برای مسیر LTS                  | `docs/ops/PERF_BASELINE.md`                      |
| [مجموعه همسانسازی](docs/ops/HOMOLOGATION.md)                           | اعتبارسنجی E2E در محیط واقعی                                | `docs/ops/HOMOLOGATION.md`                       |
| [عملیات جعبه Runner](docs/ops/RUNNER_BOX.md)                           | عملیات Runner CI خودمیزبان                                  | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### اگر به دنبال یادداشتهای داراییها هستید

یادداشتهای مربوط به داراییهای تصویری نگهداریشده در `docs/`. موضوع: **سوابق کاری**.

| سند                                          | <img width="2000" height="0" alt=""> پاسخ به چه چیزی میدهد | فایل                          |
| -------------------------------------------- | ---------------------------------------------------------- | ----------------------------- |
| [نمادهای پرچم](../../assets/flags/README.md) | پرچمهای کشورهایی که توسط انتخابگر زبان استفاده میشوند      | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# مشارکتکنندگان برتر

> OmniRoute بهدست جامعهای پرشور از متنباز شکل گرفته است. این افراد مشارکتهای برجستهای داشتهاند که مستقیماً بر کیفیت، پایداری و گستره پروژه تأثیر میگذارد. **سپاسگزاریم.**

<a id="external-contributors-by-merged-pull-requests"></a>

### مشارکتکنندگان خارجی بر اساس درخواستهای ادغامشده

<table>
  <tr><th align="center">رتبه</th><th align="left">مشارکتکننده</th><th align="center">درخواستهای ادغامشده</th><th align="right">~خطوط تغییریافته</th></tr>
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

<sub>این سرشماری در 2026-11-16 15:55:12 UTC روی <code>release/v3.8.54</code> انجام شد و در 2026-11-17 00:12 UTC برای ادغامهای بعدی دوباره بررسی شد. سرشماری صفحهبندیشدهٔ GraphQL گیتهاب شامل 10,685 درخواست ادغامشده است: 4,399 مورد توسط مالک مخزن، 249 مورد توسط Dependabot، 6 مورد توسط رباتها/برنامههای دیگر، و <b>6,031 درخواست خارجی از 922 مشارکتکنندهٔ متمایز</b>. «خطوط تغییریافته» برابر است با مجموع افزودهها + حذفهای گیتهاب که در 2026-11-17 برای هر درخواست شمارششده در این جدول خوانده شده است و فایلهای تولیدشده، lockfileها، کاتالوگها، ترجمهها و مستندات را نیز شامل میشود؛ این مقدار میزان تغییرات است، نه LOC نوشتهشده توسط مؤلف. 46 مورد از 2,716 درخواست موجود در این جدول، اختلافهای گیتهاب بیش از 500,000 خط را گزارش میکنند (برای نمونه #13399 که افزودن یک ارائهدهندهٔ منفرد است، 2,347 فایل تغییریافته را فهرست میکند) و همین موضوع چندین مجموع بالا را افزایش داده است. رتبهها در صورت تساوی مشترک هستند.</sub>

<a id="github-attributed-commits"></a>

### کامیتهای منتسب به گیتهاب

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 commit منتسب به GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 commit منتسب به GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 commit منتسب به GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 commit منتسب به GitHub</sub>
    </td>
  </tr>
</table>

<sub>بازبینی مجدد در 2026-11-17 00:12:50 UTC: commitهای منتسب به GitHub که API مشارکتکنندگان مخزن برای شاخه پیشفرض <code>release/v3.8.54</code> گزارش کرده است. API تعداد 944 هویت را بازگرداند (430 کاربر، 2 ربات، 512 هویت ناشناس)؛ این جدول نگهدارنده، رباتها و هویتهای ناشناس را حذف میکند و موارد همرتبه را حفظ میکند. این جدول با رتبهبندی PRهای ادغامشده در بالا و سرشماری فراداده Git در پایین متفاوت است.</sub>

> 🙏 قابلیتها، رفع اشکالها و بهبودهای زیرساختی این مشارکتکنندگان، **بخش اساسی** چیزی هستند که OmniRoute را قابلاعتماد و سرشار از قابلیت میکند. هر درخواست pull، هر مورد آزمون و هر فایل ترجمهٔ i18n اهمیت دارد. متنباز بهدست افرادی مانند آنها ساخته میشود.

</div>

---

<br/>

<a id="sponsors"></a>

## حامیان

<div align="center">

از افرادی که هزینهٔ OmniRoute را از جیب خود تأمین میکنند، صمیمانه سپاسگزاریم — هر مشارکت، پروژه را رایگان، مستقل و پویا نگه میدارد.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 حامی فعال ماهانه</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 حامی فعال ماهانه</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 حامی فعال یکباره</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 حامی فعال یکباره</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 حامی ماهانهٔ پیشین</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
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
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 حامی یکبارهٔ پیشین</sub>
    </td>
  </tr>
</table>

<sub>… و دیگرانی که ترجیح میدهند خصوصی بمانند 💛</sub>

<sub>حامیان عمومی GitHub Sponsors در تاریخ 2026-11-17 از طریق API گرافکیوال GitHub Sponsors دوباره اعتبارسنجی شدند: از مجموع 17 حمایت، 13 حمایت عمومی (4 فعال و 9 پیشین) وجود دارد. وضعیت <code>isActive</code> در GitHub برچسبهای فعال بالا را تعیین میکند؛ از حامیان عمومی یکبارهٔ پیشین همچنان قدردانی میشود و حامیان خصوصی ناشناس میمانند. کمکهای Ko-fi، Buy Me a Coffee، Liberapay، PIX و ارز دیجیتال فهرست نشدهاند، زیرا سابقهٔ عمومی حامی ندارند.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 حامی شوید ←</a></b> — هر دلار، OmniRoute را رایگان و مستقل نگه میدارد.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## بیش از ۱٬۲۰۰ مشارکتکننده

</div>

[![مشارکتکنندگان](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>ممیزیشده در 2026-11-17 روی commit <code>release/v3.8.54</code> با commit <code>a9539085bd</code> (۱۳٬۵۲۰ commit، تاریخچه کامل): <b>۱٬۳۱۷ هویت انسانی نرمالسازیشده Git</b> — ۹۴۳ مورد بهعنوان نویسنده commit ظاهر میشوند (از جمله نگهدارنده) و ۳۷۴ مورد فقط در trailerهای صریح <code>Co-authored-by</code> حضور دارند. این سرشماری <code>.mailmap</code> را اعمال میکند، آدرسهای ایمیل را بدون توجه به بزرگی و کوچکی حروف مقایسه میکند، آدرسهای عددی و معمول GitHub noreply را فقط زمانی به هم متصل میکند که یک handle یکسان را کدگذاری کنند، ۱۳۸ هویت ربات/عامل/سرویس/جایگزین و مقادیر trailer که آدرس ایمیل نیستند را حذف میکند، و آدرسهای ایمیل معمولی را صرفاً به دلیل یکسان بودن نام نمایشی ادغام نمیکند. رقم قبلی (۱٬۰۷۴ در <code>1c7135e0fb</code>) بر اساس تاریخچهای اندازهگیری شده بود که فقط ۷٬۹۷۲ مورد از ۱۲٬۰۴۱ commit آن commit را دربر داشت؛ اجرای دوباره این روش روی تاریخچه کامل <code>1c7135e0fb</code> رقم ۱٬۲۳۵ را به دست میدهد، بنابراین افزایش از آن زمان ناشی از مشارکتکنندگان جدید است، نه روش آسانگیرانهتر. تصویر بالا از GitHub Contributors API (۹۴۴ هویت) تهیه شده و چهرههای کمتری نسبت به سرشماری Git نشان میدهد.</sub>

<a id="how-to-contribute"></a>

### نحوه مشارکت

1. مخزن را fork کنید
2. از نوک **فعال** `release/vX.Y.Z` شاخه بگیرید (نه `main`) — [مدل شاخهبندی و انتشار](docs/ops/BRANCHING_MODEL.md) را ببینید
3. شاخه ویژگی خود را ایجاد کنید (`git checkout -b feat/amazing-feature`)
4. تغییرات خود را commit کنید (`git commit -m 'feat: add amazing feature'`)
5. تغییرات را به شاخه ارسال کنید (`git push origin feat/amazing-feature`)
6. یک Pull Request با **base = همان شاخه `release/vX.Y.Z`** باز کنید

برای مشاهده دستورالعملهای دقیق، [CONTRIBUTING.md](CONTRIBUTING.md) را ببینید.

<a id="releasing-a-new-version"></a>

### انتشار نسخه جدید

```bash
# یک انتشار ایجاد کنید — انتشار npm بهصورت خودکار انجام میشود
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## ستارهها

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="نمودار تاریخچه ستارهها" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## قدردانی

OmniRoute بر شانههای غولها ایستاده است. این پروژه بهعنوان فورکی از **[9router](https://github.com/decolua/9router)** و پورتی از پروژهٔ Go یعنی **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** با TypeScript آغاز شد — و از آنجا، هر زیرسیستم زیر از پروژهای متنباز الهام گرفت که پیش از آن به این دستاورد رسیده بود. هرکدام بخش مشخصی از OmniRoute را شکل دادند. این تشکر ما از همهٔ آنهاست. 🙏

> ⭐ تعداد ستارهها از API REST گیتهاب در ۱۶ نوامبر ۲۰۲۶ تأیید شده است — بروید و به این پروژهها ستاره بدهید. این تعداد، یک snapshot دقیقِ مربوط به آن تاریخ است و طبیعتاً تغییر خواهد کرد. GrokBridge در آن تاریخ HTTP 404 برگرداند؛ نسبتدادن آن همچنان حفظ شده است.

<a id="lineage--gateway"></a>

### تبار و درگاه

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوهٔ الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>پروژهٔ اصلیای که این فورک بر پایهٔ آن ساخته شده است — در اینجا با APIهای چندوجهی و یک بازنویسی کامل با TypeScript گسترش یافته است.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>پیادهسازی Go که الهامبخش این پورت JavaScript / TypeScript بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>درگاه هوش مصنوعی که مجموعهدادهٔ عمومی قیمتگذاری آن، همگامسازی ردیابی هزینهٔ ما را تغذیه میکند و مدل نرمالسازی ارائهدهندهٔ آن، بر مسیریابی ما تأثیر گذاشته است.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>کد منبع MIT که در پل همراه ChatGPT Web → Codex Responses موجود در پروژه اقتباس شده است؛ از جمله آداپتورهای نشست مرورگر، قاببندی پاسخ، مصرف و جستوجوی وب.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>الگوهای آن در بازیابی جریان، نامهای مستعار no-thinking، جستوجوی وب جایگزین، محدودیتهای پنجرهٔ لغزان، حذف دادههای حساس از گزارشها و جریانهای راهانداز مقاومسازیشده به کار گرفته شدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>الگوهای انتخاب ابزار Cursor Composer، محدودیت خروجی و ثبت ابزار در اجراکنندهٔ بومی Cursor اقتباس شدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>الگوهای ورود تازه و چرخش refresh-token در احراز هویت مجدد OAuth مربوط به Codex پورت شدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>پیشفرضهای تبدیل سازگار با Claude Code و رفتار سربرگ صورتحساب، در پل مبتنی بر پیکربندی OmniRoute تعمیم داده شدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>نگاشتهای مدل Grok، مولد Statsig جعلی مبتنی بر TypeError، پیشفرضهای درخواست و دستگاه، و پردازشگر پاسخ NDJSON آن بهصورت اساسی در اجراکنندهٔ Grok Web مربوط به OmniRoute اقتباس شدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>منبع اصلی کدِ انتقالیافته در پشت grok2api-merged؛ پیادهسازیهای مدل، سربرگ، payload، Statsig و پردازشگر آن در تبار Grok Web حفظ شدهاند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>کد منبع MIT زیربنایی برای payload و پیشفرضهای دستگاه Grok، مولد Statsig و پردازشگر <code>result.response</code> که از طریق TQZHR و grok2api-merged منتقل شده است.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>منبع انتقالیافتهای که grok2api-merged برای لایهٔ مجموعهٔ پراکسی خود به آن اعتبار داده است؛ OmniRoute این اطلاعیهٔ تبار را حفظ میکند، اما ادعایی دربارهٔ پورتکردن مجموعهٔ پراکسی در اجراکنندهٔ محدود Grok Web ندارد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>پراکسی Grok احراز هویتشده با کوکی و الگوی جریاندهی <code>result.response.token</code> آن، بر انتقال Grok Web در OmniRoute تأثیر گذاشتند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>با پیادهسازی اصلی Grok Web دربارهٔ طراحی بالادست HTTP/مرورگر آن مشورت شد؛ مسیر مستقیم HTTP آن از GrokProxy مشتق شده است، بنابراین ادعایی دربارهٔ پورت مستقل کد مطرح نمیشود.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### زمینه و فشردهسازی توکن — موتورها

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">چگونگی الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>پروژهٔ وایرال «چرا وقتی چند توکن کار را انجام میدهد، از توکنهای زیاد استفاده کنیم» — فلسفهٔ زبان غارنشینی آن، حالت فشردهسازی استاندارد ما و بیش از ۳۰ قانون پرکننده/خلاصهسازی را نیرو میدهد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>فشردهسازی پربازده خروجی فرمان — الهامبخش موتور RTK، DSL فیلتر JSON، بازیابی خروجی خام و خط لولهٔ زنجیرهای RTK → Caveman ما بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>فشردهسازی برگشتپذیر زمینه (SmartCrusher) — الهامبخش موتور <code>headroom</code> و الگوی نشانگر بازیابی <code>ccr</code> ما بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>پژوهش فشردهسازی پرامپت (LLMLingua / LLMLingua-2) — الهامبخش موتور ناهمگام، سازگار با کد و fail-open ما با نام <code>llmlingua</code> بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>درگاه JS/ONNX (MobileBERT / XLM-RoBERTa) که بهعنوان backend رشتهٔ worker برای موتور LLMLingua ما استفاده میشود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>فشردهسازی توکن PT-BR — بستهٔ زبان pt-BR ما را نیرو میدهد: کاهش حشو و حذف کلمات پرکننده، متناسب با دستور زبان پرتغالی برزیلی.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>مهارت وایرال کدنویسی YAGNI برای «توسعهدهندهٔ ارشد تنبل» — الهامبخش سبک خروجی <b>less-code</b> ما بود: هدایت بهسوی کوچکترین تغییرِ کارآمد که کد _تولیدشده_ را کاهش میدهد (همتای محور خروجیِ نثر موجز Caveman).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>سبک پاسخدهی اقداممحور و سازگار با ADHD آن، در سبک خروجی موجز OmniRoute برای پنج زبان به کار گرفته شد.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### قالبهای فشرده، پژوهش توکن و ابزارهای آگاه از کد

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">چگونگی الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — مدل ستونیِ آن با سرصفحه و ردیفها، مرحلهٔ فشردهسازی جدولی ما را شکل داد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>قالب فشردهٔ گراف و طراحی generic-profile آن، بر فشردهسازی جدولی OmniRoute و قالب codec مربوط به Headroom تأثیر گذاشت.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>پیادهسازی MIT TypeScript که مستقیماً بهعنوان codec مربوط به generic-profile در Headroom وارد و توسعه داده شد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>کش Brotli/SQLite بههمراه context-delta برای هر نشست — الهامبخش موتور <code>session-dedup</code> ما بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>فشردهسازی خروجی Bash بههمراه پروفایلهای MCP — الهامبخش رویکرد ما در انصراف از فشردهسازی و کاهش manifest ابزار MCP بود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>فشردهسازی خروجیِ آگاه از محتوا و مبتنی بر نوع فایل، با انصراف در صورت شکست — dispatch مبتنی بر نوع و ردکردن موارد با سود حداقلی ما را تأیید کرد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>«توکنهای شبح را پیدا کنید» — الگوی offload بههمراه handle قابلبازیابی آن، بر رویکرد ما به offload در CCR تأثیر گذاشت.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>طرحی برای گراف نشست و حذف تکراری خطوط در نوبتهای مختلف که بر طراحی session-dedup ما تأثیر گذاشت.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON ستونی Rust، بازیابی مبتنی بر آدرس محتوا و حذف تکراری بین پیامها — طراحی موتورهای <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> ما و ناوردای پایدار در کشِ «فرم فشرده مستقل از موقعیت است» را تأیید کرد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>فشردهسازی طرحواره/توضیحات ابزار MCP — بر کاهش cardinality در manifest ابزار MCP ما تأثیر گذاشت.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>رتبهبندی repo-map به سبک Aider — بر بررسی repo-map / رتبهبندی بازیابی ما تأثیر گذاشت.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>کاهش اعلانی خروجی shell روی MCP — فشردهسازی اعلانی خروجی bash ما را تأیید کرد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>جعبهابزار TypeScript Compiler API — الهامبخش حذف نظرها مبتنی بر parser ما بود که literalهای رشته، template و regex را حفظ میکند.</td></tr>
</table>

<a id="memory--rag"></a>

### حافظه و RAG

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوه الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>لایه حافظهٔ یونیورسال — مدل پروکسی بهعنوان مرز نوشتن/خواندن آن، معماری حافظهٔ ما را شکل داد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>عاملهای حالتمند با حافظهٔ لایهای — الهامبخش مدل لایهای Context Control & Recovery (CCR) ما شد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>ردهبندی ProblemMap از ۱۶ حالت خطای تکرارشوندهٔ RAG/LLM — واژگان مشترک در راهنمای عیبیابی ما.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### بازرسی ترافیک، MITM و پروکسی شفاف

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوه الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>رهگیری/تحلیل MITM ترافیک دستیار کدنویسی ↔ LLM، نیازمندیهای اولیهٔ Traffic Inspector را شکل داد. چهار ماژول که پیشتر از آن استخراج شده بودند — ادغام SSE، نرمالسازی مکالمه، پوشاندن اسرار و پاکسازی هدرها — با پیادهسازیهای مستقل و clean-room مبتنی بر استانداردهای عمومی پروتکل جایگزین شدهاند. دو سطح عبور میزبان (<code>passthrough.ts</code> و <code>_internal/bypass.cjs</code>) همچنان پیادهسازیهای داخلی OmniRoute هستند که بهصورت مستقل دستهبندی شدهاند؛ این دو بهعنوان بخشی از آن جایگزینی بازنویسی نشدند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>مسیریابی شفاف پروکسی بهازای هر فرایند — الهامبخش جمعکردن امن MITM در برابر خرابی، زمانهای بیکاری سوکت، انتساب فرایند با <code>/proc</code> و دریافت TPROXY ما شد.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### دادههای مدل، مشاهدهپذیری و رابط کاربری

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوه الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>پایگاه دادهٔ باز مشخصات، قیمتگذاری و قابلیتهای مدلهای هوش مصنوعی — بهصورت بومی در فهرست مدل ما همگامسازی میشود.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>کتابخانهٔ نمودار مبتنی بر گره که نیروبخش Compression Studio بلادرنگ و Combo/Routing Studio ماست.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>مصورسازی زندهٔ نمودار گردشکار در LangGraph Studio، نمای آبشاری بلادرنگ Studios ما را الهام بخشید.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>مدل مشاهدهپذیری trace → span → generation آن، نمای آبشاری Compression Studio ما را شکل داد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>مشاهدهپذیری مش سرویس Istio — الهامبخش نشانهای circuit-breaker و جلوههای یال خطا در Routing/Combo Studio ما شد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>لوگوهای برندهای AI/LLM که آیکونهای ارائهدهندگان را در سراسر داشبورد ما نمایش میدهند.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>پرچمهای SVG دارای مجوز MIT را که توسط انتخابگر زبان README استفاده میشوند، فراهم میکند.</td></tr>
</table>

<a id="security"></a>

### امنیت

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوه الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>فهرستی گزینششده از کتابخانههای امن بهصورت پیشفرض که انتخابهای امنیتی ما را هدایت میکند (Helmet.js، DOMPurify، ssrf-req-filter، safe-regex، Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### ابزارهای مکمل

<table>
  <tr><th align="left">پروژه</th><th align="center">⭐</th><th align="left">نحوه الهامبخشی به OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>الهامبخش حذف موارد تکراری درخواست، بازگشت اضطراری با هزینهٔ صفر، راهبردهای Auto-Combo قابل اتصال و دستهبندی چندزبانهٔ نیت شد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>بازنگاشت مدل مبتنی بر حساب، اعتبارسنجی مسیر اجرایی و رفتار برچسب طرح آن، runtime مربوط به Antigravity در OmniRoute را شکل داد.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>قالب فشردهٔ شمارش معکوس بازنشانی سهمیهٔ آن، نمایش متناظر محدودیت ارائهدهنده در OmniRoute را الهام بخشید.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>یکپارچهسازیهای ACP آن، تشخیص خودکار عاملهای CLI نصبشده در OmniRoute را الهام بخشید.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>سطح سهمیهٔ Grok Build را شناسایی کرد؛ OmniRoute سپس قالب wire زنده را بهطور مستقل تأیید و اصلاح کرد.</td></tr>
</table>

<a id="license"></a>

## مجوز

مجوز MIT - برای جزئیات به [LICENSE](../../../LICENSE) مراجعه کنید.

---

<div align="center">

**[⬆ بازگشت به بالا](#omniroute--the-free-ai-gateway)** · با ❤️ برای جامعهٔ هوش مصنوعی متنباز ساخته شده است.

<sub>ایجادشده توسط <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · مجوز MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions برای پرسشوپاسخ جامعه فعال شده است -->

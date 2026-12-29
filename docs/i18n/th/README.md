# README (ไทย)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — เกตเวย์ AI ฟรี

**สร้างโดย [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — เขียนโค้ดต่อไปได้ไม่มีสะดุด เครื่องมือ AI ทุกตัว → ผู้ให้บริการ 541 ราย — 140+ รายมีข้อเสนอใช้ฟรี — ผ่าน endpoint เดียว Claude Code, Codex, Cursor, Cline, Copilot และ Antigravity ไปยัง Claude / GPT / Gemini ฟรี พร้อม auto-fallback การบีบอัดแบบซ้อนชั้น RTK + Caveman ช่วยประหยัดโทเค็น 15–95% (~89% โดยเฉลี่ย) — ไม่ชนขีดจำกัด ผู้ให้บริการ AI 541 ราย · 140+ รายมีข้อเสนอใช้ฟรี · กลยุทธ์การกำหนดเส้นทาง 22 แบบ · เริ่มต้นที่ $0 โทเค็นฟรีประมาณ ~11.8B ต่อเดือน รวมข้อมูลจากทุกรายการในแคตตาล็อก รวมข้อเสนอที่สิ้นสุดแล้ว"/>

<br/>

**โทเค็นฟรีประมาณ ~11.8B\* ต่อเดือน ผู้ให้บริการ 541 ราย, 78 รายมีสิทธิ์เข้าถึงฟรี โมเดลฟรีที่แตกต่างกัน 311 รายการ**

OmniRoute นำ tier ฟรีของผู้ให้บริการ AI หลายสิบรายมาไว้เบื้องหลัง API `/v1` เดียว พร้อมทั้งคีย์แบบชำระเงินของคุณ และ endpoint แบบ OpenAI-compatible หรือ Anthropic ที่กำหนดเอง โดยจะเลือกเส้นทางสำหรับแต่ละคำขอ และย้ายไปยังผู้ให้บริการรายถัดไปเมื่อรายหนึ่งใช้ถึงขีดจำกัด OmniRoute ติดตามโควตาทั้งหมด เพื่อให้คุณทราบว่ายังเหลือเท่าใด และการบีบอัดพรอมป์ช่วยให้แต่ละโควตาใช้งานได้นานขึ้น ทั้งหมดนี้ฟรีและเป็นโอเพนซอร์ส

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="แดชบอร์ด OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="ชมวิดีโอ OmniRoute" width="820"/>
</a>

[![เวอร์ชัน npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![ยอดดาวน์โหลด npm ต่อเดือน](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![ยอดดึง Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![รุ่นล่าสุด](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![ยอดดาวน์โหลดแอสเซ็ตการเผยแพร่](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![ดาว](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![ใบอนุญาต: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="ติดตั้ง OmniRoute ด้วย npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="เรียกใช้ OmniRoute ด้วย Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="ดาวน์โหลด OmniRoute สำหรับ macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="ดาวน์โหลด OmniRoute สำหรับ Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="ดาวน์โหลด OmniRoute สำหรับ Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## โทเค็นฟรีประมาณ 11.8B\* / เดือน จากระดับฟรีของผู้ให้บริการภายนอก

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="การ์ดงบประมาณ tier ฟรีของ OmniRoute โทเค็นฟรีประมาณ ~11.8B ต่อเดือน รวมข้อมูลจากทุกรายการในแคตตาล็อก รวมข้อเสนอที่สิ้นสุดแล้ว; ~135M ต่อเดือนเมื่อนับแต่ละโควตาที่ใช้ร่วมกันเพียงครั้งเดียว สูงสุดประมาณ ~266M ในเดือนแรกของคุณด้วยเครดิตสมัครใช้งานแบบใช้ครั้งเดียว โควตา 34 กลุ่มที่มีการเผยแพร่ และรายการในแคตตาล็อก 369 รายการที่เข้าถึงได้ฟรีผ่าน endpoint เดียว ตรวจสอบแคตตาล็อกครั้งล่าสุดเมื่อ 2026-12-16 แถบนี้แสดงที่มาของตัวเลขจริง โดยมีหนึ่งส่วนต่อหนึ่งกลุ่ม เครดิตสมัครใช้งานและผู้ให้บริการฟรีที่ไม่มีเพดานโทเค็นจะถูกแสดงแยกต่างหากและจะไม่ถูกรวมไว้ในตัวเลขนี้ ดูโทเค็นที่ใช้ไปและที่เหลือแบบสดได้ที่ /dashboard/free-tiers"/>

</div>

> **ทุกอย่างที่นี่ฟรี แคตตาล็อกแบบสดขอเพียงดาว GitHub หนึ่งดวง แคตตาล็อกอื่นเรียกเก็บค่าบริการตั้งแต่ US$ 19 ต่อปี ไปจนถึง US$ 49 สำหรับการเข้าถึงข้อมูลแบบสดตลอดชีพ**
> <br/>
> <br/> **นำบัญชีผู้ให้บริการของคุณมาเอง** สิ่งเหล่านี้คือ tier ฟรีจากบุคคลที่สาม ไม่ใช่การมอบโทเค็นจาก OmniRoute สมัครใช้งาน รับข้อมูลรับรองเมื่อผู้ให้บริการร้องขอ และเชื่อมต่อเฉพาะรายที่คุณใช้งานได้ ผู้ให้บริการแต่ละรายกำหนดขีดจำกัด ความพร้อมใช้งาน และข้อกำหนดของตนเอง
> สรุปแบบเคลื่อนไหวของหน้า `/dashboard/free-tiers` แบบสด วิธีนับตัวเลขแต่ละรายการ: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**
> <br/> <sub>ตรวจสอบแคตตาล็อกครั้งล่าสุดเมื่อ 2026-12-16 ตัวเลขอาจเปลี่ยนแปลงได้ทั้งเพิ่มและลด ผู้ให้บริการยุติ tier ฟรีและตัวเลขจริงก็ลดลง ผู้ให้บริการรายใหม่เข้ามาและตัวเลขก็เพิ่มขึ้น เราเผยแพร่ตัวเลขที่แคตตาล็อกคำนวณได้จริง ไม่ใช่กรณีที่ปัดขึ้นให้ดูดีที่สุด</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 ใน 67 ภาษา</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="อังกฤษ (en)" title="อังกฤษ (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="โปรตุเกส — บราซิล (pt-BR)" title="โปรตุเกส — บราซิล (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="โปรตุเกส (pt)" title="โปรตุเกส (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="สเปน (es)" title="สเปน (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="ฝรั่งเศส (fr)" title="ฝรั่งเศส (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="อิตาลี (it)" title="อิตาลี (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="เยอรมัน (de)" title="เยอรมัน (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="ดัตช์ (nl)" title="ดัตช์ (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="รัสเซีย (ru)" title="รัสเซีย (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="ยูเครน (uk-UA)" title="ยูเครน (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="โปแลนด์ (pl)" title="โปแลนด์ (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="เช็ก (cs)" title="เช็ก (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="สโลวัก (sk)" title="สโลวัก (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="โรมาเนีย (ro)" title="โรมาเนีย (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="ฮังการี (hu)" title="ฮังการี (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="บัลแกเรีย (bg)" title="บัลแกเรีย (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="เดนมาร์ก (da)" title="เดนมาร์ก (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="ฟินแลนด์ (fi)" title="ฟินแลนด์ (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="นอร์เวย์ (no)" title="นอร์เวย์ (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="สวีเดน (sv)" title="สวีเดน (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="จีน — ตัวย่อ (zh-CN)" title="จีน — ตัวย่อ (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="จีน — ตัวเต็ม (zh-TW)" title="จีน — ตัวเต็ม (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="ญี่ปุ่น (ja)" title="ญี่ปุ่น (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="เกาหลี (ko)" title="เกาหลี (ko)"></a>
  <a href="README.md"><img src="../../assets/flags/th.svg" width="30" alt="ไทย (th)" title="ไทย (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="เวียดนาม (vi)" title="เวียดนาม (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="อินโดนีเซีย (id)" title="อินโดนีเซีย (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="มลายู (ms)" title="มลายู (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="ฟิลิปปินส์ (phi)" title="ฟิลิปปินส์ (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ฮินดี (hi)" title="ฮินดี (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="คุชราตี (gu)" title="คุชราตี (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="มราฐี (mr)" title="มราฐี (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ทมิฬ (ta)" title="ทมิฬ (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="เตลูกู (te)" title="เตลูกู (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="เบงกอล (bn)" title="เบงกอล (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="อูรดู (ur)" title="อูรดู (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="เปอร์เซีย (fa)" title="เปอร์เซีย (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="อาหรับ (ar)" title="อาหรับ (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="ฮีบรู (he)" title="ฮีบรู (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="ตุรกี (tr)" title="ตุรกี (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="อาเซอร์ไบจาน (az)" title="อาเซอร์ไบจาน (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="สวาฮีลี (sw)" title="สวาฮีลี (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="กรีก (el)" title="กรีก (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="โครเอเชีย (hr)" title="โครเอเชีย (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="เซอร์เบีย (sr)" title="เซอร์เบีย (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="ลิทัวเนีย (lt)" title="ลิทัวเนีย (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="เอสโตเนีย (et)" title="เอสโตเนีย (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="ลัตเวีย (lv)" title="ลัตเวีย (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="สโลวีเนีย (sl)" title="สโลวีเนีย (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="มอลตา (mt)" title="มอลตา (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="ไอริช (ga)" title="ไอริช (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="กันนาดา (kn)" title="กันนาดา (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="มาลายาลัม (ml)" title="มาลายาลัม (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="โอเดีย (or)" title="โอเดีย (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ปัญจาบ (pa)" title="ปัญจาบ (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="เนปาล (ne)" title="เนปาล (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="สิงหล (si)" title="สิงหล (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="พม่า (my)" title="พม่า (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="เขมร (km)" title="เขมร (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="เฮาซา (ha)" title="เฮาซา (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="โยรูบา (yo)" title="โยรูบา (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="อิกโบ (ig)" title="อิกโบ (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="อัมฮาริก (am)" title="อัมฮาริก (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="อุซเบก (uz)" title="อุซเบก (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="จอร์เจีย (ka)" title="จอร์เจีย (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="อาร์เมเนีย (hy)" title="อาร์เมเนีย (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="บอสเนีย (bs)" title="บอสเนีย (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### เข้าร่วมชุมชน

**👋 ติดตามผู้ดูแลโครงการ — รับข่าวผู้ให้บริการรายใหม่ รุ่นเผยแพร่ และเคล็ดลับก่อนใคร:**

[![ติดตาม Diego บน LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![ติดตาม @diegosouzapw บน GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![เว็บไซต์](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**คำถาม เคล็ดลับเกี่ยวกับผู้ให้บริการ แผนงาน และการสนับสนุน → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 ช่องทางทางการ](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [พอร์ทัล](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![ดาว](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![อันดับประวัติดาว](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![อันดับ GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![เกตเวย์ LLM แบบโอเพนซอร์ส](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="อันดับดาวของ OmniRoute: เกตเวย์ LLM แบบโอเพนซอร์สห้าอันดับแรกตามจำนวนดาวบน GitHub โดยมีเพียง OmniRoute เท่านั้นที่มีชื่ออยู่ อัปเดตทุกวันจาก GitHub API"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## Gateway ยังคงเติบโต

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="เส้นทางการเผยแพร่ของ OmniRoute ช่วงเตรียมการ: v3.8.50 ถึง v3.8.53 (รีจิสทรี การแยกย่อย โหมด headless) และ v3.8.54 (โครงสร้างพื้นฐานสำหรับการเผยแพร่ รุ่นเตรียมการสุดท้าย) ช่วงตรวจสอบ โดยเน้นการแก้ไขก่อนและยังคงมีการปรับปรุงเข้ามาอย่างต่อเนื่อง: v3.8.55 การทดสอบลักษณะการทำงานและขอบเขต, v3.8.56 canary และค่าพื้นฐานด้านประสิทธิภาพ, v3.8.57 การตรวจสอบด้านความปลอดภัยและการปฏิบัติตามข้อกำหนด, v3.8.58 การทดลองตัดรุ่น 3.9.0 และ v3.8.59 การหยุดการเปลี่ยนแปลงขั้นสุดท้ายและ GO/NO-GO จากนั้นจึงเป็น v3.9.0 LTS: สาย stable/v3 โดย v4 จะเริ่มต้นบน develop ไม่มี v3.8.60"/>

<p align="center"><b><a href="../../../ROADMAP.md">แผนงาน</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">กลยุทธ์การเผยแพร่</a> · <a href="../../ops/LTS_GO_NO_GO.md">เช็กลิสต์ LTS GO/NO-GO</a> · <a href="SECURITY.md#lts-support-window-v39x">ช่วงการสนับสนุน LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## ติดตั้ง เชื่อมต่อผู้ให้บริการ แล้วกำหนดเส้นทางผ่าน endpoint เดียว

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="สี่ขั้นตอนในการใช้ OmniRoute ติดตั้งด้วย npm install -g omniroute เรียกใช้ omniroute เชื่อมต่อผู้ให้บริการและสร้างคีย์ API ในแดชบอร์ด จากนั้นเรียก http://localhost:20128/v1 ด้วย model auto"/>

```bash
# หลังจากเชื่อมต่อผู้ให้บริการแล้ว ให้สร้างคีย์ OmniRoute ของคุณในแดชบอร์ด → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` ต้องมีเส้นทางที่เข้าเกณฑ์ การติดตั้งใหม่อาจไม่มีเป้าหมายแบบไม่ต้องใช้คีย์ที่เข้าเกณฑ์ และผู้ให้บริการแบบไม่ต้องใช้คีย์อาจปฏิเสธไคลเอ็นต์จากบุคคลที่สาม ผู้ให้บริการที่ระบุเป็น `tos: avoid` ซึ่งรวมถึง Kiro จะถูกตัดออกจากการกำหนดเส้นทางอัตโนมัติโดยค่าเริ่มต้น การเชื่อมต่อบัญชีจะไม่เปลี่ยนการตั้งค่านี้ ดู [คู่มือ Free Tiers](docs/getting-started/FREE-TIERS-GUIDE.md) ก่อนเลือกผู้ให้บริการ</sub>

<sub>สคริปต์เริ่มต้นแบบคัดลอกแล้ววางสำหรับ **Python, Node.js, PHP และ cURL**: [`examples/quickstart/`](../../../examples/quickstart/) เวอร์ชันทีละขั้นตอน: [เริ่มต้นใช้งานอย่างรวดเร็ว](#quick-start)</sub>

<br/>

<br/>

<a id="the-promise"></a>

# คำมั่นสัญญา

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="คำมั่นสัญญา — endpoint เดียวและผู้ให้บริการ 541 ราย การสลับเส้นทางอัตโนมัติช่วยให้การกำหนดเส้นทางดำเนินต่อไปได้ตราบใดที่ยังมีเป้าหมายอื่นที่พร้อมใช้งานอยู่ หกเสาหลัก: การสลับเส้นทางที่ยืดหยุ่นผ่านผู้ให้บริการ 541 ราย · ประหยัดโทเค็นได้สูงสุด 95% สำหรับเวิร์กโหลดที่เข้าเกณฑ์ · เริ่มต้นที่ $0 ด้วยผู้ให้บริการมากกว่า 140 รายที่มีข้อเสนอใช้ฟรี และผู้ให้บริการแบบใช้ฟรีตลอดไปที่ให้บริการซ้ำหรือไม่ต้องใช้คีย์ 59 ราย · การผสานรวม CLI/เอเจนต์ 39 รายการผ่านการกำหนดค่าเดียว · รองรับความเข้ากันได้กับ OpenAI, Claude, Gemini และ Responses API ที่ /v1 · การควบคุมสำหรับการใช้งานจริง ซึ่งรวมถึง circuit breaker, TLS stealth, MCP 129 เครื่องมือ, A2A, หน่วยความจำ, guardrails, evals และการประกาศการทดสอบแบบ static มากกว่า 65,000 รายการในไฟล์ทดสอบที่ติดตามมากกว่า 9,500 ไฟล์"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# ทำไมต้อง OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="ทำไมต้อง OmniRoute — เลิกสลับใช้งานแดชบอร์ด 10 แห่ง คีย์ API ที่หมดอายุ และค่าใช้จ่ายที่พุ่งขึ้นโดยไม่คาดคิด ปัญหาที่พบเป็นประจำ 10 ประการเทียบกับวิธีแก้ไข: โควตาหมดอายุโดยไม่ได้ใช้ → ใช้ประโยชน์จากการสมัครสมาชิกให้สูงสุด; ติดขีดจำกัดอัตราระหว่างเขียนโค้ด → การสลับเส้นทางอัตโนมัติ 4 ระดับ (การสมัครสมาชิก → API → ราคาถูก → ฟรี); ผลลัพธ์จากเครื่องมือกินโทเค็น → การบีบอัด RTK + Caveman (15–95%); API ราคาแพง → การกำหนดเส้นทางที่ปรับต้นทุนให้เหมาะสม โดยลองราคาต่อโทเค็นอินพุตที่ต่ำกว่าก่อน; เครื่องมือทุกตัวต้องตั้งค่าแยกกัน → endpoint เดียว แดชบอร์ดเดียว; AI ถูกบล็อก → พร็อกซี 3 ระดับ + TLS stealth; คีย์ใช้งานไม่ได้ → ความยืดหยุ่น 3 ชั้น (circuit breaker, การพักคีย์, การล็อกเอาต์โมเดล); ทีมใช้การสมัครสมาชิกร่วมกัน → กลุ่มคีย์พร้อมโควตาแบ่งปันอย่างเป็นธรรม; พรอมต์ส่งผ่านคลาวด์ของผู้อื่น → local-first พร้อมคีย์ที่เข้ารหัสด้วย AES-256-GCM; มองไม่เห็นค่าใช้จ่าย → การวิเคราะห์แบบเรียลไทม์ (การใช้งาน, โควตา, การประหยัด, เวลาแฝง p95)"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="โฟลว์คำขอของ OmniRoute: IDE หรือ CLI ของคุณ (Claude Code, Cursor, Cline…) เรียกใช้ endpoint ภายในเครื่องเดียว (http://localhost:20128/v1); OmniRoute Smart Router (การบีบอัด RTK + Caveman, กลยุทธ์การกำหนดเส้นทาง 22 แบบ, circuit breaker, TLS stealth, MCP, A2A, guardrails) สามารถสลับเส้นทางผ่านผู้ให้บริการ 4 ระดับได้ตราบใดที่ยังมีเป้าหมายที่พร้อมใช้งานและเข้าเกณฑ์อยู่ — ระดับ 1 การสมัครสมาชิก, ระดับ 2 คีย์ API, ระดับ 3 ราคาถูก และระดับ 4 ฟรี"/>

</div>

<br/>

## พร้อมใช้งาน

ทุกส่วนของ README นี้จัดกลุ่มตามสิ่งที่คุณต้องการทำ

| เป้าหมาย                | ส่วน                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **เริ่มต้น**              | [ติดตั้ง เชื่อมต่อผู้ให้บริการ แล้วกำหนดเส้นทางผ่านปลายทางเดียว](#install-connect-a-provider-then-route-through-one-endpoint) · [เริ่มต้นอย่างรวดเร็ว](#quick-start) · [วิธีติดตั้งเพิ่มเติม](#more-install-methods--docker-source-pnpm-arch) · [โควตาโทเคนระดับฟรี](#free-tokens) · [ภาษา](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **ทำความเข้าใจ**        | [คำมั่นสัญญา](#the-promise) · [ทำไมต้อง OmniRoute?](#why-omniroute) · [สิ่งที่ทำให้ OmniRoute แตกต่าง](#what-sets-omniroute-apart) · [เกตเวย์พัฒนาอย่างต่อเนื่อง](#the-gateway-keeps-growing) · [มีอะไรใหม่](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **กำหนดเส้นทาง**        | [ชุดผสม](#combos-the-flagship) · [`auto` แบบไม่ต้องตั้งค่า](#zero-config-just-use-auto) · [กลยุทธ์การกำหนดเส้นทาง 22 แบบ](#routing-strategies) · [ชั้นความทนทาน](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **ผู้ให้บริการและเครื่องมือ** | [ผู้ให้บริการ AI](#ai-providers) · [แล็บรายใหญ่ทุกราย](#every-major-lab--through-one-endpoint) · [ใช้ฟรีทุกวันหรือทุกเดือน](#free-every-day-or-month) · [ช่วงทดลองใช้และเครดิตจากการสมัคร](#trial-and-signup-credits) · [CLI และเอเจนต์เขียนโค้ดที่เข้ากันได้](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **เรียกใช้งาน**          | [OmniRoute ทำงานที่ใด](#where-omniroute-runs) · [OmniCopilot สำหรับ VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray สำหรับ macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [เป็นส่วนตัวและให้ความสำคัญกับการทำงานภายในเครื่อง](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **CLI และโปรโตคอล**    | [CLI, MCP และ A2A แบบครบถ้วน](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [โหมดระยะไกล](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [เชื่อมต่อเอเจนต์](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **ประหยัดโทเค็น**        | [ภาพรวมการบีบอัด](#save-1595-tokens--automatically) · [วิธีการทำงาน](#how-it-works--pipeline-architecture--savings-math) · [สแตกเอนจินทั้ง 13 รายการ](#engine-stack) · [สไตล์เอาต์พุตและการควบคุมต่อคำขอ](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **ดูการทำงาน**          | [OmniRoute ในการใช้งานจริง](#omniroute-in-action) · [คู่มือวิดีโอ](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **ข้อมูลอ้างอิง**          | [สแตกเทคโนโลยี](#tech-stack) · [เอกสารประกอบ](#documentation) · [ผู้ใช้ใหม่](#if-you-are-new-to-omniroute) · [ผู้ดูแลระบบ](#if-you-are-deploying-or-operating-a-server) · [เอกสารการกำหนดเส้นทาง](#if-you-want-to-control-how-requests-are-routed) · [ค่าใช้จ่ายและโควตา](#if-you-want-to-track-spend-and-quota) · [คู่มือผู้ให้บริการ](#if-you-are-connecting-a-specific-provider) · [โทเค็นและบริบท](#if-you-want-to-save-tokens-or-add-context) · [เครื่องมือเขียนโค้ดและ CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [ส่วนขยายและทราฟฟิก](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [พร็อกซีต้นทาง](#if-you-route-upstream-traffic-through-proxies) · [การตรวจสอบความปลอดภัย](#if-you-are-reviewing-security) · [โค้ด](#if-you-want-to-understand-the-code) · [การมีส่วนร่วม](#if-you-want-to-contribute) · [หมายเหตุเกี่ยวกับแอสเซ็ต](#if-you-are-looking-for-asset-notes) |
| **ชุมชน**               | [ชุมชนและความช่วยเหลือ](#community--help) · [เข้าร่วมชุมชน](#join-the-community) · [ผู้มีส่วนร่วมสูงสุด](#top-contributors) · [ตาม pull request ที่ถูกรวม](#external-contributors-by-merged-pull-requests) · [ตามคอมมิตที่ระบุแหล่งที่มาจาก GitHub](#github-attributed-commits) · [ผู้มีส่วนร่วมทั้งหมด](#1200-contributors) · [วิธีมีส่วนร่วม](#how-to-contribute) · [การเผยแพร่เวอร์ชันใหม่](#releasing-a-new-version) · [ดาว](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **การสนับสนุนและเครดิต**  | [สนับสนุน OmniRoute](#support-omniroute) · [ผู้สนับสนุน](#sponsors) · [มิตรสหายโอเพนซอร์ส](#supported-by-our-open-source-friends) · [ใบอนุญาต](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **กิตติกรรมประกาศ**      | [ภาพรวม](#acknowledgments) · [สายสืบทอดและเกตเวย์](#lineage--gateway) · [เอนจินการบีบอัด](#context--token-compression--engines) · [รูปแบบกะทัดรัดและเครื่องมือที่เข้าใจโค้ด](#compact-formats-token-research--code-aware-tooling) · [หน่วยความจำและ RAG](#memory--rag) · [การตรวจสอบทราฟฟิกและ MITM](#traffic-inspection-mitm--transparent-proxy) · [ข้อมูลโมเดล การสังเกตการณ์ และ UI](#model-data-observability--ui) · [ความปลอดภัย](#security) · [เครื่องมือเสริม](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                              |

<br/>

<a id="combos-the-flagship"></a>

## คอมโบ: ฟีเจอร์เด่น

1. **เริ่มต้นด้วย `auto`** ตั้งค่าโมเดลในไคลเอ็นต์ที่รองรับ OpenAI OmniRoute จะสร้างคอมโบเสมือนจากผู้ให้บริการที่เชื่อมต่ออยู่และจัดอันดับตัวเลือกแบบเรียลไทม์
2. **บันทึกคอมโบเพื่อควบคุมได้มากขึ้น** เลือกชื่อ รายการเป้าหมาย และกลยุทธ์ จากนั้นใช้ชื่อนั้นเป็นโมเดล กลยุทธ์จะกำหนดว่าเป้าหมายใดจะถูกลองก่อน และเป้าหมายที่เหลือจะถูกลองอย่างไร

คอมโบจะกำหนดเส้นทางข้ามโมเดลโดยอัตโนมัติ เมื่อโควตาหมด ผู้ให้บริการล้มเหลว หรือโมเดลถูกล็อก ระบบจะลองเป้าหมายถัดไปที่มีสิทธิ์ใช้งานและยังพร้อมให้บริการ

<a id="zero-config-just-use-auto"></a>

### ไม่ต้องตั้งค่า: ใช้ `auto` ได้เลย

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

ตัวแปรรูปแบบต่าง ๆ ใช้ปรับน้ำหนัก Last-known-good routing จะคงการกำหนดเส้นทางไว้กับผู้ให้บริการล่าสุดที่ทำงานสำเร็จจนกว่าจะล้มเหลว จากนั้นจึงจัดอันดับใหม่ `auto/fast` และ `auto/cheap` ใช้แสดงความต้องการ โดยไม่ได้รับประกันว่าจะเป็นโมเดลที่เร็วที่สุดหรือถูกที่สุด

| Model ID            | Behavior                                                                                                                                                                                                                |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | น้ำหนักเริ่มต้นแบบสมดุล                                                                                                                                                                                                       |
| `auto/fast`         | ให้น้ำหนักกับเวลาแฝงต่ำและสุขภาพของผู้ให้บริการ                                                                                                                                                                                   |
| `auto/cheap`        | ให้น้ำหนักกับราคาตามแค็ตตาล็อกที่ต่ำกว่า                                                                                                                                                                                          |
| `auto/coding`       | น้ำหนักที่ให้ความสำคัญกับคุณภาพสำหรับการสร้างโค้ด                                                                                                                                                                                  |
| `auto/smart`        | น้ำหนักที่ให้ความสำคัญกับคุณภาพ พร้อมการสำรวจ 10% (ค่าเริ่มต้น 5%)                                                                                                                                                                   |
| `auto/lkgp`         | การกำหนดเส้นทางแบบ last-known-good อย่างชัดเจน โดยใช้น้ำหนักเดียวกับ `auto`                                                                                                                                                     |
| `auto/subscription` | ใช้เฉพาะโควตาแพ็กเกจที่ตรวจสอบแบบเรียลไทม์แล้ว หากไม่มีโควตาที่พร้อมใช้งาน จะส่งคืน HTTP 503 และหลีกเลี่ยงการสำรองไปใช้บริการที่มีค่าใช้จ่าย                                                                                                      |
| `auto/thrifty`      | แพ็กเกจ → ไม่มีคีย์ → ฟรี → ราคาถูก → พรีเมียม อาจไปถึงโมเดลที่มีค่าใช้จ่าย และจะกลับไปใช้แพ็กเกจเมื่อโควตาและช่วงพักอนุญาต                                                                                                                     |
| `auto/offline`      | ให้น้ำหนักกับโควตาและพื้นที่เหลือของขีดจำกัดอัตราการใช้งาน คำขอยังคงถูกส่งไปยังผู้ให้บริการของคุณ                                                                                                                                             |
| `auto/chaos`        | ใช้หนึ่งโมเดลต่อผู้ให้บริการแบบขนาน สูงสุดห้าโมเดลโดยค่าเริ่มต้น หรือสิบโมเดลเมื่อมีการกำหนดค่า การเรียกไปยังต้นทางหนึ่งครั้งต่อโมเดล ส่งคืนคำตอบที่จัดอันดับสูงสุด หรือคำตอบสุดท้ายจากแผงที่ทำงานสำเร็จหากโมเดลอันดับสูงสุดล้มเหลว ใช้ `fusion` เพื่อสังเคราะห์คำตอบด้วยผู้ตัดสิน |

ตัวอย่างหมวดหมู่และระดับที่ไม่บังคับ ได้แก่ `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` และ `auto/vision` หากไม่มีตัวเลือกที่เชื่อมต่ออยู่ซึ่งตรงกัน คำขอจะส่งคืน HTTP 503 และพูลจะยังคงมีขนาดแคบ [คู่มือ Auto-Combo](./docs/routing/AUTO-COMBO.md) · [การกำหนดเส้นทางโดยให้แพ็กเกจเป็นอันดับแรก](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### หรือสร้างของคุณเอง: กลยุทธ์การกำหนดเส้นทาง 22 แบบ

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI รองรับกลยุทธ์ 15 จากทั้งหมด 22 แบบ ส่วนแดชบอร์ดและ API ของคอมโบรองรับครบทั้ง 22 แบบ

| Strategy            | Behavior                                                                                                                                                                    |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | จัดอันดับตัวเลือกแบบเรียลไทม์ด้วยตัวให้คะแนน Auto-Combo แบบ 16 ปัจจัย                                                                                                                   |
| `cache-optimized`   | เลือกบัญชีที่มีแนวโน้มเก็บคำนำหน้าพรอมต์ไว้ในแคชมากที่สุด                                                                                                                                 |
| `context-optimized` | ลองใช้หน้าต่างบริบทที่ทราบว่ามีขนาดใหญ่ที่สุดก่อน                                                                                                                                        |
| `context-relay`     | รักษาลำดับของคุณไว้และส่งสรุปการสนทนาเมื่อสลับบัญชี                                                                                                                                    |
| `cost-optimized`    | เรียงตามราคาของโทเค็นอินพุตในแค็ตตาล็อก โดยให้รายการที่ไม่ทราบราคาอยู่ท้ายสุด ค่าใช้จ่ายจริงของคำขอสุดท้ายอาจแตกต่างกันได้                                                                         |
| `expiry-first`      | ใช้โควตาที่มีแนวโน้มจะหมดอายุก่อน โดยเริ่มจากโควตาคงเหลือต่อชั่วโมงจนกว่าจะรีเซ็ตที่สูงที่สุด                                                                                                     |
| `fill-first`        | ใช้เป้าหมายแรกที่พร้อมใช้งานต่อไปจนกว่าโควตาจะหมดหรือเกิดข้อผิดพลาด จากนั้นจึงไปยังเป้าหมายถัดไป                                                                                              |
| `fusion`            | ส่งคำถามไปยังแผงตัวเลือกแบบขนานและให้ผู้ตัดสินสังเคราะห์เป็นคำตอบเดียว                                                                                                                   |
| `headroom`          | เลือกความจุว่างที่มากที่สุดจากหน้าต่าง 5 ชั่วโมงและรายสัปดาห์                                                                                                                             |
| `jev`               | TypeSafe Jev จะเลือกว่ารายการใดในลิสต์ที่จัดอันดับของคุณจะทำงาน เปิดใช้ `COMBO_JEV_STRATEGY_ENABLED` เพื่อส่งข้อความบางส่วนต่อคำขอและใช้การเรียก TypeSafe แบบมีค่าใช้จ่าย หากปิดไว้ ระบบจะใช้ลำดับของคุณ |
| `least-used`        | เลือกเป้าหมายที่มีจำนวนคำขอที่บันทึกไว้ในคอมโบนี้น้อยที่สุด                                                                                                                                 |
| `lkgp`              | ลองใช้ผู้ให้บริการที่สำเร็จล่าสุดก่อน หากไม่เช่นนั้นจะรักษาลำดับของคุณไว้                                                                                                                      |
| `p2c`               | สุ่มตัวเลือกสองเป้าหมายแล้วเลือกตามอัตราความสำเร็จและเวลาแฝง                                                                                                                         |
| `pipeline`          | ส่งเอาต์พุตของแต่ละขั้นตอนไปยังเป้าหมายถัดไปตามลำดับ และส่งคืนเฉพาะคำตอบสุดท้าย                                                                                                           |
| `priority`          | ลองใช้เป้าหมายตามลำดับของคุณ การยึดติดกับเซสชันจะรักษาลำดับดังกล่าวไว้                                                                                                                   |
| `quota-weighted`    | ข้ามบัญชีที่ใช้โควตาจนหมดแล้ว และสุ่มเลือกตามโควตาคงเหลือกับโหลดที่กำลังดำเนินการ                                                                                                           |
| `random`            | สุ่มลำดับใหม่สำหรับแต่ละคำขอ เป้าหมายแรกเดิมอาจถูกเลือกซ้ำได้                                                                                                                           |
| `reset-aware`       | ให้คะแนนโควตาคงเหลือและเวลาจนกว่าจะรีเซ็ตในหน้าต่างเซสชันและรายสัปดาห์                                                                                                                |
| `reset-window`      | ลองใช้บัญชีที่หน้าต่างโควตาจะรีเซ็ตเร็วที่สุด                                                                                                                                            |
| `round-robin`       | วนตามลำดับ โดยค่าเริ่มต้นให้แต่ละเป้าหมายทำสำเร็จสามครั้ง                                                                                                                              |
| `strict-random`     | แจกจ่ายจากสำรับที่สับแล้ว เพื่อให้แต่ละเป้าหมายเป็นตัวนำหนึ่งครั้งก่อนเริ่มซ้ำ                                                                                                                   |
| `weighted`          | สุ่มเลือกเป้าหมายแรกตามน้ำหนัก และเก็บรายการที่เหลือไว้เป็นตัวสำรอง การแบ่งนี้เป็นไปตามหลักสถิติ ใช้ `round-robin` หากต้องการวนตามลำดับอย่างเคร่งครัด                                                 |

กลยุทธ์โควตาใช้ข้อมูลแบบเรียลไทม์เมื่อผู้ให้บริการรายงานข้อมูลดังกล่าว รวมถึงหน้าต่างการสมัครใช้งาน 5 ชั่วโมงและรายสัปดาห์ `fusion` และ `pipeline` จะเรียกต้นทางหลายครั้งต่อคำขอ

ตัวให้คะแนนแบบ 16 ปัจจัยใช้โควตา สถานะ ความคุ้มค่า เวลาแฝง ความเหมาะสมกับงาน ความเสถียร ลำดับความสำคัญของระดับ ความสอดคล้องกับระดับ ความตรงตามความจำเพาะ ความสอดคล้องกับบริบท ความสอดคล้องกับแคช ความพร้อมใช้งานของเซสชัน ความสอดคล้องกับหน้าต่างการรีเซ็ต ความหนาแน่นของการเชื่อมต่อ คุณภาพ และความน่าเชื่อถือ น้ำหนักจะแตกต่างกันไปตามโปรไฟล์ โดยค่าเริ่มต้นความสอดคล้องกับแคช ความสอดคล้องกับหน้าต่างการรีเซ็ต และความน่าเชื่อถือจะมีน้ำหนักเป็นศูนย์ [ปัจจัยการให้คะแนน](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="กริดภาพเคลื่อนไหวที่แสดงวิธีที่กลยุทธ์การกำหนดเส้นทางคอมโบสาธารณะทั้ง 22 รายการของ OmniRoute เลือก จัดลำดับ หรือเชื่อมโยงเป้าหมาย"/>

ในคอมโบที่บันทึกไว้ซึ่งมี `strategy: "auto"` ค่า `config.routerStrategy` จะเลือก `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` หรือ `decision` [กลยุทธ์เราเตอร์อัตโนมัติ](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="กลยุทธ์เราเตอร์อัตโนมัติแปดแบบพร้อมตัวเลือกตัวอย่างและชื่อเรียกย่อที่จัดกลุ่มไว้ โดย nadir และ decision จะย้อนกลับไปใช้ rules เมื่อไม่มีตัวตัดสินใจ"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### มีความทนทานในตัว: 3 เลเยอร์ที่เป็นอิสระต่อกัน

ข้อผิดพลาดจะได้รับการจัดการในสามขอบเขต เพื่อให้โมเดลที่มีปัญหาหนึ่งตัวไม่ทำให้บัญชีของตนเองใช้งานไม่ได้ และบัญชีที่มีปัญหาหนึ่งบัญชีไม่ทำให้ผู้ให้บริการของตนเองใช้งานไม่ได้

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="ความทนทานของ OmniRoute: 3 เลเยอร์การซ่อมแซมตัวเองที่เป็นอิสระต่อกัน โดยเลือกใช้เลเยอร์ที่เหมาะสมกับความล้มเหลวแต่ละประเภท เลเยอร์ 1 ตัวตัดวงจรของผู้ให้บริการ (ผู้ให้บริการทั้งราย): จะทริปเฉพาะเมื่อเกิด 408/500/502/503/504 เปิดวงจรหลังเกิดความล้มเหลว 8 ครั้งสำหรับผู้ให้บริการ OAuth หรือ 12 ครั้งสำหรับผู้ให้บริการคีย์ API รีเซ็ตหลัง 60 วินาที หรือ 30 วินาทีเพื่อเข้าสู่การตรวจสอบแบบ HALF-OPEN และกู้คืนแบบทำเมื่อจำเป็น ขณะอยู่ในสถานะ OPEN คอมโบจะเปลี่ยนเส้นทางไปยังผู้ให้บริการรายถัดไป เลเยอร์ 2 ช่วงพักการเชื่อมต่อ (คีย์หรือบัญชีหนึ่งรายการ): ค่าเริ่มต้น 5 วินาทีสำหรับ OAuth หรือ 3 วินาทีสำหรับคีย์ API เพิ่มเวลารอแบบทวีคูณพร้อมตัวป้องกันฝูงแห่ ความสำเร็จจะล้างสถานะข้อผิดพลาด คีย์ที่อยู่ระหว่างพักหนึ่งรายการจะถูกข้าม ขณะที่คีย์พี่น้องยังคงให้บริการ เลเยอร์ 3 การล็อกโมเดล (โมเดลหนึ่งรายการ): 429, 404 หรือการปฏิเสธการเข้าถึงเฉพาะโมเดลจะล็อกเฉพาะโมเดลดังกล่าว ไม่ใช่การเชื่อมต่อทั้งหมด สถานะสิ้นสุด (ถูกแบน หมดอายุ เครดิตหมด) ต้องรอผู้ดูแลดำเนินการ ไม่ใช่ช่วงพักการเชื่อมต่อ"/>

#### หากผู้ให้บริการทั้งรายหยุดให้บริการ

**ตัวตัดวงจรของผู้ให้บริการ** จะเปิดวงจรหลังเกิดความล้มเหลว 8 ครั้ง (OAuth) หรือ 12 ครั้ง (คีย์ API) โดยมีสถานะ 408, 500, 502, 503 หรือ 504 คอมโบจะข้ามผู้ให้บริการรายนั้นขณะที่วงจรเปิดอยู่ หลังจาก 60 วินาทีหรือ 30 วินาที คำขอตรวจสอบหนึ่งรายการจะเป็นตัวตัดสินว่าจะปิดวงจรหรือไม่

#### หากคีย์หรือบัญชีหนึ่งรายการถูกจำกัดอัตรา

**ช่วงพักการเชื่อมต่อ** จะพักเฉพาะการเชื่อมต่อนั้น โดยเพิ่มเวลารอแบบทวีคูณ เริ่มจาก 5 วินาที (OAuth) หรือ 3 วินาที (คีย์ API) คีย์อื่นของผู้ให้บริการรายเดียวกันยังคงให้บริการได้

#### หากโมเดลหนึ่งรายการถูกปฏิเสธ

**การล็อกโมเดล** จะบล็อกเฉพาะโมเดลดังกล่าวในการเชื่อมต่อนั้น หลังได้รับ 429, 404 หรือการปฏิเสธการเข้าถึงเฉพาะโมเดล โมเดลอื่นในการเชื่อมต่อเดียวกันยังคงให้บริการได้

การเชื่อมต่อที่ถูกแบน หมดอายุ หรือเครดิตหมดเป็นสถานะสิ้นสุด ไม่ใช่ช่วงพักการเชื่อมต่อ โดยต้องรอให้คุณแก้ไข

<sub>[เอนจิน Auto-Combo](docs/routing/AUTO-COMBO.md) · [คู่มือความทนทาน](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## สิ่งที่ทำให้ OmniRoute แตกต่าง

<img src="../../diagrams/comparison-table.svg" width="100%" alt="สิ่งที่ทำให้ OmniRoute แตกต่าง — ภาพรวมฟีเจอร์ ณ วันที่เปรียบเทียบกับ 9router, OpenRouter, CLIProxyAPI และ LiteLLM ใน 13 ความสามารถ OmniRoute: ผู้ให้บริการ 541 ราย, ผู้ให้บริการกว่า 140 รายที่มีข้อเสนอฟรี, กลยุทธ์การกำหนดเส้นทาง 22 แบบ, การบีบอัดโทเค็นด้วย 13 เอนจิน, เซิร์ฟเวอร์ MCP ในตัวพร้อมเครื่องมือ 129 รายการ, โปรโตคอลเอเจนต์ A2A, หน่วยความจำถาวร, guardrails, เอเจนต์บนคลาวด์, การพรางลายนิ้วมือ TLS, Desktop/Termux/PWA และ UI 67 ภาษา OmniRoute ใช้สัญญาอนุญาต MIT และโฮสต์ด้วยตนเองได้ ความสามารถและจำนวนของคู่แข่งอาจเปลี่ยนแปลง โปรดดูวิธีการที่ลิงก์ไว้"/>

<sub>📊 วิธีการโดยละเอียดและรายละเอียดรายฟีเจอร์เมื่อเทียบกับ 9router, OpenRouter, CLIProxyAPI และ LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## สนับสนุนโดยเพื่อนโอเพนซอร์สของเรา

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — ปัญญาประดิษฐ์แนวหน้าที่เปิดกว้าง · 2.8T พารามิเตอร์ · บริบท 1M โทเค็น"/>
  </a>
</p>

> **ต้องการเข้าร่วมในฐานะเพื่อนโอเพนซอร์สหรือไม่?** บริษัทเหล่านี้สนับสนุนโอเพนซอร์สและช่วยให้ OmniRoute เดินหน้าต่อไปได้ — และเราประกาศอย่างเปิดเผยว่าโทเค็นทุกโทเค็นที่พวกเขามอบให้ถูกนำไปใช้ที่ใด ติดต่อเราได้ที่: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="เพื่อนโอเพนซอร์สผู้ก่อตั้ง"/>
    </td>
    <td>
      ขอขอบคุณ <b>Kimi (Moonshot AI)</b> เพื่อนโอเพนซอร์สผู้ก่อตั้งของเรา ที่ให้การสนับสนุนโครงการนี้! Kimi คือแล็บ AI ที่อยู่เบื้องหลังตระกูลโมเดล K2 และ K3 แบบเปิดน้ำหนัก — <b>Kimi K3</b> มอบหน้าต่างบริบทขนาด 1M โทเค็น ความสามารถด้านการมองเห็นในตัว และการเขียนโค้ดระดับแนวหน้าในราคาที่เป็นเพียงเศษเสี้ยวของโมเดลแบบปิด อีกทั้งยังใช้งานได้ทันทีร่วมกับ Claude Code, Codex และเครื่องมือเขียนโค้ดทุกตัวที่ OmniRoute ให้บริการ
      <br/><br/>
      <b>การสนับสนุนของ Kimi ช่วยขับเคลื่อนอะไรบ้าง:</b> เครดิต API ของ Kimi ช่วยขับเคลื่อนกระบวนการเผยแพร่ที่ตรวจสอบโดย AI ของ OmniRoute — ขั้นตอน <i>การตรวจสอบการผสานรวมที่ขับเคลื่อนโดย Kimi K3</i> ซึ่งตรวจสอบ pull request ทุกครั้งก่อนเผยแพร่ — รวมถึงการพัฒนาฟีเจอร์ในแต่ละวัน การรองรับ Kimi ระดับชั้นหนึ่งมีให้ใช้บนทั้งสองช่องทาง: <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> โดยตรง (<code>kimi-k3</code>) และ <a href="https://www.kimi.ai/code?aff=omniroute">แผนการเขียนโค้ด Kimi Code</a> (OAuth และ API key) นอกจากนี้ OmniRoute ยังเป็นโครงการโอเพนซอร์สโครงการแรกจากบราซิลในโครงการสนับสนุนของ Kimi <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>รับ Kimi API key พร้อมเครดิตเพิ่ม 15% →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="เพื่อนโอเพนซอร์ส"/>
    </td>
    <td>
      ขอขอบคุณ <b>Cheaper Inference</b> เพื่อนโอเพนซอร์สของ OmniRoute ที่ให้การสนับสนุนโครงการนี้! Cheaper Inference คือเกตเวย์ที่จัดอันดับตามต้นทุนและจำหน่ายโมเดลแนวหน้าจำนวน 42 โมเดล — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok และ MiniMax — ผ่าน endpoint เดียวที่เข้ากันได้กับ OpenAI โดยกำหนดเส้นทางคำขอแต่ละรายการไปยังผู้ให้บริการที่มีสิทธิ์และมีราคาถูกที่สุด โดยไม่เรียกเก็บเงินเกินกว่าราคาตามรายการของผู้สร้างโมเดล
      <br/><br/>
      <b>การรองรับระดับชั้นหนึ่งใน OmniRoute:</b> Chat Completions, endpoint <code>/v1/responses</code> แบบเนทีฟ, การมองเห็น, การเรียกใช้เครื่องมือ และโมเดลสร้างภาพ 3 รายการ (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code> ซึ่งเข้าถึงได้ในรูปแบบ <code>cheaperinference/&lt;model&gt;</code>) <a href="https://cheaperinference.com/?utm_source=omniroute"><b>รับ API key →</b></a>
    </td>
  </tr>
</table>

<sub>ลิงก์ที่ติดแท็ก <code>aff=omniroute</code> เป็นลิงก์พันธมิตร โดยช่วยสนับสนุนโครงการโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ</sub>

<br/>

<details open>
<summary><sub><b>🎟️ โปรโมชันจากพันธมิตร</b> — คูปองสมัครใช้งานฟรีจากผู้ให้บริการที่ไม่ได้สนับสนุนเรา (คลิกเพื่อขยาย)</sub></summary>

<sub><i>ส่วนนี้มีไว้สำหรับรหัสแนะนำ/คูปองเท่านั้น พันธมิตรผู้สนับสนุนอยู่ในส่วน <b>🤝 สนับสนุนโดยเพื่อนโอเพนซอร์สของเรา</b> ด้านบน OmniRoute ไม่มีการสนับสนุนหรือความร่วมมือกับผู้ให้บริการที่ระบุไว้ที่นี่ — คูปองเหล่านี้เป็นคูปองสาธารณะที่ทุกคนสามารถใช้ได้</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — ลิงก์แนะนำ (เว็บไซต์ทางการ: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>เครดิตเช็กอินรายวัน $25</b> และการสมัครด้วยรหัสเชิญจะได้รับเพิ่มอีก $50 (ตรวจสอบเมื่อ 2026-11-28; เซิร์ฟเวอร์ฟรี คาดว่าจะมีความหน่วงสูงกว่า — เหมาะสำหรับการทดสอบ ไม่ใช่การใช้งานจริง) รองรับใน OmniRoute ระดับชั้นหนึ่งตั้งแต่ <b>v3.8.50</b>: Chat Completions, รูปแบบ wire format ที่เข้ากันได้กับ Anthropic และเส้นทางที่เข้ากันได้กับ OpenAI รายการโมเดลสาธารณะในปัจจุบันแสดง <code>gpt-6.1-sol</code> และ <code>gpt-5.6-sol</code> <b><a href="https://agentrouter.org/register?aff=70LM">สมัครใช้งาน →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>ลิงก์พันธมิตร — OmniRoute ไม่มีการสนับสนุนหรือความร่วมมือกับผู้ให้บริการรายนี้</i></sub>
    </td>
  </tr>
</table>

<sub>รู้จักผู้ให้บริการรายอื่นที่มีคูปองสมัครใช้งานฟรีที่คุ้มค่าและเป็นประโยชน์ต่อผู้ใช้ OmniRoute หรือไม่? เปิด issue แล้วเราจะเพิ่มไว้ที่นี่</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## สนับสนุน OmniRoute

OmniRoute ใช้สัญญาอนุญาต MIT และได้รับการดูแลแบบเปิดเผย หากช่วยประหยัดเวลาหรือค่าใช้จ่ายให้คุณได้ ต่อไปนี้คือวิธีช่วยให้โครงการยังคงเป็นอิสระ การสนับสนุนจะไม่มีผลต่อการกำหนดเส้นทาง: สิ่งที่ได้รับคือการมองเห็น ไม่ใช่ลำดับการจัดอันดับ

<table>
  <tr><th align="left">วิธีการ</th><th align="left">เหมาะสำหรับ</th><th align="left">ลิงก์</th></tr>
  <tr><td nowrap><b>กด Star ให้ repo</b></td><td>ฟรี และช่วยเพิ่มการมองเห็น</td><td><a href="https://github.com/cheaper-inference/OmniRoute">กด Star ให้ OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>บริจาคครั้งเดียวหรือรายเดือน ไม่มีค่าธรรมเนียมแพลตฟอร์มสำหรับการสนับสนุนจากบัญชีส่วนบุคคล</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>ทิปครั้งเดียวอย่างรวดเร็ว ผู้บริจาคไม่ต้องสมัครสมาชิก</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>การแสดงน้ำใจเล็ก ๆ น้อย ๆ แบบไม่เป็นทางการ</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>บริจาคประจำ ดำเนินงานโดยองค์กรไม่แสวงหาผลกำไร</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>บริษัท, ใบแจ้งหนี้</sub></td><td>กำลังจะเปิดให้บริการ: collective กำลังรอการอนุมัติจาก fiscal host และยังไม่รับเงินสมทบในขณะนี้</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (บราซิล)</td><td>โอนทันที ไม่มีค่าธรรมเนียม</td><td>คีย์และ QR ด้านล่าง</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero เร็ว ๆ นี้)</td><td>ที่อยู่ด้านล่าง</td></tr>
</table>

### การสนับสนุนในนามบริษัท

บริษัทสามารถสนับสนุนได้ทันทีจากบัญชีองค์กร GitHub ผ่าน GitHub Sponsors ซึ่งรองรับการเรียกเก็บเงินแบบออกใบแจ้งหนี้สำหรับองค์กร [หน้า Open Collective](https://opencollective.com/omniroute) จัดเตรียมไว้สำหรับบริษัทที่ต้องการใบแจ้งหนี้และการทำบัญชีแบบเปิดเผยต่อสาธารณะ แต่จะเปิดให้ใช้งานก็ต่อเมื่อ fiscal host อนุมัติแล้ว การพิจารณาด้านภาษีจะขึ้นอยู่กับ fiscal host ดังกล่าวและประเทศของคุณ OmniRoute ไม่รับรองว่าเงินสมทบจะสามารถนำไปลดหย่อนภาษีได้

### PIX (บราซิล)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="คิวอาร์โค้ด PIX ของ OmniRoute"/>

คีย์ (สุ่ม): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix คัดลอกและวาง:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">เหรียญ</th><th align="left">เครือข่าย</th><th align="left"><img width="2000" height="0" alt=""> ที่อยู่</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>ที่อยู่จะแจ้งให้ทราบเร็ว ๆ นี้</td></tr>
</table>

> [!IMPORTANT]
> ส่งเหรียญแต่ละรายการผ่านเครือข่ายที่แสดงไว้เท่านั้น การโอนผ่านเครือข่ายที่ไม่ถูกต้องอาจทำให้สูญเสียเงิน

พบข้อบกพร่องหรือมีข้อเสนอแนะใช่ไหม เปิด [Discussion](https://github.com/cheaper-inference/OmniRoute/discussions)

<br/>

<p><strong>หมายเหตุสำหรับนักพัฒนา:</strong> โครงการอาจสร้างไฟล์ <code>.env</code> ในเครื่องระหว่างการติดตั้ง npm/postinstall เพื่อความสะดวกของนักพัฒนา ไฟล์นี้ถูกละเว้นโดยตั้งใจผ่าน <code>.gitignore</code> และต้องไม่ commit ไฟล์ดังกล่าว หากเผลอ commit ไปแล้ว ให้เปลี่ยน secrets ที่ถูกเปิดเผยและลบไฟล์ออกจากประวัติ ดู <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> สำหรับคำแนะนำเกี่ยวกับการจัดการไฟล์สภาพแวดล้อมและ secrets ในเครื่อง</p>

## OmniRoute Radar

Radar ทำให้แค็ตตาล็อก free tier ที่มีลายเซ็นกำกับเป็นปัจจุบันระหว่างการเผยแพร่แต่ละครั้ง แค็ตตาล็อก Radar แบบสดและคลับข้อเสนอใช้งานได้ฟรี เพื่อเป็นการตอบแทน เราขอให้คุณกดดาวบน GitHub การซิงก์เป็นแบบเลือกเข้าร่วม เมื่อเปิดใช้งานแล้ว OmniRoute จะดาวน์โหลดฟีดที่มีลายเซ็นกำกับ และบริการฟีดจะเห็นที่อยู่ IP ของคุณ OmniRoute จะส่งโทเค็น GitHub ของคุณเพียงครั้งเดียวเพื่อยืนยันว่าคุณกดดาวแล้ว จากนั้นจะส่ง pass ที่มี GitHub user ID และ login ของคุณในการซิงก์แต่ละครั้ง การโหวตโปรโมชันจะส่ง ID การติดตั้งแบบสุ่ม Radar จะไม่เคยได้รับพรอมป์ คำตอบ ทราฟฟิกโมเดล ข้อมูลรับรองของผู้ให้บริการ หรือการกำหนดค่าผู้ให้บริการ ([สิ่งที่ Radar ได้รับ](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise))

ตัวเลขด้านบนมาจากแค็ตตาล็อกที่มาพร้อมกับรุ่นนี้ Radar อาจแสดงข้อมูลที่ใหม่กว่าระหว่างการออกรุ่น ข้อเสนอและโปรโมชันใหม่แบบไม่มีค่าใช้จ่ายจะถูกเพิ่มทุกสัปดาห์ ติดตามจำนวนจริงที่เพิ่มขึ้นได้บน Radar

**[เปิดหน้า Radar →](https://radar.omniroute.online/)** · **[Radar ทำงานอย่างไร →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## มีอะไรใหม่

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

รุ่นล่าสุด [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)

- **กฎงบประมาณ** ตั้งเพดานการใช้จ่ายต่อบุคคลสำหรับกลุ่ม API key พร้อมพูลที่ใช้ร่วมกันและการแทนที่สำหรับแต่ละบุคคล จะไม่มีอะไรเปลี่ยนแปลงจนกว่าคุณจะสร้างกฎ [กฎงบประมาณ](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **โมเดล Claude 5.6** Claude Opus 5.6 และ Claude Sonnet 5.6 พร้อมใช้งานบน Anthropic, Claude Code, Amazon Bedrock และ Vertex AI โมเดลเริ่มต้นยังคงเหมือนเดิม [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **การให้เหตุผลแบบถาวร** เปิดใช้โหมด Persistent ที่ `/v1/responses` สำหรับการเชื่อมต่อ Codex app-server และ OpenAI API-key เพื่อให้คำขอหนึ่งรายการสามารถให้เหตุผลต่อเนื่องได้นานสูงสุด 24 ชั่วโมง เวอร์ชันนี้ให้ใช้การสตรีม [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi** ตั้งค่าและเปิดใช้ `omp` จาก CLI และเลือกโมเดลสำหรับแต่ละบทบาทได้ในแดชบอร์ด [การผสานรวม CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **การค้นหาและ OCR** ใช้ DeepSeek Search และ Fetch APIs หรือส่งเอกสารไปยัง OCR.space, LlamaParse, Datalab, Unstructured และ Nutrient [สตูดิโอเครื่องมือการค้นหา](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **เสียงพูดและโมเดลภายในเครื่อง** การแปลงข้อความเป็นเสียงเพิ่ม Azure AI Speech, Vercel AI Gateway และ Ollama ภายในเครื่อง ส่วน Jan, KoboldCpp, GPT4All, SGLang และ TabbyAPI เข้ามาเป็นรันไทม์แชตภายในเครื่อง [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **การปฏิบัติการ** webhook จะแจ้งชื่อบัญชีที่การตรวจสอบสิทธิ์ล้มเหลว เมื่อเซิร์ฟเวอร์มีทรัพยากรไม่เพียงพอ คำขอเบื้องหลังจะถูกปฏิเสธก่อนคำขอแบบโต้ตอบ [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` สำหรับเครื่องมือเขียนโค้ด ขีดจำกัดค่าใช้จ่ายและโทเค็นต่อ API key การเข้าสู่ระบบด้วย passkey ที่เป็นตัวเลือก หน้าสำหรับดูโควตาที่เลือกเปิดใช้ได้สำหรับผู้ถือคีย์ กำหนดการคอมโบตามเวลา และ Radar ที่ไม่ต้องใช้ supporter key อีกต่อไป [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

การตั้งค่าบัญชีสำหรับคอมโบ Auto กลยุทธ์ `expiry-first` และ `jev` คอมโบแยกตาม endpoint นโยบาย API key ที่นำกลับมาใช้ซ้ำได้ และการเข้าสู่ระบบด้วย ChatGPT หรือ Microsoft 365 Copilot [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

แดชบอร์ดที่ออกแบบใหม่ ศูนย์ต้นทุนทีม Entra ID สำหรับการเข้าถึง API การลงชื่อเข้าใช้แดชบอร์ดด้วยการยืนยันตัวตนแบบสองปัจจัย และแม니เฟสต์ Kubernetes [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

โหมดไร้ส่วนติดต่อผู้ใช้ ตัวกรองการค้นพบโมเดล การตรึงโมเดลแยกตามคีย์ เราเตอร์ Nadir และไซด์คาร์บีบอัด LLMLingua [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

การกำหนดเส้นทางโดยให้ความสำคัญกับการสมัครสมาชิก กลยุทธ์ `quota-weighted` แดชบอร์ดการจัดการประสานงาน การรองรับภาษาที่เพิ่มขึ้น และปลั๊กอิน OpenCode v2 [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge แค็ตตาล็อก Radar แบบเลือกเข้าร่วม การมอบหมายงานในฟลีตด้วย OmniConductor และการรองรับการเชื่อมต่อแอปเดสก์ท็อปกับเซิร์ฟเวอร์ที่กำลังทำงานอยู่ [บันทึกประจำรุ่น](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)

ดู [CHANGELOG.md](CHANGELOG.md) สำหรับการเปลี่ยนแปลงทั้งหมด และดู [ROADMAP.md](../../../ROADMAP.md) สำหรับงานที่วางแผนไว้

<br/>

<a id="compatible-clis--coding-agents"></a>

## CLI และเอเจนต์สำหรับเขียนโค้ดที่เข้ากันได้

แค็ตตาล็อกแดชบอร์ดแสดง **การผสานรวม 39 รายการ** (เครื่องมือเขียนโค้ด 28 รายการและเอเจนต์ 11 รายการ) แมนนิเฟสต์ CLI เพิ่ม Gemini CLI ซึ่งเปิดใช้งานด้วย `omniroute run` และเครื่องมืออีกสี่รายการที่ตรวจหาได้เท่านั้น จากทั้งหมดนี้ **8 รายการ** เปิดใช้งานด้วย `omniroute run`, **12 รายการ** ตั้งค่าได้ด้วย `omniroute configure` และ **16 รายการ** มีคำสั่ง `setup-*` โดยเฉพาะ เลือกแนวทางที่ตรงกับสิ่งที่คุณต้องการ

### หากคุณต้องการเปิดใช้เครื่องมือด้วยคำสั่งเดียว

`omniroute run` จะเริ่มต้นเครื่องมือพร้อม URL และคีย์ของ OmniRoute ในสภาพแวดล้อมของเครื่องมือ จะไม่มีการเขียนข้อมูลลงดิสก์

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

# หรือเลือกผู้ให้บริการและโมเดลแบบโต้ตอบ แล้วเขียนไฟล์การกำหนดค่าของเครื่องมือ:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

ทุกคำสั่งจะใช้บริบทรีโมตที่กำลังใช้งานอยู่ (`omniroute connect <host>`) `--dry-run` จะแสดง env และ args ที่แน่นอนโดยไม่เรียกใช้งานใด ๆ และ `--api-key-env NAME` จะช่วยไม่ให้คีย์ปรากฏในประวัติ shell ของคุณ Qwen Code, Gemini CLI และ Oh My Pi จะทำงานใน home ชั่วคราวซึ่งจะถูกลบเมื่อออกจากโปรแกรม WhyCodes จะอ่าน provider จาก `config.toml` เท่านั้น ดังนั้นให้เรียกใช้ `setup-whycodes` หนึ่งครั้งก่อน `run whycodes` → [การผสานรวม CLI](docs/guides/CLI-INTEGRATIONS.md)

### หากคุณต้องการให้ OmniRoute เขียนการกำหนดค่าของเครื่องมือ

`omniroute configure <tool>` ให้คุณเลือกผู้ให้บริการและโมเดล จากนั้นจะเขียนไฟล์การกำหนดค่าของเครื่องมือนั้น เครื่องมือเปิดใช้งานทั้งแปดรายการรองรับคำสั่งนี้ รวมถึงเครื่องมือสี่รายการด้านล่าง อีกสี่เครื่องมือมีคำสั่ง `setup-*` โดยเฉพาะแทน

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

| <img width="2000" height="0" alt=""> เครื่องมือ                                                 | คำสั่ง                           | สิ่งที่เขียน                                  |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | โปรไฟล์การยืนยันตัวตนของ 5dive               |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | ไม่มีการเขียนข้อมูล จะแสดงขั้นตอนการตั้งค่า Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON สำหรับนำเข้า Roo และตัวชี้ autoImport    |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json               |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                        |

### หากเครื่องมือของคุณรับเฉพาะ base URL

รายการในแค็ตตาล็อกเหล่านี้มีคู่มือเฉพาะเครื่องมืออยู่ในแดชบอร์ด ให้ตั้งค่า base URL ที่เข้ากันได้กับ OpenAI หรือ Anthropic ของเครื่องมือเป็น `http://localhost:20128/v1` และใช้คีย์ API ของ OmniRoute โดยมีสามรายการ (Factory Droid, Cursor Agent CLI และ Warp AI) ที่รองรับ base URL ที่กำหนดเองได้เพียงบางส่วน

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

### หากเครื่องมือของคุณไม่มีการตั้งค่า base URL หรือถูกตรวจพบเท่านั้น

เครื่องมือเหล่านี้ไม่รองรับ base URL แบบกำหนดเอง โดย ZCode จะเชื่อมต่อผ่านเซิร์ฟเวอร์แอปภายในเครื่องของตนเอง, Antigravity และ Kiro จะเชื่อมต่อผ่านเป้าหมาย MITM ของ OmniRoute ส่วน Hermes จะมีรายการสำหรับใช้เป็นคู่มือเท่านั้น (ใช้ Hermes Agent เพื่อตั้งค่า base URL) ระบบจะตรวจพบ Amp, Devin CLI, Qoder CLI และ Windsurf บนเครื่องของคุณ แต่เครื่องมือเหล่านี้ไม่ได้อยู่ในแค็ตตาล็อก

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

### มีรายงานว่าใช้งานได้เช่นกัน

deyin.ai และ Zoo Code ไม่อยู่ในแค็ตตาล็อกหรือ CLI manifest ให้กำหนดค่าเป็นไคลเอ็นต์ทั่วไปที่เข้ากันได้กับ OpenAI

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>ไทล์ข้อความสีเทาหมายถึงเครื่องมือที่ไม่ได้จัดเก็บไอคอนไว้ในรีโพซิทอรีนี้ โดยเป็นเพียงตัวยึดตำแหน่ง ไม่ใช่โลโก้ของโครงการ การตั้งค่าสำหรับแต่ละเครื่องมือ → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · แพ็กเกจ OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1 ซึ่งติดตั้งโดย `omniroute setup opencode`) และ [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2) ส่วน `@omniroute/opencode-provider` รุ่นเก่าถูกเลิกใช้งานแล้ว</sub>

<a id="ai-providers"></a>

## ผู้ให้บริการ AI 541 ราย, 78 รายที่เข้าถึงได้ฟรี

แต่ละตัวเลขนับสิ่งที่แตกต่างกัน ไม่มีตัวเลขใดถูกนำไปรวมกับอีกตัวเลขหนึ่ง

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="สิ่งที่ตัวเลขแต่ละตัวนับ ผู้ให้บริการที่ลงทะเบียนแล้ว 541 ราย มากกว่า 140 รายที่มีข้อเสนอฟรี 78 รายที่เข้าถึงได้ฟรี: 75 รายใช้คีย์ API, 1 รายไม่ต้องใช้คีย์, 2 รายผ่านบัญชีเครื่องมือ และ 0 รายผ่านเว็บแชต แถวในแค็ตตาล็อกที่เข้าถึงได้ฟรี 369 แถว โมเดลฟรีที่แตกต่างกัน 311 โมเดล ผู้ให้บริการที่ให้บริการฟรีแบบต่อเนื่องหรือไม่ต้องใช้คีย์ 40 ราย และกลุ่มโควตาที่ประกาศเผยแพร่ 34 กลุ่ม โทเค็นฟรีประมาณ 11.8B ต่อเดือนเมื่อนับรวมทุกรายการในแค็ตตาล็อก รวมข้อเสนอที่สิ้นสุดแล้ว และประมาณ 135M ต่อเดือนเมื่อนับโควตาที่ใช้ร่วมกันแต่ละโควตาเพียงครั้งเดียว"/>

<sub>แค็ตตาล็อกแชต: รายการโมเดลแบบคงที่จากผู้ให้บริการ 255 ราย, คู่ผู้ให้บริการ/โมเดล 3,335 คู่, ID โมเดลดิบที่แตกต่างกัน 1,614 รายการ</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### ห้องแล็บชั้นนำทุกราย — ผ่านเอ็นด์พอยต์เดียว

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

<sub>แสดงผู้ให้บริการที่ลงทะเบียนแล้ว 18 รายจากทั้งหมด 541 ราย ดูผู้ให้บริการทั้งหมดได้ใน [ข้อมูลอ้างอิงผู้ให้บริการ](docs/reference/PROVIDER_REFERENCE.md)</sub>

</div>

<a id="free-every-day-or-month"></a>

### ฟรีทุกวันหรือทุกเดือน

ผู้ให้บริการเหล่านี้มอบสิทธิ์เข้าถึงฟรีแบบต่อเนื่องหรือไม่ต้องใช้คีย์

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>ต่อเนื่อง<br/>Kilo Auto Free, Tencent Hy3<br/>โมเดลฟรี 12 รายการ ไม่มีการระบุเพดานโทเค็นสาธารณะ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>ต่อเนื่อง<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>ประมาณ 200 คำขอ/วัน</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>ต่อเนื่อง<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>ไม่มีการระบุเพดานโทเค็นสาธารณะ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>ต่อเนื่อง<br/>ERNIE 4.0 8K<br/>ไม่มีการระบุเพดานโทเค็นสาธารณะ</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>ไม่ต้องใช้คีย์<br/>24 โมเดล ไม่ต้องใช้คีย์<br/>การเข้าถึงแบบไม่ระบุตัวตนเป็นไปตามความพยายามที่ดีที่สุด</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>รายวัน<br/>9 โมเดล<br/>10K Neurons/วัน</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>ต่อเนื่อง<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>ประมาณ 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>รายวัน<br/>โมเดล <code>:free</code><br/>การเติมเงินครั้งเดียว $10 จะเพิ่มขีดจำกัดเป็น 1,000 คำขอ/วัน</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>ต่อเนื่อง<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>จำกัดอัตราการใช้งาน ไม่มีการระบุเพดานโทเค็นสาธารณะ</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>รายวัน<br/>GPT-OSS 120B, GPT-OSS 20B<br/>ขีดจำกัดรายวันต่อโมเดล</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>รายเดือน<br/>ตระกูล Command A<br/>ประมาณ 800K โทเค็น/เดือน</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>รายเดือน<br/>morph-v3-large, morph-v3-fast<br/>200 คำขอ/เดือน</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### เครดิตทดลองใช้และเครดิตสมัครสมาชิก

ข้อเสนอทดลองใช้และเครดิตสมัครสมาชิกเหล่านี้เป็นข้อเสนอแบบครั้งเดียว ซึ่งจะหมดลงหรือหมดอายุ

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>เครดิต $5 แบบครั้งเดียว ใช้ได้ 30 วัน ต้องใช้บัตร</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>เครดิตสมัครสมาชิกสำหรับ 9 โมเดล</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>โมเดลราคา $0 ที่ SiliconFlow ระบุไว้<br/>เครดิต $1 พร้อมโมเดลราคา $0 หลังยืนยันตัวตน</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M โทเค็นเมื่อสมัครสมาชิก ไม่ต้องใช้บัตร</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>เครดิตเริ่มต้น $1</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>เครดิตทดลองใช้ $1–5</sub></td>
  </tr>
</table>

ขีดจำกัดและสิทธิ์การใช้งานของผู้ให้บริการอาจเปลี่ยนแปลงได้ โปรดตรวจสอบกับผู้ให้บริการก่อนพึ่งพาโควตา แค็ตตาล็อกฉบับเต็ม → [ข้อมูลอ้างอิงผู้ให้บริการ](docs/reference/PROVIDER_REFERENCE.md) · ขีดจำกัด พูล และการคำนวณงบประมาณ → [ระดับใช้ฟรี](docs/reference/FREE_TIERS.md) · การใช้งานปัจจุบัน → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute ทำงานที่ใด

> เซิร์ฟเวอร์หนึ่งตัว ใช้งานได้จากหลายที่: การติดตั้ง npm แบบ global, คอนเทนเนอร์, แอปเดสก์ท็อป, แถบเมนู macOS หรือโทรศัพท์ Android จากนั้นไคลเอ็นต์จะเชื่อมต่อกับเซิร์ฟเวอร์ผ่านเบราว์เซอร์, VS Code หรือ OpenCode

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="ยอดดาวน์โหลด npm ต่อเดือน"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="ยอดดาวน์โหลด Docker ของ diegosouzapw/omniroute และ cheaperinference/omniroute รวมกัน"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="ยอดดาวน์โหลดไฟล์รีลีสของ GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="เวอร์ชัน OmniCopilot บน Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="ยอดดาวน์โหลด DMG ของ OmniRouteTray"/></a>
</p>

### เรียกใช้เซิร์ฟเวอร์

<table>
  <tr><th align="left">แพลตฟอร์ม</th><th align="left">การติดตั้ง</th><th align="left">หมายเหตุ</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS และ Linux ต้องใช้ Node.js <code>&gt;=22.22.2 &lt;23</code> หรือ <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> และ <code>linux/arm64</code> อิมเมจก่อนหน้านี้และแชนเนล <code>next</code> ยังคงอยู่ที่ <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> หรือ Quadlet</td><td align="left">ยูนิตที่เตรียมไว้พร้อมใช้งานอยู่ใน <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>เซิร์ฟเวอร์แบบ Headless / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">มีเฉพาะ API และปิดแดชบอร์ด ชุด Compose ที่เสริมความปลอดภัยอยู่ใน <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>แอปเดสก์ท็อป (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">ดาวน์โหลดจาก Releases</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel และ Apple Silicon), Linux <code>.AppImage</code> และ <code>.deb</code> (x64 และ arm64)</td></tr>
  <tr><td align="left" nowrap><b>ถาดระบบจาก CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows และ Linux ที่มีส่วนติดต่อแบบกราฟิก เมนูถาดจะเปิดแดชบอร์ดและบันทึก เปิดหรือปิดการเริ่มทำงานอัตโนมัติ และหยุดเซิร์ฟเวอร์</td></tr>
  <tr><td align="left" nowrap><b>แถบเมนู macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">แอปจากชุมชน ทำหน้าที่ควบคุมดูแลและอัปเดตเซิร์ฟเวอร์อัตโนมัติ รองรับ Apple Silicon และ macOS 13 ขึ้นไป <a href="#omniroutetray">ดูรายละเอียดด้านล่าง</a></td></tr>
  <tr><td align="left" nowrap><b>ถาดระบบ Linux (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">ติดตั้งจาก repository</a></td><td align="left">แอปโดยชุมชน วิดเจ็ตสำหรับ KDE Plasma 6 พร้อมถาด Qt สำหรับ GNOME, XFCE และตัวจัดการหน้าต่างแบบ tiling ทำหน้าที่ควบคุมเซิร์ฟเวอร์และแสดงโควตากับบันทึก Tested by its author on KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">ไม่ต้องใช้ root ต้องใช้ Node 22.x หรือ 24.x+ และเครื่องมือ build สำหรับโมดูล native ปิดการเพิ่มประสิทธิภาพแบตเตอรี่เพื่อให้ทำงานต่อเนื่อง</td></tr>
  <tr><td align="left" nowrap><b>จากซอร์ส</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">ปรับแต่งและร่วมพัฒนา</td></tr>
</table>

> [!NOTE]
> **Node.js คือ runtime ที่รองรับอย่างเป็นทางการ** เส้นทางความเข้ากันได้แบบ best-effort ช่วยให้ `bun install -g omniroute` เริ่มทำงานบน `bun:sqlite` ได้ แต่ไม่ได้รับประกันการรองรับในระดับเดียวกัน

### เชื่อมต่อกับเซิร์ฟเวอร์ที่กำลังทำงาน

<table>
  <tr><th align="left">ไคลเอ็นต์</th><th align="left">วิธีการ</th><th align="left">หมายเหตุ</th></tr>
  <tr><td align="left" nowrap><b>เบราว์เซอร์ / PWA</b></td><td align="left" nowrap>เปิดแดชบอร์ด → "เพิ่มไปยังหน้าจอหลัก" / "ติดตั้งแอป"</td><td align="left">Android, iOS และ Chrome/Edge บนเดสก์ท็อป ทำงานแบบเต็มหน้าจอและแคชไฟล์ static ไว้ เซิร์ฟเวอร์ต้องยังเข้าถึงได้เพื่อทำ routing</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>ติดตั้งส่วนขยาย <b>OmniCopilot</b></td><td align="left">โมเดล OmniRoute จะปรากฏในตัวเลือก Copilot Chat แบบ native <a href="#omnicopilot">ดูรายละเอียดด้านล่าง</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> หรือ <code>@omniroute/opencode-provider</code></td><td align="left">เขียนการกำหนดค่าผู้ให้บริการ OpenCode สำหรับ gateway ของคุณ</td></tr>
</table>

### ภาพรวมการเผยแพร่

รวบรวมเมื่อ 2026-12-23

| เมตริก                                   |      จำนวน | ขอบเขต                                                                                        |
| --------------------------------------- | ---------: | --------------------------------------------------------------------------------------------- |
| การดาวน์โหลด npm ในช่วง 30 วันที่ผ่านมา       |   249,000+ | `omniroute`, 30 วันก่อนวันที่เก็บข้อมูล                                                               |
| การดึงอิมเมจ Docker ทั้งสองอิมเมจ            | 2,688,000+ | `diegosouzapw/omniroute` และ `cheaperinference/omniroute` ตั้งแต่เดือนกุมภาพันธ์ 2026                |
| การดาวน์โหลดไฟล์ทรัพยากรรีลีสทั้งหมดจาก GitHub |   775,000+ | โปรแกรมติดตั้ง รวมถึง manifest สำหรับการอัปเดต แฟ้มเก็บซอร์ส ไฟล์ SBOM และแพ็กเสริม                       |
| สมาชิก Discord                           |      2,578 | สมาชิกเซิร์ฟเวอร์ Discord ของโครงการ                                                              |
| สมาชิก Telegram                          |      2,414 | สมาชิกกลุ่ม Telegram ของโครงการ                                                                  |
| ผู้ติดตาม WhatsApp                         |        379 | ผู้ติดตามช่อง WhatsApp ของโครงการ                                                                 |
| การดาวน์โหลด npm ตั้งแต่เผยแพร่ครั้งแรก        | 1,450,000+ | `omniroute`, 14 กุมภาพันธ์ – 15 พฤศจิกายน 2026                                                    |
| การดึงอิมเมจ Docker ในอดีต                 |  2,167,893 | `diegosouzapw/omniroute`, กุมภาพันธ์ – 29 พฤศจิกายน 2026                                          |
| การดึงอิมเมจขององค์กร                      |      7,906 | `cheaperinference/omniroute`, อิมเมจอย่างเป็นทางการ, 16 – 29 พฤศจิกายน 2026                       |
| การดาวน์โหลดโปรแกรมติดตั้งเดสก์ท็อป           |   201,000+ | ไฟล์ทรัพยากรรีลีสที่ลงท้ายด้วย `.exe`, `.dmg`, `.AppImage` หรือ `.deb`, 283 รีลีส ณ วันที่ 16 พฤศจิกายน 2026 |
| OmniCopilot, VS Code Marketplace        |    54,400+ | สถิติ `install` ของ Marketplace ณ วันที่ 2 ธันวาคม 2026                                             |
| OmniCopilot, Open VSX                   |    23,800+ | `downloadCount` ของ Open VSX ณ วันที่ 2 ธันวาคม 2026                                              |
| การดาวน์โหลด DMG ของ OmniRouteTray       |     1,600+ | รีลีสทั้งหมดของ `zoispag/omniroute-tray` ณ วันที่ 16 พฤศจิกายน 2026                                   |

<sub>ตัวรวบรวมจะอัปเดตหกแถวแรกทุกวัน ส่วนแถวที่เหลือเป็นแบบสำรวจด้วยตนเอง โดยวันที่ระบุไว้ในเซลล์ Scope จำนวนการดาวน์โหลด การติดตั้ง และการดึงข้อมูลไม่ใช่จำนวนผู้ใช้ที่ไม่ซ้ำกัน และสมาชิกกับผู้ติดตามจะนับแยกตามช่องทาง แต่ละแถวมีขอบเขตของตนเอง ดังนั้นจึงไม่ควรนำจำนวนในแต่ละแถวมาบวกกัน แหล่งข้อมูล: npm downloads API, Docker Hub API, GitHub Releases API, จำนวนสมาชิกจาก Discord, Telegram และ WhatsApp, Visual Studio Marketplace gallery API, Open VSX API ป้ายแสดงข้อมูลด้านบนอัปเดตแบบสด</sub>

<sub>คู่มือ: [Docker](docs/guides/DOCKER_GUIDE.md) · [โหมด Headless](../../guides/HEADLESS.md) · [เดสก์ท็อป](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [ถาดเมนู](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute ภายใน Copilot Chat แบบเนทีฟของ VS Code

> ไม่มีแถบด้านข้างใหม่และไม่มี UI แชตใหม่ โมเดลแชตทุกโมเดลที่ OmniRoute ให้บริการจะแสดงใน **ตัวเลือกโมเดล Copilot Chat ที่คุณใช้อยู่แล้ว** และโหมดเอเจนต์ของ Copilot การเรียกใช้เครื่องมือ เซิร์ฟเวอร์ MCP และคำสั่งแบบกำหนดเองยังคงทำงานกับโมเดลที่คุณเลือก

ติดตั้ง **OmniCopilot** เริ่มเซิร์ฟเวอร์ OmniRoute ของคุณ (ส่วนขยายใช้ `http://localhost:20128` เป็นค่าเริ่มต้น) จากนั้นเปิด Copilot Chat → ตัวเลือกโมเดล → **จัดการโมเดล…** → **OmniRoute** แล้วเลือกโมเดลที่ต้องการ ในตัวแก้ไข คุณยังสามารถเปิดมุมมอง **ส่วนขยาย** ค้นหา **"OmniRoute"** แล้วคลิก **ติดตั้ง** ได้อีกด้วย

<table>
  <tr><th align="left">สโตร์</th><th align="left">การติดตั้ง</th><th align="left">ตัวแก้ไข</th><th align="right">ภาพรวม ณ วันที่ 2 ธันวาคม 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code รุ่นเสถียรและ Insiders</td><td align="right">ติดตั้ง 54,400+</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">ดาวน์โหลด 23,800+</td></tr>
</table>

<sub>รุ่นปัจจุบันในทั้งสองสโตร์: <b>1.5.5</b> (เผยแพร่เมื่อ 13 ธันวาคม 2026) จำนวนการติดตั้งจาก Marketplace และจำนวนการดาวน์โหลดจาก Open VSX เป็นคนละตัวชี้วัดและไม่ได้นำมารวมกัน fork จะต้องใช้งาน VS Code's chat-provider API เพื่อให้โมเดลปรากฏ</sub>

<table>
  <tr><th align="left">ความสามารถ</th><th align="left">สิ่งที่คุณจะได้รับ</th></tr>
  <tr><td align="left" nowrap><b>โหมดเอเจนต์และการเรียกใช้เครื่องมือ</b></td><td align="left">ทำงานบน API ของผู้ให้บริการโมเดลภาษาดั้งเดิมของ VS Code ดังนั้นโหมดเอเจนต์ เครื่องมือ เซิร์ฟเวอร์ MCP และคำสั่งของ Copilot จึงทำงานได้โดยไม่ต้องเปลี่ยนแปลง ชื่อเครื่องมือ MCP ที่มีความยาวเกิน 64 อักขระจะถูกย่อขณะส่งผ่านเครือข่ายและกู้คืนกลับมา</td></tr>
  <tr><td align="left" nowrap><b>การมองเห็น</b></td><td align="left">โมเดลที่ระบุว่ารองรับการมองเห็นในแค็ตตาล็อก OmniRoute จะยอมรับไฟล์แนบรูปภาพในการแชต</td></tr>
  <tr><td align="left" nowrap><b>การให้เหตุผลแบบสตรีม</b></td><td align="left">โมเดลที่ใช้การคิดจะแสดงการให้เหตุผลเหนือคำตอบขณะที่สตรีม ใน VS Code 1.120 ขึ้นไป เมนู <b>ความพยายามในการคิด</b> จะส่งค่า <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>ราคาและชุดโมเดลในตัวเลือก</b></td><td align="left">แต่ละโมเดลจะแสดงราคาและหน้าต่างบริบท ชุดโมเดล OmniRoute จะแสดงเป็นโมเดลพร้อมกลยุทธ์และขั้นตอนของชุดนั้น</td></tr>
  <tr><td align="left" nowrap><b>การเชื่อมต่อและการใช้งาน</b></td><td align="left">จุดแสดงสถานะบนแถบสถานะ เปอร์เซ็นต์ขีดจำกัดรายวัน และแผงใน Activity Bar ที่แสดงค่าใช้จ่ายของคีย์และโควตาของผู้ให้บริการ (ต้องใช้เซิร์ฟเวอร์ OmniRoute รุ่น v3.8.50 หรือใหม่กว่า)</td></tr>
  <tr><td align="left" nowrap><b>เก็บคีย์อย่างปลอดภัย</b></td><td align="left">คีย์ API ใน VS Code SecretStorage (พวงกุญแจของระบบปฏิบัติการ) ซึ่งผูกกับเซิร์ฟเวอร์ที่บันทึกคีย์ไว้ สามารถใช้คีย์แยกตามเวิร์กสเปซได้ตามต้องการ</td></tr>
  <tr><td align="left" nowrap><b>CLI สำหรับการเขียนโค้ด</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> จะเขียนโปรไฟล์ OmniRoute สำหรับ Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode และอื่น ๆ</td></tr>
  <tr><td align="left" nowrap><b>แดชบอร์ดในแท็บ</b></td><td align="left">เปิดแดชบอร์ด OmniRoute ในแท็บตัวแก้ไขเมื่อเซิร์ฟเวอร์ถูกสร้างด้วย <code>DASHBOARD_ALLOW_EMBED=vscode</code> มิฉะนั้นจะเปิดในเบราว์เซอร์แทน</td></tr>
  <tr><td align="left" nowrap><b>42 ภาษา</b></td><td align="left">อินเทอร์เฟซของส่วนขยายจะใช้ภาษาที่ตั้งไว้สำหรับการแสดงผลของ VS Code</td></tr>
</table>

> [!NOTE]
> **ข้อกำหนด** OmniCopilot ต้องใช้ **VS Code 1.104 ขึ้นไป** ตั้งแต่ **VS Code 1.122** เป็นต้นไป โมเดลของผู้ให้บริการจะทำงานได้โดยไม่ต้องลงชื่อเข้าใช้ GitHub หรือมีแผน Copilot ส่วนเวอร์ชันเก่ากว่านั้นยังต้องมีแผน Copilot ที่ลงชื่อเข้าใช้แล้ว การเติมโค้ดแบบอินไลน์และฟีเจอร์ที่ใช้ embeddings ยังคงอยู่นอก API ของผู้ให้บริการและยังต้องใช้ GitHub Copilot สำหรับ Copilot Business/Enterprise ผู้ดูแลระบบสามารถปิดใช้งานผู้ให้บริการโมเดลบุคคลที่สามได้ การใช้งานต้นทางเป็นไปตามราคาและโควตาของผู้ให้บริการแต่ละราย

<sub>แหล่งที่มา ปัญหา และรุ่นเผยแพร่: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT) คู่มือการตั้งค่า จำนวนโมเดลในตัวเลือก แท็บแดชบอร์ด และการแก้ไขปัญหา: [คู่มือ VS Code Copilot Chat](docs/guides/VSCODE-COPILOT.md)</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute ในแถบเมนูของ macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** ช่วยให้ `omniroute serve` ทำงานอยู่จากแถบเมนู โดยจะเริ่มเซิร์ฟเวอร์ รักษาให้เซิร์ฟเวอร์ทำงานต่อเนื่องหลังรีบูต และอัปเดตเซิร์ฟเวอร์โดยตรง โดยไม่ต้องเปิดเทอร์มินัลทิ้งไว้ สร้างด้วย [Tauri v2](https://v2.tauri.app/) มาพร้อมรันไทม์ Node 24 ที่มีลายเซ็นของตัวเองและการติดตั้ง OmniRoute ที่เป็นของแอป และใช้การกำหนดค่าและฐานข้อมูล `~/.omniroute/` ที่มีอยู่ร่วมกัน

<table>
  <tr><th align="left">ฟีเจอร์</th><th align="left">การทำงาน</th></tr>
  <tr><td align="left" nowrap><b>การควบคุมเซิร์ฟเวอร์</b></td><td align="left">เริ่มทำงานด้วย <code>omniroute serve</code> หรือรับช่วงต่อจากอินสแตนซ์ที่กำลังทำงานอยู่แล้ว พร้อมการรีสตาร์ตในคลิกเดียว</td></tr>
  <tr><td align="left" nowrap><b>สุขภาพเกตเวย์</b></td><td align="left">ผู้ให้บริการที่ใช้งานอยู่ เวลาแฝง p95 อัตราแคชพรอมต์ และเซอร์กิตเบรกเกอร์ที่เปิดอยู่ในบรรทัดสถานะเดียว</td></tr>
  <tr><td align="left" nowrap><b>โควตา</b></td><td align="left">แถบโควตาของผู้ให้บริการและขีดจำกัดเซสชัน/รายสัปดาห์ของ Claude พร้อมตัวนับถอยหลังจนกว่าจะรีเซ็ต โดยแสดงเป็นเปอร์เซ็นต์ที่เหลือหรือเปอร์เซ็นต์ที่ใช้ไป และซ่อนบัญชีที่ไม่ต้องการได้</td></tr>
  <tr><td align="left" nowrap><b>ค่าใช้จ่ายและแนวโน้ม</b></td><td align="left">ค่าใช้จ่ายสำหรับ Today, Yesterday, 1D, 7D หรือ 30D ในรูปดอลลาร์หรือโทเค็น พร้อมกราฟเส้นขนาดเล็กของการใช้งานในช่วง 30 วัน</td></tr>
  <tr><td align="left" nowrap><b>อัปเดตอัตโนมัติ</b></td><td align="left">ติดตั้งรุ่นใหม่ของ OmniRoute โดยตรง: ติดตั้งแบบจัดเตรียมไว้ สลับแบบอะตอมิก และย้อนกลับเมื่อเกิดข้อผิดพลาด นอกจากนี้ยังแจ้งเตือนเมื่อมีรุ่นใหม่ของ tray</td></tr>
  <tr><td align="left" nowrap><b>การตรวจสอบ บันทึก และแดชบอร์ด</b></td><td align="left">การวินิจฉัยในคลิกเดียว บันทึกของเซิร์ฟเวอร์ และแดชบอร์ดจากลิงก์พอร์ต</td></tr>
  <tr><td align="left" nowrap><b>ทำงานเฉพาะใน tray และเริ่มเมื่อเข้าสู่ระบบ</b></td><td align="left">ไม่มีไอคอนใน dock ติดตาม space ที่ใช้งานอยู่ รวมถึงแอปแบบเต็มหน้าจอ และสามารถเลือกให้เปิดทำงานเมื่อเข้าสู่ระบบได้</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura หรือใหม่กว่า รุ่นล่าสุด <b>v0.1.22</b>; <b>ดาวน์โหลด DMG มากกว่า 1,600 ครั้ง</b>จากทุกรุ่นเผยแพร่ ณ วันที่ 16 พฤศจิกายน 2026 ต้องการดาวน์โหลดโดยตรงใช่ไหม ดาวน์โหลด <code>.dmg</code> จาก <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> รุ่นนี้มีลายเซ็นแบบ ad-hoc ดังนั้นให้เรียกใช้ <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> หนึ่งครั้ง (Homebrew ดำเนินการให้โดยอัตโนมัติ)<br/>โครงการชุมชนโดย <a href="https://github.com/zoispag">@zoispag</a> (MIT) ไม่ใช่รุ่นเผยแพร่อย่างเป็นทางการของ OmniRoute</sub>

<br/>

<a id="private--local-first"></a>

## เป็นส่วนตัวและเน้นการทำงานภายในเครื่องเป็นอันดับแรก

<img src="../../diagrams/privacy-local.svg" width="100%" alt="เป็นส่วนตัวและเน้นการทำงานภายในเครื่อง — gateway และ control plane ของ OmniRoute ทำงานบนเครื่องของคุณ พรอมป์จะถูกส่งไปยัง upstream provider ที่เลือกสำหรับแต่ละคำขอ OmniRoute ไม่มีขั้นตอนการประมวลผลพรอมป์ที่โฮสต์ไว้ภายนอกเพิ่มเติม และ telemetry จะปิดใช้งานไว้เป็นค่าเริ่มต้น การตรวจสอบการอัปเดตและแค็ตตาล็อกเริ่มต้นเป็นแบบอ่านอย่างเดียว ข้อมูลรับรองจะถูกเข้ารหัสขณะจัดเก็บด้วย AES-256-GCM เมื่อกำหนด STORAGE_ENCRYPTION_KEY (CLI, สคริปต์ start, อิมเมจ Docker และแอปเดสก์ท็อปจะสร้างค่านี้เมื่อเรียกใช้ครั้งแรก) หากไม่มีคีย์ ข้อมูลจะถูกจัดเก็บเป็นข้อความธรรมดา การควบคุมต่าง ๆ ได้แก่ การกำหนดขอบเขต API key, การกรอง IP, การจำกัดอัตรา, ตัวป้องกัน prompt injection, การล้าง upstream header, การลบข้อมูลระบุตัวบุคคลแบบเลือกเปิดใช้, ข้อผิดพลาดที่ผ่านการทำให้สะอาด และ audit trail ใน SQLite ภายในเครื่อง OmniRoute ใช้สัญญาอนุญาต MIT และสามารถโฮสต์ด้วยตนเองได้"/>

<sub>📖 [การอนุญาต](docs/architecture/AUTHZ_GUIDE.md) · [มาตรการป้องกัน](docs/security/GUARDRAILS.md) · [การปฏิบัติตามข้อกำหนด](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## CLI, MCP และ A2A อย่างเต็มรูปแบบ

> OmniRoute มาพร้อมไคลเอ็นต์บรรทัดคำสั่งที่มี **คำสั่งและกลุ่มคำสั่งระดับบนสุด 91 รายการ (754 คำสั่งเมื่อนับคำสั่งย่อย)**, **เซิร์ฟเวอร์ MCP ที่มีเครื่องมือ 129 รายการและขอบเขต 34 รายการ** และ **เอเจนต์ A2A ที่มีทักษะ 6 รายการ** สคริปต์ เทอร์มินัล และเอเจนต์ AI สามารถควบคุมเกตเวย์เดียวกันได้ทั้งหมด

<a id="a-real-cli-not-just-start"></a>

### CLI จริง ไม่ใช่แค่ `start`

```bash
omniroute                 # เริ่มเกตเวย์และแดชบอร์ด (พอร์ต 20128)
omniroute setup           # ตัวช่วยแนะนำการตั้งค่าครั้งแรก
omniroute repl            # แชตแบบโต้ตอบในเทอร์มินัล (/model /combo /skill /memory)
omniroute chat "hello"    # พรอมต์แบบครั้งเดียว; อ่านจาก --file หรือ --stdin ได้ด้วย
omniroute doctor          # ตรวจสอบการกำหนดค่า ฐานข้อมูล พอร์ต รันไทม์ Node และไลบรารี native
```

แฟล็กส่วนกลาง `--output table|json|jsonl|csv` ทำให้สามารถใช้คำสั่งเดียวกันในสคริปต์และ CI ได้

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### โหมดระยะไกล: CLI บนแล็ปท็อปของคุณ, OmniRoute บนเซิร์ฟเวอร์

เข้าสู่ระบบเซิร์ฟเวอร์ระยะไกลเพียงครั้งเดียว CLI จะบันทึกเซิร์ฟเวอร์นั้นเป็น **บริบท** และคำสั่งถัดไปจะทำงานกับเซิร์ฟเวอร์ดังกล่าวจนกว่าคุณจะสลับกลับ

```bash
omniroute connect omniroute.example.com          # ขอรหัสผ่าน และบันทึกโทเค็นที่กำหนดขอบเขตไว้เป็นบริบท
omniroute models                                 # ทำงานกับเซิร์ฟเวอร์ระยะไกล
omniroute configure codex                        # เลือกโมเดลระยะไกล และเขียนโปรไฟล์ Codex ในเครื่อง
omniroute tokens create --name ci --scope read   # สร้างโทเค็นที่มีขอบเขตแคบลงสำหรับอีกเครื่องหนึ่ง
omniroute contexts use default                   # สลับกลับไปยังเซิร์ฟเวอร์ภายในเครื่อง
```

| ขอบเขตโทเค็น | <img width="2000" height="0" alt=""> สิ่งที่อนุญาต                 |
| ----------- | ------------------------------------------------------------- |
| `read`      | แสดงรายการและตรวจสอบ: โมเดล สถานะ บันทึก การใช้งาน               |
| `write`     | `read` รวมถึงการกำหนดค่าและนำไปใช้: การตั้งค่าไคลเอ็นต์ คีย์ การกำหนดค่า |
| `admin`     | `write` รวมถึงการจัดการ: โทเค็น ผู้ให้บริการ บริการ นโยบาย            |

โฮสต์ที่ไม่มีรูปแบบจะได้รับ `http://` และพอร์ต 20128; ส่ง URL `https://` แบบเต็มเมื่อเซิร์ฟเวอร์อยู่หลัง TLS เส้นทางที่สามารถสร้างโพรเซสจะทำงานได้เฉพาะแบบ loopback เท่านั้น ไม่ว่าโทเค็นจะเป็นแบบใด
<sub>[คู่มือโหมดระยะไกล](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="เดโมเทอร์มินัลแบบเคลื่อนไหวของ CLI ของ OmniRoute ที่กำลังทำงานกับ omniroute providers list, omniroute combo list และ omniroute health พร้อมข้อมูลตัวอย่าง เหนือแถบเลื่อนของคำสั่งและกลุ่มระดับบนสุด 91 รายการ: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate และอื่น ๆ"/>

</div>

<a id="connect-an-agent"></a>

### เชื่อมต่อเอเจนต์

เอเจนต์หรือโค้ดของคุณเองสามารถควบคุมการกำหนดเส้นทาง ผู้ให้บริการ คอมโบ แคช การบีบอัด และหน่วยความจำผ่านอินเทอร์เฟซใดก็ได้ต่อไปนี้ เส้นทาง HTTP ให้บริการโดยเกตเวย์ ซึ่งโดยค่าเริ่มต้นอยู่ที่ `http://localhost:20128`

| อินเทอร์เฟซ               | Endpoint หรือคำสั่ง           | ใช้สำหรับ                                                                                    |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------ |
| MCP ผ่าน stdio           | `omniroute --mcp`          | Claude Desktop, Cursor และไคลเอ็นต์ MCP ภายในเครื่องอื่น ๆ                                       |
| MCP ผ่าน Streamable HTTP | `/api/mcp/stream`          | ไคลเอ็นต์ MCP ระยะไกล: เครื่องมือ 129 รายการ ขอบเขต 34 รายการ ทุกการเรียกถูกเขียนลงในบันทึกการตรวจสอบ |
| MCP ผ่าน SSE             | `/api/mcp/sse`             | ไคลเอ็นต์ที่ยังใช้การส่งข้อมูลแบบ SSE                                                               |
| การค้นหา A2A             | `/.well-known/agent.json`  | การ์ดเอเจนต์: แจ้งเอเจนต์อื่นว่า OmniRoute ทำอะไรได้บ้าง                                            |
| การทำงาน A2A            | `POST /a2a`                | งาน JSON-RPC 2.0 แบบทำงานพร้อมกันหรือสตรีมผ่าน SSE ครอบคลุมทักษะ 6 รายการ                         |
| REST API                | `/v1/*`                    | แชต Responses, embeddings, รูปภาพ เสียง และ OCR ที่เข้ากันได้กับ OpenAI                            |
| Webhooks                | `/api/webhooks`            | เหตุการณ์ไปยัง Slack, Discord, Telegram หรือ URL ใด ๆ พร้อมการลงนาม HMAC                        |
| CLI ระยะไกล             | `omniroute connect <host>` | ควบคุมอินสแตนซ์ระยะไกลด้วยโทเค็นการเข้าถึงที่กำหนดขอบเขต                                            |

ทักษะ A2A ทั้งหกรายการคือ `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` และ `list-capabilities`

**ก่อนเชื่อมต่อ:**

- **MCP ผ่าน HTTP ถูกปิดใช้งานเมื่อเริ่มต้น** เปิดใช้ด้วย `omniroute mcp enable --transport streamable-http` หรือจากหน้า Endpoints ของแดชบอร์ด สามารถเปิดใช้การส่งข้อมูลผ่าน HTTP ได้ครั้งละหนึ่งแบบ: `streamable-http` ให้บริการ `/api/mcp/stream`, ส่วน `sse` ให้บริการ `/api/mcp/sse`
- **A2A ถูกปิดใช้งานเมื่อเริ่มต้น** เปิดใช้จากหน้า Endpoints ของแดชบอร์ด จากนั้น `POST /a2a` จะใช้กฎ API key เดียวกับ `/v1`
- **MCP ระยะไกลต้องใช้คีย์ที่เหมาะสม** โดยค่าเริ่มต้น `/api/mcp/*` จะตอบสนองเฉพาะ loopback เท่านั้น จากโฮสต์อื่น ให้ส่งคีย์ที่มี `manage` หรือ `admin` (เครื่องมือทั้งหมด) หรือมี `mcp:connect` พร้อมขอบเขตของเครื่องมือที่ต้องการ สำหรับคีย์ที่ไม่มี `manage`/`admin` จะบังคับใช้ขอบเขตเครื่องมือเสมอ

```bash
# มอบชุดเครื่องมือ OmniRoute ให้ Claude Code ผ่าน MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[เซิร์ฟเวอร์ MCP](docs/frameworks/MCP-SERVER.md) · [เซิร์ฟเวอร์ A2A](docs/frameworks/A2A-SERVER.md) · [โปรโตคอลเอเจนต์](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [เว็บฮุก](docs/frameworks/WEBHOOKS.md) · [ระดับการป้องกันเส้นทาง](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## ประหยัดโทเค็น 15–95% — โดยอัตโนมัติ

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### วิธีการทำงาน — ไปป์ไลน์ สถาปัตยกรรม และการคำนวณการประหยัด

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="ไปป์ไลน์การบีบอัดของ OmniRoute: คำขอจากไคลเอ็นต์ขนาด 10,000 โทเค็นเชิงภาพประกอบจะผ่านเอนจินที่ประกอบร่วมกันได้ 13 ตัว — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra และ OmniGlyph — และอาจไปถึงผู้ให้บริการที่ประมาณ 1,080 โทเค็นในตัวอย่างการซ้อนที่มีการบันทึกไว้ เนื้อหาแบบมีโครงสร้างจะได้รับการปกป้องด้วยตัวป้องกันการคงรูปแบบและเกตตรวจสอบความเที่ยงตรงในแต่ละขั้นตอน โหมดที่สูญเสียข้อมูลหรือโหมดทดลองโดยชัดแจ้งอาจแปลงเนื้อหาที่เข้าเกณฑ์ได้"/>

คอมโบการซ้อนเริ่มต้นจะเรียกใช้ `RTK → Caveman` เมื่อทั้งสองทำงานกับเพย์โหลดเครื่องมือ/บริบทเดียวกัน การประหยัดจะทบต้นกัน:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

บล็อกโค้ด URL, JSON และข้อมูลแบบมีโครงสร้างจะได้รับการ **ปกป้องเสมอ** โดยเอนจินการคงรูปแบบ

> **เหตุใดจึงใช้โทเค็นจำนวนมาก ในเมื่อโทเค็นจำนวนน้อยก็ทำงานได้?** ทุกคำขอจะผ่านไปป์ไลน์การบีบอัดของ OmniRoute **อย่างโปร่งใส** — โดยไม่ต้องเปลี่ยนแปลงไคลเอ็นต์ ปัจจุบันเป็น **ชุดเอนจินที่ประกอบร่วมกันได้ 13 ตัว** ซึ่งทำงานตามลำดับและสามารถผสมและจับคู่ได้ตามคอมโบการกำหนดเส้นทาง — ต่อยอดจากแนวคิดของ [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) และ [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR)

<a id="engine-stack"></a>

### ชุดเอนจิน 13 ตัว

เอนจินจะทำงานตามลำดับของไปป์ไลน์ โดยแต่ละตัวสามารถเปิด/ปิดและกำหนดค่าแยกกันตามคอมโบได้:

<table>
  <tr><th align="center">#</th><th align="left">เอนจิน</th><th align="left">การทำงาน</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">ลบเนื้อหาที่ซ้ำกันในแต่ละเทิร์น (อ้างอิงตามเนื้อหา ข้ามเทิร์น)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">เก็บบล็อกขนาดใหญ่ไว้เบื้องหลังมาร์กเกอร์สำหรับเรียกคืน โดยดึงข้อมูลเมื่อจำเป็น</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">ตัดช่องว่างและ URL รูปภาพ (พื้นฐานที่มีความหน่วงต่ำ)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">กรองผลลัพธ์เครื่องมือ ลบข้อมูลซ้ำ และตัดทอนอย่างชาญฉลาด (รับรู้คำสั่ง)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON แบบเน้นการไม่สูญเสียข้อมูลเป็นหลัก + การบีบอัดข้อมูลวินิจฉัยที่มีขอบเขต สำหรับเอาต์พุตจาก shell/แพตช์/การค้นหา/การ build (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">การบีบอัดตารางในอาร์เรย์ JSON โดยไม่สูญเสียข้อมูล (~30%) ผ่าน codec <b>GCF</b> ที่ vendored มา</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">ให้คะแนนประโยคแบบสกัดตามคำค้นหาล่าสุดของผู้ใช้</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">การบีบอัดร้อยแก้วตามกฎ (~65–75% สำหรับเอาต์พุต)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">การสรุปและการลดความสดใหม่ของเทิร์นเก่าอย่างต่อเนื่อง</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">การตัดทอนเชิงความหมายด้วย ML ผ่าน MobileBERT ONNX — ปลอดภัยต่อโค้ด ทำงานแบบ async</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">การตัดโทเค็นด้วยฮิวริสติก พร้อมระดับ small-model (SLM) ที่เป็นตัวเลือก</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">การเข้ารหัสบริบทเป็นภาพเชิงทดลองสำหรับ Claude Fable 5 ที่วัดผลแล้วบนสายสัญญาณ Anthropic โดยตรง ส่วน GPT 5.6 transformers ยังคงปิดการทำงานแบบ fail-closed จนกว่าจะได้รับใบเสร็จจากผู้ให้บริการ มีโปรไฟล์การบีบอัดสี่แบบ (ค่าเริ่มต้นแบบก้าวร้าว, สมดุล, ปลอดภัยต่อการเขียนโค้ด, ส่งผ่าน) (ก้าวร้าวที่สุด; ต้องเลือกเปิดใช้)</td></tr>
</table>

บล็อกโค้ด URL และข้อมูลแบบมีโครงสร้างจะ **คงไว้เสมอ** แบบตรงตามไบต์ทุกประการ **พรีเซ็ตแบบคลิกเดียว** จะรวมเอนจินต่าง ๆ เข้าด้วยกัน:

<table>
  <tr><th align="left">โหมด</th><th align="left">การประหยัด</th><th align="left"><img width="2000" height="0" alt=""> เหมาะสำหรับ</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">ค่าเริ่มต้นที่ปลอดภัยและเปิดใช้งานเสมอ</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">การเขียนโค้ดในแต่ละวัน</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">เซสชันที่ใช้เครื่องมือจำนวนมากและมีความยาว</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">การประหยัดสูงสุด</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">เอาต์พุตจาก shell/test/build/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">พรอมต์แบบผสม + บันทึกจากเครื่องมือ</td></tr>
</table>

**ตัวอย่างจริง — โหมด Standard:**

> **ก่อน (69 โทเค็น):** _"สาเหตุที่คอมโพเนนต์ React ของคุณเรนเดอร์ซ้ำ น่าจะเป็นเพราะคุณสร้าง object reference ใหม่ในแต่ละรอบการเรนเดอร์ เมื่อคุณส่ง object แบบ inline เป็น prop การเปรียบเทียบแบบตื้นของ React จะมองว่าเป็น object ที่แตกต่างกันทุกครั้ง ซึ่งทำให้เกิดการเรนเดอร์ซ้ำ ผมแนะนำให้ใช้ useMemo เพื่อทำให้ object อยู่ในรูป memoize"_
>
> **หลัง (19 โทเค็น):** _"สร้าง object ref ใหม่ในแต่ละรอบการเรนเดอร์ พร็อพ object แบบ inline = ref ใหม่ = เรนเดอร์ซ้ำ ครอบด้วย useMemo"_
>
> **คำตอบเดียวกัน โทเค็นลดลง 72% ความแม่นยำไม่ลดลงเลย** ✅

**ตัวอย่าง PT-BR — โหมด [Troglodita](https://github.com/leninejunior/troglodita):**

> **ก่อน (42 โทเค็น):** _"ปัญหาคือคอมโพเนนต์กำลังเรนเดอร์ซ้ำ เพราะมีการสร้างรีเฟอเรนซ์ออบเจ็กต์ใหม่ในแต่ละรอบการเรนเดอร์ ผมแนะนำให้ใช้ useMemo"_
>
> **หลัง (12 โทเค็น):** _"เรนเดอร์ซ้ำ: รีเฟอเรนซ์ใหม่ทุกรอบ (ออบเจ็กต์ inline ถูกสร้างใหม่) ใช้ `useMemo`"_
>
> **คำตอบเดียวกัน ประหยัดโทเค็นประมาณ 70% ความแม่นยำทางเทคนิคยังคงเดิม** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### นอกเหนือจากเอนจิน — รูปแบบเอาต์พุต ปุ่มปรับแบบปรับตามบริบท และการควบคุมต่อคำขอ

กำหนดรูปแบบคำตอบ เล็งไปยังหน้าต่างบริบทของโมเดล หรือเลือกแผนการบีบอัดแยกสำหรับแต่ละคำขอ

#### รูปแบบเอาต์พุต

| รูปแบบ                        | <img width="2000" height="0" alt=""> สิ่งที่ทำ                       |
| ---------------------------- | ---------------------------------------------------------------- |
| ร้อยแก้วกระชับ                  | ตัดคำเติมและถ้อยคำลังเลออก โดยคงรายละเอียดทางเทคนิคไว้                  |
| โค้ดน้อยลง                     | ขอการเปลี่ยนแปลงที่ใช้งานได้โดยมีขนาดเล็กที่สุด และนำโค้ดเดิมกลับมาใช้ใหม่       |
| Ponytail (นักพัฒนาอาวุโสผู้ขี้เกียจ) | ตรวจสอบว่าส่วนใดนำกลับมาใช้ใหม่หรือลบได้ และขอการแก้ไขที่ต้นเหตุ             |
| ฉันมี ADHD (เน้นการลงมือทำก่อน)   | เริ่มด้วยการลงมือทำ เรียงขั้นตอนเป็นหมายเลข และจบด้วยขั้นตอนถัดไปที่ชัดเจนหนึ่งข้อ |
| CJK กระชับ (文言)             | ใช้ภาษาจีนคลาสสิกที่กระชับ มีให้ใช้สำหรับ `zh`                             |

แต่ละรูปแบบมีระดับความเข้มข้น `lite`, `full` และ `ultra` เพิ่มรูปแบบด้วยรายการในรีจิสทรีรูปแบบเอาต์พุต

#### งบประมาณบริบทแบบปรับตามสถานการณ์

| การตั้งค่า | ตัวเลือก                                                                                                                                       |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| นโยบาย  | `reserve-output` (ค่าเริ่มต้น) กันพื้นที่ไว้สำหรับคำตอบและส่วนเผื่อด้านความปลอดภัย `percentage` ใช้สัดส่วนหนึ่งของหน้าต่างบริบท `absolute` กำหนดเป้าหมายโทเค็นแบบคงที่   |
| โหมด    | `floor` สามารถยกระดับแผนที่เลือกเพื่อให้พอดีกับหน้าต่างบริบท `replace-autotrigger` ใช้งบประมาณสำหรับการยกระดับอัตโนมัติ `off` คงการทริกเกอร์ตามเกณฑ์โทเค็นอัตโนมัติไว้ |

#### จุดที่ตัดสินใจเรื่องการบีบอัด

| ลำดับ | <img width="2000" height="0" alt=""> แหล่งที่มา                 |
| ---- | ------------------------------------------------------------ |
| 1    | ส่วนหัวคำขอ `x-omniroute-compression` ที่ระบบรู้จัก                 |
| 2    | การแทนที่จากชุดการกำหนดเส้นทาง                                   |
| 3    | โปรไฟล์ที่มีชื่อซึ่งใช้งานอยู่                                          |
| 4    | งบประมาณบริบทแบบปรับตามสถานการณ์หรือการทริกเกอร์อัตโนมัติตามเกณฑ์โทเค็น |
| 5    | ค่าเริ่มต้นของแผงการบีบอัด                                         |
| 6    | ปิดเมื่อไม่มีแผนที่ใช้ได้                                             |

สวิตช์การบีบอัดส่วนกลางมีลำดับความสำคัญเหนือกว่าตารางนี้ ส่วนหัวการตอบกลับ `X-OmniRoute-Compression` จะแจ้ง `<mode>; source=<source>`

[คู่มือการบีบอัด](docs/compression/COMPRESSION_GUIDE.md) · [การบีบอัด RTK](docs/compression/RTK_COMPRESSION.md) · [เอนจินการบีบอัด](docs/compression/COMPRESSION_ENGINES.md)

ชุดทดสอบประเมินผลแบบเลือกใช้ (`npm run eval:compression`) จะเปรียบเทียบความเที่ยงตรงของการตอบกลับและการประหยัดโทเค็นบนคลังข้อมูลตายตัว

<br/>

<a id="quick-start"></a>

# เริ่มต้นใช้งานอย่างรวดเร็ว

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="เริ่มต้นใช้งาน OmniRoute อย่างรวดเร็วในหกขั้นตอน ตรวจสอบด้วย node --version ว่าเป็น Node.js 22.22.2 หรือใหม่กว่าในสาย 22.x หรือ 24.x, 25.x หรือ 26.x เรียกใช้ npm install -g omniroute แล้วเรียกใช้ omniroute เปิดแดชบอร์ดที่ http://localhost:20128 ตั้งรหัสผ่านและเชื่อมต่อผู้ให้บริการ ใน API Keys ให้สร้างคีย์ OmniRoute และบันทึกไว้เมื่อแสดงขึ้น ส่งคำขอ POST ไปยัง /v1/chat/completions ด้วย model auto GET /v1/models จะแสดงรายการสิ่งที่คีย์ของคุณเข้าถึงได้ เรียกใช้ omniroute configure codex หรือ omniroute run claude --model auto เพื่อเชื่อมต่อเครื่องมือเขียนโค้ดของคุณ">

<sub>ช่วงเวอร์ชัน Node.js จาก <code>engines.node</code> ใน <a href="../../../package.json">package.json</a> หากไม่มีรหัสผ่านแดชบอร์ด คุณจะไม่สามารถเพิ่มผู้ให้บริการระหว่างการตั้งค่าได้ การตั้งค่าเครื่องมือด้วยตนเอง: <a href="docs/guides/CLI-INTEGRATIONS.md">การผสานรวม CLI</a></sub>

**คำขอแรก**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**ตรวจสอบว่าคีย์ของคุณเข้าถึงโมเดลใดได้บ้าง**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**การตั้งค่าเครื่องมือด้วยตนเอง**

```txt
URL พื้นฐาน: http://localhost:20128/v1
คีย์ API:     [คีย์จาก Dashboard → API Keys]
โมเดล:        auto            (กำหนดเส้นทางระหว่างการเชื่อมต่อที่มีสิทธิ์ — หรือเลือกผู้ให้บริการ/โมเดล)
```

> [!IMPORTANT]
> **การเลือกผู้ให้บริการ** เลือกผู้ให้บริการที่ข้อกำหนดและโควตาปัจจุบันเหมาะกับกรณีการใช้งานของคุณ ระดับฟรีอาจต้องสมัคร ลงทะเบียนรอการอนุมัติ หรือใช้วิธีการชำระเงิน โปรดอ่าน [คู่มือระดับฟรี](docs/getting-started/FREE-TIERS-GUIDE.md); ไม่รับประกันว่าจะใช้งานได้โดยไม่ใช้คีย์ และผู้ให้บริการที่ระบุว่า `tos: avoid` จะถูกยกเว้นจาก `auto` ตามค่าเริ่มต้น

> [!TIP]
> **คำเตือนในการติดตั้ง** `npm warn ERESOLVE` และคำเตือนเกี่ยวกับ peer dependency [ไม่เป็นอันตราย](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)
>
> **ติดตั้งโดยบล็อก lifecycle hooks**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> consumer tree ของ npm จะจัดเตรียม prebuild ของ SQLite, binding ของ wreq ที่เฉพาะกับแพลตฟอร์ม
> และ runtime ของ ONNX CPU ที่เป็นตัวเลือก หากคุณจัดเก็บข้อมูลรับรอง CLI ไว้ในพวงกุญแจระบบอยู่แล้ว ให้เรียกใช้ `omniroute runtime repair --keytar` เพื่อเตรียม binding ดังกล่าวอย่างชัดเจน ดูที่ [การแก้ไขปัญหาการติดตั้ง npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)
>
> **Gemini Web และผู้ให้บริการเว็บคุกกี้รายอื่น ๆ** แพ็กเกจ npm มี Playwright แต่ไม่มีไบนารี Chromium โปรดดูหมายเหตุ [การตั้งค่า Playwright Chromium](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) ก่อนส่งคำขอไปยังผู้ให้บริการเว็บเป็นครั้งแรก

<table>
  <tr>
    <td valign="top" width="50%">
      <b>วิธีการติดตั้งอื่น ๆ</b><br/>
      Docker, ซอร์สโค้ด, pnpm, Arch Linux และแอปเดสก์ท็อป<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">คู่มือการตั้งค่า → วิธีการติดตั้ง</a> · <a href="docs/guides/DOCKER_GUIDE.md">คู่มือ Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>มีบางอย่างทำงานไม่ถูกต้องใช่ไหม</b><br/>
      <code>omniroute doctor</code> จะตรวจสอบฐานข้อมูลและปลายทางตรวจสอบสถานะของเซิร์ฟเวอร์<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">การแก้ไขปัญหา</a></sub>
    </td>
  </tr>
</table>

**ไคลเอ็นต์ที่ไม่สามารถส่งส่วนหัวแบบกำหนดเองได้**

OmniRoute ยังมีนามแฝงเพื่อความเข้ากันได้ที่ใช้โทเค็นด้วย:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

ใช้สิ่งเหล่านี้เฉพาะกับไคลเอ็นต์ที่ไม่สามารถแนบ `Authorization: Bearer ...` ได้ การยืนยันตัวตนด้วยส่วนหัวยังคงเป็นโหมดที่แนะนำ

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## วิธีการติดตั้งเพิ่มเติม — Docker, ซอร์สโค้ด, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` จะติดตาม SemVer เสถียรที่ **เผยแพร่แล้ว** ซึ่งมีหมายเลขสูงสุด โดยจะไม่ติดตาม git `main` ให้ระบุ `:X.Y.Z` สำหรับ GitOps ดูที่ [ช่องทางการเผยแพร่ Docker](docs/guides/DOCKER_GUIDE.md#release-channels) อิมเมจนี้กำหนดค่า **`OMNIROUTE_MEMORY_MB=1024`** ซึ่งเพียงพอสำหรับแดชบอร์ดและการแชทเบา ๆ **เอเจนต์เขียนโค้ด** (`POST /v1/responses` จาก Claude Code, Codex, Grok, …) ต้องใช้ฮีป V8 ที่ใหญ่กว่านี้มาก มิฉะนั้นโปรเซสจะเกิด `FATAL ERROR`s ที่ประมาณ ~12 GiB เมื่อมีบริบทยาวสองรายการซ้อนทับกัน กำหนดขนาดคอนเทนเนอร์ให้มากกว่าฮีป (บัฟเฟอร์แบบ native อยู่นอก V8):

| <img width="2000" height="0" alt=""> งาน | ฮีป (`-e OMNIROUTE_MEMORY_MB`) | คอนเทนเนอร์ (`--memory`) |
| ---------------------------------------- | ----------------------------- | ----------------------- |
| แดชบอร์ด / การแชทเบา ๆ                    | `1024` (ค่าเริ่มต้นของอิมเมจ)      | ≥2 g                    |
| เอเจนต์เขียนโค้ดหนึ่งรายการ                   | `8192`                        | ≥10 g                   |
| `/v1/responses` แบบยาวพร้อมกันสองรายการ    | `10240`–`12288`               | ≥12–16 g                |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

ตารางฉบับเต็ม: [คู่มือ Docker — RAM ขณะรันไทม์](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)

> **ช่องทาง Docker รุ่นก่อนเผยแพร่:** `diegosouzapw/omniroute:next` และ
> `diegosouzapw/omniroute:next-web` จะติดตามสาขา `release/v*` เริ่มต้นปัจจุบัน
> แท็กแบบเปลี่ยนแปลงได้เหล่านี้มีไว้สำหรับทดสอบการแก้ไขที่ยังไม่เผยแพร่เท่านั้น และ
> **ไม่รองรับสำหรับใช้งานจริง** ดูที่
> [ช่องทางการเผยแพร่ Docker](docs/guides/DOCKER_GUIDE.md#release-channels)

**🥟 Bun**

รองรับ `bun install` มาตรฐานและการติดตั้งแบบโกลบอล (`bun install -g omniroute`) ผ่านการตรวจหา runtime ของ Bun:

- **`bun:sqlite` ในตัว**: OmniRoute ใช้ไดรเวอร์ `bun:sqlite` ในตัวของ Bun เมื่อทำงานภายใต้ Bun และจะย้อนกลับไปใช้ `better-sqlite3` บน Node.js หรือ `sql.js`
- **การเลือก bundler ของ Webpack อัตโนมัติในโหมด dev**: การพัฒนา (`bun run dev`) จะตรวจหา Bun โดยอัตโนมัติและปิดใช้งาน Turbopack เพื่อเลือกใช้ Webpack แทน ป้องกันความเข้ากันไม่ได้ของ native V8 binding ส่วนบิลด์สำหรับการใช้งานจริง (`bun run build`) จะทำตาม `OMNIROUTE_USE_TURBOPACK` เช่นเดียวกับบน Node: ใช้ Turbopack เป็นค่าเริ่มต้น และใช้ `OMNIROUTE_USE_TURBOPACK=0` เพื่อบิลด์ด้วย Webpack (`Dockerfile.bun` เปิดเผยตัวเลือกนี้เป็น `--build-arg`)
- **Dockerfile เฉพาะสำหรับ Bun**: `Dockerfile.bun` แบบหลายสเตจสำหรับการดีพลอย Bun แบบ native ในสภาพแวดล้อมใช้งานจริง (`docker build -f Dockerfile.bun -t omniroute:bun .`)

```bash
# ติดตั้งและรันด้วย Bun
bun install
bun run dev
```

**🛠️ จากซอร์สโค้ด**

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
# ใช้ Nix flakes
nix develop
npm run dev

# หรือใช้ devbox
devbox run npm run dev
```

📖 [คู่มือ Docker](docs/guides/DOCKER_GUIDE.md) — โปรไฟล์ Compose, Caddy HTTPS และอุโมงค์ Cloudflare

**🦭 Podman**

```bash
# 1. เตรียมไดเรกทอรีข้อมูลที่แมปแบบ bind
mkdir -p data

# 2. ใช้เฉพาะ Podman แบบ rootless ภายในเครื่องบน Linux เท่านั้น (ห้ามใช้ไคลเอ็นต์ Podman Machine ระยะไกล):
podman unshare chown 1000:1000 ./data

# 3. ตั้งค่าคำใบ้ของ runtime สร้างอิมเมจ Compose ภายในเครื่อง และเริ่มการทำงาน
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

บน macOS หรือ Windows Podman จะใช้ Podman Machine ระยะไกล ให้ข้าม `podman unshare` และ
ทำตาม[คำแนะนำไดเรกทอรีข้อมูลเฉพาะตามโทโพโลยี](../../../contrib/podman/README.md#data-directory-permissions-by-topology)

📖 [คู่มือ Podman](../../../contrib/podman/README.md) — การบิลด์ Compose, Podman Machine และ
การตั้งค่า Linux/systemd Quadlet

**การพัฒนาในเครื่อง**

เรียกใช้ `npm ci` แล้วตามด้วย `npm run setup:dev` ใน checkout ของซอร์สโค้ด คำสั่ง setup
จะเตรียมเครื่องมือ dev ที่ผ่านการตรวจสอบแล้ว ตรวจสอบ dependency แบบ native สร้างหรืออัปเดต
`.env` และติดตั้ง hook ของ Husky เริ่มแอปด้วย `npm run dev`

หากต้องการ runtime แบบ headless ที่ไม่มีแดชบอร์ด ให้ใช้โปรไฟล์ Docker `base` (ด้านบน) หรือ
[คู่มือ Termux](docs/guides/TERMUX_GUIDE.md) CLI และแดชบอร์ดเว็บให้บริการโดย
โปรเซสเดียวกันบนพอร์ตเดียวกัน ดังนั้นขณะนี้จึงยังไม่มีแพ็กเกจสำหรับ CLI เท่านั้นแยกต่างหาก

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute ในการใช้งาน

<a id="video-guides"></a>

## คู่มือวิดีโอ

ครีเอเตอร์จากชุมชนได้เผยแพร่วิดีโอเกี่ยวกับ OmniRoute หลายพันรายการ ใช้รายการที่ตรงกับสิ่งที่คุณต้องการ

### หากคุณต้องการดูวิธีตั้งค่า

วิดีโอแนะนำล่าสุด ลิงก์แต่ละรายการได้รับการตรวจสอบกับปลายทาง oEmbed ของ YouTube เมื่อวันที่ 2026-11-16

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| ครีเอเตอร์                                                          | เนื้อหาครอบคลุม                                             | เผยแพร่เมื่อ  | จำนวนการดู ณ เวลาบันทึก |
| ----------------------------------------------------------------- | -------------------------------------------------------- | ---------- | -------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | ติดตั้งและกำหนดค่า OmniRoute ด้วย LLM API ฟรีสำหรับ Claude Code | 2026-11-04 |               55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | เชื่อมต่อ Claude, GPT และ Gemini กับ OmniRoute               | 2026-10-23 |                1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | เรียกใช้ Hermes Agent ผ่าน OmniRoute (ภาษาอาหรับ)            | 2026-11-05 |               12,711 |

### หากคุณต้องการดูวิดีโอที่มีผู้ชมมากที่สุด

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

|   # | <img width="2000" height="0" alt=""> ผู้สร้าง                                       | แพลตฟอร์ม       | เผยแพร่เมื่อ  | ยอดดูที่ทราบ |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | --------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 | 3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 | 1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 | 1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |   785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |   692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |   685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |   620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |   610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |   547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |   426,596 |

ชื่อและคำบรรยายของผู้สร้างเป็นเนื้อหาของผู้สร้างเอง บางรายการอาจให้คำมั่นเกินกว่าที่ OmniRoute รับประกัน โควตาและข้อกำหนดของผู้ให้บริการเป็นตัวกำหนดสิ่งที่คุณจะได้รับจริง

### หากคุณต้องการตัวเลข

| <img width="2000" height="0" alt=""> แพลตฟอร์ม |      วิดีโอ |      ยอดดูที่ทราบ |
| --------------------------------------------- | --------: | -------------: |
| YouTube                                       |     2,547 |     17,527,377 |
| Instagram                                     |       680 |     18,210,203 |
| TikTok                                        |       838 |     13,668,846 |
| **ทั้งหมด**                                     | **4,065** | **49,406,426** |

ข้อมูล ณ วันที่ 2026-12-23: **วิดีโอที่ไม่ซ้ำกัน 4,065 รายการ** (YouTube 2,547 · TikTok 838 · Instagram 680), **ยอดดูที่ทราบ 49,406,426 ครั้ง**, **ช่องและโปรไฟล์ 2,505 รายการ** ระบบรวมรายการซ้ำตาม URL หลัก โดยเก็บจำนวนที่สูงที่สุด วิดีโอที่ยังไม่มียอดดูจะไม่ถูกนับ เวลารวบรวมข้อมูลจะแตกต่างกันไปตามแพลตฟอร์ม

### หากคุณสร้างวิดีโอ

**สร้างวิดีโอเกี่ยวกับ OmniRoute ใช่ไหม** เปิด [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) หรือ [การสนทนา](https://github.com/cheaper-inference/OmniRoute/discussions) พร้อมลิงก์ แล้วเราจะเพิ่มไว้ที่นี่

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# ชุมชนและความช่วยเหลือ

> ทุกอย่างรวมไว้ในที่เดียว — ติดตามผู้ดูแล พูดคุยกับชุมชน หรือเปิด issue

| ช่องทาง                                          | ที่ไหน / วิธี                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — ติดตามผู้ดูแล                     | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                 |
| 🐙 **GitHub** — ติดตามเพื่อรับข่าวการเผยแพร่และเคล็ดลับ | [@diegosouzapw](https://github.com/diegosouzapw)                                                                          |
| 💬 **Discord**                                  | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                    |
| ✈️ **Telegram**                                 | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                    |
| 🟢 **WhatsApp — 🌍 ทั่วโลก**                      | [เข้าร่วมกลุ่ม](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                              |
| 🟢 **WhatsApp — 🇧🇷 บราซิล**                      | [เข้าร่วมกลุ่ม](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                              |
| 🌍 **เว็บไซต์**                                   | [omniroute.online](https://omniroute.online)                                                                              |
| 🌍 **🌍StHub ชุมชน OmniRoute (ฟรี)**              | [พอร์ทัล sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                      |
| 📦 **ซอร์สโค้ด**                                  | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                  |
| 🐛 **รายงานข้อบกพร่อง**                           | [เปิด issue](https://github.com/cheaper-inference/OmniRoute/issues) — แนบเอาต์พุตของ `npm run system-info`                   |
| 🤝 **ร่วมสนับสนุน**                                | [CONTRIBUTING.md](CONTRIBUTING.md) · [โมเดลการแตกสาขาและการเผยแพร่](docs/ops/BRANCHING_MODEL.md) · เลือก `good first issue` |
| 💚 **สนับสนุนโครงการ**                            | [วิธีสนับสนุน ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                           |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## เทคโนโลยีที่ใช้

สิ่งที่ OmniRoute สร้างขึ้นด้วย ตามที่ประกาศไว้ใน [`package.json`](../../../package.json) บน `release/v3.8.56`

<table>
  <tr><th align="left">เลเยอร์</th><th align="left">เทคโนโลยี</th></tr>
  <tr><td nowrap><b>รันไทม์</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x ตั้งแต่ 22.22.2 และ 24.x ถึง 26.x) โดยตรึง Bun 1.4.5 ไว้เพื่อเรียกใช้สคริปต์บิลด์บางรายการและเส้นทางความเข้ากันได้แบบพยายามอย่างดีที่สุดเท่านั้น ไม่ใช่รันไทม์ที่รองรับ</td></tr>
  <tr><td nowrap><b>ภาษา</b></td><td>TypeScript 6 สำหรับแอปและเอนจินสตรีมมิง (<code>src/</code> และ <code>open-sse/</code>); CLI <code>omniroute</code> ใน <code>bin/</code> เป็น JavaScript แบบ ES-module</td></tr>
  <tr><td nowrap><b>เฟรมเวิร์ก</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4 พร้อม Keak CI UI Kit ที่ vendored ไว้ (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>ฐานข้อมูล</b></td><td>SQLite พร้อมการทำ journaling แบบ WAL ผ่าน better-sqlite3 โดยมีลำดับ fallback ของไดรเวอร์ — 213 โมดูลใน <code>src/lib/db/</code>, 281 migrations</td></tr>
  <tr><td nowrap><b>หน่วยความจำ</b></td><td>การค้นหาข้อความแบบเต็ม SQLite FTS5 + vector embeddings ที่ควอนไทซ์เป็น int8 พร้อมการเสื่อมแบบมีชนิดข้อมูล; Qdrant เป็นตัวเลือกเสริม</td></tr>
  <tr><td nowrap><b>สคีมา</b></td><td>Zod 4 — สัญญา API และการตรวจสอบอินพุต/เอาต์พุตของเครื่องมือ MCP</td></tr>
  <tr><td nowrap><b>โปรโตคอล</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 เครื่องมือ) + A2A v0.3 (JSON-RPC 2.0 + SSE) พร้อมความเข้ากันได้ของไคลเอ็นต์ A2A v1.0</td></tr>
  <tr><td nowrap><b>การสตรีม</b></td><td>Server-Sent Events (SSE) + บริดจ์ WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>การบีบอัด</b></td><td>เอนจินในตัว 15 รายการ ซึ่งรวมถึง RTK, Caveman, LLMLingua-2 (ONNX, TinyBERT โดยค่าเริ่มต้น), headroom และ OmniGlyph</td></tr>
  <tr><td nowrap><b>การยืนยันตัวตน &amp; ความปลอดภัย</b></td><td>OAuth 2.0 (PKCE) + JWT + คีย์ API + การยืนยันตัวตนแบบกำหนดขอบเขตของ MCP · การเข้าสู่ระบบด้วย Entra ID, OIDC และ TOTP เป็นตัวเลือกเสริม · AES-256-GCM ขณะจัดเก็บ · DOMPurify</td></tr>
  <tr><td nowrap><b>การพรางตัว</b></td><td>wreq-js — การเลียนแบบลายนิ้วมือ TLS ของ JA3 / JA4, พร็อกซี 3 ระดับ</td></tr>
  <tr><td nowrap><b>ความทนทาน</b></td><td>ตัวตัดวงจรของผู้ให้บริการ, คูลดาวน์การเชื่อมต่อ, การล็อกโมเดล, exponential backoff, การอนุญาตแบบปรับตามสถานการณ์</td></tr>
  <tr><td nowrap><b>การบันทึก Log</b></td><td>pino — บันทึก JSON แบบมีโครงสร้างพร้อมบริบทของคำขอ</td></tr>
  <tr><td nowrap><b>การทดสอบ</b></td><td>ตัวรันการทดสอบของ Node.js + Vitest + Playwright — ไฟล์ทดสอบมากกว่า 9,500 ไฟล์ภายใต้ <code>tests/</code> (ยูนิต, การผสานรวม, E2E, ความปลอดภัย, ระบบนิเวศ)</td></tr>
  <tr><td nowrap><b>แพลตฟอร์ม</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · เดสก์ท็อป (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — เผยแพร่ npm ผ่าน Trusted Publishing (OIDC) และอิมเมจ Docker Hub เมื่อมีการรีลีส</td></tr>
  <tr><td nowrap><b>ลิงก์</b></td><td><a href="https://omniroute.online">เว็บไซต์</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## เอกสารประกอบ

ไฟล์ Markdown ทุกไฟล์ใน [`docs/`](docs/) ที่อยู่นอกส่วนคำแปลแสดงอยู่ด้านล่าง รวมถึงเอกสารที่อยู่ในส่วนอื่นของ repository (คู่มือการมีส่วนร่วม, บันทึกการเปลี่ยนแปลง, README ของแพ็กเกจ และไฟล์ OpenAPI) ดัชนีที่ค้นหาได้อยู่ที่ [`docs/README.md`](../../README.md) คำแปลเป็น 66 ภาษาอยู่ใน [`docs/i18n/`](../README.md)

| หากคุณ…                                       | <img width="2000" height="0" alt=""> อ่านสิ่งนี้ก่อน             | จากนั้นดู                                |
| -------------------------------------------- | ---------------------------------------------------------- | ------------------------------------- |
| เพิ่งเริ่มใช้ OmniRoute                           | [ดัชนีเอกสาร](../../README.md)                               | [เอกสาร 13 รายการ](#docs-start)       |
| กำลังติดตั้งหรือดูแลเซิร์ฟเวอร์                       | [คู่มือ Docker](docs/guides/DOCKER_GUIDE.md)                  | [เอกสาร 24 รายการ](#docs-deploy)      |
| ต้องการควบคุมวิธีการกำหนดเส้นทางคำขอ              | [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)            | [เอกสาร 20 รายการ](#docs-routing)     |
| ต้องการติดตามค่าใช้จ่ายและโควตา                   | [การติดตามต้นทุนและค่าใช้จ่าย](docs/guides/COST_TRACKING.md)     | [เอกสาร 10 รายการ](#docs-usage)       |
| กำลังเชื่อมต่อ provider ที่ระบุ                     | [ข้อมูลอ้างอิง Provider](docs/reference/PROVIDER_REFERENCE.md) | [เอกสาร 33 รายการ](#docs-providers)   |
| ต้องการประหยัดโทเค็นหรือเพิ่มบริบท                  | [คู่มือการบีบอัด](docs/compression/COMPRESSION_GUIDE.md)        | [เอกสาร 11 รายการ](#docs-compression) |
| ใช้เครื่องมือเขียนโค้ดหรือ CLI ของ omniroute        | [การผสานรวม CLI](docs/guides/CLI-INTEGRATIONS.md)          | [เอกสาร 17 รายการ](#docs-cli)         |
| กำลังพัฒนาบน API                               | [ข้อมูลอ้างอิง API](docs/reference/API_REFERENCE.md)           | [เอกสาร 17 รายการ](#docs-api)         |
| ต้องการขยาย OmniRoute หรือตรวจสอบทราฟฟิกของระบบ | [ตลาดปลั๊กอิน](docs/frameworks/PLUGIN_MARKETPLACE.md)         | [เอกสาร 16 รายการ](#docs-extend)      |
| กำหนดเส้นทางทราฟฟิก upstream ผ่านพร็อกซี          | [คู่มือพร็อกซี](docs/ops/PROXY_GUIDE.md)                        | [เอกสาร 6 รายการ](#docs-network)      |
| กำลังตรวจสอบความปลอดภัย                        | [นโยบายความปลอดภัย](SECURITY.md)                            | [เอกสาร 17 รายการ](#docs-security)    |
| ต้องการทำความเข้าใจโค้ด                         | [สถาปัตยกรรม](docs/architecture/ARCHITECTURE.md)            | [เอกสาร 10 รายการ](#docs-internals)   |
| ต้องการมีส่วนร่วม                                | [การมีส่วนร่วม](CONTRIBUTING.md)                              | [เอกสาร 25 รายการ](#docs-project)     |
| กำลังมองหาบันทึกเกี่ยวกับแอสเซ็ต                    | [ไอคอนธง](../../assets/flags/README.md)                    | [เอกสาร 1 รายการ](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### หากคุณเพิ่งเริ่มใช้ OmniRoute

ติดตั้ง เชื่อมต่อ provider แรก และเรียนรู้แดชบอร์ด หัวข้อ: **เริ่มต้นใช้งาน**.

| เอกสาร                                                          | <img width="2000" height="0" alt=""> คำตอบที่เอกสารนี้ให้                   | ไฟล์                                        |
| --------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| [ดัชนีเอกสาร](../../README.md)                                    | ดัชนีที่ใช้ไปยังส่วนต่าง ๆ ของชุดเอกสารทั้งหมด โดยจัดกลุ่มตามวัตถุประสงค์               | `docs/README.md`                           |
| [คู่มือเริ่มต้นอย่างรวดเร็ว](docs/getting-started/QUICK-START.md)       | ติดตั้ง เชื่อมต่อ provider ที่มีสิทธิ์ใช้งาน และกำหนด IDE ให้ชี้ไปยัง OmniRoute         | `docs/getting-started/QUICK-START.md`      |
| [คู่มือ Providers](docs/getting-started/PROVIDERS-GUIDE.md)        | provider คืออะไร และวิธีเชื่อมต่อโมเดล AI กับ OmniRoute                       | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [คู่มือ Free Tiers](docs/getting-started/FREE-TIERS-GUIDE.md)      | การเข้าถึงฟรีของ provider ทำงานอย่างไร และวิธีผสานรวมอย่างรับผิดชอบ             | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [คู่มือ Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)      | บทนำสำหรับผู้เริ่มต้นเกี่ยวกับการให้ OmniRoute เลือกโมเดลสำหรับแต่ละคำขอ            | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [ผู้ให้บริการ Web Cookie](docs/getting-started/WEB-COOKIE-GUIDE.md) | ใช้บริการ AI ผ่านเซสชันเบราว์เซอร์ที่มีอยู่แทนการใช้คีย์ API                         | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [คู่มือ Self-Host](../../getting-started/SELF_HOST_GUIDE.md)       | การติดตั้งแบบ self-hosted ด้วย Docker Compose ภายในห้านาที                   | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [คู่มือผู้ใช้](docs/guides/USER_GUIDE.md)                             | provider, combo, การผสานรวม CLI และการติดตั้ง                             | `docs/guides/USER_GUIDE.md`                |
| [คู่มือการตั้งค่า](docs/guides/SETUP_GUIDE.md)                        | วิธีติดตั้งทั้งหมด การกำหนดค่าเครื่องมือ CLI การตั้งค่า MCP/A2A และการปรับแต่ง timeout | `docs/guides/SETUP_GUIDE.md`               |
| [แกลเลอรีฟีเจอร์](docs/guides/FEATURES.md)                         | ชมภาพรวมของทุกส่วนในแดชบอร์ด                                              | `docs/guides/FEATURES.md`                  |
| [ระดับ](docs/guides/TIERS.md)                                    | วิธีจัดกลุ่ม provider เป็นสามระดับทางเศรษฐกิจสำหรับการกำหนดเส้นทาง               | `docs/guides/TIERS.md`                     |
| [การแก้ไขปัญหา](docs/guides/TROUBLESHOOTING.md)                   | ปัญหาทั่วไปและวิธีแก้ไข รวมถึงคำเตือนระหว่างการติดตั้ง                             | `docs/guides/TROUBLESHOOTING.md`           |
| [คู่มือการถอนการติดตั้ง](docs/guides/UNINSTALL.md)                    | การลบออกอย่างสะอาดสำหรับทุกวิธีการติดตั้ง                                      | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### หากคุณกำลังติดตั้งหรือดูแลเซิร์ฟเวอร์

เรียกใช้ OmniRoute บนแล็ปท็อป, VPS, แพลตฟอร์มคอนเทนเนอร์ หรือโทรศัพท์ และกำหนดค่า หัวข้อ: **ติดตั้ง ปรับใช้ และกำหนดค่า**

| <img width="2000" height="0" alt=""> เอกสาร                                  | คำตอบเกี่ยวกับ                                                                         | ไฟล์                                       |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| [คู่มือ Docker](docs/guides/DOCKER_GUIDE.md)                                    | การเรียกใช้ Docker, โปรไฟล์ Compose, HTTPS ด้วย Caddy, tunnel และแท็กอิมเมจ               | `docs/guides/DOCKER_GUIDE.md`             |
| [คู่มือ Podman](../../../contrib/podman/README.md)                              | การทำงานร่วมกันของ Podman และการผสานรวม Quadlet กับ systemd รวมถึงหมายเหตุเกี่ยวกับ SELinux | `contrib/podman/README.md`                |
| [ชุด Headless Linux VPS](../../../contrib/vps/README.md)                      | เรียกใช้อิมเมจเซิร์ฟเวอร์ที่เผยแพร่บน Linux VPS โดยไม่ใช้เดสก์ท็อป                               | `contrib/vps/README.md`                   |
| [ตัวช่วยสำหรับ Windows](../../../contrib/windows/README.md)                     | สคริปต์ที่เรียกใช้ OmniRoute จาก source checkout ของ Windows ได้ด้วยการดับเบิลคลิก             | `contrib/windows/README.md`               |
| [การปรับใช้ VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                               | การปรับใช้ VM + nginx + Cloudflare ตั้งแต่ต้นจนจบ                                         | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [การปรับใช้ Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                       | ปรับใช้กับ Fly.io พร้อมพื้นที่จัดเก็บแบบถาวร                                                  | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [การปรับใช้ Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)              | overlay ของ Kustomize สำหรับ k3s และ k8s รวมถึง Helm chart                            | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [โหมด Headless](../../guides/HEADLESS.md)                                    | เรียกใช้เฉพาะพร็อกซี `/v1/*` โดยไม่มีแดชบอร์ด                                              | `docs/guides/HEADLESS.md`                 |
| [คู่มือเดสก์ท็อป Electron](docs/guides/ELECTRON_GUIDE.md)                         | แอปเดสก์ท็อปสำหรับ Windows, macOS และ Linux                                            | `docs/guides/ELECTRON_GUIDE.md`           |
| [ซอร์สของแอป Electron](../../../electron/README.md)                           | วิธีสร้างและแพ็กเกจ wrapper บนเดสก์ท็อป                                                   | `electron/README.md`                      |
| [คู่มือ Termux](docs/guides/TERMUX_GUIDE.md)                                    | เรียกใช้ OmniRoute เป็นเซิร์ฟเวอร์ headless บน Android                                    | `docs/guides/TERMUX_GUIDE.md`             |
| [คู่มือ PWA](docs/guides/PWA_GUIDE.md)                                          | ติดตั้งแดชบอร์ดเป็น Progressive Web App                                                  | `docs/guides/PWA_GUIDE.md`                |
| [Ollama ในเครื่อง + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)               | OmniRoute ใน Docker โดยให้ Ollama ทำงานบนโฮสต์                                        | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                   | ใช้ Docker Model Runner เป็นผู้ให้บริการในเครื่อง                                           | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [คอนเทนเนอร์สำหรับเข้าสู่ระบบผ่านเบราว์เซอร์](../../../docker/vnc-browser/README.md) | เบราว์เซอร์แบบแยกสำหรับผู้ให้บริการที่ต้องเข้าสู่ระบบผ่านเว็บแบบโต้ตอบ                              | `docker/vnc-browser/README.md`            |
| [โหมดระยะไกล](docs/guides/REMOTE-MODE.md)                                    | ควบคุม OmniRoute ระยะไกลจาก CLI บนแล็ปท็อปของคุณด้วยโทเค็นที่กำหนดขอบเขต                    | `docs/guides/REMOTE-MODE.md`              |
| [คู่มือ Tunnels](docs/ops/TUNNELS_GUIDE.md)                                     | เปิดเผยเซิร์ฟเวอร์ในเครื่องสู่สาธารณะผ่าน tunnel                                             | `docs/ops/TUNNELS_GUIDE.md`               |
| [การกำหนดค่า Redis สำหรับ Production](docs/ops/REDIS_PRODUCTION_CONFIG.md)     | Redis เสริมสำหรับแคช, affinity และการตั้งค่าหลายอินสแตนซ์                                  | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [คู่มือฐานข้อมูล](docs/ops/DATABASE_GUIDE.md)                                     | สคีมา, การย้ายข้อมูล และการดำเนินการกับฐานข้อมูล                                            | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                                 | วิธีแก้ไขไดรเวอร์ SQLite เมื่อเริ่มต้นทำงาน                                                  | `docs/ops/SQLITE_RUNTIME.md`              |
| [ตัวแปรสภาพแวดล้อม](docs/reference/ENVIRONMENT.md)                             | ตัวแปร `.env` ทุกตัวและค่าเริ่มต้น                                                         | `docs/reference/ENVIRONMENT.md`           |
| [แฟล็กฟีเจอร์](docs/reference/FEATURE_FLAGS.md)                                 | ตัวสลับขณะทำงานและวิธีเปลี่ยนค่า                                                           | `docs/reference/FEATURE_FLAGS.md`         |
| [การตรวจสอบสิทธิ์การจัดการ](docs/guides/MANAGEMENT-AUTH.md)                      | กลุ่มข้อมูลรับรองทั้งสี่ที่สามารถอนุญาตเส้นทางการจัดการ                                           | `docs/guides/MANAGEMENT-AUTH.md`          |
| [คู่มือ i18n](docs/guides/I18N.md)                                              | การรองรับ 67 ภาษา, เวิร์กโฟลว์การแปล และ RTL                                            | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### หากคุณต้องการควบคุมวิธีการกำหนดเส้นทางคำขอ

ชุดผสม, กลยุทธ์, ทางเลือกสำรอง และกลไกความทนทานทั้งสามแบบ หัวข้อ: **การกำหนดเส้นทาง, ชุดผสม และความทนทาน**.

| <img width="2000" height="0" alt=""> เอกสาร                                                   | คำตอบที่ครอบคลุม                                                             | ไฟล์                                             |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------- |
| [เอนจิน Auto-Combo](docs/routing/AUTO-COMBO.md)                                                | ปัจจัยการให้คะแนน กลยุทธ์ ชุดโหมด และการซ่อมแซมตัวเอง                             | `docs/routing/AUTO-COMBO.md`                    |
| [การกำหนดเส้นทางโดยให้ Subscription มาก่อน](docs/routing/SUBSCRIPTION_LADDER.md)                 | เลือกการเชื่อมต่อที่รวมอยู่ในแพ็กเกจก่อนการเชื่อมต่อแบบเสียค่าใช้จ่าย                      | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                          | ปฏิเสธเป้าหมายใด ๆ ที่ไม่สามารถยืนยันได้ว่าไม่มีค่าใช้จ่าย                              | `docs/routing/STRICT_ZERO_COST.md`              |
| [เอนจินการแชร์โควตา](docs/routing/QUOTA_SHARE.md)                                               | แบ่งโควตาตามเวลาของบัญชีที่ใช้ร่วมกันระหว่างคีย์                                     | `docs/routing/QUOTA_SHARE.md`                   |
| [การกำหนดลำดับความสำคัญของการเชื่อมต่อด้วย API-key](../../routing/API_KEY_CONNECTION_PREFERENCE.md) | กำหนดเส้นทางแต่ละโปรเจกต์ไปยังบัญชีหลักของตนเอง พร้อมทางเลือกสำรอง                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [รายการอนุญาต/ปฏิเสธการเปิดเผยโมเดล](docs/routing/MODEL_EXPOSURE_LIST.md)                        | คัดเลือกโมเดลที่ `/v1/models` แสดง                                            | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [ความอัจฉริยะของโมเดล](../../routing/MODEL_INTELLIGENCE.md)                                     | สัญญาณคุณภาพ ELO จากการระดมข้อมูลที่ใช้โดยการกำหนดเส้นทาง                         | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [การกำหนดเส้นทางตามการให้เหตุผล](docs/routing/REASONING_ROUTING.md)                              | กฎสำหรับกำหนดเส้นทางตามความต้องการด้านการให้เหตุผล                              | `docs/routing/REASONING_ROUTING.md`             |
| [การเล่นซ้ำการให้เหตุผล](docs/routing/REASONING_REPLAY.md)                                        | เล่นเนื้อหาการให้เหตุผลซ้ำไปยังผู้ให้บริการที่ต้องการเนื้อหาดังกล่าวในรอบการสนทนาต่อเนื่อง     | `docs/routing/REASONING_REPLAY.md`              |
| [การกำหนดเส้นทางแบบกำหนดแน่นอน](../../routing/DETERMINISTIC_ROUTING.md)                         | กลยุทธ์แบบกำหนดแน่นอนสำหรับทางเข้าแบบโฮสต์ด้วยตนเอง                              | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [ทางเข้า OpenAI แบบโฮสต์ด้วยตนเอง](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)                    | กำหนดเส้นทาง `/v1/chat/completions` ไปยังเซิร์ฟเวอร์ที่เข้ากันได้กับ OpenAI ของคุณเอง | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [รอบการสนทนาว่างที่ถูกต้อง](../../routing/EMPTY_TURNS.md)                                          | วิธีเก็บรักษารอบการสนทนาของผู้ช่วยที่ไม่มีข้อความแสดงผล                               | `docs/routing/EMPTY_TURNS.md`                   |
| [โหมด Chaos](docs/guides/CHAOS-MODE.md)                                                       | ส่งงานหนึ่งงานไปยังผู้ให้บริการหลายรายพร้อมกัน                                      | `docs/guides/CHAOS-MODE.md`                     |
| [งบประมาณการคิด](docs/guides/THINKING_BUDGET.md)                                               | เขียนพารามิเตอร์การคิดและการให้เหตุผลของไคลเอนต์ใหม่ระหว่างทางไปยังผู้ให้บริการ         | `docs/guides/THINKING_BUDGET.md`                |
| [คู่มือความยืดหยุ่น](docs/architecture/RESILIENCE_GUIDE.md)                                         | circuit breaker, คูลดาวน์การเชื่อมต่อ และการล็อกโมเดล                           | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [การกำหนดเส้นทางแบบปรับตัว](docs/architecture/ADAPTIVE_ROUTING.md)                               | เหตุการณ์การกำหนดเส้นทาง ผลตอบรับด้านคุณภาพ และความสามารถในการอธิบาย             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [เลนการรับเข้า](docs/architecture/admission-lanes.md)                                           | ระบบเลนสองระบบ สิ่งที่ควบคุมแต่ละระบบ และตำแหน่งที่รายงาน                          | `docs/architecture/admission-lanes.md`          |
| [นโยบายการกำหนดเส้นทาง](docs/OMNIROUTE_ROUTING_POLICY.md)                                      | ลำดับที่ใช้กฎการจัดสรร สถานะการทำงาน โควตา และเวลาแฝง                          | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [การสลับไปยังผู้ให้บริการสำรอง](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                                | วิธีจัดประเภทความล้มเหลวก่อนตัดสินใจลองใหม่                                       | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [การส่งต่องานจัดสรร](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                                       | การจัดสรรเทียบกับโควตาของผู้ให้บริการ                                            | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### หากคุณต้องการติดตามค่าใช้จ่ายและโควตา

การประมาณค่าใช้จ่าย การติดตามโควตา งบประมาณทีม และข้อมูลระดับใช้งานฟรี หัวข้อ: **การใช้งาน โควตา และค่าใช้จ่าย**

| <img width="2000" height="0" alt=""> เอกสาร                           | คำตอบของเอกสาร                                                | ไฟล์                                        |
| --------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------ |
| [การติดตามต้นทุนและการใช้จ่าย](docs/guides/COST_TRACKING.md)               | วิธีประมาณ บันทึก และรายงานต้นทุนคำขอ                               | `docs/guides/COST_TRACKING.md`             |
| [การใช้งาน โควตา และการใช้จ่าย](docs/guides/USAGE_QUOTA_GUIDE.md)        | การวิเคราะห์การใช้งาน การ์ดโควตา และขีดจำกัดต่อคีย์                    | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [ศูนย์ต้นทุนของทีม](../../guides/TEAM_COST_CENTERS.md)                     | จัดกลุ่มคีย์ภายใต้เจ้าของการเรียกเก็บเงินรายเดียว พร้อมงบประมาณที่ใช้ร่วมกัน   | `docs/guides/TEAM_COST_CENTERS.md`         |
| [เทมเพลตคีย์](../../guides/KEY-TEMPLATES.md)                            | สแนปช็อตการตั้งค่าคีย์ API ที่นำกลับมาใช้ใหม่ได้และไม่มีข้อมูลลับ              | `docs/guides/KEY-TEMPLATES.md`             |
| [การรายงานอินพุตที่แคช](../../ops/CACHED_INPUT_REPORTING.md)              | วิธีแสดงโทเค็นที่อ่านจากแคชในการวิเคราะห์                             | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [เทเลเมทรีโควตา](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                    | เทเลเมทรีโควตาของผู้ให้บริการเทียบกับการทำบัญชี                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [ระดับการใช้งานฟรีและงบประมาณโทเค็นฟรี](docs/reference/FREE_TIERS.md)      | พูล 34 รายการที่มีโควตาเผยแพร่ และแถวแค็ตตาล็อก 369 รายการที่เข้าถึงได้ฟรี | `docs/reference/FREE_TIERS.md`             |
| [การจัดอันดับผู้ให้บริการฟรี](docs/guides/FREE_PROVIDER_RANKINGS.md)          | การจัดอันดับ Arena ELO และความน่าเชื่อถือจากทราฟฟิกจริงสำหรับผู้ให้บริการฟรี | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [การตรวจสอบและความสามารถในการสังเกตการณ์](docs/ops/MONITORING_GUIDE.md) | เอนด์พอยต์สถานะ เมตริก และบันทึก                                   | `docs/ops/MONITORING_GUIDE.md`             |
| [การนำทางการตรวจสอบและต้นทุน](docs/architecture/MONITORING_SECTIONS.md) | โครงสร้างของหน้าการตรวจสอบและต้นทุน                               | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### หากคุณกำลังเชื่อมต่อกับผู้ให้บริการรายใดรายหนึ่ง

แค็ตตาล็อกผู้ให้บริการพร้อมคู่มือสำหรับผู้ให้บริการที่มีการตั้งค่าพิเศษ หัวข้อ: **ผู้ให้บริการ**.

| <img width="2000" height="0" alt=""> เอกสาร                                     | คำตอบของเอกสาร                                                        | ไฟล์                                                |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------- |
| [เอกสารอ้างอิง Provider](docs/reference/PROVIDER_REFERENCE.md)                    | แค็ตตาล็อกที่สร้างขึ้นของ Provider ที่ลงทะเบียนไว้ทั้งหมด                          | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Provider ที่ถูกนำออก](docs/reference/REMOVED_PROVIDERS.md)                        | Provider ที่ถูกนำออกตามคำขอของผู้ดูแล                                       | `docs/reference/REMOVED_PROVIDERS.md`              |
| [รายการ Provider Plugin](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)            | รายการความสามารถของ Provider ที่ปลอดภัยสำหรับ JSON                        | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                           | ให้บริการโมเดล Claude ผ่านบัญชี Claude Code                                | `docs/providers/CLAUDE_CODE.md`                    |
| [โทเค็นการตั้งค่า Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)          | เชื่อมต่อด้วยโทเค็น `claude setup-token`                                   | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                      | คำขอรูปแบบ OpenAI ผ่านเซสชัน claude.ai ที่ผ่านการยืนยันตัวตนแล้ว                | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                            | เชื่อมต่อการทำงานของ Codex Responses ผ่าน ChatGPT Web                     | `docs/providers/CHATGPT_WEB.md`                    |
| [โปรไฟล์ CDP แบบถาวรของ ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | นำโปรไฟล์ Chrome DevTools แบบถาวรกลับมาใช้ซ้ำ                             | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Provider ของ Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)       | สองวิธีในการใช้ OpenAI Codex ผ่าน OmniRoute                               | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                             | Provider Copilot รุ่นทดลองและข้อควรระวังด้านนโยบาย                         | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                         | คำขอรูปแบบ OpenAI ผ่าน Microsoft 365 Copilot                            | `docs/providers/COPILOT-M365.md`                   |
| [คีย์ API และ CLI ของ Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)           | ใช้ Cursor ผ่าน OmniRoute โดยไม่ต้องมีเซสชัน IDE                            | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor ใน Docker](docs/providers/CURSOR-DOCKER.md)                             | การตั้งค่า Provider ของ Cursor เมื่อ OmniRoute ทำงานในคอนเทนเนอร์           | `docs/providers/CURSOR-DOCKER.md`                  |
| [การสร้างรูปภาพด้วย Cursor](docs/providers/CURSOR_IMAGE.md)                        | รูปภาพตามแพ็กเกจ Cursor ที่ `/v1/images/generations`                      | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed ใน Docker](docs/providers/ZED-DOCKER.md)                                   | การนำเข้าบัญชี Zed เมื่อ OmniRoute ทำงานในคอนเทนเนอร์                       | `docs/providers/ZED-DOCKER.md`                     |
| [การเริ่มต้นใช้งาน Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)              | เชื่อมต่อบัญชี Google One AI (Antigravity)                                 | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [การตั้งค่า Kiro](docs/guides/KIRO_SETUP.md)                                       | เพิ่มบัญชี Kiro (ผู้ช่วยเขียนโค้ดที่โฮสต์โดย AWS)                                 | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                    | ตั้งค่ารีเลย์ AgentRouter ที่เข้ากันได้กับ Anthropic                             | `docs/providers/AGENTROUTER.md`                    |
| [ตระกูล Alibaba และ Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)      | วิธีแบ่งตระกูล Provider ของ Alibaba และ Qwen                              | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                             | กำหนดเส้นทางผ่านเอนด์พอยต์ Azure, LMSYS และ Perplexity ของ ChatPlayground | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                   | เกตเวย์ที่โฮสต์ภายนอกและเข้ากันได้กับ OpenAI                                  | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                 | กำหนดเส้นทางแชตผ่านเกตเวย์การสมัครใช้งาน MiniMax ที่มีการจัดการ                | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate และ Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)               | Provider แชตที่เพิ่มจากไดเรกทอรี Free-LLM                                  | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [สื่อ Grok Build OAuth](../../providers/grok-cli-media.md)                        | รูปภาพ วิดีโอ และเสียงพูดผ่านการเชื่อมต่อ Grok Build                           | `docs/providers/grok-cli-media.md`                 |
| [การสร้างรูปภาพด้วย Grok](../../guides/GROK_IMAGES.md)                             | รูปภาพ Grok ที่ `/v1/images/generations`                                 | `docs/guides/GROK_IMAGES.md`                       |
| [อินพุตรูปภาพ ZCode](../../ops/ZCODE_IMAGES.md)                                    | บล็อกรูปภาพแบบเนทีฟสำหรับตัวดำเนินการ ZCode                                 | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                              | เรียกใช้ Claude Code runtime จริงผ่าน Anthropic endpoint ของ OmniRoute    | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](../../integrations/FAL_NATIVE.md)                             | API โมเดลมัลติโมดัลของ fal ที่เลือกเปิดใช้ได้                                  | `docs/integrations/FAL_NATIVE.md`                  |
| [Custom JSON API nodes](docs/guides/CUSTOM_JSON_API.md)                         | เชื่อมต่อ JSON endpoint ที่ไม่ได้ใช้รูปแบบ OpenAI                              | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import providers from CSV or JSON](docs/providers/CSV-IMPORT.md)               | สร้างการเชื่อมต่อ API key หลายรายการจากไฟล์เดียว                            | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync extension](../../guides/SESSION-SYNC-EXTENSION.md)        | ทำให้เซสชันของผู้ให้บริการเว็บซิงค์กัน                                          | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync extension source](../../../contrib/session-sync/README.md)        | ส่วนขยาย Chrome และ loopback bridge ที่ซิงค์คุกกี้เซสชัน                       | `contrib/session-sync/README.md`                   |
| [Validate a custom model](../../guides/MODEL-VALIDATION.md)                     | เรียกใช้ `omniroute models test-add` ก่อนเพิ่มโมเดล                        | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### หากคุณต้องการประหยัดโทเค็นหรือเพิ่มบริบท

เอนจินบีบอัดพรอมต์ แหล่งบริบท และหน่วยความจำถาวร หัวข้อ: **การบีบอัด บริบท และหน่วยความจำ**.

| <img width="2000" height="0" alt=""> เอกสาร                                  | ตอบคำถามเกี่ยวกับ                                      | ไฟล์                                              |
| ---------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------ |
| [Compression Guide](docs/compression/COMPRESSION_GUIDE.md)                   | โหมด ทริกเกอร์ และไปป์ไลน์การบีบอัดเชิงรุก                  | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Compression Engines](docs/compression/COMPRESSION_ENGINES.md)               | สัญญาของเอนจิน ไปป์ไลน์แบบซ้อน และพื้นผิว dashboard/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Compression](docs/compression/RTK_COMPRESSION.md)                       | การบีบอัดเอาต์พุตคำสั่ง ตัวกรอง และการกู้คืนเอาต์พุตดิบ          | `docs/compression/RTK_COMPRESSION.md`            |
| [Compression Rules Format](docs/compression/COMPRESSION_RULES_FORMAT.md)     | สคีมากฎแพ็ก JSON สำหรับ Caveman และ RTK                | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Compression Language Packs](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | การตรวจจับภาษาและการเขียนกฎแพ็กของ Caveman             | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Extending Compression](docs/compression/EXTENDING_COMPRESSION.md)           | เพิ่มเอนจินหรือขั้นตอนของคุณเองลงในไปป์ไลน์                  | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegated Context Editing](docs/compression/CONTEXT_EDITING.md)             | การจัดการบริบทเฉพาะ Claude ที่มอบหมายให้ Anthropic       | `docs/compression/CONTEXT_EDITING.md`            |
| [Memory](docs/frameworks/MEMORY.md)                                          | หน่วยความจำการสนทนาแบบถาวรด้วย FTS5 และเวกเตอร์        | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus context](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)              | เปิดเผยไดเรกทอรีไฟล์ข้อความที่ได้รับอนุมัติหนึ่งรายการเป็นบริบท    | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion context](docs/frameworks/NOTION_CONTEXT.md)                          | ใช้พื้นที่ทำงาน Notion เป็นแหล่งบริบท                       | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian context](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | ใช้ vault ของ Obsidian เป็นแหล่งบริบท                   | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### หากคุณใช้เครื่องมือเขียนโค้ดหรือ CLI ของ omniroute

กำหนดค่า CLI สำหรับการเขียนโค้ดและเอดิเตอร์ รวมถึงใช้คำสั่ง `omniroute` หัวข้อ: **เครื่องมือ CLI และเอเจนต์เขียนโค้ด**.

| <img width="2000" height="0" alt=""> เอกสาร                                   | คำตอบที่ให้                                                      | ไฟล์                                           |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------- |
| [การผสานรวม CLI](docs/guides/CLI-INTEGRATIONS.md)                             | `setup-*`, `configure` และ `run` สำหรับเครื่องมือที่รองรับแต่ละรายการ | `docs/guides/CLI-INTEGRATIONS.md`             |
| [ข้อมูลอ้างอิงเครื่องมือ CLI](docs/reference/CLI-TOOLS.md)                           | หมายเหตุการตั้งค่าสำหรับ CLI และเอดิเตอร์เขียนโค้ดแต่ละรายการ           | `docs/reference/CLI-TOOLS.md`                 |
| [การกำหนดค่า Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)            | ชี้ Claude Code ไปยัง OmniRoute ในเครื่องหรือระยะไกล                | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [การกำหนดค่า Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)                | ใช้ Codex CLI โดยมี OmniRoute เป็นแบ็กเอนด์                        | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [การผสานรวม OpenCode](docs/frameworks/OPENCODE.md)                            | วิธีที่ OpenCode อ่านแค็ตตาล็อกของ OmniRoute                         | `docs/frameworks/OPENCODE.md`                 |
| [ปลั๊กอิน OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                        | ติดตั้งและกำหนดค่า `@omniroute/opencode-plugin-v2`                | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [แพ็กเกจ opencode-plugin-v2](../../../@omniroute/opencode-plugin-v2/README.md) | README ของแพ็กเกจสำหรับปลั๊กอิน OpenCode v2                        | `@omniroute/opencode-plugin-v2/README.md`     |
| [แพ็กเกจ opencode-plugin](../../../@omniroute/opencode-plugin/README.md)       | README ของแพ็กเกจสำหรับปลั๊กอิน OpenCode v1                        | `@omniroute/opencode-plugin/README.md`        |
| [แพ็กเกจ opencode-provider](../../../@omniroute/opencode-provider/README.md)   | ตัวสร้างการกำหนดค่าแบบเดิมสำหรับ OpenCode                          | `@omniroute/opencode-provider/README.md`      |
| [ข้อมูลระบุตัวตนเซสชัน OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md)     | วิธีคงรหัสการสนทนาของ OpenCode ไว้ระหว่างแต่ละรอบ                   | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | โมเดล OmniRoute ในตัวเลือก Copilot Chat แบบเนทีฟของ VS Code      | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                | แดชบอร์ดคู่หูสำหรับ CLI ที่ใช้คัดลอกเท่านั้น                              | `docs/guides/CLI-COMPANION.md`                |
| [แค็ตตาล็อกโมเดล CLI](../../guides/CLI-MANUAL-MODELS.md)                        | อ่านแค็ตตาล็อกและจัดการข้อมูลเมตาของโมเดลด้วยตนเองจาก CLI            | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [สัญญาการเปิดใช้งาน CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)                    | แม니เฟสต์ที่ใช้ร่วมกันสำหรับรหัส CLI การเปิดใช้งาน และการกำหนดค่า        | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [การทดสอบ smoke ของ CLI](../../guides/CLI-SMOKE-TESTS.md)                     | ฮาร์เนสแบบแยกส่วนสำหรับ CLI เขียนโค้ดที่ติดตั้งไว้                       | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [การแสดงตัวอย่างการกำหนดค่า CLI](../../security/CLI-CONFIGURATION.md)            | วิธีอนุญาตการแสดงตัวอย่างและการเขียนการกำหนดค่า                      | `docs/security/CLI-CONFIGURATION.md`          |
| [โทเค็น machine-ID ของ CLI](docs/security/CLI_TOKEN.md)                        | วิธีที่คำสั่ง CLI ใช้ยืนยันตัวตนกับ API การจัดการภายในเครื่อง               | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### หากคุณกำลังสร้างบน API

HTTP API, OpenAPI, MCP, A2A, ACP และเอเจนต์บนคลาวด์ หัวข้อ: **API และโพรโทคอลเอเจนต์**.

| <img width="2000" height="0" alt=""> เอกสาร                     | คำตอบ                                                         | ไฟล์                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------ |
| [เอกสารอ้างอิง API](docs/reference/API_REFERENCE.md)              | อินเทอร์เฟซ `/v1` สาธารณะและเอนด์พอยต์การจัดการที่ใช้งานบ่อยที่สุด        | `docs/reference/API_REFERENCE.md`          |
| [ข้อกำหนด OpenAPI](../../openapi.yaml)                           | ข้อกำหนด OpenAPI 3.1 ที่อ่านได้โดยเครื่อง                            | `docs/openapi.yaml`                        |
| [ความเข้ากันได้กับ OpenAI](../../reference/OPENAI_COMPATIBILITY.md) | API ไคลเอ็นต์รูปแบบ OpenAI ที่ `/v1`                               | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [คู่มือปฏิบัติการ Embeddings](docs/reference/EMBEDDINGS.md)           | บันทึกสำหรับผู้ดูแลระบบเกี่ยวกับ `POST /v1/embeddings`                 | `docs/reference/EMBEDDINGS.md`             |
| [ตัวอย่างโค้ดเริ่มต้นใช้งาน](../../../examples/quickstart/README.md)   | สคริปต์ Python, Node.js, PHP และ cURL ที่คัดลอกและวางเพื่อใช้งานได้ทันที | `examples/quickstart/README.md`            |
| [กลยุทธ์แบ็กเอนด์รีเลย์](docs/reference/RELAY_BACKEND_STRATEGY.md)    | โหมดรีเลย์สามรูปแบบสำหรับ `/api/v1/relay/chat/completions`        | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [การแก้ไขปัญหารีเลย์](docs/reference/RELAY_TROUBLESHOOTING.md)      | ปัญหารีเลย์ของ Vercel, Deno และ Cloudflare                       | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [คู่มือ MCP Server](docs/frameworks/MCP-SERVER.md)                 | การติดตั้ง ทรานสปอร์ต และข้อมูลอ้างอิงเครื่องมือ 129 รายการ              | `docs/frameworks/MCP-SERVER.md`            |
| [README เซิร์ฟเวอร์ MCP](../../../open-sse/mcp-server/README.md)   | เครื่องมือ MCP, การกำหนดค่า IDE, ไคลเอ็นต์ Python/TS/Go             | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)          | การผสานรวมเซิร์ฟเวอร์ MCP สำหรับแปลงเอกสารเป็น Markdown            | `docs/integrations/MARKITDOWN_MCP.md`      |
| [ดัชนีการผสานรวม](../../integrations/README.md)                   | บริการและเครื่องมือภายนอกที่ผสานรวมกับ OmniRoute                     | `docs/integrations/README.md`              |
| [คู่มือ A2A Server](docs/frameworks/A2A-SERVER.md)                 | การ์ดเอเจนต์ งาน ทักษะ และการสตรีม                                | `docs/frameworks/A2A-SERVER.md`            |
| [README ของ A2A Server](../../../src/lib/a2a/README.md)         | โปรโตคอล JSON-RPC 2.0 ทักษะ และการจัดการงาน                     | `src/lib/a2a/README.md`                    |
| [คู่มือโปรโตคอลเอเจนต์](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)   | ควรใช้ A2A, ACP หรือเอเจนต์บนคลาวด์เมื่อใด                          | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                   | รีจิสทรี Agent Client Protocol และตัวเปิดใช้ CLI                    | `docs/frameworks/ACP.md`                   |
| [เอเจนต์บนคลาวด์](docs/frameworks/CLOUD_AGENT.md)                 | ประสานการทำงานของ Codex Cloud, Cursor, Devin และ Jules        | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                   | เปลี่ยนเส้นทางทราฟฟิก HTTPS ของเอเจนต์ IDE ผ่าน OmniRoute           | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### หากคุณต้องการขยาย OmniRoute หรือตรวจสอบทราฟฟิกของระบบ

ปลั๊กอิน ทักษะ บริการแบบฝัง เว็บฮุก การส่งออก และสตูดิโอ หัวข้อ: **ขยายและสังเกตการณ์**.

| <img width="2000" height="0" alt=""> เอกสาร                          | ตอบคำถามเกี่ยวกับอะไร                                            | ไฟล์                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------- |
| [ตลาดปลั๊กอิน](docs/frameworks/PLUGIN_MARKETPLACE.md)                   | ปลั๊กอินเซิร์ฟเวอร์แบบครบในตัวและวิธีติดตั้ง                              | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [ระบบปลั๊กอิน CLI](docs/frameworks/PLUGINS.md)                          | ขยาย CLI `omniroute` ด้วยปลั๊กอิน `omniroute-cmd-*`               | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                          | ข้อมูลอ้างอิง API ของปลั๊กอิน                                        | `docs/frameworks/PLUGIN_SDK.md`          |
| [ตัวอย่างปลั๊กอิน Langfuse](../../../examples/plugins/langfuse/README.md) | ส่ง trace ของ Langfuse สำหรับ completion ที่ผ่านการ route ทุกรายการ | `examples/plugins/langfuse/README.md`    |
| [เฟรมเวิร์ก Skills](docs/frameworks/SKILLS.md)                         | ความสามารถที่นำกลับมาใช้ซ้ำได้สำหรับโมเดลและผู้ปฏิบัติงาน                 | `docs/frameworks/SKILLS.md`              |
| [แค็ตตาล็อก Agent Skills](docs/frameworks/AGENT-SKILLS.md)             | ไฟล์ SKILL.md ที่สอน agent ให้ใช้ OmniRoute                        | `docs/frameworks/AGENT-SKILLS.md`        |
| [บริการแบบฝัง](docs/frameworks/EMBEDDED-SERVICES.md)                   | เครื่องมือ sidecar ที่ OmniRoute ติดตั้งและควบคุมดูแล                   | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [แบ็กเอนด์ของเราเตอร์](docs/architecture/ROUTER_BACKENDS.md)            | ข้อกำหนดสำหรับแบ็กเอนด์ native, Bifrost, CLIProxy และอื่น ๆ         | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                              | HTTP webhooks บนอีเวนต์ของแพลตฟอร์ม                              | `docs/frameworks/WEBHOOKS.md`            |
| [การส่งออก Log](docs/frameworks/LOG-EXPORT.md)                        | การส่งออก log การเรียกใช้งานอย่างต่อเนื่องไปยังคลังวิเคราะห์             | `docs/frameworks/LOG-EXPORT.md`          |
| [การประเมิน](docs/frameworks/EVALS.md)                                | การทำ benchmark routing และคุณภาพโมเดล                         | `docs/frameworks/EVALS.md`               |
| [Traffic Inspector](docs/frameworks/TRAFFIC_INSPECTOR.md)            | เครื่องมือดีบักทราฟฟิก HTTPS ที่เข้าใจ LLM                             | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)            | Playground ของแดชบอร์ด                                         | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)        | ผู้ให้บริการค้นหาและดึงข้อมูลเว็บในสตูดิโอเดียว                           | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                    | โอเวอร์เลย์แค็ตตาล็อกโมเดลฟรีที่ลงนามและเปิดใช้โดยสมัครใจ               | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                      | XP, streak และลีดเดอร์บอร์ดภายในเครื่อง                            | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### หากคุณ route ทราฟฟิก upstream ผ่านพร็อกซี

พร็อกซีขาออก, พูลพร็อกซี และการควบคุม egress หัวข้อ: **พร็อกซีและเครือข่าย**

| <img width="2000" height="0" alt=""> เอกสาร                         | ตอบคำถามเกี่ยวกับอะไร                                | ไฟล์                                  |
| ------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------ |
| [คู่มือพร็อกซี](docs/ops/PROXY_GUIDE.md)                                 | พร็อกซี HTTP, HTTPS และ SOCKS5 สำหรับทราฟฟิก upstream | `docs/ops/PROXY_GUIDE.md`            |
| [การนำเข้าพร็อกซีจำนวนมากแบบระบุชื่อ](../../ops/PROXY_BULK_IMPORT.md)     | วางพร็อกซีที่ระบุชื่อจำนวนมากพร้อมกัน                      | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [ทราฟฟิก payload ผ่านพร็อกซี](../../ops/PROXY_PAYLOAD_TRAFFIC.md)       | ตัวนับ payload อัปโหลดและดาวน์โหลดแยกตามพร็อกซี         | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [การกำหนดค่า proxy-core ในเครื่อง](../../routing/PROXY_CORE_CONFIG.md) | สร้างการกำหนดค่า core ในเครื่องจาก subscription       | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Free Proxies API](docs/reference/FREE_PROXIES_API.md)              | พูลพร็อกซีฟรีที่คัดสรรแล้วและ API ของพูลดังกล่าว             | `docs/reference/FREE_PROXIES_API.md` |
| [นโยบายตระกูล IP สำหรับ Egress](docs/security/EGRESS_POLICY.md)       | บังคับใช้ IPv4 หรือ IPv6 แยกตามพร็อกซี                  | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### หากคุณกำลังตรวจสอบความปลอดภัย

การยืนยันตัวตน, guardrails, การเสริมความแข็งแกร่ง และห่วงโซ่อุปทาน หัวข้อ: **ความปลอดภัยและการปฏิบัติตามข้อกำหนด**.

| <img width="2000" height="0" alt=""> เอกสาร                                  | คำตอบที่ได้รับ                                                             | ไฟล์                                       |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------- |
| [นโยบายความปลอดภัย](SECURITY.md)                                              | การรายงานช่องโหว่และเวอร์ชันที่รองรับ                                         | `SECURITY.md`                             |
| [มาตรการป้องกัน](docs/security/GUARDRAILS.md)                                  | มาตรการป้องกัน PII, prompt-injection และ modality                        | `docs/security/GUARDRAILS.md`             |
| [แนวทางการตรวจสอบสิทธิ์ของ Inference](../../security/INFERENCE_AUTH_POSTURE.md) | วิธีควบคุมการเข้าถึง `/v1/models` และปลายทาง inference                      | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [คู่มือ Authorization](docs/architecture/AUTHZ_GUIDE.md)                        | pipeline ของ authorization ที่ตระหนักถึง route และปิดการทำงานเมื่อเกิดข้อผิดพลาด | `docs/architecture/AUTHZ_GUIDE.md`        |
| [ระดับการป้องกัน Route](docs/security/ROUTE_GUARD_TIERS.md)                     | ระดับการป้องกันสามระดับสำหรับ route การจัดการ                                | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                                  | โทเค็น Microsoft Entra ID สำหรับ client API                              | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                | origin ของเบราว์เซอร์ใดบ้างที่สามารถอ่าน response ได้                         | `docs/security/CORS.md`                   |
| [การปฏิบัติตามข้อกำหนดและการตรวจสอบ](docs/security/COMPLIANCE.md)                | บันทึกการตรวจสอบสำหรับการดำเนินการด้านการดูแลระบบและผู้ให้บริการ                 | `docs/security/COMPLIANCE.md`             |
| [คู่มือ Stealth](docs/security/STEALTH_GUIDE.md)                                | การจัดการลายนิ้วมือของ TLS และ header                                      | `docs/security/STEALTH_GUIDE.md`          |
| [ถอดรหัส MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)                   | การดักจับแบบโปร่งใสสำหรับ CLI ที่ไม่สนใจการตั้งค่า proxy                         | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [การตรวจจับการแบน](docs/security/BAN_DETECTION.md)                            | ตรวจจับการแบนบัญชีจากข้อผิดพลาดของ upstream                                 | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                          | ตัวกรองเนื้อหาที่อิงตามคีย์เวิร์ดบน upstream ของ agentrouter                     | `docs/security/AGENTROUTER_WAF.md`        |
| [การทำให้ข้อผิดพลาดปลอดข้อมูลสำคัญ](docs/security/ERROR_SANITIZATION.md)           | ป้องกันไม่ให้ stack trace ปรากฏใน response                                 | `docs/security/ERROR_SANITIZATION.md`     |
| [ข้อมูลรับรองสาธารณะ](docs/security/PUBLIC_CREDS.md)                            | วิธีฝังค่า OAuth สาธารณะของ upstream                                       | `docs/security/PUBLIC_CREDS.md`           |
| [ห่วงโซ่อุปทาน](docs/security/SUPPLY_CHAIN.md)                                  | การตรวจสอบแหล่งที่มาและความสมบูรณ์สำหรับ npm และ Docker                      | `docs/security/SUPPLY_CHAIN.md`           |
| [ผลการตรวจสอบจาก Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)           | การรับรองจากผู้ดูแลโครงการสำหรับผลการตรวจสอบห่วงโซ่อุปทาน                      | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [เกณฑ์พื้นฐานความปลอดภัย LTS](../../security/LTS_SECURITY_BASELINE.md)           | การเตรียมความปลอดภัยสำหรับสาย LTS v3.9.x                                  | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### หากคุณต้องการทำความเข้าใจโค้ด

วิธีประกอบระบบและวิธีแก้ไขระบบ หัวข้อ: **สถาปัตยกรรมและส่วนประกอบภายใน**

| <img width="2000" height="0" alt=""> เอกสาร                                 | คำตอบที่ได้รับ                                          | ไฟล์                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| [สถาปัตยกรรม](docs/architecture/ARCHITECTURE.md)                             | สถาปัตยกรรมระบบ การไหลของข้อมูล และส่วนประกอบภายใน      | `docs/architecture/ARCHITECTURE.md`                 |
| [เอกสารประกอบโค้ด](docs/architecture/CODEBASE_DOCUMENTATION.md)              | คำอธิบายสิ่งที่มีอยู่ใน repository                          | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [แผนผัง Repository](docs/architecture/REPOSITORY_MAP.md)                     | ตำแหน่งที่แต่ละส่วนของโค้ดอยู่                              | `docs/architecture/REPOSITORY_MAP.md`               |
| [สถาปัตยกรรม open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)             | workspace ของเอนจินสตรีมมิง                            | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [สถานการณ์การแก้ไข](../../architecture/MODIFICATION_SCENARIOS.md)             | สูตรแบบทีละขั้นตอนสำหรับการเปลี่ยนแปลงทั่วไป                 | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [ระบบการออกแบบ](docs/architecture/DESIGN_SYSTEM.md)                         | อัตลักษณ์ด้านภาพและชุด UI ที่ vendored                     | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR ขอบเขต Persistence](docs/architecture/persistence-backend-boundary.md) | Persistence ที่สามารถเสียบเปลี่ยนได้เบื้องหลัง `src/lib/db/` | `docs/architecture/persistence-backend-boundary.md` |
| [การตัดสินใจเกี่ยวกับ Cluster](docs/architecture/cluster-decisions.md)           | ข้อเสนอสำหรับโปรไฟล์ sidecar ที่เป็นตัวเลือก                | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute เทียบกับทางเลือกอื่น](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)   | การเปรียบเทียบฟีเจอร์กับ router แบบโอเพนซอร์สอื่น ๆ         | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [ไดอะแกรม](../../diagrams/README.md)                                        | แหล่งที่มาของ Mermaid และ SVG ที่ส่งออก                   | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### หากคุณต้องการมีส่วนร่วม

วิธีนำงานเข้าสู่โครงการและวิธีจัดทำรีลีส หัวข้อ: **การมีส่วนร่วม คุณภาพ และรีลีส**

| <img width="2000" height="0" alt=""> เอกสาร                          | คำตอบที่เอกสารนี้มีให้                                        | ไฟล์                                              |
| -------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------ |
| [การมีส่วนร่วม](CONTRIBUTING.md)                                        | การตั้งค่าสภาพแวดล้อมการพัฒนาและแนวทาง                       | `CONTRIBUTING.md`                                |
| [จรรยาบรรณ](CODE_OF_CONDUCT.md)                                      | Contributor Covenant                                    | `CODE_OF_CONDUCT.md`                             |
| [บันทึกการเปลี่ยนแปลง](CHANGELOG.md)                                     | ประวัติการเผยแพร่แยกตามเวอร์ชัน                              | `CHANGELOG.md`                                   |
| [แผนงาน](../../../ROADMAP.md)                                        | เป้าหมายสำคัญที่วางแผนไว้จนถึง v3.9.0 LTS และหลังจากนั้น         | `ROADMAP.md`                                     |
| [สภาพแวดล้อมสำหรับนักพัฒนา](docs/DEVELOPER-ENVIRONMENT.md)               | ลักษณะการทำงานของ `.env` ในเครื่องและข้อมูลลับระหว่างการพัฒนา   | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [เส้นทางมาตรฐานสำหรับการมีส่วนร่วม](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) | วงจรการพัฒนาที่เล็กที่สุดและเชื่อถือได้สำหรับ PR                    | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [โมเดลสาขาและการเผยแพร่](docs/ops/BRANCHING_MODEL.md)                 | PR ควรกำหนดเป้าหมายไปที่ใด และ `main` กับแท็กมีความหมายอย่างไร | `docs/ops/BRANCHING_MODEL.md`                    |
| [การแยก Worktree](../../ops/WORKTREE_ISOLATION.md)                   | หนึ่ง Worktree และหนึ่งสาขาต่องาน                            | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [กฎที่ต้องปฏิบัติตาม](../../ops/HARD_RULES_DETAIL.md)                      | เนื้อหาโดยละเอียดและเหตุผลของกฎที่ต้องปฏิบัติตามของโครงการ        | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [การป้องกันสาขา main](docs/ops/BRANCH_PROTECTION_MAIN.md)              | การตั้งค่าการป้องกันที่จำเป็น                                   | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                | คิวการผสานรวมของโครงการเอง                               | `docs/ops/OMNI_QUEUE.md`                         |
| [คู่มือปฏิบัติการ Merge train](docs/ops/MERGE_TRAIN.md)                    | คิวการผสานรวมและขั้นตอน Merge train ด้วยตนเอง               | `docs/ops/MERGE_TRAIN.md`                        |
| [คิวการผสานรวม Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)           | กฎคิวแบบเลือกเข้าร่วมสำหรับการผสานรวมที่จัดองค์ประกอบไว้ล่วงหน้า    | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Quality Gates](docs/architecture/QUALITY_GATES.md)                  | Quality gate ทุกตัวของ CI                                 | `docs/architecture/QUALITY_GATES.md`             |
| [คู่มือปฏิบัติการ Quality gate](docs/ops/QUALITY_GATE_PLAYBOOK.md)         | คู่มือการประเมินและจำลองระบบ gate                           | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [สัญญาหลักฐานคุณภาพ](../../architecture/QUALITY_EVIDENCE_CONTRACT.md)   | รูปแบบแบบมีเวอร์ชันของรายงานการยอมรับการเผยแพร่               | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [แผนความครอบคลุม](docs/ops/COVERAGE_PLAN.md)                          | กลยุทธ์ความครอบคลุมของการทดสอบ                             | `docs/ops/COVERAGE_PLAN.md`                      |
| [คำเตือนระหว่างการบิลด์](../../ops/BUILD_WARNINGS.md)                    | คำเตือนระหว่างการบิลด์ที่คาดว่าจะพบและการแก้ไขปัญหา Bun          | `docs/ops/BUILD_WARNINGS.md`                     |
| [รายการตรวจสอบการเผยแพร่](docs/ops/RELEASE_CHECKLIST.md)              | ขั้นตอนการตรวจสอบก่อนการเผยแพร่                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                           | รักษาคิวและสาขาการเผยแพร่ให้เป็นสีเขียว                        | `docs/ops/RELEASE_GREEN.md`                      |
| [กลยุทธ์การเผยแพร่](../../ops/RELEASE_STRATEGY.md)                      | สาย LTS, ช่องทาง และป้ายกำกับ                              | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                      | รายการตรวจสอบการตัดสินใจของผู้ดูแลโครงการเมื่อสิ้นสุด v3.8.59     | `docs/ops/LTS_GO_NO_GO.md`                       |
| [ค่าพื้นฐานด้านประสิทธิภาพ](../../ops/PERF_BASELINE.md)                    | ค่าพื้นฐานด้านประสิทธิภาพที่ทำซ้ำได้สำหรับสาย LTS                  | `docs/ops/PERF_BASELINE.md`                      |
| [ชุดทดสอบ Homologation](docs/ops/HOMOLOGATION.md)                     | การตรวจสอบ E2E ในสภาพแวดล้อมจริง                          | `docs/ops/HOMOLOGATION.md`                       |
| [การดำเนินงาน Runner box](docs/ops/RUNNER_BOX.md)                     | การดำเนินงานของ CI runner ที่โฮสต์เอง                       | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### หากคุณกำลังมองหาบันทึกเกี่ยวกับแอสเซ็ต

บันทึกเกี่ยวกับแอสเซ็ตรูปภาพที่เก็บไว้ใน `docs/` หัวข้อ: **บันทึกการทำงาน**.

| เอกสาร                                  | <img width="2000" height="0" alt=""> คำตอบที่เอกสารนี้มีให้ | ไฟล์                           |
| --------------------------------------- | ----------------------------------------------------- | ----------------------------- |
| [ไอคอนธง](../../assets/flags/README.md) | ธงประเทศที่ตัวเลือกภาษานำไปใช้                             | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# ผู้มีส่วนร่วมชั้นนำ

> OmniRoute เกิดขึ้นจากชุมชนโอเพนซอร์สที่เปี่ยมด้วยความมุ่งมั่น บุคคลเหล่านี้ได้สร้างผลงานอันยอดเยี่ยมที่ส่งผลโดยตรงต่อคุณภาพ ความเสถียร และการเข้าถึงของโครงการ **ขอขอบคุณ**.

<a id="external-contributors-by-merged-pull-requests"></a>

### ผู้มีส่วนร่วมภายนอกตาม pull request ที่ merge แล้ว

<table>
  <tr><th align="center">อันดับ</th><th align="left">ผู้มีส่วนร่วม</th><th align="center">PR ที่ merge แล้ว</th><th align="right">~บรรทัดที่เปลี่ยนแปลง</th></tr>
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

<sub>สำรวจข้อมูลเมื่อ 2026-11-16 15:55:12 UTC บน <code>release/v3.8.54</code> และตรวจสอบซ้ำสำหรับการ merge ในภายหลังเมื่อ 2026-11-17 00:12 UTC การสำรวจข้อมูล GitHub GraphQL แบบแบ่งหน้าแสดง PR ที่ merge แล้ว 10,685 รายการ ได้แก่ 4,399 รายการโดยเจ้าของ repository, 249 รายการโดย Dependabot, 6 รายการโดยบอต/แอปอื่น ๆ และ <b>PR ภายนอก 6,031 รายการจากผู้มีส่วนร่วมที่แตกต่างกัน 922 ราย</b> “บรรทัดที่เปลี่ยนแปลง” คือผลรวม additions + deletions จาก GitHub ซึ่งอ่านข้อมูลเมื่อ 2026-11-17 สำหรับ PR ทุกรายการที่นับในตารางนี้ และรวมไฟล์ที่สร้างขึ้น, lockfiles, แค็ตตาล็อก, คำแปล และเอกสารต่าง ๆ โดยเป็นปริมาณการเปลี่ยนแปลง ไม่ใช่ LOC ที่ผู้เขียนสร้างขึ้น 46 จาก PR จำนวน 2,716 รายการในตารางนี้รายงาน diff จาก GitHub ที่มีขนาดเกิน 500,000 บรรทัด (เช่น #13399 ซึ่งเป็นการเพิ่ม provider รายการเดียว แต่แสดงไฟล์ที่เปลี่ยนแปลง 2,347 ไฟล์) ส่งผลให้ยอดรวมหลายรายการด้านบนสูงเกินจริง รายการที่เสมอกันจะจัดอันดับร่วมกัน</sub>

<a id="github-attributed-commits"></a>

### คอมมิตที่ระบุแหล่งที่มาโดย GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 คอมมิตที่ระบุแหล่งที่มาโดย GitHub</sub>
    </td>
  </tr>
</table>

<sub>ตรวจสอบอีกครั้งเมื่อ 2026-11-17 00:12:50 UTC: คอมมิตที่ระบุแหล่งที่มาโดย GitHub ซึ่งรายงานโดย Contributors API ของ repository สำหรับสาขาเริ่มต้น <code>release/v3.8.54</code> API ส่งคืนข้อมูลระบุตัวตน 944 รายการ (ผู้ใช้ 430 ราย, บอต 2 ราย และไม่ระบุชื่อ 512 รายการ) ตารางนี้ไม่รวมผู้ดูแล บอต และข้อมูลระบุตัวตนที่ไม่ระบุชื่อ และยังคงรายการที่มีอันดับเท่ากันไว้ ตารางนี้แตกต่างจากทั้งการจัดอันดับ PR ที่ผสานแล้วด้านบนและการสำรวจข้อมูลเมทาดาทาของ Git ด้านล่าง</sub>

> 🙏 ฟีเจอร์ การแก้ไขบั๊ก และการปรับปรุงโครงสร้างพื้นฐานของผู้มีส่วนร่วมเหล่านี้คือ **ส่วนสำคัญ** ที่ทำให้ OmniRoute มีความน่าเชื่อถือและเต็มไปด้วยฟีเจอร์ คำขอแบบ pull request ทุกคำขอ กรณีทดสอบทุกกรณี และไฟล์การแปล i18n ทุกไฟล์ล้วนมีความสำคัญ โอเพนซอร์สสร้างขึ้นโดยผู้คนเช่นพวกเขา

</div>

---

<br/>

<a id="sponsors"></a>

## ผู้สนับสนุน

<div align="center">

ขอขอบคุณจากใจแด่ผู้ที่ออกทุนให้ OmniRoute จากเงินส่วนตัวของตนเอง — ทุกการสนับสนุนช่วยให้โครงการยังคงฟรี เป็นอิสระ และเดินหน้าต่อไปได้

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนรายเดือนที่ยังสนับสนุนอยู่</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนรายเดือนที่ยังสนับสนุนอยู่</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวที่ยังสนับสนุนอยู่</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวที่ยังสนับสนุนอยู่</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนรายเดือนในอดีต</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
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
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 ผู้สนับสนุนครั้งเดียวในอดีต</sub>
    </td>
  </tr>
</table>

<sub>… และผู้สนับสนุนรายอื่น ๆ ที่ต้องการเก็บข้อมูลเป็นส่วนตัว 💛</sub>

<sub>ตรวจสอบผู้สนับสนุน GitHub Sponsors แบบสาธารณะอีกครั้งเมื่อ 2026-11-17 ผ่าน GitHub Sponsors GraphQL API: มีการสนับสนุนแบบสาธารณะ 13 ราย (ที่ยังสนับสนุนอยู่ 4 ราย และในอดีต 9 ราย) จากทั้งหมด 17 ราย สถานะ <code>isActive</code> ของ GitHub เป็นตัวกำหนดป้ายกำกับผู้สนับสนุนที่ยังสนับสนุนอยู่ด้านบน ผู้สนับสนุนแบบครั้งเดียวที่เคยสนับสนุนและเปิดเผยต่อสาธารณะยังคงได้รับการขอบคุณ ส่วนผู้สนับสนุนแบบส่วนตัวยังคงไม่เปิดเผยตัวตน การบริจาคผ่าน Ko-fi, Buy Me a Coffee, Liberapay, PIX และคริปโตจะไม่แสดงในรายการ เนื่องจากไม่มีระเบียนผู้สนับสนุนแบบสาธารณะ</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 มาเป็นผู้สนับสนุน →</a></b> — ทุกดอลลาร์ช่วยให้ OmniRoute ยังคงฟรีและเป็นอิสระ

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## ผู้มีส่วนร่วมกว่า 1,200 คน

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>ตรวจสอบเมื่อ 2026-11-17 ที่คอมมิต <code>a9539085bd</code> ของ <code>release/v3.8.54</code> (13,520 คอมมิต, ประวัติทั้งหมด): <b>อัตลักษณ์ Git ของมนุษย์ที่ปรับให้เป็นมาตรฐานแล้ว 1,317 รายการ</b> — 943 รายการปรากฏเป็นผู้เขียนคอมมิต (รวมผู้ดูแลโครงการ) และ 374 รายการปรากฏเฉพาะใน trailer <code>Co-authored-by</code> อย่างชัดเจน การนับนี้ใช้ <code>.mailmap</code> เปรียบเทียบที่อยู่อีเมลโดยไม่คำนึงถึงตัวพิมพ์เล็ก-ใหญ่ รวมที่อยู่ GitHub noreply แบบตัวเลขและแบบปกติเข้าด้วยกันเฉพาะเมื่อเข้ารหัสแฮนเดิลเดียวกัน ตัดอัตลักษณ์ของบอต/เอเจนต์/บริการ/ตัวยึดตำแหน่งจำนวน 138 รายการ รวมถึงค่าของ trailer ที่ไม่ใช่ที่อยู่อีเมล และไม่รวมที่อยู่อีเมลทั่วไปเข้าด้วยกันเพียงเพราะชื่อที่แสดงเหมือนกัน ตัวเลขก่อนหน้านี้ (1,074 ที่ <code>1c7135e0fb</code>) วัดจากประวัติที่มีคอมมิตเพียง 7,972 จาก 12,041 คอมมิตของคอมมิตนั้น วิธีการนี้เมื่อนำมารันซ้ำกับประวัติทั้งหมดของ <code>1c7135e0fb</code> ให้ผลเป็น 1,235 ดังนั้นจำนวนที่เพิ่มขึ้นนับจากนั้นมาจากผู้มีส่วนร่วมรายใหม่ ไม่ใช่จากวิธีการที่ผ่อนปรนมากขึ้น รูปภาพด้านบนสร้างจาก GitHub Contributors API (944 อัตลักษณ์) และแสดงใบหน้าน้อยกว่าการนับจาก Git</sub>

<a id="how-to-contribute"></a>

### วิธีมีส่วนร่วม

1. Fork repository
2. สร้าง branch จากปลายทางของ `release/vX.Y.Z` ที่ **ใช้งานอยู่** (ไม่ใช่ `main`) — ดู [โมเดล Branching และการเผยแพร่](docs/ops/BRANCHING_MODEL.md)
3. สร้าง feature branch ของคุณ (`git checkout -b feat/amazing-feature`)
4. Commit การเปลี่ยนแปลงของคุณ (`git commit -m 'feat: add amazing feature'`)
5. Push ไปยัง branch (`git push origin feat/amazing-feature`)
6. เปิด Pull Request โดยมี **base = branch `release/vX.Y.Z` นั้น**

ดู [CONTRIBUTING.md](CONTRIBUTING.md) สำหรับแนวทางโดยละเอียด

<a id="releasing-a-new-version"></a>

### การเผยแพร่เวอร์ชันใหม่

```bash
# สร้างการเผยแพร่ — npm publish จะทำงานโดยอัตโนมัติ
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## ดาว

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="แผนภูมิประวัติดาว" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## คำขอบคุณ

OmniRoute ยืนอยู่บนบ่าของยักษ์ใหญ่ โดยเริ่มต้นจากการ fork **[9router](https://github.com/decolua/9router)** และการพอร์ตโปรเจกต์ Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** มาเป็น TypeScript — และจากจุดนั้น ระบบย่อยแต่ละรายการด้านล่างก็ได้รับแรงบันดาลใจจากโปรเจกต์โอเพนซอร์สที่มาถึงจุดนั้นก่อนแล้ว แต่ละโปรเจกต์ได้หล่อหลอมส่วนที่เป็นรูปธรรมของ OmniRoute นี่คือคำขอบคุณของเราที่มีต่อทุกโปรเจกต์เหล่านั้น 🙏

> ⭐ จำนวนดาวได้รับการตรวจสอบจาก GitHub's REST API เมื่อวันที่ 16 พฤศจิกายน 2026 — ไปมอบดาวให้โปรเจกต์เหล่านี้กัน จำนวนดังกล่าวเป็นภาพบันทึก ณ วันที่ระบุอย่างแม่นยำ และจะเปลี่ยนแปลงไปตามธรรมชาติ GrokBridge ส่งคืน HTTP 404 ในวันดังกล่าว จึงยังคงระบุแหล่งที่มาไว้

<a id="lineage--gateway"></a>

### สายสืบทอดและเกตเวย์

<table>
  <tr><th align="left">โปรเจกต์</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>โปรเจกต์ต้นฉบับที่ fork นี้สร้างขึ้นบนพื้นฐาน — โดยส่วนนี้ได้ขยายเพิ่มเติมด้วย API แบบหลายโมดัลและการเขียนใหม่ด้วย TypeScript ทั้งหมด</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>การใช้งานด้วย Go ที่เป็นแรงบันดาลใจให้กับการพอร์ตนี้มาเป็น JavaScript / TypeScript</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>เกตเวย์ AI ที่ชุดข้อมูลราคาแบบสาธารณะของโปรเจกต์นี้ป้อนเข้าสู่การซิงค์ติดตามต้นทุนของเรา และรูปแบบการปรับมาตรฐานผู้ให้บริการของโปรเจกต์นี้ก็มีส่วนให้ข้อมูลแก่การกำหนดเส้นทางของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>นำซอร์ส MIT มาปรับใช้เป็นบริดจ์ ChatGPT Web → Codex Responses ที่ vendored ไว้ รวมถึงอะแดปเตอร์สำหรับเซสชันเบราว์เซอร์ การจัดกรอบ response การใช้งาน และการค้นหาเว็บ</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>พอร์ตแพตเทิร์นมาใช้ในการกู้คืนสตรีม, alias ที่ไม่ใช้การคิด, การค้นหาเว็บสำรอง, ขีดจำกัดแบบหน้าต่างเลื่อน, การปกปิดข้อมูลในล็อก และโฟลว์ตัวเปิดใช้งานที่เสริมความปลอดภัย</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>ปรับใช้แพตเทิร์นการเลือกเครื่องมือ ข้อจำกัดเอาต์พุต และการ commit เครื่องมือของ Cursor Composer เข้ากับตัวดำเนินการ Cursor แบบเนทีฟ</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>พอร์ตแพตเทิร์นการเข้าสู่ระบบใหม่และการหมุน refresh-token มาใช้ในการยืนยันตัวตน OAuth ของ Codex อีกครั้ง</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>นำค่าเริ่มต้นของการแปลงที่เข้ากันได้กับ Claude Code และพฤติกรรมของ billing-header มาปรับใช้โดยทั่วไปในบริดจ์ที่ขับเคลื่อนด้วย config ของ OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>การแมปโมเดล Grok, ตัวสร้าง Statsig แบบ fake-TypeError, ค่าเริ่มต้นของ request และอุปกรณ์ รวมถึงตัวประมวลผล response แบบ NDJSON ถูกนำมาปรับใช้เป็นสาระสำคัญในตัวดำเนินการ Grok Web ของ OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>แหล่งซอร์สแบบถ่ายทอดหลักที่อยู่เบื้องหลัง grok2api-merged โดยการใช้งานโมเดล header payload Statsig และ processor ของโปรเจกต์นี้ยังคงได้รับการเก็บรักษาไว้ในสายสืบทอดของ Grok Web</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>ซอร์ส MIT ต้นทางสำหรับ payload และค่าเริ่มต้นของอุปกรณ์ Grok, ตัวสร้าง Statsig และตัวประมวลผล <code>result.response</code> ที่ส่งต่อผ่าน TQZHR และ grok2api-merged</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>แหล่งซอร์สแบบถ่ายทอดที่ grok2api-merged ให้เครดิตสำหรับเลเยอร์ proxy-pool โดย OmniRoute ยังคงประกาศสายสืบทอดดังกล่าวไว้ แต่ไม่ได้อ้างว่ามีพอร์ต proxy-pool ในตัวดำเนินการ Grok Web ที่มีขอบเขตจำกัด</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>พร็อกซี Grok ที่ยืนยันตัวตนด้วยคุกกี้และแพตเทิร์นการสตรีม <code>result.response.token</code> ของโปรเจกต์นี้มีส่วนให้ข้อมูลแก่ทรานสปอร์ต Grok Web ของ OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>ได้ศึกษาการออกแบบ upstream ผ่าน HTTP/เบราว์เซอร์ของการใช้งาน Grok Web ต้นฉบับ ส่วนเส้นทาง HTTP โดยตรงมีที่มาจาก GrokProxy จึงไม่ได้อ้างว่ามีการพอร์ตโค้ดแยกต่างหาก</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### บริบทและการบีบอัดโทเค็น — เอ็นจิน

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>โครงการไวรัลที่มีแนวคิดว่า "ทำไมต้องใช้โทเค็นมากมาย ในเมื่อใช้เพียงไม่กี่โทเค็นก็ทำงานได้" — ปรัชญาการพูดแบบมนุษย์ถ้ำขับเคลื่อนโหมดการบีบอัดมาตรฐานของเรา รวมถึงกฎการตัดคำฟุ่มเฟือย/การย่อเนื้อหากว่า 30 ข้อ</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>การบีบอัดเอาต์พุตจากคำสั่งประสิทธิภาพสูง — เป็นแรงบันดาลใจให้เอนจิน RTK, JSON filter DSL, การกู้คืนเอาต์พุตดิบ และไปป์ไลน์ RTK → Caveman แบบซ้อนกัน</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>การบีบอัดบริบทแบบย้อนกลับได้ (SmartCrusher) — เป็นแรงบันดาลใจให้เอนจิน <code>headroom</code> และรูปแบบเครื่องหมายเรียกคืน <code>ccr</code></td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>งานวิจัยด้านการบีบอัดพรอมต์ (LLMLingua / LLMLingua-2) — เป็นแรงบันดาลใจให้เอนจิน <code>llmlingua</code> แบบอะซิงโครนัส ปลอดภัยต่อโค้ด และเปิดให้ทำงานต่อเมื่อเกิดข้อผิดพลาด</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>พอร์ต JS/ONNX (MobileBERT / XLM-RoBERTa) ที่ใช้เป็นแบ็กเอนด์เธรดผู้ปฏิบัติงานสำหรับเอนจิน LLMLingua ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>การบีบอัดโทเค็น PT-BR — ขับเคลื่อนชุดภาษาสำหรับ pt-BR ของเรา โดยลดคำซ้ำซ้อนและตัดคำฟุ่มเฟือยให้เหมาะกับไวยากรณ์ภาษาโปรตุเกสแบบบราซิล</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>ทักษะการเขียนโค้ดแบบ YAGNI ของ "นักพัฒนาอาวุโสผู้ขี้เกียจ" ที่เป็นกระแสไวรัล — เป็นแรงบันดาลใจให้รูปแบบเอาต์พุต <b>less-code</b> ของเรา: การกำกับให้เปลี่ยนแปลงเพียงน้อยที่สุดแต่ใช้งานได้จริง ซึ่งลดโค้ดที่ _สร้างขึ้น_ (เป็นส่วนเสริมในแกนเอาต์พุตของร้อยแก้วกระชับแบบ Caveman)</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>รูปแบบการตอบที่เน้นการลงมือทำก่อนและเป็นมิตรต่อผู้มี ADHD ถูกนำมาปรับใช้เป็นรูปแบบเอาต์พุตที่กระชับของ OmniRoute ในห้าภาษา</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### รูปแบบกะทัดรัด งานวิจัยโทเค็น และเครื่องมือที่ตระหนักถึงโค้ด

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — โมเดลแบบคอลัมน์ที่ประกอบด้วยส่วนหัวและแถวเป็นแรงกำหนดให้กับขั้นตอนการย่อข้อมูลแบบตารางของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>รูปแบบกราฟกะทัดรัดและการออกแบบ generic-profile ของโครงการนี้เป็นข้อมูลให้กับการย่อข้อมูลแบบตารางและรูปแบบ codec ของ Headroom ใน OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>การใช้งาน TypeScript ภายใต้ใบอนุญาต MIT ที่นำมา vendored โดยตรงและขยายความสามารถเป็น codec generic-profile ของ Headroom</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>แคช Brotli/SQLite และ context-delta ต่อเซสชัน — เป็นแรงบันดาลใจให้เอนจิน <code>session-dedup</code> ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>การย่อเอาต์พุต Bash และโปรไฟล์ MCP — เป็นแรงบันดาลใจให้หลักปฏิบัติในการยกเลิกการบีบอัดเมื่อไม่คุ้มค่า และการลด manifest เครื่องมือ MCP ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>การบีบอัดเอาต์พุตที่ตระหนักถึงเนื้อหาและแยกตามประเภทไฟล์ พร้อมการยกเลิกเมื่อเกิดข้อผิดพลาด — ยืนยันแนวทางการกระจายงานตามประเภทและการข้ามเมื่อได้ผลประโยชน์ต่ำกว่าขั้นต่ำของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"ค้นหาโทเค็นผี" — รูปแบบการถ่ายโอนออกพร้อมแฮนเดิลที่กู้คืนได้เป็นข้อมูลให้กับแนวคิดการถ่ายโอนออกของ CCR ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>พิมพ์เขียวของกราฟเซสชันและการกำจัดบรรทัดซ้ำข้ามรอบการสนทนา ซึ่งเป็นข้อมูลให้กับการออกแบบ session-dedup ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON แบบคอลัมน์ใน Rust + การเรียกคืนตามเนื้อหา + การกำจัดข้อมูลซ้ำข้ามข้อความ — ยืนยันการออกแบบเอนจิน <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> ของเรา รวมถึงอินวาเรียนต์ที่ว่า "รูปแบบที่บีบอัดแล้วไม่ขึ้นกับตำแหน่ง" ซึ่งทำให้แคชมีเสถียรภาพ</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>การบีบอัดสคีมา/คำอธิบายเครื่องมือ MCP — เป็นข้อมูลให้กับการลดจำนวนรายการใน manifest เครื่องมือ MCP ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>การจัดอันดับ repo-map ในรูปแบบ Aider — เป็นข้อมูลให้กับการสำรวจ repo-map / การจัดอันดับการเรียกคืนของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>การลดเอาต์พุต shell แบบประกาศผ่าน MCP — ยืนยันแนวทางการย่อเอาต์พุต bash แบบประกาศของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>ชุดเครื่องมือ TypeScript Compiler API — เป็นแรงบันดาลใจให้การลบคอมเมนต์ด้วย parser ซึ่งยังคงรักษาลิเทอรัลสตริง เทมเพลต และ regex ไว้</td></tr>
</table>

<a id="memory--rag"></a>

### หน่วยความจำและ RAG

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>เลเยอร์หน่วยความจำสากล — โมเดลพร็อกซีในฐานะขอบเขตการเขียน/อ่านเป็นแนวทางในการออกแบบสถาปัตยกรรมหน่วยความจำของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>เอเจนต์แบบมีสถานะพร้อมหน่วยความจำหลายระดับ — เป็นแรงบันดาลใจให้กับโมเดลแบบหลายระดับของ Context Control & Recovery (CCR)</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>อนุกรมวิธาน ProblemMap ของโหมดความล้มเหลวที่เกิดซ้ำ 16 รูปแบบใน RAG/LLM — เป็นคำศัพท์ร่วมในคู่มือการแก้ไขปัญหาของเรา</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### การตรวจสอบทราฟฟิก, MITM และพร็อกซีแบบโปร่งใส

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>การดักจับ/วิเคราะห์ทราฟฟิกระหว่างผู้ช่วยเขียนโค้ด ↔ LLM ด้วย MITM เป็นข้อมูลสำหรับข้อกำหนดระยะแรกของ Traffic Inspector โมดูล 4 รายการที่เคยพัฒนาต่อยอด ได้แก่ การรวม SSE การทำ normalization ของการสนทนา การปกปิดความลับ และการทำ sanitization ของเฮดเดอร์ ถูกแทนที่ด้วย implementation แบบ clean-room ที่เป็นอิสระ ซึ่งอิงตามมาตรฐานโปรโตคอลสาธารณะ พื้นผิว host-passthrough สองรายการ (<code>passthrough.ts</code> และ <code>_internal/bypass.cjs</code>) ยังคงเป็น implementation ภายในของ OmniRoute ซึ่งจัดประเภทแยกต่างหาก และไม่ได้ถูกเขียนใหม่เป็นส่วนหนึ่งของการแทนที่ดังกล่าว</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>การกำหนดเส้นทางพร็อกซีแบบโปร่งใสแยกตามโปรเซส — เป็นแรงบันดาลใจให้กับการยุติการทำงานของ MITM อย่างปลอดภัยเมื่อเกิดข้อขัดข้อง, socket idle-timeouts, การระบุโปรเซสด้วย <code>/proc</code> และการดักจับ TPROXY</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### ข้อมูลโมเดล, การสังเกตการณ์ และ UI

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>ฐานข้อมูลแบบเปิดของข้อมูลจำเพาะโมเดล AI ราคา และความสามารถต่าง ๆ — ซิงก์เข้ากับแค็ตตาล็อกโมเดลของเราโดยตรง</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>ไลบรารีกราฟแบบโหนดซึ่งขับเคลื่อน Compression Studio และ Combo/Routing Studio แบบเรียลไทม์ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>การแสดงภาพกราฟเวิร์กโฟลว์แบบสดของ LangGraph Studio เป็นแรงบันดาลใจให้มุมมอง cascade แบบเรียลไทม์ใน Studios ของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>โมเดลการสังเกตการณ์ trace → span → generation เป็นแนวทางในการออกแบบ waterfall ของ Compression Studio</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>การสังเกตการณ์ service mesh ของ Istio — เป็นแรงบันดาลใจให้ป้าย circuit breaker และภาพขอบข้อผิดพลาดใน Routing/Combo Studio</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>โลโก้แบรนด์ AI/LLM ที่ใช้แสดงไอคอนผู้ให้บริการทั่วทั้งแดชบอร์ดของเรา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>จัดเตรียมธง SVG ภายใต้ใบอนุญาต MIT ที่ใช้โดยตัวเลือกภาษาของ README</td></tr>
</table>

<a id="security"></a>

### ความปลอดภัย

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>รายการไลบรารีที่คัดสรรมา ซึ่งมีค่าเริ่มต้นที่ปลอดภัยและช่วยชี้นำตัวเลือกด้านความปลอดภัยของเรา (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink)</td></tr>
</table>

<a id="complementary-tools"></a>

### เครื่องมือเสริม

<table>
  <tr><th align="left">โครงการ</th><th align="center">⭐</th><th align="left">แรงบันดาลใจที่มีต่อ OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>เป็นแรงบันดาลใจให้กับการขจัดคำขอซ้ำ, fallback ฉุกเฉินที่ไม่มีค่าใช้จ่าย, กลยุทธ์ Auto-Combo แบบเสียบต่อได้ และการจัดประเภท intent หลายภาษา</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>การ remap โมเดลที่คำนึงถึงบัญชี, การตรวจสอบเส้นทาง executable และลักษณะการแสดงป้ายแผนของโครงการ เป็นข้อมูลสำหรับ Antigravity runtime ของ OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>รูปแบบการนับถอยหลังรีเซ็ตโควตาที่กะทัดรัดเป็นแรงบันดาลใจให้กับการแสดงขีดจำกัดของผู้ให้บริการที่สอดคล้องกันใน OmniRoute</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>การผสานรวม ACP เป็นแรงบันดาลใจให้ OmniRoute ตรวจหาเอเจนต์ CLI ที่ติดตั้งไว้โดยอัตโนมัติ</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>ระบุพื้นผิวโควตา Grok Build จากนั้น OmniRoute ได้ตรวจสอบและแก้ไขรูปแบบ wire ที่ใช้งานจริงอย่างเป็นอิสระ</td></tr>
</table>

<a id="license"></a>

## ใบอนุญาต

ใบอนุญาต MIT - ดูรายละเอียดได้ที่ [LICENSE](../../../LICENSE)

---

<div align="center">

**[⬆ กลับไปด้านบน](#omniroute--the-free-ai-gateway)** · สร้างขึ้นด้วย ❤️ สำหรับชุมชน AI แบบโอเพนซอร์ส

<sub>สร้างโดย <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · สัญญาอนุญาต MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- เปิดใช้งาน GitHub Discussions สำหรับการถามตอบของชุมชน -->

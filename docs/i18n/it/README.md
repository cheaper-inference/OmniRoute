# README (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — Il gateway AI gratuito

**Creato da [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Non smettere mai di programmare. Ogni strumento di IA → 541 provider — 140+ con un'offerta gratuita — tramite un unico endpoint. Claude Code, Codex, Cursor, Cline, Copilot e Antigravity verso Claude / GPT / Gemini GRATUITI con fallback automatico. La compressione a livelli RTK + Caveman consente di risparmiare il 15–95% dei token (~89% in media) — non raggiungere mai i limiti. 541 provider di IA · 140+ con un'offerta gratuita · 22 strategie di routing · $0 per iniziare. ~11,8B di token gratuiti al mese sommando ogni riga del catalogo, comprese le offerte terminate"/>

<br/>

**~11,8B\* di token gratuiti al mese. 541 provider, 78 con accesso gratuito. 311 modelli gratuiti distinti.**

OmniRoute mette i livelli gratuiti di decine di provider di IA dietro un'unica API `/v1`, insieme alle tue chiavi a pagamento e a qualsiasi endpoint personalizzato compatibile con OpenAI o Anthropic. Sceglie un percorso per ogni richiesta e passa al provider successivo quando uno raggiunge il proprio limite. Tiene traccia di ogni quota, così sai quanto resta, e la compressione dei prompt fa durare più a lungo ogni quota. È tutto gratuito e open source.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="Pannello di controllo di OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="Guarda il video di OmniRoute" width="820"/>
</a>

[![versione npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![download npm mensili](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Download Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Ultima release](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Download degli asset della release](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Stelle](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![Licenza: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="Installa OmniRoute con npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Esegui OmniRoute con Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="Scarica OmniRoute per macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Scarica OmniRoute per Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Scarica OmniRoute per Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11,8B\* di token gratuiti al mese tra i livelli gratuiti di provider di terze parti

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="Scheda del budget dei livelli gratuiti di OmniRoute. ~11,8B di token gratuiti al mese sommando ogni riga del catalogo, comprese le offerte terminate; ~135M al mese contando ogni quota condivisa una sola volta. Fino a ~266M nel primo mese con i crediti di registrazione una tantum. 34 pool con una quota pubblicata e 369 righe del catalogo con accesso gratuito dietro un unico endpoint, catalogo verificato il 2026-12-16. La barra mostra da dove proviene il dato reale, con un segmento per ogni pool. I crediti di registrazione e i provider gratuiti senza un limite di token sono elencati separatamente e non vengono mai aggiunti al totale. Token utilizzati e rimanenti in tempo reale su /dashboard/free-tiers."/>

</div>

> **Qui è tutto gratuito. Il catalogo aggiornato richiede una sola stella su GitHub. Gli altri cataloghi fanno pagare da 19 USD all'anno a 49 USD per l'accesso a vita ai dati aggiornati.**
> <br/>
> <br/> **Usa i tuoi account dei provider.** Questi sono livelli gratuiti di terze parti, non un'assegnazione di token da parte di OmniRoute. Registrati, ottieni le credenziali dove richiesto dal provider e collega quelli che puoi utilizzare. Ogni provider stabilisce i propri limiti, la propria disponibilità e i propri termini.
> Riepilogo animato della pagina `/dashboard/free-tiers` aggiornata in tempo reale. Come viene conteggiato ogni dato: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Catalogo verificato l'ultima volta il 2026-12-16. I dati cambiano in entrambe le direzioni. Un provider termina un livello gratuito e il numero reale diminuisce. Ne arriva uno nuovo e aumenta. Pubblichiamo ciò che calcola il catalogo, mai il caso migliore arrotondato per eccesso.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 In 67 lingue</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="Inglese (en)" title="Inglese (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="Portoghese — Brasile (pt-BR)" title="Portoghese — Brasile (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="Portoghese (pt)" title="Portoghese (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="Spagnolo (es)" title="Spagnolo (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="Francese (fr)" title="Francese (fr)"></a>
  <a href="README.md"><img src="../../assets/flags/it.svg" width="30" alt="Italiano (it)" title="Italiano (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="Tedesco (de)" title="Tedesco (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="Olandese (nl)" title="Olandese (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="Russo (ru)" title="Russo (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="Ucraino (uk-UA)" title="Ucraino (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="Polacco (pl)" title="Polacco (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="Ceco (cs)" title="Ceco (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="Slovacco (sk)" title="Slovacco (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="Rumeno (ro)" title="Rumeno (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="Ungherese (hu)" title="Ungherese (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="Bulgaro (bg)" title="Bulgaro (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="Danese (da)" title="Danese (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="Finlandese (fi)" title="Finlandese (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="Norvegese (no)" title="Norvegese (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="Svedese (sv)" title="Svedese (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="Cinese — semplificato (zh-CN)" title="Cinese — semplificato (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="Cinese — tradizionale (zh-TW)" title="Cinese — tradizionale (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="Giapponese (ja)" title="Giapponese (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="Coreano (ko)" title="Coreano (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="Thai (th)" title="Thai (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="Vietnamita (vi)" title="Vietnamita (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="Indonesiano (id)" title="Indonesiano (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="Malese (ms)" title="Malese (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="Filippino (phi)" title="Filippino (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Gujarati (gu)" title="Gujarati (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Marathi (mr)" title="Marathi (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Tamil (ta)" title="Tamil (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Telugu (te)" title="Telugu (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="Bengalese (bn)" title="Bengalese (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="Persiano (fa)" title="Persiano (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="Arabo (ar)" title="Arabo (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="Ebraico (he)" title="Ebraico (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="Turco (tr)" title="Turco (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="Azero (az)" title="Azero (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="Swahili (sw)" title="Swahili (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="Greco (el)" title="Greco (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="Croato (hr)" title="Croato (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="Serbo (sr)" title="Serbo (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="Lituano (lt)" title="Lituano (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="Estone (et)" title="Estone (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="Lettone (lv)" title="Lettone (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="Sloveno (sl)" title="Sloveno (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="Maltese (mt)" title="Maltese (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="Irlandese (ga)" title="Irlandese (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Kannada (kn)" title="Kannada (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Malayalam (ml)" title="Malayalam (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Odia (or)" title="Odia (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Punjabi (pa)" title="Punjabi (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="Nepalese (ne)" title="Nepalese (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="Singalese (si)" title="Singalese (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="Birmano (my)" title="Birmano (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="Khmer (km)" title="Khmer (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Yoruba (yo)" title="Yoruba (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="Amarico (am)" title="Amarico (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="Uzbeco (uz)" title="Uzbeco (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="Georgiano (ka)" title="Georgiano (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="Armeno (hy)" title="Armeno (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="Bosniaco (bs)" title="Bosniaco (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### Unisciti alla community

**👋 Segui il maintainer — ricevi per primi nuovi provider, release e suggerimenti:**

[![Segui Diego su LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![Segui @diegosouzapw su GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasile](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Sito web](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**Domande, suggerimenti sui provider, roadmap e supporto → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Globale](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasile](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Canale ufficiale](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portale](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Stelle](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Classifica nella cronologia delle stelle](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![Classifica GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![Gateway LLM open source](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="Classifica delle stelle di OmniRoute: i primi cinque gateway LLM open source per numero di stelle su GitHub, con il solo OmniRoute indicato. Aggiornata quotidianamente dall'API di GitHub."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## Il gateway continua a crescere

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="Il percorso delle release di OmniRoute. Finestra di preparazione: da v3.8.50 a v3.8.53 (registro, decomposizione, modalità headless) e v3.8.54 (infrastruttura delle release, ultima release di preparazione). Finestra di convalida, prima le correzioni con miglioramenti ancora in arrivo: v3.8.55 test di caratterizzazione e limiti, v3.8.56 canary e baseline delle prestazioni, v3.8.57 verifica di sicurezza e conformità, v3.8.58 simulazione del rilascio di 3.9.0, v3.8.59 congelamento finale e GO/NO-GO. Poi v3.9.0 LTS: la linea stable/v3, con v4 che si apre su develop. Non esiste v3.8.60."/>

<p align="center"><b><a href="../../../ROADMAP.md">Roadmap</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">Strategia delle release</a> · <a href="../../ops/LTS_GO_NO_GO.md">Checklist GO/NO-GO di LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Finestra di supporto LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## Installa, connetti un provider, quindi instrada tramite un unico endpoint

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="Quattro passaggi per usare OmniRoute. Installa con npm install -g omniroute, esegui omniroute, connetti un provider e crea una chiave API nella dashboard, quindi chiama http://localhost:20128/v1 con il modello auto."/>

```bash
# Dopo aver connesso un provider, crea la tua chiave OmniRoute in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` richiede un percorso idoneo. Una nuova installazione potrebbe non avere destinazioni idonee senza chiave e un provider senza chiave potrebbe rifiutare client di terze parti. I provider contrassegnati con `tos: avoid`, incluso Kiro, sono esclusi per impostazione predefinita dall'instradamento automatico; connettere un account non sovrascrive tale impostazione. Consulta la [Guida ai piani gratuiti](docs/getting-started/FREE-TIERS-GUIDE.md) prima di scegliere un provider.</sub>

<sub>Script di avvio rapido copiabili e incollabili per **Python, Node.js, PHP e cURL**: [`examples/quickstart/`](../../../examples/quickstart/). Versione dettagliata passo passo: [Avvio rapido](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# La promessa

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="La promessa — Un endpoint e 541 provider. Il fallback automatico mantiene il routing mentre è disponibile un altro target integro. Sei pilastri: fallback resiliente tra 541 provider · fino al 95% di risparmio sui token per i carichi di lavoro idonei · $0 per iniziare con oltre 140 provider che offrono un piano gratuito e 59 provider gratuiti per sempre, ricorrenti o senza chiave · 39 integrazioni CLI/agent tramite un'unica configurazione · compatibilità con le API OpenAI, Claude, Gemini e Responses su /v1 · controlli per la produzione, tra cui circuit breaker, stealth TLS, MCP con 129 strumenti, A2A, memoria, guardrail, eval e oltre 65.000 dichiarazioni di test statiche distribuite in oltre 9.500 file di test tracciati."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# Perché OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="Perché OmniRoute — smetti di gestire 10 dashboard, chiavi API scadute e fatture impreviste. Dieci problemi quotidiani e relative soluzioni: quota in scadenza inutilizzata → massimizza gli abbonamenti; limiti di frequenza durante la programmazione → fallback automatico a 4 livelli (Abbonamento → API → Economico → Gratuito); output degli strumenti che consumano token → compressione RTK + Caveman (15–95%); API costose → instradamento ottimizzato per i costi che prova prima i prezzi più bassi per token di input; ogni strumento con la propria configurazione → un endpoint, una dashboard; IA bloccata → proxy a 3 livelli + stealth TLS; chiavi scadute → resilienza a 3 livelli (interruttori automatici, raffreddamento delle chiavi, esclusione temporanea dei modelli); team che condividono un unico abbonamento → pool di chiavi con quote a ripartizione equa; prompt che passano dal cloud di qualcun altro → approccio local-first con chiavi crittografate AES-256-GCM; nessuna visibilità sulla spesa → analisi in tempo reale (utilizzo, quota, risparmio, latenza p95)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="Flusso delle richieste OmniRoute: il tuo IDE o CLI (Claude Code, Cursor, Cline…) chiama un unico endpoint locale (http://localhost:20128/v1); lo Smart Router di OmniRoute (compressione RTK + Caveman, 22 strategie di instradamento, interruttori automatici, stealth TLS, MCP, A2A, guardrail) può eseguire il fallback tra 4 livelli di provider finché rimane disponibile una destinazione idonea e funzionante — Livello 1 Abbonamento, Livello 2 Chiave API, Livello 3 Economico e Livello 4 Gratuito."/>

</div>

<br/>

## Disponibile

Ogni sezione di questo README, organizzata in base a ciò che vuoi fare.

| Obiettivo                | Sezioni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Inizia**               | [Installa, connetti un provider, quindi instrada tramite un endpoint](#install-connect-a-provider-then-route-through-one-endpoint) · [Avvio rapido](#quick-start) · [Altri metodi di installazione](#more-install-methods--docker-source-pnpm-arch) · [Budget di token del piano gratuito](#free-tokens) · [Lingue](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Comprendi**            | [La promessa](#the-promise) · [Perché OmniRoute?](#why-omniroute) · [Cosa distingue OmniRoute](#what-sets-omniroute-apart) · [Il gateway continua a crescere](#the-gateway-keeps-growing) · [Novità](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Instrada**             | [Combinazioni](#combos-the-flagship) · [`auto` senza configurazione](#zero-config-just-use-auto) · [22 strategie di instradamento](#routing-strategies) · [Livelli di resilienza](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Provider e strumenti** | [Provider AI](#ai-providers) · [Tutti i principali laboratori](#every-major-lab--through-one-endpoint) · [Gratuito ogni giorno o ogni mese](#free-every-day-or-month) · [Versioni di prova e crediti di registrazione](#trial-and-signup-credits) · [CLI e agenti di coding compatibili](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Eseguilo**             | [Dove viene eseguito OmniRoute](#where-omniroute-runs) · [OmniCopilot per VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray per macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privato e local-first](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **CLI e protocolli**     | [CLI, MCP e A2A completi](#full-cli-mcp-and-a2a) · [La CLI](#a-real-cli-not-just-start) · [Modalità remota](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Connetti un agente](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Risparmia token**      | [Panoramica della compressione](#save-1595-tokens--automatically) · [Come funziona](#how-it-works--pipeline-architecture--savings-math) · [Lo stack di 13 motori](#engine-stack) · [Stili di output e controllo per richiesta](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Guardalo**             | [OmniRoute in azione](#omniroute-in-action) · [Guide video](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Riferimenti**          | [Stack tecnologico](#tech-stack) · [Documentazione](#documentation) · [Nuovi utenti](#if-you-are-new-to-omniroute) · [Operatori](#if-you-are-deploying-or-operating-a-server) · [Documentazione sul routing](#if-you-want-to-control-how-requests-are-routed) · [Spesa e quota](#if-you-want-to-track-spend-and-quota) · [Guide ai provider](#if-you-are-connecting-a-specific-provider) · [Token e contesto](#if-you-want-to-save-tokens-or-add-context) · [Strumenti di codifica e CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Estensioni e traffico](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Proxy upstream](#if-you-route-upstream-traffic-through-proxies) · [Revisione della sicurezza](#if-you-are-reviewing-security) · [Codice](#if-you-want-to-understand-the-code) · [Contribuire](#if-you-want-to-contribute) · [Note sulle risorse](#if-you-are-looking-for-asset-notes) |
| **Community**            | [Community e assistenza](#community--help) · [Unisciti alla community](#join-the-community) · [Principali contributori](#top-contributors) · [Per pull request unite](#external-contributors-by-merged-pull-requests) · [Per commit attribuiti a GitHub](#github-attributed-commits) · [Tutti i contributori](#1200-contributors) · [Come contribuire](#how-to-contribute) · [Rilasciare una nuova versione](#releasing-a-new-version) · [Stelle](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Supporto e crediti**   | [Supporta OmniRoute](#support-omniroute) · [Sponsor](#sponsors) · [Amici dell'open source](#supported-by-our-open-source-friends) · [Licenza](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Riconoscimenti**       | [Panoramica](#acknowledgments) · [Origini e gateway](#lineage--gateway) · [Motori di compressione](#context--token-compression--engines) · [Formati compatti e strumenti consapevoli del codice](#compact-formats-token-research--code-aware-tooling) · [Memoria e RAG](#memory--rag) · [Ispezione del traffico e MITM](#traffic-inspection-mitm--transparent-proxy) · [Dati dei modelli, osservabilità e interfaccia utente](#model-data-observability--ui) · [Sicurezza](#security) · [Strumenti complementari](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                           |

<br/>

<a id="combos-the-flagship"></a>

## Combo: il fiore all’occhiello

1. **Inizia con `auto`.** Imposta il modello nel tuo client compatibile con OpenAI. OmniRoute crea un combo virtuale dai provider connessi e valuta i candidati in tempo reale.
2. **Salva un combo per avere più controllo.** Scegli un nome, un elenco di destinazioni e una strategia, quindi usa quel nome come modello. La strategia stabilisce quale destinazione provare per prima e come tentare le altre.

Un combo instrada automaticamente le richieste tra i modelli. In caso di esaurimento della quota, errore del provider o blocco del modello, prova la destinazione idonea e disponibile successiva.

<a id="zero-config-just-use-auto"></a>

### Configurazione zero: usa semplicemente `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Le varianti regolano i pesi. L’instradamento basato sull’ultimo provider funzionante rimane sull’ultimo provider che ha avuto successo finché non si verifica un errore, quindi ricalcola i punteggi. `auto/fast` e `auto/cheap` esprimono preferenze senza garantire il modello più veloce o più economico.

| Model ID            | Comportamento                                                                                                                                                                                                                                                                                                                                 |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Pesi predefiniti bilanciati.                                                                                                                                                                                                                                                                                                                  |
| `auto/fast`         | Privilegia la bassa latenza e lo stato di salute del provider.                                                                                                                                                                                                                                                                                |
| `auto/cheap`        | Privilegia i prezzi più bassi del catalogo.                                                                                                                                                                                                                                                                                                   |
| `auto/coding`       | Pesi orientati prima di tutto alla qualità per la generazione di codice.                                                                                                                                                                                                                                                                      |
| `auto/smart`        | Pesi orientati prima di tutto alla qualità con il 10% di esplorazione (5% per impostazione predefinita).                                                                                                                                                                                                                                      |
| `auto/lkgp`         | Instradamento esplicito basato sull’ultimo provider funzionante, con gli stessi pesi di `auto`.                                                                                                                                                                                                                                               |
| `auto/subscription` | Usa solo la quota del piano verificata in tempo reale. Restituisce HTTP 503 quando non è disponibile e evita il fallback con addebito.                                                                                                                                                                                                        |
| `auto/thrifty`      | Piano → senza chiave → gratuito → economico → premium. Può raggiungere modelli con addebito e tornare al piano quando la quota e il cooldown lo consentono.                                                                                                                                                                                   |
| `auto/offline`      | Privilegia la disponibilità residua della quota e dei limiti di frequenza. Le richieste vengono comunque inviate ai tuoi provider.                                                                                                                                                                                                            |
| `auto/chaos`        | Un modello per provider in parallelo, fino a cinque per impostazione predefinita o dieci quando configurato. Una chiamata upstream per modello. Restituisce la risposta con il punteggio più alto oppure l’ultima risposta riuscita del panel se il modello principale fallisce. Usa `fusion` per sintetizzare le risposte con un valutatore. |

Gli esempi di categoria e livello facoltativo includono `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` e `auto/vision`. Se nessun candidato connesso corrisponde, la richiesta restituisce HTTP 503 e il pool rimane ristretto. [Guida agli Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Instradamento con priorità all’abbonamento](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Oppure creane uno personalizzato: 22 strategie di instradamento

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

La CLI accetta 15 strategie su 22. La dashboard e l’API dei combo accettano tutte e 22.

| Strategy            | Comportamento                                                                                                                                                                                                                          |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Classifica i candidati in tempo reale con il valutatore Auto-Combo a 16 fattori.                                                                                                                                                       |
| `cache-optimized`   | Preferisce l'account che probabilmente conserva in cache il prefisso del prompt.                                                                                                                                                       |
| `context-optimized` | Prova per prima la finestra di contesto conosciuta più ampia.                                                                                                                                                                          |
| `context-relay`     | Mantiene il tuo ordine e passa un riepilogo della conversazione quando cambia account.                                                                                                                                                 |
| `cost-optimized`    | Ordina in base al prezzo del token di input nel catalogo, mettendo gli sconosciuti per ultimi. Il costo della richiesta finale può differire.                                                                                          |
| `expiry-first`      | Consuma per prima la quota che probabilmente scadrà, dando priorità alla quota residua oraria più alta fino al ripristino.                                                                                                             |
| `fill-first`        | Rimane sul primo obiettivo disponibile finché non si esaurisce o non fallisce, quindi passa al successivo.                                                                                                                             |
| `fusion`            | Interroga un pannello in parallelo e incarica un giudice di sintetizzare un'unica risposta.                                                                                                                                            |
| `headroom`          | Sceglie la maggiore capacità libera tra le finestre di 5 ore e settimanali.                                                                                                                                                            |
| `jev`               | TypeSafe Jev sceglie quali elementi dell'elenco classificato eseguire. Attiva `COMBO_JEV_STRATEGY_ENABLED` per inviare un estratto per richiesta e usare chiamate TypeSafe a pagamento. Se disattivato, viene applicato il tuo ordine. |
| `least-used`        | Sceglie l'obiettivo con il minor numero di richieste registrate in questo combo.                                                                                                                                                       |
| `lkgp`              | Prova prima l'ultimo provider riuscito; in caso contrario, mantiene il tuo ordine.                                                                                                                                                     |
| `p2c`               | Campiona due obiettivi e sceglie in base al tasso di successo e alla latenza.                                                                                                                                                          |
| `pipeline`          | Passa l'output di ogni passaggio all'obiettivo successivo in sequenza e restituisce solo la risposta finale.                                                                                                                           |
| `priority`          | Prova gli obiettivi nel tuo ordine. La persistenza della sessione lo mantiene.                                                                                                                                                         |
| `quota-weighted`    | Salta gli account esauriti e seleziona in base alla quota residua e al carico delle richieste in corso.                                                                                                                                |
| `random`            | Mescola l'ordine per ogni richiesta. Lo stesso primo obiettivo può ripetersi.                                                                                                                                                          |
| `reset-aware`       | Assegna un punteggio alla quota rimanente e al tempo prima del ripristino nelle finestre della sessione e settimanali.                                                                                                                 |
| `reset-window`      | Prova l'account la cui finestra di quota si ripristina per prima.                                                                                                                                                                      |
| `round-robin`       | Alterna gli obiettivi in ordine, con tre successi per obiettivo per impostazione predefinita.                                                                                                                                          |
| `strict-random`     | Estrae da un mazzo mescolato, in modo che ogni obiettivo sia in testa una volta prima delle ripetizioni.                                                                                                                               |
| `weighted`          | Estrae un primo obiettivo in base al peso e mantiene gli altri come fallback. La suddivisione è statistica. Usa `round-robin` per una rotazione rigorosa.                                                                              |

Le strategie di quota usano dati in tempo reale quando i provider li rendono disponibili, incluse le finestre di abbonamento di 5 ore e settimanali. `fusion` e `pipeline` effettuano più chiamate upstream per richiesta.

Il valutatore a 16 fattori utilizza quota, stato, costo, latenza, adeguatezza all'attività, stabilità, priorità del livello, affinità al livello, corrispondenza della specificità, affinità al contesto, affinità alla cache, disponibilità della sessione, affinità alla finestra di ripristino, densità delle connessioni, qualità e affidabilità. I pesi variano in base al profilo. L'affinità alla cache, l'affinità alla finestra di ripristino e l'affidabilità hanno peso zero per impostazione predefinita. [Fattori di valutazione](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="Griglia animata che mostra come tutte le 22 strategie pubbliche di instradamento combo di OmniRoute selezionano, ordinano o concatenano gli obiettivi."/>

In un combo salvato con `strategy: "auto"`, `config.routerStrategy` seleziona `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` o `decision`. [Strategie del router automatico](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="Otto strategie del router automatico con esempi di selezioni e alias raggruppati. Nadir e decision ricorrono a rules quando i relativi decisori non sono disponibili."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### La resilienza è integrata: 3 livelli indipendenti

Gli errori vengono gestiti a tre livelli, così un modello difettoso non mette fuori uso il suo account e un account difettoso non mette fuori uso il suo provider.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="Resilienza di OmniRoute: 3 livelli indipendenti di autoriparazione, il livello giusto per ogni errore. Livello 1, interruttore automatico del provider (intero provider): scatta solo con 408/500/502/503/504, si apre dopo 8 errori per i provider OAuth o 12 per i provider con chiave API, si ripristina dopo 60 s o 30 s entrando in una verifica HALF-OPEN, recupero lazy; mentre è OPEN il combo reindirizza al provider successivo. Livello 2, periodo di raffreddamento della connessione (una chiave o un account): base di 5 s per OAuth o 3 s per le chiavi API, backoff esponenziale con una protezione anti-thundering-herd, il successo cancella lo stato di errore; una chiave in raffreddamento viene ignorata mentre le chiavi sorelle continuano a servire. Livello 3, blocco del modello (un modello): i 429, 404 o i dinieghi di accesso per modello bloccano solo quel modello, mai l'intera connessione. Gli stati terminali (bannato, scaduto, crediti esauriti) richiedono l'intervento dell'operatore; non sono periodi di raffreddamento."/>

#### Se un intero provider è inattivo

L'**interruttore automatico del provider** si apre dopo 8 errori (OAuth) o 12 (chiave API) con stato 408, 500, 502, 503 o 504. I combo ignorano quel provider finché è aperto. Dopo 60 s o 30 s, una richiesta di verifica determina se si chiude.

#### Se una chiave o un account è soggetto a limitazione della frequenza

Il **periodo di raffreddamento della connessione** mette in pausa solo quella connessione, con backoff esponenziale a partire da 5 s (OAuth) o 3 s (chiave API). Le altre chiavi dello stesso provider continuano a servire.

#### Se un modello viene rifiutato

Il **blocco del modello** blocca solo quel modello su quella connessione dopo un 429, un 404 o un diniego di accesso per quel modello. Gli altri modelli sulla stessa connessione continuano a servire.

Le connessioni bannate, scadute o senza crediti sono stati terminali, non periodi di raffreddamento: richiedono un tuo intervento.

<sub>[Motore Auto-Combo](docs/routing/AUTO-COMBO.md) · [Guida alla resilienza](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## Cosa distingue OmniRoute

<img src="../../diagrams/comparison-table.svg" width="100%" alt="Ciò che distingue OmniRoute — Un'istantanea datata delle funzionalità rispetto a 9router, OpenRouter, CLIProxyAPI e LiteLLM in 13 funzionalità. OmniRoute: 541 provider, oltre 140 provider che offrono un piano gratuito, 22 strategie di routing, compressione dei token tramite 13 engine, server MCP integrato con 129 strumenti, protocollo per agent A2A, memoria persistente, guardrail, agent cloud, stealth dell'impronta TLS, Desktop/Termux/PWA e 67 impostazioni locali UI i18n. OmniRoute è distribuito con licenza MIT e può essere self-hosted. Le funzionalità e i conteggi dei concorrenti possono cambiare; consulta la metodologia collegata."/>

<sub>📊 Metodologia completa e dettaglio per funzionalità rispetto a 9router, OpenRouter, CLIProxyAPI e LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## Supportato dai nostri amici dell'Open Source

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Intelligenza di frontiera aperta · 2.8T parametri · contesto da 1M di token"/>
  </a>
</p>

> **Vuoi unirti come amico dell'Open Source?** Queste sono le aziende che sostengono l'open source e aiutano OmniRoute a continuare a crescere — e dichiariamo pubblicamente come viene utilizzato ogni token che ci donano. Contattaci: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Amico fondatore dell'Open Source"/>
    </td>
    <td>
      Grazie a <b>Kimi (Moonshot AI)</b>, il nostro amico fondatore dell'Open Source, per sostenere questo progetto! Kimi è il laboratorio di IA alla base delle famiglie di modelli open-weight K2 e K3 — <b>Kimi K3</b> offre una finestra di contesto da 1M di token, visione nativa e capacità di programmazione di livello frontier a una frazione del prezzo dei modelli chiusi, e funziona immediatamente con Claude Code, Codex e tutti gli strumenti di programmazione supportati da OmniRoute.
      <br/><br/>
      <b>Cosa rende possibile il supporto di Kimi:</b> I crediti API di Kimi alimentano la pipeline di rilascio con validazione tramite IA di OmniRoute — la fase di <i>validazione del merge basata su Kimi K3</i> che esamina ogni pull request prima della pubblicazione — oltre allo sviluppo quotidiano delle funzionalità. Il supporto di prima classe a Kimi è disponibile su entrambi i canali: l'<a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">API di Kimi</a> diretta (<code>kimi-k3</code>) e il <a href="https://www.kimi.ai/code?aff=omniroute">piano di programmazione Kimi Code</a> (OAuth e chiave API). OmniRoute è inoltre il primo progetto open source brasiliano incluso nel programma di supporto di Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Ottieni una chiave API Kimi con il 15% di crediti extra →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Amico dell'Open Source"/>
    </td>
    <td>
      Grazie a <b>Cheaper Inference</b>, un amico dell'Open Source di OmniRoute, per sostenere questo progetto! Cheaper Inference è un gateway che classifica i modelli in base al costo e rivende 42 modelli frontier — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok e MiniMax — tramite un unico endpoint compatibile con OpenAI, instradando ogni richiesta al provider idoneo più economico senza mai applicare un prezzo superiore a quello di listino del produttore del modello.
      <br/><br/>
      <b>Supporto di prima classe in OmniRoute:</b> Chat Completions, l'endpoint nativo <code>/v1/responses</code>, visione, chiamate agli strumenti e 3 modelli di immagini (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, raggiungibili come <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Ottieni una chiave API →</b></a>
    </td>
  </tr>
</table>

<sub>I link contrassegnati con <code>aff=omniroute</code> sono link partner. Finanziano il progetto senza costi aggiuntivi per te.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Promozioni degli affiliati</b> — coupon di registrazione gratuiti dei provider che non ci sponsorizzano (fai clic per espandere)</sub></summary>

<sub><i>Questa sezione è riservata esclusivamente ai codici referral/coupon. Le partnership sponsorizzate si trovano sopra, in <b>🤝 Supportato dai nostri amici dell'Open Source</b>. OmniRoute non ha alcuna sponsorizzazione o partnership con i provider elencati qui — questi sono coupon pubblici che chiunque può utilizzare.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Link referral (sito ufficiale: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>credito giornaliero di $25 per il check-in</b>; le registrazioni con un codice invito ricevono altri $50 (verificato il 2026-11-28; server gratuito, aspettati una latenza maggiore — ideale per i test, non per la produzione). Supporto di prima classe in OmniRoute dalla <b>v3.8.50</b>: Chat Completions, il formato wire compatibile con Anthropic e il percorso compatibile con OpenAI. L'elenco pubblico dei modelli mostra attualmente <code>gpt-6.1-sol</code> e <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Registrati →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Link affiliato — OmniRoute non ha alcuna sponsorizzazione o partnership con questo provider.</i></sub>
    </td>
  </tr>
</table>

<sub>Conosci un altro provider con un generoso coupon di registrazione gratuito utile agli utenti di OmniRoute? Apri una issue e lo aggiungeremo qui.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## Sostieni OmniRoute

OmniRoute è distribuito con licenza MIT e viene mantenuto apertamente. Se ti fa risparmiare tempo o denaro, questi sono i modi per contribuire a mantenerlo indipendente. Le sponsorizzazioni non influenzano mai il routing: acquistano visibilità, non posizionamento.

<table>
  <tr><th align="left">Metodo</th><th align="left">Ideale per</th><th align="left">Link</th></tr>
  <tr><td nowrap><b>Metti una stella al repository</b></td><td>Gratuito e aiuta la visibilità</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Metti una stella a OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Contributo una tantum o mensile. Nessuna commissione della piattaforma sulle sponsorizzazioni provenienti da account personali</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Piccola mancia una tantum, senza registrazione per il donatore</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Piccolo gesto informale</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Ricorrente, gestito da un'organizzazione non profit</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>aziende, fatture</sub></td><td>Apertura prossima: il collettivo è in attesa dell'approvazione dell'host fiscale e non accetta ancora contributi</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brasile)</td><td>Immediato, senza commissioni</td><td>Codice e QR sotto</td></tr>
  <tr><td nowrap><b>Crypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero in arrivo)</td><td>Indirizzi sotto</td></tr>
</table>

### Sponsorizzazione come azienda

Le aziende possono sponsorizzare oggi da un account di un'organizzazione GitHub tramite GitHub Sponsors, che offre la fatturazione tramite fattura per le organizzazioni. La [pagina Open Collective](https://opencollective.com/omniroute) è configurata per le aziende che necessitano di fatture e rendicontazione pubblica, ma sarà aperta solo dopo l'approvazione da parte di un host fiscale. Il trattamento fiscale dipenderà da tale host e dal tuo Paese. OmniRoute non garantisce che un contributo sia fiscalmente deducibile.

### PIX (Brasile)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="Codice QR PIX di OmniRoute"/>

Codice (casuale): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-incolla:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Crypto

<table>
  <tr><th align="left">Moneta</th><th align="left">Rete</th><th align="left"><img width="2000" height="0" alt=""> Indirizzo</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Indirizzo in arrivo</td></tr>
</table>

> [!IMPORTANT]
> Invia ogni moneta esclusivamente sulla rete indicata. Un trasferimento sulla rete sbagliata può causare la perdita dei fondi.

Hai trovato un bug o vuoi lasciare un feedback? Apri una [Discussione](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Note per gli sviluppatori:</strong> Il progetto potrebbe generare un file locale <code>.env</code> durante npm install/postinstall per comodità degli sviluppatori. Questo file viene intenzionalmente ignorato tramite <code>.gitignore</code> e non deve mai essere sottoposto a commit. Se viene sottoposto a commit per errore, ruota tutti i segreti esposti e rimuovi il file dalla cronologia. Consulta <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> per indicazioni sulla gestione dei file di ambiente locali e dei segreti.</p>

## OmniRoute Radar

Radar mantiene aggiornato il catalogo firmato dei piani gratuiti tra una release e l'altra. Il catalogo Radar attivo e il club delle offerte sono gratuiti. In cambio, chiediamo di lasciare una stella su GitHub. La sincronizzazione è facoltativa. Una volta attivata, OmniRoute scarica i feed firmati e il servizio dei feed vede il tuo indirizzo IP. OmniRoute invia il tuo token GitHub una volta per verificare la tua stella, quindi a ogni sincronizzazione invia il tuo ID utente GitHub e il tuo login. Votare su una promozione invia un ID di installazione casuale. Radar non riceve mai prompt, risposte, traffico dei modelli, credenziali dei provider o configurazioni dei provider ([cosa riceve Radar](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

I numeri riportati sopra provengono dal catalogo incluso in questa release. Radar può mostrare dati più recenti tra una release e l'altra. Ogni settimana vengono aggiunte nuove offerte e promozioni gratuite. Guarda il numero effettivo crescere su Radar.

**[Apri la pagina Radar →](https://radar.omniroute.online/)** · **[Come funziona Radar →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## Novità

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

Release più recente. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Regole di budget.** Imposta limiti di spesa per persona sui gruppi di chiavi API, con pool condivisi e override personali. Nulla cambia finché non crei una regola. [Regole di budget](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Modelli Claude 5.6.** Claude Opus 5.6 e Claude Sonnet 5.6 sono disponibili su Anthropic, Claude Code, Amazon Bedrock e Vertex AI. I modelli predefiniti restano invariati. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Ragionamento persistente.** Abilita la modalità Persistent su `/v1/responses` per Codex app-server e le connessioni con chiave API OpenAI, così una richiesta può continuare a ragionare per un massimo di 24 ore. In questa versione, usa lo streaming. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** Configura e avvia `omp` dalla CLI e scegli un modello per ciascuno dei suoi ruoli nella dashboard. [Integrazioni CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Ricerca e OCR.** Usa le API DeepSeek Search e Fetch oppure invia documenti a OCR.space, LlamaParse, Datalab, Unstructured e Nutrient. [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Voce e modelli locali.** La sintesi vocale aggiunge Azure AI Speech, Vercel AI Gateway e Ollama locale. Jan, KoboldCpp, GPT4All, SGLang e TabbyAPI si aggiungono come runtime di chat locali. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Operazioni.** Un webhook indica l'account che ha fallito l'autenticazione. Quando il server dispone di risorse insufficienti, le richieste in background vengono rifiutate prima di quelle interattive. [Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` per gli strumenti di coding, limiti di costi e token per chiave API, accesso opzionale con passkey, una pagina delle quote attivabile dai titolari delle chiavi, pianificazioni combinate basate sul tempo e un Radar che non richiede più una chiave supporter. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Preferenze dell'account per le combinazioni Auto, le strategie `expiry-first` e `jev`, combinazioni per endpoint, policy riutilizzabili per le chiavi API e accesso con ChatGPT o Microsoft 365 Copilot. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Dashboard riprogettata, centri di costo del team, Entra ID per l'accesso all'API, accesso alla dashboard con autenticazione a due fattori e manifest Kubernetes. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Modalità headless, filtri per l'individuazione dei modelli, associazione dei modelli per chiave, router Nadir e sidecar di compressione LLMLingua. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Instradamento con priorità agli abbonamenti, strategia `quota-weighted`, dashboard di orchestrazione, supporto linguistico ampliato e plugin OpenCode v2. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, catalogo Radar con partecipazione volontaria, delega della flotta OmniConductor e supporto per il collegamento dell'app desktop a un server in esecuzione. [Note di rilascio](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Consulta [CHANGELOG.md](CHANGELOG.md) per tutte le modifiche e [ROADMAP.md](../../../ROADMAP.md) per le attività pianificate.

<br/>

<a id="compatible-clis--coding-agents"></a>

## CLI compatibili e agent di coding

Il catalogo del dashboard elenca **39 integrazioni** (28 strumenti di coding e 11 agenti). Il manifest della CLI aggiunge Gemini CLI, che viene avviato con `omniroute run`, e quattro strumenti che può solo rilevare. Tra tutti, **8** vengono avviati con `omniroute run`, **12** possono essere configurati con `omniroute configure` e **16** dispongono di un comando `setup-*` dedicato. Scegli il percorso più adatto alle tue esigenze.

### Se vuoi avviare uno strumento con un solo comando

`omniroute run` avvia lo strumento con l'URL e la chiave di OmniRoute nel relativo ambiente. Non viene scritto nulla su disco.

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

# Oppure scegli interattivamente provider e modello e scrivi la configurazione dello strumento:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

Ogni comando rispetta il contesto remoto attivo (`omniroute connect <host>`). `--dry-run` stampa l'ambiente e gli argomenti esatti senza eseguire nulla, mentre `--api-key-env NAME` mantiene la chiave fuori dalla cronologia della shell. Qwen Code, Gemini CLI e Oh My Pi vengono eseguiti in una home temporanea che viene eliminata all'uscita. WhyCodes legge il proprio provider solo da `config.toml`, quindi esegui `setup-whycodes` una volta prima di `run whycodes`. → [Integrazioni CLI](docs/guides/CLI-INTEGRATIONS.md)

### Se vuoi che OmniRoute scriva la configurazione dello strumento

`omniroute configure <tool>` consente di scegliere un provider e un modello, quindi scrive il file di configurazione dello strumento. Tutti gli otto target di avvio lo supportano, oltre ai quattro strumenti riportati di seguito. Altri quattro strumenti dispongono invece di un comando `setup-*` dedicato.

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

| <img width="2000" height="0" alt=""> Strumento                                               | Comando                        | Cosa scrive                                            |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------ |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                                |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                                   |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                                |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                                  |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json                       |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                                      |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                            |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                                |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                         |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                                |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                          |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | profilo di autenticazione di 5dive                     |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nulla; stampa i passaggi per le impostazioni di Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON di importazione di Roo e puntatore autoImport     |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                             |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json di Zed                                   |

### Se il tuo strumento accetta solo un URL di base

Queste voci del catalogo hanno una guida specifica per strumento nella dashboard. Imposta l'URL di base compatibile con OpenAI o Anthropic dello strumento su `http://localhost:20128/v1` e usa una chiave API OmniRoute. Tre di questi strumenti (Factory Droid, Cursor Agent CLI e Warp AI) supportano solo parzialmente un URL di base personalizzato.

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

### Se il tuo strumento non dispone di un'impostazione per l'URL di base o viene solo rilevato

Questi strumenti non accettano un URL di base personalizzato. ZCode si connette tramite il relativo server applicativo locale, Antigravity e Kiro tramite le destinazioni MITM di OmniRoute, mentre Hermes dispone di una voce con la sola guida (usa Hermes Agent per configurare l'URL di base). Amp, Devin CLI, Qoder CLI e Windsurf vengono rilevati sul computer, ma non sono presenti nel catalogo.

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

### È stato segnalato come funzionante anche

deyin.ai e Zoo Code non sono presenti nel catalogo o nel manifest della CLI. Configurali come client generici compatibili con OpenAI.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>I riquadri con testo grigio indicano gli strumenti la cui icona non è archiviata in questo repository; sono segnaposto, non i loghi dei progetti. Configurazione per strumento → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Pacchetti OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, installato da `omniroute setup opencode`) e [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Il precedente `@omniroute/opencode-provider` è deprecato.</sub>

<a id="ai-providers"></a>

## 541 provider di IA, 78 con accesso gratuito

Ogni numero conta qualcosa di diverso. Nessuno viene sommato a un altro.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="Cosa conta ogni numero. 541 provider registrati. Oltre 140 contrassegnati con un'offerta gratuita. 78 con accesso gratuito: 75 con una chiave API, 1 senza chiave, 2 tramite un account di uno strumento e 0 tramite una chat web. 369 righe del catalogo con accesso gratuito, 311 modelli gratuiti distinti, 40 provider ricorrenti o senza chiave e 34 pool con una quota pubblicata. ~11,8 miliardi di token gratuiti al mese sommando ogni riga del catalogo, incluse le offerte terminate; ~135 milioni al mese contando ogni quota condivisa una sola volta." />

<sub>Catalogo delle chat: elenchi statici di modelli provenienti da 255 provider, 3.335 coppie provider/modello, 1.614 ID di modelli grezzi distinti.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### Ogni principale laboratorio — tramite un unico endpoint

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

<sub>18 dei 541 provider registrati mostrati. Consultali tutti nella [Guida di riferimento dei provider](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

<a id="free-every-day-or-month"></a>

### Gratis ogni giorno o mese

Questi provider offrono accesso gratuito ricorrente o senza chiave.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Ricorrente<br/>Kilo Auto Free, Tencent Hy3<br/>12 modelli gratuiti, nessun limite token pubblicato</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>Ricorrente<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Circa 200 richieste/giorno</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Ricorrente<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Nessun limite token pubblicato</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Ricorrente<br/>ERNIE 4.0 8K<br/>Nessun limite token pubblicato</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>Senza chiave<br/>24 modelli, nessuna chiave<br/>L'accesso anonimo è soggetto a disponibilità</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>Giornaliero<br/>9 modelli<br/>10K Neurons/giorno</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Ricorrente<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Circa 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Giornaliero<br/>Modelli <code>:free</code><br/>Una ricarica una tantum di $10 aumenta il limite a 1.000 richieste/giorno</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Ricorrente<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Con limite di frequenza, nessun limite token pubblicato</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Giornaliero<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Limite giornaliero per modello</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Mensile<br/>Famiglia Command A<br/>Circa 800K token/mese</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Mensile<br/>morph-v3-large, morph-v3-fast<br/>200 richieste/mese</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### Crediti di prova e di registrazione

Queste prove e questi crediti di registrazione sono offerte una tantum che si esauriscono o scadono.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Credito una tantum di $5, valido 30 giorni. È richiesta una carta.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Crediti di registrazione su 9 modelli</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Modelli da $0 elencati da SiliconFlow<br/>Credito di $1, più modelli da $0 dopo la verifica dell'identità</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M token alla registrazione, nessuna carta</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Credito iniziale di $1</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Credito di prova di $1–5</sub></td>
  </tr>
</table>

I limiti e i requisiti di idoneità dei provider possono cambiare; verifica il provider prima di fare affidamento su una quota. Catalogo completo → [Riferimento dei provider](docs/reference/PROVIDER_REFERENCE.md) · Limiti, pool e calcolo del budget → [Livelli gratuiti](docs/reference/FREE_TIERS.md) · Utilizzo in tempo reale → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## Dove viene eseguito OmniRoute

> Un server, molti ambienti: un'installazione globale di npm, un container, un'app desktop, la barra dei menu di macOS o un telefono Android. I client possono quindi connettersi dal browser, da VS Code o da OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="download npm al mese"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Download Docker combinati di diegosouzapw/omniroute e cheaperinference/omniroute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="Download degli asset delle release di GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Versione di OmniCopilot su Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="Download dei DMG di OmniRouteTray"/></a>
</p>

### Eseguire il server

<table>
  <tr><th align="left">Piattaforma</th><th align="left">Installazione</th><th align="left">Note</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS e Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> o <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> e <code>linux/arm64</code>. Le immagini precedenti e il canale <code>next</code> restano su <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> o Quadlet</td><td align="left">Unità pronte all'uso in <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Server headless / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Solo API, dashboard disattivata. Bundle Compose con configurazione di sicurezza avanzata in <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>App desktop (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Scarica dalle release</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel e Apple Silicon), Linux <code>.AppImage</code> e <code>.deb</code> (x64 e arm64)</td></tr>
  <tr><td align="left" nowrap><b>Area di notifica dalla CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows e Linux con interfaccia grafica. Il menu dell'area di notifica apre la dashboard e i log, attiva o disattiva l'avvio automatico e arresta il server</td></tr>
  <tr><td align="left" nowrap><b>Barra dei menu di macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">App della community. Supervisiona e aggiorna automaticamente il server. Apple Silicon, macOS 13+. <a href="#omniroutetray">Dettagli sotto</a></td></tr>
  <tr><td align="left" nowrap><b>Tray Linux (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">Installa dal relativo repository</a></td><td align="left">App della community. Widget per KDE Plasma 6, oltre a un tray Qt per GNOME, XFCE e i window manager tiling. Supervisiona il server e mostra quote e log. Testata dal suo autore su KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Non richiede root. Richiede Node 22.x o 24.x+ e gli strumenti di compilazione per i moduli nativi. Disattiva l'ottimizzazione della batteria per mantenerlo in esecuzione</td></tr>
  <tr><td align="left" nowrap><b>Dal codice sorgente</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Sperimenta con il codice e contribuisci</td></tr>
</table>

> [!NOTE]
> **Node.js è il runtime supportato.** Un percorso di compatibilità fornito senza garanzie consente a `bun install -g omniroute` di avviarsi su `bun:sqlite`, senza la stessa garanzia di supporto.

### Connettersi a un server in esecuzione

<table>
  <tr><th align="left">Client</th><th align="left">Come</th><th align="left">Note</th></tr>
  <tr><td align="left" nowrap><b>Browser / PWA</b></td><td align="left" nowrap>Apri la dashboard → "Aggiungi alla schermata Home" / "Installa app"</td><td align="left">Android, iOS e Chrome/Edge desktop. Funziona a schermo intero e memorizza nella cache gli asset statici; il server deve rimanere raggiungibile per il routing</td></tr>
  <tr><td align="left" nowrap><b>Chat di Copilot in VS Code</b></td><td align="left" nowrap>Installa l'estensione <b>OmniCopilot</b></td><td align="left">Modelli OmniRoute nel selettore nativo della chat di Copilot. <a href="#omnicopilot">Dettagli sotto</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> o <code>@omniroute/opencode-provider</code></td><td align="left">Scrive la configurazione del provider di OpenCode per il tuo gateway</td></tr>
</table>

### Panoramica della distribuzione

Raccolta il 2026-12-23.

| Metrica                                           |  Conteggio | Ambito                                                                                                      |
| ------------------------------------------------- | ---------: | ----------------------------------------------------------------------------------------------------------- |
| download npm, ultimi 30 giorni                    |   249,000+ | `omniroute`, nei 30 giorni precedenti alla data di raccolta                                                 |
| download Docker, entrambe le immagini             | 2,688,000+ | `diegosouzapw/omniroute` e `cheaperinference/omniroute`, da febbraio 2026                                   |
| Tutti i download degli asset delle release GitHub |   775,000+ | Installer, manifest di aggiornamento, archivi del codice sorgente, SBOM e pacchetti opzionali               |
| Membri Discord                                    |      2,578 | Membri del server Discord del progetto                                                                      |
| Membri Telegram                                   |      2,414 | Membri del gruppo Telegram del progetto                                                                     |
| Follower WhatsApp                                 |        379 | Follower del canale WhatsApp del progetto                                                                   |
| Download npm dalla prima pubblicazione            | 1.450.000+ | `omniroute`, 14 febbraio – 15 novembre 2026                                                                 |
| Pull Docker, immagine storica                     |  2.167.893 | `diegosouzapw/omniroute`, febbraio – 29 novembre 2026                                                       |
| Pull Docker, immagine dell'organizzazione         |      7.906 | `cheaperinference/omniroute`, l'immagine ufficiale, 16 – 29 novembre 2026                                   |
| Download degli installer desktop                  |   201.000+ | Asset delle release che terminano in `.exe`, `.dmg`, `.AppImage` o `.deb`, 283 release, al 16 novembre 2026 |
| OmniCopilot, Visual Studio Marketplace            |    54.400+ | Statistica Marketplace `install`, al 2 dicembre 2026                                                        |
| OmniCopilot, Open VSX                             |    23.800+ | `downloadCount` di Open VSX, al 2 dicembre 2026                                                             |
| Download DMG di OmniRouteTray                     |     1.600+ | Tutte le release di `zoispag/omniroute-tray`, al 16 novembre 2026                                           |

<sub>Il raccoglitore aggiorna quotidianamente le prime sei righe, mentre ogni riga restante è un'indagine manuale datata nella propria cella Ambito. Download, installazioni e pull non corrispondono a utenti unici, e membri e follower vengono conteggiati per canale. Ogni riga mantiene il proprio ambito, quindi le righe non vengono sommate. Fonti: API dei download npm, API Docker Hub, API GitHub Releases, conteggi dei membri da Discord, Telegram e WhatsApp, API della galleria Visual Studio Marketplace, API Open VSX. I badge sopra si aggiornano in tempo reale.</sub>

<sub>Guide: [Docker](docs/guides/DOCKER_GUIDE.md) · [Modalità headless](../../guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Tray nella barra dei menu](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute nella chat Copilot nativa di VS Code

> Nessuna nuova barra laterale e nessuna nuova interfaccia di chat. Ogni modello di chat servito da OmniRoute appare nel **selettore dei modelli di Copilot Chat che già utilizzi**, mentre la modalità agente di Copilot, le chiamate agli strumenti, i server MCP e le istruzioni personalizzate continuano a funzionare sul modello selezionato.

Installa **OmniCopilot**, avvia il server OmniRoute (l'estensione utilizza `http://localhost:20128` per impostazione predefinita), quindi apri Copilot Chat → selettore dei modelli → **Gestisci modelli…** → **OmniRoute** e seleziona i modelli desiderati. Nell'editor puoi anche aprire la vista **Estensioni**, cercare **"OmniRoute"** e fare clic su **Installa**.

<table>
  <tr><th align="left">Store</th><th align="left">Installazione</th><th align="left">Editor</th><th align="right">Snapshot, 2 dic 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stabile e Insiders</td><td align="right">54.400+ installazioni</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23.800+ download</td></tr>
</table>

<sub>Release corrente su entrambi gli store: <b>1.5.5</b> (pubblicata il 13 dicembre 2026). Le installazioni dal Marketplace e i download da Open VSX sono metriche diverse e non vengono sommati. Un fork deve implementare l'API dei chat provider di VS Code affinché i modelli vengano visualizzati.</sub>

<table>
  <tr><th align="left">Funzionalità</th><th align="left">Cosa offre</th></tr>
  <tr><td align="left" nowrap><b>Modalità agente e chiamate agli strumenti</b></td><td align="left">Funziona sull'API nativa dei provider di modelli linguistici di VS Code, quindi la modalità agente, gli strumenti, i server MCP e le istruzioni di Copilot funzionano senza modifiche. I nomi degli strumenti MCP di oltre 64 caratteri vengono accorciati durante la trasmissione e ripristinati</td></tr>
  <tr><td align="left" nowrap><b>Visione</b></td><td align="left">I modelli contrassegnati come compatibili con la visione nel catalogo OmniRoute accettano allegati immagine nella chat</td></tr>
  <tr><td align="left" nowrap><b>Ragionamento in streaming</b></td><td align="left">I modelli di ragionamento mostrano il proprio ragionamento sopra la risposta durante lo streaming. In VS Code 1.120+, un menu <b>Sforzo di ragionamento</b> invia <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Prezzi e combinazioni nel selettore</b></td><td align="left">Ogni modello mostra il proprio prezzo e la finestra di contesto. Le combinazioni OmniRoute vengono visualizzate come modelli, con la relativa strategia e i passaggi</td></tr>
  <tr><td align="left" nowrap><b>Connessione e utilizzo</b></td><td align="left">Punto nella barra di stato, percentuale del limite giornaliero e pannello della barra delle attività con la spesa della tua chiave e le quote dei provider (richiede un server OmniRoute versione 3.8.50 o successiva)</td></tr>
  <tr><td align="left" nowrap><b>Chiavi protette</b></td><td align="left">La chiave API in SecretStorage di VS Code (portachiavi del sistema operativo), associata al server per cui è stata salvata. Chiave opzionale per area di lavoro</td></tr>
  <tr><td align="left" nowrap><b>CLI di codifica</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> scrive i profili OmniRoute per Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode e altri</td></tr>
  <tr><td align="left" nowrap><b>Dashboard in una scheda</b></td><td align="left">Apre la dashboard di OmniRoute in una scheda dell'editor quando il server è stato compilato con <code>DASHBOARD_ALLOW_EMBED=vscode</code>; altrimenti la apre nel browser</td></tr>
  <tr><td align="left" nowrap><b>42 lingue</b></td><td align="left">L'interfaccia dell'estensione segue la lingua di visualizzazione di VS Code</td></tr>
</table>

> [!NOTE]
> **Requisiti.** OmniCopilot richiede **VS Code 1.104+**. A partire da **VS Code 1.122**, i modelli dei provider funzionano senza un accesso a GitHub o un piano Copilot; le versioni precedenti richiedono anche un piano Copilot con accesso effettuato. I completamenti inline e le funzionalità basate sugli embeddings restano al di fuori dell'API dei provider e richiedono ancora GitHub Copilot. Con Copilot Business/Enterprise, gli amministratori possono disabilitare i provider di modelli di terze parti. L'utilizzo upstream segue i prezzi e le quote propri di ciascun provider.

<sub>Fonte, problemi e release: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Configurazione, conteggi nel selettore, scheda della dashboard e risoluzione dei problemi: [guida di VS Code Copilot Chat](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute nella barra dei menu di macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** mantiene `omniroute serve` in esecuzione dalla barra dei menu: avvia il server, lo mantiene attivo tra i riavvii e lo aggiorna direttamente, senza lasciare aperto alcun terminale. Sviluppato con [Tauri v2](https://v2.tauri.app/), include un proprio runtime Node 24 firmato e un'installazione di OmniRoute gestita dall'app, e condivide la configurazione e il database esistenti in `~/.omniroute/`.

<table>
  <tr><th align="left">Funzionalità</th><th align="left">Cosa fa</th></tr>
  <tr><td align="left" nowrap><b>Supervisione del server</b></td><td align="left">Avvia <code>omniroute serve</code> o adotta un'istanza già in esecuzione; riavvio con un clic</td></tr>
  <tr><td align="left" nowrap><b>Stato del gateway</b></td><td align="left">Provider attivi, latenza p95, frequenza della cache dei prompt e interruttori di circuito aperti in un'unica riga di stato</td></tr>
  <tr><td align="left" nowrap><b>Quote</b></td><td align="left">Barre delle quote dei provider e limiti delle sessioni/settimane Claude con conto alla rovescia del ripristino, mostrati come % rimanente o % utilizzata; nascondi gli account che non ti servono</td></tr>
  <tr><td align="left" nowrap><b>Costi e andamento</b></td><td align="left">Spesa per Oggi, Ieri, 1G, 7G o 30G, in dollari o token, oltre a uno sparkline dell'utilizzo negli ultimi 30 giorni</td></tr>
  <tr><td align="left" nowrap><b>Aggiornamento automatico</b></td><td align="left">Installa direttamente le nuove release di OmniRoute: installazione preparata, sostituzione atomica, ripristino in caso di errore. Segnala anche una release più recente di OmniRouteTray</td></tr>
  <tr><td align="left" nowrap><b>Diagnostica, log, dashboard</b></td><td align="left">Diagnostica con un clic, log del server e dashboard dal collegamento alla porta</td></tr>
  <tr><td align="left" nowrap><b>Solo barra dei menu, avvio all'accesso</b></td><td align="left">Nessuna icona nel Dock; segue lo spazio attivo, incluse le app a schermo intero; avvio opzionale all'accesso</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura o versione successiva. Ultima release <b>v0.1.22</b>; <b>oltre 1.600 download DMG</b> tra le release al 16 novembre 2026. Preferisci un download? Scarica il file <code>.dmg</code> dalla sezione <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a>; la build è firmata ad hoc, quindi esegui una volta <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> (Homebrew lo fa automaticamente).<br/>Un progetto della community di <a href="https://github.com/zoispag">@zoispag</a> (MIT), non una release ufficiale di OmniRoute.</sub>

<br/>

<a id="private--local-first"></a>

## Privato e local-first

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Privato e local-first — il gateway e il piano di controllo di OmniRoute vengono eseguiti sulla tua macchina. I prompt vengono inviati al provider upstream selezionato per ogni richiesta; OmniRoute non aggiunge alcun passaggio di elaborazione dei prompt ospitato e la telemetria è disabilitata per impostazione predefinita; i controlli predefiniti degli aggiornamenti e del catalogo sono di sola lettura. Le credenziali vengono crittografate a riposo con AES-256-GCM quando STORAGE_ENCRYPTION_KEY è impostata (la CLI, gli script di avvio, l'immagine Docker e l'app desktop la generano alla prima esecuzione); senza la chiave vengono archiviate in testo normale; i controlli includono la limitazione delle API key, il filtraggio degli IP, i limiti di frequenza, le protezioni contro la prompt injection, la rimozione degli header upstream, la redazione opzionale dei dati personali, gli errori sanificati e un audit trail SQLite locale. OmniRoute è rilasciato con licenza MIT e può essere ospitato autonomamente."/>

<sub>📖 [Autorizzazione](docs/architecture/AUTHZ_GUIDE.md) · [Misure di protezione](docs/security/GUARDRAILS.md) · [Conformità](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## CLI completo, MCP e A2A

> OmniRoute include un client a riga di comando con **91 comandi e gruppi di comandi di primo livello** (754 comandi contando i sottocomandi), un **server MCP con 129 strumenti e 34 ambiti** e un **agente A2A con 6 competenze**. Script, terminali e agenti AI possono operare tutti sullo stesso gateway.

<a id="a-real-cli-not-just-start"></a>

### Una vera CLI, non solo `start`

```bash
omniroute                 # avvia il gateway e il dashboard (porta 20128)
omniroute setup           # procedura guidata per la prima esecuzione
omniroute repl            # chat interattiva nel terminale (/model /combo /skill /memory)
omniroute chat "hello"    # prompt una tantum; legge anche da --file o --stdin
omniroute doctor          # controlla la configurazione, il database, le porte, il runtime Node e le dipendenze native
```

Il flag globale `--output table|json|jsonl|csv` rende gli stessi comandi utilizzabili da script e CI.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### Modalità remota: la CLI sul tuo portatile, OmniRoute su un server

Accedi una volta a un server remoto. La CLI lo salva come **contesto** e i comandi successivi vengono eseguiti su quel server finché non torni indietro.

```bash
omniroute connect omniroute.example.com          # richiede la password e salva un token con ambito limitato come contesto
omniroute models                                 # viene eseguito sul server remoto
omniroute configure codex                        # seleziona un modello remoto e scrive un profilo Codex locale
omniroute tokens create --name ci --scope read   # crea un token più limitato per un'altra macchina
omniroute contexts use default                   # torna al server locale
```

| Ambito del token | <img width="2000" height="0" alt=""> Cosa consente                                    |
| ---------------- | ------------------------------------------------------------------------------------- |
| `read`           | Elencare e ispezionare: modelli, stato, log, utilizzo                                 |
| `write`          | `read` più configurare e applicare: configurazione del client, chiavi, configurazione |
| `admin`          | `write` più gestire: token, provider, servizi, policy                                 |

A un host semplice vengono aggiunti `http://` e la porta 20128; passa un URL completo `https://` quando il server si trova dietro TLS. Le route che possono generare processi rimangono solo loopback, indipendentemente dal token.
<sub>[Guida alla modalità remota](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="Demo animata del terminale della CLI di OmniRoute che esegue omniroute providers list, omniroute combo list e omniroute health con dati di esempio, su un ticker dei 91 comandi e gruppi di primo livello: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate e altri."/>

</div>

<a id="connect-an-agent"></a>

### Connettere un agente

Un agente, o il tuo codice, può gestire il routing, i provider, le combinazioni, la cache, la compressione e la memoria tramite una qualsiasi di queste interfacce. I percorsi HTTP vengono forniti dal gateway, per impostazione predefinita all'indirizzo `http://localhost:20128`.

| Interfaccia            | Endpoint o comando         | Utilizzalo per                                                                           |
| ---------------------- | -------------------------- | ---------------------------------------------------------------------------------------- |
| MCP su stdio           | `omniroute --mcp`          | Claude Desktop, Cursor e altri client MCP locali                                         |
| MCP su Streamable HTTP | `/api/mcp/stream`          | Client MCP remoti: 129 strumenti, 34 ambiti, ogni chiamata scritta nel registro di audit |
| MCP su SSE             | `/api/mcp/sse`             | Client che utilizzano ancora il trasporto SSE                                            |
| Individuazione A2A     | `/.well-known/agent.json`  | Agent Card: comunica agli altri agenti cosa può fare OmniRoute                           |
| Esecuzione A2A         | `POST /a2a`                | Attività JSON-RPC 2.0, sincrone o trasmesse in streaming tramite SSE, su 6 competenze    |
| API REST               | `/v1/*`                    | Chat, Responses, embedding, immagini, audio e OCR compatibili con OpenAI                 |
| Webhook                | `/api/webhooks`            | Eventi verso Slack, Discord, Telegram o qualsiasi URL con firma HMAC                     |
| CLI remota             | `omniroute connect <host>` | Gestire un'istanza remota con token di accesso con ambito limitato                       |

Le sei competenze A2A sono `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` e `list-capabilities`.

**Prima di connetterti:**

- **MCP su HTTP è disabilitato all'avvio.** Attivalo con `omniroute mcp enable --transport streamable-http` o dalla pagina Endpoints del dashboard. È attivo un solo trasporto HTTP alla volta: `streamable-http` fornisce `/api/mcp/stream`, mentre `sse` fornisce `/api/mcp/sse`.
- **A2A è disabilitato all'avvio.** Abilitalo dalla pagina Endpoints del dashboard. `POST /a2a` segue quindi le stesse regole per le chiavi API di `/v1`.
- **MCP remoto richiede una chiave appropriata.** `/api/mcp/*` risponde solo al loopback per impostazione predefinita. Da un altro host, invia una chiave con `manage` o `admin` (tutti gli strumenti), oppure con `mcp:connect` più gli ambiti degli strumenti necessari. Per le chiavi senza `manage`/`admin`, gli ambiti degli strumenti vengono sempre applicati.

```bash
# Fornisci a Claude Code il set di strumenti OmniRoute tramite MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[Server MCP](docs/frameworks/MCP-SERVER.md) · [Server A2A](docs/frameworks/A2A-SERVER.md) · [Protocolli degli agenti](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhook](docs/frameworks/WEBHOOKS.md) · [Livelli di protezione delle route](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## Risparmia il 15–95% dei token — automaticamente

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### Come funziona — pipeline, architettura e calcolo del risparmio

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="Pipeline di compressione OmniRoute: una richiesta client illustrativa di 10.000 token passa attraverso 13 motori componibili — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra e OmniGlyph — e può raggiungere il provider con circa 1.080 token nell'esempio impilato documentato. Il contenuto strutturato è protetto da guardie di conservazione e controlli di fedeltà per ogni passaggio; le modalità esplicitamente lossy o sperimentali possono trasformare il contenuto idoneo."/>

La combinazione impilata predefinita esegue `RTK → Caveman`. Quando entrambi agiscono sullo stesso payload di strumento/contesto, i risparmi si sommano:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

I blocchi di codice, gli URL, il JSON e i dati strutturati sono **sempre protetti** dal motore di conservazione.

> **Perché usare molti token quando ne bastano pochi?** Ogni richiesta passa attraverso la pipeline di compressione di OmniRoute **in modo trasparente** — senza modifiche al client. Ora è una **catena di 13 motori componibili** che vengono eseguiti in ordine e combinati liberamente per ogni configurazione di routing — basandosi sulle idee di [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ oltre 90K), [LLMLingua-2](https://github.com/microsoft/LLMLingua) e [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### La catena di 13 motori

I motori vengono eseguiti nell'ordine della pipeline; ciascuno può essere attivato o disattivato e configurato indipendentemente per ogni combinazione:

<table>
  <tr><th align="center">#</th><th align="left">Motore</th><th align="left">Cosa fa</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Elimina i contenuti ripetuti tra i turni (indirizzati dal contenuto, tra turni)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Archivia i blocchi di grandi dimensioni dietro marcatori di recupero, caricandoli su richiesta</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Riduzione degli spazi bianchi e degli URL delle immagini (baseline leggera sulla latenza)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Filtraggio intelligente dei risultati degli strumenti, deduplicazione e troncamento (consapevole dei comandi)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON prima di tutto senza perdita + compressione diagnostica limitata per output di shell/patch/ricerca/build (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Compattazione senza perdita dei dati tabellari negli array JSON (~30%) tramite un codec <b>GCF</b> incluso nel progetto</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Valutazione estrattiva delle frasi rispetto all'ultima richiesta dell'utente</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Compressione della prosa basata su regole (~65–75% sull'output)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Riepilogo + invecchiamento progressivo dei turni precedenti</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Potatura semantica ML tramite MobileBERT ONNX — sicura per il codice, asincrona</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Potatura euristica dei token con un livello opzionale basato su un modello di piccole dimensioni (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Codifica sperimentale del contesto come immagine per Claude Fable 5, misurata sul collegamento Anthropic diretto; i transformer GPT 5.6 restano in modalità fail-closed in attesa delle ricevute del provider. Quattro profili di compressione (predefinito aggressivo, bilanciato, sicuro per il codice, passthrough) (il più aggressivo; opt-in)</td></tr>
</table>

I blocchi di codice, gli URL e i dati strutturati vengono **sempre conservati** byte per byte. Le **preimpostazioni con un clic** combinano i motori:

<table>
  <tr><th align="left">Modalità</th><th align="left">Risparmio</th><th align="left"><img width="2000" height="0" alt=""> Ideale per</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Impostazione predefinita sicura sempre attiva</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Programmazione quotidiana</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Sessioni lunghe con molti strumenti</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Risparmio massimo</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Output di shell/test/build/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Prompt misti + log degli strumenti</td></tr>
</table>

**Esempio reale — modalità Standard:**

> **Prima (69 token):** _"Il motivo per cui il tuo componente React esegue nuovamente il rendering è probabilmente che stai creando un nuovo riferimento a un oggetto a ogni ciclo di rendering. Quando passi un oggetto inline come prop, il confronto superficiale di React lo considera ogni volta un oggetto diverso, attivando così un nuovo rendering. Consiglierei di usare useMemo per memorizzare l'oggetto."_
>
> **Dopo (19 token):** _"Nuovo riferimento all'oggetto a ogni rendering. Prop oggetto inline = nuovo riferimento = nuovo rendering. Avvolgilo in useMemo."_
>
> **Stessa risposta. Il 72% di token in meno. Nessuna perdita di precisione.** ✅

**Esempio PT-BR — modalità [Troglodita](https://github.com/leninejunior/troglodita):**

> **Prima (42 token):** _"Il problema è che il componente esegue nuovamente il rendering perché a ogni ciclo di rendering viene creata una nuova referenza a un oggetto. Consiglierei di usare useMemo."_
>
> **Dopo (12 token):** _"Rerender: nuova ref a ogni ciclo (oggetto inline ricreato). Usare `useMemo`."_
>
> **Stessa risposta. ~70% di token in meno. Precisione tecnica intatta.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### Oltre i motori — stili di output, la manopola adattiva e il controllo per richiesta

Definisci la forma della risposta, scegli come indirizzare la finestra di contesto del modello oppure seleziona un piano di compressione per ogni richiesta.

#### Stili di output

| Stile                                    | <img width="2000" height="0" alt=""> Cosa fa                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Prosa concisa                            | Riduce riempitivi e formulazioni caute preservando i dettagli tecnici.                            |
| Meno codice                              | Richiede la modifica funzionante più piccola e riutilizza il codice esistente.                    |
| Ponytail (svogliato sviluppatore senior) | Verifica cosa può essere riutilizzato o rimosso e richiede una correzione della causa principale. |
| Ho l'ADHD (prima l'azione)               | Inizia dall'azione, numera i passaggi e termina con un unico prossimo passo concreto.             |
| CJK conciso (文言)                       | Usa il cinese classico conciso. Disponibile per `zh`.                                             |

Ogni stile ha le intensità `lite`, `full` e `ultra`. Aggiungi uno stile con una voce nel registro degli stili di output.

#### Budget di contesto adattivo

| Impostazione | Opzioni                                                                                                                                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Policy       | `reserve-output` (predefinita) riserva spazio per la risposta e un margine di sicurezza. `percentage` usa una parte della finestra di contesto. `absolute` imposta un obiettivo fisso in token.                         |
| Modalità     | `floor` può aumentare il piano selezionato per adattarlo alla finestra di contesto. `replace-autotrigger` usa il budget per l'aumento automatico. `off` mantiene l'attivazione automatica basata sulla soglia di token. |

#### Dove viene decisa la compressione

| Ordine | <img width="2000" height="0" alt=""> Origine                                      |
| ------ | --------------------------------------------------------------------------------- |
| 1      | Intestazione di richiesta `x-omniroute-compression` riconosciuta                  |
| 2      | Override della combinazione di routing                                            |
| 3      | Profilo nominato attivo                                                           |
| 4      | Budget di contesto adattivo o attivazione automatica basata sulla soglia di token |
| 5      | Impostazione predefinita del pannello di compressione                             |
| 6      | Disattivata quando non si applica alcun piano                                     |

L'interruttore globale della compressione ha la precedenza su questa tabella. L'intestazione di risposta `X-OmniRoute-Compression` restituisce `<mode>; source=<source>`.

[Guida alla compressione](docs/compression/COMPRESSION_GUIDE.md) · [Compressione RTK](docs/compression/RTK_COMPRESSION.md) · [Motori di compressione](docs/compression/COMPRESSION_ENGINES.md)

L'harness di valutazione facoltativo (`npm run eval:compression`) confronta la fedeltà delle risposte e il risparmio di token su un corpus fisso.

<br/>

<a id="quick-start"></a>

# Avvio rapido

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="Avvio rapido di OmniRoute in sei passaggi. Verifica con node --version di avere Node.js 22.22.2 o successivo nella serie 22.x, oppure 24.x, 25.x o 26.x. Esegui npm install -g omniroute, quindi omniroute. Apri il dashboard all'indirizzo http://localhost:20128, imposta una password e collega un provider. In API Keys, crea una chiave OmniRoute e salvala quando viene mostrata. Invia una richiesta POST a /v1/chat/completions con il modello auto. GET /v1/models elenca ciò che la tua chiave può raggiungere. Esegui omniroute configure codex o omniroute run claude --model auto per collegare il tuo strumento di programmazione.">

<sub>Intervallo Node.js da <code>engines.node</code> in <a href="../../../package.json">package.json</a>. Senza una password del dashboard non puoi aggiungere provider durante la configurazione. Configurazione manuale dello strumento: <a href="docs/guides/CLI-INTEGRATIONS.md">Integrazioni CLI</a>.</sub>

**Prima richiesta**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Verifica quali modelli può raggiungere la tua chiave**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Impostazioni manuali dello strumento**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Scelta di un provider.** Scegline uno i cui termini e la cui quota attuali siano adatti al tuo caso d'uso. I piani gratuiti possono richiedere registrazione, approvazione o un metodo di pagamento. Consulta la [Guida ai piani gratuiti](docs/getting-started/FREE-TIERS-GUIDE.md); la disponibilità senza chiave non è garantita e i provider contrassegnati con `tos: avoid` sono esclusi da `auto` per impostazione predefinita.

> [!TIP]
> **Avvisi durante l'installazione.** `npm warn ERESOLVE` e gli avvisi relativi alle dipendenze peer [sono innocui](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Installazione con gli hook del ciclo di vita bloccati.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> L'albero delle dipendenze del consumer npm fornisce la precompilazione SQLite, il binding wreq specifico della piattaforma
> e il runtime CPU ONNX opzionale. Se archiviate già le credenziali CLI nel portachiavi di sistema,
> eseguite `omniroute runtime repair --keytar` per preparare esplicitamente quel binding. Consultate la [risoluzione dei problemi relativi all'installazione npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web e altri provider basati sui cookie web.** Il pacchetto npm include Playwright, ma non il relativo binario Chromium. Consultate la nota sulla [configurazione di Chromium per Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) prima di effettuare la prima richiesta a un provider web.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Altri metodi di installazione</b><br/>
      Docker, sorgente, pnpm, Arch Linux e l'app desktop.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Guida alla configurazione → Metodi di installazione</a> · <a href="docs/guides/DOCKER_GUIDE.md">Guida a Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Qualcosa non funziona?</b><br/>
      <code>omniroute doctor</code> controlla il database e l'endpoint di integrità del server.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Risoluzione dei problemi</a></sub>
    </td>
  </tr>
</table>

**Client che non possono inviare intestazioni personalizzate**

OmniRoute espone anche alias di compatibilità con token:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Utilizzate questi alias solo per i client che non possono allegare `Authorization: Bearer ...`. L'autenticazione tramite intestazione resta la modalità preferita.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## Altri metodi di installazione — Docker, sorgente, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` segue la versione SemVer stabile **pubblicata** più alta. Non tiene traccia di git `main`. Fissa `:X.Y.Z` per GitOps. Vedi [Canali di rilascio Docker](docs/guides/DOCKER_GUIDE.md#release-channels).L'immagine fissa **`OMNIROUTE_MEMORY_MB=1024`**. È sufficiente per la dashboard e una chat leggera. Gli **agenti di programmazione** (`POST /v1/responses` da Claude Code, Codex, Grok, …) necessitano di un heap V8 molto più grande, altrimenti il processo genera un `FATAL ERROR` a circa 12 GiB con due contesti lunghi sovrapposti. Dimensiona il container oltre l'heap (i buffer nativi si trovano al di fuori di V8):

| <img width="2000" height="0" alt=""> Carico di lavoro | Heap (`-e OMNIROUTE_MEMORY_MB`)                 | Container (`--memory`) |
| ----------------------------------------------------- | ----------------------------------------------- | ---------------------- |
| Dashboard / chat leggera                              | `1024` (impostazione predefinita dell'immagine) | ≥2 g                   |
| Un agente di programmazione                           | `8192`                                          | ≥10 g                  |
| Due `/v1/responses` lunghi simultanei                 | `10240`–`12288`                                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Tabella completa: [Guida Docker — RAM di runtime](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Canale Docker pre-release:** `diegosouzapw/omniroute:next` e
> `diegosouzapw/omniroute:next-web` seguono l'attuale branch predefinito `release/v*`.
> Questi tag mutabili sono destinati esclusivamente al test di correzioni non ancora
> rilasciate e **non sono supportati in produzione**. Vedi
> [Canali di rilascio Docker](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

L'installazione standard con `bun install` e l'installazione globale (`bun install -g omniroute`) sono supportate tramite il rilevamento del runtime Bun:

- **`bun:sqlite` integrato**: OmniRoute utilizza il driver `bun:sqlite` integrato di Bun quando viene eseguito con Bun, ricorrendo a `better-sqlite3` su Node.js o a `sql.js`.
- **Selezione automatica del bundler Webpack in sviluppo**: in sviluppo (`bun run dev`) viene rilevato automaticamente Bun e Turbopack viene disabilitato a favore di Webpack per evitare incompatibilità con i binding nativi V8. Le build di produzione (`bun run build`) seguono `OMNIROUTE_USE_TURBOPACK` esattamente come su Node: Turbopack per impostazione predefinita, `OMNIROUTE_USE_TURBOPACK=0` per eseguire la build con Webpack (`Dockerfile.bun` lo espone come `--build-arg`).
- **Dockerfile Bun dedicato**: `Dockerfile.bun` multi-stage per distribuzioni di produzione native Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Installa ed esegui con Bun
bun install
bun run dev
```

**🛠️ Dal codice sorgente**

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
# Utilizzo dei flake Nix
nix develop
npm run dev

# Oppure utilizzando devbox
devbox run npm run dev
```

📖 [Guida Docker](docs/guides/DOCKER_GUIDE.md) — profili Compose, HTTPS Caddy, tunnel Cloudflare.

**🦭 Podman**

```bash
# 1. Prepara la directory dei dati montata tramite bind
mkdir -p data

# 2. Solo Linux + Podman locale rootless (mai un client Podman Machine remoto):
podman unshare chown 1000:1000 ./data

# 3. Imposta l'indicazione del runtime, crea l'immagine Compose locale e avvia
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

Su macOS o Windows, Podman utilizza una Podman Machine remota: salta `podman unshare` e
segui le [indicazioni sulla directory dei dati specifiche della topologia](../../../contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Guida Podman](../../../contrib/podman/README.md) — build Compose, Podman Machine e
configurazione Linux/systemd Quadlet.

**Sviluppo locale**

Esegui `npm ci` e poi `npm run setup:dev` nel checkout del codice sorgente. Il comando di configurazione
prepara gli strumenti di sviluppo verificati, controlla le dipendenze native, crea o aggiorna
`.env` e installa gli hook Husky. Avvia l'app con `npm run dev`.

Per un runtime headless senza dashboard, utilizza il profilo Docker `base` (sopra) oppure la
[guida Termux](docs/guides/TERMUX_GUIDE.md). La CLI e la dashboard web sono fornite dallo
stesso processo su un'unica porta, quindi al momento non esiste un pacchetto separato riservato alla CLI.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute in azione

<a id="video-guides"></a>

## Guide video

I creator della community hanno pubblicato migliaia di video su OmniRoute. Usa l’elenco che corrisponde a ciò di cui hai bisogno.

### Se vuoi guardare qualcuno mentre configura il sistema

Guide recenti. Ogni link è stato verificato rispetto all’endpoint oEmbed di YouTube il 2026-11-16.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Creator                                                           | Contenuto                                                               | Pubblicato | Visualizzazioni al momento dell’acquisizione |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------- | -------------------------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Installare e configurare OmniRoute con API LLM gratuite per Claude Code | 2026-11-04 |                                       55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Collegare Claude, GPT e Gemini a OmniRoute                              | 2026-10-23 |                                        1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Eseguire Hermes Agent tramite OmniRoute (in arabo)                      | 2026-11-05 |                                       12,711 |

### Se vuoi guardare i video più visti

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

|   # | <img width="2000" height="0" alt=""> Creatore                                    | Piattaforma    | Pubblicato | Visualizzazioni note |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | -------------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |            3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |            1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |            1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |              785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02 |              692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |              685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |              620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |              610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |              547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18 |              426,596 |

I titoli e le didascalie dei creator sono di loro proprietà. Alcuni promettono più di quanto garantisca OmniRoute; sono le quote e i termini dei provider a determinare ciò che si ottiene effettivamente.

### Se vuoi i numeri

| <img width="2000" height="0" alt=""> Piattaforma |     Video | Visualizzazioni note |
| ------------------------------------------------ | --------: | -------------------: |
| YouTube                                          |     2,547 |           17,527,377 |
| Instagram                                        |       680 |           18,210,203 |
| TikTok                                           |       838 |           13,668,846 |
| **Totale**                                       | **4,065** |       **49,406,426** |

istantanea del 2026-12-23: **4,065 video unici** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 visualizzazioni note**, **2,505 canali e profili**. I duplicati vengono uniti in base all'URL canonico, mantenendo il conteggio più alto; i video che non hanno ancora un conteggio delle visualizzazioni non vengono inclusi. I tempi di raccolta variano in base alla piattaforma.

### Se hai realizzato un video

**Hai realizzato un video su OmniRoute?** Apri una [segnalazione](https://github.com/cheaper-inference/OmniRoute/issues/new) o una [discussione](https://github.com/cheaper-inference/OmniRoute/discussions) con il link e lo aggiungeremo qui.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# Community e assistenza

> Tutto in un unico posto: segui il maintainer, chatta con la community o apri una segnalazione.

| Canale                                                 | Dove / come                                                                                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — segui il maintainer                  | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                           |
| 🐙 **GitHub** — segui per aggiornamenti e suggerimenti | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                    |
| 💬 **Discord**                                         | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                              |
| ✈️ **Telegram**                                        | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                              |
| 🟢 **WhatsApp — 🌍 Globale**                           | [unisciti al gruppo](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                               |
| 🟢 **WhatsApp — 🇧🇷 Brasile**                           | [entra nel gruppo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                 |
| 🌍 **Sito web**                                        | [omniroute.online](https://omniroute.online)                                                                                        |
| 🌍 **🌍StHub OmniRoute Community (gratuita)**          | [portale sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                              |
| 📦 **Codice sorgente**                                 | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                            |
| 🐛 **Segnala un bug**                                  | [apri una segnalazione](https://github.com/cheaper-inference/OmniRoute/issues) — allega l'output di `npm run system-info`           |
| 🤝 **Contribuisci**                                    | [CONTRIBUTING.md](CONTRIBUTING.md) · [Modello di branching e rilascio](docs/ops/BRANCHING_MODEL.md) · scegli una `good first issue` |
| 💚 **Sostieni il progetto**                            | [Modi per sostenere ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                           |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## Stack tecnologico

Tecnologie con cui è costruito OmniRoute, come dichiarato in [`package.json`](../../../package.json) su `release/v3.8.56`.

<table>
  <tr><th align="left">Livello</th><th align="left">Tecnologia</th></tr>
  <tr><td nowrap><b>Runtime</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x dalla versione 22.22.2 e 24.x fino alla 26.x). Bun 1.4.5 è fissato solo per eseguire alcuni script di build e un percorso di compatibilità best-effort; non è un runtime supportato</td></tr>
  <tr><td nowrap><b>Linguaggio</b></td><td>TypeScript 6 per l'app e il motore di streaming (<code>src/</code> e <code>open-sse/</code>); la CLI <code>omniroute</code> in <code>bin/</code> è JavaScript con moduli ES</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, con il Keak CI UI Kit incluso nel repository (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Database</b></td><td>SQLite con journaling WAL tramite better-sqlite3, con una catena di fallback dei driver — 213 moduli in <code>src/lib/db/</code>, 281 migrazioni</td></tr>
  <tr><td nowrap><b>Memoria</b></td><td>Ricerca full-text SQLite FTS5 + embedding vettoriali quantizzati int8 con decadimento tipizzato; Qdrant opzionale</td></tr>
  <tr><td nowrap><b>Schemi</b></td><td>Zod 4 — contratti API e validazione dell'input/output degli strumenti MCP</td></tr>
  <tr><td nowrap><b>Protocolli</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 strumenti) + A2A v0.3 (JSON-RPC 2.0 + SSE) con compatibilità client A2A v1.0</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + bridge WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Compressione</b></td><td>15 motori integrati, tra cui RTK, Caveman, LLMLingua-2 (ONNX, TinyBERT per impostazione predefinita), headroom e OmniGlyph</td></tr>
  <tr><td nowrap><b>Autenticazione &amp; sicurezza</b></td><td>OAuth 2.0 (PKCE) + JWT + chiavi API + autenticazione con ambito MCP · accesso opzionale con Entra ID, OIDC e TOTP · AES-256-GCM a riposo · DOMPurify</td></tr>
  <tr><td nowrap><b>Stealth</b></td><td>wreq-js — impersonificazione delle impronte TLS JA3 / JA4, proxy a 3 livelli</td></tr>
  <tr><td nowrap><b>Resilienza</b></td><td>Circuit breaker del provider, cooldown delle connessioni, blocco del modello, exponential backoff, ammissione adattiva</td></tr>
  <tr><td nowrap><b>Logging</b></td><td>pino — log JSON strutturati con contesto della richiesta</td></tr>
  <tr><td nowrap><b>Test</b></td><td>Test runner Node.js + Vitest + Playwright — oltre 9.500 file di test in <code>tests/</code> (unitari, di integrazione, E2E, di sicurezza, dell'ecosistema)</td></tr>
  <tr><td nowrap><b>Piattaforme</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — pubblicazione npm tramite Trusted Publishing (OIDC) e immagini Docker Hub al rilascio</td></tr>
  <tr><td nowrap><b>Link</b></td><td><a href="https://omniroute.online">Sito web</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## Documentazione

Ogni file Markdown in [`docs/`](docs/) al di fuori delle traduzioni è collegato di seguito, insieme ai documenti che risiedono altrove nel repository (guida per i contributi, changelog, README dei pacchetti e file OpenAPI). L'indice ricercabile è [`docs/README.md`](../../README.md). Le traduzioni in 66 lingue si trovano in [`docs/i18n/`](../README.md).

| Se…                                                    | <img width="2000" height="0" alt=""> Leggi prima                     | Poi consulta                      |
| ------------------------------------------------------ | -------------------------------------------------------------------- | --------------------------------- |
| non conosci OmniRoute                                  | [Indice della documentazione](../../README.md)                       | [13 documenti](#docs-start)       |
| stai distribuendo o gestendo un server                 | [Guida Docker](docs/guides/DOCKER_GUIDE.md)                          | [24 documenti](#docs-deploy)      |
| vuoi controllare come vengono instradate le richieste  | [Motore Auto-Combo](docs/routing/AUTO-COMBO.md)                      | [20 documenti](#docs-routing)     |
| vuoi monitorare la spesa e la quota                    | [Monitoraggio dei costi e della spesa](docs/guides/COST_TRACKING.md) | [10 documenti](#docs-usage)       |
| stai collegando un provider specifico                  | [Riferimento dei provider](docs/reference/PROVIDER_REFERENCE.md)     | [33 documenti](#docs-providers)   |
| vuoi risparmiare token o aggiungere contesto           | [Guida alla compressione](docs/compression/COMPRESSION_GUIDE.md)     | [11 documenti](#docs-compression) |
| usi uno strumento di programmazione o la CLI omniroute | [Integrazioni CLI](docs/guides/CLI-INTEGRATIONS.md)                  | [17 documenti](#docs-cli)         |
| stai sviluppando con l'API                             | [Riferimento API](docs/reference/API_REFERENCE.md)                   | [17 documenti](#docs-api)         |
| vuoi estendere OmniRoute o monitorarne il traffico     | [Marketplace dei plugin](docs/frameworks/PLUGIN_MARKETPLACE.md)      | [16 documenti](#docs-extend)      |
| instradi il traffico upstream tramite proxy            | [Guida ai proxy](docs/ops/PROXY_GUIDE.md)                            | [6 documenti](#docs-network)      |
| stai esaminando la sicurezza                           | [Policy di sicurezza](SECURITY.md)                                   | [17 documenti](#docs-security)    |
| vuoi comprendere il codice                             | [Architettura](docs/architecture/ARCHITECTURE.md)                    | [10 documenti](#docs-internals)   |
| vuoi contribuire                                       | [Contribuire](CONTRIBUTING.md)                                       | [25 documenti](#docs-project)     |
| cerchi note sulle risorse                              | [Icone delle bandiere](../../assets/flags/README.md)                 | [1 documento](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### Se non conosci OmniRoute

Installa, collega il primo provider e scopri la dashboard. Argomento: **Per iniziare**.

| Documento                                                               | <img width="2000" height="0" alt=""> A quale domanda risponde                                                      | File                                       |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Indice della documentazione](../../README.md)                          | Indice navigabile dell'intero insieme di documenti, raggruppato per obiettivo                                      | `docs/README.md`                           |
| [Guida rapida](docs/getting-started/QUICK-START.md)                     | Installa, collega un provider idoneo e indirizza il tuo IDE verso OmniRoute                                        | `docs/getting-started/QUICK-START.md`      |
| [Guida ai provider](docs/getting-started/PROVIDERS-GUIDE.md)            | Che cos'è un provider e come collegare i modelli AI a OmniRoute                                                    | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Guida ai piani gratuiti](docs/getting-started/FREE-TIERS-GUIDE.md)     | Come funziona l'accesso gratuito dei provider e come combinarlo responsabilmente                                   | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Guida ad Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)         | Introduzione per principianti alla selezione del modello da parte di OmniRoute per ogni richiesta                  | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Provider tramite cookie web](docs/getting-started/WEB-COOKIE-GUIDE.md) | Usa un servizio AI tramite la sessione del browser esistente invece di una chiave API                              | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Guida all'hosting autonomo](../../getting-started/SELF_HOST_GUIDE.md)  | Distribuzione con hosting autonomo in cinque minuti tramite Docker Compose                                         | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Guida utente](docs/guides/USER_GUIDE.md)                               | Provider, combinazioni, integrazione CLI e distribuzione                                                           | `docs/guides/USER_GUIDE.md`                |
| [Guida alla configurazione](docs/guides/SETUP_GUIDE.md)                 | Ogni metodo di installazione, configurazione degli strumenti CLI, configurazione MCP/A2A e regolazione dei timeout | `docs/guides/SETUP_GUIDE.md`               |
| [Galleria delle funzionalità](docs/guides/FEATURES.md)                  | Panoramica visiva di ogni sezione della dashboard                                                                  | `docs/guides/FEATURES.md`                  |
| [Livelli](docs/guides/TIERS.md)                                         | Come i provider vengono raggruppati in tre livelli economici per l'instradamento                                   | `docs/guides/TIERS.md`                     |
| [Risoluzione dei problemi](docs/guides/TROUBLESHOOTING.md)              | Problemi comuni e relative soluzioni, inclusi gli avvisi di installazione                                          | `docs/guides/TROUBLESHOOTING.md`           |
| [Guida alla disinstallazione](docs/guides/UNINSTALL.md)                 | Rimozione completa per ogni metodo di installazione                                                                | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### Se stai distribuendo o gestendo un server

Esegui OmniRoute su un laptop, VPS, piattaforma container o telefono e configuralo. Argomento: **Installazione, distribuzione e configurazione**.

| <img width="2000" height="0" alt=""> Documento                                   | A cosa risponde                                                                            | File                                      |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| [Guida Docker](docs/guides/DOCKER_GUIDE.md)                                      | Docker run, profili Compose, HTTPS con Caddy, tunnel e tag delle immagini                  | `docs/guides/DOCKER_GUIDE.md`             |
| [Guida Podman](../../../contrib/podman/README.md)                                | Compose di Podman e integrazione Quadlet con systemd, note su SELinux                      | `contrib/podman/README.md`                |
| [Bundle VPS Linux headless](../../../contrib/vps/README.md)                      | Eseguire l'immagine server pubblicata su una VPS Linux senza desktop                       | `contrib/vps/README.md`                   |
| [Helper per Windows](../../../contrib/windows/README.md)                         | Script avviabili con un doppio clic per eseguire OmniRoute da un checkout sorgente Windows | `contrib/windows/README.md`               |
| [Distribuzione su VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                           | Distribuzione end-to-end su VM + nginx + Cloudflare                                        | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Distribuzione su Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                   | Distribuire su Fly.io con archiviazione persistente                                        | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Distribuzione su Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)          | Overlay Kustomize per k3s e k8s, oltre a un chart Helm                                     | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Modalità headless](../../guides/HEADLESS.md)                                    | Eseguire solo il proxy `/v1/*` senza dashboard                                             | `docs/guides/HEADLESS.md`                 |
| [Guida desktop Electron](docs/guides/ELECTRON_GUIDE.md)                          | App desktop per Windows, macOS e Linux                                                     | `docs/guides/ELECTRON_GUIDE.md`           |
| [Sorgente dell'app Electron](../../../electron/README.md)                        | Come viene compilato e pacchettizzato il wrapper desktop                                   | `electron/README.md`                      |
| [Guida Termux](docs/guides/TERMUX_GUIDE.md)                                      | Eseguire OmniRoute come server headless su Android                                         | `docs/guides/TERMUX_GUIDE.md`             |
| [Guida PWA](docs/guides/PWA_GUIDE.md)                                            | Installare la dashboard come Progressive Web App                                           | `docs/guides/PWA_GUIDE.md`                |
| [Ollama locale + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)                    | OmniRoute in Docker con Ollama in esecuzione sull'host                                     | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                       | Utilizzare Docker Model Runner come provider locale                                        | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Container per l'accesso tramite browser](../../../docker/vnc-browser/README.md) | Browser isolato per i provider che richiedono un accesso web interattivo                   | `docker/vnc-browser/README.md`            |
| [Modalità remota](docs/guides/REMOTE-MODE.md)                                    | Controllare un OmniRoute remoto dalla CLI del laptop con token con ambito limitato         | `docs/guides/REMOTE-MODE.md`              |
| [Guida ai tunnel](docs/ops/TUNNELS_GUIDE.md)                                     | Esporre pubblicamente il server locale tramite tunnel                                      | `docs/ops/TUNNELS_GUIDE.md`               |
| [Configurazione Redis per la produzione](docs/ops/REDIS_PRODUCTION_CONFIG.md)    | Redis opzionale per cache, affinità e configurazioni multi-istanza                         | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Guida al database](docs/ops/DATABASE_GUIDE.md)                                  | Schema, migrazioni e operazioni sul database                                               | `docs/ops/DATABASE_GUIDE.md`              |
| [Runtime SQLite](docs/ops/SQLITE_RUNTIME.md)                                     | Come viene risolto il driver SQLite all'avvio                                              | `docs/ops/SQLITE_RUNTIME.md`              |
| [Variabili d'ambiente](docs/reference/ENVIRONMENT.md)                            | Ogni variabile `.env` e il relativo valore predefinito                                     | `docs/reference/ENVIRONMENT.md`           |
| [Flag delle funzionalità](docs/reference/FEATURE_FLAGS.md)                       | Commutatori di runtime e come modificarli                                                  | `docs/reference/FEATURE_FLAGS.md`         |
| [Autenticazione della gestione](docs/guides/MANAGEMENT-AUTH.md)                  | Le quattro famiglie di credenziali che possono autorizzare le route di gestione            | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Guida i18n](docs/guides/I18N.md)                                                | Supporto per 67 lingue, flusso di lavoro per le traduzioni e RTL                           | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### Se vuoi controllare il modo in cui vengono instradate le richieste

Combinazioni, strategie, fallback e i tre meccanismi di resilienza. Argomento: **Routing, combinazioni e resilienza**.

| <img width="2000" height="0" alt=""> Documento                                                         | A cosa risponde                                                                                   | File                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Motore Auto-Combo](docs/routing/AUTO-COMBO.md)                                                        | Fattori di valutazione, strategie, pacchetti di modalità e autoriparazione                        | `docs/routing/AUTO-COMBO.md`                    |
| [Routing basato prima sull'abbonamento](docs/routing/SUBSCRIPTION_LADDER.md)                           | Preferire le connessioni incluse nel piano prima di quelle a pagamento                            | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                                   | Rifiutare qualsiasi destinazione che non sia verificabilmente gratuita                            | `docs/routing/STRICT_ZERO_COST.md`              |
| [Motore di condivisione della quota](docs/routing/QUOTA_SHARE.md)                                      | Suddividere la quota basata sul tempo di un account condiviso tra le chiavi                       | `docs/routing/QUOTA_SHARE.md`                   |
| [Preferenza della connessione per chiave API](../../routing/API_KEY_CONNECTION_PREFERENCE.md)          | Instradare ogni progetto verso il proprio account principale con fallback                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Elenco di autorizzazione/negazione dell'esposizione dei modelli](docs/routing/MODEL_EXPOSURE_LIST.md) | Selezionare i modelli pubblicizzati da `/v1/models`                                               | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Intelligence dei modelli](../../routing/MODEL_INTELLIGENCE.md)                                        | Segnale di qualità ELO basato sul contributo della community, usato dal routing                   | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Routing del ragionamento](docs/routing/REASONING_ROUTING.md)                                          | Regole per l'instradamento in base alle esigenze di ragionamento                                  | `docs/routing/REASONING_ROUTING.md`             |
| [Replay del ragionamento](docs/routing/REASONING_REPLAY.md)                                            | Riprodurre il contenuto del ragionamento presso i provider che lo richiedono nei turni successivi | `docs/routing/REASONING_REPLAY.md`              |
| [Routing deterministico](../../routing/DETERMINISTIC_ROUTING.md)                                       | Strategie deterministiche per l'entry self-hosted                                                 | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Entry OpenAI self-hosted](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)                                  | Instradare `/v1/chat/completions` verso i propri server compatibili con OpenAI                    | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Turni vuoti validi](../../routing/EMPTY_TURNS.md)                                                     | Come vengono preservati i turni dell'assistente senza testo visibile                              | `docs/routing/EMPTY_TURNS.md`                   |
| [Modalità Chaos](docs/guides/CHAOS-MODE.md)                                                            | Inviare un'attività a diversi provider contemporaneamente                                         | `docs/guides/CHAOS-MODE.md`                     |
| [Budget di ragionamento](docs/guides/THINKING_BUDGET.md)                                               | Riscrivere i parametri di thinking e ragionamento del client nel percorso verso i provider        | `docs/guides/THINKING_BUDGET.md`                |
| [Guida alla resilienza](docs/architecture/RESILIENCE_GUIDE.md)                                         | Circuit breaker, cooldown della connessione e blocco dei modelli                                  | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Routing adattivo](docs/architecture/ADAPTIVE_ROUTING.md)                                              | Eventi di routing, feedback sulla qualità e spiegabilità                                          | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Corsie di ammissione](docs/architecture/admission-lanes.md)                                           | I due sistemi di corsie, cosa controlla ciascuno e dove segnalano                                 | `docs/architecture/admission-lanes.md`          |
| [Policy di routing](docs/OMNIROUTE_ROUTING_POLICY.md)                                                  | Ordine di applicazione delle regole di allocazione, stato, quota e latenza                        | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Failover del provider](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                                           | Come vengono classificate le anomalie prima delle decisioni di retry                              | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Passaggio di consegne dell'allocazione](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                         | Allocazione rispetto alla quota del provider                                                      | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### Se vuoi monitorare la spesa e la quota

Stima dei costi, monitoraggio delle quote, budget del team e dati sui piani gratuiti. Argomento: **Utilizzo, quota e costi**.

| <img width="2000" height="0" alt=""> Documento                                    | A cosa risponde                                                                           | File                                       |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Monitoraggio dei costi e della spesa](docs/guides/COST_TRACKING.md)              | Come vengono stimati, registrati e riportati i costi delle richieste                      | `docs/guides/COST_TRACKING.md`             |
| [Utilizzo, quota e spesa](docs/guides/USAGE_QUOTA_GUIDE.md)                       | Analisi dell'utilizzo, schede delle quote e limiti per chiave                             | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Centri di costo del team](../../guides/TEAM_COST_CENTERS.md)                     | Raggruppare le chiavi sotto un unico responsabile della fatturazione con budget condivisi | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Modelli di chiavi](../../guides/KEY-TEMPLATES.md)                                | Istantanee riutilizzabili e prive di segreti delle impostazioni delle chiavi API          | `docs/guides/KEY-TEMPLATES.md`             |
| [Report degli input memorizzati nella cache](../../ops/CACHED_INPUT_REPORTING.md) | Come vengono mostrati nell'analisi i token letti dalla cache                              | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Telemetria delle quote](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                       | Telemetria delle quote del provider rispetto alla contabilità                             | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Livelli gratuiti e budget dei token gratuiti](docs/reference/FREE_TIERS.md)      | 34 pool con una quota pubblicata e 369 righe del catalogo con accesso gratuito            | `docs/reference/FREE_TIERS.md`             |
| [Classifiche dei provider gratuiti](docs/guides/FREE_PROVIDER_RANKINGS.md)        | Classifiche ELO dell'Arena e affidabilità con traffico reale per i provider gratuiti      | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitoraggio e osservabilità](docs/ops/MONITORING_GUIDE.md)                      | Endpoint di stato, metriche e log                                                         | `docs/ops/MONITORING_GUIDE.md`             |
| [Navigazione tra monitoraggio e costi](docs/architecture/MONITORING_SECTIONS.md)  | Struttura delle pagine relative al monitoraggio e ai costi                                | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### Se ti stai collegando a un provider specifico

Catalogo dei provider e guide per i provider con una configurazione speciale. Argomento: **Provider**.

| <img width="2000" height="0" alt=""> Documento                                          | A cosa risponde                                                                    | File                                               |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Provider Reference](docs/reference/PROVIDER_REFERENCE.md)                              | Catalogo generato di ogni provider registrato                                      | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Provider rimossi](docs/reference/REMOVED_PROVIDERS.md)                                 | Provider rimossi su richiesta del relativo operatore                               | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Manifest del plugin provider](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)              | Manifest delle capacità dei provider compatibile con JSON                          | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                                   | Servire modelli Claude tramite un account Claude                                   | `docs/providers/CLAUDE_CODE.md`                    |
| [Token di configurazione di Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)    | Connettersi con un token `claude setup-token`                                      | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                              | Richieste in formato OpenAI tramite una sessione autenticata di claude.ai          | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                    | Inoltrare i turni Responses di Codex tramite ChatGPT Web                           | `docs/providers/CHATGPT_WEB.md`                    |
| [Profilo CDP persistente di ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md)    | Riutilizzare un profilo persistente di Chrome DevTools                             | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Provider Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)                   | I due modi per usare OpenAI Codex tramite OmniRoute                                | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                                     | Provider Copilot sperimentale e relative limitazioni delle policy                  | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                 | Richieste in formato OpenAI tramite Microsoft 365 Copilot                          | `docs/providers/COPILOT-M365.md`                   |
| [Chiave API e CLI di Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)                  | Usare Cursor tramite OmniRoute senza una sessione IDE                              | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                                     | Configurazione del provider Cursor quando OmniRoute viene eseguito in un container | `docs/providers/CURSOR-DOCKER.md`                  |
| [Generazione di immagini con Cursor](docs/providers/CURSOR_IMAGE.md)                    | Immagini del piano Cursor su `/v1/images/generations`                              | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                           | Importazione dell'account Zed quando OmniRoute viene eseguito in un container      | `docs/providers/ZED-DOCKER.md`                     |
| [Onboarding di Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                      | Collegare gli account Google One AI (Antigravity)                                  | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Configurazione di Kiro](docs/guides/KIRO_SETUP.md)                                     | Aggiungere account Kiro (assistente di programmazione ospitato da AWS)             | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                            | Configurare il relay AgentRouter compatibile con Anthropic                         | `docs/providers/AGENTROUTER.md`                    |
| [Famiglie Alibaba e Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)             | Come sono suddivise le famiglie di provider Alibaba e Qwen                         | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                                     | Instradare tramite gli endpoint Azure, LMSYS e Perplexity di ChatPlayground        | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                           | Gateway compatibile con OpenAI ospitato esternamente                               | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                         | Instradare le chat tramite il gateway dell'abbonamento MiniMax gestito             | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate e Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                         | Provider di chat aggiunti dalla directory Free-LLM                                 | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Media Grok Build OAuth](../../providers/grok-cli-media.md)                             | Immagini, video e voce tramite una connessione Grok Build                          | `docs/providers/grok-cli-media.md`                 |
| [Generazione di immagini con Grok](../../guides/GROK_IMAGES.md)                         | Immagini Grok su `/v1/images/generations`                                          | `docs/guides/GROK_IMAGES.md`                       |
| [Input di immagini ZCode](../../ops/ZCODE_IMAGES.md)                                    | Blocchi di immagini nativi per l'esecutore ZCode                                   | `docs/ops/ZCODE_IMAGES.md`                         |
| [Bridge Devin Claude](docs/DEVIN_CLAUDE_BRIDGE.md)                                      | Esegui il runtime reale di Claude Code tramite l'endpoint Anthropic di OmniRoute   | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [API native fal](../../integrations/FAL_NATIVE.md)                                      | API multimodali dei modelli fal attivabili volontariamente                         | `docs/integrations/FAL_NATIVE.md`                  |
| [Nodi API JSON personalizzati](docs/guides/CUSTOM_JSON_API.md)                          | Connetti endpoint JSON che non utilizzano il formato OpenAI                        | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importa provider da CSV o JSON](docs/providers/CSV-IMPORT.md)                          | Crea molte connessioni con chiavi API da un singolo file                           | `docs/providers/CSV-IMPORT.md`                     |
| [Estensione Browser Session Sync](../../guides/SESSION-SYNC-EXTENSION.md)               | Mantieni sincronizzate le sessioni dei provider web                                | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Codice sorgente dell'estensione Session Sync](../../../contrib/session-sync/README.md) | Estensione Chrome e bridge loopback che sincronizzano i cookie di sessione         | `contrib/session-sync/README.md`                   |
| [Convalida un modello personalizzato](../../guides/MODEL-VALIDATION.md)                 | `omniroute models test-add` prima di aggiungere un modello                         | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### Se vuoi risparmiare token o aggiungere contesto

Motori di compressione dei prompt, fonti di contesto e memoria persistente. Argomento: **Compressione, contesto e memoria**.

| <img width="2000" height="0" alt=""> Documento                                              | A cosa risponde                                                                   | File                                             |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Guida alla compressione](docs/compression/COMPRESSION_GUIDE.md)                            | Modalità, trigger e pipeline di compressione proattiva                            | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Motori di compressione](docs/compression/COMPRESSION_ENGINES.md)                           | Contratti dei motori, pipeline sovrapposte e interfacce dashboard/API/MCP         | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Compressione RTK](docs/compression/RTK_COMPRESSION.md)                                     | Compressione dell'output dei comandi, filtri e recupero dell'output non elaborato | `docs/compression/RTK_COMPRESSION.md`            |
| [Formato delle regole di compressione](docs/compression/COMPRESSION_RULES_FORMAT.md)        | Schemi dei pacchetti di regole JSON per Caveman e RTK                             | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Pacchetti linguistici per la compressione](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Rilevamento della lingua e creazione dei pacchetti di regole Caveman              | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Estendere la compressione](docs/compression/EXTENDING_COMPRESSION.md)                      | Aggiungi il tuo motore o passaggio alla pipeline                                  | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Modifica del contesto delegata](docs/compression/CONTEXT_EDITING.md)                       | Gestione del contesto riservata a Claude delegata ad Anthropic                    | `docs/compression/CONTEXT_EDITING.md`            |
| [Memoria](docs/frameworks/MEMORY.md)                                                        | Memoria conversazionale persistente con FTS5 e vettori                            | `docs/frameworks/MEMORY.md`                      |
| [Contesto del corpus locale](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)                       | Espone una directory approvata di file di testo come contesto                     | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Contesto Notion](docs/frameworks/NOTION_CONTEXT.md)                                        | Usa un'area di lavoro Notion come fonte di contesto                               | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Contesto Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                                    | Usa un vault Obsidian come fonte di contesto                                      | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### Se utilizzi uno strumento di coding o la CLI omniroute

Configura le CLI e gli editor per il coding e usa il comando `omniroute`. Argomento: **Strumenti CLI e agenti di coding**.

| <img width="2000" height="0" alt=""> Documento                                   | A cosa risponde                                                           | File                                          |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------- |
| [Integrazioni CLI](docs/guides/CLI-INTEGRATIONS.md)                              | `setup-*`, `configure` e `run` per ogni strumento supportato              | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Riferimento degli strumenti CLI](docs/reference/CLI-TOOLS.md)                   | Note di configurazione per strumento per CLI di coding ed editor          | `docs/reference/CLI-TOOLS.md`                 |
| [Configurazione di Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)        | Indicare a Claude Code un OmniRoute locale o remoto                       | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Configurazione di Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)            | Utilizzare Codex CLI con OmniRoute come backend                           | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [Integrazione di OpenCode](docs/frameworks/OPENCODE.md)                          | Come OpenCode legge il catalogo di OmniRoute                              | `docs/frameworks/OPENCODE.md`                 |
| [Plugin OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                          | Installare e configurare `@omniroute/opencode-plugin-v2`                  | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [pacchetto opencode-plugin-v2](../../../@omniroute/opencode-plugin-v2/README.md) | README del pacchetto per il plugin OpenCode v2                            | `@omniroute/opencode-plugin-v2/README.md`     |
| [pacchetto opencode-plugin](../../../@omniroute/opencode-plugin/README.md)       | README del pacchetto per il plugin OpenCode v1                            | `@omniroute/opencode-plugin/README.md`        |
| [pacchetto opencode-provider](../../../@omniroute/opencode-provider/README.md)   | Generatore di configurazione legacy per OpenCode                          | `@omniroute/opencode-provider/README.md`      |
| [Identità della sessione OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md) | Come gli ID delle conversazioni di OpenCode vengono mantenuti tra i turni | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)              | Modelli OmniRoute nel selettore nativo Copilot Chat di VS Code            | `docs/guides/VSCODE-COPILOT.md`               |
| [Companion CLI](../../guides/CLI-COMPANION.md)                                   | Dashboard complementare per la CLI, di sola copia                         | `docs/guides/CLI-COMPANION.md`                |
| [Catalogo dei modelli CLI](../../guides/CLI-MANUAL-MODELS.md)                    | Leggere il catalogo e gestire i metadati manuali dei modelli dalla CLI    | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [Contratti di avvio CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)                    | Manifest condiviso per ID, avvio e configurazione delle CLI               | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [Test smoke CLI](../../guides/CLI-SMOKE-TESTS.md)                                | Harness isolato per le CLI di coding installate                           | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [Anteprime della configurazione CLI](../../security/CLI-CONFIGURATION.md)        | Come vengono autorizzate le anteprime e le scritture della configurazione | `docs/security/CLI-CONFIGURATION.md`          |
| [Token machine-ID CLI](docs/security/CLI_TOKEN.md)                               | Come i comandi CLI eseguono l'autenticazione all'API di gestione locale   | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### Se stai sviluppando utilizzando l'API

HTTP API, OpenAPI, MCP, A2A, ACP e agent cloud. Argomento: **API e protocolli per agenti**.

| <img width="2000" height="0" alt=""> Documento                                | A cosa risponde                                                           | File                                       |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------ |
| [Riferimento API](docs/reference/API_REFERENCE.md)                            | Superficie pubblica `/v1` e gli endpoint di gestione più utilizzati       | `docs/reference/API_REFERENCE.md`          |
| [Specifica OpenAPI](../../openapi.yaml)                                       | Specifica OpenAPI 3.1 leggibile dalle macchine                            | `docs/openapi.yaml`                        |
| [Compatibilità con OpenAI](../../reference/OPENAI_COMPATIBILITY.md)           | L'API client compatibile con OpenAI su `/v1`                              | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Manuale operativo per gli embeddings](docs/reference/EMBEDDINGS.md)          | Note per gli operatori su `POST /v1/embeddings`                           | `docs/reference/EMBEDDINGS.md`             |
| [Esempi di codice per l'avvio rapido](../../../examples/quickstart/README.md) | Script Python, Node.js, PHP e cURL pronti da copiare e incollare          | `examples/quickstart/README.md`            |
| [Strategia del backend relay](docs/reference/RELAY_BACKEND_STRATEGY.md)       | Le tre modalità relay per `/api/v1/relay/chat/completions`                | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Risoluzione dei problemi del relay](docs/reference/RELAY_TROUBLESHOOTING.md) | Problemi del relay relativi a Vercel, Deno e Cloudflare                   | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Guida al server MCP](docs/frameworks/MCP-SERVER.md)                          | Installazione, trasporti e riferimento dei 129 strumenti                  | `docs/frameworks/MCP-SERVER.md`            |
| [README del server MCP](../../../open-sse/mcp-server/README.md)               | Strumenti MCP, configurazioni IDE, client Python/TS/Go                    | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                        | Integrazione del server MCP per la conversione di documenti in Markdown   | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Indice delle integrazioni](../../integrations/README.md)                     | Servizi esterni e strumenti che si integrano con OmniRoute                | `docs/integrations/README.md`              |
| [Guida al server A2A](docs/frameworks/A2A-SERVER.md)                          | Scheda dell'agente, attività, competenze e streaming                      | `docs/frameworks/A2A-SERVER.md`            |
| [README del server A2A](../../../src/lib/a2a/README.md)                       | Protocollo JSON-RPC 2.0, competenze e gestione delle attività             | `src/lib/a2a/README.md`                    |
| [Guida ai protocolli degli agenti](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)  | Quando utilizzare A2A, ACP o gli agenti cloud                             | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                 | Registro dell'Agent Client Protocol e launcher CLI                        | `docs/frameworks/ACP.md`                   |
| [Agenti cloud](docs/frameworks/CLOUD_AGENT.md)                                | Orchestrazione di Codex Cloud, Cursor, Devin e Jules                      | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                 | Reindirizzamento del traffico HTTPS degli agenti IDE attraverso OmniRoute | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### Se vuoi estendere OmniRoute o monitorarne il traffico

Plugin, competenze, servizi integrati, webhook, esportazioni e studio. Argomento: **Estendere e osservare**.

| <img width="2000" height="0" alt=""> Documento                             | A cosa risponde                                                            | File                                     |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------- |
| [Marketplace dei plugin](docs/frameworks/PLUGIN_MARKETPLACE.md)            | Plugin server autonomi e come installarli                                  | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [Sistema di plugin CLI](docs/frameworks/PLUGINS.md)                        | Estendere la CLI `omniroute` con i plugin `omniroute-cmd-*`                | `docs/frameworks/PLUGINS.md`             |
| [SDK dei plugin](docs/frameworks/PLUGIN_SDK.md)                            | Riferimento all'API dei plugin                                             | `docs/frameworks/PLUGIN_SDK.md`          |
| [Esempio di plugin Langfuse](../../../examples/plugins/langfuse/README.md) | Emettere tracce Langfuse per ogni completamento instradato                 | `examples/plugins/langfuse/README.md`    |
| [Framework delle competenze](docs/frameworks/SKILLS.md)                    | Funzionalità riutilizzabili per modelli e operatori                        | `docs/frameworks/SKILLS.md`              |
| [Catalogo delle competenze degli agenti](docs/frameworks/AGENT-SKILLS.md)  | File SKILL.md che insegnano agli agenti a usare OmniRoute                  | `docs/frameworks/AGENT-SKILLS.md`        |
| [Servizi incorporati](docs/frameworks/EMBEDDED-SERVICES.md)                | Strumenti sidecar installati e supervisionati da OmniRoute                 | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Backend del router](docs/architecture/ROUTER_BACKENDS.md)                 | Contratto per i backend nativi, Bifrost, CLIProxy e altri                  | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhook](docs/frameworks/WEBHOOKS.md)                                     | Webhook HTTP sugli eventi della piattaforma                                | `docs/frameworks/WEBHOOKS.md`            |
| [Esportazione dei log](docs/frameworks/LOG-EXPORT.md)                      | Esportazione continua dei log delle chiamate verso archivi di analisi      | `docs/frameworks/LOG-EXPORT.md`          |
| [Valutazioni](docs/frameworks/EVALS.md)                                    | Benchmark dell'instradamento e della qualità dei modelli                   | `docs/frameworks/EVALS.md`               |
| [Ispettore del traffico](docs/frameworks/TRAFFIC_INSPECTOR.md)             | Debugger del traffico HTTPS consapevole degli LLM                          | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)                  | Il playground della dashboard                                              | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)              | Provider di ricerca e recupero sul Web in un unico studio                  | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                          | Catalogo overlay di modelli gratuiti firmati e attivabile facoltativamente | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                            | XP, serie consecutive e classifiche locali                                 | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### Se instradi il traffico upstream attraverso proxy

Proxy in uscita, pool di proxy e controlli sull'egress. Argomento: **Proxy e rete**.

| <img width="2000" height="0" alt=""> Documento                             | A cosa risponde                                               | File                                 |
| -------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------ |
| [Guida ai proxy](docs/ops/PROXY_GUIDE.md)                                  | Proxy HTTP, HTTPS e SOCKS5 per il traffico upstream           | `docs/ops/PROXY_GUIDE.md`            |
| [Importazione in blocco di proxy nominati](../../ops/PROXY_BULK_IMPORT.md) | Incollare contemporaneamente molti proxy nominati             | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Traffico del payload dei proxy](../../ops/PROXY_PAYLOAD_TRAFFIC.md)       | Contatori del payload in upload e download per proxy          | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Configurazione locale di proxy-core](../../routing/PROXY_CORE_CONFIG.md)  | Generare una configurazione del core locale da un abbonamento | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [API dei proxy gratuiti](docs/reference/FREE_PROXIES_API.md)               | Il pool di proxy gratuiti selezionati e la relativa API       | `docs/reference/FREE_PROXIES_API.md` |
| [Criterio per la famiglia di IP in uscita](docs/security/EGRESS_POLICY.md) | Forzare IPv4 o IPv6 per proxy                                 | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### Se stai esaminando la sicurezza

Autenticazione, misure di protezione, hardening e catena di approvvigionamento. Argomento: **Sicurezza e conformità**.

| <img width="2000" height="0" alt=""> Documento                                       | A cosa risponde                                                           | File                                      |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ----------------------------------------- |
| [Politica di sicurezza](SECURITY.md)                                                 | Segnalazione delle vulnerabilità e versioni supportate                    | `SECURITY.md`                             |
| [Guardrail](docs/security/GUARDRAILS.md)                                             | Guardrail per PII, prompt injection e modalità                            | `docs/security/GUARDRAILS.md`             |
| [Postura di autenticazione dell'inferenza](../../security/INFERENCE_AUTH_POSTURE.md) | Come sono protetti `/v1/models` e gli endpoint di inferenza               | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Guida all'autorizzazione](docs/architecture/AUTHZ_GUIDE.md)                         | Pipeline di autorizzazione consapevole delle route e fail-closed          | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Livelli di protezione delle route](docs/security/ROUTE_GUARD_TIERS.md)              | I tre livelli di protezione per le route di gestione                      | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                                          | Token Microsoft Entra ID per l'API client                                 | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                        | Quali origini del browser possono leggere le risposte                     | `docs/security/CORS.md`                   |
| [Conformità e audit](docs/security/COMPLIANCE.md)                                    | Record di audit per le azioni amministrative e dei provider               | `docs/security/COMPLIANCE.md`             |
| [Guida Stealth](docs/security/STEALTH_GUIDE.md)                                      | Gestione delle impronte digitali TLS e degli header                       | `docs/security/STEALTH_GUIDE.md`          |
| [Decrittografia MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)                   | Acquisizione trasparente per le CLI che ignorano le impostazioni proxy    | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Rilevamento dei ban](docs/security/BAN_DETECTION.md)                                | Rilevare i ban degli account dagli errori upstream                        | `docs/security/BAN_DETECTION.md`          |
| [WAF di AgentRouter](docs/security/AGENTROUTER_WAF.md)                               | Il filtro dei contenuti basato su parole chiave sull'upstream agentrouter | `docs/security/AGENTROUTER_WAF.md`        |
| [Sanificazione degli errori](docs/security/ERROR_SANITIZATION.md)                    | Evitare che le stack trace finiscano nelle risposte                       | `docs/security/ERROR_SANITIZATION.md`     |
| [Credenziali pubbliche](docs/security/PUBLIC_CREDS.md)                               | Come vengono incorporati i valori OAuth pubblici degli upstream           | `docs/security/PUBLIC_CREDS.md`           |
| [Catena di fornitura](docs/security/SUPPLY_CHAIN.md)                                 | Provenienza e controlli di integrità per npm e Docker                     | `docs/security/SUPPLY_CHAIN.md`           |
| [Risultati di Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)                      | Attestazione dei maintainer per i risultati sulla catena di fornitura     | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [Baseline di sicurezza LTS](../../security/LTS_SECURITY_BASELINE.md)                 | Preparazione alla sicurezza per la linea LTS v3.9.x                       | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### Se vuoi comprendere il codice

Come è strutturato il sistema e come modificarlo. Argomento: **Architettura e componenti interni**.

| <img width="2000" height="0" alt=""> Documento                                         | A cosa risponde                                                | File                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| [Architettura](docs/architecture/ARCHITECTURE.md)                                      | Architettura del sistema, flusso dei dati e componenti interni | `docs/architecture/ARCHITECTURE.md`                 |
| [Documentazione del codice](docs/architecture/CODEBASE_DOCUMENTATION.md)               | Panoramica di ciò che esiste nel repository                    | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Mappa del repository](docs/architecture/REPOSITORY_MAP.md)                            | Dove si trova ogni parte del codice                            | `docs/architecture/REPOSITORY_MAP.md`               |
| [Architettura open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                      | L'area di lavoro del motore di streaming                       | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Scenari di modifica](../../architecture/MODIFICATION_SCENARIOS.md)                    | Procedure dettagliate per le modifiche comuni                  | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Sistema di design](docs/architecture/DESIGN_SYSTEM.md)                                | Identità visiva e kit UI vendorizzato                          | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR sul confine della persistenza](docs/architecture/persistence-backend-boundary.md) | Persistenza collegabile dietro `src/lib/db/`                   | `docs/architecture/persistence-backend-boundary.md` |
| [Decisioni sul cluster](docs/architecture/cluster-decisions.md)                        | Proposta per profili sidecar opzionali                         | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute e alternative](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)                | Confronto delle funzionalità con altri router open source      | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagrammi](../../diagrams/README.md)                                                  | Sorgenti Mermaid e SVG esportati                               | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### Se vuoi contribuire

Come il lavoro entra nel progetto e come vengono preparate le release. Argomento: **Contributi, qualità e release**.

| <img width="2000" height="0" alt=""> Documento                                         | A cosa risponde                                                   | File                                             |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------ |
| [Contribuire](CONTRIBUTING.md)                                                         | Configurazione e linee guida per lo sviluppo                      | `CONTRIBUTING.md`                                |
| [Codice di condotta](CODE_OF_CONDUCT.md)                                               | Patto dei contributori                                            | `CODE_OF_CONDUCT.md`                             |
| [Registro delle modifiche](CHANGELOG.md)                                               | Cronologia dei rilasci per versione                               | `CHANGELOG.md`                                   |
| [Roadmap](../../../ROADMAP.md)                                                         | Traguardi pianificati fino alla v3.9.0 LTS e oltre                | `ROADMAP.md`                                     |
| [Ambiente dello sviluppatore](docs/DEVELOPER-ENVIRONMENT.md)                           | Comportamento locale di `.env` e segreti durante lo sviluppo      | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Percorso ideale per i contributi](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)               | Il più piccolo ciclo di sviluppo affidabile per una PR            | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Modello di branching e rilascio](docs/ops/BRANCHING_MODEL.md)                         | Dove sono indirizzate le PR e cosa significano `main` e i tag     | `docs/ops/BRANCHING_MODEL.md`                    |
| [Isolamento dei worktree](../../ops/WORKTREE_ISOLATION.md)                             | Un worktree e un branch per attività                              | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Regole vincolanti](../../ops/HARD_RULES_DETAIL.md)                                    | Testo completo e motivazioni delle regole vincolanti del progetto | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Protezione del branch main](docs/ops/BRANCH_PROTECTION_MAIN.md)                       | Impostazioni di protezione richieste                              | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                                  | La coda di merge del progetto                                     | `docs/ops/OMNI_QUEUE.md`                         |
| [Runbook del merge train](docs/ops/MERGE_TRAIN.md)                                     | Procedura per la coda di merge e il merge train manuale           | `docs/ops/MERGE_TRAIN.md`                        |
| [Coda di integrazione Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)                     | Regola di opt-in per le integrazioni precomposte                  | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Quality Gates](docs/architecture/QUALITY_GATES.md)                                    | Ogni quality gate della CI                                        | `docs/architecture/QUALITY_GATES.md`             |
| [Playbook dei quality gate](docs/ops/QUALITY_GATE_PLAYBOOK.md)                         | Guida alla valutazione e alla replica del sistema dei gate        | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Contratto delle evidenze di qualità](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | Formato versionato del report di accettazione del rilascio        | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Piano della copertura](docs/ops/COVERAGE_PLAN.md)                                     | Strategia per la copertura dei test                               | `docs/ops/COVERAGE_PLAN.md`                      |
| [Avvisi di build](../../ops/BUILD_WARNINGS.md)                                         | Avvisi di build previsti e risoluzione dei problemi di Bun        | `docs/ops/BUILD_WARNINGS.md`                     |
| [Checklist del rilascio](docs/ops/RELEASE_CHECKLIST.md)                                | Passaggi di convalida prima del rilascio                          | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                             | Mantenere verde la coda e il branch di rilascio                   | `docs/ops/RELEASE_GREEN.md`                      |
| [Strategia di rilascio](../../ops/RELEASE_STRATEGY.md)                                 | Ramo LTS, canali ed etichette                                     | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                                        | Checklist decisionale del maintainer alla fine della v3.8.59      | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Baseline delle prestazioni](../../ops/PERF_BASELINE.md)                               | Baseline riproducibile delle prestazioni per il ramo LTS          | `docs/ops/PERF_BASELINE.md`                      |
| [Suite di omologazione](docs/ops/HOMOLOGATION.md)                                      | Convalida E2E in un ambiente reale                                | `docs/ops/HOMOLOGATION.md`                       |
| [Operazioni sui runner box](docs/ops/RUNNER_BOX.md)                                    | Operazioni sui runner CI self-hosted                              | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### Se stai cercando note sulle risorse

Note sulle risorse immagine conservate in `docs/`. Oggetto: **Documentazione di lavoro**.

| Documento                                            | <img width="2000" height="0" alt=""> A cosa risponde     | File                          |
| ---------------------------------------------------- | -------------------------------------------------------- | ----------------------------- |
| [Icone delle bandiere](../../assets/flags/README.md) | Bandiere dei paesi utilizzate dal selettore della lingua | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# Principali contributori

> OmniRoute è plasmato da un'appassionata comunità open source. Queste persone hanno dato contributi eccezionali che incidono direttamente sulla qualità, sulla stabilità e sulla diffusione del progetto. **Grazie.**

<a id="external-contributors-by-merged-pull-requests"></a>

### Contributori esterni per pull request unite

<table>
  <tr><th align="center">Posizione</th><th align="left">Contributore</th><th align="center">PR unite</th><th align="right">~Righe modificate</th></tr>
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

<sub>Censimento effettuato il 2026-11-16 alle 15:55:12 UTC su <code>release/v3.8.54</code> e ricontrollato per le unioni successive il 2026-11-17 alle 00:12 UTC. Il censimento GitHub GraphQL paginato contiene 10,685 PR unite: 4,399 dal proprietario del repository, 249 da Dependabot, 6 da altri bot/app e <b>6,031 PR esterne provenienti da 922 contributori distinti</b>. Le “righe modificate” corrispondono alle aggiunte + eliminazioni di GitHub, lette il 2026-11-17 per ogni PR conteggiata in questa tabella, e includono file generati, file di blocco, cataloghi, traduzioni e documentazione; indicano il churn, non le LOC scritte. 46 delle 2,716 PR in questa tabella riportano differenze GitHub superiori a 500,000 righe (ad esempio #13399, una singola aggiunta di provider, elenca 2,347 file modificati), il che gonfia diversi totali riportati sopra. Le posizioni a pari merito sono raggruppate.</sub>

<a id="github-attributed-commits"></a>

### Commit attribuiti a GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 commit attribuiti da GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 commit attribuiti da GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 commit attribuiti da GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 commit attribuiti da GitHub</sub>
    </td>
  </tr>
</table>

<sub>Ricontrollato il 2026-11-17 00:12:50 UTC: commit attribuiti da GitHub riportati dall'API Contributors del repository per il ramo predefinito <code>release/v3.8.54</code>. L'API ha restituito 944 identità (430 utenti, 2 bot, 512 anonime); questa tabella esclude il maintainer, i bot e le identità anonime e mantiene i pari merito. È distinto sia dalla classifica delle PR unite riportata sopra, sia dal censimento dei metadati Git riportato sotto.</sub>

> 🙏 Le funzionalità, le correzioni di bug e i miglioramenti dell'infrastruttura di questi contributori sono una **parte fondamentale** di ciò che rende OmniRoute affidabile e ricco di funzionalità. Ogni pull request, ogni caso di test e ogni file di traduzione i18n sono importanti. L'open source è costruito da persone come loro.

</div>

---

<br/>

<a id="sponsors"></a>

## Sponsor

<div align="center">

Un sentito ringraziamento alle persone che finanziano OmniRoute di tasca propria: ogni contributo mantiene il progetto gratuito, indipendente e in evoluzione.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Sponsor mensile attivo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Sponsor mensile attivo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Sponsor attivo una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Sponsor attivo una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Sostenitore mensile precedente</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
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
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Sostenitore precedente una tantum</sub>
    </td>
  </tr>
</table>

<sub>… e altre persone che preferiscono restare anonime 💛</sub>

<sub>Sponsor pubblici di GitHub Sponsors nuovamente verificati il 2026-11-17 tramite l'API GraphQL di GitHub Sponsors: 13 sponsorizzazioni pubbliche (4 attive, 9 precedenti) su 17 totali. Lo stato <code>isActive</code> di GitHub determina le etichette attive riportate sopra; i precedenti sostenitori pubblici una tantum continuano a essere ringraziati, mentre gli sponsor privati restano anonimi. Le donazioni tramite Ko-fi, Buy Me a Coffee, Liberapay, PIX e criptovalute non sono elencate perché non dispongono di un record pubblico dello sponsor.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Diventa uno sponsor →</a></b> — ogni dollaro contribuisce a mantenere OmniRoute gratuito e indipendente.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## Oltre 1.200 collaboratori

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Verificato il 17/11/2026 al commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commit, cronologia completa): <b>1.317 identità Git umane normalizzate</b> — 943 compaiono come autori di commit (incluso il manutentore) e 374 solo nei trailer espliciti <code>Co-authored-by</code>. Il censimento applica <code>.mailmap</code>, confronta gli indirizzi e-mail senza distinzione tra maiuscole e minuscole, unisce gli indirizzi GitHub noreply numerici e semplici solo quando codificano lo stesso handle, esclude 138 identità di bot/agenti/servizi/segnaposto e i valori dei trailer che non sono indirizzi e-mail, e non unisce i normali indirizzi e-mail solo perché i nomi visualizzati corrispondono. La cifra precedente (1.074 a <code>1c7135e0fb</code>) era stata misurata su una cronologia che conteneva solo 7.972 dei 12.041 commit di quel commit; ripetendo questo metodo sulla cronologia completa di <code>1c7135e0fb</code> si ottengono 1.235, quindi l'aumento da allora deriva da nuovi collaboratori, non da un metodo meno rigoroso. L'immagine sopra è ricavata dall'API GitHub Contributors (944 identità) e mostra meno volti rispetto al censimento Git.</sub>

<a id="how-to-contribute"></a>

### Come contribuire

1. Crea un fork del repository
2. Crea un branch dal tip `release/vX.Y.Z` **attivo** (non da `main`) — consulta [Modello di branching e rilascio](docs/ops/BRANCHING_MODEL.md)
3. Crea il tuo branch per la funzionalità (`git checkout -b feat/amazing-feature`)
4. Esegui il commit delle modifiche (`git commit -m 'feat: add amazing feature'`)
5. Esegui il push sul branch (`git push origin feat/amazing-feature`)
6. Apri una Pull Request con **base = quel branch `release/vX.Y.Z`**

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) per le linee guida dettagliate.

<a id="releasing-a-new-version"></a>

### Rilasciare una nuova versione

```bash
# Crea un rilascio — npm publish viene eseguito automaticamente
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## Stelle

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Grafico della cronologia delle stelle" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Ringraziamenti

OmniRoute poggia sulle spalle dei giganti. È iniziato come fork di **[9router](https://github.com/decolua/9router)** e come porting TypeScript del progetto Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — e da lì, ogni sottosistema riportato di seguito è stato ispirato da un progetto open source che ci è arrivato prima. Ognuno di essi ha contribuito a definire una parte concreta di OmniRoute. Questo è il nostro ringraziamento a tutti loro. 🙏

> ⭐ conteggi delle stelle verificati tramite l'API REST di GitHub il 16 novembre 2026 — andate a dare una stella a questi progetti. I conteggi sono un'istantanea esatta riferita a quella data e cambieranno naturalmente. GrokBridge ha restituito HTTP 404 in quella data; la relativa attribuzione è mantenuta.

<a id="lineage--gateway"></a>

### Genealogia e gateway

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Il progetto originale su cui si basa questo fork — qui esteso con API multimodali e una riscrittura completa in TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>L'implementazione Go che ha ispirato questo porting JavaScript / TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Il gateway AI il cui dataset pubblico dei prezzi alimenta la sincronizzazione del monitoraggio dei costi e il cui modello di normalizzazione dei provider ha orientato il nostro routing.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Codice sorgente MIT adattato al bridge vendorizzato ChatGPT Web → Codex Responses, inclusi gli adapter per sessione del browser, framing delle risposte, utilizzo e ricerca web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Pattern integrati nel recupero degli stream, negli alias no-thinking, nella ricerca web di fallback, nei limiti a finestra scorrevole, nella redazione dei log e nei flussi di avvio rafforzati.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Pattern di scelta degli strumenti, vincolo dell'output e commit degli strumenti di Cursor Composer adattati all'executor nativo di Cursor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Pattern di nuovo accesso e rotazione dei refresh token integrati nella riautenticazione OAuth di Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Valori predefiniti di trasformazione compatibili con Claude Code e comportamento degli header di fatturazione generalizzati nel bridge di OmniRoute basato sulla configurazione.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Le sue mappature dei modelli Grok, il generatore Statsig di fake-TypeError, i valori predefiniti per richieste e dispositivo e il processore delle risposte NDJSON sono stati adattati in modo sostanziale nell'executor Grok Web di OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>La principale sorgente di codice transitiva alla base di grok2api-merged; le sue implementazioni di modelli, header, payload, Statsig e processore sono conservate nella genealogia di Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>La sorgente MIT sottostante per i valori predefiniti di payload e dispositivo di Grok, il generatore Statsig e il processore <code>result.response</code> trasmessi attraverso TQZHR e grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Una sorgente transitiva accreditata da grok2api-merged per il suo livello di proxy pool; OmniRoute conserva questa nota sulla genealogia, ma non rivendica un porting del proxy pool nel suo executor Grok Web con ambito limitato.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Il suo proxy Grok autenticato tramite cookie e il pattern di streaming <code>result.response.token</code> hanno contribuito a definire il trasporto Grok Web di OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>L'implementazione originale di Grok Web è stata consultata per la progettazione dell'upstream HTTP/browser; il suo percorso HTTP diretto deriva da GrokProxy, quindi non viene rivendicato alcun porting indipendente del codice.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### Compressione del contesto e dei token — motori

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Il progetto virale "perché usare molti token quando pochi token fanno il trucco" — la sua filosofia del linguaggio da cavernicolo alimenta la nostra modalità di compressione standard e oltre 30 regole di riempitivo/condensazione.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Compressione ad alte prestazioni dell'output dei comandi — ha ispirato il nostro motore RTK, il DSL per i filtri JSON, il recupero dell'output grezzo e la pipeline RTK → Caveman concatenata.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Compressione reversibile del contesto (SmartCrusher) — ha ispirato il nostro motore <code>headroom</code> e il pattern del marcatore di recupero <code>ccr</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Ricerca sulla compressione dei prompt (LLMLingua / LLMLingua-2) — ha ispirato il nostro motore <code>llmlingua</code> asincrono, sicuro per il codice e con apertura in caso di errore.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>Il porting JS/ONNX (MobileBERT / XLM-RoBERTa) usato come backend del thread worker per il nostro motore LLMLingua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Compressione dei token PT-BR — alimenta il nostro language pack pt-BR: riduzione dei pleonasmi e rimozione dei riempitivi ottimizzate per la grammatica portoghese brasiliana.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>La skill YAGNI-coder virale del "senior dev pigro" — ha ispirato il nostro Output Style <b>less-code</b>: indicazioni per la modifica funzionante più piccola possibile che riducono il codice _generato_ (il corrispettivo sull'asse dell'output della prosa concisa di Caveman).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Il suo stile di risposta orientato all'azione e adatto alle persone con ADHD è stato adattato allo stile di output conciso di OmniRoute in cinque lingue.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### Formati compatti, ricerca sui token e strumenti consapevoli del codice

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — il suo modello colonnare con intestazione e righe ha plasmato la nostra fase di compattazione tabellare.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Il suo formato compatto per grafi e la progettazione con profilo generico hanno guidato la compattazione tabellare di OmniRoute e il formato codec di Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>L'implementazione TypeScript MIT inclusa direttamente come vendored e ampliata come codec con profilo generico di Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Cache Brotli/SQLite + delta del contesto per sessione — ha ispirato il nostro motore <code>session-dedup</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Compattazione dell'output Bash + profili MCP — ha ispirato la nostra disciplina di abbandono della compressione e la riduzione del manifest degli strumenti MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Compressione dell'output consapevole del contenuto e specifica per tipo di file, con abbandono in caso di errore — ha convalidato la nostra distribuzione per tipo e il salto quando il guadagno è minimo.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Trova i token fantasma" — il suo pattern di trasferimento esterno + handle recuperabile ha guidato la nostra riflessione sul trasferimento esterno CCR.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Un modello di riferimento per il grafo di sessione + deduplicazione delle righe tra turni che ha guidato la progettazione di session-dedup.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON colonnare Rust + recupero indirizzato dal contenuto + deduplicazione tra messaggi — ha convalidato la progettazione dei nostri motori <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> e l'invariante stabile per la cache secondo cui la "forma compressa è indipendente dalla posizione".</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Compressione dello schema/della descrizione degli strumenti MCP — ha guidato la riduzione della cardinalità del manifest degli strumenti MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Classificazione della mappa del repository in stile Aider — ha guidato la nostra esplorazione della mappa del repository e della classificazione del recupero.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Riduzione dichiarativa dell'output della shell tramite MCP — ha convalidato la nostra compattazione dichiarativa dell'output Bash.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Toolkit per le API del compilatore TypeScript — ha ispirato la rimozione dei commenti basata sul parser, che preserva le stringhe, i template e i letterali regex.</td></tr>
</table>

<a id="memory--rag"></a>

### Memoria e RAG

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Livello di memoria universale — il suo modello proxy come confine di scrittura/lettura ha plasmato la nostra architettura della memoria.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Agenti con stato e memoria a livelli — ha ispirato il nostro modello a livelli Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>La tassonomia ProblemMap di 16 modalità ricorrenti di errore in RAG/LLM — il vocabolario condiviso nella nostra guida alla risoluzione dei problemi.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### Ispezione del traffico, MITM e proxy trasparente

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>L'intercettazione/analisi MITM del traffico tra assistenti di programmazione e LLM ha contribuito a definire i primi requisiti del Traffic Inspector. Quattro moduli precedentemente derivati — unione SSE, normalizzazione delle conversazioni, mascheramento dei segreti e sanificazione degli header — sono stati sostituiti da implementazioni indipendenti realizzate in clean room sulla base di standard di protocollo pubblici. Le due superfici di passthrough degli host (<code>passthrough.ts</code> e <code>_internal/bypass.cjs</code>) restano implementazioni interne a OmniRoute, classificate indipendentemente; non sono state riscritte nell'ambito di tale sostituzione.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Instradamento trasparente del proxy per processo — ha ispirato il nostro teardown MITM sicuro in caso di crash, i timeout di inattività dei socket, l'attribuzione dei processi tramite <code>/proc</code> e l'acquisizione TPROXY.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### Dati dei modelli, osservabilità e interfaccia utente

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Database aperto delle specifiche, dei prezzi e delle funzionalità dei modelli AI — sincronizzato nativamente nel nostro catalogo dei modelli.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>La libreria di grafi basata su nodi che alimenta i nostri Compression Studio e Combo/Routing Studio in tempo reale.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>La visualizzazione in tempo reale dei grafi dei workflow di LangGraph Studio ha ispirato la vista a cascata in tempo reale dei nostri Studios.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Il suo modello di osservabilità trace → span → generation ha plasmato il waterfall del nostro Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Osservabilità della service mesh Istio — ha ispirato i nostri badge dei circuit breaker e gli elementi visivi dei bordi di errore nel Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Loghi dei brand AI/LLM che visualizzano le icone dei provider nella nostra dashboard.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Fornisce le bandiere SVG con licenza MIT utilizzate dal selettore della lingua del README.</td></tr>
</table>

<a id="security"></a>

### Sicurezza

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Un elenco curato di librerie sicure per impostazione predefinita che guida le nostre scelte in materia di sicurezza (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### Strumenti complementari

<table>
  <tr><th align="left">Progetto</th><th align="center">⭐</th><th align="left">Come ha ispirato OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Ha ispirato la deduplicazione delle richieste, il fallback di emergenza a costo zero, le strategie Auto-Combo collegabili e la classificazione multilingue dell'intento.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>La rimappatura dei modelli basata sull'account, la convalida dei percorsi degli eseguibili e il comportamento delle etichette dei piani hanno contribuito a definire il runtime Antigravity di OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Il suo formato compatto per il conto alla rovescia del ripristino della quota ha ispirato la visualizzazione corrispondente dei limiti del provider in OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Le sue integrazioni ACP hanno ispirato il rilevamento automatico degli agenti CLI installati da parte di OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Ha identificato la superficie della quota di Grok Build; OmniRoute ha quindi verificato e corretto autonomamente il formato wire in uso.</td></tr>
</table>

<a id="license"></a>

## Licenza

Licenza MIT - consulta [LICENSE](../../../LICENSE) per i dettagli.

---

<div align="center">

**[⬆ Torna all'inizio](#omniroute--the-free-ai-gateway)** · Realizzato con ❤️ per la comunità open source dell'IA.

<sub>Creato da <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · Licenza MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- Discussioni GitHub abilitate per domande e risposte della comunità -->

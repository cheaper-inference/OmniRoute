# README (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Nemokami AI vartai

**~ 11.8B\* nemokamų žetonų per mėnesį. 431 teikėjas, 74 su nemokama prieiga. 300 skirtingų nemokamų modelių. Vienas su OpenAI suderinamas galutinis taškas.**

OmniRoute už vieno `/v1` API pateikia daugybę nemokamų AI teikėjų lygių kartu su jūsų mokamais raktais ir bet kokiu tinkintu su OpenAI suderinamu galu. Jis pasirenka maršrutą kiekvienai užklausai ir pereina prie kito teikėjo, kai jis pasiekia limitą. Jis seka kiekvieną kvotą, todėl žinote, kas liko, o greitas suspaudimas leidžia ilgiau išlaikyti kiekvieną kvotą. Raktai yra užšifruoti jūsų kompiuteryje. Visa tai nemokama ir atviro kodo.

[![npm versija](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Naujausia leidimas](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Žvaigždės](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Licencija: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · nemokamame kataloge šiandien yra 343 katalogo eilutės su nemokama prieiga ir 33 telkiniai su paskelbta kvota

<sub>\* Kiekvienos katalogo eilutės suma, įskaitant pasibaigusius pasiūlymus, skaičiuojant nemokamos pakopos katalogus. Skaičiuojant kiekvieną bendrinamą kvotą vieną kartą, viena paslaugų teikėjo paskyra šiandien pasiekia apie 134 mln. ~ per mėnesį. [Kaip skaičiuojame →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Sukūrė [Diego Souza](https://github.com/diegosouzapw)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/MainOmniRoute-dark.png">
  <img src="./docs/screenshots/MainOmniRoute.png" alt="OmniRoute Dashboard" width="820"/>
</picture>

<br/>
<br/>

<img src="./docs/diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Never stop coding. Every AI tool → 431 providers — 140+ with a free offer — through one endpoint. Claude Code, Codex, Cursor, Cline, Copilot & Antigravity into FREE Claude / GPT / Gemini with auto-fallback. RTK + Caveman stacked compression saves 15–95% tokens (~89% avg) — never hit limits. 431 AI providers · 140+ with a free offer · 22 routing strategies · $0 to start. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~ 11.8B\* nemokami žetonai / mėnuo visose trečiųjų šalių nemokamose pakopose

</div>

> **Viskas čia nemokama. Nėra mokamos sienos.**<br/> ★ [Patinka? Pažymėkite mus žvaigždute GitHub](https://github.com/cheaper-inference/OmniRoute)

Kituose kataloguose už visą gyvenimą trunkančią prieigą prie tiesioginių duomenų imamas mokestis nuo US USD per metus iki 49 US. Čia viskas nemokama. <sub> Kainos tikrintos 2026-11-18.</sub>

> **Atsineškite savo paslaugų teikėjo paskyras.** Tai yra nemokamos trečiųjų šalių pakopos, o ne simbolinė OmniRoute dotacija. Prisiregistruokite, gaukite kredencialus, kai paslaugų teikėjas jų prašo, ir prijunkite tuos, kuriuos galite naudoti. Kiekvienas teikėjas nustato savo apribojimus, prieinamumą ir sąlygas.
>
> Laisvų pakopų sudėjimas rankomis reiškia dešimtis SDKs, dešimtis normų limitų ir neaišku, kas jums liko. OmniRoute saugo 343 katalogo eilutes su nemokama prieiga ir apskaičiuoja tikrąjį skaičių iš 33 telkinių su paskelbta kvota, kiekvienas bendras telkinys skaičiuojamas vieną kartą. Kvotos, kurios atidaromos tik patikrinus regioninę tapatybę (šiandien, ModelScope), rodomos atskirai, 12 mln. +~ už regioninės tapatybės patvirtinimo ir niekada nepridedamos prie tikrojo skaičiaus. Tai, kas liko, rodoma prietaisų skydelyje (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Kiekvienos katalogo eilutės suma, įskaitant pasibaigusius pasiūlymus, skaičiuojant nemokamos pakopos katalogus. Skaičiuojant kiekvieną bendrinamą kvotą vieną kartą, viena paslaugų teikėjo paskyra šiandien pasiekia apie 134 mln. ~ per mėnesį. [Kaip skaičiuojame →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Animuota tiesioginio `/dashboard/free-tiers` puslapio santrauka. Kaip skaičiuojama kiekviena figūra:** [docs/reference/FREE_TIERS.md#kaip-mes-skaičiuojam](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> <sub> Katalogas paskutinį kartą tikrintas 2026-12-07. Figūros juda į abi puses. Teikėjas baigia nemokamą pakopą ir tikrasis skaičius sumažėja. Naujas nusileidžia ir lipa. Mes skelbiame tai, ką skaičiuoja katalogas, o ne geriausiu atveju.</sub>

<br/>

<div align="center">

### Prisijunkite prie bendruomenės

**👋 Sekite prižiūrėtoją — pirmiausia gaukite naujus teikėjus, leidimus ir patarimus:**

[![Sekite Diego on LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Sekite @diegosouzapw on GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Svetainė](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Klausimai, patarimai teikėjams, planas ir palaikymas → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brazil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Oficialus kanalas](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [portalas](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Žvaigždės](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Žvaigždžių istorijos reitingas](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub rangas](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Atvirojo kodo LLM vartai](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## Gateway toliau auga

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute leidimų juosta. Parengimo langas: v3.8.50–v3.8.53 (registras, dekompozicija, begalvė veiksena) ir v3.8.54 (leidimų infrastruktūra, paskutinis parengiamasis leidimas). Validavimo langas, tik pataisos, dokumentacija, vertimai ir teikėjų atnaujinimai: v3.8.55 apibūdinimo testai ir ribos, v3.8.56 kanarėlė ir našumo bazinė linija, v3.8.57 saugumo ir atitikties patikra, v3.8.58 3.9.0 leidimo parengimo bandymas, v3.8.59 galutinis įšaldymas ir GO/NO-GO. Tada v3.9.0 LTS: stabili/v3 linija, o v4 atveriama develop šakoje. v3.8.60 nėra."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>teikėjai</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>unikalūs pokalbių modelių ID</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>teikėjai, pažymėti kaip siūlantys nemokamą pasiūlymą</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>viešosios maršrutizavimo strategijos</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Pokalbių skaičiai išmatuoti v3.8.55 leidime (2026 m. gruodžio 5 d.): 1,614 ID 3,335 teikėjo / modelio porose. Nemokamo pasiūlymo žyma nustatoma pagal toliau pateiktą katalogo auditą.</sub></td>
  </tr>
</table>

Teikėjų ir modelių bendras skaičius leidimuose nuo v3.8.55 iki v3.8.59 išmatuojamas kiekvieno leidimo parengimo metu. Tikslinių reikšmių nėra.

<p align="center"><b><a href="ROADMAP.md">Veiksmų planas</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Leidimų strategija</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO kontrolinis sąrašas</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS palaikymo laikotarpis</a></p>

<br/>

## Pasiekiama

<div align="center">

[![npm versija](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![npm atsisiuntimai per mėnesį](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Naujausias leidimas](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker atsisiuntimai](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Leidimo išteklių atsisiuntimai](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Licencija: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Kiekvienas šio README skyrius sugrupuotas pagal tai, ką norite daryti.

| Tikslas                             | Skyriai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pradžia**                         | [Įdiegimas, prisijungimas prie tiekėjo ir pirmosios užklausos siuntimas](#install-connect-a-provider-then-route-through-one-endpoint) · [Greitasis startas](#quick-start) · [Daugiau diegimo būdų](#more-install-methods--docker-source-pnpm-arch) · [Nemokamo lygio žetonų biudžetas](#free-tokens) · [Kalbos](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Suprasti**                        | [Pažadas](#the-promise) · [Kodėl OmniRoute?](#why-omniroute) · [Kuo OmniRoute išsiskiria](#what-sets-omniroute-apart) · [Šliuzas nuolat auga](#the-gateway-keeps-growing) · [Kas naujo](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Maršrutizuoti**                   | [Deriniai](#combos-the-flagship) · [Nulinės konfigūracijos `auto`](#zero-config-just-use-auto) · [22 maršrutizavimo strategijos](#routing-strategies) · [Atsparumo sluoksniai](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Tiekėjai ir įrankiai**            | [DI tiekėjai](#ai-providers) · [Visos pagrindinės laboratorijos](#every-major-lab--through-one-endpoint) · [Nemokamai kasdien arba kas mėnesį](#free-every-day-or-month) · [Bandomosios versijos ir registracijos kreditai](#trial-and-signup-credits) · [Suderinamos CLI ir programavimo agentų priemonės](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Paleiskite**                      | [Kur veikia OmniRoute](#where-omniroute-runs) · [OmniCopilot, skirtas VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray, skirta macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privatu ir orientuota į vietinį veikimą](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **CLI ir protokolai**               | [Visas CLI, MCP ir A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Nuotolinis režimas](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Prijunkite agentą](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Taupykite žetonus**               | [Suspaudimo apžvalga](#save-1595-tokens--automatically) · [Kaip tai veikia](#how-it-works--pipeline-architecture--savings-math) · [13 variklių stekas](#engine-stack) · [Išvesties stiliai ir kiekvienos užklausos valdymas](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Peržiūrėkite**                    | [OmniRoute veikimas](#omniroute-in-action) · [Vaizdo įrašų vadovai](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Nuorodos**                        | [Technologijų stekas](#tech-stack) · [Dokumentacija](#documentation) · [Nauji naudotojai](#if-you-are-new-to-omniroute) · [Operatoriai](#if-you-are-deploying-or-operating-a-server) · [Maršrutizavimo dokumentacija](#if-you-want-to-control-how-requests-are-routed) · [Išlaidos ir kvota](#if-you-want-to-track-spend-and-quota) · [Teikėjų vadovai](#if-you-are-connecting-a-specific-provider) · [Žetonai ir kontekstas](#if-you-want-to-save-tokens-or-add-context) · [Kodavimo įrankiai ir CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Plėtiniai ir srautas](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Pradiniai tarpiniai serveriai](#if-you-route-upstream-traffic-through-proxies) · [Saugumo peržiūra](#if-you-are-reviewing-security) · [Kodas](#if-you-want-to-understand-the-code) · [Prisidėjimas](#if-you-want-to-contribute) · [Išteklių pastabos](#if-you-are-looking-for-asset-notes) |
| **Bendruomenė**                     | [Bendruomenė ir pagalba](#community--help) · [Prisijunkite prie bendruomenės](#join-the-community) · [Pagrindiniai prisidėjusieji](#top-contributors) · [Pagal sujungtas pull užklausas](#external-contributors-by-merged-pull-requests) · [Pagal GitHub priskirtus pakeitimus](#github-attributed-commits) · [Visi prisidėjusieji](#1200-contributors) · [Kaip prisidėti](#how-to-contribute) · [Naujos versijos išleidimas](#releasing-a-new-version) · [Žvaigždutės](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Palaikymas ir kredito nurodymai** | [Palaikyti OmniRoute](#support-omniroute) · [Rėmėjai](#sponsors) · [Atvirojo kodo draugai](#supported-by-our-open-source-friends) · [Licencija](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Padėkos**                         | [Apžvalga](#acknowledgments) · [Kilmė ir šliuzas](#lineage--gateway) · [Suglaudinimo varikliai](#context--token-compression--engines) · [Kompaktiški formatai ir kodą atpažįstantys įrankiai](#compact-formats-token-research--code-aware-tooling) · [Atmintis ir RAG](#memory--rag) · [Srauto tikrinimas ir MITM](#traffic-inspection-mitm--transparent-proxy) · [Modelio duomenys, stebimumas ir naudotojo sąsaja](#model-data-observability--ui) · [Sauga](#security) · [Papildomi įrankiai](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

<a id="languages"></a>

<div align="center">
  <b>🌐 67 kalbomis</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Anglų (en)" title="Anglų (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Portugalų — Brazilija (pt-BR)" title="Portugalų — Brazilija (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Portugalų (pt)" title="Portugalų (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Ispanų (es)" title="Ispanų (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Prancūzų (fr)" title="Prancūzų (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italų (it)" title="Italų (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Vokiečių (de)" title="Vokiečių (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Olandų (nl)" title="Olandų (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Rusų (ru)" title="Rusų (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ukrainiečių (uk-UA)" title="Ukrainiečių (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Lenkų (pl)" title="Lenkų (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Čekų (cs)" title="Čekų (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Slovakų (sk)" title="Slovakų (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Rumunų (ro)" title="Rumunų (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Vengrų (hu)" title="Vengrų (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Bulgarų (bg)" title="Bulgarų (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Danų (da)" title="Danų (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Suomių (fi)" title="Suomių (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norvegų (no)" title="Norvegų (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Švedų (sv)" title="Švedų (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Kinų — supaprastintoji (zh-CN)" title="Kinų — supaprastintoji (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Kinų — tradicinė (zh-TW)" title="Kinų — tradicinė (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Japonų (ja)" title="Japonų (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Korėjiečių (ko)" title="Korėjiečių (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Tajų (th)" title="Tajų (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vietnamiečių (vi)" title="Vietnamiečių (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Indoneziečių (id)" title="Indoneziečių (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malajiečių (ms)" title="Malajiečių (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipiniečių (phi)" title="Filipiniečių (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Gudžaratų (gu)" title="Gudžaratų (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Maratų (mr)" title="Maratų (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tamilų (ta)" title="Tamilų (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Telugų (te)" title="Telugų (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Bengalų (bn)" title="Bengalų (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Persų (fa)" title="Persų (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Arabų (ar)" title="Arabų (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Hebrajų (he)" title="Hebrajų (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Turkų (tr)" title="Turkų (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azerbaidžaniečių (az)" title="Azerbaidžaniečių (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Svahilių (sw)" title="Svahilių (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Graikų (el)" title="Graikų (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Kroatų (hr)" title="Kroatų (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Serbų (sr)" title="Serbų (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Lietuvių (lt)" title="Lietuvių (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Estų (et)" title="Estų (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Latvių (lv)" title="Latvių (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Slovėnų (sl)" title="Slovėnų (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Maltiečių (mt)" title="Maltiečių (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Airių (ga)" title="Airių (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Kanadų (kn)" title="Kanadų (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malajalių (ml)" title="Malajalių (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Odijų (or)" title="Odijų (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Pandžabų (pa)" title="Pandžabų (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepaliečių (ne)" title="Nepaliečių (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Sinhalų (si)" title="Sinhalų (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Birmiečių (my)" title="Birmiečių (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Khmerų (km)" title="Khmerų (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausų (ha)" title="Hausų (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Jorubų (yo)" title="Jorubų (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amharų (am)" title="Amharų (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Uzbekų (uz)" title="Uzbekų (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Gruzinų (ka)" title="Gruzinų (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Armėnų (hy)" title="Armėnų (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosnių (bs)" title="Bosnių (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Įdiekite, prijunkite tiekėją, tada nukreipkite per vieną galinį tašką

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` reikia tinkamo maršruto. Naujas diegimas negali turėti tinkamų berakčių taikinių, o berakčių paslaugų teikėjas gali atmesti trečiųjų šalių klientus. Teikėjai, pažymėti `tos: avoid`, įskaitant Kiro, pagal numatytuosius nustatymus neįtraukiami į automatinį maršruto parinkimą; prisijungus prie paskyros šio nustatymo nepaisoma. Prieš pasirinkdami teikėją, peržiūrėkite [nemokamų lygių vadovą](docs/getting-started/FREE-TIERS-GUIDE.md).</sub>

<sub>Nukopijuokite ir įklijuokite greitos pradžios scenarijus** Python, Node.js, PHP ir cURL** : [`examples/quickstart/`](examples/quickstart/). Žingsnis po žingsnio versija: [Greita pradžia](#quick-start).</sub>

<br/>

<br/>

# Pažadas

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Kodėl OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Remia mūsų atvirojo kodo draugai

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — atvirojo pasaulio intelektas · 2,8 trln. parametrų · 1 mln. žetonų kontekstas"/>
  </a>
</p>

> **Norite tapti atvirojo kodo draugu?** Tai įmonės, kurios remia atvirąjį kodą ir padeda „OmniRoute“ veikti — viešai nurodome, kam panaudojamas kiekvienas jų skirtas žetonas. Susisiekite: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="public/providers/kimi-logomark-dark.svg">
          <img src="public/providers/kimi-logomark-light.svg" width="64" alt="Kimi („Moonshot AI“)"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Steigiamasis atvirojo kodo draugas"/>
    </td>
    <td>
      Dėkojame <b>Kimi („Moonshot AI“)</b>, mūsų steigiamajam atvirojo kodo draugui, už šio projekto rėmimą! Kimi yra dirbtinio intelekto laboratorija, kurianti atviro svorio K2 ir K3 modelių šeimas — <b>Kimi K3</b> suteikia 1 mln. žetonų konteksto langą, vietinį vaizdų atpažinimą ir pažangaus lygio programavimo galimybes už dalį uždarų modelių kainos, be to, veikia iš karto su Claude Code, Codex ir visais programavimo įrankiais, kuriuos aptarnauja „OmniRoute“.
      <br/><br/>
      <b>Ką įgalina Kimi parama:</b> Kimi API kreditai finansuoja „OmniRoute“ dirbtinio intelekto patvirtinamą leidimų pipeline — etapą <i>merge validation powered by Kimi K3</i>, kuris peržiūri kiekvieną pull request prieš jam patenkant į leidimą — ir kasdienį funkcijų kūrimą. Visavertis Kimi palaikymas teikiamas abiem būdais: tiesioginėje <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) ir <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code programavimo plane</a> (OAuth ir API raktas). „OmniRoute“ taip pat yra pirmasis Brazilijos atvirojo kodo projektas Kimi paramos programoje. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Gaukite Kimi API raktą su 15 % papildomų kreditų →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Atvirojo kodo draugas"/>
    </td>
    <td>
      Dėkojame <b>Cheaper Inference</b>, „OmniRoute“ atvirojo kodo draugui, už šio projekto rėmimą! Cheaper Inference yra pagal kainą reitinguojamas šliuzas, perparduodantis 42 pažangiausius modelius — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok ir MiniMax — per vieną su OpenAI suderinamą galinį tašką, nukreipiantis kiekvieną užklausą pigiausiam tinkamam teikėjui ir niekada netaikantis didesnės kainos nei modelio kūrėjo nurodyta kaina.
      <br/><br/>
      <b>Visavertis palaikymas „OmniRoute“:</b> Chat Completions, vietinis <code>/v1/responses</code> galinis taškas, vaizdai, įrankių iškvietimas ir 3 vaizdų modeliai (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, pasiekiami kaip <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Gaukite API raktą →</b></a>
    </td>
  </tr>
</table>

<sub>Nuorodos su žyma <code>aff=omniroute</code> yra partnerių nuorodos. Jos finansuoja projektą jums nepatiriant jokių papildomų išlaidų.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Partnerių akcijos</b> — nemokami registracijos kuponai iš mūsų neremiamų teikėjų (spustelėkite, kad išskleistumėte)</sub></summary>

<sub><i>Šis skyrius skirtas tik rekomendacijų ir kuponų kodams. Remiamos partnerystės pateiktos aukščiau esančiame skyriuje <b>🤝 Remia mūsų atvirojo kodo draugai</b>. „OmniRoute“ neturi jokios rėmimo ar partnerystės sutarties su čia išvardytais teikėjais — tai vieši kuponai, kuriais gali pasinaudoti visi.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — rekomendacijos nuoroda (oficiali svetainė: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>25 USD kasdienis prisijungimo kreditas</b>, o užsiregistravus su kvietimo kodu suteikiama dar 50 USD (patikrinta 2026-11-28; nemokamas serveris, tikėtina didesnė delsa — geriausiai tinka testavimui, ne produkcijai). Visavertis palaikymas „OmniRoute“ nuo <b>v3.8.50</b>: Chat Completions, su Anthropic suderinamas perdavimo formatas ir su OpenAI suderinamas kelias. Jo viešame modelių sąraše šiuo metu rodomi <code>gpt-6.1-sol</code> ir <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Registruotis →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Partnerių nuoroda — „OmniRoute“ neturi jokios rėmimo ar partnerystės sutarties su šiuo teikėju.</i></sub>
    </td>
  </tr>
</table>

<sub>Žinote kitą teikėją, siūlantį dosnų nemokamą registracijos kuponą, kuris būtų naudingas „OmniRoute“ naudotojams? Sukurkite issue ir mes jį čia pridėsime.</sub>

</details>

<br/>

## Deriniai: pagrindinė funkcija

1. **Pradėkite nuo `auto`.** Nustatykite modelį su „OpenAI“ suderinamame kliente. „OmniRoute“ iš prijungtų teikėjų sukuria virtualų derinį ir tiesiogiai įvertina kandidatus.
2. **Išsaugokite derinį, kad galėtumėte jį labiau valdyti.** Pasirinkite pavadinimą, tikslinių modelių sąrašą ir strategiją, tada naudokite tą pavadinimą kaip modelį. Strategija nustato, kuris tikslas naudojamas pirmiausia ir kaip bandomi kiti.

Derinys automatiškai nukreipia užklausas per modelius. Išeikvojus kvotą, sutrikus teikėjo veikimui arba užblokavus modelį, bandomas kitas tinkamas ir veikiantis tikslas.

### Be konfigūracijos: tiesiog naudokite `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Variantai suderina svorius. Nukreipiant pagal paskutinį žinomą veikiantį teikėją, naudojamas paskutinis sėkmingas teikėjas, kol jis nustoja veikti, tada kandidatai įvertinami iš naujo. `auto/fast` ir `auto/cheap` išreiškia pageidavimus, tačiau negarantuoja, kad modelis bus greičiausias ar pigiausias.

| Modelio ID          | Veikimas                                                                                                                                                                                                                                                                                                                                                                                                    |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Subalansuoti numatytieji svoriai.                                                                                                                                                                                                                                                                                                                                                                           |
| `auto/fast`         | Teikia pirmenybę mažai delsai ir teikėjo būklei.                                                                                                                                                                                                                                                                                                                                                            |
| `auto/cheap`        | Teikia pirmenybę mažesnėms katalogo kainoms.                                                                                                                                                                                                                                                                                                                                                                |
| `auto/coding`       | Kodo generavimui skirti į kokybę orientuoti svoriai.                                                                                                                                                                                                                                                                                                                                                        |
| `auto/smart`        | Į kokybę orientuoti svoriai su 10 % tyrinėjimu (numatytoji reikšmė – 5 %).                                                                                                                                                                                                                                                                                                                                  |
| `auto/lkgp`         | Aiškus nukreipimas pagal paskutinį žinomą veikiantį teikėją, naudojant tokius pačius svorius kaip `auto`.                                                                                                                                                                                                                                                                                                   |
| `auto/subscription` | Naudoja tik tiesiogiai patikrintą plano kvotą. Kai jos nėra, grąžina HTTP 503 ir išvengia mokamo atsarginio varianto.                                                                                                                                                                                                                                                                                       |
| `auto/thrifty`      | Planas → be rakto → nemokamas → pigus → aukščiausios klasės. Gali pasiekti mokamus modelius ir, kai leidžia kvota bei laukimo laikotarpis, grįžta prie plano.                                                                                                                                                                                                                                               |
| `auto/offline`      | Teikia pirmenybę kvotos ir dažnio ribojimo atsargai. Užklausos vis tiek siunčiamos jūsų teikėjams.                                                                                                                                                                                                                                                                                                          |
| `auto/chaos`        | Lygiagrečiai naudoja po vieną modelį iš kiekvieno teikėjo – pagal numatytuosius nustatymus iki penkių, o sukonfigūravus – iki dešimties. Vienas tarpinis iškvietimas vienam modeliui. Grąžina aukščiausią reitingą gavusį atsakymą arba paskutinį sėkmingą grupės atsakymą, jei aukščiausią reitingą gavęs modelis nesuveikia. Naudokite `fusion`, kad atsakymai būtų susintetinti pasitelkiant vertintoją. |

Kategorijų ir pasirenkamų lygių pavyzdžiai: `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` ir `auto/vision`. Jei nė vienas prijungtas kandidatas neatitinka, užklausa grąžina HTTP 503, o telkinys lieka siauras. [„Auto-Combo“ vadovas](./docs/routing/AUTO-COMBO.md) · [Nukreipimas, pirmenybę teikiant prenumeratai](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Arba sukurkite savo: 22 nukreipimo strategijos

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI priima 15 iš 22 strategijų. Valdymo skydas ir combos API priima visas 22.

| Strategija          | Elgsena                                                                                                                                                                                                                                                          |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Tiesiogiai reitinguoja kandidatus naudodama 16 veiksnių „Auto-Combo“ vertinimo mechanizmą.                                                                                                                                                                       |
| `cache-optimized`   | Teikia pirmenybę paskyrai, kuri, tikėtina, talpykloje turi užklausos prefiksą.                                                                                                                                                                                   |
| `context-optimized` | Pirmiausia bando didžiausią žinomą konteksto langą.                                                                                                                                                                                                              |
| `context-relay`     | Išlaiko jūsų tvarką ir, perjungdama paskyras, perduoda pokalbio santrauką.                                                                                                                                                                                       |
| `cost-optimized`    | Rikiuoja pagal kataloge nurodytą įvesties žetonų kainą, o nežinomas reikšmes perkelia į galą. Galutinė užklausos kaina gali skirtis.                                                                                                                             |
| `expiry-first`      | Pirmiausia naudoja kvotą, kuri, tikėtina, greitai baigs galioti: pirmenybė teikiama didžiausiam likučiui per valandą iki atkūrimo.                                                                                                                               |
| `fill-first`        | Lieka prie pirmo pasiekiamo tikslo, kol jo kvota baigiasi arba jis sugenda, tada pereina prie kito.                                                                                                                                                              |
| `fusion`            | Lygiagrečiai pateikia užklausą skydeliui ir liepia vertintojui susintetinti vieną atsakymą.                                                                                                                                                                      |
| `headroom`          | Pasirenka didžiausią laisvą pajėgumą 5 valandų ir savaitiniuose languose.                                                                                                                                                                                        |
| `jev`               | „TypeSafe Jev“ parenka, kurie įrašai iš jūsų surikiuoto sąrašo bus vykdomi. Įjunkite `COMBO_JEV_STRATEGY_ENABLED`, kad su kiekviena užklausa būtų siunčiama ištrauka ir naudojami mokami „TypeSafe“ iškvietimai. Jei ši parinktis išjungta, taikoma jūsų tvarka. |
| `least-used`        | Pasirenka tikslą, kuriam šiame derinyje užregistruota mažiausiai užklausų.                                                                                                                                                                                       |
| `lkgp`              | Pirmiausia bando paskutinį sėkmingą teikėją, kitu atveju išlaiko jūsų tvarką.                                                                                                                                                                                    |
| `p2c`               | Atrenka du tikslus ir pasirenka pagal sėkmės rodiklį bei delsą.                                                                                                                                                                                                  |
| `pipeline`          | Kiekvieno veiksmo išvestį perduoda kitam tikslui iš eilės ir grąžina tik galutinį atsakymą.                                                                                                                                                                      |
| `priority`          | Bando tikslus jūsų nurodyta tvarka. Seanso pastovumas ją išsaugo.                                                                                                                                                                                                |
| `quota-weighted`    | Praleidžia išeikvotas paskyras ir parenka pagal likusią kvotą bei vykdomų užklausų apkrovą.                                                                                                                                                                      |
| `random`            | Kiekvienai užklausai sumaišo tvarką. Tas pats pirmas tikslas gali būti pasirinktas pakartotinai.                                                                                                                                                                 |
| `reset-aware`       | Įvertina likusią kvotą ir laiką iki atkūrimo seanso bei savaitiniuose languose.                                                                                                                                                                                  |
| `reset-window`      | Bando paskyrą, kurios kvotos langas bus atkurtas anksčiausiai.                                                                                                                                                                                                   |
| `round-robin`       | Eilės tvarka rotuoja tikslus, pagal numatytuosius nustatymus kiekvienam tikslui skirdama po tris sėkmingas užklausas.                                                                                                                                            |
| `strict-random`     | Traukia iš sumaišytos kaladės, todėl kiekvienas tikslas tampa pirmas po vieną kartą, o tik tada kartojamas.                                                                                                                                                      |
| `weighted`          | Pagal svorį parenka pirmą tikslą, o likusius pasilieka kaip atsarginius. Pasiskirstymas yra statistinis. Jei reikia griežtos rotacijos, naudokite `round-robin`.                                                                                                 |

Kvotų strategijos naudoja tiesioginius duomenis, kai teikėjai juos pateikia, įskaitant 5 valandų ir savaitinius prenumeratos langus. `fusion` ir `pipeline` kiekvienai užklausai pateikia kelias užklausas išoriniams teikėjams.

16 veiksnių vertinimo mechanizmas naudoja kvotą, būklę, kainą, delsą, užduoties tinkamumą, stabilumą, lygio prioritetą, lygio sąryšį, konkretumo atitiktį, konteksto sąryšį, talpyklos sąryšį, seanso pasiekiamumą, atkūrimo lango sąryšį, ryšio tankį, kokybę ir patikimumą. Svariniai koeficientai priklauso nuo profilio. Talpyklos sąryšio, atkūrimo lango sąryšio ir patikimumo svoris pagal numatytuosius nustatymus yra nulinis. [Vertinimo veiksniai](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Animuotas tinklelis, rodantis, kaip visos 22 viešosios „OmniRoute“ derinių maršrutizavimo strategijos pasirenka, rikiuoja arba grandine susieja tikslus."/>

Išsaugotame combo su `strategy: "auto"` `config.routerStrategy` pasirenka `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` arba `decision`. [Automatinio maršrutizatoriaus strategijos](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Aštuonios automatinio maršrutizatoriaus strategijos su pavyzdiniais pasirinkimais ir sugrupuotais slapyvardžiais. Kai jų sprendimų priėmėjai nepasiekiami, „nadir“ ir „decision“ grįžta prie „rules“."/>

### Atsparumas integruotas: 3 nepriklausomi sluoksniai

Klaidos apdorojamos trimis lygiais, todėl vienas sugedęs modelis nesustabdo jo paskyros, o viena sugedusi paskyra nesustabdo jos teikėjo.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="„OmniRoute“ atsparumas: 3 nepriklausomi savaime atsistatantys sluoksniai – tinkamas sluoksnis tinkamai klaidai. 1 sluoksnis, teikėjo grandinės pertraukiklis (visam teikėjui): suveikia tik dėl 408/500/502/503/504, atsidaro po 8 nesėkmių OAuth teikėjams arba 12 API rakto teikėjams, po 60 s arba 30 s pereina į HALF-OPEN tikrinimą, atsistato tingiai; kol būsena OPEN, combo nukreipia užklausą kitam teikėjui. 2 sluoksnis, ryšio atvėsimo laikotarpis (vienam raktui arba paskyrai): bazinis laikas – 5 s OAuth arba 3 s API raktui, eksponentinis laukimo didinimas su apsauga nuo vienalaikių bandymų antplūdžio, sėkminga užklausa išvalo klaidos būseną; vienas vėstantis raktas praleidžiamas, o kiti raktai toliau aptarnauja užklausas. 3 sluoksnis, modelio blokavimas (vienam modeliui): konkretaus modelio 429, 404 arba prieigos atsisakymas užblokuoja tik tą modelį, o ne visą ryšį. Galinės būsenos (uždrausta, pasibaigęs galiojimas, išnaudoti kreditai) laukia operatoriaus; tai nėra atvėsimo laikotarpiai."/>

#### Jei neveikia visas teikėjas

**Teikėjo grandinės pertraukiklis** atsidaro po 8 (OAuth) arba 12 (API rakto) nesėkmių, kurių būsenos kodai yra 408, 500, 502, 503 arba 504. Combo praleidžia šį teikėją, kol jo grandinės pertraukiklis atidarytas. Po 60 s arba 30 s viena tikrinimo užklausa nustato, ar jis užsidaro.

#### Jei vienam raktui arba paskyrai taikomas dažnio ribojimas

**Ryšio atvėsimo laikotarpis** taikomas tik tam ryšiui, o eksponentinis laukimo laiko didinimas pradedamas nuo 5 s (OAuth) arba 3 s (API raktui). Kiti to paties teikėjo raktai toliau aptarnauja užklausas.

#### Jei vienas modelis atmetamas

**Modelio blokavimas** po konkrečiam modeliui taikomo 429, 404 arba prieigos atsisakymo užblokuoja tik tą modelį tame ryšyje. Kiti tame pačiame ryšyje esantys modeliai toliau aptarnauja užklausas.

Uždrausti, pasibaigusio galiojimo ir kreditų nebeturintys ryšiai yra galinės būsenos, o ne atvėsimo laikotarpiai: jie laukia, kol juos sutvarkysite.

<sub>[„Auto-Combo“ modulis](docs/routing/AUTO-COMBO.md) · [Atsparumo vadovas](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Kas išskiria OmniRoute

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Visa metodika &amp; kiekvienos funkcijos detalė ir 9maršrutizatorius, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Paremkite „OmniRoute“

„OmniRoute“ licencijuojama pagal MIT licenciją ir prižiūrima viešai. Jei tai padeda sutaupyti laiko ar pinigų, štai kaip galite padėti išlaikyti jos nepriklausomumą. Rėmimas niekada nedaro įtakos maršrutizavimui: jis suteikia matomumą, o ne aukštesnį reitingą.

<table>
  <tr><th align="left">Būdas</th><th align="left">Geriausiai tinka</th><th align="left">Nuoroda</th></tr>
  <tr><td nowrap><b>Pažymėti saugyklą žvaigždute</b></td><td>Nemokama ir padeda didinti matomumą</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Pažymėti „OmniRoute“ žvaigždute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Vienkartiniam arba mėnesiniam rėmimui. Asmeninių paskyrų rėmimui platformos mokesčio nėra</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Greitam vienkartiniam arbatpinigiui, aukotojui nereikia registruotis</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Nedideliam, neformaliam gestui</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Pasikartojančiam rėmimui, platformą valdo ne pelno siekianti organizacija</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>įmonėms, sąskaitoms faktūroms</sub></td><td>Netrukus bus galima naudotis: kolektyvas laukia fiskalinio administratoriaus patvirtinimo ir kol kas nepriima įnašų</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazilija)</td><td>Momentinis, be mokesčių</td><td>Raktas ir QR kodas pateikti toliau</td></tr>
  <tr><td nowrap><b>Kriptovaliutos</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero netrukus)</td><td>Adresai pateikti toliau</td></tr>
</table>

### Rėmimas kaip įmonei

Įmonės jau šiandien gali paremti projektą iš GitHub organizacijos paskyros per GitHub Sponsors, kuri organizacijoms siūlo atsiskaitymą pagal sąskaitas faktūras. [Open Collective puslapis](https://opencollective.com/omniroute) paruoštas įmonėms, kurioms reikia sąskaitų faktūrų ir viešosios apskaitos, tačiau jis bus atidarytas tik fiskaliniam administratoriui jį patvirtinus. Mokesčių taikymas priklausys nuo šio administratoriaus ir jūsų šalies. „OmniRoute“ nežada, kad įnašas bus atskaitomas iš mokesčių.

### PIX (Brazilija)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="„OmniRoute“ PIX QR kodas"/>

Raktas (atsitiktinis): `5d865059-bc44-483a-962d-43ceb80126eb`

„Pix“ kopijavimas ir įklijavimas:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Kriptovaliutos

<table>
  <tr><th align="left">Moneta</th><th align="left">Tinklas</th><th align="left"><img width="2000" height="0" alt=""> Adresas</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Adresas bus pateiktas netrukus</td></tr>
</table>

> [!IMPORTANT]
> Siųskite kiekvieną monetą tik nurodytu tinklu. Perdavus netinkamu tinklu, lėšos gali būti prarastos.

Radote klaidą arba turite atsiliepimų? Atidarykite [diskusiją](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Pastabos kūrėjams:</strong> diegiant npm/postinstall, projekto patogumui kūrėjams gali būti sugeneruotas vietinis <code>.env</code> failas. Šis failas tyčia ignoruojamas naudojant <code>.gitignore</code> ir niekada neturi būti įtrauktas į saugyklą. Jei jis netyčia buvo įtrauktas, pakeiskite visus atskleistus slaptus duomenis ir pašalinkite failą iš istorijos. Rekomendacijų, kaip tvarkyti vietinius aplinkos failus ir slaptus duomenis, žr. <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>.</p>

## OmniRoute Radar

Radar yra tiesioginė, pasirašyta pirmiau pateikto nemokamo plano katalogo kopija, ir jis nemokamas visiems. Nėra mokamos sienos ir laukimo laikotarpio. Naudojimasis yra pasirinktinis, o užklausos siunčiamos tik naudojant GET. OmniRoute klientas nesiunčia į Radar jokių duomenų: nei raginimų, nei srauto, nei teikėjo konfigūracijos ar naudojimo telemetrijos.

Pirmiau pateikti skaičiai gaunami iš katalogo, pateikto kartu su šiuo leidimu. Tarp leidimų Radar gali rodyti naujesnius duomenis. Kiekvieną savaitę pridedama naujų nemokamų pasiūlymų ir akcijų. Stebėkite, kaip tikrasis skaičius auga Radar.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Kas naujo

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Naujausias leidimas. [Leidimo pastabos](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Paskyrų maršrutizavimas.** Pažymėkite „Auto combo“ paskyras kaip pageidaujamas, įprastas, rezervines arba neįtrauktas. Įjunkite perjungimą į susietą paskyrą, kai pageidaujama paskyra atsako lėtai. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Naujos derinių strategijos.** `expiry-first` teikia pirmenybę kvotai, kurios galiojimas baigiasi netrukus. `jev` naudoja System One tikslui ir jo atsarginėms parinktims pasirinkti. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Deriniai pagal galinį punktą.** Nustatykite atskirus tikslus ir strategijas pokalbiams, paieškai ir gavimui, įterpiniams, perrikiavimui, vaizdams, vaizdo įrašams, muzikai, OCR ir garsui. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Agentinės konvejerinės sekos.** Kai įrankių ciklai kartojasi nepakitus rezultatams arba įvyksta kelios nesėkmės iš eilės, valdymas grąžinamas planuotojui. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API raktų valdikliai.** Išsaugokite pakartotinai naudojamas strategijas be paslapčių ir nustatykite slenkančius penkių valandų išlaidų limitus kiekvienam raktui. [Raktų šablonai](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Prisijungimas prie teikėjų.** Naudokite „Sign in with ChatGPT“, skirtą viešai Responses API, arba prisijunkite prie Microsoft 365 Copilot naudodami darbo ar mokyklos paskyrą. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Nauji teikėjai.** Replicate papildo pokalbių funkciją, taip pat pridedamos naujos Cerebrium, Hetzner Inference ir Grokified jungtys. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Pertvarkyta valdymo skydinė, komandos išlaidų centrai, Entra ID prieigai prie API, dviejų veiksnių valdymo skydinės prisijungimas ir Kubernetes manifestai. [Leidimo pastabos](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Begalvis režimas, modelių aptikimo filtrai, kiekvieno rakto modelio prisegimas, Nadir maršrutizatorius ir LLMLingua glaudinimo šalutinis procesas. [Leidimo pastabos](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Pirmenybinis prenumeratos maršrutizavimas, `quota-weighted` strategija, orkestravimo valdymo skydinė, išplėstas kalbų palaikymas ir OpenCode v2 papildinys. [Leidimo pastabos](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, pasirenkamas Radar katalogas, OmniConductor parko delegavimas ir palaikymas, skirtas darbalaukio programai prijungti prie veikiančio serverio. [Leidimo pastabos](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Visus pakeitimus rasite faile [CHANGELOG.md](CHANGELOG.md), o planuojamus darbus – faile [ROADMAP.md](ROADMAP.md).

<br/>

## Suderinamos CLI ir kodavimo agentai

Prietaisų skydelio kataloge pateiktos **39 integracijos** (28 kodavimo įrankiai ir 11 agentų). CLI manifeste taip pat įtraukta Gemini CLI, paleidžiama naudojant `omniroute run`, ir keturi įrankiai, kuriuos jis gali tik aptikti. Iš visų jų **8** paleidžiami naudojant `omniroute run`, **12** galima nustatyti naudojant `omniroute configure`, o **16** turi specialią `setup-*` komandą. Pasirinkite norimus atitinkantį būdą.

### Jei norite paleisti įrankį viena komanda

`omniroute run` paleidžia įrankį su „OmniRoute“ URL ir raktu jo aplinkoje. Į diską nieko neįrašoma.

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/anthropics/claude-code"><img src="./public/providers/claude.svg" width="40" height="40" alt="Claude Code"/><br/><sub><b>Claude Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/openai/codex"><img src="./public/providers/codex.svg" width="40" height="40" alt="Codex CLI"/><br/><sub><b>Codex CLI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/gemini.svg" width="40" height="40" alt="Gemini CLI"/><br/><sub><b>Gemini CLI</b></sub></td>
    <td align="center" width="96"><a href="https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" height="40" alt="Qwen Code"/><br/><sub><b>Qwen Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/anomalyco/opencode"><img src="./docs/assets/cli-icons/opencode-tile.svg" width="40" height="40" alt="OpenCode"/><br/><sub><b>OpenCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://aider.chat/docs/config/options.html"><img src="./docs/assets/cli-icons/aider-tile.svg" width="40" height="40" alt="Aider"/><br/><sub><b>Aider</b></sub></a></td>
    <td align="center" width="96"><a href="https://block.github.io/goose/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/goose.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/goose.svg" width="40" height="40" alt="Goose"/></picture><br/><sub><b>Goose</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/whycorporation/whycodes"><img src="./docs/assets/cli-icons/whycodes-tile.svg" width="40" height="40" alt="WhyCodes"/><br/><sub><b>WhyCodes</b></sub></a></td>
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
omniroute setup-whycodes && omniroute run whycodes --model glm/glm-5.2

# Arba interaktyviai pasirinkite teikėją ir modelį bei įrašykite paties įrankio konfigūraciją:
omniroute configure codex   # taip pat: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Kiekviena komanda naudoja aktyvų nuotolinį kontekstą (`omniroute connect <host>`). `--dry-run` išspausdina tikslią aplinką ir argumentus nieko nepaleisdama, o `--api-key-env NAME` neleidžia raktui patekti į apvalkalo istoriją. Qwen Code ir Gemini CLI veikia laikinuose namų kataloguose, kurie ištrinami baigus darbą. WhyCodes teikėją nuskaito tik iš `config.toml`, todėl prieš `run whycodes` vieną kartą paleiskite `setup-whycodes`. → [CLI integracijos](docs/guides/CLI-INTEGRATIONS.md)

### Jei norite, kad „OmniRoute“ įrašytų įrankio konfigūraciją

`omniroute configure <tool>` leidžia pasirinkti teikėją ir modelį, tada įrašo paties įrankio konfigūracijos failą. Tai palaiko visi aštuoni paleidimo tikslai ir keturi toliau pateikti įrankiai. Dar keturi įrankiai turi specialią `setup-*` komandą.

<table>
  <tr>
    <td align="center" width="96"><a href="https://docs.cline.bot/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/cline.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cline.svg" width="40" height="40" alt="Cline"/></picture><br/><sub><b>Cline</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.continue.dev/"><img src="./public/providers/continue.svg" width="40" height="40" alt="Continue"/><br/><sub><b>Continue</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Kilo-Org/kilocode"><img src="./docs/assets/cli-icons/kilo-tile.svg" width="40" height="40" alt="Kilo Code"/><br/><sub><b>Kilo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://5dive.ai"><img src="./docs/assets/cli-icons/5dive-tile.svg" width="40" height="40" alt="5dive"/><br/><sub><b>5dive</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.cursor.com/settings/models"><img src="./public/providers/cursor.svg" width="40" height="40" alt="Cursor"/><br/><sub><b>Cursor</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.roocode.com/"><img src="./docs/assets/cli-icons/roocode-themed.svg" width="40" height="40" alt="Roo Code"/><br/><sub><b>Roo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/charmbracelet/crush"><img src="./docs/assets/cli-icons/crush-tile.svg" width="40" height="40" alt="Crush"/><br/><sub><b>Crush</b></sub></a></td>
    <td align="center" width="96"><a href="https://zed.dev/docs/ai/llm-providers#openai-api-compatible"><img src="./public/providers/zed-hosted.svg" width="40" height="40" alt="Zed"/><br/><sub><b>Zed</b></sub></a></td>
  </tr>
</table>

| <img width="2000" height="0" alt=""> Įrankis                                                 | Komanda                        | Ką įrašo                                   |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------ |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                    |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                       |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                    |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                      |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json           |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                          |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                    |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json             |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                    |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json              |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive autentifikavimo profilis             |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nieko; išveda Cursor nustatymo veiksmus    |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo importavimo JSON ir autoImport rodyklė |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                 |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                          |

### Jei jūsų įrankis priima tik bazinį URL

Šiems katalogo įrašams prietaisų skydelyje pateikiamas konkrečiam įrankiui skirtas vadovas. Nustatykite įrankio su OpenAI arba Anthropic suderinamą bazinį URL į `http://localhost:20128/v1` ir naudokite OmniRoute API raktą. Trys iš jų (Factory Droid, Cursor Agent CLI ir Warp AI) pasirinktinį bazinį URL palaiko tik iš dalies.

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/Hmbown/CodeWhale"><img src="./docs/assets/cli-icons/codewhale-tile.svg" width="40" height="40" alt="CodeWhale"/><br/><sub><b>CodeWhale</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/hunterbown/deepseek-tui"><img src="./public/providers/deepseek.svg" width="40" height="40" alt="DeepSeek TUI"/><br/><sub><b>DeepSeek TUI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/factory.svg" width="40" height="40" alt="Factory Droid"/><br/><sub><b>Factory Droid</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/antinomyhq/forge"><img src="./docs/assets/cli-icons/forge-tile.svg" width="40" height="40" alt="ForgeCode"/><br/><sub><b>ForgeCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://x.ai/cli"><img src="./public/providers/grok.svg" width="40" height="40" alt="Grok Build"/><br/><sub><b>Grok Build</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes Agent"/></picture><br/><sub><b>Hermes Agent</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/1jehuang/jcode"><img src="./docs/assets/cli-icons/jcode-tile.svg" width="40" height="40" alt="jcode"/><br/><sub><b>jcode</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.letta.com"><img src="./docs/assets/cli-icons/letta-tile.svg" width="40" height="40" alt="Letta CLI"/><br/><sub><b>Letta CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/can1357/oh-my-pi"><img src="./docs/assets/cli-icons/omp-tile.svg" width="40" height="40" alt="Oh My Pi"/><br/><sub><b>Oh My Pi</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/openclaw.svg" width="40" height="40" alt="OpenClaw"/><br/><sub><b>OpenClaw</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://github.com/badlogic/pi"><img src="./docs/assets/cli-icons/pi-tile.svg" width="40" height="40" alt="Pi"/><br/><sub><b>Pi</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/PrimeIntellect-ai/prime-agent"><img src="./docs/assets/cli-icons/prime-agent-tile.svg" width="40" height="40" alt="Prime Agent"/><br/><sub><b>Prime Agent</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/leonardcser/smelt"><img src="./docs/assets/cli-icons/smelt-tile.svg" width="40" height="40" alt="Smelt"/><br/><sub><b>Smelt</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/asheshgoplani/agent-deck"><img src="./docs/assets/cli-icons/agent-deck-tile.svg" width="40" height="40" alt="Agent Deck"/><br/><sub><b>Agent Deck</b></sub></a></td>
    <td align="center" width="96"><a href="https://code.visualstudio.com/docs/copilot/overview"><img src="./public/providers/copilot.svg" width="40" height="40" alt="GitHub Copilot"/><br/><sub><b>GitHub Copilot</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://docs.cursor.com/advanced/api"><img src="./public/providers/cursor.svg" width="40" height="40" alt="Cursor Agent CLI"/><br/><sub><b>Cursor Agent CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.openinterpreter.com/"><img src="./docs/assets/cli-icons/interpreter-tile.svg" width="40" height="40" alt="Open Interpreter"/><br/><sub><b>Open Interpreter</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Gitlawb/openclaude"><img src="./docs/assets/cli-icons/openclaude-tile.svg" width="40" height="40" alt="OpenClaude"/><br/><sub><b>OpenClaude</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.warp.dev/"><img src="./docs/assets/cli-icons/warp-tile.svg" width="40" height="40" alt="Warp AI"/><br/><sub><b>Warp AI</b></sub></a></td>
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="Custom CLI"/><br/><sub><b>Custom CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Jei jūsų įrankis neturi bazinio URL nustatymo arba yra tik aptinkamas

Šie įrankiai nepriima pasirinktinio bazinio URL. „ZCode“ jungiasi per savo vietinį programų serverį, „Antigravity“ ir „Kiro“ – per „OmniRoute“ MITM taikinius, o „Hermes“ turi tik instrukcijų įrašą (bazinį URL nustatykite naudodami „Hermes Agent“). „Amp“, „Devin CLI“, „Qoder CLI“ ir „Windsurf“ aptinkami jūsų kompiuteryje, tačiau jų nėra kataloge.

<table>
  <tr>
    <td align="center" width="96"><a href="https://zcode.z.ai"><img src="./public/providers/zhipu.svg" width="40" height="40" alt="ZCode"/><br/><sub><b>ZCode</b></sub></a></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes"/></picture><br/><sub><b>Hermes</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/antigravity-tile.svg" width="40" height="40" alt="Antigravity"/><br/><sub><b>Antigravity</b></sub></td>
    <td align="center" width="96"><img src="./public/providers/kiro.svg" width="40" height="40" alt="Kiro"/><br/><sub><b>Kiro</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/amp-tile.svg" width="40" height="40" alt="Amp"/><br/><sub><b>Amp</b></sub></td>
    <td align="center" width="96"><img src="./docs/assets/cli-icons/devin-tile.svg" width="40" height="40" alt="Devin CLI"/><br/><sub><b>Devin CLI</b></sub></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="40" height="40" alt="Qoder CLI"/></picture><br/><sub><b>Qoder CLI</b></sub></td>
    <td align="center" width="96"><img src="./public/providers/windsurf.svg" width="40" height="40" alt="Windsurf"/><br/><sub><b>Windsurf</b></sub></td>
  </tr>
</table>

### Taip pat pranešta, kad veikia

deyin.ai ir Zoo Code nėra kataloge arba CLI manifeste. Sukonfigūruokite juos kaip bendrinius su OpenAI suderinamus klientus.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Pilkose tekstinėse plytelėse pažymėti įrankiai, kurių piktograma nėra saugoma šioje saugykloje; tai yra vietos rezervavimo ženklai, o ne projektų logotipai. Konkretaus įrankio sąranka → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode paketai: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, įdiegiamas naudojant `omniroute setup opencode`) ir [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Senesnis `@omniroute/opencode-provider` nebenaudojamas.</sub>

<a id="ai-providers"></a>

## 431 AI teikėjas, 74 su nemokama prieiga

Kiekvienas skaičius reiškia kažką skirtingą. Nė vienas iš jų nepridedamas prie kito.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Pokalbių katalogas: statiniai modelių sąrašai iš 255 teikėjų, 3 335 provider/model poros, 1 614 skirtingų neapdorotų modelių IDs.</sub>

### Kiekviena pagrindinė laboratorija — per vieną galinį tašką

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Sumišimas</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>Rodoma 18 iš 431 registruotų paslaugų teikėjų. Žr. juos visus [teikėjo nuorodoje](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Nemokamai kiekvieną dieną ar mėnesį

Šie teikėjai siūlo pasikartojančią arba nemokamą prieigą be raktų.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo vartai</b><br/><sub>Pasikartojantis<br/>Kilo Auto Free, Tencent Hy3<br/>12 nemokamų modelių, nėra paskelbto žetonų dangtelio</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Prašymas</b><br/><sub>Pasikartojantis<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Apie 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Pasikartojantis<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Nėra paskelbto žetonų ribos</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Pasikartojantis<br/>ERNIE 4.0 8K<br/>Nėra paskelbto žetonų ribos</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Apdulkinimai</b><br/><sub>Be rakto<br/>24 modeliai, be rakto<br/>Anoniminė prieiga yra geriausia priemonė</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Darbuotojai AI</b><br/><sub>Kasdien<br/>9 modeliai<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Pasikartojantis<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Apie 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Kasdien<br/><code>:free</code> modeliai<br/>Vienkartinis 10 USD papildymas padidina viršutinę ribą iki 1000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Pasikartojantis<br/>Gemini 2.5 Flash, Gemini 3 Flash peržiūra<br/>Kaina ribojama, nepaskelbta žetonų riba</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Kasdien<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Dienos riba vienam modeliui</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Kas mėnesį<br/>Komanda A šeima<br/>Apie 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Kas mėnesį<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Bandomieji ir registracijos kreditai

Šie bandymai ir registracijos kreditai yra vienkartiniai pasiūlymai, kurie baigiasi arba baigiasi.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Vienkartinis 5 USD kreditas, galiojantis 30 dienų. Reikalinga kortelė.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Registracijos kreditai 9 modeliuose</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>0 USD modeliai, išvardyti SiliconFlow<br/>1 USD kreditas ir 0 USD modeliai po tapatybės patvirtinimo</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M žetonų registruojantis, be kortelės</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>1 USD pradinis kreditas</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hiperbolinis</b><br/><sub>QwQ 32B, DeepSeek R1<br/>1–5 USD bandomasis kreditas</sub></td>
  </tr>
</table>

Teikėjo apribojimų ir tinkamumo pasikeitimas; prieš pasikliaudami kvota patikrinkite teikėją. Visas katalogas → [Teikėjo nuoroda](docs/reference/PROVIDER_REFERENCE.md) · Limitai, baseinai ir biudžetas matematika → [nemokamos pakopos](docs/reference/FREE_TIERS.md) · Tiesioginis naudojimas → <code>/dashboard/free-tiers</code>

## Kur bėga OmniRoute

> Vienas serveris, daug namų: visuotinis npm diegimas, konteineris, darbalaukio programa, macOS meniu juosta arba Android telefonas. Tada klientai prie jo prisijungia iš naršyklės, VS kodo arba OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Paleiskite serverį

<table>
  <tr><th align="left">Platforma</th><th align="left">Įdiegti</th><th align="left">Pastabos</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS ir Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> arba <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> ir <code>linux/arm64</code>. Ankstesni vaizdai ir <code>next</code> kanalas lieka <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podmanas</b></td><td align="left" nowrap><code>podman compose</code> arba Quadlet</td><td align="left">Paruošti vienetai <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Serveris be galvos / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Tik API, prietaisų skydelis išjungtas. Grūdintas Compose paketas <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Darbalaukio programa (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Atsisiųskite iš leidimų</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> („Intel“ ir „Apple Silicon“), Linux <code>.AppImage</code> ir <code>.deb</code> (x64 ir arm64)</td></tr>
  <tr><td align="left" nowrap><b>Sistemos dėklas iš CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows ir grafinis Linux. Dėklo meniu atidaromas prietaisų skydelis ir žurnalai, perjungiamas automatinis paleidimas, sustabdomas serveris</td></tr>
  <tr><td align="left" nowrap><b>macOS meniu juosta (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">bendruomenės programa. Prižiūri ir automatiškai atnaujina serverį. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Išsami informacija žemiau</a></td></tr>
  <tr><td align="left" nowrap><b>„Android“ („Termux“)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Nėra šaknies. Reikia Node 22.x arba 24.x + ir sukurti įrankius vietiniams moduliams. Išjunkite akumuliatoriaus optimizavimą, kad jis veiktų</td></tr>
  <tr><td align="left" nowrap><b>Iš šaltinio</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Įsilaužk ir prisidėk</td></tr>
</table>

> [!NOTE]
> **Node.js yra palaikomas vykdymo laikas.** Geriausias suderinamumo kelias leidžia `bun install -g omniroute` pradėti nuo `bun:sqlite` be tos pačios palaikymo garantijos.

### Prisijunkite prie veikiančio serverio

<table>
  <tr><th align="left">Klientas</th><th align="left">Kaip</th><th align="left">Pastabos</th></tr>
  <tr><td align="left" nowrap><b>Naršyklė / PWA</b></td><td align="left" nowrap>Atidarykite prietaisų skydelį → "Pridėti prie pagrindinio ekrano" / "Įdiegti programą"</td><td align="left">Android, iOS ir darbalaukio Chrome/Edge. Paleidžia viso ekrano ir talpykloje saugo statinius išteklius; serveris turi likti pasiekiamas, kad būtų galima nukreipti</td></tr>
  <tr><td align="left" nowrap><b>VS Kodas Copilot Pokalbiai</b></td><td align="left" nowrap>Įdiekite <b>OmniCopilot</b> pratęsimas</td><td align="left">OmniRoute modeliai vietiniame Copilot pokalbių rinkiklyje. <a href="#omnicopilot">Išsami informacija žemiau</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> arba <code>@omniroute/opencode-provider</code></td><td align="left">Rašo jūsų šliuzo OpenCode teikėjo konfigūraciją</td></tr>
</table>

### Paskirstymo momentinė nuotrauka

Surinkta 2026-12-06.

| Išmatuoti                                    | Suskaičiuoti | Taikymo sritis                                                                                                     |
| -------------------------------------------- | -----------: | ------------------------------------------------------------------------------------------------------------------ |
| npm atsisiuntimai, pastarosios 30 dienų      |     300,000+ | `omniroute`, likus 30 dienų iki paėmimo datos                                                                      |
| Docker traukia, abu vaizdai                  |   2,320,000+ | `diegosouzapw/omniroute` ir `cheaperinference/omniroute`, nuo 2026 m. vasario mėn                                  |
| Visi GitHub išleidimo išteklių atsisiuntimai |     677,000+ | Diegimo programos ir naujinimo aprašai, šaltinio archyvai, SBOMs ir pasirenkami paketai                            |
| npm atsisiuntimai nuo pirmojo paskelbimo     |   1,450,000+ | `omniroute`, 2026 m. vasario 14 – lapkričio 15 d                                                                   |
| Docker traukia, istorinis vaizdas            |    2,167,893 | `diegosouzapw/omniroute`, 2026 m. vasario – lapkričio 29 d                                                         |
| Docker traukia, organizacijos įvaizdis       |        7,906 | `cheaperinference/omniroute`, oficialus vaizdas, 2026 m. lapkričio 16–29 d                                         |
| Darbalaukio diegimo programos atsisiuntimai  |     201,000+ | Išleidimo ištekliai, kurie baigiasi `.exe`, `.dmg`, `.AppImage` arba `.deb`, 283 leidimai, 2026 m. lapkričio 16 d. |
| OmniCopilot, VS kodo prekyvietė              |      54,400+ | Marketplace `install` statistika, 2026 m. gruodžio 2 d                                                             |
| OmniCopilot, Atidarykite VSX                 |      23,800+ | Atidaryti VSX `downloadCount`, nuo 2026 m. gruodžio 2 d                                                            |
| OmniRouteTray DMG parsisiųsti                |       1,600+ | Visi `zoispag/omniroute-tray` leidimai 2026 m. lapkričio 16 d                                                      |

<sub>Kolektorius kasdien atnaujina pirmas tris eilutes, o kiekviena likusi eilutė yra rankinis tyrimas, pažymėtas jos taikymo srities langelyje. Atsisiuntimai, diegimai ir ištraukimai nėra unikalūs naudotojai, o kiekviena eilutė turi savo apimtį, todėl eilutės nėra sudedamos. Šaltiniai: npm atsisiuntimai API, Docker Hub API, GitHub Išleidžia API, Visual Studio Marketplace galerija API, Open VSX API. Aukščiau pateikti ženkleliai atnaujinami tiesiogiai.</sub>

<sub>Vadovai: [Docker](docs/guides/DOCKER_GUIDE.md) · [Režimas be galvos](docs/guides/HEADLESS.md) · [Darbalaukis](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Meniu juostos dėklas](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute VS kodo vietiniame Copilot pokalbyje

> Nėra naujos šoninės juostos ir jokio naujo pokalbio UI. Kiekvienas pokalbių modelis, kurį aptarnauja jūsų OmniRoute rodomas**Copilot pokalbių modelių rinkiklis, kurį jau naudojate** , ir Copilot agento režimas, įrankių iškvietimas, MCP serveriai ir tinkintos instrukcijos toliau veikia su pasirinktu modeliu.

Įdiegti**OmniCopilot** , paleiskite OmniRoute serverį (plėtinys numatytas kaip `http://localhost:20128`), tada atidarykite Copilot Chat → modelių rinkiklį →** Tvarkyti modelius…** →**OmniRoute** ir pažymėkite norimus modelius. Redagavimo priemonėje taip pat galite atidaryti** Plėtiniai** peržiūrėti, ieškoti** "OmniRoute"** ir spustelėkite** Įdiegti** .

<table>
  <tr><th align="left">Parduotuvė</th><th align="left">Įdiegti</th><th align="left">Redaktoriai</th><th align="right">Momentinė nuotrauka, 2026 m. gruodžio 2 d</th></tr>
  <tr><td align="left" nowrap><b>VS kodo prekyvietė</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stabilus ir Insiders</td><td align="right">54 400 + įdiegimų</td></tr>
  <tr><td align="left" nowrap><b>Atidarykite VSX registrą</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, kodo serveris, Gitpod, Antigravity, Kiro</td><td align="right">23 800 + atsisiuntimų</td></tr>
</table>

<sub>Dabartinis leidimas abiejose parduotuvėse: <b>1.5.3</b> (paskelbta 2026 m. lapkričio 29 d.). Prekyvietės diegimai ir „Open VSX atsisiuntimai yra skirtinga metrika ir nėra sumuojami. Kad modeliai būtų rodomi, šakutė turi įdiegti VS Code pokalbių teikėjo API.</sub>

<table>
  <tr><th align="left">Galimybė</th><th align="left">Ką gauni</th></tr>
  <tr><td align="left" nowrap><b>Agento režimas ir įrankių iškvietimas</b></td><td align="left">Veikia naudojant VS Code gimtosios kalbos modelio teikėją API, todėl Copilot agento režimas, įrankiai, MCP serveriai ir instrukcijos veikia nepakitę. MCP įrankių pavadinimai, ilgesni nei 64 simboliai, sutrumpinami ir atkuriami</td></tr>
  <tr><td align="left" nowrap><b>Vizija</b></td><td align="left">Modeliai, pažymėti kaip matomi OmniRoute kataloge, priima vaizdo priedus pokalbyje</td></tr>
  <tr><td align="left" nowrap><b>Srautinis samprotavimas</b></td><td align="left">Mąstymo modeliai rodo savo samprotavimus aukščiau už atsakymą, kai jis sklinda. Ant VS kodo 1.120 +, a <b>Mąstymo pastangos</b> meniu siunčia <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Kainos ir kombinacijos rinkiklyje</b></td><td align="left">Kiekvienas modelis rodo savo kainą ir konteksto langą. OmniRoute kombinacijos rodomos kaip modeliai su savo strategija ir žingsniais</td></tr>
  <tr><td align="left" nowrap><b>Ryšys ir naudojimas</b></td><td align="left">Būsenos juostos taškas, dienos limito procentas ir veiklos juostos skydelis su jūsų rakto išlaidomis ir teikėjo kvotomis (reikia OmniRoute serverio 3.8.50 ar naujesnės versijos)</td></tr>
  <tr><td align="left" nowrap><b>Raktai saugomi saugiai</b></td><td align="left">API raktas VS Kodas SecretStorage (OS keychain), susietas su serveriu, kuriam jis buvo išsaugotas. Pasirenkamas raktas kiekvienai darbo vietai</td></tr>
  <tr><td align="left" nowrap><b>Kodavimas CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> rašo OmniRoute profilius Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode ir kt.</td></tr>
  <tr><td align="left" nowrap><b>Prietaisų skydelis skirtuke</b></td><td align="left">Atidaro OmniRoute prietaisų skydelį redaktoriaus skirtuke, kai serveris buvo sukurtas naudojant <code>DASHBOARD_ALLOW_EMBED=vscode</code>; kitu atveju jis grįžta į naršyklę</td></tr>
  <tr><td align="left" nowrap><b>42 kalbos</b></td><td align="left">Plėtinys UI atitinka jūsų VS kodo rodymo kalbą</td></tr>
</table>

> [!NOTE]
> **Reikalavimai.** OmniCopilot poreikius**VS kodas 1.104 +** . Iš**VS kodas 1.122** , teikėjo modeliai veikia be GitHub prisijungimo arba Copilot plano; senesnėms versijoms taip pat reikalingas prisijungęs Copilot planas. Įterptieji užbaigimai ir įterpimais pagrįstos funkcijos nepatenka į teikėjo API ribų ir vis tiek reikia GitHub Copilot. Copilot Business/Enterprise administratoriai gali išjungti trečiųjų šalių modelių teikėjus. Naudojimas tiekiamas pagal kiekvieno teikėjo kainodarą ir kvotas.

<sub>Šaltinis, leidimai ir leidimai: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Sąranka, rinkiklio skaičiai, prietaisų skydelio skirtukas ir trikčių šalinimas: [VS kodas Copilot pokalbių vadovas](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute macOS meniu juostoje

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** palaiko `omniroute serve` paleidimą iš meniu juostos: paleidžia serverį, palaiko jį perkraunant ir atnaujina vietoje, nepaliekant atidaryto terminalo. Sukurtas naudojant [„Tauri v2“](https://v2.tauri.app/), jis pristato savo pasirašytą „Node 24“ vykdymo laiką ir programai priklausantį OmniRoute diegimą bei bendrina esamą `~/.omniroute/` konfigūraciją ir duomenų bazę.

<table>
  <tr><th align="left">Funkcija</th><th align="left">Ką tai daro</th></tr>
  <tr><td align="left" nowrap><b>Serverio priežiūra</b></td><td align="left">Sukelia <code>omniroute serve</code> arba priima jau veikiantį egzempliorių; paleisti iš naujo vienu spustelėjimu</td></tr>
  <tr><td align="left" nowrap><b>Vartų sveikata</b></td><td align="left">Aktyvūs teikėjai, p95 delsa, greitos talpyklos sparta ir atviri grandinės pertraukikliai vienoje būsenos eilutėje</td></tr>
  <tr><td align="left" nowrap><b>Kvotos</b></td><td align="left">Teikėjo kvotų juostos ir Claude session/weekly apribojimai su iš naujo nustatytais atgaliniais skaičiavimais, rodomi kaip % liko arba % panaudota; slėpti paskyras, kurių jums nereikia</td></tr>
  <tr><td align="left" nowrap><b>Kaina ir tendencija</b></td><td align="left">Išleiskite šiandien, vakar, 1D, 7D arba 30D doleriais arba žetonais ir 30 dienų naudojimo sparkline</td></tr>
  <tr><td align="left" nowrap><b>Automatinis atnaujinimas</b></td><td align="left">Įdiegti nauji OmniRoute leidimai: etapinis diegimas, atomų keitimas, atšaukimas gedimo atveju. Taip pat pažymimas naujesnis dėklo leidimas</td></tr>
  <tr><td align="left" nowrap><b>Gydytojas, žurnalai, prietaisų skydelis</b></td><td align="left">Diagnostika, serverio žurnalai ir prietaisų skydelis vienu spustelėjimu iš prievado nuorodos</td></tr>
  <tr><td align="left" nowrap><b>Tik dėklas, pradėkite nuo prisijungimo</b></td><td align="left">Nėra doko piktogramos; seka aktyvią erdvę, įtrauktos viso ekrano programos; pasirenkamas paleidimas prisijungus</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura arba naujesnė versija. Naujausias leidimas <b>v0.1.22</b>; <b>1600 + DMG atsisiuntimų</b> 2026 m. lapkričio 16 d. visuose leidimuose. Norite atsisiųsti? Gaukite <code>.dmg</code> iš <a href="https://github.com/zoispag/omniroute-tray/releases">Išleidimai</a>; konstrukcija yra pasirašyta ad hoc, todėl vieną kartą paleiskite <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> (Homebrew tai padarys už jus).<br/>Bendruomenės projektas <a href="https://github.com/zoispag">@zoispag</a> (MIT), o ne oficialus OmniRoute leidimas.</sub>

<br/>

## Privatus ir vietinis pagal numatytuosius nustatymus

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Privatumas ir vietinis veikimas pagal numatytuosius nustatymus — OmniRoute tinklų sietuvas ir valdymo plokštuma veikia jūsų kompiuteryje. Užklausos siunčiamos kiekvienai užklausai pasirinktam tiekėjui; OmniRoute neprideda jokio priglobto užklausų apdorojimo tarpinio sluoksnio, o telemetrija pagal numatytuosius nustatymus išjungta. Prisijungimo duomenys ramybės būsenoje šifruojami naudojant AES-256-GCM; valdikliai apima API raktų aprėpties ribojimą, IP filtravimą, spartos ribojimus, apsaugas nuo užklausų injekcijų, pradinės paslaugos antraščių valymą, pasirinktinį PII redagavimą, nuasmenintas klaidas ir vietinį SQLite audito žurnalą. OmniRoute licencijuojamas pagal MIT licenciją ir gali būti talpinamas savarankiškai."/>

<sub>📖 [Autorizavimas](docs/architecture/AUTHZ_GUIDE.md) · [Apsaugos priemonės](docs/security/GUARDRAILS.md) · [Atitiktis](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## Visavertis CLI, MCP ir A2A

> OmniRoute pateikiamas su komandų eilutės klientu, turinčiu **91 aukščiausio lygio komandą ir komandų grupę** (754 komandas skaičiuojant subkomandas), **MCP serveriu su 110 įrankių ir 33 aprėptimis** bei **A2A agentu su 6 gebėjimais**. Skriptai, terminalai ir DI agentai gali valdyti tą patį tinklų sietuvą.

### Tikras CLI, ne vien `start`

```bash
omniroute                 # paleidžia tinklų sietuvą ir valdymo skydą (prievadas 20128)
omniroute setup           # paleidžia vedlį, skirtą pirmajam paleidimui
omniroute repl            # interaktyvus pokalbis terminale (/model /combo /skill /memory)
omniroute chat "hello"    # vienkartinė užklausa; taip pat nuskaito --file arba --stdin
omniroute doctor          # tikrina konfigūraciją, duomenų bazę, prievadus, Node vykdymo aplinką ir savąsias priklausomybes
```

Visuotinis `--output table|json|jsonl|csv` vėliavėlės parametras leidžia tas pačias komandas naudoti skriptuose ir CI aplinkoje.

### Nuotolinis režimas: CLI jūsų nešiojamajame kompiuteryje, OmniRoute serveryje

Prisijunkite prie nuotolinio serverio vieną kartą. CLI išsaugo jį kaip **kontekstą**, o vėlesnės komandos vykdomos tame serveryje, kol persijungiate atgal.

```bash
omniroute connect omniroute.example.com          # paprašo slaptažodžio, išsaugo aprėptimi apribotą prieigos raktą kaip kontekstą
omniroute models                                 # vykdo komandą nuotoliniame serveryje
omniroute configure codex                        # pasirenka nuotolinį modelį, įrašo vietinį Codex profilį
omniroute tokens create --name ci --scope read   # sukuria siauresnės aprėpties raktą kitam kompiuteriui
omniroute contexts use default                   # persijungia atgal į vietinį serverį
```

| Rakto aprėptis | <img width="2000" height="0" alt=""> Ką leidžia atlikti                               |
| -------------- | ------------------------------------------------------------------------------------- |
| `read`         | Išvardyti ir tikrinti: modelius, būseną, žurnalus, naudojimą                          |
| `write`        | `read` ir papildomai konfigūruoti bei taikyti: kliento sąranką, raktus, konfigūraciją |
| `admin`        | `write` ir papildomai valdyti: raktus, tiekėjus, paslaugas, politiką                  |

Nurodžius tik pagrindinį kompiuterį, naudojami `http://` ir 20128 prievadas; kai serveris yra už TLS, perduokite visą `https://` URL. Maršrutai, galintys paleisti procesus, visada veikia tik per ciklinę sąsają, nepaisant rakto.
<sub>[Nuotolinio režimo vadovas](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Animuota OmniRoute CLI terminalo demonstracija, kurioje vykdomos omniroute providers list, omniroute combo list ir omniroute health komandos su pavyzdiniais duomenimis, o fone rodomas 91 aukščiausio lygio komandos ir grupės: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate ir kitos."/>

</div>

### Prijunkite agentą

Agentas arba jūsų kodas gali valdyti maršrutizavimą, tiekėjus, derinius, podėlį, glaudinimą ir atmintį naudodamas bet kurią iš šių sąsajų. HTTP kelius aptarnauja tinklų sietuvas, pagal numatytuosius nustatymus adresu `http://localhost:20128`.

| Sąsaja                  | Galinis taškas arba komanda | Naudokite šiam tikslui                                                                               |
| ----------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------- |
| MCP per stdio           | `omniroute --mcp`           | Claude Desktop, Cursor ir kiti vietiniai MCP klientai                                                |
| MCP per Streamable HTTP | `/api/mcp/stream`           | Nuotoliniai MCP klientai: 110 įrankių, 33 aprėptys, kiekvienas iškvietimas įrašomas į audito žurnalą |
| MCP per SSE             | `/api/mcp/sse`              | Klientai, kurie vis dar naudoja SSE transportą                                                       |
| A2A aptikimas           | `/.well-known/agent.json`   | Agent Card: nurodo kitiems agentams, ką gali OmniRoute                                               |
| A2A vykdymas            | `POST /a2a`                 | JSON-RPC 2.0 užduotys, sinchroninės arba perduodamos srautu per SSE, naudojant 6 gebėjimus           |
| REST API                | `/v1/*`                     | Su OpenAI suderinami pokalbiai, Responses, įterpiniai, vaizdai, garso įrašai ir OCR                  |
| Webhooks                | `/api/webhooks`             | Įvykiai į Slack, Discord, Telegram arba bet kurį URL su HMAC parašu                                  |
| Nuotolinis CLI          | `omniroute connect <host>`  | Nuotolinio egzemplioriaus valdymas naudojant aprėptimi apribotus prieigos raktus                     |

Šeši A2A gebėjimai yra `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` ir `list-capabilities`.

**Prieš prisijungdami:**

- **MCP per HTTP paleidžiamas išjungtas.** Įjunkite jį naudodami `omniroute mcp enable --transport streamable-http` arba valdymo skydo puslapyje „Endpoints“. Vienu metu aktyvus tik vienas HTTP transportas: `streamable-http` teikia `/api/mcp/stream`, o `sse` – `/api/mcp/sse`.
- **A2A paleidžiamas išjungtas.** Įjunkite jį valdymo skydo puslapyje „Endpoints“. Tada `POST /a2a` taiko tas pačias API rakto taisykles kaip ir `/v1`.
- **Nuotoliniam MCP reikia tinkamo rakto.** `/api/mcp/*` pagal numatytuosius nustatymus atsako tik per ciklinę sąsają. Iš kito pagrindinio kompiuterio siųskite raktą su `manage` arba `admin` (visi įrankiai), arba su `mcp:connect` ir jums reikalingų įrankių aprėptimis. Raktams be `manage`/`admin` įrankių aprėptys visada taikomos.

```bash
# Suteikite Claude Code OmniRoute įrankių rinkinį per MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP serveris](docs/frameworks/MCP-SERVER.md) · [A2A serveris](docs/frameworks/A2A-SERVER.md) · [Agento protokolai](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Žiniatinklio kabliai](docs/frameworks/WEBHOOKS.md) · [Maršrutų apsaugos lygiai](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## Sutaupykite 15–95 % žetonų — automatiškai

### Kaip tai veikia — konvejeris, architektūra ir sutaupymo matematika

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute glaudinimo konvejeris: iliustracinė 10 000 žetonų kliento užklausa pereina per 13 komponuojamų variklių — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra ir OmniGlyph — ir dokumentuotame sujungtame pavyzdyje tiekėją gali pasiekti su maždaug 1 080 žetonų. Struktūrinį turinį saugo išsaugojimo apsaugos mechanizmai ir kiekvieno žingsnio tikslumo vartai; aiškiai nuostolingi arba eksperimentiniai režimai gali transformuoti tinkamą turinį."/>

Numatytasis sujungtas derinys paleidžia `RTK → Caveman`. Kai abu veikia tą pačią įrankio / konteksto naudingąją apkrovą, sutaupymai kaupiasi:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Kodo blokai, URL, JSON ir struktūriniai duomenys yra **visada apsaugomi** išsaugojimo variklio.

> **Kam naudoti daug žetonų, jei užtenka kelių?** Kiekviena užklausa **skaidriai** pereina per OmniRoute glaudinimo konvejerį — klientui nereikia jokių pakeitimų. Dabar tai yra **13 komponuojamų variklių stekas**, kurie paleidžiami eilės tvarka ir gali būti įvairiai derinami pagal maršrutizavimo derinį — remiamasi [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) ir [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) idėjomis.

<a id="engine-stack"></a>

### 13 variklių stekas

Varikliai paleidžiami konvejerio tvarka; kiekvieną galima nepriklausomai įjungti arba išjungti ir sukonfigūruoti pagal derinį:

<table>
  <tr><th align="center">#</th><th align="left">Variklis</th><th align="left">Ką jis daro</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Pašalina per skirtingus etapus pasikartojantį turinį (pagal turinį adresuojamas, per etapus)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Didelius blokus archyvuoja už gavimo žymeklių, o jie gaunami pagal poreikį</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Tarpų ir vaizdų URL apkarpymas (mažą delsą užtikrinanti bazė)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Išmanus įrankių rezultatų filtravimas, dublikatų šalinimas ir sutrumpinimas (atsižvelgia į komandas)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Pirmiausia be nuostolių atliekamas JSON glaudinimas ir ribotas diagnostinis apvalkalo / pataisų / paieškos / kūrimo rezultatų glaudinimas (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Be nuostolių atliekamas JSON masyvų lentelinis sutankinimas (~30 %) naudojant įtrauktą <b>GCF</b> kodeką</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Ištraukiamasis sakinių vertinimas pagal paskutinę naudotojo užklausą</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Taisyklėmis pagrįstas prozos glaudinimas (~65–75 % išvestyje)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Santraukų kūrimas ir laipsniškas senesnių etapų sendinimas</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">ML semantinis retinimas naudojant MobileBERT ONNX — saugus kodui, asinchroninis</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heuristinis žetonų retinimas su pasirinktiniu mažo modelio (SLM) lygiu</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Eksperimentinis konteksto kodavimas kaip vaizdo, skirtas išmatuotam Claude Fable 5 naudojimui tiesioginiame Anthropic laide; GPT 5.6 transformatoriai lieka saugiai išjungti, kol laukiama tiekėjo patvirtinimų. Keturi glaudinimo profiliai (numatytasis agresyvus, subalansuotas, saugus kodui, pralaidus) (agresyviausias; pasirenkamas)</td></tr>
</table>

Kodo blokai, URL ir struktūriniai duomenys yra **visada išsaugomi baitų tikslumu**. **Vieno spustelėjimo išankstiniai nustatymai** sujungia variklius:

<table>
  <tr><th align="left">Režimas</th><th align="left">Sutaupymas</th><th align="left"><img width="2000" height="0" alt=""> Geriausiai tinka</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15 %</td><td align="left">Visada įjungtas saugus numatytasis režimas</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30 %</td><td align="left">Kasdieniam programavimui</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50 %</td><td align="left">Ilgoms sesijoms, kuriose naudojama daug įrankių</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75 %</td><td align="left">Didžiausiam sutaupymui</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90 %</td><td align="left">Apvalkalo / testavimo / kūrimo / git išvesčiai</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95 %</b></td><td align="left">Mišrioms užklausoms ir įrankių žurnalams</td></tr>
</table>

**Realus pavyzdys — Standard režimas:**

> **Prieš (69 žetonai):** _„Priežastis, dėl kurios jūsų React komponentas iš naujo atvaizduojamas, tikriausiai yra ta, kad kiekvieno atvaizdavimo ciklo metu sukuriama nauja objekto nuoroda. Kai perduodate įterptinį objektą kaip savybę, React paviršutinis palyginimas kiekvieną kartą jį mato kaip kitą objektą, todėl suaktyvinamas pakartotinis atvaizdavimas. Rekomenduočiau naudoti useMemo objektui įsiminti.“_
>
> **Po (19 žetonų):** _„Nauja objekto nuoroda kiekvieno atvaizdavimo metu. Įterptinė objekto savybė = nauja nuoroda = pakartotinis atvaizdavimas. Apgaubkite useMemo.“_
>
> **Tas pats atsakymas. 72 % mažiau žetonų. Tikslumas neprarastas.** ✅

**PT-BR pavyzdys — [Troglodita](https://github.com/leninejunior/troglodita) režimas:**

> **Anksčiau (42 žetonai):** _"Problema ta, kad komponentas per naują atvaizdavimą vykdomas iš naujo, nes kiekvieno atvaizdavimo ciklo metu sukuriama nauja objekto nuoroda. Rekomenduočiau naudoti useMemo."_
>
> **Dabar (12 žetonų):** _"Pakartotinis atvaizdavimas: nauja nuoroda kiekviename cikle (objektas atkuriamas eilutėje). Naudoti `useMemo`."_
>
> **Tas pats atsakymas. ~70 % mažiau žetonų. Techninis tikslumas išlaikytas.** ✅

<br/>

### Be variklių — išvesties stiliai, adaptyvusis valdiklis ir kiekvienos užklausos valdymas

Suformuokite atsakymą, pritaikykite jį prie modelio konteksto lango arba pasirinkite glaudinimo planą kiekvienai užklausai.

#### Išvesties stiliai

| Stilius                            | <img width="2000" height="0" alt=""> Ką jis daro                                                     |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Glausta proza                      | Pašalina užpildančius žodžius ir atsargias formuluotes, išlaikydamas techninę informaciją.           |
| Mažiau kodo                        | Prašo mažiausio veikiančio pakeitimo ir pakartotinai naudoja esamą kodą.                             |
| Uodega (tingus vyresnysis kūrėjas) | Patikrina, ką galima pakartotinai panaudoti arba pašalinti, ir prašo ištaisyti pagrindinę priežastį. |
| Turiu ADHD (pirmiausia veiksmai)   | Pradeda nuo veiksmo, sunumeruoja veiksmus ir baigia vienu konkrečiu kitu veiksmu.                    |
| Glaustas CJK (文言)                | Naudoja glaustą klasikinę kinų kalbą. Prieinama `zh`.                                                |

Kiekvienas stilius turi `lite`, `full` ir `ultra` intensyvumus. Pridėkite stilių su įrašu išvesties stilių registre.

#### Adaptyvusis konteksto biudžetas

| Nustatymas | Parinktys                                                                                                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Strategija | `reserve-output` (numatytoji) rezervuoja vietos atsakymui ir saugos atsargai. `percentage` naudoja konteksto lango dalį. `absolute` nustato fiksuotą žetonų tikslą.                               |
| Režimas    | `floor` gali išplėsti pasirinktą planą, kad jis tilptų konteksto lange. `replace-autotrigger` naudoja biudžetą automatiniam išplėtimui. `off` išlaiko automatinį paleidimą pagal žetonų slenkstį. |

#### Kur nusprendžiama dėl glaudinimo

| Eiliškumas | <img width="2000" height="0" alt=""> Šaltinis                                     |
| ---------- | --------------------------------------------------------------------------------- |
| 1          | Atpažinta `x-omniroute-compression` užklausos antraštė                            |
| 2          | Maršrutizavimo derinio perrašymas                                                 |
| 3          | Aktyvus pavadintas profilis                                                       |
| 4          | Adaptyvusis konteksto biudžetas arba automatinis paleidimas pagal žetonų slenkstį |
| 5          | Numatytasis glaudinimo skydelio nustatymas                                        |
| 6          | Išjungta, kai netaikomas joks planas                                              |

Visuotinis glaudinimo jungiklis turi pirmenybę prieš šią lentelę. `X-OmniRoute-Compression` atsako antraštė pateikia `<mode>; source=<source>`.

[Glaudinimo vadovas](docs/compression/COMPRESSION_GUIDE.md) · [RTK glaudinimas](docs/compression/RTK_COMPRESSION.md) · [Glaudinimo varikliai](docs/compression/COMPRESSION_ENGINES.md)

Pasirenkamas vertinimo įrankis (`npm run eval:compression`) lygina atsakymų tikslumą ir sutaupytų žetonų skaičių naudodamas fiksuotą korpusą.

<br/>

<a id="quick-start"></a>

# Greitoji pradžia

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="„OmniRoute“ greitoji pradžia šešiais veiksmais. Patikrinkite naudodami node --version, ar naudojate Node.js 22.22.2 arba naujesnę 22.x versiją, taip pat 24.x, 25.x arba 26.x. Paleiskite npm install -g omniroute, tada omniroute. Atidarykite valdymo skydelį adresu http://localhost:20128, nustatykite slaptažodį ir prijunkite teikėją. Skiltyje „API Keys“ sukurkite „OmniRoute“ raktą ir jį išsaugokite, kai jis bus parodytas. Išsiųskite POST užklausą į /v1/chat/completions su modeliu auto. GET /v1/models pateikia sąrašą, ką gali pasiekti jūsų raktas. Paleiskite omniroute configure codex arba omniroute run claude --model auto, kad prijungtumėte savo programavimo įrankį.">

<sub>Node.js diapazonas iš <code>engines.node</code> faile <a href="package.json">package.json</a>. Neturėdami valdymo skydelio slaptažodžio, sąrankos metu negalėsite pridėti teikėjų. Įrankio sąranka rankiniu būdu: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI integracijos</a>.</sub>

**Pirmoji užklausa**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Patikrinkite, kuriuos modelius gali pasiekti jūsų raktas**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Rankiniai įrankio nustatymai**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Teikėjo pasirinkimas.** Pasirinkite tokį, kurio dabartinės sąlygos ir kvota atitinka jūsų naudojimo atvejį. Naudojant nemokamus planus gali reikėti registracijos, patvirtinimo arba mokėjimo metodo. Peržiūrėkite [nemokamų planų vadovą](docs/getting-started/FREE-TIERS-GUIDE.md); prieinamumas be rakto negarantuojamas, o teikėjai, pažymėti `tos: avoid`, pagal numatytuosius nustatymus neįtraukiami į `auto`.

> [!TIP]
> **Įspėjimai diegiant.** `npm warn ERESOLVE` ir priklausomybių nuo kitų paketų įspėjimai [yra nekenksmingi](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Diegimas užblokavus gyvavimo ciklo kablius.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm vartotojo priklausomybių medis pateikia SQLite iš anksto sukompiliuotą komponentą, konkrečiai platformai skirtą wreq susiejimą
> ir pasirenkamą ONNX CPU vykdymo aplinką. Jei CLI kredencialus jau saugote sistemos raktų saugykloje, paleiskite `omniroute runtime repair --keytar`, kad aiškiai paruoštumėte šį susiejimą. Žr. [npm diegimo trikčių diagnostiką](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web ir kiti žiniatinklio slapukų teikėjai.** npm pakete yra Playwright, bet nėra jo Chromium dvejetainio failo. Prieš atlikdami pirmąją užklausą žiniatinklio teikėjui, žr. [Playwright Chromium sąrankos](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) pastabą.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Kiti diegimo būdai</b><br/>
      Docker, išeities kodas, pnpm, Arch Linux ir darbalaukio programa.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Sąrankos vadovas → Diegimo būdai</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker vadovas</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Kažkas neveikia?</b><br/>
      <code>omniroute doctor</code> patikrina duomenų bazę ir serverio būsenos galinį tašką.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Trikčių diagnostika</a></sub>
    </td>
  </tr>
</table>

**Klientai, negalintys siųsti pasirinktinių antraščių**

OmniRoute taip pat pateikia su prieigos raktu susietus suderinamumo pseudonimus:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Naudokite juos tik su klientais, kurie negali pridėti `Authorization: Bearer ...`. Antraštėmis pagrįstas autentifikavimas išlieka pageidaujamu režimu.

<br/>

<br/>

## Daugiau diegimo būdų — Docker, iš kodo, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` seka aukščiausią **paskelbtą** stabilią SemVer versiją. Ji neseka git `main`. GitOps aplinkoje naudokite `:X.Y.Z`. Žr. [Docker leidimų kanalai](docs/guides/DOCKER_GUIDE.md#release-channels). Atvaizdas nustato **`OMNIROUTE_MEMORY_MB=1024`**. To pakanka skydeliui ir nesudėtingam pokalbiui. **Kodavimo agentams** (`POST /v1/responses` iš Claude Code, Codex, Grok, …) reikia gerokai didesnės V8 atminties, kitaip procesas patiria `FATAL ERROR` ties maždaug 12 GiB, kai vienu metu vykdomi du persidengiantys ilgi kontekstai. Nustatykite didesnę konteinerio atmintį nei heap dydis (vietiniai buferiai yra už V8 ribų):

| <img width="2000" height="0" alt=""> Darbo krūvis | Heap (`-e OMNIROUTE_MEMORY_MB`)      | Konteineris (`--memory`) |
| ------------------------------------------------- | ------------------------------------ | ------------------------ |
| Skydelis / nesudėtingas pokalbis                  | `1024` (numatytoji atvaizdo reikšmė) | ≥2 g                     |
| Vienas kodavimo agentas                           | `8192`                               | ≥10 g                    |
| Du lygiagretūs ilgi `/v1/responses`               | `10240`–`12288`                      | ≥12–16 g                 |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Visa lentelė: [Docker vadovas — vykdymo RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Išankstinio leidimo Docker kanalas:** `diegosouzapw/omniroute:next` ir
> `diegosouzapw/omniroute:next-web` seka dabartinę numatytąją `release/v*`
> šaką. Šios keičiamos žymos skirtos tik neišleistiems pataisymams testuoti ir
> **nepalaikomos gamybinėje aplinkoje**. Žr.
> [Docker leidimų kanalai](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Standartinis `bun install` ir diegimas visame pasaulyje (`bun install -g omniroute`) palaikomi aptikus Bun vykdymo aplinką:

- **Integruotas `bun:sqlite`**: OmniRoute naudoja Bun integruotą `bun:sqlite` tvarkyklę, kai veikia Bun aplinkoje, o Node.js aplinkoje naudoja `better-sqlite3` arba `sql.js`.
- **Automatinis Webpack rinkiklio pasirinkimas kūrimo režimu**: Kūrimo režimas (`bun run dev`) automatiškai aptinka Bun ir išjungia Turbopack, pirmenybę teikdamas Webpack, kad būtų išvengta vietinių V8 susiejimų nesuderinamumo. Gamybinės versijos (`bun run build`) tiksliai vadovaujasi `OMNIROUTE_USE_TURBOPACK`, kaip ir Node aplinkoje: pagal numatytuosius nustatymus naudojamas Turbopack, o `OMNIROUTE_USE_TURBOPACK=0` nurodo kurti naudojant Webpack (`Dockerfile.bun` šį parametrą pateikia kaip `--build-arg`).
- **Specialus Bun Dockerfile**: Daugiapakopis `Dockerfile.bun`, skirtas vietiniams Bun gamybiniams diegimams (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Įdiegti ir paleisti naudojant Bun
bun install
bun run dev
```

**🛠️ Iš šaltinio kodo**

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
# Naudojant Nix flakes
nix develop
npm run dev

# Arba naudojant devbox
devbox run npm run dev
```

📖 [Docker vadovas](docs/guides/DOCKER_GUIDE.md) — Compose profiliai, Caddy HTTPS, Cloudflare tuneliai.

**🦭 Podman**

```bash
# 1. Paruoškite prijungiamą duomenų katalogą
mkdir -p data

# 2. Tik Linux + vietinis rootless Podman (niekada nenaudokite nuotolinio Podman Machine kliento):
podman unshare chown 1000:1000 ./data

# 3. Nustatykite vykdymo užuominą, sukurkite vietinį Compose atvaizdą ir paleiskite
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

Naudojant macOS arba Windows, Podman naudoja nuotolinį Podman Machine: praleiskite
`podman unshare` ir vadovaukitės [topologijai pritaikytomis duomenų katalogo gairėmis](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Podman vadovas](contrib/podman/README.md) — Compose kūrimas, Podman Machine ir
Linux/systemd Quadlet sąranka.

**Vietinis kūrimas**

Šaltinio kodo kopijoje paleiskite `npm ci`, tada `npm run setup:dev`. Sąrankos komanda
paruošia patikrintus kūrimo įrankius, patikrina vietines priklausomybes, sukuria arba atnaujina
`.env` ir įdiegia Husky kabliukus. Paleiskite programą naudodami `npm run dev`.

Jei reikia vykdymo aplinkos be skydelio, naudokite Docker `base` profilį (nurodytą pirmiau) arba
[Termux vadovą](docs/guides/TERMUX_GUIDE.md). CLI ir žiniatinklio skydelį aptarnauja tas pats
procesas viename prievade, todėl šiuo metu nėra atskiro tik CLI skirto paketo.

<br/>

# OmniRoute praktikoje

## Vaizdo įrašų vadovai

Bendruomenės kūrėjai paskelbė tūkstančius vaizdo įrašų apie OmniRoute. Naudokite sąrašą, kuris atitinka tai, ko jums reikia.

### Jei norite žiūrėti, kaip kas nors jį nustato

Naujausi pasivaikščiojimai. Kiekviena nuoroda buvo patikrinta pagal YouTubeoEmbed galutinį tašką 2026-11-16.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Kūrėjas                                                             | Ką jis apima                                                             | Paskelbta  | Vaizdai momentinėje nuotraukoje |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- | ------------------------------: |
| [Remigiušas Zalevskis](https://www.youtube.com/watch?v=1GWGCjrgppI) | Įdiekite ir sukonfigūruokite OmniRoute su nemokamu LLM APIs Claude kodui | 2026-11-04 |                          55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                  | Prijunkite Claude, GPT ir Gemini prie OmniRoute                          | 2026-10-23 |                           1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)         | Paleiskite „Hermes Agent“ per OmniRoute (arabų k.)                       | 2026-11-05 |                          12,711 |

### Jei norite žiūrimiausių vaizdo įrašų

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
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nickas Automates</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> Kūrėjas                                     | Platforma      | Paskelbta  | Žinomos pažiūros |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ---------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagramas    | 2026-07-18 |        3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagramas    | 2026-08-05 |        1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21 |        1,073,166 |
|   4 | [Umairas Alamas Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)           | YouTube        | 2026-07-26 |          785,126 |
|   5 | [atviras kaminas](https://www.instagram.com/reel/DaSs65mMrHk/)                   | Instagramas    | 2026-07-02 |          692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |          685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |          620,400 |
|   8 | [nikotechnika](https://www.tiktok.com/@nikothetech/video/7671890769665477918)    | TikTok         | 2026-08-09 |          610,803 |
|   9 | [Vaibhavas Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                 | YouTube        | 2026-07-22 |          547,609 |
|  10 | [Nikas automatizuoja](https://www.youtube.com/shorts/fZIBK_4fKq8)                | YouTube šortai | 2026-07-18 |          426,596 |

Kūrėjų pavadinimai ir antraštės yra jų pačių. Kai kurie žada daugiau nei OmniRoute garantijas; paslaugų teikėjų kvotos ir sąlygos nusprendžia, ką iš tikrųjų gausite.

### Jei norite skaičių

| <img width="2000" height="0" alt=""> platforma | Vaizdo įrašai | Žinomos pažiūros |
| ---------------------------------------------- | ------------: | ---------------: |
| YouTube                                        |         2,241 |       15,777,751 |
| Instagramas                                    |           620 |       17,429,503 |
| TikTok                                         |           695 |       11,867,295 |
| **Iš viso**                                    |     **3,556** |   **45,074,549** |

2026-12-06 momentinė nuotrauka:** 3556 unikalūs vaizdo įrašai** (YouTube 2 241 · TikTok 695 · Instagram 620),** 45 074 549 žinomos peržiūros** ,** 2155 kanalai ir profiliai** . Dublikatai sujungiami naudojant kanoninį URL, išlaikant didžiausią skaičių; vaizdo įrašai be peržiūrų skaičiaus dar neįskaitomi. Paėmimo laikas skiriasi priklausomai nuo platformos.

### Jei padarėte vaizdo įrašą

**Sukūrėte vaizdo įrašą apie OmniRoute?** Atidarykite [problemą](https://github.com/cheaper-inference/OmniRoute/issues/new) ar [diskusiją](https://github.com/cheaper-inference/OmniRoute/discussions) naudodami nuorodą ir mes ją pridėsime čia.

<br/>

<br/>

<div align="center">

# Bendruomenė ir pagalba

> Viskas vienoje vietoje — sekite prižiūrėtoją, kalbėkite su bendruomene arba atidarykite problemą.

| Kanalas                                        | Kur/kaip                                                                                                                            |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — sekite prižiūrėtoją           | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                           |
| 🐙**GitHub** — sekite leidimus ir patarimus    | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                    |
| 💬 **Discord**                                 | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                              |
| ✈️ **Telegram**                                | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                              |
| 🟢**WhatsApp — 🌍 Global**                     | [prisijungti prie grupės](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                          |
| 🟢**WhatsApp — 🇧🇷 Brazilija**                  | [entrar no grupo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                  |
| 🌍** Svetainė**                                | [omniroute.online](https://omniroute.online)                                                                                        |
| 🌍**🌍StHub OmniRoute bendruomenė (nemokama)** | [portalo šlamštas](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                           |
| 📦** Šaltinio kodas**                          | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                            |
| 🐛** Pranešti apie klaidą**                    | [atidaryti problemą](https://github.com/cheaper-inference/OmniRoute/issues) — pridėti `npm run system-info` išvestį                 |
| 🤝** Prisidėti**                               | [CONTRIBUTING.md](CONTRIBUTING.md) · [Atskyrimo ir išleidimo modelis](docs/ops/BRANCHING_MODEL.md) · Pasirinkite `good first issue` |
| 💚** Palaikykite projektą**                    | [Ways to support ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                              |

</div>

---

<br/>
<br/>

## Technologijų stekas

Su kuo sukurta „OmniRoute“, kaip deklaruojama [`package.json`](package.json) faile, esančiame `release/v3.8.55`.

<table>
  <tr><th align="left">Sluoksnis</th><th align="left">Technologija</th></tr>
  <tr><td nowrap><b>Vykdymo aplinka</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x nuo 22.22.2 ir 24.x–26.x). Bun 1.4.2 yra fiksuotas tik keliems kūrimo scenarijams paleisti ir atsarginiam suderinamumo keliui; tai nėra palaikoma vykdymo aplinka</td></tr>
  <tr><td nowrap><b>Kalba</b></td><td>TypeScript 6 programai ir srautinio perdavimo varikliui (<code>src/</code> ir <code>open-sse/</code>); <code>omniroute</code> CLI faile <code>bin/</code> yra ES modulio JavaScript</td></tr>
  <tr><td nowrap><b>Struktūra</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4 su įtrauktu Keak CI UI Kit (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Duomenų bazė</b></td><td>SQLite su WAL žurnalų rašymu per better-sqlite3 ir tvarkyklių atsarginio pasirinkimo grandine — 178 moduliai faile <code>src/lib/db/</code>, 269 migracijos</td></tr>
  <tr><td nowrap><b>Atmintis</b></td><td>SQLite FTS5 viso teksto paieška + int8 kvantuoti vektoriniai įterpiniai su tipiniu nykimu; pasirinktinai Qdrant</td></tr>
  <tr><td nowrap><b>Schemos</b></td><td>Zod 4 — API sutartys ir MCP įrankių įvesties bei išvesties tikrinimas</td></tr>
  <tr><td nowrap><b>Protokolai</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 įrankių) + A2A v0.3 (JSON-RPC 2.0 + SSE) su A2A v1.0 kliento suderinamumu</td></tr>
  <tr><td nowrap><b>Srautinis perdavimas</b></td><td>Serverio siunčiami įvykiai (SSE) + WebSocket tiltas (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Glaudinimas</b></td><td>15 integruotų variklių, įskaitant RTK, Caveman, LLMLingua-2 (ONNX, pagal numatytuosius nustatymus TinyBERT), headroom ir OmniGlyph</td></tr>
  <tr><td nowrap><b>Autentifikavimas ir sauga</b></td><td>OAuth 2.0 (PKCE) + JWT + API raktai + MCP aprėpties autentifikavimas · pasirinktinai Entra ID, OIDC ir TOTP prisijungimas · AES-256-GCM ramybės būsenoje · DOMPurify</td></tr>
  <tr><td nowrap><b>Slaptumas</b></td><td>wreq-js — JA3 / JA4 TLS pirštų atspaudų imitavimas, 3 lygių tarpinis serveris</td></tr>
  <tr><td nowrap><b>Atsparumas</b></td><td>Teikėjo grandinės pertraukiklis, ryšio atvėsimo laikotarpis, modelio blokavimas, eksponentinis laukimas, adaptyvus priėmimas</td></tr>
  <tr><td nowrap><b>Registravimas</b></td><td>pino — struktūriniai JSON žurnalai su užklausos kontekstu</td></tr>
  <tr><td nowrap><b>Testavimas</b></td><td>Node.js testų vykdyklė + Vitest + Playwright — daugiau nei 9 500 testų failų faile <code>tests/</code> (vienetiniai, integraciniai, E2E, saugos ir ekosistemos testai)</td></tr>
  <tr><td nowrap><b>Platformos</b></td><td>npm („Windows“ / „macOS“ / „Linux“) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · darbalaukis (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — npm publikavimas per Trusted Publishing (OIDC) ir Docker Hub atvaizdai išleidžiant versiją</td></tr>
  <tr><td nowrap><b>Nuorodos</b></td><td><a href="https://omniroute.online">Svetainė</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Dokumentacija

Kiekvienas Markdown failas, esantis [`docs/`](docs/) išskyrus vertimus, yra susietas toliau, taip pat dokumentai, esantys kitur saugykloje (bendravimo vadovas, pakeitimų žurnalas, paketas READMEs, OpenAPI failas). Ieškomas indeksas yra [`docs/README.md`](docs/README.md). Vertimai į 66 kalbas yra [`docs/i18n/`](docs/i18n/README.md).

| Jeigu tu…                                               | <img width="2000" height="0" alt=""> Pirmiausia perskaitykite  | Tada naršykite                    |
| ------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------- |
| OmniRoute naujokai                                      | [Dokumentacijos rodyklė](docs/README.md)                       | [13 dokumentų](#docs-start)       |
| diegia arba naudoja serverį                             | [Docker vadovas](docs/guides/DOCKER_GUIDE.md)                  | [24 dokumentai](#docs-deploy)     |
| nori kontroliuoti, kaip nukreipiamos užklausos          | [Automatinis kombinuotas variklis](docs/routing/AUTO-COMBO.md) | [20 dokumentų](#docs-routing)     |
| nori stebėti išlaidas ir kvotą                          | [Kaštų ir išlaidų stebėjimas](docs/guides/COST_TRACKING.md)    | [10 dokumentų](#docs-usage)       |
| jungiasi prie konkretaus teikėjo                        | [Teikėjo nuoroda](docs/reference/PROVIDER_REFERENCE.md)        | [33 dokumentai](#docs-providers)  |
| norite išsaugoti prieigos raktus arba pridėti konteksto | [Suspaudimo vadovas](docs/compression/COMPRESSION_GUIDE.md)    | [11 dokumentų](#docs-compression) |
| naudokite kodavimo įrankį arba omniroute CLI            | [CLI integracijos](docs/guides/CLI-INTEGRATIONS.md)            | [17 dokumentų](#docs-cli)         |
| stato prieš API                                         | [API nuoroda](docs/reference/API_REFERENCE.md)                 | [17 dokumentų](#docs-api)         |
| nori pratęsti OmniRoute arba stebėti jo eismą           | [Papildinių prekyvietė](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 dokumentų](#docs-extend)      |
| nukreipti srautą prieš srovę per tarpinius serverius    | [Tarpinio serverio vadovas](docs/ops/PROXY_GUIDE.md)           | [6 dokumentai](#docs-network)     |
| peržiūri saugumą                                        | [Saugumo politika](SECURITY.md)                                | [17 dokumentų](#docs-security)    |
| nori suprasti kodą                                      | [Architektūra](docs/architecture/ARCHITECTURE.md)              | [10 dokumentų](#docs-internals)   |
| nori prisidėti                                          | [Prisideda](CONTRIBUTING.md)                                   | [25 dokumentai](#docs-project)    |
| ieško turto vekselių                                    | [Vėliavos piktogramos](docs/assets/flags/README.md)            | [1 dokumentas](#docs-records)     |

<a id="docs-start"></a>

### Jei OmniRoute nesate naujokas

Įdiekite, prijunkite pirmąjį teikėją ir išmokite informacijos suvestinę. Tema:** Darbo pradžia** .

| dokumentas                                                                 | <img width="2000" height="0" alt=""> Ką tai atsako                                               | Failas                                     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Dokumentacijos rodyklė](docs/README.md)                                   | Naršoma viso dokumentų rinkinio rodyklė, sugrupuota pagal paskirtį                               | `docs/README.md`                           |
| [Greitos pradžios vadovas](docs/getting-started/QUICK-START.md)            | Įdiekite, prijunkite tinkamą teikėją ir nukreipkite savo IDE į OmniRoute                         | `docs/getting-started/QUICK-START.md`      |
| [Teikėjų vadovas](docs/getting-started/PROVIDERS-GUIDE.md)                 | Kas yra tiekėjas ir kaip prijungti AI modelius prie OmniRoute                                    | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Nemokamas pakopų vadovas](docs/getting-started/FREE-TIERS-GUIDE.md)       | Kaip veikia teikėjo nemokama prieiga ir kaip ją atsakingai derinti                               | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Automatinio derinimo vadovas](docs/getting-started/AUTO-COMBO-GUIDE.md)   | Pradedančiųjų įvadas, kaip leisti OmniRoute pasirinkti modelį pagal užklausą                     | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Interneto slapukų teikėjai](docs/getting-started/WEB-COOKIE-GUIDE.md)     | Naudokite AI paslaugą per esamą naršyklės seansą, o ne API raktą                                 | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Savarankiško šeimininko vadovas](docs/getting-started/SELF_HOST_GUIDE.md) | Penkių minučių savarankiškas diegimas su Docker Compose                                          | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Vartotojo vadovas](docs/guides/USER_GUIDE.md)                             | Teikėjai, kombinacijos, CLI integravimas ir diegimas                                             | `docs/guides/USER_GUIDE.md`                |
| [Sąrankos vadovas](docs/guides/SETUP_GUIDE.md)                             | Kiekvienas diegimo būdas, CLI įrankio konfigūracija, MCP/A2A sąranka ir skirtojo laiko derinimas | `docs/guides/SETUP_GUIDE.md`               |
| [Funkcijos Galerija](docs/guides/FEATURES.md)                              | Vizuali kiekvieno prietaisų skydelio skyriaus apžvalga                                           | `docs/guides/FEATURES.md`                  |
| [Pakopos](docs/guides/TIERS.md)                                            | Kaip paslaugų teikėjai sugrupuojami į tris ekonominius maršruto parinkimo lygius                 | `docs/guides/TIERS.md`                     |
| [Trikčių šalinimas](docs/guides/TROUBLESHOOTING.md)                        | Dažnos problemos ir jų pataisymai, įskaitant įspėjimus apie diegimą                              | `docs/guides/TROUBLESHOOTING.md`           |
| [Pašalinimo vadovas](docs/guides/UNINSTALL.md)                             | Švarus pašalinimas kiekvienam diegimo būdui                                                      | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Jei diegiate arba naudojate serverį

Paleiskite OmniRoute nešiojamajame kompiuteryje, VPS, konteinerio platformoje arba telefone ir sukonfigūruokite. Tema:** Įdiegti, diegti ir konfigūruoti** .

| <img width="2000" height="0" alt=""> dokumentas                    | Ką tai atsako                                                                                | Failas                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker vadovas](docs/guides/DOCKER_GUIDE.md)                      | Docker run“, „Sukurti profilius“, „Caddy HTTPS, tuneliai ir vaizdo žymos                     | `docs/guides/DOCKER_GUIDE.md`             |
| [Podmano vadovas](contrib/podman/README.md)                        | „Podman“ komponavimo ir „Quadlet“ sistemos integracija, SELinux pažymi                       | `contrib/podman/README.md`                |
| [Linux VPS ryšulėlis be galvos](contrib/vps/README.md)             | Paleiskite paskelbtą serverio vaizdą Linux VPS be darbalaukio                                | `contrib/vps/README.md`                   |
| [Windows pagalbininkai](contrib/windows/README.md)                 | Dukart spustelėkite scenarijus, kad paleistumėte OmniRoute iš Windows šaltinio patikros      | `contrib/windows/README.md`               |
| [VM diegimas](docs/ops/VM_DEPLOYMENT_GUIDE.md)                     | VM + nginx + Cloudflare diegimas, nuo galo iki galo                                          | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io diegimas](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)             | Įdiekite į Fly.io su nuolatine saugykla                                                      | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [„Kubernetes“ diegimas](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)   | Kustomize k3s ir k8s perdangas ir vairo diagramą                                             | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Režimas be galvos](docs/guides/HEADLESS.md)                       | Paleiskite tik `/v1/*` tarpinį serverį be prietaisų skydelio                                 | `docs/guides/HEADLESS.md`                 |
| [Electron darbalaukio vadovas](docs/guides/ELECTRON_GUIDE.md)      | Stalinio kompiuterio programa, skirta Windows, macOS ir Linux                                | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron programos šaltinis](electron/README.md)                  | Kaip kuriamas ir pakuojamas darbalaukio įvynioklis                                           | `electron/README.md`                      |
| [Termux vadovas](docs/guides/TERMUX_GUIDE.md)                      | Paleiskite OmniRoute kaip serverį be galvos „Android“.                                       | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA vadovas](docs/guides/PWA_GUIDE.md)                            | Įdiekite prietaisų skydelį kaip progresyvią žiniatinklio programą                            | `docs/guides/PWA_GUIDE.md`                |
| [Vietinis Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)     | OmniRoute Docker kai Ollama veikia pagrindiniame kompiuteryje                                | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker modelio bėgikas](docs/guides/DOCKER_MODEL_RUNNER.md)       | Naudokite Docker Model Runner kaip vietinį tiekėją                                           | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Naršyklės prisijungimo konteineris](docker/vnc-browser/README.md) | Atskira naršyklė teikėjams, kuriems reikalingas interaktyvus prisijungimas prie interneto    | `docker/vnc-browser/README.md`            |
| [Nuotolinis režimas](docs/guides/REMOTE-MODE.md)                   | Vairuokite nuotolinį OmniRoute iš savo nešiojamojo kompiuterio CLI naudodami taikymo žetonus | `docs/guides/REMOTE-MODE.md`              |
| [Tunelių vadovas](docs/ops/TUNNELS_GUIDE.md)                       | Viešai atskleiskite vietinį serverį per tunelius                                             | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis gamybos konfigūracija](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Pasirenkamas Redis talpykloms, giminystės ryšiui ir kelių egzempliorių sąrankoms             | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Duomenų bazės vadovas](docs/ops/DATABASE_GUIDE.md)                | Schema, migracijos ir duomenų bazių operacijos                                               | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                       | Kaip SQLite tvarkyklė išsprendžiama paleidžiant                                              | `docs/ops/SQLITE_RUNTIME.md`              |
| [Aplinkos kintamieji](docs/reference/ENVIRONMENT.md)               | Kiekvienas `.env` kintamasis ir jo numatytasis nustatymas                                    | `docs/reference/ENVIRONMENT.md`           |
| [Funkcijų vėliavėlės](docs/reference/FEATURE_FLAGS.md)             | Vykdymo laiko jungikliai ir kaip juos pakeisti                                               | `docs/reference/FEATURE_FLAGS.md`         |
| [Valdymo autentifikavimas](docs/guides/MANAGEMENT-AUTH.md)         | Keturios kredencialų šeimos, galinčios įgalioti valdymo maršrutus                            | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n vadovas](docs/guides/I18N.md)                                | 67 kalbų palaikymas, vertimo darbo eiga ir RTL                                               | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Jei norite valdyti, kaip nukreipiamos užklausos

Kombinacijos, strategijos, atsarginės priemonės ir trys atsparumo mechanizmai. Tema:** Maršrutas, deriniai ir atsparumas** .

| <img width="2000" height="0" alt=""> dokumentas                                | Ką tai atsako                                                                     | Failas                                          |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Automatinis kombinuotas variklis](docs/routing/AUTO-COMBO.md)                 | Vertinimo veiksniai, strategijos, režimų paketai ir savęs išgydymas               | `docs/routing/AUTO-COMBO.md`                    |
| [Maršrutas pirmas prenumerata](docs/routing/SUBSCRIPTION_LADDER.md)            | Pirmenybę teikite jungtims, įtrauktoms į planą, o ne mokamoms                     | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                           | Atsisakykite bet kokio taikinio, kuris nėra patikimai laisvas                     | `docs/routing/STRICT_ZERO_COST.md`              |
| [Kvotos dalijimosi variklis](docs/routing/QUOTA_SHARE.md)                      | Padalinkite bendrinamos paskyros laiku pagrįstą kvotą tarp raktų                  | `docs/routing/QUOTA_SHARE.md`                   |
| [API rakto ryšio nuostata](docs/routing/API_KEY_CONNECTION_PREFERENCE.md)      | Nukreipkite kiekvieną projektą į jo pagrindinę paskyrą su atsargine dalimi        | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Modelio ekspozicijos allow/deny sąrašas](docs/routing/MODEL_EXPOSURE_LIST.md) | Kurkite, kuriuos modelius `/v1/models` reklamuoja                                 | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Modelio intelektas](docs/routing/MODEL_INTELLIGENCE.md)                       | Iš minios gaunamas ELO kokybės signalas, naudojamas nukreipiant                   | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Samprotavimo maršrutas](docs/routing/REASONING_ROUTING.md)                    | Valdo pagal poreikius                                                             | `docs/routing/REASONING_ROUTING.md`             |
| [Samprotavimo pakartojimas](docs/routing/REASONING_REPLAY.md)                  | Pakartokite samprotavimo turinį tiekėjams, kuriems to reikia tolesniems posūkiams | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministinis maršrutas](docs/routing/DETERMINISTIC_ROUTING.md)             | Deterministinės strategijos savarankiškai priglobtam įrašui                       | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Savarankiškas OpenAI įrašas](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)        | Nukreipkite `/v1/chat/completions` į savo su OpenAI suderinamus serverius         | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Galiojantys tušti posūkiai](docs/routing/EMPTY_TURNS.md)                      | Kaip išsaugomi asistento posūkiai be matomo teksto                                | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaoso režimas](docs/guides/CHAOS-MODE.md)                                    | Siųskite vieną užduotį keliems teikėjams vienu metu                               | `docs/guides/CHAOS-MODE.md`                     |
| [Biudžeto mąstymas](docs/guides/THINKING_BUDGET.md)                            | Perrašykite klientų mąstymo ir samprotavimo parametrus pakeliui į teikėjus        | `docs/guides/THINKING_BUDGET.md`                |
| [Atsparumo vadovas](docs/architecture/RESILIENCE_GUIDE.md)                     | Grandinės pertraukiklis, jungties aušinimas ir modelio blokavimas                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptyvusis maršrutas](docs/architecture/ADAPTIVE_ROUTING.md)                 | Įvykių maršrutas, kokybiškas grįžtamasis ryšys ir paaiškinamumas                  | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Įėjimo juostos](docs/architecture/admission-lanes.md)                         | Dviejų eismo juostų sistemos, kokie vartai ir kur jie praneša                     | `docs/architecture/admission-lanes.md`          |
| [Maršruto politika](docs/OMNIROUTE_ROUTING_POLICY.md)                          | Tvarka, kuria taikomos paskirstymo, sveikatos, kvotos ir delsos taisyklės         | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Teikėjo klaida](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                          | Kaip klasifikuojamos nesėkmės prieš priimant sprendimus iš naujo                  | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Paskirstymo perdavimas](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                 | Paskirstymas ir teikėjo kvota                                                     | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Jei norite stebėti išlaidas ir kvotą

Išlaidų įvertinimas, kvotų stebėjimas, komandų biudžetai ir nemokamos pakopos duomenys. Tema:** Naudojimas, kvota ir kaina** .

| <img width="2000" height="0" alt=""> dokumentas                                 | Ką tai atsako                                                                         | Failas                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Kaštų ir išlaidų stebėjimas](docs/guides/COST_TRACKING.md)                     | Kaip apskaičiuojamos, registruojamos ir pateikiamos užklausos išlaidos                | `docs/guides/COST_TRACKING.md`             |
| [Naudojimas, kvota ir išlaidos](docs/guides/USAGE_QUOTA_GUIDE.md)               | Naudojimo analizė, kvotų kortelės ir vieno rakto limitai                              | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Komandos išlaidų centrai](docs/guides/TEAM_COST_CENTERS.md)                    | Grupuokite raktus pagal vieną atsiskaitymo savininką, naudodami bendrinamus biudžetus | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Raktų šablonai](docs/guides/KEY-TEMPLATES.md)                                  | Daugkartinio naudojimo, be paslapčių momentinės API klavišų nustatymų nuotraukos      | `docs/guides/KEY-TEMPLATES.md`             |
| [Talpykloje saugomos įvesties ataskaitos](docs/ops/CACHED_INPUT_REPORTING.md)   | Kaip analitikoje rodomi talpyklos skaitymo prieigos raktai                            | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Kvotos telemetrija](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                         | Teikėjo kvotos telemetrija ir apskaita                                                | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Nemokamos pakopos ir nemokamas žetonų biudžetas](docs/reference/FREE_TIERS.md) | 33 baseinai su paskelbta kvota ir 343 katalogo eilutės su nemokama prieiga            | `docs/reference/FREE_TIERS.md`             |
| [Nemokamas teikėjų reitingas](docs/guides/FREE_PROVIDER_RANKINGS.md)            | Arena ELO reitingai ir realaus srauto patikimumas nemokamiems paslaugų teikėjams      | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Stebėjimas ir stebėjimas](docs/ops/MONITORING_GUIDE.md)                        | Sveikatos galutiniai taškai, metrika ir žurnalai                                      | `docs/ops/MONITORING_GUIDE.md`             |
| [Stebėjimas ir išlaidų navigacija](docs/architecture/MONITORING_SECTIONS.md)    | Stebėsenos ir išlaidų puslapių struktūra                                              | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Jei jungiatės prie konkretaus teikėjo

Teikėjų katalogas ir vadovai specialią sąranką turintiems teikėjams. Tema:** Teikėjai** .

| <img width="2000" height="0" alt=""> dokumentas                                           | Ką tai atsako                                                                    | Failas                                             |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Teikėjo nuoroda](docs/reference/PROVIDER_REFERENCE.md)                                   | Sugeneruotas kiekvieno registruoto tiekėjo katalogas                             | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Pašalinti teikėjai](docs/reference/REMOVED_PROVIDERS.md)                                 | Teikėjai pašalinami jų operatoriaus prašymu                                      | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Teikėjo papildinio manifestas](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)               | JSON saugaus teikėjo galimybių aprašas                                           | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude kodas (OAuth)](docs/providers/CLAUDE_CODE.md)                                     | Pateikite Claude modelius naudodami Claude Code“ paskyrą                         | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude kodo nustatymo prieigos raktas](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)        | Prisijunkite naudodami `claude setup-token` žetoną                               | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                                | OpenAI formato užklausos per autentifikuotą claude.ai sesiją                     | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                      | Bridge Codex atsakymai virsta per ChatGPT Web                                    | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT nuolatinis žiniatinklio CDP profilis](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md) | Pakartotinai naudokite nuolatinį „Chrome DevTools profilį                        | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server teikėjas](docs/guides/CODEX-APP-SERVER-PROVIDER.md)                     | Du būdai, kaip naudoti OpenAI Codex per OmniRoute                                | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                        | Eksperimentinis Copilot teikėjas ir jo politikos įspėjimai                       | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                   | OpenAI formato užklausos per Microsoft 365 Copilot                               | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API raktas ir CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                      | Padėkite Cursor už OmniRoute be IDE seanso                                       | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor į Docker](docs/providers/CURSOR-DOCKER.md)                                        | Cursor teikėjo sąranka, kai OmniRoute veikia konteineryje                        | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor vaizdo generavimas](docs/providers/CURSOR_IMAGE.md)                               | Cursor plano vaizdai `/v1/images/generations`                                    | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed į Docker](docs/providers/ZED-DOCKER.md)                                              | Zed paskyros importavimas, kai OmniRoute veikia konteineryje                     | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity įjungimas](docs/guides/ANTIGRAVITY-ONBOARDING.md)                            | Prijunkite Google One AI (Antigravity) paskyras                                  | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro sąranka](docs/guides/KIRO_SETUP.md)                                                 | Pridėkite Kiro (AWS priglobto kodavimo asistento) paskyras                       | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                              | Nustatykite AgentRouter Anthropic suderinamą relę                                | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba ir Qwen šeimos](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)                | Kaip yra padalintos Alibaba ir Qwen teikėjų šeimos                               | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                        | Maršrutas per ChatPlayground Azure, LMSYS ir Perplexity galinius taškus          | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demonų maršrutas](docs/providers/DEMON_ROUTE.md)                                         | Išoriškai priglobtas su OpenAI suderinamas šliuzas                               | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax kodas](docs/providers/MINIMAX_CODE.md)                                           | Nukreipkite pokalbį per valdomą MiniMax prenumeratos šliuzą                      | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate ir Cerebrium](docs/providers/REPLICATE-CEREBRIUM.md)                           | Pokalbių teikėjai pridėti iš Free-LLM katalogo                                   | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Sukurkite OAuth laikmeną](docs/providers/grok-cli-media.md)                         | Vaizdai, vaizdo įrašai ir kalba per Grok Build“ ryšį                             | `docs/providers/grok-cli-media.md`                 |
| [Grok vaizdo generavimas](docs/guides/GROK_IMAGES.md)                                     | Grok vaizdai `/v1/images/generations`                                            | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode vaizdo įvestis](docs/ops/ZCODE_IMAGES.md)                                          | ZCode vykdytojo vietiniai vaizdo blokai                                          | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude tiltas](docs/DEVIN_CLAUDE_BRIDGE.md)                                        | Paleiskite tikrąjį Claude kodo vykdymo laiką per OmniRouteAnthropic galinį tašką | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal gimtoji APIs](docs/integrations/FAL_NATIVE.md)                                       | Pasirenkamas fal multimodalinis modelis APIs                                     | `docs/integrations/FAL_NATIVE.md`                  |
| [Pasirinktiniai JSON API mazgai](docs/guides/CUSTOM_JSON_API.md)                          | Prijunkite JSON galinius taškus, kurie nekalba OpenAI formatu                    | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importo tiekėjai iš CSV arba JSON](docs/providers/CSV-IMPORT.md)                         | Sukurkite daug API rakto jungčių iš vieno failo                                  | `docs/providers/CSV-IMPORT.md`                     |
| [Naršyklės seanso sinchronizavimo plėtinys](docs/guides/SESSION-SYNC-EXTENSION.md)        | Sinchronizuokite žiniatinklio teikėjo seansus                                    | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Seanso sinchronizavimo plėtinio šaltinis](contrib/session-sync/README.md)                | „Chrome“ plėtinys ir atgalinis tiltas, sinchronizuojantys seanso slapukus        | `contrib/session-sync/README.md`                   |
| [Patvirtinkite pasirinktinį modelį](docs/guides/MODEL-VALIDATION.md)                      | `omniroute models test-add` prieš pridėdami modelį                               | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Jei norite išsaugoti žetonus arba pridėti konteksto

Greiti suspaudimo varikliai, konteksto šaltiniai ir nuolatinė atmintis. Tema:** Suspaudimas, kontekstas ir atmintis** .

| <img width="2000" height="0" alt=""> dokumentas                               | Ką tai atsako                                                             | Failas                                           |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------ |
| [Suspaudimo vadovas](docs/compression/COMPRESSION_GUIDE.md)                   | Režimai, trigeriai ir aktyvus suspaudimo vamzdynas                        | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Kompresiniai varikliai](docs/compression/COMPRESSION_ENGINES.md)             | Variklių sutartys, sukrauti vamzdynai ir dashboard/API/MCP paviršiai      | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Suspaudimas](docs/compression/RTK_COMPRESSION.md)                        | Komandų išvesties glaudinimas, filtrai ir neapdorotos išvesties atkūrimas | `docs/compression/RTK_COMPRESSION.md`            |
| [Suspaudimo taisyklių formatas](docs/compression/COMPRESSION_RULES_FORMAT.md) | JSON taisyklių paketo schemos, skirtos „Caveman“ ir RTK                   | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Suspaudimo kalbos paketai](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)   | Kalbos aptikimas ir Caveman taisyklių paketo kūrimas                      | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Suspaudimo išplėtimas](docs/compression/EXTENDING_COMPRESSION.md)            | Pridėkite savo variklį arba žingsnį prie dujotiekio                       | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Deleguotas konteksto redagavimas](docs/compression/CONTEXT_EDITING.md)       | Tik Claude konteksto valdymas deleguotas Anthropic                        | `docs/compression/CONTEXT_EDITING.md`            |
| [Atmintis](docs/frameworks/MEMORY.md)                                         | Nuolatinė pokalbio atmintis su FTS5 ir vektoriais                         | `docs/frameworks/MEMORY.md`                      |
| [Vietinis korpuso kontekstas](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)        | Atskleiskite vieną patvirtintą tekstinių failų katalogą kaip kontekstą    | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion kontekste](docs/frameworks/NOTION_CONTEXT.md)                         | Naudokite Notion darbo sritį kaip konteksto šaltinį                       | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian kontekste](docs/frameworks/OBSIDIAN_CONTEXT.md)                     | Kaip konteksto šaltinį naudokite Obsidian saugyklą                        | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Jei naudojate kodavimo įrankį arba omniroute CLI

Konfigūruokite kodavimą CLIs ir redaktorius ir naudokite komandą `omniroute`. Tema:**CLI įrankiai ir kodavimo agentai** .

| <img width="2000" height="0" alt=""> dokumentas                          | Ką tai atsako                                                           | Failas                                        |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------- | --------------------------------------------- |
| [CLI integracijos](docs/guides/CLI-INTEGRATIONS.md)                      | `setup-*`, `configure` ir `run` kiekvienam palaikomam įrankiui          | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools nuoroda](docs/reference/CLI-TOOLS.md)                         | Įrankio sąrankos pastabos, skirtos koduoti CLIs ir redaktorius          | `docs/reference/CLI-TOOLS.md`                 |
| [Claude kodo konfigūracija](docs/guides/CLAUDE-CODE-CONFIGURATION.md)    | Nurodykite Claude kodą vietiniame arba nuotoliniame OmniRoute           | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI konfigūracija](docs/guides/CODEX-CLI-CONFIGURATION.md)        | Naudokite Codex CLI su OmniRoute kaip užpakalinę programą               | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integracija](docs/frameworks/OPENCODE.md)                      | Kaip OpenCode skaito OmniRoute katalogą                                 | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 papildinys](docs/guides/OPENCODE-V2-PLUGIN.md)              | Įdiekite ir sukonfigūruokite `@omniroute/opencode-plugin-v2`            | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 paketas](@omniroute/opencode-plugin-v2/README.md)    | README paketas, skirtas OpenCode v2 papildiniui                         | `@omniroute/opencode-plugin-v2/README.md`     |
| [atvirojo kodo papildinio paketą](@omniroute/opencode-plugin/README.md)  | README paketas, skirtas OpenCode v1 papildiniui                         | `@omniroute/opencode-plugin/README.md`        |
| [atvirojo kodo teikėjo paketas](@omniroute/opencode-provider/README.md)  | Pasenęs OpenCode konfigūracijos generatorius                            | `@omniroute/opencode-provider/README.md`      |
| [OpenCode seanso tapatybė](docs/reference/OPENCODE-SESSION-IDENTITY.md)  | Kaip OpenCode pokalbių ID saugomi posūkiuose                            | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS kodas Copilot pokalbis (OmniCopilot)](docs/guides/VSCODE-COPILOT.md) | OmniRoute modeliai VS Code vietiniame Copilot pokalbių rinkiklyje       | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI kompanionas](docs/guides/CLI-COMPANION.md)                          | Tik kopijuoti skirtas CLI prietaisų skydelio kompanionas                | `docs/guides/CLI-COMPANION.md`                |
| [CLI modelių katalogas](docs/guides/CLI-MANUAL-MODELS.md)                | Skaitykite katalogą ir tvarkykite rankinius modelio metaduomenis iš CLI | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI paleidimo sutartis](docs/guides/CLI-LAUNCH-CONTRACTS.md)            | Bendras CLI ID, paleidimo ir konfigūravimo manifestas                   | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI dūmų testai](docs/guides/CLI-SMOKE-TESTS.md)                        | Izoliuoti laidai įdiegtam kodavimui CLIs                                | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI konfigūracijos peržiūros](docs/security/CLI-CONFIGURATION.md)       | Kaip leidžiamos konfigūracijos peržiūros ir įrašai                      | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI mašinos ID prieigos raktas](docs/security/CLI_TOKEN.md)             | Kaip CLI komandos autentifikuojamos vietiniam valdymui API              | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Jei statote prieš API

HTTP API, OpenAPI, MCP, A2A, ACP ir debesų agentai. Tema:**APIs ir agento protokolai** .

| <img width="2000" height="0" alt=""> dokumentas                      | Ką tai atsako                                                               | Failas                                     |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------ |
| [API nuoroda](docs/reference/API_REFERENCE.md)                       | Viešasis `/v1` paviršius ir dažniausiai naudojami valdymo galutiniai taškai | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI spec](docs/openapi.yaml)                                    | Mašininiu būdu nuskaitoma OpenAPI 3.1 specifikacija                         | `docs/openapi.yaml`                        |
| [OpenAI suderinamumas](docs/reference/OPENAI_COMPATIBILITY.md)       | OpenAI formos klientas API adresu `/v1`                                     | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Įdėjimo runbook](docs/reference/EMBEDDINGS.md)                      | `POST /v1/embeddings` operatoriaus pastabos                                 | `docs/reference/EMBEDDINGS.md`             |
| [Greitos pradžios kodo pavyzdžiai](examples/quickstart/README.md)    | Nukopijuokite ir įklijuokite Python, Node.js, PHP ir cURL scenarijus        | `examples/quickstart/README.md`            |
| [Relay backend strategija](docs/reference/RELAY_BACKEND_STRATEGY.md) | Trys `/api/v1/relay/chat/completions` relės režimai                         | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relės trikčių šalinimas](docs/reference/RELAY_TROUBLESHOOTING.md)   | Vercel, Deno ir Cloudflare relių problemos                                  | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP serverio vadovas](docs/frameworks/MCP-SERVER.md)                | Montavimas, transportavimas ir 110 įrankių nuoroda                          | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Serveris README](open-sse/mcp-server/README.md)                 | 110 MCP įrankių, IDE konfigūracijų, Python/TS/Go klientų                    | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                | „Document-to-Markdown MCP serverio integravimas                             | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Integracijų indeksas](docs/integrations/README.md)                  | Išorinės paslaugos ir įrankiai, integruojami su OmniRoute                   | `docs/integrations/README.md`              |
| [A2A serverio vadovas](docs/frameworks/A2A-SERVER.md)                | Agento kortelė, užduotys, įgūdžiai ir srautinis perdavimas                  | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Serveris README](src/lib/a2a/README.md)                         | JSON-RPC 2.0 protokolas, įgūdžių ir užduočių valdymas                       | `src/lib/a2a/README.md`                    |
| [Agento protokolų vadovas](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Kada naudoti A2A, ACP ar debesų priemones                                   | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                        | Agent Client Protocol registras ir CLI paleidimo priemonės                  | `docs/frameworks/ACP.md`                   |
| [Debesų agentai](docs/frameworks/CLOUD_AGENT.md)                     | Orkestruokite Codex Cloud, Cursor, Devin ir Jules                           | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                        | Peradresuoti IDE agento HTTPS srautą per OmniRoute                          | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Jei norite pratęsti OmniRoute arba stebėti jo eismą

Papildiniai, įgūdžiai, įterptosios paslaugos, žiniatinklio kabliukai, eksportas ir studijos. Tema:** Išplėskite ir stebėkite** .

| <img width="2000" height="0" alt=""> dokumentas                             | Ką tai atsako                                                      | Failas                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------- |
| [Papildinių prekyvietė](docs/frameworks/PLUGIN_MARKETPLACE.md)              | Savarankiški serverio papildiniai ir kaip juos įdiegti             | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI papildinių sistema](docs/frameworks/PLUGINS.md)                        | Išplėskite `omniroute` CLI naudodami `omniroute-cmd-*` papildinius | `docs/frameworks/PLUGINS.md`             |
| [Papildinys SDK](docs/frameworks/PLUGIN_SDK.md)                             | Papildinio API nuoroda                                             | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse įskiepio pavyzdys](examples/plugins/langfuse/README.md)           | Išskirkite Langfuse pėdsakus kiekvienam nukreiptam užbaigimui      | `examples/plugins/langfuse/README.md`    |
| [Įgūdžių sistema](docs/frameworks/SKILLS.md)                                | Daugkartinio naudojimo galimybės modeliams ir operatoriams         | `docs/frameworks/SKILLS.md`              |
| [Agento įgūdžių katalogas](docs/frameworks/AGENT-SKILLS.md)                 | SKILL.md failai, mokantys agentus naudoti OmniRoute                | `docs/frameworks/AGENT-SKILLS.md`        |
| [Įterptosios paslaugos](docs/frameworks/EMBEDDED-SERVICES.md)               | Šoniniai įrankiai, kuriuos OmniRoute montuoja ir prižiūri          | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Maršrutizatoriaus užpakalinės dalys](docs/architecture/ROUTER_BACKENDS.md) | Sutartis native, Bifrost, CLIProxy ir kitiems backendams           | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                     | HTTP webhooks apie platformos įvykius                              | `docs/frameworks/WEBHOOKS.md`            |
| [Žurnalo eksportas](docs/frameworks/LOG-EXPORT.md)                          | Nuolatinis skambučių žurnalų eksportas į analizės parduotuves      | `docs/frameworks/LOG-EXPORT.md`          |
| [Evalsas](docs/frameworks/EVALS.md)                                         | Maršruto parinkimo ir modelio kokybės lyginamoji analizė           | `docs/frameworks/EVALS.md`               |
| [Eismo inspektorius](docs/frameworks/TRAFFIC_INSPECTOR.md)                  | LLM žinanti HTTPS eismo derinimo priemonė                          | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Žaidimų aikštelės studija](docs/frameworks/PLAYGROUND_STUDIO.md)           | Prietaisų skydelio žaidimų aikštelė                                | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Paieškos įrankių studija](docs/frameworks/SEARCH_TOOLS_STUDIO.md)          | Interneto paieška ir tiekėjų gavimas vienoje studijoje             | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radaras](docs/frameworks/RADAR.md)                                         | Pasirenkama pasirašyta nemokamo modelio katalogo perdanga          | `docs/frameworks/RADAR.md`               |
| [Gamifikacija](docs/frameworks/GAMIFICATION.md)                             | Vietinis XP, serijos ir lyderių lentelės                           | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Jei srautą nukreipiate per tarpinius serverius

Išeinantys tarpiniai serveriai, tarpinių serverių telkiniai ir išėjimo valdikliai. Tema:** Tarpiniai serveriai ir tinklas** .

| <img width="2000" height="0" alt=""> dokumentas                                      | Ką tai atsako                                                                   | Failas                               |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------ |
| [Tarpinio serverio vadovas](docs/ops/PROXY_GUIDE.md)                                 | HTTP, HTTPS ir SOCKS5 tarpiniai serveriai srautui prieš srovę                   | `docs/ops/PROXY_GUIDE.md`            |
| [Pavadintas masinis tarpinio serverio importavimas](docs/ops/PROXY_BULK_IMPORT.md)   | Įklijuokite daug pavadintų tarpinių serverių vienu metu                         | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Tarpinio serverio naudingosios apkrovos srautas](docs/ops/PROXY_PAYLOAD_TRAFFIC.md) | Per tarpinį serverį įkeltos ir atsisiunčiamos naudingosios apkrovos skaitikliai | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Vietinė tarpinio serverio konfigūracija](docs/routing/PROXY_CORE_CONFIG.md)         | Sugeneruokite vietinę pagrindinę konfigūraciją iš prenumeratos                  | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Nemokami tarpiniai serveriai API](docs/reference/FREE_PROXIES_API.md)               | Kuruojamas nemokamas tarpinis serveris ir jo API                                | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP šeimos politika](docs/security/EGRESS_POLICY.md)                          | Priversti IPv4 arba IPv6 vienam įgaliotajam serveriui                           | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Jei peržiūrite saugumą

Autentifikavimas, apsauginiai turėklai, grūdinimas ir tiekimo grandinė. Tema:** Saugumas ir atitiktis** .

| <img width="2000" height="0" alt=""> dokumentas                     | Ką tai atsako                                                                      | Failas                                    |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------- |
| [Saugumo politika](SECURITY.md)                                     | Pranešimas apie pažeidžiamumą ir palaikomos versijos                               | `SECURITY.md`                             |
| [Apsauginiai turėklai](docs/security/GUARDRAILS.md)                 | PII, greito įpurškimo ir modalumo apsauginiai turėklai                             | `docs/security/GUARDRAILS.md`             |
| [Išvados auth laikysena](docs/security/INFERENCE_AUTH_POSTURE.md)   | Kaip nustatomi `/v1/models` ir išvados galiniai taškai                             | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Autorizacijos vadovas](docs/architecture/AUTHZ_GUIDE.md)           | Maršrutą atpažįstantis, nesėkmingai uždarytas autorizavimo vamzdynas               | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Maršruto apsaugos pakopos](docs/security/ROUTE_GUARD_TIERS.md)     | Trys valdymo maršrutų apsaugos pakopos                                             | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](docs/security/ENTRA_SSO.md)                          | Microsoft Entra ID žetonai klientui API                                            | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                       | Kurios naršyklės šaltiniai gali skaityti atsakymus                                 | `docs/security/CORS.md`                   |
| [Atitiktis ir auditas](docs/security/COMPLIANCE.md)                 | Administracinių ir teikėjo veiksmų audito įrašai                                   | `docs/security/COMPLIANCE.md`             |
| [Stealth vadovas](docs/security/STEALTH_GUIDE.md)                   | TLS ir antraštės pirštų atspaudų tvarkymas                                         | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY iššifruoti](docs/security/MITM-TPROXY-DECRYPT.md)      | Skaidrus CLIs fiksavimas, kuris nepaiso tarpinio serverio nustatymų                | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Uždrausti aptikimą](docs/security/BAN_DETECTION.md)                | Aptikti paskyros draudimus iš ankstesnių klaidų                                    | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                 | Raktiniais žodžiais pagrįstas turinio filtras agento maršrutizatoriuje prieš srovę | `docs/security/AGENTROUTER_WAF.md`        |
| [Dezinfekavimo klaida](docs/security/ERROR_SANITIZATION.md)         | Saugokite, kad atsakymuose nebūtų kamino pėdsakų                                   | `docs/security/ERROR_SANITIZATION.md`     |
| [Viešieji įgaliojimai](docs/security/PUBLIC_CREDS.md)               | Kaip įterpiamos viešosios OAuth vertės                                             | `docs/security/PUBLIC_CREDS.md`           |
| [Tiekimo grandinė](docs/security/SUPPLY_CHAIN.md)                   | npm ir Docker kilmės ir vientisumo vartai                                          | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev išvados](docs/security/SOCKET_DEV_FINDINGS.md)          | Tiekimo grandinės išvadų prižiūrėtojo patvirtinimas                                | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS saugumo bazinė linija](docs/security/LTS_SECURITY_BASELINE.md) | Saugumo paruošimas v3.9.x LTS linijai                                              | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Jei norite suprasti kodą

Kaip sudaryta sistema ir kaip ją pakeisti. Tema:** Architektūra ir vidus** .

| <img width="2000" height="0" alt=""> dokumentas                           | Ką tai atsako                                                  | Failas                                              |
| ------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| [Architektūra](docs/architecture/ARCHITECTURE.md)                         | Sistemos architektūra, duomenų srautas ir vidinės dalys        | `docs/architecture/ARCHITECTURE.md`                 |
| [Kodų bazės dokumentacija](docs/architecture/CODEBASE_DOCUMENTATION.md)   | Apžvalga apie tai, kas yra saugykloje                          | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Saugyklos žemėlapis](docs/architecture/REPOSITORY_MAP.md)                | Kur gyvena kiekviena kodo dalis                                | `docs/architecture/REPOSITORY_MAP.md`               |
| [atviroji architektūra](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)         | Srautinio perdavimo variklio darbo sritis                      | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Modifikacijos scenarijai](docs/architecture/MODIFICATION_SCENARIOS.md)   | Žingsnis po žingsnio bendrų pokyčių receptai                   | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Projektavimo sistema](docs/architecture/DESIGN_SYSTEM.md)                | Vizuali tapatybė ir parduodamas UI rinkinys                    | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Patvarumo riba ADR](docs/architecture/persistence-backend-boundary.md)   | Prijungiamas atkaklumas už `src/lib/db/`                       | `docs/architecture/persistence-backend-boundary.md` |
| [Klasterių sprendimai](docs/architecture/cluster-decisions.md)            | Pasiūlymas dėl neprivalomų šoninių priekabų profilių           | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternatyvos](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | Funkcijų palyginimas su kitais atvirojo kodo maršrutizatoriais | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramos](docs/diagrams/README.md)                                      | Mermaid šaltiniai ir eksportuotas SVGs                         | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Jei nori prisidėti

Kaip darbas patenka į projektą ir kaip mažinami leidimai. Tema:** Prisidėjimas, kokybė ir leidimai** .

| <img width="2000" height="0" alt=""> dokumentas                            | Ką tai atsako                                                | Failas                                           |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------ |
| [Prisideda](CONTRIBUTING.md)                                               | Plėtros sąranka ir gairės                                    | `CONTRIBUTING.md`                                |
| [Elgesio kodeksas](CODE_OF_CONDUCT.md)                                     | Pagalbos paktas                                              | `CODE_OF_CONDUCT.md`                             |
| [Pakeitimų žurnalas](CHANGELOG.md)                                         | Kiekvienos versijos išleidimo istorija                       | `CHANGELOG.md`                                   |
| [Kelių planas](ROADMAP.md)                                                 | Suplanuoti etapai iki 3.9.0 LTS ir naujesnės versijos        | `ROADMAP.md`                                     |
| [Kūrėjo aplinka](docs/DEVELOPER-ENVIRONMENT.md)                            | Vietinis `.env` elgesys ir paslaptys vystymosi metu          | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Įnašas auksinis kelias](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)             | Mažiausia patikima PR kūrimo kilpa                           | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Atskyrimo ir išleidimo modelis](docs/ops/BRANCHING_MODEL.md)              | Kur PRs taikinys ir ką reiškia `main` ir žymos               | `docs/ops/BRANCHING_MODEL.md`                    |
| [Darbo medžio izoliacija](docs/ops/WORKTREE_ISOLATION.md)                  | Vienai užduočiai po vieną darbinį medį ir šaką               | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Sunkios taisyklės](docs/ops/HARD_RULES_DETAIL.md)                         | Visas griežtų projekto taisyklių tekstas ir pagrindimas      | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Pagrindinės šakos apsauga](docs/ops/BRANCH_PROTECTION_MAIN.md)            | Reikalingi apsaugos nustatymai                               | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni eilė](docs/ops/OMNI_QUEUE.md)                                        | Pačio projekto sujungimo eilė                                | `docs/ops/OMNI_QUEUE.md`                         |
| [Sujungti traukinio vadovo knygą](docs/ops/MERGE_TRAIN.md)                 | Sujungimo eilė ir rankinio sujungimo traukinio procedūra     | `docs/ops/MERGE_TRAIN.md`                        |
| [Relės integravimo eilė](docs/ops/RELAY_INTEGRATION_QUEUE.md)              | Iš anksto sudarytų integracijų pasirinkimo eilės taisyklė    | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Kokybiški vartai](docs/architecture/QUALITY_GATES.md)                     | Kiekvieni CI kokybės vartai                                  | `docs/architecture/QUALITY_GATES.md`             |
| [Kokybės vartų žaidimų knyga](docs/ops/QUALITY_GATE_PLAYBOOK.md)           | Vartų sistemos įvertinimo ir atkartojimo vadovas             | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Kokybės įrodymų sutartis](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Versija išleidimo-priėmimo ataskaitos formatas               | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Aprėpties planas](docs/ops/COVERAGE_PLAN.md)                              | Bandymo aprėpties strategija                                 | `docs/ops/COVERAGE_PLAN.md`                      |
| [Sukurkite įspėjimus](docs/ops/BUILD_WARNINGS.md)                          | Tikėtini įspėjimai apie kūrimą ir Bun trikčių šalinimas      | `docs/ops/BUILD_WARNINGS.md`                     |
| [Išleidimo kontrolinis sąrašas](docs/ops/RELEASE_CHECKLIST.md)             | Patvirtinimo prieš išleidimą veiksmai                        | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Išleidimas-žalia](docs/ops/RELEASE_GREEN.md)                              | Laikykite eilę ir atleiskite šaką žalią                      | `docs/ops/RELEASE_GREEN.md`                      |
| [Išleidimo strategija](docs/ops/RELEASE_STRATEGY.md)                       | LTS bėgis, kanalai ir etiketės                               | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                             | Prižiūrėtojo sprendimų kontrolinis sąrašas v3.8.59 pabaigoje | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Našumo pradinis lygis](docs/ops/PERF_BASELINE.md)                         | Atkuriama bazinė LTS bėgio charakteristika                   | `docs/ops/PERF_BASELINE.md`                      |
| [Homologavimo rinkinys](docs/ops/HOMOLOGATION.md)                          | Tikrosios aplinkos E2E patvirtinimas                         | `docs/ops/HOMOLOGATION.md`                       |
| [Bėgiko dėžės operacijos](docs/ops/RUNNER_BOX.md)                          | Savarankiškai organizuojamos CI bėgikų operacijos            | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Jei ieškote turto pastabų

Pastabos apie vaizdo išteklius, saugomus `docs/`. Tema:** Darbo įrašai** .

| dokumentas                                          | <img width="2000" height="0" alt=""> Ką tai atsako | Failas                        |
| --------------------------------------------------- | -------------------------------------------------- | ----------------------------- |
| [Vėliavos piktogramos](docs/assets/flags/README.md) | Kalbos parinkiklio naudojamos šalių vėliavėlės     | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Geriausi bendradarbiai

> OmniRoute formuoja aistringa atvirojo kodo bendruomenė. Šie asmenys įnešė išskirtinį indėlį, kuris tiesiogiai veikia projekto kokybę, stabilumą ir pasiekiamumą.** ačiū.**

### Išoriniai bendradarbiai pagal sujungtas ištraukimo užklausas

<table>
  <tr><th align="center">Reitingas</th><th align="left">Bendraautoris</th><th align="center">Sujungtas PRs</th><th align="right">~ Pakeistos linijos</th></tr>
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
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>hartmarkas</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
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

<sub>Surašymas atliktas 2026-11-16 15:55:12 UTC <code>release/v3.8.54</code> ir vėl patikrinta, ar vėlesni sujungimai 2026-11-17 00:12 UTC. Puslapių GitHub GraphQL surašyme yra 10 685 sujungti PRs: 4 399 saugyklos savininko, 249 Dependabot, 6 kiti bots/apps ir <b>6 031 išorinis PRs iš 922 skirtingų bendradarbių</b>. „Pakeistos eilutės“ yra GitHub papildymai, + ištrynimai, perskaityti 2026-11-17 kiekvienam PR, skaičiuojamam šioje lentelėje, ir apima sugeneruotus failus, užrakinimo failus, katalogus, vertimus ir dokumentaciją; tai churn, o ne autorius LOC. 46 iš 2 716 PRs šioje lentelėje praneša, GitHub skirtumas viršija 500 000 eilučių (pvz., #13399, vieno teikėjo papildymas, pateikia 2 347 pakeistus failus), o tai padidina keletą aukščiau esančių sumų. Ryšiai reitinguojami kartu.</sub>

### „GitHub“ priskirti įsipareigojimai

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Svaigsta galva</b>
      </a><br/>
      <sub>🥇 429 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco kartoninės dėžutės</b>
      </a><br/>
      <sub>🏅 222 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Janas Leonas</b>
      </a><br/>
      <sub>🏅 137 GitHub priskirti įsipareigojimai</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markusas Hartungas</b>
      </a><br/>
      <sub>🏅 117 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Krisas</b>
      </a><br/>
      <sub>🏅 70 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>ramybė</b>
      </a><br/>
      <sub>🏅 69 GitHub priskirti įsipareigojimai</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance'as Woodsonas</b>
      </a><br/>
      <sub>🏅 49 GitHub priskirti įsipareigojimai</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 GitHub priskirti įsipareigojimai</sub>
    </td>
  </tr>
</table>

<sub>Pakartotinai patikrinta 2026-11-17 00:12:50 UTC: „GitHub“ priskirti įsipareigojimai, apie kuriuos pranešė saugykla „Contributors API skirta <code>release/v3.8.54</code> numatytajai šakai. API grąžino 944 tapatybes (430 vartotojų, 2 robotai, 512 anoniminių); į šią lentelę neįtraukiamas prižiūrėtojas, robotai ir anoniminės tapatybės ir išlaikomi konkurenciniai ryšiai. Tai skiriasi nuo aukščiau pateikto sujungto PR reitingo ir toliau pateikto Git metaduomenų surašymo.</sub>

> 🙏 Šios bendradarbių funkcijos, klaidų pataisymai ir infrastruktūros patobulinimai yra a** pagrindinė dalis** kas daro OmniRoute patikimą ir turtingą funkcijų. Kiekviena ištraukimo užklausa, kiekvienas bandomasis atvejis ir kiekvienas i18n vertimo failas yra svarbūs. Atvirąjį kodą kuria tokie žmonės kaip jie.

</div>

---

<br/>

## Rėmėjai

<div align="center">

Nuoširdžiai dėkojame žmonėms, kurie finansuoja OmniRoute iš savo kišenės — kiekvienas indėlis padeda projektui išlikti nemokamam, nepriklausomam ir tobulėti.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktyvus mėnesinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktyvus mėnesinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktyvus vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktyvus vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Buvęs mėnesinis rėmėjas</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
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
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Buvęs vienkartinis rėmėjas</sub>
    </td>
  </tr>
</table>

<sub>… ir kiti, kurie nori likti privatūs 💛</sub>

<sub>Vieši GitHub Sponsors rėmėjai pakartotinai patikrinti 2026-11-17 naudojant GitHub Sponsors GraphQL API: iš viso 17 rėmėjų yra 13 viešų rėmimų (4 aktyvūs, 9 buvę). GitHub <code>isActive</code> būsena nustato pirmiau pateiktas aktyvumo žymas; buvę vieši vienkartiniai rėmėjai ir toliau minimi padėkoje, o privatūs rėmėjai lieka anonimiški. Ko-fi, Buy Me a Coffee, Liberapay, PIX ir kriptovaliutų aukos nepateikiamos, nes neturi viešo rėmėjo įrašo.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Tapkite rėmėju →</a></b> — kiekvienas euras padeda OmniRoute išlikti nemokamam ir nepriklausomam.

</div>

<br/>

<div align="center">

## 1 200+ pagalbininkų

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Audituota 2026-11-17, ties <code>release/v3.8.54</code> įrašu <code>a9539085bd</code> (13 520 įrašų, visa istorija): <b>1 317 normalizuotų žmonių Git tapatybių</b> — 943 nurodyti kaip įrašų autoriai (įskaitant prižiūrėtoją), o 374 paminėti tik aiškiose <code>Co-authored-by</code> priekabose. Surašant taikomas <code>.mailmap</code>, el. pašto adresai lyginami neatsižvelgiant į raidžių registrą, skaitiniai ir paprasti GitHub noreply adresai sujungiami tik tada, kai juose užkoduotas tas pats naudotojo vardas, pašalinamos 138 botų, agentų, paslaugų ir vietos rezervavimo tapatybės bei priekabų reikšmės, kurios nėra el. pašto adresai, o įprasti el. pašto adresai nesujungiami vien todėl, kad sutampa jų rodomi vardai. Ankstesnis skaičius (1 074 ties <code>1c7135e0fb</code>) buvo apskaičiuotas pagal istoriją, kurioje buvo tik 7 972 iš 12 041 to įrašo įrašų; pakartotinai pritaikius šį metodą visai <code>1c7135e0fb</code> istorijai gaunamas 1 235 skaičius, todėl padidėjimą nuo tada lėmė nauji pagalbininkai, o ne negriežtesnis metodas. Aukščiau pateiktas vaizdas sugeneruotas naudojant GitHub Contributors API (944 tapatybės) ir jame pavaizduota mažiau veidų nei Git surašyme.</sub>

### Kaip prisidėti

1. Sukurkite saugyklos šaką
2. Sukurkite šaką nuo **aktyvios** `release/vX.Y.Z` viršūnės (ne nuo `main`) — žr. [Šakojimo ir leidimų modelis](docs/ops/BRANCHING_MODEL.md)
3. Sukurkite savo funkcijos šaką (`git checkout -b feat/amazing-feature`)
4. Įrašykite savo pakeitimus (`git commit -m 'feat: add amazing feature'`)
5. Išsiųskite pakeitimus į šaką (`git push origin feat/amazing-feature`)
6. Atidarykite Pull Request, kurio **bazė = ta `release/vX.Y.Z` šaka**

Išsamias gaires rasite faile [CONTRIBUTING.md](CONTRIBUTING.md).

### Naujos versijos išleidimas

```bash
# Sukurkite leidimą — npm publish įvykdomas automatiškai
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Žvaigždutės

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Žvaigždučių istorijos diagrama" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Padėkos

OmniRoute remiasi milžinų pečiais. Jis prasidėjo kaip **[9router](https://github.com/decolua/9router)** šakutė ir Go projekto **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** perkėlimas į TypeScript — o toliau kiekvienas iš toliau nurodytų posistemių buvo įkvėptas atvirojo kodo projekto, kuris tai įgyvendino pirmasis. Kiekvienas jų suformavo konkrečią OmniRoute dalį. Tai mūsų padėka jiems visiems. 🙏

> ⭐ žvaigždučių skaičius patikrintas naudojant GitHub REST API 2026 m. lapkričio 16 d. — suteikite šiems projektams žvaigždutę. Skaičiai yra tikslus konkrečios datos momentinis vaizdas ir natūraliai keisis. Tą dieną GrokBridge grąžino HTTP 404; jo autorystės nurodymas išlaikytas.

### Kilmė ir šliuzas

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip jis įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Pradinis projektas, kurio pagrindu sukurta ši šakutė — čia papildytas daugiarūšėmis API ir visiškai perrašytas naudojant TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Go realizacija, įkvėpusi šį perkėlimą į JavaScript / TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>DI šliuzas, kurio viešas kainodaros duomenų rinkinys naudojamas mūsų sąnaudų sekimo sinchronizavimui, o tiekėjų normalizavimo modelis padėjo suformuoti mūsų maršrutizavimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT šaltinis pritaikytas į integruotą ChatGPT Web → Codex Responses tiltą, įskaitant naršyklės seanso, atsakymų įrėminimo, naudojimo ir internetinės paieškos adapterius.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Šablonai perkelti į srauto atkūrimą, „no-thinking“ pseudonimus, atsarginę internetinę paiešką, slankiojo lango apribojimus, žurnalų redagavimą ir sustiprintus paleidimo procesus.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer įrankio pasirinkimo, išvesties apribojimo ir įrankio patvirtinimo šablonai pritaikyti vietiniame Cursor vykdiklyje.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Naujo prisijungimo ir atnaujinimo prieigos rakto rotacijos šablonai perkelti į Codex OAuth pakartotinį autentifikavimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Su Claude Code suderinami transformavimo numatytieji nustatymai ir atsiskaitymo antraštės veikimas apibendrinti į OmniRoute konfigūracija valdomą tiltą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Jo Grok modelių susiejimai, netikras TypeError Statsig generatorius, užklausų ir įrenginio numatytieji nustatymai bei NDJSON atsakymų procesorius buvo iš esmės pritaikyti OmniRoute Grok Web vykdiklyje.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>Pagrindinis tranzityvinis grok2api-merged kodo šaltinis; jo modelio, antraščių, naudingosios apkrovos, Statsig ir procesoriaus realizacijos išsaugotos Grok Web kilmės grandinėje.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Pagrindinis MIT šaltinis, skirtas Grok naudingosios apkrovos ir įrenginio numatytiesiems nustatymams, Statsig generatoriui ir <code>result.response</code> procesoriui, perduotam per TQZHR ir grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Tranzityvinis šaltinis, kurį grok2api-merged nurodo kaip savo tarpinių serverių telkinio sluoksnio šaltinį; OmniRoute išsaugo šį kilmės grandinės paminėjimą, tačiau nepretenduoja į tarpinių serverių telkinio perkėlimą savo apribotame Grok Web vykdiklyje.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Jo slapuku autentifikuotas Grok tarpinis serveris ir <code>result.response.token</code> srautinio perdavimo šablonas įkvėpė OmniRoute Grok Web transportą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Su jo pradine Grok Web realizacija buvo konsultuojamasi dėl HTTP / naršyklės aukštesniojo lygmens projekto; jo tiesioginis HTTP kelias kildinamas iš GrokProxy, todėl nepriskiriamas joks nepriklausomas kodo perkėlimas.</td></tr>
</table>

### Kontekstas ir žetonų glaudinimas — varikliai

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip jis įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Virusiniu tapęs projektas „kam naudoti daug žetonų, jei keli žetonai atlieka darbą“ — jo urvinio žmogaus kalbos filosofija įgalina mūsų standartinį glaudinimo režimą ir daugiau nei 30 užpildančiųjų žodžių / kondensavimo taisyklių.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Didelio našumo komandų išvesties glaudinimas — įkvėpė mūsų RTK variklį, JSON filtrų DSL, neapdorotos išvesties atkūrimą ir sujungtą RTK → Caveman konvejerį.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Atkuriamas konteksto glaudinimas („SmartCrusher“) — įkvėpė mūsų <code>headroom</code> variklį ir <code>ccr</code> atkūrimo žymeklio šabloną.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Užklausų glaudinimo tyrimai („LLMLingua“ / „LLMLingua-2“) — įkvėpė mūsų asinchroninį, kodui saugų, gedimo atveju pralaidų <code>llmlingua</code> variklį.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>JS/ONNX prievadas („MobileBERT“ / „XLM-RoBERTa“), naudojamas kaip mūsų LLMLingua variklio darbinės gijos vidinė platforma.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR žetonų glaudinimas — įgalina mūsų pt-BR kalbos paketą: pleonazmų mažinimą ir užpildančiųjų žodžių šalinimą, pritaikytą Brazilijos portugalų kalbos gramatikai.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Virusiniu tapęs „tingaus vyresniojo programuotojo“ YAGNI kodo rašymo įgūdis — įkvėpė mūsų <b>less-code</b> išvesties stilių: mažiausio veikiančio pakeitimo kryptingumą, mažinantį _generuojamą_ kodą (išvesties ašies atitikmuo trumpai Caveman būdingai prozai).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Jo veiksmais grindžiamas, ADHD turintiems žmonėms pritaikytas atsakymų stilius buvo pritaikytas prie glausto OmniRoute išvesties stiliaus penkiomis kalbomis.</td></tr>
</table>

### Kompaktiški formatai, žetonų tyrimai ir kodą suprantantys įrankiai

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip jis įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Į žetonus orientuota objektų notacija — jos stulpelių, antraštės ir eilučių modelis suformavo mūsų lentelių kompaktinimo etapą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Jo kompaktiškas grafų formatas ir bendrojo profilio dizainas padėjo formuoti OmniRoute lentelių kompaktinimą ir Headroom kodeko formatą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT licencijuotas TypeScript įgyvendinimas, tiesiogiai įtrauktas į projektą ir išplėstas kaip Headroom bendrojo profilio kodekas.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite podėlis ir kiekvienos sesijos konteksto delta — įkvėpė mūsų <code>session-dedup</code> variklį.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash išvesties kompaktinimas ir MCP profiliai — įkvėpė mūsų glaudinimo atsisakymo discipliną ir MCP įrankių manifesto mažinimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Turinį atsižvelgiantis, kiekvienam failo tipui pritaikytas išvesties glaudinimas su gedimus atpažįstančiu atsisakymu — patvirtino mūsų kiekvienam tipui taikomą parinkimą ir praleidimą, kai nauda minimali.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>„Raskite vaiduokliškus žetonus“ — jo perkėlimo ir atkuriamos nuorodos šablonas padėjo formuoti mūsų CCR perkėlimo idėjas.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Sesijos grafų ir eilučių deduplikavimo tarp pokalbio etapų planas, padėjęs formuoti mūsų session-dedup dizainą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust stulpelinis JSON, turiniu adresuojamas atkūrimas ir deduplikavimas tarp pranešimų — patvirtino mūsų <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> variklių dizainą ir podėliui stabilų invariantą, kad „suspausta forma nepriklauso nuo padėties“.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP įrankių schemų ir aprašų glaudinimas — padėjo formuoti mūsų MCP įrankių manifesto kardinalumo mažinimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider stiliaus saugyklos žemėlapio reitingavimas — padėjo formuoti mūsų saugyklos žemėlapio ir informacijos gavimo reitingavimo tyrimus.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Deklaratyvus apvalkalo išvesties mažinimas per MCP — patvirtino mūsų deklaratyvų Bash išvesties kompaktinimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript kompiliatoriaus API įrankių rinkinys — įkvėpė mūsų analizatoriumi grindžiamą komentarų šalinimą, išsaugant eilučių, šablonų ir reguliariųjų reiškinių literalius.</td></tr>
</table>

### Atmintis ir RAG

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip tai įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Universali atminties sluoksnio architektūra — jos tarpinio serverio, kaip rašymo / skaitymo ribos, modelis suformavo mūsų atminties architektūrą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Būseną išlaikantys agentai su kelių lygių atmintimi — įkvėpė mūsų Context Control & Recovery (CCR) kelių lygių modelį.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>ProblemMap 16 pasikartojančių RAG / LLM trikčių taksonomija — bendras žodynas mūsų trikčių šalinimo vadove.</td></tr>
</table>

### Srauto tikrinimas, MITM ir skaidrusis tarpinis serveris

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip tai įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Kodavimo asistento ↔ LLM srauto MITM perėmimas ir analizė suformavo ankstyvuosius Traffic Inspector reikalavimus. Keturi anksčiau išvesti moduliai — SSE suliejimas, pokalbių normalizavimas, paslapčių maskavimas ir antraščių sanitarizavimas — pakeisti nepriklausomomis, švariojo kambario principu sukurtomis realizacijomis, paremtomis viešaisiais protokolų standartais. Du pagrindinio kompiuterio persiuntimo paviršiai (<code>passthrough.ts</code> ir <code>_internal/bypass.cjs</code>) lieka OmniRoute vidinėmis realizacijomis, klasifikuojamomis nepriklausomai; jie nebuvo perrašyti atliekant šį pakeitimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Skaidrus tarpinio serverio maršrutizavimas kiekvienam procesui — įkvėpė nuo strigčių apsaugotą MITM uždarymą, lizdų neveikos skirtuosius, procesų priskyrimą naudojant <code>/proc</code> ir TPROXY perėmimą.</td></tr>
</table>

### Modelių duomenys, stebimumas ir UI

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip tai įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Atvira AI modelių specifikacijų, kainodaros ir galimybių duomenų bazė — natūraliai sinchronizuojama su mūsų modelių katalogu.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Mazgais pagrįsta grafų biblioteka, teikianti mūsų realiojo laiko Compression Studio ir Combo/Routing Studio pagrindą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studio tiesioginė darbo eigos grafo vizualizacija įkvėpė mūsų Studios realiojo laiko kaskados rodinį.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Jo stebimumo modelis „trace → span → generation“ suformavo mūsų Compression Studio krioklinę diagramą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio paslaugų tinklo stebimumas — įkvėpė mūsų grandinės pertraukiklio ženklelius ir klaidų briaunų vaizdavimą Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>AI / LLM prekių ženklų logotipai, vaizduojantys teikėjų piktogramas visoje mūsų valdymo skydelyje.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Teikia MIT licencijuotas SVG vėliavėles, naudojamas README kalbos parinkiklyje.</td></tr>
</table>

### Saugumas

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip tai įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Kruopščiai atrinktas saugių numatytųjų reikšmių bibliotekų sąrašas, kuriuo grindžiami mūsų saugumo pasirinkimai (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Papildomi įrankiai

<table>
  <tr><th align="left">Projektas</th><th align="center">⭐</th><th align="left">Kaip tai įkvėpė OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Įkvėpė užklausų deduplikavimą, avarinį nulinės kainos atsarginį mechanizmą, prijungiamas Auto-Combo strategijas ir daugiakalbę intencijų klasifikaciją.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Jo nuo paskyros priklausantis modelių peržymėjimas, vykdomųjų failų kelių tikrinimas ir plano žymos elgsena suformavo OmniRoute Antigravity vykdymo aplinką.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Jo kompaktiškas kvotos atkūrimo atgalinio skaičiavimo formatas įkvėpė atitinkamą teikėjo limito rodinį OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Jo ACP integracijos įkvėpė automatinį OmniRoute įdiegtų CLI agentų aptikimą.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Nustatė Grok Build kvotos paviršių; vėliau OmniRoute nepriklausomai patikrino ir pataisė realų perdavimo formatą.</td></tr>
</table>

## Licencija

MIT licencija – daugiau informacijos rasite [LICENSE](LICENSE).

---

<div align="center">

**[⬆ Atgal į viršų](#omniroute--the-free-ai-gateway)** · Sukurta naudojant ❤️ atvirojo kodo AI bendruomenei.

<sub>Sukūrė <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · Mazgas ≥ 22.22.2 · MIT licencija <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

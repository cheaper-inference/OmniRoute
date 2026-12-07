# README (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Az ingyenes AI átjáró

**~ 11.8B\* ingyenes token havonta. 431 szolgáltató, 74 ingyenes hozzáféréssel. 300 különálló ingyenes modell. Egy OpenAI-kompatibilis végpont.**

OmniRoute több tucat AI szolgáltató ingyenes szintjeit egyetlen `/v1` API mögé helyezi, a fizetős kulcsokkal és bármely egyéni OpenAI-kompatibilis végponttal együtt. Minden kéréshez kiválaszt egy útvonalat, és a következő szolgáltatóhoz lép, amikor az eléri a korlátot. Nyomon követi az összes kvótát, így tudja, mi van még hátra, az azonnali tömörítés pedig tovább tart minden kvótát. A kulcsok titkosítva vannak a gépen. Mindez ingyenes és nyílt forráskódú.

[![npm verzió](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Legújabb kiadás](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Stars](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Licenc: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · az ingyenes katalógus ma 343 katalógussort tartalmaz ingyenes hozzáféréssel és 33 készletet közzétett kvótával

<sub>\* A katalógus minden sorának összege, a befejezett ajánlatokkal együtt, ahogy az ingyenes katalógusok számítanak. Minden megosztott kvótát egyszer számolva ma szolgáltatónként egy fiók eléri a havi 134 millió ~. [Hogyan számoljuk →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Készítette: [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11.8B\* ingyenes tokenek / hónap a harmadik féltől származó ingyenes szinteken keresztül

</div>

> **Itt minden ingyenes. Nincs fizetőfal.**<br/> ★ [Tetszik? Sztár minket a GitHub](https://github.com/cheaper-inference/OmniRoute)

Más katalógusok US 19 dollártól évi US 49 dollárig számolnak az élő adatokhoz való élethosszig tartó hozzáférésért. Itt minden ingyenes. <sub> Az árak 2026-11-18-án ellenőrizve.</sub>

> **Hozd el a saját szolgáltatói fiókodat.** Ezek harmadik féltől származó ingyenes szintek, nem a OmniRoute jelképes támogatása. Regisztráljon, szerezzen be hitelesítő adatokat, ahol a szolgáltató kéri őket, és csatlakoztassa a használhatókat. Minden szolgáltató meghatározza a saját korlátait, elérhetőségét és feltételeit.
>
> A szabad szintek kézzel történő egymásra halmozása több tucat SDKs, több tucat sebességkorlátot jelent, és nincs egyértelmű elképzelése arról, hogy mi maradt. OmniRoute 343 katalógussort tart meg szabad hozzáféréssel, és 33, közzétett kvótával rendelkező készletből számítja ki a valós adatokat, minden megosztott készletet egyszer számítanak. Azok a kvóták, amelyek csak egy regionális identitás-ellenőrzés után nyílnak meg (ma, ModelScope), külön jelennek meg, +~ 12 millióval a regionális személyazonosság-ellenőrzés mögött, és soha nem adják hozzá a valós számhoz. Ami megmaradt, az megjelenik a műszerfalon (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* A katalógus minden sorának összege, a befejezett ajánlatokkal együtt, ahogy az ingyenes katalógusok számítanak. Minden megosztott kvótát egyszer számolva ma szolgáltatónként egy fiók eléri a havi 134 millió ~. [Hogyan számoljuk →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Animált összefoglaló az élő `/dashboard/free-tiers` oldalról. Hogyan történik az egyes számok számolása:** [docs/reference/FREE_TIERS.md#hogyan-számolunk](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> <sub> katalógus legutóbbi ellenőrzése: 2026-12-07. A figurák mindkét irányban mozognak. A szolgáltató befejez egy ingyenes szintet, és a valós szám csökken. Leszáll egy új, és felmászik. Azt publikáljuk, amit a katalógus kiszámol, soha nem kerekített legjobb esetet.</sub>

<br/>

<div align="center">

### Csatlakozz a közösséghez

**👋 Kövesse a karbantartót — először szerezzen be új szolgáltatókat, kiadásokat és tippeket:**

[![Kövesd Diegot a LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Kövesd @diegosouzapw-t a GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Webhely](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Kérdések, szolgáltatói tippek, útiterv és támogatás → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Hivatalos csatorna](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [portál](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Csillagok](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Star History Rank](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub rank](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Nyílt forráskódú LLM átjárók](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## A Gateway folyamatosan bővül

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="Az OmniRoute kiadási ütemterve. Előkészítési időszak: v3.8.50–v3.8.53 (regisztráció, felbontás, headless mód) és v3.8.54 (kiadási infrastruktúra, utolsó előkészítő kiadás). Az érvényesítési időszakban csak javítások, dokumentáció, fordítások és szolgáltatói frissítések: v3.8.55 jellemzőtesztek és határok, v3.8.56 canary és teljesítmény-alapérték, v3.8.57 biztonsági és megfelelőségi ellenőrzés, v3.8.58 a 3.9.0 kiadásának próbaüzeme, v3.8.59 végső befagyasztás és GO/NO-GO. Ezután v3.9.0 LTS: a stabil/v3 ág, miközben a v4 a develop ágon nyílik meg. Nincs v3.8.60."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>szolgáltató</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>egyedi csevegési modellazonosító</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>ingyenes ajánlattal megjelölt szolgáltató</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>nyilvános útválasztási stratégia</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>A csevegési értékek mérése a v3.8.55 verzióban történt (2026. december 5.): 1,614 azonosító 3,335 szolgáltató/modell páron keresztül. Az ingyenes ajánlat címkéje az alábbi katalógus-auditot követi.</sub></td>
  </tr>
</table>

A v3.8.55–v3.8.59 verziók szolgáltató- és modellösszesítéseit az egyes kiadások létrehozásakor mérjük. Nincsenek célértékek.

<p align="center"><b><a href="ROADMAP.md">Ütemterv</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Kiadási stratégia</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO ellenőrzőlista</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS támogatási időszak</a></p>

<br/>

## Elérhető

<div align="center">

[![npm-verzió](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![npm-letöltések havonta](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Legújabb kiadás](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker-letöltések](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Kiadási eszközök letöltései](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Licenc: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

A README minden szakasza aszerint csoportosítva, hogy mit szeretnél elvégezni.

| Cél                           | Szakaszok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kezdés**                    | [Telepítés, csatlakozás, első kérés](#install-connect-a-provider-then-route-through-one-endpoint) · [Gyors kezdés](#quick-start) · [További telepítési módok](#more-install-methods--docker-source-pnpm-arch) · [Ingyenes tokenszám](#free-tokens) · [Nyelvek](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Megértés**                  | [Az ígéret](#the-promise) · [Miért az OmniRoute?](#why-omniroute) · [Mi különbözteti meg az OmniRoute-ot?](#what-sets-omniroute-apart) · [A gateway folyamatosan fejlődik](#the-gateway-keeps-growing) · [Újdonságok](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Útválasztás**               | [Kombinációk](#combos-the-flagship) · [Nulla konfiguráció, csak használd az `auto` értéket](#zero-config-just-use-auto) · [22 útválasztási stratégia](#routing-strategies) · [Beépített hibatűrés](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Szolgáltatók és eszközök**  | [AI-szolgáltatók](#ai-providers) · [Minden jelentős laboratórium](#every-major-lab--through-one-endpoint) · [Minden nap vagy hónap ingyenesen](#free-every-day-or-month) · [Próbaidőszakok és regisztrációs jóváírások](#trial-and-signup-credits) · [Kompatibilis CLI-k és kódolási ügynökök](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Futtatás**                  | [Hol fut az OmniRoute](#where-omniroute-runs) · [OmniCopilot a VS Code-hoz](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray macOS-hez](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privát és helyi elsődlegességű](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **CLI és protokollok**        | [Teljes CLI, MCP és A2A](#full-cli-mcp-and-a2a) · [A CLI](#a-real-cli-not-just-start) · [Távoli mód](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Ügynök csatlakoztatása](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Tokenek megtakarítása**     | [A tömörítés áttekintése](#save-1595-tokens--automatically) · [Működés](#how-it-works--pipeline-architecture--savings-math) · [A 13 motorból álló verem](#engine-stack) · [Kimeneti stílusok és kérésenkénti vezérlés](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Megtekintés**               | [Az OmniRoute működés közben](#omniroute-in-action) · [Videós útmutatók](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Referencia**                | [Technológiai verem](#tech-stack) · [Dokumentáció](#documentation) · [Új felhasználók](#if-you-are-new-to-omniroute) · [Üzemeltetők](#if-you-are-deploying-or-operating-a-server) · [Útválasztási dokumentáció](#if-you-want-to-control-how-requests-are-routed) · [Kiadások és kvóta](#if-you-want-to-track-spend-and-quota) · [Szolgáltatói útmutatók](#if-you-are-connecting-a-specific-provider) · [Tokenek és kontextus](#if-you-want-to-save-tokens-or-add-context) · [Kódolási eszközök és CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Bővítmények és forgalom](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Felsőbb szintű proxyk](#if-you-route-upstream-traffic-through-proxies) · [Biztonsági felülvizsgálat](#if-you-are-reviewing-security) · [Kód](#if-you-want-to-understand-the-code) · [Közreműködés](#if-you-want-to-contribute) · [Eszközjegyzetek](#if-you-are-looking-for-asset-notes) |
| **Közösség**                  | [Közösség és segítség](#community--help) · [Csatlakozás a közösséghez](#join-the-community) · [Legfontosabb közreműködők](#top-contributors) · [Egyesített pull requestek szerint](#external-contributors-by-merged-pull-requests) · [GitHub által hozzárendelt commitok szerint](#github-attributed-commits) · [Minden közreműködő](#1200-contributors) · [Hogyan járulhat hozzá](#how-to-contribute) · [Új verzió kiadása](#releasing-a-new-version) · [Csillagok](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Támogatás és közreműködők** | [OmniRoute támogatása](#support-omniroute) · [Szponzorok](#sponsors) · [Nyílt forráskódú barátaink](#supported-by-our-open-source-friends) · [Licenc](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Köszönetnyilvánítás**       | [Áttekintés](#acknowledgments) · [Származás és átjáró](#lineage--gateway) · [Tömörítési motorok](#context--token-compression--engines) · [Tömörített formátumok és kódérzékeny eszközök](#compact-formats-token-research--code-aware-tooling) · [Memória és RAG](#memory--rag) · [Forgalomvizsgálat és MITM](#traffic-inspection-mitm--transparent-proxy) · [Modelladatok, megfigyelhetőség és felhasználói felület](#model-data-observability--ui) · [Biztonság](#security) · [Kiegészítő eszközök](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

<a id="languages"></a>

<div align="center">
  <b>🌐 67 nyelven</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Angol (en)" title="Angol (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Português — Brasil (pt-BR)" title="Português — Brasil (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Português (pt)" title="Português (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Español (es)" title="Español (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Français (fr)" title="Français (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italiano (it)" title="Italiano (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Deutsch (de)" title="Deutsch (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Nederlands (nl)" title="Nederlands (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Русский (ru)" title="Русский (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Українська (uk-UA)" title="Українська (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Polski (pl)" title="Polski (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Čeština (cs)" title="Čeština (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Slovenčina (sk)" title="Slovenčina (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Română (ro)" title="Română (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Magyar (hu)" title="Magyar (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Български (bg)" title="Български (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Dansk (da)" title="Dansk (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Suomi (fi)" title="Suomi (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norsk (no)" title="Norsk (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Svenska (sv)" title="Svenska (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="中文 — 简体 (zh-CN)" title="中文 — 简体 (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="中文 — 繁體 (zh-TW)" title="中文 — 繁體 (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="日本語 (ja)" title="日本語 (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="한국어 (ko)" title="한국어 (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="ไทย (th)" title="ไทย (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Tiếng Việt (vi)" title="Tiếng Việt (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Bahasa Indonesia (id)" title="Bahasa Indonesia (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Bahasa Melayu (ms)" title="Bahasa Melayu (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="हिन्दी (hi)" title="हिन्दी (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="ગુજરાતી (gu)" title="ગુજરાતી (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="मराठी (mr)" title="मराठी (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="தமிழ் (ta)" title="தமிழ் (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="తెలుగు (te)" title="తెలుగు (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="বাংলা (bn)" title="বাংলা (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="اردو (ur)" title="اردو (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="فارسی (fa)" title="فارسی (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="العربية (ar)" title="العربية (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="עברית (he)" title="עברית (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Türkçe (tr)" title="Türkçe (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azərbaycan (az)" title="Azərbaycan (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Kiswahili (sw)" title="Kiswahili (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Ελληνικά (el)" title="Ελληνικά (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Hrvatski (hr)" title="Hrvatski (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Српски (sr)" title="Српски (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Lietuvių (lt)" title="Lietuvių (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Eesti (et)" title="Eesti (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Latviešu (lv)" title="Latviešu (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Slovenščina (sl)" title="Slovenščina (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Malti (mt)" title="Malti (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Gaeilge (ga)" title="Gaeilge (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="ಕನ್ನಡ (kn)" title="ಕನ್ನಡ (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="മലയാളം (ml)" title="മലയാളം (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="ଓଡ଼ିଆ (or)" title="ଓଡ଼ିଆ (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="ਪੰਜਾਬੀ (pa)" title="ਪੰਜਾਬੀ (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="नेपाली (ne)" title="नेपाली (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="සිංහල (si)" title="සිංහල (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="မြန်မာ (my)" title="မြန်မာ (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="ខ្មែរ (km)" title="ខ្មែរ (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Yorùbá (yo)" title="Yorùbá (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="አማርኛ (am)" title="አማርኛ (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Oʻzbekcha (uz)" title="Oʻzbekcha (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="ქართული (ka)" title="ქართული (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Հայերեն (hy)" title="Հայերեն (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosanski (bs)" title="Bosanski (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Telepítse, csatlakoztasson egy szolgáltatót, majd irányítson át egy végponton

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` megfelelő útvonalra van szüksége. Egy új telepítésnek nem lehetnek jogosult kulcs nélküli célpontjai, és a kulcs nélküli szolgáltató elutasíthatja a harmadik féltől származó ügyfeleket. `tos: avoid` jelű szolgáltatók, beleértve Kiro, alapértelmezés szerint ki vannak zárva az automatikus útválasztásból; fiók összekapcsolása nem írja felül ezt a beállítást. A szolgáltató kiválasztása előtt tekintse meg a [Free Tiers Guide-ot](docs/getting-started/FREE-TIERS-GUIDE.md).</sub>

<sub>Gyorsindítási szkriptek másolása-beillesztése a következőhöz:** Python, Node.js, PHP és cURL** : [`examples/quickstart/`](examples/quickstart/). Lépésről lépésre haladó verzió: [Gyorsindítás](#quick-start).</sub>

<br/>

<br/>

# Az ígéret

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Miért OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Nyílt forráskódú barátaink támogatásával

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — nyílt határvonalbeli intelligencia · 2.8T paraméter · 1M tokenes kontextus"/>
  </a>
</p>

> **Szeretnél csatlakozni nyílt forráskódú barátként?** Ezek a vállalatok támogatják a nyílt forráskódot, és segítenek életben tartani az OmniRoute fejlesztését — mi pedig nyilvánosan beszámolunk arról, hogy minden általuk biztosított token mire megy el. Vedd fel velünk a kapcsolatot: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="public/providers/kimi-logomark-dark.svg">
          <img src="public/providers/kimi-logomark-light.svg" width="64" alt="Kimi (Moonshot AI)"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Alapító nyílt forráskódú barát"/>
    </td>
    <td>
      Köszönjük <b>a Kimi (Moonshot AI)</b> támogatását, amely alapító nyílt forráskódú barátként segíti ezt a projektet! A Kimi az a mesterségesintelligencia-labor, amely a nyílt súlyú K2 és K3 modellcsaládok mögött áll — a <b>Kimi K3</b> 1M tokenes kontextusablakot, natív képfeldolgozást és élvonalbeli kódolási képességeket kínál a zárt modellek árának töredékéért, valamint azonnal használható a Claude Code, a Codex és az OmniRoute által kiszolgált összes kódolási eszközzel.
      <br/><br/>
      <b>Mire használjuk a Kimi támogatását:</b> A Kimi API-jóváírásai az OmniRoute mesterséges intelligenciával ellenőrzött kiadási folyamatát működtetik — ez a <i>Kimi K3 által támogatott összevonás-ellenőrzés</i> szakasz minden pull requestet átnéz a kiadás előtt —, valamint a mindennapi funkciófejlesztést. Az első osztályú Kimi-támogatás mindkét csatornán elérhető: a közvetlen <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) és a <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code kódolási csomag</a> (OAuth és API-kulcs) révén. Az OmniRoute emellett az első brazil nyílt forráskódú projekt a Kimi támogatási programjában. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Szerezz Kimi API-kulcsot 15% extra jóváírással →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Nyílt forráskódú barát"/>
    </td>
    <td>
      Köszönjük <b>a Cheaper Inference</b> támogatását, amely az OmniRoute nyílt forráskódú barátjaként segíti ezt a projektet! A Cheaper Inference költség szerint rangsorolt átjáró, amely 42 élvonalbeli modellt értékesít tovább — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok és MiniMax — egyetlen OpenAI-kompatibilis végponton keresztül, és minden kérést a legolcsóbb jogosult szolgáltatóhoz irányít, miközben soha nem számít fel a modell készítője által meghatározott listaárnál többet.
      <br/><br/>
      <b>Első osztályú támogatás az OmniRoute-ban:</b> Chat Completions, a natív <code>/v1/responses</code> végpont, képfeldolgozás, eszközhívás és 3 képgeneráló modell (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, amelyek a <code>cheaperinference/&lt;model&gt;</code> címen érhetők el). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Szerezz API-kulcsot →</b></a>
    </td>
  </tr>
</table>

<sub>A <code>aff=omniroute</code> címkével ellátott hivatkozások partnerhivatkozások. Számodra többletköltség nélkül támogatják a projektet.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Partneri promóció</b> — ingyenes regisztrációs kuponok olyan szolgáltatóktól, amelyek nem szponzoraink (kattints a kibontáshoz)</sub></summary>

<sub><i>Ez a szakasz kizárólag ajánlói-/kuponkódokhoz készült. A szponzorált partnerségek fent, a <b>🤝 Nyílt forráskódú barátaink támogatásával</b> szakaszban találhatók. Az OmniRoute-nak nincs szponzori vagy partnerségi kapcsolata az itt felsorolt szolgáltatókkal — ezek nyilvános kuponok, amelyeket bárki használhat.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Ajánlói hivatkozás (hivatalos webhely: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>napi $25 bejelentkezési jóváírás</b>, a meghívókóddal regisztrálók pedig további $50 értékű jóváírást kapnak (ellenőrizve: 2026-11-28; ingyenes szerver, nagyobb késleltetésre lehet számítani — teszteléshez megfelelő, éles használatra nem). Első osztályú támogatás az OmniRoute-ban a <b>v3.8.50</b> verzió óta: Chat Completions, az Anthropic-kompatibilis vezetékes formátum és az OpenAI-kompatibilis útvonal. Nyilvános modelllistáján jelenleg a <code>gpt-6.1-sol</code> és a <code>gpt-5.6-sol</code> szerepel. <b><a href="https://agentrouter.org/register?aff=70LM">Regisztrálj →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Partnerhivatkozás — az OmniRoute-nak nincs szponzori vagy partnerségi kapcsolata ezzel a szolgáltatóval.</i></sub>
    </td>
  </tr>
</table>

<sub>Ismersz másik szolgáltatót bőkezű ingyenes regisztrációs kuponnal, amely az OmniRoute felhasználóinak kedvez? Nyiss egy issue-t, és hozzáadjuk.</sub>

</details>

<br/>

## Kombók: a zászlóshajó

1. **Kezdje az `auto` értékkel.** Állítsa be a modellt az OpenAI-kompatibilis kliensében. Az OmniRoute a csatlakoztatott szolgáltatókból virtuális kombót épít, és valós időben rangsorolja a jelölteket.
2. **A nagyobb szabályozhatóság érdekében mentsen el egy kombót.** Válasszon nevet, célpontlistát és stratégiát, majd modellként ezt a nevet használja. A stratégia határozza meg, melyik célpont legyen az első, és milyen sorrendben próbálja a többit.

A kombó automatikusan irányítja a kéréseket a modellek között. Kvótakimerülés, szolgáltatói hiba vagy modellzárolás esetén a következő jogosult, működőképes célponttal próbálkozik.

### Nullakonfiguráció: egyszerűen használja az `auto` értéket

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

A változatokkal finomhangolhatók a súlyok. Az utolsó ismert jó útválasztás az utolsó sikeres szolgáltatónál marad, amíg az meg nem hibásodik, ezután újrarangsorol. Az `auto/fast` és az `auto/cheap` preferenciákat fejez ki, de nem garantálja a leggyorsabb vagy legolcsóbb modellt.

| Model ID            | Viselkedés                                                                                                                                                                                                                                                                                                                                               |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Kiegyensúlyozott alapértelmezett súlyozás.                                                                                                                                                                                                                                                                                                               |
| `auto/fast`         | Az alacsony késleltetést és a szolgáltató állapotát részesíti előnyben.                                                                                                                                                                                                                                                                                  |
| `auto/cheap`        | Az alacsonyabb katalógusárakat részesíti előnyben.                                                                                                                                                                                                                                                                                                       |
| `auto/coding`       | A kódgenerálás minőségét előtérbe helyező súlyozás.                                                                                                                                                                                                                                                                                                      |
| `auto/smart`        | A minőséget előtérbe helyező súlyozás 10%-os felfedezéssel (alapértelmezés szerint 5%).                                                                                                                                                                                                                                                                  |
| `auto/lkgp`         | Kifejezett utolsó ismert jó útválasztás, az `auto` értékkel azonos súlyokkal.                                                                                                                                                                                                                                                                            |
| `auto/subscription` | Csak élőben ellenőrzött csomagkvótát használ. HTTP 503-at ad vissza, ha egyik sem érhető el, és elkerüli a számlázott tartalékot.                                                                                                                                                                                                                        |
| `auto/thrifty`      | Csomag → kulcs nélküli → ingyenes → olcsó → prémium. Elérheti a számlázott modelleket, és visszatér a csomaghoz, amikor a kvóta és a várakozási idő ezt lehetővé teszi.                                                                                                                                                                                  |
| `auto/offline`      | A kvóta- és sebességkorlátozási tartalékot részesíti előnyben. A kérések továbbra is az Ön szolgáltatóihoz kerülnek.                                                                                                                                                                                                                                     |
| `auto/chaos`        | Szolgáltatónként egy modell párhuzamosan, alapértelmezés szerint legfeljebb öt, konfigurálás esetén legfeljebb tíz modell. Modellenként egy upstream-hívás. A legmagasabb rangú választ adja vissza, vagy a panel utolsó sikeres válaszát, ha a legmagasabb rangú modell hibázik. A válaszok bíróval történő összegzéséhez használja a `fusion` értéket. |

A kategória- és az opcionális szintre vonatkozó példák közé tartozik az `auto/coding:fast`, az `auto/coding:free`, az `auto/reasoning:pro` és az `auto/vision`. Ha egyetlen csatlakoztatott jelölt sem felel meg, a kérés HTTP 503-at ad vissza, és a készlet szűk marad. [Auto-kombó útmutató](./docs/routing/AUTO-COMBO.md) · [Előfizetés-első útválasztás](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Vagy építse fel sajátját: 22 útválasztási stratégia

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

A CLI a 22 stratégia közül 15-öt fogad el. Az irányítópult és a kombók API-ja mind a 22-t elfogadja.

| Stratégia           | Viselkedés                                                                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | A jelölteket menet közben rangsorolja a 16 tényezős Auto-Combo pontozóval.                                                                                                                                                                                           |
| `cache-optimized`   | Előnyben részesíti azt a fiókot, amely várhatóan gyorsítótárban tartja a prompt előtagját.                                                                                                                                                                           |
| `context-optimized` | Először a legnagyobb ismert kontextusablakkal próbálkozik.                                                                                                                                                                                                           |
| `context-relay`     | Megőrzi a sorrendet, és fiókváltáskor elküldi a beszélgetés összefoglalóját.                                                                                                                                                                                         |
| `cost-optimized`    | A katalógus szerinti bemeneti tokenár alapján rendez, az ismeretlen értékeket a végére sorolva. A végső kérés költsége eltérhet.                                                                                                                                     |
| `expiry-first`      | A várhatóan lejáró kvótát használja fel: először a visszaállításig hátralévő óránkénti legnagyobb maradékot.                                                                                                                                                         |
| `fill-first`        | Az első elérhető célon marad, amíg az ki nem merül vagy hibát nem jelez, majd továbblép.                                                                                                                                                                             |
| `fusion`            | Párhuzamosan lekérdez egy panelt, majd egy bíróval egyetlen választ állíttat össze.                                                                                                                                                                                  |
| `headroom`          | Az 5 órás és a heti időablakokban a legtöbb szabad kapacitással rendelkező célt választja.                                                                                                                                                                           |
| `jev`               | A TypeSafe Jev dönti el, hogy a rangsorolt listád mely bejegyzései fussanak. Kapcsold be a `COMBO_JEV_STRATEGY_ENABLED` változót, hogy kérésenként egy kivonatot küldjön, és fizetős TypeSafe-hívásokat használjon. Kikapcsolt állapotban a te sorrended érvényesül. |
| `least-used`        | A célpontot választja, amelyhez ebben a combóban a legkevesebb rögzített kérés tartozik.                                                                                                                                                                             |
| `lkgp`              | Először az utolsó sikeres szolgáltatóval próbálkozik, ellenkező esetben megtartja a sorrendedet.                                                                                                                                                                     |
| `p2c`               | Két célpontot választ ki, majd sikerességi arány és késleltetés alapján dönt.                                                                                                                                                                                        |
| `pipeline`          | Az egyes lépések kimenetét sorban a következő célpont bemeneteként adja át, és csak a végső választ adja vissza.                                                                                                                                                     |
| `priority`          | A célpontokat a te sorrendedben próbálja. A munkamenethez való kötődés megőrzi ezt.                                                                                                                                                                                  |
| `quota-weighted`    | Kihagyja a kimerült fiókokat, és a fennmaradó kvóta, valamint a folyamatban lévő terhelés alapján választ.                                                                                                                                                           |
| `random`            | Minden kérésnél megkeveri a sorrendet. Ugyanaz az első célpont ismételten is kiválasztódhat.                                                                                                                                                                         |
| `reset-aware`       | A munkamenet- és heti időablakok fennmaradó kvótája, valamint a visszaállításig hátralévő idő alapján pontoz.                                                                                                                                                        |
| `reset-window`      | Azt a fiókot próbálja, amelynek kvótaablaka a leghamarabb áll vissza.                                                                                                                                                                                                |
| `round-robin`       | Körkörösen halad a sorrendben, alapértelmezés szerint célpontonként három sikeres kéréssel.                                                                                                                                                                          |
| `strict-random`     | Megkevert pakliból oszt, így minden célpont egyszer elsőként kerül sorra, mielőtt az ismétlődések megkezdődnének.                                                                                                                                                    |
| `weighted`          | Súlyozás alapján választja ki az első célpontot, a többit pedig tartalékként kezeli. A megoszlás statisztikai jellegű. Szigorú körforgáshoz használd a `round-robin` stratégiát.                                                                                     |

A kvótastratégiák élő adatokat használnak, ha a szolgáltatók biztosítanak ilyeneket, beleértve az 5 órás és a heti előfizetési időablakokat is. A `fusion` és a `pipeline` kérésenként több upstream-hívást indít.

A 16 tényezős pontozó a következőket használja: kvóta, állapot, költség, késleltetés, feladatilleszkedés, stabilitás, szintprioritás, szintaffinitás, specifitási egyezés, kontextusaffinitás, gyorsítótár-affinitás, munkamenet-elérhetőség, visszaállítási ablakhoz való affinitás, kapcsolatsűrűség, minőség és megbízhatóság. A súlyok profilonként eltérnek. A gyorsítótár-affinitás, a visszaállítási ablakhoz való affinitás és a megbízhatóság alapértelmezés szerint nulla súlyú. [Pontozási tényezők](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Animált rács, amely bemutatja, hogyan választja ki, rendezi vagy láncolja össze a 22 nyilvános OmniRoute combó útválasztási stratégia a célpontokat."/>

Mentett kombinációban, ahol `strategy: "auto"` van beállítva, a `config.routerStrategy` választja ki a `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` vagy `decision` stratégiát. [Automatikus útválasztási stratégiák](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Nyolc automatikus útválasztási stratégia példapreferenciákkal és csoportosított aliasokkal. A nadir és a decision a rules stratégiára áll vissza, ha a döntéshozóik nem érhetők el."/>

### A rugalmasság beépített: 3 független réteg

A hibák három hatókörben vannak kezelve, így egy hibás modell nem állítja le a fiókját, és egy hibás fiók sem állítja le a szolgáltatóját.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="Az OmniRoute rugalmassága: 3 független, öngyógyító réteg, a megfelelő réteg a megfelelő hibához. 1. réteg, szolgáltatói áramkörmegszakító (a teljes szolgáltató): csak 408/500/502/503/504 esetén lép működésbe, OAuth-szolgáltatóknál 8, API-kulcsos szolgáltatóknál 12 hiba után nyílik ki, 60 vagy 30 másodperc elteltével HALF-OPEN állapotba vált egy próbához, és lusta helyreállítást végez; OPEN állapotban a kombináció a következő szolgáltatóra irányítja át a kérést. 2. réteg, kapcsolati várakoztatás (egy kulcs vagy fiók): az alapérték OAuth esetén 5, API-kulcs esetén 3 másodperc, exponenciális visszalépéssel és a lavinaszerű terhelést megakadályozó védelemmel, a siker törli a hibaállapotot; egy várakozó kulcs kihagyásra kerül, miközben a testvérkulcsok továbbra is kiszolgálnak. 3. réteg, modelltiltás (egy modell): modellenkénti 429, 404 vagy hozzáférés-megtagadás esetén csak az adott modellt tiltja le, magát a kapcsolatot soha. A terminális állapotok (letiltva, lejárt, elfogyott keret) a kezelő beavatkozására várnak; ezek nem várakoztatási időszakok."/>

#### Ha egy teljes szolgáltató nem érhető el

A **szolgáltatói áramkörmegszakító** 8 (OAuth) vagy 12 (API-kulcs) hiba után nyílik ki, ha az állapotkód 408, 500, 502, 503 vagy 504. A kombinációk kihagyják a szolgáltatót, amíg az nyitva van. 60 vagy 30 másodperc elteltével egy próbálkozási kérés dönti el, hogy bezárható-e.

#### Ha egy kulcs vagy fiók sebességkorlátozás alá kerül

A **kapcsolati várakoztatás** csak az adott kapcsolatot ülteti a kispadra, 5 másodpercről (OAuth) vagy 3 másodpercről (API-kulcs) induló exponenciális visszalépéssel. Ugyanazon szolgáltató többi kulcsa továbbra is kiszolgál.

#### Ha egy modell elutasításra kerül

A **modelltiltás** csak az adott modellt blokkolja az adott kapcsolaton, modellenkénti 429, 404 vagy hozzáférés-megtagadás után. Ugyanazon kapcsolat többi modellje továbbra is kiszolgál.

A letiltott, lejárt és felhasználható keret nélküli kapcsolatok terminális állapotok, nem várakoztatási időszakok: arra várnak, hogy kijavítsa őket.

<sub>[Auto-Combo motor](docs/routing/AUTO-COMBO.md) · [Rugalmassági útmutató](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Mi különbözteti meg OmniRoute

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Teljes módszertan &amp; funkciónkénti részlet vs 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Az OmniRoute támogatása

Az OmniRoute MIT-licencű, fejlesztése nyíltan zajlik. Ha időt vagy pénzt takarít meg neked, az alábbi módokon segíthetsz megőrizni a függetlenségét. A támogatás soha nem befolyásolja az útválasztást: láthatóságot vásárol, nem jobb helyezést.

<table>
  <tr><th align="left">Módszer</th><th align="left">Mire a legjobb</th><th align="left">Hivatkozás</th></tr>
  <tr><td nowrap><b>Csillagozd a repót</b></td><td>Ingyenes, és növeli a láthatóságot</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Az OmniRoute csillagozása</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Egyszeri vagy havi támogatás. Személyes fiókokból indított támogatásoknál nincs platformdíj</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Gyors, egyszeri támogatás, a támogatónak nem kell regisztrálnia</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Kis összegű, kötetlen gesztus</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Ismétlődő támogatás, nonprofit szervezet működteti</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>vállalatok, számlák</sub></td><td>Hamarosan megnyílik: a kollektíva a pénzügyi gazda jóváhagyására vár, és egyelőre nem fogad el hozzájárulásokat</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brazília)</td><td>Azonnali, díjmentes</td><td>Az alábbi kulcs és QR-kód</td></tr>
  <tr><td nowrap><b>Kriptovaluta</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero hamarosan)</td><td>Az alábbi címek</td></tr>
</table>

### Támogatás vállalatként

A vállalatok ma is támogathatják a projektet GitHub-szervezeti fiókból a GitHub Sponsors szolgáltatáson keresztül, amely számlázást kínál a szervezetek számára. Az [Open Collective oldala](https://opencollective.com/omniroute) a számlát és nyilvános elszámolást igénylő vállalatok számára készült, de csak akkor nyílik meg, ha egy pénzügyi gazda jóváhagyja. Az adózási elbírálás az adott pénzügyi gazdától és az országodtól függ. Az OmniRoute nem ígéri, hogy a hozzájárulás adóból levonható.

### PIX (Brazília)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QR-kódja"/>

Kulcs (véletlenszerű): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix másolás-beillesztés:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Kriptovaluta

<table>
  <tr><th align="left">Érme</th><th align="left">Hálózat</th><th align="left"><img width="2000" height="0" alt=""> Cím</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>A cím hamarosan elérhető</td></tr>
</table>

> [!IMPORTANT]
> Minden érmét csak a feltüntetett hálózaton küldj. A nem megfelelő hálózaton végrehajtott átutalás a pénz elvesztéséhez vezethet.

Hibát találtál, vagy visszajelzésed van? Nyiss egy [Discussion-t](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Fejlesztői megjegyzések:</strong> A projekt fejlesztői kényelem céljából létrehozhat egy helyi <code>.env</code> fájlt az npm install/postinstall során. Ezt a fájlt szándékosan figyelmen kívül hagyja a <code>.gitignore</code>, és soha nem szabad véglegesíteni. Ha véletlenül véglegesítetted, cseréld le a nyilvánosságra került titkokat, és távolítsd el a fájlt az előzményekből. A helyi környezeti fájlok és titkok kezelésével kapcsolatos útmutatásért lásd a <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> oldalt.</p>

## OmniRoute Radar

A Radar az alábbi ingyenes csomagkatalógus élő, aláírt másolata, és mindenki számára ingyenes. Nincs fizetőfal és nincs várakozási idő. Használata önkéntes, és csak GET-kéréseket támogat. Az OmniRoute kliens semmit sem küld a Radarnak: sem promptokat, sem forgalmi adatokat, sem szolgáltatói konfigurációt, sem használati telemetriát.

A fenti számok a kiadáshoz mellékelt katalógusból származnak. A Radar a kiadások között újabb adatokat is megjeleníthet. Minden héten új ingyenes ajánlatok és promóciók jelennek meg. Kövesd, ahogy a valós szám növekszik a Radaron.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Újdonságok

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Legújabb kiadás. [Kiadási megjegyzések](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Fiókútválasztás.** Az Auto kombinációs fiókokat jelöld Preferált, Normál, Tartalék vagy Kizárt állapotúként. Engedélyezd az átállást egy testvérfiókra, ha a preferált fiók lassan válaszol. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Új kombinációs stratégiák.** Az `expiry-first` a hamarosan lejáró kvótát részesíti előnyben. A `jev` a System One segítségével választ célt és tartalék lehetőségeket. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Végpontonkénti kombinációk.** Külön célokat és stratégiákat állíthatsz be a csevegéshez, a kereséshez és a lekéréshez, a beágyazásokhoz, az újrarangsoroláshoz, a képekhez, a videóhoz, a zenéhez, az OCR-hez és a hanghoz. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Ügynöki folyamatok.** Ha az eszközismétlések változatlan eredményeket adnak vagy egymást követő hibák történnek, az irányítás visszakerül a tervezőhöz. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API-kulcs vezérlők.** Ments újrahasználható szabályzatokat titkok nélkül, és állíts be gördülő, ötórás költési limiteket kulcsonként. [Kulcssablonok](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Bejelentkezés a szolgáltatókhoz.** Használd a Sign in with ChatGPT lehetőséget a nyilvános Responses API-hoz, vagy jelentkezz be a Microsoft 365 Copilotba munkahelyi vagy iskolai fiókkal. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Új szolgáltatók.** A Replicate csevegési funkcióval bővül, emellett új csatlakozók érhetők el a Cerebriumhoz, a Hetzner Inference-hez és a Grokifiedhez. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Újratervezett irányítópult, csapatok költségközpontjai, Entra ID az API-hozzáféréshez, kétfaktoros irányítópult-bejelentkezés és Kubernetes-manifesztumok. [Kiadási megjegyzések](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Fej nélküli mód, modelfelderítési szűrők, kulcsonkénti modellrögzítés, a Nadir útválasztó és az LLMLingua tömörítési sidecar. [Kiadási megjegyzések](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Előfizetés-első útválasztás, a `quota-weighted` stratégia, a vezénylési irányítópult, kibővített nyelvi támogatás és az OpenCode v2 bővítmény. [Kiadási megjegyzések](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, a használata esetén bekapcsolható Radar-katalógus, az OmniConductor flottadelegálása és az asztali alkalmazás futó szerverhez való csatlakoztatásának támogatása. [Kiadási megjegyzések](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Az összes módosításért lásd a [CHANGELOG.md](CHANGELOG.md) fájlt, a tervezett munkáért pedig a [ROADMAP.md](ROADMAP.md) fájlt.

<br/>

## Kompatibilis CLI-k és kódolási ügynökök

A dashboard katalógusa **39 integrációt** sorol fel (28 kódolási eszközt és 11 ügynököt). A CLI-manifeszt Gemini CLI-t is hozzáadja, amely az `omniroute run` paranccsal indul, valamint négy olyan eszközt, amelyet csak észlelni tud. Közülük összesen **8** indítható az `omniroute run` paranccsal, **12** állítható be az `omniroute configure` paranccsal, és **16** rendelkezik dedikált `setup-*` paranccsal. Válaszd a célodnak megfelelő lehetőséget.

### Ha egyetlen paranccsal szeretnél elindítani egy eszközt

Az `omniroute run` az OmniRoute URL-címével és kulcsával indítja el az eszközt a környezetében. Semmi sem kerül lemezre.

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

# Vagy válaszd ki interaktívan a szolgáltatót és a modellt, és írd ki az eszköz saját konfigurációját:
omniroute configure codex   # továbbá: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Minden parancs figyelembe veszi az aktív távoli kontextust (`omniroute connect <host>`). A `--dry-run` futtatás nélkül kiírja a pontos környezeti változókat és argumentumokat, az `--api-key-env NAME` pedig megakadályozza, hogy a kulcs bekerüljön a shell előzményeibe. A Qwen Code és a Gemini CLI ideiglenes home könyvtárban fut, amely kilépéskor törlődik. A WhyCodes csak a `config.toml` fájlból olvassa be a szolgáltatót, ezért a `run whycodes` futtatása előtt egyszer futtasd a `setup-whycodes` parancsot. → [CLI-integrációk](docs/guides/CLI-INTEGRATIONS.md)

### Ha azt szeretnéd, hogy az OmniRoute írja ki az eszköz konfigurációját

Az `omniroute configure <tool>` lehetővé teszi egy szolgáltató és egy modell kiválasztását, majd kiírja az eszköz saját konfigurációs fájlját. Mind a nyolc indítási cél támogatja ezt, az alábbi négy eszközzel együtt. További négy eszköz ehelyett dedikált `setup-*` paranccsal rendelkezik.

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

| <img width="2000" height="0" alt=""> Eszköz                                                  | Parancs                        | Mit ír                                        |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive hitelesítési profil                     |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Semmi; kiírja a Cursor beállításának lépéseit |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo-importálási JSON és `autoImport`-mutató   |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                    |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                             |

### Ha az eszközöd csak alap-URL-t fogad el

Ezekhez a katalógusbejegyzésekhez eszközönkénti útmutató érhető el az irányítópulton. Állítsd az eszköz OpenAI- vagy Anthropic-kompatibilis alap-URL-jét erre: `http://localhost:20128/v1`, és használj OmniRoute API-kulcsot. Ezek közül három (Factory Droid, Cursor Agent CLI és Warp AI) csak részlegesen támogatja az egyéni alap-URL-t.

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
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="Egyéni CLI"/><br/><sub><b>Egyéni CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Ha az eszközödön nincs alap-URL-beállítás, vagy csak észlelhető

Ezek az eszközök nem fogadnak el egyéni alap-URL-t. A ZCode a helyi alkalmazásszerverén keresztül csatlakozik, az Antigravity és a Kiro az OmniRoute MITM-célpontjain keresztül, a Hermes pedig csak útmutatóként szerepel (az alap-URL beállításához használd a Hermes Agentet). Az Amp, a Devin CLI, a Qoder CLI és a Windsurf észlelhető a gépeden, de nem szerepelnek a katalógusban.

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

### További működőként jelentett eszközök

A deyin.ai és a Zoo Code nem szerepelnek a katalógusban vagy a CLI-manifesztben. Általános, OpenAI-kompatibilis kliensekként konfigurálja őket.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>A szürke szöveges csempék olyan eszközöket jelölnek, amelyek ikonját nem tárolja ez a tárház; ezek helyőrzők, nem a projektek logói. Az egyes eszközök beállítása → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode-csomagok: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, a `omniroute setup opencode` paranccsal telepítve) és [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). A régebbi `@omniroute/opencode-provider` elavult.</sub>

<a id="ai-providers"></a>

## 431 AI szolgáltató, 74 ingyenes hozzáféréssel

Minden szám mást jelent. Egyikük sincs hozzáadva a másikhoz.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Chat katalógus: statikus modelllisták 255 szolgáltatótól, 3335 provider/model pár, 1614 különálló nyers IDs modell.</sub>

### Minden nagyobb labor egy végponton keresztül —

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Zavar</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>431 regisztrált szolgáltató közül 18 látható. Tekintse meg mindegyiket a [Szolgáltatói hivatkozásban](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Ingyenes minden nap vagy hónap

Ezek a szolgáltatók ismétlődő vagy kulcs nélküli ingyenes hozzáférést kínálnak.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Visszatérő<br/>Kilo Auto Free, Tencent Hy3<br/>12 ingyenes modell, nincs közzétett token sapka</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Kérelem</b><br/><sub>Visszatérő<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Körülbelül 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Visszatérő<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Nincs közzétett token cap</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Visszatérő<br/>ERNIE 4.0 8K<br/>Nincs közzétett token cap</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Beporzások</b><br/><sub>Kulcs nélküli<br/>24 modell, kulcs nélkül<br/>Az anonim hozzáférés a legjobb erőfeszítés</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Dolgozók AI</b><br/><sub>Napi<br/>9 modell<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Visszatérő<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Körülbelül 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Napi<br/><code>:free</code> modellek<br/>Egyszeri 10 dolláros feltöltés 1000 requests/day-ra emeli a felső határt</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Visszatérő<br/>Gemini 2.5 Flash, Gemini 3 Flash előnézet<br/>Korlátozott arány, nincs közzétett tokenkorlát</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Napi<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Napi sapka modellenként</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Havi<br/>Parancsoljon egy családot<br/>Körülbelül 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Havi<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Próba- és regisztrációs kreditek

Ezek a próbaverziók és a regisztrációs jóváírások egyszeri ajánlatok, amelyek lejárnak vagy lejárnak.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Egyszeri 5 USD-s jóváírás, 30 napig érvényes. Kártya szükséges.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Regisztrációs kredit 9 modellen</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>0 dolláros modellek SiliconFlow által felsorolva<br/>1 USD jóváírás, plusz 0 USD modellek a személyazonosság ellenőrzése után</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 millió token regisztrációkor, kártya nélkül</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>1 USD kezdő jóváírás</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hiperbolikus</b><br/><sub>QwQ 32B, DeepSeek R1<br/>1–5 USD próbajóváírás</sub></td>
  </tr>
</table>

A szolgáltatói korlátok és a jogosultság változása; ellenőrizze a szolgáltatót, mielőtt kvótára hagyatkozna. Teljes katalógus → [Szolgáltatói hivatkozás](docs/reference/PROVIDER_REFERENCE.md) · Korlátok, készletek és a költségvetés matematikai → [ingyenes szintek](docs/reference/FREE_TIERS.md) · Élő használat → <code>/dashboard/free-tiers</code>

## Ahol OmniRoute fut

> Egy szerver, sok otthon: egy globális npm-telepítés, egy tároló, egy asztali alkalmazás, a macOS menüsor vagy egy Android telefon. Az ügyfelek ezután a böngészőből, VS Code-ból vagy OpenCode csatlakoznak hozzá.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Futtassa a szervert

<table>
  <tr><th align="left">Platform</th><th align="left">Telepítés</th><th align="left">Megjegyzések</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS és Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> vagy <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> és <code>linux/arm64</code>. A korábbi képek és a <code>next</code> csatorna <code>diegosouzapw/omniroute</code> marad</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> vagy Quadlet</td><td align="left">Kész egységek be <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Fej nélküli szerver / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">csak API, műszerfal kikapcsolva. Edzett Compose köteg be <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Asztali alkalmazás (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Letöltés a kiadásokból</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel és Apple Silicon), Linux <code>.AppImage</code> és <code>.deb</code> (x64 és arm64)</td></tr>
  <tr><td align="left" nowrap><b>Rendszertálca a CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows és grafikus Linux. A tálca menü megnyitja az irányítópultot és naplókat, be- és kikapcsolja az automatikus indítást, leállítja a szervert</td></tr>
  <tr><td align="left" nowrap><b>macOS menüsor (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">közösségi alkalmazás. Felügyeli és automatikusan frissíti a szervert. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Részletek alább</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Nincs gyökér. Szüksége van Node 22.x vagy 24.x +, és a natív modulokhoz való építési eszközökre. Kapcsolja ki az akkumulátoroptimalizálást, hogy továbbra is működjön</td></tr>
  <tr><td align="left" nowrap><b>A forrásból</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Csapkodj rá és járulj hozzá</td></tr>
</table>

> [!NOTE]
> **Node.js a támogatott futási idő.** A legjobb kompatibilitási útvonal lehetővé teszi, hogy `bun install -g omniroute` elinduljon `bun:sqlite`-n, ugyanazon támogatási garancia nélkül.

### Csatlakozzon egy futó szerverhez

<table>
  <tr><th align="left">Ügyfél</th><th align="left">Hogyan</th><th align="left">Megjegyzések</th></tr>
  <tr><td align="left" nowrap><b>Böngésző / PWA</b></td><td align="left" nowrap>Nyissa meg az → „Hozzáadás a kezdőképernyőhöz” / „Alkalmazás telepítése”</td><td align="left">Android, iOS és asztali Chrome/Edge. Teljes képernyőn fut, és gyorsítótárazza a statikus eszközöket; a szervernek elérhetőnek kell maradnia az útválasztáshoz</td></tr>
  <tr><td align="left" nowrap><b>VS kód Copilot chat</b></td><td align="left" nowrap>Telepítse a <b>OmniCopilot</b> kiterjesztés</td><td align="left">OmniRoute modellek a natív Copilot Chat választóban. <a href="#omnicopilot">Részletek alább</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> vagy <code>@omniroute/opencode-provider</code></td><td align="left">Megírja az átjáró OpenCode szolgáltató konfigurációját</td></tr>
</table>

### Eloszlási pillanatkép

Gyűjtve: 2026-12-06.

| Intézkedés                              |       Gróf | Hatály                                                                                               |
| --------------------------------------- | ---------: | ---------------------------------------------------------------------------------------------------- |
| npm letöltések, az elmúlt 30 napban     |   300,000+ | `omniroute`, az átvétel dátuma előtti 30 nappal                                                      |
| Docker húz, mindkét kép                 | 2,320,000+ | `diegosouzapw/omniroute` és `cheaperinference/omniroute`, 2026 februárja óta                         |
| Az összes GitHub kiadású eszközletöltés |   677,000+ | Telepítők, frissítési jegyzékek, forrásarchívumok, SBOMs és opcionális csomagok                      |
| npm letöltések az első közzététel óta   | 1,450,000+ | `omniroute`, 2026. február 14. – november 15                                                         |
| Docker húz, történelmi kép              |  2,167,893 | `diegosouzapw/omniroute`, 2026. február – november 29                                                |
| Docker húz, szervezeti arculat          |      7,906 | `cheaperinference/omniroute`, a hivatalos kép, 2026. november 16-29                                  |
| Asztali telepítő letöltések             |   201,000+ | `.exe`, `.dmg`, `.AppImage` vagy `.deb` végződésű kiadási eszközök, 283 kiadás, 2026. november 16-án |
| OmniCopilot, VS Code Marketplace        |    54,400+ | Marketplace `install` statisztika, 2026. december 2-án                                               |
| OmniCopilot, Nyissa meg a VSX           |    23,800+ | Nyitva VSX `downloadCount`, 2026. december 2-tól                                                     |
| OmniRouteTray DMG letöltések            |     1,600+ | Az összes `zoispag/omniroute-tray` kiadás 2026. november 16-án                                       |

<sub>A gyűjtő naponta frissíti az első három sort, és minden fennmaradó sor egy manuális felmérés, amelynek dátuma a Hatókör cellában. A letöltések, telepítések és lehívások nem egyedi felhasználók, és minden sor megőrzi a saját hatókörét, így a sorok nem kerülnek összeadásra. Források: npm letöltések API, Docker Hub API, GitHub Kiadások API, Visual Studio Marketplace galéria API, Open VSX API. A fenti jelvények élőben frissülnek.</sub>

<sub>Útmutatók: [Docker](docs/guides/DOCKER_GUIDE.md) · [Fej nélküli mód](docs/guides/HEADLESS.md) · [Asztali](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Menüsáv tálca](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute VS kód natív Copilot chatjében

> Nincs új oldalsáv és nincs új chat UI. Minden chat-modell, amelyet OmniRoute szolgál, megjelenik a**Copilot Chat modellválasztó, amelyet már használ** , és Copilot ügynöki módja, eszközhívása, MCP szerverei és egyéni utasításai továbbra is a kiválasztott modellen dolgoznak.

Telepítés**OmniCopilot** , indítsa el OmniRoute szervert (a kiterjesztés alapértelmezése a `http://localhost:20128`), majd nyissa meg Copilot Chat → modellválasztót →** Modellek kezelése…** →**OmniRoute** és jelölje be a kívánt modelleket. A szerkesztőben is megnyithatja a** Kiterjesztések** megtekintés, keresés** "OmniRoute"** és kattintson** Telepítés** .

<table>
  <tr><th align="left">Bolt</th><th align="left">Telepítés</th><th align="left">Szerkesztők</th><th align="right">Pillanatkép, 2026. december 2</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stabil és bennfentesek</td><td align="right">54 400 + telepítés</td></tr>
  <tr><td align="left" nowrap><b>Nyissa meg VSX Registry-t</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, kódszerver, Gitpod, Antigravity, Kiro</td><td align="right">23 800 + letöltés</td></tr>
</table>

<sub>Aktuális kiadás mindkét üzletben: <b>1.5.3</b> (közzétéve: 2026. november 29.). A Marketplace-telepítések és a nyílt VSX letöltések különböző mutatók, és nincsenek összeadva. Ahhoz, hogy a modellek megjelenjenek, a forknak implementálnia kell VS Code chat-szolgáltatóját, API.</sub>

<table>
  <tr><th align="left">Képesség</th><th align="left">Amit kapsz</th></tr>
  <tr><td align="left" nowrap><b>Ügynök mód és eszközhívás</b></td><td align="left">VS Code API anyanyelvi modellszolgáltatóján fut, így Copilot ügynöki módja, eszközei, MCP kiszolgálói és utasításai változatlanul működnek. A 64 karakternél hosszabb MCP eszköznevek lerövidülnek a vezetéken, és visszaállnak</td></tr>
  <tr><td align="left" nowrap><b>Látomás</b></td><td align="left">A OmniRoute katalógusban látásképesként megjelölt modellek elfogadják a képmellékleteket a chaten</td></tr>
  <tr><td align="left" nowrap><b>Streaming érvelés</b></td><td align="left">A gondolkodó modellek a válasz fölött mutatják meg érvelésüket, ahogy az áramlik. VS Code 1.120 + esetén a <b>Gondolkodási erőfeszítés</b> menü <code>reasoning_effort</code> küld</td></tr>
  <tr><td align="left" nowrap><b>Árak és kombók a válogatóban</b></td><td align="left">Minden modell megmutatja az árát és a kontextus ablakát. OmniRoute kombók modellként jelennek meg, stratégiájukkal és lépéseikkel együtt</td></tr>
  <tr><td align="left" nowrap><b>Csatlakozás és használat</b></td><td align="left">Állapotsor pont, napi limit százaléka és egy Tevékenységsáv panel a kulcs költésével és a szolgáltatói kvótákkal ( OmniRoute szerverre van szükség v3.8.50 vagy újabb verzión)</td></tr>
  <tr><td align="left" nowrap><b>A kulcsok biztonságban voltak</b></td><td align="left">API kulcs VS -ben SecretStorage kód (OS kulcstartó), ahhoz a szerverhez kötve, amelyre mentve lett. Opcionális kulcs munkaterületenként</td></tr>
  <tr><td align="left" nowrap><b>CLIs kódolás</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> OmniRoute profilokat ír a Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode stb.</td></tr>
  <tr><td align="left" nowrap><b>Irányítópult egy lapon</b></td><td align="left">Megnyitja a OmniRoute irányítópultját egy szerkesztő lapon, amikor a kiszolgálót <code>DASHBOARD_ALLOW_EMBED=vscode</code>-vel építették; ellenkező esetben visszaesik a böngészőbe</td></tr>
  <tr><td align="left" nowrap><b>42 nyelven</b></td><td align="left">A UI kiterjesztés követi a VS kód megjelenítési nyelvét</td></tr>
</table>

> [!NOTE]
> **Követelmények.** OmniCopilot igényeinek**VS kód 1.104 +** . Tól**VS kód 1.122** , a szolgáltatói modellek GitHub bejelentkezés vagy Copilot terv nélkül működnek; a régebbi verziókhoz is szükség van egy bejelentkezett Copilot tervre. A soron belüli kiegészítések és a beágyazáson alapuló szolgáltatások kívül maradnak a API szolgáltatón, és továbbra is szükségük van GitHub Copilot. Copilot Business/Enterprise oldalon az adminisztrátorok letilthatják a harmadik féltől származó modellszolgáltatókat. Az upstream használat az egyes szolgáltatók saját árait és kvótáit követi.

<sub>Forrás, kiadások és kiadások: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Beállítás, válogatók száma, irányítópult lap és hibaelhárítás: [VS Code Copilot Chat útmutató](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute a macOS menüsorban

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** `omniroute serve` a menüsorból futja: elindítja a szervert, életben tartja az újraindítások során, és frissíti a helyén, anélkül, hogy terminál maradna nyitva. [A Tauri v2-](https://v2.tauri.app/) vel készült, saját aláírt Node 24 futtatókörnyezetét és egy alkalmazás tulajdonában lévő OmniRoute telepítést szállítja, valamint megosztja a meglévő `~/.omniroute/` konfigurációt és adatbázist.

<table>
  <tr><th align="left">Funkció</th><th align="left">Mit csinál</th></tr>
  <tr><td align="left" nowrap><b>Szerver felügyelet</b></td><td align="left">Megjelenik <code>omniroute serve</code>, vagy átvesz egy már futó példányt; újraindítás egy kattintással</td></tr>
  <tr><td align="left" nowrap><b>Átjáró egészsége</b></td><td align="left">Aktív szolgáltatók, p95 késleltetés, gyorsítótár gyorsítótár sebessége és megszakítók egy állapotsorban</td></tr>
  <tr><td align="left" nowrap><b>Kvóták</b></td><td align="left">Szolgáltatói kvótasávok és Claude session/weekly korlátok visszaszámlálással, % maradt vagy % felhasználva; elrejtheti azokat a fiókokat, amelyekre nincs szüksége</td></tr>
  <tr><td align="left" nowrap><b>Költség és trend</b></td><td align="left">Költsön ma, tegnap, 1D, 7D vagy 30D, dollárban vagy tokenben, plusz egy 30 napos használati sparkline</td></tr>
  <tr><td align="left" nowrap><b>Automatikus frissítés</b></td><td align="left">Helyre telepíti az új OmniRoute kiadásokat: szakaszos telepítés, atomcsere, visszaállítás hiba esetén. Megjelöl egy újabb tálcakibocsátást is</td></tr>
  <tr><td align="left" nowrap><b>Orvos, naplók, műszerfal</b></td><td align="left">Egy kattintással elérhető a diagnosztika, a szervernaplók és az irányítópult a porthivatkozásról</td></tr>
  <tr><td align="left" nowrap><b>Csak tálca, kezdje a bejelentkezéskor</b></td><td align="left">Nincs dokkoló ikon; követi az aktív teret, beleértve a teljes képernyős alkalmazásokat is; opcionális indítás bejelentkezéskor</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura vagy újabb. Legújabb kiadás <b>v0.1.22</b>; <b>1600 + DMG letöltés</b> 2026. november 16-i kiadások között. Inkább letöltöd? Szerezd meg a <code>.dmg</code> <a href="https://github.com/zoispag/omniroute-tray/releases">Kiadások</a>; a build ad-hoc aláírt, ezért futtasd le egyszer <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> (a Homebrew ezt megteszi helyetted).<br/>Egy közösségi projekt <a href="https://github.com/zoispag">@zoispag</a> (MIT), nem hivatalos OmniRoute kiadás.</sub>

<br/>

## Privát és helyi működés elsődlegesen

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Privát és helyi működés elsődlegesen — az OmniRoute átjárója és vezérlősíkja a saját gépén fut. A promptokat az egyes kérésekhez kiválasztott upstream szolgáltató kapja meg; az OmniRoute nem iktat be hosztolt promptfeldolgozási köztes réteget, a telemetria pedig alapértelmezés szerint le van tiltva. A hitelesítő adatok AES-256-GCM-mel vannak titkosítva nyugalmi állapotban; a vezérlők közé tartozik az API-kulcsok hatókörének korlátozása, az IP-szűrés, a sebességkorlátozás, a promptinjektálás elleni védelem, az upstream-fejlécek eltávolítása, a választható PII-redakció, a megtisztított hibaüzenetek és a helyi SQLite auditnapló. Az OmniRoute MIT-licencű, és saját infrastruktúrán üzemeltethető."/>

<sub>📖 [Hitelesítés](docs/architecture/AUTHZ_GUIDE.md) · [Védelmi korlátok](docs/security/GUARDRAILS.md) · [Megfelelőség](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## Teljes CLI, MCP és A2A

> Az OmniRoute egy parancssori klienst tartalmaz **91 felső szintű paranccsal és parancscsoporttal** (az alparancsokat is beleszámítva 754 paranccsal), egy **110 eszközt és 33 hatókört biztosító MCP-szerverrel**, valamint egy **6 képességgel rendelkező A2A-ügynökkel**. A szkriptek, terminálok és AI-ügynökök ugyanazt az átjárót használhatják.

### Valódi CLI, nem csak a `start`

```bash
omniroute                 # az átjáró és a vezérlőpult indítása (20128-as port)
omniroute setup           # irányított első indítási varázsló
omniroute repl            # interaktív csevegés a terminálban (/model /combo /skill /memory)
omniroute chat "hello"    # egyszeri prompt; a --file vagy --stdin kapcsolót is beolvassa
omniroute doctor          # a konfiguráció, az adatbázis, a portok, a Node futtatókörnyezet és a natív függőségek ellenőrzése
```

A globális `--output table|json|jsonl|csv` kapcsolóval ugyanazok a parancsok szkriptekből és CI-ból is használhatók.

### Távoli mód: a CLI a laptopján, az OmniRoute egy szerveren

Jelentkezzen be egyszer egy távoli szerverre. A CLI ezt **kontextusként** menti, és a későbbi parancsokat azon a szerveren hajtja végre, amíg vissza nem vált.

```bash
omniroute connect omniroute.example.com          # bekéri a jelszót, és egy hatókörhöz kötött tokent ment kontextusként
omniroute models                                 # a távoli szerveren fut le
omniroute configure codex                        # kiválaszt egy távoli modellt, és helyi Codex-profilt ír
omniroute tokens create --name ci --scope read   # szűkebb hatókörű tokent hoz létre egy másik géphez
omniroute contexts use default                   # visszavált a helyi szerverre
```

| Token hatóköre | <img width="2000" height="0" alt=""> Mit tesz lehetővé                                  |
| -------------- | --------------------------------------------------------------------------------------- |
| `read`         | Listázás és megtekintés: modellek, állapot, naplók, használat                           |
| `write`        | A `read`, valamint konfigurálás és alkalmazás: kliens beállítása, kulcsok, konfiguráció |
| `admin`        | A `write`, valamint kezelés: tokenek, szolgáltatók, szolgáltatások, szabályzat          |

Egy önálló hosztnévhez a rendszer `http://` protokollt és a 20128-as portot adja; teljes `https://` URL-t adjon meg, ha a szerver TLS mögött található. A folyamatokat létrehozni képes útvonalak mindig csak loopbackről érhetők el, a tokentől függetlenül.
<sub>[Útmutató a távoli módhoz](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Animált terminálbemutató az OmniRoute CLI-ről, amely az omniroute providers list, az omniroute combo list és az omniroute health parancsokat futtatja mintaadatokkal, a 91 felső szintű parancsot és csoportot felsoroló ticker felett: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate és továbbiak."/>

</div>

### Ügynök csatlakoztatása

Egy ügynök vagy a saját kódja bármelyik alábbi felületen keresztül vezérelheti az útválasztást, a szolgáltatókat, a kombókat, a gyorsítótárat, a tömörítést és a memóriát. A HTTP-útvonalakat az átjáró szolgálja ki, alapértelmezés szerint a `http://localhost:20128` címen.

| Felület                         | Végpont vagy parancs       | Erre használható                                                                        |
| ------------------------------- | -------------------------- | --------------------------------------------------------------------------------------- |
| MCP stdio-n keresztül           | `omniroute --mcp`          | Claude Desktop, Cursor és más helyi MCP-kliensek                                        |
| MCP Streamable HTTP-n keresztül | `/api/mcp/stream`          | Távoli MCP-kliensek: 110 eszköz, 33 hatókör, minden hívás bekerül az auditnaplóba       |
| MCP SSE-n keresztül             | `/api/mcp/sse`             | Olyan kliensek, amelyek még az SSE-átvitelt használják                                  |
| A2A-felderítés                  | `/.well-known/agent.json`  | Agent Card: tájékoztatja a többi ügynököt arról, mire képes az OmniRoute                |
| A2A-végrehajtás                 | `POST /a2a`                | JSON-RPC 2.0-feladatok, szinkron módon vagy SSE-n keresztül streamelve, 6 képességen át |
| REST API                        | `/v1/*`                    | OpenAI-kompatibilis csevegés, Responses, beágyazások, képek, hang és OCR                |
| Webhookok                       | `/api/webhooks`            | Események a Slack, Discord, Telegram vagy bármely HMAC-aláírást támogató URL számára    |
| Távoli CLI                      | `omniroute connect <host>` | Távoli példány vezérlése hatókörhöz kötött hozzáférési tokenekkel                       |

A hat A2A-képesség: `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` és `list-capabilities`.

**Csatlakozás előtt:**

- **Az MCP HTTP-n keresztül alapértelmezés szerint le van tiltva.** Kapcsolja be az `omniroute mcp enable --transport streamable-http` paranccsal vagy a vezérlőpult Végpontok oldalán. Egyszerre egy HTTP-átvitel aktív: a `streamable-http` a `/api/mcp/stream`, az `sse` pedig a `/api/mcp/sse` útvonalat szolgálja ki.
- **Az A2A alapértelmezés szerint le van tiltva.** Engedélyezze a vezérlőpult Végpontok oldalán. A `POST /a2a` ezt követően ugyanazokat az API-kulcsszabályokat követi, mint a `/v1`.
- **A távoli MCP-hez megfelelő kulcs szükséges.** A `/api/mcp/*` alapértelmezés szerint csak loopbackről válaszol. Másik gépről `manage` vagy `admin` jogosultságú kulcsot küldjön (minden eszközhöz), vagy `mcp:connect` jogosultságút a szükséges eszközök hatóköreivel. A `manage`/`admin` jogosultsággal nem rendelkező kulcsok esetében az eszközök hatóköreit mindig érvényesíti a rendszer.

```bash
# Az OmniRoute eszközkészletének átadása a Claude Code számára MCP-n keresztül:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP-kiszolgáló](docs/frameworks/MCP-SERVER.md) · [A2A-kiszolgáló](docs/frameworks/A2A-SERVER.md) · [Ügynökprotokollok](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhookok](docs/frameworks/WEBHOOKS.md) · [Útvonalőr-szintek](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## 15–95% token megtakarítása — automatikusan

### Így működik — folyamat, architektúra és megtakarítási számítás

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="Az OmniRoute tömörítési folyamata: egy szemléltető, 10 000 tokenes klienskérés 13 összeállítható motoron — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra és OmniGlyph — halad át, és a dokumentált, egymásra épülő példában körülbelül 1 080 tokennel érheti el a szolgáltatót. A strukturált tartalmat megőrzési őrök és lépésenkénti hűségi kapuk védik; az explicit veszteséges vagy kísérleti módok átalakíthatják a jogosult tartalmakat."/>

Az alapértelmezett, egymásra épülő kombináció az `RTK → Caveman`. Amikor mindkettő ugyanazon az eszköz-/kontextus-adattartalmon működik, a megtakarítások összeadódnak:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

A kódblokkokat, URL-eket, JSON-t és strukturált adatokat a megőrzési motor **mindig védi**.

> **Miért használnál sok tokent, ha kevés token is elég?** Minden kérés **átláthatóan** áthalad az OmniRoute tömörítési folyamatán — nincs szükség kliensoldali módosításokra. Ez most egy **13 összeállítható motorból álló verem**, amelyek sorrendben futnak, és az egyes útválasztási kombinációk szerint szabadon keverhetők — az [RTK](https://github.com/rtk-ai/rtk), a [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), az [LLMLingua-2](https://github.com/microsoft/LLMLingua) és a [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR) ötleteire építve.

<a id="engine-stack"></a>

### A 13 motorból álló verem

A motorok a folyamat sorrendjében futnak; mindegyik külön kapcsolható, és kombinációnként konfigurálható:

<table>
  <tr><th align="center">#</th><th align="left">Motor</th><th align="left">Mire szolgál</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Elveti a fordulók között ismétlődő tartalmakat (tartalomcímke-alapú, fordulókon átívelő)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">A nagy blokkokat lekérési jelölők mögé archiválja, és igény szerint tölti be őket</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Szóközök és kép-URL-ek karcsúsítása (alacsony késleltetésű alapvonal)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Intelligens eszközeredmény-szűrés, deduplikáció és csonkolás (parancsérzékeny)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Veszteségmentes működés előnyben részesített JSON-kezeléssel és korlátozott diagnosztikai tömörítéssel shell-/patch-/keresési-/build-kimenetekhez (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">JSON-tömbök veszteségmentes táblázatos tömörítése (~30%) egy beágyazott <b>GCF</b> kodeken keresztül</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Kivonatoló mondatpontozás a legutóbbi felhasználói lekérdezés alapján</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Szabályalapú prózatömörítés (~65–75% a kimeneten)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Összefoglalás és a régi fordulók fokozatos elöregítése</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">ML-alapú szemantikai ritkítás MobileBERT ONNX segítségével — kódbiztos, aszinkron</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heurisztikus tokenritkítás opcionális kis modellréteggel (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Kísérleti, kontextust képként kódoló megoldás a közvetlen Anthropic-kapcsolaton mért Claude Fable 5-höz; a GPT 5.6 transzformátorai a szolgáltatói bizonylatok beérkezéséig meghibásodás esetén zárva maradnak. Négy tömörítési profil (agresszív alapértelmezett, kiegyensúlyozott, kódolásbiztos, átengedő) (legagresszívebb; opcionálisan bekapcsolható)</td></tr>
</table>

A kódblokkok, URL-ek és strukturált adatok **mindig bájtpontosan megmaradnak**. Az **egykattintásos előbeállítások** kombinálják a motorokat:

<table>
  <tr><th align="left">Mód</th><th align="left">Megtakarítás</th><th align="left"><img width="2000" height="0" alt=""> Ideális ehhez</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Mindig bekapcsolható, biztonságos alapértelmezett</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Mindennapi kódolás</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Hosszú, eszközökkel teli munkamenetek</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Maximális megtakarítás</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Shell-/teszt-/build-/git-kimenet</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Egymásra épülő (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Vegyes promptok és eszköznaplók</td></tr>
</table>

**Valós példa — Standard mód:**

> **Előtte (69 token):** _"A React-komponensed újrarenderelésének oka valószínűleg az, hogy minden renderelési ciklusban új objektumhivatkozást hozol létre. Amikor inline objektumot adsz át propként, a React sekély összehasonlítása minden alkalommal másik objektumnak látja, ami újrarenderelést vált ki. Azt javasolnám, hogy a objektumot a useMemo segítségével memoizáld."_
>
> **Utána (19 token):** _"Minden renderelésnél új objektumhivatkozás. Inline objektum-prop = új hivatkozás = újrarenderelés. Csomagold useMemo-ba."_
>
> **Ugyanaz a válasz. 72%-kal kevesebb token. Nulla pontosságvesztés.** ✅

**PT-BR-példa — [Troglodita](https://github.com/leninejunior/troglodita) mód:**

> **Előtte (42 token):** _„A probléma az, hogy a komponens újrarenderelődik, mert minden renderelési ciklusban új objektumhivatkozás jön létre. A `useMemo` használatát javasolnám.”_
>
> **Utána (12 token):** _„Újrarenderelés: új hivatkozás minden ciklusban (inline objektum újralétrehozva). `useMemo` használata.”_
>
> **Ugyanaz a válasz. ~70%-kal kevesebb token. A technikai pontosság változatlan.** ✅

<br/>

### A motorokon túl — kimeneti stílusok, adaptív szabályzó és kérésenkénti vezérlés

Formáld a választ, célozd meg a modell kontextusablakát, vagy válassz tömörítési tervet kérésenként.

#### Kimeneti stílusok

| Stílus                           | <img width="2000" height="0" alt=""> Mit csinál                                                |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| Tömör próza                      | Csökkenti a töltelékszöveget és a bizonytalankodást, miközben megőrzi a technikai részleteket. |
| Kevesebb kód                     | A legkisebb működő módosítást kéri, és újra felhasználja a meglévő kódot.                      |
| Lófarok (lusta senior fejlesztő) | Ellenőrzi, mi használható újra vagy távolítható el, és gyökérokot megszüntető javítást kér.    |
| ADHD-m van (cselekvésközpontú)   | A művelettel kezd, számozza a lépéseket, és egy konkrét következő lépéssel zár.                |
| Tömör CJK (文言)                 | Tömör klasszikus kínait használ. A `zh` nyelvhez érhető el.                                    |

Minden stílus `lite`, `full` és `ultra` intenzitással érhető el. Stílus hozzáadásához vegyél fel egy bejegyzést a kimeneti stílusok regiszterébe.

#### Adaptív kontextuskeret

| Beállítás  | Lehetőségek                                                                                                                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Szabályzat | A `reserve-output` (alapértelmezett) helyet hagy a válasznak és egy biztonsági tartaléknak. A `percentage` a kontextusablak egy részét használja. Az `absolute` rögzített tokencélt állít be.                              |
| Mód        | A `floor` eszkalálhatja a kiválasztott tervet, hogy az beleférjen a kontextusablakba. A `replace-autotrigger` a keretet automatikus eszkalációra használja. Az `off` megtartja a tokenküszöb-alapú automatikus aktiválást. |

#### Hol dől el a tömörítés

| Sorrend | <img width="2000" height="0" alt=""> Forrás                         |
| ------- | ------------------------------------------------------------------- |
| 1       | Felismert `x-omniroute-compression` kérésfejléc                     |
| 2       | Útválasztási kombináció felülbírálása                               |
| 3       | Aktív névvel rendelkező profil                                      |
| 4       | Adaptív kontextuskeret vagy tokenküszöb-alapú automatikus aktiválás |
| 5       | A tömörítési panel alapértelmezése                                  |
| 6       | Kikapcsolva, ha nem alkalmazható terv                               |

A globális tömörítési kapcsoló elsőbbséget élvez ezzel a táblázattal szemben. Az `X-OmniRoute-Compression` válaszfejléc a következő formátumban jelenti a módot: `<mode>; source=<source>`.

[Tömörítési útmutató](docs/compression/COMPRESSION_GUIDE.md) · [RTK-tömörítés](docs/compression/RTK_COMPRESSION.md) · [Tömörítési motorok](docs/compression/COMPRESSION_ENGINES.md)

Az opcionálisan bekapcsolható kiértékelési keretrendszer (`npm run eval:compression`) egy rögzített korpuszon hasonlítja össze a válasz hűségét és a tokenmegtakarítást.

<br/>

<a id="quick-start"></a>

# Gyors kezdés

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="Az OmniRoute gyors kezdése hat lépésben. A Node.js 22.22.2-es vagy újabb verziójához a 22.x, illetve a 24.x, 25.x vagy 26.x verzióágban ellenőrizd a node --version parancsot. Futtasd az npm install -g omniroute parancsot, majd az omniroute parancsot. Nyisd meg az irányítópultot a http://localhost:20128 címen, állíts be jelszót, és csatlakoztass egy szolgáltatót. Az API Keys részben hozz létre egy OmniRoute-kulcsot, és mentsd el, amikor megjelenik. Küldj POST-kérést a /v1/chat/completions címre auto modellel. A GET /v1/models felsorolja, mihez férhet hozzá a kulcsod. Futtasd az omniroute configure codex vagy az omniroute run claude --model auto parancsot a kódolási eszközöd csatlakoztatásához.">

<sub>A Node.js-verziótartomány a(z) <code>engines.node</code> értékéből származik a(z) <a href="package.json">package.json</a> fájlban. Irányítópulti jelszó nélkül nem adhatsz hozzá szolgáltatókat a beállítás során. Az eszközök kézi beállítása: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI-integrációk</a>.</sub>

**Első kérés**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Ellenőrizd, hogy mely modelleket érheti el a kulcsod**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Kézi eszközbeállítások**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Szolgáltató választása.** Olyat válassz, amelynek aktuális feltételei és kvótája megfelel a felhasználási célodnak. Az ingyenes csomagok regisztrációt, jóváhagyást vagy fizetési módot igényelhetnek. Tekintsd át az [Ingyenes csomagok útmutatóját](docs/getting-started/FREE-TIERS-GUIDE.md); a kulcs nélküli elérhetőség nem garantált, és az `tos: avoid` jelölésű szolgáltatók alapértelmezés szerint ki vannak zárva az `auto` használatából.

> [!TIP]
> **Telepítési figyelmeztetések.** Az `npm warn ERESOLVE` és a peer-függőségekre vonatkozó figyelmeztetések [ártalmatlanok](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Telepítés életciklus-hookok letiltásával.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> Az npm-fogyasztói fa biztosítja az SQLite előre lefordított binárisát, a platformfüggő wreq-kötést
> és az opcionális ONNX CPU-futtatókörnyezetet. Ha már tárol CLI-hitelesítő adatokat
> a rendszer kulcstartójában, futtassa az `omniroute runtime repair --keytar` parancsot a kötés
> explicit előkészítéséhez. Lásd: [npm-telepítési hibaelhárítás](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web és más webes süti-szolgáltatók.** Az npm-csomag tartalmazza a Playwrightot, de nem tartalmazza a Chromium binárisát. Az első webszolgáltatói kérés elküldése előtt tekintse meg a [Playwright Chromium beállításáról szóló megjegyzést](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium).

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Egyéb telepítési módok</b><br/>
      Docker, forráskód, pnpm, Arch Linux és az asztali alkalmazás.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Beállítási útmutató → Telepítési módok</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker-útmutató</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Valami nem működik?</b><br/>
      Az <code>omniroute doctor</code> ellenőrzi az adatbázist és a szerver állapotvégpontját.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Hibaelhárítás</a></sub>
    </td>
  </tr>
</table>

**Egyéni fejléceket küldeni nem képes kliensek**

Az OmniRoute tokenizált kompatibilitási aliasokat is biztosít:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Ezeket csak olyan klienseknél használja, amelyek nem képesek csatolni az `Authorization: Bearer ...` fejlécet. A fejléces hitelesítés továbbra is az előnyben részesített mód.

<br/>

<br/>

## További telepítési módok — Docker, forráskód, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

A `:latest` a legmagasabb **közzétett** stabil SemVer-verziót követi. Nem követi a git `main` ágat. GitOps használatához rögzítse a `:X.Y.Z` verziót. Lásd: [Docker-kiadási csatornák](docs/guides/DOCKER_GUIDE.md#release-channels). A lemezkép rögzíti a **`OMNIROUTE_MEMORY_MB=1024`** értéket. Ez elegendő az irányítópulthoz és egy könnyű csevegéshez. A **kódoló ügynököknek** (a Claude Code, Codex, Grok stb. által küldött `POST /v1/responses` kérésekhez) sokkal nagyobb V8-heapre van szükségük, különben a folyamat `FATAL ERROR` hibával leáll körülbelül 12 GiB-nál két egymást átfedő, hosszú kontextus esetén. A konténer méretét a heap fölé állítsa (a natív pufferek a V8-on kívül helyezkednek el):

| <img width="2000" height="0" alt=""> Munkaterhelés | Heap (`-e OMNIROUTE_MEMORY_MB`)     | Konténer (`--memory`) |
| -------------------------------------------------- | ----------------------------------- | --------------------- |
| Irányítópult / könnyű csevegés                     | `1024` (a lemezkép alapértelmezése) | ≥2 g                  |
| Egy kódoló ügynök                                  | `8192`                              | ≥10 g                 |
| Két egyidejű, hosszú `/v1/responses`               | `10240`–`12288`                     | ≥12–16 g              |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Teljes táblázat: [Docker-útmutató — futásidejű RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Docker előzetes kiadási csatorna:** a `diegosouzapw/omniroute:next` és
> `diegosouzapw/omniroute:next-web` az aktuális alapértelmezett `release/v*`
> ágat követi. Ezek a változtatható címkék kizárólag kiadás előtt álló javítások
> tesztelésére szolgálnak, és **éles környezetben nem támogatottak**. Lásd:
> [Docker-kiadási csatornák](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

A standard `bun install` és a globális telepítés (`bun install -g omniroute`) a Bun futtatókörnyezet-észlelésén keresztül támogatott:

- **Beépített `bun:sqlite`**: az OmniRoute a Bun beépített `bun:sqlite` illesztőprogramját használja Bun alatt futtatva, Node.js esetén pedig a `better-sqlite3` vagy a `sql.js` használatára vált vissza.
- **Automatikus Webpack-csomagoló kiválasztás fejlesztéskor**: a fejlesztési mód (`bun run dev`) automatikusan felismeri a Bunt, és letiltja a Turbopacket a Webpack javára, hogy elkerülje a natív V8-kötések inkompatibilitását. A produkciós buildelés (`bun run build`) pontosan ugyanúgy követi az `OMNIROUTE_USE_TURBOPACK` beállítást, mint Node esetén: alapértelmezés szerint Turbopack, a Webpack használatához pedig `OMNIROUTE_USE_TURBOPACK=0` (a `Dockerfile.bun` ezt `--build-arg` paraméterként teszi elérhetővé).
- **Dedikált Bun Dockerfile**: többlépcsős `Dockerfile.bun` natív Bun-alapú produkciós telepítésekhez (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Telepítés és futtatás Bunnal
bun install
bun run dev
```

**🛠️ Forráskódból**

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
# Nix-flake-ek használata
nix develop
npm run dev

# Vagy devbox használatával
devbox run npm run dev
```

📖 [Docker-útmutató](docs/guides/DOCKER_GUIDE.md) — Compose-profilok, Caddy HTTPS, Cloudflare-alagutak.

**🦭 Podman**

```bash
# 1. A bind mounttal csatolt adatkönyvtár előkészítése
mkdir -p data

# 2. Csak Linux + helyi, root nélküli Podman esetén (soha ne távoli Podman Machine klienssel):
podman unshare chown 1000:1000 ./data

# 3. A futtatási tipp beállítása, a helyi Compose-lemezkép összeállítása és az indítás
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS vagy Windows rendszeren a Podman távoli Podman Machine-t használ: hagyja ki a
`podman unshare` parancsot, és kövesse a
[topológiára vonatkozó adatkönyvtár-beállítási útmutatót](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Podman-útmutató](contrib/podman/README.md) — Compose-buildelés, Podman Machine és
Linux/systemd Quadlet beállítása.

**Helyi fejlesztés**

Futtassa az `npm ci`, majd az `npm run setup:dev` parancsot a forráskód checkoutolt példányában. A setup parancs előkészíti az ellenőrzött fejlesztői eszközöket, ellenőrzi a natív függőségeket, létrehozza vagy frissíti a `.env` fájlt, és telepíti a Husky-hookokat. Az alkalmazást az `npm run dev` paranccsal indíthatja el.

Irányítópult nélküli, headless futtatókörnyezethez használja a Docker `base` profilját (fent), vagy a
[Termux-útmutatót](docs/guides/TERMUX_GUIDE.md). A CLI-t és a webes irányítópultot ugyanaz a
folyamat szolgálja ki egyetlen porton, ezért jelenleg nincs külön, csak CLI-hoz készült csomag.

<br/>

# Az OmniRoute működés közben

## Videós útmutatók

A közösségi alkotók több ezer videót tettek közzé OmniRoute. Használja azt a listát, amelyik megfelel annak, amire szüksége van.

### Ha meg akarod nézni, hogy valaki beállítja

Legutóbbi áttekintések. Minden hivatkozást ellenőriztek YouTubeoEmbed végpontjával 2026-11-16-án.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Teremtő                                                           | Mit takar                                                                   | Közzétett  | Megtekintések pillanatfelvételnél |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------- | --------------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Telepítse és konfigurálja OmniRoute az ingyenes LLM APIs -vel Claude kódhoz | 2026-11-04 |                            55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Csatlakoztassa Claude, GPT és Gemini OmniRoute                              | 2026-10-23 |                             1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | A Hermes Agent futtatása OmniRoute keresztül (arabul)                       | 2026-11-05 |                            12,711 |

### Ha szeretnéd a legnézettebb videókat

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
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick automatizál</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> Teremtő                                     | Platform            | Közzétett  | Ismert nézetek |
| --: | -------------------------------------------------------------------------------- | ------------------- | ---------- | -------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram           | 2026-07-18 |      3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram           | 2026-08-05 |      1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube             | 2026-08-21 |      1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube             | 2026-07-26 |        785,126 |
|   5 | [a nyitott verem](https://www.instagram.com/reel/DaSs65mMrHk/)                   | Instagram           | 2026-07-02 |        692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok              | 2026-08-06 |        685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok              | 2026-07-29 |        620,400 |
|   8 | [nikotech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)        | TikTok              | 2026-08-09 |        610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube             | 2026-07-22 |        547,609 |
|  10 | [Nick automatizálja](https://www.youtube.com/shorts/fZIBK_4fKq8)                 | YouTube rövidnadrág | 2026-07-18 |        426,596 |

Az alkotói címek és feliratok saját maguk. Vannak, akik többet ígérnek, mint OmniRoute garanciákat; a szolgáltatói kvóták és feltételek határozzák meg, hogy valójában mit kap.

### Ha akarod a számokat

| <img width="2000" height="0" alt=""> platform |    Videók | Ismert nézetek |
| --------------------------------------------- | --------: | -------------: |
| YouTube                                       |     2,241 |     15,777,751 |
| Instagram                                     |       620 |     17,429,503 |
| TikTok                                        |       695 |     11,867,295 |
| **Teljes**                                    | **3,556** | **45,074,549** |

Pillanatkép 2026-12-06:** 3556 egyedi videó** (YouTube 2241 · TikTok 695 · Instagram 620),** 45 074 549 ismert megtekintés** ,** 2155 csatorna és profil** . A másolatokat a kanonikus URL egyesíti, megtartva a legmagasabb számot; azok a videók, amelyeknek még nincs megtekintési száma, nem számítanak bele. A gyűjtési idők platformonként változnak.

### Ha csináltál videót

**Készítettél videót a OmniRoute ról?** Nyisson meg egy [kérdést](https://github.com/cheaper-inference/OmniRoute/issues/new) vagy egy [vitát](https://github.com/cheaper-inference/OmniRoute/discussions) a linkkel, és mi hozzáadjuk ide.

<br/>

<br/>

<div align="center">

# Közösség és segítség

> Minden egy helyen — kövesse a karbantartót, csevegjen a közösséggel, vagy nyissa meg a problémát.

| Csatorna                                        | Hol/hogyan                                                                                                                       |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — kövesse a karbantartót         | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                        |
| 🐙**GitHub** — kövesse a kiadásokat és tippeket | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                 |
| 💬 **Discord**                                  | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                           |
| ✈️ **Telegram**                                 | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                           |
| 🟢**WhatsApp — 🌍 Globális**                    | [csatlakozz a csoporthoz](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                       |
| 🟢**WhatsApp — 🇧🇷 Brasil**                      | [entrar no grupo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                               |
| 🌍** Weboldal**                                 | [omniroute.online](https://omniroute.online)                                                                                     |
| 🌍**🌍StHub OmniRoute közösség (ingyenes)**     | [portál csok](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                             |
| 📦** Forráskód**                                | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                         |
| 🐛** Hiba bejelentése**                         | [probléma megnyitása](https://github.com/cheaper-inference/OmniRoute/issues) — csatolja `npm run system-info` kimenetet          |
| 🤝** Hozzájárul**                               | [CONTRIBUTING.md](CONTRIBUTING.md) · [Elágazás és kiadás modell](docs/ops/BRANCHING_MODEL.md) · Válasszon egy `good first issue` |
| 💚** Támogassa a projektet**                    | [Ways to support ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                           |

</div>

---

<br/>
<br/>

## Technológiai stack

Amire az OmniRoute épül, a [`package.json`](package.json) szerint, a `release/v3.8.55` ágon.

<table>
  <tr><th align="left">Réteg</th><th align="left">Technológia</th></tr>
  <tr><td nowrap><b>Futási környezet</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x a 22.22.2-es verziótól, valamint 24.x–26.x). A Bun 1.4.2 csak néhány buildszkript futtatásához és egy legjobb erőfeszítésű kompatibilitási útvonalhoz van rögzítve; nem támogatott futási környezet</td></tr>
  <tr><td nowrap><b>Nyelv</b></td><td>TypeScript 6 az alkalmazáshoz és a streamelési motorhoz (<code>src/</code> és <code>open-sse/</code>); a <code>omniroute</code> CLI a <code>bin/</code> könyvtárban ES-modulos JavaScript</td></tr>
  <tr><td nowrap><b>Keretrendszer</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, a beépített Keak CI UI Kit rendszerrel (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Adatbázis</b></td><td>SQLite WAL-naplózással a better-sqlite3-on keresztül, illesztőprogram-tartalék lánccal — 178 modul a <code>src/lib/db/</code> könyvtárban, 269 migráció</td></tr>
  <tr><td nowrap><b>Memória</b></td><td>SQLite FTS5 teljes szöveges keresés + int8-kvantált vektorbeágyazások típusos avulással; opcionális Qdrant</td></tr>
  <tr><td nowrap><b>Sémák</b></td><td>Zod 4 — API-szerződések, valamint az MCP-eszközök bemenetének és kimenetének érvényesítése</td></tr>
  <tr><td nowrap><b>Protokollok</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 eszköz) + A2A v0.3 (JSON-RPC 2.0 + SSE), A2A v1.0 klienskompatibilitással</td></tr>
  <tr><td nowrap><b>Streamelés</b></td><td>Server-Sent Events (SSE) + WebSocket-híd (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Tömörítés</b></td><td>15 beépített motor, többek között RTK, Caveman, LLMLingua-2 (alapértelmezés szerint ONNX, TinyBERT), headroom és OmniGlyph</td></tr>
  <tr><td nowrap><b>Hitelesítés &amp; biztonság</b></td><td>OAuth 2.0 (PKCE) + JWT + API-kulcsok + hatókörrel rendelkező MCP-hitelesítés · opcionális Entra ID-, OIDC- és TOTP-bejelentkezés · AES-256-GCM nyugalmi állapotban · DOMPurify</td></tr>
  <tr><td nowrap><b>Rejtőzködés</b></td><td>wreq-js — JA3 / JA4 TLS-ujjlenyomat-utánzás, 3 szintű proxy</td></tr>
  <tr><td nowrap><b>Hibatűrés</b></td><td>Szolgáltatói áramkörmegszakító, kapcsolati lehűlési idő, modellzárolás, exponenciális visszalépés, adaptív hozzáférésengedélyezés</td></tr>
  <tr><td nowrap><b>Naplózás</b></td><td>pino — strukturált JSON-naplók kéréskörnyezettel</td></tr>
  <tr><td nowrap><b>Tesztelés</b></td><td>Node.js tesztfuttató + Vitest + Playwright — több mint 9500 tesztfájl a <code>tests/</code> könyvtárban (egység-, integrációs, E2E-, biztonsági és ökoszisztéma-tesztek)</td></tr>
  <tr><td nowrap><b>Platformok</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · asztali (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — npm-közzététel Trusted Publishing (OIDC) használatával, valamint Docker Hub-rendszerképek kiadáskor</td></tr>
  <tr><td nowrap><b>Hivatkozások</b></td><td><a href="https://omniroute.online">Webhely</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Dokumentáció

A fordításokon kívül minden Markdown-fájl [`docs/`](docs/) -ban megtalálható az alábbiakban, valamint az adattárban máshol található dokumentumok (közreműködési útmutató, változásnapló, READMEs csomag, OpenAPI fájl). A kereshető index a [`docs/README.md`](docs/README.md). A 66 nyelvre készült fordítások [`docs/i18n/`](docs/i18n/README.md) nyelven vannak.

| Ha Ön…                                                         | <img width="2000" height="0" alt=""> Először olvassa el         | Ezután böngésszen                  |
| -------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------- |
| újak a OmniRoute                                               | [Dokumentációs index](docs/README.md)                           | [13 dokumentum](#docs-start)       |
| kiszolgálót telepítenek vagy üzemeltetnek                      | [Docker útmutató](docs/guides/DOCKER_GUIDE.md)                  | [24 dokumentum](#docs-deploy)      |
| szeretné szabályozni a kérések továbbítását                    | [Automatikus kombinált motor](docs/routing/AUTO-COMBO.md)       | [20 dokumentum](#docs-routing)     |
| nyomon szeretné követni a költést és a kvótát                  | [Költség- és ráfordításkövetés](docs/guides/COST_TRACKING.md)   | [10 dokumentum](#docs-usage)       |
| egy adott szolgáltatóhoz kapcsolnak                            | [Szolgáltatói hivatkozás](docs/reference/PROVIDER_REFERENCE.md) | [33 dokumentum](#docs-providers)   |
| tokeneket szeretne menteni, vagy kontextust szeretne hozzáadni | [Tömörítési útmutató](docs/compression/COMPRESSION_GUIDE.md)    | [11 dokumentum](#docs-compression) |
| használjon kódolóeszközt vagy az omniroute CLI                 | [CLI integrációk](docs/guides/CLI-INTEGRATIONS.md)              | [17 dokumentum](#docs-cli)         |
| a API ellen építkeznek                                         | [API Referencia](docs/reference/API_REFERENCE.md)               | [17 dokumentum](#docs-api)         |
| szeretné kiterjeszteni OmniRoute, vagy figyelni a forgalmát    | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)     | [16 dokumentum](#docs-extend)      |
| a felfelé irányuló forgalmat proxykon keresztül irányítja      | [Proxy útmutató](docs/ops/PROXY_GUIDE.md)                       | [6 dokumentum](#docs-network)      |
| felülvizsgálják a biztonságot                                  | [Biztonsági politika](SECURITY.md)                              | [17 dokumentum](#docs-security)    |
| szeretné megérteni a kódot                                     | [Építészet](docs/architecture/ARCHITECTURE.md)                  | [10 dokumentum](#docs-internals)   |
| szeretnének hozzájárulni                                       | [Hozzájárulás](CONTRIBUTING.md)                                 | [25 dokumentum](#docs-project)     |
| vagyonjegyeket keresnek                                        | [Zászló ikonok](docs/assets/flags/README.md)                    | [1 dokumentum](#docs-records)      |

<a id="docs-start"></a>

### Ha új vagy OmniRoute

Telepítse, csatlakoztassa az első szolgáltatót, és tanulja meg az irányítópultot. Téma:** Kezdő lépések** .

| Dokumentum                                                                  | <img width="2000" height="0" alt=""> Mit válaszol                                          | Fájl                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Dokumentációs index](docs/README.md)                                       | A teljes dokumentációs készlet navigálható indexe, szándék szerint csoportosítva           | `docs/README.md`                           |
| [Gyors üzembe helyezési útmutató](docs/getting-started/QUICK-START.md)      | Telepítse, csatlakoztasson egy jogosult szolgáltatót, és irányítsa IDE t OmniRoute re      | `docs/getting-started/QUICK-START.md`      |
| [Szolgáltatói útmutató](docs/getting-started/PROVIDERS-GUIDE.md)            | Mi az a szolgáltató, és hogyan lehet AI modelleket csatlakoztatni OmniRoute hez            | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Ingyenes szintek útmutató](docs/getting-started/FREE-TIERS-GUIDE.md)       | Hogyan működik a szolgáltató ingyenes hozzáférése, és hogyan kombinálhatja azt felelősen   | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Automatikus kombinálás útmutató](docs/getting-started/AUTO-COMBO-GUIDE.md) | Kezdő bevezető OmniRoute számára, hogy kérésenként válassza ki a modellt                   | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Webes cookie-szolgáltatók](docs/getting-started/WEB-COOKIE-GUIDE.md)       | Használjon AI szolgáltatást a meglévő böngészőmunkamenetén keresztül a API kulcs helyett   | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Self-Host Guide](docs/getting-started/SELF_HOST_GUIDE.md)                  | Öt perces önkiszolgáló üzembe helyezés Docker Compose segítségével                         | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Felhasználói kézikönyv](docs/guides/USER_GUIDE.md)                         | Szolgáltatók, kombók, CLI integráció és telepítés                                          | `docs/guides/USER_GUIDE.md`                |
| [Beállítási útmutató](docs/guides/SETUP_GUIDE.md)                           | Minden telepítési mód, CLI eszköz konfiguráció, MCP/A2A beállítás és időtúllépés hangolása | `docs/guides/SETUP_GUIDE.md`               |
| [Jellemzők Galéria](docs/guides/FEATURES.md)                                | Vizuális bemutató az összes műszerfali részről                                             | `docs/guides/FEATURES.md`                  |
| [Szintek](docs/guides/TIERS.md)                                             | Hogyan csoportosítják a szolgáltatókat három gazdasági rétegbe az útválasztáshoz           | `docs/guides/TIERS.md`                     |
| [Hibaelhárítás](docs/guides/TROUBLESHOOTING.md)                             | Gyakori problémák és javításaik, beleértve a telepítési figyelmeztetéseket                 | `docs/guides/TROUBLESHOOTING.md`           |
| [Eltávolítási útmutató](docs/guides/UNINSTALL.md)                           | Tiszta eltávolítás minden telepítési módhoz                                                | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Ha kiszolgálót telepít vagy üzemeltet

Futtassa OmniRoute laptopon, VPS, konténerplatformon vagy telefonon, és konfigurálja. Téma:** Telepítés, üzembe helyezés és konfigurálás** .

| <img width="2000" height="0" alt=""> dokumentum                    | Mit válaszol                                                                                           | Fájl                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| [Docker útmutató](docs/guides/DOCKER_GUIDE.md)                     | Docker run, Profilok összeállítása, Caddy HTTPS, alagutak és képcímkék                                 | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman útmutató](contrib/podman/README.md)                        | Podman Compose és Quadlet rendszerintegráció, SELinux megjegyzi                                        | `contrib/podman/README.md`                |
| [Fej nélküli Linux VPS köteg](contrib/vps/README.md)               | Futtassa a közzétett szerverképet egy Linux VPS -n az asztal nélkül                                    | `contrib/vps/README.md`                   |
| [Windows segítők](contrib/windows/README.md)                       | Kattintson duplán a szkriptekre OmniRoute futtatásához a Windows forráspénztárból                      | `contrib/windows/README.md`               |
| [VM telepítése](docs/ops/VM_DEPLOYMENT_GUIDE.md)                   | VM + nginx + Cloudflare telepítés, a végétől a végéig                                                  | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io telepítés](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)            | Telepítse a Fly.io webhelyre állandó tárolással                                                        | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes telepítés](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)    | Kustomize átfedések k3s és k8s, plusz Helm diagram                                                     | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Fej nélküli mód](docs/guides/HEADLESS.md)                         | Csak a `/v1/*` proxyt futtassa az irányítópult nélkül                                                  | `docs/guides/HEADLESS.md`                 |
| [Electron Desktop Guide](docs/guides/ELECTRON_GUIDE.md)            | Asztali alkalmazás Windows, macOS és Linux számára                                                     | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron alkalmazás forrása](electron/README.md)                  | Az asztali borító felépítése és csomagolása                                                            | `electron/README.md`                      |
| [Termux útmutató](docs/guides/TERMUX_GUIDE.md)                     | Futtassa OmniRoute fej nélküli szerverként Androidon                                                   | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA útmutató](docs/guides/PWA_GUIDE.md)                           | Telepítse az irányítópultot progresszív webalkalmazásként                                              | `docs/guides/PWA_GUIDE.md`                |
| [Helyi Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)        | OmniRoute a Docker miközben Ollama fut a gazdagépen                                                    | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](docs/guides/DOCKER_MODEL_RUNNER.md)          | Használja Docker Model Runnert helyi szolgáltatóként                                                   | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Böngészőbejelentkezési tároló](docker/vnc-browser/README.md)      | Elszigetelt böngésző azoknak a szolgáltatóknak, akiknek interaktív webes bejelentkezésre van szükségük | `docker/vnc-browser/README.md`            |
| [Távoli mód](docs/guides/REMOTE-MODE.md)                           | Vezessen egy távoli OmniRoute a laptop CLI hatókörű tokenekkel                                         | `docs/guides/REMOTE-MODE.md`              |
| [Alagutak útmutató](docs/ops/TUNNELS_GUIDE.md)                     | Tegye nyilvánosan a helyi szervert alagutakon keresztül                                                | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis gyártási konfiguráció](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Opcionális Redis gyorsítótárak, affinitás és többpéldányos beállításokhoz                              | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Adatbázis útmutató](docs/ops/DATABASE_GUIDE.md)                   | Séma, migráció és adatbázis-műveletek                                                                  | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                       | Hogyan oldható meg a SQLite illesztőprogram indításkor                                                 | `docs/ops/SQLITE_RUNTIME.md`              |
| [Környezeti változók](docs/reference/ENVIRONMENT.md)               | Minden `.env` változó és az alapértelmezett                                                            | `docs/reference/ENVIRONMENT.md`           |
| [Jellemző zászlók](docs/reference/FEATURE_FLAGS.md)                | Futásidejű kapcsolók és azok megváltoztatása                                                           | `docs/reference/FEATURE_FLAGS.md`         |
| [Menedzsment hitelesítés](docs/guides/MANAGEMENT-AUTH.md)          | A négy hitelesítő adatcsalád, amely engedélyezheti a kezelési útvonalakat                              | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n útmutató](docs/guides/I18N.md)                               | 67 nyelvű támogatás, fordítási munkafolyamat és RTL                                                    | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Ha szabályozni szeretné a kérések továbbítását

Kombók, stratégiák, visszaesések és a három rugalmassági mechanizmus. Téma:** Útválasztás, kombók és rugalmasság** .

| <img width="2000" height="0" alt=""> dokumentum                                     | Mit válaszol                                                                                       | Fájl                                            |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Automatikus kombinált motor](docs/routing/AUTO-COMBO.md)                           | Pontozási tényezők, stratégiák, módcsomagok és öngyógyítás                                         | `docs/routing/AUTO-COMBO.md`                    |
| [Előfizetés első útválasztás](docs/routing/SUBSCRIPTION_LADDER.md)                  | Részesítse előnyben a csomagban foglalt kapcsolatokat a fizetősek előtt                            | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                | Minden olyan célpontot elutasítani, amely nem igazolhatóan ingyenes                                | `docs/routing/STRICT_ZERO_COST.md`              |
| [Kvótamegosztó motor](docs/routing/QUOTA_SHARE.md)                                  | Ossza meg egy megosztott fiók időalapú kvótáját kulcsok között                                     | `docs/routing/QUOTA_SHARE.md`                   |
| [API-kulcs csatlakozási preferencia](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | Minden projektet a saját elsődleges fiókjába irányítson vissza tartalékkal                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Modell expozíció allow/deny lista](docs/routing/MODEL_EXPOSURE_LIST.md)            | Válassza ki, hogy `/v1/models` mely modelleket hirdeti                                             | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Modell Intelligencia](docs/routing/MODEL_INTELLIGENCE.md)                          | Tömegből származó ELO minőségű jel, amelyet az útválasztás használ                                 | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Indoklási útválasztás](docs/routing/REASONING_ROUTING.md)                          | A szükségletek érvelésének megfelelően szabályozza                                                 | `docs/routing/REASONING_ROUTING.md`             |
| [Érvelés visszajátszása](docs/routing/REASONING_REPLAY.md)                          | Játsszon újra érvelési tartalmat azoknak a szolgáltatóknak, akik ezt igénylik a következő körökben | `docs/routing/REASONING_REPLAY.md`              |
| [Determinisztikus útválasztás](docs/routing/DETERMINISTIC_ROUTING.md)               | Determinisztikus stratégiák a saját hosztolt bejegyzéshez                                          | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Saját házigazda OpenAI bejegyzés](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)        | Irányítsa `/v1/chat/completions` saját OpenAI-kompatibilis szervereire                             | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Érvényes üres kanyarok](docs/routing/EMPTY_TURNS.md)                               | Hogyan őrzik meg az asszisztens fordulatait látható szöveg nélkül                                  | `docs/routing/EMPTY_TURNS.md`                   |
| [Káosz mód](docs/guides/CHAOS-MODE.md)                                              | Egy feladat elküldése több szolgáltatónak egyszerre                                                | `docs/guides/CHAOS-MODE.md`                     |
| [Gondolkodó költségvetés](docs/guides/THINKING_BUDGET.md)                           | Írja át az ügyfél gondolkodási és érvelési paramétereit a szolgáltatók felé vezető úton            | `docs/guides/THINKING_BUDGET.md`                |
| [Rugalmassági útmutató](docs/architecture/RESILIENCE_GUIDE.md)                      | Megszakító, csatlakozási hűtés és modellzár                                                        | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptív útválasztás](docs/architecture/ADAPTIVE_ROUTING.md)                        | Események útvonaltervezése, minőségi visszajelzés és magyarázhatóság                               | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Belépő sávok](docs/architecture/admission-lanes.md)                                | A két sávos rendszer, milyen kapuk és hol jelentenek                                               | `docs/architecture/admission-lanes.md`          |
| [Útválasztási szabályzat](docs/OMNIROUTE_ROUTING_POLICY.md)                         | Az elosztási, állapot-, kvóta- és késleltetési szabályok érvényességének sorrendje                 | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Szolgáltató feladatátvétele](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                  | Hogyan osztályozzák a hibákat az újrapróbálkozási döntések előtt                                   | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Allokációs átadás](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                           | Elosztás a szolgáltatói kvótával szemben                                                           | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Ha nyomon szeretné követni a költést és a kvótát

Költségbecslés, kvótakövetés, csapatköltségvetések és szabadszintű adatok. Téma:** Felhasználás, kvóta és költség** .

| <img width="2000" height="0" alt=""> dokumentum                                 | Mit válaszol                                                                          | Fájl                                       |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Költség- és ráfordításkövetés](docs/guides/COST_TRACKING.md)                   | Hogyan történik a kérelem költségének becslése, rögzítése és jelentése                | `docs/guides/COST_TRACKING.md`             |
| [Használat, kvóta és ráfordítás](docs/guides/USAGE_QUOTA_GUIDE.md)              | Használati elemzés, kvótakártyák és kulcsonkénti korlátok                             | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Csapatköltséghelyek](docs/guides/TEAM_COST_CENTERS.md)                         | Csoportosítsa a kulcsokat egy számlázási tulajdonos alá, megosztott költségkeretekkel | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Kulcssablonok](docs/guides/KEY-TEMPLATES.md)                                   | Újrafelhasználható, titokmentes pillanatképek API kulcs beállításairól                | `docs/guides/KEY-TEMPLATES.md`             |
| [Gyorsítótárazott beviteli jelentés](docs/ops/CACHED_INPUT_REPORTING.md)        | Hogyan jelennek meg a gyorsítótár-olvasási tokenek az elemzésben                      | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Kvóta telemetria](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                           | Szolgáltatói kvóta telemetria versus könyvelés                                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Ingyenes szintek és ingyenes token költségvetés](docs/reference/FREE_TIERS.md) | 33 pool publikált kvótával és 343 katalógussor ingyenes hozzáféréssel                 | `docs/reference/FREE_TIERS.md`             |
| [Ingyenes szolgáltatói rangsor](docs/guides/FREE_PROVIDER_RANKINGS.md)          | Arena ELO rangsor és valós forgalom megbízhatóság ingyenes szolgáltatók számára       | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Megfigyelés és megfigyelhetőség](docs/ops/MONITORING_GUIDE.md)                 | Egészségügyi végpontok, metrikák és naplók                                            | `docs/ops/MONITORING_GUIDE.md`             |
| [Monitoring és költségek navigáció](docs/architecture/MONITORING_SECTIONS.md)   | A monitoring és költségoldalak felépítése                                             | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Ha egy adott szolgáltatóhoz csatlakozik

Szolgáltatói katalógus és útmutatók speciális beállításokkal rendelkező szolgáltatók számára. Téma:** Szolgáltatók** .

| <img width="2000" height="0" alt=""> dokumentum                                     | Mit válaszol                                                                             | Fájl                                               |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Szolgáltatói hivatkozás](docs/reference/PROVIDER_REFERENCE.md)                     | Generált katalógus minden regisztrált szolgáltatóról                                     | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Eltávolított szolgáltatók](docs/reference/REMOVED_PROVIDERS.md)                    | A szolgáltatók üzemeltetőjük kérésére eltávolították                                     | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Szolgáltatói beépülő modulok jegyzéke](docs/reference/PROVIDER_PLUGIN_MANIFEST.md) | JSON-biztonságos szolgáltatói képességjegyzék                                            | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude kód (OAuth)](docs/providers/CLAUDE_CODE.md)                                 | A Claude modellek kiszolgálása Claude Code fiókon keresztül                              | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude kód beállítási token](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)            | Csatlakozás `claude setup-token` tokennel                                                | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                          | OpenAI-formátumú kérések hitelesített claude.ai munkameneten keresztül                   | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT web (Codex)](docs/providers/CHATGPT_WEB.md)                                | A Bridge Codex Responses ChatGPT weben keresztül történik                                | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web állandó CDP profil](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)         | Használjon újra egy állandó Chrome DevTools profilt                                      | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server szolgáltató](docs/guides/CODEX-APP-SERVER-PROVIDER.md)            | OpenAI Codex használatának két módja OmniRoute között                                    | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                  | Kísérleti Copilot szolgáltató és a szabályzattal kapcsolatos figyelmeztetések            | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                             | OpenAI-formátumú kérések Microsoft 365 Copilot n keresztül                               | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API kulcs és CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                 | Tedd Cursor OmniRoute mögé IDE munkamenet nélkül                                         | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor a Docker](docs/providers/CURSOR-DOCKER.md)                                  | Cursor szolgáltató beállítása, amikor OmniRoute tárolóban fut                            | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor képgenerálás](docs/providers/CURSOR_IMAGE.md)                               | Cursor terv képek a `/v1/images/generations`                                             | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed a Docker](docs/providers/ZED-DOCKER.md)                                        | Zed fiók importálása, amikor OmniRoute egy tárolóban fut                                 | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity beépítés](docs/guides/ANTIGRAVITY-ONBOARDING.md)                       | Csatlakoztassa Google One AI (Antigravity) fiókokat                                      | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro beállítás](docs/guides/KIRO_SETUP.md)                                         | Adjon hozzá Kiro (AWS által hosztolt kódolási asszisztens) fiókokat                      | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                        | Állítsa be a AgentRouter Anthropic kompatibilis relét                                    | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba és Qwen családok](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)        | Hogyan oszlik fel a Alibaba és Qwen szolgáltató család                                   | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                  | Útvonal ChatPlayground Azure, LMSYS és Perplexity végpontjain keresztül                  | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](docs/providers/DEMON_ROUTE.md)                                        | Külső üzemeltetésű OpenAI-kompatibilis átjáró                                            | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax kód](docs/providers/MINIMAX_CODE.md)                                       | A csevegés irányítása a felügyelt MiniMax -előfizetési átjárón keresztül                 | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate és Cerebrium](docs/providers/REPLICATE-CEREBRIUM.md)                     | Chat-szolgáltatók hozzáadva a Free-LLM könyvtárból                                       | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok OAuth média készítése](docs/providers/grok-cli-media.md)                      | Képek, videók és beszéd a Grok Build kapcsolaton keresztül                               | `docs/providers/grok-cli-media.md`                 |
| [Grok képgenerálás](docs/guides/GROK_IMAGES.md)                                     | Grok képek a `/v1/images/generations`                                                    | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode képbemenet](docs/ops/ZCODE_IMAGES.md)                                        | Natív képblokkok a ZCode végrehajtóhoz                                                   | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude híd](docs/DEVIN_CLAUDE_BRIDGE.md)                                     | Futtassa a valódi Claude kód futtatókörnyezetét OmniRouteAnthropic végpontján keresztül  | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal natív APIs](docs/integrations/FAL_NATIVE.md)                                   | Opt-in fal multimodális APIs modell                                                      | `docs/integrations/FAL_NATIVE.md`                  |
| [Egyedi JSON API csomópontok](docs/guides/CUSTOM_JSON_API.md)                       | Csatlakoztasson JSON végpontokat, amelyek nem beszélik a OpenAI formátumot               | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Import szolgáltatók CSV vagy JSON](docs/providers/CSV-IMPORT.md)                   | Hozzon létre sok API-kulcs kapcsolatot egy fájlból                                       | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync bővítmény](docs/guides/SESSION-SYNC-EXTENSION.md)             | Tartsa szinkronban a webszolgáltató munkameneteit                                        | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Session Sync bővítményforrás](contrib/session-sync/README.md)                      | Chrome-bővítmény és visszacsatolási híd, amelyek szinkronizálják a munkamenet-cookie-kat | `contrib/session-sync/README.md`                   |
| [Egyéni modell érvényesítése](docs/guides/MODEL-VALIDATION.md)                      | `omniroute models test-add` modell hozzáadása előtt                                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Ha tokeneket szeretne menteni vagy kontextust szeretne hozzáadni

Gyors tömörítési motorok, környezeti források és állandó memória. Téma:** Tömörítés, kontextus és memória** .

| <img width="2000" height="0" alt=""> dokumentum                                | Mit válaszol                                                                     | Fájl                                             |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Tömörítési útmutató](docs/compression/COMPRESSION_GUIDE.md)                   | Üzemmódok, triggerek és a proaktív tömörítési folyamat                           | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Kompressziós motorok](docs/compression/COMPRESSION_ENGINES.md)                | Motorszerződések, egymásra helyezett csővezetékek és dashboard/API/MCP felületek | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK tömörítés](docs/compression/RTK_COMPRESSION.md)                           | Parancs-kimenet tömörítés, szűrők és nyers kimenet helyreállítás                 | `docs/compression/RTK_COMPRESSION.md`            |
| [Tömörítési szabályok formátuma](docs/compression/COMPRESSION_RULES_FORMAT.md) | JSON szabálycsomag sémák a Caveman és RTK számára                                | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Tömörítési nyelvi csomagok](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)   | Nyelvfelismerés és Caveman szabálycsomag készítése                               | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [A tömörítés kiterjesztése](docs/compression/EXTENDING_COMPRESSION.md)         | Adja hozzá saját motorját vagy lépcsőjét a csővezetékhez                         | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegált kontextusszerkesztés](docs/compression/CONTEXT_EDITING.md)           | Csak Claude kontextuskezelés delegálva a Anthropic-hoz                           | `docs/compression/CONTEXT_EDITING.md`            |
| [Memória](docs/frameworks/MEMORY.md)                                           | Állandó társalgási memória FTS5 és vektorokkal                                   | `docs/frameworks/MEMORY.md`                      |
| [Helyi korpusz kontextus](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)             | A szövegfájlok egy jóváhagyott könyvtárát tegye kontextusként                    | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion összefüggésben](docs/frameworks/NOTION_CONTEXT.md)                     | Használjon Notion munkaterületet kontextusforrásként                             | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian összefüggésben](docs/frameworks/OBSIDIAN_CONTEXT.md)                 | Használjon Obsidian tárolót kontextusforrásként                                  | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Ha kódoló eszközt vagy az omniroute CLI használ

Konfigurálja CLIs kódolást és a szerkesztőket, és használja a `omniroute` parancsot. Téma:**CLI eszközök és kódoló szerek** .

| <img width="2000" height="0" alt=""> dokumentum                              | Mit válaszol                                                               | Fájl                                          |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------- |
| [CLI integrációk](docs/guides/CLI-INTEGRATIONS.md)                           | `setup-*`, `configure` és `run` minden támogatott eszközhöz                | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools hivatkozás](docs/reference/CLI-TOOLS.md)                          | Eszközönkénti beállítási megjegyzések CLIs kódolásához és a szerkesztőkhöz | `docs/reference/CLI-TOOLS.md`                 |
| [Claude kód konfiguráció](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Mutasson Claude kódot egy helyi vagy távoli OmniRoute-re                   | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI konfiguráció](docs/guides/CODEX-CLI-CONFIGURATION.md)             | Használja a Codex CLI OmniRoute háttérként                                 | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integráció](docs/frameworks/OPENCODE.md)                           | Hogyan olvassa OpenCode OmniRoute katalógusát                              | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 plugin](docs/guides/OPENCODE-V2-PLUGIN.md)                      | Telepítse és konfigurálja `@omniroute/opencode-plugin-v2`                  | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 csomag](@omniroute/opencode-plugin-v2/README.md)         | README csomag a OpenCode v2 beépülő modulhoz                               | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin csomag](@omniroute/opencode-plugin/README.md)               | A README csomag a OpenCode v1 beépülő modulhoz                             | `@omniroute/opencode-plugin/README.md`        |
| [nyílt kód-szolgáltató csomag](@omniroute/opencode-provider/README.md)       | Legacy konfigurációs generátor OpenCode                                    | `@omniroute/opencode-provider/README.md`      |
| [OpenCode munkamenet-azonosság](docs/reference/OPENCODE-SESSION-IDENTITY.md) | Hogyan történik OpenCode beszélgetési azonosítók megőrzése a körökben      | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS kód Copilot chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | OmniRoute modellek a VS Code natív Copilot csevegésválasztójában           | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](docs/guides/CLI-COMPANION.md)                                | Csak másolható kísérő műszerfal a CLI hoz                                  | `docs/guides/CLI-COMPANION.md`                |
| [CLI modell katalógus](docs/guides/CLI-MANUAL-MODELS.md)                     | Olvassa el a katalógust, és kezelje a kézi modell metaadatokat a CLI       | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI indítási szerződések](docs/guides/CLI-LAUNCH-CONTRACTS.md)              | Megosztott jegyzék CLI azonosítókhoz, az indításhoz és a konfigurációhoz   | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI füsttesztek](docs/guides/CLI-SMOKE-TESTS.md)                            | Elszigetelt kábelköteg a beépített CLIs kódoláshoz                         | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI konfigurációs előnézetek](docs/security/CLI-CONFIGURATION.md)           | A konfigurációs előnézetek és az írások engedélyezése                      | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI gépazonosító token](docs/security/CLI_TOKEN.md)                         | Hogyan hitelesítik CLI parancsokat a API helyi felügyelethez               | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Ha a API ellen építkezel

HTTP API, OpenAPI, MCP, A2A, ACP és felhőügynökök. Téma:**APIs és ügynök protokollok** .

| <img width="2000" height="0" alt=""> dokumentum                            | Mit válaszol                                                              | Fájl                                       |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------ |
| [API Referencia](docs/reference/API_REFERENCE.md)                          | Nyilvános `/v1` felület és a leggyakrabban használt felügyeleti végpontok | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI spec](docs/openapi.yaml)                                          | Géppel olvasható OpenAPI 3.1 specifikáció                                 | `docs/openapi.yaml`                        |
| [OpenAI kompatibilitás](docs/reference/OPENAI_COMPATIBILITY.md)            | Az OpenAI-alakú kliens API at `/v1`                                       | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Beágyazások runbook](docs/reference/EMBEDDINGS.md)                        | Üzemeltetői megjegyzések `POST /v1/embeddings` hoz                        | `docs/reference/EMBEDDINGS.md`             |
| [Példák a gyorsindítási kódra](examples/quickstart/README.md)              | Python, Node.js, PHP és cURL szkriptek másolása és beillesztése           | `examples/quickstart/README.md`            |
| [Relay backend stratégia](docs/reference/RELAY_BACKEND_STRATEGY.md)        | A `/api/v1/relay/chat/completions` három relémódja                        | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relé hibaelhárítás](docs/reference/RELAY_TROUBLESHOOTING.md)              | Vercel, Deno és Cloudflare relé problémák                                 | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP szerver útmutató](docs/frameworks/MCP-SERVER.md)                      | Telepítés, szállítás és a 110-es szerszám referencia                      | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Szerver README](open-sse/mcp-server/README.md)                        | 110 MCP eszköz, IDE konfiguráció, Python/TS/Go kliens                     | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                      | Document-to-Markdown MCP szerver integráció                               | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Integrációs index](docs/integrations/README.md)                           | OmniRoute val integrálható külső szolgáltatások és eszközök               | `docs/integrations/README.md`              |
| [A2A szerver útmutató](docs/frameworks/A2A-SERVER.md)                      | Ügynökkártya, feladatok, készségek és streaming                           | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Szerver README](src/lib/a2a/README.md)                                | JSON-RPC 2.0 protokoll, készségek és feladatkezelés                       | `src/lib/a2a/README.md`                    |
| [Ügynöki protokollok útmutatója](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Mikor érdemes A2A, ACP vagy felhő ügynököket használni                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                              | Agent Client Protocol nyilvántartás és CLI indítók                        | `docs/frameworks/ACP.md`                   |
| [Felhőügynökök](docs/frameworks/CLOUD_AGENT.md)                            | Hangszerelje Codex Cloud, Cursor, Devin és Jules                          | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                              | IDE ügynök HTTPS forgalmának átirányítása OmniRoute keresztül             | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Ha OmniRoute akarsz bővíteni, vagy figyelni a forgalmát

Beépülő modulok, készségek, beágyazott szolgáltatások, webhookok, exportok és stúdiók. Téma:** Bővítse és figyelje meg** .

| <img width="2000" height="0" alt=""> dokumentum                     | Mit válaszol                                                              | Fájl                                     |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)         | Önálló kiszolgálóbővítmények és telepítésük                               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI plugin rendszer](docs/frameworks/PLUGINS.md)                   | Bővítse ki a `omniroute` CLI `omniroute-cmd-*` bővítményekkel             | `docs/frameworks/PLUGINS.md`             |
| [SDK beépülő modul](docs/frameworks/PLUGIN_SDK.md)                  | Plugin API hivatkozás                                                     | `docs/frameworks/PLUGIN_SDK.md`          |
| [Példa a Langfuse bővítményre](examples/plugins/langfuse/README.md) | Langfuse nyomok kibocsátása minden irányított befejezéshez                | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                       | Újrafelhasználható lehetőségek modellek és kezelők számára                | `docs/frameworks/SKILLS.md`              |
| [Ügynöki készségek katalógusa](docs/frameworks/AGENT-SKILLS.md)     | SKILL.md fájlok, amelyek megtanítják az ügynököket OmniRoute használatára | `docs/frameworks/AGENT-SKILLS.md`        |
| [Beágyazott szolgáltatások](docs/frameworks/EMBEDDED-SERVICES.md)   | Oldalkocsis szerszámok, amelyeket OmniRoute telepít és felügyel           | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router háttérrendszerek](docs/architecture/ROUTER_BACKENDS.md)     | Szerződés natív, Bifrost, CLIProxy és egyéb háttérprogramokhoz            | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                             | HTTP webhookok platformeseményekről                                       | `docs/frameworks/WEBHOOKS.md`            |
| [Napló exportálása](docs/frameworks/LOG-EXPORT.md)                  | A hívásnaplók folyamatos exportálása az analitikai üzletekbe              | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                   | Összehasonlító útválasztás és modellminőség                               | `docs/frameworks/EVALS.md`               |
| [Közlekedési felügyelő](docs/frameworks/TRAFFIC_INSPECTOR.md)       | LLM-tudatos HTTPS forgalom hibakereső                                     | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Játszótéri stúdió](docs/frameworks/PLAYGROUND_STUDIO.md)           | A műszerfali játszótér                                                    | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)       | Internetes keresés és szolgáltatók lekérése egy stúdióban                 | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                   | Feliratkozás aláírt ingyenes modell katalógusfedvény                      | `docs/frameworks/RADAR.md`               |
| [Gamification](docs/frameworks/GAMIFICATION.md)                     | Helyi XP, sorozatok és ranglisták                                         | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Ha a felfelé irányuló forgalmat proxykon keresztül irányítja

Kimenő proxy-k, proxykészletek és kilépési vezérlők. Téma:** Proxy-k és hálózat** .

| <img width="2000" height="0" alt=""> dokumentum                      | Mit válaszol                                                   | Fájl                                 |
| -------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------ |
| [Proxy útmutató](docs/ops/PROXY_GUIDE.md)                            | HTTP, HTTPS és SOCKS5 proxyk az upstream forgalomhoz           | `docs/ops/PROXY_GUIDE.md`            |
| [Megnevezett tömeges proxyimportálás](docs/ops/PROXY_BULK_IMPORT.md) | Illesszen be egyszerre több megnevezett proxyt                 | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy hasznos teherforgalom](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)     | Proxy-nkénti feltöltési és letöltési hasznos terhelésszámlálók | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Helyi proxy-mag konfiguráció](docs/routing/PROXY_CORE_CONFIG.md)    | Helyi alapkonfiguráció létrehozása előfizetésből               | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Ingyenes proxy API](docs/reference/FREE_PROXIES_API.md)             | A gondozott ingyenes proxy pool és API                         | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP családpolitika](docs/security/EGRESS_POLICY.md)           | IPv4 vagy IPv6 kényszerítése proxynként                        | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Ha felülvizsgálja a biztonságot

Hitelesítés, védőkorlátok, edzés és ellátási lánc. Téma:** Biztonság és megfelelés** .

| <img width="2000" height="0" alt=""> dokumentum                          | Mit válaszol                                                              | Fájl                                      |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------- | ----------------------------------------- |
| [Biztonsági politika](SECURITY.md)                                       | Sebezhetőségi jelentés és támogatott verziók                              | `SECURITY.md`                             |
| [Védőkorlátok](docs/security/GUARDRAILS.md)                              | PII, azonnali befecskendezés és modalitás védőkorlátok                    | `docs/security/GUARDRAILS.md`             |
| [Következtetés auth testtartás](docs/security/INFERENCE_AUTH_POSTURE.md) | `/v1/models` és a következtetési végpontok kapuzása                       | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Engedélyezési útmutató](docs/architecture/AUTHZ_GUIDE.md)               | Útvonaltudatos, sikertelenül lezárt engedélyezési folyamat                | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Útvonalőrségi szintek](docs/security/ROUTE_GUARD_TIERS.md)              | A kezelési útvonalak három védelmi szintje                                | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](docs/security/ENTRA_SSO.md)                               | Microsoft Entra ID tokenek a API ügyfélhez                                | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                            | Melyik böngészőforrás olvashatja a válaszokat                             | `docs/security/CORS.md`                   |
| [Megfelelés és ellenőrzés](docs/security/COMPLIANCE.md)                  | Az adminisztratív és szolgáltatói tevékenységek auditálási feljegyzései   | `docs/security/COMPLIANCE.md`             |
| [Stealth Guide](docs/security/STEALTH_GUIDE.md)                          | TLS és fejléc ujjlenyomat kezelése                                        | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY visszafejteni](docs/security/MITM-TPROXY-DECRYPT.md)        | Átlátszó rögzítés CLIs amely figyelmen kívül hagyja a proxy beállításokat | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Felismerés tiltása](docs/security/BAN_DETECTION.md)                     | A fióktiltások észlelése az upstream hibákból                             | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                      | A kulcsszó alapú tartalomszűrő az ügynökrouter upstream-jén               | `docs/security/AGENTROUTER_WAF.md`        |
| [Hiba a fertőtlenítésben](docs/security/ERROR_SANITIZATION.md)           | Tartsa távol a veremnyomokat a válaszoktól                                | `docs/security/ERROR_SANITIZATION.md`     |
| [Nyilvános hitelesítő adatok](docs/security/PUBLIC_CREDS.md)             | A nyilvános upstream OAuth értékek beágyazása                             | `docs/security/PUBLIC_CREDS.md`           |
| [Ellátási lánc](docs/security/SUPPLY_CHAIN.md)                           | Származási és integritási kapuk npm és Docker számára                     | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev megállapításai](docs/security/SOCKET_DEV_FINDINGS.md)        | Fenntartói tanúsítvány az ellátási lánc megállapításaihoz                 | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS biztonsági alapvonal](docs/security/LTS_SECURITY_BASELINE.md)       | Biztonsági előkészítés a v3.9.x LTS vonalhoz                              | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Ha meg akarod érteni a kódot

A rendszer összeállítása és megváltoztatása. Téma:** Építészet és belső terek** .

| <img width="2000" height="0" alt=""> dokumentum                              | Mit válaszol                                                  | Fájl                                                |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------- |
| [Építészet](docs/architecture/ARCHITECTURE.md)                               | Rendszer architektúra, adatáramlás és belsők                  | `docs/architecture/ARCHITECTURE.md`                 |
| [Kódbázis dokumentáció](docs/architecture/CODEBASE_DOCUMENTATION.md)         | Az adattárban található tartalom bemutatása                   | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Tárhelytérkép](docs/architecture/REPOSITORY_MAP.md)                         | Ahol a kód egyes részei élnek                                 | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse architektúra](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)            | A streaming motor munkaterülete                               | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Módosítási forgatókönyvek](docs/architecture/MODIFICATION_SCENARIOS.md)     | Lépésről lépésre receptek a gyakori változásokhoz             | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Tervező rendszer](docs/architecture/DESIGN_SYSTEM.md)                       | Vizuális identitás és a forgalmazott UI készlet               | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Perzisztencia határ ADR](docs/architecture/persistence-backend-boundary.md) | Csatlakoztatható kitartás `src/lib/db/` mögött                | `docs/architecture/persistence-backend-boundary.md` |
| [Klaszter döntések](docs/architecture/cluster-decisions.md)                  | Javaslat opcionális oldalkocsi-profilokra                     | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternatívák](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)    | Funkciók összehasonlítása más nyílt forráskódú útválasztókkal | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramok](docs/diagrams/README.md)                                         | Sellő források és exportált SVGs                              | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Ha szeretnél hozzájárulni

Hogyan kerül a munka a projektbe, és hogyan vágják le a kiadásokat. Téma:** Hozzájárulás, minőség és kiadások** .

| <img width="2000" height="0" alt=""> dokumentum                                | Mit válaszol                                                 | Fájl                                             |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------ |
| [Hozzájárulás](CONTRIBUTING.md)                                                | Fejlesztési beállítások és irányelvek                        | `CONTRIBUTING.md`                                |
| [Magatartási kódex](CODE_OF_CONDUCT.md)                                        | Közreműködő Szövetség                                        | `CODE_OF_CONDUCT.md`                             |
| [Változásnapló](CHANGELOG.md)                                                  | Verziónkénti megjelenési előzmények                          | `CHANGELOG.md`                                   |
| [Útiterv](ROADMAP.md)                                                          | Tervezett mérföldkövek a v3.9.0 LTS ig és tovább             | `ROADMAP.md`                                     |
| [Fejlesztői környezet](docs/DEVELOPER-ENVIRONMENT.md)                          | Helyi `.env` viselkedés és titkok a fejlesztés során         | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Hozzájárulás arany ösvény](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)              | A legkisebb megbízható fejlesztési hurok egy PR számára      | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Elágazás és kiadás modell](docs/ops/BRANCHING_MODEL.md)                       | Hol van PRs cél, és mit jelent `main` és a címkék            | `docs/ops/BRANCHING_MODEL.md`                    |
| [Munkafa elkülönítése](docs/ops/WORKTREE_ISOLATION.md)                         | Feladatonként egy munkafa és egy ág                          | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Kemény szabályok](docs/ops/HARD_RULES_DETAIL.md)                              | A projekt szigorú szabályainak teljes szövege és indoklása   | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Elágazásvédelem a fő számára](docs/ops/BRANCH_PROTECTION_MAIN.md)             | Szükséges védelmi beállítások                                | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni sor](docs/ops/OMNI_QUEUE.md)                                             | A projekt saját egyesítési sora                              | `docs/ops/OMNI_QUEUE.md`                         |
| [Vonat runbook egyesítése](docs/ops/MERGE_TRAIN.md)                            | Egyesítési várólista és kézi összevonási-vonatolási eljárás  | `docs/ops/MERGE_TRAIN.md`                        |
| [Továbbító integrációs sor](docs/ops/RELAY_INTEGRATION_QUEUE.md)               | Feliratkozási sor szabály előre összeállított integrációkhoz | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Minőségi kapuk](docs/architecture/QUALITY_GATES.md)                           | Minden CI minőségi kapu                                      | `docs/architecture/QUALITY_GATES.md`             |
| [Minőségi kapu játékkönyv](docs/ops/QUALITY_GATE_PLAYBOOK.md)                  | Értékelési és replikációs útmutató a kapurendszerhez         | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Minőségbiztosítási szerződés](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Az átadás-átvételi jelentés változatos formátuma             | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Lefedettségi terv](docs/ops/COVERAGE_PLAN.md)                                 | Tesztlefedettségi stratégia                                  | `docs/ops/COVERAGE_PLAN.md`                      |
| [Figyelmeztetések létrehozása](docs/ops/BUILD_WARNINGS.md)                     | Várható összeállítási figyelmeztetések és Bun hibaelhárítás  | `docs/ops/BUILD_WARNINGS.md`                     |
| [Kiadási ellenőrzőlista](docs/ops/RELEASE_CHECKLIST.md)                        | Kiadás előtti érvényesítési lépések                          | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Zöld](docs/ops/RELEASE_GREEN.md)                                      | Tartsa meg a sort, és engedje el az ágat zölden              | `docs/ops/RELEASE_GREEN.md`                      |
| [Kiadási stratégia](docs/ops/RELEASE_STRATEGY.md)                              | LTS sín, csatornák és címkék                                 | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                                 | A karbantartó döntési ellenőrző listája a v3.8.59 végén      | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Teljesítmény alapértéke](docs/ops/PERF_BASELINE.md)                           | Reprodukálható alapteljesítmény a LTS sínhez                 | `docs/ops/PERF_BASELINE.md`                      |
| [Homologációs csomag](docs/ops/HOMOLOGATION.md)                                | Valódi környezeti E2E érvényesítés                           | `docs/ops/HOMOLOGATION.md`                       |
| [Futódoboz műveletei](docs/ops/RUNNER_BOX.md)                                  | Önkiszolgáló CI futóműveletek                                | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Ha eszközjegyeket keres

Megjegyzések a `docs/` ban tárolt képelemekkel kapcsolatban. Téma:** Működési nyilvántartások** .

| Dokumentum                                   | <img width="2000" height="0" alt=""> Mit válaszol | Fájl                          |
| -------------------------------------------- | ------------------------------------------------- | ----------------------------- |
| [Zászló ikonok](docs/assets/flags/README.md) | A nyelvválasztó által használt országjelzők       | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Kiemelt közreműködők

> OmniRoute egy szenvedélyes nyílt forráskódú közösség alakítja. Ezek a személyek kivételes hozzájárulást tettek, amelyek közvetlenül befolyásolják a projekt minőségét, stabilitását és elérhetőségét.** Köszönöm.**

### Külső közreműködők egyesített lekérési kérelmekkel

<table>
  <tr><th align="center">Rang</th><th align="left">Hozzájáruló</th><th align="center">Egyesített PRs</th><th align="right">~ Változott sorok</th></tr>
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
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>derű-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>woodsonl</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>A népszámlálás 2026-11-16 15:55:12 UTC <code>release/v3.8.54</code> n, és a későbbi összevonások újraellenőrzése 2026-11-17 00:12 UTC kor. A lapszámozott GitHub GraphQL összeírás 10 685 egyesített PRs tartalmaz: 4399-et a tár tulajdonosa, 249-et a Dependabot, 6-ot más bots/apps től, és <b>6031 külső PRs 922 különböző közreműködőtől</b>. A „Módosított sorok” GitHub kiegészítések + törlései, 2026-11-17-től olvashatók minden, ebben a táblázatban szereplő PR, és tartalmazzák a generált fájlokat, zárfájlokat, katalógusokat, fordításokat és dokumentációt; ez churn, nem szerzői LOC. A táblázatban szereplő 2716 PRs közül 46 számol be GitHub különbségről 500 000 sor felett (például #13399, egyetlen szolgáltató kiegészítése, 2347 módosított fájlt sorol fel), ami több fenti összeget is megnövel. A döntetlenek egybe vannak sorolva.</sub>

### GitHub-hoz rendelt véglegesítések

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Szédülés</b>
      </a><br/>
      <sub>🥇 429 GitHub-hoz rendelt véglegesítések</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 GitHub-hoz rendelt véglegesítések</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 GitHub-hoz rendelt véglegesítések</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco kartonok</b>
      </a><br/>
      <sub>🏅 222 GitHub által tulajdonított véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 GitHub által tulajdonított véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 GitHub-hoz rendelt véglegesítés</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub-hoz rendelt véglegesítések</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 GitHub-hoz rendelt véglegesítések</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>derű</b>
      </a><br/>
      <sub>🏅 69 GitHub által tulajdonított véglegesítés</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub által tulajdonított véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 GitHub által tulajdonított véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 GitHub-hoz rendelt véglegesítés</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 GitHub-hoz rendelt véglegesítés</sub>
    </td>
  </tr>
</table>

<sub>Újraellenőrizve: 2026-11-17 00:12:50 UTC: A API adattár által jelentett GitHub-hoz rendelt kötelezettségvállalások a <code>release/v3.8.54</code> alapértelmezett ágához. A API 944 identitást adott vissza (430 felhasználó, 2 bot, 512 névtelen); ez a táblázat kizárja a karbantartót, a botokat és az anonim identitásokat, és megtartja a versenykapcsolatokat. Ez különbözik a fenti egyesített PR-rangsortól és az alábbi Git-metaadat-összeírástól.</sub>

> 🙏 Ezek a közreműködők szolgáltatásai, hibajavításai és infrastrukturális fejlesztései a** magrész** mi teszi OmniRoute megbízhatóvá és funkciókban gazdaggá. Minden lehívási kérelem, minden teszteset és minden i18n fordítási fájl számít. A nyílt forráskódot hozzájuk hasonló emberek építik.

</div>

---

<br/>

## Támogatók

<div align="center">

Szívből köszönjük azoknak, akik saját zsebükből támogatják az OmniRoute-ot — minden hozzájárulás hozzájárul ahhoz, hogy a projekt ingyenes, független és folyamatosan fejlődő maradjon.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktív havi támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktív havi támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktív egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktív egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Korábbi havi támogató</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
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
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Korábbi egyszeri támogató</sub>
    </td>
  </tr>
</table>

<sub>… és mások, akik inkább névtelenek szeretnének maradni 💛</sub>

<sub>A nyilvános GitHub Sponsors-támogatások újraellenőrzése 2026-11-17-én történt a GitHub Sponsors GraphQL API-n keresztül: összesen 17 támogatásból 13 nyilvános támogatás (4 aktív, 9 korábbi). A GitHub <code>isActive</code> állapota határozza meg a fenti aktív címkéket; a korábbi nyilvános egyszeri támogatókat továbbra is megköszönjük, a privát támogatók pedig névtelenek maradnak. A Ko-fi, a Buy Me a Coffee, a Liberapay, a PIX és a kriptovalutás adományok nem szerepelnek a listán, mivel nincs nyilvános támogatói rekordjuk.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Legyél támogató →</a></b> — minden egyes dollár hozzájárul ahhoz, hogy az OmniRoute ingyenes és független maradjon.

</div>

<br/>

<div align="center">

## 1 200+ közreműködő

</div>

[![Közreműködők](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Auditálva: 2026-11-17, a <code>release/v3.8.54</code> commitnál (<code>a9539085bd</code>) (13 520 commit, teljes előzmény): <b>1 317 normalizált emberi Git-identitás</b> — 943 commit szerzőjeként jelenik meg (a karbantartót is beleértve), 374 pedig csak explicit <code>Co-authored-by</code> záradékokban. A felmérés alkalmazza a <code>.mailmap</code> fájlt, az e-mail-címeket kis- és nagybetűkre való tekintet nélkül hasonlítja össze, a numerikus és egyszerű GitHub noreply-címeket csak akkor kapcsolja össze, ha ugyanazt a felhasználónevet kódolják, kizár 138 bot-, ügynök-, szolgáltatás- és helyőrző-identitást, valamint azokat a záradékértékeket, amelyek nem e-mail-címek, továbbá nem von össze közönséges e-mail-címeket pusztán azért, mert a megjelenített nevük megegyezik. Az előző szám (1 074 a <code>1c7135e0fb</code> commitnál) olyan előzményen lett mérve, amely az adott commit 12 041 commitjából csak 7 972-t tartalmazott; ennek a módszernek a <code>1c7135e0fb</code> teljes előzményén való újbóli futtatása 1 235-öt eredményez, így az azóta bekövetkezett növekedés új közreműködőktől származik, nem egy lazább módszertanból. A fenti képet a GitHub Contributors API készíti (944 identitás), ezért kevesebb arcot jelenít meg, mint a Git-felmérés.</sub>

### Közreműködés

1. Forkold a repositoryt
2. Az aktív `release/vX.Y.Z` csúcsból hozz létre ágat (ne a `main` ágból) — lásd: [Ágkezelési és kiadási modell](docs/ops/BRANCHING_MODEL.md)
3. Hozd létre a funkcióágadat (`git checkout -b feat/amazing-feature`)
4. Véglegesítsd a módosításaidat (`git commit -m 'feat: add amazing feature'`)
5. Pushold az ágat (`git push origin feat/amazing-feature`)
6. Nyiss egy Pull Requestet, amelynek **base = az a `release/vX.Y.Z` ág**

A részletes útmutatót lásd a [CONTRIBUTING.md](CONTRIBUTING.md) fájlban.

### Új verzió kiadása

```bash
# Kiadás létrehozása — az npm publish automatikusan megtörténik
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Csillagok

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Csillagtörténeti diagram" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Köszönetnyilvánítás

Az OmniRoute óriások vállán áll. Egy **[9router](https://github.com/decolua/9router)** forkjaként és a Go-projekt, a **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** TypeScript-portjaként indult — innen pedig minden alábbi alrendszert egy olyan nyílt forráskódú projekt ihletett, amely előbb jutott el odáig. Mindegyikük az OmniRoute egy-egy konkrét részét formálta. Ezúton mondunk köszönetet mindegyiküknek. 🙏

> ⭐ a csillagszámokat a GitHub REST API-jából ellenőriztük 2026. november 16-án — adj ezeknek a projekteknek egy csillagot. A számok pontos, dátumhoz kötött pillanatképet jelentenek, és természetesen változni fognak. A GrokBridge ezen a napon HTTP 404-et adott vissza; a hozzárendelését megtartottuk.

### Származás és átjáró

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan ihlette az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Az eredeti projekt, amelyre ez a fork épül — itt többmódú API-kkal és teljes TypeScript-átírással kibővítve.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Az a Go-implementáció, amely ezt a JavaScript / TypeScript-portot ihlette.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Az AI-átjáró, amelynek nyilvános árazási adatkészlete táplálja a költségkövetési szinkronizálásunkat, szolgáltató-normalizálási modellje pedig hatással volt az útválasztásunkra.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>A MIT-forrás adaptációja a beágyazott ChatGPT Web → Codex Responses hídhoz, beleértve a böngésző-munkamenet, a válaszkeretezés, a használat és a webes keresés adaptereit.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>A stream-helyreállításba, a gondolkodás nélküli aliasokba, a tartalék webes keresésbe, a gördülőablakos korlátokba, a naplók érzékeny adatainak kitakarásába és a megerősített indítási folyamatokba átvett minták.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>A Cursor Composer eszközválasztási, kimeneti korlátozási és eszközvéglegesítési mintái a natív Cursor-végrehajtóhoz adaptálva.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Az új bejelentkezési és a frissítési token rotációs mintái a Codex OAuth-újrahitelesítésébe átültetve.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>A Claude Code-kompatibilis transzformációs alapértelmezések és a számlázási fejlécek kezelése az OmniRoute konfigurációvezérelt hídjába általánosítva.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>A Grok-modelltérképezései, a hamis-TypeError Statsig-generátora, a kérés- és eszközalapértelmezései, valamint az NDJSON-válaszfeldolgozója érdemben adaptálva lett az OmniRoute Grok Web-végrehajtójába.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>A grok2api-merged mögött álló elsődleges tranzitív kódforrás; modell-, fejléc-, hasznosadat-, Statsig- és feldolgozó-implementációi megmaradtak a Grok Web származási ágában.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>A Grok hasznosadat- és eszközalapértelmezéseinek, a Statsig-generátornak és a TQZHR-en, valamint a grok2api-mergeden keresztül továbbvitt <code>result.response</code> feldolgozójának alapjául szolgáló MIT-forrás.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>A grok2api-merged által a proxykészlet-réteg forrásaként feltüntetett tranzitív forrás; az OmniRoute megőrzi ezt a származási megjegyzést, de a korlátozott Grok Web-végrehajtójában nem állítja, hogy átvette volna a proxykészlet-portot.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>A cookie-val hitelesített Grok-proxy és a <code>result.response.token</code> streamelési mintája hatással volt az OmniRoute Grok Web-átviteli rétegére.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Az eredeti Grok Web-implementáció HTTP-/böngészős upstream-tervét vizsgáltuk; közvetlen HTTP-útvonala a GrokProxyból származik, ezért önálló kódátvételt nem állítunk.</td></tr>
</table>

### Kontextus- és token-tömörítés — motorok

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>A virális „miért használjunk sok tokent, ha kevés tokennel is működik” projekt — barlangi beszédre épülő filozófiája biztosítja a standard tömörítési módunkat és több mint 30 kitöltőszó-/sűrítési szabályt.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Nagy teljesítményű parancskimenet-tömörítés — ez inspirálta az RTK-motorunkat, a JSON-szűrő DSL-t, a nyers kimenet helyreállítását és az egymásra épülő RTK → Caveman feldolgozási folyamatot.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Visszafordítható környezettömörítés (SmartCrusher) — ez inspirálta a <code>headroom</code> motorunkat és a <code>ccr</code> lekérési jelölőmintáját.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Prompttömörítési kutatás (LLMLingua / LLMLingua-2) — ez inspirálta az aszinkron, kódbiztos, hibanyitott <code>llmlingua</code> motorunkat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>A JS/ONNX-port (MobileBERT / XLM-RoBERTa), amelyet LLMLingua-motorunk munkaszálas háttérmotorjaként használunk.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR tokenkompresszió — ez biztosítja a pt-BR nyelvi csomagunkat: a brazil portugál nyelvtanhoz hangolt pleonazmuscsökkentést és kitöltőszó-eltávolítást.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>A virális „lusta senior fejlesztő” YAGNI-kódoló készség — ez inspirálta a <b>less-code</b> kimeneti stílusunkat: a legkisebb működő változtatást előnyben részesítő irányítást, amely csökkenti a _generált_ kód mennyiségét (a Caveman tömör prózájának kimeneti tengelyen értelmezett párja).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Cselekvésközpontú, ADHD-barát válaszstílusát az OmniRoute öt nyelven használatos tömör kimeneti stílusává alakítottuk át.</td></tr>
</table>

### Tömör formátumok, tokenkutatás és kódtudatos eszközök

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — oszlopos, fejlécet és sorokat használó modellje alakította a táblázatos tömörítési szakaszunkat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Tömör gráfformátuma és általános profilú kialakítása hozzájárult az OmniRoute táblázatos tömörítésének és a Headroom kodekformátumának megtervezéséhez.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Az MIT licencű TypeScript-megvalósítás, amelyet közvetlenül beépítettünk és kibővítettünk a Headroom általános profilú kodekeként.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite-gyorsítótár és munkamenetenkénti környezetdelta — ez inspirálta a <code>session-dedup</code> motorunkat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-kimenet tömörítése és MCP-profilok — ez inspirálta a tömörítés megszakítására vonatkozó fegyelmünket és az MCP-eszközjegyzék csökkentését.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Tartalomtudatos, fájltípusonkénti kimenettömörítés hibatudatos megszakítással — ez igazolta a típusonkénti elosztásunkat és a minimális nyereség alatti kihagyást.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>„Találd meg a szellem tokeneket” — kihelyezési és helyreállítható kezelőmintája hozzájárult a CCR-kihelyezéssel kapcsolatos elképzeléseinkhez.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Munkamenetgráf- és fordulók közötti sorszintű deduplikációs tervrajz, amely hozzájárult a session-dedup kialakításához.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust-alapú oszlopos JSON, tartalomcímke-alapú lekérés és üzenetek közötti deduplikáció — ez igazolta a <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> motorjainak kialakítását, valamint a gyorsítótár-stabil „a tömörített forma pozíciófüggetlen” invariánsát.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP-eszközséma- és leírástömörítés — hozzájárult az MCP-eszközjegyzék elemszámának csökkentéséhez.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-stílusú repótérkép-rangsorolás — hozzájárult a repótérkép- és lekérési rangsorolási vizsgálatainkhoz.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Deklaratív shellkimenet-csökkentés MCP-n keresztül — igazolta a deklaratív Bash-kimenet-tömörítésünket.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API-eszközkészlet — ez inspirálta a parseralapú megjegyzés-eltávolításunkat, amely megőrzi a string-, template- és regex-literálokat.</td></tr>
</table>

### Memória és RAG

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Univerzális memóriaréteg — a proxy írási/olvasási határként működő modellje alakította a memóriarchitektúránkat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Állapottartó, többszintű memóriával rendelkező ügynökök — ez inspirálta a Context Control & Recovery (CCR) többszintű modellünket.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>A 16 visszatérő RAG/LLM-hibamód ProblemMap-taxonómiája — ez biztosítja a közös szókincset a hibaelhárítási útmutatónkban.</td></tr>
</table>

### Forgalomvizsgálat, MITM és transzparens proxy

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>A kódolási asszisztens ↔ LLM-forgalom MITM-alapú elfogása és elemzése tájékoztatást adott a Traffic Inspector korai követelményeihez. A korábban levezetett négy modult — az SSE egyesítését, a beszélgetések normalizálását, a titkok maszkolását és a fejlécek megtisztítását — nyilvános protokollszabványokon alapuló, független, tiszta szobás implementációk váltották fel. A két gazdagép-átengedési felület (<code>passthrough.ts</code> és <code>_internal/bypass.cjs</code>) továbbra is OmniRoute-belső implementáció; ezeket egymástól függetlenül soroltuk be, és nem írtuk át ennek a cserének a részeként.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Transzparens, folyamatonkénti proxyútválasztás — ez inspirálta az összeomlásbiztos MITM-leállítást, a socketek inaktivitási időkorlátait, a <code>/proc</code> folyamat-hozzárendelést és a TPROXY-alapú elfogást.</td></tr>
</table>

### Modelladatok, megfigyelhetőség és felhasználói felület

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AI-modellek specifikációinak, árainak és képességeinek nyílt adatbázisa — natív módon szinkronizálva a modellkatalógusunkba.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>A csomópontalapú gráfkönyvtár, amely a valós idejű Compression Studio és Combo/Routing Studio működését biztosítja.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>A LangGraph Studio élő munkafolyamat-gráfjának megjelenítése inspirálta a Studio-felületeink valós idejű kaszkádnézetét.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>A trace → span → generation megfigyelhetőségi modellje alakította a Compression Studio vízesésdiagramját.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istio szolgáltatásmesh-megfigyelhetőség — ez inspirálta az áramkör-megszakító jelvényeinket és a hibás élek megjelenítését a Routing/Combo Studio felületén.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>AI/LLM-márkalogók, amelyek a szolgáltatói ikonokat jelenítik meg a vezérlőpultunkon.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>A README nyelvválasztója által használt, MIT-licencű SVG-zászlókat biztosítja.</td></tr>
</table>

### Biztonság

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>A biztonságos alapértelmezések szerint működő könyvtárak válogatott listája, amely irányt mutat a biztonsági döntéseinkhez (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Kiegészítő eszközök

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Hogyan inspirálta az OmniRoute-ot</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Inspirálta a kérések deduplikációját, a sürgősségi, nulla költségű tartalékmegoldást, a bővíthető Auto-Combo-stratégiákat és a többnyelvű szándékosztályozást.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Fióktudatos modell-újratérképezése, a végrehajtható fájlok útvonalának ellenőrzése és a csomagcímkék kezelése tájékoztatást adott az OmniRoute Antigravity-futtatókörnyezetéhez.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Tömör kvóta-visszaállítási visszaszámlálási formátuma inspirálta az OmniRoute megfelelő szolgáltatói korlátozásmegjelenítését.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>ACP-integrációi inspirálták az OmniRoute telepített CLI-ügynökeinek automatikus felismerését.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Azonosította a Grok Build kvótakezelési felületét; az OmniRoute ezt követően függetlenül ellenőrizte és javította az éles vezetékes formátumot.</td></tr>
</table>

## Engedély

MIT Licenc – részletekért lásd [LICENSE](LICENSE).

---

<div align="center">

**[⬆ Vissza az elejére](#omniroute--the-free-ai-gateway)** · ❤️ -vel építve a nyílt forráskódú AI közösség számára.

<sub>Készítette <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · csomópont ≥ 22.22.2 · MIT licenc · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

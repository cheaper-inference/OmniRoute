# README (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Ilmainen AI yhdyskäytävä

**~ 11.8B\* ilmaisia tokeneita kuukaudessa. 431 palveluntarjoajaa, 74 ilmaisella pääsyllä. 300 erillistä ilmaista mallia. Yksi OpenAI-yhteensopiva päätepiste.**

OmniRoute asettaa kymmenien AI palveluntarjoajien ilmaiset tasot yhden `/v1` API taakse sekä maksulliset avaimesi ja minkä tahansa mukautetun OpenAI-yhteensopivan päätepisteen. Se valitsee reitin kullekin pyynnölle ja siirtyy seuraavalle tarjoajalle, kun se saavuttaa rajansa. Se seuraa jokaista kiintiötä, joten tiedät mitä on jäljellä, ja nopea pakkaus pidentää jokaista kiintiötä. Avaimet on salattu koneessasi. Kaikki se on ilmaista ja avoimen lähdekoodin.

[![npm-versio](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Viimeisin julkaisu](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Tähdet](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Lisenssi: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · ilmaisessa luettelossa on tänään 343 luetteloriviä vapaasti ja 33 poolia julkaistulla kiintiöllä

<sub>\* Luettelon jokaisen rivin summa, päättyneet tarjoukset mukaan lukien, vapaan tason luetteloiden määrä. Kun jokainen jaettu kiintiö lasketaan kerran, yksi tili palveluntarjoajaa kohden saavuttaa noin 134 miljoonaa ~ kuukaudessa tänään. [Kuinka laskemme →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Luonut [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11.8B\* ilmaisia tokeneja / kuukausi kolmannen osapuolen ilmaistasoilla

</div>

> **Kaikki täällä on ilmaista. Ei maksumuuria.**<br/> ★ [Pidätkö siitä? Merkitse meidät GitHub](https://github.com/cheaper-inference/OmniRoute)

Muut luettelot veloittavat US sta 19 dollaria vuodessa 49 dollariin US 49 dollariin elinikäisestä reaaliaikaisten tietojen käyttöoikeudesta. Täällä kaikki on ilmaista. <sub> Hinnat tarkistettu 18.11.2026.</sub>

> **Tuo omat palveluntarjoajan tilit.** Nämä ovat kolmannen osapuolen ilmaisia tasoja, eivät OmniRoute tunnuslahjoja. Rekisteröidy, hanki tunnistetiedot, jos palveluntarjoaja niitä pyytää, ja yhdistä ne, joita voit käyttää. Jokainen palveluntarjoaja asettaa omat rajansa, saatavuutensa ja ehdot.
>
> Ilmaisten tasojen pinoaminen käsin tarkoittaa kymmeniä SDKs, kymmeniä hintarajoja eikä selkeää käsitystä siitä, mitä sinulla on jäljellä. OmniRoute säilyttää 343 luetteloriviä vapaasti ja laskee todellisen luvun 33 poolista, joilla on julkaistu kiintiö, ja jokainen jaettu pooli lasketaan kerran. Kiintiöt, jotka avautuvat vasta alueellisen henkilöllisyyden tarkistuksen jälkeen (tänään, ModelScope), näytetään erillään, +~ 12M alueellisen henkilöllisyyden vahvistuksen jälkeen, eikä niitä koskaan lisätä todelliseen lukuun. Jäljellä oleva näkyy kojelaudassa (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Luettelon jokaisen rivin summa, päättyneet tarjoukset mukaan lukien, vapaan tason luetteloiden määrä. Kun jokainen jaettu kiintiö lasketaan kerran, yksi tili palveluntarjoajaa kohden saavuttaa noin 134 miljoonaa ~ kuukaudessa tänään. [Kuinka laskemme →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Animoitu yhteenveto live- `/dashboard/free-tiers` sivusta. Kuinka kukin luku lasketaan:** [docs/reference/FREE_TIERS.md#miten-me-lasketaan](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> <sub> Catalog viimeksi tarkastettu 2026-12-07. Figuurit liikkuvat molempiin suuntiin. Palveluntarjoaja päättää ilmaisen tason ja todellinen luku putoaa. Uusi laskeutuu ja se nousee. Julkaisemme sen, mitä luettelo laskee, emme koskaan pyöristettynä parasta tapausta.</sub>

<br/>

<div align="center">

### Liity yhteisöön

**👋 Seuraa ylläpitäjää — Hanki uudet palveluntarjoajat, julkaisut ja vinkit ensin:**

[![Seuraa Diegoa LinkedIn:ssa](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Seuraa @diegosouzapw:ta GitHub ssä](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Verkkosivusto](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Kysymyksiä, palveluntarjoajan vinkkejä, tiekartta ja tuki → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Virallinen kanava](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [portaali](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Tähdet](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Star History Rank](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub rank](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Avoimen lähdekoodin LLM yhdyskäytävät](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## Gateway kasvaa jatkuvasti

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute-julkaisuraide. Valmisteluikkuna: v3.8.50–v3.8.53 (rekisteri, hajotus, headless-tila) ja v3.8.54 (julkaisuinfrastruktuuri, viimeinen valmistelujulkaisu). Validointi-ikkunassa sallitaan vain korjaukset, dokumentaatio, käännökset ja palveluntarjoajien päivitykset: v3.8.55:n luonnehdintatestit ja rajat, v3.8.56:n canary ja suorituskyvyn perustaso, v3.8.57:n tietoturva- ja vaatimustenmukaisuustarkastus, v3.8.58:n 3.9.0-julkaisun valmistelun kuivaharjoitus, v3.8.59:n lopullinen jäädytys ja GO/NO-GO. Sen jälkeen v3.9.0 LTS: vakaa/v3-linja, ja v4 avautuu develop-haarassa. V3.8.60-versiota ei ole."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>palveluntarjoajaa</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>yksilöllistä chat-mallitunnusta</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>palveluntarjoajaa, joilla on merkitty ilmainen tarjous</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>julkista reititysstrategiaa</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Chat-määrät mitattu versiossa v3.8.55 (5. joulukuuta 2026): 1,614 tunnusta 3,335 palveluntarjoaja/malli-parissa. Ilmaisen tarjouksen merkintä perustuu alla olevaan luettelotarkastukseen.</sub></td>
  </tr>
</table>

Versioiden v3.8.55–v3.8.59 palveluntarjoaja- ja mallitotalsummat mitataan kunkin julkaisun yhteydessä. Tavoitteita ei ole.

<p align="center"><b><a href="ROADMAP.md">Tiekartta</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Julkaisustrategia</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO -tarkistuslista</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS-tuki-ikkuna</a></p>

<br/>

## Saatavilla

<div align="center">

[![npm-versio](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![npm-lataukset kuukaudessa](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Viimeisin julkaisu](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker-pullaukset](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Julkaisuversion resurssilataukset](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Lisenssi: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

README:n jokainen osio ryhmiteltynä sen mukaan, mitä haluat tehdä.

| Tavoite                           | Osat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Aloita**                        | [Asenna, yhdistä ja tee ensimmäinen pyyntö](#install-connect-a-provider-then-route-through-one-endpoint) · [Pika-aloitus](#quick-start) · [Lisää asennustapoja](#more-install-methods--docker-source-pnpm-arch) · [Ilmaistason token-budjetti](#free-tokens) · [Kielet](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Ymmärrä**                       | [Lupaus](#the-promise) · [Miksi OmniRoute?](#why-omniroute) · [Mikä erottaa OmniRouten muista](#what-sets-omniroute-apart) · [Yhdyskäytävä kasvaa jatkuvasti](#the-gateway-keeps-growing) · [Uutta](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Reititä**                       | [Yhdistelmät](#combos-the-flagship) · [Nolla-asetukset: käytä vain `auto`](#zero-config-just-use-auto) · [22 reititysstrategiaa](#routing-strategies) · [Vikasietoisuus on sisäänrakennettu – 3 itsenäistä kerrosta](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Palveluntarjoajat ja työkalut** | [Tekoälyn palveluntarjoajat](#ai-providers) · [Jokainen merkittävä laboratorio – yhden päätepisteen kautta](#every-major-lab--through-one-endpoint) · [Ilmaista joka päivä tai kuukausi](#free-every-day-or-month) · [Kokeilut ja rekisteröitymishyvitykset](#trial-and-signup-credits) · [Yhteensopivat CLI-työkalut ja koodausagentit](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Suorita se**                    | [Missä OmniRoute toimii](#where-omniroute-runs) · [OmniCopilot VS Codessa](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray macOS:lle](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Yksityinen ja paikallinen ensisijaisesti](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **CLI ja protokollat**            | [Täysi CLI, MCP ja A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Etätila](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Yhdistä agentti](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Säästä tokeneita**              | [Pakkaamisen yleiskatsaus](#save-1595-tokens--automatically) · [Näin se toimii](#how-it-works--pipeline-architecture--savings-math) · [13 moottorin pino](#engine-stack) · [Tulostustyylit ja pyyntökohtainen hallinta](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Katso**                         | [OmniRoute toiminnassa](#omniroute-in-action) · [Video-oppaat](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Viite**                         | [Teknologiapino](#tech-stack) · [Dokumentaatio](#documentation) · [Uudet käyttäjät](#if-you-are-new-to-omniroute) · [Ylläpitäjät](#if-you-are-deploying-or-operating-a-server) · [Reititysdokumentaatio](#if-you-want-to-control-how-requests-are-routed) · [Kulutus ja kiintiö](#if-you-want-to-track-spend-and-quota) · [Palveluntarjoajaoppaat](#if-you-are-connecting-a-specific-provider) · [Tokenit ja konteksti](#if-you-want-to-save-tokens-or-add-context) · [Koodaustyökalut ja CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Laajennukset ja liikenne](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Ylemmän tason välityspalvelimet](#if-you-route-upstream-traffic-through-proxies) · [Tietoturvatarkistus](#if-you-are-reviewing-security) · [Koodi](#if-you-want-to-understand-the-code) · [Osallistuminen](#if-you-want-to-contribute) · [Resurssihuomautukset](#if-you-are-looking-for-asset-notes) |
| **Yhteisö**                       | [Yhteisö ja apu](#community--help) · [Liity yhteisöön](#join-the-community) · [Parhaat osallistujat](#top-contributors) · [Yhdistettyjen pull requestien mukaan](#external-contributors-by-merged-pull-requests) · [GitHubiin liitettyjen commitien mukaan](#github-attributed-commits) · [Kaikki osallistujat](#1200-contributors) · [Näin osallistut](#how-to-contribute) · [Uuden version julkaiseminen](#releasing-a-new-version) · [Tähdet](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Tuki ja tekijät**               | [Tue OmniRoutea](#support-omniroute) · [Sponsorit](#sponsors) · [Avoimen lähdekoodin ystävät](#supported-by-our-open-source-friends) · [Lisenssi](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Kiitokset**                     | [Yleiskatsaus](#acknowledgments) · [Alkuperä ja yhdyskäytävä](#lineage--gateway) · [Pakkausmoottorit](#context--token-compression--engines) · [Tiiviit muodot ja kooditietoinen työkalusto](#compact-formats-token-research--code-aware-tooling) · [Muisti ja RAG](#memory--rag) · [Liikenteen tarkastus ja MITM](#traffic-inspection-mitm--transparent-proxy) · [Mallitiedot, havainnointi ja käyttöliittymä](#model-data-observability--ui) · [Tietoturva](#security) · [Täydentävät työkalut](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

<a id="languages"></a>

<div align="center">
  <b>🌐 67 kielellä</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Englanti (en)" title="Englanti (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Portugali — Brasilia (pt-BR)" title="Portugali — Brasilia (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Portugali (pt)" title="Portugali (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Espanja (es)" title="Espanja (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Ranska (fr)" title="Ranska (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italia (it)" title="Italia (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Saksa (de)" title="Saksa (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Hollanti (nl)" title="Hollanti (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Venäjä (ru)" title="Venäjä (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ukraina (uk-UA)" title="Ukraina (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Puola (pl)" title="Puola (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Tšekki (cs)" title="Tšekki (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Slovakki (sk)" title="Slovakki (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Romania (ro)" title="Romania (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Unkari (hu)" title="Unkari (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Bulgaria (bg)" title="Bulgaria (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Tanska (da)" title="Tanska (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Suomi (fi)" title="Suomi (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norja (no)" title="Norja (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Ruotsi (sv)" title="Ruotsi (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Kiina — yksinkertaistettu (zh-CN)" title="Kiina — yksinkertaistettu (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Kiina — perinteinen (zh-TW)" title="Kiina — perinteinen (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Japani (ja)" title="Japani (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Korea (ko)" title="Korea (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Thai (th)" title="Thai (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vietnam (vi)" title="Vietnam (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Indonesia (id)" title="Indonesia (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malaiji (ms)" title="Malaiji (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Gudžarati (gu)" title="Gudžarati (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Marathi (mr)" title="Marathi (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tamili (ta)" title="Tamili (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Telugu (te)" title="Telugu (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Bengali (bn)" title="Bengali (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Persia (fa)" title="Persia (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Arabia (ar)" title="Arabia (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Heprea (he)" title="Heprea (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Turkki (tr)" title="Turkki (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azerbaidžani (az)" title="Azerbaidžani (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Swahili (sw)" title="Swahili (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Kreikka (el)" title="Kreikka (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Kroaatti (hr)" title="Kroaatti (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Serbia (sr)" title="Serbia (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Liettua (lt)" title="Liettua (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Viro (et)" title="Viro (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Latvia (lv)" title="Latvia (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Sloveeni (sl)" title="Sloveeni (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Malta (mt)" title="Malta (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Iiri (ga)" title="Iiri (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Kannada (kn)" title="Kannada (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malajalam (ml)" title="Malajalam (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Odia (or)" title="Odia (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Pandžabi (pa)" title="Pandžabi (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepali (ne)" title="Nepali (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Sinhala (si)" title="Sinhala (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Burma (my)" title="Burma (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Khmer (km)" title="Khmer (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Joruba (yo)" title="Joruba (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amhara (am)" title="Amhara (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Uzbekki (uz)" title="Uzbekki (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Georgia (ka)" title="Georgia (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Armenia (hy)" title="Armenia (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosnia (bs)" title="Bosnia (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Asenna, yhdistä palveluntarjoaja ja reititä sitten yhden päätepisteen kautta

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` tarvitsee kelvollisen reitin. Uudella asennuksella ei voi olla kelvollisia avaimettomia kohteita, ja avaimeton toimittaja voi hylätä kolmannen osapuolen asiakkaat. Palveluntarjoajat, jotka on merkitty `tos: avoid`, mukaan lukien Kiro, suljetaan oletusarvoisesti automaattisen reitityksen ulkopuolelle. tilin yhdistäminen ei ohita tätä asetusta. Katso [Free Tiers Guide](docs/getting-started/FREE-TIERS-GUIDE.md) ennen kuin valitset palveluntarjoajan.</sub>

<sub>Kopioi ja liitä pika-aloitusskriptit kohteelle** Python, Node.js, PHP ja cURL** : [`examples/quickstart/`](examples/quickstart/). Vaiheittainen versio: [Pika-aloitus](#quick-start).</sub>

<br/>

<br/>

# Lupaus

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Miksi OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Avoimen lähdekoodin ystäviemme tukema

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — avoimen rajaseudun älykkyys · 2,8 biljoonaa parametria · 1 miljoonan tokenin konteksti"/>
  </a>
</p>

> **Haluatko liittyä avoimen lähdekoodin ystäväksi?** Nämä yritykset tukevat avointa lähdekoodia ja auttavat pitämään OmniRouten liikkeessä — ja kerromme julkisesti, mihin jokainen niiden meille antama token käytetään. Ota yhteyttä: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Perustava avoimen lähdekoodin ystävä"/>
    </td>
    <td>
      Kiitos <b>Kimille (Moonshot AI)</b>, perustavalle avoimen lähdekoodin ystävällemme, tämän projektin tukemisesta! Kimi on avoimen painodatan K2- ja K3-malliperheiden taustalla toimiva tekoälylaboratorio — <b>Kimi K3</b> tarjoaa 1 miljoonan tokenin konteksti-ikkunan, natiivin konenäön ja huipputason koodauksen murto-osalla suljettujen mallien hinnoista sekä toimii suoraan Claude Coden, Codexin ja kaikkien OmniRouten palvelemien koodaustyökalujen kanssa.
      <br/><br/>
      <b>Mitä Kimin tuki mahdollistaa:</b> Kimin API-saldot mahdollistavat OmniRouten tekoälyllä validoidun julkaisuprosessin — <i>Kimi K3:n mahdollistaman yhdistämisen validointi</i> -vaiheen, joka tarkistaa jokaisen pull requestin ennen sen julkaisemista — sekä päivittäisen ominaisuuksien kehityksen. Ensiluokkainen Kimi-tuki toimitetaan molemmilla tavoilla: suoran <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API:n</a> (<code>kimi-k3</code>) ja <a href="https://www.kimi.ai/code?aff=omniroute">Kimi Code -koodaussuunnitelman</a> (OAuth ja API-avain) kautta. OmniRoute on myös ensimmäinen brasilialainen avoimen lähdekoodin projekti Kimin tukiohjelmassa. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Hanki Kimi API -avain 15 %:n lisäsaldoineen →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Avoimen lähdekoodin ystävä"/>
    </td>
    <td>
      Kiitos <b>Cheaper Inferencelle</b>, OmniRouten avoimen lähdekoodin ystävälle, tämän projektin tukemisesta! Cheaper Inference on kustannusten mukaan järjestetty yhdyskäytävä, joka jälleenmyy 42 huippumallia — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok ja MiniMax — yhden OpenAI-yhteensopivan päätepisteen kautta ja ohjaa jokaisen pyynnön halvimmalle kelvolliselle palveluntarjoajalle veloittamatta koskaan enempää kuin mallin valmistajan listahinta.
      <br/><br/>
      <b>Ensiluokkainen tuki OmniRoutessa:</b> Chat Completions, natiivi <code>/v1/responses</code>-päätepiste, konenäkö, työkalukutsut ja 3 kuvamallia (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, käytettävissä muodossa <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Hanki API-avain →</b></a>
    </td>
  </tr>
</table>

<sub>Tunnisteella <code>aff=omniroute</code> merkityt linkit ovat kumppanilinkkejä. Ne rahoittavat projektia ilman sinulle aiheutuvia lisäkustannuksia.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Kumppanitarjoukset</b> — ilmaisen rekisteröitymisen kupongit palveluntarjoajilta, joita emme sponsoroi (avaa napsauttamalla)</sub></summary>

<sub><i>Tämä osio koskee vain suosittelu- ja kuponkikoodeja. Sponsoroidut kumppanuudet ovat yllä kohdassa <b>🤝 Avoimen lähdekoodin ystäviemme tukema</b>. OmniRoutella ei ole sponsorointi- tai kumppanuussuhdetta tässä lueteltuihin palveluntarjoajiin — nämä ovat julkisia kuponkeja, joita kuka tahansa voi käyttää.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Suosittelulinkki (virallinen sivusto: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>25 dollarin päivittäinen kirjautumissaldo</b>, ja kutsukoodilla rekisteröityvät saavat 50 dollaria lisää (tarkistettu 28.11.2026; ilmainen palvelin, odotettavissa suurempi viive — sopii parhaiten testaamiseen, ei tuotantokäyttöön). Ensiluokkainen tuki OmniRoutessa versiosta <b>v3.8.50</b> lähtien: Chat Completions, Anthropic-yhteensopiva siirtoformaatti ja OpenAI-yhteensopiva polku. Sen julkisessa malliluettelossa näkyvät tällä hetkellä <code>gpt-6.1-sol</code> ja <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Rekisteröidy →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Kumppanilinkki — OmniRoutella ei ole sponsorointi- tai kumppanuussuhdetta tähän palveluntarjoajaan.</i></sub>
    </td>
  </tr>
</table>

<sub>Tiedätkö jonkin muun palveluntarjoajan, jolla on antelias ilmaisen rekisteröitymisen kuponki ja josta on hyötyä OmniRouten käyttäjille? Avaa issue, niin lisäämme sen tänne.</sub>

</details>

<br/>

## Combot: lippulaiva

1. **Aloita komennolla `auto`.** Määritä malli OpenAI-yhteensopivassa asiakasohjelmassasi. OmniRoute muodostaa yhdistettyihin palveluntarjoajiin perustuvan virtuaalisen combon ja pisteyttää ehdokkaat reaaliaikaisesti.
2. **Tallenna combo saadaksesi enemmän hallintaa.** Valitse nimi, kohdeluettelo ja strategia, ja käytä sitten kyseistä nimeä mallina. Strategia määrittää, mikä kohde käsitellään ensin ja miten muut kohteet käydään läpi.

Combo reitittää pyynnöt mallien välillä automaattisesti. Kun kiintiö loppuu, palveluntarjoaja epäonnistuu tai mallin käyttö estetään, se kokeilee seuraavaa kelvollista ja toimintakuntoista kohdetta.

### Nollamääritys: käytä vain komentoa `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Muunnelmilla säädetään painotuksia. Viimeksi toimivaksi todettu reititys pysyy viimeksi onnistuneen palveluntarjoajan käytössä, kunnes se epäonnistuu, minkä jälkeen pisteytys tehdään uudelleen. `auto/fast` ja `auto/cheap` ilmaisevat mieltymyksiä takaamatta kuitenkaan nopeinta tai halvinta mallia.

| Mallin tunnus       | Toiminta                                                                                                                                                                                                                                                                                                                                                       |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Tasapainotetut oletuspainotukset.                                                                                                                                                                                                                                                                                                                              |
| `auto/fast`         | Suosii pientä viivettä ja palveluntarjoajan toimintakuntoa.                                                                                                                                                                                                                                                                                                    |
| `auto/cheap`        | Suosii luettelon edullisempia hintoja.                                                                                                                                                                                                                                                                                                                         |
| `auto/coding`       | Koodin generointiin tarkoitetut laatuun keskittyvät painotukset.                                                                                                                                                                                                                                                                                               |
| `auto/smart`        | Laatuun keskittyvät painotukset ja 10 %:n tutkiminen (oletusarvoisesti 5 %).                                                                                                                                                                                                                                                                                   |
| `auto/lkgp`         | Eksplisiittinen viimeksi toimivaksi todettu reititys samoilla painotuksilla kuin komennolla `auto`.                                                                                                                                                                                                                                                            |
| `auto/subscription` | Käyttää vain reaaliaikaisesti vahvistettua pakettikiintiötä. Palauttaa HTTP 503 -vastauksen, kun kiintiötä ei ole käytettävissä, ja välttää laskutettavaa varavaihtoehtoa.                                                                                                                                                                                     |
| `auto/thrifty`      | Paketti → avaimeton → ilmainen → edullinen → premium. Saattaa käyttää laskutettavia malleja ja palata pakettiin, kun kiintiö ja jäähdytysaika sen sallivat.                                                                                                                                                                                                    |
| `auto/offline`      | Suosii kiintiö- ja nopeusrajoitusvaraa. Pyynnöt lähetetään edelleen palveluntarjoajillesi.                                                                                                                                                                                                                                                                     |
| `auto/chaos`        | Yksi malli palveluntarjoajaa kohden rinnakkain, oletusarvoisesti enintään viisi tai määritettynä enintään kymmenen. Yksi upstream-kutsu mallia kohden. Palauttaa parhaiten sijoittuneen vastauksen tai viimeisen onnistuneen paneelivastauksen, jos parhaiten sijoittunut malli epäonnistuu. Käytä komentoa `fusion` vastausten yhdistämiseen tuomarin avulla. |

Luokka- ja valinnaisia tasoesimerkkejä ovat `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` ja `auto/vision`. Jos mikään yhdistetty ehdokas ei vastaa pyyntöä, palautetaan HTTP 503 -vastaus ja joukko pysyy suppeana. [Auto-Combo-opas](./docs/routing/AUTO-COMBO.md) · [Paketti ensin -reititys](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Tai rakenna oma: 22 reititysstrategiaa

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI hyväksyy 15 strategiaa 22:sta. Hallintapaneeli ja combos-rajapinta hyväksyvät kaikki 22.

| Strategia           | Toiminta                                                                                                                                                                                                                                                     |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Järjestää ehdokkaat reaaliaikaisesti 16 tekijän Auto-Combo-pisteytyksellä.                                                                                                                                                                                   |
| `cache-optimized`   | Suosii tiliä, jolla pyyntöetuliite todennäköisesti on välimuistissa.                                                                                                                                                                                         |
| `context-optimized` | Kokeilee ensin suurinta tunnettua konteksti-ikkunaa.                                                                                                                                                                                                         |
| `context-relay`     | Säilyttää järjestyksesi ja välittää keskusteluyhteenvedon tiliä vaihdettaessa.                                                                                                                                                                               |
| `cost-optimized`    | Lajittelee luettelon syötetunnuksen hinnan mukaan ja sijoittaa tuntemattomat viimeiseksi. Lopullisen pyynnön hinta voi poiketa tästä.                                                                                                                        |
| `expiry-first`      | Käyttää todennäköisesti vanhenevan kiintiön ensin: suurin jäljellä oleva määrä nollaukseen kuluvaa tuntia kohden.                                                                                                                                            |
| `fill-first`        | Pysyy ensimmäisessä käytettävissä olevassa kohteessa, kunnes sen kiintiö loppuu tai se epäonnistuu, ja siirtyy sitten eteenpäin.                                                                                                                             |
| `fusion`            | Kysyy paneelilta rinnakkain ja pyytää tuomaria koostamaan yhden vastauksen.                                                                                                                                                                                  |
| `headroom`          | Valitsee eniten vapaata kapasiteettia sisältävän kohteen 5 tunnin ja viikoittaisissa ikkunoissa.                                                                                                                                                             |
| `jev`               | TypeSafe Jev valitsee, mitkä kohteet luokitellusta luettelostasi suoritetaan. Ota `COMBO_JEV_STRATEGY_ENABLED` käyttöön lähettääksesi otteen jokaisessa pyynnössä ja käyttääksesi maksullisia TypeSafe-kutsuja. Kun se ei ole käytössä, järjestyksesi pätee. |
| `least-used`        | Valitsee kohteen, jolla on tässä yhdistelmässä vähiten tallennettuja pyyntöjä.                                                                                                                                                                               |
| `lkgp`              | Kokeilee ensin viimeksi onnistunutta palveluntarjoajaa ja säilyttää muussa tapauksessa järjestyksesi.                                                                                                                                                        |
| `p2c`               | Ottaa otoksen kahdesta kohteesta ja valitsee onnistumisasteen ja viiveen perusteella.                                                                                                                                                                        |
| `pipeline`          | Syöttää kunkin vaiheen tulosteen seuraavalle kohteelle järjestyksessä ja palauttaa vain lopullisen vastauksen.                                                                                                                                               |
| `priority`          | Kokeilee kohteita määrittämässäsi järjestyksessä. Istunnon kiinnittyvyys säilyttää tämän järjestyksen.                                                                                                                                                       |
| `quota-weighted`    | Ohittaa loppuun käytetyt tilit ja arpoo jäljellä olevan kiintiön sekä keskeneräisen kuormituksen perusteella.                                                                                                                                                |
| `random`            | Sekoittaa järjestyksen jokaiselle pyynnölle. Sama ensimmäinen kohde voi toistua.                                                                                                                                                                             |
| `reset-aware`       | Pisteyttää jäljellä olevan kiintiön ja nollaukseen kuluvan ajan istunto- ja viikkoikkunoissa.                                                                                                                                                                |
| `reset-window`      | Kokeilee tiliä, jonka kiintiöikkuna nollautuu pian.                                                                                                                                                                                                          |
| `round-robin`       | Kiertää järjestyksessä, oletuksena kolme onnistumista kohdetta kohden.                                                                                                                                                                                       |
| `strict-random`     | Jakaa kohteet sekoitetusta pakasta niin, että kukin kohde johtaa kerran ennen toistoja.                                                                                                                                                                      |
| `weighted`          | Arpoo ensimmäisen kohteen painon perusteella ja säilyttää muut varakohteina. Jako on tilastollinen. Käytä `round-robin`-strategiaa tiukkaan kiertoon.                                                                                                        |

Kiintiöstrategiat käyttävät reaaliaikaisia tietoja silloin, kun palveluntarjoajat ilmoittavat niitä, mukaan lukien 5 tunnin ja viikoittaiset tilausikkunat. `fusion` ja `pipeline` tekevät useita upstream-kutsuja pyyntöä kohden.

16 tekijän pisteyttäjä käyttää kiintiötä, kuntoa, kustannusta, viivettä, tehtäväsopivuutta, vakautta, tason prioriteettia, tasoaffiniteettia, erityisyysosumaa, kontekstaffiniteettia, välimuistiaffiniteettia, istunnon saatavuutta, nollausikkuna-affiniteettia, yhteystiheyttä, laatua ja luotettavuutta. Painot vaihtelevat profiilin mukaan. Välimuistiaffiniteetilla, nollausikkuna-affiniteetilla ja luotettavuudella on oletusarvoisesti nollapaino. [Pisteytystekijät](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Animoitu ruudukko näyttää, miten kaikki 22 julkista OmniRoute-yhdistelmäreititysstrategiaa valitsevat kohteita, järjestävät niitä tai ketjuttavat niitä."/>

Tallennetussa yhdistelmässä, jossa `strategy: "auto"`, `config.routerStrategy` valitsee vaihtoehdon `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` tai `decision`. [Automaattisen reitittimen strategiat](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Kahdeksan automaattisen reitittimen strategiaa sekä esimerkkivalinnat ja ryhmitellyt aliakset. Nadir ja decision palaavat rules-strategiaan, kun niiden päättäjät eivät ole käytettävissä."/>

### Sisäänrakennettu vikasietoisuus: 3 riippumatonta tasoa

Virheitä käsitellään kolmessa laajuudessa, joten yksi viallinen malli ei kaada sen tiliä eikä yksi viallinen tili kaada sen palveluntarjoajaa.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="OmniRouten vikasietoisuus: 3 riippumatonta itsekorjautuvaa tasoa, oikea taso oikealle virheelle. Taso 1, palveluntarjoajan piirikatkaisin (koko palveluntarjoaja): laukeaa vain koodeilla 408/500/502/503/504, avautuu 8 virheen jälkeen OAuth-palveluntarjoajille tai 12 virheen jälkeen API-avainpalveluntarjoajille, palautuu 60 sekunnin tai 30 sekunnin kuluttua HALF-OPEN-koetilaan, laiska palautuminen; tilan ollessa OPEN yhdistelmä reitittää pyynnön seuraavalle palveluntarjoajalle. Taso 2, yhteyden jäähdytys (yksi avain tai tili): perusaika 5 s OAuth-yhteyksille tai 3 s API-avaimille, eksponentiaalinen perääntyminen ja samanaikaisten uudelleenyritysten estomekanismi, onnistuminen tyhjentää virhetilan; yhtä jäähtyvää avainta ohitetaan muiden sisaravainten jatkaessa palvelua. Taso 3, mallin lukitus (yksi malli): mallikohtaiset 429-, 404- tai käyttöoikeuden estot lukitsevat vain kyseisen mallin, eivät koskaan koko yhteyttä. Päätetilat (estetty, vanhentunut, krediitit käytetty loppuun) odottavat ylläpitäjän toimia; ne eivät ole jäähdytyksiä."/>

#### Jos koko palveluntarjoaja on poissa käytöstä

**Palveluntarjoajan piirikatkaisin** avautuu 8 (OAuth) tai 12 (API-avain) virheen jälkeen, kun tilakoodi on 408, 500, 502, 503 tai 504. Yhdistelmät ohittavat kyseisen palveluntarjoajan sen ollessa avoinna. 60 tai 30 sekunnin kuluttua yksi koepyyntö ratkaisee, suljetaanko piiri.

#### Jos yhtä avainta tai tiliä rajoitetaan nopeuden vuoksi

**Yhteyden jäähdytys** siirtää jäähdytykseen vain kyseisen yhteyden ja käyttää eksponentiaalista perääntymistä alkaen 5 sekunnista (OAuth) tai 3 sekunnista (API-avain). Saman palveluntarjoajan muut avaimet jatkavat palvelua.

#### Jos yhden mallin käyttö evätään

**Mallin lukitus** estää vain kyseisen mallin käytön kyseisessä yhteydessä mallikohtaisen 429-, 404- tai käyttöoikeuden eston jälkeen. Saman yhteyden muut mallit jatkavat palvelua.

Estetyt, vanhentuneet ja krediitittömät yhteydet ovat päätetiloja, eivät jäähdytyksiä: ne odottavat, että korjaat ne.

<sub>[Auto-Combo-moottori](docs/routing/AUTO-COMBO.md) · [Vikasietoisuusopas](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Mikä erottaa OmniRoute muista

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Täydellinen menetelmä &amp; ominaisuuskohtaisesti vs. 9reititin, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Tue OmniRoutea

OmniRoute on MIT-lisensoitu ja sitä ylläpidetään avoimesti. Jos se säästää aikaasi tai rahaasi, näillä tavoilla voit auttaa pitämään sen riippumattomana. Sponsorointi ei koskaan vaikuta reititykseen: sillä saa näkyvyyttä, ei parempaa sijoitusta.

<table>
  <tr><th align="left">Menetelmä</th><th align="left">Sopii parhaiten</th><th align="left">Linkki</th></tr>
  <tr><td nowrap><b>Anna repositoriolle tähti</b></td><td>Ilmaista, ja se parantaa näkyvyyttä</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Anna OmniRoutelle tähti</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Kertaluonteinen tai kuukausittainen. Henkilökohtaisten tilien sponsoroinneista ei peritä alustamaksua</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Nopea kertaluonteinen tippi, lahjoittajan ei tarvitse rekisteröityä</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Pieni, epämuodollinen ele</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Toistuva tuki, voittoa tavoittelemattoman tahon ylläpitämä</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>yritykset, laskut</sub></td><td>Avautuu pian: yhteisö odottaa verotuksellisen isännän hyväksyntää eikä vielä vastaanota maksuja</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brasilia)</td><td>Välitön, ei maksuja</td><td>Avain ja QR-koodi alla</td></tr>
  <tr><td nowrap><b>Kryptovaluutat</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero tulossa pian)</td><td>Osoitteet alla</td></tr>
</table>

### Sponsorointi yrityksenä

Yritykset voivat sponsoroida jo tänään GitHub-organisaation tililtä GitHub Sponsorsin kautta, joka tarjoaa organisaatioille laskutuksen. [Open Collective -sivu](https://opencollective.com/omniroute) on tarkoitettu yrityksille, jotka tarvitsevat laskuja ja julkisen kirjanpidon, mutta se avautuu vasta, kun verotuksellinen isäntä hyväksyy sen. Verokohtelu riippuu kyseisestä isännästä ja maastasi. OmniRoute ei lupaa, että maksu on verotuksessa vähennyskelpoinen.

### PIX (Brasilia)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRouten PIX-QR-koodi"/>

Avain (satunnainen): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Kryptovaluutat

<table>
  <tr><th align="left">Kolikko</th><th align="left">Verkko</th><th align="left"><img width="2000" height="0" alt=""> Osoite</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Osoite tulossa pian</td></tr>
</table>

> [!IMPORTANT]
> Lähetä kutakin kolikkoa vain ilmoitetussa verkossa. Väärässä verkossa tehty siirto voi johtaa varojen menettämiseen.

Löysitkö virheen tai haluatko antaa palautetta? Avaa [keskustelu](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Kehittäjän huomautukset:</strong> Projekti saattaa luoda paikallisen <code>.env</code>-tiedoston npm install/postinstall -vaiheen aikana kehittäjän työn helpottamiseksi. Tämä tiedosto ohitetaan tarkoituksella <code>.gitignore</code>-määrityksen avulla, eikä sitä saa koskaan commitoida. Jos se commitataan vahingossa, vaihda kaikki paljastuneet salaisuudet ja poista tiedosto historiasta. Katso <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>-ohjeesta, miten paikallisia ympäristötiedostoja ja salaisuuksia hallitaan.</p>

## OmniRoute Radar

Radar on yllä olevan maksuttoman tason luettelon reaaliaikainen, allekirjoitettu versio, ja se on ilmainen kaikille. Maksumuuri tai odotusaikaa ei ole. Se on käytön mukaan otettava ja hyväksyy vain GET-pyynnöt. OmniRoute-asiakas ei lähetä Radarille mitään: ei kehotteita, liikennettä, palveluntarjoajan määrityksiä eikä käyttötelemetriaa.

Yllä olevat luvut ovat peräisin tämän julkaisun mukana toimitetusta luettelosta. Radar voi näyttää julkaisujen välillä uudempia tietoja. Uusia maksuttomia tarjouksia ja kampanjoita lisätään joka viikko. Seuraa todellisen luvun kasvua Radarissa.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Mitä uutta

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Uusin julkaisu. [Julkaisutiedot](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Tilien reititys.** Merkitse Auto combo -tilit luokkiin Ensisijainen, Normaali, Vara tai Poissuljettu. Ota käyttöön siirtyminen sisartilille, jos ensisijainen tili vastaa hitaasti. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Uudet yhdistelmästrategiat.** `expiry-first` asettaa vanhentumassa olevan kiintiön etusijalle. `jev` käyttää System Onea kohteen ja sen varavaihtoehtojen valintaan. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Päätepistekohtaiset yhdistelmät.** Määritä erilliset kohteet ja strategiat keskustelulle, haulle ja noudolle, upotuksille, uudelleenjärjestämiselle, kuville, videolle, musiikille, OCR:lle ja äänelle. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Agenttipohjaiset putket.** Työkalukierrokset, joissa tulokset pysyvät muuttumattomina, tai peräkkäiset epäonnistumiset palauttavat hallinnan suunnittelijalle. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API-avainten hallinta.** Tallenna uudelleenkäytettäviä käytäntöjä ilman salaisuuksia ja aseta vierivä viiden tunnin kulutusraja avainta kohden. [Avainten mallit](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Kirjautuminen palveluntarjoajiin.** Käytä Sign in with ChatGPT -toimintoa julkiseen Responses API:in tai kirjaudu Microsoft 365 Copilotiin työ- tai koulutilillä. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Uudet palveluntarjoajat.** Replicate tukee nyt keskustelua, ja Cerebriumia, Hetzner Inferencea ja Grokifiedia varten on lisätty uudet liittimet. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Uudistettu koontinäyttö, tiimien kustannuspaikat, Entra ID API-käyttöä varten, kaksivaiheinen koontinäyttöön kirjautuminen ja Kubernetes-luettelotiedostot. [Julkaisutiedot](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless-tila, mallien etsinnän suodattimet, avainkohtainen mallien kiinnittäminen, Nadir-reititin ja LLMLingua-pakkaussivuvaunu. [Julkaisutiedot](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Tilausensisijainen reititys, `quota-weighted`-strategia, orkestroinnin koontinäyttö, laajennettu kielituki ja OpenCode v2 -laajennus. [Julkaisutiedot](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, käytön mukaan otettava Radar-luettelo, OmniConductor-laivueen delegointi ja tuki työpöytäsovelluksen yhdistämiselle käynnissä olevaan palvelimeen. [Julkaisutiedot](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Katso [CHANGELOG.md](CHANGELOG.md) kaikista muutoksista ja [ROADMAP.md](ROADMAP.md) suunnitelluista töistä.

<br/>

## Yhteensopivat CLI:t ja koodausagentit

Hallintapaneelin luettelo sisältää **39 integraatiota** (28 koodaustyökalua ja 11 agenttia). CLI-manifesti lisää Gemini CLI:n, joka käynnistyy komennolla `omniroute run`, sekä neljä työkalua, jotka se voi vain tunnistaa. Kaikista näistä **8** käynnistyy komennolla `omniroute run`, **12** voidaan määrittää komennolla `omniroute configure` ja **16**:lla on oma `setup-*`-komento. Valitse tarpeisiisi sopiva tapa.

### Jos haluat käynnistää työkalun yhdellä komennolla

`omniroute run` käynnistää työkalun siten, että OmniRouten URL-osoite ja avain asetetaan sen ympäristöön. Levylle ei kirjoiteta mitään.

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

# Tai valitse palveluntarjoaja ja malli vuorovaikutteisesti ja kirjoita työkalun oma määritystiedosto:
omniroute configure codex   # myös: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Jokainen komento käyttää aktiivista etäyhteyskontekstia (`omniroute connect <host>`). `--dry-run` tulostaa täsmälliset ympäristömuuttujat ja argumentit suorittamatta mitään, ja `--api-key-env NAME` pitää avaimen poissa komentotuloshistoriasta. Qwen Code ja Gemini CLI suoritetaan väliaikaisessa kotihakemistossa, joka poistetaan lopetettaessa. WhyCodes lukee palveluntarjoajansa ainoastaan tiedostosta `config.toml`, joten suorita `setup-whycodes` kerran ennen komentoa `run whycodes`. → [CLI-integraatiot](docs/guides/CLI-INTEGRATIONS.md)

### Jos haluat OmniRouten kirjoittavan työkalun määrityksen

`omniroute configure <tool>` antaa sinun valita palveluntarjoajan ja mallin ja kirjoittaa sitten työkalun oman määritystiedoston. Kaikki kahdeksan käynnistyskohdetta tukevat tätä, samoin kuin alla olevat neljä työkalua. Neljällä muulla työkalulla on sen sijaan oma `setup-*`-komento.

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

| <img width="2000" height="0" alt=""> Työkalu                                                 | Komento                        | Mitä se kirjoittaa                           |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive-todennusprofiili                       |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Ei mitään; tulostaa Cursor-asetusten vaiheet |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo-tuonnin JSON ja autoImport-osoitin       |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                   |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zedin settings.json                          |

### Jos työkalusi hyväksyy vain perus-URL-osoitteen

Näille luettelon työkaluille on hallintapaneelissa työkalukohtainen opas. Aseta työkalun OpenAI- tai Anthropic-yhteensopivaksi perus-URL-osoitteeksi `http://localhost:20128/v1` ja käytä OmniRoute API -avainta. Kolme niistä (Factory Droid, Cursor Agent CLI ja Warp AI) tukee mukautettua perus-URL-osoitetta vain osittain.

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

### Jos työkalussasi ei ole perus-URL-osoitteen asetusta tai se tunnistetaan vain

Nämä työkalut eivät hyväksy mukautettua perus-URL-osoitetta. ZCode muodostaa yhteyden paikallisen sovelluspalvelimensa kautta, Antigravity ja Kiro OmniRouten MITM-kohteiden kautta, ja Hermesille on saatavilla vain opas (käytä Hermes Agentia perus-URL-osoitteen määrittämiseen). Amp, Devin CLI, Qoder CLI ja Windsurf tunnistetaan tietokoneeltasi, mutta ne eivät ole luettelossa.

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

### Myös toimiviksi ilmoitettu

deyin.ai ja Zoo Code eivät ole luettelossa tai CLI-manifestissa. Määritä ne yleisiksi OpenAI-yhteensopiviksi asiakkaiksi.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Harmaat tekstilaatat merkitsevät työkaluja, joiden kuvaketta ei ole tallennettu tähän repositorioon; ne ovat paikkamerkkejä eivätkä projektien logoja. Työkalukohtaiset määritykset → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode-paketit: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, asennetaan komennolla `omniroute setup opencode`) ja [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Vanhempi `@omniroute/opencode-provider` on vanhentunut.</sub>

<a id="ai-providers"></a>

## 431 AI -palveluntarjoajaa, 74 ilmaisella pääsyllä

Jokainen numero merkitsee jotain erilaista. Yhtään niistä ei lisätä toiseen.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Chat-luettelo: staattiset malliluettelot 255 palveluntarjoajalta, 3 335 provider/model paria, 1 614 erillistä raakamallia IDs.</sub>

### Jokainen tärkeä laboratorio — yhden päätepisteen kautta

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Hämmennys</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>Näytetään 18 431 rekisteröityneestä palveluntarjoajasta. Katso ne kaikki [palveluntarjoajan viitteestä](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Ilmainen joka päivä tai kuukausi

Nämä palveluntarjoajat tarjoavat toistuvan tai avaimeton pääsyn.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Toistuva<br/>Kilo Auto Free, Tencent Hy3<br/>12 ilmaista mallia, ei julkaistua token capa</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Pyyntö</b><br/><sub>Toistuva<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Noin 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Toistuva<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Ei julkaistua token capa</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Toistuva<br/>ERNIE 4.0 8K<br/>Ei julkaistua token capa</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pölytyksiä</b><br/><sub>Avaimeton<br/>24 mallia, ei avainta<br/>Anonyymi pääsy on paras tapa</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Työntekijät AI</b><br/><sub>Päivittäin<br/>9 mallia<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Toistuva<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Noin 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Päivittäin<br/><code>:free</code> mallit<br/>Kertaluonteinen 10 dollarin lisäys nostaa ylärajan 1 000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Toistuva<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Rate-rajoitettu, ei julkaistua tunnuskattoa</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Päivittäin<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Päivittäinen korkki mallikohtaisesti</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Kuukausittain<br/>Komento perhe<br/>Noin 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Kuukausittain<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Kokeilu- ja rekisteröitymispisteet

Nämä kokeilut ja kirjautumishyvitykset ovat kertaluonteisia tarjouksia, jotka loppuvat tai vanhenevat.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Kertaluonteinen 5 dollarin hyvitys, voimassa 30 päivää. Kortti vaaditaan.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Kirjautumishyvitykset 9 mallille</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>0 dollarin mallit listannut SiliconFlow<br/>1 dollarin hyvitys sekä 0 dollarin malleja henkilöllisyyden vahvistamisen jälkeen</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5M tokeneja rekisteröitymisen yhteydessä, ei korttia</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>1 dollarin aloitushyvitys</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolinen</b><br/><sub>QwQ 32B, DeepSeek R1<br/>1–5 dollarin kokeiluluotto</sub></td>
  </tr>
</table>

Palveluntarjoajan rajat ja kelpoisuus muuttuvat; tarkista palveluntarjoaja ennen kuin luotat kiintiöön. Täysi luettelo → [Palveluntarjoajan viite](docs/reference/PROVIDER_REFERENCE.md) · Rajat, poolit ja budjetti matematiikka → [Free Tiers](docs/reference/FREE_TIERS.md) · Live käyttö → <code>/dashboard/free-tiers</code>

## Missä OmniRoute juoksee

> Yksi palvelin, monta kotia: globaali npm-asennus, säilö, työpöytäsovellus, macOS -valikkopalkki tai Android-puhelin. Asiakkaat muodostavat sitten yhteyden siihen selaimesta, VS Codesta tai OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Suorita palvelin

<table>
  <tr><th align="left">Alusta</th><th align="left">Asentaa</th><th align="left">Huomautuksia</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS ja Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> ja <code>linux/arm64</code>. Aiemmat kuvat ja <code>next</code> -kanava pysyvät <code>diegosouzapw/omniroute</code> ssä</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> tai Quadlet</td><td align="left">Valmiit yksiköt sisään <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Päätön palvelin / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">vain API, kojelauta pois päältä. Karkaistu Compose -nippu <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Työpöytäsovellus (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Lataa julkaisuista</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel ja Apple Silicon), Linux <code>.AppImage</code> ja <code>.deb</code> (x64 ja arm64)</td></tr>
  <tr><td align="left" nowrap><b>Järjestelmälokero CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows ja graafinen Linux. Lokerovalikko avaa kojelaudan ja lokit, vaihtaa automaattisen käynnistyksen, pysäyttää palvelimen</td></tr>
  <tr><td align="left" nowrap><b>macOS valikkopalkki (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Yhteisösovellus. Valvoo ja päivittää automaattisesti palvelinta. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Yksityiskohdat alla</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Ei juuria. Tarvitsee Node 22.x tai 24.x + ja rakentaa työkaluja alkuperäisille moduuleille. Poista akun optimointi käytöstä, jotta se pysyy käynnissä</td></tr>
  <tr><td align="left" nowrap><b>Lähteestä</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Hakkeroi siihen ja osallistu</td></tr>
</table>

> [!NOTE]
> **Node.js on tuettu suoritusaika.** Paras yhteensopivuuspolku mahdollistaa `bun install -g omniroute` alkamisen `bun:sqlite` ilman samaa tukitakuuta.

### Yhdistä käynnissä olevaan palvelimeen

<table>
  <tr><th align="left">Asiakas</th><th align="left">Miten</th><th align="left">Huomautuksia</th></tr>
  <tr><td align="left" nowrap><b>Selain / PWA</b></td><td align="left" nowrap>Avaa kojelauta → "Lisää aloitusnäyttöön" / "Asenna sovellus"</td><td align="left">Android, iOS ja työpöytä Chrome/Edge. Suorittaa koko näytön ja tallentaa staattiset resurssit välimuistiin; palvelimen on oltava tavoitettavissa reititystä varten</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Asenna <b>OmniCopilot</b> laajennus</td><td align="left">OmniRoute mallit alkuperäisessä Copilot keskusteluvalitsimessa. <a href="#omnicopilot">Yksityiskohdat alla</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> tai <code>@omniroute/opencode-provider</code></td><td align="left">Kirjoittaa OpenCode palveluntarjoajan konfiguraation yhdyskäytävällesi</td></tr>
</table>

### Jakelun tilannekuva

Kerätty 2026-12-06.

| Mitata                                      |     Laskea | Laajuus                                                                                                       |
| ------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------- |
| npm-lataukset, viimeiset 30 päivää          |   300,000+ | `omniroute`, 30 päivää ennen noutopäivää                                                                      |
| Docker vetää, molemmat kuvat                | 2,320,000+ | `diegosouzapw/omniroute` ja `cheaperinference/omniroute` helmikuusta 2026 lähtien                             |
| Kaikki GitHub -julkaisujen lataukset        |   677,000+ | Asentajat sekä päivitysluettelot, lähdearkistot, SBOMs ja valinnaiset paketit                                 |
| npm-lataukset ensimmäisen julkaisun jälkeen | 1,450,000+ | `omniroute`, 14.2.–15.11.2026                                                                                 |
| Docker vetää, historiallinen kuva           |  2,167,893 | `diegosouzapw/omniroute`, helmikuuta – 29. marraskuuta 2026                                                   |
| Docker vetää, organisaatiokuva              |      7,906 | `cheaperinference/omniroute`, virallinen kuva, 16.–29.11.2026                                                 |
| Työpöydän asennusohjelman lataukset         |   201,000+ | Julkaisukohteet, jotka päättyvät numeroihin `.exe`, `.dmg`, `.AppImage` tai `.deb`, 283 julkaisua, 16.11.2026 |
| OmniCopilot, VS Code Marketplace            |    54,400+ | Marketplace `install` -tilasto, 2.12.2026                                                                     |
| OmniCopilot, Avaa VSX                       |    23,800+ | Avoinna VSX `downloadCount` 2.12.2026 alkaen                                                                  |
| OmniRouteTray DMG -lataukset                |     1,600+ | Kaikki `zoispag/omniroute-tray` -julkaisut 16.11.2026 alkaen                                                  |

<sub>Keräilijä päivittää kolme ensimmäistä riviä päivittäin, ja jokainen jäljellä oleva rivi on manuaalinen kysely, joka on päivätty sen Scope-soluun. Lataukset, asennukset ja vedot eivät ole yksittäisiä käyttäjiä, ja jokainen rivi säilyttää oman laajuutensa, joten rivejä ei lasketa yhteen. Lähteet: npm-lataukset API, Docker Hub API, GitHub Julkaisut API, Visual Studio Marketplace -galleria API, Open VSX API. Yllä olevat merkit päivittyvät livenä.</sub>

<sub>Oppaat: [Docker](docs/guides/DOCKER_GUIDE.md) · [Päätön tila](docs/guides/HEADLESS.md) · [Työpöytä](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Valikkopalkin tarjotin](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute VS Coden alkuperäisessä Copilot chatissa

> Ei uutta sivupalkkia eikä uutta chattia UI. Jokainen chat-malli, jota OmniRoute palvelee, näkyy**Copilot Chat-mallinvalitsin, jota käytät jo** , ja Copilot:n agenttitila, työkalukutsu, MCP palvelimet ja mukautetut ohjeet toimivat valitsemassasi mallissa.

Asentaa**OmniCopilot** , käynnistä OmniRoute palvelin (laajennus on oletuksena `http://localhost:20128`) ja avaa sitten Copilot Chat → model picker →** Hallinnoi malleja…** →**OmniRoute** ja rastita haluamasi mallit. Editorissa voit myös avata** Laajennukset** katsoa, etsiä** "OmniRoute"** ja napsauta** Asentaa** .

<table>
  <tr><th align="left">Store</th><th align="left">Asentaa</th><th align="left">Toimittajat</th><th align="right">Tilanne, 2.12.2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code vakaa ja sisäpiiriläiset</td><td align="right">54 400 + -asennusta</td></tr>
  <tr><td align="left" nowrap><b>Avaa VSX rekisteri</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, koodipalvelin, Gitpod, Antigravity, Kiro</td><td align="right">23 800 + latausta</td></tr>
</table>

<sub>Nykyinen julkaisu molemmissa myymälöissä: <b>1.5.3</b> (julkaistu 29.11.2026). Marketplace-asennukset ja Open VSX -lataukset ovat eri mittareita, eikä niitä lasketa yhteen. Haarukan on otettava käyttöön VS Coden chat-palveluntarjoaja API jotta mallit näkyvät.</sub>

<table>
  <tr><th align="left">Kyky</th><th align="left">Mitä saat</th></tr>
  <tr><td align="left" nowrap><b>Agenttitila ja työkalukutsu</b></td><td align="left">Toimii VS Coden omalla kielimallin toimittajalla API, joten Copilot:n agenttitila, työkalut, MCP -palvelimet ja ohjeet toimivat ennallaan. Yli 64 merkin pituiset MCP työkalujen nimet lyhennetään johdossa ja palautetaan</td></tr>
  <tr><td align="left" nowrap><b>Visio</b></td><td align="left">Näkökykyisiksi OmniRoute -luettelossa merkityt mallit hyväksyvät kuvaliitteet chatissa</td></tr>
  <tr><td align="left" nowrap><b>Striimaus perustelut</b></td><td align="left">Ajattelumallit näyttävät perustelunsa vastauksen yläpuolella sen virratessa. VS Code 1.120 +, a <b>Ajatteleva yritys</b> valikko lähettää <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Hinnat ja yhdistelmät poimijassa</b></td><td align="left">Jokainen malli näyttää hinta- ja kontekstiikkunansa. OmniRoute kombot näkyvät malleina strategiansa ja askeleineen</td></tr>
  <tr><td align="left" nowrap><b>Yhteys ja käyttö</b></td><td align="left">Tilapalkin piste, päivittäisen rajan prosenttiosuus ja Activity Bar -paneeli avaimesi kulutus- ja toimittajakiintiöillä (vaatii OmniRoute palvelimen versiossa 3.8.50 tai uudempi)</td></tr>
  <tr><td align="left" nowrap><b>Avaimet tallessa</b></td><td align="left">API -avain VS ssä Koodi SecretStorage (OS -avainnippu), sidottu palvelimeen, jolle se on tallennettu. Valinnainen avain työtilaa kohti</td></tr>
  <tr><td align="left" nowrap><b>Koodaus CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> kirjoittaa OmniRoute -profiileja kohteille Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode ja muille</td></tr>
  <tr><td align="left" nowrap><b>Kojelauta välilehdellä</b></td><td align="left">Avaa OmniRoute hallintapaneelin muokkausvälilehdellä, kun palvelin rakennettiin <code>DASHBOARD_ALLOW_EMBED=vscode</code>:llä; muuten se palaa selaimeen</td></tr>
  <tr><td align="left" nowrap><b>42 kieltä</b></td><td align="left">Laajennus UI noudattaa VS -koodin näyttökieltäsi</td></tr>
</table>

> [!NOTE]
> **Vaatimukset.** OmniCopilot tarvitsee**VS koodi 1.104 +** . From**VS koodi 1.122** , palveluntarjoajan mallit toimivat ilman GitHub -kirjautumista tai Copilot suunnitelmaa; myös vanhemmat versiot tarvitsevat sisäänkirjautuneen Copilot -suunnitelman. Upotetut täydennykset ja upotuksiin perustuvat ominaisuudet jäävät palveluntarjoajan API ulkopuolelle ja tarvitsevat silti GitHub Copilot. Copilot Business/Enterprise-sovelluksessa järjestelmänvalvojat voivat poistaa käytöstä kolmannen osapuolen mallintoimittajat. Yläpään käyttö noudattaa kunkin palveluntarjoajan omia hinnoittelua ja kiintiöitä.

<sub>Lähde, julkaisut ja julkaisut: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Asennus, poimijamäärät, kojelaudan välilehti ja vianetsintä: [VS Code Copilot Chat-opas](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute macOS -valikkopalkissa

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** pitää `omniroute serve` käynnissä valikkoriviltä: se käynnistää palvelimen, pitää sen hengissä uudelleenkäynnistyksen ajan ja päivittää sen paikalleen ilman, että yhtään päätettä jää auki. Se on rakennettu [Tauri v2:](https://v2.tauri.app/) lla, ja se toimittaa oman allekirjoitetun Node 24 -ajonaikaisen ja sovelluksen omistaman OmniRoute asennuksen sekä jakaa olemassa olevan `~/.omniroute/` kokoonpanosi ja tietokantaasi.

<table>
  <tr><th align="left">Ominaisuus</th><th align="left">Mitä se tekee</th></tr>
  <tr><td align="left" nowrap><b>Palvelimen valvonta</b></td><td align="left">Syntyy <code>omniroute serve</code> tai ottaa käyttöön jo käynnissä olevan ilmentymän; uudelleenkäynnistys yhdellä napsautuksella</td></tr>
  <tr><td align="left" nowrap><b>Gatewayn terveys</b></td><td align="left">Aktiiviset palveluntarjoajat, p95-latenssi, välimuistin nopeus ja avoimet katkaisijat yhdellä tilarivillä</td></tr>
  <tr><td align="left" nowrap><b>Kiintiöt</b></td><td align="left">Palveluntarjoajan kiintiöpalkit ja Claude session/weekly -rajat nollattuine lähtölaskureineen, näytetään % jäljellä tai % käytetty; piilota tilit, joita et tarvitse</td></tr>
  <tr><td align="left" nowrap><b>Kustannukset ja trendi</b></td><td align="left">Käytä tänään, eilen, 1D, 7D tai 30D dollareina tai rahakkeina sekä 30 päivän käyttö</td></tr>
  <tr><td align="left" nowrap><b>Automaattinen päivitys</b></td><td align="left">Asentaa uudet OmniRoute -julkaisut paikoilleen: vaiheittainen asennus, atomin vaihto, palautus epäonnistuessa. Merkitsee myös uudemman lokerojulkaisun</td></tr>
  <tr><td align="left" nowrap><b>Lääkäri, lokit, kojelauta</b></td><td align="left">Yhden napsautuksen diagnostiikka, palvelinlokit ja kojelauta portin linkistä</td></tr>
  <tr><td align="left" nowrap><b>Vain lokero, aloita kirjautumisesta</b></td><td align="left">Ei telakointikuvaketta; seuraa aktiivista tilaa, mukaan lukien koko näytön sovellukset; valinnainen käynnistäminen sisäänkirjautumisen yhteydessä</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura tai uudempi. Viimeisin julkaisu <b>v0.1.22</b>; <b>1 600 + DMG latausta</b> kaikissa julkaisuissa 16. marraskuuta 2026 alkaen. Haluatko ladata mieluummin? Hanki <code>.dmg</code> <a href="https://github.com/zoispag/omniroute-tray/releases">Julkaisut</a>; rakennus on ad-hoc-allekirjoitettu, joten suorita <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> kerran (Homebrew tekee tämän puolestasi).<br/>Yhteisöprojekti <a href="https://github.com/zoispag">@zoispag</a> (MIT), ei virallinen OmniRoute julkaisu.</sub>

<br/>

## Yksityinen ja paikallinen ensisijaisesti

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Yksityinen ja paikallinen ensisijaisesti — OmniRouten yhdyskäytävä ja hallintataso toimivat koneellasi. Kehotteet lähetetään kullekin pyynnölle valitulle ylemmän tason palveluntarjoajalle; OmniRoute ei lisää isännöityä kehotteiden käsittelyyn käytettävää välivaihetta, ja telemetria on oletusarvoisesti poistettu käytöstä. Tunnistetiedot salataan levossa AES-256-GCM:llä; hallintakeinoihin kuuluvat API-avainten rajaus, IP-suodatus, nopeusrajoitukset, kehoteinjektioiden suojaukset, ylemmän tason otsakkeiden puhdistus, valinnainen henkilötietojen poisto, puhdistetut virheet ja paikallinen SQLite-tarkastusloki. OmniRoute on MIT-lisensoitu ja itse isännöitävissä."/>

<sub>📖 [Valtuutus](docs/architecture/AUTHZ_GUIDE.md) · [Suojaukset](docs/security/GUARDRAILS.md) · [Vaatimustenmukaisuus](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## Täydellinen CLI, MCP ja A2A

> OmniRoute sisältää komentoriviasiakasohjelman, jossa on **91 ylätason komentoa ja komentoryhmää** (754 komentoa alikomennot mukaan lukien), **MCP-palvelimen, jossa on 110 työkalua ja 33 käyttöaluetta**, sekä **A2A-agentin, jolla on 6 taitoa**. Komentosarjat, päätelaitteet ja tekoälyagentit voivat kaikki käyttää samaa yhdyskäytävää.

### Oikea CLI, ei pelkkä `start`

```bash
omniroute                 # käynnistä yhdyskäytävä ja hallintapaneeli (portti 20128)
omniroute setup           # ohjattu ensimmäisen käynnistyksen valmistelu
omniroute repl            # vuorovaikutteinen keskustelu päätelaitteessa (/model /combo /skill /memory)
omniroute chat "hello"    # kertaluonteinen kehote; lukee myös --file- tai --stdin-syötteen
omniroute doctor          # tarkista määritykset, tietokanta, portit, Node-ajonaikainen ympäristö ja natiiviriippuvuudet
```

Yleinen `--output table|json|jsonl|csv`-lippu tekee samoista komennoista käyttökelpoisia komentosarjoissa ja CI:ssä.

### Etätila: CLI kannettavalla tietokoneellasi, OmniRoute palvelimella

Kirjaudu etäpalvelimelle kerran. CLI tallentaa sen **kontekstina**, ja myöhemmät komennot suoritetaan kyseistä palvelinta vasten, kunnes vaihdat takaisin.

```bash
omniroute connect omniroute.example.com          # pyytää salasanan ja tallentaa rajatun tunnuksen kontekstina
omniroute models                                 # suoritetaan etäpalvelinta vasten
omniroute configure codex                        # valitsee etämallin ja kirjoittaa paikallisen Codex-profiilin
omniroute tokens create --name ci --scope read   # luo suppeamman tunnuksen toiselle koneelle
omniroute contexts use default                   # vaihtaa takaisin paikalliseen palvelimeen
```

| Tunnuksen käyttöalue | <img width="2000" height="0" alt=""> Mitä se sallii                                    |
| -------------------- | -------------------------------------------------------------------------------------- |
| `read`               | Luettelointi ja tarkastelu: mallit, tila, lokit, käyttö                                |
| `write`              | `read` sekä määritys ja käyttöönotto: asiakasohjelman valmistelu, avaimet, määritykset |
| `admin`              | `write` sekä hallinta: tunnukset, palveluntarjoajat, palvelut, käytäntö                |

Pelkkään palvelinnimeen lisätään `http://` ja portti 20128; välitä täydellinen `https://`-URL, kun palvelin on TLS:n takana. Prosesseja käynnistävät reitit pysyvät vain loopback-käytössä tunnuksesta riippumatta.
<sub>[Etätilan opas](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Animoitu pääte-esittely OmniRoute CLI:stä suorittamassa komentoja omniroute providers list, omniroute combo list ja omniroute health esimerkkitiedoilla 91 ylätason komennon ja ryhmän vierivän luettelon päällä: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate ja muita."/>

</div>

### Yhdistä agentti

Agentti tai oma koodisi voi ohjata reititystä, palveluntarjoajia, yhdistelmiä, välimuistia, pakkausta ja muistia millä tahansa näistä rajapinnoista. Yhdyskäytävä palvelee HTTP-polut oletusarvoisesti osoitteessa `http://localhost:20128`.

| Rajapinta                    | Päätepiste tai komento     | Käyttötarkoitus                                                                                               |
| ---------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| MCP stdion kautta            | `omniroute --mcp`          | Claude Desktop, Cursor ja muut paikalliset MCP-asiakasohjelmat                                                |
| MCP Streamable HTTP:n kautta | `/api/mcp/stream`          | Etä-MCP-asiakasohjelmat: 110 työkalua, 33 käyttöaluetta, jokainen kutsu kirjoitetaan tarkastuslokiin          |
| MCP SSE:n kautta             | `/api/mcp/sse`             | Asiakasohjelmat, jotka käyttävät edelleen SSE-siirtotapaa                                                     |
| A2A:n etsintä                | `/.well-known/agent.json`  | Agent Card: kertoo muille agenteille, mitä OmniRoute osaa                                                     |
| A2A:n suoritus               | `POST /a2a`                | JSON-RPC 2.0 -tehtävät, synkronisesti tai SSE:n kautta suoratoistettuna, 6 taidon välillä                     |
| REST API                     | `/v1/*`                    | OpenAI-yhteensopiva keskustelu, Responses, upotukset, kuvat, ääni ja OCR                                      |
| Webhookit                    | `/api/webhooks`            | Tapahtumat Slackiin, Discordiin, Telegramiin tai mille tahansa HMAC-allekirjoitusta tukevalle URL-osoitteelle |
| Etä-CLI                      | `omniroute connect <host>` | Etäinstanssin ohjaus rajatuilla käyttöoikeustunnuksilla                                                       |

Kuusi A2A-taitoa ovat `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` ja `list-capabilities`.

**Ennen yhdistämistä:**

- **MCP HTTP:n kautta on oletusarvoisesti poistettu käytöstä.** Ota se käyttöön komennolla `omniroute mcp enable --transport streamable-http` tai hallintapaneelin Endpoints-sivulta. Vain yksi HTTP-siirtotapa on aktiivinen kerrallaan: `streamable-http` palvelee polkua `/api/mcp/stream`, `sse` polkua `/api/mcp/sse`.
- **A2A on oletusarvoisesti poistettu käytöstä.** Ota se käyttöön hallintapaneelin Endpoints-sivulta. `POST /a2a` noudattaa sen jälkeen samoja API-avainsääntöjä kuin `/v1`.
- **Etä-MCP tarvitsee soveltuvan avaimen.** `/api/mcp/*` vastaa oletusarvoisesti vain loopback-yhteyksistä. Lähetä toiselta isännältä avain, jolla on `manage` tai `admin` (kaikki työkalut), tai `mcp:connect` sekä tarvitsemiesi työkalujen käyttöalueet. Avaimilla, joilla ei ole `manage`- tai `admin`-oikeutta, työkalujen käyttöalueet pakotetaan aina.

```bash
# Anna Claude Codelle OmniRoute-työkalusarja MCP:n kautta:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP-palvelin](docs/frameworks/MCP-SERVER.md) · [A2A-palvelin](docs/frameworks/A2A-SERVER.md) · [Agenttiprotokollat](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhookit](docs/frameworks/WEBHOOKS.md) · [Reitityksen suojauksen tasot](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## Säästä 15–95 % tokeneita — automaattisesti

### Näin se toimii — putki, arkkitehtuuri ja säästölaskelma

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute-pakkausputki: havainnollistava 10 000 tokenin asiakaspyyntö kulkee 13 yhdisteltävän moottorin läpi — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra ja OmniGlyph — ja voi saavuttaa palveluntarjoajan noin 1 080 tokenilla dokumentoidussa pinotussa esimerkissä. Rakenteista sisältöä suojataan säilytysvartijoilla ja vaihekohtaisilla tarkkuusporteilla; eksplisiittiset häviölliset tai kokeelliset tilat voivat muuntaa soveltuvaa sisältöä."/>

Oletusarvoinen pinottu yhdistelmä suorittaa `RTK → Caveman`. Kun molemmat toimivat samalle työkalu-/kontekstihyötykuormalle, säästöt kumuloituvat:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Koodilohkot, URL-osoitteet, JSON ja rakenteiset tiedot ovat **aina suojattuja** säilytysmoottorilla.

> **Miksi käyttää paljon tokeneita, kun muutama token riittää?** Jokainen pyyntö kulkee OmniRouten pakkausputken läpi **läpinäkyvästi** — asiakasmuutoksia ei tarvita. Se on nyt **13 yhdisteltävän moottorin pino**, joka suoritetaan järjestyksessä ja jota voidaan yhdistellä reititysyhdistelmäkohtaisesti — pohjautuen [RTK](https://github.com/rtk-ai/rtk)-, [Caveman](https://github.com/JuliusBrussee/caveman)- (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua)- ja [Troglodita](https://github.com/leninejunior/troglodita)- (PT-BR) -ideoihin.

<a id="engine-stack"></a>

### 13 moottorin pino

Moottorit suoritetaan putken järjestyksessä; jokainen voidaan ottaa käyttöön tai poistaa käytöstä erikseen ja määrittää yhdistelmäkohtaisesti:

<table>
  <tr><th align="center">#</th><th align="left">Moottori</th><th align="left">Toiminto</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Poistaa vuorojen välillä toistuvan sisällön (sisältöosoitteistettu, vuorojen välinen)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Arkistoi suuret lohkot noutomerkintöjen taakse ja noutaa ne tarvittaessa</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Tyhjemerkkien ja kuvien URL-osoitteiden karsiminen (viiveeltään kevyt perustaso)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Älykäs työkalutulosten suodatus, duplikaattien poisto ja katkaisu (komennot huomioiva)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Häviötön ensisijaisuus, JSON ja rajattu diagnostiikan pakkaus shell-, patch-, haku- ja koontitulosteille (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">JSON-taulukoiden häviötön tiivistys (~30 %) toimittajan mukana toimitetulla <b>GCF</b>-koodekilla</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Lauseiden ekstraktiivinen pisteytys viimeisimmän käyttäjäkyselyn perusteella</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Sääntöpohjainen proosan pakkaus (~65–75 % tulosteesta)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Yhteenveto ja vanhojen vuorojen asteittainen vanhentaminen</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">ML-pohjainen semanttinen karsinta MobileBERT ONNX:n avulla — kooditurvallinen, asynkroninen</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heuristinen tokenien karsinta valinnaisella pienen mallin (SLM) tasolla</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Kokeellinen kontekstin kuvaksi koodaaminen mitattua Claude Fable 5:tä varten suoraan Anthropic-linjalla; GPT 5.6 -muuntajat pysyvät suljettuina palveluntarjoajan kuittauksia odotettaessa. Neljä pakkausprofiilia (oletuksena aggressiivinen, tasapainoinen, kooditurvallinen, välitystila) (aggressiivisin; erikseen käyttöön otettava)</td></tr>
</table>

Koodilohkot, URL-osoitteet ja rakenteiset tiedot **säilytetään aina tavu tavalta muuttumattomina**. **Yhden napsautuksen esiasetukset** yhdistävät moottorit:

<table>
  <tr><th align="left">Tila</th><th align="left">Säästöt</th><th align="left"><img width="2000" height="0" alt=""> Sopii parhaiten</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15 %</td><td align="left">Aina käytössä oleva turvallinen oletus</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30 %</td><td align="left">Päivittäinen koodaus</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50 %</td><td align="left">Pitkät, työkaluvaltaiset istunnot</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75 %</td><td align="left">Suurimmat mahdolliset säästöt</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90 %</td><td align="left">Shell-/testi-/koonti-/git-tulosteet</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95 %</b></td><td align="left">Yhdistetyt kehotteet ja työkalulokit</td></tr>
</table>

**Todellinen esimerkki — Standard-tila:**

> **Ennen (69 tokenia):** _"Syy React-komponenttisi uudelleenrenderöitymiseen on todennäköisesti se, että luot uuden objektiviitteen jokaisella renderöintikierroksella. Kun välität upotetun objektin propina, Reactin pinnallinen vertailu näkee sen joka kerta eri objektina, mikä käynnistää uudelleenrenderöinnin. Suosittelen käyttämään useMemo-funktiota objektin muistioimiseen."_
>
> **Jälkeen (19 tokenia):** _"Uusi objektiviite jokaisella renderöinnillä. Upotettu objekti-prop = uusi viite = uudelleenrenderöinti. Kääri useMemo-funktioon."_
>
> **Sama vastaus. 72 % vähemmän tokeneita. Ei tarkkuuden menetystä.** ✅

**PT-BR-esimerkki — [Troglodita](https://github.com/leninejunior/troglodita)-tila:**

> **Ennen (42 tokenia):** _"Ongelma on se, että komponentti renderöityy uudelleen, koska jokaisella renderöintikierroksella luodaan uusi objekti­viite. Suosittelen käyttämään useMemoa."_
>
> **Jälkeen (12 tokenia):** _"Uudelleenrenderöinti: uusi viite jokaisella kierroksella (inline-objekti luodaan uudelleen). Käytä `useMemo`."_
>
> **Sama vastaus. Noin 70 % vähemmän tokeneita. Tekninen tarkkuus säilyy ennallaan.** ✅

<br/>

### Moottoreita enemmän — tulostustyylit, mukautuva säädin ja pyyntökohtainen hallinta

Muotoile vastaus, kohdista mallin konteksti-ikkuna tai valitse pakkaussuunnitelma pyyntökohtaisesti.

#### Tulostustyylit

| Tyyli                                | <img width="2000" height="0" alt=""> Mitä se tekee                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------- |
| Tiivis proosa                        | Poistaa täytesanat ja varovaiset ilmaukset säilyttäen tekniset yksityiskohdat.                |
| Vähemmän koodia                      | Pyytää pienintä toimivaa muutosta ja käyttää olemassa olevaa koodia uudelleen.                |
| Poninhäntä (laiska seniorikehittäjä) | Tarkistaa, mitä voidaan käyttää uudelleen tai poistaa, ja pyytää korjaamaan juurisyyn.        |
| Minulla on ADHD (toiminta ensin)     | Aloittaa toiminnasta, numeroi vaiheet ja päättää yhteen konkreettiseen seuraavaan vaiheeseen. |
| Tiivis CJK (文言)                    | Käyttää tiivistä klassista kiinaa. Saatavilla kielelle `zh`.                                  |

Jokaisella tyylillä on voimakkuudet `lite`, `full` ja `ultra`. Lisää tyyli tulostustyylirekisteriin merkinnällä.

#### Mukautuva kontekstibudjetti

| Asetus   | Vaihtoehdot                                                                                                                                                                                                                   |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Käytäntö | `reserve-output` (oletus) varaa tilaa vastaukselle ja turvamarginaalille. `percentage` käyttää osuutta konteksti-ikkunasta. `absolute` määrittää kiinteän tokenikohteen.                                                      |
| Tila     | `floor` voi kasvattaa valitun suunnitelman tasoa konteksti-ikkunaan sopivaksi. `replace-autotrigger` käyttää budjettia automaattiseen kasvatukseen. `off` pitää käytössä tokenikynnykseen perustuvan automaattisen laukaisun. |

#### Missä pakkaamisesta päätetään

| Järjestys | <img width="2000" height="0" alt=""> Lähde                                        |
| --------- | --------------------------------------------------------------------------------- |
| 1         | Tunnistettu `x-omniroute-compression`-pyyntöotsake                                |
| 2         | Reititysyhdistelmän ohitus                                                        |
| 3         | Aktiivinen nimetty profiili                                                       |
| 4         | Mukautuva kontekstibudjetti tai tokenikynnykseen perustuva automaattinen laukaisu |
| 5         | Pakkauspaneelin oletus                                                            |
| 6         | Pois käytöstä, kun mikään suunnitelma ei päde                                     |

Yleinen pakkauskytkin on ensisijainen tähän taulukkoon nähden. `X-OmniRoute-Compression`-vastausotsake ilmoittaa arvon `<mode>; source=<source>`.

[Pakkausopas](docs/compression/COMPRESSION_GUIDE.md) · [RTK-pakkaus](docs/compression/RTK_COMPRESSION.md) · [Pakkausmoottorit](docs/compression/COMPRESSION_ENGINES.md)

Valinnainen evaluaatioharness (`npm run eval:compression`) vertaa vastausten vastaavuutta ja tokenisäästöjä kiinteällä aineistolla.

<br/>

<a id="quick-start"></a>

# Pika-aloitus

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="OmniRouten pika-aloitus kuudessa vaiheessa. Tarkista komennolla node --version, että käytössä on Node.js 22.22.2 tai uudempi versiossa 22.x tai versio 24.x, 25.x tai 26.x. Suorita npm install -g omniroute ja sen jälkeen omniroute. Avaa hallintapaneeli osoitteessa http://localhost:20128, määritä salasana ja yhdistä palveluntarjoaja. Luo API Keys -osiossa OmniRoute-avain ja tallenna se, kun se näytetään. Lähetä POST-pyyntö osoitteeseen /v1/chat/completions mallilla auto. GET /v1/models luettelee kohteet, joihin avaimesi voi muodostaa yhteyden. Suorita omniroute configure codex tai omniroute run claude --model auto yhdistääksesi koodityökalusi.">

<sub>Node.js-versioalue tiedostossa <code>engines.node</code> lähteestä <a href="package.json">package.json</a>. Ilman hallintapaneelin salasanaa et voi lisätä palveluntarjoajia käyttöönoton aikana. Työkalun määritys käsin: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI-integraatiot</a>.</sub>

**Ensimmäinen pyyntö**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Tarkista, mihin malleihin avaimesi voi muodostaa yhteyden**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Työkalun manuaaliset asetukset**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Palveluntarjoajan valinta.** Valitse palveluntarjoaja, jonka nykyiset ehdot ja kiintiö sopivat käyttötarkoitukseesi. Ilmaiset käyttöoikeustasot saattavat edellyttää rekisteröitymistä, hyväksyntää tai maksutapaa. Tutustu [Ilmaisten käyttöoikeustasojen oppaaseen](docs/getting-started/FREE-TIERS-GUIDE.md); avaimeton saatavuus ei ole taattua, ja palveluntarjoajat, joiden merkintä on `tos: avoid`, jätetään oletusarvoisesti pois kohteesta `auto`.

> [!TIP]
> **Asennusta koskevat varoitukset.** `npm warn ERESOLVE`- ja riippuvuuksien vertaisriippuvuuksia koskevat varoitukset [ovat harmittomia](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Asenna elinkaarikutsut estettyinä.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm:n kuluttajapuue toimitetaan SQLite-esikäännös, alustakohtainen wreq-sidos
> ja valinnainen ONNX-suoritusaika suorittimelle. Jos tallennat CLI-tunnistetiedot jo
> järjestelmän avainketjuun, suorita `omniroute runtime repair --keytar` valmistellaksesi
> sidoksen erikseen. Katso [npm-asennuksen vianmääritys](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web ja muut verkkokevästeitä käyttävät palveluntarjoajat.** npm-paketti sisältää Playwrightin, mutta ei sen Chromium-binaaria. Katso [Playwright Chromiumin määritys](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) -ohje ennen ensimmäisen verkkopalveluntarjoajapyynnön tekemistä.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Muut asennustavat</b><br/>
      Docker, lähdekoodi, pnpm, Arch Linux ja työpöytäsovellus.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Asennusopas → Asennustavat</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker-opas</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Eikö jokin toimi?</b><br/>
      <code>omniroute doctor</code> tarkistaa tietokannan ja palvelimen terveystarkistuksen päätepisteen.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Vianmääritys</a></sub>
    </td>
  </tr>
</table>

**Asiakkaat, jotka eivät voi lähettää mukautettuja otsakkeita**

OmniRoute tarjoaa myös tunnisteelliset yhteensopivuusaliakset:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Käytä näitä vain asiakkaissa, jotka eivät voi liittää `Authorization: Bearer ...` -otsaketta. Otsaketodennus on edelleen suositeltu tapa.

<br/>

<br/>

## Lisää asennustapoja — Docker, lähdekoodi, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` seuraa korkeimman **julkaistun** vakaan SemVer-version tunnistetta. Se ei seuraa gitin `main`-haaraa. Kiinnitä GitOps-käyttöä varten versioon `:X.Y.Z`. Katso [Docker-julkaisukanavat](docs/guides/DOCKER_GUIDE.md#release-channels). Näköistiedosto kiinnittää arvon **`OMNIROUTE_MEMORY_MB=1024`**. Se riittää hallintapaneeliin ja kevyeen keskusteluun. **Koodausagentit** (Claude Coden, Codexin, Grokin, … lähettämät pyynnöt osoitteeseen `POST /v1/responses`) tarvitsevat paljon suuremman V8-keon, tai prosessi antaa virheen `FATAL ERROR` noin 12 GiB:n kohdalla kahden päällekkäisen pitkän kontekstin aikana. Mitoita säilö keon kokoa suuremmaksi (natiivipuskurit sijaitsevat V8:n ulkopuolella):

| <img width="2000" height="0" alt=""> Työkuorma     | Keko (`-e OMNIROUTE_MEMORY_MB`) | Säilö (`--memory`) |
| -------------------------------------------------- | ------------------------------- | ------------------ |
| Hallintapaneeli / kevyt keskustelu                 | `1024` (näköistiedoston oletus) | ≥2 g               |
| Yksi koodausagentti                                | `8192`                          | ≥10 g              |
| Kaksi samanaikaista pitkää `/v1/responses`-pyyntöä | `10240`–`12288`                 | ≥12–16 g           |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Koko taulukko: [Docker-opas — ajonaikainen RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Dockerin esijulkaisukanava:** `diegosouzapw/omniroute:next` ja
> `diegosouzapw/omniroute:next-web` seuraavat nykyistä oletushaaraa `release/v*`.
> Nämä muuttuvat tunnisteet on tarkoitettu vain julkaisemattomien korjausten testaamiseen,
> eikä niitä **tueta tuotantokäytössä**. Katso
> [Docker-julkaisukanavat](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Tavallista `bun install` -asennusta ja järjestelmänlaajuista asennusta (`bun install -g omniroute`) tuetaan Bun-ajonaikaisen ympäristön tunnistuksen avulla:

- **Sisäänrakennettu `bun:sqlite`**: OmniRoute käyttää Bunin sisäänrakennettua `bun:sqlite`-ajuria Bunin alla ajettaessa ja käyttää varalla `better-sqlite3`:a Node.js:ssä tai `sql.js`:ää.
- **Webpack-kääntäjän automaattinen valinta kehityksessä**: Kehityksessä (`bun run dev`) Bun tunnistetaan automaattisesti ja Turbopack poistetaan käytöstä Webpackin hyväksi natiivien V8-sidosten yhteensopimattomuuksien estämiseksi. Tuotantokoontiversiot (`bun run build`) noudattavat `OMNIROUTE_USE_TURBOPACK`-asetusta täsmälleen kuten Nodessa: oletuksena käytetään Turbopackia, ja `OMNIROUTE_USE_TURBOPACK=0` rakentaa Webpackilla (`Dockerfile.bun` tuo sen saataville `--build-arg`-argumenttina).
- **Bunille tarkoitettu Dockerfile**: Monivaiheinen `Dockerfile.bun` natiiveihin Bun-tuotantokäyttöönottoihin (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Asenna ja suorita Bunilla
bun install
bun run dev
```

**🛠️ Lähdekoodista**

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
# Nix-flakejen käyttö
nix develop
npm run dev

# Tai devboxin käyttö
devbox run npm run dev
```

📖 [Docker-opas](docs/guides/DOCKER_GUIDE.md) — Compose-profiilit, Caddyn HTTPS ja Cloudflare-tunnelit.

**🦭 Podman**

```bash
# 1. Valmistele sidottuna liitettävä tietohakemisto
mkdir -p data

# 2. Vain Linux + paikallinen rootless Podman (älä koskaan käytä etäkäyttöisen Podman Machinen asiakasta):
podman unshare chown 1000:1000 ./data

# 3. Aseta ajonaikainen vihje, rakenna paikallinen Compose-näköistiedosto ja käynnistä
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS:ssä tai Windowsissa Podman käyttää etäkäyttöistä Podman Machinea: ohita
`podman unshare` ja noudata [topologiakohtaisia tietohakemistoa koskevia ohjeita](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Podman-opas](contrib/podman/README.md) — Compose-koontiversiot, Podman Machine ja
Linux/systemd Quadlet -asetukset.

**Paikallinen kehitys**

Suorita lähdekoodin työkopiossa `npm ci` ja sen jälkeen `npm run setup:dev`. Asennuskomento
valmistelee tarkistetut kehitystyökalut, tarkistaa natiiviriippuvuudet, luo tai päivittää
`.env`-tiedoston ja asentaa Husky-koukut. Käynnistä sovellus komennolla `npm run dev`.

Jos haluat käyttää hallintapaneelitonta headless-ajonaikaista ympäristöä, käytä Dockerin
`base`-profiilia (yllä) tai [Termux-opasta](docs/guides/TERMUX_GUIDE.md). CLI ja verkkohallintapaneeli
palvellaan saman prosessin kautta samassa portissa, joten erillistä vain CLI:tä sisältävää pakettia ei tällä hetkellä ole.

<br/>

# OmniRoute käytännössä

## Video-oppaat

Yhteisön tekijät ovat julkaisseet tuhansia videoita OmniRoute. Käytä luetteloa, joka vastaa tarvitsemaasi.

### Jos haluat katsoa jonkun asentavan sen

Viimeaikaiset esittelyt. Jokainen linkki tarkistettiin YouTubeoEmbed päätepisteen suhteen 16.11.2026.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 4.11.2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 23.10.2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Luoja                                                             | Mitä se kattaa                                                            | Julkaistu  | Näkymät tilannekuvassa |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------- | ---------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Asenna ja määritä OmniRoute ilmaisella LLM APIs llä Claude -koodia varten | 2026-11-04 |                 55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Yhdistä Claude, GPT ja Gemini OmniRoute                                   | 2026-10-23 |                  1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Suorita Hermes Agent OmniRoute kautta (arabiaksi)                         | 2026-11-05 |                 12,711 |

### Jos haluat katsotuimmat videot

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

|   # | <img width="2000" height="0" alt="">                                             | Alusta           | Julkaistu  | Tunnetut näkemykset |
| --: | -------------------------------------------------------------------------------- | ---------------- | ---------- | ------------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram        | 2026-07-18 |           3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram        | 2026-08-05 |           1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube          | 2026-08-21 |           1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube          | 2026-07-26 |             785,126 |
|   5 | [avoin pino](https://www.instagram.com/reel/DaSs65mMrHk/)                        | Instagram        | 2026-07-02 |             692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok           | 2026-08-06 |             685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok           | 2026-07-29 |             620,400 |
|   8 | [nikotech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)        | TikTok           | 2026-08-09 |             610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube          | 2026-07-22 |             547,609 |
|  10 | [Nick automatisoi](https://www.youtube.com/shorts/fZIBK_4fKq8)                   | YouTube shortsit | 2026-07-18 |             426,596 |

Tekijän nimet ja kuvatekstit ovat omia. Jotkut lupaavat enemmän kuin OmniRoute takaa; palveluntarjoajan kiintiöt ja ehdot päättävät, mitä todella saat.

### Jos haluat numeroita

| <img width="2000" height="0" alt=""> alusta |    Videot | Tunnetut näkemykset |
| ------------------------------------------- | --------: | ------------------: |
| YouTube                                     |     2,241 |          15,777,751 |
| Instagram                                   |       620 |          17,429,503 |
| TikTok                                      |       695 |          11,867,295 |
| **Kokonais**                                | **3,556** |      **45,074,549** |

Tilannekuva 2026-12-06:** 3 556 ainutlaatuista videota** (YouTube 2 241 · TikTok 695 · Instagram 620),** 45 074 549 tunnettua näyttökertaa** ,** 2 155 kanavaa ja profiilia** . Kanoninen URL yhdistää kaksoiskappaleet säilyttäen suurimman määrän. videoita, joilla ei ole vielä katselukertoja, ei lasketa. Keräysajat vaihtelevat alustan mukaan.

### Jos teit videon

**Teitkö videon OmniRoute?** Avaa [ongelma](https://github.com/cheaper-inference/OmniRoute/issues/new) tai [keskustelu](https://github.com/cheaper-inference/OmniRoute/discussions) linkin avulla, niin lisäämme sen tähän.

<br/>

<br/>

<div align="center">

# Yhteisö ja apu

> Kaikki yhdessä paikassa — seuraa ylläpitäjää, keskustele yhteisön kanssa tai avaa ongelma.

| kanava                                       | Missä/miten                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 💼**LinkedIn** — seuraa ylläpitäjää          | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                      |
| 🐙**GitHub** — seuraa julkaisuja ja vinkkejä | [@diegosouzapw](https://github.com/diegosouzapw)                                                                               |
| 💬 **Discord**                               | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                         |
| ✈️ **Telegram**                              | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                         |
| 🟢**WhatsApp — 🌍 Global**                   | [liittyä ryhmään](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                             |
| 🟢**WhatsApp — 🇧🇷 Brasil**                   | [entrar no grupo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                             |
| 🌍** Verkkosivusto**                         | [omniroute.online](https://omniroute.online)                                                                                   |
| 🌍**🌍StHub OmniRoute yhteisö (ilmainen)**   | [portaalin pätkä](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                       |
| 📦** Lähdekoodi**                            | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                       |
| 🐛** Ilmoita virheestä**                     | [avaa ongelma](https://github.com/cheaper-inference/OmniRoute/issues) — liitä `npm run system-info` output                     |
| 🤝** Osallistu**                             | [CONTRIBUTING.md](CONTRIBUTING.md) · [haarautumis- ja julkaisumalli](docs/ops/BRANCHING_MODEL.md) · valitse `good first issue` |
| 💚** Tue projektia**                         | [Tapoja tukea ↑](#-support-omniroute) · [GitHub -sponsoreita](https://github.com/sponsors/diegosouzapw)                        |

</div>

---

<br/>
<br/>

## Teknologiapino

Mihin OmniRoute perustuu, kuten [`package.json`](package.json) määrittää haarassa `release/v3.8.55`.

<table>
  <tr><th align="left">Taso</th><th align="left">Teknologia</th></tr>
  <tr><td nowrap><b>Ajoympäristö</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x alkaen versiosta 22.22.2 ja 24.x–26.x). Bun 1.4.2 on kiinnitetty vain muutamien koontikomentosarjojen suorittamista ja parhaan yrityksen yhteensopivuuspolkua varten; se ei ole tuettu ajoympäristö</td></tr>
  <tr><td nowrap><b>Kieli</b></td><td>TypeScript 6 sovellukselle ja suoratoistomoottorille (<code>src/</code> ja <code>open-sse/</code>); <code>omniroute</code>-CLI hakemistossa <code>bin/</code> on ES-moduulimuotoista JavaScriptiä</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4 sekä vendoroitu Keak CI UI Kit (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Tietokanta</b></td><td>SQLite WAL-kirjauksella better-sqlite3:n kautta ja ajurien varaketjulla — 178 moduulia hakemistossa <code>src/lib/db/</code>, 269 migraatiota</td></tr>
  <tr><td nowrap><b>Muisti</b></td><td>SQLite FTS5 -kokotekstihaku + int8-kvantisointia käyttävät vektoriupotukset tyypitetyllä vaimenemisella; valinnainen Qdrant</td></tr>
  <tr><td nowrap><b>Skeemat</b></td><td>Zod 4 — API-sopimukset sekä MCP-työkalujen syötteiden ja tulosteiden validointi</td></tr>
  <tr><td nowrap><b>Protokollat</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 työkalua) + A2A v0.3 (JSON-RPC 2.0 + SSE) sekä A2A v1.0 -asiakasyhteensopivuus</td></tr>
  <tr><td nowrap><b>Suoratoisto</b></td><td>Server-Sent Events (SSE) + WebSocket-silta (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Pakkaus</b></td><td>15 sisäänrakennettua moottoria, mukaan lukien RTK, Caveman, LLMLingua-2 (ONNX, oletuksena TinyBERT), headroom ja OmniGlyph</td></tr>
  <tr><td nowrap><b>Todennus ja tietoturva</b></td><td>OAuth 2.0 (PKCE) + JWT + API-avaimet + MCP-rajattu todennus · valinnainen Entra ID-, OIDC- ja TOTP-kirjautuminen · AES-256-GCM levossa · DOMPurify</td></tr>
  <tr><td nowrap><b>Huomaamattomuus</b></td><td>wreq-js — JA3 / JA4 TLS -sormenjäljen jäljittely, 3-tasoinen välityspalvelin</td></tr>
  <tr><td nowrap><b>Vikasietoisuus</b></td><td>Palveluntarjoajan piirikatkaisin, yhteyden jäähdytys, mallin lukitus, eksponentiaalinen perääntyminen, mukautuva pääsynhallinta</td></tr>
  <tr><td nowrap><b>Lokitus</b></td><td>pino — rakenteiset JSON-lokit pyyntökontekstilla</td></tr>
  <tr><td nowrap><b>Testaus</b></td><td>Node.js-testiajo + Vitest + Playwright — yli 9 500 testitiedostoa hakemistossa <code>tests/</code> (yksikkö-, integraatio-, E2E-, tietoturva- ja ekosysteemitestit)</td></tr>
  <tr><td nowrap><b>Alustat</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · työpöytä (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — npm-julkaisu Trusted Publishingin (OIDC) kautta ja Docker Hub -näköistiedostot julkaisun yhteydessä</td></tr>
  <tr><td nowrap><b>Linkit</b></td><td><a href="https://omniroute.online">Verkkosivusto</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Dokumentaatio

Jokainen [`docs/`](docs/) :n Markdown-tiedosto käännösten ulkopuolella on linkitetty alla sekä dokumentit, jotka ovat muualla arkistossa (avustusopas, muutosloki, paketti READMEs, OpenAPI -tiedosto). Haettavissa oleva indeksi on [`docs/README.md`](docs/README.md). Käännökset 66 kielelle ovat [`docs/i18n/`](docs/i18n/README.md) kielellä.

| Jos sinä…                                              | <img width="2000" height="0" alt=""> Lue ensin                   | Selaa sitten                       |
| ------------------------------------------------------ | ---------------------------------------------------------------- | ---------------------------------- |
| ovat uusia OmniRoute                                   | [Dokumentaatioindeksi](docs/README.md)                           | [13 asiakirjaa](#docs-start)       |
| ottavat käyttöön tai käyttävät palvelinta              | [Docker opas](docs/guides/DOCKER_GUIDE.md)                       | [24 asiakirjaa](#docs-deploy)      |
| haluavat hallita pyyntöjen reititystä                  | [Auto-Combo moottori](docs/routing/AUTO-COMBO.md)                | [20 asiakirjaa](#docs-routing)     |
| haluat seurata kulutusta ja kiintiötä                  | [Kustannusten ja kulujen seuranta](docs/guides/COST_TRACKING.md) | [10 asiakirjaa](#docs-usage)       |
| yhdistävät tietyn palveluntarjoajan                    | [Palveluntarjoajan viite](docs/reference/PROVIDER_REFERENCE.md)  | [33 asiakirjaa](#docs-providers)   |
| haluat tallentaa tunnuksia tai lisätä kontekstia       | [Pakkausopas](docs/compression/COMPRESSION_GUIDE.md)             | [11 asiakirjaa](#docs-compression) |
| käytä koodaustyökalua tai omniroute CLI                | [CLI Integraatiot](docs/guides/CLI-INTEGRATIONS.md)              | [17 asiakirjaa](#docs-cli)         |
| rakentavat API vastaan                                 | [API Viite](docs/reference/API_REFERENCE.md)                     | [17 asiakirjaa](#docs-api)         |
| haluat laajentaa OmniRoute tai seurata sen liikennettä | [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)      | [16 asiakirjaa](#docs-extend)      |
| reitittää ylävirran liikenne välityspalvelinten kautta | [Välityspalvelimen opas](docs/ops/PROXY_GUIDE.md)                | [6 asiakirjaa](#docs-network)      |
| tarkistavat turvallisuutta                             | [Turvallisuuspolitiikka](SECURITY.md)                            | [17 asiakirjaa](#docs-security)    |
| haluat ymmärtää koodin                                 | [Arkkitehtuuri](docs/architecture/ARCHITECTURE.md)               | [10 asiakirjaa](#docs-internals)   |
| haluavat osallistua                                    | [Osallistuminen](CONTRIBUTING.md)                                | [25 asiakirjaa](#docs-project)     |
| etsivät omaisuustodistusta                             | [Lippukuvakkeet](docs/assets/flags/README.md)                    | [1 asiakirja](#docs-records)       |

<a id="docs-start"></a>

### Jos olet uusi OmniRoute

Asenna, yhdistä ensimmäinen palveluntarjoaja ja tutustu kojelautaan. Aihe:** Aloittaminen** .

| Asiakirja                                                                | <img width="2000" height="0" alt=""> Mitä se vastaa                                       | Tiedosto                                   |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Dokumentaatioindeksi](docs/README.md)                                   | Koko dokumentaatiosarjan navigoitava hakemisto tarkoituksen mukaan ryhmiteltynä           | `docs/README.md`                           |
| [Pika-aloitusopas](docs/getting-started/QUICK-START.md)                  | Asenna, yhdistä kelvollinen palveluntarjoaja ja osoita IDE osoitteeseen OmniRoute         | `docs/getting-started/QUICK-START.md`      |
| [Palveluntarjoajien opas](docs/getting-started/PROVIDERS-GUIDE.md)       | Mikä palveluntarjoaja on ja kuinka yhdistää AI -mallit OmniRoute hen                      | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Ilmainen tasojen opas](docs/getting-started/FREE-TIERS-GUIDE.md)        | Kuinka palveluntarjoajan ilmainen pääsy toimii ja miten se yhdistetään vastuullisesti     | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Automaattinen yhdistelmäopas](docs/getting-started/AUTO-COMBO-GUIDE.md) | Aloitteleva johdatus siihen, että OmniRoute voi valita mallin pyynnöstä                   | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Verkkoevästeiden tarjoajat](docs/getting-started/WEB-COOKIE-GUIDE.md)   | Käytä AI palvelua nykyisen selainistunnon kautta API -avaimen sijaan                      | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Itseisäntäopas](docs/getting-started/SELF_HOST_GUIDE.md)                | Viiden minuutin itseisännöity käyttöönotto Docker Composella                              | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Käyttöopas](docs/guides/USER_GUIDE.md)                                  | Palveluntarjoajat, yhdistelmät, CLI -integraatio ja käyttöönotto                          | `docs/guides/USER_GUIDE.md`                |
| [Asennusopas](docs/guides/SETUP_GUIDE.md)                                | Jokainen asennustapa, CLI työkalun kokoonpano, MCP/A2A asetukset ja aikakatkaisun viritys | `docs/guides/SETUP_GUIDE.md`               |
| [Ominaisuudet Galleria](docs/guides/FEATURES.md)                         | Visuaalinen esittely jokaisesta kojelaudan osiosta                                        | `docs/guides/FEATURES.md`                  |
| [Tasot](docs/guides/TIERS.md)                                            | Kuinka palveluntarjoajat ryhmitellään kolmeen taloudelliseen tasoon reititystä varten     | `docs/guides/TIERS.md`                     |
| [Vianetsintä](docs/guides/TROUBLESHOOTING.md)                            | Yleisiä ongelmia ja niiden korjauksia, mukaan lukien asennusvaroitukset                   | `docs/guides/TROUBLESHOOTING.md`           |
| [Asennuksen poistoopas](docs/guides/UNINSTALL.md)                        | Puhdas poisto jokaiselle asennustavalle                                                   | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Jos otat käyttöön tai käytät palvelinta

Suorita OmniRoute kannettavalla tietokoneella, VPS, konttialustalla tai puhelimella ja määritä se. Aihe:** Asenna, ota käyttöön ja määritä** .

| <img width="2000" height="0" alt=""> asiakirja                       | Mitä se vastaa                                                                              | Tiedosto                                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker opas](docs/guides/DOCKER_GUIDE.md)                           | Docker run, profiilien luominen, Caddy HTTPS, tunnelit ja kuvatunnisteet                    | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman opas](contrib/podman/README.md)                              | Podman-kirjoitus- ja Quadlet-järjestelmäintegraatio, SELinux toteaa                         | `contrib/podman/README.md`                |
| [Päätön Linux VPS -nippu](contrib/vps/README.md)                     | Suorita julkaistu palvelinkuva Linux VPS :ssä ilman työpöytää                               | `contrib/vps/README.md`                   |
| [Windows avustajat](contrib/windows/README.md)                       | Suorita OmniRoute Windows -lähdekassasta kaksoisnapsauttamalla komentosarjoja               | `contrib/windows/README.md`               |
| [VM käyttöönotto](docs/ops/VM_DEPLOYMENT_GUIDE.md)                   | VM + nginx + Cloudflare käyttöönotto, päästä päähän                                         | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io-käyttöönotto](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)           | Ota käyttöön Fly.io-sivustolla jatkuvalla tallennustilalla                                  | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetesin käyttöönotto](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | Kustomize k3s- ja k8s-peittokuvat sekä ruorikaavio                                          | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Päätön tila](docs/guides/HEADLESS.md)                               | Suorita vain `/v1/*` -välityspalvelinta ilman kojelautaa                                    | `docs/guides/HEADLESS.md`                 |
| [Electron Desktop Guide](docs/guides/ELECTRON_GUIDE.md)              | Työpöytäsovellus Windows, macOS ja Linux                                                    | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron -sovelluksen lähde](electron/README.md)                    | Kuinka työpöydän kääre on rakennettu ja pakattu                                             | `electron/README.md`                      |
| [Termux opas](docs/guides/TERMUX_GUIDE.md)                           | Suorita OmniRoute päättömänä palvelimena Androidissa                                        | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA opas](docs/guides/PWA_GUIDE.md)                                 | Asenna kojelauta progressiivisena verkkosovelluksena                                        | `docs/guides/PWA_GUIDE.md`                |
| [Paikallinen Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)    | OmniRoute Docker :ssä Ollama ollessa käynnissä isännässä                                    | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](docs/guides/DOCKER_MODEL_RUNNER.md)            | Käytä Docker Model Runneria paikallisena palveluntarjoajana                                 | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Selaimen kirjautumissäilö](docker/vnc-browser/README.md)            | Erillinen selain palveluntarjoajille, jotka tarvitsevat interaktiivisen verkkokirjautumisen | `docker/vnc-browser/README.md`            |
| [Kaukosäädintila](docs/guides/REMOTE-MODE.md)                        | Aja etä- OmniRoute kannettavalta tietokoneeltasi CLI -soveltuvilla tunnuksilla              | `docs/guides/REMOTE-MODE.md`              |
| [Tunneliopas](docs/ops/TUNNELS_GUIDE.md)                             | Paljasta paikallinen palvelin julkisesti tunneleiden kautta                                 | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis tuotantokokoonpano](docs/ops/REDIS_PRODUCTION_CONFIG.md)      | Valinnainen Redis välimuistiin, affiniteettiin ja usean ilmentymän asetuksiin               | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Tietokannan opas](docs/ops/DATABASE_GUIDE.md)                       | Kaavio, siirrot ja tietokantatoiminnot                                                      | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                         | Kuinka SQLite -ohjain ratkaistaan käynnistyksen yhteydessä                                  | `docs/ops/SQLITE_RUNTIME.md`              |
| [Ympäristömuuttujat](docs/reference/ENVIRONMENT.md)                  | Jokainen `.env` muuttuja ja sen oletusarvo                                                  | `docs/reference/ENVIRONMENT.md`           |
| [Ominaisuusliput](docs/reference/FEATURE_FLAGS.md)                   | Runtime-kytkimet ja niiden muuttaminen                                                      | `docs/reference/FEATURE_FLAGS.md`         |
| [Hallinnon todennus](docs/guides/MANAGEMENT-AUTH.md)                 | Neljä tunnisteryhmää, jotka voivat valtuuttaa hallintareittejä                              | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n opas](docs/guides/I18N.md)                                     | 67 kielen tuki, käännöstyönkulku ja RTL                                                     | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Jos haluat hallita pyyntöjen reititystä

Yhdistelmät, strategiat, varavaihtoehdot ja kolme sietokykymekanismia. Aihe:** Reititys, yhdistelmät ja joustavuus** .

| <img width="2000" height="0" alt=""> asiakirja                                 | Mitä se vastaa                                                                            | Tiedosto                                        |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Auto-Combo moottori](docs/routing/AUTO-COMBO.md)                              | Pisteytystekijät, strategiat, tilapaketit ja itsensä parantaminen                         | `docs/routing/AUTO-COMBO.md`                    |
| [Tilaus ensimmäinen reititys](docs/routing/SUBSCRIPTION_LADDER.md)             | Suosi liittymän sisältämiä yhteyksiä ennen maksullisia                                    | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                           | Kieltäydy kaikista kohteista, jotka eivät ole todistettavasti ilmaisia                    | `docs/routing/STRICT_ZERO_COST.md`              |
| [Kiintiönjakomoottori](docs/routing/QUOTA_SHARE.md)                            | Jaa jaetun tilin aikaperusteinen kiintiö avaimille                                        | `docs/routing/QUOTA_SHARE.md`                   |
| [API-avainyhteysasetus](docs/routing/API_KEY_CONNECTION_PREFERENCE.md)         | Reititä jokainen projekti omalle ensisijaiselle tililleen varatoiminnolla                 | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Mallin altistuminen allow/deny luettelo](docs/routing/MODEL_EXPOSURE_LIST.md) | Kurkkaa, mitä malleja `/v1/models` mainostaa                                              | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Mallin älykkyys](docs/routing/MODEL_INTELLIGENCE.md)                          | Yleisöstä peräisin oleva ELO -laatuinen signaali, jota käytetään reitityksessä            | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Päättelyn reititys](docs/routing/REASONING_ROUTING.md)                        | Sääntelee sitä reittiä perustelevien tarpeiden mukaan                                     | `docs/routing/REASONING_ROUTING.md`             |
| [Päättelyn uusinta](docs/routing/REASONING_REPLAY.md)                          | Toista päättelysisältöä palveluntarjoajille, jotka tarvitsevat sitä seuraavissa vuoroissa | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministinen reititys](docs/routing/DETERMINISTIC_ROUTING.md)              | Deterministiset strategiat itseisännöidylle merkinnälle                                   | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Itseisännöity OpenAI -merkintä](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)     | Reititä `/v1/chat/completions` omille OpenAI-yhteensopiville palvelimillesi               | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Kelvolliset tyhjät käännökset](docs/routing/EMPTY_TURNS.md)                   | Kuinka avustajan käännökset ilman näkyvää tekstiä säilyvät                                | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaos Mode](docs/guides/CHAOS-MODE.md)                                        | Lähetä yksi tehtävä usealle palveluntarjoajalle kerralla                                  | `docs/guides/CHAOS-MODE.md`                     |
| [Miettivä budjetti](docs/guides/THINKING_BUDGET.md)                            | Kirjoita uudelleen asiakkaan ajattelu- ja päättelyparametrit matkalla palveluntarjoajiin  | `docs/guides/THINKING_BUDGET.md`                |
| [Resilienssiopas](docs/architecture/RESILIENCE_GUIDE.md)                       | Katkaisija, kytkennän jäähdytys ja mallin lukitus                                         | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Mukautuva reititys](docs/architecture/ADAPTIVE_ROUTING.md)                    | Reititystapahtumat, laadukas palaute ja selitettävyys                                     | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Sisäänpääsykaistat](docs/architecture/admission-lanes.md)                     | Kaksikaistajärjestelmät, mitkä portit kumpikin ja mihin ne ilmoittavat                    | `docs/architecture/admission-lanes.md`          |
| [Reitityskäytäntö](docs/OMNIROUTE_ROUTING_POLICY.md)                           | Järjestys, jossa jako-, kunto-, kiintiö- ja latenssisääntöjä sovelletaan                  | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Palveluntarjoajan vikasieto](docs/OMNIROUTE_PROVIDER_FAILOVER.md)             | Miten epäonnistumiset luokitellaan ennen uudelleenyrityspäätöksiä                         | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Varauksen vaihto](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                       | Jako vs. toimittajakiintiö                                                                | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Jos haluat seurata kulutusta ja kiintiötä

Kustannusarvio, kiintiöiden seuranta, joukkuebudjetit ja vapaan tason tiedot. Aihe:** Käyttö, kiintiö ja hinta** .

| <img width="2000" height="0" alt=""> asiakirja                                     | Mitä se vastaa                                                                              | Tiedosto                                   |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Kustannusten ja kulujen seuranta](docs/guides/COST_TRACKING.md)                   | Kuinka pyynnön kustannukset arvioidaan, kirjataan ja raportoidaan                           | `docs/guides/COST_TRACKING.md`             |
| [Käyttö, kiintiö ja kulutus](docs/guides/USAGE_QUOTA_GUIDE.md)                     | Käyttöanalytiikka, kiintiökortit ja avainkohtaiset rajoitukset                              | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Joukkueen kustannuskeskukset](docs/guides/TEAM_COST_CENTERS.md)                   | Ryhmittele avaimet yhden laskutusomistajan alle jaetuilla budjeteilla                       | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Avainmallit](docs/guides/KEY-TEMPLATES.md)                                        | Uudelleenkäytettävät, salattomat otokset API näppäinasetuksista                             | `docs/guides/KEY-TEMPLATES.md`             |
| [Välimuistissa olevien syötteiden raportointi](docs/ops/CACHED_INPUT_REPORTING.md) | Kuinka välimuistin lukutunnisteet näkyvät analytiikassa                                     | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Kiintiön telemetria](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                           | Palveluntarjoajan kiintiötelemetria vs. kirjanpito                                          | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Ilmaiset tasot ja ilmaisen tokenin budjetti](docs/reference/FREE_TIERS.md)        | 33 allasta julkaistulla kiintiöllä ja 343 luetteloriviä vapaalla pääsyllä                   | `docs/reference/FREE_TIERS.md`             |
| [Ilmaiset tarjoajien sijoitukset](docs/guides/FREE_PROVIDER_RANKINGS.md)           | Arena ELO -sijoitukset ja todellisen liikenteen luotettavuus ilmaisille palveluntarjoajille | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Seuranta ja havainnointi](docs/ops/MONITORING_GUIDE.md)                           | Terveyden päätepisteet, mittarit ja lokit                                                   | `docs/ops/MONITORING_GUIDE.md`             |
| [Seuranta ja kustannusten navigointi](docs/architecture/MONITORING_SECTIONS.md)    | Seuranta- ja kustannussivujen rakenne                                                       | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Jos yhdistät tietyn palveluntarjoajan

Palveluntarjoajaluettelo ja oppaita tarjoajille, joilla on erityisasetukset. Aihe:** Palveluntarjoajat** .

| <img width="2000" height="0" alt=""> asiakirja                                 | Mitä se vastaa                                                                            | Tiedosto                                           |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Palveluntarjoajan viite](docs/reference/PROVIDER_REFERENCE.md)                | Luotu luettelo kaikista rekisteröidyistä palveluntarjoajista                              | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Palveluntarjoajat poistettu](docs/reference/REMOVED_PROVIDERS.md)             | Palveluntarjoajat poistettu operaattorin pyynnöstä                                        | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Provider Plugin Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)         | JSON-turvallinen palveluntarjoajan ominaisuusluettelo                                     | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude koodi (OAuth)](docs/providers/CLAUDE_CODE.md)                          | Palvele Claude -malleja Claude Code -tilin kautta                                         | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude -koodin määritystunnus](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)     | Yhdistä `claude setup-token` -tunnuksella                                                 | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                     | OpenAI-muotoiset pyynnöt autentikoidun claude.ai-istunnon kautta                          | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                           | Bridge Codex Responses kääntyy ChatGPT Webin kautta                                       | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web pysyvä CDP -profiili](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)  | Käytä uudelleen pysyvää Chrome DevTools -profiilia                                        | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server -palveluntarjoaja](docs/guides/CODEX-APP-SERVER-PROVIDER.md) | Kaksi tapaa käyttää OpenAI Codex - OmniRoute                                              | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                             | Kokeellinen Copilot toimittaja ja sen politiikkaa koskevat varoitukset                    | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                        | OpenAI-muotoiset pyynnöt Microsoft 365 Copilot n kautta                                   | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API avain ja CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)            | Aseta Cursor OmniRoute :n taakse ilman IDE istuntoa                                       | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor Docker:ssä](docs/providers/CURSOR-DOCKER.md)                           | Cursor palveluntarjoajan asetukset, kun OmniRoute toimii säilössä                         | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor kuvan luominen](docs/providers/CURSOR_IMAGE.md)                        | Cursor plan kuvat `/v1/images/generations`:ssä                                            | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed Docker:ssä](docs/providers/ZED-DOCKER.md)                                 | Zed -tilin tuonti, kun OmniRoute toimii säilössä                                          | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity perehdytys](docs/guides/ANTIGRAVITY-ONBOARDING.md)                | Yhdistä Google One AI (Antigravity) -tilit                                                | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro asetukset](docs/guides/KIRO_SETUP.md)                                    | Lisää Kiro tilejä (AWS-isännöity koodausassistentti).                                     | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                   | Asenna AgentRouter Anthropic -yhteensopiva rele                                           | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba ja Qwen perheet](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Kuinka Alibaba ja Qwen -toimittajaperheet jaetaan                                         | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                             | Reititä ChatPlayground Azure-, LMSYS ja Perplexity-päätepisteiden läpi                    | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demonien reitti](docs/providers/DEMON_ROUTE.md)                               | Ulkoisesti isännöity OpenAI-yhteensopiva yhdyskäytävä                                     | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax koodi](docs/providers/MINIMAX_CODE.md)                                | Ohjaa chat hallitun MiniMax tilausyhdyskäytävän kautta                                    | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate ja Cerebrium](docs/providers/REPLICATE-CEREBRIUM.md)                | Chat-palveluntarjoajat lisätty Free-LLM-hakemistosta                                      | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Rakenna OAuth mediaa](docs/providers/grok-cli-media.md)                  | Kuvia, videoita ja puhetta Grok Build -yhteyden kautta                                    | `docs/providers/grok-cli-media.md`                 |
| [Grok kuvan luominen](docs/guides/GROK_IMAGES.md)                              | Grok -kuvat `/v1/images/generations`:ssä                                                  | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode kuvan syöttö](docs/ops/ZCODE_IMAGES.md)                                 | Alkuperäiset kuvalohkot ZCode suorittajalle                                               | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude silta](docs/DEVIN_CLAUDE_BRIDGE.md)                              | Suorita todellinen Claude -koodin suoritusaika OmniRoute:n Anthropic -päätepisteen kautta | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal natiivi APIs](docs/integrations/FAL_NATIVE.md)                            | Opt-in fal multimodaalinen malli APIs                                                     | `docs/integrations/FAL_NATIVE.md`                  |
| [Mukautetut JSON API -solmut](docs/guides/CUSTOM_JSON_API.md)                  | Yhdistä JSON -päätepisteet, jotka eivät puhu OpenAI -muotoa                               | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Tuo palveluntarjoajat CSV tai JSON](docs/providers/CSV-IMPORT.md)             | Luo useita API-avainyhteyksiä yhdestä tiedostosta                                         | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync -laajennus](docs/guides/SESSION-SYNC-EXTENSION.md)       | Pidä verkkopalveluntarjoajan istunnot synkronoituna                                       | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Istunnon synkronoinnin laajennuslähde](contrib/session-sync/README.md)        | Chrome-laajennus ja silmukkasilta, jotka synkronoivat istunnon evästeet                   | `contrib/session-sync/README.md`                   |
| [Vahvista mukautettu malli](docs/guides/MODEL-VALIDATION.md)                   | `omniroute models test-add` ennen mallin lisäämistä                                       | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Jos haluat tallentaa tunnuksia tai lisätä kontekstia

Nopeat pakkausmoottorit, kontekstilähteet ja pysyvä muisti. Aihe:** Pakkaus, konteksti ja muisti** .

| <img width="2000" height="0" alt=""> asiakirja                            | Mitä se vastaa                                                     | Tiedosto                                         |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| [Pakkausopas](docs/compression/COMPRESSION_GUIDE.md)                      | Tilat, laukaisimet ja ennakoiva pakkausputki                       | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Kompressiomoottorit](docs/compression/COMPRESSION_ENGINES.md)            | Moottorisopimukset, pinotut putkistot ja dashboard/API/MCP -pinnat | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK Kompressio](docs/compression/RTK_COMPRESSION.md)                     | Komento-ulostulopakkaus, suodattimet ja raakatulosteen palautus    | `docs/compression/RTK_COMPRESSION.md`            |
| [Pakkaussääntöjen muoto](docs/compression/COMPRESSION_RULES_FORMAT.md)    | JSON -sääntöpaketin skeemat Cavemanille ja RTK                     | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Pakkauksen kielipaketit](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Kielentunnistus ja Caveman-sääntöpaketin luonti                    | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Kompression pidentäminen](docs/compression/EXTENDING_COMPRESSION.md)     | Lisää oma moottorisi tai askelmasi putkeen                         | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegoitu kontekstin muokkaus](docs/compression/CONTEXT_EDITING.md)      | Vain Clauden kontekstinhallinta delegoitu Anthropic                | `docs/compression/CONTEXT_EDITING.md`            |
| [Muisti](docs/frameworks/MEMORY.md)                                       | Pysyvä keskustelumuisti FTS5 lla ja vektoreilla                    | `docs/frameworks/MEMORY.md`                      |
| [Local Corpus -konteksti](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)        | Paljasta yksi hyväksytty tekstitiedostojen hakemisto kontekstiksi  | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion kontekstissa](docs/frameworks/NOTION_CONTEXT.md)                  | Käytä Notion -työtilaa kontekstilähteenä                           | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian kontekstissa](docs/frameworks/OBSIDIAN_CONTEXT.md)              | Käytä Obsidian holvia kontekstilähteenä                            | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Jos käytät koodaustyökalua tai omniroute CLI

Määritä koodaus CLIs ja editorit ja käytä `omniroute` -komentoa. Aihe:**CLI työkalut ja koodausaineet** .

| <img width="2000" height="0" alt=""> asiakirja                                 | Mitä se vastaa                                                          | Tiedosto                                      |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | --------------------------------------------- |
| [CLI Integraatiot](docs/guides/CLI-INTEGRATIONS.md)                            | `setup-*`, `configure` ja `run` jokaiselle tuetulle työkalulle          | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools viite](docs/reference/CLI-TOOLS.md)                                 | Työkalukohtaiset asennusohjeet CLIs ja editorien koodaamiseen           | `docs/reference/CLI-TOOLS.md`                 |
| [Claude -koodin konfigurointi](docs/guides/CLAUDE-CODE-CONFIGURATION.md)       | Osoita Claude koodi paikalliseen tai etä- OmniRoute hen                 | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI -kokoonpano](docs/guides/CODEX-CLI-CONFIGURATION.md)                | Käytä Codex CLI OmniRoute kanssa taustaohjelmana                        | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode integraatio](docs/frameworks/OPENCODE.md)                            | Kuinka OpenCode lukee OmniRoute:n luetteloa                             | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 -laajennus](docs/guides/OPENCODE-V2-PLUGIN.md)                    | Asenna ja määritä `@omniroute/opencode-plugin-v2`                       | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 paketti](@omniroute/opencode-plugin-v2/README.md)          | Paketti README OpenCode v2 -laajennukselle                              | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin-paketti](@omniroute/opencode-plugin/README.md)                | Paketti README OpenCode v1 -laajennukselle                              | `@omniroute/opencode-plugin/README.md`        |
| [avoimen koodintarjoajan paketti](@omniroute/opencode-provider/README.md)      | Vanha konfiguraatiogeneraattori OpenCode                                | `@omniroute/opencode-provider/README.md`      |
| [OpenCode -istunnon identiteetti](docs/reference/OPENCODE-SESSION-IDENTITY.md) | Kuinka OpenCode keskustelutunnukset säilytetään vuorotellen             | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | OmniRoute mallit VS Coden alkuperäisessä Copilot keskusteluvalitsimessa | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI seuralainen](docs/guides/CLI-COMPANION.md)                                | Vain kopiokoneen kojelautakumppani CLI                                  | `docs/guides/CLI-COMPANION.md`                |
| [CLI malliluettelo](docs/guides/CLI-MANUAL-MODELS.md)                          | Lue luetteloa ja hallitse manuaalisia mallin metatietoja CLI            | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI käynnistää sopimuksia](docs/guides/CLI-LAUNCH-CONTRACTS.md)               | Jaettu luettelo CLI -tunnuksille, käynnistykselle ja määrityksille      | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI savutestit](docs/guides/CLI-SMOKE-TESTS.md)                               | Eristetty johtosarja asennetulle CLIs-koodaukselle                      | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI -kokoonpanon esikatselut](docs/security/CLI-CONFIGURATION.md)             | Miten asetusten esikatselut ja kirjoitukset valtuutetaan                | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI konetunnuksen tunnus](docs/security/CLI_TOKEN.md)                         | Kuinka CLI -komennot todennetaan paikalliseen hallintaan API            | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Jos rakennat API vastaan

HTTP API, OpenAPI, MCP, A2A, ACP ja pilviagentit. Aihe:**APIs ja agenttiprotokollat** .

| <img width="2000" height="0" alt=""> asiakirja                      | Mitä se vastaa                                                    | Tiedosto                                   |
| ------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------ |
| [API Viite](docs/reference/API_REFERENCE.md)                        | Julkinen `/v1` pinta ja eniten käytetyt hallinnan päätepisteet    | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI spec](docs/openapi.yaml)                                   | Koneluettava OpenAPI 3.1 -spesifikaatio                           | `docs/openapi.yaml`                        |
| [OpenAI yhteensopivuus](docs/reference/OPENAI_COMPATIBILITY.md)     | OpenAI-muotoinen asiakas API osoitteessa `/v1`                    | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Upotusten runbook](docs/reference/EMBEDDINGS.md)                   | Ohjeita käyttäjälle `POST /v1/embeddings`                         | `docs/reference/EMBEDDINGS.md`             |
| [Pika-aloituskoodiesimerkkejä](examples/quickstart/README.md)       | Kopioi ja liitä Python-, Node.js, PHP ja cURL -skriptit           | `examples/quickstart/README.md`            |
| [Relay backend strategia](docs/reference/RELAY_BACKEND_STRATEGY.md) | Kolme reletilaa `/api/v1/relay/chat/completions`                  | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Releen vianmääritys](docs/reference/RELAY_TROUBLESHOOTING.md)      | Vercel, Deno ja Cloudflare releongelmat                           | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP -palvelinopas](docs/frameworks/MCP-SERVER.md)                  | Asennus, kuljetukset ja 110-työkalun referenssi                   | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Palvelin README](open-sse/mcp-server/README.md)                | 110 MCP -työkalua, IDE -konfiguraatioita, Python/TS/Go asiakkaita | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)               | Document-to-Markdown MCP -palvelinintegraatio                     | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Integraatioindeksi](docs/integrations/README.md)                   | Ulkoiset palvelut ja työkalut, jotka integroituvat OmniRoute      | `docs/integrations/README.md`              |
| [A2A -palvelinopas](docs/frameworks/A2A-SERVER.md)                  | Agenttikortti, tehtävät, taidot ja suoratoisto                    | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Palvelin README](src/lib/a2a/README.md)                        | JSON-RPC 2.0 -protokolla, taitojen ja tehtävien hallinta          | `src/lib/a2a/README.md`                    |
| [Agent Protocols Guide](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)   | Milloin käyttää A2A, ACP tai pilviagentteja                       | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                       | Agent Client Protocol -rekisteri ja CLI -käynnistimet             | `docs/frameworks/ACP.md`                   |
| [Pilviagentit](docs/frameworks/CLOUD_AGENT.md)                      | Orkesteroi Codex Cloud, Cursor, Devin ja Jules                    | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                       | Ohjaa IDE agentin HTTPS -liikenne uudelleen OmniRoute kautta      | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Jos haluat laajentaa OmniRoute tai katsella sen liikennettä

Lisäosat, taidot, sulautetut palvelut, webhookit, vienti ja studiot. Aihe:** Laajenna ja tarkkaile** .

| <img width="2000" height="0" alt=""> asiakirja                         | Mitä se vastaa                                                        | Tiedosto                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin Marketplace](docs/frameworks/PLUGIN_MARKETPLACE.md)            | Itsenäiset palvelinlaajennukset ja niiden asentaminen                 | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin System](docs/frameworks/PLUGINS.md)                        | Laajenna `omniroute` CLI tä `omniroute-cmd-*` -laajennuksilla         | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                            | Plugin API viittaus                                                   | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse-liitännäinen esimerkki](examples/plugins/langfuse/README.md) | Lähettää Langfuse-jäljet jokaisesta reititetystä valmistumisesta      | `examples/plugins/langfuse/README.md`    |
| [Skills Framework](docs/frameworks/SKILLS.md)                          | Uudelleenkäytettäviä ominaisuuksia malleille ja käyttäjille           | `docs/frameworks/SKILLS.md`              |
| [Agent Skills -luettelo](docs/frameworks/AGENT-SKILLS.md)              | SKILL.md -tiedostoja, jotka opettavat agentteja käyttämään OmniRoute  | `docs/frameworks/AGENT-SKILLS.md`        |
| [Sulautetut palvelut](docs/frameworks/EMBEDDED-SERVICES.md)            | Sivuvaunutyökalut, jotka OmniRoute asentaa ja valvoo                  | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Reitittimen taustajärjestelmät](docs/architecture/ROUTER_BACKENDS.md) | Sopimus alkuperäisille, Bifrost-, CLIProxy ja muille taustaohjelmille | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                | HTTP webhookeja alustatapahtumiin                                     | `docs/frameworks/WEBHOOKS.md`            |
| [Lokin vienti](docs/frameworks/LOG-EXPORT.md)                          | Puhelulokien jatkuva vienti analytiikkakauppoihin                     | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                      | Reitityksen ja mallin laadun vertailu                                 | `docs/frameworks/EVALS.md`               |
| [Liikennetarkastaja](docs/frameworks/TRAFFIC_INSPECTOR.md)             | LLM-tietoinen HTTPS liikenteen debuggeri                              | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Leikkikenttä Studio](docs/frameworks/PLAYGROUND_STUDIO.md)            | Kojelaudan leikkipaikka                                               | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Hakutyökalut Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)          | Web-haku ja -palveluntarjoajien haku yhdessä studiossa                | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Tutka](docs/frameworks/RADAR.md)                                      | Opt-in allekirjoitettu ilmainen malliluettelon peittokuva             | `docs/frameworks/RADAR.md`               |
| [Pelillistäminen](docs/frameworks/GAMIFICATION.md)                     | Paikallinen XP, putket ja tulostaulukot                               | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Jos reitität ylävirran liikennettä välityspalvelinten kautta

Lähtevät välityspalvelimet, välityspalvelinvarastot ja poistumissäätimet. Aihe:** Välityspalvelimet ja verkko** .

| <img width="2000" height="0" alt=""> asiakirja                                    | Mitä se vastaa                                                       | Tiedosto                             |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------ |
| [Välityspalvelimen opas](docs/ops/PROXY_GUIDE.md)                                 | HTTP, HTTPS ja SOCKS5 välityspalvelimet ylävirran liikennettä varten | `docs/ops/PROXY_GUIDE.md`            |
| [Nimetty joukkovälityspalvelimen tuonti](docs/ops/PROXY_BULK_IMPORT.md)           | Liitä monta nimettyä välityspalvelinta kerralla                      | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Välityspalvelimen hyötykuormaliikenne](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)        | Välityspalvelinkohtaiset lataus- ja latauslaskurit                   | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Paikallinen välityspalvelimen ydinkokoonpano](docs/routing/PROXY_CORE_CONFIG.md) | Luo paikallinen ydinkokoonpano tilauksesta                           | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Ilmaiset välityspalvelimet API](docs/reference/FREE_PROXIES_API.md)              | Kuratoitu ilmainen välityspalvelinpooli ja sen API                   | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP -perhepolitiikka](docs/security/EGRESS_POLICY.md)                      | Pakota IPv4 tai IPv6 välityspalvelinta kohti                         | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Jos tarkistat turvallisuutta

Todennus, suojakaiteet, karkaisu ja toimitusketju. Aihe:** Turvallisuus ja vaatimustenmukaisuus** .

| <img width="2000" height="0" alt=""> asiakirja                          | Mitä se vastaa                                                              | Tiedosto                                  |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------- |
| [Turvallisuuspolitiikka](SECURITY.md)                                   | Haavoittuvuusraportointi ja tuetut versiot                                  | `SECURITY.md`                             |
| [Suojakaiteet](docs/security/GUARDRAILS.md)                             | PII, pikaruiskutus ja modaliteettisuojakaiteet                              | `docs/security/GUARDRAILS.md`             |
| [Päättele auth-asento](docs/security/INFERENCE_AUTH_POSTURE.md)         | Miten `/v1/models` ja päätepäätepisteet portitetaan                         | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Valtuutusopas](docs/architecture/AUTHZ_GUIDE.md)                       | Reittitietoinen, epäonnistuneen sulkemisen valtuutusputki                   | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Reitin vartiointitasot](docs/security/ROUTE_GUARD_TIERS.md)            | Kolme suojaustasoa hallintareiteille                                        | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Sisään ID SSO](docs/security/ENTRA_SSO.md)                             | Microsoft Entra ID -tunnukset asiakkaalle API                               | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                           | Mitkä selainalkuperät voivat lukea vastauksia                               | `docs/security/CORS.md`                   |
| [Vaatimustenmukaisuus ja tarkastus](docs/security/COMPLIANCE.md)        | Hallinnollisten ja palveluntarjoajien toimien tarkastustietueet             | `docs/security/COMPLIANCE.md`             |
| [Hiljainen opas](docs/security/STEALTH_GUIDE.md)                        | TLS ja otsikon sormenjälkien käsittely                                      | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY salaus](docs/security/MITM-TPROXY-DECRYPT.md)              | Läpinäkyvä CLIs kaappaus, joka jättää välityspalvelimen asetukset huomiotta | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Estä tunnistus](docs/security/BAN_DETECTION.md)                        | Tunnista tilikiellot alkupään virheistä                                     | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                     | Avainsanapohjainen sisältösuodatin agenttireitittimessä ylävirtaan          | `docs/security/AGENTROUTER_WAF.md`        |
| [Desinfiointivirhe](docs/security/ERROR_SANITIZATION.md)                | Pidä pinojäljet poissa vastauksista                                         | `docs/security/ERROR_SANITIZATION.md`     |
| [Julkiset valtakirjat](docs/security/PUBLIC_CREDS.md)                   | Kuinka julkiset ylävirran OAuth -arvot upotetaan                            | `docs/security/PUBLIC_CREDS.md`           |
| [Toimitusketju](docs/security/SUPPLY_CHAIN.md)                          | Lähtö- ja eheysportit npm:lle ja Docker                                     | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.devin havainnot](docs/security/SOCKET_DEV_FINDINGS.md)          | Ylläpitäjän todistus toimitusketjun havainnoista                            | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS turvallisuuden perusviiva](docs/security/LTS_SECURITY_BASELINE.md) | Suojausvalmistelut v3.9.x LTS -linjalle                                     | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Jos haluat ymmärtää koodin

Miten järjestelmä kootaan ja miten sitä muutetaan. Aihe:** Arkkitehtuuri ja sisätilat** .

| <img width="2000" height="0" alt=""> asiakirja                           | Mitä se vastaa                                                | Tiedosto                                            |
| ------------------------------------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------- |
| [Arkkitehtuuri](docs/architecture/ARCHITECTURE.md)                       | Järjestelmäarkkitehtuuri, tiedonkulku ja sisäosat             | `docs/architecture/ARCHITECTURE.md`                 |
| [Koodikannan dokumentaatio](docs/architecture/CODEBASE_DOCUMENTATION.md) | Esittely arkiston sisällöstä                                  | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Arkiston kartta](docs/architecture/REPOSITORY_MAP.md)                   | Missä koodin jokainen osa elää                                | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse-arkkitehtuuri](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)       | Suoratoistomoottorin työtila                                  | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Muutosskenaariot](docs/architecture/MODIFICATION_SCENARIOS.md)          | Vaiheittaiset reseptit yleisiin muutoksiin                    | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Suunnittelujärjestelmä](docs/architecture/DESIGN_SYSTEM.md)             | Visuaalinen identiteetti ja myymä UI sarja                    | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Pysyvyysraja ADR](docs/architecture/persistence-backend-boundary.md)    | Kytkettävä pysyvyys `src/lib/db/` takana                      | `docs/architecture/persistence-backend-boundary.md` |
| [Klusteripäätökset](docs/architecture/cluster-decisions.md)              | Ehdotus valinnaisista sivuvaunuprofiileista                   | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs vaihtoehdot](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | Ominaisuuden vertailu muihin avoimen lähdekoodin reitittimiin | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Kaaviot](docs/diagrams/README.md)                                       | Merenneito lähteet ja viety SVGs                              | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Jos haluat osallistua

Miten työ tulee projektiin ja miten julkaisuja leikataan. Aihe:** Osallistuminen, laatu ja julkaisut** .

| <img width="2000" height="0" alt=""> asiakirja                         | Mitä se vastaa                                                     | Tiedosto                                         |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| [Osallistuminen](CONTRIBUTING.md)                                      | Kehitysjärjestelyt ja ohjeet                                       | `CONTRIBUTING.md`                                |
| [Käytännesäännöt](CODE_OF_CONDUCT.md)                                  | Osallistujaliitto                                                  | `CODE_OF_CONDUCT.md`                             |
| [Muutosloki](CHANGELOG.md)                                             | Versiokohtainen julkaisuhistoria                                   | `CHANGELOG.md`                                   |
| [Tiekartta](ROADMAP.md)                                                | Suunnitellut virstanpylväät v3.9.0 LTS ja sitä uudempiin asti      | `ROADMAP.md`                                     |
| [Kehittäjäympäristö](docs/DEVELOPER-ENVIRONMENT.md)                    | Paikallinen `.env` käyttäytyminen ja salaisuudet kehityksen aikana | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Kultainen panos](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                | Pienin luotettava kehityssilmukka PR                               | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Haaroitus- ja julkaisumalli](docs/ops/BRANCHING_MODEL.md)             | Missä PRs -kohde ja mitä `main` ja tagit tarkoittavat              | `docs/ops/BRANCHING_MODEL.md`                    |
| [Työpuun eristäminen](docs/ops/WORKTREE_ISOLATION.md)                  | Yksi työpuu ja haara tehtävää kohden                               | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Kovat säännöt](docs/ops/HARD_RULES_DETAIL.md)                         | Projektin kovien sääntöjen koko teksti ja perustelut               | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Pään haarasuojaus](docs/ops/BRANCH_PROTECTION_MAIN.md)                | Vaaditut suojausasetukset                                          | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni-jono](docs/ops/OMNI_QUEUE.md)                                    | Projektin oma yhdistämisjono                                       | `docs/ops/OMNI_QUEUE.md`                         |
| [Yhdistä junan ohjekirja](docs/ops/MERGE_TRAIN.md)                     | Yhdistä jono ja manuaalinen yhdistämis-junamenettely               | `docs/ops/MERGE_TRAIN.md`                        |
| [Releen integrointijono](docs/ops/RELAY_INTEGRATION_QUEUE.md)          | Opt-in-jonosääntö valmiille integroinneille                        | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Laadukkaat portit](docs/architecture/QUALITY_GATES.md)                | Jokainen CI -laatuinen portti                                      | `docs/architecture/QUALITY_GATES.md`             |
| [Laatuportin pelikirja](docs/ops/QUALITY_GATE_PLAYBOOK.md)             | Porttijärjestelmän arviointi- ja replikointiopas                   | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Laatutodistussopimus](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Versiomuoto luovutus-hyväksymisraportista                          | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Kattavuussuunnitelma](docs/ops/COVERAGE_PLAN.md)                      | Testauksen kattavuusstrategia                                      | `docs/ops/COVERAGE_PLAN.md`                      |
| [Rakenna varoituksia](docs/ops/BUILD_WARNINGS.md)                      | Odotetut koontivaroitukset ja Bun -vianmääritys                    | `docs/ops/BUILD_WARNINGS.md`                     |
| [Vapauta tarkistuslista](docs/ops/RELEASE_CHECKLIST.md)                | Julkaisua edeltävän vahvistuksen vaiheet                           | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Vihreä](docs/ops/RELEASE_GREEN.md)                            | Pidä jono ja vapauta haara vihreänä                                | `docs/ops/RELEASE_GREEN.md`                      |
| [Vapautusstrategia](docs/ops/RELEASE_STRATEGY.md)                      | LTS -kisko, kanavat ja tarrat                                      | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                         | Ylläpitäjän päätösten tarkistuslista v3.8.59 lopussa               | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Suorituskyvyn perustaso](docs/ops/PERF_BASELINE.md)                   | Toistettava suorituskyvyn perustaso LTS kiskolle                   | `docs/ops/PERF_BASELINE.md`                      |
| [Homologointipaketti](docs/ops/HOMOLOGATION.md)                        | Todellisen ympäristön E2E validointi                               | `docs/ops/HOMOLOGATION.md`                       |
| [Runner box -toiminnot](docs/ops/RUNNER_BOX.md)                        | Itse isännöidyt CI juoksijat                                       | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Jos etsit omaisuustodistusta

Huomautuksia `docs/` säilytetyistä kuvasisällöistä. Aihe:** Työkirjat** .

| Asiakirja                                     | <img width="2000" height="0" alt=""> Mitä se vastaa | Tiedosto                      |
| --------------------------------------------- | --------------------------------------------------- | ----------------------------- |
| [Lippukuvakkeet](docs/assets/flags/README.md) | Kielenvalitsimen käyttämät maaliput                 | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Ahkerat kirjoittajat

> OmniRoute on muovannut intohimoinen avoimen lähdekoodin yhteisö. Nämä henkilöt ovat tehneet poikkeuksellisia panoksia, jotka vaikuttavat suoraan projektin laatuun, vakauteen ja ulottuvuuteen.** Kiitos.**

### Ulkoiset osallistujat yhdistettyjen vetopyyntöjen kautta

<table>
  <tr><th align="center">Sijoitus</th><th align="left">Osallistuja</th><th align="center">Yhdistetty PRs</th><th align="right">~ Vaihdettu rivejä</th></tr>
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

<sub>Väestönlaskenta tehty 2026-11-16 15:55:12 UTC <code>release/v3.8.54</code> :llä ja tarkistettu myöhempien yhdistämisten varalta klo 2026-11-17 00:12 UTC. Sivutettu GitHub GraphQL -laskenta sisältää 10 685 yhdistettyä PRs:tä: 4 399 arkiston omistajalta, 249 Dependabotilta, 6 muun bots/apps:ltä ja <b>6 031 ulkoista PRs 922 erilliseltä avustajalta</b>. "Muutetut rivit" on GitHub lisäyksiä + poistoja, jotka luetaan 2026-11-17 jokaiselle tähän taulukkoon lasketulle PR, ja se sisältää luodut tiedostot, lukitustiedostot, luettelot, käännökset ja asiakirjat. se on churn, ei kirjoittanut LOC. 46 tämän taulukon 2 716 PRs stä raportoi, GitHub eroaa yli 500 000 riviä (esimerkiksi #13399, yhden palveluntarjoajan lisäys, luettelee 2 347 muutettua tiedostoa), mikä lisää useita yllä olevia kokonaismääriä. Tasat luokitellaan yhteen.</sub>

### GitHubin aiheuttamat sitoumukset

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Huimausta</b>
      </a><br/>
      <sub>🥇 429 GitHub-attribuutio tekee</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 GitHub-attribuutio tekee</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 GitHub-attribuutio tekee</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 GitHub-attribuutio tekee</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 GitHubin aiheuttamia sitoumuksia</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 GitHub-attribuutiota</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>tyyneys</b>
      </a><br/>
      <sub>🏅 69 GitHub-attribuutiota</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 GitHub-attribuutiota</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 GitHub-attribuutiota</sub>
    </td>
  </tr>
</table>

<sub>Tarkistettu uudelleen 2026-11-17 00:12:50 UTC: GitHubin aiheuttamat sitoumukset, jotka arkiston Contributors API raportoi <code>release/v3.8.54</code> oletushaaralle. API palautti 944 identiteettiä (430 käyttäjää, 2 bottia, 512 nimetöntä); tämä taulukko sulkee pois ylläpitäjän, botit ja anonyymit identiteetit ja säilyttää kilpailusiteet. Se eroaa sekä yllä olevasta yhdistetty-PR-sijoituksesta että alla olevasta Git-metatietojen laskennasta.</sub>

> 🙏 Nämä avustajien ominaisuudet, virheenkorjaukset ja infrastruktuurin parannukset ovat a** ydinosa** mikä tekee OmniRoute luotettavan ja monipuolisen. Jokainen vetopyyntö, jokainen testitapaus ja jokainen i18n-käännöstiedosto ovat tärkeitä. Avoimen lähdekoodin ovat rakentaneet heidän kaltaiset ihmiset.

</div>

---

<br/>

## Sponsorit

<div align="center">

Sydämellinen kiitos ihmisille, jotka rahoittavat OmniRoutea omista varoistaan — jokainen lahjoitus pitää projektin ilmaisena, riippumattomana ja liikkeessä.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktiivinen kuukausittainen sponsori</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktiivinen kuukausittainen sponsori</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktiivinen kertaluonteinen sponsori</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktiivinen kertaluonteinen sponsori</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Aiempi kuukausittainen tukija</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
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
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Aiempi kertaluonteinen tukija</sub>
    </td>
  </tr>
</table>

<sub>… sekä muut, jotka haluavat pysyä yksityisinä 💛</sub>

<sub>Julkiset GitHub Sponsors -sponsoroinnit tarkistettu uudelleen 17.11.2026 GitHub Sponsors GraphQL API:n kautta: 13 julkista sponsorointia (4 aktiivista, 9 aiempaa) yhteensä 17 sponsoroinnista. GitHubin <code>isActive</code>-tila määrittää yllä olevat aktiivisuusmerkinnät; aiempia julkisia kertaluonteisia tukijoita kiitetään edelleen, ja yksityiset sponsorit pysyvät nimettöminä. Ko-fi-, Buy Me a Coffee-, Liberapay-, PIX- ja kryptolahjoituksia ei ole lueteltu, koska niillä ei ole julkista sponsoritietuetta.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Ryhdy sponsoriksi →</a></b> — jokainen dollari pitää OmniRouten ilmaisena ja riippumattomana.

</div>

<br/>

<div align="center">

## Yli 1 200 osallistujaa

</div>

[![Osallistujat](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Auditoitu 17.11.2026 version <code>release/v3.8.54</code> commitissa <code>a9539085bd</code> (13 520 commitia, koko historia): <b>1 317 normalisoitua ihmisen Git-identiteettiä</b> — 943 esiintyy commitien tekijöinä (ylläpitäjä mukaan lukien) ja 374 ainoastaan eksplisiittisissä <code>Co-authored-by</code>-jälkimerkinnöissä. Laskennassa käytetään <code>.mailmap</code>-tiedostoa, sähköpostiosoitteita verrataan kirjainkoosta riippumatta, numeeriset ja tavalliset GitHubin noreply-osoitteet yhdistetään vain, kun ne koodaavat saman käyttäjätunnuksen, ja laskennasta jätetään pois 138 botti-, agentti-, palvelu- ja paikkamerkki-identiteettiä sekä jälkimerkintöjen arvot, jotka eivät ole sähköpostiosoitteita. Tavallisia sähköpostiosoitteita ei yhdistetä pelkästään siksi, että niiden näyttönimet täsmäävät. Aiempi luku (1 074 commitissa <code>1c7135e0fb</code>) mitattiin historiasta, joka sisälsi vain 7 972 kyseisen commitin 12 041 commitista; tämän menetelmän uudelleenajo koko commitin <code>1c7135e0fb</code> historiassa antaa tulokseksi 1 235, joten kasvu johtuu uusista osallistujista eikä väljemmästä menetelmästä. Yllä oleva kuva on peräisin GitHub Contributors API -rajapinnasta (944 identiteettiä), ja siinä näkyy vähemmän kasvoja kuin Git-laskennassa.</sub>

### Osallistuminen

1. Luo repositoriosta fork
2. Luo haara aktiivisen `release/vX.Y.Z`-kärjen pohjalta (ei `main`-haarasta) — katso [Haarautumis- ja julkaisemismalli](docs/ops/BRANCHING_MODEL.md)
3. Luo ominaisuushaarasi (`git checkout -b feat/amazing-feature`)
4. Tee muutoksesi commit (`git commit -m 'feat: add amazing feature'`)
5. Työnnä muutokset haaraan (`git push origin feat/amazing-feature`)
6. Avaa pull request, jonka **kohdehaara = kyseinen `release/vX.Y.Z`-haara**

Katso yksityiskohtaiset ohjeet tiedostosta [CONTRIBUTING.md](CONTRIBUTING.md).

### Uuden version julkaiseminen

```bash
# Luo julkaisu — npm publish suoritetaan automaattisesti
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Tähdet

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Tähtihistoriakaavio" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Kiitokset

OmniRoute seisoo jättiläisten harteilla. Se alkoi projektin **[9router](https://github.com/decolua/9router)** forkina ja Go-projektin **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** TypeScript-siirtona — ja siitä eteenpäin jokainen alla oleva alijärjestelmä sai vaikutteita avoimen lähdekoodin projektista, joka ehti ensin. Jokainen niistä muovasi konkreettista osaa OmniRoutesta. Tämä on kiitoksemme niille kaikille. 🙏

> ⭐ tähtimäärät on vahvistettu GitHubin REST API:sta 16. marraskuuta 2026 — käy antamassa näille projekteille tähti. Määrät ovat täsmällinen tiettynä päivänä otettu tilannekuva ja muuttuvat luonnollisesti. GrokBridge palautti tuona päivänä HTTP 404:n; sen maininta on säilytetty.

### Perintö ja yhdyskäytävä

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Alkuperäinen projekti, jonka pohjalle tämä fork on rakennettu — sitä on täällä laajennettu multimodaalisilla rajapinnoilla ja täydellisellä TypeScript-uudelleenkirjoituksella.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Go-toteutus, joka inspiroi tätä JavaScript- / TypeScript-siirtoa.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>AI-yhdyskäytävä, jonka julkinen hinnoitteluaineisto syöttää kustannusseurantamme synkronointia ja jonka palveluntarjoajien normalisointimalli vaikutti reititykseemme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT-lähdekoodia sovellettiin mukana toimitettuun ChatGPT Web → Codex Responses -siltaan, mukaan lukien selainistunto-, vastauskehystys-, käyttö- ja verkkohakusovittimet.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Malleja siirrettiin virtojen palautukseen, no-thinking-aliaksiin, varaverkkohakuun, liukuvaikkunarajoihin, lokien tietojen peittämiseen ja vahvistettuihin käynnistysprosesseihin.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composerin työkalunvalinta-, tulosrajoite- ja työkalunvahvistusmallit sovitettiin natiiviin Cursor-suorittimeen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Tuoreen kirjautumisen ja päivitystunnuksen kierron mallit siirrettiin Codexin OAuth-uudelleentodennukseen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Coden kanssa yhteensopivat muunnoksen oletusarvot ja laskutusotsakkeiden toiminta yleistettiin OmniRouten asetuspohjaiseen siltaan.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Sen Grok-mallikuvaukset, tekaistuun TypeErroriin perustuva Statsig-generaattori, pyyntö- ja laiteoletusarvot sekä NDJSON-vastausprosessori sovitettiin olennaisin osin OmniRouten Grok Web -suorittimeen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged-projektin tärkein transitiivinen koodilähde; sen malli-, otsake-, hyötykuorma-, Statsig- ja prosessoritoteutukset on säilytetty Grok Web -perintöketjussa.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok-hyötykuorman ja laiteoletusarvojen, Statsig-generaattorin sekä <code>result.response</code>-prosessorin taustalla oleva MIT-lähde, joka kulkeutui TQZHR:n ja grok2api-merged-projektin kautta.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged mainitsee sen transitiivisena lähteenä välityspalvelinpoolin kerrokselle; OmniRoute säilyttää tämän perintöketjua koskevan maininnan, mutta ei väitä siirtäneensä välityspalvelinpoolia rajattuun Grok Web -suorittimeensa.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Sen evästeillä todennettu Grok-välityspalvelin ja <code>result.response.token</code>-suoratoistomalli vaikuttivat OmniRouten Grok Web -siirtokerrokseen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Sen alkuperäiseen Grok Web -toteutukseen tutustuttiin HTTP-/selainpuolen ylätason suunnittelun osalta; sen suora HTTP-polku perustuu GrokProxyyn, joten erillistä koodin siirtoa ei väitetä.</td></tr>
</table>

### Konteksti ja tunnusten pakkaus — moottorit

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Viraali projekti, jonka filosofia on "miksi käyttää monta tokenia, kun muutama token riittää" — sen luolamiespuheeseen perustuva filosofia ohjaa vakiopakkaustilaamme ja yli 30 täytesana-/tiivistyssääntöä.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Suorituskykyinen komentojen tulosteen pakkaus — inspiroi RTK-moottoriamme, JSON-suodatin-DSL:ää, raakatuotoksen palautusta sekä pinottua RTK → Caveman -putkea.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Palautettava kontekstin pakkaus (SmartCrusher) — inspiroi <code>headroom</code>-moottoriamme ja <code>ccr</code>-palautusmerkintöjen mallia.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Promptien pakkausta koskeva tutkimus (LLMLingua / LLMLingua-2) — inspiroi asynkronisen, kooditurvallisen ja virheiden yhteydessä ohittavan <code>llmlingua</code>-moottorimme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>JS/ONNX-porttaus (MobileBERT / XLM-RoBERTa), jota käytetään LLMLingua-moottorimme worker-säie-taustajärjestelmänä.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR-tokenien pakkaus — antaa voiman pt-BR-kielipaketillemme: Brasilian portugalin kielioppiin mukautettu pleonasmien vähentäminen ja täytesanojen poisto.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Viraali "laiskan seniorikehittäjän" YAGNI-koodaustaito — inspiroi <b>less-code</b>-tulostustyyliämme: pienimpään toimivaan muutokseen ohjaaminen, joka vähentää _generoitua_ koodia (Cavemanin ytimekkään tekstin tulostusakselin vastine).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Sen toiminta ensin -periaatteeseen perustuva, ADHD-ystävällinen vastaustyyli sovitettiin OmniRouten tiiviiksi tulostustyyliksi viidellä kielellä.</td></tr>
</table>

### Tiiviit muodot, token-tutkimus ja kooditietoiset työkalut

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — sen sarakepohjainen, otsakkeesta ja riveistä koostuva malli muovasi taulukkomuotoisen tiivistysvaiheemme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Sen tiivis graafimuoto ja yleisprofiilin suunnittelu vaikuttivat OmniRouten taulukkomuotoiseen tiivistykseen ja Headroom-koodekkimuotoon.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MIT-lisensoitu TypeScript-toteutus, joka vendoroitiin suoraan ja jota laajennettiin Headroomin yleisprofiilin koodekiksi.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite-välimuisti ja istuntokohtainen kontekstin delta — inspiroivat <code>session-dedup</code>-moottoriamme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-tulosteen tiivistys ja MCP-profiilit — inspiroivat pakkaustoiminnon keskeyttämisen periaatteitamme ja MCP-työkaluluettelon supistamista.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Sisältötietoinen, tiedostotyypin mukaan tehtävä tulosteen pakkaus ja virhetilanteet huomioiva keskeytys — vahvistivat tyyppikohtaisen käsittelyn ja vähimmäishyödyn alittavan ohituksen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Etsi haamutokenit" — sen ulkoistamisen ja palautettavan kahvan malli vaikutti CCR-ulkoistusta koskevaan ajatteluumme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Istuntograafiin ja vuorojen väliseen rivien deduplikointiin perustuva suunnitelma, joka vaikutti session-dedup-suunnitteluumme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rust-pohjainen sarake-JSON, sisältöosoitteinen palautus ja viestien välinen deduplikointi — vahvistivat <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code>-moottoreiden suunnittelumme sekä välimuistin kannalta vakaan invariantin "pakattu muoto ei riipu sijainnista".</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCP-työkalujen skeemojen ja kuvausten pakkaus — vaikutti MCP-työkaluluettelon kardinaliteetin vähentämiseen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider-tyylinen repositoriokartan järjestäminen — vaikutti repositoriokartan ja haun järjestämisen tutkimiseemme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP:n kautta tehtävä deklaratiivinen komentotulosteen vähentäminen — vahvisti deklaratiivisen Bash-tulosteen tiivistyksemme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler API -työkalupakki — inspiroi jäsentimeen perustuvaa kommenttien poistoamme, joka säilyttää merkkijono-, template- ja säännöllisten lausekkeiden literaalit.</td></tr>
</table>

### Muisti ja RAG

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Universaali muistikerros — sen välityspalvelin kirjoitus-/lukurajana -malli muokkasi muistimme arkkitehtuuria.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Tilalliset agentit kerroksittaisella muistilla — inspiroi Context Control & Recovery (CCR) -kerrosmalliamme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>16 toistuvan RAG/LLM-vikatilan ProblemMap-taksonomia — vianmääritysoppaamme yhteinen sanasto.</td></tr>
</table>

### Liikenteen tarkastus, MITM ja läpinäkyvä välityspalvelin

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Koodausavustajan ↔ LLM:n välisen liikenteen MITM-kaappaus ja -analyysi auttoivat määrittämään varhaiset Traffic Inspectorin vaatimukset. Neljä aiemmin johdettua moduulia — SSE:n yhdistäminen, keskustelun normalisointi, salaisuuksien peittäminen ja otsakkeiden puhdistus — on korvattu itsenäisillä clean-room-toteutuksilla, jotka perustuvat julkisiin protokollastandardeihin. Kaksi isäntäkoneen välityspinnan (<code>passthrough.ts</code> ja <code>_internal/bypass.cjs</code>) toteutusta ovat edelleen OmniRouten sisäisiä toteutuksia, jotka on luokiteltu itsenäisesti; niitä ei kirjoitettu uudelleen osana tätä korvaamista.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Läpinäkyvä prosessikohtainen välitysreititys — inspiroi kaatumisturvallista MITM:n alasajoa, socket-yhteyksien aikakatkaisuja, prosessien kohdistamista <code>/proc</code>-tietojen avulla ja TPROXY-kaappausta.</td></tr>
</table>

### Mallitiedot, havainnointi ja käyttöliittymä

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Avoin tietokanta tekoälymallien teknisistä tiedoista, hinnoittelusta ja ominaisuuksista — synkronoidaan natiivisti malliluetteloomme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Solmupohjainen graafikirjasto, joka tuottaa reaaliaikaisen Compression Studion ja Combo/Routing Studion.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studion reaaliaikainen työnkulkukaavion visualisointi inspiroi Studioidemme reaaliaikaista kaskadinäkymää.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Sen trace → span → generation -havainnointimalli muokkasi Compression Studion vesiputousnäkymää.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istiion palveluverkon havainnointi — inspiroi Routing/Combo Studion sulakekatkaisinten tunnisteita ja virhereunojen visualisointeja.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Tekoäly-/LLM-brändilogot, jotka näyttävät palveluntarjoajien kuvakkeet hallintapaneelissamme.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Tarjoaa MIT-lisensoidut SVG-liput, joita README:n kielivalitsin käyttää.</td></tr>
</table>

### Tietoturva

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Kuratoitu luettelo turvallisesti oletusarvoisesti toimivista kirjastoista, joka ohjaa tietoturvavalintojamme (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Täydentävät työkalut

<table>
  <tr><th align="left">Projekti</th><th align="center">⭐</th><th align="left">Miten se inspiroi OmniRoutea</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Inspiroi pyyntöjen kaksoiskappaleiden poistoa, hätätilanteiden nollakustannuksista varmistusta, liitettäviä Auto-Combo-strategioita ja monikielistä intentioiden luokittelua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Sen tiliä hyödyntävä mallien uudelleenmääritys, suoritettavan tiedoston polun validointi ja suunnitelmien nimiketoteutus vaikuttivat OmniRouten Antigravity-ajonaikaiseen ympäristöön.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Sen kompakti kiintiön nollautumisen lähtölaskentamuoto inspiroi vastaavaa palveluntarjoajan rajoituksen näyttöä OmniRoutessa.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Sen ACP-integraatiot inspiroivat OmniRouten asennettujen CLI-agenttien automaattista tunnistusta.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Tunnisti Grok Build -kiintiöpinnan; OmniRoute varmensi ja korjasi sen reaaliaikaisen wire-muodon tämän jälkeen itsenäisesti.</td></tr>
</table>

## Lisenssi

MIT -lisenssi – katso lisätietoja [LICENSE](LICENSE).

---

<div align="center">

**[⬆ Takaisin alkuun](#omniroute--the-free-ai-gateway)** · Rakennettu ❤️ llä avoimen lähdekoodin AI yhteisölle.

<sub>Luonut <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · solmu ≥ 22.22.2 · MIT lisenssi · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

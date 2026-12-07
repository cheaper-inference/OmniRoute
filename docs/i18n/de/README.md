# README (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — Das kostenlose AI -Gateway

**~ 11,8 Milliarden\* kostenlose Token pro Monat. 431 Anbieter, davon 74 mit kostenlosem Zugang. 300 verschiedene kostenlose Modelle. Ein OpenAI-kompatibler Endpunkt.**

OmniRoute stellt die kostenlosen Stufen von Dutzenden von AI Anbietern zusammen mit Ihren kostenpflichtigen Schlüsseln und jedem benutzerdefinierten OpenAI-kompatiblen Endpunkt hinter einem einzigen `/v1` API bereit. Es wählt für jede Anfrage eine Route aus und wechselt zum nächsten Anbieter, wenn einer sein Limit erreicht. Es verfolgt jedes Kontingent, sodass Sie wissen, was noch übrig ist, und die sofortige Komprimierung sorgt dafür, dass jedes Kontingent länger hält. Die Schlüssel werden auf Ihrem Computer verschlüsselt. Alles davon ist kostenlos und Open Source.

[![npm version](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Neueste Version](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Stars](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Lizenz: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · Der kostenlose Katalog verfügt heute über 343 Katalogzeilen mit freiem Zugriff und 33 Pools mit veröffentlichter Quote

<sub>\* Summe aller Zeilen im Katalog, inklusive abgeschlossener Angebote, so wie kostenlose Kataloge gezählt werden. Zählt man jedes gemeinsame Kontingent einmal, erreicht ein Konto pro Anbieter heute etwa 134 Mio. ~ pro Monat. [Wie wir → zählen](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Erstellt von [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11,8 Mrd.\* kostenlose Token/Monat über kostenlose Kontingente von Drittanbietern hinweg

</div>

> **Hier ist alles kostenlos. Keine Paywall.**<br/> ★ [Gefällt es? Star uns auf GitHub](https://github.com/cheaper-inference/OmniRoute)

Andere Kataloge verlangen zwischen 19 US und 49 US pro Jahr für den lebenslangen Zugriff auf Live-Daten. Hier ist alles kostenlos. <sub> Preise geprüft am 18.11.2026.</sub>

> **Bringen Sie Ihre eigenen Anbieterkonten mit.** Hierbei handelt es sich um kostenlose Stufen von Drittanbietern, nicht um eine Token-Zuteilung von OmniRoute. Melden Sie sich an, erhalten Sie Zugangsdaten, wenn ein Anbieter sie verlangt, und verbinden Sie diejenigen, die Sie verwenden können. Jeder Anbieter legt seine eigenen Limits, Verfügbarkeiten und Bedingungen fest.
>
> Das manuelle Stapeln kostenloser Stufen bedeutet Dutzende SDKs, Dutzende Ratenlimits und keine klare Vorstellung davon, was Ihnen noch bleibt. OmniRoute behält 343 Katalogzeilen mit freiem Zugriff und berechnet die tatsächliche Zahl aus 33 Pools mit einer veröffentlichten Quote, wobei jeder gemeinsam genutzte Pool einmal gezählt wird. Kontingente, die erst nach einer regionalen Identitätsprüfung (heute ModelScope) geöffnet werden, werden getrennt angezeigt, +~ 12 Mio. hinter der regionalen Identitätsprüfung und nie zur tatsächlichen Zahl addiert. Was übrig bleibt, wird im Dashboard (`/dashboard/free-tiers`) angezeigt.

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Summe aller Zeilen im Katalog, inklusive abgeschlossener Angebote, so wie kostenlose Kataloge gezählt werden. Zählt man jedes gemeinsame Kontingent einmal, erreicht ein Konto pro Anbieter heute etwa 134 Mio. ~ pro Monat. [Wie wir → zählen](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Animierte Zusammenfassung der Live- `/dashboard/free-tiers` -Seite. So wird jede Zahl gezählt:** [docs/reference/FREE_TIERS.md#wie-wir-zählen](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> <sub> Katalog wurde zuletzt am 07.12.2026 geprüft. Die Figuren bewegen sich in beide Richtungen. Ein Anbieter beendet ein kostenloses Kontingent und die tatsächliche Zahl sinkt. Ein neues landet und es steigt. Wir veröffentlichen, was der Katalog berechnet, niemals einen aufgerundeten Best Case.</sub>

<br/>

<div align="center">

### Treten Sie der Community bei

**👋 Folgen Sie dem Betreuer — um zuerst neue Anbieter, Releases und Tipps zu erhalten:**

[![Folge Diego auf LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Folge @diegosouzapw auf GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Website](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Fragen, Anbietertipps, Roadmap und Support → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Offizieller Kanal](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Sterne](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Star History Rank](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHub rank](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Open-Source- LLM Gateways](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## Das Gateway wächst weiter

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="Die OmniRoute-Release-Schiene. Vorbereitungsfenster: v3.8.50 bis v3.8.53 (Registry, Dekomposition, Headless-Modus) und v3.8.54 (Release-Infrastruktur, letztes Vorbereitungs-Release). Nur Validierungsfenster, Fehlerbehebungen, Dokumentation, Übersetzungen und Provider-Aktualisierungen: v3.8.55 Charakterisierungstests und Grenzen, v3.8.56 Canary und Performance-Baseline, v3.8.57 Sicherheits- und Compliance-Prüfung, v3.8.58 Probelauf des 3.9.0-Schnitts, v3.8.59 endgültiger Freeze und GO/NO-GO. Danach v3.9.0 LTS: die stabile/v3-Linie, während v4 auf develop eröffnet wird. Es gibt kein v3.8.60."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>Provider</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>eindeutige Chat-Modell-IDs</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>Provider mit einem kostenlosen Angebot</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>öffentliche Routing-Strategien</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Chat-Anzahlen gemessen in v3.8.55 (5. Dezember 2026): 1,614 IDs über 3,335 Provider/Modell-Paare hinweg. Das Label für kostenlose Angebote folgt der untenstehenden Katalogprüfung.</sub></td>
  </tr>
</table>

Die Provider- und Modellgesamtzahlen für v3.8.55 bis v3.8.59 werden beim Erstellen des jeweiligen Releases gemessen. Es gibt keine Zielvorgaben.

<p align="center"><b><a href="ROADMAP.md">Roadmap</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Release-Strategie</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS-GO/NO-GO-Checkliste</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS-Supportzeitraum</a></p>

<br/>

## Verfügbar

<div align="center">

[![npm-Version](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![npm-Downloads pro Monat](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Neuestes Release](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker-Pulls](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Downloads von Release-Assets](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Lizenz: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Jeder Abschnitt dieser README, nach dem gruppiert, was Sie tun möchten.

| Ziel                         | Abschnitte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Start**                    | [Installieren, verbinden, erste Anfrage](#install-connect-a-provider-then-route-through-one-endpoint) · [Schnellstart](#quick-start) · [Weitere Installationsmethoden](#more-install-methods--docker-source-pnpm-arch) · [Token-Budget der kostenlosen Stufe](#free-tokens) · [Sprachen](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Verstehen**                | [Das Versprechen](#the-promise) · [Warum OmniRoute?](#why-omniroute) · [Was OmniRoute auszeichnet](#what-sets-omniroute-apart) · [Das Gateway wächst weiter](#the-gateway-keeps-growing) · [Was ist neu?](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Routing**                  | [Kombinationen](#combos-the-flagship) · [`auto` ohne Konfiguration](#zero-config-just-use-auto) · [22 Routing-Strategien](#routing-strategies) · [Ausfallsicherheit ist integriert: 3 unabhängige Ebenen](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Anbieter und Tools**       | [KI-Anbieter](#ai-providers) · [Jedes große KI-Labor](#every-major-lab--through-one-endpoint) · [Jeden Tag oder Monat kostenlos](#free-every-day-or-month) · [Testversionen und Anmeldeguthaben](#trial-and-signup-credits) · [Kompatible CLIs und Coding-Agenten](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Ausführen**                | [Wo OmniRoute ausgeführt wird](#where-omniroute-runs) · [OmniCopilot für VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray für macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privat und lokal ausgerichtet](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **CLI und Protokolle**       | [Vollständige CLI, MCP und A2A](#full-cli-mcp-and-a2a) · [Die CLI](#a-real-cli-not-just-start) · [Remote-Modus](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Einen Agenten verbinden](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Tokens sparen**            | [Komprimierungsübersicht](#save-1595-tokens--automatically) · [Funktionsweise](#how-it-works--pipeline-architecture--savings-math) · [Der 13-Engine-Stack](#engine-stack) · [Ausgabestile und Steuerung pro Anfrage](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Ansehen**                  | [OmniRoute in Aktion](#omniroute-in-action) · [Videoanleitungen](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Referenz**                 | [Technologie-Stack](#tech-stack) · [Dokumentation](#documentation) · [Neue Benutzer](#if-you-are-new-to-omniroute) · [Betreiber](#if-you-are-deploying-or-operating-a-server) · [Routing-Dokumentation](#if-you-want-to-control-how-requests-are-routed) · [Ausgaben und Kontingent](#if-you-want-to-track-spend-and-quota) · [Anleitungen für Anbieter](#if-you-are-connecting-a-specific-provider) · [Tokens und Kontext](#if-you-want-to-save-tokens-or-add-context) · [Coding-Tools und CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Erweiterungen und Datenverkehr](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Upstream-Proxys](#if-you-route-upstream-traffic-through-proxies) · [Sicherheitsüberprüfung](#if-you-are-reviewing-security) · [Code](#if-you-want-to-understand-the-code) · [Mitwirken](#if-you-want-to-contribute) · [Hinweise zu Assets](#if-you-are-looking-for-asset-notes) |
| **Community**                | [Community und Hilfe](#community--help) · [Der Community beitreten](#join-the-community) · [Top-Mitwirkende](#top-contributors) · [Nach zusammengeführten Pull Requests](#external-contributors-by-merged-pull-requests) · [Nach GitHub zugeordneten Commits](#github-attributed-commits) · [Alle Mitwirkenden](#1200-contributors) · [So können Sie beitragen](#how-to-contribute) · [Eine neue Version veröffentlichen](#releasing-a-new-version) · [Sterne](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Support und Danksagungen** | [OmniRoute unterstützen](#support-omniroute) · [Sponsoren](#sponsors) · [Open-Source-Freunde](#supported-by-our-open-source-friends) · [Lizenz](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Danksagungen**             | [Übersicht](#acknowledgments) · [Abstammung und Gateway](#lineage--gateway) · [Komprimierungs-Engines](#context--token-compression--engines) · [Kompakte Formate und codebewusste Werkzeuge](#compact-formats-token-research--code-aware-tooling) · [Speicher und RAG](#memory--rag) · [Datenverkehrsinspektion, MITM und transparenter Proxy](#traffic-inspection-mitm--transparent-proxy) · [Modelldaten, Beobachtbarkeit und UI](#model-data-observability--ui) · [Sicherheit](#security) · [Ergänzende Werkzeuge](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<a id="languages"></a>

<div align="center">
  <b>🌐 In 67 Sprachen</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Englisch (en)" title="Englisch (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Portugiesisch — Brasilien (pt-BR)" title="Portugiesisch — Brasilien (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Portugiesisch (pt)" title="Portugiesisch (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Spanisch (es)" title="Spanisch (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Französisch (fr)" title="Französisch (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italienisch (it)" title="Italienisch (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Deutsch (de)" title="Deutsch (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Niederländisch (nl)" title="Niederländisch (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Russisch (ru)" title="Russisch (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ukrainisch (uk-UA)" title="Ukrainisch (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Polnisch (pl)" title="Polnisch (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Tschechisch (cs)" title="Tschechisch (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Slowakisch (sk)" title="Slowakisch (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Rumänisch (ro)" title="Rumänisch (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Ungarisch (hu)" title="Ungarisch (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Bulgarisch (bg)" title="Bulgarisch (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Dänisch (da)" title="Dänisch (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Finnisch (fi)" title="Finnisch (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norwegisch (no)" title="Norwegisch (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Schwedisch (sv)" title="Schwedisch (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Chinesisch — vereinfacht (zh-CN)" title="Chinesisch — vereinfacht (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Chinesisch — traditionell (zh-TW)" title="Chinesisch — traditionell (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Japanisch (ja)" title="Japanisch (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Koreanisch (ko)" title="Koreanisch (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Thailändisch (th)" title="Thailändisch (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vietnamesisch (vi)" title="Vietnamesisch (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Indonesisch (id)" title="Indonesisch (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malaiisch (ms)" title="Malaiisch (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Gujarati (gu)" title="Gujarati (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Marathi (mr)" title="Marathi (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tamil (ta)" title="Tamil (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Telugu (te)" title="Telugu (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Bengalisch (bn)" title="Bengalisch (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Persisch (fa)" title="Persisch (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Arabisch (ar)" title="Arabisch (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Hebräisch (he)" title="Hebräisch (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Türkisch (tr)" title="Türkisch (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Aserbaidschanisch (az)" title="Aserbaidschanisch (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Suaheli (sw)" title="Suaheli (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Griechisch (el)" title="Griechisch (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Kroatisch (hr)" title="Kroatisch (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Serbisch (sr)" title="Serbisch (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Litauisch (lt)" title="Litauisch (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Estnisch (et)" title="Estnisch (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Lettisch (lv)" title="Lettisch (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Slowenisch (sl)" title="Slowenisch (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Maltesisch (mt)" title="Maltesisch (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Irisch (ga)" title="Irisch (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Kannada (kn)" title="Kannada (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malayalam (ml)" title="Malayalam (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Odia (or)" title="Odia (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Punjabi (pa)" title="Punjabi (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepalesisch (ne)" title="Nepalesisch (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Singhalesisch (si)" title="Singhalesisch (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Birmanisch (my)" title="Birmanisch (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Khmer (km)" title="Khmer (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Yoruba (yo)" title="Yoruba (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amharisch (am)" title="Amharisch (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Usbekisch (uz)" title="Usbekisch (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Georgisch (ka)" title="Georgisch (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Armenisch (hy)" title="Armenisch (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosnisch (bs)" title="Bosnisch (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Installieren Sie einen Anbieter, verbinden Sie ihn und leiten Sie dann über einen Endpunkt weiter

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` benötigt eine geeignete Route. Eine neue Installation kann keine geeigneten Keyless-Ziele haben und ein Keyless-Anbieter kann Drittanbieter-Clients ablehnen. Mit `tos: avoid` gekennzeichnete Anbieter, einschließlich Kiro, sind standardmäßig vom automatischen Routing ausgeschlossen; Durch das Verbinden eines Kontos wird diese Einstellung nicht außer Kraft gesetzt. Sehen Sie sich den [Leitfaden zu kostenlosen Kontingenten](docs/getting-started/FREE-TIERS-GUIDE.md) an, bevor Sie einen Anbieter auswählen.</sub>

<sub>Schnellstartskripte kopieren und einfügen für** Python, Node.js, PHP und cURL** : [`examples/quickstart/`](examples/quickstart/). Schritt-für-Schritt-Version: [Schnellstart](#quick-start).</sub>

<br/>

<br/>

# Das Versprechen

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Warum OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Unterstützt von unseren Open-Source-Freunden

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Open-Frontier-Intelligenz · 2,8T Parameter · 1M-Token-Kontext"/>
  </a>
</p>

> **Möchtest du als Open-Source-Freund beitreten?** Das sind die Unternehmen, die Open Source unterstützen und dabei helfen, OmniRoute weiterzuentwickeln — und wir machen öffentlich, wofür jeder Token verwendet wird, den sie uns geben. Kontakt: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Gründungsfreund für Open Source"/>
    </td>
    <td>
      Vielen Dank an <b>Kimi (Moonshot AI)</b>, unseren Gründungsfreund für Open Source, für die Unterstützung dieses Projekts! Kimi ist das KI-Labor hinter den Open-Weight-Modellfamilien K2 und K3 — <b>Kimi K3</b> bietet ein Kontextfenster mit 1M Token, native Bildverarbeitung und Coding auf Frontier-Niveau zu einem Bruchteil der Preise geschlossener Modelle und funktioniert sofort mit Claude Code, Codex und jedem Coding-Tool, das OmniRoute bereitstellt.
      <br/><br/>
      <b>Wofür Kimi's Unterstützung sorgt:</b> Die API-Credits von Kimi ermöglichen OmniRoutes KI-validierte Release-Pipeline — die Phase <i>merge validation powered by Kimi K3</i>, in der jeder Pull Request vor dem Ausliefern geprüft wird — sowie die tägliche Feature-Entwicklung. Erstklassige Kimi-Unterstützung ist auf beiden Wegen verfügbar: über die direkte <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a> (<code>kimi-k3</code>) und den <a href="https://www.kimi.ai/code?aff=omniroute">Kimi-Code-Coding-Plan</a> (OAuth und API-Schlüssel). OmniRoute ist außerdem das erste brasilianische Open-Source-Projekt in Kimi's Unterstützungsprogramm. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Hol dir einen Kimi-API-Schlüssel mit 15 % zusätzlichen Credits →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Open-Source-Freund"/>
    </td>
    <td>
      Vielen Dank an <b>Cheaper Inference</b>, einen Open-Source-Freund von OmniRoute, für die Unterstützung dieses Projekts! Cheaper Inference ist ein nach Kosten geordnetes Gateway, das 42 Frontier-Modelle weiterverkauft — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok und MiniMax — über einen einzigen OpenAI-kompatiblen Endpunkt und jede Anfrage an den günstigsten geeigneten Anbieter weiterleitet, ohne jemals mehr als den Listenpreis des Modellherstellers zu berechnen.
      <br/><br/>
      <b>Erstklassige Unterstützung in OmniRoute:</b> Chat Completions, der native <code>/v1/responses</code>-Endpunkt, Bildverarbeitung, Tool-Aufrufe und 3 Bildmodelle (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, erreichbar als <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>API-Schlüssel erhalten →</b></a>
    </td>
  </tr>
</table>

<sub>Links mit dem Tag <code>aff=omniroute</code> sind Partnerlinks. Sie finanzieren das Projekt, ohne dass dir zusätzliche Kosten entstehen.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Affiliate-Aktionen</b> — kostenlose Anmeldecoupons von Anbietern, die uns nicht sponsern (zum Aufklappen klicken)</sub></summary>

<sub><i>Dieser Abschnitt ist ausschließlich für Empfehlungs-/Gutscheincodes vorgesehen. Gesponserte Partnerschaften findest du oben unter <b>🤝 Unterstützt von unseren Open-Source-Freunden</b>. OmniRoute hat keine Sponsoring- oder Partnerschaftsbeziehung mit den hier aufgeführten Anbietern — dies sind öffentliche Coupons, die jeder verwenden kann.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Empfehlungslink (offizielle Website: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>täglich 25 $ Check-in-Guthaben</b>; Anmeldungen mit Einladungscode erhalten 50 $ zusätzlich (überprüft am 28.11.2026; kostenloser Server, rechne mit höherer Latenz — am besten zum Testen, nicht für den Produktiveinsatz). Erstklassige Unterstützung in OmniRoute seit <b>v3.8.50</b>: Chat Completions, das Anthropic-kompatible Wire-Format und der OpenAI-kompatible Pfad. Die öffentliche Modellliste führt derzeit <code>gpt-6.1-sol</code> und <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Jetzt anmelden →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Affiliate-Link — OmniRoute hat keine Sponsoring- oder Partnerschaftsbeziehung mit diesem Anbieter.</i></sub>
    </td>
  </tr>
</table>

<sub>Kennst du einen weiteren Anbieter mit einem großzügigen kostenlosen Anmeldecoupon, von dem OmniRoute-Nutzer profitieren? Erstelle ein Issue, und wir fügen ihn hier hinzu.</sub>

</details>

<br/>

## Combos: das Aushängeschild

1. **Mit `auto` beginnen.** Legen Sie das Modell in Ihrem OpenAI-kompatiblen Client fest. OmniRoute erstellt aus verbundenen Anbietern eine virtuelle Kombination und bewertet Kandidaten live.
2. **Für mehr Kontrolle eine Kombination speichern.** Wählen Sie einen Namen, eine Zielliste und eine Strategie und verwenden Sie diesen Namen anschließend als Modell. Die Strategie legt fest, welches Ziel zuerst verwendet wird und wie die übrigen Ziele ausprobiert werden.

Eine Kombination leitet Anfragen automatisch über Modelle weiter. Bei erschöpftem Kontingent, einem Anbieterausfall oder einer Modellsperre wird das nächste geeignete, verfügbare Ziel ausprobiert.

### Keine Konfiguration: einfach `auto` verwenden

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Varianten passen die Gewichtungen an. Das Routing nach dem zuletzt erfolgreichen Anbieter bleibt bei diesem, bis er ausfällt, und bewertet anschließend neu. `auto/fast` und `auto/cheap` drücken Präferenzen aus, garantieren jedoch weder das schnellste noch das günstigste Modell.

| Modell-ID           | Verhalten                                                                                                                                                                                                                                                                                                                                                   |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Ausgewogene Standardgewichtungen.                                                                                                                                                                                                                                                                                                                           |
| `auto/fast`         | Bevorzugt niedrige Latenz und einen gesunden Anbieterstatus.                                                                                                                                                                                                                                                                                                |
| `auto/cheap`        | Bevorzugt niedrigere Katalogpreise.                                                                                                                                                                                                                                                                                                                         |
| `auto/coding`       | Qualitätsorientierte Gewichtungen für die Codegenerierung.                                                                                                                                                                                                                                                                                                  |
| `auto/smart`        | Qualitätsorientierte Gewichtungen mit 10 % Exploration (Standard: 5 %).                                                                                                                                                                                                                                                                                     |
| `auto/lkgp`         | Explizites Routing nach dem zuletzt erfolgreichen Anbieter mit denselben Gewichtungen wie `auto`.                                                                                                                                                                                                                                                           |
| `auto/subscription` | Verwendet nur live verifiziertes Tarifkontingent. Gibt HTTP 503 zurück, wenn keines verfügbar ist, und vermeidet kostenpflichtige Fallbacks.                                                                                                                                                                                                                |
| `auto/thrifty`      | Tarif → schlüssellos → kostenlos → günstig → Premium. Kann kostenpflichtige Modelle erreichen und kehrt zum Tarif zurück, sobald Kontingent und Abklingzeit dies erlauben.                                                                                                                                                                                  |
| `auto/offline`      | Bevorzugt verfügbares Kontingent und Spielraum bei Ratenbegrenzungen. Anfragen werden weiterhin an Ihre Anbieter gesendet.                                                                                                                                                                                                                                  |
| `auto/chaos`        | Parallel ein Modell pro Anbieter, standardmäßig bis zu fünf oder bei entsprechender Konfiguration zehn. Ein vorgelagerter Aufruf pro Modell. Gibt die am höchsten bewertete Antwort zurück oder die letzte erfolgreiche Antwort des Panels, wenn das Top-Modell ausfällt. Verwenden Sie `fusion`, um Antworten mit einem Bewertungsmodell zusammenzuführen. |

Beispiele für Kategorien und optionale Stufen sind `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` und `auto/vision`. Wenn kein verbundener Kandidat übereinstimmt, gibt die Anfrage HTTP 503 zurück und der Pool bleibt klein. [Auto-Combo-Leitfaden](./docs/routing/AUTO-COMBO.md) · [Tarifbasiertes Routing](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Oder erstellen Sie Ihre eigene Kombination: 22 Routing-Strategien

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

Die CLI akzeptiert 15 von 22 Strategien. Das Dashboard und die Combos-API akzeptieren alle 22.

| Strategy            | Verhalten                                                                                                                                                                                                                                                                    |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Bewertet Kandidaten live mit dem 16-Faktoren-Auto-Combo-Scorer.                                                                                                                                                                                                              |
| `cache-optimized`   | Bevorzugt das Konto, das den Prompt-Präfix wahrscheinlich im Cache hält.                                                                                                                                                                                                     |
| `context-optimized` | Versucht zuerst das größte bekannte Kontextfenster.                                                                                                                                                                                                                          |
| `context-relay`     | Behält Ihre Reihenfolge bei und übergibt beim Wechseln von Konten eine Zusammenfassung der Unterhaltung.                                                                                                                                                                     |
| `cost-optimized`    | Sortiert nach dem Katalogpreis für Eingabetokens, unbekannte Werte zuletzt. Die Kosten der endgültigen Anfrage können abweichen.                                                                                                                                             |
| `expiry-first`      | Verbraucht Kontingent, das wahrscheinlich abläuft: zuerst das höchste verbleibende Kontingent pro Stunde bis zur Zurücksetzung.                                                                                                                                              |
| `fill-first`        | Bleibt beim ersten verfügbaren Ziel, bis dessen Kontingent erschöpft ist oder es fehlschlägt, und wechselt dann weiter.                                                                                                                                                      |
| `fusion`            | Fragt parallel ein Panel ab und lässt einen Beurteiler eine Antwort synthetisieren.                                                                                                                                                                                          |
| `headroom`          | Wählt die größte freie Kapazität über 5-Stunden- und wöchentliche Zeitfenster hinweg.                                                                                                                                                                                        |
| `jev`               | TypeSafe Jev wählt aus, welche Einträge Ihrer Rangliste ausgeführt werden. Aktivieren Sie `COMBO_JEV_STRATEGY_ENABLED`, um pro Anfrage einen Auszug zu senden und kostenpflichtige TypeSafe-Aufrufe zu verwenden. Bei deaktivierter Option wird Ihre Reihenfolge angewendet. |
| `least-used`        | Wählt das Ziel mit den wenigsten aufgezeichneten Anfragen in dieser Kombination.                                                                                                                                                                                             |
| `lkgp`              | Versucht zuerst den zuletzt erfolgreichen Anbieter, andernfalls wird Ihre Reihenfolge beibehalten.                                                                                                                                                                           |
| `p2c`               | Wählt zwei Ziele aus und entscheidet anhand von Erfolgsrate und Latenz.                                                                                                                                                                                                      |
| `pipeline`          | Übergibt die Ausgabe jedes Schritts sequenziell an das nächste Ziel und gibt nur die endgültige Antwort zurück.                                                                                                                                                              |
| `priority`          | Versucht die Ziele in Ihrer Reihenfolge. Die Sitzungstreue bewahrt diese Reihenfolge.                                                                                                                                                                                        |
| `quota-weighted`    | Überspringt erschöpfte Konten und verteilt Anfragen anhand des verbleibenden Kontingents und der Auslastung durch laufende Anfragen.                                                                                                                                         |
| `random`            | Mischt die Reihenfolge für jede Anfrage. Dasselbe erste Ziel kann wiederholt werden.                                                                                                                                                                                         |
| `reset-aware`       | Bewertet das verbleibende Kontingent und die Zeit bis zur Zurücksetzung über Sitzungs- und Wochenfenster hinweg.                                                                                                                                                             |
| `reset-window`      | Versucht das Konto, dessen Kontingentfenster am frühesten zurückgesetzt wird.                                                                                                                                                                                                |
| `round-robin`       | Wechselt der Reihe nach, standardmäßig mit drei Erfolgen pro Ziel.                                                                                                                                                                                                           |
| `strict-random`     | Zieht aus einem gemischten Stapel, sodass jedes Ziel einmal führend ist, bevor Wiederholungen auftreten.                                                                                                                                                                     |
| `weighted`          | Wählt ein erstes Ziel anhand seiner Gewichtung und behält die übrigen als Ausweichoptionen bei. Die Verteilung ist statistisch. Verwenden Sie `round-robin` für eine strikte Rotation.                                                                                       |

Kontingentstrategien verwenden Live-Daten, sofern Anbieter diese melden, einschließlich 5-Stunden- und wöchentlicher Abonnementfenster. `fusion` und `pipeline` führen mehrere vorgelagerte Aufrufe pro Anfrage aus.

Der 16-Faktoren-Scorer verwendet Kontingent, Zustand, Kosten, Latenz, Aufgabenpassung, Stabilität, Priorität der Stufe, Affinität zur Stufe, Übereinstimmung der Spezifität, Kontextaffinität, Cacheaffinität, Sitzungsverfügbarkeit, Affinität zum Zurücksetzungsfenster, Verbindungsdichte, Qualität und Zuverlässigkeit. Die Gewichtungen variieren je nach Profil. Cacheaffinität, Affinität zum Zurücksetzungsfenster und Zuverlässigkeit haben standardmäßig die Gewichtung null. [Bewertungsfaktoren](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Animiertes Raster, das zeigt, wie alle 22 öffentlichen OmniRoute-Strategien für die Kombinationsweiterleitung Ziele auswählen, anordnen oder verketten."/>

In einem gespeicherten Combo mit `strategy: "auto"` wählt `config.routerStrategy` zwischen `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` oder `decision`. [Automatische Router-Strategien](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Acht automatische Router-Strategien mit Beispielauswahlen und gruppierten Aliasen. Nadir und decision greifen auf rules zurück, wenn ihre Entscheidungsinstanzen nicht verfügbar sind."/>

### Ausfallsicherheit ist integriert: 3 unabhängige Ebenen

Fehler werden auf drei Ebenen behandelt, sodass ein fehlerhaftes Modell nicht das gesamte Konto und ein fehlerhaftes Konto nicht den gesamten Anbieter außer Betrieb setzt.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="OmniRoute-Ausfallsicherheit: 3 unabhängige, selbstheilende Ebenen – die richtige Ebene für den jeweiligen Fehler. Ebene 1, Provider-Leistungsschutzschalter (gesamter Anbieter): wird nur bei 408/500/502/503/504 ausgelöst, öffnet sich nach 8 Fehlern bei OAuth-Anbietern oder 12 bei API-Key-Anbietern, setzt sich nach 60 s oder 30 s in eine HALF-OPEN-Prüfung zurück, Wiederherstellung bei Bedarf; während des Zustands OPEN leitet das Combo an den nächsten Anbieter weiter. Ebene 2, Verbindungs-Cooldown (ein Schlüssel oder Konto): Basiswert 5 s bei OAuth oder 3 s bei API-Schlüsseln, exponentielles Backoff mit Schutz vor einer Überlastung durch gleichzeitige Anfragen, ein Erfolg löscht den Fehlerstatus; ein abkühlender Schlüssel wird übersprungen, während benachbarte Schlüssel weiterhin Anfragen bedienen. Ebene 3, Modellsperre (ein Modell): 429-, 404- oder Zugriffsverweigerungen pro Modell sperren nur dieses Modell, niemals die gesamte Verbindung. Permanente Zustände (gesperrt, abgelaufen, Guthaben aufgebraucht) warten auf den Operator; sie sind keine Cooldowns."/>

#### Wenn ein gesamter Anbieter ausgefallen ist

Der **Leistungsschutzschalter des Anbieters** öffnet sich nach 8 (OAuth) oder 12 (API-Schlüssel) Fehlern mit dem Status 408, 500, 502, 503 oder 504. Combos überspringen diesen Anbieter, solange er geöffnet ist. Nach 60 s oder 30 s entscheidet eine einzelne Prüfanforderung, ob er geschlossen wird.

#### Wenn ein Schlüssel oder Konto einer Ratenbegrenzung unterliegt

Der **Verbindungs-Cooldown** setzt nur diese Verbindung außer Betrieb, mit exponentiellem Backoff ab 5 s (OAuth) oder 3 s (API-Schlüssel). Andere Schlüssel desselben Anbieters bedienen weiterhin Anfragen.

#### Wenn ein Modell abgelehnt wird

Die **Modellsperre** blockiert nach einer 429-, 404- oder Zugriffsverweigerung pro Modell nur dieses Modell auf der jeweiligen Verbindung. Andere Modelle auf derselben Verbindung bedienen weiterhin Anfragen.

Gesperrte, abgelaufene Verbindungen und Verbindungen ohne Guthaben sind permanente Zustände, keine Cooldowns: Sie warten darauf, dass du das Problem behebst.

<sub>[Auto-Combo-Engine](docs/routing/AUTO-COMBO.md) · [Leitfaden zur Ausfallsicherheit](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Was OmniRoute auszeichnet

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Vollständige Methodik &amp; pro Feature Detail vs 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## OmniRoute unterstützen

OmniRoute ist MIT-lizenziert und wird offen gepflegt. Wenn es Ihnen Zeit oder Geld spart, können Sie auf folgende Weise dazu beitragen, dass es unabhängig bleibt. Sponsoring beeinflusst das Routing niemals: Es erhöht die Sichtbarkeit, nicht das Ranking.

<table>
  <tr><th align="left">Methode</th><th align="left">Geeignet für</th><th align="left">Link</th></tr>
  <tr><td nowrap><b>Das Repository mit einem Stern versehen</b></td><td>Kostenlos und fördert die Sichtbarkeit</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRoute mit einem Stern versehen</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Einmalig oder monatlich. Keine Plattformgebühr für Sponsorings von persönlichen Konten</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Schneller einmaliger Beitrag, keine Registrierung für Spender erforderlich</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Kleine, informelle Geste</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Wiederkehrend, betrieben von einer gemeinnützigen Organisation</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>Unternehmen, Rechnungen</sub></td><td>Wird bald eröffnet: Das Kollektiv wartet auf die Genehmigung durch einen Fiscal Host und akzeptiert derzeit noch keine Beiträge</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brasilien)</td><td>Sofort, gebührenfrei</td><td>Schlüssel und QR-Code unten</td></tr>
  <tr><td nowrap><b>Krypto</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero folgt bald)</td><td>Adressen unten</td></tr>
</table>

### Sponsoring als Unternehmen

Unternehmen können heute über ein GitHub-Organisationskonto mit GitHub Sponsors sponsern, das Organisationen eine Abrechnung per Rechnung ermöglicht. Die [Open-Collective-Seite](https://opencollective.com/omniroute) ist für Unternehmen eingerichtet, die Rechnungen und eine öffentliche Buchführung benötigen, wird aber erst geöffnet, nachdem ein Fiscal Host sie genehmigt hat. Die steuerliche Behandlung hängt von diesem Host und Ihrem Land ab. OmniRoute verspricht nicht, dass ein Beitrag steuerlich absetzbar ist.

### PIX (Brasilien)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX-QR-Code"/>

Schlüssel (zufällig): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia-e-cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Krypto

<table>
  <tr><th align="left">Coin</th><th align="left">Netzwerk</th><th align="left"><img width="2000" height="0" alt=""> Adresse</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Adresse folgt bald</td></tr>
</table>

> [!IMPORTANT]
> Senden Sie jede Coin ausschließlich über das angegebene Netzwerk. Eine Übertragung über das falsche Netzwerk kann zum Verlust der Mittel führen.

Einen Fehler gefunden oder Feedback? Eröffnen Sie eine [Diskussion](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Hinweise für Entwickler:</strong> Das Projekt kann während der npm-Installation bzw. des Postinstall-Schritts aus Gründen der Bequemlichkeit für Entwickler eine lokale <code>.env</code>-Datei erzeugen. Diese Datei wird absichtlich über <code>.gitignore</code> ignoriert und darf niemals committet werden. Falls sie versehentlich committet wurde, erneuern Sie alle offengelegten Geheimnisse und entfernen Sie die Datei aus der Historie. Siehe <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> für Hinweise zur Verwaltung lokaler Umgebungsdateien und Geheimnisse.</p>

## OmniRoute Radar

Radar ist die live signierte Kopie des oben aufgeführten Katalogs für die kostenlose Stufe und für alle kostenlos. Es gibt keine Bezahlschranke und keine Wartezeit. Die Nutzung erfolgt opt-in und ist GET-only. Der OmniRoute-Client sendet nichts an Radar: keine Prompts, keinen Datenverkehr, keine Providerkonfiguration und keine Nutzungs-Telemetrie.

Die obigen Zahlen stammen aus dem mit dieser Version ausgelieferten Katalog. Radar kann zwischen den Versionen neuere Daten anzeigen. Jede Woche kommen neue kostenlose Angebote und Aktionen hinzu. Beobachten Sie, wie die tatsächliche Zahl auf Radar wächst.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Was ist neu

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Aktuelle Version. [Versionshinweise](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Konten-Routing.** Markieren Sie Auto-Combo-Konten als Bevorzugt, Normal, Reserve oder Ausgeschlossen. Aktivieren Sie das Failover zu einem Schwesterkonto, wenn das bevorzugte Konto langsam antwortet. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Neue Combo-Strategien.** `expiry-first` priorisiert Kontingente kurz vor ihrem Ablauf. `jev` verwendet System One, um ein Ziel und dessen Fallbacks auszuwählen. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Combos nach Endpunkt.** Legen Sie separate Ziele und Strategien für Chat, Suche und Abruf, Embeddings, Reranking, Bilder, Videos, Musik, OCR und Audio fest. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Agentische Pipelines.** Wiederholte Tool-Runden mit unveränderten Ergebnissen oder aufeinanderfolgende Fehler geben die Kontrolle an den Planer zurück. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API-Schlüsselsteuerung.** Speichern Sie wiederverwendbare Richtlinien ohne Geheimnisse und legen Sie rollierende Ausgabenlimits für fünf Stunden pro Schlüssel fest. [Schlüsselvorlagen](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Anmeldung bei Providern.** Verwenden Sie „Sign in with ChatGPT“ für die öffentliche Responses API oder melden Sie sich mit einem Arbeits- oder Schulkonto bei Microsoft 365 Copilot an. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Neue Provider.** Replicate unterstützt jetzt Chat, außerdem gibt es neue Konnektoren für Cerebrium, Hetzner Inference und Grokified. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Neugestaltetes Dashboard, Kostenstellen für Teams, Entra ID für den API-Zugriff, Zwei-Faktor-Anmeldung beim Dashboard und Kubernetes-Manifeste. [Versionshinweise](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Headless-Modus, Filter für die Modellerkennung, Modellfixierung pro Schlüssel, der Nadir-Router und der LLMLingua-Kompressions-Sidecar. [Versionshinweise](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Subscription-First-Routing, die Strategie `quota-weighted`, das Orchestrierungs-Dashboard, erweiterte Sprachunterstützung und das OpenCode-v2-Plugin. [Versionshinweise](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, der Opt-in-Radar-Katalog, OmniConductor-Flottendelegation und Unterstützung für die Verbindung der Desktop-App mit einem laufenden Server. [Versionshinweise](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Weitere Informationen zu allen Änderungen finden Sie in [CHANGELOG.md](CHANGELOG.md), geplante Arbeiten in [ROADMAP.md](ROADMAP.md).

<br/>

## Kompatible CLIs & Coding-Agenten

Der Dashboard-Katalog listet **39 Integrationen** (28 Coding-Tools und 11 Agenten). Das CLI-Manifest fügt Gemini CLI hinzu, das mit `omniroute run` gestartet wird, sowie vier Tools, die es nur erkennen kann. Von allen starten **8** mit `omniroute run`, **12** können mit `omniroute configure` eingerichtet werden, und **16** verfügen über einen dedizierten `setup-*`-Befehl. Wählen Sie den Weg, der zu Ihrem Vorhaben passt.

### Wenn Sie ein Tool mit einem Befehl starten möchten

`omniroute run` startet das Tool mit der OmniRoute-URL und dem Schlüssel in seiner Umgebung. Es wird nichts auf die Festplatte geschrieben.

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

# Oder wählen Sie Anbieter und Modell interaktiv aus und schreiben Sie die eigene Konfiguration des Tools:
omniroute configure codex   # auch: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Jeder Befehl berücksichtigt den aktiven Remote-Kontext (`omniroute connect <host>`). `--dry-run` gibt die exakten Umgebungsvariablen und Argumente aus, ohne etwas auszuführen, und `--api-key-env NAME` hält den Schlüssel aus Ihrer Shell-Historie heraus. Qwen Code und Gemini CLI werden in einem temporären Home-Verzeichnis ausgeführt, das beim Beenden gelöscht wird. WhyCodes liest seinen Anbieter ausschließlich aus `config.toml`; führen Sie daher einmal `setup-whycodes` aus, bevor Sie `run whycodes` verwenden. → [CLI-Integrationen](docs/guides/CLI-INTEGRATIONS.md)

### Wenn OmniRoute die Konfiguration des Tools schreiben soll

Mit `omniroute configure <tool>` können Sie einen Anbieter und ein Modell auswählen und anschließend die eigene Konfigurationsdatei des Tools schreiben. Alle acht Startziele unterstützen dies sowie die vier unten aufgeführten Tools. Vier weitere Tools verfügen stattdessen über einen dedizierten `setup-*`-Befehl.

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

| <img width="2000" height="0" alt=""> Tool                                                    | Befehl                         | Was geschrieben wird                                       |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                                    |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                                       |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                                    |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                                      |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json                           |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                                          |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                                |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                                    |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                             |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                                    |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                              |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive-Authentifizierungsprofil                             |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nichts; gibt die Schritte für die Cursor-Einstellungen aus |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo-Import-JSON und autoImport-Zeiger                      |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                                 |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                                          |

### Wenn Ihr Tool nur eine Basis-URL akzeptiert

Diese Katalogeinträge enthalten im Dashboard eine Anleitung für das jeweilige Tool. Legen Sie die mit OpenAI oder Anthropic kompatible Basis-URL des Tools auf `http://localhost:20128/v1` fest und verwenden Sie einen OmniRoute-API-Schlüssel. Drei davon (Factory Droid, Cursor Agent CLI und Warp AI) unterstützen eine benutzerdefinierte Basis-URL nur teilweise.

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
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="Benutzerdefinierte CLI"/><br/><sub><b>Benutzerdefinierte CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Wenn Ihr Tool keine Einstellung für die Basis-URL hat oder nur erkannt wird

Diese Tools akzeptieren keine benutzerdefinierte Basis-URL. ZCode verbindet sich über seinen lokalen App-Server, Antigravity und Kiro über die MITM-Ziele von OmniRoute, und Hermes verfügt nur über einen Eintrag mit Anleitung (verwenden Sie Hermes Agent für die Einrichtung der Basis-URL). Amp, Devin CLI, Qoder CLI und Windsurf werden auf Ihrem Rechner erkannt, sind aber nicht im Katalog enthalten.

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

### Außerdem als funktionierend gemeldet

deyin.ai und Zoo Code sind weder im Katalog noch im CLI-Manifest enthalten. Konfigurieren Sie sie als generische OpenAI-kompatible Clients.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Graue Textkacheln kennzeichnen Tools, deren Symbol nicht in diesem Repository gespeichert ist; sie sind Platzhalter und keine Logos der Projekte. Einrichtung pro Tool → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode-Pakete: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, installiert mit `omniroute setup opencode`) und [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Das ältere `@omniroute/opencode-provider` ist veraltet.</sub>

<a id="ai-providers"></a>

## 431 AI -Anbieter, 74 mit kostenlosem Zugang

Jede Zahl zählt etwas anderes. Keiner von ihnen wird dem anderen hinzugefügt.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Chat-Katalog: statische Modelllisten von 255 Anbietern, 3.335 provider/model Paare, 1.614 verschiedene Rohmodell IDs.</sub>

### Jedes größere Labor — über einen Endpunkt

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Verwirrung</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>18 von 431 registrierten Anbietern angezeigt. Sehen Sie sich alle in der [Anbieterreferenz](docs/reference/PROVIDER_REFERENCE.md) an.</sub>

</div>

### Kostenlos jeden Tag oder Monat

Diese Anbieter bieten wiederkehrenden oder schlüssellosen kostenlosen Zugang an.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo-Gateway</b><br/><sub>Wiederkehrend<br/>Kilo Auto Free, Tencent Hy3<br/>12 kostenlose Modelle, keine veröffentlichte Token-Obergrenze</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Bitte</b><br/><sub>Wiederkehrend<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Ungefähr 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Wiederkehrend<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Keine veröffentlichte Token-Obergrenze</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Wiederkehrend<br/>ERNIE 4.0 8K<br/>Keine veröffentlichte Token-Obergrenze</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Bestäubung</b><br/><sub>Schlüssellos<br/>24 Modelle, kein Schlüssel<br/>Anonymer Zugriff ist die beste Lösung</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Arbeiter AI</b><br/><sub>Täglich<br/>9 Modelle<br/>10.000 Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Wiederkehrend<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Ungefähr 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Täglich<br/><code>:free</code> Modelle<br/>Eine einmalige Aufladung von 10 $ erhöht die Obergrenze auf 1.000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Wiederkehrend<br/>Gemini 2.5 Flash, Gemini 3 Flash-Vorschau<br/>Ratenbegrenzt, keine veröffentlichte Token-Obergrenze</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Täglich<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Tagesobergrenze pro Modell</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Monatlich<br/>Kommandiere eine Familie<br/>Ungefähr 800.000 tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Monatlich<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Test- und Anmeldeguthaben

Bei diesen Testversionen und Anmeldeguthaben handelt es sich um einmalige Angebote, die abgelaufen sind oder ablaufen.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Einmalige Gutschrift in Höhe von 5 $, 30 Tage gültig. Karte erforderlich.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Anmeldeguthaben für 9 Modelle</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Von SiliconFlow gelistete 0-Dollar-Modelle<br/>1 $ Gutschrift, plus 0 $ Modelle nach Identitätsprüfung</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 Millionen Token bei der Anmeldung, keine Karte</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>1 $ Startguthaben</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolisch</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Testguthaben von 1–5 $</sub></td>
  </tr>
</table>

Anbieterbeschränkungen und Berechtigungsänderung; Überprüfen Sie den Anbieter, bevor Sie sich auf ein Kontingent verlassen. Vollständiger Katalog → [Anbieterreferenz](docs/reference/PROVIDER_REFERENCE.md) · Limits, Pools und die Budgetberechnung → [Kostenlose Kontingente](docs/reference/FREE_TIERS.md) · Live-Nutzung → <code>/dashboard/free-tiers</code>

## Wo OmniRoute läuft

> Ein Server, viele Häuser: eine globale NPM-Installation, ein Container, eine Desktop-App, die macOS Menüleiste oder ein Android-Telefon. Clients stellen dann über den Browser, VS Code oder OpenCode eine Verbindung her.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Führen Sie den Server aus

<table>
  <tr><th align="left">Plattform</th><th align="left">Installieren</th><th align="left">Notizen</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS und Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> oder <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> und <code>linux/arm64</code>. Frühere Bilder und der <code>next</code> -Kanal bleiben auf <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> oder Quadlet</td><td align="left">Fertige Einheiten in <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Headless-Server / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Nur API, Armaturenbrett aus. Gehärtetes Compose-Bundle in <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Desktop-App (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Von Releases herunterladen</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel und Apple Silicon), Linux <code>.AppImage</code> und <code>.deb</code> (x64 und arm64)</td></tr>
  <tr><td align="left" nowrap><b>Taskleiste aus dem CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows und grafisches Linux. Das Tray-Menü öffnet das Dashboard und protokolliert, schaltet den automatischen Start um und stoppt den Server</td></tr>
  <tr><td align="left" nowrap><b>macOS Menüleiste (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Community-App. Überwacht und aktualisiert den Server automatisch. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Details weiter unten</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Keine Wurzel. Benötigt Node 22.x oder 24.x + und Build-Tools für native Module. Deaktivieren Sie die Batterieoptimierung, um den Betrieb aufrechtzuerhalten</td></tr>
  <tr><td align="left" nowrap><b>Aus der Quelle</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Machen Sie mit und tragen Sie dazu bei</td></tr>
</table>

> [!NOTE]
> **Node.js ist die unterstützte Laufzeit.** Ein bestmöglicher Kompatibilitätspfad ermöglicht es `bun install -g omniroute` auf `bun:sqlite` zu starten, ohne die gleiche Supportgarantie.

### Stellen Sie eine Verbindung zu einem laufenden Server her

<table>
  <tr><th align="left">Kunde</th><th align="left">Wie</th><th align="left">Notizen</th></tr>
  <tr><td align="left" nowrap><b>Browser / PWA</b></td><td align="left" nowrap>Öffnen Sie das Dashboard → „Zum Startbildschirm hinzufügen“ / „App installieren“</td><td align="left">Android, iOS und Desktop Chrome/Edge. Führt im Vollbildmodus aus und speichert statische Assets im Cache; Der Server muss für das Routing erreichbar bleiben</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Installieren Sie die <b>OmniCopilot</b> Verlängerung</td><td align="left">OmniRoute Modelle in der nativen Copilot Chat-Auswahl. <a href="#omnicopilot">Details weiter unten</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> oder <code>@omniroute/opencode-provider</code></td><td align="left">Schreibt die OpenCode Provider-Konfiguration für Ihr Gateway</td></tr>
</table>

### Verteilungsschnappschuss

Gesammelt am 06.12.2026.

| Messen                                         |     Zählen | Umfang                                                                                                       |
| ---------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------ |
| NPM-Downloads, letzte 30 Tage                  |   300,000+ | `omniroute`, die 30 Tage vor dem Abholtermin                                                                 |
| Docker zieht, beide Bilder                     | 2,320,000+ | `diegosouzapw/omniroute` und `cheaperinference/omniroute`, seit Februar 2026                                 |
| Alle Downloads aller GitHub -Release-Assets    |   677,000+ | Installationsprogramme plus Update-Manifeste, Quellarchive, SBOMs und optionale Pakete                       |
| NPM-Downloads seit der ersten Veröffentlichung | 1,450,000+ | `omniroute`, 14. Februar – 15. November 2026                                                                 |
| Docker zieht, historisches Bild                |  2,167,893 | `diegosouzapw/omniroute`, Februar – 29. November 2026                                                        |
| Docker zieht, Organisationsbild                |      7,906 | `cheaperinference/omniroute`, das offizielle Bild, 16. – 29. November 2026                                   |
| Downloads des Desktop-Installationsprogramms   |   201,000+ | Release-Assets, die auf `.exe`, `.dmg`, `.AppImage` oder `.deb` enden, 283 Releases, Stand 16. November 2026 |
| OmniCopilot, VS Code Marketplace               |    54,400+ | Marktplatz- `install` Statistik, Stand 2. Dezember 2026                                                      |
| OmniCopilot, Öffnen Sie VSX                    |    23,800+ | Öffnen Sie VSX `downloadCount`, Stand 2. Dezember 2026                                                       |
| OmniRouteTray DMG -Downloads                   |     1,600+ | Alle `zoispag/omniroute-tray` -Veröffentlichungen, Stand 16. November 2026                                   |

<sub>Der Collector aktualisiert die ersten drei Zeilen täglich und jede verbleibende Zeile ist eine manuelle Umfrage, die in ihrer Scope-Zelle datiert ist. Downloads, Installationen und Pulls sind keine eindeutigen Benutzer, und jede Zeile behält ihren eigenen Bereich, sodass die Zeilen nicht addiert werden. Quellen: npm-Downloads API, Docker Hub API, GitHub -Releases API, Visual Studio Marketplace-Galerie API, Open VSX API. Die oben genannten Abzeichen werden live aktualisiert.</sub>

<sub>Anleitungen: [Docker](docs/guides/DOCKER_GUIDE.md) · [Headless-Modus](docs/guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Menüleiste](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute im nativen Copilot Chat von VS Code

> Keine neue Seitenleiste und kein neues Chat- UI. Jedes Chat-Modell, das Ihr OmniRoute bedient, erscheint im**Copilot Chat-Modellauswahl, die Sie bereits verwenden** , und der Agent-Modus von Copilot, der Tool-Aufruf, MCP Server und benutzerdefinierten Anweisungen funktionieren weiterhin auf dem von Ihnen ausgewählten Modell.

Installieren**OmniCopilot** , starten Sie Ihren OmniRoute Server (die Erweiterung ist standardmäßig `http://localhost:20128`) und öffnen Sie dann Copilot Chat → Model Picker →** Modelle verwalten…** →**OmniRoute** und kreuzen Sie die gewünschten Modelle an. Im Editor können Sie auch die öffnen** Erweiterungen** ansehen, suchen** „OmniRoute“** und klicken** Installieren** .

<table>
  <tr><th align="left">Speichern</th><th align="left">Installieren</th><th align="left">Herausgeber</th><th align="right">Schnappschuss, 2. Dezember 2026</th></tr>
  <tr><td align="left" nowrap><b>VS Code-Marktplatz</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code stabil und Insider</td><td align="right">54.400 + -Installationen</td></tr>
  <tr><td align="left" nowrap><b>Öffnen Sie VSX Registrierung</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, Codeserver, Gitpod, Antigravity, Kiro</td><td align="right">23.800 + -Downloads</td></tr>
</table>

<sub>Aktuelle Veröffentlichung in beiden Stores: <b>1.5.3</b> (veröffentlicht am 29. November 2026). Marketplace-Installationen und Open VSX -Downloads sind unterschiedliche Metriken und werden nicht addiert. Ein Fork muss den Chat-Provider API des VS -Codes implementieren, damit die Modelle angezeigt werden.</sub>

<table>
  <tr><th align="left">Fähigkeit</th><th align="left">Was Sie bekommen</th></tr>
  <tr><td align="left" nowrap><b>Agentenmodus und Toolaufruf</b></td><td align="left">Läuft auf dem nativen Sprachmodellanbieter API von VS Code, sodass der Agentenmodus, die Tools, MCP Server und Anweisungen von Copilot unverändert funktionieren. MCP -Werkzeugnamen mit mehr als 64 Zeichen werden auf der Leitung gekürzt und wiederhergestellt</td></tr>
  <tr><td align="left" nowrap><b>Vision</b></td><td align="left">Models, die im OmniRoute Katalog als visionsfähig gekennzeichnet sind, akzeptieren Bildanhänge im Chat</td></tr>
  <tr><td align="left" nowrap><b>Streaming-Argumentation</b></td><td align="left">Denkmodelle zeigen ihre Argumentation über der Antwort, während diese gestreamt wird. Auf VS Code 1.120 +, a <b>Denkanstrengung</b> Menü sendet <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Preise und Kombinationen im Picker</b></td><td align="left">Jedes Modell zeigt seinen Preis und sein Kontextfenster. OmniRoute Combos erscheinen als Modelle mit ihrer Strategie und ihren Schritten</td></tr>
  <tr><td align="left" nowrap><b>Verbindung und Nutzung</b></td><td align="left">Statusleistenpunkt, Prozentsatz des Tageslimits und ein Aktivitätsleistenfeld mit den Ausgaben- und Anbieterkontingenten Ihres Schlüssels (erfordert einen OmniRoute Server auf Version 3.8.50 oder höher)</td></tr>
  <tr><td align="left" nowrap><b>Schlüssel sicher aufbewahrt</b></td><td align="left">API Schlüssel im VS -Code SecretStorage (OS -Schlüsselbund), gebunden an den Server, für den er gespeichert wurde. Optionaler Schlüssel pro Arbeitsbereich</td></tr>
  <tr><td align="left" nowrap><b>Codierung CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> schreibt OmniRoute Profile für Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode und mehr</td></tr>
  <tr><td align="left" nowrap><b>Dashboard in einer Registerkarte</b></td><td align="left">Öffnet das OmniRoute Dashboard in einer Editor-Registerkarte, wenn der Server mit <code>DASHBOARD_ALLOW_EMBED=vscode</code> erstellt wurde; andernfalls fällt es auf den Browser zurück</td></tr>
  <tr><td align="left" nowrap><b>42 Sprachen</b></td><td align="left">Die Erweiterung UI folgt Ihrer VS -Code-Anzeigesprache</td></tr>
</table>

> [!NOTE]
> **Anforderungen.** OmniCopilot braucht**VS Code 1.104 +** . Aus**VS Code 1.122** , Anbietermodelle funktionieren ohne GitHub -Anmeldung oder Copilot Plan; Ältere Versionen benötigen außerdem einen angemeldeten Copilot -Plan. Inline-Vervollständigungen und auf Einbettungen basierende Funktionen bleiben außerhalb des Anbieters API und benötigen weiterhin GitHub Copilot. Auf Copilot Business/Enterprise können Administratoren Drittanbieter-Modellanbieter deaktivieren. Für die Upstream-Nutzung gelten die Preise und Kontingente jedes Anbieters.

<sub>Quelle, Ausgaben und Veröffentlichungen: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Einrichtung, Picker-Anzahl, Dashboard-Registerkarte und Fehlerbehebung: [VS Code Copilot Chat-Anleitung](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute in der macOS Menüleiste

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** Lässt `omniroute serve` über die Menüleiste laufen: Es startet den Server, hält ihn über Neustarts hinweg am Leben und aktualisiert ihn an Ort und Stelle, ohne dass ein Terminal geöffnet bleibt. Es wurde mit [Tauri v2](https://v2.tauri.app/) erstellt, verfügt über eine eigene signierte Node 24-Laufzeitumgebung und eine App-eigene OmniRoute Installation und teilt Ihre vorhandene `~/.omniroute/` Konfiguration und -Datenbank.

<table>
  <tr><th align="left">Besonderheit</th><th align="left">Was es bewirkt</th></tr>
  <tr><td align="left" nowrap><b>Serverüberwachung</b></td><td align="left">Erzeugt <code>omniroute serve</code> oder übernimmt eine bereits laufende Instanz; Ein-Klick-Neustart</td></tr>
  <tr><td align="left" nowrap><b>Gateway-Zustand</b></td><td align="left">Aktive Anbieter, p95-Latenz, Prompt-Cache-Rate und offene Leistungsschalter in einer Statuszeile</td></tr>
  <tr><td align="left" nowrap><b>Quoten</b></td><td align="left">Anbieterkontingentbalken und Claude session/weekly -Limits mit Reset-Countdowns, angezeigt als % übrig oder % verwendet; Verstecken Sie Konten, die Sie nicht benötigen</td></tr>
  <tr><td align="left" nowrap><b>Kosten und Trend</b></td><td align="left">Geben Sie für Heute, Gestern, 1D, 7D oder 30D aus, in Dollar oder Token, plus einer Sparkline für die 30-Tage-Nutzung</td></tr>
  <tr><td align="left" nowrap><b>Automatische Aktualisierung</b></td><td align="left">Installiert neue OmniRoute -Releases an Ort und Stelle: gestaffelte Installation, Atomic Swap, Rollback bei Fehler. Kennzeichnet auch eine neuere Fachversion</td></tr>
  <tr><td align="left" nowrap><b>Arzt, Protokolle, Dashboard</b></td><td align="left">Ein-Klick-Diagnose, Serverprotokolle und das Dashboard über den Port-Link</td></tr>
  <tr><td align="left" nowrap><b>Nur Fach, beginnen Sie mit der Anmeldung</b></td><td align="left">Kein Dock-Symbol; folgt dem aktiven Bereich, Vollbild-Apps inklusive; optionaler Start beim Login</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura oder neuer. Neueste Veröffentlichung <b>v0.1.22</b>; <b>1.600 + DMG -Downloads</b> für alle Veröffentlichungen mit Stand vom 16. November 2026. Bevorzugen Sie einen Download? Holen Sie sich die <code>.dmg</code> von <a href="https://github.com/zoispag/omniroute-tray/releases">Veröffentlichungen</a>; Der Build ist Ad-hoc-signiert, also führen Sie <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> einmal aus (Homebrew erledigt dies für Sie).<br/>Ein Community-Projekt von <a href="https://github.com/zoispag">@zoispag</a> (MIT), keine offizielle OmniRoute Veröffentlichung.</sub>

<br/>

## Privat & Local-First

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Privat und Local-First — OmniRoutes Gateway und Control Plane laufen auf Ihrem Rechner. Prompts werden an den für jede Anfrage ausgewählten Upstream-Provider gesendet; OmniRoute fügt keinen gehosteten Hop zur Prompt-Verarbeitung hinzu, und Telemetrie ist standardmäßig deaktiviert. Zugangsdaten werden im Ruhezustand mit AES-256-GCM verschlüsselt; zu den Kontrollen gehören die Einschränkung von API-Schlüsseln, IP-Filterung, Ratenbegrenzungen, Schutz vor Prompt-Injection, das Entfernen von Upstream-Headern, die optionale PII-Redaktion, bereinigte Fehler und ein lokaler SQLite-Audit-Trail. OmniRoute ist MIT-lizenziert und kann selbst gehostet werden."/>

<sub>📖 [Autorisierung](docs/architecture/AUTHZ_GUIDE.md) · [Schutzmaßnahmen](docs/security/GUARDRAILS.md) · [Compliance](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## Vollständige CLI, MCP und A2A

> OmniRoute wird mit einem Kommandozeilenclient mit **91 Befehlen und Befehlsgruppen der obersten Ebene** (754 Befehle einschließlich Unterbefehlen), einem **MCP-Server mit 110 Tools und 33 Scopes** sowie einem **A2A-Agenten mit 6 Skills** ausgeliefert. Skripte, Terminals und KI-Agenten können dasselbe Gateway bedienen.

### Eine echte CLI, nicht nur `start`

```bash
omniroute                 # Gateway und Dashboard starten (Port 20128)
omniroute setup           # Geführter Assistent für die Ersteinrichtung
omniroute repl            # Interaktiver Chat im Terminal (/model /combo /skill /memory)
omniroute chat "hello"    # Einmaliger Prompt; liest auch --file oder --stdin
omniroute doctor          # Konfiguration, Datenbank, Ports, Node-Laufzeit und native Abhängigkeiten prüfen
```

Das globale Flag `--output table|json|jsonl|csv` macht dieselben Befehle für Skripte und CI nutzbar.

### Remote-Modus: die CLI auf Ihrem Laptop, OmniRoute auf einem Server

Melden Sie sich einmal bei einem Remote-Server an. Die CLI speichert ihn als **Kontext**, und spätere Befehle werden gegen diesen Server ausgeführt, bis Sie zurückwechseln.

```bash
omniroute connect omniroute.example.com          # Fragt nach dem Passwort und speichert ein eingeschränktes Token als Kontext
omniroute models                                 # Wird auf dem Remote-Server ausgeführt
omniroute configure codex                        # Wählt ein Remote-Modell aus und schreibt ein lokales Codex-Profil
omniroute tokens create --name ci --scope read   # Erstellt ein stärker eingeschränktes Token für einen anderen Rechner
omniroute contexts use default                   # Zum lokalen Server zurückwechseln
```

| Token-Scope | <img width="2000" height="0" alt=""> Was damit möglich ist                           |
| ----------- | ------------------------------------------------------------------------------------ |
| `read`      | Auflisten und prüfen: Modelle, Status, Logs, Nutzung                                 |
| `write`     | `read` plus konfigurieren und anwenden: Client-Einrichtung, Schlüssel, Konfiguration |
| `admin`     | `write` plus verwalten: Tokens, Provider, Services, Richtlinien                      |

Bei einem Host ohne weitere Angaben werden `http://` und Port 20128 verwendet; übergeben Sie eine vollständige `https://`-URL, wenn sich der Server hinter TLS befindet. Routen, die Prozesse starten können, bleiben unabhängig vom Token auf Loopback beschränkt.
<sub>[Leitfaden zum Remote-Modus](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Animierte Terminal-Demo der OmniRoute-CLI, die omniroute providers list, omniroute combo list und omniroute health mit Beispieldaten ausführt, über einem Lauftext der 91 Befehle und Gruppen der obersten Ebene: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate und weitere."/>

</div>

### Einen Agenten verbinden

Ein Agent oder Ihr eigener Code kann Routing, Provider, Combos, Cache, Komprimierung und Speicher über jede dieser Schnittstellen steuern. HTTP-Pfade werden vom Gateway bereitgestellt, standardmäßig unter `http://localhost:20128`.

| Schnittstelle            | Endpunkt oder Befehl       | Verwendung                                                                               |
| ------------------------ | -------------------------- | ---------------------------------------------------------------------------------------- |
| MCP über stdio           | `omniroute --mcp`          | Claude Desktop, Cursor und andere lokale MCP-Clients                                     |
| MCP über Streamable HTTP | `/api/mcp/stream`          | Remote-MCP-Clients: 110 Tools, 33 Scopes, jeder Aufruf wird in das Audit-Log geschrieben |
| MCP über SSE             | `/api/mcp/sse`             | Clients, die weiterhin den SSE-Transport verwenden                                       |
| A2A-Erkennung            | `/.well-known/agent.json`  | Agent Card: informiert andere Agenten darüber, was OmniRoute leisten kann                |
| A2A-Ausführung           | `POST /a2a`                | JSON-RPC-2.0-Aufgaben, synchron oder per SSE gestreamt, über 6 Skills                    |
| REST-API                 | `/v1/*`                    | OpenAI-kompatibler Chat, Responses, Embeddings, Bilder, Audio und OCR                    |
| Webhooks                 | `/api/webhooks`            | Ereignisse an Slack, Discord, Telegram oder jede URL mit HMAC-Signierung                 |
| Remote-CLI               | `omniroute connect <host>` | Eine Remote-Instanz mit eingeschränkt gültigen Zugriffstokens steuern                    |

Die sechs A2A-Skills sind `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` und `list-capabilities`.

**Bevor Sie eine Verbindung herstellen:**

- **MCP über HTTP ist standardmäßig deaktiviert.** Aktivieren Sie es mit `omniroute mcp enable --transport streamable-http` oder auf der Seite „Endpoints“ des Dashboards. Es ist jeweils nur ein HTTP-Transport aktiv: `streamable-http` stellt `/api/mcp/stream` bereit, `sse` stellt `/api/mcp/sse` bereit.
- **A2A ist standardmäßig deaktiviert.** Aktivieren Sie es auf der Seite „Endpoints“ des Dashboards. `POST /a2a` folgt anschließend denselben API-Schlüsselregeln wie `/v1`.
- **Remote-MCP benötigt einen geeigneten Schlüssel.** `/api/mcp/*` antwortet standardmäßig nur auf Loopback-Anfragen. Senden Sie von einem anderen Host einen Schlüssel mit `manage` oder `admin` (alle Tools) oder mit `mcp:connect` plus den Scopes der benötigten Tools. Bei Schlüsseln ohne `manage`/`admin` werden Tool-Scopes immer durchgesetzt.

```bash
# Claude Code das OmniRoute-Toolset über MCP bereitstellen:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP-Server](docs/frameworks/MCP-SERVER.md) · [A2A-Server](docs/frameworks/A2A-SERVER.md) · [Agentenprotokolle](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Stufen des Routenwächters](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## 15–95 % der Tokens sparen — automatisch

### So funktioniert es — Pipeline, Architektur und Einsparungsberechnung

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute-Kompressionspipeline: Eine illustrative Clientanfrage mit 10.000 Tokens durchläuft 13 kombinierbare Engines — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra und OmniGlyph — und kann den Provider im dokumentierten Beispiel mit gestapelter Anwendung mit etwa 1.080 Tokens erreichen. Strukturierte Inhalte werden durch Erhaltungsschutz und Fidelity-Gates pro Schritt geschützt; explizit verlustbehaftete oder experimentelle Modi können geeignete Inhalte transformieren."/>

Die standardmäßige Kombination führt `RTK → Caveman` gestapelt aus. Wenn beide auf dieselbe Tool-/Kontext-Payload angewendet werden, addieren sich die Einsparungen:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Codeblöcke, URLs, JSON und strukturierte Daten werden durch die Erhaltungs-Engine **immer geschützt**.

> **Warum viele Tokens verwenden, wenn wenige Tokens ausreichen?** Jede Anfrage durchläuft die Kompressionspipeline von OmniRoute **transparent** — ohne Änderungen am Client. Sie besteht jetzt aus einem **Stapel von 13 kombinierbaren Engines**, die in Reihenfolge ausgeführt und pro Routing-Kombination beliebig kombiniert werden können — aufbauend auf Ideen aus [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) und [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### Der 13-Engine-Stapel

Die Engines werden in Pipeline-Reihenfolge ausgeführt; jede kann unabhängig aktiviert und pro Kombination konfiguriert werden:

<table>
  <tr><th align="center">#</th><th align="left">Engine</th><th align="left">Funktion</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Entfernt Inhalte, die über mehrere Durchläufe hinweg wiederholt werden (inhaltsadressiert, durchlaufübergreifend)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Archiviert große Blöcke hinter Abrufmarkierungen, die bei Bedarf abgerufen werden</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Entfernt überflüssige Leerzeichen und kürzt Bild-URLs (latenzarme Grundlage)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Intelligente Filterung, Deduplizierung und Kürzung von Tool-Ergebnissen (befehlsorientiert)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Verlustfreies JSON zuerst sowie begrenzte Diagnosekompression für Shell-/Patch-/Such-/Build-Ausgaben (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Verlustfreie tabellarische Komprimierung von JSON-Arrays (~30 %) über einen integrierten <b>GCF</b>-Codec</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Extraktive Bewertung von Sätzen anhand der letzten Benutzeranfrage</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Regelbasierte Komprimierung von Prosa (~65–75 % bei der Ausgabe)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Zusammenfassung und schrittweises Veraltenlassen älterer Durchläufe</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Semantisches Pruning mittels MobileBERT ONNX — codesicher, asynchron</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Heuristisches Token-Pruning mit einer optionalen Small-Model-Stufe (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Experimentelle Kodierung des Kontexts als Bild für gemessene Claude Fable 5 über die direkte Anthropic-Leitung; GPT 5.6-Transformer bleiben bis zum Eingang von Provider-Belegen ausfallsicher deaktiviert. Vier Kompressionsprofile (standardmäßig aggressiv, ausgewogen, codesicher, Durchleitung) (am aggressivsten; Opt-in)</td></tr>
</table>

Codeblöcke, URLs und strukturierte Daten werden **immer bytegenau bewahrt**. **Einklick-Voreinstellungen** kombinieren die Engines:

<table>
  <tr><th align="left">Modus</th><th align="left">Einsparungen</th><th align="left"><img width="2000" height="0" alt=""> Am besten geeignet für</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15 %</td><td align="left">Sichere Standardeinstellung für den Dauerbetrieb</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30 %</td><td align="left">Tägliche Programmierarbeit</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50 %</td><td align="left">Lange, Tool-intensive Sitzungen</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75 %</td><td align="left">Maximale Einsparungen</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90 %</td><td align="left">Shell-/Test-/Build-/git-Ausgaben</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Gestapelt (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95 %</b></td><td align="left">Gemischte Prompts und Tool-Protokolle</td></tr>
</table>

**Praxisbeispiel — Standardmodus:**

> **Vorher (69 Tokens):** _"Der Grund dafür, dass deine React-Komponente wahrscheinlich erneut gerendert wird, ist, dass du bei jedem Renderzyklus vermutlich eine neue Objektreferenz erzeugst. Wenn du ein Inline-Objekt als Prop übergibst, erkennt Reacts flacher Vergleich jedes Mal ein anderes Objekt, wodurch ein erneutes Rendern ausgelöst wird. Ich empfehle, `useMemo` zu verwenden, um das Objekt zu memoizieren."_
>
> **Nachher (19 Tokens):** _"Neue Objektreferenz bei jedem Rendern. Inline-Objekt-Prop = neue Referenz = erneutes Rendern. In `useMemo` einschließen."_
>
> **Dieselbe Antwort. 72 % weniger Tokens. Kein Genauigkeitsverlust.** ✅

**PT-BR-Beispiel — [Troglodita](https://github.com/leninejunior/troglodita)-Modus:**

> **Vorher (42 Token):** _„Das Problem ist, dass die Komponente erneut gerendert wird, weil in jedem Renderzyklus eine neue Objektreferenz erstellt wird. Ich würde empfehlen, `useMemo` zu verwenden.“_
>
> **Nachher (12 Token):** _„Re-Render: neue Referenz in jedem Zyklus (Inline-Objekt neu erstellt). `useMemo` verwenden.“_
>
> **Dieselbe Antwort. ~70 % weniger Token. Technische Präzision intakt.** ✅

<br/>

### Jenseits der Engines — Ausgabestile, der adaptive Regler und Steuerung pro Anfrage

Forme die Antwort, richte sie auf das Kontextfenster des Modells aus oder wähle für jede Anfrage einen Komprimierungsplan.

#### Ausgabestile

| Stil                                     | <img width="2000" height="0" alt=""> Was er bewirkt                                                   |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Prägnante Prosa                          | Entfernt Füllwörter und Absicherungen, ohne technische Details zu verlieren.                          |
| Weniger Code                             | Fordert die kleinste funktionierende Änderung an und verwendet vorhandenen Code erneut.               |
| Pferdeschwanz (fauler Senior-Entwickler) | Prüft, was wiederverwendet oder entfernt werden kann, und fordert eine Fehlerbehebung an der Ursache. |
| Ich habe ADHS (aktionsorientiert)        | Beginnt mit der Aktion, nummeriert die Schritte und endet mit einem konkreten nächsten Schritt.       |
| Prägnantes CJK (文言)                    | Verwendet prägnantes klassisches Chinesisch. Für `zh` verfügbar.                                      |

Jeder Stil hat die Intensitäten `lite`, `full` und `ultra`. Füge einen Stil mit einem Eintrag in der Ausgabestil-Registry hinzu.

#### Adaptives Kontextbudget

| Einstellung | Optionen                                                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Richtlinie  | `reserve-output` (Standard) reserviert Platz für die Antwort und einen Sicherheitsabstand. `percentage` verwendet einen Anteil des Kontextfensters. `absolute` legt ein festes Token-Ziel fest.                                                   |
| Modus       | `floor` kann den ausgewählten Plan hochstufen, damit er in das Kontextfenster passt. `replace-autotrigger` verwendet das Budget für die automatische Hochstufung. `off` behält den automatischen Auslöser auf Basis des Token-Schwellenwerts bei. |

#### Wo die Komprimierung entschieden wird

| Reihenfolge | <img width="2000" height="0" alt=""> Quelle                                            |
| ----------- | -------------------------------------------------------------------------------------- |
| 1           | Erkannter `x-omniroute-compression`-Request-Header                                     |
| 2           | Überschreibung durch die Routing-Kombination                                           |
| 3           | Aktives benanntes Profil                                                               |
| 4           | Adaptives Kontextbudget oder automatischer Auslöser auf Basis des Token-Schwellenwerts |
| 5           | Standard der Komprimierungsansicht                                                     |
| 6           | Deaktiviert, wenn kein Plan zutrifft                                                   |

Der globale Komprimierungsschalter hat Vorrang vor dieser Tabelle. Der `X-OmniRoute-Compression`-Response-Header meldet `<mode>; source=<source>`.

[Komprimierungsleitfaden](docs/compression/COMPRESSION_GUIDE.md) · [RTK-Komprimierung](docs/compression/RTK_COMPRESSION.md) · [Komprimierungs-Engines](docs/compression/COMPRESSION_ENGINES.md)

Der Opt-in-Evaluierungs-Harness (`npm run eval:compression`) vergleicht Antworttreue und Token-Einsparungen anhand eines festen Korpus.

<br/>

<a id="quick-start"></a>

# Schnellstart

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="OmniRoute-Schnellstart in sechs Schritten. Prüfe mit node --version, ob Node.js 22.22.2 oder höher in 22.x bzw. 24.x, 25.x oder 26.x installiert ist. Führe npm install -g omniroute und anschließend omniroute aus. Öffne das Dashboard unter http://localhost:20128, lege ein Passwort fest und verbinde einen Anbieter. Erstelle unter API Keys einen OmniRoute-Schlüssel und speichere ihn, sobald er angezeigt wird. Sende einen POST an /v1/chat/completions mit dem Modell auto. GET /v1/models listet auf, worauf dein Schlüssel zugreifen kann. Führe omniroute configure codex oder omniroute run claude --model auto aus, um dein Coding-Tool zu verbinden.">

<sub>Node.js-Bereich aus <code>engines.node</code> in <a href="package.json">package.json</a>. Ohne Dashboard-Passwort kannst du während der Einrichtung keine Anbieter hinzufügen. Manuelle Einrichtung von Tools: <a href="docs/guides/CLI-INTEGRATIONS.md">CLI-Integrationen</a>.</sub>

**Erste Anfrage**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Prüfen, welche Modelle dein Schlüssel erreichen kann**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Manuelle Tool-Einstellungen**

```txt
Basis-URL: http://localhost:20128/v1
API-Schlüssel:  [der Schlüssel aus Dashboard → API Keys]
Modell:        auto            (leitet zwischen geeigneten Verbindungen weiter — oder wähle Anbieter/Modell)
```

> [!IMPORTANT]
> **Einen Anbieter auswählen.** Wähle einen Anbieter, dessen aktuelle Bedingungen und Kontingent zu deinem Anwendungsfall passen. Kostenlose Tarife können eine Registrierung, Genehmigung oder Zahlungsmethode erfordern. Lies den [Leitfaden zu kostenlosen Tarifen](docs/getting-started/FREE-TIERS-GUIDE.md); die Verfügbarkeit ohne Schlüssel ist nicht garantiert, und Anbieter mit `tos: avoid` sind standardmäßig von `auto` ausgeschlossen.

> [!TIP]
> **Installationswarnungen.** `npm warn ERESOLVE` und Warnungen zu Peer-Abhängigkeiten [sind harmlos](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Installation mit deaktivierten Lifecycle-Hooks.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> Der npm-Consumer-Baum stellt das SQLite-Prebuild, die plattformspezifische wreq-Bindung
> und die optionale ONNX-CPU-Laufzeit bereit. Wenn Sie CLI-Anmeldedaten bereits im
> Systemschlüsselbund speichern, führen Sie `omniroute runtime repair --keytar` aus, um diese
> Bindung explizit vorzubereiten. Siehe [Fehlerbehebung bei der npm-Installation](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web und andere Web-Cookie-Anbieter.** Das npm-Paket enthält Playwright, aber nicht dessen Chromium-Binärdatei. Lesen Sie vor der ersten Anfrage an einen Web-Anbieter den Hinweis zur [Einrichtung von Playwright Chromium](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium).

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Andere Installationsmethoden</b><br/>
      Docker, Quellcode, pnpm, Arch Linux und die Desktop-App.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Einrichtungsanleitung → Installationsmethoden</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker-Anleitung</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Funktioniert etwas nicht?</b><br/>
      <code>omniroute doctor</code> überprüft die Datenbank und den Health-Endpunkt des Servers.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Fehlerbehebung</a></sub>
    </td>
  </tr>
</table>

**Clients, die keine benutzerdefinierten Header senden können**

OmniRoute stellt außerdem tokenisierte Kompatibilitäts-Aliase bereit:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Verwenden Sie diese nur für Clients, die keinen `Authorization: Bearer ...`-Header anhängen können. Die Header-Authentifizierung bleibt der bevorzugte Modus.

<br/>

<br/>

## Weitere Installationsmethoden — Docker, Quellcode, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` folgt der höchsten **veröffentlichten** stabilen SemVer-Version. Es verfolgt nicht den Git-Branch `main`. Für GitOps `:X.Y.Z` festlegen. Siehe [Docker-Release-Kanäle](docs/guides/DOCKER_GUIDE.md#release-channels). Das Image setzt **`OMNIROUTE_MEMORY_MB=1024`** fest. Das reicht für das Dashboard und einen leichten Chat. **Coding-Agenten** (`POST /v1/responses` aus Claude Code, Codex, Grok, …) benötigen einen deutlich größeren V8-Heap, andernfalls tritt beim Prozess bei etwa 12 GiB unter zwei sich überschneidenden langen Kontexten ein `FATAL ERROR` auf. Dimensionieren Sie den Container größer als den Heap (native Puffer befinden sich außerhalb von V8):

| <img width="2000" height="0" alt=""> Arbeitslast | Heap (`-e OMNIROUTE_MEMORY_MB`) | Container (`--memory`) |
| ------------------------------------------------ | ------------------------------- | ---------------------- |
| Dashboard / leichter Chat                        | `1024` (Image-Standardwert)     | ≥2 g                   |
| Ein Coding-Agent                                 | `8192`                          | ≥10 g                  |
| Zwei gleichzeitige lange `/v1/responses`         | `10240`–`12288`                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Vollständige Tabelle: [Docker-Leitfaden — RAM zur Laufzeit](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Docker-Kanal für Vorabversionen:** `diegosouzapw/omniroute:next` und
> `diegosouzapw/omniroute:next-web` folgen dem aktuellen Standard-Branch `release/v*`.
> Diese veränderlichen Tags sind ausschließlich zum Testen unveröffentlichter Fehlerbehebungen
> vorgesehen und werden **nicht für den Produktionseinsatz unterstützt**. Siehe
> [Docker-Release-Kanäle](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Die standardmäßige Installation mit `bun install` und die globale Installation (`bun install -g omniroute`) werden über die Erkennung der Bun-Laufzeitumgebung unterstützt:

- **Integriertes `bun:sqlite`**: OmniRoute verwendet den integrierten Bun-Treiber `bun:sqlite`, wenn es unter Bun ausgeführt wird, und greift unter Node.js auf `better-sqlite3` oder `sql.js` zurück.
- **Automatische Auswahl des Webpack-Bundlers in der Entwicklung**: Die Entwicklung (`bun run dev`) erkennt Bun automatisch und deaktiviert Turbopack zugunsten von Webpack, um Inkompatibilitäten mit nativen V8-Bindings zu vermeiden. Produktions-Builds (`bun run build`) folgen `OMNIROUTE_USE_TURBOPACK` genau wie unter Node: standardmäßig Turbopack, `OMNIROUTE_USE_TURBOPACK=0` zum Erstellen mit Webpack (`Dockerfile.bun` stellt dies als `--build-arg` bereit).
- **Dedizierte Bun-Dockerfile**: Mehrstufige `Dockerfile.bun` für native Bun-Produktionsbereitstellungen (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Mit Bun installieren und ausführen
bun install
bun run dev
```

**🛠️ Aus dem Quellcode**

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
# Nix-Flakes verwenden
nix develop
npm run dev

# Oder devbox verwenden
devbox run npm run dev
```

📖 [Docker-Leitfaden](docs/guides/DOCKER_GUIDE.md) — Compose-Profile, Caddy-HTTPS, Cloudflare-Tunnel.

**🦭 Podman**

```bash
# 1. Das per Bind-Mount eingebundene Datenverzeichnis vorbereiten
mkdir -p data

# 2. Nur Linux + lokales rootless Podman (niemals ein entfernter Podman-Machine-Client):
podman unshare chown 1000:1000 ./data

# 3. Den Laufzeithinweis setzen, das lokale Compose-Image erstellen und starten
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

Unter macOS oder Windows verwendet Podman eine entfernte Podman Machine: Überspringen Sie `podman unshare` und
befolgen Sie die [topologiespezifischen Hinweise zum Datenverzeichnis](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Podman-Leitfaden](contrib/podman/README.md) — Compose-Builds, Podman Machine und
Linux/systemd-Quadlet-Einrichtung.

**Lokale Entwicklung**

Führen Sie `npm ci` und anschließend `npm run setup:dev` im ausgecheckten Quellcode aus. Der Setup-Befehl
bereitet die geprüften Entwicklungswerkzeuge vor, überprüft native Abhängigkeiten, erstellt oder aktualisiert
`.env` und installiert die Husky-Hooks. Starten Sie die App mit `npm run dev`.

Für eine Laufzeit ohne Dashboard verwenden Sie das Docker-`base`-Profil (oben) oder den
[Termux-Leitfaden](docs/guides/TERMUX_GUIDE.md). Die CLI und das Web-Dashboard werden vom
gleichen Prozess über einen Port bereitgestellt, daher gibt es derzeit kein separates CLI-only-Paket.

<br/>

# OmniRoute in Aktion

## Videoanleitungen

Community-Ersteller haben Tausende von Videos über OmniRoute veröffentlicht. Verwenden Sie die Liste, die Ihren Anforderungen entspricht.

### Wenn Sie jemandem beim Einrichten zusehen möchten

Aktuelle Komplettlösungen. Jeder Link wurde am 16.11.2026 mit oEmbed -Endpunkt von YouTube verglichen.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 04.11.2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 23.10.2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 05.11.2026</sub></td>
  </tr>
</table>

| Schöpfer                                                          | Was es abdeckt                                                                         | Veröffentlicht | Ansichten beim Schnappschuss |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------- | ---------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Installieren und konfigurieren Sie OmniRoute mit kostenlosem LLM APIs für Claude -Code | 2026-11-04     |                       55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Verbinden Sie Claude, GPT und Gemini mit OmniRoute                                     | 2026-10-23     |                        1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Führen Sie Hermes Agent über OmniRoute aus (auf Arabisch)                              | 2026-11-05     |                       12,711 |

### Wenn Sie die meistgesehenen Videos möchten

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

|   # | <img width="2000" height="0" alt=""> Ersteller                                   | Plattform      | Veröffentlicht | Bekannte Ansichten |
| --: | -------------------------------------------------------------------------------- | -------------- | -------------- | -----------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18     |          3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05     |          1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21     |          1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26     |            785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02     |            692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06     |            685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29     |            620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09     |            610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22     |            547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18     |            426,596 |

Titel und Bildunterschriften des Erstellers sind ihre eigenen. Manche versprechen mehr als OmniRoute garantiert; Anbieterkontingente und Konditionen entscheiden darüber, was Sie tatsächlich bekommen.

### Wenn Sie die Zahlen wollen

| <img width="2000" height="0" alt=""> Plattform |    Videos | Bekannte Ansichten |
| ---------------------------------------------- | --------: | -----------------: |
| YouTube                                        |     2,241 |         15,777,751 |
| Instagram                                      |       620 |         17,429,503 |
| TikTok                                         |       695 |         11,867,295 |
| **Gesamt**                                     | **3,556** |     **45,074,549** |

Schnappschuss vom 06.12.2026:** 3.556 einzigartige Videos** (YouTube 2.241 · TikTok 695 · Instagram 620),** 45.074.549 bekannte Aufrufe** ,** 2.155 Kanäle und Profile** . Duplikate werden durch kanonisches URL zusammengeführt, wobei die höchste Anzahl beibehalten wird; Videos ohne Aufrufanzahl werden nicht gezählt. Die Abholzeiten variieren je nach Plattform.

### Wenn Sie ein Video gemacht haben

**Habe ein Video über OmniRoute gemacht?** Öffnen Sie ein [Problem](https://github.com/cheaper-inference/OmniRoute/issues/new) oder eine [Diskussion](https://github.com/cheaper-inference/OmniRoute/discussions) über den Link und wir fügen ihn hier hinzu.

<br/>

<br/>

<div align="center">

# Community & Hilfe

> Alles an einem Ort — Folgen Sie dem Betreuer, chatten Sie mit der Community oder eröffnen Sie ein Problem.

| Kanal                                                      | Wo/wie                                                                                                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — folgt dem Betreuer                        | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                                      |
| 🐙**GitHub** Folgen Sie — für Veröffentlichungen und Tipps | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                               |
| 💬 **Discord**                                             | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                                         |
| ✈️ **Telegram**                                            | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                                         |
| 🟢**WhatsApp — 🌍 Global**                                 | [Treten Sie der Gruppe bei](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                                   |
| 🟢**WhatsApp — 🇧🇷 Brasilien**                              | [Keine Gruppe betreten](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                       |
| 🌍** Webseite**                                            | [omniroute.online](https://omniroute.online)                                                                                                   |
| 🌍**🌍StHub OmniRoute Community (kostenlos)**              | [Portal-Sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                                          |
| 📦** Quellcode**                                           | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                                       |
| 🐛** Melden Sie einen Fehler**                             | [Öffnen Sie ein Problem](https://github.com/cheaper-inference/OmniRoute/issues) — hängen Sie `npm run system-info` Ausgabe an                  |
| 🤝** Beitragen**                                           | [CONTRIBUTING.md](CONTRIBUTING.md) · [Verzweigungs- und Release-Modell](docs/ops/BRANCHING_MODEL.md) · Wählen Sie einen `good first issue` aus |
| 💚** Unterstützen Sie das Projekt**                        | [Möglichkeiten zur Unterstützung ↑](#-support-omniroute) · [GitHub -Sponsoren](https://github.com/sponsors/diegosouzapw)                       |

</div>

---

<br/>
<br/>

## Technologie-Stack

Womit OmniRoute erstellt wurde, wie in [`package.json`](package.json) auf `release/v3.8.55` angegeben.

<table>
  <tr><th align="left">Schicht</th><th align="left">Technologie</th></tr>
  <tr><td nowrap><b>Laufzeit</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x ab 22.22.2 und 24.x bis 26.x). Bun 1.4.2 ist ausschließlich für die Ausführung einiger Build-Skripte und einen Best-Effort-Kompatibilitätspfad festgelegt; es ist keine unterstützte Laufzeit</td></tr>
  <tr><td nowrap><b>Sprache</b></td><td>TypeScript 6 für die App und die Streaming-Engine (<code>src/</code> und <code>open-sse/</code>); die <code>omniroute</code>-CLI in <code>bin/</code> ist ES-Modul-JavaScript</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4 mit dem vendorten Keak CI UI Kit (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Datenbank</b></td><td>SQLite mit WAL-Journaling über better-sqlite3 und einer Fallback-Kette für Treiber — 178 Module in <code>src/lib/db/</code>, 269 Migrationen</td></tr>
  <tr><td nowrap><b>Speicher</b></td><td>SQLite-FTS5-Volltextsuche + int8-quantisierte Vektor-Embeddings mit typisiertem Zerfall; optional Qdrant</td></tr>
  <tr><td nowrap><b>Schema</b></td><td>Zod 4 — API-Verträge sowie Validierung der Ein- und Ausgaben von MCP-Tools</td></tr>
  <tr><td nowrap><b>Protokolle</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 Tools) + A2A v0.3 (JSON-RPC 2.0 + SSE) mit A2A-v1.0-Client-Kompatibilität</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + WebSocket-Bridge (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Komprimierung</b></td><td>15 integrierte Engines, darunter RTK, Caveman, LLMLingua-2 (ONNX, standardmäßig TinyBERT), headroom und OmniGlyph</td></tr>
  <tr><td nowrap><b>Authentifizierung &amp; Sicherheit</b></td><td>OAuth 2.0 (PKCE) + JWT + API-Schlüssel + bereichsbezogene MCP-Authentifizierung · optionale Anmeldung über Entra ID, OIDC und TOTP · AES-256-GCM im Ruhezustand · DOMPurify</td></tr>
  <tr><td nowrap><b>Tarnung</b></td><td>wreq-js — JA3-/JA4-TLS-Fingerabdruck-Imitation, Proxy mit 3 Ebenen</td></tr>
  <tr><td nowrap><b>Ausfallsicherheit</b></td><td>Provider-Circuit-Breaker, Verbindungsabkühlung, Modellsperre, exponentielles Backoff, adaptive Zulassung</td></tr>
  <tr><td nowrap><b>Protokollierung</b></td><td>pino — strukturierte JSON-Protokolle mit Anfragekontext</td></tr>
  <tr><td nowrap><b>Tests</b></td><td>Node.js-Test-Runner + Vitest + Playwright — mehr als 9.500 Testdateien unter <code>tests/</code> (Unit-, Integrations-, E2E-, Sicherheits- und Ökosystemtests)</td></tr>
  <tr><td nowrap><b>Plattformen</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — npm-Veröffentlichung über Trusted Publishing (OIDC) und Docker-Hub-Images bei einem Release</td></tr>
  <tr><td nowrap><b>Links</b></td><td><a href="https://omniroute.online">Website</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Dokumentation

Jede Markdown-Datei in [`docs/`](docs/) außerhalb der Übersetzungen ist unten verlinkt, außerdem die Dokumente, die sich an anderer Stelle im Repository befinden (mitwirkender Leitfaden, Änderungsprotokoll, Paket READMEs, die OpenAPI -Datei). Der durchsuchbare Index ist [`docs/README.md`](docs/README.md). Übersetzungen in 66 Sprachen liegen in [`docs/i18n/`](docs/i18n/README.md).

| Wenn du…                                                   | <img width="2000" height="0" alt=""> Zuerst lesen              | Dann stöbern Sie                  |
| ---------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------- |
| sind neu bei OmniRoute                                     | [Dokumentationsindex](docs/README.md)                          | [13 Dokumente](#docs-start)       |
| einen Server bereitstellen oder betreiben                  | [Docker Führer](docs/guides/DOCKER_GUIDE.md)                   | [24 Dokumente](#docs-deploy)      |
| Sie möchten steuern, wie Anfragen weitergeleitet werden    | [Auto-Combo-Engine](docs/routing/AUTO-COMBO.md)                | [20 Dokumente](#docs-routing)     |
| Sie möchten Ausgaben und Quoten verfolgen                  | [Kosten- und Ausgabenverfolgung](docs/guides/COST_TRACKING.md) | [10 Dokumente](#docs-usage)       |
| verbinden einen bestimmten Anbieter                        | [Anbieterreferenz](docs/reference/PROVIDER_REFERENCE.md)       | [33 Dokumente](#docs-providers)   |
| Sie möchten Token speichern oder Kontext hinzufügen        | [Kompressionsanleitung](docs/compression/COMPRESSION_GUIDE.md) | [11 Dokumente](#docs-compression) |
| Verwenden Sie ein Codierungstool oder den Omniroute CLI    | [CLI Integrationen](docs/guides/CLI-INTEGRATIONS.md)           | [17 Dokumente](#docs-cli)         |
| bauen gegen die API                                        | [API Referenz](docs/reference/API_REFERENCE.md)                | [17 Dokumente](#docs-api)         |
| Ich möchte OmniRoute erweitern oder den Verkehr beobachten | [Plugin-Marktplatz](docs/frameworks/PLUGIN_MARKETPLACE.md)     | [16 Dokumente](#docs-extend)      |
| Leiten Sie den Upstream-Verkehr über Proxys weiter         | [Proxy-Leitfaden](docs/ops/PROXY_GUIDE.md)                     | [6 Dokumente](#docs-network)      |
| überprüfen die Sicherheit                                  | [Sicherheitsrichtlinie](SECURITY.md)                           | [17 Dokumente](#docs-security)    |
| Ich möchte den Code verstehen                              | [Architektur](docs/architecture/ARCHITECTURE.md)               | [10 Dokumente](#docs-internals)   |
| möchte einen Beitrag leisten                               | [Mitwirken](CONTRIBUTING.md)                                   | [25 Dokumente](#docs-project)     |
| sind auf der Suche nach Anlagenotizen                      | [Flaggensymbole](docs/assets/flags/README.md)                  | [1 Dokument](#docs-records)       |

<a id="docs-start"></a>

### Wenn Sie neu bei OmniRoute sind

Installieren Sie, verbinden Sie einen ersten Anbieter und lernen Sie das Dashboard kennen. Thema:** Erste Schritte** .

| Dokumentieren                                                               | <img width="2000" height="0" alt=""> Was es antwortet                                            | Datei                                      |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Dokumentationsindex](docs/README.md)                                       | Navigierbarer Index des gesamten Dokumentationssatzes, gruppiert nach Absicht                    | `docs/README.md`                           |
| [Kurzanleitung](docs/getting-started/QUICK-START.md)                        | Installieren Sie, verbinden Sie einen geeigneten Anbieter und richten Sie Ihr IDE auf OmniRoute  | `docs/getting-started/QUICK-START.md`      |
| [Leitfaden für Anbieter](docs/getting-started/PROVIDERS-GUIDE.md)           | Was ein Anbieter ist und wie man AI Modelle mit OmniRoute verbindet                              | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Kostenloser Tier-Leitfaden](docs/getting-started/FREE-TIERS-GUIDE.md)      | Wie der anbieterfreie Zugang funktioniert und wie man ihn verantwortungsvoll kombiniert          | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo-Anleitung](docs/getting-started/AUTO-COMBO-GUIDE.md)            | Einführung für Anfänger, damit OmniRoute das Modell auf Anfrage auswählen kann                   | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web-Cookie-Anbieter](docs/getting-started/WEB-COOKIE-GUIDE.md)             | Verwenden Sie über Ihre bestehende Browsersitzung einen AI Dienst anstelle eines API -Schlüssels | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Leitfaden für Selbstveranstalter](docs/getting-started/SELF_HOST_GUIDE.md) | Fünfminütige selbstgehostete Bereitstellung mit Docker Compose                                   | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Benutzerhandbuch](docs/guides/USER_GUIDE.md)                               | Anbieter, Kombinationen, CLI -Integration und Bereitstellung                                     | `docs/guides/USER_GUIDE.md`                |
| [Setup-Anleitung](docs/guides/SETUP_GUIDE.md)                               | Jede Installationsmethode, CLI Tool-Konfiguration, MCP/A2A Einrichtung und Timeout-Optimierung   | `docs/guides/SETUP_GUIDE.md`               |
| [Features-Galerie](docs/guides/FEATURES.md)                                 | Visuelle Tour durch jeden Dashboard-Abschnitt                                                    | `docs/guides/FEATURES.md`                  |
| [Ebenen](docs/guides/TIERS.md)                                              | Wie Anbieter für das Routing in drei wirtschaftliche Ebenen eingeteilt werden                    | `docs/guides/TIERS.md`                     |
| [Fehlerbehebung](docs/guides/TROUBLESHOOTING.md)                            | Häufige Probleme und deren Behebung, einschließlich Installationswarnungen                       | `docs/guides/TROUBLESHOOTING.md`           |
| [Deinstallationsanleitung](docs/guides/UNINSTALL.md)                        | Saubere Entfernung für jede Installationsmethode                                                 | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Wenn Sie einen Server bereitstellen oder betreiben

Führen Sie OmniRoute auf einem Laptop, VPS, einer Containerplattform oder einem Telefon aus und konfigurieren Sie es. Thema:** Installieren, bereitstellen und konfigurieren** .

| <img width="2000" height="0" alt=""> Dokument                          | Was es antwortet                                                                             | Datei                                     |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker Führer](docs/guides/DOCKER_GUIDE.md)                           | Docker run, Profile erstellen, Caddy HTTPS, Tunnel und Bild-Tags                             | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman-Führer](contrib/podman/README.md)                              | Podman Compose und Quadlet Systemd-Integration, Anmerkungen SELinux                          | `contrib/podman/README.md`                |
| [Headless Linux VPS Paket](contrib/vps/README.md)                      | Führen Sie das veröffentlichte Server-Image auf einem Linux VPS ohne Desktop aus             | `contrib/vps/README.md`                   |
| [Windows Helfer](contrib/windows/README.md)                            | Doppelklicken Sie auf Skripts, um OmniRoute von einem Windows Quell-Checkout aus auszuführen | `contrib/windows/README.md`               |
| [VM Bereitstellung](docs/ops/VM_DEPLOYMENT_GUIDE.md)                   | VM + nginx + Cloudflare Bereitstellung, End-to-End                                           | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io-Bereitstellung](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)           | Bereitstellung auf Fly.io mit dauerhaftem Speicher                                           | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes-Bereitstellung](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)   | Passen Sie Overlays für k3s und k8s sowie ein Helm-Diagramm an                               | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless-Modus](docs/guides/HEADLESS.md)                              | Führen Sie nur den `/v1/*` -Proxy ohne das Dashboard aus                                     | `docs/guides/HEADLESS.md`                 |
| [Electron Desktop-Handbuch](docs/guides/ELECTRON_GUIDE.md)             | Desktop-App für Windows, macOS und Linux                                                     | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron App-Quelle](electron/README.md)                              | Wie der Desktop-Wrapper erstellt und verpackt wird                                           | `electron/README.md`                      |
| [Termux-Leitfaden](docs/guides/TERMUX_GUIDE.md)                        | Führen Sie OmniRoute als Headless-Server auf Android aus                                     | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA Führer](docs/guides/PWA_GUIDE.md)                                 | Installieren Sie das Dashboard als Progressive Web App                                       | `docs/guides/PWA_GUIDE.md`                |
| [Lokal Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)            | OmniRoute in Docker wobei Ollama auf dem Host ausgeführt wird                                | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](docs/guides/DOCKER_MODEL_RUNNER.md)              | Nutzen Sie Docker Model Runner als lokalen Anbieter                                          | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Browser-Anmeldecontainer](docker/vnc-browser/README.md)               | Isolierter Browser für Anbieter, die ein interaktives Web-Login benötigen                    | `docker/vnc-browser/README.md`            |
| [Remote-Modus](docs/guides/REMOTE-MODE.md)                             | Führen Sie einen Remote- OmniRoute von Ihrem Laptop- CLI aus mit bereichsbezogenen Token aus | `docs/guides/REMOTE-MODE.md`              |
| [Tunnelführer](docs/ops/TUNNELS_GUIDE.md)                              | Stellen Sie den lokalen Server über Tunnel öffentlich zur Verfügung                          | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis -Produktionskonfiguration](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Optionales Redis für Caches, Affinitäts- und Multi-Instanz-Setups                            | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Datenbankhandbuch](docs/ops/DATABASE_GUIDE.md)                        | Schema, Migrationen und Datenbankoperationen                                                 | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite -Laufzeit](docs/ops/SQLITE_RUNTIME.md)                         | Wie der SQLite -Treiber beim Start aufgelöst wird                                            | `docs/ops/SQLITE_RUNTIME.md`              |
| [Umgebungsvariablen](docs/reference/ENVIRONMENT.md)                    | Jede `.env` Variable und ihre Standardeinstellung                                            | `docs/reference/ENVIRONMENT.md`           |
| [Feature-Flags](docs/reference/FEATURE_FLAGS.md)                       | Laufzeitschalter und wie man sie ändert                                                      | `docs/reference/FEATURE_FLAGS.md`         |
| [Managementauthentifizierung](docs/guides/MANAGEMENT-AUTH.md)          | Die vier Anmeldeinformationsfamilien, die Verwaltungsrouten autorisieren können              | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n-Leitfaden](docs/guides/I18N.md)                                  | 67-Sprachen-Unterstützung, Übersetzungsworkflow und RTL                                      | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Wenn Sie steuern möchten, wie Anfragen weitergeleitet werden

Combos, Strategien, Fallbacks und die drei Resilienzmechanismen. Thema:** Routing, Combos und Resilienz** .

| <img width="2000" height="0" alt=""> Dokument                                       | Was es antwortet                                                                                  | Datei                                           |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Auto-Combo-Engine](docs/routing/AUTO-COMBO.md)                                     | Bewertungsfaktoren, Strategien, Moduspakete und Selbstheilung                                     | `docs/routing/AUTO-COMBO.md`                    |
| [Abonnement-First-Routing](docs/routing/SUBSCRIPTION_LADDER.md)                     | Bevorzugen Sie im Tarif enthaltene Verbindungen gegenüber kostenpflichtigen                       | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                | Lehnen Sie jedes Ziel ab, das nicht nachweislich frei ist                                         | `docs/routing/STRICT_ZERO_COST.md`              |
| [Kontingent-Sharing-Engine](docs/routing/QUOTA_SHARE.md)                            | Teilen Sie das zeitbasierte Kontingent eines gemeinsam genutzten Kontos auf mehrere Schlüssel auf | `docs/routing/QUOTA_SHARE.md`                   |
| [API-Schlüssel-Verbindungspräferenz](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | Leiten Sie jedes Projekt mit Fallback an sein eigenes primäres Konto weiter                       | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Modellbelichtungs- allow/deny Liste](docs/routing/MODEL_EXPOSURE_LIST.md)          | Überlegen Sie, welche Modelle `/v1/models` bewirbt                                                | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Modellintelligenz](docs/routing/MODEL_INTELLIGENCE.md)                             | Crowdsourcing-Signal in ELO -Qualität, das vom Routing verwendet wird                             | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Argumentationsrouting](docs/routing/REASONING_ROUTING.md)                          | Regeln, die sich an Argumentationsbedürfnissen orientieren                                        | `docs/routing/REASONING_ROUTING.md`             |
| [Argumentationswiederholung](docs/routing/REASONING_REPLAY.md)                      | Geben Sie Argumentationsinhalte den Anbietern wieder, die sie in Folgerunden benötigen            | `docs/routing/REASONING_REPLAY.md`              |
| [Deterministisches Routing](docs/routing/DETERMINISTIC_ROUTING.md)                  | Deterministische Strategien für den selbstgehosteten Eintrag                                      | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Selbstgehosteter OpenAI Eintrag](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)         | Leiten Sie `/v1/chat/completions` an Ihre eigenen OpenAI-kompatiblen Server weiter                | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Gültige leere Runden](docs/routing/EMPTY_TURNS.md)                                 | So bleiben Assistentenumdrehungen ohne sichtbaren Text erhalten                                   | `docs/routing/EMPTY_TURNS.md`                   |
| [Chaos-Modus](docs/guides/CHAOS-MODE.md)                                            | Senden Sie eine Aufgabe gleichzeitig an mehrere Anbieter                                          | `docs/guides/CHAOS-MODE.md`                     |
| [Denkendes Budget](docs/guides/THINKING_BUDGET.md)                                  | Überschreiben Sie die Denk- und Argumentationsparameter der Kunden auf dem Weg zu den Anbietern   | `docs/guides/THINKING_BUDGET.md`                |
| [Resilienz-Leitfaden](docs/architecture/RESILIENCE_GUIDE.md)                        | Leistungsschalter, Verbindungsabkühlung und Modellsperre                                          | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Adaptives Routing](docs/architecture/ADAPTIVE_ROUTING.md)                          | Weiterleitung von Ereignissen, Qualitätsfeedback und Erklärbarkeit                                | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Einlassspuren](docs/architecture/admission-lanes.md)                               | Die zweispurigen Systeme, welche Tore jeweils und wo sie melden                                   | `docs/architecture/admission-lanes.md`          |
| [Routing-Richtlinie](docs/OMNIROUTE_ROUTING_POLICY.md)                              | Reihenfolge, in der Zuweisungs-, Integritäts-, Kontingent- und Latenzregeln gelten                | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Anbieter-Failover](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                            | Wie Fehler vor Wiederholungsentscheidungen klassifiziert werden                                   | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Zuteilungsübergabe](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                          | Zuteilung versus Anbieterquote                                                                    | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Wenn Sie Ausgaben und Quoten verfolgen möchten

Kostenschätzung, Quotenverfolgung, Teambudgets und Free-Tier-Daten. Thema:** Nutzung, Quote und Kosten** .

| <img width="2000" height="0" alt=""> Dokument                                       | Was es antwortet                                                                   | Datei                                      |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| [Kosten- und Ausgabenverfolgung](docs/guides/COST_TRACKING.md)                      | Wie die Anfragekosten geschätzt, erfasst und gemeldet werden                       | `docs/guides/COST_TRACKING.md`             |
| [Nutzung, Kontingent und Ausgaben](docs/guides/USAGE_QUOTA_GUIDE.md)                | Nutzungsanalysen, Kontingentkarten und Limits pro Schlüssel                        | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Teamkostenstellen](docs/guides/TEAM_COST_CENTERS.md)                               | Gruppieren Sie Schlüssel unter einem Abrechnungseigentümer mit gemeinsamen Budgets | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Schlüsselvorlagen](docs/guides/KEY-TEMPLATES.md)                                   | Wiederverwendbare, geheimnisfreie Snapshots der API -Schlüsseleinstellungen        | `docs/guides/KEY-TEMPLATES.md`             |
| [Zwischengespeicherte Eingabeberichte](docs/ops/CACHED_INPUT_REPORTING.md)          | Wie Cache-Lese-Tokens in der Analyse angezeigt werden                              | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Quotentelemetrie](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                               | Anbieterquoten-Telemetrie versus Abrechnung                                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Kostenlose Kontingente und kostenloses Token-Budget](docs/reference/FREE_TIERS.md) | 33 Pools mit veröffentlichtem Kontingent und 343 Katalogzeilen mit freiem Zugriff  | `docs/reference/FREE_TIERS.md`             |
| [Kostenlose Anbieter-Rankings](docs/guides/FREE_PROVIDER_RANKINGS.md)               | Arena- ELO Rankings und reale Traffic-Zuverlässigkeit für kostenlose Anbieter      | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Überwachung und Beobachtbarkeit](docs/ops/MONITORING_GUIDE.md)                     | Gesundheitsendpunkte, Metriken und Protokolle                                      | `docs/ops/MONITORING_GUIDE.md`             |
| [Überwachung und Kostennavigation](docs/architecture/MONITORING_SECTIONS.md)        | Aufbau der Monitoring- und Kostenseiten                                            | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Wenn Sie einen bestimmten Anbieter verbinden

Anbieterkatalog plus Leitfäden für Anbieter mit speziellem Setup. Thema:** Anbieter** .

| <img width="2000" height="0" alt=""> Dokument                                     | Was es antwortet                                                                     | Datei                                              |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [Anbieterreferenz](docs/reference/PROVIDER_REFERENCE.md)                          | Generierter Katalog aller registrierten Anbieter                                     | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Anbieter entfernt](docs/reference/REMOVED_PROVIDERS.md)                          | Anbieter wurden auf Wunsch ihres Betreibers entfernt                                 | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Anbieter-Plugin-Manifest](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)            | Manifest der JSON-sicheren Anbieterfähigkeit                                         | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude -Code (OAuth)](docs/providers/CLAUDE_CODE.md)                             | Bedienen Sie Claude Modelle über ein Claude -Code-Konto                              | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude -Code-Setup-Token](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)             | Verbinden Sie sich mit einem `claude setup-token` -Token                             | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                        | Anfragen im OpenAI-Format über eine authentifizierte claude.ai-Sitzung               | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                              | Bridge Codex Responses führt über ChatGPT Web                                        | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web-persistentes CDP Profil](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)  | Ein dauerhaftes Chrome- DevTools -Profil wiederverwenden                             | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Server-Anbieter](docs/guides/CODEX-APP-SERVER-PROVIDER.md)             | Die beiden Möglichkeiten, OpenAI Codex bis OmniRoute zu verwenden                    | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                | Experimenteller Copilot Anbieter und seine Richtlinienvorbehalte                     | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                           | Anfragen im OpenAI-Format über Microsoft 365 Copilot                                 | `docs/providers/COPILOT-M365.md`                   |
| [Cursor API Taste und CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)              | Setzen Sie Cursor ohne eine IDE Sitzung hinter OmniRoute                             | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor in Docker](docs/providers/CURSOR-DOCKER.md)                               | Cursor -Provider-Setup, wenn OmniRoute in einem Container ausgeführt wird            | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor Bildgenerierung](docs/providers/CURSOR_IMAGE.md)                          | Cursor Planbilder auf `/v1/images/generations`                                       | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed in Docker](docs/providers/ZED-DOCKER.md)                                     | Zed -Kontoimport, wenn OmniRoute in einem Container ausgeführt wird                  | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravity Onboarding](docs/guides/ANTIGRAVITY-ONBOARDING.md)                   | Verbinden Sie Google One AI (Antigravity)-Konten                                     | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiro Setup](docs/guides/KIRO_SETUP.md)                                           | Fügen Sie Kiro Konten (AWS-gehosteter Codierungsassistent) hinzu                     | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                      | Richten Sie das AgentRouter Anthropic-kompatible Relais ein                          | `docs/providers/AGENTROUTER.md`                    |
| [Alibaba und Qwen Familien](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)     | Wie die Anbieterfamilien Alibaba und Qwen aufgeteilt sind                            | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                | Route durch die Azure-, LMSYS und Perplexity-Endpunkte von ChatPlayground            | `docs/providers/CHATPLAYGROUND.md`                 |
| [Dämonenroute](docs/providers/DEMON_ROUTE.md)                                     | Extern gehostetes OpenAI-kompatibles Gateway                                         | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax -Code](docs/providers/MINIMAX_CODE.md)                                   | Leiten Sie den Chat über das verwaltete MiniMax Abonnement-Gateway weiter            | `docs/providers/MINIMAX_CODE.md`                   |
| [Replikat und Großhirn](docs/providers/REPLICATE-CEREBRIUM.md)                    | Chat-Anbieter aus dem Free-LLM-Verzeichnis hinzugefügt                               | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok OAuth Medien erstellen](docs/providers/grok-cli-media.md)                   | Bilder, Videos und Sprache über eine Grok -Build-Verbindung                          | `docs/providers/grok-cli-media.md`                 |
| [Grok Bildgenerierung](docs/guides/GROK_IMAGES.md)                                | Grok Bilder auf `/v1/images/generations`                                             | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode Bildeingabe](docs/ops/ZCODE_IMAGES.md)                                     | Native Bildblöcke für den ZCode Executor                                             | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Brücke](docs/DEVIN_CLAUDE_BRIDGE.md)                                | Führen Sie die echte Claude Code-Laufzeit über Anthropic -Endpunkt von OmniRoute aus | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal native APIs](docs/integrations/FAL_NATIVE.md)                                | Opt-in für multimodales Modell APIs                                                  | `docs/integrations/FAL_NATIVE.md`                  |
| [Benutzerdefinierte JSON API -Knoten](docs/guides/CUSTOM_JSON_API.md)             | Verbinden Sie JSON Endpunkte, die das OpenAI -Format nicht sprechen                  | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importieren Sie Anbieter aus CSV oder JSON](docs/providers/CSV-IMPORT.md)        | Erstellen Sie viele API-Schlüsselverbindungen aus einer Datei                        | `docs/providers/CSV-IMPORT.md`                     |
| [Browser Session Sync-Erweiterung](docs/guides/SESSION-SYNC-EXTENSION.md)         | Halten Sie Web-Provider-Sitzungen synchron                                           | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Quelle der Sitzungssynchronisierungserweiterung](contrib/session-sync/README.md) | Chrome-Erweiterung und Loopback-Bridge, die Sitzungscookies synchronisieren          | `contrib/session-sync/README.md`                   |
| [Validieren Sie ein benutzerdefiniertes Modell](docs/guides/MODEL-VALIDATION.md)  | `omniroute models test-add` bevor Sie ein Modell hinzufügen                          | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Wenn Sie Token speichern oder Kontext hinzufügen möchten

Prompt-Komprimierungs-Engines, Kontextquellen und persistenter Speicher. Thema:** Komprimierung, Kontext und Erinnerung** .

| <img width="2000" height="0" alt=""> Dokument                                | Was es antwortet                                                           | Datei                                            |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------ |
| [Kompressionsanleitung](docs/compression/COMPRESSION_GUIDE.md)               | Modi, Trigger und die proaktive Komprimierungspipeline                     | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Kompressionsmotoren](docs/compression/COMPRESSION_ENGINES.md)               | Motorverträge, gestapelte Rohrleitungen und dashboard/API/MCP Oberflächen  | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK -Komprimierung](docs/compression/RTK_COMPRESSION.md)                    | Befehlsausgabekomprimierung, Filter und Wiederherstellung der Rohausgabe   | `docs/compression/RTK_COMPRESSION.md`            |
| [Komprimierungsregelformat](docs/compression/COMPRESSION_RULES_FORMAT.md)    | JSON -Regelpaketschemata für Caveman und RTK                               | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Komprimierungssprachpakete](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Spracherkennung und Erstellung von Caveman-Regelpaketen                    | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Komprimierung erweitern](docs/compression/EXTENDING_COMPRESSION.md)         | Fügen Sie der Pipeline Ihre eigene Engine oder Ihren eigenen Schritt hinzu | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Delegierte Kontextbearbeitung](docs/compression/CONTEXT_EDITING.md)         | Nur-Claude-Kontextverwaltung an Anthropic delegiert                        | `docs/compression/CONTEXT_EDITING.md`            |
| [Erinnerung](docs/frameworks/MEMORY.md)                                      | Persistentes Konversationsgedächtnis mit FTS5 und Vektoren                 | `docs/frameworks/MEMORY.md`                      |
| [Lokaler Corpus-Kontext](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)            | Stellen Sie ein genehmigtes Verzeichnis von Textdateien als Kontext bereit | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion Kontext](docs/frameworks/NOTION_CONTEXT.md)                          | Verwenden Sie einen Notion Arbeitsbereich als Kontextquelle                | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian Kontext](docs/frameworks/OBSIDIAN_CONTEXT.md)                      | Verwenden Sie einen Obsidian Tresor als Kontextquelle                      | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Wenn Sie ein Codierungstool oder den Omniroute CLI verwenden

Konfigurieren Sie Codierungs- CLIs und Editoren und verwenden Sie den Befehl `omniroute`. Thema:**CLI Tools und Codierungsagenten** .

| <img width="2000" height="0" alt=""> Dokument                              | Was es antwortet                                                             | Datei                                         |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------- |
| [CLI Integrationen](docs/guides/CLI-INTEGRATIONS.md)                       | `setup-*`, `configure` und `run` für jedes unterstützte Tool                 | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI Tools-Referenz](docs/reference/CLI-TOOLS.md)                          | Hinweise zur Einrichtung pro Tool für die Codierung CLIs und Editoren        | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code-Konfiguration](docs/guides/CLAUDE-CODE-CONFIGURATION.md)      | Zeigen Sie Claude Code auf einen lokalen oder entfernten OmniRoute           | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI -Konfiguration](docs/guides/CODEX-CLI-CONFIGURATION.md)         | Verwenden Sie Codex CLI mit OmniRoute als Backend                            | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode Integration](docs/frameworks/OPENCODE.md)                        | Wie OpenCode OmniRoute-Katalog liest                                         | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2-Plugin](docs/guides/OPENCODE-V2-PLUGIN.md)                    | Installieren und konfigurieren Sie `@omniroute/opencode-plugin-v2`           | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 -Paket](@omniroute/opencode-plugin-v2/README.md)       | Paket README für das OpenCode v2-Plugin                                      | `@omniroute/opencode-plugin-v2/README.md`     |
| [Opencode-Plugin-Paket](@omniroute/opencode-plugin/README.md)              | Paket README für das OpenCode v1-Plugin                                      | `@omniroute/opencode-plugin/README.md`        |
| [Opencode-Provider-Paket](@omniroute/opencode-provider/README.md)          | Legacy-Konfigurationsgenerator für OpenCode                                  | `@omniroute/opencode-provider/README.md`      |
| [OpenCode -Sitzungsidentität](docs/reference/OPENCODE-SESSION-IDENTITY.md) | Wie OpenCode -Konversations-IDs über Runden hinweg gespeichert werden        | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)        | OmniRoute Modelle im nativen Copilot Chat-Picker von VS Code                 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](docs/guides/CLI-COMPANION.md)                              | Nur kopierbarer Dashboard-Begleiter für den CLI                              | `docs/guides/CLI-COMPANION.md`                |
| [CLI -Modellkatalog](docs/guides/CLI-MANUAL-MODELS.md)                     | Lesen Sie den Katalog und verwalten Sie manuelle Modellmetadaten aus dem CLI | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI -Startverträge](docs/guides/CLI-LAUNCH-CONTRACTS.md)                  | Gemeinsames Manifest für CLI -IDs, Start und Konfiguration                   | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI -Rauchtests](docs/guides/CLI-SMOKE-TESTS.md)                          | Isolierter Kabelbaum für installierte Codierung CLIs                         | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [Vorschau CLI -Konfiguration](docs/security/CLI-CONFIGURATION.md)          | Wie Konfigurationsvorschauen und -schreibvorgänge autorisiert werden         | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI Maschinen-ID-Token](docs/security/CLI_TOKEN.md)                       | So authentifizieren sich CLI -Befehle beim lokalen Management- API           | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Wenn Sie gegen die API bauen

HTTP API, OpenAPI, MCP, A2A, ACP und Cloud-Agenten. Thema:**APIs und Agent-Protokolle** .

| <img width="2000" height="0" alt=""> Dokument                               | Was es antwortet                                                                    | Datei                                      |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------ |
| [API Referenz](docs/reference/API_REFERENCE.md)                             | Öffentliche `/v1` Oberfläche und die am häufigsten verwendeten Verwaltungsendpunkte | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI Spez](docs/openapi.yaml)                                           | Maschinenlesbare OpenAPI 3.1-Spezifikation                                          | `docs/openapi.yaml`                        |
| [OpenAI Kompatibilität](docs/reference/OPENAI_COMPATIBILITY.md)             | Der OpenAI-förmige Client API bei `/v1`                                             | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Einbettungs-Runbook](docs/reference/EMBEDDINGS.md)                         | Betreiberhinweise für `POST /v1/embeddings`                                         | `docs/reference/EMBEDDINGS.md`             |
| [Beispiele für Schnellstart-Code](examples/quickstart/README.md)            | Python-, Node.js, PHP und cURL -Skripte kopieren und einfügen                       | `examples/quickstart/README.md`            |
| [Relay-Backend-Strategie](docs/reference/RELAY_BACKEND_STRATEGY.md)         | Die drei Relaismodi für `/api/v1/relay/chat/completions`                            | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Fehlerbehebung bei Relais](docs/reference/RELAY_TROUBLESHOOTING.md)        | Vercel, Deno- und Cloudflare -Relay-Probleme                                        | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Serverhandbuch](docs/frameworks/MCP-SERVER.md)                         | Installation, Transporte und die 110-Werkzeug-Referenz                              | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Server README](open-sse/mcp-server/README.md)                          | 110 MCP Tools, IDE Konfigurationen, Python/TS/Go Clients                            | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                       | Document-to-Markdown MCP Serverintegration                                          | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Integrationsindex](docs/integrations/README.md)                            | Externe Dienste und Tools, die in OmniRoute integriert sind                         | `docs/integrations/README.md`              |
| [A2A Serverhandbuch](docs/frameworks/A2A-SERVER.md)                         | Agentenkarte, Aufgaben, Fähigkeiten und Streaming                                   | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](src/lib/a2a/README.md)                                  | JSON-RPC 2.0-Protokoll, Fähigkeiten und Aufgabenverwaltung                          | `src/lib/a2a/README.md`                    |
| [Leitfaden zu Agentenprotokollen](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Wann sollten A2A, ACP oder Cloud-Agenten verwendet werden?                          | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                               | Agent Client Protocol-Registrierung und CLI Startprogramme                          | `docs/frameworks/ACP.md`                   |
| [Cloud-Agenten](docs/frameworks/CLOUD_AGENT.md)                             | Orchestrieren Sie Codex Cloud, Cursor, Devin und Jules                              | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                               | Leiten Sie IDE Agent HTTPS -Verkehr über OmniRoute um                               | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Wenn Sie OmniRoute erweitern oder den Verkehr beobachten möchten

Plugins, Fähigkeiten, eingebettete Dienste, Webhooks, Exporte und Studios. Thema:** Erweitern und beobachten** .

| <img width="2000" height="0" alt=""> Dokument                           | Was es antwortet                                                      | Datei                                    |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------- |
| [Plugin-Marktplatz](docs/frameworks/PLUGIN_MARKETPLACE.md)              | Eigenständige Server-Plugins und deren Installation                   | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI Plugin-System](docs/frameworks/PLUGINS.md)                         | Erweitern Sie das `omniroute` CLI mit `omniroute-cmd-*` -Plugins      | `docs/frameworks/PLUGINS.md`             |
| [Plugin SDK](docs/frameworks/PLUGIN_SDK.md)                             | Plugin- API -Referenz                                                 | `docs/frameworks/PLUGIN_SDK.md`          |
| [Beispiel für ein Langfuse-Plugin](examples/plugins/langfuse/README.md) | Geben Sie Langfuse-Ablaufverfolgungen für jeden Routing-Abschluss aus | `examples/plugins/langfuse/README.md`    |
| [Kompetenzrahmen](docs/frameworks/SKILLS.md)                            | Wiederverwendbare Funktionen für Modelle und Operatoren               | `docs/frameworks/SKILLS.md`              |
| [Katalog der Agentenfähigkeiten](docs/frameworks/AGENT-SKILLS.md)       | SKILL.md Dateien, die Agenten die Verwendung OmniRoute beibringen     | `docs/frameworks/AGENT-SKILLS.md`        |
| [Eingebettete Dienste](docs/frameworks/EMBEDDED-SERVICES.md)            | Sidecar-Tools, die OmniRoute installiert und überwacht                | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Router-Backends](docs/architecture/ROUTER_BACKENDS.md)                 | Vertrag für native, Bifrost, CLIProxy und andere Backends             | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                 | HTTP Webhooks zu Plattformereignissen                                 | `docs/frameworks/WEBHOOKS.md`            |
| [Protokollexport](docs/frameworks/LOG-EXPORT.md)                        | Kontinuierlicher Export von Anrufprotokollen in Analysespeicher       | `docs/frameworks/LOG-EXPORT.md`          |
| [Bewertungen](docs/frameworks/EVALS.md)                                 | Benchmark-Routing und Modellqualität                                  | `docs/frameworks/EVALS.md`               |
| [Verkehrsinspektor](docs/frameworks/TRAFFIC_INSPECTOR.md)               | LLM-fähiger HTTPS Verkehrsdebugger                                    | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Spielplatzstudio](docs/frameworks/PLAYGROUND_STUDIO.md)                | Der Dashboard-Spielplatz                                              | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Suchtools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)              | Anbieter für Websuche und -abruf in einem Studio                      | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | Opt-in-signiertes Overlay für kostenlosen Modellkatalog               | `docs/frameworks/RADAR.md`               |
| [Gamifizierung](docs/frameworks/GAMIFICATION.md)                        | Lokale XP, Streaks und Bestenlisten                                   | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Wenn Sie Upstream-Verkehr über Proxys weiterleiten

Ausgehende Proxys, Proxy-Pools und Ausgangskontrollen. Thema:** Proxys und Netzwerk** .

| <img width="2000" height="0" alt=""> Dokument                        | Was es antwortet                                                  | Datei                                |
| -------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------ |
| [Proxy-Leitfaden](docs/ops/PROXY_GUIDE.md)                           | HTTP, HTTPS und SOCKS5 Proxys für Upstream-Verkehr                | `docs/ops/PROXY_GUIDE.md`            |
| [Benannter Massen-Proxy-Import](docs/ops/PROXY_BULK_IMPORT.md)       | Fügen Sie viele benannte Proxys gleichzeitig ein                  | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Proxy-Nutzdatenverkehr](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)          | Pro-Proxy-Upload- und Download-Nutzlastzähler                     | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Lokale Proxy-Core-Konfiguration](docs/routing/PROXY_CORE_CONFIG.md) | Generieren Sie eine lokale Kernkonfiguration aus einem Abonnement | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Kostenlose Proxys API](docs/reference/FREE_PROXIES_API.md)          | Der kuratierte kostenlose Proxy-Pool und sein API                 | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IP -Familienrichtlinie](docs/security/EGRESS_POLICY.md)      | IPv4 oder IPv6 pro Proxy erzwingen                                | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Wenn Sie die Sicherheit überprüfen

Authentifizierung, Leitplanken, Härtung und Lieferkette. Thema:** Sicherheit und Compliance** .

| <img width="2000" height="0" alt=""> Dokument                                | Was es antwortet                                                     | Datei                                     |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------- |
| [Sicherheitsrichtlinie](SECURITY.md)                                         | Schwachstellenberichte und unterstützte Versionen                    | `SECURITY.md`                             |
| [Leitplanken](docs/security/GUARDRAILS.md)                                   | PII, Prompt-Injection und Modalitätsleitplanken                      | `docs/security/GUARDRAILS.md`             |
| [Inferenzauthentifizierungshaltung](docs/security/INFERENCE_AUTH_POSTURE.md) | Wie `/v1/models` und Inferenzendpunkte gesteuert werden              | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Autorisierungsleitfaden](docs/architecture/AUTHZ_GUIDE.md)                  | Routenbewusste, ausfallsichere Autorisierungspipeline                | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Routenwächterstufen](docs/security/ROUTE_GUARD_TIERS.md)                    | Die drei Schutzebenen für Verwaltungsrouten                          | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](docs/security/ENTRA_SSO.md)                                   | Microsoft Entra ID -Tokens für den Client API                        | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                | Welche Browser-Ursprünge dürfen Antworten lesen?                     | `docs/security/CORS.md`                   |
| [Compliance und Audit](docs/security/COMPLIANCE.md)                          | Prüfaufzeichnungen für Verwaltungs- und Anbieteraktionen             | `docs/security/COMPLIANCE.md`             |
| [Stealth-Guide](docs/security/STEALTH_GUIDE.md)                              | Handhabung von TLS und Header-Fingerabdrücken                        | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY entschlüsseln](docs/security/MITM-TPROXY-DECRYPT.md)            | Transparente Erfassung für CLIs, die Proxy-Einstellungen ignoriert   | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Verbotserkennung](docs/security/BAN_DETECTION.md)                           | Erkennen Sie Kontosperrungen aufgrund von Upstream-Fehlern           | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                          | Der schlüsselwortbasierte Inhaltsfilter auf dem Agentrouter-Upstream | `docs/security/AGENTROUTER_WAF.md`        |
| [Fehlerbereinigung](docs/security/ERROR_SANITIZATION.md)                     | Halten Sie Stack-Traces aus den Antworten fern                       | `docs/security/ERROR_SANITIZATION.md`     |
| [Öffentliche Berechtigungsnachweise](docs/security/PUBLIC_CREDS.md)          | Wie öffentliche Upstream- OAuth Werte eingebettet werden             | `docs/security/PUBLIC_CREDS.md`           |
| [Lieferkette](docs/security/SUPPLY_CHAIN.md)                                 | Provenienz- und Integritätstore für NPM und Docker                   | `docs/security/SUPPLY_CHAIN.md`           |
| [Ergebnisse von Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)            | Betreuerbescheinigung für Erkenntnisse aus der Lieferkette           | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS Sicherheitsbasislinie](docs/security/LTS_SECURITY_BASELINE.md)          | Sicherheitsvorbereitung für die LTS Linie v3.9.x                     | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Wenn Sie den Code verstehen möchten

Wie das System aufgebaut ist und wie man es verändert. Thema:** Architektur und Innenleben** .

| <img width="2000" height="0" alt=""> Dokument                              | Was es antwortet                                                     | Datei                                               |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------- |
| [Architektur](docs/architecture/ARCHITECTURE.md)                           | Systemarchitektur, Datenfluss und Interna                            | `docs/architecture/ARCHITECTURE.md`                 |
| [Codebase-Dokumentation](docs/architecture/CODEBASE_DOCUMENTATION.md)      | Exemplarische Vorgehensweise dessen, was im Repository vorhanden ist | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Repository-Karte](docs/architecture/REPOSITORY_MAP.md)                    | Wo jeder Teil des Codes lebt                                         | `docs/architecture/REPOSITORY_MAP.md`               |
| [Open-SSe-Architektur](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)           | Der Arbeitsbereich der Streaming-Engine                              | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Änderungsszenarien](docs/architecture/MODIFICATION_SCENARIOS.md)          | Schritt-für-Schritt-Rezepte für häufige Änderungen                   | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Designsystem](docs/architecture/DESIGN_SYSTEM.md)                         | Visuelle Identität und das verkaufte UI Kit                          | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Persistenzgrenze ADR](docs/architecture/persistence-backend-boundary.md)  | Steckbare Persistenz hinter `src/lib/db/`                            | `docs/architecture/persistence-backend-boundary.md` |
| [Cluster-Entscheidungen](docs/architecture/cluster-decisions.md)           | Vorschlag für optionale Beiwagenprofile                              | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs. Alternativen](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | Funktionsvergleich mit anderen Open-Source-Routern                   | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramme](docs/diagrams/README.md)                                       | Mermaid-Quellen und exportierte SVGs                                 | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Wenn Sie einen Beitrag leisten möchten

Wie Arbeit in das Projekt gelangt und wie Releases gekürzt werden. Thema:** Mitwirken, Qualität und Veröffentlichungen** .

| <img width="2000" height="0" alt=""> Dokument                              | Was es antwortet                                                 | Datei                                            |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| [Mitwirken](CONTRIBUTING.md)                                               | Entwicklungsaufbau und Richtlinien                               | `CONTRIBUTING.md`                                |
| [Verhaltenskodex](CODE_OF_CONDUCT.md)                                      | Mitwirkender-Vereinbarung                                        | `CODE_OF_CONDUCT.md`                             |
| [Änderungsprotokoll](CHANGELOG.md)                                         | Veröffentlichungsverlauf pro Version                             | `CHANGELOG.md`                                   |
| [Roadmap](ROADMAP.md)                                                      | Geplante Meilensteine bis v3.9.0 LTS und darüber hinaus          | `ROADMAP.md`                                     |
| [Entwicklerumgebung](docs/DEVELOPER-ENVIRONMENT.md)                        | Lokales `.env` Verhalten und Geheimnisse während der Entwicklung | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Beitrag Goldener Weg](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)               | Die kleinste zuverlässige Entwicklungsschleife für einen PR      | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Verzweigungs- und Release-Modell](docs/ops/BRANCHING_MODEL.md)            | Wo PRs Ziel und was `main` und Tags bedeuten                     | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree-Isolation](docs/ops/WORKTREE_ISOLATION.md)                       | Ein Arbeitsbaum und eine Verzweigung pro Aufgabe                 | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Harte Regeln](docs/ops/HARD_RULES_DETAIL.md)                              | Vollständiger Text und Begründung der harten Regeln des Projekts | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Abzweigschutz für Hauptleitung](docs/ops/BRANCH_PROTECTION_MAIN.md)       | Erforderliche Schutzeinstellungen                                | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni-Warteschlange](docs/ops/OMNI_QUEUE.md)                               | Die eigene Zusammenführungswarteschlange des Projekts            | `docs/ops/OMNI_QUEUE.md`                         |
| [Zug-Runbook zusammenführen](docs/ops/MERGE_TRAIN.md)                      | Merge-Warteschlange und manuelles Merge-Train-Verfahren          | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay-Integrationswarteschlange](docs/ops/RELAY_INTEGRATION_QUEUE.md)     | Opt-in-Warteschlangenregel für vorgefertigte Integrationen       | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Qualitätstore](docs/architecture/QUALITY_GATES.md)                        | Jedes CI -Qualitätstor                                           | `docs/architecture/QUALITY_GATES.md`             |
| [Quality-Gate-Playbook](docs/ops/QUALITY_GATE_PLAYBOOK.md)                 | Bewertungs- und Replikationsleitfaden für das Gate-System        | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Qualitätsnachweisvertrag](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Versioniertes Format des Freigabe-Abnahme-Berichts               | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Deckungsplan](docs/ops/COVERAGE_PLAN.md)                                  | Testabdeckungsstrategie                                          | `docs/ops/COVERAGE_PLAN.md`                      |
| [Warnungen erstellen](docs/ops/BUILD_WARNINGS.md)                          | Erwartete Build-Warnungen und Bun -Fehlerbehebung                | `docs/ops/BUILD_WARNINGS.md`                     |
| [Release-Checkliste](docs/ops/RELEASE_CHECKLIST.md)                        | Validierungsschritte vor der Veröffentlichung                    | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Grün](docs/ops/RELEASE_GREEN.md)                                  | Halten Sie die Warteschlange und den Freigabezweig grün          | `docs/ops/RELEASE_GREEN.md`                      |
| [Release-Strategie](docs/ops/RELEASE_STRATEGY.md)                          | LTS -Schiene, Kanäle und Etiketten                               | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                             | Die Entscheidungscheckliste des Betreuers am Ende von v3.8.59    | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Leistungsbasislinie](docs/ops/PERF_BASELINE.md)                           | Reproduzierbare Leistungsbasislinie für die LTS Schiene          | `docs/ops/PERF_BASELINE.md`                      |
| [Homologationssuite](docs/ops/HOMOLOGATION.md)                             | E2E -Validierung in realen Umgebungen                            | `docs/ops/HOMOLOGATION.md`                       |
| [Betrieb des Läuferkastens](docs/ops/RUNNER_BOX.md)                        | Selbstgehostete CI Runner-Operationen                            | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Wenn Sie nach Vermögensnotizen suchen

Hinweise zu den in `docs/` gespeicherten Bildressourcen. Thema:** Arbeitsunterlagen** .

| Dokumentieren                                 | <img width="2000" height="0" alt=""> Was es antwortet | Datei                         |
| --------------------------------------------- | ----------------------------------------------------- | ----------------------------- |
| [Flaggensymbole](docs/assets/flags/README.md) | Von der Sprachauswahl verwendete Länderflaggen        | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Top-Mitwirkende

> OmniRoute wird von einer leidenschaftlichen Open-Source-Community geprägt. Diese Personen haben außergewöhnliche Beiträge geleistet, die sich direkt auf die Qualität, Stabilität und Reichweite des Projekts auswirken.** Danke schön.**

### External contributors by merged pull requests

<table>
  <tr><th align="center">Rang</th><th align="left">Mitwirkender</th><th align="center">PRs zusammengeführt</th><th align="right">~ Geänderte Zeilen</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>Pacocartones</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>rdself</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>hartmark</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>Gelassenheit-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>woodsonl</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Die Volkszählung wurde am 16.11.2026 15:55:12 UTC auf <code>release/v3.8.54</code> durchgeführt und am 17.11.2026 00:12 UTC erneut auf spätere Zusammenführungen überprüft. Die paginierte GitHub GraphQL -Zählung enthält 10.685 zusammengeführte PRs: 4.399 vom Repository-Eigentümer, 249 von Dependabot, 6 von anderen bots/apps und <b>6.031 externe PRs von 922 verschiedenen Mitwirkenden</b>. „Geänderte Zeilen“ sind GitHub Hinzufügungen und + Löschungen, gelesen am 17.11.2026 für jeden in dieser Tabelle gezählten PR und umfassen generierte Dateien, Sperrdateien, Kataloge, Übersetzungen und Dokumentation; it is churn, not authored LOC. 46 der 2.716 PRs in dieser Tabelle melden GitHub Differenzen über 500.000 Zeilen (zum Beispiel listet #13399, ein einzelner Anbieterzusatz, 2.347 geänderte Dateien auf), was mehrere oben genannte Gesamtwerte erhöht. Ties are ranked together.</sub>

### GitHub-attributed commits

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Schwindel</b>
      </a><br/>
      <sub>🥇 429 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 GitHub-zugeschriebene Commits</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>Gelassenheit</b>
      </a><br/>
      <sub>🏅 69 GitHub-zugeschriebene Commits</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>Zenobit</b>
      </a><br/>
      <sub>🏅 62 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 GitHub-zugeschriebene Commits</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Block</b>
      </a><br/>
      <sub>🏅 49 GitHub-zugeschriebene Commits</sub>
    </td>
  </tr>
</table>

<sub>Erneut überprüft am 17.11.2026 00:12:50 UTC: GitHub-zugeschriebene Commits, die vom Repository-Mitwirkenden API für den <code>release/v3.8.54</code> Standardzweig gemeldet wurden. Der API gab 944 Identitäten zurück (430 Benutzer, 2 Bots, 512 anonym); Diese Tabelle schließt den Betreuer, Bots und anonyme Identitäten aus und behält die Konkurrenzbeziehungen bei. Es unterscheidet sich sowohl vom Merged-PR-Ranking oben als auch von der Git-Metadaten-Zählung unten.</sub>

> 🙏 Die Funktionen, Fehlerbehebungen und Infrastrukturverbesserungen dieser Mitwirkenden sind a** Kernteil** was OmniRoute zuverlässig und funktionsreich macht. Jeder Pull-Request, jeder Testfall und jede i18n-Übersetzungsdatei ist wichtig. Open Source wird von Leuten wie ihnen entwickelt.

</div>

---

<br/>

## Sponsoren

<div align="center">

Ein herzliches Dankeschön an alle, die OmniRoute aus eigener Tasche finanzieren — jeder Beitrag hält das Projekt kostenlos, unabhängig und in Bewegung.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Aktiver monatlicher Sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Aktiver monatlicher Sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Aktiver einmaliger Sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Aktiver einmaliger Sponsor</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Ehemaliger monatlicher Unterstützer</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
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
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Ehemaliger einmaliger Unterstützer</sub>
    </td>
  </tr>
</table>

<sub>… und weitere Personen, die lieber anonym bleiben 💛</sub>

<sub>Öffentliche GitHub-Sponsors wurden am 2026-11-17 über die GitHub-Sponsors-GraphQL-API erneut überprüft: 13 öffentliche Sponsorings (4 aktive, 9 ehemalige) von insgesamt 17. Der Status <code>isActive</code> von GitHub bestimmt die oben angezeigten aktiven Kennzeichnungen; ehemaligen öffentlichen einmaligen Unterstützern wird weiterhin gedankt, während private Sponsoren anonym bleiben. Ko-fi-, Buy Me a Coffee-, Liberapay-, PIX- und Kryptowährungsspenden werden nicht aufgeführt, da es dafür keinen öffentlichen Sponsoren-Datensatz gibt.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Sponsor werden →</a></b> — jeder Dollar hält OmniRoute kostenlos und unabhängig.

</div>

<br/>

<div align="center">

## 1.200+ Mitwirkende

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Überprüft am 17.11.2026 beim Commit <code>a9539085bd</code> von <code>release/v3.8.54</code> (13.520 Commits, vollständige Historie): <b>1.317 normalisierte menschliche Git-Identitäten</b> — 943 erscheinen als Commit-Autoren (einschließlich des Maintainers) und 374 ausschließlich in expliziten <code>Co-authored-by</code>-Trailern. Die Zählung berücksichtigt <code>.mailmap</code>, vergleicht E-Mail-Adressen ohne Beachtung der Groß- und Kleinschreibung, führt numerische und einfache GitHub-Noreply-Adressen nur dann zusammen, wenn sie dasselbe Handle codieren, schließt 138 Bot-, Agent-, Service- und Platzhalteridentitäten sowie Trailerwerte aus, die keine E-Mail-Adressen sind, und führt gewöhnliche E-Mail-Adressen nicht allein deshalb zusammen, weil ihre Anzeigenamen übereinstimmen. Die vorherige Zahl (1.074 bei <code>1c7135e0fb</code>) wurde anhand einer Historie ermittelt, die nur 7.972 der 12.041 Commits dieses Commits enthielt; eine erneute Ausführung dieser Methode für die vollständige Historie von <code>1c7135e0fb</code> ergibt 1.235. Der Anstieg seitdem stammt daher von neuen Mitwirkenden und nicht von einer weniger strengen Methode. Das obige Bild basiert auf der GitHub-Contributors-API (944 Identitäten) und zeigt weniger Gesichter als die Git-Zählung.</sub>

### So können Sie beitragen

1. Forken Sie das Repository
2. Erstellen Sie einen Branch vom **aktiven** `release/vX.Y.Z`-Stand (nicht von `main`) — siehe [Branching- und Release-Modell](docs/ops/BRANCHING_MODEL.md)
3. Erstellen Sie Ihren Feature-Branch (`git checkout -b feat/amazing-feature`)
4. Committen Sie Ihre Änderungen (`git commit -m 'feat: add amazing feature'`)
5. Pushen Sie den Branch (`git push origin feat/amazing-feature`)
6. Öffnen Sie einen Pull Request mit **base = diesem `release/vX.Y.Z`-Branch**

Ausführliche Richtlinien finden Sie in [CONTRIBUTING.md](CONTRIBUTING.md).

### Eine neue Version veröffentlichen

```bash
# Ein Release erstellen — npm publish wird automatisch ausgeführt
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Sterne

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Sterneverlaufsdiagramm" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Danksagungen

OmniRoute steht auf den Schultern von Giganten. Es begann als Fork von **[9router](https://github.com/decolua/9router)** und als TypeScript-Port des Go-Projekts **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — und von dort an wurde jedes unten aufgeführte Subsystem von einem Open-Source-Projekt inspiriert, das diesen Weg bereits zuvor beschritten hatte. Jedes einzelne hat einen konkreten Teil von OmniRoute geprägt. Dies ist unser Dank an sie alle. 🙏

> ⭐ Die Sternzahlen wurden am 16. November 2026 über die REST-API von GitHub überprüft — geben Sie diesen Projekten einen Stern. Die Zahlen sind eine exakte Momentaufnahme zu diesem Datum und werden sich natürlich ändern. GrokBridge gab an diesem Datum HTTP 404 zurück; die Zuordnung bleibt bestehen.

### Abstammung & Gateway

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Das ursprüngliche Projekt, auf dem dieser Fork basiert — hier um multimodale APIs und eine vollständige TypeScript-Neufassung erweitert.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Die Go-Implementierung, die diesen JavaScript-/TypeScript-Port inspiriert hat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Das KI-Gateway, dessen öffentlich zugänglicher Preisdatenbestand unsere Synchronisierung zur Kostenverfolgung speist und dessen Modell zur Anbieternormalisierung unser Routing beeinflusst hat.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT-Quellcode, der in die mitgelieferte ChatGPT Web → Codex Responses-Bridge übernommen wurde, einschließlich Adaptern für Browsersitzungen, Antwortformatierung, Nutzung und Websuche.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Muster, die in Stream-Wiederherstellung, No-Thinking-Aliase, Fallback-Websuche, Gleitfenster-Limits, Protokollredaktion und gehärtete Launcher-Abläufe übernommen wurden.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Muster für Tool-Auswahl, Ausgabebeschränkungen und Tool-Commits von Cursor Composer, angepasst für den nativen Cursor-Executor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Muster für Neuanmeldung und die Rotation von Refresh-Tokens, übernommen in die Codex-OAuth-Reauthentifizierung.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Mit Claude Code kompatible Transform-Standards und das Verhalten von Abrechnungs-Headern wurden in OmniRoutes konfigurationsgesteuerte Bridge verallgemeinert.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Seine Grok-Modellzuordnungen, der Fake-TypeError-Statsig-Generator, Anfrage- und Geräte-Standards sowie der NDJSON-Antwortprozessor wurden maßgeblich in OmniRoutes Grok-Web-Executor übernommen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>Die wichtigste transitive Codequelle hinter grok2api-merged; seine Implementierungen für Modelle, Header, Payloads, Statsig und Prozessoren sind in der Grok-Web-Abstammung erhalten.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Die zugrunde liegende MIT-Quelle für Grok-Payloads und Geräte-Standards, den Statsig-Generator und den <code>result.response</code>-Prozessor, der über TQZHR und grok2api-merged weitergeführt wurde.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Eine von grok2api-merged als Quelle angegebene transitive Quelle für dessen Proxy-Pool-Schicht; OmniRoute bewahrt diesen Abstammungshinweis, beansprucht jedoch keinen Port eines Proxy-Pools in seinem begrenzten Grok-Web-Executor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Sein cookie-authentifizierter Grok-Proxy und das Streaming-Muster <code>result.response.token</code> haben OmniRoutes Grok-Web-Transport beeinflusst.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Die ursprüngliche Grok-Web-Implementierung wurde hinsichtlich ihres HTTP-/Browser-Upstream-Designs konsultiert; ihr direkter HTTP-Pfad leitet sich von GrokProxy ab, daher wird kein unabhängiger Code-Port beansprucht.</td></tr>
</table>

### Kontext- & Token-Komprimierung — Engines

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Das virale Projekt „why use many token when few token do trick“ – seine Caveman-Sprech-Philosophie bildet die Grundlage für unseren standardmäßigen Komprimierungsmodus und mehr als 30 Regeln zum Entfernen und Verdichten von Fülltext.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Hochperformante Komprimierung von Befehlsausgaben – inspirierte unsere RTK-Engine, die JSON-Filter-DSL, die Wiederherstellung von Rohausgaben und die gestapelte RTK → Caveman-Pipeline.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Reversible Kontextkomprimierung (SmartCrusher) – inspirierte unsere <code>headroom</code>-Engine und das <code>ccr</code>-Muster mit Markierungen zum Abrufen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Forschung zur Prompt-Komprimierung (LLMLingua / LLMLingua-2) – inspirierte unsere asynchrone, codesichere und bei Fehlern offene <code>llmlingua</code>-Engine.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>Der JS/ONNX-Port (MobileBERT / XLM-RoBERTa), der als Worker-Thread-Backend für unsere LLMLingua-Engine verwendet wird.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BR-Tokenkomprimierung – bildet die Grundlage für unser pt-BR-Sprachpaket: Reduzierung von Pleonasmen und Entfernung von Fülltext, abgestimmt auf die brasilianisch-portugiesische Grammatik.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Der virale YAGNI-Coder-Skill eines „faulen Senior-Entwicklers“ – inspirierte unseren <b>less-code</b>-Ausgabestil: Steuerung nach dem Prinzip der kleinsten funktionierenden Änderung, die _generierten_ Code reduziert (das Gegenstück zu Cavemans knapper Prosa auf der Ausgabeachse).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Sein handlungsorientierter, ADHS-freundlicher Antwortstil wurde in Omniroutes prägnanten Ausgabestil für fünf Sprachen übernommen.</td></tr>
</table>

### Kompakte Formate, Token-Forschung und codebewusste Werkzeuge

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation – sein spaltenbasiertes Modell mit Kopfzeile und Zeilen prägte unsere tabellarische Komprimierungsstufe.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Sein kompaktes Graphformat und das Design mit generischen Profilen flossen in Omniroutes tabellarische Komprimierung und das Headroom-Codec-Format ein.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Die MIT-TypeScript-Implementierung, die direkt als Headroom-Codec für generische Profile eingebunden und erweitert wurde.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLite-Cache und sitzungsbezogene Kontext-Deltas – inspirierten unsere <code>session-dedup</code>-Engine.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash-Ausgabekomprimierung und MCP-Profile – inspirierten unsere Disziplin beim Abbruch der Komprimierung und die Reduzierung des MCP-Tool-Manifests.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Inhaltsbewusste, dateitypspezifische Ausgabekomprimierung mit fehlerbewusstem Abbruch – bestätigte unsere dateitypspezifische Weiterleitung und das Überspringen bei zu geringem Gewinn.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>„Finde die Geister-Tokens“ – sein Muster zum Auslagern und Wiederherstellen über Handles prägte unsere Überlegungen zum CCR-Offloading.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Ein Entwurf für sitzungsbasierte Graphen und zeilenweise Deduplizierung über mehrere Nachrichten hinweg, der unser Design für session-dedup prägte.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Spaltenbasiertes Rust-JSON, inhaltsadressiertes Abrufen und Deduplizierung über mehrere Nachrichten hinweg – bestätigten unser Design der <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code>-Engine sowie die cache-stabile Invariante „Die komprimierte Form ist positionsunabhängig“.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Komprimierung von MCP-Tool-Schemas und -Beschreibungen – floss in die Reduzierung der Kardinalität des MCP-Tool-Manifests ein.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Ranking von Repository-Karten nach Aider-Art – floss in unsere Untersuchung von Repository-Karten und dem Ranking zum Abrufen ein.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Deklarative Reduzierung von Shell-Ausgaben über MCP – bestätigte unsere deklarative Bash-Ausgabekomprimierung.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Toolkit für die TypeScript-Compiler-API – inspirierte unsere parserbasierte Entfernung von Kommentaren, bei der Zeichenketten-, Template- und reguläre Ausdrucksliterale erhalten bleiben.</td></tr>
</table>

### Speicher und RAG

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Universelle Speicherebene – das Proxy-als-Schreib-/Lesegrenze-Modell prägte unsere Speicherarchitektur.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Zustandsbehaftete Agenten mit mehrstufigem Speicher – inspirierte unser mehrstufiges Modell Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>Die ProblemMap-Taxonomie mit 16 wiederkehrenden RAG-/LLM-Fehlermodi – das gemeinsame Vokabular in unserem Leitfaden zur Fehlerbehebung.</td></tr>
</table>

### Datenverkehrsinspektion, MITM & transparenter Proxy

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Die MITM-Abfangung und -Analyse des Datenverkehrs zwischen Coding-Assistent und LLM floss in die frühen Anforderungen an den Traffic Inspector ein. Vier zuvor abgeleitete Module – SSE-Zusammenführung, Konversationsnormalisierung, Geheimnisüberdeckung und Header-Bereinigung – wurden durch unabhängige Clean-Room-Implementierungen auf Grundlage öffentlicher Protokollstandards ersetzt. Die beiden Host-Passthrough-Oberflächen (<code>passthrough.ts</code> und <code>_internal/bypass.cjs</code>) bleiben OmniRoute-interne Implementierungen, die unabhängig klassifiziert werden; sie wurden nicht im Rahmen dieses Ersatzes neu geschrieben.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Transparente Proxy-Routing pro Prozess – inspirierte unser absturzsicheres MITM-Teardown, Socket-Idle-Timeouts, die Prozesszuordnung über <code>/proc</code> und die TPROXY-Erfassung.</td></tr>
</table>

### Modelldaten, Beobachtbarkeit & Benutzeroberfläche

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Offene Datenbank mit Spezifikationen, Preisen und Fähigkeiten von KI-Modellen – nativ in unseren Modellkatalog synchronisiert.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Die knotenbasierte Graphbibliothek, die unser Echtzeit-Compression Studio und Combo/Routing Studio antreibt.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>Die Live-Visualisierung von Workflow-Graphen in LangGraph Studio inspirierte die Echtzeit-Kaskadenansicht unserer Studios.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Sein Beobachtbarkeitsmodell aus Trace → Span → Generation prägte den Wasserfall unseres Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Beobachtbarkeit von Istio-Service-Meshes – inspirierte unsere Circuit-Breaker-Badges und die Visualisierung von Fehlerkanten im Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Markenlogos für KI/LLM, die die Anbieter-Icons in unserem Dashboard darstellen.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Stellt die MIT-lizenzierten SVG-Flaggen bereit, die vom Sprachauswahlelement der README verwendet werden.</td></tr>
</table>

### Sicherheit

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Eine kuratierte Liste von Bibliotheken mit sicheren Standardeinstellungen, die unsere Sicherheitsentscheidungen anleitet (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Ergänzende Tools

<table>
  <tr><th align="left">Projekt</th><th align="center">⭐</th><th align="left">Wie es OmniRoute inspiriert hat</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Inspirierte die Deduplizierung von Anfragen, den Notfall-Fallback ohne Kosten, steckbare Auto-Combo-Strategien und die mehrsprachige Intent-Klassifizierung.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Sein kontobewusstes Modell-Remapping, die Validierung ausführbarer Pfade und das Verhalten von Planbezeichnungen flossen in die Antigravity-Laufzeitumgebung von OmniRoute ein.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Sein kompaktes Format für den Countdown bis zur Zurücksetzung des Kontingents inspirierte die entsprechende Anzeige der Anbieterlimits in OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Seine ACP-Integrationen inspirierten die automatische Erkennung installierter CLI-Agenten durch OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Identifizierte die Kontingent-Oberfläche von Grok Build; OmniRoute überprüfte und korrigierte anschließend unabhängig das Format der Live-Datenübertragung.</td></tr>
</table>

## Lizenz

MIT-Lizenz – siehe [LIZENZ](LICENSE) für Details.

---

<div align="center">

**[⬆ Zurück zum Anfang](#omniroute--the-free-ai-gateway)** · Mit ❤️ für die Open-Source-KI-Community entwickelt.

<sub>Erstellt von <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · Node ≥22.22.2 · MIT-Lizenz · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions für Fragen und Antworten der Community aktiviert -->

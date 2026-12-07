# README (Español)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — La puerta de enlace gratuita AI

**~ 11.8B\* tokens gratis al mes. 431 proveedores, 74 de acceso gratuito. 300 modelos gratuitos distintos. Un punto final compatible con OpenAI.**

OmniRoute coloca los niveles gratuitos de docenas de proveedores AI detrás de un único `/v1` API, junto con sus claves pagas y cualquier punto final personalizado compatible con OpenAI. Elige una ruta para cada solicitud y pasa al siguiente proveedor cuando uno alcanza su límite. Realiza un seguimiento de cada cuota, para que sepa lo que queda, y la compresión rápida hace que cada cuota dure más. Las claves están cifradas en su máquina. Todo ello es gratuito y de código abierto.

[![versión npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Última versión](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Estrellas](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Licencia: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniruta.online](https://omniroute.online)** · el catálogo gratuito hoy tiene 343 filas de catálogo con acceso gratuito y 33 grupos con una cuota publicada

<sub>\* Suma de cada fila del catálogo, incluidas las ofertas finalizadas, como cuentan los catálogos de nivel gratuito. Contando cada cuota compartida una vez, una cuenta por proveedor alcanza hoy alrededor de 134 millones ~ al mes. [Cómo contamos →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Creado por [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11.800 millones\* tokens gratis/mes en niveles gratuitos de terceros

</div>

> **Todo aquí es gratis. Sin muro de pago.**<br/> ★ ¿ [Te gusta? Destacanos en GitHub](https://github.com/cheaper-inference/OmniRoute)

Otros catálogos cobran desde US$ 19 al año hasta US$ 49 por acceso de por vida a datos en vivo. Aquí todo es gratis. <sub> Precios consultados el 2026-11-18.</sub>

> **Traiga sus propias cuentas de proveedor.** Estos son niveles gratuitos de terceros, no una concesión simbólica de OmniRoute. Regístrese, obtenga las credenciales cuando un proveedor las solicite y conecte las que pueda usar. Cada proveedor establece sus propios límites, disponibilidad y términos.
>
> Apilar niveles gratuitos a mano significa docenas de SDKs, docenas de límites de tarifas y ninguna idea clara de lo que le queda. OmniRoute mantiene 343 filas de catálogo con acceso gratuito y calcula la cifra real a partir de 33 grupos con una cuota publicada, cada grupo compartido se cuenta una vez. Las cuotas que solo se abren después de una verificación de identidad regional (hoy, ModelScope) se muestran separadas, +~ 12 millones detrás de la verificación de identidad regional y nunca se suman a la cifra real. Lo que queda aparece en el tablero (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Suma de cada fila del catálogo, incluidas las ofertas finalizadas, como cuentan los catálogos de nivel gratuito. Contando cada cuota compartida una vez, una cuenta por proveedor alcanza hoy alrededor de 134 millones ~ al mes. [Cómo contamos →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Resumen animado de la página `/dashboard/free-tiers` en vivo. Cómo se cuenta cada figura:** [docs/reference/FREE_TIERS.md#como-contamos](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> Catálogo <sub> auditado por última vez el 2026-12-07. Las figuras se mueven en ambos sentidos. Un proveedor finaliza un nivel gratuito y el número real disminuye. Uno nuevo aterriza y sube. Publicamos lo que calcula el catálogo, nunca un mejor caso resumido.</sub>

<br/>

<div align="center">

### Únete a la comunidad

**👋 Siga al mantenedor — obtenga nuevos proveedores, lanzamientos y consejos primero:**

[![Sigue a Diego en LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Sigue a @diegosouzapw en GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Sitio web](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Preguntas, consejos para proveedores, hoja de ruta y soporte → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Canal Oficial](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Estrellas](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Rango del historial de estrellas](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![ rango GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Puertas de enlace LLM de código abierto](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## El gateway sigue creciendo

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="La línea de lanzamientos de OmniRoute. Ventana de preparación: v3.8.50 a v3.8.53 (registro, descomposición, modo sin interfaz) y v3.8.54 (infraestructura de lanzamiento, último lanzamiento de preparación). Solo ventana de validación, correcciones, documentación, traducciones y actualizaciones de proveedores: v3.8.55 pruebas de caracterización y límites, v3.8.56 canary y línea base de rendimiento, v3.8.57 revisión de seguridad y cumplimiento, v3.8.58 simulacro del corte de 3.9.0, v3.8.59 congelación final y GO/NO-GO. Después v3.9.0 LTS: la línea stable/v3, con v4 abriéndose en develop. No existe v3.8.60."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>proveedores</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>IDs de modelos de chat únicos</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>proveedores marcados con una oferta gratuita</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>estrategias de enrutamiento públicas</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Recuentos de chat medidos en v3.8.55 (5 de diciembre de 2026): 1,614 IDs en 3,335 pares de proveedor/modelo. La etiqueta de oferta gratuita sigue la auditoría del catálogo que aparece a continuación.</sub></td>
  </tr>
</table>

Los totales de proveedores y modelos de v3.8.55 a v3.8.59 se miden cuando se publica cada lanzamiento. No hay objetivos.

<p align="center"><b><a href="ROADMAP.md">Hoja de ruta</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Estrategia de lanzamientos</a> · <a href="docs/ops/LTS_GO_NO_GO.md">Lista de comprobación GO/NO-GO de LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Ventana de soporte de LTS</a></p>

<br/>

## Disponible

<div align="center">

[![versión de npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![descargas de npm al mes](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![último lanzamiento](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![descargas de Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![descargas de recursos de lanzamientos](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Licencia: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Cada sección de este README, agrupada según lo que quieras hacer.

| Objetivo                       | Secciones                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Comenzar**                   | [Instalar, conectar un proveedor y enrutar a través de un único endpoint](#install-connect-a-provider-then-route-through-one-endpoint) · [Inicio rápido](#quick-start) · [Más métodos de instalación](#more-install-methods--docker-source-pnpm-arch) · [Presupuesto de tokens del nivel gratuito](#free-tokens) · [Idiomas](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Comprender**                 | [La promesa](#the-promise) · [¿Por qué OmniRoute?](#why-omniroute) · [Qué distingue a OmniRoute](#what-sets-omniroute-apart) · [La puerta de enlace sigue creciendo](#the-gateway-keeps-growing) · [Novedades](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Enrutar**                    | [Combinaciones](#combos-the-flagship) · [`auto` sin configuración](#zero-config-just-use-auto) · [22 estrategias de enrutamiento](#routing-strategies) · [Capas de resiliencia](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Proveedores y herramientas** | [Proveedores de IA](#ai-providers) · [Todos los laboratorios principales](#every-major-lab--through-one-endpoint) · [Gratuito todos los días o cada mes](#free-every-day-or-month) · [Pruebas y créditos de registro](#trial-and-signup-credits) · [CLIs y agentes de programación compatibles](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Ejecutarlo**                 | [Dónde se ejecuta OmniRoute](#where-omniroute-runs) · [OmniCopilot para VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray para macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privado y local por defecto](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **CLI y protocolos**           | [CLI completo, MCP y A2A](#full-cli-mcp-and-a2a) · [La CLI](#a-real-cli-not-just-start) · [Modo remoto](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Conectar un agente](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Ahorrar tokens**             | [Descripción general de la compresión](#save-1595-tokens--automatically) · [Cómo funciona](#how-it-works--pipeline-architecture--savings-math) · [La pila de 13 motores](#engine-stack) · [Estilos de salida y control por solicitud](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Verlo**                      | [OmniRoute en acción](#omniroute-in-action) · [Guías en vídeo](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Referencia**                 | [Pila tecnológica](#tech-stack) · [Documentación](#documentation) · [Nuevos usuarios](#if-you-are-new-to-omniroute) · [Operadores](#if-you-are-deploying-or-operating-a-server) · [Documentación de enrutamiento](#if-you-want-to-control-how-requests-are-routed) · [Gasto y cuota](#if-you-want-to-track-spend-and-quota) · [Guías de proveedores](#if-you-are-connecting-a-specific-provider) · [Tokens y contexto](#if-you-want-to-save-tokens-or-add-context) · [Herramientas de programación y CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Extensiones y tráfico](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Proxies ascendentes](#if-you-route-upstream-traffic-through-proxies) · [Revisión de seguridad](#if-you-are-reviewing-security) · [Código](#if-you-want-to-understand-the-code) · [Contribuir](#if-you-want-to-contribute) · [Notas sobre recursos](#if-you-are-looking-for-asset-notes) |
| **Comunidad**                  | [Comunidad y ayuda](#community--help) · [Unirse a la comunidad](#join-the-community) · [Principales colaboradores](#top-contributors) · [Por solicitudes de incorporación de cambios fusionadas](#external-contributors-by-merged-pull-requests) · [Por commits atribuidos a GitHub](#github-attributed-commits) · [Todos los colaboradores](#1200-contributors) · [Cómo contribuir](#how-to-contribute) · [Publicar una nueva versión](#releasing-a-new-version) · [Estrellas](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Soporte y créditos**         | [Apoyar a OmniRoute](#support-omniroute) · [Patrocinadores](#sponsors) · [Amigos del código abierto](#supported-by-our-open-source-friends) · [Licencia](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Agradecimientos**            | [Descripción general](#acknowledgments) · [Linaje y gateway](#lineage--gateway) · [Motores de compresión](#context--token-compression--engines) · [Formatos compactos y herramientas adaptadas al código](#compact-formats-token-research--code-aware-tooling) · [Memoria y RAG](#memory--rag) · [Inspección del tráfico y MITM](#traffic-inspection-mitm--transparent-proxy) · [Datos de modelos, observabilidad e interfaz de usuario](#model-data-observability--ui) · [Seguridad](#security) · [Herramientas complementarias](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                             |

<a id="languages"></a>

<div align="center">
  <b>🌐 En 67 idiomas</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Inglés (en)" title="Inglés (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Portugués — Brasil (pt-BR)" title="Portugués — Brasil (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Portugués (pt)" title="Portugués (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Español (es)" title="Español (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Francés (fr)" title="Francés (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italiano (it)" title="Italiano (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Alemán (de)" title="Alemán (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Neerlandés (nl)" title="Neerlandés (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Ruso (ru)" title="Ruso (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ucraniano (uk-UA)" title="Ucraniano (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Polaco (pl)" title="Polaco (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Checo (cs)" title="Checo (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Eslovaco (sk)" title="Eslovaco (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Rumano (ro)" title="Rumano (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Húngaro (hu)" title="Húngaro (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Búlgaro (bg)" title="Búlgaro (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Danés (da)" title="Danés (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Finés (fi)" title="Finés (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Noruego (no)" title="Noruego (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Sueco (sv)" title="Sueco (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Chino — simplificado (zh-CN)" title="Chino — simplificado (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Chino — tradicional (zh-TW)" title="Chino — tradicional (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Japonés (ja)" title="Japonés (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Coreano (ko)" title="Coreano (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Tailandés (th)" title="Tailandés (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vietnamita (vi)" title="Vietnamita (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Indonesio (id)" title="Indonesio (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malayo (ms)" title="Malayo (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Guyaratí (gu)" title="Guyaratí (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Maratí (mr)" title="Maratí (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tamil (ta)" title="Tamil (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Telugu (te)" title="Telugu (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Bengalí (bn)" title="Bengalí (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Persa (fa)" title="Persa (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Árabe (ar)" title="Árabe (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Hebreo (he)" title="Hebreo (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Turco (tr)" title="Turco (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azerí (az)" title="Azerí (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Suajili (sw)" title="Suajili (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Griego (el)" title="Griego (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Croata (hr)" title="Croata (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Serbio (sr)" title="Serbio (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Lituano (lt)" title="Lituano (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Estonio (et)" title="Estonio (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Letón (lv)" title="Letón (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Esloveno (sl)" title="Esloveno (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Maltés (mt)" title="Maltés (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Irlandés (ga)" title="Irlandés (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Canarés (kn)" title="Canarés (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malayalam (ml)" title="Malayalam (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Odia (or)" title="Odia (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Punyabí (pa)" title="Punyabí (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepalí (ne)" title="Nepalí (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Cingalés (si)" title="Cingalés (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Birmano (my)" title="Birmano (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Jemer (km)" title="Jemer (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hausa (ha)" title="Hausa (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Yoruba (yo)" title="Yoruba (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amhárico (am)" title="Amhárico (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Uzbeko (uz)" title="Uzbeko (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Georgiano (ka)" title="Georgiano (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Armenio (hy)" title="Armenio (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bosnio (bs)" title="Bosnio (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Instalar, conectar un proveedor y luego enrutar a través de un punto final

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` necesita una ruta elegible. Una instalación nueva no puede tener objetivos sin clave elegibles y un proveedor de servicios sin clave puede rechazar clientes de terceros. Los proveedores marcados como `tos: avoid`, incluido Kiro, están excluidos del enrutamiento automático de forma predeterminada; conectar una cuenta no anula esa configuración. Consulte la [Guía de niveles gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md) antes de elegir un proveedor.</sub>

<sub>Copiar y pegar scripts de inicio rápido para** Python, Node.js, PHP y cURL** : [`examples/quickstart/`](examples/quickstart/). Versión paso a paso: [Inicio rápido](#quick-start).</sub>

<br/>

<br/>

# La promesa

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# ¿Por qué OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Con el apoyo de nuestros amigos del código abierto

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Inteligencia de frontera abierta · 2.8T parámetros · Contexto de 1M de tokens"/>
  </a>
</p>

> **¿Quieres unirte como amigo del código abierto?** Estas son las empresas que apoyan el código abierto y ayudan a que OmniRoute siga avanzando; además, contamos públicamente en qué se utiliza cada token que nos proporcionan. Contáctanos: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Amigo fundador del código abierto"/>
    </td>
    <td>
      ¡Gracias a <b>Kimi (Moonshot AI)</b>, nuestro amigo fundador del código abierto, por apoyar este proyecto! Kimi es el laboratorio de IA detrás de las familias de modelos de pesos abiertos K2 y K3 — <b>Kimi K3</b> ofrece una ventana de contexto de 1M de tokens, visión nativa y programación de nivel de frontera por una fracción del precio de los modelos cerrados, y funciona de inmediato con Claude Code, Codex y todas las herramientas de programación compatibles con OmniRoute.
      <br/><br/>
      <b>En qué se utiliza el apoyo de Kimi:</b> Los créditos de API de Kimi financian la canalización de lanzamientos validada por IA de OmniRoute — la etapa de <i>validación de fusiones impulsada por Kimi K3</i>, que revisa cada solicitud de incorporación de cambios antes de publicarla — además del desarrollo diario de funcionalidades. La compatibilidad de primera clase con Kimi está disponible en ambas vías: la <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">API de Kimi</a> directa (<code>kimi-k3</code>) y el <a href="https://www.kimi.ai/code?aff=omniroute">plan de programación Kimi Code</a> (OAuth y clave de API). OmniRoute también es el primer proyecto brasileño de código abierto incluido en el programa de apoyo de Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Obtén una clave de API de Kimi con un 15 % de créditos adicionales →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Amigo del código abierto"/>
    </td>
    <td>
      ¡Gracias a <b>Cheaper Inference</b>, un amigo del código abierto de OmniRoute, por apoyar este proyecto! Cheaper Inference es una puerta de enlace clasificada por costo que revende 42 modelos de frontera — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok y MiniMax — detrás de un único endpoint compatible con OpenAI, enrutando cada solicitud al proveedor elegible más barato sin cobrar nunca por encima del precio de lista del creador del modelo.
      <br/><br/>
      <b>Compatibilidad de primera clase en OmniRoute:</b> Chat Completions, el endpoint nativo <code>/v1/responses</code>, visión, llamadas a herramientas y 3 modelos de imágenes (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, disponibles como <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Obtén una clave de API →</b></a>
    </td>
  </tr>
</table>

<sub>Los enlaces etiquetados con <code>aff=omniroute</code> son enlaces de socios. Financian el proyecto sin ningún costo adicional para ti.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Promociones de afiliados</b> — cupones de registro gratuitos de proveedores que no nos patrocinan (haz clic para expandir)</sub></summary>

<sub><i>Esta sección es solo para códigos de referencia/cupones. Las asociaciones patrocinadas aparecen arriba, en <b>🤝 Con el apoyo de nuestros amigos del código abierto</b>. OmniRoute no tiene ningún patrocinio ni asociación con los proveedores que aparecen aquí; estos son cupones públicos que cualquiera puede utilizar.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Enlace de referencia (sitio oficial: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>crédito diario de 25 $ por registrarse</b>, y los registros con un código de invitación reciben 50 $ adicionales (comprobado el 2026-11-28; servidor gratuito, espera una latencia mayor; ideal para pruebas, no para producción). Compatibilidad de primera clase en OmniRoute desde <b>v3.8.50</b>: Chat Completions, el formato de comunicación compatible con Anthropic y la ruta compatible con OpenAI. Su lista pública de modelos muestra actualmente <code>gpt-6.1-sol</code> y <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Regístrate →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Enlace de afiliado: OmniRoute no tiene ningún patrocinio ni asociación con este proveedor.</i></sub>
    </td>
  </tr>
</table>

<sub>¿Conoces otro proveedor con un cupón de registro gratuito generoso que beneficie a los usuarios de OmniRoute? Abre una incidencia y lo añadiremos aquí.</sub>

</details>

<br/>

## Combos: la opción estrella

1. **Empieza con `auto`.** Configura el modelo en tu cliente compatible con OpenAI. OmniRoute crea un combo virtual a partir de los proveedores conectados y puntúa los candidatos en tiempo real.
2. **Guarda un combo para tener más control.** Elige un nombre, una lista de destinos y una estrategia; después, usa ese nombre como modelo. La estrategia define qué destino se prueba primero y cómo se prueban los demás.

Un combo distribuye las solicitudes entre modelos automáticamente. Cuando se agota la cuota, falla un proveedor o se bloquea un modelo, prueba el siguiente destino elegible y saludable.

### Sin configuración: solo usa `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Las variantes ajustan los pesos. El enrutamiento del último proveedor conocido que funcionó permanece con el último proveedor correcto hasta que falla; después, vuelve a puntuar. `auto/fast` y `auto/cheap` expresan preferencias sin garantizar el modelo más rápido o más barato.

| ID del modelo       | Comportamiento                                                                                                                                                                                                                                                                                                  |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Pesos predeterminados equilibrados.                                                                                                                                                                                                                                                                             |
| `auto/fast`         | Favorece una latencia baja y el estado de salud del proveedor.                                                                                                                                                                                                                                                  |
| `auto/cheap`        | Favorece precios de catálogo más bajos.                                                                                                                                                                                                                                                                         |
| `auto/coding`       | Pesos centrados en la calidad para la generación de código.                                                                                                                                                                                                                                                     |
| `auto/smart`        | Pesos centrados en la calidad con un 10 % de exploración (5 % de forma predeterminada).                                                                                                                                                                                                                         |
| `auto/lkgp`         | Enrutamiento explícito del último proveedor conocido que funcionó, con los mismos pesos que `auto`.                                                                                                                                                                                                             |
| `auto/subscription` | Usa únicamente la cuota del plan verificada en tiempo real. Devuelve HTTP 503 cuando no hay ninguna disponible y evita recurrir a alternativas con cargo.                                                                                                                                                       |
| `auto/thrifty`      | Plan → sin clave → gratuito → barato → premium. Puede llegar a modelos con cargo y volver al plan cuando la cuota y el tiempo de espera lo permitan.                                                                                                                                                            |
| `auto/offline`      | Favorece el margen disponible de cuota y de límites de frecuencia. Las solicitudes se siguen enviando a tus proveedores.                                                                                                                                                                                        |
| `auto/chaos`        | Un modelo por proveedor en paralelo, hasta cinco de forma predeterminada o diez cuando se configura así. Una llamada ascendente por modelo. Devuelve la respuesta mejor clasificada o la última respuesta correcta del panel si falla el modelo principal. Usa `fusion` para sintetizar respuestas con un juez. |

Los ejemplos de categorías y niveles opcionales incluyen `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` y `auto/vision`. Si ningún candidato conectado coincide, la solicitud devuelve HTTP 503 y el conjunto se mantiene reducido. [Guía de Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Enrutamiento que prioriza la suscripción](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### O crea el tuyo: 22 estrategias de enrutamiento

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

La CLI acepta 15 de las 22 estrategias. El panel y la API de combos aceptan las 22.

| Strategy            | Comportamiento                                                                                                                                                                                                                          |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Clasifica los candidatos en tiempo real con el evaluador de 16 factores de Auto-Combo.                                                                                                                                                  |
| `cache-optimized`   | Prefiere la cuenta que probablemente tenga el prefijo del prompt en la caché.                                                                                                                                                           |
| `context-optimized` | Prueba primero la ventana de contexto conocida más grande.                                                                                                                                                                              |
| `context-relay`     | Conserva tu orden y pasa un resumen de la conversación al cambiar de cuenta.                                                                                                                                                            |
| `cost-optimized`    | Ordena por el precio del token de entrada del catálogo; los desconocidos quedan al final. El costo final de la solicitud puede variar.                                                                                                  |
| `expiry-first`      | Consume primero la cuota que probablemente vaya a caducar, empezando por la mayor cantidad restante por hora hasta el restablecimiento.                                                                                                 |
| `fill-first`        | Permanece en el primer destino disponible hasta que se agote o falle; después pasa al siguiente.                                                                                                                                        |
| `fusion`            | Consulta un panel en paralelo y hace que un juez sintetice una única respuesta.                                                                                                                                                         |
| `headroom`          | Elige la mayor capacidad libre entre las ventanas de 5 horas y semanales.                                                                                                                                                               |
| `jev`               | TypeSafe Jev selecciona qué entradas de tu lista clasificada se ejecutan. Activa `COMBO_JEV_STRATEGY_ENABLED` para enviar un extracto por solicitud y usar llamadas de TypeSafe de pago. Con la opción desactivada, se aplica tu orden. |
| `least-used`        | Elige el destino con menos solicitudes registradas en este combo.                                                                                                                                                                       |
| `lkgp`              | Prueba primero el último proveedor que tuvo éxito; de lo contrario, conserva tu orden.                                                                                                                                                  |
| `p2c`               | Selecciona dos destinos y elige según la tasa de éxito y la latencia.                                                                                                                                                                   |
| `pipeline`          | Pasa la salida de cada paso al siguiente destino en secuencia y devuelve únicamente la respuesta final.                                                                                                                                 |
| `priority`          | Prueba los destinos en tu orden. La afinidad de sesión lo conserva.                                                                                                                                                                     |
| `quota-weighted`    | Omite las cuentas agotadas y selecciona según la cuota restante y la carga en curso.                                                                                                                                                    |
| `random`            | Baraja el orden en cada solicitud. El mismo primer destino puede repetirse.                                                                                                                                                             |
| `reset-aware`       | Puntúa la cuota restante y el tiempo hasta el restablecimiento en las ventanas de sesión y semanales.                                                                                                                                   |
| `reset-window`      | Prueba la cuenta cuya ventana de cuota se restablece antes.                                                                                                                                                                             |
| `round-robin`       | Rota en orden, con tres éxitos por destino de forma predeterminada.                                                                                                                                                                     |
| `strict-random`     | Reparte desde una baraja mezclada para que cada destino lidere una vez antes de repetir.                                                                                                                                                |
| `weighted`          | Elige un primer destino según su peso y conserva el resto como alternativas. La distribución es estadística. Usa `round-robin` para una rotación estricta.                                                                              |

Las estrategias de cuota usan datos en tiempo real cuando los proveedores los notifican, incluidas las ventanas de suscripción de 5 horas y semanales. `fusion` y `pipeline` realizan varias llamadas ascendentes por solicitud.

El evaluador de 16 factores utiliza la cuota, el estado, el costo, la latencia, la adecuación a la tarea, la estabilidad, la prioridad del nivel, la afinidad con el nivel, la coincidencia de especificidad, la afinidad de contexto, la afinidad de caché, la disponibilidad de sesión, la afinidad con la ventana de restablecimiento, la densidad de conexiones, la calidad y la fiabilidad. Los pesos varían según el perfil. La afinidad de caché, la afinidad con la ventana de restablecimiento y la fiabilidad tienen un peso cero de forma predeterminada. [Factores de puntuación](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Cuadrícula animada que muestra cómo las 22 estrategias públicas de enrutamiento de combos de OmniRoute seleccionan, ordenan o encadenan destinos."/>

En un combo guardado con `strategy: "auto"`, `config.routerStrategy` selecciona `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` o `decision`. [Estrategias de enrutamiento automático](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Ocho estrategias de enrutamiento automático con ejemplos de selecciones y alias agrupados. Nadir y decision recurren a rules cuando sus decisores no están disponibles."/>

### La resiliencia está integrada: 3 capas independientes

Los fallos se gestionan en tres ámbitos, de modo que un modelo defectuoso no deje fuera de servicio a su cuenta, y una cuenta defectuosa no deje fuera de servicio a su proveedor.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="Resiliencia de OmniRoute: 3 capas independientes de autorrecuperación, la capa adecuada para cada fallo. Capa 1, disyuntor del proveedor (proveedor completo): se activa solo con 408/500/502/503/504, se abre después de 8 fallos para proveedores OAuth o 12 para proveedores con clave de API, se restablece después de 60 s o pasa a una prueba HALF-OPEN tras 30 s; recuperación diferida; mientras está OPEN, el combo redirige al siguiente proveedor. Capa 2, enfriamiento de la conexión (una clave o cuenta): base de 5 s para OAuth o 3 s para claves de API, retroceso exponencial con una protección contra la estampida de solicitudes, el éxito borra el estado de error; se omite una clave en enfriamiento mientras las claves hermanas siguen atendiendo solicitudes. Capa 3, bloqueo del modelo (un modelo): los códigos 429, 404 o las denegaciones de acceso bloquean solo ese modelo por conexión; nunca la conexión completa. Los estados terminales (bloqueado, caducado, créditos agotados) esperan al operador; no son enfriamientos."/>

#### Si un proveedor completo está caído

El **disyuntor del proveedor** se abre después de 8 fallos (OAuth) o 12 (clave de API) con estado 408, 500, 502, 503 o 504. Los combos omiten ese proveedor mientras está abierto. Después de 60 s o 30 s, una solicitud de prueba determina si se cierra.

#### Si una clave o cuenta está limitada por la frecuencia

El **enfriamiento de la conexión** pone en pausa únicamente esa conexión, con un retroceso exponencial a partir de 5 s (OAuth) o 3 s (clave de API). Las demás claves del mismo proveedor siguen atendiendo solicitudes.

#### Si se rechaza un modelo

El **bloqueo del modelo** bloquea únicamente ese modelo en esa conexión después de un 429, 404 o una denegación de acceso específica del modelo. Los demás modelos de la misma conexión siguen atendiendo solicitudes.

Las conexiones bloqueadas, caducadas y sin créditos son estados terminales, no enfriamientos: esperan a que los soluciones.

<sub>[Motor Auto-Combo](docs/routing/AUTO-COMBO.md) · [Guía de resiliencia](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## Lo que distingue OmniRoute

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Metodología completa &amp; detalle por función vs 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Apoya a OmniRoute

OmniRoute cuenta con licencia MIT y se mantiene de forma abierta. Si te ahorra tiempo o dinero, estas son las formas de ayudar a mantener su independencia. El patrocinio nunca afecta al enrutamiento: compra visibilidad, no posicionamiento.

<table>
  <tr><th align="left">Método</th><th align="left">Ideal para</th><th align="left">Enlace</th></tr>
  <tr><td nowrap><b>Dar una estrella al repositorio</b></td><td>Gratis y ayuda a mejorar la visibilidad</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Dar una estrella a OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Donación única o mensual. Sin comisión de plataforma en los patrocinios desde cuentas personales</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Propina única rápida, sin necesidad de registrarse para el donante</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Pequeño gesto informal</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Recurrente, gestionado por una organización sin ánimo de lucro</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>empresas, facturas</sub></td><td>Próximamente: el colectivo está esperando la aprobación del anfitrión fiscal y todavía no acepta contribuciones</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brasil)</td><td>Instantáneo y sin comisiones</td><td>Clave y código QR abajo</td></tr>
  <tr><td nowrap><b>Criptomonedas</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero próximamente)</td><td>Direcciones abajo</td></tr>
</table>

### Patrocinio como empresa

Las empresas pueden patrocinar hoy desde una cuenta de organización de GitHub mediante GitHub Sponsors, que ofrece facturación mediante factura para organizaciones. La [página de Open Collective](https://opencollective.com/omniroute) está preparada para empresas que necesitan facturas y contabilidad pública, pero solo se abrirá después de que un anfitrión fiscal la apruebe. El tratamiento fiscal dependerá de ese anfitrión y de tu país. OmniRoute no promete que una contribución sea deducible de impuestos.

### PIX (Brasil)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="Código QR de PIX de OmniRoute"/>

Clave (aleatoria): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia y pega:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Criptomonedas

<table>
  <tr><th align="left">Moneda</th><th align="left">Red</th><th align="left"><img width="2000" height="0" alt=""> Dirección</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Dirección próximamente</td></tr>
</table>

> [!IMPORTANT]
> Envía cada moneda únicamente a través de la red indicada. Una transferencia en la red equivocada puede provocar la pérdida de los fondos.

¿Has encontrado un error o tienes algún comentario? Abre un [debate](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Notas para desarrolladores:</strong> El proyecto puede generar un archivo local <code>.env</code> durante npm install/postinstall para facilitar el trabajo de los desarrolladores. Este archivo se ignora intencionadamente mediante <code>.gitignore</code> y nunca debe confirmarse. Si se confirma por accidente, rota cualquier secreto expuesto y elimina el archivo del historial. Consulta <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> para obtener orientación sobre la gestión de archivos de entorno locales y secretos.</p>

## OmniRoute Radar

Radar es la copia activa y firmada del catálogo del nivel gratuito anterior, y es gratis para todos. No hay ningún muro de pago ni periodo de espera. Es opcional y solo permite solicitudes GET. El cliente de OmniRoute no envía nada a Radar: ni prompts, tráfico, configuración de proveedores ni telemetría de uso.

Las cifras anteriores proceden del catálogo incluido en esta versión. Radar puede mostrar datos más recientes entre versiones. Cada semana se añaden nuevas ofertas y promociones gratuitas. Observa cómo crece el número real en Radar.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## Novedades

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Versión más reciente. [Notas de la versión](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Enrutamiento de cuentas.** Marca las cuentas de Auto combo como Preferida, Normal, Reserva o Excluida. Activa la conmutación por error a una cuenta hermana cuando la preferida tarda en responder. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Nuevas estrategias de combinación.** `expiry-first` da prioridad a la cuota próxima a caducar. `jev` utiliza System One para elegir un destino y sus alternativas. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Combinaciones por endpoint.** Establece destinos y estrategias independientes para chat, búsqueda y obtención, embeddings, rerank, imágenes, vídeo, música, OCR y audio. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Flujos de trabajo agénticos.** Las rondas repetidas de herramientas con resultados sin cambios o fallos consecutivos devuelven el control al planificador. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **Controles de claves de API.** Guarda políticas reutilizables sin secretos y establece límites de gasto renovables de cinco horas por clave. [Plantillas de claves](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Inicio de sesión de proveedores.** Usa Sign in with ChatGPT para la API pública de Responses o inicia sesión en Microsoft 365 Copilot con una cuenta profesional o educativa. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Nuevos proveedores.** Replicate añade chat, junto con nuevos conectores para Cerebrium, Hetzner Inference y Grokified. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Panel rediseñado, centros de costes de equipo, Entra ID para el acceso a la API, inicio de sesión del panel con autenticación de dos factores y manifiestos de Kubernetes. [Notas de la versión](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Modo sin interfaz, filtros de descubrimiento de modelos, fijación de modelos por clave, el enrutador Nadir y el sidecar de compresión LLMLingua. [Notas de la versión](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Enrutamiento con prioridad a las suscripciones, la estrategia `quota-weighted`, el panel de orquestación, compatibilidad ampliada con idiomas y el complemento OpenCode v2. [Notas de la versión](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, el catálogo opcional de Radar, la delegación de flotas de OmniConductor y compatibilidad para conectar la aplicación de escritorio a un servidor en ejecución. [Notas de la versión](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Consulta [CHANGELOG.md](CHANGELOG.md) para ver todos los cambios y [ROADMAP.md](ROADMAP.md) para conocer el trabajo planificado.

<br/>

## CLIs y agentes de programación compatibles

El catálogo del panel muestra **39 integraciones** (28 herramientas de programación y 11 agentes). El manifiesto de la CLI añade Gemini CLI, que se inicia con `omniroute run`, y cuatro herramientas que solo puede detectar. De todas ellas, **8** se inician con `omniroute run`, **12** se pueden configurar con `omniroute configure` y **16** tienen un comando `setup-*` dedicado. Elige la opción que se ajuste a lo que quieres hacer.

### Si quieres iniciar una herramienta con un solo comando

`omniroute run` inicia la herramienta con la URL y la clave de OmniRoute en su entorno. No se escribe nada en el disco.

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

# O elige el proveedor y el modelo de forma interactiva y escribe la configuración propia de la herramienta:
omniroute configure codex   # también: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Todos los comandos respetan el contexto remoto activo (`omniroute connect <host>`). `--dry-run` muestra las variables de entorno y los argumentos exactos sin ejecutar nada, y `--api-key-env NAME` mantiene la clave fuera del historial del shell. Qwen Code y Gemini CLI se ejecutan en un directorio de inicio temporal que se elimina al salir. WhyCodes solo lee su proveedor desde `config.toml`, así que ejecuta `setup-whycodes` una vez antes de `run whycodes`. → [Integraciones de CLI](docs/guides/CLI-INTEGRATIONS.md)

### Si quieres que OmniRoute escriba la configuración de la herramienta

`omniroute configure <tool>` te permite elegir un proveedor y un modelo, y después escribe el archivo de configuración propio de la herramienta. Los ocho destinos de inicio son compatibles con esta opción, además de las cuatro herramientas siguientes. Otras cuatro herramientas tienen un comando `setup-*` dedicado.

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

| <img width="2000" height="0" alt=""> Herramienta                                             | Comando                        | Qué escribe                                        |
| -------------------------------------------------------------------------------------------- | ------------------------------ | -------------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                            |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                               |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                            |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                              |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json                   |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                                  |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                        |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                            |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                     |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                            |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                      |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | perfil de autenticación de 5dive                   |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nada; muestra los pasos de configuración de Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON de importación de Roo y puntero de autoImport |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                         |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json de Zed                               |

### Si tu herramienta solo acepta una URL base

Estas entradas del catálogo tienen una guía específica para cada herramienta en el panel. Establece la URL base compatible con OpenAI o Anthropic de la herramienta en `http://localhost:20128/v1` y usa una clave de API de OmniRoute. Tres de ellas (Factory Droid, Cursor Agent CLI y Warp AI) solo admiten parcialmente una URL base personalizada.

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
    <td align="center" width="96"><img src="./public/providers/cli-generic.svg" width="40" height="40" alt="CLI personalizado"/><br/><sub><b>CLI personalizado</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Si tu herramienta no tiene una configuración de URL base o solo se detecta

Estas herramientas no aceptan una URL base personalizada. ZCode se conecta a través de su servidor de aplicaciones local, Antigravity y Kiro a través de los destinos MITM de OmniRoute, y Hermes tiene una entrada solo con guía (usa Hermes Agent para configurar la URL base). Amp, Devin CLI, Qoder CLI y Windsurf se detectan en tu equipo, pero no están en el catálogo.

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

### También se ha informado que funcionan

deyin.ai y Zoo Code no están en el catálogo ni en el manifiesto de CLI. Configúralos como clientes genéricos compatibles con OpenAI.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Las casillas con texto gris señalan herramientas cuyo icono no está almacenado en este repositorio; son marcadores de posición, no los logotipos de los proyectos. Configuración de cada herramienta → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Paquetes de OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, instalado mediante `omniroute setup opencode`) y [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). El antiguo `@omniroute/opencode-provider` está obsoleto.</sub>

<a id="ai-providers"></a>

## 431 proveedores AI, 74 con acceso gratuito

Cada número cuenta algo diferente. Ninguno de ellos se suma a otro.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Catálogo de chat: listas de modelos estáticos de 255 de los proveedores, 3335 pares provider/model, 1614 modelos sin formato distintos IDs.</sub>

### Cada laboratorio importante — a través de un punto final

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/meta-color.svg" width="40" alt="Meta Llama"/><br/><sub>meta Llama</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/groq.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/groq.svg" width="40" alt="Groq"/></picture><br/><sub>Groq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nvidia-color.svg" width="40" alt="NVIDIA"/><br/><sub>NVIDIA</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/minimax-color.svg" width="40" alt="MiniMax"/><br/><sub>MiniMax</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cohere-color.svg" width="40" alt="Cohere"/><br/><sub>Cohere</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Perplejidad</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>Se muestran 18 de 431 proveedores registrados. Véalos todos en la [Referencia de proveedores](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Gratis todos los días o meses

Estos proveedores ofrecen acceso gratuito recurrente o sin llave.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Puerta de enlace del kilo</b><br/><sub>Periódico<br/>Kilo Auto Gratis, Tencent Hy3<br/>12 modelos gratuitos, sin límite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Solicitante</b><br/><sub>Periódico<br/>GPT-OSS 120B, Nemotrón 3 Nano 30B<br/>Alrededor de 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Periódico<br/>GLM-4-Flash, GLM-4-Flash<br/>No hay límite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Periódico<br/>ERNIE 4.0 8K<br/>No hay límite de token publicado</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Polinizaciones</b><br/><sub>Sin claves<br/>24 modelos, sin llave<br/>El acceso anónimo es el mejor esfuerzo</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Trabajadores AI</b><br/><sub>A diario<br/>9 modelos<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Periódico<br/>Gemma 4 31B, Nemotrón 3.5 Súper<br/>Alrededor de 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>A diario<br/>modelos <code>:free</code><br/>Una recarga única de 10 dólares eleva el límite a 1.000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Periódico<br/>Vista previa de Gemini 2.5 Flash, Gemini 3 Flash<br/>Tasa limitada, sin límite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>A diario<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Límite diario por modelo</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Mensual<br/>Comanda una familia<br/>Aproximadamente 800K tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>transformar</b><br/><sub>Mensual<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Créditos de prueba y registro

Estas pruebas y créditos de registro son ofertas únicas que se agotan o caducan.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Crédito único de $5, válido por 30 días. Se requiere tarjeta.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Créditos de registro en 9 modelos</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>$0 modelos listados por SiliconFlow<br/>Crédito de $1, más modelos de $0 después de la verificación de identidad</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 millones de tokens al registrarse, sin tarjeta</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Crédito inicial de $1</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hiperbólico</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Crédito de prueba de $1 a $5</sub></td>
  </tr>
</table>

Límites de proveedores y cambios de elegibilidad; consulte al proveedor antes de depender de una cuota. Catálogo completo → [Referencia del proveedor](docs/reference/PROVIDER_REFERENCE.md) · Límites, grupos y presupuesto matemático → [Niveles gratuitos](docs/reference/FREE_TIERS.md) · Uso en vivo → <code>/dashboard/free-tiers</code>

## Donde corre OmniRoute

> Un servidor, muchos hogares: una instalación global de npm, un contenedor, una aplicación de escritorio, la barra de menú macOS o un teléfono Android. Luego, los clientes se conectan a él desde el navegador, VS Code o OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Ejecute el servidor

<table>
  <tr><th align="left">Plataforma</th><th align="left">Instalar</th><th align="left">Notas</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS y Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> o <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> y <code>linux/arm64</code>. Las imágenes anteriores y el canal <code>next</code> permanecen en <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> o cuadrete</td><td align="left">Unidades listas para usar en <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Servidor sin cabeza / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Solo API, tablero apagado. Paquete de composición endurecido en <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Aplicación de escritorio (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Descargar desde Lanzamientos</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel y Apple Silicon), Linux <code>.AppImage</code> y <code>.deb</code> (x64 y arm64)</td></tr>
  <tr><td align="left" nowrap><b>Bandeja del sistema del CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows y Linux gráfico. El menú de la bandeja abre el panel y registra, alterna el inicio automático y detiene el servidor.</td></tr>
  <tr><td align="left" nowrap><b>barra de menú macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Aplicación comunitaria. Supervisa y actualiza automáticamente el servidor. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Detalles a continuación</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Sin raíz. Necesita Node 22.x o 24.x + y herramientas de compilación para módulos nativos. Desactive la optimización de la batería para que siga funcionando</td></tr>
  <tr><td align="left" nowrap><b>De la fuente</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Hackéalo y contribuye</td></tr>
</table>

> [!NOTE]
> **Node.js es el tiempo de ejecución admitido.** Una ruta de compatibilidad de mejor esfuerzo permite que `bun install -g omniroute` comience en `bun:sqlite`, sin la misma garantía de soporte.

### Conéctese a un servidor en ejecución

<table>
  <tr><th align="left">Cliente</th><th align="left">Cómo</th><th align="left">Notas</th></tr>
  <tr><td align="left" nowrap><b>Navegador / PWA</b></td><td align="left" nowrap>Abra el panel → "Agregar a la pantalla de inicio" / "Instalar aplicación"</td><td align="left">Android, iOS y escritorio Chrome/Edge. Ejecuta pantalla completa y almacena en caché activos estáticos; el servidor debe permanecer accesible para el enrutamiento</td></tr>
  <tr><td align="left" nowrap><b>Código VS Copilot Chat</b></td><td align="left" nowrap>Instale el <b>OmniCopilot</b> extensión</td><td align="left">Modelos OmniRoute en el selector de chat nativo Copilot. <a href="#omnicopilot">Detalles a continuación</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> o <code>@omniroute/opencode-provider</code></td><td align="left">Escribe la configuración del proveedor OpenCode para tu puerta de enlace.</td></tr>
</table>

### Instantánea de distribución

Recopilado el 6 de diciembre de 2026.

| Medida                                               |     Contar | Alcance                                                                                                                   |
| ---------------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------- |
| Descargas de npm, últimos 30 días                    |   300,000+ | `omniroute`, los 30 días anteriores a la fecha de recogida                                                                |
| Docker tira, ambas imágenes                          | 2,320,000+ | `diegosouzapw/omniroute` y `cheaperinference/omniroute`, desde febrero de 2026                                            |
| Todas las descargas de activos de lanzamiento GitHub |   677,000+ | Instaladores más manifiestos de actualización, archivos fuente, SBOMs y paquetes opcionales                               |
| Descargas de npm desde la primera publicación        | 1,450,000+ | `omniroute`, 14 de febrero – 15 de noviembre de 2026                                                                      |
| Docker tira, imagen histórica                        |  2,167,893 | `diegosouzapw/omniroute`, febrero – 29 de noviembre de 2026                                                               |
| Docker tira, imagen de organización                  |      7,906 | `cheaperinference/omniroute`, la imagen oficial, del 16 al 29 de noviembre de 2026                                        |
| Descargas del instalador de escritorio               |   201,000+ | Activos de lanzamiento que terminan en `.exe`, `.dmg`, `.AppImage` o `.deb`, 283 lanzamientos, al 16 de noviembre de 2026 |
| Mercado de códigos OmniCopilot, VS                   |    54,400+ | Estadística de Marketplace `install`, a 2 de diciembre de 2026                                                            |
| OmniCopilot, abrir VSX                               |    23,800+ | Abierto VSX `downloadCount`, a partir del 2 de diciembre de 2026                                                          |
| descargas OmniRouteTray DMG                          |     1,600+ | Todos los lanzamientos `zoispag/omniroute-tray`, al 16 de noviembre de 2026                                               |

<sub>El recopilador actualiza las primeras tres filas diariamente y cada fila restante es una encuesta manual fechada en su celda de Alcance. Las descargas, instalaciones y extracciones no son usuarios únicos y cada fila mantiene su propio alcance, por lo que las filas no se suman. Fuentes: descargas de npm API, Docker Hub API, GitHub Releases API, galería de Visual Studio Marketplace API, Open VSX API. Las insignias de arriba se actualizan en vivo.</sub>

<sub>Guías: [Docker](docs/guides/DOCKER_GUIDE.md) · [Modo sin cabeza](docs/guides/HEADLESS.md) · [Escritorio](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Bandeja de barra de menús](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute dentro del chat Copilot nativo del código VS

> No hay barra lateral nueva ni chat nuevo UI. Cada modelo de chat que atiende su OmniRoute aparece en el** Selector de modelo de chat Copilot que ya usas** , y el modo agente de Copilot, las llamadas a herramientas, los servidores MCP y las instrucciones personalizadas siguen funcionando en el modelo que elija.

Instalar**OmniCopilot** , inicie su servidor OmniRoute (la extensión predeterminada es `http://localhost:20128`), luego abra Copilot Chat → model picker →** Administrar modelos…** →**OmniRoute** y marca los modelos que quieras. En el editor también puedes abrir el** Extensiones** ver, buscar** "OmniRoute"** y haga clic** Instalar** .

<table>
  <tr><th align="left">Almacenar</th><th align="left">Instalar</th><th align="left">Editores</th><th align="right">Instantánea, 2 de diciembre de 2026</th></tr>
  <tr><td align="left" nowrap><b>Mercado de códigos VS</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">Código VS estable y Insiders</td><td align="right">54.400 instalaciones +</td></tr>
  <tr><td align="left" nowrap><b>Abrir Registro VSX</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, servidor de códigos, Gitpod, Antigravity, Kiro</td><td align="right">23.800 descargas +</td></tr>
</table>

<sub>Lanzamiento actual en ambas tiendas: <b>1.5.3</b> (publicado el 29 de noviembre de 2026). Las instalaciones de Marketplace y las descargas de Open VSX son métricas diferentes y no se suman. Una bifurcación debe implementar el proveedor de chat API de VS Code para que aparezcan los modelos.</sub>

<table>
  <tr><th align="left">Capacidad</th><th align="left">lo que obtienes</th></tr>
  <tr><td align="left" nowrap><b>Modo agente y llamada de herramientas</b></td><td align="left">Se ejecuta en el proveedor de modelo de lenguaje nativo API de VS Code, por lo que el modo de agente, las herramientas, los servidores MCP y las instrucciones de Copilot funcionan sin cambios. Los nombres de herramientas MCP de más de 64 caracteres se acortan en el cable y se restauran</td></tr>
  <tr><td align="left" nowrap><b>Visión</b></td><td align="left">Los modelos marcados como con capacidad visual en el catálogo OmniRoute aceptan imágenes adjuntas en el chat</td></tr>
  <tr><td align="left" nowrap><b>razonamiento en streaming</b></td><td align="left">Los modelos de pensamiento muestran su razonamiento encima de la respuesta a medida que ésta fluye. En VS Código 1.120 +, a <b>esfuerzo de pensamiento</b> menú envía <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Precios y combos en el selector</b></td><td align="left">Cada modelo muestra su precio y ventana de contexto. Los combos OmniRoute aparecen como modelos, con su estrategia y pasos.</td></tr>
  <tr><td align="left" nowrap><b>Conexión y uso</b></td><td align="left">Punto de la barra de estado, porcentaje de límite diario y un panel de la barra de actividad con el gasto de su clave y las cuotas del proveedor (necesita un servidor OmniRoute en v3.8.50 o posterior)</td></tr>
  <tr><td align="left" nowrap><b>Llaves guardadas a salvo</b></td><td align="left">Clave API en VS Código SecretStorage (llavero OS ), vinculada al servidor para el que se guardó. Clave opcional por espacio de trabajo</td></tr>
  <tr><td align="left" nowrap><b>Codificación CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> escribe perfiles OmniRoute para Codex CLI, Claude Code, Cline, Continuar, Cursor, Aider, OpenCode y más</td></tr>
  <tr><td align="left" nowrap><b>Panel de control en una pestaña</b></td><td align="left">Abre el panel OmniRoute en una pestaña del editor cuando el servidor se creó con <code>DASHBOARD_ALLOW_EMBED=vscode</code>; de lo contrario, vuelve al navegador.</td></tr>
  <tr><td align="left" nowrap><b>42 idiomas</b></td><td align="left">La extensión UI sigue el idioma de visualización de su código VS</td></tr>
</table>

> [!NOTE]
> **Requisitos.** necesidades OmniCopilot** Código VS 1.104 +** . De** Código VS 1.122** , los modelos de proveedores funcionan sin un inicio de sesión GitHub o un plan Copilot ; Las versiones anteriores también necesitan un plan Copilot registrado. Las funciones basadas en incrustaciones y completaciones en línea permanecen fuera del proveedor API y aún necesitan GitHub Copilot. En Copilot Business/Enterprise, los administradores pueden desactivar proveedores de modelos de terceros. El uso ascendente sigue los propios precios y cuotas de cada proveedor.

<sub>Fuente, ediciones y comunicados: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Configuración, recuentos de selectores, pestaña del panel y solución de problemas: [guía de chat VS Code Copilot](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute en la barra de menú macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** mantiene `omniroute serve` ejecutándose desde la barra de menú: inicia el servidor, lo mantiene activo durante los reinicios y lo actualiza en su lugar, sin dejar ningún terminal abierto. Construido con [Tauri v2](https://v2.tauri.app/), incluye su propio tiempo de ejecución Node 24 firmado y una instalación OmniRoute propiedad de la aplicación, y comparte su configuración y base de datos `~/.omniroute/` existentes.

<table>
  <tr><th align="left">Característica</th><th align="left">que hace</th></tr>
  <tr><td align="left" nowrap><b>Supervisión del servidor</b></td><td align="left">Genera <code>omniroute serve</code> o adopta una instancia que ya se está ejecutando; reinicio con un clic</td></tr>
  <tr><td align="left" nowrap><b>Estado de la puerta de enlace</b></td><td align="left">Proveedores activos, latencia p95, velocidad de caché rápida y disyuntores abiertos en una línea de estado</td></tr>
  <tr><td align="left" nowrap><b>Cuotas</b></td><td align="left">Barras de cuota de proveedor y límites de Claude session/weekly con cuentas regresivas de reinicio, que se muestran como % restante o % utilizado; ocultar cuentas que no necesitas</td></tr>
  <tr><td align="left" nowrap><b>Costo y tendencia</b></td><td align="left">Gaste hoy, ayer, 1D, 7D o 30D, en dólares o tokens, más un minigráfico de uso de 30 días</td></tr>
  <tr><td align="left" nowrap><b>Actualización automática</b></td><td align="left">Instala nuevas versiones OmniRoute en su lugar: instalación por etapas, intercambio atómico, reversión en caso de falla. También marca un lanzamiento de bandeja más nuevo</td></tr>
  <tr><td align="left" nowrap><b>Doctor, registros, tablero</b></td><td align="left">Diagnósticos con un solo clic, registros del servidor y el panel desde el enlace del puerto</td></tr>
  <tr><td align="left" nowrap><b>Solo bandeja, comience al iniciar sesión</b></td><td align="left">Sin icono de muelle; sigue el espacio activo, incluidas las aplicaciones de pantalla completa; lanzamiento opcional al iniciar sesión</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura o posterior. Última versión <b>v0.1.22</b>; <b>1.600 descargas de + DMG</b> en todas las versiones a partir del 16 de noviembre de 2026. ¿Prefieres una descarga? Obtener el <code>.dmg</code> de <a href="https://github.com/zoispag/omniroute-tray/releases">Lanzamientos</a>; la compilación está firmada ad-hoc, así que ejecute <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> una vez (Homebrew lo hace por usted).<br/>Un proyecto comunitario de <a href="https://github.com/zoispag">@zoispag</a> (MIT), no es una versión oficial OmniRoute.</sub>

<br/>

## Privado y local primero

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Privado y local primero: la puerta de enlace y el plano de control de OmniRoute se ejecutan en tu máquina. Las solicitudes se envían al proveedor ascendente seleccionado para cada solicitud; OmniRoute no añade ningún salto alojado de procesamiento de solicitudes y la telemetría está desactivada de forma predeterminada. Las credenciales se cifran en reposo con AES-256-GCM; los controles incluyen limitación del alcance de las claves de API, filtrado de IP, límites de velocidad, defensas contra la inyección de solicitudes, limpieza de encabezados ascendentes, redacción opcional de PII, errores saneados y un registro de auditoría local de SQLite. OmniRoute tiene licencia MIT y puede alojarse de forma autónoma."/>

<sub>📖 [Autorización](docs/architecture/AUTHZ_GUIDE.md) · [Medidas de protección](docs/security/GUARDRAILS.md) · [Cumplimiento](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## CLI completo, MCP y A2A

> OmniRoute incluye un cliente de línea de comandos con **91 comandos y grupos de comandos de nivel superior** (754 comandos contando los subcomandos), un **servidor MCP con 110 herramientas y 33 ámbitos**, y un **agente A2A con 6 capacidades**. Los scripts, terminales y agentes de IA pueden operar todos la misma puerta de enlace.

### Una CLI real, no solo `start`

```bash
omniroute                 # inicia la puerta de enlace y el panel (puerto 20128)
omniroute setup           # asistente guiado para la primera ejecución
omniroute repl            # chat interactivo en la terminal (/model /combo /skill /memory)
omniroute chat "hello"    # solicitud de una sola ejecución; también lee --file o --stdin
omniroute doctor          # comprueba la configuración, la base de datos, los puertos, el entorno de ejecución de Node y las dependencias nativas
```

La opción global `--output table|json|jsonl|csv` permite usar los mismos comandos desde scripts y CI.

### Modo remoto: la CLI en tu portátil, OmniRoute en un servidor

Inicia sesión una vez en un servidor remoto. La CLI lo guarda como un **contexto**, y los comandos posteriores se ejecutan contra ese servidor hasta que vuelvas a cambiar.

```bash
omniroute connect omniroute.example.com          # solicita la contraseña y guarda un token con alcance limitado como contexto
omniroute models                                 # se ejecuta contra el servidor remoto
omniroute configure codex                        # selecciona un modelo remoto y escribe un perfil local de Codex
omniroute tokens create --name ci --scope read   # crea un token más restringido para otra máquina
omniroute contexts use default                   # vuelve a cambiar al servidor local
```

| Ámbito del token | <img width="2000" height="0" alt=""> Lo que permite                                |
| ---------------- | ---------------------------------------------------------------------------------- |
| `read`           | Enumerar e inspeccionar: modelos, estado, registros y uso                          |
| `write`          | `read` más configurar y aplicar: configuración del cliente, claves y configuración |
| `admin`          | `write` más administrar: tokens, proveedores, servicios y políticas                |

Un host sin más recibe `http://` y el puerto 20128; pasa una URL completa `https://` cuando el servidor está detrás de TLS. Las rutas que pueden generar procesos permanecen limitadas al bucle local, independientemente del token.
<sub>[Guía del modo remoto](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Demostración animada de la terminal de la CLI de OmniRoute ejecutando omniroute providers list, omniroute combo list y omniroute health con datos de ejemplo, sobre un marcador con los 91 comandos y grupos de nivel superior: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate y más."/>

</div>

### Conectar un agente

Un agente, o tu propio código, puede gestionar el enrutamiento, los proveedores, las combinaciones, la caché, la compresión y la memoria mediante cualquiera de estas interfaces. Las rutas HTTP son atendidas por la puerta de enlace, de forma predeterminada en `http://localhost:20128`.

| Interfaz                     | Punto de conexión o comando | Úsalo para                                                                                              |
| ---------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------- |
| MCP mediante stdio           | `omniroute --mcp`           | Claude Desktop, Cursor y otros clientes MCP locales                                                     |
| MCP mediante Streamable HTTP | `/api/mcp/stream`           | Clientes MCP remotos: 110 herramientas, 33 ámbitos; cada llamada se escribe en el registro de auditoría |
| MCP mediante SSE             | `/api/mcp/sse`              | Clientes que todavía utilizan el transporte SSE                                                         |
| Descubrimiento A2A           | `/.well-known/agent.json`   | Tarjeta del agente: informa a otros agentes de lo que OmniRoute puede hacer                             |
| Ejecución A2A                | `POST /a2a`                 | Tareas JSON-RPC 2.0, síncronas o transmitidas mediante SSE, en las 6 capacidades                        |
| API REST                     | `/v1/*`                     | Chat, Responses, embeddings, imágenes, audio y OCR compatibles con OpenAI                               |
| Webhooks                     | `/api/webhooks`             | Eventos a Slack, Discord, Telegram o cualquier URL con firma HMAC                                       |
| CLI remota                   | `omniroute connect <host>`  | Controlar una instancia remota con tokens de acceso de alcance limitado                                 |

Las seis capacidades A2A son `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` y `list-capabilities`.

**Antes de conectarte:**

- **MCP mediante HTTP se inicia desactivado.** Actívalo con `omniroute mcp enable --transport streamable-http` o desde la página Endpoints del panel. Solo puede haber un transporte HTTP activo a la vez: `streamable-http` sirve `/api/mcp/stream`, mientras que `sse` sirve `/api/mcp/sse`.
- **A2A se inicia desactivado.** Actívalo en la página Endpoints del panel. A partir de entonces, `POST /a2a` sigue las mismas reglas de claves de API que `/v1`.
- **El MCP remoto necesita una clave adecuada.** `/api/mcp/*` solo responde al bucle local de forma predeterminada. Desde otro host, envía una clave con `manage` o `admin` (todas las herramientas), o con `mcp:connect` además de los ámbitos de las herramientas que necesites. Para las claves sin `manage`/`admin`, los ámbitos de las herramientas siempre se aplican.

```bash
# Proporciona a Claude Code el conjunto de herramientas de OmniRoute mediante MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[Servidor MCP](docs/frameworks/MCP-SERVER.md) · [Servidor A2A](docs/frameworks/A2A-SERVER.md) · [Protocolos de agentes](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Niveles de protección de rutas](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## Ahorra entre un 15 y un 95 % de tokens — automáticamente

### Cómo funciona: canalización, arquitectura y cálculo del ahorro

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="Canalización de compresión de OmniRoute: una solicitud de cliente ilustrativa de 10.000 tokens pasa por 13 motores componibles — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra y OmniGlyph— y puede llegar al proveedor con aproximadamente 1.080 tokens en el ejemplo apilado documentado. El contenido estructurado está protegido mediante salvaguardas de preservación y controles de fidelidad por paso; los modos explícitamente con pérdida o experimentales pueden transformar el contenido elegible."/>

La combinación apilada predeterminada ejecuta `RTK → Caveman`. Cuando ambos actúan sobre la misma carga útil de herramienta/contexto, los ahorros se acumulan:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Los bloques de código, las URL, el JSON y los datos estructurados están **siempre protegidos** por el motor de preservación.

> **¿Por qué usar muchos tokens cuando pocos bastan?** Cada solicitud pasa por la canalización de compresión de OmniRoute **de forma transparente**, sin cambios en el cliente. Ahora es una **pila de 13 motores componibles** que se ejecutan en orden y se combinan según cada combinación de enrutamiento, desarrollada a partir de ideas de [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ más de 90.000), [LLMLingua-2](https://github.com/microsoft/LLMLingua) y [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### La pila de 13 motores

Los motores se ejecutan en el orden de la canalización; cada uno se puede activar o desactivar y configurar de forma independiente según cada combinación:

<table>
  <tr><th align="center">#</th><th align="left">Motor</th><th align="left">Qué hace</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Elimina el contenido repetido entre turnos (direccionado por contenido, entre turnos)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Archiva bloques grandes detrás de marcadores de recuperación, que se obtienen bajo demanda</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Recorte de espacios en blanco y de URL de imágenes (línea base ligera en latencia)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Filtrado inteligente de resultados de herramientas, eliminación de duplicados y truncamiento (con conocimiento de comandos)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON con prioridad sin pérdida y compresión diagnóstica acotada para resultados de shell/parches/búsquedas/compilaciones (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Compactación tabular sin pérdida de matrices JSON (~30 %) mediante un códec <b>GCF</b> incluido en el repositorio</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Puntuación extractiva de oraciones en función de la última consulta del usuario</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Compresión de prosa basada en reglas (~65–75 % en la salida)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Resumen y envejecimiento progresivo de los turnos antiguos</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Poda semántica mediante ML a través de MobileBERT ONNX — segura para código y asíncrona</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Poda heurística de tokens con un nivel opcional de modelo pequeño (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Codificación experimental del contexto como imagen para Claude Fable 5 medido en el canal directo de Anthropic; los transformadores GPT 5.6 permanecen cerrados ante fallos hasta disponer de recibos del proveedor. Cuatro perfiles de compresión (agresivo de forma predeterminada, equilibrado, seguro para código y passthrough) (el más agresivo; activación opcional)</td></tr>
</table>

Los bloques de código, las URL y los datos estructurados se **conservan siempre** byte por byte. Los **ajustes preestablecidos de un solo clic** combinan los motores:

<table>
  <tr><th align="left">Modo</th><th align="left">Ahorro</th><th align="left"><img width="2000" height="0" alt=""> Ideal para</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15 %</td><td align="left">Valor predeterminado seguro y siempre activo</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30 %</td><td align="left">Programación diaria</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50 %</td><td align="left">Sesiones largas con muchas herramientas</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75 %</td><td align="left">Ahorro máximo</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90 %</td><td align="left">Resultados de shell/pruebas/compilaciones/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95 %</b></td><td align="left">Prompts mixtos + registros de herramientas</td></tr>
</table>

**Ejemplo real — modo Standard:**

> **Antes (69 tokens):** _"La razón por la que tu componente de React se vuelve a renderizar probablemente sea que estás creando una nueva referencia de objeto en cada ciclo de renderizado. Cuando pasas un objeto insertado directamente como prop, la comparación superficial de React lo considera un objeto diferente cada vez, lo que activa un nuevo renderizado. Te recomendaría usar useMemo para memorizar el objeto."_
>
> **Después (19 tokens):** _"Nueva referencia de objeto en cada renderizado. Prop de objeto insertado directamente = nueva referencia = nuevo renderizado. Envuélvelo en useMemo."_
>
> **La misma respuesta. Un 72 % menos de tokens. Cero pérdida de precisión.** ✅

**Ejemplo en PT-BR — modo [Troglodita](https://github.com/leninejunior/troglodita):**

> **Antes (42 tokens):** _"El problema es que el componente se vuelve a renderizar porque se crea una nueva referencia de objeto en cada ciclo de renderizado. Recomendaría usar useMemo."_
>
> **Después (12 tokens):** _"Re-render: ref. nueva en cada ciclo (objeto inline recreado). Usar `useMemo`."_
>
> **Misma respuesta. ~70 % menos tokens. Precisión técnica intacta.** ✅

<br/>

### Más allá de los motores: estilos de salida, el dial adaptativo y control por solicitud

Da forma a la respuesta, adapta el modelo a su ventana de contexto o elige un plan de compresión por solicitud.

#### Estilos de salida

| Estilo                                 | <img width="2000" height="0" alt=""> Qué hace                                            |
| -------------------------------------- | ---------------------------------------------------------------------------------------- |
| Prosa concisa                          | Elimina el relleno y las expresiones dubitativas, preservando los detalles técnicos.     |
| Menos código                           | Solicita el cambio funcional más pequeño y reutiliza el código existente.                |
| Coleta (desarrollador sénior perezoso) | Comprueba qué se puede reutilizar o eliminar y solicita una corrección de la causa raíz. |
| Tengo TDAH (acción primero)            | Comienza con la acción, enumera los pasos y termina con un siguiente paso concreto.      |
| CJK conciso (文言)                     | Usa chino clásico conciso. Disponible para `zh`.                                         |

Cada estilo tiene intensidades `lite`, `full` y `ultra`. Añade un estilo con una entrada en el registro de estilos de salida.

#### Presupuesto de contexto adaptativo

| Configuración | Opciones                                                                                                                                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Política      | `reserve-output` (predeterminada) reserva espacio para la respuesta y un margen de seguridad. `percentage` usa una parte de la ventana de contexto. `absolute` establece un objetivo fijo de tokens.                              |
| Modo          | `floor` puede escalar el plan seleccionado para ajustarlo a la ventana de contexto. `replace-autotrigger` usa el presupuesto para la escalación automática. `off` mantiene el activador automático basado en el umbral de tokens. |

#### Dónde se decide la compresión

| Orden | <img width="2000" height="0" alt=""> Origen                                          |
| ----- | ------------------------------------------------------------------------------------ |
| 1     | Encabezado de solicitud `x-omniroute-compression` reconocido                         |
| 2     | Anulación de la combinación de enrutamiento                                          |
| 3     | Perfil con nombre activo                                                             |
| 4     | Presupuesto de contexto adaptativo o activador automático basado en umbral de tokens |
| 5     | Valor predeterminado del panel de compresión                                         |
| 6     | Desactivada cuando no se aplica ningún plan                                          |

El interruptor de compresión global tiene prioridad sobre esta tabla. El encabezado de respuesta `X-OmniRoute-Compression` informa de `<mode>; source=<source>`.

[Guía de compresión](docs/compression/COMPRESSION_GUIDE.md) · [Compresión RTK](docs/compression/RTK_COMPRESSION.md) · [Motores de compresión](docs/compression/COMPRESSION_ENGINES.md)

El arnés de evaluación opcional (`npm run eval:compression`) compara la fidelidad de las respuestas y el ahorro de tokens en un corpus fijo.

<br/>

<a id="quick-start"></a>

# Inicio rápido

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="Inicio rápido de OmniRoute en seis pasos. Comprueba con node --version que tienes Node.js 22.22.2 o posterior en 22.x, o 24.x, 25.x o 26.x. Ejecuta npm install -g omniroute y, después, omniroute. Abre el panel en http://localhost:20128, establece una contraseña y conecta un proveedor. En Claves de API, crea una clave de OmniRoute y guárdala cuando se muestre. Envía un POST a /v1/chat/completions con el modelo auto. GET /v1/models muestra a qué puede acceder tu clave. Ejecuta omniroute configure codex u omniroute run claude --model auto para conectar tu herramienta de programación.">

<sub>Rango de Node.js de <code>engines.node</code> en <a href="package.json">package.json</a>. Sin una contraseña del panel no puedes añadir proveedores durante la configuración. Configuración manual de herramientas: <a href="docs/guides/CLI-INTEGRATIONS.md">Integraciones de CLI</a>.</sub>

**Primera solicitud**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Comprueba a qué modelos puede acceder tu clave**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Configuración manual de la herramienta**

```txt
URL base: http://localhost:20128/v1
Clave de API:  [la clave del Panel → Claves de API]
Modelo:        auto            (enruta entre las conexiones aptas; o elige un proveedor/modelo)
```

> [!IMPORTANT]
> **Elegir un proveedor.** Elige uno cuyos términos y cuota actuales se ajusten a tu caso de uso. Los niveles gratuitos pueden requerir registro, aprobación o un método de pago. Consulta la [Guía de niveles gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md); la disponibilidad sin clave no está garantizada y los proveedores marcados como `tos: avoid` se excluyen de `auto` de forma predeterminada.

> [!TIP]
> **Advertencias de instalación.** `npm warn ERESOLVE` y las advertencias de dependencias entre pares [no causan problemas](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Instalar con los hooks del ciclo de vida bloqueados.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> El árbol de consumidores de npm proporciona la compilación previa de SQLite, el binding wreq específico de la plataforma
> y el runtime de CPU opcional de ONNX. Si ya almacena credenciales de la CLI en el llavero del
> sistema, ejecute `omniroute runtime repair --keytar` para preparar explícitamente ese binding. Consulte [solución de problemas de la instalación de npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web y otros proveedores basados en cookies web.** El paquete npm incluye Playwright, pero no su binario de Chromium. Consulte la nota sobre [configuración de Chromium para Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) antes de realizar la primera solicitud a un proveedor web.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Otros métodos de instalación</b><br/>
      Docker, código fuente, pnpm, Arch Linux y la aplicación de escritorio.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Guía de configuración → Métodos de instalación</a> · <a href="docs/guides/DOCKER_GUIDE.md">Guía de Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>¿Algo no funciona?</b><br/>
      <code>omniroute doctor</code> comprueba la base de datos y el endpoint de estado del servidor.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Solución de problemas</a></sub>
    </td>
  </tr>
</table>

**Clientes que no pueden enviar encabezados personalizados**

OmniRoute también expone alias de compatibilidad tokenizados:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Utilice estos alias únicamente con clientes que no puedan adjuntar `Authorization: Bearer ...`. La autenticación mediante encabezado sigue siendo el modo recomendado.

<br/>

<br/>

## Más métodos de instalación — Docker, código fuente, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` sigue el SemVer estable **publicado** más alto. No sigue `main` de git. Fija `:X.Y.Z` para GitOps. Consulta [Canales de lanzamiento de Docker](docs/guides/DOCKER_GUIDE.md#release-channels). La imagen fija **`OMNIROUTE_MEMORY_MB=1024`**. Esto es suficiente para el panel y un chat ligero. Los **agentes de programación** (`POST /v1/responses` desde Claude Code, Codex, Grok, …) necesitan un heap de V8 mucho mayor o el proceso produce un `FATAL ERROR` con aproximadamente 12 GiB cuando hay dos contextos largos superpuestos. Dimensiona el contenedor por encima del heap (los búferes nativos se encuentran fuera de V8):

| <img width="2000" height="0" alt=""> Carga de trabajo | Heap (`-e OMNIROUTE_MEMORY_MB`)            | Contenedor (`--memory`) |
| ----------------------------------------------------- | ------------------------------------------ | ----------------------- |
| Panel / chat ligero                                   | `1024` (valor predeterminado de la imagen) | ≥2 g                    |
| Un agente de programación                             | `8192`                                     | ≥10 g                   |
| Dos `/v1/responses` largos simultáneos                | `10240`–`12288`                            | ≥12–16 g                |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Tabla completa: [Guía de Docker — RAM en tiempo de ejecución](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Canal de Docker de pre lanzamiento:** `diegosouzapw/omniroute:next` y
> `diegosouzapw/omniroute:next-web` siguen la rama predeterminada actual `release/v*`.
> Estas etiquetas mutables están destinadas únicamente a probar correcciones no publicadas y
> **no son compatibles con producción**. Consulta
> [Canales de lanzamiento de Docker](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

La instalación estándar con `bun install` y la instalación global (`bun install -g omniroute`) son compatibles mediante la detección del entorno de ejecución de Bun:

- **`bun:sqlite` integrado**: OmniRoute usa el controlador `bun:sqlite` integrado de Bun cuando se ejecuta bajo Bun, y recurre a `better-sqlite3` en Node.js o `sql.js`.
- **Selección automática del empaquetador Webpack en desarrollo**: El desarrollo (`bun run dev`) detecta automáticamente Bun y desactiva Turbopack en favor de Webpack para evitar incompatibilidades con enlaces nativos de V8. Las compilaciones de producción (`bun run build`) siguen `OMNIROUTE_USE_TURBOPACK` exactamente igual que en Node: Turbopack de forma predeterminada, `OMNIROUTE_USE_TURBOPACK=0` para compilar con Webpack (`Dockerfile.bun` lo expone como un `--build-arg`).
- **Dockerfile de Bun dedicado**: `Dockerfile.bun` de varias etapas para implementaciones de producción nativas de Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Instalar y ejecutar con Bun
bun install
bun run dev
```

**🛠️ Desde el código fuente**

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
# Usando flakes de Nix
nix develop
npm run dev

# O usando devbox
devbox run npm run dev
```

📖 [Guía de Docker](docs/guides/DOCKER_GUIDE.md) — perfiles de Compose, HTTPS con Caddy y túneles de Cloudflare.

**🦭 Podman**

```bash
# 1. Preparar el directorio de datos montado mediante bind
mkdir -p data

# 2. Solo Linux + Podman rootless local (nunca un cliente remoto de Podman Machine):
podman unshare chown 1000:1000 ./data

# 3. Establecer la indicación del entorno de ejecución, compilar la imagen local de Compose e iniciar
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

En macOS o Windows, Podman usa una Podman Machine remota: omite `podman unshare` y
sigue la [guía del directorio de datos específica de la topología](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Guía de Podman](contrib/podman/README.md) — compilaciones de Compose, Podman Machine y
configuración de Quadlet para Linux/systemd.

**Desarrollo local**

Ejecuta `npm ci` y después `npm run setup:dev` en el checkout del código fuente. El comando de configuración
prepara las herramientas de desarrollo revisadas, comprueba las dependencias nativas, crea o actualiza
`.env` e instala los hooks de Husky. Inicia la aplicación con `npm run dev`.

Para usar un entorno sin panel y sin interfaz gráfica, utiliza el perfil `base` de Docker (arriba) o la
[guía de Termux](docs/guides/TERMUX_GUIDE.md). La CLI y el panel web se sirven mediante el
mismo proceso en un único puerto, por lo que actualmente no existe un paquete independiente solo para la CLI.

<br/>

# OmniRoute en acción

## Guías de vídeo

Los creadores de la comunidad han publicado miles de vídeos sobre OmniRoute. Utilice la lista que coincida con lo que necesita.

### Si quieres ver a alguien configurarlo

Tutoriales recientes. Cada enlace se verificó con el punto final oEmbed de YouTube el 16 de noviembre de 2026.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Creador                                                           | lo que cubre                                                           | Publicado  | Vistas en instantánea |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------- | --------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Instale y configure OmniRoute con APIs LLM gratuito para código Claude | 2026-11-04 |                55,951 |
| [abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Conecte Claude, GPT y Gemini a OmniRoute                               | 2026-10-23 |                 1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Ejecute Hermes Agent a través de OmniRoute (en árabe)                  | 2026-11-05 |                12,711 |

### Si quieres los vídeos más vistos

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="Instagram — nick_saraev" width="160"/></a><br/><sub>#1 · nick_saraev</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="Instagram — nnapier7" width="160"/></a><br/><sub>#2 · nnapier7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="YouTube — Amidia AI & Tech" width="160"/></a><br/><sub>#3 · Amidia AI & Tecnología</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="YouTube — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · Umair Alam Chaudhry</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="Instagram — theopenstack" width="160"/></a><br/><sub>#5 · theopenstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="TikTok — migue.baena" width="160"/></a><br/><sub>#6 · migue.baena</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · milesreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automatiza</sub></td>
  </tr>
</table>

|   # | Creador <img width="2000" height="0" alt="">                                     | Plataforma     | Publicado  | Vistas conocidas |
| --: | -------------------------------------------------------------------------------- | -------------- | ---------- | ---------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18 |        3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05 |        1,454,535 |
|   3 | [Amidia AI y tecnología](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)            | YouTube        | 2026-08-21 |        1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26 |          785,126 |
|   5 | [la pila abierta](https://www.instagram.com/reel/DaSs65mMrHk/)                   | Instagram      | 2026-07-02 |          692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06 |          685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |          620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09 |          610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22 |          547,609 |
|  10 | [Nick automatiza](https://www.youtube.com/shorts/fZIBK_4fKq8)                    | YouTube cortos | 2026-07-18 |          426,596 |

Los títulos y subtítulos de los creadores son propios. Algunos prometen más que garantías OmniRoute ; las cuotas y los términos del proveedor deciden lo que realmente obtiene.

### si quieres los numeros

| Plataforma <img width="2000" height="0" alt=""> |    Vídeos | Vistas conocidas |
| ----------------------------------------------- | --------: | ---------------: |
| YouTube                                         |     2,241 |       15,777,751 |
| Instagram                                       |       620 |       17,429,503 |
| TikTok                                          |       695 |       11,867,295 |
| **Total**                                       | **3,556** |   **45,074,549** |

Instantánea del 6 de diciembre de 2026:** 3.556 vídeos únicos** (YouTube 2,241 · TikTok 695 · Instagram 620),** 45.074.549 visualizaciones conocidas** ,** 2.155 canales y perfiles** . Los duplicados se fusionan mediante URL canónico, manteniendo el recuento más alto; Los vídeos que todavía no cuentan con un recuento de vistas no se cuentan. Los tiempos de recogida varían según la plataforma.

### Si hiciste un video

**¿Hiciste un video sobre OmniRoute?** Abra un [problema](https://github.com/cheaper-inference/OmniRoute/issues/new) o una [discusión](https://github.com/cheaper-inference/OmniRoute/discussions) con el enlace y lo agregaremos aquí.

<br/>

<br/>

<div align="center">

# Comunidad y ayuda

> Todo en un solo lugar — al mantenedor, charle con la comunidad o abra un problema.

| Canal                                               | donde / como                                                                                                                           |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — sigue al mantenedor                | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                              |
| 🐙**GitHub** Siga — para lanzamientos y sugerencias | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                       |
| 💬 **Discord**                                      | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                                 |
| ✈️ **Telegram**                                     | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                                 |
| 🟢**WhatsApp — 🌍 Mundial**                         | [únete al grupo](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                                      |
| 🟢**WhatsApp — 🇧🇷 Brasil**                          | [entrar en ningún grupo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                              |
| 🌍** Sitio web**                                    | [omniruta.online](https://omniroute.online)                                                                                            |
| 🌍** Comunidad 🌍StHub OmniRoute (gratis)**         | [trozo de portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                               |
| 📦** código fuente**                                | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                               |
| 🐛** Informar un error**                            | [abrir un problema](https://github.com/cheaper-inference/OmniRoute/issues) — adjuntar salida `npm run system-info`                     |
| 🤝** Contribuir**                                   | [CONTRIBUTING.md](CONTRIBUTING.md) · [Modelo de ramificación y lanzamiento](docs/ops/BRANCHING_MODEL.md) · elige un `good first issue` |
| 💚** Apoya el proyecto**                            | [Formas de apoyar ↑](#-support-omniroute) · [Patrocinadores de GitHub](https://github.com/sponsors/diegosouzapw)                       |

</div>

---

<br/>
<br/>

## Pila tecnológica

Con qué está construido OmniRoute, según se declara en [`package.json`](package.json) en `release/v3.8.55`.

<table>
  <tr><th align="left">Capa</th><th align="left">Tecnología</th></tr>
  <tr><td nowrap><b>Entorno de ejecución</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x desde 22.22.2, y 24.x a 26.x). Bun 1.4.2 está fijado únicamente para ejecutar algunos scripts de compilación y una ruta de compatibilidad como mejor esfuerzo; no es un entorno de ejecución compatible</td></tr>
  <tr><td nowrap><b>Lenguaje</b></td><td>TypeScript 6 para la aplicación y el motor de streaming (<code>src/</code> y <code>open-sse/</code>); la CLI <code>omniroute</code> en <code>bin/</code> es JavaScript de módulos ES</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, con el kit de interfaz de usuario Keak CI incluido en el repositorio (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Base de datos</b></td><td>SQLite con registro WAL mediante better-sqlite3, con una cadena de respaldo de controladores — 178 módulos en <code>src/lib/db/</code>, 269 migraciones</td></tr>
  <tr><td nowrap><b>Memoria</b></td><td>Búsqueda de texto completo SQLite FTS5 + embeddings vectoriales cuantizados a int8 con decaimiento tipado; Qdrant opcional</td></tr>
  <tr><td nowrap><b>Esquemas</b></td><td>Zod 4 — contratos de API y validación de entrada/salida de herramientas MCP</td></tr>
  <tr><td nowrap><b>Protocolos</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 herramientas) + A2A v0.3 (JSON-RPC 2.0 + SSE) con compatibilidad de cliente con A2A v1.0</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Eventos enviados por el servidor (SSE) + puente WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Compresión</b></td><td>15 motores integrados, incluidos RTK, Caveman, LLMLingua-2 (ONNX, TinyBERT de forma predeterminada), headroom y OmniGlyph</td></tr>
  <tr><td nowrap><b>Autenticación y seguridad</b></td><td>OAuth 2.0 (PKCE) + JWT + claves de API + autenticación con alcance MCP · inicio de sesión opcional con Entra ID, OIDC y TOTP · AES-256-GCM en reposo · DOMPurify</td></tr>
  <tr><td nowrap><b>Sigilo</b></td><td>wreq-js — suplantación de huellas digitales TLS JA3 / JA4, proxy de 3 niveles</td></tr>
  <tr><td nowrap><b>Resiliencia</b></td><td>Disyuntor de circuitos del proveedor, enfriamiento de conexiones, bloqueo de modelos, retroceso exponencial, admisión adaptable</td></tr>
  <tr><td nowrap><b>Registro</b></td><td>pino — registros JSON estructurados con contexto de solicitud</td></tr>
  <tr><td nowrap><b>Pruebas</b></td><td>Ejecutor de pruebas de Node.js + Vitest + Playwright — más de 9.500 archivos de pruebas en <code>tests/</code> (unitarias, de integración, E2E, de seguridad y del ecosistema)</td></tr>
  <tr><td nowrap><b>Plataformas</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Escritorio (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — publicación en npm mediante Trusted Publishing (OIDC) e imágenes de Docker Hub durante el lanzamiento</td></tr>
  <tr><td nowrap><b>Enlaces</b></td><td><a href="https://omniroute.online">Sitio web</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Documentación

Cada archivo Markdown en [`docs/`](docs/) fuera de las traducciones está vinculado a continuación, además de los documentos que se encuentran en otras partes del repositorio (guía de contribución, registro de cambios, paquete READMEs, el archivo OpenAPI ). El índice de búsqueda es [`docs/README.md`](docs/README.md). Las traducciones a 66 idiomas están en [`docs/i18n/`](docs/i18n/README.md).

| Si usted…                                                  | <img width="2000" height="0" alt=""> Leer primero                | Luego navega                       |
| ---------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------- |
| eres nuevo en OmniRoute                                    | [Índice de documentación](docs/README.md)                        | [13 documentos](#docs-start)       |
| están implementando u operando un servidor                 | [Guía Docker](docs/guides/DOCKER_GUIDE.md)                       | [24 documentos](#docs-deploy)      |
| desea controlar cómo se enrutan las solicitudes            | [Motor combinado automático](docs/routing/AUTO-COMBO.md)         | [20 documentos](#docs-routing)     |
| desea realizar un seguimiento del gasto y la cuota         | [Seguimiento de costos y gastos](docs/guides/COST_TRACKING.md)   | [10 documentos](#docs-usage)       |
| están conectando a un proveedor específico                 | [Referencia del proveedor](docs/reference/PROVIDER_REFERENCE.md) | [33 documentos](#docs-providers)   |
| desea guardar tokens o agregar contexto                    | [Guía de compresión](docs/compression/COMPRESSION_GUIDE.md)      | [11 documentos](#docs-compression) |
| utilice una herramienta de codificación o la omniruta CLI  | [Integraciones CLI](docs/guides/CLI-INTEGRATIONS.md)             | [17 documentos](#docs-cli)         |
| están construyendo contra el API                           | [Referencia API](docs/reference/API_REFERENCE.md)                | [17 documentos](#docs-api)         |
| quieres extender OmniRoute o vigilar su tráfico            | [Mercado de complementos](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 documentos](#docs-extend)      |
| enrutar el tráfico ascendente a través de servidores proxy | [Guía de proxy](docs/ops/PROXY_GUIDE.md)                         | [6 documentos](#docs-network)      |
| están revisando la seguridad                               | [Política de seguridad](SECURITY.md)                             | [17 documentos](#docs-security)    |
| quiero entender el código                                  | [Arquitectura](docs/architecture/ARCHITECTURE.md)                | [10 documentos](#docs-internals)   |
| quiero contribuir                                          | [Contribuyendo](CONTRIBUTING.md)                                 | [25 documentos](#docs-project)     |
| están buscando notas de activos                            | [Iconos de bandera](docs/assets/flags/README.md)                 | [1 documento](#docs-records)       |

<a id="docs-start"></a>

### Si eres nuevo en OmniRoute

Instale, conecte un primer proveedor y conozca el panel. Sujeto:** Empezando** .

| Documento                                                                  | <img width="2000" height="0" alt=""> Lo que responde                                                                 | Archivo                                    |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Índice de documentación](docs/README.md)                                  | Índice navegable de todo el conjunto de documentación, agrupado por intención.                                       | `docs/README.md`                           |
| [Guía de inicio rápido](docs/getting-started/QUICK-START.md)               | Instale, conecte un proveedor elegible y apunte su IDE a OmniRoute                                                   | `docs/getting-started/QUICK-START.md`      |
| [Guía de proveedores](docs/getting-started/PROVIDERS-GUIDE.md)             | Qué es un proveedor y cómo conectar modelos AI a OmniRoute                                                           | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Guía de niveles gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md)      | Cómo funciona el acceso gratuito del proveedor y cómo combinarlo de forma responsable                                | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Guía de combinación automática](docs/getting-started/AUTO-COMBO-GUIDE.md) | Introducción para principiantes sobre cómo permitir que OmniRoute elija el modelo según la solicitud                 | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Proveedores de cookies web](docs/getting-started/WEB-COOKIE-GUIDE.md)     | Utilice un servicio AI a través de su sesión de navegador existente en lugar de una clave API                        | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Guía de autoanfitrión](docs/getting-started/SELF_HOST_GUIDE.md)           | Implementación autohospedada de cinco minutos con Docker Compose                                                     | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Guía del usuario](docs/guides/USER_GUIDE.md)                              | Proveedores, combos, integración e implementación CLI                                                                | `docs/guides/USER_GUIDE.md`                |
| [Guía de configuración](docs/guides/SETUP_GUIDE.md)                        | Cada método de instalación, configuración de la herramienta CLI, configuración MCP/A2A y ajuste del tiempo de espera | `docs/guides/SETUP_GUIDE.md`               |
| [Galería de características](docs/guides/FEATURES.md)                      | Tour visual de cada sección del tablero                                                                              | `docs/guides/FEATURES.md`                  |
| [Niveles](docs/guides/TIERS.md)                                            | Cómo se agrupan los proveedores en tres niveles económicos para el enrutamiento                                      | `docs/guides/TIERS.md`                     |
| [Solución de problemas](docs/guides/TROUBLESHOOTING.md)                    | Problemas comunes y sus soluciones, incluidas advertencias de instalación                                            | `docs/guides/TROUBLESHOOTING.md`           |
| [Guía de desinstalación](docs/guides/UNINSTALL.md)                         | Eliminación limpia para cada método de instalación                                                                   | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Si está implementando u operando un servidor

Ejecute OmniRoute en una computadora portátil, VPS, plataforma de contenedor o teléfono y configúrelo. Sujeto:** Instalar, implementar y configurar** .

| Documento <img width="2000" height="0" alt="">                               | lo que responde                                                                       | Archivo                                   |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Guía Docker](docs/guides/DOCKER_GUIDE.md)                                   | Docker run, componer perfiles, Caddy HTTPS, túneles y etiquetas de imágenes           | `docs/guides/DOCKER_GUIDE.md`             |
| [Guía Podman](contrib/podman/README.md)                                      | Podman compose e integración systemd Quadlet, notas SELinux                           | `contrib/podman/README.md`                |
| [Paquete Linux VPS sin cabeza](contrib/vps/README.md)                        | Ejecute la imagen del servidor publicada en un Linux VPS sin el escritorio            | `contrib/vps/README.md`                   |
| [ayudantes Windows](contrib/windows/README.md)                               | Haga doble clic en los scripts para ejecutar OmniRoute desde una fuente Windows       | `contrib/windows/README.md`               |
| [Implementación VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                         | Implementación VM + nginx + Cloudflare, de extremo a extremo                          | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Implementación de Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)              | Implementar en Fly.io con almacenamiento persistente                                  | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Implementación de Kubernetes](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)      | Personalice superposiciones para k3 y k8, además de un gráfico Helm                   | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Modo sin cabeza](docs/guides/HEADLESS.md)                                   | Ejecute solo el proxy `/v1/*` sin el panel                                            | `docs/guides/HEADLESS.md`                 |
| [Guía de escritorio Electron](docs/guides/ELECTRON_GUIDE.md)                 | Aplicación de escritorio para Windows, macOS y Linux                                  | `docs/guides/ELECTRON_GUIDE.md`           |
| [fuente de la aplicación Electron](electron/README.md)                       | Cómo se construye y empaqueta el contenedor de escritorio                             | `electron/README.md`                      |
| [Guía Termux](docs/guides/TERMUX_GUIDE.md)                                   | Ejecute OmniRoute como servidor sin cabeza en Android                                 | `docs/guides/TERMUX_GUIDE.md`             |
| [Guía PWA](docs/guides/PWA_GUIDE.md)                                         | Instale el panel como una aplicación web progresiva                                   | `docs/guides/PWA_GUIDE.md`                |
| [Local Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)                  | OmniRoute en Docker con Ollama ejecutándose en el host                                | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Corredor modelo Docker](docs/guides/DOCKER_MODEL_RUNNER.md)                 | Utilice Docker Model Runner como proveedor local                                      | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Contenedor de inicio de sesión del navegador](docker/vnc-browser/README.md) | Navegador aislado para proveedores que necesitan un inicio de sesión web interactivo  | `docker/vnc-browser/README.md`            |
| [Modo remoto](docs/guides/REMOTE-MODE.md)                                    | Conduzca un OmniRoute remoto desde su computadora portátil CLI con tokens con alcance | `docs/guides/REMOTE-MODE.md`              |
| [Guía de túneles](docs/ops/TUNNELS_GUIDE.md)                                 | Exponer el servidor local públicamente a través de túneles.                           | `docs/ops/TUNNELS_GUIDE.md`               |
| [Configuración de producción Redis](docs/ops/REDIS_PRODUCTION_CONFIG.md)     | Redis opcional para cachés, afinidad y configuraciones de múltiples instancias        | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Guía de base de datos](docs/ops/DATABASE_GUIDE.md)                          | Esquemas, migraciones y operaciones de bases de datos.                                | `docs/ops/DATABASE_GUIDE.md`              |
| [tiempo de ejecución SQLite](docs/ops/SQLITE_RUNTIME.md)                     | Cómo se resuelve el controlador SQLite al inicio                                      | `docs/ops/SQLITE_RUNTIME.md`              |
| [Variables de entorno](docs/reference/ENVIRONMENT.md)                        | Cada variable `.env` y su valor predeterminado                                        | `docs/reference/ENVIRONMENT.md`           |
| [Banderas de características](docs/reference/FEATURE_FLAGS.md)               | Alternancias en tiempo de ejecución y cómo cambiarlas                                 | `docs/reference/FEATURE_FLAGS.md`         |
| [Autenticación de gestión](docs/guides/MANAGEMENT-AUTH.md)                   | Las cuatro familias de credenciales que pueden autorizar rutas de gestión             | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Guía i18n](docs/guides/I18N.md)                                             | Soporte para 67 idiomas, flujo de trabajo de traducción y RTL                         | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Si desea controlar cómo se enrutan las solicitudes

Combos, estrategias, respaldos y los tres mecanismos de resiliencia. Sujeto:** Enrutamiento, combos y resiliencia** .

| Documento <img width="2000" height="0" alt="">                                        | lo que responde                                                                                         | Archivo                                         |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Motor combinado automático](docs/routing/AUTO-COMBO.md)                              | Factores de puntuación, estrategias, paquetes de modos y autocuración.                                  | `docs/routing/AUTO-COMBO.md`                    |
| [Enrutamiento de suscripción primero](docs/routing/SUBSCRIPTION_LADDER.md)            | Prefiere conexiones incluidas en el plan antes que conexiones pagas                                     | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                  | Rechazar cualquier objetivo que no sea verificablemente gratuito                                        | `docs/routing/STRICT_ZERO_COST.md`              |
| [Motor de cuota compartida](docs/routing/QUOTA_SHARE.md)                              | Dividir la cuota basada en el tiempo de una cuenta compartida entre claves                              | `docs/routing/QUOTA_SHARE.md`                   |
| [Preferencia de conexión de clave API](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | Dirija cada proyecto a su propia cuenta principal con respaldo                                          | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Lista allow/deny de exposición del modelo](docs/routing/MODEL_EXPOSURE_LIST.md)      | Seleccionar qué modelos anuncia `/v1/models`                                                            | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Modelo de inteligencia](docs/routing/MODEL_INTELLIGENCE.md)                          | Señal de calidad ELO de origen público utilizada por el enrutamiento                                    | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Enrutamiento de razonamiento](docs/routing/REASONING_ROUTING.md)                     | Reglas que encaminan las necesidades del razonamiento.                                                  | `docs/routing/REASONING_ROUTING.md`             |
| [Repetición de razonamiento](docs/routing/REASONING_REPLAY.md)                        | Reproducir contenido de razonamiento a proveedores que lo requieran en turnos de seguimiento.           | `docs/routing/REASONING_REPLAY.md`              |
| [Enrutamiento determinista](docs/routing/DETERMINISTIC_ROUTING.md)                    | Estrategias deterministas para la entrada autohospedada                                                 | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Entrada OpenAI autohospedada](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)              | Enrute `/v1/chat/completions` a sus propios servidores compatibles con OpenAI                           | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Turnos vacíos válidos](docs/routing/EMPTY_TURNS.md)                                  | Cómo se conservan los giros del asistente sin texto visible                                             | `docs/routing/EMPTY_TURNS.md`                   |
| [Modo Caos](docs/guides/CHAOS-MODE.md)                                                | Enviar una tarea a varios proveedores a la vez                                                          | `docs/guides/CHAOS-MODE.md`                     |
| [Pensando en el presupuesto](docs/guides/THINKING_BUDGET.md)                          | Reescribir los parámetros de pensamiento y razonamiento del cliente en su camino hacia los proveedores. | `docs/guides/THINKING_BUDGET.md`                |
| [Guía de resiliencia](docs/architecture/RESILIENCE_GUIDE.md)                          | Disyuntor, enfriamiento de conexión y bloqueo de modelo                                                 | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Enrutamiento adaptable](docs/architecture/ADAPTIVE_ROUTING.md)                       | Enrutamiento de eventos, comentarios de calidad y explicabilidad.                                       | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Carriles de admisión](docs/architecture/admission-lanes.md)                          | Los dos sistemas de carriles, qué puertas cada uno y dónde informan.                                    | `docs/architecture/admission-lanes.md`          |
| [Política de enrutamiento](docs/OMNIROUTE_ROUTING_POLICY.md)                          | Orden en el que se aplican las reglas de asignación, estado, cuota y latencia                           | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Conmutación por error del proveedor](docs/OMNIROUTE_PROVIDER_FAILOVER.md)            | Cómo se clasifican los fallos antes de tomar decisiones de reintento                                    | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Traspaso de asignación](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                        | Asignación versus cuota de proveedor                                                                    | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Si desea realizar un seguimiento del gasto y la cuota

Estimación de costos, seguimiento de cuotas, presupuestos de equipo y datos de nivel gratuito. Sujeto:** Uso, cuota y costo** .

| Documento <img width="2000" height="0" alt="">                                      | lo que responde                                                                          | Archivo                                    |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Seguimiento de costos y gastos](docs/guides/COST_TRACKING.md)                      | Cómo se estima, registra y reporta el costo de la solicitud                              | `docs/guides/COST_TRACKING.md`             |
| [Uso, cuota y gasto](docs/guides/USAGE_QUOTA_GUIDE.md)                              | Análisis de uso, tarjetas de cuota y límites por clave                                   | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Centros de costos del equipo](docs/guides/TEAM_COST_CENTERS.md)                    | Claves de grupo bajo un mismo propietario de facturación con presupuestos compartidos    | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Plantillas clave](docs/guides/KEY-TEMPLATES.md)                                    | Instantáneas reutilizables y sin secretos de la configuración de la clave API            | `docs/guides/KEY-TEMPLATES.md`             |
| [Informes de entrada en caché](docs/ops/CACHED_INPUT_REPORTING.md)                  | Cómo se muestran los tokens de lectura de caché en los análisis                          | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Telemetría de cuotas](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                           | Telemetría de cuotas de proveedores versus contabilidad                                  | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Niveles gratuitos y presupuesto de tokens gratuitos](docs/reference/FREE_TIERS.md) | 33 pools con cuota publicada y 343 filas de catálogo con acceso gratuito                 | `docs/reference/FREE_TIERS.md`             |
| [Clasificaciones de proveedores gratuitas](docs/guides/FREE_PROVIDER_RANKINGS.md)   | Clasificaciones de Arena ELO y confiabilidad del tráfico real para proveedores gratuitos | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitoreo y observabilidad](docs/ops/MONITORING_GUIDE.md)                          | Puntos finales de salud, métricas y registros                                            | `docs/ops/MONITORING_GUIDE.md`             |
| [Navegación de seguimiento y costes](docs/architecture/MONITORING_SECTIONS.md)      | Estructura de las páginas de seguimiento y costes.                                       | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Si está conectando un proveedor específico

Catálogo de proveedores más guías para proveedores con configuración especial. Sujeto:** Proveedores** .

| Documento <img width="2000" height="0" alt="">                                               | lo que responde                                                                                       | Archivo                                            |
| -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Referencia del proveedor](docs/reference/PROVIDER_REFERENCE.md)                             | Catálogo generado de cada proveedor registrado.                                                       | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Proveedores eliminados](docs/reference/REMOVED_PROVIDERS.md)                                | Proveedores eliminados a petición de su operador                                                      | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Manifiesto del complemento del proveedor](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)       | Manifiesto de capacidad del proveedor seguro para JSON                                                | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Código Claude (OAuth)](docs/providers/CLAUDE_CODE.md)                                       | Sirve modelos Claude a través de una cuenta de Código Claude                                          | `docs/providers/CLAUDE_CODE.md`                    |
| [Token de configuración del código Claude](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)        | Conéctese con un token `claude setup-token`                                                           | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [web Claude](docs/providers/CLAUDE_WEB.md)                                                   | Solicitudes en formato OpenAI a través de una sesión autenticada de claude.ai                         | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT web (Codex)](docs/providers/CHATGPT_WEB.md)                                         | Puente Codex Respuestas gira a través de ChatGPT Web                                                  | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Perfil CDP persistente web](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)              | Reutilizar un perfil persistente de Chrome DevTools                                                   | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Proveedor de servidor de aplicaciones Codex](docs/guides/CODEX-APP-SERVER-PROVIDER.md)      | Las dos formas de usar OpenAI Codex a través de OmniRoute                                             | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                           | Proveedor experimental Copilot y sus advertencias políticas                                           | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                      | Solicitudes en formato OpenAI a través de Microsoft 365 Copilot                                       | `docs/providers/COPILOT-M365.md`                   |
| [clave Cursor API y CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                           | Ponga Cursor detrás de OmniRoute sin una sesión IDE                                                   | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor en Docker](docs/providers/CURSOR-DOCKER.md)                                          | Configuración del proveedor Cursor cuando OmniRoute se ejecuta en un contenedor                       | `docs/providers/CURSOR-DOCKER.md`                  |
| [generación de imágenes Cursor](docs/providers/CURSOR_IMAGE.md)                              | imágenes del plan Cursor en `/v1/images/generations`                                                  | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed en Docker](docs/providers/ZED-DOCKER.md)                                                | Importación de cuenta Zed cuando OmniRoute se ejecuta en un contenedor                                | `docs/providers/ZED-DOCKER.md`                     |
| [incorporación Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                           | Conecte cuentas Google One AI (Antigravity)                                                           | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [configuración Kiro](docs/guides/KIRO_SETUP.md)                                              | Agregar cuentas Kiro (asistente de codificación alojado en AWS)                                       | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                                 | Configurar el relé compatible con AgentRouter Anthropic                                               | `docs/providers/AGENTROUTER.md`                    |
| [familias Alibaba y Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)                  | Cómo se dividen las familias de proveedores Alibaba y Qwen                                            | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                           | Ruta a través de los puntos finales Azure, LMSYS y Perplexity de ChatPlayground                       | `docs/providers/CHATPLAYGROUND.md`                 |
| [Ruta del demonio](docs/providers/DEMON_ROUTE.md)                                            | Puerta de enlace compatible con OpenAI alojada externamente                                           | `docs/providers/DEMON_ROUTE.md`                    |
| [Código MiniMax](docs/providers/MINIMAX_CODE.md)                                             | Enrutar el chat a través del portal de suscripción administrado MiniMax                               | `docs/providers/MINIMAX_CODE.md`                   |
| [Réplica y cerebro](docs/providers/REPLICATE-CEREBRIUM.md)                                   | Proveedores de chat agregados desde el directorio Free-LLM                                            | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Construir medios OAuth](docs/providers/grok-cli-media.md)                              | Imágenes, vídeo y voz a través de una conexión Grok Build                                             | `docs/providers/grok-cli-media.md`                 |
| [generación de imágenes Grok](docs/guides/GROK_IMAGES.md)                                    | imágenes Grok en `/v1/images/generations`                                                             | `docs/guides/GROK_IMAGES.md`                       |
| [entrada de imagen ZCode](docs/ops/ZCODE_IMAGES.md)                                          | Bloques de imágenes nativos para el ejecutor ZCode                                                    | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude](docs/DEVIN_CLAUDE_BRIDGE.md)                                                  | Ejecute el tiempo de ejecución del código Claude real a través del punto final Anthropic de OmniRoute | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal nativo APIs](docs/integrations/FAL_NATIVE.md)                                           | Optar por fal modelo multimodal APIs                                                                  | `docs/integrations/FAL_NATIVE.md`                  |
| [Nodos JSON API personalizados](docs/guides/CUSTOM_JSON_API.md)                              | Conecte puntos finales JSON que no hablen el formato OpenAI                                           | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importar proveedores desde CSV o JSON](docs/providers/CSV-IMPORT.md)                        | Cree muchas conexiones de clave API desde un archivo                                                  | `docs/providers/CSV-IMPORT.md`                     |
| [Extensión de sincronización de sesión del navegador](docs/guides/SESSION-SYNC-EXTENSION.md) | Mantenga sincronizadas las sesiones del proveedor web                                                 | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Fuente de la extensión de sincronización de sesión](contrib/session-sync/README.md)         | Extensión de Chrome y puente loopback que sincroniza las cookies de sesión                            | `contrib/session-sync/README.md`                   |
| [Validar un modelo personalizado](docs/guides/MODEL-VALIDATION.md)                           | `omniroute models test-add` antes de agregar un modelo                                                | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Si desea guardar tokens o agregar contexto

Motores de compresión rápidos, fuentes de contexto y memoria persistente. Sujeto:** Compresión, contexto y memoria.** .

| Documento <img width="2000" height="0" alt="">                                      | lo que responde                                                               | Archivo                                          |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------ |
| [Guía de compresión](docs/compression/COMPRESSION_GUIDE.md)                         | Modos, activadores y proceso de compresión proactiva                          | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Motores de compresión](docs/compression/COMPRESSION_ENGINES.md)                    | Contratos de motores, tuberías apiladas y superficies dashboard/API/MCP       | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Compresión RTK](docs/compression/RTK_COMPRESSION.md)                               | Compresión de salida de comando, filtros y recuperación de salida sin formato | `docs/compression/RTK_COMPRESSION.md`            |
| [Formato de reglas de compresión](docs/compression/COMPRESSION_RULES_FORMAT.md)     | Esquemas de paquete de reglas JSON para Caveman y RTK                         | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Paquetes de idiomas de compresión](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Detección de idioma y creación de paquetes de reglas de Caveman               | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Compresión extendida](docs/compression/EXTENDING_COMPRESSION.md)                   | Agregue su propio motor o suba al proceso                                     | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Edición de contexto delegada](docs/compression/CONTEXT_EDITING.md)                 | Gestión de contexto exclusiva de Claude delegada a Anthropic                  | `docs/compression/CONTEXT_EDITING.md`            |
| [Memoria](docs/frameworks/MEMORY.md)                                                | Memoria conversacional persistente con FTS5 y vectores.                       | `docs/frameworks/MEMORY.md`                      |
| [Contexto del corpus local](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)                | Exponer un directorio aprobado de archivos de texto como contexto             | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [contexto Notion](docs/frameworks/NOTION_CONTEXT.md)                                | Utilice un espacio de trabajo Notion como fuente de contexto                  | `docs/frameworks/NOTION_CONTEXT.md`              |
| [contexto Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                            | Utilice una bóveda Obsidian como fuente de contexto                           | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Si utiliza una herramienta de codificación o la omniruta CLI

Configure la codificación CLIs y los editores, y use el comando `omniroute`. Sujeto:** Herramientas CLI y agentes de codificación.** .

| Documento <img width="2000" height="0" alt="">                                   | lo que responde                                                             | Archivo                                       |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------- |
| [Integraciones CLI](docs/guides/CLI-INTEGRATIONS.md)                             | `setup-*`, `configure` y `run` para cada herramienta compatible             | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Referencia de herramientas CLI](docs/reference/CLI-TOOLS.md)                    | Notas de configuración por herramienta para codificar CLIs y editores       | `docs/reference/CLI-TOOLS.md`                 |
| [Configuración del código Claude](docs/guides/CLAUDE-CODE-CONFIGURATION.md)      | Apuntar código Claude a un OmniRoute local o remoto                         | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [configuración Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)                | Utilice Codex CLI con OmniRoute como backend                                | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [integración OpenCode](docs/frameworks/OPENCODE.md)                              | Cómo lee OpenCode el catálogo de OmniRoute                                  | `docs/frameworks/OPENCODE.md`                 |
| [complemento OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                     | Instalar y configurar `@omniroute/opencode-plugin-v2`                       | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [paquete opencode-plugin-v2](@omniroute/opencode-plugin-v2/README.md)            | Paquete README para el complemento OpenCode v2                              | `@omniroute/opencode-plugin-v2/README.md`     |
| [paquete de complemento de código abierto](@omniroute/opencode-plugin/README.md) | Paquete README para el complemento OpenCode v1                              | `@omniroute/opencode-plugin/README.md`        |
| [paquete de proveedor de código abierto](@omniroute/opencode-provider/README.md) | Generador de configuración heredado para OpenCode                           | `@omniroute/opencode-provider/README.md`      |
| [identidad de sesión OpenCode](docs/reference/OPENCODE-SESSION-IDENTITY.md)      | Cómo se mantienen los identificadores de conversación OpenCode entre turnos | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [Código VS Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)            | Modelos OmniRoute en el selector de chat Copilot nativo del código VS       | `docs/guides/VSCODE-COPILOT.md`               |
| [Compañero CLI](docs/guides/CLI-COMPANION.md)                                    | Compañero de panel de solo copia para el CLI                                | `docs/guides/CLI-COMPANION.md`                |
| [catalogo de modelos CLI](docs/guides/CLI-MANUAL-MODELS.md)                      | Leer el catálogo y gestionar los metadatos del modelo manual desde el CLI   | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [contratos de lanzamiento CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)              | Manifiesto compartido para CLI ids, lanzamiento y configuración             | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [pruebas de humo CLI](docs/guides/CLI-SMOKE-TESTS.md)                            | Arnés aislado para codificación instalada CLIs                              | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [vistas previas de configuración CLI](docs/security/CLI-CONFIGURATION.md)        | Cómo se autorizan las vistas previas y escrituras de configuración          | `docs/security/CLI-CONFIGURATION.md`          |
| [token de identificación de máquina CLI](docs/security/CLI_TOKEN.md)             | Cómo los comandos CLI se autentican en el API de administración local       | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Si estás construyendo contra el API

HTTP API, OpenAPI, MCP, A2A, ACP y agentes en la nube. Sujeto:** protocolos APIs y agente** .

| Documento <img width="2000" height="0" alt="">                                     | lo que responde                                                         | Archivo                                    |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| [Referencia API](docs/reference/API_REFERENCE.md)                                  | Superficie `/v1` pública y los puntos finales de gestión más utilizados | `docs/reference/API_REFERENCE.md`          |
| [especificación OpenAPI](docs/openapi.yaml)                                        | Especificación OpenAPI 3.1 legible por máquina                          | `docs/openapi.yaml`                        |
| [compatibilidad OpenAI](docs/reference/OPENAI_COMPATIBILITY.md)                    | El cliente con forma de OpenAI API en `/v1`                             | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Runbook de incrustaciones](docs/reference/EMBEDDINGS.md)                          | Notas del operador para `POST /v1/embeddings`                           | `docs/reference/EMBEDDINGS.md`             |
| [Ejemplos de código de inicio rápido](examples/quickstart/README.md)               | Copiar y pegar scripts de Python, Node.js, PHP y cURL                   | `examples/quickstart/README.md`            |
| [Estrategia de backend de retransmisión](docs/reference/RELAY_BACKEND_STRATEGY.md) | Los tres modos de retransmisión para `/api/v1/relay/chat/completions`   | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Solución de problemas del relé](docs/reference/RELAY_TROUBLESHOOTING.md)          | Problemas de retransmisión Vercel, Deno y Cloudflare                    | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Guía del servidor MCP](docs/frameworks/MCP-SERVER.md)                             | Instalación, transportes y la referencia de 110 herramientas.           | `docs/frameworks/MCP-SERVER.md`            |
| [MCP Servidor README](open-sse/mcp-server/README.md)                               | 110 herramientas MCP, configuraciones IDE, clientes Python/TS/Go        | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                              | Integración del servidor MCP de documento a Markdown                    | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Índice de integraciones](docs/integrations/README.md)                             | Servicios y herramientas externos que se integran con OmniRoute         | `docs/integrations/README.md`              |
| [Guía del servidor A2A](docs/frameworks/A2A-SERVER.md)                             | Tarjeta de agente, tareas, habilidades y streaming.                     | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Servidor README](src/lib/a2a/README.md)                                       | Protocolo JSON-RPC 2.0, gestión de habilidades y tareas.                | `src/lib/a2a/README.md`                    |
| [Guía de protocolos de agentes](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)          | Cuándo utilizar A2A, ACP o agentes en la nube                           | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                      | Registro de protocolo de cliente de agente y lanzadores CLI             | `docs/frameworks/ACP.md`                   |
| [Agentes de la nube](docs/frameworks/CLOUD_AGENT.md)                               | Orquestar Codex Cloud, Cursor, Devin y Jules                            | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                      | Redirigir el tráfico HTTPS del agente IDE a través de OmniRoute         | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Si quieres ampliar OmniRoute o vigilar su tráfico

Complementos, habilidades, servicios integrados, webhooks, exportaciones y estudios. Sujeto:** Extender y observar** .

| Documento <img width="2000" height="0" alt="">                                | lo que responde                                                     | Archivo                                  |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------- |
| [Mercado de complementos](docs/frameworks/PLUGIN_MARKETPLACE.md)              | Complementos de servidor autónomos y cómo instalarlos               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [Sistema de complementos CLI](docs/frameworks/PLUGINS.md)                     | Amplíe el `omniroute` CLI con complementos `omniroute-cmd-*`        | `docs/frameworks/PLUGINS.md`             |
| [Complemento SDK](docs/frameworks/PLUGIN_SDK.md)                              | Referencia del complemento API                                      | `docs/frameworks/PLUGIN_SDK.md`          |
| [Ejemplo de complemento Langfuse](examples/plugins/langfuse/README.md)        | Emitir seguimientos de Langfuse para cada finalización de ruta      | `examples/plugins/langfuse/README.md`    |
| [Marco de habilidades](docs/frameworks/SKILLS.md)                             | Capacidades reutilizables para modelos y operadores.                | `docs/frameworks/SKILLS.md`              |
| [Catálogo de habilidades del agente](docs/frameworks/AGENT-SKILLS.md)         | Archivos SKILL.md que enseñan a los agentes a usar OmniRoute        | `docs/frameworks/AGENT-SKILLS.md`        |
| [Servicios integrados](docs/frameworks/EMBEDDED-SERVICES.md)                  | Herramientas sidecar que OmniRoute instala y supervisa              | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Motores de enrutador](docs/architecture/ROUTER_BACKENDS.md)                  | Contrato para backends nativos, Bifrost, CLIProxy y otros           | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Ganchos web](docs/frameworks/WEBHOOKS.md)                                    | webhooks HTTP en eventos de plataforma                              | `docs/frameworks/WEBHOOKS.md`            |
| [Exportación de registros](docs/frameworks/LOG-EXPORT.md)                     | Exportación continua de registros de llamadas a tiendas de análisis | `docs/frameworks/LOG-EXPORT.md`          |
| [evaluaciones](docs/frameworks/EVALS.md)                                      | Enrutamiento de referencia y calidad del modelo                     | `docs/frameworks/EVALS.md`               |
| [inspector de tráfico](docs/frameworks/TRAFFIC_INSPECTOR.md)                  | Depurador de tráfico HTTPS compatible con LLM                       | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Estudio de juegos infantiles](docs/frameworks/PLAYGROUND_STUDIO.md)          | El patio de juegos del tablero                                      | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Estudio de herramientas de búsqueda](docs/frameworks/SEARCH_TOOLS_STUDIO.md) | Búsqueda web y recuperación de proveedores en un solo estudio       | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                             | Superposición de catálogo de modelo gratuito firmado y habilitado   | `docs/frameworks/RADAR.md`               |
| [Gamificación](docs/frameworks/GAMIFICATION.md)                               | XP local, rachas y tablas de clasificación.                         | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Si dirige el tráfico ascendente a través de servidores proxy

Proxies salientes, grupos de proxy y controles de salida. Sujeto:** Proxies y red** .

| Documento <img width="2000" height="0" alt="">                               | lo que responde                                                     | Archivo                              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------ |
| [Guía de proxy](docs/ops/PROXY_GUIDE.md)                                     | Proxies HTTP, HTTPS y SOCKS5 para tráfico ascendente                | `docs/ops/PROXY_GUIDE.md`            |
| [Importación masiva de proxy con nombre](docs/ops/PROXY_BULK_IMPORT.md)      | Pegue muchos proxies con nombre a la vez                            | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Tráfico de carga útil de proxy](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)          | Contadores de carga útil de carga y descarga por proxy              | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Configuración del núcleo de proxy local](docs/routing/PROXY_CORE_CONFIG.md) | Generar una configuración central local a partir de una suscripción | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Proxies gratuitos API](docs/reference/FREE_PROXIES_API.md)                  | El grupo de proxy gratuito seleccionado y su API                    | `docs/reference/FREE_PROXIES_API.md` |
| [Política familiar de salida IP](docs/security/EGRESS_POLICY.md)             | Forzar IPv4 o IPv6 por proxy                                        | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Si estás revisando la seguridad

Autenticación, barreras de seguridad, endurecimiento y cadena de suministro. Sujeto:** Seguridad y cumplimiento** .

| Documento <img width="2000" height="0" alt="">                                    | lo que responde                                                                   | Archivo                                   |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------- |
| [Política de seguridad](SECURITY.md)                                              | Informes de vulnerabilidad y versiones compatibles                                | `SECURITY.md`                             |
| [Barandillas](docs/security/GUARDRAILS.md)                                        | PII, inyección rápida y barandillas de modalidad                                  | `docs/security/GUARDRAILS.md`             |
| [Postura de autenticación de inferencia](docs/security/INFERENCE_AUTH_POSTURE.md) | Cómo se controlan los puntos finales `/v1/models` y de inferencia                 | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Guía de autorización](docs/architecture/AUTHZ_GUIDE.md)                          | Canal de autorización cerrado ante fallos y consciente de la ruta                 | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Niveles de guardia de ruta](docs/security/ROUTE_GUARD_TIERS.md)                  | Los tres niveles de protección para las rutas de gestión                          | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](docs/security/ENTRA_SSO.md)                                        | Microsoft Entra tokens ID para el cliente API                                     | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                     | ¿Qué orígenes de navegador pueden leer las respuestas?                            | `docs/security/CORS.md`                   |
| [Cumplimiento y auditoría](docs/security/COMPLIANCE.md)                           | Registros de auditoría de acciones administrativas y de proveedores.              | `docs/security/COMPLIANCE.md`             |
| [Guía sigilosa](docs/security/STEALTH_GUIDE.md)                                   | manejo de huellas dactilares TLS y encabezado                                     | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY descifrar](docs/security/MITM-TPROXY-DECRYPT.md)                     | Captura transparente para CLIs que ignora la configuración del proxy              | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Detección de prohibición](docs/security/BAN_DETECTION.md)                        | Detectar prohibiciones de cuentas por errores ascendentes                         | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                               | El filtro de contenido basado en palabras clave en el agente enrutador ascendente | `docs/security/AGENTROUTER_WAF.md`        |
| [Sanitización de errores](docs/security/ERROR_SANITIZATION.md)                    | Mantenga los seguimientos de la pila fuera de las respuestas                      | `docs/security/ERROR_SANITIZATION.md`     |
| [Credenciales públicas](docs/security/PUBLIC_CREDS.md)                            | Cómo se integran los valores OAuth públicos ascendentes                           | `docs/security/PUBLIC_CREDS.md`           |
| [cadena de suministro](docs/security/SUPPLY_CHAIN.md)                             | Puertas de procedencia e integridad para npm y Docker                             | `docs/security/SUPPLY_CHAIN.md`           |
| [Hallazgos de Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)                   | Certificación del mantenedor para los hallazgos de la cadena de suministro        | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [línea base de seguridad LTS](docs/security/LTS_SECURITY_BASELINE.md)             | Preparación de seguridad para la línea LTS v3.9.x                                 | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Si quieres entender el código.

Cómo se construye el sistema y cómo cambiarlo. Sujeto:** Arquitectura e interiores** .

| Documento <img width="2000" height="0" alt="">                                  | lo que responde                                                  | Archivo                                             |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------- |
| [Arquitectura](docs/architecture/ARCHITECTURE.md)                               | Arquitectura del sistema, flujo de datos e componentes internos. | `docs/architecture/ARCHITECTURE.md`                 |
| [Documentación de código base](docs/architecture/CODEBASE_DOCUMENTATION.md)     | Tutorial de lo que existe en el repositorio.                     | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Mapa del repositorio](docs/architecture/REPOSITORY_MAP.md)                     | Dónde vive cada parte del código                                 | `docs/architecture/REPOSITORY_MAP.md`               |
| [arquitectura abierta](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                | El espacio de trabajo del motor de streaming                     | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Escenarios de modificación](docs/architecture/MODIFICATION_SCENARIOS.md)       | Recetas paso a paso para cambios comunes                         | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Sistema de diseño](docs/architecture/DESIGN_SYSTEM.md)                         | Identidad visual y el kit UI vendido.                            | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Límite de persistencia ADR](docs/architecture/persistence-backend-boundary.md) | Persistencia conectable detrás de `src/lib/db/`                  | `docs/architecture/persistence-backend-boundary.md` |
| [Decisiones de grupo](docs/architecture/cluster-decisions.md)                   | Propuesta de perfiles sidecar opcionales                         | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternativas](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)       | Comparación de funciones con otros enrutadores de código abierto | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramas](docs/diagrams/README.md)                                            | Fuentes de sirena y SVGs exportada.                              | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Si quieres contribuir

Cómo llega el trabajo al proyecto y cómo se recortan las liberaciones. Sujeto:** Contribuciones, calidad y lanzamientos** .

| Documento <img width="2000" height="0" alt="">                                     | lo que responde                                                        | Archivo                                          |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------ |
| [Contribuyendo](CONTRIBUTING.md)                                                   | Configuración y pautas de desarrollo.                                  | `CONTRIBUTING.md`                                |
| [Código de conducta](CODE_OF_CONDUCT.md)                                           | Pacto del colaborador                                                  | `CODE_OF_CONDUCT.md`                             |
| [Registro de cambios](CHANGELOG.md)                                                | Historial de lanzamientos por versión                                  | `CHANGELOG.md`                                   |
| [Hoja de ruta](ROADMAP.md)                                                         | Hitos planificados hasta v3.9.0 LTS y posteriores                      | `ROADMAP.md`                                     |
| [Entorno de desarrollador](docs/DEVELOPER-ENVIRONMENT.md)                          | Comportamiento local `.env` y secretos durante el desarrollo.          | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Contribución camino dorado](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                 | El bucle de desarrollo confiable más pequeño para un PR                | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Modelo de ramificación y lanzamiento](docs/ops/BRANCHING_MODEL.md)                | Dónde apunta PRs y qué significan `main` y etiquetas                   | `docs/ops/BRANCHING_MODEL.md`                    |
| [Aislamiento del árbol de trabajo](docs/ops/WORKTREE_ISOLATION.md)                 | Un árbol de trabajo y una rama por tarea                               | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Reglas duras](docs/ops/HARD_RULES_DETAIL.md)                                      | Texto completo y justificación de las reglas estrictas del proyecto.   | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Protección de rama para principal](docs/ops/BRANCH_PROTECTION_MAIN.md)            | Configuraciones de protección requeridas                               | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Cola omnidireccional](docs/ops/OMNI_QUEUE.md)                                     | La cola de fusión propia del proyecto.                                 | `docs/ops/OMNI_QUEUE.md`                         |
| [Fusionar el runbook del tren](docs/ops/MERGE_TRAIN.md)                            | Cola de fusión y procedimiento de tren de fusión manual                | `docs/ops/MERGE_TRAIN.md`                        |
| [Cola de integración de retransmisión](docs/ops/RELAY_INTEGRATION_QUEUE.md)        | Regla de cola de inclusión voluntaria para integraciones precompuestas | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Puertas de calidad](docs/architecture/QUALITY_GATES.md)                           | Cada puerta de calidad CI                                              | `docs/architecture/QUALITY_GATES.md`             |
| [Guía de control de calidad](docs/ops/QUALITY_GATE_PLAYBOOK.md)                    | Guía de evaluación y replicación del sistema de puertas.               | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Contrato de evidencia de calidad](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Formato versionado del informe de aceptación de lanzamiento            | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Plan de cobertura](docs/ops/COVERAGE_PLAN.md)                                     | Estrategia de cobertura de prueba                                      | `docs/ops/COVERAGE_PLAN.md`                      |
| [Advertencias de compilación](docs/ops/BUILD_WARNINGS.md)                          | Advertencias de compilación esperadas y solución de problemas Bun      | `docs/ops/BUILD_WARNINGS.md`                     |
| [Lista de verificación de liberación](docs/ops/RELEASE_CHECKLIST.md)               | Pasos de validación previos al lanzamiento                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Liberación-verde](docs/ops/RELEASE_GREEN.md)                                      | Mantenga la cola y la rama de liberación en verde                      | `docs/ops/RELEASE_GREEN.md`                      |
| [Estrategia de lanzamiento](docs/ops/RELEASE_STRATEGY.md)                          | carril LTS, canales y etiquetas                                        | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                                     | Lista de verificación de decisiones del mantenedor al final de v3.8.59 | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Línea base de desempeño](docs/ops/PERF_BASELINE.md)                               | Línea base de rendimiento reproducible para el carril LTS              | `docs/ops/PERF_BASELINE.md`                      |
| [Suite de homologación](docs/ops/HOMOLOGATION.md)                                  | Validación E2E en entorno real                                         | `docs/ops/HOMOLOGATION.md`                       |
| [Operaciones de caja de corredor](docs/ops/RUNNER_BOX.md)                          | Operaciones de CI runner autohospedadas                                | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Si buscas notas de activos

Notas sobre los recursos de imagen guardados en `docs/`. Sujeto:** Registros de trabajo** .

| Documento                                        | <img width="2000" height="0" alt=""> Lo que responde    | Archivo                       |
| ------------------------------------------------ | ------------------------------------------------------- | ----------------------------- |
| [Iconos de bandera](docs/assets/flags/README.md) | Banderas de países utilizadas por el selector de idioma | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Colaboradores principales

> OmniRoute está formado por una comunidad apasionada del código abierto. Estas personas han hecho contribuciones excepcionales que impactan directamente la calidad, la estabilidad y el alcance del proyecto.** Gracias.**

### Contribuyentes externos mediante solicitudes de extracción fusionadas

<table>
  <tr><th align="center">Rango</th><th align="left">Contribuyente</th><th align="center">PRs fusionado</th><th align="right">~ Líneas cambiadas</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pacocartones</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>yo mismo</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>marca de hart</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>serenidad-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>bloque154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>madera</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Censo realizado el 2026-11-16 15:55:12 UTC en <code>release/v3.8.54</code> y vuelto a verificar para fusiones posteriores el 2026-11-17 00:12 UTC. El censo GitHub GraphQL paginado contiene 10,685 PRs fusionados: 4,399 por el propietario del repositorio, 249 por Dependabot, 6 por otros bots/apps y <b>6.031 PRs externos de 922 contribuyentes distintos</b>. Las “líneas modificadas” son adiciones GitHub y eliminaciones +, leídas el 17 de noviembre de 2026 para cada PR contado en esta tabla, e incluyen archivos generados, archivos de bloqueo, catálogos, traducciones y documentación; es abandono, no creación de LOC. 46 de los 2.716 PRs en esta tabla informan diferencias GitHub superiores a 500.000 líneas (por ejemplo, #13399, una adición de un solo proveedor, enumera 2.347 archivos modificados), lo que infla varios totales anteriores. Los empates se clasifican juntos.</sub>

### Confirmaciones atribuidas a GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>marearse</b>
      </a><br/>
      <sub>🥇 429 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan León</b>
      </a><br/>
      <sub>🏅 137 confirmaciones atribuidas a GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randy</b>
      </a><br/>
      <sub>🏅 108 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>cris</b>
      </a><br/>
      <sub>🏅 70 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenidad</b>
      </a><br/>
      <sub>🏅 69 confirmaciones atribuidas a GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 confirmaciones atribuidas a GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>bloque</b>
      </a><br/>
      <sub>🏅 49 confirmaciones atribuidas a GitHub</sub>
    </td>
  </tr>
</table>

<sub>Revisado nuevamente el 2026-11-17 00:12:50 UTC: confirmaciones atribuidas a GitHub informadas por los contribuyentes del repositorio API para la rama predeterminada <code>release/v3.8.54</code>. El API arrojó 944 identidades (430 usuarios, 2 bots, 512 anónimos); Esta tabla excluye al mantenedor, los bots y las identidades anónimas y conserva los vínculos de competencia. Es distinto tanto de la clasificación de PR fusionada anterior como del censo de metadatos de Git a continuación.</sub>

> 🙏 Las características, correcciones de errores y mejoras de infraestructura de estos contribuyentes son una** parte central** de lo que hace que OmniRoute sea confiable y rico en funciones. Cada solicitud de extracción, cada caso de prueba y cada archivo de traducción i18n es importante. El código abierto lo crean personas como ellos.

</div>

---

<br/>

## Patrocinadores

<div align="center">

Un agradecimiento de todo corazón a las personas que financian OmniRoute de su propio bolsillo: cada contribución mantiene el proyecto gratuito, independiente y en marcha.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Patrocinador mensual activo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Patrocinador mensual activo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Patrocinador activo de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Patrocinador activo de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Antiguo colaborador mensual</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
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
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Antiguo colaborador de contribución única</sub>
    </td>
  </tr>
</table>

<sub>… y otras personas que prefieren mantener su privacidad 💛</sub>

<sub>Patrocinadores públicos de GitHub Sponsors revalidados el 2026-11-17 mediante la API GraphQL de GitHub Sponsors: 13 patrocinios públicos (4 activos, 9 anteriores) de un total de 17. El estado <code>isActive</code> de GitHub determina las etiquetas de actividad anteriores; se sigue agradeciendo a los antiguos colaboradores públicos de contribución única, mientras que los patrocinadores privados permanecen en el anonimato. Las donaciones mediante Ko-fi, Buy Me a Coffee, Liberapay, PIX y criptomonedas no aparecen en la lista porque no tienen un registro público de patrocinador.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Conviértete en patrocinador →</a></b> — cada dólar mantiene OmniRoute gratuito e independiente.

</div>

<br/>

<div align="center">

## Más de 1.200 colaboradores

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Auditado el 17/11/2026 en el commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commits, historial completo): <b>1.317 identidades humanas de Git normalizadas</b> — 943 aparecen como autores de commits (incluido el mantenedor) y 374 solo en líneas explícitas <code>Co-authored-by</code>. El censo aplica <code>.mailmap</code>, compara las direcciones de correo electrónico sin distinguir mayúsculas y minúsculas, vincula direcciones numéricas y simples de GitHub noreply únicamente cuando codifican el mismo identificador, excluye 138 identidades de bots/agentes/servicios/marcadores de posición y valores de líneas que no son direcciones de correo electrónico, y no combina direcciones de correo electrónico ordinarias solo porque sus nombres visibles coincidan. La cifra anterior (1.074 en <code>1c7135e0fb</code>) se midió sobre un historial que solo contenía 7.972 de los 12.041 commits de ese commit; al volver a ejecutar este método sobre el historial completo de <code>1c7135e0fb</code> se obtienen 1.235, por lo que el aumento desde entonces se debe a nuevos colaboradores, no a un método menos estricto. La imagen anterior se obtiene de la API de colaboradores de GitHub (944 identidades) y muestra menos rostros que el censo de Git.</sub>

### Cómo contribuir

1. Haz un fork del repositorio
2. Crea una rama a partir del extremo activo de `release/vX.Y.Z` (no de `main`) — consulta [Modelo de ramificación y versiones](docs/ops/BRANCHING_MODEL.md)
3. Crea tu rama de funcionalidad (`git checkout -b feat/amazing-feature`)
4. Confirma tus cambios (`git commit -m 'feat: add amazing feature'`)
5. Envía los cambios a la rama (`git push origin feat/amazing-feature`)
6. Abre una solicitud de incorporación de cambios con **base = esa rama `release/vX.Y.Z`**

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para obtener directrices detalladas.

### Publicar una nueva versión

```bash
# Crea una versión — npm publish se ejecuta automáticamente
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Estrellas

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Gráfico del historial de estrellas" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Agradecimientos

OmniRoute se apoya en el trabajo de gigantes. Comenzó como un fork de **[9router](https://github.com/decolua/9router)** y un port de TypeScript del proyecto de Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)**; a partir de ahí, cada subsistema de los que aparecen a continuación se inspiró en un proyecto de código abierto que llegó primero. Cada uno dio forma a una pieza concreta de OmniRoute. Este es nuestro agradecimiento a todos ellos. 🙏

> ⭐ recuentos de estrellas verificados mediante la API REST de GitHub el 16 de noviembre de 2026; ve a darles una estrella a estos proyectos. Los recuentos son una instantánea exacta de esa fecha y cambiarán de forma natural. GrokBridge devolvió HTTP 404 en esa fecha; se conserva su atribución.

### Linaje y gateway

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>El proyecto original en el que se basa este fork, ampliado aquí con APIs multimodales y una reescritura completa en TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>La implementación en Go que inspiró este port de JavaScript / TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>El gateway de IA cuyo conjunto de datos público de precios alimenta nuestra sincronización del seguimiento de costes y cuyo modelo de normalización de proveedores sirvió de referencia para nuestro enrutamiento.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Fuente MIT adaptada al puente incluido ChatGPT Web → Codex Responses, incluidos los adaptadores de sesión del navegador, estructuración de respuestas, uso y búsqueda web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Patrones incorporados a la recuperación de streams, alias no-thinking, búsqueda web alternativa, límites de ventana deslizante, redacción de registros y flujos de lanzamiento reforzados.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Patrones de selección de herramientas, restricciones de salida y confirmación de herramientas de Cursor Composer adaptados al ejecutor nativo de Cursor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Patrones de inicio de sesión nuevo y rotación de refresh tokens incorporados a la reautenticación OAuth de Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Valores predeterminados de transformación compatibles con Claude Code y comportamiento de las cabeceras de facturación generalizados en el puente de OmniRoute basado en configuración.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Sus asignaciones de modelos Grok, generador de Statsig de fake-TypeError, valores predeterminados de solicitud y dispositivo, y procesador de respuestas NDJSON se adaptaron sustancialmente al ejecutor Grok Web de OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>La principal fuente de código transitiva detrás de grok2api-merged; sus implementaciones de modelos, cabeceras, payloads, Statsig y procesadores se conservan en el linaje de Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>La fuente MIT subyacente de los valores predeterminados de payload y dispositivo de Grok, el generador de Statsig y el procesador <code>result.response</code> transmitidos a través de TQZHR y grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Una fuente transitiva acreditada por grok2api-merged para su capa de agrupación de proxies; OmniRoute conserva ese aviso de linaje, pero no afirma haber incorporado una capa de agrupación de proxies en su ejecutor Grok Web acotado.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Su proxy de Grok autenticado mediante cookies y su patrón de streaming <code>result.response.token</code> sirvieron de referencia para el transporte Grok Web de OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>Se consultó la implementación original de Grok Web para su diseño de upstream HTTP/navegador; su ruta HTTP directa deriva de GrokProxy, por lo que no se afirma ninguna incorporación de código independiente.</td></tr>
</table>

### Compresión de contexto y tokens — motores

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>El proyecto viral de «por qué usar muchos tokens cuando pocos tokens hacen el trabajo»; su filosofía de hablar como cavernícola impulsa nuestro modo de compresión estándar y más de 30 reglas de relleno/condensación.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Compresión de salida de comandos de alto rendimiento; inspiró nuestro motor RTK, el DSL de filtrado JSON, la recuperación de salida sin procesar y la canalización apilada RTK → Caveman.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Compresión de contexto reversible (SmartCrusher); inspiró nuestro motor <code>headroom</code> y el patrón de marcador de recuperación <code>ccr</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Investigación sobre compresión de prompts (LLMLingua / LLMLingua-2); inspiró nuestro motor <code>llmlingua</code> asíncrono, seguro para código y tolerante a fallos.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>El port para JS/ONNX (MobileBERT / XLM-RoBERTa), utilizado como backend de hilos de trabajo para nuestro motor LLMLingua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Compresión de tokens en PT-BR; impulsa nuestro paquete de idioma pt-BR: reducción de pleonasmos y eliminación de palabras de relleno adaptadas a la gramática del portugués brasileño.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>La habilidad YAGNI del «desarrollador sénior perezoso» que se volvió viral; inspiró nuestro estilo de salida <b>less-code</b>: directrices para realizar el cambio funcional más pequeño, que reduce el código _generado_ (el equivalente en el eje de salida a la prosa concisa de Caveman).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Su estilo de respuesta centrado en la acción y adaptado al TDAH se incorporó al estilo de salida conciso de OmniRoute en cinco idiomas.</td></tr>
</table>

### Formatos compactos, investigación sobre tokens y herramientas con reconocimiento de código

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Notación de objetos orientada a tokens; su modelo columnar de encabezado más filas dio forma a nuestra etapa de compactación tabular.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Su formato de grafos compacto y su diseño de perfiles genéricos orientaron la compactación tabular de OmniRoute y el formato de códec de Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>La implementación en TypeScript con licencia MIT, incorporada directamente y ampliada como códec de perfiles genéricos de Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Caché Brotli/SQLite + delta de contexto por sesión; inspiró nuestro motor <code>session-dedup</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Compactación de salida de Bash + perfiles MCP; inspiró nuestra disciplina de abandono de la compresión y la reducción del manifiesto de herramientas MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Compresión de salida por tipo de archivo y con reconocimiento del contenido, con abandono consciente de los fallos; validó nuestro despacho por tipo y la omisión cuando la ganancia es mínima.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>«Encuentra los tokens fantasma»; su patrón de descarga externa + identificador recuperable orientó nuestro enfoque de descarga externa de CCR.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Un esquema de grafo de sesiones + deduplicación de líneas entre turnos que orientó nuestro diseño de session-dedup.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON columnar en Rust + recuperación direccionada por contenido + deduplicación entre mensajes; validó nuestro diseño de los motores <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> y el invariante estable de la caché de que la «forma comprimida es independiente de la posición».</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Compresión de esquemas/descripciones de herramientas MCP; orientó nuestra reducción de la cardinalidad del manifiesto de herramientas MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Clasificación de mapas de repositorios al estilo de Aider; orientó nuestra exploración de mapas de repositorios y clasificación de recuperación.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Reducción declarativa de la salida de shell mediante MCP; validó nuestra compactación declarativa de la salida de bash.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Kit de herramientas de la API del compilador de TypeScript; inspiró nuestra eliminación de comentarios basada en el análisis sintáctico, que conserva los literales de cadena, plantilla y expresión regular.</td></tr>
</table>

### Memoria y RAG

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Capa de memoria universal: su modelo de proxy como límite de escritura/lectura dio forma a nuestra arquitectura de memoria.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Agentes con estado y memoria por niveles: inspiraron nuestro modelo por niveles de Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>La taxonomía ProblemMap de 16 modos de fallo recurrentes de RAG/LLM: el vocabulario común de nuestra guía de resolución de problemas.</td></tr>
</table>

### Inspección de tráfico, MITM y proxy transparente

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>La interceptación y el análisis MITM del tráfico entre asistentes de programación y LLM proporcionaron información para los primeros requisitos de Traffic Inspector. Cuatro módulos derivados anteriormente —fusión de SSE, normalización de conversaciones, ocultación de secretos y saneamiento de encabezados— se han sustituido por implementaciones independientes de sala limpia basadas en estándares de protocolo públicos. Las dos superficies de transferencia directa de hosts (<code>passthrough.ts</code> y <code>_internal/bypass.cjs</code>) siguen siendo implementaciones internas de OmniRoute, clasificadas de forma independiente; no se reescribieron como parte de esa sustitución.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Enrutamiento de proxy transparente por proceso: inspiró nuestro desmontaje MITM seguro ante fallos, los tiempos de espera por inactividad de sockets, la atribución de procesos mediante <code>/proc</code> y la captura TPROXY.</td></tr>
</table>

### Datos de modelos, observabilidad e interfaz de usuario

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Base de datos abierta de especificaciones, precios y capacidades de modelos de IA: sincronizada de forma nativa con nuestro catálogo de modelos.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>La biblioteca de grafos basada en nodos que impulsa nuestro Compression Studio y Combo/Routing Studio en tiempo real.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>La visualización en directo de grafos de flujos de trabajo de LangGraph Studio inspiró la vista de cascada en tiempo real de nuestros Studios.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Su modelo de observabilidad traza → segmento → generación dio forma a la cascada de nuestro Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Observabilidad de mallas de servicios de Istio: inspiró nuestras insignias de interruptor de circuito y los elementos visuales de errores en Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Logotipos de marcas de IA/LLM que muestran los iconos de los proveedores en todo nuestro panel.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Proporciona las banderas SVG con licencia MIT utilizadas por el selector de idioma del README.</td></tr>
</table>

### Seguridad

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Una lista seleccionada de bibliotecas seguras por defecto que orienta nuestras decisiones de seguridad (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Herramientas complementarias

<table>
  <tr><th align="left">Proyecto</th><th align="center">⭐</th><th align="left">Cómo inspiró a OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Inspiró la deduplicación de solicitudes, la alternativa de emergencia sin coste, las estrategias Auto-Combo conectables y la clasificación de intenciones multilingüe.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Su reasignación de modelos basada en cuentas, la validación de rutas de ejecutables y el comportamiento de las etiquetas de planes proporcionaron información para el entorno de ejecución Antigravity de OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Su formato compacto de cuenta regresiva para el restablecimiento de cuotas inspiró la visualización correspondiente de límites de proveedores en OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Sus integraciones ACP inspiraron la detección automática de agentes CLI instalados de OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Identificó la superficie de cuota de Grok Build; OmniRoute verificó y corrigió después el formato real de comunicación de forma independiente.</td></tr>
</table>

## Licencia

Licencia MIT : consulte [LICENSE](LICENSE) para obtener más detalles.

---

<div align="center">

**[⬆ Volver arriba](#omniroute--the-free-ai-gateway)** · Creado con ❤️ para la comunidad AI de código abierto.

<sub>Creado por <a href="https://github.com/diegosouzapw">Diego Sousa</a> · OmniRoute v3.8.56 · Nodo ≥ 22.22.2 · Licencia MIT · <a href="https://omniroute.online">omniruta.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

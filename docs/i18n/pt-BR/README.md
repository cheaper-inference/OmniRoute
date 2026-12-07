# README (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute — O gateway AI gratuito

**~ 11,8 bilhões\* tokens grátis por mês. 431 prestadores, 74 com acesso gratuito. 300 modelos gratuitos distintos. Um endpoint compatível com OpenAI.**

OmniRoute coloca os níveis gratuitos de dezenas de provedores AI atrás de um único `/v1` API, junto com suas chaves pagas e qualquer endpoint personalizado compatível com OpenAI. Ele escolhe uma rota para cada solicitação e passa para o próximo provedor quando um deles atinge seu limite. Ele rastreia cada cota, para que você saiba o que resta, e a compactação imediata faz com que cada cota dure mais. As chaves são criptografadas em sua máquina. Tudo isso é gratuito e de código aberto.

[![versão npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c) ](https://www.npmjs.com/package/omniroute) [![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c) ](https://hub.docker.com/r/cheaperinference/omniroute) [![Última versão](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![Estrelas](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute) [![Licença: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[omniroute.online](https://omniroute.online)** · o catálogo gratuito hoje possui 343 linhas de catálogo com acesso gratuito e 33 pools com cota publicada

<sub>\* Soma de cada linha do catálogo, incluindo ofertas encerradas, como contam os catálogos de nível gratuito. Contando cada cota compartilhada uma vez, uma conta por provedor atinge hoje cerca de ~ 134 milhões por mês. [Como contamos →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**Criado por [Diego Souza](https://github.com/diegosouzapw)**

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

## ~ 11.8B\* Tokens grátis/mês em níveis gratuitos de terceiros

</div>

> **Tudo aqui é grátis. Sem acesso pago.**<br/> ★ [Gostou? Marque-nos no GitHub](https://github.com/cheaper-inference/OmniRoute)

Outros catálogos cobram de US$ 19 por ano a US US$ 49 por acesso vitalício a dados ao vivo. Aqui tudo é grátis. Preços <sub> verificados em 18/11/2026.</sub>

> **Traga suas próprias contas de provedor.** Esses são níveis gratuitos de terceiros, não uma concessão de token do OmniRoute. Cadastre-se, obtenha credenciais onde um provedor as solicitar e conecte aquelas que você pode usar. Cada provedor define seus próprios limites, disponibilidade e termos.
>
> Empilhar níveis gratuitos manualmente significa dezenas de SDKs, dezenas de limites de taxas e nenhuma ideia clara do que resta. OmniRoute mantém 343 linhas de catálogo com acesso livre e calcula o valor real de 33 pools com cota publicada, cada pool compartilhado contado uma vez. As cotas que só abrem após uma verificação de identidade regional (hoje, ModelScope) são mostradas separadamente, +~ 12 milhões atrás da verificação de identidade regional, e nunca adicionadas ao número real. O que resta aparece no painel (`/dashboard/free-tiers`).

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* Soma de cada linha do catálogo, incluindo ofertas encerradas, como contam os catálogos de nível gratuito. Contando cada cota compartilhada uma vez, uma conta por provedor atinge hoje cerca de ~ 134 milhões por mês. [Como contamos →](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> Resumo animado da página `/dashboard/free-tiers` ao vivo. Como cada valor é contado:** [docs/reference/FREE_TIERS.md#como-contamos](docs/reference/FREE_TIERS.md#how-we-count)** .
>
> Catálogo <sub> auditado pela última vez em 07/12/2026. As figuras se movem nos dois sentidos. Um provedor encerra um nível gratuito e o número real cai. Um novo pousa e sobe. Publicamos o que o catálogo calcula, nunca um melhor caso arredondado.</sub>

<br/>

<div align="center">

### Junte-se à comunidade

**👋 Siga o mantenedor — para obter novos provedores, lançamentos e dicas primeiro:**

[![Siga Diego no LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.linkedin.com/in/diegosouzapw/) [![Siga @diegosouzapw no GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c) ](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c) ](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![Site](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c) ](https://omniroute.online)

**Dúvidas, dicas de provedores, roteiro e suporte → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Canal Oficial](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Estrelas](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c) ](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Classificação do histórico de estrelas](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark) ](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![ classificação GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking) [![Gateways LLM de código aberto](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c) ](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## O Gateway Continua Crescendo

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="A linha de lançamento do OmniRoute. Janela de preparação: v3.8.50 a v3.8.53 (registro, decomposição, modo sem interface gráfica) e v3.8.54 (infraestrutura de lançamento, último lançamento de preparação). Janela de validação, correções, documentação, traduções e atualizações de provedores somente: v3.8.55 testes de caracterização e limites, v3.8.56 canário e linha de base de desempenho, v3.8.57 varredura de segurança e conformidade, v3.8.58 simulação do corte da versão 3.9.0, v3.8.59 congelamento final e GO/NO-GO. Em seguida, v3.9.0 LTS: a linha stable/v3, com a v4 sendo aberta em develop. Não existe v3.8.60."/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>provedores</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>IDs exclusivos de modelos de chat</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>provedores identificados com uma oferta gratuita</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>estratégias públicas de roteamento</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>Contagens de chat medidas em v3.8.55 (5 de dezembro de 2026): 1,614 IDs em 3,335 pares de provedor/modelo. O rótulo de oferta gratuita segue a auditoria do catálogo abaixo.</sub></td>
  </tr>
</table>

Os totais de provedores e modelos das versões v3.8.55 a v3.8.59 são medidos quando cada versão é lançada. Não há metas.

<p align="center"><b><a href="ROADMAP.md">Roadmap</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">Estratégia de lançamento</a> · <a href="docs/ops/LTS_GO_NO_GO.md">Lista de verificação de GO/NO-GO do LTS</a> · <a href="SECURITY.md#lts-support-window-v39x">Janela de suporte do LTS</a></p>

<br/>

## Disponível

<div align="center">

[![versão do npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![downloads do npm por mês](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![versão mais recente](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![downloads do Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![downloads de artefatos de lançamento](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Licença: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

Todas as seções deste README, agrupadas de acordo com o que você deseja fazer.

| Objetivo                     | Seções                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Início**                   | [Instale, conecte um provedor e faça a primeira solicitação](#install-connect-a-provider-then-route-through-one-endpoint) · [Início rápido](#quick-start) · [Mais métodos de instalação](#more-install-methods--docker-source-pnpm-arch) · [Orçamento de tokens do nível gratuito](#free-tokens) · [Idiomas](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Entenda**                  | [A promessa](#the-promise) · [Por que o OmniRoute?](#why-omniroute) · [O que diferencia o OmniRoute](#what-sets-omniroute-apart) · [O gateway continua crescendo](#the-gateway-keeps-growing) · [Novidades](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Roteamento**               | [Combinações](#combos-the-flagship) · [Configuração zero: basta usar `auto`](#zero-config-just-use-auto) · [22 estratégias de roteamento](#routing-strategies) · [A resiliência está integrada (3 camadas independentes)](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Provedores e ferramentas** | [Provedores de IA](#ai-providers) · [Todos os principais laboratórios — por meio de um único endpoint](#every-major-lab--through-one-endpoint) · [Gratuito todos os dias ou todos os meses](#free-every-day-or-month) · [Períodos de teste e créditos de cadastro](#trial-and-signup-credits) · [CLIs e agentes de programação compatíveis](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Execute**                  | [Onde o OmniRoute é executado](#where-omniroute-runs) · [OmniCopilot para VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray para macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Privado e local-first](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **CLI e protocolos**         | [CLI completo, MCP e A2A](#full-cli-mcp-and-a2a) · [A CLI](#a-real-cli-not-just-start) · [Modo remoto](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Conecte um agente](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Economize tokens**         | [Visão geral da compressão](#save-1595-tokens--automatically) · [Como funciona](#how-it-works--pipeline-architecture--savings-math) · [A pilha de 13 mecanismos](#engine-stack) · [Estilos de saída e controle por solicitação](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Veja**                     | [OmniRoute em ação](#omniroute-in-action) · [Guias em vídeo](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Referência**               | [Pilha tecnológica](#tech-stack) · [Documentação](#documentation) · [Novos usuários](#if-you-are-new-to-omniroute) · [Operadores](#if-you-are-deploying-or-operating-a-server) · [Documentação de roteamento](#if-you-want-to-control-how-requests-are-routed) · [Gastos e cota](#if-you-want-to-track-spend-and-quota) · [Guias de provedores](#if-you-are-connecting-a-specific-provider) · [Tokens e contexto](#if-you-want-to-save-tokens-or-add-context) · [Ferramentas de programação e CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Extensões e tráfego](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Proxies upstream](#if-you-route-upstream-traffic-through-proxies) · [Análise de segurança](#if-you-are-reviewing-security) · [Código](#if-you-want-to-understand-the-code) · [Contribuição](#if-you-want-to-contribute) · [Notas sobre recursos](#if-you-are-looking-for-asset-notes) |
| **Comunidade**               | [Comunidade e ajuda](#community--help) · [Participe da comunidade](#join-the-community) · [Principais contribuidores](#top-contributors) · [Por pull requests mesclados](#external-contributors-by-merged-pull-requests) · [Por commits atribuídos ao GitHub](#github-attributed-commits) · [Todos os contribuidores](#1200-contributors) · [Como contribuir](#how-to-contribute) · [Lançando uma nova versão](#releasing-a-new-version) · [Estrelas](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Suporte e créditos**       | [Apoie o OmniRoute](#support-omniroute) · [Patrocinadores](#sponsors) · [Amigos do código aberto](#supported-by-our-open-source-friends) · [Licença](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Agradecimentos**           | [Visão geral](#acknowledgments) · [Linhas de origem e gateway](#lineage--gateway) · [Mecanismos de compressão](#context--token-compression--engines) · [Formatos compactos e ferramentas com reconhecimento de código](#compact-formats-token-research--code-aware-tooling) · [Memória e RAG](#memory--rag) · [Inspeção de tráfego, MITM e proxy transparente](#traffic-inspection-mitm--transparent-proxy) · [Dados de modelos, observabilidade e interface](#model-data-observability--ui) · [Segurança](#security) · [Ferramentas complementares](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                               |

<a id="languages"></a>

<div align="center">
  <b>🌐 Em 67 idiomas</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="Inglês (en)" title="Inglês (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="Português — Brasil (pt-BR)" title="Português — Brasil (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="Português (pt)" title="Português (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="Espanhol (es)" title="Espanhol (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="Francês (fr)" title="Francês (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="Italiano (it)" title="Italiano (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="Alemão (de)" title="Alemão (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="Holandês (nl)" title="Holandês (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="Russo (ru)" title="Russo (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="Ucraniano (uk-UA)" title="Ucraniano (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="Polonês (pl)" title="Polonês (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="Tcheco (cs)" title="Tcheco (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="Eslovaco (sk)" title="Eslovaco (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="Romeno (ro)" title="Romeno (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="Húngaro (hu)" title="Húngaro (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="Búlgaro (bg)" title="Búlgaro (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="Dinamarquês (da)" title="Dinamarquês (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="Finlandês (fi)" title="Finlandês (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="Norueguês (no)" title="Norueguês (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="Sueco (sv)" title="Sueco (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="Chinês — Simplificado (zh-CN)" title="Chinês — Simplificado (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="Chinês — Tradicional (zh-TW)" title="Chinês — Tradicional (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="Japonês (ja)" title="Japonês (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="Coreano (ko)" title="Coreano (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="Tailandês (th)" title="Tailandês (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="Vietnamita (vi)" title="Vietnamita (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="Indonésio (id)" title="Indonésio (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="Malaio (ms)" title="Malaio (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="Filipino (phi)" title="Filipino (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Hindi (hi)" title="Hindi (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Guzerate (gu)" title="Guzerate (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Marata (mr)" title="Marata (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Tâmil (ta)" title="Tâmil (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Telugo (te)" title="Telugo (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="Bengali (bn)" title="Bengali (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="Urdu (ur)" title="Urdu (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="Persa (fa)" title="Persa (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="Árabe (ar)" title="Árabe (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="Hebraico (he)" title="Hebraico (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="Turco (tr)" title="Turco (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="Azerbaijano (az)" title="Azerbaijano (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="Suaíli (sw)" title="Suaíli (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="Grego (el)" title="Grego (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="Croata (hr)" title="Croata (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="Sérvio (sr)" title="Sérvio (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="Lituano (lt)" title="Lituano (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="Estoniano (et)" title="Estoniano (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="Letão (lv)" title="Letão (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="Esloveno (sl)" title="Esloveno (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="Maltês (mt)" title="Maltês (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="Irlandês (ga)" title="Irlandês (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Canarês (kn)" title="Canarês (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Malaiala (ml)" title="Malaiala (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Oriá (or)" title="Oriá (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="Punjabi (pa)" title="Punjabi (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="Nepalês (ne)" title="Nepalês (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="Cingalês (si)" title="Cingalês (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="Birmanês (my)" title="Birmanês (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="Khmer (km)" title="Khmer (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Hauçá (ha)" title="Hauçá (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Iorubá (yo)" title="Iorubá (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="Igbo (ig)" title="Igbo (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="Amárico (am)" title="Amárico (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="Usbeque (uz)" title="Usbeque (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="Georgiano (ka)" title="Georgiano (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="Armênio (hy)" title="Armênio (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="Bósnio (bs)" title="Bósnio (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## Instalar, conectar um provedor e rotear por meio de um endpoint

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` precisa de uma rota qualificada. Uma nova instalação não pode ter alvos sem chave qualificados e um provedor sem chave pode rejeitar clientes de terceiros. Os provedores marcados como `tos: avoid`, incluindo Kiro, são excluídos do roteamento automático por padrão; conectar uma conta não substitui essa configuração. Consulte o [Guia de níveis gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md) antes de escolher um provedor.</sub>

<sub>Copiar e colar scripts de início rápido para** Python, Node.js, PHP e cURL** : [`examples/quickstart/`](examples/quickstart/). Versão passo a passo: [Início rápido](#quick-start).</sub>

<br/>

<br/>

# A promessa

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# Por que OmniRoute?

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## Apoiado por nossos amigos do código aberto

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — Inteligência de fronteira aberta · 2,8T de parâmetros · contexto de 1M de tokens"/>
  </a>
</p>

> **Quer participar como amigo do código aberto?** Estas são as empresas que apoiam o código aberto e ajudam a manter o OmniRoute em movimento — e informamos publicamente para onde vai cada token que elas nos fornecem. Entre em contato: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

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
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Amigo fundador do código aberto"/>
    </td>
    <td>
      Agradecemos à <b>Kimi (Moonshot AI)</b>, nossa amiga fundadora do código aberto, por apoiar este projeto! A Kimi é o laboratório de IA responsável pelas famílias de modelos K2 e K3 de pesos abertos — o <b>Kimi K3</b> oferece uma janela de contexto de 1M de tokens, visão nativa e programação em nível de fronteira por uma fração dos preços dos modelos fechados, além de funcionar imediatamente com Claude Code, Codex e todas as ferramentas de programação atendidas pelo OmniRoute.
      <br/><br/>
      <b>O que o apoio da Kimi viabiliza:</b> Os créditos de API da Kimi viabilizam o pipeline de lançamento validado por IA do OmniRoute — a etapa de <i>validação de merge com tecnologia do Kimi K3</i>, que revisa cada pull request antes de sua publicação — além do desenvolvimento diário de funcionalidades. O suporte de primeira classe à Kimi está disponível nas duas opções: na <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">API da Kimi</a> direta (<code>kimi-k3</code>) e no <a href="https://www.kimi.ai/code?aff=omniroute">plano de programação Kimi Code</a> (OAuth e chave de API). O OmniRoute também é o primeiro projeto brasileiro de código aberto no programa de apoio da Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Obtenha uma chave de API da Kimi com 15% de créditos extras →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Amigo do código aberto"/>
    </td>
    <td>
      Agradecemos à <b>Cheaper Inference</b>, uma amiga do código aberto do OmniRoute, por apoiar este projeto! A Cheaper Inference é um gateway classificado por custo que revende 42 modelos de fronteira — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok e MiniMax — por meio de um único endpoint compatível com OpenAI, encaminhando cada solicitação ao provedor elegível mais barato sem nunca cobrar acima do preço de tabela do criador do modelo.
      <br/><br/>
      <b>Suporte de primeira classe no OmniRoute:</b> Chat Completions, o endpoint nativo <code>/v1/responses</code>, visão, chamadas de ferramentas e 3 modelos de imagem (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, acessíveis como <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Obtenha uma chave de API →</b></a>
    </td>
  </tr>
</table>

<sub>Os links marcados com <code>aff=omniroute</code> são links de parceiros. Eles financiam o projeto sem nenhum custo adicional para você.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Promoções de afiliados</b> — cupons gratuitos de cadastro de provedores que não nos patrocinam (clique para expandir)</sub></summary>

<sub><i>Esta seção é destinada apenas a códigos de indicação/cupons. As parcerias patrocinadas estão em <b>🤝 Apoiado por nossos amigos do código aberto</b>, acima. O OmniRoute não tem patrocínio ou parceria com os provedores listados aqui — estes são cupons públicos que qualquer pessoa pode usar.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — Link de indicação (site oficial: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>crédito diário de US$ 25 por check-in</b>, e cadastros com um código de convite recebem mais US$ 50 (verificado em 28/11/2026; servidor gratuito, espere uma latência maior — ideal para testes, não para produção). Suporte de primeira classe no OmniRoute desde a <b>v3.8.50</b>: Chat Completions, o formato de comunicação compatível com Anthropic e o caminho compatível com OpenAI. A lista pública de modelos atualmente exibe <code>gpt-6.1-sol</code> e <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Cadastre-se →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Link de afiliado — o OmniRoute não tem patrocínio ou parceria com este provedor.</i></sub>
    </td>
  </tr>
</table>

<sub>Conhece outro provedor com um cupom generoso de cadastro gratuito que beneficie os usuários do OmniRoute? Abra uma issue e nós o adicionaremos aqui.</sub>

</details>

<br/>

## Combos: o destaque

1. **Comece com `auto`.** Defina o modelo no seu cliente compatível com a OpenAI. O OmniRoute cria um combo virtual a partir dos provedores conectados e classifica os candidatos em tempo real.
2. **Salve um combo para ter mais controle.** Escolha um nome, uma lista de destinos e uma estratégia; depois, use esse nome como modelo. A estratégia define qual destino será priorizado e como os demais serão testados.

Um combo faz o roteamento entre modelos automaticamente. Quando a cota se esgota, ocorre uma falha do provedor ou há um bloqueio do modelo, ele tenta o próximo destino elegível e saudável.

### Sem configuração: basta usar `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

As variantes ajustam os pesos. O roteamento pelo último provedor conhecido como funcional permanece com o último provedor bem-sucedido até que ele falhe; então, os pesos são recalculados. `auto/fast` e `auto/cheap` expressam preferências sem garantir o modelo mais rápido ou mais barato.

| ID do modelo        | Comportamento                                                                                                                                                                                                                                                                                                |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Pesos padrão equilibrados.                                                                                                                                                                                                                                                                                   |
| `auto/fast`         | Prioriza baixa latência e a saúde do provedor.                                                                                                                                                                                                                                                               |
| `auto/cheap`        | Prioriza preços mais baixos no catálogo.                                                                                                                                                                                                                                                                     |
| `auto/coding`       | Pesos que priorizam a qualidade para geração de código.                                                                                                                                                                                                                                                      |
| `auto/smart`        | Pesos que priorizam a qualidade, com 10% de exploração (o padrão é 5%).                                                                                                                                                                                                                                      |
| `auto/lkgp`         | Roteamento explícito pelo último provedor conhecido como funcional, com os mesmos pesos de `auto`.                                                                                                                                                                                                           |
| `auto/subscription` | Usa apenas a cota do plano verificada em tempo real. Retorna HTTP 503 quando nenhuma estiver disponível e evita fallback tarifado.                                                                                                                                                                           |
| `auto/thrifty`      | Plano → sem chave → gratuito → barato → premium. Pode alcançar modelos tarifados e retornar ao plano quando a cota e o período de espera permitirem.                                                                                                                                                         |
| `auto/offline`      | Prioriza margem de cota e de limite de taxa. As solicitações ainda são enviadas aos seus provedores.                                                                                                                                                                                                         |
| `auto/chaos`        | Um modelo por provedor em paralelo, até cinco por padrão ou dez quando configurado. Uma chamada upstream por modelo. Retorna a resposta mais bem classificada ou a última resposta bem-sucedida do painel se o modelo mais bem classificado falhar. Use `fusion` para sintetizar respostas com um avaliador. |

Exemplos de categoria e nível opcional incluem `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` e `auto/vision`. Se nenhum candidato conectado correspondente for encontrado, a solicitação retornará HTTP 503 e o pool permanecerá restrito. [Guia de Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Roteamento que prioriza assinaturas](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Ou crie o seu próprio: 22 estratégias de roteamento

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

A CLI aceita 15 das 22 estratégias. O dashboard e a API de combos aceitam todas as 22.

| Strategy            | Behavior                                                                                                                                                                                                                                       |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Classifica candidatos em tempo real com o avaliador Auto-Combo de 16 fatores.                                                                                                                                                                  |
| `cache-optimized`   | Prefere a conta que provavelmente mantém o prefixo do prompt no cache.                                                                                                                                                                         |
| `context-optimized` | Tenta primeiro a maior janela de contexto conhecida.                                                                                                                                                                                           |
| `context-relay`     | Mantém sua ordem e transmite um resumo da conversa ao trocar de conta.                                                                                                                                                                         |
| `cost-optimized`    | Ordena pelo preço do token de entrada no catálogo, deixando os desconhecidos por último. O custo final da solicitação pode ser diferente.                                                                                                      |
| `expiry-first`      | Consome a cota com maior probabilidade de expirar, priorizando a maior quantidade restante por hora até a redefinição.                                                                                                                         |
| `fill-first`        | Permanece no primeiro destino disponível até que ele se esgote ou falhe; depois, passa ao próximo.                                                                                                                                             |
| `fusion`            | Consulta um painel em paralelo e faz com que um avaliador sintetize uma única resposta.                                                                                                                                                        |
| `headroom`          | Escolhe a maior capacidade livre entre as janelas de 5 horas e semanais.                                                                                                                                                                       |
| `jev`               | O TypeSafe Jev escolhe quais entradas da sua lista classificada serão executadas. Ative `COMBO_JEV_STRATEGY_ENABLED` para enviar um trecho por solicitação e usar chamadas pagas do TypeSafe. Com essa opção desativada, sua ordem é aplicada. |
| `least-used`        | Escolhe o destino com o menor número de solicitações registradas neste combo.                                                                                                                                                                  |
| `lkgp`              | Tenta primeiro o último provedor bem-sucedido; caso contrário, mantém sua ordem.                                                                                                                                                               |
| `p2c`               | Seleciona dois destinos e escolhe com base na taxa de sucesso e na latência.                                                                                                                                                                   |
| `pipeline`          | Envia a saída de cada etapa para o próximo destino na sequência e retorna apenas a resposta final.                                                                                                                                             |
| `priority`          | Tenta os destinos na ordem definida por você. A afinidade da sessão preserva essa ordem.                                                                                                                                                       |
| `quota-weighted`    | Ignora contas esgotadas e seleciona com base na cota restante e na carga em andamento.                                                                                                                                                         |
| `random`            | Embaralha a cada solicitação. O mesmo primeiro destino pode se repetir.                                                                                                                                                                        |
| `reset-aware`       | Classifica a cota restante e o tempo até a redefinição nas janelas da sessão e semanais.                                                                                                                                                       |
| `reset-window`      | Tenta a conta cuja janela de cota será redefinida primeiro.                                                                                                                                                                                    |
| `round-robin`       | Alterna na ordem, com três sucessos por destino por padrão.                                                                                                                                                                                    |
| `strict-random`     | Distribui a partir de um baralho embaralhado, para que cada destino seja o primeiro uma vez antes das repetições.                                                                                                                              |
| `weighted`          | Escolhe o primeiro destino por peso e mantém os demais como alternativas. A divisão é estatística. Use `round-robin` para uma alternância estrita.                                                                                             |

As estratégias de cota usam dados em tempo real quando os provedores os informam, incluindo janelas de assinatura de 5 horas e semanais. `fusion` e `pipeline` fazem várias chamadas upstream por solicitação.

O avaliador de 16 fatores usa cota, integridade, custo, latência, adequação à tarefa, estabilidade, prioridade do nível, afinidade do nível, correspondência de especificidade, afinidade de contexto, afinidade de cache, disponibilidade da sessão, afinidade da janela de redefinição, densidade de conexão, qualidade e confiabilidade. Os pesos variam de acordo com o perfil. A afinidade de cache, a afinidade da janela de redefinição e a confiabilidade têm peso zero por padrão. [Fatores de pontuação](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="Grade animada mostrando como todas as 22 estratégias públicas de roteamento de combos do OmniRoute selecionam, ordenam ou encadeiam destinos."/>

Em um combo salvo com `strategy: "auto"`, `config.routerStrategy` seleciona `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` ou `decision`. [Estratégias de roteamento automático](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="Oito estratégias de roteamento automático com exemplos de escolhas e aliases agrupados. Nadir e decision recorrem a rules quando seus decisores não estão disponíveis."/>

### A resiliência está integrada: 3 camadas independentes

As falhas são tratadas em três escopos, para que um modelo com problemas não derrube a conta, e uma conta com problemas não derrube o provedor.

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="Resiliência do OmniRoute: 3 camadas independentes de autorrecuperação, com a camada certa para cada falha. Camada 1, disjuntor do provedor (provedor inteiro): dispara somente em 408/500/502/503/504, abre após 8 falhas para provedores OAuth ou 12 para provedores com chave de API, reinicia após 60s ou 30s em uma sondagem HALF-OPEN, recuperação lenta; enquanto está OPEN, o combo redireciona para o próximo provedor. Camada 2, cooldown da conexão (uma chave ou conta): base de 5s para OAuth ou 3s para chave de API, backoff exponencial com uma proteção contra tempestade de solicitações, o sucesso limpa o estado de erro; uma chave em cooldown é ignorada enquanto as chaves irmãs continuam atendendo. Camada 3, bloqueio do modelo (um modelo): 429, 404 ou recusas de acesso por modelo bloqueiam somente aquele modelo, nunca a conexão inteira. Estados terminais (banido, expirado, créditos esgotados) aguardam o operador; eles não são cooldowns."/>

#### Se um provedor inteiro estiver indisponível

O **disjuntor do provedor** abre após 8 falhas (OAuth) ou 12 falhas (chave de API) com status 408, 500, 502, 503 ou 504. Os combos ignoram esse provedor enquanto ele estiver aberto. Após 60 s ou 30 s, uma solicitação de sondagem decide se ele será fechado.

#### Se uma chave ou conta estiver limitada por taxa

O **cooldown da conexão** coloca em espera somente essa conexão, com backoff exponencial a partir de 5 s (OAuth) ou 3 s (chave de API). Outras chaves do mesmo provedor continuam atendendo.

#### Se um modelo for recusado

O **bloqueio do modelo** bloqueia somente esse modelo nessa conexão após um 429, 404 ou uma recusa de acesso específica do modelo. Outros modelos na mesma conexão continuam atendendo.

Conexões banidas, expiradas e sem créditos são estados terminais, não cooldowns: aguardam que você as corrija.

<sub>[Mecanismo Auto-Combo](docs/routing/AUTO-COMBO.md) · [Guia de resiliência](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## O que diferencia OmniRoute

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊 Metodologia completa &amp; detalhe por recurso vs 9router, OpenRouter, CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## Apoie o OmniRoute

O OmniRoute é licenciado sob MIT e mantido de forma aberta. Se ele economiza seu tempo ou dinheiro, estas são as maneiras de ajudar a mantê-lo independente. O patrocínio nunca afeta o roteamento: ele compra visibilidade, não classificação.

<table>
  <tr><th align="left">Método</th><th align="left">Ideal para</th><th align="left">Link</th></tr>
  <tr><td nowrap><b>Marcar o repositório com uma estrela</b></td><td>Gratuito e ajuda na visibilidade</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Marcar o OmniRoute com uma estrela</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Doação única ou mensal. Sem taxa da plataforma para patrocínios de contas pessoais</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Doação única rápida, sem cadastro para o doador</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Pequeno gesto informal</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Recorrente, administrado por uma organização sem fins lucrativos</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>empresas, faturas</sub></td><td>Em breve: o coletivo está aguardando a aprovação do anfitrião fiscal e ainda não aceita contribuições</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Brasil)</td><td>Instantâneo, sem taxas</td><td>Chave e QR abaixo</td></tr>
  <tr><td nowrap><b>Criptomoedas</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero em breve)</td><td>Endereços abaixo</td></tr>
</table>

### Patrocínio como empresa

As empresas já podem patrocinar hoje usando uma conta de organização do GitHub por meio do GitHub Sponsors, que oferece cobrança faturada para organizações. A [página do Open Collective](https://opencollective.com/omniroute) está configurada para empresas que precisam de faturas e contabilidade pública, mas só será aberta depois que um anfitrião fiscal a aprovar. O tratamento tributário dependerá desse anfitrião e do seu país. O OmniRoute não promete que uma contribuição seja dedutível de impostos.

### PIX (Brasil)

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="Código QR do PIX do OmniRoute"/>

Chave (aleatória): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix copia e cola:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Criptomoedas

<table>
  <tr><th align="left">Moeda</th><th align="left">Rede</th><th align="left"><img width="2000" height="0" alt=""> Endereço</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Endereço em breve</td></tr>
</table>

> [!IMPORTANT]
> Envie cada moeda somente pela rede indicada. Uma transferência pela rede errada pode resultar na perda dos fundos.

Encontrou um bug ou tem algum comentário? Abra uma [Discussão](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Notas para desenvolvedores:</strong> O projeto pode gerar um arquivo local <code>.env</code> durante a instalação do npm/pós-instalação para a conveniência dos desenvolvedores. Esse arquivo é intencionalmente ignorado por meio do <code>.gitignore</code> e nunca deve ser enviado ao repositório. Se ele for enviado acidentalmente, altere todos os segredos expostos e remova o arquivo do histórico. Consulte <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> para obter orientações sobre o gerenciamento de arquivos de ambiente locais e segredos.</p>

## OmniRoute Radar

O Radar é a cópia ativa e assinada do catálogo do nível gratuito acima, e é gratuito para todos. Não há paywall nem período de espera. A adesão é opcional e somente GET. O cliente OmniRoute não envia nada ao Radar: nenhuma solicitação, tráfego, configuração de provedor ou telemetria de uso.

Os números acima vêm do catálogo incluído nesta versão. O Radar pode exibir dados mais recentes entre as versões. Novas ofertas e promoções gratuitas são adicionadas toda semana. Acompanhe o crescimento do número real no Radar.

**[OmniRoute Radar →](docs/frameworks/RADAR.md)**

<br/>

## O que há de novo

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Versão mais recente. [Notas da versão](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

- **Roteamento de contas.** Marque contas de combinação Auto como Preferida, Normal, Reserva ou Excluída. Habilite o failover para uma conta irmã quando a conta preferida demorar para responder. [Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **Novas estratégias de combinação.** `expiry-first` prioriza a cota próxima do vencimento. `jev` usa o System One para escolher um destino e seus fallbacks. [Auto-Combo](docs/routing/AUTO-COMBO.md)
- **Combinações por endpoint.** Defina destinos e estratégias separados para chat, pesquisa e busca, embeddings, rerank, imagens, vídeo, música, OCR e áudio. [PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **Pipelines agênticos.** Rodadas repetidas de ferramentas com resultados inalterados ou falhas consecutivas devolvem o controle ao planejador. [PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **Controles de chaves de API.** Salve políticas reutilizáveis sem segredos e defina limites móveis de gastos de cinco horas por chave. [Modelos de chave](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **Login de provedores.** Use Sign in with ChatGPT para a Responses API pública ou faça login no Microsoft 365 Copilot com uma conta profissional ou escolar. [PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **Novos provedores.** Replicate adiciona chat, junto com novos conectores para Cerebrium, Hetzner Inference e Grokified. [PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Dashboard redesenhado, centros de custo de equipe, Entra ID para acesso à API, login do dashboard com autenticação de dois fatores e manifestos do Kubernetes. [Notas da versão](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Modo headless, filtros de descoberta de modelos, fixação de modelos por chave, o roteador Nadir e o sidecar de compressão LLMLingua. [Notas da versão](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Roteamento que prioriza assinaturas, a estratégia `quota-weighted`, o dashboard de orquestração, suporte ampliado a idiomas e o plugin OpenCode v2. [Notas da versão](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, o catálogo Radar opcional, delegação de frota pelo OmniConductor e suporte para conectar o aplicativo para desktop a um servidor em execução. [Notas da versão](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Consulte [CHANGELOG.md](CHANGELOG.md) para ver todas as alterações e [ROADMAP.md](ROADMAP.md) para conhecer o trabalho planejado.

<br/>

## CLIs e agentes de programação compatíveis

O catálogo do dashboard lista **39 integrações** (28 ferramentas de programação e 11 agentes). O manifesto da CLI adiciona Gemini CLI, que é iniciado com `omniroute run`, e quatro ferramentas que ele pode apenas detectar. De todas elas, **8** são iniciadas com `omniroute run`, **12** podem ser configuradas com `omniroute configure` e **16** têm um comando `setup-*` dedicado. Escolha o caminho que corresponde ao que você deseja.

### Se você quiser iniciar uma ferramenta com um único comando

`omniroute run` inicia a ferramenta com a URL e a chave do OmniRoute no ambiente dela. Nada é gravado no disco.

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

# Ou escolha o provedor e o modelo interativamente e grave a própria configuração da ferramenta:
omniroute configure codex   # também: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

Todos os comandos respeitam o contexto remoto ativo (`omniroute connect <host>`). `--dry-run` exibe o ambiente e os argumentos exatos sem executar nada, e `--api-key-env NAME` mantém a chave fora do histórico do shell. Qwen Code e Gemini CLI são executados em um diretório pessoal temporário, que é excluído ao sair. WhyCodes lê o provedor somente de `config.toml`; portanto, execute `setup-whycodes` uma vez antes de `run whycodes`. → [Integrações de CLI](docs/guides/CLI-INTEGRATIONS.md)

### Se você quiser que o OmniRoute grave a configuração da ferramenta

`omniroute configure <tool>` permite escolher um provedor e um modelo e, em seguida, grava o próprio arquivo de configuração da ferramenta. Todos os oito destinos de inicialização são compatíveis, além das quatro ferramentas abaixo. Outras quatro ferramentas têm um comando `setup-*` dedicado.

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

| <img width="2000" height="0" alt=""> Ferramenta                                              | Comando                        | O que ela grava                                   |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                           |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                              |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                           |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                             |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json                  |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                                 |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                       |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                           |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                    |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                           |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                     |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | perfil de autenticação do 5dive                   |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Nada; imprime as etapas de configuração do Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON de importação do Roo e ponteiro autoImport   |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                        |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json do Zed                              |

### Se sua ferramenta aceita apenas uma URL base

Estas entradas do catálogo têm um guia específico por ferramenta no painel. Defina a URL base compatível com OpenAI ou Anthropic da ferramenta como `http://localhost:20128/v1` e use uma chave de API do OmniRoute. Três delas (Factory Droid, Cursor Agent CLI e Warp AI) oferecem suporte apenas parcial a uma URL base personalizada.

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

### Se sua ferramenta não tiver uma configuração de URL base ou for apenas detectada

Essas ferramentas não aceitam uma URL base personalizada. O ZCode se conecta por meio do servidor de aplicativos local, o Antigravity e o Kiro por meio dos destinos MITM do OmniRoute, e o Hermes tem uma entrada apenas com um guia (use o Hermes Agent para configurar a URL base). Amp, Devin CLI, Qoder CLI e Windsurf são detectados na sua máquina, mas não estão no catálogo.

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

### Também relatados como funcionais

deyin.ai e Zoo Code não estão no catálogo nem no manifesto da CLI. Configure-os como clientes genéricos compatíveis com OpenAI.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Os blocos de texto cinza indicam ferramentas cujo ícone não está armazenado neste repositório; eles são placeholders, não os logotipos dos projetos. Configuração por ferramenta → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Pacotes do OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, instalado por `omniroute setup opencode`) e [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). O antigo `@omniroute/opencode-provider` está obsoleto.</sub>

<a id="ai-providers"></a>

## 431 provedores AI, 74 com acesso gratuito

Cada número conta algo diferente. Nenhum deles é adicionado a outro.

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>Catálogo de bate-papo: listas de modelos estáticos de 255 provedores, 3.335 pares provider/model, 1.614 modelos brutos distintos IDs.</sub>

### Cada grande laboratório — por meio de um endpoint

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Perplexidade</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>18 de 431 provedores registrados mostrados. Veja todos eles na [Referência do Provedor](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

### Grátis todos os dias ou meses

Esses provedores oferecem acesso gratuito recorrente ou sem chave.

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Portal do quilo</b><br/><sub>Recorrente<br/>Quilo Auto Grátis, Tencent Hy3<br/>12 modelos gratuitos, sem limite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Solicitado</b><br/><sub>Recorrente<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Cerca de 200 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Recorrente<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Nenhum limite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Recorrente<br/>ERNIE 4.0 8K<br/>Nenhum limite de token publicado</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Polinizações</b><br/><sub>Sem chave<br/>24 modelos, sem chave<br/>O acesso anônimo é o melhor esforço</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Trabalhadores AI</b><br/><sub>Diário<br/>9 modelos<br/>10K Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Recorrente<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Cerca de 40 RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Diário<br/>modelos <code>:free</code><br/>Uma recarga única de US$ 10 aumenta o limite para 1.000 requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Recorrente<br/>Gemini 2.5 Flash, visualização Gemini 3 Flash<br/>Taxa limitada, sem limite de token publicado</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Diário<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Limite diário por modelo</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Mensal<br/>Comande uma família<br/>Cerca de 800 mil tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morfar</b><br/><sub>Mensal<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### Créditos de avaliação e inscrição

Essas avaliações e créditos de inscrição são ofertas únicas que se esgotam ou expiram.

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Crédito único de US$ 5, válido por 30 dias. É necessário cartão.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Créditos de inscrição em 9 modelos</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Modelos de $ 0 listados por SiliconFlow<br/>Crédito de US$ 1, mais modelos de US$ 0 após verificação de identidade</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 milhões de tokens na inscrição, sem cartão</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Crédito inicial de $ 1</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hiperbólico</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Crédito de teste de US$ 1–5</sub></td>
  </tr>
</table>

Limites do provedor e mudança de elegibilidade; verifique o provedor antes de confiar em uma cota. Catálogo completo [Referência do provedor](docs/reference/PROVIDER_REFERENCE.md) → · Limites, pools e orçamento matemático → [Free Tiers](docs/reference/FREE_TIERS.md) · Uso ao vivo → <code>/dashboard/free-tiers</code>

## Onde OmniRoute corre

> Um servidor, muitas casas: uma instalação npm global, um contêiner, um aplicativo de desktop, a barra de menu macOS ou um telefone Android. Os clientes então se conectam a ele a partir do navegador, VS Code ou OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### Execute o servidor

<table>
  <tr><th align="left">Plataforma</th><th align="left">Instalar</th><th align="left">Notas</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS e Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> ou <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> e <code>linux/arm64</code>. Imagens anteriores e o canal <code>next</code> permanecem no <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> ou Quadlet</td><td align="left">Unidades prontas em <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Servidor sem cabeça / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">somente API, painel desligado. Pacote Hardened Compose em <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Aplicativo de desktop (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Baixe dos lançamentos</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel e Apple Silicon), Linux <code>.AppImage</code> e <code>.deb</code> (x64 e arm64)</td></tr>
  <tr><td align="left" nowrap><b>Bandeja do sistema do CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows e Linux gráfico . O menu da bandeja abre o painel e os registros, alterna a inicialização automática e interrompe o servidor</td></tr>
  <tr><td align="left" nowrap><b>barra de menu macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Aplicativo comunitário. Supervisiona e atualiza automaticamente o servidor. Apple Silicon, macOS 13 +. <a href="#omniroutetray">Detalhes abaixo</a></td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Sem raiz. Precisa do Node 22.x ou 24.x + e ferramentas de construção para módulos nativos. Desative a otimização da bateria para mantê-la funcionando</td></tr>
  <tr><td align="left" nowrap><b>Da fonte</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Hackeie e contribua</td></tr>
</table>

> [!NOTE]
> **Node.js é o tempo de execução compatível.** Um caminho de compatibilidade de melhor esforço permite que `bun install -g omniroute` inicie `bun:sqlite`, sem a mesma garantia de suporte.

### Conecte-se a um servidor em execução

<table>
  <tr><th align="left">Cliente</th><th align="left">Como</th><th align="left">Notas</th></tr>
  <tr><td align="left" nowrap><b>Navegador / PWA</b></td><td align="left" nowrap>Abra o painel → "Adicionar à tela inicial" / "Instalar aplicativo"</td><td align="left">Android, iOS e desktop Chrome/Edge. Executa tela cheia e armazena em cache ativos estáticos; o servidor deve permanecer acessível para roteamento</td></tr>
  <tr><td align="left" nowrap><b>Código VS Copilot -papo</b></td><td align="left" nowrap>Instale o <b>OmniCopilot</b> extensão</td><td align="left">modelos OmniRoute no seletor nativo Copilot Chat. <a href="#omnicopilot">Detalhes abaixo</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> ou <code>@omniroute/opencode-provider</code></td><td align="left">Grava a configuração do provedor OpenCode para seu gateway</td></tr>
</table>

### Instantâneo de distribuição

Coletado em 06/12/2026.

| Medir                                       |     Contar | Escopo                                                                                                           |
| ------------------------------------------- | ---------: | ---------------------------------------------------------------------------------------------------------------- |
| downloads npm, últimos 30 dias              |   300,000+ | `omniroute`, os 30 dias anteriores à data da coleta                                                              |
| Docker puxa, ambas as imagens               | 2,320,000+ | `diegosouzapw/omniroute` e `cheaperinference/omniroute`, desde fevereiro de 2026                                 |
| Todos os downloads de ativos GitHub release |   677,000+ | Instaladores mais manifestos de atualização, arquivos de origem, SBOMs e pacotes opcionais                       |
| downloads npm desde a primeira publicação   | 1,450,000+ | `omniroute`, 14 de fevereiro – 15 de novembro de 2026                                                            |
| Docker puxa, imagem histórica               |  2,167,893 | `diegosouzapw/omniroute`, fevereiro – 29 de novembro de 2026                                                     |
| Docker pulls, imagem da organização         |      7,906 | `cheaperinference/omniroute`, a imagem oficial, 16 a 29 de novembro de 2026                                      |
| Downloads do instalador de desktop          |   201,000+ | Liberar ativos que terminam em `.exe`, `.dmg`, `.AppImage` ou `.deb`, 283 lançamentos, em 16 de novembro de 2026 |
| OmniCopilot, mercado de código VS           |    54,400+ | Estatística `install` do mercado, em 2 de dezembro de 2026                                                       |
| OmniCopilot, Abra VSX                       |    23,800+ | Abra VSX `downloadCount`, em 2 de dezembro de 2026                                                               |
| downloads OmniRouteTray DMG                 |     1,600+ | Todos os lançamentos `zoispag/omniroute-tray`, a partir de 16 de novembro de 2026                                |

<sub>O coletor atualiza diariamente as três primeiras linhas e cada linha restante é uma pesquisa manual datada em sua célula Escopo. Downloads, instalações e pulls não são usuários únicos e cada linha mantém seu próprio escopo, portanto, as linhas não são somadas. Fontes: downloads npm API, Docker Hub API, GitHub Releases API, galeria do Visual Studio Marketplace API, Open VSX API. Os emblemas acima são atualizados ao vivo.</sub>

<sub>Guias: [Docker](docs/guides/DOCKER_GUIDE.md) · [Modo sem cabeça](docs/guides/HEADLESS.md) · [Desktop](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Bandeja da barra de menu](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: OmniRoute dentro do chat Copilot nativo do código VS

> Nenhuma nova barra lateral e nenhum novo chat UI. Cada modelo de chat que seu OmniRoute atende aparece no** Seletor de modelo Copilot Chat que você já usa** e o modo de agente do Copilot, a chamada de ferramenta, os servidores MCP e as instruções personalizadas continuam funcionando no modelo que você escolher.

Instalar**OmniCopilot** , inicie seu servidor OmniRoute (o padrão da extensão é `http://localhost:20128`) e abra Copilot Chat → model picker →** Gerenciar modelos…** →**OmniRoute** e marque os modelos desejados. No editor você também pode abrir o** Extensões** visualizar, pesquisar** "OmniRoute"** e clique** Instalar** .

<table>
  <tr><th align="left">Loja</th><th align="left">Instalar</th><th align="left">Editores</th><th align="right">Instantâneo, 2 de dezembro de 2026</th></tr>
  <tr><td align="left" nowrap><b>Mercado de código VS</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">Código VS estável e Insiders</td><td align="right">54.400 instalações +</td></tr>
  <tr><td align="left" nowrap><b>Abra o registro VSX</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, servidor de código, Gitpod, Antigravity, Kiro</td><td align="right">23.800 downloads +</td></tr>
</table>

<sub>Lançamento atual em ambas as lojas: <b>1.5.3</b> (publicado em 29 de novembro de 2026). As instalações do Marketplace e os downloads do Open VSX são métricas diferentes e não são somadas. Um fork deve implementar o provedor de chat API do VS Code para que os modelos apareçam.</sub>

<table>
  <tr><th align="left">Capacidade</th><th align="left">O que você ganha</th></tr>
  <tr><td align="left" nowrap><b>Modo agente e chamada de ferramenta</b></td><td align="left">É executado no provedor de modelo de linguagem nativo do VS Code API, portanto, o modo de agente, as ferramentas, os servidores MCP e as instruções do Copilot funcionam inalterados. nomes de ferramentas MCP com mais de 64 caracteres são encurtados na conexão e restaurados</td></tr>
  <tr><td align="left" nowrap><b>Visão</b></td><td align="left">Modelos sinalizados como com capacidade de visão no catálogo OmniRoute aceitam anexos de imagens no chat</td></tr>
  <tr><td align="left" nowrap><b>Raciocínio de streaming</b></td><td align="left">Os modelos de pensamento mostram seu raciocínio acima da resposta à medida que ela é transmitida. No código VS 1.120 +, um <b>Esforço de pensamento</b> menu envia <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Preços e combos no selecionador</b></td><td align="left">Cada modelo mostra seu preço e janela de contexto. combos OmniRoute aparecem como modelos, com sua estratégia e passos</td></tr>
  <tr><td align="left" nowrap><b>Conexão e uso</b></td><td align="left">Ponto da barra de status, porcentagem do limite diário e um painel da barra de atividades com os gastos da sua chave e cotas do provedor (precisa de um servidor OmniRoute na versão 3.8.50 ou posterior)</td></tr>
  <tr><td align="left" nowrap><b>Chaves mantidas em segurança</b></td><td align="left">Chave API no código VS SecretStorage (chaveiro OS ), vinculado ao servidor para o qual foi salvo. Chave opcional por espaço de trabalho</td></tr>
  <tr><td align="left" nowrap><b>Codificação CLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> escreve perfis OmniRoute para Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode e mais</td></tr>
  <tr><td align="left" nowrap><b>Painel em uma guia</b></td><td align="left">Abre o painel OmniRoute em uma guia do editor quando o servidor foi construído com <code>DASHBOARD_ALLOW_EMBED=vscode</code>; caso contrário, ele volta para o navegador</td></tr>
  <tr><td align="left" nowrap><b>42 idiomas</b></td><td align="left">A extensão UI segue o idioma de exibição do seu código VS</td></tr>
</table>

> [!NOTE]
> **Requisitos.** OmniCopilot precisa** Código VS 1.104 +** . De** Código VS 1.122** , os modelos de provedor funcionam sem login GitHub ou plano Copilot ; versões mais antigas também precisam de um plano Copilot conectado. As conclusões inline e os recursos baseados em incorporações ficam fora do provedor API e ainda precisam GitHub Copilot. Em Copilot Business/Enterprise, os administradores podem desabilitar provedores de modelos de terceiros. O uso upstream segue os preços e cotas de cada provedor.

<sub>Fonte, edições e lançamentos: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Configuração, contagens de seletores, guia do painel e solução de problemas: [código VS Copilot Chat guide](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: OmniRoute na barra de menu macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** mantém `omniroute serve` em execução na barra de menu: ele inicia o servidor, mantém-no ativo durante as reinicializações e o atualiza no lugar, sem nenhum terminal aberto. Construído com [Tauri v2](https://v2.tauri.app/), ele vem com seu próprio tempo de execução Node 24 assinado e uma instalação OmniRoute de propriedade do aplicativo, e compartilha sua configuração e banco de dados `~/.omniroute/` existentes.

<table>
  <tr><th align="left">Recurso</th><th align="left">O que isso faz</th></tr>
  <tr><td align="left" nowrap><b>Supervisão do servidor</b></td><td align="left">Gera <code>omniroute serve</code> ou adota uma instância já em execução; reinicialização com um clique</td></tr>
  <tr><td align="left" nowrap><b>Integridade do gateway</b></td><td align="left">Provedores ativos, latência p95, taxa de prompt-cache e disjuntores abertos em uma linha de status</td></tr>
  <tr><td align="left" nowrap><b>Cotas</b></td><td align="left">Barras de cota do provedor e limites Claude session/weekly com contagem regressiva redefinida, mostrados como % restante ou % usado; ocultar contas que você não precisa</td></tr>
  <tr><td align="left" nowrap><b>Custo e tendência</b></td><td align="left">Gaste hoje, ontem, 1D, 7D ou 30D, em dólares ou tokens, além de um sparkline de uso de 30 dias</td></tr>
  <tr><td align="left" nowrap><b>Atualização automática</b></td><td align="left">Instala novas versões OmniRoute : instalação em etapas, troca atômica, reversão em caso de falha. Também sinaliza uma versão de bandeja mais recente</td></tr>
  <tr><td align="left" nowrap><b>Médico, registros, painel</b></td><td align="left">Diagnóstico com um clique, logs do servidor e painel do link da porta</td></tr>
  <tr><td align="left" nowrap><b>Somente bandeja, comece no login</b></td><td align="left">Nenhum ícone de encaixe; segue o espaço ativo, incluindo aplicativos em tela cheia; lançamento opcional no login</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura ou mais recente. Último lançamento <b>v0.1.22</b>; <b>1.600 downloads + DMG</b> em lançamentos a partir de 16 de novembro de 2026. Prefere um download? Obtenha o <code>.dmg</code> de <a href="https://github.com/zoispag/omniroute-tray/releases">Lançamentos</a>; a compilação é assinada ad-hoc, então execute <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> uma vez (o Homebrew faz isso para você).<br/>Um projeto comunitário de <a href="https://github.com/zoispag">@zoispag</a> (MIT), não é um lançamento oficial OmniRoute.</sub>

<br/>

## Privado e local-first

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="Privado e local-first — o gateway e o plano de controle do OmniRoute são executados na sua máquina. Os prompts são enviados ao provedor upstream selecionado para cada solicitação; o OmniRoute não adiciona nenhuma etapa hospedada de processamento de prompts e a telemetria vem desabilitada por padrão. As credenciais são criptografadas em repouso com AES-256-GCM; os controles incluem escopo de chaves de API, filtragem de IP, limites de taxa, proteções contra injeção de prompts, limpeza de cabeçalhos upstream, redação opcional de PII, erros sanitizados e um registro de auditoria local em SQLite. O OmniRoute é licenciado sob a licença MIT e pode ser hospedado por você."/>

<sub>📖 [Autorização](docs/architecture/AUTHZ_GUIDE.md) · [Proteções](docs/security/GUARDRAILS.md) · [Conformidade](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## CLI completo, MCP e A2A

> O OmniRoute inclui um cliente de linha de comando com **91 comandos e grupos de comandos de nível superior** (754 comandos contando os subcomandos), um **servidor MCP com 110 ferramentas e 33 escopos** e um **agente A2A com 6 habilidades**. Scripts, terminais e agentes de IA podem operar o mesmo gateway.

### Uma CLI de verdade, não apenas `start`

```bash
omniroute                 # inicia o gateway e o dashboard (porta 20128)
omniroute setup           # assistente guiado da primeira execução
omniroute repl            # chat interativo no terminal (/model /combo /skill /memory)
omniroute chat "hello"    # prompt de execução única; também lê --file ou --stdin
omniroute doctor          # verifica a configuração, o banco de dados, as portas, o runtime do Node e as dependências nativas
```

A flag global `--output table|json|jsonl|csv` torna os mesmos comandos utilizáveis em scripts e CI.

### Modo remoto: a CLI no seu laptop, o OmniRoute em um servidor

Faça login uma vez em um servidor remoto. A CLI o salva como um **contexto** e, depois, os comandos são executados nesse servidor até que você alterne de volta.

```bash
omniroute connect omniroute.example.com          # solicita a senha e salva um token com escopo como contexto
omniroute models                                 # executa no servidor remoto
omniroute configure codex                        # escolhe um modelo remoto e grava um perfil local do Codex
omniroute tokens create --name ci --scope read   # cria um token mais restrito para outra máquina
omniroute contexts use default                   # alterna de volta para o servidor local
```

| Escopo do token | <img width="2000" height="0" alt=""> O que ele permite                          |
| --------------- | ------------------------------------------------------------------------------- |
| `read`          | Listar e inspecionar: modelos, status, logs, uso                                |
| `write`         | `read` mais configurar e aplicar: configuração do cliente, chaves, configuração |
| `admin`         | `write` mais gerenciar: tokens, provedores, serviços, políticas                 |

Um host sem protocolo recebe `http://` e a porta 20128; passe uma URL `https://` completa quando o servidor estiver atrás de TLS. As rotas que podem gerar processos permanecem disponíveis apenas no loopback, independentemente do token.
<sub>[Guia do modo remoto](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="Demonstração animada do terminal da CLI do OmniRoute executando omniroute providers list, omniroute combo list e omniroute health com dados de exemplo, sobre uma sequência dos 91 comandos e grupos de nível superior: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate e outros."/>

</div>

### Conecte um agente

Um agente, ou o seu próprio código, pode controlar o roteamento, os provedores, as combinações, o cache, a compressão e a memória por meio de qualquer uma destas interfaces. Os caminhos HTTP são servidos pelo gateway, por padrão em `http://localhost:20128`.

| Interface               | Endpoint ou comando        | Use para                                                                                       |
| ----------------------- | -------------------------- | ---------------------------------------------------------------------------------------------- |
| MCP via stdio           | `omniroute --mcp`          | Claude Desktop, Cursor e outros clientes MCP locais                                            |
| MCP via Streamable HTTP | `/api/mcp/stream`          | Clientes MCP remotos: 110 ferramentas, 33 escopos, cada chamada registrada no log de auditoria |
| MCP via SSE             | `/api/mcp/sse`             | Clientes que ainda usam o transporte SSE                                                       |
| Descoberta A2A          | `/.well-known/agent.json`  | Cartão do agente: informa a outros agentes o que o OmniRoute pode fazer                        |
| Execução A2A            | `POST /a2a`                | Tarefas JSON-RPC 2.0, síncronas ou transmitidas via SSE, em 6 habilidades                      |
| API REST                | `/v1/*`                    | Chat, Responses, embeddings, imagens, áudio e OCR compatíveis com OpenAI                       |
| Webhooks                | `/api/webhooks`            | Eventos para Slack, Discord, Telegram ou qualquer URL com assinatura HMAC                      |
| CLI remota              | `omniroute connect <host>` | Controlar uma instância remota com tokens de acesso com escopo                                 |

As seis habilidades A2A são `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` e `list-capabilities`.

**Antes de conectar:**

- **O MCP via HTTP começa desabilitado.** Ative-o com `omniroute mcp enable --transport streamable-http` ou na página Endpoints do dashboard. Um transporte HTTP fica ativo por vez: `streamable-http` disponibiliza `/api/mcp/stream`, e `sse` disponibiliza `/api/mcp/sse`.
- **O A2A começa desabilitado.** Ative-o na página Endpoints do dashboard. `POST /a2a` então segue as mesmas regras de chave de API que `/v1`.
- **O MCP remoto precisa de uma chave adequada.** `/api/mcp/*` responde somente ao loopback por padrão. De outro host, envie uma chave com `manage` ou `admin` (todas as ferramentas), ou com `mcp:connect` mais os escopos das ferramentas de que você precisa. Para chaves sem `manage`/`admin`, os escopos das ferramentas são sempre aplicados.

```bash
# Dê ao Claude Code o conjunto de ferramentas OmniRoute via MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[Servidor MCP](docs/frameworks/MCP-SERVER.md) · [Servidor A2A](docs/frameworks/A2A-SERVER.md) · [Protocolos de agentes](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [Níveis de proteção de rotas](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## Economize 15–95% dos tokens — automaticamente

### Como funciona — pipeline, arquitetura e matemática da economia

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="Pipeline de compressão do OmniRoute: uma solicitação ilustrativa de 10.000 tokens do cliente passa por 13 mecanismos combináveis — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra e OmniGlyph — e pode chegar ao provedor com cerca de 1.080 tokens no exemplo empilhado documentado. O conteúdo estruturado é protegido por salvaguardas de preservação e verificações de fidelidade por etapa; modos explicitamente com perdas ou experimentais podem transformar o conteúdo elegível."/>

A combinação empilhada padrão executa `RTK → Caveman`. Quando ambos atuam sobre o mesmo payload de ferramenta/contexto, as economias se acumulam:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Blocos de código, URLs, JSON e dados estruturados são **sempre protegidos** pelo mecanismo de preservação.

> **Por que usar muitos tokens quando poucos resolvem?** Todas as solicitações passam pelo pipeline de compressão do OmniRoute **de forma transparente** — sem alterações no cliente. Agora ele é uma **pilha de 13 mecanismos combináveis** que são executados em ordem e podem ser combinados conforme cada combinação de roteamento — desenvolvida com base nas ideias de [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ 90K+), [LLMLingua-2](https://github.com/microsoft/LLMLingua) e [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### A pilha de 13 mecanismos

Os mecanismos são executados na ordem do pipeline; cada um pode ser ativado ou desativado e configurado de forma independente por combinação:

<table>
  <tr><th align="center">#</th><th align="left">Mecanismo</th><th align="left">O que ele faz</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Remove conteúdo repetido entre turnos (endereçado pelo conteúdo, entre turnos)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Arquiva blocos grandes atrás de marcadores de recuperação, buscados sob demanda</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Remoção de espaços em branco + redução de URLs de imagens (linha de base com baixa latência)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Filtragem inteligente, deduplicação e truncamento de resultados de ferramentas (ciente de comandos)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">JSON priorizando a ausência de perdas + compressão diagnóstica limitada para saídas de shell/patch/pesquisa/build (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Compactação tabular sem perdas de matrizes JSON (~30%) por meio de um codec <b>GCF</b> incluído no fornecedor</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Pontuação extrativa de frases com base na última consulta do usuário</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Compressão de prosa baseada em regras (~65–75% na saída)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Sumarização + envelhecimento progressivo de turnos antigos</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Poda semântica por ML via MobileBERT ONNX — segura para código, assíncrona</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Poda heurística de tokens com uma camada opcional de modelo pequeno (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Codificação experimental do contexto como imagem para Claude Fable 5 medido no protocolo Anthropic direto; os transformers GPT 5.6 permanecem em modo de falha fechada enquanto aguardam comprovantes do provedor. Quatro perfis de compressão (agressivo por padrão, equilibrado, seguro para código, passagem direta) (mais agressivo; ativação opcional)</td></tr>
</table>

Blocos de código, URLs e dados estruturados são **sempre preservados** byte a byte. **Predefinições com um clique** combinam os mecanismos:

<table>
  <tr><th align="left">Modo</th><th align="left">Economia</th><th align="left"><img width="2000" height="0" alt=""> Melhor para</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Padrão seguro sempre ativado</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Programação diária</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Sessões longas com muitas ferramentas</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Economia máxima</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Saídas de shell/test/build/git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Prompts mistos + logs de ferramentas</td></tr>
</table>

**Exemplo real — modo Standard:**

> **Antes (69 tokens):** _"O motivo pelo qual seu componente React está sendo renderizado novamente provavelmente é que você está criando uma nova referência de objeto a cada ciclo de renderização. Quando você passa um objeto embutido como prop, a comparação superficial do React o considera um objeto diferente todas as vezes, o que aciona uma nova renderização. Eu recomendaria usar useMemo para memorizar o objeto."_
>
> **Depois (19 tokens):** _"Nova referência de objeto a cada renderização. Prop de objeto embutido = nova referência = nova renderização. Envolva em useMemo."_
>
> **Mesma resposta. 72% menos tokens. Zero perda de precisão.** ✅

**Exemplo em PT-BR — modo [Troglodita](https://github.com/leninejunior/troglodita):**

> **Antes (42 tokens):** _"O problema é que o componente está re-renderizando porque uma nova referência de objeto está sendo criada em cada ciclo de renderização. Eu recomendaria usar useMemo."_
>
> **Depois (12 tokens):** _"Re-render: ref nova cada ciclo (objeto inline recriado). Usar `useMemo`."_
>
> **Mesma resposta. ~70% menos tokens. Precisão técnica intacta.** ✅

<br/>

### Além dos mecanismos — estilos de saída, o seletor adaptativo e controle por solicitação

Modele a resposta, defina como alvo a janela de contexto do modelo ou escolha um plano de compressão por solicitação.

#### Estilos de saída

| Estilo                                 | <img width="2000" height="0" alt=""> O que faz                                         |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| Prosa concisa                          | Remove preenchimentos e ressalvas, preservando os detalhes técnicos.                   |
| Menos código                           | Solicita a menor alteração funcional e reutiliza o código existente.                   |
| Rabo de cavalo (dev sênior preguiçoso) | Verifica o que pode ser reutilizado ou removido e solicita uma correção da causa raiz. |
| Tenho TDAH (ação em primeiro lugar)    | Começa pela ação, numera as etapas e termina com um próximo passo concreto.            |
| CJK conciso (文言)                     | Usa chinês clássico conciso. Disponível para `zh`.                                     |

Cada estilo tem intensidades `lite`, `full` e `ultra`. Adicione um estilo com uma entrada no registro de estilos de saída.

#### Orçamento de contexto adaptativo

| Configuração | Opções                                                                                                                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Política     | `reserve-output` (padrão) reserva espaço para a resposta e uma margem de segurança. `percentage` usa uma parcela da janela de contexto. `absolute` define um alvo fixo de tokens.                          |
| Modo         | `floor` pode elevar o plano selecionado para ajustá-lo à janela de contexto. `replace-autotrigger` usa o orçamento para a escalada automática. `off` mantém o acionamento automático por limite de tokens. |

#### Onde a compressão é decidida

| Ordem | <img width="2000" height="0" alt=""> Origem                                     |
| ----- | ------------------------------------------------------------------------------- |
| 1     | Cabeçalho de solicitação `x-omniroute-compression` reconhecido                  |
| 2     | Substituição da combinação de roteamento                                        |
| 3     | Perfil nomeado ativo                                                            |
| 4     | Orçamento de contexto adaptativo ou acionamento automático por limite de tokens |
| 5     | Padrão do painel de compressão                                                  |
| 6     | Desativada quando nenhum plano se aplica                                        |

A chave global de compressão tem prioridade sobre esta tabela. O cabeçalho de resposta `X-OmniRoute-Compression` informa `<mode>; source=<source>`.

[Guia de compressão](docs/compression/COMPRESSION_GUIDE.md) · [Compressão RTK](docs/compression/RTK_COMPRESSION.md) · [Mecanismos de compressão](docs/compression/COMPRESSION_ENGINES.md)

O harness de avaliação opcional (`npm run eval:compression`) compara a fidelidade das respostas e a economia de tokens em um corpus fixo.

<br/>

<a id="quick-start"></a>

# Início rápido

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="Início rápido do OmniRoute em seis etapas. Verifique com node --version se o Node.js é a versão 22.22.2 ou posterior na série 22.x, ou 24.x, 25.x ou 26.x. Execute npm install -g omniroute e, em seguida, omniroute. Abra o painel em http://localhost:20128, defina uma senha e conecte um provedor. Em Chaves de API, crie uma chave do OmniRoute e salve-a quando ela for exibida. Envie uma solicitação POST para /v1/chat/completions com o modelo auto. GET /v1/models lista o que sua chave pode acessar. Execute omniroute configure codex ou omniroute run claude --model auto para conectar sua ferramenta de programação.">

<sub>Intervalo de versões do Node.js definido em <code>engines.node</code> no <a href="package.json">package.json</a>. Sem uma senha do painel, você não pode adicionar provedores durante a configuração. Configuração manual da ferramenta: <a href="docs/guides/CLI-INTEGRATIONS.md">Integrações de CLI</a>.</sub>

**Primeira solicitação**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Verifique quais modelos sua chave pode acessar**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Configurações manuais da ferramenta**

```txt
URL base: http://localhost:20128/v1
Chave de API:  [a chave do Painel → Chaves de API]
Modelo:        auto            (roteia entre conexões elegíveis — ou escolha provedor/modelo)
```

> [!IMPORTANT]
> **Escolha de um provedor.** Escolha um cujos termos e cota atuais sejam adequados ao seu caso de uso. Os níveis gratuitos podem exigir cadastro, aprovação ou um método de pagamento. Consulte o [Guia de níveis gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md); a disponibilidade sem chave não é garantida, e os provedores marcados com `tos: avoid` são excluídos de `auto` por padrão.

> [!TIP]
> **Avisos de instalação.** `npm warn ERESOLVE` e os avisos de dependências peer [não causam problemas](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Instale com os hooks de ciclo de vida bloqueados.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> A árvore de consumidores do npm fornece o prebuild do SQLite, o binding wreq específico da plataforma
> e o runtime opcional de CPU do ONNX. Se você já armazena credenciais da CLI no chaveiro
> do sistema, execute `omniroute runtime repair --keytar` para preparar esse binding
> explicitamente. Consulte a [solução de problemas da instalação do npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web e outros provedores de cookies da Web.** O pacote npm inclui o Playwright, mas não o binário do Chromium. Consulte a observação sobre a [configuração do Chromium do Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium) antes de fazer a primeira solicitação a um provedor da Web.

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Outros métodos de instalação</b><br/>
      Docker, código-fonte, pnpm, Arch Linux e o aplicativo para desktop.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Guia de configuração → Métodos de instalação</a> · <a href="docs/guides/DOCKER_GUIDE.md">Guia do Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Algo não está funcionando?</b><br/>
      <code>omniroute doctor</code> verifica o banco de dados e o endpoint de integridade do servidor.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Solução de problemas</a></sub>
    </td>
  </tr>
</table>

**Clientes que não podem enviar cabeçalhos personalizados**

O OmniRoute também expõe aliases de compatibilidade tokenizados:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Use-os somente com clientes que não podem anexar `Authorization: Bearer ...`. A autenticação por cabeçalho continua sendo o modo preferencial.

<br/>

<br/>

## Mais métodos de instalação — Docker, código-fonte, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` acompanha o maior SemVer estável **publicado**. Ele não acompanha o `main` do git. Fixe `:X.Y.Z` para GitOps. Consulte [Canais de lançamento do Docker](docs/guides/DOCKER_GUIDE.md#release-channels).A imagem fixa **`OMNIROUTE_MEMORY_MB=1024`**. Isso é suficiente para o painel e um chat leve. **Agentes de programação** (`POST /v1/responses` do Claude Code, Codex, Grok, …) precisam de um heap V8 muito maior, caso contrário o processo apresenta `FATAL ERROR` em ~12 GiB com dois contextos longos sobrepostos. Dimensione o contêiner acima do heap (os buffers nativos ficam fora do V8):

| <img width="2000" height="0" alt=""> Carga de trabalho | Heap (`-e OMNIROUTE_MEMORY_MB`) | Contêiner (`--memory`) |
| ------------------------------------------------------ | ------------------------------- | ---------------------- |
| Painel / chat leve                                     | `1024` (padrão da imagem)       | ≥2 g                   |
| Um agente de programação                               | `8192`                          | ≥10 g                  |
| Dois `/v1/responses` longos simultâneos                | `10240`–`12288`                 | ≥12–16 g               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Tabela completa: [Guia do Docker — RAM em tempo de execução](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Canal Docker de pré-lançamento:** `diegosouzapw/omniroute:next` e
> `diegosouzapw/omniroute:next-web` acompanham o branch padrão atual `release/v*`.
> Essas tags mutáveis destinam-se apenas a testar correções não lançadas e
> **não têm suporte para produção**. Consulte
> [Canais de lançamento do Docker](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

A instalação padrão com `bun install` e a instalação global (`bun install -g omniroute`) são compatíveis por meio da detecção do runtime do Bun:

- **`bun:sqlite` integrado**: o OmniRoute usa o driver integrado `bun:sqlite` do Bun ao ser executado no Bun, recorrendo a `better-sqlite3` no Node.js ou a `sql.js`.
- **Seleção automática do bundler Webpack no desenvolvimento**: o desenvolvimento (`bun run dev`) detecta automaticamente o Bun e desabilita o Turbopack em favor do Webpack para evitar incompatibilidades com bindings nativos do V8. As compilações de produção (`bun run build`) seguem `OMNIROUTE_USE_TURBOPACK` exatamente como no Node: Turbopack por padrão, `OMNIROUTE_USE_TURBOPACK=0` para compilar com Webpack (`Dockerfile.bun` o expõe como um `--build-arg`).
- **Dockerfile dedicado para Bun**: `Dockerfile.bun` em múltiplos estágios para implantações de produção nativas do Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Instale e execute com Bun
bun install
bun run dev
```

**🛠️ A partir do código-fonte**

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
# Usando flakes do Nix
nix develop
npm run dev

# Ou usando devbox
devbox run npm run dev
```

📖 [Guia do Docker](docs/guides/DOCKER_GUIDE.md) — perfis do Compose, HTTPS com Caddy, túneis do Cloudflare.

**🦭 Podman**

```bash
# 1. Prepare o diretório de dados montado por bind
mkdir -p data

# 2. Somente Podman rootless local no Linux (nunca um cliente remoto do Podman Machine):
podman unshare chown 1000:1000 ./data

# 3. Defina a indicação do runtime, compile a imagem local do Compose e inicie
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

No macOS ou Windows, o Podman usa uma Podman Machine remota: ignore `podman unshare` e
siga as [orientações sobre o diretório de dados específicas da topologia](contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Guia do Podman](contrib/podman/README.md) — compilações do Compose, Podman Machine e
configuração do Quadlet no Linux/systemd.

**Desenvolvimento local**

Execute `npm ci` e, em seguida, `npm run setup:dev` no checkout do código-fonte. O comando de configuração
prepara as ferramentas de desenvolvimento revisadas, verifica as dependências nativas, cria ou atualiza
`.env` e instala os hooks do Husky. Inicie o aplicativo com `npm run dev`.

Para um runtime sem painel, use o perfil `base` do Docker (acima) ou o
[guia do Termux](docs/guides/TERMUX_GUIDE.md). A CLI e o painel web são servidos pelo
mesmo processo em uma única porta, portanto atualmente não há um pacote separado apenas para a CLI.

<br/>

# OmniRoute em ação

## Guias de vídeo

Os criadores da comunidade publicaram milhares de vídeos sobre OmniRoute. Use a lista que corresponde ao que você precisa.

### Se você quiser ver alguém configurando

Passos recentes. Cada link foi verificado em relação ao endpoint oEmbed de YouTube em 16/11/2026.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 23/10/2026</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Criador                                                           | O que cobre                                                            | Publicado  | Visualizações no instantâneo |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------- | ---------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Instale e configure OmniRoute com APIs LLM gratuito para código Claude | 2026-11-04 |                       55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Conecte Claude, GPT e Gemini ao OmniRoute                              | 2026-10-23 |                        1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Execute o Agente Hermes através OmniRoute (em árabe)                   | 2026-11-05 |                       12,711 |

### Se você quiser os vídeos mais assistidos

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

|   # | Criador <img width="2000" height="0" alt="">                                    | Plataforma     | Publicado  | Visualizações conhecidas |
| --: | ------------------------------------------------------------------------------- | -------------- | ---------- | -----------------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                      | Instagram      | 2026-07-18 |                3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                         | Instagram      | 2026-08-05 |                1,454,535 |
|   3 | [Amidia AI e tecnologia](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)           | YouTube        | 2026-08-21 |                1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)              | YouTube        | 2026-07-26 |                  785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                     | Instagram      | 2026-07-02 |                  692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)    | TikTok         | 2026-08-06 |                  685,788 |
|   7 | [Milereevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29 |                  620,400 |
|   8 | [Nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)    | TikTok         | 2026-08-09 |                  610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                  | YouTube        | 2026-07-22 |                  547,609 |
|  10 | [Nick Automatiza](https://www.youtube.com/shorts/fZIBK_4fKq8)                   | Shorts YouTube | 2026-07-18 |                  426,596 |

Os títulos e legendas dos criadores são próprios. Alguns prometem mais do que garantias OmniRoute ; as cotas e os termos do provedor decidem o que você realmente obtém.

### Se você quiser os números

| Plataforma <img width="2000" height="0" alt=""> |    Vídeos | Visualizações conhecidas |
| ----------------------------------------------- | --------: | -----------------------: |
| YouTube                                         |     2,241 |               15,777,751 |
| Instagram                                       |       620 |               17,429,503 |
| TikTok                                          |       695 |               11,867,295 |
| **Total**                                       | **3,556** |           **45,074,549** |

Instantâneo de 06/12/2026:** 3.556 vídeos únicos** (YouTube 2.241 · TikTok 695 · Instagram 620),** 45.074.549 visualizações conhecidas** ,** 2.155 canais e perfis** . As duplicatas são mescladas pelo canônico URL, mantendo a contagem mais alta; vídeos sem contagem de visualizações ainda não são contados. Os tempos de coleta variam de acordo com a plataforma.

### Se você fez um vídeo

**Fez um vídeo sobre OmniRoute?** Abra um [problema](https://github.com/cheaper-inference/OmniRoute/issues/new) ou [discussão](https://github.com/cheaper-inference/OmniRoute/discussions) com o link e nós o adicionaremos aqui.

<br/>

<br/>

<div align="center">

# Comunidade e Ajuda

> Tudo em um só lugar — seguir o mantenedor, conversar com a comunidade ou abrir um problema.

| Canal                                        | Onde / como                                                                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 💼**LinkedIn** — siga o mantenedor           | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                             |
| 🐙**GitHub** — siga para lançamentos e dicas | [@diegosouzapw](https://github.com/diegosouzapw)                                                                                      |
| 💬 **Discord**                               | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                                |
| ✈️ **Telegram**                              | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                                |
| 🟢**WhatsApp — 🌍 Global**                   | [junte-se ao grupo](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                                  |
| 🟢**WhatsApp — 🇧🇷 Brasil**                   | [entrar no grupo](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                                    |
| 🌍** Site**                                  | [omniroute.online](https://omniroute.online)                                                                                          |
| 🌍** Comunidade 🌍StHub OmniRoute (grátis)** | [portal](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                                       |
| 📦** Código fonte**                          | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                              |
| 🐛** Reportar um bug**                       | [abra um problema](https://github.com/cheaper-inference/OmniRoute/issues) — anexar saída `npm run system-info`                        |
| 🤝** Contribuir**                            | [CONTRIBUTING.md](CONTRIBUTING.md) · [Modelo de ramificação e liberação](docs/ops/BRANCHING_MODEL.md) · escolha um `good first issue` |
| 💚** Apoie o projeto**                       | [Maneiras de apoiar ↑](#-support-omniroute) · [Patrocinadores GitHub](https://github.com/sponsors/diegosouzapw)                       |

</div>

---

<br/>
<br/>

## Stack tecnológico

Com o que o OmniRoute é desenvolvido, conforme declarado em [`package.json`](package.json) na `release/v3.8.55`.

<table>
  <tr><th align="left">Camada</th><th align="left">Tecnologia</th></tr>
  <tr><td nowrap><b>Runtime</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x a partir de 22.22.2, e 24.x a 26.x). Bun 1.4.2 é fixado apenas para executar alguns scripts de build e um caminho de compatibilidade de melhor esforço; não é um runtime compatível oficialmente</td></tr>
  <tr><td nowrap><b>Linguagem</b></td><td>TypeScript 6 para o aplicativo e o mecanismo de streaming (<code>src/</code> e <code>open-sse/</code>); a CLI <code>omniroute</code> em <code>bin/</code> é JavaScript ES-module</td></tr>
  <tr><td nowrap><b>Framework</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4, com o Keak CI UI Kit incorporado (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>Banco de dados</b></td><td>SQLite com journaling WAL por meio de better-sqlite3, com uma cadeia de fallback de drivers — 178 módulos em <code>src/lib/db/</code>, 269 migrações</td></tr>
  <tr><td nowrap><b>Memória</b></td><td>Pesquisa de texto completo SQLite FTS5 + embeddings vetoriais quantizados em int8 com decaimento tipado; Qdrant opcional</td></tr>
  <tr><td nowrap><b>Esquemas</b></td><td>Zod 4 — contratos de API e validação de entrada/saída de ferramentas MCP</td></tr>
  <tr><td nowrap><b>Protocolos</b></td><td>MCP (stdio / SSE / Streamable HTTP, 110 ferramentas) + A2A v0.3 (JSON-RPC 2.0 + SSE), com compatibilidade de cliente A2A v1.0</td></tr>
  <tr><td nowrap><b>Streaming</b></td><td>Server-Sent Events (SSE) + ponte WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Compressão</b></td><td>15 mecanismos integrados, incluindo RTK, Caveman, LLMLingua-2 (ONNX, TinyBERT por padrão), headroom e OmniGlyph</td></tr>
  <tr><td nowrap><b>Autenticação e segurança</b></td><td>OAuth 2.0 (PKCE) + JWT + chaves de API + autenticação com escopo MCP · login opcional com Entra ID, OIDC e TOTP · AES-256-GCM em repouso · DOMPurify</td></tr>
  <tr><td nowrap><b>Discrição</b></td><td>wreq-js — imitação de impressão digital TLS JA3 / JA4, proxy de 3 níveis</td></tr>
  <tr><td nowrap><b>Resiliência</b></td><td>Disjuntor de circuito do provedor, cooldown de conexão, bloqueio de modelo, recuo exponencial, admissão adaptativa</td></tr>
  <tr><td nowrap><b>Registro</b></td><td>pino — registros JSON estruturados com contexto da solicitação</td></tr>
  <tr><td nowrap><b>Testes</b></td><td>Executor de testes do Node.js + Vitest + Playwright — mais de 9.500 arquivos de teste em <code>tests/</code> (unitários, integração, E2E, segurança, ecossistema)</td></tr>
  <tr><td nowrap><b>Plataformas</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · Desktop (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — publicação no npm por meio do Trusted Publishing (OIDC) e imagens no Docker Hub durante o lançamento</td></tr>
  <tr><td nowrap><b>Links</b></td><td><a href="https://omniroute.online">Site</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## Documentação

Cada arquivo Markdown em [`docs/`](docs/) fora das traduções está vinculado abaixo, além dos documentos que residem em outras partes do repositório (guia de contribuição, changelog, pacote READMEs, o arquivo OpenAPI ). O índice pesquisável é [`docs/README.md`](docs/README.md). As traduções para 66 idiomas estão em [`docs/i18n/`](docs/i18n/README.md).

| Se você…                                             | <img width="2000" height="0" alt=""> Leia primeiro                | Então navegue                      |
| ---------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------- |
| são novos no OmniRoute                               | [Índice de documentação](docs/README.md)                          | [13 documentos](#docs-start)       |
| estão implantando ou operando um servidor            | [Guia Docker](docs/guides/DOCKER_GUIDE.md)                        | [24 documentos](#docs-deploy)      |
| deseja controlar como as solicitações são roteadas   | [Motor de combinação automática](docs/routing/AUTO-COMBO.md)      | [20 documentos](#docs-routing)     |
| deseja monitorar gastos e cota                       | [Acompanhamento de custos e gastos](docs/guides/COST_TRACKING.md) | [10 documentos](#docs-usage)       |
| estão conectando um provedor específico              | [Referência do provedor](docs/reference/PROVIDER_REFERENCE.md)    | [33 documentos](#docs-providers)   |
| deseja salvar tokens ou adicionar contexto           | [Guia de compressão](docs/compression/COMPRESSION_GUIDE.md)       | [11 documentos](#docs-compression) |
| use uma ferramenta de codificação ou o omniroute CLI | [Integrações CLI](docs/guides/CLI-INTEGRATIONS.md)                | [17 documentos](#docs-cli)         |
| estão construindo contra o API                       | [Referência API](docs/reference/API_REFERENCE.md)                 | [17 documentos](#docs-api)         |
| deseja estender OmniRoute ou observar seu tráfego    | [Mercado de plug-ins](docs/frameworks/PLUGIN_MARKETPLACE.md)      | [16 documentos](#docs-extend)      |
| rotear o tráfego upstream por meio de proxies        | [Guia de proxy](docs/ops/PROXY_GUIDE.md)                          | [6 documentos](#docs-network)      |
| estão revisando a segurança                          | [Política de Segurança](SECURITY.md)                              | [17 documentos](#docs-security)    |
| quero entender o código                              | [Arquitetura](docs/architecture/ARCHITECTURE.md)                  | [10 documentos](#docs-internals)   |
| quero contribuir                                     | [Contribuindo](CONTRIBUTING.md)                                   | [25 documentos](#docs-project)     |
| estão procurando notas de ativos                     | [Ícones de bandeira](docs/assets/flags/README.md)                 | [1 documento](#docs-records)       |

<a id="docs-start"></a>

### Se você é novo no OmniRoute

Instale, conecte um primeiro provedor e conheça o painel. Assunto:** Começando** .

| Documento                                                                 | <img width="2000" height="0" alt=""> O que ele responde                                                  | Arquivo                                    |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Índice de documentação](docs/README.md)                                  | Índice navegável de todo o conjunto de documentação, agrupado por intenção                               | `docs/README.md`                           |
| [Guia de início rápido](docs/getting-started/QUICK-START.md)              | Instale, conecte um provedor qualificado e aponte seu IDE para OmniRoute                                 | `docs/getting-started/QUICK-START.md`      |
| [Guia de Provedores](docs/getting-started/PROVIDERS-GUIDE.md)             | O que é um provedor e como conectar modelos AI ao OmniRoute                                              | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Guia de níveis gratuitos](docs/getting-started/FREE-TIERS-GUIDE.md)      | Como funciona o acesso gratuito do provedor e como combiná-lo de forma responsável                       | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Guia de combinação automática](docs/getting-started/AUTO-COMBO-GUIDE.md) | Introdução para iniciantes sobre como deixar OmniRoute escolher o modelo por solicitação                 | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Provedores de cookies da web](docs/getting-started/WEB-COOKIE-GUIDE.md)  | Use um serviço AI por meio da sessão existente do navegador em vez de uma chave API                      | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Guia de auto-hospedagem](docs/getting-started/SELF_HOST_GUIDE.md)        | Implantação auto-hospedada em cinco minutos com Docker Compose                                           | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Guia do usuário](docs/guides/USER_GUIDE.md)                              | Provedores, combos, integração e implantação CLI                                                         | `docs/guides/USER_GUIDE.md`                |
| [Guia de configuração](docs/guides/SETUP_GUIDE.md)                        | Cada método de instalação, configuração da ferramenta CLI, configuração MCP/A2A e ajuste de tempo limite | `docs/guides/SETUP_GUIDE.md`               |
| [Galeria de recursos](docs/guides/FEATURES.md)                            | Tour visual de cada seção do painel                                                                      | `docs/guides/FEATURES.md`                  |
| [Níveis](docs/guides/TIERS.md)                                            | Como os provedores são agrupados em três níveis econômicos para roteamento                               | `docs/guides/TIERS.md`                     |
| [Solução de problemas](docs/guides/TROUBLESHOOTING.md)                    | Problemas comuns e suas soluções, incluindo avisos de instalação                                         | `docs/guides/TROUBLESHOOTING.md`           |
| [Guia de desinstalação](docs/guides/UNINSTALL.md)                         | Remoção limpa para cada método de instalação                                                             | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### Se você estiver implantando ou operando um servidor

Execute OmniRoute em um laptop, VPS, plataforma de contêiner ou telefone e configure-o. Assunto:** Instalar, implantar e configurar** .

| Documento <img width="2000" height="0" alt="">                        | O que isso responde                                                                                 | Arquivo                                   |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Guia Docker](docs/guides/DOCKER_GUIDE.md)                            | Docker run, perfis de composição, Caddy HTTPS, túneis e tags de imagem                              | `docs/guides/DOCKER_GUIDE.md`             |
| [Guia Podman](contrib/podman/README.md)                               | Podman compose e integração quadlet systemd, notas SELinux                                          | `contrib/podman/README.md`                |
| [Pacote Linux VPS sem cabeça](contrib/vps/README.md)                  | Execute a imagem do servidor publicada em um Linux VPS sem a área de trabalho                       | `contrib/vps/README.md`                   |
| [ajudantes Windows](contrib/windows/README.md)                        | Clique duas vezes nos scripts para executar OmniRoute a partir de uma verificação de origem Windows | `contrib/windows/README.md`               |
| [Implantação VM](docs/ops/VM_DEPLOYMENT_GUIDE.md)                     | implantação VM + nginx + Cloudflare, ponta a ponta                                                  | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Implantação Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)             | Implante no Fly.io com armazenamento persistente                                                    | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Implantação do Kubernetes](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md)  | Sobreposições Kustomize para k3s e k8s, além de um gráfico Helm                                     | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Modo sem cabeça](docs/guides/HEADLESS.md)                            | Execute apenas o proxy `/v1/*` sem o painel                                                         | `docs/guides/HEADLESS.md`                 |
| [Guia da área de trabalho Electron](docs/guides/ELECTRON_GUIDE.md)    | Aplicativo de desktop para Windows, macOS e Linux                                                   | `docs/guides/ELECTRON_GUIDE.md`           |
| [fonte do aplicativo Electron](electron/README.md)                    | Como o wrapper de desktop é construído e empacotado                                                 | `electron/README.md`                      |
| [Guia Termux](docs/guides/TERMUX_GUIDE.md)                            | Execute OmniRoute como um servidor headless no Android                                              | `docs/guides/TERMUX_GUIDE.md`             |
| [Guia PWA](docs/guides/PWA_GUIDE.md)                                  | Instale o painel como um Progressive Web App                                                        | `docs/guides/PWA_GUIDE.md`                |
| [Local Ollama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)           | OmniRoute em Docker com Ollama em execução no host                                                  | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [corredor modelo Docker](docs/guides/DOCKER_MODEL_RUNNER.md)          | Use Docker Model Runner como provedor local                                                         | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Contêiner de login do navegador](docker/vnc-browser/README.md)       | Navegador isolado para provedores que precisam de um login interativo na web                        | `docker/vnc-browser/README.md`            |
| [Modo Remoto](docs/guides/REMOTE-MODE.md)                             | Dirija um OmniRoute remoto do seu laptop CLI com tokens com escopo definido                         | `docs/guides/REMOTE-MODE.md`              |
| [Guia de túneis](docs/ops/TUNNELS_GUIDE.md)                           | Expor o servidor local publicamente através de túneis                                               | `docs/ops/TUNNELS_GUIDE.md`               |
| [Configuração de produção Redis](docs/ops/REDIS_PRODUCTION_CONFIG.md) | Redis opcional para caches, configurações de afinidade e multi-instâncias                           | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Guia de banco de dados](docs/ops/DATABASE_GUIDE.md)                  | Esquema, migrações e operações de banco de dados                                                    | `docs/ops/DATABASE_GUIDE.md`              |
| [Tempo de execução SQLite](docs/ops/SQLITE_RUNTIME.md)                | Como o driver SQLite é resolvido na inicialização                                                   | `docs/ops/SQLITE_RUNTIME.md`              |
| [Variáveis de ambiente](docs/reference/ENVIRONMENT.md)                | Cada variável `.env` e seu padrão                                                                   | `docs/reference/ENVIRONMENT.md`           |
| [Sinalizadores de recursos](docs/reference/FEATURE_FLAGS.md)          | Alternadores de tempo de execução e como alterá-los                                                 | `docs/reference/FEATURE_FLAGS.md`         |
| [Autenticação de gerenciamento](docs/guides/MANAGEMENT-AUTH.md)       | As quatro famílias de credenciais que podem autorizar rotas de gerenciamento                        | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Guia i18n](docs/guides/I18N.md)                                      | Suporte para 67 idiomas, fluxo de trabalho de tradução e RTL                                        | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### Se você quiser controlar como as solicitações são roteadas

Combos, estratégias, fallbacks e os três mecanismos de resiliência. Assunto:** Roteamento, combos e resiliência** .

| Documento <img width="2000" height="0" alt="">                                          | O que isso responde                                                                            | Arquivo                                         |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Motor de combinação automática](docs/routing/AUTO-COMBO.md)                            | Fatores de pontuação, estratégias, pacotes de modos e autocura                                 | `docs/routing/AUTO-COMBO.md`                    |
| [Roteamento que prioriza a assinatura](docs/routing/SUBSCRIPTION_LADDER.md)             | Prefira conexões incluídas no plano antes das pagas                                            | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                    | Recuse qualquer alvo que não seja comprovadamente gratuito                                     | `docs/routing/STRICT_ZERO_COST.md`              |
| [Mecanismo de compartilhamento de cotas](docs/routing/QUOTA_SHARE.md)                   | Dividir a cota baseada em tempo de uma conta compartilhada entre chaves                        | `docs/routing/QUOTA_SHARE.md`                   |
| [Preferência de conexão de chave de API](docs/routing/API_KEY_CONNECTION_PREFERENCE.md) | Encaminhe cada projeto para sua própria conta principal com substituto                         | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Lista allow/deny de exposição do modelo](docs/routing/MODEL_EXPOSURE_LIST.md)          | Selecione quais modelos `/v1/models` anuncia                                                   | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Inteligência do modelo](docs/routing/MODEL_INTELLIGENCE.md)                            | Sinal de qualidade ELO de origem coletiva usado pelo roteamento                                | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Roteamento de raciocínio](docs/routing/REASONING_ROUTING.md)                           | Regras que direcionam por necessidades de raciocínio                                           | `docs/routing/REASONING_ROUTING.md`             |
| [Repetição do raciocínio](docs/routing/REASONING_REPLAY.md)                             | Repetir conteúdo de raciocínio para provedores que o exijam em turnos de acompanhamento        | `docs/routing/REASONING_REPLAY.md`              |
| [Roteamento determinístico](docs/routing/DETERMINISTIC_ROUTING.md)                      | Estratégias determinísticas para a entrada auto-hospedada                                      | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Entrada OpenAI auto-hospedada](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)               | Roteie `/v1/chat/completions` para seus próprios servidores compatíveis com OpenAI             | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Curvas vazias válidas](docs/routing/EMPTY_TURNS.md)                                    | Como as curvas do assistente sem texto visível são preservadas                                 | `docs/routing/EMPTY_TURNS.md`                   |
| [Modo Caos](docs/guides/CHAOS-MODE.md)                                                  | Envie uma tarefa para vários provedores de uma só vez                                          | `docs/guides/CHAOS-MODE.md`                     |
| [Pensando no orçamento](docs/guides/THINKING_BUDGET.md)                                 | Reescrever os parâmetros de pensamento e raciocínio do cliente no caminho para os fornecedores | `docs/guides/THINKING_BUDGET.md`                |
| [Guia de resiliência](docs/architecture/RESILIENCE_GUIDE.md)                            | Disjuntor, resfriamento de conexão e bloqueio de modelo                                        | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Roteamento Adaptativo](docs/architecture/ADAPTIVE_ROUTING.md)                          | Roteamento de eventos, feedback de qualidade e explicabilidade                                 | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Faixas de admissão](docs/architecture/admission-lanes.md)                              | Os sistemas de duas faixas, quais portões cada um e onde eles reportam                         | `docs/architecture/admission-lanes.md`          |
| [Política de roteamento](docs/OMNIROUTE_ROUTING_POLICY.md)                              | Ordem em que as regras de alocação, integridade, cota e latência se aplicam                    | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Failover do provedor](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                             | Como as falhas são classificadas antes das decisões de nova tentativa                          | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Transferência de alocação](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                       | Alocação versus cota do provedor                                                               | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### Se você deseja monitorar gastos e cota

Estimativa de custos, rastreamento de cotas, orçamentos de equipe e dados de nível gratuito. Assunto:** Uso, cota e custo** .

| Documento <img width="2000" height="0" alt="">                                  | O que isso responde                                                                   | Arquivo                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Acompanhamento de custos e gastos](docs/guides/COST_TRACKING.md)               | Como o custo da solicitação é estimado, registrado e relatado                         | `docs/guides/COST_TRACKING.md`             |
| [Uso, cota e gastos](docs/guides/USAGE_QUOTA_GUIDE.md)                          | Análise de uso, cartões de cota e limites por chave                                   | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Centros de Custo da Equipe](docs/guides/TEAM_COST_CENTERS.md)                  | Agrupar chaves sob um único proprietário de faturamento com orçamentos compartilhados | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Modelos principais](docs/guides/KEY-TEMPLATES.md)                              | Instantâneos reutilizáveis e sem segredos das configurações da chave API              | `docs/guides/KEY-TEMPLATES.md`             |
| [Relatório de entrada em cache](docs/ops/CACHED_INPUT_REPORTING.md)             | Como os tokens de leitura de cache são mostrados nas análises                         | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Telemetria de cota](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                         | Telemetria de cota do provedor versus contabilidade                                   | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Camadas Gratuitas e Orçamento de Token Gratuito](docs/reference/FREE_TIERS.md) | 33 pools com cota publicada e 343 linhas de catálogo com acesso gratuito              | `docs/reference/FREE_TIERS.md`             |
| [Classificações de provedores gratuitos](docs/guides/FREE_PROVIDER_RANKINGS.md) | Classificações Arena ELO e confiabilidade de tráfego real para provedores gratuitos   | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Monitoramento e Observabilidade](docs/ops/MONITORING_GUIDE.md)                 | Endpoints de integridade, métricas e registros                                        | `docs/ops/MONITORING_GUIDE.md`             |
| [Navegação de monitoramento e custos](docs/architecture/MONITORING_SECTIONS.md) | Estrutura das páginas de monitoramento e custos                                       | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### Se você estiver conectando um provedor específico

Catálogo de provedores e guias para provedores com configuração especial. Assunto:** Provedores** .

| Documento <img width="2000" height="0" alt="">                                            | O que isso responde                                                                           | Arquivo                                            |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Referência do provedor](docs/reference/PROVIDER_REFERENCE.md)                            | Catálogo gerado de cada fornecedor cadastrado                                                 | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Provedores removidos](docs/reference/REMOVED_PROVIDERS.md)                               | Provedores removidos a pedido de sua operadora                                                | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Manifesto do plug-in do provedor](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)            | Manifesto de capacidade do provedor seguro para JSON                                          | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Código Claude (OAuth)](docs/providers/CLAUDE_CODE.md)                                    | Servir modelos Claude por meio de uma conta Claude Code                                       | `docs/providers/CLAUDE_CODE.md`                    |
| [Token de configuração do código Claude](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)       | Conecte-se com um token `claude setup-token`                                                  | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                                | Solicitações no formato OpenAI por meio de uma sessão claude.ai autenticada                   | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                      | As respostas do Bridge Codex passam pelo ChatGPT Web                                          | `docs/providers/CHATGPT_WEB.md`                    |
| [Perfil CDP persistente da Web ChatGPT](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)        | Reutilizar um perfil persistente do Chrome DevTools                                           | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Provedor de servidor de aplicativos Codex](docs/guides/CODEX-APP-SERVER-PROVIDER.md)     | As duas maneiras de usar OpenAI Codex por meio do OmniRoute                                   | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                                        | Provedor Copilot experimental e suas advertências políticas                                   | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                                   | Solicitações no formato OpenAI por meio Microsoft 365 Copilot                                 | `docs/providers/COPILOT-M365.md`                   |
| [chave Cursor API e CLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                        | Coloque Cursor atrás de OmniRoute sem uma sessão IDE                                          | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor em Docker](docs/providers/CURSOR-DOCKER.md)                                       | configuração do provedor Cursor quando OmniRoute é executado em um contêiner                  | `docs/providers/CURSOR-DOCKER.md`                  |
| [geração de imagem Cursor](docs/providers/CURSOR_IMAGE.md)                                | imagens do plano Cursor no `/v1/images/generations`                                           | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed em Docker](docs/providers/ZED-DOCKER.md)                                             | importação de conta Zed quando OmniRoute é executado em um contêiner                          | `docs/providers/ZED-DOCKER.md`                     |
| [integração Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                           | Conectar contas Google One AI (Antigravity)                                                   | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [configuração Kiro](docs/guides/KIRO_SETUP.md)                                            | Adicionar contas Kiro (assistente de codificação hospedado pela AWS)                          | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                              | Configure o relé compatível com AgentRouter Anthropic                                         | `docs/providers/AGENTROUTER.md`                    |
| [famílias Alibaba e Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)               | Como as famílias de provedores Alibaba e Qwen são divididas                                   | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                                        | Rota através dos endpoints Azure, LMSYS e Perplexity do ChatPlayground                        | `docs/providers/CHATPLAYGROUND.md`                 |
| [Rota Demoníaca](docs/providers/DEMON_ROUTE.md)                                           | Gateway compatível com OpenAI hospedado externamente                                          | `docs/providers/DEMON_ROUTE.md`                    |
| [Código MiniMax](docs/providers/MINIMAX_CODE.md)                                          | Encaminhe o bate-papo por meio do gateway de assinatura MiniMax gerenciado                    | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicar e Cerebrium](docs/providers/REPLICATE-CEREBRIUM.md)                             | Provedores de bate-papo adicionados do diretório Free-LLM                                     | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Construir mídia OAuth](docs/providers/grok-cli-media.md)                            | Imagens, vídeo e fala por meio de uma conexão Grok Build                                      | `docs/providers/grok-cli-media.md`                 |
| [geração de imagem Grok](docs/guides/GROK_IMAGES.md)                                      | imagens Grok no `/v1/images/generations`                                                      | `docs/guides/GROK_IMAGES.md`                       |
| [entrada de imagem ZCode](docs/ops/ZCODE_IMAGES.md)                                       | Blocos de imagem nativos para o executor ZCode                                                | `docs/ops/ZCODE_IMAGES.md`                         |
| [Ponte Devin Claude](docs/DEVIN_CLAUDE_BRIDGE.md)                                         | Execute o tempo de execução real do código Claude por meio do endpoint Anthropic de OmniRoute | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal nativo APIs](docs/integrations/FAL_NATIVE.md)                                        | Modelo multimodal fal opcional APIs                                                           | `docs/integrations/FAL_NATIVE.md`                  |
| [Nós JSON API personalizados](docs/guides/CUSTOM_JSON_API.md)                             | Conecte endpoints JSON que não falam o formato OpenAI                                         | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Importar provedores de CSV ou JSON](docs/providers/CSV-IMPORT.md)                        | Crie muitas conexões de chave de API a partir de um arquivo                                   | `docs/providers/CSV-IMPORT.md`                     |
| [Extensão de sincronização de sessão do navegador](docs/guides/SESSION-SYNC-EXTENSION.md) | Mantenha as sessões do provedor da web sincronizadas                                          | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Origem da extensão de sincronização de sessão](contrib/session-sync/README.md)           | Extensão do Chrome e ponte de loopback que sincroniza cookies de sessão                       | `contrib/session-sync/README.md`                   |
| [Validar um modelo personalizado](docs/guides/MODEL-VALIDATION.md)                        | `omniroute models test-add` antes de adicionar um modelo                                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### Se você quiser salvar tokens ou adicionar contexto

Mecanismos de compactação de prompts, fontes de contexto e memória persistente. Assunto:** Compressão, contexto e memória** .

| Documento <img width="2000" height="0" alt="">                                        | O que isso responde                                                         | Arquivo                                          |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------ |
| [Guia de compressão](docs/compression/COMPRESSION_GUIDE.md)                           | Modos, gatilhos e pipeline de compactação proativa                          | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Motores de compressão](docs/compression/COMPRESSION_ENGINES.md)                      | Contratos de motores, tubulações empilhadas e superfícies dashboard/API/MCP | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Compressão RTK](docs/compression/RTK_COMPRESSION.md)                                 | Compressão de saída de comando, filtros e recuperação de saída bruta        | `docs/compression/RTK_COMPRESSION.md`            |
| [Formato de regras de compactação](docs/compression/COMPRESSION_RULES_FORMAT.md)      | Esquemas de pacote de regras JSON para Caveman e RTK                        | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Pacotes de linguagem de compactação](docs/compression/COMPRESSION_LANGUAGE_PACKS.md) | Detecção de idioma e criação de pacote de regras Caveman                    | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Estendendo a compactação](docs/compression/EXTENDING_COMPRESSION.md)                 | Adicione seu próprio mecanismo ou entre no pipeline                         | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Edição de contexto delegada](docs/compression/CONTEXT_EDITING.md)                    | Gerenciamento de contexto somente Claude delegado ao Anthropic              | `docs/compression/CONTEXT_EDITING.md`            |
| [Memória](docs/frameworks/MEMORY.md)                                                  | Memória conversacional persistente com FTS5 e vetores                       | `docs/frameworks/MEMORY.md`                      |
| [Contexto local do Corpus](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)                   | Exponha um diretório aprovado de arquivos de texto como contexto            | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [contexto Notion](docs/frameworks/NOTION_CONTEXT.md)                                  | Use um espaço de trabalho Notion como fonte de contexto                     | `docs/frameworks/NOTION_CONTEXT.md`              |
| [contexto Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                              | Use um cofre Obsidian como fonte de contexto                                | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### Se você usar uma ferramenta de codificação ou o omniroute CLI

Configure a codificação CLIs e editores e use o comando `omniroute`. Assunto:** ferramentas CLI e agentes de codificação** .

| Documento <img width="2000" height="0" alt="">                                | O que isso responde                                                   | Arquivo                                       |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------- |
| [Integrações CLI](docs/guides/CLI-INTEGRATIONS.md)                            | `setup-*`, `configure` e `run` para cada ferramenta suportada         | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Referência de ferramentas CLI](docs/reference/CLI-TOOLS.md)                  | Notas de configuração por ferramenta para codificação CLIs e editores | `docs/reference/CLI-TOOLS.md`                 |
| [Configuração do código Claude](docs/guides/CLAUDE-CODE-CONFIGURATION.md)     | Aponte o código Claude para um OmniRoute local ou remoto              | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [configuração Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)              | Use o Codex CLI com OmniRoute como back-end                           | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [integração OpenCode](docs/frameworks/OPENCODE.md)                            | Como OpenCode lê o catálogo do OmniRoute                              | `docs/frameworks/OPENCODE.md`                 |
| [Plug-in OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                      | Instalar e configurar `@omniroute/opencode-plugin-v2`                 | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [pacote opencode-plugin-v2](@omniroute/opencode-plugin-v2/README.md)          | Pacote README para o plugin OpenCode v2                               | `@omniroute/opencode-plugin-v2/README.md`     |
| [pacote opencode-plugin](@omniroute/opencode-plugin/README.md)                | Pacote README para o plugin OpenCode v1                               | `@omniroute/opencode-plugin/README.md`        |
| [pacote de provedor de código aberto](@omniroute/opencode-provider/README.md) | Gerador de configuração legado para OpenCode                          | `@omniroute/opencode-provider/README.md`      |
| [identidade da sessão OpenCode](docs/reference/OPENCODE-SESSION-IDENTITY.md)  | Como os IDs de conversação OpenCode são mantidos nos turnos           | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [Código VS Copilot Bate-papo (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)    | Modelos OmniRoute no seletor Copilot Chat nativo do VS Code           | `docs/guides/VSCODE-COPILOT.md`               |
| [Companheiro CLI](docs/guides/CLI-COMPANION.md)                               | Complemento de painel somente cópia para o CLI                        | `docs/guides/CLI-COMPANION.md`                |
| [catálogo de modelos CLI](docs/guides/CLI-MANUAL-MODELS.md)                   | Leia o catálogo e gerencie metadados manuais do modelo do CLI         | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [contratos de lançamento CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)            | Manifesto compartilhado para IDs, inicialização e configuração CLI    | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [testes de fumaça CLI](docs/guides/CLI-SMOKE-TESTS.md)                        | Chicote isolado para codificação instalada CLIs                       | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [visualizações de configuração CLI](docs/security/CLI-CONFIGURATION.md)       | Como as visualizações e gravações de configuração são autorizadas     | `docs/security/CLI-CONFIGURATION.md`          |
| [token de ID de máquina CLI](docs/security/CLI_TOKEN.md)                      | Como os comandos CLI são autenticados no gerenciamento local API      | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### Se você está construindo contra o API

HTTP API, OpenAPI, MCP, A2A, ACP e agentes de nuvem. Assunto:** protocolos APIs e agente** .

| Documento <img width="2000" height="0" alt="">                                      | O que isso responde                                                  | Arquivo                                    |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------ |
| [Referência API](docs/reference/API_REFERENCE.md)                                   | Superfície `/v1` pública e os endpoints de gerenciamento mais usados | `docs/reference/API_REFERENCE.md`          |
| [especificação OpenAPI](docs/openapi.yaml)                                          | Especificação OpenAPI 3.1 legível por máquina                        | `docs/openapi.yaml`                        |
| [Compatibilidade OpenAI](docs/reference/OPENAI_COMPATIBILITY.md)                    | O cliente API em formato OpenAI em `/v1`                             | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Runbook de incorporações](docs/reference/EMBEDDINGS.md)                            | Notas do operador para `POST /v1/embeddings`                         | `docs/reference/EMBEDDINGS.md`             |
| [Exemplos de código de início rápido](examples/quickstart/README.md)                | Copie e cole scripts Python, Node.js, PHP e cURL                     | `examples/quickstart/README.md`            |
| [Estratégia de back-end de retransmissão](docs/reference/RELAY_BACKEND_STRATEGY.md) | Os três modos de relé para `/api/v1/relay/chat/completions`          | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Solução de problemas de relé](docs/reference/RELAY_TROUBLESHOOTING.md)             | Problemas de relé Vercel, Deno e Cloudflare                          | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Guia do servidor MCP](docs/frameworks/MCP-SERVER.md)                               | Instalação, transporte e referência de 110 ferramentas               | `docs/frameworks/MCP-SERVER.md`            |
| [Servidor MCP README](open-sse/mcp-server/README.md)                                | 110 ferramentas MCP, configurações IDE, clientes Python/TS/Go        | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                               | Integração do servidor MCP de documento para Markdown                | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Índice de integrações](docs/integrations/README.md)                                | Serviços e ferramentas externas que se integram ao OmniRoute         | `docs/integrations/README.md`              |
| [Guia do servidor A2A](docs/frameworks/A2A-SERVER.md)                               | Cartão de agente, tarefas, habilidades e streaming                   | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Servidor README](src/lib/a2a/README.md)                                        | Protocolo JSON-RPC 2.0, habilidades e gerenciamento de tarefas       | `src/lib/a2a/README.md`                    |
| [Guia de protocolos de agente](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)            | Quando usar A2A, ACP ou agentes de nuvem                             | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                       | Registro do Agent Client Protocol e inicializadores CLI              | `docs/frameworks/ACP.md`                   |
| [Agentes de nuvem](docs/frameworks/CLOUD_AGENT.md)                                  | Orquestrar Codex Cloud, Cursor, Devin e Jules                        | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                       | Redirecionar o tráfego IDE do agente HTTPS por meio OmniRoute        | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### Se você deseja estender OmniRoute ou monitorar seu tráfego

Plugins, habilidades, serviços embarcados, webhooks, exportações e estúdios. Assunto:** Amplie e observe** .

| Documento <img width="2000" height="0" alt="">                               | O que isso responde                                                | Arquivo                                  |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------- |
| [Mercado de plug-ins](docs/frameworks/PLUGIN_MARKETPLACE.md)                 | Plug-ins de servidor independentes e como instalá-los              | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [Sistema de plug-ins CLI](docs/frameworks/PLUGINS.md)                        | Estenda o `omniroute` CLI com plug-ins `omniroute-cmd-*`           | `docs/frameworks/PLUGINS.md`             |
| [Plug-in SDK](docs/frameworks/PLUGIN_SDK.md)                                 | Referência do plug-in API                                          | `docs/frameworks/PLUGIN_SDK.md`          |
| [Exemplo de plug-in Langfuse](examples/plugins/langfuse/README.md)           | Emitir rastreamentos Langfuse para cada conclusão roteada          | `examples/plugins/langfuse/README.md`    |
| [Quadro de Competências](docs/frameworks/SKILLS.md)                          | Capacidades reutilizáveis para modelos e operadores                | `docs/frameworks/SKILLS.md`              |
| [Catálogo de habilidades do agente](docs/frameworks/AGENT-SKILLS.md)         | arquivos SKILL.md que ensinam os agentes a usar OmniRoute          | `docs/frameworks/AGENT-SKILLS.md`        |
| [Serviços incorporados](docs/frameworks/EMBEDDED-SERVICES.md)                | Ferramentas Sidecar que OmniRoute instala e supervisiona           | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Back-ends do roteador](docs/architecture/ROUTER_BACKENDS.md)                | Contrato para back-end nativo, Bifrost, CLIProxy e outros          | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhooks](docs/frameworks/WEBHOOKS.md)                                      | webhooks HTTP em eventos de plataforma                             | `docs/frameworks/WEBHOOKS.md`            |
| [Exportação de registros](docs/frameworks/LOG-EXPORT.md)                     | Exportação contínua de registros de chamadas para lojas analíticas | `docs/frameworks/LOG-EXPORT.md`          |
| [Avaliações](docs/frameworks/EVALS.md)                                       | Roteamento de referência e qualidade do modelo                     | `docs/frameworks/EVALS.md`               |
| [Inspetor de Trânsito](docs/frameworks/TRAFFIC_INSPECTOR.md)                 | Depurador de tráfego HTTPS com reconhecimento de LLM               | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Estúdio de playground](docs/frameworks/PLAYGROUND_STUDIO.md)                | O playground do painel                                             | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Estúdio de ferramentas de pesquisa](docs/frameworks/SEARCH_TOOLS_STUDIO.md) | Provedores de busca e busca na Web em um estúdio                   | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                            | Sobreposição de catálogo de modelo livre assinado opcional         | `docs/frameworks/RADAR.md`               |
| [Gamificação](docs/frameworks/GAMIFICATION.md)                               | XP local, sequências e tabelas de classificação                    | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### Se você rotear o tráfego upstream por meio de proxies

Proxies de saída, pools de proxy e controles de saída. Assunto:** Proxies e rede** .

| Documento <img width="2000" height="0" alt="">                             | O que isso responde                                              | Arquivo                              |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------ |
| [Guia de proxy](docs/ops/PROXY_GUIDE.md)                                   | Proxies HTTP, HTTPS e SOCKS5 para tráfego upstream               | `docs/ops/PROXY_GUIDE.md`            |
| [Importação de proxy em massa nomeado](docs/ops/PROXY_BULK_IMPORT.md)      | Cole muitos proxies nomeados de uma só vez                       | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Tráfego de carga útil do proxy](docs/ops/PROXY_PAYLOAD_TRAFFIC.md)        | Contadores de carga útil de upload e download por proxy          | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Configuração de núcleo de proxy local](docs/routing/PROXY_CORE_CONFIG.md) | Gere uma configuração principal local a partir de uma assinatura | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [Proxies grátis API](docs/reference/FREE_PROXIES_API.md)                   | O pool de proxy gratuito com curadoria e seu API                 | `docs/reference/FREE_PROXIES_API.md` |
| [Política familiar de saída IP](docs/security/EGRESS_POLICY.md)            | Forçar IPv4 ou IPv6 por proxy                                    | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### Se você estiver revisando a segurança

Autenticação, proteções, proteção e cadeia de suprimentos. Assunto:** Segurança e conformidade** .

| Documento <img width="2000" height="0" alt="">                                   | O que isso responde                                                        | Arquivo                                   |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------- |
| [Política de Segurança](SECURITY.md)                                             | Relatórios de vulnerabilidade e versões suportadas                         | `SECURITY.md`                             |
| [Guarda-corpos](docs/security/GUARDRAILS.md)                                     | PII, injeção imediata e guarda-corpos de modalidade                        | `docs/security/GUARDRAILS.md`             |
| [Postura de autenticação de inferência](docs/security/INFERENCE_AUTH_POSTURE.md) | Como os endpoints `/v1/models` e de inferência são controlados             | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Guia de autorização](docs/architecture/AUTHZ_GUIDE.md)                          | Pipeline de autorização com reconhecimento de rota e fechado contra falhas | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Camadas de proteção de rota](docs/security/ROUTE_GUARD_TIERS.md)                | Os três níveis de proteção para rotas de gerenciamento                     | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entre ID SSO](docs/security/ENTRA_SSO.md)                                       | Microsoft Entrar tokens ID para o cliente API                              | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                                    | Quais origens do navegador podem ler as respostas                          | `docs/security/CORS.md`                   |
| [Conformidade e Auditoria](docs/security/COMPLIANCE.md)                          | Registros de auditoria para ações administrativas e de fornecedores        | `docs/security/COMPLIANCE.md`             |
| [Guia furtivo](docs/security/STEALTH_GUIDE.md)                                   | manipulação de impressão digital TLS e cabeçalho                           | `docs/security/STEALTH_GUIDE.md`          |
| [descriptografar MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)              | Captura transparente para CLIs que ignora configurações de proxy           | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Detecção de banimento](docs/security/BAN_DETECTION.md)                          | Detecte banimentos de contas devido a erros upstream                       | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                              | O filtro de conteúdo baseado em palavras-chave no upstream do agentrouter  | `docs/security/AGENTROUTER_WAF.md`        |
| [Limpeza de erros](docs/security/ERROR_SANITIZATION.md)                          | Mantenha os rastreamentos de pilha fora das respostas                      | `docs/security/ERROR_SANITIZATION.md`     |
| [Credenciais públicas](docs/security/PUBLIC_CREDS.md)                            | Como os valores OAuth upstream públicos são incorporados                   | `docs/security/PUBLIC_CREDS.md`           |
| [Cadeia de mantimentos](docs/security/SUPPLY_CHAIN.md)                           | Portas de proveniência e integridade para npm e Docker                     | `docs/security/SUPPLY_CHAIN.md`           |
| [Descobertas do Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)                | Atestado do mantenedor para descobertas da cadeia de suprimentos           | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [Linha de base de segurança LTS](docs/security/LTS_SECURITY_BASELINE.md)         | Preparação de segurança para a linha LTS v3.9.x                            | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### Se você quiser entender o código

Como o sistema é montado e como alterá-lo. Assunto:** Arquitetura e interiores** .

| Documento <img width="2000" height="0" alt="">                                  | O que isso responde                                           | Arquivo                                             |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------- |
| [Arquitetura](docs/architecture/ARCHITECTURE.md)                                | Arquitetura do sistema, fluxo de dados e componentes internos | `docs/architecture/ARCHITECTURE.md`                 |
| [Documentação da base de código](docs/architecture/CODEBASE_DOCUMENTATION.md)   | Passo a passo do que existe no repositório                    | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Mapa do repositório](docs/architecture/REPOSITORY_MAP.md)                      | Onde cada parte do código reside                              | `docs/architecture/REPOSITORY_MAP.md`               |
| [arquitetura aberta](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                  | O espaço de trabalho do mecanismo de streaming                | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Cenários de modificação](docs/architecture/MODIFICATION_SCENARIOS.md)          | Receitas passo a passo para mudanças comuns                   | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Sistema de projeto](docs/architecture/DESIGN_SYSTEM.md)                        | Identidade visual e kit UI vendido                            | `docs/architecture/DESIGN_SYSTEM.md`                |
| [Limite de persistência ADR](docs/architecture/persistence-backend-boundary.md) | Persistência conectável por trás `src/lib/db/`                | `docs/architecture/persistence-backend-boundary.md` |
| [Decisões de cluster](docs/architecture/cluster-decisions.md)                   | Proposta de perfis opcionais de sidecar                       | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute vs alternativas](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)       | Comparação de recursos com outros roteadores de código aberto | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Diagramas](docs/diagrams/README.md)                                            | Fontes de sereia e SVGs exportado                             | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### Se você quiser contribuir

Como o trabalho entra no projeto e como as liberações são cortadas. Assunto:** Contribuição, qualidade e lançamentos** .

| Documento <img width="2000" height="0" alt="">                                       | O que isso responde                                                 | Arquivo                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------ |
| [Contribuindo](CONTRIBUTING.md)                                                      | Configuração e diretrizes de desenvolvimento                        | `CONTRIBUTING.md`                                |
| [Código de Conduta](CODE_OF_CONDUCT.md)                                              | Pacto de Contribuidor                                               | `CODE_OF_CONDUCT.md`                             |
| [Registro de alterações](CHANGELOG.md)                                               | Histórico de lançamento por versão                                  | `CHANGELOG.md`                                   |
| [Roteiro](ROADMAP.md)                                                                | Marcos planejados até v3.9.0 LTS e além                             | `ROADMAP.md`                                     |
| [Ambiente do desenvolvedor](docs/DEVELOPER-ENVIRONMENT.md)                           | Comportamento local `.env` e segredos durante o desenvolvimento     | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Caminho dourado da contribuição](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)              | O menor loop de desenvolvimento confiável para um PR                | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Modelo de ramificação e liberação](docs/ops/BRANCHING_MODEL.md)                     | Onde PRs target e o que `main` e tags significam                    | `docs/ops/BRANCHING_MODEL.md`                    |
| [Isolamento da árvore de trabalho](docs/ops/WORKTREE_ISOLATION.md)                   | Uma árvore de trabalho e ramificação por tarefa                     | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Regras rígidas](docs/ops/HARD_RULES_DETAIL.md)                                      | Texto completo e justificativa das regras rígidas do projeto        | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Proteção de ramificação para principal](docs/ops/BRANCH_PROTECTION_MAIN.md)         | Configurações de proteção necessárias                               | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Fila Omni](docs/ops/OMNI_QUEUE.md)                                                  | A própria fila de mesclagem do projeto                              | `docs/ops/OMNI_QUEUE.md`                         |
| [Mesclar runbook de trem](docs/ops/MERGE_TRAIN.md)                                   | Fila de mesclagem e procedimento manual de treinamento de mesclagem | `docs/ops/MERGE_TRAIN.md`                        |
| [Fila de integração de retransmissão](docs/ops/RELAY_INTEGRATION_QUEUE.md)           | Regra de fila de aceitação para integrações pré-compostas           | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Portões de qualidade](docs/architecture/QUALITY_GATES.md)                           | Cada portão de qualidade CI                                         | `docs/architecture/QUALITY_GATES.md`             |
| [Manual de controle de qualidade](docs/ops/QUALITY_GATE_PLAYBOOK.md)                 | Guia de avaliação e replicação do sistema de portão                 | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Contrato de evidência de qualidade](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | Formato versionado do relatório de aceitação de liberação           | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [Plano de Cobertura](docs/ops/COVERAGE_PLAN.md)                                      | Estratégia de cobertura de teste                                    | `docs/ops/COVERAGE_PLAN.md`                      |
| [Criar avisos](docs/ops/BUILD_WARNINGS.md)                                           | Avisos de compilação esperados e solução de problemas Bun           | `docs/ops/BUILD_WARNINGS.md`                     |
| [Lista de verificação de lançamento](docs/ops/RELEASE_CHECKLIST.md)                  | Etapas de validação de pré-lançamento                               | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Lançamento-Verde](docs/ops/RELEASE_GREEN.md)                                        | Mantenha a fila e libere o ramo verde                               | `docs/ops/RELEASE_GREEN.md`                      |
| [Estratégia de lançamento](docs/ops/RELEASE_STRATEGY.md)                             | trilho LTS, canais e etiquetas                                      | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                                       | A lista de verificação de decisão do mantenedor no final da v3.8.59 | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Linha de base de desempenho](docs/ops/PERF_BASELINE.md)                             | Linha de base de desempenho reproduzível para o trilho LTS          | `docs/ops/PERF_BASELINE.md`                      |
| [Conjunto de homologação](docs/ops/HOMOLOGATION.md)                                  | Validação E2E em ambiente real                                      | `docs/ops/HOMOLOGATION.md`                       |
| [Operações da caixa do corredor](docs/ops/RUNNER_BOX.md)                             | Operações do executor CI auto-hospedado                             | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### Se você está procurando notas de ativos

Notas sobre os ativos de imagem mantidos em `docs/`. Assunto:** Registros de trabalho** .

| Documento                                         | <img width="2000" height="0" alt=""> O que ele responde | Arquivo                       |
| ------------------------------------------------- | ------------------------------------------------------- | ----------------------------- |
| [Ícones de bandeira](docs/assets/flags/README.md) | Bandeiras de país usadas pelo seletor de idioma         | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# Principais colaboradores

> OmniRoute é moldado por uma comunidade apaixonada de código aberto. Esses indivíduos fizeram contribuições excepcionais que impactaram diretamente a qualidade, a estabilidade e o alcance do projeto.** Obrigado.**

### Contribuidores externos por solicitações pull mescladas

<table>
  <tr><th align="center">Classificação</th><th align="left">Contribuinte</th><th align="center">PRs mesclado</th><th align="right">~ Linhas alteradas</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pacocartones</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>eu mesmo</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>marca hart</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>serenidade-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artigo</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bloco154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>Woodson</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Censo realizado em 16/11/2026 15:55:12 UTC em <code>release/v3.8.54</code> e verificado novamente para fusões posteriores em 17/11/2026 00:12 UTC. O censo GitHub GraphQL paginado contém 10.685 PRs mesclados: 4.399 pelo proprietário do repositório, 249 por Dependabot, 6 por outro bots/apps e <b>6.031 PRs externos de 922 colaboradores distintos</b>. “Linhas alteradas” são GitHub adições + exclusões, lidas em 2026-11-17 para cada PR contado nesta tabela e inclui arquivos gerados, lockfiles, catálogos, traduções e documentação; é churn, não de autoria LOC. 46 dos 2.716 PRs nesta tabela relatam diferenças GitHub acima de 500.000 linhas (por exemplo #13399, uma adição de provedor único, lista 2.347 arquivos alterados), o que aumenta vários totais acima. Os empates são classificados juntos.</sub>

### Confirmações atribuídas pelo GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Tontura</b>
      </a><br/>
      <sub>🥇 429 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijó</b>
      </a><br/>
      <sub>🥉 230 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>commits atribuídos ao GitHub 🏅 202</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 commits atribuídos ao GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randy</b>
      </a><br/>
      <sub>🏅 108 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenidade</b>
      </a><br/>
      <sub>🏅 69 commits atribuídos ao GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenóbito</b>
      </a><br/>
      <sub>🏅 62 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 commits atribuídos ao GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bloquear</b>
      </a><br/>
      <sub>🏅 49 commits atribuídos ao GitHub</sub>
    </td>
  </tr>
</table>

<sub>Verificado novamente em 17/11/2026 00:12:50 UTC: commits atribuídos pelo GitHub relatados pelo repositório Contribuintes API para o branch padrão <code>release/v3.8.54</code>. O API retornou 944 identidades (430 usuários, 2 bots, 512 anônimos); esta tabela exclui o mantenedor, os bots e as identidades anônimas e mantém os laços de competição. É diferente da classificação de PR mesclada acima e do censo de metadados Git abaixo.</sub>

> 🙏 Os recursos, correções de bugs e melhorias de infraestrutura desses contribuidores são um** parte central** do que torna OmniRoute confiável e rico em recursos. Cada solicitação pull, cada caso de teste e cada arquivo de tradução i18n são importantes. O código aberto é construído por pessoas como eles.

</div>

---

<br/>

## Patrocinadores

<div align="center">

Um sincero agradecimento às pessoas que financiam o OmniRoute do próprio bolso — cada contribuição mantém o projeto gratuito, independente e em movimento.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Patrocinador mensal ativo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Patrocinador mensal ativo</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Patrocinador ativo de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Patrocinador ativo de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Ex-apoiador mensal</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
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
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Ex-apoiador de contribuição única</sub>
    </td>
  </tr>
</table>

<sub>… e outras pessoas que preferem permanecer em privado 💛</sub>

<sub>Os patrocinadores públicos do GitHub Sponsors foram revalidados em 2026-11-17 por meio da API GraphQL do GitHub Sponsors: 13 patrocínios públicos (4 ativos, 9 anteriores) de um total de 17. O status <code>isActive</code> do GitHub determina os rótulos de atividade acima; os ex-apoiadores públicos de contribuição única continuam sendo agradecidos, e os patrocinadores privados permanecem anônimos. Doações via Ko-fi, Buy Me a Coffee, Liberapay, PIX e criptomoedas não estão listadas porque não possuem um registro público de patrocinador.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Torne-se um patrocinador →</a></b> — cada dólar mantém o OmniRoute gratuito e independente.

</div>

<br/>

<div align="center">

## Mais de 1.200 colaboradores

</div>

[![Contributors](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Auditado em 17/11/2026 no commit <code>release/v3.8.54</code> <code>a9539085bd</code> (13.520 commits, histórico completo): <b>1.317 identidades humanas normalizadas do Git</b> — 943 aparecem como autores de commits (incluindo o mantenedor) e 374 aparecem somente em trailers explícitos <code>Co-authored-by</code>. O censo aplica <code>.mailmap</code>, compara endereços de e-mail sem distinção entre maiúsculas e minúsculas, associa endereços numéricos e simples do GitHub noreply somente quando eles codificam o mesmo identificador, exclui 138 identidades de bots/agentes/serviços/representações e valores de trailers que não são endereços de e-mail, e não mescla endereços de e-mail comuns apenas porque seus nomes de exibição correspondem. O número anterior (1.074 em <code>1c7135e0fb</code>) foi medido em um histórico que continha apenas 7.972 dos 12.041 commits daquele commit; a repetição deste método no histórico completo de <code>1c7135e0fb</code> resulta em 1.235, portanto o aumento desde então vem de novos colaboradores, não de um método menos rigoroso. A imagem acima é gerada a partir da API de colaboradores do GitHub (944 identidades) e mostra menos rostos do que o censo do Git.</sub>

### Como contribuir

1. Faça um fork do repositório
2. Crie uma branch a partir do topo **ativo** de `release/vX.Y.Z` (não de `main`) — consulte [Modelo de Branching e Lançamento](docs/ops/BRANCHING_MODEL.md)
3. Crie sua branch de funcionalidade (`git checkout -b feat/amazing-feature`)
4. Faça commit das suas alterações (`git commit -m 'feat: add amazing feature'`)
5. Envie para a branch (`git push origin feat/amazing-feature`)
6. Abra um Pull Request com **base = aquela branch `release/vX.Y.Z`**

Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para obter diretrizes detalhadas.

### Lançando uma nova versão

```bash
# Crie um lançamento — npm publish acontece automaticamente
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## Estrelas

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="Gráfico do histórico de estrelas" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## Agradecimentos

O OmniRoute está apoiado sobre os ombros de gigantes. Ele começou como um fork do **[9router](https://github.com/decolua/9router)** e uma portabilidade para TypeScript do projeto Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** — e, a partir daí, cada subsistema abaixo foi inspirado por um projeto de código aberto que chegou lá primeiro. Cada um deles moldou uma parte concreta do OmniRoute. Este é o nosso agradecimento a todos eles. 🙏

> ⭐ contagens de estrelas verificadas pela API REST do GitHub em 16 de novembro de 2026 — vá dar uma estrela a esses projetos. As contagens são um registro exato datado e naturalmente mudarão. GrokBridge retornou HTTP 404 nessa data; sua atribuição foi mantida.

### Linhagem e gateway

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como ele inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>O projeto original no qual este fork foi baseado — estendido aqui com APIs multimodais e uma reescrita completa em TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>A implementação em Go que inspirou esta portabilidade para JavaScript / TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>O gateway de IA cujo conjunto de dados público de preços alimenta nossa sincronização de acompanhamento de custos e cujo modelo de normalização de provedores orientou nosso roteamento.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Código-fonte MIT adaptado para a ponte incluída ChatGPT Web → Codex Responses, incluindo adaptadores de sessão do navegador, enquadramento de respostas, uso e pesquisa na web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Padrões portados para recuperação de fluxo, aliases sem raciocínio, pesquisa alternativa na web, limites de janela deslizante, ofuscação de logs e fluxos de inicialização reforçados.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Padrões de escolha de ferramentas, restrição de saída e confirmação de ferramentas do Cursor Composer adaptados ao executor nativo do Cursor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Padrões de novo login e rotação de tokens de atualização portados para a reautenticação OAuth do Codex.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Comportamento padrão de transformação compatível com Claude Code e comportamento de cabeçalhos de faturamento generalizados na ponte do OmniRoute orientada por configuração.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Seus mapeamentos de modelos Grok, gerador de Statsig de fake-TypeError, padrões de solicitação e dispositivo e processador de respostas NDJSON foram substancialmente adaptados ao executor Grok Web do OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>A principal fonte de código transitiva por trás de grok2api-merged; suas implementações de modelo, cabeçalho, payload, Statsig e processador são preservadas na linhagem do Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>A fonte subjacente de código MIT para os padrões de payload e dispositivo do Grok, o gerador de Statsig e o processador <code>result.response</code> incorporados por TQZHR e grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Uma fonte transitiva creditada por grok2api-merged por sua camada de pool de proxies; o OmniRoute preserva esse aviso de linhagem, mas não reivindica uma portabilidade de pool de proxies em seu executor Grok Web limitado.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Seu proxy Grok autenticado por cookie e o padrão de transmissão <code>result.response.token</code> orientaram o transporte Grok Web do OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>A implementação original do Grok Web foi consultada para seu design de upstream HTTP/navegador; seu caminho HTTP direto deriva do GrokProxy, portanto nenhuma portabilidade independente de código é reivindicada.</td></tr>
</table>

### Contexto e compressão de tokens — mecanismos

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>O projeto viral "por que usar muitos tokens quando poucos tokens fazem o trabalho" — sua filosofia de fala de homem das cavernas alimenta nosso modo de compactação padrão e mais de 30 regras de preenchimento/condensação.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Compactação de saída de comandos de alto desempenho — inspirou nosso mecanismo RTK, a DSL de filtros JSON, a recuperação de saída bruta e o pipeline RTK → Caveman empilhado.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Compactação de contexto reversível (SmartCrusher) — inspirou nosso mecanismo <code>headroom</code> e o padrão de marcador de recuperação <code>ccr</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Pesquisa sobre compactação de prompts (LLMLingua / LLMLingua-2) — inspirou nosso mecanismo <code>llmlingua</code> assíncrono, seguro para código e com falha aberta.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>O port JS/ONNX (MobileBERT / XLM-RoBERTa) usado como backend de thread de trabalho para nosso mecanismo LLMLingua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Compactação de tokens em PT-BR — alimenta nosso pacote de idioma pt-BR: redução de pleonasmos e remoção de preenchimentos ajustadas para a gramática do português brasileiro.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>A habilidade YAGNI-coder viral do "desenvolvedor sênior preguiçoso" — inspirou nosso estilo de saída <b>less-code</b>: direcionamento para a menor alteração funcional, que reduz o código _gerado_ (o equivalente no eixo da saída à prosa concisa do Caveman).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Seu estilo de resposta que prioriza ações e é amigável para pessoas com TDAH foi adaptado ao estilo de saída conciso do OmniRoute em cinco idiomas.</td></tr>
</table>

### Formatos compactos, pesquisa de tokens e ferramentas com reconhecimento de código

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — seu modelo colunar de cabeçalho mais linhas moldou nossa etapa de compactação tabular.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Seu formato compacto de grafos e design de perfil genérico orientaram a compactação tabular do OmniRoute e o formato de codec do Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>A implementação em TypeScript sob licença MIT incorporada diretamente e estendida como o codec de perfil genérico do Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Cache Brotli/SQLite + delta de contexto por sessão — inspirou nosso mecanismo <code>session-dedup</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Compactação de saída do Bash + perfis MCP — inspirou nossa disciplina de desistência da compactação e a redução do manifesto de ferramentas MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Compactação de saída com reconhecimento de conteúdo e por tipo de arquivo, com desistência ciente de falhas — validou nosso despacho por tipo e a ignorância quando o ganho é mínimo.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>"Encontre os tokens fantasmas" — seu padrão de descarregamento + identificador recuperável orientou nossa abordagem de descarregamento do CCR.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Um projeto-base de grafo de sessão + deduplicação de linhas entre turnos que orientou o design do nosso session-dedup.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>JSON colunar em Rust + recuperação endereçada por conteúdo + deduplicação entre mensagens — validou o design dos nossos mecanismos <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> e o invariante estável de cache de que a "forma compactada é independente da posição".</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Compactação de esquema/descrição de ferramentas MCP — orientou nossa redução da cardinalidade do manifesto de ferramentas MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Classificação de mapa de repositório no estilo Aider — orientou nossa exploração de mapa de repositório/classificação de recuperação.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Redução declarativa de saída do shell sobre MCP — validou nossa compactação declarativa de saída do bash.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Kit de ferramentas da TypeScript Compiler API — inspirou nossa remoção de comentários baseada em parser, que preserva literais de string, template e expressão regular.</td></tr>
</table>

### Memória e RAG

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Camada de memória universal — seu modelo de proxy como limite de escrita/leitura moldou nossa arquitetura de memória.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Agentes com estado e memória em camadas — inspirou nosso modelo em camadas de Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>A taxonomia ProblemMap de 16 modos recorrentes de falha em RAG/LLM — o vocabulário compartilhado em nosso guia de solução de problemas.</td></tr>
</table>

### Inspeção de tráfego, MITM e proxy transparente

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>A interceptação/análise MITM do tráfego entre assistentes de programação e LLMs orientou os primeiros requisitos do Traffic Inspector. Quatro módulos anteriormente derivados — mesclagem de SSE, normalização de conversas, mascaramento de segredos e sanitização de cabeçalhos — foram substituídos por implementações independentes de clean room baseadas em padrões públicos de protocolo. As duas superfícies de passagem direta de host (<code>passthrough.ts</code> e <code>_internal/bypass.cjs</code>) continuam sendo implementações internas do OmniRoute, classificadas de forma independente; elas não foram reescritas como parte dessa substituição.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Roteamento transparente de proxy por processo — inspirou nossa desmontagem MITM segura contra falhas, tempos limite de inatividade de socket, atribuição de processos via <code>/proc</code> e captura TPROXY.</td></tr>
</table>

### Dados de modelos, observabilidade e interface do usuário

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Banco de dados aberto de especificações, preços e capacidades de modelos de IA — sincronizado nativamente com nosso catálogo de modelos.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>A biblioteca de grafos baseada em nós que alimenta nosso Compression Studio e Combo/Routing Studio em tempo real.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>A visualização de gráfico de fluxo de trabalho ao vivo do LangGraph Studio inspirou a visualização em cascata em tempo real dos nossos Studios.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Seu modelo de observabilidade trace → span → generation moldou o waterfall do nosso Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Observabilidade de service mesh do Istio — inspirou nossos badges de circuit breaker e visuais de arestas de erro no Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Logotipos de marcas de IA/LLM que renderizam os ícones dos provedores em todo o nosso dashboard.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Fornece as bandeiras SVG licenciadas pelo MIT usadas pelo seletor de idioma do README.</td></tr>
</table>

### Segurança

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Uma lista selecionada de bibliotecas seguras por padrão que orienta nossas escolhas de segurança (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

### Ferramentas complementares

<table>
  <tr><th align="left">Projeto</th><th align="center">⭐</th><th align="left">Como inspirou o OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Inspirou a desduplicação de solicitações, o fallback emergencial sem custo, as estratégias Auto-Combo conectáveis e a classificação de intenção multilíngue.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Seu remapeamento de modelos ciente da conta, validação de caminhos de executáveis e comportamento de rótulos de planos orientaram o runtime Antigravity do OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Seu formato compacto de contagem regressiva para redefinição de cota inspirou a exibição correspondente dos limites do provedor no OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Suas integrações ACP inspiraram a detecção automática de agentes CLI instalados pelo OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Identificou a superfície de cota do Grok Build; o OmniRoute então verificou e corrigiu o formato real em trânsito de forma independente.</td></tr>
</table>

## Licença

Licença MIT - consulte [LICENSE](LICENSE) para obter detalhes.

---

<div align="center">

**[⬆ Voltar ao topo](#omniroute--the-free-ai-gateway)** · Construído com ❤️ para a comunidade AI de código aberto.

<sub>Criado por <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.56 · Nó ≥ 22.22.2 · Licença MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

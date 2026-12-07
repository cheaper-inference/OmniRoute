# README (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

# OmniRoute —無料のAIゲートウェイ

**~毎月 118 億 \* の無料トークン。プロバイダーは 431 社、そのうち 74 社は無料アクセスが可能です。 300 の異なる無料モデル。 OpenAI 互換エンドポイント 1 つ。**

OmniRoute 、有料キーおよび OpenAI 互換のカスタム エンドポイントとともに、単一の`/v1` API背後に数十のAIプロバイダーの無料枠を配置します。リクエストごとにルートを選択し、制限に達すると次のプロバイダーに移動します。すべてのクォータを追跡するので、何が残っているかがわかり、プロンプト圧縮により各クォータの持続時間が長くなります。キーはマシン上で暗号化されます。すべて無料でオープンソースです。

[![npm バージョン](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute) [![Dockerハブ](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute) [![最新リリース](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest) [![スター](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute) [![ライセンス: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c) ](LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="./docs/assets/badges/npm.svg" height="48" alt="Install OmniRoute with npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="./docs/assets/badges/docker.svg" height="48" alt="Run OmniRoute with Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/macos.svg" height="48" alt="Download OmniRoute for macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/windows.svg" height="48" alt="Download OmniRoute for Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="./docs/assets/badges/linux.svg" height="48" alt="Download OmniRoute for Linux"/></a>
</p>

**[オムニルートオンライン](https://omniroute.online)**· 現在の無料カタログには、無料アクセスが可能なカタログ行が 343 行、割り当てが公開されているプールが 33 あります。

<sub>\* カタログ内の各行の合計。終了したオファーも含まれます。無料枠のカタログのカウント方法に基づいて計算されます。各共有クォータを 1 回カウントすると、プロバイダーあたり 1 つのアカウントは現在、月間約~ 1 億 3,400 万に達します。 [→の数え方](docs/reference/FREE_TIERS.md#how-we-count)</sub>

**[ディエゴ・ソウザ](https://github.com/diegosouzapw)によって作成されました**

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

## ~ 118 億 \* サードパーティの無料枠全体で 1 か月あたりの無料トークン

</div>

> **ここではすべてが無料です。ペイウォールはありません。**<br/> ★[気に入りましたか? GitHubにスターを付けてください](https://github.com/cheaper-inference/OmniRoute)

他のカタログでは、ライブ データへの生涯アクセスに対して、年間US 19 ドルからUS 49 ドルの料金がかかります。ここではすべてが無料です。 <sub>価格は2026年11月18日に確認されました。</sub>

> **独自のプロバイダー アカウントを持ち込んでください。**これらはサードパーティの無料枠であり、 OmniRouteからのトークン付与ではありません。サインアップし、プロバイダーから要求された認証情報を取得し、使用できる認証情報を接続します。各プロバイダーは独自の制限、可用性、および条件を設定します。
>
> 無料枠を手動で積み上げると、数十のSDKs、数十のレート制限が発生し、何が残っているのか明確にわかりません。 OmniRoute 、無料アクセスで 343 のカタログ行を保持し、公開されたクォータを持つ 33 のプールから実際の数値を計算します。各共有プールは 1 回カウントされます。地域 ID チェック (今日ではModelScope) の後にのみ開かれるクォータは、地域 ID 検証より+~ 12M 遅れて個別に表示され、実際の数値に追加されることはありません。残ったものはダッシュボード (`/dashboard/free-tiers`) に表示されます。

<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute free-tier budget card. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once. Up to ~264M in your first month with one-time signup credits. 33 pools with a published quota and 343 catalog rows with free access behind one endpoint, catalog audited 2026-12-07. The bar shows where the real figure comes from, one segment per pool. Signup credits and free providers without a token cap are listed apart and never added to it. Live used and remaining tokens on /dashboard/free-tiers."/>

<sub>\* カタログ内の各行の合計。終了したオファーも含まれます。無料枠のカタログのカウント方法に基づいて計算されます。各共有クォータを 1 回カウントすると、プロバイダーあたり 1 つのアカウントは現在、月間約~ 1 億 3,400 万に達します。 [→の数え方](docs/reference/FREE_TIERS.md#how-we-count)</sub>

> ライブ`/dashboard/free-tiers`ページのアニメーション概要。各数字の数え方:** [docs/reference/FREE_TIERS.md#数え方](docs/reference/FREE_TIERS.md#how-we-count)**。
>
> <sub>カタログの最終監査は 2026 年 12 月 7 日に行われました。数字は両方向に動きます。プロバイダーが無料枠を終了し、実際の数は減少します。新しいのが着地し、上昇します。私たちはカタログが計算したものを公開しており、最良のケースを切り上げたものではありません。</sub>

<br/>

<div align="center">

### コミュニティに参加する

**👋メンテナー—に従って、まず新しいプロバイダー、リリース、ヒントを入手してください。**

[![ LinkedInで Diego をフォローする](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/) [![ GitHubで @diegosouzapw をフォローする](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c) ](https://discord.gg/U47eFqAXCn) [![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c) ](https://t.me/omnirouteOficial) [![WhatsAppグローバル](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) [![WhatsAppブラジル](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) [![ ウェブサイト](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**質問、プロバイダーのヒント、ロードマップ、サポート→ [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢公式チャンネル](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R)/[ポータル](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![スターズ](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![スター履歴ランク](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute) [![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute) ](https://olud.ai/project/diegosouzapw-omniroute.html) [![GitHubランク](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking) [![オープンソースLLMゲートウェイ](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="OmniRoute star ranking: the top five open-source LLM gateways by GitHub stars, with only OmniRoute named. Updated daily from the GitHub API."/></a>

</div>

<br/>

## ゲートウェイは成長し続ける

<img src="./docs/diagrams/readme-lts-rail.svg" width="100%" alt="OmniRouteのリリースレール。準備ウィンドウ: v3.8.50〜v3.8.53（レジストリ、分解、ヘッドレスモード）および v3.8.54（リリースインフラストラクチャ、最後の準備リリース）。検証ウィンドウでは、修正、ドキュメント、翻訳、プロバイダーの更新のみを対象とします: v3.8.55 の特性テストと境界、v3.8.56 のカナリアとパフォーマンスベースライン、v3.8.57 のセキュリティおよびコンプライアンスの総点検、v3.8.58 の 3.9.0 カットのドライラン、v3.8.59 の最終凍結と GO/NO-GO。その後は v3.9.0 LTS: stable/v3 ラインで、v4 は develop で開始します。v3.8.60 はありません。"/>

<table>
  <tr>
    <td align="center" width="25%"><b>412</b><br/><sub>プロバイダー</sub></td>
    <td align="center" width="25%"><b>1,614</b><br/><sub>一意のチャットモデル ID</sub></td>
    <td align="center" width="25%"><b>130+</b><br/><sub>無料オファーの表示があるプロバイダー</sub></td>
    <td align="center" width="25%"><b>22</b><br/><sub>公開ルーティング戦略</sub></td>
  </tr>
  <tr>
    <td colspan="4" align="center"><sub>チャット数は v3.8.55（2026年12月5日）で測定: 3,335 のプロバイダー/モデルペアにわたる 1,614 個の ID。無料オファーのラベルは、以下のカタログ監査に基づいています。</sub></td>
  </tr>
</table>

v3.8.55 から v3.8.59 までのプロバイダー数とモデル数は、各リリースのカット時に測定されます。目標値はありません。

<p align="center"><b><a href="ROADMAP.md">ロードマップ</a></b> · <a href="docs/ops/RELEASE_STRATEGY.md">リリース戦略</a> · <a href="docs/ops/LTS_GO_NO_GO.md">LTS GO/NO-GO チェックリスト</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS サポート期間</a></p>

<br/>

## 利用可能

<div align="center">

[![npm バージョン](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![月間 npm ダウンロード数](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![最新リリース](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker プル数](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![リリースアセットのダウンロード数](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![ライセンス: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](LICENSE)

</div>

この README の各セクションを、やりたいこと別にまとめています。

| 目標                     | セクション                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **開始**                 | [インストール、接続、最初のリクエスト](#install-connect-a-provider-then-route-through-one-endpoint) · [クイックスタート](#quick-start) · [その他のインストール方法](#more-install-methods--docker-source-pnpm-arch) · [無料枠のトークン予算](#free-tokens) · [言語](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **理解する**             | [約束](#the-promise) · [なぜ OmniRoute なのか？](#why-omniroute) · [OmniRoute の特徴](#what-sets-omniroute-apart) · [ゲートウェイは拡大を続けています](#the-gateway-keeps-growing) · [新機能](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **ルーティング**         | [コンボ](#combos-the-flagship) · [ゼロ設定の `auto`](#zero-config-just-use-auto) · [22 種類のルーティング戦略](#routing-strategies) · [レジリエンスレイヤー](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **プロバイダーとツール** | [AI プロバイダー](#ai-providers) · [主要なラボをすべて](#every-major-lab--through-one-endpoint) · [毎日または毎月無料](#free-every-day-or-month) · [トライアルとサインアップクレジット](#trial-and-signup-credits) · [互換性のある CLI とコーディングエージェント](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **実行する**             | [OmniRoute の実行場所](#where-omniroute-runs) · [VS Code 向け OmniCopilot](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [macOS 向け OmniRouteTray](#omniroutetray-omniroute-in-the-macos-menu-bar) · [プライベートかつローカル優先](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **CLI とプロトコル**     | [完全な CLI、MCP、A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [リモートモード](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [エージェントを接続する](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **トークンを節約する**   | [圧縮の概要](#save-1595-tokens--automatically) · [仕組み](#how-it-works--pipeline-architecture--savings-math) · [13 エンジンスタック](#engine-stack) · [出力スタイルとリクエストごとの制御](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **確認する**             | [動作中の OmniRoute](#omniroute-in-action) · [動画ガイド](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **リファレンス**         | [技術スタック](#tech-stack) · [ドキュメント](#documentation) · [新規ユーザー](#if-you-are-new-to-omniroute) · [運用担当者](#if-you-are-deploying-or-operating-a-server) · [ルーティングのドキュメント](#if-you-want-to-control-how-requests-are-routed) · [使用額とクォータ](#if-you-want-to-track-spend-and-quota) · [プロバイダーガイド](#if-you-are-connecting-a-specific-provider) · [トークンとコンテキスト](#if-you-want-to-save-tokens-or-add-context) · [コーディングツールと CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [拡張機能とトラフィック](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [上流プロキシ](#if-you-route-upstream-traffic-through-proxies) · [セキュリティレビュー](#if-you-are-reviewing-security) · [コード](#if-you-want-to-understand-the-code) · [コントリビュート](#if-you-want-to-contribute) · [アセットに関する注記](#if-you-are-looking-for-asset-notes) |
| **コミュニティ**         | [コミュニティとヘルプ](#community--help) · [コミュニティに参加する](#join-the-community) · [主なコントリビューター](#top-contributors) · [マージ済みプルリクエスト別](#external-contributors-by-merged-pull-requests) · [GitHub に帰属するコミット別](#github-attributed-commits) · [全コントリビューター](#1200-contributors) · [コントリビュート方法](#how-to-contribute) · [新しいバージョンのリリース](#releasing-a-new-version) · [スター](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **サポートとクレジット** | [OmniRouteをサポート](#support-omniroute) · [スポンサー](#sponsors) · [オープンソースの仲間](#supported-by-our-open-source-friends) · [ライセンス](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **謝辞**                 | [概要](#acknowledgments) · [系譜とゲートウェイ](#lineage--gateway) · [圧縮エンジン](#context--token-compression--engines) · [コンパクト形式とコード対応ツール](#compact-formats-token-research--code-aware-tooling) · [メモリとRAG](#memory--rag) · [トラフィック検査とMITM — 透過プロキシ](#traffic-inspection-mitm--transparent-proxy) · [モデルデータ、可観測性とUI](#model-data-observability--ui) · [セキュリティ](#security) · [補完ツール](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

<a id="languages"></a>

<div align="center">
  <b>🌐 67言語対応</b>
  <br/><br/>
  <a href="README.md"><img src="docs/assets/flags/us.svg" width="30" alt="英語 (en)" title="英語 (en)"></a>
  <a href="docs/i18n/pt-BR/README.md"><img src="docs/assets/flags/br.svg" width="30" alt="ポルトガル語 — ブラジル (pt-BR)" title="ポルトガル語 — ブラジル (pt-BR)"></a>
  <a href="docs/i18n/pt/README.md"><img src="docs/assets/flags/pt.svg" width="30" alt="ポルトガル語 (pt)" title="ポルトガル語 (pt)"></a>
  <a href="docs/i18n/es/README.md"><img src="docs/assets/flags/es.svg" width="30" alt="スペイン語 (es)" title="スペイン語 (es)"></a>
  <a href="docs/i18n/fr/README.md"><img src="docs/assets/flags/fr.svg" width="30" alt="フランス語 (fr)" title="フランス語 (fr)"></a>
  <a href="docs/i18n/it/README.md"><img src="docs/assets/flags/it.svg" width="30" alt="イタリア語 (it)" title="イタリア語 (it)"></a>
  <a href="docs/i18n/de/README.md"><img src="docs/assets/flags/de.svg" width="30" alt="ドイツ語 (de)" title="ドイツ語 (de)"></a>
  <a href="docs/i18n/nl/README.md"><img src="docs/assets/flags/nl.svg" width="30" alt="オランダ語 (nl)" title="オランダ語 (nl)"></a>
  <a href="docs/i18n/ru/README.md"><img src="docs/assets/flags/ru.svg" width="30" alt="ロシア語 (ru)" title="ロシア語 (ru)"></a>
  <a href="docs/i18n/uk-UA/README.md"><img src="docs/assets/flags/ua.svg" width="30" alt="ウクライナ語 (uk-UA)" title="ウクライナ語 (uk-UA)"></a>
  <a href="docs/i18n/pl/README.md"><img src="docs/assets/flags/pl.svg" width="30" alt="ポーランド語 (pl)" title="ポーランド語 (pl)"></a>
  <a href="docs/i18n/cs/README.md"><img src="docs/assets/flags/cz.svg" width="30" alt="チェコ語 (cs)" title="チェコ語 (cs)"></a>
  <a href="docs/i18n/sk/README.md"><img src="docs/assets/flags/sk.svg" width="30" alt="スロバキア語 (sk)" title="スロバキア語 (sk)"></a>
  <a href="docs/i18n/ro/README.md"><img src="docs/assets/flags/ro.svg" width="30" alt="ルーマニア語 (ro)" title="ルーマニア語 (ro)"></a>
  <a href="docs/i18n/hu/README.md"><img src="docs/assets/flags/hu.svg" width="30" alt="ハンガリー語 (hu)" title="ハンガリー語 (hu)"></a>
  <a href="docs/i18n/bg/README.md"><img src="docs/assets/flags/bg.svg" width="30" alt="ブルガリア語 (bg)" title="ブルガリア語 (bg)"></a>
  <a href="docs/i18n/da/README.md"><img src="docs/assets/flags/dk.svg" width="30" alt="デンマーク語 (da)" title="デンマーク語 (da)"></a>
  <a href="docs/i18n/fi/README.md"><img src="docs/assets/flags/fi.svg" width="30" alt="フィンランド語 (fi)" title="フィンランド語 (fi)"></a>
  <a href="docs/i18n/no/README.md"><img src="docs/assets/flags/no.svg" width="30" alt="ノルウェー語 (no)" title="ノルウェー語 (no)"></a>
  <a href="docs/i18n/sv/README.md"><img src="docs/assets/flags/se.svg" width="30" alt="スウェーデン語 (sv)" title="スウェーデン語 (sv)"></a>
  <a href="docs/i18n/zh-CN/README.md"><img src="docs/assets/flags/cn.svg" width="30" alt="中国語 — 簡体字 (zh-CN)" title="中国語 — 簡体字 (zh-CN)"></a>
  <a href="docs/i18n/zh-TW/README.md"><img src="docs/assets/flags/tw.svg" width="30" alt="中国語 — 繁体字 (zh-TW)" title="中国語 — 繁体字 (zh-TW)"></a>
  <a href="docs/i18n/ja/README.md"><img src="docs/assets/flags/jp.svg" width="30" alt="日本語 (ja)" title="日本語 (ja)"></a>
  <a href="docs/i18n/ko/README.md"><img src="docs/assets/flags/kr.svg" width="30" alt="韓国語 (ko)" title="韓国語 (ko)"></a>
  <a href="docs/i18n/th/README.md"><img src="docs/assets/flags/th.svg" width="30" alt="タイ語 (th)" title="タイ語 (th)"></a>
  <a href="docs/i18n/vi/README.md"><img src="docs/assets/flags/vn.svg" width="30" alt="ベトナム語 (vi)" title="ベトナム語 (vi)"></a>
  <a href="docs/i18n/id/README.md"><img src="docs/assets/flags/id.svg" width="30" alt="インドネシア語 (id)" title="インドネシア語 (id)"></a>
  <a href="docs/i18n/ms/README.md"><img src="docs/assets/flags/my.svg" width="30" alt="マレー語 (ms)" title="マレー語 (ms)"></a>
  <a href="docs/i18n/phi/README.md"><img src="docs/assets/flags/ph.svg" width="30" alt="フィリピン語 (phi)" title="フィリピン語 (phi)"></a>
  <a href="docs/i18n/hi/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="ヒンディー語 (hi)" title="ヒンディー語 (hi)"></a>
  <a href="docs/i18n/gu/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="グジャラート語 (gu)" title="グジャラート語 (gu)"></a>
  <a href="docs/i18n/mr/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="マラーティー語 (mr)" title="マラーティー語 (mr)"></a>
  <a href="docs/i18n/ta/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="タミル語 (ta)" title="タミル語 (ta)"></a>
  <a href="docs/i18n/te/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="テルグ語 (te)" title="テルグ語 (te)"></a>
  <a href="docs/i18n/bn/README.md"><img src="docs/assets/flags/bd.svg" width="30" alt="ベンガル語 (bn)" title="ベンガル語 (bn)"></a>
  <a href="docs/i18n/ur/README.md"><img src="docs/assets/flags/pk.svg" width="30" alt="ウルドゥー語 (ur)" title="ウルドゥー語 (ur)"></a>
  <a href="docs/i18n/fa/README.md"><img src="docs/assets/flags/ir.svg" width="30" alt="ペルシア語 (fa)" title="ペルシア語 (fa)"></a>
  <a href="docs/i18n/ar/README.md"><img src="docs/assets/flags/sa.svg" width="30" alt="アラビア語 (ar)" title="アラビア語 (ar)"></a>
  <a href="docs/i18n/he/README.md"><img src="docs/assets/flags/il.svg" width="30" alt="ヘブライ語 (he)" title="ヘブライ語 (he)"></a>
  <a href="docs/i18n/tr/README.md"><img src="docs/assets/flags/tr.svg" width="30" alt="トルコ語 (tr)" title="トルコ語 (tr)"></a>
  <a href="docs/i18n/az/README.md"><img src="docs/assets/flags/az.svg" width="30" alt="アゼルバイジャン語 (az)" title="アゼルバイジャン語 (az)"></a>
  <a href="docs/i18n/sw/README.md"><img src="docs/assets/flags/tz.svg" width="30" alt="スワヒリ語 (sw)" title="スワヒリ語 (sw)"></a>
  <a href="docs/i18n/el/README.md"><img src="docs/assets/flags/gr.svg" width="30" alt="ギリシャ語 (el)" title="ギリシャ語 (el)"></a>
  <a href="docs/i18n/hr/README.md"><img src="docs/assets/flags/hr.svg" width="30" alt="クロアチア語 (hr)" title="クロアチア語 (hr)"></a>
  <a href="docs/i18n/sr/README.md"><img src="docs/assets/flags/rs.svg" width="30" alt="セルビア語 (sr)" title="セルビア語 (sr)"></a>
  <a href="docs/i18n/lt/README.md"><img src="docs/assets/flags/lt.svg" width="30" alt="リトアニア語 (lt)" title="リトアニア語 (lt)"></a>
  <a href="docs/i18n/et/README.md"><img src="docs/assets/flags/ee.svg" width="30" alt="エストニア語 (et)" title="エストニア語 (et)"></a>
  <a href="docs/i18n/lv/README.md"><img src="docs/assets/flags/lv.svg" width="30" alt="ラトビア語 (lv)" title="ラトビア語 (lv)"></a>
  <a href="docs/i18n/sl/README.md"><img src="docs/assets/flags/si.svg" width="30" alt="スロベニア語 (sl)" title="スロベニア語 (sl)"></a>
  <a href="docs/i18n/mt/README.md"><img src="docs/assets/flags/mt.svg" width="30" alt="マルタ語 (mt)" title="マルタ語 (mt)"></a>
  <a href="docs/i18n/ga/README.md"><img src="docs/assets/flags/ie.svg" width="30" alt="アイルランド語 (ga)" title="アイルランド語 (ga)"></a>
  <a href="docs/i18n/kn/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="カンナダ語 (kn)" title="カンナダ語 (kn)"></a>
  <a href="docs/i18n/ml/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="マラヤーラム語 (ml)" title="マラヤーラム語 (ml)"></a>
  <a href="docs/i18n/or/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="オディア語 (or)" title="オディア語 (or)"></a>
  <a href="docs/i18n/pa/README.md"><img src="docs/assets/flags/in.svg" width="30" alt="パンジャブ語 (pa)" title="パンジャブ語 (pa)"></a>
  <a href="docs/i18n/ne/README.md"><img src="docs/assets/flags/np.svg" width="30" alt="ネパール語 (ne)" title="ネパール語 (ne)"></a>
  <a href="docs/i18n/si/README.md"><img src="docs/assets/flags/lk.svg" width="30" alt="シンハラ語 (si)" title="シンハラ語 (si)"></a>
  <a href="docs/i18n/my/README.md"><img src="docs/assets/flags/mm.svg" width="30" alt="ビルマ語 (my)" title="ビルマ語 (my)"></a>
  <a href="docs/i18n/km/README.md"><img src="docs/assets/flags/kh.svg" width="30" alt="クメール語 (km)" title="クメール語 (km)"></a>
  <a href="docs/i18n/ha/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="ハウサ語 (ha)" title="ハウサ語 (ha)"></a>
  <a href="docs/i18n/yo/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="ヨルバ語 (yo)" title="ヨルバ語 (yo)"></a>
  <a href="docs/i18n/ig/README.md"><img src="docs/assets/flags/ng.svg" width="30" alt="イボ語 (ig)" title="イボ語 (ig)"></a>
  <a href="docs/i18n/am/README.md"><img src="docs/assets/flags/et.svg" width="30" alt="アムハラ語 (am)" title="アムハラ語 (am)"></a>
  <a href="docs/i18n/uz/README.md"><img src="docs/assets/flags/uz.svg" width="30" alt="ウズベク語 (uz)" title="ウズベク語 (uz)"></a>
  <a href="docs/i18n/ka/README.md"><img src="docs/assets/flags/ge.svg" width="30" alt="ジョージア語 (ka)" title="ジョージア語 (ka)"></a>
  <a href="docs/i18n/hy/README.md"><img src="docs/assets/flags/am.svg" width="30" alt="アルメニア語 (hy)" title="アルメニア語 (hy)"></a>
  <a href="docs/i18n/bs/README.md"><img src="docs/assets/flags/ba.svg" width="30" alt="ボスニア語 (bs)" title="ボスニア語 (bs)"></a>
</div>

<br/>
<br/>

<a id="first-run"></a>

## プロバイダーをインストールして接続し、1 つのエンドポイントを介してルーティングします

<img src="./docs/diagrams/works-zero-config.svg" width="100%" alt="Four steps to use OmniRoute. Install with npm install -g omniroute, run omniroute, connect a provider and create an API key in the dashboard, then call http://localhost:20128/v1 with model auto."/>

```bash
# After connecting a provider, create your OmniRoute key in Dashboard → API Keys:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto`は適格なルートが必要です。新規インストールには適格なキーレス ターゲットがない可能性があり、キーレス プロバイダーがサードパーティ クライアントを拒否する可能性があります。 `tos: avoid`を含むKiroとマークされたプロバイダーは、デフォルトで自動ルーティングから除外されます。アカウントを接続しても、その設定は上書きされません。プロバイダーを選択する前に、[無料利用枠ガイド](docs/getting-started/FREE-TIERS-GUIDE.md)を参照してください。</sub>

<sub>クイックスタート スクリプトをコピーして貼り付けます**Python、 Node.js、 PHP 、 cURL** : [`examples/quickstart/`](examples/quickstart/) 。ステップバイステップ バージョン:[クイック スタート](#quick-start)。</sub>

<br/>

<br/>

# 約束

<img src="./docs/diagrams/promise-pillars.svg" width="100%" alt="The Promise — One endpoint and 431 providers. Automatic fallback keeps routing while another healthy target is available. Six pillars: resilient fallback across 431 providers · up to 95% token savings on eligible workloads · $0 to start with 140+ providers with a free offer and 56 recurring/keyless free-forever providers · 39 CLI/agent integrations through one config · OpenAI, Claude, Gemini and Responses API compatibility at /v1 · production controls including circuit breakers, TLS stealth, MCP 110 tools, A2A, memory, guardrails, evals and 65,000+ static test declarations across 9,500+ tracked test files."/>

<br/>
<br/>

# なぜOmniRouteのか？

<img src="./docs/diagrams/why-pain-fix.svg" width="100%" alt="Why OmniRoute — stop juggling 10 dashboards, dead API keys and surprise bills. Ten daily pains vs fixes: quota expiring unused → maximize subscriptions; rate limits mid-coding → 4-tier auto-fallback (Subscription → API → Cheap → Free); tool outputs burning tokens → RTK + Caveman compression (15–95%); expensive APIs → cost-optimized routing that tries lower input-token prices first; every tool its own setup → one endpoint, one dashboard; AI blocked → 3-level proxy + TLS stealth; dead keys → 3-layer resilience (circuit breakers, key cooldown, model lockout); team sharing one subscription → key pools with fair-share quotas; prompts through someone's cloud → local-first with AES-256-GCM encrypted keys; no spend visibility → live analytics (usage, quota, savings, p95 latency)."/>

<div align="center">

<img src="./docs/diagrams/tier-cascade.svg" width="100%" alt="OmniRoute request flow: your IDE or CLI (Claude Code, Cursor, Cline…) calls one local endpoint (http://localhost:20128/v1); the OmniRoute Smart Router (RTK + Caveman compression, 22 routing strategies, circuit breakers, TLS stealth, MCP, A2A, guardrails) can fall back across 4 provider tiers while an eligible healthy target remains — Tier 1 Subscription, Tier 2 API Key, Tier 3 Cheap and Tier 4 Free."/>

</div>

<br/>

<div align="center">

## オープンソースの仲間たちに支えられています

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — オープンフロンティア・インテリジェンス · 2.8Tパラメータ · 1Mトークンコンテキスト"/>
  </a>
</p>

> **オープンソースの仲間として参加しませんか？** これらはオープンソースを支援し、OmniRouteの発展を支えている企業です。また、提供いただいたすべてのトークンがどこに使われているかを公開しています。お問い合わせはこちら：[diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="public/providers/kimi-logomark-dark.svg">
          <img src="public/providers/kimi-logomark-light.svg" width="64" alt="Kimi（Moonshot AI）"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="創設オープンソース・フレンド"/>
    </td>
    <td>
      私たちの創設オープンソース・フレンドである<b>Kimi（Moonshot AI）</b>によるプロジェクトへの支援に感謝します！Kimiは、オープンウェイトのK2およびK3モデルファミリーを開発するAIラボです。<b>Kimi K3</b>は、1Mトークンのコンテキストウィンドウ、ネイティブビジョン、最先端レベルのコーディング性能を、クローズドモデルの料金の一部で提供します。また、Claude Code、Codex、そしてOmniRouteが提供するすべてのコーディングツールですぐに利用できます。
      <br/><br/>
      <b>Kimiの支援によって実現していること：</b>KimiのAPIクレジットは、OmniRouteのAI検証済みリリースパイプライン、すなわちリリース前にすべてのプルリクエストをレビューする<i>Kimi K3によるマージ検証</i>ステージに加え、日々の機能開発を支えています。Kimiのファーストクラスサポートは、直接利用する<a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">Kimi API</a>（<code>kimi-k3</code>）と、<a href="https://www.kimi.ai/code?aff=omniroute">Kimi Codeコーディングプラン</a>（OAuthおよびAPIキー）の両方で提供されています。OmniRouteは、Kimiの支援プログラムに参加する初のブラジル発オープンソースプロジェクトでもあります。<a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Kimi APIキーを取得して15%の追加クレジットを受け取る →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="./public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="オープンソースの仲間"/>
    </td>
    <td>
      OmniRouteのオープンソースの仲間である<b>Cheaper Inference</b>によるプロジェクトへの支援に感謝します！Cheaper Inferenceは、42種類の最先端モデル（Claude、GPT-5.x、Gemini、Kimi K3、GLM、DeepSeek、Grok、MiniMax）を再販する、コスト順のゲートウェイです。1つのOpenAI互換エンドポイントを通じて、各リクエストを利用可能なプロバイダーの中で最も安いものにルーティングし、モデル開発元の定価を上回る料金を請求することはありません。
      <br/><br/>
      <b>OmniRouteでのファーストクラスサポート：</b>Chat Completions、ネイティブの<code>/v1/responses</code>エンドポイント、ビジョン、ツール呼び出し、3つの画像モデル（<code>grok-imagine</code>、<code>nano-banana-pro</code>、<code>nano-banana-2</code>。<code>cheaperinference/&lt;model&gt;</code>として利用可能）に対応しています。<a href="https://cheaperinference.com/?utm_source=omniroute"><b>APIキーを取得 →</b></a>
    </td>
  </tr>
</table>

<sub><code>aff=omniroute</code>が付いたリンクはパートナーリンクです。これらは、あなたに追加費用なしでプロジェクトを支援します。</sub>

<br/>

<details open>
<summary><sub><b>🎟️ アフィリエイト特典</b> — スポンサーではないプロバイダーの無料登録クーポン（クリックして展開）</sub></summary>

<sub><i>このセクションは紹介／クーポンコード専用です。スポンサーシップに関する提携は、上記の<b>🤝 オープンソースの仲間たちに支えられています</b>に掲載しています。OmniRouteはここに掲載するプロバイダーとスポンサー契約や提携関係を結んでいません。これらは誰でも利用できる公開クーポンです。</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="./public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — 紹介リンク（公式サイト：<a href="https://agentrouter.org">agentrouter.org</a>） · <b>毎日25ドルのチェックインクレジット</b>。招待コードを使って登録すると、さらに50ドル分を受け取れます（2026-11-28確認。無料サーバーのため、レイテンシーが高くなる場合があります。テスト向けであり、本番環境向けではありません）。<b>v3.8.50</b>以降、OmniRouteでファーストクラスサポートを提供：Chat Completions、Anthropic互換のワイヤーフォーマット、OpenAI互換パス。現在公開されているモデルリストには<code>gpt-6.1-sol</code>と<code>gpt-5.6-sol</code>が掲載されています。<b><a href="https://agentrouter.org/register?aff=70LM">登録する →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>アフィリエイトリンク — OmniRouteはこのプロバイダーとスポンサー契約や提携関係を結んでいません。</i></sub>
    </td>
  </tr>
</table>

<sub>OmniRouteユーザーに役立つ、充実した無料登録クーポンを提供する別のプロバイダーをご存じですか？Issueを作成していただければ、ここに追加します。</sub>

</details>

<br/>

## コンボ：フラッグシップ

1. **`auto` から始める。** OpenAI 互換クライアントでモデルを設定します。OmniRoute は接続されたプロバイダーから仮想コンボを構築し、候補をリアルタイムでスコアリングします。
2. **より細かく制御するにはコンボを保存する。** 名前、ターゲットリスト、戦略を選択し、その名前をモデルとして使用します。戦略によって、最初に使用するターゲットと、残りのターゲットを試す方法が決まります。

コンボはモデル間を自動的にルーティングします。クォータの消費、プロバイダーの障害、またはモデルのロックアウトが発生すると、利用可能で正常な次のターゲットを試します。

### ゼロ設定：`auto` を使うだけ

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

バリアントを使うと重みを調整できます。Last-known-good ルーティングでは、最後に成功したプロバイダーが失敗するまでそのプロバイダーを使い続け、その後に再スコアリングします。`auto/fast` と `auto/cheap` は、最速または最安のモデルを保証せずに、それぞれの優先傾向を表します。

| モデル ID           | 動作                                                                                                                                                                                                                                                                                                                              |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | バランスの取れたデフォルトの重み。                                                                                                                                                                                                                                                                                                |
| `auto/fast`         | 低レイテンシーとプロバイダーの健全性を優先。                                                                                                                                                                                                                                                                                      |
| `auto/cheap`        | カタログ価格の低さを優先。                                                                                                                                                                                                                                                                                                        |
| `auto/coding`       | コード生成向けの品質優先の重み。                                                                                                                                                                                                                                                                                                  |
| `auto/smart`        | 探索率 10%（デフォルトは 5%）で、品質を優先する重み。                                                                                                                                                                                                                                                                             |
| `auto/lkgp`         | `auto` と同じ重みを使用する、明示的な Last-known-good ルーティング。                                                                                                                                                                                                                                                              |
| `auto/subscription` | ライブ検証済みのプランクォータのみを使用。利用可能なものがない場合は HTTP 503 を返し、課金対象のフォールバックを回避。                                                                                                                                                                                                            |
| `auto/thrifty`      | プラン → キーレス → 無料 → 安価 → プレミアム。課金対象モデルに到達する場合があり、クォータとクールダウンが許せばプランに戻ります。                                                                                                                                                                                                |
| `auto/offline`      | クォータとレート制限の余裕を優先。リクエストは引き続きユーザーのプロバイダーに送信されます。                                                                                                                                                                                                                                      |
| `auto/chaos`        | プロバイダーごとに 1 モデルを並列実行し、デフォルトでは最大 5 モデル、設定時は最大 10 モデルまで使用。モデルごとに 1 回のアップストリーム呼び出しを行います。最上位にランクされた返信を返しますが、最上位モデルが失敗した場合は、最後に成功したパネルの返信を返します。ジャッジを使って返信を統合するには `fusion` を使用します。 |

カテゴリとオプションのティアの例には、`auto/coding:fast`、`auto/coding:free`、`auto/reasoning:pro`、`auto/vision` があります。接続された候補に一致するものがない場合、リクエストは HTTP 503 を返し、プールは狭いまま維持されます。[Auto-Combo ガイド](./docs/routing/AUTO-COMBO.md) · [サブスクリプション優先ルーティング](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### 独自に構築する：22 種類のルーティング戦略

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI は 22 種類のうち 15 種類の戦略を受け付けます。ダッシュボードと combos API は 22 種類すべてを受け付けます。

| Strategy            | Behavior                                                                                                                                                                                                                           |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | 16要素のAuto-Comboスコアラーで候補をリアルタイムに順位付けします。                                                                                                                                                                 |
| `cache-optimized`   | プロンプトのプレフィックスをキャッシュに保持している可能性が高いアカウントを優先します。                                                                                                                                           |
| `context-optimized` | 既知のコンテキストウィンドウが最も大きいものから順に試します。                                                                                                                                                                     |
| `context-relay`     | 順序を維持し、アカウントを切り替える際に会話の概要を渡します。                                                                                                                                                                     |
| `cost-optimized`    | カタログの入力トークン価格順に並べ、価格不明のものは最後にします。最終的なリクエスト費用は異なる場合があります。                                                                                                                   |
| `expiry-first`      | リセットまでの1時間あたりの残り容量が最も多いものから、期限切れになりそうなクォータを優先的に消費します。                                                                                                                          |
| `fill-first`        | 最初に利用可能なターゲットを、容量を使い切るか失敗するまで使い続け、その後次へ移ります。                                                                                                                                           |
| `fusion`            | パネルに並列で問い合わせ、判定役に1つの回答を統合させます。                                                                                                                                                                        |
| `headroom`          | 5時間および週間ウィンドウで最も空き容量の多いものを選択します。                                                                                                                                                                    |
| `jev`               | TypeSafe Jevが、順位付けされたリストのどのエントリを実行するか選択します。`COMBO_JEV_STRATEGY_ENABLED`を有効にすると、リクエストごとに抜粋を送信し、有料のTypeSafe呼び出しを使用します。無効にすると、指定した順序が適用されます。 |
| `least-used`        | このコンボで記録されたリクエスト数が最も少ないターゲットを選択します。                                                                                                                                                             |
| `lkgp`              | 最後に成功したプロバイダーを最初に試し、それ以外の場合は指定した順序を維持します。                                                                                                                                                 |
| `p2c`               | 2つのターゲットをサンプリングし、成功率とレイテンシーに基づいて選択します。                                                                                                                                                        |
| `pipeline`          | 各ステップの出力を順番に次のターゲットへ渡し、最終回答だけを返します。                                                                                                                                                             |
| `priority`          | 指定した順序でターゲットを試します。セッションの固定性により、この順序が維持されます。                                                                                                                                             |
| `quota-weighted`    | 容量を使い果たしたアカウントをスキップし、残りのクォータと処理中の負荷に基づいて選択します。                                                                                                                                       |
| `random`            | リクエストごとにシャッフルします。同じ最初のターゲットが繰り返される場合があります。                                                                                                                                               |
| `reset-aware`       | セッションおよび週間ウィンドウ全体で、残りのクォータとリセットまでの時間をスコアリングします。                                                                                                                                     |
| `reset-window`      | クォータウィンドウが最も早くリセットされるアカウントを試します。                                                                                                                                                                   |
| `round-robin`       | 順番に切り替え、デフォルトではターゲットごとに3回成功するまで使用します。                                                                                                                                                          |
| `strict-random`     | シャッフルしたデッキから配り、繰り返す前に各ターゲットが1回ずつ先頭になります。                                                                                                                                                    |
| `weighted`          | 重みに基づいて最初のターゲットを選び、残りをフォールバックとして使用します。分配は統計的です。厳密なローテーションには`round-robin`を使用してください。                                                                            |

クォータ戦略は、プロバイダーが報告する場合、5時間および週間のサブスクリプションウィンドウを含むライブデータを使用します。`fusion`と`pipeline`は、1リクエストにつき複数の上流呼び出しを実行します。

16要素のスコアラーは、クォータ、健全性、コスト、レイテンシー、タスク適合性、安定性、ティア優先度、ティア親和性、特異性の一致、コンテキスト親和性、キャッシュ親和性、セッションの利用可能性、リセットウィンドウ親和性、接続密度、品質、信頼性を使用します。重みはプロファイルによって異なります。キャッシュ親和性、リセットウィンドウ親和性、信頼性のデフォルトの重みは0です。[スコアリング要素](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="./docs/diagrams/strategies-grid.svg" width="100%" alt="22種類の公開OmniRouteコンボルーティング戦略が、ターゲットをどのように選択、順序付け、または連結するかを示すアニメーション付きグリッド。"/>

保存済みコンボで `strategy: "auto"` を使用している場合、`config.routerStrategy` によって `rules`、`score`、`cost`（`eco`）、`latency`（`fast`）、`sla-aware`（`sla`）、`lkgp`、`nadir` または `decision` が選択されます。[自動ルーター戦略](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="./docs/diagrams/auto-router-strategies.svg" width="100%" alt="例となる選択肢とエイリアスをグループ化した8つの自動ルーター戦略。nadirとdecisionは、判定機能が利用できない場合にrulesへフォールバックします。"/>

### 回復性を組み込み済み：3つの独立したレイヤー

障害は3つのスコープで処理されるため、1つの不調なモデルがアカウント全体を停止させることはなく、1つの不調なアカウントがプロバイダー全体を停止させることもありません。

<img src="./docs/diagrams/resilience-layers.svg" width="100%" alt="OmniRouteの回復性：3つの独立した自己修復レイヤー、それぞれの障害に適したレイヤー。レイヤー1、プロバイダーサーキットブレーカー（プロバイダー全体）：408/500/502/503/504の場合のみトリップし、OAuthプロバイダーでは8回、APIキーのプロバイダーでは12回の障害後に開き、60秒または30秒後にHALF-OPENプローブへリセットされ、遅延回復します。OPEN中はコンボが次のプロバイダーへルーティングし直します。レイヤー2、接続クールダウン（1つのキーまたはアカウント）：OAuthでは5秒、APIキーでは3秒を基準とし、サンダリングハードを防ぐガード付きの指数バックオフを行い、成功するとエラー状態が解除されます。クールダウン中のキーは1つだけスキップされ、同じプロバイダーの他のキーはサービスを継続します。レイヤー3、モデルロックアウト（1つのモデル）：モデルごとの429、404またはアクセス拒否により、そのモデルだけがロックされ、接続全体がロックされることはありません。禁止、期限切れ、クレジット枯渇の終端状態はオペレーターの対応を待ち、クールダウンにはなりません。"/>

#### プロバイダー全体が停止している場合

**プロバイダーサーキットブレーカー**は、ステータス408、500、502、503または504の障害が8回（OAuth）または12回（APIキー）発生すると開きます。コンボは、開いている間そのプロバイダーをスキップします。60秒または30秒後に、1回のプローブリクエストによって閉じるかどうかが判断されます。

#### 1つのキーまたはアカウントがレート制限されている場合

**接続クールダウン**は、その接続だけを対象とし、5秒（OAuth）または3秒（APIキー）を起点とする指数バックオフを適用します。同じプロバイダーの他のキーはサービスを継続します。

#### 1つのモデルが拒否された場合

**モデルロックアウト**は、モデルごとの429、404またはアクセス拒否が発生した後、その接続上の該当モデルだけをブロックします。同じ接続上の他のモデルはサービスを継続します。

禁止、期限切れ、クレジット不足の接続はクールダウンではなく終端状態です。修正されるまで待機します。

<sub>[Auto-Comboエンジン](docs/routing/AUTO-COMBO.md) · [回復性ガイド](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

## OmniRoute特徴

<img src="./docs/diagrams/comparison-table.svg" width="100%" alt="What sets OmniRoute apart — a dated feature snapshot vs 9router, OpenRouter, CLIProxyAPI and LiteLLM across 13 capabilities. OmniRoute: 431 providers, 140+ providers with a free offer, 22 routing strategies, 12-engine token compression, built-in MCP server with 110 tools, A2A agent protocol, persistent memory, guardrails, cloud agents, TLS fingerprint stealth, Desktop/Termux/PWA and 67 i18n UI locales. OmniRoute is MIT-licensed and self-hostable. Competitor capabilities and counts may change; see the linked methodology."/>

<sub>📊完全な方法論&amp;機能ごとの詳細と 9router、 OpenRouter、 CLIProxyAPI &amp; LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

## OmniRouteを支援する

OmniRouteはMITライセンスで、オープンに保守されています。時間や費用の節約に役立った場合は、独立性の維持に協力する方法があります。スポンサーシップがルーティングに影響することはありません。購入できるのは可視性であり、順位ではありません。

<table>
  <tr><th align="left">方法</th><th align="left">最適な用途</th><th align="left">リンク</th></tr>
  <tr><td nowrap><b>リポジトリにスターを付ける</b></td><td>無料で、可視性の向上に役立ちます</td><td><a href="https://github.com/cheaper-inference/OmniRoute">OmniRouteにスターを付ける</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>単発または月額。個人アカウントからのスポンサーシップにはプラットフォーム手数料がかかりません</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>手早い単発のチップ、寄付者の登録不要</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>少額で気軽な支援</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>非営利団体が運営する継続的な支援</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>企業、請求書</sub></td><td>近日開始予定：現在、団体は財務ホストの承認を待っており、まだ寄付を受け付けていません</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b>（ブラジル）</td><td>即時、手数料なし</td><td>下記のキーとQRコード</td></tr>
  <tr><td nowrap><b>暗号資産</b></td><td>BTC、ETH、USDT-TRC20、USDC-Solana（Moneroは近日対応予定）</td><td>下記のアドレス</td></tr>
</table>

### 企業としてスポンサーになる

企業は、請求書による支払いに対応したGitHub Sponsorsを通じて、GitHubの組織アカウントから今すぐスポンサーになれます。[Open Collectiveページ](https://opencollective.com/omniroute)は、請求書と公開会計を必要とする企業向けに設定されていますが、財務ホストの承認後にのみ開始されます。税務上の取り扱いは、そのホストとお住まいの国によって異なります。OmniRouteは、寄付が税控除の対象となることを保証しません。

### PIX（ブラジル）

<img src="docs/assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QRコード"/>

キー（ランダム）：`5d865059-bc44-483a-962d-43ceb80126eb`

Pixコピー＆ペースト：

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### 暗号資産

<table>
  <tr><th align="left">コイン</th><th align="left">ネットワーク</th><th align="left"><img width="2000" height="0" alt=""> アドレス</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin（SegWit）</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum（ERC20）</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron（TRC20）</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>アドレスは近日公開予定</td></tr>
</table>

> [!IMPORTANT]
> 各コインは、必ず表示されているネットワークでのみ送信してください。誤ったネットワークで送金すると、資金を失う可能性があります。

バグを見つけた場合やフィードバックがある場合は、[Discussion](https://github.com/cheaper-inference/OmniRoute/discussions)を開いてください。

<br/>

<p><strong>開発者向け注記：</strong>このプロジェクトでは、開発上の利便性のため、npm install/postinstallの実行中にローカルの<code>.env</code>ファイルが生成される場合があります。このファイルは意図的に<code>.gitignore</code>で無視されるため、決してコミットしないでください。誤ってコミットした場合は、漏洩したシークレットをすべてローテーションし、履歴からファイルを削除してください。ローカル環境ファイルとシークレットの管理方法については、<a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a>を参照してください。</p>

## OmniRoute レーダー

Radar は上記の無料ティアカタログの、ライブで署名されたコピーであり、誰でも無料で利用できます。ペイウォールも待機期間もありません。オプトイン方式で、GET 専用です。OmniRoute クライアントから Radar に送信されるものはありません。プロンプト、トラフィック、プロバイダー設定、使用状況テレメトリのいずれも送信されません。

上記の数字は、このリリースに同梱されたカタログに基づいています。Radar では、リリース間により新しいデータが表示されることがあります。新しい無料オファーやプロモーションは毎週追加されます。Radar で実際の数字が増えていく様子を確認してください。

**[OmniRoute レーダー →](docs/frameworks/RADAR.md)**

<br/>

## 新機能

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

最新リリース。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)。

- **アカウントルーティング。** Auto コンボアカウントを Preferred、Normal、Reserve、Excluded として設定できます。優先アカウントの応答が遅い場合に、同じグループ内の別アカウントへのフェイルオーバーを有効にできます。[Auto-Combo](docs/routing/AUTO-COMBO.md#account-preferences-for-saved-auto-combos) · [PR #19259](https://github.com/cheaper-inference/OmniRoute/pull/19259)
- **新しいコンボ戦略。** `expiry-first` は有効期限が近いクォータを優先します。`jev` は System One を使用してターゲットとそのフォールバックを選択します。[Auto-Combo](docs/routing/AUTO-COMBO.md)
- **エンドポイント別コンボ。** chat、search と fetch、embeddings、rerank、images、video、music、OCR、audio について、個別のターゲットと戦略を設定できます。[PR #18731](https://github.com/cheaper-inference/OmniRoute/pull/18731)
- **エージェント型パイプライン。** 結果が変わらないツールラウンドの反復や連続した失敗が発生すると、制御をプランナーに戻します。[PR #19318](https://github.com/cheaper-inference/OmniRoute/pull/19318)
- **API キーの制御。** シークレットを含まない再利用可能なポリシーを保存し、キーごとにローリング 5 時間の支出上限を設定できます。[Key Templates](docs/guides/KEY-TEMPLATES.md) · [PR #18362](https://github.com/cheaper-inference/OmniRoute/pull/18362)
- **プロバイダーへのサインイン。** 公開 Responses API には Sign in with ChatGPT を使用するか、職場または学校のアカウントで Microsoft 365 Copilot にサインインできます。[PR #15201](https://github.com/cheaper-inference/OmniRoute/pull/15201) · [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)
- **新しいプロバイダー。** Replicate に chat が追加され、Cerebrium、Hetzner Inference、Grokified 用の新しいコネクターも追加されました。[PR #19206](https://github.com/cheaper-inference/OmniRoute/pull/19206)

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

ダッシュボードの刷新、チームのコストセンター、API アクセス用の Entra ID、ダッシュボードサインインの二要素認証、Kubernetes マニフェスト。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53)。

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

ヘッドレスモード、モデル検出フィルター、キーごとのモデル固定、Nadir ルーター、LLMLingua 圧縮サイドカー。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52)。

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

サブスクリプション優先ルーティング、`quota-weighted` 戦略、オーケストレーションダッシュボード、拡張された言語サポート、OpenCode v2 プラグイン。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51)。

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge、オプトイン方式の Radar カタログ、OmniConductor によるフリート委任、デスクトップアプリを実行中のサーバーに接続するためのサポート。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50)。

すべての変更については [CHANGELOG.md](CHANGELOG.md) を、予定されている作業については [ROADMAP.md](ROADMAP.md) を参照してください。

<br/>

## 互換性のある CLI とコーディングエージェント

ダッシュボードのカタログには **39 個のインテグレーション**（コーディングツール 28 個、エージェント 11 個）が掲載されています。CLI マニフェストには、`omniroute run` で起動する Gemini CLI と、検出のみ可能な 4 つのツールが追加されています。これらすべてのうち、**8 個**は `omniroute run` で起動でき、**12 個**は `omniroute configure` でセットアップでき、**16 個**には専用の `setup-*` コマンドがあります。目的に合った方法を選択してください。

### ツールを 1 つのコマンドで起動したい場合

`omniroute run` は、環境内に OmniRoute の URL とキーを設定してツールを起動します。ディスクには何も書き込まれません。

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

# またはプロバイダーとモデルを対話的に選択し、ツール独自の設定を書き込みます:
omniroute configure codex   # 以下も使用可能: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive
```

すべてのコマンドはアクティブなリモートコンテキスト（`omniroute connect <host>`）に従います。`--dry-run` は実行せずに正確な環境変数と引数を出力し、`--api-key-env NAME` はキーをシェルの履歴に残さないようにします。Qwen Code と Gemini CLI は一時ホームディレクトリで実行され、終了時に削除されます。WhyCodes は `config.toml` からのみプロバイダーを読み取るため、`run whycodes` の前に一度 `setup-whycodes` を実行してください。→ [CLI インテグレーション](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute にツールの設定を書き込ませたい場合

`omniroute configure <tool>` を使用すると、プロバイダーとモデルを選択して、ツール独自の設定ファイルに書き込めます。8 つすべての起動対象に加えて、以下の 4 つのツールもサポートしています。さらに 4 つのツールには、代わりに専用の `setup-*` コマンドがあります。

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

| <img width="2000" height="0" alt=""> ツール                                                  | コマンド                       | 書き込まれる内容                               |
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
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | 5dive 認証プロファイル                         |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | 何も書き込まず、Cursor の設定手順を表示します  |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | Roo のインポート JSON と autoImport ポインター |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                     |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | Zed settings.json                              |

### ツールがベース URL のみを受け付ける場合

これらのカタログエントリには、ダッシュボードにツールごとのガイドがあります。ツールの OpenAI 互換または Anthropic 互換のベース URL を `http://localhost:20128/v1` に設定し、OmniRoute API キーを使用してください。そのうち 3 つ（Factory Droid、Cursor Agent CLI、Warp AI）は、カスタムベース URL を部分的にしかサポートしていません。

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

### ツールにベース URL の設定がない場合、または検出されるだけの場合

これらのツールはカスタムのベース URL を受け付けません。ZCode はローカルアプリサーバー経由で接続し、Antigravity と Kiro は OmniRoute の MITM ターゲット経由で接続します。また、Hermes にはガイドのみのエントリがあります（ベース URL の設定には Hermes Agent を使用してください）。Amp、Devin CLI、Qoder CLI、Windsurf はマシン上で検出されますが、カタログには含まれていません。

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

### 動作が確認されているもの

deyin.ai と Zoo Code はカタログまたは CLI マニフェストに含まれていません。汎用的な OpenAI 互換クライアントとして設定してください。

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="./public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="./docs/assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>灰色のテキストタイルは、アイコンがこのリポジトリに保存されていないツールを示します。これらはプレースホルダーであり、各プロジェクトのロゴではありません。ツールごとの設定 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode パッケージ: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin)（OpenCode v1、`omniroute setup opencode` によりインストール）および [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2)（OpenCode v2）。旧版の `@omniroute/opencode-provider` は非推奨です。</sub>

<a id="ai-providers"></a>

## 431 のAIプロバイダー、74 か所が無料アクセスあり

それぞれの数字は異なるものをカウントします。どれも他のものに追加されることはありません。

<img src="./docs/diagrams/provider-numbers.svg" width="100%" alt="What each number counts. 431 registered providers. 140+ flagged with a free offer. 74 with free access: 71 with an API key, 2 without a key, 1 through a tool account and 0 through a web chat. 343 catalog rows with free access, 300 distinct free models, 40 recurring or keyless providers, and 33 pools with a published quota. ~11.8B free tokens a month adding up every catalog row, ended offers included; ~134M a month counting each shared quota once."/>

<sub>チャット カタログ: 255 のプロバイダーからの静的モデル リスト、3,335 のprovider/modelペア、1,614 の個別の生モデルIDs。</sub>

### 1 つのエンドポイントを介したすべての主要なラボ—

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
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/meta-color.svg" width="40" alt="Meta Llama"/><br/><sub>Llama</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/groq.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/groq.svg" width="40" alt="Groq"/></picture><br/><sub>Groq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nvidia-color.svg" width="40" alt="NVIDIA"/><br/><sub>NVIDIA</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/minimax-color.svg" width="40" alt="MiniMax"/><br/><sub>MiniMax</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cohere-color.svg" width="40" alt="Cohere"/><br/><sub>Cohere</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>困惑</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>登録プロバイダー 431 件中 18 件が表示されます。これらすべてについては、「[プロバイダー リファレンス」](docs/reference/PROVIDER_REFERENCE.md)を参照してください。</sub>

</div>

### 毎日または毎月無料

これらのプロバイダーは、定期的またはキーレスの無料アクセスを提供します。

<table>
  <tr>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>キロゲートウェイ</b><br/><sub>繰り返し発生する<br/>キロオートフリー、 Tencent Hy3<br/>12 の無料モデル、公開トークンキャップなし</sub></td>
    <td align="center" width="150"><img src="./public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>リクエストあり</b><br/><sub>繰り返し発生する<br/>GPT-OSS 120B、ネモトロン 3 ナノ 30B<br/>約requests/day</sub></td>
    <td align="center" width="150"><img src="./public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>AI GLM</b><br/><sub>繰り返し発生する<br/>GLM-4.7-フラッシュ、 GLM-4.5-フラッシュ<br/>公開されたトークンの上限はありません</sub></td>
    <td align="center" width="150"><img src="./public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>繰り返し発生する<br/>ERNIE 4.0 8K<br/>公開されたトークンの上限はありません</sub></td>
    <td align="center" width="150"><img src="./docs/assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>受粉</b><br/><sub>キーレス<br/>24 モデル、キーなし<br/>匿名アクセスはベストエフォート型です</sub></td>
    <td align="center" width="150"><img src="./public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>CloudflareワーカーAI</b><br/><sub>毎日<br/>9モデル<br/>Neurons/day</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="./public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>繰り返し発生する<br/>ジェマ 4 31B、ネモトロン 3.5 スーパー<br/>約RPM</sub></td>
    <td align="center" width="150"><img src="./public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>毎日<br/><code>:free</code>モデル<br/>1 回限り $10 をチャージすると、上限が 1,000 requests/dayに上昇します</sub></td>
    <td align="center" width="150"><img src="./public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>繰り返し発生する<br/>Gemini 2.5 フラッシュ、 Gemini 3 フラッシュ プレビュー<br/>レート制限あり、公開トークン上限なし</sub></td>
    <td align="center" width="150"><img src="./public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>毎日<br/>GPT-OSS 120B、GPT-OSS 20B<br/>モデルごとの 1 日の上限</sub></td>
    <td align="center" width="150"><img src="./public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>毎月<br/>コマンド 家族<br/>約80万tokens/month</sub></td>
    <td align="center" width="150"><img src="./public/providers/morph.svg" width="42" alt="Morph"/><br/><b>モーフ</b><br/><sub>毎月<br/>morph-v3-large, morph-v3-fast<br/>200 requests/month</sub></td>
  </tr>
</table>

### トライアルおよびサインアップのクレジット

これらのトライアルおよびサインアップ クレジットは、使い果たされるか期限切れになる 1 回限りの特典です。

<table>
  <tr>
    <td align="center" width="150"><img src="./public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7、GPT-OSS 120B<br/>1 回限りの $5 クレジット、30 日間有効。カードが必要です。</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-プレビュー、 Kimi-K3<br/>9 モデルのサインアップ クレジット</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlowによってリストされている $0 モデル<br/>1 ドルのクレジット、本人確認後のモデルは 0 ドル</sub></td>
    <td align="center" width="150"><img src="./public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 プロ、V4 フラッシュ<br/>サインアップ時に 500 万トークン、カードなし</sub></td>
    <td align="center" width="150"><img src="./public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4、 GLM 5.1<br/>$1 スターター クレジット</sub></td>
    <td align="center" width="150"><img src="./public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>双曲線</b><br/><sub>QwQ 32B、 DeepSeek R1<br/>1 ～ 5 ドルのトライアル クレジット</sub></td>
  </tr>
</table>

プロバイダーの制限と資格の変更。クォータに頼る前にプロバイダーを確認してください。完全なカタログ→[プロバイダー リファレンス](docs/reference/PROVIDER_REFERENCE.md)· 制限、プール、および予算の計算→[無料利用枠](docs/reference/FREE_TIERS.md)· ライブ使用状況→ <code>/dashboard/free-tiers</code>

## OmniRouteが実行される場所

> 1 つのサーバー、多数のホーム: グローバル npm インストール、コンテナー、デスクトップ アプリ、 macOSメニュー バー、または Android フォン。その後、クライアントはブラウザ、 VS Code またはOpenCodeからそれに接続します。

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="npm downloads per month"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="Docker pulls of diegosouzapw/omniroute and cheaperinference/omniroute combined"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub release asset downloads"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="OmniCopilot version on Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG downloads"/></a>
</p>

### サーバーを実行する

<table>
  <tr><th align="left">プラットフォーム</th><th align="left">インストール</th><th align="left">注意事項</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows、 macOSおよびLinux。 Node.js <code>&gt;=22.22.2 &lt;23</code>または<code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code>と<code>linux/arm64</code>。以前のイメージと<code>next</code>チャネルは<code>diegosouzapw/omniroute</code>に残ります</td></tr>
  <tr><td align="left" nowrap><b>ポッドマン</b></td><td align="left" nowrap><code>podman compose</code>または Quadlet</td><td align="left">既製ユニット <a href="contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>ヘッドレスサーバー / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">APIのみ、ダッシュボードはオフ。強化された Compose バンドル <a href="contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>デスクトップ アプリ (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">リリースからダウンロード</a></td><td align="left">Windows <code>.exe</code>、 macOS <code>.dmg</code> (Intel および Apple Silicon)、 Linux <code>.AppImage</code>および<code>.deb</code> (x64 および arm64)</td></tr>
  <tr><td align="left" nowrap><b>CLIのシステム トレイ</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS、 WindowsおよびグラフィカルLinux。トレイ メニューはダッシュボードとログを開き、自動起動を切り替え、サーバーを停止します</td></tr>
  <tr><td align="left" nowrap><b>macOSメニュー バー (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">コミュニティアプリ。サーバーを監視し、自動更新します。 Appleシリコン、 macOS 13 +。 <a href="#omniroutetray">詳細は以下</a></td></tr>
  <tr><td align="left" nowrap><b>アンドロイド (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">根が無い。 Node 22.x または 24.x +とネイティブ モジュール用のビルド ツールが必要です。バッテリーの最適化を無効にして動作を継続します</td></tr>
  <tr><td align="left" nowrap><b>ソースから</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">ハックして貢献してください</td></tr>
</table>

> [!NOTE]
> **Node.jsはサポートされているランタイムです。**ベストエフォート互換パスにより、同じサポート保証なしで`bun install -g omniroute` `bun:sqlite`上で起動できます。

### 実行中のサーバーに接続する

<table>
  <tr><th align="left">クライアント</th><th align="left">どうやって</th><th align="left">注意事項</th></tr>
  <tr><td align="left" nowrap><b>ブラウザ / PWA</b></td><td align="left" nowrap>ダッシュボード→ 「ホーム画面に追加」/「アプリをインストール」を開く</td><td align="left">Android、 iOS 、デスクトップChrome/Edge.全画面で実行し、静的アセットをキャッシュします。サーバーはルーティングのために到達可能な状態を維持する必要があります</td></tr>
  <tr><td align="left" nowrap><b>VSコードCopilotチャット</b></td><td align="left" nowrap>をインストールします <b>OmniCopilot</b> 拡大</td><td align="left">ネイティブCopilotチャット ピッカーのOmniRouteモデル。 <a href="#omnicopilot">詳細は以下</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code>または<code>@omniroute/opencode-provider</code></td><td align="left">ゲートウェイのOpenCodeプロバイダー構成を書き込みます</td></tr>
</table>

### 配布スナップショット

2026 年 12 月 6 日に収集されました。

| 測定                                          |   カウント | 範囲                                                                                                       |
| --------------------------------------------- | ---------: | ---------------------------------------------------------------------------------------------------------- |
| npm ダウンロード、過去 30 日間                |   300,000+ | `omniroute`、収集日の 30 日前                                                                              |
| Dockerプル、両方のイメージ                    | 2,320,000+ | `diegosouzapw/omniroute`および`cheaperinference/omniroute`、2026 年 2 月以降                               |
| すべてのGitHubリリース アセットのダウンロード |   677,000+ | インストーラーと更新マニフェスト、ソース アーカイブ、 SBOMs 、およびオプションのパック                     |
| 最初の公開以降の npm ダウンロード数           | 1,450,000+ | `omniroute`、2026年2月14日～11月15日                                                                       |
| Dockerプル、歴史的イメージ                    |  2,167,893 | `diegosouzapw/omniroute`、2026 年 2 月 – 11 月 29 日                                                       |
| Dockerプル、組織イメージ                      |      7,906 | `cheaperinference/omniroute`、公式イメージ、2026 年 11 月 16 日から 29 日まで                              |
| デスクトップインストーラーのダウンロード      |   201,000+ | `.exe`、 `.dmg`、 `.AppImage`または`.deb`で終わるリリース アセット、283 リリース (2026 年 11 月 16 日現在) |
| OmniCopilot、 VSコード マーケットプレイス     |    54,400+ | マーケットプレイスの`install`統計、2026 年 12 月 2 日時点                                                  |
| OmniCopilot、オープンVSX                      |    23,800+ | VSX `downloadCount`をオープン (2026 年 12 月 2 日現在)                                                     |
| OmniRouteTray DMGダウンロード                 |     1,600+ | 2026 年 11 月 16 日時点のすべての`zoispag/omniroute-tray`リリース                                          |

<sub>コレクターは最初の 3 行を毎日更新し、残りの各行はスコープ セルに日付が付けられた手動調査です。ダウンロード、インストール、プルは一意のユーザーではなく、各行は独自のスコープを保持するため、行は合計されません。ソース: npm ダウンロードAPI、 DockerハブAPI、 GitHubリリースAPI、 Visual Studio Marketplace ギャラリーAPI、 Open VSX API。上記のバッジはライブで更新されます。</sub>

<sub>ガイド: [Docker](docs/guides/DOCKER_GUIDE.md) ·[ヘッドレス モード](docs/guides/HEADLESS.md)·[デスクトップ](docs/guides/ELECTRON_GUIDE.md)· [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) ·[メニューバー トレイ](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

### OmniCopilot: VSコードのネイティブCopilotチャット内のOmniRoute

> 新しいサイドバーや新しいチャットUIありません。 OmniRouteが提供するすべてのチャット モデルは、**すでに使用しているCopilotチャット モデル ピッカー**、およびCopilotのエージェント モード、ツール呼び出し、 MCPサーバー、およびカスタム命令は、選択したモデルで動作し続けます。

インストール**OmniCopilot** 、 OmniRouteサーバーを起動し (拡張子のデフォルトは`http://localhost:20128`)、 Copilot Chat → model picker →を開きます。**モデルを管理…** →**OmniRoute**必要なモデルにチェックを入れます。エディターでは、**拡張機能**見る、検索する**「OmniRoute」**そしてクリックしてください**インストール**。

<table>
  <tr><th align="left">店</th><th align="left">インストール</th><th align="left">編集者</th><th align="right">スナップショット、2026 年 12 月 2 日</th></tr>
  <tr><td align="left" nowrap><b>VSコード マーケットプレイス</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VSコードの安定版と Insider</td><td align="right">54,400 +インストール</td></tr>
  <tr><td align="left" nowrap><b>VSXレジストリを開く</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor、 Windsurf、 VSCodium、 Theia 、コードサーバー、 Gitpod 、 Antigravity、 Kiro</td><td align="right">23,800 +ダウンロード</td></tr>
</table>

<sub>両ストアでの現在のリリース: <b>1.5.3</b> (2026 年 11 月 29 日に公開)。 Marketplace のインストールと Open VSXダウンロードは異なる指標であるため、一緒に加算されません。モデルを表示するには、フォークでVSコードのチャット プロバイダーAPIを実装する必要があります。</sub>

<table>
  <tr><th align="left">能力</th><th align="left">得られるもの</th></tr>
  <tr><td align="left" nowrap><b>エージェントモードとツール呼び出し</b></td><td align="left">VSコードのネイティブ言語モデル プロバイダーAPI上で実行されるため、 Copilotのエージェント モード、ツール、 MCPサーバー、および命令は変更されずに動作します。 64 文字を超えるMCPツール名は回線上で短縮され、復元されます。</td></tr>
  <tr><td align="left" nowrap><b>ビジョン</b></td><td align="left">OmniRouteカタログでビジョン対応としてフラグが付けられたモデルは、チャットで画像の添付ファイルを受け入れます</td></tr>
  <tr><td align="left" nowrap><b>ストリーミング推論</b></td><td align="left">思考モデルは、ストリーム中の答えの上に推論を表示します。 VSコード 1.120 +では、 <b>考える努力</b> メニューは<code>reasoning_effort</code>を送信します</td></tr>
  <tr><td align="left" nowrap><b>ピッカーの価格とコンボ</b></td><td align="left">各モデルには、その価格とコンテキスト ウィンドウが表示されます。 OmniRouteコンボが戦略と手順とともにモデルとして表示されます。</td></tr>
  <tr><td align="left" nowrap><b>接続と使用方法</b></td><td align="left">ステータス バーのドット、1 日あたりの制限パーセンテージ、およびキーの使用量とプロバイダー クォータを示すアクティビティ バー パネル (v3.8.50 以降のOmniRouteサーバーが必要)</td></tr>
  <tr><td align="left" nowrap><b>鍵は安全に保管</b></td><td align="left">VSコードSecretStorage (OSキーチェーン) のAPIキー。保存先のサーバーに関連付けられています。ワークスペースごとのオプションのキー</td></tr>
  <tr><td align="left" nowrap><b>コーディングCLIs</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> 、 Codex CLI、 Claude Code、 Cline、 Continue、 Cursor、 Aider、 OpenCodeなどのOmniRouteプロファイルを書き込みます</td></tr>
  <tr><td align="left" nowrap><b>タブ内のダッシュボード</b></td><td align="left">サーバーが<code>DASHBOARD_ALLOW_EMBED=vscode</code>で構築されている場合、エディター タブでOmniRouteダッシュボードを開きます。それ以外の場合はブラウザにフォールバックします</td></tr>
  <tr><td align="left" nowrap><b>42の言語</b></td><td align="left">拡張子UI VSコードの表示言語に従います。</td></tr>
</table>

> [!NOTE]
> **要件。** OmniCopilotニーズ**VSコード 1.104 +** 。から**VSコード 1.122** 、プロバイダー モデルは、 GitHubサインインまたはCopilotプランなしで動作します。古いバージョンでは、サインインしたCopilotプランも必要です。インライン補完と埋め込みベースの機能はプロバイダーAPIの外部にあり、引き続きGitHub Copilot必要です。 Copilot Business/Enterpriseでは、管理者はサードパーティのモデルプロバイダーを無効にすることができます。アップストリームの使用量は、各プロバイダーの独自の価格設定と割り当てに従います。

<sub>ソース、問題、リリース: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT)。セットアップ、ピッカー数、ダッシュボード タブ、およびトラブルシューティング: [VSコードCopilotチャット ガイド](docs/guides/VSCODE-COPILOT.md)。</sub>

<br/>

<a id="omniroutetray"></a>

### OmniRouteTray: macOSメニューバーのOmniRoute

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)**メニュー バーから`omniroute serve`を実行し続けます。ターミナルを開いたままにすることなく、サーバーを起動し、再起動後も存続させ、所定の位置に更新します。 [Tauri v2](https://v2.tauri.app/)で構築されており、独自の署名付き Node 24 ランタイムとアプリ所有のOmniRouteインストールが同梱されており、既存の`~/.omniroute/`構成とデータベースを共有します。

<table>
  <tr><th align="left">特徴</th><th align="left">何をするのか</th></tr>
  <tr><td align="left" nowrap><b>サーバーの監視</b></td><td align="left"><code>omniroute serve</code>を生成するか、すでに実行されているインスタンスを採用します。ワンクリックで再起動</td></tr>
  <tr><td align="left" nowrap><b>ゲートウェイの健全性</b></td><td align="left">アクティブなプロバイダー、p95 レイテンシ、プロンプト キャッシュ レート、オープン サーキット ブレーカーが 1 つのステータス行に表示されます。</td></tr>
  <tr><td align="left" nowrap><b>割り当て</b></td><td align="left">プロバイダー クォータ バーとClaude session/weekly制限 (残り % または使用済み % として表示されるリセット カウントダウン付き)。不要なアカウントを非表示にする</td></tr>
  <tr><td align="left" nowrap><b>コストとトレンド</b></td><td align="left">今日、昨日、1D、7D、または 30D の支出 (ドルまたはトークン)、および 30 日間の使用量スパークライン</td></tr>
  <tr><td align="left" nowrap><b>自動更新</b></td><td align="left">新しいOmniRouteリリースを適切な場所にインストールします: 段階的インストール、アトミック スワップ、失敗時のロールバック。新しいトレイのリリースにもフラグを立てる</td></tr>
  <tr><td align="left" nowrap><b>ドクター、ログ、ダッシュボード</b></td><td align="left">ポートリンクからのワンクリック診断、サーバーログ、ダッシュボード</td></tr>
  <tr><td align="left" nowrap><b>トレイのみ、ログイン時に開始</b></td><td align="left">ドックアイコンはありません。アクティブなスペースに従い、全画面アプリが含まれます。ログイン時にオプションで起動</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon、 macOS 13 Ventura以降。最新リリース <b>v0.1.22</b>; <b>1,600 + DMGダウンロード</b> 2026 年 11 月 16 日の時点で、すべてのリリースに適用されます。ダウンロードをご希望ですか? <code>.dmg</code>を入手する <a href="https://github.com/zoispag/omniroute-tray/releases">リリース</a>;ビルドはアドホック署名されているため、 <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> 1 回実行します (Homebrew がこれを実行します)。<br/>によるコミュニティプロジェクト <a href="https://github.com/zoispag">@zoispag</a> (MIT)、正式なOmniRouteリリースではありません。</sub>

<br/>

## プライベート＆ローカルファースト

<img src="./docs/diagrams/privacy-local.svg" width="100%" alt="プライベートかつローカルファースト — OmniRoute のゲートウェイとコントロールプレーンはお使いのマシン上で動作します。プロンプトは各リクエストで選択されたアップストリームプロバイダーに送信されます。OmniRoute がホスト型のプロンプト処理経路を追加することはなく、テレメトリはデフォルトで無効です。認証情報は AES-256-GCM で保存時に暗号化されます。制御機能には、API キーのスコープ設定、IP フィルタリング、レート制限、プロンプトインジェクション対策、アップストリームヘッダーの除去、オプトインの PII リダクション、サニタイズ済みエラー、ローカル SQLite 監査証跡が含まれます。OmniRoute は MIT ライセンスで提供され、セルフホストできます。"/>

<sub>📖 [認可](docs/architecture/AUTHZ_GUIDE.md) · [ガードレール](docs/security/GUARDRAILS.md) · [コンプライアンス](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

## 完全な CLI、MCP、A2A

> OmniRoute には、**トップレベルのコマンドとコマンドグループが 91 個（サブコマンドを含めると 754 個）**あるコマンドラインクライアント、**110 個のツールと 33 個のスコープを備えた MCP サーバー**、および **6 個のスキルを備えた A2A エージェント**が付属しています。スクリプト、ターミナル、AI エージェントはすべて同じゲートウェイを操作できます。

### `start` だけではない、本格的な CLI

```bash
omniroute                 # ゲートウェイとダッシュボードを起動（ポート 20128）
omniroute setup           # 初回実行時のガイド付きウィザード
omniroute repl            # ターミナルでの対話型チャット（/model /combo /skill /memory）
omniroute chat "hello"    # 1 回限りのプロンプト。--file または --stdin も読み取り可能
omniroute doctor          # 設定、データベース、ポート、Node ランタイム、ネイティブ依存関係を確認
```

グローバルな `--output table|json|jsonl|csv` フラグにより、同じコマンドをスクリプトや CI から利用できます。

### リモートモード：ノート PC 上の CLI からサーバー上の OmniRoute を操作

リモートサーバーに一度ログインします。CLI はそれを**コンテキスト**として保存し、その後のコマンドは切り替えるまでそのサーバーに対して実行されます。

```bash
omniroute connect omniroute.example.com          # パスワードを尋ね、スコープを限定したトークンをコンテキストとして保存
omniroute models                                 # リモートサーバーに対して実行
omniroute configure codex                        # リモートモデルを選択し、ローカルの Codex プロファイルを書き込む
omniroute tokens create --name ci --scope read   # 別のマシン用に、より限定されたトークンを発行
omniroute contexts use default                   # ローカルサーバーに戻す
```

| トークンのスコープ | <img width="2000" height="0" alt=""> 許可される操作              |
| ------------------ | ---------------------------------------------------------------- |
| `read`             | 一覧表示と確認：モデル、ステータス、ログ、使用状況               |
| `write`            | `read` に加えて設定と適用：クライアントセットアップ、キー、設定  |
| `admin`            | `write` に加えて管理：トークン、プロバイダー、サービス、ポリシー |

ホスト名だけを指定すると `http://` とポート 20128 が使用されます。サーバーが TLS の背後にある場合は、完全な `https://` URL を渡してください。プロセスを生成できるルートは、トークンに関係なくループバック専用です。
<sub>[リモートモードガイド](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="./docs/diagrams/cli-terminal.svg" width="50%" alt="サンプルデータを使って omniroute providers list、omniroute combo list、omniroute health を実行する OmniRoute CLI のアニメーションターミナルデモ。providers、oauth、keys、combo、nodes、models、cache、compression、cost、usage、quota、health、resilience、telemetry、logs、audit、mcp、a2a、cloud、memory、skills、eval、doctor、repl、tunnel、backup、sync、webhooks、policy、pricing、translator、simulate など、91 個のトップレベルコマンドとグループが流れるティッカーとともに表示されます。"/>

</div>

### エージェントを接続する

エージェントや独自のコードから、以下のいずれかのインターフェースを通じて、ルーティング、プロバイダー、コンボ、キャッシュ、圧縮、メモリを操作できます。HTTP パスはゲートウェイによって提供され、デフォルトでは `http://localhost:20128` で利用できます。

| インターフェース           | エンドポイントまたはコマンド | 用途                                                                                         |
| -------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------- |
| stdio 経由の MCP           | `omniroute --mcp`            | Claude Desktop、Cursor、その他のローカル MCP クライアント                                    |
| Streamable HTTP 経由の MCP | `/api/mcp/stream`            | リモート MCP クライアント：110 個のツール、33 個のスコープ、すべての呼び出しを監査ログに記録 |
| SSE 経由の MCP             | `/api/mcp/sse`               | SSE トランスポートを引き続き使用するクライアント                                             |
| A2A ディスカバリー         | `/.well-known/agent.json`    | エージェントカード：OmniRoute で可能なことを他のエージェントに伝える                         |
| A2A 実行                   | `POST /a2a`                  | 6 個のスキルにまたがる JSON-RPC 2.0 タスク。同期または SSE 経由のストリーミングに対応        |
| REST API                   | `/v1/*`                      | OpenAI 互換のチャット、Responses、埋め込み、画像、音声、OCR                                  |
| Webhook                    | `/api/webhooks`              | Slack、Discord、Telegram、または HMAC 署名付きの任意の URL へのイベント                      |
| リモート CLI               | `omniroute connect <host>`   | スコープ付きアクセストークンでリモートインスタンスを操作                                     |

6 つの A2A スキルは、`smart-routing`、`quota-management`、`provider-discovery`、`cost-analysis`、`health-report`、`list-capabilities` です。

**接続する前に：**

- **HTTP 経由の MCP はデフォルトで無効です。** `omniroute mcp enable --transport streamable-http` を実行するか、ダッシュボードの Endpoints ページから有効にしてください。一度にアクティブにできる HTTP トランスポートは 1 つだけです。`streamable-http` は `/api/mcp/stream` を提供し、`sse` は `/api/mcp/sse` を提供します。
- **A2A はデフォルトで無効です。** ダッシュボードの Endpoints ページで有効にしてください。その後、`POST /a2a` は `/v1` と同じ API キールールに従います。
- **リモート MCP には適切なキーが必要です。** `/api/mcp/*` はデフォルトではループバックからのリクエストにのみ応答します。別のホストから利用する場合は、`manage` または `admin`（すべてのツール）を持つキー、または `mcp:connect` と必要なツールのスコープを持つキーを送信してください。`manage`/`admin` を持たないキーでは、ツールのスコープが常に適用されます。

```bash
# Claude Code に MCP 経由で OmniRoute ツールセットを提供します:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP サーバー](docs/frameworks/MCP-SERVER.md) · [A2A サーバー](docs/frameworks/A2A-SERVER.md) · [エージェントプロトコル](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Webhooks](docs/frameworks/WEBHOOKS.md) · [ルートガード層](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

## トークンを 15～95% 削減 — 自動的に

### 仕組み — パイプライン、アーキテクチャ、削減量の計算

<img src="./docs/diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute の圧縮パイプライン: 10,000 トークンのクライアントリクエストが、Session-Dedup、CCR、Lite、RTK、Responses Tool Output、Headroom、Relevance、Caveman、Aggressive、LLMLingua-2、Ultra、OmniGlyph の 13 個の組み合わせ可能なエンジンを通過し、記載された積み重ね例では約 1,080 トークンでプロバイダーに到達できます。構造化コンテンツは保持ガードとステップごとの忠実度ゲートによって保護されます。明示的に損失あり、または実験的なモードでは、対象となるコンテンツが変換される場合があります。"/>

デフォルトの積み重ねコンボは `RTK → Caveman` を実行します。両方が同じツール／コンテキストペイロードに作用すると、削減量は累積します。

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

コードブロック、URL、JSON、構造化データは、保持エンジンによって**常に保護**されます。

> **少ないトークンで事足りるのに、なぜ多くのトークンを使うのでしょうか？** すべてのリクエストは、クライアントを変更することなく、OmniRoute の圧縮パイプラインを**透過的に**通過します。現在は、順番に実行され、ルーティングコンボごとに組み合わせを変更できる**13 個の組み合わせ可能なエンジンのスタック**になっています。[RTK](https://github.com/rtk-ai/rtk)、[Caveman](https://github.com/JuliusBrussee/caveman)（⭐ 90K+）、[LLMLingua-2](https://github.com/microsoft/LLMLingua)、[Troglodita](https://github.com/leninejunior/troglodita)（PT-BR）のアイデアを基盤としています。

<a id="engine-stack"></a>

### 13 エンジンのスタック

エンジンはパイプラインの順序で実行され、それぞれをコンボごとに個別に有効化・無効化および設定できます。

<table>
  <tr><th align="center">#</th><th align="left">エンジン</th><th align="left">動作</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">ターン間で繰り返されるコンテンツを削除（コンテンツアドレス方式、ターン間対応）</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">大きなブロックを取得マーカーの背後にアーカイブし、必要に応じて取得</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">空白文字 + 画像 URL のトリミング（レイテンシーの軽いベースライン）</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">スマートなツール結果のフィルタリング、重複排除、切り詰め（コマンド対応）</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">シェル／パッチ／検索／ビルド出力向けの、ロスレス優先の JSON + 制限付き診断圧縮（Responses API）</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">ベンダー提供の <b>GCF</b> コーデックによる、JSON 配列のロスレスな表形式コンパクション（約 30%）</td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">直近のユーザークエリに基づく抽出的な文のスコアリング</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">ルールベースの文章圧縮（出力で約 65～75%）</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">古いターンの要約 + 段階的な経年処理</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">MobileBERT ONNX による ML セマンティックプルーニング — コードセーフ、非同期</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">オプションの小型モデル（SLM）層を備えた、ヒューリスティックなトークンプルーニング</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">直接 Anthropic ワイヤー上で測定された Claude Fable 5 向けの実験的なコンテキストの画像エンコード。GPT 5.6 transformers は、プロバイダーの受領証が得られるまでフェイルクローズドのままです。4 つの圧縮プロファイル（aggressive がデフォルト、balanced、coding-safe、passthrough）（最も積極的、オプトイン）</td></tr>
</table>

コードブロック、URL、構造化データは**常に**バイト単位で完全に保持されます。**ワンクリックプリセット**によってエンジンを組み合わせられます。

<table>
  <tr><th align="left">モード</th><th align="left">削減量</th><th align="left"><img width="2000" height="0" alt=""> 最適な用途</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>約 15%</td><td align="left">常時有効にできる安全なデフォルト</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>約 30%</td><td align="left">日常的なコーディング</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>約 50%</td><td align="left">ツールを多用する長時間のセッション</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>約 75%</td><td align="left">最大限の削減</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60～90%</td><td align="left">シェル／テスト／ビルド／git の出力</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78～95%</b></td><td align="left">混在するプロンプト + ツールログ</td></tr>
</table>

**実例 — Standard モード:**

> **圧縮前（69 トークン）:** _"React コンポーネントが再レンダリングされる理由は、各レンダリングサイクルで新しいオブジェクト参照を作成しているためと考えられます。インラインオブジェクトを props として渡すと、React の浅い比較では毎回異なるオブジェクトとして認識されるため、再レンダリングが発生します。オブジェクトをメモ化するために useMemo を使用することをおすすめします。"_
>
> **圧縮後（19 トークン）:** _"各レンダリングで新しいオブジェクト参照。インラインオブジェクトの props = 新しい参照 = 再レンダリング。useMemo でラップ。"_
>
> **同じ回答。トークンを 72% 削減。精度の低下ゼロ。** ✅

**PT-BR の例 — [Troglodita](https://github.com/leninejunior/troglodita) モード:**

> **以前（42トークン）：** _「問題は、レンダリングのサイクルごとに新しいオブジェクト参照が作成されるため、コンポーネントが再レンダリングされていることです。`useMemo` の使用をお勧めします。」_
>
> **現在（12トークン）：** _「再レンダリング：各サイクルで新しい参照（インラインオブジェクトを再作成）。`useMemo` を使用。」_
>
> **同じ回答。約70%少ないトークン数。技術的な正確性はそのまま。** ✅

<br/>

### エンジンを超えて — 出力スタイル、適応型ダイヤル、リクエスト単位の制御

返信の形式を整え、モデルのコンテキストウィンドウを目標にし、リクエストごとに圧縮プランを選択できます。

#### 出力スタイル

| スタイル                                   | <img width="2000" height="0" alt=""> 内容                            |
| ------------------------------------------ | -------------------------------------------------------------------- |
| 簡潔な文章                                 | 技術的な詳細を維持しながら、冗長な表現や婉曲表現を削減します。       |
| コードを減らす                             | 動作する最小限の変更を求め、既存のコードを再利用します。             |
| ポニーテール（面倒くさがりなシニア開発者） | 再利用または削除できるものを確認し、根本原因の修正を求めます。       |
| ADHD（アクション優先）                     | アクションから始め、手順に番号を付け、具体的な次の一歩で終わります。 |
| 簡潔なCJK（文言）                          | 簡潔な文言を使用します。`zh` で利用可能です。                        |

各スタイルには `lite`、`full`、`ultra` の強度があります。出力スタイルレジストリにエントリを追加してスタイルを追加できます。

#### 適応型コンテキスト予算

| 設定     | オプション                                                                                                                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ポリシー | `reserve-output`（デフォルト）は返信と安全マージンのための領域を確保します。`percentage` はコンテキストウィンドウの割合を使用します。`absolute` は固定トークン目標を設定します。                         |
| モード   | `floor` は、コンテキストウィンドウに収まるよう選択したプランを段階的に引き上げます。`replace-autotrigger` は自動的な引き上げに予算を使用します。`off` はトークンしきい値による自動トリガーを維持します。 |

#### 圧縮の決定箇所

| 順序 | <img width="2000" height="0" alt=""> ソース                    |
| ---- | -------------------------------------------------------------- |
| 1    | 認識された `x-omniroute-compression` リクエストヘッダー        |
| 2    | ルーティングコンボのオーバーライド                             |
| 3    | 有効な名前付きプロファイル                                     |
| 4    | 適応型コンテキスト予算またはトークンしきい値による自動トリガー |
| 5    | 圧縮パネルのデフォルト                                         |
| 6    | プランが適用されない場合はオフ                                 |

グローバル圧縮スイッチはこの表より優先されます。`X-OmniRoute-Compression` レスポンスヘッダーは `<mode>; source=<source>` を報告します。

[圧縮ガイド](docs/compression/COMPRESSION_GUIDE.md) · [RTK圧縮](docs/compression/RTK_COMPRESSION.md) · [圧縮エンジン](docs/compression/COMPRESSION_ENGINES.md)

オプトインの評価ハーネス（`npm run eval:compression`）は、固定コーパス上でレスポンスの忠実度とトークン削減量を比較します。

<br/>

<a id="quick-start"></a>

# クイックスタート

<img src="./docs/diagrams/quick-start-steps.svg" width="100%" alt="6つの手順でOmniRouteをクイックスタートします。node --version で、22.xのNode.js 22.22.2以降、または24.x、25.x、26.xを確認します。npm install -g omnirouteを実行し、続いてomnirouteを実行します。http://localhost:20128でダッシュボードを開き、パスワードを設定してプロバイダーに接続します。API KeysでOmniRouteキーを作成し、表示されたら保存します。model autoで/v1/chat/completionsにPOSTを送信します。GET /v1/modelsで、そのキーが到達できる対象を一覧表示します。omniroute configure codexまたはomniroute run claude --model autoを実行して、コーディングツールを接続します。">

<sub><a href="package.json">package.json</a>の<code>engines.node</code>に記載されたNode.jsの範囲。ダッシュボードのパスワードがない場合、セットアップ中にプロバイダーを追加できません。ツールを手動でセットアップする場合：<a href="docs/guides/CLI-INTEGRATIONS.md">CLI連携</a>。</sub>

**最初のリクエスト**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**キーが到達できるモデルを確認する**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**ツールの手動設定**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **プロバイダーの選択。** 現在の利用規約とクォータがユースケースに適合するものを選択してください。無料プランでは、登録、承認、または支払い方法の登録が必要になる場合があります。[無料プランガイド](docs/getting-started/FREE-TIERS-GUIDE.md)を確認してください。キーなしでの利用可能性は保証されず、`tos: avoid` とマークされたプロバイダーはデフォルトで `auto` から除外されます。

> [!TIP]
> **インストール時の警告。** `npm warn ERESOLVE` とピア依存関係の警告は[無害です](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated)。
>
> **ライフサイクルフックをブロックしてインストールする。**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> npm のコンシューマーツリーは、SQLite の prebuild、プラットフォーム固有の wreq バインディング、
> およびオプションの ONNX CPU ランタイムを提供します。CLI の認証情報をすでに
> システムキーチェーンに保存している場合は、`omniroute runtime repair --keytar` を実行して、そのバインディングを明示的に準備してください。[npm インストールのトラブルシューティング](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install)を参照してください。
>
> **Gemini Web およびその他の Web Cookie プロバイダー。** npm パッケージには Playwright が含まれていますが、Chromium バイナリは含まれていません。初回の Web プロバイダーへのリクエストを行う前に、[Playwright Chromium のセットアップ](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium)に関する注意事項を確認してください。

<table>
  <tr>
    <td valign="top" width="50%">
      <b>その他のインストール方法</b><br/>
      Docker、ソース、pnpm、Arch Linux、デスクトップアプリ。<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">セットアップガイド → インストール方法</a> · <a href="docs/guides/DOCKER_GUIDE.md">Docker ガイド</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>何かが動作しませんか？</b><br/>
      <code>omniroute doctor</code> はデータベースとサーバーのヘルスエンドポイントをチェックします。<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">トラブルシューティング</a></sub>
    </td>
  </tr>
</table>

**カスタムヘッダーを送信できないクライアント**

OmniRoute は、トークン化された互換エイリアスも提供します。

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

これらは `Authorization: Bearer ...` を付加できないクライアントに対してのみ使用してください。ヘッダー認証が引き続き推奨される方式です。

<br/>

<br/>

## その他のインストール方法 — Docker、ソース、pnpm、Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` は、**公開済み**の安定版 SemVer のうち最も高いバージョンに追従します。git の `main` は追跡しません。GitOps では `:X.Y.Z` を固定してください。[Docker リリースチャンネル](docs/guides/DOCKER_GUIDE.md#release-channels)を参照してください。イメージは **`OMNIROUTE_MEMORY_MB=1024`** に固定されています。これはダッシュボードと軽いチャットには十分です。**コーディングエージェント**（Claude Code、Codex、Grok などからの `POST /v1/responses`）では、より大きな V8 ヒープが必要です。2 つの長いコンテキストが重なって実行されると、約 12 GiB でプロセスが `FATAL ERROR` になるためです。ネイティブバッファーは V8 の外部に配置されるため、コンテナーのサイズはヒープより大きくしてください。

| <img width="2000" height="0" alt=""> ワークロード | ヒープ（`-e OMNIROUTE_MEMORY_MB`） | コンテナー（`--memory`） |
| ------------------------------------------------- | ---------------------------------- | ------------------------ |
| ダッシュボード / 軽いチャット                     | `1024`（イメージのデフォルト）     | ≥2g                      |
| 1 つのコーディングエージェント                    | `8192`                             | ≥10g                     |
| 2 つの同時実行する長い `/v1/responses`            | `10240`–`12288`                    | ≥12–16g                  |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

完全な表については、[Docker ガイド — 実行時 RAM](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents)を参照してください。

> **プレリリース Docker チャンネル:** `diegosouzapw/omniroute:next` と
> `diegosouzapw/omniroute:next-web` は、現在のデフォルトである `release/v*`
> ブランチに追従します。これらの可変タグは未リリースの修正をテストする場合にのみ使用するもので、
> **本番環境ではサポートされません**。[Docker リリースチャンネル](docs/guides/DOCKER_GUIDE.md#release-channels)を参照してください。

**🥟 Bun**

標準の `bun install` とグローバルインストール（`bun install -g omniroute`）は、Bun ランタイムの検出を通じてサポートされています。

- **組み込みの `bun:sqlite`**: OmniRoute は Bun 上で実行されている場合、Bun に組み込まれた `bun:sqlite` ドライバーを使用し、Node.js では `better-sqlite3` に、その他の場合は `sql.js` にフォールバックします。
- **開発時の Webpack バンドラーの自動選択**: 開発（`bun run dev`）では Bun を自動的に検出し、ネイティブ V8 バインディングの非互換性を防ぐため、Turbopack を無効にして Webpack を使用します。本番ビルド（`bun run build`）では、Node と同様に `OMNIROUTE_USE_TURBOPACK` に正確に従います。デフォルトでは Turbopack が使用され、Webpack でビルドするには `OMNIROUTE_USE_TURBOPACK=0` を指定します（`Dockerfile.bun` では `--build-arg` として公開されています）。
- **専用の Bun Dockerfile**: ネイティブ Bun 本番デプロイ用のマルチステージ `Dockerfile.bun`（`docker build -f Dockerfile.bun -t omniroute:bun .`）。

```bash
# Bun でインストールして実行
bun install
bun run dev
```

**🛠️ ソースから**

```bash
cp .env.example .env && npm install
PORT=20128 npm run dev
```

**📦 pnpm**

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core && omniroute
```

**🐧 Arch Linux（AUR）**

```bash
yay -S omniroute-bin && systemctl --user enable --now omniroute.service
```

**🔧 Nix（Flake）**

```bash
# Nix flakes を使用
nix develop
npm run dev

# または devbox を使用
devbox run npm run dev
```

📖 [Docker ガイド](docs/guides/DOCKER_GUIDE.md) — Compose プロファイル、Caddy HTTPS、Cloudflare トンネル。

**🦭 Podman**

```bash
# 1. バインドマウントするデータディレクトリを準備
mkdir -p data

# 2. Linux + ローカルの rootless Podman のみ（リモート Podman Machine クライアントでは実行しないでください）:
podman unshare chown 1000:1000 ./data

# 3. ランタイムヒントを設定し、ローカルの Compose イメージをビルドして起動
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

macOS または Windows では、Podman はリモートの Podman Machine を使用します。そのため
`podman unshare` をスキップし、[トポロジー別のデータディレクトリに関するガイダンス](contrib/podman/README.md#data-directory-permissions-by-topology)に従ってください。

📖 [Podman ガイド](contrib/podman/README.md) — Compose ビルド、Podman Machine、
Linux/systemd Quadlet のセットアップ。

**ローカル開発**

ソースのチェックアウトで `npm ci` を実行し、その後 `npm run setup:dev` を実行してください。セットアップコマンドは、レビュー済みの開発ツールを準備し、ネイティブ依存関係を確認し、`.env` を作成または更新して、Husky フックをインストールします。`npm run dev` でアプリを起動します。

ダッシュボードを使用しないヘッドレスランタイムには、上記の Docker `base` プロファイルまたは
[Termux ガイド](docs/guides/TERMUX_GUIDE.md)を使用してください。CLI と Web ダッシュボードは 1 つのポート上で同じプロセスから提供されるため、現在、CLI 専用の個別パッケージはありません。

<br/>

# OmniRoute の実際の動作

## ビデオガイド

コミュニティの作成者は、 OmniRouteに関する何千ものビデオを公開しています。必要なものに一致するリストを使用してください。

### 誰かがセットアップする様子を見たい場合は

最近のウォークスルー。各リンクは、2026 年 11 月 16 日にYouTubeのoEmbedエンドポイントに対してチェックされました。

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>レミギウシュ・ザレウスキー · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>アビ · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>モスタファ・ジョー · 2026-11-05</sub></td>
  </tr>
</table>

| クリエイター                                                              | 対象となる内容                                                            | 発行済み   | スナップショット時のビュー |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------- | -------------------------: |
| [レミギウシュ・ザレウスキー](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claudeコード用の無料のLLM APIsを使用してOmniRouteインストールして構成する | 2026-11-04 |                     55,951 |
| [アビ](https://www.youtube.com/watch?v=Ib-boTvKCIY)                       | Claude、 GPT 、 GeminiをOmniRouteに接続します                             | 2026-10-23 |                      1,873 |
| [モスタファ・ジョー](https://www.youtube.com/watch?v=z5VAMUixQBc)         | OmniRouteを介して Herme エージェントを実行する (アラビア語)               | 2026-11-05 |                     12,711 |

### 最も視聴されている動画が必要な場合

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="Instagram — nick_saraev" width="160"/></a><br/><sub>#1 · ニック・サラエフ</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="Instagram — nnapier7" width="160"/></a><br/><sub>#2 · ナピア7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="YouTube — Amidia AI & Tech" width="160"/></a><br/><sub>#3・アミディアAI &テック</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="YouTube — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · ウマイル・アラム・チョードリー</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="Instagram — theopenstack" width="160"/></a><br/><sub>#5 · theopenstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="TikTok — migue.baena" width="160"/></a><br/><sub>#6・migue.baena</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · マイルリーブサイ</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8・ニコテテック</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · ヴァイバブ・シシンティ</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · ニック・オートメイツ</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt="">クリエイター                                    | プラットフォーム | 発行済み   | 既知のビュー |
| --: | ----------------------------------------------------------------------------------- | ---------------- | ---------- | -----------: |
|   1 | [ニック・サラエフ](https://www.instagram.com/reel/Da8ZthUPK98/)                     | インスタグラム   | 2026-07-18 |    3,042,474 |
|   2 | [ナピア7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                              | インスタグラム   | 2026-08-05 |    1,454,535 |
|   3 | [アミディアAI & テック](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                | YouTube          | 2026-08-21 |    1,073,166 |
|   4 | [ウメール・アラム・チョードリー](https://www.youtube.com/watch?v=l3WLKr56gQQ)       | YouTube          | 2026-07-26 |      785,126 |
|   5 | [オープンスタック](https://www.instagram.com/reel/DaSs65mMrHk/)                     | インスタグラム   | 2026-07-02 |      692,419 |
|   6 | [ミゲ・バエナ](https://www.tiktok.com/@migue.baena/video/7670919268216622358)       | TikTok           | 2026-08-06 |      685,788 |
|   7 | [マイルリーブサイ](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok           | 2026-07-29 |      620,400 |
|   8 | [ニコテテック](https://www.tiktok.com/@nikothetech/video/7671890769665477918)       | TikTok           | 2026-08-09 |      610,803 |
|   9 | [ヴァイバブ・シシンティ](https://www.youtube.com/watch?v=QucgvbO5gsM)               | YouTube          | 2026-07-22 |      547,609 |
|  10 | [ニック・オートメーツ](https://www.youtube.com/shorts/fZIBK_4fKq8)                  | YouTubeショーツ  | 2026-07-18 |      426,596 |

クリエイターのタイトルとキャプションは独自のものです。 OmniRoute保証以上のものを約束するものもあります。プロバイダーの割り当てと条件によって、実際に何が得られるかが決まります。

### 数字が欲しいなら

| <img width="2000" height="0" alt="">プラットフォーム |      動画 |   既知のビュー |
| ---------------------------------------------------- | --------: | -------------: |
| YouTube                                              |     2,241 |     15,777,751 |
| インスタグラム                                       |       620 |     17,429,503 |
| TikTok                                               |       695 |     11,867,295 |
| **合計**                                             | **3,556** | **45,074,549** |

2026 年 12 月 6 日のスナップショット:** 3,556 本のユニークなビデオ**(YouTube 2,241 · TikTok 695 · インスタグラム 620)、**既知のビュー数 45,074,549** 、** 2,155 のチャンネルとプロフィール**。重複は正規のURLによってマージされ、最大数が維持されます。まだ再生回数のない動画はカウントされません。収集時間はプラットフォームによって異なります。

### 動画を作ったら

**OmniRouteについてのビデオを作成しましたか?**リンクを使用して[問題](https://github.com/cheaper-inference/OmniRoute/issues/new)や[ディスカッションを](https://github.com/cheaper-inference/OmniRoute/discussions)開いてください。ここに追加されます。

<br/>

<br/>

<div align="center">

# コミュニティとヘルプ

> すべてが 1 か所にある— 、メンテナーをフォローしたり、コミュニティとチャットしたり、問題をオープンしたりできます。

| チャネル                                                     | どこで/どうやって                                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 💼**LinkedIn** —メンテナーをフォローする                     | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                          |
| 🐙**GitHub** —フォローしてリリースとヒントを入手してください | [@Diegosouzapw](https://github.com/diegosouzapw)                                                                   |
| 💬 **Discord**                                               | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                             |
| ✈️ **Telegram**                                              | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                             |
| 🟢**WhatsApp — 🌍グローバル**                                | [グループに参加する](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                              |
| 🟢**WhatsApp — 🇧🇷ブラジル**                                  | [グループなしで入力してください](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                  |
| 🌍** Webサイト**                                             | [オムニルートオンライン](https://omniroute.online)                                                                 |
| 🌍**🌍StHub OmniRouteコミュニティ (無料)**                   | [ポータルスタブ](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)            |
| 📦**ソースコード**                                           | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                           |
| 🐛**バグを報告する**                                         | [問題を開く](https://github.com/cheaper-inference/OmniRoute/issues)— `npm run system-info`出力を添付する           |
| 🤝**貢献する**                                               | [CONTRIBUTING.md](CONTRIBUTING.md) ·[分岐とリリース モデル](docs/ops/BRANCHING_MODEL.md)· `good first issue`を選択 |
| 💚**プロジェクトをサポートする**                             | [Ways to support ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)             |

</div>

---

<br/>
<br/>

## 技術スタック

[`package.json`](package.json) の `release/v3.8.55` で宣言されている、OmniRoute の構成技術。

<table>
  <tr><th align="left">レイヤー</th><th align="left">テクノロジー</th></tr>
  <tr><td nowrap><b>ランタイム</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code>（22.x は 22.22.2 以降、24.x から 26.x まで）。Bun 1.4.2 は一部のビルドスクリプトの実行と、ベストエフォートの互換性パス専用に固定されており、サポート対象のランタイムではありません</td></tr>
  <tr><td nowrap><b>言語</b></td><td>アプリとストリーミングエンジン（<code>src/</code> および <code>open-sse/</code>）には TypeScript 6、<code>bin/</code> の <code>omniroute</code> CLI には ES モジュール JavaScript を使用</td></tr>
  <tr><td nowrap><b>フレームワーク</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4、およびベンダー提供の Keak CI UI Kit（<code>packages/ui-kit</code>）</td></tr>
  <tr><td nowrap><b>データベース</b></td><td>better-sqlite3 を通じた WAL ジャーナリング対応 SQLite。ドライバーのフォールバックチェーンを備えます — <code>src/lib/db/</code> に 178 モジュール、269 件のマイグレーションを含む</td></tr>
  <tr><td nowrap><b>メモリ</b></td><td>SQLite FTS5 の全文検索 + 型付き減衰に対応した int8 量子化ベクトル埋め込み。Qdrant はオプション</td></tr>
  <tr><td nowrap><b>スキーマ</b></td><td>Zod 4 — API コントラクトおよび MCP ツールの入出力検証</td></tr>
  <tr><td nowrap><b>プロトコル</b></td><td>MCP（stdio / SSE / Streamable HTTP、110 ツール）+ A2A v0.3（JSON-RPC 2.0 + SSE）。A2A v1.0 クライアント互換性にも対応</td></tr>
  <tr><td nowrap><b>ストリーミング</b></td><td>Server-Sent Events（SSE）+ WebSocket ブリッジ（<code>/v1/ws</code>）</td></tr>
  <tr><td nowrap><b>圧縮</b></td><td>RTK、Caveman、LLMLingua-2（ONNX、デフォルトでは TinyBERT）、headroom、OmniGlyph など、15 種類の組み込みエンジン</td></tr>
  <tr><td nowrap><b>認証とセキュリティ</b></td><td>OAuth 2.0（PKCE）+ JWT + API キー + MCP スコープ認証 · Entra ID、OIDC、TOTP サインインはオプション · 保存時の AES-256-GCM · DOMPurify</td></tr>
  <tr><td nowrap><b>ステルス</b></td><td>wreq-js — JA3 / JA4 TLS フィンガープリント偽装、3 段階プロキシ</td></tr>
  <tr><td nowrap><b>レジリエンス</b></td><td>プロバイダーサーキットブレーカー、接続クールダウン、モデルロックアウト、指数バックオフ、適応型アドミッション</td></tr>
  <tr><td nowrap><b>ロギング</b></td><td>pino — リクエストコンテキスト付き構造化 JSON ログ</td></tr>
  <tr><td nowrap><b>テスト</b></td><td>Node.js テストランナー + Vitest + Playwright — <code>tests/</code> 以下に 9,500 件以上のテストファイル（単体、統合、E2E、セキュリティ、エコシステム）</td></tr>
  <tr><td nowrap><b>プラットフォーム</b></td><td>npm（Windows / macOS / Linux） · Docker（linux/amd64、linux/arm64） · Kubernetes（Kustomize + Helm） · デスクトップ（Electron） · Android（Termux） · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — Trusted Publishing（OIDC）による npm 公開、およびリリース時の Docker Hub イメージ</td></tr>
  <tr><td nowrap><b>リンク</b></td><td><a href="https://omniroute.online">Web サイト</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

## ドキュメント

翻訳以外の[`docs/`](docs/)内のすべての Markdown ファイルは、以下にリンクされています。さらに、リポジトリ内の他の場所にあるドキュメント (貢献ガイド、変更ログ、パッケージREADMEs、 OpenAPIファイル) もリンクされています。検索可能なインデックスは[`docs/README.md`](docs/README.md)です。 66 言語への翻訳は[`docs/i18n/`](docs/i18n/README.md)で行われます。

| もしあなたが…                                                 | <img width="2000" height="0" alt="">最初にお読みください               | 次に閲覧します                |
| ------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------- |
| OmniRouteは初めてです                                         | [ドキュメントのインデックス](docs/README.md)                           | [13 文書](#docs-start)        |
| サーバーを展開または運用している                              | [Dockerガイド](docs/guides/DOCKER_GUIDE.md)                            | [24 の文書](#docs-deploy)     |
| リクエストのルーティング方法を制御したい                      | [オートコンボエンジン](docs/routing/AUTO-COMBO.md)                     | [文書20枚](#docs-routing)     |
| 支出と割り当てを追跡したい                                    | [コストと支出の追跡](docs/guides/COST_TRACKING.md)                     | [書類10枚](#docs-usage)       |
| 特定のプロバイダーに接続しています                            | [プロバイダーリファレンス](docs/reference/PROVIDER_REFERENCE.md)       | [33 文書](#docs-providers)    |
| トークンを保存するかコンテキストを追加したい                  | [圧縮ガイド](docs/compression/COMPRESSION_GUIDE.md)                    | [11の文書](#docs-compression) |
| コーディング ツールまたはオムニルートCLIを使用する            | [CLI統合](docs/guides/CLI-INTEGRATIONS.md)                             | [17 文書](#docs-cli)          |
| APIに対抗して構築しています                                   | [APIリファレンス](docs/reference/API_REFERENCE.md)                     | [17 文書](#docs-api)          |
| OmniRouteを拡張したい、またはそのトラフィックを監視したい     | [プラグイン マーケットプレイス](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 文書](#docs-extend)       |
| アップストリーム トラフィックをプロキシ経由でルーティングする | [プロキシガイド](docs/ops/PROXY_GUIDE.md)                              | [6 文書](#docs-network)       |
| セキュリティを見直しています                                  | [セキュリティポリシー](SECURITY.md)                                    | [17 文書](#docs-security)     |
| コードを理解したい                                            | [建築](docs/architecture/ARCHITECTURE.md)                              | [書類10枚](#docs-internals)   |
| 貢献したい                                                    | [貢献する](CONTRIBUTING.md)                                            | [25 の文書](#docs-project)    |
| 資産メモを探しています                                        | [旗のアイコン](docs/assets/flags/README.md)                            | [文書1枚](#docs-records)      |

<a id="docs-start"></a>

### OmniRouteを初めて使用する場合

最初のプロバイダーをインストールして接続し、ダッシュボードについて学習します。主題：**はじめる**。

| 書類                                                                | <img width="2000" height="0" alt="">答えは何ですか                                         | ファイル                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [ドキュメントのインデックス](docs/README.md)                        | 意図ごとにグループ化されたドキュメント セット全体のナビゲート可能なインデックス            | `docs/README.md`                           |
| [クイックスタートガイド](docs/getting-started/QUICK-START.md)       | 対象となるプロバイダーをインストールして接続し、 IDEをOmniRouteに向けます                  | `docs/getting-started/QUICK-START.md`      |
| [プロバイダーガイド](docs/getting-started/PROVIDERS-GUIDE.md)       | プロバイダーとは何か、 AIモデルをOmniRouteに接続する方法                                   | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [無料利用枠ガイド](docs/getting-started/FREE-TIERS-GUIDE.md)        | プロバイダーの無料アクセスの仕組みとそれを責任を持って組み合わせる方法                     | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [オートコンボガイド](docs/getting-started/AUTO-COMBO-GUIDE.md)      | OmniRouteにリクエストごとにモデルを選択させるための初心者入門                              | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie プロバイダー](docs/getting-started/WEB-COOKIE-GUIDE.md) | APIキーの代わりに既存のブラウザ セッションを通じてAIサービスを使用する                     | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [セルフホストガイド](docs/getting-started/SELF_HOST_GUIDE.md)       | Docker Compose を使用した 5 分間のセルフホスト型導入                                       | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [ユーザーガイド](docs/guides/USER_GUIDE.md)                         | プロバイダー、コンボ、 CLI統合と展開                                                       | `docs/guides/USER_GUIDE.md`                |
| [セットアップガイド](docs/guides/SETUP_GUIDE.md)                    | すべてのインストール方法、 CLIツールの設定、 MCP/A2Aセットアップ、およびタイムアウトの調整 | `docs/guides/SETUP_GUIDE.md`               |
| [機能ギャラリー](docs/guides/FEATURES.md)                           | ダッシュボードの各セクションのビジュアル ツアー                                            | `docs/guides/FEATURES.md`                  |
| [階層](docs/guides/TIERS.md)                                        | プロバイダーをルーティングのために 3 つの経済層にグループ化する方法                        | `docs/guides/TIERS.md`                     |
| [トラブルシューティング](docs/guides/TROUBLESHOOTING.md)            | 一般的な問題とその修正 (インストールの警告を含む)                                          | `docs/guides/TROUBLESHOOTING.md`           |
| [アンインストールガイド](docs/guides/UNINSTALL.md)                  | あらゆるインストール方法でのクリーンな削除                                                 | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

### サーバーを導入または運用している場合

ラップトップ、 VPS、コンテナ プラットフォーム、または電話でOmniRoute実行し、構成します。主題：**インストール、展開、構成**。

| <img width="2000" height="0" alt="">ドキュメント                      | 答えは何ですか                                                                         | ファイル                                  |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Dockerガイド](docs/guides/DOCKER_GUIDE.md)                           | Docker実行、プロファイルの作成、キャディHTTPS、トンネルおよびイメージ タグ             | `docs/guides/DOCKER_GUIDE.md`             |
| [ポッドマンガイド](contrib/podman/README.md)                          | Podman compose と Quadlet systemd の統合、 SELinuxノート                               | `contrib/podman/README.md`                |
| [ヘッドレスLinux VPSバンドル](contrib/vps/README.md)                  | 公開されたサーバー イメージをデスクトップなしでLinux VPS上で実行します。               | `contrib/vps/README.md`                   |
| [Windowsヘルパー](contrib/windows/README.md)                          | スクリプトをダブルクリックして、 Windowsソース チェックアウトからOmniRoute実行します。 | `contrib/windows/README.md`               |
| [VM展開](docs/ops/VM_DEPLOYMENT_GUIDE.md)                             | VM + nginx + Cloudflare導入、エンドツーエンド                                          | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io の導入](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                  | 永続ストレージを使用して Fly.io にデプロイする                                         | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetesのデプロイメント](docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md) | k3s と k8s のオーバーレイと Helm チャートをカスタマイズする                            | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [ヘッドレスモード](docs/guides/HEADLESS.md)                           | ダッシュボードを使用せずに`/v1/*`プロキシのみを実行する                                | `docs/guides/HEADLESS.md`                 |
| [Electronデスクトップガイド](docs/guides/ELECTRON_GUIDE.md)           | Windows、 macOS 、 Linux用のデスクトップ アプリ                                        | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electronアプリのソース](electron/README.md)                          | デスクトップ ラッパーの構築とパッケージ化の方法                                        | `electron/README.md`                      |
| [Termux ガイド](docs/guides/TERMUX_GUIDE.md)                          | Android 上でOmniRouteヘッドレスサーバーとして実行する                                  | `docs/guides/TERMUX_GUIDE.md`             |
| [PWAガイド](docs/guides/PWA_GUIDE.md)                                 | ダッシュボードをプログレッシブ Web アプリとしてインストールする                        | `docs/guides/PWA_GUIDE.md`                |
| [ローカルOllama + Docker](docs/guides/LOCAL_OLLAMA_DOCKER.md)         | ホスト上でOllamaが実行されているDocker内のOmniRoute                                    | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Dockerモデルランナー](docs/guides/DOCKER_MODEL_RUNNER.md)            | Docker Model Runner をローカルプロバイダーとして使用する                               | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [ブラウザログインコンテナ](docker/vnc-browser/README.md)              | インタラクティブな Web ログインを必要とするプロバイダー用の分離ブラウザ                | `docker/vnc-browser/README.md`            |
| [リモートモード](docs/guides/REMOTE-MODE.md)                          | スコープ付きトークンを使用してラップトップCLIからリモートOmniRouteを駆動します         | `docs/guides/REMOTE-MODE.md`              |
| [トンネルガイド](docs/ops/TUNNELS_GUIDE.md)                           | ローカルサーバーをトンネル経由で公開する                                               | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis実稼働構成](docs/ops/REDIS_PRODUCTION_CONFIG.md)                | キャッシュ、アフィニティ、およびマルチインスタンスのセットアップ用のオプションのRedis  | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [データベースガイド](docs/ops/DATABASE_GUIDE.md)                      | スキーマ、移行、データベース操作                                                       | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLiteランタイム](docs/ops/SQLITE_RUNTIME.md)                        | SQLiteドライバーが起動時に解決される方法                                               | `docs/ops/SQLITE_RUNTIME.md`              |
| [環境変数](docs/reference/ENVIRONMENT.md)                             | すべての`.env`変数とそのデフォルト                                                     | `docs/reference/ENVIRONMENT.md`           |
| [機能フラグ](docs/reference/FEATURE_FLAGS.md)                         | 実行時の切り替えとその変更方法                                                         | `docs/reference/FEATURE_FLAGS.md`         |
| [管理認証](docs/guides/MANAGEMENT-AUTH.md)                            | 管理ルートを認可できる 4 つの資格情報ファミリー                                        | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n ガイド](docs/guides/I18N.md)                                    | 67 言語のサポート、翻訳ワークフロー、 RTL                                              | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

### リクエストのルーティング方法を制御したい場合

コンボ、戦略、フォールバック、および 3 つの回復メカニズム。主題：**ルーティング、コンボ、回復力**。

| <img width="2000" height="0" alt="">ドキュメント                                  | 答えは何ですか                                                                             | ファイル                                        |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [オートコンボエンジン](docs/routing/AUTO-COMBO.md)                                | スコア要素、戦略、モードパック、自己修復                                                   | `docs/routing/AUTO-COMBO.md`                    |
| [サブスクリプションファーストのルーティング](docs/routing/SUBSCRIPTION_LADDER.md) | 有料接続よりもプランに含まれる接続を優先する                                               | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                              | 無料であることが証明されていないターゲットを拒否する                                       | `docs/routing/STRICT_ZERO_COST.md`              |
| [クォータ共有エンジン](docs/routing/QUOTA_SHARE.md)                               | 共有アカウントの時間ベースのクォータをキー間で分割する                                     | `docs/routing/QUOTA_SHARE.md`                   |
| [API キーの接続設定](docs/routing/API_KEY_CONNECTION_PREFERENCE.md)               | 各プロジェクトをフォールバックを使用して独自のプライマリ アカウントにルーティングします。  | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [モデル露出allow/denyリスト](docs/routing/MODEL_EXPOSURE_LIST.md)                 | `/v1/models`が宣伝するモデルを厳選する                                                     | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [モデルインテリジェンス](docs/routing/MODEL_INTELLIGENCE.md)                      | ルーティングで使用されるクラウドソースのELO品質信号                                        | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [推論ルーティング](docs/routing/REASONING_ROUTING.md)                             | ニーズを推論してルーティングするルール                                                     | `docs/routing/REASONING_ROUTING.md`             |
| [推理リプレイ](docs/routing/REASONING_REPLAY.md)                                  | 推論コンテンツを必要とするプロバイダーに対して、後続のターンで推論コンテンツを再生します。 | `docs/routing/REASONING_REPLAY.md`              |
| [確定的なルーティング](docs/routing/DETERMINISTIC_ROUTING.md)                     | 自己ホスト型エントリの決定論的戦略                                                         | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [自己ホスト型OpenAIエントリ](docs/routing/SELF_HOSTED_OPENAI_ENTRY.md)            | `/v1/chat/completions`独自の OpenAI 互換サーバーにルーティングする                         | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [有効な空ターン](docs/routing/EMPTY_TURNS.md)                                     | 表示テキストなしでアシスタントが回転する方法を保持する方法                                 | `docs/routing/EMPTY_TURNS.md`                   |
| [カオスモード](docs/guides/CHAOS-MODE.md)                                         | 1 つのタスクを複数のプロバイダーに一度に送信する                                           | `docs/guides/CHAOS-MODE.md`                     |
| [予算を考える](docs/guides/THINKING_BUDGET.md)                                    | プロバイダーに提供される途中でクライアントの思考と推論のパラメータを書き換える             | `docs/guides/THINKING_BUDGET.md`                |
| [レジリエンスガイド](docs/architecture/RESILIENCE_GUIDE.md)                       | サーキット ブレーカー、接続のクールダウン、モデルのロックアウト                            | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [適応型ルーティング](docs/architecture/ADAPTIVE_ROUTING.md)                       | イベントのルーティング、品質のフィードバック、説明可能性                                   | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [入場レーン](docs/architecture/admission-lanes.md)                                | 2 車線システム、それぞれのゲートとその報告先                                               | `docs/architecture/admission-lanes.md`          |
| [ルーティングポリシー](docs/OMNIROUTE_ROUTING_POLICY.md)                          | 割り当て、健全性、クォータ、およびレイテンシーのルールが適用される順序                     | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [プロバイダーのフェイルオーバー](docs/OMNIROUTE_PROVIDER_FAILOVER.md)             | 再試行の決定前に失敗を分類する方法                                                         | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [割り当てのハンドオフ](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                      | 割り当てとプロバイダー クォータの比較                                                      | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

### 支出と割り当てを追跡したい場合

コストの見積もり、割り当ての追跡、チームの予算、無料利用枠のデータ。主題：**使用量、割り当て、コスト**。

| <img width="2000" height="0" alt="">ドキュメント                                 | 答えは何ですか                                                            | ファイル                                   |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------ |
| [コストと支出の追跡](docs/guides/COST_TRACKING.md)                               | リクエストコストの見積もり、記録、報告方法                                | `docs/guides/COST_TRACKING.md`             |
| [使用量、割り当て、支出](docs/guides/USAGE_QUOTA_GUIDE.md)                       | 使用状況分析、クォータ カード、およびキーごとの制限                       | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [チームコストセンター](docs/guides/TEAM_COST_CENTERS.md)                         | 予算を共有して 1 人の請求所有者の下でキーをグループ化する                 | `docs/guides/TEAM_COST_CENTERS.md`         |
| [キーテンプレート](docs/guides/KEY-TEMPLATES.md)                                 | APIキー設定の再利用可能なシークレットなしのスナップショット               | `docs/guides/KEY-TEMPLATES.md`             |
| [キャッシュされた入力レポート](docs/ops/CACHED_INPUT_REPORTING.md)               | キャッシュ読み取りトークンが分析でどのように表示されるか                  | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [クォータテレメトリー](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                        | プロバイダー クォータ テレメトリとアカウンティング                        | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [無料枠と無料トークンの予算](docs/reference/FREE_TIERS.md)                       | 公開されたクォータを持つ 33 のプールと無料アクセスのある 343 のカタログ行 | `docs/reference/FREE_TIERS.md`             |
| [無料プロバイダーランキング](docs/guides/FREE_PROVIDER_RANKINGS.md)              | 無料プロバイダーの Arena ELOランキングと実際のトラフィックの信頼性        | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [監視と可観測性](docs/ops/MONITORING_GUIDE.md)                                   | ヘルスエンドポイント、メトリクス、ログ                                    | `docs/ops/MONITORING_GUIDE.md`             |
| [モニタリングとコストのナビゲーション](docs/architecture/MONITORING_SECTIONS.md) | モニタリングとコストページの構造                                          | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

### 特定のプロバイダーに接続している場合

プロバイダー カタログと、特別なセットアップを行うプロバイダー用のガイド。主題：**プロバイダー**。

| <img width="2000" height="0" alt="">ドキュメント                                 | 答えは何ですか                                                                       | ファイル                                           |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------- |
| [プロバイダーリファレンス](docs/reference/PROVIDER_REFERENCE.md)                 | すべての登録プロバイダーの生成されたカタログ                                         | `docs/reference/PROVIDER_REFERENCE.md`             |
| [削除されたプロバイダー](docs/reference/REMOVED_PROVIDERS.md)                    | プロバイダーはオペレーターの要求により削除されました                                 | `docs/reference/REMOVED_PROVIDERS.md`              |
| [プロバイダープラグインマニフェスト](docs/reference/PROVIDER_PLUGIN_MANIFEST.md) | JSON セーフなプロバイダー機能マニフェスト                                            | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claudeコード (OAuth)](docs/providers/CLAUDE_CODE.md)                            | Claudeコード アカウントを通じてClaudeモデルを提供する                                | `docs/providers/CLAUDE_CODE.md`                    |
| [Claudeコードセットアップトークン](docs/providers/CLAUDE_CODE_SETUP_TOKEN.md)    | `claude setup-token`トークンで接続する                                               | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claudeウェブ](docs/providers/CLAUDE_WEB.md)                                     | 認証された claude.ai セッションを介した OpenAI 形式のリクエスト                      | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPTウェブ (Codex)](docs/providers/CHATGPT_WEB.md)                           | Codex応答をChatGPT Web 経由でブリッジする                                            | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web 永続CDPプロファイル](docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md)     | 永続的な Chrome DevToolsプロファイルを再利用する                                     | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codexアプリサーバープロバイダー](docs/guides/CODEX-APP-SERVER-PROVIDER.md)      | OpenAI Codex OmniRouteを使用する 2 つの方法                                          | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](docs/providers/GITHUB-COPILOT.md)                               | 実験的なCopilotプロバイダーとそのポリシーに関する注意事項                            | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilotを介した OpenAI 形式のリクエスト                                | `docs/providers/COPILOT-M365.md`                   |
| [Cursor APIキーとCLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                  | IDEセッションを使用せずにCursor OmniRouteの後ろに置きます                            | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [DockerのCursor](docs/providers/CURSOR-DOCKER.md)                                | OmniRouteコンテナー内で実行される場合のCursorプロバイダーのセットアップ              | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursorイメージの生成](docs/providers/CURSOR_IMAGE.md)                           | Cursorプランの画像は`/v1/images/generations`にあります                               | `docs/providers/CURSOR_IMAGE.md`                   |
| [DockerのZed](docs/providers/ZED-DOCKER.md)                                      | OmniRouteコンテナー内で実行される場合のZedアカウントのインポート                     | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravityオンボーディング](docs/guides/ANTIGRAVITY-ONBOARDING.md)             | Google One AI (Antigravity) アカウントを接続する                                     | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiroセットアップ](docs/guides/KIRO_SETUP.md)                                    | Kiro (AWS ホスト型コーディング アシスタント) アカウントを追加する                    | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouter Anthropic 互換リレーをセットアップする                                   | `docs/providers/AGENTROUTER.md`                    |
| [AlibabaおよびQwenファミリ](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | Alibabaプロバイダー ファミリとQwenプロバイダー ファミリがどのように分割されるか      | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](docs/providers/CHATPLAYGROUND.md)                               | ChatPlaygroundの Azure、 LMSYSおよび Perplexity エンドポイントを経由するルーティング | `docs/providers/CHATPLAYGROUND.md`                 |
| [鬼ルート](docs/providers/DEMON_ROUTE.md)                                        | 外部でホストされる OpenAI 互換ゲートウェイ                                           | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMaxコード](docs/providers/MINIMAX_CODE.md)                                  | マネージドMiniMaxサブスクリプション ゲートウェイを介してチャットをルーティングする   | `docs/providers/MINIMAX_CODE.md`                   |
| [レプリケートとセレブリウム](docs/providers/REPLICATE-CEREBRIUM.md)              | Free-LLM ディレクトリから追加されたチャット プロバイダー                             | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok OAuthメディアを構築する](docs/providers/grok-cli-media.md)                 | Grok Build 接続を介した画像、ビデオ、音声                                            | `docs/providers/grok-cli-media.md`                 |
| [Grokイメージの生成](docs/guides/GROK_IMAGES.md)                                 | `/v1/images/generations`のGrok画像                                                   | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode画像入力](docs/ops/ZCODE_IMAGES.md)                                        | ZCode executor のネイティブ イメージ ブロック                                        | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claudeブリッジ](docs/DEVIN_CLAUDE_BRIDGE.md)                              | OmniRouteのAnthropicエンドポイントを介して実際のClaudeコード ランタイムを実行する    | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [ファルネイティブAPIs](docs/integrations/FAL_NATIVE.md)                          | オプトイン fal マルチモーダル モデルAPIs                                             | `docs/integrations/FAL_NATIVE.md`                  |
| [カスタムJSON APIノード](docs/guides/CUSTOM_JSON_API.md)                         | OpenAI形式を使用しないJSONエンドポイントを接続する                                   | `docs/guides/CUSTOM_JSON_API.md`                   |
| [CSVまたはJSONからプロバイダーをインポートする](docs/providers/CSV-IMPORT.md)    | 1 つのファイルから多数の API キー接続を作成する                                      | `docs/providers/CSV-IMPORT.md`                     |
| [ブラウザセッション同期拡張機能](docs/guides/SESSION-SYNC-EXTENSION.md)          | Web プロバイダー セッションの同期を維持する                                          | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [セッション同期拡張ソース](contrib/session-sync/README.md)                       | セッション Cookie を同期する Chrome 拡張機能とループバック ブリッジ                  | `contrib/session-sync/README.md`                   |
| [カスタムモデルを検証する](docs/guides/MODEL-VALIDATION.md)                      | モデルを追加する前の`omniroute models test-add`                                      | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

### トークンを保存したい場合、またはコンテキストを追加したい場合

プロンプト圧縮エンジン、コンテキスト ソース、永続メモリ。主題：**圧縮、コンテキスト、メモリ**。

| <img width="2000" height="0" alt="">ドキュメント                          | 答えは何ですか                                                                  | ファイル                                         |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------ |
| [圧縮ガイド](docs/compression/COMPRESSION_GUIDE.md)                       | モード、トリガー、プロアクティブ圧縮パイプライン                                | `docs/compression/COMPRESSION_GUIDE.md`          |
| [圧縮エンジン](docs/compression/COMPRESSION_ENGINES.md)                   | エンジン コントラクト、スタックされたパイプライン、 dashboard/API/MCPサーフェス | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK圧縮](docs/compression/RTK_COMPRESSION.md)                            | コマンド出力の圧縮、フィルター、生出力の復元                                    | `docs/compression/RTK_COMPRESSION.md`            |
| [圧縮ルールの形式](docs/compression/COMPRESSION_RULES_FORMAT.md)          | Caveman およびRTKのJSONルールパック スキーマ                                    | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [圧縮言語パック](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)          | 言語検出と Caveman ルールパックのオーサリング                                   | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [圧縮の拡張](docs/compression/EXTENDING_COMPRESSION.md)                   | 独自のエンジンまたはステップをパイプラインに追加します                          | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [委任されたコンテキスト編集](docs/compression/CONTEXT_EDITING.md)         | クロードのみのコンテキスト管理をAnthropicに委任                                 | `docs/compression/CONTEXT_EDITING.md`            |
| [メモリ](docs/frameworks/MEMORY.md)                                       | FTS5とベクトルによる永続的な会話記憶                                            | `docs/frameworks/MEMORY.md`                      |
| [ローカル コーパス コンテキスト](docs/frameworks/LOCAL_CORPUS_CONTEXT.md) | テキスト ファイルの承認された 1 つのディレクトリをコンテキストとして公開します  | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notionコンテキスト](docs/frameworks/NOTION_CONTEXT.md)                   | Notionワークスペースをコンテキスト ソースとして使用する                         | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidianコンテキスト](docs/frameworks/OBSIDIAN_CONTEXT.md)               | Obsidianボールトをコンテキスト ソースとして使用する                             | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

### コーディング ツールまたはオムニルートCLIを使用する場合

コーディングCLIsとエディタを設定し、 `omniroute`コマンドを使用します。主題：**CLIツールとコーディング エージェント**。

| <img width="2000" height="0" alt="">ドキュメント                               | 答えは何ですか                                                                   | ファイル                                      |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------- |
| [CLI統合](docs/guides/CLI-INTEGRATIONS.md)                                     | サポートされている各ツールの`setup-*`、 `configure` 、および`run`                | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLIツールのリファレンス](docs/reference/CLI-TOOLS.md)                         | CLIsおよびエディターをコーディングするためのツールごとのセットアップに関するメモ | `docs/reference/CLI-TOOLS.md`                 |
| [Claudeコード構成](docs/guides/CLAUDE-CODE-CONFIGURATION.md)                   | ローカルまたはリモートのOmniRouteにClaudeコードを指定します                      | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI構成](docs/guides/CODEX-CLI-CONFIGURATION.md)                        | OmniRouteをバックエンドとしてCodex CLIを使用する                                 | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode統合](docs/frameworks/OPENCODE.md)                                    | OpenCode OmniRouteのカタログを読み取る方法                                       | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 プラグイン](docs/guides/OPENCODE-V2-PLUGIN.md)                    | `@omniroute/opencode-plugin-v2`をインストールして構成する                        | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2パッケージ](@omniroute/opencode-plugin-v2/README.md)        | OpenCode v2 プラグインのREADMEパッケージ                                         | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-プラグインパッケージ](@omniroute/opencode-plugin/README.md)          | OpenCode v1 プラグインのREADMEパッケージ                                         | `@omniroute/opencode-plugin/README.md`        |
| [オープンコードプロバイダーパッケージ](@omniroute/opencode-provider/README.md) | OpenCodeのレガシー構成ジェネレーター                                             | `@omniroute/opencode-provider/README.md`      |
| [OpenCodeセッション ID](docs/reference/OPENCODE-SESSION-IDENTITY.md)           | OpenCode会話 ID がターンを超えて保持される方法                                   | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VSコードCopilotチャット (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)         | VSコードのネイティブCopilotチャット ピッカーのOmniRouteモデル                    | `docs/guides/VSCODE-COPILOT.md`               |
| [CLIコンパニオン](docs/guides/CLI-COMPANION.md)                                | CLIのコピー専用ダッシュボード コンパニオン                                       | `docs/guides/CLI-COMPANION.md`                |
| [CLIモデルカタログ](docs/guides/CLI-MANUAL-MODELS.md)                          | カタログを読み取り、 CLIから手動モデルのメタデータを管理します。                 | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI立ち上げ契約](docs/guides/CLI-LAUNCH-CONTRACTS.md)                         | CLI ID、起動および構成の共有マニフェスト                                         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI煙テスト](docs/guides/CLI-SMOKE-TESTS.md)                                  | インストールされたコーディングCLIs用の絶縁ハーネス                               | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI構成プレビュー](docs/security/CLI-CONFIGURATION.md)                        | 構成のプレビューと書き込みが許可される方法                                       | `docs/security/CLI-CONFIGURATION.md`          |
| [CLIマシン ID トークン](docs/security/CLI_TOKEN.md)                            | CLIコマンドがローカル管理APIに対して認証する方法                                 | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

### APIに対抗して構築している場合

HTTP API、 OpenAPI、 MCP、 A2A、 ACPおよびクラウド エージェント。主題：**APIsおよびエージェント プロトコル**。

| <img width="2000" height="0" alt="">ドキュメント                          | 答えは何ですか                                                        | ファイル                                   |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------ |
| [APIリファレンス](docs/reference/API_REFERENCE.md)                        | パブリック`/v1`サーフェスと最もよく使用される管理エンドポイント       | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI仕様](docs/openapi.yaml)                                          | 機械可読なOpenAPI 3.1 仕様                                            | `docs/openapi.yaml`                        |
| [OpenAI互換性](docs/reference/OPENAI_COMPATIBILITY.md)                    | OpenAI 型クライアントAPI ( `/v1`                                      | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [埋め込みランブック](docs/reference/EMBEDDINGS.md)                        | `POST /v1/embeddings`のオペレーターメモ                               | `docs/reference/EMBEDDINGS.md`             |
| [クイックスタートのコード例](examples/quickstart/README.md)               | Python、 Node.js、 PHPおよびcURLスクリプトをコピーして貼り付けます    | `examples/quickstart/README.md`            |
| [リレーバックエンド戦略](docs/reference/RELAY_BACKEND_STRATEGY.md)        | `/api/v1/relay/chat/completions`の 3 つのリレー モード                | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [リレーのトラブルシューティング](docs/reference/RELAY_TROUBLESHOOTING.md) | Vercel、Deno、 Cloudflareリレーの問題                                 | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCPサーバーガイド](docs/frameworks/MCP-SERVER.md)                        | 設置、輸送、および 110 ツールのリファレンス                           | `docs/frameworks/MCP-SERVER.md`            |
| [MCPサーバーREADME](open-sse/mcp-server/README.md)                        | 110 MCPツール、 IDE config、 Python/TS/Goクライアント                 | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](docs/integrations/MARKITDOWN_MCP.md)                     | Document-to-Markdown MCPサーバーの統合                                | `docs/integrations/MARKITDOWN_MCP.md`      |
| [統合インデックス](docs/integrations/README.md)                           | OmniRouteと統合する外部サービスとツール                               | `docs/integrations/README.md`              |
| [A2Aサーバーガイド](docs/frameworks/A2A-SERVER.md)                        | エージェントカード、タスク、スキル、ストリーミング                    | `docs/frameworks/A2A-SERVER.md`            |
| [A2AサーバーREADME](src/lib/a2a/README.md)                                | JSON-RPC 2.0 プロトコル、スキル、タスク管理                           | `src/lib/a2a/README.md`                    |
| [エージェントプロトコルガイド](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)  | A2A、 ACPまたはクラウド エージェントを使用する場合                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                             | Agent Client Protocol レジストリとCLIランチャー                       | `docs/frameworks/ACP.md`                   |
| [クラウドエージェント](docs/frameworks/CLOUD_AGENT.md)                    | Codex Cloud、 Cursor、 Devin 、 Julesをオーケストレーションする       | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                             | IDEエージェントのHTTPSトラフィックをOmniRoute経由で再ルーティングする | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

### OmniRouteを拡張したい場合、またはそのトラフィックを監視したい場合

プラグイン、スキル、組み込みサービス、Webhook、エクスポート、スタジオ。主題：**伸ばして観察する**。

| <img width="2000" height="0" alt="">ドキュメント                       | 答えは何ですか                                                 | ファイル                                 |
| ---------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------- |
| [プラグイン マーケットプレイス](docs/frameworks/PLUGIN_MARKETPLACE.md) | 自己完結型サーバープラグインとそのインストール方法             | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLIプラグイン システム](docs/frameworks/PLUGINS.md)                   | `omniroute-cmd-*`プラグインを使用して`omniroute` CLIを拡張する | `docs/frameworks/PLUGINS.md`             |
| [プラグインSDK](docs/frameworks/PLUGIN_SDK.md)                         | プラグインAPIリファレンス                                      | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse プラグインの例](examples/plugins/langfuse/README.md)         | ルーティングされた完了ごとに Langfuse トレースを出力する       | `examples/plugins/langfuse/README.md`    |
| [スキルフレームワーク](docs/frameworks/SKILLS.md)                      | モデルとオペレーターの再利用可能な機能                         | `docs/frameworks/SKILLS.md`              |
| [エージェント スキル カタログ](docs/frameworks/AGENT-SKILLS.md)        | エージェントにOmniRouteの使用方法を教えるSKILL.mdファイル      | `docs/frameworks/AGENT-SKILLS.md`        |
| [組み込みサービス](docs/frameworks/EMBEDDED-SERVICES.md)               | OmniRouteがインストールおよび監視するサイドカー ツール         | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [ルーターのバックエンド](docs/architecture/ROUTER_BACKENDS.md)         | ネイティブ、Bifrost、 CLIProxyおよびその他のバックエンドの契約 | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhook](docs/frameworks/WEBHOOKS.md)                                 | プラットフォーム イベントに関するHTTP webhook                  | `docs/frameworks/WEBHOOKS.md`            |
| [ログのエクスポート](docs/frameworks/LOG-EXPORT.md)                    | 分析ストアへの通話ログの継続的なエクスポート                   | `docs/frameworks/LOG-EXPORT.md`          |
| [エヴァルス](docs/frameworks/EVALS.md)                                 | ルーティングとモデルの品質のベンチマーク                       | `docs/frameworks/EVALS.md`               |
| [交通監視官](docs/frameworks/TRAFFIC_INSPECTOR.md)                     | LLM 対応のHTTPSトラフィック デバッガー                         | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [プレイグラウンド スタジオ](docs/frameworks/PLAYGROUND_STUDIO.md)      | ダッシュボードの遊び場                                         | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [検索ツール スタジオ](docs/frameworks/SEARCH_TOOLS_STUDIO.md)          | 1 つのスタジオで Web 検索および取得プロバイダーを実行          | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [レーダー](docs/frameworks/RADAR.md)                                   | オプトイン署名済みの無料モデル カタログ オーバーレイ           | `docs/frameworks/RADAR.md`               |
| [ゲーミフィケーション](docs/frameworks/GAMIFICATION.md)                | ローカルXP、ストリークおよびリーダーボード                     | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

### アップストリーム トラフィックをプロキシ経由でルーティングする場合

送信プロキシ、プロキシ プール、および出力制御。主題：**プロキシとネットワーク**。

| <img width="2000" height="0" alt="">ドキュメント                    | 答えは何ですか                                                       | ファイル                             |
| ------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------ |
| [プロキシガイド](docs/ops/PROXY_GUIDE.md)                           | アップストリーム トラフィック用のHTTP、 HTTPS 、およびSOCKS5プロキシ | `docs/ops/PROXY_GUIDE.md`            |
| [名前付き一括プロキシ インポート](docs/ops/PROXY_BULK_IMPORT.md)    | 多数の名前付きプロキシを一度に貼り付ける                             | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [プロキシペイロードトラフィック](docs/ops/PROXY_PAYLOAD_TRAFFIC.md) | プロキシごとのアップロードおよびダウンロードのペイロード カウンタ    | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [ローカルのプロキシコア構成](docs/routing/PROXY_CORE_CONFIG.md)     | サブスクリプションからローカル コア構成を生成する                    | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [無料プロキシAPI](docs/reference/FREE_PROXIES_API.md)               | 厳選された無料プロキシ プールとそのAPI                               | `docs/reference/FREE_PROXIES_API.md` |
| [Egress IPファミリー ポリシー](docs/security/EGRESS_POLICY.md)      | プロキシごとにIPv4またはIPv6を強制する                               | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

### セキュリティを見直すなら

認証、ガードレール、強化、サプライ チェーン。主題：**セキュリティとコンプライアンス**。

| <img width="2000" height="0" alt="">ドキュメント                      | 答えは何ですか                                                       | ファイル                                  |
| --------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------- |
| [セキュリティポリシー](SECURITY.md)                                   | 脆弱性レポートとサポートされているバージョン                         | `SECURITY.md`                             |
| [ガードレール](docs/security/GUARDRAILS.md)                           | PII、プロンプトインジェクションおよびモダリティのガードレール        | `docs/security/GUARDRAILS.md`             |
| [推論認証姿勢](docs/security/INFERENCE_AUTH_POSTURE.md)               | `/v1/models`および推論エンドポイントのゲート制御方法                 | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [認証ガイド](docs/architecture/AUTHZ_GUIDE.md)                        | ルート認識型のフェールクローズ承認パイプライン                       | `docs/architecture/AUTHZ_GUIDE.md`        |
| [ルートガード層](docs/security/ROUTE_GUARD_TIERS.md)                  | 管理ルートの 3 つの保護層                                            | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [SSOID](docs/security/ENTRA_SSO.md)                                   | クライアントAPIのMicrosoft Entra IDトークン                          | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                         | どのブラウザのオリジンが応答を読み取ることができるか                 | `docs/security/CORS.md`                   |
| [コンプライアンスと監査](docs/security/COMPLIANCE.md)                 | 管理およびプロバイダーのアクションの監査記録                         | `docs/security/COMPLIANCE.md`             |
| [ステルスガイド](docs/security/STEALTH_GUIDE.md)                      | TLSとヘッダーのフィンガープリントの処理                              | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY復号化](docs/security/MITM-TPROXY-DECRYPT.md)             | プロキシ設定を無視するCLIsの透過的キャプチャ                         | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [禁止検出](docs/security/BAN_DETECTION.md)                            | アップストリームエラーからアカウント禁止を検出                       | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                   | 上流のエージェントルーター上のキーワードベースのコンテンツフィルター | `docs/security/AGENTROUTER_WAF.md`        |
| [サニタイズエラー](docs/security/ERROR_SANITIZATION.md)               | スタックトレースを応答から遠ざける                                   | `docs/security/ERROR_SANITIZATION.md`     |
| [公開資格情報](docs/security/PUBLIC_CREDS.md)                         | パブリックアップストリームOAuth値がどのように埋め込まれるか          | `docs/security/PUBLIC_CREDS.md`           |
| [サプライチェーン](docs/security/SUPPLY_CHAIN.md)                     | npm およびDockerの来歴および整合性ゲート                             | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev の調査結果](docs/security/SOCKET_DEV_FINDINGS.md)         | サプライチェーンの調査結果に対する保守者の証明書                     | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTSセキュリティベースライン](docs/security/LTS_SECURITY_BASELINE.md) | v3.9.x LTSラインのセキュリティの準備                                 | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

### コードを理解したい場合

システムがどのように構築され、それをどのように変更するか。主題：**アーキテクチャと内部構造**。

| <img width="2000" height="0" alt="">ドキュメント                          | 答えは何ですか                                   | ファイル                                            |
| ------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| [建築](docs/architecture/ARCHITECTURE.md)                                 | システム アーキテクチャ、データ フロー、内部構造 | `docs/architecture/ARCHITECTURE.md`                 |
| [コードベースのドキュメント](docs/architecture/CODEBASE_DOCUMENTATION.md) | リポジトリに存在するもののチュートリアル         | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [リポジトリマップ](docs/architecture/REPOSITORY_MAP.md)                   | コードの各部分が存在する場所                     | `docs/architecture/REPOSITORY_MAP.md`               |
| [オープンSSEアーキテクチャ](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)     | ストリーミング エンジンのワークスペース          | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [変更シナリオ](docs/architecture/MODIFICATION_SCENARIOS.md)               | 一般的な変更の段階的なレシピ                     | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [デザインシステム](docs/architecture/DESIGN_SYSTEM.md)                    | ビジュアル アイデンティティとベンダーのUIキット  | `docs/architecture/DESIGN_SYSTEM.md`                |
| [永続境界ADR](docs/architecture/persistence-backend-boundary.md)          | `src/lib/db/`背後にあるプラグイン可能な永続性    | `docs/architecture/persistence-backend-boundary.md` |
| [クラスターの決定](docs/architecture/cluster-decisions.md)                | オプションのサイドカープロファイルの提案         | `docs/architecture/cluster-decisions.md`            |
| [OmniRouteと代替案](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)         | 他のオープンソースルーターとの機能比較           | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [図表](docs/diagrams/README.md)                                           | Mermaid のソースとエクスポートされたSVGs         | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

### 貢献したい場合は

プロジェクトに作業がどのように組み込まれ、リリースがどのようにカットされるか。主題：**貢献、品質、リリース**。

| <img width="2000" height="0" alt="">ドキュメント                 | 答えは何ですか                                   | ファイル                                         |
| ---------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------ |
| [貢献する](CONTRIBUTING.md)                                      | 開発セットアップとガイドライン                   | `CONTRIBUTING.md`                                |
| [行動規範](CODE_OF_CONDUCT.md)                                   | 寄稿者規約                                       | `CODE_OF_CONDUCT.md`                             |
| [変更履歴](CHANGELOG.md)                                         | バージョンごとのリリース履歴                     | `CHANGELOG.md`                                   |
| [ロードマップ](ROADMAP.md)                                       | v3.9.0 LTS以降の計画されたマイルストーン         | `ROADMAP.md`                                     |
| [開発者環境](docs/DEVELOPER-ENVIRONMENT.md)                      | 開発中のローカル`.env`動作と秘密                 | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [貢献の黄金の道](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)           | PRの信頼できる最小の開発ループ                   | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [分岐＆リリースモデル](docs/ops/BRANCHING_MODEL.md)              | PRsターゲットと`main`とタグの意味                | `docs/ops/BRANCHING_MODEL.md`                    |
| [ワークツリーの分離](docs/ops/WORKTREE_ISOLATION.md)             | タスクごとに 1 つのワークツリーとブランチ        | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [厳格なルール](docs/ops/HARD_RULES_DETAIL.md)                    | プロジェクトの厳格なルールの全文と理論的根拠     | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [メインのブランチ保護](docs/ops/BRANCH_PROTECTION_MAIN.md)       | 必要な保護設定                                   | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [オムニキュー](docs/ops/OMNI_QUEUE.md)                           | プロジェクト独自のマージキュー                   | `docs/ops/OMNI_QUEUE.md`                         |
| [トレインランブックをマージする](docs/ops/MERGE_TRAIN.md)        | マージキューと手動マージトレイン手順             | `docs/ops/MERGE_TRAIN.md`                        |
| [リレー統合キュー](docs/ops/RELAY_INTEGRATION_QUEUE.md)          | 事前構成された統合のオプトインキュールール       | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [品質のゲート](docs/architecture/QUALITY_GATES.md)               | すべてのCI品質ゲート                             | `docs/architecture/QUALITY_GATES.md`             |
| [品質ゲートのプレイブック](docs/ops/QUALITY_GATE_PLAYBOOK.md)    | ゲート システムの評価と複製ガイド                | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [品質証拠契約書](docs/architecture/QUALITY_EVIDENCE_CONTRACT.md) | リリース承諾レポートのバージョン管理された形式   | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [補償プラン](docs/ops/COVERAGE_PLAN.md)                          | テストカバレッジ戦略                             | `docs/ops/COVERAGE_PLAN.md`                      |
| [ビルドの警告](docs/ops/BUILD_WARNINGS.md)                       | 予想されるビルド警告とBunトラブルシューティング  | `docs/ops/BUILD_WARNINGS.md`                     |
| [リリースチェックリスト](docs/ops/RELEASE_CHECKLIST.md)          | リリース前の検証手順                             | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [リリースグリーン](docs/ops/RELEASE_GREEN.md)                    | キューを維持してブランチを緑色に解放します       | `docs/ops/RELEASE_GREEN.md`                      |
| [リリース戦略](docs/ops/RELEASE_STRATEGY.md)                     | LTSレール、チャンネル、ラベル                    | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](docs/ops/LTS_GO_NO_GO.md)                   | v3.8.59 の最後にあるメンテナの決定チェックリスト | `docs/ops/LTS_GO_NO_GO.md`                       |
| [パフォーマンスのベースライン](docs/ops/PERF_BASELINE.md)        | LTSレールの再現可能なパフォーマンス ベースライン | `docs/ops/PERF_BASELINE.md`                      |
| [認証スイート](docs/ops/HOMOLOGATION.md)                         | 実環境でのE2E検証                                | `docs/ops/HOMOLOGATION.md`                       |
| [ランナーボックスの操作](docs/ops/RUNNER_BOX.md)                 | 自己ホスト型CIランナーの操作                     | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

### 資産メモをお探しの場合

`docs/`に保管されている画像アセットに関するメモ。主題：**作業記録**。

| 書類                                        | <img width="2000" height="0" alt="">答えは何ですか | ファイル                      |
| ------------------------------------------- | -------------------------------------------------- | ----------------------------- |
| [旗のアイコン](docs/assets/flags/README.md) | 言語セレクターで使用される国旗                     | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

# トップレベルの貢献者

> OmniRoute 、情熱的なオープンソース コミュニティによって形成されています。これらの人々は、プロジェクトの品質、安定性、到達範囲に直接影響を与える並外れた貢献をしてきました。**ありがとう。**

### マージされたプルリクエストによる外部貢献者

<table>
  <tr><th align="center">ランク</th><th align="left">投稿者</th><th align="center">PRsを統合</th><th align="right">~変更された行</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>パコカルトンズ</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>バックリュン</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>自分自身</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>ヘルジャルサ</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>ハートマーク</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>セレニティ-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>アーティック</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>ちらぐ127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>ウッドソンル</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>ルクズベ</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>国勢調査は 2026-11-16 15:55:12 UTCで<code>release/v3.8.54</code>で行われ、その後のマージについては 2026-11-17 00:12 UTCで再チェックされました。ページ分割されたGitHub GraphQLセンサスには、10,685 個のマージされたPRsが含まれています。そのうち 4,399 個はリポジトリ所有者によるもの、249 個は dependabot によるもの、6 個は他のbots/appsによるもので、 <b>922 人の異なる寄稿者による 6,031 件の外部PRs</b>。 「変更された行」は、 GitHub追加、 +削除であり、この表でカウントされるすべてのPRについて 2026 年 11 月 17 日に読み取られ、生成されたファイル、ロックファイル、カタログ、翻訳、およびドキュメントが含まれます。それはチャーンであり、作成されたLOCではありません。この表の 2,716 個のPRsのうち 46 個は、500,000 行を超えるGitHub diff をレポートします (たとえば、単一プロバイダーの追加である#13399では、2,347 個の変更されたファイルがリストされます)。これにより、上記のいくつかの合計が膨らみます。同点は一緒にランク付けされます。</sub>

### GitHub に起因するコミット

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>めまい</b>
      </a><br/>
      <sub>🥇 429 GitHub に起因するコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>ミンシー・ホウ</b>
      </a><br/>
      <sub>🥈 345 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>パイジョ</b>
      </a><br/>
      <sub>🥉 230 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>パコ・カルトンス</b>
      </a><br/>
      <sub>🏅 222 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>バックリュン</b>
      </a><br/>
      <sub>🏅 202 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>ヤン・レオン</b>
      </a><br/>
      <sub>🏅 137 GitHub に起因するコミット</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>ラヴィ・タルマ</b>
      </a><br/>
      <sub>🏅 128 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>マルクス・ハルトゥング</b>
      </a><br/>
      <sub>🏅 117 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>ランディ</b>
      </a><br/>
      <sub>🏅 108 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>クリス</b>
      </a><br/>
      <sub>🏅 70 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>静けさ</b>
      </a><br/>
      <sub>🏅 69 GitHub に起因するコミット</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>クーシャ パリドプール</b>
      </a><br/>
      <sub>🏅 68 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>ゼノビット</b>
      </a><br/>
      <sub>🏅 62 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>香哲</b>
      </a><br/>
      <sub>🏅 51 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>ランス・ウッドソン</b>
      </a><br/>
      <sub>🏅 49 GitHub 属性のコミット</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>ブロック</b>
      </a><br/>
      <sub>🏅 49 GitHub 属性のコミット</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTCに再確認: <code>release/v3.8.54</code>デフォルト ブランチのリポジトリ投稿者APIによって報告された GitHub 属性のコミット。 API 944 の ID (ユーザー 430、ボット 2、匿名 512) を返しました。このテーブルには、メンテナ、ボット、および匿名の ID が除外され、競合関係が保持されます。これは、上記のマージされた PR ランキングや以下の Git メタデータ センサスの両方とは異なります。</sub>

> 🙏これらの貢献者の機能、バグ修正、インフラストラクチャの改善は、**コア部分**OmniRoute信頼性と機能が豊富な理由について説明します。すべてのプル リクエスト、すべてのテスト ケース、すべての i18n 翻訳ファイルが重要です。オープンソースは彼らのような人々によって構築されています。

</div>

---

<br/>

## スポンサー

<div align="center">

OmniRouteを自費で支援してくださる皆様に、心から感謝いたします。皆様のご支援が、プロジェクトを無料かつ独立した状態で前進させ続けています。

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 現在も毎月支援中</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 現在も毎月支援中</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 現在も一度限りの支援を実施</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 現在も一度限りの支援を実施</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 過去に毎月支援</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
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
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 過去に一度限りの支援</sub>
    </td>
  </tr>
</table>

<sub>…そして、非公開を希望するその他の皆様にも感謝いたします 💛</sub>

<sub>GitHub Sponsors GraphQL APIを通じて2026-11-17に再確認された公開GitHub Sponsors情報：全17件中、公開支援は13件（現在も有効なもの4件、過去のもの9件）です。上記の現在も有効なラベルは、GitHubの<code>isActive</code>ステータスによって決定されています。過去の公開による一度限りの支援者にも引き続き感謝を表し、非公開のスポンサーは匿名のままとしています。Ko-fi、Buy Me a Coffee、Liberapay、PIX、暗号資産による寄付は、公開されたスポンサー記録がないため掲載していません。</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 スポンサーになる →</a></b> — 皆様からの1ドル1ドルが、OmniRouteを無料かつ独立した状態に保ちます。

</div>

<br/>

<div align="center">

## 1,200+ コントリビューター

</div>

[![コントリビューター](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17、<code>release/v3.8.54</code> のコミット <code>a9539085bd</code> 時点で監査（13,520 コミット、完全な履歴）：<b>正規化された人間の Git アイデンティティ 1,317 件</b> — 943 件はコミット作成者（メンテナーを含む）として現れ、374 件は明示的な <code>Co-authored-by</code> トレーラーにのみ存在します。この集計では <code>.mailmap</code> を適用し、メールアドレスを大文字小文字を区別せずに比較し、数値形式と通常形式の GitHub noreply アドレスについては同じハンドルをエンコードしている場合にのみ結合し、138 件のボット／エージェント／サービス／プレースホルダーのアイデンティティと、メールアドレスではないトレーラー値を除外しています。また、表示名が一致するというだけで通常のメールアドレスを統合することはありません。以前の数値（<code>1c7135e0fb</code> 時点で 1,074 件）は、そのコミットの 12,041 コミットのうち 7,972 件しか保持していない履歴を対象に測定されたものでした。この方法を <code>1c7135e0fb</code> の完全な履歴で再実行すると 1,235 件となるため、それ以降の増加は方法を緩和した結果ではなく、新しいコントリビューターによるものです。上の画像は GitHub Contributors API（944 件のアイデンティティ）から生成されたもので、Git の集計よりも表示される顔が少なくなっています。</sub>

### コントリビュートする方法

1. リポジトリをフォークする
2. **アクティブな** `release/vX.Y.Z` の先端（`main` ではない）からブランチを作成する — [ブランチングとリリースモデル](docs/ops/BRANCHING_MODEL.md)を参照
3. フィーチャーブランチを作成する（`git checkout -b feat/amazing-feature`）
4. 変更をコミットする（`git commit -m 'feat: add amazing feature'`）
5. ブランチにプッシュする（`git push origin feat/amazing-feature`）
6. **base = その `release/vX.Y.Z` ブランチ**としてプルリクエストを作成する

詳しいガイドラインについては、[CONTRIBUTING.md](CONTRIBUTING.md)を参照してください。

### 新しいバージョンのリリース

```bash
# リリースを作成 — npm publish は自動的に実行されます
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

## スター数

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="スター履歴チャート" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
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

## 謝辞

OmniRoute は、先人たちの成果の上に成り立っています。**[9router](https://github.com/decolua/9router)** のフォークとして始まり、Go プロジェクト **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** の TypeScript ポートとして発展しました。そこから、以下の各サブシステムは、それぞれ先行していたオープンソースプロジェクトから着想を得ています。それぞれが OmniRoute の具体的な一部分を形作りました。これらすべてに感謝を表します。🙏

> ⭐ star 数は 2026 年 11 月 16 日に GitHub の REST API で確認済みです。ぜひこれらのプロジェクトに star を付けてください。数値は特定日時点の正確なスナップショットであり、今後自然に変動します。GrokBridge はその日に HTTP 404 を返しましたが、帰属表示は維持しています。

### 系譜とゲートウェイ

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRoute への着想</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>このフォークの基盤となった元のプロジェクトであり、ここではマルチモーダル API と完全な TypeScript リライトによって拡張されています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>この JavaScript / TypeScript ポートに着想を与えた Go 実装です。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>公開価格データセットがコスト追跡の同期に利用され、プロバイダー正規化モデルがルーティングの参考となった AI ゲートウェイです。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>MIT ソースをベンダー管理の ChatGPT Web → Codex Responses ブリッジに適用しました。ブラウザーセッション、レスポンスフレーミング、使用量、Web 検索のアダプターを含みます。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>ストリーム復旧、no-thinking エイリアス、フォールバック Web 検索、スライディングウィンドウ制限、ログの秘匿化、堅牢化されたランチャーフローにパターンを移植しました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Cursor Composer のツール選択、出力制約、ツールコミットのパターンをネイティブ Cursor エグゼキューターに適用しました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Codex OAuth の再認証に、初回ログインとリフレッシュトークンのローテーションパターンを移植しました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Claude Code 互換の変換デフォルトと課金ヘッダーの挙動を、OmniRoute の設定駆動ブリッジ向けに一般化しました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>その Grok モデルマッピング、偽の TypeError Statsig ジェネレーター、リクエストとデバイスのデフォルト、および NDJSON レスポンスプロセッサーを OmniRoute の Grok Web エグゼキューターに実質的に適用しました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>grok2api-merged の背後にある主要な間接コードソースです。そのモデル、ヘッダー、ペイロード、Statsig、プロセッサーの実装は、Grok Web の系譜に保持されています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Grok のペイロードとデバイスのデフォルト、Statsig ジェネレーター、および TQZHR と grok2api-merged を経て受け継がれた <code>result.response</code> プロセッサーの基盤となる MIT ソースです。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>grok2api-merged がプロキシプール層のソースとして帰属している間接ソースです。OmniRoute はその系譜に関する注記を維持していますが、範囲を限定した Grok Web エグゼキューターにプロキシプールを移植したとは主張していません。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>その Cookie 認証による Grok プロキシと <code>result.response.token</code> のストリーミングパターンが、OmniRoute の Grok Web トランスポートに着想を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>元の Grok Web 実装について、その HTTP / ブラウザー上流設計を調査しました。その直接 HTTP パスは GrokProxy から派生しているため、独立したコード移植は主張していません。</td></tr>
</table>

### コンテキストとトークン圧縮 — エンジン

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの着想</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>話題になった「トークンをたくさん使う理由は？ 少ないトークンで十分なのに」というプロジェクト。その洞窟人のような話し方の哲学が、標準圧縮モードと30以上の冗長表現・凝縮ルールの基盤になっています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>高性能なコマンド出力圧縮。その発想が、RTKエンジン、JSONフィルターDSL、raw出力の復元、およびRTK → Cavemanの積層パイプラインにつながりました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>可逆的なコンテキスト圧縮（SmartCrusher）。<code>headroom</code>エンジンと<code>ccr</code>取得マーカーのパターンに着想を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>プロンプト圧縮の研究（LLMLingua / LLMLingua-2）。非同期・コード対応・fail-openの<code>llmlingua</code>エンジンに着想を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>JS/ONNXポート（MobileBERT / XLM-RoBERTa）。LLMLinguaエンジンのワーカースレッド用バックエンドとして使用されています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>PT-BRのトークン圧縮。ブラジルポルトガル語の文法に合わせた、冗長表現の削減とフィラー除去を行うpt-BR言語パックを支えています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>話題になった「怠惰なシニア開発者」のYAGNIコーディングスキル。<b>less-code</b> Output Styleに着想を与えました。最小限の動作変更を促すことで、_生成された_コードを削減します（Cavemanの簡潔な文章に対応する、出力軸側の手法です）。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>行動を優先し、ADHDに配慮した応答スタイルを、5言語にわたるOmniRouteの簡潔な出力スタイルへ取り入れました。</td></tr>
</table>

### コンパクト形式、トークン研究、コード対応ツール

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの着想</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation。その列指向のヘッダー＋行モデルが、表形式の圧縮ステージの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>コンパクトなグラフ形式と汎用プロファイル設計が、OmniRouteの表形式圧縮およびHeadroomコーデック形式の参考になりました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>MITライセンスのTypeScript実装を、Headroom汎用プロファイルコーデックとして直接ベンダー取り込みし、拡張しています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Brotli/SQLiteキャッシュとセッションごとのコンテキスト差分。その発想が<code>session-dedup</code>エンジンにつながりました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Bash出力の圧縮とMCPプロファイル。その発想が、圧縮を見送る際の規律とMCPツールマニフェストの削減につながりました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>コンテンツを認識し、ファイル種別ごとに出力を圧縮する、失敗を考慮した見送り処理。ファイル種別ごとのディスパッチと最小効果未満のスキップを検証する材料になりました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>「ゴーストトークンを見つける」。そのオフロード＋復元可能なハンドルのパターンが、CCRのオフロード設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>セッショングラフとターンをまたいだ行の重複排除の設計図。その発想がsession-dedupの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Rustによる列指向JSON、コンテンツアドレス方式の取得、メッセージ間の重複排除。その設計により、<code>headroom</code>/<code>ccr</code>/<code>session-dedup</code>エンジンの設計と、キャッシュに安定した「圧縮形式は位置に依存しない」という不変条件が検証されました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>MCPツールのスキーマと説明の圧縮。その発想が、MCPツールマニフェストの項目数削減に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Aider形式のリポジトリマップランキング。その発想が、リポジトリマップと取得ランキングの検討に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>MCP上で宣言的にシェル出力を削減。その設計により、宣言的なbash出力圧縮が検証されました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>TypeScript Compiler APIツールキット。文字列リテラル、テンプレートリテラル、正規表現リテラルを保持しながらコメントを除去する、パーサーベースの処理に着想を与えました。</td></tr>
</table>

### メモリとRAG

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>ユニバーサルメモリレイヤー — プロキシを介した書き込み／読み取り境界モデルが、当社のメモリアーキテクチャの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>階層化メモリを備えたステートフルエージェント — Context Control & Recovery (CCR) の階層モデルに影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>繰り返し発生する16種類のRAG/LLM障害モードを分類したProblemMap — トラブルシューティングガイドで使用する共通語彙です。</td></tr>
</table>

### トラフィック検査、MITM、透過プロキシ

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>コーディングアシスタント ↔ LLM間のMITMインターセプト／分析により、初期のTraffic Inspector要件が形作られました。以前に派生していた4つのモジュール — SSEのマージ、会話の正規化、シークレットのマスキング、ヘッダーのサニタイズ — は、公開プロトコル標準に基づく独立したクリーンルーム実装に置き換えられています。2つのホストパススルーサーフェス（<code>passthrough.ts</code> および <code>_internal/bypass.cjs</code>）は、OmniRoute内部の実装として独立に分類されたままです。これらは、その置き換えの一環として書き直されたものではありません。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>プロセス単位の透過プロキシルーティング — クラッシュセーフなMITMの終了処理、ソケットのアイドルタイムアウト、<code>/proc</code> によるプロセス帰属、TPROXYキャプチャに影響を与えました。</td></tr>
</table>

### モデルデータ、可観測性、UI

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>AIモデルの仕様、価格、機能に関するオープンデータベース — 当社のモデルカタログにネイティブに同期されています。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>リアルタイムのCompression StudioおよびCombo/Routing Studioを支えるノードベースのグラフライブラリです。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>LangGraph Studioのライブワークフローグラフ可視化が、当社のStudioにおけるリアルタイムカスケードビューに影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>そのtrace → span → generationという可観測性モデルが、当社のCompression Studioのウォーターフォールの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Istioサービスメッシュの可観測性 — Routing/Combo Studioにおけるサーキットブレーカーのバッジとエラーエッジのビジュアルに影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>ダッシュボード全体でプロバイダーアイコンとして表示されるAI/LLMブランドロゴを提供します。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>READMEの言語セレクターで使用されるMITライセンスのSVG旗を提供します。</td></tr>
</table>

### セキュリティ

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>セキュア・バイ・デフォルトのライブラリを厳選したリストであり、当社のセキュリティ選定（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）の指針となっています。</td></tr>
</table>

### 補完ツール

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>リクエストの重複排除、緊急時のゼロコストフォールバック、プラuggableなAuto-Combo戦略、多言語の意図分類に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>アカウントを考慮したモデルの再マッピング、実行可能パスの検証、プランラベルの動作が、OmniRouteのAntigravityランタイムの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>コンパクトなクォータリセットのカウントダウン形式が、OmniRouteにおける対応するプロバイダー制限表示に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>そのACP統合が、インストール済みCLIエージェントのOmniRouteによる自動検出に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Buildのクォータサーフェスを特定しました。その後、OmniRouteは稼働中のワイヤ形式を独自に検証し、修正しました。</td></tr>
</table>

## ライセンス

MITライセンス - 詳細については、 [LICENSE](LICENSE)参照してください。

---

<div align="center">

**[⬆トップに戻る](#omniroute--the-free-ai-gateway)**· オープンソースのAIコミュニティ用に❤️で構築されています。

<sub>作成者 <a href="https://github.com/diegosouzapw">ディエゴ・ソウザ</a> · OmniRoute v3.8.56 · ノード≥ 22.22.2 · MITライセンス · <a href="https://omniroute.online">オムニルートオンライン</a></sub>

</div>
<!-- GitHub Discussions enabled for community Q&A -->

# README (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇷🇺 [ru](../ru/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — 無料の AI ゲートウェイ

**[Diego Souza](https://github.com/diegosouzapw) によって作成**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — コーディングを止めない。すべての AI ツール → 541 プロバイダー — 140 以上が無料オファーあり — を 1 つのエンドポイント経由で利用。Claude Code、Codex、Cursor、Cline、Copilot、Antigravity を FREE Claude / GPT / Gemini へ接続し、自動フォールバック。RTK + Caveman の段階的な圧縮により 15～95% のトークン（平均約 89%）を節約 — 制限に達することはありません。541 の AI プロバイダー · 140 以上が無料オファーあり · 22 のルーティング戦略 · $0 から開始。カタログの全行（終了したオファーを含む）を合計すると、月約 11.8B の無料トークン"/>

<br/>

**月約 11.8B\* の無料トークン。541 のプロバイダー、78 が無料アクセスを提供。311 の異なる無料モデル。**

OmniRoute は、数十の AI プロバイダーの無料ティアを、単一の `/v1` API の背後にまとめます。さらに、有料のキーや、カスタムの OpenAI 互換または Anthropic エンドポイントも利用できます。リクエストごとにルートを選択し、あるプロバイダーが制限に達すると次のプロバイダーへ移行します。すべてのクォータを追跡するため、残りの量を把握でき、プロンプト圧縮によって各クォータをより長く使えます。これらはすべて無料で、オープンソースです。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="OmniRoute ダッシュボード" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="OmniRoute の動画を見る" width="820"/>
</a>

[![npm バージョン](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![月間 npm ダウンロード数](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![Docker プル数](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![最新リリース](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![リリースアセットのダウンロード数](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![スター](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![ライセンス: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="OmniRoute を npm でインストール"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="OmniRoute を Docker で実行"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="OmniRoute を macOS 用にダウンロード"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="OmniRoute を Windows 用にダウンロード"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="OmniRoute を Linux 用にダウンロード"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## サードパーティーの無料ティア全体で月間約 11.8B\* の無料トークン

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="OmniRoute の無料ティア予算カード。カタログの全行（終了したオファーを含む）を合計すると、月約 11.8B の無料トークン。各共有クォータを 1 回だけ数える場合は月約 135M。1 回限りのサインアップクレジットを使えば、初月は最大約 266M。公表されたクォータを持つ 34 のプールと、無料アクセスを提供する 369 のカタログ行を 1 つのエンドポイントの背後で利用可能。カタログの監査日 2026-12-16。バーは実際の数値の内訳を示し、プールごとに 1 セグメントで構成。サインアップクレジットと、トークン上限のない無料プロバイダーは別に記載し、合計には決して加算しない。/dashboard/free-tiers で使用済みトークンと残りのトークンをリアルタイムに確認可能。"/>

</div>

> **ここにあるものはすべて無料です。ライブカタログの利用には GitHub のスターを 1 つお願いします。他のカタログでは、ライブデータへのアクセスに年間 US$ 19 から、生涯アクセスでは US$ 49 まで料金がかかります。**
> <br/>
> <br/> **プロバイダーのアカウントはご自身で用意してください。** これらはサードパーティの無料ティアであり、OmniRoute からトークンが付与されるものではありません。登録し、プロバイダーから求められた場合は認証情報を取得して、利用できるものを接続してください。各プロバイダーが独自の制限、可用性、利用規約を定めています。
> `/dashboard/free-tiers` のライブページのアニメーション概要。各数値の集計方法: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**。
> <br/> <sub>カタログの最終監査日: 2026-12-16。数値は増減します。プロバイダーが無料ティアを終了すれば、実際の数値は下がります。新しいものが加われば、数値は上がります。私たちは、切り上げた最良ケースではなく、カタログが計算した数値を公開しています。</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 67言語対応</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="英語 (en)" title="英語 (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="ポルトガル語 — ブラジル (pt-BR)" title="ポルトガル語 — ブラジル (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="ポルトガル語 (pt)" title="ポルトガル語 (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="スペイン語 (es)" title="スペイン語 (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="フランス語 (fr)" title="フランス語 (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="イタリア語 (it)" title="イタリア語 (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="ドイツ語 (de)" title="ドイツ語 (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="オランダ語 (nl)" title="オランダ語 (nl)"></a>
  <a href="../ru/README.md"><img src="../../assets/flags/ru.svg" width="30" alt="ロシア語 (ru)" title="ロシア語 (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="ウクライナ語 (uk-UA)" title="ウクライナ語 (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="ポーランド語 (pl)" title="ポーランド語 (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="チェコ語 (cs)" title="チェコ語 (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="スロバキア語 (sk)" title="スロバキア語 (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="ルーマニア語 (ro)" title="ルーマニア語 (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="ハンガリー語 (hu)" title="ハンガリー語 (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="ブルガリア語 (bg)" title="ブルガリア語 (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="デンマーク語 (da)" title="デンマーク語 (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="フィンランド語 (fi)" title="フィンランド語 (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="ノルウェー語 (no)" title="ノルウェー語 (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="スウェーデン語 (sv)" title="スウェーデン語 (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="中国語 — 簡体字 (zh-CN)" title="中国語 — 簡体字 (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="中国語 — 繁体字 (zh-TW)" title="中国語 — 繁体字 (zh-TW)"></a>
  <a href="README.md"><img src="../../assets/flags/jp.svg" width="30" alt="日本語 (ja)" title="日本語 (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="韓国語 (ko)" title="韓国語 (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="タイ語 (th)" title="タイ語 (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="ベトナム語 (vi)" title="ベトナム語 (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="インドネシア語 (id)" title="インドネシア語 (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="マレー語 (ms)" title="マレー語 (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="フィリピン語 (phi)" title="フィリピン語 (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="ヒンディー語 (hi)" title="ヒンディー語 (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="グジャラート語 (gu)" title="グジャラート語 (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="マラーティー語 (mr)" title="マラーティー語 (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="タミル語 (ta)" title="タミル語 (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="テルグ語 (te)" title="テルグ語 (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="ベンガル語 (bn)" title="ベンガル語 (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="ウルドゥー語 (ur)" title="ウルドゥー語 (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="ペルシア語 (fa)" title="ペルシア語 (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="アラビア語 (ar)" title="アラビア語 (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="ヘブライ語 (he)" title="ヘブライ語 (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="トルコ語 (tr)" title="トルコ語 (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="アゼルバイジャン語 (az)" title="アゼルバイジャン語 (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="スワヒリ語 (sw)" title="スワヒリ語 (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="ギリシャ語 (el)" title="ギリシャ語 (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="クロアチア語 (hr)" title="クロアチア語 (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="セルビア語 (sr)" title="セルビア語 (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="リトアニア語 (lt)" title="リトアニア語 (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="エストニア語 (et)" title="エストニア語 (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="ラトビア語 (lv)" title="ラトビア語 (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="スロベニア語 (sl)" title="スロベニア語 (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="マルタ語 (mt)" title="マルタ語 (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="アイルランド語 (ga)" title="アイルランド語 (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="カンナダ語 (kn)" title="カンナダ語 (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="マラヤーラム語 (ml)" title="マラヤーラム語 (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="オディア語 (or)" title="オディア語 (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="パンジャブ語 (pa)" title="パンジャブ語 (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="ネパール語 (ne)" title="ネパール語 (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="シンハラ語 (si)" title="シンハラ語 (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="ビルマ語 (my)" title="ビルマ語 (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="クメール語 (km)" title="クメール語 (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ハウサ語 (ha)" title="ハウサ語 (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="ヨルバ語 (yo)" title="ヨルバ語 (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="イボ語 (ig)" title="イボ語 (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="アムハラ語 (am)" title="アムハラ語 (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="ウズベク語 (uz)" title="ウズベク語 (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="ジョージア語 (ka)" title="ジョージア語 (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="アルメニア語 (hy)" title="アルメニア語 (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="ボスニア語 (bs)" title="ボスニア語 (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### コミュニティに参加

**👋 メンテナーをフォロー — 新しいプロバイダー、リリース、ヒントをいち早く入手:**

[![Diego を LinkedIn でフォロー](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![GitHub で @diegosouzapw をフォロー](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp グローバル](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp ブラジル](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![ウェブサイト](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**質問、プロバイダーに関するヒント、ロードマップ、サポート → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 グローバル](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 ブラジル](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 公式チャンネル](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [ポータル](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![スター](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![スター履歴ランキング](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![GitHubランキング](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![オープンソース LLM ゲートウェイ](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="GitHubスター数によるオープンソース LLM ゲートウェイのトップ5を示す OmniRoute のスターランキング。名前が記載されているのは OmniRoute のみ。GitHub API から毎日更新。"/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## ゲートウェイは成長し続ける

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="OmniRoute のリリースレール。準備ウィンドウ: v3.8.50 から v3.8.53（レジストリ、分解、ヘッドレスモード）および v3.8.54（リリースインフラストラクチャ、最後の準備リリース）。検証ウィンドウでは、まず修正を行い、改善も引き続き適用: v3.8.55 特性テストと境界、v3.8.56 カナリアとパフォーマンスベースライン、v3.8.57 セキュリティとコンプライアンスの総点検、v3.8.58 3.9.0 のカットのドライラン、v3.8.59 最終凍結と GO/NO-GO。その後 v3.9.0 LTS: stable/v3 ラインとなり、v4 は develop で開始。v3.8.60 はありません。"/>

<p align="center"><b><a href="../../../ROADMAP.md">ロードマップ</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">リリース戦略</a> · <a href="../../ops/LTS_GO_NO_GO.md">LTS GO/NO-GO チェックリスト</a> · <a href="SECURITY.md#lts-support-window-v39x">LTS サポート期間</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## インストールしてプロバイダーを接続し、1つのエンドポイント経由でルーティング

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="OmniRouteを使用する4つのステップ。npm install -g omnirouteでインストールし、omnirouteを実行して、ダッシュボードでプロバイダーを接続してAPIキーを作成し、その後model autoでhttp://localhost:20128/v1を呼び出します。"/>

```bash
# プロバイダーを接続した後、ダッシュボード → API KeysでOmniRouteキーを作成します:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto`には利用可能なルートが必要です。新規インストール直後は、キー不要で利用可能なターゲットが存在しない場合があり、キー不要のプロバイダーがサードパーティーのクライアントを拒否することもあります。Kiroを含む`tos: avoid`とマークされたプロバイダーは、デフォルトで自動ルーティングから除外されます。アカウントを接続しても、この設定は上書きされません。プロバイダーを選択する前に、[無料ティアガイド](docs/getting-started/FREE-TIERS-GUIDE.md)を参照してください。</sub>

<sub>**Python、Node.js、PHP、cURL**向けのコピー＆ペースト可能なクイックスタートスクリプト: [`examples/quickstart/`](../../../examples/quickstart/)。ステップごとの手順: [クイックスタート](#quick-start)。</sub>

<br/>

<br/>

<a id="the-promise"></a>

# OmniRouteが実現すること

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="The Promise — 1つのエンドポイントと541のプロバイダー。自動フォールバックにより、別の正常なターゲットが利用可能な間はルーティングを継続します。6つの柱：541のプロバイダーにわたる高い耐障害性のフォールバック · 対象ワークロードで最大95%のトークン節約 · 無料オファーのある140以上のプロバイダーと、継続的に無料で利用できるキー不要の59プロバイダーで$0から開始 · 1つの設定で39のCLI/エージェント統合 · /v1でのOpenAI、Claude、Gemini、Responses API互換性 · サーキットブレーカー、TLSステルス、MCP 129ツール、A2A、メモリ、ガードレール、評価、9,500以上の追跡テストファイルにわたる65,000以上の静的テスト宣言を含む本番運用向け制御。"/>

<br/>
<br/>

<a id="why-omniroute"></a>

# なぜOmniRouteなのか？

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="なぜOmniRouteなのか — 10個のダッシュボード、使えなくなったAPIキー、予想外の請求に振り回されるのをやめましょう。日々直面する10の問題と解決策: 未使用のまま期限切れになるクォータ → サブスクリプションを最大限に活用; コーディング中のレート制限 → 4段階の自動フォールバック（サブスクリプション → API → 安価 → 無料）; ツール出力によるトークン消費 → RTK + Caveman圧縮（15–95%）; 高額なAPI → 入力トークン価格の低いものから試すコスト最適化ルーティング; ツールごとに個別の設定が必要 → 1つのエンドポイント、1つのダッシュボード; AIへのアクセスがブロックされる → 3段階プロキシ + TLSステルス; 使えなくなったキー → 3層の耐障害性（サーキットブレーカー、キークールダウン、モデルロックアウト）; チームで1つのサブスクリプションを共有 → 公平な共有クォータを備えたキープール; 誰かのクラウドを経由するプロンプト → AES-256-GCMで暗号化されたキーによるローカル優先; 支出の可視性がない → リアルタイム分析（使用量、クォータ、節約額、p95レイテンシ）。"/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="OmniRouteのリクエストフロー: IDEまたはCLI（Claude Code、Cursor、Cline…）が1つのローカルエンドポイント（http://localhost:20128/v1）を呼び出します。OmniRouteスマートルーター（RTK + Caveman圧縮、22のルーティング戦略、サーキットブレーカー、TLSステルス、MCP、A2A、ガードレール）は、利用可能で正常なターゲットが存在する間、4つのプロバイダー階層にまたがってフォールバックできます — ティア1 サブスクリプション、ティア2 APIキー、ティア3 安価、ティア4 無料。"/>

</div>

<br/>

## 利用可能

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

<br/>

<a id="combos-the-flagship"></a>

## コンボ：フラッグシップ

1. **`auto` から始める。** OpenAI 互換クライアントでモデルを設定します。OmniRoute は接続されたプロバイダーから仮想コンボを構築し、候補をリアルタイムでスコアリングします。
2. **より細かく制御するにはコンボを保存する。** 名前、ターゲットリスト、戦略を選択し、その名前をモデルとして使用します。戦略によって、最初に使用するターゲットと、残りのターゲットを試す方法が決まります。

コンボはモデル間を自動的にルーティングします。クォータの消費、プロバイダーの障害、またはモデルのロックアウトが発生すると、利用可能で正常な次のターゲットを試します。

<a id="zero-config-just-use-auto"></a>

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

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="22種類の公開OmniRouteコンボルーティング戦略が、ターゲットをどのように選択、順序付け、または連結するかを示すアニメーション付きグリッド。"/>

保存済みコンボで `strategy: "auto"` を使用している場合、`config.routerStrategy` によって `rules`、`score`、`cost`（`eco`）、`latency`（`fast`）、`sla-aware`（`sla`）、`lkgp`、`nadir` または `decision` が選択されます。[自動ルーター戦略](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="例となる選択肢とエイリアスをグループ化した8つの自動ルーター戦略。nadirとdecisionは、判定機能が利用できない場合にrulesへフォールバックします。"/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### 回復性を組み込み済み：3つの独立したレイヤー

障害は3つのスコープで処理されるため、1つの不調なモデルがアカウント全体を停止させることはなく、1つの不調なアカウントがプロバイダー全体を停止させることもありません。

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="OmniRouteの回復性：3つの独立した自己修復レイヤー、それぞれの障害に適したレイヤー。レイヤー1、プロバイダーサーキットブレーカー（プロバイダー全体）：408/500/502/503/504の場合のみトリップし、OAuthプロバイダーでは8回、APIキーのプロバイダーでは12回の障害後に開き、60秒または30秒後にHALF-OPENプローブへリセットされ、遅延回復します。OPEN中はコンボが次のプロバイダーへルーティングし直します。レイヤー2、接続クールダウン（1つのキーまたはアカウント）：OAuthでは5秒、APIキーでは3秒を基準とし、サンダリングハードを防ぐガード付きの指数バックオフを行い、成功するとエラー状態が解除されます。クールダウン中のキーは1つだけスキップされ、同じプロバイダーの他のキーはサービスを継続します。レイヤー3、モデルロックアウト（1つのモデル）：モデルごとの429、404またはアクセス拒否により、そのモデルだけがロックされ、接続全体がロックされることはありません。禁止、期限切れ、クレジット枯渇の終端状態はオペレーターの対応を待ち、クールダウンにはなりません。"/>

#### プロバイダー全体が停止している場合

**プロバイダーサーキットブレーカー**は、ステータス408、500、502、503または504の障害が8回（OAuth）または12回（APIキー）発生すると開きます。コンボは、開いている間そのプロバイダーをスキップします。60秒または30秒後に、1回のプローブリクエストによって閉じるかどうかが判断されます。

#### 1つのキーまたはアカウントがレート制限されている場合

**接続クールダウン**は、その接続だけを対象とし、5秒（OAuth）または3秒（APIキー）を起点とする指数バックオフを適用します。同じプロバイダーの他のキーはサービスを継続します。

#### 1つのモデルが拒否された場合

**モデルロックアウト**は、モデルごとの429、404またはアクセス拒否が発生した後、その接続上の該当モデルだけをブロックします。同じ接続上の他のモデルはサービスを継続します。

禁止、期限切れ、クレジット不足の接続はクールダウンではなく終端状態です。修正されるまで待機します。

<sub>[Auto-Comboエンジン](docs/routing/AUTO-COMBO.md) · [回復性ガイド](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## OmniRouteを他と差別化する点

<img src="../../diagrams/comparison-table.svg" width="100%" alt="OmniRouteを際立たせるもの — 9router、OpenRouter、CLIProxyAPI、LiteLLMと13の機能を比較した、日付入りの機能スナップショット。OmniRoute：541のプロバイダー、無料オファーのある140以上のプロバイダー、22のルーティング戦略、13エンジンのトークン圧縮、129ツールを備えた組み込みMCPサーバー、A2Aエージェントプロトコル、永続メモリ、ガードレール、クラウドエージェント、TLSフィンガープリントステルス、Desktop/Termux/PWA、67のi18n UIロケール。OmniRouteはMITライセンスで、セルフホスト可能です。競合製品の機能や数は変更される場合があります。リンク先の方法論をご覧ください。"/>

<sub>📊 9router、OpenRouter、CLIProxyAPI、LiteLLMとの完全な方法論および機能別詳細 → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## オープンソースの仲間たちに支えられています

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — オープンフロンティア・インテリジェンス · 2.8Tパラメータ · 1Mトークンコンテキスト"/>
  </a>
</p>

> **オープンソースの仲間として参加しませんか？** これらはオープンソースを支援し、OmniRouteの発展を支えている企業です。また、提供いただいたすべてのトークンがどこに使われているかを公開しています。お問い合わせはこちら：[diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="../../../public/providers/kimi-logomark-dark.svg">
          <img src="../../../public/providers/kimi-logomark-light.svg" width="64" alt="Kimi（Moonshot AI）"/>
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
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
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
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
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

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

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

<img src="../../assets/pix-qr.png" width="140" align="right" alt="OmniRoute PIX QRコード"/>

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

<a id="omniroute-radar"></a>

## OmniRoute レーダー

Radarはリリース間で署名済みの無料ティアカタログを最新に保ちます。ライブRadarカタログとoffers clubは無料です。その代わり、GitHubでスターを付けていただくようお願いしています。同期はオプトインです。有効にすると、OmniRouteは署名済みフィードをダウンロードし、フィードサービスにはあなたのIPアドレスが表示されます。OmniRouteはスターを確認するためにGitHubトークンを一度送信し、その後、各同期時にGitHubユーザーIDとログイン情報を含むパスを送信します。プロモーションへの投票では、ランダムなインストールIDが送信されます。Radarがプロンプト、レスポンス、モデル通信、プロバイダー認証情報、プロバイダー設定を受信することはありません（[Radarが受信する情報](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)）。

上記の数字は、このリリースに同梱されたカタログに基づいています。Radar では、リリース間により新しいデータが表示されることがあります。新しい無料オファーやプロモーションは毎週追加されます。Radar で実際の数字が増えていく様子を確認してください。

**[Radarページを開く →](https://radar.omniroute.online/)** · **[Radarの仕組み →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## 新機能

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

最新リリース。[リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56)。

- **予算ルール。** APIキーグループごとにユーザー単位の支出上限を設定し、共有プールと個人ごとの上書きを利用できます。ルールを作成するまで何も変更されません。[予算ルール](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Claude 5.6モデル。** Claude Opus 5.6とClaude Sonnet 5.6は、Anthropic、Claude Code、Amazon Bedrock、Vertex AIで利用できます。デフォルトモデルは変わりません。[PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **永続的な推論。** Codex app-server および OpenAI API キー接続向けに、`/v1/responses` で Persistent モードをオプトインすると、1 回のリクエストで最大 24 時間にわたって推論を継続できます。このバージョンではストリーミングを使用してください。 [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi。** CLIから`omp`をセットアップして起動し、ダッシュボードで各ロールのモデルを選択できます。[CLI統合](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **検索とOCR。** DeepSeek Search and Fetch APIを使用するか、ドキュメントをOCR.space、LlamaParse、Datalab、Unstructured、Nutrientに送信できます。[Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **音声とローカルモデル。** Text-to-speechにAzure AI Speech、Vercel AI Gateway、ローカルOllamaが追加されました。Jan、KoboldCpp、GPT4All、SGLang、TabbyAPIがローカルチャットランタイムとして加わりました。[PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **運用。** Webhookにより、認証に失敗したアカウントが特定されます。サーバーのリソースが不足している場合、バックグラウンドリクエストはインタラクティブリクエストより先に拒否されます。[Webhooks](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

コーディングツール向けの `omniroute launch`、APIキーごとのコストとトークン制限、オプションのパスキーサインイン、キー保有者向けのオプトイン式クォータページ、時間ベースのコンボスケジュール、そしてサポーターキーが不要になったRadar。 [リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55)。

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Autoコンボのアカウント設定、`expiry-first` および `jev` 戦略、エンドポイント別のコンボ、再利用可能なAPIキーポリシー、ChatGPTまたはMicrosoft 365 Copilotによるサインイン。 [リリースノート](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54)。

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

すべての変更については [CHANGELOG.md](CHANGELOG.md) を、予定されている作業については [ROADMAP.md](../../../ROADMAP.md) を参照してください。

<br/>

<a id="compatible-clis--coding-agents"></a>

## 互換性のある CLI とコーディングエージェント

ダッシュボードのカタログには **39 個のインテグレーション**（コーディングツール 28 個、エージェント 11 個）が掲載されています。CLI マニフェストには、`omniroute run` で起動する Gemini CLI と、検出のみ可能な 4 つのツールが追加されています。これらすべてのうち、**8 個**は `omniroute run` で起動でき、**12 個**は `omniroute configure` でセットアップでき、**16 個**には専用の `setup-*` コマンドがあります。目的に合った方法を選択してください。

### ツールを 1 つのコマンドで起動したい場合

`omniroute run` は、環境内に OmniRoute の URL とキーを設定してツールを起動します。ディスクには何も書き込まれません。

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

# またはプロバイダーとモデルを対話的に選択し、ツール独自の設定を書き込みます:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

すべてのコマンドがアクティブなリモートコンテキスト（`omniroute connect <host>`）を使用します。`--dry-run` は何も実行せず、正確な環境変数と引数を出力します。また、`--api-key-env NAME` を使うとキーをシェル履歴に残さずに済みます。Qwen Code、Gemini CLI、Oh My Piは、一時的なホームディレクトリで実行され、終了時に削除されます。WhyCodesはプロバイダーを `config.toml` からのみ読み込むため、`run whycodes` の前に一度 `setup-whycodes` を実行してください。→ [CLIインテグレーション](docs/guides/CLI-INTEGRATIONS.md)

### OmniRoute にツールの設定を書き込ませたい場合

`omniroute configure <tool>` を使用すると、プロバイダーとモデルを選択して、ツール独自の設定ファイルに書き込めます。8 つすべての起動対象に加えて、以下の 4 つのツールもサポートしています。さらに 4 つのツールには、代わりに専用の `setup-*` コマンドがあります。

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

### ツールにベース URL の設定がない場合、または検出されるだけの場合

これらのツールはカスタムのベース URL を受け付けません。ZCode はローカルアプリサーバー経由で接続し、Antigravity と Kiro は OmniRoute の MITM ターゲット経由で接続します。また、Hermes にはガイドのみのエントリがあります（ベース URL の設定には Hermes Agent を使用してください）。Amp、Devin CLI、Qoder CLI、Windsurf はマシン上で検出されますが、カタログには含まれていません。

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

### 動作が確認されているもの

deyin.ai と Zoo Code はカタログまたは CLI マニフェストに含まれていません。汎用的な OpenAI 互換クライアントとして設定してください。

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>灰色のテキストタイルは、アイコンがこのリポジトリに保存されていないツールを示します。これらはプレースホルダーであり、各プロジェクトのロゴではありません。ツールごとの設定 → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · OpenCode パッケージ: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin)（OpenCode v1、`omniroute setup opencode` によりインストール）および [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2)（OpenCode v2）。旧版の `@omniroute/opencode-provider` は非推奨です。</sub>

<a id="ai-providers"></a>

## 541 の AI プロバイダー、無料アクセス対応は 78

それぞれの数字は異なるものを数えています。どの数字も別の数字に加算されたものではありません。

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="各数字が数えているもの。登録済みプロバイダー541件。無料オファーのフラグが付いているもの140件以上。無料アクセスが可能なもの78件（APIキーあり75件、キーなし1件、ツールアカウント経由2件、Webチャット経由0件）。無料アクセスを提供するカタログ行369件、個別の無料モデル311件、継続的またはキーレスのプロバイダー40件、公開クォータのあるプール34件。カタログの各行を合計した無料トークンは月約118億件（終了したオファーを含む）。共有クォータを1回だけ数えた場合は月約1億3500万件。"/>

<sub>チャットカタログ: 255 のプロバイダーから取得した静的なモデル一覧、3,335 件のプロバイダー/モデルペア、重複のない生のモデル ID は 1,614。</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### 主要なすべてのラボを — 1 つのエンドポイントから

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

<sub>登録済みプロバイダー 541 のうち 18 を表示しています。すべてのプロバイダーは [Provider Reference](docs/reference/PROVIDER_REFERENCE.md) で確認できます。</sub>

</div>

<a id="free-every-day-or-month"></a>

### 毎日または毎月無料

これらのプロバイダーでは、継続的またはキー不要の無料アクセスを利用できます。

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>継続利用<br/>Kilo Auto Free、Tencent Hy3<br/>無料モデル12種、公開トークン上限なし</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>継続利用<br/>GPT-OSS 120B、Nemotron 3 Nano 30B<br/>1日約200リクエスト</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>継続利用<br/>GLM-4.7-Flash、GLM-4.5-Flash<br/>公開トークン上限なし</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>継続利用<br/>ERNIE 4.0 8K<br/>公開トークン上限なし</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>キー不要<br/>24モデル、キー不要<br/>匿名アクセスはベストエフォート</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>日次<br/>9モデル<br/>1日10K Neurons</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>継続利用<br/>Gemma 4 31B、Nemotron 3.5 Super<br/>約40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>日次<br/><code>:free</code>モデル<br/>一度$10を追加すると、上限が1日1,000リクエストに引き上げられます</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>継続利用<br/>Gemini 2.5 Flash、Gemini 3 Flash Preview<br/>レート制限あり、公開トークン上限なし</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>日次<br/>GPT-OSS 120B、GPT-OSS 20B<br/>モデルごとに日次上限あり</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>月次<br/>Command Aファミリー<br/>月約800Kトークン</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>月次<br/>morph-v3-large、morph-v3-fast<br/>月200リクエスト</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### トライアルおよび登録クレジット

これらのトライアルおよび登録クレジットは、一度限りのオファーであり、使い切るか期限切れになります。

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7、GPT-OSS 120B<br/>$5のクレジットを一度付与、30日間有効。カードが必要です。</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview、Kimi-K3<br/>9モデルで登録クレジットを提供</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>SiliconFlowが掲載する$0モデル<br/>$1のクレジットに加え、本人確認後は$0モデルも利用可能</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro、V4 Flash<br/>登録時に5Mトークン、カード不要</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4、GLM 5.1<br/>$1のスタータークレジット</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B、DeepSeek R1<br/>$1～5のトライアルクレジット</sub></td>
  </tr>
</table>

プロバイダーの上限と利用資格は変更されるため、クォータを前提にする前にプロバイダーを確認してください。完全なカタログ → [プロバイダーリファレンス](docs/reference/PROVIDER_REFERENCE.md) · 上限、プール、予算計算 → [無料ティア](docs/reference/FREE_TIERS.md) · 現在の使用状況 → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## OmniRoute の実行場所

> 1 台のサーバーをさまざまな場所で実行できます。グローバルな npm インストール、コンテナ、デスクトップアプリ、macOS のメニューバー、Android スマートフォンなどです。クライアントはブラウザー、VS Code、OpenCode から接続できます。

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="月間 npm ダウンロード数"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="diegosouzapw/omniroute と cheaperinference/omniroute の Docker プル数の合計"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="GitHub リリースアセットのダウンロード数"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="Open VSX 上の OmniCopilot のバージョン"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="OmniRouteTray DMG のダウンロード数"/></a>
</p>

### サーバーを実行する

<table>
  <tr><th align="left">プラットフォーム</th><th align="left">インストール</th><th align="left">注記</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows、macOS、Linux。Node.js <code>&gt;=22.22.2 &lt;23</code> または <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> および <code>linux/arm64</code>。以前のイメージと <code>next</code> チャネルは引き続き <code>diegosouzapw/omniroute</code> にあります</td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> または Quadlet</td><td align="left"><a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a> にすぐに使えるユニットがあります</td></tr>
  <tr><td align="left" nowrap><b>ヘッドレスサーバー / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">API のみで、ダッシュボードは無効です。強化済みの Compose バンドルは <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a> にあります</td></tr>
  <tr><td align="left" nowrap><b>デスクトップアプリ (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Releases からダウンロード</a></td><td align="left">Windows <code>.exe</code>、macOS <code>.dmg</code>（Intel および Apple Silicon）、Linux <code>.AppImage</code> および <code>.deb</code>（x64 および arm64）</td></tr>
  <tr><td align="left" nowrap><b>CLI からシステムトレイで実行</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS、Windows、GUI 対応 Linux。トレイメニューからダッシュボードとログを開き、自動起動を切り替え、サーバーを停止できます</td></tr>
  <tr><td align="left" nowrap><b>macOS メニューバー (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">コミュニティアプリです。サーバーを監視し、自動更新します。Apple Silicon、macOS 13 以降。<a href="#omniroutetray">詳細は下記</a></td></tr>
  <tr><td align="left" nowrap><b>Linuxトレイ（omniroute-tray-linux）</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">リポジトリからインストール</a></td><td align="left">コミュニティアプリ。KDE Plasma 6ウィジェットに加え、GNOME、XFCE、タイル型ウィンドウマネージャー向けのQtトレイを提供します。サーバーを監視し、クォータとログを表示します。作者によりKDE Plasma 6でテスト済み</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">root 権限は不要です。Node 22.x または 24.x 以降と、ネイティブモジュール用のビルドツールが必要です。実行を継続するにはバッテリー最適化を無効にしてください</td></tr>
  <tr><td align="left" nowrap><b>ソースから</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">開発やコントリビュートを行えます</td></tr>
</table>

> [!NOTE]
> **Node.js がサポート対象のランタイムです。** ベストエフォートの互換性パスにより、`bun install -g omniroute` は `bun:sqlite` 上で起動できますが、同等のサポートは保証されません。

### 実行中のサーバーに接続する

<table>
  <tr><th align="left">クライアント</th><th align="left">方法</th><th align="left">注記</th></tr>
  <tr><td align="left" nowrap><b>ブラウザー / PWA</b></td><td align="left" nowrap>ダッシュボードを開く → 「ホーム画面に追加」 / 「アプリをインストール」</td><td align="left">Android、iOS、デスクトップ版 Chrome/Edge。フルスクリーンで実行され、静的アセットをキャッシュします。ルーティングにはサーバーに到達できる状態を維持する必要があります</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap><b>OmniCopilot</b> 拡張機能をインストール</td><td align="left">ネイティブの Copilot Chat ピッカーに OmniRoute モデルが表示されます。<a href="#omnicopilot">詳細は下記</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> または <code>@omniroute/opencode-provider</code></td><td align="left">ゲートウェイ用の OpenCode プロバイダー設定を書き込みます</td></tr>
</table>

### 配布状況のスナップショット

2026-12-23 に収集。

| 測定項目                                   |       件数 | 範囲                                                                                          |
| ------------------------------------------ | ---------: | --------------------------------------------------------------------------------------------- |
| npm ダウンロード数（過去30日間）           |   249,000+ | `omniroute`、収集日の前30日間                                                                 |
| Dockerプル（両方のイメージ）               | 2,688,000+ | `diegosouzapw/omniroute` and `cheaperinference/omniroute`、2026年2月以降                      |
| GitHub リリースアセットの総ダウンロード数  |   775,000+ | インストーラー、更新マニフェスト、ソースアーカイブ、SBOM、オプションパック                    |
| Discordメンバー                            |      2,578 | プロジェクトのDiscordサーバーのメンバー                                                       |
| Telegramメンバー                           |      2,414 | プロジェクトのTelegramグループのメンバー                                                      |
| WhatsAppフォロワー                         |        379 | プロジェクトのWhatsAppチャンネルのフォロワー                                                  |
| npm ダウンロード数（初回公開以降）         | 1,450,000+ | `omniroute`、2026年2月14日～11月15日                                                          |
| Docker pull 数（過去のイメージ）           |  2,167,893 | `diegosouzapw/omniroute`、2026年2月～11月29日                                                 |
| Docker pull 数（組織イメージ）             |      7,906 | `cheaperinference/omniroute`、公式イメージ、2026年11月16日～29日                              |
| デスクトップインストーラーのダウンロード数 |   201,000+ | `.exe`、`.dmg`、`.AppImage`、`.deb` で終わるリリースアセット、283リリース、2026年11月16日時点 |
| OmniCopilot、VS Code Marketplace           |    54,400+ | Marketplace の `install` 統計、2026年12月2日時点                                              |
| OmniCopilot、Open VSX                      |    23,800+ | Open VSX の `downloadCount`、2026年12月2日時点                                                |
| OmniRouteTray DMG のダウンロード数         |     1,600+ | すべての `zoispag/omniroute-tray` リリース、2026年11月16日時点                                |

<sub>収集プログラムは最初の6行を毎日更新し、残りの各行はScopeセルに記載された日付の手動調査です。ダウンロード数、インストール数、pull数はユニークユーザー数ではなく、メンバー数とフォロワー数はチャンネルごとにカウントされます。各行はそれぞれ固有の範囲を保持しているため、行同士を合計してはいけません。出典：npm downloads API、Docker Hub API、GitHub Releases API、Discord、Telegram、WhatsAppのメンバー数、Visual Studio Marketplace gallery API、Open VSX API。上記のバッジはリアルタイムで更新されます。</sub>

<sub>ガイド: [Docker](docs/guides/DOCKER_GUIDE.md) · [ヘッドレスモード](../../guides/HEADLESS.md) · [デスクトップ](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [メニューバートレイ](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: VS Code のネイティブ Copilot Chat 内で OmniRoute を利用

> 新しいサイドバーも、新しいチャット UI もありません。OmniRoute が提供するすべてのチャットモデルが、**すでに使用している Copilot Chat のモデルピッカーに表示され**、Copilot のエージェントモード、ツール呼び出し、MCP サーバー、カスタム命令は、選択したモデルでも引き続き機能します。

**OmniCopilot** をインストールし、OmniRoute サーバーを起動します（拡張機能のデフォルトは `http://localhost:20128` です）。次に Copilot Chat → モデルピッカー → **モデルを管理…** → **OmniRoute** を開き、使用するモデルにチェックを入れます。エディターでは、**拡張機能**ビューを開き、**「OmniRoute」** を検索して **インストール** をクリックすることもできます。

<table>
  <tr><th align="left">ストア</th><th align="left">インストール</th><th align="left">エディター</th><th align="right">スナップショット、2026年12月2日</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">VS Code 安定版および Insiders</td><td align="right">54,400+ インストール</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor、Windsurf、VSCodium、Theia、code-server、Gitpod、Antigravity、Kiro</td><td align="right">23,800+ ダウンロード</td></tr>
</table>

<sub>両ストアでの現在のリリース：<b>1.5.5</b>（2026年12月13日公開）。Marketplaceのインストール数とOpen VSXのダウンロード数は異なる指標であり、合算していません。フォークでモデルを表示するには、VS Codeのchat-provider APIを実装する必要があります。</sub>

<table>
  <tr><th align="left">機能</th><th align="left">利用できる内容</th></tr>
  <tr><td align="left" nowrap><b>エージェントモードとツール呼び出し</b></td><td align="left">VS Code のネイティブな言語モデルプロバイダー API 上で動作するため、Copilot のエージェントモード、ツール、MCP サーバー、指示が変更なしで機能します。64 文字を超える MCP ツール名は通信時に短縮され、復元されます</td></tr>
  <tr><td align="left" nowrap><b>ビジョン</b></td><td align="left">OmniRoute カタログでビジョン対応として示されているモデルは、チャットで画像添付を受け付けます</td></tr>
  <tr><td align="left" nowrap><b>ストリーミング推論</b></td><td align="left">思考モデルは、回答のストリーミング中に回答の上部へ推論を表示します。VS Code 1.120 以降では、<b>思考の強度</b>メニューから <code>reasoning_effort</code> が送信されます</td></tr>
  <tr><td align="left" nowrap><b>ピッカーでの価格とコンボ</b></td><td align="left">各モデルに価格とコンテキストウィンドウが表示されます。OmniRoute のコンボはモデルとして表示され、戦略と手順も確認できます</td></tr>
  <tr><td align="left" nowrap><b>接続と使用状況</b></td><td align="left">ステータスバーのドット、1 日の上限に対する割合、キーの支出額とプロバイダーのクォータを表示するアクティビティ バー パネル（OmniRoute サーバー v3.8.50 以降が必要）</td></tr>
  <tr><td align="left" nowrap><b>キーを安全に保管</b></td><td align="left">VS Code の SecretStorage（OS のキーチェーン）に API キーを保存し、保存先のサーバーに紐付けます。ワークスペースごとのキーも任意で設定できます</td></tr>
  <tr><td align="left" nowrap><b>コーディング CLI</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> は、Codex CLI、Claude Code、Cline、Continue、Cursor、Aider、OpenCode などの OmniRoute プロファイルを書き込みます</td></tr>
  <tr><td align="left" nowrap><b>タブ内のダッシュボード</b></td><td align="left">サーバーが <code>DASHBOARD_ALLOW_EMBED=vscode</code> を使用してビルドされている場合は、エディターのタブで OmniRoute ダッシュボードを開きます。それ以外の場合はブラウザーにフォールバックします</td></tr>
  <tr><td align="left" nowrap><b>42 言語</b></td><td align="left">拡張機能の UI は VS Code の表示言語に従います</td></tr>
</table>

> [!NOTE]
> **要件。** OmniCopilot には **VS Code 1.104 以降**が必要です。**VS Code 1.122** 以降では、プロバイダーモデルは GitHub へのサインインや Copilot プランなしで動作します。以前のバージョンでは、サインイン済みの Copilot プランも必要です。インライン補完と埋め込みベースの機能はプロバイダー API の対象外であり、引き続き GitHub Copilot が必要です。Copilot Business/Enterprise では、管理者がサードパーティ製モデルプロバイダーを無効にできる場合があります。アップストリームの使用量には、各プロバイダー独自の料金とクォータが適用されます。

<sub>ソース、課題、リリース：[cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot)（MIT）。セットアップ、ピッカーの件数、ダッシュボードタブ、トラブルシューティング：[VS Code Copilot Chat ガイド](docs/guides/VSCODE-COPILOT.md)。</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray：macOS のメニューバーで OmniRoute を実行

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** は、メニューバーから `omniroute serve` を実行し続けます。サーバーを起動し、再起動後も稼働させ、ターミナルを開いたままにせず、その場で更新します。[Tauri v2](https://v2.tauri.app/) で構築され、署名済みの Node 24 ランタイムとアプリ専用の OmniRoute インストールを独自に同梱し、既存の `~/.omniroute/` 設定とデータベースを共有します。

<table>
  <tr><th align="left">機能</th><th align="left">動作</th></tr>
  <tr><td align="left" nowrap><b>サーバー監視</b></td><td align="left"><code>omniroute serve</code> を起動するか、すでに実行中のインスタンスを引き継ぎます。ワンクリックで再起動できます</td></tr>
  <tr><td align="left" nowrap><b>ゲートウェイの健全性</b></td><td align="left">アクティブなプロバイダー、p95 レイテンシ、プロンプトキャッシュ率、開いているサーキットブレーカーを 1 つのステータス行に表示します</td></tr>
  <tr><td align="left" nowrap><b>クォータ</b></td><td align="left">プロバイダーのクォータバーと Claude のセッション／週間上限を、リセットまでのカウントダウンとともに表示します。残りの割合または使用済みの割合で表示でき、不要なアカウントは非表示にできます</td></tr>
  <tr><td align="left" nowrap><b>コストと推移</b></td><td align="left">Today、Yesterday、1D、7D、30D の支出をドルまたはトークンで表示し、30 日間の使用量スパークラインも確認できます</td></tr>
  <tr><td align="left" nowrap><b>自動更新</b></td><td align="left">新しい OmniRoute リリースをその場でインストールします。ステージングインストール、アトミックスワップ、失敗時のロールバックに対応します。新しい tray リリースも通知します</td></tr>
  <tr><td align="left" nowrap><b>診断、ログ、ダッシュボード</b></td><td align="left">ワンクリックで診断、サーバーログ、ポートリンクからダッシュボードを開けます</td></tr>
  <tr><td align="left" nowrap><b>トレイ専用、ログイン時に起動</b></td><td align="left">Dock アイコンは表示されません。フルスクリーンアプリを含め、アクティブなスペースに従います。ログイン時の起動も任意で設定できます</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon、macOS 13 Ventura 以降。最新リリースは <b>v0.1.22</b>。2026 年 11 月 16 日時点で、リリース全体の <b>DMG ダウンロード数は 1,600 件以上</b>です。ダウンロードを希望しますか？<a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a> から <code>.dmg</code> を入手してください。ビルドはアドホック署名されているため、初回に <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> を実行してください（Homebrew では自動的に実行されます）。<br/><a href="https://github.com/zoispag">@zoispag</a> によるコミュニティプロジェクト（MIT）であり、公式の OmniRoute リリースではありません。</sub>

<br/>

<a id="private--local-first"></a>

## プライベート＆ローカルファースト

<img src="../../diagrams/privacy-local.svg" width="100%" alt="プライベートかつローカルファースト — OmniRouteのゲートウェイとコントロールプレーンはユーザーのマシン上で動作します。プロンプトは各リクエストで選択されたアップストリームプロバイダーに送信されます。OmniRouteはホストされたプロンプト処理の中継を追加せず、テレメトリはデフォルトで無効です。デフォルトの更新チェックとカタログチェックは読み取り専用です。STORAGE_ENCRYPTION_KEYが設定されている場合、認証情報はAES-256-GCMで保存時に暗号化されます（CLI、起動スクリプト、Dockerイメージ、デスクトップアプリが初回実行時に生成します）。キーがない場合、認証情報は平文で保存されます。制御機能には、APIキーのスコープ設定、IPフィルタリング、レート制限、プロンプトインジェクション対策、アップストリームヘッダーの除去、オプトイン式のPIIリダクション、サニタイズされたエラー、ローカルSQLite監査証跡が含まれます。OmniRouteはMITライセンスで提供され、セルフホストできます。"/>

<sub>📖 [認可](docs/architecture/AUTHZ_GUIDE.md) · [ガードレール](docs/security/GUARDRAILS.md) · [コンプライアンス](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## 完全な CLI、MCP、A2A

> OmniRoute には、**トップレベルのコマンドとコマンドグループが 91 個（サブコマンドを含めると 754 個）**あるコマンドラインクライアント、**129 個のツールと 34 個のスコープを備えた MCP サーバー**、および **6 個のスキルを備えた A2A エージェント**が付属しています。スクリプト、ターミナル、AI エージェントはすべて同じゲートウェイを操作できます。

<a id="a-real-cli-not-just-start"></a>

### `start` だけではない、本格的な CLI

```bash
omniroute                 # ゲートウェイとダッシュボードを起動（ポート 20128）
omniroute setup           # 初回実行時のガイド付きウィザード
omniroute repl            # ターミナルでの対話型チャット（/model /combo /skill /memory）
omniroute chat "hello"    # 1 回限りのプロンプト。--file または --stdin も読み取り可能
omniroute doctor          # 設定、データベース、ポート、Node ランタイム、ネイティブ依存関係を確認
```

グローバルな `--output table|json|jsonl|csv` フラグにより、同じコマンドをスクリプトや CI から利用できます。

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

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

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="サンプルデータを使って omniroute providers list、omniroute combo list、omniroute health を実行する OmniRoute CLI のアニメーションターミナルデモ。providers、oauth、keys、combo、nodes、models、cache、compression、cost、usage、quota、health、resilience、telemetry、logs、audit、mcp、a2a、cloud、memory、skills、eval、doctor、repl、tunnel、backup、sync、webhooks、policy、pricing、translator、simulate など、91 個のトップレベルコマンドとグループが流れるティッカーとともに表示されます。"/>

</div>

<a id="connect-an-agent"></a>

### エージェントを接続する

エージェントや独自のコードから、以下のいずれかのインターフェースを通じて、ルーティング、プロバイダー、コンボ、キャッシュ、圧縮、メモリを操作できます。HTTP パスはゲートウェイによって提供され、デフォルトでは `http://localhost:20128` で利用できます。

| インターフェース           | エンドポイントまたはコマンド | 用途                                                                                         |
| -------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------- |
| stdio 経由の MCP           | `omniroute --mcp`            | Claude Desktop、Cursor、その他のローカル MCP クライアント                                    |
| Streamable HTTP 経由の MCP | `/api/mcp/stream`            | リモート MCP クライアント：129 個のツール、34 個のスコープ、すべての呼び出しを監査ログに記録 |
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

<a id="save-1595-tokens--automatically"></a>

## トークンを 15～95% 削減 — 自動的に

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### 仕組み — パイプライン、アーキテクチャ、削減量の計算

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="OmniRoute の圧縮パイプライン: 10,000 トークンのクライアントリクエストが、Session-Dedup、CCR、Lite、RTK、Responses Tool Output、Headroom、Relevance、Caveman、Aggressive、LLMLingua-2、Ultra、OmniGlyph の 13 個の組み合わせ可能なエンジンを通過し、記載された積み重ね例では約 1,080 トークンでプロバイダーに到達できます。構造化コンテンツは保持ガードとステップごとの忠実度ゲートによって保護されます。明示的に損失あり、または実験的なモードでは、対象となるコンテンツが変換される場合があります。"/>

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

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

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

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="6つの手順でOmniRouteをクイックスタートします。node --version で、22.xのNode.js 22.22.2以降、または24.x、25.x、26.xを確認します。npm install -g omnirouteを実行し、続いてomnirouteを実行します。http://localhost:20128でダッシュボードを開き、パスワードを設定してプロバイダーに接続します。API KeysでOmniRouteキーを作成し、表示されたら保存します。model autoで/v1/chat/completionsにPOSTを送信します。GET /v1/modelsで、そのキーが到達できる対象を一覧表示します。omniroute configure codexまたはomniroute run claude --model autoを実行して、コーディングツールを接続します。">

<sub><a href="../../../package.json">package.json</a>の<code>engines.node</code>に記載されたNode.jsの範囲。ダッシュボードのパスワードがない場合、セットアップ中にプロバイダーを追加できません。ツールを手動でセットアップする場合：<a href="docs/guides/CLI-INTEGRATIONS.md">CLI連携</a>。</sub>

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

<a id="more-install-methods--docker-source-pnpm-arch"></a>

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
`podman unshare` をスキップし、[トポロジー別のデータディレクトリに関するガイダンス](../../../contrib/podman/README.md#data-directory-permissions-by-topology)に従ってください。

📖 [Podman ガイド](../../../contrib/podman/README.md) — Compose ビルド、Podman Machine、
Linux/systemd Quadlet のセットアップ。

**ローカル開発**

ソースのチェックアウトで `npm ci` を実行し、その後 `npm run setup:dev` を実行してください。セットアップコマンドは、レビュー済みの開発ツールを準備し、ネイティブ依存関係を確認し、`.env` を作成または更新して、Husky フックをインストールします。`npm run dev` でアプリを起動します。

ダッシュボードを使用しないヘッドレスランタイムには、上記の Docker `base` プロファイルまたは
[Termux ガイド](docs/guides/TERMUX_GUIDE.md)を使用してください。CLI と Web ダッシュボードは 1 つのポート上で同じプロセスから提供されるため、現在、CLI 専用の個別パッケージはありません。

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute の実際の動作

<a id="video-guides"></a>

## 動画ガイド

コミュニティのクリエイターが OmniRoute に関する動画を数千本公開しています。必要な内容に合うリストを使用してください。

### セットアップ方法を見たい場合

最近の手順紹介動画です。各リンクは 2026-11-16 に YouTube の oEmbed エンドポイントで確認済みです。

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| クリエイター                                                      | 内容                                                                 | 公開日     | スナップショット時の再生回数 |
| ----------------------------------------------------------------- | -------------------------------------------------------------------- | ---------- | ---------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Claude Code 用の無料 LLM API で OmniRoute をインストールして設定する | 2026-11-04 |                       55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Claude、GPT、Gemini を OmniRoute に接続する                          | 2026-10-23 |                        1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | OmniRoute 経由で Hermes Agent を実行する（アラビア語）               | 2026-11-05 |                       12,711 |

### 最も視聴されている動画を見たい場合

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

|   # | <img width="2000" height="0" alt=""> 作成者                                      | プラットフォーム | 公開日     | 確認済み再生数 |
| --: | -------------------------------------------------------------------------------- | ---------------- | ---------- | -------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram        | 2026-07-18 |      3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram        | 2026-08-05 |      1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube          | 2026-08-21 |      1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube          | 2026-07-26 |        785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram        | 2026-07-02 |        692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok           | 2026-08-06 |        685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok           | 2026-07-29 |        620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok           | 2026-08-09 |        610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube          | 2026-07-22 |        547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts   | 2026-07-18 |        426,596 |

クリエイターのタイトルとキャプションは各自によるものです。OmniRoute が保証する範囲を超える内容が含まれている場合があります。実際に利用できる内容は、プロバイダーのクォータと規約によって決まります。

### 数字を知りたい場合

| <img width="2000" height="0" alt=""> プラットフォーム |    動画数 | 確認済み再生数 |
| ----------------------------------------------------- | --------: | -------------: |
| YouTube                                               |     2,547 |     17,527,377 |
| Instagram                                             |       680 |     18,210,203 |
| TikTok                                                |       838 |     13,668,846 |
| **合計**                                              | **4,065** | **49,406,426** |

2026-12-23 時点のスナップショット: **4,065 本のユニークな動画**（YouTube 2,547 · TikTok 838 · Instagram 680）、**49,406,426 件の確認済み再生数**、**2,505 のチャンネルとプロフィール**。重複は正規 URL に基づいて統合し、最も多い再生数を保持しています。再生数がまだ確認されていない動画は集計されていません。収集時刻はプラットフォームによって異なります。

### 動画を作成した場合

**OmniRoute について動画を作成しましたか？** リンクを添えて [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) または [discussion](https://github.com/cheaper-inference/OmniRoute/discussions) を開いてください。ここに追加します。

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# コミュニティとヘルプ

> すべてを一か所に — メンテナーをフォローしたり、コミュニティで交流したり、issue を開いたりできます。

| チャンネル                                    | 場所 / 方法                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 💼 **LinkedIn** — メンテナーをフォロー        | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                |
| 🐙 **GitHub** — リリースとヒントをフォロー    | [@diegosouzapw](https://github.com/diegosouzapw)                                                                         |
| 💬 **Discord**                                | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                   |
| ✈️ **Telegram**                               | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                   |
| 🟢 **WhatsApp — 🌍 グローバル**               | [グループに参加](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                        |
| 🟢 **WhatsApp — 🇧🇷 ブラジル**                 | [グループに参加](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                        |
| 🌍 **Web サイト**                             | [omniroute.online](https://omniroute.online)                                                                             |
| 🌍 **🌍StHub OmniRoute コミュニティ（無料）** | [portal sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                    |
| 📦 **ソースコード**                           | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                 |
| 🐛 **バグを報告**                             | [issue を開く](https://github.com/cheaper-inference/OmniRoute/issues) — `npm run system-info` の出力を添付               |
| 🤝 **貢献する**                               | [CONTRIBUTING.md](CONTRIBUTING.md) · [ブランチとリリースモデル](docs/ops/BRANCHING_MODEL.md) · `good first issue` を選択 |
| 💚 **プロジェクトを支援**                     | [支援方法 ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                          |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## 技術スタック

[`package.json`](../../../package.json) の `release/v3.8.56` で宣言されている、OmniRoute の構成技術。

<table>
  <tr><th align="left">レイヤー</th><th align="left">テクノロジー</th></tr>
  <tr><td nowrap><b>ランタイム</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code>（22.x は 22.22.2 以降、24.x から 26.x まで）。Bun 1.4.5 は一部のビルドスクリプトの実行と、ベストエフォートの互換性パス専用に固定されており、サポート対象のランタイムではありません</td></tr>
  <tr><td nowrap><b>言語</b></td><td>アプリとストリーミングエンジン（<code>src/</code> および <code>open-sse/</code>）には TypeScript 6、<code>bin/</code> の <code>omniroute</code> CLI には ES モジュール JavaScript を使用</td></tr>
  <tr><td nowrap><b>フレームワーク</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4、およびベンダー提供の Keak CI UI Kit（<code>packages/ui-kit</code>）</td></tr>
  <tr><td nowrap><b>データベース</b></td><td>better-sqlite3 による WAL ジャーナリングを使用した SQLite、ドライバーのフォールバックチェーン — <code>src/lib/db/</code> 内に 213 モジュール、281 マイグレーション</td></tr>
  <tr><td nowrap><b>メモリ</b></td><td>SQLite FTS5 の全文検索 + 型付き減衰に対応した int8 量子化ベクトル埋め込み。Qdrant はオプション</td></tr>
  <tr><td nowrap><b>スキーマ</b></td><td>Zod 4 — API コントラクトおよび MCP ツールの入出力検証</td></tr>
  <tr><td nowrap><b>プロトコル</b></td><td>MCP（stdio / SSE / Streamable HTTP、129 ツール）+ A2A v0.3（JSON-RPC 2.0 + SSE）。A2A v1.0 クライアント互換性にも対応</td></tr>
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

<a id="documentation"></a>

## ドキュメント

翻訳ファイル以外の [`docs/`](docs/) 内にあるすべての Markdown ファイルと、リポジトリ内の別の場所にあるドキュメント（コントリビューションガイド、変更履歴、パッケージの README、OpenAPI ファイル）へのリンクを以下にまとめています。検索可能なインデックスは [`docs/README.md`](../../README.md) です。66 言語への翻訳は [`docs/i18n/`](../README.md) にあります。

| 目的                                               | <img width="2000" height="0" alt=""> 最初に読む                       | 次に参照                             |
| -------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------ |
| OmniRoute を初めて使う                             | [ドキュメントインデックス](../../README.md)                           | [13 ドキュメント](#docs-start)       |
| サーバーをデプロイまたは運用する                   | [Docker ガイド](docs/guides/DOCKER_GUIDE.md)                          | [24 ドキュメント](#docs-deploy)      |
| リクエストのルーティング方法を制御する             | [Auto-Combo Engine](docs/routing/AUTO-COMBO.md)                       | [20 ドキュメント](#docs-routing)     |
| 支出とクォータを追跡する                           | [コストと支出の追跡](docs/guides/COST_TRACKING.md)                    | [10 ドキュメント](#docs-usage)       |
| 特定のプロバイダーに接続する                       | [プロバイダーリファレンス](docs/reference/PROVIDER_REFERENCE.md)      | [33 ドキュメント](#docs-providers)   |
| トークンを節約する、またはコンテキストを追加する   | [圧縮ガイド](docs/compression/COMPRESSION_GUIDE.md)                   | [11 ドキュメント](#docs-compression) |
| コーディングツールまたは omniroute CLI を使用する  | [CLI 統合](docs/guides/CLI-INTEGRATIONS.md)                           | [17 ドキュメント](#docs-cli)         |
| API に対して開発する                               | [API リファレンス](docs/reference/API_REFERENCE.md)                   | [17 ドキュメント](#docs-api)         |
| OmniRoute を拡張する、またはトラフィックを監視する | [プラグインマーケットプレイス](docs/frameworks/PLUGIN_MARKETPLACE.md) | [16 ドキュメント](#docs-extend)      |
| プロキシ経由で上流トラフィックをルーティングする   | [プロキシガイド](docs/ops/PROXY_GUIDE.md)                             | [6 ドキュメント](#docs-network)      |
| セキュリティを確認する                             | [セキュリティポリシー](SECURITY.md)                                   | [17 ドキュメント](#docs-security)    |
| コードを理解する                                   | [アーキテクチャ](docs/architecture/ARCHITECTURE.md)                   | [10 ドキュメント](#docs-internals)   |
| コントリビュートする                               | [コントリビューションガイド](CONTRIBUTING.md)                         | [25 ドキュメント](#docs-project)     |
| アセットに関するメモを探す                         | [フラグアイコン](../../assets/flags/README.md)                        | [1 ドキュメント](#docs-records)      |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### OmniRoute を初めて使う場合

インストールして最初のプロバイダーに接続し、ダッシュボードについて学びます。テーマ: **はじめに**。

| ドキュメント                                                        | <img width="2000" height="0" alt=""> このドキュメントで分かること                      | ファイル                                   |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| [ドキュメントインデックス](../../README.md)                         | ドキュメント全体を目的別に分類した、ナビゲーション可能なインデックス                   | `docs/README.md`                           |
| [クイックスタートガイド](docs/getting-started/QUICK-START.md)       | インストールし、利用可能なプロバイダーに接続して、IDE を OmniRoute に接続する          | `docs/getting-started/QUICK-START.md`      |
| [プロバイダーガイド](docs/getting-started/PROVIDERS-GUIDE.md)       | プロバイダーとは何か、AI モデルを OmniRoute に接続する方法                             | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [無料ティアガイド](docs/getting-started/FREE-TIERS-GUIDE.md)        | プロバイダーの無料アクセスの仕組みと、責任を持って組み合わせる方法                     | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Auto-Combo ガイド](docs/getting-started/AUTO-COMBO-GUIDE.md)       | リクエストごとに OmniRoute にモデルを選択させる方法の初心者向け入門                    | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Web Cookie プロバイダー](docs/getting-started/WEB-COOKIE-GUIDE.md) | API キーの代わりに、既存のブラウザーセッションを使用して AI サービスを利用する方法     | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [セルフホストガイド](../../getting-started/SELF_HOST_GUIDE.md)      | Docker Compose を使用した 5 分でできるセルフホスト型デプロイ                           | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [ユーザーガイド](docs/guides/USER_GUIDE.md)                         | プロバイダー、コンボ、CLI 統合、デプロイ                                               | `docs/guides/USER_GUIDE.md`                |
| [セットアップガイド](docs/guides/SETUP_GUIDE.md)                    | すべてのインストール方法、CLI ツールの設定、MCP/A2A のセットアップ、タイムアウトの調整 | `docs/guides/SETUP_GUIDE.md`               |
| [機能ギャラリー](docs/guides/FEATURES.md)                           | ダッシュボードのすべてのセクションを視覚的に紹介                                       | `docs/guides/FEATURES.md`                  |
| [ティア](docs/guides/TIERS.md)                                      | ルーティングのためにプロバイダーを 3 つの経済ティアに分類する方法                      | `docs/guides/TIERS.md`                     |
| [トラブルシューティング](docs/guides/TROUBLESHOOTING.md)            | インストール時の警告を含む、一般的な問題とその解決方法                                 | `docs/guides/TROUBLESHOOTING.md`           |
| [アンインストールガイド](docs/guides/UNINSTALL.md)                  | すべてのインストール方法に対応した、クリーンな削除                                     | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### サーバーをデプロイまたは運用する場合

ノートパソコン、VPS、コンテナプラットフォーム、またはスマートフォンで OmniRoute を実行し、設定します。テーマ: **インストール、デプロイ、設定**。

| <img width="2000" height="0" alt=""> ドキュメント                   | 回答する内容                                                                                 | ファイル                                  |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Docker ガイド](docs/guides/DOCKER_GUIDE.md)                        | Docker の実行、Compose プロファイル、Caddy HTTPS、トンネル、イメージタグ                     | `docs/guides/DOCKER_GUIDE.md`             |
| [Podman ガイド](../../../contrib/podman/README.md)                  | Podman compose と Quadlet の systemd 統合、SELinux に関する注意事項                          | `contrib/podman/README.md`                |
| [ヘッドレス Linux VPS バンドル](../../../contrib/vps/README.md)     | デスクトップなしで Linux VPS 上で公開済みサーバーイメージを実行する方法                      | `contrib/vps/README.md`                   |
| [Windows ヘルパー](../../../contrib/windows/README.md)              | Windows のソースチェックアウトから OmniRoute を実行するダブルクリック用スクリプト            | `contrib/windows/README.md`               |
| [VM デプロイ](docs/ops/VM_DEPLOYMENT_GUIDE.md)                      | VM + nginx + Cloudflare によるエンドツーエンドのデプロイ                                     | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Fly.io デプロイ](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)              | 永続ストレージを使用して Fly.io にデプロイする方法                                           | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Kubernetes デプロイ](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)     | k3s と k8s 用の Kustomize オーバーレイ、および Helm チャート                                 | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [ヘッドレスモード](../../guides/HEADLESS.md)                        | ダッシュボードなしで `/v1/*` プロキシのみを実行する方法                                      | `docs/guides/HEADLESS.md`                 |
| [Electron デスクトップガイド](docs/guides/ELECTRON_GUIDE.md)        | Windows、macOS、Linux 用のデスクトップアプリ                                                 | `docs/guides/ELECTRON_GUIDE.md`           |
| [Electron アプリのソース](../../../electron/README.md)              | デスクトップラッパーのビルドとパッケージ化の方法                                             | `electron/README.md`                      |
| [Termux ガイド](docs/guides/TERMUX_GUIDE.md)                        | Android 上で OmniRoute をヘッドレスサーバーとして実行する方法                                | `docs/guides/TERMUX_GUIDE.md`             |
| [PWA ガイド](docs/guides/PWA_GUIDE.md)                              | ダッシュボードをプログレッシブウェブアプリとしてインストールする方法                         | `docs/guides/PWA_GUIDE.md`                |
| [ローカル Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)     | ホスト上で Ollama を実行しながら Docker 内で OmniRoute を使用する方法                        | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)          | Docker Model Runner をローカルプロバイダーとして使用する方法                                 | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [ブラウザーログインコンテナ](../../../docker/vnc-browser/README.md) | 対話型ウェブログインが必要なプロバイダー用の分離されたブラウザー                             | `docker/vnc-browser/README.md`            |
| [リモートモード](docs/guides/REMOTE-MODE.md)                        | スコープ付きトークンを使用して、ノートパソコンの CLI からリモートの OmniRoute を操作する方法 | `docs/guides/REMOTE-MODE.md`              |
| [トンネルガイド](docs/ops/TUNNELS_GUIDE.md)                         | トンネルを介してローカルサーバーを一般公開する方法                                           | `docs/ops/TUNNELS_GUIDE.md`               |
| [Redis 本番設定](docs/ops/REDIS_PRODUCTION_CONFIG.md)               | キャッシュ、アフィニティ、マルチインスタンス構成用のオプションの Redis                       | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [データベースガイド](docs/ops/DATABASE_GUIDE.md)                    | スキーマ、マイグレーション、データベース操作                                                 | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite ランタイム](docs/ops/SQLITE_RUNTIME.md)                     | 起動時に SQLite ドライバーが解決される仕組み                                                 | `docs/ops/SQLITE_RUNTIME.md`              |
| [環境変数](docs/reference/ENVIRONMENT.md)                           | すべての `.env` 変数とそのデフォルト                                                         | `docs/reference/ENVIRONMENT.md`           |
| [機能フラグ](docs/reference/FEATURE_FLAGS.md)                       | ランタイムの切り替えと変更方法                                                               | `docs/reference/FEATURE_FLAGS.md`         |
| [管理認証](docs/guides/MANAGEMENT-AUTH.md)                          | 管理ルートを認証できる 4 つの認証情報ファミリー                                              | `docs/guides/MANAGEMENT-AUTH.md`          |
| [i18n ガイド](docs/guides/I18N.md)                                  | 67 言語のサポート、翻訳ワークフロー、RTL                                                     | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### リクエストのルーティング方法を制御したい場合

コンボ、ストラテジー、フォールバック、3 つのレジリエンスメカニズム。テーマ: **ルーティング、コンボ、レジリエンス**。

| <img width="2000" height="0" alt=""> ドキュメント                         | 回答する内容                                                                     | ファイル                                        |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------- |
| [自動コンボエンジン](docs/routing/AUTO-COMBO.md)                          | スコアリング要因、戦略、モードパック、自己修復                                   | `docs/routing/AUTO-COMBO.md`                    |
| [サブスクリプション優先ルーティング](docs/routing/SUBSCRIPTION_LADDER.md) | 有料接続よりも、プランに含まれる接続を優先                                       | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                      | 検証可能な無料ではないターゲットを拒否                                           | `docs/routing/STRICT_ZERO_COST.md`              |
| [クォータ共有エンジン](docs/routing/QUOTA_SHARE.md)                       | 共有アカウントの時間ベースのクォータをキー間で分割                               | `docs/routing/QUOTA_SHARE.md`                   |
| [APIキー接続の優先設定](../../routing/API_KEY_CONNECTION_PREFERENCE.md)   | 各プロジェクトを独自のプライマリアカウントにフォールバック付きでルーティング     | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [モデル公開の許可／拒否リスト](docs/routing/MODEL_EXPOSURE_LIST.md)       | `/v1/models` で公開するモデルを選定                                              | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [モデルインテリジェンス](../../routing/MODEL_INTELLIGENCE.md)             | ルーティングで使用される、コミュニティ提供のELO品質シグナル                      | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [推論ルーティング](docs/routing/REASONING_ROUTING.md)                     | 推論要件に基づいてルーティングするルール                                         | `docs/routing/REASONING_ROUTING.md`             |
| [推論リプレイ](docs/routing/REASONING_REPLAY.md)                          | 後続ターンで推論内容を必要とするプロバイダーに対して、推論内容を再生             | `docs/routing/REASONING_REPLAY.md`              |
| [決定論的ルーティング](../../routing/DETERMINISTIC_ROUTING.md)            | セルフホストエントリ向けの決定論的な戦略                                         | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [セルフホストOpenAIエントリ](../../routing/SELF_HOSTED_OPENAI_ENTRY.md)   | `/v1/chat/completions` を独自のOpenAI互換サーバーにルーティング                  | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [有効な空ターン](../../routing/EMPTY_TURNS.md)                            | 表示テキストのないアシスタントターンを保持する方法                               | `docs/routing/EMPTY_TURNS.md`                   |
| [カオスモード](docs/guides/CHAOS-MODE.md)                                 | 1つのタスクを複数のプロバイダーに同時に送信                                      | `docs/guides/CHAOS-MODE.md`                     |
| [思考予算](docs/guides/THINKING_BUDGET.md)                                | プロバイダーに送信する途中で、クライアントの思考および推論パラメーターを書き換え | `docs/guides/THINKING_BUDGET.md`                |
| [レジリエンスガイド](docs/architecture/RESILIENCE_GUIDE.md)               | サーキットブレーカー、接続クールダウン、モデルのロックアウト                     | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [適応型ルーティング](docs/architecture/ADAPTIVE_ROUTING.md)               | ルーティングイベント、品質フィードバック、説明可能性                             | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [受付レーン](docs/architecture/admission-lanes.md)                        | 2つのレーンシステム、それぞれのゲート、報告先                                    | `docs/architecture/admission-lanes.md`          |
| [ルーティングポリシー](docs/OMNIROUTE_ROUTING_POLICY.md)                  | 割り当て、ヘルス、クォータ、レイテンシーのルールを適用する順序                   | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [プロバイダーフェイルオーバー](docs/OMNIROUTE_PROVIDER_FAILOVER.md)       | リトライの判断前に障害を分類する方法                                             | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [割り当てハンドオフ](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                | 割り当てとプロバイダーのクォータの違い                                           | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### 支出とクォータを追跡したい場合

コスト見積もり、クォータ追跡、チーム予算、無料ティアのデータ。対象：**使用量、クォータ、コスト**。

| <img width="2000" height="0" alt=""> ドキュメント                                | 回答する内容                                                            | ファイル                                   |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| [コストと支出の追跡](docs/guides/COST_TRACKING.md)                               | リクエストコストの推定、記録、報告方法                                  | `docs/guides/COST_TRACKING.md`             |
| [使用量、クォータ、支出](docs/guides/USAGE_QUOTA_GUIDE.md)                       | 使用量分析、クォータカード、キーごとの制限                              | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [チームのコストセンター](../../guides/TEAM_COST_CENTERS.md)                      | 共有予算で、キーを1つの請求担当者の下にグループ化する方法               | `docs/guides/TEAM_COST_CENTERS.md`         |
| [キーテンプレート](../../guides/KEY-TEMPLATES.md)                                | 再利用可能で、シークレットを含まないAPIキー設定のスナップショット       | `docs/guides/KEY-TEMPLATES.md`             |
| [キャッシュ済み入力のレポート](../../ops/CACHED_INPUT_REPORTING.md)              | キャッシュから読み取られたトークンが分析に表示される方法                | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [クォータテレメトリー](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                        | プロバイダーのクォータテレメトリーとアカウンティングの違い              | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [無料ティアと無料トークン予算](docs/reference/FREE_TIERS.md)                     | 公開されたクォータを持つ34のプールと、無料アクセス可能な369のカタログ行 | `docs/reference/FREE_TIERS.md`             |
| [無料プロバイダーランキング](docs/guides/FREE_PROVIDER_RANKINGS.md)              | 無料プロバイダーのArena ELOランキングと実トラフィックでの信頼性         | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [モニタリングと可観測性](docs/ops/MONITORING_GUIDE.md)                           | ヘルスエンドポイント、メトリクス、ログ                                  | `docs/ops/MONITORING_GUIDE.md`             |
| [モニタリングとコストのナビゲーション](docs/architecture/MONITORING_SECTIONS.md) | モニタリングページとコストページの構成                                  | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### 特定のプロバイダーに接続する場合

プロバイダーカタログと、特別な設定が必要なプロバイダー向けのガイド。対象: **プロバイダー**。

| <img width="2000" height="0" alt=""> ドキュメント                                | 回答する内容                                                                          | ファイル                                           |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| [プロバイダーリファレンス](docs/reference/PROVIDER_REFERENCE.md)                 | 登録済みのすべてのプロバイダーを生成したカタログ                                      | `docs/reference/PROVIDER_REFERENCE.md`             |
| [削除されたプロバイダー](docs/reference/REMOVED_PROVIDERS.md)                    | オペレーターの要求により削除されたプロバイダー                                        | `docs/reference/REMOVED_PROVIDERS.md`              |
| [プロバイダープラグインマニフェスト](docs/reference/PROVIDER_PLUGIN_MANIFEST.md) | JSONで安全に扱えるプロバイダー機能マニフェスト                                        | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                            | Claude Codeアカウントを通じてClaudeモデルを提供する方法                               | `docs/providers/CLAUDE_CODE.md`                    |
| [Claude Codeセットアップトークン](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)    | `claude setup-token`トークンで接続する方法                                            | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                       | 認証済みのclaude.aiセッションを通じたOpenAI形式のリクエスト                           | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                             | ChatGPT Webを通じてCodex Responsesのターンを中継する方法                              | `docs/providers/CHATGPT_WEB.md`                    |
| [ChatGPT Web永続CDPプロファイル](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md)     | 永続的なChrome DevToolsプロファイルを再利用する方法                                   | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Codex App-Serverプロバイダー](docs/guides/CODEX-APP-SERVER-PROVIDER.md)         | OmniRouteを通じてOpenAI Codexを使用する2つの方法                                      | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                              | 実験的なCopilotプロバイダーとそのポリシー上の注意点                                   | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                          | Microsoft 365 Copilotを通じたOpenAI形式のリクエスト                                   | `docs/providers/COPILOT-M365.md`                   |
| [Cursor APIキーとCLI](docs/providers/CURSOR-API-KEY-AND-CLI.md)                  | IDEセッションなしでCursorをOmniRouteの背後に置く方法                                  | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Docker上のCursor](docs/providers/CURSOR-DOCKER.md)                              | OmniRouteをコンテナで実行する場合のCursorプロバイダーのセットアップ                   | `docs/providers/CURSOR-DOCKER.md`                  |
| [Cursor画像生成](docs/providers/CURSOR_IMAGE.md)                                 | `/v1/images/generations`でCursorのプラン画像を利用する方法                            | `docs/providers/CURSOR_IMAGE.md`                   |
| [Docker上のZed](docs/providers/ZED-DOCKER.md)                                    | OmniRouteをコンテナで実行する場合のZedアカウントのインポート                          | `docs/providers/ZED-DOCKER.md`                     |
| [Antigravityのオンボーディング](docs/guides/ANTIGRAVITY-ONBOARDING.md)           | Google One AI (Antigravity)アカウントに接続する方法                                   | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Kiroのセットアップ](docs/guides/KIRO_SETUP.md)                                  | Kiro (AWSホストのコーディングアシスタント)アカウントを追加する方法                    | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                     | AgentRouterのAnthropic互換リレーをセットアップする方法                                | `docs/providers/AGENTROUTER.md`                    |
| [AlibabaとQwenのファミリー](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)    | AlibabaとQwenのプロバイダーファミリーがどのように分割されているか                     | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                              | ChatPlaygroundのAzure、LMSYS、Perplexityエンドポイントを通じてルーティングする方法    | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                    | 外部ホスト型のOpenAI互換ゲートウェイ                                                  | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                  | 管理対象のMiniMaxサブスクリプションゲートウェイを通じてチャットをルーティングする方法 | `docs/providers/MINIMAX_CODE.md`                   |
| [ReplicateとCerebrium](../../providers/REPLICATE-CEREBRIUM.md)                   | Free-LLMディレクトリから追加されたチャットプロバイダー                                | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Grok Build OAuthメディア](../../providers/grok-cli-media.md)                    | Grok Build接続を通じて画像、動画、音声を利用する方法                                  | `docs/providers/grok-cli-media.md`                 |
| [Grok画像生成](../../guides/GROK_IMAGES.md)                                      | `/v1/images/generations`でGrok画像を利用する方法                                      | `docs/guides/GROK_IMAGES.md`                       |
| [ZCode画像入力](../../ops/ZCODE_IMAGES.md)                                       | ZCodeエグゼキューター用のネイティブ画像ブロック                                       | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                               | OmniRoute の Anthropic エンドポイント経由で実際の Claude Code ランタイムを実行        | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [fal ネイティブ API](../../integrations/FAL_NATIVE.md)                           | オプトイン方式の fal マルチモーダルモデル API                                         | `docs/integrations/FAL_NATIVE.md`                  |
| [カスタム JSON API ノード](docs/guides/CUSTOM_JSON_API.md)                       | OpenAI 形式に対応していない JSON エンドポイントに接続                                 | `docs/guides/CUSTOM_JSON_API.md`                   |
| [CSV または JSON からプロバイダーをインポート](docs/providers/CSV-IMPORT.md)     | 1 つのファイルから多数の API キー接続を作成                                           | `docs/providers/CSV-IMPORT.md`                     |
| [ブラウザーセッション同期拡張機能](../../guides/SESSION-SYNC-EXTENSION.md)       | Web プロバイダーのセッションを同期状態に維持                                          | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [セッション同期拡張機能のソース](../../../contrib/session-sync/README.md)        | セッション Cookie を同期する Chrome 拡張機能およびループバックブリッジ                | `contrib/session-sync/README.md`                   |
| [カスタムモデルを検証](../../guides/MODEL-VALIDATION.md)                         | モデルを追加する前に `omniroute models test-add` を実行                               | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### トークンを節約したい場合、またはコンテキストを追加したい場合

プロンプト圧縮エンジン、コンテキストソース、永続メモリ。対象: **圧縮、コンテキスト、メモリ**。

| <img width="2000" height="0" alt=""> ドキュメント                       | 回答する内容                                                                            | ファイル                                         |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [圧縮ガイド](docs/compression/COMPRESSION_GUIDE.md)                     | モード、トリガー、プロアクティブ圧縮パイプライン                                        | `docs/compression/COMPRESSION_GUIDE.md`          |
| [圧縮エンジン](docs/compression/COMPRESSION_ENGINES.md)                 | エンジンのコントラクト、積み重ね可能なパイプライン、ダッシュボード/API/MCP のサーフェス | `docs/compression/COMPRESSION_ENGINES.md`        |
| [RTK 圧縮](docs/compression/RTK_COMPRESSION.md)                         | コマンド出力の圧縮、フィルター、未加工出力の復元                                        | `docs/compression/RTK_COMPRESSION.md`            |
| [圧縮ルール形式](docs/compression/COMPRESSION_RULES_FORMAT.md)          | Caveman および RTK 用の JSON ルールパックのスキーマ                                     | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [圧縮言語パック](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)        | 言語検出および Caveman ルールパックの作成                                               | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [圧縮の拡張](docs/compression/EXTENDING_COMPRESSION.md)                 | 独自のエンジンまたはステップをパイプラインに追加                                        | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [委任コンテキスト編集](docs/compression/CONTEXT_EDITING.md)             | Anthropic に委任された Claude 専用のコンテキスト管理                                    | `docs/compression/CONTEXT_EDITING.md`            |
| [メモリ](docs/frameworks/MEMORY.md)                                     | FTS5 とベクトルを使用した永続的な会話メモリ                                             | `docs/frameworks/MEMORY.md`                      |
| [ローカルコーパスコンテキスト](docs/frameworks/LOCAL_CORPUS_CONTEXT.md) | 承認済みの 1 つのディレクトリにあるテキストファイルをコンテキストとして公開             | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Notion コンテキスト](docs/frameworks/NOTION_CONTEXT.md)                | Notion ワークスペースをコンテキストソースとして使用                                     | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Obsidian コンテキスト](docs/frameworks/OBSIDIAN_CONTEXT.md)            | Obsidian ボールトをコンテキストソースとして使用                                         | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### コーディングツールまたは omniroute CLI を使用する場合

コーディング CLI とエディターを設定し、`omniroute` コマンドを使用します。対象: **CLI ツールとコーディングエージェント**。

| <img width="2000" height="0" alt=""> ドキュメント                                 | 回答する内容                                                                | ファイル                                      |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------- |
| [CLI 統合](docs/guides/CLI-INTEGRATIONS.md)                                       | サポートされている各ツールの `setup-*`、`configure`、`run`                  | `docs/guides/CLI-INTEGRATIONS.md`             |
| [CLI ツールリファレンス](docs/reference/CLI-TOOLS.md)                             | コーディング CLI とエディターのツールごとのセットアップに関する注意事項     | `docs/reference/CLI-TOOLS.md`                 |
| [Claude Code の設定](docs/guides/CLAUDE-CODE-CONFIGURATION.md)                    | Claude Code の接続先としてローカルまたはリモートの OmniRoute を指定する方法 | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Codex CLI の設定](docs/guides/CODEX-CLI-CONFIGURATION.md)                        | OmniRoute をバックエンドとして Codex CLI を使用する方法                     | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [OpenCode 統合](docs/frameworks/OPENCODE.md)                                      | OpenCode が OmniRoute のカタログを読み取る方法                              | `docs/frameworks/OPENCODE.md`                 |
| [OpenCode v2 プラグイン](docs/guides/OPENCODE-V2-PLUGIN.md)                       | `@omniroute/opencode-plugin-v2` のインストールと設定                        | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [opencode-plugin-v2 パッケージ](../../../@omniroute/opencode-plugin-v2/README.md) | OpenCode v2 プラグインのパッケージ README                                   | `@omniroute/opencode-plugin-v2/README.md`     |
| [opencode-plugin パッケージ](../../../@omniroute/opencode-plugin/README.md)       | OpenCode v1 プラグインのパッケージ README                                   | `@omniroute/opencode-plugin/README.md`        |
| [opencode-provider パッケージ](../../../@omniroute/opencode-provider/README.md)   | OpenCode 用の従来の設定ジェネレーター                                       | `@omniroute/opencode-provider/README.md`      |
| [OpenCode セッション ID](../../reference/OPENCODE-SESSION-IDENTITY.md)            | OpenCode の会話 ID がターンをまたいで保持される仕組み                       | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)               | VS Code のネイティブ Copilot Chat ピッカーで OmniRoute モデルを使用する方法 | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                    | CLI 用のコピー専用ダッシュボードコンパニオン                                | `docs/guides/CLI-COMPANION.md`                |
| [CLI モデルカタログ](../../guides/CLI-MANUAL-MODELS.md)                           | CLI からカタログを読み取り、手動モデルメタデータを管理する方法              | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [CLI 起動コントラクト](docs/guides/CLI-LAUNCH-CONTRACTS.md)                       | CLI ID、起動、設定の共有マニフェスト                                        | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [CLI スモークテスト](../../guides/CLI-SMOKE-TESTS.md)                             | インストール済みコーディング CLI 用の分離されたハーネス                     | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [CLI 設定プレビュー](../../security/CLI-CONFIGURATION.md)                         | 設定のプレビューと書き込みが承認される仕組み                                | `docs/security/CLI-CONFIGURATION.md`          |
| [CLI マシン ID トークン](docs/security/CLI_TOKEN.md)                              | CLI コマンドがローカル管理 API に対して認証する方法                         | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### API に対して構築する場合

HTTP API、OpenAPI、MCP、A2A、ACP、クラウドエージェント。対象: **API とエージェントプロトコル**。

| <img width="2000" height="0" alt=""> ドキュメント                         | 回答する内容                                                           | ファイル                                   |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| [API リファレンス](docs/reference/API_REFERENCE.md)                       | パブリックな `/v1` サーフェスと、最もよく使用される管理エンドポイント  | `docs/reference/API_REFERENCE.md`          |
| [OpenAPI 仕様](../../openapi.yaml)                                        | 機械可読な OpenAPI 3.1 仕様                                            | `docs/openapi.yaml`                        |
| [OpenAI 互換性](../../reference/OPENAI_COMPATIBILITY.md)                  | `/v1` の OpenAI 形式クライアント API                                   | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Embeddings 運用手順](docs/reference/EMBEDDINGS.md)                       | `POST /v1/embeddings` の運用メモ                                       | `docs/reference/EMBEDDINGS.md`             |
| [クイックスタートのコード例](../../../examples/quickstart/README.md)      | そのままコピーして貼り付けられる Python、Node.js、PHP、cURL スクリプト | `examples/quickstart/README.md`            |
| [Relay バックエンド戦略](docs/reference/RELAY_BACKEND_STRATEGY.md)        | `/api/v1/relay/chat/completions` の 3 つの Relay モード                | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Relay のトラブルシューティング](docs/reference/RELAY_TROUBLESHOOTING.md) | Vercel、Deno、Cloudflare の Relay に関する問題                         | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [MCP Server ガイド](docs/frameworks/MCP-SERVER.md)                        | インストール、トランスポート、129 個のツールリファレンス               | `docs/frameworks/MCP-SERVER.md`            |
| [MCP サーバー README](../../../open-sse/mcp-server/README.md)             | MCP ツール、IDE 設定、Python/TS/Go クライアント                        | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                    | ドキュメントから Markdown への MCP サーバー統合                        | `docs/integrations/MARKITDOWN_MCP.md`      |
| [統合機能インデックス](../../integrations/README.md)                      | OmniRoute と統合する外部サービスとツール                               | `docs/integrations/README.md`              |
| [A2A Server ガイド](docs/frameworks/A2A-SERVER.md)                        | エージェントカード、タスク、スキル、ストリーミング                     | `docs/frameworks/A2A-SERVER.md`            |
| [A2A Server README](../../../src/lib/a2a/README.md)                       | JSON-RPC 2.0 プロトコル、スキル、タスク管理                            | `src/lib/a2a/README.md`                    |
| [エージェントプロトコルガイド](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md)  | A2A、ACP、またはクラウドエージェントを使用するタイミング               | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                             | Agent Client Protocol レジストリと CLI ランチャー                      | `docs/frameworks/ACP.md`                   |
| [クラウドエージェント](docs/frameworks/CLOUD_AGENT.md)                    | Codex Cloud、Cursor、Devin、Jules のオーケストレーション               | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                             | IDE エージェントの HTTPS トラフィックを OmniRoute 経由で再ルーティング | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### OmniRoute を拡張したい場合、またはそのトラフィックを監視したい場合

プラグイン、スキル、組み込みサービス、Webhook、エクスポート、スタジオ。対象: **拡張と監視**。

| <img width="2000" height="0" alt=""> ドキュメント                       | 回答する内容                                                     | ファイル                                 |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------- |
| [プラグインマーケットプレイス](docs/frameworks/PLUGIN_MARKETPLACE.md)   | 自己完結型サーバープラグインとそのインストール方法               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [CLI プラグインシステム](docs/frameworks/PLUGINS.md)                    | `omniroute-cmd-*` プラグインによる `omniroute` CLI の拡張        | `docs/frameworks/PLUGINS.md`             |
| [プラグイン SDK](docs/frameworks/PLUGIN_SDK.md)                         | プラグイン API リファレンス                                      | `docs/frameworks/PLUGIN_SDK.md`          |
| [Langfuse プラグインの例](../../../examples/plugins/langfuse/README.md) | ルーティングされたすべての completion の Langfuse トレースを出力 | `examples/plugins/langfuse/README.md`    |
| [Skills フレームワーク](docs/frameworks/SKILLS.md)                      | モデルとオペレーター向けの再利用可能な機能                       | `docs/frameworks/SKILLS.md`              |
| [Agent Skills カタログ](docs/frameworks/AGENT-SKILLS.md)                | エージェントに OmniRoute の使い方を教える SKILL.md ファイル      | `docs/frameworks/AGENT-SKILLS.md`        |
| [組み込みサービス](docs/frameworks/EMBEDDED-SERVICES.md)                | OmniRoute がインストールして監視するサイドカーツール             | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [ルーターのバックエンド](docs/architecture/ROUTER_BACKENDS.md)          | ネイティブ、Bifrost、CLIProxy などのバックエンドのコントラクト   | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Webhook](docs/frameworks/WEBHOOKS.md)                                  | プラットフォームイベントに対する HTTP Webhook                    | `docs/frameworks/WEBHOOKS.md`            |
| [ログエクスポート](docs/frameworks/LOG-EXPORT.md)                       | 呼び出しログを分析ストアへ継続的にエクスポート                   | `docs/frameworks/LOG-EXPORT.md`          |
| [Evals](docs/frameworks/EVALS.md)                                       | ルーティングとモデル品質のベンチマーク                           | `docs/frameworks/EVALS.md`               |
| [トラフィックインスペクター](docs/frameworks/TRAFFIC_INSPECTOR.md)      | LLM 対応 HTTPS トラフィックデバッガー                            | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Playground Studio](docs/frameworks/PLAYGROUND_STUDIO.md)               | ダッシュボードのプレイグラウンド                                 | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Search Tools Studio](docs/frameworks/SEARCH_TOOLS_STUDIO.md)           | Web 検索と取得のプロバイダーを 1 つにまとめたスタジオ            | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | オプトイン方式の署名付き無料モデルカタログオーバーレイ           | `docs/frameworks/RADAR.md`               |
| [ゲーミフィケーション](docs/frameworks/GAMIFICATION.md)                 | ローカル XP、連続記録、リーダーボード                            | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### 上流トラフィックをプロキシ経由でルーティングする場合

送信プロキシ、プロキシプール、イグレス制御。テーマ: **プロキシとネットワーク**。

| <img width="2000" height="0" alt=""> ドキュメント                    | 回答する内容                                                     | ファイル                             |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------ |
| [プロキシガイド](docs/ops/PROXY_GUIDE.md)                            | 上流トラフィック向けの HTTP、HTTPS、SOCKS5 プロキシ              | `docs/ops/PROXY_GUIDE.md`            |
| [名前付き一括プロキシインポート](../../ops/PROXY_BULK_IMPORT.md)     | 名前付きプロキシを一度に多数貼り付ける                           | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [プロキシペイロードトラフィック](../../ops/PROXY_PAYLOAD_TRAFFIC.md) | プロキシごとのアップロードおよびダウンロードペイロードカウンター | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [ローカル proxy-core の設定](../../routing/PROXY_CORE_CONFIG.md)     | サブスクリプションからローカルコア設定を生成する                 | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [無料プロキシ API](docs/reference/FREE_PROXIES_API.md)               | 厳選された無料プロキシプールとその API                           | `docs/reference/FREE_PROXIES_API.md` |
| [イグレス IP ファミリーポリシー](docs/security/EGRESS_POLICY.md)     | プロキシごとに IPv4 または IPv6 を強制する                       | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### セキュリティをレビューする場合

認証、ガードレール、ハードニング、サプライチェーン。テーマ: **セキュリティとコンプライアンス**。

| <img width="2000" height="0" alt=""> ドキュメント                       | 回答する内容                                                   | ファイル                                  |
| ----------------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------- |
| [セキュリティポリシー](SECURITY.md)                                     | 脆弱性の報告とサポート対象バージョン                           | `SECURITY.md`                             |
| [ガードレール](docs/security/GUARDRAILS.md)                             | PII、プロンプトインジェクション、モダリティのガードレール      | `docs/security/GUARDRAILS.md`             |
| [推論認証の方針](../../security/INFERENCE_AUTH_POSTURE.md)              | `/v1/models` と推論エンドポイントのゲート方法                  | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [認可ガイド](docs/architecture/AUTHZ_GUIDE.md)                          | ルート対応のフェイルクローズ認可パイプライン                   | `docs/architecture/AUTHZ_GUIDE.md`        |
| [ルートガードの階層](docs/security/ROUTE_GUARD_TIERS.md)                | 管理ルートに対する3つの保護階層                                | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                             | クライアント API 用の Microsoft Entra ID トークン              | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                           | レスポンスを読み取れるブラウザーオリジン                       | `docs/security/CORS.md`                   |
| [コンプライアンスと監査](docs/security/COMPLIANCE.md)                   | 管理者操作およびプロバイダー操作の監査記録                     | `docs/security/COMPLIANCE.md`             |
| [ステルスガイド](docs/security/STEALTH_GUIDE.md)                        | TLS とヘッダーフィンガープリントの処理                         | `docs/security/STEALTH_GUIDE.md`          |
| [MITM TPROXY 復号](docs/security/MITM-TPROXY-DECRYPT.md)                | プロキシ設定を無視する CLI の透過的キャプチャ                  | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [BAN 検出](docs/security/BAN_DETECTION.md)                              | 上流エラーからアカウントの BAN を検出                          | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                     | agentrouter 上流におけるキーワードベースのコンテンツフィルター | `docs/security/AGENTROUTER_WAF.md`        |
| [エラーのサニタイズ](docs/security/ERROR_SANITIZATION.md)               | スタックトレースがレスポンスに含まれないようにする             | `docs/security/ERROR_SANITIZATION.md`     |
| [公開認証情報](docs/security/PUBLIC_CREDS.md)                           | 公開上流 OAuth 値の埋め込み方法                                | `docs/security/PUBLIC_CREDS.md`           |
| [サプライチェーン](docs/security/SUPPLY_CHAIN.md)                       | npm と Docker の来歴および完全性ゲート                         | `docs/security/SUPPLY_CHAIN.md`           |
| [Socket.dev の調査結果](docs/security/SOCKET_DEV_FINDINGS.md)           | サプライチェーンに関する調査結果へのメンテナーの証明           | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [LTS セキュリティベースライン](../../security/LTS_SECURITY_BASELINE.md) | v3.9.x LTS 系列に向けたセキュリティ準備                        | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### コードを理解したい場合

システムの構成と変更方法について説明します。テーマ：**アーキテクチャと内部構造**。

| <img width="2000" height="0" alt=""> ドキュメント                          | 回答する内容                                         | ファイル                                            |
| -------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------- |
| [アーキテクチャ](docs/architecture/ARCHITECTURE.md)                        | システムアーキテクチャ、データフロー、内部構造       | `docs/architecture/ARCHITECTURE.md`                 |
| [コードベースドキュメント](docs/architecture/CODEBASE_DOCUMENTATION.md)    | リポジトリに存在するものの概要                       | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [リポジトリマップ](docs/architecture/REPOSITORY_MAP.md)                    | コードの各部分が存在する場所                         | `docs/architecture/REPOSITORY_MAP.md`               |
| [open-sse アーキテクチャ](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)        | ストリーミングエンジンのワークスペース               | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [変更シナリオ](../../architecture/MODIFICATION_SCENARIOS.md)               | 一般的な変更の手順別レシピ                           | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [デザインシステム](docs/architecture/DESIGN_SYSTEM.md)                     | ビジュアルアイデンティティとベンダー提供の UI キット | `docs/architecture/DESIGN_SYSTEM.md`                |
| [永続化境界 ADR](docs/architecture/persistence-backend-boundary.md)        | `src/lib/db/` の背後で差し替え可能な永続化           | `docs/architecture/persistence-backend-boundary.md` |
| [クラスターに関する決定](docs/architecture/cluster-decisions.md)           | オプションのサイドカープロファイルに関する提案       | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute と代替製品の比較](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md) | 他のオープンソースルーターとの機能比較               | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [図](../../diagrams/README.md)                                             | Mermaid ソースとエクスポートされた SVG               | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### 貢献したい場合

作業をプロジェクトに取り込む方法とリリースの作成方法について説明します。テーマ：**コントリビューション、品質、リリース**。

| <img width="2000" height="0" alt=""> ドキュメント                      | 回答する内容                                               | ファイル                                         |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| [コントリビュート](CONTRIBUTING.md)                                    | 開発環境のセットアップとガイドライン                       | `CONTRIBUTING.md`                                |
| [行動規範](CODE_OF_CONDUCT.md)                                         | コントリビューター規約                                     | `CODE_OF_CONDUCT.md`                             |
| [変更履歴](CHANGELOG.md)                                               | バージョンごとのリリース履歴                               | `CHANGELOG.md`                                   |
| [ロードマップ](../../../ROADMAP.md)                                    | v3.9.0 LTS 以降を含む予定マイルストーン                    | `ROADMAP.md`                                     |
| [開発者環境](docs/DEVELOPER-ENVIRONMENT.md)                            | 開発中のローカル `.env` の動作とシークレット               | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [コントリビューションの最短経路](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) | PR のための最小限で信頼性の高い開発ループ                  | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [ブランチ戦略とリリースモデル](docs/ops/BRANCHING_MODEL.md)            | PR のマージ先、および `main` とタグの意味                  | `docs/ops/BRANCHING_MODEL.md`                    |
| [Worktree の分離](../../ops/WORKTREE_ISOLATION.md)                     | タスクごとに 1 つの worktree とブランチを使用              | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [厳格なルール](../../ops/HARD_RULES_DETAIL.md)                         | プロジェクトの厳格なルールの全文と根拠                     | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [main のブランチ保護](docs/ops/BRANCH_PROTECTION_MAIN.md)              | 必須の保護設定                                             | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                  | プロジェクト独自のマージキュー                             | `docs/ops/OMNI_QUEUE.md`                         |
| [マージトレインの運用手順](docs/ops/MERGE_TRAIN.md)                    | マージキューと手動マージトレインの手順                     | `docs/ops/MERGE_TRAIN.md`                        |
| [Relay 統合キュー](../../ops/RELAY_INTEGRATION_QUEUE.md)               | 事前構成済み統合向けのオプトインキュー規則                 | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [品質ゲート](docs/architecture/QUALITY_GATES.md)                       | CI のすべての品質ゲート                                    | `docs/architecture/QUALITY_GATES.md`             |
| [品質ゲートのプレイブック](docs/ops/QUALITY_GATE_PLAYBOOK.md)          | ゲートシステムの評価と再現に関するガイド                   | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [品質エビデンス契約](../../architecture/QUALITY_EVIDENCE_CONTRACT.md)  | リリース受け入れレポートのバージョン管理された形式         | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [カバレッジ計画](docs/ops/COVERAGE_PLAN.md)                            | テストカバレッジ戦略                                       | `docs/ops/COVERAGE_PLAN.md`                      |
| [ビルド警告](../../ops/BUILD_WARNINGS.md)                              | 想定されるビルド警告と Bun のトラブルシューティング        | `docs/ops/BUILD_WARNINGS.md`                     |
| [リリースチェックリスト](docs/ops/RELEASE_CHECKLIST.md)                | リリース前の検証手順                                       | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [リリースグリーン](docs/ops/RELEASE_GREEN.md)                          | キューとリリースブランチをグリーンに保つ                   | `docs/ops/RELEASE_GREEN.md`                      |
| [リリース戦略](../../ops/RELEASE_STRATEGY.md)                          | LTS レール、チャンネル、ラベル                             | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                        | v3.8.59 終了時点におけるメンテナーの意思決定チェックリスト | `docs/ops/LTS_GO_NO_GO.md`                       |
| [パフォーマンスベースライン](../../ops/PERF_BASELINE.md)               | LTS レール向けの再現可能なパフォーマンスベースライン       | `docs/ops/PERF_BASELINE.md`                      |
| [適合性確認スイート](docs/ops/HOMOLOGATION.md)                         | 実環境での E2E 検証                                        | `docs/ops/HOMOLOGATION.md`                       |
| [Runner ボックスの運用](docs/ops/RUNNER_BOX.md)                        | セルフホスト CI ランナーの運用                             | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### アセットに関するメモをお探しの場合

`docs/` に保管されている画像アセットに関するメモです。件名：**作業記録**。

| ドキュメント                                 | <img width="2000" height="0" alt=""> 回答する内容 | ファイル                      |
| -------------------------------------------- | ------------------------------------------------- | ----------------------------- |
| [国旗アイコン](../../assets/flags/README.md) | 言語セレクターで使用される国旗                    | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# 主なコントリビューター

> OmniRoute は、情熱的なオープンソースコミュニティによって形作られています。これらの方々は、プロジェクトの品質、安定性、到達範囲に直接影響を与える、卓越した貢献を行いました。**ありがとうございます。**

<a id="external-contributors-by-merged-pull-requests"></a>

### マージされたプルリクエスト別の外部コントリビューター

<table>
  <tr><th align="center">順位</th><th align="left">コントリビューター</th><th align="center">マージされたPR</th><th align="right">~変更行数</th></tr>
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

<sub>2026-11-16 15:55:12 UTC に <code>release/v3.8.54</code> を対象として集計し、2026-11-17 00:12 UTC にその後のマージについて再確認しました。ページ分割された GitHub GraphQL の集計には、マージされたPRが10,685件含まれています。その内訳は、リポジトリ所有者によるものが4,399件、Dependabotによるものが249件、その他のボットまたはアプリによるものが6件、そして<b>922人の異なるコントリビューターによる外部PRが6,031件</b>です。「変更行数」はGitHubの追加行数と削除行数の合計であり、この表に含まれるすべてのPRについて2026-11-17に読み取った値です。生成ファイル、ロックファイル、カタログ、翻訳、ドキュメントを含みます。これは変更量であり、作成者が記述したLOCではありません。この表に含まれる2,716件のPRのうち46件では、GitHubの差分が500,000行を超えると報告されています（たとえば、単一のプロバイダー追加である#13399では、変更ファイル数が2,347件と記載されています）。そのため、上記のいくつかの合計値が膨らんでいます。同順位は同じ順位として扱います。</sub>

<a id="github-attributed-commits"></a>

### GitHubに帰属するコミット

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 GitHubに帰属するコミット 429件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 GitHubに帰属するコミット 345件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 GitHubに帰属するコミット 230件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 222件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 202件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 137件</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 128件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 117件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 108件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 75件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 70件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 69件</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 68件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 68件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 62件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 51件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 49件</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 GitHubに帰属するコミット 49件</sub>
    </td>
  </tr>
</table>

<sub>2026-11-17 00:12:50 UTCに再確認：デフォルトブランチ <code>release/v3.8.54</code> に対して、リポジトリのContributors APIが報告したGitHubに帰属するコミット。このAPIは944個のアイデンティティ（ユーザー430、ボット2、匿名512）を返しました。この表ではメンテナー、ボット、匿名のアイデンティティを除外し、同順位を維持しています。上記のマージ済みPRランキングおよび下記のGitメタデータ調査とは別のものです。</sub>

> 🙏 これらのコントリビューターによる機能、バグ修正、インフラストラクチャの改善は、OmniRoute の信頼性と豊富な機能を支える**中核**です。すべてのプルリクエスト、すべてのテストケース、そしてすべての i18n 翻訳ファイルが重要です。オープンソースは、彼らのような人々によって築かれています。

</div>

---

<br/>

<a id="sponsors"></a>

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

<a id="1200-contributors"></a>

## 1,200+ コントリビューター

</div>

[![コントリビューター](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>2026-11-17、<code>release/v3.8.54</code> のコミット <code>a9539085bd</code> 時点で監査（13,520 コミット、完全な履歴）：<b>正規化された人間の Git アイデンティティ 1,317 件</b> — 943 件はコミット作成者（メンテナーを含む）として現れ、374 件は明示的な <code>Co-authored-by</code> トレーラーにのみ存在します。この集計では <code>.mailmap</code> を適用し、メールアドレスを大文字小文字を区別せずに比較し、数値形式と通常形式の GitHub noreply アドレスについては同じハンドルをエンコードしている場合にのみ結合し、138 件のボット／エージェント／サービス／プレースホルダーのアイデンティティと、メールアドレスではないトレーラー値を除外しています。また、表示名が一致するというだけで通常のメールアドレスを統合することはありません。以前の数値（<code>1c7135e0fb</code> 時点で 1,074 件）は、そのコミットの 12,041 コミットのうち 7,972 件しか保持していない履歴を対象に測定されたものでした。この方法を <code>1c7135e0fb</code> の完全な履歴で再実行すると 1,235 件となるため、それ以降の増加は方法を緩和した結果ではなく、新しいコントリビューターによるものです。上の画像は GitHub Contributors API（944 件のアイデンティティ）から生成されたもので、Git の集計よりも表示される顔が少なくなっています。</sub>

<a id="how-to-contribute"></a>

### コントリビュートする方法

1. リポジトリをフォークする
2. **アクティブな** `release/vX.Y.Z` の先端（`main` ではない）からブランチを作成する — [ブランチングとリリースモデル](docs/ops/BRANCHING_MODEL.md)を参照
3. フィーチャーブランチを作成する（`git checkout -b feat/amazing-feature`）
4. 変更をコミットする（`git commit -m 'feat: add amazing feature'`）
5. ブランチにプッシュする（`git push origin feat/amazing-feature`）
6. **base = その `release/vX.Y.Z` ブランチ**としてプルリクエストを作成する

詳しいガイドラインについては、[CONTRIBUTING.md](CONTRIBUTING.md)を参照してください。

<a id="releasing-a-new-version"></a>

### 新しいバージョンのリリース

```bash
# リリースを作成 — npm publish は自動的に実行されます
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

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

<a id="acknowledgments"></a>

## 謝辞

OmniRoute は、先人たちの成果の上に成り立っています。**[9router](https://github.com/decolua/9router)** のフォークとして始まり、Go プロジェクト **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** の TypeScript ポートとして発展しました。そこから、以下の各サブシステムは、それぞれ先行していたオープンソースプロジェクトから着想を得ています。それぞれが OmniRoute の具体的な一部分を形作りました。これらすべてに感謝を表します。🙏

> ⭐ star 数は 2026 年 11 月 16 日に GitHub の REST API で確認済みです。ぜひこれらのプロジェクトに star を付けてください。数値は特定日時点の正確なスナップショットであり、今後自然に変動します。GrokBridge はその日に HTTP 404 を返しましたが、帰属表示は維持しています。

<a id="lineage--gateway"></a>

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

<a id="context--token-compression--engines"></a>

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

<a id="compact-formats-token-research--code-aware-tooling"></a>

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

<a id="memory--rag"></a>

### メモリとRAG

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>ユニバーサルメモリレイヤー — プロキシを介した書き込み／読み取り境界モデルが、当社のメモリアーキテクチャの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>階層化メモリを備えたステートフルエージェント — Context Control & Recovery (CCR) の階層モデルに影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>繰り返し発生する16種類のRAG/LLM障害モードを分類したProblemMap — トラブルシューティングガイドで使用する共通語彙です。</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### トラフィック検査、MITM、透過プロキシ

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>コーディングアシスタント ↔ LLM間のMITMインターセプト／分析により、初期のTraffic Inspector要件が形作られました。以前に派生していた4つのモジュール — SSEのマージ、会話の正規化、シークレットのマスキング、ヘッダーのサニタイズ — は、公開プロトコル標準に基づく独立したクリーンルーム実装に置き換えられています。2つのホストパススルーサーフェス（<code>passthrough.ts</code> および <code>_internal/bypass.cjs</code>）は、OmniRoute内部の実装として独立に分類されたままです。これらは、その置き換えの一環として書き直されたものではありません。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>プロセス単位の透過プロキシルーティング — クラッシュセーフなMITMの終了処理、ソケットのアイドルタイムアウト、<code>/proc</code> によるプロセス帰属、TPROXYキャプチャに影響を与えました。</td></tr>
</table>

<a id="model-data-observability--ui"></a>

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

<a id="security"></a>

### セキュリティ

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>セキュア・バイ・デフォルトのライブラリを厳選したリストであり、当社のセキュリティ選定（Helmet.js、DOMPurify、ssrf-req-filter、safe-regex、Google Tink）の指針となっています。</td></tr>
</table>

<a id="complementary-tools"></a>

### 補完ツール

<table>
  <tr><th align="left">プロジェクト</th><th align="center">⭐</th><th align="left">OmniRouteへの影響</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>リクエストの重複排除、緊急時のゼロコストフォールバック、プラuggableなAuto-Combo戦略、多言語の意図分類に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>アカウントを考慮したモデルの再マッピング、実行可能パスの検証、プランラベルの動作が、OmniRouteのAntigravityランタイムの設計に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>コンパクトなクォータリセットのカウントダウン形式が、OmniRouteにおける対応するプロバイダー制限表示に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>そのACP統合が、インストール済みCLIエージェントのOmniRouteによる自動検出に影響を与えました。</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Grok Buildのクォータサーフェスを特定しました。その後、OmniRouteは稼働中のワイヤ形式を独自に検証し、修正しました。</td></tr>
</table>

<a id="license"></a>

## ライセンス

MIT License - 詳細は [LICENSE](../../../LICENSE) を参照してください。

---

<div align="center">

**[⬆ トップに戻る](#omniroute--the-free-ai-gateway)** · オープンソース AI コミュニティのために ❤️ を込めて開発されています。

<sub>作成者：<a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · MIT ライセンス · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- コミュニティの Q&A のために GitHub Discussions が有効になっています -->

# Radar Free-Model Catalog (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **唯一の正とする情報源：** `src/lib/radar/`、`src/lib/db/radar.ts`、`src/app/api/radar/`
> **ホスト型サービスの証拠範囲：** ここで説明するサーバー側のルールは、
> 2026-09-01 に、正確なリビジョン
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` の意図的に非公開な Radar サーバーに対して検証済みです。この実装は
> この OSS リポジトリには配布されていません。ホスト型サービスの提供状況は引き続き別個の運用状態です。

Radar は、リリース時点の基準 (`open-sse/config/freeModelCatalog.data.ts` の
`FREE_MODEL_BUDGETS`) に、署名付きで最新にキュレーションされた無料モデル
カタログを重ね合わせる**オプションのアドオン**です。無料ティアの状況はリリース
サイクルより速く変化するために存在します。プロバイダーはリリース間に無料枠を追加、
縮小、または終了することがあり、基準カタログを更新できるのは新しいバージョンが
リリースされたときだけだからです。

リリースカタログは GitHub のスターなしでも利用できます。Radar は読み取り時に
制限とステータスを更新し、リリース間に新たに発見されたモデルを追加できます。
運用担当者はモデルをローカルで非表示にしたり、復元したりできます。[読み取り時のオーバーレイ統合ルール](#read-time-overlay-merge-rules)を参照してください。

---

## 配信状況

| 領域             | クライアントの動作                                                                                                                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 署名付きカタログ | `RADAR_ENABLED` により Radar が公開されます。オプトインすると、Ed25519 検証、ローカルキャッシュ、読み取り時のモデルオーバーライドを使用したサーバー側ダウンロードが開始されます。 |
| リファラルリンク | 別途署名されたフィードにより、独自の更新スケジュールで固定リンクとキャンペーンが提供されます。                                                                                    |
| プロモーション   | 署名付きフィードによりプロモーションページが提供されます。カードには金額、条件、日付、検証ステータスが表示されます。                                                              |
| インテル         | 別途署名されたフィードにより、ランキング、カタログの最新性、カタログの変動が提供されます。キャッシュが利用可能な場合、Radar ページから Intel にリンクされます。                   |
| CLI              | `omniroute radar status` および `omniroute radar sync` コマンドはローカル API を使用します。                                                                                      |

---

## 公開アナウンスリーダー

汎用アナウンスリーダーは Radar の機能フラグから独立しています。ダッシュボードの Home と
Changelog ビューアーは、単純な `GET` でリポジトリの公開 `news.json` を
`NEWS_JSON_URL`（`src/shared/utils/releaseNotes.ts`）経由で取得します。Radar の設定、プロンプト、プロバイダー
設定、使用記録、ローカルの非表示状態は一切送信しません。

`news.json` は、`parseNewsPayload()` に実装された閉じた v2 スキーマを使用します。

- `schemaVersion: 2` と、上限付きの `items[]` コレクション
- 安定した一意のアナウンス `id` 値
- 明示的な `active` フィールドと ISO 形式の `publishedAt` フィールド
- 必須の英語本文と、任意のローカライズ本文
- 認証情報を必要としない任意の HTTPS リンクと、許可リストに登録されたアイコン
- 新しいアクティブ項目を先に選択、英語へのロケールフォールバック、ID ごとのローカル非表示

パーサーは、以前の単一 `{ active, title, message, ... }` 形式も一時的に受け付けます。
これにより、古いフォークでも Changelog ビューが壊れることなく移行できます。無効なフィードは何も動作させません。Radar のローンチ項目は
`active: false` で出荷されます。これを `true` に変更するのは、マージ後かつデプロイ後に行う別個の
リリース作業であり、`RADAR_ENABLED` や独立したフィード同期のオプトインを変更するものではありません。

### 重要度と有効期限（v3、オプトイン）

`ANNOUNCEMENT_SEVERITY_ENABLED` 機能フラグを有効にすると（デフォルトはオフ）、リーダーは同じチャネルの v3 表現も認識します。これは
`public/announcements/v3.json`（`src/shared/utils/releaseNotes.ts` の
`NEWS_V3_JSON_URL`）で公開されます。フラグがオフの場合、ダッシュボードは上記のとおり `news.json` のみを読み取り、v3 ファイルをリクエストすることはありません。

`parseSeverityNewsPayload()` は、閉じた v3 スキーマを検証します。

- `schemaVersion: 3`、v2 と同じ項目フィールドに加え、`info`、`warning`
  または `critical` のいずれかである必須の `severity` と、任意の `expiresAt`（`publishedAt` より後の ISO 日時）
- `critical` の項目には `expiresAt` が必須です。ブロッキングモーダルは表示されず、critical 項目は
  強調表示された非表示可能なバナーになります
- v2 と同じ制限：一意の ID、認証情報を必要としない HTTPS リンク、許可リストに登録されたアイコン、英語本文が必須

読み取りルール（`fetchNewsPayload()`、`listVisibleNews()`、`selectVisibleNews()`）：

- v3 のリクエストは、バイト数の上限（64 KiB）と時間制限（5 秒）を設けた、認証情報を必要としない `GET` です
- 有効な v3 フィードは、空のフィードを含めて正式な情報源となるため、v3 で公開された取り下げによって v2 の項目が
  再び表示されることはありません。v3 ファイルが利用できない、サイズ超過、または無効な場合は `news.json` にフォールバックします
- v2 と以前の単一形式は従来どおり動作し、`info` として読み取られます
- 項目は `publishedAt <= now < expiresAt` の間表示されます。ダッシュボードは次の
  公開または有効期限の時点（`nextNewsTransitionMs()`）で再評価するため、時間制限付きのアナウンスは、リロードや新しいリクエストなしに
  開いたページから消えます
- Home には、非表示にした ID を除外したうえで、重要度、次に日付の順に並べたアナウンスを 1 件表示します
  （非表示状態は ID ごとに保持されます）。Changelog のニュースタブは時系列順を維持し、各項目の重要度を表示します

v3 ファイルでは `news.json` と同じ ID と有効化状態を維持する必要があります（Radar の項目は引き続き
`active: false`）。これについては `tests/unit/news-feed-contract.test.ts` で固定しています。

---

<a id="flag-radar_enabled-default-off"></a>

## フラグ: `RADAR_ENABLED`（画面はデフォルトで有効、同期はオプトイン）

`RADAR_ENABLED` 機能フラグは、デフォルトでレーダー画面を表示します
（`src/shared/constants/featureFlags/RADAR_ENABLED.ts`、カテゴリは `policies`、
`defaultValue: "true"`）。フィードのダウンロードには個別の同意が必要です。

**フラグが明示的にオフの場合:**

- レーダー API の読み取りと書き込みは、認証前に `404` を返します。これには
  ローカルのモデル状態エンドポイントも含まれます。
- レーダーのカタログ、コンボ、オファー、Intel ページは `notFound()` を
  レンダリングします。ガイド付きセットアップでは、プロバイダーの読み込みを
  試行した際に、フラグが無効であることを示すメッセージが表示されます。
- `getRadarCatalog()`（`src/lib/radar/index.ts`）は変更されていないベースラインを返します —
  エントリ数と各値は同一で、すべてのエントリに `origin: "baseline"` が付与され —
  フィードキャッシュを読み取ることはありません。
- 各同期モジュールは、フィードサービスに接続する前に `{ status: "disabled" }` を返します。

---

## データ同期はオプトインが必須 — プライバシーに関する約束

同期のオプトインは `radar_settings.opt_in`（`src/lib/db/radar.ts`、
マイグレーション `136_radar_cache_settings.sql`）に保存されます。`syncRadar()` はフィードサービスに接続する前に、フラグと同意を確認します。

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

オプトインするまでは、スケジューラーはアイドル状態を維持し、カタログはリリース時点のベースラインを提供し、フィードリーダーはキャッシュされたデータとメタデータを公開しません。

フラグとオプトインが有効になると、サーバー側の同期によって公開済みの Radar フィードが HTTPS 経由でダウンロードされます。カタログリクエストでは `x-omniroute-radar-schema: 2` を使用します。セルフホスト環境では、スキーマヘッダーを省略するクライアント向けに、別途署名した v1 アーティファクトを公開できます。

フィードサービスには送信元 IP が伝わります。[Star unlock](#star-unlock) を承認した場合、OmniRoute はスターを確認する目的に限って GitHub トークンを Radar に送信します。保存されたパスには GitHub ユーザー ID とログイン名が含まれており、カタログ、プロモーション、オファー、または Intel の同期ごとに送信されます。ヘルスチェックおよび紹介リクエストにはパスは含まれません。

Radar の同期で、プロンプト、応答、会話、プロバイダーの認証情報、モデルの通信、稼働時間、レイテンシ、ローカルプロバイダー設定が送信されることはありません。OmniRoute は各フィードの応答を検証してから、そのペイロードをキャッシュします。[セキュリティモデル](#security-model)を参照してください。

スケジューラーは、カタログ、従来のオファー、Intel をおよそ 1 日に 1 回確認します。これらのフィードでは、一致するバージョンによって、キャッシュされたペイロードを置き換えずに `fetchedAt` を更新できます。紹介とプロモーションには 6 時間の鮮度ウィンドウがあります。紹介は読み取り時にも更新できます。

同期を無効にすると、署名付きフィードキャッシュ、スター用パス、GitHub トークンが消去されます。ローカルモデルの上書き設定は保持されます。

---

## オプトイン前に表示されるアクセスおよび安全性のルール

非アクティブなダッシュボードには、オプトインボタンの前に同期アクセスとプライバシーのルールが表示されます。フィードサーバーのアクセスルールについては、[スターによるロック解除](#star-unlock)を参照してください。
終了日が設定されたプロモーションは、フィードに記載された時刻に期限切れになります。

---

## エンドツーエンドの有効化とガイド付きセットアップ

1. `/dashboard/radar` を開いて **カタログを最新の状態に保つ** を選択するか、`/dashboard/free-tiers` でライブ更新を受け入れます。どちらの操作でも、`POST /api/radar/settings` と `{ optIn: true }` によって同意が保存されます。
2. ページでカタログが同期されるまで待つか、**今すぐ同期** を選択して、表示されたバージョンと取得時刻を確認します。認証済みの `GET /api/radar/status` では、各フィードのオプトイン状態とキャッシュ状態を確認できます。`POST /api/radar/sync-all` で全フィードを更新できます。
3. `/dashboard/radar/setup?provider=<provider>` を開き、プロバイダーのセットアップガイドに従います。Providers ダッシュボードで接続を保存してから Radar に戻り、**接続をテスト** を選択します。
4. 互換性のあるプロバイダー接続が有効になったら、`/dashboard/radar/combos` を開きます。推奨されたファミリーを確認して、コンボを作成します。
5. Radar とセットアップページを再読み込みし、オプトイン、キャッシュされたカタログ、プロバイダー接続が保持されていることを確認します。

## プライベートな管理パネルリンク

`RADAR_ADMIN_URL` は、Costs サイドバーセクション内のユーザー向け
Radar 項目の直後に **Radar Admin ↗** を任意で追加します。意図的にデフォルト値はありません。この変数が
未設定または無効な場合、静的サイドバー、コマンドパレット、サイドバーのカスタマイズ画面には管理項目も
プライベート URL も表示されません。

値はサーバー側で解決され、管理認証済みの
`GET /api/settings` レスポンスを通じて、認証済みのダッシュボードセッションにのみ、またはローカルでログインなしの
ブートストラップ中に信頼されたループバック所有者にのみ中継されます。CLI、内部サービス、manage スコープの API キーによる
認証では、この値は受け取れません。ブラウザーは外部リンクを生成する前にレスポンスを再度検証し、リンクは
`noopener noreferrer` を付けて開きます。

認証情報を含まない HTTPS トンネルまたは tailnet URL を使用してください。プレーン HTTP が受け入れられるのは、
`http://127.0.0.1:9351` のようなループバック SSH
フォワードの場合のみです。それ以外のスキーム、埋め込み認証情報、不正な URL、リモート HTTP 宛先は
安全側に倒して失敗し、ナビゲーションは無効のままになります。

---

## セキュリティモデル

### 正確なバイト列に対する Ed25519 署名

フィードのペイロードは Ed25519 で署名されます。`verifyFeedBytes()`
（`src/lib/radar/verify.ts`）は、ネットワーク経由で受信した**正確なレスポンスバイト列**
に対して署名を検証します。検証前にペイロードが再シリアライズされることはないため、
バイト単位の再エンコードによって署名チェックが意図せず無効化されたり、回避されたりすることはありません。
検証に失敗した場合（`invalid_signature`）、ペイロードが解析またはキャッシュされる前に同期を中止します。

### ピン留めされた公開鍵 + ローテーション

検証に使用する公開鍵は `src/lib/radar/pinnedKeys.ts`
（`PINNED_FEED_PUBLIC_KEYS`）にピン留めされています。現在署名に使用している鍵が先頭に置かれ、
オフライン用の予備鍵もその後ろにすでにピン留めされているため、ローテーションがクライアントのリリースを待つことはありません。
いずれかのピン留めされた鍵が署名を受け入れれば、フィードは検証に成功します。ローテーション時には、
新しい署名鍵を先頭に移動し、キャッシュ済みのすべてのフィードが再署名されるまで古い鍵を残します。
`RADAR_FEED_PUBKEY` は配列全体を置き換えるため、フォークが予備鍵を引き継ぐことはありません。

### フォークに対応した環境変数による上書き

2 つの環境変数を使用すると、フォークやセルフホスト環境で、クライアントの接続先をデフォルトの
OmniRoute サービスではなく独自のフィードに指定できます — 詳細は以下の
[フィードをセルフホストする方法](#how-to-self-host-a-feed)を参照してください。

| Var                 | Purpose                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | フィードのベース URL を上書きします（デフォルトは `https://radar.omniroute.online`）。                   |
| `RADAR_FEED_PUBKEY` | ピン留めされた公開鍵（base64-DER SPKI または PEM）を上書きし、組み込み配列をこの単一の鍵に置き換えます。 |

### バージョン下限

`syncRadar()` は、ダウンロードしたフィードの `version` が、現在キャッシュされているバージョンより
厳密に新しくない場合（`compareVersions()`、ドット区切りの `YYYY.MM.DD.n` 比較）に拒否します —
`{ status: "stale" }`。これにより、侵害された、または設定を誤ったフィードエンドポイントが、
異なる鍵で署名された古いペイロードにクライアントをロールバックさせることを防ぎます。

### 2 つの日付と、両方を保持する理由

キャッシュされたフィードには 2 つの異なる日付が含まれており、両者を混同しないことが、
両方を保持する理由そのものです。

| Field         | Comes from             | Answers                                          |
| ------------- | ---------------------- | ------------------------------------------------ |
| `generatedAt` | 署名済みフィード本文   | **データ**がどれほど古いか                       |
| `fetchedAt`   | このインストールの時計 | このインストールが最後にキャッシュを確認した時刻 |

数分前に取得したフィードでも数週間前の数値を含むことがあるため、`fetchedAt` だけでは、
オペレーターはオーバーレイがその基盤となっているベースラインより新しいかどうかを判断できません。
両方の値は `radar_feed_cache` に永続化され、`getRadarCatalog().meta` に返され、
`GET /api/radar/status` で個別に報告されます。`generated_at` 列が存在する前にキャッシュされた行
（マイグレーション 163）は `null` として読み戻されます — 取得時刻を借用するのではなく、
不明な値は不明のまま保持されます。`radar_referrals_cache` では、マイグレーション 142 以降、
独自の `generated_at` が保持されています。

上記のバージョン下限は、どちらの日付でもなく `version` を比較します。

ダッシュボードには `Last fetched` が表示されます。offers キャッシュと Intel キャッシュには
`fetchedAt` のみが保存されるため、`GET /api/radar/status` におけるそれらのエントリでは
`generatedAt` が省略されます。

### スキーマ検証

ダウンロードしたバイト列は、署名検証の**後に** `RadarFeedSchema`
（`src/lib/radar/feedSchema.ts` の Zod スキーマ）に対して解析および検証されます。
スキーマが一致しない場合は `{ status: "invalid_schema" }` を返し、キャッシュは変更されません。
キャッシュされたペイロードは、読み取りのたびに（`getRadarCatalog()`）防御的に再検証されます —
破損したキャッシュ行や手動で編集されたキャッシュ行は、提供されずにベースラインへフォールバックします。

### レスポンスサイズ上限（10 MB）

`syncRadar()` はフィードのレスポンス本文に **10 MB のハード上限**を適用します — 署名済みフィードは
KB 規模の JSON ドキュメントであるため、この上限を超えるものは、正規のカタログではなく、
設定を誤った、または悪意のある `RADAR_FEED_URL`（あるいは不正なデータを提供する上流サーバー）を示します。
適用は 2 層で行われます。

1. `Content-Length` の事前チェックにより、ヘッダーが上限超過の値をすでに示している場合は、本文全体の読み取りをスキップします。
2. 読み取り中の累計値チェックにより、`Content-Length` が存在しない場合や実際のサイズを過少申告している場合でも上限を適用します — ヘッダーが単独で信頼されることはありません。読み取ったチャンクを連結することで、その後の Ed25519 署名チェックに必要な正確なバイト列を保持します。

上限を超えた場合は `{ status: "too_large" }` を返し、キャッシュは変更されません。
これは他のすべての同期失敗（`invalid_signature`、`invalid_schema`、`stale`）と同じ非破壊的なパターンに従います。

## ティア: `community` と `live`

カタログスキーマは `community` と `live` を受け付けます。古いフィードでは、引き続き
`community` スナップショットが提供される場合があります。スターの強制が有効な場合、
live フィードへのリクエストには有効なパスが必要です。サービスが有効なパスがないために
リクエストを拒否すると、同期は `star_required` を返し、既存のキャッシュを保持する場合があります。

### OmniRoute が提供されたティアを読み取る方法

`syncRadar()` は、レスポンスヘッダー `x-omniroute-feed-tier` から `community` または `live` を受け付けます。ヘッダーがないか無効な場合は、署名付き本文の `tier` フィールドを使用します。OmniRoute は解決された値をキャッシュし、ダッシュボードに表示します。

## Star unlock

フィードの `GET /health` は、`mode`（`off` または `enforce`）と
`enforceAfter`（タイムスタンプまたは `null`）を含む `starGate` を返します。現在、ゲートは
`off` です。アクセスが変更されるのは、フィードサーバーが `mode` を `enforce` に設定し、
`enforceAfter` のタイムスタンプに到達した場合のみです。`enforceAfter` が `null` に設定されている場合、
適用は直ちに開始されます。

適用が開始されると、ライブカタログの更新、プロモーション、オファー、Intel には、
[OmniRoute GitHub リポジトリ](https://github.com/cheaper-inference/OmniRoute)へのスターが必要になります。
公開ページ、カタログの合計と方法論、紹介、フィードのヘルス情報は、スターなしで利用できます。
リリースカタログも引き続き利用できます。ルーティング、`/v1/models`、`auto` はリリースカタログを使用します。

### 承認と確認

1. アンロックカードが表示されたら、Radar または Free Tiers ダッシュボードで **Unlock with GitHub** を選択します。ターミナルでは `omniroute radar star` を実行します。
2. 表示されたコードを [github.com/login/device](https://github.com/login/device) で入力し、デバイスを承認します。GitHub デバイスフローは OAuth スコープを要求しません。
3. OmniRoute はトークンを Radar フィードサーバーに送信します。Radar はスターを確認し、署名付きパスを返します。確認に成功して同期が有効な場合、ダッシュボードは同期を再試行します。Radar がスターを見つけられない場合は、リポジトリにスターを付け、**Check again** を選択するか、保存済みトークンを再利用するために `--recheck` を使用します。

OmniRoute はコードを要求するために `POST https://github.com/login/device/code` を呼び出し、
トークンをポーリングするために `POST https://github.com/login/oauth/access_token` を呼び出します。Radar はフィードサーバー上で
リポジトリのスター確認を処理します。同期中、フィードから期限切れが報告された場合、または有効期限が近づいた場合、
OmniRoute はパスの更新を試みます。

### 保存と削除

OmniRoute は、パス、GitHub トークン、ログイン情報、パスの有効期限をローカルの
SQLite `radar_settings` テーブルに保存します。`STORAGE_ENCRYPTION_KEY` が設定されている場合、
保存時にパスとトークンを暗号化します。このキーがない場合は、平文で保存します。フィードサーバーはトークンやパスを永続化しません。

承認を削除するには、`omniroute radar star --forget` を実行するか、認証済みの
`DELETE /api/radar/star` をダッシュボードに送信します。どちらの場合も、保存されたパスとトークンに加えて、
ログイン情報とパスの有効期限が消去されます。Radar の同期をオフにしても、これらは消去されます。

### CLI オプション

| オプション  | 動作                                                                       |
| ----------- | -------------------------------------------------------------------------- |
| `--status`  | 現在のアンロック状態を表示します。                                         |
| `--forget`  | ローカルの承認情報を消去します。                                           |
| `--recheck` | 保存済みトークンを使用してスターを再確認します。                           |
| `--json`    | 結果を JSON として書き込みます。デバイスプロンプトは stderr に送信します。 |

1 回の呼び出しで `--status`、`--forget`、`--recheck` のいずれか 1 つを使用します。
`--json` はこれらのいずれとも組み合わせることができます。

### ローカルダッシュボードのルート

これらのルートには認証と、有効化された `RADAR_ENABLED` フラグが必要です。

| メソッド | ルート                    | 動作                                             |
| -------- | ------------------------- | ------------------------------------------------ |
| `POST`   | `/api/radar/star/start`   | デバイス承認を開始し、ユーザーコードを返します。 |
| `POST`   | `/api/radar/star/poll`    | 承認をポーリングし、スターを確認します。         |
| `POST`   | `/api/radar/star/recheck` | 保存済みトークンを使用してスターを確認します。   |
| `DELETE` | `/api/radar/star`         | 保存された承認情報を消去します。                 |

---

## 読み取り時のオーバーレイマージルール

`applyFeed()` (`src/lib/radar/applyFeed.ts`) は、`getRadarCatalog()` 内の**読み取り時**に、キャッシュされたフィードを静的なベースラインの**上に**マージします。ベースライン配列（`FREE_MODEL_BUDGETS`）が変更されることはなく、呼び出しごとに新しい `MergedEntry[]` が計算されます。

優先順位の順に、次の4つのルールが適用されます。

1. **フィードがローカルオーバーライドを上書きすることはありません。** フィールド単位で、オペレーターがエントリのフィールドをカスタマイズしている場合（`provider:modelId` をキーとする `localOverrides` map）、その特定のフィールドに対するフィードの値はスキップされ、オペレーターの値が優先されます。
2. **`enabled: false` は、出所情報付きでエントリを無効にします。** エントリをオフにするフィードエントリは、マージ結果で `enabled: false` および `disabledBy: "radar"` を設定します。これにより、UI はエントリが利用可能な状態から無効になった**理由**を説明できます。
3. **フィードに存在しないユーザー追加エントリは、そのまま残ります。** ベースラインにのみ存在する（またはローカルで追加された）エントリで、対応するフィードエントリがないものは、変更されずに引き継がれます。
4. **トゥームストーン化されたエントリが復活することはありません。** オペレーターがエントリを明示的に削除した場合（`tombstones` set）、後のバージョンでフィードがその `provider:modelId` を再追加しても、エントリは復元されません。

編集可能なフィールドとトゥームストーンは、
`radar_local_model_state`（マイグレーション `153_radar_local_model_state.sql`）に保存されます。公開 DB
アダプター（`src/lib/db/radar.ts`）は、これらの行を `applyFeed()` が使用する `localOverrides` map と
`tombstones` set に変換します。本番環境の `getRadarCatalog()` は、フラグ、キャッシュ、スキーマのゲートを通過した後にこの状態を読み込みます。オペレーターが編集できるのは `displayName` と `enabled` のみです。プロバイダー/モデルの識別情報、フィードの出所情報、クォータ、機能、ToS、セットアップデータをこのサーフェス経由で書き込むことはできません。

ダッシュボードには、次の4つのローカル操作があります。

- **Edit** はローカルの表示名と有効状態を変更します。
- **Reset local changes** はトゥームストーンを変更せずに、両方の編集可能なフィールドをクリアします。
- **Hide** はトゥームストーンを作成するため、後のフィード更新で行が再作成されることはありません。
- **Restore** はトゥームストーンを削除します。別途保存されたオーバーライドがあれば、それは引き続き有効です。

フィードの `enabled: false` は安全性に関する例外として残ります。古いローカルの
`enabled: true` より優先され、マージされたエントリを無効のまま維持し、
`disabledBy: "radar"` を記録します。

カタログの公開では `schemaVersion: 2` を使用します。`contextWindow` と `tools`、`vision`、
`thinking` のそれぞれは独立して `number | null` / `boolean | null` です。`null` は不明を意味し、
`false` は D16 で確認された公式プロバイダーソースが、その機能が存在しないことを明示的に示していることを意味します。内部の OmniRoute レジストリ/モデル仕様フラグが、フィードの事実情報に直接昇格されることはありません。クライアントは引き続き v1 スナップショットを受け付けます。古いビルダーは不在を示すプレースホルダーとして `false` を使用していたため、v1 の `false` は不明に正規化され、v1 の `true` は事実情報として保持されます。不明なスキーマバージョンはフェイルクローズし、最後に有効だったキャッシュは引き続き利用可能です。null ではない context/capability を持つ v2 の各モデルには、認証情報を必要としない HTTPS の `metadataEvidenceUrls[]` が必ず含まれていなければなりません。含まれていない場合はスキーマ検証に失敗し、キャッシュは置き換えられません。カタログテーブルでは、3つの状態すべてを `✓`、`✕`、`?` として表示します。

### ガイド付きコンボと MCP アクセス

確認済みの `familyId` 値は読み取り時のオーバーレイ後も維持され、純粋な
`buildRadarComboSuggestions()` モジュール（`src/lib/radar/comboSuggestions.ts`）を駆動します。ファミリーが候補として提示されるのは、アクティブな接続を持ち、正確にキュレーションされたモデル ID を公開している異なるプロバイダーが少なくとも2つある場合のみです。無効なモデル、非アクティブなプロバイダー、モデル ID の欠落、単一プロバイダーのファミリー、曖昧なエイリアス/プレフィックス一致は、フェイルクローズします。候補では既存の `priority` 戦略を使用し、毎月の予算のうち繰り返し発生する金額が最も大きいものから順に並べます。UI が候補を作成するのは `POST /api/combos` 経由のみです。

ガイド付き UI は `/dashboard/radar/combos` にあります。ローカルの
`GET /api/radar/catalog` と `GET /api/combos/builder/options` エンドポイントのみを読み取ります。Radar の同期を開始したり、プロバイダーの認証情報を読み取ったり、コンボデータベースに直接書き込んだりすることはありません。

MCP クライアントは、`omniroute_radar_catalog`（`read:radar`）を使用して同じローカル投影を読み取れます。オプションの `provider`、`familyId`、`enabledOnly` フィルターは、1回のローカル
`GET /api/radar/catalog` 読み取りの後に評価されます。クローズドな出力には、カタログのメタデータに加えて、プロバイダー/モデル、表示名、`familyId`、クォータ、機能、有効状態、origin、`disabledBy` が含まれます。セットアップ URL、手順、接続、メールアドレス、キー、紹介データが返されることはありません。このツールは読み取り専用であり、`/api/radar/sync` を呼び出すことはありません。
キャッシュされたフィードがインストール済みカタログより古い場合、`meta.olderThanRelease` は `true` になり、
ローカルのオーバーライドとトゥームストーンを適用したうえで、インストール済みカタログのモデルを返します。

### 出所マーカー

マージされたすべてのエントリには、UI がバッジとして表示する `origin` フィールドがあります。

- `"baseline"` — 静的リリースカタログから変更されていない状態。
- `"radar"` — 1つ以上のフィールドがフィードによって更新された状態。
- `"local"` — オペレーターがこのエントリに対して少なくとも1つのローカルオーバーライドを設定している状態（ルール1に従い、フィードの内容にかかわらず、ローカルオーバーライドが常にフィードより優先されます）。

---

## ローカルサーフェス — フィードプロキシではない

以下のローカル Radar ルートファミリーは、`src/app/api/radar/` 配下の UI を支えます。

| Route                                 | Method | Purpose                                                                                                                               |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | ローカルキャッシュから統合カタログ（`getRadarCatalog()`）を返します。                                                                 |
| `/api/radar/sync`                     | POST   | サーバー側で `syncRadar()` をトリガーし、結果のステータスを返します。                                                                 |
| `/api/radar/settings`                 | GET    | `{ optIn }` を返します。                                                                                                              |
| `/api/radar/settings`                 | POST   | `{ optIn: boolean }` からオプトインを設定します。                                                                                     |
| `/api/radar/referrals`                | GET    | ローカルキャッシュから `{ fixed, campaigns, tier }` を返します — 以下の[紹介リンク](#referral-links-free-credits)を参照してください。 |
| `/api/radar/promotions`               | GET    | ローカルのプロモーションキャッシュから `{ promotions, meta }` を返します。                                                            |
| `/api/radar/promotions/sync`          | POST   | オプトイン時にサーバー側で `syncRadarPromotions()` を実行します。                                                                     |
| `/api/radar/promotions/{id}/feedback` | POST   | Radar の同期にオプトインしている場合、匿名の `works` または `ended` 投票を送信します。                                                |
| `/api/radar/offers`                   | GET    | 従来のオファーキャッシュから有効なエントリを返します。                                                                                |
| `/api/radar/offers/sync`              | POST   | オプトイン時にサーバー側で `syncRadarOffers()` を実行します。                                                                         |
| `/api/radar/intel`                    | GET    | 検証済みのローカル Intel とそのキャッシュメタデータを返します。                                                                       |
| `/api/radar/intel/sync`               | POST   | オプトイン時にサーバー側で `syncRadarIntel()` をトリガーします。                                                                      |
| `/api/radar/status`                   | GET    | シークレットを含めず、カタログ、紹介、オファー、Intel の読み取り専用ローカル設定／キャッシュステータスを返します。                    |
| `/api/radar/sync-all`                 | POST   | カタログ、紹介、従来のオファー、プロモーション、Intel のサーバー側同期を実行します。各フィードのステータスを返します。                |
| `/api/radar/local-model-state`        | GET    | 編集／復元コントロール用に、永続化されたオーバーライドとトゥームストーンを一覧表示します。                                            |
| `/api/radar/local-model-state`        | PATCH  | 検証済みの `displayName`／`enabled` オーバーライドフィールドを設定またはクリアします。                                                |
| `/api/radar/local-model-state`        | PUT    | `{ provider, modelId, tombstoned }` を使用してトゥームストーンを作成または削除します。                                                |
| `/api/radar/local-model-state`        | DELETE | トゥームストーンを保持したまま、編集可能なオーバーライドフィールドをクリアします。                                                    |

ブラウザーはローカルの OmniRoute サーバーと通信します。フィードのダウンロードは、
`src/lib/radar/sync.ts`、`referralsSync.ts`、`offersSync.ts`、`promotionsSync.ts`、
`intelSync.ts` でサーバー側にて実行されます。

すべての Radar エンドポイントは、`RADAR_ENABLED` がオフの場合に `404` を返します（上記の
[フラグ](#flag-radar_enabled-default-off)を参照）。また、リポジトリ全体のエラーサニタイズルール
（`docs/security/ERROR_SANITIZATION.md`）に従い、`buildErrorBody()`／`sanitizeErrorMessage()` を通じて
ルートのエラーレスポンスを返します。

### 認証

すべての Radar エンドポイントでは、`isAuthenticated()`
（`src/shared/utils/apiAuth.ts`）による認証が必要です — ダッシュボードのセッション Cookie または管理スコープの
API キーを使用します。これは `/api/settings/*` の残りの部分を保護しているものと同じゲートです。フラグがオフの場合の
`404` チェックは常に認証チェック**より前**に実行されるため、`RADAR_ENABLED`
がオフのインストールでは、サーフェスが存在しないことを知るだけのために認証プロンプトが表示されることはなく、バイト単位で同一の状態が保たれます。フラグがオンになると、未認証のリクエストは DB の読み取りまたは書き込みが行われる前に `401` を受け取ります。

`GET /api/free-tier/summary` は、ダッシュボードで使用される無料枠カタログを提供します。
現在の Radar オーバーレイはすべての呼び出し元で利用できます。現在のオーバーレイを利用できない場合は、
リリースカタログがフォールバックとして使用されます。
既存の合計値と `perModel` は `?excludeTosAvoid=1` を尊重します。インスタンスの使用量と残りトークンは、認証済みの場合にのみ利用できます。

- `source` はカタログの `kind`（`release` または `radar`）、`version`、`generatedAt`、`servedAt` を UTC で示します。リリースの場合、`version` は `null` で、`generatedAt` はリリースカタログのキュレーション日です。
- `realTokens` は、ToS-`avoid` エントリを除外し、共有クォータをそれぞれ 1 回として数えた、対象となる継続トークンの数です。`socialGatedTokens` は、ソーシャルゲートの背後にある別個の合計を報告します。どちらも配信されたカタログを使用し、クエリフィルターに関係なく公開ヘッドラインルールを適用します。
- `rowSum` には、`row-sum-v1` メソッド、`liveTokens`、`retiredTokens`、`totalTokens`、`retiredShare` が含まれます。対象となる終了済みオファーを含め、継続クォータを行ごとに加算します。`rowSumSource` は、フィードまたはリリースの計算元を示します。フィードのメソッドがない場合やサポートされていない場合は、リリース計算が使用されます。クライアントは、`rowSumSource` が `source.kind` と一致する場合にのみ、`realTokens` と並べて行合計を表示してください。
- `priceReference` は、配信された Radar フィードに有効な参照値が含まれている場合の `{ yearlyUsd, lifetimeUsd, checkedAt }` です。それ以外の場合は `null` です。`checkedAt` には `YYYY-MM-DD` を使用します。
- 各 `perModel` 行には、出荷済みの無料モデルカタログへの所属を示す `inRelease` と、ローカルレジストリにおけるプロバイダーの所属を示す `routable` が含まれます。
- `activePromotions` は、ローカルのプロモーションキャッシュから `{ tokens, count, nextExpiry, asOf }` を報告します。Radar が無効になっている場合、またはキャッシュを利用できない場合は `null` です。対象条件については [プロモーション](#promotions) に記載しています。

### プロモーション情報を送る方法

プロバイダーのオファーについて知らせるには、[GitHub の Radar プロモーション情報フォーム](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml) を使用してください。プロバイダー名、そのプロバイダー自身のサイト上にあるオファーへのリンク、オファーの内容を入力します。プロバイダーにオファーページがない場合は、ホームページへのリンクを記載し、詳細欄でオファーをどこで見たか説明してください。

終了日がわかる場合は、それを記載してください。また、オファーをどこで見たか、別の出典リンクがあればそれも記載してください。両方の確認事項に回答してください。報酬のチェックボックスは任意です。
紹介リンクと紹介プログラム規約のフィールドは、どちらも任意で公開されます。

各情報は、オファーが公開される前に担当者が確認します。

### Offers club のポリシー

1. 投稿は情報提供であり、証明ではありません。リストに掲載する前に、すべてのオファーを確認します。プロバイダー自身のサイトで確認できた場合は、「確認済み」バッジと確認日を付けます。そこで確認できない場合でも、未確認と明記したうえでリストに掲載されることがあります。
2. 掲載対象：登録時クレジット、継続クレジット、期間限定プロモーション、期間限定で無料になるモデル、プロバイダーの公式紹介プログラムによるボーナス、そして私たち自身で交渉した特典です。
3. 掲載対象外：第三者コード、共有キー、短縮リンク、プロバイダーのドメイン外へのリンク、複数アカウントの抜け道、課金の抜け道、「ウォレットを接続」するオファー、第三者ソフトウェアを必要とするもの。実在するオファーのみを扱います。抜け道は扱いません。
4. 一部のリンクは紹介リンクです。そのほとんどは私たちのものです。あなたが提案したオファーを承認し、あなた自身の紹介リンクを添えて送ってくれた場合、プログラムの規約で公開掲載が認められている限り、そのオファーに 7 日間あなたのリンクを表示します。その後、オファーは私たちのリンクまたは公式ページに戻ります。すべての紹介リンクでは、ボタンの横に「紹介リンク」と表示し、その横に公式リンクを併記します。公開掲載を認めている紹介プログラムのみを掲載します。
5. プロモーションによって、無料トークン数が変わることはありません。プロモーションが有効な間は、公式の数値に加えてラベル付きの追加分として表示され、プロモーションの終了時に消えます。プロバイダーがトークン数で示しているプロモーションのみ、その追加分に算入します。ドル建てクレジットはドルのまま扱います。
6. ボットはオファーを見つけるだけです。各オファーは担当者が一つずつ承認します。ボットがオファーを取り下げるのは、期限切れになった場合、または確認したページが 2 回連続でダウンしている場合だけです。
7. デフォルトでは、情報提供者の名前、ハンドル、またはテキストを保存しません。報酬を希望する場合は、情報フォームのチェックボックスをオンにし、紹介リンクを追加するか、その両方を行ってください。有効だと判明したオファーを最初に送った人には、そのオファーが公開された時点で報酬が贈られます。送信した紹介リンクは 7 日間オファーに掲載され（4 項を参照）、そのリンク経由の登録に対してプログラムが支払う金額はあなたに渡ります。どちらの紹介フィールドも、Issue の他の部分と同様に公開されます。
8. 誰でもオファーに「有効」または「終了」とマークできます。カウントはカードに表示され、オファーを再確認するたびにリセットされます。「終了」の投票が 3 票以上あり、「有効」を上回った場合、そのオファーは確認対象の先頭に移動され、「確認中です」という注記が追加されます。投票によってオファーが取り下げられることはありません。投票者が誰かは保存しません。投票ではスクランブル化された ID のみを保持し、不正利用防止の制限により、IP アドレスのスクランブル化された形式が 10 分間保持されます。

## プロモーション

Radar で **Promotions** を開くと、署名付きの `GET /v1/promotions/latest`
フィードからのオファーを確認できます。ダッシュボードページは
`/dashboard/radar/offers` です。終了時刻になるとエントリを非表示にし、
フィードから開始日と終了日が提供されている場合はそれらを表示します。

各カードには、必須カードや電話番号などのゲートを含む条件が一覧表示されます。
プロバイダーのツール内でのみ利用できるオファーには、**ツール内限定**バッジが
付きます。カードには、`verified` に基づいて **プロバイダーのページで確認済み**
または **未確認** と表示されます。確認日は、確認方法に応じて
**プロバイダーのページで確認済み：** または **手動で確認済み：** の後に
別途表示されます。
ドルで示されたクレジットはドルで表示されます。
カードに紹介リンクがある場合は、**サインアップ** の横に **紹介リンク** が
表示されます。
**公式ページ（紹介リンクなし）** リンクもその横に表示されます。

ブラウザーは `GET /api/radar/promotions` を読み取り、ローカルキャッシュを
読み込みます。`POST /api/radar/promotions/sync` を通じて更新を要求できます。
`syncRadarPromotions()` はオプトイン後にフィードをダウンロードし、ペイロードを
解析してキャッシュする前に署名を検証します。
毎時スケジューラーは、プロモーションキャッシュが少なくとも6時間経過している
場合に一度更新します。
同じフィードバージョンの場合は取得時刻が更新されます。更新に失敗しても
キャッシュは利用可能なままです。

`GET /api/free-tier/summary` は、アクティブなプロモーションを
`activePromotions` で個別にカウントします。
オファーが有効になるのは、開始済みで、終了日が将来であり、APIトークンを提供し、
ゲートがない場合です。合計では、日次、月次、1回限りのトークン量を受け付けます。
日次の量には30日を使用します。各プロバイダーについて、合計には条件を満たす
最大の金額が使用されます。どちらの確認状態でも条件を満たすことができます。
定期分の数値、`rowSum`、`socialGatedTokens` はフリーティアカタログから
計算されます。

## Radar Intel、サポーターバッジ、CLI

Intel は `GET /v1/intel/latest` にある署名済みアーティファクトです。非公開の `RadarIntelFeedSchema` は、確認済みの比較からプライベートキュレーターが導出した Radar 所有の ELO ランキングと、署名済みカタログスナップショットから導出したカタログの経過期間／件数の事実上の差分のみを受け付けます。方法論では、初期レーティングを 1000、K=32 に固定しています。比較が一度も確認されていない場合は空のランキングが有効であり、クライアントがこれを合成することはありません。

`syncRadarIntel()` はオプトイン後に公開フィードをダウンロードし、スキーマ検証の前にレスポンスの正確なバイト列を Ed25519 で検証します。新しいバージョンはローカルスナップショットを置き換え、同じバージョンの場合は取得時刻のみを更新します。上流からの `404` は `{ status: "unpublished" }` を返し、Intel キャッシュを消去します。その他の HTTP エラーではキャッシュを保持します。メインの Radar ページでは、ローカルステータスが利用可能なキャッシュを示している場合に Intel リンクを表示します。`/dashboard/radar/intel` を直接開いた場合、スナップショットが利用できなければ空の状態を表示します。

`radar-supporter` バッジは、初期の Radar サポーターを認定します。既存の付与記録は引き続き保持されます。Radar の同期でこのバッジが新たに付与されることはなくなります。

CLI では `omniroute radar status` と `omniroute radar sync` を公開します。どちらもローカルの OmniRoute API と通信します。`status` は `GET /api/radar/status` を読み取ります。`sync` は 1 回の `POST /api/radar/sync-all` を送信し、各フィードの結果を出力します。

---

## 紹介リンク（無料クレジット）

Radar は、スタンドアロンの `GET /v1/referrals/latest` フィードから紹介リンクを独自のスケジュールで同期します。このフィードは、GitHub スターなしで利用できます。

```ts
// GET /v1/referrals/latest response body (Ed25519-signed, same pinned key as
// the catalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministic: max(updatedAt) across referral
                                  // links, so two identical requests produce the exact
                                  // same signed bytes/signature
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure extends RadarReferral with optional disclosure fields.
```

本文には `tier` フィールドがありません。`x-omniroute-feed-tier` レスポンスヘッダーが提供された tier のソースです（`referralsSync.ts::syncRadarReferrals`）。ヘッダーが存在しない場合や認識されない場合は、最小権限の前提である `"community"` にフォールバックします。`RadarReferralsFeedSchema`（`src/lib/radar/referralsFeedSchema.ts`）は本文全体を検証します。両方のリストでは、`RadarReferralSchema` を拡張し、`officialUrl`、`userBenefit`、`projectBenefit`、`termsUrl` フィールドをオプションで追加した `RadarReferralWithDisclosureSchema` を使用します。パーサーは不正なオプションフィールドを無視し、エントリの残りの部分を保持します。各紹介 URL は HTTPS を使用する必要があります。

`RadarFeedSchema`（`feedSchema.ts`）にある旧式のカタログ埋め込み `referrals` フィールドは、すでにキャッシュされているカタログフィードとの後方互換性のために残されています。ただし、`getRadarReferrals()` はこのフィールドを使用しなくなりました。以下の [Accessor](#accessor) を参照してください。

### 同期

`syncRadarReferrals()`（`src/lib/radar/referralsSync.ts`）は、紹介に関してネットワークにアクセスする唯一のモジュールです。`syncRadar()` の契約を完全に踏襲しています。フラグがオフの場合は `disabled`、オプトインが false の場合は `opt_out` となり、`${RADAR_FEED_URL}/v1/referrals/latest` をダウンロードします（カタログと同じ `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` のフォークによる上書きに対応）。正確なレスポンスバイト列に対する Ed25519 署名（`verifyFeedBytes`）を検証し、`RadarReferralsFeedSchema` に対して検証したうえで、`radar_referrals_cache` テーブル（マイグレーション `142_radar_referrals_cache.sql`）にキャッシュします。このテーブルは、カタログの `radar_feed_cache` とは完全に別のものです。10 MB のレスポンス上限と `generatedAt` の下限により、キャッシュ済みのものより古い受信フィードを拒否し、古い署名済みアーティファクトのリプレイを防ぎます。同じタイムスタンプは受け入れられます。サーバーは意図的に community と live の紹介バリアントに同じ決定論的な `generatedAt` を付与するため、基盤となるリンクセットが変わらなくても、署名付きペイロードと提供される tier が変わる可能性があります。例外をスローすることはなく、常にステータスオブジェクトを返します。エラーの `reason` にスタックトレースが含まれることはありません。

紹介キャッシュを最新の状態に保つトリガーは 2 つあり、どちらもカタログ自体の 24 時間周期とは独立しています。

- **読み取り時の同期** — オプトイン後、`GET /api/radar/referrals` は、キャッシュが存在しない場合、または `REFERRALS_STALE_MS`（6 時間、`shouldSyncReferralsOnRead()`）以上古い場合に、レスポンスを返す前にインラインで `syncRadarReferrals()` を呼び出します。これにより、バックグラウンドタイマーを待つことなく、次回のダッシュボード読み込み時に固定リンクが「常に最新」になります。
- **スケジューラーによるサイド同期** — `radarSchedulerTick()`（`scheduler.ts`）は、カタログに使用されるのと同じ 1 時間ごとのティックで、紹介の古さを独立して評価し、期限が来ていれば `syncRadarReferrals()` を呼び出します。これは、そのティックでカタログ自体の期限が来ているかどうかにかかわらず実行され、`RadarTickResult` の形状には影響しません（エラー時は握りつぶされる、ベストエフォートの副作用のみ）。

### Accessor

`src/lib/radar/index.ts` は、読み取り専用のアクセサーを 2 つエクスポートします。フラグがオフの場合、同期に同意していない場合、またはキャッシュが存在しないか無効な場合は、空の結果を返します。

- `getRadarReferrals()` は `radar_referrals_cache` から固定リンクとキャンペーンを読み取り、`RadarReferralsFeedSchema` で検証します。`filterLiveCampaigns()` は、終了日がないキャンペーンと、`validUntil` が未来であるキャンペーンを保持します。キャンペーンは終了時刻になるとレスポンスから削除されます。
- `getDefaultReferralFor(provider)` → そのプロバイダーに対して `isDefault: true` の `fixed` 紹介、または `null`。`fixed` のみを対象とし、キャンペーンがプロバイダーの「デフォルト」リンクとして使用されることはありません。

「プロバイダーのデフォルトとなる紹介はどれか」という実際のルールは、`findDefaultReferral()`（`src/lib/radar/referrals.ts`）にあります。これは **DB のインポートを持たない** 小さな純粋関数であり、`"use client"` コンポーネントに安全にインポートできます。`getRadarReferrals`/`getDefaultReferralFor`（`index.ts` 内）は `@/lib/db/radar` を取り込むため、サーバー専用のままにします。プロバイダーダッシュボードは、ブラウザーに `better-sqlite3` をバンドルしないよう、`index.ts` ではなく `referrals.ts` を直接インポートします（以下を参照）。

### `GET /api/radar/referrals`

他のすべての Radar ルートとまったく同じゲート順に従います。`RADAR_ENABLED` がオフ → `404`（最初にチェックされ、バイト単位で同一の慣性を維持）；未認証 → `401`；それ以外の場合は、古ければ読み取り時の同期（上記を参照）をトリガーし、その後 `{ fixed, campaigns, tier }` とともに `200` を返します。`tier` は（直前に更新された可能性のある）キャッシュ行から直接取得され、純粋に情報提供目的です。フィードサーバーを直接プロキシすることはありません。ルート自身のソースには `fetch(` 呼び出しが含まれておらず、ネットワークアクセスは `syncRadarReferrals()` 内でのみ発生します。これは `/api/radar/catalog` と同じ、ローカルキャッシュのみを使用する原則です。

### `/dashboard/radar` のダッシュボード UI — 「無料クレジット」タブ

新しいルートではなく、既存の Radar ページ（`src/app/(dashboard)/dashboard/radar/page.tsx`）を 2 つ目のタブとして再利用します。これは、ページがすでに取得しているデータのバリエーションである機能のために、ルーティングと i18n の対象範囲を増やさないためです。オプトインすると、タブバーに既存の **Catalog** テーブルと **Free credits** が表示されます。

- `requiredAction` が `Referral link · Prefer no referral?` で始まるカードでは、
  **紹介リンク** を **サインアップ** の横に表示し、その横に **公式ページ（紹介なし）** を表示します。
  `userBenefit` が存在しないか `null` の場合は、公式リンクを主要なリンクにします。プログラム規約には、
  利用可能な場合は専用のリンクがあります。
- アクションが `No referral ·` で始まるカードでは、公式リンクのみを表示します。レガシーカードでは、
  既存の手順と **クレジットを獲得** リンクを表示します。
- キャンペーンでは、存在する場合に終了日を表示します。リンクは `noopener noreferrer` を付けて新しいタブで開きます。

### プロバイダーヘッダー

プロバイダー名から公式ウェブサイトにリンクします。紹介リンクが利用可能な場合、
`ReferralDisclosure` は **紹介リンク** を **サインアップ** の横に表示します。公式ページを主要なアクションにします。
プログラム規約には、利用可能な場合は専用のリンクがあります。

`ProviderDetailPageClient` は `GET /api/radar/referrals` から固定リストを読み取ります。
Radar エントリの `kind` が `fixo`、`isDefault` が true、
`referralDisclosureOf(requiredAction)` が `"referral"` を返し、`officialUrl` が
存在する場合、そのエントリによってヘッダーリンクが提供されます。その公式 URL と紹介リンクは、カタログのリンクより優先されます。

該当する Radar エントリがない場合、`resolveProviderHeaderLinks()` はカタログの
`website` と任意の `referral` を使用します。これは、Radar が無効になっている場合、
同意なしで同期した場合、キャッシュが空の場合、デフォルトの紹介リンクを持たないプロバイダーの場合を対象とします。
レガシーのスポンサーリンクでは、カタログの URL を使用します。

`ProviderSchema` は、プロバイダー定数における任意の `referral` フィールドを検証します。

- `url` は HTTPS の紹介 URL です。
- `userBenefitKey` は英語 UI メッセージ内のキー、または `null` です。
- `termsUrl` はプログラム規約に対する必須の HTTPS URL です。

---

## フィードをセルフホストする方法

カタログを完全に管理したいフォークまたはセルフホスターは、クライアントコードに触れることなく独自のフィードサービスを実行できます。

1. `GET /v1/catalog/latest` エンドポイントを提供し、`RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) を満たす JSON 本文を返します。トップレベルには `feed:
"omniroute-radar"`、`schemaVersion: 2`、`version`、`tier`、`providers`、`models`、
   `quirks`、`totals` を含めます。`x-omniroute-radar-schema: 2` を尊重してください。移行互換サーバーでは、このヘッダーを付けていないリクエストに対して、別途署名された v1 アーティファクトをデフォルトで返す必要があります。
2. Ed25519 鍵ペアでレスポンスの正確なバイト列に署名し、base64 形式の署名を `x-omniroute-feed-signature` レスポンスヘッダーで返します。
3. `RADAR_FEED_URL` を新しいベース URL に、`RADAR_FEED_PUBKEY` を対応する公開鍵（base64-DER SPKI または PEM）に設定します — [環境変数リファレンス](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)を参照してください。
4. Radar 画面を有効にした状態で、`POST /api/radar/settings` (`{ optIn: true }`) を使用してオプトインします。

他のコード変更は必要ありません — `verifyFeedBytes()` が自動的にオーバーライドを取得し（`src/lib/radar/pinnedKeys.ts` の `getFeedPublicKeys()`）、バージョン比較、スキーマ検証、マージルールはセルフホストされたフィードにも同じように適用されます。

紹介リンク（上記の[紹介リンク（無料クレジット）](#referral-links-free-credits)を参照）は、別個のオプションアーティファクトです。`/v1/catalog/latest` のみを提供するフォークでも完全に動作します — `/v1/referrals/latest` からの `404` に対して `syncRadarReferrals()` は `{ status: "error" }` にフォールバックし、キャッシュは単に空のままになります。そのため、`GET /api/radar/referrals` はページの残りの部分を失敗させることなく、`{ fixed: [], campaigns: [], tier: null }` を返し続けます。紹介リンクも提供するには、`RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) を満たす `GET /v1/referrals/latest` を提供し、カタログフィードと同じ Ed25519 鍵ペアで署名してください。

プロモーションでは、オプションの `GET /v1/promotions/latest` アーティファクトを使用します。`src/lib/radar/promotionsSchema.ts` の `parseRadarPromotionsFeed()` が受け入れる形式を提供してください。`x-omniroute-feed-tier` レスポンスヘッダーを `live` に設定し、同じ鍵で正確なバイト列に署名します。

Intel も同様にオプションです。セルフホスターは `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) を使用して `GET /v1/intel/latest` を提供し、共有 Ed25519 鍵で正確なバイト列に署名できます。このエンドポイントからの `404` は、ローカルの Intel キャッシュを消去します。

---

## 関連ドキュメント

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — `/api/radar/*` ルートが従うエラーレスポンスのパターン。
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` のリファレンス。

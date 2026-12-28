# Monitoring & Costs — Navigation Structure (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Group B（プラン16）で実装されました。`src/shared/constants/sidebarVisibility.ts` を参照してください。

---

## 上位ナビゲーション

Group B 適用後のダッシュボードサイドバーには、次の上位セクションがこの順序で表示されます。

```
ホーム
プロバイダー
コンボ
APIキー
設定
分析
コスト          ← 新規（Group B、プラン16）
モニタリング    ← 再編成（Group B、プラン16）
...
```

---

## コストセクション (新規、レベル 1)

パス接頭辞: `/dashboard/costs/`

| アイテム       | URL                                  | 説明                                          |
| -------------- | ------------------------------------ | --------------------------------------------- |
| 概要           | `/dashboard/costs`                   | 集約コストダッシュボード (Analytics から移行) |
| 価格設定       | `/dashboard/costs/pricing`           | モデルごとの価格表                            |
| 予算           | `/dashboard/costs/budget`            | 予算しきい値の+アラート                       |
| クォータの共有 | `/dashboard/costs/quota-share`       | クォータ共有プールの+使用量                   |
| プラン構成     | `/dashboard/costs/quota-share/plans` | プロバイダーごとのプランの上書き              |

**理論的根拠**: 価格設定、予算、および割り当ての共有は、以前は`Monitoring > Costs Parameters`の下にありました。それらを専用の最上位セクションに移動すると、可観測性ツールを経由せずにそれらを検出できるようになります。

---

## モニタリングセクション（再編成）

モニタリングセクションでは、**アクティビティが最上部**に配置され、その後に**3つのサブグループ**が続くようになりました。

```
モニタリング
├── アクティビティ       ← タイムラインフィード（上位項目）
├── ロググループ
│   ├── ログ（すべて）
│   ├── プロキシログ
│   └── コンソールログ
├── 監査グループ
│   ├── 監査ログ
│   ├── MCP監査
│   └── A2A監査
└── システムグループ
    ├── ヘルス
    └── ランタイム
```

### 以前の構造からの変更点

| 変更前                                                                                             | 変更後                                                 |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| アクティビティ = 監査ログを表示する、ログ内のタブ                                                  | アクティビティ = 専用フィード（`/dashboard/activity`） |
| モニタリング内のコストパラメーターグループ                                                         | コストセクションへ移動                                 |
| フラットなリスト：ログ、アクティビティ（ログ）、監査、ヘルス、ランタイム、価格設定、予算、クォータ | 3グループの構造と専用のコストセクション                |

---

## アクティビティと監査ログ

これら 2 つは現在では区別されています。

| 寸法                   | アクティビティ (`/dashboard/activity`)                          | 監査ログ (`/dashboard/audit`)             |
| ---------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| **目的**               | ユーザー向けイベント フィード (「最近起こったこと」)            | コンプライアンス/セキュリティログ         |
| **データソース**       | `GET /api/compliance/audit-log?level=high`                      | `GET /api/compliance/audit-log?level=all` |
| **形式**               | 日ごとにグループ化されたタイムライン、人間が読める動詞+アイコン | 高密度ページ管理テーブル、 50/page        |
| **フィルター**         | イベントタイプのカテゴリ                                        | アクション、重大度、アクター、日付範囲    |
| **輸出**               | 利用不可                                                        | JSONエクスポート                          |
| **アクターフィルター** | 適用できない                                                    | 俳優ごとにフィルタリング可能              |
| **表示されるイベント** | 高レベルのアクションのみ (許可リスト)                           | すべての監査イベント                      |

### 高レベルのアクション許可リスト

`src/lib/audit/highLevelActions.ts`で定義されています。アクティビティ フィードに表示されるイベントを制御します。許可リストには次のものが含まれます。

- プロバイダー資格情報の作成、適用、更新、取り消し、インポートまたはエクスポート、およびブロックされたSSRF試行
- APIキーの作成、再生成、削除、禁止、禁止解除、アクティブ化または非アクティブ化、スコープの変更
- モデル同期によって検出された、プロバイダー カタログから離れたモデルを失った、またはまだ使用しているコンボ。コンボを作成、編集、削除してもイベントは記録されません
- パスワードによるサインイン、失敗した試行のほとんどとログアウト。 `auth.passkey.*`、 `auth.mfa.*`および`cli.connect.*`イベントは監査ログにのみ存在します。
- 設定の更新（失敗したものも含む）
- Webhook create/update/delete
- クォータ プール、プラン、ストアの変更 (`quota.*`アクション、グループ B)
- 同期トークンの作成または取り消し、およびサービスAPIキーの公開

このリストにないイベントは、監査ログにのみ表示されます。

### 新しい高レベルのアクションの追加

`src/lib/audit/highLevelActions.ts`を編集し、アクション文字列を`HIGH_LEVEL_ACTIONS`に追加します。これにはPRが必要です (リストはコードであり、DB 構成可能ではありません)。対応するアイコンを`src/lib/audit/activityIcons.ts`に追加できます。

---

## リダイレクト：`/dashboard/logs/activity`

古いパス `/dashboard/logs/activity` は、
`src/app/(dashboard)/dashboard/logs/activity/page.tsx` 内の `permanentRedirect()` により、
`/dashboard/activity` へ恒久的にリダイレクト（HTTP 308）されます。

従来のサイドバーID `logs-activity` は、古いIDを参照するユーザープリセットが壊れるのを防ぐため、
`HIDEABLE_SIDEBAR_ITEM_IDS` に保持されています（ただし `SIDEBAR_DEFINITIONS` からは削除されています）。

---

## i18n

Group Bで追加された名前空間：

| 名前空間キー            | 対象範囲                                                                   |
| ----------------------- | -------------------------------------------------------------------------- |
| `sidebar.costsSection`  | コストセクションのラベル                                                   |
| `sidebar.activity`      | アクティビティのサイドバー項目                                             |
| `sidebar.logsGroup`     | ログサブグループのラベル                                                   |
| `sidebar.systemGroup`   | システムサブグループのラベル                                               |
| `sidebar.costsOverview` | コスト概要項目                                                             |
| `activity.*`            | アクティビティページのすべての文字列（タイトル、動詞、フィルター、空状態） |

信頼できる情報源となるロケールは `pt-BR` と `en` です。その他の40ロケールはすべて、
`next-intl` のフォールバック機構（`src/i18n/config.ts` で設定）を通じて英語にフォールバックします。

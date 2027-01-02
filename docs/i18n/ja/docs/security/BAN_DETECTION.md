# Account-Ban / Banned-Keyword Detection (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRouteプロバイダーを示すシグナルのアップストリーム エラー応答をスキャンします。**アカウントは永久に無効です**（一時停止 / 非アクティブ化 / ToS 禁止）、一致すると、その接続を**端末の`banned`状態**そのため、リクエストには選択されなくなりました。これが、**設定→復元力→禁止キーワード**設定カードで構成します (「永久的なアカウント禁止の検出をトリガーする追加のキーワード。組み込みのキーワードは常に適用されます。」)。

このページでは、組み込みリスト、検出フロー、その範囲、カスタム キーワードを安全に追加する方法、およびフラグが設定された接続を回復する方法について説明します。ターミナル状態自体は、回復力モデル—の一部です[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) (「ターミナル状態」) を参照してください。

**真実の情報源:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`、 `getMergedBannedSignals()`、 `isAccountDeactivated()`) に加えて、非端末検証クラス (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) とそれを使用する 403 ブランチ用の`open-sse/services/errorClassifier.ts`。

## 組み込みキーワード

これらの 7 つの部分文字列は、カスタム リストに関係なく、常に適用されます (大文字と小文字は区別されません)。

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> このリストは、プロバイダーが禁止文言を変更するにつれて進化します。正式なコピーは`open-sse/services/accountFallback.ts`内の`ACCOUNT_DEACTIVATED_SIGNALS`です。上のブロックをスナップショットとして扱います。

### 禁止ではありません: オペレーターが操作可能な確認プロンプト

`verify your account to continue`**かつては**上のリストにあります。これは禁止信号ではなく、接続を終了させるのではなく回復可能な`PROJECT_ROUTE_ERROR`として分類される`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`に存在します。

Googleクラウド コード / Antigravity 、それを`403 VALIDATION_REQUIRED`として返します。それは**健全で完全に割り当てられたアカウントでの一時的な火災**—ライブ デプロイメントで測定されました (2026 年 9 月 25 日、 `proxy_logs`): 1 つのAntigravity接続は 10 分以内にこれらの 403 のうち 33 を返し、 `active`ままでしたが、17 個のウィンドウすべてでクォータの 100 % を保持している兄弟接続は、によって永久に禁止されました。**シングル**1つ。唯一の違いは、どの試行がたまたま処理されたかということです。

端末の一致は`permanent: true` (1 年間のクールダウン、自動回復なし) であるのに対し、オペレーターはブラウザーで確認プロンプトをクリアするため、この区別は重要です。このフレーズを禁止リストに残すと、 `classifyProviderError`の回復可能なクラウド コード 403 ブランチもこの文言では到達できなくなります。これは、 `accountDeactivated`が最初に—評価されるため、 [#868](https://github.com/cheaper-inference/OmniRoute/pull/868)および[#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452)のGeminiコード アシストに追加されたプロジェクト ルートの回復が実行できなくなるためです。

３つ隣接して、**別**シグナル テーブルは禁止キーワード検出の一部ではありません。

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota枯渇 (`insufficient_quota`、 `credit_balance_too_low`、 `payment required`、…) →ターミナル`credits_exhausted`。
- `OAUTH_INVALID_TOKEN_SIGNALS` —**非終端**;トークンの更新で回復できます。
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —**非終端**;オペレーターは上流でアカウントを再確認する必要があります。 `open-sse/services/errorClassifier.ts`に住んでいます (他の 2 つは`accountFallback.ts`に住んでいます)。上のセクションを参照してください。

注: 次のような一般的な一時的なフレーズ**`rate limit`** / `429`はレート制限/接続クールダウン パスによって処理され、**ない**禁止信号。

## 検出フロー

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- 試合は、**大文字と小文字を区別しない部分文字列**応答を検索する**体**(`isAccountDeactivated`、 `accountFallback.ts`)。
- あ**内蔵**キーワードは提供者自身の言葉のみでカウントされます。 HTMLページは、プロバイダーの前のプロキシまたはCDNから取得されるため、判定ではありません。エラーが引用符の間でのみ繰り返されるキーワード (`Unknown value: '...'`) も 1 つではありません。**カスタム**キーワードも例外ではありません。
- 永続的な`banned`終了は、任意のHTTPステータスで禁止シグナル本体で起動されます。** 408、429、5xxを除く**(禁止フレーズを引用するだけの一時的なステータスは禁止ではありません)、 `markAccountUnavailable` → `checkFallbackError`経由。狭いほど**`deactivated`**ラベルはインライン`chatCore.ts`パスによって書き込まれます。**HTTP 401 / 403** ( `classifyProviderError` → `ACCOUNT_DEACTIVATED`によって分類) 接続に予備のAPIキーがなく、上記の設定によりオフに切り替えられる場合。設定がオフの場合、またはその範囲外の場合、そのパスは`banned`書き込み、 `isActive`そのまま残します。 `markAccountUnavailable()`パスは、_異なる_ 端末ステータス—を書き込むことに注意してください。**`expired`** —同じ`ACCOUNT_DEACTIVATED`信号 ( `resolveTerminalConnectionStatus`経由) のため、どのパスが応答を処理したかに応じて、同じ禁止が`deactivated`または`expired`として現れる可能性があります。 (古いコードのコメントには、「401 本文にこれらの文字列が含まれている場合」 —書かれており、現在の動作を控えめに表現しています。)
- `banned`接続は、端末ステータスがフィルタリングされる場合 (`isTerminalConnectionStatus`、 combo `QUOTA_BLOCKING_CONNECTION_STATUSES`)、選択から除外されます。

## プロバイダーがスキャンされるスコープ—

**すべてのプロバイダー。**チェックは汎用エラー処理パイプラインで実行され、失敗したすべてのアップストリーム リクエストが—を介して流れるかどうかが確認されます。**ない**OAuth/subscriptionスクレイパーにゲートされています。結果の最終状態は次のようになります。**繋がり**、プロバイダごとではありません。

そうは言っても、組み込みの _strings_ は、実際の禁止リスクを伴うsubscription/OAuthプロバイダー (ChatGPT Web Codex、 Claude Web、 Codex、 Muse Spark、 Antigravity) を対象としています。 API キー プロバイダーは、エラー本文に文字どおり部分文字列の 1 つが含まれている場合にのみ検出器をトリップします。

`autoDisableBannedScope` (`all` | `subscription`、デフォルト`all`) は、一致によって`isActive=false`も反転するかどうかを制御します。 `subscription`、ログイン スタイルのシート (有料サブスクリプションと無料アカウント、Web Cookie セッションを含む) を意味します。プリペイドAPIキーの`testStatus=banned`は引き続き記録されますが、それらはルーティング プールに残ります。耐久性のある設計は、プロバイダーごと、アカウントごとにオーバーライドされます。グローバル列挙型が最初のカットです。

`autoDisableBannedAccounts`オフ (デフォルト) の場合、またはスコープ外の場合、拒否されたアカウントは`isActive=true`を保持します。 `banned`ステータスだけで選択から除外され、定期的な資格情報の健全性テストでスキップされるため、依然としてトラフィックは発生しません。資格情報テストに合格しても、アップストリームが拒否を解除したことは証明されません。独自にアップストリームを呼び出すバックグラウンド ジョブ (モデルの同期、モデルのヘルス チェック、クォータの ping とウェイクアップ、クレジットのリセット、毎日のチェックイン) も、 `banned`アカウントをスキップします。トークンの更新、接続テストの失敗、または新しいクールダウンによって、残されたアカウントの`banned`ステータスが置き換えられることはありません。

## カスタム禁止キーワード

キーワードを追加または削除する**設定→復元力→禁止キーワード**( `PATCH /api/settings`を介してグローバル`customBannedSignals`設定として保持されます)。彼らです**に追加されました**組み込みリスト— —に置き換わることはなく、保存時 (および起動時) に`setCustomBannedSignals()`経由でホットリロードされます。各キーワードの上限は 200 文字です。配列の長さの制限はありません。

**⚠誤検知リスク—特定の語句を選択します。**検出は、応答本文全体の生の部分文字列の一致であり、一致は**永続**(1 年間のクールダウン、手動回復)。広範なキーワードを使用すると、完全に正常な接続が禁止される可能性があります。

- **悪い：** `quota`、 `limit`、 `error`、 `denied` —は、多くの一時的なエラーで発生します。
- **良い：**完全な禁止文、例: `your account has been suspended for`、 `account permanently banned`、 `violation of our terms`。

実際の禁止に関してプロバイダーが返す最も長い明確なフレーズを優先します。疑問がある場合は、まず接続の`lastError`確認してから、正確な文言を追加してください。

## フラグが立てられた接続の回復

端末`banned` / `deactivated`の状態**決して自動回復しない**(それらはプロアクティブ回復ティックから除外されます—のみ`unavailable`クールダウンが自動的に回復します)。オペレーターはこれらを明示的にクリアする必要があります。

1. **接続を再テストします**—ダッシュボード**テスト**アクション (`POST /api/providers/{id}/test`);プローブが成功すると、 `testStatus` `active`にリセットされ、エラー フィールドがクリアされます。
2. **資格情報の再認証/編集**OAuthプロバイダーの場合は—、再度サインインします。 API キープロバイダーの場合は、新しいキーを保存します。プロバイダーcreate/importルートは`isActive = true`を設定します。トークンの更新だけでは、残ったアカウントは消去されません。
3. **接続を再度有効にする**—セット`isActive = false` (スコープ`all`、またはOAuth/cookie/session接続の場合は`subscription` ) を自動無効にする場合は、アカウントを修正した後に再びオンに切り替えます。アカウントがオンのままの場合は、オフにしてから再度オンに切り替えます。いずれの場合でも、接続テストの拒否がクリアされるKimiコーディング アカウントを除き、次の定期的な資格情報テストでステータスがクリアされる可能性があります。

個別の「禁止フラグをクリア」ボタンはありません—リカバリは再テスト、再認証、または再有効化され、 [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)の一般的な端末状態ルールに一致します。

## プローブの分離（モデルの全件テスト）

**プローブ起因の障害**（`runAsProbe`内で実行されたモデルの全件テスト / ヘルスチェックディスパッチ）によって接続がプールから削除されることはありません（#9817）。これは**可視化のために記録**されます（`last_error`、`last_error_type`、`error_code`、`last_error_at`）が、クールダウン、終端状態（`banned` / `deactivated` / `credits_exhausted`）、モデル単位のロックアウト、プロバイダーのサーキットブレーカー、5分間のクォータキャッシュ、OAuthトークンの更新、自動無効化など、ルーティングに対する**すべての**変更はスキップされます。無効化が発生するのは、実際のリクエストパスで障害が発生した場合のみです。記録されたエラーにより、フラグが付いたアカウントはトラフィックの処理を継続したままダッシュボードに表示されます。

単一の判定ポイントは`shouldIsolateProbeFailures()`
（`src/shared/utils/probeOrigin.ts`）であり、プローブ起因の障害からルーティング状態を変更する可能性がある**すべての**箇所で参照されます。

- `markAccountUnavailable`（`auth.ts`）— 記録のみ（`lastError`の生テキスト、
  `lastErrorType`、`errorCode`、`lastErrorAt`。`backoffLevel`は意図的に記録**しません**。
  これは選択時の自動減衰をトリガーし、記録を消去してしまうためです）
- `maybeAutoDisableBannedAccount` — 自動無効化なし
- `chatCore` — FORBIDDEN、ACCOUNT_DEACTIVATED、QUOTA_EXHAUSTED（記録のみで、
  終端状態の`credits_exhausted`にはしない）、GEO_BLOCKED（24時間の除外なし）、
  MODEL_NOT_FOUND（`lockModel`なし）、codex 429のアカウントローテーションによるフェイルオーバー
  （`markCodexScopeRateLimited`なし、永続化される`rate_limited_until`なし、
  セッションアフィニティのクリアなし）、`persistCodexQuotaState`（クォータ状態の書き込みなし、
  キャッシュの無効化なし）、`recordKeyHealthStatus`（キーヘルスローテーターは変更されない）
- OAuth更新 — executor baseでのプロアクティブ更新
  （`base.ts`の`execute()`。更新トークンのローテーションを消費しない）と、
  `chatCore`内のリアクティブな401/403パス（`expired`による無効化なし）の両方
- `chat.ts` — プロバイダーのサーキットブレーカーおよび5分間のクォータキャッシュ
  （`markAccountExhaustedFrom429`）はデグレードされない

記録されたエラーにより、フラグが付いたアカウントはトラフィックの処理を継続したままダッシュボードに表示されます。注意: 実際のパスでは`slice(0,100)`で切り詰められるのとは異なり、プローブの記録には**生の**（切り詰められていない）エラーテキストが保存されます。

全件テストをメンテナンスツールとして使用するオペレーターは、以下のいずれかを使用して従来の動作（プローブを実際の生成として扱う）に戻せます。

- `probeCanDisable`設定（`POST /api/settings`に
  `{"probeCanDisable": true}`を指定するか、`key_value` DBを直接編集）、または
- 機能フラグ**`PROBE_CAN_DISABLE=true`**（環境変数またはDBオーバーライド。設定より優先されます）。

フェイルセーフ: フラグまたは設定の検索で例外が発生した場合、分離は有効なまま維持されます。

## ソースファイル

| 関心事項                           | ファイル                                                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| シグナルテーブル + マッチング      | `open-sse/services/accountFallback.ts`                                                                        |
| 終端化 / 永続化                    | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| 自動無効化のスコープ               | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| インライン分類                     | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| 終端状態のリカバリー除外           | `src/lib/quota/connectionRecovery.ts`                                                                         |
| カスタムキーワードのランタイム読込 | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| 設定 UI                            | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

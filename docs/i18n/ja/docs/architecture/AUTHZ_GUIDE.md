# Authorization Guide (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **真実の情報源:** `src/server/authz/`、 `src/shared/constants/publicApiRoutes.ts`、 `src/lib/api/requireManagementAuth.ts`、 `src/shared/utils/apiAuth.ts`

OmniRouteは、すべてのAPIリクエストをゲートするルート認識承認パイプラインがあります。分類は**決定的な**そして**フェールクローズ**—分類できないものはすべて`MANAGEMENT`として扱われ、セッションまたは管理グレードのトークンが必要になります。このページでは、ルートを維持したり、新しいエンドポイントを設計したりするエンジニア向けのモデルについて説明します。

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> 出典: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## 2 つの認証モード

### 1. APIキー (ベアラー)

キーが`manage`スコープを持つ場合、 OpenAI/Anthropic/Gemini-compatibleクライアントAPIsおよびいくつかの管理ルートに使用されます。

```
Authorization: Bearer <api-key>
```

`src/sse/services/auth.ts`の`isValidApiKey()` / `extractApiKey()`によって検証され、 `src/shared/utils/apiAuth.ts`を通じて再エクスポートされます。バリデーターは、 `OMNIROUTE_API_KEY` / `ROUTER_API_KEY`環境変数を永続的なパススルー キーとして受け入れます ( #1350を発行します)。

### 2. ダッシュボードセッション (auth_token cookie)

ダッシュボード ページと管理操作用。

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Cookie は、 JWT検証した場合にのみセッションになります。**そして**`authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`) を運びます。 Cookie のすべてのコンシューマー (ダッシュボード ルート ガード (`isDashboardSessionAuthenticated()`)、authz パイプライン更新、 WebSocketハンドシェイク、ライブ サーバー、 `/api/settings/require-login`、 `/api/auth/status`) はそのヘルパーを通過します。 `JWT_SECRET`で署名された他のJWTs — Cursor CLIパススルー、キーホルダー—の`iss "omniroute" / aud "cursor-cli"`トークンを作成し、セッション (#13298) ではありません。

`src/shared/utils/apiAuth.ts`の`isDashboardSessionAuthenticated()`によって検証されました。パイプラインは、30 日間の有効期間のうち残り 7 日未満になると、 JWTを自動更新します。

セッションは 30 日が経過する前に終了することもあります。これは、すべての minter が`mintDashboardSessionToken` (発行時刻`iat`と ID `jti`) を通過し、検証者が 2 つの設定をチェックするためです。 `sessionsValidAfter`パスワード変更によって設定され、検証を停止する前に発行されるすべてのセッション (パスワードを変更したブラウザーは新しい Cookie を取得します) と、 `POST /api/auth/logout`サインアウトしたセッションの`jti`を追加する`revokedDashboardSessions`です。古いリリースによって作成されたセッションには要求はなく、最初のパスワードが変更されるまで有効です。設定を読み取れない場合、セッションは信頼されていません。

一部の管理ルートは受け入れます**どちらか**モード: cookie OR `Bearer <key>` APIキーが`manage` (または`admin`) スコープを持つ場合)。これにより、v3.8 で追加された「 API呼び出し経由で設定可能」ワークフローが有効になります。

#### オプションのOIDCログイン ゲート (#6973)

ダッシュボード管理者ログインでは、**オプトイン**OIDC (OpenID Connect) フローはデフォルトのパスワード ログインとともに実行されます—パスワード ログインは削除されることはなく、追加されるだけです。

- `settings.oidcEnabled === true`でない限り無効**そして**`oidcIssuer` / `oidcClientId` / `oidcClientSecret`はすべて設定されています (設定→認証)。それ以外の場合、 `GET /api/auth/oidc/login` `400`返します。
- `GET /api/auth/oidc/login`、発行者の`/.well-known/openid-configuration`から`authorization_endpoint`検出し ( `<issuer>/authorize`にフォールバック)、受信リクエスト (`x-forwarded-proto` -aware) からリダイレクトURIを構築し、 `httpOnly` `oidc_state` Cookie に格納されたランダムな`state`を使用してIdPにリダイレクトします。
- `GET /api/auth/oidc/callback` `state`を検証し、認可コードを交換し、発行者のJWKS (`jose`の`createRemoteJWKSet`、 JWKS URIごとにキャッシュ) を介して`issuer`/`audience`チェックでIDトークンの署名を検証します。ダッシュボードの許可には、空ではない`oidcAllowedSubjects`リスト、 `oidcAdmissionClaim`ポリシー、またはその両方が必要です。件名リストは、 `email_verified === true`の場合にのみ`sub`または`email`と一致します。オプションのクレーム ポリシーは、ドットで区切られた ID トークン クレーム パス (たとえば、 `realm_access.roles`) と受け入れられる値の配列を受け取ります。解決されたクレームは、少なくとも 1 つの受け入れられた値を含む文字列の配列である必要があります。両方のポリシーが設定されている場合は、両方が合格する必要があります。 Missing/malformedクレームはフェールクローズされ、どちらのポリシーもないとコールバックはログインを拒否します (`not_configured`)。既存のサブジェクトのみの構成は変更されずに継続されます。
- Keycloakは通常、レルムロールをアクセストークンにマップしますが、必ずしもIDトークンにマップする必要はありません。レルム ロール`admin`を要求するには、そのクライアントに`realm_access.roles`を含むプロトコル マッパーを構成します。**IDトークン**次に、 `oidcAdmissionClaim`を`{ "path": "realm_access.roles", "values": ["admin"] }`に設定します。ロールのみのアドミッションを有効にする前に、このクライアントの実際の ID トークン要求を確認してください。アプリケーションはアクセス トークンのロールを読み取りません。 IdP 側のトークン拒否は、このアプリケーション側のチェックを補足するものではありますが、これに代わるものではありません。
- 成功すると、同じ 30 日間の`auth_token` JWTパスワード ログイン発行 (`src/app/api/auth/login/route.ts`) に加えて、セッションが開かれた方法をマークする`oidc: true`クレームが作成されます。ダッシュボード セッション パイプラインの残りの部分 (自動更新、Cookie フラグ) は変更されません— OIDC、Cookie の付与内容ではなく、Cookie の作成方法のみを置き換えます。デフォルトでは、 IdP roles/groupsを変更しても、既存のOmniRouteセッションは無効になりません。ログアウト、パスワードのローテーション、またはセッションの有効期限が依然として有効期間を決定します。これを変更するには、 [OIDCセッションの再検証」](#oidc-session-revalidation)を参照してください。
- すべての`oidc*`設定 (`oidcEnabled`、 `oidcDisablePasswordLogin`、 `oidcIssuer`、 `oidcClientId`、 `oidcClientSecret`、 `oidcAllowedSubjects`、 `oidcAdmissionClaim`、 `oidcRedirectPath`、 `oidcScopes`、 `oidcSessionRevalidationMinutes`) は`SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) にあります。本体に管理パスワードが`currentPassword` (間違っている場合は`401 PASSWORD_MISMATCH` ) として含まれていない限り、 `PATCH /api/settings` `400 PASSWORD_REQUIRED`応答します。 `oidcDisablePasswordLogin`パスワード _login_ (`POST /api/auth/login`) を拒否しますが、保存されたパスワード ハッシュは保持し、再認証では引き続き`currentPassword`それと照合してチェックします。
- `corsOrigins`と`bruteForceProtection`も`SECURITY_IMPACTING_SETTINGS_KEYS`内にあります。どちらかを緩めるとログイン防御が弱くなるため、同じ`currentPassword`再認証が行われ ([セキュリティ] タブで要求されます)、 JSONインポートによってそれらが削除されます。
- すべてのセキュリティ ポリシー キー— `SECURITY_IMPACTING_SETTINGS_KEYS`エントリ、すべての`oidc*`キー、およびダッシュボード セッション状態—は次のとおりです。**オペレータのみ**`PATCH /api/settings`の場合: 管理スコープのAPIキーまたは`oma_`アクセス トークンは、正しい`currentPassword`を送信した場合でも`403`で拒否され、拒否は`reason: OPERATOR_REQUIRED` ( `src/lib/api/operatorCredential.ts`の`requireOperatorCredential()` ) で`settings.update_failed`として監査されます。通常の設定 (テーマ、表示設定) は、 `manage`キーまたは`admin`アクセス トークンに対して書き込み可能なままです。 `/api/settings`自体 (および`/api/settings/require-login`) のすべての変更には、 `admin`アクセス トークン スコープ ( `src/server/authz/accessScopes.ts`内の`ADMIN_MUTATION_EXACT_PATHS`、正確なパス一致) も必要です。 `GET` `read`ままで、他の`/api/settings/*`サブルート (プロキシ、コンボ デフォルト、モデル エイリアス、圧縮、パージなど) はメソッド推論された`write`スコープを保持します。ただし、新しいアドレスを取得して保存された資格情報 (`src/lib/api/savedCredentialAddress.ts`) を保持するプロキシは例外で、 `admin`が必要です。
- `POST /api/settings/import-json`再認証をスキップするため、パスワードと`currentPassword`、すべての`SECURITY_IMPACTING_SETTINGS_KEYS`エントリ、ダッシュボード セッション状態 (`sessionsValidAfter`、 `oidcSessionsValidAfter`、 `revokedDashboardSessions`) を書き込む前に`IMPORT_STRIPPED_SETTINGS_KEYS` (同じファイル) 内のすべてのキーを削除します。したがって、古いバックアップをインポートしても、パスワードの変更またはサインアウトがすでに終了したセッションを復活させることはできません。

#### OIDCセッションの再検証

`oidcSessionRevalidationMinutes` (デフォルトは`0` =オフ、最大`1440`) は、 OmniRoute ID プロバイダーにOIDCダッシュボード セッションを継続してもよいかどうかを再度尋ねさせます。 `15`は妥当なスタートです。 `PATCH /api/settings`で設定します。 `STORAGE_ENCRYPTION_KEY`が必要です。これがないと、リクエストは`OIDC_REVALIDATION_ENCRYPTION_REQUIRED`で失敗します。パスワードとパスキーのセッション、および`/v1/*`上のOIDCトークンは影響を受けません。

**仕組み。**サインイン時に、リフレッシュ トークンはサーバー上に暗号化されて、そのセッションのレコードに保存されます。 Cookie、ログ、またはAPI応答に記録されることはありません。間隔が経過すると、ダッシュボードを使用するユーザーからの次のリクエストによって、標準の`grant_type=refresh_token`呼び出し (`src/lib/auth/oidcSessionRevalidation.ts`) がトリガーされます。並列リクエストは 1 つの呼び出しを共有し、ローテーションされたリフレッシュ トークンはセッションが継続する前に保存されます。

| プロバイダーの回答                                                                                                  | 結果                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 成功。同じ`iss`と`sub`のIDトークンが許可ルールに合格します。                                                        | セッションは継続します                                                                                                                                   |
| IDトークンなしで成功                                                                                                | 現在の許可リストが件名またはサインイン時に保存された確認済みの電子メールとまだ一致する場合、セッションは続行されます。**ロールは再度チェックされません** |
| 無効なIDトークン、別のユーザー、または入場を許可されなくなったユーザー                                              | セッションが終了します                                                                                                                                   |
| `invalid_grant`                                                                                                     | セッションが終了します                                                                                                                                   |
| タイムアウト、ネットワーク エラー、5xx、または`invalid_client` (間違ったクライアント シークレット) などの別のエラー | 1 分ごとに再試行されます。セッションはさらに 10 分後に終了します                                                                                         |

終了したセッションは、Cookie が受け入れられる場合はどこでも拒否され、 `reason`および`sessionFingerprint`を伴う`auth.oidc.session_ended`として監査されます。設定の変更により複数のセッションが同時に終了すると、1 つの行にフィンガープリントの代わりに`count`が保持されます。

**失効の遅延。**プロバイダーで削除されたユーザーは、次のチェックまで、つまりその間隔までダッシュボードを使用し続けることができます。プロバイダーに接続できない場合、またはタブがポーリングのみである場合、制限は間隔に 10 分を加えたものになります。通常のセッション有効期間は引き続き適用されます。このモードでは、セッションをより早く終了することしかできません。

**制限と副作用:**

- **リフレッシュトークンが必要です。**プロバイダーが何も返さない場合、サインインはチェックできないセッションを開くのではなく、 `oidc_error=no_refresh_token`で失敗します。一部のプロバイダーでは、 `oidcScopes`に`offline_access`が必要です。このようなトークンはプロバイダー自身のSSOセッションよりも存続する可能性があるため、そこでサインアウトしてもOmniRouteセッションが終了しない可能性があります。 `oidcSessionRevalidationMinutes`プロバイダーのリフレッシュ トークンの有効期間より短く設定します。それ以外の場合、各チェックは期限切れのトークンに一致し、セッションが終了します。
- **ロールには更新されたIDトークンが必要です。** OpenID Connect を使用すると、プロバイダーはそれを省略できます。その後、付与の終了が引き続きチェックされ、現在のsubject/verified-emailホワイトリストが件名に適用され、サインイン時に保存された確認済み電子メールが保存されますが、削除されたロールは認識されません。更新されたIDトークンに、アドミッション ルールが読み取ったクレームまたは検証済み電子メールが含まれていない場合、そのトークンは合格せず、セッションは終了します。
- **アイドル状態のタブ。**更新はプロバイダーでのアクティビティとしてカウントされます。ページを開いた場合、またはポインターまたはキーボード入力から 1 分以内のリクエストのみがトリガーされます。ダッシュボードは、有効期間の短い`omniroute_active` cookie を使用して入力を通知しますが、これは何も許可しません。タブを開いたままにするとポーリングは継続されますが、間隔に 10 分を加えた後に拒否されます。人が戻ってくると、その場でチェックが行われ、合格した場合はセッションが続行されます。チェックに失敗した場合、その期限は最終的なものとなります。
- **モードをオンにする**既存のOIDCセッションには更新トークンが保存されていないため、終了します。この機能のないリリースで開かれたセッションには`oidc`マークがなく、パスワード セッションと区別できません。サインアウト、パスワードの変更、または有効期限が切れるまで存続します。セッションが使用されている間は、 `DASHBOARD_SESSION_MAX_AGE_HOURS`より短い絶対制限を設定しない限り、スライディング セッションの更新によって有効期限が繰り上げられます。管理パスワードを変更して一括終了してください。既存のOIDCセッションが終了し、次回のサインインは更新トークンを返すプロバイダーに依存するため、パスワード サインインが無効になっている間はモードをオンにすることは拒否されます。
- **モードをオフにする**保存されているすべてのリフレッシュ トークンを削除します。サインアウト、パスワードの変更、セッションの終了によっても削除されます。期限切れのレコードは、次回のセッション書き込みまたはスケジュールされたクリーンアップ (6 時間ごと) のいずれか早い方の時点で削除されます。
- **`oidcIssuer`または`oidcClientId`変更**影響を受けるセッションは次回のチェック時に終了します。トークンが新しいプロバイダーに送信されることはありません。
- **管理パスワードの変更**OIDCセッションからはブラウザからも署名されます。プロバイダーを通じて再度サインインする必要があります。
- **サインアウトはローカルです。**保存されたトークンは削除されますが、プロバイダーでは取り消されません。
- **バックアップ。**データベースの完全バックアップには、保存されている他の資格情報と同様に、暗号化されたトークンが含まれています。エクスポートのJSON部分はそうではありません。

#### オプションのTOTP 2 要素ログイン (#16619)

設定→セキュリティから登録。オペレータがオンにするまでオフになります (`src/server/auth/dashboardMfa.ts`)。

- **対象となる内容:**パスワード ログイン (`POST /api/auth/login`、その後`POST /api/auth/mfa/verify`が必要) と`omniroute connect` (`POST /api/cli/connect`、パスワードのみの交換を拒否し、コードを`totp`として受け取ります)。
- **対象外となるもの:** OIDC / SSOサインイン (`/api/auth/oidc/callback`) は、 OmniRoute TOTPを要求しません。これはアイデンティティ プロバイダー自身の 2 番目の要素に依存するため、 OIDCが有効な場合はIdPでMFA強制します。
- **回復**(デバイスの紛失、リカバリコードが残っていない、または検証できなくなった要因、たとえば`STORAGE_ENCRYPTION_KEY`変更された後):
  1. `OMNIROUTE_DISABLE_MFA=true`を使用してサーバーを再起動します。
  2. ホスト自体 (ループバック ピアおよびループバック`Host`、 `http://localhost:20128`など) で、パスワードを使用してサインインします。 2 番目の要素は、その原点に対してのみスキップされます。他のすべてのオリジンには依然としてコードが必要です。
  3. [設定→セキュリティ→無効化] で、パスワードを入力し、コードを空白のままにします。 `POST /api/auth/mfa/disable`、変数が設定されており、リクエストがホストから来ている間のみ、 `code`なしで本文を受け入れます。引き続きダッシュボード セッションと現在のパスワードが必要で、 `secondFactor: "recovery_switch"`を使用した`auth.mfa.disabled`として監査されます。
  4. `OMNIROUTE_DISABLE_MFA`設定を解除し、再起動し、必要に応じて再度登録します。

## ルートクラス

`src/server/authz/types.ts` 3 つのクラスを定義します。決定的に分類できないルートは`MANAGEMENT`にフォールバックします。

| クラス       | 説明                                                                                                                                                           | 認証が必要です                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `PUBLIC`     | 明示的に安全なルート—ログイン、ログアウト、ステータス、ヘルス、オンボーディング ブートストラップ。                                                             | なし                                                         |
| `CLIENT_API` | モデル提供エンドポイント— `/api/v1/*`、 `/api/v1beta/*`、およびエイリアス`/v1/*`、 `/v1beta/*`、 `/chat/completions`、 `/responses`、 `/models`、 `/codex/*`。 | 有効な`REQUIRE_API_KEY`機能フラグが有効な場合のベアラー キー |
| `MANAGEMENT` | ダッシュボード ページ、設定、プロバイダー、キー、管理エンドポイント、診断エンドポイント。                                                                      | `manage`スコープを備えたダッシュボード セッションOR Bearer   |

いくつかの`MANAGEMENT`アクションは次のとおりです。**オペレータのみ**: `manage`キーでは十分ではありません。保存されている資格情報のエクスポート (`GET /api/settings/export-json`、 `GET /api/db-backups/export`、 `GET /api/db-backups/exportAll`)、ライブ データのバックアップの復元 ( `dryRun=true`を含む`POST /api/db-backups/import`、 id による`POST /api/db-backups`復元、 `POST /api/settings/import-json`)、復元ポイントの破棄 (`DELETE /api/db-backups`クリーンアップ、および`PATCH /api/db-backups`保持が保持されるためバックアップごとに自動プルーニングが行われるため)、ダッシュボード セッション、ローカルCLIサブジェクト、またはログインが無効になっている必要があります。同期トークン (`POST /api/sync/tokens`) の発行と`admin` CLIアクセス トークン (`POST /api/cli/tokens`) の作成には、すべてのログイン モードでダッシュボード セッションまたはローカルCLIサブジェクトが必要です。任意のスコープのAPIキーと`oma_`アクセス トークンはオペレーターの資格情報ではありません。必要な場合は常に`403`取得します。チェックは`src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) にあります。ログイン設定の変更もオペレータのみです: `POST /api/settings/require-login` (管理パスワードの設定 / `requireLogin`の切り替え) は、パスワードが存在するとそれらの資格情報のみを受け入れます—初回実行ブートストラップ ウィンドウ (パスワードはまだありません) は変更されません—とダッシュボード セッションは、パスワードを置き換えるかログインをオフにするために`currentPassword`送信する必要があります (`403`見つからないか間違っている場合は、 `settings.update_failed`として監査されます)。ローカルのCLIとログインが無効になっているインスタンスはリカバリ パスを保持しており、両方ともデータ ディレクトリを所有するホストにバインドされているため、リカバリ パスなしでパスワードを設定できます。

新しいパスワードにより、ダッシュボード セッションとその前に発行された同期トークンが終了します。古いバックアップを復元すると、パスワード、セッション、同期トークンが作成時の状態に戻ります。

## パイプライン

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

信頼できる内部ヘッダー ( `src/server/authz/headers.ts`で定義) は次のとおりです。**受信リクエストから削除される**分類の前に、 —クライアントは、サブジェクトになりすますために`x-omniroute-auth-*`事前に設定することはできません。

### 保険契約

各ルート クラスには`src/server/authz/policies/`にポリシーがあります。

- **`publicPolicy`** (`policies/public.ts`) —常に`allow({ kind: "anonymous", id: "anonymous" })`を返します。
- **`clientApiPolicy`** (`policies/clientApi.ts`) — Bearer を抽出し、 `validateApiKey()`経由で検証します。有効な`REQUIRE_API_KEY`機能フラグが無効になっている場合にのみ、匿名にフォールスルーされます。有効なフラグは`isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) によって解決されるため、ダッシュボード機能フラグと環境変数によって`/api/v1/*`、 `/api/v1beta/*`、およびエイリアスが一貫して制御されます。リゾルバ障害がフェールクローズされる。クライアントAPIルート (ダッシュボード モデル カタログで使用される`/api/v1/models`を含む) でのダッシュボード セッション リクエストを許可します。 Entra ID SSOが有効な場合、構造的に Entra トークンであるベアラー (3 つの Base64url セグメント、 `RS*` alg、 `kid`) はSSOブランチによって処理されます。**前に**`validateApiKey()`とその判定は最終的な—であり、API キー パスや匿名ブランチへの劣化は決して通過しないため、アイデンティティ プロバイダーの停止がオープン アクセスになることはありません。静的APIキーは影響を受けません。 [「エントラID SSOを](../security/ENTRA_SSO.md)参照してください。
- **`managementPolicy`** (`policies/management.ts`) — 、ダッシュボード セッション、内部モデル同期リクエスト ( `/api/providers/[name]/(sync-models|models)`と照合) を受け入れるか、 `isAuthRequired()` false を返した場合は完全にスキップします。 Bearer トークンが存在するが無効な場合は 403 (`AUTH_001`) を返し、それ以外の場合は 401 を返します。また、認証ブランチ—の前にルート ガード層 (LOCAL_ONLY / ALWAYS_PROTECTED) を適用します。 [「ルート ガード層」](../security/ROUTE_GUARD_TIERS.md)を参照してください。 `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (今日: `/api/mcp/`) のLOCAL_ONLYパスは、ベアラー キーが`manage`/`admin`スコープまたは狭い`mcp:connect`スコープ (`hasMcpConnectOrManageScope`) を伝送する場合、または認証されたダッシュボード セッションを使用する場合、非ループバックからアクセスできます。他のすべてのLOCAL_ONLYパスは、スコープに関係なく厳密なループバックのままです。

ポリシーが成功すると、 `AuthSubject`と`kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`が返されます。ダウンストリーム ハンドラーは、認証ロジックを再実行する代わりに、 `src/server/authz/assertAuth.ts`の`assertAuth(request, "CLIENT_API")`を介してそれを読み取ることができます。

## パブリックルートリスト

`src/shared/constants/publicApiRoutes.ts`は明示的な許可リストです。

リストは次のように分割されます**形**、分割は負荷に耐えます (GHSA-74g9-q8f6-793h)。プレフィックスは`startsWith()`と一致するため、先頭文字を共有するすべての隣接パスとも一致します。 `/api/usage/om-usage` `/api/usage/om-usage<anything>` PUBLICとマークされたプレフィックスとして使用され、 Next はそれを`/api/usage/[connectionId]` —という独自の認証を持たないハンドラーに解決します。

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

読み取り専用ルートはパブリックです**のみ**安全な方法のために。注: `classifyRoute()`、 PUBLICフォールスルー—から`/api/v1/*`と`/api/v1beta/*`を除外します。これらは常に`CLIENT_API`あるため、Bearer-key ポリシーが引き続き適用されます。

## 新しいルートの追加

### パターン 1 — 公開クライアント API エンドポイント（Bearer 認証）

`/api/v1/` および `/api/v1beta/` 配下のルートは、自動的に `CLIENT_API` として分類されます。ミドルウェアが Bearer チェックを強制するため、ルートハンドラーで再度実行する必要はありませんが、必要に応じてサブジェクトを読み取ることができます。

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... ハンドラーのロジック
}
```

### パターン 2 — 管理エンドポイント（セッション、または Bearer + manage）

`src/lib/api/requireManagementAuth.ts` の `requireManagementAuth()` を使用します。

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... ハンドラーのロジック
}
```

`requireManagementAuth()` は、成功時には `null`、エラー時には JSON エラーの `Response` を返します。

- 401 `AUTH_001`「認証が必要です」— 認証情報がまったくない
- 403 — Bearer が無効、**または** Bearer は存在するものの、キーに `manage` / `admin` スコープがない

`hasManageScope(scopes)` は、`"manage"` または `"admin"` の場合に true を返します。

### パターン 3 — 公開許可リストへの追加

利便性ではなく、形状に基づいて追加先のセットを選択してください。単一ルートは `PUBLIC_API_ROUTES_EXACT`（GET 専用の場合は `PUBLIC_READONLY_CORS_API_ROUTES`）に追加します。真のサブツリーのみを `PUBLIC_API_ROUTE_PREFIXES` に追加でき、エントリは**必ず `/` で終わる必要があります**。単一ルートをプレフィックスリストに追加すると、先頭文字列が共通するすべての隣接パスも公開されます。これには、後から追加される動的セグメントの兄弟ルートも含まれます（GHSA-74g9-q8f6-793h）。`tests/unit/public-api-routes.test.ts`、`tests/unit/authz/public-route-exact-match.test.ts`、`tests/unit/authz/classify.test.ts` の単体テストも更新してください。

## スコープ

3 つの名前空間。各チェッカーは独自の文字列のみを読み取ります。 `manage` `read:compression`に対して`scopeMatches`に失敗する理由、および`read`アクセス トークンが`PATCH /api/keys/{id}`失敗する理由を含めて、並べて見ると、 [3 つのスコープの名前空間](../frameworks/MCP-SERVER.md#three-scope-namespaces)になります。

APIキーは`scopes`配列を保持します ( `api_keys.scopes`にJSONとして格納されます。 `src/lib/db/apiKeys.ts`参照)。

### 管理範囲

- `manage` / `admin` — `hasManageScope`。管理APIルートへのベアラー アクセス。
- `mcp:connect`、 `self:usage`、 `self:account-quota`、および`policy:bypass-provider-quota`は、追加的な完全一致スコープです。彼らは`MANAGEMENT_API_KEY_SCOPES`外に座っています。 `mcp:connect` 、 `/api/mcp/`非ループバック カーブアウトのみを開きます。

### MCPツールのスコープ

カタログおよび一致ルール (同一の文字列、または`*`で終わる許可されたスコープ): [MCPツールのスコープ](../frameworks/MCP-SERVER.md#mcp-tool-scopes)。 `src/shared/constants/mcpScopes.ts`の`MCP_SCOPE_LIST`は、完全なカタログではなく、元の型付きサブセットです。 `resolveCallerScopeContext()` MCP認証情報、リクエスト メタデータ、または`OMNIROUTE_MCP_SCOPES`からスコープを解決した後、 `open-sse/mcp-server/scopeEnforcement.ts`で強制が実行されます。 `OMNIROUTE_MCP_ENFORCE_SCOPES=true`グローバルにこれをオンにします (デフォルトは`false`) が、フラグに関係なく、 APIキーに`manage`/`admin`がないHTTP/SSE呼び出し元に対しては常に適用されます ( `open-sse/mcp-server/scopeEnforcement.ts`の`shouldForceScopeEnforcement()`を参照)。

### アクセストークンのスコープ

`oma_live_…`トークンの`read` / `write` / `admin` 、 `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) によってランク付けされます。このランクは、アクセス トークン資格情報にのみ適用されます。 [「管理認証」](../guides/MANAGEMENT-AUTH.md)を参照してください。

## 認証が必要です切り替え

`src/shared/utils/apiAuth.ts`の`isAuthRequired()`次のことを決定します。**どれでも**リクエストに対して認証が強制されます。

- `settings.requireLogin === false` → auth は、常時保護層 ( [「 Route Guard Tiers 」](../security/ROUTE_GUARD_TIERS.md)を参照) と、それが受け入れる認証情報を渡す呼び出しを除き、グローバルに無効になっています。これらの呼び出しには、ログイン時と同じ認証情報が必要です。同期トークンの発行、任意のスコープでのCLIアクセス トークンの生成、 `manage`/`admin`スコープでのAPIキーの作成、そのスコープをキーに付与するか、そのスコープを再生成または公開する場合と同じです。キー ( `src/lib/api/requireManagementAuth.ts`の`requireCredentialForManagementScopedKey()` )。推論専用キーは開いたままになります。保護された機能フラグ (`REQUIRE_API_KEY`、その他のセキュリティ フラグ、および[機能フラグ](../reference/FEATURE_FLAGS.md#rest-api)にリストされているSSRF / TLS / MCP スコープ / サンドボックス フラグ) の書き込みと、 PIIマスキング設定の保存 (`PUT /api/settings/pii`) にも、引き続き資格情報が必要です。
- パスワードが設定されていません**そして**no `INITIAL_PASSWORD` env var →ブートストラップ モードでは、オンボーディング ウィザードとループバック リクエストが許可されますが、公開されたネットワーク リクエストには依然として認証情報が必要です。例外: 保護された機能フラグの書き込みとPIIマスキング設定 (`PUT /api/settings/pii`) の保存には、ループバックからでも認証情報が必要なので、ループバックだけでは十分ではありません。
- DBエラー→失敗して閉じられます (デフォルトでセキュア)。

クライアントのAPIキーの強制では、 `process.env.REQUIRE_API_KEY`直接読み取りではなく、 `src/shared/utils/featureFlags.ts`内の`isRequireApiKeyEnabled()`が使用されます。これはデプロイされたインスタンスにとって重要です。ダッシュボード→機能フラグで`REQUIRE_API_KEY`切り替えると、 DBオーバーライドが保存され`/v1/*`、 `/v1beta/*`、 `/models`、 `/responses`、 `/chat/completions`、 `/codex/*`、およびこのヘルパーを共有する他のクライアント API 認証チェックに直ちに影響します。機能フラグ ストアを読み取れない場合、クライアントAPI認証は失敗し、キーが必要になります。

## 破壊的変更 — v3.8.0

`/api/v1/agents/tasks/*` および `/api/resilience/model-cooldowns` エンドポイントは、**管理認証が必須**になりました（コミット `588a0333`）。以前のように `manage` スコープを持たない通常の API キーを送信するクライアントには、`403` が返されます。移行方法：API Keys ダッシュボードでキーに `manage` スコープを付与するか、ログイン済みのダッシュボードセッションを使用してください。

## 動作変更 — v3.8.2

`/api/mcp/*`（リモート MCP サーバー）は引き続きデフォルトで LOCAL_ONLY ですが、`Authorization: Bearer <api-key>` ヘッダーに `manage` スコープが含まれている場合、ループバック以外からのリクエストも受け付けるようになりました。この例外は、`src/server/authz/routeGuard.ts` の `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` を介してパスごとに明示的に制御されます。同じく LOCAL_ONLY プレフィックスである `/api/cli-tools/runtime/*` は、任意のサブプロセスを起動できるため、意図的にバイパスできないようになっています。ループバック以外から `/api/mcp/*` に送信された匿名リクエストには、引き続き `403 LOCAL_ONLY` が返されます。新しい LOCAL_ONLY パスのデフォルトは、今後も厳格なループバック限定です。[ルートガードの階層](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)を参照してください。

## テスト

- ユニットテスト：`tests/unit/authz/` — `classify.test.ts`、`pipeline.test.ts`、`client-api-policy.test.ts`、`management-policy.test.ts`、`public-policy.test.ts`。
- パブリック許可リスト：`tests/unit/public-api-routes.test.ts`。
- 対象を絞って実行：`node --import tsx/esm --test tests/unit/authz/classify.test.ts`。

## デバッグ

パイプラインは常に応答に次のスタンプを付けます。

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

認証されたリクエストの場合、上流 (ハンドラー側) リクエスト ヘッダーには次のものも含まれます。

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

ハンドラー—内で`assertAuth(req, expectedClass)`使用します。ミドルウェアがバイパスされた場合、コード`AUTHZ_NOT_INITIALIZED`で`AuthzAssertionError`をスローします (テストで構成のリグレッションを検出するのに役立ちます)。

## 関連項目

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — エンドポイントごとの認証マーカー
- [COMPLIANCE.md](../security/COMPLIANCE.md) — 認証イベントの監査ログ
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — 3つのスコープ名前空間とMCPツールスコープカタログ
- ソース: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

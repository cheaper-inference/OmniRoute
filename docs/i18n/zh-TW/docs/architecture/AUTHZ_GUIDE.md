# Authorization Guide (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md)

---

> **真實來源：** `src/server/authz/`、`src/shared/constants/publicApiRoutes.ts`、`src/lib/api/requireManagementAuth.ts`、`src/shared/utils/apiAuth.ts`

OmniRoute 採用具備路由感知能力的授權管線，會控管每個 API 請求。分類是**確定性的**，並採取**失敗關閉（fail-closed）**策略——任何無法分類的內容都會歸類為 `MANAGEMENT`，並要求工作階段或管理級權杖。本頁說明此模型，供維護路由或設計新端點的工程師參考。

![AuthZ 管線（3 個路由類別 + 政策評估）](../diagrams/exported/authz-pipeline.svg)

> 來源：[diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## 兩種認證模式

### API密鑰（承載）

當金鑰具有`manage`範圍時，用於OpenAI/Anthropic/Gemini-compatible客戶端APIs和一些管理路由。

```
Authorization: Bearer <api-key>
```

由`src/sse/services/auth.ts`中的`isValidApiKey()` / `extractApiKey()`驗證並透過`src/shared/utils/apiAuth.ts`重新導出。驗證器也接受`OMNIROUTE_API_KEY` / `ROUTER_API_KEY`環境變數作為持久直通金鑰（問題#1350）。

### 2. 儀表板會話（auth_token cookie）

用於儀表板頁面和管理操作。

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

只有當JWT驗證時cookie才是會話**和**攜帶`authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`)。 cookie 的每個使用者（儀表板路由保護 (`isDashboardSessionAuthenticated()`)、authz 管道刷新、 WebSocket握手、即時伺服器、 `/api/settings/require-login`、 `/api/auth/status`）都會經過此幫助程式。其他使用`JWT_SECRET`簽名的JWTs存在— Cursor CLI直通為密鑰持有者—鑄造`iss "omniroute" / aud "cursor-cli"`代幣，且絕不是會話 (#13298)。

由`isDashboardSessionAuthenticated()`在`src/shared/utils/apiAuth.ts`驗證。當管道的 30 天生命週期只剩下不到 7 天時，管道會自動刷新JWT。

會話也可以在 30 天結束之前結束，因為每個鑄幣者都會經過`mintDashboardSessionToken` （發佈時間`iat`和 id `jti`），並且驗證者會檢查兩個設定： `sessionsValidAfter`，由密碼更改設置，以便在停止驗證之前發出的每個會話（更改密碼的瀏覽器會獲得一個新的 cookie），以及`revokedDashboardSessions`，其中的`POST /api/auth/logout` `jti`將添加到最終的刪除階段。由舊版本建立的會話不包含任何聲明，並且在第一次密碼變更之前保持有效。如果無法讀取設置，則會話不可信。

一些管理路線接受**任何一個**模式：當API鍵具有`manage` （或`admin`）範圍時，cookie OR `Bearer <key>`。這就是啟用 v3.8 中新增的「可透過API呼叫配置」工作流程的原因。

#### 可選的OIDC登入門 (#6973)

儀表板管理員登入也支持**選擇加入**OIDC (OpenID Connect) 與預設密碼登入一起流動—密碼登入永遠不會被刪除，只會被補充：

- 禁用，除非`settings.oidcEnabled === true`**和**`oidcIssuer` / `oidcClientId` / `oidcClientSecret`皆已配置（設定→ Auth）。否則`GET /api/auth/oidc/login`返回`400`。
- `GET /api/auth/oidc/login`從發行者的`/.well-known/openid-configuration`中發現`authorization_endpoint` （回退到`<issuer>/authorize`），根據傳入請求（`x-forwarded-proto` -aware）建構重定向URI，並使用儲存在`httpOnly` `oidc_state` cookie 中的隨機`state`重定向到IdP。
- `GET /api/auth/oidc/callback`驗證`state`，交換授權代碼，並透過發行者的JWKS （`jose`的`createRemoteJWKSet`，根據JWKS URI快取）和`issuer`/`audience`檢查來驗證ID令牌的簽章。儀表板准入需要非空`oidcAllowedSubjects`列表、 `oidcAdmissionClaim`策略或兩者。只有當`email_verified === true`時，主題清單才會符合`sub`或`email`。可選的宣告策略採用點分隔的 ID 令牌宣告路徑（例如`realm_access.roles`）和接受值的陣列；已解決的宣告必須是包含至少一個接受值的字串陣列。如果配置了兩個策略，則兩個策略都必須通過。 Missing/malformed聲明失敗關閉，如果沒有任何策略，回呼將拒絕登入 (`not_configured`)。現有的僅主題配置繼續保持不變。
- Keycloak 通常將領域角色對應到存取令牌，不一定是ID令牌。要需要領域角色`admin`，請為此客戶端配置協定映射器，其中包含`realm_access.roles`**ID代幣**，然後將`oidcAdmissionClaim`設定為`{ "path": "realm_access.roles", "values": ["admin"] }`。在啟用僅角色准入之前，檢查該客戶端的實際 ID 令牌聲明；應用程式不會讀取存取令牌角色。 IdP 端令牌拒絕可以補充但不能取代此應用程式端檢查。
- 成功後，它會產生相同的 30 天`auth_token` JWT密碼登入問題 (`src/app/api/auth/login/route.ts`)，以及標記會話開啟方式的`oidc: true`聲明。儀表板會話管道的其餘部分（自動刷新、cookie 標誌）保持不變— OIDC僅取代 cookie 的產生方式，而不是其授予的內容。預設情況下，對IdP roles/groups的更改不會使現有OmniRoute會話失效；註銷、密碼輪換或會話過期仍然控制著它們的生命週期。請參閱[OIDC會話重新驗證](#oidc-session-revalidation)以更改它。
- 每個`oidc*`設定（`oidcEnabled`、 `oidcDisablePasswordLogin`、 `oidcIssuer`、 `oidcClientId`、 `oidcClientSecret`、 `oidcAllowedSubjects`、 `oidcAdmissionClaim`、 `oidcRedirectPath`、 `oidcScopes`、 `oidcSessionRevalidationMinutes`）都在`SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) 中： `PATCH /api/settings`回答`400 PASSWORD_REQUIRED`除非在主體攜帶管理密碼時`currentPassword`為`401 PASSWORD_MISMATCH`錯誤。 `oidcDisablePasswordLogin`拒絕密碼_login_ (`POST /api/auth/login`)，但保留儲存的密碼哈希，並且重新驗證仍會根據它檢查`currentPassword`。
- `corsOrigins`和`bruteForceProtection`也在`SECURITY_IMPACTING_SETTINGS_KEYS`中：放鬆會削弱登入防禦，因此它們會採用相同的`currentPassword`重新驗證（「安全性」標籤要求這樣做），並且JSON匯入會刪除它們。
- 每個安全性策略金鑰— `SECURITY_IMPACTING_SETTINGS_KEYS`條目、每個`oidc*`鑰和儀表板會話狀態—是**限運營商**在`PATCH /api/settings`上：管理範圍的API金鑰或`oma_`存取權杖即使發送正確的`currentPassword`也會被`403`拒絕，並且拒絕將被審核為`settings.update_failed`和`reason: OPERATOR_REQUIRED` （ `src/lib/api/operatorCredential.ts`中的`requireOperatorCredential()` ）。 `manage`密鑰或`admin`存取權杖的普通設定（主題、顯示首選項）保持可寫入。 `/api/settings`本身（和`/api/settings/require-login`）的每個突變也需要`admin`存取令牌範圍（ `src/server/authz/accessScopes.ts`中的`ADMIN_MUTATION_EXACT_PATHS`，精確路徑匹配）； `GET`保持`read`，其他`/api/settings/*`路由（代理、組合預設值、模型別名、壓縮、清除...）保留方法推斷的`write`範圍，但`src/lib/api/savedCredentialAddress.ts`新位址取得新位址並保留的`admin`。
- `POST /api/settings/import-json`會跳過重新驗證，因此它會在寫入之前刪除`IMPORT_STRIPPED_SETTINGS_KEYS` （同一檔案）中的每個金鑰：密碼和`currentPassword`、每個`SECURITY_IMPACTING_SETTINGS_KEYS`條目以及儀表板會話狀態（`sessionsValidAfter`、 `oidcSessionsValidAfter`、 `revokedDashboardSessions`）。因此，匯入較舊的備份無法恢復密碼變更或登出已結束的會話。

#### OIDC會話重新驗證

`oidcSessionRevalidationMinutes` （預設`0` =關閉，最多`1440`）使OmniRoute再次詢問身分提供者OIDC儀表板會話是否可以繼續。 `15`是一個合理的開始。使用`PATCH /api/settings`設定它。需要`STORAGE_ENCRYPTION_KEY`；如果沒有，請求將失敗並顯示`OIDC_REVALIDATION_ENCRYPTION_REQUIRED`。 `/v1/*`上的密碼和金鑰會話以及OIDC令牌不受影響。

**它是如何運作的。**登入時，刷新令牌會加密儲存在伺服器上的該會話記錄中。它永遠不會放入 cookie、日誌或API回應中。一旦時間間隔過去，使用儀表板的人發出的下一個請求將觸發標準`grant_type=refresh_token`呼叫 (`src/lib/auth/oidcSessionRevalidation.ts`)。並行請求共享一個呼叫，並且在會話繼續之前保存輪換刷新令牌。

| 提供者回答                                                                | 結果                                                                                           |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 成功，獲得通過准入規則的相同`iss`和`sub` ID代幣                           | 會議繼續進行                                                                                   |
| 無需ID幣即可成功                                                          | 如果目前允許清單仍然與登入時保存的主題或經過驗證的電子郵件匹配，則會話將繼續；**不再檢查角色** |
| 無效的ID令牌、其他用戶或不再透過准入的用戶                                | 會議結束                                                                                       |
| `invalid_grant`                                                           | 會議結束                                                                                       |
| 逾時、網路錯誤、5xx 或其他錯誤，例如`invalid_client` （錯誤的用戶端金鑰） | 每分鐘重試一次；會議再過 10 分鐘後結束                                                         |

在接受 cookie 的任何地方，結束的會話都會被拒絕，並被審核為帶有`reason`和`sessionFingerprint` `auth.oidc.session_ended`。當設定變更同時結束多個會話時，一行會攜帶其`count`而不是指紋。

**撤銷延遲。**在提供者處刪除的使用者可以繼續使用儀表板，直到下一次檢查，因此在該時間間隔內。如果無法聯絡到提供者，或選項卡僅進行輪詢，則限制為間隔加上 10 分鐘。正常會話生存期仍然適用：此模式只能提前結束會話。

**限制和副作用：**

- **需要刷新令牌。**如果提供者未傳回任何內容，則登入失敗並顯示`oidc_error=no_refresh_token`而不是開啟無法檢查的會話。一些提供者需要`oidcScopes`中的`offline_access`。這樣的代幣可能比提供者自己的SSO會話的壽命更長，因此在那裡註銷可能不會結束OmniRoute會話。將`oidcSessionRevalidationMinutes`設定為短於提供者刷新令牌的生命週期；否則，每次檢查都會遇到過期令牌並結束會話。
- **角色需要刷新的ID令牌。** OpenID Connect 允許提供者省略它。然後仍然檢查授權的結束，並將當前的subject/verified-email允許清單應用於主題並在登入時保存經過驗證的電子郵件，但不會注意到已刪除的角色。刷新的ID令牌缺少您的准入規則讀取的聲明或經過驗證的電子郵件，因此不會通過它，並且會話結束。
- **空閒選項卡。**刷新可以算作提供者處的活動。只有打開頁面或在指針或鍵盤輸入後一分鐘內發出請求才會觸發。儀表板使用短暫的`omniroute_active` cookie 發出輸入訊號，該 cookie 不會授予任何內容。保持開啟的選項卡會持續輪詢，但在間隔加上 10 分鐘後被拒絕。當該人返回時，將進行檢查，如果通過，會話將繼續。檢查失敗後，截止日期為最終期限。
- **開啟模式**結束現有的OIDC會話，因為它們沒有儲存的刷新令牌。沒有此功能的版本開啟的會話沒有`oidc`標記，並且無法與密碼會話區分開來：它們會持續到登出、密碼變更或過期為止。當其中一個繼續使用時，滑動會話續約會將其到期時間提前，除非`DASHBOARD_SESSION_MAX_AGE_HOURS`設定更短的絕對限制。更改管理密碼以立即結束它們。當密碼登入停用時，會拒絕開啟該模式，因為現有OIDC會話結束，下一次登入將取決於提供者返回刷新權杖。
- **關閉模式**刪除所有儲存的刷新令牌。登出、更改密碼和會話結束也會刪除它們。過期記錄將在下一次會話寫入或計劃清理（每 6 小時）時刪除，以先到者為準。
- **更改`oidcIssuer`或`oidcClientId`**在下次檢查時結束受影響的會話。令牌永遠不會發送給新的提供者。
- **修改管理密碼**從OIDC會話中也可以將該瀏覽器註銷。它必須再次透過提供者登入。
- **註銷是本地的。**它刪除儲存的令牌，但不會在提供者處撤銷它。
- **備份。**完整資料庫備份包含加密令牌，就像其他儲存的憑證一樣。導出的JSON部分則不然。

#### 可選的TOTP雙重登入 (#16619)

從設定→ Security 註冊；關閉直到操作員將其開啟（`src/server/auth/dashboardMfa.ts`）。

- **它涵蓋的內容：**密碼登入（`POST /api/auth/login`，然後需要`POST /api/auth/mfa/verify`）和`omniroute connect` （`POST /api/cli/connect`，拒絕僅密碼交換並將代碼作為`totp`）。
- **它不涵蓋的內容：** OIDC / SSO登入 (`/api/auth/oidc/callback`) 不要求提供OmniRoute TOTP。它依賴於身分提供者自己的第二個因素，因此如果啟用了OIDC，則在IdP中強制執行MFA。
- **恢復**（遺失設備、沒有留下恢復代碼或無法再驗證的因素，例如在`STORAGE_ENCRYPTION_KEY`更改後）：
  1. 使用`OMNIROUTE_DISABLE_MFA=true`重新啟動伺服器。
  2. 在主機本身（環回對等點和環回`Host`，例如`http://localhost:20128`）上，使用密碼登入。僅針對該原點跳過第二個因素；所有其他來源仍然需要該程式碼。
  3. 在「設定→安全性→停用」中，輸入密碼並將代碼留空。只有當設定了變數且請求來自主機時， `POST /api/auth/mfa/disable`才接受不帶`code`的主體；它仍然需要儀表板會話和當前密碼，並被審核為`auth.mfa.disabled`和`secondFactor: "recovery_switch"`。
  4. 取消設定`OMNIROUTE_DISABLE_MFA`，重新啟動，然後根據需要再次註冊。

## 航線等級

`src/server/authz/types.ts`定義了三個類別；任何無法確定性分類的路由都會回退到`MANAGEMENT`。

| 班級         | 描述                                                                                                                                       | 需要身份驗證                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `PUBLIC`     | 明確安全的路由—登入、登出、狀態、運作狀況、入門引導。                                                                                      | 沒有任何                                      |
| `CLIENT_API` | 模型服務端點— `/api/v1/*`、 `/api/v1beta/*`，以及別名`/v1/*`、 `/v1beta/*`、 `/chat/completions`、 `/responses`、 `/models`、 `/codex/*`。 | 啟用有效`REQUIRE_API_KEY`功能標誌時的承載金鑰 |
| `MANAGEMENT` | 儀表板頁面、設定、提供者、金鑰、管理和診斷端點。                                                                                           | 具有`manage`範圍的儀表板會話OR Bearer         |

`MANAGEMENT`一些操作是**限運營商**： `manage`密鑰是不夠的。匯出儲存的憑證（`GET /api/settings/export-json`、 `GET /api/db-backups/export`、 `GET /api/db-backups/exportAll`）、透過即時資料復原備份（`POST /api/db-backups/import`包括`dryRun=true`、 `POST /api/db-backups`透過 id 復原、 `POST /api/settings/import-json`）、銷毀還原點（`DELETE /api/db-backups`清理和`PATCH /api/db-backups`因為其保留的保留會在每次備份後驅動自動修剪）需要儀表板會話、本機板登入 zqj和CLI因為其保留。發出同步令牌 (`POST /api/sync/tokens`) 和鑄造`admin` CLI存取權杖 (`POST /api/cli/tokens`) 需要在每種登入模式下使用儀表板會話或本機CLI主題。任何範圍的API金鑰和`oma_`存取權杖都不是操作員憑證：只要需要，它們就會取得`403`。支票位於`src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) 中。更改登入設定也僅限操作員： `POST /api/settings/require-login` （設定管理密碼/切換`requireLogin`）在密碼存在後僅接受這些憑證—首次執行開機視窗（尚無密碼）未變更—且儀表板會話必須傳送`currentPassword`來取代密碼或關閉登入（ zqbc當開機視窗（尚無密碼）未變更zqba且儀表板會話必須傳送zqbb來取代密碼或關閉登入（`403`當開機或錯誤時，稽核為`settings.update_failed`）。本機CLI和停用登入的執行個體保留復原路徑，並且可以在沒有它的情況下設定密碼，因為兩者都綁定到擁有資料目錄的主機。

新密碼將結束儀表板會話和先前發出的同步令牌。還原較舊的備份會還原建立時的密碼、會話和同步令牌。

## 管線

```
傳入請求 → src/proxy.ts
  → src/server/authz/pipeline.ts 中的 runAuthzPipeline()
    1. 移除受信任的內部標頭（x-omniroute-auth-*、x-omniroute-route-class）
    2. 產生請求 id，透過 classifyRoute() 分類路由
    3. 如果 pathname == "/" → 導向 /dashboard
    4. 如果正在排空（正常關閉）且為 /api/* → 503
    5. 如果為非 GET 的 /api/* → 檢查 checkBodySize() 防護
    6. 如果為 OPTIONS → CORS 預檢 204
    7. 如果 options.enforce == false → 搭配路由類別標頭直接通過
    8. 否則：POLICIES[routeClass].evaluate(ctx)
       - allow  → 加入 x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → 帶有 correlation_id 的 JSON 錯誤（Dashboard 頁面 → 302 /login）
```

受信任的內部標頭（定義於 `src/server/authz/headers.ts`）會在分類前從**傳入請求**中移除 — 用戶端無法預先填入 `x-omniroute-auth-*` 來冒充主體。

### 政策契約

每個路由類別在 `src/server/authz/policies/` 中都有一項政策：

- **`publicPolicy`**（`policies/public.ts`）— 一律回傳 `allow({ kind: "anonymous", id: "anonymous" })`。
- **`clientApiPolicy`**（`policies/clientApi.ts`）— 擷取 Bearer，透過 `validateApiKey()` 進行驗證。只有在有效的 `REQUIRE_API_KEY` 功能旗標停用時，才會退回匿名狀態。有效旗標透過 `isRequireApiKeyEnabled()` 解析（`DB feature flag override > process.env.REQUIRE_API_KEY > default`），因此 Dashboard 功能旗標與環境變數會一致地控管 `/api/v1/*`、`/api/v1beta/*` 及其別名；解析器失敗時會採取拒絕存取。允許 Dashboard 工作階段請求存取用戶端 API 路由（包括 Dashboard 用於模型目錄的 `/api/v1/models`）。
  啟用 Entra ID SSO 時，結構上屬於 Entra 權杖的 Bearer（三個 base64url 區段、`RS*` 演算法、`kid`）會在 `validateApiKey()` **之前**由 SSO 分支處理，且其判定結果為最終結果 — 絕不會退回 API 金鑰路徑或降級為匿名，因此身分提供者中斷不會轉變為開放存取。靜態 API 金鑰不受影響。請參閱 [Entra ID SSO](../security/ENTRA_SSO.md)。
- **`managementPolicy`**（`policies/management.ts`）— 接受 Dashboard 工作階段、內部模型同步請求（符合 `/api/providers/[name]/(sync-models|models)`），或在 `isAuthRequired()` 回傳 false 時完全略過。當存在 Bearer 權杖但無效時，回傳 403（`AUTH_001`）；其他情況回傳 401。此外，會在任何驗證分支之前強制執行路由防護層級（LOCAL_ONLY / ALWAYS_PROTECTED）— 請參閱 [路由防護層級](../security/ROUTE_GUARD_TIERS.md)。`LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` 中的 LOCAL_ONLY 路徑（目前為 `/api/mcp/`）可在非迴路位址來源存取，前提是 Bearer 金鑰帶有 `manage`/`admin` 範圍或狹義的 `mcp:connect` 範圍（`hasMcpConnectOrManageScope`），或具有已驗證的 Dashboard 工作階段；所有其他 LOCAL_ONLY 路徑無論範圍為何，仍嚴格限制為迴路位址。

成功的政策會回傳 `AuthSubject`，其 `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`。下游處理常式可透過 `src/server/authz/assertAuth.ts` 中的 `assertAuth(request, "CLIENT_API")` 讀取該主體，而不必重新執行驗證邏輯。

## 公開路由清單

`src/shared/constants/publicApiRoutes.ts` 是明確的允許清單：

清單依 **形狀** 分割，而此分割具有關鍵作用（GHSA-74g9-q8f6-793h）：前綴會使用 `startsWith()` 進行比對，因此也會比對所有共用其開頭字元的相鄰路徑。
`/api/usage/om-usage` 作為前綴會將 `/api/usage/om-usage<anything>` 標記為 PUBLIC，而 Next 會將其解析為 `/api/usage/[connectionId]` — 這是一個本身沒有驗證機制的處理常式。

```ts
// 真正的子樹。每個項目都必須以 "/" 結尾（由單元測試驗證）。
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // 在 classify 中視為 CLIENT_API，而不是「無驗證的公開路由」
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// 單一路由，使用完全相符方式比對（有或沒有結尾斜線皆可）。
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // 選擇啟用 TOTP 時的登入步驟 2；需要 MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// 也採用 CORS origin 放寬政策的唯讀單一路由。
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// 不採用 CORS 放寬政策的唯讀單一路由。
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

唯讀路由僅在安全方法下才是公開的。注意：`classifyRoute()` 會將 `/api/v1/*` 和 `/api/v1beta/*` 排除在 PUBLIC 回退機制之外 — 這些路由一律是 `CLIENT_API`，因此仍會套用 Bearer 金鑰政策。

## 新增路由

### 模式 1——公開用戶端 API 端點（Bearer 驗證）

位於 `/api/v1/` 和 `/api/v1beta/` 下的路由會自動分類為 `CLIENT_API`。中介軟體會強制執行 Bearer 檢查；路由處理常式不需要再次執行，但可在有需要時讀取主體。

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... 處理常式邏輯
}
```

### 模式 2——管理端點（工作階段或 Bearer + manage）

使用 `src/lib/api/requireManagementAuth.ts` 中的 `requireManagementAuth()`：

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... 處理常式邏輯
}
```

`requireManagementAuth()` 成功時會傳回 `null`，失敗時則會傳回包含 JSON 錯誤的 `Response`：

- 401 `AUTH_001`「需要驗證」——完全沒有憑證
- 403——Bearer 無效，**或**已提供 Bearer，但金鑰缺少 `manage` / `admin` 範圍

對於 `"manage"` 或 `"admin"`，`hasManageScope(scopes)` 會傳回 true。

### 模式 3——新增至公開允許清單

請根據形狀選擇集合，而非貪圖方便。單一路由應放入 `PUBLIC_API_ROUTES_EXACT`（若僅限 GET，則放入 `PUBLIC_READONLY_CORS_API_ROUTES`）；只有真正的子樹才能放入 `PUBLIC_API_ROUTE_PREFIXES`，且它**必須以 `/` 結尾**。將單一路由放入前綴清單，也會一併公開所有開頭字元相同的相鄰路徑——包括日後新增的動態區段同層路由（GHSA-74g9-q8f6-793h）。請更新 `tests/unit/public-api-routes.test.ts`、`tests/unit/authz/public-route-exact-match.test.ts` 和 `tests/unit/authz/classify.test.ts` 中的單元測試。

## 範圍

三個命名空間。每個檢查器只讀取其自身的字串。並排比較（包括為何 `manage` 對 `read:compression` 的 `scopeMatches` 檢查失敗，以及為何 `read` 存取權杖無法執行 `PATCH /api/keys/{id}`），請參閱[三個範圍命名空間](../frameworks/MCP-SERVER.md#three-scope-namespaces)。

API 金鑰帶有 `scopes` 陣列（以 JSON 儲存於 `api_keys.scopes`，請參閱 `src/lib/db/apiKeys.ts`）。

### 管理範圍

- `manage` / `admin` — `hasManageScope`。對管理 API 路由的 Bearer 存取權。
- `mcp:connect`、`self:usage`、`self:account-quota` 和
  `policy:bypass-provider-quota` 是附加的完全相符範圍。它們位於 `MANAGEMENT_API_KEY_SCOPES` 之外。`mcp:connect` 僅開啟 `/api/mcp/` 的非迴路介面例外。

### MCP 工具範圍

目錄與比對規則（相同字串，或以 `*` 結尾的已授予範圍）：
[MCP 工具範圍](../frameworks/MCP-SERVER.md#mcp-tool-scopes)。
`src/shared/constants/mcpScopes.ts` 中的 `MCP_SCOPE_LIST` 是原始的具類型子集，而不是完整目錄。執行強制檢查的位置在
`open-sse/mcp-server/scopeEnforcement.ts`，此流程會在 `resolveCallerScopeContext()` 從 MCP 驗證資訊、請求中繼資料或 `OMNIROUTE_MCP_SCOPES` 解析範圍後執行。
`OMNIROUTE_MCP_ENFORCE_SCOPES=true` 會全域啟用此功能（預設為 `false`），但對於 API 金鑰缺少 `manage`/`admin` 的 HTTP/SSE 呼叫者，無論旗標設定為何，始終會強制執行（請參閱 `open-sse/mcp-server/scopeEnforcement.ts` 中的 `shouldForceScopeEnforcement()`）。

### 存取權杖範圍

`oma_live_…` 權杖上的 `read` / `write` / `admin`，依 `scopeSatisfies` 排序
（`src/lib/accessTokens/scopes.ts`）。此排序僅適用於存取權杖憑證。請參閱[管理驗證](../guides/MANAGEMENT-AUTH.md)。

## 需要驗證切換

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` 會決定要求是否強制執行任何驗證：

- `settings.requireLogin === false` → 全域停用驗證，但 always-protected
  層級除外（請參閱 [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md)），以及會發放其接受之憑證的呼叫仍然需要與啟用登入時相同的憑證，包括簽發同步權杖、以任何範圍建立 CLI 存取權杖，以及建立具有 `manage`/`admin` 範圍的 API 金鑰、將該範圍授予金鑰，或重新產生或揭露此類金鑰
  （`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`）。
  僅限推論的金鑰仍保持開放。寫入受保護的功能旗標（`REQUIRE_API_KEY`、其他 Security 旗標，以及 [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) 中列出的 SSRF / TLS / MCP-scope / sandbox 旗標）和儲存 PII 遮罩設定（`PUT /api/settings/pii`）也仍需要憑證。
- 未設定密碼 **且** 沒有 `INITIAL_PASSWORD` 環境變數 → bootstrap 模式允許 onboarding wizard 和迴路要求，但對外公開的網路要求仍需要憑證。例外：寫入受保護的功能旗標和儲存 PII 遮罩設定（`PUT /api/settings/pii`）即使來自迴路也需要憑證，因此僅有迴路來源在這些情況下並不足夠。
- 任何 DB 錯誤 → 採取拒絕預設（secure-by-default）。

用戶端 API 金鑰強制執行使用 `isRequireApiKeyEnabled()` in `src/shared/utils/featureFlags.ts`，而不是直接讀取 `process.env.REQUIRE_API_KEY`。這對已部署的執行個體很重要：在 Dashboard → Feature Flags 中切換 `REQUIRE_API_KEY` 會儲存 DB 覆寫值，並立即影響 `/v1/*`、`/v1beta/*`、`/models`、`/responses`、`/chat/completions`、`/codex/*`，以及其他共用此 helper 的用戶端 API 驗證檢查。如果無法讀取功能旗標儲存區，用戶端 API 驗證會採取拒絕預設，並要求金鑰。

## 破壞性變更 — v3.8.0

`/api/v1/agents/tasks/*` 與 `/api/resilience/model-cooldowns` 端點**現在需要管理驗證**（提交 `588a0333`）。先前傳送不含 `manage` 範圍之一般 API 金鑰的用戶端會收到 `403`。遷移方式：在 API Keys 儀表板中將 `manage` 範圍授予該金鑰，或使用已登入的儀表板工作階段。

## 行為變更 — v3.8.2

`/api/mcp/*`（遠端 MCP 伺服器）預設仍為 LOCAL_ONLY，但現在當 `Authorization: Bearer <api-key>` 標頭所帶的金鑰具有 `manage` 範圍時，會接受非迴路位址請求。此例外會透過 `src/server/authz/routeGuard.ts` 中的 `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`，明確地依各路徑加以控管；同屬 LOCAL_ONLY 的前綴 `/api/cli-tools/runtime/*` 刻意不允許略過此限制，因為它可以產生任意子行程。來自非迴路位址、對 `/api/mcp/*` 發出的匿名請求仍會傳回 `403 LOCAL_ONLY`——任何新的 LOCAL_ONLY 路徑預設仍會嚴格限制為僅允許迴路位址。請參閱[路由防護層級](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)。

## 測試

- 單元測試：`tests/unit/authz/` — `classify.test.ts`、`pipeline.test.ts`、`client-api-policy.test.ts`、`management-policy.test.ts`、`public-policy.test.ts`。
- 公開允許清單：`tests/unit/public-api-routes.test.ts`。
- 執行特定測試：`node --import tsx/esm --test tests/unit/authz/classify.test.ts`。

## 偵錯

管道始終使用以下標記標記回應：

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

對於經過身份驗證的請求，上游（處理程序端）請求標頭還包括：

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

在處理程序—中使用`assertAuth(req, expectedClass)`如果中間件被繞過，它會拋出帶有代碼`AUTHZ_NOT_INITIALIZED`的`AuthzAssertionError` （有助於在測試中捕獲配置回歸）。

## 參閱

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 每個端點的身份驗證標記
- [COMPLIANCE.md](../security/COMPLIANCE.md) — 身份驗證事件的稽核日誌
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — 三個範圍命名空間和 MCP 工具範圍目錄
- 來源：`src/server/authz/`、`src/lib/api/requireManagementAuth.ts`

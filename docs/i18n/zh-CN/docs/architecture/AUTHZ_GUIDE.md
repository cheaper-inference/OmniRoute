# Authorization Guide (中文 (简体))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **事实来源：** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute有一个路由感知授权管道，可以控制每个API请求。分类是**确定性的**和**故障关闭**—任何无法分类的内容最终都会成为`MANAGEMENT`并需要会话或管理级令牌。本页介绍了工程师维护路线或设计新端点的模型。

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> 来源： [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## 两种认证模式

### API密钥（承载）

当密钥具有`manage`范围时，用于OpenAI/Anthropic/Gemini-compatible客户端APIs和一些管理路由。

```
Authorization: Bearer <api-key>
```

由`src/sse/services/auth.ts`中的`isValidApiKey()` / `extractApiKey()`验证并通过`src/shared/utils/apiAuth.ts`重新导出。验证器还接受`OMNIROUTE_API_KEY` / `ROUTER_API_KEY`环境变量作为持久直通密钥（问题#1350）。

### 2. 仪表板会话（auth_token cookie）

用于仪表板页面和管理操作。

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

只有当JWT验证时cookie才是会话**和**携带`authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`)。 cookie 的每个使用者（仪表板路由保护 (`isDashboardSessionAuthenticated()`)、authz 管道刷新、 WebSocket握手、实时服务器、 `/api/settings/require-login`、 `/api/auth/status`）都会经过该帮助程序。其他使用`JWT_SECRET`签名的JWTs存在— Cursor CLI直通为密钥持有者—铸造`iss "omniroute" / aud "cursor-cli"`代币，并且绝不是会话 (#13298)。

由`isDashboardSessionAuthenticated()`在`src/shared/utils/apiAuth.ts`中验证。当管道的 30 天生命周期只剩下不到 7 天时，管道会自动刷新JWT。

会话也可以在 30 天结束之前结束，因为每个铸币者都会经过`mintDashboardSessionToken` （发布时间`iat`和 id `jti`），并且验证者会检查两个设置： `sessionsValidAfter`，由密码更改设置，以便在停止验证之前发出的每个会话（更改密码的浏览器会获得一个新的 cookie），以及`revokedDashboardSessions`， `POST /api/auth/logout`将注销会话的`jti`添加到其中。由旧版本创建的会话不包含任何声明，并且在第一次密码更改之前保持有效。如果无法读取设置，则会话不可信。

一些管理路线接受**任何一个**模式：当API键具有`manage` （或`admin`）范围时，cookie OR `Bearer <key>`。这就是启用 v3.8 中添加的“可通过API调用配置”工作流程的原因。

#### 可选的OIDC登录门 (#6973)

仪表板管理员登录还支持**选择加入**OIDC (OpenID Connect) 与默认密码登录一起流动—密码登录永远不会被删除，只会被补充：

- 禁用，除非`settings.oidcEnabled === true`**和**`oidcIssuer` / `oidcClientId` / `oidcClientSecret`均已配置（设置→ Auth）。否则`GET /api/auth/oidc/login`返回`400`。
- `GET /api/auth/oidc/login`从发行者的`/.well-known/openid-configuration`中发现`authorization_endpoint` （回退到`<issuer>/authorize`），根据传入请求（`x-forwarded-proto` -aware）构建重定向URI，并使用存储在`httpOnly` `oidc_state` cookie 中的随机`state`重定向到IdP。
- `GET /api/auth/oidc/callback`验证`state`，交换授权代码，并通过发行者的JWKS （`jose`的`createRemoteJWKSet`，根据JWKS URI缓存）和`issuer`/`audience`检查来验证ID令牌的签名。仪表板准入需要非空`oidcAllowedSubjects`列表、 `oidcAdmissionClaim`策略或两者。仅当`email_verified === true`时，主题列表才匹配`sub`或`email`。可选的声明策略采用点分隔的 ID 令牌声明路径（例如`realm_access.roles`）和接受值的数组；已解决的声明必须是包含至少一个接受值的字符串数组。如果配置了两个策略，则两个策略都必须通过。 Missing/malformed声明失败关闭，如果没有任何策略，回调将拒绝登录 (`not_configured`)。现有的仅主题配置继续保持不变。
- Keycloak 通常将领域角色映射到访问令牌，不一定是ID令牌。要需要领域角色`admin`，请为此客户端配置一个协议映射器，其中包含`realm_access.roles`**ID代币**，然后将`oidcAdmissionClaim`设置为`{ "path": "realm_access.roles", "values": ["admin"] }`。在启用仅角色准入之前，检查该客户端的实际 ID 令牌声明；应用程序不读取访问令牌角色。 IdP 端令牌拒绝可以补充但不能取代此应用程序端检查。
- 成功后，它会生成相同的 30 天`auth_token` JWT密码登录问题 (`src/app/api/auth/login/route.ts`)，以及标记会话打开方式的`oidc: true`声明。仪表板会话管道的其余部分（自动刷新、cookie 标志）保持不变— OIDC仅替换 cookie 的生成方式，而不是其授予的内容。默认情况下，对IdP roles/groups的更改不会使现有OmniRoute会话失效；注销、密码轮换或会话过期仍然控制着它们的生命周期。请参阅[OIDC会话重新验证](#oidc-session-revalidation)来更改它。
- 每个`oidc*`设置（`oidcEnabled`、 `oidcDisablePasswordLogin`、 `oidcIssuer`、 `oidcClientId`、 `oidcClientSecret`、 `oidcAllowedSubjects`、 `oidcAdmissionClaim`、 `oidcRedirectPath`、 `oidcScopes`、 `oidcSessionRevalidationMinutes`）都在`SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) 中： `PATCH /api/settings`回答`400 PASSWORD_REQUIRED`除非主体携带管理密码`currentPassword` （错误时为`401 PASSWORD_MISMATCH` ）。 `oidcDisablePasswordLogin`拒绝密码_login_ (`POST /api/auth/login`)，但保留存储的密码哈希，并且重新身份验证仍会根据它检查`currentPassword`。
- `corsOrigins`和`bruteForceProtection`也在`SECURITY_IMPACTING_SETTINGS_KEYS`中：放松会削弱登录防御，因此它们会采用相同的`currentPassword`重新验证（“安全”选项卡要求这样做），并且JSON导入会删除它们。
- 每个安全策略密钥— `SECURITY_IMPACTING_SETTINGS_KEYS`条目、每个`oidc*`密钥和仪表板会话状态—是**仅限运营商**在`PATCH /api/settings`上：管理范围的API密钥或`oma_`访问令牌即使发送正确的`currentPassword`也会被`403`拒绝，并且拒绝将被审核为`settings.update_failed`和`reason: OPERATOR_REQUIRED` （ `src/lib/api/operatorCredential.ts`中的`requireOperatorCredential()` ）。 `manage`密钥或`admin`访问令牌的普通设置（主题、显示首选项）保持可写。 `/api/settings`本身（和`/api/settings/require-login`）的每个突变也需要`admin` 访问令牌范围（ `src/server/authz/accessScopes.ts`中的`ADMIN_MUTATION_EXACT_PATHS`，精确路径匹配）； `GET`保持`read`，其他`/api/settings/*`路由（代理、组合默认值、模型别名、压缩、清除...）保留方法推断的`write`范围，但获取新地址并保留其保存的凭据 (`src/lib/api/savedCredentialAddress.ts`) 的代理除外，它需要`admin`。
- `POST /api/settings/import-json`会跳过重新身份验证，因此它会在写入之前删除`IMPORT_STRIPPED_SETTINGS_KEYS` （同一文件）中的每个密钥：密码和`currentPassword`、每个`SECURITY_IMPACTING_SETTINGS_KEYS`条目以及仪表板会话状态（`sessionsValidAfter`、 `oidcSessionsValidAfter`、 `revokedDashboardSessions`）。因此，导入较旧的备份无法恢复密码更改或注销已结束的会话。

#### OIDC会话重新验证

`oidcSessionRevalidationMinutes` （默认`0` =关闭，最多`1440`）使OmniRoute再次询问身份提供者OIDC仪表板会话是否可以继续。 `15`是一个合理的开始。使用`PATCH /api/settings`设置它。需要`STORAGE_ENCRYPTION_KEY`；如果没有，请求将失败并显示`OIDC_REVALIDATION_ENCRYPTION_REQUIRED`。 `/v1/*`上的密码和密钥会话以及OIDC令牌不受影响。

**它是如何运作的。**登录时，刷新令牌会加密存储在服务器上的该会话记录中。它永远不会放入 cookie、日志或API响应中。一旦时间间隔过去，使用仪表板的人发出的下一个请求将触发标准`grant_type=refresh_token`调用 (`src/lib/auth/oidcSessionRevalidation.ts`)。并行请求共享一个调用，并且在会话继续之前保存轮换刷新令牌。

| 提供者回答                                                                | 结果                                                                                           |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 成功，获得通过准入规则的相同`iss`和`sub` ID代币                           | 会议继续进行                                                                                   |
| 无需ID币即可成功                                                          | 如果当前允许列表仍然与登录时保存的主题或经过验证的电子邮件匹配，则会话将继续；**不再检查角色** |
| 无效的ID令牌、其他用户或不再通过准入的用户                                | 会议结束                                                                                       |
| `invalid_grant`                                                           | 会议结束                                                                                       |
| 超时、网络错误、5xx 或其他错误，例如`invalid_client` （错误的客户端密钥） | 每分钟重试一次；会议再过 10 分钟后结束                                                         |

在接受 cookie 的任何地方，结束的会话都会被拒绝，并被审核为带有`reason`和`sessionFingerprint` `auth.oidc.session_ended`。当设置更改同时结束多个会话时，一行会携带其`count`而不是指纹。

**撤销延迟。**在提供者处删除的用户可以继续使用仪表板，直到下一次检查，因此在该时间间隔内。如果无法联系到提供者，或者选项卡仅进行轮询，则限制为间隔加上 10 分钟。正常会话生存期仍然适用：此模式只能提前结束会话。

**限制和副作用：**

- **需要刷新令牌。**如果提供程序未返回任何内容，则登录失败并显示`oidc_error=no_refresh_token`而不是打开无法检查的会话。一些提供者需要`oidcScopes`中的`offline_access`。这样的令牌可能比提供者自己的SSO会话的寿命更长，因此在那里注销可能不会结束OmniRoute会话。将`oidcSessionRevalidationMinutes`设置为短于提供者刷新令牌的生命周期；否则，每次检查都会遇到过期令牌并结束会话。
- **角色需要刷新的ID令牌。** OpenID Connect 允许提供者省略它。然后仍然检查授权的结束，并将当前的subject/verified-email允许列表应用于主题并在登录时保存经过验证的电子邮件，但不会注意到已删除的角色。刷新的ID令牌缺少您的准入规则读取的声明或经过验证的电子邮件，因此不会通过它，并且会话结束。
- **空闲选项卡。**刷新可以算作提供者处的活动。只有打开页面或在指针或键盘输入后一分钟内发出请求才会触发。仪表板使用短暂的`omniroute_active` cookie 发出输入信号，该 cookie 不会授予任何内容。保持打开状态的选项卡会持续轮询，但在间隔加上 10 分钟后被拒绝。当该人返回时，将进行检查，如果通过，会话将继续。检查失败后，截止日期即为最终期限。
- **开启模式**结束现有的OIDC会话，因为它们没有存储的刷新令牌。没有此功能的版本打开的会话没有`oidc`标记，并且无法与密码会话区分开来：它们会持续到注销、密码更改或过期为止。当其中一个继续使用时，滑动会话续订会将其到期时间提前，除非`DASHBOARD_SESSION_MAX_AGE_HOURS`设置更短的绝对限制。更改管理密码以立即结束它们。当禁用密码登录时，会拒绝打开该模式，因为现有OIDC会话结束，下一次登录将取决于提供程序返回刷新令牌。
- **关闭模式**删除所有存储的刷新令牌。注销、更改密码和会话结束也会删除它们。过期记录将在下一次会话写入或计划清理（每 6 小时）时删除，以先到者为准。
- **更改`oidcIssuer`或`oidcClientId`**在下次检查时结束受影响的会话。令牌永远不会发送给新的提供者。
- **修改管理密码**从OIDC会话中也可以将该浏览器注销。它必须再次通过提供者登录。
- **注销是本地的。**它删除存储的令牌，但不会在提供者处撤销它。
- **备份。**完整数据库备份包含加密令牌，就像其他存储的凭据一样。导出的JSON部分则不然。

#### 可选的TOTP双因素登录 (#16619)

从设置→ Security 注册；关闭直到操作员将其打开（`src/server/auth/dashboardMfa.ts`）。

- **它涵盖的内容：**密码登录（`POST /api/auth/login`，然后需要`POST /api/auth/mfa/verify`）和`omniroute connect` （`POST /api/cli/connect`，拒绝仅密码交换并将代码作为`totp`）。
- **它不涵盖的内容：** OIDC / SSO登录 (`/api/auth/oidc/callback`) 不要求提供OmniRoute TOTP。它依赖于身份提供者自己的第二个因素，因此如果启用了OIDC，则在IdP中强制执行MFA。
- **恢复**（丢失设备、没有留下恢复代码或无法再验证的因素，例如在`STORAGE_ENCRYPTION_KEY`更改后）：
  1. 使用`OMNIROUTE_DISABLE_MFA=true`重新启动服务器。
  2. 在主机本身（环回对等点和环回`Host`，例如`http://localhost:20128`）上，使用密码登录。仅针对该原点跳过第二个因素；所有其他来源仍然需要该代码。
  3. 在“设置→安全→禁用”中，输入密码并将代码留空。仅当设置了变量且请求来自主机时， `POST /api/auth/mfa/disable`才接受不带`code`的主体；它仍然需要仪表板会话和当前密码，并被审核为`auth.mfa.disabled`和`secondFactor: "recovery_switch"`。
  4. 取消设置`OMNIROUTE_DISABLE_MFA`，重新启动，然后根据需要再次注册。

## 航线等级

`src/server/authz/types.ts`定义了三个类；任何无法确定性分类的路由都会回退到`MANAGEMENT`。

| 班级         | 描述                                                                                                                                       | 需要身份验证                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `PUBLIC`     | 明确安全的路由—登录、注销、状态、运行状况、入门引导。                                                                                      | 没有任何                                      |
| `CLIENT_API` | 模型服务端点— `/api/v1/*`、 `/api/v1beta/*`，以及别名`/v1/*`、 `/v1beta/*`、 `/chat/completions`、 `/responses`、 `/models`、 `/codex/*`。 | 启用有效`REQUIRE_API_KEY`功能标志时的承载密钥 |
| `MANAGEMENT` | 仪表板页面、设置、提供程序、密钥、管理和诊断端点。                                                                                         | 具有`manage`范围的仪表板会话OR Bearer         |

`MANAGEMENT`一些操作是**仅限运营商**： `manage`密钥是不够的。导出存储的凭据（`GET /api/settings/export-json`、 `GET /api/db-backups/export`、 `GET /api/db-backups/exportAll`）、通过实时数据恢复备份（`POST /api/db-backups/import`包括`dryRun=true`、 `POST /api/db-backups`通过 id 恢复、 `POST /api/settings/import-json`）、销毁恢复点（`DELETE /api/db-backups`清理和`PATCH /api/db-backups`因为其保留的保留会在每次备份后驱动自动修剪）需要仪表板会话、本地CLI主题或禁用登录。发出同步令牌 (`POST /api/sync/tokens`) 和铸造`admin` CLI访问令牌 (`POST /api/cli/tokens`) 需要在每种登录模式下使用仪表板会话或本地CLI主题。任何范围的API密钥和`oma_`访问令牌都不是操作员凭证：只要需要，它们就会获取`403`。支票位于`src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) 中。更改登录设置也仅限操作员： `POST /api/settings/require-login` （设置管理密码/切换`requireLogin`）在密码存在后仅接受这些凭据—首次运行引导窗口（尚无密码）未更改—且仪表板会话必须发送`currentPassword`来替换密码或关闭登录（`403`当丢失或错误时，审核为`settings.update_failed`）。本地CLI和禁用登录的实例保留恢复路径，并且可以在没有它的情况下设置密码，因为两者都绑定到拥有数据目录的主机。

新密码将结束仪表板会话和之前发出的同步令牌。恢复较旧的备份会恢复创建时的密码、会话和同步令牌。

## 管道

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

可信内部标头（在`src/server/authz/headers.ts`中定义）是**从传入请求中剥离**分类之前—客户端无法预先填充`x-omniroute-auth-*`来模拟主题。

### 保单合同

每个路由类在`src/server/authz/policies/`中都有一个策略：

- **`publicPolicy`** (`policies/public.ts`) —始终返回`allow({ kind: "anonymous", id: "anonymous" })`。
- **`clientApiPolicy`** (`policies/clientApi.ts`) —提取 Bearer，通过`validateApiKey()`进行验证。仅当有效`REQUIRE_API_KEY`功能标志被禁用时才会转为匿名。有效标志通过`isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) 解析，因此仪表板功能标志和环境变量一致地管理`/api/v1/*`、 `/api/v1beta/*`和别名；解析器故障无法关闭。允许客户端API路由（包括仪表板模型目录使用的`/api/v1/models`）上的仪表板会话请求。当启用 Entra ID SSO时，结构上是 Entra 令牌的 Bearer（三个 base64url 段、 `RS*` alg、 `kid`）由SSO分支处理**前**`validateApiKey()`及其判决是最终的—它永远不会落入 API 密钥路径或降级为匿名分支，因此身份提供者中断不能成为开放访问。静态API密钥不受影响。参见[Entra ID SSO](../security/ENTRA_SSO.md) 。
- **`managementPolicy`** (`policies/management.ts`) —接受仪表板会话、内部模型同步请求（与`/api/providers/[name]/(sync-models|models)`匹配），或者如果`isAuthRequired()`返回 false，则完全跳过。当不记名令牌存在但无效时返回 403 (`AUTH_001`)，否则返回 401。还在任何 auth 分支—查看[Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md)之前强制执行路由保护层 (LOCAL_ONLY / ALWAYS_PROTECTED)。当承载密钥携带`manage`/`admin`范围或窄`mcp:connect`范围 (`hasMcpConnectOrManageScope`) 时，或者使用经过身份验证的仪表板会话时，可以从非环回访问`LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`中的LOCAL_ONLY路径（今天： `/api/mcp/`）；无论范围如何，所有其他LOCAL_ONLY路径都保持严格环回。

成功的策略会返回`AuthSubject`和`kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`。下游处理程序可以通过`src/server/authz/assertAuth.ts`中的`assertAuth(request, "CLIENT_API")`读取它，而不是重新运行身份验证逻辑。

## 公共路线列表

`src/shared/constants/publicApiRoutes.ts`是显式允许列表：

该列表分为**形状**，并且分割是承载的（GHSA-74g9-q8f6-793h）：前缀与`startsWith()`匹配，因此它也匹配共享其前导字符的每个相邻路径。 `/api/usage/om-usage`作为标记为`/api/usage/om-usage<anything>` PUBLIC前缀，Next 将其解析为`/api/usage/[connectionId]` —一个没有自己的身份验证的处理程序。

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

只读路由是公开的**仅有的**以获得安全的方法。注意： `classifyRoute()`从PUBLIC失败的—中排除`/api/v1/*`和`/api/v1beta/*`它们始终是`CLIENT_API`因此承载密钥策略仍然适用。

## 添加新路由

### 模式 1——公共客户端 API 端点（Bearer 身份验证）

`/api/v1/` 和 `/api/v1beta/` 下的路由会自动归类为 `CLIENT_API`。中间件会强制执行 Bearer 检查；路由处理程序不需要重复执行，但可以在有用时读取主体信息。

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... 处理程序逻辑
}
```

### 模式 2——管理端点（会话或 Bearer + manage）

使用 `src/lib/api/requireManagementAuth.ts` 中的 `requireManagementAuth()`：

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... 处理程序逻辑
}
```

`requireManagementAuth()` 成功时返回 `null`，失败时返回 JSON 错误 `Response`：

- 401 `AUTH_001` "需要身份验证"——完全没有凭据
- 403——Bearer 无效，**或者**存在 Bearer 但密钥缺少 `manage` / `admin` 作用域

对于 `"manage"` 或 `"admin"`，`hasManageScope(scopes)` 返回 true。

### 模式 3——添加到公共允许列表

应根据形态而非便利性选择集合。单一路由应放入 `PUBLIC_API_ROUTES_EXACT`（如果仅限 GET，则放入 `PUBLIC_READONLY_CORS_API_ROUTES`）；只有真正的子树才应放入 `PUBLIC_API_ROUTE_PREFIXES`，并且它**必须以 `/` 结尾**。将单一路由放入前缀列表，还会公开所有与其具有相同起始字符的相邻路径——包括以后添加的动态段同级路由（GHSA-74g9-q8f6-793h）。更新 `tests/unit/public-api-routes.test.ts`、`tests/unit/authz/public-route-exact-match.test.ts` 和 `tests/unit/authz/classify.test.ts` 中的单元测试。

## 范围

三个命名空间。每个检查器只读取自己的字符串。并行的内容包括为什么`manage`对于`read:compression`无法使用`scopeMatches`以及为什么`read`访问令牌不能`PATCH /api/keys/{id}`，是[三个范围命名空间](../frameworks/MCP-SERVER.md#three-scope-namespaces)。

API键携带`scopes`数组（在`api_keys.scopes`中存储为JSON ，请参阅`src/lib/db/apiKeys.ts`）。

### 管理范围

- `manage` / `admin` — `hasManageScope`。承载访问管理API路由。
- `mcp:connect`、 `self:usage`、 `self:account-quota`和`policy:bypass-provider-quota`是附加的精确匹配范围。他们坐在`MANAGEMENT_API_KEY_SCOPES`外面。 `mcp:connect`仅打开`/api/mcp/`非环回剥离。

### MCP工具范围

目录和匹配规则（相同的字符串，或以`*`结尾的授予范围）： [MCP工具范围](../frameworks/MCP-SERVER.md#mcp-tool-scopes)。 `src/shared/constants/mcpScopes.ts`中的`MCP_SCOPE_LIST`是原始类型子集，而不是完整目录。 `resolveCallerScopeContext()`解析MCP身份验证信息、请求元数据或`OMNIROUTE_MCP_SCOPES`的范围后，在`open-sse/mcp-server/scopeEnforcement.ts`中运行强制执行。 `OMNIROUTE_MCP_ENFORCE_SCOPES=true`在全局范围内打开它（默认`false`），但对于API密钥缺少`manage`/`admin` （请参阅`open-sse/mcp-server/scopeEnforcement.ts`中的`shouldForceScopeEnforcement()` ）的HTTP/SSE调用者始终强制执行，无论标志如何。

### 访问令牌范围

`oma_live_…`代币上的`read` / `write` / `admin` ，按`scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) 排名。此等级仅适用于访问令牌凭证。请参阅[管理身份验证](../guides/MANAGEMENT-AUTH.md)。

## 需要身份验证 切换

`src/shared/utils/apiAuth.ts`中的`isAuthRequired()`决定是否**任何**对请求强制执行身份验证：

- `settings.requireLogin === false` → auth 全局禁用，除了始终受保护的层（请参阅[Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ）以及分发其接受的凭证的调用，这些调用需要与登录时相同的凭证：发出同步令牌、在任何范围内生成CLI访问令牌、使用`manage`/`admin`范围创建API密钥、将该范围授予密钥，或者重新生成或显示此类密钥（ `src/lib/api/requireManagementAuth.ts`中的`requireCredentialForManagementScopedKey()` ）。仅推理键保持打开状态。写入受保护的功能标志（`REQUIRE_API_KEY`、其他安全标志以及[功能标志](../reference/FEATURE_FLAGS.md#rest-api)中列出的SSRF / TLS / MCP-scope / 沙箱标志）并保存PII屏蔽设置 (`PUT /api/settings/pii`) 也仍然需要凭据。
- 没有配置密码**和**no `INITIAL_PASSWORD` env var →引导模式允许加入向导和环回请求，但公开的网络请求仍然需要凭据。例外：写入受保护的功能标志并保存PII屏蔽设置（`PUT /api/settings/pii`）甚至需要来自环回的凭据，因此环回本身是不够的。
- 任何DB错误→都会失败关闭（默认安全）。

客户端API密钥强制执行使用`src/shared/utils/featureFlags.ts`中的`isRequireApiKeyEnabled()` ，而不是直接`process.env.REQUIRE_API_KEY`读取。这对于已部署的实例很重要：在仪表板→功能标志中切换`REQUIRE_API_KEY`会存储DB覆盖并立即影响`/v1/*`、 `/v1beta/*`、 `/models`、 `/responses`、 `/chat/completions`、 `/codex/*`和共享此帮助器的其他客户端 API 身份验证检查。如果无法读取功能标志存储，则客户端API auth 将无法关闭并需要密钥。

## 破坏性变更 — v3.8.0

`/api/v1/agents/tasks/*` 和 `/api/resilience/model-cooldowns` 端点**现在需要管理身份验证**（提交 `588a0333`）。此前发送不含 `manage` 作用域的普通 API 密钥的客户端将收到 `403`。迁移方式：在 API Keys 仪表板中为密钥授予 `manage` 作用域，或使用已登录的仪表板会话。

## 行为变更 — v3.8.2

`/api/mcp/*`（远程 MCP 服务器）默认仍为 LOCAL_ONLY，但当 `Authorization: Bearer <api-key>` 标头中的密钥具有 `manage` 作用域时，现在会接受非环回请求。此例外通过 `src/server/authz/routeGuard.ts` 中的 `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` 按路径显式控制；同级的 LOCAL_ONLY 前缀 `/api/cli-tools/runtime/*` 被有意设为不可绕过，因为它可以生成任意子进程。来自非环回地址、对 `/api/mcp/*` 的匿名请求仍会返回 `403 LOCAL_ONLY`——任何新增 LOCAL_ONLY 路径的默认策略仍为严格仅限环回。参见[路由守卫层级](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out)。

## 测试

- 单元测试：`tests/unit/authz/` — `classify.test.ts`、`pipeline.test.ts`、`client-api-policy.test.ts`、`management-policy.test.ts`、`public-policy.test.ts`。
- 公开允许列表：`tests/unit/public-api-routes.test.ts`。
- 运行指定测试：`node --import tsx/esm --test tests/unit/authz/classify.test.ts`。

## 调试

管道始终使用以下标记标记响应：

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

对于经过身份验证的请求，上游（处理程序端）请求标头还包括：

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

在处理程序—中使用`assertAuth(req, expectedClass)`如果中间件被绕过，它会抛出带有代码`AUTHZ_NOT_INITIALIZED`的`AuthzAssertionError` （有助于在测试中捕获配置回归）。

## 参见

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — 每个端点的认证标记
- [COMPLIANCE.md](../security/COMPLIANCE.md) — 认证事件的审计日志
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — 三个范围命名空间和 MCP 工具范围目录
  来源：`src/server/authz/`，`src/lib/api/requireManagementAuth.ts`

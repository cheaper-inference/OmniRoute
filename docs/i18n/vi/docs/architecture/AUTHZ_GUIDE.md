# Authorization Guide (Tiếng Việt)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Nguồn của sự thật:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute có một quy trình ủy quyền nhận biết tuyến đường giúp xử lý mọi yêu cầu API. Phân loại là** mang tính quyết định** Và** không đóng được** — bất kỳ thứ gì không thể phân loại đều sẽ trở thành `MANAGEMENT` và yêu cầu mã thông báo cấp phiên hoặc cấp quản lý. Trang này giải thích mô hình dành cho các kỹ sư duy trì tuyến đường hoặc thiết kế điểm cuối mới.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Nguồn: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Hai chế độ xác thực

### 1. Khóa API (Người mang)

Được sử dụng cho OpenAI/Anthropic/Gemini-compatible client APIs và một số tuyến quản lý khi khóa có phạm vi `manage`.

```
Authorization: Bearer <api-key>
```

Được xác thực bởi `isValidApiKey()` / `extractApiKey()` trong `src/sse/services/auth.ts` và được xuất lại thông qua `src/shared/utils/apiAuth.ts`. Trình xác thực cũng chấp nhận các biến `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env dưới dạng các khóa chuyển tiếp liên tục (vấn đề #1350).

### 2. Phiên bảng điều khiển (cookie auth_token )

Đối với các trang bảng điều khiển và hoạt động quản trị.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Cookie chỉ là phiên khi JWT xác minh** Và** mang `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Mọi người sử dụng cookie (bảo vệ lộ trình bảng điều khiển (`isDashboardSessionAuthenticated()`), làm mới đường dẫn authz, bắt tay WebSocket, máy chủ trực tiếp, `/api/settings/require-login`, `/api/auth/status`) đều đi qua trình trợ giúp đó. JWTs khác được ký với `JWT_SECRET` tồn tại — Cursor CLI truyền qua `iss "omniroute" / aud "cursor-cli"` mã thông báo cho người nắm giữ khóa — và không bao giờ là phiên (#13298).

Được xác minh bởi `isDashboardSessionAuthenticated()` trong `src/shared/utils/apiAuth.ts`. Đường dẫn tự động làm mới JWT khi nó chỉ còn ít hơn 7 ngày trong vòng đời 30 ngày của nó.

Một phiên cũng có thể kết thúc trước khi hết 30 ngày, vì mỗi máy đào đều trải qua `mintDashboardSessionToken` (thời gian phát hành `iat` và id `jti`) và trình xác minh sẽ kiểm tra hai cài đặt: `sessionsValidAfter`, được đặt bằng cách thay đổi mật khẩu để mỗi phiên được phát hành trước khi ngừng xác minh (trình duyệt đã thay đổi mật khẩu sẽ nhận được một cookie mới) và `revokedDashboardSessions`, mà `POST /api/auth/logout` sẽ thêm `jti` của phiên đăng xuất. Các phiên được tạo bởi bản phát hành cũ hơn không có yêu cầu và vẫn hợp lệ cho đến khi thay đổi mật khẩu đầu tiên. Nếu không thể đọc được cài đặt thì phiên đó không đáng tin cậy.

Một số tuyến quản lý chấp nhận** hoặc** chế độ: cookie OR `Bearer <key>` khi khóa API có phạm vi `manage` (hoặc `admin`). Đây là tính năng cho phép quy trình làm việc "có thể định cấu hình thông qua cuộc gọi API " được thêm vào trong v3.8.

#### Cổng đăng nhập OIDC tùy chọn (#6973)

Đăng nhập quản trị viên bảng điều khiển cũng hỗ trợ** chọn tham gia** Luồng OIDC (OpenID Connect) cùng với đăng nhập mật khẩu mặc định — đăng nhập mật khẩu không bao giờ bị xóa, chỉ được bổ sung:

- Bị vô hiệu hóa trừ khi `settings.oidcEnabled === true`** Và** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` đều được định cấu hình (Cài đặt → Auth). `GET /api/auth/oidc/login` trả về `400` nếu không.
- `GET /api/auth/oidc/login` phát hiện ra `authorization_endpoint` từ `/.well-known/openid-configuration` của nhà phát hành (quay trở lại `<issuer>/authorize`), xây dựng URI chuyển hướng từ yêu cầu đến (`x-forwarded-proto` -aware) và chuyển hướng đến IdP với một `state` ngẫu nhiên được lưu trữ trong cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` xác thực `state`, trao đổi mã ủy quyền và xác minh chữ ký của mã thông báo ID thông qua JWKS của nhà phát hành (`jose`'s `createRemoteJWKSet`, được lưu trong bộ nhớ cache trên mỗi JWKS URI) bằng kiểm tra `issuer`/`audience`. Việc đăng ký trang tổng quan yêu cầu danh sách `oidcAllowedSubjects` không trống, chính sách `oidcAdmissionClaim` hoặc cả hai. Danh sách chủ đề chỉ khớp với `sub` hoặc `email` khi `email_verified === true`. Chính sách xác nhận quyền sở hữu tùy chọn có đường dẫn xác nhận quyền sở hữu mã thông báo ID được phân tách bằng dấu chấm (ví dụ: `realm_access.roles`) và một mảng các giá trị được chấp nhận; xác nhận quyền sở hữu đã được giải quyết phải là một chuỗi các chuỗi chứa ít nhất một giá trị được chấp nhận. Nếu cả hai chính sách đều được định cấu hình thì cả hai đều phải vượt qua. Khiếu nại Missing/malformed không được đóng và không có chính sách nào, lệnh gọi lại sẽ từ chối đăng nhập (`not_configured`). Các cấu hình chỉ dành cho chủ đề hiện tại vẫn tiếp tục không thay đổi.
- Keycloak thường ánh xạ các vai trò lãnh thổ vào mã thông báo truy cập, không nhất thiết phải là mã thông báo ID. Để yêu cầu vai trò khu vực `admin`, hãy định cấu hình trình ánh xạ giao thức cho ứng dụng khách này bao gồm `realm_access.roles` trong** mã thông báo ID** , sau đó đặt `oidcAdmissionClaim` thành `{ "path": "realm_access.roles", "values": ["admin"] }`. Kiểm tra xác nhận quyền sở hữu mã thông báo ID thực tế cho khách hàng này trước khi cho phép nhập học chỉ có vai trò; ứng dụng không đọc vai trò mã thông báo truy cập. Việc từ chối mã thông báo phía IdP có thể bổ sung nhưng không thay thế việc kiểm tra phía ứng dụng này.
- Khi thành công, nó sẽ giải quyết vấn đề đăng nhập mật khẩu `auth_token` JWT trong 30 ngày tương tự (`src/app/api/auth/login/route.ts`), cộng với yêu cầu `oidc: true` đánh dấu cách phiên được mở. Phần còn lại của quy trình phiên bảng điều khiển (tự động làm mới, cờ cookie) không thay đổi — OIDC chỉ thay thế cách tạo cookie chứ không thay thế những gì nó cấp. Theo mặc định, các thay đổi đối với IdP roles/groups không làm mất hiệu lực các phiên OmniRoute hiện có; đăng xuất, xoay mật khẩu hoặc hết hạn phiên vẫn chi phối thời gian tồn tại của chúng. Xem [xác nhận lại phiên OIDC](#oidc-session-revalidation) để thay đổi điều đó.
- Mọi cài đặt `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) đều ở dạng `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` trả lời `400 PASSWORD_REQUIRED` trừ khi phần thân mang mật khẩu quản lý là `currentPassword` (`401 PASSWORD_MISMATCH` khi nó sai). `oidcDisablePasswordLogin` từ chối mật khẩu _login_ (`POST /api/auth/login`) nhưng vẫn giữ hàm băm mật khẩu được lưu trữ và xác thực lại vẫn kiểm tra `currentPassword` đối với nó.
- `corsOrigins` và `bruteForceProtection` cũng nằm trong `SECURITY_IMPACTING_SETTINGS_KEYS` : việc nới lỏng sẽ làm suy yếu khả năng bảo vệ đăng nhập, do đó, chúng thực hiện cùng một xác thực lại `currentPassword` (tab Bảo mật yêu cầu điều đó) và quá trình nhập JSON sẽ loại bỏ chúng.
- Mọi khóa chính sách bảo mật — các mục nhập `SECURITY_IMPACTING_SETTINGS_KEYS`, mọi khóa `oidc*` và trạng thái phiên bảng điều khiển — là** chỉ dành cho người vận hành** trên `PATCH /api/settings`: khóa API trong phạm vi quản lý hoặc mã thông báo truy cập `oma_` bị từ chối với `403` ngay cả khi nó gửi đúng `currentPassword` và việc từ chối được kiểm tra là `settings.update_failed` với `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` trong `src/lib/api/operatorCredential.ts`). Các cài đặt thông thường (chủ đề, tùy chọn hiển thị) vẫn có thể ghi được đối với khóa `manage` hoặc mã thông báo truy cập `admin`. Mọi đột biến của chính `/api/settings` (và của `/api/settings/require-login`) cũng cần phạm vi mã thông báo truy cập `admin` (`ADMIN_MUTATION_EXACT_PATHS` trong `src/server/authz/accessScopes.ts`, khớp đường dẫn chính xác); `GET` vẫn giữ nguyên `read` và các tuyến phụ `/api/settings/*` khác (proxy, mặc định kết hợp, bí danh mô hình, nén, thanh lọc…) giữ phạm vi `write` được suy ra theo phương thức, ngoại trừ proxy nhận địa chỉ mới và giữ thông tin xác thực đã lưu của nó (`src/lib/api/savedCredentialAddress.ts`), cần `admin`.
- `POST /api/settings/import-json` bỏ qua quá trình xác thực lại đó, do đó, nó bỏ mọi khóa trong `IMPORT_STRIPPED_SETTINGS_KEYS` (cùng một tệp) trước khi ghi: mật khẩu và `currentPassword`, mọi mục nhập `SECURITY_IMPACTING_SETTINGS_KEYS` và trạng thái phiên bảng điều khiển (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Do đó, việc nhập bản sao lưu cũ hơn không thể phục hồi phiên đã thay đổi mật khẩu hoặc đăng xuất đã kết thúc.

#### xác nhận lại phiên OIDC

`oidcSessionRevalidationMinutes` (mặc định `0` = tắt, nhiều nhất `1440`) khiến OmniRoute hỏi lại nhà cung cấp danh tính xem phiên bảng điều khiển OIDC có thể tiếp tục hay không. `15` là một khởi đầu hợp lý. Đặt nó với `PATCH /api/settings`. Nó cần `STORAGE_ENCRYPTION_KEY`; không có yêu cầu nào thì thất bại với `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Phiên mật khẩu và mật mã cũng như mã thông báo OIDC trên `/v1/*` không bị ảnh hưởng.

**Nó hoạt động như thế nào.** Khi đăng nhập, mã thông báo làm mới được lưu trữ trên máy chủ, được mã hóa, trong bản ghi của phiên đó. Nó không bao giờ được đặt trong cookie, nhật ký hoặc phản hồi API. Sau khi khoảng thời gian trôi qua, yêu cầu tiếp theo từ một người sử dụng trang tổng quan sẽ kích hoạt lệnh gọi `grant_type=refresh_token` tiêu chuẩn (`src/lib/auth/oidcSessionRevalidation.ts`). Các yêu cầu song song chia sẻ một cuộc gọi và mã thông báo làm mới xoay vòng sẽ được lưu trước khi phiên tiếp tục.

| Câu trả lời của nhà cung cấp                                                                         | Kết quả                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thành công, với mã thông báo ID cho cùng một `iss` và `sub` vượt qua các quy tắc nhập học            | Phiên tiếp tục                                                                                                                                        |
| Thành công mà không cần mã thông báo ID                                                              | Phiên tiếp tục nếu danh sách cho phép hiện tại vẫn khớp với chủ đề hoặc email đã xác minh được lưu khi đăng nhập;** vai trò không được kiểm tra lại** |
| Mã thông báo ID không hợp lệ, người dùng khác hoặc người dùng không còn vượt qua được quyền truy cập | Phiên kết thúc                                                                                                                                        |
| `invalid_grant`                                                                                      | Phiên kết thúc                                                                                                                                        |
| Hết thời gian chờ, lỗi mạng, 5xx hoặc một lỗi khác như `invalid_client` (sai bí mật ứng dụng khách)  | Đã thử lại mỗi phút; phiên kết thúc sau 10 phút nữa                                                                                                   |

Phiên kết thúc bị từ chối ở mọi nơi cookie được chấp nhận và được kiểm tra dưới dạng `auth.oidc.session_ended` với `reason` và `sessionFingerprint`. Khi thay đổi cài đặt kết thúc nhiều phiên cùng lúc, một hàng sẽ mang `count` của chúng thay vì dấu vân tay.

**Trì hoãn thu hồi.** Người dùng bị xóa tại nhà cung cấp có thể tiếp tục sử dụng trang tổng quan cho đến lần kiểm tra tiếp theo, cứ như vậy trong khoảng thời gian đó. Nếu không thể liên hệ được với nhà cung cấp hoặc tab chỉ đang thăm dò ý kiến, giới hạn là khoảng thời gian cộng thêm 10 phút. Thời gian tồn tại của phiên bình thường vẫn được áp dụng: chế độ này chỉ có thể kết thúc phiên sớm hơn.

**Hạn chế và tác dụng phụ:**

- **Yêu cầu làm mới mã thông báo.** Nếu nhà cung cấp không trả về kết quả nào thì việc đăng nhập không thành công bằng `oidc_error=no_refresh_token` thay vì mở một phiên không thể kiểm tra được. Một số nhà cung cấp cần `offline_access` trong `oidcScopes`. Mã thông báo như vậy có thể tồn tại lâu hơn phiên SSO của chính nhà cung cấp, vì vậy việc đăng xuất khỏi đó có thể không kết thúc phiên OmniRoute. Đặt `oidcSessionRevalidationMinutes` ngắn hơn thời gian tồn tại của mã thông báo làm mới của nhà cung cấp; nếu không, mỗi lần kiểm tra sẽ gặp một mã thông báo đã hết hạn và kết thúc phiên.
- **Các vai trò cần có mã thông báo ID được làm mới.** OpenID Connect cho phép nhà cung cấp bỏ qua nó. Sau đó, thời điểm kết thúc cấp phép vẫn được kiểm tra và danh sách cho phép subject/verified-email hiện tại được áp dụng cho chủ đề và email đã xác minh được lưu khi đăng nhập nhưng không nhận thấy vai trò đã xóa. Mã thông báo ID được làm mới thiếu xác nhận quyền sở hữu hoặc email đã xác minh mà quy tắc nhập học của bạn đọc sẽ không vượt qua được và phiên kết thúc.
- **Các tab nhàn rỗi.** Việc làm mới có thể được tính là hoạt động tại nhà cung cấp. Chỉ mở một trang hoặc một yêu cầu trong vòng một phút sau khi nhập con trỏ hoặc bàn phím, sẽ kích hoạt một trang. Trang tổng quan gửi tín hiệu đầu vào bằng cookie `omniroute_active` tồn tại trong thời gian ngắn, không mang lại kết quả gì. Một tab còn mở sẽ tiếp tục bỏ phiếu nhưng bị từ chối sau khoảng thời gian cộng thêm 10 phút. Khi người đó quay lại, việc kiểm tra sẽ được thực hiện sau đó và phiên tiếp tục nếu nó thành công. Sau khi kiểm tra không thành công, thời hạn đó là cuối cùng.
- **Bật chế độ** kết thúc các phiên OIDC hiện có vì chúng không có mã thông báo làm mới được lưu trữ. Các phiên được mở bằng bản phát hành không có tính năng này không có dấu `oidc` và không thể phân biệt được với các phiên mật khẩu: chúng kéo dài cho đến khi đăng xuất, thay đổi mật khẩu hoặc hết hạn. Trong khi một phiên vẫn được sử dụng, việc gia hạn phiên trượt sẽ chuyển thời hạn hết hạn về phía trước, trừ khi `DASHBOARD_SESSION_MAX_AGE_HOURS` đặt giới hạn tuyệt đối ngắn hơn. Thay đổi mật khẩu quản lý để kết thúc chúng cùng một lúc. Việc bật chế độ này bị từ chối trong khi tính năng đăng nhập bằng mật khẩu bị tắt vì các phiên OIDC hiện tại kết thúc và lần đăng nhập tiếp theo sẽ phụ thuộc vào việc nhà cung cấp trả lại mã thông báo làm mới.
- **Tắt chế độ** xóa tất cả các mã thông báo làm mới được lưu trữ. Đăng xuất, thay đổi mật khẩu và kết thúc phiên cũng xóa chúng. Một bản ghi đã hết hạn sẽ bị xóa ở phiên ghi tiếp theo hoặc dọn dẹp theo lịch trình (6 giờ một lần), tùy điều kiện nào đến trước.
- **Thay đổi `oidcIssuer` hoặc `oidcClientId`** kết thúc các phiên bị ảnh hưởng ở lần kiểm tra tiếp theo. Mã thông báo không bao giờ được gửi đến nhà cung cấp mới.
- **Thay đổi mật khẩu quản lý** từ một phiên OIDC cũng sẽ đăng xuất trình duyệt đó. Nó phải đăng nhập lại thông qua nhà cung cấp.
- **Đăng xuất là địa phương.** Nó xóa mã thông báo được lưu trữ nhưng không thu hồi mã thông báo đó tại nhà cung cấp.
- **Sao lưu.** Bản sao lưu cơ sở dữ liệu đầy đủ chứa các mã thông báo được mã hóa, giống như các thông tin xác thực được lưu trữ khác. Phần JSON của xuất khẩu thì không.

#### Đăng nhập hai yếu tố TOTP tùy chọn (#16619)

Đã đăng ký từ Cài đặt → Security; tắt cho đến khi người vận hành bật nó lên (`src/server/auth/dashboardMfa.ts`).

- **Nó bao gồm những gì:** đăng nhập mật khẩu (`POST /api/auth/login`, sau đó cần `POST /api/auth/mfa/verify`) và `omniroute connect` (`POST /api/cli/connect`, từ chối trao đổi chỉ bằng mật khẩu và lấy mã là `totp`).
- **Những gì nó không bao gồm:** đăng nhập OIDC / SSO (`/api/auth/oidc/callback`) không yêu cầu OmniRoute TOTP. Nó dựa vào yếu tố thứ hai của chính nhà cung cấp danh tính, vì vậy hãy thực thi MFA trong IdP nếu OIDC được bật.
- **Sự hồi phục** (thiết bị bị mất, không còn mã khôi phục hoặc yếu tố không thể xác minh được nữa, chẳng hạn như sau khi `STORAGE_ENCRYPTION_KEY` thay đổi):
  1. Khởi động lại máy chủ bằng `OMNIROUTE_DISABLE_MFA=true`.
  2. Trên chính máy chủ (loopback ngang hàng và loopback `Host`, chẳng hạn như `http://localhost:20128`), đăng nhập bằng mật khẩu. Yếu tố thứ hai chỉ được bỏ qua đối với nguồn gốc đó; mọi nguồn gốc khác vẫn cần mã.
  3. Trong Cài đặt → Security → Tắt, nhập mật khẩu và để trống mã. `POST /api/auth/mfa/disable` chỉ chấp nhận phần thân không có `code` trong khi biến được đặt và yêu cầu đến từ máy chủ; nó vẫn yêu cầu phiên bảng điều khiển và mật khẩu hiện tại và được kiểm tra dưới dạng `auth.mfa.disabled` với `secondFactor: "recovery_switch"`.
  4. Bỏ đặt `OMNIROUTE_DISABLE_MFA`, khởi động lại và đăng ký lại nếu cần.

## Lớp tuyến đường

`src/server/authz/types.ts` định nghĩa ba lớp; bất kỳ tuyến đường nào không thể được phân loại một cách xác định sẽ quay trở lại `MANAGEMENT`.

| Lớp học      | Sự miêu tả                                                                                                                                                     | Yêu cầu xác thực                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `PUBLIC`     | Các tuyến đường an toàn rõ ràng — đăng nhập, đăng xuất, trạng thái, tình trạng, khởi động bootstrap.                                                           | Không có                                                       |
| `CLIENT_API` | Điểm cuối phục vụ mô hình — `/api/v1/*`, `/api/v1beta/*`, cộng với các bí danh `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Khóa mang khi cờ tính năng `REQUIRE_API_KEY` hiệu quả được bật |
| `MANAGEMENT` | Trang tổng quan, cài đặt, nhà cung cấp, khóa, điểm cuối quản trị và chẩn đoán.                                                                                 | Phiên bảng điều khiển OR Bearer với phạm vi `manage`           |

Một vài hành động `MANAGEMENT` là** chỉ dành cho người vận hành** : khóa `manage` là không đủ. Xuất thông tin đăng nhập được lưu trữ (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), khôi phục bản sao lưu trên dữ liệu trực tiếp (`POST /api/db-backups/import` bao gồm `dryRun=true`, `POST /api/db-backups` khôi phục theo id, `POST /api/settings/import-json`), hủy các điểm khôi phục ( dọn dẹp `DELETE /api/db-backups` và `PATCH /api/db-backups` vì việc lưu giữ nó vẫn tiếp tục thúc đẩy quá trình cắt tỉa tự động sau mỗi lần sao lưu) yêu cầu phiên bảng điều khiển, chủ đề CLI cục bộ hoặc vô hiệu hóa đăng nhập. Việc phát hành mã thông báo đồng bộ hóa (`POST /api/sync/tokens`) và tạo mã thông báo truy cập `admin` CLI (`POST /api/cli/tokens`) yêu cầu phiên bảng điều khiển hoặc chủ đề CLI cục bộ trong mọi chế độ đăng nhập. Khóa API thuộc bất kỳ phạm vi nào và mã thông báo truy cập `oma_` không phải là thông tin xác thực của nhà điều hành: chúng nhận được `403` bất cứ khi nào được yêu cầu. Séc có dạng `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Việc thay đổi cài đặt đăng nhập cũng chỉ dành cho nhà điều hành: `POST /api/settings/require-login` (đặt mật khẩu quản lý / chuyển đổi `requireLogin`) chỉ chấp nhận những thông tin xác thực đó khi mật khẩu tồn tại — cửa sổ bootstrap chạy lần đầu (chưa có mật khẩu) không thay đổi — và phiên bảng điều khiển phải gửi `currentPassword` để thay thế mật khẩu hoặc tắt đăng nhập (`403` khi nó bị thiếu hoặc sai, được kiểm tra là `settings.update_failed`). CLI cục bộ và một phiên bản bị vô hiệu hóa đăng nhập sẽ giữ đường dẫn khôi phục và có thể đặt mật khẩu mà không cần nó, vì cả hai đều được liên kết với máy chủ sở hữu thư mục dữ liệu.

Mật khẩu mới sẽ kết thúc các phiên trên trang tổng quan và mã thông báo đồng bộ hóa được phát hành trước đó. Khôi phục bản sao lưu cũ hơn sẽ mang lại mật khẩu, phiên và mã thông báo đồng bộ hóa như khi chúng được tạo.

## Đường ống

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

Các tiêu đề nội bộ đáng tin cậy (được xác định trong `src/server/authz/headers.ts`) là** bị loại khỏi các yêu cầu đến** trước khi phân loại máy khách — không thể điền trước `x-omniroute-auth-*` để mạo danh một chủ đề.

### Hợp đồng chính sách

Mỗi lớp tuyến có một chính sách trong `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — luôn trả về `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — trích xuất Bearer, xác thực thông qua `validateApiKey()`. Chỉ chuyển sang ẩn danh khi cờ tính năng `REQUIRE_API_KEY` hiệu quả bị tắt. Cờ hiệu quả được giải quyết thông qua `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) vì vậy Cờ tính năng của Bảng điều khiển và các biến môi trường chi phối `/api/v1/*`, `/api/v1beta/*` và bí danh một cách nhất quán; lỗi trình giải quyết không đóng được. Cho phép yêu cầu phiên bảng thông tin trên các tuyến API của máy khách (bao gồm `/api/v1/models`, được sử dụng bởi danh mục mô hình bảng thông tin). Khi Entra ID SSO được bật, Bearer có cấu trúc là mã thông báo Entra (ba phân đoạn base64url, `RS*` alg, `kid`) được xử lý bởi nhánh SSO** trước** `validateApiKey()` và phán quyết của nó là — cuối cùng, nó không bao giờ đi đến đường dẫn khóa API hoặc nhánh chuyển đổi thành ẩn danh, do đó, việc ngừng hoạt động của nhà cung cấp danh tính không thể trở thành quyền truy cập mở. Các phím API tĩnh không bị ảnh hưởng. Xem [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — chấp nhận phiên bảng điều khiển, yêu cầu đồng bộ hóa mô hình nội bộ (khớp với `/api/providers/[name]/(sync-models|models)`) hoặc bỏ qua hoàn toàn nếu `isAuthRequired()` trả về sai. Trả về 403 (`AUTH_001`) khi có mã thông báo Bearer nhưng không hợp lệ, nếu không thì trả về 401. Đồng thời thực thi các cấp độ bảo vệ tuyến đường (LOCAL_ONLY / ALWAYS_PROTECTED) trước bất kỳ nhánh xác thực — hãy xem [Cấp độ bảo vệ tuyến đường](../security/ROUTE_GUARD_TIERS.md). Đường dẫn LOCAL_ONLY trong `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (hôm nay: `/api/mcp/`) có thể được truy cập từ không vòng lặp khi khóa Bearer mang phạm vi `manage`/`admin` hoặc phạm vi `mcp:connect` hẹp (`hasMcpConnectOrManageScope`) hoặc với phiên bảng điều khiển được xác thực; tất cả các đường dẫn LOCAL_ONLY khác vẫn ở chế độ vòng lặp nghiêm ngặt bất kể phạm vi.

Chính sách thành công trả về `AuthSubject` với `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Trình xử lý xuôi dòng có thể đọc nó qua `assertAuth(request, "CLIENT_API")` trong `src/server/authz/assertAuth.ts` thay vì chạy lại logic xác thực.

## Danh sách tuyến đường công cộng

`src/shared/constants/publicApiRoutes.ts` là danh sách cho phép rõ ràng:

Danh sách được chia theo** hình dạng** và phần phân tách có tính chất chịu tải (GHSA-74g9-q8f6-793h): tiền tố được khớp với `startsWith()`, do đó, nó cũng khớp với mọi đường dẫn liền kề có chung các ký tự đầu của nó. `/api/usage/om-usage` dưới dạng tiền tố được đánh dấu `/api/usage/om-usage<anything>` PUBLIC và Next giải quyết điều đó thành `/api/usage/[connectionId]` — một trình xử lý không có xác thực riêng.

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

Các tuyến chỉ đọc là công khai** chỉ một** để có những phương pháp an toàn. Lưu ý: `classifyRoute()` loại trừ `/api/v1/*` và `/api/v1beta/*` khỏi PUBLIC rơi vào — chúng luôn là `CLIENT_API` nên chính sách Bearer-key vẫn được áp dụng.

## Thêm route mới

### Mẫu 1 — Endpoint API công khai dành cho máy khách (xác thực bằng Bearer)

Các route trong `/api/v1/` và `/api/v1beta/` được tự động phân loại là `CLIENT_API`. Middleware thực thi bước kiểm tra Bearer; các trình xử lý route không cần thực hiện lại bước này nhưng có thể đọc chủ thể nếu cần.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logic của trình xử lý
}
```

### Mẫu 2 — Endpoint quản lý (phiên hoặc Bearer + quyền manage)

Sử dụng `requireManagementAuth()` từ `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logic của trình xử lý
}
```

`requireManagementAuth()` trả về `null` khi thành công hoặc một `Response` lỗi JSON:

- 401 `AUTH_001` "Yêu cầu xác thực" — hoàn toàn không có thông tin xác thực
- 403 — Bearer không hợp lệ **hoặc** có Bearer nhưng khóa không có phạm vi `manage` / `admin`

`hasManageScope(scopes)` trả về true đối với `"manage"` hoặc `"admin"`.

### Mẫu 3 — Thêm vào danh sách cho phép công khai

Chọn tập hợp dựa trên hình dạng, không phải sự tiện lợi. Một route đơn lẻ được đưa vào `PUBLIC_API_ROUTES_EXACT` (hoặc `PUBLIC_READONLY_CORS_API_ROUTES` nếu chỉ hỗ trợ GET); chỉ cây con thực sự mới được đưa vào `PUBLIC_API_ROUTE_PREFIXES`, và nó **phải kết thúc bằng `/`**. Việc đưa một route đơn lẻ vào danh sách tiền tố cũng công khai mọi đường dẫn liền kề có chung các ký tự đầu — bao gồm cả các đường dẫn ngang hàng có phân đoạn động được thêm sau này (GHSA-74g9-q8f6-793h). Cập nhật các unit test tại `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` và `tests/unit/authz/classify.test.ts`.

## Phạm vi

Ba không gian tên. Mỗi bộ kiểm tra chỉ đọc các chuỗi riêng của nó. Bên cạnh đó, bao gồm lý do tại sao `manage` không thành công `scopeMatches` đối với `read:compression` và tại sao mã thông báo truy cập `read` không thể `PATCH /api/keys/{id}`, là [Three phạm vi không gian tên](../frameworks/MCP-SERVER.md#three-scope-namespaces).

các khóa API mang một mảng `scopes` (được lưu dưới dạng JSON trong `api_keys.scopes`, xem `src/lib/db/apiKeys.ts`).

### Phạm vi quản lý

- `manage` / `admin` — `hasManageScope`. Quyền truy cập mang vào các tuyến đường API quản lý.
- `mcp:connect`, `self:usage`, `self:account-quota` và `policy:bypass-provider-quota` là các phạm vi đối sánh chính xác bổ sung. Họ ngồi bên ngoài `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` chỉ mở phần khắc `/api/mcp/` không vòng lặp ngược.

### phạm vi công cụ MCP

Danh mục và quy tắc khớp (chuỗi giống hệt nhau hoặc phạm vi được cấp kết thúc bằng `*`): [phạm vi công cụ MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` trong `src/shared/constants/mcpScopes.ts` là tập hợp con được nhập ban đầu, không phải danh mục đầy đủ. Việc thực thi chạy trong `open-sse/mcp-server/scopeEnforcement.ts` sau khi `resolveCallerScopeContext()` giải quyết các phạm vi từ thông tin xác thực MCP, siêu dữ liệu yêu cầu hoặc `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` bật nó trên toàn cầu (mặc định `false`), nhưng nó luôn được thực thi đối với người gọi HTTP/SSE có khóa API thiếu `manage`/`admin` (xem `shouldForceScopeEnforcement()` trong `open-sse/mcp-server/scopeEnforcement.ts`), bất kể cờ.

### Phạm vi mã thông báo truy cập

`read` / `write` / `admin` trên token `oma_live_…`, được xếp hạng theo `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Thứ hạng này chỉ áp dụng cho thông tin xác thực mã thông báo truy cập. Xem [Xác thực quản lý](../guides/MANAGEMENT-AUTH.md).

## Yêu cầu xác thực Chuyển đổi

`isAuthRequired()` trong `src/shared/utils/apiAuth.ts` quyết định xem** bất kì** auth được thực thi cho một yêu cầu:

- `settings.requireLogin === false` → auth bị vô hiệu hóa trên toàn cầu, ngoại trừ tầng luôn được bảo vệ (xem [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) và các cuộc gọi đưa ra thông tin xác thực mà nó chấp nhận, cần có thông tin xác thực giống như khi đăng nhập: phát hành mã thông báo đồng bộ hóa, đúc mã thông báo truy cập CLI ở bất kỳ phạm vi nào và tạo khóa API với phạm vi `manage`/`admin`, cấp phạm vi đó cho một khóa hoặc tạo lại hoặc tiết lộ một khóa như vậy (`requireCredentialForManagementScopedKey()` trong `src/lib/api/requireManagementAuth.ts`). Các phím chỉ suy luận vẫn mở. Viết cờ tính năng được bảo vệ (`REQUIRE_API_KEY`, các cờ Bảo mật khác và cờ SSRF / TLS / MCP-scope / sandbox được liệt kê trong [Cờ tính năng](../reference/FEATURE_FLAGS.md#rest-api) ) và lưu cài đặt mặt nạ PII (`PUT /api/settings/pii`) cũng cần có thông tin xác thực.
- Không có mật khẩu được cấu hình** Và** không có chế độ khởi động `INITIAL_PASSWORD` env var → cho phép trình hướng dẫn tích hợp và yêu cầu quay vòng, nhưng các yêu cầu mạng bị lộ vẫn cần thông tin xác thực. Ngoại lệ: viết cờ tính năng được bảo vệ và lưu cài đặt mặt nạ PII (`PUT /api/settings/pii`) cần có thông tin xác thực ngay cả từ loopback, do đó, bản thân loopback là không đủ.
- Bất kỳ lỗi DB nào → đều không đóng được (bảo mật theo mặc định).

Việc thực thi khóa API của khách hàng sử dụng `isRequireApiKeyEnabled()` trong `src/shared/utils/featureFlags.ts`, không phải đọc `process.env.REQUIRE_API_KEY` trực tiếp. Điều này quan trọng đối với các phiên bản đã triển khai: việc chuyển đổi `REQUIRE_API_KEY` trong Bảng điều khiển → Cờ tính năng lưu trữ ghi đè DB và ngay lập tức ảnh hưởng đến `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` và các kiểm tra xác thực client-API khác chia sẻ trình trợ giúp này. Nếu kho lưu trữ cờ tính năng không thể đọc được, xác thực API của máy khách không đóng được và yêu cầu khóa.

## Thay đổi không tương thích — v3.8.0

Các endpoint `/api/v1/agents/tasks/*` và `/api/resilience/model-cooldowns` **hiện yêu cầu xác thực quản lý** (commit `588a0333`). Các client trước đây gửi khóa API thông thường không có phạm vi `manage` sẽ nhận được `403`. Cách chuyển đổi: cấp phạm vi `manage` cho khóa trong dashboard API Keys hoặc sử dụng một phiên dashboard đã đăng nhập.

## Thay đổi hành vi — v3.8.2

`/api/mcp/*` (máy chủ MCP từ xa) vẫn mặc định là LOCAL_ONLY nhưng hiện chấp nhận các yêu cầu không phải loopback khi header `Authorization: Bearer <api-key>` mang phạm vi `manage`. Ngoại lệ này được kiểm soát rõ ràng theo từng đường dẫn thông qua `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` trong `src/server/authz/routeGuard.ts`; tiền tố LOCAL_ONLY cùng cấp `/api/cli-tools/runtime/*` được chủ ý thiết kế để KHÔNG thể bỏ qua vì nó có thể khởi chạy các tiến trình con tùy ý. Các yêu cầu ẩn danh tới `/api/mcp/*` từ địa chỉ không phải loopback vẫn tiếp tục trả về `403 LOCAL_ONLY` — mặc định cho mọi đường dẫn LOCAL_ONLY mới vẫn là chỉ cho phép loopback một cách nghiêm ngặt. Xem [Các cấp độ Route Guard](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Kiểm thử

- Kiểm thử đơn vị: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Danh sách cho phép công khai: `tests/unit/public-api-routes.test.ts`.
- Chạy kiểm thử tập trung: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Gỡ lỗi

Quy trình luôn đóng dấu phản hồi bằng:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Đối với các yêu cầu được xác thực, các tiêu đề yêu cầu ngược dòng (phía trình xử lý) cũng bao gồm:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Sử dụng `assertAuth(req, expectedClass)` bên trong trình xử lý — nó sẽ ném `AuthzAssertionError` với mã `AUTHZ_NOT_INITIALIZED` nếu phần mềm trung gian bị bỏ qua (hữu ích để phát hiện các hồi quy cấu hình trong các thử nghiệm).

## Xem thêm

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — đánh dấu xác thực cho mỗi điểm cuối
- [COMPLIANCE.md](../security/COMPLIANCE.md) — nhật ký kiểm tra cho các sự kiện xác thực
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — ba không gian tên phạm vi và danh mục phạm vi công cụ MCP
- Nguồn: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

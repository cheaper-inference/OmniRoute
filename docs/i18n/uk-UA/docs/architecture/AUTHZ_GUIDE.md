# Authorization Guide (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Джерело правди:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute має конвеєр авторизації з урахуванням маршруту, який пропускає кожен запит API. Класифікація є** детермінований** і** безвідмовно закритий** — все, що не може бути класифіковане, закінчується як `MANAGEMENT` і вимагає маркер сеансу або рівня керування. На цій сторінці пояснюється модель для інженерів, які обслуговують маршрути або проектують нові кінцеві точки.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Джерело: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Два режими авторизації

### 1. Ключ API (носій)

Використовується для клієнта OpenAI/Anthropic/Gemini-compatible APIs і кількох маршрутів керування, коли ключ має область `manage`.

```
Authorization: Bearer <api-key>
```

Перевірено `isValidApiKey()` / `extractApiKey()` у `src/sse/services/auth.ts` і повторно експортовано через `src/shared/utils/apiAuth.ts`. Валідатор також приймає змінні env `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` як постійні наскрізні ключі (проблема #1350).

### 2. Сеанс інформаційної панелі (auth_token cookie)

Для сторінок інформаційної панелі та операцій адміністратора.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Файл cookie є сеансом лише тоді, коли перевіряється JWT** і** несе `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Кожен споживач файлів cookie (захист маршруту приладової панелі (`isDashboardSessionAuthenticated()`), оновлення каналу authz, рукостискання WebSocket, живий сервер, `/api/settings/require-login`, `/api/auth/status`) проходить через цей помічник.#13298 JWTs Cursor CLI `iss "omniroute" / aud "cursor-cli"` `JWT_SECRET` — —

Перевірено `isDashboardSessionAuthenticated()` в `src/shared/utils/apiAuth.ts`. Конвеєр автоматично оновлює JWT, коли залишається менше ніж 7 днів протягом 30-денного терміну служби.

Сеанс також може завершитися до закінчення 30 днів, тому що кожен карбувальник проходить через `mintDashboardSessionToken` (час випуску `iat` та ідентифікатор `jti`), а верифікатор перевіряє два параметри: `sessionsValidAfter`, встановлений зміною пароля, щоб кожен сеанс, виданий до того, як він припинив перевірку (браузер, який змінив пароль, отримує свіжий файл cookie), і `revokedDashboardSessions`, до якого `POST /api/auth/logout` додає `jti` сеансу, коли ви вийшли з облікового запису. Сеанси, створені старішою версією, не мають жодних претензій і залишаються дійсними до першої зміни пароля. Якщо параметри неможливо прочитати, сеанс не є надійним.

Деякі маршрути керування приймаються** або** режим: cookie OR `Bearer <key>`, коли ключ API має область `manage` (або `admin`). Це те, що дозволяє робочий процес "настроюється за допомогою викликів API ", доданий у v3.8.

#### Додатковий шлюз входу OIDC (#6973)

Вхід адміністратора інформаційної панелі також підтримує** зареєструватися** OIDC (OpenID Connect) потік разом із паролем за замовчуванням login — password login ніколи не видаляється, лише доповнюється:

- Вимкнено, якщо не `settings.oidcEnabled === true`** і** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` все налаштовано (Параметри → Auth). `GET /api/auth/oidc/login` повертає `400` інакше.
- `GET /api/auth/oidc/login` виявляє `authorization_endpoint` із `/.well-known/openid-configuration` емітента (повертається до `<issuer>/authorize`), створює перенаправлення URI із вхідного запиту (`x-forwarded-proto` -aware) і перенаправляє на IdP із випадковим `state` що зберігається в `httpOnly` `oidc_state` cookie.
- `GET /api/auth/oidc/callback` перевіряє `state`, обмінюється кодом авторизації та перевіряє підпис токена ID через JWKS емітента (`jose` `createRemoteJWKSet`, кешований для JWKS URI) за допомогою перевірок `issuer`/`audience`. Для доступу до інформаційної панелі потрібен непорожній список `oidcAllowedSubjects`, політика `oidcAdmissionClaim` або обидва. Список тем збігається `sub` або `email` лише тоді, коли `email_verified === true`. Додаткова політика претензії приймає розділений крапками шлях претензії ID-токена (наприклад, `realm_access.roles`) і масив прийнятних значень; вирішена вимога має бути масивом рядків, що містить принаймні одне прийняте значення. Якщо обидві політики налаштовані, обидві мають проходити. Претензії Missing/malformed не закриваються, і без будь-якої політики зворотний виклик відмовляє у вході (`not_configured`). Існуючі лише предметні конфігурації залишаються без змін.
- Keycloak зазвичай відображає ролі сфери в токени доступу, не обов’язково токени ID. Щоб вимагати роль області `admin`, налаштуйте програму відображення протоколів для цього клієнта, яка включає `realm_access.roles` у свій** маркер ID** , потім встановіть для `oidcAdmissionClaim` значення `{ "path": "realm_access.roles", "values": ["admin"] }`. Перевірте фактичну претензію ідентифікаційного токена для цього клієнта, перш ніж увімкнути доступ лише для ролі; програма не читає ролі маркерів доступу. Відмова на стороні IdP-токена може доповнювати, але не замінювати цю перевірку на стороні програми.
- У разі успіху він карбує той самий 30-денний `auth_token` JWT проблеми з паролем входу (`src/app/api/auth/login/route.ts`), а також претензію `oidc: true`, яка позначає, як було відкрито сеанс. — конвеєра сеансу інформаційної панелі (автоматичне оновлення, прапорці файлів cookie) не OIDC. За замовчуванням зміни в IdP roles/groups не роблять існуючі сесії OmniRoute недійсними; вихід із системи, зміна пароля або закінчення сеансу все ще визначають час їхнього життя. Перегляньте [повторну перевірку сеансу OIDC](#oidc-session-revalidation), щоб змінити це.
- Кожне налаштування `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) міститься в `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` відповідає `400 PASSWORD_REQUIRED` якщо тіло не містить пароль керування як `currentPassword` (`401 PASSWORD_MISMATCH` коли він неправильний). `oidcDisablePasswordLogin` відхиляє пароль _login_ (`POST /api/auth/login`), але зберігає збережений хеш пароля, а повторна авторизація все ще перевіряє `currentPassword` на його відповідність.
- `corsOrigins` та `bruteForceProtection` також є в `SECURITY_IMPACTING_SETTINGS_KEYS` : послаблення будь-якого з них послаблює захист входу, тому вони використовують ту саму повторну автентифікацію `currentPassword` (про це запитує вкладка «Безпека»), а імпорт JSON скидає їх.
- Кожен ключ політики безпеки — записи `SECURITY_IMPACTING_SETTINGS_KEYS`, кожен ключ `oidc*` і стан сеансу панелі інструментів —** тільки для оператора** на `PATCH /api/settings`: ключ API з областю керування або маркер доступу `oma_` відхиляється за допомогою `403` навіть якщо він надсилає правильний `currentPassword`, і відмова перевіряється як `settings.update_failed` за допомогою `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` у `src/lib/api/operatorCredential.ts`). Звичайні налаштування (тема, параметри відображення) залишаються доступними для запису для ключа `manage` або маркера доступу `admin`. Кожна мутація самого `/api/settings` (і `/api/settings/require-login`) також потребує області маркера доступу `admin` (`ADMIN_MUTATION_EXACT_PATHS` у `src/server/authz/accessScopes.ts`, точний збіг шляху); `GET` залишається `read`, а інші підмаршрути `/api/settings/*` (проксі, комбіновані параметри за замовчуванням, псевдоніми моделі, стиснення, очищення…) зберігають область `write`, визначену методом, за винятком проксі, який отримує нову адресу та зберігає свої збережені облікові дані (`src/lib/api/savedCredentialAddress.ts`), для якого потрібен `admin`.
- `POST /api/settings/import-json` пропускає цю повторну автентифікацію, тому перед записом видаляє всі ключі в `IMPORT_STRIPPED_SETTINGS_KEYS` (той самий файл): пароль і `currentPassword`, кожен запис `SECURITY_IMPACTING_SETTINGS_KEYS` і стан сеансу інформаційної панелі (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Таким чином, імпорт старішої резервної копії не може відновити сеанс, який уже завершився зміною пароля або виходом.

#### повторна перевірка сесії OIDC

`oidcSessionRevalidationMinutes` (за замовчуванням `0` = вимкнено, щонайбільше `1440`) змушує OmniRoute знову запитувати постачальника ідентифікаційної інформації, чи можна продовжити сеанс інформаційної панелі OIDC. `15` — розумний початок. Встановіть його за допомогою `PATCH /api/settings`. Для цього потрібен `STORAGE_ENCRYPTION_KEY`; без нього запит завершується помилкою з `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Сеанси з паролем і ключем доступу та маркери OIDC на `/v1/*` не впливають.

**Як це працює.** Під час входу маркер оновлення зберігається на сервері в зашифрованому вигляді в записі цього сеансу. Він ніколи не поміщається в cookie, журнал або відповідь API. Після закінчення інтервалу наступний запит від особи, яка використовує інформаційну панель, ініціює стандартний виклик `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Паралельні запити мають спільний доступ до одного виклику, і перед продовженням сеансу зберігається поворотний маркер оновлення.

| Відповідь провайдера                                                                                           | Результат                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Успіх, з маркером ID для тих самих `iss` і `sub`, який проходить правила прийому                               | Сесія триває                                                                                                                                                             |
| Успіх без токена ID                                                                                            | Сеанс продовжується, якщо поточний білий список все ще відповідає темі або підтвердженій електронній пошті, збереженій під час входу;** ролі не перевіряються повторно** |
| Недійсний маркер ID, інший користувач або користувач, який більше не проходить допуск                          | Сеанс закінчується                                                                                                                                                       |
| `invalid_grant`                                                                                                | Сеанс закінчується                                                                                                                                                       |
| Час очікування, помилка мережі, 5xx або інша помилка, наприклад `invalid_client` (неправильний секрет клієнта) | Повторна спроба щохвилини; сеанс закінчується ще через 10 хвилин                                                                                                         |

Завершений сеанс відхиляється скрізь, де приймається файл cookie, і перевіряється як `auth.oidc.session_ended` за допомогою `reason` і `sessionFingerprint`. Коли зміна налаштувань завершує кілька сеансів одночасно, один рядок містить їхній `count` замість відбитка пальця.

**Затримка відкликання.** Користувач, видалений у провайдера, може продовжувати використовувати інформаційну панель до наступної перевірки, тобто до інтервалу. Якщо постачальник недоступний або вкладка лише опитує, обмеженням є інтервал плюс 10 хвилин. Звичайна тривалість сеансу продовжує діяти: цей режим може завершити сеанс лише раніше.

**Обмеження та побічні ефекти:**

- **Потрібен токен оновлення.** Якщо постачальник не повертає нічого, вхід не вдається за допомогою `oidc_error=no_refresh_token` замість відкриття сеансу, який не можна перевірити. Деяким провайдерам потрібен `offline_access` у `oidcScopes`. Такий маркер може пережити власний сеанс SSO постачальника, тому вихід із нього може не завершити сеанс OmniRoute. Встановити `oidcSessionRevalidationMinutes` менше, ніж час життя маркера оновлення постачальника; інакше кожна перевірка зустрічає прострочений маркер і завершує сеанс.
- **Для ролей потрібен оновлений маркер ID.** OpenID Connect дозволяє постачальнику опускати його. Потім кінець дозволу все ще перевіряється, і поточний білий список subject/verified-email застосовується до теми та підтвердженої електронної пошти, збереженої під час входу, але видалена роль не помічається. Оновлений токен ID, у якому відсутня претензія або підтверджена електронна адреса, яку читає ваше правило доступу, не проходить його, і сеанс завершується.
- **Неактивні вкладки.** Оновлення може вважатися активністю у постачальника. Лише відкриття сторінки або запит протягом хвилини після введення вказівника чи клавіатури запускає їх. Інформаційна панель сигналізує про введення за допомогою короткочасного файлу cookie `omniroute_active`, який нічого не дає. Вкладка, залишена відкритою, продовжує опитування, але отримує відмову після інтервалу плюс 10 хвилин. Коли особа повертається, виконується перевірка, і сеанс продовжується, якщо він пройдений. Після невдалої перевірки цей термін є остаточним.
- **Включення режиму** завершує існуючі сеанси OIDC, оскільки вони не мають збереженого маркера оновлення. Сеанси, відкриті випуском без цієї функції, не мають позначки `oidc` і не можуть бути відрізнені від сеансів пароля: вони тривають до виходу, зміни пароля або закінчення терміну дії. Поки один залишається у використанні, ковзаюче поновлення сеансу зсуває його термін дії вперед, якщо тільки `DASHBOARD_SESSION_MAX_AGE_HOURS` не встановлює коротший абсолютний ліміт. Змініть пароль керування, щоб негайно завершити їх. Увімкнення режиму відмовляється, коли вхід за паролем вимкнено, оскільки існуючі сеанси OIDC завершуються, а наступний вхід залежатиме від повернення постачальником маркера оновлення.
- **Вимкнення режиму** видаляє всі збережені маркери оновлення. Вихід, зміна пароля та завершення сеансу також видаляють їх. Прострочений запис видаляється під час наступного сеансу запису або планового очищення (кожні 6 годин), залежно від того, що відбудеться раніше.
- **Зміна `oidcIssuer` або `oidcClientId`** завершує відповідні сеанси під час наступної перевірки. Маркер ніколи не надсилається новому постачальнику.
- **Зміна пароля керування** із сеансу OIDC також виводить цей браузер. Він повинен знову ввійти через постачальника.
- **Вихід локальний.** Він видаляє збережений маркер, але не скасовує його у постачальника.
- **Резервні копії.** Повна резервна копія бази даних містить зашифровані маркери, як і інші збережені облікові дані. Частина експорту JSON цього не робить.

#### Додатковий двофакторний вхід TOTP (#16619)

Зареєстровано з налаштувань Безпека → ; вимкнено, поки оператор не ввімкне його (`src/server/auth/dashboardMfa.ts`).

- **Що він охоплює:** пароль для входу (`POST /api/auth/login`, який потім потребує `POST /api/auth/mfa/verify`) і `omniroute connect` (`POST /api/cli/connect`, який відмовляється від обміну лише паролем і приймає код як `totp`).
- **Що воно не охоплює:** OIDC / SSO вхід (`/api/auth/oidc/callback`) не запитує OmniRoute TOTP. Він покладається на власний другий фактор постачальника ідентифікаційної інформації, тому примусово використовуйте MFA у IdP, якщо OIDC увімкнено.
- **Відновлення** (втрачено пристрій, не залишилося кодів відновлення або фактор, який більше не можна перевірити, наприклад, після зміни `STORAGE_ENCRYPTION_KEY` ):
  1. Перезапустіть сервер за допомогою `OMNIROUTE_DISABLE_MFA=true`.
  2. На самому хості (шлейфовий вузол і петлевий `Host`, наприклад `http://localhost:20128`) увійдіть за допомогою пароля. Другий фактор пропускається лише для цього джерела; будь-яке інше походження все ще потребує коду.
  3. У налаштуваннях → Безпека → Вимкнути введіть пароль і залиште код порожнім. `POST /api/auth/mfa/disable` приймає тіло без `code` лише тоді, коли змінна встановлена і запит надходить від хоста; для цього все ще потрібен сеанс інформаційної панелі та поточний пароль, і перевіряється як `auth.mfa.disabled` за допомогою `secondFactor: "recovery_switch"`.
  4. Скасуйте налаштування `OMNIROUTE_DISABLE_MFA`, перезапустіть і за потреби знову зареєструйтеся.

## Класи маршрутів

`src/server/authz/types.ts` визначає три класи; будь-який маршрут, який не можна класифікувати детерміновано, повертається до `MANAGEMENT`.

| Клас         | опис                                                                                                                                                                     | Потрібна авторизація                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `PUBLIC`     | Явно безпечні маршрути для входу в систему —, виходу з системи, статусу, здоров’я, завантажувального програмного забезпечення.                                           | Жодного                                                                |
| `CLIENT_API` | Кінцеві точки, що обслуговують модель — `/api/v1/*`, `/api/v1beta/*`, а також псевдоніми `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Ключ носія, коли ввімкнено прапор ефективної функції `REQUIRE_API_KEY` |
| `MANAGEMENT` | Сторінки інформаційної панелі, налаштування, постачальники, ключі, кінцеві точки адміністратора та діагностики.                                                          | Інформаційна панель сеансу OR Bearer із областю `manage`               |

Кілька дій `MANAGEMENT`** тільки для оператора** : ключа `manage` недостатньо. Експорт збережених облікових даних (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), відновлення резервної копії поверх поточних даних (`POST /api/db-backups/import` включаючи `dryRun=true`, `POST /api/db-backups` відновлення за ідентифікатором, `POST /api/settings/import-json`), знищення точок відновлення (`DELETE /api/db-backups` cleanup і `PATCH /api/db-backups` оскільки збереження, яке воно зберігає, призводить до автоматичного видалення після кожного резервного копіювання) потребують сеансу інформаційної панелі, локальної теми CLI або вимкнення входу. Для випуску маркера синхронізації (`POST /api/sync/tokens`) і карбування маркера доступу `admin` CLI (`POST /api/cli/tokens`) потрібен сеанс інформаційної панелі або локальна тема CLI у кожному режимі входу. Ключі API будь-якого обсягу та маркери доступу `oma_` не є обліковими даними оператора: вони отримують `403` щоразу, коли це потрібно. Чек знаходиться в `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Зміна налаштувань входу також виконується лише оператором: `POST /api/settings/require-login` (встановіть пароль керування / перемикайте `requireLogin`) приймає лише ті облікові дані, якщо пароль існує — вікно початкового завантаження (паролю ще немає) не змінюється —, а сеанс панелі керування має надіслати `currentPassword` для заміни пароля або вимкнення входу (`403` якщо він відсутній або неправильний, перевіряється як `settings.update_failed`). Локальний CLI та екземпляр із вимкненим входом зберігають шлях відновлення та можуть установлювати пароль без нього, оскільки обидва зв’язані з хостом, якому належить каталог даних.

Новий пароль завершує сеанси інформаційної панелі та маркери синхронізації, видані перед ним. Відновлення старішої резервної копії повертає пароль, сеанси та маркери синхронізації такими, якими вони були на момент створення.

## Трубопровід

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

Довірені внутрішні заголовки (визначені в `src/server/authz/headers.ts`).** видалено з вхідних запитів** перед класифікацією клієнти — не можуть попередньо заповнити `x-omniroute-auth-*` щоб імітувати суб’єкта.

### Договори страхування

Кожен клас маршрутів має політику в `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — завжди повертає `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — витягує носій, перевіряє через `validateApiKey()`. Переходить до анонімного лише тоді, коли прапор ефективної функції `REQUIRE_API_KEY` вимкнено. Ефективний прапор розв’язується через `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), тому прапорці функцій панелі інструментів і змінні середовища керують `/api/v1/*`, `/api/v1beta/*` та псевдонімами послідовно; збій розв'язувача не закривається. Дозволяє надсилати запити на сеанс панелі керування на маршрутах API клієнта (включаючи `/api/v1/models`, який використовується каталогом моделей панелі). Коли Entra ID SSO увімкнено, носій, який структурно є маркером Entra (три сегменти base64url, `RS*` alg, `kid`), обробляється гілкою SSO** раніше** `validateApiKey()` і його вердикт остаточний — він ніколи не потрапляє до шляху ключа API або гілки переходу до анонімного, тому збій постачальника ідентифікаційної інформації не може стати відкритим доступом. Статичні ключі API не впливають. Див. [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — приймає сеанс інформаційної панелі, внутрішні запити на синхронізацію моделі (співставляються з `/api/providers/[name]/(sync-models|models)`) або повністю пропускає, якщо `isAuthRequired()` повертає false. Повертає 403 (`AUTH_001`), якщо маркер носія присутній, але недійсний, 401 в іншому випадку. Також забезпечує виконання рівнів охорони маршруту (LOCAL_ONLY / ALWAYS_PROTECTED) перед будь-якою гілкою авторизації — див. [Рівні охорони маршруту](../security/ROUTE_GUARD_TIERS.md). Шляхи LOCAL_ONLY у `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (сьогодні: `/api/mcp/`) можуть бути доступні без зворотного зв’язку, коли носійний ключ містить область `manage`/`admin` або вузьку область `mcp:connect` (`hasMcpConnectOrManageScope`), або за допомогою автентифікованого сеансу інформаційної панелі; всі інші шляхи LOCAL_ONLY залишаються строгими зацикленими, незалежно від області.

Успішна політика повертає `AuthSubject` з `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Нижчі обробники можуть прочитати його через `assertAuth(request, "CLIENT_API")` у `src/server/authz/assertAuth.ts` замість повторного запуску логіки авторизації.

## Список публічних маршрутів

`src/shared/constants/publicApiRoutes.ts` є явним дозволеним списком:

Список поділено на** форму** , а розділення є несучим (GHSA-74g9-q8f6-793h): префікс збігається з `startsWith()`, тому він також відповідає кожному суміжному шляху, що має спільні початкові символи. `/api/usage/om-usage` як префікс, позначений як `/api/usage/om-usage<anything>` PUBLIC, і Next вирішує це як `/api/usage/[connectionId]` — обробник без власної авторизації.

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

Маршрути лише для читання є загальнодоступними** тільки** для безпечних методів. Примітка: `classifyRoute()` виключає `/api/v1/*` і `/api/v1beta/*` з PUBLIC прохідних —, які завжди є `CLIENT_API` тому політика ключа носія все ще застосовується.

## Додавання нового маршруту

### Шаблон 1 — Публічна кінцева точка клієнтського API (Bearer-автентифікація)

Маршрути в `/api/v1/` і `/api/v1beta/` автоматично класифікуються як `CLIENT_API`. Проміжне ПЗ забезпечує перевірку Bearer; обробникам маршрутів не потрібно виконувати її повторно, але за потреби вони можуть отримати суб’єкт.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... логіка обробника
}
```

### Шаблон 2 — Кінцева точка керування (сеанс або Bearer + manage)

Використовуйте `requireManagementAuth()` із `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... логіка обробника
}
```

У разі успіху `requireManagementAuth()` повертає `null`, а в разі помилки — JSON-відповідь `Response`:

- 401 `AUTH_001` "Потрібна автентифікація" — облікові дані повністю відсутні
- 403 — недійсний Bearer **або** Bearer надано, але ключ не має області дії `manage` / `admin`

`hasManageScope(scopes)` повертає true для `"manage"` або `"admin"`.

### Шаблон 3 — Додавання до публічного списку дозволених маршрутів

Вибирайте набір за формою, а не за зручністю. Один маршрут слід додавати до `PUBLIC_API_ROUTES_EXACT` (або до `PUBLIC_READONLY_CORS_API_ROUTES`, якщо він призначений лише для GET); лише справжнє піддерево слід додавати до `PUBLIC_API_ROUTE_PREFIXES`, і воно **має закінчуватися на `/`**. Додавання окремого маршруту до списку префіксів також робить публічним кожен суміжний шлях, що має такі самі початкові символи, — включно зі спорідненими маршрутами з динамічними сегментами, доданими пізніше (GHSA-74g9-q8f6-793h). Оновіть модульні тести в `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` і `tests/unit/authz/classify.test.ts`.

## Області застосування

Три простори імен. Кожна шашка читає лише свої власні рядки. Пліч-о-пліч, включно з тим, чому `manage` не працює `scopeMatches` для `read:compression` і чому маркер доступу `read` не може `PATCH /api/keys/{id}`, є [три простори імен області](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Ключі API містять масив `scopes` (зберігається як JSON у `api_keys.scopes`, див. `src/lib/db/apiKeys.ts`).

### Сфера управління

- `manage` / `admin` — `hasManageScope`. Доступ носія до керування маршрутами API.
- `mcp:connect`, `self:usage`, `self:account-quota` і `policy:bypass-provider-quota` є адитивними областями точної відповідності. Вони сидять на вулиці `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` відкриває лише виділення `/api/mcp/` без петлі.

### діапазони інструментів MCP

Каталог і правила відповідності (ідентичний рядок або наданий обсяг, що закінчується на `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` у `src/shared/constants/mcpScopes.ts` — це оригінальна типізована підмножина, а не повний каталог. Примусове виконання виконується в `open-sse/mcp-server/scopeEnforcement.ts` після того, як `resolveCallerScopeContext()` вирішить області з інформації автентифікації MCP, метаданих запиту або `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` вмикає його глобально (за замовчуванням `false`), але він завжди застосовується для абонента HTTP/SSE, у якого ключ API відсутній `manage`/`admin` (див. `shouldForceScopeEnforcement()` в `open-sse/mcp-server/scopeEnforcement.ts`), незалежно від прапора.

### Області маркерів доступу

`read` / `write` / `admin` на токенах `oma_live_…`, упорядкованих за `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Цей ранг застосовується лише до облікових даних маркера доступу. Перегляньте [автентифікацію керування](../guides/MANAGEMENT-AUTH.md).

## Потрібна автентифікація

`isAuthRequired()` в `src/shared/utils/apiAuth.ts` вирішує, чи** будь-який** авторизація застосовується для запиту:

- `settings.requireLogin === false` → auth глобально вимкнено, за винятком завжди захищеного рівня (див. [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) і викликів, які передають облікові дані, які він приймає, для яких потрібні ті самі облікові дані, що й для входу в систему: видача маркерів синхронізації, карбування маркерів доступу CLI у будь-якій області та створення ключа API із областю `manage`/`admin`, надання цієї області для ключа або відновлення або розкриття такого ключа (`requireCredentialForManagementScopedKey()` у `src/lib/api/requireManagementAuth.ts`). Ключі лише для висновків залишаються відкритими. Написання прапорця захищеної функції (`REQUIRE_API_KEY`, інші прапорці безпеки та прапорці SSRF / TLS / MCP-scope / sandbox, перелічені у [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) і збереження параметрів маскування PII (`PUT /api/settings/pii`) також потребують облікових даних.
- Пароль не налаштовано** і** no `INITIAL_PASSWORD` env var → режим початкового завантаження дозволяє майстер адаптації та запити зворотного зв’язку, але відкритим мережевим запитам все одно потрібні облікові дані. Виняток: написання прапора захищеної функції та збереження налаштувань маскування PII (`PUT /api/settings/pii`) потребують облікових даних навіть із loopback, тому самої loopback недостатньо.
- Будь-яка помилка DB → не закривається (захищено за замовчуванням).

Застосування ключа API клієнта використовує `isRequireApiKeyEnabled()` у `src/shared/utils/featureFlags.ts`, а не пряме читання `process.env.REQUIRE_API_KEY`. Це важливо для розгорнутих екземплярів: перемикання `REQUIRE_API_KEY` на інформаційній панелі → Feature Flags зберігає перевизначення DB і негайно впливає на `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` та інші перевірки автентичності API клієнта, які використовують цей помічник. Якщо сховище прапорів функції не може бути прочитано, автентифікація API клієнта не закривається та вимагає ключа.

## Несумісна зміна — v3.8.0

Кінцеві точки `/api/v1/agents/tasks/*` і `/api/resilience/model-cooldowns` **тепер вимагають автентифікації для керування** (коміт `588a0333`). Клієнти, які раніше надсилали звичайний ключ API без області `manage`, отримують `403`. Міграція: або надайте ключу область `manage` на панелі API Keys, або скористайтеся сеансом із виконаним входом на панель керування.

## Зміна поведінки — v3.8.2

`/api/mcp/*` (віддалений сервер MCP) за замовчуванням усе ще має режим LOCAL_ONLY, але тепер приймає запити не зі зворотного інтерфейсу, якщо заголовок `Authorization: Bearer <api-key>` містить область `manage`. Цей виняток явно контролюється для кожного шляху через `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` у `src/server/authz/routeGuard.ts`; обхід для спорідненого префікса LOCAL_ONLY `/api/cli-tools/runtime/*` навмисно неможливий, оскільки він може запускати довільні підпроцеси. Анонімні запити до `/api/mcp/*` не зі зворотного інтерфейсу й надалі отримують `403 LOCAL_ONLY` — за замовчуванням будь-який новий шлях LOCAL_ONLY залишається суворо обмеженим зворотним інтерфейсом. Див. [Рівні захисту маршрутів](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Тестування

- Модульні тести: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Список дозволених загальнодоступних маршрутів: `tests/unit/public-api-routes.test.ts`.
- Запуск окремого тесту: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Налагодження

Конвеєр завжди позначає відповіді такими:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Для автентифікованих запитів заголовки запитів вище (на стороні обробника) також включають:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Використовуйте `assertAuth(req, expectedClass)` всередині обробників — він викидає `AuthzAssertionError` із кодом `AUTHZ_NOT_INITIALIZED` якщо проміжне програмне забезпечення було обійдено (корисно для виявлення регресій конфігурації в тестах).

## Дивіться також

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — маркер автентифікації для кожної кінцевої точки
- [COMPLIANCE.md](../security/COMPLIANCE.md) — журнал аудиту для подій автентифікації
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — три простори імен області видимості та каталог MCP tool-scope
- Джерело: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

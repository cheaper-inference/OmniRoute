# Authorization Guide (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Источник истины:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute имеет конвейер авторизации с учетом маршрутов, который пропускает каждый запрос API. Классификация** детерминированный** и** отказоустойчивый** — все, что не может быть классифицировано, превращается в `MANAGEMENT` и требует токена сеанса или уровня управления. На этой странице объясняется модель для инженеров, поддерживающих маршруты или проектирующих новые конечные точки.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Источник: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Два режима аутентификации

### 1. Ключ API (на предъявителя)

Используется для клиента OpenAI/Anthropic/Gemini-compatible APIs и нескольких маршрутов управления, когда ключ имеет область действия `manage`.

```
Authorization: Bearer <api-key>
```

Проверено `isValidApiKey()` / `extractApiKey()` в `src/sse/services/auth.ts` и реэкспортировано через `src/shared/utils/apiAuth.ts`. Валидатор также принимает переменные окружения `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` в качестве постоянных сквозных ключей (вызов #1350).

### 2. Сеанс информационной панели (файл cookie auth_token )

Для страниц информационной панели и операций администратора.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Файл cookie является сеансом только тогда, когда JWT проверяет** и** несет `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Каждый потребитель файла cookie (защита маршрута информационной панели (`isDashboardSessionAuthenticated()`), обновление конвейера authz, рукопожатие WebSocket, работающий сервер, `/api/settings/require-login`, `/api/auth/status`) проходит через этот помощник. Другие JWTs подписанные с помощью `JWT_SECRET` существуют — Cursor CLI passthrough, выпускает токены `iss "omniroute" / aud "cursor-cli"` для держателей ключей — и никогда не являются сеансами (#13298).

Проверено `isDashboardSessionAuthenticated()` в `src/shared/utils/apiAuth.ts`. Конвейер автоматически обновляет JWT когда из 30-дневного срока его существования остается менее 7 дней.

Сеанс также может завершиться до истечения 30 дней, поскольку каждый минтер проходит через `mintDashboardSessionToken` (время выпуска `iat` и идентификатор `jti`), а верификатор проверяет две настройки: `sessionsValidAfter`, заданный сменой пароля, поэтому каждый сеанс создается до прекращения проверки (браузер, изменивший пароль, получает новый файл cookie) и `revokedDashboardSessions`, к которому `POST /api/auth/logout` добавляет `jti` сеанса, вышедшего из системы. Сеансы, созданные более старой версией, не несут никаких претензий и остаются действительными до первой смены пароля. Если настройки не могут быть прочитаны, сеанс не является доверенным.

Некоторые маршруты управления принимают** или** режим: cookie OR `Bearer <key>`, когда ключ API имеет область действия `manage` (или `admin`). Именно это позволяет использовать рабочий процесс «настраиваемый с помощью вызовов API », добавленный в версии 3.8.

#### Дополнительные ворота входа OIDC (#6973)

Вход администратора информационной панели также поддерживает** подписка** OIDC (OpenID Connect) работает вместе с паролем по умолчанию. Логин с паролем — никогда не удаляется, а только дополняется:

- Отключено, если только `settings.oidcEnabled === true`** и** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` настроены (Настройки → Auth). В противном случае `GET /api/auth/oidc/login` возвращает `400`.
- `GET /api/auth/oidc/login` обнаруживает `authorization_endpoint` из `/.well-known/openid-configuration` эмитента (возврат к `<issuer>/authorize`), создает перенаправление URI из входящего запроса (`x-forwarded-proto` -aware) и перенаправляет на IdP со случайным `state` хранящимся в файле cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` проверяет `state`, обменивается кодом авторизации и проверяет подпись токена ID через JWKS эмитента (`jose` `createRemoteJWKSet`, кэшированный для JWKS URI) с помощью проверок `issuer`/`audience`. Для доступа к информационной панели требуется непустой список `oidcAllowedSubjects`, политика `oidcAdmissionClaim` или и то, и другое. Список тем соответствует `sub` или `email` только в том случае, если `email_verified === true`. Необязательная политика утверждений принимает путь утверждения токена идентификатора, разделенный точкой (например, `realm_access.roles`) и массив принятых значений; решенное утверждение должно представлять собой массив строк, содержащий хотя бы одно принятое значение. Если настроены обе политики, обе должны пройти. Утверждения Missing/malformed не закрываются, и без какой-либо политики обратный вызов отказывает в входе (`not_configured`). Существующие конфигурации, предназначенные только для субъектов, остаются без изменений.
- Keycloak обычно сопоставляет роли области с токенами доступа, а не обязательно с токенами ID. Чтобы потребовать роль области `admin`, настройте преобразователь протоколов для этого клиента, который включает `realm_access.roles` в свой список.** токен ID** , затем установите для `oidcAdmissionClaim` значение `{ "path": "realm_access.roles", "values": ["admin"] }`. Проверьте фактическое утверждение токена идентификатора для этого клиента, прежде чем включать доступ только для ролей; приложение не считывает роли токена доступа. Отказ от токена на стороне IdP может дополнять, но не заменять проверку на стороне приложения.
- В случае успеха он создает те же 30-дневные `auth_token` JWT проблемы с паролем для входа в систему (`src/app/api/auth/login/route.ts`), а также утверждение `oidc: true`, которое отмечает, как был открыт сеанс. Остальная часть конвейера сеанса информационной панели (автообновление, флаги файлов cookie) не изменяется. — OIDC заменяет только способ создания файла cookie, а не то, что он предоставляет. По умолчанию изменения в IdP roles/groups не делают недействительными существующие сеансы OmniRoute ; выход из системы, смена пароля или истечение срока действия сеанса по-прежнему определяют их срок службы. См. [повторную проверку сеанса OIDC](#oidc-session-revalidation), чтобы изменить это.
- Каждая настройка `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) находится в `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` отвечает `400 PASSWORD_REQUIRED` если тело не несет пароль управления как `currentPassword` (`401 PASSWORD_MISMATCH` если он неправильный). `oidcDisablePasswordLogin` отклоняет пароль _login_ (`POST /api/auth/login`), но сохраняет сохраненный хэш пароля, а повторная аутентификация по-прежнему проверяет `currentPassword` на его соответствие.
- `corsOrigins` и `bruteForceProtection` тоже есть в `SECURITY_IMPACTING_SETTINGS_KEYS` : ослабление любого из них ослабляет защиту входа в систему, поэтому они выполняют ту же самую повторную аутентификацию `currentPassword` (вкладка «Безопасность» требует этого), а импорт JSON удаляет их.
- Каждый ключ политики безопасности — записи `SECURITY_IMPACTING_SETTINGS_KEYS`, каждый ключ `oidc*` и состояние сеанса информационной панели —** только для оператора** на `PATCH /api/settings`: ключ API с областью управления или токен доступа `oma_` отклоняется с помощью `403` даже если он отправляет правильный `currentPassword`, и отказ проверяется как `settings.update_failed` с помощью `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` в `src/lib/api/operatorCredential.ts`). Обычные настройки (тема, настройки отображения) остаются доступными для записи с помощью ключа `manage` или токена доступа `admin`. Каждая мутация самого `/api/settings` (и `/api/settings/require-login`) также требует области действия токена доступа `admin` (`ADMIN_MUTATION_EXACT_PATHS` в `src/server/authz/accessScopes.ts`, точное совпадение пути); `GET` остается `read`, а другие подмаршруты `/api/settings/*` (прокси, комбинированные значения по умолчанию, псевдонимы моделей, сжатие, очистка…) сохраняют область действия `write`, полученную методом, за исключением прокси, который получает новый адрес и сохраняет свои сохраненные учетные данные (`src/lib/api/savedCredentialAddress.ts`), для которого требуется `admin`.
- `POST /api/settings/import-json` пропускает повторную аутентификацию, поэтому перед записью он удаляет каждый ключ в `IMPORT_STRIPPED_SETTINGS_KEYS` (тот же файл): пароль и `currentPassword`, каждую запись `SECURITY_IMPACTING_SETTINGS_KEYS` и состояние сеанса информационной панели (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Поэтому импорт более старой резервной копии не может возобновить сеанс, в котором смена пароля или выход из системы уже завершились.

#### повторная проверка сеанса OIDC

`oidcSessionRevalidationMinutes` (по умолчанию `0` = выключен, не более `1440`) заставляет OmniRoute снова запрашивать провайдера удостоверений, можно ли продолжать сеанс информационной панели OIDC. `15` — разумное начало. Установите его с помощью `PATCH /api/settings`. Ему нужен `STORAGE_ENCRYPTION_KEY`; без него запрос завершается с помощью `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Сеансы с паролями и ключами доступа, а также токены OIDC в `/v1/*` не затрагиваются.

**Как это работает.** При входе в систему токен обновления сохраняется на сервере в зашифрованном виде в записи этого сеанса. Он никогда не сохраняется в файле cookie, журнале или ответе API. По истечении интервала следующий запрос от человека, использующего панель мониторинга, запускает стандартный вызов `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Параллельные запросы совместно используют один вызов, а перед продолжением сеанса сохраняется повернутый токен обновления.

| Ответ провайдера                                                                                    | Результат                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Успех: токен ID для тех же `iss` и `sub`, который соответствует правилам допуска.                   | Сессия продолжается                                                                                                                                                                           |
| Успех без токена ID                                                                                 | Сеанс продолжается, если текущий белый список по-прежнему соответствует теме или подтвержденному адресу электронной почты, сохраненному при входе в систему;** роли не проверяются повторно** |
| Недействительный токен ID, другой пользователь или пользователь, который больше не проходит допуск. | Сессия заканчивается                                                                                                                                                                          |
| `invalid_grant`                                                                                     | Сессия заканчивается                                                                                                                                                                          |
| Тайм-аут, ошибка сети, 5xx или другая ошибка, например `invalid_client` (неверный секрет клиента)   | Повторная попытка каждую минуту; сеанс заканчивается еще через 10 минут                                                                                                                       |

Завершенный сеанс отклоняется везде, где принимается файл cookie, и проверяется как `auth.oidc.session_ended` с помощью `reason` и `sessionFingerprint`. Когда изменение настроек завершает сразу несколько сеансов, в одной строке вместо отпечатка пальца отображается их `count`.

**Задержка отзыва.** Пользователь, удаленный у провайдера, может продолжать использовать панель мониторинга до следующей проверки, то есть до заданного интервала. Если с провайдером невозможно связаться или на вкладке идет только опрос, ограничение составляет интервал плюс 10 минут. Обычное время существования сеанса по-прежнему применяется: в этом режиме сеанс можно завершить только раньше.

**Ограничения и побочные эффекты:**

- **Требуется обновить токен.** Если поставщик ничего не возвращает, вход в систему с помощью `oidc_error=no_refresh_token` завершается неудачей вместо открытия сеанса, который невозможно проверить. Некоторым провайдерам требуется `offline_access` в `oidcScopes`. Такой токен может пережить собственный сеанс SSO провайдера, поэтому выход из него может не завершить сеанс OmniRoute. Установите `oidcSessionRevalidationMinutes` короче, чем срок действия токена обновления поставщика; в противном случае каждая проверка соответствует токену с истекшим сроком действия и завершает сеанс.
- **Ролям необходим обновленный токен ID.** OpenID Connect позволяет провайдеру пропустить это. Затем по-прежнему проверяется окончание предоставления, и текущий белый список subject/verified-email применяется к субъекту и подтвержденному адресу электронной почты, сохраненному при входе в систему, но удаленная роль не замечается. Обновленный токен ID, в котором отсутствует утверждение или подтвержденный адрес электронной почты, считанные вашим правилом допуска, не передает его, и сеанс завершается.
- **Неактивные вкладки.** Обновление может считаться активностью поставщика. Только открытие страницы или запроса в течение минуты после ввода указателя или клавиатуры вызывает его. Панель управления сигнализирует о вводе с помощью недолговечного файла cookie `omniroute_active`, который ничего не дает. Вкладка, оставленная открытой, продолжает опрос, но отклоняется по истечении интервала плюс 10 минут. Когда человек возвращается, выполняется проверка, и сеанс продолжается, если он пройден. После неудачной проверки этот срок является окончательным.
- **Включение режима** завершает существующие сеансы OIDC, поскольку у них нет сохраненного токена обновления. Сеансы, открытые версией без этой функции, не имеют отметки `oidc` и не могут быть отличены от сеансов с паролем: они длятся до выхода из системы, смены пароля или истечения срока его действия. Пока один из них используется, скользящее продление сеанса сдвигает срок его действия вперед, если только `DASHBOARD_SESSION_MAX_AGE_HOURS` не устанавливает более короткий абсолютный предел. Измените пароль управления, чтобы немедленно завершить их. Включение этого режима запрещено, пока вход по паролю отключен, поскольку существующие сеансы OIDC завершаются, и следующий вход будет зависеть от того, вернет ли поставщик токен обновления.
- **Выключение режима** удаляет все сохраненные токены обновления. Выход из системы, смена пароля и завершение сеанса также удаляют их. Запись с истекшим сроком действия удаляется при следующей записи сеанса или плановой очистке (каждые 6 часов), в зависимости от того, что наступит раньше.
- **Изменение `oidcIssuer` или `oidcClientId`** завершает затронутые сеансы при следующей проверке. Токен никогда не отправляется новому провайдеру.
- **Изменение пароля управления** из сеанса OIDC также подписывает этот браузер. Приходится снова авторизоваться через провайдера.
- **Выход локальный.** Он удаляет сохраненный токен, но не отзывает его у провайдера.
- **Резервные копии.** Полная резервная копия базы данных содержит зашифрованные токены, как и другие сохраненные учетные данные. Часть JSON экспорта не имеет значения.

#### Дополнительный двухфакторный вход в TOTP (#16619)

Зарегистрировано из настроек → Security; выключен до тех пор, пока оператор не включит его (`src/server/auth/dashboardMfa.ts`).

- **Что он охватывает:** пароль для входа в систему (`POST /api/auth/login`, которому затем требуется `POST /api/auth/mfa/verify`) и `omniroute connect` (`POST /api/cli/connect`, который отказывается от обмена только паролем и принимает код как `totp`).
- **Что не распространяется:** Вход в систему OIDC / SSO (`/api/auth/oidc/callback`) не запрашивает OmniRoute TOTP. Он опирается на собственный второй фактор провайдера идентификации, поэтому применяйте MFA в IdP, если OIDC включен.
- **Восстановление** (утеряно устройство, не осталось кодов восстановления или фактор, который больше невозможно проверить, например после изменения `STORAGE_ENCRYPTION_KEY` ):
  1. Перезапустите сервер с помощью `OMNIROUTE_DISABLE_MFA=true`.
  2. На самом хосте (узле обратной связи и обратной связи `Host`, например `http://localhost:20128`), войдите в систему, используя пароль. Второй фактор пропускается только для этого источника; любому другому источнику по-прежнему нужен код.
  3. В настройках → Security → Disable введите пароль и оставьте код пустым. `POST /api/auth/mfa/disable` принимает тело без `code` только тогда, когда переменная установлена и запрос поступает от хоста; для него по-прежнему требуется сеанс информационной панели и текущий пароль, и он проверяется как `auth.mfa.disabled` с помощью `secondFactor: "recovery_switch"`.
  4. Отключите `OMNIROUTE_DISABLE_MFA`, перезапустите и при необходимости зарегистрируйтесь снова.

## Классы маршрутов

`src/server/authz/types.ts` определяет три класса; любой маршрут, который не может быть классифицирован детерминированно, возвращается к `MANAGEMENT`.

| Сорт         | Описание                                                                                                                                                                | Требуется авторизация                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `PUBLIC`     | Явно безопасные маршруты входа в —, выхода из системы, статуса, работоспособности, начальной загрузки.                                                                  | Никто                                                                   |
| `CLIENT_API` | Конечные точки, обслуживающие модель — `/api/v1/*`, `/api/v1beta/*`, а также псевдонимы `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Ключ носителя, когда включен флаг эффективной функции `REQUIRE_API_KEY` |
| `MANAGEMENT` | Страницы информационной панели, настройки, поставщики, ключи, конечные точки администрирования и диагностики.                                                           | Сеанс информационной панели OR Bearer с областью действия `manage`      |

Несколько действий `MANAGEMENT` :** только для оператора** : ключа `manage` недостаточно. Экспорт сохраненных учетных данных (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), восстановление резервной копии текущих данных (`POST /api/db-backups/import` включая `dryRun=true`, `POST /api/db-backups` восстановление по идентификатору, `POST /api/settings/import-json`), уничтожение точек восстановления ( очистка `DELETE /api/db-backups` и `PATCH /api/db-backups` поскольку сохранение, которое оно сохраняется, приводит к автоматическому сокращению после каждой резервной копии) требуют сеанса информационной панели, локального субъекта CLI или отключения входа в систему. Для выдачи токена синхронизации (`POST /api/sync/tokens`) и создания токена доступа `admin` CLI (`POST /api/cli/tokens`) требуется сеанс информационной панели или локальный субъект CLI в каждом режиме входа. Ключи API любой области действия и токены доступа `oma_` не являются учетными данными оператора: они получают `403` всякий раз, когда это необходимо. Проверка находится в `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Изменение настроек входа также доступно только оператору: `POST /api/settings/require-login` (установка пароля управления/переключение `requireLogin`) принимает только эти учетные данные, если пароль существует. — окно начальной загрузки при первом запуске (пароля еще нет) остается без изменений —, и сеанс информационной панели должен отправить `currentPassword` для замены пароля или отключения входа в систему (`403` если он отсутствует или неверен, проверяется как `settings.update_failed`). Локальный CLI и экземпляр с отключенным входом в систему сохраняют путь восстановления и могут установить пароль без него, поскольку оба привязаны к хосту, владеющему каталогом данных.

Новый пароль завершает сеансы информационной панели и токены синхронизации, выпущенные до него. Восстановление старой резервной копии возвращает пароль, сеансы и токены синхронизации в том виде, в каком они были на момент создания.

## Трубопровод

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

Доверенные внутренние заголовки (определенные в `src/server/authz/headers.ts`)** удален из входящих запросов** перед классификацией клиенты — не могут предварительно заполнить `x-omniroute-auth-*`, чтобы олицетворять субъекта.

### Политические контракты

У каждого класса маршрутов есть политика в `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — всегда возвращает `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — извлекает Bearer и проверяет через `validateApiKey()`. Переходит в анонимный режим только тогда, когда флаг эффективной функции `REQUIRE_API_KEY` отключен. Действующий флаг разрешается через `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), поэтому флаги функций панели мониторинга и переменные среды последовательно управляют `/api/v1/*`, `/api/v1beta/*` и псевдонимами; сбои резольвера не закрываются. Разрешает запросы сеанса информационной панели по клиентским маршрутам API (включая `/api/v1/models`, используемый каталогом моделей информационной панели). Когда Entra ID SSO включен, носитель, структурно являющийся токеном Entra (три сегмента base64url, `RS*` alg, `kid`), обрабатывается веткой SSO** до** `validateApiKey()` и его вердикт окончательный. — он никогда не попадает в путь ключа API или в ветвь деградации до анонимности, поэтому сбой в работе провайдера идентификации не может стать открытым доступом. Статические ключи API не затрагиваются. См. [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — принимает сеанс информационной панели, внутренние запросы синхронизации модели (сопоставленные с `/api/providers/[name]/(sync-models|models)`) или полностью пропускает, если `isAuthRequired()` возвращает false. Возвращает 403 (`AUTH_001`), если токен носителя присутствует, но недействителен, в противном случае — 401. Также применяет уровни защиты маршрута (LOCAL_ONLY / ALWAYS_PROTECTED) перед любой веткой аутентификации — см. [Уровни защиты маршрута](../security/ROUTE_GUARD_TIERS.md). Доступ к путям LOCAL_ONLY в `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (сегодня: `/api/mcp/`) можно получить без обратной связи, когда ключ носителя содержит область `manage`/`admin` или узкую область `mcp:connect` (`hasMcpConnectOrManageScope`) или с помощью аутентифицированного сеанса панели мониторинга; все остальные пути LOCAL_ONLY остаются строгими с обратной связью независимо от области действия.

Успешная политика возвращает `AuthSubject` с помощью `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Нижестоящие обработчики могут прочитать его через `assertAuth(request, "CLIENT_API")` в `src/server/authz/assertAuth.ts` вместо повторного запуска логики аутентификации.

## Список публичных маршрутов

`src/shared/constants/publicApiRoutes.ts` — это явный список разрешённых маршрутов:

Список разделён по **форме**, и это разделение критично для безопасности (GHSA-74g9-q8f6-793h): префикс
сопоставляется с помощью `startsWith()`, поэтому он также соответствует каждому соседнему пути с теми же начальными символами.
`/api/usage/om-usage` как префикс помечает `/api/usage/om-usage<anything>` как PUBLIC, а Next сопоставляет
его с `/api/usage/[connectionId]` — обработчиком, у которого нет собственной авторизации.

```ts
// Настоящие поддеревья. Каждая запись ДОЛЖНА заканчиваться символом "/" (проверяется модульным тестом).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // в classify обрабатывается как CLIENT_API, а не как "публичный без авторизации"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Отдельные маршруты, сопоставляемые ТОЧНО (с завершающим слешем или без него).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // шаг 2 входа для опционального TOTP; требует cookie MFA-pending
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Отдельные маршруты только для чтения, которые также используют ослабление проверки CORS origin.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Отдельный маршрут только для чтения БЕЗ ослабления проверки CORS.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Маршруты только для чтения являются публичными **только** для безопасных методов. Примечание: `classifyRoute()` исключает `/api/v1/*` и `/api/v1beta/*` из ветки PUBLIC fall-through — они всегда являются `CLIENT_API`, поэтому к ним по-прежнему применяется политика Bearer-ключа.

## Добавление нового маршрута

### Схема 1 — Публичная конечная точка клиентского API (Bearer-аутентификация)

Маршруты в `/api/v1/` и `/api/v1beta/` автоматически классифицируются как `CLIENT_API`. Middleware обеспечивает проверку Bearer; обработчикам маршрутов не нужно выполнять её повторно, но при необходимости они могут прочитать субъект.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... логика обработчика
}
```

### Схема 2 — Конечная точка управления (сессия или Bearer + manage)

Используйте `requireManagementAuth()` из `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... логика обработчика
}
```

`requireManagementAuth()` возвращает `null` при успешной проверке либо JSON-ответ `Response` с ошибкой:

- 401 `AUTH_001` "Требуется аутентификация" — учётные данные полностью отсутствуют
- 403 — недействительный Bearer **или** Bearer присутствует, но у ключа нет области действия `manage` / `admin`

`hasManageScope(scopes)` возвращает true для `"manage"` или `"admin"`.

### Схема 3 — Добавление в список публичных маршрутов

Выбирайте набор по форме маршрута, а не по удобству. Отдельный маршрут следует помещать в `PUBLIC_API_ROUTES_EXACT` (или в `PUBLIC_READONLY_CORS_API_ROUTES`, если он предназначен только для GET); только настоящее поддерево следует помещать в `PUBLIC_API_ROUTE_PREFIXES`, причём оно **должно заканчиваться на `/`**. Помещение отдельного маршрута в список префиксов также делает публичными все соседние пути с теми же начальными символами, включая маршруты с динамическими сегментами, добавленные позднее (GHSA-74g9-q8f6-793h). Обновите модульные тесты в `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` и `tests/unit/authz/classify.test.ts`.

## Области применения

Три пространства имен. Каждая проверка читает только свои строки. Параллельно, в том числе о том, почему `manage` не работает `scopeMatches` для `read:compression` и почему токен доступа `read` не может `PATCH /api/keys/{id}`, — это [Три пространства имен области](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Ключи API содержат массив `scopes` (хранящийся как JSON в `api_keys.scopes`, см. `src/lib/db/apiKeys.ts`).

### Объем управления

- `manage` / `admin` — `hasManageScope`. Доступ на предъявителя к маршрутам управления API.
- `mcp:connect`, `self:usage`, `self:account-quota` и `policy:bypass-provider-quota` являются аддитивными областями точного соответствия. Они сидят снаружи `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` открывает только вырезание `/api/mcp/` без обратной связи.

### Области применения инструмента MCP

Каталог и правила сопоставления (идентичная строка или предоставленная область, заканчивающаяся на `*`): [области инструмента MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` в `src/shared/constants/mcpScopes.ts` — это исходное типизированное подмножество, а не полный каталог. Принудительное применение запускается в `open-sse/mcp-server/scopeEnforcement.ts` после того, как `resolveCallerScopeContext()` разрешает области из информации аутентификации MCP, метаданных запроса или `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` включает его глобально (по умолчанию `false`), но он всегда применяется для вызывающего HTTP/SSE у которого в ключе API отсутствует `manage`/`admin` (см. `shouldForceScopeEnforcement()` в `open-sse/mcp-server/scopeEnforcement.ts`), независимо от флага.

### Области токена доступа

`read` / `write` / `admin` на токенах `oma_live_…`, ранжированных по `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Этот ранг применяется только к учетным данным токена доступа. См. [Аутентификация управления](../guides/MANAGEMENT-AUTH.md).

## Переключатель обязательной аутентификации

`isAuthRequired()` в `src/shared/utils/apiAuth.ts` определяет, требуется ли для запроса **какая-либо** аутентификация:

- `settings.requireLogin === false` → аутентификация отключена глобально, за исключением всегда защищённого
  уровня (см. [Уровни защиты маршрутов](../security/ROUTE_GUARD_TIERS.md)) и вызовов, выдающих
  принимаемые учётные данные, которым требуются те же учётные данные, что и при включённом входе:
  выдача токенов синхронизации, создание токенов доступа CLI с любой областью действия и создание
  API-ключа с областью действия `manage`/`admin`, предоставление этой области ключу, а также
  повторная генерация или раскрытие такого ключа
  (`requireCredentialForManagementScopedKey()` в `src/lib/api/requireManagementAuth.ts`).
  Ключи только для вывода данных остаются открытыми. Запись защищённого флага функции
  (`REQUIRE_API_KEY`, других флагов безопасности, а также флагов SSRF / TLS / области действия MCP /
  песочницы, перечисленных в разделе [Флаги функций](../reference/FEATURE_FLAGS.md#rest-api)) и
  сохранение настроек маскирования персональных данных
  (`PUT /api/settings/pii`) также требуют учётные данные.
- Пароль не настроен **и** переменная окружения `INITIAL_PASSWORD` не задана → режим начальной настройки
  разрешает работу мастера онбординга и запросы через loopback, но для сетевых запросов извне по-прежнему
  требуются учётные данные. Исключение: запись защищённого флага функции и сохранение настроек
  маскирования персональных данных (`PUT /api/settings/pii`) требуют учётные данные даже при запросе
  через loopback, поэтому одного loopback недостаточно.
- Любая ошибка БД → доступ закрывается (безопасное поведение по умолчанию).

Принудительное требование API-ключа для клиентов использует `isRequireApiKeyEnabled()` в
`src/shared/utils/featureFlags.ts`, а не прямое чтение `process.env.REQUIRE_API_KEY`. Это важно для
развёрнутых экземпляров: переключение `REQUIRE_API_KEY` в Dashboard → Feature Flags сохраняет
переопределение в БД и немедленно влияет на `/v1/*`, `/v1beta/*`, `/models`, `/responses`,
`/chat/completions`, `/codex/*` и другие проверки аутентификации клиентского API, использующие этот
вспомогательный компонент. Если хранилище флагов функций невозможно прочитать, аутентификация
клиентского API закрывает доступ и требует ключ.

## Критическое изменение — v3.8.0

Конечные точки `/api/v1/agents/tasks/*` и `/api/resilience/model-cooldowns` **теперь требуют аутентификацию управления** (коммит `588a0333`). Клиенты, ранее отправлявшие обычный API-ключ без области `manage`, получают `403`. Миграция: либо назначьте ключу область `manage` в панели API Keys, либо используйте аутентифицированный сеанс панели управления.

## Изменение поведения — v3.8.2

`/api/mcp/*` (удалённый сервер MCP) по-прежнему по умолчанию имеет уровень LOCAL_ONLY, но теперь принимает запросы не с loopback-интерфейса, если заголовок `Authorization: Bearer <api-key>` содержит область `manage`. Это исключение явно регулируется для каждого пути с помощью `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` в `src/server/authz/routeGuard.ts`; для родственного префикса LOCAL_ONLY `/api/cli-tools/runtime/*` обход намеренно НЕ разрешён, поскольку он может запускать произвольные подпроцессы. Анонимные запросы к `/api/mcp/*` не с loopback-интерфейса по-прежнему получают `403 LOCAL_ONLY` — для любого нового пути LOCAL_ONLY по умолчанию сохраняется строгий режим loopback. См. [Уровни защиты маршрутов](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Тестирование

- Модульные тесты: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Список разрешённых публичных маршрутов: `tests/unit/public-api-routes.test.ts`.
- Запуск отдельных тестов: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Отладка

Конвейер всегда помечает ответы:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Для аутентифицированных запросов заголовки запросов восходящего потока (на стороне обработчика) также включают:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Используйте `assertAuth(req, expectedClass)` внутри обработчиков — он выдает `AuthzAssertionError` с кодом `AUTHZ_NOT_INITIALIZED` если промежуточное программное обеспечение было обойдено (полезно для обнаружения регрессий конфигурации в тестах).

## См. также

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — маркер аутентификации для каждой конечной точки
- [COMPLIANCE.md](../security/COMPLIANCE.md) — журнал аудита событий аутентификации
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — три пространства имен областей видимости и каталог областей видимости инструментов MCP
- Источник: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

# Authorization Guide (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **სიმართლის წყარო:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute აქვს მარშრუტის შესახებ ავტორიზაციის მილსადენი, რომელიც ახორციელებს ყველა API მოთხოვნას. კლასიფიკაცია არის** განმსაზღვრელი** და** ჩავარდნა-დახურული** — ყველაფერი, რისი კლასიფიცირება შეუძლებელია, მთავრდება, როგორც `MANAGEMENT` და მოითხოვს სესიას ან მენეჯმენტის ხარისხის ჟეტონს. ეს გვერდი განმარტავს მოდელს ინჟინრებისთვის, რომლებიც მარშრუტებს ინარჩუნებენ ან ახალ საბოლოო წერტილებს ქმნიან.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> წყარო: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## ორი ავტორიზაციის რეჟიმი

### 1. API გასაღები (მატარებელი)

გამოიყენება OpenAI/Anthropic/Gemini-compatible კლიენტისთვის APIs და მართვის რამდენიმე მარშრუტისთვის, როდესაც კლავიშს აქვს `manage` ფარგლები.

```
Authorization: Bearer <api-key>
```

დამოწმებულია `isValidApiKey()` / `extractApiKey()` ით `src/sse/services/auth.ts` ში და რეექსპორტირებულია `src/shared/utils/apiAuth.ts` მეშვეობით. ვალიდატორი ასევე იღებს `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars-ს, როგორც მუდმივ გადასასვლელ კლავიშებს (issue #1350).

### 2. დაფის სესია (auth_token ქუქი)

დაფის გვერდებისა და ადმინისტრატორის ოპერაციებისთვის.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

ქუქი არის სესია მხოლოდ მაშინ, როდესაც JWT ამოწმებს** და** ატარებს `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). ქუქი-ფაილის ყველა მომხმარებელი (დაფის მარშრუტის მცველი (`isDashboardSessionAuthenticated()`), authz მილსადენის განახლება, WebSocket ხელის ჩამორთმევა, ცოცხალი სერვერი, `/api/settings/require-login`, `/api/auth/status`) გადის ამ დამხმარეს. `JWT_SECRET` ით ხელმოწერილი სხვა JWTs არსებობს — Cursor CLI გავლა აჭრის `iss "omniroute" / aud "cursor-cli"` ჟეტონებს გასაღების მფლობელებისთვის — და არასოდეს არის სესიები (#13298).

დამოწმებულია `isDashboardSessionAuthenticated()` მიერ `src/shared/utils/apiAuth.ts` ში. მილსადენი ავტომატურად განაახლებს JWT ს, როდესაც მას 7 დღეზე ნაკლები რჩება მისი 30-დღიანი მოქმედების დასრულებამდე.

სესია ასევე შეიძლება დასრულდეს მისი 30 დღის დასრულებამდე, რადგან ყოველი მინტერი გადის `mintDashboardSessionToken` (გამოცემის დრო `iat` და id `jti`) და ვერიფიკატორი ამოწმებს ორ პარამეტრს: `sessionsValidAfter`, დაყენებულია პაროლის შეცვლით ისე, რომ ყოველი სესია გაცემულია, სანამ ის შეწყვეტს დამოწმებას (ბრაუზერი, რომელმაც პაროლი შეცვალა, იღებს ახალ ქუქი-ფაილს) და `revokedDashboardSessions`, რომელსაც `POST /api/auth/logout`-out ამატებს `jti`. ძველი გამოშვების მიერ შედგენილი სესიები არ შეიცავს არცერთ პრეტენზიას და ძალაში რჩება პაროლის პირველ შეცვლამდე. თუ პარამეტრების წაკითხვა შეუძლებელია, სესია არ არის სანდო.

მართვის ზოგიერთი მარშრუტი მიიღება** ან** რეჟიმი: ქუქი OR `Bearer <key>` როდესაც API კლავიშს აქვს `manage` (ან `admin`) ფარგლები. ეს არის ის, რაც იძლევა v3.8-ში დამატებულ სამუშაო ნაკადს "კონფიგურირებადი API ზარების საშუალებით".

#### სურვილისამებრ OIDC შესვლის კარიბჭე (#6973)

დაფის ადმინისტრატორის შესვლა ასევე მხარს უჭერს** აირჩიე** OIDC (OpenID Connect) ნაკადი ნაგულისხმევი პაროლის შესვლის პარალელურად. — პაროლის შესვლა არასოდეს წაიშლება, მხოლოდ დამატებულია:

- გამორთულია, თუ `settings.oidcEnabled === true`** და** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` ყველა კონფიგურირებულია (პარამეტრები → Auth). `GET /api/auth/oidc/login` აბრუნებს `400` წინააღმდეგ შემთხვევაში.
- `GET /api/auth/oidc/login` აღმოაჩენს `authorization_endpoint` ემიტენტის `/.well-known/openid-configuration` დან (უბრუნდება `<issuer>/authorize`), აშენებს URI გადამისამართებას შემომავალი მოთხოვნიდან (`x-forwarded-proto` -aware) და გადამისამართებს IdP ზე შემთხვევითი `state`, რომელიც ინახება `httpOnly` `oidc_state` ქუქიში.
- `GET /api/auth/oidc/callback` ამოწმებს `state`, ცვლის ავტორიზაციის კოდს და ამოწმებს ID ჟეტონის ხელმოწერას ემიტენტის JWKS (`jose`'s `createRemoteJWKSet`, ქეშირებული თითო JWKS URI) მეშვეობით `issuer`/`audience` ჩეკებით. საინფორმაციო დაფაზე დაშვება მოითხოვს ცარიელ `oidcAllowedSubjects` სიას, `oidcAdmissionClaim` პოლიტიკას ან ორივეს. საგნების სია ემთხვევა `sub` ან `email` მხოლოდ `email_verified === true` დროს. არასავალდებულო საჩივრის პოლიტიკა იღებს წერტილებით გამოყოფილ ID ნიშნით საჩივრის გზას (მაგალითად, `realm_access.roles`) და მიღებული მნიშვნელობების მასივს; გადაწყვეტილი პრეტენზია უნდა იყოს სტრიქონების მასივი, რომელიც შეიცავს მინიმუმ ერთ მიღებულ მნიშვნელობას. თუ ორივე პოლიტიკა კონფიგურირებულია, ორივე უნდა გაიაროს. Missing/malformed პრეტენზიები ვერ დაიხურება და არცერთი პოლიტიკის გარეშე გამოძახება უარს ამბობს შესვლაზე (`not_configured`). არსებული მხოლოდ საგნის კონფიგურაციები უცვლელი რჩება.
- Keycloak ჩვეულებრივ ასახავს სფეროს როლებს წვდომის ტოკენებში და არა აუცილებლად ID ტოკენებში. იმისთვის, რომ მოითხოვოთ `admin` სფეროს როლი, დააკონფიგურირეთ პროტოკოლის მაპერი ამ კლიენტისთვის, რომელიც შეიცავს `realm_access.roles` მის შემადგენლობაში.**ID ჟეტონი** , შემდეგ დააყენეთ `oidcAdmissionClaim` `{ "path": "realm_access.roles", "values": ["admin"] }`. შეამოწმეთ ამ კლიენტის ID-token პრეტენზია მხოლოდ როლური დაშვების ჩართვამდე; აპლიკაცია არ კითხულობს წვდომის ნიშნის როლებს. IdP-ის ჟეტონზე უარის თქმა შეიძლება შეავსოს, მაგრამ არ ცვლის ამ განაცხადის მხარეს შემოწმებას.
- წარმატების შემთხვევაში, ის ასახავს იგივე 30-დღიან `auth_token` JWT პაროლის შესვლის საკითხებს (`src/app/api/auth/login/route.ts`), პლუს `oidc: true` პრეტენზიას, რომელიც აღნიშნავს, თუ როგორ გაიხსნა სესია. დაფის სესიის მილსადენის დანარჩენი ნაწილი (ავტომატური განახლება, ქუქი-ფაილების დროშები) უცვლელია — OIDC მხოლოდ ანაცვლებს ქუქი-ფაილის დამზადებას და არა იმას, რასაც ანიჭებს. ნაგულისხმევად, IdP roles/groups ში ცვლილებები არ არღვევს არსებულ OmniRoute სესიებს; გამოსვლა, პაროლის როტაცია ან სესიის ვადის გასვლა კვლავ განაპირობებს მათ სიცოცხლეს. ამის შესაცვლელად იხილეთ [OIDC სესიის ხელახალი შემოწმება](#oidc-session-revalidation).
- ყველა `oidc*` პარამეტრი (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) არის `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` პასუხობს `400 PASSWORD_REQUIRED`, თუ სხეული არ ატარებს მართვის პაროლს, როგორც `currentPassword` (`401 PASSWORD_MISMATCH` როდესაც ის არასწორია). `oidcDisablePasswordLogin` უარს ამბობს _login_ (`POST /api/auth/login`) პაროლზე, მაგრამ ინახავს შენახულ პაროლის ჰეშს და ხელახალი ავტორიზაცია მაინც ამოწმებს `currentPassword` მის წინააღმდეგ.
- `corsOrigins` და `bruteForceProtection` ასევე არის `SECURITY_IMPACTING_SETTINGS_KEYS` ში: შესუსტება ან ასუსტებს შესვლის დაცვას, ამიტომ ისინი იღებენ იგივე `currentPassword` ხელახალი ავტორიზაციას (უსაფრთხოების ჩანართი ითხოვს ამას) და JSON იმპორტი ტოვებს მათ.
- უსაფრთხოების პოლიტიკის ყველა გასაღები — `SECURITY_IMPACTING_SETTINGS_KEYS` ჩანაწერები, ყველა `oidc*` კლავიში და დაფის სესიის მდგომარეობა — არის** მხოლოდ ოპერატორისთვის** `PATCH /api/settings` ზე: API კლავიშის მართვაში ან `oma_` წვდომის ჟეტონზე უარი თქვა `403` ით მაშინაც კი, როცა ის აგზავნის სწორ `currentPassword`, და უარი განიხილება როგორც `settings.update_failed` `reason: OPERATOR_REQUIRED` ით (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). ჩვეულებრივი პარამეტრები (თემა, ეკრანის პარამეტრები) რჩება ჩასაწერად `manage` გასაღებისთვის ან `admin` წვდომის ნიშნისთვის. თავად `/api/settings` (და `/api/settings/require-login` ის) ყველა მუტაციას ასევე სჭირდება `admin` წვდომის ნიშნის არეალი (`ADMIN_MUTATION_EXACT_PATHS` `src/server/authz/accessScopes.ts` ში, ზუსტი ბილიკების შესატყვისი); `GET` რჩება `read`, ხოლო სხვა `/api/settings/*` ქვე-მარშრუტები (პროქსიები, კომბინირებული ნაგულისხმევი პარამეტრები, მოდელის მეტსახელები, შეკუმშვა, გაწმენდა…) ინარჩუნებენ მეთოდის მიხედვით დასკვნას `write` არეალს, გარდა პროქსისა, რომელიც იღებს ახალ მისამართს და ინახავს შენახულ რწმუნებათა სიგელებს (`src/lib/api/savedCredentialAddress.ts`), რომელსაც სჭირდება `admin`.
- `POST /api/settings/import-json` გამოტოვებს ხელახლა ავტორიზაციას, ამიტომ ჩამოაგდებს ყველა კლავიშს `IMPORT_STRIPPED_SETTINGS_KEYS` ში (იგივე ფაილი) ჩაწერამდე: პაროლი და `currentPassword`, ყველა `SECURITY_IMPACTING_SETTINGS_KEYS` ჩანაწერი და დაფის სესიის მდგომარეობა (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). ამიტომ, ძველი სარეზერვო ასლის იმპორტი ვერ აღადგენს სესიას, რომელშიც პაროლის შეცვლა ან გასვლა უკვე დასრულებულია.

#### OIDC სესიის გადამოწმება

`oidcSessionRevalidationMinutes` (ნაგულისხმევი `0` = გამორთულია, მაქსიმუმ `1440`) აიძულებს OmniRoute კვლავ ჰკითხოს პირადობის პროვაიდერს, შეიძლება თუ არა OIDC დაფის სესია გაგრძელდეს. `15` გონივრული დასაწყისია. დააყენეთ `PATCH /api/settings` ით. მას სჭირდება `STORAGE_ENCRYPTION_KEY`; ერთის გარეშე მოთხოვნა ვერ ხერხდება `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` ით. პაროლისა და გასაღების სესიები და OIDC ჟეტონები `/v1/*` ზე არ იმოქმედებს.

**როგორ მუშაობს.** შესვლისას განახლების ჟეტონი ინახება სერვერზე, დაშიფრული, ამ სესიის ჩანაწერში. ის არასოდეს იდება ქუქიში, ჟურნალში ან API პასუხში. ინტერვალის გავლის შემდეგ, შემდეგი მოთხოვნა იმ პირისგან, რომელიც იყენებს დაფას, იწვევს სტანდარტულ `grant_type=refresh_token` ზარს (`src/lib/auth/oidcSessionRevalidation.ts`). პარალელური მოთხოვნები იზიარებს ერთ ზარს და როტაციული განახლების ჟეტონი ინახება სესიის გაგრძელებამდე.

| პროვაიდერის პასუხი                                                                                         | შედეგი                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| წარმატება, ID ნიშნით იგივე `iss` და `sub`, რომელიც გადის დაშვების წესებს                                   | სხდომა გრძელდება                                                                                                                                    |
| წარმატება ID ნიშნის გარეშე                                                                                 | სესია გაგრძელდება, თუ ამჟამინდელი ნებადართული სია მაინც ემთხვევა შესვლისას შენახულ თემას ან დადასტურებულ ელფოსტას;** როლები ხელახლა არ შემოწმდება** |
| არასწორი ID ჟეტონი, სხვა მომხმარებელი ან მომხმარებელი, რომელიც აღარ გაივლის დაშვებას                       | სხდომა მთავრდება                                                                                                                                    |
| `invalid_grant`                                                                                            | სხდომა მთავრდება                                                                                                                                    |
| დროის ამოწურვა, ქსელის შეცდომა, 5xx ან სხვა შეცდომა, როგორიცაა `invalid_client` (მცდარი კლიენტის საიდუმლო) | ხელახლა ცდა ყოველ წუთს; სესია მთავრდება კიდევ 10 წუთის შემდეგ                                                                                       |

დასრულებულ სესიაზე უარი თქვან ყველგან, სადაც ქუქი-ფაილი მიიღება და აუდიტი ხდება, როგორც `auth.oidc.session_ended` `reason` და `sessionFingerprint`. როდესაც პარამეტრების ცვლილება მთავრდება რამდენიმე სესიაზე ერთდროულად, ერთი რიგი თითის ანაბეჭდის ნაცვლად ატარებს მათ `count`.

**გაუქმების დაგვიანება.** პროვაიდერიდან ამოღებულ მომხმარებელს შეუძლია განაგრძოს დაფის გამოყენება მომდევნო შემოწმებამდე, ასე რომ ინტერვალამდე. თუ პროვაიდერთან დაკავშირება შეუძლებელია, ან ჩანართი არის მხოლოდ გამოკითხვა, ლიმიტი არის ინტერვალი პლუს 10 წუთი. სესიის ნორმალური ვადა კვლავ მოქმედებს: ამ რეჟიმს შეუძლია მხოლოდ სესიის ადრე დასრულება.

**შეზღუდვები და გვერდითი მოვლენები:**

- **საჭიროა განახლების ჟეტონი.** თუ პროვაიდერი არცერთს არ დააბრუნებს, შესვლა ვერ ხერხდება `oidc_error=no_refresh_token` ით, ნაცვლად სესიის გახსნისა, რომლის შემოწმებაც შეუძლებელია. ზოგიერთ პროვაიდერს სჭირდება `offline_access` `oidcScopes` ში. ასეთმა ჟეტონმა შეიძლება გადააჭარბოს პროვაიდერის SSO სესიას, ამიტომ იქ გასვლამ შეიძლება არ დაასრულოს OmniRoute სესია. დააყენეთ `oidcSessionRevalidationMinutes` უფრო მოკლე, ვიდრე პროვაიდერის განახლების ჟეტონის სიცოცხლე; წინააღმდეგ შემთხვევაში, თითოეული ჩეკი ხვდება ვადაგასულ ჟეტონს და ამთავრებს სესიას.
- **როლებს სჭირდება განახლებული ID ჟეტონი.** OpenID Connect პროვაიდერს საშუალებას აძლევს გამოტოვოს იგი. შემდეგ გრანტის დასასრული კვლავ მოწმდება და ამჟამინდელი subject/verified-email ნებადართული სია გამოიყენება საგანზე და დამოწმებული ელფოსტა შენახულია შესვლისას, მაგრამ წაშლილი როლი არ შეიმჩნევა. განახლებული ID ჟეტონი, რომელსაც არ გააჩნია პრეტენზია ან დადასტურებული ელფოსტა, რომელსაც წაიკითხავს თქვენი დაშვების წესი, არ გაივლის და სესია მთავრდება.
- **უმოქმედო ჩანართები.** განახლება შეიძლება ჩაითვალოს პროვაიდერში აქტივობად. მხოლოდ გვერდის გახსნა ან მოთხოვნა კურსორის ან კლავიატურის შეყვანიდან ერთი წუთის განმავლობაში იწვევს ერთს. დაფა სიგნალს აძლევს შეყვანას ხანმოკლე `omniroute_active` ქუქი-ფაილით, რაც არაფერს იძლევა. ღია დატოვებული ჩანართი აგრძელებს კენჭისყრას, მაგრამ უარს ეუბნება 10 წუთის ინტერვალის შემდეგ. როდესაც ადამიანი ბრუნდება, შემოწმება ხდება მაშინ და სესია გაგრძელდება, თუ ის გაივლის. წარუმატებელი შემოწმების შემდეგ, ეს ვადა საბოლოოა.
- **რეჟიმის ჩართვა** ამთავრებს არსებულ OIDC სესიებს, რადგან მათ არ აქვთ შენახული განახლების ნიშანი. ამ ფუნქციის გარეშე გამოშვებით გახსნილ სესიებს არ აქვთ `oidc` ნიშანი და არ შეიძლება განსხვავდებოდეს პაროლის სესიებისგან: ისინი გრძელდება გასვლამდე, პაროლის შეცვლამდე ან ვადის გასვლამდე. სანამ ერთი ინახება ხმარებაში, მოცურების სესიის განახლება გადაიწევს მისი ვადის გასვლის წინ, თუ `DASHBOARD_SESSION_MAX_AGE_HOURS` არ ადგენს მოკლე აბსოლუტურ ლიმიტს. შეცვალეთ მართვის პაროლი, რომ დაასრულოთ ისინი ერთდროულად. რეჟიმის ჩართვაზე უარი თქვას, სანამ პაროლით შესვლა გამორთულია, რადგან არსებული OIDC სესიები მთავრდება და შემდეგი შესვლა დამოკიდებული იქნება პროვაიდერის განახლების ჟეტონის დაბრუნებაზე.
- **რეჟიმის გამორთვა** წაშლის ყველა შენახულ განახლების ჟეტონს. გასვლა, პაროლის შეცვლა და სესიის დასასრული წაშალეთ ისინიც. ვადაგასული ჩანაწერი წაიშლება მომდევნო სესიის ჩაწერის ან დაგეგმილი გასუფთავებისას (ყოველ 6 საათში), რაც არ უნდა მოხდეს პირველი.
- **`oidcIssuer` ან `oidcClientId` შეცვლა** ამთავრებს დაზარალებულ სესიებს მათი შემდეგი შემოწმების დროს. ჟეტონი არასოდეს იგზავნება ახალ პროვაიდერთან.
- **მართვის პაროლის შეცვლა** OIDC სესიიდან ხელს აწერს ამ ბრაუზერსაც. ხელახლა უნდა შევიდეს პროვაიდერის მეშვეობით.
- **გასვლა ადგილობრივია.** ის შლის შენახულ ჟეტონს, მაგრამ არ გააუქმებს მას პროვაიდერთან.
- **სარეზერვო ასლები.** მონაცემთა სრული სარეზერვო ასლი შეიცავს დაშიფრულ ნიშნებს, ისევე როგორც სხვა შენახული რწმუნებათა სიგელები. ექსპორტის JSON ნაწილი არ არის.

#### სურვილისამებრ TOTP ორფაქტორიანი შესვლა (#16619)

რეგისტრირებულია პარამეტრებიდან → Security; გამორთულია სანამ ოპერატორი არ ჩართავს მას (`src/server/auth/dashboardMfa.ts`).

- **რას მოიცავს:** პაროლის შესვლა (`POST /api/auth/login`, რომელსაც შემდეგ სჭირდება `POST /api/auth/mfa/verify`) და `omniroute connect` (`POST /api/cli/connect`, რომელიც უარს ამბობს მხოლოდ პაროლის გაცვლაზე და იღებს კოდს, როგორც `totp`).
- **რას არ მოიცავს:** OIDC / SSO შესვლა (`/api/auth/oidc/callback`) არ ითხოვს OmniRoute TOTP. ის ეყრდნობა პირადობის პროვაიდერის მეორე ფაქტორს, ასე რომ, განახორციელეთ MFA IdP ში, თუ OIDC ჩართულია.
- **აღდგენა** (დაკარგული მოწყობილობა, არ დარჩა აღდგენის კოდები, ან ფაქტორი, რომლის შემოწმებაც შეუძლებელია, მაგალითად `STORAGE_ENCRYPTION_KEY` შეცვლის შემდეგ):
  1. გადატვირთეთ სერვერი `OMNIROUTE_DISABLE_MFA=true` ით.
  2. თავად ჰოსტზე (loopback peer და loopback `Host`, როგორიცაა `http://localhost:20128`), შედით პაროლით. მეორე ფაქტორი გამოტოვებულია მხოლოდ ამ წარმოშობისთვის; ყველა სხვა წარმოშობას ჯერ კიდევ სჭირდება კოდი.
  3. პარამეტრებში → Security → გამორთეთ, შეიყვანეთ პაროლი და დატოვეთ კოდი ცარიელი. `POST /api/auth/mfa/disable` იღებს სხეულს `code` გარეშე მხოლოდ მაშინ, როცა ცვლადი დაყენებულია და მოთხოვნა მოდის ჰოსტიდან; ის კვლავ მოითხოვს დაფის სესიას და მიმდინარე პაროლს და აუდიტირდება როგორც `auth.mfa.disabled` `secondFactor: "recovery_switch"` ით.
  4. გააუქმეთ `OMNIROUTE_DISABLE_MFA`, გადატვირთეთ და საჭიროების შემთხვევაში ხელახლა დარეგისტრირდით.

## მარშრუტის კლასები

`src/server/authz/types.ts` განსაზღვრავს სამ კლასს; ნებისმიერი მარშრუტი, რომელიც არ შეიძლება კლასიფიცირებული იყოს დეტერმინისტულად, ისევ `MANAGEMENT` ზე მოდის.

| კლასი        | აღწერა                                                                                                                                                               | საჭიროა ავტორიზაცია                                                             |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `PUBLIC`     | აშკარად უსაფრთხო მარშრუტები — შესვლა, გამოსვლა, სტატუსი, ჯანმრთელობა, ბორტზე ჩამტვირთავი.                                                                            | არცერთი                                                                         |
| `CLIENT_API` | მოდელის მომსახურე საბოლოო წერტილები — `/api/v1/*`, `/api/v1beta/*`, პლუს მეტსახელები `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | მატარებლის გასაღები, როდესაც ჩართულია ეფექტური `REQUIRE_API_KEY` ფუნქციის დროშა |
| `MANAGEMENT` | დაფის გვერდები, პარამეტრები, პროვაიდერები, გასაღებები, ადმინისტრატორი და დიაგნოსტიკის საბოლოო წერტილები.                                                             | დაფის სესიის OR Bearer `manage` მასშტაბით                                       |

რამდენიმე `MANAGEMENT` ქმედებაა** მხოლოდ ოპერატორისთვის** : `manage` გასაღები არ არის საკმარისი. შენახული სერთიფიკატების ექსპორტი (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), სარეზერვო ასლის აღდგენა ცოცხალ მონაცემებზე (`POST /api/db-backups/import` მათ შორის `dryRun=true`, `POST /api/db-backups` აღდგენა id, `POST /api/settings/import-json`), აღდგენის წერტილების განადგურება (`DELETE /api/db-backups` გასუფთავება და `PATCH /api/db-backups` რადგან მისი შეკავება განაპირობებს ავტომატურ გასხვლას ყოველი სარეზერვო დაფის შემდეგ, CLI სესიის შემდეგ, ლოკალური სარეზერვო სუბიექტი საჭიროებს. სინქრონიზაციის ჟეტონის (`POST /api/sync/tokens`) გაცემა და `admin` CLI წვდომის ჟეტონის (`POST /api/cli/tokens`) გამოთქმა მოითხოვს დაფის სესიას ან ლოკალურ CLI საგანს ყველა შესვლის რეჟიმში. ნებისმიერი მოცულობის API კლავიშები და `oma_` წვდომის ნიშნები არ არის ოპერატორის რწმუნებათა სიგელები: ისინი იღებენ `403` როცა საჭიროა. ჩეკი ცხოვრობს `src/lib/api/operatorCredential.ts` ში (`resolveOperatorCredential()` / `requireOperatorCredential()`). შესვლის პარამეტრების შეცვლა ასევე მხოლოდ ოპერატორისთვისაა: `POST /api/settings/require-login` (მმართველობის პაროლის დაყენება `currentPassword` გადართვა `requireLogin`) იღებს `403` იმ სერთიფიკატებს, — `settings.update_failed` არსებობს — ადგილობრივი CLI და შესვლის გამორთული მაგალითი ინარჩუნებს აღდგენის გზას და შეიძლება დააყენოს პაროლი მის გარეშე, რადგან ორივე დაკავშირებულია ჰოსტთან, რომელიც ფლობს მონაცემთა დირექტორიას.

ახალი პაროლი ამთავრებს დაფის სესიებს და მის წინ გამოშვებულ სინქრონიზაციის ნიშნები. ძველი სარეზერვო ასლის აღდგენა აღადგენს პაროლს, სესიებს და სინქრონიზაციის ნიშნებს, როგორც იყო მისი შექმნისას.

## მილსადენი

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

სანდო შიდა სათაურები (განსაზღვრულია `src/server/authz/headers.ts`) არის** ჩამოშორებულია შემოსული მოთხოვნებისგან** კლასიფიკაციამდე — კლიენტებს არ შეუძლიათ წინასწარ დაასახლონ `x-omniroute-auth-*` სუბიექტის იმიტაციისთვის.

### პოლიტიკის კონტრაქტები

მარშრუტის თითოეულ კლასს აქვს პოლიტიკა `src/server/authz/policies/` ში:

- **`publicPolicy`** (`policies/public.ts`) — ყოველთვის აბრუნებს `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — ექსტრაქტები Bearer, ამოწმებს `validateApiKey()` მეშვეობით. ანონიმურად გადადის მხოლოდ მაშინ, როდესაც ეფექტური `REQUIRE_API_KEY` ფუნქციის დროშა გამორთულია. ეფექტური დროშა წყდება `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) მეშვეობით, ასე რომ, დაფის ფუნქციების დროშები და გარემოს ცვლადები მუდმივად მართავენ `/api/v1/*`, `/api/v1beta/*` და მეტსახელებს; გადამწყვეტის წარუმატებლობა ვერ დაიხურება. ნებას რთავს დაფის სესიის მოთხოვნას კლიენტის API მარშრუტებზე (მათ შორის, `/api/v1/models`, რომელსაც იყენებს დაფის მოდელების კატალოგი). როდესაც Entra ID SSO ჩართულია, Bearer, რომელიც სტრუქტურულად არის Entra ტოკენი (სამი base64url სეგმენტი, `RS*` alg, `kid`) განიხილება SSO ფილიალში.** ადრე** `validateApiKey()` და მისი ვერდიქტი საბოლოოა — ის არასოდეს გადადის API-გასაღების გზაზე ან დეგრადაციის ანონიმურ ფილიალში, ამიტომ პირადობის პროვაიდერის შეწყვეტა არ შეიძლება გახდეს ღია წვდომა. სტატიკური API კლავიშები არ იმოქმედებს. იხილეთ [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — იღებს დაფის სესიას, შიდა მოდელის სინქრონიზაციის მოთხოვნებს (შეესაბამება `/api/providers/[name]/(sync-models|models)`) ან მთლიანად გამოტოვებს, თუ `isAuthRequired()` დააბრუნებს false-ს. აბრუნებს 403-ს (`AUTH_001`) როდესაც არსებობს Bearer ჟეტონი, მაგრამ არასწორია, წინააღმდეგ შემთხვევაში 401. ასევე ახორციელებს მარშრუტის მცველი იარუსებს (LOCAL_ONLY / ALWAYS_PROTECTED) ნებისმიერი auth ფილიალამდე — იხ. [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY ბილიკები `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` ში (დღეს: `/api/mcp/`) შეიძლება იყოს წვდომა არა loopback-დან, როდესაც Bearer გასაღები ატარებს `manage`/`admin` სკოპს ან ვიწრო `mcp:connect` სკოპს (`hasMcpConnectOrManageScope`), ან დამოწმებული დაფის სესიით; ყველა სხვა LOCAL_ONLY ბილიკი რჩება მკაცრი მარყუჟის გარეშე, მასშტაბის მიუხედავად.

წარმატებული პოლიტიკა აბრუნებს `AuthSubject` `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` ით. ქვედა დინების დამმუშავებლებს შეუძლიათ მისი წაკითხვა `assertAuth(request, "CLIENT_API")` ით `src/server/authz/assertAuth.ts` ში, auth ლოგიკის ხელახლა გაშვების ნაცვლად.

## საჯარო მარშრუტების სია

`src/shared/constants/publicApiRoutes.ts` არის აშკარა დაშვებული სია:

სია დაყოფილია** ფორმა** და გაყოფა მატარებელია (GHSA-74g9-q8f6-793h): პრეფიქსი ემთხვევა `startsWith()`, ამიტომ ის ასევე ემთხვევა ყველა მიმდებარე ბილიკს, რომელიც იზიარებს მის წამყვან სიმბოლოებს. `/api/usage/om-usage` როგორც პრეფიქსი, მონიშნულია `/api/usage/om-usage<anything>` PUBLIC, და Next წყვეტს, რომ `/api/usage/[connectionId]` — დამმუშავებელს არ აქვს საკუთარი ავტორიზაცია.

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

მხოლოდ წაკითხვადი მარშრუტები საჯაროა** მხოლოდ** უსაფრთხო მეთოდებისთვის. შენიშვნა: `classifyRoute()` გამორიცხავს `/api/v1/*` და `/api/v1beta/*` PUBLIC ვარდნის — დან, ისინი ყოველთვის `CLIENT_API` არიან, ასე რომ, გამტანის გასაღების პოლიტიკა კვლავ მოქმედებს.

## ახალი მარშრუტის დამატება

### ნიმუში 1 — საჯარო კლიენტის API-ის საბოლოო წერტილი (Bearer-ავთენტიფიკაცია)

`/api/v1/`-ისა და `/api/v1beta/`-ის ქვეშ არსებული მარშრუტები ავტომატურად კლასიფიცირდება როგორც `CLIENT_API`. შუამავალი პროგრამული უზრუნველყოფა Bearer-ის შემოწმებას უზრუნველყოფს; მარშრუტის დამმუშავებლებს მისი ხელახლა შესრულება არ სჭირდებათ, თუმცა საჭიროების შემთხვევაში შეუძლიათ სუბიექტის წაკითხვა.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... დამმუშავებლის ლოგიკა
}
```

### ნიმუში 2 — მართვის საბოლოო წერტილი (სესია ან Bearer + manage)

გამოიყენეთ `requireManagementAuth()` ფაილიდან `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... დამმუშავებლის ლოგიკა
}
```

წარმატების შემთხვევაში `requireManagementAuth()` აბრუნებს `null`-ს, ხოლო შეცდომისას — JSON შეცდომის `Response`-ს:

- 401 `AUTH_001` "ავთენტიფიკაცია აუცილებელია" — ავტორიზაციის მონაცემები საერთოდ არ არის წარმოდგენილი
- 403 — არასწორი Bearer **ან** Bearer წარმოდგენილია, მაგრამ გასაღებს `manage` / `admin` მოქმედების სფერო არ აქვს

`hasManageScope(scopes)` აბრუნებს true-ს `"manage"`-ის ან `"admin"`-ის შემთხვევაში.

### ნიმუში 3 — საჯარო ნებადართულ სიაში დამატება

სიმრავლე აირჩიეთ ფორმის მიხედვით და არა მოხერხებულობისთვის. ერთი მარშრუტი უნდა მოთავსდეს `PUBLIC_API_ROUTES_EXACT`-ში (ან მხოლოდ GET-ისთვის — `PUBLIC_READONLY_CORS_API_ROUTES`-ში); მხოლოდ ნამდვილი ქვეხე უნდა მოთავსდეს `PUBLIC_API_ROUTE_PREFIXES`-ში და ის **აუცილებლად უნდა მთავრდებოდეს `/`-ით**. ერთი მარშრუტის პრეფიქსების სიაში მოთავსება ასევე საჯაროს ხდის ყველა მომიჯნავე ბილიკს, რომელსაც იგივე საწყისი სიმბოლოები აქვს — მათ შორის მოგვიანებით დამატებულ დინამიკური სეგმენტების მქონე მეზობელ მარშრუტებსაც (GHSA-74g9-q8f6-793h). განაახლეთ მოდულური ტესტები ფაილებში `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` და `tests/unit/authz/classify.test.ts`.

## ფარგლები

სამი სახელთა სივრცე. თითოეული გამშვები კითხულობს მხოლოდ საკუთარ სტრიქონებს. გვერდიგვერდ, მათ შორის, თუ რატომ ვერ ახერხებს `manage` `scopeMatches` `read:compression` სთვის და რატომ არ შეუძლია `read` წვდომის ჟეტონს `PATCH /api/keys/{id}`, არის [სამი არეალის სახელების სივრცე](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API კლავიშებს აქვთ `scopes` მასივი (შენახულია JSON სახით `api_keys.scopes` ში, იხილეთ `src/lib/db/apiKeys.ts`).

### მართვის სფერო

- `manage` / `admin` — `hasManageScope`. მენეჯმენტის წვდომა API მარშრუტებზე.
- `mcp:connect`, `self:usage`, `self:account-quota` და `policy:bypass-provider-quota` არის დამატებითი ზუსტი შესატყვისი ფარგლები. გარეთ სხდებიან `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` ხსნის მხოლოდ `/api/mcp/` არა მარყუჟის ამოკვეთას.

### MCP ინსტრუმენტის ფარგლები

კატალოგი და შესატყვისი წესები (იდენტური სტრიქონი, ან მინიჭებული ფარგლები, რომელიც მთავრდება `*` ზე): [MCP ინსტრუმენტის ფარგლები](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` `src/shared/constants/mcpScopes.ts` ში არის ორიგინალური აკრეფილი ქვეჯგუფი და არა სრული კატალოგი. Enforcement გადის `open-sse/mcp-server/scopeEnforcement.ts` ში მას შემდეგ, რაც `resolveCallerScopeContext()` გადაჭრის სფეროებს MCP auth ინფორმაციის, მეტამონაცემების მოთხოვნის ან `OMNIROUTE_MCP_SCOPES` დან. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ჩართავს მას გლობალურად (ნაგულისხმევი `false`), მაგრამ ის ყოველთვის ამოქმედდება HTTP/SSE აბონენტისთვის, რომლის API კლავიშს აკლია `manage`/`admin` (იხ. `shouldForceScopeEnforcement()` `open-sse/mcp-server/scopeEnforcement.ts` ში), დროშის მიუხედავად.

### ხელმისაწვდომობის ნიშნების ფარგლები

`read` / `write` / `admin` `oma_live_…` ნიშნებზე, რეიტინგული `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) მიხედვით. ეს წოდება ეხება მხოლოდ წვდომის ნიშნის სერთიფიკატს. იხილეთ [მართვის ავთენტიფიკაცია](../guides/MANAGEMENT-AUTH.md).

## ავტორიზაციის საჭირო გადართვა

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` წყვეტს თუ არა** ნებისმიერი** ავტორიზაცია ძალაშია მოთხოვნისთვის:

- `settings.requireLogin === false` → auth გლობალურად გამორთულია, გარდა ყოველთვის დაცული ფენისა (იხ. [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) და ზარები, რომლებიც აწვდიან ავტორიზაციას, რომელსაც იგი იღებს, რომლებიც საჭიროებენ იგივე რწმუნებათა სიგელებს, როგორც შესვლისას: სინქრონიზაციის ნიშნების გაცემა, CLI წვდომის ჟეტონების გამოთვლა ნებისმიერ ფარგლებსში და `manage`/ კლავიშის მინიჭება API `admin`. გასაღები, ან ასეთი გასაღების რეგენერაცია ან გამოვლენა (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). მხოლოდ დასკვნის გასაღებები რჩება ღია. დაცული ფუნქციის დროშის დაწერა (`REQUIRE_API_KEY`, უსაფრთხოების სხვა დროშები და SSRF / TLS / MCP-scope / sandbox დროშები, რომლებიც ჩამოთვლილია [ფუნქციების დროშებში](../reference/FEATURE_FLAGS.md#rest-api) ) და PII masking პარამეტრების შენახვა (`PUT /api/settings/pii`) ასევე საჭიროებს რწმუნებათა სიგელებს.
- პაროლი არ არის კონფიგურირებული** და** no `INITIAL_PASSWORD` env var → bootstrap რეჟიმი საშუალებას აძლევს ჩატვირთვის ოსტატის და loopback-ის მოთხოვნებს, მაგრამ გამოვლენილი ქსელის მოთხოვნას მაინც სჭირდება სერთიფიკატები. გამონაკლისი: დაცული ფუნქციის დროშის ჩაწერა და PII masking პარამეტრების (`PUT /api/settings/pii`) შენახვა საჭიროებს სერთიფიკატს, თუნდაც loopback-დან, ამიტომ loopback თავისთავად საკმარისი არ არის.
- ნებისმიერი DB შეცდომა → ვერ დაიხურება (ნაგულისხმევად უსაფრთხო).

კლიენტის API გასაღების აღსრულება იყენებს `isRequireApiKeyEnabled()` `src/shared/utils/featureFlags.ts` ში და არა პირდაპირ `process.env.REQUIRE_API_KEY` წაკითხვას. ეს მნიშვნელოვანია განლაგებული შემთხვევებისთვის: `REQUIRE_API_KEY` გადართვა Dashboard-ში → Feature Flags ინახავს DB გადაფარვას და დაუყოვნებლივ მოქმედებს `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` და კლიენტ-API-ის სხვა აუთ ჩეკებზე, რომლებიც იზიარებენ ამ დამხმარეს. თუ ფუნქციების დროშის მაღაზიის წაკითხვა შეუძლებელია, კლიენტი API auth ვერ დაიხურება და საჭიროებს გასაღებს.

## შეუთავსებელი ცვლილება — v3.8.0

`/api/v1/agents/tasks/*` და `/api/resilience/model-cooldowns` საბოლოო წერტილები **ახლა მართვის ავთენტიფიკაციას მოითხოვს** (კომიტი `588a0333`). კლიენტები, რომლებიც მანამდე `manage` მოქმედების არეს მოკლებულ ჩვეულებრივ API გასაღებს აგზავნიდნენ, იღებენ `403`-ს. მიგრაცია: ან API Keys მართვის პანელში გასაღებს მიანიჭეთ `manage` მოქმედების არე, ან გამოიყენეთ მართვის პანელში ავტორიზებული სესია.

## ქცევის ცვლილება — v3.8.2

`/api/mcp/*` (დისტანციური MCP სერვერი) ნაგულისხმევად კვლავ LOCAL_ONLY-ია, თუმცა ახლა იღებს არაუკუმარყუჟის მოთხოვნებს, როდესაც `Authorization: Bearer <api-key>` სათაური შეიცავს `manage` მოქმედების არეს. ეს გამონაკლისი თითოეული ბილიკისთვის ცალსახად კონტროლდება `src/server/authz/routeGuard.ts`-ში არსებული `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`-ის მეშვეობით; მონათესავე LOCAL_ONLY პრეფიქსის, `/api/cli-tools/runtime/*`-ის, გვერდის ავლა განზრახ შეუძლებელია, რადგან მას ნებისმიერი ქვეპროცესის გაშვება შეუძლია. არაუკუმარყუჟიდან `/api/mcp/*`-ზე გაგზავნილი ანონიმური მოთხოვნები კვლავ აბრუნებს `403 LOCAL_ONLY`-ს — ნებისმიერი ახალი LOCAL_ONLY ბილიკისთვის ნაგულისხმევი რეჟიმი კვლავაც მხოლოდ უკუმარყუჟზე მკაცრი შეზღუდვაა. იხილეთ [მარშრუტის დაცვის დონეები](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## ტესტირება

- მოდულური ტესტები: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- საჯარო დასაშვები სია: `tests/unit/public-api-routes.test.ts`.
- მიზნობრივი გაშვება: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## გამართვა

მილსადენი ყოველთვის აწერს პასუხებს:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

ავთენტიფიცირებული მოთხოვნებისთვის, ზედა დინების (დამმუშავებლის მხრიდან) მოთხოვნის სათაურები ასევე მოიცავს:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

გამოიყენეთ `assertAuth(req, expectedClass)` დამმუშავებლების შიგნით — ის აგდებს `AuthzAssertionError` კოდით `AUTHZ_NOT_INITIALIZED` თუ შუალედური პროგრამა გვერდის ავლით მოხდა (გამოადგება ტესტებში კონფიგურაციის რეგრესიების დასაჭერად).

## იხილეთ აგრეთვე

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ავთენტიფიკაციის მარკერი თითოეული ენდპოინტისთვის
- [COMPLIANCE.md](../security/COMPLIANCE.md) — აუდიტის ჟურნალი ავთენტიფიკაციის მოვლენებისთვის
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — სამი სკოპის სახელთა სივრცე და MCP ინსტრუმენტების სკოპის კატალოგი
- წყარო: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

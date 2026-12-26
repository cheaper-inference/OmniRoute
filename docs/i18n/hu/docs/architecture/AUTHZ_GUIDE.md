# Authorization Guide (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Az igazság forrása:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute van egy útvonal-tudatos engedélyezési folyamata, amely minden API kérést átkap. Az osztályozás az** determinisztikus** és** hibazárás** — minden, amit nem lehet besorolni `MANAGEMENT` -ként végződik, és munkamenetet vagy kezelési szintű tokent igényel. Ez az oldal ismerteti a modellt az útvonalakat fenntartó vagy új végpontokat tervező mérnökök számára.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Forrás: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Két hitelesítési mód

### 1. API kulcs (hordozó)

A OpenAI/Anthropic/Gemini-compatible APIs klienshez és néhány kezelési útvonalhoz használatos, amikor a kulcs `manage` hatókörrel rendelkezik.

```
Authorization: Bearer <api-key>
```

`isValidApiKey()` / `extractApiKey()` ellenőrzi `src/sse/services/auth.ts` -ben, és újraexportálta `src/shared/utils/apiAuth.ts` keresztül. Az érvényesítő a `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars-t is elfogadja állandó áthárító kulcsként ( #1350 probléma).

### 2. Irányítópult-munkamenet (auth_token cookie)

Irányítópult-oldalakhoz és adminisztrátori műveletekhez.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

A cookie csak akkor munkamenet, amikor a JWT ellenőrzi** és** `authenticated: true` t hordoz (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). A cookie minden fogyasztója (műszerfali útvonal őr (`isDashboardSessionAuthenticated()`), authz pipeline frissítés, WebSocket kézfogás, élő szerver, `/api/settings/require-login`, `/api/auth/status`) átmegy ezen a segítőn. Más, `JWT_SECRET` -vel aláírt JWTs létezik — a Cursor CLI passthrough ment `iss "omniroute" / aud "cursor-cli"` tokeneket — kulcstartóknak, és soha nem munkamenetek (#13298).

`isDashboardSessionAuthenticated()` ellenőrizte a `src/shared/utils/apiAuth.ts`. A folyamat automatikusan frissíti a JWT ha kevesebb, mint 7 nap van hátra a 30 napos élettartamból.

A munkamenet a 30 nap letelte előtt is véget érhet, mert minden minter átmegy `mintDashboardSessionToken` (egy kiadási idő `iat` és egy azonosító `jti`), és a hitelesítő két beállítást ellenőrz: `sessionsValidAfter`, amelyet jelszómódosítással állítanak be, így minden, mielőtt leállna az ellenőrzés (a jelszót megváltoztató böngésző friss cookie-t kap), és `revokedDashboardSessions` munkamenet, amelyhez hozzáadódik a `POST /api/auth/logout` `jti`. A régebbi kiadás által készített munkamenetek semmilyen követelést nem tartalmaznak, és az első jelszómódosításig érvényesek. Ha a beállítások nem olvashatók, a munkamenet nem megbízható.

Egyes kezelési útvonalak elfogadják** bármelyik** mód: cookie OR `Bearer <key>` ha a API kulcs `manage` (vagy `admin`) hatókörrel rendelkezik. Ez teszi lehetővé a 3.8-as verzióban hozzáadott " API hívásokkal konfigurálható" munkafolyamatot.

#### Opcionális OIDC bejelentkezési kapu (#6973)

Az irányítópult adminisztrátori bejelentkezése is támogatja a** feliratkozás** OIDC (OpenID Connect) folyamat az alapértelmezett jelszó bejelentkezés mellett. — jelszó bejelentkezés soha nem törlődik, csak kiegészítve:

- Letiltva, hacsak nem `settings.oidcEnabled === true`** és** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` mindegyik konfigurálva van (Beállítások → Auth). `GET /api/auth/oidc/login` egyébként `400` ad vissza.
- `GET /api/auth/oidc/login` felfedezi a `authorization_endpoint` a kibocsátó `/.well-known/openid-configuration` (visszaesik `<issuer>/authorize` re), felépíti a URI átirányítást a bejövő kérésből (`x-forwarded-proto` -aware), és egy `httpOnly` `oidc_state` cookie-ban tárolt véletlenszerű `state` vel átirányítja a IdP.
- `GET /api/auth/oidc/callback` ellenőrzi `state`, kicseréli az engedélyezési kódot, és ellenőrzi a ID token aláírását a kibocsátó JWKS jén (`jose`'s `createRemoteJWKSet`, cache per JWKS URI) `issuer`/`audience` ellenőrzésekkel. Az irányítópulthoz való belépéshez egy üres `oidcAllowedSubjects` lista, egy `oidcAdmissionClaim` szabályzat vagy mindkettő szükséges. A tárgylista csak akkor felel meg `sub` vagy `email`, ha `email_verified === true`. Az opcionális jogcímházirend pontokkal elválasztott ID-token követelési útvonalat (például `realm_access.roles`) és elfogadott értékek tömbjét vesz fel; a megoldott követelésnek legalább egy elfogadott értéket tartalmazó karakterláncok tömbjének kell lennie. Ha mindkét házirend be van állítva, mindkettőnek át kell mennie. Missing/malformed követelések sikertelen lezárása, és bármelyik házirend nélkül a visszahívás megtagadja a bejelentkezést (`not_configured`). A meglévő csak alanyi konfigurációk változatlanok maradnak.
- A Keycloak általában a tartományi szerepeket hozzáférési jogkivonatokká képezi le, nem feltétlenül ID tokenekre. A `admin` tartományi szerepkör megköveteléséhez állítson be egy protokollleképezőt ehhez az ügyfélhez, amely tartalmazza `realm_access.roles`**ID token** , majd állítsa `oidcAdmissionClaim` `{ "path": "realm_access.roles", "values": ["admin"] }` értékre. Ellenőrizze az ügyfél tényleges ID-token igényét, mielőtt engedélyezi a csak szerepköri hozzáférést; az alkalmazás nem olvassa be a hozzáférési jogkivonat szerepköreit. Az IdP-oldali jogkivonat elutasítása kiegészítheti, de nem helyettesíti ezt az alkalmazásoldali ellenőrzést.
- Siker esetén ugyanazt a 30 napos `auth_token` JWT rögzíti a jelszóbejelentkezési problémákat (`src/app/api/auth/login/route.ts`), valamint egy `oidc: true` igényt, amely jelzi a munkamenet megnyitásának módját. Az irányítópult-munkamenet többi része (automatikus frissítés, cookie-jelzők) változatlan. — OIDC csak a süti létrehozásának módját helyettesíti, azt nem, hogy mit engedélyez. Alapértelmezés szerint IdP roles/groups módosításai nem érvénytelenítik a meglévő OmniRoute szekciókat; A kijelentkezés, a jelszó elforgatása vagy a munkamenet lejárata továbbra is meghatározza élettartamukat. Ennek megváltoztatásához tekintse meg [OIDC munkamenet újraérvényesítését](#oidc-session-revalidation).
- Minden `oidc*` beállítás (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`) -ban van: `PATCH /api/settings` `400 PASSWORD_REQUIRED` val válaszol (hacsak a test nem `401 PASSWORD_MISMATCH` `currentPassword` küld). `oidcDisablePasswordLogin` megtagadja a _login_ (`POST /api/auth/login`) jelszót, de megtartja a tárolt jelszó hash-t, és az újraauth továbbra is ellenőrzi `currentPassword`.
- `corsOrigins` és `bruteForceProtection` is `SECURITY_IMPACTING_SETTINGS_KEYS` ben van: a lazítás vagy gyengíti a bejelentkezési védelmet, így ugyanazt a `currentPassword` re-auth-ot veszik (a Security fül kéri), és a JSON import eldobja őket.
- Minden biztonsági házirend-kulcs — a `SECURITY_IMPACTING_SETTINGS_KEYS` bejegyzések, minden `oidc*` kulcs és a műszerfali munkamenet állapota —** csak kezelő számára** `PATCH /api/settings` n: egy kezelhető hatókörű API kulcs vagy egy `oma_` hozzáférési jogkivonat visszautasításra kerül `403` val még akkor is, ha a megfelelő `currentPassword` küldi, és az elutasítás `settings.update_failed` -ként kerül auditálásra `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` a `src/lib/api/operatorCredential.ts`-ben). A szokásos beállítások (téma, megjelenítési beállítások) írhatók maradnak egy `manage` kulcshoz vagy egy `admin` hozzáférési tokenhez. Magának `/api/settings` (és `/api/settings/require-login`-nek) is szüksége van a `admin` hozzáférési token hatókörére (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, pontos elérési út); `GET` `read` marad, és a többi `/api/settings/*` alútvonal (proxyk, kombinált alapértelmezések, modellálnevek, tömörítés, tisztítás…) megtartja a metódusból kikövetkeztetett `write` hatókört.
- `POST /api/settings/import-json` kihagyja ezt az újrahitelesítést, így `IMPORT_STRIPPED_SETTINGS_KEYS` ben (ugyanabban a fájlban) minden kulcsot eldob, mielőtt írna: a jelszót és `currentPassword`, minden `SECURITY_IMPACTING_SETTINGS_KEYS` bejegyzést és a műszerfali munkamenet állapotát (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Egy régebbi biztonsági másolat importálása ezért nem tudja újraéleszteni azt a munkamenetet, amelynél a jelszómódosítás vagy a kijelentkezés már véget ért.

#### OIDC munkamenet újraérvényesítés

`oidcSessionRevalidationMinutes` (alapértelmezett `0` = off, legfeljebb `1440`) arra készteti OmniRoute hogy újra megkérdezze az identitásszolgáltatót, hogy folytatódhat-e a OIDC irányítópult munkamenet. `15` ésszerű kezdet. Állítsa be a `PATCH /api/settings`. `STORAGE_ENCRYPTION_KEY` kell hozzá; egy nélkül a kérés meghiúsul `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` segítségével. A jelszó- és jelkulcs-munkameneteket, valamint OIDC tokeneket `/v1/*` nem érinti.

**Hogyan működik.** Bejelentkezéskor a frissítési jogkivonatot a kiszolgáló tárolja, titkosítva az adott munkamenet rekordjában. Soha nem kerül bele cookie-ba, naplóba vagy API válaszba. Az intervallum letelte után az irányítópultot használó személy következő kérése normál `grant_type=refresh_token` hívást (`src/lib/auth/oidcSessionRevalidation.ts`) indít el. A párhuzamos kérések egy híváson osztoznak, és egy elforgatott frissítési jogkivonat mentésre kerül a munkamenet folytatása előtt.

| Szolgáltató válasza                                                                                    | Eredmény                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Siker, ID tokennel ugyanarra a `iss` és `sub`, amely megfelel a felvételi szabályoknak                 | Az ülés folytatódik                                                                                                                                                                             |
| Siker ID token nélkül                                                                                  | A munkamenet folytatódik, ha az aktuális engedélyezési lista továbbra is egyezik a bejelentkezéskor mentett tárgy vagy ellenőrzött e-mail címmel;** a szerepek nem kerülnek újra ellenőrzésre** |
| Érvénytelen ID token, másik felhasználó, vagy olyan felhasználó, aki már nem felel meg a beléptetésnek | Az ülés véget ér                                                                                                                                                                                |
| `invalid_grant`                                                                                        | Az ülés véget ér                                                                                                                                                                                |
| Időtúllépés, hálózati hiba, 5xx vagy más hiba, például `invalid_client` (rossz ügyféltitok)            | Minden percben újra próbálkozott; az ülés további 10 perc múlva véget ér                                                                                                                        |

A befejezett munkamenet mindenütt elutasításra kerül, ahol a cookie-t elfogadják, és `auth.oidc.session_ended` auditálják a `reason` és `sessionFingerprint` paraméterekkel.

**Visszavonás késése.** A szolgáltatónál eltávolított felhasználó a következő ellenőrzésig használhatja az irányítópultot, tehát az adott időtartamig. Ha a szolgáltató nem érhető el, vagy a lap csak lekérdezést végez, a határ az intervallum plusz 10 perc. A normál munkamenet élettartama továbbra is érvényes: ez a mód csak egy munkamenetet fejezhet be korábban.

**Korlátok és mellékhatások:**

- **Frissítési token szükséges.** Ha a szolgáltató egyiket sem ad vissza, a bejelentkezés meghiúsul `oidc_error=no_refresh_token` val, ahelyett, hogy egy nem ellenőrizhető munkamenetet nyitna meg. Néhány szolgáltatónak szüksége van `offline_access` a `oidcScopes`. Egy ilyen token túlélheti a szolgáltató saját SSO munkamenetét, így előfordulhat, hogy az ott történő kijelentkezés nem fejezi be a OmniRoute munkamenetet. Állítsa be `oidcSessionRevalidationMinutes` rövidebbre, mint a szolgáltató frissítési jogkivonatának élettartama; egyébként minden ellenőrzés találkozik egy lejárt tokennel, és befejezi a munkamenetet.
- **A szerepekhez frissített ID tokenre van szükség.** OpenID Connect lehetővé teszi, hogy a szolgáltató kihagyja. Ezután a rendszer továbbra is ellenőrzi az engedély végét, és az aktuális subject/verified-email engedélyezési listát alkalmazza a tárgyra és a bejelentkezéskor mentett ellenőrzött e-mailekre, de az eltávolított szerepkört nem veszi észre. A frissített ID token, amelyből hiányzik az igény vagy az ellenőrzött e-mail, amelyet a belépési szabály olvas, nem felel meg, és a munkamenet véget ér.
- **Tétlen lapok.** A frissítés tevékenységnek számíthat a szolgáltatónál. Csak egy oldal megnyitása vagy egy kérés a mutató vagy a billentyűzet bevitelétől számított egy percen belül aktivál egy oldalt. A műszerfal a rövid élettartamú `omniroute_active` cookie-val jelzi a bemenetet, ami semmit sem ad. A nyitva hagyott lap továbbra is lekérdez, de a plusz 10 perc elteltével elutasítja. Amikor a személy visszatér, akkor az ellenőrzés megtörténik, és a munkamenet folytatódik, ha sikeres. Sikertelen ellenőrzés után ez a határidő végleges.
- **Az üzemmód bekapcsolása** leállítja a meglévő OIDC munkameneteket, mert nincs tárolt frissítési token. A funkció nélküli kiadással megnyitott munkameneteken nincs `oidc` jelzés, és nem különböztethetők meg a jelszavas munkamenetektől: kijelentkezésig, jelszómódosításig vagy lejáratig tartanak. Amíg az egyik használatban van, a csúszó munkamenet-megújítás előremozdítja a lejáratát, hacsak `DASHBOARD_SESSION_MAX_AGE_HOURS` nem állít be rövidebb abszolút határt. Változtassa meg a felügyeleti jelszót, hogy azokat azonnal leállítsa. A mód bekapcsolása megtagadva, ha a jelszavas bejelentkezés le van tiltva, mert a meglévő OIDC munkamenetek véget érnek, és a következő bejelentkezés attól függ, hogy a szolgáltató visszaküldi-e a frissítési jogkivonatot.
- **Az üzemmód kikapcsolása** törli az összes tárolt frissítési tokent. A kijelentkezés, a jelszó megváltoztatása és a munkamenet vége ezeket is törli. A lejárt rekord eltávolításra kerül a következő munkamenet írásánál vagy ütemezett tisztításánál (6 óránként), attól függően, hogy melyik következik be előbb.
- **`oidcIssuer` vagy `oidcClientId` megváltoztatása** a következő ellenőrzéskor befejezi az érintett munkameneteket. A tokent soha nem küldi el az új szolgáltatónak.
- **A felügyeleti jelszó megváltoztatása** egy OIDC munkamenetből ezt a böngészőt is kijelenti. Újra be kell jelentkeznie a szolgáltatón keresztül.
- **A kijelentkezés helyi.** Törli a tárolt tokent, de nem vonja vissza a szolgáltatónál.
- **Biztonsági mentések.** A teljes adatbázis-mentés más tárolt hitelesítő adatokhoz hasonlóan tartalmazza a titkosított tokeneket. Az export JSON része nem.

#### Opcionális TOTP kétfaktoros bejelentkezés (#16619)

Beiratkozott a Beállítások → Security-ből; kikapcsolva, amíg a kezelő be nem kapcsolja (`src/server/auth/dashboardMfa.ts`).

- **Mit takar:** jelszó bejelentkezés (`POST /api/auth/login`, amelyhez ezután `POST /api/auth/mfa/verify` kell ) és `omniroute connect` (`POST /api/cli/connect`, amely megtagadja a csak jelszó cseréjét, és a kódot `totp`-nek veszi).
- **Amire nem terjed ki:** OIDC / SSO bejelentkezés (`/api/auth/oidc/callback`) nem kéri a OmniRoute TOTP. Az identitásszolgáltató saját második tényezőjére támaszkodik, ezért kényszerítse ki MFA a IdP -ben, ha OIDC engedélyezve van.
- **Helyreállítás** (elveszett eszköz, nem maradt helyreállító kód, vagy olyan tényező, amely már nem ellenőrizhető, például `STORAGE_ENCRYPTION_KEY` megváltoztatása után):
  1. Indítsa újra a szervert `OMNIROUTE_DISABLE_MFA=true` segítségével.
  2. Magán a gazdagépen (loopback peer és loopback `Host`, például `http://localhost:20128`) jelentkezzen be a jelszóval. A második tényezőt csak az adott eredetnél hagyjuk ki; minden más eredetnek továbbra is szüksége van a kódra.
  3. A Beállítások → Security → Disable részben adja meg a jelszót, és hagyja üresen a kódot. `POST /api/auth/mfa/disable` csak akkor fogad el `code` nélküli törzset, ha a változó be van állítva, és a kérés a gazdagéptől érkezik; továbbra is megköveteli az irányítópult-munkamenetet és az aktuális jelszót, és `auth.mfa.disabled` ként auditálja `secondFactor: "recovery_switch"` vel.
  4. Szüntesse meg `OMNIROUTE_DISABLE_MFA` beállítását, indítsa újra, és szükség esetén regisztráljon újra.

## Útvonal osztályok

`src/server/authz/types.ts` három osztályt határoz meg; minden olyan útvonal, amelyet nem lehet determinisztikusan besorolni, `MANAGEMENT` re esik vissza.

| Osztály      | Leírás                                                                                                                                                      | Hitelesítés szükséges                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `PUBLIC`     | Kifejezetten biztonságos útvonalak — bejelentkezés, kijelentkezés, állapot, állapot, onboarding bootstrap.                                                  | Egyik sem                                                                         |
| `CLIENT_API` | Modellkiszolgáló végpontok — `/api/v1/*`, `/api/v1beta/*`, valamint `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*` álnevek. | Adathordozó kulcs, ha az effektív `REQUIRE_API_KEY` funkciójelző engedélyezve van |
| `MANAGEMENT` | Irányítópult-oldalak, beállítások, szolgáltatók, kulcsok, adminisztrátori és diagnosztikai végpontok.                                                       | Műszerfali munkamenet OR Bearer `manage` hatókörrel                               |

Néhány `MANAGEMENT` akció van** csak kezelő számára** : egy `manage` kulcs nem elég. Tárolt hitelesítő adatok exportálása (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), biztonsági mentés visszaállítása az élő adatokon keresztül (`POST /api/db-backups/import` beleértve `dryRun=true`, `POST /api/db-backups` visszaállítást id alapján , `POST /api/settings/import-json`), a visszaállítási pontok megsemmisítése (`DELETE /api/db-backups` tisztítás és `PATCH /api/db-backups`, mert az általa megkövetelt megőrzés minden da automatikus biztonsági mentés után meghajtja az da automatikus prsh lapot) CLI tárgy, vagy a bejelentkezés letiltva. A szinkronizálási token (`POST /api/sync/tokens`) kiadásához és a `admin` CLI hozzáférési jogkivonat (`POST /api/cli/tokens`) elkészítéséhez minden bejelentkezési módban szükség van egy műszerfali munkamenetre vagy a helyi CLI alanyra. A tetszőleges hatókörű API kulcsok és `oma_` hozzáférési jogkivonatok nem operátori hitelesítési adatok: `403` kapnak, amikor szükség van rá. A csekk `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`) él. A bejelentkezési beállítások módosítása is csak a kezelő által történik: `POST /api/settings/require-login` (a felügyeleti jelszó beállítása / `requireLogin` váltás) csak azokat a hitelesítő adatokat fogadja el, ha már létezik jelszó — az első futtatási rendszerindítási ablak (még nincs jelszó) változatlan — és a műszerfali munkamenetnek el kell küldenie a `currentPassword` a jelszó cseréjéhez (`403`, audited hiányzik, mint `settings.update_failed`). A helyi CLI és a letiltott bejelentkezési példány megtartja a helyreállítási útvonalat, és e nélkül is beállíthat jelszót, mivel mindkettő az adatkönyvtárat birtokló gazdagéphez van kötve.

## Csővezeték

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

A megbízható belső fejlécek ( `src/server/authz/headers.ts` vannak meghatározva).** megfosztva a bejövő kérésektől** a besorolás előtt — kliensek nem tölthetik ki előre `x-omniroute-auth-*`, hogy alanynak adjanak ki magukat.

### Politikai szerződések

Minden útvonalosztálynak van egy szabályzata `src/server/authz/policies/` ban:

- **`publicPolicy`** (`policies/public.ts`) — mindig `allow({ kind: "anonymous", id: "anonymous" })` értéket adja vissza.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — kivonja a hordozót, `validateApiKey()` keresztül érvényesíti. Csak akkor válik névtelenné, ha a hatékony `REQUIRE_API_KEY` funkciójelző le van tiltva. A tényleges jelzőt `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) segítségével oldja fel, így az irányítópult szolgáltatásjelzői és a környezeti változók következetesen szabályozzák `/api/v1/*`, `/api/v1beta/*` és az álneveket; A megoldó hibáinak sikertelensége lezárva. Lehetővé teszi az irányítópult-munkamenet kéréseket az ügyfél API útvonalain (beleértve `/api/v1/models`, amelyet az irányítópult-modell-katalógus használ). Ha az Entra ID SSO engedélyezve van, akkor egy olyan hordozót, amely szerkezetileg egy Entra token (három base64url szegmens, `RS*` alg, `kid`), a SSO ág kezeli** előtt** `validateApiKey()` és annak ítélete végleges — soha nem esik át az API-kulcs elérési útjára vagy az anonim ágra való degradálásra, így az identitásszolgáltató kimaradása nem válhat nyílt hozzáféréssé. A statikus API billentyűket ez nem érinti. Lásd: [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — elfogadja a műszerfali munkamenetet, a belső modell-szinkronizálási kéréseket ( `/api/providers/[name]/(sync-models|models)`-vel egyeztetve), vagy teljesen kihagyja, ha `isAuthRequired()` hamis értéket ad vissza. 403 (`AUTH_001`) értéket ad vissza, ha a hordozó token jelen van, de érvénytelen, egyébként 401-et. A — lásd [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) előtt érvényesíti az útvonalőrségi szinteket is (LOCAL_ONLY / ALWAYS_PROTECTED). `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (ma: `/api/mcp/`) LOCAL_ONLY elérési utak nem visszahurkolással érhetők el, ha a hordozókulcs a `manage`/`admin` hatókört vagy a szűk `mcp:connect` hatókört (`hasMcpConnectOrManageScope`) hordozza, vagy hitelesített műszerfali munkamenettel; az összes többi LOCAL_ONLY útvonal szigorú visszacsatolású marad a hatókörtől függetlenül.

A sikeres szabályzat `AuthSubject` `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` vel adja vissza. A downstream kezelők `assertAuth(request, "CLIENT_API")` n keresztül olvashatják `src/server/authz/assertAuth.ts` -ben, ahelyett, hogy újra futtatnák az auth logikát.

## Nyilvános útvonalak listája

`src/shared/constants/publicApiRoutes.ts` az explicit engedélyezési lista:

A lista fel van osztva** alak** , és a felosztás teherhordó (GHSA-74g9-q8f6-793h): az előtag illeszkedik `startsWith()`-be, így minden szomszédos útvonalat is illeszt, amely megosztja a vezető karaktereit. `/api/usage/om-usage` előtagként `/api/usage/om-usage<anything>` PUBLIC jelölésű, és a Next feloldja, hogy `/api/usage/[connectionId]` — egy saját hitelesítés nélküli kezelőt.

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

A csak olvasható útvonalak nyilvánosak** csak** biztonságos módszerekért. Megjegyzés: `classifyRoute()` kizárja `/api/v1/*` és `/api/v1beta/*` a PUBLIC áteső — ből, ezek mindig `CLIENT_API`, így a Kulcshordozó-szabályzat továbbra is érvényes.

## Új útvonal hozzáadása

### 1. minta — Nyilvános kliens-API-végpont (Bearer-hitelesítés)

Az `/api/v1/` és `/api/v1beta/` alatti útvonalak automatikusan `CLIENT_API` besorolást kapnak. A middleware kikényszeríti a Bearer-ellenőrzést; az útvonalkezelőknek nem kell azt megismételniük, de szükség esetén kiolvashatják az alanyt.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... a kezelő logikája
}
```

### 2. minta — Felügyeleti végpont (munkamenet vagy Bearer + manage)

Használd a `requireManagementAuth()` függvényt a `src/lib/api/requireManagementAuth.ts` fájlból:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... a kezelő logikája
}
```

Siker esetén a `requireManagementAuth()` visszatérési értéke `null`, egyébként pedig egy JSON-hibát tartalmazó `Response`:

- 401 `AUTH_001` „Hitelesítés szükséges” — egyáltalán nincsenek hitelesítő adatok
- 403 — érvénytelen Bearer, **vagy** van Bearer, de a kulcs nem rendelkezik `manage` / `admin` hatókörrel

A `hasManageScope(scopes)` igaz értéket ad vissza a `"manage"` vagy `"admin"` esetén.

### 3. minta — Hozzáadás a nyilvános engedélyezési listához

A halmazt az alak, ne pedig a kényelmi szempontok alapján válaszd ki. Egyetlen útvonal a `PUBLIC_API_ROUTES_EXACT` halmazba kerüljön (GET-only útvonal esetén pedig a `PUBLIC_READONLY_CORS_API_ROUTES` listába); csak valódi részfa kerülhet a `PUBLIC_API_ROUTE_PREFIXES` listába, és **`/` karakterrel kell végződnie**. Ha egyetlen útvonalat teszel az előtaglistába, azzal minden olyan szomszédos útvonalat is nyilvánossá teszel, amelynek azonosak a kezdő karakterei — beleértve a később hozzáadott, dinamikus szegmenst tartalmazó testvérútvonalakat is (GHSA-74g9-q8f6-793h). Frissítsd az egységteszteket a `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` és `tests/unit/authz/classify.test.ts` fájlokban.

## Hatókör

Három névtér. Minden ellenőrző csak a saját karakterláncait olvassa be. Az egymás mellett található [három hatókör névtér](../frameworks/MCP-SERVER.md#three-scope-namespaces), beleértve azt is, hogy `manage` miért nem működik `scopeMatches` ben `read:compression` esetén, és miért nem `read` hozzáférési jogkivonat `PATCH /api/keys/{id}`.

A API billentyűk `scopes` tömböt hordoznak ( JSON `api_keys.scopes` tárolva, lásd `src/lib/db/apiKeys.ts`).

### Menedzsment hatókör

- `manage` / `admin` — `hasManageScope`. Adathordozó hozzáférés a menedzsment API útvonalakhoz.
- `mcp:connect`, `self:usage`, `self:account-quota` és `policy:bypass-provider-quota` additív pontos egyezésű hatókör. Kint ülnek `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` csak a `/api/mcp/` nem loopback kivágást nyitja meg.

### MCP szerszámtávcsövek

Katalógus- és illesztési szabályok (azonos karakterlánc, vagy engedélyezett hatókör, amely `*` ra végződik): [MCP eszköz hatókörei](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` `src/shared/constants/mcpScopes.ts` -ben az eredeti beírt részhalmaz, nem a teljes katalógus. A kényszerítés `open-sse/mcp-server/scopeEnforcement.ts` ben fut, miután `resolveCallerScopeContext()` feloldja a hatóköröket MCP auth info-ból, a metaadatok kéréséből vagy `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` globálisan bekapcsolja (alapértelmezett `false`), de mindig érvényesül az olyan HTTP/SSE hívónál, akinek API kulcsából hiányzik `manage`/`admin` (lásd `shouldForceScopeEnforcement()` `open-sse/mcp-server/scopeEnforcement.ts`-ben), függetlenül a zászlótól.

### Hozzáférési token hatókörei

`read` / `write` / `admin` a `oma_live_…` tokeneken, `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`) szerint rangsorolva. Ez a rang csak a hozzáférési token hitelesítő adataira vonatkozik. Lásd: [Kezelői hitelesítés](../guides/MANAGEMENT-AUTH.md).

## Auth Required kapcsoló

`isAuthRequired()` `src/shared/utils/apiAuth.ts` ben dönti el, hogy** bármilyen** a hitelesítés érvényesítve egy kérésre:

- `settings.requireLogin === false` → hitelesítés globálisan le van tiltva, kivéve a mindig védett réteget (lásd: [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) és az általa elfogadott hitelesítő adatokat kiosztó hívásokat, amelyekhez ugyanaz a hitelesítő adat szükséges, mint a bejelentkezéskor: szinkronizálási tokenek kiadása, CLI hozzáférési jogkivonatok verése bármilyen hatókörben, és API `admin` megadása a `manage` hatókörhöz. kulcsot, vagy egy ilyen kulcsot újra generál vagy felfed (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). A csak következtetésre szolgáló kulcsok nyitva maradnak. A védett funkciójelzők (`REQUIRE_API_KEY`, a többi biztonsági jelző és a SSRF / TLS / MCP-scope / sandbox jelzők [a Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) részben felsorolt jelzők) írásához és a PII maszkolási beállítások (`PUT /api/settings/pii`) mentéséhez szintén szükség van hitelesítő adatokra.
- Nincs beállítva jelszó** és** no `INITIAL_PASSWORD` env var → bootstrap mód lehetővé teszi a bekapcsolási varázslót és a visszahurkolási kérelmeket, de a nyílt hálózati kérésekhez továbbra is hitelesítő adatokra van szükség. Kivétel: a védett funkciójelző jelzőjének írásához és a PII maszkolási beállítások (`PUT /api/settings/pii`) mentéséhez még visszacsatolásból is kell egy hitelesítő adat, így a visszacsatolás önmagában nem elegendő.
- Bármilyen DB hiba → sikertelen lezárása (alapértelmezés szerint biztonságos).

Az ügyfél API kulcsának végrehajtása `isRequireApiKeyEnabled()` használja `src/shared/utils/featureFlags.ts` ben, nem pedig a közvetlen `process.env.REQUIRE_API_KEY` olvasást. Ez fontos a telepített példányok esetében: `REQUIRE_API_KEY` átváltása az irányítópulton → Feature Flags tárolja a DB felülírást, és azonnal hatással van `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` és más ügyfél-API hitelesítési ellenőrzésekre, amelyek megosztják ezt a segítőt. Ha a szolgáltatásjelző tárolója nem olvasható, akkor a kliens API hitelesítése meghiúsul, és kulcsra van szükség.

## Inkompatibilis változás — v3.8.0

A `/api/v1/agents/tasks/*` és `/api/resilience/model-cooldowns` végpontokhoz **mostantól felügyeleti hitelesítés szükséges** (`588a0333` commit). Azok a kliensek, amelyek korábban normál, `manage` hatókör nélküli API-kulcsot küldtek, `403` választ kapnak. Migráció: vagy rendelje hozzá a kulcshoz a `manage` hatókört az API-kulcsok vezérlőpultján, vagy használjon bejelentkezett vezérlőpulti munkamenetet.

## Viselkedésbeli változás — v3.8.2

Az `/api/mcp/*` (a távoli MCP-kiszolgáló) alapértelmezés szerint továbbra is LOCAL_ONLY, de mostantól elfogadja a nem loopback címről érkező kéréseket, ha az `Authorization: Bearer <api-key>` fejléc tartalmazza a `manage` hatókört. A kivétel útvonalanként kifejezetten az `src/server/authz/routeGuard.ts` fájlban található `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` használatával van szabályozva; a kapcsolódó LOCAL_ONLY `/api/cli-tools/runtime/*` előtag szándékosan nem kerülhető meg, mert tetszőleges alfolyamatokat indíthat el. Az `/api/mcp/*` útvonalra nem loopback címről érkező névtelen kérések továbbra is `403 LOCAL_ONLY` választ kapnak — minden új LOCAL_ONLY útvonal alapértelmezése továbbra is szigorúan loopback. Lásd: [Útvonalvédelmi szintek](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Tesztelés

- Egységtesztek: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Nyilvános engedélyezési lista: `tests/unit/public-api-routes.test.ts`.
- Célzott futtatás: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Hibaelhárítás

A folyamat mindig ellátja a válaszokat a következőkkel:

```
x-request-id:               <korrelációs azonosító, amely visszaköszön a hibatörzsekben>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

A hitelesített kérések esetében a felfelé irányuló (kezelőoldali) kérésfejlécek szintén tartalmazzák a következőket:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (nem kötelező)
x-omniroute-auth-scopes:    vesszővel elválasztott lista
```

Használd az `assertAuth(req, expectedClass)` függvényt a kezelőkben — ez `AuthzAssertionError` hibát dob `AUTHZ_NOT_INITIALIZED` kóddal, ha a middleware megkerülésre került (ez hasznos a konfigurációs regressziók tesztelés közbeni felismeréséhez).

## Lásd még

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — hitelesítési jelölő végpontonként
- [COMPLIANCE.md](../security/COMPLIANCE.md) — naplózási napló hitelesítési eseményekhez
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — három hatókör-névtér és MCP eszköz-hatókör katalógus
- Forrás: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

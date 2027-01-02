# Authorization Guide (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Tõe allikas:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute'il on marsruuditeadlik autoriseerimistorustik, mis kontrollib iga API-päringut. Klassifitseerimine on **deterministlik** ja **tõrke korral ligipääsu keelav** — kõik, mida ei saa klassifitseerida, liigitatakse kui `MANAGEMENT` ning nõuab sessiooni või haldustaseme tunnust. See leht selgitab mudelit marsruutide hooldajatele või uute lõpp-punktide kavandajatele.

![AuthZ torustik (3 marsruudiklassi + poliitika hindamine)](../diagrams/exported/authz-pipeline.svg)

> Allikas: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Kaks autentimisrežiimi

### 1. API võti (kandja)

Kasutatakse OpenAI/Anthropic/Gemini-compatible kliendi APIs ja mõne haldusmarsruudi jaoks, kui võtmel on `manage` ulatus.

```
Authorization: Bearer <api-key>
```

Kinnitatud `isValidApiKey()` / `extractApiKey()` poolt `src/sse/services/auth.ts` ja uuesti eksporditud `src/shared/utils/apiAuth.ts` kaudu. Validaator aktsepteerib püsivate läbipääsuvõtmetena ka `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env varie (probleem #1350).

### 2. Armatuurlaua seanss (auth_token küpsis)

Armatuurlaua lehtede ja administraatoritoimingute jaoks.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Küpsis on seanss ainult siis, kui JWT kinnitab** ja** kannab `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Iga küpsise tarbija (armatuurlaua marsruudi valvur (`isDashboardSessionAuthenticated()`), autentimiskonveieri värskendamine, WebSocket käepigistus, reaalajas server, `/api/settings/require-login`, `/api/auth/status`) läbib selle abistaja. Muud `JWT_SECRET` ga allkirjastatud JWTs d on olemas — Cursor CLI läbipääs rahastab `iss "omniroute" / aud "cursor-cli"` märke võtmehoidjatele — ja need ei ole kunagi seansid (#13298).

Kinnitanud `isDashboardSessionAuthenticated()` `src/shared/utils/apiAuth.ts`. Torujuhe värskendab JWT automaatselt, kui selle 30-päevasest elueast on jäänud vähem kui 7 päeva.

Seanss võib lõppeda ka enne selle 30 päeva möödumist, sest iga rahapaja läbib `mintDashboardSessionToken` (väljastusaeg `iat` ja ID `jti`) ja kontrollija kontrollib kahte seadet: `sessionsValidAfter`, mis on määratud paroolivahetusega, nii et iga seanss, mis väljastatakse enne kontrollimise lõpetamist (parooli muutnud brauser saab uue küpsise) ja `revokedDashboardSessions`-g-out seanss, millele lisatakse `POST /api/auth/logout` `jti`. Vanema versiooniga vermitud seanssidele ei esitata ühtegi nõuet ja need kehtivad kuni esimese parooli muutmiseni. Kui sätteid ei saa lugeda, ei ole seanss usaldusväärne.

Mõned juhtimismarsruudid aktsepteerivad** kas** režiim: küpsis OR `Bearer <key>` kui API-klahvil on `manage` (või `admin`) ulatus. See võimaldab versioonis 3.8 lisatud töövoogu "konfigureeritav API kõnede kaudu".

#### Valikuline OIDC sisselogimisvärav (#6973)

Armatuurlaua administraatori sisselogimine toetab ka** opt-in** OIDC (OpenID Connect) voogu koos vaikeparooliga sisselogimisega — parooli sisselogimist ei eemaldata kunagi, vaid täiendatakse:

- Keelatud, välja arvatud juhul, kui `settings.oidcEnabled === true`** ja** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` on kõik konfigureeritud (Seaded → Auth). `GET /api/auth/oidc/login` tagastab `400` muidu.
- `GET /api/auth/oidc/login` avastab väljaandja `authorization_endpoint`-st `/.well-known/openid-configuration` (langeb tagasi `<issuer>/authorize`), koostab sissetulevast päringust ümbersuunamise URI (`x-forwarded-proto` -aware) ja suunab IdP-sse juhusliku `state`, mis on salvestatud `httpOnly` `oidc_state` küpsisesse.
- `GET /api/auth/oidc/callback` kinnitab `state`, vahetab autoriseerimiskoodi ja kontrollib ID märgi allkirja väljaandja JWKS (`jose` s `createRemoteJWKSet`, vahemällu JWKS URI) kaudu `issuer`/`audience` kontrollidega. Armatuurlauale pääsemiseks on vaja tühja `oidcAllowedSubjects` loendit, `oidcAdmissionClaim`-poliitikat või mõlemat. Teemade loend sobib `sub` või `email` ainult siis, kui `email_verified === true`. Valikuline nõudepoliitika kasutab punktidega eraldatud ID-märgi nõudetee (nt `realm_access.roles`) ja aktsepteeritud väärtuste massiivi; lahendatud nõue peab olema stringide massiiv, mis sisaldab vähemalt ühte aktsepteeritud väärtust. Kui mõlemad reeglid on konfigureeritud, peavad mõlemad läbima. Missing/malformed nõuded ebaõnnestuvad ja ilma kummagi poliitikata keeldub tagasihelistamine sisselogimisest (`not_configured`). Olemasolevad ainult teema konfiguratsioonid jäävad muutumatuks.
- Keycloak kaardistab tavaliselt valdkonna rollid juurdepääsulubadeks, mitte tingimata ID-märkideks. Valdkonnarolli `admin` nõudmiseks seadistage selle kliendi jaoks protokolli kaardistaja, mis sisaldab `realm_access.roles` d**ID märk** , seejärel määrake `oidcAdmissionClaim` väärtuseks `{ "path": "realm_access.roles", "values": ["admin"] }`. Enne ainult rollipõhise juurdepääsu lubamist kontrollige selle kliendi tegelikku ID-märgi nõuet; rakendus ei loe juurdepääsulubade rolle. IdP-poolse loa keeldumine võib seda rakendusepoolset kontrolli täiendada, kuid ei asenda.
- Edu korral lisab see sama 30-päevase `auth_token` JWT parooli sisselogimise probleemid (`src/app/api/auth/login/route.ts`) ja `oidc: true` nõude, mis tähistab seansi avamist. Ülejäänud armatuurlaua seansi konveier (automaatne värskendamine, küpsiste lipud) on muutumatu. — OIDC asendab ainult küpsise vermimise viisi, mitte seda, mida see annab. Vaikimisi ei muuda IdP roles/groups muudatused olemasolevaid OmniRoute seansse kehtetuks; väljalogimine, parooli vahetamine või seansi aegumine reguleerivad endiselt nende eluiga. Selle muutmiseks vaadake [OIDC seansi kordusvalideerimist](#oidc-session-revalidation).
- Iga `oidc*` seadistus (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) on `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` vastab `400 PASSWORD_REQUIRED` `currentPassword` kui `401 PASSWORD_MISMATCH`, kui keha haldamine ei vea). `oidcDisablePasswordLogin` keeldub paroolist _login_ (`POST /api/auth/login`), kuid säilitab salvestatud parooli räsi ja uuesti autentimine kontrollib siiski `currentPassword` selle vastu.
- `corsOrigins` ja `bruteForceProtection` on ka `SECURITY_IMPACTING_SETTINGS_KEYS` : kummagi lõdvendamine nõrgendab sisselogimise kaitset, nii et nad võtavad sama `currentPassword` uuesti autentimise (seda küsib vahekaart Turvalisus) ja JSON import tühistab need.
- Iga turvapoliitika võti — `SECURITY_IMPACTING_SETTINGS_KEYS`-kirjed, iga `oidc*`-võti ja armatuurlaua seansi olek — on** ainult operaatorile** `PATCH /api/settings` puhul: hallatava ulatusega API võti või `oma_` juurdepääsuluba keeldutakse `403` isegi siis, kui see saadab õige `currentPassword` ja keeldumist auditeeritakse kui `settings.update_failed` koos `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). Tavalised sätted (teema, kuvaeelistused) jäävad `manage` klahvi või `admin` pääsuloa jaoks kirjutatavaks. Iga `/api/settings` enda (ja `/api/settings/require-login`) mutatsioon vajab ka `admin` juurdepääsuluba ulatust (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, täpne tee vaste); `GET` jääb `read` ja teised `/api/settings/*` alammarsruudid (puhverserverid, kombineeritud vaikesätted, mudeli pseudonüümid, tihendamine, puhastused...) säilitavad meetodist tuletatud `write` ulatuse, välja arvatud puhverserver, mis saab uue aadressi ja säilitab oma salvestatud mandaadi (`src/lib/api/savedCredentialAddress.ts`), mis vajab `admin`.
- `POST /api/settings/import-json` jätab selle uuesti autentimise vahele, seega jätab enne kirjutamist kõik `IMPORT_STRIPPED_SETTINGS_KEYS` (sama faili) võtmed: parool ja `currentPassword`, iga `SECURITY_IMPACTING_SETTINGS_KEYS` kirje ja armatuurlaua seansi olek (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Seetõttu ei saa vanema varukoopia importimine taaselustada seanssi, mille paroolivahetus või väljalogimine on juba lõppenud.

#### OIDC seansi uuendamine

`oidcSessionRevalidationMinutes` (vaikimisi `0` = väljas, maksimaalselt `1440`) paneb OmniRoute uuesti identiteedipakkujalt küsima, kas OIDC armatuurlaua seanss võib jätkuda. `15` on mõistlik algus. Määrake see nupuga `PATCH /api/settings`. See vajab `STORAGE_ENCRYPTION_KEY`; ilma üheta taotlus nurjub `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` ga. See ei mõjuta `/v1/*`-i parooli- ja parooliseansse ega OIDC-märke.

**Kuidas see toimib.** Sisselogimisel salvestatakse värskendusluba serverisse krüpteeritult selle seansi kirjesse. Seda ei panda kunagi küpsisesse, logi ega API vastusesse. Kui intervall on möödas, käivitab armatuurlauda kasutava inimese järgmine päring tavalise `grant_type=refresh_token`-kõne (`src/lib/auth/oidcSessionRevalidation.ts`). Paralleelsed päringud jagavad ühte kõnet ja enne seansi jätkumist salvestatakse pööratud värskendusluba.

| Pakkuja vastus                                                                          | Tulemus                                                                                                                                             |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Edu, ID märgiga sama `iss` ja `sub` jaoks, mis läbib sisseastumisreeglid                | Seanss jätkub                                                                                                                                       |
| Edu ilma ID märgita                                                                     | Seanss jätkub, kui praegune lubade loend vastab endiselt sisselogimisel salvestatud teemale või kinnitatud meilile;** rolle uuesti ei kontrollita** |
| Kehtetu ID-märk, teine kasutaja või kasutaja, kes ei läbi enam luba                     | Seanss lõpeb                                                                                                                                        |
| `invalid_grant`                                                                         | Seanss lõpeb                                                                                                                                        |
| Aegumine, võrgutõrge, 5xx või muu viga, näiteks `invalid_client` (vale kliendi saladus) | Proovitakse iga minut uuesti; seanss lõpeb veel 10 minuti pärast                                                                                    |

Lõpetatud seanss lükatakse tagasi kõikjal, kus küpsis vastu võetakse, ja seda auditeeritakse kui `auth.oidc.session_ended` koos `reason` ja `sessionFingerprint`. Kui seadete muutmine lõpetab mitu seanssi korraga, kannab üks rida nende `count` mitte sõrmejälge.

**Tühistamise viivitus.** Pakkuja juurest eemaldatud kasutaja saab armatuurlauda kasutada kuni järgmise kontrollini, seega kuni ajavahemikuni. Kui teenusepakkujaga ühendust ei saa või vahekaart ainult küsitleb, on limiit intervall pluss 10 minutit. Tavaline seansi eluiga kehtib endiselt: see režiim saab seansi varem lõpetada.

**Piirangud ja kõrvaltoimed:**

- **Nõutav on värskendamise tunnus.** Kui pakkuja ei tagasta ühtegi, ebaõnnestub sisselogimine `oidc_error=no_refresh_token` abil, selle asemel, et avada seanss, mida ei saa kontrollida. Mõned pakkujad vajavad `offline_access` d `oidcScopes`. Selline luba võib teenusepakkuja enda SSO seansist kauem elada, nii et sealt väljalogimine ei pruugi OmniRoute seanssi lõpetada. Määra `oidcSessionRevalidationMinutes` lühemaks kui teenusepakkuja värskendusloa eluiga; vastasel juhul kohtub iga tšekk aegunud märgiga ja lõpetab seansi.
- **Rollide jaoks on vaja värskendatud ID-märki.** OpenID Connect võimaldab teenusepakkujal selle välja jätta. Seejärel kontrollitakse endiselt toetuse lõppu ja praegune subject/verified-email lubamisloend rakendatakse teemale ja sisselogimisel salvestatud kinnitatud meilisõnum, kuid eemaldatud rolli ei märgata. Värskendatud ID-luba, millel puudub nõue või kinnitatud meil, mida teie sisseastumisreegel loeb, ei läbi seda ja seanss lõpeb.
- **Tühikäiguvahekaardid.** Värskendust võib teenusepakkuja juures lugeda tegevuseks. Ainult lehe avamine või taotlus minuti jooksul pärast kursori või klaviatuuri sisestamist käivitab selle. Armatuurlaud annab sisendist signaali lühiajalise `omniroute_active` küpsisega, mis ei anna midagi. Avatud vahekaart jätkab küsitlust, kuid pärast intervalli pluss 10 minuti möödumist sellest keeldutakse. Kui inimene naaseb, siis tehakse kontroll ja läbimise korral seanss jätkub. Pärast ebaõnnestunud kontrollimist on see tähtaeg lõplik.
- **Režiimi sisselülitamine** lõpetab olemasolevad OIDC seansid, kuna neile pole salvestatud värskendusluba. Ilma selle funktsioonita väljalaskega avatud seanssidel pole `oidc` märki ja neid ei saa eristada parooliseanssidest: need kestavad kuni väljalogimiseni, parooli muutmiseni või aegumiseni. Kui üks on kasutusel, nihutab libiseva seansi uuendamine selle aegumist edasi, välja arvatud juhul, kui `DASHBOARD_SESSION_MAX_AGE_HOURS` seab lühemat absoluutset piiri. Muutke haldusparooli, et need korraga lõpetada. Režiimi sisselülitamine on keelatud, kui parooliga sisselogimine on keelatud, kuna olemasolevad OIDC seansid lõpevad ja järgmine sisselogimine sõltub sellest, kas teenusepakkuja tagastab värskendusloa.
- **Režiimi väljalülitamine** kustutab kõik salvestatud värskendusmärgid. Väljalogimine, parooli muutmine ja seansi lõpp kustutavad ka need. Aegunud kirje eemaldatakse järgmisel seansi kirjutamisel või ajastatud puhastamisel (iga 6 tunni järel), olenevalt sellest, kumb saabub varem.
- **`oidcIssuer` või `oidcClientId` muutmine** lõpetab mõjutatud seansid nende järgmisel kontrollimisel. Märki ei saadeta kunagi uuele pakkujale.
- **Haldusparooli muutmine** OIDC seansist logib välja ka selle brauseri. See peab uuesti teenusepakkuja kaudu sisse logima.
- **Väljalogimine on kohalik.** See kustutab salvestatud märgi, kuid ei tühista seda pakkuja juures.
- **Varukoopiad.** Täielik andmebaasi varukoopia sisaldab krüptitud märke, nagu ka muud salvestatud mandaadid. Ekspordi JSON osa seda ei tee.

#### Valikuline TOTP kahefaktoriline sisselogimine (#16619)

Registreeritud jaotisest Settings → Security; välja, kuni operaator selle sisse lülitab (`src/server/auth/dashboardMfa.ts`).

- **Mida see hõlmab:** parooli sisselogimine (`POST /api/auth/login`, mis vajab siis `POST /api/auth/mfa/verify`) ja `omniroute connect` (`POST /api/cli/connect`, mis keeldub ainult parooli vahetamisest ja võtab koodi `totp`).
- **Mida see ei hõlma:** OIDC / SSO sisselogimine (`/api/auth/oidc/callback`) ei küsi OmniRoute TOTP. See tugineb identiteedipakkuja enda teisele tegurile, seega jõustage MFA IdP, kui OIDC on lubatud.
- **Taastumine** (seade on kadunud, taastekoode pole alles või tegur, mida ei saa enam kontrollida, näiteks pärast `STORAGE_ENCRYPTION_KEY` muutmist):
  1. Taaskäivitage server `OMNIROUTE_DISABLE_MFA=true`.
  2. Logige sisse parooliga hostis endas (peer ja loopback `Host`, nt `http://localhost:20128`). Teine tegur jäetakse vahele ainult selle päritolu puhul; iga teine päritolu vajab ikka koodi.
  3. Sisestage jaotises Seaded → Security → Disable parool ja jätke kood tühjaks. `POST /api/auth/mfa/disable` aktsepteerib keha ilma `code` ainult siis, kui muutuja on seatud ja päring tuleb hostilt; see nõuab endiselt armatuurlaua seanssi ja praegust parooli ning seda auditeeritakse kui `auth.mfa.disabled` koos `secondFactor: "recovery_switch"`.
  4. Tühista `OMNIROUTE_DISABLE_MFA` seadistus, taaskäivitage ja vajadusel registreeruge uuesti.

## Marsruudi klassid

`src/server/authz/types.ts` määratleb kolm klassi; iga marsruut, mida ei saa deterministlikult klassifitseerida, langeb tagasi `MANAGEMENT`.

| Klass        | Kirjeldus                                                                                                                                                        | Nõutav autentimine                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `PUBLIC`     | Selgelt ohutud marsruudid: — sisselogimine, väljalogimine, olek, tervis, sisselogimine.                                                                          | Mitte ühtegi                                                       |
| `CLIENT_API` | Mudelite esitamise lõpp-punktid — `/api/v1/*`, `/api/v1beta/*`, pluss varjunimed `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Kandevõti, kui tõhus `REQUIRE_API_KEY` funktsiooni lipp on lubatud |
| `MANAGEMENT` | Armatuurlaua lehed, seaded, pakkujad, võtmed, administraatori ja diagnostika lõpp-punktid.                                                                       | Armatuurlaua seanss OR kandja koos `manage` ulatusega              |

Mõned `MANAGEMENT` toimingud on** ainult operaatorile** : `manage`-klahvist ei piisa. Salvestatud mandaatide eksportimine (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), varukoopia taastamine reaalajas andmete kaudu (`POST /api/db-backups/import`, sealhulgas `dryRun=true`, `POST /api/db-backups` taastamine id , `POST /api/settings/import-json`), taastepunktide hävitamine (`DELETE /api/db-backups` puhastus ja `PATCH /api/db-backups`, kuna säilitamine, mida see nõuab, juhib iga automaatse varundusplaadi järel seanssi). CLI teema või sisselogimine keelatud. Sünkroonimisloa (`POST /api/sync/tokens`) väljastamine ja `admin` CLI juurdepääsuluba (`POST /api/cli/tokens`) vermimine nõuavad igas sisselogimisrežiimis armatuurlaua seanssi või kohalikku CLI teemat. Mis tahes ulatusega API-võtmed ja `oma_`-pääsumärgid ei ole operaatori mandaadid: nad saavad `403` alati, kui seda vajatakse. Tšekk elab `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Sisselogimisseadeid saab muuta ka ainult operaatorile: `POST /api/settings/require-login` (haldusparooli määramine / `requireLogin` sisselülitamine ) aktsepteerib ainult neid mandaate, kui parool on olemas — esmakäivitus alglaadimisaken (parool veel puudub) on muutmata — ja armatuurlaua seanss peab saatma `currentPassword` parooli asendamiseks või `403` sisselogimise väljalülitamiseks, kui see on puudu, aszq `settings.update_failed`). Kohalik CLI ja eksemplar, mille sisselogimine on keelatud, säilitavad taastetee ja võivad määrata parooli ka ilma selleta, kuna mõlemad on seotud andmekataloogi omava hostiga.

Uus parool lõpetab armatuurlaua seansid ja enne seda välja antud sünkroonimismärgid. Vanema varukoopia taastamine toob tagasi parooli, seansid ja sünkroonimismärgid, nagu need olid selle tegemise ajal.

## Konveier

```
Saabuv päring → src/proxy.ts
  → runAuthzPipeline() failis src/server/authz/pipeline.ts
    1. Eemalda usaldusväärsed sisemised päised (x-omniroute-auth-*, x-omniroute-route-class)
    2. Loo päringu ID, liigenda marsruut classifyRoute() abil
    3. Kui pathname == "/" → suuna ümber /dashboard
    4. Kui toimub tühjendamine (sujuv sulgemine) ja /api/* → 503
    5. Kui /api/* ei ole GET-päring → rakenda checkBodySize() kaitse
    6. Kui OPTIONS → CORS-i eelkontroll 204
    7. Kui options.enforce == false → edasta muutmata koos marsruudi-klassi päistega
    8. Vastasel juhul: POLICIES[routeClass].evaluate(ctx)
       - allow  → lisa x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON-i viga koos väljaga correlation_id (töölaua lehed → 302 /login)
```

Usaldusväärsed sisemised päised (määratletud failis `src/server/authz/headers.ts`) **eemaldatakse saabuvatest päringutest** enne klassifitseerimist — kliendid ei saa subjekti kehastamiseks väärtustada eelnevalt `x-omniroute-auth-*` päiseid.

### Poliitikate lepingud

Igal marsruudiklassil on poliitika kataloogis `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — tagastab alati `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — eraldab Beareri, valideerib selle `validateApiKey()` abil. Läheb anonüümse kasutaja juurde tagasi ainult siis, kui tegelik `REQUIRE_API_KEY`-i funktsioonilipp on keelatud. Tegelik lipp lahendatakse `isRequireApiKeyEnabled()` kaudu (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), nii et töölaua funktsioonilipud ja keskkonnamuutujad juhivad järjepidevalt marsruute `/api/v1/*`, `/api/v1beta/*` ja nende aliaseid; lahendi tõrked sulgevad juurdepääsu. Lubab töölaua seansiga päringuid kliendi API marsruutidel (sealhulgas `/api/v1/models`, mida kasutatakse töölaua mudelikataloogis).
  Kui Entra ID SSO on lubatud, käsitletakse Bearerit, mis on struktuurilt Entra token (kolm base64url-segmenti, `RS*` algoritm, `kid`), SSO-harus **enne** `validateApiKey()`-d ning selle otsus on lõplik — see ei lähe kunagi tagasi API-võtme teele ega anonüümseks muutmise harusse, mistõttu identiteedipakkuja katkestus ei saa muutuda avatud juurdepääsuks. Staatilisi API-võtmeid see ei mõjuta. Vt [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — aktsepteerib töölaua seansi, sisemised mudelite sünkroonimise päringud (sobitatud mustriga `/api/providers/[name]/(sync-models|models)`) või jätab kontrolli täielikult vahele, kui `isAuthRequired()` tagastab väärtuse false. Kui Beareri token on olemas, kuid kehtetu, tagastab 403 (`AUTH_001`), muul juhul 401. Samuti rakendab enne mis tahes autentimisharu marsruudikaitse tasemeid (LOCAL_ONLY / ALWAYS_PROTECTED) — vt [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES`-is olevatele LOCAL_ONLY-teedele (praegu: `/api/mcp/`) võib mitte-loopback-aadressilt juurde pääseda, kui Beareri võti sisaldab `manage`/`admin` ulatust või kitsast `mcp:connect` ulatust (`hasMcpConnectOrManageScope`), või autentitud töölaua seansiga; kõik muud LOCAL_ONLY-teed jäävad ulatusest olenemata rangelt loopback-piiratuks.

Edukas poliitika tagastab `AuthSubject`-i, mille `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Alamvood saavad seda lugeda `assertAuth(request, "CLIENT_API")` abil failis `src/server/authz/assertAuth.ts`, selle asemel et autentimisloogikat uuesti käivitada.

## Avalike marsruutide loend

`src/shared/constants/publicApiRoutes.ts` on selgesõnaline lubatud loend:

Loend on jaotatud **kuju** järgi ning jaotus on kriitilise tähtsusega (GHSA-74g9-q8f6-793h): prefiksit
võrreldakse funktsiooniga `startsWith()`, seega vastab see ka kõigile külgnevatele teedele, mille algusmärgid on samad.
`/api/usage/om-usage` prefiksina märgib `/api/usage/om-usage<anything>` PUBLIC-iks ning Next lahendab
selle marsruudiks `/api/usage/[connectionId]` — töötlejaks, millel puudub oma autentimine.

```ts
// Tegelikud alampuud. IGA kirje PEAB lõppema märgiga "/" (üksuse test kontrollib seda).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // käsitletakse classify-funktsioonis kui CLIENT_API-d, mitte kui "autentimiseta avalikku"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Üksikud marsruudid, millele vastatakse TÄPSELT (lõpus oleva kaldkriipsuga või ilma).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // sisselogimise 2. samm valikulise TOTP jaoks; vajab MFA-pending-küpsist
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Kirjutuskaitstud üksikud marsruudid, millele rakendatakse samuti CORS-i päritolu leevendust.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Kirjutuskaitstud üksik marsruut, millele CORS-i leevendust EI rakendata.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Kirjutuskaitstud marsruudid on avalikud **ainult** turvaliste meetodite korral. Märkus: `classifyRoute()` jätab `/api/v1/*` ja `/api/v1beta/*` avalikust varuvariandist välja — need on alati `CLIENT_API`, seega kehtib nende puhul endiselt Bearer-võtme poliitika.

## Uue marsruudi lisamine

### Muster 1 — Avalik kliendi API otspunkt (Bearer-autentimine)

Marsruudid `/api/v1/` ja `/api/v1beta/` all liigitatakse automaatselt tüübiks `CLIENT_API`. Vahevara jõustab Bearer-kontrolli; marsruuditöötlejad ei pea seda kordama, kuid võivad vajaduse korral subjekti lugeda.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... töötleja loogika
}
```

### Muster 2 — Haldusotspunkt (seanss või Bearer + manage)

Kasutage funktsiooni `requireManagementAuth()` failist `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... töötleja loogika
}
```

`requireManagementAuth()` tagastab õnnestumise korral `null` või JSON-vormingus veavastuse `Response`:

- 401 `AUTH_001` „Autentimine on nõutav“ — identimisteave puudub täielikult
- 403 — Bearer on kehtetu **või** Bearer on olemas, kuid võtmel puudub ulatus `manage` / `admin`

`hasManageScope(scopes)` tagastab väärtuse true ulatuse `"manage"` või `"admin"` korral.

### Muster 3 — Avalikku lubatud marsruutide loendisse lisamine

Valige kogum kuju, mitte mugavuse järgi. Üks marsruut lisatakse kogumisse `PUBLIC_API_ROUTES_EXACT` (või ainult GET-i jaoks kogumisse `PUBLIC_READONLY_CORS_API_ROUTES`); kogumisse `PUBLIC_API_ROUTE_PREFIXES` lisatakse üksnes tegelik alampuu ning see **peab lõppema märgiga `/`**. Üksiku marsruudi lisamine prefiksiloendisse avalikustab ka kõik külgnevad teed, mille algusmärgid on samad — sealhulgas hiljem lisatud dünaamilise segmendiga sõsarmarsruudid (GHSA-74g9-q8f6-793h). Uuendage ühikteste failides `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` ja `tests/unit/authz/classify.test.ts`.

## Ulatused

Kolm nimeruumi. Iga kontrollija loeb ainult oma stringe. Kõrvutivõrdlus,
sealhulgas selgitus, miks `manage` nurjub `scopeMatches`-i puhul `read:compression` jaoks ja miks
`read`-i juurdepääsutoken ei saa teha `PATCH /api/keys/{id}`, on jaotises
[Kolm ulatuse nimeruumi](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API-võtmed sisaldavad massiivi `scopes` (salvestatakse JSON-ina väljal `api_keys.scopes`, vt `src/lib/db/apiKeys.ts`).

### Haldusulatus

- `manage` / `admin` — `hasManageScope`. Kandja juurdepääs halduse API-marsruutidele.
- `mcp:connect`, `self:usage`, `self:account-quota` ja
  `policy:bypass-provider-quota` on täiendavad täpse vaste ulatused. Need asuvad väljaspool `MANAGEMENT_API_KEY_SCOPES`-i. `mcp:connect` avab ainult
  `/api/mcp/` mitte-loopback-erandi.

### MCP-tööriistade ulatused

Kataloog ja sobitamisreeglid (identne string või antud ulatus, mis lõpeb märgiga `*`):
[MCP-tööriistade ulatused](../frameworks/MCP-SERVER.md#mcp-tool-scopes).
`MCP_SCOPE_LIST` failis `src/shared/constants/mcpScopes.ts` on algne tüübistatud
alamhulk, mitte kogu kataloog. Jõustamine toimub failis
`open-sse/mcp-server/scopeEnforcement.ts` pärast seda, kui `resolveCallerScopeContext()`
on lahendanud ulatused MCP autentimisteabest, päringu metaandmetest või `OMNIROUTE_MCP_SCOPES`-ist.
`OMNIROUTE_MCP_ENFORCE_SCOPES=true` lülitab selle globaalselt sisse (vaikimisi `false`), kuid seda
jõustatakse alati HTTP/SSE helistaja puhul, kelle API-võtmel puudub `manage`/`admin` (vt `shouldForceScopeEnforcement()` failis `open-sse/mcp-server/scopeEnforcement.ts`),
olenemata lipu väärtusest.

### Juurdepääsutokeni ulatused

`read` / `write` / `admin` `oma_live_…` tokenitel, järjestatud `scopeSatisfies`-i järgi
(`src/lib/accessTokens/scopes.ts`). See järjestus kehtib ainult juurdepääsutokeni mandaadi puhul. Vt [Halduse autentimine](../guides/MANAGEMENT-AUTH.md).

## Autentimise nõude lüliti

`isAuthRequired()` failis `src/shared/utils/apiAuth.ts` otsustab, kas päringule rakendatakse **mis tahes** autentimist:

- `settings.requireLogin === false` → autentimine on globaalselt keelatud, välja arvatud alati kaitstud
  taseme puhul (vt [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md)) ja nende päringute puhul, mis väljastavad
  aktsepteeritava mandaadi ning vajavad sama mandaati nagu sisselogimise korral: sünkroonimislubade väljastamine,
  CLI juurdepääsutõendite loomine mis tahes ulatuses ja API-võtme loomine ulatusega `manage`/`admin`,
  selle ulatuse andmine võtmele või sellise võtme uuesti genereerimine või kuvamine
  (`requireCredentialForManagementScopedKey()` failis `src/lib/api/requireManagementAuth.ts`).
  Ainult järeldamiseks mõeldud võtmed jäävad avatuks. Kaitstud funktsioonilipu kirjutamiseks
  (`REQUIRE_API_KEY`, muud Security-lipud ning [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) loetletud
  SSRF-i / TLS-i / MCP ulatuse / liivakasti lipud) ja PII maskeerimise sätete salvestamiseks
  (`PUT /api/settings/pii`) on samuti endiselt vaja mandaati.
- Parooli pole konfigureeritud **ja** keskkonnamuutujat `INITIAL_PASSWORD` pole → alglaadimisrežiim lubab
  onboarding-viisardi ja loopback-päringud, kuid väljastpoolt pärinevad võrgupäringud vajavad endiselt mandaati.
  Erand: kaitstud funktsioonilipu kirjutamiseks ja PII maskeerimise sätete salvestamiseks
  (`PUT /api/settings/pii`) on mandaat vajalik isegi loopback-päringute korral, seega loopbackist üksi ei piisa.
- Mis tahes andmebaasiviga → päring lükatakse tagasi (turvalisus vaikimisi).

Kliendi API-võtme jõustamine kasutab funktsiooni `isRequireApiKeyEnabled()` failis `src/shared/utils/featureFlags.ts`,
mitte otsest `process.env.REQUIRE_API_KEY` lugemist. See on juurutatud eksemplaride puhul oluline:
`REQUIRE_API_KEY` muutmine jaotises Juhtpaneel → Funktsioonilipud salvestab andmebaasi alistuse ja mõjutab kohe
marsruute `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` ning muid kliendi API
autentimiskontrolle, mis kasutavad seda abifunktsiooni. Kui funktsioonilippude hoidlast ei saa lugeda, siis kliendi
API autentimine ebaõnnestub turvaliselt ja nõuab võtit.

## Ühilduvust katkestav muudatus — v3.8.0

Lõpp-punktid `/api/v1/agents/tasks/*` ja `/api/resilience/model-cooldowns` **nõuavad nüüd haldusautentimist** (commit `588a0333`). Kliendid, mis saatsid varem tavalise API-võtme ilma ulatuseta `manage`, saavad vastuseks `403`. Üleviimine: määrake võtmele API Keys juhtpaneelil ulatus `manage` või kasutage sisselogitud juhtpaneeliseanssi.

## Käitumise muudatus — v3.8.2

`/api/mcp/*` (MCP kaugserver) on endiselt vaikimisi LOCAL_ONLY, kuid aktsepteerib nüüd mitte-loopback-päringuid, kui päis `Authorization: Bearer <api-key>` sisaldab ulatust `manage`. Erand lubatakse iga tee jaoks eraldi konstandi `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` kaudu failis `src/server/authz/routeGuard.ts`; sama taseme LOCAL_ONLY prefiksist `/api/cli-tools/runtime/*` ei saa tahtlikult mööda minna, sest see võib käivitada suvalisi alamprotsesse. Mitte-loopback-aadressidelt pärit anonüümsed päringud teele `/api/mcp/*` saavad jätkuvalt vastuseks `403 LOCAL_ONLY` — iga uue LOCAL_ONLY tee vaikekäitumiseks jääb range loopback-piirang. Vt [Marsruudikaitse tasemed](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testimine

- Ühiktestid: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Avalik lubatud loend: `tests/unit/public-api-routes.test.ts`.
- Sihttesti käivitamine: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Silumine

Konveier lisab vastustele alati järgmised päised:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Autenditud päringute korral sisaldavad ülesvoolu (käsitlejapoolsed) päringupäised samuti järgmist:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Kasutage käsitlejates `assertAuth(req, expectedClass)` — see väljastab `AuthzAssertionError`i koodiga `AUTHZ_NOT_INITIALIZED`, kui vahevara jäeti vahele (see on kasulik konfiguratsiooni regressioonide tuvastamiseks testides).

## Vaata ka

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — autentimismärgis iga lõpp-punkti kohta
- [COMPLIANCE.md](../security/COMPLIANCE.md) — auditi logi autentimissündmuste jaoks
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — kolm skoobi nimeruumi ja MCP tööriista-skoobi kataloog
- Allikas: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

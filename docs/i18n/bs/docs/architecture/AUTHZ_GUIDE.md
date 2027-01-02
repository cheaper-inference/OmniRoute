# Authorization Guide (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Izvor istine:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ima cjevovod za autorizaciju svjestan rute koji zatvara svaki API zahtjev. Klasifikacija je** deterministički** i** fail-closed** — sve što se ne može klasificirati završava kao `MANAGEMENT` i zahtijeva sesiju ili token nivoa upravljanja. Ova stranica objašnjava model za inženjere koji održavaju rute ili dizajniraju nove krajnje točke.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Izvor: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dva načina autentifikacije

### 1. API ključ (nosilac)

Koristi se za OpenAI/Anthropic/Gemini-compatible klijent APIs i nekoliko ruta upravljanja kada ključ ima `manage` opseg.

```
Authorization: Bearer <api-key>
```

Validirano od strane `isValidApiKey()` / `extractApiKey()` u `src/sse/services/auth.ts` i ponovno izvezeno kroz `src/shared/utils/apiAuth.ts`. Validator takođe prihvata `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars kao trajne prolazne ključeve (problem #1350).

### 2. Sesija kontrolne ploče (auth_token kolačić)

Za stranice kontrolne table i administrativne operacije.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Kolačić je sesija samo kada JWT potvrdi** i** nosi `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Svaki potrošač kolačića (čuvar rute na kontrolnoj tabli (`isDashboardSessionAuthenticated()`), authz osvježavanje cjevovoda, WebSocket rukovanje, živi server, `/api/settings/require-login`, `/api/auth/status`) prolazi kroz taj pomoćnik. Ostali JWTs potpisani sa `JWT_SECRET` postoje — Cursor CLI prolaz kuje `iss "omniroute" / aud "cursor-cli"` tokene za držače ključeva — i nikada nisu sesije (#13298).

Provjerio `isDashboardSessionAuthenticated()` u `src/shared/utils/apiAuth.ts`. Cjevovod automatski osvježava JWT kada mu je preostalo manje od 7 dana u njegovom 30-dnevnom vijeku trajanja.

Sesija se također može završiti prije isteka svojih 30 dana, jer svaki minter prolazi kroz `mintDashboardSessionToken` (vrijeme problema `iat` i id `jti`) i verifikator provjerava dvije postavke: `sessionsValidAfter`, postavljenu promjenom lozinke tako da svaka sesija izdata prije nego što prestane s verifikacijom (pregledač koji je promijenio lozinku dobija novi kolačić) i `revokedDashboardSessions`, kojem `POST /api/auth/logout` sesija dodaje `jti`. Sesije koje je stvorilo starije izdanje ne nose nijedan zahtjev i ostaju važeće do prve promjene lozinke. Ako se postavke ne mogu pročitati, sesija nije pouzdana.

Neke rute upravljanja prihvataju** bilo** način rada: kolačić OR `Bearer <key>` kada ključ API ima `manage` (ili `admin`) opseg. To je ono što omogućava radni tok koji se može konfigurirati putem API poziva koji je dodat u v3.8.

#### Opcioni OIDC login gate (#6973)

Administratorska prijava na kontrolnoj tabli takođe podržava an** opt-in** OIDC (OpenID Connect) tok uz zadanu prijavu lozinkom — prijava lozinkom se nikada ne uklanja, samo se dopunjuje:

- Onemogućeno osim ako `settings.oidcEnabled === true`** i** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` su svi konfigurisani (Postavke → Auth). `GET /api/auth/oidc/login` vraća `400` inače.
- `GET /api/auth/oidc/login` otkriva `authorization_endpoint` iz `/.well-known/openid-configuration` izdavaoca (vraća se na `<issuer>/authorize`), gradi preusmjeravanje URI iz dolaznog zahtjeva (`x-forwarded-proto` -aware) i preusmjerava na IdP sa slučajnim `state` pohranjenim u kolačiću `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` potvrđuje `state`, razmjenjuje autorizacijski kod i provjerava potpis ID tokena preko JWKS izdavaoca (`jose` `createRemoteJWKSet`, keširano po JWKS URI) sa `issuer`/`audience` provjerama. Prijem kontrolne ploče zahtijeva nepraznu `oidcAllowedSubjects` listu, `oidcAdmissionClaim` politiku ili oboje. Lista predmeta odgovara `sub` ili `email` samo kada `email_verified === true`. Opciona politika zahteva uzima tačku odvojenu putanju zahteva ID-tokena (na primer, `realm_access.roles`) i niz prihvaćenih vrednosti; riješen zahtjev mora biti niz stringova koji sadrži najmanje jednu prihvaćenu vrijednost. Ako su obje politike konfigurirane, oba moraju proći. Missing/malformed tvrdnje nisu zatvorene, a bez bilo koje politike povratni poziv odbija prijavu (`not_configured`). Postojeće konfiguracije samo za predmet ostaju nepromijenjene.
- Keycloak obično mapira uloge područja u pristupne tokene, ne nužno ID tokene. Da biste zahtijevali ulogu područja `admin`, konfigurirajte maper protokola za ovog klijenta koji uključuje `realm_access.roles` u svom**ID token** , zatim postavite `oidcAdmissionClaim` na `{ "path": "realm_access.roles", "values": ["admin"] }`. Provjerite stvarni ID-token zahtjev za ovog klijenta prije nego što omogućite pristup samo ulozi; aplikacija ne čita uloge tokena pristupa. Odbijanje tokena na strani IdP-a može dopuniti, ali ne zamijeniti ovu provjeru na strani aplikacije.
- Nakon uspjeha, ispisuje isti 30-dnevni `auth_token` JWT problem sa lozinkom (`src/app/api/auth/login/route.ts`), plus `oidc: true` zahtjev koji označava kako je sesija otvorena. Ostatak cevovoda sesije kontrolne table (automatsko osvježavanje, zastavice kolačića) je nepromijenjen — OIDC samo zamjenjuje kako se kolačić kuje, a ne ono što daje. Po defaultu, promjene u IdP roles/groups ne poništavaju postojeće OmniRoute sesije; odjava, rotacija lozinke ili istek sesije još uvijek određuju njihov vijek trajanja. Pogledajte [provjeru valjanosti OIDC sesije](#oidc-session-revalidation) da to promijenite.
- Svaka `oidc*` postavka (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) je u `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` odgovara `400 PASSWORD_REQUIRED` osim ako tijelo ne nosi lozinku upravljanja kao `currentPassword` (`401 PASSWORD_MISMATCH` kada je pogrešna). `oidcDisablePasswordLogin` odbija lozinku _login_ (`POST /api/auth/login`), ali čuva pohranjeni hash lozinke, a ponovna autentizacija i dalje provjerava `currentPassword` u odnosu na njega.
- `corsOrigins` i `bruteForceProtection` su također u `SECURITY_IMPACTING_SETTINGS_KEYS` : popuštanje ili slabljenje odbrambe za prijavu, tako da oni uzimaju istu `currentPassword` ponovnu autu (kartica Sigurnost to traži) i JSON import ih odbacuje.
- Svaki ključ sigurnosne politike — `SECURITY_IMPACTING_SETTINGS_KEYS` unose, svaki `oidc*` ključ i stanje sesije kontrolne ploče — je** samo za operatera** na `PATCH /api/settings`: API ključ sa opsegom upravljanja ili `oma_` pristupni token se odbija sa `403` čak i kada pošalje pravi `currentPassword`, a odbijanje se revidira kao `settings.update_failed` sa `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` u `src/lib/api/operatorCredential.ts`). Uobičajene postavke (tema, postavke prikaza) ostaju upisane za `manage` ključ ili `admin` pristupni token. Svaka mutacija samog `/api/settings` a (i `/api/settings/require-login`-a) takođe treba `admin` opseg tokena pristupa (`ADMIN_MUTATION_EXACT_PATHS` u `src/server/authz/accessScopes.ts`, podudaranje tačnog puta); `GET` ostaje `read`, a druge `/api/settings/*` podrute (proksiji, kombinovani zadani, alijasi modela, kompresija, čistke...) zadržavaju `write` opseg na osnovu metode, osim za proxy koji dobija novu adresu i čuva svoju sačuvanu vjerodajnicu (`src/lib/api/savedCredentialAddress.ts`), kojoj je potreban `admin`.
- `POST /api/settings/import-json` preskače tu ponovnu autentifikaciju, tako da ispušta svaki ključ u `IMPORT_STRIPPED_SETTINGS_KEYS` (ista datoteka) prije pisanja: lozinku i `currentPassword`, svaki `SECURITY_IMPACTING_SETTINGS_KEYS` unos i stanje sesije kontrolne table (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Uvoz starije sigurnosne kopije stoga ne može oživjeti sesiju koju je već završila promjena lozinke ili odjava.

#### provjera valjanosti OIDC sesije

`oidcSessionRevalidationMinutes` (podrazumevano `0` = isključen, najviše `1440`) čini da OmniRoute ponovo pita provajdera identiteta da li se sesija OIDC kontrolne table može nastaviti. `15` je razuman početak. Postavite ga sa `PATCH /api/settings`. Potreban je `STORAGE_ENCRYPTION_KEY`; bez jednog zahtjev ne uspijeva sa `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. To ne utiče na sesije lozinke i lozinke i OIDC tokene na `/v1/*`.

**Kako to radi.** Prilikom prijave, token za osvježavanje se pohranjuje na serveru, šifriran, u zapisu te sesije. Nikada se ne stavlja u kolačić, dnevnik ili API odgovor. Kada interval prođe, sljedeći zahtjev od osobe koja koristi kontrolnu tablu pokreće standardni `grant_type=refresh_token` poziv (`src/lib/auth/oidcSessionRevalidation.ts`). Paralelni zahtjevi dijele jedan poziv, a rotirani token za osvježavanje se čuva prije nego što se sesija nastavi.

| Odgovor provajdera                                                                                 | Rezultat                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Uspjeh, sa ID tokenom za iste `iss` i `sub` koji ispunjavaju pravila prijema                       | Sjednica se nastavlja                                                                                                                                           |
| Uspjeh bez ID tokena                                                                               | Sesija se nastavlja ako trenutna lista dozvoljenih i dalje odgovara temi ili potvrđenoj e-pošti sačuvanoj prilikom prijave;** uloge se ne provjeravaju ponovo** |
| Nevažeći ID token, drugi korisnik ili korisnik koji više ne prolazi pristup                        | Sesija se završava                                                                                                                                              |
| `invalid_grant`                                                                                    | Sesija se završava                                                                                                                                              |
| Timeout, mrežna greška, 5xx ili druga greška kao što je `invalid_client` (pogrešna tajna klijenta) | Ponovljeno svake minute; sesija se završava nakon još 10 minuta                                                                                                 |

Završena sesija se odbija svuda gdje je kolačić prihvaćen i revidira se kao `auth.oidc.session_ended` sa `reason` i `sessionFingerprint`. Kada promjena postavki završi nekoliko sesija odjednom, jedan red nosi njihov `count` umjesto otiska prsta.

**Odgoda opoziva.** Korisnik koji je uklonjen kod provajdera može nastaviti koristiti kontrolnu ploču do sljedeće provjere, dakle do intervala. Ako se ne može doći do provajdera, ili se kartica samo proziva, ograničenje je interval plus 10 minuta. Uobičajeni vijek trajanja sesije se i dalje primjenjuje: ovaj način može završiti samo sesiju ranije.

**Ograničenja i neželjeni efekti:**

- **Potreban je token za osvježavanje.** Ako dobavljač ne vrati ništa, prijava ne uspijeva sa `oidc_error=no_refresh_token` umjesto otvaranja sesije koja se ne može provjeriti. Neki provajderi trebaju `offline_access` u `oidcScopes`. Takav token može nadživjeti vlastitu SSO sesiju provajdera, tako da odjavljivanje tamo možda neće završiti OmniRoute sesiju. Postavite `oidcSessionRevalidationMinutes` kraće od životnog vijeka tokena za osvježavanje dobavljača; inače svaka provjera ispunjava istekli token i završava sesiju.
- **Za uloge je potreban osvježeni ID token.** OpenID Connect omogućava provajderu da ga izostavi. Zatim se kraj dodjele još uvijek provjerava i trenutna subject/verified-email lista dopuštenja se primjenjuje na temu i verifikovanu e-poštu sačuvanu pri prijavi, ali se uklonjena uloga ne primjećuje. Osvježeni ID token kojem nedostaje zahtjev za polaganje prava ili potvrđena e-pošta koju glasi vaše pravilo prijema ne prolazi ga i sesija se završava.
- **Idle tabs.** Osvježavanje se može računati kao aktivnost kod provajdera. Samo otvaranje stranice ili zahtjev u roku od jedne minute nakon unosa pokazivača ili tastature, pokreće je. Kontrolna tabla signalizira unos kratkotrajnim `omniroute_active` kolačićem, koji ništa ne daje. Kartica ostavljena otvorena nastavlja sa ispitivanjem, ali je odbijena nakon intervala plus 10 minuta. Kada se osoba vrati, tada se vrši provjera i sesija se nastavlja ako prođe. Nakon neuspjele provjere taj rok je konačan.
- **Uključivanje režima** završava postojeće OIDC sesije, jer nemaju pohranjeni token za osvježavanje. Sesije otvorene izdanjem bez ove funkcije nemaju `oidc` oznaku i ne mogu se razlikovati od sesija lozinke: traju do odjave, promjene lozinke ili isteka. Dok se jedna održava u upotrebi, klizna obnova sesije pomera njen istek unapred, osim ako `DASHBOARD_SESSION_MAX_AGE_HOURS` ne postavi kraće apsolutno ograničenje. Promijenite lozinku za upravljanje kako biste ih odmah prekinuli. Uključivanje režima se odbija dok je prijava lozinkom onemogućena, jer se postojeće OIDC sesije završavaju i sledeća prijava zavisi od provajdera koji vraća token za osvežavanje.
- **Isključivanje režima** briše sve pohranjene tokene za osvježavanje. Odjava, promjena lozinke i kraj sesije također ih brišu. Zapis koji je istekao se uklanja prilikom sljedećeg pisanja sesije ili planiranog čišćenja (svakih 6 sati), što god nastupi prije.
- **Promjena `oidcIssuer` ili `oidcClientId`** završava pogođene sesije prilikom njihove sljedeće provjere. Token se nikada ne šalje novom provajderu.
- **Promjena upravljačke lozinke** iz OIDC sesije odjavljuje i taj pretraživač. Mora se ponovo prijaviti preko provajdera.
- **Odjava je lokalna.** Briše pohranjeni token, ali ga ne opoziva kod provajdera.
- **Sigurnosne kopije.** Potpuna sigurnosna kopija baze podataka sadrži šifrirane tokene, kao i druge pohranjene vjerodajnice. JSON dio izvoza ne.

#### Opciona TOTP dvofaktorska prijava (#16619)

Prijavljen iz Postavke → Security; isključen dok ga operater ne uključi (`src/server/auth/dashboardMfa.ts`).

- **Šta pokriva:** login lozinke (`POST /api/auth/login`, kojem je tada potreban `POST /api/auth/mfa/verify`) i `omniroute connect` (`POST /api/cli/connect`, koji odbija razmjenu samo lozinke i uzima kod kao `totp`).
- **Šta ne pokriva:** OIDC / SSO prijava (`/api/auth/oidc/callback`) ne traži OmniRoute TOTP. Oslanja se na drugi faktor provajdera identiteta, tako da nametnite MFA u IdP ako je OIDC omogućen.
- **Oporavak** (izgubljeni uređaj, nema preostalih kodova za oporavak ili faktor koji se više ne može provjeriti, na primjer nakon promjene `STORAGE_ENCRYPTION_KEY` ):
  1. Ponovo pokrenite server sa `OMNIROUTE_DISABLE_MFA=true`.
  2. Na samom hostu (loopback peer i loopback `Host`, kao što je `http://localhost:20128`), prijavite se sa lozinkom. Drugi faktor je preskočen samo za to porijeklo; svakom drugom porijeklu je i dalje potreban kod.
  3. U Settings → Security → Disable, unesite lozinku i ostavite kod prazan. `POST /api/auth/mfa/disable` prihvata tijelo bez `code` samo dok je varijabla postavljena i zahtjev dolazi od hosta; i dalje zahtijeva sesiju kontrolne ploče i trenutnu lozinku, a revidira se kao `auth.mfa.disabled` sa `secondFactor: "recovery_switch"`.
  4. Poništite `OMNIROUTE_DISABLE_MFA`, ponovo pokrenite i ponovo se prijavite ako je potrebno.

## Rute Classes

`src/server/authz/types.ts` definira tri klase; svaka ruta koja se ne može klasificirati deterministički se vraća na `MANAGEMENT`.

| Klasa        | Opis                                                                                                                                                           | Potreban je autoritet                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `PUBLIC`     | Eksplicitno sigurne rute — login, logout, status, health, inboarding bootstrap.                                                                                | Nema                                                                           |
| `CLIENT_API` | Krajnje točke koje poslužuju model — `/api/v1/*`, `/api/v1beta/*`, plus aliasi `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Ključ nosioca kada je omogućena efektivna zastavica `REQUIRE_API_KEY` funkcije |
| `MANAGEMENT` | Stranice nadzorne ploče, postavke, dobavljači, ključevi, administratorske i dijagnostičke krajnje tačke.                                                       | Sesija nadzorne ploče OR Nosilac sa `manage` opsegom                           |

Nekoliko `MANAGEMENT` akcija je** samo za operatera** : `manage` ključ nije dovoljan. Izvoz pohranjenih vjerodajnica (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), vraćanje sigurnosne kopije preko živih podataka (`POST /api/db-backups/import` uključujući `dryRun=true`, `POST /api/db-backups` restauracija po id-u, `POST /api/settings/import-json`), uništavanje tačaka vraćanja (`DELETE /api/db-backups` cleanup i `PATCH /api/db-backups` jer zadržavanje koje traje pokreće automatsko odstranjivanje nakon svake sigurnosne kopije), zahtijevaju sesiju dashql lokalne CLI. Izdavanje tokena za sinhronizaciju (`POST /api/sync/tokens`) i kovanje `admin` CLI pristupnog tokena (`POST /api/cli/tokens`) zahtijevaju sesiju nadzorne ploče ili lokalni CLI subjekt u svakom načinu prijave. API ključevi bilo kojeg opsega i `oma_` pristupni tokeni nisu akreditivi operatera: oni dobijaju `403` kad god je potreban. Provjera živi u `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Promjena postavki za prijavu je također samo za operatera: `POST /api/settings/require-login` (postavite lozinku za upravljanje / uključite `requireLogin`) prihvata samo one vjerodajnice nakon što lozinka postoji — prozor za pokretanje pri prvom pokretanju (još nema lozinke) je nepromijenjen — i sesija nadzorne ploče mora poslati `currentPassword` da zamijeni lozinku ili da isključi prijavu (`403` je pogrešan ili pogrešan `settings.update_failed`). Lokalni CLI i instanca s onemogućenom prijavom zadržavaju putanju za oporavak i mogu postaviti lozinku bez nje, budući da su oba vezana za host koji posjeduje direktorij podataka.

Nova lozinka završava sesije kontrolne table i tokeni za sinhronizaciju izdati prije nje. Vraćanje starije rezervne kopije vraća lozinku, sesije i tokene za sinhronizaciju onakvima kakvi su bili kada je napravljena.

## Pipeline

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

Pouzdana interna zaglavlja (definirana u `src/server/authz/headers.ts`) su** skinut sa dolaznih zahtjeva** prije klasifikacije — klijenti ne mogu unaprijed popuniti `x-omniroute-auth-*` da bi oponašali subjekt.

### Politički ugovori

Svaka klasa rute ima politiku u `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — uvijek vraća `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — izdvaja nosioca, potvrđuje preko `validateApiKey()`. Prelazi na anonimno samo kada je deaktivirana zastavica `REQUIRE_API_KEY` funkcije onemogućena. Efektivna zastavica se rješava kroz `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) tako da zastavice karakteristika kontrolne table i varijable okruženja dosljedno upravljaju `/api/v1/*`, `/api/v1beta/*` i aliasima; neuspjeh razrješavača zatvoren. Dozvoljava zahtjeve sesije nadzorne ploče na klijentskim API rutama (uključujući `/api/v1/models`, koji koristi katalog modela nadzorne ploče). Kada je Entra ID SSO omogućen, nosilac koji je strukturno Entra token (tri base64url segmenta, `RS*` alg, `kid`) upravlja SSO grana** prije** `validateApiKey()` i njegova presuda je konačna — nikada ne pada na putanju API-ključa ili granu degradiranja u anonimnu, tako da prekid provajdera identiteta ne može postati otvoreni pristup. Statični API ključevi nisu pogođeni. Vidi [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — prihvata sesiju kontrolne table, interne zahteve za sinhronizaciju modela (uparene sa `/api/providers/[name]/(sync-models|models)`) ili u potpunosti preskače ako `isAuthRequired()` vrati netačno. Vraća 403 (`AUTH_001`) kada je token nosioca prisutan, ali nevažeći, 401 u suprotnom. Također provodi nivoe čuvanja rute (LOCAL_ONLY / ALWAYS_PROTECTED) prije bilo koje grane auth — vidi [Slojeve zaštite rute](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY stazama u `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (danas: `/api/mcp/`) može se pristupiti iz bez povratne petlje kada ključ nosioca nosi `manage`/`admin` opseg ili uski `mcp:connect` opseg (`hasMcpConnectOrManageScope`), ili sa autentifikovanom sesijom kontrolne table; sve ostale LOCAL_ONLY staze ostaju striktne petlje bez obzira na opseg.

Uspješna politika vraća `AuthSubject` sa `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Nizvodni rukovaoci ga mogu pročitati preko `assertAuth(request, "CLIENT_API")` u `src/server/authz/assertAuth.ts` umjesto ponovnog pokretanja auth logike.

## Lista javnih ruta

`src/shared/constants/publicApiRoutes.ts` je eksplicitna lista dozvoljenih:

Lista je podijeljena** oblik** , a podjela je nosiva (GHSA-74g9-q8f6-793h): prefiks se podudara sa `startsWith()`, tako da također odgovara svakoj susjednoj putanji koja dijeli svoje vodeće znakove. `/api/usage/om-usage` kao prefiks označen `/api/usage/om-usage<anything>` PUBLIC, a Next to rješava u `/api/usage/[connectionId]` — rukovatelj bez vlastite auth.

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

Rute samo za čitanje su javne** samo** za sigurne metode. Napomena: `classifyRoute()` isključuje `/api/v1/*` i `/api/v1beta/*` iz PUBLIC padajućeg — oni su uvijek `CLIENT_API` tako da se politika nosioca ključa i dalje primjenjuje.

## Dodavanje nove rute

### Obrazac 1 — Javni klijentski API krajnja tačka (Bearer-auth)

Rute pod `/api/v1/` i `/api/v1beta/` se automatski klasifikuju kao `CLIENT_API`. Middleware sprovodi Bearer provjeru; rukovaoci ruta ne moraju to ponovo raditi, ali mogu pročitati subjekat ako je korisno.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logika rukovaoca
}
```

### Obrazac 2 — Upravljačka krajnja tačka (sesija ili Bearer + manage)

Koristite `requireManagementAuth()` iz `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logika rukovaoca
}
```

`requireManagementAuth()` vraća `null` u slučaju uspjeha ili JSON grešku `Response`:

- 401 `AUTH_001` "Authentication required" — uopšte nema akreditiva
- 403 — nevažeći Bearer **ili** Bearer je prisutan, ali ključ nema `manage` / `admin` opseg (scope)

`hasManageScope(scopes)` vraća true za `"manage"` ili `"admin"`.

### Obrazac 3 — Dodavanje na javnu listu dozvoljenih (allowlist)

Odaberite skup prema obliku, a ne prema pogodnosti. Jedna ruta ide u `PUBLIC_API_ROUTES_EXACT` (ili `PUBLIC_READONLY_CORS_API_ROUTES` samo za GET); samo autentično podstablo ide u `PUBLIC_API_ROUTE_PREFIXES`, i ono **mora završavati sa `/`**. Stavljanje pojedinačne rute u listu prefiksa takođe objavljuje svaku susjednu putanju koja dijeli iste početne znakove — uključujući i srodne dinamičke segmente dodate kasnije (GHSA-74g9-q8f6-793h). Ažurirajte jedinične testove u `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` i `tests/unit/authz/classify.test.ts`.

## Opsegovi

Tri imenska prostora. Svaki čekker čita samo svoje nizove. Uporedo, uključujući zašto `manage` ne uspijeva `scopeMatches` za `read:compression` i zašto `read` pristupni token ne može `PATCH /api/keys/{id}`, je [Tri scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API ključevi nose `scopes` niz (pohranjen kao JSON u `api_keys.scopes`, vidi `src/lib/db/apiKeys.ts`).

### Djelokrug upravljanja

- `manage` / `admin` — `hasManageScope`. Pristup nosiocu upravljanju API rutama.
- `mcp:connect`, `self:usage`, `self:account-quota`, i `policy:bypass-provider-quota` su aditivni opsezi preciznog podudaranja. Oni sede ispred `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` otvara samo `/api/mcp/` izrezivanje bez petlje.

### MCP alata

Katalog i pravila podudaranja (identičan niz, ili odobreni opseg koji se završava na `*`): [MCP opseg alata](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` u `src/shared/constants/mcpScopes.ts` je originalni podskup, a ne cijeli katalog. Provedba se pokreće u `open-sse/mcp-server/scopeEnforcement.ts` nakon što `resolveCallerScopeContext()` razriješi opsege iz informacija MCP auth, metapodataka zahtjeva ili `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ga uključuje globalno (podrazumevano `false`), ali se uvek primenjuje za HTTP/SSE pozivaoca čijem API ključu nedostaje `manage`/`admin` (pogledajte `shouldForceScopeEnforcement()` u `open-sse/mcp-server/scopeEnforcement.ts`), bez obzira na oznaku.

### Opsezi tokena pristupa

`read` / `write` / `admin` na `oma_live_…` tokenima, rangirani po `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Ovaj rang se odnosi samo na akreditive tokena za pristup. Pogledajte [Autentifikacija upravljanja](../guides/MANAGEMENT-AUTH.md).

## Potreban preklop za autentifikaciju

`isAuthRequired()` u `src/shared/utils/apiAuth.ts` odlučuje da li** bilo koji** auth se provodi za zahtjev:

- `settings.requireLogin === false` → auth je globalno onemogućen, osim za uvijek zaštićeni nivo (pogledajte [Slojevi zaštite rute](../security/ROUTE_GUARD_TIERS.md) ) i pozive koji predaju vjerodajnice koje prihvaća, a za koje je potreban isti vjerodajnik kao kod prijave: izdavanje tokena za sinhronizaciju, kovanje CLI pristupnih tokena u bilo kojem opsegu i kreiranje API scope-a za dodjelu `manage`-a za `admin` ključ, ili regeneraciju ili otkrivanje takvog ključa (`requireCredentialForManagementScopedKey()` u `src/lib/api/requireManagementAuth.ts`). Ključevi samo za zaključivanje ostaju otvoreni. Pisanje zaštićene zastavice funkcije (`REQUIRE_API_KEY`, druge sigurnosne zastavice i SSRF / TLS / MCP-scope / sandbox zastavice navedene u [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) i spremanje postavki PII maskiranja (`PUT /api/settings/pii`) također zahtijevaju vjerodajnice.
- Lozinka nije konfigurisana** i** no `INITIAL_PASSWORD` env var → režim pokretanja dozvoljava čarobnjaka za uključivanje i zahtjeve za povratnu petlju, ali izloženi mrežni zahtjevi i dalje trebaju vjerodajnice. Izuzetak: pisanje zaštićene zastavice funkcije i spremanje postavki PII maskiranja (`PUT /api/settings/pii`) zahtijevaju vjerodajnicu čak i iz povratne petlje, tako da povratna petlja sama po sebi nije dovoljna.
- Bilo koja DB greška → se ne zatvara (sigurno po zadanom).

Klijentsko provođenje API ključa koristi `isRequireApiKeyEnabled()` u `src/shared/utils/featureFlags.ts`, a ne direktno `process.env.REQUIRE_API_KEY` čitanje. Ovo je važno za raspoređene instance: prebacivanje `REQUIRE_API_KEY` na Dashboard → Feature Flags pohranjuje DB nadjačavanje i odmah utiče na `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` i druge provjere klijent-API auth koji dijele ovaj pomoćnik. Ako se skladište zastavica funkcija ne može pročitati, klijent API auth se ne zatvara i zahtijeva ključ.

## Promjena koja prekida kompatibilnost — v3.8.0

Krajnje tačke `/api/v1/agents/tasks/*` i `/api/resilience/model-cooldowns` **sada zahtijevaju upravljačku autorizaciju** (commit `588a0333`). Klijenti koji su prethodno slali normalan API ključ bez `manage` opsega dobijaju `403`. Migracija: ili dodijelite ključu `manage` opseg na kontrolnoj tabli API ključeva, ili koristite prijavljenu sesiju kontrolne table.

## Promjena ponašanja — v3.8.2

`/api/mcp/*` (udaljeni MCP server) je i dalje LOCAL_ONLY po zadanim postavkama, ali sada prihvata non-loopback zahtjeve kada `Authorization: Bearer <api-key>` zaglavlje nosi `manage` opseg. Izuzetak je eksplicitno ograničen po putanji putem `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` u `src/server/authz/routeGuard.ts`; sestrinski LOCAL_ONLY prefiks `/api/cli-tools/runtime/*` namjerno NIJE moguće zaobići jer može pokrenuti proizvoljne podprocese. Anonimni zahtjevi prema `/api/mcp/*` sa non-loopback adresa i dalje vraćaju `403 LOCAL_ONLY` — zadana vrijednost za bilo koju novu LOCAL_ONLY putanju ostaje strogi loopback. Pogledajte [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testiranje

- Jedinični testovi: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Javna lista dozvoljenih (allowlist): `tests/unit/public-api-routes.test.ts`.
- Pokretanje fokusiranog testa: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Otklanjanje grešaka

Cjevovod uvijek označava odgovore sa:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Za provjerene zahtjeve, zaglavlja zahtjeva uzvodno (na strani rukovatelja) također uključuju:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Koristite `assertAuth(req, expectedClass)` unutar rukovaoca — on baca `AuthzAssertionError` sa kodom `AUTHZ_NOT_INITIALIZED` ako je međuverzija zaobiđena (korisno za hvatanje regresije konfiguracije u testovima).

## Pogledajte također

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — oznaka autentifikacije po krajnjoj tački
- [COMPLIANCE.md](../security/COMPLIANCE.md) — zapisnik revizije za događaje autentifikacije
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tri prostora imena opsega i MCP katalog opsega alata
- Izvor: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

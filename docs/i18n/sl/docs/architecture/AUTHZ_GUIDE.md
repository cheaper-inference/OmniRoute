# Authorization Guide (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Vir resnice:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute ima avtorizacijski cevovod, ki upošteva pot, ki zapre vsako zahtevo API. Klasifikacija je** deterministični** in** neuspešno zaprto** — vse, česar ni mogoče klasificirati, konča kot `MANAGEMENT` in zahteva žeton seje ali stopnje upravljanja. Na tej strani je razložen model za inženirje, ki vzdržujejo poti ali načrtujejo nove končne točke.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Vir: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dva načina avtorizacije

### 1. ključ API (nosilec)

Uporablja se za odjemalca OpenAI/Anthropic/Gemini-compatible APIs in nekaj upravljalnih poti, ko ima ključ obseg `manage`.

```
Authorization: Bearer <api-key>
```

Preverjeno z `isValidApiKey()` / `extractApiKey()` v `src/sse/services/auth.ts` in ponovno izvoženo prek `src/shared/utils/apiAuth.ts`. Validator sprejema tudi spremenljivke `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env kot trajne prehodne ključe (težava #1350).

### 2. Seja nadzorne plošče (piškotek auth_token )

Za strani nadzorne plošče in skrbniške operacije.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Piškotek je seja samo, ko JWT preveri** in** nosi `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Vsak uporabnik piškotka (varulnik poti nadzorne plošče (`isDashboardSessionAuthenticated()`), osveževanje cevovoda authz, rokovanje WebSocket, strežnik v živo, `/api/settings/require-login`, `/api/auth/status`) gre skozi tega pomočnika. Drugi JWTs podpisani z `JWT_SECRET` obstajajo — prehod Cursor CLI žetone `iss "omniroute" / aud "cursor-cli"` za imetnike ključev — in nikoli niso seje (#13298).

Preverjeno z `isDashboardSessionAuthenticated()` v `src/shared/utils/apiAuth.ts`. Cevovod samodejno osveži JWT, ko ima v 30-dnevni življenjski dobi manj kot 7 dni.

Seja se lahko konča tudi pred iztekom 30 dni, ker gre vsak minter skozi `mintDashboardSessionToken` (čas izdaje `iat` in id `jti`) in preveritelj preveri dve nastavitvi: `sessionsValidAfter`, nastavljeno s spremembo gesla, tako da vsaka seja, izdana preden preneha preverjati (brskalnik, ki je spremenil geslo, dobi nov piškotek), in `revokedDashboardSessions`, ki mu `POST /api/auth/logout` doda `jti` odjavljene seje. Seje, kovane s starejšo izdajo, ne nosijo nobenega zahtevka in ostanejo veljavne do prve spremembe gesla. Če nastavitev ni mogoče prebrati, seja ni zaupanja vredna.

Nekatere poti upravljanja so sprejemljive** bodisi** način: piškotek OR `Bearer <key>`, ko ima ključ API obseg `manage` (ali `admin`). To je tisto, kar omogoča potek dela "nastavljiv prek klicev API ", dodan v različici 3.8.

#### Izbirna prijavna vrata OIDC (#6973)

Skrbniška prijava na nadzorno ploščo podpira tudi** privolitev** OIDC (OpenID Connect) teče poleg privzetega gesla prijava — gesla prijava ni nikoli odstranjena, le dopolnjena:

- Onemogočeno, razen če `settings.oidcEnabled === true`** in** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` so vsi konfigurirani (Nastavitve → Auth). `GET /api/auth/oidc/login` sicer vrne `400`.
- `GET /api/auth/oidc/login` odkrije `authorization_endpoint` iz izdajateljevega `/.well-known/openid-configuration` (vrne se na `<issuer>/authorize`), zgradi preusmeritev URI iz dohodne zahteve (`x-forwarded-proto` -aware) in preusmeri na IdP z naključnim `state` shranjenim v piškotku `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` potrdi `state`, izmenja avtorizacijsko kodo in preveri podpis žetona ID prek JWKS izdajatelja (`jose` `createRemoteJWKSet`, predpomnjeno na JWKS URI) s preverjanji `issuer`/`audience`. Za dostop do nadzorne plošče je potreben neprazen seznam `oidcAllowedSubjects`, pravilnik `oidcAdmissionClaim` ali oboje. Seznam zadev se ujema `sub` ali `email` samo, če `email_verified === true`. Izbirni pravilnik zahtevka uporablja pot zahtevka ID-žetona, ločeno s pikami (na primer `realm_access.roles`) in niz sprejetih vrednosti; razrešen zahtevek mora biti niz nizov, ki vsebuje vsaj eno sprejeto vrednost. Če sta konfigurirana oba pravilnika, morata prestati oba. zahtevki Missing/malformed se ne zaprejo in brez katerega koli pravilnika povratni klic zavrne prijavo (`not_configured`). Obstoječe konfiguracije samo za predmet ostajajo nespremenjene.
- Keycloak običajno preslika vloge področja v žetone dostopa, ne nujno v žetone ID. Če želite zahtevati vlogo področja `admin`, konfigurirajte preslikavo protokola za tega odjemalca, ki vključuje `realm_access.roles` v** žeton ID** , nato nastavite `oidcAdmissionClaim` na `{ "path": "realm_access.roles", "values": ["admin"] }`. Preverite dejanski zahtevek za ID-žeton za tega odjemalca, preden omogočite sprejem samo za vlogo; aplikacija ne bere vlog žetona za dostop. Zavrnitev žetona na strani IdP lahko dopolni, vendar ne nadomesti tega preverjanja na strani aplikacije.
- Ob uspehu kuje isti 30-dnevni `auth_token` JWT težave pri prijavi z geslom (`src/app/api/auth/login/route.ts`) in zahtevek `oidc: true`, ki označuje, kako je bila seja odprta. Preostali del cevovoda seje na nadzorni plošči (samodejno osveževanje, zastavice za piškotke) je nespremenjen — OIDC nadomesti le način, kako se piškotek kuje, ne pa tega, kar odobri. Privzeto spremembe IdP roles/groups ne razveljavijo obstoječih sej OmniRoute ; odjava, rotacija gesel ali potek seje še vedno določajo njihovo življenjsko dobo. Če želite to spremeniti, glejte [ponovno preverjanje seje OIDC](#oidc-session-revalidation).
- Vsaka nastavitev `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) je v `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` odgovarja `400 PASSWORD_REQUIRED` razen če telo nosi geslo za upravljanje kot `currentPassword` (`401 PASSWORD_MISMATCH` če je napačno). `oidcDisablePasswordLogin` zavrne geslo _login_ (`POST /api/auth/login`), vendar obdrži shranjeno zgoščeno vrednost gesla, ponovna avtorizacija pa še vedno preverja `currentPassword` glede na to.
- `corsOrigins` in `bruteForceProtection` sta tudi v `SECURITY_IMPACTING_SETTINGS_KEYS` : zrahljanje enega ali drugega oslabi obrambo za prijavo, tako da uporabita isto ponovno preverjanje `currentPassword` (to zahteva zavihek Varnost), uvoz JSON pa ju izpusti.
- Vsak ključ varnostne politike — vnosi `SECURITY_IMPACTING_SETTINGS_KEYS`, vsak ključ `oidc*` in stanje seje nadzorne plošče — so** samo za operaterja** na `PATCH /api/settings`: ključ API z obsegom upravljanja ali žeton dostopa `oma_` je zavrnjen z `403` tudi če pošlje pravi `currentPassword`, in zavrnitev je revidirana kot `settings.update_failed` z `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` v `src/lib/api/operatorCredential.ts`). Običajne nastavitve (tema, nastavitve zaslona) ostanejo zapisljive za ključ `manage` ali žeton za dostop `admin`. Vsaka mutacija samega `/api/settings` (in `/api/settings/require-login`) potrebuje tudi obseg žetona dostopa `admin` (`ADMIN_MUTATION_EXACT_PATHS` v `src/server/authz/accessScopes.ts`, natančno ujemanje poti); `GET` ostane `read`, druge podpoti `/api/settings/*` (posredniki, privzete kombinacije, vzdevki modela, stiskanje, čiščenje ...) ohranjajo obseg `write`, ki ga izpelje metoda, razen posrednika, ki dobi nov naslov in obdrži svojo shranjeno poverilnico (`src/lib/api/savedCredentialAddress.ts`), ki potrebuje `admin`.
- `POST /api/settings/import-json` preskoči to ponovno avtificiranje, zato pred pisanjem izpusti vse ključe v `IMPORT_STRIPPED_SETTINGS_KEYS` (ista datoteka): geslo in `currentPassword`, vsak vnos `SECURITY_IMPACTING_SETTINGS_KEYS` in stanje seje nadzorne plošče (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Uvoz starejše varnostne kopije torej ne more oživiti seje, ki jo je sprememba gesla ali odjava že končala.

#### ponovno preverjanje seje OIDC

`oidcSessionRevalidationMinutes` (privzeto `0` = izklopljeno, največ `1440`) poskrbi, da OmniRoute znova vpraša ponudnika identitete, ali se lahko nadaljuje seja nadzorne plošče OIDC. `15` je razumen začetek. Nastavite z `PATCH /api/settings`. Potrebuje `STORAGE_ENCRYPTION_KEY`; brez enega zahteva ne uspe z `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. To ne vpliva na seje z geslom in geslom ter žetone OIDC na `/v1/*`.

**Kako deluje.** Ob prijavi je žeton za osvežitev shranjen na strežniku šifriran v zapisu te seje. Nikoli se ne shrani v piškotek, dnevnik ali odgovor API. Ko interval mine, naslednja zahteva osebe, ki uporablja nadzorno ploščo, sproži standardni klic `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Vzporedne zahteve si delijo en klic, pred nadaljevanjem seje pa se shrani obrnjeni žeton za osvežitev.

| Odgovor ponudnika                                                                                             | Rezultat                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Uspeh, z žetonom ID za isti `iss` in `sub`, ki prestane pravila za sprejem                                    | Seja se nadaljuje                                                                                                                                                       |
| Uspeh brez žetona ID                                                                                          | Seja se nadaljuje, če se trenutni seznam dovoljenih še vedno ujema z zadevo ali preverjenim e-poštnim naslovom, shranjenim ob prijavi;** vloge se ne preverjajo znova** |
| Neveljaven žeton ID, drug uporabnik ali uporabnik, ki ne opravi več vstopa                                    | Seja se konča                                                                                                                                                           |
| `invalid_grant`                                                                                               | Seja se konča                                                                                                                                                           |
| Časovna omejitev, omrežna napaka, 5xx ali druga napaka, kot je `invalid_client` (napačna skrivnost odjemalca) | Ponovni poskus vsako minuto; seja se konča po nadaljnjih 10 minutah                                                                                                     |

Končana seja je zavrnjena povsod, kjer je piškotek sprejet, in je revidirana kot `auth.oidc.session_ended` z `reason` in `sessionFingerprint`. Ko sprememba nastavitev konča več sej hkrati, ena vrstica nosi njihov `count` namesto prstnega odtisa.

**Zakasnitev preklica.** Uporabnik, odstranjen pri ponudniku, lahko nadzorno ploščo uporablja do naslednjega preverjanja, torej do intervala. Če ponudnik ni dosegljiv ali zavihek samo poziva, je omejitev interval plus 10 minut. Običajna življenjska doba seje še vedno velja: ta način lahko samo konča sejo prej.

**Omejitve in stranski učinki:**

- **Potreben je žeton za osvežitev.** Če ponudnik ne vrne nobenega, prijava z `oidc_error=no_refresh_token` ne uspe, namesto da bi odprla sejo, ki je ni mogoče preveriti. Nekateri ponudniki potrebujejo `offline_access` v `oidcScopes`. Takšen žeton lahko preživi ponudnikovo lastno sejo SSO, zato odjava tam morda ne bo končala seje OmniRoute. Nastavite `oidcSessionRevalidationMinutes` krajši od življenjske dobe žetona osveževanja ponudnika; drugače se vsako preverjanje sreča s potečenim žetonom in konča sejo.
- **Vloge potrebujejo osvežen žeton ID.** OpenID Connect ponudniku omogoča, da ga izpusti. Nato se konec odobritve še vedno preveri in trenutni seznam dovoljenih subject/verified-email se uporabi za zadevo in preverjen e-poštni naslov, shranjen ob prijavi, vendar odstranjena vloga ni opažena. Osvežen žeton ID, ki nima zahtevka ali preverjenega e-poštnega naslova, ki ga bere vaše pravilo za sprejem, ga ne prenese in seja se konča.
- **Nedejavni zavihki.** Osvežitev lahko šteje kot aktivnost pri ponudniku. Samo odpiranje strani ali zahteve v eni minuti po vnosu kazalca ali tipkovnice jo sproži. Nadzorna plošča signalizira vnos s kratkotrajnim piškotkom `omniroute_active`, ki ne podeli ničesar. Zavihek, ki ostane odprt, še naprej izvaja anketo, vendar je zavrnjen po intervalu plus 10 minut. Ko se oseba vrne, se opravi preverjanje in seja nadaljuje, če je uspešna. Po neuspešnem preverjanju je ta rok dokončen.
- **Vklop načina** konča obstoječe seje OIDC, ker nimajo shranjenega žetona za osvežitev. Seje, ki jih odpre izdaja brez te funkcije, nimajo oznake `oidc` in jih ni mogoče ločiti od sej z geslom: trajajo do odjave, spremembe gesla ali poteka. Medtem ko je ena še vedno v uporabi, drsna obnova seje premakne njen potek naprej, razen če `DASHBOARD_SESSION_MAX_AGE_HOURS` nastavi krajšo absolutno mejo. Spremenite geslo za upravljanje, da jih takoj končate. Vklop načina je zavrnjen, medtem ko je prijava z geslom onemogočena, ker se obstoječe seje OIDC končajo in bi bila naslednja prijava odvisna od ponudnika, ki bi vrnil žeton za osvežitev.
- **Izklop načina** izbriše vse shranjene žetone osveževanja. Odjava, sprememba gesla in konec seje jih tudi izbrišejo. Zapis, ki je potekel, se odstrani pri pisanju ali načrtovanem čiščenju naslednje seje (vsakih 6 ur), kar nastopi prej.
- **Spreminjanje `oidcIssuer` ali `oidcClientId`** konča prizadete seje ob naslednjem preverjanju. Žeton se nikoli ne pošlje novemu ponudniku.
- **Spreminjanje gesla za upravljanje** iz seje OIDC odjavi tudi ta brskalnik. Ponovno se mora prijaviti prek ponudnika.
- **Odjava je lokalna.** Izbriše shranjeni žeton, vendar ga pri ponudniku ne prekliče.
- **Varnostne kopije.** Popolna varnostna kopija baze podatkov vsebuje šifrirane žetone, tako kot druge shranjene poverilnice. Del izvoza JSON ne.

#### Izbirna dvofaktorska prijava TOTP (#16619)

Vpisan v nastavitvah Varnost → ; izklopljen, dokler ga operater ne vklopi (`src/server/auth/dashboardMfa.ts`).

- **Kaj zajema:** prijava z geslom (`POST /api/auth/login`, ki nato potrebuje `POST /api/auth/mfa/verify`) in `omniroute connect` (`POST /api/cli/connect`, ki zavrne izmenjavo samo z geslom in vzame kodo kot `totp`).
- **Kaj ne zajema:** OIDC / SSO prijava (`/api/auth/oidc/callback`) ne zahteva OmniRoute TOTP. Zanaša se na drugi faktor ponudnika identitete, zato uveljavite MFA v IdP, če je OIDC omogočen.
- **Okrevanje** (izgubljena naprava, brez preostalih obnovitvenih kod ali faktor, ki ga ni več mogoče preveriti, na primer po spremembi `STORAGE_ENCRYPTION_KEY` ):
  1. Ponovno zaženite strežnik z `OMNIROUTE_DISABLE_MFA=true`.
  2. Na samem gostitelju (vrstnik s povratno zanko in povratna `Host`, kot je `http://localhost:20128`), se prijavite z geslom. Drugi faktor je preskočen samo za ta izvor; vsak drug izvor še vedno potrebuje kodo.
  3. V Settings → Security → Disable vnesite geslo in pustite kodo prazno. `POST /api/auth/mfa/disable` sprejme telo brez `code` le, ko je spremenljivka nastavljena in zahteva prihaja od gostitelja; še vedno zahteva sejo nadzorne plošče in trenutno geslo ter se revidira kot `auth.mfa.disabled` z `secondFactor: "recovery_switch"`.
  4. Odstranite nastavitev `OMNIROUTE_DISABLE_MFA`, znova zaženite in se po potrebi znova včlanite.

## Razredi poti

`src/server/authz/types.ts` definira tri razrede; vsaka pot, ki je ni mogoče deterministično klasificirati, se vrne v `MANAGEMENT`.

| Razred       | Opis                                                                                                                                                         | Zahtevana avtorizacija                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `PUBLIC`     | Eksplicitno varne poti — prijava, odjava, status, zdravje, onboarding bootstrap.                                                                             | Noben                                                                          |
| `CLIENT_API` | Končne točke, ki strežejo model — `/api/v1/*`, `/api/v1beta/*`, plus vzdevki `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Ključ nosilca, ko je omogočena zastavica učinkovite funkcije `REQUIRE_API_KEY` |
| `MANAGEMENT` | Strani nadzorne plošče, nastavitve, ponudniki, ključi, skrbniške in diagnostične končne točke.                                                               | Nosilec OR nadzorne plošče z obsegom `manage`                                  |

Nekaj dejanj `MANAGEMENT` je** samo za operaterja** : ključ `manage` ni dovolj. Izvoz shranjenih poverilnic (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), obnovitev varnostne kopije preko podatkov v živo (`POST /api/db-backups/import` vključno `dryRun=true`, `POST /api/db-backups` obnovitev z id-jem, `POST /api/settings/import-json`), uničenje obnovitvenih točk ( čiščenje `DELETE /api/db-backups` in `PATCH /api/db-backups` ker ohranjanje, ki ga ohranja, poganja samodejno obrezovanje po vsaki varnostni kopiji) zahtevajo sejo na nadzorni plošči, lokalni subjekt CLI ali onemogočeno prijavo. Izdajanje žetona za sinhronizacijo (`POST /api/sync/tokens`) in kovanje žetona dostopa `admin` CLI (`POST /api/cli/tokens`) zahtevata sejo nadzorne plošče ali lokalni subjekt CLI v vsakem načinu prijave. ključi API katerega koli obsega in žetoni dostopa `oma_` niso poverilnice operaterja: dobijo `403` kadar koli se zahteva. Ček živi v `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Spreminjanje nastavitev za prijavo je prav tako samo za operaterja: `POST /api/settings/require-login` (nastavite geslo za upravljanje / preklopite `requireLogin`) sprejme samo tiste poverilnice, ko geslo obstaja — okno zagona ob prvem zagonu (še ni gesla) je nespremenjeno — in seja na nadzorni plošči mora poslati `currentPassword` za zamenjavo gesla ali za izklop prijave (`403` če manjka ali je napačno, pregledano kot `settings.update_failed`). Lokalni CLI in primerek z onemogočeno prijavo ohranita obnovitveno pot in lahko nastavita geslo brez nje, saj sta oba vezana na gostitelja, ki ima v lasti podatkovni imenik.

Novo geslo konča seje nadzorne plošče in sinhronizacijske žetone, izdane pred njim. Obnovitev starejše varnostne kopije povrne geslo, seje in sinhronizacijske žetone, kakršni so bili, ko so bili narejeni.

## Cevovod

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

Zaupanja vredne notranje glave (definirane v `src/server/authz/headers.ts`) so** izločen iz dohodnih zahtev** pred klasifikacijo odjemalci — ne morejo vnaprej zapolniti `x-omniroute-auth-*`, da bi oponašali subjekt.

### Zavarovalne pogodbe

Vsak razred poti ima pravilnik v `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — vedno vrne `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — izvleče nosilca, potrdi prek `validateApiKey()`. Preide v anonimno samo, če je zastavica učinkovite funkcije `REQUIRE_API_KEY` onemogočena. Učinkovita zastavica se razreši prek `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), tako da zastavice funkcij nadzorne plošče in spremenljivke okolja dosledno urejajo `/api/v1/*`, `/api/v1beta/*` in vzdevke; napake razreševalnika se ne zaprejo. Omogoča zahteve za sejo nadzorne plošče na odjemalskih poteh API (vključno z `/api/v1/models`, ki ga uporablja katalog modelov nadzorne plošče). Ko je Entra ID SSO omogočen, nosilec, ki je strukturno žeton Entra (trije segmenti base64url, `RS*` alg, `kid`), obravnava veja SSO** prej** `validateApiKey()` in njegova razsodba je dokončna — nikoli ne pade skozi pot ključa API-ja ali vejo degrade-to-anonymous, tako da izpad ponudnika identitete ne more postati odprt dostop. Statični ključi API niso prizadeti. Glejte [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — sprejme sejo nadzorne plošče, notranje zahteve za sinhronizacijo modela (ujemajo se z `/api/providers/[name]/(sync-models|models)`) ali v celoti preskoči, če `isAuthRequired()` vrne false. Vrne 403 (`AUTH_001`), če je nosilni žeton prisoten, vendar neveljaven, 401 sicer. Prav tako uveljavlja stopnje zaščite poti (LOCAL_ONLY / ALWAYS_PROTECTED) pred katero koli vejo avtorizacije — glejte [Stopnje zaščite poti](../security/ROUTE_GUARD_TIERS.md). do poti LOCAL_ONLY v `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (danes: `/api/mcp/`) je mogoče dostopati brez povratne zanke, ko nosilni ključ nosi obseg `manage`/`admin` ali ozek obseg `mcp:connect` (`hasMcpConnectOrManageScope`) ali s preverjeno sejo nadzorne plošče; vse druge poti LOCAL_ONLY ostanejo s strogo povratno zanko ne glede na obseg.

Uspešen pravilnik vrne `AuthSubject` z `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Nadaljnji obdelovalci ga lahko preberejo prek `assertAuth(request, "CLIENT_API")` v `src/server/authz/assertAuth.ts` namesto ponovnega zagona auth logike.

## Seznam javnih poti

`src/shared/constants/publicApiRoutes.ts` je eksplicitni dovoljeni seznam:

Seznam je razdeljen na** oblika** , in delitev je nosilna (GHSA-74g9-q8f6-793h): predpona se ujema z `startsWith()`, tako da se ujema tudi z vsako sosednjo potjo, ki si deli vodilne znake. `/api/usage/om-usage` kot predpono z oznako `/api/usage/om-usage<anything>` PUBLIC in Next to razreši v `/api/usage/[connectionId]` — obravnavo brez lastne avtorizacije.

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

Poti samo za branje so javne** samo** za varne metode. Opomba: `classifyRoute()` izključuje `/api/v1/*` in `/api/v1beta/*` iz padajočega — PUBLIC, ki sta vedno `CLIENT_API` tako da pravilnik o nosilnem ključu še vedno velja.

## Dodajanje nove poti

### Vzorec 1 — Javna končna točka odjemalskega API-ja (preverjanje pristnosti Bearer)

Poti pod `/api/v1/` in `/api/v1beta/` so samodejno razvrščene kot `CLIENT_API`. Vmesna programska oprema uveljavlja preverjanje Bearer; obravnavalnikom poti ga ni treba ponavljati, lahko pa po potrebi preberejo subjekt.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logika obravnavalnika
}
```

### Vzorec 2 — Upravljavska končna točka (seja ali Bearer + manage)

Uporabite `requireManagementAuth()` iz `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logika obravnavalnika
}
```

`requireManagementAuth()` ob uspehu vrne `null`, ob napaki pa JSON `Response`:

- 401 `AUTH_001` "Zahtevano je preverjanje pristnosti" — poverilnice sploh niso podane
- 403 — neveljaven Bearer **ali** Bearer je podan, vendar ključ nima obsega `manage` / `admin`

`hasManageScope(scopes)` vrne true za `"manage"` ali `"admin"`.

### Vzorec 3 — Dodajanje na javni seznam dovoljenih poti

Nabor izberite glede na obliko, ne glede na priročnost. Posamezna pot sodi v `PUBLIC_API_ROUTES_EXACT` (ali v `PUBLIC_READONLY_CORS_API_ROUTES`, če je namenjena samo metodi GET); samo pristno poddrevo sodi v `PUBLIC_API_ROUTE_PREFIXES` in se **mora končati z `/`**. Če posamezno pot dodate na seznam predpon, s tem objavite tudi vsako sosednjo pot, ki ima enake začetne znake — vključno s sorodnimi potmi z dinamičnimi segmenti, dodanimi pozneje (GHSA-74g9-q8f6-793h). Posodobite teste enot v `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` in `tests/unit/authz/classify.test.ts`.

## Območja

Trije imenski prostori. Vsak kontrolnik bere samo svoje nize. Vzporedni primer, vključno s tem, zakaj `manage` ne uspe `scopeMatches` za `read:compression` in zakaj žeton za dostop `read` ne more `PATCH /api/keys/{id}`, je [trije imenski prostori področja](../frameworks/MCP-SERVER.md#three-scope-namespaces).

ključi API nosijo polje `scopes` (shranjeno kot JSON v `api_keys.scopes`, glejte `src/lib/db/apiKeys.ts`).

### Obseg upravljanja

- `manage` / `admin` — `hasManageScope`. Nosilski dostop do poti upravljanja API.
- `mcp:connect`, `self:usage`, `self:account-quota` in `policy:bypass-provider-quota` so aditivni obsegi natančnega ujemanja. Sedijo zunaj `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` odpre samo izrez `/api/mcp/` brez povratne zanke.

### obseg orodja MCP

Pravila kataloga in ujemanja (identičen niz ali odobren obseg, ki se konča z `*`): [obsegi orodja MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` v `src/shared/constants/mcpScopes.ts` je izvirna vtipkana podmnožica, ne tisti celoten katalog. Uveljavljanje se izvaja v `open-sse/mcp-server/scopeEnforcement.ts` potem ko `resolveCallerScopeContext()` razreši obsege iz MCP auth info, metapodatkov zahteve ali `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ga vklopi globalno (privzeto `false`), vendar je vedno uveljavljen za klicatelja HTTP/SSE, katerega ključ API nima `manage`/`admin` (glejte `shouldForceScopeEnforcement()` v `open-sse/mcp-server/scopeEnforcement.ts`), ne glede na zastavo.

### Obseg žetona za dostop

`read` / `write` / `admin` na žetonih `oma_live_…`, razvrščenih po `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Ta rang velja samo za poverilnico žetona za dostop. Glejte [Preverjanje pristnosti upravljanja](../guides/MANAGEMENT-AUTH.md).

## Preklop zahtevane avtorizacije

`isAuthRequired()` v `src/shared/utils/apiAuth.ts` odloči, ali** katerikoli** avtorizacija je uveljavljena za zahtevo:

- `settings.requireLogin === false` → auth je globalno onemogočen, razen za vedno zaščiteno raven (glejte [Stopnje varovanja poti](../security/ROUTE_GUARD_TIERS.md) ) in klice, ki oddajo poverilnico, ki jo sprejme, ki potrebujejo isto poverilnico kot pri prijavi: izdajanje žetonov za sinhronizacijo, kovanje žetonov za dostop CLI v katerem koli obsegu in ustvarjanje ključa API z obsegom `manage`/`admin`, dodelitev tega obsega ključu ali regeneracijo ali razkritje takega ključa (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Tipke samo za sklepanje ostanejo odprte. Pisanje zastavice zaščitene funkcije (`REQUIRE_API_KEY`, druge varnostne zastavice in zastavice SSRF / TLS / MCP-scope / sandbox zastavice, navedene v [Zastavicah funkcij](../reference/FEATURE_FLAGS.md#rest-api) ) in shranjevanje nastavitev maskiranja PII (`PUT /api/settings/pii`) prav tako še naprej potrebujeta poverilnico.
- Geslo ni konfigurirano** in** no `INITIAL_PASSWORD` env var → zagonski način omogoča čarovnika za vkrcanje in zahteve za povratno zanko, vendar izpostavljene omrežne zahteve še vedno potrebujejo poverilnice. Izjema: pisanje zastavice zaščitene funkcije in shranjevanje nastavitev maskiranja PII (`PUT /api/settings/pii`) potrebujeta poverilnico tudi pri povratni zanki, zato povratna zanka sama po sebi ni dovolj.
- Vsaka napaka DB → se ne zapre (privzeto varno).

Uveljavljanje ključa API odjemalca uporablja `isRequireApiKeyEnabled()` v `src/shared/utils/featureFlags.ts`, ne neposrednega branja `process.env.REQUIRE_API_KEY`. To je pomembno za nameščene primerke: preklop `REQUIRE_API_KEY` na nadzorni plošči → Feature Flags shrani DB preglasitev in takoj vpliva na `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` in druga preverjanja avtentičnosti API-ja odjemalca, ki imajo skupno to pomoč. Če shrambe zastavic funkcij ni mogoče prebrati, se overitev API odjemalca ne zapre in zahteva ključ.

## Nezdružljiva sprememba — v3.8.0

Končne točke `/api/v1/agents/tasks/*` in `/api/resilience/model-cooldowns` **zdaj zahtevajo upravljalsko preverjanje pristnosti** (potrditev `588a0333`). Odjemalci, ki so prej pošiljali običajen ključ API brez obsega `manage`, prejmejo `403`. Migracija: ključu bodisi dodelite obseg `manage` na nadzorni plošči API Keys bodisi uporabite prijavljeno sejo nadzorne plošče.

## Sprememba vedenja — v3.8.2

`/api/mcp/*` (oddaljeni strežnik MCP) je privzeto še vedno LOCAL_ONLY, vendar zdaj sprejema zahtevke, ki ne izvirajo iz povratne zanke, kadar glava `Authorization: Bearer <api-key>` vsebuje obseg `manage`. Izjema je za vsako pot izrecno nadzorovana prek `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` v `src/server/authz/routeGuard.ts`; sorodne predpone LOCAL_ONLY `/api/cli-tools/runtime/*` namenoma ni mogoče zaobiti, ker lahko zažene poljubne podprocese. Anonimni zahtevki za `/api/mcp/*`, ki ne izvirajo iz povratne zanke, še naprej vračajo `403 LOCAL_ONLY` — privzeto pravilo za vsako novo pot LOCAL_ONLY ostaja strogo omejeno na povratno zanko. Glejte [Ravni varovanja poti](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Preizkušanje

- Preizkusi enot: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Javni seznam dovoljenih poti: `tests/unit/public-api-routes.test.ts`.
- Zagon izbranega preizkusa: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Odpravljanje napak

Cevovod vedno žigosa odgovore z:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Za preverjene zahteve glave zahtevkov navzgor (na strani upravljavca) vključujejo tudi:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Uporabite `assertAuth(req, expectedClass)` znotraj rokovalcev — vrže `AuthzAssertionError` s kodo `AUTHZ_NOT_INITIALIZED` če je bila vmesna programska oprema zaobljena (koristno za lovljenje regresij konfiguracije pri testih).

## Glejte tudi

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — oznaka za avtentikacijo za vsako končno točko
- [COMPLIANCE.md](../security/COMPLIANCE.md) — revizijski dnevnik za dogodke avtentikacije
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — trije imenski prostori obsega in katalog orodij MCP
- Vir: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

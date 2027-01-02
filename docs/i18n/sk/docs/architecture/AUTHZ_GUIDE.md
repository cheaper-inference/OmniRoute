# Authorization Guide (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Zdroj pravdy:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute má autorizačný kanál zohľadňujúci trasu, ktorý ohraničuje každú požiadavku API. Klasifikácia je** deterministický** a** zlyhanie uzavreté** — čokoľvek, čo sa nedá klasifikovať, skončí ako `MANAGEMENT` a vyžaduje si token relácie alebo manažmentu. Táto stránka vysvetľuje model pre inžinierov, ktorí udržiavajú trasy alebo navrhujú nové koncové body.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Zdroj: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dva režimy autorizácie

### 1. kľúč API (nosič)

Používa sa pre klienta OpenAI/Anthropic/Gemini-compatible APIs a niekoľko ciest správy, keď má kľúč rozsah `manage`.

```
Authorization: Bearer <api-key>
```

Overené `isValidApiKey()` / `extractApiKey()` v `src/sse/services/auth.ts` a reexportované cez `src/shared/utils/apiAuth.ts`. Validátor tiež akceptuje premenné env `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` ako trvalé prechodové kľúče (vydanie #1350).

### 2. Relácia informačného panela (auth_token cookie)

Pre stránky dashboardu a operácie správcu.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Súbor cookie je relácia iba vtedy, keď sa overí JWT** a** nesie `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Každý spotrebiteľ súboru cookie (ochrana trasy dashboardu (`isDashboardSessionAuthenticated()`), obnovenie kanála authz, handshake WebSocket, živý server, `/api/settings/require-login`, `/api/auth/status`) prechádza týmto pomocníkom. Iné JWTs podpísané s `JWT_SECRET` existujú — Cursor CLI passthrough razí `iss "omniroute" / aud "cursor-cli"` tokeny pre držiteľov kľúčov — a nikdy nie sú reláciami (#13298).

Overené `isDashboardSessionAuthenticated()` v `src/shared/utils/apiAuth.ts`. Potrubie automaticky obnoví JWT keď mu do 30-dňovej životnosti zostáva menej ako 7 dní.

Relácia sa môže skončiť aj pred uplynutím 30 dní, pretože každý minter prechádza cez `mintDashboardSessionToken` (čas problému `iat` a id `jti`) a overovateľ skontroluje dve nastavenia: `sessionsValidAfter`, nastavené zmenou hesla, takže každá relácia vydaná pred ukončením overovania (prehliadač, ktorý zmenil heslo, dostane nový súbor cookie) a `revokedDashboardSessions`, ku ktorému `POST /api/auth/logout` 's pridá podpísaný `jti` Relácie vytvorené staršou verziou nemajú žiadny nárok a zostávajú v platnosti až do prvej zmeny hesla. Ak sa nastavenia nedajú prečítať, relácia nie je dôveryhodná.

Niektoré spôsoby riadenia akceptujú** buď** režim: cookie OR `Bearer <key>` keď má kláves API rozsah `manage` (alebo `admin`). Toto umožňuje pracovný postup „konfigurovateľné prostredníctvom volaní API “ pridaný vo verzii 3.8.

#### Voliteľná prihlasovacia brána OIDC (#6973)

Prihlásenie správcu dashboardu tiež podporuje** prihlásiť sa** OIDC (OpenID Connect) tok popri predvolenom prihlasovaní pomocou hesla prihlasovacie heslo — sa nikdy neodstráni, iba sa doplní:

- Zakázané, pokiaľ `settings.oidcEnabled === true`** a** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` sú všetky nakonfigurované (Nastavenia → Auth). `GET /api/auth/oidc/login` inak vráti `400`.
- `GET /api/auth/oidc/login` objaví `authorization_endpoint` zo `/.well-known/openid-configuration` emitenta (spadne späť na `<issuer>/authorize`), vytvorí presmerovanie URI z prichádzajúcej požiadavky (`x-forwarded-proto` -aware) a presmeruje na IdP pomocou náhodného `state` uloženého v `httpOnly` `oidc_state` cookie.
- `GET /api/auth/oidc/callback` overí `state`, vymení autorizačný kód a overí podpis tokenu ID prostredníctvom JWKS vydavateľa (`jose` `createRemoteJWKSet`, uložené vo vyrovnávacej pamäti na JWKS URI) pomocou kontrol `issuer`/`audience`. Vstup na informačný panel vyžaduje neprázdny zoznam `oidcAllowedSubjects`, politiku `oidcAdmissionClaim` alebo oboje. Zoznam predmetov sa zhoduje `sub` alebo `email` iba vtedy, keď `email_verified === true`. Voliteľná politika nároku má cestu nároku na token ID oddelenú bodkami (napríklad `realm_access.roles`) a pole akceptovaných hodnôt; vyriešený nárok musí byť pole reťazcov obsahujúcich aspoň jednu akceptovanú hodnotu. Ak sú nakonfigurované obe politiky, musia prejsť obe. Zlyhanie nárokov Missing/malformed sa uzavrie a bez ktorejkoľvek zásady spätné volanie odmietne prihlásenie (`not_configured`). Existujúce konfigurácie týkajúce sa iba predmetu zostávajú nezmenené.
- Keycloak normálne mapuje roly sfér na prístupové tokeny, nie nevyhnutne na tokeny ID. Ak chcete vyžadovať rolu sféry `admin`, nakonfigurujte mapovač protokolov pre tohto klienta, ktorý obsahuje `realm_access.roles`** token ID** , potom nastavte `oidcAdmissionClaim` na `{ "path": "realm_access.roles", "values": ["admin"] }`. Pred povolením prístupu iba na rolu skontrolujte skutočný nárok na token ID pre tohto klienta; aplikácia nečíta roly prístupových tokenov. Odmietnutie tokenu na strane IdP môže doplniť, ale nenahrádza túto kontrolu na strane aplikácie.
- Po úspechu vytlačí rovnaké 30-dňové problémy s prihlásením `auth_token` JWT s heslom (`src/app/api/auth/login/route.ts`), plus tvrdenie `oidc: true`, ktoré označuje, ako bola relácia otvorená. Zvyšok kanála relácie dashboardu (automatické obnovenie, príznaky súborov cookie) sa nemení — OIDC nahrádza iba spôsob, akým sa súbor cookie razí, nie to, čo poskytuje. Štandardne zmeny IdP roles/groups nerušia platnosť existujúcich relácií OmniRoute ; odhlásenie, rotácia hesla alebo uplynutie platnosti relácie stále riadi ich životnosť. Ak to chcete zmeniť, pozrite si [opätovné overenie relácie OIDC](#oidc-session-revalidation).
- Každé nastavenie `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) je v `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` odpovedá `400 PASSWORD_REQUIRED` pokiaľ telo nenesie heslo správy ako `currentPassword` (`401 PASSWORD_MISMATCH` keď je nesprávne). `oidcDisablePasswordLogin` odmietne heslo _login_ (`POST /api/auth/login`), ale uchováva uložený hash hesla a re-auth proti nemu stále kontroluje `currentPassword`.
- `corsOrigins` a `bruteForceProtection` sú tiež v `SECURITY_IMPACTING_SETTINGS_KEYS` : uvoľnenie buď oslabí ochranu prihlásenia, takže vykonajú rovnaké opätovné overenie `currentPassword` (vyžiada si to karta Zabezpečenie) a import JSON ich zruší.
- Každý kľúč bezpečnostnej politiky — položky `SECURITY_IMPACTING_SETTINGS_KEYS`, každý kľúč `oidc*` a stav relácie dashboardu — je** iba operátor** na `PATCH /api/settings`: kľúč API s rozsahom správy alebo prístupový token `oma_` sa odmietne pomocou `403` aj keď odošle správne `currentPassword` a odmietnutie sa audituje ako `settings.update_failed` so `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` v `src/lib/api/operatorCredential.ts`). Bežné nastavenia (téma, preferencie zobrazenia) zostávajú zapisovateľné pre kľúč `manage` alebo prístupový token `admin`. Každá mutácia samotného `/api/settings` (a `/api/settings/require-login`) tiež potrebuje rozsah prístupového tokenu `admin` (`ADMIN_MUTATION_EXACT_PATHS` v `src/server/authz/accessScopes.ts`, zhoda presnej cesty); `GET` zostane `read` a ostatné podcesty `/api/settings/*` (proxy, predvolené nastavenia komba, aliasy modelu, kompresia, vyčistenie...) si zachovávajú rozsah `write` odvodený z metódy, s výnimkou servera proxy, ktorý získa novú adresu a ponechá si svoje uložené poverenia (`src/lib/api/savedCredentialAddress.ts`), ktorý potrebuje `admin`.
- `POST /api/settings/import-json` preskočí toto opätovné overenie, takže pred zápisom zahodí každý kľúč v `IMPORT_STRIPPED_SETTINGS_KEYS` (rovnaký súbor): heslo a `currentPassword`, každý záznam `SECURITY_IMPACTING_SETTINGS_KEYS` a stav relácie dashboardu (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Import staršej zálohy preto nemôže oživiť reláciu, ktorá už skončila zmenou hesla alebo odhlásením.

#### opätovné overenie relácie OIDC

`oidcSessionRevalidationMinutes` (predvolené `0` = vypnuté, maximálne `1440`) spôsobí, že OmniRoute sa znova spýta poskytovateľa identity, či môže pokračovať relácia dashboardu OIDC. `15` je rozumný začiatok. Nastavte ho pomocou `PATCH /api/settings`. Potrebuje `STORAGE_ENCRYPTION_KEY`; bez jedného žiadosť zlyhá s `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Relácie hesla a prístupového kľúča a tokeny OIDC na `/v1/*` nie sú ovplyvnené.

**Ako to funguje.** Pri prihlásení je obnovovací token uložený na serveri, zašifrovaný, v zázname tejto relácie. Nikdy sa nevkladá do súboru cookie, denníka alebo odpovede API. Po uplynutí intervalu spustí ďalšia požiadavka od osoby používajúcej dashboard štandardné volanie `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Paralelné požiadavky zdieľajú jeden hovor a pred pokračovaním relácie sa uloží otočený obnovovací token.

| Odpoveď poskytovateľa                                                                                     | Výsledok                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Úspech s tokenom ID pre rovnaké `iss` a `sub`, ktoré spĺňajú pravidlá prijatia                            | Relácia pokračuje                                                                                                                                             |
| Úspech bez tokenu ID                                                                                      | Relácia pokračuje, ak sa aktuálny zoznam povolených stále zhoduje s predmetom alebo overeným e-mailom uloženým pri prihlásení;** roly sa znova nekontrolujú** |
| Neplatný token ID, iný používateľ alebo používateľ, ktorý už neprešiel prístupom                          | Relácia sa končí                                                                                                                                              |
| `invalid_grant`                                                                                           | Relácia sa končí                                                                                                                                              |
| Časový limit, chyba siete, 5xx alebo iná chyba, napríklad `invalid_client` (nesprávny tajný kľúč klienta) | Opakované každú minútu; relácia končí po ďalších 10 minútach                                                                                                  |

Ukončená relácia je odmietnutá všade, kde je súbor cookie prijatý, a je auditovaná ako `auth.oidc.session_ended` so `reason` a `sessionFingerprint`. Keď zmena nastavení ukončí niekoľko relácií naraz, jeden riadok nesie ich `count` namiesto odtlačku prsta.

**Oneskorenie odvolania.** Používateľ odstránený u poskytovateľa môže naďalej používať dashboard až do ďalšej kontroly, teda až do intervalu. Ak nie je možné zastihnúť poskytovateľa alebo sa na karte zobrazuje iba výzva, limitom je interval plus 10 minút. Stále platí bežná životnosť relácie: tento režim môže reláciu ukončiť iba skôr.

**Limity a vedľajšie účinky:**

- **Vyžaduje sa obnovovací token.** Ak poskytovateľ nevráti žiadne, prihlásenie zlyhá pomocou `oidc_error=no_refresh_token` namiesto otvorenia relácie, ktorú nemožno skontrolovať. Niektorí poskytovatelia potrebujú `offline_access` v `oidcScopes`. Takýto token môže prežiť vlastnú reláciu SSO poskytovateľa, takže odhlásenie nemusí ukončiť reláciu OmniRoute. Nastavte `oidcSessionRevalidationMinutes` kratšie ako životnosť obnovovacieho tokenu poskytovateľa; inak každá kontrola spĺňa token, ktorého platnosť vypršala a ukončuje reláciu.
- **Roly potrebujú obnovený token ID.** OpenID Connect umožňuje poskytovateľovi vynechať ho. Potom sa ešte skontroluje koniec udelenia a aktuálny zoznam povolení subject/verified-email sa použije na predmet a overený e-mail uložený pri prihlásení, ale odstránená rola sa nezaznamená. Obnovený token ID, ktorému chýba nárok alebo overený e-mail, ktorý číta vaše pravidlo prijatia, neprejde a relácia sa skončí.
- **Neaktívne karty.** Obnovenie sa môže počítať ako aktivita u poskytovateľa. Iba otvorenie stránky alebo požiadavka do minúty po zadaní ukazovateľa alebo klávesnice ju spustí. Prístrojová doska signalizuje vstup pomocou krátkotrvajúceho súboru cookie `omniroute_active`, ktorý nič neposkytuje. Karta, ktorá zostane otvorená, pokračuje vo výzve, ale po uplynutí intervalu plus 10 minút sa odmietne. Keď sa osoba vráti, vykoná sa kontrola a relácia pokračuje, ak prebehne. Po neúspešnej kontrole je tento termín konečný.
- **Zapnutie režimu** ukončí existujúce relácie OIDC, pretože nemajú uložený obnovovací token. Relácie otvorené vydaním bez tejto funkcie nemajú značku `oidc` a nemožno ich odlíšiť od relácií s heslom: trvajú do odhlásenia, zmeny hesla alebo uplynutia platnosti. Kým sa jedna používa, obnovovanie posuvnej relácie posúva jej platnosť dopredu, pokiaľ `DASHBOARD_SESSION_MAX_AGE_HOURS` nestanoví kratší absolútny limit. Zmeňte heslo správy, aby ste ich okamžite ukončili. Zapnutie režimu je odmietnuté, kým je prihlásenie heslom zakázané, pretože existujúce relácie OIDC sa skončia a ďalšie prihlásenie bude závisieť od toho, či poskytovateľ vráti obnovovací token.
- **Vypnutie režimu** vymaže všetky uložené obnovovacie tokeny. Odhlásenie, zmena hesla a koniec relácie ich tiež vymažú. Záznam s vypršanou platnosťou sa odstráni pri ďalšom zápise relácie alebo plánovanom čistení (každých 6 hodín), podľa toho, čo nastane skôr.
- **Zmena `oidcIssuer` alebo `oidcClientId`** ukončí dotknuté relácie pri ich ďalšej kontrole. Token sa nikdy neodošle novému poskytovateľovi.
- **Zmena hesla pre správu** z relácie OIDC odhlási aj tento prehliadač. Musí sa znova prihlásiť cez poskytovateľa.
- **Odhlásenie je lokálne.** Uložený token vymaže, ale neodvolá ho u poskytovateľa.
- **Zálohy.** Úplná záloha databázy obsahuje zašifrované tokeny, podobne ako iné uložené poverenia. Časť JSON exportu nie.

#### Voliteľné TOTP dvojfaktorové prihlásenie (#16619)

Registrované z Nastavenia → Zabezpečenie; vypnuté, kým ho operátor nezapne (`src/server/auth/dashboardMfa.ts`).

- **Čo pokrýva:** prihlasovacie heslo (`POST /api/auth/login`, ktoré potom potrebuje `POST /api/auth/mfa/verify`) a `omniroute connect` (`POST /api/cli/connect`, ktoré odmietne výmenu iba hesla a berie kód ako `totp`).
- **Na čo sa nevzťahuje:** prihlásenie OIDC / SSO (`/api/auth/oidc/callback`) nepožaduje OmniRoute TOTP. Spolieha sa na vlastný druhý faktor poskytovateľa identity, takže ak je povolené OIDC, vynucujte MFA v IdP.
- **zotavenie** (stratené zariadenie, nezostali žiadne obnovovacie kódy alebo faktor, ktorý už nie je možné overiť, napríklad po zmene `STORAGE_ENCRYPTION_KEY` ):
  1. Reštartujte server pomocou `OMNIROUTE_DISABLE_MFA=true`.
  2. Na samotnom hostiteľovi (loopback peer a loopback `Host`, ako napríklad `http://localhost:20128`), sa prihláste pomocou hesla. Druhý faktor sa preskočí len pre tento pôvod; každý iný pôvod stále potrebuje kód.
  3. V časti Nastavenia → Zabezpečenie → Zakázať zadajte heslo a ponechajte kód prázdny. `POST /api/auth/mfa/disable` akceptuje telo bez `code` iba vtedy, keď je premenná nastavená a požiadavka prichádza od hostiteľa; stále vyžaduje reláciu dashboardu a aktuálne heslo a je auditovaný ako `auth.mfa.disabled` s `secondFactor: "recovery_switch"`.
  4. Zrušte nastavenie `OMNIROUTE_DISABLE_MFA`, reštartujte a v prípade potreby sa znova zaregistrujte.

## Triedy trás

`src/server/authz/types.ts` definuje tri triedy; každá cesta, ktorú nemožno klasifikovať deterministicky, spadá späť do `MANAGEMENT`.

| triedy       | Popis                                                                                                                                                      | Vyžaduje sa autorizácia                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `PUBLIC`     | Explicitne bezpečné cesty — prihlásenie, odhlásenie, stav, zdravie, bootstrap pri nástupe.                                                                 | žiadne                                                               |
| `CLIENT_API` | Koncové body poskytujúce model — `/api/v1/*`, `/api/v1beta/*`, plus aliasy `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Nosný kľúč, keď je povolený účinný príznak funkcie `REQUIRE_API_KEY` |
| `MANAGEMENT` | Stránky ovládacieho panela, nastavenia, poskytovatelia, kľúče, správcovské a diagnostické koncové body.                                                    | Dashboard session OR Bearer s rozsahom `manage`                      |

Niekoľko akcií `MANAGEMENT` je** iba operátor** : kľúč `manage` nestačí. Export uložených poverení (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), obnovenie zálohy cez živé údaje (`POST /api/db-backups/import` vrátane `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), zničenie bodov obnovenia (`DELETE /api/db-backups` cleanup a `PATCH /api/db-backups` pretože uchovávanie, ktoré uchováva, vedie k automatickému odstraňovaniu po každej zálohe) vyžaduje reláciu dashboardu, miestne CLI. Vydanie synchronizačného tokenu (`POST /api/sync/tokens`) a razenie prístupového tokenu `admin` CLI (`POST /api/cli/tokens`) si vyžaduje reláciu dashboardu alebo lokálneho subjektu CLI v každom režime prihlásenia. Kľúče API akéhokoľvek rozsahu a prístupové tokeny `oma_` nie sú povereniami operátora: získajú `403` vždy, keď je to potrebné. Šek žije v `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Zmena nastavení prihlásenia je tiež len pre operátora: `POST /api/settings/require-login` (nastaviť heslo správy / prepnúť `requireLogin`) akceptuje iba tieto poverenia, keď heslo existuje — okno prvého spustenia (zatiaľ bez hesla) sa nemení — a relácia dashboardu musí odoslať `currentPassword` na nahradenie hesla alebo na vypnutie prihlásenia (`403` keď chýba alebo je nesprávne, auditované ako `settings.update_failed`). Lokálne CLI a inštancia so zakázaným prihlásením uchovávajú cestu obnovy a môžu nastaviť heslo bez nej, pretože obe sú viazané na hostiteľa, ktorý vlastní dátový adresár.

Nové heslo ukončí relácie dashboardu a pred ním vydané synchronizačné tokeny. Obnova staršej zálohy vráti heslo, relácie a synchronizačné tokeny tak, ako boli, keď bola vytvorená.

## Potrubie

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

Dôveryhodné interné hlavičky (definované v `src/server/authz/headers.ts`) sú** odstránené z prichádzajúcich žiadostí** Klienti pred klasifikáciou — nemôžu vopred vyplniť `x-omniroute-auth-*`, aby sa mohli vydávať za subjekt.

### Poistné zmluvy

Každá trieda trasy má politiku v `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — vždy vráti `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extrahuje nositeľa, overí cez `validateApiKey()`. Prepadne na anonymné iba vtedy, keď je vypnutý účinný príznak funkcie `REQUIRE_API_KEY`. Efektívny príznak je vyriešený pomocou `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), takže príznaky funkcií ovládacieho panela a premenné prostredia riadia `/api/v1/*`, `/api/v1beta/*` a aliasy konzistentne; zlyhania resolvera zatvorené. Umožňuje požiadavky na reláciu dashboard na klientskych trasách API (vrátane `/api/v1/models`, ktoré používa katalóg modelov dashboardov). Keď je Entra ID SSO povolený, nositeľ, ktorý je štrukturálne token Entra (tri segmenty base64url, `RS*` alg, `kid`), spravuje vetva SSO** predtým** `validateApiKey()` a jeho verdikt je konečný — nikdy neprejde cestou kľúča API alebo vetvou degradácie na anonymnú, takže výpadok poskytovateľa identity sa nemôže stať otvoreným prístupom. Statické klávesy API nie sú ovplyvnené. Pozri [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — akceptuje reláciu dashboardu, interné požiadavky na synchronizáciu modelu (porovnané so `/api/providers/[name]/(sync-models|models)`) alebo úplne preskočí, ak `isAuthRequired()` vráti hodnotu false. Vráti 403 (`AUTH_001`), keď je token nosiča prítomný, ale neplatný, inak 401. Tiež vynucuje úrovne ochrany trasy (LOCAL_ONLY / ALWAYS_PROTECTED) pred akoukoľvek auth vetvou — pozri [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). k cestám LOCAL_ONLY v `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (dnes: `/api/mcp/`) je možné pristupovať bez spätnej slučky, keď nosný kľúč nesie rozsah `manage`/`admin` alebo úzky rozsah `mcp:connect` (`hasMcpConnectOrManageScope`), alebo s overenou reláciou dashboardu; všetky ostatné cesty LOCAL_ONLY zostávajú striktnou spätnou slučkou bez ohľadu na rozsah.

Úspešná politika vráti `AuthSubject` s `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Následné obslužné programy ho môžu čítať cez `assertAuth(request, "CLIENT_API")` v `src/server/authz/assertAuth.ts` namiesto opätovného spustenia autorizačnej logiky.

## Zoznam verejných trás

`src/shared/constants/publicApiRoutes.ts` je explicitný zoznam povolených:

Zoznam je rozdelený podľa** tvar** a rozdelenie je nosné (GHSA-74g9-q8f6-793h): predpona sa zhoduje s `startsWith()`, takže sa zhoduje aj s každou susednou cestou zdieľajúcou svoje vedúce znaky. `/api/usage/om-usage` ako predpona označená `/api/usage/om-usage<anything>` PUBLIC a Next to vyrieši tak, že `/api/usage/[connectionId]` — obslužný program bez vlastného overenia.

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

Trasy len na čítanie sú verejné** iba** pre bezpečné metódy. Poznámka: `classifyRoute()` vylučuje `/api/v1/*` a `/api/v1beta/*` z prepadu PUBLIC — tie sú vždy `CLIENT_API` takže politika nosného kľúča stále platí.

## Pridanie novej trasy

### Vzor 1 — Verejný koncový bod klientskeho API (autentifikácia Bearer)

Trasy pod `/api/v1/` a `/api/v1beta/` sa automaticky klasifikujú ako `CLIENT_API`. Middleware vynucuje kontrolu Bearer; handlery trás ju nemusia opakovať, ale v prípade potreby môžu načítať subjekt.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logika handlera
}
```

### Vzor 2 — Koncový bod správy (relácia alebo Bearer + manage)

Použite `requireManagementAuth()` zo súboru `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logika handlera
}
```

`requireManagementAuth()` pri úspechu vráti `null`, inak vráti chybovú odpoveď `Response` vo formáte JSON:

- 401 `AUTH_001` „Vyžaduje sa autentifikácia“ — neboli poskytnuté žiadne prihlasovacie údaje
- 403 — neplatný Bearer **alebo** Bearer je prítomný, ale kľúč nemá rozsah `manage` / `admin`

`hasManageScope(scopes)` vráti hodnotu true pre `"manage"` alebo `"admin"`.

### Vzor 3 — Pridanie do verejného zoznamu povolených trás

Vyberte množinu podľa tvaru, nie podľa pohodlnosti. Jedna trasa patrí do `PUBLIC_API_ROUTES_EXACT` (alebo do `PUBLIC_READONLY_CORS_API_ROUTES`, ak je určená iba pre GET); do `PUBLIC_API_ROUTE_PREFIXES` patrí iba skutočný podstrom a položka sa **musí končiť znakom `/`**. Umiestnenie jednej trasy do zoznamu prefixov zároveň zverejní každú susednú cestu, ktorá má rovnaké úvodné znaky — vrátane súrodeneckých trás s dynamickými segmentmi pridaných neskôr (GHSA-74g9-q8f6-793h). Aktualizujte jednotkové testy v súboroch `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` a `tests/unit/authz/classify.test.ts`.

## Rozsahy

Tri menné priestory. Každá kontrola číta iba svoje vlastné reťazce. Vedľa seba, vrátane toho, prečo `manage` zlyhá `scopeMatches` pre `read:compression` a prečo prístupový token `read` nemôže `PATCH /api/keys/{id}`, sú [tri rozsahy názvov](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Kľúče API nesú pole `scopes` (uložené ako JSON v `api_keys.scopes`, pozri `src/lib/db/apiKeys.ts`).

### Rozsah riadenia

- `manage` / `admin` — `hasManageScope`. Nosičský prístup k správe API trás.
- `mcp:connect`, `self:usage`, `self:account-quota` a `policy:bypass-provider-quota` sú aditívne rozsahy presnej zhody. Sedia vonku `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` otvorí iba vyňatie `/api/mcp/` bez spätnej slučky.

### rozsahy nástrojov MCP

Pravidlá katalógu a párovania (identický reťazec alebo pridelený rozsah končiaci na `*`): [rozsahy nástrojov MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` v `src/shared/constants/mcpScopes.ts` je pôvodná typizovaná podmnožina, nie úplný katalóg. Vynucovanie sa spustí v `open-sse/mcp-server/scopeEnforcement.ts` po tom, čo `resolveCallerScopeContext()` vyrieši rozsahy z informácií o autorizácii MCP, metadát žiadosti alebo `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` ho zapína globálne (predvolené `false`), ale je vždy vynútené pre volajúceho HTTP/SSE, ktorého kľúč API nemá `manage`/`admin` (pozri `shouldForceScopeEnforcement()` v `open-sse/mcp-server/scopeEnforcement.ts`), bez ohľadu na príznak.

### Rozsahy prístupových tokenov

`read` / `write` / `admin` na tokenoch `oma_live_…`, zoradené podľa `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Toto poradie sa vzťahuje len na poverenie prístupového tokenu. Pozrite si [časť Manažérske overenie](../guides/MANAGEMENT-AUTH.md).

## Prepínač Vyžaduje sa overenie

`isAuthRequired()` v `src/shared/utils/apiAuth.ts` rozhoduje, či** akékoľvek** autorizácia sa vynucuje pre žiadosť:

- `settings.requireLogin === false` → auth je globálne zakázané, s výnimkou vždy chránenej vrstvy (pozri [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) a hovorov, ktoré odovzdávajú poverenie, ktoré akceptuje, ktoré potrebujú rovnaké poverenia ako pri prihlásení: vydávanie synchronizačných tokenov, razenie prístupových tokenov CLI v akomkoľvek rozsahu a vytvorenie kľúča API pomocou kľúča `manage` alebo udelenie takéhoto kľúča /`admin` rozsahu, udelenie takéhoto kľúča / zq rozsahu. (`requireCredentialForManagementScopedKey()` v `src/lib/api/requireManagementAuth.ts`). Kľúče iba na odvodenie zostávajú otvorené. Zapísanie príznaku chránenej funkcie (`REQUIRE_API_KEY`, ostatné príznaky zabezpečenia a príznaky SSRF / TLS / MCP-scope / sandbox uvedené v [príznakoch funkcie](../reference/FEATURE_FLAGS.md#rest-api) ) a uloženie nastavení maskovania PII (`PUT /api/settings/pii`) tiež stále vyžadujú poverenie.
- Nie je nakonfigurované žiadne heslo** a** no `INITIAL_PASSWORD` env var → bootstrap režim umožňuje sprievodcu onboardingom a požiadavky na spätnú slučku, ale vystavené sieťové požiadavky stále potrebujú poverenia. Výnimka: napísanie príznaku chránenej funkcie a uloženie nastavení maskovania PII (`PUT /api/settings/pii`) vyžaduje poverenie aj zo spätnej slučky, takže samotná spätná slučka tam nestačí.
- Akákoľvek chyba DB → zlyhá zatvorenie (zabezpečené v predvolenom nastavení).

Vynútenie kľúča API klienta používa `isRequireApiKeyEnabled()` v `src/shared/utils/featureFlags.ts`, nie priame čítanie `process.env.REQUIRE_API_KEY`. Toto je dôležité pre nasadené inštancie: prepnutie `REQUIRE_API_KEY` v Dashboard → Feature Flags uloží prepísanie DB a okamžite ovplyvní `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` a ďalšie kontroly overenia klient-API, ktoré zdieľajú tohto pomocníka. Ak nie je možné prečítať ukladací priestor príznaku funkcie, overenie API klienta zlyhá a vyžaduje kľúč.

## Nekompatibilná zmena — v3.8.0

Koncové body `/api/v1/agents/tasks/*` a `/api/resilience/model-cooldowns` **teraz vyžadujú autentifikáciu správy** (commit `588a0333`). Klienti, ktorí predtým odosielali bežný kľúč API bez rozsahu `manage`, dostanú odpoveď `403`. Migrácia: buď priraďte kľúču rozsah `manage` v ovládacom paneli API Keys, alebo použite prihlásenú reláciu ovládacieho panela.

## Zmena správania — v3.8.2

`/api/mcp/*` (vzdialený server MCP) je naďalej predvolene LOCAL_ONLY, ale teraz prijíma požiadavky, ktoré nepochádzajú zo spätnej slučky, ak hlavička `Authorization: Bearer <api-key>` obsahuje rozsah `manage`. Táto výnimka je explicitne riadená pre jednotlivé cesty prostredníctvom `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` v `src/server/authz/routeGuard.ts`; súvisiacu predponu LOCAL_ONLY `/api/cli-tools/runtime/*` zámerne nemožno obísť, pretože môže spúšťať ľubovoľné podprocesy. Anonymné požiadavky na `/api/mcp/*`, ktoré nepochádzajú zo spätnej slučky, naďalej vracajú `403 LOCAL_ONLY` — predvolené správanie pre každú novú cestu LOCAL_ONLY naďalej striktne povoľuje iba spätnú slučku. Pozrite si [Úrovne stráženia trás](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testovanie

- Jednotkové testy: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Verejný zoznam povolených položiek: `tests/unit/public-api-routes.test.ts`.
- Cielené spustenie: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Ladenie

Potrubie vždy označí odpovede:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

V prípade overených žiadostí hlavičky požiadaviek smerom hore (na strane obsluhy) tiež zahŕňajú:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Použite `assertAuth(req, expectedClass)` vo vnútri obslužných programov — vyhodí `AuthzAssertionError` s kódom `AUTHZ_NOT_INITIALIZED` ak bol obídený middleware (užitočné na zachytenie konfiguračných regresií v testoch).

## Pozri tiež

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — značka overenia pre koncový bod
- [COMPLIANCE.md](../security/COMPLIANCE.md) — auditný záznam pre udalosti overenia
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tri menné priestory rozsahu a katalóg rozsahu nástrojov MCP
- Zdroj: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`

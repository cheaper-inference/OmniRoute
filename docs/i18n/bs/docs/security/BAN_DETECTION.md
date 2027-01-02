# Account-Ban / Banned-Keyword Detection (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute skenira upstream odgovore na greške u potrazi za signalima koji ukazuju na provajdera** račun je trajno mrtav** (suspendovano / deaktivirano / ToS-zabranjeno) i, kada se podudara, premješta tu vezu u** terminal `banned` stanje** tako da više nije odabran za zahtjeve. Ovo je ono što je** Postavke → Otpornost → Zabranjene ključne riječi** kartica postavki konfigurira ("Dodatne ključne riječi koje pokreću detekciju trajne zabrane računa. Ugrađene ključne riječi uvijek vrijede.").

Ova stranica dokumentira ugrađenu listu, tok detekcije, njegov opseg, kako sigurno dodati prilagođene ključne riječi i kako oporaviti označenu vezu. Samo terminalno stanje je dio modela otpornosti — vidi [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminalna stanja").

**Izvor istine:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` za neterminalnu verifikacionu klasu (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) i za granu 403 koja ga koristi.

## Ugrađene ključne riječi

Ovih 7 podnizova se uvijek primjenjuju (neosjetljivo na velika i mala slova), bez obzira na bilo koju prilagođenu listu:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Ova lista se razvija kako dobavljači mijenjaju formulaciju zabrane. Autoritativna kopija je `ACCOUNT_DEACTIVATED_SIGNALS` u `open-sse/services/accountFallback.ts`; tretirajte gornji blok kao snimak.

### Nije zabrana: upiti za verifikaciju koje može izvršiti operater

`verify your account to continue`** nekada je bio** na gornjoj listi. To nije signal zabrane i sada živi u `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, koji se klasificira kao `PROJECT_ROUTE_ERROR` koji se može oporaviti, a ne terminalizira vezu.

Google Cloud Code / Antigravity vraća ga kao `403 VALIDATION_REQUIRED`. Jeste** prolazan i pali na zdrave, potpuno kvotirane račune** — mjereno pri implementaciji uživo (2026-09-25, `proxy_logs`): jedna Antigravity veza vratila je 33 od ovih 403 unutar 10 minuta i ostala `active`, dok je srodna veza koja drži 100% svoje kvote na svih 17 prozora trajno zabranjena od strane** single** jedan. Jedina razlika je bila koji je pokušaj serviran.

The distinction matters because a terminal match is `permanent: true` (1-year cooldown, never auto-recovers), whereas the operator clears a verification prompt in a browser. Keeping the phrase in the ban list also made the recoverable cloud-code 403 branch in `classifyProviderError` unreachable for this wording, because `accountDeactivated` is evaluated first — so the project-route recovery added for Gemini Code Assist in [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) and [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) could never run.

tri susedna,** odvojeno** signalne tablice _nisu_ dio detekcije zabranjenih ključnih riječi:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota iscrpljen (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** neterminalni** ; Osvježavanje tokena se može oporaviti.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** neterminalni** ; operater mora ponovo verificirati račun uzvodno. Živi u `open-sse/services/errorClassifier.ts` (druga dva žive u `accountFallback.ts`). Pogledajte gornji dio.

Napomena: uobičajene prolazne fraze poput**`rate limit`** / `429` se rukuje putem putanje ograničenja brzine / hlađenja veze i jesu** ne** signali zabrane.

## Tok detekcije

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Utakmica je a** podniz bez obzira na velika i mala slova** potražite odgovor** tijelo** (`isAccountDeactivated`, `accountFallback.ts`).
- A** ugrađen** ključna riječ se računa samo u vlastitim riječima provajdera. HTML stranica dolazi od proxyja ili CDN ispred provajdera, tako da to nije presuda. Ključna riječ koju greška ponavlja samo između navodnika (`Unknown value: '...'`) također nije jedna.** Custom** ključne riječi nemaju nijedan izuzetak.
- Trajna `banned` terminalizacija se aktivira na tijelo zabranjenog signala u bilo kojem HTTP statusu** osim 408, 429 i 5xx** (prolazni status koji samo citira frazu zabrane nije ban), preko `markAccountUnavailable` → `checkFallbackError`. Što je uži**`deactivated`** oznaka je napisana inline `chatCore.ts` putanjom na**HTTP 401 / 403** (klasifikovano preko `classifyProviderError` → `ACCOUNT_DEACTIVATED`) kada veza nema rezervnih API ključeva i gornja postavka ga isključuje. Sa isključenim podešavanjem ili izvan njegovog opsega, ta staza upisuje `banned` i ostavlja `isActive` kakav jeste. Imajte na umu da `markAccountUnavailable()` staza upisuje _različiti_ status terminala —**`expired`** — za isti `ACCOUNT_DEACTIVATED` signal (preko `resolveTerminalConnectionStatus`), tako da se ista zabrana može pojaviti kao `deactivated` ili `expired` ovisno o tome koja je putanja obrađivala odgovor. (Komentar starijeg koda kaže "kada tijelo 401 sadrži ove nizove" — koji potcjenjuje trenutno ponašanje.)
- `banned` veza je isključena iz odabira svuda gdje su statusi terminala filtrirani (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Opseg — koji se provajderi skeniraju

**Svi provajderi.** Provjera se izvodi u generičkom cjevovodu za rukovanje greškama da svaki neuspjeli zahtjev uzvodno teče kroz —.** ne** od vrata do OAuth/subscription strugača. Rezultirajuće stanje terminala je per** vezu** , ne po provajderu.

Uz to, ugrađeni _strings_ su orijentisani na subscription/OAuth provajdere sa stvarnim rizikom od zabrane (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Dobavljač API ključeva će isključiti detektor samo ako njegovo tijelo greške doslovno sadrži jedan od podnizova.

`autoDisableBannedScope` (`all` | `subscription`, default `all`) kontrolira da li se podudaranje također okreće `isActive=false`. `subscription` znači sjedišta u stilu prijave (plaćene pretplate i besplatni nalozi, uključujući sesije web-kolačića). I dalje snima `testStatus=banned` za prepaid API ključeve, ali ih ostavlja u grupi za usmjeravanje. Izdržljiv dizajn je zamjena po dobavljaču i po računu; globalni enum je prvi rez.

Kada je `autoDisableBannedAccounts` isključen (podrazumevano) ili izvan opsega, odbijeni nalog zadržava `isActive=true`. I dalje nema saobraćaja, jer ga sam status `banned` isključuje iz selekcije, a periodični test zdravlja akreditiva ga preskače: prolazni test akreditiva ne dokazuje da je uzvodno ukinuo odbijanje. Pozadinski poslovi koji sami pozivaju upstream (sinhronizacija modela, provjera stanja modela, pingovi kvote i buđenja, resetovanje kredita, dnevna prijava) također preskaču `banned` nalog. Osvježavanje tokena, neuspješan test veze ili novo hlađenje ne zamjenjuje `banned` status naloga koji je ostao uključen.

## Prilagođene zabranjene ključne riječi

Dodajte ili uklonite ključne riječi u** Postavke → Otpornost → Zabranjene ključne riječi** (zadržao se kao globalna `customBannedSignals` postavka preko `PATCH /api/settings`). Jesu** dodano u** ugrađena lista — nikada nije zamjena — i vruće ponovno učitavanje pri spremanju (i pri pokretanju) preko `setCustomBannedSignals()`. Svaka ključna riječ je ograničena na 200 znakova; ne postoji ograničenje dužine niza.

**⚠ Lažno pozitivan rizik — odaberite određene fraze.** Detekcija je sirovo podudaranje podniza na cijelom tijelu odgovora, a podudaranje jest** trajno** (1-godišnje hlađenje, ručni oporavak). Široka ključna riječ može zabraniti savršeno zdravu vezu:

- **Loše:** `quota`, `limit`, `error`, `denied` — se pojavljuju u mnogim prolaznim greškama.
- **dobro:** pune zabrane rečenice, npr. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Preferirajte najdužu nedvosmislenu frazu koju provajder vraća na stvarnu zabranu. Kada ste u nedoumici, prvo pogledajte `lastError` veze, a zatim dodajte tačan tekst.

## Oporavak označene veze

Terminalna `banned` / `deactivated` stanja** nikada automatski oporavak** (oni su isključeni iz proaktivnog oporavka tick — samo `unavailable` hlađenja oporavljaju sami). Operater ih mora eksplicitno obrisati:

1. **Ponovo testirajte vezu** — kontrolnu tablu** Test** akcija (`POST /api/providers/{id}/test`); uspješna sonda resetuje `testStatus` na `active` i briše polja greške.
2. **Ponovo potvrdite / uredite vjerodajnice** — za OAuth provajdere, prijavite se ponovo; za dobavljače API ključeva, spremite novi ključ. Dobavljač create/import rute postavlja `isActive = true`. Samo osvježavanje tokena ne briše račun koji je ostavljen uključen.
3. **Ponovo omogućite vezu** — ako automatski onemogućite set `isActive = false` (opseg `all` ili `subscription` za OAuth/cookie/session vezu), ponovo ga uključite nakon što popravite račun. Ako je račun ostavljen uključen, isključite ga i ponovo uključite. U svakom slučaju, sljedeći periodični test vjerodajnica može obrisati status, osim na Kimi nalozima za kodiranje, čija odbijanja nijedan test veze ne briše.

Ne postoji odvojeno dugme "očisti zastavu zabrane" — oporavak je ponovno testiranje, ponovna autentizacija ili ponovno omogućavanje, što odgovara opštem pravilu terminalnog stanja u [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Izolacija probe (model test-all)

**Neuspjeh porijeklom iz probe** (model test-all / dispečiranje provjere ispravnosti izvršeno unutar `runAsProbe`) nikada ne uklanja konekciju iz pool-a (#9817): on je **zabilježen radi vidljivosti** (`last_error`, `last_error_type`, `error_code`, `last_error_at`), ali preskače **svaku** mutaciju rutiranja — periode hlađenja, terminalni status (`banned` / `deactivated` / `credits_exhausted`), zaključavanja po modelu, circuit breaker provajdera, 5-minutni keš kvote, osvježavanje OAuth tokena i automatsko onemogućavanje. Samo neuspjeh na stvarnoj putanji zahtjeva deaktivira. Zabilježena greška je ono što čini označeni nalog vidljivim na kontrolnoj tabli dok on nastavlja opsluživati saobraćaj.

Jedina tačka odlučivanja je `shouldIsolateProbeFailures()` (`src/shared/utils/probeOrigin.ts`), koju konsultuje **svako** mjesto koje bi moglo mutirati stanje rutiranja uslijed neuspjeha porijeklom iz probe:

- `markAccountUnavailable` (`auth.ts`) — samo zapisivanje (`lastError` sirovi tekst, `lastErrorType`, `errorCode`, `lastErrorAt`; namjerno **bez** `backoffLevel`, što bi pokrenulo automatsko opadanje u vrijeme odabira i obrisalo zapis)
- `maybeAutoDisableBannedAccount` — bez automatskog onemogućavanja
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (samo zapisivanje, bez terminalnog `credits_exhausted`), GEO_BLOCKED (bez 24-satnog isključenja), MODEL_NOT_FOUND (bez `lockModel`), failover rotacije naloga za codex 429 (bez `markCodexScopeRateLimited`, bez trajnog `rate_limited_until`, bez brisanja afiniteta sesije), `persistCodexQuotaState` (bez upisa stanja kvote, bez invalidacije keša), `recordKeyHealthStatus` (rotator zdravlja ključa netaknut)
- OAuth osvježavanje — i proaktivno osvježavanje u bazi izvršioca (`base.ts` `execute()`, bez potrošnje rotacije refresh-tokena) i reaktivna 401/403 putanja u `chatCore` (bez `expired` deaktivacije)
- `chat.ts` — circuit breaker provajdera i 5-minutni keš kvote (`markAccountExhaustedFrom429`) nikada nisu degradirani

Zabilježena greška je ono što čini označeni nalog vidljivim na kontrolnoj tabli dok on nastavlja opsluživati saobraćaj. Napomena: zapis probe pohranjuje **sirovi** (nesječeni) tekst greške, za razliku od `slice(0,100)` skraćivanja na stvarnoj putanji.

Operateri koji koriste test-all kao alat za održavanje mogu vratiti historijsko ponašanje (probe se računa kao stvarna generacija) putem:

- postavke `probeCanDisable` (`POST /api/settings` sa `{"probeCanDisable": true}`, ili direktna izmjena `key_value` u bazi podataka), ili
- feature flag-a **`PROBE_CAN_DISABLE=true`** (env ili DB override; ima prednost nad postavkom).

Fail-safe: ako flag ili pretraga postavki baci izuzetak, izolacija ostaje UKLJUČENA.

## Izvorne datoteke

| Oblast                                          | Datoteka                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tabele signala + podudaranje                    | `open-sse/services/accountFallback.ts`                                                                        |
| Terminalizacija / trajnost                      | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Opseg automatskog onemogućavanja                | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Inline klasifikacija                            | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Izuzetak oporavka terminalnog stanja            | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Runtime učitavanje prilagođenih ključnih riječi | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI postavki                                     | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

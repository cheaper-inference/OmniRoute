# Account-Ban / Banned-Keyword Detection (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute pregleda odzive na napake navzgor za signale, ki kažejo na ponudnika** račun je trajno mrtev** (začasno/deaktivirano/prepovedano s ToS) in, ko se ujema, to povezavo premakne v** stanje terminala `banned`** zato ni več izbran za zahteve. To je tisto** Nastavitve → Odpornost → Prepovedane ključne besede** konfigurira kartico z nastavitvami (»Dodatne ključne besede, ki sprožijo zaznavanje trajne prepovedi računa. Vedno veljajo vgrajene ključne besede.«).

Ta stran dokumentira vgrajeni seznam, potek zaznavanja, njegov obseg, kako varno dodati ključne besede po meri in kako obnoviti označeno povezavo. Končno stanje samo je del modela odpornosti — glej [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminalna stanja").

**Vir resnice:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` za neterminalni razred preverjanja (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) in za vejo 403, ki ga uporablja.

## Vgrajene ključne besede

Teh 7 podnizov vedno velja (ne razlikuje med velikimi in malimi črkami), ne glede na kateri koli seznam po meri:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Ta seznam se razvija, ko ponudniki spreminjajo besedilo prepovedi. Verodostojna kopija je `ACCOUNT_DEACTIVATED_SIGNALS` v `open-sse/services/accountFallback.ts`; zgornji blok obravnavajte kot posnetek.

### Ni prepoved: operaterjevi pozivi za preverjanje

`verify your account to continue`** nekoč** na zgornjem seznamu. To ni signal prepovedi in zdaj živi v `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, ki se uvršča med obnovljive `PROJECT_ROUTE_ERROR` in ne kot terminalizacijo povezave.

Google Cloud Code / Antigravity ga vrne kot `403 VALIDATION_REQUIRED`. Je** prehodno in se sproži na zdravih računih s polno kvoto** — izmerjeno pri uvajanju v živo (2026-09-25, `proxy_logs`): ena povezava Antigravity je vrnila 33 od teh 403 v 10 minutah in ostala `active`, medtem ko je sorodniško povezavo, ki je imela 100 % svoje kvote na vseh 17 oknih, trajno prepovedal** samski** eno. Edina razlika je bila, kateri poskus je bil postrežen.

Razlika je pomembna, ker je terminalsko ujemanje `permanent: true` (1-letno ohlajanje, nikoli samodejna obnovitev), medtem ko operater počisti poziv za preverjanje v brskalniku. Zaradi ohranjanja besedne zveze na seznamu prepovedi je tudi veja 403 kode v oblaku, ki jo je mogoče obnoviti, v `classifyProviderError` nedosegljiva za to besedilo, ker je `accountDeactivated` ovrednoten najprej — zato se obnovitev projektne poti, dodana za Gemini Code Assist v [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) in [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nikoli ni mogla zagnati.

Tri sosednje,** ločiti** signalne tabele _niso_ del zaznavanja prepovedanih ključnih besed:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota osiromašen (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** neterminalni** ; osvežitev žetona se lahko obnovi.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** neterminalni** ; operater mora ponovno preveriti račun navzgor. Živi v `open-sse/services/errorClassifier.ts` (druga dva živita v `accountFallback.ts`). Glejte zgornji razdelek.

Opomba: pogosti prehodni izrazi, kot je**`rate limit`** / `429` obravnava pot omejitve hitrosti / ohlajanja povezave in so** ne** signali za prepoved.

## Pretok zaznavanja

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

- Tekma je a** podniz, ki ne razlikuje med velikimi in malimi črkami** išči po odgovoru** telo** (`isAccountDeactivated`, `accountFallback.ts`).
- A** vgrajena** ključna beseda šteje samo po besedah ponudnika. Stran HTML prihaja iz posrednika ali CDN pred ponudnikom, zato ni razsodba. Tudi ključna beseda, ki jo napaka ponavlja samo med narekovaji (`Unknown value: '...'`), ni ena.** Po meri** ključne besede nimajo nobene izjeme.
- Trajna terminalizacija `banned` se sproži na telesu signala prepovedi pri katerem koli statusu HTTP** razen 408, 429 in 5xx** (prehodno stanje, ki navaja samo frazo prepovedi, ni prepoved), prek `markAccountUnavailable` → `checkFallbackError`. Čim ožji**`deactivated`** oznaka je zapisana z vgrajeno potjo `chatCore.ts` na**HTTP 401/403** (razvrščeno prek `classifyProviderError` → `ACCOUNT_DEACTIVATED`), ko povezava nima rezervnih ključev API in jo zgornja nastavitev izklopi. Ko je nastavitev izklopljena ali zunaj njenega obsega, ta pot zapiše `banned` in pusti `isActive` kot je. Upoštevajte, da pot `markAccountUnavailable()` zapiše _drugačen_ status terminala —**`expired`** — za isti signal `ACCOUNT_DEACTIVATED` (prek `resolveTerminalConnectionStatus`), tako da se lahko ista prepoved pojavi kot `deactivated` ali `expired` odvisno od tega, katera pot je obravnavala odgovor. (Starejši komentar kode pravi "ko telo 401 vsebuje te nize" —, kar podcenjuje trenutno vedenje.)
- Povezava `banned` je izključena iz izbire povsod, kjer so statusi terminalov filtrirani (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Obseg — kateri ponudniki so pregledani

**Vsi ponudniki.** Preverjanje poteka v splošnem cevovodu za obravnavo napak, tako da vsaka neuspela zahteva navzgor teče skozi —.** ne** pritrjen na OAuth/subscription strgala. Nastalo končno stanje je per** povezava** , ne na ponudnika.

Kljub temu so vgrajeni _nizi_ usmerjeni k ponudnikom subscription/OAuth z dejanskim tveganjem prepovedi (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Ponudnik ključa API bo sprožil detektor le, če njegovo telo napake dobesedno vsebuje enega od podnizov.

`autoDisableBannedScope` (`all` | `subscription`, privzeto `all`) nadzoruje, ali ujemanje obrne tudi `isActive=false`. `subscription` pomeni sedeže v slogu prijave (plačane naročnine in brezplačni računi, vključno s sejami spletnih piškotkov). Še vedno beleži `testStatus=banned` za predplačniške ključe API, vendar jih pusti v usmerjevalni skupini. Vzdržljiva zasnova je preglasitev za vsakega ponudnika in račun; globalni enum je prvi rez.

Če je `autoDisableBannedAccounts` izklopljen (privzeto) ali zunaj obsega, zavrnjeni račun ohrani `isActive=true`. Še vedno ne prejema prometa, ker ga sam status `banned` izključuje iz izbire, občasni test zdravja poverilnic pa ga preskoči: uspešen preizkus poverilnic ne dokazuje, da je navzgor umaknil zavrnitev. Opravila v ozadju, ki sama pokličejo navzgor (sinhronizacija modela, preverjanje stanja modela, pingi kvote in prebujanja, ponastavitev kreditov, dnevna prijava), prav tako preskočijo račun `banned`. Osvežitev žetona, neuspešen preizkus povezave ali novo ohlajanje ne nadomestijo stanja `banned` računa, ki je ostal vključen.

## Prepovedane ključne besede po meri

Dodajte ali odstranite ključne besede** Nastavitve → Odpornost → Prepovedane ključne besede** (ostal kot globalna nastavitev `customBannedSignals` prek `PATCH /api/settings`). So** dodano k** vgrajeni seznam — ni nikoli nadomestni — in vroče ponovno nalaganje pri shranjevanju (in ob zagonu) prek `setCustomBannedSignals()`. Vsaka ključna beseda je omejena na 200 znakov; ni omejitve dolžine polja.

**⚠ Lažno pozitivno tveganje — izberite posebne fraze.** Zaznavanje je neobdelano ujemanje podniza v celotnem telesu odgovora, ujemanje pa je** trajno** (1-letno ohlajanje, ročna obnovitev). Široka ključna beseda lahko prepreči popolnoma zdravo povezavo:

- **slabo:** `quota`, `limit`, `error`, `denied` — se pojavijo v številnih prehodnih napakah.
- **dobro:** polni prepovedni stavki, npr. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Dajte prednost najdaljši nedvoumni frazi, ki jo ponudnik vrne ob resnični prepovedi. Če ste v dvomih, si najprej oglejte `lastError` povezave in nato dodajte natančno besedilo.

## Obnovitev označene povezave

Stanja terminala `banned` / `deactivated`** nikoli samodejno obnovi** (izključeni so iz kljukice za proaktivno obnovitev — samo ohlajanja `unavailable` se obnovijo sami). Operater jih mora izrecno počistiti:

1. **Ponovno preizkusite povezavo** — armaturno ploščo** Test** dejanje (`POST /api/providers/{id}/test`); uspešna sonda ponastavi `testStatus` na `active` in počisti polja z napakami.
2. **Ponovno overite/uredite poverilnice** — za ponudnike OAuth, znova se prijavite; za ponudnike ključev API shranite nov ključ. Ponudnik poti create/import nastavi `isActive = true`. Sama osvežitev žetona ne počisti računa, ki je ostal vključen.
3. **Ponovno omogočite povezavo** — če je samodejno onemogočanje nastavljeno `isActive = false` (obseg `all` ali `subscription` za povezavo OAuth/cookie/session ), ga znova vklopite, ko popravite račun. Če je račun ostal vključen, ga izklopite in znova vklopite. Kakor koli že, lahko naslednji občasni preizkus poverilnic počisti stanje, razen pri računih Kimi Coding, katerih zavrnitev ne počisti noben preskus povezave.

Ni ločenega gumba »počisti zastavico prepovedi«, obnovitev — je ponovno testirana, ponovno avtorizirana ali ponovno omogočena, kar ustreza splošnemu pravilu o stanju terminala v [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Izolacija preizkusov (preizkus vseh modelov)

**Napaka, ki izvira iz preizkusa** (pošiljanja za preizkus vseh modelov /
preverjanje stanja, izvedena znotraj `runAsProbe`), nikoli ne odstrani povezave
iz nabora (#9817): napaka se **zabeleži zaradi vidnosti** (`last_error`,
`last_error_type`, `error_code`, `last_error_at`), vendar se preskočijo
**vse** spremembe usmerjanja — obdobja mirovanja, končno stanje (`banned` /
`deactivated` / `credits_exhausted`), zaklepi posameznih modelov, odklopnik
ponudnika, 5-minutni predpomnilnik kvote, osvežitev žetona OAuth in samodejno
onemogočanje. Deaktivacijo povzroči samo napaka na poti dejanske zahteve.
Zabeležena napaka omogoča, da je označen račun viden na nadzorni plošči,
medtem ko še naprej obdeluje promet.

Enotna točka odločanja je `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), ki jo preveri **vsako** mesto, ki bi lahko
zaradi napake, izvirajoče iz preizkusa, spremenilo stanje usmerjanja:

- `markAccountUnavailable` (`auth.ts`) — samo beleženje (neobdelano besedilo
  `lastError`, `lastErrorType`, `errorCode`, `lastErrorAt`; namenoma **brez**
  `backoffLevel`, ki bi sprožil samodejno zmanjševanje ob izbiranju in izbrisal
  zapis)
- `maybeAutoDisableBannedAccount` — brez samodejnega onemogočanja
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (samo beleženje,
  brez končnega stanja `credits_exhausted`), GEO_BLOCKED (brez 24-urne
  izključitve), MODEL_NOT_FOUND (brez `lockModel`), preklop na drug račun ob
  napaki codex 429 (brez `markCodexScopeRateLimited`, brez trajno shranjenega
  `rate_limited_until`, brez brisanja afinitete seje), `persistCodexQuotaState`
  (brez zapisovanja stanja kvote, brez razveljavitve predpomnilnika),
  `recordKeyHealthStatus` (izbirnik ključev glede na stanje ostane nedotaknjen)
- Osvežitev OAuth — tako proaktivna osvežitev v osnovi izvajalnika
  (`base.ts` `execute()`, brez porabe rotacije osvežitvenega žetona) kot
  reaktivna pot 401/403 v `chatCore` (brez deaktivacije `expired`)
- `chat.ts` — odklopnik ponudnika in 5-minutni predpomnilnik kvote
  (`markAccountExhaustedFrom429`) se nikoli ne poslabšata

Zabeležena napaka omogoča, da je označen račun viden na nadzorni plošči, medtem
ko še naprej obdeluje promet. Opomba: zapis preizkusa shrani **neobdelano**
(neskrajšano) besedilo napake, za razliko od krajšanja na dejanski poti z
`slice(0,100)`.

Upravljavci, ki preizkus vseh modelov uporabljajo kot vzdrževalno orodje, lahko
obnovijo preteklo vedenje (preizkus se šteje kot dejansko ustvarjanje) na enega
od naslednjih načinov:

- z nastavitvijo `probeCanDisable` (`POST /api/settings` z
  `{"probeCanDisable": true}` ali z neposrednim urejanjem zbirke podatkov
  `key_value`) ali
- z zastavico funkcije **`PROBE_CAN_DISABLE=true`** (preglasitev prek okolja ali
  zbirke podatkov; ima prednost pred nastavitvijo).

Varno privzeto vedenje: če preverjanje zastavice ali nastavitve sproži napako,
izolacija ostane VKLOPLJENA.

## Izvorne datoteke

| Področje                                        | Datoteka                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tabele signalov + ujemanje                      | `open-sse/services/accountFallback.ts`                                                                        |
| Zaključevanje / trajno shranjevanje             | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Obseg samodejnega onemogočanja                  | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Sprotno razvrščanje                             | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Izključitev obnovitve končnega stanja           | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Nalaganje ključnih besed po meri med izvajanjem | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Uporabniški vmesnik nastavitev                  | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

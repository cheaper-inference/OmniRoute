# Account-Ban / Banned-Keyword Detection (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute nuskaito atsakymus į klaidas ir ieško signalų, nurodančių teikėją** paskyra visam laikui mirusi** (sustabdytas / išjungtas / uždraustas TS) ir, kai sutampa, perkelia tą ryšį į** terminalo `banned` būsena** todėl jis nebepasirenkamas užklausoms. Štai ką** Nustatymai → atsparumas → uždrausti raktiniai žodžiai** nustatymų kortelė sukonfigūruoja ("Papildomi raktiniai žodžiai, suaktyvinantys nuolatinio paskyros uždraudimo aptikimą. Integruoti raktiniai žodžiai visada taikomi.").

Šiame puslapyje dokumentuojamas integruotas sąrašas, aptikimo eiga, jo apimtis, kaip saugiai pridėti pasirinktinių raktinių žodžių ir kaip atkurti pažymėtą ryšį. Pati galinė būsena yra atsparumo modelio — dalis, žr. [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) („Galinės būsenos“).

**Tiesos šaltinis:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plius `open-sse/services/errorClassifier.ts` ne terminalo tikrinimo klasei (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) ir 403 šakai, kuri ją naudoja.

## Integruoti raktiniai žodžiai

Šios 7 poeilutės visada taikomos (neskiriamos didžiosios ir mažosios raidės), neatsižvelgiant į pasirinktinį sąrašą:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Šis sąrašas tobulinamas, kai paslaugų teikėjai keičia savo draudimo formuluotę. Autoritetinga kopija yra `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; traktuokite aukščiau esantį bloką kaip momentinį vaizdą.

### Ne draudimas: operatoriaus reikalaujami patvirtinimo raginimai

`verify your account to continue`** būdavo** aukščiau esančiame sąraše. Tai nėra uždraudimo signalas ir dabar gyvena `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, kuris klasifikuojamas kaip atkuriamas `PROJECT_ROUTE_ERROR` o ne nutraukia ryšį.

Google Cloud Code / Antigravity grąžina jį kaip `403 VALIDATION_REQUIRED`. Tai yra** trumpalaikiai ir suveikia sveikos, visiškai kvotos sąskaitos** — išmatuotas naudojant tiesioginį diegimą (2026-09-25, `proxy_logs`): vienas Antigravity ryšys per 10 minučių grąžino 33 iš šių 403 ir liko `active`, o brolis ryšys, turintis 100 % savo kvotos visuose 17 langų, buvo visam laikui uždraustas** viengungis** vienas. Vienintelis skirtumas buvo tas, kuris bandymas buvo įteiktas.

Skirtumas yra svarbus, nes terminalo atitiktis yra `permanent: true` (1 metų atšalimas, niekada automatiškai neatsinaujina), o operatorius išvalo patvirtinimo raginimą naršyklėje. Išlaikius frazę draudimų sąraše, atkuriamoji debesies kodo 403 šaka `classifyProviderError` buvo nepasiekiama šiai formuluotei, nes `accountDeactivated` įvertinamas pirmiausia — todėl projekto maršruto atkūrimas, pridėtas prie Gemini Code Assist [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) ir [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) niekada negalėjo būti paleistas.

Trys gretimi,** atskiras** signalų lentelės _nėra_ uždraustų raktinių žodžių aptikimo dalis:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota išeikvotas (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminalas `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** neterminalus** ; žetono atnaujinimas gali atkurti.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** neterminalus** ; operatorius turi iš naujo patvirtinti paskyrą prieš srovę. Gyvena `open-sse/services/errorClassifier.ts` (kiti du gyvena `accountFallback.ts`). Žr. aukščiau esantį skyrių.

Pastaba: įprastos trumpalaikės frazės, pvz**`rate limit`** / `429` yra tvarkomi greičio ribojimo / ryšio aušinimo keliu ir yra** ne** draudimo signalai.

## Aptikimo srautas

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

- Rungtynės yra a** didžiųjų ir mažųjų raidžių poeilutė** ieškokite atsakymo** kūno** (`isAccountDeactivated`, `accountFallback.ts`).
- A** įmontuotas** raktinis žodis skaičiuojamas tik paties teikėjo žodžiais. HTML puslapis gaunamas iš įgaliotojo serverio arba CDN tiekėjo akivaizdoje, todėl tai nėra nuosprendis. Raktinis žodis, kurio klaida kartojasi tik tarp kabučių (`Unknown value: '...'`), taip pat nėra vienas.** Pasirinktinis** raktiniai žodžiai neturi nei vienos išimčių.
- Nuolatinis `banned` terminalas paleidžia uždrausto signalo kūną esant bet kokiai HTTP būsenai** išskyrus 408, 429 ir 5xx** (trumpalaikė būsena, kurioje cituojama tik uždraudimo frazė, nėra draudimas), per `markAccountUnavailable` → `checkFallbackError`. Kuo siauresnis**`deactivated`** etiketė parašyta eilutiniu `chatCore.ts` keliu**HTTP 401/403** (klasifikuojama per `classifyProviderError` → `ACCOUNT_DEACTIVATED`), kai ryšys neturi atsarginių API klavišų ir aukščiau esantis nustatymas jį išjungia. Kai nustatymas yra išjungtas arba už jo ribų, tas kelias įrašo `banned` ir palieka `isActive` tokį, koks jis yra. Atkreipkite dėmesį, kad `markAccountUnavailable()` kelias įrašo _skirtingą_ terminalo būseną —**`expired`** — tam pačiam `ACCOUNT_DEACTIVATED` signalui (per `resolveTerminalConnectionStatus`), todėl tas pats draudimas gali būti rodomas kaip `deactivated` arba `expired` priklausomai nuo to, kuris kelias apdorojo atsakymą. (Senesnio kodo komentare sakoma: „kai 401 turinyje yra šios eilutės“ —, kuris nepakankamai įvertina dabartinį elgesį.)
- `banned` ryšys neįtraukiamas į pasirinkimą visur, kur filtruojamos terminalų būsenos (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Apimtis — kurie tiekėjai yra nuskaitomi

**Visi tiekėjai.** Patikra vykdoma bendrajame klaidų apdorojimo vamzdyne, kad kiekviena nesėkminga prieš srovę užklausa tekėtų per —.** ne** vartais į OAuth/subscription grandiklius. Gauta galinė būsena yra per** ryšį** , ne vienam teikėjui.

Be to, įtaisytosios _stygos_ yra orientuotos į subscription/OAuth teikėjus, turinčius realią draudimo riziką (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). API rakto teikėjas suaktyvins detektorių tik tuo atveju, jei jo klaidos korpuse tiesiogine prasme yra viena iš eilučių.

`autoDisableBannedScope` (`all` | `subscription`, numatytasis `all`) valdo, ar atitikmuo taip pat apverčia `isActive=false`. `subscription` reiškia prisijungimo stiliaus vietas (mokamas abonementas ir nemokamas paskyras, įskaitant žiniatinklio slapukų seansus). Ji vis tiek įrašo `testStatus=banned` už išankstinio apmokėjimo API raktus, bet palieka juos nukreipimo telkinyje. Patvarus dizainas yra vieno teikėjo ir paskyros nepaisymas; pasaulinis enum yra pirmasis sumažinimas.

Kai `autoDisableBannedAccounts` išjungtas (numatytasis) arba nepatenka į taikymo sritį, atmesta paskyra išlaiko `isActive=true`. Jis vis tiek negauna srauto, nes vien dėl `banned` būsenos jis neįtraukiamas į atranką, o atliekant periodinį kredencialų sveikatos patikrinimą jis praleidžiamas: sėkmingas kredencialų patikrinimas neįrodo, kad prieš srovę buvo panaikintas atsisakymas. Foninės užduotys, kurios pačios iškviečia ankstesnįjį srautą (modelio sinchronizavimas, modelio būklės patikrinimas, kvotos ping ir pažadinimai, kreditų nustatymas iš naujo, kasdienė registracija), taip pat praleidžia `banned` paskyrą. Ženklo atnaujinimas, nepavykęs ryšio testas arba naujas atvėsimas nepakeičia paskyros, kuri buvo palikta įjungta `banned` būsenos.

## Tinkinti uždrausti raktažodžiai

Pridėti arba pašalinti raktinius žodžius** Nustatymai → Atsparumas → Uždrausti raktiniai žodžiai** (išliko kaip visuotinis `customBannedSignals` nustatymas per `PATCH /api/settings`). Jie yra** pridėta prie** integruotas sąrašas — niekada nepakeičiamas — ir įkeliamas iš naujo išsaugojus (ir paleidžiant) per `setCustomBannedSignals()`. Kiekvienas raktinis žodis neviršija 200 simbolių; nėra masyvo ilgio apribojimo.

**⚠ Klaidingai teigiama rizika — pasirinkite konkrečias frazes.** Aptikimas yra neapdorota poeilutės atitiktis visame atsakymo korpuse, o atitiktis yra** nuolatinis** (1 metų vėsinimas, rankinis atkūrimas). Platus raktinis žodis gali uždrausti visiškai sveiką ryšį:

- **Blogai:** `quota`, `limit`, `error`, `denied` — atsiranda daugelyje trumpalaikių klaidų.
- **Gerai:** pilni draudimo sakiniai, pvz., `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Pirmenybę teikite ilgiausiai nedviprasmiškai frazei, kurią teikėjas grąžina uždraudęs. Jei abejojate, pirmiausia žiūrėkite ryšio `lastError`, tada pridėkite tikslią formuluotę.

## Atkuriamas pažymėtas ryšys

Terminalo `banned` / `deactivated` būsenos** niekada neatkurti automatiškai** (jie neįtraukiami į aktyvaus atkūrimo varnelę — tik `unavailable` cooldowns atsigauna savaime). Operatorius turi juos aiškiai pašalinti:

1. **Iš naujo patikrinkite ryšį** — prietaisų skydelyje** Testas** veiksmas (`POST /api/providers/{id}/test`); sėkmingas zondas iš naujo nustato `testStatus` į `active` ir išvalo klaidų laukus.
2. **Iš naujo autentifikuokite / redaguokite kredencialus** — OAuth teikėjams, prisijunkite dar kartą; API rakto teikėjams išsaugokite naują raktą. Teikėjas create/import maršrutai nustatyti `isActive = true`. Vien tik prieigos rakto atnaujinimas neišvalo įjungtos paskyros.
3. **Iš naujo įjunkite ryšį** — jei automatinis išjungimas nustatė `isActive = false` (apimtis `all` arba `subscription` OAuth/cookie/session ryšiui), vėl įjunkite jį sutvarkę paskyrą. Jei paskyra liko įjungta, išjunkite ir vėl įjunkite. Bet kuriuo atveju kitas periodinis kredencialų patikrinimas gali išvalyti būseną, išskyrus Kimi Coding“ paskyras, kurių atsisakymo nepašalina joks ryšio testas.

Nėra atskiro mygtuko „išvalyti draudimo vėliavėlę“. — atkūrimas iš naujo išbandomas, iš naujo patvirtinamas arba iš naujo įgalinamas, atitinkantis bendrąją [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) terminalo būsenos taisyklę.

## Patikros užklausų izoliavimas (visų modelių testavimas)

**Patikros užklausos sukelta klaida** (visų modelių testavimo / būklės patikros iškvietimai, vykdomi
`runAsProbe` viduje) niekada nepašalina ryšio iš telkinio (#9817): ji yra
**įrašoma matomumo tikslais** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), tačiau praleidžiamas **kiekvienas** užklausų nukreipimo pakeitimas — atvėsimo laikotarpiai, galutinė
būsena (`banned` / `deactivated` / `credits_exhausted`), konkretaus modelio blokavimai,
teikėjo grandinės pertraukiklis, 5 minučių kvotos podėlis, OAuth prieigos rakto atnaujinimas
ir automatinis išjungimas. Deaktyvinama tik dėl klaidos tikros užklausos kelyje. Įrašyta
klaida leidžia pažymėtą paskyrą matyti valdymo skydelyje, nors ji ir toliau
aptarnauja srautą.

Vienintelis sprendimo priėmimo taškas yra `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), kurį tikrina **kiekviena** vieta, galinti
pakeisti užklausų nukreipimo būseną dėl patikros užklausos sukeltos klaidos:

- `markAccountUnavailable` (`auth.ts`) — tik įrašymas (`lastError` neapdorotas tekstas,
  `lastErrorType`, `errorCode`, `lastErrorAt`; sąmoningai **be**
  `backoffLevel`, nes jis paleistų automatinį slopinimą pasirinkimo metu ir ištrintų
  įrašą)
- `maybeAutoDisableBannedAccount` — automatiškai neišjungiama
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (tik įrašymas,
  be galutinės `credits_exhausted` būsenos), GEO_BLOCKED (be 24 val. išskyrimo),
  MODEL_NOT_FOUND (be `lockModel`), codex 429 paskyros perjungimo mechanizmas
  (be `markCodexScopeRateLimited`, be išsaugomo `rate_limited_until`, neišvalant
  seanso susiejimo), `persistCodexQuotaState` (neįrašant kvotos būsenos,
  neatšaukiant podėlio galiojimo), `recordKeyHealthStatus` (rakto būklės keitiklis
  neliečiamas)
- OAuth atnaujinimas — tiek aktyvusis atnaujinimas vykdytojo bazėje
  (`base.ts` `execute()`, nesunaudojant atnaujinimo prieigos rakto rotacijos), tiek
  reaktyvusis 401/403 kelias `chatCore` viduje (be `expired` deaktyvinimo)
- `chat.ts` — teikėjo grandinės pertraukiklio ir 5 minučių kvotos podėlio
  (`markAccountExhaustedFrom429`) būsena niekada nepabloginama

Įrašyta klaida leidžia pažymėtą paskyrą matyti valdymo skydelyje,
nors ji ir toliau aptarnauja srautą. Pastaba: patikros įraše saugomas **neapdorotas**
(nesutrumpintas) klaidos tekstas, kitaip nei tikrame kelyje, kuriame jis sutrumpinamas naudojant `slice(0,100)`.

Operatoriai, naudojantys visų modelių testavimą kaip priežiūros įrankį, gali atkurti ankstesnę
elgseną (patikros užklausa laikoma tikru generavimu) vienu iš šių būdų:

- nustatymu `probeCanDisable` (`POST /api/settings` su
  `{"probeCanDisable": true}` arba tiesiogiai redaguojant `key_value` duomenų bazėje), arba
- funkcijos žyma **`PROBE_CAN_DISABLE=true`** (aplinkos kintamasis arba DB perrašymas; turi viršenybę prieš
  nustatymą).

Apsauga nuo gedimų: jei žymos arba nustatymų paieška sukelia klaidą, izoliavimas lieka ĮJUNGTAS.

## Šaltinio failai

| Sritis                                          | Failas                                                                                                        |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signalų lentelės + atitiktis                    | `open-sse/services/accountFallback.ts`                                                                        |
| Užbaigimas / išsaugojimas                       | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Automatinio išjungimo aprėptis                  | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Įterptinis klasifikavimas                       | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Galutinės būsenos atkūrimo išimtis              | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Pasirinktinių raktažodžių įkėlimas vykdymo metu | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Nustatymų naudotojo sąsaja                      | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

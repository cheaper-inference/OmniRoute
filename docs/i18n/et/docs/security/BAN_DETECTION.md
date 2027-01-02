# Account-Ban / Banned-Keyword Detection (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute otsib ülesvoolu veavastuseid signaale, mis viitavad teenusepakkujale** konto on jäädavalt surnud** (peatatud / desaktiveeritud / teenusetingimustega keelatud) ja vastavuse korral teisaldab selle ühenduse** terminali `banned` olek** seega pole seda enam päringute jaoks valitud. See on see, mida** Seaded → Vastupidavus → Keelatud märksõnad** seadete kaart konfigureerib ("Täiendavad märksõnad, mis käivitavad püsiva kontoblokeeringu tuvastamise. Sisseehitatud märksõnad kehtivad alati.").

Sellel lehel dokumenteeritakse sisseehitatud loend, tuvastamisvoog, selle ulatus, kohandatud märksõnade ohutu lisamine ja märgistatud ühenduse taastamine. Lõppolek ise on osa vastupidavusmudelist — vt [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminal states").

**Tõe allikas:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), pluss `open-sse/services/errorClassifier.ts` mitteterminali kinnitusklassi (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) ja seda tarbiva 403 haru jaoks.

## Sisseehitatud märksõnad

Need 7 alamstringi kehtivad alati (suur- ja suurtähtede tundetu), olenemata kohandatud loendist:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> See loend areneb, kui teenusepakkujad muudavad keelu sõnastust. Autoriteetne koopia on `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; käsitlege ülaltoodud plokki hetketõmmisena.

### Pole keeld: operaatori poolt rakendatavad kinnitusviibad

`verify your account to continue`** varem oli** ülaltoodud loendis. See ei ole keelusignaal ja elab nüüd `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, mis liigitatakse pigem taastatavaks `PROJECT_ROUTE_ERROR` kui ühenduse lõpetamiseks.

Google Cloud Code / Antigravity tagastab selle `403 VALIDATION_REQUIRED`. On küll** mööduvad ja süttib tervetel, täielikult kvoodiga kontodel** — mõõdetuna reaalajas juurutamisel (2026-09-25, `proxy_logs`): üks Antigravity ühendus tagastas 33 neist 403-st 10 minuti jooksul ja jäi `active`, samas kui õdeühendus, mis omas 100% oma kvoodist kõigis 17 aknas, keelati jäädavalt** vallaline** üks. Ainus erinevus oli selles, milline katse serveerida juhtus.

Eristamine on oluline, kuna terminali vaste on `permanent: true` (1-aastane jahtumine, ei taastu kunagi automaatselt), samas kui operaator kustutab brauseris kinnitusviipa. Fraasi keeluloendis hoidmine muutis selle sõnastuse jaoks kättesaamatuks ka taastatava pilvkoodi 403 haru `classifyProviderError`, kuna `accountDeactivated` hinnatakse kõigepealt — nii et [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) ja [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) Gemini Code Assist jaoks lisatud projektimarsruudi taastamist ei saa kunagi käivitada.

Kolm kõrvuti asetsevat,** eraldi** signaalitabelid _ei ole_ osa keelatud märksõna tuvastamisest:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota tühjenenud (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → klemm `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** mitteterminaalne** ; märgivärskendus võib taastuda.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** mitteterminaalne** ; operaator peab konto ülesvoolu uuesti kinnitama. Elab `open-sse/services/errorClassifier.ts` (teised kaks elavad `accountFallback.ts`). Vaadake ülaltoodud jaotist.

Märkus: tavalised mööduvad fraasid nagu**`rate limit`** / `429` käideldakse kiirusepiirangu / ühenduse jahtumise teel ja need on** mitte** keelusignaalid.

## Avastamise voog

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

- Matš on a** tõstutundlik alamstring** otsi vastusest** keha** (`isAccountDeactivated`, `accountFallback.ts`).
- A** sisseehitatud** märksõna loeb ainult pakkuja enda sõnadega. HTML leht pärineb puhverserverist või CDN st pakkuja ees, seega pole see kohtuotsus. Märksõna, mida viga kordub ainult jutumärkide vahel (`Unknown value: '...'`), ei ole ka üks.** Kohandatud** märksõnadel pole kumbagi erandit.
- Püsiv `banned` terminal vallandab keelatud signaaliga keha mis tahes HTTP olekus** välja arvatud 408, 429 ja 5xx** (mööduv olek, mis tsiteerib ainult keelufraasi, ei ole keeld), `markAccountUnavailable` → `checkFallbackError` kaudu. Mida kitsam**`deactivated`** silt on kirjutatud tekstisisese `chatCore.ts` teega**HTTP 401/403** (klassifitseeritud `classifyProviderError` → `ACCOUNT_DEACTIVATED` kaudu), kui ühendusel pole API klahve ja ülaltoodud seadistus lülitab selle välja. Kui seadistus on välja lülitatud või väljaspool selle ulatust, kirjutab see tee `banned` ja jätab `isActive` selliseks, nagu see on. Pange tähele, et `markAccountUnavailable()` tee kirjutab _erineva_ terminali oleku —**`expired`** — sama `ACCOUNT_DEACTIVATED`-signaali jaoks ( `resolveTerminalConnectionStatus` kaudu), nii et sama keeld võib olla kas `deactivated` või `expired` sõltuvalt sellest, milline tee vastust käsitles. (Vanem koodikommentaar ütleb "kui 401 keha sisaldab neid stringe" —, mis alahinnab praegust käitumist.)
- `banned` ühendus jäetakse valikust välja kõikjal, kus terminali olekud filtreeritakse (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Kontrollige — milliseid teenusepakkujaid kontrollitakse

**Kõik pakkujad.** Kontrollimine toimub üldises veakäsitluse torujuhtmes, et iga ebaõnnestunud ülesvoolu päring voolab läbi — see on** mitte** OAuth/subscription kaabitsatega suletud. Saadud terminali olek on per** ühendus** , mitte pakkuja kohta.

Sellegipoolest on sisseehitatud _stringid_ suunatud subscription/OAuth pakkujatele, kellel on reaalne keelurisk (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). API-võtme pakkuja käivitab detektori ainult siis, kui selle vea keha sisaldab sõna otseses mõttes üht alamstringi.

`autoDisableBannedScope` (`all` | `subscription`, vaikimisi `all`) määrab, kas vaste pöörab ka `isActive=false`. `subscription` tähendab sisselogimisstiilis istekohti (tasulisi tellimusi ja tasuta kontosid, sealhulgas veebiküpsiseande). See salvestab endiselt ettemakstud API-võtmete `testStatus=banned`, kuid jätab need marsruutimiskogumisse. Vastupidav disain on teenusepakkuja ja kontopõhine alistamine; ülemaailmne enum on esimene kärpe.

Kui `autoDisableBannedAccounts` on välja lülitatud (vaikeseade) või väljaspool ulatust, säilitab keeldutud konto `isActive=true`. See ei saa ikka veel liiklust, sest ainuüksi `banned` olek välistab selle valikust ja perioodiline mandaadi tervisekontroll jätab selle vahele: mandaadi testi läbimine ei tõesta, et ülesvoolu tühistas keeldumise. Taustatööd, mis helistavad iseseisvalt ülesvoolu (mudeli sünkroonimine, mudeli tervisekontroll, kvoodipingid ja äratused, krediidi lähtestamine, igapäevane registreerimine), jätavad vahele ka `banned` konto. Märgi värskendamine, ebaõnnestunud ühenduse test või uus jahtumine ei asenda sisse jäetud konto `banned`-olekut.

## Kohandatud keelatud märksõnad

Lisage või eemaldage märksõnu** Seaded → Vastupidavus → Keelatud märksõnad** (säilis globaalse `customBannedSignals` sättena `PATCH /api/settings` kaudu). Nad on** lisatud** sisseehitatud loend — ei asenda kunagi — ja laadi uuesti salvestamisel (ja käivitamisel) `setCustomBannedSignals()` kaudu. Iga märksõna piirang on 200 tähemärki; massiivi pikkuse piirangut ei ole.

**⚠ Valepositiivne risk — valige konkreetsed fraasid.** Tuvastamine on töötlemata alamstringi vaste kogu vastuse kehas ja vaste on** püsiv** (1-aastane jahtumine, käsitsi taastamine). Lai märksõna võib keelata täiesti terve ühenduse:

- **Halb:** `quota`, `limit`, `error`, `denied` — esinevad paljudes mööduvates vigades.
- **Hea:** täiskeelu laused, nt `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Eelistage pikimat ühemõttelist fraasi, mille teenusepakkuja tõelise keelu korral tagastab. Kui kahtlete, vaadake esmalt ühenduse `lastError` ja seejärel lisage täpne sõnastus.

## Lipuga märgitud ühenduse taastamine

Terminali `banned` / `deactivated` olekud** ei taasta kunagi automaatselt** (need jäetakse ennetava taastamise linnukesest välja — ainult `unavailable` jahtumisperioodid taastuvad iseenesest). Operaator peab need selgesõnaliselt kustutama:

1. **Katsetage ühendust uuesti** — armatuurlaud** Test** tegevus (`POST /api/providers/{id}/test`); edukas sond lähtestab `testStatus` väärtusele `active` ja tühjendab veaväljad.
2. **Mandaate uuesti autentimine / muutmine** — OAuth pakkujate jaoks, logige uuesti sisse; API-võtme pakkujate jaoks salvestage uus võti. Pakkuja create/import marsruudid määravad `isActive = true`. Ainuüksi žetooni värskendamine ei tühjenda sissejäetud kontot.
3. **Lubage ühendus uuesti** — automaatse keelamise korral määrake `isActive = false` (ulatus `all` või OAuth/cookie/session ühenduse puhul `subscription` ), lülitage see pärast konto parandamist uuesti sisse. Kui konto jäeti sisse, lülitage see välja ja uuesti sisse. Mõlemal juhul võib järgmine perioodiline mandaadi test oleku tühjendada, välja arvatud Kimi Coding kontodel, mille keeldumist ühenduse test ei kustuta.

Eraldi nuppu "Tühjenda keelu lipp" ei ole. — taastamist testitakse uuesti, autentitakse uuesti või lubatakse uuesti, mis vastab [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) üldisele terminali oleku reeglile.

## Kontrollpäringute isoleerimine (kõigi mudelite testimine)

**Kontrollpäringust pärinev tõrge** (mudelite kõigi testimine /
seisundikontrolli väljasaatmised, mis käivitatakse `runAsProbe` sees) ei eemalda
ühendust kunagi kogumist (#9817): see **salvestatakse nähtavuse tagamiseks**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), kuid jätab
vahele **kõik** marsruutimise muudatused — jahtumisperioodid, lõppolekud
(`banned` / `deactivated` / `credits_exhausted`), mudelipõhised lukustused,
pakkuja kaitselüliti, 5-minutilise kvoodivahemälu, OAuthi loa värskendamise ja
automaatse keelamise. Ühenduse inaktiveerib ainult tegeliku päringutee tõrge.
Salvestatud viga muudab märgistatud konto juhtpaneelil nähtavaks, samal ajal kui
see jätkab liikluse teenindamist.

Ainus otsustuskoht on `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), mida kasutavad **kõik** kohad, mis võiksid
kontrollpäringust pärineva tõrke tõttu marsruutimise olekut muuta:

- `markAccountUnavailable` (`auth.ts`) — ainult salvestamine (`lastError`
  töötlemata tekstina, `lastErrorType`, `errorCode`, `lastErrorAt`; teadlikult
  **ilma** väljata `backoffLevel`, mis käivitaks valimisaegse automaatse
  hääbumise ja kustutaks kirje)
- `maybeAutoDisableBannedAccount` — automaatset keelamist ei toimu
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (ainult
  salvestamine, lõppolekut `credits_exhausted` ei määrata), GEO_BLOCKED
  (24-tunnist välistamist ei toimu), MODEL_NOT_FOUND (`lockModel` ei kutsuta),
  codexi 429 konto rotatsiooni tõrkesiire (`markCodexScopeRateLimited` ei
  kutsuta, püsivat `rate_limited_until` väärtust ei määrata, seansisidusust ei
  tühjendata), `persistCodexQuotaState` (kvoodiolekut ei kirjutata,
  vahemälu ei kehtetustata), `recordKeyHealthStatus` (võtme seisundi rotaator
  jääb puutumata)
- OAuthi värskendamine — nii ennetav värskendamine täituri baasklassis
  (`base.ts` `execute()`, värskendusloa rotatsiooni ei kulutata) kui ka
  reaktiivne 401/403 tee moodulis `chatCore` (olekuga `expired` inaktiveerimist
  ei toimu)
- `chat.ts` — pakkuja kaitselülitit ega 5-minutilist kvoodivahemälu
  (`markAccountExhaustedFrom429`) ei halvendata kunagi

Salvestatud viga muudab märgistatud konto juhtpaneelil nähtavaks, samal ajal kui
see jätkab liikluse teenindamist. Märkus: kontrollpäringu kirje talletab
**töötlemata** (lühendamata) veateksti, erinevalt tegeliku tee
`slice(0,100)` kärpimisest.

Operaatorid, kes kasutavad kõigi testimist hooldustööriistana, saavad taastada
ajaloolise käitumise (kontrollpäringut käsitletakse tegeliku genereerimisena)
ühel järgmistest viisidest:

- säte `probeCanDisable` (`POST /api/settings` kehaga
  `{"probeCanDisable": true}` või otse `key_value` andmebaasikirjet muutes) või
- funktsioonilipp **`PROBE_CAN_DISABLE=true`** (keskkonna- või andmebaasi
  ülekirjutus; sellel on sätte ees prioriteet).

Tõrkekindlus: kui lipu või sätte otsing tekitab erandi, jääb isoleerimine SISSE.

## Lähtefailid

| Valdkond                                    | Fail                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signaalitabelid + vaste                     | `open-sse/services/accountFallback.ts`                                                                        |
| Lõpetamine / püsimällu salvestamine         | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Automaatse keelamise ulatus                 | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Tekstisisene klassifitseerimine             | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Lõppolekust taastamise välistamine          | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Kohandatud märksõnade käitusaegne laadimine | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Seadete kasutajaliides                      | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

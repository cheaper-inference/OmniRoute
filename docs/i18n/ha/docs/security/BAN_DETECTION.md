# Account-Ban / Banned-Keyword Detection (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute yana bincikar martanin kurakurai daga upstream domin gano alamomin da ke nuna cewa **an kashe asusun mai samarwa na dindindin** (an dakatar / an kashe / an hana shi saboda karya ToS), kuma idan aka sami daidaito, yana matsar da wannan haɗin zuwa **matsayin ƙarshe na `banned`** ta yadda ba za a ƙara zaɓarsa don buƙatu ba. Wannan shi ne abin da katin saitunan **Security → Banned Keywords** yake daidaitawa ("Ƙarin kalmomin da ke jawo gano hana asusu na dindindin. Kalmomin da aka gina a ciki suna aiki a koyaushe.").

Wannan shafin yana bayyana jerin da aka gina a ciki, tsarin ganowa, iyakarsa, yadda za a ƙara kalmomi na musamman cikin aminci, da yadda za a dawo da haɗin da aka yi wa alama. Matsayin ƙarshe da kansa wani ɓangare ne na tsarin jure matsala — duba
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Matsayai na ƙarshe").

**Tushen gaskiya:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
tare da `open-sse/services/errorClassifier.ts` don nau'in tabbatarwa marar ƙarshe
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) da kuma
reshen 403 da ke amfani da shi.

## Ginin kalmomin shiga

Waɗannan ƙananan igiyoyi 7 koyaushe suna aiki (masu rashin fahimta), ba tare da la'akari da kowane jerin al'ada ba:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Wannan jeri yana tasowa yayin da masu samarwa ke canza kalmomin hana su. Kwafin iko shine `ACCOUNT_DEACTIVATED_SIGNALS` a cikin `open-sse/services/accountFallback.ts`; ɗauki katangar da ke sama azaman hoto.

### Ba haramci ba: saƙon tabbatarwa mai aiki da mai aiki

`verify your account to continue`** ya kasance** a cikin jerin da ke sama. Ba siginar hanawa bane kuma yanzu yana rayuwa a cikin `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, wanda ke rarraba azaman `PROJECT_ROUTE_ERROR` mai murmurewa maimakon ƙare haɗin.

Google Cloud Code / Antigravity mayar da shi azaman `403 VALIDATION_REQUIRED`. Yana da** na wucin gadi da gobara a kan lafiyayyun, cikakkun asusun da aka keɓe** — wanda aka auna akan turawa kai tsaye (2026-09-25, `proxy_logs`): haɗin Antigravity ɗaya ya dawo 33 daga cikin waɗannan 403s cikin mintuna 10 kuma ya tsaya `active`, yayin da haɗin ɗan uwan da ke riƙe da 100% na adadin sa akan duk windows 17 an dakatar da shi ta dindindin.** guda ɗaya** daya. Bambancin kawai shine wanda ƙoƙarin da aka yi.

Bambance-bambancen yana da mahimmanci saboda wasan tasha shine `permanent: true` (sanyiwar shekara 1, ba ta sake dawowa ta atomatik), yayin da mai aiki yana share saƙon tabbatarwa a cikin mai bincike. Ajiye jimlar a cikin jerin haramcin kuma ya sanya reshe na Cloud-code 403 da za a iya dawo da shi a cikin `classifyProviderError` ba zai iya isa ga wannan kalmar ba, saboda ana kimanta `accountDeactivated` a farkon — don haka an ƙara dawo da hanyar aikin don Gemini Code Assist a [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) kuma [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ba zai taɓa gudana ba.

Uku makota,** ware** Tables na sigina _not_ ɓangare ne na gano kalmar da aka haramta:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota depleted (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → m `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** mara tasha** ; Alamar wartsakewa na iya murmurewa.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** mara tasha** ; dole ne ma'aikaci ya sake tabbatar da asusun a sama. Yana zaune a cikin `open-sse/services/errorClassifier.ts` (sauran biyun suna zaune a `accountFallback.ts`). Duba sashin da ke sama.

Lura: jimlar jimloli na yau da kullun kamar**`rate limit`** / `429` ana sarrafa su ta hanyar ƙimar-iyaka / haɗin-sanyi kuma suna** ba** ban sakonni.

## Gudun ganowa

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Wasan shine a** ƙananan igiyoyi marasa hankali** bincika a kan amsa** jiki** (`isAccountDeactivated`, `accountFallback.ts`).
- Ƙarshen `banned` na dindindin yana ƙone a kan haramtacciyar sigina a kowane matsayi HTTP** sai 408, 429 da 5xx** (Mataki na wucin gadi wanda kawai ke faɗin jumlar haram ba haram ba), ta hanyar `markAccountUnavailable` → `checkFallbackError`. Mafi kunkuntar**`deactivated`** alamar (`isActive=false` lokacin da haɗin ba shi da maɓallan API ) ta hanyar layin `chatCore.ts` a kan**HTTP 401/403** (an rarraba ta hanyar `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Lura hanyar `markAccountUnavailable()` tana rubuta matsayi na _different_ —**`expired`** — don siginar `ACCOUNT_DEACTIVATED` iri ɗaya (ta hanyar `resolveTerminalConnectionStatus`), don haka haramcin ɗaya zai iya fitowa kamar ko dai `deactivated` ko `expired` ya danganta da wace hanya ta karɓi amsa. (Sharhin lambar da ta gabata ta ce "lokacin da jiki na 401 ya ƙunshi waɗannan kirtani" — wanda ya rage halin yanzu.)
- An cire haɗin `banned` daga zaɓin duk inda aka tace tasha (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Iyaka — waɗanne providers ake bincikawa

**Duk providers.** Binciken yana gudana a cikin tsarin gama-gari na sarrafa kurakurai wanda
duk wata buƙatar upstream da ta gaza ke bi — **ba** a keɓance shi ga
OAuth/subscription scrapers ba. Matsayin terminal da ya haifar na kowane **connection** ne,
ba na kowane provider ba.

Duk da haka, ginannun _strings_ an tsara su ne musamman don subscription/OAuth
providers masu ainihin haɗarin dakatarwa (ChatGPT Web Codex, Claude Web, Codex, Muse Spark,
Antigravity). Provider mai amfani da API-key zai kunna detector ne kawai idan jikin kuskurensa
ya ƙunshi ɗaya daga cikin substrings ɗin a zahiri.

`autoDisableBannedScope` (`all` | `subscription`, tsoho `all`) yana sarrafa ko
dacewa da alama zai kuma saita `isActive=false`. `subscription` na nufin kujeru irin na shiga
(biyan kuɗin subscriptions da asusun kyauta, ciki har da zaman web-cookie). Har yanzu yana
rikodin `testStatus=banned` ga prepaid API keys amma yana barinsu a cikin routing
pool. Tsari mai ɗorewa shi ne override na kowane provider da kowane account; global
enum shi ne matakin farko.

## Kalmomin dakatarwa na musamman

Ƙara ko cire keywords a **Security → Banned Keywords** (ana adana su a matsayin global
setting na `customBannedSignals` ta hanyar `PATCH /api/settings`). Ana **ƙara su ga**
ginanniyar jerin — ba sa taɓa maye gurbinta — kuma suna yin hot-reload lokacin adanawa (da lokacin farawa)
ta hanyar `setCustomBannedSignals()`. An iyakance kowace keyword zuwa haruffa 200; babu
iyaka ga tsawon array.

**⚠ Haɗarin false-positive — zaɓi takamaiman jimloli.** Detection yana amfani da raw substring
match a kan dukan jikin response, kuma match ɗin **na dindindin** ne (cooldown na shekara 1,
farfadowa da hannu). Keyword mai faɗin ma’ana na iya dakatar da connection mai cikakkiyar lafiya:

- **Mara kyau:** `quota`, `limit`, `error`, `denied` — suna bayyana a kurakurai masu wucewa da yawa.
- **Mai kyau:** cikakkun jimlolin dakatarwa, misali `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`.

Fi son jimla mafi tsawo marar shakku da provider ke mayarwa idan an yi dakatarwa ta gaske. Idan
kana shakka, fara lura da `lastError` na connection, sannan ƙara ainihin kalmomin.

## Maido da connection da aka yi wa alama

Matsayin terminal na `banned` / `deactivated` **ba sa taɓa farfaɗowa ta atomatik** (an cire su
daga proactive-recovery tick — `unavailable` cooldowns ne kawai suke farfaɗowa da kansu).
Dole ne operator ya share su a sarari:

1. **Sake gwada connection** — aikin **Test** na dashboard
   (`POST /api/providers/{id}/test`); probe mai nasara yana sake saita `testStatus` zuwa
   `active` kuma yana share filayen kuskure.
2. **Sake tabbatar da izini / gyara credentials** — ga OAuth providers, sake gudanar da tsarin login
   / refresh; hanyoyin ƙirƙira/shigo da provider suna saita `isActive = true`.
3. **Sake kunna connection** — idan auto-disable ya saita `isActive = false`
   (scope `all`, ko `subscription` ga OAuth/cookie/session connection),
   sake kunna shi bayan gyara account.

Babu maɓallin "clear ban flag" na daban — farfadowa yana faruwa ne ta hanyar sake gwadawa, sake auth, ko
sake kunnawa, daidai da dokar terminal-state ta gama-gari a cikin
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Keɓe probe (model test-all)

**Gazawar da ta samo asali daga probe** (model test-all / health-check dispatches da aka aiwatar
a cikin `runAsProbe`) ba ta taɓa cire connection daga pool (#9817): ana
**rikodin ta don a iya gani** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`) amma tana tsallake **duk wani** sauyin routing — cooldowns, matsayin
terminal (`banned` / `deactivated` / `credits_exhausted`), per-model lockouts,
provider circuit breaker, quota cache na mintuna 5, OAuth token refresh
da auto-disable. Gazawar real request-path ce kawai take deactivating. Kuskuren da aka rikoda
shi ne yake sa account da aka yi wa alama ya bayyana a dashboard yayin da yake ci gaba da
samar da traffic.

Wurin yanke shawara guda ɗaya shi ne `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), wanda **kowane** wuri da zai iya
canza routing state saboda gazawar da ta samo asali daga probe ke tuntuɓa:

- `markAccountUnavailable` (`auth.ts`) — record-only (`lastError` raw text,
  `lastErrorType`, `errorCode`, `lastErrorAt`; da gangan **babu**
  `backoffLevel`, wanda zai kunna selection-time auto-decay ya kuma goge
  record ɗin)
- `maybeAutoDisableBannedAccount` — babu auto-disable
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (record-only,
  babu terminal `credits_exhausted`), GEO_BLOCKED (babu warewa na 24h),
  MODEL_NOT_FOUND (babu `lockModel`), codex 429 account-rotation failover
  (babu `markCodexScopeRateLimited`, babu `rate_limited_until` da aka adana, babu
  share session-affinity), `persistCodexQuotaState` (babu rubuta quota-state,
  babu cache invalidation), `recordKeyHealthStatus` (ba a taɓa key-health rotator
  ba)
- OAuth refresh — duka proactive refresh a executor base
  (`base.ts` `execute()`, ba a cinye refresh-token rotation ba) da
  reactive 401/403 path a cikin `chatCore` (babu `expired` deactivation)
- `chat.ts` — provider circuit breaker da quota cache na mintuna 5
  (`markAccountExhaustedFrom429`) ba sa taɓa lalacewa

Kuskuren da aka rikoda shi ne yake sa account da aka yi wa alama ya bayyana a dashboard
yayin da yake ci gaba da samar da traffic. Lura: probe record yana adana **raw**
(unsliced) error text, sabanin truncation na `slice(0,100)` a real path.

Operators da ke amfani da test-all a matsayin maintenance tool za su iya maido da
halayyar da aka saba da ita a baya (probe yana ƙidayuwa a matsayin real generation) ta ɗaya daga cikin:

- setting na `probeCanDisable` (`POST /api/settings` tare da
  `{"probeCanDisable": true}`, ko gyaran DB na `key_value` kai tsaye), ko
- feature flag **`PROBE_CAN_DISABLE=true`** (env ko DB override; yana rinjayar
  setting).

Fail-safe: idan binciken flag ko settings ya jefa kuskure, isolation zai ci gaba da kasancewa ON.

## Fayilolin tushe

| Abin da ya shafa                  | Fayil                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Jadawalan sigina + daidaitawa     | `open-sse/services/accountFallback.ts`                                                                        |
| Ƙarewa / adanawa                  | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Iyakar kashewa ta atomatik        | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Rarrabewa a cikin layi            | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Keɓance dawo da yanayin ƙarshe    | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Loda kalmomin musamman yayin aiki | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI na saituna                     | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

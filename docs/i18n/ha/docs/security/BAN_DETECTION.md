# Account-Ban / Banned-Keyword Detection (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute yana duban martanin kuskure na sama don alamun da ke nuna mai bayarwa** asusun ya mutu har abada** (an dakatar da / kashewa / ToS-banned) kuma, idan ya dace, matsar da wannan haɗin zuwa wani** tashar tashar `banned` state** don haka ba a sake zaɓe shi don buƙatun ba. Wannan shi ne abin da** Saitunan → Resilience → An Hana Mahimman kalmomi** saitin katin saitin ("Ƙarin kalmomin shiga waɗanda ke haifar da gano haramcin asusun dindindin. Gina-ginen kalmomin shiga koyaushe ana amfani da su.").

Wannan shafin yana tattara jerin abubuwan da aka gina a ciki, saurin ganowa, iyakarsa, yadda ake ƙara mahimman kalmomi na al'ada lafiya, da kuma yadda ake dawo da haɗin da aka yi alama. Ƙasar ta ƙarshe kanta wani ɓangare ne na ƙirar juriya — duba [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Ƙasashen Tasha").

**Tushen gaskiya:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), da `open-sse/services/errorClassifier.ts` don ajin tabbatarwa mara iyaka (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) da kuma reshe 403 da ke cinye shi.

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

- Wasan shine a** ƙananan igiyoyin da ba su da hankali** bincika a kan amsa** jiki** (`isAccountDeactivated`, `accountFallback.ts`).
- A** ginannen ciki** keyword yana ƙidaya kawai a cikin kalmomin mai bayarwa. Shafin HTML yana fitowa daga wakili ko CDN a gaban mai bayarwa, don haka ba hukunci ba ne. Kalma mai mahimmanci wanda kuskuren kawai ke maimaitawa tsakanin ƙididdiga (`Unknown value: '...'`) ba ɗaya ba ne.** Custom** keywords ba su da wani togiya.
- Ƙarshen `banned` na dindindin yana ƙone a kan haramtacciyar sigina a kowane matsayi HTTP** sai 408, 429 da 5xx** (matsayin wucin gadi wanda kawai ke faɗin jumlar haram ba haramun bane), ta hanyar `markAccountUnavailable` → `checkFallbackError`. Mafi kunkuntar**`deactivated`** An rubuta tambarin ta hanyar `chatCore.ts` na layi a kunne**HTTP 401/403** (classified via `classifyProviderError` → `ACCOUNT_DEACTIVATED`) lokacin da haɗin ba shi da maɓallan API da ke sama kuma saitin da ke sama yana kashe shi. Tare da saitin da aka kashe, ko a wajen iyakarsa, wannan hanyar ta rubuta `banned` kuma ta bar `isActive` yadda yake. Lura hanyar `markAccountUnavailable()` tana rubuta matsayi na _different_ —**`expired`** — don siginar `ACCOUNT_DEACTIVATED` iri ɗaya (ta hanyar `resolveTerminalConnectionStatus`), don haka haramcin ɗaya zai iya fitowa kamar ko dai `deactivated` ko `expired` ya danganta da wace hanya ta karɓi amsa. (Sharhin lambar da ta gabata ta ce "lokacin da jikin 401 ya ƙunshi waɗannan kirtani" — wanda ya rage halin yanzu.)
- An cire haɗin `banned` daga zaɓin duk inda aka tace tasha (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Matsakaicin — waɗanne masu samarwa ne aka bincika

**Duk masu samarwa.** Binciken yana gudana a cikin bututun sarrafa kurakurai wanda duk wani buƙatu na sama ya gaza ta hanyar — shine** ba** gated zuwa OAuth/subscription scrapers. Sakamakon tasha jihar ne per** haɗi** , ba kowane mai bayarwa ba.

Wannan ya ce, ginanniyar _strings_ an daidaita su zuwa masu samar da subscription/OAuth tare da haɗarin ban haƙiƙa (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Mai ba da maɓalli na API zai yi wa mai ganowa tuƙi ne kawai idan jikin kuskurensa ya ƙunshi ɗaya daga cikin ƙananan igiyoyi.

`autoDisableBannedScope` (`all` | `subscription`, tsoho `all`) yana sarrafa ko wasa kuma yana juye `isActive=false`. `subscription` yana nufin kujerun shiga irin na shiga (biyan biyan kuɗi da asusun kyauta, gami da zaman kuki na yanar gizo). Har yanzu yana rikodin `testStatus=banned` don maɓallan API da aka riga aka biya amma yana barin su a cikin tafkin. Zane mai ɗorewa shine mai ba da kyauta da kowane asusu; enum na duniya shine farkon yanke.

Tare da kashe `autoDisableBannedAccounts` (tsoho), ko a waje da iyaka, asusun da aka ƙi yana kiyaye `isActive=true`. Har yanzu ba ta samun zirga-zirga, saboda matsayin `banned` shi kaɗai ya keɓe shi daga zaɓin, kuma gwajin lafiya na lokaci-lokaci ya tsallake shi: gwajin shaidar wucewa baya tabbatar da cewa sama ta ɗaga ƙi. Ayyukan bayan fage waɗanda ke kiran sama da kansu (samfurin daidaitawa, ƙirar lafiyar lafiyar samfuri, pings da wakeups, sake saitin ƙididdigewa, shiga yau da kullun) suma tsallake asusun `banned`. Alamar wartsakewa, gazawar gwajin haɗin gwiwa ko sabon sanyi baya maye gurbin `banned` matsayi na asusun da aka bari akansa.

## Mahimman kalmomin da aka haramta

Ƙara ko cire kalmomin shiga** Saituna → Resilience → An dakatar da Keywords** (ya dage azaman saitin `customBannedSignals` na duniya ta hanyar `PATCH /api/settings`). Su ne** kara zuwa** Jerin da aka gina a — ba zai taɓa maye gurbin — da zazzagewa a kan ajiyewa (kuma a farawa) ta hanyar `setCustomBannedSignals()`. Kowane mahimmin kalma an sanya shi a haruffa 200; babu iyaka tsawon tsararru.

**⚠ Ƙarya mai inganci — zaɓi takamaiman jumla.** Ganewa ɗan ƙaramin kirtani wasa ne akan duk jikin amsawa, kuma wasa shine** m** (sanyi shekara 1, dawo da hannu). Faɗin maɓalli na iya hana haɗin kai mai lafiya:

- **Mummuna:** `quota`, `limit`, `error`, `denied` — suna bayyana a cikin kurakurai masu wucewa da yawa.
- **Yayi kyau:** cikakkun jimlolin ban, misali `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Zaɓi mafi tsayi mafi tsayi mara maɗaukakiyar magana mai bada ya dawo akan ainihin haramcin. Idan kuna shakka, fara duba `lastError` ɗin haɗin, sannan ƙara ainihin kalmomin.

## Ana dawo da alamar haɗi

Terminal `banned` / jihohin `deactivated`** kar a sake dawowa ta atomatik** (an cire su daga alamar farfadowa-farfadowa — kawai `unavailable` cooldowns suna dawowa da kansu). Dole ne mai aiki ya share su a sarari:

1. **Sake gwada haɗin** — dashboard** Gwaji** aiki (`POST /api/providers/{id}/test`); bincike mai nasara yana sake saita `testStatus` zuwa `active` kuma yana share filayen kuskure.
2. **Sake tabbatarwa / gyara takaddun shaida** — don masu samar da OAuth, sake shiga; don masu samar da maɓallin API, ajiye sabon maɓalli. Hanyoyin create/import mai bayarwa sun saita `isActive = true`. Alamar wartsakewa ita kaɗai baya share asusun da aka bari akansa.
3. **Sake kunna haɗin** — idan an kashe ta atomatik saitin `isActive = false` (scope `all`, ko `subscription` don haɗin OAuth/cookie/session ), kunna shi baya bayan gyara asusun. Idan an bar asusun a kunne, kunna shi kuma a sake kunnawa. Ko ta yaya gwajin shaida na lokaci-lokaci na gaba zai iya share matsayin, sai dai a asusun Kimi Coding, wanda ƙin yarda da gwajin haɗin gwiwa ba ya share.

Babu keɓantaccen maɓalli na "bayyanannun tuta" ana sake gwadawa — sake gwadawa, sake tabbatarwa, ko sake kunnawa, daidai da ƙa'idar ƙasa ta gaba ɗaya a cikin [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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

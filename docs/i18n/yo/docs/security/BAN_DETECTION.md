# Account-Ban / Banned-Keyword Detection (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute ṣe ayẹwo awọn idahun aṣiṣe ti oke fun awọn ifihan agbara ti o tọkasi olupese kan** iroyin ti ku patapata** (daduro / daṣiṣẹ / ToS-fifin) ati, nigba ti o baamu, gbe asopọ yẹn sinu a** ebute `banned` ipinle** nitorina ko tun yan fun awọn ibeere. Eyi ni ohun ti** Eto → Resilience → Awọn Koko ti a gbesele** awọn atunto kaadi eto ("Awọn koko-ọrọ afikun ti o nfa wiwa idinamọ iroyin yẹ. Awọn koko-ọrọ ti a ṣe sinu nigbagbogbo lo.”).

Oju-iwe yii ṣe akosilẹ atokọ ti a ṣe sinu, ṣiṣan wiwa, iwọn rẹ, bii o ṣe le ṣafikun awọn koko-ọrọ aṣa lailewu, ati bii o ṣe le gba asopọ ti asia pada. Ipinle ebute funrararẹ jẹ apakan ti awoṣe resilience — wo [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Awọn ipinlẹ Ipari").

**Orisun otitọ:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), pẹlu `open-sse/services/errorClassifier.ts` fun kilasi ijẹrisi ti kii ṣe ebute (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) ati fun ẹka 403 ti o jẹ.

## Awọn koko-ọrọ ti a ṣe sinu

Awọn gbolohun ọrọ 7 wọnyi nigbagbogbo lo (aibikita ọran), laibikita atokọ aṣa eyikeyi:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Atokọ yii n dagbasoke bi awọn olupese ṣe yipada ọrọ-ọrọ wiwọle wọn. Ẹda alaṣẹ ni `ACCOUNT_DEACTIVATED_SIGNALS` ni `open-sse/services/accountFallback.ts`; toju awọn Àkọsílẹ loke bi aworan kan.

### Kii ṣe idinamọ: onišẹ-iṣeduro ijerisi ta

`verify your account to continue`** lo lati jẹ** ninu akojọ loke. Kii ṣe ifihan wiwọle ati bayi ngbe ni `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, eyiti o ṣe ipinlẹ bi `PROJECT_ROUTE_ERROR` ti o gba pada kuku ju piparẹ asopọ naa kuro.

Google Cloud Code / Antigravity da pada bi `403 VALIDATION_REQUIRED`. O jẹ** tionkojalo ati ina lori ilera, ni kikun-quota'd awọn iroyin** — ti wọn lori imuṣiṣẹ laaye (2026-09-25, `proxy_logs`): asopọ Antigravity kan pada 33 ninu awọn 403 wọnyi laarin iṣẹju mẹwa 10 o duro `active`, lakoko ti asopọ arakunrin kan ti o ni ida 100% ti ipin rẹ lori gbogbo awọn window 17 ti ni idinamọ patapata nipasẹ kan.** nikan** ọkan. Iyatọ ti o wa nikan ni iru igbiyanju ti o ṣẹlẹ lati ṣe iranṣẹ.

Iyatọ naa ṣe pataki nitori ibaamu ebute kan jẹ `permanent: true` (itura-ọdun 1, ko ṣe atunṣe adaṣe), lakoko ti oniṣẹ ṣe imukuro itọsi ijẹrisi kan ninu ẹrọ aṣawakiri kan. Titọju gbolohun naa ni atokọ wiwọle naa tun jẹ ki ẹka 403 awọsanma ti o gba pada ni `classifyProviderError` ko le de ọdọ fun ọrọ-ọrọ yii, nitori `accountDeactivated` ti ṣe iṣiro — akọkọ nitorinaa fifipamọ ipa ọna akanṣe fun Gemini koodu Iranlọwọ ni [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) ati [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ko le ṣiṣe rara.

Mẹta ti o wa nitosi,** lọtọ** Awọn tabili ifihan jẹ _not_ apakan ti wiwa-ọrọ koko ti a fi ofin de:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota depleted (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → ebute `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** ti kii-ebute** ; isọdọtun ami le gba pada.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** ti kii-ebute** ; oniṣẹ ni lati tun-ṣejuwe akọọlẹ naa ni oke. N gbe ni `open-sse/services/errorClassifier.ts` (awọn meji miiran n gbe ni `accountFallback.ts`). Wo apakan loke.

Akiyesi: Awọn gbolohun ọrọ igba diẹ ti o wọpọ bii**`rate limit`** / `429` ti wa ni lököökan nipasẹ awọn oṣuwọn-iye / asopọ-itutu ona ati ki o jẹ** kii ṣe** ban awọn ifihan agbara.

## Ṣiṣan wiwa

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

- Baramu jẹ a** irú-insensitivity substring** wa lori idahun** ara** (`isAccountDeactivated`, `accountFallback.ts`).
- A** ti a ṣe sinu** Kokoro ka nikan ni awọn ọrọ olupese ti ara rẹ. Oju-iwe HTML kan wa lati ọdọ aṣoju tabi CDN ni iwaju olupese, nitorina kii ṣe idajọ. Koko-ọrọ ti aṣiṣe nikan tun ṣe laarin awọn agbasọ (`Unknown value: '...'`) kii ṣe ọkan boya.** Aṣa** Koko ni bẹni sile.
- Igbẹhin `banned` ti o duro titi ina lori ara ifihan agbara ti a fi ofin de ni eyikeyi ipo HTTP** ayafi 408, 429 ati 5xx** (ipo igba diẹ ti o sọ gbolohun ọrọ wiwọle nikan kii ṣe idinamọ), nipasẹ `markAccountUnavailable` → `checkFallbackError`. Awọn dín**`deactivated`** aami ti wa ni kikọ nipasẹ awọn opopo `chatCore.ts` ona lori**HTTP 401/403** (classified nipasẹ `classifyProviderError` → `ACCOUNT_DEACTIVATED`) nigbati asopọ ko ni awọn bọtini API apoju ati eto ti o wa loke yoo pa a. Pẹlu eto ni pipa, tabi ita aaye rẹ, ọna yẹn kọ `banned` o si fi `isActive` silẹ bi o ti jẹ. Ṣe akiyesi ọna `markAccountUnavailable()` kọ ipo _different_ ebute —**`expired`** — fun ami ami `ACCOUNT_DEACTIVATED` kanna (nipasẹ `resolveTerminalConnectionStatus`), nitorina idinamọ kanna le dada bi boya `deactivated` tabi `expired` da lori iru ọna ti o mu idahun naa. ( Ọrọ asọye koodu agbalagba sọ pe “nigbati ara 401 kan ni awọn gbolohun ọrọ wọnyi” — ti o ṣe akiyesi ihuwasi lọwọlọwọ.)
- Asopọmọra `banned` kan ti yọkuro lati yiyan nibi gbogbo awọn ipo ebute ti wa ni filtered (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Dopin — eyi ti awọn olupese ti ṣayẹwo

**Gbogbo olupese.** Ayẹwo naa n ṣiṣẹ ninu opo gigun ti epo mimu aṣiṣe jeneriki pe gbogbo ibeere ti o kuna ni oke ti nṣan nipasẹ — o jẹ** kii ṣe** gated to OAuth/subscription scrapers. Abajade ebute ipinle jẹ fun** asopọ** , kii ṣe fun olupese.

Iyẹn ti sọ, awọn _strings_ ti a ṣe sinu wa ni iṣalaye si awọn olupese subscription/OAuth pẹlu eewu wiwọle gidi (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Olupese bọtini API yoo rin oluwari nikan ti ara aṣiṣe rẹ ba ni ọkan ninu awọn gbolohun ọrọ gangan ninu.

`autoDisableBannedScope` (`all` | `subscription`, aiyipada `all`) n ṣakoso boya baramu tun yi lọ `isActive=false`. `subscription` tumọ si awọn ijoko ara-iwọle (awọn ṣiṣe alabapin sisan ati awọn akọọlẹ ọfẹ, pẹlu awọn akoko kuki wẹẹbu). O tun ṣe igbasilẹ `testStatus=banned` fun awọn bọtini API ti a ti san tẹlẹ ṣugbọn fi wọn silẹ ni adagun ipa-ọna. Apẹrẹ ti o tọ jẹ olupilẹṣẹ-olupese ati ifasilẹ-iroyin; agbaye enum ni akọkọ ge.

Pẹlu `autoDisableBannedAccounts` pipa (aiyipada), tabi ni ita aaye, akọọlẹ ti a kọ ntọju `isActive=true`. Ko tun gba ijabọ, nitori ipo `banned` nikan yọkuro kuro ninu yiyan, ati idanwo ilera-igbakọọkan ti fo rẹ: idanwo ijẹrisi ti o kọja ko jẹri pe ṣiṣan oke gbe ikorira naa. Awọn iṣẹ abẹlẹ ti o pe ni oke lori ara wọn (amuṣiṣẹpọ awoṣe, ayẹwo ilera awoṣe, awọn pings ipin ati awọn ji, awọn kirẹditi atunto, iṣayẹwo ojoojumọ) foju akọọlẹ `banned` kan daradara. Isọdọtun ami kan, idanwo asopọ ti o kuna tabi itutu agbaiye tuntun ko rọpo ipo `banned` ti akọọlẹ kan ti o fi silẹ lori.

## Aṣa gbesele koko

Ṣafikun tabi yọ awọn ọrọ-ọrọ kuro ninu** Eto → Resilience → Awọn Koko ti a gbesele** (tẹsiwaju bi eto `customBannedSignals` agbaye nipasẹ `PATCH /api/settings`). Wọn jẹ** kun si** atokọ ti a ṣe sinu — kii ṣe rirọpo — ati atungbejade gbona lori fifipamọ (ati ni ibẹrẹ) nipasẹ `setCustomBannedSignals()`. Koko-ọrọ kọọkan jẹ capped ni awọn ohun kikọ 200; ko si orun-ipari iye to.

**⚠ Ewu rere-rere — yan awọn gbolohun ọrọ kan pato.** Wiwa jẹ ibaamu substring aise lori gbogbo ara idahun, ati pe ere kan jẹ** yẹ** (1-odun cooldown, Afowoyi imularada). Koko ọrọ gbooro le gbesele asopọ to ni ilera to pe:

- **Buburu:** `quota`, `limit`, `error`, `denied` — farahan ninu ọpọlọpọ awọn aṣiṣe igba diẹ.
- **O dara:** awọn gbolohun ọrọ idinamọ ni kikun, fun apẹẹrẹ `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Ṣe ayanfẹ gbolohun ọrọ ti o gunjulo ti o gunjulo ti olupese yoo pada si idinamọ gidi kan. Nigbati o ba wa ni iyemeji, wo `lastError` asopọ ni akọkọ, lẹhinna ṣafikun ọrọ gangan.

## Bọsipọ asopọ ti a fihan

Awọn ipinlẹ `banned` / `deactivated` ebute** ko laifọwọyi bọsipọ** (wọn ko yọkuro lati ami imupadabọ-aṣoju — nikan `unavailable` cooldowns gba pada funrawọn). Oṣiṣẹ gbọdọ pa wọn kuro ni gbangba:

1. **Tun-ṣe idanwo asopọ** — awọn Dasibodu** Idanwo** igbese (`POST /api/providers/{id}/test`); iwadii aṣeyọri tun `testStatus` pada si `active` o si ko awọn aaye aṣiṣe kuro.
2. **Tun-jẹri / satunkọ awọn iwe-ẹri** — fun awọn olupese OAuth, wọle lẹẹkansi; fun API-bọtini olupese, fi titun kan bọtini. Awọn ọna create/import olupese ṣeto `isActive = true`. Itura ami kan nikan ko ko akọọlẹ kan ti o fi silẹ.
3. **Tun-ṣe asopọ naa ṣiṣẹ** — ti o ba mu afọwọṣe mu ṣeto `isActive = false` (scope `all`, tabi `subscription` fun asopọ OAuth/cookie/session ), yi pada pada lẹhin titunṣe akọọlẹ naa. Ti akọọlẹ naa ba wa ni titan, yi pada si pipa ati tan lẹẹkansi. Ọna boya idanwo iwe-ẹri igbakọọkan le pa ipo naa kuro, ayafi lori awọn akọọlẹ ifaminsi Kimi, eyiti ijusilẹ ko si idanwo asopọ ti o yọ kuro.

Ko si lọtọ “asia idinamọ kedere” bọtini — imularada ti wa ni tun-idanwo, tun-ifọwọsi, tabi tun-ṣiṣẹ, ibaamu ofin ebute-ipinle gbogbogbo ni [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Ìyàsọ́tọ̀ probe (model test-all)

**Ìkùnà tó pilẹ̀ láti probe** (model test-all / àwọn ìfiránṣẹ́ health-check tí a ṣe nínú `runAsProbe`) kì í yọ àsopọ̀ kan kúrò nínú pool láé (#9817): a máa **ṣàkọsílẹ̀ rẹ̀ kí ó lè hàn** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`) ṣùgbọ́n a máa fo **gbogbo** ìyípadà routing kọjá — àwọn cooldown, ipò terminal (`banned` / `deactivated` / `credits_exhausted`), àwọn lockout fún model kọ̀ọ̀kan, provider circuit breaker, cache quota ìṣẹ́jú 5, OAuth token refresh àti auto-disable. Ìkùnà kan láti ọ̀nà ìbéèrè gidi nìkan ló máa ń pa á. Àṣìṣe tí a ṣàkọsílẹ̀ náà ló mú kí àkọọ́lẹ̀ tí a sàmì sí hàn lórí dashboard nígbà tí ó ṣì ń pèsè traffic.

Ojú ìpinnu kan ṣoṣo ni `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), èyí tí **gbogbo** ibi tó lè yí ipò routing padà láti inú ìkùnà tó pilẹ̀ láti probe máa ń tọ́ka sí:

- `markAccountUnavailable` (`auth.ts`) — ṣàkọsílẹ̀-nìkan (`lastError` gẹ́gẹ́ bí raw text,
  `lastErrorType`, `errorCode`, `lastErrorAt`; a mọ̀ọ́mọ̀ **kò** fi
  `backoffLevel` sí i, nítorí èyí yóò fa selection-time auto-decay tí yóò sì nu
  àkọsílẹ̀ náà rẹ́)
- `maybeAutoDisableBannedAccount` — kò sí auto-disable
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (ṣàkọsílẹ̀-nìkan,
  kò sí terminal `credits_exhausted`), GEO_BLOCKED (kò sí ìyọkúrò 24h),
  MODEL_NOT_FOUND (kò sí `lockModel`), codex 429 account-rotation failover
  (kò sí `markCodexScopeRateLimited`, kò sí `rate_limited_until` tí a tọ́jú, kò sí
  pípa session-affinity rẹ́), `persistCodexQuotaState` (kò sí kíkọ quota-state,
  kò sí cache invalidation), `recordKeyHealthStatus` (key-health rotator
  kò ní ìyípadà)
- OAuth refresh — mejeeji proactive refresh nínú executor base
  (`base.ts` `execute()`, kò sí refresh-token rotation tí a lò) àti
  reactive 401/403 path nínú `chatCore` (kò sí `expired` deactivation)
- `chat.ts` — provider circuit breaker àti cache quota ìṣẹ́jú 5
  (`markAccountExhaustedFrom429`) kì í dín agbára kù láé

Àṣìṣe tí a ṣàkọsílẹ̀ náà ló mú kí àkọọ́lẹ̀ tí a sàmì sí hàn lórí dashboard
nígbà tí ó ṣì ń pèsè traffic. Àkíyèsí: àkọsílẹ̀ probe máa ń tọ́jú ọ̀rọ̀ àṣìṣe **raw**
(tí a kò gé kúrú), yàtọ̀ sí gígé ti ọ̀nà gidi náà pẹ̀lú `slice(0,100)`.

Àwọn olùdarí tí wọ́n ń lo test-all gẹ́gẹ́ bí irinṣẹ́ maintenance lè mú ìhùwàsí ìṣáájú padà (probe máa kà bí generation gidi) nípasẹ̀ ọ̀kan nínú àwọn wọ̀nyí:

- ètò `probeCanDisable` (`POST /api/settings` pẹ̀lú
  `{"probeCanDisable": true}`, tàbí àtúnṣe `key_value` DB tààrà), tàbí
- feature flag **`PROBE_CAN_DISABLE=true`** (env tàbí DB override; ó borí
  ètò náà).

Ààbò nígbà ìkùnà: bí wíwá flag tàbí settings bá ju àṣìṣe, ìyàsọ́tọ̀ yóò ṣì wà ní ON.

## Àwọn fáìlì orísun

| Ohun tí ó kan                           | Fáìlì                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Àwọn tábìlì àmì + ìbámu                 | `open-sse/services/accountFallback.ts`                                                                        |
| Fífi sí ipò òpin / ìtọ́jú pípẹ́           | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Ìwọ̀n ààlà pípa-laifọwọ́yi                | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Ìsọ̀rí nínú ìlà                          | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Yíyọ ipò òpin kúrò nínú ìmúpadàbọ̀sípò   | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Ìkójọpọ̀ ọ̀rọ̀-abẹ́lẹ̀ àkànṣe ní àkókò ìṣiṣẹ́ | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Ojú-iṣẹ́ olùlò fún àwọn ààtò             | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

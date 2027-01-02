# Account-Ban / Banned-Keyword Detection (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

Ini-scan OmniRoute ang mga upstream na tugon ng error para sa mga signal na nagpapahiwatig ng isang provider** permanenteng patay ang account** (nasuspinde / na-deactivate / ToS-banned) at, kapag itinugma, inililipat ang koneksyon na iyon sa a** terminal `banned` estado** kaya hindi na ito pinipili para sa mga kahilingan. Ito ay kung ano ang** Mga Setting → Resilience → Mga Banned na Keyword** mga setting ng card configures ("Mga karagdagang keyword na nagpapalitaw ng permanenteng pagtukoy sa pagbabawal ng account. Palaging nalalapat ang mga built-in na keyword.").

Ang pahinang ito ay nagdodokumento ng built-in na listahan, ang daloy ng pagtuklas, ang saklaw nito, kung paano magdagdag ng mga custom na keyword nang ligtas, at kung paano mabawi ang na-flag na koneksyon. Ang terminal state mismo ay bahagi ng resilience model — see [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminal states").

**Pinagmulan ng katotohanan:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` para sa klase ng hindi terminal na pag-verify (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) at para sa 403 branch na kumokonsumo nito.

## Mga built-in na keyword

Ang 7 substring na ito ay palaging nalalapat (case-insensitive), anuman ang anumang custom na listahan:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Nag-evolve ang listahang ito habang binabago ng mga provider ang kanilang pagbabawal na mga salita. Ang awtoritatibong kopya ay `ACCOUNT_DEACTIVATED_SIGNALS` sa `open-sse/services/accountFallback.ts`; ituring ang bloke sa itaas bilang isang snapshot.

### Hindi isang pagbabawal: mga prompt ng pag-verify na naaaksyunan ng operator

`verify your account to continue`** dati** sa listahan sa itaas. Ito ay hindi isang signal ng pagbabawal at ngayon ay nakatira sa `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, na nag-uuri bilang nare-recover `PROJECT_ROUTE_ERROR` sa halip na i-terminal ang koneksyon.

Google Cloud Code / Antigravity ibalik ito bilang `403 VALIDATION_REQUIRED`. Ito ay** lumilipas at sunog sa malusog, ganap na quota'd na mga account** sinusukat — sa isang live na deployment (2026-09-25, `proxy_logs`): isang Antigravity connection ang nagbalik ng 33 sa 403 na ito sa loob ng 10 minuto at nanatili `active`, habang ang isang kapatid na koneksyon na may hawak ng 100 % ng quota nito sa lahat ng 17 window ay permanenteng pinagbawalan ng isang** walang asawa** isa. Ang pagkakaiba lang ay kung aling pagtatangka ang nangyaring naihatid.

Mahalaga ang pagkakaiba dahil ang isang terminal na tugma ay `permanent: true` (1-taon na cooldown, hindi kailanman nag-auto-recover), samantalang ang operator ay nag-clear ng isang prompt sa pag-verify sa isang browser. Ang pagpapanatili ng parirala sa listahan ng pagbabawal ay naging dahilan din upang hindi maabot ang nare-recover na cloud-code 403 branch sa `classifyProviderError` para sa mga salitang ito, dahil sinusuri muna ang `accountDeactivated` sa — kaya ang pagbawi ng ruta ng proyekto para sa Gemini Code Assist sa [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) at [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ay hindi kailanman maaaring tumakbo.

Tatlong magkatabi,** magkahiwalay** Ang mga talahanayan ng signal ay _hindi_ bahagi ng pag-detect ng banned-keyword:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota naubos (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** hindi terminal** ; maaaring mabawi ang isang pag-refresh ng token.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** hindi terminal** ; kailangang muling i-verify ng operator ang account upstream. Nakatira sa `open-sse/services/errorClassifier.ts` (ang dalawa pang nakatira sa `accountFallback.ts`). Tingnan ang seksyon sa itaas.

Tandaan: karaniwang lumilipas na mga parirala tulad ng**`rate limit`** / `429` ay pinangangasiwaan ng rate-limit / connection-cooldown path at ay** hindi** mga signal ng pagbabawal.

## Daloy ng pagtuklas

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

- Ang laban ay a** case-insensitive na substring** hanapin ang sagot** katawan** (`isAccountDeactivated`, `accountFallback.ts`).
- A** built-in** ang keyword ay binibilang lamang sa sariling mga salita ng provider. Ang isang HTML page ay nagmumula sa isang proxy o isang CDN sa harap ng provider, kaya hindi ito isang hatol. Ang isang keyword na umuulit lamang ang error sa pagitan ng mga quote (`Unknown value: '...'`) ay hindi rin isa.** Custom** ang mga keyword ay walang pagbubukod.
- Ang permanenteng `banned` terminalization ay gumagana sa isang banned-signal body sa anumang HTTP status** maliban sa 408, 429 at 5xx** (isang pansamantalang katayuan na sumipi lamang ng isang ban na parirala ay hindi isang pagbabawal), sa pamamagitan ng `markAccountUnavailable` → `checkFallbackError`. Ang makitid**`deactivated`** ang label ay isinulat ng inline `chatCore.ts` path sa**HTTP 401 / 403** (na-classified sa pamamagitan ng `classifyProviderError` → `ACCOUNT_DEACTIVATED`) kapag ang koneksyon ay walang mga ekstrang API key at ini-off ito ng setting sa itaas. Sa pag-set off, o sa labas ng saklaw nito, ang landas na iyon ay nagsusulat `banned` at nag-iiwan `isActive` kung ano ito. Tandaan na ang `markAccountUnavailable()` path ay nagsusulat ng _different_ terminal status —**`expired`** — para sa parehong `ACCOUNT_DEACTIVATED` signal (sa pamamagitan ng `resolveTerminalConnectionStatus`), kaya ang parehong pagbabawal ay maaaring lumabas bilang alinman `deactivated` o `expired` depende sa kung aling landas ang humawak sa tugon. (Ang mas lumang komento ng code ay nagsasabing "kapag ang isang 401 na katawan ay naglalaman ng mga string na ito" — na nagpapaliit sa kasalukuyang pag-uugali.)
- Ang isang `banned` na koneksyon ay hindi kasama sa pagpili sa lahat ng lugar kung saan sinasala ang mga katayuan ng terminal (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Saklaw ng — kung aling mga provider ang na-scan

**Lahat ng provider.** Ang tseke ay tumatakbo sa generic na error-handling pipeline na ang bawat nabigong upstream na kahilingan ay dumadaloy sa — ito ay** hindi** gated sa OAuth/subscription scrapers. Ang resultang terminal state ay per** koneksyon** , hindi bawat provider.

Sabi nga, ang built-in na _strings_ ay nakatuon sa mga nagbibigay ng subscription/OAuth na may tunay na panganib sa pagbabawal (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Bi-trip lang ng API-key provider ang detector kung literal na naglalaman ang error body nito ng isa sa mga substring.

Kinokontrol ng `autoDisableBannedScope` (`all` | `subscription`, default `all`) kung ang isang tugma ay mag-flip din `isActive=false`. Ang ibig sabihin ng `subscription` ay mga upuan sa istilo ng pag-log in (mga bayad na subscription at libreng account, kasama ang mga web-cookie session). Nagre-record pa rin ito ng `testStatus=banned` para sa mga prepaid API key ngunit iniiwan ang mga ito sa routing pool. Ang matibay na disenyo ay isang per-provider at per-account override; ang global enum ay ang unang hiwa.

Kapag naka-off `autoDisableBannedAccounts` (ang default), o sa labas ng saklaw, pinapanatili ng isang tinanggihang account `isActive=true`. Hindi pa rin ito nakakakuha ng trapiko, dahil ang status `banned` lamang ang nagbubukod dito sa pagpili, at ang pana-panahong pagsusuri sa kredensyal-pangkalusugan ay nilalaktawan ito: ang isang pumasa na pagsusulit ng kredensyal ay hindi nagpapatunay na inalis ng upstream ang pagtanggi. Ang mga background na trabaho na tumatawag sa upstream sa kanilang sarili (model sync, modelo ng pagsusuri sa kalusugan, quota ping at wakeups, pag-reset ng mga credit, araw-araw na check-in) ay lumalaktaw din ng `banned` account. Ang isang pag-refresh ng token, isang nabigong pagsubok sa koneksyon o isang bagong cooldown ay hindi papalitan ang `banned` status ng isang account na naiwan.

## Custom na pinagbawalan na mga keyword

Magdagdag o mag-alis ng mga keyword sa** Mga Setting → Resilience → Mga Banned na Keyword** (nagpatuloy bilang global na setting `customBannedSignals` sa pamamagitan ng `PATCH /api/settings`). Sila ay** idinagdag sa** ang built-in na listahan — ay hindi kailanman isang kapalit na — at hot-reload sa save (at sa startup) sa pamamagitan ng `setCustomBannedSignals()`. Ang bawat keyword ay nililimitahan sa 200 character; walang limitasyon sa haba ng array.

**⚠ Maling positibong panganib — pumili ng mga partikular na parirala.** Ang pagtuklas ay isang raw substring na tugma sa buong katawan ng tugon, at ang isang tugma ay** permanente** (1-taong cooldown, manu-manong pagbawi). Maaaring ipagbawal ng isang malawak na keyword ang isang perpektong malusog na koneksyon:

- **Masama:** `quota`, `limit`, `error`, `denied` — ay lumilitaw sa maraming lumilipas na mga error.
- **mabuti:** buong ban sentences, hal `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Mas gusto ang pinakamahabang hindi malabo na pariralang ibinabalik ng provider sa isang tunay na pagbabawal. Kapag may pagdududa, panoorin muna ang `lastError` ng koneksyon, pagkatapos ay idagdag ang eksaktong salita.

## Pagbawi ng na-flag na koneksyon

Mga estado ng terminal `banned` / `deactivated`** hindi kailanman auto-recover** (sila ay hindi kasama sa proactive-recovery tick — only `unavailable` cooldowns recover on their own). Dapat na malinaw na i-clear ng operator ang mga ito:

1. **Subukan muli ang koneksyon** — ang dashboard** Pagsubok** aksyon (`POST /api/providers/{id}/test`); ang isang matagumpay na pagsisiyasat ay nagre-reset ng `testStatus` sa `active` at nililimas ang mga field ng error.
2. **Muling i-authenticate / i-edit ang mga kredensyal** — para sa mga provider OAuth, mag-sign in muli; para sa mga provider ng API-key, mag-save ng bagong key. Nagtakda ng mga ruta create/import ng provider `isActive = true`. Ang pag-refresh ng token lamang ay hindi nakakapag-clear ng account na naiwan.
3. **Muling paganahin ang koneksyon** — kung awtomatikong i-disable ang set `isActive = false` (saklaw ng `all`, o `subscription` para sa isang OAuth/cookie/session na koneksyon), i-toggle ito muli pagkatapos ayusin ang account. Kung ang account ay naiwang naka-on, i-toggle ito at muling i-on. Sa alinmang paraan, maaaring i-clear ng susunod na periodic credential test ang status, maliban sa mga Kimi Coding account, na ang mga pagtanggi ay walang koneksyon na pagsubok na na-clear.

Walang hiwalay na button na "clear ban flag" — recovery ay muling pagsubok, muling pagpapatunay, o muling paganahin, na tumutugma sa pangkalahatang tuntunin ng terminal-state sa [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Paghihiwalay ng probe (model test-all)

Ang isang **kabiguang nagmula sa probe** (mga model test-all / health-check
dispatch na isinasagawa sa loob ng `runAsProbe`) ay hindi kailanman nag-aalis ng
connection mula sa pool (#9817): **itinatala ito para makita**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`) ngunit
nilalaktawan ang **bawat** pagbabago sa routing — mga cooldown, terminal status
(`banned` / `deactivated` / `credits_exhausted`), mga per-model lockout, ang
provider circuit breaker, ang 5-minutong quota cache, OAuth token refresh, at
auto-disable. Isang kabiguan lamang sa tunay na request path ang nagde-deactivate.
Dahil sa nakatalang error, makikita sa dashboard ang isang na-flag na account
habang patuloy itong nagsisilbi ng traffic.

Ang nag-iisang decision point ay `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), na kinokonsulta ng **bawat** bahaging maaaring
magbago ng routing state mula sa kabiguang nagmula sa probe:

- `markAccountUnavailable` (`auth.ts`) — pagtatala lamang (`lastError` na raw na
  text, `lastErrorType`, `errorCode`, `lastErrorAt`; sadyang **walang**
  `backoffLevel`, na magti-trigger sa selection-time auto-decay at magbubura sa
  tala)
- `maybeAutoDisableBannedAccount` — walang auto-disable
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (pagtatala lamang,
  walang terminal na `credits_exhausted`), GEO_BLOCKED (walang 24h exclusion),
  MODEL_NOT_FOUND (walang `lockModel`), ang codex 429 account-rotation failover
  (walang `markCodexScopeRateLimited`, walang pine-persist na
  `rate_limited_until`, walang pag-clear ng session affinity),
  `persistCodexQuotaState` (walang pagsusulat sa quota state, walang
  invalidation ng cache), `recordKeyHealthStatus` (hindi ginagalaw ang
  key-health rotator)
- OAuth refresh — kapwa ang proactive refresh sa executor base
  (`base.ts` `execute()`, walang nagagamit na refresh-token rotation) at ang
  reactive na 401/403 path sa `chatCore` (walang `expired` na deactivation)
- `chat.ts` — hindi kailanman nade-degrade ang provider circuit breaker at ang
  5-minutong quota cache (`markAccountExhaustedFrom429`)

Dahil sa nakatalang error, makikita sa dashboard ang isang na-flag na account
habang patuloy itong nagsisilbi ng traffic. Tandaan: iniimbak ng tala ng probe
ang **raw** (hindi na-slice) na text ng error, hindi tulad ng truncation na
`slice(0,100)` sa tunay na path.

Maaaring ibalik ng mga operator na gumagamit ng test-all bilang maintenance tool
ang dating behavior (binibilang ang probe bilang isang tunay na generation) sa
pamamagitan ng alinman sa:

- setting na `probeCanDisable` (`POST /api/settings` na may
  `{"probeCanDisable": true}`, o direktang pag-edit sa `key_value` DB), o
- feature flag na **`PROBE_CAN_DISABLE=true`** (env o DB override; mas
  nangingibabaw kaysa sa setting).

Fail-safe: kung mag-throw ang flag o settings lookup, mananatiling NAKA-ON ang
isolation.

## Mga source file

| Paksa                                            | File                                                                                                          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Mga talahanayan ng signal + pagtutugma           | `open-sse/services/accountFallback.ts`                                                                        |
| Paglalagay sa terminal na estado / pagpapanatili | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Saklaw ng awtomatikong pag-disable               | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Inline na pag-uuri                               | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Pagbubukod sa pagbawi ng terminal na estado      | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Runtime na pag-load ng custom na keyword         | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| UI ng mga setting                                | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

# Account-Ban / Banned-Keyword Detection (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

Sinusuri ng OmniRoute ang mga upstream error response para sa mga senyas na nagpapahiwatig na ang isang provider
**account ay permanenteng hindi na magagamit** (suspended / deactivated / na-ban dahil sa ToS) at, kapag
may tumugma, inililipat ang koneksiyong iyon sa isang **terminal na `banned` state** upang hindi na ito
mapili para sa mga request. Ito ang kino-configure ng settings card na **Security → Banned Keywords**
("Mga karagdagang keyword na nagti-trigger ng pagtukoy sa permanenteng pag-ban ng account.
Palaging inilalapat ang mga built-in na keyword.").

Idinodokumento ng pahinang ito ang built-in na listahan, ang daloy ng pagtukoy, saklaw nito, kung paano ligtas na
magdagdag ng mga custom na keyword, at kung paano i-recover ang isang na-flag na koneksiyon. Ang terminal
state mismo ay bahagi ng resilience model — tingnan ang
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Mga terminal state").

**Pinagmulan ng katotohanan:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
kasama ang `open-sse/services/errorClassifier.ts` para sa non-terminal na verification class
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) at para sa
403 branch na gumagamit nito.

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
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Ang laban ay a** case-insensitive na substring** hanapin ang sagot** katawan** (`isAccountDeactivated`, `accountFallback.ts`).
- Ang permanenteng `banned` terminalization ay gumagana sa isang banned-signal body sa anumang HTTP status** maliban sa 408, 429 at 5xx** (isang pansamantalang katayuan na sumipi lamang ng isang ban na parirala ay hindi isang pagbabawal), sa pamamagitan ng `markAccountUnavailable` → `checkFallbackError`. Ang makitid**`deactivated`** ang label (`isActive=false` kapag ang koneksyon ay walang ekstrang API key) ay isinulat ng inline `chatCore.ts` path sa**HTTP 401 / 403** (naiuri sa pamamagitan ng `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Tandaan na ang `markAccountUnavailable()` path ay nagsusulat ng _different_ terminal status —**`expired`** — para sa parehong `ACCOUNT_DEACTIVATED` signal (sa pamamagitan ng `resolveTerminalConnectionStatus`), kaya ang parehong pagbabawal ay maaaring lumabas bilang alinman `deactivated` o `expired` depende sa kung aling landas ang humawak sa tugon. (Ang mas lumang komento ng code ay nagsasabing "kapag ang isang 401 na katawan ay naglalaman ng mga string na ito" — na nagpapaliit sa kasalukuyang pag-uugali.)
- Ang koneksyong `banned` ay hindi kasama sa pagpili sa lahat ng lugar na sinasala ang mga katayuan ng terminal (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Saklaw — aling mga provider ang ini-scan

**Lahat ng provider.** Tumatakbo ang pagsusuri sa generic na pipeline ng paghawak
ng error na dinaraanan ng bawat nabigong upstream request — **hindi** ito
nakalaan lamang sa mga OAuth/subscription scraper. Ang nagreresultang terminal
state ay para sa bawat **connection**, hindi sa bawat provider.

Gayunpaman, ang mga built-in na _string_ ay nakatuon sa mga
subscription/OAuth provider na may tunay na panganib na ma-ban (ChatGPT Web
Codex, Claude Web, Codex, Muse Spark, Antigravity). Mati-trigger lamang ng isang
API-key provider ang detector kung literal na naglalaman ang error body nito ng
isa sa mga substring.

Kinokontrol ng `autoDisableBannedScope` (`all` | `subscription`, default na `all`)
kung ang isang match ay magtatakda rin sa `isActive=false`. Ang `subscription`
ay tumutukoy sa mga seat na gumagamit ng login (mga bayad na subscription at
libreng account, kabilang ang mga web-cookie session). Itinatala pa rin nito ang
`testStatus=banned` para sa mga prepaid API key ngunit iniiwan ang mga ito sa
routing pool. Ang pangmatagalang disenyo ay isang override para sa bawat
provider at bawat account; ang global enum ang unang bersyon.

## Mga custom na banned keyword

Magdagdag o mag-alis ng mga keyword sa **Security → Banned Keywords** (pine-persist
bilang global na setting na `customBannedSignals` sa pamamagitan ng
`PATCH /api/settings`). **Idinaragdag ang mga ito sa** built-in na listahan —
hindi kailanman pamalit — at nagho-hot-reload kapag sine-save (at sa startup) sa
pamamagitan ng `setCustomBannedSignals()`. Nililimitahan ang bawat keyword sa 200
character; walang limitasyon sa haba ng array.

**⚠ Panganib ng false positive — pumili ng mga partikular na parirala.** Ang
detection ay isang raw substring match sa buong response body, at ang isang
match ay **permanente** (1-taong cooldown, manu-manong pagbawi). Maaaring ma-ban
ng isang masyadong malawak na keyword ang isang ganap na maayos na connection:

- **Masama:** `quota`, `limit`, `error`, `denied` — lumalabas sa maraming
  pansamantalang error.
- **Mabuti:** mga kumpletong pangungusap tungkol sa ban, hal.
  `your account has been suspended for`, `account permanently banned`,
  `violation of our terms`.

Piliin ang pinakamahabang pariralang hindi malabo na ibinabalik ng provider sa
isang tunay na ban. Kapag hindi sigurado, obserbahan muna ang `lastError` ng
connection, pagkatapos ay idagdag ang eksaktong pagkakasulat.

## Pagbawi ng na-flag na connection

Ang mga terminal state na `banned` / `deactivated` ay **hindi kailanman
awtomatikong nare-recover** (hindi sila kasama sa proactive-recovery tick —
tanging mga `unavailable` cooldown ang kusang nare-recover). Dapat tahasang
i-clear ng isang operator ang mga ito:

1. **Subukang muli ang connection** — ang aksyong **Test** sa dashboard
   (`POST /api/providers/{id}/test`); nire-reset ng matagumpay na probe ang
   `testStatus` sa `active` at kini-clear ang mga field ng error.
2. **Muling mag-authenticate / i-edit ang mga credential** — para sa mga OAuth
   provider, patakbuhing muli ang login / refresh flow; itinatakda ng mga route
   para sa paggawa/pag-import ng provider ang `isActive = true`.
3. **Muling i-enable ang connection** — kung itinakda ng auto-disable ang
   `isActive = false` (saklaw na `all`, o `subscription` para sa isang
   OAuth/cookie/session connection), i-toggle itong muli pagkatapos ayusin ang
   account.

Walang hiwalay na button na "clear ban flag" — ang pagbawi ay sa pamamagitan ng
muling pagsubok, muling pag-authenticate, o muling pag-enable, alinsunod sa
pangkalahatang panuntunan sa terminal state sa
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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

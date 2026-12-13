# Account-Ban / Banned-Keyword Detection (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute અપસ્ટ્રીમ ભૂલ પ્રતિસાદોને એવા સંકેતો માટે સ્કૅન કરે છે, જે દર્શાવે છે કે પ્રદાતાનું
**એકાઉન્ટ કાયમી રીતે નિષ્ક્રિય છે** (સસ્પેન્ડ કરાયેલું / નિષ્ક્રિય કરાયેલું / ToS હેઠળ પ્રતિબંધિત) અને,
મેળ થવા પર, તે કનેક્શનને **ટર્મિનલ `banned` સ્થિતિમાં** ખસેડે છે, જેથી હવે
વિનંતીઓ માટે તેની પસંદગી ન થાય. **Security → Banned Keywords**
સેટિંગ્સ કાર્ડ આ જ ગોઠવે છે ("કાયમી એકાઉન્ટ
પ્રતિબંધની ઓળખ ટ્રિગર કરતા વધારાના કીવર્ડ્સ. બિલ્ટ-ઇન કીવર્ડ્સ હંમેશાં લાગુ પડે છે.").

આ પૃષ્ઠ બિલ્ટ-ઇન સૂચિ, ઓળખ પ્રક્રિયા, તેનો વ્યાપ, કસ્ટમ કીવર્ડ્સ સુરક્ષિત રીતે કેવી રીતે ઉમેરવા
અને ફ્લૅગ થયેલું કનેક્શન કેવી રીતે પુનઃપ્રાપ્ત કરવું તેનું દસ્તાવેજીકરણ કરે છે. ટર્મિનલ
સ્થિતિ પોતે જ સ્થિતિસ્થાપકતા મોડેલનો ભાગ છે — જુઓ
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("ટર્મિનલ સ્થિતિઓ").

**સત્યનો સ્રોત:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
તેમજ નોન-ટર્મિનલ ચકાસણી વર્ગ માટે `open-sse/services/errorClassifier.ts`
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) અને તેનો
ઉપયોગ કરતી 403 શાખા.

## બિલ્ટ-ઇન કીવર્ડ્સ

આ 7 સબસ્ટ્રિંગ્સ હંમેશા લાગુ પડે છે (કેસ-સંવેદનશીલ), કોઈપણ કસ્ટમ સૂચિને ધ્યાનમાં લીધા વગર:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> આ સૂચિ વિકસિત થાય છે કારણ કે પ્રદાતાઓ તેમના પ્રતિબંધના શબ્દોમાં ફેરફાર કરે છે. અધિકૃત નકલ `open-sse/services/accountFallback.ts` માં `ACCOUNT_DEACTIVATED_SIGNALS` છે; ઉપરના બ્લોકને સ્નેપશોટ તરીકે ગણો.

### પ્રતિબંધ નથી: ઑપરેટર-ક્રિયાપાત્ર ચકાસણી પ્રોમ્પ્ટ

`verify your account to continue`** કરવા માટે વપરાય છે** ઉપરની યાદીમાં. તે પ્રતિબંધ સિગ્નલ નથી અને હવે `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` માં રહે છે, જે કનેક્શનને ટર્મિનલ કરવાને બદલે પુનઃપ્રાપ્ત `PROJECT_ROUTE_ERROR` તરીકે વર્ગીકૃત કરે છે.

Google ક્લાઉડ કોડ / Antigravity તેને `403 VALIDATION_REQUIRED` તરીકે પરત કરો. તે છે** સ્વસ્થ, સંપૂર્ણ ક્વોટા એકાઉન્ટ્સ પર ક્ષણિક અને ફાયર** જીવંત જમાવટ પર — માપવામાં આવે છે (2026-09-25, `proxy_logs`): એક Antigravity કનેક્શન 10 મિનિટની અંદર આ 403 માંથી 33 પરત કરે છે અને `active` રહે છે, જ્યારે તમામ 17 વિન્ડો પર તેના 100% ક્વોટા ધરાવતા ભાઈ-બહેન કનેક્શન પર કાયમી ધોરણે પ્રતિબંધ મૂકવામાં આવ્યો હતો.** એકલ** એક ફરક એટલો જ હતો કે કયો પ્રયાસ પીરસવામાં આવ્યો.

ભેદ મહત્વ ધરાવે છે કારણ કે ટર્મિનલ મેચ `permanent: true` છે (1-વર્ષનું કૂલડાઉન, ક્યારેય સ્વતઃ પુનઃપ્રાપ્ત થતું નથી), જ્યારે ઓપરેટર બ્રાઉઝરમાં ચકાસણી પ્રોમ્પ્ટને સાફ કરે છે. પ્રતિબંધ સૂચિમાં શબ્દસમૂહ રાખવાથી `classifyProviderError` માં પુનઃપ્રાપ્ત કરી શકાય તેવી ક્લાઉડ-કોડ 403 શાખાને આ શબ્દરચના માટે અગમ્ય બનાવ્યું, કારણ કે `accountDeactivated` મૂલ્યાંકન પ્રથમ — કરવામાં આવે છે તેથી [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) અને [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) માં Gemini કોડ સહાય માટે ઉમેરાયેલ પ્રોજેક્ટ-રૂટ પુનઃપ્રાપ્તિ ક્યારેય ચાલી શકતી નથી.

ત્રણ અડીને,** અલગ** સિગ્નલ કોષ્ટકો પ્રતિબંધિત-કીવર્ડ શોધનો _not_ ભાગ છે:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota ક્ષીણ (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → ટર્મિનલ `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** બિન-ટર્મિનલ** ; ટોકન રિફ્રેશ પુનઃપ્રાપ્ત કરી શકે છે.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** બિન-ટર્મિનલ** ; ઓપરેટરે એકાઉન્ટ અપસ્ટ્રીમને ફરીથી ચકાસવું પડશે. `open-sse/services/errorClassifier.ts` માં રહે છે (અન્ય બે `accountFallback.ts` માં રહે છે). ઉપરનો વિભાગ જુઓ.

નોંધ: સામાન્ય ક્ષણિક શબ્દસમૂહો જેમ કે**`rate limit`** / `429` દર-મર્યાદા / જોડાણ-કૂલડાઉન પાથ દ્વારા નિયંત્રિત થાય છે અને છે** નથી** પ્રતિબંધ સંકેતો.

## શોધ પ્રવાહ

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

- આ મેચ એ** કેસ-સંવેદનશીલ સબસ્ટ્રિંગ** પ્રતિભાવ પર શોધો** શરીર** (`isAccountDeactivated`, `accountFallback.ts`).
- કાયમી `banned` ટર્મિનલાઇઝેશન પ્રતિબંધિત-સિગ્નલ બોડી પર કોઈપણ HTTP સ્ટેટસ પર ફાયર કરે છે** 408, 429 અને 5xx સિવાય** (એક ક્ષણિક સ્થિતિ કે જે ફક્ત પ્રતિબંધ શબ્દસમૂહને ટાંકે છે તે પ્રતિબંધ નથી), `markAccountUnavailable` → `checkFallbackError` દ્વારા . સાંકડી**`deactivated`** લેબલ (`isActive=false` જ્યારે કનેક્શન પાસે કોઈ ફાજલ API કી ન હોય) ઇનલાઇન `chatCore.ts` પાથ દ્વારા લખવામાં આવે છે**HTTP 401/403** ( `classifyProviderError` → `ACCOUNT_DEACTIVATED` દ્વારા વર્ગીકૃત). નોંધ કરો કે `markAccountUnavailable()` પાથ _different_ ટર્મિનલ સ્ટેટસ — લખે છે**`expired`** સમાન `ACCOUNT_DEACTIVATED` સિગ્નલ ( `resolveTerminalConnectionStatus` દ્વારા) માટે —, તેથી તે જ પ્રતિબંધ ક્યાં તો `deactivated` અથવા `expired` તરીકે સપાટી પર આવી શકે છે તેના આધારે પ્રતિભાવને કયા પાથ દ્વારા નિયંત્રિત કરવામાં આવે છે. (જૂની કોડ ટિપ્પણી કહે છે કે "જ્યારે 401 બોડીમાં આ શબ્દમાળાઓ હોય છે" — જે વર્તમાન વર્તનને ઓછું દર્શાવે છે.)
- જ્યાં ટર્મિનલ સ્ટેટસ ફિલ્ટર કરવામાં આવે છે ત્યાં `banned` કનેક્શનને પસંદગીમાંથી બાકાત રાખવામાં આવે છે (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## વ્યાપ — કયા providers સ્કૅન થાય છે

**બધા providers.** આ ચકાસણી generic error-handling pipelineમાં ચાલે છે,
જેમાંથી દરેક નિષ્ફળ upstream request પસાર થાય છે — તે
OAuth/subscription scrapers સુધી મર્યાદિત **નથી**. પરિણામે મળતી terminal state દરેક
**connection** દીઠ હોય છે, provider દીઠ નહીં.

તેમ છતાં, બિલ્ટ-ઇન _strings_ વાસ્તવિક ban જોખમ ધરાવતા subscription/OAuth
providers (ChatGPT Web Codex, Claude Web, Codex, Muse Spark,
Antigravity)ને ધ્યાનમાં રાખીને બનાવવામાં આવ્યા છે. API-key provider detectorને
માત્ર ત્યારે જ સક્રિય કરશે જ્યારે તેની error bodyમાં શાબ્દિક રીતે કોઈ substring હોય.

`autoDisableBannedScope` (`all` | `subscription`, ડિફૉલ્ટ `all`) match થવા પર
`isActive=false` પણ કરવામાં આવે કે નહીં તે નિયંત્રિત કરે છે. `subscription`નો અર્થ login-style seats
(paid subscriptions અને free accounts, web-cookie sessions સહિત) થાય છે. તે prepaid API keys માટે
હજુ પણ `testStatus=banned` રેકોર્ડ કરે છે, પરંતુ તેમને routing
poolમાં જ રાખે છે. ટકાઉ ડિઝાઇન દરેક provider અને દરેક account માટે override છે; global
enum તેનો પ્રથમ અમલ છે.

## કસ્ટમ banned keywords

**Security → Banned Keywords**માં keywords ઉમેરો અથવા દૂર કરો (global
`customBannedSignals` setting તરીકે `PATCH /api/settings` દ્વારા સાચવવામાં આવે છે). તેઓ બિલ્ટ-ઇન
યાદીમાં **ઉમેરવામાં આવે છે** — ક્યારેય તેનું સ્થાન લેતા નથી — અને save વખતે (તેમજ startup વખતે)
`setCustomBannedSignals()` દ્વારા hot-reload થાય છે. દરેક keyword મહત્તમ 200 charactersનો હોઈ શકે છે;
array-length માટે કોઈ મર્યાદા નથી.

**⚠ False-positiveનું જોખમ — ચોક્કસ phrases પસંદ કરો.** Detection સમગ્ર response body પર raw substring
match કરે છે, અને match **કાયમી** હોય છે (1-year cooldown,
manual recovery). બહુ વ્યાપક keyword સંપૂર્ણપણે સ્વસ્થ connectionને ban કરી શકે છે:

- **ખરાબ:** `quota`, `limit`, `error`, `denied` — ઘણી transient errorsમાં દેખાય છે.
- **સારું:** ban દર્શાવતા સંપૂર્ણ વાક્યો, દા.ત. `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`.

વાસ્તવિક ban સમયે provider જે સૌથી લાંબી અને અસંદિગ્ધ phrase પરત કરે તેને પ્રાધાન્ય આપો. શંકા હોય ત્યારે,
પહેલા connectionનું `lastError` નિહાળો, પછી તેમાંનું ચોક્કસ wording ઉમેરો.

## Flag થયેલું connection પુનઃસ્થાપિત કરવું

Terminal `banned` / `deactivated` states **ક્યારેય આપમેળે પુનઃસ્થાપિત થતી નથી** (તેમને
proactive-recovery tickમાંથી બાકાત રાખવામાં આવે છે — માત્ર `unavailable` cooldowns પોતાની મેળે
પુનઃસ્થાપિત થાય છે). Operatorએ તેમને સ્પષ્ટ રીતે clear કરવા આવશ્યક છે:

1. **Connectionને ફરી test કરો** — dashboardની **Test** action
   (`POST /api/providers/{id}/test`); સફળ probe `testStatus`ને
   `active` પર reset કરે છે અને error fields clear કરે છે.
2. **ફરી authenticate કરો / credentials edit કરો** — OAuth providers માટે login
   / refresh flow ફરી ચલાવો; provider create/import routes `isActive = true` સેટ કરે છે.
3. **Connectionને ફરી enable કરો** — જો auto-disableએ `isActive = false` સેટ કર્યું હોય
   (scope `all`, અથવા OAuth/cookie/session connection માટે `subscription`),
   તો account સુધાર્યા પછી તેને ફરી on કરો.

અલગ "clear ban flag" button નથી — recovery re-test, re-auth અથવા
re-enable દ્વારા થાય છે, જે
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md)માં આપેલા સામાન્ય terminal-state નિયમને અનુરૂપ છે.

## Probe isolation (model test-all)

`runAsProbe`ની અંદર ચલાવવામાં આવતા model test-all / health-check dispatchesમાંથી થતી
**probe-origin failure** connectionને poolમાંથી ક્યારેય દૂર કરતી નથી (#9817): તેને
**દૃશ્યતા માટે રેકોર્ડ કરવામાં આવે છે** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), પરંતુ તે **દરેક** routing mutationને ટાળે છે — cooldowns, terminal
status (`banned` / `deactivated` / `credits_exhausted`), per-model lockouts,
provider circuit breaker, 5-minute quota cache, OAuth token refresh
અને auto-disable. માત્ર વાસ્તવિક request-path failure જ deactivate કરે છે. રેકોર્ડ થયેલી
errorને કારણે flagged account dashboardમાં દેખાય છે, જ્યારે તે traffic
serve કરવાનું ચાલુ રાખે છે.

એકમાત્ર decision point `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`) છે, જે probe-origin failureથી routing state
બદલી શકે તેવા **દરેક** સ્થાન દ્વારા જોવામાં આવે છે:

- `markAccountUnavailable` (`auth.ts`) — માત્ર record કરે છે (`lastError` raw text,
  `lastErrorType`, `errorCode`, `lastErrorAt`; ઇરાદાપૂર્વક **કોઈ**
  `backoffLevel` નહીં, કારણ કે તે selection-time auto-decay trigger કરીને recordને
  કાઢી નાખશે)
- `maybeAutoDisableBannedAccount` — કોઈ auto-disable નહીં
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (માત્ર record,
  કોઈ terminal `credits_exhausted` નહીં), GEO_BLOCKED (કોઈ 24h exclusion નહીં),
  MODEL_NOT_FOUND (કોઈ `lockModel` નહીં), codex 429 account-rotation failover
  (કોઈ `markCodexScopeRateLimited` નહીં, કોઈ persisted `rate_limited_until` નહીં, કોઈ
  session-affinity clear નહીં), `persistCodexQuotaState` (કોઈ quota-state write નહીં,
  કોઈ cache invalidation નહીં), `recordKeyHealthStatus` (key-health rotator
  અસ્પર્શિત રહે છે)
- OAuth refresh — executor baseમાં proactive refresh
  (`base.ts` `execute()`, કોઈ refresh-token rotation consume થતું નથી) અને
  `chatCore`માં reactive 401/403 path (કોઈ `expired` deactivation નહીં), બંને
- `chat.ts` — provider circuit breaker અને 5-minute quota cache
  (`markAccountExhaustedFrom429`) ક્યારેય degraded થતા નથી

રેકોર્ડ થયેલી errorને કારણે flagged account dashboardમાં દેખાય છે,
જ્યારે તે traffic serve કરવાનું ચાલુ રાખે છે. નોંધ: વાસ્તવિક pathના `slice(0,100)` truncationથી વિપરીત,
probe record **raw** (unsliced) error text સ્ટોર કરે છે.

test-allનો maintenance tool તરીકે ઉપયોગ કરતા operators નીચેના પૈકી કોઈ એક દ્વારા ઐતિહાસિક
વર્તન (probeને વાસ્તવિક generation તરીકે ગણવું) પુનઃસ્થાપિત કરી શકે છે:

- `probeCanDisable` setting (`POST /api/settings` સાથે
  `{"probeCanDisable": true}`, અથવા સીધું `key_value` DB edit), અથવા
- feature flag **`PROBE_CAN_DISABLE=true`** (env અથવા DB override; setting કરતાં
  પ્રાથમિકતા મેળવે છે).

Fail-safe: flag અથવા settings lookup exception ફેંકે તો isolation ON જ રહે છે.

## સ્રોત ફાઇલો

| વિષય                            | ફાઇલ                                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| સિગ્નલ કોષ્ટકો + મેળ            | `open-sse/services/accountFallback.ts`                                                                        |
| અંતિમીકરણ / સ્થાયીકરણ           | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| સ્વતઃ-અક્ષમ કરવાનો વ્યાપ        | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| ઇનલાઇન વર્ગીકરણ                 | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| અંતિમ-સ્થિતિ પુનઃપ્રાપ્તિ બાકાત | `src/lib/quota/connectionRecovery.ts`                                                                         |
| કસ્ટમ-કીવર્ડ રનટાઇમ લોડ         | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| સેટિંગ્સ UI                     | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

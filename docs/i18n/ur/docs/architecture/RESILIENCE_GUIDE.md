# Resilience Guide (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute میں تین الگ لیکن متعلقہ لچکدار میکانزم ہیں۔ ہر ایک کا الگ دائرہ اور مقصد ہے۔ روٹنگ رویے کو ڈیبگ کرتے وقت انہیں الگ رکھیں۔

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> ماخذ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **لچکدار ٹوگلز کے لیے Env-vs- ڈیش بورڈ کی ترجیح۔** آپٹ ان ریزیلیئنس ٹوگلز ماحول سے سیڈ کیا جاتا ہے — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — صرف _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) فراہم کرتا ہے۔ ایک بولین `resilienceSettings` میں برقرار رہا (ڈیش بورڈ →** ترتیبات → لچک** / `PATCH /api/resilience`، `key_value` میں ذخیرہ شدہ ) env قدر پر جیت جاتا ہے: نارملائزیشن (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ذخیرہ شدہ بولین کو برقرار رکھتی ہے جب بھی کوئی موجود ہو۔ ایسی env var کو ایک تعیناتی پر `true` پر سیٹ کرنا جہاں ڈیش بورڈ نے پہلے سے ہی `false` محفوظ کیا ہوا ہے لہذا کچھ بھی نہیں بدلتا — ٹوگل کو پلٹائیں** سیٹنگز → لچک** (یا ذخیرہ شدہ فیلڈ کو صاف کریں) اس کے بجائے۔

## 1. فراہم کنندہ سرکٹ بریکر

**دائرہ کار:** پورا فراہم کنندہ (مثال کے طور پر، `glm`، `openai`، `anthropic`)۔

**مقصد:** ایسے فراہم کنندہ کو ٹریفک بھیجنا بند کریں جو upstream/service سطح پر بار بار ناکام ہو رہا ہے۔

**نفاذ:**

- بنیادی کلاس: `src/shared/utils/circuitBreaker.ts`
- وائرنگ: `src/sse/handlers/chatHelpers.ts`، `src/sse/handlers/chat.ts`
- حیثیت API: `GET /api/monitoring/health`
- API کو دوبارہ ترتیب دیں : `POST /api/resilience/reset`
- ریپرز: `open-sse/services/accountFallback.ts`
- DB ٹیبل: `domain_circuit_breakers`

**ریاستیں:**

- `CLOSED` — عام ٹریفک کی اجازت ہے۔
- `DEGRADED` — ٹریفک کی اب بھی اجازت ہے، لیکن بلند فراہم کنندہ کی ناکامیوں کا سراغ لگایا جا رہا ہے۔ کافی کامیابیوں پر، درست کنکشن ٹیسٹ پر، یا آخری ناکامی کی قسم (اس کی `cooldownByKind` قدر، ورنہ `resetTimeout`، × `maxBackoffMultiplier`، کم از کم ایک کولڈاؤن) بغیر کسی نئی ناکامی کے طویل ترین `OPEN` ہولڈ کے بعد `CLOSED` پر واپسی
- `OPEN` — فراہم کنندہ کو عارضی طور پر بلاک کر دیا گیا ہے۔ کومبو روٹنگ اسے چھوڑ دیتی ہے۔
- `HALF_OPEN` — دوبارہ ترتیب دینے کا ٹائم آؤٹ گزر گیا؛ تحقیقات کی درخواست کی اجازت ہے۔

**کنفیگر ایبل ڈیفالٹس (`open-sse/config/constants.ts`, ڈیش بورڈ → سیٹنگز → لچک میں بے نقاب):**

| کلاس     | پر رسوا ہوا۔ | پر کھلتا ہے۔ | ٹائم آؤٹ ری سیٹ کریں۔ |
| -------- | ------------ | ------------ | --------------------- |
| OAuth    | 5 ناکامیاں   | 8 ناکامیاں   | 60 کی دہائی           |
| API کلید | 7 ناکامیاں   | 12 ناکامیاں  | 30s                   |

`degradationThreshold` کنٹرول کرتا ہے جب کوئی فراہم کنندہ `DEGRADED` میں داخل ہوتا ہے؛ `failureThreshold` کنٹرول کرتا ہے جب یہ کھلتا ہے اور چھوڑ دیا جاتا ہے۔ `PROVIDER_PROFILES.local` (2 ناکامیاں / 15s) کی تعریف `open-sse/config/constants.ts` میں کی گئی ہے لیکن** ابھی تک تار نہیں ہے** : `getProviderCategory()` صرف `oauth` یا `apikey` واپس کرتا ہے، لہذا مقامی فراہم کنندگان OAuth یا API-key پروفائل استعمال کرتے ہیں۔

**ٹرپ کوڈز:** صرف فراہم کنندہ کی سطح کے حالات `[408, 500, 502, 503, 504]`۔ اکاؤنٹ کی سطح کی غلطیوں کے لیے NOT ٹرپ کریں (زیادہ تر 401/403/429 — جن کا تعلق کول ڈاؤن یا لاک آؤٹ سے ہے)۔

**سست بحالی:** `OPEN` میعاد ختم ہونے پر، `getStatus()`، `canExecute()`، `getRetryAfterMs()` ریفریش حالت میں `HALF_OPEN`۔ وہی پڑھتا ہے (اور اگلی ناکامی) ایک باسی `DEGRADED` `CLOSED` پر واپس لاتا ہے۔ پس منظر کے ٹائمر کی ضرورت نہیں ہے۔

---

### آپٹ ان گلوبل پرووائیڈر کول ڈاؤن (ونڈو گیٹ)

چوتھا،** آپٹ ان** پرت (`PROVIDER_COOLDOWN_ENABLED`، ڈیفالٹ** بند** ) `open-sse/services/providerCooldownTracker.ts` میں ناکام ہونے والے فراہم کنندگان کی کراس ریکوئسٹ میموری رکھتا ہے، جس سے کامبو ٹارگٹ ریزولوشن سے مشورہ کیا جاتا ہے تاکہ مسلسل کومبو درخواستیں ایسے فراہم کنندہ کو دوبارہ چلنا بند کر دیں جو ابھی ناکام ہوا ہے۔ فراہم کنندہ کی سطح کے اندراجات `PROVIDER_PROFILES` ونڈو گیٹ کا احترام کرتے ہیں:

| پروفائل  | (`providerFailureThreshold`) کے بعد کے دورے | اندر (`providerFailureWindowMs`) | (`providerCooldownMs`) کے لیے ٹھنڈا |
| -------- | ------------------------------------------: | -------------------------------: | ----------------------------------: |
| OAuth    |                                        `10` |                          `15min` |                              `5min` |
| API کلید |                                        `15` |                          `30min` |                             `10min` |

فراہم کنندہ حد سے نیچے ہے۔** نہیں** ٹھنڈک سمجھا جاتا ہے؛ کامیابی کھڑکی کو صاف کرتی ہے۔ کنکشن لیول کے اندراجات (`provider:connectionId`) اس کے بجائے ایکسپونینشل `minRetryCooldownMs → maxRetryCooldownMs` بیک آف رکھتی ہیں۔ اوور رائیڈز: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}` ریگریشن گارڈ: `tests/unit/provider-cooldown-window-gate.test.ts`۔

## 2. کنکشن کولڈاؤن

**دائرہ کار:** واحد فراہم کنندہ connection/account/key.

**مقصد:** ایک خراب کلید کو چھوڑ دیں جب کہ اسی فراہم کنندہ کے دوسرے کنکشنز پیش کرتے رہیں۔

**نفاذ:**

- غیر دستیاب نشان: `src/sse/services/auth.ts::markAccountUnavailable()`
- انتخاب: اسی فائل میں `getProviderCredentials*`
- کولڈاؤن کیلک: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ترتیبات: `src/lib/resilience/settings.ts`

**فی کنکشن فیلڈز:**

- کولڈاؤن کی میعاد ختم ہونے تک `rateLimitedUntil` — ٹائم اسٹیمپ
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ایکسپونینشل بیک آف کاؤنٹر

**پہلے سے طے شدہ کولڈاؤنز:**

- OAuth بیس: 5s
- API کلیدی بنیاد: 3s
- API-key 429: upstream `Retry-After` /reset headers/parseable ری سیٹ ٹیکسٹ کو ترجیح دیتا ہے
- پیچھے ہٹنا: `baseCooldownMs * 2 ** failureIndex`

**فی فراہم کنندہ دوبارہ کوشش میں تاخیر۔** فراہم کنندہ کی تفصیل کے صفحے پر a ہے۔** تاخیر کی دوبارہ کوشش کریں۔** منتخب کریں (آٹو، 15 سے 1h تک)۔ یہ `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600، بذریعہ `PATCH /api/resilience`) بچاتا ہے۔ جب شرح کی حد کی خرابی میں کوئی اپ اسٹریم دوبارہ کوشش کا اشارہ نہیں ہوتا ہے، تو وہ قدر فراہم کنندہ کے لیے اسکیلڈ بیک آف کو بدل دیتی ہے اور `backoffLevel` کو 0 (`open-sse/services/rotationConfig.ts::overrideFor`) پر ری سیٹ کرتی ہے۔ شرح محدود غلطی کے لیے ترجیح، سب سے پہلے: اپ اسٹریم دوبارہ کوشش کا اشارہ، پھر فی کنکشن `providerSpecificData.rotationOverrides.rateLimitResetSeconds`، پھر فی فراہم کنندہ دوبارہ کوشش میں تاخیر، پھر env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`، پھر اسکیلڈ بیک آف۔ آٹو فیلڈ کو ہٹاتا ہے۔ یہ صرف شرح کی حد کی وجہ پر اثر انداز ہوتا ہے، کبھی بھی ٹرمینل اسٹیٹس نہیں ہوتا۔

**فی فراہم کنندہ کے لیے اندرونی `Retry-After` حد۔** ایک اختیاری `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (انٹیجر، 1–2592000، `PATCH /api/resilience`، ڈیفالٹ کے طور پر خالی) ایک NEW اندرونی انتظار کو پابند کرتا ہے جو upstream `Retry-After` ہیڈر سے آتا ہے: `checkFallbackError()` میں connection/model کولڈاؤن، سٹریمنگ اور نان سٹریمنگ ایرر پاتھز کے ذریعے پڑھا جانے والا اندرونی انتظار)، اور `internalRetryAfterMs` Codex کلید کولڈاؤن یہ `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) کے طور پر مؤثر پروفائل میں حل ہوتا ہے۔ اصول:

- سیٹنگ کے محفوظ ہونے کے بعد صرف انتظار کی گنجائش ختم ہوتی ہے۔ پہلے سے ذخیرہ شدہ کولڈاؤن اپنے اصل وقت پر ختم ہو جاتے ہیں۔
- چھت کے سیٹ کے ساتھ، `Retry-After` کو سختی سے پڑھا جاتا ہے: مثبت پورے سیکنڈز یا مستقبل کی HTTP تاریخ۔ `60junk`, `-1`, `0`, `1.5` اور میعاد ختم ہونے والی تاریخوں کو مسترد کر دیا جاتا ہے، اور ایک درست `X-RateLimit-Reset` پھر بھی اس کی اصل مدت کے ساتھ لاگو ہوتا ہے (یہ کبھی محدود نہیں ہوتا ہے)۔
- واضح اصول کولڈاؤنز، روزانہ (TPD)، ہفتہ وار اور سیشن کوٹہ کے راستے، باڈی/`RetryInfo` اشارے اور مصنوعی گیٹ وے ری سٹیٹمنٹ اپنی ڈیڈ لائن کو برقرار رکھتے ہیں۔
- کلائنٹس کو واپس بھیجے گئے `Retry-After` اس ترتیب کے ذریعے، قدر کے ساتھ یا اس کے بغیر، سٹریمنگ اور نان سٹریمنگ کی غلطیوں میں یکساں طور پر محدود نہیں کیا جاتا ہے: یہ اسی طرح رہتا ہے جیسا کہ اپ اسٹریم نے اسے بھیجا ہے، صرف `CLIENT_RETRY_AFTER_MAX_SECONDS` کے تابع ہے۔
- ایک فراہم کنندہ جس کی کوئی قیمت نہیں ہے وہ پچھلے رویے کو بالکل ٹھیک رکھتا ہے۔ کوئی خصوصیت کا جھنڈا نہیں ہے۔

**اینٹی تھنڈرنگ-ریوڑ گارڈ:** ہم آہنگی کی ناکامیوں کو زیادہ توسیع کولڈاؤن یا `backoffLevel` دوگنا بڑھانے سے روکتا ہے۔

**Concurrency-limit 429s بیک آف سیڑھی پر نہیں چڑھتے ہیں۔** ایک `429` جس کا جسم ہم آہنگی کی حد کی اطلاع دیتا ہے ("بہت زیادہ ہم آہنگی کی درخواستیں"، "کنکرنسی کی حد"، "متوازی درخواست کی حد"، GLM `并发数过高`) کا مطلب ہے کہ اکاؤنٹ صحت مند لیکن مصروف ہے۔ `checkFallbackError()` وجہ `concurrency_limited` واپس کرتا ہے : ابھی اگلے کنکشن میں ناکام ہو جائیں، اسے ایک فکسڈ `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) یا اپ اسٹریم دوبارہ کوشش کرنے کے اشارے کے لیے ٹھنڈا کریں، `backoffLevel` کوئی تبدیلی نہ کریں، اور `skipProviderBreaker` سیٹ کریں۔ ایک واضح کوٹہ باڈی اب بھی جیت جاتی ہے، لہذا ایک باڈی جو کوٹہ کے پیٹرن سے بھی میل کھاتی ہے وہ کوٹہ کا فیصلہ برقرار رہتا ہے۔ پتہ لگانا: `looksLikeConcurrencyLimit()` میں `src/shared/utils/classify429.ts`; فیصلہ : `open-sse/services/accountFallback/concurrencyLimit429.ts`۔ `classify429()` (توڑنے والے کا `FailureKind`) کوئی تبدیلی نہیں ہے اور پھر بھی ان لاشوں کے لیے `rate_limit` پڑھتا ہے۔

**اسٹریم مواد کے اسٹال اکاؤنٹ کو ٹھنڈا نہیں کرتے ہیں۔** جب کنٹینٹ اسٹال واچ ڈاگ (`open-sse/utils/streamHandler.ts`) اس سلسلے کو ترک کرتا ہے جس نے وقت پر کوئی ماڈل آؤٹ پٹ نہیں بھیجا تھا، `markAccountUnavailable()` کنکشن پر غلطی کو ریکارڈ کرتا ہے لیکن کوئی کولڈاؤن سیٹ نہیں کرتا ہے: اسٹال اس درخواست سے تعلق رکھتا ہے، اکثر اوقات ایک طویل استدلال موڑ ہوتا ہے جس میں کوئی آؤٹ پٹ نہیں ہوتا ہے۔ آپریٹرز `resilienceSettings.streamStallCooldown.enabled` (پہلے سے طے شدہ `false`) کے ساتھ آپٹ ان کر سکتے ہیں۔

**`p2c` اکاؤنٹ کے انتخاب کے لیے آپٹ ان لیٹنسی سگنل۔** ہر بھیجی گئی کوشش اپنے ٹائم ٹو فرسٹ بائٹ اور نتیجہ فی کنکشن (اور فی کنکشن + ماڈل) ان میموری رولنگ ونڈو میں ریکارڈ کرتی ہے: آخری 20 نمونے 15 منٹ کے اندر (`open-sse/services/connectionLatencyTracker.ts`، `src/sse/handlers/chatHelpers.ts` میں `safeLogEvents()` سے ریکارڈ کیے گئے)۔ جب `resilienceSettings.p2cLatency.weight` `0` سے اوپر ہوتا ہے (حد 0-20، پہلے سے طے شدہ `0` = آف)، `src/sse/services/auth.ts` میں `compareP2CConnections()` جوڑے کے ہر امیدوار کے لیے `weight` پوائنٹس تک کا اضافہ کرتا ہے۔ اس میں سے نصف تاخیر سے تیزی سے امیدوار کے تناسب کے طور پر آتا ہے (دوگنا دھیرے سے پورا نصف لیتا ہے) اور آدھا رولنگ ایرر ریٹ سے۔ اصطلاح کا اطلاق صرف اس صورت میں ہوتا ہے جب دونوں امیدواروں کے پاس کم از کم 3 نمونے ہوں، اس لیے نئے اکاؤنٹس پر جرمانہ نہیں کیا جاتا، اور اس کی حد کوٹہ بلاک شدہ اور کوٹہ ختم ہونے والے جرمانے سے نیچے رہتی ہے۔ اس اصول کا مطلب ہے کہ ایک سست اکاؤنٹ اس کے خلاف جیتتا رہتا ہے جس کی کبھی کوشش نہیں کی گئی ہے، لہذا غیر کوشش شدہ کو کبھی بھی اپنے پہلے نمونے نہیں ملتے ہیں۔ `p2cLatency.oneSidedFloorMs` (حد 0-600000، پہلے سے طے شدہ `0` = آف) یکطرفہ موازنہ کا انتخاب کرتا ہے: جب صرف ایک امیدوار کے پاس 3 نمونے ہوتے ہیں، تو یہ تاخیر کا جرمانہ لیتا ہے اگر اس کا اوسط TTFB فرش سے اوپر ہے، جس کی پیمائش فرش کے مقابلے میں کی جاتی ہے (دو بار فرش پورا آدھا لیتا ہے)، نیز اس کی نصف غلطی۔ غیر تجربہ شدہ امیدوار کو کبھی سزا نہیں دی جاتی۔ یہ اپنا کوئی سرکٹ نہیں جوڑتا ہے: ناکام ہونے والے اکاؤنٹس کو ابھی بھی کول ڈاؤن، لاک آؤٹ اور بریکر لیئرز کے ذریعے ہینڈل کیا جاتا ہے۔ یک طرفہ فرش کو شامل کرنے کے لیے اسے `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`، یا `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` کے ساتھ سیٹ کریں۔

**ریزننگ فریم مواد اسٹال بجٹ کو دوبارہ شروع کرتے ہیں۔** ایک استدلال ماڈل اپنے پہلے نظر آنے والے ٹوکن سے پہلے منٹوں تک سوچ سکتا ہے: Claude `thinking_delta` فریموں کو سٹریم کرتا ہے جن کی سوچ کا متن خالی ہو سکتا ہے، اور Responses API ایک کے بعد ایک استدلال والی چیز کو آگے بڑھاتا ہے۔ `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ان فریموں کو پہچانتا ہے، اور واچ ڈاگ باری کو منسوخ کرنے کے بجائے ہر ایک پر اپنا بجٹ دوبارہ شروع کرتا ہے۔ وہ اب بھی ماڈل آؤٹ پٹ نہیں ہیں، لہذا ایک موڑ جو صرف استدلال کے ساتھ ختم ہوتا ہے اب بھی خالی بتایا جاتا ہے، اور ایک موڑ جو استدلال کو روکتا ہے اور صرف دل کی دھڑکنوں کو بھیجتا ہے پھر بھی واچ ڈاگ کو ٹرپ کرتا ہے۔

غیر خالی دستخط کے ساتھ Kiro کے بائنری `reasoningContentEvent` فریم ایک خالی `reasoning_content` ڈیلٹا کے طور پر ایگزیکٹو کے ذریعے اس استدلال کی سرگرمی کو محفوظ رکھتے ہیں۔ دستخط آگے نہیں بھیجے جاتے۔ میٹا ڈیٹا، نامکمل فریم اور خالی دستخط مواد کے بجٹ کو دوبارہ شروع نہیں کرتے ہیں۔ آزاد ایکٹو اسٹریم ٹائم آؤٹ اور کلائنٹ کی منسوخی اب بھی لاگو ہوتی ہے (`open-sse/executors/kiro/reasoning.ts`)۔

**ٹرمینل اسٹیٹس (NOT cooldowns):**

- `banned` — ممنوعہ مطلوبہ الفاظ / اکاؤنٹ پر پابندی کا پتہ لگانے کے ذریعہ ترتیب دیا گیا ہے (دیکھیں [BAN_DETECTION](../security/BAN_DETECTION.md) )۔ اپ اسٹریم فی درخواست سے انکار (`request_rejected`، مثال کے طور پر Anthropic OAuth 403 "درخواست کی اجازت نہیں ہے") اسے کبھی بھی سیٹ نہیں کرتے ہیں: وہ فی کنکشن اور ماڈل شمار کیے جاتے ہیں اور `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) پر بڑھتے ہوئے کولڈاؤن کے ساتھ اس ماڈل کو گردش سے باہر لے جاتے ہیں، یا جب کوئی ماڈل — `open-sse/services/requestRejectedStreak.ts` معلوم نہ ہو تو کنکشن کو ٹھنڈا کریں۔
- `expired` (باؤنڈڈ دوبارہ کوششوں کے بعد ٹرمینل میں منتقلی — `EXPIRED_RETRY_MAX = 3` کے ساتھ ایکسپونینشل بیک آف — تاکہ اکاؤنٹ کے مستقل طور پر غیر فعال ہونے سے پہلے عارضی OAuth غلطیاں خود ٹھیک ہو جائیں)
- `credits_exhausted`

یہ اس وقت تک برقرار رہتے ہیں جب تک کہ اسناد تبدیل نہ ہو جائیں یا کوئی آپریٹر انہیں دوبارہ ترتیب نہ دے دے۔ عارضی کول ڈاؤن حالت کے ساتھ ٹرمینل اسٹیٹس کو اوور رائٹ نہ کریں۔

**سست بحالی:** جب `rateLimitedUntil` گزر جاتا ہے، کنکشن دوبارہ اہل ہو جاتا ہے۔ کامیاب استعمال پر، `clearAccountError()` تمام ایرر فیلڈز کو صاف کرتا ہے۔

### فی کنکشن کولنگ آپٹ آؤٹ (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ہر عارضی ناکامی کے بعد کنکشن کو روٹیبل رکھتا ہے۔ غلطی اب بھی ریکارڈ کی گئی ہے (`lastError`, `errorCode`)، لیکن:

- مستقل ٹھنڈک کبھی نہیں رہتی: `src/lib/db/providers.ts` میں `buildMergedConnectionUpdate()` مستقبل کے `rateLimitedUntil`، ایک عارضی `testStatus` (`unavailable` / `rate_limited`) اور `backoffLevel` بذریعہ `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) گراتا ہے، جو بھی مصنف انہیں تیار کرتا ہے۔ `setConnectionRateLimitUntil()` ایک نہیں ہے؛
- جھنڈے کو فعال کرنے سے وہ صاف ہو جاتا ہے جو پہلے سے برقرار تھا، اور `clearCoolingForOptedOutConnections()` شروع میں ایسی قطاروں کو صاف کرتا ہے۔
- ماڈل لاک آؤٹس (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`) , Codex چائلڈ (codex/spark) کول ڈاؤنز، کنکشن اسکوپڈ سرکٹ بریکر، کومبو فی کنکشن کولڈاؤن ٹریکر، اکاؤنٹ سیمفور بلاک اور ریٹ لِمٹ مینیجر کے اپ اسٹریم کو موقوف کر دیا گیا ہے تمام پڑھنا `isConnectionCoolingDisabled()` `src/lib/db/providers/rateLimit.ts`)۔

ٹرمینل ریاستیں (`banned`, `expired`, `credits_exhausted`, `deactivated`) اب بھی کنکشن نکالتی ہیں، اور اسی طرح Claude "بلاک اضافی استعمال" خرچ گارڈ (`lastErrorSource: "extra_usage"`) کرتا ہے، جو آپریٹر کی پالیسی ہے نہ کہ کولنگ۔ فراہم کنندہ کے وسیع میکانزم (فراہم کرنے والے سرکٹ بریکر، فراہم کنندہ کولڈاؤن ونڈو) غیر متاثر ہیں۔

### Claude OAuth استعمال کی دیوار: کم ترجیحی لین + سیشن کی حد کو دوبارہ ترتیب دیں

**دائرہ کار:** ایک Claude سبسکرپشن (OAuth) کنکشن۔ دونوں خصوصیات ہیں۔** آپٹ ان فی کنکشن** (کنکشن → Claude سیکشن → `lowPriorityMode` / `autoLimitReset` میں `providerSpecificData` میں ترمیم کریں، دونوں ڈیفالٹ آف) اور Claude Code کے `/low-priority` اور `/limit-reset` کمانڈز (وائر کنٹریکٹ Claude Code 2.1.263 سے حاصل کیا گیا)۔

**نفاذ:**

- ریاستی مشین + ردعمل کی درجہ بندی: `open-sse/services/claudeLowPriority.ts`
- status/claim کلائنٹ کو دوبارہ ترتیب دیں: `open-sse/services/claudeLimitReset.ts`
- ایگزیکیوٹر ہک (ہیڈر انجیکشن + اسی اکاؤنٹ کی دوبارہ کوشش): `open-sse/executors/base.ts::execute()`
- آپٹ ان استقامت: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**محرک:** 5 گھنٹے کے استعمال کی دیوار — a `429` جس کے ہیڈرز میں `anthropic-ratelimit-unified-status: rejected` ہوتا ہے اور، جب اکاؤنٹ اہل ہوتا ہے، `anthropic-ratelimit-unified-slow-offer: treatment`۔ اس پہلی دیوار سے پہلے کچھ نہیں بھیجا جاتا 429; یونیفائیڈ ہیڈر کے بغیر برسٹ 429 عام کولڈاؤن پاتھ سے گزرتا ہے۔

**کم ترجیحی لین** (`lowPriorityMode`):

- وال 429 پر عمل درآمد کرنے والا پیشکش قبول کرتا ہے اور فوری طور پر دوبارہ کوشش کرتا ہے۔** ایک ہی** `anthropic-usage-limit: slow` کے ساتھ اکاؤنٹ؛ لین اس وقت تک فعال رہتی ہے جب تک کہ اعلان کردہ `anthropic-ratelimit-unified-reset` (+ 60s فضل) اور اس ونڈو میں ہر درخواست ہیڈر کو لے کر جاتی ہے۔ روکا ہوا 429 کبھی بھی `handleChatCore` تک نہیں پہنچتا، لہذا کنکشن ہے۔** نہیں** کولڈاؤن میں ڈال دیا اور دور نہیں گھمایا جاتا ہے.
- بعد کے جوابات پر `anthropic-ratelimit-unified-slow-status` : `active` / `not_needed` لین رکھیں؛ `slot_busy` (429) یا `529` سرور کے `anthropic-ratelimit-unified-slow-retry-after` انتظار کریں (پہلے سے طے شدہ 20s، کلیمپ 5–600s، ± 30% jitter) اور دوبارہ کوشش کریں، `anthropic-ratelimit-unified-slow-max-wait` کے ذریعے پابند ہوں (پہلے سے طے شدہ 20 منٹ، کلیمپ 1 منٹ–6 h) — گزرے اور ایک منٹ کے اختتام پر۔ دوبارہ قبولیت. انتظار کو اضافی طور پر درخواست کے اپنے اپ اسٹریم اسٹارٹ ٹائم آؤٹ (`resolveFetchStartTimeout`، 10 منٹ بذریعہ ڈیفالٹ) مائنس 5 s مارجن کے ذریعہ بھی محدود کیا جاتا ہے: اس کیپ کے بغیر 20 منٹ کا پہلے سے طے شدہ زیادہ سے زیادہ انتظار درخواست کو ختم کردے گا اور نیند کے درمیان انتظار کو ختم کردیا جائے گا، اس کی بجائے ایک `TimeoutError` `max_wait` endful + سرفیس کیا جائے گا۔
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`، ایک 5h-ونڈو رول اوور، یا `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (جو اسے کسی بھی حیثیت پر `extra_usage` کے طور پر ختم کرتا ہے، چونکہ ادائیگی کی زیادہ مقدار اب دیوار کو ڈھانپتی ہے) لین کو ختم کریں؛ جواب پھر عام کولڈاؤن پاتھ پر جاتا ہے۔ `budget_exhausted` اس وقت تک یاد رکھا جاتا ہے جب تک کہ اعلان کردہ بجٹ کو دوبارہ ترتیب نہیں دیا جاتا (≤ 8 دن)۔
- دیوار کی جانچ ایگزیکیوٹر کی اپنی 400 سے چلنے والی انٹرا ٹرمپٹ دوبارہ کوششوں (سیاق و سباق میں ترمیم، thinking/effort clamps، param auto-learn) کے بعد چلتی ہے، لہذا ایک دیوار 429 جو صرف ان کوششوں میں سے ایک پر ظاہر ہوتی ہے، کولڈاؤن پاتھ تک پہنچنے کے بجائے روکی جاتی ہے۔
- اسٹیٹ فی کنکشن میموری میں ہے (دوبارہ شروع کرنے پر دوبارہ قبول کرنے کے لیے ایک اضافی دیوار 429 لاگت آتی ہے)۔

**سیشن کی حد ری سیٹ** (`autoLimitReset`، لین سے پہلے کوشش کی جب دونوں آن ہوں):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` بلاک؛ جب `arm: "reset"` اور `available: true`، `{ "program": "juniper_tide" }` کے ساتھ `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` ( `providerSpecificData.organizationUUID` سے تنظیم UUID، بوٹسٹریپ فال بیک)۔
- `result: reset|not_limited` → درخواست کی پوری رفتار سے دوبارہ کوشش کی جاتی ہے (کوئی سست ہیڈر نہیں)۔ `already_used` / `not_offered` memoise `next_available_at` (پہلے سے طے شدہ ایک ہفتہ)؛ کوئی بھی ناکامی 15 منٹ پر واپس آجاتی ہے۔ ری سیٹ ہفتے میں ایک بار ہوتا ہے اور پھر بھی ہفتہ وار حد میں شمار ہوتا ہے۔

ریگریشن گارڈز: `tests/unit/claude-low-priority-mode.test.ts`، `tests/unit/claude-limit-reset.test.ts`، `tests/unit/claude-low-priority-executor.test.ts`۔

### خودکار طور پر لاگو بینک شدہ ری سیٹس

**دائرہ کار:** Codex اور Claude سبسکرپشن (OAuth) کنکشن۔** آپٹ ان** : `bankedResetAutoApply` سیٹنگ آف ہے اور `dry-run` موڈ میں بذریعہ ڈیفالٹ (ترتیبات → AI → آٹو اپلائی بینکڈ ری سیٹس)۔

**مقصد:** جب کوئی اکاؤنٹ استعمال کی دیوار سے ٹکرا جاتا ہے تو آپریٹر کی جانب سے فراہم کنندہ کی حدود کے صفحہ پر "ریڈیم" کو دبانے کا انتظار کرنے کے بجائے خود ہی بینکڈ ری سیٹ خرچ کریں۔

| کریڈٹ کی قسم (`creditTypes`) | جو چھڑایا جاتا ہے۔                       | جہاں یہ چلتا ہے۔                                                        |
| ---------------------------- | ---------------------------------------- | ----------------------------------------------------------------------- |
| `codexCredits`               | Codex ری سیٹ کریڈٹس                      | پس منظر کا کام، ہر 60 سیکنڈ                                             |
| `claudeCredits`              | Claude بینکڈ گرانٹس (`GRANT` کریڈٹ)      | پس منظر کا کام، ہر 60 سیکنڈ                                             |
| `claudeSessionReset`         | Claude ہفتہ وار سیشن کی حد ری سیٹ (اوپر) | راہ کی درخواست کریں، اسی پالیسی کے ذریعے جس طرح فی اکاؤنٹ ٹوگل ہوتا ہے۔ |

**نفاذ:**

- خالص فیصلہ (دونوں راستوں کے لیے ایک اصول مقرر): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- پس منظر کا کام: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts` میں شروع ہوا)
- Claude درخواست راستہ گیٹ: `src/lib/usage/claudeSessionResetPolicy.ts`، `open-sse/services/claudeLimitReset.ts` میں `setClaudeLimitResetPolicy()` کے ذریعے رجسٹرڈ
- تاریخ، ٹوپیاں اور ویب ہک: `src/lib/usage/bankedResetAudit.ts`
- تاریخ API: `GET /api/settings/banked-reset-auto/history?limit=50` (انتظامی تصنیف)

**فیصلہ کا حکم** (پہلا ناکام اصول ریکارڈ شدہ وجہ ہے):

1. فیچر آف، کریڈٹ ٹائپ آف، یا اکاؤنٹ آف سکوپ (`accountScope` `all` / `selected` پلس فی اکاؤنٹ `connections` نقشہ)۔
2. اختیاری UTC شیڈول سے باہر (`startHourUtc` > `endHourUtc` آدھی رات کو کراس کرتا ہے)۔
3. آخری 24 گھنٹے کے کیپس: `maxPerAccountPerDay` (1)، `maxPerDay` (3)، اور `minSpacingMinutes` (30) کسی بھی دو چھٹکارے کے درمیان۔
4. ٹرگر: ایک دیوار والی `session` یا `weekly` ونڈو ( `getQuotaWindowStatus().reachedThreshold` سے پڑھیں، `isAccountQuotaExhausted()` نہیں، جو صرف خرچ کی گئی ہر ونڈو کے ساتھ ایک اکاؤنٹ کی اطلاع دیتا ہے)، یا کسی اکاؤنٹ پر `expiringCreditHours` (24) کے اندر ختم ہونے والا کریڈٹ جس نے کم از کم `expiringCreditMinUsedPercent` (50) استعمال کیا ہو۔
5. نیچرل ری سیٹ گارڈ: جب دیوار والی 5 گھنٹے والی ونڈو `sessionResetGuardMinutes` (90) کے اندر دوبارہ سیٹ ہو جائے یا `weeklyResetGuardHours` (12) کے اندر دیوار والی ہفتہ وار ونڈو دوبارہ سیٹ ہو جائے تو اسے چھوڑ دیں۔
6. ہفتہ وار منزل: جب ہفتہ وار باقی `weeklyFloorPercent` (10) سے کم ہو تو 5 گھنٹے کا ری سیٹ چھوڑ دیں۔
7. `last-resort` موڈ: چھوڑیں جب کہ ایک ہی فراہم کنندہ کے دوسرے ان اسکوپ اکاؤنٹ میں دونوں ونڈوز میں کم از کم `poolHeadroomPercent` (10) باقی ہے۔ ایکسپائرنگ کریڈٹ ٹرگرز اس کو نظرانداز کرتے ہیں۔
8. `dry-run` ایک قطار کو ریکارڈ کرتا ہے اور کچھ بھی نہیں چھڑاتا ہے۔ `last-resort` اور `eager` چھڑانا۔

گمشدہ کوٹہ ڈیٹا کبھی بھی چھٹکارے کو غیر مقفل نہیں کرتا ہے: دوبارہ ترتیب دینے کا نامعلوم وقت یا ہفتہ وار استعمال چھوڑ دیتا ہے۔

**Claude سیشن ری سیٹ:** فیچر آف، یا `claudeSessionReset` آف کے ساتھ، فی اکاؤنٹ `autoLimitReset` ٹوگل بالکل پہلے کی طرح فیصلہ کرتا ہے۔ دونوں آن کے ساتھ، فیچر فی اکاؤنٹ ٹوگلز کی جگہ لے لیتا ہے: ایک دائرہ کار اکاؤنٹ صرف اس صورت میں دعوی کر سکتا ہے جب پالیسی اس کی اجازت دیتی ہے، اور `dry-run` موڈ میں کوئی دعوی نہیں کیا جاتا ہے۔

**حفاظت:** جاب فی ٹک زیادہ سے زیادہ ایک کریڈٹ کو چھڑاتا ہے، کریڈٹ کی فہرست سے پہلے فیصلہ کرتا ہے (چھوڑ دیا گیا اکاؤنٹ کبھی بھی درج نہیں کیا جاتا ہے)، idempotency کیز `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` استعمال کرتا ہے، اور ناکام لسٹنگ یا چھٹکارے کے بعد اکاؤنٹ کو 1 گھنٹے کے لیے بند کر دیتا ہے۔ ہر چھٹکارا، ناکامی اور ڈرائی رن فیصلہ `audit_log` پر لکھا جاتا ہے (`action: "bankedReset.redeem"`، کوئی ٹوکن یا کریڈٹ آئی ڈی نہیں)؛ ٹوپیوں کو ان قطاروں سے شمار کیا جاتا ہے، لہذا وہ دوبارہ شروع ہونے سے بچ جاتے ہیں۔ کامیاب چھٹکارے `provider.reset_redeemed` ویب ہک کو بھی فائر کر دیتے ہیں۔

ریگریشن گارڈز: `tests/unit/banked-reset-policy.test.ts`، `tests/unit/banked-reset-auto-apply.test.ts`، `tests/unit/claude-limit-reset-policy-gate.test.ts`، `tests/unit/banked-reset-history-route.test.ts`۔

### سیشن وابستگی (#7274)

**دائرہ کار:** ایک کلائنٹ سیشن (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ہیڈر) ایک کنکشن پر پن کیا گیا، کے لیے** کوئی بھی** فراہم کنندہ

**مقصد:** تمام درخواستوں میں ایک ہی اکاؤنٹ پر ملٹی ٹرن ایجنٹ (Claude Code، aider، کسٹم ایجنٹس) رکھیں، کراس اکاؤنٹ سیاق و سباق کے نقصان کو کم کرتے ہوئے اور فی اکاؤنٹ سیشن کی حالت والے فراہم کنندگان پر بار بار کولڈ اسٹارٹ 429s۔

**نفاذ:**

- TTL قرارداد: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- پن selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- نئے پن: `fill-first`، `priority` اور `cost-optimized` ایک نئے سیشن کو ترجیحی ترتیب میں پہلے اہل اکاؤنٹ میں پن کرتے ہیں (اکاؤنٹس کو ان کی کنکرنسی کیپ پر چھوڑنا)، لہذا کم ترجیحات صرف ناکام رہیں۔ `expiry-first` کے ساتھ `expiryFirstOrder: "deadline"` اسے اس اکاؤنٹ میں پن کرتا ہے جس کا کوٹہ پہلے ری سیٹ ہوتا ہے۔ اکاؤنٹ کی دوسری حکمت عملی، اور `expiry-first` اس کے پہلے سے طے شدہ `rate` آرڈر میں، اسے حال ہی میں استعمال کیے گئے اکاؤنٹ (`startsNewSessionsOnLru()`) میں پن کریں۔
- ہیڈر نکالنا (عام، کوئی فراہم کنندہ): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- برقرار پن ٹیبل: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- ترتیب: `sessionAffinityTtlMs` (عالمی TTL ms میں، `0` غیر فعال کرتا ہے) — `src/lib/db/settings.ts`۔ ہجرت `124_generic_session_affinity_ttl.sql` کے ذریعے Codex-only `codexSessionAffinityTtlMs` سے نام تبدیل کر دیا گیا، جو پہلے سے تشکیل شدہ Codex TTL نئے ڈیفالٹ کے طور پر لے جاتا ہے۔

#7274 سے پہلے، `resolveSessionAffinityTtlMs()` `codex` کے علاوہ ہر فراہم کنندہ کے لیے `0` کے لیے سخت ضمانت دی گئی تھی، اس لیے TTL ترتیب (اور سیشن ہیڈرز) کا کہیں اور کوئی اثر نہیں ہوا حالانکہ پننگ میکانزم اور ہیڈر نکالنے والے پہلے سے ہی فراہم کنندہ کے علمی تھے۔ فکس نے اس ابتدائی واپسی کو ہٹا دیا۔ TTL اب ہر فراہم کنندہ پر یکساں طور پر لاگو ہوتا ہے ایک بار عالمی سطح پر `0` سے اوپر سیٹ کیا جاتا ہے۔

تین سیشن-ایفینیٹی ہیڈرز کو کبھی بھی اپ اسٹریم — ایگزیکیوٹرز کو آگے نہیں بڑھایا جاتا ہے بجائے اس کے کہ وہ کلائنٹ ہیڈرز کو منتقل کرنے کے بجائے اپنے اپ اسٹریم ہیڈرز بناتا ہے، اس لیے یہ صرف ایک اندرونی ارتباطی شناخت رہتا ہے۔

### منسوخ شدہ سند کے بعد ناکامی (`revokedCredentialFailover`)

**دائرہ کار:** ایک کلائنٹ کی درخواست (کومبو درخواست کا ہر ہدف اسے شیئر کرتا ہے)۔ آپٹ ان؛ غیر حاضر یا `any-account` ڈیفالٹ فیل اوور رکھتا ہے۔

**مقصد:** جب کوئی اکاؤنٹ منسوخی-کلاس 401 (`token_invalidated`، `token_revoked`، ایک مسترد شدہ ریفریش ٹوکن، ایک غیر فعال اکاؤنٹ) کے ساتھ جواب دیتا ہے، تو پہلے سے طے شدہ راؤٹر اگلے اکاؤنٹ پر درخواست کو دوبارہ چلاتا ہے۔ OAuth سیٹوں کے لیے جو ایک اپ اسٹریم ورک اسپیس کا اشتراک کرتی ہیں (مثال کے طور پر کئی ChatGPT Business/Team سیٹیں)، جو ایک ہی ورک اسپیس کی ایک بہن بھائی کی سیٹ پر منسوخ شدہ سیٹ پر شروع ہونے والی گفتگو کو دوبارہ چلاتی ہے۔ آپریٹرز جو 401 کو سطح پر لانے کے بجائے اس فیل اوور کو محدود یا بند کر سکتے ہیں۔

- ترتیب: `revokedCredentialFailover: { mode, providers }` — `mode` `any-account` (پہلے سے طے شدہ) ہے، `other-workspace` (اسی `providerSpecificData.workspaceId` کے ساتھ اکاؤنٹس کو چھوڑیں، Codex کی قدر `chatgpt-account-id` کے طور پر بھیجی جاتی ہے) یا `none` (فراہم کرنے والے کا کوئی دوسرا اکاؤنٹ نہیں؛ کلائنٹ کو 401 ملتا ہے)۔ `providers` `mode` فی فراہم کنندہ id کو اوور رائیڈ کرتا ہے۔ سکیما: `src/shared/validation/settingsSchemas.ts`; قرارداد: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`
- نفاذ: `src/sse/handlers/chat/revokedCredentialFailover.ts` (کلاسیفائر اور درخواست کے دائرہ کار کا محافظ)، `src/sse/handlers/chat.ts` میں `handleSingleModelChat` میں وائرڈ۔ گارڈ بلاکس کے کامبو ٹارگٹ کا جواب مقامی طور پر `revoked_credential_failover_blocked` کے ساتھ دیا جاتا ہے، ایک درخواست کے دائرہ کار کوڈ، اس لیے جس اکاؤنٹ کو اس نے کبھی ڈائل نہیں کیا وہ ٹھنڈا نہیں ہوتا ہے۔
- صرف درخواست میں فیل اوور تبدیل ہوتا ہے۔ منسوخ شدہ اکاؤنٹ اب بھی پہلے کی طرح `markAccountUnavailable` اور ریفریش پاتھ سے نشان زد ہے، اور بعد کی درخواست کو عام طور پر روٹ کیا جاتا ہے۔ ورک اسپیس آئی ڈی کے بغیر اکاؤنٹس کو کبھی بھی شیئرنگ نہیں سمجھا جاتا۔ `none` استعمال کریں جب یہ بہت زیادہ جائز ہو۔

رجعت کا محافظ: `tests/unit/revoked-credential-failover.test.ts`۔

### خصوصی منظم سیشن کنکشن لیز

**دائرہ کار:** ایک فعال زیر انتظام HTTP client/session ایک اہل OmniRoute کنکشن کا مالک ہے۔

**مقصد:** ان کلائنٹس کے لیے پائیدار خصوصی کنکشن کی ملکیت فراہم کریں جن کو درخواستوں پر سخت روٹنگ باڑ کی ضرورت ہے۔ یہ سیشن وابستگی سے مختلف ہے، جو کہ ایک نرم تسلسل کی ترجیح ہے: ایک خصوصی لیز SQLite میں لائف سائیکل حالت کو برقرار رکھتی ہے، عالمی فعال-مالک اور فعال-کنکشن کی انفرادیت کو نافذ کرتی ہے، اور فراہم کنندہ کی ترسیل سے پہلے ایک باسی نسل کو مسترد کرتی ہے۔

فیچر آپٹ ان فی API کلید ہے۔ ایک منظم کلید میں `lease:exclusive` دائرہ کار اور ایک واضح غیر خالی `allowedConnections` فہرست ہونی چاہیے۔ کوئی بھی HTTP کلائنٹ لائف سائیکل اینڈ پوائنٹ استعمال کر سکتا ہے۔ کسی کلائنٹ کا نام، صارف ایجنٹ، فراہم کنندہ، OAuth طریقہ، یا ماڈل کی ضرورت نہیں ہے۔ لیز ایک کنکشن کی مالک ہے، ماڈل کی نہیں، لہذا ماڈل کی تبدیلی بائنڈنگ کو برقرار رکھتی ہے جب کہ کنکشن عام طور پر اہل رہتا ہے۔ عام ماڈل، کوٹہ، صحت، کولڈاؤن، اور اجازت کی فہرست کے قواعد مستند رہتے ہیں اور اسی نسل کو دوسرے مفت اہل کنکشن میں منتقل کر سکتے ہیں۔

لائف سائیکل `POST /api/v1/session-leases` ہے JSON ایکشنز `acquire`، `renew`، اور `release` کے ساتھ۔ منظم اندازے کی درخواستیں مبہم `X-OmniRoute-Lease-Owner` قدر اور عین مطابق `X-OmniRoute-Lease-Generation` پیش کرتی ہیں۔ مالک 43 base64url حروف کے بعد `vlo_` استعمال کرتا ہے۔ صرف اس کی SHA-256 ہیش محفوظ ہے۔ ہر حتمی ڈسپیچ باڑ تصدیق شدہ API کلید ID اور فعال کنکشن ID بھی پابند کرتی ہے۔ لیز کنٹرول ہیڈرز لاگز سے ہٹا دیے جاتے ہیں، درخواست کے سنیپ شاٹس کو برقرار رکھا جاتا ہے، اور اپ اسٹریم ایگزیکیوٹر ہیڈرز۔

اگر عام روٹنگ میں اہل منظم امیدوار ہیں لیکن ہر آزاد امیدوار غیر ملکی فعال لیز پر قابض ہے، OmniRoute واپس کرتا ہے HTTP `429`، لیز-کیپیسٹی-غیر دستیاب کوڈ، ایک انتظار کی صلاحیت کی حالت، اور جلد سے جلد متعلقہ میعاد ختم ہونے سے اخذ کردہ ایک پابند `Retry-After` ۔ عام خالی اہلیت لیز کا تنازعہ نہیں ہے اور اس کی موجودہ روٹنگ ایرر سیمنٹکس کو برقرار رکھتی ہے۔

متعلقہ میکانزم الگ الگ رہتے ہیں:

- OAuth سیشن قبضے OAuth اکاؤنٹس کے لیے مقامی نرم تقسیم کا عمل ہے۔
- اکاؤنٹ کے سیمفورس درخواست کے موافق اجازت نامے فراہم کرتے ہیں اور درخواست مکمل ہونے پر ختم ہو جاتے ہیں۔
- خصوصی منظم سیشن لیز ایک نسل کی باڑ کے ساتھ پائیدار لائف سائیکل ملکیت ہیں۔

---

## 3. ماڈل لاک آؤٹ

**دائرہ کار:** فراہم کنندہ + کنکشن + ماڈل ٹرپل۔

**حیثیت کے لحاظ سے کلیدی دائرہ کار:** ناکامی کی کیفیت فیصلہ کرتی ہے کہ لاک آؤٹ کس کلید کو لکھتا ہے (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — ایک کوٹہ یا استحقاق سگنل — لاک دی** کوٹہ خاندان** : کوڈیکس کے لیے پوری `codex` / `spark` گنجائش (کنکشن کا ہر `gpt-5*` ماڈل)، دوسرے فراہم کنندگان کے لیے `getQuotaScopedModelForProvider()`۔
- `404` ننگے ماڈل کو لاک کرتا ہے (`getModelLockKey()` `not_found` کو تنگ کرتا ہے)۔
- کوئی دوسری حیثیت — `5xx` transport/server ناکامی اور OmniRoute کی اپنی ترکیب شدہ `502` کوالٹی کی توثیق سے — لاک کر دیتی ہے۔** عین مطابق** صرف provider/connection/model tuple۔ ایک ماڈل پر خراب سلسلہ اکاؤنٹ کے کوٹہ کا ثبوت نہیں ہے۔ اس قاعدہ سے پہلے `codex/gpt-5.6-luna` پر ایک خالی جواب نے اس کنکشن کے ہر `gpt-5*` ماڈل کو 2–30 منٹ (بڑھتے ہوئے) کے لیے روٹنگ سے ہٹا دیا جبکہ اس کا کوٹہ اچھوت تھا۔
- کال کرنے والے کا واضح `scope` آپشن ہمیشہ جیتتا ہے (Antigravity پاسز `"exact"`)۔

**مقصد:** جب صرف ایک ماڈل دستیاب نہ ہو یا کوٹہ محدود ہو تو پورے کنکشن کو غیر فعال کرنے سے گریز کریں۔

**مثالیں:**

- فی ماڈل کوٹہ فراہم کرنے والے 429 واپس کر رہے ہیں۔
- مقامی فراہم کنندگان ایک لاپتہ ماڈل کے لیے 404 واپس کر رہے ہیں۔
- فراہم کنندہ کے لیے مخصوص mode/model اجازت کی ناکامیاں (جیسے، Grok موڈز)

**نفاذ:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### ماڈل کول ڈاؤنز ڈیش بورڈ (v3.8.0)

UI: ترتیبات → ماڈل کولڈاؤنز (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

فعال لاک آؤٹ کی فہرست اس کے ساتھ: فراہم کنندہ، کنکشن، ماڈل، وجہ، expiresAt۔ آپریٹرز دستی طور پر کارڈ سے ماڈل کو دوبارہ فعال کر سکتے ہیں۔

**REST API:**

- `GET /api/resilience/model-cooldowns` — فہرست فعال لاک آؤٹ
- `DELETE /api/resilience/model-cooldowns` — دستی دوبارہ فعال کریں۔ باڈی: `{provider, connection, model}`۔ مصنف: انتظام۔

### کولڈاؤن مینیجر

UI: مانیٹرنگ → کول ڈاؤن مینیجر (`src/app/(dashboard)/dashboard/resilience/cooldowns/`)۔

ہر فراہم کنندہ کے صفحے کو کھولنے کے بجائے، ہر کنکشن کے لیے ایک صفحہ جو کسی عارضی وجہ سے روٹنگ سے باہر ہے۔ یہ کنکشن کولڈاؤنز، ماڈل لاک آؤٹس اور ٹرمینل اسٹیٹس کی فہرست بناتا ہے، انہیں فی کنکشن، انتخاب کے لیے، یا کسی فراہم کنندہ کے تمام کنکشنز کے لیے صاف کرتا ہے، اور سب سے زیادہ ٹیون شدہ کول ڈاؤن رولز میں ترمیم کرتا ہے: `streamStallCooldown.enabled` اور OAuth / API-key `connectionCooldown` بیس کول ڈاؤن اور زیادہ سے زیادہ بیک آف اقدامات ( `PATCH /api/resilience` کے ذریعے محفوظ کیے گئے)۔ ٹرمینل ریاستیں (`banned`, `expired`, `credits_exhausted`) درج ہیں لیکن یہاں کبھی صاف نہیں کی گئیں۔

دی** خرابی کولڈاؤن قواعد** ایک ہی صفحہ پر کارڈ آپریٹر ایرر رولز (`settings.providerErrorRules`) میں ترمیم کرتا ہے اور فی فراہم کنندہ کیچ آل ڈیفالٹس (`settings.providerErrorDefaults`) `PATCH /api/settings` — کے ذریعے §7 کے تحت "آپریٹر کے اعلان کردہ قواعد" کو دیکھیں کہ وہ کیسے مماثل ہیں۔ دورانیے پہلے سے طے شدہ ہیں (کوئی واضح کول ڈاؤن نہیں)، 30 منٹ، 1 گھنٹے، 5 گھنٹے، 24 گھنٹے، یا حسب ضرورت 1 سے 43,200 منٹ (30 دن)۔

**REST API** (`src/lib/resilience/cooldownManager.ts`، auth: Management):

- اسٹیٹس کے ساتھ `GET /api/resilience/cooldowns[?provider=]` — کنکشن، باقی کول ڈاؤن، بیک آف لیول، آخری ایرر ٹائپ اور ماڈل لاک آؤٹس (کوئی اسناد نہیں)
- `POST /api/resilience/cooldowns` — جسم `{connectionIds: string[]}` یا `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` لوٹاتا ہے۔

### لاک آؤٹ کی ترتیبات UI + کامیابی کے خاتمے کی بحالی (v3.8.23)

ماڈل لاک آؤٹ ہمیشہ جاری رکھنے والے ہارڈ کوڈ والے رویے سے لے کر ایک مکمل طور پر قابل ترتیب، آپٹ ان فیچر کے ساتھ اپنے سیٹنگ کارڈ اور خود شفا یابی کے راستے پر چلا گیا۔

**ترتیبات کارڈ:** ترتیبات → ماڈل لاک آؤٹ (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`) یہ ہے** الگ** صرف پڑھنے کے لیے اوپر والے `ModelCooldownsCard` سے (جو صرف _lists_ فعال لاک آؤٹ ہیں) — نیا کارڈ _پیرامیٹرز کو کنفیگر کرتا ہے۔ ڈیفالٹس `DEFAULT_MODEL_LOCKOUT_SETTINGS` میں رہتے ہیں (`src/lib/resilience/modelLockoutSettings.ts`):

| ترتیب                   | طے شدہ                           | مطلب                                                                      |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------- |
| `enabled`               | `false`                          | ماسٹر ٹوگل — ماڈل لاک آؤٹ ہے۔** ڈیفالٹ کی طرف سے بند** .                  |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | اپ اسٹریم اسٹیٹس جو ماڈل کے دائرہ کار میں ناکامی کے طور پر شمار ہوتے ہیں۔ |
| `baseCooldownMs`        | `120_000` (120 s)                | پہلی ناکامی کے لیے ابتدائی لاک آؤٹ کا دورانیہ۔                            |
| `maxCooldownMs`         | `1_800_000` (30 منٹ)             | بڑھے ہوئے کولڈاؤن پر ٹوپی۔                                                |
| `maxBackoffSteps`       | `10`                             | زیادہ سے زیادہ ایکسپونیشنل بیک آف ایسکلیشن کے اقدامات۔                    |
| `useExponentialBackoff` | `true`                           | آیا بار بار کی ناکامیاں کولڈاؤن کو تیزی سے بڑھاتی ہیں۔                    |

سیٹنگز عام سیٹنگز اسٹور کے ذریعے برقرار رہتی ہیں اور لچک سیٹنگ سکیما کے ذریعے توثیق کرتی ہیں۔ کارڈ `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` کے ساتھ) اور `maxBackoffSteps` کلیمپ کرتا ہے۔

**کامیابی سے زوال کی بحالی:** بحالی ہے** نہیں** خالصتاً ٹائمر ختم ایک صحت مند ردعمل ماڈل کی ناکامی کی گنتی کو واپس لے جاتا ہے لہذا ایک ماڈل جو وسط ونڈو کو بازیافت کرتا ہے اس کے ٹائمر سے پہلے ہی بڑھنا بند ہوجاتا ہے (اور صاف ہوجاتا ہے)۔ کامیاب کومبو ہدف پر، `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) کو کال کرتا ہے، جو** آدھے حصے** ذخیرہ شدہ `failureCount` (`Math.floor(failureCount / 2)`)؛ جب یہ `0` تک پہنچ جاتا ہے تو لاک آؤٹ انٹری کو مکمل طور پر حذف کر دیا جاتا ہے۔ ہم منصب `recordModelLockoutFailure()` اضافہ ونڈو کے اندر ناکامیوں پر گنتی کو بڑھاتا ہے (اور کولڈ ڈاؤن کو بڑھاتا ہے)۔ یہ کامیابی کا زوال سادہ ٹائمر کی میعاد ختم — کے علاوہ ہے یا تو راستہ ماڈل کو دوبارہ فعال کر سکتا ہے۔

### کراس کی ماڈل کول ڈاؤن (آپٹ ان، بطور ڈیفالٹ آف)

**دائرہ کار:** فراہم کنندہ + ماڈل، اس فراہم کنندہ کے ہر connection/key پر۔

**مقصد:** ایک عارضی اپ اسٹریم بندش کو کلیدی پول کے سائز سے ضرب ہونے سے روکیں۔ جب ایک فراہم کنندہ کی متعدد کلیدیں ایک ہی ماڈل کا ایک عارضی سرور کی خرابی کے ساتھ جواب دیتی ہیں، تو باقی کلیدوں کے ذریعے گھومنے سے صرف اسی ناکامی پر ہر کوشش جل جاتی ہے۔ ایک بار جب گارڈ ٹرپ کرتا ہے تو یہ ماڈل کو مختصر مدت کے لیے ALL کیز پر ٹھنڈا کر دیتا ہے اس لیے فوری طور پر بہن بھائی کے ماڈل یا ہدف کی طرف بڑھتا ہے۔ اسی فراہم کنندہ کے دوسرے ماڈل اہل رہتے ہیں۔

**نفاذ:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config)، `src/sse/services/auth.ts` میں `markAccountUnavailable()` سے ریکارڈ کیا گیا، `open-sse/services/accountFallback.ts` میں `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` سے مشورہ کیا گیا، اور `clearModelLock()`، `decayModelFailureCount()` (صحت مند ردعمل) اور `clearAllModelLockouts()` کے ذریعے صاف کیا گیا۔ `scanTransientModelLock()` اور کومبو کولڈاؤن مددگار مختصر کومبو دوبارہ کوشش کے انتظار کے لیے `cross_key_model_cooldown` کو عارضی قرار دیتے ہیں۔

**متغیرات:**

- آف ہے جب تک کہ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (پہلے سے طے شدہ `false`)۔
- > = `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (پہلے سے طے شدہ `2`) کے بعد ہی دورے** الگ** `connectionId` s اسی `(provider, model)` `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (پہلے سے طے شدہ `120000`) کے اندر قابلیت کی حیثیت کے ساتھ فیل کرتا ہے۔
- ایک چابی کا بار بار ناکام ہونا اسے کبھی نہیں روکتا۔ کولڈاؤن ٹرپ ہونے پر فیل ونڈو ری سیٹ ہو جاتی ہے۔
- `429` کو کبھی بھی شمار نہیں کیا جاتا، چاہے فہرست میں ہو۔ صرف عارضی 5xx کوڈز قبول کیے جاتے ہیں (پہلے سے طے شدہ `502,503,504`)۔
- کولڈاؤن کا دورانیہ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ہے (پہلے سے طے شدہ `45000`)؛ ایکسپائری سست ہے اور باسی failures/entries ایک پابند نقشہ کے ساتھ پڑھنے اور لکھنے پر کاٹ دیا جاتا ہے تاکہ ریاست میموری کو لیک نہ کر سکے۔
- اختیاری فراہم کنندہ فلٹر: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (کوما سے الگ کردہ کینونیکل ids، غیر سیٹ = تمام فراہم کنندگان)۔

رجعت کا محافظ: `tests/unit/cross-key-model-cooldown.test.ts`۔

**ریاست:** تالے لگائے جاتے ہیں** میموری میں** ( `ModelLockoutEntry` کے فی پروسیس `Map` s کو `provider:connectionId:model` کے ذریعے کلید کیا جاتا ہے، `provider:connectionId:exact:model` کے ذریعے درست دائرہ کار کے تالے) DB — تک برقرار نہیں رہتے ہیں وہ دوبارہ شروع کرنے پر کھو جاتے ہیں۔ _settings_ برقرار ہیں؛ فعال لاک آؤٹ _state_ عارضی ہے۔

---

## 4. کوٹا شیئر کنکرنسی کنٹرول (v3.8.36)

سبسکرپشن اکاؤنٹس (GLM, MiniMax, وغیرہ) اکثر صرف ~ 1–3 سمورتی درخواستیں قبول کرتے ہیں۔ اس سے تجاوز کرنا 429s اور کولڈاؤن کو متحرک کرتا ہے۔ اس کے تحت شدید ہے** کوٹہ کا حصہ** (`qtSd/…`) combos، جہاں متعدد API کیز ایک اپ اسٹریم اکاؤنٹ کا اشتراک کرتی ہیں۔ تین پرتیں ایک مشترکہ اکاؤنٹ کو سیلاب سے بچاتی ہیں۔

### فی کنکشن کنکرنسی کیپ (`max_concurrent`)

ہر فراہم کنندہ کنکشن `max_concurrent` سیلنگ کا اعلان کر سکتا ہے (`provider_connections.max_concurrent`، کنکشن موڈل / API / DB میں سیٹ کیا گیا ہے)۔ بغیر کسی حد کے اسے خالی چھوڑ دیں۔ یہ واحد نوب ہے جو — کے نیچے سیریلائزیشن پرت کو چلاتا ہے اسے اکاؤنٹ کی حقیقی ہم آہنگی پر سیٹ کرتا ہے (جیسے GLM ~ 1، MiniMax ~ 2)۔

ایک ترتیب شدہ حکمت عملی کے ساتھ ایک ٹارگٹ جس کے تمام کنکشن ان کی ٹوپی پر ہوتے ہیں گزر جاتے ہیں جبکہ دوسرا ہدف درخواست کو پورا کر سکتا ہے۔ جب کوئی مرحلہ کسی کنکشن کا نام نہیں لیتا ہے، تو فراہم کنندہ کے اکاؤنٹ کی حکمت عملی ان کنکشنز میں سے انتخاب کرتی ہے جن کے پاس ابھی بھی ایک سلاٹ ہے۔ جب کوئی نہیں کر سکتا، یا جب کومبو کا ایک ہی ہدف ہوتا ہے، تو ایک ایسا قدم جس کا نام کوئی کنکشن نہیں ہے، ایک سلاٹ کا انتظار کرتا ہے۔ ایک قدم جو اس کے کنکشن کا نام دیتا ہے، یا یہ کہ حکمت عملی فی کنکشن ایک ہدف میں پھیلتی ہے، انتظار نہیں کرتا جب تک کہ اس کے فراہم کنندہ کے پاس اس کے اپنے اکاؤنٹ کی قطار نہ ہو: جب ہر قدم کو اس طرح چھوڑ دیا جاتا ہے، تو جواب ہے `429 concurrency_limited`۔ کومبو پر `0` کے اوپر `queueDepth` کے ساتھ، کامبو کے آگے بڑھنے سے پہلے دونوں قسم کے قدم سلاٹ کے لیے `queueTimeoutMs` تک انتظار کرتے ہیں۔

### فی ماڈل کنکرنسی کیپس (`modelConcurrency`)

ایک کنکشن اضافی طور پر اپنے `rateLimitOverrides` نقشے کے اندر عین مطابق فی ماڈل کنکرنسی سیلنگ کا اعلان کر سکتا ہے:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

اسے کنکشن موڈل میں سیٹ کریں (** شرح کی حد → فی ماڈل کنکرنسی کیپس کو اوور رائیڈ کرتی ہے۔** ، ایک `model=cap` فی لائن) یا اسی JSON شکل کے ساتھ `PATCH /api/providers/[id]` کے ذریعے۔ کلیدی الفاظ:

- **کنکشن وسیع بمقابلہ ماڈل مخصوص:** `maxConcurrent` مشترکہ کنکشن کی وسیع چھت ہے۔ جب دونوں لاگو ہوتے ہیں، دونوں گیٹ ایک ہی جامع گیٹ (`global → provider → account → model`) میں ایٹمی طور پر حاصل کیے جاتے ہیں۔ مؤثر رویہ سخت قابل اطلاق حد ہے۔
- **عین مطابق ماڈل کلید میچ:** کلید وہ ماڈل سٹرنگ ہے جو ریزولوشن — کو روٹنگ کرنے کے بعد ایگزیکیوٹر کو بھیجی جاتی ہے عام طور پر ننگی اپ اسٹریم ماڈل آئی ڈی (`glm-5`)، نہ کہ کلائنٹ سائیڈ `provider/model` عرف (`zai/glm-5` `glm-5` سے مماثل نہیں ہے)۔ اقدار مثبت-انٹیجر سمورتی-درخواست کی چھتیں ہیں۔
- **مقامی قطار، کوئی دریافت نہیں:** اضافی درخواستیں مقامی طور پر موجودہ queue/timeout سیمنٹکس (ٹائپ شدہ `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` داخلے کی غلطیاں) کے ساتھ قطار میں ہیں۔ OmniRoute اپ اسٹریم پالیسی کو دریافت یا اندازہ نہیں لگاتا ہے — یہ آپریٹر کی ترتیب کردہ عین مطابق حدوں کو نافذ کرتا ہے۔ ایک سیر شدہ ماڈل گیٹ کبھی بھی فراہم کنندہ کو غیر فعال نہیں کرتا ہے اور کبھی بھی مستقل ماڈل لاک آؤٹ نہیں بناتا ہے۔ upstream 429/cooldown/fallback برتاؤ غلطی کا بیک اسٹاپ رہتا ہے۔
- **فی کنکشن، فی عمل کی گنجائش:** caps فی ڈیٹا بیس کنکشن ہوتے ہیں اور میموری میں رکھے جاتے ہیں، لہذا ایک ہی upstream API کلید کو دوبارہ استعمال کرنے والے دو کنکشن ایک دوسرے کے ساتھ ہم آہنگ نہیں ہوتے ہیں۔
- **غیر ترتیب شدہ کا مطلب غیر تبدیل شدہ:** نقشہ کو چھوڑنا (یا ڈیش بورڈ فیلڈ کو خالی چھوڑنا) کوئی ماڈل گیٹ نہیں ڈالتا ہے۔ کسی بھی آفاقی فراہم کنندہ کی حد کو ظاہر کیے بغیر ترتیب کی مثال:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### فی کنکشن یومیہ درخواست کی ٹوپی (`rpd`)

`rateLimitOverrides.rpd` یہ بتاتا ہے کہ ایک کنکشن روزانہ کتنی چیٹ کی درخواستیں بھیجتا ہے۔ اسے کنکشن موڈل میں سیٹ کریں (** شرح کی حد → RPD کو اوور رائیڈ کرتی ہے۔** ) یا API کے ذریعے؛ `0` یا خالی فیلڈ کا مطلب ہے کوئی ٹوپی نہیں:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **ری سیٹ کریں:** `rolling` (پہلے سے طے شدہ) پچھلے 24 گھنٹے شمار کرتا ہے؛ `fixed` `rpdResetTime` پر ایک نیا دن شروع کرتا ہے (UTC, default `00:00`)۔
- **کھڑکی:** `rpdWindowHours` (1–24، پہلے سے طے شدہ 24) اس مدت کو مختصر کرتا ہے جو ٹوپی کا احاطہ کرتا ہے۔ رولنگ کئی گھنٹے پیچھے شمار ہوتی ہے۔ `rpdResetTime` سے اس لمبائی کی ونڈوز کو فکسڈ کاؤنٹ کرتا ہے اور ہر روز وہاں سے شروع ہوتا ہے: `00:00` سے `5` 05، 10، 15، 20 اور 00 h پر ری سیٹ ہوتا ہے۔
- **کیا شمار ہوتا ہے:** فراہم کنندہ کے حوالے کی گئی ہر چیٹ کی کوشش، ناکام ہونے والے اور ڈیش بورڈ ماڈل ٹیسٹ شامل ہیں۔ ایک درخواست جو مقامی قطار سے انکار کرتی ہے اس کی سلاٹ واپس دیتی ہے۔
- **ٹوپی پر:** کنکشن کو `rate_limited_until` = اس کا اگلا ری سیٹ ملتا ہے، اور درخواست دوسرے اکاؤنٹ یا کومبو ٹارگٹ پر جاتی ہے۔ کوئی بھی باقی نہ رہنے کے بعد، کلائنٹ کو شرح کی حد کی غلطی ہو جاتی ہے۔ یہ ایک مقامی انکار ہے: کوئی بریکر فیل نہیں، کوئی ماڈل لاک آؤٹ نہیں۔
- **ٹوپی تبدیل کرنا** پرانے کے لکھے ہوئے وقفے کو اٹھاتا ہے اور گنتی رکھتا ہے۔ فراہم کنندہ کی طرف سے مقرر کردہ ایک طویل کولڈاؤن کو کبھی چھوٹا یا اٹھایا نہیں جاتا ہے۔
- **دوبارہ شروع کریں:** گنتی `key_value` (نیم اسپیس `rpdCounters`) میں رکھی جاتی ہے، 15 سیکنڈ کے اندر اور بند ہونے پر لکھی جاتی ہے۔

### کوٹہ شیئر کی درخواست سیریلائزیشن

جب کوٹہ شیئر ڈسپیچ کسی ایسے کنکشن کو نشانہ بناتا ہے جو مثبت `max_concurrent` اعلان کرتا ہے تو اس کے لیے ہم آہنگی کی درخواستیں** اکاؤنٹ** فی کنکشن سیمفور (کلیدی `qsconn:<connectionId>`) کے ذریعے سیریلائز کیا جاتا ہے: اضافی درخواستیں** قطار میں انتظار کرو** اکاؤنٹ میں پانی بھرنے کے بجائے۔ یہ ہے** ناکام کھلا** — ایک سیر شدہ قطار یا ٹائم آؤٹ بغیر کسی سلاٹ کے آگے بڑھتا ہے بجائے اس کے کہ کبھی بھی بھیجی جانے والی درخواست کو مسترد کر دے۔ ٹوگل ان کریں۔** ترتیبات → لچکدار → کوٹہ شیئر فی کنکشن کنکرنسی** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`، ڈیفالٹ آن)۔ `max_concurrent` کیپ کے بغیر رویہ تبدیل نہیں ہوتا۔

> کوٹہ شیئر روٹنگ گیٹ (`selectQuotaShareTarget`, DRR + P2C) بذات خود فیل کھلا ہے اور صرف _deprioritizes_ ایک ایٹ-کیپ کنکشن — سنگل کنکشن پول کے ساتھ سخت حد تک محدود نہیں کر سکتا، لہذا یہ سیمفور وہ ہے جو دراصل سیلاب پر مشتمل ہے۔

### کومبو کولڈاؤن آگاہی کی دوبارہ کوشش کریں۔

راؤنڈ رابن، فیوژن اور پائپ لائن کے علاوہ ہر کامبو حکمت عملی کے لیے (جب فعال ہو)، ایک درخواست جو SHORT عارضی کول ڈاؤن کے لیے 429 کو کرسٹالائز کرے گی، اس کا انتظار کرتی ہے اور 429 — واپس کرنے کے بجائے دوبارہ ڈسپیچ کرتی ہے جس میں Gemini-class TPM/RPM ونڈوز (~ 60s) دونوں کو ٹارگٹ combo-del-a- کے ٹارگٹ پر مشتمل ہوتا ہے۔ 2-ماڈل کومبو فی ماڈل کی شرح کی حد تک پہنچ رہا ہے۔ `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) سے پابند** ترتیبات → لچک** ; `COMBO_COOLDOWN_WAIT_*` env vars پہلے سے طے شدہ سیٹ کرتا ہے جب تک کہ وہاں کوئی قدر محفوظ نہ ہوجائے۔ یہ کبھی بھی `quota_exhausted` (آدھی رات تک بند) یا auth/not-found وجوہات کا انتظار نہیں کرتا ہے۔ `comboTimeoutMs` سیٹ کے ساتھ، ایک انتظار جو اس ڈیڈ لائن سے پہلے ختم نہیں ہو سکتا شروع نہیں ہوتا ہے (#18998): کومبو `COMBO_TIMEOUT` 504 کے بجائے اپنے ٹرمینل جواب کے ساتھ ایک ساتھ جواب دیتا ہے۔

ایک ہدف جس کا لاک ختم ہو گیا جبکہ ایک سست ہدف ابھی بھی انکار کر رہا تھا پہلے سے ہی مفت ہے، لہذا کمبو سست رفتار کا انتظار کرنے کے بجائے ایک بار میں ایک اضافی راؤنڈ شروع کرتا ہے۔ اضافی راؤنڈ `maxAttempts` کی طرف شمار نہیں ہوتا ہے، لیکن اس کی کالیں `maxGlobalAttempts` کی طرف شمار ہوتی ہیں۔ اگر یہ ناکام ہوجاتا ہے، تو اگلا انتظار ان اہداف کا ہے جو ابھی تک بند تھے جب یہ شروع ہوا تھا، اور اس انتظار کا شمار ہوتا ہے۔ کوئی اضافی راؤنڈ نہیں ہے جب انتظار کی اجازت نہ ہو، یا جب `comboTimeoutMs` آخری راؤنڈ سے کم وقت چھوڑے۔

راؤنڈ رابن اب بھی اس انتظار کو استعمال کرتا ہے مقامی کوڈیکس ٹرن کو ایک کنکشن پر پن کیا جاتا ہے۔

ایک کومبو `config.comboCooldownWaitEnabled: false` کے ساتھ آپٹ آؤٹ کر سکتا ہے۔ صرف لفظی `false` ان مشترکہ کومبو انتظاروں کو غیر فعال کرتا ہے (پوسٹ ڈسپیچ کول ڈاؤن اور پری ڈسپیچ circuit-open/model-lock انتظار) اور ان کے انتظار کے بجٹ کے ٹائم آؤٹ فلور ایکسٹینشن کو۔ غائب یا `true` عالمی پالیسی کو محفوظ رکھتا ہے۔ `true` عالمی سطح پر معذور انتظار کو فعال نہیں کر سکتا۔ ایک واضح `targetTimeoutMs` اب بھی جیتتا ہے۔ یہ آپٹ آؤٹ علیحدہ مقامی کوڈیکس ٹرن پن پری ڈسپیچ انتظار کو تبدیل نہیں کرتا ہے۔

وہی گیٹ پری ڈسپیچ کیس (#16319) کا احاطہ کرتا ہے: جب کسی بھی کوشش سے پہلے کسی کامبو کے ہر ہدف کو چھوڑ دیا جاتا ہے کیونکہ اس کا ماڈل ایک مختصر عارضی لاک آؤٹ میں بیٹھتا ہے، صفر کی کوشش کا راستہ اسی چھتوں کے نیچے لاک آؤٹ کا انتظار کرتا ہے اور بغیر اشارے کے `503 ALL_TARGETS_SKIPPED` جواب دینے کے بجائے دوبارہ ڈسپیچ کرتا ہے۔ جب کسی انتظار کی اجازت نہ ہو (چھت، کوشش یا بجٹ ختم ہو جائے، یا فیچر آف ہو جائے)، ٹرمینل رسپانس `429 rate_limit_error` میں اپ گریڈ ہو جاتا ہے جو `retry_after` / `reset_at` کو لے جانے والے عارضی لاک ایکسپائری سے شروع ہو جاتا ہے۔ کوٹہ، تصدیق اور نہ ملے تالے اشارہ سے کم 503 کو برقرار رکھتے ہیں۔

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. درخواست کی قطار کے داخلے کا کنٹرول (v3.8.49 · issue #6593)

**دائرہ**: مقامی فی-پرووائیڈر+کنکشن ریٹ-لمٹ قطار (`open-sse/services/rateLimitManager.ts`، جو Bottleneck پر مبنی ہے)، اوپر بیان کردہ تین میکانزمز سے ایک پرت نیچے۔

**`maxWaitMs` قطار کے انتظار کی حد مقرر کرتا ہے؛ `executionMaxWaitMs` عمل درآمد کی حد مقرر کرتا ہے۔**
یہ دونوں جان بوجھ کر الگ الگ ہیں، اور ان میں سے کوئی بھی دوسرے کو فیڈ نہیں کرتا۔

`resilienceSettings.requestQueue.maxWaitMs` **قطار-انتظار کا بجٹ** ہے: یہ پرووائیڈر سلاٹ کے انتظار اور پھر QUEUED حالت میں بیٹھے رہنے کا احاطہ کرتا ہے، اور اس کا ٹائمر اسی لمحے صاف کر دیا جاتا ہے جس لمحے جاب QUEUED سے نکل کر عمل درآمد شروع کرتا ہے (`rateLimitManager.ts`، `wrappedFn`)۔ جو درخواست اس حد سے تجاوز کر جائے وہ کبھی اپ اسٹریم تک نہیں پہنچتی۔ ڈیفالٹ 30000ms، جو `src/lib/resilience/settings.ts` میں `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` فراہم کرتا ہے اور `tests/unit/ratelimit-admission-control-6593.test.ts` اسے مقرر رکھتا ہے، لہذا اس میں کوئی تبدیلی اس ٹیسٹ کو ناکام (سرخ) کر دے گی بجائے اس کے کہ یہ پیراگراف خاموشی سے پرانا ہوتا رہے۔

`resilienceSettings.requestQueue.executionMaxWaitMs` وہ قیمت ہے جو Bottleneck کو جاب `expiration` کے طور پر موصول ہوتی ہے، جس کا ٹائمر صرف ڈسپیچ کے بعد شروع ہوتا ہے۔ یہ ان ایگزیکیوٹرز کے لیے ایک آخری حفاظتی تدبیر ہے جن کا اپنا اپ اسٹریم ٹائم آؤٹ نہیں ہوتا، اور جب ایگزیکیوٹر کا اپنا fetch-start ٹائم آؤٹ اس سے لمبا ہو تو اسے اُس تک بڑھا دیا جاتا ہے، تاکہ یہ کسی صحت مند، جاری (in-flight) جواب کو منقطع نہ کر سکے۔ ڈیفالٹ 600000ms (10 منٹ)۔

قطار کے بجٹ کو `expiration` میں ڈالنا وہی چیز تھی جو غیر-تدریجی (non-incremental) گیٹ ویز کو درمیانِ پرواز مار دیا کرتی تھی — یہ بجائے خود پہلے بائٹس آنے سے پہلے منٹوں تک چلتے ہیں — اور یہی وجہ ہے کہ expiration `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) کے طور پر ظاہر ہوتی ہے جبکہ قطار کا بجٹ قطار-ٹائم آؤٹ کوڈ رکھتا ہے۔ دونوں میں سے کسی کو بھی `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) یا ڈیش بورڈ (**ترتیبات → لچک**) کے ذریعے اووررائیڈ کیا جا سکتا ہے۔ نارملائز کیے جانے پر دونوں کو 1ms–24h کے درمیان محدود (کلیمپ) کیا جاتا ہے۔

**ترجیح، دونوں کے لیے:** env متغیر صرف _ڈیفالٹ_ فراہم کرتا ہے۔ `resilienceSettings.requestQueue` میں محفوظ شدہ قیمت (ڈیش بورڈ / API patch، جو `key_value` میں ذخیرہ ہوتی ہے) اس پر غالب آتی ہے، اور فی-کنکشن `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` اس پر غالب آتی ہے۔ لہذا ایسی ڈیپلائیمنٹ پر env متغیر سیٹ کرنا جس میں پہلے سے محفوظ شدہ قیمت موجود ہو، کچھ بھی تبدیل نہیں کرتا — اس کے بجائے محفوظ شدہ سیٹنگ کو صاف یا اپڈیٹ کریں۔

قطار میں قیام کی حد `maxWaitMs` سے مقرر ہے؛ نیچے بیان شدہ `maxQueueDepth` اس بات کی حد مقرر کرتا ہے کہ ایک وقت میں کتنے کالرز قطار میں ہو سکتے ہیں۔

**باڈی میں بتائی گئی ریٹرائز: پیسنگ بمقابلہ لاک آؤٹ۔** 429 کی باڈی اپنا انتظار خود بتا سکتی ہے (Gemini `RetryInfo.retryDelay`، "retry after Ns" متن)، جسے `updateFromResponseBody` پڑھتا ہے۔ جو انتظار کنکشن کے `maxWaitMs` میں سما جائے وہ پیسنگ ہے: لیمیٹر اتنے عرصے کے لیے اپنا ریزروائر خالی کر دیتا ہے اور قطار میں موجود کالز اس کے دوبارہ بھرنے پر ڈسپیچ ہوتی ہیں۔ `maxWaitMs` سے لمبا انتظار ایسی چیز نہیں جسے قطار گزار سکے — Gemini ختم شدہ روزانہ کوٹے کا جواب `retryDelay: "86399s"` کے ساتھ دیتا ہے۔ دوبارہ بنائے گئے 429 پر منتقل شدہ `Retry-After` (#16528) پہلے ہی فال بیک انجن سے اس مدت کے لیے ماڈل لاک کروا دیتا ہے، لیکن لیمیٹر کو بھی اس کے لیے روک دینا اس بات کا سبب بنتا کہ کوئی بھی کال جو کلید (key) تک جلدی پہنچ جائے (مثلاً resilience ری سیٹ کے بعد) پورے `maxWaitMs` کے لیے رک جائے۔ جب ایسا انتظار کسی ٹائپ شدہ Google `RetryInfo` تفصیل سے آتا ہے (`google_rpc_retry_info` ماخذ) اور کلید کا لیمیٹر پہلے ہی ماڈل تک محدود (scoped) ہو (دیکھیں `getLimiterKey`)، تو 429 اس کے بجائے اس کنکشن پر ماڈل لاک آؤٹ بن جاتا ہے (`open-sse/services/rateLimitManager/bodyRetryPause.ts` میں `lockModelForLongBodyRetry`، زیادہ سے زیادہ 24h)، اور لیمیٹر غیر-متوقف چھوڑ دیا جاتا ہے۔ اکاؤنٹ انتخاب اس لاک پر `isModelLocked()` کے ذریعے نظرانداز (skip) کرتا ہے، اور کنکشن سے پِن کردہ اہداف کے لیے کومبو پری-ڈسپیچ گیٹ بھی ایسا ہی کرتا ہے۔ antigravity پر، جہاں لیمیٹر فی کوٹہ خاندان ہوتا ہے، لاک عین ماڈل پر ہوتا ہے، بالکل اس کے دیگر کوٹہ لاکس کی طرح۔ کلائنٹ نے جو نام مانگا تھا وہ بھی لاک ہو جاتا ہے جب کوئی alias اسے اس ماڈل پر حل کرے، کیونکہ یہ جانچیں مطلوبہ نام استعمال کرتی ہیں؛ یہ عین مطابق لاک ہوتا ہے (`lockExactModel`)، لہذا ایسا alias جو antigravity کوٹہ خاندان یا codex اسکوپ کو عبور کرے، کبھی اپنے آپ کو لاک نہیں کرتا۔ نثری اشارہ (prose hint)، غیر-ٹائپ شدہ `retryDelay`، یا پورے کنکشن میں مشترک لیمیٹر، توقف (pause) کو برقرار رکھتے ہیں۔ جب وہ لیمیٹر جسے 429 پاتھ نے ابھی دوبارہ بنایا ہے واقعی متوقف ہوتا ہے، تو ایسا کالر جس کا باقی قطار کا وقت توقف کے ختم ہونے سے پہلے ختم ہو جاتا ہے، اسے فوراً قطار-ٹائم آؤٹ کوڈ (`checkLimiterPause`) کے ساتھ لوٹا دیا جاتا ہے بجائے اس کے کہ وہ وقت پورا ہونے کا انتظار کرے؛ ریکارڈ شدہ اختتام لیمیٹر بننے سے پہلے لنگر انداز (anchor) کیا جاتا ہے، جہاں Bottleneck اپنی ریفریش گھڑی شروع کرتا ہے، اور ریزروائر میں بعد کی کوئی تبدیلی اسے بھلا دیتی ہے۔ اس کا احاطہ `tests/unit/rate-limit-long-body-retry-lockout.test.ts` اور `tests/unit/rate-limit-body-retry-pause.test.ts` کرتے ہیں۔

**`maxQueueDepth` — اختیاری (opt-in) داخلے کی حد (نئی)۔** `resilienceSettings.requestQueue.maxQueueDepth` اس بات کی حد مقرر کرتا ہے کہ ایک پرووائیڈر+کنکشن کے لیے ایک وقت میں کتنی درخواستیں قطار میں (ابھی ڈسپیچ نہیں ہوئیں) رہ سکتی ہیں۔ جب قطار میں پہلے ہی `maxQueueDepth` درخواستیں موجود ہوں، تو نئی درخواست کو ٹائپ شدہ `code: "RATE_LIMIT_QUEUE_FULL"` ایرر کے ساتھ فوری طور پر مسترد کر دیا جاتا ہے **اس سے پہلے** کہ وہ کبھی `limiter.schedule()` تک پہنچے — لہذا مسترد ہونا کم لاگت کا ہوتا ہے اور اس درخواست کے لیے کسی بھی بعد کے پرامپٹ-کمپریشن / ترجمے کے کام سے پہلے ہو جاتا ہے۔ ڈیفالٹ `0` = غیر فعال، جو موجودہ غیر-محدود قطار کے رویے کو برقرار رکھتا ہے؛ حد 0–100000۔ `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) یا `resilienceSettings.requestQueue.maxQueueDepth` (ڈیش بورڈ/API patch) کے ذریعے اووررائیڈ کریں۔

داخلے کی جانچ خود ایک خالص فنکشن (pure function) ہے (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) لہذا اسے حقیقی Bottleneck لیمیٹر کے بغیر یونٹ-ٹیسٹ کیا جا سکتا ہے۔

> وہ RFC جس نے #6593 کھولا تھا، اس نے ایک `bypassCompressionOnRateLimit`
> فلیگ بھی تجویز کیا تھا۔ اس ریپو کی `open-sse/services/compression/` پائپ لائن
> آؤٹ باؤنڈ LLM درخواست پر پرامپٹ/کانٹیکسٹ کمپریشن ہے (`chatCore.ts`،
> `resolveCompressionSettings`/`selectCompressionStrategy` بلاک کے گرد)،
> نہ کہ بنائی گئی 429 باڈیز پر HTTP رسپانس کمپریشن — لہٰذا کسی لفظی bypass فلیگ
> کے لیے کوئی مماثل کوڈ پاتھ موجود نہیں ہے۔ یہ پرامپٹ-کمپریشن مرحلہ بھی فی الحال
> درخواست کی پائپ لائن میں `withRateLimit()` سے _پہلے_ چلتا ہے، لہٰذا
> قطار بھر جانے پر ردّ ہونے والے موقع پر اسے نظرانداز کرنے کے لیے دوبارہ ترتیب دینا
> اس ایشو کے دائرے سے الگ اور بڑی تبدیلی ہے؛ اسے یہاں جان بوجھ کر **نہیں**
> لاگو کیا گیا اور اگر CPU کی بچت کا فائدہ دوبارہ ترتیب دینے کے خطرے کے
> برابر ہو تو اسے بعد کے کام (follow-up) کے طور پر چھوڑ دیا گیا ہے۔

### Rate-Limit خودکار فعال سازی سیفٹی نیٹ اور کنکشن پروٹیکشن (`rateLimitProtection`)

**خودکار فعال سازی سیفٹی نیٹ** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`، ڈیفالٹ `true`):
ڈیفالٹ کے مطابق، OmniRoute تمام فعال API-key پرووائیڈر کنکشنز (`getProviderCategory(provider) === "apikey"`) کے لیے rate-limit قطار پروٹیکشن خودکار طور پر فعال کر دیتا ہے۔ اس سے یہ یقینی بنتا ہے کہ rate-sensitive اپ اسٹریم API keys کو بھیجی جانے والی درخواستیں Bottleneck کے ذریعے قطار میں لگائی اور تھروٹل کی جائیں، بجائے اس کے کہ وہ اچانک اپ اسٹریم 429 ایررز میں تبدیل ہو جائیں۔ اس سیفٹی نیٹ کو `RATE_LIMIT_AUTO_ENABLE` انوائرنمنٹ ویری ایبل کے ذریعے اوور رائڈ کیا جا سکتا ہے (`false`/`0`/`off` غیر فعال کرتا ہے، `true`/`1`/`on` جبراً فعال کرتا ہے)، جو محفوظ شدہ ڈیش بورڈ سیٹنگ (**ترتیبات → استحکام** / `PATCH /api/resilience`) پر فوقیت رکھتا ہے۔

**فی-کنکشن `rateLimitProtection` کی سیمینٹکس:**
فی-کنکشن rate-limit پروٹیکشن کو پرووائیڈر کنکشنز پر موجود `rateLimitProtection` بولین فیلڈ کے ذریعے ٹریک کیا جاتا ہے (SQLite میں `rate_limit_protection` کے نام سے محفوظ):

- **واضح فعال (`rateLimitProtection === true`)**: اس کنکشن کے لیے rate-limit پروٹیکشن واضح طور پر فعال ہے، قطع نظر اس کے کہ پرووائیڈر کیٹیگری کیا ہے یا خودکار فعال سازی سیفٹی نیٹ چالو ہے یا نہیں۔
- **واضح غیر فعال (`rateLimitProtection === false`)**: واضح پروٹیکشن کو غیر فعال کرتا ہے، لیکن کسی فعال API-key کنکشن کو گلوبل خودکار فعال سازی سیفٹی نیٹ سے آپٹ-آؤٹ **نہیں** کراتا۔ `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) میں، `false` اور `undefined` مترادف ہیں: صرف `rateLimitProtection === true` کو واضح اوور رائڈ کے طور پر شمار کیا جاتا ہے۔ اگر `rateLimitProtection` کی قیمت `false` ہو (یا سیٹ نہ ہو)، تو ایک فعال API-key کنکشن پھر بھی خودکار فعال سازی کی شرط پر پورا اترتا ہے اور rate-limit سے محفوظ رہتا ہے۔
- **کوئی فی-کنکشن آپٹ-آؤٹ نہیں**: کوئی آپریٹر فی الحال یہ بات بیان نہیں کر سکتا کہ "یہ واحد فعال API-key کنکشن rate-limit قطار پروٹیکشن کے بغیر چلے" جبکہ دیگر کنکشنز کے لیے خودکار فعال سازی فعال رہے۔ API-key کنکشنز کو مکمل طور پر rate-limit قطاروں کے بغیر چلانے کے لیے، سیفٹی نیٹ کو گلوبل طور پر بند کرنا ضروری ہے (`RATE_LIMIT_AUTO_ENABLE=false` یا `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`)۔

**تعاون یافتہ تحریری راستے:**

- **`POST /api/rate-limits`**: کسی کنکشن کے لیے `rateLimitProtection` ٹوگل کرنے کا تعاون یافتہ انتظامی تحریری راستہ (`{ connectionId: string, enabled: boolean }`)۔ اسے `enabled: true` کے ساتھ کال کرنے سے واضح پروٹیکشن فعال ہو جاتی ہے؛ اسے `enabled: false` کے ساتھ کال کرنے سے واضح پروٹیکشن ہٹ جاتی ہے (حالانکہ اگر خودکار فعال سازی چالو ہو تو فعال API-key کنکشنز گلوبل سیفٹی نیٹ کے دائرے میں ہی رہتے ہیں)۔
- **`PUT /api/providers/[id]`**: جان بوجھ کر `rateLimitProtection` کو قبول یا پلٹتا **نہیں** ہے (#11278)۔ `PUT /api/providers/[id]` کے ذریعے پرووائیڈر کنکشن میٹا ڈیٹا اپڈیٹ کرنے سے محفوظ شدہ rate-limit پروٹیکشن اسٹیٹ کبھی تبدیل نہیں ہوگی۔

---

## 6. سلو-سٹریم تھرو پٹ واچ ڈاگ (#9709)

اختیاری `resilienceSettings.streamRecovery.throughputWatchdog` گارڈ ایک اپ اسٹریم کا پتہ لگاتا ہے جو اب بھی ٹکڑوں کو بھیج رہا ہے لیکن کنفیگر شدہ مفید آؤٹ پٹ ریٹ سے نیچے اسسٹنٹ آؤٹ پٹ تیار کر رہا ہے۔ یہ جان بوجھ کر بیکار ٹائم آؤٹ سے الگ ہے: دل کی دھڑکنیں اور میٹا ڈیٹا نہ تو ٹائمر کو ری سیٹ کرتے ہیں اور نہ ہی اسے پیش رفت کے طور پر شمار کرتے ہیں۔ یہ سخت کوشش کی آخری تاریخ (#9153) سے بھی الگ ہے، جو آؤٹ پٹ کوالٹی سے قطع نظر ایک مکمل حفاظت کی حد بنی ہوئی ہے۔

واچ ڈاگ کو اسقاط حمل کرنے سے پہلے ایک وارم اپ پیریڈ کی ضرورت ہوتی ہے جس کے بعد ایک مکمل رولنگ ونڈو ہوتی ہے۔ یہ چیٹ کی تکمیل اور جوابات API آؤٹ پٹ ایونٹس (ایک قدامت پسند UTF-8 بائٹ پراکسی) سے ٹیکسٹ ڈیلٹا شمار کرتا ہے، صرف استعمال اور خالی واقعات کو نظر انداز کرتا ہے، اور جب ٹول کال یا استدلال کے واقعات پرواز میں ہوتے ہیں تو فیصلے کو معطل کرتا ہے۔ یہ ڈیفالٹ طور پر غیر فعال ہے اور اسے `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` کے ساتھ فعال کیا جا سکتا ہے (یہ env ویلیو صرف ڈیفالٹ — a محفوظ شدہ `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean wins کو سیڈ کرتی ہے۔ ونڈو، وارم اپ، کم از کم شرح، اور کم از کم قابل پیمائش آؤٹ پٹ عام لچک کی ترتیبات کی نارملائزیشن پرت سے منسلک ہیں۔

فعال ہونے پر، واچ ڈاگ اسقاط کا اطلاق صرف فعال اپ اسٹریم کوشش پر ہوتا ہے۔ کسی بھی کلائنٹ کے نظر آنے والے بائٹس سے پہلے، موجودہ ایک ہی اکاؤنٹ کی ابتدائی بحالی کا راستہ کوشش کو دوبارہ کھول سکتا ہے۔ کمٹ کے بعد، سلسلہ کو کبھی آنکھ بند کرکے دوبارہ نہیں چلایا جاتا ہے۔ صرف موجودہ محفوظ وسط دھارے کے تسلسل کا معاہدہ لاحقہ سلائی کر سکتا ہے۔ فائنلائزیشن سنگل شاٹ رہتا ہے، لہذا استعمال کا حساب کتاب اور سیمفور ریلیز ڈپلیکیٹ نہیں کیا جاتا ہے۔

---

## 7. اپ اسٹریم اسٹیٹس ری اسٹیٹمنٹ (غلط بیان کردہ کوٹہ کی غلطیاں)

**دائرہ کار:** ایک اپ اسٹریم گیٹ وے جو غلط HTTP اسٹیٹس کے ساتھ عارضی کوٹہ ختم ہونے کی اطلاع دیتا ہے۔

**مقصد:** ایک گمراہ کن حیثیت کی BEFORE درجہ بندی کو درست کریں، تاکہ نیچے دھارے کے صارفین (فال بیک انجن، کومبو ایگریگیشن، کلائنٹ کا سامنا کرنے والا ردعمل) ناکامی کی حقیقی نوعیت کو دوبارہ قابل کوشش دیکھیں۔

کچھ گیٹ ویز TEMPORARY کوٹہ ختم ہونے کا اشارہ دیتے ہیں جس کی دوبارہ کوشش نہیں کی جا سکتی HTTP اسٹیٹس ہے۔ `agentrouter.org` معیاری `429` کی بجائے چینی باڈی (`用户额度不足` / `额度不足`) کے ساتھ `403` (کبھی کبھی `400`) لوٹاتا ہے۔ Claude کوڈ جیسے کلائنٹس `403` کو مستقل مانتے ہیں اور سیشن کو ختم کر دیتے ہیں، اور تصحیح کے بغیر فال بیک انجن اسے کوٹا ایونٹ کے بجائے `AUTH_ERROR` کے طور پر درجہ بندی کر دیتا ہے۔

**نفاذ:**

- رجسٹری + میچر: `open-sse/config/upstreamStatusRestatement.ts` — قواعد کی ایک فی فراہم کنندہ فہرست (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`)، `applyStatusRestatement()` کے ذریعے مماثل۔
- کال سائٹ: `open-sse/handlers/chatCore.ts` میں `providerFailure:` بلاک (لائن 3654 کے ارد گرد)، `parseUpstreamError()` ایک غلطی HTTP اسٹیٹس (`!providerResponse.ok`) کے ساتھ اپ اسٹریم رسپانس کو پارس کرنے کے فوراً بعد، اور کسی بھی درجہ بندی کے چلنے سے پہلے، لہذا ہر نیچے دھارے کا صارف درست حالت دیکھتا ہے۔ `200` SSE سٹریم کے اندر سرایت شدہ خرابیاں ایک علیحدہ، بعد میں سٹریم پارسنگ کے راستے پر چلتی ہیں اور** نہیں** اس ہک سے آج — ایک معلوم حد کا احاطہ کیا گیا ہے، جس کی ابھی تک ایجنٹروٹر کی غلط حیثیت کے لیے ضرورت نہیں ہے (جو کہ ایک غلطی HTTP حیثیت سے ظاہر ہوتی ہے)۔
- دوبارہ کوشش کرنے کی اہلیت: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`) میں ہے، اس لیے دوبارہ کی گئی غلطی ڈیڈ `403` کے طور پر سرفیس کرنے کی بجائے ایک حقیقی دوبارہ کوشش کی ونڈو رکھتی ہے۔
- مصنوعی `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) صرف وہی ہے جو دوبارہ بیان کیا گیا جواب بتاتا ہے** کلائنٹ** ; یہ بذات خود کنکشن کا اندرونی cooldown/lockout دورانیہ — نہیں ہے جسے الگ سے کنٹرول کیا جاتا ہے جو بھی طریقہ کار درحقیقت دوبارہ کی گئی خرابی کو ہینڈل کرتا ہے (کنکشن کولڈاؤن کا بڑھتا ہوا بیک آف، §2، API-key فراہم کنندگان کے لیے بیس `3s` ؛ یا ماڈل لاک آؤٹ، §3، فی ماڈل کوٹہ فراہم کرنے والوں کے لیے جیسے agentrouter)۔ روٹر 60 کی دہائی کی ونڈو کے مقابلے میں جلد ہی اندرونی طور پر دوبارہ کوشش کرنے کا اہل ہو سکتا ہے جس کا وہ کلائنٹ — کے ارادے سے ہیڈ روم کو اشتہار دیتا ہے، کوئی بگ نہیں۔

Permanent errors (agentrouter's `无权访问模型` — no access to this model) are NEVER restated: `excludeMarkers` vetoes the rule even when `textMarkers` hit, so the error keeps its original status and nothing retries it forever. The matching provider classification rule (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) is consulted by `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ the generic apikey-category `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — currently agentrouter-exclusive via the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in `providerErrorRules.ts`). The rule's declared 6h cooldown flows through as `fallbackResult.baseCooldownMs`, but it still feeds the pre-existing per-model-quota lockout path (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, unchanged by #10334 except for the cooldown source): it is clamped down to the operator's `mlSettings.maxCooldownMs` (default `1_800_000ms` / 30min), like every other model lockout, and the _persisted lockout reason_ stays the pre-existing hardcoded `"forbidden"`, not the rule's `"auth_error"` — only the cooldown duration is honored end-to-end, not the reason string. The connection itself stays active; sibling models on the same connection are unaffected.

بحال شدہ کوٹہ کی خرابیاں (`额度不足`) پروڈکشن میں فراہم کنندہ کے اصول تک پہنچ جاتی ہیں (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, اس کے اپنے — کا کوئی اعلان شدہ کولڈاؤن نہیں ہے جس پر پرسٹینس لیئر کا سکیلڈ بیک آف ڈیفالٹ لاگو ہوتا ہے)۔ چونکہ #10334، `scope` `ProviderErrorRuleMatch` پر IS نے آخر سے آخر تک استعمال کیا، لیکن** صرف** `HONORS_RULE_LOCK_SCOPE_PROVIDERS` کی اجازت دینے والی فہرست میں فراہم کنندگان کے لیے (`providerErrorRules.ts` — آج صرف `"agentrouter"`، `honorsRuleLockScope()` کے ذریعے گیٹڈ)۔ ہر دوسرے فراہم کنندہ کے لیے `scope` معلوماتی رہتا ہے، بالکل اسی طرح جیسا کہ #10334 سے پہلے تھا۔ `checkFallbackError` مماثل اصول کے دائرہ کار کو `fallbackResult.ruleScope` کے طور پر ظاہر کرتا ہے۔ `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) وہ مشترکہ گارڈ ہے جو تصدیق کرتا ہے کہ `ruleScope` ایک کنکشن کے وسیع، خود کو بحال کرنے والے سگنل کے طور پر احترام کے لیے حقیقی طور پر محفوظ ہے (اسکوپ `"connection"`، وجہ `quota_exhausted`، never `permanent`، never `creditsExhausted` — ایک مستقل اکاؤنٹ اسٹیٹ کے ساتھ مستقبل کے اصول کے جوڑے کے دائرہ کار `"connection"` کے خلاف دفاع)۔ دو صارفین اسے کہتے ہیں:

- **استقامت** (`markAccountUnavailable()`، `src/sse/services/auth.ts`): پاس تھرو فراہم کرنے والے میں پڑنے کے بجائے** فی ماڈل** لاک آؤٹ برانچ (agentrouter `passthroughModels: true` → `hasPerModelQuota()` `true` واپس کرتا ہے)، یہ لاگو ہوتا ہے a** عارضی کنکشن کولڈاؤن** — `testStatus: "unavailable"` + `rateLimitedUntil`، کبھی بھی ٹرمینل اسٹیٹس (`credits_exhausted`/`banned`/`expired`) — نہیں ہوتا ہے لہذا دستی اسناد کو دوبارہ ترتیب دینے کی ضرورت کے بجائے کولڈاؤن ختم ہونے کے بعد کنکشن خود بحال ہوجاتا ہے۔ `disableCooling: true` (#2997): اس سے آپٹ آؤٹ فی ماڈل لاک آؤٹ کو بھی چھوڑ دیتا ہے، لہذا کنکشن روٹیبل رہتا ہے (نیچے "فی کنکشن کولنگ آپٹ آؤٹ" دیکھیں)۔
- **ایک ہی درخواست کومبو روٹنگ** (`applyComboTargetExhaustion()`، `open-sse/services/combo/targetExhaustion.ts`): وہی گارڈ ان میموری `exhaustedConnections` سیٹ، keyed `${provider}:${connectionId}` میں کنکشن کو نشان زد کرتا ہے۔ یہ صرف ایک بقیہ SAME-REQUEST ٹارگٹ کو چھوڑ دیتا ہے جو _itself پہلے سے ہی اس عین مطابق `connectionId`_ کو اپنے ٹارگٹ آبجیکٹ پر رکھتا ہے (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` تلاش کرنے سے پہلے) — ایک سادہ ماڈل لسٹ کامبو ہے، جہاں بہن بھائیوں کے اہداف کو کوئی پن نہیں کیا جاتا ہے اور صرف ان کے اپنے `connectionId` سے ایک جواب حل ہوتا ہے۔ `X-OmniRoute-Selected-Connection-Id` ہیڈر، اس کلیدی میچ کو کبھی نہیں مارتا ہے۔ اس عام معاملے کے لیے، صرف ختم ہونے والے اکاؤنٹ کو دوبارہ استعمال کرنے والی باقی ٹانگ کے خلاف اصل تحفظ NOT ہے یہ سیٹ — یہ اوپر کی استقامت کی پرت ہے (کنکشن کا `rateLimitedUntil` اب مستقبل میں ہے) اسی گارڈ کے ساتھ مل کر `transientRateLimitedProviders` ناکامی کے لیے دباتا ہے (دیکھیں "دو مرحلے کا ڈیزائن" اور اس `targetExhaustion.ts` برانچ میں `isAgentrouterConnectionQuotaScope` کوڈ کے ساتھ Sq کوڈ کو چھوڑ دیا گیا ہے۔ غیر نشان زدہ، `combo.ts` کی `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) فراہم کنندہ کی بقیہ ٹانگوں کے لیے NOT کِک اِن کرتا ہے، اس لیے اسناد کے انتخاب کے `rateLimitedUntil` فلٹر (`src/sse/services/auth.ts:1238`) کو عام طور پر اعزاز دیا جاتا ہے اور باقی ٹانگ یا تو کوئی مختلف، پھر بھی اہل کنکشن کے ساتھ دستیاب نہیں ہے یا پھر بھی دستیاب کنکشن نہیں رکھتی۔ کنکشن پر واپس جانے پر مجبور نہ کریں — یہ شاخ ابھی ٹھنڈی ہوئی ہے۔

### دو مرحلے کا ڈیزائن: حیثیت کی بحالی، پھر درجہ بندی

اسٹیٹس ری سٹیٹمنٹ (`upstreamStatusRestatement.ts`) اور فراہم کنندہ کی درجہ بندی کے قواعد (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) الگ الگ رجسٹریاں ہیں جو فراہم کنندہ id اور ٹیکسٹ مارکر دونوں پر کلیدی ہیں، لیکن وہ مختلف جگہوں پر چلتی ہیں اور مختلف مقاصد کو پورا کرتی ہیں: ری سٹیٹمنٹ `chatCore.ts` اوائل میں HTTP سٹیٹس کو دوبارہ لکھتا ہے۔ درجہ بندی کے قوانین فال بیک `reason` چنتے ہیں اور `scope` (`model` / `provider` / `connection`) کو `checkFallbackError()` (`open-sse/services/accountFallback.ts`) کے اندر بند کر دیتے ہیں۔

درجہ بندی کے قواعد میں صرف مکمل خرابی نظر آتی ہے۔** متن** ( `额度不足` جیسے باڈی مارکر سے ملنے کی ضرورت ہے) `providerErrorRules.ts` — میں `FULL_TEXT_RULE_PROVIDERS` اجازت فہرست میں درج فراہم کنندگان کے لیے فی الحال صرف `"agentrouter"`۔ ہر دوسرے کے لیے** بلٹ میں کیٹلاگ** فراہم کنندہ، `checkFallbackError` ہینڈز `getProviderErrorRuleMatch` صرف ساختی غلطی (`{code, type}`)، جو header/status/code-based قواعد کے لیے کافی ہے لیکن باڈی ٹیکسٹ مارکر کے لیے اندھا ہے۔ مددگار `resolveRuleMatchBody()` اس انتخاب کو انجام دیتا ہے: اجازت یافتہ فراہم کنندگان کے لیے مکمل غلطی کا متن، دوسری صورت میں ساختی غلطی۔ شامل کرنا a** بلٹ میں** فراہم کنندہ کو `FULL_TEXT_RULE_PROVIDERS` ایک واضح طور پر فی فراہم کنندہ آپٹ ان — ہے یہ موجود ہے تاکہ فہرست میں نہ ہونے والے ہر فراہم کنندہ کے لیے طے شدہ راستہ بائٹ فار بائٹ میں کوئی تبدیلی نہ ہو۔

ایک اصول کا `scope` (`model` / `provider` / `connection`) `FULL_TEXT_RULE_PROVIDERS` سے ایک الگ آپٹ ان ہے: `checkFallbackError` اسے صرف `fallbackResult.ruleScope` کے طور پر ظاہر کرتا ہے، اور نیچے دھارے والے صارفین صرف معلوماتی لیبل کے علاوہ کسی اور چیز کے طور پر اس کا احترام کرتے ہیں، اسی فائل میں `HONORS_RULE_LOCK_SCOPE_PROVIDERS` کی اجازت دینے والے فراہم کنندگان کے لیے ( `honorsRuleLockScope()` — کے ذریعے آج ہی `"agentrouter"`)۔ اوپر "دوبارہ کوٹہ کی خرابیاں" دیکھیں کہ `scope: "connection"` میچ اصل میں کیا کرتا ہے جب ایک فراہم کنندہ اس اجازت کی فہرست میں شامل ہوتا ہے۔

**#11104 — آپریٹر کے اعلان کردہ قواعد دونوں اجازت ناموں کو نظرانداز کرتے ہیں۔** ایک آپریٹر اس فائل میں ترمیم کیے بغیر `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) کے ذریعے رن ٹائم پر فی فراہم کنندہ کے اصول کا اعلان کر سکتا ہے۔ `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — کی اجازت دینے والی فہرستوں کے پیچھے آپریٹر کے اصول کا تعین کرنا** پہلے سے طے شدہ** بلٹ ان کیٹلاگ رولز — کا رویہ ہر فراہم کنندہ کے لیے سیٹنگ میکانزم کو غیر فعال کر دے گا سوائے اس کے کہ پہلے سے وہاں درج ہیں، کیونکہ اصول کا اعلان پہلے سے ہی آپریٹر کا واضح آپٹ ان ہے۔ `resolveRuleMatchBody()` اور `honorsRuleLockScope()` دونوں پہلے `hasOperatorRuleForProvider()` چیک کریں: آپریٹر کے اصول کے ساتھ فراہم کنندہ کو خام غلطی کا متن ملتا ہے اور اس کا اعلان کردہ `scope` کا اعزاز ہوتا ہے، قطع نظر اس کے کہ یہ اجازت کی فہرست میں بھی ظاہر ہوتا ہے۔

**آپریٹر کے اعلان کردہ قواعد** (`OperatorProviderErrorRule`): ہر اصول میں ایک اختیاری `status` اور ایک اختیاری `match` ہوتا ہے (غلطی کے متن کا ایک سادہ، کیس غیر حساس ذیلی اسٹرنگ، کبھی بھی RegExp نہیں، لہذا یہ ReDoS کا سبب نہیں بن سکتا)، اور ان دونوں میں سے کم از کم ایک سیٹ کرنا ضروری ہے۔ جب دونوں سیٹ ہوتے ہیں تو وہ AND-ed ہوتے ہیں۔ ایک چھوڑا ہوا فیلڈ کسی بھی چیز سے میل کھاتا ہے، لہذا `{match: "insufficient_quota"}` کسی بھی اسٹیٹس سے میل کھاتا ہے جو اس کوڈ کو رکھتا ہے۔ پہلا مماثل اصول جیت جاتا ہے۔ `cooldownMs` 30 دن تک قبول کرتا ہے۔ مجموعی طور پر زیادہ سے زیادہ 50 قواعد۔

**تمام ڈیفالٹس پکڑیں۔** (`settings.providerErrorDefaults`، آپٹ ان، `setOperatorProviderErrorDefaults` کے ذریعے سیٹ): `{[provider]: {cooldownMs, scope?, reason?}}` `cooldownMs` کے ساتھ 1 منٹ سے 30 دن تک۔ ڈیفالٹ صرف اس وقت لاگو ہوتا ہے جب آپریٹر کا کوئی اصول اور کوئی بلٹ ان کیٹلاگ اصول مماثل نہ ہو، اور صرف 402، 403، 408، 429 اور 5xx کی غلطیوں پر۔ درخواست کی شکل کی غلطیاں (400، 404، 409، 413، 422) اور ننگے 401s اپنی ہینڈلنگ کو برقرار رکھتے ہیں۔ بغیر کسی واضح `reason`، وجہ کیفیت سے آتی ہے، اسی طرح `classifyError` کرتا ہے۔ ڈیفالٹ کا اعلان کرنا `hasOperatorRuleForProvider()` کے لیے آپریٹر اصول کے طور پر شمار ہوتا ہے، اس لیے اس کا `scope` (پہلے سے طے شدہ `"connection"`) کا اعزاز ہے۔ ڈیفالٹ کا موثر کولڈاؤن اس کے `cooldownMs` کی طویل مدت ہے اور فراہم کنندہ کا اپنا دوبارہ کوشش کا اشارہ (`Retry-After`, `x-ratelimit-reset` یا باڈی میں دوبارہ ترتیب دینے کا اشارہ، یہی اشارہ انجن کو اعزاز دیتا ہے جب کنکشن-کولڈاؤن سیٹنگ "Use upstream retry hints" آن ہوتی ہے)، لہذا ایک ڈیفالٹ ایک مختصر اپ اسٹریم ری سیٹ اشارے کو بڑھا سکتا ہے لیکن کبھی بھی حقیقی کٹ کے اشارے پر نہیں ہوتا۔ ایک واضح آپریٹر اصول اپنے عین مطابق `cooldownMs` رکھتا ہے۔ `markAccountUnavailable` میں نہ تو کوئی اصول اور نہ ہی کوئی ڈیفالٹ کنکشن کولڈاؤن گارڈز کو نظرانداز کرتا ہے: ایک فعال، طویل کول ڈاؤن کو کبھی چھوٹا نہیں کیا جاتا اور ٹرمینل اسٹیٹس کو کبھی بھی اوور رائٹ نہیں کیا جاتا۔ بلٹ ان ٹیکسٹ ڈٹیکٹر جو پہلے `checkFallbackError` میں چلتے ہیں (کریڈٹ ختم، روزانہ کوٹہ، اکاؤنٹ غیر فعال) اب بھی ان کے اپنے فقروں کو ترجیح دیتے ہیں۔

**HTTP 400 کے لیے معلوم فرق — `providerRuleRegistry` کبھی مشورہ نہیں کیا جاتا ہے۔** `checkFallbackError` کی `BAD_REQUEST` برانچ اسٹیٹس 400 کو مکمل طور پر اپنے پیٹرن اری ( `accountFallback.ts` میں `MODEL_ACCESS_DENIED_PATTERNS`، `CONTEXT_OVERFLOW_PATTERNS`، وغیرہ) کے ذریعے درجہ بندی کرتی ہے اور اس کے اوپر کی `configuredRule`/`getProviderErrorRuleMatch` برانچ تک پہنچنے سے پہلے واپس آتی ہے۔ `status: 400` کے ساتھ بلٹ ان کیٹلاگ قاعدہ (یا آپریٹر کا اصول) مصنوعی طور پر درست ہے لیکن کبھی فائر نہیں ہوگا۔ کوئی موجودہ اصول آج 400 کو ہدف نہیں بناتا، لہذا پیداوار میں کوئی بھی چیز — متاثر نہیں کرتی ہے لیکن مستقبل کے 400 قاعدے کو اس برانچ کو پہلے چھونے کی ضرورت ہے، جو کہ ایک قاعدہ شامل کرنے سے بڑی تبدیلی ہے (یہ ہر فراہم کنندہ کے لیے 400 کی دوبارہ درجہ بندی کرتا ہے جو پہلے سے ہی پیٹرن-ارے رویے پر انحصار کر رہا ہے) اور واحد فراہم کنندہ کے اصول کے اضافے کی گنجائش سے باہر ہے۔

### ایک نیا کوٹہ غلط بیان کرنے والا گیٹ وے شامل کرنا

1. `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`) میں ایک اصول کی صف کو رجسٹر کریں۔ `textMarkers` فراہم کنندہ کے لیے مخصوص رکھیں؛ کبھی بھی عام انگریزی جملے دوبارہ استعمال نہ کریں جو `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) سے ٹکراتے ہیں۔
2. اختیاری طور پر `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) میں درجہ بندی کے قواعد کو رجسٹر کریں تاکہ صحیح لاک اسکوپ کو منتخب کیا جا سکے (`connection` اکاؤنٹ کے وسیع کوٹہ کے لیے، فی ماڈل کی غلطیوں کے لیے `model` )۔ یہ قدم صرف ان فراہم — کے لیے پروڈکشن میں لاگو ہوتا ہے جن کے قواعد کو مکمل ایرر ٹیکسٹ (باڈی مارکر) کی ضرورت ہوتی ہے: اسی فائل میں `FULL_TEXT_RULE_PROVIDERS` میں فراہم کنندہ کی id شامل کریں بصورت دیگر `checkFallbackError` کبھی بھی سٹرکچرڈ `{code, type}` غلطی کو تسلیم کرتا ہے اور باڈی ٹیکسٹ کا اصول کبھی بھی لائیو ٹریفک سے مماثل نہیں ہوگا۔ وہ اصول جو خالصتاً `status`/`headers` پر ملتے ہیں (جیسے Opencode's یا Minimax's) اس آپٹ ان کی ضرورت نہیں ہے۔ الگ سے، اگر قاعدہ `scope: "connection"` اعلان کرتا ہے اور ارادہ ایک حقیقی کنکشن وائیڈ کولڈاؤن پلس ایک ہی درخواست کامبو اسکپ ہے (صرف ایک معلوماتی لیبل نہیں)، اسی فائل — میں فراہم کنندہ id کو `HONORS_RULE_LOCK_SCOPE_PROVIDERS` میں شامل کریں یہ وہی ہے جو `markAccountUnavailable()` (اور `src/sse/services/auth.ts`) میں `isAgentrouterConnectionQuotaScope()` -style کھپت `applyComboTargetExhaustion()` گیٹ کرتا `open-sse/services/combo/targetExhaustion.ts`؛ اس کے بغیر، `scope` اب بھی `fallbackResult.ruleScope` کے ذریعے بہتا ہے لیکن اس پر کچھ بھی عمل نہیں کرتا ہے۔
3. `tests/unit/upstream-status-restatement.test.ts` اور `tests/unit/agentrouter-error-rules.test.ts` کی عکس بندی کرنے والے یونٹ ٹیسٹ شامل کریں (بشمول غیر مستقل / غیر کریڈٹ ختم شدہ گارڈز، اور اگر فراہم کنندہ کو اجازت دینے — — ضرورت ہو تو `resolveRuleMatchBody()` صرف اس فراہم کنندہ کے لیے مکمل متن واپس کرتا ہے)۔

`chatCore.ts`، `classifyError`، یا کومبو میں کسی تبدیلی کی ضرورت نہیں ہے۔

#### Egress-bucketed تالا (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (اوپن کوڈ فیملی) میں فراہم کنندگان کے ساتھ IP-bucketed upstream کے طور پر سلوک کیا جاتا ہے (اوپن کوڈ فری ٹائر IP-bucketed ہے، اکاؤنٹ-bucketed نہیں — دیکھیں #9611): a status-429 درجہ بند `quota_exhausted`** یا** `rate_limit_exceeded` ہر اجازت یافتہ فیملی کنکشن کو ٹھنڈا کرتا ہے جس کا آخری معلوم ایگریس IP ناکام کنکشن سے میل کھاتا ہے، اس سے پہلے کہ روٹیشن انہیں — سے گریز کرنے کی کوشش کر سکے N-1 گارنٹیڈ-فیلڈ اپ اسٹریم کالز (ایک ہی شکل #10460/#10525 جیسی ہے)۔ `rate_limit_exceeded` جان بوجھ کر شامل کیا گیا ہے: `markAccountUnavailable` راستے پر اوپن کوڈ کے مخصوص اصول کبھی بھی میل نہیں کھاتے ہیں (کوئی headers/body `checkFallbackError` کو نہیں دیا گیا، اوپن کوڈ `FULL_TEXT_RULE_PROVIDERS` میں نہیں ہے)، لہذا ایک 429 جس کے باڈی میں سبسکرپشن کوٹہ کا متن ہوتا ہے ("ماہانہ استعمال کی حد تک پہنچ گئی") `quota_exhausted` کی درجہ بندی کیا جاتا ہے (`buildSubscriptionQuotaFallback`; `accountFallback.ts`) اس سے پہلے کہ `status_429` قاعدہ — تک پہنچ جائے جب کہ کوٹہ سے پاک 429 (سادہ شرح محدود) `status_429` اصول کے ذریعے `rate_limit_exceeded` کے طور پر درجہ بندی کرتا ہے اور پھر بھی IP فیملی کو ٹھنڈا کرتا ہے۔ اجازت یافتہ فراہم کنندہ کے لیے IP-بکٹڈ ریٹ کی حد وہی سگنل ہے جو ختم شدہ کوٹہ ہے۔ ایمانداری کی حدود:

- **بہترین کوشش** : لاک `proxy_logs` سے کنکشن کے آخری معلوم `egress_ip` حل کرتا ہے (24h ونڈو، ہم وقت ساز، کوئی کیشے نہیں)۔ کولڈ کیش (ایگریس IP کبھی پروب نہیں کیا) یا کوئی قطار نہیں → ناکام کنکشن اب بھی برانچ کے ذریعہ ٹھنڈا ہے (آج کی طرح ریکارڈ کیا گیا ہے)، صرف کوئی بہن بھائی بند نہیں ہے۔
- **کبھی ٹرمینل نہیں۔** : کولڈاؤن ایک تجدید کوٹہ ونڈو ہے (`testStatus: "unavailable"`)؛ ایک مستقل حالت کبھی بھی IP-سطح کے سگنل سے حاصل نہیں ہوتی۔ `disableCooling` کنکشن برانچ کو مکمل طور پر چھوڑ دیتے ہیں۔
- **اجازت یافتہ فیملی کے لیے گرانولیریٹی کی تبدیلیوں کو لاک کریں۔** : یہ ایک دائرہ کار کی تبدیلی ہے، نہ صرف ایک بہن بھائی کی اصلاح۔ اوپن کوڈ ایک `passthroughModels` فراہم کنندہ ہے، لہذا اس برانچ سے پہلے 429 نے فی ماڈل لاک آؤٹ تیار کیا تھا۔ یہ اب ایک کنکشن کولڈاؤن — تیار کرتا ہے جس میں ایک آپریٹر کے لیے بھی شامل ہے جس میں کوئی بہن بھائی نہیں ہے۔ یہ وہ گرینولریٹی ہے جو اوپن کوڈ رول ٹیبل پہلے ہی درست قرار دے چکی ہے (`scope: "connection"`, `providerErrorRules.ts`)، اب تک کبھی اعزاز نہیں دیا گیا کیونکہ اوپن کوڈ `HONORS_RULE_LOCK_SCOPE_PROVIDERS` میں نہیں ہے۔ برانچ ناکام کنکشن کے کولڈاؤن + `backoffLevel` خود ہی لکھتی ہے، کنکشن کے دائرہ کار والے ایجنٹروٹر برانچ کی عکس بندی کرتی ہے، اور — فی ماڈل بلاک واپس کرتی ہے اور نیچے دیے گئے عام راستے تک کبھی نہیں پہنچتا ہے۔
- **کومبو شامل ہے۔** : agentrouter برانچ کی طرح، اسکوپ جان بوجھ کر `persistUnavailableState`/`isCombo` ڈاؤن گریڈ کو نظر انداز کرتا ہے ایک کومبو کالر 429 پر لاگو ہوتا ہے۔ فی ماڈل لاک آؤٹ اس اسکوپ کی کمزور شکل نہیں ہے، یہ غلط یونٹ ہے: اس میں ختم ہونے والے IP کے بارے میں کچھ نہیں کہا گیا، اس لیے کامبو روٹیشن کی برننگ کال کی گارنٹی برقرار رہے گی۔
- **بہن بھائی کی حفاظت** : ایک بہن بھائی پہلے سے ہی ٹرمینل (banned/credits_exhausted) یا پہلے سے ہی طویل کولڈاؤن میں کبھی بھی اوور رائٹ نہیں ہوتا ہے۔
- **خصوصی اجازت کی فہرست** : `EGRESS_BUCKETED_LOCK_PROVIDERS` کو وسیع کرنا مالک کا واضح فیصلہ ہے۔ کوئی عام وائرنگ نہیں ( پیٹرن #10334/#10419)۔ بہن بھائی کا استفسار SQL لٹریل کے طور پر دہرانے کے بجائے اسی اجازت کی فہرست کو باندھتا ہے، لہذا اسے چوڑا کرنا ایک لائن کی تبدیلی رہتا ہے۔
- **Egress IP گردش، دونوں سمتوں** : تلاش ونڈو (24h) egress-IP کیشے TTL (5 منٹ) سے کہیں زیادہ وسیع ہے، اس لیے "آخری معلوم IP" تاریخ ہے، موجودہ حالت نہیں۔ اگر کنکشن کی پراکسی ونڈو کے اندر گھمائی جاتی ہے تو لاک ہو سکتا ہے۔** مس** ایک حقیقی طور پر مشترکہ IP (ریکارڈ شدہ IP نیا، غیر ختم شدہ ہے) — اور ہم آہنگی سے یہ ہو سکتا ہے** ایک بہن بھائی کو ٹھنڈا کریں جو اس کے بعد سے گھوم گیا ہے۔** ختم IP سے . دوسرے کیس کی قیمت ہے کہ بہن بھائی ایک کولڈاؤن ونڈو؛ دونوں کو تاریخ پر مبنی تلاش کی بہترین کوشش کی حدوں کو قبول کیا جاتا ہے۔
- **لاگت** : `proxy_logs` کے دو باؤنڈڈ اسکین ( `idx_pl_timestamp` کے ذریعے کھڑکی سے فلٹر کیا گیا)، صرف 429 فریکوئنسی پر۔ کوئی نیا انڈیکس نہیں (ہجرت 134 YAGNI) معتدل سائز کی حقیقی ٹریفک DB کاپی پر ماپا جاتا ہے۔ ایک اعلی تھرو پٹ مثال ایک ہی ونڈو میں متناسب طور پر زیادہ قطاریں رکھتی ہے۔

---

## دیگر لچکدار خصوصیات

- **22 روٹنگ کی حکمت عملی** (ترجیح، ویٹڈ، راؤنڈ رابن، سیاق و سباق سے متعلق ریلے، فل فرسٹ، p2c، بے ترتیب، کم سے کم استعمال شدہ، لاگت کے لیے موزوں، دوبارہ ترتیب دینے سے آگاہ، دوبارہ ترتیب دینے والی ونڈو، ایکسپائری فرسٹ، ہیڈ روم، کوٹہ-ویٹڈ، سخت-رینڈم، آٹو، lkgp، سیاق و سباق سے متعلق-آپٹمائزڈ، پائپ لائن، پائپ لائن، کیپٹمائزڈ) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) دیکھیں۔
- **واقف روٹنگ کو دوبارہ ترتیب دیں۔** (v3.8.0) — کوٹا ری سیٹ ٹائم کے لحاظ سے کنکشن کو ترجیح دیتا ہے۔
- **پس منظر موڈ کا انحطاط** — ایک Responses API درخواست جو چیٹ کی تکمیل سے گزرتی ہے `background: true` کھو دیتی ہے اور لاگ میں ایک انتباہ کے ساتھ مطابقت پذیری سے مکمل ہوتی ہے۔ وہ فراہم کنندگان جو براہ راست Responses API استعمال کرتے ہیں ابھی تک اس کی حمایت نہیں کرتے ہیں: دیکھیں [ٹربل شوٹنگ](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored) ۔
- **متحرک ٹول کی حد کا پتہ لگانا** جب ٹول کی گنتی کی حد لگ جاتی ہے تو — فراہم کنندگان کی پشت پناہی کرتا ہے۔
- **ایمرجنسی فال بیک** — `OMNIROUTE_EMERGENCY_FALLBACK` کے زیر کنٹرول آپریٹرز اسے دوبارہ شروع کیے بغیر فیچر فلیگز صفحہ سے اوور رائڈ کر سکتے ہیں۔ کومبو اہداف اور خودکار پروبس (ڈیش بورڈ اکاؤنٹ ٹیسٹ، کومبو لائیو ٹیسٹ، اسیسمنٹس) اسے کبھی نہیں لیتے، اس لیے ایک ٹیسٹ ٹیسٹ شدہ اکاؤنٹ کی اپنی غلطی کی اطلاع دیتا ہے۔

---

## جب OmniRoute خود ناقابل رسائی ہے۔

فراہم کنندہ سرکٹ بریکر، کنکشن کولڈاؤن، اور ماڈل لاک آؤٹ سبھی گیٹ وے کے اندر چلتے ہیں۔ اگر کلائنٹ گیٹ وے تک نہیں پہنچ سکتا تو اس میں کنکشن کی خرابی ہو جاتی ہے۔ OmniRoute اس ناکامی کو روک نہیں سکتا۔ کلائنٹ فیصلہ کرتا ہے کہ آیا دوبارہ کوشش کرنی ہے اور کیا پیغام دکھانا ہے۔

OmniRoute تیزی سے ناکام ہوجاتا ہے اور کوئی خودکار کلائنٹ سائڈ فال بیک نہیں بھیجتا ہے۔ گیٹ وے بند ہونے کے دوران براہ راست فراہم کنندہ کو درخواستیں بھیجنے سے بجٹ، کلیدی پالیسیاں، گارڈریلز اور درخواست لاگز کو چھوڑ دیا جائے گا، اور صارف کے اپنے فراہم کنندہ کے اکاؤنٹ کو بغیر اطلاع کے بل بھیج دیا جائے گا۔ OmniRoute کے بغیر کلائنٹ کو استعمال کرنے کے لیے، اسے واضح طور پر تبدیل کریں:

- `omniroute config disconnect claude` (یا `codex`) کلائنٹ کو واپس اس کے اپنے فراہم کنندہ کی طرف اشارہ کرتا ہے۔ یہ گیٹ وے بند کے ساتھ کام کرتا ہے: یہ صرف کلائنٹ کی کنفیگریشن فائل میں ترمیم کرتا ہے اور `<DATA_DIR>/backups/<tool>/` میں بیک اپ کو دوبارہ استعمال کرتا ہے۔
- `omniroute config reconnect claude` (یا `codex`) کلائنٹ کو واپس OmniRoute کی طرف اشارہ کرتا ہے اس سیٹنگز کے ساتھ جو اسے کنیکٹ کیا گیا تھا۔

- `GET /api/health` بغیر تصدیق کے زندہ رہنے کی جانچ کرتا ہے۔
- `GET /api/health/ping` تیاری کی جانچ کرتا ہے، بشمول ڈیٹا بیس جواب دیتا ہے یا نہیں۔
- `GET /api/monitoring/health` تصدیق شدہ کال کرنے والوں کو صحت کا گہرا جائزہ فراہم کرتا ہے۔
- `omniroute launch <tool>` کلائنٹ کو شروع کرنے سے پہلے `/api/monitoring/health` تحقیقات کرتا ہے۔ یہ خود بخود مقامی گیٹ وے شروع کر سکتا ہے۔ `--no-start` کے ساتھ، ایک ناقابل رسائی گیٹ وے کے نتیجے میں `GatewayUnreachable` اور ایگزٹ کوڈ `69` ہے۔

کسی کلائنٹ کو OmniRoute سے منقطع کرنے کے لیے، [Revert کلائنٹ کنفیگریشن پر](../guides/UNINSTALL.md#revert-client-configuration) عمل کریں۔

---

## ڈیبگنگ

- ویٹڈ کومبو `503 all_targets_cooling_down` کا جواب دیتا ہے (`Retry-After` سیٹ ہوتا ہے، `diagnostics.excluded` ہر ٹارگٹ کو `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` کے ساتھ فہرست میں دکھاتا ہے) → پول کنفیگر اور منسلک ہے، ہر ٹارگٹ صرف کسی لچک ٹائمر کی وجہ سے خارج ہے؛ `[COMBO] Weighted selection: every target excluded before dispatch — …` انتباہ وجوہات اور باقی سیکنڈز بتاتا ہے۔ اسی کومبو سے `404 no_executable_targets` کا مطلب ہے کہ کوئی لچک ٹائمر شامل نہیں تھا (چلانے کے لیے کچھ نہیں، یا ہر اکاؤنٹ دستیابی پروب میں ناکام ہو گیا)۔ یہ `targetResolution.ts` میں جمع کی گئی خارج شدگیوں سے `open-sse/services/combo/pinRecovery.ts` میں بنایا گیا ہے۔
- کسی پرووائیڈر کی تمام کیز نظر انداز ہو رہی ہیں → سرکٹ بریکر اسٹیٹ اور ہر کنکشن کا `rateLimitedUntil`/`testStatus` دونوں چیک کریں۔
- ری سیٹ ونڈو کے بعد پرووائیڈر مستقل طور پر خارج → کوڈ `getStatus()`/`canExecute()` کے بجائے خام `state` پڑھ رہا ہے۔
- ایک کی ناکام ہو، باقی کو چلنا چاہیے → سرکٹ بریکر کے بجائے کنکشن کول ڈاؤن کو ترجیح دیں۔
- صرف ایک ماڈل ناکام ہو → کنکشن کول ڈاؤن کے بجائے ماڈل لاک آؤٹ کو ترجیح دیں۔
- اسٹیٹ کو خود بحال ہو جانا چاہیے مگر نہیں ہوتی → مستقبل کا ٹائم اسٹیمپ اور وہ ریڈ پاتھ چیک کریں جو میعاد ختم شدہ اسٹیٹ کو تازہ کرتی ہو۔ مستقل اسٹیٹسز کے لیے دستی تبدیلی درکار ہوتی ہے۔

---

## تصدیق شدہ ماڈل کی عدم دستیابی

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` بطور ڈیفالٹ آف ہے اور اسے دوبارہ شروع کیے بغیر فعال کیا جا سکتا ہے۔ یہ مستقل، سنگل کلید OpenAI کنکشنز اور قابل تصدیق اپ اسٹریم چیٹ تکمیل یا جوابی اختتامی نقطہ کے ساتھ مطابقت پذیر کنکشنز پر لاگو ہوتا ہے۔ ایک واضح HTTP 404 کو اپ اسٹریم پر بھیجے گئے عین مطابق ماڈل کی شناخت کرنی چاہیے۔ 24 گھنٹوں کے اندر دو آزاد درخواستیں اس کنکشن، نظرثانی، اختتامی نقطہ اور ماڈل کی غیر موجودگی کی تصدیق کرتی ہیں۔ تصدیق دوسرے مشاہدے کے 30 دن بعد ختم ہو جاتی ہے۔ اسی دائرہ کار کے لیے قبول کیا گیا ایک کامیاب جواب اسے صاف کرتا ہے، اور سند یا اختتامی تبدیلیاں اپ ڈیٹ کردہ کنکشن کو ایک تازہ نظرثانی فراہم کرتی ہیں۔ تحقیقات اب بھی ماڈل کی جانچ کر سکتی ہیں، اور ان کی ناکامیاں تصدیق میں حصہ نہیں ڈالتی ہیں۔

روٹنگ تصدیق شدہ اہداف کو چھوڑ دیتی ہے اور پھر بھی دوسرا کنکشن یا کومبو ہدف منتخب کر سکتی ہے۔ اگر تصدیق شدہ غیر موجودگی کی وجہ سے کوئی ہدف اہل نہیں رہتا ہے تو براہ راست چیٹ `404 model_not_found` واپس کرتا ہے۔ ایکسپائری کبھی بھی کلائنٹ کا سامنا کرنے والے `Retry-After` فراہم نہیں کرتی ہے۔ کیٹلاگ کی مرئیت اور عام کولڈاؤنز کا الگ الگ انتظام کیا جاتا ہے۔

<a id="runtime-state--agent-quick-reference"></a>

## رن ٹائم اسٹیٹ — ایجنٹ فوری حوالہ

> `AGENTS.md` → "Resilience Runtime State" (PR #12743) سے لفظی طور پر منتقل کیا گیا تاکہ ایجنٹ گائیڈ 40k سیاق و سباق کے بجٹ کے تحت رہے۔ یہ اوپر والے حصوں کا گاڑھا، ایجنٹ کا سامنا کرنے والا منظر ہے۔ نمبر والے حصے مکمل حوالہ رہتے ہیں۔

OmniRoute میں تین متعلقہ لیکن الگ عارضی ناکامی کے طریقہ کار ہیں۔ روٹنگ کے رویے کو ڈیبگ کرتے وقت ان کے دائرہ کار کو الگ رکھیں۔ ایک نظر میں نقشے کے لیے [3-پرت لچک دار خاکہ](../diagrams/exported/resilience-3layers.svg) (ماخذ: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) دیکھیں۔

### فراہم کنندہ سرکٹ بریکر

**دائرہ کار** : پورا فراہم کنندہ، جیسے `glm`، `openai`، `anthropic`۔

**مقصد** : کسی ایسے فراہم کنندہ کو ٹریفک بھیجنا بند کریں جو upstream/service سطح پر بار بار ناکام ہو رہا ہے، لہذا ایک غیر صحت مند فراہم کنندہ ہر درخواست کو سست نہیں کرتا ہے۔

**عمل درآمد** :

- بنیادی کلاس: `src/shared/utils/circuitBreaker.ts`
- چیٹ gate/execution وائرنگ: `src/sse/handlers/chatHelpers.ts`، `src/sse/handlers/chat.ts`
- رن ٹائم اسٹیٹس API: `src/app/api/monitoring/health/route.ts`
- مشترکہ ریپرز: `open-sse/services/accountFallback.ts`
- مستقل اسٹیٹ ٹیبل: `domain_circuit_breakers`

**ریاستیں** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: عام ٹریفک کی اجازت ہے۔
- `DEGRADED`: ابتدائی وارننگ بینڈ — کی ناکامیوں نے تنزلی کی حد کو عبور کیا لیکن ابھی تک بریکر کی حد نہیں ٹریفک اب بھی رواں دواں ہے، ڈیش بورڈ وارننگ دکھاتے ہیں۔ ایک درست کنکشن ٹیسٹ یا کوئی نئی ناکامی کے بغیر خاموش ونڈو اسے `CLOSED` پر واپس کردیتی ہے (`docs/architecture/RESILIENCE_GUIDE.md` کے پاس ونڈو ہے)۔
- `OPEN`: فراہم کنندہ کو عارضی طور پر بلاک کر دیا گیا ہے۔ کال کرنے والوں کو پرووائیڈر سرکٹ اوپن ریسپانس ملتا ہے یا کومبو روٹنگ دوسرے ہدف تک جاتی ہے۔
- `HALF_OPEN`: دوبارہ ترتیب دینے کا وقت گزر چکا ہے۔ تحقیقات کی درخواست کی اجازت دیں۔ کامیابی توڑنے والے کو بند کر دیتی ہے، ناکامی اسے دوبارہ کھول دیتی ہے۔

**ڈیفالٹس** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`، `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` میں `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` میں `src/sse/handlers/chatHelpers.ts` کے ذریعے استعمال کیا جاتا ہے)۔ مکمل فراہم کرنے والا بریکر `circuitBreakerThreshold` / `circuitBreakerReset` پر چلتا ہے:

| پروفائل  | پر تنزلی | (`circuitBreakerThreshold`) پر کھلتا ہے | دوبارہ ترتیب دیں (`circuitBreakerReset`) |
| -------- | -------: | --------------------------------------: | ---------------------------------------: |
| OAuth    |      `5` |                                     `8` |                                    `60s` |
| API کلید |      `7` |                                    `12` |                                    `30s` |

ایک `local` پروفائل (`2` ناکامیاں / `15s`) `PROVIDER_PROFILES` میں بھی موجود ہے، لیکن یہ بریکر میں وائرڈ نہیں ہے: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) صرف `oauth` یا `apikey` قبول کرتا ہے، اور `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) ان دو میں سے ایک کو واپس کرتا ہے (غیر رجسٹرڈ فراہم کنندگان کو `apikey` ملتا ہے)۔

`PROVIDER_PROFILES` `providerFailureThreshold` (10/15/2) , `providerFailureWindowMs` (15/30/5 min ) اور `providerCooldownMs` (5/10/1 min ) — OAuth/API key/local بھی تعریف کرتا ہے ، جہاں مقامی اقدار اسی وجہ سے جڑی ہوئی ہیں جیسا کہ اوپر ہے: یہ طاقتیں** آپٹ ان گلوبل پرووائیڈر کولڈاؤن کا ونڈو گیٹ** (`PROVIDER_COOLDOWN_ENABLED`, default off ) `open-sse/services/providerCooldownTracker.ts` میں — فراہم کنندہ کی سطح کا اندراج صرف `providerFailureWindowMs` کے اندر `providerFailureThreshold` ناکامی کے بعد کولنگ کے طور پر شمار ہوتا ہے، اور پھر `providerCooldownMs` کے لیے ٹھنڈا ہو جاتا ہے۔ وہ NOT ہیں زندہ بریکر کی دہلیز — ان سے بریکر کے رویے کی توقع نہیں کرتے۔ ہر ڈیفالٹ `OMNIROUTE_PROVIDER_BREAKER_*` اور `OMNIROUTE_CIRCUIT_BREAKER_*` env vars کے ذریعے اوور رائیڈ ایبل ہے۔ رن ٹائم درست حوالہ جدول `docs/architecture/RESILIENCE_GUIDE.md` میں رہتا ہے۔

صرف فراہم کنندہ کی سطح کی ناکامی کے حالات فراہم کنندہ بریکر کو ٹرپ کریں:

```ts
(408, 500, 502, 503, 504);
```

عام account/key/model غلطیوں جیسے زیادہ تر `401`، `403`، یا `429` کیسز کے لیے پورے فراہم کرنے والے بریکر کو نہ ٹرپ کریں۔ وہ عام طور پر کنکشن کولڈاؤن یا ماڈل لاک آؤٹ سے تعلق رکھتے ہیں۔ ایک عام API- کلید فراہم کنندہ `403` قابل بازیافت ہونا چاہئے جب تک کہ اسے ٹرمینل provider/account غلطی کے طور پر درجہ بندی نہ کیا جائے۔

بریکر سست ریکوری کا استعمال کرتا ہے، بیک گراؤنڈ ٹائمر نہیں۔ جب `OPEN` میعاد ختم ہو جاتی ہے تو، `getStatus()`، `canExecute()`، اور `getRetryAfterMs()` جیسے پڑھتے ہیں ریاست کو `HALF_OPEN` میں ریفریش کرتے ہیں، اس لیے ڈیش بورڈز اور کومبو امیدوار بنانے والے کسی میعاد ختم ہونے والے فراہم کنندہ کو ہمیشہ کے لیے خارج نہیں کرتے ہیں۔

### کنکشن کولڈاؤن

**دائرہ کار** : ایک فراہم کنندہ connection/account/key.

**مقصد** : ایک ہی فراہم کنندہ کے لیے دیگر کنکشنز کو درخواستیں پیش کرنا جاری رکھنے کی اجازت دیتے ہوئے عارضی طور پر ایک خراب key/account چھوڑ دیں۔

**عمل درآمد** :

- Write/update path: `src/sse/services/auth.ts::markAccountUnavailable()`
- اکاؤنٹ selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- کولڈاؤن حساب کتاب: `open-sse/services/accountFallback.ts::checkFallbackError()`
- ترتیبات: `src/lib/resilience/settings.ts`

فراہم کنندہ کنکشن پر اہم فیلڈز:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

اکاؤنٹ کے انتخاب کے دوران، کنکشن کو چھوڑ دیا جاتا ہے جب:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns بھی سست ہیں: جب `rateLimitedUntil` ماضی میں ہوتا ہے، تو کنکشن دوبارہ اہل ہو جاتا ہے۔ کامیاب استعمال پر، `clearAccountError()` `testStatus`، `rateLimitedUntil`، ایرر فیلڈز، اور `backoffLevel` کو صاف کرتا ہے۔

ڈیفالٹ کنکشن کولڈ ڈاؤن سلوک:

- OAuth بیس کولڈاؤن: `5s`۔
- API-کی بیس کول ڈاؤن: `3s`
- API-key `429` دستیاب ہونے پر upstream دوبارہ کوشش کرنے کے اشارے (`Retry-After`، reset ہیڈر، یا parseable reset text) کو ترجیح دینی چاہیے۔
- بار بار قابل وصولی ناکامیاں ایکسپونیشنل بیک آف کا استعمال کرتی ہیں:

```ts
baseCooldownMs * 2 ** failureIndex;
```

اینٹی تھنڈرنگ-ہرڈ گارڈ ایک ہی کنکشن پر بیک وقت ہونے والی ناکامیوں کو کولڈاؤن کو بار بار بڑھانے یا `backoffLevel` ڈبل بڑھانے سے روکتا ہے۔

ٹرمینل ریاستیں کولڈاؤن نہیں ہیں۔ `banned`، `expired` (جو `EXPIRED_RETRY_MAX` کے ذریعے N باؤنڈڈ دوبارہ کوششوں کے بعد ہی ٹرمینل بن جاتا ہے)، اور `credits_exhausted` مقصد اس وقت تک دستیاب نہیں رہنا ہے جب تک کہ credentials/settings تبدیل نہ ہو یا کوئی آپریٹر انہیں دوبارہ ترتیب نہ دے دے۔ عارضی کول ڈاؤن حالت کے ساتھ ٹرمینل اسٹیٹس کو اوور رائٹ نہ کریں۔

### ماڈل لاک آؤٹ

**دائرہ کار** : فراہم کنندہ + کنکشن + ماڈل۔

**مقصد** : جب صرف ایک ماڈل دستیاب نہ ہو یا اس کنکشن کے لیے کوٹہ محدود ہو تو پورے کنکشن کو غیر فعال کرنے سے گریز کریں۔

مثالیں:

- فی ماڈل کوٹہ فراہم کرنے والے `429` واپس کر رہے ہیں۔
- مقامی فراہم کنندگان ایک لاپتہ ماڈل کے لیے `404` واپس کر رہے ہیں۔
- فراہم کنندہ کے لیے مخصوص mode/model اجازت کی ناکامیاں جیسے کہ منتخب Grok موڈز۔

ماڈل لاک آؤٹ `open-sse/services/accountFallback.ts` میں رہتا ہے اور اسی کنکشن کو دوسرے ماڈلز کی خدمت جاری رکھنے دیتا ہے۔

### ڈیبگنگ گائیڈنس

- اگر فراہم کنندہ کے لیے تمام کلیدیں چھوڑ دی جاتی ہیں، تو فراہم کنندہ بریکر کی حالت اور ہر کنکشن کے `rateLimitedUntil`/`testStatus` دونوں کا معائنہ کریں۔
- اگر ری سیٹ ونڈو کے بعد کوئی فراہم کنندہ مستقل طور پر خارج نظر آتا ہے، تو چیک کریں کہ آیا کوڈ `getStatus()`/`canExecute()` استعمال کرنے کے بجائے raw `state` پڑھ رہا ہے۔
- اگر ایک فراہم کنندہ کلید ناکام ہو جاتی ہے لیکن دوسرے کو کام کرنا چاہیے، تو پرووائیڈر بریکر پر کنکشن کولڈاؤن کو ترجیح دیں۔
- اگر صرف ایک ماڈل ناکام ہو جاتا ہے، تو کنکشن کولڈاؤن پر ماڈل لاک آؤٹ کو ترجیح دیں۔
- اگر کسی ریاست کو خود کو بحال کرنا چاہیے، تو اس کے پاس مستقبل کا timestamp/reset ٹائم آؤٹ اور پڑھنے کا راستہ ہونا چاہیے جو کہ میعاد ختم ہونے والی حالت کو تازہ کرے۔ مستقل حالتوں کے لیے دستی اسناد یا تشکیل میں تبدیلیاں درکار ہوتی ہیں۔

---

## TLS فنگرپرنٹنگ اور اسٹیلتھ

پرووائیڈر مخصوص اسٹیلتھ (JA3/JA4, CCH, ابفسکیشن) الگ سے دستاویز کی گئی ہے — دیکھیے `docs/security/STEALTH_GUIDE.md` (git؛ `/docs` میں کمپائل نہیں ہوتی)۔

---

## لچکداری جانچ (فیز 8 · بلاک C)

لچکداری منطق کے لیے یونٹ ٹیسٹس کے علاوہ، تین ٹیسٹ رن ٹائم کو حقیقی دباؤ/ناکامی کی حالتوں میں آزماتے ہیں (تمام انٹیگریشن/نائٹلی — ان میں سے کوئی بھی PRs کو بلاک نہیں کرتا):

| ٹیسٹ      | کیا                                                                                                                                                                                                  | چلانے کا طریقہ                          |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| کیاؤس     | جعلی اپ سٹریم نوڈ حقیقی لیٹینسی/ری سیٹ/ٹائم آؤٹ/503 انجیکٹ کرتا ہے؛ تصدیق کرتا ہے کہ سرکٹ بریکر کھلتا/بحال ہوتا ہے اور `checkFallbackError` 503 کو قابلِ بازیابی فال بیک کے طور پر درجہ بندی کرتا ہے۔ | `RUN_CHAOS_INT=1 npm run test:chaos`    |
| ہیپ گروتھ | `--expose-gc` کے تحت ہر `createSSEStream` کے لیے ~500 اسٹریمز؛ اگر ہیپ حد سے بڑھ جائے تو ناکام ہوتا ہے (OOM گارڈ #3069)۔                                                                             | `npm run test:heap`                     |
| k6 سوک    | `/api/monitoring/health` کے خلاف مسلسل بوجھ؛ p95/ایرر تھریشولڈز۔                                                                                                                                     | `k6 run tests/load/k6-soak.js` (نائٹلی) |

`.github/workflows/nightly-resilience.yml` کے ذریعے آرکیسٹریٹ شدہ (cron + dispatch)۔ ڈیفالٹ `test:integration` میں، کیاؤس اور ہیپ خودکار طور پر اسکپ ہو جاتے ہیں (`RUN_CHAOS_INT`/`--expose-gc` کے بغیر)۔

---

## مزید دیکھیے

- [آرکیٹیکچر گائیڈ](./ARCHITECTURE.md) — سسٹم آرکیٹیکچر اور اندرونی کام
- [صارف گائیڈ](../guides/USER_GUIDE.md) — پرووائیڈرز، کمبوز، CLI انٹیگریشن
- [آٹو کمبو انجن](../routing/AUTO-COMBO.md) — 16 فیٹر اسکورنگ، موڈ پیکس

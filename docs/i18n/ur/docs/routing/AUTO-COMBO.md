# OmniRoute Auto-Combo Engine (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **صارفین کے لیے**: فوری آغاز چاہتے ہیں؟ سادہ وضاحتوں اور مثالوں کے لیے [Auto-Combo صارف رہنما](../getting-started/AUTO-COMBO-GUIDE.md) دیکھیں۔

> موافق اسکورنگ + بغیر کنفیگریشن خودکار روٹنگ کے ساتھ خود نظم ہونے والی ماڈل چینز

## صفر-ترتیب خودکار روٹنگ (`auto/` prefix)

کسی کومبو کی تخلیق ضروری نہیں۔ اپنے کلائنٹ میں براہِ راست `auto` یا `auto/` کی کوئی قسم استعمال کریں۔

### فوری مثالیں

| ماڈل ID             | رویہ                                                                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | اہل فراہم کنندگان کے ماڈلز، LKGP حکمتِ عملی اور متوازن وزن                                                                                                  |
| `auto/coding`       | کوڈنگ کے کاموں کے لیے معیار کو ترجیح دینے والے وزن                                                                                                          |
| `auto/fast`         | کم تاخیر اور صحت مند فراہم کنندگان کو ترجیح دیتا ہے                                                                                                         |
| `auto/cheap`        | بچت والے وزن: کم کیٹلاگ قیمتوں کو ترجیح دیتا ہے؛ LKGP کی وابستگی برقرار رکھتا ہے، سخت ترین کم قیمت پہلے ترتیب نہیں                                          |
| `auto/subscription` | صرف پلان میں شامل کوٹا، براہِ راست تصدیق شدہ؛ خالی پول HTTP 503 واپس کرتا ہے، بل والے متبادل پر کبھی نہیں جاتا                                              |
| `auto/thrifty`      | subscription → keyless → free → cheap → premium، ایک وقت میں ایک درجہ؛ بل عائد ہو سکتا ہے                                                                   |
| `auto/offline`      | کوٹے کی دستیابی اور فراہم کنندہ کی صحت کو ترجیح دیتا ہے (`offline-friendly` پیک)؛ آف لائن inference نہیں — درخواستیں اب بھی ریموٹ فراہم کنندگان کو جاتی ہیں |
| `auto/smart`        | معیار کو ترجیح دینے والے وزن، 10% ایکسپلوریشن شرح کے ساتھ                                                                                                   |
| `auto/lkgp`         | واضح LKGP، ڈیفالٹ `auto` جیسے ہی وزن کے ساتھ                                                                                                                |
| `auto/chaos`        | متوازی پینل، ہر فراہم کنندہ کے لیے ایک ماڈل، ڈیفالٹ طور پر زیادہ سے زیادہ پانچ، ایک جواب واپس کرتا ہے                                                       |

وزن کی اقسام LKGP کی وابستگی برقرار رکھتی ہیں، اس لیے `fast` اور `cheap` ترجیحات کا اظہار کرتے ہیں، ہر درخواست پر کم ترین تاخیر یا قیمت کی ضمانت نہیں دیتے۔ `auto/chaos` متعدد upstream کالز کرتا ہے۔ `auto/thrifty` معاوضہ طلب صلاحیت استعمال کر سکتا ہے؛ پلان کوٹے پر واپسی صرف ری سیٹ کے وقت پر نہیں بلکہ دوبارہ حاصل شدہ اہلیت اور کنکشن کول ڈاؤن پر منحصر ہے۔ [Subscription-first routing](./SUBSCRIPTION_LADDER.md) دیکھیں۔

### زمرہ × درجہ ترکیب (`auto/<category>:<tier>`)

OpenRouter طرز کے suffixes **روٹ کی قسم** (زمرہ) کو اس بات سے الگ کرتے ہیں کہ **اسے کیسے بہتر بنانا ہے** (درجہ)، تاکہ آپ انہیں آزادانہ طور پر جوڑ سکیں (#4235 Phase B، `open-sse/services/autoCombo/suffixComposition.ts`):

- **زمرے**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` vision کی صلاحیت رکھنے والے ماڈلز برقرار رکھتے ہیں؛ `reasoning` reasoning/thinking ماڈلز برقرار رکھتا ہے۔ `coding` اور `chat` کسی صلاحیت کا فلٹر شامل نہیں کرتے۔ غیر chat زمرے کسی بھی tier override سے پہلے معیار کو ترجیح دینے والے وزن منتخب کرتے ہیں۔
- **درجے** (اسکورنگ وزن / پول فلٹر منتخب کریں): `fast` (ship-fast) · `cheap` (عرف `floor`، بچت والا) · `reliable` (circuit-breaker صحت + تاخیر کا استحکام) · `free` / `pro` (پول کو `classifyTier` کے ذریعے ماڈل کے درجے کے مطابق فلٹر کرتے ہیں — free-tier بمقابلہ premium)۔ `subscription` اور `thrifty` کنکشن پر مبنی [subscription ladder](./SUBSCRIPTION_LADDER.md) لاگو کرتے ہیں۔

| مثال                   | اس میں حل ہوتا ہے                                                       |
| ---------------------- | ----------------------------------------------------------------------- |
| `auto/coding:fast`     | اہل پول، کم تاخیر والے وزن                                              |
| `auto/coding:cheap`    | اہل پول، بچت والے وزن (عرف `auto/coding:floor`)                         |
| `auto/reasoning:pro`   | صرف reasoning/thinking ماڈلز، premium درجہ                              |
| `auto/vision`          | vision کی صلاحیت رکھنے والے ماڈلز، معیار کو ترجیح دینے والے وزن کے ساتھ |
| `auto/multimodal:free` | multimodal کی صلاحیت رکھنے والے ماڈلز، صرف free درجہ                    |

کوئی بھی درست `auto/<category>[:<tier>]` ضرورت کے وقت حل ہو جاتا ہے؛ ایک منتخب ذیلی مجموعہ
`/v1/models` اور ڈیش بورڈ میں مشتہر کیا جاتا ہے
(`open-sse/services/autoCombo/builtinCatalog.ts` میں `AUTO_SUFFIX_VARIANTS`)۔ زمرہ/درجہ فلٹرنگ
بطورِ ڈیفالٹ **fail-closed** ہے: اگر کوئی اہل ماڈل مطابقت نہ رکھے تو ورچوئل کومبو کا پول خالی
ہوتا ہے اور چیٹ resolver HTTP 503 واپس کرتا ہے (`src/sse/handlers/chatHelpers.ts`)۔ فلٹر
`open-sse/services/autoCombo/virtualFactory.ts` میں `narrowPoolByCategoryTier` ہے۔

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` فلٹر کے کچھ بھی نہ ملنے پر پورے پول میں
legacy زمرہ/درجہ fallback بحال کرتا ہے؛ اس سے مطلوبہ درجہ یا صلاحیت کی پابندی ختم ہو سکتی ہے۔
ماڈل-family فلٹرز کبھی یہ fallback استعمال نہیں کرتے، اور صرف subscription والی روٹنگ کے لیے
اب بھی تصدیق شدہ پلان میں شامل صلاحیت ضروری ہے۔

> **براہِ راست ماڈل انٹیلیجنس:** جب `ARENA_ELO_SYNC_ENABLED` پرچم فعال ہو تو auto-routing کی فٹنس براہِ راست **Arena ELO** درجہ بندیوں اور **models.dev** کے tier ڈیٹا سے متعین ہوتی ہے (بصورتِ دیگر static fitness map استعمال ہوتا ہے)۔

**استعمال کا طریقہ:**

```bash
# کوئی بھی IDE یا CLI ٹول جو OpenAI فارمیٹ کو سپورٹ کرتا ہو
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# اپنے code/config میں model کو اس طرح مقرر کریں:
model: "auto"                 # متوازن ڈیفالٹ
model: "auto/coding"          # کوڈنگ کے کام کی موزونیت کو ترجیح دیں
model: "auto/fast"            # کم تاخیر کو ترجیح دیں
model: "auto/cheap"           # کم کیٹلاگ لاگت کو ترجیح دیں
```

**کیا ہوتا ہے:**

1. OmniRoute `src/sse/handlers/chat.ts` میں `auto/` prefix کا پتا لگاتا ہے
2. ڈیٹا بیس سے تمام **فعال فراہم کنندہ کنکشنز** کا استفسار کرتا ہے
3. credential، model-visibility اور eligibility فلٹرز لاگو کرتا ہے
4. دستیاب ماڈلز سے منطقی فراہم کنندہ/ماڈل امیدوار بناتا ہے، dispatch کے لیے اہل اکاؤنٹ allowlists برقرار رکھتے ہوئے
5. میموری میں ایک **ورچوئل کومبو** بناتا ہے (DB میں محفوظ نہیں کرتا)
6. منتخب variant کے weight profile + LKGP strategy کے ذریعے روٹ کرتا ہے

**اہم خصوصیات:**

- ✅ **ہمیشہ فعال:** نہ کوئی ٹوگل، نہ کومبو تخلیق، نہ کسی ترتیب کی ضرورت
- ✅ **متحرک:** موجودہ منسلک فراہم کنندگان کی خودکار طور پر عکاسی کرتا ہے
- ✅ **سیشن کی وابستگی:** LKGP یقینی بناتا ہے کہ آخری کامیاب فراہم کنندہ کو ترجیح دی جائے
- ✅ **متعدد اکاؤنٹس سے آگاہ:** منطقی فراہم کنندہ/ماڈل امیدوار اہل اکاؤنٹس کی allowlists برقرار رکھتے ہیں
- ✅ **محفوظ کومبو کی ضرورت نہیں:** ورچوئل ترتیب میموری میں رہتی ہے؛ معمول کے روٹنگ میٹرکس اور رن ٹائم حالت پھر بھی برقرار رہ سکتی ہے

### فی کلید امیدوار کنٹرول (#7819، Level 1+2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = `auto/` کے بعد والا لاحقہ، یا
بنیادی چینل کے لیے لفظی `auto`) ایک **صرف مطالعہ کے لیے** endpoint ہے جو
`auto/*` چینل کے موجودہ امیدوار پول کو فعال رسائی کی معلومات کے ساتھ فہرست کرتا ہے، اور
موجودہ resilience reads کو دوبارہ استعمال کرتا ہے (خام breaker `state` کو کبھی استعمال نہیں کرتا):

- فراہم کنندہ circuit breaker — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- کنکشن cooldown — حل شدہ `provider_connections` قطار پر
  `rateLimitedUntil` / `testStatus`
- ماڈل lockout — `isModelLocked(provider, connectionId, model)`

ہر امیدوار کے ساتھ اس API کلید کا `excluded` پرچم بھی شامل ہوتا ہے۔ اخراجات فی API کلید
(`auto_candidate_overrides` جدول، migration `128`) محفوظ کیے جاتے ہیں — OmniRoute
single-tenant ہے اور اس میں `users` جدول موجود نہیں، اس لیے `apiKeyId` ہر کال کنندہ کی
حقیقی شناخت کے لیے سب سے موزوں متبادل ہے — اور امیدوار پول کے chokepoint پر
`open-sse/services/autoCombo/virtualFactory.ts` میں خالص، unit-tested
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) کے ذریعے
نافذ کیے جاتے ہیں۔ فلٹر **fail-open** ہے: غیر مقررہ apiKeyId/channel یا DB lookup کی
ناکامی دونوں صورتوں میں پول بغیر فلٹر کے رہتا ہے، لہٰذا کوئی overrides ترتیب نہ دینے والے
آپریٹر کے لیے روٹنگ اس فیچر سے پہلے جیسی ہی byte-identical رہتی ہے۔

**بعد کی follow-up issue کے لیے مؤخر:** فی امیدوار weights + واضح ترتیب (Level 3
— موجودہ weighted/priority strategy paths میں شامل ہوتی ہے) اور ہر `auto/*` چینل کے لیے
مخصوص `combo.ts` strategy کو pin کرنا (Level 4)۔ single-tenant ماڈل کے پیش نظر overrides
فی API کلید ہی رہنے چاہییں یا global بننے چاہییں، اس کھلے سوال کے لیے #7819 plan دیکھیں۔

**پردۂ پشت:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts prefix کا پتا لگاتا ہے
   ↓
createVirtualAutoCombo('coding') → فعال کنکشنز سے candidatePool
   ↓
handleComboChat (محفوظ کومبو جیسا ہی engine)
   ↓
Auto-scoring ہر درخواست کے لیے بہترین provider/model منتخب کرتا ہے
```

**عمل درآمد کی فائلیں:**

| File                                                      | Purpose                                         |
| --------------------------------------------------------- | ----------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefix parser (`parseAutoPrefix`)               |
| `open-sse/services/autoCombo/virtualFactory.ts`           | ورچوئل `AutoComboConfig` آبجیکٹس تخلیق کرتا ہے  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | provider registry کو mock کرنے کے لیے test hook |
| `src/sse/handlers/chat.ts`                                | انضمام: auto prefix short-circuit               |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` system entry            |

## محفوظ کردہ آٹو کومبوز کے لیے اکاؤنٹ کی ترجیحات

ذہین آٹو ایڈیٹر ایک اختیاری پیش کرتا ہے۔** اکاؤنٹ کی ترجیحات** سیکشن ہر کنکشن کو ترجیحی، نارمل (پہلے سے طے شدہ)، ریزرو، یا خارج کیا جا سکتا ہے۔ متعدد کنکشن ایک درجے کا اشتراک کر سکتے ہیں۔ آٹو پہلے اہل درجے کے اندر منتخب کرتا ہے، وہاں اپنے scoring/router رویے کو برقرار رکھتا ہے۔ ناکام کوششیں باقی کنکریٹ اکاؤنٹس تک پہنچ جاتی ہیں، ریزرو سے پہلے معمول سے پہلے ترجیح دی جاتی ہے۔ خارج کیے گئے کنکشن اس کومبو کے ذریعہ کبھی استعمال نہیں ہوتے ہیں۔

ترتیب کو `config.accountPreferences` کے طور پر محفوظ کیا جاتا ہے، کنکشن ID کے ذریعے کلید:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

ایک چھوڑا ہوا یا خالی نقشہ موجودہ روٹنگ کو برقرار رکھتا ہے۔ ترجیحات غیر فعال کنکشنز کو فعال نہیں کرتی ہیں، API- کلید تک رسائی نہیں دیتی ہیں، کوٹہ بلاک شدہ امیدواروں کو بحال نہیں کرتی ہیں، یا بجٹ چیک کو نظرانداز نہیں کرتی ہیں۔ ہر کوشش اس کے کنکریٹ کنکشن تک محدود ہے، لہذا اکاؤنٹ فال بیک کامبو روٹر کے پیچھے ٹائر نہیں چھلانگ لگا سکتا ہے۔ موجودہ سیشن وابستگی ایک اہل اکاؤنٹ کو برقرار رکھ سکتی ہے۔ مقامی موڑ کے پابند اکاؤنٹ کو چھوڑ کر اکاؤنٹس کو خاموشی سے تبدیل کرنے کے بجائے رک جاتا ہے۔

کنفیگر شدہ ترجیحات اکاؤنٹ سے آگاہ آٹو پاتھ کا استعمال کرتی ہیں: ان باؤنڈ سیاق و سباق، سمارٹ پائپ لائن، افراتفری اور شیڈو شارٹ کٹس نہیں بھیجے جاتے ہیں۔ ان درخواستوں کے لیے قیاس آرائی پر مبنی ہیجنگ غیر فعال ہے لہذا ریزرو اکاؤنٹس ترجیحی اکاؤنٹس کی دوڑ نہیں لگا سکتے۔ دیگر کومبو حکمت عملی اس ترتیب کی ترجمانی نہیں کرتی ہیں۔ آٹو سے دور کسی کومبو کو تبدیل کرنا بعد میں واپس سوئچ کرنے کے لیے محفوظ کردہ ترجیحات کو برقرار رکھتا ہے۔

## حقیقی ماڈل آئی ڈی سے مطابقت رکھنے والے کومبو نام

ایسا کومبو جس کا `name` کسی عریاں ماڈل آئی ڈی (مثلاً کومبو کا نام
`gpt-5.5`) سے یکساں ہو، ایک **جان بوجھ کر اختیار کیا گیا، معاونت یافتہ پیٹرن** ہے، بگ نہیں: یہ فی ماڈل آئی ڈی فراہم کنندہ فال بیک کا وہ طریقہ کار ہے جو
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) میں دستاویزی شکل میں موجود ہے۔ چونکہ کومبو ریزولوشن، عریاں ماڈل آئی ڈی کے ریزولوشن سے پہلے چیک کیا جاتا ہے
(`getComboForModel()` in `src/sse/services/model.ts`)، اس لیے عریاں
آئی ڈی `gpt-5.5` کی درخواست کومبو کے اہداف (مثلاً
`acme-responses/gpt-5.5`، `backup-responses/gpt-5.5`) کے ذریعے روٹ کی جاتی ہے، بجائے اس کے کہ براہِ راست کسی ایک فراہم کنندہ کو بھیجی جائے — یہ
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) کے لیے تیار کردہ کومبو-قبل-از-ری رائٹ ترجیح کو دوبارہ استعمال کرتا ہے اور
`tests/unit/responses-combo-resolution-3227.test.ts` اور
`tests/unit/combo-name-codex-responses-rewrite.test.ts` کے ذریعے ریگریشن ٹیسٹنگ کی جاتی ہے۔

کسی کومبو کا نام کسی حقیقی ماڈل آئی ڈی سے متصادم ہونے والے نام پر بنانا یا اس کا نام تبدیل کرنا **کبھی مسترد نہیں کیا جاتا** — ایسا کرنا اس دستاویزی ورک فلو کو توڑ دے گا۔ اس کے بجائے
(#8530)، `POST /api/combos` اور `PUT /api/combos/[id]` اس وقت رسپانس میں ایک غیر مسدود کرنے والا
`warning` فیلڈ شامل کرتے ہیں جب (نیا) نام کسی حقیقی
ماڈل آئی ڈی سے متصادم ہو:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

بوٹ کے وقت، `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) ایک سطری `[STARTUP]` وارننگ بھی لاگ کرتا ہے، جس میں ہر ایسے موجودہ کومبو کی فہرست دی جاتی ہے جو کسی ماڈل آئی ڈی پر سایہ ڈالتا ہو، تاکہ وہ آپریٹرز جنہوں نے یہ کام جان بوجھ کر کرنے کے بجائے غلطی سے کیا ہو (جیسا کہ #6940 کے مطابق جان بوجھ کر کیا جاتا ہے)، انہیں اس بارے میں آگاہی مل سکے۔
پتہ لگانے والا ہیلپر `src/lib/combos/modelNameCollision.ts` میں موجود ہے۔

## کلائنٹ سے کسٹم کومبو کال کرنا

محفوظ شدہ کومبو (ترتیبات → کومبو) صرف اسی وقت استعمال ہوتے ہیں جب کلائنٹ `model` فیلڈ میں کومبو کا **بالکل درست نام** بھیجے — کومبو کے نام کے لیے کوئی مبہم یا جزوی مماثلت نہیں ہوتی، اور `auto/` پریفکس بھی شامل نہیں ہوتا۔ حل کرنے کی ترتیب (`getComboForModel()` in `src/sse/services/model.ts`) یہ ہے:

1. کومبو کے نام سے عین مماثلت (`model: "my-combo"`)،
2. `combo/<name>` پریفکس (`model: "combo/my-combo"`)،
3. ماڈل→کومبو گلوب میپنگز (`/api/model-combo-mappings`)۔

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

دو عام مسائل:

- **`auto` آپ کے کومبو استعمال نہیں کرتا۔** `auto`/`auto/*` اپنا زیرو-کنفیگ امیدوار پول بناتا ہے اور محفوظ شدہ کومبو سے صرف اسی صورت میں رجوع کرتا ہے جب کسی کومبو کا لفظی نام `auto` ہو (جس کی سفارش نہیں کی جاتی)۔ کومبو کے ذریعے روٹ کرنے کے لیے اس کا بالکل درست نام بھیجیں — `auto` نہیں۔
- **`openrouter/auto` ایک حقیقی معاوضہ لینے والی OpenRouter پروڈکٹ ہے** ("Auto Best Available")، OmniRoute کا کوئی عرف نہیں۔ یہ OpenRouter رجسٹری (`open-sse/config/providers/registry/openrouter/index.ts`) میں موجود واحد جامد ماڈل اندراج ہے اور اس کی بلنگ الگ سے ہوتی ہے۔ اسے `auto` پولز سے خارج کرنے کے لیے ترتیبات → روٹنگ → معاوضہ لینے والے ماڈلز چھپائیں استعمال کریں۔

اس دستاویز میں بیان کردہ اصل ابہام کے لیے [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) اور [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) دیکھیں۔

## یہ کیسے کام کرتا ہے (محفوظ شدہ Auto-Combos)

Auto-Combo Engine فراہم کنندہ/ماڈل امیدواروں کی درجہ بندی **16 اعلان کردہ عوامل** کا استعمال کرتے ہوئے متحرک طور پر کرتا ہے (جن کی تعریف `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS` میں کی گئی ہے)۔ پہلے سے طے شدہ وزنوں کا مجموعہ `1.0` ہے؛ حسبِ ضرورت وزنوں کو `normalizeScoringWeights()` کے ذریعے دوبارہ معمول پر لایا جاتا ہے۔ تین عوامل کا پہلے سے طے شدہ وزن صفر ہے: `cacheAffinity`، `resetWindowAffinity` اور `reliability`۔ موڈ پیکس `reliability` کو `0.03` وزن دیتے ہیں، جبکہ `reliability-first` میں یہ `0.04` ہے؛ `quality` کا وزن پہلے سے طے شدہ طور پر اور `quality-first` میں `0.03` ہے، جبکہ دیگر پیکس میں یہ `0.02` ہے۔ وزنی اسکور کے علاوہ `cacheAffinity`، prompt-cache deduplication کو بھی کنٹرول کرتا ہے۔

![Auto-Combo کے 16 عوامل پر مبنی اسکورنگ](../diagrams/exported/auto-combo-scoring.svg)

> ماخذ: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (`npm run docs:render-diagrams` کے ذریعے دوبارہ تیار کریں)۔ فائل کا نام تاریخی ہے؛ ماخذ اور رینڈر شدہ ڈایاگرام دونوں `DEFAULT_WEIGHTS` میں اعلان کردہ تمام 16 عوامل دکھاتے ہیں۔

| عامل                  | پہلے سے طے شدہ وزن | تفصیل                                                                                                                                                                                                                                        |
| :-------------------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429             | باقی ماندہ کوٹا / rate-limit headroom [0..1]                                                                                                                                                                                                 |
| `health`              | 0.1605             | circuit breaker سے حاصل کردہ صحت کا اسکور (CLOSED=1.0، HALF_OPEN=0.5، OPEN=0.0)                                                                                                                                                              |
| `costInv`             | 0.1429             | **blended** لاگت کا معکوس (60% ان پٹ + 40% آؤٹ پٹ ٹوکن قیمت، معمول پر لائی گئی) — کم لاگت = زیادہ اسکور                                                                                                                                      |
| `latencyInv`          | 0.1143             | پول کے مطابق معمول پر لائی گئی p95 تاخیر کا معکوس — زیادہ تیز = زیادہ اسکور                                                                                                                                                                  |
| `taskFit`             | 0.0762             | کام کی قسم کے لیے موزونیت (coding، review، planning، analysis، debugging، docs)                                                                                                                                                              |
| `stability`           | 0.0476             | تاخیر کے معیاری انحراف سے حاصل کردہ variance-based استحکام — جس امیدوار کے جواب کے وقت میں زیادہ اتار چڑھاؤ ہو، اس کا اسکور کم ہوتا ہے                                                                                                       |
| `tierPriority`        | 0.0476             | اکاؤنٹ ٹئیر کی ترجیح — Ultra=1.0، Pro=0.67، Standard=0.33، Free=0.0                                                                                                                                                                          |
| `tierAffinity`        | 0.0476             | امیدوار کے ٹئیر اور manifest کی تجویز کردہ ٹئیر کے درمیان مطابقت                                                                                                                                                                             |
| `specificityMatch`    | 0.0476             | درخواست کی تخصیص (manifest hint) اور ماڈل ٹئیر کے درمیان مطابقت                                                                                                                                                                              |
| `contextAffinity`     | 0.0476             | درخواست کی context-window ضرورت اور ماڈل کی context window کے درمیان مطابقت                                                                                                                                                                  |
| `sessionAvailability` | 0.0476             | اس سیشن کے لیے امیدوار کنکشن کی OAuth سیشن دستیابی (`getOAuthSessionAvailability()`؛ غیر OAuth کنکشنز کا اسکور 1.0 ہوتا ہے)                                                                                                                  |
| `connectionDensity`   | 0.0476             | ایک ہی فراہم کنندہ کے کنکشنز میں لوڈ تقسیم کرتا ہے (anti-concentration)                                                                                                                                                                      |
| `cacheAffinity`       | 0.00               | اس کنکشن کی جانب rendezvous-hash مطابقت جس کے پاس اس درخواست کا prompt-cache prefix پہلے سے موجود ہونے کا سب سے زیادہ امکان ہے (`open-sse/services/combo/promptCacheAffinity.ts`)؛ بطورِ پیش فرض غیر فعال (#8008)                            |
| `resetWindowAffinity` | 0.00               | ان کنکشنز کی جانب جھکاؤ جن کی کوٹا reset window سازگار ہو (بطورِ پیش فرض غیر فعال)                                                                                                                                                           |
| `quality`             | 0.03               | routing-event quality tracker سے feedback پر مبنی آؤٹ پٹ کے معیار کا سگنل؛ مشاہدات سے محروم امیدواروں کو غیر جانب دار 0.5 ملتا ہے                                                                                                            |
| `reliability`         | 0.00               | دس نمونوں کی کم از کم حد کے پیچھے 24 گھنٹوں کی استعمال کی تاریخ سے مشاہدہ کردہ کامیابی کا تناسب، `1 - failureRate` (بصورتِ دیگر real-time metrics)؛ جن امیدواروں کے کوئی مشاہدات نہ ہوں، ان کی قدر 1.0 سمجھی جاتی ہے۔ بطورِ پیش فرض غیر فعال |

in-memory `quality` tracker (`open-sse/services/routing/quality.ts`) cold restart کے بعد خالی ہوتا ہے، اس لیے پہلے مشاہدات آنے تک ہر امیدوار کا اسکور غیر جانب دار `0.5` رہتا ہے۔

> **ناقابلِ مطالعہ کوٹا (#15347)۔** جب کسی فراہم کنندہ کے پاس کوٹا حاصل کرنے والا موجود ہو لیکن وہ پڑھنے کے قابل کچھ بھی واپس نہ کرے
> (حاصل کرنے میں ناکامی، اسناد کا غائب ہونا، صرف پیغام پر مشتمل استعمال، یا ایسا خراب اسنیپ شاٹ جس میں قابلِ تجزیہ `windows` موجود نہ ہوں
> اور `percentUsed` کی کوئی متناہی قدر بھی نہ ہو، بشمول `percentUsed: null`)، تو امیدوار `quota` محور پر
> `0` اسکور کرتا ہے اور اس کا حتمی اسکور `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5، `autoStrategy.ts`) سے ضرب پاتا ہے،
> جو کنکشن کی حیثیت کے جرمانے جیسا ہی نرم جرمانے کا نمونہ ہے۔ استعمال کی ناکام قرأت فراہم کنندہ کے بارے میں نہیں بلکہ
> ٹیلی میٹری کے بارے میں ثبوت ہے، اس لیے یہ کسی بھی حقیقی قرأت، بشمول تصدیق شدہ 100٪ استعمال شدہ قرأت، سے سختی سے نیچے درجہ پاتا ہے،
> لیکن اسے کبھی بھی سختی سے مسدود یا فہرست سے خارج نہیں کیا جاتا۔ جس فراہم کنندہ کی کوئی حد نہیں ہوتی وہ `unlimited: true` رپورٹ کرتا ہے
> اور مکمل کوٹا اسکور حاصل کرتا ہے؛ جس فراہم کنندہ کے لیے کوٹا حاصل کرنے والا رجسٹرڈ نہیں ہوتا اس کے پاس ٹیلی میٹری کا کوئی ماخذ نہیں ہوتا
> اور وہ `100` کی طے شدہ قدر برقرار رکھتا ہے۔

**مجموعہ:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` جیسا کہ `DEFAULT_WEIGHTS` میں بیان کیا گیا ہے؛ صارف کی جانب سے تشکیل دی گئی وزن قدروں کو اسکورنگ سے پہلے `normalizeScoringWeights()` کے ذریعے ایک تقسیم میں دوبارہ معمول پر لایا جاتا ہے۔

## موڈ پیکس

`open-sse/services/autoCombo/modePacks.ts` میں پہلے سے متعین 6 وزنی پروفائلز موجود ہیں۔ ہر پیک پہلے سے طے شدہ وزنوں کو مکمل طور پر تبدیل کر دیتا ہے تاکہ انتخاب کا جھکاؤ ایک مخصوص ہدف کی جانب ہو۔ ہر پیک کا مجموعہ پہلے ہی `1.0` بنتا ہے (چار اعشاری مقامات تک دکھانے پر `0.9999`)، اس لیے جب کوئی پیک فعال ہو تو `normalizeScoringWeights()` کے پاس بامعنی طور پر درست کرنے کے لیے کچھ نہیں ہوتا — ذیل کی قدریں، راؤنڈنگ کے فرق کے ساتھ، وہی ہیں جنہیں اسکورر لاگو کرتا ہے۔

| عامل                  | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

نوٹس:

- **پیکس میں `quality` اور `reliability` شامل ہوتے ہیں** (`quality 0.02`، `quality-first 0.03`؛ `reliability 0.03`، `reliability-first 0.04`) اور یہ وزنوں کے نقشے کو مکمل طور پر تبدیل کرتے ہیں (`weights = pack`، انضمام نہیں)۔ `DEFAULT_WEIGHTS` میں `quality 0.03 / reliability 0` ہوتا ہے؛ `balanced`/`default` منتخب کرنے سے یہ پہلے سے طے شدہ قدریں برقرار رہتی ہیں، جبکہ کسی پیک کو منتخب کرنے پر اوپر دی گئی اس پیک کی قدریں استعمال ہوتی ہیں۔ ایک کولڈ پول میں (جہاں ابھی تک کوئی مشاہدات موجود نہ ہوں، لہٰذا `quality 0.5` اور `reliability 1` ہوں) یہ دونوں عوامل کسی عمومی پیک کے تحت `+0.04` (`0.03 + 0.01`)، `quality-first` کے تحت `+0.045` اور `reliability-first` کے تحت `+0.05` کا اضافہ کرتے ہیں۔
- ہر پیک میں `tierAffinity`، `specificityMatch` اور `resetWindowAffinity` واضح طور پر `0` ہیں۔
- ایک نظر میں ہر پیک کا زور:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (کم تاخیر والے، صحت مند کنکشنز)
  - **cost-saver** → costInv 0.3324 (سب سے سستے ٹوکنز کو ترجیح)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03، جو تمام پیکس میں سب سے زیادہ ہے (کام کے لیے بہترین، مستقل ماڈل)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (رفتار/لاگت سے قطع نظر زیادہ سے زیادہ اضافی گنجائش)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04، جو تمام پیکس میں سب سے زیادہ ہے (کم سے کم غیر متوقع نتائج)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (وزنی پیک `auto/chaos` اپنے پینل کے اراکین کو یہ وزن تفویض کرتا ہے؛ متوازی فین آؤٹ ان وزنوں کو نہیں پڑھتا، اور یہ فالٹ انجیکشن پروفائل نہیں ہے، [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) دیکھیں)

### فی درخواست کنٹرولز (ہیڈرز) — #6023 / #6024 / #6025 / #3470

کسی `auto` کومبو کو محفوظ کردہ کنفگ میں تبدیلی کیے بغیر، تین ہیڈرز کے ذریعے **فی درخواست** کنٹرول کیا جا سکتا ہے۔ یہ صرف `auto` حکمتِ عملی اور صرف اس درخواست پر لاگو ہوتے ہیں جس میں یہ موجود ہوں؛ ہیڈر موجود نہ ہونے کی صورت میں کومبو کی محفوظ شدہ `modePack`/`budgetCap`/`budgetFallback` قدریں استعمال ہوتی ہیں۔

| ہیڈر                          | قابلِ قبول اقدار                                                                                                                                                                     | اثر                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :---------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | ایک پیش سیٹ عرف (`fast`، `balanced`، `quality`، `cheap`، `reliable`، `offline`) یا خام پیک نام (`ship-fast`، `cost-saver`، `quality-first`، `offline-friendly`، `reliability-first`) | اس درخواست کے لیے اسکورنگ کے اوزان کو اوور رائیڈ کرتا ہے۔ `balanced`/`default` طے شدہ اوزان نافذ کرتے ہیں (کوئی پیک نہیں)۔ نامعلوم اقدار نظر انداز کر دی جاتی ہیں (کنفیگریشن برقرار رہتی ہے)۔                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget`          | ایک مثبت عدد (فی درخواست زیادہ سے زیادہ USD)                                                                                                                                         | لاگت کی قطعی حد: جن امیدواروں کی تخمینی لاگت اس سے زیادہ ہو، انہیں انتخاب سے پہلے فلٹر کر دیا جاتا ہے۔ جب **ہر** امیدوار اس حد سے تجاوز کرے تو کیا ہوگا، اس کا تعین ذیل میں موجود `X-OmniRoute-Budget-Fallback` کرتا ہے۔                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (طے شدہ، عرف: `cheapest-viable`، `soft`) یا `strict` (عرف: `block`، `hard`)                                                                                               | `cheapest`: مجموعی طور پر سب سے سستے امیدوار کو متبادل کے طور پر منتخب کرتا ہے، اگرچہ وہ اب بھی حد سے زیادہ ہو (سابقہ طرزِ عمل)۔ `strict`: انتخاب سے انکار کرتا ہے — خاموشی سے زائد خرچ کرنے کے بجائے درخواست فوراً `HTTP 402` کے ساتھ ناکام ہو جاتی ہے۔ نامعلوم اقدار نظر انداز کر دی جاتی ہیں۔                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `X-OmniRoute-Effort`          | `auto` (دیگر اقدار محفوظ ہیں)                                                                                                                                                        | موافقانہ سوچ کا بجٹ: جب درخواست میں کسی بھی شکل کا **کوئی** استدلالی فیلڈ (`reasoning_effort`، `reasoning`، `thinking`) موجود نہ ہو، تو گیٹ وے قطعی درخواست-ساخت سگنلز (آخری صارف کے پیغام کی طوالت، آخری صارف کے پیغام تک سیاق کا حجم، سابقہ ٹول نتائج، ٹول-لوپ کی گہرائی) کی بنیاد پر `auto` کو `low`/`medium`/`high` میں حل کرتا ہے۔ سگنلز موجودہ ٹرن تک محدود ہوتے ہیں — آخری صارف کے پیغام کے بعد کی ہر چیز نظر انداز کی جاتی ہے — لہٰذا ٹول لوپ میں ہر درخواست ایک ہی سطح پر حل ہوتی ہے (فی ٹرن بے حالت پن، کوئی سیشن حالت نہیں، اور لوپ کے درمیان ایسی کوئی درجہ افزائی نہیں جو اپ اسٹریم پرامپٹ-کیش سابقوں کو توڑ دے)۔ کلائنٹ کا واضح استدلالی فیلڈ ہمیشہ ترجیح رکھتا ہے۔ یہ ان درخواستوں تک محدود ہے جن کی اپ اسٹریم ترسیل OpenAI Chat Completions ساخت (`targetFormat === FORMATS.OPENAI`) میں حل ہوتی ہے — `reasoning_effort` ایک OpenAI ساخت کا فیلڈ ہے، اس لیے Claude یا Gemini کو ہدف بنانے والی درخواست پر یہ ہیڈر بے اثر ہے (`open-sse/handlers/chatCore/adaptiveEffortWiring.ts` دیکھیں)۔ |

```bash
# تیز ترین پروفائل لازمی استعمال کریں، اس درخواست کو $0.05 تک محدود کریں، اور حد سے زیادہ خرچ کرنے کے بجائے مکمل طور پر روک دیں
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

حل ایک خالص فنکشن (`open-sse/services/autoCombo/requestControls.ts`) ہے؛
حل شدہ اقدار انجن کے موجودہ `config.modePack` / `config.budgetCap` /
`config.budgetFallback` ان پٹس کو فراہم کی جاتی ہیں۔ کسی کومبو کی محفوظ شدہ `config.budgetFallback` ("strict" |
"cheapest") مستقل پالیسی متعین کرتی ہے؛ ہیڈر ایک واحد درخواست کے لیے اسے اوور رائیڈ کرتا ہے۔

## تمام روٹنگ حکمتِ عملیاں

OmniRoute کا کومبو انجن **22 روٹنگ حکمتِ عملیوں** کو سپورٹ کرتا ہے (جن کا اعلان `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` میں کیا گیا ہے)۔ Auto Combo انجن خود `auto` حکمتِ عملی کے تحت دستیاب ہے؛ دیگر حکمتِ عملیاں محفوظ شدہ کومبو کے لیے دستیاب ہیں۔

| Strategy            | Description                                                                                                                                                                                                                                                                                                                                                                                |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | واضح ترجیح کے ساتھ پہلے ہدف کی ترتیب وار فہرست                                                                                                                                                                                                                                                                                                                                             |
| `weighted`          | ہر درخواست کے لیے ہدف کے وزن کے مطابق متناسب بے ترتیب انتخاب؛ دیگر اہداف متبادل بن جاتے ہیں (ذیل میں دیکھیں)                                                                                                                                                                                                                                                                               |
| `round-robin`       | اہداف کے درمیان ترتیب کے مطابق چکر؛ مستقل بیچز میں (پہلے سے طے شدہ طور پر ہر ہدف کے لیے 3 کامیابیاں؛ ذیل میں دیکھیں)                                                                                                                                                                                                                                                                       |
| `context-relay`     | ترجیحی ترتیب کے ساتھ اس وقت ہینڈ آف خلاصہ، جب گفتگو کسی دوسرے اکاؤنٹ پر منتقل ہو                                                                                                                                                                                                                                                                                                           |
| `fill-first`        | اگلے ہدف پر جانے سے پہلے ہر ہدف کا کوٹا مکمل کرنا                                                                                                                                                                                                                                                                                                                                          |
| `p2c`               | دو اہداف کا نمونہ لے کر زیادہ صحت مند اور تیز ہدف کو ترجیح دینا                                                                                                                                                                                                                                                                                                                            |
| `random`            | ہر درخواست کے لیے نیا Fisher-Yates شفل؛ مسلسل درخواستیں ایک ہی ہدف سے شروع ہو سکتی ہیں                                                                                                                                                                                                                                                                                                     |
| `least-used`        | اس کومبو میں سب سے کم ریکارڈ شدہ درخواستوں والے ہدف کا انتخاب (فی ماڈل + اکاؤنٹ)                                                                                                                                                                                                                                                                                                           |
| `cost-optimized`    | پہلے کیٹلاگ کی کم ترین ان پٹ-ٹوکن قیمت آزمانا؛ نامعلوم قیمتیں آخر میں (حتمی درخواست کی لاگت نہیں)                                                                                                                                                                                                                                                                                          |
| `reset-aware` ⭐    | باقی ماندہ سیشن اور ہفتہ وار کوٹے کے علاوہ ری سیٹ کی عجلت کو اسکور کرنا؛ تقریباً برابر نتائج کی صورت میں باری باری انتخاب                                                                                                                                                                                                                                                                  |
| `reset-window`      | ان اہداف کو ترجیح دینا جن کی کوٹے کی ونڈو سب سے پہلے ری سیٹ ہوتی ہے                                                                                                                                                                                                                                                                                                                        |
| `expiry-first`      | پہلے اس اکاؤنٹ کا کوٹا استعمال کرنا جو بصورتِ دیگر غیر استعمال شدہ حالت میں ختم ہو جائے گا — سب سے زیادہ باقی ماندہ کوٹا اور قریب ترین ری سیٹ کی آخری تاریخ والا اکاؤنٹ پہلے آتا ہے                                                                                                                                                                                                        |
| `headroom`          | سب سے زیادہ باقی ماندہ کوٹے کی گنجائش والے ہدف کا انتخاب                                                                                                                                                                                                                                                                                                                                   |
| `quota-weighted`    | کوٹے کی دستیابی اور زیرِ عمل لوڈ کے مطابق درخواستیں تقسیم کرنا؛ سیشن کی وابستگی برقرار رکھنا                                                                                                                                                                                                                                                                                               |
| `strict-random`     | ہر کومبو کے لیے شفل کیا گیا ڈیک: ہر ہدف کو دوبارہ شفل کرنے سے پہلے ایک بار استعمال کیا جاتا ہے؛ ایک سائیکل کا آخری ہدف اگلا سائیکل شروع نہیں کرتا                                                                                                                                                                                                                                          |
| `auto`              | آٹو کومبو اسکورنگ (16 عوامل) استعمال کریں — **تجویز کردہ**                                                                                                                                                                                                                                                                                                                                 |
| `lkgp`              | آخری معلوم کامیاب راستہ (آخری کامیاب فراہم کنندہ پر پن کرتا ہے، پھر قواعد پر واپس آتا ہے)                                                                                                                                                                                                                                                                                                  |
| `context-optimized` | پہلے سب سے بڑی معلوم کانٹیکسٹ ونڈو آزمائیں (حل شدہ ماڈل-صلاحیت حدود)                                                                                                                                                                                                                                                                                                                       |
| `cache-optimized`   | اس اہل کنکشن کو ترجیح دیں جس کے کیش میں پرامپٹ کا سابقہ موجود ہونے کا امکان ہو (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                   |
| `fusion` 🧬         | ماڈلز کے ایک پینل کو متوازی طور پر چلائیں، پھر ایک جج کے ذریعے ایک جواب تیار کریں (نیچے دیکھیں)                                                                                                                                                                                                                                                                                            |
| `pipeline`          | اہداف کو باری باری چلائیں، ہر مرحلے کے آؤٹ پٹ کو اگلے مرحلے کے اِن پٹ میں منتقل کرتے ہوئے؛ صرف آخری جواب واپس کیا جاتا ہے (#6396)                                                                                                                                                                                                                                                          |
| `jev`               | صارف کی درجہ بند ترجیحی فہرست؛ TypeSafe Jev طے کرتا ہے کہ اس درخواست کے لیے کون سی اندراجات چلیں گی۔ فاتح پہلے، دیگر منظور شدہ اہداف آپ کی ترتیب برقرار رکھتے ہیں۔ اختیاری اور معاوضہ شدہ: صرف اس وقت کال کی جاتی ہے جب `COMBO_JEV_STRATEGY_ENABLED` آن ہو (ڈیفالٹ آف)؛ ہر کال `api.typesafe.ai` کو محدود اقتباس بھیجتی ہے۔ دستیاب نہ ہونے کی صورت میں آپ کی ترتیب پر واپس آتا ہے (#15276) |

⭐ = v3.8.0 میں نیا · 🧬 = v3.8.36 میں نیا

`jev` حکمتِ عملی صرف اس وقت معاوضہ شدہ TypeSafe کالز کرتی ہے جب `COMBO_JEV_STRATEGY_ENABLED` فعال ہو۔
صرف محفوظ شدہ TypeSafe کلید اسے فعال نہیں کرتی۔ فلیگ آف ہونے پر، کومبو یہ کال کیے بغیر
آپریٹر کی ترتیب برقرار رکھتا ہے (`open-sse/services/combo/jevAsk.ts`)۔

### `weighted` کے معانی

`weighted` فی درخواست **متناسب بے ترتیب انتخاب** ہے
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`)، مساوی تقسیم کرنے والا طریقہ نہیں:

- ہر درخواست `weight / totalWeight` کے احتمال سے **ایک** مرحلہ منتخب کرتی ہے؛ باقی مراحل
  اس درخواست کے لیے فال بیک چین کے طور پر وزن کے نزولی انداز میں ترتیب دیے جاتے ہیں۔
- جس مرحلے کا وزن `0` ہو (یا موجود نہ ہو)، اسے اس وقت تک **کبھی منتخب نہیں کیا جاتا** جب تک کسی دوسرے مرحلے کا
  وزن > 0 ہو — یہ صرف منتخب مرحلے کے ناکام ہونے کے بعد فال بیک کے طور پر کام کر سکتا ہے۔ صرف اس وقت جب **تمام**
  وزن 0 ہوں، انتخاب یکساں ہو جاتا ہے۔
- جن مراحل کے تمام اہداف دستیاب نہ ہوں — فراہم کنندہ کا سرکٹ بریکر `OPEN`، کنکشن کول ڈاؤن، ماڈل لاک آؤٹ — انہیں انتخاب
  سے پہلے نکال دیا جاتا ہے (`open-sse/services/combo/targetResolution.ts`)، اس لیے ایک صحت مند مرحلہ عارضی طور پر ہر درخواست جیت سکتا ہے۔
- `stickyWeightedLimit` (کومبو کنفیگ، ڈیفالٹ `1` = آف) منتخب مرحلے کو دوبارہ انتخاب کرنے سے پہلے اتنی مسلسل کامیابیوں تک پن کرتا ہے۔

سخت گردش کے لیے `round-robin` استعمال کریں؛ `weighted` میں مساوی وزن شماریاتی — نہ کہ سخت — توازن فراہم کرتے ہیں۔

### ایجنٹک پائپ لائن موڈ

کم از کم دو ماڈلز والا `pipeline` کومبو
`config.agenticOrchestration.enabled` کے ذریعے پلانر/ایگزیکیوٹر روٹنگ اختیار کر سکتا ہے۔ پہلا ہدف پلاننگ اور حتمی جوابات کا ذمہ دار ہوتا ہے؛
دوسرا ہدف کلائنٹ کے مقامی ٹول کالز جاری کرتا ہے۔ OmniRoute درخواست کے پروٹوکول سے ٹول-نتیجے کے تسلسل کا پتا لگاتا ہے، پلانر سے پوچھتا ہے کہ
آیا ایک اور ٹول راؤنڈ درکار ہے، اور متحرک طور پر ایگزیکیوٹر یا پلانر کو کلائنٹ کے سامنے آنے والا حتمی مرحلہ بناتا ہے۔

اختیاری `config.agenticOrchestration.contextCompaction` ہر پلانر یا ایگزیکیوٹر ڈسپیچ سے پہلے الگ پے لوڈ بجٹ لاگو کرتا ہے۔ اسے واضح طور پر فعال کریں:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

یہ آپریٹر کے منتخب کردہ سیریلائزڈ JSON حروف کے بجٹ ہیں، ٹوکن کانٹیکسٹ ونڈوز یا upstream کی ضمانت شدہ حدود نہیں۔ درست ماڈل IDs ڈیفالٹ کو اووررائڈ کرتی ہیں۔
حد سے تجاوز ہونے پر، کمپیکشن یکساں ٹول تعریفیں ہٹا دیتا ہے، بڑے ٹول شواہد کو ڈائجسٹ کے ذریعے مختصر کرتا ہے، اور پرانے مکمل ہسٹری گروپس کو ہدف
تناسب کی جانب ہٹا دیتا ہے۔ یہ سسٹم/ڈیولپر ہدایات، تازہ ترین صارف درخواست، آخری ٹول راؤنڈ بشمول متوازی کالز/نتائج، اور Gemini کی ابتدائی
روٹنگ ہدایت برقرار رکھتا ہے۔ اعلیٰ سطح کی ہدایات اور ٹول سیٹنگز محفوظ رہتی ہیں۔ حذف شدہ ہسٹری کا ریکارڈ ایک omission marker میں درج کیا جاتا ہے؛
یہ معنوی خلاصہ نہیں بلکہ متعین طریقے سے کی جانے والی تراش خراش ہے۔ اگر پن کیا گیا کانٹیکسٹ اب بھی بجٹ سے زیادہ ہو تو ماڈل سے رابطہ کرنے سے
پہلے درخواست 413 واپس کرتی ہے۔ کمپیکشن غیر فعال ہونے یا حد سے نیچے ہونے پر درخواست بغیر تبدیلی کے آگے بھیج دی جاتی ہے۔

ٹول-نتیجہ کے تسلسل میں، جب دو مسلسل مکمل شدہ راؤنڈز میں وہی ٹول کالز بغیر کسی تبدیلی کے نتائج کے ساتھ دہرائی جائیں، یا دو مسلسل راؤنڈز میں ہر واضح طور پر نشان زد نتیجہ ناکام ہو، تو OmniRoute عمل درآمد بھی روک دیتا ہے۔ تبدیل شدہ نتائج بار بار کالز کی اجازت دیتے ہیں (مثلاً پولنگ)۔ یہ گارڈ نئی صارف درخواست پر ری سیٹ ہو جاتا ہے، متوازی کالز کو ایک راؤنڈ میں گروپ کرتا ہے، اور Anthropic، Chat Completions، Responses اور Gemini ہسٹریز کو سپورٹ کرتا ہے۔ پلانر کو وجہ موصول ہوتی ہے اور آخری جواب کی ذمہ داری اسی کی ہوتی ہے، خواہ وہ کسی اور ٹول راؤنڈ کی درخواست کرے۔

دوسرے ہدف کے بعد کے اضافی ماڈلز ترتیب وار executor بیک اَپس ہوتے ہیں۔ ناکام HTTP جواب یا ٹرانسپورٹ استثنا اگلے executor کی طرف بڑھتا ہے، جبکہ وہی planner فیصلہ اور native tools برقرار رہتے ہیں، لیکن اس executor کا اپنا step prompt اور حل شدہ connection استعمال ہوتا ہے۔ پہلا کامیاب جواب بغیر تبدیلی کے واپس کیا جاتا ہے، بشمول SSE اسٹریمنگ؛ کامیاب اسٹریم شروع ہونے کے بعد کی ناکامیاں یہاں دوبارہ کوشش نہیں کی جا سکتیں۔ اگر تمام executors ناکام ہو جائیں تو آخری ناکامی واپس کی جاتی ہے۔ کلائنٹ کا abort ڈسپیچ روک دیتا ہے۔

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

executor ایک جواب میں متعدد آزاد کالز جاری کر سکتا ہے۔ منحصر کالز بعد کے کلائنٹ ٹول-نتیجہ turns میں ہینڈل کی جاتی ہیں، جبکہ planner ہر نتیجے کا جائزہ لیتا ہے۔
`maxToolRounds` کی ڈیفالٹ قدر `8` ہے اور یہ `1`–`32` قبول کرتا ہے؛ حد تک پہنچنے پر planner کو دستیاب بہترین آخری جواب تیار کرنا ہوگا۔ اندرونی planner فیصلے بفر کیے جاتے ہیں، جبکہ منتخب کردہ کلائنٹ کو دکھایا جانے والا جواب اصل اسٹریمنگ ترجیح برقرار رکھتا ہے۔

### `round-robin` sticky بیچ اور اکاؤنٹ توسیع

Round-robin بیچ کی صورت میں کام کرتا ہے، ہر قدم کے لیے ایک درخواست کی صورت میں نہیں:

- `stickyRoundRobinLimit` (combo config، پھر `comboStickyRoundRobinLimit`، پھر `settings.stickyRoundRobinLimit`، ڈیفالٹ **3**) اتنی مسلسل کامیاب درخواستوں تک وہی ہدف برقرار رکھتا ہے، پھر گردش کرتا ہے۔ ایک درخواست کے بعد گردش کے لیے combo override کو `1` پر سیٹ کریں۔ combo editor مؤثر قدر اور اس کی ماخذ layer دکھاتا ہے۔
- `connectionAwareExpansion` (combo config، پھر settings، ڈیفالٹ **false**) گردش سے پہلے ہر provider-level step کو فی اکاؤنٹ targets میں پھیلاتا ہے۔ Group-B strategies (priority، weighted، round-robin، random، p2c، least-used، cost-optimized، lkgp، fill-first، strict-random، context-optimized، cache-optimized، context-relay، fusion، pipeline، jev) اس کے فعال ہونے تک provider-level view برقرار رکھتی ہیں۔ combo editor inherit / on / off فراہم کرتا ہے؛ inherit عالمی ڈیفالٹ (off) استعمال کرتا ہے۔
- Prompt-cache locality routing (`promptCacheAffinityEnabled`، ڈیفالٹ **true**) pinned connections کو اس طرح دوبارہ ترتیب دیتی ہے کہ مطابقت رکھنے والی cache keys ایک ہی اکاؤنٹ پر رہیں۔ یہ pinned فی-اکاؤنٹ steps کے درمیان round-robin اور weighted گردش پر فوقیت رکھتی ہے۔ اگر سخت گردش درکار ہو تو اسے Settings → Combo defaults میں بند کریں۔ فی-combo override موجود نہیں ہے۔

ایک ماڈل پر متعدد اکاؤنٹس کی گردش کے لیے تین pinned `connectionId`s کے بجائے **ایک dynamic-account step** (خالی
`connectionId`، پورا pool) اور sticky limit `1` کو ترجیح دیں۔
Pinned steps اور affinity، RR counter کے آگے بڑھنے کے باوجود، ایک ہی اکاؤنٹ پر مرکوز ہو جاتے ہیں۔

### Reasoning holdback (اختیاری)

ڈیفالٹ طور پر combo اس وقت streaming target کو commit کر دیتا ہے جب اس کے پہلے event میں reasoning شامل ہو۔
جو target کچھ دیر reasoning کرتا رہے اور پھر منقطع ہو جائے، وہ اسٹریm پہلے ہی commit کر چکا ہوتا ہے، اس لیے combo صاف طور پر fail over نہیں کر سکتا۔ holdback اس خلا کو ان combos کے لیے پُر کرتا ہے جو اسے طلب کریں:

- اس کے لیے feature flag `COMBO_REASONING_HOLDBACK_ENABLED` (ڈیفالٹ **off**) اور combo کی **اپنی** config میں
  `retainReasoningBeforeAnswer: true` درکار ہے۔ Settings → Combo
  defaults اسے کبھی فعال نہیں کرتے۔
- دائرہ کار: ایک streaming، single-choice Chat Completions request، جس میں plain-text history ہو (tools،
  tool results یا media نہ ہوں)، کوئی bound session یا pinned model نہ ہو، اور sequential dispatch ہو
  (hedging یا protected priority target نہ ہو)۔ باقی ہر صورت آج کا رویہ برقرار رکھتی ہے۔ یہ per-target first-output gate کے اندر چلتا ہے، اس لیے per-target timeout بھی `0` سے زیادہ ہونا چاہیے: timeout غیر فعال ہونے پر holdback لاگو نہیں ہوتا (reasoning حسبِ معمول stream ہوتی ہے) اور runner ایسی warning log کرتا ہے جس میں target کا نام شامل ہوتا ہے۔
- جب تک target صرف reasoning، role events یا comments بھیجتا ہے، اسٹریm روک کر رکھا جاتا ہے۔ پہلا answer token، tool call، refusal، finish reason یا غیر شناخت شدہ frame اسے commit کر دیتا ہے، اور روکے گئے ہر byte کو کلائنٹ تک ایک بار، اسی ترتیب سے پہنچایا جاتا ہے۔ زیادہ سے زیادہ **64 KiB** روکا جاتا ہے، اور target کا باقی first-output budget بدستور لاگو رہتا ہے۔
- اگر target reasoning کے دوران منقطع ہو جائے، timeout ہو جائے یا cap سے تجاوز کرے، تو combo اگلے target کی طرف منتقل ہو جاتا ہے۔ صرف cut یا timeout ہی draft چھوڑتے ہیں؛ overflow کبھی اسے آگے نہیں بھیجتا۔ draft صرف ایسے target کو آگے بھیجا جاتا ہے جس کا provider combo کے `reasoningCheckpointProviders` میں درج ہو، اور اسے ابتدائی system message میں غیر معتبر JSON data کے طور پر شامل کیا جاتا ہے، جبکہ credential جیسی strings کو redacted رکھا جاتا ہے۔ جو target درج نہ ہو، یا ایسی request جو tools کال کر سکتی ہو، اسے اصل body ملتی ہے۔ Signed، encrypted یا hidden reasoning کبھی draft کا حصہ نہیں بنتی۔
- draft صرف request کے دوران memory میں رہتا ہے۔ اسے کبھی log نہیں کیا جاتا، اور اسے آگے بھیجنے والا dispatch no-log request کی طرح ہینڈل ہوتا ہے: کوئی call log، pipeline capture یا retained request payload اس body کو محفوظ نہیں رکھتا جو اسے لے کر جاتی ہے (usage counters اور outcomes پھر بھی ریکارڈ کیے جاتے ہیں)۔

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### منقطع شدہ اسٹریm دوبارہ جاری کرنا (اختیاری)

اوپر بیان کردہ holdback reasoning کے دوران ہونے والی منقطع صورت کو ہینڈل کرتا ہے۔ کلائنٹ تک جواب کا کچھ حصہ پہنچنے کے بعد ہونے والی منقطع صورت مختلف معاملہ ہے: combo اسے اگلے target پر دوبارہ جاری کر سکتا ہے۔

- اس کے لیے feature flag `COMBO_STREAM_CHECKPOINT_ENABLED` (بطور ڈیفالٹ **off**)، کومبو کی **اپنی** config میں `resumeStreamFromCheckpoint: true` اور غیر خالی `reasoningCheckpointProviders` درکار ہیں؛ صرف درج شدہ provider میں سے کسی ایک کا بعد والا target ہی takeover کر سکتا ہے۔ اسے `retainReasoningBeforeAnswer` کی ضرورت نہیں ہے۔
- دائرہ وہی ہے جو holdback کا ہے (streaming، single-choice Chat Completions، plain-text history، کوئی bound session یا pinned model نہیں، sequential dispatch)۔
- ہر cut کے لیے ایک replacement، جو معمول کے gates سے منظور شدہ ہو، `maxGlobalAttempts` کی ایک slot استعمال کرتا ہے۔ اسے delivered text سے ایک exact anchor کو echo کرنا ضروری ہے؛ اس کے بعد client کو صرف وہی مواد موصول ہوتا ہے جو اس anchor کے بعد آتا ہے۔ matching anchor نہ ملنے یا کسی بھی failure کی صورت میں client اپنا prefix برقرار رکھتا ہے اور اسے original failure موصول ہوتی ہے۔

تفصیلات، حدود اور اسی target کے continuation پر ترجیح:
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in)۔

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## فیوژن حکمتِ عملی

`fusion` وہ واحد حکمتِ عملی ہے جو کسی ایک ہدف کو منتخب **نہیں** کرتی۔ یہ پرامپٹ کو
**ہر پینل ماڈل کو متوازی طور پر** بھیجتی ہے، پھر ایک قابلِ تشکیل **جج ماڈل** پینل کے
تمام جوابات سے ایک حتمی جواب مرتب کرتا ہے۔ اسے اپ اسٹریم `decolua/9router`
(OpenRouter کے Fusion ڈیزائن) سے پورٹ کیا گیا ہے؛ نفاذ `open-sse/services/fusion.ts` میں ہے۔

یہ کیسے کام کرتی ہے:

0. **ٹول والی درخواست کا بائی پاس** — ایسی درخواست جس میں ایک غیر خالی `tools` ارے ہو اور
   `tool_choice` کو واضح طور پر `"none"` مقرر نہ کیا گیا ہو، پینل کو مکمل طور پر چھوڑ دیتی ہے:
   یہ `tools`/`tool_choice` کو بغیر تبدیلی کے براہِ راست ایک ماڈل (تشکیل کردہ جج، یا `panel[0]`)
   کی طرف بھیجی جاتی ہے۔ پینل اراکین کو ٹولز تک رسائی حاصل نہیں ہوتی اور جج کی
   ترکیبی ہدایت ٹول کال پیدا کرنے کی حوصلہ شکنی کرتی ہے، اس لیے ایجنٹ پر مبنی/ٹول کال کرنے والے کلائنٹس
   کو ترکیب شدہ نثر کے بجائے حقیقی ٹول کال کا فیصلہ ملتا ہے (#6771)۔
1. **فین آؤٹ** (صرف ٹول کے بغیر درخواستوں کے لیے) — پرامپٹ کو ایک ہی وقت میں ہر پینل
   ماڈل کو بھیجا جاتا ہے، ٹولز ہٹا کر نان اسٹریمنگ کو لازمی بنایا جاتا ہے (جج کو ترکیب کے لیے
   مکمل نثر درکار ہوتی ہے)۔
2. **کورم-گریس کلیکشن** — جیسے ہی `minPanel` جوابات موصول ہوتے ہیں، پیچھے رہ جانے والوں کے لیے
   ایک مختصر گریس ٹائمر شروع ہو جاتا ہے، پھر جو کچھ جمع ہو چکا ہو اس کے ساتھ فیوژن آگے بڑھتا ہے۔
   یہ وال ٹائم پر سب سے سست ماڈل کے جرمانے کو محدود کرتا ہے، جبکہ ایک سخت ٹائم آؤٹ حتمی حد مقرر کرتا ہے۔
3. **جج کی ترکیب** — پینل کے جوابات کو گمنام بنایا جاتا ہے (`Source 1`، `Source 2`، … — تاکہ
   جج ماڈل کے برانڈ کے بجائے مواد کی اہمیت پر غور کرے) اور جج کو دے دیا جاتا ہے، جو
   اتفاقِ رائے / تضادات / جزوی احاطے / منفرد بصیرتوں / نظر انداز پہلوؤں کا تجزیہ کرتا ہے، پھر
   **ایک** مستند جواب لکھتا ہے۔ جج کال کلائنٹ کا اصل
   `stream` فلیگ + ٹولز برقرار رکھتی ہے، اس لیے اسٹریمنگ اور ڈاؤن اسٹریم ٹول کا استعمال بدستور کام کرتے ہیں۔
4. **بتدریج تنزل** — پینل کے 0 جوابات → `503`؛ صرف 1 جواب باقی بچے → وہ جواب
   براہِ راست واپس کر دیا جاتا ہے (ترکیب کرنے کے لیے کچھ نہیں)؛ ایک ماڈل والا پینل براہِ راست جواب دیتا ہے۔

پینل کا کوئی رکن `combo-ref` مرحلہ بھی ہو سکتا ہے (`{kind: "combo-ref", comboName: "..."}`) جو
کسی دوسرے کومبو کا حوالہ دیتا ہے — اسے **ایک بلیک باکس پینل آواز** کے طور پر حل کیا جاتا ہے (حوالہ دیے گئے
کومبو میں مکمل تکراری ڈسپیچ، نہ کہ اس کومبو کے اپنے اہداف کا فین آؤٹ)، اور اس میں وہی گہرائی/چکر کا تحفظ
استعمال ہوتا ہے جو پہلے سے ہر دوسری combo-ref استعمال کرنے والی حکمتِ عملی میں موجود ہے (#6764)۔

### تشکیل

کومبو کے `config` بلاب میں تشکیل کیا جاتا ہے (کسی اسکیما مائیگریشن کی ضرورت نہیں — یہ موجودہ
`combos` ٹیبل کو دوبارہ استعمال کرتا ہے):

| فیلڈ                                     | قسم      | ڈیفالٹ         | مقصد                                                                         |
| :--------------------------------------- | :------- | :------------- | :--------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | پہلا پینل ماڈل | حتمی جواب کی ترکیب کرنے والا ماڈل                                            |
| `config.fusionTuning.minPanel`           | `number` | `2`            | گریس ٹائمر شروع ہونے سے پہلے درکار کامیاب جوابات (`[2, panelSize]` تک محدود) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`         | کورم پورا ہونے کے بعد پیچھے رہ جانے والوں کا کتنی دیر انتظار کیا جائے        |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`        | حتمی مطلق حد، تاکہ ایک معلق ماڈل درخواست کو روک نہ سکے                       |

ڈیفالٹس `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`) میں موجود ہیں۔

### مثال

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

پھر اسے کسی بھی کومبو کی طرح کال کریں: `{"model":"fusion-panel","messages":[...]}`۔

## ورچوئل آٹو-کومبو فیکٹری

Auto Combo انجن کو پہلے سے متعین combos کی ضرورت نہیں ہوتی۔ اس کے بجائے، `open-sse/services/autoCombo/virtualFactory.ts` فوری طور پر امیدوار بناتا ہے:

1. `getProviderConnections({ isActive: true })` حاصل کرتا ہے (تمام فعال connections)
2. ان connections تک محدود کرتا ہے جن کے credentials درست ہوں (API key یا `hasUsableOAuthToken()` کے ذریعے غیر زائد المیعاد OAuth token)
3. ماڈل کی دستیابی + قیمتوں کے لیے `getProviderRegistry()` سے تقابل کرتا ہے
4. ہر tuple `(provider, model, connection)` کے لیے ایک `VirtualAutoComboCandidate` بناتا ہے
5. dispatch ہدف کے طور پر `connection.defaultModel` (یا registry کا پہلا ماڈل) منتخب کرتا ہے
6. 16 عوامل والے `scorePool()` اور variant کے weight pack کے ذریعے ہر امیدوار کو اسکور کرتا ہے
7. `handleComboChat()` کے لیے نتیجے میں بننے والا in-memory `AutoComboConfig` واپس کرتا ہے — اسے کبھی DB میں محفوظ نہیں کیا جاتا

اس کا مطلب ہے کہ **`auto/*` فعال رکھنے والا نیا provider شامل کرنے سے امیدواروں کا pool خودکار طور پر وسیع ہو جاتا ہے** — combo میں دستی ترمیم کی ضرورت نہیں ہوتی۔ ورچوئل combo ہر درخواست پر دوبارہ بنایا جاتا ہے، اس لیے نئے شامل کیے گئے یا دوبارہ صحت مند ہونے والے connections فوراً شامل کر لیے جاتے ہیں۔

## خودکار بحالی

- **عارضی اخراج**: اسکور < 0.2 → 5 منٹ کے لیے خارج (تدریجی backoff، زیادہ سے زیادہ 30 منٹ)
- **Circuit breaker سے آگاہی**: OPEN → خودکار طور پر خارج؛ HALF_OPEN → آزمائشی درخواستیں
- **حادثاتی صورتِ حال کا موڈ**: >50% OPEN → exploration غیر فعال، استحکام زیادہ سے زیادہ
- **Cooldown بحالی**: اخراج کے بعد پہلی درخواست کم timeout کے ساتھ ایک "probe" ہوتی ہے

## Bandit Exploration

5% درخواستیں (قابلِ ترتیب) exploration کے لیے بے ترتیب providers کو بھیجی جاتی ہیں۔ حادثاتی صورتِ حال کے موڈ میں یہ غیر فعال ہوتا ہے۔

## API

**`POST /api/combos/auto` کے لیے کوئی مخصوص اینڈ پوائنٹ موجود نہیں ہے** — Auto-Combo کو دو طریقوں سے استعمال کیا جاتا ہے:

1. **صفر کنفیگریشن (تجویز کردہ):** `model: "auto"` یا `model: "auto/<variant>"` کے ساتھ کوئی بھی چیٹ کمپلیشن درخواست بھیجیں۔ ورچوئل فیکٹری ہر درخواست کے لیے کومبو بناتی ہے — کسی مستقل ذخیرے یا API کالز کی ضرورت نہیں۔

2. **`strategy: "auto"` کے ساتھ محفوظ کومبو:** `POST /api/combos` کے ذریعے ایک عام کومبو بنائیں اور `strategy: "auto"` کے ساتھ `config.auto.weights` / `config.auto.candidatePool` سیٹ کریں۔ یہی اسکورنگ انجن استعمال ہوتا ہے؛ کومبو `combos` میں محفوظ کیا جاتا ہے اور ID کے ذریعے دوبارہ استعمال کیا جا سکتا ہے۔

دریافت کے لیے `GET /api/combos/auto` ہر ویریئنٹ کو اس کے حل شدہ امیدوار پول کے ساتھ، نیز `context_length` / `max_output_tokens` کے ساتھ فہرست کرتا ہے — یہ امیدوار پول کی ونڈوز میں سے MAX ہوتا ہے۔ کلائنٹس (مثلاً opencode پلگ اِن) کو ان اقدار کی تشہیر `0` کے بجائے کرنی چاہیے: صفر کانٹیکسٹ opencode کی خودکار کمپیکشن کو مکمل طور پر غیر فعال کر دیتا ہے، جس سے سیشن اس وقت تک بڑھتے رہتے ہیں جب تک گیٹ وے کی ہسٹری پرج کانٹیکسٹ کو ختم نہ کر دے۔ MAX کی تشہیر محفوظ ہے کیونکہ auto-combo کانٹیکسٹ پری فلٹر بڑے ونڈو والے امیدواروں کو زیادہ حجم والی درخواستیں بھیجتا ہے۔

```bash
# صفر کنفیگریشن کا استعمال (کومبو بنائے بغیر)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# عام combos اینڈ پوائنٹ کے ذریعے محفوظ شدہ خودکار کومبو
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### خودکار راؤٹر کی حکمت عملیاں

محفوظ شدہ `strategy: "auto"` کومبو `config.routerStrategy` (یا پرانے
`config.auto.routerStrategy`) کو درج ذیل میں سے کسی ایک پر سیٹ کر سکتے ہیں:

- `rules` — پہلے سے طے شدہ وزنی اسکورنگ
- `score` — سب سے زیادہ کنفیگر کردہ وزنی اسکور منتخب کرتا ہے۔ مکمل یکسانیت کی صورت میں کنفیگر کردہ امیدواروں کی ترتیب برقرار رہتی ہے؛ موجودہ `explorationRate` مکمل درجہ بند پول سے نمونہ لیتا ہے۔
- `cost` / `eco` — سب سے سستا صحت مند فراہم کنندہ
- `latency` / `fast` — قابلِ اعتماد ہونے کی سزا کے ساتھ سب سے کم p95 لیٹنسی
- `sla-aware` / `sla` — ایسے امیدواروں کو ترجیح دیتا ہے جو p95 لیٹنسی، خرابی کی شرح، اور اختیاری لاگت کے SLOs پر پورا اترتے ہوں
- `lkgp` — آخری معلوم اچھے فراہم کنندہ کو پہلے رکھتا ہے
- `nadir` — [Nadir](https://getnadir.com) کی فیصلہ API سے پوچھتا ہے کہ پول میں سے کس ماڈل کو پرامپٹ کی ضرورت ہے؛ اختیاری، ناکامی کی صورت میں `rules` پر واپس آتا ہے
- `decision` — کنفیگر کردہ فیصلہ کنندہ (TypeSafe System One، آپ کا اپنا فیصلہ URL، یا کومبو کے اپنے ماڈلز میں سے کوئی ایک) سے پوچھتا ہے کہ پول میں سے کون سا ماڈل درخواست کے لیے موزوں ہے؛ پہلے سے طے شدہ طور پر غیر فعال `COMBO_DECISION_ROUTER_ENABLED` فلیگ کے پیچھے، ناکامی کی صورت میں `rules` پر واپس آتا ہے

### راؤٹر کی حکمت عملیوں کی تفصیل

auto-combo انجن 7 قابلِ توسیع **RouterStrategy** نفاذات فراہم کرتا ہے جنہیں
آپ `config.routerStrategy` (یا پرانے `config.auto.routerStrategy`) کے ذریعے تبدیل کر سکتے ہیں۔
ہر حکمت عملی `RoutingContext` (ٹاسک کی قسم، ٹول/ویژن اشارے، ٹوکن کا تخمینہ، اختیاری SLA پالیسی، اختیاری آخری معلوم اچھا فراہم کنندہ) کی بنیاد پر امیدوار پول سے ایک فراہم کنندہ منتخب کرتی ہے۔

#### 1. `rules` (پہلے سے طے شدہ) — 16 عوامل پر مبنی وزنی اسکورنگ

موجودہ اسکورنگ انجن کو ریپ کرتا ہے۔ `OPEN` سرکٹ بریکر والے امیدواروں کو خارج کرتا ہے،
پھر موجودہ ٹاسک کی قسم اور `getTaskFitness()` کے ساتھ `scorePool()` چلاتا ہے،
اور سب سے زیادہ اسکور والے فراہم کنندہ کو منتخب کرتا ہے۔

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**استعمال کب کریں**: پہلے سے طے شدہ انتخاب۔ جب آپ تمام اشاروں کے درمیان متوازن سمجھوتا چاہتے ہوں۔

**عرف**: `rules` (کوئی عرف نہیں)

---

#### 2. `cost` / `eco` — سب سے سستا صحت مند فراہم کنندہ

امیدوار پول کو `costPer1MTokens` کے لحاظ سے (صعودی ترتیب میں) ترتیب دیتا ہے اور سب سے سستا فراہم کنندہ منتخب کرتا ہے۔
پہلے `OPEN` امیدواروں کو خارج کرتا ہے۔

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**استعمال کب کریں**: لاگت کے لحاظ سے حساس ورک لوڈز، بیچ پروسیسنگ، یا بیک گراؤنڈ جابز کے لیے۔

**عرف**: `cost`، `eco`

---

#### 3. `latency` / `fast` — قابلِ اعتماد ہونے کی سزا کے ساتھ سب سے کم p95 لیٹنسی

`p95LatencyMs + (errorRate * 1000)` کے لحاظ سے ترتیب دیتا ہے۔ خرابی کی شرح کی سزا
غیر قابلِ اعتماد فراہم کنندگان کو کم درجہ دیتی ہے، چاہے ان کی عمومی لیٹنسی کم ہی کیوں نہ ہو۔

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**استعمال کب کریں**: لیٹنسی کے لحاظ سے حساس ورک لوڈز، مثلاً حقیقی وقت کی چیٹ، آٹو کمپلیٹ، یا
انٹرایکٹو کوڈنگ اسسٹنٹس کے لیے۔

**عرف**: `latency`، `fast`

---

#### 4. `sla-aware` / `sla` — لیٹنسی/خرابی/لاگت کے SLO کی تعمیل

ہر امیدوار کو اس بنیاد پر اسکور کرتا ہے کہ وہ کنفیگر کردہ SLO پالیسی پر کس حد تک پورا اترتا ہے:

| عنصر             | وزن | فارمولا                                           |
| ---------------- | --- | ------------------------------------------------- |
| تاخیر کا اسکور   | 35% | `threshold / max(value, ε)`                       |
| خرابی کا اسکور   | 35% | `threshold / max(value, ε)`                       |
| صحت کا اسکور     | 15% | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| لاگت کا اسکور    | 10% | `threshold / max(value, ε)` یا معکوس نارملائزڈ    |
| استحکام کا اسکور | 5%  | تاخیر کے معیاری انحراف کی معکوس نارملائزیشن       |

جب `hardConstraints: true` ہو، تو امیدواروں کو بنیادی طور پر **خلاف ورزی کے اسکور**
(وہ کسی بھی SLO سے کتنی حد تک تجاوز کرتے ہیں) کے لحاظ سے، پھر مرکب اسکور کے لحاظ سے ترتیب دیا جاتا ہے۔ بصورتِ دیگر صرف
مرکب اسکور استعمال ہوتا ہے۔

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... ہر امیدوار کو پالیسی کے مقابل اسکور کرتا ہے: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA فیلڈز** (کومبو کنفیگ پر سیٹ کیے جاتے ہیں):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**استعمال کب کریں**: سخت تاخیر، خرابی کی شرح، یا لاگت کے بجٹ والی پروڈکشن ورک لوڈز کے لیے۔

**عرفیات**: `sla-aware`, `sla`

---

#### 5. `lkgp` — آخری معلوم اچھا فراہم کنندہ پہلے

پہلے **آخری معلوم اچھے فراہم کنندہ** (اگر سیٹ ہو) کو آزماتا ہے، پھر
`rules` حکمتِ عملی پر واپس آتا ہے۔ سیشن کی مستقل وابستگی کے لیے مفید ہے — ایک ہی فراہم کنندہ
گفتگو میں آنے والی درخواستوں کو سنبھالتا ہے۔

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // rules حکمتِ عملی پر واپس آتا ہے
    return getStrategy("rules").select(pool, context);
  }
}
```

**استعمال کب کریں**: متعدد مرحلوں والی گفتگو کے لیے جہاں آپ چاہتے ہیں کہ ایک ہی فراہم کنندہ
آنے والی درخواستوں کو سنبھالے (مثلاً کیشنگ، سیاق و سباق کے تسلسل، یا قیمتوں کے یکساں رہنے کے لیے)۔

**عرف**: `lkgp` (کوئی عرف نہیں)

---

#### 6. `nadir` — Nadir کے ذریعے پرامپٹ سے آگاہ ماڈل کا انتخاب

اوپر بیان کردہ ہر حکمتِ عملی امیدواروں کو اپنی ٹیلی میٹری کے ذریعے درجہ دیتی ہے؛ ان میں سے کوئی بھی
درخواست نہیں پڑھتی۔ `nadir` آخری صارف کی باری اور پول کے ماڈل آئی ڈیز کو
[Nadir](https://getnadir.com) کے فیصلہ API (`POST /v1/bucket`) کو بھیجتا ہے اور ماڈل کی طرف
روٹ کرتا ہے جسے Nadir اس فہرست سے منتخب کرتا ہے (`simple` → سب سے سستا قابل ماڈل، `complex` → سب سے
جدید ماڈل)۔ اس ماڈل کو فراہم کرنے والا کنکشن اب بھی `rules` کے ذریعے منتخب کیا جاتا ہے، اس لیے کوٹا،
صحت اور لاگت اب بھی یہ طے کرتے ہیں کہ کون سا اکاؤنٹ استعمال ہوگا۔

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` اور `OMNIROUTE_NADIR_BASE_URL` ان دونوں
اسٹرنگز کے لیے ماحول سے متبادل اقدار ہیں۔ خود میزبانی والے Nadir کے لیے صرف `baseUrl`
درکار ہے (آخر میں `/v1` قابلِ قبول ہے)۔ کلید کے بغیر کالز Nadir کے گمنام درجے پر پہنچتی ہیں،
جس پر فی IP شرح کی حد عائد ہے۔ کلید کے ساتھ
([ایک بنائیں](https://app.getnadir.com/dashboard/api-keys))، ہر فیصلہ آپ کے Nadir ڈیش بورڈ میں
لاگ کیا جاتا ہے۔ مکمل سیٹ اپ اور تصدیق:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/)۔

باہر جانے والی معلومات: آخری صارف کے پیغام کا متن (پہلے 16k حروف)، امیدوار
ماڈل آئی ڈیز، اور `source: "omniroute"` چینل ٹیگ۔ کوئی سسٹم پرامپٹ، تاریخچہ، ٹولز یا
ہیڈرز شامل نہیں ہوتے۔

ناکامی کا رویہ fail-open ہے: ٹائم آؤٹ (بطور ڈیفالٹ 2000 ms)، non-2xx، ناقابلِ رسائی
میزبان، غلط ساخت والا جواب، یا پول سے باہر کا انتخاب `rules`
کے فیصلے پر حل ہوتا ہے اور وجہ کے شروع میں `NadirStrategy: fallback (…)` شامل کیا جاتا ہے۔ ناکام کال کے بعد
حکمتِ عملی 30 سیکنڈ تک نیٹ ورک کو چھوڑ دیتی ہے، لہٰذا کسی تعطل کی صورت میں ہر درخواست کے بجائے
ہر 30 سیکنڈ میں ایک ٹائم آؤٹ کی لاگت آتی ہے۔ روٹنگ ایونٹس میں
`strategy: "nadir"` صرف اسی وقت رپورٹ ہوتا ہے جب Nadir نے حقیقتاً انتخاب کیا ہو۔

**استعمال کب کریں**: مختلف دشواری والی ٹریفک کے لیے، ایسے پول پر جس میں ماڈل کے مختلف درجات شامل ہوں (ایک چھوٹا، ایک درمیانہ
اور ایک جدید ترین ماڈل)، جہاں ہمیشہ جدید ترین ماڈل استعمال کرنے کی لاگت آپ کم کرنا چاہتے ہوں۔

**عرف**: `nadir` (کوئی عرف نہیں)

---

#### 7. `decision` — قابلِ توسیع فیصلہ کنندہ ماڈل منتخب کرتا ہے

`decision` ایک **فیصلہ کنندہ** سے پوچھتا ہے کہ پول میں موجود کون سا ماڈل درخواست کے لیے موزوں ہے، پھر پول کو
اسی ماڈل تک محدود کر دیتا ہے اور `rules` کو کنکشن منتخب کرنے دیتا ہے (کوٹا، صحت اور لاگت اب بھی اکاؤنٹ
منتخب کرتے ہیں)۔ فیصلہ کنندہ کومبو کے decision بلاک میں سیٹ کیا جاتا ہے — `config.decision`
جب روٹر کے اختیارات `config` کے اوپری حصے میں ہوں (جو ڈیش بورڈ لکھتا ہے)، یا
`config.auto.decision` میں، `config.auto.routerStrategy` کے ساتھ:

| `decider`     | کون جواب دیتا ہے                                                                                                 | درکار چیزیں                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`)، ڈیفالٹ ماڈل `jev-latest`                      | ایک `typesafe` کنکشن یا env key                 |
| `http`        | `baseUrl` پر آپ کا اپنا decider: `wire: "systemone"` (`{baseUrl}/v1/systemone`) یا `"openai-chat"` (چیٹ تکمیلیں) | `baseUrl` + `model`؛ کلید اختیاری               |
| `combo-model` | آپ کے provider models میں سے ایک، fusion judge کی طرح عمل کے اندر کال کیا جاتا ہے                                | `model` بطور `provider/model` (کوئی combo نہیں) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

فیلڈز (محفوظ کرتے وقت اور پھر درخواست کے وقت سخت schema سے توثیق کیے جاتے ہیں):

- `decider` — `systemone`، `http` یا `combo-model`۔
- `model` — TypeSafe model، آپ کے URL پر موجود decision model، یا
  combo-model کال کا `provider/model` (زیادہ سے زیادہ 200 حروف)۔
- `baseUrl` — صرف `http`: زیادہ سے زیادہ 500 حروف کا `http(s)` URL، جس میں credentials،
  query یا fragment شامل نہ ہو۔ اس OmniRoute کی طرف اشارہ کرنے والا URL
  (loopback + `PORT`) مسترد کر دیا جاتا ہے۔
- `wire` — صرف `http`: `systemone` (ڈیفالٹ) یا `openai-chat`۔
- `connectionId` — وہ محفوظ شدہ connection جس کی key استعمال کی جاتی ہے (صرف calling API
  key کے مجاز connections میں)۔ اس کے بغیر، `systemone` ایک `typesafe` connection پڑھتا ہے
  اور ہر network decider `OMNIROUTE_DECISION_API_KEY` پر واپس آ جاتا ہے۔ `apiKey` فیلڈ
  موجود نہیں: combo میں key کبھی محفوظ نہیں کی جاتی۔
- `timeoutMs` — عدد صحیح، 100–5000، ڈیفالٹ 2000۔
- `minConfidence` — 0–1؛ کم confidence والا جواب `rules` پر واپس آ جاتا ہے (جو decider
  confidence رپورٹ نہ کرے اسے 0 شمار کیا جاتا ہے)۔
- `descriptions` — زیادہ سے زیادہ 50 اندراجات (key زیادہ سے زیادہ 300، متن زیادہ سے زیادہ 1000 حروف)،
  جن کی keys model id یا `provider/model` ہوتی ہیں؛ غیر مقرر اندراجات کو لاگت کی درجہ بندی
  پر مبنی خودکار description ملتی ہے۔

**فلیگ۔** `COMBO_DECISION_ROUTER_ENABLED` (ڈیفالٹ `false`) ہر decider کو فعال یا غیر فعال کرتا ہے۔ جب یہ
بند ہو، تو `decision` combo کوئی credential نہیں پڑھتا، کوئی کال نہیں کرتا اور `rules` کے ساتھ
روٹنگ کرتا ہے؛ لاگ میں `fallback (disabled)` لکھا جاتا ہے۔ صرف محفوظ شدہ key اسے کبھی فعال نہیں کرتی۔
decision block کے بغیر combos پر اس کا کوئی اثر نہیں ہوتا۔

**باکس سے باہر کیا جاتا ہے۔** صرف آخری user message کا متن (زیادہ سے زیادہ 8000 حروف؛
chat/Claude `messages` یا Responses `input`) اور model ids کا menu، ان کی descriptions سمیت، بھیجا جاتا ہے۔
system prompt، Responses `instructions`، tools، history، headers یا account data کبھی نہیں بھیجے جاتے۔
Network calls provider outbound guard کے ذریعے جاتی ہیں، جن میں retries، redirects نہیں ہوتے اور
response کی حد 64 KB ہے۔ `combo-model` کال non-streaming، tool-free،
`temperature: 0` اور 256-token budget کے ساتھ ہوتی ہے؛ decision call کے اندر شروع ہونے والی decision
مسترد کر دی جاتی ہے۔

**ناکامی کا رویہ** fail-open ہے: کوئی بھی ناکامی `rules` decision پر resolve ہوتی ہے، اور
reason `decision(<decider>): fallback (<reason>)` کے طور پر پڑھا جاتا ہے، جہاں `<reason>` میں سے ایک
`disabled`، `not_configured`، `missing_credential`، `timeout`، `http_error`،
`invalid_response`، `out_of_menu`، `refused`، `cooldown`، `network_error`، `recursion`،
`low_confidence`، `single_option` یا `no_user_text` ہوتا ہے۔ timeout، HTTP error یا network error کے بعد
endpoint کو 30 سیکنڈ کے لیے چھوڑ دیا جاتا ہے۔ کامیاب انتخاب
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)` کے طور پر پڑھا جاتا ہے۔
کوئی URL، key، prompt یا upstream body لاگ تک نہیں پہنچتی۔

جب router strategy `decision` ہو تو combo builder یہ فیلڈز دکھاتا ہے، جن میں خودکار طور پر تیار کردہ
descriptions placeholders کے طور پر شامل ہوتی ہیں، اور **Test decision** بٹن موجود ہوتا ہے جو
غیر محفوظ settings کے ساتھ ایک مرتبہ `POST /api/combos/decision-preview` کو کال کرتا ہے
(اسی flag کے تابع)۔

**کب استعمال کریں**: ایسی mixed-difficulty traffic کے لیے جہاں آپ چاہتے ہوں کہ ہر درخواست کے لیے
tier کا انتخاب آپ کے منتخب کردہ classifier کے ذریعے ہو، نہ کہ خاص طور پر Nadir کے ذریعے۔

**عرف**: `decision` (کوئی alias نہیں)

---

### حسبِ ضرورت router strategies

آپ public API کے ذریعے اپنی `RouterStrategy` implementation رجسٹر کر سکتے ہیں:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // اپنی routing logic یہاں لکھیں
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

پھر اسے استعمال کریں:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Router strategy کے انتخاب کی رہنما

| استعمال کا معاملہ     | Strategy    | وجہ                                               |
| --------------------- | ----------- | ------------------------------------------------- |
| متوازن workload       | `rules`     | ڈیفالٹ — تمام عوامل کو مدِنظر رکھتا ہے            |
| لاگت کم سے کم کرنا    | `cost`      | ہمیشہ سب سے سستا منتخب کرتا ہے                    |
| latency کم سے کم کرنا | `latency`   | تیز ترین قابلِ اعتماد provider منتخب کرتا ہے      |
| سخت SLOs              | `sla-aware` | p95/error/cost thresholds کے مطابق filter کرتا ہے |
| Multi-turn chat       | `lkgp`      | Session stickiness                                |
| مختلف دشواری          | `nadir`     | prompt کے مطابق model tier منتخب کرتا ہے          |
| اپنا classifier       | `decision`  | آپ کا decider model منتخب کرتا ہے                 |

SLA-aware فیلڈز:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## ٹاسک کی موزونیت

6 ٹاسک اقسام (`coding`، `review`، `planning`، `analysis`، `debugging`، `documentation`) میں 30+ ماڈلز کو اسکور کیا گیا ہے۔ وائلڈ کارڈ پیٹرنز کی معاونت موجود ہے (مثلاً، `*-coder` → کوڈنگ کا بلند اسکور)۔

## Auto ویریئنٹس کا خلاصہ

`AutoVariant` in `autoPrefix.ts` **7 values** (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`) کا اعلان کرتا ہے۔ bare `auto` (جسے
`parseAutoPrefix()` بطور `variant: undefined` ہینڈل کرتا ہے) اور دو flat tier overlays
`auto/subscription` اور `auto/thrifty` (`builtinCatalog.ts` میں
`FLAT_TIER_OVERLAY_IDS`) کے ساتھ مل کر، یہ **10 flat model IDs** بنتی ہیں:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

ان کے علاوہ، `auto/<category>[:<tier>]` compositions، model-family IDs (مثلاً
`auto/claude-opus`) اور `builtinCatalog.ts` میں موجود `auto/best-*` / `auto/pro-*` aliases بھی
resolve ہوتے ہیں۔

## ٹئیرز Auto-Combo میں کیسے فٹ ہوتے ہیں

16 عوامل پر مشتمل اسکورنگ فنکشن (`open-sse/services/autoCombo/scoring.ts`) ٹئیر کی
رکنیت کو دو سگنلز کے طور پر استعمال کرتا ہے: `tierPriority` (0.0476) اور `tierAffinity` (0.0476)۔ مکمل
`DEFAULT_WEIGHTS` سیٹ کے لیے اوپر دی گئی مستند [اسکورنگ عوامل کی جدول](#how-it-works-persisted-auto-combos) دیکھیں — ہر پیک کی مخصوص ترتیبات (ship-fast/cost-saver/quality-first/
offline-friendly) "ہر پیک کے لیے ویٹ پروفائلز" کی جدول میں درج ہیں۔

صرف ٹئیر کی بنیاد پر **لازماً** Tier 1 کو پہلی ترجیح نہیں دی جاتی — اگر Tier 1 کی لیٹنسی خراب ہو یا
لاگت بمقابلہ معیار غیر موزوں ہو، تو Tier 2 ترجیح حاصل کرتا ہے۔ ٹئیر کی ترتیب لازمی کرنے کے لیے، کومبو
حکمتِ عملی `priority` استعمال کریں اور فراہم کنندگان کو ٹئیر کے مطابق ترتیب دیں۔

Tier 1 (سبسکرپشن) کو بھرپور ترجیح دینے کے لیے، `tierPriority` کا ویٹ بڑھائیں:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

ٹئیر کی تعریفوں اور فراہم کنندگان کی درجہ بندی کے لیے [`docs/guides/TIERS.md`](../guides/TIERS.md) دیکھیں۔

## ٹیسٹنگ اور کوریج

### Deterministic routing-decision matrix (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` حقیقی mocked upstream کے ساتھ real combo pipeline کے ذریعے احاطہ کی جانے والی public strategies کے routing **فیصلے** کو end-to-end ثابت کرتی ہے۔
کوریج میں شامل ہیں:

- 22 public `ROUTING_STRATEGY_VALUES` strategies میں سے 18 (ordered, weighted, cost, context،
  fusion، …)؛ `quota-weighted`، `cache-optimized`، `pipeline` اور `jev` کو matrix کے ذریعے exercise نہیں کیا جاتا اور یہ اپنے unit tests پر انحصار کرتے ہیں۔
- `quota-share` (internal) end-to-end: حقیقی `selectQuotaShareTarget` seam (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`) کے ذریعے DRR fairness + saturation deprioritization۔
- ہر target count میں `context-relay` universal-handoff کوریج۔

یہ suite CI (`test:integration` job) میں `--test-concurrency=1` اور
`--test-force-exit` کے ساتھ چلتا ہے، اس لیے یہ deterministic ہے اور live credentials کی ضرورت نہیں ہوتی۔

### Gated live smoke (CI میں شامل نہیں — حقیقی providers)

| Command                                | یہ کیا کرتا ہے                                                                             |
| :------------------------------------- | :----------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | `RUN_COMBO_LIVE=1` کے ساتھ in-process حقیقی routing؛ live OmniRoute DB کا snapshot لیتا ہے |
| `npm run test:combo:live:vps`          | live OmniRoute server کے خلاف HTTP calls (`COMBO_LIVE_BASE_URL` سیٹ کریں)                  |
| `npm run test:combo:live:vps:failover` | وہی، deliberate failover scenarios کے ساتھ                                                 |

یہ smoke tests حقیقی wire path (combo → provider → completion) کو exercise کرتے ہیں۔ انہیں
جان بوجھ کر CI سے خارج رکھا گیا ہے کیونکہ ان کے لیے live credentials اور VPS access درکار ہے۔

---

## فائلیں

| فائل                                                      | مقصد                                                                                                   |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 عوامل پر مشتمل اسکورنگ فنکشن، `DEFAULT_WEIGHTS`، پول نارم                                           |
| `open-sse/services/autoCombo/taskFitness.ts`              | ماڈل × ٹاسک فٹنس کا لُک اَپ                                                                            |
| `open-sse/services/autoCombo/engine.ts`                   | انتخاب کی منطق، بینڈیٹ، بجٹ کی حد                                                                      |
| `open-sse/services/autoCombo/selfHealing.ts`              | اخراج، پروبز، واقعہ موڈ                                                                                |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 وزن پروفائلز (ship-fast، cost-saver، quality-first، offline-friendly، reliability-first، chaos-mode) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` پریفکس پارسر + 6 ویریئنٹس                                                                      |
| `open-sse/services/autoCombo/virtualFactory.ts`           | فعال کنکشنز سے میموری میں `AutoComboConfig` تیار کرتا ہے                                               |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | پرووائیڈر رجسٹری کی موکنگ کے لیے ٹیسٹ ہُک                                                              |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 حکمتِ عملیاں)                                                            |
| `src/sse/handlers/chat.ts`                                | انٹیگریشن: آٹو پریفکس شارٹ سرکٹ                                                                        |

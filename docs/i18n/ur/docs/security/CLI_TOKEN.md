# CLI Machine-ID Token (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## جائزہ

OmniRoute CLI کمانڈز مقامی مینجمنٹ API کے ساتھ توثیق کے لیے
`HMAC-SHA256(machine-id, salt)` ٹوکن استعمال کرتی ہیں، جسے
`x-omniroute-cli-token` درخواست ہیڈر کے ذریعے بھیجا جاتا ہے۔

یہ CLI ذیلی کمانڈز (`omniroute status`، `omniroute providers`، وغیرہ) کو اس قابل
بناتا ہے کہ وہ ہر بار چلائے جانے پر صارف سے JWT یا پاس ورڈ فراہم کرنے کا تقاضا
کیے بغیر مینجمنٹ اینڈ پوائنٹس کو کال کر سکیں۔

## یہ کیسے کام کرتا ہے۔

1. `getMachineTokenSync()` ہارڈ ویئر مشین ID `node-machine-id` کے ذریعے پڑھتا ہے (ناکامی پر ایک خالی سٹرنگ پر واپس آتا ہے، CLI auth کو غیر فعال کرتا ہے)۔
2. یہ `HMAC-SHA256(machine_id, salt)` گنتی کرتا ہے اور مکمل 64-char hex digest — واپس کرتا ہے جو اس مشین سے منسلک ایک تعییناتی، ناقابل واپسی ٹوکن ہے۔
3. CLI ٹوکن کو `x-omniroute-cli-token` کے طور پر صرف اس مشین کے سرور پر بھیجتا ہے: اس سرور کی بندرگاہ پر ایک لوپ بیک URL (`localhost`، `127.0.0.0/8`، یا loopback IPv6)۔ وہ `PORT` میں بندرگاہیں ہیں (20128 جب یہ سیٹ نہیں ہے)، `DASHBOARD_PORT` اور `API_PORT`، اور وہ جو چلانے والے سرور نے `<DATA_DIR>/server/.ports/` میں لکھا ہے۔ دوسرا پروگرام کسی دوسرے پورٹ پر جواب دے سکتا ہے، اس لیے وہاں API کلید یا سیاق و سباق استعمال کریں۔ ایک ٹوکن جو آپ نے `OMNIROUTE_CLI_TOKEN` میں سیٹ کیا ہے وہ کسی بھی لوپ بیک URL پر جاتا ہے۔ ٹوکن لے جانے والی درخواستیں `redirect: error` استعمال کرتی ہیں، لہذا مقامی ری ڈائریکٹ اسے کسی اور اصل پر نہیں بھیج سکتا۔ ریموٹ سیاق و سباق اس کی بجائے اسکوپڈ رسائی ٹوکن استعمال کرتے ہیں۔ اگر اخذ کرنا دستیاب نہیں ہے تو، CLI ہیڈر کو چھوڑ دیتا ہے اور `omniroute doctor` خالی ٹوکن کو درست ماننے کے بجائے ناکامی کی اطلاع دیتا ہے۔
4. سرور (`src/server/authz/policies/management.ts`) اسی نمک کے ساتھ متوقع ٹوکن کی دوبارہ گنتی کرتا ہے اور وقت کی بنیاد پر نکالنے کو روکنے کے لیے `timingSafeEqual` کے ذریعے موازنہ کرتا ہے۔

## حفاظتی خصوصیات

| جائیداد                           | تفصیل                                                                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **لوپ بیک صرف**                   | صرف اس صورت میں قبول کیا جاتا ہے جب سرور کا بھروسہ مند پیر-لوکلٹی سٹیمپ (حقیقی TCP پیر ایڈریس سے ماخوذ) لوپ بیک کہتا ہے۔ کلائنٹ کے زیر کنٹرول `Host` ہیڈر پر کبھی بھی لوکلٹی کے لیے بھروسہ نہیں کیا جاتا۔ |
| **مستقل وقت کا موازنہ کریں۔**     | `crypto.timingSafeEqual` وقت کے حملوں کو روکتا ہے۔                                                                                                                                                        |
| **ناقابل واپسی**                  | HMAC آؤٹ پٹ مشین آئی ڈی کو بازیافت نہیں کرسکتا۔                                                                                                                                                           |
| **`always` -protected راستوں پر** | قبول کیا جاتا ہے، جیسا کہ دیگر انتظامی راستوں پر: ٹوکن کو `isAlwaysProtectedPath()` سے پہلے چیک کیا جاتا ہے، جو لاگ ان کے غیر فعال ہونے پر صرف ان راستوں کو مقفل رکھتا ہے۔                                |
| **ناقابل برآمد**                  | ٹوکن کبھی بھی ڈسک پر نہیں لکھا جاتا اور نہ ہی لاگ ان ہوتا ہے۔                                                                                                                                             |

## ڈیفالٹ سالٹ (ہر انسٹالیشن کے لیے بے ترتیب)

جب `OMNIROUTE_CLI_SALT` سیٹ نہ ہو، تو سالٹ ایک بے ترتیب 64-حرفی ہیکس اسٹرنگ ہوتا ہے، جو ایک مرتبہ تیار کیا جاتا ہے اور `<DATA_DIR>/cli-token-salt.json` میں محفوظ رہتا ہے (موڈ `0600`) — نہ کہ ریپوزٹری میں شامل لٹرل `omniroute-cli-auth-v1`۔ `src/lib/machineToken.ts` میں موجود `getActiveSalt()` اور `bin/cli/utils/cliToken.mjs` میں اس کا مماثل نفاذ، دونوں ایک ہی فائل پڑھتے ہیں، لہٰذا اس انسٹالیشن پر سرور اور ہر CLI نفاذ ایک ہی قدر استعمال کرتے ہیں؛ ریپوزٹری میں شامل لٹرل صرف آخری چارۂ کار کے طور پر تب استعمال ہوتا ہے جب ابھی تک کوئی محفوظ شدہ یا ماحولیاتی سالٹ قائم نہ کیا جا سکے (مثلاً ایک نئی صرف-CLI انسٹالیشن، جس پر سرور کبھی نہ چلا ہو)۔ یہ پرانے مقررہ لٹرل ڈیفالٹ کی ایک کمزوری دور کرتا ہے: `/etc/machine-id` عموماً ہر صارف کے لیے قابلِ مطالعہ ہوتا ہے، اس لیے بصورتِ دیگر کوئی بھی مقامی صارف ہر ایسی انسٹالیشن کے لیے وہی ٹوکن اخذ کر سکتا تھا جس پر کبھی `OMNIROUTE_CLI_SALT` سیٹ نہ کیا گیا ہو۔

اگر سالٹ کو پڑھا یا بنایا نہ جا سکے، تو سرور اور CLI دونوں اس مطابقتی متبادل کو استعمال کرنے سے پہلے فی پراسیس ایک تنبیہ جاری کرتے ہیں۔ تنبیہ میں کوئی سالٹ، ٹوکن، فائل سسٹم پاتھ یا خام خرابی شامل نہیں ہوتی۔ `DATA_DIR` تک رسائی بحال کریں یا `OMNIROUTE_CLI_SALT` سیٹ کریں، پھر متاثرہ پراسیس کو دوبارہ شروع کریں۔ تنبیہ ناکامی کو نمایاں کرتی ہے؛ یہ عوامی متبادل سالٹ کو نجی نہیں بناتی اور نہ ہی CLI توثیق کو غیر فعال کرتی ہے۔ پہلے سے موجود درست محفوظ شدہ سالٹس اور واضح ماحولیاتی اوور رائیڈز اپنی سابقہ ٹوکن قدریں برقرار رکھتے ہیں۔

## سالٹ کی تبدیلی

اخذ کردہ ٹوکن کو کوڈ میں تبدیلی کیے بغیر تبدیل کرنے کے لیے `OMNIROUTE_CLI_SALT` سیٹ کریں — اسے ہمیشہ محفوظ شدہ فی انسٹالیشن سالٹ پر ترجیح حاصل ہوتی ہے۔ تبدیلی کے بعد، اس مشین پر موجود تمام CLI پراسیس خودکار طور پر نیا ٹوکن استعمال کریں گے۔ یہ اس صورت میں مفید ہے جب پراسیس فہرست کے افشا ہونے سے سابقہ اخذ کردہ قدر ظاہر ہو گئی ہو۔

```bash
# مستقل تبدیلی (شیل پروفائل میں شامل کریں)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# تصدیق کریں کہ نیا ٹوکن استعمال ہو رہا ہے
omniroute status
```

## لیگیسی فارمیٹ (SHA-256، 32 حروف) — اب بھی قابل قبول

مندرجہ بالا HMAC فارمیٹ سے پہلے، CLI اپنا ٹوکن
`SHA-256(machineId + salt).hex[0..32]` (32 حروف کا سابقہ) کے طور پر
`bin/cli/utils/cliToken.mjs` میں اخذ کرتا تھا (`src/lib/machineToken.ts` میں `getLegacyCliTokenSync`)۔

پسماندہ مطابقت کے لیے سرور **دونوں** فارمیٹس قبول کرتا ہے: تصدیق کنندہ
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` بناتا ہے اور آنے والے
ہیڈر کا ہر ایک کے ساتھ `timingSafeEqual` کے ذریعے موازنہ کرتا ہے
(`src/server/authz/policies/management.ts` اور `src/lib/middleware/cliTokenAuth.ts`)۔
لہٰذا کوئی ٹوکن اس صورت میں درست ہے جب وہ **یا تو** 64 حروف کے HMAC ڈائجسٹ یا 32 حروف کے
لیگیسی SHA-256 سابقے سے مماثل ہو۔

**غیرفعال کرنے کا طریقہ:** CLI ٹوکن کے طریقۂ کار کو مکمل طور پر غیرفعال کرنے کے لیے `OMNIROUTE_DISABLE_CLI_TOKEN=true` (`env` یا `.env` میں) سیٹ کریں؛ اس کے بعد ہر رسائی کے لیے واضح API کلید درکار ہوگی۔ کثیر صارف میزبانوں پر اس کی سفارش کی جاتی ہے، کیونکہ `machine-id` فی آلہ ہوتا ہے (فی صارف نہیں) اور اسی میزبان پر موجود کوئی دوسرا صارف بھی یہی ٹوکن اخذ کر سکتا ہے۔

## فائلیں

| فائل                                      | مقصد                                     |
| ----------------------------------------- | ---------------------------------------- |
| `src/lib/machineToken.ts`                 | ٹوکن اخذ (`getMachineTokenSync`)         |
| `bin/cli/utils/cliToken.mjs`              | اسی اخذ کا CLI-سائیڈ مرر                 |
| `<DATA_DIR>/cli-token-salt.json`          | مسلسل بے ترتیب فی انسٹال نمک             |
| `<DATA_DIR>/server/.ports/`               | چلنے والے سرورز کی پی آئی ڈی اور پورٹس   |
| `src/lib/runtime/serverPortsFile.ts`      | فائلوں کو `server/.ports/` میں لکھتا ہے۔ |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` مسلسل                 |
| `src/server/authz/policies/management.ts` | سرور سائیڈ کی تصدیق                      |
| `src/server/authz/routeGuard.ts`          | لوپ بیک ہوسٹ چیک (`isLoopbackHost`)      |

## مزید دیکھیں

- `docs/security/ROUTE_GUARD_TIERS.md` — روٹ کے تحفظ کی سطحیں
- `docs/architecture/AUTHZ_GUIDE.md` — اجازت دہی کا مکمل پائپ لائن عمل

# Release Checklist (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ہموار ریلیز کا بہاؤ جو آٹومیشن کے لیے Claude کوڈ کی مہارتوں کا فائدہ اٹھاتا ہے۔
>
> **ریلیز کے درمیان queue/branch سبز رکھیں:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) دیکھیں (`/green-prs` family + `npm run check:release-green` + `/babysit` + رات کو)۔ وقتاً — اس کو چلانا اور خاص طور پر** پہلے** یہ چیک لسٹ — ریلیز PR کو سبز کر دیتی ہے۔

## خلاصہ

```bash
# 1. ورژن بڑھائیں + CHANGELOG تیار کریں (مہارت)
/version-bump-cc patch    # یا minor/major

# 2. مقامی طور پر معیار کی جانچ چلائیں
npm run check              # lint + ٹیسٹس
npm run test:coverage      # مکمل کوریج کی جانچ (60/60/60/60)

# 3. بلڈ اور ابتدائی جانچ
npm run build
npm run test:e2e           # اختیاری مگر تجویز کردہ

# 4. ریلیز تیار کریں (مہارت)
/generate-release-cc

# 5. تعینات کریں (مہارت)
/deploy-vps-both-cc        # یا akamai-cc / local-cc

# 6. ریلیز کے شواہد محفوظ کریں (مہارت)
/capture-release-evidences-cc
```

## npm ٹرسٹڈ پبلشنگ (v3.8.51 سے پہلے سے طے شدہ) — درخواست پر پیش کیا گیا، براہ راست فال بیک کے طور پر

`npm-publish.yml` کے ذریعے شائع ہوتا ہے۔** npm ٹرسٹڈ پبلشنگ (OIDC)** بذریعہ ڈیفالٹ: `stage-npm` جاب (github-hosted) GitHub کے id-token کا تبادلہ کرتا ہے ایک مختصر مدت کے npm اسناد کے لیے اس رن کے لیے — کوئی طویل المدتی npm ٹوکن ریپوزٹری سیکریٹ میں نہیں، کوئی 2FA پرامپٹ، پرووینس منسلک نہیں۔ یہ ہے بائی پاس این پی ایم پابندیاں اب 2FA کو چھوڑنے والے ٹوکنز کو ریٹائر کیا جا رہا ہے۔ یہ WS1.3 گارنٹی رکھتے ہوئے پروجیکٹ کے v3.8.48 تک مکمل طور پر خودکار بہاؤ کو بحال کرتا ہے (ایک لیک شدہ ٹوکن اکیلے — شائع نہیں کر سکتا کوئی ٹوکن نہیں ہے)۔

**ایک وقتی سیٹ اپ (مالک):** npmjs.com → پیکیج `omniroute` → ترتیبات → _Trusted Publisher_ → GitHub: مالک `diegosouzapw`، repo `OmniRoute`، ورک فلو `npm-publish.yml` (ماحول: کوئی نہیں)۔ جب تک یہ موجود نہ ہو، خودکار مرحلہ `ENEEDAUTH` کے ساتھ ناکام ہو جاتا ہے : `publish_mode=staged` (نیچے) یا `direct` کے ساتھ دوبارہ بھیجیں۔

**ہر ٹیگ سے پہلے ضروری ہے:** حتمی کمٹ پر `npm-publish.yml` `dry_run=true` کے ساتھ بھیجیں۔ یہ ٹربال بناتا ہے، پیک کرتا ہے، بوٹ کرتا ہے اور انسٹال کرتا ہے جس طرح شائع کرتا ہے، بغیر شائع کیے؛ رن سمری SHA-256 کو ریکارڈ کرتی ہے۔

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **سبز** کا مطلب ہے `publish` اور ہر `validate-npm-install` ٹانگ کامیاب ہو گئی اور اشاعت کی نوکریوں کو چھوڑ دیا گیا۔
- **سرخ** مطلب کوئی ٹیگ نہیں: ریلیز برانچ کو ٹھیک کریں اور نئے ہیڈ کی مشق کریں۔
- دوبارہ مشق کریں جب ریہرسل کے بعد بھیجی گئی فائل تبدیل ہو جائے، یا جب یہ 24 گھنٹے سے زیادہ پرانی ہو: `npm install` جس دن یہ چلتا ہے اس دن انحصار کی حدود کو حل کرتا ہے۔
- ٹیگ `main` کے عہد پر جاتا ہے۔ `git fetch origin main` چلائیں۔ اگر `git diff --name-only <rehearsed commit> origin/main` کسی فائل کی فہرست بناتا ہے جو بھیجتا ہے تو `main` بھی مشق کریں (`--ref main`)۔

### مرحلہ وار اشاعت (درخواست پر — `publish_mode=staged`)

npm-publish ورک فلو اب براہ راست شائع نہیں کرتا ہے: یہ پیکڈ ٹربال (`check:pack-boot`) کو بوٹ کرتا ہے اور پھر `npm stage publish` — چلاتا ہے بالکل صحیح بائٹس رجسٹری پر کھڑی ہیں،** انسٹال نہیں ہے** جب تک مالک منظور نہیں کرتا۔ انسانی 2FA گیٹ AFTER ثبوت میں منتقل ہوا، اس سے پہلے نہیں۔

**ورک فلو سبز ہونے کے بعد مالک کا بہاؤ:**

1. `npm stage list omniroute` — اسٹیج آئی ڈی تلاش کریں ( ورک فلو سمری میں بھی پرنٹ کیا گیا ہے)۔
2. اسٹیج شدہ بائٹس کی تصدیق کریں (تجویز کردہ): `npm stage download <id>`، پھر ڈاؤن لوڈ کردہ ٹربال کو ایک عارضی سابقہ میں انسٹال کریں اور اسے بوٹ کریں (`npm run check:pack-boot` اسی پیک کو خودکار کرتا ہے → install → boot verdict CI میں)۔
3. `npm stage approve <id>` — 2FA پرامپٹ IS شائع کریں۔ `npm stage reject <id>` رد کرتا ہے۔
4. پوسٹ پبلش نیٹ: پوسٹ پبلش تصدیق کنندہ (v3.8.49 پلان کا WS1 4) پبلک رجسٹری سے شائع شدہ ورژن کو صاف کنٹینر میں انسٹال کرتا ہے اور اسے بوٹ کرتا ہے۔

**ایمرجنسی فال بیک:** `workflow_dispatch` `publish_mode=direct` کے ساتھ وراثت کو فوری طور پر بحال کرتا ہے `npm publish` (صرف اس صورت میں استعمال کریں جب اسٹیجنگ خود غلط برتاؤ کرے؛ کیوں ریکارڈ کریں)۔

**ایک بار سخت ہونا (مالک، npmjs.com):** `omniroute` کے لیے ٹرسٹڈ پبلشر کو صرف اسٹیج موڈ میں کنفیگر کریں تاکہ ایک لیک ہونے والا طویل المیعاد ٹوکن براہ راست کسی بھی جگہ سے `npm publish` نہیں کرسکتا — CI صرف اسٹیج کر سکتا ہے۔ صرف مالک کی 2FA ریلیز۔

**ٹوٹے ہوئے آرٹفیکٹ پلے بک (بغیر تبدیل شدہ):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` بطور ڈیفالٹ اضطراری (منٹ، ریورس ایبل)؛ `npm unpublish` صرف 72h/no-dependents ونڈو کے اندر اور کبھی بھی پہلی حرکت کے طور پر نہیں۔ Docker: کبھی بھی ورژن ٹیگ کو دوبارہ نہ لکھیں — رول بیک `latest` آخری اچھے ڈائجسٹ پر دوبارہ اشارہ کر رہا ہے۔

**Docker Hub `latest` (ہر مستحکم SemVer اشاعت پر ضروری ہے):** `docker-publish` ورک فلو کو ٹیگ کرنا ضروری ہے۔** دونوں** `X.Y.Z` اور، جب `should-promote-latest.sh` اتفاق کرتا ہے تو یہ سب سے زیادہ مستحکم SemVer ہے، `:latest` کے ساتھ** ایک ہی ڈائجسٹ** . نوکری کے بعد: حب `latest` ڈائجسٹ نئے SemVer ڈائجسٹ اور `last_updated` منتقل ہونے کے برابر ہے۔ `:latest` پرانی تعمیر پر مت چھوڑیں جب کہ ریلیز نوٹ ان اصلاحات کے بارے میں بات کرتے ہیں جو صرف گٹ پر موجود ہیں۔ کمپوز کوئیک سٹارٹس `:latest` استعمال کرتے ہیں؛ GitOps `X.Y.Z` کو پن کرتے رہنا چاہئے۔ [Docker ریلیز چینلز](../guides/DOCKER_GUIDE.md#release-channels) اور #10317 دیکھیں۔

**Docker حب تنظیمی ذخیرہ (`cheaperinference/omniroute`):** Docker Hub نام کی جگہوں کے درمیان کسی ذخیرے کو منتقل نہیں کرسکتا، لہذا `diegosouzapw/omniroute` اپنی پل ہسٹری اور ہر ریلیز کو برقرار رکھتا ہے، اور `docker-publish` کی `mirror-org-dockerhub` جاب ہر جاری کردہ ورژن (اور `:latest` کو فروغ دینے پر) `ghcr.io/cheaper-inference/omniroute` سے تنظیم کے ذخیرے میں کاپی کرتی ہے۔ اسے `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` راز کی ضرورت ہے۔ ان کے بغیر کام "Docker Hub org mirror skipped" وارننگ کے ساتھ سبز رہتا ہے اور دوسری رجسٹریاں عام طور پر شائع ہوتی ہیں۔ وہاں بعد میں جاری کردہ ورژن شائع کرنے کے لیے، چلائیں۔** ایکشنز → Mirror Docker امیج کو Docker Hub org → رن ورک فلو پر** `version=X.Y.Z` کے ساتھ (اور اعلی ترین مستحکم ورژن کے لیے `promote_latest` ): یہ موجودہ امیجز کو کاپی کرتا ہے، کوئی دوبارہ تعمیر نہیں۔ اس ذخیرے کا Docker حب کا جائزہ ہاتھ سے ترتیب دیا گیا ہے: API جو اس میں ترمیم کرتا ہے آرگنائزیشن ایکسیس ٹوکن کو مسترد کرتا ہے۔ `deploy/dockerhub/README.md` کے مواد کو پیسٹ کریں، وہی فائل جو publish ورک فلو `diegosouzapw/omniroute` کو بھیجتا ہے۔

وہی ورک فلو 2027-06-2027 تک ہر ریلیز کو لیگیسی GHCR پیکیج `ghcr.io/diegosouzapw/omniroute` میں بھی کاپی کرتا ہے، اس لیے اس پر پن کیے ہوئے انسٹالز اپ ڈیٹ ہوتے رہتے ہیں۔ اس کے انڈیکس میں " `ghcr.io/cheaper-inference/omniroute` میں منتقل" کی تفصیل ہے۔ اسے `GHCR_LEGACY_TOKEN` راز کی ضرورت ہے ( `write:packages` کے ساتھ `diegosouzapw` کا ایک کلاسک ذاتی رسائی ٹوکن)؛ اس کے بغیر یہ کام "Legacy GHCR mirror skipped" وارننگ کے ساتھ چھوڑ دیتا ہے۔

### منجمد ریلیز کے لیے امیدوار کی تصویر

`docker-publish` اسکپس ایک ریلیز برانچ کی طرف دھکیلتا ہے جب یہ ڈیفالٹ برانچ بننا بند کر دیتی ہے۔ ٹیگ کرنے سے پہلے دستی طور پر چلائیں۔**Docker امیدوار کی تصویر** `ref` کے ساتھ منجمد ریلیز برانچ یا مکمل کمٹ SHA پر سیٹ کریں۔ ورک فلو امیج کو بناتا ہے، اسموک ٹیسٹ لاگ ان اور پاس کیز، اور بطور ڈیفالٹ تصویر کو شائع کیے بغیر 3 دن تک چلنے والے آرٹفیکٹ کے طور پر رکھتا ہے۔

### DigitalOcean مارکیٹ پلیس کی تصویر

ایک بار جب ورک فلو ڈیفالٹ برانچ تک پہنچ جاتا ہے، [DigitalOcean مارکیٹ پلیس امیج ورک فلو](../../.github/workflows/digitalocean-marketplace.yml) کامیاب ہو سکتا ہے۔** Docker حب پر شائع کریں۔** ایک مستحکم ٹیگ کے لئے چلائیں. ریپوزٹری متغیر `DO_MARKETPLACE_AUTO` مینوئل ڈسپیچ کے لیے ڈیفالٹ صرف اس وقت ہوتا ہے جب غیر سیٹ یا `off`۔ اسنیپ شاٹ کے لیے `build` اور HTTPS اسموک ٹیسٹ یا `submit` استعمال کریں تاکہ جانچ شدہ اسنیپ شاٹ کو بھی جائزہ کے لیے بھیجیں۔ موجودہ سنیپ شاٹ کے ساتھ خودکار طور پر اسکپ ورژن چلاتا ہے۔

دوبارہ بنانے کے لیے ریلیز ورژن کے ساتھ دستی طور پر بھیجیں۔ پہلے سے طے شدہ `submit=false` بناتا ہے اور دھواں ٹیسٹ کرتا ہے۔ `submit=true` بھی عرض کرتا ہے۔ دونوں محرکات کو ریلیز ٹیگ اور `cheaperinference/omniroute:latest` کے لیے مماثل ڈائجسٹ کی ضرورت ہوتی ہے۔ اسناد اور فہرست کی تصدیق کے لیے [تصویری کٹ](../../deploy/digitalocean/README.md) دیکھیں۔

## ہاٹ فکس فاسٹ لین (لیبل `hotfix`)

`hotfix` لیبل والا PR بھاری CI میٹرکس (9-shard E2E، coverage ratchet،
quality-gate، quality-extended) کو چھوڑ دیتا ہے اور تیز، زیادہ مؤثر گیٹس برقرار رکھتا ہے: build،
unit shards، integration، vitest، lint/typecheck، docs-sync، `check:pack-artifact`
اور tarball boot-smoke (`check:pack-boot`)۔ ہدف: ~33min کے بجائے ≤15min میں گرین۔

**داخلے کی پالیسی — چاروں شرائط لازم ہیں (Chromium/VS Code/Node کی ایمرجنسی لینز کی طرز پر):**

1. **شدت**: پروڈکشن خراب ہے — شائع شدہ artifact بوٹ ہوتے وقت کریش کرتا ہے / کوئی
   سیکیورٹی فکس ہے / ریلیز کا ہر صارف متاثر ہے۔ "اہم" کا مطلب "خراب" نہیں۔
2. **اختیار**: صرف repository کا مالک `hotfix` لیبل لگاتا ہے۔ لیبل ہی
   منظوری ہے — campaign PR پر اسے کبھی خود سے استعمال نہ کریں۔
3. **ثبوت**: PR باڈی میں پچھلی مکمل طور پر گرین بھاری رَن کا لنک شامل ہو (وہ suite جسے
   چھوڑے گئے jobs دوبارہ validate کرتے)، نیز خود فکس کا پہلے ناکام اور پھر کامیاب ہونے والا test۔
4. **دائرۂ کار**: صرف cherry-pick — کم سے کم فکس، کوئی refactors نہیں، کوئی اضافی تبدیلیاں نہیں۔

چھوڑی گئی coverage/ratchet سطح کی اگلے مکمل رَن میں
release branch پر دوبارہ توثیق کی جاتی ہے (مسلسل release-green) — یہ لین صرف انتظار کو چھوڑتی ہے، validation کو کبھی نہیں۔
صرف tests والی diffs (`tests/` کے تحت تمام files، `tests/e2e/` کے تحت کوئی نہیں) بغیر کسی لیبل کے
خودکار طور پر E2E میٹرکس چھوڑ دیتی ہیں۔

## تفصیلی چیک لسٹ

### پری ریلیز

- [ ] اس ریلیز کے لیے ہدف بنائے گئے تمام PRs کو `release/vX.Y.0` میں ضم کر دیا گیا ہے۔
- [ ] اس ورژن کے لیے تمام کھلے Linear/issue آئٹمز بند کر دیے گئے ہیں یا اگلے سنگ میل کی طرف دھکیل دیے گئے ہیں۔
- [ ] `release/vX.Y.0` برانچ پر CI سبز
- [ ] کوڈ میں کوئی `TODO(release)` مارکر نہیں: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` بیس امیج اپ ٹو ڈیٹ (فی الحال `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### ورژن اور چینج لاگ

- [ ] `/version-bump-cc <patch|minor|major>` چلائیں (Claude Code مہارت)
  - ٹکرانے `package.json`، `electron/package.json`
  - آخری ٹیگ کے بعد سے git کمٹ سے `CHANGELOG.md` دوبارہ تخلیق کرتا ہے۔
  - README.md بیجز کو اپ ڈیٹ کرتا ہے۔
- [ ] CHANGELOG.md دستی طور پر جائزہ لیں اور اگر ضرورت ہو تو کمٹ میسیجز کو صاف کریں۔
- [ ] اس بات کو یقینی بنائیں کہ `CHANGELOG.md` میں semver کا تازہ ترین سیکشن `package.json` ورژن کے برابر ہے۔
- [ ] `## [Unreleased]` آنے والے کام کے لیے پہلے چینج لاگ سیکشن کے طور پر رکھیں
- [ ] `docs/openapi.yaml` → `info.version` کو اپ ڈیٹ کرنا `package.json` ورژن کے برابر ہونا چاہیے۔

### کوڈ کوالٹی

- [ ] `npm run lint` — 0 غلطیاں (انتباہات پہلے سے موجود ہیں)
- [ ] `npm run typecheck:core` — صاف
- [ ] `npm run typecheck:noimplicit:core` — صاف (سخت)
- [ ] `npm run check:cycles:ratchet` — منجمد `metrics.cycles` چھت کے اندر (ننگے `check:cycles` کسی بھی سائیکل پر 1 سے باہر نکلتا ہے، #15281)
- [ ] بجٹ کے اندر `npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — صاف
- [ ] `npm run check:node-runtime` — تعاون یافتہ رن ٹائم فلور میٹ (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`؛ `package.json` `engines` کے ساتھ منسلک)

### ٹیسٹنگ

- [ ] `npm run test:unit` — پاس
- [ ] `npm run test:vitest` — پاس (MCP سرور، autoCombo، کیشے)
- [ ] `npm run test:coverage` — گیٹ 60/60/60/60 مطمئن (statements/lines/functions/branches)
- [ ] `npm run test:integration` — پاس (اگر تبدیلیاں ٹچ DB / ہینڈلرز)
- [ ] `npm run test:combo:matrix` — پاس (کومبو حکمت عملی میٹرکس: تمام 22 عوامی روٹنگ حکمت عملیوں کے انتخاب کے فیصلوں کو ثابت کرتا ہے؛ کامبو روٹنگ، حکمت عملی ریزولوشن، یا فال بیک منطق کو چھوتے وقت چلائیں)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (گیٹڈ ریئل اپ اسٹریم اسموک؛ ذرائع VPS `root@192.168.0.15` سے صرف پڑھنے کے لیے DB سنیپ شاٹ؛ حقیقی فراہم کنندگان کو ٹکراتے ہیں، کریڈٹ کی لاگت آتی ہے؛ CI میں کبھی نہیں چلتا؛ گیٹ کے بغیر صاف طور پر نہیں جاتا)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS لائیو سموک: سادہ نوڈ ESM کے ذریعے براہ راست `.15` سرور کے خلاف 7 HTTP منظرنامے؛ `ssh root@192.168.0.15` کی ضرورت ہے؛ creates/deletes صرف `__live_test__*` کومبوز؛ حقیقی فراہم کنندگان کو ٹکراتے ہیں؛ CI میں کبھی نہیں چلتا ہے)
- [ ] `npm run test:e2e` — پاس (UI تبدیلیاں)
- [ ] `npm run test:protocols:e2e` — پاس (MCP/A2A تبدیلیاں)
- [ ] `npm run test:ecosystem` — پاس

### ہکس (ہسکی کی توثیق شدہ)

ہسکی ہکس `.husky/` میں رہتے ہیں اور خود بخود گٹ آپریشنز پر چلتے ہیں۔

- **قبل از کمٹ:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **پری پش:** فاسٹ ڈیٹرمینسٹک گیٹس — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (فعال 2026-06-13)۔ جان بوجھ کر `test:unit` خارج کرتا ہے (سست؛ CI `test-unit` جاب کے ذریعے احاطہ کرتا ہے)۔
  - رہائی کی شاخوں کو آگے بڑھانے سے پہلے `npm run test:unit` دستی طور پر چلائیں۔

اگر کوئی ہک ناکام ہوجاتا ہے: بنیادی مسئلہ کو حل کریں، `--no-verify` کے ساتھ بائی پاس نہ کریں۔

### روایتی کمٹ

تمام ریلیز کے پابند عہدوں کو `type(scope): subject` فارمیٹ پر عمل کرنا چاہیے۔

**درست اقسام:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**درست دائرہ کار:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `skills`, `cloud-agent`, `guardrails`, `compression` `translator` `auto-combo`, `resilience`, `providers`, `executors`، `domain` `memory` `authz`

بریکنگ تبدیلیاں: دائرہ کار کے بعد `BREAKING CHANGE:` فوٹر یا `!` شامل کریں (جیسے `feat(api)!: drop /v0`)۔

### دستاویزی

- [ ] `npm run check:docs-sync` پاسز (پری کمٹ کے ذریعے خود کار طریقے سے چلایا جاتا ہے)
- [ ] `npm run check:docs-all` گزر جاتا ہے۔ اس کا ایڈوائزری `check:deprecated-versions` فلیگ ورژنز کو واضح طور پر OmniRoute (3.6.x اور اس سے پہلے) سے منسوب کرتا ہے اور تاریخوں کو نظر انداز کرتا ہے۔
- [ ] `npm run check:env-doc-sync` 0 — کوڈ سے باہر نکلتا ہے ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env معاہدہ برقرار ہے
- [ ] `npm run check:doc-links` ری اسٹرکچرنگ کے بعد 0 — کوئی ٹوٹا ہوا اندرونی مارک ڈاؤن حوالہ جات سے باہر نکلتا ہے۔
- [ ] `docs/architecture/ARCHITECTURE.md` نے storage/runtime بڑھے کے لیے جائزہ لیا۔
- [ ] `docs/guides/TROUBLESHOOTING.md` env var اور آپریشنل ڈرفٹ کا جائزہ لیا۔
- [ ] اگر `.env.example` تبدیل ہو گیا: `docs/reference/ENVIRONMENT.md` اپ ڈیٹ ہو گیا۔
- [ ] اگر نئی خصوصیت میں UI ہے: `docs/guides/USER_GUIDE.md` اس کا ذکر کرتا ہے۔
- [ ] اگر نئی خصوصیت میں API ہے: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` اپ ڈیٹ کر دیا گیا ہے۔
- [ ] اگر نئی خصوصیت ایک ماڈیول ہے: وقف شدہ `docs/<MODULE>.md` موجود ہے۔
- [ ] تبدیلی کی صورت میں: `docs/guides/TROUBLESHOOTING.md` میں منتقلی کا نوٹ ہے۔

### i18n

- [ ] `npm run i18n:check` ماخذ دستاویزات کے ساتھ مطابقت پذیری میں 0 — ترجمہ حالت (`.i18n-state.json`) سے باہر نکلتا ہے (سخت موڈ میں کوئی بہتے ہوئے ذرائع نہیں؛ وارننگ موڈ ایڈوائزری آخری منٹ کے ڈاک ٹچ اپس کے لیے قابل قبول ہے، لیکن ٹیگ کرنے سے پہلے 0 ہونا چاہیے)
- [ ] `npm run i18n:check-ui-coverage` 80% کوریج فلور پر یا اس سے اوپر ہر UI لوکل 0 — باہر نکلتا ہے
- [ ] `npm run i18n:sync-ui:dry` نے تمام 66 ٹارگٹ لوکلز میں 0 غائب کیز کی اطلاع دی ہے (ہر لوکیل سوائے `en` سورس کے)
- [ ] اگر ماخذ انگریزی دستاویزات کو تبدیل کیا گیا ہے تو، ٹیگ کرنے سے پہلے `npm run i18n:run` ( `.env` میں `OMNIROUTE_TRANSLATION_API_KEY` کی ضرورت ہے) چلائیں
- [ ] اگر معمولی ہو تو ترجمے کی شراکت کو اگلی ریلیز تک موخر کیا جا سکتا ہے ( CHANGELOG میں ٹریک کریں)

### ڈیٹا بیس کی منتقلی

- [ ] اگر `src/lib/db/migrations/` کے پاس نئی فائلیں ہیں:
  - [ ] ہر ہجرت غیرمعمولی ہے (`CREATE TABLE IF NOT EXISTS`، وغیرہ)
  - [ ] ہجرتیں لین دین میں لپٹی ہوئی ہیں۔
  - [ ] صحیح طریقے سے شمار کیا گیا (ترتیب میں کوئی فرق نہیں)
- [ ] تازہ انسٹال پر ٹیسٹ کریں: `~/.omniroute/omniroute.db` حذف کریں اور `npm run dev` چلائیں۔
- [ ] موجودہ انسٹال پر ٹیسٹ کریں: بیک اپ DB، منتقلی چلائیں، اسکیما کی تصدیق کریں۔
- [ ] WAL فائلیں (`-wal`, `-shm`) درست طریقے سے ہینڈل ہوتی ہیں اگر منتقلی میزیں دوبارہ لکھتی ہے

### فراہم کنندہ کیٹلاگ (زوڈ کی توثیق شدہ)

- [ ] `src/shared/constants/providers.ts` Zod اسکیما لوڈ کے وقت درست ہے۔
  - [ ] تمام فراہم کنندگان کے پاس مطلوبہ فیلڈز ہیں (`id`، `label`، `kind`، وغیرہ)
  - [ ] `freeNote` نئے مفت فراہم کنندگان کے لیے فراہم کی گئی ہے۔
  - [ ] OAuth فراہم کرنے والوں کے پاس `src/lib/oauth/constants/oauth.ts` میں `oauthConfig` رجسٹرڈ ہے۔
- [ ] اگر نیا فراہم کنندہ شامل کیا گیا ہے: `open-sse/executors/` میں متعلقہ ایگزیکٹو
- [ ] اگر اوپن اے آئی فارمیٹ نہ ہو: `open-sse/translator/` میں مترجم
- [ ] `open-sse/config/providerRegistry.ts` میں رجسٹرڈ ماڈلز
- [ ] `tests/unit/` کور فراہم کنندہ کی درجہ بندی اور روٹنگ میں یونٹ ٹیسٹ

### ڈیسک ٹاپ (Electron)

اگر `electron/` بدل گیا ہے:

- [ ] `npm run electron:smoke:packaged` گزر جاتا ہے۔
- [ ] `:win`, `:mac`, `:linux` میں سے کم از کم ایک کے لیے جانچ کی گئی تعمیرات
- [ ] کوڈ پر دستخط کرنے والے سرٹیفکیٹ کی میعاد ختم نہیں ہوئی ہے (اگر دستخط کر رہے ہیں)
- [ ] `electron/package.json` ورژن روٹ `package.json` سے میل کھاتا ہے۔
- [ ] `stable` کو جاری کرنے پر چینل پوائنٹر کو خودکار اپ ڈیٹ کریں۔

### لے آؤٹ بنائیں

ریپوزٹری تین الگ آؤٹ پٹ ڈائریکٹریز کا استعمال کرتی ہے — انہیں کبھی نہیں ملاتا ہے:

| ڈائرکٹری  | مقصد                                                  | ٹریک کیا؟        |
| --------- | ----------------------------------------------------- | ---------------- |
| `src/`    | درخواست کا ذریعہ (TypeScript / TSX)                   | جی ہاں           |
| `.build/` | انٹرمیڈیٹس کی تعمیر — `next build` آؤٹ پٹ (`distDir`) | نہیں (نظر انداز) |
| `dist/`   | `assembleStandalone` کی طرف سے جمع کردہ npm بنڈل —    | نہیں (نظر انداز) |

> **آپریٹر نوٹ:** ریموٹ VPS امیج ڈائرکٹری `/usr/lib/node_modules/omniroute/app/` ہی رہتی ہے۔ صرف** ریپو میں** تعمیر آؤٹ پٹ منتقل (`app/` → `dist/`)۔ ریموٹ `app/` dir — میں rsync `dist/` مشمولات کی تعیناتی کی مہارتیں VPS راستے میں تبدیلی کی ضرورت نہیں ہے۔

**سنگل بلڈ فلو:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

کیا NOT `npm run build` چلائیں اس کے بعد — تعیناتی کے لیے علیحدہ `npm run build:cli` استعمال کریں `npm run build:release` جو ایک کمانڈ میں کلین ریبلڈ + سینٹینل کرتا ہے۔

### آرٹفیکٹ کی توثیق

- [ ] `npm run build:release` کامیاب ہوتا ہے اور `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` کلین — no `app.__qa_backup`، `scripts/scratch`، `package-lock.json`، یا دیگر مقامی باقیات
- [ ] `dist/server.js` تعمیر کے بعد موجود ہے۔
- [ ] اختیاری مقامی پیکڈ رن ٹائم دھواں: `npm run dev:candidate -- validate` `npm run dev:candidate -- build` کے بعد پیکڈ ٹربال کو الگ تھلگ `DATA_DIR` پر بوٹ کرتا ہے اور `/api/health` + `/v1/models` چیک کرتا ہے (دیکھیں [کنٹریبیوشن گولڈن پاتھ](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### ٹیگنگ اور ریلیز

- [ ] ریلیز PR ضم کرنے سے پہلے : ہر ٹانگ کا**Docker انسٹال کی توثیق** اس کے سر پر کامیاب. PR کو بند کرنے سے وہ رنز منسوخ ہو جاتے ہیں جو اس کی قطار میں ہیں یا جاری ہیں۔
- [ ] ٹیگ سے پہلے: `npm-publish.yml` ریہرسل (`dry_run=true`) ٹیگ کرنے کے عزم کے لیے سبز ہے ( [تفصیلات](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] ریلیز PR کے سر پر، `Lint`، `Build` اور `Unit Tests` ملازمتیں `success` کے طور پر ختم ہوئیں۔ `Gate / CI` بھی گزر جاتا ہے جب انہیں چھوڑ دیا گیا تھا۔
- [ ] انضمام کے بعد، `git fetch origin main` چلائیں اور فائلوں کا موازنہ کریں: `git diff --name-only <release PR head> origin/main`۔ کسی آؤٹ پٹ کا مطلب یہ ہے کہ `main` میں وہی فائلیں ہیں جو PR ہیں۔ ٹیگ سے پہلے، `main` رن کے ہر کام کا انتظار کریں، کیونکہ کچھ صرف وہیں چلتے ہیں، جیسے `Ecosystem E2E` اور `Electron Package Smoke`۔ مستثنیات `Unit Tests` ہیں، جو پہلے ہی PR پر گزر چکے ہیں، اور وہ ملازمتیں جنہیں ان کی ضرورت ہے: `Coverage`، `SonarQube`، `Gate / CI` اور `CI Dashboard`۔ رن ختم ہونے پر انہیں پڑھیں۔ ایک سرخ کام ٹیگ کو اس وقت تک روکتا ہے جب تک کہ کوئی اسے نہیں پڑھتا۔ کسی بھی آؤٹ پٹ کا مطلب پوری رن کا انتظار کرنا ہے۔ کسی بھی طرح سے، npm ریہرسل اور Docker اوپر والے انسٹال ضروری ہیں۔
- [ ] `/generate-release-cc` چلائیں (Claude Code مہارت):
  - ٹیگ `vX.Y.Z` بناتا ہے۔
  - ٹیگ اور شاخ کو دھکیلتا ہے۔
  - چینج لاگ باڈی کے ساتھ GitHub ریلیز کھولتا ہے۔
  - Electron انسٹالرز کو منسلک کرتا ہے (اگر بنایا گیا ہے)

ریلیز کے اعداد و شمار ٹیگ کے `CHANGELOG.md` سے آتے ہیں، لہذا ٹیگ کرنے سے پہلے اس کے ٹوٹل کو چیک کریں۔ آخری مفاہمت سے پہلے تیار کردہ جسم کی دوسری گنتی ہو سکتی ہے۔ دونوں فائلوں کو ایک ساتھ رینڈر کریں۔** ٹیگ کرنے کے بعد** ، اور اگر رینڈرنگ ناکام ہو جاتی ہے تو روک دیں۔ مکمل لیجر GitHub کی 125,000 کریکٹر باڈی کی حد سے تجاوز کر سکتا ہے، اس لیے یہ منسلکہ میں چلا جاتا ہے اور باڈی ٹیگ کردہ اعدادوشمار کے ساتھ کیوریٹڈ ڈرافٹ کو رکھتی ہے۔

- [ ] یا دستی طور پر:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

تیسری دلیل کیوریٹڈ مارک ڈاؤن ڈرافٹ ہے: اپ گریڈ نوٹس، ہائی لائٹس اور کریڈٹس۔ اس کے بغیر، جسم کے پاس صرف ٹیگ کردہ اعدادوشمار اور منسلکہ کی طرف اشارہ ہے۔

ایک تازہ آؤٹ پٹ ڈائرکٹری استعمال کریں۔ مسودے میں دونوں کنٹریبیوٹر قطاروں کے ساتھ ایک `Release by the numbers` سیکشن شامل ہونا چاہیے۔ اگر اس کا ملحقہ `Entries by type` لیبل موجود ہے، تو اسے اس کے ٹیبل کے بعد ہونا چاہیے۔ پیش کنندہ تیار کردہ ٹیبلز کو ٹیگ شدہ ورژن سے بدل دیتا ہے اور آس پاس کی جھلکیاں رکھتا ہے۔ یہ کبھی بھی ورکنگ ٹری چینج لاگ کو نہیں پڑھتا ہے یا کنٹریبیوٹر کے ٹوٹل کی دوبارہ گنتی نہیں کرتا ہے۔ GitHub ریلیز کو شائع یا اپ ڈیٹ کرنے سے پہلے پیش کردہ باڈی اور اثاثے کا معائنہ کریں۔ پہلے کا مسودہ شائع نہ کریں۔

### تعینات کریں۔

تعیناتی کی مہارتیں لائٹ rsync فلو استعمال کریں — no `npm pack`، no `npm i -g`:

- [ ] تعیناتی کی مہارت کا استعمال کریں جو ہدف سے میل کھاتا ہے:
  - `/deploy-vps-local-cc` — local VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — دونوں
- [ ] تعینات کرنے سے پہلے، `dist/BUILD_SHA` == `git rev-parse --short HEAD` تصدیق کریں۔
- [ ] جہاں `node_modules` اصلی ہو وہاں تعمیر کو چلنا چاہیے (مین چیک آؤٹ یا `npm ci` worktree — NOT ایک ہم آہنگ ورک ٹری)
- [ ] دھواں ٹیسٹ تعینات مثال:
  - کھولیں `/dashboard/health` → چیک ورژن سٹرنگ میچ ریلیز
  - کسی معروف فراہم کنندہ کے خلاف `/v1/chat/completions` درخواست چلائیں۔
  - تصدیق کریں کہ `/api/monitoring/health` `CLOSED` سرکٹ بریکر واپس کرتا ہے۔
  - MCP ٹرانسپورٹ کے جواب کی تصدیق کریں (`/mcp` HTTP, `/mcp-sse` SSE)

### رہائی کے بعد

- [ ] PR کو کھولنے سے پہلے جو `main` اگلی ریلیز برانچ میں واپس لاتا ہے، کیٹلاگ کے اصول کو چلائیں جس کا PR سامنا کرنا پڑے گا۔ اسے PR کی اپنی برانچ پر چلائیں (ریلیز برانچ پر یہ `SKIP` پرنٹ کرتا ہے)، `BASE_SHA` ریلیز برانچ کے سرے پر سیٹ کر کے: `node scripts/i18n/check-key-completeness.mjs --mode=pr`، پھر دوبارہ `--catalog=cli` کے ساتھ۔ جائزہ کے لیے تیار PR کھولیں، مسودے کے طور پر نہیں۔
- [ ] `/capture-release-evidences-cc` چلائیں (Claude Code مہارت)
  - نئی خصوصیات کے WebP screenshots/recordings کیپچر کرتا ہے۔
  - ریلیز نوٹس / بلاگ پوسٹ کے ساتھ منسلک کرتا ہے۔
- [ ] GitHub ڈسکشنز / Discord کو ریلیز کے اعلان کے ساتھ اپ ڈیٹ کریں۔
- [ ] اگلے ورژن کے لیے سنگ میل کھولیں۔
- [ ] اگر اہم ہے: ایپ بینر کے لیے `news.json` میں بحث کو پن کریں یا پوسٹ کریں۔

### ریڈار پبلک لانچ گیٹ

ریڈار کا اعلان `active: false` کے ساتھ جان بوجھ کر کیا گیا ہے۔ مندرجہ ذیل ہر آئٹم کے ثبوت کے بعد ایکٹیویشن ایک الگ تبدیلی ہے:

- [ ] تمام اسٹیک شدہ Radar PRs ضم کر دیا گیا ہے اور ریلیز ٹپ CI سبز ہے۔
- [ ] تعینات کریں اور تصدیق کریں کہ ریڈار اسکرینیں بطور ڈیفالٹ نظر آتی ہیں اور آپٹ ان ہونے تک فیڈ کی مطابقت پذیری بیکار رہتی ہے۔
- [ ] نامی ریڈار میزبان پر `GET /planos`، `/termos`، `/privacidade`، اور `/reembolso` دھواں
- [ ] نجی سروس میں ریکارڈ آپریٹر identity/contact/address اور مالک سے منظور شدہ قانونی جائزہ
- [ ] صرف ٹیسٹ موڈ میں اسٹرائپ چیک آؤٹ اور دستخط شدہ ویب ہک کی مشق کریں۔
- [ ] منظور شدہ sender/domain کے ساتھ ایک انکرپٹڈ ٹرانزیکشنل ای میل ڈیلیوری کی مشق کریں۔
- [ ] بیک اپ کی بحالی اور ایک زیر نگرانی، بجٹ کے مطابق تحقیق کو ثابت کریں۔
- [ ] عطیہ کے ثبوت کو قبول کرنے سے پہلے BRL/PIX کی نظرثانی کی پالیسی کو منظور کریں۔
- [ ] پچھلے گیٹس کے بعد ہی عوامی چیک آؤٹ کو فعال کریں، پھر نئے `news.json` ID فعال کریں
- [ ] تصدیق کریں کہ ہوم بینر لوکلائزڈ کاپی کا استعمال کرتا ہے اور پرانے ID کو برخاست کرنے کے بعد ایک نیا ID دوبارہ ظاہر ہوتا ہے۔

## ایمبیڈڈ سروسز اسموک (v3.8.4+)

ایسی کوئی بھی ریلیز جاری کرنے سے پہلے جس میں ایمبیڈڈ سروسز کی تبدیلیاں شامل ہوں، تصدیق کریں:

### تازہ DB بوٹ (مائیگریشن ٹکراؤ پکڑتا ہے — v3.8.4 ہاٹ فکس کے بعد شامل کیا گیا)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — بوٹ کے لیے 10 سیکنڈ انتظار کریں
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` سے `"9router"` واپس آتا ہے (404 نہیں، 500 نہیں)۔ یہ تصدیق کرتا ہے کہ مائیگریشن `071_services.sql` لاگو ہوئی اور قطار سیڈ کی گئی۔
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` سے 3 قطاریں واپس آتی ہیں۔
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` سے 2 قطاریں واپس آتی ہیں (تصدیق کرتا ہے کہ `070_webhooks_kind_metadata.sql` لاگو ہوئی)۔
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` کامیاب ہوتا ہے — مستقبل کے ٹکراؤ سے تحفظ دیتا ہے۔

### 9Router

- [ ] `POST /api/services/9router/install`، 2 منٹ سے کم وقت میں `installedVersion` کے ساتھ 200 واپس کرتا ہے
- [ ] `POST /api/services/9router/start`، 30 سیکنڈ سے کم وقت میں 200 اور `state: "running"` واپس کرتا ہے
- [ ] `GET /api/services/9router/status`، `health: "healthy"` کی اطلاع دیتا ہے
- [ ] `"model": "9router/auto/..."` کے ساتھ `POST /v1/chat/completions`، 200 واپس کرتا ہے (9Router کے ذریعے اینڈ ٹو اینڈ روٹنگ)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard`، پراکسی کے اندر 9Router کا مقامی UI رینڈر کرتا ہے (براہ راست `127.0.0.1:port` iframe نہیں)
- [ ] `POST /api/services/9router/rotate-key`، `{ keyRotated: true }` واپس کرتا ہے اور سروس صاف طور پر دوبارہ شروع ہوتی ہے
- [ ] `POST /api/services/9router/stop`، 200 اور `state: "stopped"` واپس کرتا ہے
- [ ] `GET /api/services/9router/logs?tail=50`، حالیہ سطروں پر مشتمل `snapshot` ایونٹ کے ساتھ SSE اسٹریم واپس کرتا ہے
- [ ] ایسے ماحول میں انسٹالیشن جہاں PATH میں `npm` موجود نہ ہو، صارف دوست (اسٹیک ٹریس کے بغیر) خرابی کے پیغام کے ساتھ 500 واپس کرتی ہے

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install`، 2 منٹ سے کم وقت میں 200 واپس کرتا ہے
- [ ] `POST /api/services/cliproxy/start`، 30 سیکنڈ سے کم وقت میں 200 اور `state: "running"` واپس کرتا ہے
- [ ] `GET /api/services/cliproxy/status`، `health: "healthy"` کی اطلاع دیتا ہے
- [ ] `POST /api/services/cliproxy/stop`، 200 اور `state: "stopped"` واپس کرتا ہے
- [ ] `GET /api/services/cliproxy/logs?tail=50`، SSE اسٹریم واپس کرتا ہے

### سیکیورٹی ریگریشن

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start`، `403 LOCAL_ONLY` واپس کرتا ہے
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start`، `403 LOCAL_ONLY` واپس کرتا ہے
- [ ] `/api/services/*` سے ملنے والے خرابی کے جوابات میں `err.stack` یا مطلق فائل پاتھ شامل نہیں ہوتے

## v3.8.0 + چیک

کسی بھی v3.8.x ریلیز کو بھیجنے سے پہلے، ان اضافی اشیاء کی تصدیق کریں:

- [ ] `omniroute --tray` بوٹس macOS پر (systray2 `~/.omniroute/runtime/` میں انسٹال ہوا)
- [ ] `omniroute --tray` Linux پر بوٹس ( DISPLAY کی ضرورت ہے؛ اگر سیٹ نہیں ہے تو خوبصورت غلطی)
- [ ] `omniroute --tray` بوٹس Windows پر (PowerShell NotifyIcon، کوئی اضافی بائنریز نہیں)
- [ ] `omniroute config tray enable` آٹو اسٹارٹ انٹری بناتا ہے۔ غیر فعال اسے ہٹا دیتا ہے۔
- [ ] `npm install -g omniroute@<this-version>` مہلک ایگزٹ کے بغیر پوسٹ انسٹال چلاتا ہے۔
- [ ] اپ ڈیٹ پاتھ اختیاری ڈیپس کو رکھتا ہے: `omniroute update --apply` اور آٹو اپڈیٹر `npm install -g … --include=optional` چلاتے ہیں لہذا `optionalDependencies` (better-sqlite3، keytar، اور llmlingua SLM stack: `@atjsh/llmlingua-2@3.0.0`، `@huggingface/transformers`، `js-tiktoken`) ایک اپ ڈیٹ سے بچتے ہیں۔ الٹرا `modelPath` SLM ٹائر کو tinybert ماڈل کی بھی ضرورت ہوتی ہے، جو پہلے استعمال پر `${DATA_DIR}/models/llmlingua` پر خودکار طور پر ڈاؤن لوڈ ہو جاتا ہے۔ پوسٹ انسٹال (`scripts/build/colocateOptionals.mjs`) پھر SLM اختیاری بندش کو `dist/node_modules` میں تلاش کرتا ہے تاکہ کارکن ایک SINGLE `@huggingface/transformers` ^4.3.2 مثال — کو حل کرتا ہے اسٹینڈ اسٹون ٹریس بنڈل صرف ٹرانسفارمرز کو نہیں، متحرک طور پر درآمد شدہ آپشنز کو نہیں، اس لیے اس کے بغیر ورکرز کے llmlingua-2 کے خلاف ٹرانسفارمرز کو لوڈ کرنا پڑے گا۔ SLM خاموشی سے فیل ہو جائے گی۔
- [ ] `omniroute status` بغیر `.env` کے کام کرتا ہے (CLI ٹوکن پاتھ، صرف لوپ بیک)
- [ ] `curl http://localhost:20128/api/shutdown` 401 واپس کرتا ہے (ہمیشہ محفوظ راستہ)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 واپس کرتا ہے (لوپ بیک گارڈ)
- [ ] SQLite رن ٹائم پہلی بار `bundled` کو حل کرتا ہے (پلیٹ فارم کے لیے بنڈل شدہ بائنری درست)
- [ ] SQLite رن ٹائم واپس `runtime` پر آتا ہے جب `node_modules/better-sqlite3` حذف ہوجاتا ہے۔
- [ ] اسمارٹ MCP فلٹر اصلی `playwright-mcp browser_snapshot` آؤٹ پٹ کو کمپریس کرتا ہے (≥ 50% کمی)
- [ ] تمام 10 `skills/omniroute*/SKILL.md` فائلیں raw GitHub URL کے ذریعے عوامی طور پر قابل بازیافت ہیں
- [ ] آن بورڈنگ وزرڈ تازہ سیٹ اپ پر "یہ کیسے کام کرتا ہے" ٹائر ٹور مرحلہ دکھاتا ہے۔
- [ ] ہوم ڈیش بورڈ ٹائر کوریج ویجیٹ configured/active شمار دکھاتا ہے۔

---

## 3.9.0 LTS کٹ (3.8.58 میں مشق کی گئی)

v3.8.59 کے بعد اگلا ورژن 3.9.0 ہے، اور اس کی نوک دو طویل مدتی شاخیں بن جاتی ہیں: `stable/v3` (v3 LTS لائن، npm `latest`) اور `develop` (v4، 4.0.0 سے ٹکرایا، npm `nightly`)۔ branch/channel ماڈل، فارورڈ پورٹ اور لیبلز [RELEASE_STRATEGY میں ہیں .md](./RELEASE_STRATEGY.md) ; منصوبہ [ROADMAP](../../ROADMAP.md) میں ہے (فیز 3)۔ کٹ ایک بار چلتا ہے؛ 3.8.58 اسے ایک کانٹے پر ختم کرنے کی مشق کرتا ہے، اور 3.8.59 [GO/NO-GO چیک لسٹ](./LTS_GO_NO_GO.md) کے ساتھ بند ہوتا ہے۔

### ڈرائی رن (صرف پڑھنے کے لیے، کسی بھی وقت محفوظ)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` کچھ بھی نہیں چلاتا: یہ git اور `gh` پڑھتا ہے اور پوری ترتیب — پیشگی شرائط کو پرنٹ کرتا ہے (ماخذ حل کرتا ہے، سورس ریپوزٹری کی پوری تاریخ ہوتی ہے — ایک اتلی کلون `stable/v3` آگے نہیں بڑھا سکتا، وصول کرنے والا فریق پہلے گرافٹ شدہ پیرنٹ پر پیک کو مسترد کرتا ہے، لہذا پہلے سے پہلے — ٹیگ کو کاٹ دیں یا پہلے سے موجود `git fetch --unshallow origin` ٹیگ کو کاٹ دیں۔ `package.json` ٹارگٹ ورژن ہے، `release-freeze` ایشو کھلا ہے، موجودہ ریلیز برانچ پر کوئی کھلا `Release branch not green` ایشو نہیں ہے — ایسی برانچ جو موجود نہیں ہے رپورٹ `?` نامعلوم، کبھی گرین — اومنی-قطار ریلیز PRs کو نہیں لاتا ہے (G11: `config/merge-queue/config.json` `live`، اس کا `bases` ریلیز برانچ کا انتظام کرتا ہے، `mode` `release/*` قوانین ابھی بھی موجود ہیں) ڈیلیٹ اور force-push، اور `stable/v3` اور `develop` ابھی تک موجود نہیں ہیں)، دو برانچ سٹیپس، جو غیر فعال ورک فلو کو متحرک کرتے ہیں اور `if:` حالات درست ہو جاتے ہیں (اور جو ریپوزٹری کے متغیر کے ذریعے گیٹ رہتے ہیں یا کینونیکل ریپوزٹری پر پن ہوتے ہیں)، متوقع ڈسٹ ٹیگز (`latest` → `next` and the `nightly` 9. `0` = `RESULT: READY` باہر نکلیں , `1` = بلاک کرنے کی پیشگی شرط ناکام ہوگئی (`✗`) , `2` = استعمال کی خرابی۔ `--advisory <id,...>` چیک کو چھپائے بغیر انتباہ (`!`) میں نیچے کر دیتا ہے۔

اصلی کٹ کے ڈرائی رن کو چلائیں جب کہ 3.9.0 ریلیز فریز ابھی بھی کھلا ہے — ٹیگ کے بعد اور فیز 12c کے منجمد ہونے سے پہلے شاخیں بنتی ہیں۔

### 3.8.58 ریہرسل (صرف کانٹا)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

ڈویلپمنٹ بمپ کمٹ گٹ پلمبنگ کے ساتھ بنایا گیا ہے (کوئی کام کرنے والے درخت کو چھوا نہیں ہے) اور سائیکل اوپن کمٹ کے طور پر وہی پانچ فائلوں کو ٹکراتے ہیں: `package.json`، `open-sse/package.json`، `electron/package.json`، `package-lock.json` اور `docs/openapi.yaml`۔ `[4.0.0]` CHANGELOG سیکشن اور اس کے i18n آئینے `develop` کے بعد، اس کے پہلے PR سے پہلے کھولے جاتے ہیں۔ اسکرپٹ کبھی بھی npm dist-tags — کو تبدیل نہیں کرتا ہے جو سکریچ پیکیج پر ہیں۔

### PR پیش نظارہ آرٹفیکٹ (ایک بار بنائیں، اسی بائٹس کو فروغ دیں)

`.github/workflows/preview-artifact.yml` PR ہیڈ سے ایک پروڈکشن ٹربال بناتا ہے اور اس کی درست تعمیر (#8084 سلائس (a)) کی توثیق کرتا ہے۔ صرف ایک ہی ذخیرہ PRs ؛ کچھ بھی شائع نہیں ہوا.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

The run does `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, packs the tarball, runs `npm run check:pack-boot` (fake secrets, ephemeral data dir), re-packs and fails unless the digest is identical, then records `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy — `scripts/release/artifact-identity.mjs`) and attests the tarball in a separate job. Promoting a preview means installing that tarball: never rebuild from source.

### کٹ (3.9.0، GO کے بعد)

1. GO [LTS_GO_NO_GO میں ریکارڈ کیا گیا .md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` پرنٹس `RESULT: READY`
3. `origin` پر ہاتھ سے شاخیں بنائیں ان کمانڈز کے ساتھ جو ڈرائی رن پرنٹس — اسکرپٹ `origin` پر جانے سے انکار کرتی ہے۔ نظرثانی شدہ ڈیولپ کمٹ کو دوبارہ استعمال کرنے کے لیے، پہلے اپنے کانٹے کے خلاف 3.9.0 ٹپ پر `--execute` ریہرسل چلائیں۔ یہ دونوں پرنٹ کرتا ہے SHAs، اور ایک ہی کمٹ کو آگے بڑھایا جا سکتا ہے:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. پہلے PR لینڈ کرنے سے پہلے `stable/v3` اور `develop` + حفاظت کریں۔
5. غیر فعال ورک فلو برانچ کے وجود سے آن ہوتے ہیں: `forward-port.yml` ( `stable/v3` کی طرف دھکیلیں)، `validate-stable-pr.yml` (PRs سے `stable/v3`) اور `nightly-v4-build.yml` ( `develop` بناتا ہے)۔ گو لائیو سے پہلے، `secrets.FORWARD_PORT_TOKEN` ریپوزٹری سیکریٹ سیٹ کریں (لہذا CI فارورڈ-پورٹ PRs پر چلتا ہے)؛ رات کی اشاعت اس وقت تک بند رہتی ہے جب تک کہ مالک ریپوزٹری متغیر `vars.NIGHTLY_PUBLISH` کو `true` پر سیٹ نہیں کرتا اور npm ٹرسٹڈ پبلشنگ `nightly-v4-build.yml` قبول نہیں کرتی۔ چینل کی ریزولوشن `scripts/release/dist-tag.mjs` ہے، وہی حل کرنے والا `npm-publish.yml` استعمال کرتا ہے۔
6. چینلز کی تصدیق کریں: `npm view omniroute dist-tags --json` `latest` = 3.9.0 دکھاتا ہے اور v4 شائع ہونے تک کوئی `next` / `nightly` نہیں۔
7. رول بیک، اگر ضرورت ہو: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` اور `npm dist-tag add omniroute@3.8.59 latest`۔

---

## رول بیک

اگر ریلیز میں کوئی سنگین مسئلہ ہو:

1. `gh release edit vX.Y.Z --prerelease` (اسے تازہ ترین ریلیز نہ ہونے کے طور پر نشان زد کرتا ہے)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (صرف اس صورت میں جب صارفین نے ابھی تک اسے اختیار نہ کیا ہو)
3. یا: `release/vX.Y.0` پر ہاٹ فکس → پیچ ریلیز `vX.Y.(Z+1)`
4. GitHub Discussions اور Discord میں فوری طور پر اطلاع دیں

## سخت اصول

- کبھی بھی براہِ راست `main` میں کمٹ نہ کریں
- `main` یا `release/*` برانچز پر کبھی بھی `git push --force` استعمال نہ کریں
- Husky ہکس (`--no-verify`) کو کبھی نظر انداز نہ کریں
- کبھی بھی راز، اسناد، یا `.env` فائلیں کمٹ نہ کریں
- کوریج ≥60/60/60/60 (اسٹیٹمنٹس/لائنز/فنکشنز/برانچز) برقرار رہنی چاہیے
- `src/`، `open-sse/`، `electron/`، یا `bin/` میں پروڈکشن کوڈ تبدیل کرتے وقت ہمیشہ ٹیسٹس شامل یا اپ ڈیٹ کریں

## خودکار سنک جانچ

PR کھولنے سے پہلے ڈاکیومنٹیشن سنک گارڈ مقامی طور پر چلائیں:

```bash
npm run check:docs-sync
```

CI بھی `.github/workflows/ci.yml` (lint جاب) میں یہ جانچ چلاتا ہے۔

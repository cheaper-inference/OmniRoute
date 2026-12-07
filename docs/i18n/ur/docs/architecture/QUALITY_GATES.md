# Quality Gates Reference (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

یہ دستاویز OmniRoute میں تمام CI کوالٹی گیٹس کے لیے مستند حوالہ ہے۔
یہ ہر گیٹ، اس کی توثیق کے دائرے، اس کے چلنے والے CI جاب، آیا یہ
ratchet baseline یا pass/fail پالیسی استعمال کرتا ہے، اور آیا یہ بلڈ کو روکتا ہے یا صرف مشاورتی ہے، کی وضاحت کرتی ہے۔

مختصر خلاصے اور allowlist پالیسی کے لیے `AGENTS.md` میں
"کوالٹی گیٹس اور Ratchets" سیکشن دیکھیں۔ اسی نظام کے تنقیدی جائزے، پختگی کی درجہ بندی، اور
ٹول سے غیر وابستہ نقل کے منصوبے کے لیے
[کوالٹی گیٹ پلے بُک](../ops/QUALITY_GATE_PLAYBOOK.md) دیکھیں۔

---

## گیٹ کی فہرست اور عمل درآمد کے پروفائلز

### امیدوار کا داخلہ

CI اور Quality Gates ورک فلو ہر ایک ایک مستحکم فیصلہ جاری کرتا ہے: `Gate / CI` اور
`Gate / Quality`۔ ان کی ورژن شدہ داخلہ پالیسی ہر upstream جاب کو لازمی یا مشاورتی
قرار دیتی ہے۔ قابل اطلاق لازمی جاب کا کامیاب ہونا ضروری ہے: غائب، منسوخ شدہ،
اسکیپ شدہ، زیر التوا اور نامعلوم نتائج PASS قائم نہیں کر سکتے۔ ایک درست docs-only یا
catalog-only درجہ بندی code lane کو غیر قابل اطلاق بنا سکتی ہے؛ code کے بغیر PR اس کے
بجائے `test-doc-pinned` جاب (شرط `pr-without-code`) کا پابند ہوتا ہے؛ draft PR ایک
قبول شدہ امیدوار نہیں ہوتا۔ `hotfix` لیبل ثبوت سے استثنا نہیں دیتا۔

دونوں ورک فلو main/release برانچز میں جانے والے PRs، `main` پر pushes، manual dispatch
اور merge-group ایونٹس کا احاطہ کرتے ہیں۔ Push، dispatch اور merge-group مکمل انتخاب
چلاتے ہیں۔ `release/**` پر pushes انہیں شروع نہیں کرتے (2026-10-18): ہر تبدیلی اپنے PR
پر میٹرکس پہلے ہی چلا چکی ہوتی ہے اور merged combination Release-Green کا کام ہے
(`docs/ops/RUNNER_BOX.md` → Hosted lane)۔
Forks اور merge groups ان جابز کے لیے hosted runners استعمال کرتے ہیں جو بصورت دیگر
self-hosted runners منتخب کرتے؛ rollout سے پہلے کافی hosted capacity کی تصدیق ضروری ہے۔

ایک عام PR تیز انتخاب چلاتا ہے۔ داخلہ پالیسی کی `full-code` lanes (package artifact،
Electron smoke، Bun SQLite، ecosystem اور protocol clients) صرف Mergify queue draft یا
مکمل run پر چلتی ہیں:
`gh workflow run ci.yml --ref <branch>`۔
Integration suite (`test-integration`، دو shards) نے 2026-11-28 کو ان lanes کو چھوڑ دیا
اور اب ہر ready code PR پر چلتی ہے: جب یہ صرف omni-queue batch میں چلتی تھی، تو ایسا PR
جو integration test توڑتا تھا اپنے طور پر green اور batch میں red ہوتا تھا۔

Browser E2E (`test-e2e`، نو shards، شرط `e2e-surface`) نے بھی اسی وجہ سے 2026-11-29 کو
ان کا ساتھ چھوڑ دیا: #21442 نے dashboard modal بدلا، اپنے CI پر E2E کو skip کیا اور
omni-queue batch میں ایک spec ناکام کر دیا۔ مکمل run پھر بھی ہر ایسے diff کے لیے اسے
چلاتا ہے جس میں tests-only نہ ہونے والا code ہو۔
جب diff E2E surface کو چھوتا ہو تو ready PR اسے چلاتا ہے اور `Gate / CI` اسے لازمی قرار
دیتا ہے؛ دیگر PRs اسے skip کرتے ہیں۔ Surface ایک classifier output ہے، `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`)، جسے جاب کی
`if` اور داخلہ شرط دونوں پڑھتی ہیں۔ یہ دیکھتا ہے کہ PR base tip کے اوپر کیا تبدیل کرتا
ہے: merge commit کی وہ فائلیں جنہیں run checkout کرتا ہے، اس کے پہلے parent کے مقابل
(`scripts/quality/pr-merge-files.mjs`، `--e2e-surface-from` کے ساتھ پاس کیا گیا)۔
دیگر flags `base.sha..head.sha` پڑھتے ہیں، اور base سے پیچھے PR پر وہ diff branch point
کے بعد base میں ہونے والی تبدیلیوں کو بھی الٹی سمت میں دکھاتا ہے (#21344، 103 commits
پیچھے: 8 کے مقابل 333 فائلیں)۔ جب merge commit کی فہرست نہیں پڑھی جا سکتی،
`e2eSurface` `true` ہوتا ہے۔ Surface یہ ہے:

- interface: `ui` change domain (`src/app/(dashboard)/**` اور
  `src/shared/components/**`)، `src/app/**` کا باقی حصہ جس میں `src/app/api/**` اور
  route handlers شامل نہ ہوں (dashboard سے باہر کے pages، layouts،
  `globals.css`، error pages)، اور vendored kit `packages/ui-kit/**`؛ ہر صورت میں
  ان کے tests اور documents کے بغیر؛
- وہ entries جن سے ہر page گزرتا ہے: `src/proxy.ts` اور `src/server/authz/**`
  (authz pipeline ہر page تک رسائی کا فیصلہ کرتی ہے، `/login` تک رسائی بھی شامل ہے)،
  `next.config.*`، `postcss.config.*`، `package-lock.json` (`next`، `react` یا
  `@playwright/test` کا bump app یا suite کے اپنے runner کو بدلتا ہے)،
  `src/i18n/request.ts` اور `src/i18n/routeNamespaces.generated.json`؛ ان کے tests اور
  documents کے بغیر؛
- suite کی اپنی فائلیں: `tests/e2e/**`، وہاں موجود `*.test.*` فائلوں کے بغیر
  (`ecosystem`، `protocol-clients` اور `system-failover` دیگر جابز سے متعلق ہیں؛
  Playwright کا `testMatch` `**/*.spec.ts` ہے، اس لیے شمار specs اور ان کے ساتھ موجود
  وہ modules ہوتے ہیں جنہیں وہ import کرتے ہیں)،
  `playwright.config.*`، `scripts/quality/balance-e2e-shards.mjs`،
  `config/quality/e2e-timings.json` اور `scripts/dev/run-next-playwright.mjs`
  (وہ server جسے Playwright شروع کرتا ہے)۔

جان بوجھ کر شامل نہیں کیے گئے، تاکہ ایسا PR بھی پہلے omni-queue batch میں E2E specs
پورے کرے:

- صرف `package.json`: اس کے scripts اکثر تبدیل ہوتے ہیں اور app کو نہیں بدلتے
  (dependency bump `package-lock.json` بھی بدلتا ہے، جو شمار ہوتا ہے)؛
- `public/**`: static files جنہیں server جوں کا توں serve کرتا ہے؛
- `src/i18n/messages/**`: catalog-only diff code نہیں ہے، اس لیے اس کے لیے E2E جاب کو
  درکار build نہیں چلتا، اور translation wave release سے متعلق ہے؛
- ان paths سے باہر shared hooks اور stores: import graph کے بغیر کوئی path prefix انہیں
  متعین نہیں کرتا؛
- backend code: `src/app/api/**` اور `src/app/**` کے تحت ہر Next route handler
  (`route.ts`، `.tsx`، `.js`، `.mjs`)، جیسے `src/app/a2a/route.ts`
  اور `src/app/healthz/route.ts`۔ `src/app/(dashboard)/**` کے تحت موجود handler
  `ui` domain میں رہتا ہے۔

اس شرط کے باعث `Gate / CI` سے پہلے نو shards کے پابند PRs، surface پر موجود feature
PRs کے علاوہ، یہ ہیں:

- `main` کے لیے release PR، جب وہ draft سے باہر آ جائے: اس کا merge commit پورا cycle
  ساتھ لاتا ہے؛
- sync-back PRs (`main` کو اگلے `release/vX.Y.Z` میں لانے والے)، جن کا merge interface
  فائل یا اوپر دی گئی entries میں سے کسی ایک کو ساتھ لاتا ہے؛
- robot PR از `chore/derived-refresh`، جب یہ `config/quality/e2e-timings.json` کو بدلتا ہے۔

ہر JSON receipt checked-out SHA، workflow run اور attempt کی شناخت کرتی ہے۔
CLI checkout/event SHA کے عدم مطابقت کو مسترد کرتا ہے۔ Workflow tests پالیسی کی رکنیت
کو verdict job کی `needs` فہرست سے باندھتے ہیں، تاکہ کوئی نئی یا حذف شدہ lane خاموشی
سے غائب نہ ہو سکے۔ Receipts اپنے workflow کا احاطہ کرتی ہیں، publication، deployment
یا کسی موجودہ advisory scanner کے اندرونی حصوں کا نہیں۔ Branch rules میں دونوں check
names فعال کرنا ایک الگ انتظامی تبدیلی ہے؛ ان جابز کو شامل کرنا بذاتِ خود کسی branch
کو محفوظ نہیں کرتا۔

### Merge queue

> **2026-11-19: Mergify merge queue ریٹائر کر دی گئی ہے** (مالک کا فیصلہ)۔ `.mergify.yml` اب
> queue کی وضاحت نہیں کرتی اور pull request کو merge یا rewrite کرنے والی Mergify commands کو
> مسترد کرتی ہے۔ Release PRs کو repository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) کے تحت، omni-queue کے live mode میں چلنے تک،
> دستی طور پر merge کیا جاتا ہے، اور اس کے بعد omni-queue کے ذریعے ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md))۔
> ذیل میں بیان کردہ Mergify drafts کو handle کرنے والا workflow اب بھی `ci.yml` اور `quality.yml`
> میں موجود ہے، لیکن اب کوئی Mergify draft نہیں کھولا جاتا۔

`queue` label کسی PR کو Mergify queue (`.mergify.yml`) میں بھیجتا ہے۔ Mergify
`mergify/merge-queue/` branch پر ایک draft PR کھولتا ہے، CI وہاں مکمل selection چلاتی ہے، اور
اصل PR اس وقت merge ہوتا ہے جب `Gate / CI`، `Gate / Quality` اور
`Merge integrity (changelog + generated skills)` کامیاب ہو جائیں۔

dequeue کے بعد push ہمیشہ PR کو دوبارہ queue میں شامل نہیں کرتا۔ اس پر `@mergifyio queue` comment کریں۔

### PR کے title/body میں edits اور retargets

`ci.yml`، `quality.yml` اور `api-route-typecheck.yml`، `pull_request` کے `edited`
event کو سنتے ہیں، جسے GitHub دو مختلف چیزوں کے لیے بھیجتا ہے:

- **Base change** (retarget، جیسا کہ ہر release-freeze پر ہوتا ہے)۔ Event میں
  `changes.base` شامل ہوتا ہے۔ Run اپنے نئے base پر head کی validation بالکل
  `synchronize` کی طرح، shared concurrency group میں کرتا ہے، لہٰذا پرانے base پر موجود
  stale run منسوخ ہو جاتا ہے۔
- **Title یا body edit** (`changes.title` یا `changes.body`، `changes.base` کے بغیر)۔ Bots ہر
  pull request کے لیے کئی edits کرتے ہیں: Mergify اپنے drafts میں queue summary لکھتا ہے،
  CodeRabbit اپنی summary، اور Blacksmith app اپنا footer۔ ایسا run اپنا الگ concurrency
  group (`-metadata-edit-<run_id>`) لیتا ہے، اس لیے یہ اسی head پر موجود حقیقی run کو منسوخ
  نہیں کر سکتا، اور ہر job، بشمول `Merge integrity`، skip ہو جاتی ہے۔ Run کا نتیجہ
  `skipped` ہوتا ہے۔

ایسا `edited` event جس میں کسی تبدیلی کا نام نہ ہو، سب کچھ چلاتا ہے۔

Skipped job کا نام اس کے غیر-evaluated `name:` expression سے لیا جاتا ہے، لہٰذا ہر وہ job جس کا check
کوئی consumer نام سے پڑھتا ہے (`Gate / CI`، `Gate / Quality`،
`Merge integrity (changelog + generated skills)`، `API Route Typecheck`) ایک expression name رکھتی ہے۔
اس کے بعد edit run کی skipped job مطلوبہ نام کبھی حاصل نہیں کرتی، اور حقیقی run کا check branch
rules، Mergify اور omni-queue کے لیے اس نام کا سب سے نیا check رہتا ہے۔ مطلوبہ نام والا skipped
check branch rules کے لیے passed اور Mergify کے لیے failed سمجھا جاتا، جس کی وجہ سے
#18961 کو ایک موقع پر (2026-11-04) dequeue کر دیا گیا۔
omni-queue کسی ایسے run کو، جس کا نتیجہ `skipped` ہو، اس head پر موجود حقیقی runs پر غالب نہیں آنے دیتا
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired))۔
اس contract کو `tests/unit/ci-mergify-candidate.test.mjs` اور
`tests/unit/merge-queue/workflows.test.mjs` میں pinned کیا گیا ہے۔

### acceptance reducer میں محفوظ ثبوت

`scripts/quality/validate-release-acceptance.mjs` فراہم کردہ plan اور اس کے
manifests کو reduce کرتا ہے؛ یہ ثابت نہیں کرتا کہ plan مکمل release pipeline کا احاطہ کرتا ہے۔
اس کی reports واضح طور پر `releaseAcceptance: false` مقرر کرتی ہیں، خواہ وہ plan
`VERIFIED` ہی کیوں نہ ہو۔ `release-acceptance.yml` workflow اب بھی حقیقی build، package، boot
یا promotion receipts کے بجائے shadow fixtures استعمال کرتا ہے۔

CLI کو محفوظ شدہ evidence کی تصدیق کے لیے `--evidence-root` درکار ہے۔ Files کو
`<evidence-root>/<artifact_id>/<member>` کے طور پر resolve کیا جاتا ہے اور SHA-256 سے hash کیا جاتا ہے۔
Evidence کے بغیر PASS record، غائب یا تبدیل شدہ file، غیر محفوظ path یا symlink
verification کو روک دیتا ہے۔ غائب files خالی کامیاب logs کے مساوی نہیں ہوتیں۔ موجودہ
SHA/run/attempt checks بدستور آزاد ہیں: مطابقت رکھنے والے bytes کسی stale receipt کو درست نہیں کر سکتے۔
File integrity، execution authenticity یا artifact promotion کا ثبوت نہیں ہے۔

### Static scan inventory

Versioned npm-alias inventory اور static-scan membership
`config/quality/gate-manifest.json` میں موجود ہیں۔ `package.json` کے خلاف script names اور exact
commands کی validation کے لیے `npm run check:gate-manifest` چلائیں؛ additions، removals اور
command drift، local hook اور CI کے change-classification jobs، دونوں کو fail کر دیتے ہیں۔
Alias، workflow job، matrix instance یا test case نہیں ہوتا: ان counts کو interchangeable
نہیں سمجھا جا سکتا۔

منتخب aliases کو execute کیے بغیر inspect کرنے کے لیے `npm run quality:scan -- --list` یا
`npm run quality:scan:fast -- --list` استعمال کریں۔ Runner npm entrypoint کو invoke کرتا ہے،
لہٰذا اس کا runtime (configured ہونے پر Bun سمیت) برقرار رہتا ہے۔
Manifest ان profiles سے باہر کے aliases کو separately invoked کے طور پر record کرتا ہے،
اور maintenance commands کو read-only scan profiles میں ممنوع قرار دیتا ہے۔

یہ profiles صرف static scan کا احاطہ کرتی ہیں۔ یہ product tests، coverage، packaging، external
checks یا candidate کی مکمل release acceptance کی تصدیق نہیں کرتیں۔ Workflow admission منسلک
`config/quality/admission-policy.json` اور `scripts/quality/admission-verdict.mjs` استعمال کرتا ہے۔
Release-observer profiles الگ رہتی ہیں؛ ان کے قابلِ اطلاق checks اور receipts کا الگ سے معائنہ کریں۔
Full observer کے static commands `config/quality/release-green-static-profile.json` میں بیان کیے گئے ہیں،
جن میں `audit:deps`، mutation-test selection اور translation checks شامل ہیں۔ Loader، npm commands
کو package.json اور modeled CI/Quality declarations کے خلاف validate کرتا ہے؛ shell tokens کو
arguments کے طور پر execute کرنے کے بجائے drift کو reject کرتا ہے۔ Required scanner
SKIP/INCOMPLETE output، PASS قائم نہیں کر سکتا۔ Profile اپنی external exclusions record کرتی ہے
اور hosted coverage، test matrices، package یا deployment evidence کی جگہ نہیں لیتی۔ ذیل میں موجود
prose inventory ایک reference ہے، اس بات کا ثبوت نہیں کہ کوئی gate واقعی چلا تھا۔

Scripts `scripts/check/` (policy gates) اور `scripts/quality/` (ratchet engine) کے تحت موجود ہیں۔
CI کا source of truth `.github/workflows/ci.yml` ہے۔

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml`، main/release PRs، pushes to `main`،
dispatch اور merge groups پر CI کو مکمل کرتا ہے۔ PRs تیز رفتار جانچوں کے لیے
path-filtered ہیں۔ مستقل طور پر غیر فعال duplicate build کو ہٹا دیا گیا ہے؛ حقیقی
build/package/boot checks CI میں برقرار ہیں۔ unit suite اور vitest صرف CI میں چلتے ہیں
(`Unit Tests (N/16)` اور `Vitest`)۔

| Job                                              | Scope                                                                                                                            | Blocking        |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs؛ API docs refs اور docs-all                                                                                        | ہاں             |
| `Fast Quality Gates`                             | Code PRs؛ وہ static checks جو ci.yml کا کوئی job نہیں چلاتا، new-code ratchets، TS7 ratchet، بھولے ہوئے sibling tests (advisory) | ہاں             |
| `Impacted unit tests (TIA shadow)`               | Code PRs؛ تبدیلی سے متاثر ہونے والے unit tests، #8084 کے ثبوت کے طور پر (`Gate / Quality` سے باہر)                               | نہیں            |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs؛ changelog اور generated skill sync                                                                                | ہاں، forks سمیت |

#### بھولے ہوئے sibling tests کی رپورٹ

`npm run check:forgotten-sibling-tests`، `Fast Quality Gates` کے ایک advisory step کے طور پر چلتا ہے اور
test-impact map کے پیچھے موجود import resolver کو دوبارہ استعمال کرتا ہے۔
ہر تبدیل شدہ production module کے لیے یہ تعیّن شدہ
`changed module/symbol -> static consumer -> candidate sibling test` chains کی رپورٹ دیتا ہے، جب candidate
test pull-request diff میں موجود نہ ہو۔ Markdown summary اور JSON result کو
`forgotten-sibling-tests` workflow artifact کے طور پر برقرار رکھا جاتا ہے، تاکہ کسی بھی blocking rollout سے پہلے
calibration کی جا سکے۔

Barrel re-exports اور dynamic imports صرف resolution diagnostics ہیں؛ وہ کبھی بھی
blocking finding پیدا نہیں کرتے۔ Reviewed exceptions
`config/quality/forgotten-sibling-allowlist.json` میں موجود ہیں۔ ہر entry میں consumer اور candidate
test کا نام دینا، مخصوص جواز فراہم کرنا، اور GitHub issue یا pull request سے لنک کرنا ضروری ہے۔ ناقص
entries کو fail closed کیا جاتا ہے۔ Exceptions حذف شدہ candidate test یا ایسے diff کو suppress نہیں کر سکتیں جو `.skip`/`.todo`
شامل کرے؛ assertions کو کمزور کرنا اور masking کی دیگر صورتیں آزادانہ طور پر blocking
`check:test-masking` gate کے زیر انتظام رہتی ہیں۔

### Job: `lint`

یہ `main` یا `release/**` کے لیے منظور شدہ PRs میں code changes پر چلتا ہے۔ ناکامی کی صورت میں merge روکتا ہے۔

| اسکرپٹ (`npm run ...`)            | توثیق کرتا ہے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | مسدود کن                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | Node.js ورژن معاونت یافتہ حد کے اندر ہے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ہاں                                     |
| `check:cycles`                    | تمام `src/` + `open-sse/` میں سرکلر امپورٹس (AST پر مبنی، tsconfig `paths` حل شدہ)۔ جب بھی کوئی سائیکل موجود ہو تو Bare ہمیشہ 1 سے خارج ہوتا ہے (‏#15281 کے بعد fail-closed) اور SCCs کی فہرست دیتا ہے۔ `check:cycles:ratchet` (جسے CI چلاتا ہے) اس وقت بلاک کرتا ہے جب تعداد `quality-baseline.json` میں موجود `metrics.cycles` کی حد سے تجاوز کرے — فی الحال 14، `direction: down`، لہٰذا یہ صرف کم ہو سکتی ہے (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ہاں (ریچیٹ)                             |
| `check:boundary`                  | `open-sse → src` کپلنگ: انجن سے ایپ میں منفرد فائل-سے-فائل امپورٹس (`scripts/quality/measure-boundary.mjs`؛ ایج لسٹ v4 کور/ماڈیول-اسپلٹ اصلاحی بیک لاگ ہے)۔ Bare = مشاورتی رپورٹ (‏`quality:boundary` کے مساوی)۔ `check:boundary:ratchet` (جسے CI چلاتا ہے، اور جو `quality.yml` کے fast-gates ریچیٹ لوپ میں بھی شامل ہے) اس وقت بلاک کرتا ہے جب تعداد `quality-baseline.json` میں موجود `metrics.boundaryOpenSseToSrc` کی حد سے تجاوز کرے — ناپی گئی 771 پر ابتدائی طور پر مقرر، `direction: down`؛ `--update` اسے صرف کم کر سکتا ہے؛ PRs پر بیس کے نسبت (`--base-ref`، ذیل میں دیکھیں)                                                                                                                                                                                                                                                                                                                                                                                                                                                | ہاں (ریچیٹ)                             |
| `check:route-validation:t06`      | تمام روٹس پر Zod اسکیما موجود ہیں (درجہ 6 پالیسی)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ہاں                                     |
| `check:any-budget:t11`            | `@ts-expect-error // any` کی تعداد بجٹ سے زیادہ نہیں ہوتی (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ہاں                                     |
| `check:provider-consistency`      | `providers.ts` میں موجود ہر provider کی `providerRegistry.ts` میں مماثل اندراج موجود ہے (اور اس کے برعکس، allowlist کے دائرے میں)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ہاں                                     |
| `check:model-lifecycle`           | ہاتھ سے برقرار رکھی جانے والی تین routing tables، checked-in lifecycle snapshot (#11503) کے ساتھ مطابقت رکھتی ہیں: `FITNESS_TABLE` (`taskFitness.ts`) کسی ایسے retired id کا اسکور نہیں بناتا جسے `REGISTRY` route کر سکتا ہو؛ ہر `BUILT_IN_ALIASES` target، `REGISTRY` میں موجود اور retired-id snapshot میں غیر موجود ہوتا ہے؛ `REGISTRY` میں موجود ہر retired id کو forward کیا جاتا ہے یا `allowedRetiredInCatalog` میں درج کیا جاتا ہے؛ اور `DEFAULT_DEGRADATION_MAP` کا کوئی source یا target اس snapshot میں retired کے طور پر موجود نہیں ہوتا۔ یہ ثابت نہیں کرتا کہ کوئی model فی الحال کسی live upstream کے ذریعے serve ہو رہا ہے۔ Offline — `config/quality/model-lifecycle.json` کے مقابل موازنہ کرتا ہے، جسے ہاتھ سے `npm run quality:refresh-model-lifecycle` (network؛ CI میں wired نہیں) کے ذریعے تازہ کیا جاتا ہے۔ `allowedRetiredInCatalog` ایک burn-down ratchet ہے: کوئی entry صرف tracking issue کے ساتھ شامل کریں۔                                                                                                 | ہاں                                     |
| `check:fetch-targets`             | client-side `src/` میں موجود ہر `fetch("/api/...")` کسی حقیقی `route.ts` پر resolve ہوتا ہے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ہاں                                     |
| `check:deps`                      | repo میں موجود ہر `package.json` میں شامل تمام `npm install`-able deps، `dependency-allowlist.json` میں موجود ہیں؛ نئے unpinned یا slopsquatted packages کی نشاندہی کی جاتی ہے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | ہاں                                     |
| `audit:deps`                      | تمام پانچ independent lockfiles (root، Electron، OpenCode plugins v1/v2 اور provider) کا npm audit۔ High اور critical advisories، ان roots کی `package.json` یا `package-lock.json` میں تبدیلی کرنے والی pull request کو، اور ہر non-PR run کو (nightly Release-Green base-red کھولتا ہے)، روک دیتی ہیں؛ دیگر pull requests کو warning ملتی ہے۔ `config/quality/dependency-audit-exceptions.json` میں موجود reviewed، expiring exceptions (جنہیں `check:vuln-ratchet` کے ساتھ شیئر کیا جاتا ہے) کسی dev-only package کی درج شدہ، non-critical advisories کا احاطہ کر سکتی ہیں؛ ذیل میں "Dependency advisory exceptions" دیکھیں۔ Missing یا failed audits INCOMPLETE ہوتے ہیں اور عمل کو روک دیتے ہیں۔ ہر scope کے lock hashes اور reports محفوظ رکھے جاتے ہیں۔                                                                                                                                                                                                                                                                          | ہاں                                     |
| `check:lockfile`                  | `package-lock.json` کی سالمیت — https رجسٹری، سالمیتی ہیشز، کسی میزبان کے اووررائیڈز کے بغیر                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ہاں                                     |
| `check:licenses`                  | پروڈکشن انحصارات کے لیے SPDX لائسنس کی اجازت یافتہ فہرست                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ہاں                                     |
| `check:tracked-artifacts`         | کوئی بلڈ آرٹی فیکٹس / commit کیے گئے `node_modules` سملِنکس نہیں (husky pre-commit میں بھی چلتا ہے؛ pre-push دانستہ طور پر ہلکا ہے — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ہاں                                     |
| `check:ai-attribution`            | PR commits، عنوان یا متن میں کوئی AI/bot `Co-Authored-By` ٹریلر یا AI-generation فوٹر نہیں — سخت اصول #16 (`quality.yml` کے fast-gates loop میں PR→`release/**` کے لیے — event payload پڑھتا ہے، PRs کے باہر no-op — اور PR→`main` کے لیے `ci.yml` lint میں صرف PR والا step؛ نیز husky `commit-msg` hook؛ انسانی co-authors کی اجازت ہے؛ #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | ہر Vitest exclusion میں ایک tracking issue کا نام دیا گیا ہو اور وہ `config/quality/vitest-exclusions.json` میں موجود ہو (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ہاں                                     |
| `check:file-size`                 | سورس فائلیں (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` کے اندر رہیں اور ٹیسٹ فائلیں (`*.test.ts(x)`) `testCap` کے اندر؛ `file-size-baseline.json` میں منجمد فائلیں (`frozen` / `testFrozen`) اپنے ریکارڈ شدہ حجم سے زیادہ نہیں بڑھنی چاہییں                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ہاں                                     |
| `check:error-helper`              | ایگزیکیوٹرز/ہینڈلرز میں ایرر رسپانسز `buildErrorBody()` / `sanitizeErrorMessage()` استعمال کرتے ہیں (سخت اصول #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | ہاں                                     |
| `check:migration-numbering`       | مائیگریشن فائل کے نام: پرانی `001`–`241` سیریز منجمد ہے اور نئی فائلیں `YYYYMMDDHHMMSS_<description>.sql` ہوتی ہیں۔ PR بیس کے مقابلے میں یہ حذف شدہ مائیگریشن، مطابقتی اندراج کے بغیر تبدیل شدہ نام، اور ایسی بے ترتیب یا ترمیم شدہ مائیگریشن کو مسترد کرتا ہے جس کا حتمی اسکیما کم्यूٹ نہ کرتا ہو۔ یہ husky پری-کمیٹ ہُک میں بھی چلتا ہے جب کمیٹ `src/lib/db/migrations/` کے تحت کسی فائل کو اسٹیج کرتا ہے (صرف ناموں، ڈپلیکیٹس اور منجمد سیریز کی جانچ؛ بیس کے ساتھ موازنہ CI میں ہی رہتا ہے — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:public-creds`              | `publicCreds.ts` کے باہر کوئی لفظی OAuth `client_id`/`client_secret` یا Firebase Web کیز موجود نہ ہوں (سخت اصول #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ہاں                                     |
| `check:db-rules`                  | `src/lib/db/` ماڈیولز کے باہر کوئی خام SQL نہ ہو؛ `localDb.ts` سے کوئی بیرل-امپورٹ نہ ہو (سخت اصول #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ہاں                                     |
| `check:known-symbols`             | اپنے ڈسپیچ ٹیبلز میں رجسٹرڈ پرووائیڈر ایگزیکیوٹرز، روٹنگ اسٹریٹیجیز اور ٹرانسلیٹرز، ڈسک پر موجود فائلوں سے مطابقت رکھتے ہوں — کوئی یتیم یا غیر معلنہ سمبل نہ ہو                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ہاں                                     |
| `check:route-guard-membership`    | ہر وہ روٹ جو چائلڈ پراسیس شروع کرتا ہے، `isLocalOnlyPath()` کے ذریعے درجہ بند ہو (سخت اصول #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ہاں                                     |
| `check:test-discovery`            | ریپو میں موجود ہر `*.test.ts` / `*.spec.ts` فائل کم از کم ایک ٹیسٹ رنر کے ذریعے جمع کی جاتی ہے (ریچیٹ: `test-discovery-baseline.json` میں یتیم فہرست صرف کم ہو سکتی ہے)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | ہاں                                     |
| `check:test-tla-order`            | `tests/unit` کے تحت کوئی بھی `node:test` فائل ٹیسٹ رجسٹر نہیں کرتی، پھر ٹاپ لیول `await` تک نہیں پہنچتی، اور اس کے بعد مزید ٹیسٹ رجسٹر نہیں کرتی (#18045؛ ریچیٹ: `test-tla-order-allowlist.json` صرف کم ہو سکتی ہے)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | ہاں                                     |
| `check:agent-skills-sync`         | تیار کردہ ایجنٹ اسکلز کے آرٹی فیکٹس اپنے ماخذ کیٹلاگ سے مطابقت رکھتے ہیں (کوئی اختلاف نہیں)۔ ریلیز موڈ ہر اسکل کو چیک کرتا ہے؛ فیچر PR (`pr` موڈ) صرف ان اسکلز کو چیک کرتا ہے جن کے تیار کردہ متن میں یہ ترمیم کرتا ہے — [تیار کردہ فائلیں اور اخذ کردہ بیس لائنز](#generated-files-and-derived-baselines-written-at-release) دیکھیں                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | فراہم کنندہ کے لوگوز/اثاثوں کے لیے ریکارڈ شدہ ماخذ کا اندراج موجود ہے                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lint:json`                       | JSON کنفیگریشن فائلیں پارس ہوتی ہیں اور ریپو کے لِنٹ قواعد پر پورا اترتی ہیں                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | TypeScript کی تالیف بغیر خرابیوں کے (صرف انتباہات بطور رہنمائی)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | ہاں                                     |
| `typecheck:noimplicit:core`       | سخت `noImplicitAny` — مستقبل پر مبنی؛ پہلے سے موجود بہت سے کال سائٹس کو اب بھی annotations درکار ہیں                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **مشاورتی** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` کو `src/app/(dashboard)/**` تک محدود کیا گیا ہے (#7033) — `typecheck:core` کی منتخب 27 فائلوں کی allowlist میں کوئی بھی dashboard TSX شامل نہیں، اور `next build` بھی کبھی اس کی type-checking نہیں کرتا (`next.config.mjs` میں `ignoreBuildErrors: true` مقرر ہے)، لہٰذا وہاں orphaned-identifier regressions (#6625/#6909) CI سے پوشیدہ رہے۔ ایک منجمد فی فائل/فی TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`، `check:known-symbols` جیسا ہی stale-enforcement pattern) کے مقابلے میں فرق کیا جاتا ہے — صرف baseline count سے زیادہ کے NEW errors gate کو ناکام بناتے ہیں؛ جب پہلے سے موجود error درست ہو جائے تو `--update` کے ذریعے ratchet down کریں۔                                                                                                                                                                                                                                                                                                                                         | ہاں                                     |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`، `open-sse`، `packages`، `bin`، `scripts`، `electron/**/*.d.ts`) پر پوری ایپ کی production type check، جس کا احاطہ `typecheck:core` کی 27 فائلوں کی allowlist اور dashboard gate نہیں کرتے۔ `config/quality/build-typecheck-baseline.json` کے مقابلے میں فرق کیا جاتا ہے؛ نیا یا بڑھا ہوا فی-(file, code) count ناکام بناتا ہے، جبکہ کم count آپ سے ratchet کرنے کو کہتا ہے۔ `--update` اس وقت تک انکار کرتا ہے جب تک run میں کوئی نیا یا بڑھا ہوا pair موجود ہو، الا یہ کہ `--force-regressions` دیا جائے، اور کسی ایسی فائل سے بھی انکار کرتا ہے جسے پہلی بار خاموش کیا گیا ہو، الا یہ کہ `--force-nocheck` دیا جائے؛ اس طرح green حاصل کرنے کے لیے baseline کو وسیع کرنا اور مستقل silence دینا دو الگ اور دانستہ اقدامات رہتے ہیں۔ سادہ `--force` مسترد کر دیا جاتا ہے۔ یہ build scope میں `@ts-nocheck` کو `config/quality/ts-nocheck-baseline.json` کے مقابلے میں بھی scan کرتا ہے، کیونکہ اسے استعمال کرنے والی فائل بالکل کوئی diagnostics رپورٹ نہیں کرتی اور بصورتِ دیگر ہر gate سے پوشیدہ رہتی۔ | ہاں                                     |

#### دو typecheck پروگرام مختلف جوابات دیتے ہیں

`typecheck:core` اور `check:build-typecheck` مختلف options کے تحت مختلف programs compile
کرتے ہیں، اور ایک ہی فائل ایک میں صاف جبکہ دوسرے میں errors سے بھری ہو سکتی ہے۔

`tsconfig.build.json` میں `"strict": false` مقرر ہے، اس لیے `noImplicitAny` بند ہے۔ Core
config زیادہ سخت options کے ساتھ منتخب 27 فائلوں کی allowlist compile کرتا ہے اور ہر
entry کے import graph کی پیروی کرتا ہے، لہٰذا وہ فائلیں جو build program میں کبھی ظاہر
نہیں ہوتیں، وہاں پھر بھی check کی جاتی ہیں۔

جب یہ فیصلہ کیا جائے کہ کوئی فائل typed ہے تو اس کا نتیجہ اہم ہے: **`check:build-typecheck` کے
تحت صفر diagnostics کا مطلب صفر errors نہیں ہے۔** 26 فائلوں سے `@ts-nocheck` ہٹانے سے
معلوم ہوا کہ build program میں ان میں سے 23 صاف تھیں؛ ان میں سے سولہ نے strict program
میں تقریباً 120 implicit-any errors ظاہر کیے۔ کسی فائل کو صاف قرار دینے سے پہلے دونوں
check کریں۔

### Job: `quality-gate`

`lint` کے بعد چلتا ہے (یہ lint job کی ESLint report پڑھتا ہے)، unit shards اور
`test-coverage` کے ساتھ متوازی طور پر: یہ coverage کا انتظار نہیں کرتا۔ ناکامی کی صورت میں
merge روک دیتا ہے۔

| اسکرپٹ                       | توثیق کرتا ہے                                                                                                                                                                            | بلاکنگ                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `quality:collect`            | `quality-metrics.json` جاری کرتا ہے (lint جاب کی رپورٹ سے ESLint انتباہ/خرابی کی تعداد، OpenAPI اور i18n UI کوریج؛ اس جاب میں کوئی کوریج رپورٹ نہیں)                                     | ہاں (ratchet سے پہلے) |
| `quality:ratchet`            | `quality-baseline.json` میں موجود `coverage.*` کے علاوہ ہر میٹرک میں تنزلی نہیں ہوئی (`--allow-missing --except coverage.`؛ ESLint انتباہات ≤ baseline)                                  | ہاں                   |
| `check:duplication`          | کوڈ کی تکرار (jscpd@4) `quality-baseline.json` میں موجود baseline سے زیادہ نہیں ہے                                                                                                       | ہاں                   |
| `check:complexity`           | فائل کی سطح کی cyclomatic complexity مقررہ حد سے زیادہ نہیں ہے (بنیادی ESLint `complexity` + `max-lines-per-function`)                                                                   | ہاں                   |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — الگ ESLint پاس؛ CI دونوں کو ایک واحد `check:complexity-ratchets` مرحلے کے طور پر چلاتا ہے                                       | ہاں                   |
| `check:dead-code`            | غیر استعمال شدہ exports / فائلوں کا ratchet (knip) baseline کے مقابلے میں خراب نہیں ہوتا                                                                                                 | ہاں                   |
| `check:compression-budget`   | Compression benchmark بجٹ — ہر engine کے لیے token-savings کی کم از کم حدوں میں تنزلی نہیں ہونی چاہیے                                                                                    | ہاں                   |
| `check:type-coverage`        | فیصدی typed ratchet (`type-coverage`) میں تنزلی نہیں ہوتی؛ بڑی حد تک `typecheck:noimplicit:core` کو شامل کرتا ہے                                                                         | ہاں                   |
| `check:codeql-ratchet`       | کھلے CodeQL alerts کی تعداد میں تنزلی نہیں ہوتی (`gh api` کے ذریعے پڑھتا ہے؛ token کے بغیر بآسانی skip ہو جاتا ہے) — refresh cadence اور manual trigger: ذیل میں "CodeQL ratchet" دیکھیں | ہاں                   |
| `check:type-scale-ratchet`   | Kit type scale: `src/` میں صرف 12 px سے کم سائز اور `font-bold` کم ہونے چاہییں (`typeScaleSubFloorSizes`, `typeScaleFontBold`)؛ pre-commit hook میں بھی شامل ہے                          | ہاں                   |

#### کوریج ratchet `test-coverage` میں چلتا ہے

`quality-baseline.json` کے `coverage.*` میٹرکس کو `quality-gate` میں جانچا نہیں جاتا۔  
`test-coverage` جاب ("کوریج") merged رپورٹ بنانے والے مرحلے (`coverage/coverage-summary.json`) کے فوراً بعد خود ان کا جائزہ لیتی ہے:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ان میٹرکس کو برقرار رکھتا ہے جن کا نام prefix سے شروع ہوتا ہے، جبکہ `--except <prefix>`
  ہر دوسرے میٹرک کو برقرار رکھتا ہے (`scripts/quality/lib/metric-filter.mjs`)۔ `--only coverage.`
  کے ساتھ collector کوریج summary پڑھتا ہے اور کچھ نہیں: نہ ESLint walk اور نہ lint
  artifact، اس لیے `test-coverage` کا انحصار `lint` پر نہیں ہے۔
- `test-coverage` میں چلنے والا عمل strict ہے: اس میں `--allow-missing` نہیں ہے، لہٰذا baseline کا کوئی
  `coverage.*` میٹرک جسے رپورٹ شامل نہیں کرتی، جاب کو ناکام کر دیتا ہے۔ ایسا filter جو baseline کے کسی
  میٹرک کو منتخب نہ کرے (prefix میں typo)، صفر میٹرکس کے ساتھ کامیاب ہونے کے بجائے 2 کے ساتھ خارج ہوتا ہے۔
- baseline کے ہر میٹرک کا فیصلہ بالکل دو میں سے ایک جاب کرتی ہے؛
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline اور `ci.yml` پڑھتی ہے اور
  جب دونوں حصے ایک دوسرے سے overlap کریں یا کوئی میٹرک چھوٹ جائے تو ناکام ہو جاتی ہے۔

تقسیم کی وجہ: `quality-gate` پہلے صرف کوریج summary پڑھنے کے لیے `test-coverage` کا انتظار کرتی تھی،
جس سے پوری جاب CI کے critical path کے آخر میں چلی جاتی تھی، اور اس کا `--allow-missing`
غیر موجود کوریج رپورٹ کو کوریج ratchet کے skip میں بدل دیتا تھا۔ اب deterministic ratchets
unit shards یا کوریج جاب میں جو بھی واقع ہو، اسی کے مطابق چلتے ہیں۔ کوریج میں تنزلی
`test-coverage` جاب (چیک "کوریج") کو ناکام بناتی ہے، اب "Quality Ratchet" کو نہیں۔

#### یونٹ کوریج: ہر shard کے مطابق merged

ہر `test-unit` shard اپنی raw V8 کوریج کو fold کرتا ہے، اور `test-coverage` فیصلہ کرنے والی رپورٹ میں
16 نتائج کو fold کرتی ہے۔ ہر event (pull request، push، omni-queue
candidate، `merge_group`، dispatch) پر:

- ہر shard raw V8 کوریج کے ساتھ suite چلاتا ہے، اسے seal کرتا ہے (`prepare-v8-coverage.mjs pack`)،
  sealed artifact کو ایک جزوی aggregate میں fold کرتا ہے (`prepare-v8-coverage.mjs merge-shard`،
  admission، verification اور fold کے ساتھ جو `prepare` استعمال کرتا ہے) اور اسے
  `coverage-partial-<attempt>-<shard>` کے طور پر upload کرتا ہے۔ جزوی artifact میں وہ sealed raw manifest شامل ہوتا ہے جس سے اسے fold کیا گیا تھا
  (`pack-manifest.json`، byte for byte)۔ کامیاب shard کچھ اور upload نہیں کرتا؛ ناکام shard
  پھر بھی اپنی raw فائلیں `failed-unit-coverage-<attempt>-<shard>` کے طور پر upload کرتا ہے؛
- `test-coverage` ہر shard کے producer کو `select-v8-coverage.mjs <receipt> 16
partial` کے ذریعے منتخب کرتی ہے (shard کی تازہ ترین کوشش، کامیاب، جس کے packaging، merge اور upload
  مراحل مکمل ہو چکے ہوں: وہ rule جس کے تحت raw artifacts آئے، اپنی receipt policy
  `v8-shard-partial-provenance-v1` کے تحت)، ان 16 partials کو artifact id کے ذریعے download کرتی ہے،
  انہیں fold کرتی ہے (`prepare-v8-coverage.mjs combine`) اور اوپر دی گئی thresholds اور
  کوریج ratchet کے ساتھ c8 رپورٹ render کرتی ہے۔

یہ محفوظ انداز میں ناکام ہو جاتا ہے۔ `combine` جزوی فائل غائب ہونے، کسی دوسرے
attempt، run یا candidate سے تعلق رکھنے، اس میں تبدیلی کیے جانے (اس کے packed یا raw hash
میں)، جزوی فائل کے نام کے تحت raw artifact ہونے، receipt کے منتخب کردہ جزوی نمونوں میں شامل
نہ ہونے، دوسروں سے مختلف checkout root کے تحت merge کیے جانے، یا اپنے ساتھ موجود sealed
manifest کے علاوہ raw inputs، bytes یا candidate sources بیان کرنے کی صورت میں c8 کے چلنے سے
پہلے job روک دیتا ہے۔ `prepare` اور `merge-shard` کسی raw artifact کے نام کے تحت موجود جزوی
فائل کو مسترد کرتے ہیں، اور ہر متوقع shard کو instrumented coverage فراہم کرنا ضروری ہے۔
sealed manifest کے خلاف جانچ declarative ہے: یہ ثابت کرتی ہے کہ جزوی فائل اور اس کے ساتھ موجود
manifest ایک دوسرے سے متفق ہیں، یہ نہیں کہ جزوی فائل انہی raw فائلوں سے بنائی گئی تھی؛ لہٰذا
matching manifest کے ساتھ دوبارہ forge اور seal کی گئی جزوی فائل بھی گزر جاتی ہے، جیسے پہلے
forged raw artifact گزر جاتا تھا۔ `tests/unit/build/v8-shard-partials.test.mjs` اور
`tests/unit/build/v8-partial-selection.test.mjs` ان مستردیوں کو مقرر کرتے ہیں؛
`tests/unit/build/ci-coverage-per-shard.test.mjs` workflow کو مقرر کرتا ہے اور اس کے مراحل کو
شروع سے آخر تک چلاتا ہے۔

حقیقی runs (46251359087 اور 46277472990) پر پیمائش کے مطابق: ایک partial کا حجم 25–29 MB ہوتا
ہے، جبکہ shard کے raw artifact کا حجم 2.6–2.8 GB تھا۔ ایک shard 40–70 s زیادہ لیتا ہے:
`merge-shard` کو 55–90 s لگتے ہیں، جبکہ اس کی جگہ لینے والے raw upload کو 15–26 s لگتے تھے۔
merge کو اندر شامل کر کے ناپا گیا سب سے سست shard 27.8 منٹ کا تھا، جو `test-unit` کی ہر event
پر لاگو 35 منٹ کی حد سے تقریباً 7 منٹ کم ہے۔ merge step کی دو حدیں ہیں، اس لیے اگر merge
رک جائے تو step ناکام ہو جاتا ہے اور shard اپنی raw فائلیں برقرار رکھتا ہے: command job کے
shell کے اندر `timeout --kill-after=30s 300` کے تحت چلتی ہے، اور step کی 6 منٹ کی
`timeout-minutes` runner agent کے آخری حفاظتی حصار کے طور پر برقرار رہتی ہے۔ صرف agent کی حد
اس وقت فعال نہیں ہوئی جب candidate b156 کا shard 3 رک گیا تھا (job 142010779551، جو 30 منٹ
بعد job limit پر cancel ہوئی)۔ ہر V8 isolate کے لیے اس کا heap 2048 MB ہے: main thread اور
زیادہ سے زیادہ 4 verification threads runner کی 16 GB حدود کے اندر رہتے ہیں، جہاں ہر ایک کو
8192 MB دینے سے مجموعی طور پر 40 GB درکار ہوتے۔ وقت `test-coverage` میں واپس آ جاتا ہے:
اب یہ raw artifacts download نہیں کرتا (126–259 s؛ 21.8 GB کے بجائے partials کے 211 MB)،
runner disk کو پہلے خالی بھی نہیں کرتا (52–147 s؛ اس step کے چلنے سے پہلے hosted runner پر
87 GB خالی تھے)، اور raw fold بھی نہیں چلاتا، جس کی وجہ سے Merge + report + gate میں
711–764 s لگتے تھے؛ `combine` میں 26–29 s لگے۔

**اعداد میں ایک تبدیلی۔** ہر function کے ہر offset پر execution count کے لحاظ سے per-shard fold
ہر raw input کے full fold سے متفق ہے (اس run میں 87,079 functions کا موازنہ کیا گیا، کسی کا
count مختلف نہیں تھا)، اور statements، lines اور functions پر بھی، جو یکساں تھے۔ لیکن یہ اس
بات پر متفق نہیں کہ ملحقہ ranges ایک دوسرے کے اندر کس طرح nested ہیں: merge library ہر step
پر یکساں count والی ملحقہ ranges کو جوڑتی ہے، اس لیے nesting اس ترتیب پر منحصر ہوتی ہے جس میں
samples آپس میں ملتے ہیں، اور c8 ہر range کے لیے ایک branch شمار کرتا ہے۔ اس run میں per-shard
fold نے 1,360 زیادہ covered branches اور مجموعی طور پر 1,359 زیادہ branches شمار کیے:
84.86%، 84.93% (+0.07 point) بن گیا۔ یہ طریقۂ کار کی ایک بار ہونے والی تبدیلی ہے، noise نہیں:
full fold کے انہی inputs کو دوبارہ ترتیب دینے سے 159 raw files کے نمونے میں اس کا branch count
10,838 میں زیادہ سے زیادہ 5 تک بدلا۔ coverage ratchet اس کی وجہ سے نہیں بدلتا:
`coverage.branches` (baseline 65.08، سمت up) صرف کمی کی صورت میں ناکام ہوتا ہے، اور
`--require-tighten` advisory ہے جبکہ `_policy.requireTighten` `false` (velocity phase) ہے۔
baseline کو release دوبارہ ناپتا ہے، یہ تبدیلی نہیں۔

**سوئچ کا فیصلہ کیسے کیا گیا۔** سوئچ تک per-shard merge pull requests پر full fold کے ساتھ
shadow میں چلتا رہا، اور `scripts/ci/compare-v8-coverage-shadow.mjs` دونوں کا موازنہ کرتا
رہا (artifact `coverage-shadow-compare`، 14 دن تک محفوظ)۔ اس کے `acceptable` معیار میں یہ
بھی ضروری تھا کہ branch totals ناپی گئی order noise (reference کے 0.05%) کے اندر رہیں، جسے
اوپر بیان کردہ nesting کا فرق لازماً پار کر جاتا ہے؛ اس لیے سوئچ کا معیار `equivalent` ہے:
وہی inputs، scripts، functions اور source maps، ہر offset پر وہی count، اور statements،
lines اور functions یکساں۔ full fold
(`prepare`، جسے `select-v8-coverage.mjs` اب بھی اس وقت serve کرتا ہے جب کوئی kind نامزد نہ
ہو) اور comparison مقامی استعمال کے لیے برقرار رہتے ہیں: انہی sealed raw artifacts کو دونوں
طریقوں سے fold کر کے موازنہ کریں۔

**معلوم حد۔** ایک partial میں transform evidence نہیں ہوتا، اس لیے `combine` ایک source کے
ایک shard کے layout کو دوسرے shard پر project نہیں کر سکتا: یہ شروع ہی میں مختلف checkout
roots کے تحت merge کیے گئے partials کو مسترد کرتا ہے (`partial-checkout-roots-differ`)۔
Hosted runners ایک ہی path کے تحت checkout کرتے ہیں، اس لیے وہاں shards کبھی مختلف نہیں ہوتے۔
وہ repository variable جو pull request کے test shards کو self-hosted slots پر بھیجتا ہے
(2026-10-28 سے بند ہے)، انہیں مختلف paths کے تحت چلاتا ہے: فعال ہونے پر، ایسی ہر pull
request کی Coverage job اس مستردی کے باعث ناکام ہو جاتی ہے، جب تک partials میں یہ evidence
شامل نہ ہو (`docs/ops/RUNNER_BOX.md`)۔

ایک ایسی صورت معلوم ہے جو execution counts بدل سکتی ہے: function-level sample (جس میں block
detail نہ ہو) اور جس میں count موجود ہو۔ V8 block detail کے بغیر functions صرف اسی وقت report
کرتا ہے جب وہ کبھی نہ چلے ہوں، اور 171 ہزار حقیقی function samples میں count والا کوئی sample
نہیں ملا؛ incremental merge ایسے پہلے دو samples کا count برقرار رکھے گا، اس لیے نتیجہ اس بات
پر منحصر ہوگا کہ کون سے samples پہلے آپس میں ملتے ہیں۔

### Job: `quality-extended`

یہ mixed job ہے، جس میں job-level `continue-on-error` نہیں ہے: `--ratchet` پاس کرنے والا step
`quality-baseline.json` کے مقابلے میں ناپی گئی regression کی صورت میں job کو ناکام کر دیتا ہے۔
صرف `check:circular-deps` اور scanner install step advisory ہیں (step-level
`continue-on-error: true`)۔ بیرونی scanners `gh release download` کے ذریعے install ہوتے ہیں؛
جب gitleaks موجود نہ ہو تو `check:secrets` خود کو skip کر دیتا ہے (exit 0)، جبکہ
`check:vuln-ratchet`، `check:workflows` اور `check:openapi-breaking` اپنی measurement غائب
ہونے کی صورت میں محفوظ انداز میں ناکام ہو جاتے ہیں۔

| اسکرپٹ                   | توثیق کرتا ہے                                                                                                                                                                                                                     | بلاک کرنا                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:circular-deps`    | کوئی گردش پذیر انحصار نہیں (dpdm)                                                                                                                                                                                                 | **مشاورتی**                                   |
| `check:bundle-size`      | بنڈل کا سائز مقررہ حد سے تجاوز نہیں کرتا؛ جس سائز کی پیمائش نہ ہو سکے وہ بھی ناکام ہو جاتا ہے                                                                                                                                     | **`--ratchet` کے ساتھ بلاکنگ**                |
| `check:secrets`          | رازوں کی اسکیننگ (gitleaks) — اگر بائنری موجود نہ ہو تو چھوڑ دیا جاتا ہے                                                                                                                                                          | **`--ratchet` کے ساتھ بلاکنگ**                |
| `check:vuln-ratchet`     | انحصارات کی کمزوریاں (osv-scanner) واپس نہیں بڑھتیں — اگر پیمائش نہ کی گئی ہو تو `--ratchet` INCOMPLETE کے طور پر ناکام ہوتا ہے (exit 2)                                                                                          | **`--ratchet` کے ساتھ بلاکنگ**                |
| `check:workflows`        | ورک فلو lint (actionlint + zizmor)؛ اسکینرز کا غائب یا خراب ہونا، غیر معتبر رپورٹس، یا غائب ratchet baseline کو INCOMPLETE کے طور پر ناکامی سمجھا جاتا ہے۔ درست نتائج منتخب کردہ strict/advisory/ratchet پالیسی کی پیروی کرتے ہیں | عمل درآمد درکار؛ CI میں zizmor ratchet بلاکنگ |
| `check:openapi-breaking` | پن کیے گئے event commits کے مقابل عوامی API معاہدہ (PR merge-base، push before، merge-group base؛ scheduled/manual checkout کے لیے first parent)؛ مطلوبہ پیمائش ناکامی کی صورت میں بند ہو جاتی ہے                                 | **`--ratchet` کے ساتھ بلاکنگ**                |

### جاب: `docs-sync-strict`

`main` یا `release/**` میں شامل PRs میں دستاویزات یا کوڈ کی تبدیلیوں کے لیے چلتا ہے۔ ناکامی کی صورت میں merge کو روکتا ہے۔
`quality.yml` میں موجود `docs-gates` جاب بھی ان تبدیلیوں کے لیے `check:docs-all` چلاتا ہے۔

| اسکرپٹ                         | توثیق کرتا ہے                                                                                                                                                        | بلاک کرنا                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check:docs-all`               | میٹا گیٹ جو ذیل کے 6 ذیلی گیٹس کو ترتیب وار چلاتا ہے                                                                                                                 | ہاں                            |
| ↳ `check:docs-sync`            | CHANGELOG اور OpenAPI ورژن کی مطابقت، جب PR جڑ میں ترمیم کرے تو سخت `llm.txt` mirrors، اور release موڈ میں مکمل mirror جانچ                                          | ہاں                            |
| ↳ `check:docs-counts`          | نثر میں موجود شمار (provider count، migration count وغیرہ)۔ دو موڈز: feature PRs پر `pr`، دیگر جگہوں پر `release` — ذیل میں "Derived values" دیکھیں                  | ہاں                            |
| ↳ `check:env-doc-sync`         | `.env.example` میں موجود ہر env var دستاویزات کی جدول میں درج ہے، اور اس کے برعکس بھی                                                                                | ہاں                            |
| ↳ `check:deprecated-versions`  | OmniRoute سے واضح طور پر منسوب ورژنز (3.6.x اور اس سے پہلے) کی نشان دہی کرتا ہے۔ تاریخوں کو نظرانداز کرتا ہے۔                                                        | صرف `--strict` کے ساتھ         |
| ↳ `check:doc-links`            | دستاویزات میں موجود اندرونی markdown links حقیقی فائلوں سے resolve ہوتے ہیں (`[text]`/`(path)` صورت)                                                                 | ہاں                            |
| ↳ `check:fabricated-docs`      | دستاویزات میں حوالہ دیے گئے routes، env vars، CLI commands، hook names، اور file paths codebase میں موجود ہیں۔ `--strict` کے ذریعے سخت گیٹ؛ flag کے بغیر نرم ناکامی۔ | CI میں `--strict` کے ذریعے ہاں |
| `check:cli-i18n`               | CLI کے `t()` keys `bin/cli/locales/en.json` میں موجود ہیں (دونوں موڈز)؛ release موڈ میں صرف pt-BR / zh-CN / zh-TW کی `en.json` کے ساتھ برابری                        | ہاں                            |
| `check:openapi-coverage`       | OpenAPI spec حقیقی routes کی کم از کم ratcheted floor کا احاطہ کرتی ہے                                                                                               | ہاں                            |
| `check:openapi-security-tiers` | `openapi.yaml` میں security tier annotations، `routeGuard.ts` کی classifications سے مطابقت رکھتی ہیں                                                                 | **مشاورتی**                    |
| `check:openapi-routes`         | `openapi.yaml` کا ہر path حقیقی `route.ts` سے resolve ہوتا ہے (anti-hallucination)                                                                                   | ہاں                            |
| `check:docs-symbols`           | `docs/**/*.md` میں ہر `/api/...` reference حقیقی `route.ts` سے resolve ہوتا ہے (anti-hallucination)                                                                  | ہاں                            |
| `i18n translation drift`       | `docs/i18n/**` mirrors بمقابلہ `.i18n-state.json` — PRs پر مشاورتی (mirrors کو translation wave تازہ کرتی ہے)، push اور nightly پر سخت                               | PRs پر **مشاورتی**             |

#### Translation mirrors ماخوذ فائلیں ہیں (PR موڈ بمقابلہ release موڈ)

ترجمے کی لہر (`docs/i18n-*` / `chore/i18n-*`، جس میں شیڈول شدہ
`i18n-mirror-refresh.yml` بھی شامل ہے) اور ریلیز ریفریش ترجمہ شدہ مررز اور `.i18n-state.json` کو دوبارہ لکھتے ہیں۔
ایسے فیچر PRs جو روٹ `llm.txt` میں تبدیلی کرتے ہیں، اس کی میکینیکل نقول بھی commit کرتے ہیں۔ مرر گیٹس
اپنا موڈ `scripts/check/lib/gateMode.mjs` کے ذریعے اس ترتیب سے طے کرتے ہیں: `--mode=pr|release`،
`OMNIROUTE_GATE_MODE`، پھر Actions ایونٹ۔ مقامی رنز کا ڈیفالٹ `release` ہے۔

- `check:docs-sync` ہر چیک کو release موڈ میں چلاتا ہے۔ PR موڈ میں package.json/OpenAPI
  ورژنز، روٹ CHANGELOG کی سرخیاں اور superseded دستاویزات چیک کی جاتی ہیں۔ `config/quality/derived-paths/*.json` میں
  ترجمہ نویس کے طور پر اعلان کردہ head branch دونوں مرر چیکس سختی سے چلاتی ہے۔ جو PR
  `llm.txt` یا اس کی نقول میں ترمیم کرے، وہ سخت `llm.txt` چیک چلاتا ہے، اور جو PR ترجمہ شدہ CHANGELOG
  مررز میں ترمیم کرے، وہ سخت CHANGELOG چیک چلاتا ہے۔ دونوں docs jobs، diff base کے لیے Actions PR
  merge commit کا پہلا parent استعمال کرتے ہیں۔ جب کوئی PR روٹ `llm.txt` میں تبدیلی کرے تو
  `node scripts/i18n/sync-llm-mirrors.mjs` چلائیں اور اس کے output کو روٹ تبدیلی کے ساتھ commit کریں۔ دیگر
  PRs کے لیے consistency check موروثی `llm.txt` drift کو اس وقت برداشت کرتا ہے جب ہر مرر موجود ہو،
  اس کا `---` جداکار برقرار ہو اور اس میں یا تو روٹ body ہو یا وہ body ہو جسے زیادہ تر مررز شیئر کرتے ہوں۔
- `check:pr-derived-paths` روٹ `llm.txt` کی تبدیلی کے ساتھ ان میکینیکل نقول کی اجازت دیتا ہے، بشرطیکہ
  committed نقول base versions کے copier output سے، ان کے locale headers سمیت، مطابقت رکھتی ہوں۔
  دیگر تراجم موجودہ derived-family rules کی پیروی کرتے ہیں۔
- pre-commit hook `check-docs-sync.mjs --mode=pr` چلاتا ہے، کیونکہ ایک سادہ مقامی run کا ڈیفالٹ
  release موڈ ہوتا ہے، جہاں base سے موروثی ایک پرانا مرر ہر بعد کے commit کو اس وقت تک روک دے گا
  جب تک ترجمے کی لہر نہ چل جائے۔ یہی اصول کسی بھی mode-aware gate run پر لاگو ہوتا ہے جو Husky
  hook کے ذریعے چلایا جائے، hook `--mode=pr` پاس کرتا ہے اور release-mode runs سخت فیصلہ فراہم کرتے ہیں۔
- مرر کے مواد کے unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release موڈ ہر locale کی تصدیق کرتا ہے۔ PR موڈ صرف ان مررز کی تصدیق کرتا ہے جو
  `.i18n-state.json` کے مطابق English source کے ساتھ تازہ ہیں (whole-file hash، یا اس section کا
  recorded section hash جسے test pin کرتا ہے) اور پرانے مررز کو ایک وجہ کے ساتھ چھوڑ دیتا ہے۔
  `target_hash` provenance checks دونوں موڈز میں ہر locale کے لیے چلتے ہیں۔ تازگی ہر `## `
  section کے لحاظ سے ہے، unit `run-translation.mjs` hash بناتا ہے؛ ایک طویل section (اس فائل کا
  gate inventory تقریباً نصف ہے) کا مطلب ہے کہ اس میں کوئی بھی ترمیم ان مررز کو پرانا کر دیتی ہے،
  اور اگلی لہر تک ان کے PR-mode assertions چھوڑ دیے جاتے ہیں۔ اگر English source میں کوئی anchor
  اب موجود نہ ہو تو پورے file comparison پر واپس آ جاتا ہے۔
- `i18n translation drift` — PRs پر advisory، push، nightly اور release cut پر سخت ہوتا ہے، تاکہ
  پرانا مرر release میں شامل نہ ہو سکے۔

`scripts/i18n/sync-llm-mirrors.mjs` (جسے `syncLlmMirrors()` کے طور پر بھی export کیا جاتا ہے، اور `--dry-run`
بھی رکھتا ہے) اس PR میں `llm.txt` کے مررز کو دوبارہ لکھتا ہے جو ان کے source میں تبدیلی کرتا ہے۔
release refresh، ترجمے کی لہر اور شیڈول شدہ `i18n-mirror-refresh.yml` بھی اسے چلاتے ہیں۔ شیڈول شدہ
refresh dry run کے ذریعے موروثی drift کا پتا لگاتا ہے اور `check:docs-all` سے پہلے نقول کو sync کرتا ہے۔

`docs/diagrams/` کے تحت موجود بارہ README SVGs generated ہیں (`scripts/docs/gen-readme-<name>.mjs`؛
`npm run docs:readme-diagrams` ان سب کو دوبارہ generate کرتا ہے)۔ ہر ایک کا byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`، job `test-unit`) موجود ہے، جو release موڈ میں committed file
کے پرانے ہونے پر ناکام ہو جاتا ہے؛ PR میں `check:generated-artifacts` اس SVG کا فیصلہ کرتا ہے جس میں
PR ترمیم کرے، جبکہ base کا drift release refresh کے لیے چھوڑ دیا جاتا ہے (دیکھیں [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — اور `check:docs-counts` ان کے `<text>` nodes سے canonical numbers پڑھتا ہے — اسی لیے
outlining step فائل میں ہر outlined string کو پوشیدہ `<text>` کے طور پر برقرار رکھتا ہے۔ SVG canonical-numbers
check `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) میں درج فائلیں پڑھتا ہے:
`docs/diagrams/readme-hero.svg`،
`free-tier-budget.svg`، `promise-pillars.svg`، `comparison-table.svg`، `cli-terminal.svg`،
`tier-cascade.svg`، نیز `public/images/tier-flow-dark.svg` اور `tier-flow-light.svg`؛
free-forever، catalog-entry، recurring-pool اور scoring-factors claims بھی
`promise-pillars.svg`، `free-tier-budget.svg` اور `strategies-grid.svg` پڑھتے ہیں۔ ان
generators کے بنائے ہوئے counts (provider total، MCP tools، routing strategies، free-forever providers، …)
facts snapshot `docs/reference/derived-facts.json` سے `scripts/docs/readmeFacts.mjs` کے ذریعے آتے ہیں،
literals سے نہیں، اس لیے کسی بھی branch پر diagram کو دوبارہ generate کرنے سے committed file دوبارہ
پیدا ہو جاتی ہے۔ `free-tier-budget.svg` بھی اپنی rows اسی snapshot سے بناتا ہے
(`code.freeTierBudget`، یعنی catalog summary جسے facts probe record کرتا ہے)، اس لیے
`FREE_MODEL_BUDGETS` میں تبدیلی اگلے refresh پر card تک پہنچ جاتی ہے، بجائے اس کے کہ CI سرخ ہو جائے۔

### Derived values: `pr` اور `release` gate modes

ایک feature PR کبھی بھی ایسی value نہیں لکھتا جو اپنے base کی حالت پر منحصر ہو: provider، migration،
MCP-tool اور strategy counts، README SVG numbers، facts snapshot۔ ایک step ان سب کو دوبارہ compute کرتا ہے،
`npm run release:refresh-derived`، جسے release اور nightly derived-refresh PR چلاتے ہیں۔ لہٰذا **releases کے درمیان
base کا live code سے پیچھے ہونا دانستہ ہے**، اور کوئی gate یا test جو tree کا live code سے موازنہ کرے،
ہر اس PR پر red ہو جائے گا جس کے بعد کسی sibling نے provider شامل کیا ہو۔ Derived values کا فیصلہ کرنے والے
gates، `scripts/check/lib/gateMode.mjs` کے ذریعے، درج ذیل دو modes میں سے ایک میں چلتے ہیں (پہلا match مؤثر ہوتا ہے):

1. کمانڈ لائن پر `--mode=pr|release`؛
2. `OMNIROUTE_GATE_MODE` ماحولیاتی متغیر (`pr` یا `release`)؛
3. GitHub Actions ایونٹ سے خودکار طور پر: ایک `pull_request` جس کا head `release/v*` نہ ہو،
   ایک `merge_group`، یا `omni-queue/**` پر push → `pr`؛ باقی سب (push، schedule،
   dispatch، ریلیز PR `release/v* → main`، کوئی بھی مقامی run) → `release`۔

ہر mode میں `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) کن چیزوں پر ناکام ہوتا ہے:

| Mode      | ناکامیاں                                                                                                                                                                                                                                                                                                                                                                                                                                               | لائیو حقائق درکار ہیں |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| `release` | ہر check، درخت سے جمع کیے گئے حقائق کے ساتھ سخت مساوات کے خلاف (یہ وہی رویہ ہے جو gate میں ہمیشہ سے تھا): پرانی count، version، coverage floor یا SVG number ایک STRICT drift ہے                                                                                                                                                                                                                                                                       | ہاں                   |
| `pr`      | صرف وہ چیز جو تبدیلی نے کی ہو، PR base کے مقابلے میں انہی claim extractors کے ذریعے diff کی جاتی ہے: (1) کوئی managed value جو اس check اور file کے لیے base میں موجود نہ تھی ("PR نے managed number میں ترمیم کی — line کو base text پر بحال کریں")؛ (2) کوئی required claim جو base میں موجود تھا مگر head میں ختم ہو گیا۔ وہ content invariants جنہیں facts درکار نہیں، release mode کی طرح چلتے ہیں؛ release-only checks درج اور skip کیے جاتے ہیں | نہیں                  |

Agent-instruction files میں کوئی derived count نہیں ہوتا: `AGENTS.md`، `llm.txt` (اور اس کی
`docs/i18n/*/llm.txt` copies)، bs `AGENTS.md` fork،
`open-sse/services/AGENTS.md`، `src/shared/constants/agentSkills.ts`،
`skills/README.md` اور ہر `skills/*/SKILL.md` source کی طرف اشارہ کرتے ہیں (مثلاً
`src/shared/constants/routingStrategies.ts` میں `ROUTING_STRATEGY_VALUES`) اور اس کے بجائے
`npm run facts` کی طرف بھیجتے ہیں۔ invariant "No derived counts (agent-instruction file …)"
دونوں modes میں وہاں کسی count (providers، migrations، MCP tools اور scopes،
routing strategies، scoring factors، mode packs) کی موجودگی پر ناکام ہوتا ہے، اس لیے release
refresh کو کبھی بھی کسی instruction file کو دوبارہ لکھنے کی ضرورت نہیں پڑتی۔

`pr` mode میں writer branches managed values میں ترمیم کر سکتی ہیں: `chore/derived-*`
(nightly refresh PR)، `release/v*`، اور translation waves `docs/i18n-*` اور `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`)۔ Queue batches (`merge_group`، Mergify drafts،
`omni-queue/**`) کا دوبارہ جائزہ نہیں لیا جاتا: یہ ان PRs کو جمع کرتی ہیں جن کا gate پہلے ہی
ایک ایک کر کے جائزہ لے چکا ہے۔

Exit codes: `0` صاف · `1` STRICT drift (یا `--strict` کے ساتھ soft drift) یا managed-value
کی خلاف ورزی · `2` infrastructure — code facts جمع نہیں کیے جا سکے (tsx probe ناکام ہو گئی
یا timeout ہو گیا؛ timeout `OMNIROUTE_FACTS_TIMEOUT_MS` ہے، default 600000 ms) یا CI میں PR diff
base حل نہیں کیا جا سکا۔ Exit 2 کبھی بھی documentation divergence نہیں ہوتا: job دوبارہ
چلائیں یا environment درست کریں۔

ہر mode کہاں چلتا ہے:

| کہاں                                                                                                           | موڈ                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| فیچر PR — `ci.yml` جاب `docs-sync-strict`، `quality.yml` مرحلہ "Docs accuracy"                                 | `pr` (خودکار)؛ جاب بیس کو `BASE_SHA` کے طور پر پاس کرتی ہے اور `fetch-depth: 2` کے ساتھ چیک آؤٹ کرتی ہے                                                                                                       |
| `merge_group`، `omni-queue/**` امیدوار، مرج ٹرین کی مکمل گیٹ فہرست                                             | `pr`                                                                                                                                                                                                          |
| ریلیز PR (`release/v* → main`)، پشز، شیڈول شدہ اور دستی رنز                                                    | `release`                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                   | HARD آئٹمز `OMNIROUTE_GATE_MODE=pr` کے ساتھ چلتے ہیں ("کیا بیس نے خرابی پیدا کی؟")؛ DRIFT آئٹم `derived-refresh`، `npm run release:refresh-derived -- --check` چلاتا ہے (سخت منظر، کبھی base-red نہیں کھولتا) |
| Release (`/generate-release` مراحل 0a اور 1؛ اسکل وائرنگ ایک الگ مالک سے منظور شدہ تبدیلی ہے)                  | `npm run release:refresh-derived` derived فائلیں لکھتا ہے؛ پھر ریلیز PR کی اپنی چیکس `release` موڈ میں چلتی ہیں                                                                                               |
| `nightly-derived-refresh.yml` (روزانہ، سب سے زیادہ `release/vX.Y.Z`، release-freeze کے دوران چھوڑ دیا جاتا ہے) | `npm run release:refresh-derived -- --profile=nightly`؛ فرق کی صورت میں یہ `chore/derived-refresh` سے ONE PR کھلا رکھتا ہے؛ کبھی مرج نہیں کرتا                                                                |

اس کے پیچھے موجود کمانڈز:

- `npm run facts` ہر derived نمبر کو JSON کے طور پر پرنٹ کرتا ہے (`scripts/release/facts.mjs`)۔
  `--key=code.mcpTools` ایک قدر پرنٹ کرتا ہے، `--snapshot` لائیو ٹری کے بجائے کمٹ شدہ اسنیپ شاٹ پڑھتا ہے۔ جب facts جمع نہ کیے جا سکیں تو ایگزٹ 2 ہوتا ہے۔
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ایک ہی پاس میں derived
  فائلوں کو اس ترتیب سے دوبارہ شمار کرتا ہے (یہ `--only=` کے لیے مرحلے کی IDs ہیں): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`)، `facts` (اسنیپ شاٹ)، `docker-pulls`، `numbers`
  (counts gate کا rewrite plan docs پر لاگو کیا جاتا ہے، پھر ان کے `docs/i18n/` mirrors تک پہنچایا جاتا ہے)،
  `readme-diagrams`، `skills` (generated `SKILL.md`)، `e2e-timings` (جب تک ٹری
  `syncE2eTimings` فراہم نہیں کرتی، چھوڑ دیا جاتا ہے)، `ui-keys` (`en.json` سے حذف کی گئی keys کو ہٹا دیتا ہے اور،
  `--rewritten-since=<ref>` — ڈیفالٹ `origin/main` — کے ساتھ، آخری ریلیز کے بعد دوبارہ لکھی گئی انگریزی قدروں کو
  دوبارہ قطار میں شامل کرتا ہے؛ قدروں کا ترجمہ اسی رن میں ماحول یا `.env` میں تشکیل شدہ backend
  (`OMNIROUTE_TRANSLATION_*`، صرف یہی keys پڑھی جاتی ہیں) یا Google engine کے ذریعے کیا جاتا ہے۔ Backend کے بغیر
  یہ کبھی `__MISSING__` markers نہیں لکھتا: release profile ناکام ہو جاتا ہے، nightly keys کو چھوڑ دیتا ہے، اور
  `--allow-untranslated` انہیں جان بوجھ کر لکھتا ہے)، `llm-mirrors` اور `verify-generated` (لکھنے کے بعد،
  release mode میں `check:generated-artifacts` اور `check:agent-skills-sync` کا کامیاب ہونا ضروری ہے؛ `--check`
  اور جب `--only` اسے خارج کر دے، تو چھوڑ دیا جاتا ہے؛ ناکامی ایگزٹ 2 ہوتی ہے)۔ `changelog` مرحلہ اختیاری ہے
  (`--with-changelog`، صرف release profile)۔ `--profile=nightly` کبھی version claim کو نہیں چھوتا۔
  `-- --check` کے ساتھ یہ کچھ نہیں لکھتا اور جب کوئی فائل تبدیل ہونے والی ہو یا کسی managed value کو دستی
  ترمیم درکار ہو تو ایگزٹ 1 کرتا ہے (دونوں کی فہرست دیتا ہے)؛ infrastructure کی ناکامی پر ایگزٹ 2 ہوتا ہے۔
  `--json` نتیجہ JSON کے طور پر پرنٹ کرتا ہے۔ `docker-pulls` مرحلہ Docker Hub پر
  `diegosouzapw/omniroute` اور `cheaperinference/omniroute` کے pull counts کا مجموعہ لیتا ہے اور formatted
  badge کو `docs/badges/docker-pulls.json` میں لکھتا ہے۔ `--check` میں یہ مرحلہ چھوڑ دیا جاتا ہے، اور
  Docker Hub کی request ناکام ہونے پر refresh موجودہ badge فائل کو برقرار رکھتے ہوئے جاری رہتا ہے۔
- `docs/reference/derived-facts.json` ان facts کا اسنیپ شاٹ ہے جو آخری refresh نے استعمال کیے تھے۔ اسے صرف
  refresh لکھتا ہے۔ README SVG generators اسے پڑھتے ہیں، اور PR-time unit tests کمٹ شدہ docs اور generated
  فائلوں کا اس کے ساتھ موازنہ کرتے ہیں — کبھی live code کے ساتھ نہیں۔ suite کا واحد live comparison
  `tests/unit/check-docs-counts-sync.test.ts` میں "the release refresh closes the cycle" ہے: live facts کے ساتھ،
  refresh کا rewrite plan memory میں لاگو کرنے سے کوئی ایسا STRICT drift باقی نہیں رہتا جس کی یہ اطلاع نہ دے،
  اور دوبارہ planning سے کچھ بھی تبدیل نہیں ہوتا۔

مقامی طور پر دوبارہ چلانے کے لیے (مقامی رن کا ڈیفالٹ `release` ہوتا ہے):

```bash
npm run check:docs-counts                                       # release: سخت، live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR کا جائزہ اسی بنیاد پر لیا جاتا ہے
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release میں کیا rewrite ہوگا
```

قابلِ حل base کے بغیر (نہ `BASE_SHA`/`BASE_REF`، نہ مقامی `origin/release/v<version>`) مقامی
`pr` رن warning پرنٹ کرتا ہے اور ناکام ہونے کے بجائے diff کو چھوڑ دیتا ہے۔

### جاب: `i18n-ui-coverage`

| اسکرپٹ                            | توثیق کرتا ہے                                                                                                                                                                                         | روکنے والا          |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n کلیدوں کی کوریج ≥ 65% ہے                                                                                                                                                                      | ہاں (دونوں موڈز)    |
| `check:ui-icu`                    | ہر UI کیٹلاگ کا ہر پیغام `IntlMessageFormat` کے ساتھ کامیابی سے کمپائل ہوتا ہے                                                                                                                        | ہاں (دونوں موڈز)    |
| `check-ui-value-drift` (inline)   | دوبارہ لکھی گئی انگریزی **value** اپنے پیچھے کوئی پرانا ترجمہ نہیں چھوڑتی                                                                                                                             | ہاں (صرف ریلیز موڈ) |
| `check-new-key-coverage` (inline) | ہر **نئی** انگریزی کلید کا ہر لوکیل میں ترجمہ کیا گیا ہے — `__MISSING__:` مارکر مسترد کر دیا جاتا ہے                                                                                                  | ہاں (صرف ریلیز موڈ) |
| `check-key-completeness` (inline) | ہر UI کیٹلاگ (اور `--catalog=cli` کے ساتھ ہر CLI کیٹلاگ) میں اپنے `en.json` کا عین کلیدی سیٹ موجود ہے؛ `pr` موڈ میں، ہر کیٹلاگ جسے PR نے تبدیل کیا ہو، مرج بیس پر اپنے ہی ورژن کے مقابل جانچا جاتا ہے | ہاں (دونوں موڈز)    |
| `check-translation-ratio`         | ہر لوکیل کے لیے حقیقی ترجمے کا تناسب (انگریزی کے یکساں متن / placeholder / missing، allowlist سے باہر) `config/quality/i18n-translation-baseline.json` + slack سے زیادہ نہیں ہونا چاہیے               | ہاں (صرف ریلیز موڈ) |

`fetch-depth: 0` درکار ہے — value-drift گیٹ `en.json` کا مرج بیس کے مقابل فرق نکالتا ہے۔

**دو موڈز (2026-11-13 سے)۔** ایک feature PR `en.json` (اور
`bin/cli/locales/en.json`) میں کلیدیں شامل یا دوبارہ لکھتا ہے اور کسی دوسرے لوکیل کو تبدیل نہیں کرتا؛
`check:pr-derived-paths` (`pr-test-policy` جاب، `config/quality/derived-paths/translation.json`
فیملی) ایسا feature PR ناکام کر دیتا ہے جو ایسا کرتا ہے۔ دیگر لوکیلز ہر ریلیز میں ایک بار
`release:refresh-derived` کے ذریعے مکمل کیے جاتے ہیں، جو
`scripts/i18n/sync-ui-keys.mjs` میں `syncUiKeys()` کو کال کرتا ہے (غائب کلیدیں شامل کرنا،
حذف شدہ کلیدیں نکالنا، دوبارہ لکھی گئی انگریزی کے ترجموں کو `rewrittenSinceRef` سے نشان زد کرنا،
ترجمہ کرنا)، یا ترجمہ مہم کے ذریعے۔ گیٹس موڈ
`scripts/check/lib/gateMode.mjs` سے پڑھتے ہیں: `pr` موڈ (feature PRs،
`merge_group`، `omni-queue/**`) میں اوپر دیے گئے release-mode گیٹس
`SKIP reason=pr-mode` پرنٹ کرتے ہیں اور 0 کے ساتھ خارج ہو جاتے ہیں؛ `release` موڈ (ریلیز PR،
`main` پر pushes، `workflow_dispatch`، مقامی رنز) میں وہ پہلے کی طرح سخت ہوتے ہیں، اور ریلیز PR پر
diff-aware گیٹس کو `BASE_REF=origin/main` ملتا ہے، تاکہ وہ سائیکل میں شامل یا دوبارہ لکھی گئی ہر
کلید کا فیصلہ کر سکیں۔ feature-PR کا فیصلہ مقامی طور پر `--mode=pr` کے ساتھ پیشِ نظر دیکھیں۔

ایسا PR جو `pr` موڈ میں اب بھی لوکیل کیٹلاگز تبدیل کرتا ہے (ترجمہ مہم، ریلیز refresh،
ترجمہ سے متعلق صرف اصلاح) چھوڑا نہیں جاتا: `check-key-completeness` ہر تبدیل کیے گئے کیٹلاگ کو
مرج بیس پر اسی کیٹلاگ کے مقابل جانچتا ہے (`scripts/i18n/lib/touched-catalogs.mjs`) اور اس وقت
ناکام ہوتا ہے جب کیٹلاگ سے کوئی کلید غائب ہو، `en.json` میں موجود نہ ہونے والی کوئی کلید ہو،
حقیقی ترجمہ `__MISSING__:` مارکر یا انگریزی متن میں تبدیل ہو جائے، یا کوئی ایسی value موجود نہ رہے
جو کسی ایسے انگریزی string کے placeholders/tags کو interpolate کر سکے جسے PR نے تبدیل نہ کیا ہو۔
PR میں نیا کیٹلاگ پورا `en.json` کلیدی سیٹ رکھنا ضروری ہے۔ اس طرح PR کے تبدیل کیے گئے کیٹلاگز
کے لیے وہ سب کچھ شامل ہو جاتا ہے جو ratio اور CLI-parity گیٹس دیکھتے۔

لوکیل-parity یونٹ ٹیسٹس (`cli-i18n-catalog`، `i18n-pt-br`، `i18n-vi-completeness`،
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` کے ذریعے انہی موڈز کی پیروی کرتے ہیں:
`pr` موڈ میں وہ key-parity assertions چھوڑ دیتے ہیں اور ان کلیدوں کی placeholder parity
ریلیز refresh کے لیے چھوڑ دیتے ہیں جن کی انگریزی مرج بیس کے بعد تبدیل ہوئی ہو (جب یونٹ ٹیسٹ جاب کا
shallow checkout اسے پڑھ نہ سکے تو ہر کلید)۔ یہ helper موڈ کے لحاظ سے skip کی **واحد** منظور شدہ
صورت ہے:
`check:test-masking` `.skip(` اور `{ skip: true }` کو شمار کرتا ہے، لیکن اس کے واپس کردہ
computed `{ skip: "<reason>" }` کو نہیں؛ اسی لیے `tests/unit/locale-parity-mode.test.ts` ان
ٹیسٹس کی فہرست مقرر کرتا ہے جنہیں اسے استعمال کرنے کی اجازت ہے — اس میں کسی کو شامل کرنا اس فہرست
میں reviewed edit کے ذریعے ہی ہو سکتا ہے۔

#### `check-ui-value-drift` — پرانے ترجمے کا گیٹ

یہ وہ واحد i18n regression پکڑتا ہے جسے دیگر گیٹس ساختی طور پر نہیں دیکھ سکتے: انگریزی value
دوبارہ لکھی جاتی ہے اور پچھلی انگریزی سے اخذ کیے گئے ترجمے پیچھے رہ جاتے ہیں، لہٰذا
غیر انگریزی صارفین پُراعتماد انداز میں لکھی ہوئی، مگر اب غلط copy پڑھتے رہتے ہیں۔

یہ حقیقی طور پر جاری کیا گیا تھا۔ Antigravity
login helper آنے پر `oauthModal.googleOAuthWarning` دوبارہ لکھی گئی (#5203)؛ **43 میں سے 39 لوکیلز**
اب بھی operators کو یہ متن دکھا رہے تھے کہ "copy the full URL and paste it below" — ایک ایسا flow
جو اس provider کے لیے مکمل نہیں ہو سکتا۔ یہ #8463 تک نظر انداز رہا، کیونکہ:

- `sync-ui-keys` صرف وہ کلیدیں backfill کرتا ہے جو **غائب** ہوں، ان کلیدوں کو کبھی نہیں جو **پرانا** ترجمہ رکھتی ہوں؛
- `check-ui-keys-coverage` کلید کی _موجودگی_ شمار کرتا ہے، اس لیے پرانا ترجمہ بھی covered شمار ہوتا ہے؛
- `check-translation-drift` `docs/i18n/<locale>/**.md` کے documentation mirrors کو track کرتا ہے —
  یہ `src/i18n/messages/*.json` کو کبھی نہیں پڑھتا۔ یہ `docs-sync-strict` جاب میں چلتا ہے: PRs پر
  advisory، push اور nightly پر strict؛ translation wave mirrors کو refresh کرتی ہے، feature PR کو نہیں۔

**بیس لائن پر مبنی نہیں، بلکہ فرق سے آگاہ۔** یہ مرج بیس پر موجود `en.json` کا ورکنگ ٹری سے موازنہ کرتا ہے؛ ہر اس کلید کے لیے جس کی انگریزی قدر تبدیل ہوئی ہو، کوئی بھی لوکیل جس میں غیر تبدیل شدہ ترجمہ موجود ہو، پرانا سمجھا جاتا ہے۔ یہ جان بوجھ کر **پہلے سے موجود قرض کو منجمد** کرتا ہے — فرق سے یہ معلوم نہیں ہو سکتا کہ کوئی پرانا انگریزی متن طویل عرصے سے موجود ترجمے سے کس طرح متعلق تھا، اس لیے گیٹ صرف موجودہ تبدیلی سے متاثر ہونے والی چیزوں کا فیصلہ کرتا ہے۔ متبادل طریقہ (فی کلید ہیش بیس لائن) تقریباً 600 KB کی تیار کردہ فائل کی لاگت رکھتا، جو موجودہ سب سے بڑی بیس لائن سے 3 گنا ہے، اور ہر i18n PR میں تبدیلیاں پیدا کرتا۔

اسے پورا کرنے کے دو طریقے ہیں:

1. متاثرہ تراجم کو اپ ڈیٹ کریں، یا
2. انہیں `__MISSING__:<new english>` پر سیٹ کریں — رن ٹائم پھر درست شدہ انگریزی فراہم کرتا ہے
   (`src/i18n/request.ts::deepMergeFallback`، #7258) اور کلید ترجمے کے لیے قطار میں شامل ہو جاتی ہے۔

اگر اسٹرنگ کا **مفہوم** تبدیل ہوا ہے تو **کلید کا نام تبدیل کرنے** کو ترجیح دیں: نئی کلید پرانا ترجمہ وراثت میں نہیں لے سکتی۔ یہی طریقہ #8463 میں استعمال کیا گیا تھا۔

```bash
npm run i18n:check-value-drift          # سخت (CI میں یہی چلتا ہے)
npm run i18n:check-value-drift:warn     # صرف رپورٹ کریں
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

جب بیس کیٹلاگ نہیں پڑھا جا سکتا تو `SKIP reason=base-unresolved` کے ساتھ 0 پر ختم ہوتا ہے (بیس ریف کے بغیر shallow clone)، بالکل `check-openapi-breaking` کی طرح۔ صرف ریلیز موڈ: فیچر PR انگریزی متن کو دوبارہ لکھ کر وہیں رک جاتا ہے؛ ریلیز ریفریش ان تراجم کو نشان زد کرتا ہے جو پیچھے رہ گئے ہوں
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`، وہی `findStaleTranslations`)۔

### جاب: `i18n`

مکمل i18n توثیقی میٹرکس (ہر لوکیل کے لیے ایک جاب)۔ پوری جاب صرف مشاورتی ہے۔

| اسکرپٹ                          | توثیق کرتا ہے                  | بلاک کرنے کی حیثیت                                  |
| ------------------------------- | ------------------------------ | --------------------------------------------------- |
| `validate_translation.py quick` | ہر لوکیل کے لیے ترجمے کی تکمیل | **مشاورتی** (پوری جاب پر `continue-on-error: true`) |

### جاب: `pr-test-policy`

صرف pull requests پر چلتی ہے۔

| اسکرپٹ                 | توثیق کرتا ہے                                                                                                                                       | بلاک کرنے کی حیثیت |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `check:pr-test-policy` | وہ PRs جو `src/`، `open-sse/`، `electron/`، یا `bin/` میں پروڈکشن کوڈ تبدیل کرتے ہیں، ان میں ٹیسٹس شامل یا اپ ڈیٹ ہونے چاہییں (Hard Rule #8)        | ہاں                |
| `check:test-masking`   | تبدیل شدہ ٹیسٹ فائلیں نیٹ assert count کم نہیں کرتیں اور `assert.ok(true)` tautologies شامل نہیں کرتیں                                              | ہاں                |
| `check:pr-evidence`    | PR کی تفصیل تبدیلی کے لیے ٹیسٹ/VPS شواہد کا حوالہ دیتی ہے (PR کی نثر میں grep کے ذریعے Hard Rule #18 کو میکینائز کرتا ہے — نازک ہے، Backlog دیکھیں) | ہاں                |

### جاب: `test-vitest`

`build` کے بعد چلتی ہے۔ ناکامی کی صورت میں مرج روک دیتی ہے۔

| سوٹ              | توثیق کرتا ہے                                     | بلاک کرنے کی حیثیت                                                                                                               |
| ---------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP سرور (110 tools)، autoCombo، کیش — vitest رنر | ہاں                                                                                                                              |
| `test:vitest:ui` | UI کمپوننٹ ٹیسٹس — vitest رنر                     | **بلاکنگ** — پہلے سے موجود ناکامیوں کو `vitest.config.ts` میں واضح طور پر خارج کیا گیا ہے؛ نئی ناکامیاں جاب کو ناکام کر دیتی ہیں |

### جاب: `test-doc-pinned`

ایسے pull request پر چلتی ہے جس میں کوڈ تبدیل نہیں ہوتا لیکن دستاویزات یا میسج کیٹلاگز تبدیل ہوتے ہیں
(`code != 'true'` اور `docs == 'true'` یا `i18n == 'true'`)۔ ناکامی کی صورت میں مرج روک دیتی ہے
(داخلے کی شرط `pr-without-code` ہے، جو جاب کی `if` شرط کے مطابق ہے)۔

ایسا PR یونٹ، Vitest اور انٹیگریشن جابز کو چھوڑ دیتا ہے، لیکن کچھ ٹیسٹس کسی دستاویز یا
کیٹلاگ کو فائل کے طور پر پڑھتے ہیں (`AGENTS.md`، `docs/ops/OMNI_QUEUE.md`، `docs/openapi.yaml`،
`src/i18n/messages/en.json`)۔ 2026-11-28 تک یہ صرف omni-queue بیچ میں چلتے تھے، جہاں
کسی docs PR کی ایک ناکامی پورے بیچ کو سرخ کر دیتی تھی۔

| اسکرپٹ                                        | کام                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | ان ٹریک شدہ ٹیسٹ فائلوں کی فہرست بناتا ہے جو تبدیل شدہ دستاویز یا کیٹلاگ، یا ایسی ڈائریکٹری جس میں وہ موجود ہو، کا نام دیتی ہیں                   |
| `scripts/quality/run-doc-pinned-tests.mjs`    | اس فہرست کو `package.json` سے پڑھے گئے `test:unit:ci:shard`، `test:integration:ci`، `test:vitest` اور `test:vitest:ui` کے کمانڈز کے ساتھ چلاتا ہے |

تبدیل شدہ فائلیں pull request کے مرج commit سے پڑھی جاتی ہیں، یعنی مرج کے خلاف پہلے پیرنٹ سے
(`git diff --name-only --no-renames HEAD^1 HEAD`): یہ وہ تبدیلی ہے جو PR بیس کے تازہ ترین commit کے اوپر
کرتا ہے، اور rename کی صورت میں دونوں paths شامل ہوتے ہیں۔ جاب کسی event SHA کا نام نہیں لیتی اور کچھ fetch نہیں کرتی؛
اگر checkout دو پیرنٹس والا مرج نہ ہو تو ناکام ہو جاتی ہے۔

ٹیسٹ کسی فائل کا نام path literal کے ذریعے، import کے ذریعے (relative، یا `@/` اور `@omniroute/open-sse/`
aliases کے ذریعے)، یا interpolation والے template کے ذریعے لیتا ہے، جس کی static directory شمار ہوتی ہے
(`docs/i18n/${locale}/...`، `docs/i18n` کا نام لیتا ہے)۔ helpers کی ایک سطح کو follow کیا جاتا ہے:
`tests/` یا `scripts/` کے تحت موجود کوئی non-test module جو تبدیل شدہ فائل کا نام لیتا ہو، اس module کو import کرنے
والے یا اس کا path نامزد کرنے والے ہر ٹیسٹ کو pin کرتا ہے۔ انتخاب ٹیسٹ چلانے کی طرف جھکا ہوا ہے۔ اس جاب کا کوئی suite
جس فائل کو collect نہیں کرتا (مثلاً e2e spec یا sub-package کا ٹیسٹ)، اسے جاب کے خلاصے میں درج کیا جاتا ہے
اور چلایا نہیں جاتا۔

ایک خالی انتخاب کسی بھی انسٹالیشن سے پہلے جاب ختم کر دیتا ہے۔ ڈِف میں کوڈ موجود ہونے پر جاب اس مرحلے کو چھوڑ دیتا ہے: یونٹ، Vitest اور انٹیگریشن جابز ہر ٹیسٹ چلاتی ہیں۔

انتخاب اب بھی درج ذیل چیزوں کو نہیں دیکھ سکتا، اس لیے یہ اب بھی صرف بیچ میں چلتی ہیں:

- ایسا دستاویز جس تک دو یا اس سے زیادہ مددگار ماڈیولز (مددگار کا مددگار) کے ذریعے رسائی حاصل کی گئی ہو؛
- ایسا دستاویز جسے ٹیسٹ کی جانب سے شروع کی گئی اسکرپٹ پڑھتی ہو، جب اسکرپٹ کا راستہ لفظی طور پر درج نہ کیا گیا ہو، یا جسے `src/` یا `open-sse/` کے اندر موجود کوئی ماڈیول پڑھتا ہو جسے ٹیسٹ درآمد کرتا ہے۔

### نائٹلی ورک فلو (مقررہ شیڈول، معلوماتی)

یہ کرون شیڈول (`workflow_dispatch` سمیت) پر چلتے ہیں، کبھی بھی PRs پر نہیں۔ یہ سب معلوماتی ہیں۔

| ورک فلو                | توثیق کرتا ہے                                                                                                                                                                    | بلاکنگ      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `nightly-property`     | بے ترتیب سیڈ اور زیادہ رَن کاؤنٹ کے ساتھ fast-check پراپرٹی ٹیسٹس                                                                                                                | **مشاورتی** |
| `nightly-resilience`   | ہیپ-گروتھ گیٹ، افراتفری پر مبنی فالٹ انجیکشن، k6 لوڈ/سیک                                                                                                                         | **مشاورتی** |
| `nightly-llm-security` | promptfoo انجیکشن گارڈ (بلاک موڈ) + garak پروبز (پرووائیڈر سیکرٹ کے بغیر چھوڑ دیے جاتے ہیں)                                                                                      | **مشاورتی** |
| `nightly-schemathesis` | لائیو OmniRoute کے خلاف OpenAPI کنٹریکٹ فزنگ (schemathesis)، `docs/openapi.yaml` استعمال کرتے ہوئے — اسپیک کی خلاف ورزیوں / ہینڈل نہ ہونے والے 500s کو ظاہر کرتا ہے (Fase 8 B.4) | **مشاورتی** |
| `nightly-mutation`     | فاسٹ یونٹ لین پر Stryker میوٹیشن-ٹیسٹنگ اسکور — باقی رہ جانے والے میوٹنٹس کمزور اسَرٹس کو ظاہر کرتے ہیں                                                                          | **مشاورتی** |
| `nightly-compat`       | معاون `engines.node` رینجز میں Node انجن کی مطابقت کا میٹرکس                                                                                                                     | **مشاورتی** |

کارکردگی کی بنیادی سطحیں (ہیپ، TTFB، بلڈ کا وقت) ریکارڈ کی جاتی ہیں، ان کی بنیاد پر گیٹ نہیں لگایا جاتا: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) دیکھیں۔

---

## رفتار کا مرحلہ (2026-08-30 → v4.0 LTS): ہر بیس لائن کو 20٪ سے ڈھیلا کر دیا گیا

مالک کا فیصلہ (2026-08-30): v4.0 ماڈیولرائزیشن تک، شپنگ کی رفتار قرض کی لکیر رکھنے سے زیادہ اہمیت رکھتی ہے۔ ہر** عددی** ایک قابل آڈیٹ پاس میں ratchet بیس لائن کو 20% سے ڈھیلا کر دیا گیا، اور مرحلے کا اعلان `config/quality/quality-baseline.json` میں کیا گیا ہے:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| کیا بدل گیا۔                                                                                                                                                       | کہاں                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — Lower-is-beter counts × 1.2، زیادہ ہے-بہتر فیصد ÷ 1.2 (کوریج فلور 60 رکھا گیا، `eslintErrors` 0، `eslintWarnings` 0 → 20% منجمد دبانے کی گنتی) | `quality-baseline.json` (`_relax_velocity_2026_08_30` نوٹ ہر → کے بعد فہرست کرتا ہے)                   |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                   | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, every `frozen[*]` / `testFrozen[*]` لائن کیپ × 1.2                                                                                               | `file-size-baseline.json`                                                                              |
| per-file/ per-TS-code کا شمار × 1.2                                                                                                                                | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` مشورتی بن جاتا ہے جبکہ `_policy.requireTighten === false`                                                                                      | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| رات کا `bank-ratchet-shrinks` توقف (یہ ناپے ہوئے سکڑ کو بینک کر دے گا اور ہیڈ روم کو کالعدم کر دے گا)                                                              | `.github/workflows/nightly-release-green.yml`                                                          |

اجازت دینے والے (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) ہیں۔** نہیں** بجٹ اور چھوا نہیں گیا تھا. Pass/fail پالیسی گیٹس (راز، SQL قواعد، docs/env معاہدہ، i18n برابری، یونٹ ٹیسٹ) میں کوئی تبدیلی نہیں کی گئی — ایک ریڈ ٹیسٹ اب بھی ایک ریڈ ٹیسٹ ہے۔

**ٹولنگ**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ایک شاٹ میں نرمی (`scripts/quality/relax-baselines.mjs`)؛ ایک ہی نوٹ کے ساتھ دو بار چلانے سے انکار کرتا ہے۔
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ہر عددی گیٹ کی پیمائش کرتا ہے جس طرح CI کرتا ہے اور باقی ہیڈ روم فی گیٹ (`scripts/quality/baseline-headroom.mjs`) پرنٹ کرتا ہے۔ رات کی `baseline-headroom` جاب ورک فلو رن سمری میں ٹیبل شائع کرتی ہے اور اپنی JSON/Markdown رپورٹ کو `baseline-headroom-<run_id>` کے طور پر اپ لوڈ کرتی ہے، جو 90 دنوں تک برقرار رہتی ہے۔ انتباہی اور اہم قطاریں ان کی ٹوپی کے 10% کے اندر یا پہلے سے ہی اس کے اوپر دروازے کی نشاندہی کرتی ہیں۔ ان رپورٹس کو بجٹ کے استعمال کے لیے ابتدائی انتباہ کے طور پر دیکھیں۔ ناگوار گیٹ کے `_rebaseline_*` نوٹوں کا معائنہ کریں۔ نوکری اب کوئی مستقل مسئلہ پیدا یا اپ ڈیٹ نہیں کرتی ہے۔ #12149 پہلے کی رپورٹ کی تاریخ کو محفوظ رکھتا ہے۔

**نیا کوڈ موڈ (کلین-ایس-یو-کوڈ) — 2026-08-30 سے، صرف PR فاسٹ پاتھ**

`pull_request` واقعات پر `quality.yml` `--base-ref <PR base SHA>` سے `check:file-size`, `check:complexity-ratchets` اور `check:dead-code` گزرتا ہے۔ `check:complexity-ratchets` اور `check:dead-code` کے لیے گیٹ HEAD merge-base سے موازنہ کرتا ہے** PR کو چھونے والی فائلوں تک محدود** (`scripts/check/newCodeMode.mjs`: مرج کی بنیاد ایک پھینکے ہوئے `git worktree` میں تیار کی جاتی ہے، ESLint/knip وہاں چلتا ہے اور HEAD پر، فی فائل کی گنتی مختلف ہوتی ہے):

- **مسدود کرنا** — دی PR نے فائلوں میں cyclomatic/cognitive خلاف ورزیاں یا مردہ برآمدات جو اسے تبدیل کر دیا (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` لاگ میں)
- **ایڈوائزری** — عالمی ٹوٹل بمقابلہ منجمد بیس لائن۔ وراثتی بہاؤ کبھی بھی معصوم PR کو سرخ نہیں کرتا۔ رہائی کی مفاہمت پر بڑھے کو دوبارہ منجمد کیا جاتا ہے اور ہیڈ روم جاب کے ذریعہ دیکھا جاتا ہے۔

`check:file-size` بیس ریف کو اپنی شرائط پر استعمال کرتا ہے (`scripts/check/check-file-size.mjs`, #8522): یہ درخت میں موجود ہر سورس اور ٹیسٹ فائل کو چیک کرتا ہے، `git show` کے ساتھ PR بیس پر ہر ایک کی لائن گنتی کو پڑھتا ہے، اور کسی فائل کو صرف اس وقت ناکام کرتا ہے جب وہ اپنی بنیادی حد سے بڑی حد سے آگے بڑھتا ہے (`frozen` / `testFrozen`/ `cap` کی بنیاد کے لیے فائل، یا `testCap` کے باہر سائز ایک فائل جو پہلے ہی اڈے پر چلی گئی ہے لہذا کبھی بھی کسی معصوم PR سرخ نہیں کرتی ہے۔

`check:boundary:ratchet` اپنے واحد نمبر (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) پر ایک ہی اصول کا اطلاق کرتا ہے: PR ایونٹس پر `quality.yml` فاسٹ گیٹس اور `ci.yml` lint جاب دونوں PR بیس SHA پاس کرتے ہیں، بیس کمٹ کو `git archive` ایکسپورٹ سے ماپا جاتا ہے، اور PR صرف اس وقت ناکام ہوتا ہے جب اس کے `open-sse → src` کنارے کی گنتی بڑی `metrics.boundaryOpenSseToSrc` پر گنتی سے زیادہ ہو جاتی ہے۔ چھت کے اوپر بیس بڑھنے کی اطلاع دی جاتی ہے (`base drift herdado`) لیکن کبھی بھی کسی معصوم PR سرخ نہیں کرتا ; push → main مطلق حد کو برقرار رکھتا ہے، اور ایک ناقابل حل بیس SHA ایک وارننگ کے ساتھ اس پر واپس آتا ہے۔ متعلقہ ناکامی پر، گیٹ دس درآمدی کناروں کی فہرست بناتا ہے جو فیصلے سے پہلے `[boundary] new edge: <from> → <to>` کے طور پر بیس سے غائب ہیں اور بتاتا ہے کہ اس نے کتنے کو چھوڑ دیا ہے۔ GitHub ایکشنز میں، ہر درج کنارہ ایک غلطی کی تشریح بھی تیار کرتا ہے، جو درآمد کرنے والی فائل سے منسلک ہوتا ہے جب اس کا راستہ 200-کریکٹر ڈسپلے کی حد میں فٹ ہوجاتا ہے اور اس میں کوئی لیگیسی `##[` ورک فلو-کمانڈ مارکر نہیں ہوتا ہے۔

ایک اومنی-قطار امیدوار ( `omni-queue/**` پر ایک دھکا، [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) دیکھیں) کو پل کی درخواست جیسا ہی سلوک ملتا ہے: دونوں ورک فلو امیدوار بیس (`needs.changes.outputs.candidateBase`) کو `--base-ref` کے طور پر پاس کرتے ہیں، اور `check:ts7-diagnostics-ratchet` اس کے خلاف بھی چلتا ہے۔ دو نئے کوڈ گیٹس کے لیے موازنہ کی بنیاد یہ ہے کہ خود SHA ، ٹاپ مرج کمٹ کا پہلا پیرنٹ نہیں، لہذا بیچ کی ہر پل درخواست کا فیصلہ کیا جاتا ہے۔

`workflow_dispatch` رنز، ریلیز-گرین سویپ اور نائٹ ہیڈ روم جاب کا کوئی PR بیس نہیں ہے اور مطلق (عالمی) موازنہ کو برقرار رکھیں۔ کوریج، ڈپلیکیشن اور ٹائپ کوریج ابھی تک عالمی رہے گی (ان کے ٹولز سستے میں فی فائل فرق نہیں بناتے ہیں) اسی علاج کے لیے — امیدوار۔

**مرحلہ کو v4.0 پر بند کرنا (LTS = پہلے سے زیادہ سخت، "معمول پر واپس" نہیں)**

1. خالص `release/v4.0.0` ٹپ پر: ریکارڈ کے لیے `npm run quality:headroom --json` ، پھر `npm run quality:ratchet -- --update`، `check:file-size --update`، `check:complexity-ratchets --update`، `check:dead-code --update`، ہر ٹائپ چیک گیٹ کا `--update` — ہر بیس لائن ناپی گئی قدر پر گرتی ہے۔
2. `quality-baseline.json` سے `_policy` حذف کریں ( `--require-tighten` دوبارہ ہتھیار بنائیں اور رات کی بینکنگ)، `check-openapi-coverage.mjs` میں `THRESHOLD = 36` (یا اس سے زیادہ) کو بحال کریں۔
3. ماڈیولرائزیشن کی ادائیگی کی جگہ سے زیادہ سخت کریں: فائل سائز `cap` واپس 1000 (یا 800)، کوریج فلورز + 5، ماڈیولرائزڈ پیکجز کے لیے ڈیڈ ایکسپورٹ 0۔

## ریچیٹ بیس لائن (`quality-baseline.json`)

ریچیٹ انجن (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` کو پڑھتا ہے
اور اس کا موازنہ تازہ جمع کیے گئے `quality-metrics.json` سے کرتا ہے۔ کوئی بھی میٹرک جو
اپنے epsilon سے زیادہ خراب ہو جائے، build کو ناکام کر دیتا ہے۔ `ci.yml` میں انجن baseline کے
غیر متداخل حصوں پر دو بار چلتا ہے: `test-coverage` میں `--only coverage.` اور
`quality-gate` میں `--except coverage.` (دیکھیں
[The coverage ratchet runs in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage))۔

موجودہ ٹریک کیے گئے میٹرکس:

| میٹرک                 | سمت    | مطلب                                        |
| --------------------- | ------ | ------------------------------------------- |
| `eslintWarnings`      | `down` | ESLint کی وارننگز کی تعداد نہیں بڑھنی چاہیے |
| `coverage.statements` | `up`   | اسٹیٹمنٹ کوریج کم نہیں ہونی چاہیے           |
| `coverage.lines`      | `up`   | لائن کوریج کم نہیں ہونی چاہیے               |
| `coverage.functions`  | `up`   | فنکشن کوریج کم نہیں ہونی چاہیے              |
| `coverage.branches`   | `up`   | برانچ کوریج کم نہیں ہونی چاہیے              |

حقیقی بہتری کے بعد baseline اپ ڈیٹ کرنے کے لیے:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` فلیگ موجودہ پیمائش شدہ اقدار کو `quality-baseline.json` میں لکھتا ہے۔
بہتری کو درج کرنا ریلیز/نائٹلی کام ہے، فیچر PR کا نہیں: `--require-tighten`
(مرحلہ 6A.5) صرف ریلیز موڈ (push، schedule، ریلیز PR، مقامی رنز) میں درج نہ کی گئی
بہتری کو ناکام بناتا ہے۔ فیچر PR (`pr` گیٹ موڈ) میں یہ بہتری کو اطلاع کے طور پر دکھاتا اور
کامیاب ہو جاتا ہے؛ regression دونوں موڈز میں ناکام ہوتی ہے۔ رفتار کے مرحلے کے دوران یہ
ہر جگہ مشاورتی ہے (`_policy.requireTighten: false`)۔ دیکھیں
[Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)۔

### CodeQL ریچیٹ: تازہ کاری کا دورانیہ اور دستی ٹرگر

**دائرۂ کار۔** Pull request پر (`ci.yml` کے `quality-gate` اور
`quality.yml` کے `lint-guard` میں `CODEQL_RATCHET_SCOPE: auto`) گیٹ یہ جانچتا ہے کہ PR
کیا متعارف کراتا ہے: PR کے اپنے تجزیے (`refs/pull/N/head`، head commit پر) میں موجود کھلے
CodeQL alerts، جن کا alert number base branch پر کھلا نہیں ہے۔ یہ صرف اس وقت ناکام ہوتا ہے
جب PR کم از کم ایک alert متعارف کرائے اور base count جمع متعارف کرائے گئے alerts
`metrics.codeqlAlerts.value` سے تجاوز کرے۔ یہ head کے تجزیے کے لیے
`CODEQL_RATCHET_WAIT_SECONDS` (دونوں workflows میں 900؛ `--wait` اس پر فوقیت رکھتا ہے)
تک انتظار کرتا ہے اور ہر 60 سیکنڈ بعد polling کرتا ہے۔ 5xx کو ایک بار دوبارہ آزمایا جاتا ہے۔
تجزیہ نہ ہونے یا کسی دوسرے API error کی صورت میں یہ نیچے دیے گئے release scope پر واپس آتا
ہے اور log میں اس کا ذکر کرتا ہے۔ جب base پہلے ہی ceiling سے اوپر ہو، تو PR scope PR check
پر `::warning` annotation ("release over the CodeQL ceiling: N > M") دکھاتا ہے، مگر PR
ناکام نہیں کرتا۔ مقامی طور پر PR verdict دوبارہ حاصل کرنے کے لیے
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` چلائیں۔

**ریلیز scope کہاں روک لگاتا ہے۔** ریلیز scope default branch کے کھلے alerts کو ceiling
کے مقابل شمار کرتا ہے۔ یہ صرف `main` پر pushes کو روکتا ہے: `ci.yml` اور `quality.yml`
صرف `main` اور `omni-queue/**` کے لیے push پر چلتے ہیں، omni-queue candidate پر step
`continue-on-error` ہے، اور Release-Green اسے DRIFT item کے طور پر ریکارڈ کرتا ہے، جو کبھی
base-red نہیں کھولتا۔ لہٰذا `main` سے پہلے، ceiling سے اوپر ریلیز کسی چیز کو نہیں روکتی:
5 کے base میں ایک ایک alert شامل کرنے والے دو PRs دونوں کامیاب ہو جاتے ہیں، اور ریلیز
بغیر کسی red check کے 7 تک پہنچ جاتی ہے؛ بعد کے PRs پر صرف `::warning` دکھائی دیتا ہے۔
اختیاری `validate-release-green.mjs --codeql-hard` (بطور ڈیفالٹ بند؛ فیصلہ owner کا)
ceiling سے اوپر پیمائش شدہ count کو HARD بنا دیتا ہے، لہٰذا یہ base-red issue کھولتا ہے جو
merges کو روکتا ہے۔ چھوڑی گئی measurement DRIFT رہتی ہے۔ اسے
`nightly-release-green.yml` میں آن کرنے کے لیے validation step پر
`security-events: read` اور `GH_TOKEN` بھی درکار ہیں۔ ان کے بغیر ریچیٹ skip ہو جاتا ہے
اور item میں "not measured" رپورٹ ہوتا ہے۔

ریلیز scope **repo state پڑھتا ہے، جو schedule پر تازہ کی جاتی ہے — ہر PR پر نہیں۔**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` یہ رپورٹ کرتا ہے:
`state: configured`, `schedule: weekly`: یہ GitHub کا default-setup scan ہے، ہر push کا
تجزیہ نہیں۔ نتیجتاً، alerts کو FIX کرنے والا PR merge ہونے کے بعد ریلیز scope اگلے
scheduled scan تک پرانی، زیادہ count پڑھتا رہتا ہے۔ کھلے PRs کو PR scope میں جانچا جاتا ہے،
اس لیے پرانی release count اب انہیں red نہیں کرتی۔

**دستی تازہ کاری**: `gh workflow run codeql.yml --ref release/vX.Y.Z` تجزیہ دوبارہ چلاتا
ہے اور چند منٹوں میں alerts دوبارہ شائع کرتا ہے۔ پہلے `.github/workflows/codeql.yml`
پڑھیں — اس کا header وضاحت کرتا ہے کہ یہ صرف **`workflow_dispatch` ہے کیونکہ یہ
GitHub کے "default setup" سے متصادم ہے** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`)۔ `push`/`pull_request`/
`schedule` triggers بحال کرنے کے لیے پہلے **owner کی کارروائی ضروری ہے**: Settings → Code security →
CodeQL: Default → Advanced۔ اس switch کے بغیر `schedule:` trigger شامل نہ کریں — اس سے
صرف ناکام runs پیدا ہوں گے۔

**count کم ہونے کے بعد baseline کو سخت کریں** — `node scripts/check/check-codeql-ratchet.mjs
--update` نئی پیمائش شدہ count کو `quality-baseline.json` →
`metrics.codeqlAlerts.value` میں لکھتا ہے، تاکہ ریچیٹ خاموشی سے پرانی ceiling تک regression
کی اجازت نہ دے۔ عملی مثال (2026-09-02/03): PR #12502 نے 7 حقیقی alerts درست کیے
(13 → 6 پیمائش شدہ کھلے alerts)؛ PR #12530 نے منجمد baseline کو 11 → 6 کر کے اس سے ہم
آہنگ کیا؛ پھر باقی 6 کو ہر alert کے لیے جواز درج کرتے ہوئے dismiss کر کے کھلے alerts کی
تعداد 0 تک پہنچا دی گئی۔

**Dismissals operator کا فیصلہ ہیں (Hard Rule #14)** — dismissal comment میں تکنیکی جواز
درج کیے بغیر کبھی بھی CodeQL alert dismiss نہ کریں: upstream-protocol کی ضرورت کے لیے
`won't fix`، test fixture کے لیے `used in tests`، اور ایسے sanitizer کے لیے جسے CodeQL
دیکھ نہیں سکتا `false positive` (نظیر: `docs/security/ERROR_SANITIZATION.md`)۔

---

## ٹیسٹ کی دوبارہ کوشش کی پالیسی (WS5.4, v3.8.49)

دوبارہ کوشش ہر رَنر کے لیے مخصوص ہے، کبھی بھی عالمی ہمہ گیر پالیسی نہیں — ہمہ گیر دوبارہ کوشش حقیقی رجعتی خرابیوں
کو پوشیدہ غیر مستحکم ناکامیوں میں بدل دیتی ہے:

| رَنر             | پالیسی                                                                                                                             | وجہ                                                                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | صرف CI میں `retries: 2`، اور `trace: on-first-retry` کے ساتھ                                                                       | براؤزر/نیٹ ورک کا وقت واقعی غیر متعین ہوتا ہے؛ ٹریس کے ساتھ کی جانے والی ہر دوبارہ کوشش غیر مستحکم ناکامی کو قابلِ تشخیص آرٹیفیکٹ میں بدل دیتی ہے |
| Vitest           | کوئی عالمی دوبارہ کوشش نہیں۔ ثابت شدہ غیر مستحکم ٹیسٹ کو فی ٹیسٹ واضح دوبارہ کوشش دی جاتی ہے (diff میں نمایاں، PR میں نظرثانی شدہ) | قرنطینہ فہرست ریپوزٹری میں برقرار رہتی ہے، کبھی مبہم نہیں ہوتی                                                                                    |
| node:test (unit) | کبھی بھی دوبارہ کوشش نہیں                                                                                                          | غیر مستحکم یونٹ ٹیسٹ، ٹیسٹ میں ایک بگ ہے — اسے درست کریں، دوبارہ نہ چلائیں                                                                        |

فلیک ٹیلی میٹری دستیاب ہونے کے بعد (WS5.2/5.3) ہدفی SLOs: فی ٹیسٹ فلیک شرح <1%
("ابھی درست کریں" کی حد)، اور فی پائپ لائن پاس شرح ≥95%۔ صنعتی حوالہ جاتی اقدار —
اپنی پیمائشوں کی بنیاد پر دوبارہ ترتیب دیں۔

## ریلیز کی سطح پر ریچیٹ ڈرفٹ (WS5.5, v3.8.49)

جب کوئی ریچیٹ (فائل سائز، پیچیدگی، eslint انتباہات) خالص ریلیز
ٹِپ پر ریگریس ہو — یعنی مرجز کے **امتزاج** نے اسے ریگریس کیا ہو، اور کوئی ایک PR اپنی
برانچ پر اکیلے اس ریگریشن کو دوبارہ پیدا نہ کرے — تو اس کی اصلاح **ریلیز کیپٹن کی ذمہ داری ہے، ایک بار، ریلیز
برانچ پر**: extraction/refactor کو ترجیح دیں؛ صرف دستاویزی جواز کے اندراج کے ساتھ rebaseline کریں۔
امتزاجی ڈرفٹ کو کبھی بھی کسی معاون کے PR پر نہ ڈالیں، اور کبھی بھی فی PR rebaseline
نہ کریں (یہ حقیقی ریگریشنز کو چھپاتا ہے)۔ پہلے امتیاز کریں: یہ فرض کرنے سے پہلے کہ آپ کے PR نے
مسئلہ پیدا کیا ہے، ایک probe worktree میں خالص ٹِپ کے خلاف سرخ نتیجہ دوبارہ پیدا کریں۔

## تیار کردہ فائلیں اور اخذ کردہ بیس لائنز (ریلیز کے وقت لکھی جاتی ہیں)

منصوبہ 2026-11-13 ("اخذ کردہ اعداد اور متون صرف ریلیز کے وقت حل کیے جاتے ہیں"): ایک فیچر PR
**ماخذ** — `src/shared/constants/providers.ts`، `docs/openapi.yaml`، اسکل کیٹلاگ،
فری ٹئیر کیٹلاگ، اور ایک نیا e2e spec — تبدیل کرتا ہے۔ یہ اس ماخذ سے محسوب فائلوں کو دوبارہ
تیار نہیں کرتا اور نہ ہی ناپی گئی بہتری کو بیس لائن میں محفوظ کرتا ہے۔ یہ فائلیں ایک بار،
ریلیز ریفریش (`release:refresh-derived`) یا راتانہ ریفریش PR کے ذریعے دوبارہ لکھی جاتی ہیں۔
اس سے پہلے ہر sibling PR اپنی دوبارہ تیار کردہ نقل ساتھ لاتا تھا اور اگلے merge کے ساتھ متصادم
ہوتا تھا (2026-11-13: 321 کھلے PRs میں سے 30 نے `PROVIDER_REFERENCE.md` دوبارہ لکھا،
26–28 نے README diagrams دوبارہ لکھے)۔

**گارڈ۔** `check:pr-derived-paths` (`pr-test-policy` job) ایسے فیچر PR کو ناکام کر دیتا ہے جو
`config/quality/derived-paths/` میں موجود کسی family کی فائل کو تبدیل کرے:

| Family      | Files                                                                                                                                                                                                                                                   | Rewritten by                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; بارہ تیار کردہ README SVGs؛ `skills/*/references/**`؛ وہ `SKILL.md` فائلیں جن میں custom block نہیں ہے | `release:refresh-derived` (facts، docker-pulls)، `node scripts/release/reach-facts.mjs` (nightly)، `gen:provider-reference`، `docs:readme-diagrams`، `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                       | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Writers (`release/v*`، `chore/derived-*`، اور baselines کے لیے `chore/bank-ratchet-*`) مستثنیٰ
ہیں؛ اسی طرح وہ PR بھی مستثنیٰ ہے جو صرف ایک family اور اس کے متعلقہ ساتھیوں کو تبدیل کرتا ہے
(`generated` کے لیے: generator scripts، ان کے tests، agent-skill inputs —
`src/shared/constants/agentSkills.ts`، ہاتھ سے لکھی گئی `skills/**` docs،
`docs/openapi.yaml` — اور `changelog.d/**`)، مثلاً hero layout میں تبدیلی کے ساتھ اس کا دوبارہ
تیار کردہ SVG، یا skills کی ایسی اصلاح جس کا test دوبارہ تیار کردہ `SKILL.md` فائلوں کو پڑھتا
ہو۔ ہاتھ سے لکھے گئے `<!-- skill:custom-start -->` block والی `SKILL.md` family میں شامل نہیں
ہے: اس کا custom block فیچر کے ساتھ ہی قابلِ تدوین رہتا ہے۔

Orphan cleanup کو بھی families کے ذریعے نہیں پرکھا جاتا: کوئی PR
`docs/i18n/<locale>/<doc>` کو اس وقت حذف کر سکتا ہے جب merge base میں وہ mirror موجود ہو اور
`<doc>` PR کے head میں مزید موجود نہ ہو، اور `.i18n-state.json` میں صرف اس حد تک ترمیم کر سکتا
ہے کہ ایسے documents کو `sources` سے نکال دے۔ گارڈ ان فائلوں کو `orphan-cleanup` کے تحت درج
کرتا ہے۔ ایسے document کا mirror حذف کرنا جو اب بھی موجود ہو، بدستور خلاف ورزی ہے: کوئی دوسرا
pipeline اس state کو track نہیں کرتا، اور `llm.txt` اور `CHANGELOG.md` mirrors کے اپنے writers
ہیں۔

**ہر gate mode کے تحت checks** (`scripts/check/lib/gateMode.mjs`؛ helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| جانچ                                                                        | `release` (push، schedule، release PR، local)                      | `pr` (feature PR، queue batch)                                                                                                                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | ہر skill کا generator output کے برابر ہونا ضروری ہے                | صرف وہ skills جن کے generated text (custom block سے باہر) یا `references/` میں PR ترمیم کرتا ہے؛ بصورتِ دیگر `SKIP reason=pr-mode`                                                                                                                |
| `check:generated-artifacts` (README SVGs + e2e timings؛ مکمل history درکار) | ہر SVG اپنے generator کے برابر ہو؛ ہر spec کے لیے timings entry ہو | صرف وہ artifacts جن میں PR ترمیم کرتا ہے؛ باقی کے لیے `SKIP reason=pr-mode`؛ diff base نہ ہو → ہر artifact کا فیصلہ کیا جائے گا (fail-closed)                                                                                                     |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | ہر SVG                                                             | صرف وہ SVG جس میں PR ترمیم کرتا ہے، جب base resolve ہو؛ `test-unit` کے shallow PR checkout میں base نہیں ہوتا، اس لیے وہاں test `SKIP reason=base-unresolved` کے ساتھ skip ہوتا ہے اور `check:generated-artifacts` comparison کی ذمہ داری لیتا ہے |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | ہر spec کے لیے ایک entry ہو                                        | SVG tests جیسا ہی اصول (نیا spec median weight کے ساتھ چلتا ہے)                                                                                                                                                                                   |
| `check-quality-ratchet.mjs --require-tighten`                               | un-banked improvement ناکام ہوتا ہے (سوائے `_policy` کے)           | improvement رپورٹ کیا جاتا ہے، کبھی failure نہیں بنتا؛ regression اب بھی ناکام ہوتا ہے                                                                                                                                                            |

Release mode ان checks کے verdicts، exit codes اور messages کو برقرار رکھتا ہے جو split سے پہلے تھے؛ زیادہ سے زیادہ ایک سطر شامل کی جاتی ہے، جس میں resolved mode کا نام ہوتا ہے (`[agent-skills-sync] mode=release (auto: local run)`)۔
Tests node:test کے `{ skip: releaseOnlyUnlessTouched(...) }` option کے ذریعے skip ہوتے ہیں، جسے `check:test-masking` report-only block میں فہرست کرتا ہے (یہ نہ `.skip(` ہے نہ `{ skip: true }`، اس لیے اسے hard skip شمار نہیں کیا جاتا)۔ `check:generated-artifacts` وہاں چلتا ہے جہاں base resolvable ہو: job `lint` (`fetch-depth: 0`) میں، `check:agent-skills-sync` کے فوراً بعد۔ مقامی طور پر،
`npm run check:generated-artifacts -- --mode=pr` دکھاتا ہے کہ PR پر وہ step کن چیزوں کا فیصلہ کرتا ہے۔ `check:docs-counts` کا provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate کا حصہ ہے اور اس gate کے اپنے modes کی پیروی کرتا ہے۔

جان بوجھ کر کسی family میں شامل نہیں: لوگوں کے ذریعے طے کی جانے والی policy files (`gate-manifest.json`، allowlists،
`admission-policy.json`، `provider-assets-provenance.jsonl`، `model-lifecycle.json`) اور وہ ceilings جنہیں feature PR کو code کے ساتھ مل کر edit کرنا پڑ سکتا ہے (`quality-baseline.json` metric entries،
typecheck/file-size/complexity baselines، `eslint-suppressions.json` — جب PR کسی frozen violation کو ٹھیک کرتا ہے تو pre-commit ESLint run کے ذریعے pruned)۔ `src/i18n/routeNamespaces.generated.json` بھی generated ہے لیکن feature PRs میں رہتا ہے: app اسے run time پر import کرتی ہے، اس لیے یہ refresh کا انتظار نہیں کر سکتا۔

## ریچیٹ کی کمیوں کو محفوظ کرنا — تنزلی کی سمت (#8584)

ریچیٹ صرف نصف خودکار ہے، اور وہ بھی غلط نصف۔ حد کو **بڑھانا** ایک
دستی JSON ترمیم ہے جس میں دس سیکنڈ لگتے ہیں اور یہ سرخ PR کو بحال کرنے کا تیز ترین طریقہ ہے۔
حد کو **کم کرنے** کے لیے کسی کو `--update` چلانا اور نتیجہ commit کرنا پڑتا ہے — اور جب تک
`bank-ratchet-shrinks` جاب شامل نہیں ہوئی، کوئی workflow اسے نہیں چلاتا تھا۔ ناپا گیا نتیجہ
(2026-07-25): 18 منجمد فائلیں پہلے ہی نئی فائل کی 800 لائنوں والی حد پر یا اس سے کم تھیں، بدترین
132× پر (`src/shared/validation/schemas.ts`، 19 لائنوں کے لیے 2,523 کی حد)؛
پیچیدگی کی بالائی حد تقریباً 37 rebaseline نوٹس کے دوران `1794 → 2169` تک پہنچ گئی، جس میں ٹھیک ایک
کمی (−1) ہوئی؛ اور "اگلے دور میں `--update` کے ذریعے سخت کریں" 31 بار لکھا گیا اور
ایک بار اس پر عمل ہوا۔ جو حد اسے جائز بنانے والے کوڈ سے زیادہ دیر باقی رہے، وہ خاموشی سے ہر مکمل شدہ
تقسیمِ نو کو اس شخص کے لیے نمو کی گنجائش میں بدل دیتی ہے جو اگلی بار فائل میں ترمیم کرے۔

`nightly-release-green.yml` → جاب **`bank-ratchet-shrinks`** اس چکر کو مکمل کرتی ہے:

|               |                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| چلتی ہے       | `schedule` (3×/دن) + `workflow_dispatch` — دانستہ طور پر **نہیں** `push`                                     |
| ناپتی ہے      | بلند ترین `release/vX.Y.Z`، وہی resolution + injection guard جو `release-green` میں ہے                       |
| لکھتی ہے      | `check:file-size --update` اور `check:complexity-ratchets --update` (دونوں ساخت کے لحاظ سے صرف کمی کرتے ہیں) |
| تصدیق کرتی ہے | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                     |
| فراہم کرتی ہے | ریلیز برانچ کے خلاف ہمیشہ تازہ ایک PR — force-update شدہ، کبھی غیر ضروری تکرار نہیں                          |

محفوظ کرنا فی push کے بجائے بیچز میں کیا جاتا ہے کیونکہ اس کے لیے کم تاخیر کی کوئی ضرورت نہیں
(8 گھنٹوں کے اندر محفوظ کی گئی کمی قابلِ قبول ہے)، جبکہ فی merge چلانے سے merge مہمات کے دوران
PR برانچ بار بار دوبارہ بنتی اور ہر بار مکمل ESLint واک کی لاگت آتی۔ تشخیص
push (`release-green`) پر ہی رہتی ہے؛ صرف محفوظ کرنے کا عمل بیچز میں ہوتا ہے۔

### حفاظتی تصدیق کار

یہ جاب بغیر نگرانی کے baselines میں لکھتی ہے، اس لیے `verify-ratchet-bank.mjs` ہی اسے
قابلِ قبول بناتا ہے۔ یہ `--update` کے بعد کے tree کا `HEAD` کے ساتھ diff لیتا ہے اور **کسی بھی commit
کے وجود میں آنے سے پہلے جاب ختم کر دیتا ہے** — کوئی PR نہیں کھولتا — جب تک ہر تبدیلی ان میں سے کوئی ایک نہ ہو:

- `frozen` / `testFrozen` کی عددی قدر **کم** کی گئی ہو یا **ہٹائی** گئی ہو
- `complexity-baseline.json` → `count` **کم** کیا گیا ہو
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **کم** کیا گیا ہو

کوئی بھی دوسری چیز ناکام ہوتی ہے: عدد بڑھانا، اندراج شامل کرنا، `cap`/`testCap` تبدیل کرنا، یا
`_rebaseline_*` نوٹ حذف کرنا/دوبارہ لکھنا (یہ نوٹس اس امر کا آڈٹ ٹریل ہیں کہ ہر
بالائی حد کیوں موجود ہے اور فائل کے اندراجات والے اسی `frozen` آبجیکٹ میں محفوظ ہوتے ہیں)۔
جو bot حد بڑھا سکے، وہ موجودہ صورتِ حال سے قطعی طور پر بدتر ہوگا۔ ریگریشن
گارڈ: `tests/unit/verify-ratchet-bank.test.ts`۔

یہ جاب کبھی بھی `release/*` پر push نہیں کرتی — PR کو ایک انسان merge کرتا ہے، لہٰذا غلط پیمائش
بغیر جائزے کے شامل نہیں ہو سکتی۔

## اجازت کی فہرست کی پالیسی

ہر وہ گیٹ جو پہلے سے موجود خلاف ورزیوں پر ناکام نہیں ہو سکتا ایک منجمد اجازت فہرست (مثال کے طور پر، `KNOWN_STALE_DOC_REFS`، `KNOWN_MISSING`، `KNOWN_RAW_SQL`) استعمال کرتا ہے۔ پالیسی یہ ہے:

**بنیادی وجہ کو درست کریں؛ اجازت کی فہرست کا استعمال صرف اس صورت میں کریں جب خلاف ورزی پہلے سے موجود ہو اور اسے اسی PR میں ٹھیک نہیں کیا جا سکتا۔**

اجازت کی فہرست میں اندراج شامل کرتے وقت:

1. جواز کے ساتھ ایک تبصرہ شامل کریں۔
2. ٹریکنگ کے مسئلے کا حوالہ دیں (مثلاً، `// #3498 — Phase 2 feature, not yet implemented`)۔
3. اسی PR میں اندراج کو ہٹا دیں جو خلاف ورزی — کو ٹھیک کرتا ہے ایک باسی اندراج جو اب کسی فعال خلاف ورزی کو دبا نہیں سکتا ہے بذات خود ایک خرابی ہے (6A.3 باسی نفاذ ایک بار لاگو ہونے کے بعد یتیم اجازت نامے کے اندراج پر گیٹ کو ناکام کردے گا)۔

کرو** نہیں** ٹیسٹوں کو تیزی سے پاس کرنے کے لیے اجازت نامے کے اندراجات شامل کریں۔ بڑھتی ہوئی اجازت کی فہرست کے ساتھ ایک سبز گیٹ معیار کا غلط احساس ہے۔

### جب آپ کے PR پر ایک گیٹ ناکام ہوجاتا ہے۔

1. **گیٹ آؤٹ پٹ کو احتیاط سے پڑھیں** — یہ آپ کو بالکل بتاتا ہے کہ کس فائل یا علامت نے اصول کی خلاف ورزی کی ہے۔
2. **خلاف ورزی کو درست کریں۔** — سب سے زیادہ گیٹس ڈیٹرمنسٹک فائل سسٹم چیک ہیں جو کوڈ کے درست ہوتے ہی پاس ہو جاتے ہیں۔
3. **اگر خلاف ورزی پہلے سے موجود ہے۔** (یعنی، آپ نے اسے متعارف نہیں کرایا لیکن گیٹ اب اس کا احاطہ کرتا ہے): جواز کے تبصرے اور ٹریکنگ کے مسئلے کے ساتھ اجازت دینے والی فہرست میں اندراج شامل کریں۔
4. **اگر گیٹ ایک شافٹ ہے۔** (کوریج، ESLint وارننگز، نقل، پیچیدگی): آپ کی تبدیلی نے میٹرک کو مزید خراب کر دیا۔ بنیادی مسئلے کو ٹھیک کریں، یا (شاذ و نادر ہی) `npm run quality:ratchet -- --update` چلائیں اگر تبدیلی جان بوجھ کر ہو اور میٹرک انحطاط قابل قبول — ہے لیکن PR تفصیل میں کیوں دستاویز کریں۔
5. **مشاورتی دروازے** (`continue-on-error: true`) معلوماتی — ہیں وہ انضمام کو بلاک نہیں کرتے بلکہ CI خلاصہ میں ظاہر ہوتے ہیں۔ انہیں بہرحال ٹھیک کریں۔

---

## نیا گیٹ شامل کرنا

1. `scripts/check/check-<name>.mjs` (یا `.ts`) بنائیں۔ پالیسی گیٹس 0/1 کے ساتھ خارج ہوتے ہیں۔
   Ratchet طرز کے گیٹس `collect-metrics.mjs` کے ذریعے `quality-metrics.json` میں ایک میٹرک خارج کرتے ہیں۔
2. `package.json` میں `"check:<name>": "node scripts/check/check-<name>.mjs"` شامل کریں۔
3. اسے `.github/workflows/ci.yml` میں مناسب جاب کے تحت مربوط کریں
   (پالیسی → `lint` یا `docs-sync-strict`؛ ratchet → `quality-gate`)۔
4. اگر اس کی الاؤ لسٹ ہے، تو `scripts/check/lib/allowlist.mjs` سے
   `reportStaleEntries()` لاگو کریں تاکہ فرسودہ اندراجات خودکار طور پر شناخت ہو سکیں۔
5. گیٹ کی شناختی منطق کا احاطہ کرنے والا ٹیسٹ `tests/unit/build/` میں لکھیں۔
6. اس دستاویز کو اپ ڈیٹ کریں (متعلقہ جاب ٹیبل میں ایک قطار شامل کریں)۔

---

## ایجنٹ ٹولنگ: LSP-in-the-loop (اختیاری)

CI گیٹس کے علاوہ، OmniRoute ایک **اختیاری** `agent-lsp` اسکیفولڈ فراہم کرتا ہے
(پروجیکٹ سطح کی `.mcp.json`، Fase 7 Task 15)۔ کوڈنگ ایجنٹس کے لیے TypeScript لینگویج سرور
دستیاب کرنے کی خاطر `.mcp.json` بنائیں، تاکہ وہ کوڈ لکھنے سے **پہلے** علامات /
تشخیصی معلومات حل کریں — یہ `typecheck:core` کا compile-before-claim معاون ہے
جو "خود ساختہ علامت" کی خرابیوں کو ماخذ ہی پر کم کرتا ہے۔ اسے دانستہ طور پر
خودکار طور پر لوڈ نہیں کیا جاتا (آپ MCP↔LSP برج منتخب اور تصدیق کرتے ہیں)؛ کوئی خراب اندراج صرف
کنکشن کی خرابی لاگ کرتا ہے اور کبھی بھی سیشنز کو متاثر نہیں کرتا۔

---

## ریشنلائزیشن بیک لاگ (ROI جائزہ — مرحلہ 9 موج 3)

اس انوینٹری کو 2026-06-17 کو `ci.yml` کے مقابلے میں دوبارہ ملایا گیا تھا (پچھلے ورژن میں
`audit:deps`، `check:tracked-artifacts`، `check:lockfile`، `check:licenses`،
`check:dead-code`، `check:cognitive-complexity`، `check:type-coverage`،
`check:codeql-ratchet`، `check:pr-evidence` شامل نہیں تھے)۔ دوبارہ ملائے گئے مجموعے کے
ROI جائزے میں درج ذیل ریشنلائزیشن امیدواروں کی نشاندہی ہوئی۔ **ضمام میکانی CI
تبدیلیاں ہیں؛ فلپس/ڈراپس آپریٹر کے لیے محفوظ پالیسی فیصلے ہیں۔** ذیل میں سے ابھی
کچھ بھی لاگو نہیں کیا گیا ہے۔

**اوپر درج نہ ہونے والی چیزیں بھی** (مشاورتی، کم سگنل): `docs-lint` جاب
(markdownlint + Vale، پوری جاب `continue-on-error`) اور اسٹینڈalone اسکینر ورک فلو
`semgrep.yml` / `codeql.yml` / `scorecard.yml`۔ `semgrepFindings: 0`، `quality-baseline.json`
میں موجود ہے، لیکن `ci.yml` میں بلاکنگ ریچیٹ سے منسلک نہیں — یہ میٹرک فی الحال یتیم ہے۔

### ضم / ڈیدپ (میکانی، کم خطرہ)

ہر امیدوار کو 2026-06-17 کو لائیو گیٹ حالت کے مقابلے میں جانچا گیا (اعتماد کریں مگر
تصدیق کریں)؛ کئی "واضح" ضمامات میں پوشیدہ قرض نکلا اور یہ **صاف ستھرے ڈراپ اِنز نہیں ہیں**۔

- **`check:docs-sync` دو بار چلتا ہے** — `lint` جاب میں اسٹینڈalone اور دوبارہ `check:docs-all` (`docs-sync-strict`) اور husky پری-کمیٹ ہک کے اندر۔ ✅ **مکمل** — اسٹینڈalone `lint` invocation ہٹا دی گئی۔
- **CVE اسکیننگ** — ❌ **صاف ستھرا انضمام نہیں۔** `audit:deps` ہائی اور کریٹیکل ایڈوائزریز کو بلاک کرتا ہے (نان-PR رنز پر اور ان پل ریکوئسٹس پر جو dependency manifest تبدیل کرتی ہیں) اور پانچوں lockfiles میں نامکمل آڈٹس کو بھی روکتا ہے۔ `check:vuln-ratchet` (osv) چیک اِن شدہ بیس لائن کے مقابلے میں _ریگریشن_ پر ناکام ہوتا ہے اور ضرورت کے وقت غائب پیمائشیں مسترد کرتا ہے۔ مقررہ npm شدت کی حد، آزاد پیکیج آڈٹ رسیدیں، اور OSV بیس لائن چیک برقرار رکھنے کے لیے دونوں رکھیں۔

### Dependency advisory exceptions

`config/quality/dependency-audit-exceptions.json` میں وہ ایڈوائزریز رکھی جاتی ہیں جنہیں `audit:deps` اور
`check:vuln-ratchet` اس وقت الگ رکھتے ہیں جب اصلاح شامل نہیں کی جا سکتی
(`scripts/lib/dependency-audit-exceptions.mjs`)۔
ایک اندراج ایک پیکیج کو ایک ورژن سے کم نامزد کرتا ہے، اس میں شامل GHSA ids، وہ dev parents جنہیں
اسے درکار کرنے کی اجازت ہے، ایک `expiresAt`، ایک tracking issue اور وجہ درج ہوتی ہے۔ ایک اندراج صرف اس وقت لاگو ہوتا ہے جب:

- اس lockfile میں اصلاحی ورژن سے کم پیکیج کی ہر نقل `dev: true` ہو اور صرف درج شدہ dev parents کے ذریعے درکار ہو (production path گیٹ کو ناکام بنا دیتا ہے)؛
- ایڈوائزری درج شدہ ہو اور کریٹیکل نہ ہو (نئی یا کریٹیکل ایڈوائزری اب بھی بلاک کرتی ہے)؛
- اس کی میعاد ختم نہ ہوئی ہو، اور `retireWhenLatest` میں تازہ ترین ریلیزز ابھی تک fixed major پر منحصر نہ ہوں۔

کسی اندراج کو شامل یا توسیع دینا مالک کا فیصلہ ہے۔ موجودہ اندراج: `tar`، 8.0.0 سے کم (#21921)۔

- **سائیکل کی شناخت** — ✅ **مکمل** (#15159 G-01/G-02)۔ یہاں پرانے متن میں `check:cycles` کو "green, curated" گیٹ کہا گیا تھا اور اسے بلاکنگ رکھنے کا جواز یہ دیا گیا تھا کہ `check:circular-deps` (dpdm) نے 91 سائیکل رپورٹ کیے۔ یہ سبز حالت **غلط سبز** تھی: `check:cycles` نے 5 ذیلی ڈائریکٹریز (450 فائلیں) اسکین کیں، صرف جامد `import|export … from` سے میل کھایا، اور ہر `@/` اور `@omniroute/open-sse/` specifier کو خارج کر دیا، اس لیے یہ ان dynamic-import + alias سائیکلوں کو دیکھ ہی نہیں سکتا تھا جو ریپو پر غالب تھیں۔ اصلاح کر دی گئی: اب گیٹ `src` + `open-sse` (5023 فائلیں) میں چلتا ہے، TypeScript AST سے specifiers جمع کرتا ہے (لہٰذا `import("…")` شمار ہوتا ہے اور type-position `typeof import("…")` نہیں)، اور tsconfig `paths` کو resolve کرتا ہے۔ اسے 0 نہیں بلکہ **14** سائیکل ملے۔ چونکہ 14 پہلے سے موجود سائیکلوں کو گیٹ PR میں ٹھیک نہیں کیا جا سکتا، اس لیے `check:cycles` اب ایک **ریچیٹ** ہے (`--ratchet`، `quality-baseline.json` میں `metrics.cycles.value = 14` کی حد، `direction: down`) — یہ کسی بھی _ریگریشن_ کو بلاک کرتا ہے اور تعداد صرف کم ہو سکتی ہے۔ CI `npm run check:cycles:ratchet` چلاتا ہے۔ برن ڈاؤن **A-01** کے ساتھ جاری رہے گا۔ `check:circular-deps` (dpdm) وسیع تر دوسری رائے کے طور پر مشاورتی رہے گا۔
- **پیچیدگی** — ✅ **مکمل** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ایک ESLint walk، ruleId کے لحاظ سے شمار کرتا ہے تاکہ cyclomatic+max-lines اور cognitive بیس لائنز آزاد رہیں؛ انفرادی `check:complexity` / `check:cognitive-complexity` مقامی `--update` کے لیے برقرار ہیں۔
- **`/api` اینٹی ہیلوسینیشن** — ✅ **مکمل** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` کی ایک FS انوینٹری، openapi-routes + docs-symbols اب بھی آزادانہ رپورٹ کرتے ہیں؛ انفرادی چیزیں مقامی رنز کے لیے برقرار ہیں۔
- **`check:node-runtime` گیارہ جابز میں چلتا ہے** — ⚠️ **کم ROI۔** ہر ایک الگ runner ہے اور چیک <1s ہے؛ فی جاب سستا guard کھونے کے مقابلے میں کل بچت تقریباً ~10s ہے۔ اس ردوبدل کا فائدہ نہیں۔
- **CI lint پر `typecheck:noimplicit:core`** — ✅ **lint جاب سے ہٹا دیا گیا** (یہ مشاورتی `continue-on-error` تھا)؛ بلاکنگ type surface `typecheck:core` + `check:type-coverage` ہے۔ مقامی اسکرپٹ برقرار ہے۔

### فلپ / فیصلہ (آپریٹر پالیسی)

- `check:openapi-security-tiers` (مشاورتی) — ❌ **صاف طور پر فلپ نہیں کیا جا سکتا۔** یہ 0 پر خارج ہوتا ہے لیکن خبردار کرتا ہے کہ `LOCAL_ONLY_API_PREFIXES` کے تحت کئی `traffic-inspector` routes میں `x-loopback-only: true` annotation موجود نہیں۔ اسے نافذ کرنے کے لیے پہلے `openapi.yaml` میں وہ annotations شامل کرنا ہوں گے۔
- `typecheck:noimplicit:core` (مشاورتی) — بڑی حد تک بلاکنگ `check:type-coverage` ریچیٹ میں شامل ہو چکا ہے۔ اسے ریچیٹ میں تبدیل کریں یا دوسری redundant `tsc` پاس ختم کریں۔
- `test:vitest:ui` (اب **بلاکنگ**) — پہلے سے موجود ناکامیاں `vitest.config.ts` میں `// #8618` tracking comments کے ساتھ واضح طور پر خارج ہیں؛ نئی ناکامیاں جاب کو ناکام بنا دیتی ہیں۔
- `check:secrets` (gitleaks، 3 دستاویزی false-positives پر بلاکنگ ریچیٹ منجمد) — 0 تک پہنچنے کے لیے تینوں کو allowlist کریں، یا اسے مشاورتی درجے پر لائیں۔ GitHub native secret-scanning + `check:public-creds` سے اوورلیپ ہے۔
- `check:pr-evidence` (بلاکنگ، PR-body prose میں greps) — false-positive کا خطرہ زیادہ ہے؛ اسے ہٹانے سے Hard Rule #18 کا نفاذ کمزور ہوتا ہے، لہٰذا یہ حقیقی پالیسی فیصلہ ہے۔
- `semgrep` (مشاورتی اسٹینڈalone) — OWASP خاندانوں کے لیے CodeQL سے اوورلیپ ہے؛ اس کی بیس لائن کو ریچیٹ سے منسلک کریں یا اسے ہٹا دیں۔

## متعلقہ دستاویزات

- سپلائی چین (پیداوار، SBOM، Trivy، اسکور کارڈ): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — کلیدی سیٹ برابری گیٹ

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`) ہر `src/i18n/messages/<locale>.json` کے لیف کلید کا `en.json` سے موازنہ کرتا ہے اور کسی بھی غیر حاضر یا اضافی پتے پر ناکام ہوجاتا ہے، قطع نظر اس سے کہ چابی کب شامل کی گئی ہو۔ `__MISSING__:` پلیس ہولڈرز کو حاضر شمار کیا جاتا ہے (ان کا مواد تناسب گیٹ کا کاروبار ہے)۔ یہ دو diff-based/percentage گیٹس کی مکمل تکمیل ہے: `check-ui-keys-coverage` فی لوکیل میں 80 % فلور نافذ کرتا ہے ( ~ 13,000 میں سے 43 غیر حاضر چابیاں اب بھی 99.7 % پڑھتی ہیں) اور `check-new-key-coverage` صرف ان کلیدوں کا فیصلہ کرتا ہے جو PR `en.json` میں شامل کرتا ہے۔ ایک لوکل بیچ اس دن کے `en.json` سے تیار ہوتا ہے جس دن اس کی شاخ کاٹی جاتی ہے اور دنوں تک ترجمہ ہوتا ہے جب کہ بیس چابیاں جوڑتا رہتا ہے۔ بیچ PR خود کوئی کلید شامل نہیں کی گئی، اس لیے دونوں بہن بھائی خاموش رہے جب بیچ 1 (#13044) نے نو لوکلز میں 43 کیز شارٹ کیں اور بیچ 2 (#13660) 10 کیز شارٹ آٹھ میں (2026-09-15)۔ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` کے ساتھ ایک سرخ کو درست کریں؛ ایک `extra` لیف کا مطلب ہے کہ ذریعہ نے اسے گرایا — `sync-ui-keys` اسے گرا دیتا ہے (`--prune-extra`، ڈیفالٹ)۔ `--warn` ناکام ہوئے بغیر رپورٹ کرتا ہے۔ `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) پر ایک ہی موازنہ چلاتا ہے۔ دونوں مراحل جاب `i18n-ui-coverage` میں رہتے ہیں۔ مکمل چیک صرف ریلیز موڈ ہے: ایک فیچر PR `SKIP reason=pr-mode` دیکھتا ہے اور فکس ریلیز ریفریش یا ٹرانسلیشن ویو میں چلتا ہے، کبھی بھی کسی فیچر PR میں نہیں۔ ایک PR جو مقامی کیٹلاگ کو تبدیل کرتا ہے ان میں سے ہر ایک کو انضمام کی بنیاد کے خلاف فیصلہ کیا گیا ہے (جواب `i18n-ui-coverage` کے تحت "دو موڈز" دیکھیں)۔

#### `check-new-key-coverage` — نیو کلید i18n گیٹ

`check-ui-value-drift` کا بہنوئی کہ ایک انگریزی قدر پکڑتی ہے جو کہ تھی۔** دوبارہ لکھا** جبکہ اس کے تراجم پیچھے رہ گئے تھے۔ یہ ایک انگریزی کلید پکڑتا ہے جو کہ تھی۔** شامل کیا** جبکہ کچھ مقامی لوگوں نے اسے کبھی حاصل نہیں کیا۔

`check-ui-keys-coverage` اس کلاس کو نہیں دیکھ سکتا: یہ فی لوکل فی صد فلور نافذ کرتا ہے، اور ~ 13,000 میں سے گیارہ غیر حاضر کیز 99.9% پر کوریج چھوڑتی ہیں۔ فی زبان ایک فیصد "اس خصوصیت کو بغیر ترجمہ کے بھیج دیا گیا" — کا اظہار نہیں کر سکتا ہے، ایک پوری خصوصیت بغیر کسی متن کے ایک نئے مقام پر اتر سکتی ہے اور کبھی بھی نمبر کو منتقل نہیں کر سکتی ہے۔

واقعہ جس میں یہ انکوڈ کرتا ہے: آرکیسٹریشن کینوس کے فیز 3 نے اس وقت موجود 42 مقامات پر اپنی گیارہ کلیدوں کا ترجمہ کیا۔ گھنٹوں بعد EU-Language بیچ (#13044) نے ریپو کو 51 لوکلز تک پہنچایا، اور نو نئے آنے والوں (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) نے انہیں کبھی موصول نہیں کیا۔ `deepMergeFallback` غیر حاضر کلید کے لیے انگریزی کی جگہ لیتا ہے، اس لیے ناکامی کا موڈ خالی UI — اصلی کی بجائے غیر ترجمہ شدہ UI تھا، اور تعمیر کے لحاظ سے خاموش تھا۔

اس کے بھائی کی طرح ہے۔** اختلاف سے آگاہ** , کام کرنے والے درخت کے خلاف ضم ہونے کی بنیاد پر انگریزی کا موازنہ کرنا، لہذا پہلے سے موجود خلا جمے رہتے ہیں اور گیٹ کو آن کرنے کے لیے کسی منتقلی کی ضرورت نہیں ہے۔

**`__MISSING__:<english>` مارکر اسے مطمئن نہیں کرتا (17-09-2026 سے)۔** یہ دستاویزی ڈیفرل — ہوا کرتا تھا رن ٹائم انگریزی — درست کرنے کے لیے واپس آتا ہے یہاں تک کہ 2026-09-16 کو آٹھ فیچر PRs نے 61 کلیدیں شامل کیں اور مارکر کو ترجمہ کرنے کے بجائے تمام 65 لوکیلز میں اسٹیمپ کیا: اس گیٹ نے ہر ایک کو قبول کیا، کسی چیز نے PRs کو مسدود نہیں کیا، اور بلاک کرنے میں ناکام ہو گیا پھر ہر tip گیٹ کے لیے ریئل-ٹرانس گیٹ کو بلاک کیا گیا۔ 3.2 % > 2.5 % + 0.5)۔ ایک مارکر کو اب غائب ترجمہ کے طور پر سمجھا جاتا ہے۔ ریلیز موڈ صرف 2026-11-13 سے: ایک فیچر PR دیکھتا ہے `SKIP reason=pr-mode`، اور ریلیز PR (`BASE_REF=origin/main`) پر گیٹ سائیکل میں شامل ہر کلید کا فیصلہ کرتا ہے۔ ریلیز ریفریش میں سرخ یا `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` کے ساتھ ترجمہ کی لہر کو درست کریں، یا `npm run i18n:translate-new-keys` کے متوازی تمام لوکیلز (`scripts/i18n/translate-new-keys.sh`، detached-safe، `OMNIROUTE_TRANSLATION_*` env کے بغیر شروع کرنے سے انکار)۔ ایک کلید جس کا انگریزی رہنا ضروری ہے (ایک پن لگا ہوا product/engine/flag نام) `scripts/i18n/untranslatable-keys.json` میں ہے، کبھی بھی مارکر کے پیچھے نہیں۔ `vi` مارکروں پر مکمل پابندی لگا دی ہے (`tests/unit/i18n-vi-completeness.test.ts`)

#### `check-vitest-exclusions` — پارکڈ ٹیسٹ گیٹ

`vitest.config.ts` کی `exclude` فہرست میں ایک فائل ایک ایسا امتحان ہے جو نہیں چلتا ہے، اور یہ اس کی کوریج کی طرح لگتا ہے جو بھی درخت کو پڑھتا ہے۔ `// #8618 — pre-existing failure; remove this exclusion when fixed` تبصرہ کے پیچھے 62 فائلیں جمع ہیں۔ شمارہ #8618 2026-08-11 کو بند کر دیا گیا تھا جبکہ اس نے جس فہرست کا سراغ لگایا تھا وہ 45 اندراجات سے بڑھ کر 62 ہو گیا، ہر ایک کو وراثت میں ایک مردہ مسئلے کی طرف اشارہ کرنے والا تبصرہ ملا۔ جب فہرست آخر کار فائل کے ذریعہ فائل کی پیمائش کی گئی (#13204)** 62 میں سے 51 موجودہ درخت کے خلاف بغیر کسی ماخذ میں تبدیلی کے پاس ہوئے۔** .

گیٹ کے لیے ہر اس اخراج کی ضرورت ہوتی ہے جو حقیقی فائل کو حل کرتا ہے (a) ٹریکنگ کے مسئلے کا نام دیتا ہے اور (b) اس کی پیمائش شدہ حیثیت کے ساتھ `config/quality/vitest-exclusions.json` میں ظاہر ہوتا ہے، اس لیے 60-انٹری سرنی میں ایک اور لائن کے بجائے ایک وقف فائل میں ایک کو شامل کرنا قابل جائزہ فرق ہے۔ یہ جان بوجھ کر خارج کیے گئے ٹیسٹ — دوبارہ نہیں چلاتا ہے جس کی لاگت ~ 10 منٹ ہے اور یہ متواتر ملازمت سے تعلق رکھتی ہے۔ انوینٹری ریکارڈ کرتا ہے جب ہر ایک کو آخری بار ناپا گیا تھا۔

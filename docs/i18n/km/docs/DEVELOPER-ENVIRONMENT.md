# Developer environment notes (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

ទំព័រនេះពន្យល់អំពីឥរិយាបថរបស់ `.env` មូលដ្ឋាននៃគម្រោង និងរបៀបគ្រប់គ្រងឯកសារបរិស្ថាន និងព័ត៌មានសម្ងាត់ នៅពេលអភិវឌ្ឍ OmniRoute។

## ការដំឡើងប្រាក់ចេញ

ដំណើរការពាក្យបញ្ជាទាំងនេះនៅក្នុងការដកប្រាក់ដោយប្រើមែកធាងភាពអាស្រ័យរបស់វា។

```bash
npm ci --ignore-scripts
npm run setup:dev
```

ស្គ្រីបរៀបចំរៀបចំទម្រង់ `root-dev` ផ្ទៀងផ្ទាត់ភាពអាស្រ័យដែលបានដំឡើង ធ្វើសមកាលកម្ម `.env` ពី `.env.example` និងដំឡើង Husky ។ ដំណើរការ `npm run env:sync` ម្តងទៀតបន្ទាប់ពីទាញការផ្លាស់ប្តូរទៅគំរូ។ តម្លៃដែលមានស្រាប់ត្រូវបានរក្សាទុក។

CI ដំឡើងជាមួយ `npm ci --ignore-scripts` ហើយប្រើ [គោលការណ៍ដែលបានពិនិត្យ](../config/quality/npm-install-scripts.json) សម្រាប់ការងារដែលត្រូវការ Bun ឬ OpenCode។ វាដំណើរការការត្រួតពិនិត្យពេលវេលាដំណើរការដើម និងធ្វើសមកាលកម្ម `.env` សម្រាប់ការដំឡើងថ្មី និងឃ្លាំងសម្ងាត់អាស្រ័យដែលបានស្ដារឡើងវិញ។ ដើម្បីមើលថាតើទំពក់មួយណាដែលជ្រើសរើសកម្រងព័ត៌មាន សូមដំណើរការ `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`។

ចំណុចសំខាន់ៗ៖

- `.gitignore` របស់ឃ្លាំងមិនអើពើឯកសារ `.env*` រួចហើយ (សូមមើលធាតុ `.gitignore` ) ។ កុំដកចេញ ឬកែប្រែច្បាប់នោះ លុះត្រាតែអ្នកមានបំណងប្រព្រឹត្តឯកសារឧទាហរណ៍ជាក់លាក់មួយ ហើយមានដំណើរការជាឯកសារសម្រាប់វា។
- ប្រសិនបើការសម្ងាត់ពិតប្រាកដត្រូវបានប្រព្រឹត្តដោយចៃដន្យចំពោះ repo នោះ rotate/revoke លិខិតសម្គាល់ភ្លាមៗ ហើយយកវាចេញពីប្រវត្តិឃ្លាំង (ឧទាហរណ៍ ការប្រើ `git filter-repo` ឬលំហូរការងារដោះស្រាយសមមូល)។ ទាក់ទងម្ចាស់ security/contact ប្រសិនបើអ្នកត្រូវការជំនួយ។
- សម្រាប់ CI និងផលិតកម្ម សូមប្រើ CI secrets ឬអ្នកគ្រប់គ្រងសម្ងាត់ (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, etc.) ជាជាងការសម្ងាត់ចំពោះឯកសារ។

## លំហូរការងារមូលដ្ឋានដែលបានណែនាំ

- រក្សា `.env` នៅក្នុង workspace មូលដ្ឋានរបស់អ្នកប៉ុណ្ណោះ។ ប្រើ `.env.example` (ដែលត្រូវបានតាមដានរួចហើយ) ដើម្បីចងក្រងជាឯកសារអំពីអថេរដែលត្រូវការ និងតម្លៃឧទាហរណ៍ដែលអាចទទួលយកបាន។
- នៅពេលដំណើរការតេស្តក្នុងមូលដ្ឋានដែលត្រូវការតម្លៃស្រដៀងព័ត៌មានសម្ងាត់ សូមប្រើ placeholder សិប្បនិម្មិត ឬ key បណ្តោះអាសន្នដែលបង្កើតនៅពេលដំណើរការ ជំនួសឱ្យ credential ពិតប្រាកដ។
- បន្ថែម comment ខ្លីមួយនៅក្នុងតេស្តដែលប្រើ placeholder ដើម្បីឱ្យអ្នកត្រួតពិនិត្យយល់ថា fixture នោះជាទិន្នន័យសិប្បនិម្មិត។

## កំណត់សម្គាល់អំពី scanner

- ទ្រព្យសកម្មដែលបាន compile ឬជាទម្រង់ binary មួយចំនួន (ឧទាហរណ៍ blob WASM ជា base64 ដែលបានបង្កប់) អាចមាន substring ASCII ដែលមើលទៅដូចជា credential និងអាចបង្កឱ្យ scanner ព័ត៌មានសម្ងាត់ផ្អែកលើអត្ថបទចេញការព្រមាន។ ប្រសិនបើទ្រព្យសកម្មទាំងនេះត្រឹមត្រូវ សូមសម្គាល់ពួកវានៅក្នុង allowlist របស់ scanner ឬមិនរាប់បញ្ចូល directory ទាំងនោះនៅក្នុង config របស់ scanner។

## ប្រសិនបើអ្នករកឃើញការលេចធ្លាយ

1. ប្តូរ/ដកហូត key ភ្លាមៗ។
2. លុបព័ត៌មានសម្ងាត់ចេញពីប្រវត្តិ ហើយ force-push branch ដែលបានសម្អាត ប្រសិនបើចាំបាច់។
3. ជូនដំណឹងដល់អ្នកថែទាំ និងអនុវត្តតាមបញ្ជីត្រួតពិនិត្យការឆ្លើយតបចំពោះឧប្បត្តិហេតុរបស់អង្គភាពអ្នក។

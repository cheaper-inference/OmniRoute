# Remote Mode (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

ដំណើរការ `omniroute` CLI នៅលើកុំព្យូទ័រយួរដៃរបស់អ្នកខណៈពេលដែល OmniRoute ខ្លួនវាដំណើរការនៅកន្លែងផ្សេងទៀត ( VPS, ម៉ាស៊ីនមេផ្ទះ, ម៉ាស៊ីនមួយផ្សេងទៀតនៅលើ Tailnet របស់អ្នក) ។ អ្នកចូលម្តងជាមួយ `omniroute connect` ហើយចាប់ពីពេលនោះមកនៅលើពាក្យបញ្ជា CLI កំណត់គោលដៅដែលម៉ាស៊ីនមេពីចម្ងាយ — ពាក្យបញ្ជាដូចគ្នា លទ្ធផលដូចគ្នា គ្រាន់តែប្រតិបត្តិប្រឆាំងនឹងឧបករណ៍បញ្ជាពីចម្ងាយ។ ពីរបីនាក់អាចធ្វើសកម្មភាពតែលើម៉ាស៊ីនដែលពួកគេដំណើរការប៉ុណ្ណោះ៖ មើល [ពាក្យបញ្ជាដែលស្ថិតនៅលើម៉ាស៊ីនរបស់អ្នក](#commands-that-stay-on-your-machine) ។

មិនមានឧបករណ៍ទីពីរដើម្បីដំឡើងទេ៖ របៀបពីចម្ងាយគឺជាការកំណត់ `omniroute` CLI ធម្មតាបូក** ចូលប្រើនិមិត្តសញ្ញា** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## របៀបដែលវាដំណើរការ

```
កុំព្យូទ័រយួរដៃរបស់អ្នក                    OmniRoute ពីចម្ងាយ (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (ពាក្យសម្ងាត់ → ថូខឹន)     │
│  បរិបទ៖ vps        │ ───────────────►  │ បង្កើតថូខឹនចូលប្រើមានវិសាលភាពកំណត់ │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ គ្រប់ route គ្រប់គ្រង ត្រូវបានពិនិត្យ │
│ សរសេរការកំណត់រចនាសម្ព័ន្ធ │ ◄───────────────  │ តាមវិសាលភាពរបស់ថូខឹន          │
│ នៅក្នុងម៉ាស៊ីនមូលដ្ឋាន │                   └───────────────────────────────┘
└────────────────────┘
```

- **បរិបទ** នីមួយៗរក្សាទុកម៉ាស៊ីនមេមួយ (`~/.omniroute/config.json`, `chmod 600`)។
  `omniroute contexts use <name>` ប្តូរម៉ាស៊ីនមេដែលកំពុងសកម្ម។ `default` គឺជាម៉ាស៊ីនមូលដ្ឋាន។
- **ថូខឹនចូលប្រើ** (`oma_live_…`) ផ្តល់សិទ្ធិដល់ពាក្យបញ្ជាគ្រប់គ្រង។ ពួកវា
  ខុសពីកូនសោ API សម្រាប់ inference (`sk-…` ដែលប្រើសម្រាប់ `/v1/chat/completions`)។
- មានតែ hash SHA-256 របស់ថូខឹនប៉ុណ្ណោះដែលត្រូវបានរក្សាទុកនៅខាងម៉ាស៊ីនមេ។ អត្ថបទធម្មតាត្រូវបានបង្ហាញ
  **តែម្តងគត់** នៅពេលបង្កើត។

---

## ការភ្ជាប់

### ជាមួយនឹងពាក្យសម្ងាត់គ្រប់គ្រង (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

លំហូរពាក្យសម្ងាត់មានន័យថា** អ្នកគ្រប់គ្រង** និមិត្តសញ្ញាតាមលំនាំដើម (អ្នកកាន់ពាក្យសម្ងាត់ ដូច្នេះអ្នកមានការគ្រប់គ្រងពេញលេញរួចហើយ)។ Downscope ជាមួយ `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

ជម្រើស៖ `--port <p>` (នៅពេលដែលម៉ាស៊ីនមិនមាន), `--name <ctx>` (ឈ្មោះបរិបទ), `--scope read|write|admin`។ URL ពេញលេញត្រូវបានផ្តល់កិត្តិយសដូចជា: `omniroute connect https://omni.example.com`។

នៅពេលដែលម៉ាស៊ីនមេបានបើកការផ្ទៀងផ្ទាត់កត្តាពីរនៃផ្ទាំងគ្រប់គ្រង (ការកំណត់ → Security) ពាក្យសម្ងាត់តែម្នាក់ឯងត្រូវបានបដិសេធ៖ CLI បន្ទាប់មកសួររកលេខកូដពីកម្មវិធីផ្ទៀងផ្ទាត់ (ឬលេខកូដសង្គ្រោះ) ។ ហុចវានៅខាងមុខជាមួយ `--totp <code>` សម្រាប់ការប្រើប្រាស់មិនអន្តរកម្ម។

លំហូរពាក្យសម្ងាត់ធ្វើតាមគោលការណ៍ចូលរបស់ផ្ទាំងគ្រប់គ្រង។ នៅពេលដែល OIDC គឺជាផ្លូវចូលតែមួយគត់ ឬការចូលប្រើតែលេខសម្ងាត់ត្រូវបានបើក `omniroute connect` ត្រូវបានបដិសេធជាមួយ `403` ដូចគ្នាទៅនឹងការចូលពាក្យសម្ងាត់របស់ផ្ទាំងគ្រប់គ្រង។ នៅក្នុងរបៀប passkey- only វានៅតែដំណើរការពីម៉ាស៊ីនខ្លួនឯង។ ប្រើនិមិត្តសញ្ញាដែលបានបង្កើតជាមុនជំនួសវិញ (ផ្នែកបន្ទាប់)។

### ជាមួយនឹងសញ្ញាសម្ងាត់ដែលបានបង្កើតជាមុន

បង្កើតសញ្ញាសម្ងាត់ដែលមានវិសាលភាពនៅក្នុងផ្ទាំងគ្រប់គ្រង (ឬជាមួយ `omniroute tokens create`) ហើយបិទភ្ជាប់វា — មិនត្រូវការពាក្យសម្ងាត់៖

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ផ្តល់សុពលភាពវាតាមរយៈ `GET /api/cli/whoami` ហើយរក្សាទុកវាជាបរិបទសកម្ម។

---

## វិសាលភាព

បីកម្រិត, ឋានានុក្រម (`admin ⊃ write ⊃ read`):

| វិសាលភាព | អាចធ្វើបាន                                                                 |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | អាន**+** configure/apply — `setup-codex`, `config set`, បន្សំ               |
| `admin` | សរសេរ**+** គ្រប់គ្រង — `tokens` CRUD បន្ថែមអ្នកផ្តល់សេវា គោលនយោបាយ oauth         |

ម៉ាស៊ីនមេសន្និដ្ឋានអំពីវិសាលភាពផ្លូវនីមួយៗដែលទាមទារពីវិធីសាស្ត្រ HTTP (`GET` → អាន ការផ្លាស់ប្តូរ → សរសេរ) បូកនឹងបញ្ជីអនុញ្ញាតអ្នកគ្រប់គ្រងសម្រាប់ផ្ទៃរសើប (`/api/cli/tokens`, `/api/providers` និង `/api/provider-nodes` mutations `/api/oauth`, `/api/services`, … )។ សូមមើល [ការផ្ទៀងផ្ទាត់ការគ្រប់គ្រង](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_) ។ សញ្ញាសម្ងាត់ដែលមានវិសាលភាពមិនគ្រប់គ្រាន់ទទួលបាន `403` ជាមួយនឹងសារច្បាស់លាស់។

> ផ្លូវដែលដំណើរការពង (`/api/services/*`, `/api/mcp/*`, … ) ស្នាក់នៅ** loopback តែប៉ុណ្ណោះ** — សញ្ញាសម្ងាត់ពីចម្ងាយមិនអាចទៅដល់ពួកវាបានទេ ដោយមិនគិតពីវិសាលភាព។

---

## ពាក្យបញ្ជាដែលមាននៅលើម៉ាស៊ីនរបស់អ្នក។

ពាក្យបញ្ជាទាំងនេះដំណើរការលើមូលដ្ឋានទិន្នន័យ ឯកសារ ឬដំណើរការរបស់ម៉ាស៊ីនដែលពួកគេដំណើរការ៖

| បញ្ជា                                                                                                                                                               | សម្រាប់ម៉ាស៊ីនមេពីចម្ងាយ សូមប្រើ                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` ឈានដល់វាសម្រាប់ថ្នាំងដែលត្រូវគ្នា) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                   |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                  |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                       |
| `status`                                                                                                                                                           | `health`                                                          |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ពាក្យបញ្ជាដូចគ្នានៅលើម៉ាស៊ីននោះ។                                         |

នៅពេលអ្នកដាក់ឈ្មោះម៉ាស៊ីនមេពីចម្ងាយជាមួយ `--context` ឬ `--base-url` ពួកគេឈប់ ផ្លាស់ប្តូរអ្វីទាំងអស់ ហើយបោះពុម្ពពាក្យបញ្ជាដើម្បីប្រើជំនួសវិញ។ នៅពេលដែលវាមកពីបរិបទសកម្ម ឬពីបរិស្ថាន `keys add`, `keys list`, `keys remove` និង `providers rotate` ឈប់ផងដែរ; អ្នកផ្សេងទៀតធ្វើសកម្មភាពលើម៉ាស៊ីនរបស់អ្នក ហើយនិយាយដូច្នេះ។

`keys add`, `keys list`, `keys remove`, `providers rotate` និង `combo` commands បើកទៅកាន់ database របស់ម៉ាស៊ីនអ្នក លុះត្រាតែគោលដៅគឺជា server របស់ម៉ាស៊ីនរបស់អ្នក ហើយ server នោះបិទ។ ពាក្យបញ្ជា `keys` ទាំងបីក៏ធ្វើវានៅពេលដែលម៉ាស៊ីនមេនោះមិនមានផ្លូវដែលពួកគេត្រូវការ។ ម៉ាស៊ីនមេផ្ទាល់ខ្លួនរបស់ម៉ាស៊ីនរបស់អ្នកមានន័យថាអាសយដ្ឋានរង្វិលជុំនៅលើ `PORT` ( `20128` លំនាំដើម) `DASHBOARD_PORT` ឬ `API_PORT`។ ច្រករង្វិលជុំផ្សេងទៀតអាចជាផ្លូវរូងក្រោមដីទៅកាន់ម៉ាស៊ីនមេពីចម្ងាយ ដូច្នេះវារាប់ជាមួយ។ ផ្លូវរូងក្រោមដីមួយនៅលើច្រកផ្ទាល់ខ្លួនរបស់ម៉ាស៊ីនរបស់អ្នកមិនអាចប្រាប់ដាច់ពីគ្នាបានទេ៖ បិទវាមុនពេលអ្នកដំណើរការពាក្យបញ្ជាទាំងនេះ។

ប្រសិនបើអ្នកផ្លាស់ប្តូរ `PORT` បន្ទាប់ពីរក្សាទុកបរិបទ បរិបទ `default` រក្សាច្រកចាស់ ហើយរាប់ជាម៉ាស៊ីនមេពីចម្ងាយផងដែរ។ រក្សាទុកបរិបទជាមួយច្រកថ្មី ហើយប្តូរទៅវា៖

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## ការតភ្ជាប់ Antigravity លើការដំឡើងពីចម្ងាយ

Antigravity ប្រើអេក្រង់យល់ព្រម firstparty/nativeapp របស់ Google។ Google បញ្ចេញ
កូដអនុញ្ញាតតែនៅពេលដែល **loopback redirect**
(`http://127.0.0.1:<port>/callback`) **អាចចូលដំណើរការបានពីកម្មវិធីរុករកដែល
អនុម័តការចូលគណនី**។ លើការដំឡើង VPS ពីចម្ងាយ loopback នោះស្ថិតនៅលើ
ម៉ាស៊ីនមេ មិនមែនលើម៉ាស៊ីនរបស់អ្នកទេ ដូច្នេះអេក្រង់យល់ព្រម **ជាប់គាំងជារៀងរហូត និងមិន
បញ្ចេញកូដឡើយ** — ជម្រើសបម្រុងធម្មតា "បិទភ្ជាប់ callback URL" គ្មានអ្វីសម្រាប់
បិទភ្ជាប់ទេ។ (នេះជាកំហិតពីខាង Google៖ ការជាប់គាំងដូចគ្នានេះកើតឡើងនៅក្នុង proxy
ណាមួយដែលប្រើ bundled Antigravity desktop client មិនមែនតែ OmniRoute ប៉ុណ្ណោះទេ។)

ផ្ទាំងគ្រប់គ្រងរកឃើញបញ្ហានេះមុនពេលអ្នកជាប់គាំង៖ ការបើក **Providers → Antigravity →
Connect** ពីអាសយដ្ឋានដែលមិនមែនជា localhost នឹងជំនួសសេចក្តីជូនដំណឹងទូទៅ "ចម្លង callback URL"
ដោយដំណោះស្រាយពីរខាងក្រោម ដែលដំណោះស្រាយនីមួយៗបានបំពេញ host និង port របស់អ្នករួចជាស្រេច។
(អាសយដ្ឋាន LAN ក៏ត្រូវបានរាប់បញ្ចូលដែរ — `192.168.x.x` មិនមែនជា localhost ទេ សម្រាប់ callback
នេះ។)

មានវិធីដែលគាំទ្រចំនួនពីរ ដើម្បីតភ្ជាប់ Antigravity ទៅកាន់ OmniRoute ពីចម្ងាយ។

### ជម្រើស A — កម្មវិធីជំនួយចូលគណនីក្នុងម៉ាស៊ីនមូលដ្ឋាន (បានណែនាំ)

ដំណើរការ OAuth លើ **កុំព្យូទ័ររបស់អ្នកផ្ទាល់** ដែលអាចចូលដំណើរការ `127.0.0.1` បាន។ កម្មវិធីជំនួយ
ទាក់ទងជាមួយ Google ដោយផ្ទាល់ ដូច្នេះការយល់ព្រមអាចបញ្ចប់នៅទីដែលកំណែរបស់ផ្ទាំងគ្រប់គ្រង
មិនអាចធ្វើបាន។

**ប្រសិនបើអ្នកបានតភ្ជាប់រួចហើយ** (`omniroute connect <host>`) អ្នកមិនចាំបាច់
ចម្លងអ្វីទេ — កម្មវិធីជំនួយបញ្ជូនព័ត៌មានសម្គាល់ទៅកាន់ការដំឡើងនោះឱ្យអ្នក៖

```bash
# លើម៉ាស៊ីន LOCAL របស់អ្នក (ត្រូវការ Node.js + កម្មវិធីរុករក)៖
omniroute connect 192.168.0.15        # ម្តង — បង្កើត context token ដែលមានវិសាលភាពជា admin
npx omniroute login antigravity
#   ↳ បើកការយល់ព្រមរបស់ Google ចាប់យក callback លើ loopback port មូលដ្ឋាន
#     ប្តូរវា និង POST ព័ត៌មានសម្គាល់ទៅកាន់ context ដែលកំពុងសកម្ម៖
#
#   Antigravity បានតភ្ជាប់នៅលើ http://192.168.0.15:20128 (ការតភ្ជាប់ abc123)។
#   មិនចាំបាច់បិទភ្ជាប់អ្វីទេ — អ្នកអាចបិទ terminal នេះបាន។
```

ការបញ្ជូនកើតឡើងដោយស្វ័យប្រវត្តិ នៅពេលណាដែល context សកម្មចង្អុលទៅម៉ាស៊ីនផ្សេង។
បង្ខំវាតាមទិសណាមួយដោយប្រើ `--push` / `--no-push` ឬកំណត់គោលដៅទៅ context ជាក់លាក់
ដោយប្រើ `--context <name>`។

**ប្រសិនបើម៉ាស៊ីនរបស់អ្នកមិនអាចចូលដំណើរការ VPS បាន** (ត្រូវបានរារាំងដោយ firewall គ្មាន SSH
ឬតុការងារដែលផ្តាច់ពីបណ្តាញ) កម្មវិធីជំនួយនៅតែដំណើរការ — វា _ត្រូវការ_ តែ Google ប៉ុណ្ណោះ។
ប្រើ `--no-push` ឬគ្រាន់តែអនុញ្ញាតឱ្យការបញ្ជូនបរាជ័យ៖ វានឹងត្រឡប់ទៅបោះពុម្ព blob
ជំនួសឱ្យការបោះបង់ការអនុញ្ញាតដែលអ្នកបានបញ្ចប់រួចហើយ។

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

បន្ទាប់មក នៅក្នុងផ្ទាំងគ្រប់គ្រង **ពីចម្ងាយ**៖ **Providers → Antigravity → Connect** ហើយបិទភ្ជាប់
blob `omniroute-cred-v1.…` ទៅក្នុងវាល **Step 2** (វាទទួលយកទាំង callback URL
ឬ credential blob)។ OmniRoute ឌិកូដវា ដំណើរការ Cloud Code
onboarding នៅខាងម៉ាស៊ីនមេ និងរក្សាទុកការតភ្ជាប់។

> blob មាន refresh token — ចាត់ទុកវាដូចជាពាក្យសម្ងាត់។ តាមផ្លូវបញ្ជូន វា
> ត្រូវបានផ្ញើម្តងតាមការតភ្ជាប់ដែលបានផ្ទៀងផ្ទាត់របស់ context អ្នក ហើយតាមផ្លូវបិទភ្ជាប់ វាត្រូវបានផ្ញើតាម
> ការតភ្ជាប់ផ្ទាំងគ្រប់គ្រងរបស់អ្នក។ មិនថាតាមវិធីណាក៏ដោយ វាត្រូវបានរក្សាទុកដោយអ៊ិនគ្រីបនៅពេលសម្រាក ហើយ
> ការបញ្ជូនដែលជោគជ័យមិនបោះពុម្ពវាទៅកាន់ terminal របស់អ្នកឡើយ។

Flags៖ `--no-browser` (បោះពុម្ព URL ជំនួសឱ្យការបើកដោយស្វ័យប្រវត្តិ), `--port <n>`
(កំណត់ loopback port), `--timeout <ms>`, `--push` / `--no-push` (សរសេរជាន់លើ
ការបញ្ជូនដោយស្វ័យប្រវត្តិ), `--context <name>` (កំណត់គោលដៅទៅ context ជាក់លាក់)។

### ជម្រើស B — SSH local-forward tunnel

ប្រសិនបើអ្នកមានសិទ្ធិចូលប្រើ SSH ទៅកាន់ VPS សូមបញ្ជូនបន្ត port របស់ផ្ទាំងគ្រប់គ្រង ដើម្បីឱ្យ
loopback callback ត្រូវបានបញ្ជូនត្រឡប់ទៅម៉ាស៊ីនមេតាម tunnel៖

```bash
# លើម៉ាស៊ីន LOCAL របស់អ្នក៖
ssh -L 20128:127.0.0.1:20128 user@your-vps
# បន្ទាប់មកបើក http://localhost:20128 ក្នុងកម្មវិធីរុករក LOCAL របស់អ្នក ហើយតភ្ជាប់ Antigravity
# តាមធម្មតា — ឥឡូវនេះ 127.0.0.1:20128/callback redirect អាចទៅដល់ VPS តាមរយៈ SSH។
```

ដោយសារអ្នកចូលទៅកាន់ផ្ទាំងគ្រប់គ្រងជា `localhost:20128` ការយល់ព្រមរបស់ Google
នឹងបញ្ចប់ ហើយ callback ត្រូវបានបញ្ជូនទៅម៉ាស៊ីនមេតាម tunnel ដដែល —
មិនត្រូវការ blob ទេ។ ទុក tunnel ឱ្យបើករហូតដល់ការតភ្ជាប់បង្ហាញថាសកម្ម។

ខុសពី providers ដែលមាន fixed-loopback ខាងក្រោម **ការបញ្ជូនបន្តតែមួយគឺគ្រប់គ្រាន់**
នៅទីនេះ៖ callback របស់ Antigravity ប្រើ port របស់ផ្ទាំងគ្រប់គ្រងផ្ទាល់ ដូច្នេះមិនមាន
port ទីពីរដែលជាក់លាក់សម្រាប់ provider ដើម្បីធ្វើ tunnel ទេ។

> ជម្រើស headless ពេញលេញ (គ្មានកម្មវិធីជំនួយ គ្មាន tunnel) គឺកំណត់រចនាសម្ព័ន្ធព័ត៌មានសម្គាល់
> Google OAuth web **ផ្ទាល់ខ្លួន** របស់អ្នក + base URL សាធារណៈ។ សូមមើល environment variables
> OAuth របស់ provider។ ជម្រើសពីរខាងលើមិនត្រូវការការដំឡើង Google បន្ថែមទេ។

---

## ការភ្ជាប់ Codex / Grok នៅលើការដំឡើងពីចម្ងាយ (អ្នកផ្តល់សេវារង្វិលជុំថេរ)

Codex, xAI (`xai-oauth`) និង Grok CLI (`grok-cli`) ចុះឈ្មោះ a** ថេរ** loopback `redirect_uri` ជាមួយនឹងកម្មវិធី OAuth របស់ពួកគេ។ OmniRoute មិនអាចផ្លាស់ប្តូរវា — អ្នកផ្តល់សេវាតែងតែផ្ញើកម្មវិធីរុករកទៅអាសយដ្ឋានរឹងដូចគ្នា៖

| អ្នកផ្តល់សេវា  | ការហៅត្រឡប់មកវិញថេរ អ្នកផ្តល់សេវាបញ្ជូនបន្តទៅ  |
| ----------- | ------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback` |
| `xai-oauth` | `http://127.0.0.1:56121/callback`     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`     |

`localhost` មានន័យថា** ម៉ាស៊ីនដំណើរការកម្មវិធីរុករក** ខណៈពេលដែលម៉ាស៊ីនមេ PKCE callback របស់ OmniRoute ស្តាប់នៅលើ** របស់ម៉ាស៊ីនមេ** រង្វិលជុំ។ បើកផ្ទាំងគ្រប់គ្រងនៅអាសយដ្ឋាន LAN ដូចជា `http://192.168.0.15:20128` ហើយទាំងពីរមិនដែលជួបគ្នាទេ៖ លេខកូដអនុញ្ញាតត្រូវបានបញ្ជូនទៅ `localhost:1455` កុំព្យូទ័រយួរដៃផ្ទាល់ខ្លួនរបស់អ្នក ដែលគ្មានអ្វីកំពុងស្តាប់ ហើយអ្នកផ្តល់សេវាបរាជ័យក្នុងការចូលដោយមិនមានកំហុស។

ផ្ទាំងគ្រប់គ្រងរកឃើញវាមុនពេលបើកការលេចឡើង និងបង្ហាញពាក្យបញ្ជាផ្លូវរូងក្រោមដីជំនួសឱ្យការអនុញ្ញាតឱ្យការចូលមិនដំណើរការដោយស្ងៀមស្ងាត់ (#8046) ។

### ជួសជុល — ទៅមុខ** ទាំងពីរ** ច្រក

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

ការបញ្ជូនបន្តពីរត្រូវបានទាមទារ ហើយការបញ្ជូនបន្តតែមួយនៅតែបរាជ័យ៖

- **`20128`** (ច្រក dashboard) ធ្វើឱ្យប្រភពដើមពិត-localhost ដែលជាអ្វីដែលធ្វើឱ្យ OmniRoute ចាប់ផ្តើមម៉ាស៊ីនមេ PKCE callback នៅ — ប្រភពដើម LAN មិនដែលទៅដល់សាខានោះ។
- **`1455`** (ច្រកហៅត្រឡប់មកវិញថេររបស់អ្នកផ្តល់សេវា) គឺជាកន្លែងដែលកម្មវិធីរុករកត្រូវបានផ្ញើត្រឡប់ទៅ; វាត្រូវតែឆ្លងកាត់ផ្លូវរូងក្រោមដីទៅកាន់ loopback របស់ម៉ាស៊ីនមេ។

ប្តូរ `1455` សម្រាប់ `56121`/`56122` នៅពេលភ្ជាប់ xAI ឬ Grok CLI និង `20128` សម្រាប់ច្រកផ្ទាំងគ្រប់គ្រងពិតប្រាកដរបស់អ្នក។ បើកផ្លូវរូងក្រោមដីរហូតទាល់តែការតភ្ជាប់បង្ហាញថាសកម្ម។

> **គ្មានការចូលប្រើ SSH ?** Codex និង Grok CLI ក៏ទទួលយកថូខឹនដែលបានបិទភ្ជាប់ — ផងដែរ។** បិទភ្ជាប់ API Key** /** នាំចូល auth.json** ផ្ទាំងនៅលើប្រអប់ភ្ជាប់។ ផ្លូវនោះមិនមានការហៅត្រឡប់ជារង្វិលជុំទេ ដូច្នេះវាដំណើរការពីប្រភពណាមួយ។ Codex បន្ថែមពីលើការទទួលយកសញ្ញាសម្ងាត់ចូលប្រើទទេ ឬ blob សម័យ `~/.codex/auth.json` ។ សញ្ញាសម្ងាត់នៃការចូលប្រើផ្ទាល់ខ្លួន Codex ស្រអាប់ (`at-...`) ចូលទៅក្នុង** សញ្ញាសម្ងាត់ចូលប្រើ** ផ្ទាំង។ គណនីត្រូវបានពិនិត្យ មុនពេលសញ្ញាសម្ងាត់ត្រូវបានរក្សាទុក។ ថូខឹនមានអាយុកាលកំណត់ ហើយគួរត្រូវបានបង្វិល សូម្បីតែនៅពេលដែលអ្នកចេញប័ណ្ណផ្តល់ការមិនផុតកំណត់ក៏ដោយ។ ការលុបការតភ្ជាប់មូលដ្ឋានមិនដកហូតសញ្ញាសម្ងាត់ខាងលើទេ។ ដកហូតវានៅ <https://chatgpt.com/admin/access-tokens>។ នេះជាភាពត្រូវគ្នាជាមួយលិខិតសម្គាល់ផ្លូវការសម្រាប់ការដាក់ឱ្យប្រើប្រាស់ឯកជនដែលគួរឱ្យទុកចិត្ត មិនមែនជាការគាំទ្រទេ។ ទំព័រសញ្ញាសម្ងាត់ចូលប្រើប្រាស់ជាក់លាក់បច្ចុប្បន្នពិពណ៌នាអំពីកន្លែងធ្វើការសម្រាប់អាជីវកម្ម និងសហគ្រាស។ ឯកសារផ្ទៀងផ្ទាត់ Codex ទូទៅនៅតែពិពណ៌នាអំពីសហគ្រាស។

---

## ការគ្រប់គ្រង token

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ បង្ហាញ secret តែ ១ ដង — ចម្លងឥឡូវនេះ
omniroute tokens list                 # masked: id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # ដកចេញភ្លាមៗ
omniroute tokens scopes               # ពន្យល់ scope ទាំងបី
```

ពាក្យបញ្ជា `tokens` ត្រូវការ credential **admin**។ អ្នកក៏អាចគ្រប់គ្រង token នៅក្នុង dashboard នៅ **Settings → Access Tokens** (បង្កើត, ដកចេញ, ចម្លងតែមួយដង)។

Token មិនអាចបង្កើតដោយមានសិទ្ធិខ្ពស់ជាងអ្នកបង្កើតវាទេ។ Token `admin` អាចបង្កើតបានតែដោយ operator — session dashboard, CLI មូលដ្ឋានលើ server ខ្លួនឯង ឬ `omniroute connect` ជាមួយ password។ Credential ម៉ាស៊ីន (access token `admin` ឬ API key ដែលមាន scope `manage`/`admin`) អាចបង្កើត token `write` និង `read` តែប៉ុណ្ណោះ; ការស្នើ `--scope admin` ពួកវាទទួល `403`។ ការបិទការចូលមិនបើកការបង្កើត token ទេ៖ access token នៃ scope ណាមួយគឺជា credential ដែល route ដែលត្រូវផ្ទៀងផ្ទាត់ជានិច្ចទទួលយក ដូច្នេះការហៅដោយអនាមិកទទួល `401` នៅ scope ណាក៏ដោយ។

---

## កំណត់រចនាសម្ព័ន្ធ CLI សរសេរកូដពីកាតាឡុកពីចម្ងាយ

`omniroute configure` អាន** ម៉ាស៊ីនមេសកម្ម** កាតាឡុកគំរូផ្ទាល់ និងសរសេរការកំណត់នៅលើ** របស់អ្នក។** ម៉ាស៊ីន។

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

អ្នកជ្រើសរើសរក្សាទុកតែគំរូ IDs (មិនដែល URLs ឬលិខិតសម្គាល់) នៅក្នុងឯកសារ `model-preferences.json` មូលដ្ឋាន ដែលកំណត់ដោយបរិបទ និងគោលដៅ CLI ។ ចំណូលចិត្តត្រូវបានបង្ហាញមុនពេលជ្រើសរើសថ្មីៗ។ ប្រើ `--unfavorite` ដើម្បីយកគំរូដែលបានជ្រើសរើសចេញពីបញ្ជី context/target នោះ។

កម្រងព័ត៌មានដែលបានសរសេរយោងលើគន្លឹះសន្និដ្ឋានដោយ env var (`OMNIROUTE_API_KEY`) — អាថ៌កំបាំងមិនដែលត្រូវបានសរសេរទៅថាសទេ។ សម្រាប់ការដំឡើង Codex មូលដ្ឋានតែមួយដង (ប្លុក `[model_providers.omniroute]` ) សូមមើល [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md) ។

### បើកដំណើរការ CLI ប្រឆាំងនឹងឧបករណ៍បញ្ជាពីចម្ងាយ (គ្មានការសរសេរការកំណត់)

`omniroute run <target>` ក៏ផ្តល់កិត្តិយសដល់បរិបទសកម្មផងដែរ៖ URL មូលដ្ឋានដាច់ស្រយាល និងព័ត៌មានសម្ងាត់បរិបទត្រូវបានបញ្ចូលទៅក្នុងដំណើរការបង្កើតតែប៉ុណ្ណោះ។

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

គោលដៅ៖ `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (ប្រភពតែមួយ៖ `bin/cli/cli-manifest.mjs`). Qwen និង Gemini ដំណើរការជាមួយផ្ទះដាច់ស្រយាលបណ្តោះអាសន្នដែលត្រូវបានដកចេញនៅពេលចេញ ដូច្នេះការបើកដំណើរការមិនដែលប៉ះ — ឬលេចធ្លាយចូលទៅក្នុង — ការកំណត់រចនាសម្ព័ន្ធឧបករណ៍ផ្ទាល់ខ្លួនរបស់អ្នកទេ។

### ពាក្យបញ្ជាដំឡើង Per-CLI

CLI ដែលបានគាំទ្រនីមួយៗមានពាក្យបញ្ជាដំឡើងដែលដឹងពីចម្ងាយ (ទាំងអស់គោរពបរិបទសកម្ម ឬ `--remote <url> --api-key <key>`)។ ឧបករណ៍ត្រូវការគ្រាប់ចុច API ពីព្រោះនិមិត្តសញ្ញាចូលប្រើមិនមែនសម្រាប់ម៉ូដែលទេ។ ពាក្យបញ្ជាដែលរក្សាទុកកូនសោនៅក្នុងការកំណត់របស់ឧបករណ៍យកដំបូងបង្អស់ដែលមាន៖ `--api-key`, API key ដែលបានរក្សាទុកក្នុងបរិបទ `OMNIROUTE_API_KEY`។

| CLI         | បញ្ជា                       | អ្វីដែលវាសរសេរ                                                                                                                                                   |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | ទម្រង់`~/.codex/<name>.config.toml` (ក្នុងមួយម៉ូដែល)                                                                                                                  |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (ក្នុងមួយម៉ូដែល)                                                                                                          |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — អ្នកផ្តល់សេវាដែលឆបគ្នា `omniroute` openai ជាមួយគ្រប់ម៉ូដែលកាតាឡុក (ដំណើរការ `opencode -m omniroute/<model>`)                         |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (របៀប CLI ) + បោះពុម្ពការកំណត់ផ្នែកបន្ថែមកូដ VS ដើម្បីបិទភ្ជាប់ (OpenAI-compatible, Base URL** ដោយគ្មាន** `/v1`)                 |
| លេខកូដគីឡូ     | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS កូដ `kilocode.*` ការកំណត់ — OpenAI-ឆបគ្នា, មូលដ្ឋាន URL** ជាមួយ** `/v1`                                                    |
| បន្ត         | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** ជាមួយ** `/v1`, គន្លឹះតាមរយៈ `${{ secrets.OMNIROUTE_API_KEY }}`         |
| Cursor      | `omniroute setup-cursor`   | បោះពុម្ពជំហានក្នុងកម្មវិធី (ការកំណត់ → Models → Override OpenAI Base URL** ជាមួយ** `/v1` + key + model) ។ Cursor config គឺជាផ្ទាំងជជែក SQLite — ស្រអាប់តែប៉ុណ្ណោះ                 |
| កូដរ៉ូ         | `omniroute setup-roo`      | សរសេរ Roo import JSON (`~/.omniroute/roo-settings.json`) + កំណត់ `roo-cline.autoImportSettingsPath` + បោះពុម្ពជំហាន UI (OpenAI-compatible, Base URL** ជាមួយ** `/v1`) |
| Crush       | `omniroute setup-crush`    | អ្នកផ្តល់សេវា`~/.config/crush/crush.json` — `openai-compat`, `base_url`** ជាមួយ** `/v1`, គន្លឹះតាមរយៈ `$OMNIROUTE_API_KEY`                                           |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** ជាមួយ** `/v1`, គ្រាប់ចុចអានដោយ Zed ពី `$OMNIROUTE_API_KEY` (មិនដែលសរសេរ)  |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** ដោយគ្មាន** `/v1` + `GOOSE_MODEL`) រូបមន្ត + env                                          |
| អ្នកជំនួយ      | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** ដោយគ្មាន** `/v1` + `model: openai/<id>`) រូបមន្ត + env (`aider --message --yes`)                                         |
| កូដ Qwen     | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` ធាតុ + `OMNIROUTE_API_KEY` ក្នុង `~/.qwen/.env`                                                                |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ក៏មានភាពសម្បូរបែបផងដែរ។** កម្មវិធីជំនួយ** ការរួមបញ្ចូល៖ `omniroute setup opencode` (ឥឡូវដឹងពីចម្ងាយតាមរយៈ `--remote`) ដំឡើង `@omniroute/opencode-plugin`។ `setup-opencode` គឺជាជម្រើសដែលឆបគ្នាជាមួយ openai ដែលមានទម្ងន់ស្រាល។ គ្រាប់ចុច API ត្រូវបានយោងតាមរយៈ `{env:OMNIROUTE_API_KEY}` — មិនដែលសរសេរទៅថាសទេ។
>
> នៅលើ OpenCode v2 សូមប្រើ `@omniroute/opencode-plugin-v2` ជំនួសវិញ៖ កាតាឡុកដូចគ្នា កិច្ចសន្យាកម្មវិធីផ្ទុកផ្សេងគ្នា។ វាអានកូនសោពីឃ្លាំងសម្ងាត់ផ្ទាល់ខ្លួនរបស់ OpenCode នៅពេលដែលការរួមបញ្ចូលត្រូវបានភ្ជាប់ ដូច្នេះច្រកចេញចូលពីចម្ងាយមិនត្រូវការសោនៅក្នុង `opencode.json` ទាល់តែសោះ។

---

## គ្រប់គ្រងបរិបទ (ប្តូររវាងម៉ាស៊ីនមេ)

ក** បរិបទ** គឺជាម៉ាស៊ីនមេដែលបានរក្សាទុក (baseUrl + credential + scope) ។ `omniroute connect` បង្កើតមួយ និងធ្វើឱ្យវាសកម្ម; ចាប់ពីពេលនោះមក ពាក្យបញ្ជាកំណត់គោលដៅវា។ គ្រប់គ្រង និងប្តូររវាងពួកវាជាមួយ `omniroute contexts`៖

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**ប្តូរម៉ាស៊ីនមេ** ពាក្យបញ្ជា — ធ្វើតាមបរិបទសកម្ម លើកលែងតែ [អ្វីដែលស្ថិតនៅលើម៉ាស៊ីនរបស់អ្នក](#commands-that-stay-on-your-machine) ៖

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**ជ្រើសរើសម៉ាស៊ីនមេនៃពាក្យបញ្ជាមួយ។** ដោយមិនប្តូរ។ `--context` ដាក់ឈ្មោះម៉ាស៊ីនមេដែលបានរក្សាទុក `--base-url` យកអាសយដ្ឋានណាមួយ ហើយ `--api-key` គឺជាគន្លឹះដើម្បីផ្ញើ។ ពួកគេធ្វើការមុន និងក្រោយពាក្យបញ្ជា៖

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- លំដាប់គឺ៖ `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, បរិបទសកម្ម។ `launch`, `launch-codex`, `fcc-claude` និងពាក្យបញ្ជា `setup-*` មិនអាន `OMNIROUTE_BASE_URL` ទេ។ នៅក្នុងពាក្យបញ្ជាដែលមាន `--port`, `--base-url` និង `--context` ឈ្នះលើវា។
- លិខិតសម្គាល់នៃបរិបទមួយទៅតែម៉ាស៊ីនមេនៃបរិបទនោះ។
- តម្លៃទទេ និងបរិបទដែលមិនត្រូវបានរក្សាទុកគឺជាកំហុស ហើយគ្មានសំណើត្រូវបានផ្ញើទេ។
- ពាក្យបញ្ជាដែលផ្ញើការផ្លាស់ប្តូរទៅម៉ាស៊ីនមេផ្សេង ឬសុំឱ្យអ្នកបញ្ជាក់មួយ បោះពុម្ពអាសយដ្ឋានដំបូងនៅលើ stderr: `Server: https://staging.example.com:20128`។ `--quiet` លាក់វា។
- ពាក្យបញ្ជាមួយចំនួនប្រើឈ្មោះមួយក្នុងចំណោមឈ្មោះទាំងនេះសម្រាប់អ្វីផ្សេងទៀត។ បន្ទាប់ពី `nodes add`, `--base-url` គឺជាអាសយដ្ឋានរបស់ថ្នាំង; បន្ទាប់ពី `cost`, `--api-key` បង្ហាញតែសោដែលមានឈ្មោះ ឬលេខសម្គាល់នោះ។ មុនពេលពាក្យបញ្ជា ទាំងពីរនៅតែជ្រើសរើសម៉ាស៊ីនមេ និងសោ។

**បន្ថែមបរិបទដោយដៃ** (ជំនួសឱ្យ `connect`) ពិនិត្យ ឬប្តូរឈ្មោះ៖

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**លុបបរិបទ** — ជំរុញឱ្យមានការបញ្ជាក់; ឆ្លងកាត់ `--yes` ដើម្បីរំលងវា (ទាមទារសម្រាប់ស្គ្រីប / សែលដែលមិនមានអន្តរកម្ម បើមិនដូច្នេះទេនឹងធ្លាក់ចុះដោយសុវត្ថិភាព)៖

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) មិនអាចដកចេញបានទេ។ ការដកបរិបទសកម្មចេញត្រឡប់ទៅ `default` វិញ។ គន្លឹះ៖ ការដកបរិបទចេញគ្រាន់តែទម្លាក់** ក្នុងស្រុក** — ដែលបានរក្សាទុកព័ត៌មានសម្ងាត់ដកហូតសញ្ញាសម្ងាត់នៅលើម៉ាស៊ីនមេដោយប្រើ `omniroute tokens revoke <id>` ដើម្បីសម្លាប់ការចូលប្រើប្រាស់។

**នាំចេញ / នាំចូល** បរិបទ (ឧ. ដើម្បីផ្លាស់ទីពួកវារវាងម៉ាស៊ីន)។ ការនាំចេញលុបចោលព័ត៌មានសម្ងាត់តាមលំនាំដើម រួមទាំងព័ត៌មានសម្ងាត់ដែលរក្សាទុកដោយឯកសារថយក្រោយ។ ប្រើ `--include-secrets` យ៉ាងច្បាស់លាស់នៅពេលដែលត្រូវការការបម្រុងទុកដែលមានព័ត៌មានបញ្ជាក់អត្តសញ្ញាណចល័ត៖

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` ដោះស្រាយសេចក្តីយោង keychain មុនពេលនាំចេញ ហើយបរាជ័យប្រសិនបើមិនអាចអានឯកសារយោងណាមួយបាន។ `--no-secrets` តែងតែមានអាទិភាព។ ឯកសារនាំចេញត្រូវបានសរសេរជាអាតូមដោយប្រើរបៀប `0600`។ ចាត់ទុកការនាំចេញដែលមានអាថ៌កំបាំងច្បាស់លាស់ជាសម្ភារៈសម្ងាត់។ នៅលើប្រព័ន្ធគ្មានក្បាលដោយគ្មានកូនសោ OS ដែលអាចប្រើបាន CLI ត្រឡប់ទៅ `config.json` ជាមួយនឹងរបៀប `0600` ហើយបោះពុម្ពការព្រមានតែម្តង។ ការនាំចេញលំនាំដើមនៅតែត្រូវបានកែប្រែឡើងវិញនៅក្នុងរបៀបនេះ។

---

## ការត្រួតពិនិត្យពីដើមដល់ចប់យ៉ាងរហ័ស

វដ្ដជីវិតដែលអាចចម្លង-បិទភ្ជាប់បាន ដើម្បីផ្ទៀងផ្ទាត់ការដំឡើងពីចម្ងាយតាំងពីដំបូង — ភ្ជាប់ បង្កើត
token ដែលមានវិសាលភាព បញ្ជូនពាក្យបញ្ជា ប្ដូរត្រឡប់ និងរុះរើ។ ជំនួស
`192.168.0.15` ដោយ host/IP របស់ម៉ាស៊ីនមេរបស់អ្នក (Tailscale, LAN ឬ URL សាធារណៈ
`https://…`)។

```bash
# 1. ភ្ជាប់ (ពាក្យសម្ងាត់ → admin token ដែលបានរក្សាទុកជាបរិបទ ហើយក្លាយជាបរិបទសកម្ម)
omniroute connect 192.168.0.15                 # ឬ៖ --key oma_live_xxxx  (មិនប្រើពាក្យសម្ងាត់)
omniroute contexts current                     # បង្ហាញម៉ាស៊ីនមេពីចម្ងាយ + វិសាលភាព

# 2. ប្រើវា — ឥឡូវនេះ ពាក្យបញ្ជាគ្រប់គ្រងដំណើរការជាមួយម៉ាស៊ីនមេពីចម្ងាយ
omniroute tokens create --name laptop --scope read   # បង្កើត token ដែលមានវិសាលភាពកាន់តែចង្អៀត
omniroute tokens list                                 # បញ្ជីដែលបានបិទបាំង ពីម៉ាស៊ីនមេពីចម្ងាយ

# 3. ប្ដូរទៅមក
omniroute contexts use default                 # → មូលដ្ឋាន
omniroute contexts use 192-168-0-15            # → ពីចម្ងាយម្ដងទៀត (ឈ្មោះពី `contexts list`)

# 4. រុះរើ។ ចំណាំ៖ `contexts remove` លុបតែព័ត៌មានសម្គាល់អត្តសញ្ញាណក្នុងម៉ាស៊ីនមូលដ្ឋានប៉ុណ្ណោះ —
#    វាមិនដកហូត token នៅលើម៉ាស៊ីនមេទេ។ ដកហូតនៅផ្នែកម៉ាស៊ីនមេជាមុន ប្រសិនបើអ្នក
#    ចង់បញ្ឈប់សិទ្ធិចូលប្រើប្រាស់ជាក់ស្ដែង។
omniroute tokens revoke <id|prefix>            # បញ្ឈប់សិទ្ធិចូលប្រើប្រាស់នៅលើម៉ាស៊ីនមេ
omniroute contexts remove 192-168-0-15 --yes   # លុបបរិបទមូលដ្ឋាន (ទោះបីជាសកម្មក៏ដោយ → ត្រឡប់ទៅ default) ដោយគ្មានការសួរបញ្ជាក់
```

> `--yes` ធ្វើឱ្យ `contexts remove` មិនមានអន្តរកម្ម (តម្រូវក្នុងស្គ្រីប/CI; បើគ្មាន
> វា shell ដែលមិនអន្តរកម្មនឹងបដិសេធដោយសុវត្ថិភាព ជំនួសឱ្យការជាប់គាំង)។ ការលុប
> បរិបទ **សកម្ម** នឹងត្រឡប់ទៅ `default` ដោយស្វ័យប្រវត្តិ។

---

## កំណត់សម្គាល់អំពីសុវត្ថិភាព

- ថូខឹនជាអត្ថបទធម្មតាត្រូវបានបង្ហាញតែម្តងប៉ុណ្ណោះ ហើយមានតែហាស SHA-256 ប៉ុណ្ណោះដែលត្រូវបានរក្សាទុកជាអចិន្ត្រៃយ៍ (ដូចគ្នានឹង API keys)។
- `omniroute connect` ប្រើឡើងវិញនូវការចាក់សោទប់ស្កាត់ការសាកល្បងចូលប្រើដោយប្រើកម្លាំងបង្ខំ + ការកត់ត្រាសវនកម្ម។
- គួរប្រើ HTTPS ឬ Tailnet សម្រាប់ការបញ្ជូនទិន្នន័យ។ ម៉ាស៊ីនមេដែលមិនមាន protocol កំណត់ នឹងប្រើ `http://`
  តាមលំនាំដើម ដើម្បីផ្តល់ភាពងាយស្រួលសម្រាប់ LAN/Tailscale — សូមបញ្ជូន URL `https://…` ពេញលេញ ដើម្បីប្រើ TLS។
- ឯកសារបរិបទមូលដ្ឋានដែលបានណែនាំគឺ `~/.omniroute/config.json` (`chmod 600`)
  ដែលមានតែ `credentialRef` មួយប៉ុណ្ណោះ។ ថូខឹនផ្ទាល់ត្រូវបានរក្សាទុកក្នុងឃ្លាំងសោរបស់ប្រព័ន្ធប្រតិបត្តិការ
  (`keytar`) ហើយមិនត្រូវបានបោះពុម្ពក្នុងកំណត់ហេតុឡើយ។ ការដំឡើងបែបគ្មានចំណុចប្រទាក់ដែលមិនមាន
  ឃ្លាំងសោដើមដែលដំណើរការ នឹងប្រើឯកសារ `0600` ដូចគ្នាជាជម្រើសបម្រុងដែលបានកំណត់យ៉ាងច្បាស់ និង
  បញ្ចេញការព្រមានម្តង។ ប្រើ `omniroute contexts migrate --yes` បន្ទាប់ពីដំឡើង
  ផ្នែកខាងក្រោយនៃឃ្លាំងសោ។

---

## ចំណុចបញ្ចប់ API (ឯកសារយោង)

| Method | Route                 | Auth                     | Scope                     |
| ------ | --------------------- | ------------------------ | ------------------------- |
| POST   | `/api/cli/connect`    | ពាក្យសម្ងាត់; 2FA ប្រសិនបើបើក | — (សាធារណៈ តម្រូវពាក្យសម្ងាត់) |
| GET    | `/api/cli/whoami`     | ថូខឹនចូលប្រើ                 | read                      |
| GET    | `/api/cli/tokens`     | ថូខឹនចូលប្រើ                 | admin                     |
| POST   | `/api/cli/tokens`     | ថូខឹនចូលប្រើ                 | admin                     |
| DELETE | `/api/cli/tokens/:id` | ថូខឹនចូលប្រើ                 | admin                     |

សូមមើល [openapi.yaml](../openapi.yaml) សម្រាប់ស្គីម៉ាពេញលេញ។

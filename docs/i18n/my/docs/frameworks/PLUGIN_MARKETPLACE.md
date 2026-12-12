# Plugin Marketplace (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **အမှန်တရား၏ အရင်းအမြစ်:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`,
> `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`),
> `src/app/api/plugins/` နှင့်
> `src/app/(dashboard)/dashboard/plugins/`

OmniRoute တွင် WordPress ပုံစံ plugin စနစ်တစ်ခု ပါဝင်သည်။ Plugin များသည် ကိုယ်ပိုင်အပြည့်အစုံ
directory များဖြစ်ပြီး — တစ်ခုစီတွင် `plugin.json` manifest နှင့် entry file တစ်ခု ပါရှိကာ —
request pipeline (`onRequest` / `onResponse` / `onError`) နှင့် lifecycle event များ
(`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`) သို့ ချိတ်ဆက်လုပ်ဆောင်သည်။

**Plugin Marketplace** သည် ထိုစနစ်အပေါ်တွင် တည်ဆောက်ထားသော ရှာဖွေတွေ့ရှိမှုအလွှာ ဖြစ်သည်။ ၎င်းသည်
ထည့်သွင်းနိုင်သော plugin များအတွက် ရှာဖွေကြည့်ရှုနိုင်သည့် catalog တစ်ခုကို ဖော်ပြပေးသည်။ မူလသတ်မှတ်ချက်အရ
catalog သည် built-in seed registry အသေးစားတစ်ခု ဖြစ်ပြီး၊ operator က ၎င်းကို custom remote registry URL သို့
ညွှန်ပြနိုင်သည်။ ထိုအခြေအနေတွင် fetch လုပ်ဆောင်မှုကို DNS ဖြင့် ဖြေရှင်းသော SSRF ကာကွယ်ရေးစနစ်က
တင်းကျပ်စွာ ကာကွယ်ပေးသည် ([Security](#security) ကို ကြည့်ပါ)။

Plugin route အားလုံးသည် **loopback-only** (Tier 1 — `LOCAL_ONLY`) ဖြစ်သည်။ Plugin များသည်
child process များအတွင်း code ကို load လုပ်ပြီး execute လုပ်သောကြောင့် auth ရှိသည်ဖြစ်စေ မရှိသည်ဖြစ်စေ
non-loopback origin မှ route များကို ဝင်ရောက်၍ မရနိုင်ပါ။ [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md)
ကို ကြည့်ပါ။

## Together ဘယ်လို လိုက်ဖက်လဲ။

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **Registry အလွှာ** — `src/lib/plugins/marketplace.ts`: စာရင်းများ / ကက်တလောက်ကိုရှာဖွေသည်၊ မည်သည့်ပျက်ကွက်မှုတွင်မျိုးစေ့မှတ်ပုံတင်ခြင်းသို့ပြန်ကျသွားသည်
- **Lifecycle အလွှာ** — `src/lib/plugins/manager.ts` (`pluginManager` singleton ) : ထည့်သွင်း၊ အဆင့်မြှင့်တင်၊ အသက်သွင်း၊ ပိတ်လိုက်၊ ဖြုတ်လိုက်၊ စကင်န်ဖတ်၊ စတင်လုပ်ဆောင်ပါ။
- **Manifest အလွှာ** — `src/lib/plugins/manifest.ts`: Zod schema + သည် `plugin.json` အတွက် ပုံသေများ။
- **စကင်နာ** — `src/lib/plugins/scanner.ts`: plugin လမ်းညွှန်အောက်ရှိ disk ပေါ်ရှိ ပလပ်အင်များကို ရှာဖွေတွေ့ရှိသည်။
- **Loader** — `src/lib/plugins/loader.ts`: သီးခြား Node.js ကလေးလုပ်ငန်းစဉ်တွင် ပလပ်အင်တစ်ခုစီကို ထုတ်ပေးပြီး ပွဲစားများက IPC ဖြင့် ဖုန်းခေါ်ဆိုမှုများကို ချိတ်သည်။ ကလေးသည် sandbox မဟုတ်ပါ။ (အောက်ပါ "Plugin execution isolation" ကိုကြည့်ပါ)။

## Marketplace Catalog

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) သည်
`MarketplaceEntry` object များ၏ စာရင်းတစ်ခုကို ပြန်ပေးသည်-

| Field         | Type     | မှတ်ချက်များ                                    |
| ------------- | -------- | ----------------------------------------------- |
| `name`        | string   | kebab-case plugin အမည်                          |
| `version`     | string   | semver                                          |
| `description` | string   | အကျဉ်းချုပ်                                     |
| `author`      | string   | ရေးသားသူ / အဖွဲ့အစည်း                           |
| `license`     | string   | SPDX ပုံစံ license id                           |
| `downloadUrl` | string   | Source download URL (ဗလာဖြစ်နိုင်သည်)           |
| `repository`  | string?  | ထည့်သွင်းရန်မလိုသော repository URL              |
| `tags`        | string[] | ရှာဖွေခြင်း/စစ်ထုတ်ခြင်းဆိုင်ရာ tag များ        |
| `downloads`   | number   | Download အရေအတွက်                               |
| `rating`      | number   | 0–5                                             |
| `verified`    | boolean  | entry ကို အတည်ပြုပြီးဟု မှတ်သားထားခြင်း ရှိမရှိ |
| `lastUpdated` | string   | ISO ပုံစံနှင့် ဆင်တူသော ရက်စွဲ string           |

စိတ်ကြိုက် registry URL ကို configure မလုပ်ထားပါက catalog သည် အသင့်ပါရှိသော
`SEED_REGISTRY` (လက်ရှိတွင် `request-logger`, `rate-limiter`, `cost-tracker` နှင့်
`theme-manager`) ဖြစ်သည်။ Seed registry ကို အမြဲတမ်း အသုံးပြုနိုင်သည် — configure လုပ်ထားသော remote
registry သို့ ဆက်သွယ်၍မရခြင်း၊ `200` မဟုတ်သော status ကို ပြန်ပေးခြင်း သို့မဟုတ် အသိအမှတ်မပြုနိုင်သော
body ကို ပြန်ပေးခြင်း ဖြစ်ပါက `listMarketplacePlugins()` သည် သတိပေးချက်တစ်ခုကို log လုပ်ပြီး seed list ကို အစားထိုးအသုံးပြုသည်။

> မှတ်ချက်- marketplace **catalog** (ကြည့်ရှုခြင်း/ရှာဖွေခြင်း) ကို အစမှအဆုံး ချိတ်ဆက်အကောင်အထည်ဖော်ထားသော်လည်း
> catalog မှ တစ်ချက်နှိပ်၍ marketplace **ထည့်သွင်းခြင်း** ကို အကောင်အထည်မဖော်ရသေးပါ — marketplace entry တစ်ခုရှိ
> dashboard ၏ "ထည့်သွင်းရန်" button သည် လက်ရှိတွင်
> "မကြာမီ ရရှိမည်" ဟူသော အသိပေးချက်ကို ပြသသည်။ ယနေ့အချိန်တွင် ထည့်သွင်းခြင်းကို local-path install
> flow (`POST /api/plugins`) နှင့် disk ပေါ်ရှိ plugin များကို ရှာဖွေဖော်ထုတ်ခြင်း (`POST /api/plugins/scan`) မှတစ်ဆင့် ပြုလုပ်ရသည်။

## REST API

Endpoint အားလုံးသည် management auth (`requireManagementAuth`) လိုအပ်ပြီး **loopback-only** ဖြစ်သည် — `/api/plugins` နှင့် `/api/plugins/` ကို
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) တွင် စာရင်းသွင်းထားသည်။

| Endpoint                           | Method | Description                                                                            |
| ---------------------------------- | ------ | -------------------------------------------------------------------------------------- |
| `/api/plugins`                     | GET    | ထည့်သွင်းထားသော plugin များကို စာရင်းပြုစုရန် (`?status=` filter ကို ရွေးချယ်နိုင်သည်) |
| `/api/plugins`                     | POST   | plugin sources directory မှ plugin တစ်ခု ထည့်သွင်းရန်                                  |
| `/api/plugins/scan`                | POST   | plugin directory ကို scan ပြုလုပ်ပြီး plugin အသစ်များကို register လုပ်ရန်              |
| `/api/plugins/marketplace`         | GET    | marketplace catalog entries များကို စာရင်းပြုစုရန်                                     |
| `/api/plugins/marketplace/install` | POST   | marketplace plugin ကို အမည် (+ version) ဖြင့် ထည့်သွင်းရန်                             |
| `/api/plugins/[name]`              | GET    | ထည့်သွင်းထားသော plugin ၏ အသေးစိတ်အချက်အလက်များကို ရယူရန်                               |
| `/api/plugins/[name]`              | DELETE | plugin ကို uninstall လုပ်ရန်                                                           |
| `/api/plugins/[name]/activate`     | POST   | Activate လုပ်ရန် (load + register hooks)                                               |
| `/api/plugins/[name]/deactivate`   | POST   | Deactivate လုပ်ရန် (`onDeactivate` ကို fire ပြီး hooks များကို unregister လုပ်ခြင်း)   |
| `/api/plugins/[name]/config`       | GET    | plugin config + config schema ကို ရယူရန်                                               |
| `/api/plugins/[name]/config`       | PUT    | plugin config ကို update လုပ်ရန် (schema နှင့် တိုက်ဆိုင်စစ်ဆေးပြီး)                   |

`GET /api/plugins` ၏ `status` filter သည်
`installed` / `active` / `inactive` / `error` တို့အနက် တစ်ခုကို လက်ခံသည်။ မမှန်ကန်သော value ဖြစ်ပါက `400` ကို ပြန်ပေးသည်။

### ထည့်သွင်းထားသော plugin များကို စာရင်းပြုစုခြင်း

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### Local path မှ ထည့်သွင်းခြင်း

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` သည် **absolute** path ဖြစ်ရမည်ဖြစ်ပြီး **plugin
sources directory** အတွင်းရှိ directory တစ်ခုသို့ ညွှန်ပြရမည် — plugin root ၏ဘေးတွင်ရှိသော `plugin-sources` ဖြစ်သဖြင့် default အနေဖြင့်
`~/.omniroute/plugin-sources/` သို့မဟုတ် ထို variable ကို သတ်မှတ်ထားသည့်အခါ
`<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` ဖြစ်သည်
(`src/lib/plugins/installSource.ts` ရှိ `getPluginSourcesDir()`)။ Plugin ကို ထိုနေရာသို့ ဦးစွာ copy သို့မဟုတ် clone လုပ်ပါ။ `path` တွင် `..` သို့မဟုတ် null byte ပါဝင်ပါက၊ ထို directory အပြင်ဘက်တွင် ရှိပါက၊ symlink မှတစ်ဆင့် ထို directory အပြင်ဘက်သို့ resolve ဖြစ်ပါက၊ target သည် ထို directory အပြင်ဘက်တွင်ရှိသော symlink ပါဝင်ပါက သို့မဟုတ် directory မရှိပါက install ကို `400` ဖြင့် ငြင်းပယ်သည်။ Source directory တွင် မှန်ကန်သော `plugin.json` ပါဝင်ရမည် (သို့မဟုတ် ထိုဖိုင်၏ parent ဖြစ်ရမည်)။ အောင်မြင်ပါက response သည် `201` ဖြစ်ပြီး ထည့်သွင်းထားသော plugin row ပါဝင်သည်။

အခြား plugin routes များနှင့် မတူဘဲ ဤ route သည် login ကို disabled (`requireLogin=false`) လုပ်ထားသည့်အချိန်တွင်ပင် management credential (dashboard session သို့မဟုတ် manage-scoped API key) လိုအပ်သည် — code ထည့်သွင်းခြင်းသည် anonymous action မဟုတ်ပါ။ `POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`) အတွက်လည်း အလားတူပင် ဖြစ်သည်။

### Marketplace ကို ကြည့်ရှုခြင်း

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### Signed install (opt-in)

`PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` feature flag ၏နောက်ကွယ်တွင် (default အနေဖြင့် off ဖြစ်သည်)၊
`POST /api/plugins/marketplace/install` သည် **official signed index** မှသာ install လုပ်သည်။ Flag ကို off ထားပါက အောက်ပါအချက်များ မသက်ရောက်ဘဲ custom registry URL အပါအဝင် မူလ contract သည် မပြောင်းလဲပါ။

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

ဤ mode တွင် `version` သည် မဖြစ်မနေ လိုအပ်သည်။ အဆင့်များအားလုံးသည် `src/lib/plugins/` အတွင်းတွင် ဖြစ်သည်။

1. Index နှင့် ၎င်း၏ detached signature ကို ရယူသည် (`marketplace.ts` မှတစ်ဆင့်
   `safeOutboundFetch` ကို `public-only` guard၊ timeouts နှင့် size caps များဖြင့် အသုံးပြုသည်)။
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) သည် လက်ခံရရှိသည့် **exact bytes** ပေါ်ရှိ Ed25519
   signature ကို လက်ရှိယုံကြည်ထားသော key တစ်ခုခုဖြင့် စစ်ဆေးပြီးမှသာ closed Zod schema ဖြင့် parse လုပ်သည် — HTTPS download URL၊ package တစ်ခုစီအတွက် မဖြစ်မနေ SHA-256၊ ထပ်တူမရှိသော name+version နှင့် လက်ရှိအချိန် ပါဝင်ရမည့် `issuedAt` /
   `expiresAt` window တို့ လိုအပ်သည်။
3. အတည်ပြုပြီးသော index တွင် exact `name` + `version` ကို ရှာဖွေသည်။
4. Package ကို download လုပ်ပြီး `verifyMarketplaceArchive()` သည် ၎င်း၏ SHA-256 ကို signed index တွင် ဖော်ပြထားသော digest နှင့် နှိုင်းယှဉ်သည်။
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) သည် တူညီသော bytes များကို private staging directory ထဲသို့ ဖြည်ချသည်။ ပုံမှန် files နှင့် directories များကိုသာ ရေးသားပြီး links၊ absolute သို့မဟုတ် `..` paths၊ backslashes၊ NUL bytes၊ duplicate paths၊ entries 2000 ထက်ပိုခြင်းနှင့် ဖြည်ချပြီးနောက် 50 MiB ထက်ပိုခြင်းတို့ကို ငြင်းပယ်သည်။ Archive တွင် root တွင် သို့မဟုတ် directory တစ်ဆင့်အောက်တွင် `plugin.json` တစ်ခုတည်းသာ အတိအကျ ပါဝင်ရမည်ဖြစ်ပြီး ၎င်း၏ `name` နှင့် `version` သည် signed entry နှင့် တူညီရမည်။
6. ထို့နောက်မှသာ ထုတ်ယူထားသော directory ဖြင့် `pluginManager.install()` ကို ခေါ်သည်။
   ၎င်းတွင် ထည့်သွင်းပြီးသား plugin တစ်ခု၏ upgrade path လည်း ပါဝင်သည်။

Verification အဆင့်တစ်ခုတွင် failure ဖြစ်ပါက manager ထံ မရောက်မီ `MarketplaceIntegrityError` ကို ဖြစ်ပေါ်စေသဖြင့် ထည့်သွင်းထားသော plugin နှင့် ၎င်း၏ registered version တို့သည် မူလအတိုင်း ရှိနေသည်။
`pluginManager.install()` မှ ဖြစ်ပေါ်သော error သည် manager ၏ ရှိပြီးသား behavior အတိုင်း လိုက်နာပြီး plugin ကို registered အဖြစ် ချန်ထားနိုင်သည်။ Verification failure အတွက် response သည် fixed message ဖြစ်သည် (`400` verification failure၊ `404` unknown name+version၊ `502` index သို့မဟုတ် package unreachable၊ `503` not configured) ဖြစ်ပြီး failure ဖြစ်သည့် step ကို `error.reason` တွင် ထည့်ပေးသည်။ Upstream hosts၊ paths နှင့် stack traces များကို မည်သည့်အခါမျှ ပြန်မပေးပါ။ **Signed mode တွင် failure ဖြစ်ခြင်းသည် unsigned install ကို မည်သည့်အခါမျှ enable မလုပ်ပါ** — ဤ mode သည် `pluginMarketplaceUrl` setting ကို လုံးဝ မဖတ်ပါ။

#### Flag ကို ဖွင့်မထားမီ owner က ပေးရမည့်အရာ

Trust anchor သည်
`src/lib/plugins/marketplaceIntegrity.ts` ရှိ `OFFICIAL_MARKETPLACE_TRUST` ဖြစ်သည်။ ၎င်းကို **empty** အဖြစ် ထည့်ပေးထားသည်။

- `keys`: တရားဝင် Ed25519 အများသုံးသော့(များ) ဖြစ်ပြီး base64 SPKI-DER သို့မဟုတ် PEM ဖော်မတ် ဖြစ်ရမည်။ သော့လဲလှယ်ခြင်းအတွက် သော့အသစ်ကို ထည့်ပြီး ထပ်တူအသုံးပြုနိုင်သည့်ကာလအတွက် သော့အဟောင်းတွင် `notAfter` သတ်မှတ်ပါ။ အနားပေးပြီးသောသော့များနှင့် ပုံစံမမှန်သောသော့များကို ကျော်သွားမည်။ အများသုံးသော့များသာ repository ထဲတွင် ထည့်သွင်းရမည်။
- `indexUrl` နှင့် `signatureUrl`: index JSON နှင့် ၎င်း၏ သီးခြားလက်မှတ် (တိကျသော index bytes များအပေါ်တွင် ပြုလုပ်ထားသော base64 Ed25519) တို့၏ HTTPS URL များ ဖြစ်ရမည်။

ဤအရာများထဲမှ တစ်ခုခု ဗလာဖြစ်နေသရွေ့ flag ကို ဖွင့်လိုက်ပါက install လုပ်မှုတိုင်းသည် `503` ("not configured") ဖြင့် မအောင်မြင်မည်ဖြစ်သည်။ ဤ flag ကို မည်သည့်အရာကိုမျှ ကျော်လွှားရန် အသုံးပြု၍မရပါ။

#### စိတ်ကြိုက် registry များ (အနာဂတ်အဆင့်)

လက်မှတ်ဖြင့် အတည်ပြုခြင်းသည် တရားဝင် index ကိုသာ အကျုံးဝင်သည်။ operator က ရွေးချယ်ထားသောသော့ဖြင့် လက်မှတ်ထိုးထားသည့် စိတ်ကြိုက် registry သည် နောက်ပိုင်းတွင် သီးခြားလုပ်ဆောင်ရမည့် အဆင့်တစ်ခုဖြစ်သည်။ ထိုအဆင့်တွင် install request ၏ တိကျစွာသတ်မှတ်ထားသော field တစ်ခုမှ ရွေးချယ်သည့် ဒုတိယ `MarketplaceTrustSource` (index URL၊ signature URL၊ keys) ကို ထည့်သွင်းမည်ဖြစ်သည်။ extension point ကို `marketplaceIntegrity.ts` တွင် မှတ်တမ်းတင်ထားသော်လည်း ၎င်းကို မအကောင်အထည်ဖော်ရသေးပါ။ `pluginMarketplaceUrl` setting ကိုလည်း trust source အဖြစ် မည်သည့်အခါမျှ သတ်မှတ်မထားပါ။

### plugin config ကို အပ်ဒိတ်လုပ်ခြင်း

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` သည် request body ကို plugin ၏ `configSchema` (manifest တွင် ကြေညာထားသည်) နှင့် `src/lib/plugins/manifest.ts` မှ `validatePluginConfig()` ကို အသုံးပြု၍ အတည်ပြုစစ်ဆေးသည်။ key တစ်ခုချင်းစီကို schema တွင် ကြေညာထားရမည်၊ တန်ဖိုးများသည် ကြေညာထားသော type နှင့် ကိုက်ညီရမည်၊ `number` field များသည် `min`/`max` ကို လိုက်နာရမည်ဖြစ်ပြီး `select` field များသည် ကြေညာထားသော `enum` နှင့် ကိုက်ညီရမည်။ စည်းမျဉ်းဖောက်ဖျက်မှု မည်သည့်အရာမဆို ဖြစ်ပေါ်ပါက `400` ပြန်ပေးပြီး မည်သည့်အရာကိုမျှ သိမ်းဆည်းမည်မဟုတ်ပါ။ `configSchema` မကြေညာထားသော plugin တွင် ပြင်ဆင်သတ်မှတ်နိုင်သည့် key များ မရှိသောကြောင့် request ကို `400` ("Plugin does not declare any configurable keys") ဖြင့် ငြင်းပယ်မည်။

## ဖွဲ့စည်းသတ်မှတ်မှု

### Plugin directory

Plugin များသည် OmniRoute data directory အောက်တွင် ရှိသည်-

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (သို့မဟုတ် manifest.main က ညွှန်းဆိုသည့် မည်သည့်အရာမဆို)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) သည် အဆိုပါ directory ကို
အဆင့်သုံးဆင့်ဖြင့် သတ်မှတ်သည်-

1. **`OMNIROUTE_PLUGINS_DIR`** ကို သတ်မှတ်ထားလျှင် — `HOME` က မည်သို့ဆိုသည်ဖြစ်စေ မပြောင်းလဲဘဲ တိုက်ရိုက်အသုံးပြုသည်။ ၎င်းသည်
   plugin tree ကို container ၏ home directory နှင့် အများအားဖြင့် မသက်ဆိုင်သော path တစ်ခုတွင်
   bind-mount လုပ်ထားသည့် Docker/K8s အတွက် တိကျရှင်းလင်းသော ထိန်းချုပ်မှုဖြစ်သည် (#11827)။
2. `<home>/.omniroute/plugins`၊ ဤနေရာရှိ `<home>` ကို `HOME` / `USERPROFILE`
   environment variable များမှ ရယူသည်။
3. Process က home ကို လုံးဝ export မလုပ်ထားလျှင် `/tmp/.omniroute/plugins`။

ဆုံးဖြတ်ရရှိသော directory ကို startup တွင် `scanner.dir_resolved` အဖြစ် တစ်ကြိမ် log မှတ်တမ်းတင်ပြီး
မည်သည့် input က အနိုင်ရခဲ့သည် (`OMNIROUTE_PLUGINS_DIR`, `home`, သို့မဟုတ် `no-home-fallback`) ကို ဖော်ပြသည် — ထို့ကြောင့်
အဆင့် 3 သို့ မသိမသာ ရောက်သွားသော image တစ်ခုသည် plugin စာရင်းအလွတ်ကိုသာ အစီရင်ခံမည့်အစား
ထိုအကြောင်းကို ဖော်ပြပေးသည်။
`POST /api/plugins/scan` သည် ထိုနေရာတွင် မှန်ကန်သော
`plugin.json` ပါရှိသည့် subdirectory တစ်ခုစီကို ရှာဖွေပြီး မှတ်ပုံတင်သည်။ အလားတူ directory သည်
`pluginManager.install()` က plugin များကို ကူးယူထည့်သွင်းသည့် root လည်းဖြစ်သောကြောင့် override တစ်ခုက ရှာဖွေခြင်းနှင့်
ထည့်သွင်းခြင်းတို့ကို အတူတကွ ရွှေ့ပေးသည်။

> **`OMNIROUTE_PLUGINS_DIR` သည် `OMNIROUTE_PLUGIN_PATH` မဟုတ်ပါ။** နောက်တစ်ခုကို
> `omniroute` subcommand များ ထည့်ပေးသည့် `omniroute-cmd-*` npm
> package များကို ရှာဖွေရန် CLI command-plugin loader (`bin/cli/plugins.mjs`) ကသာ ဖတ်ရှုသည် — ဤနေရာတွင်
> ဖော်ပြထားသော runtime scanner အပေါ် မည်သည့်သက်ရောက်မှုမျှ မရှိပါ။ ထိုအပိုင်းအတွက် [PLUGINS.md](./PLUGINS.md) ကို ကြည့်ပါ။

### စိတ်ကြိုက် marketplace registry URL

Marketplace catalog source ကို `pluginMarketplaceUrl` setting မှ ဖတ်ယူသည်
(`src/lib/plugins/marketplace.ts` က `settings.pluginMarketplaceUrl` ကို ဖတ်သည်)။ ၎င်းကို
`http(s)` URL တစ်ခုအဖြစ် သတ်မှတ်ထားလျှင် `listMarketplacePlugins()` သည် ထို URL မှ ရယူပြီး
ထိပ်ဆုံးအဆင့် JSON entry array တစ်ခု သို့မဟုတ် `plugins` array ပါသည့် object တစ်ခုကို
လက်ခံသည်။ string `name` မပါသည့် entry များကို စစ်ထုတ်ဖယ်ရှားသည်။ မသတ်မှတ်ထားလျှင် (သို့မဟုတ် ရယူမှုသည်
SSRF guard ကြောင့် မအောင်မြင်လျှင် / မမှန်ကန်သော response ပြန်ပေးလျှင်) built-in seed registry ကို
အသုံးပြုသည်။

Dashboard ၏ "Marketplace" tab တွင် ဤ URL အတွက် field တစ်ခု ပါရှိသည် (`GET /api/settings` မှ
ပြန်လည်ဖတ်ယူသည်)။

> အကောင်အထည်ဖော်မှုဆိုင်ရာ မှတ်ချက်- dashboard ၏ "Save" action သည်
> `pluginMarketplaceUrl` ကို `PATCH /api/settings` သို့ ပို့သည်။ ဤစာတမ်းရေးသားချိန်တွင် ဤ
> key ကို `updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`) တွင် ကြေညာထားခြင်းမရှိသေးသောကြောင့် ၎င်းကို အားကိုးအသုံးမပြုမီ သင့်
> release တွင် အမြဲတမ်းသိမ်းဆည်းထားခြင်း ရှိမရှိ စစ်ဆေးပါ — setting
> store ထဲတွင် key ရှိလာသည်နှင့် **ဖတ်ရှုခြင်း** လမ်းကြောင်း (`getSettings()` →
> `listMarketplacePlugins()`) က ၎င်းကို အသုံးပြုသည်။

## လုံခြုံရေး

### လမ်းကြောင်းအဆင့် — loopback သာ

Plugin များသည် ဖန်တီးထားသော child process များအတွင်း code ကို လုပ်ဆောင်သောကြောင့် `/api/plugins`
မျက်နှာပြင်တစ်ခုလုံးကို `LOCAL_ONLY` (Tier 1) အဖြစ် သတ်မှတ်ထားသည်။ Loopback enforcement သည်
auth စစ်ဆေးမှု မပြုလုပ်မီ **အမြဲတမ်း** လုပ်ဆောင်သောကြောင့် tunnel မှတစ်ဆင့် box သို့ ပေါက်ကြားသွားသော
management token တစ်ခုရှိနေသော်လည်း plugin ကို install၊ activate သို့မဟုတ် uninstall ပြုလုပ်နိုင်မည်
မဟုတ်ပါ။ [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) နှင့်
Hard Rules #15 / #17 ကို ကြည့်ပါ။

### Marketplace registry SSRF guard

Custom registry URL သည် တိုက်ခိုက်သူက လွှမ်းမိုးနိုင်သော configuration ဖြစ်သောကြောင့် မရယူမီ
`listMarketplacePlugins()` သည် ၎င်းကို အလွှာနှစ်ခုဖြင့် စစ်ဆေးသည်-

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - `http:` / `https:` မဟုတ်သည့် မည်သည့်အရာကိုမဆို ပယ်ချသည်။
   - Canonical `isPrivateHost` (`src/shared/network/outboundUrlGuard.ts`) ကို အသုံးပြု၍ literal private/loopback/link-local/ULA host များကို (IPv4 **နှင့်** IPv6၊ IPv4-mapped များအပါအဝင်) ပယ်ချသည်။
   - `A` နှင့် `AAAA` record နှစ်မျိုးလုံးကို resolve လုပ်ပြီး resolve လုပ်ထားသည့် address တစ်ခုခုသည် private ဖြစ်ပါက ပယ်ချသည် — public hostname → private-IP bypass ကို ပိတ်ပင်သည်။
   - **Fails closed**: DNS resolution မအောင်မြင်ပါက URL ကို ပယ်ချသည်။
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`**
   (`src/shared/network/safeOutboundFetch.ts`): fetch ပြုလုပ်ချိန်တွင် public-only URL guard ကို
   ပြန်လည်အသုံးချပြီး redirect များကို **ပိတ်ဆို့** သည် (public → private `30x` pivot မဖြစ်နိုင်ပါ)။

အလွှာတစ်ခုခုတွင် မအောင်မြင်သော URL သည် request ကို ရပ်တန့်စေမည်မဟုတ်ပါ — marketplace သည် built-in
seed registry သို့ တိတ်တဆိတ် fallback ပြုလုပ်ပြီး warning တစ်ခုကို log ပြုလုပ်သည်။

> A + AAAA ကို resolve ပြုလုပ်ရန်နှင့် IPv4-only check အစား canonical `isPrivateHost` ကို အသုံးပြုရန်
> PR #3774 တွင် ဤ guard ကို အထူးတင်းကျပ်ထားသည်။

### Plugin လုပ်ဆောင်မှု ခွဲထုတ်ခြင်း

> **Plugin များကို ပုံမှန်အားဖြင့် sandbox ပြုလုပ်ထားခြင်း မရှိပါ။** Child သည် OmniRoute user အဖြစ်
> လုပ်ဆောင်နေသော သာမန် Node.js process တစ်ခုဖြစ်ပြီး VM context နှင့် Node.js permission flags မရှိသောကြောင့်
> plugin code သည် ထို user က ဖတ်ရှုရေးသားနိုင်သည့် မည်သည့်ဖိုင်ကိုမဆို ဖတ်ရှုရေးသားနိုင်သည်၊ program များကို
> run လုပ်နိုင်သည်နှင့် network သို့ ရောက်ရှိနိုင်သည်။ `requires.permissions` သည် child ရရှိမည့် environment
> variable များကိုသာ ဆုံးဖြတ်ပေးပြီး အခြား permission များကို enforce မပြုလုပ်ပါ။ ပုံမှန်အားဖြင့် ပိတ်ထားသော
> opt-in `PLUGIN_PERMISSION_MODEL_ENABLED` feature flag သည် plugin တစ်ခုစီကို အဆိုပါ permission များမှ
> တည်ဆောက်ထားသည့် Node.js permission model အောက်တွင် run လုပ်စေသည်။ သို့သော် Node.js က ကန့်သတ်မထားနိုင်သည့်
> `network` ကို ခြွင်းချက်အဖြစ် သတ်မှတ်ထားသည် (see
> [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system))။ သင်ယုံကြည်ရသော plugin များကိုသာ install လုပ်ပါ။
> အောက်တွင်ဖော်ပြထားသော process boundary သည် crash နှင့် hang များကိုသာ ထိန်းချုပ်ပေးနိုင်ပြီး လုံခြုံရေး
> နယ်နိမိတ်တစ်ခု မဟုတ်ပါ။

- **Process isolation** — `loadPlugin()` (`src/lib/plugins/loader.ts`) သည် plugin တစ်ခုစီကို သီးခြား
  Node.js child process တစ်ခုအတွင်း spawn လုပ်ပြီး IPC မှတစ်ဆင့် ဆက်သွယ်သည်။ Hook call များတွင် timeout
  ရှိပြီး `SIGTERM` → `SIGKILL` escalation ကို အသုံးပြုသည်။
- **Env allowlist** — Child သည် ခွင့်ပြုစာရင်းထဲရှိ environment variable များကိုသာ ရရှိသည်။ Manifest က
  `env` permission ကို တောင်းဆိုသည့်အခါမှသာ ပိုမိုကျယ်ပြန့်သော set ကို ခွင့်ပြုသည်။
- **Install source containment** — `POST /api/plugins` သည် plugin sources directory မှသာ ဖတ်ရှုသည်
  ( “Install from a local path” ကို ကြည့်ပါ)။ Path ကို `realpath` ဖြင့် canonicalize ပြုလုပ်ရပြီး ထို
  directory အတွင်းတွင်သာ တိတိကျကျ ရှိရမည်။ ထို directory အပြင်သို့ ထွက်သွားသော symlink ပါဝင်သည့် source
  tree ကို မည်သည့်အရာမျှ copy မပြုလုပ်မီ ငြင်းပယ်သည်။
- **Path containment** — install/upgrade/uninstall သည် copy သို့မဟုတ် recursive delete မပြုလုပ်မီ plugin
  directory နှင့် `manifest.main` တို့သည် managed plugin root အတွင်းတွင် resolve ဖြစ်ကြောင်း အတည်ပြုသည်
  (tampered DB paths နှင့် `manifest.main` အတွင်းရှိ `../` traversal များကို ကာကွယ်သည်)။ Activation
  သည် symlink များကို `realpath` ဖြင့် resolve ပြုလုပ်ပြီး plugin directory အပြင်သို့ ထွက်သွားသော entry
  point ကို load ပြုလုပ်ရန် ငြင်းပယ်သည်။
- **Optional integrity pin** — Manifest သည် `integrity` (`sha256-<base64>`, SRI format) field ကို
  ကြေညာနိုင်သည်။ ထို field ရှိပါက loader သည် load ပြုလုပ်ချိန်တွင် entry file hash ကို verify ပြုလုပ်ပြီး
  mismatch ဖြစ်ပါက activate ပြုလုပ်ရန် ငြင်းပယ်သည်။ ၎င်းသည် opt-in tamper-detection ဖြစ်ပြီး
  **လုံခြုံရေးနယ်နိမိတ် မဟုတ်ပါ** — loaded plugin က လုပ်ဆောင်နိုင်သည့်အရာများကို ကန့်သတ်မထားပါ။
- **Hooks အတွင်း client credentials မရှိခြင်း** — `onRequest`,
  `onResponse` နှင့် `onError` သို့ ပေးပို့သည့် context မှ `authorization`, `x-api-key`,
  `proxy-authorization` နှင့် `cookie` headers များကို ဖယ်ရှားထားပြီး API key record တွင် key
  value မပါရှိပါ (`redactPluginContext()` in `src/lib/plugins/hooks.ts`)။

## မန်နီးဖက်စ် (`plugin.json`)

`PluginManifestSchema` (`src/lib/plugins/manifest.ts`) မှ အတည်ပြုထားသည် ။

| လယ်ကွင်း           | ရိုက်ပါ။        | မှတ်စုများ                                                    |
| ------------------ | --------------- | ------------------------------------------------------------- |
| `name`             | ကြိုးတစ်ချောင်း | လိုအပ်သည်; kebab-case (`^[a-z0-9-]+$`) 1-100 စာလုံးများ       |
| `version`          | ကြိုးတစ်ချောင်း | လိုအပ်သည်; semver (`MAJOR.MINOR.PATCH`)                       |
| `description`      | ကြိုးတစ်ချောင်း | ≤ 500 စာလုံးများ                                              |
| `author`           | ကြိုးတစ်ချောင်း | ≤ 200 စာလုံးများ                                              |
| `license`          | ကြိုးတစ်ချောင်း | ပုံသေသည် `MIT` သို့ဖြစ်သည်။                                   |
| `main`             | ကြိုးတစ်ချောင်း | ဝင်ခွင့်ဖိုင်; `index.js` ကို ပုံသေသတ်မှတ်သည်။                |
| `source`           | enum?           | `local` \| `marketplace` (မူရင်း `local` သို့ )               |
| `tags`             | string[]?       | တက်ဂ်များကို ရှာဖွေပါ။                                        |
| `requires`         | အရာဝတ္ထု?       | `{ omniroute?, permissions[] }`                               |
| `hooks`            | အရာဝတ္ထု?       | မည်သည့်ပလပ်အင်ကို ချိတ်ထားသည်ကို ဘော်လီယန်များက ကြေညာသည်။     |
| `skills`           | အရာဝတ္ထု[]?     | ရွေးချယ်နိုင်သောကျွမ်းကျင်မှု အဓိပ္ပါယ်ဖွင့်ဆိုချက်များ       |
| `enabledByDefault` | ဘူလီယံ?         | တပ်ဆင်မှုတွင် အလိုအလျောက် စဖွင့်ပါ။                           |
| `configSchema`     | အရာဝတ္ထု?       | config အကွက်များမြေပုံ (`string`/`number`/`boolean`/`select`) |
| `integrity`        | ကြိုးတစ်ချောင်း | ရွေးချယ်နိုင်သော `sha256-<base64>` entry-file pin             |

ခွင့်ပြုချက်များကို enum `network` / `file-read` / `file-write` / `env` / `exec` မှထုတ်ယူသည်။ `env` သာလျှင် runtime အကျိုးသက်ရောက်မှု (ကလေးအတွက် အနည်းငယ်ပိုကြီးသော ပတ်ဝန်းကျင်-ပြောင်းလဲနိုင်သော ခွင့်ပြုစာရင်း) အခြားအရာများသည် ကြေငြာချက်များဖြစ်ပြီး ပြဌာန်းထားခြင်းမရှိပါ။

## ဘဝစက်ဝန်း စီးဆင်းမှု

```
install (POST /api/plugins, လမ်းကြောင်း)
  → manifest ကို စကင်ဖတ်/စစ်ဆေး → staging သို့ ကူးယူ → main သည် directory အတွင်း ရှိကြောင်း အတည်ပြု
  → ~/.omniroute/plugins/<name> သို့ atomic rename ပြုလုပ် → DB row ထည့်သွင်း
  → onInstall ကို စတင်ခေါ်ယူ → enabledByDefault ဖြစ်ပါက activate ပြုလုပ်

activate (POST /api/plugins/{name}/activate)
  → realpath ပါဝင်မှု စစ်ဆေး → loadPlugin() (child process စတင်)
  → ကြေညာထားသော hooks များကို မှတ်ပုံတင် → status = "active" → onActivate ကို စတင်ခေါ်ယူ

deactivate (POST /api/plugins/{name}/deactivate)
  → onDeactivate ကို စတင်ခေါ်ယူ (မှတ်ပုံတင်မှု မဖြုတ်မီ) → hooks များ၏ မှတ်ပုံတင်မှုကို ဖြုတ်
  → child process ကို ရပ်တန့် → status = "inactive"

uninstall (DELETE /api/plugins/{name})
  → active ဖြစ်ပါက deactivate ပြုလုပ် → onUninstall ကို စတင်ခေါ်ယူ
  → ပါဝင်မှုကို စစ်ဆေးထားသော plugin directory ကို recursive ဖျက် → DB row ကို ဖျက်
```

ထည့်သွင်းထားသော version ထက် manifest version က **အတိအကျ ပိုသစ်သော**
directory တစ်ခုအပေါ် `install` ကို ထပ်မံလုပ်ဆောင်ပါက အလိုအလျောက် upgrade
ပြုလုပ်သည် (သန့်ရှင်းစွာ ပြန်လည်ထည့်သွင်းခြင်းဖြစ်ပြီး config များသည် default
တန်ဖိုးများသို့ ပြန်သတ်မှတ်မည်)။ တူညီသော သို့မဟုတ် ပိုဟောင်းသော version ကို ပယ်ချမည်။

## ဒေတာဘေ့စ်

ဇယား `plugins` (migration `076_create_plugins.sql`)：

| ကော်လံ          | အမျိုးအစား | မှတ်ချက်များ                                        |
| --------------- | ---------- | --------------------------------------------------- |
| `id`            | TEXT PK    | UUID                                                |
| `name`          | TEXT       | ထပ်တူမရှိသော တန်ဖိုး                                |
| `version`       | TEXT       | semver; default `1.0.0`                             |
| `description`   | TEXT       | မဖြစ်မနေ မဟုတ်                                      |
| `author`        | TEXT       | မဖြစ်မနေ မဟုတ်                                      |
| `license`       | TEXT       | Default `MIT`                                       |
| `main`          | TEXT       | Entry file; default `index.js`                      |
| `source`        | TEXT       | Default `local`                                     |
| `tags`          | TEXT       | JSON array; default `[]`                            |
| `status`        | TEXT       | `installed` \| `active` \| `inactive` \| `error`    |
| `enabled`       | INT        | 0/1; default 0                                      |
| `manifest`      | TEXT       | Manifest JSON အပြည့်အစုံ                            |
| `config`        | TEXT       | JSON; default `{}`                                  |
| `config_schema` | TEXT       | JSON; default `{}`                                  |
| `hooks`         | TEXT       | ကြေညာထားသော hook အမည်များ၏ JSON array; default `[]` |
| `permissions`   | TEXT       | JSON array; default `[]`                            |
| `plugin_dir`    | TEXT       | အကြွင်းမဲ့ install directory                        |
| `error_message` | TEXT       | `status = "error"` ဖြစ်သည့်အခါ သတ်မှတ်သည်           |
| `installed_at`  | TEXT       | `datetime('now')`                                   |
| `updated_at`    | TEXT       | `datetime('now')`                                   |
| `activated_at`  | TEXT       | Activation ပြုလုပ်သည့်အခါ သတ်မှတ်သည်                |

Plugin metrics/analytics များကို နောက်ထပ်ဇယားများတွင် ခြေရာခံထားသည်
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`)။

## ဒိုင်ခွက်

`/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) ရှိ ဒက်ရှ်ဘုတ်စာမျက်နှာတွင် တက်ဘ်နှစ်ခုပါရှိသည်-

- **တပ်ဆင်ထားသည်။** — ၎င်းတို့၏ကြေငြာချိတ်များ၊ activate/deactivate ခလုတ်၊ ဖြုတ်ရန်ခလုတ်၊ နှင့် "ပလပ်အင်များအတွက် စကင်န်ဖတ်ရန်" လုပ်ဆောင်ချက် (`POST /api/plugins/scan`) တို့ဖြင့် ထည့်သွင်းထားသည့် ပလပ်အင်များကို စာရင်းပြုစုထားသည်။
- **ဈေး** — စိတ်ကြိုက် registry URL ကို သတ်မှတ်ရန် အကွက်တစ်ခုဖြင့် `GET /api/plugins/marketplace` မှ ကတ်တလောက်ကို ပြသသည်။

စာမျက်နှာသည် OmniRoute လုပ်ငန်းစဉ်၏ အခွင့်ထူးများ အပြည့်ဖြင့် ပလပ်အင်များကို လုပ်ဆောင်ကြောင်း အမြဲသတိပေးပါသည်။

per-plugin config စာမျက်နှာသည် `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`) တွင်နေထိုင်သည်။

## ထပ်မံကြည့်ရှုရန်

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  `/api/plugins` ကို loopback မှသာ အသုံးပြုနိုင်ရသည့်အကြောင်းရင်း (Tier 1)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — ဆက်စပ်နေသော skills framework
  (`src/lib/skills/`); plugins များသည် ၎င်းတို့၏ manifest တွင် skills များကို ကြေညာနိုင်သည်
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — event-driven outbound
  integrations များ
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  error responses များအတွက် plugin route တိုင်းက အသုံးပြုသည့် `buildErrorBody()` pattern

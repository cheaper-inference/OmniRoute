# Plugin Marketplace (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **සත්යයේ මූලාශ්රය:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`,
> `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`),
> `src/app/api/plugins/`, සහ
> `src/app/(dashboard)/dashboard/plugins/`

OmniRoute, WordPress-ශෛලියේ ප්ලගින පද්ධතියක් සපයයි. ප්ලගින යනු ස්වයං අන්තර්ගත
නාමාවලි වේ — ඒ සෑම එකකම `plugin.json` මැනිෆෙස්ට් එකක් සහ ඇතුළත් වීමේ ගොනුවක්
ඇති අතර, ඒවා ඉල්ලීම් නලිකාවට (`onRequest` / `onResponse` / `onError`) සහ
ජීවනචක්ර සිදුවීම්වලට (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`)
සම්බන්ධ වේ.

**Plugin Marketplace** යනු එම පද්ධතිය මත ගොඩනගා ඇති සොයාගැනීමේ ස්තරයයි. එය
ස්ථාපනය කළ හැකි ප්ලගින සඳහා බ්රවුස් කළ හැකි නාමාවලියක් නිරාවරණය කරයි. පෙරනිමියෙන්
නාමාවලිය කුඩා, අන්තර්ගතව ගොඩනගා ඇති seed registry එකකි; ක්රියාකරුට එය අභිරුචි
දුරස්ථ registry URL එකකට යොමු කළ හැකි අතර, එවිට DNS විසඳන SSRF ආරක්ෂකයකින් fetch
ක්රියාවලිය දැඩි ලෙස ආරක්ෂා කරනු ලැබේ ([ආරක්ෂාව](#security) බලන්න).

සෑම ප්ලගින මාර්ගයක්ම **loopback-පමණි** (`LOCAL_ONLY` — Tier 1): ප්ලගින
child processes තුළ කේතය පූරණය කර ක්රියාත්මක කරන බැවින්, සත්යාපනය නොසලකා
loopback නොවන මූලයකින් එම මාර්ග වෙත ළඟා විය නොහැක. බලන්න
[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## එය Together ට ගැලපෙන ආකාරය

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

- **රෙජිස්ට්රි ස්ථරය** — `src/lib/plugins/marketplace.ts`: කිසියම් අසාර්ථක වීමක් මත නැවත බීජ රෙජිස්ට්‍රිය වෙත වැටෙන නාමාවලිය ලැයිස්තුගත කරයි/සොයනවා.
- **ජීවන චක්රය ස්ථරය** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): ස්ථාපනය, උත්ශ්‍රේණි කිරීම, සක්‍රිය කිරීම, අක්‍රිය කිරීම, අස්ථාපනය කිරීම, ස්කෑන් කිරීම, ආරම්භක භාරය.
- **මැනිෆෙස්ට් ස්ථරය** — `src/lib/plugins/manifest.ts`: `plugin.json` සඳහා Zod schema + පෙරනිමිය.
- **ස්කෑනර්** — `src/lib/plugins/scanner.ts`: ප්ලගින නාමාවලිය යටතේ තැටියේ ඇති ප්ලගීන සොයා ගනී.
- **ලෝඩරය** — `src/lib/plugins/loader.ts`: සෑම ප්ලගිනයක්ම වෙනම Node.js ළමා ක්‍රියාවලියක් තුළ ඇති කරන අතර තැරැව්කරුවන් IPC හරහා ඇමතුම් ලබා ගනී. දරුවා වැලිපිල්ලක් නොවේ (පහත "ප්ලගින ක්‍රියාත්මක කිරීමේ හුදකලාව" බලන්න).

## වෙළඳපොළ නාමාවලිය

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) මඟින්
`MarketplaceEntry` වස්තු ලැයිස්තුවක් ආපසු ලබා දෙයි:

| ක්ෂේත්රය      | වර්ගය    | සටහන්                                    |
| ------------- | -------- | ---------------------------------------- |
| `name`        | string   | kebab-case ප්ලගින නාමය                   |
| `version`     | string   | semver                                   |
| `description` | string   | කෙටි සාරාංශය                             |
| `author`      | string   | කර්තෘ / සංවිධානය                         |
| `license`     | string   | SPDX-ආකාරයේ බලපත්ර හැඳුනුම               |
| `downloadUrl` | string   | මූලාශ්ර බාගැනීම් URL එක (හිස් විය හැක)   |
| `repository`  | string?  | විකල්ප repository URL එක                 |
| `tags`        | string[] | සෙවුම්/පෙරහන් ටැග                        |
| `downloads`   | number   | බාගැනීම් ගණන                             |
| `rating`      | number   | 0–5                                      |
| `verified`    | boolean  | ප්රවේශය සත්යාපිත ලෙස ලකුණු කර තිබේද යන්න |
| `lastUpdated` | string   | ISO-ආකාරයේ දින තන්තුව                    |

අභිරුචි registry URL එකක් වින්යාස කර නොමැති විට, නාමාවලිය වන්නේ අන්තර්නිර්මිත
`SEED_REGISTRY` එකයි (දැනට `request-logger`, `rate-limiter`, `cost-tracker`, සහ
`theme-manager`). seed registry එක සැමවිටම ලබා ගත හැක — වින්යාස කළ දුරස්ථ
registry එක වෙත ළඟා විය නොහැකි නම්, `200` නොවන තත්ත්වයක් ආපසු ලබා දෙන්නේ නම්, හෝ හඳුනාගත නොහැකි
අන්තර්ගතයක් ආපසු ලබා දෙන්නේ නම්, `listMarketplacePlugins()` අනතුරු ඇඟවීමක් ලොග් කර seed ලැයිස්තුව
වෙත යළි යොමු වේ.

> සටහන: වෙළඳපොළ **නාමාවලිය** (පිරික්සීම/සෙවීම) අන්තයේ සිට අන්තය දක්වා සම්බන්ධ කර ඇත, නමුත්
> නාමාවලියෙන් එක් ක්ලික් කිරීමකින් සිදු කරන වෙළඳපොළ **ස්ථාපනය** තවම ක්රියාත්මක කර නැත —
> වෙළඳපොළ ප්රවේශයක ඇති උපකරණ පුවරුවේ "ස්ථාපනය කරන්න" බොත්තම දැනට
> "ළඟදීම පැමිණේ" යන දැනුම්දීමක් පෙන්වයි. වර්තමානයේ ස්ථාපනය සිදු වන්නේ දේශීය-මාර්ග ස්ථාපන
> ප්රවාහය (`POST /api/plugins`) සහ තැටිය මත සොයාගැනීම (`POST /api/plugins/scan`) හරහාය.

## REST API

සියලු endpoint සඳහා කළමනාකරණ සත්යාපනය (`requireManagementAuth`) **සහ** loopback-only ප්රවේශය අවශ්ය වේ — `/api/plugins` සහ `/api/plugins/` `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) තුළ ලැයිස්තුගත කර ඇත.

| Endpoint                           | Method | Description                                                        |
| ---------------------------------- | ------ | ------------------------------------------------------------------ |
| `/api/plugins`                     | GET    | ස්ථාපිත plugins ලැයිස්තුගත කරන්න (විකල්ප `?status=` පෙරහන)         |
| `/api/plugins`                     | POST   | plugin sources directory වෙතින් plugin එකක් ස්ථාපනය කරන්න          |
| `/api/plugins/scan`                | POST   | plugin directory පරිලෝකනය කර නව plugins ලියාපදිංචි කරන්න           |
| `/api/plugins/marketplace`         | GET    | marketplace catalog entries ලැයිස්තුගත කරන්න                       |
| `/api/plugins/marketplace/install` | POST   | නාමය (+ version) අනුව marketplace plugin එකක් ස්ථාපනය කරන්න        |
| `/api/plugins/[name]`              | GET    | ස්ථාපිත plugin විස්තර ලබාගන්න                                      |
| `/api/plugins/[name]`              | DELETE | plugin එකක් අස්ථාපනය කරන්න                                         |
| `/api/plugins/[name]/activate`     | POST   | සක්රිය කරන්න (load + register hooks)                               |
| `/api/plugins/[name]/deactivate`   | POST   | අක්රිය කරන්න (`onDeactivate` ක්රියාත්මක කර hooks unregister කරන්න) |
| `/api/plugins/[name]/config`       | GET    | plugin config + config schema ලබාගන්න                              |
| `/api/plugins/[name]/config`       | PUT    | plugin config යාවත්කාලීන කරන්න (schema අනුව වලංගුකරණය කර)          |

`GET /api/plugins` හි `status` පෙරහන `installed` / `active` / `inactive` / `error` වලින් එකක් පිළිගනී. වලංගු නොවන අගයක් `400` ප්රතිචාරයක් ලබා දෙයි.

### ස්ථාපිත plugins ලැයිස්තුගත කිරීම

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### දේශීය path එකකින් ස්ථාපනය කිරීම

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` යනු **plugin sources directory** තුළ ඇති directory එකකට යොමු වන **නිරපේක්ෂ** path එකක් විය යුතුය: plugin root එකට යාබද `plugin-sources`, එබැවින් පෙරනිමියෙන් `~/.omniroute/plugin-sources/`, නැතහොත් එම variable එක සකසා ඇති විට `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` (`src/lib/plugins/installSource.ts` හි `getPluginSourcesDir()`). පළමුව plugin එක එහි copy හෝ clone කරන්න. path තුළ `..` හෝ null byte එකක් තිබේ නම්, එය එම directory එකෙන් පිටත පිහිටන්නේ නම්, symlink එකක් හරහා එම directory එකෙන් පිටතට resolve වන්නේ නම්, එහි target එක එම directory එකෙන් පිටත ඇති symlink එකක් අඩංගු නම්, හෝ directory එක නොපවතින්නේ නම්, ස්ථාපනය `400` සමඟ ප්රතික්ෂේප කෙරේ. source directory තුළ වලංගු `plugin.json` එකක් තිබිය යුතුය (හෝ එය එහි parent එකක් විය යුතුය). සාර්ථක වූ විට ප්රතිචාරය ස්ථාපිත plugin row සමඟ `201` වේ.

අනෙකුත් plugin routes මෙන් නොව, login අක්රිය කර ඇති විට (`requireLogin=false`) පවා මෙයට කළමනාකරණ credential එකක් (dashboard session එකක් හෝ manage-scoped API key එකක්) අවශ්ය වේ: code ස්ථාපනය කිරීම කිසිවිටෙක anonymous ක්රියාවක් නොවේ. `POST /api/plugins/marketplace/install` සඳහාද එයම අදාළ වේ (body `{ "name": "<plugin>" }`).

### Marketplace පිරික්සීම

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### අත්සන් කළ ස්ථාපනය (විකල්පයෙන් සක්රිය කළ හැකි)

පෙරනිමියෙන් අක්රිය කර ඇති `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` feature flag එක යටතේ, `POST /api/plugins/marketplace/install` ස්ථාපනය කරන්නේ **නිල වශයෙන් අත්සන් කළ index** වෙතින් පමණි. flag එක අක්රිය නම් පහත කිසිවක් අදාළ නොවන අතර, custom registry URL එක ඇතුළුව මුල් contract එක නොවෙනස්ව පවතී.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

මෙම mode එකේ `version` අවශ්ය වේ. සියලු පියවර `src/lib/plugins/` තුළ සිදු වේ:

1. index එක සහ එහි detached signature එක ලබාගනී (`marketplace.ts`, `public-only` guard, timeouts සහ size caps සහිත `safeOutboundFetch` හරහා).
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) මඟින් දැනට විශ්වාස කරන ඕනෑම key එකක් සමඟ ලැබුණු **නිශ්චිත bytes** මත ඇති Ed25519 signature එක පරීක්ෂා කරයි, ඉන්පසුව පමණක් ඒවා closed Zod schema එකක් සමඟ parse කරයි: HTTPS download URL, සෑම package එකක් සඳහාම අනිවාර්ය SHA-256, අනන්ය name+version, සහ වත්මන් වේලාව අඩංගු විය යුතු `issuedAt` / `expiresAt` කාල කවුළුව.
3. සත්යාපනය කළ index එක තුළ නිශ්චිත `name` + `version` සොයයි.
4. package එක download කර `verifyMarketplaceArchive()` මඟින් එහි SHA-256, අත්සන් කළ index එකේ ලැයිස්තුගත කර ඇති digest එක සමඟ සසඳයි.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) මඟින් එම bytes ම private staging directory එකකට unpack කරයි. එය සාමාන්ය files සහ directories පමණක් ලියන අතර links, absolute හෝ `..` paths, backslashes, NUL bytes, duplicate paths, entries 2000කට වැඩි ප්රමාණයක් සහ unpack කළ ප්රමාණය 50 MiB ඉක්මවීම ප්රතික්ෂේප කරයි. archive එකේ හරියටම එක් `plugin.json` එකක් තිබිය යුතුය — root එකේ හෝ එක් directory එකක් පහළින් — එහි `name` සහ `version` අත්සන් කළ entry එකට සමාන විය යුතුය.
6. ඉන්පසුව පමණක්, extract කළ directory එක සමඟ `pluginManager.install()` කැඳවනු ලැබේ. දැනටමත් ස්ථාපිත plugin එකක upgrade path එකද මෙයට ඇතුළත් වේ.

සත්යාපන පියවරක අසමත් වීමක් manager වෙත ළඟා වීමට පෙර `MarketplaceIntegrityError` එකක් මතු කරයි, එබැවින් ස්ථාපිත plugin එක සහ එහි ලියාපදිංචි කළ version එක පෙර තිබූ ආකාරයෙන්ම පවතී. `pluginManager.install()` මඟින් මතු කරන දෝෂයක් manager හි පවතින හැසිරීම අනුගමනය කරන අතර plugin එක ලියාපදිංචිව තිබීමට ඉඩ ඇත. සත්යාපන අසමත් වීමක ප්රතිචාරය ස්ථාවර පණිවිඩයකි (`400` verification failure, `404` unknown name+version, `502` index or package unreachable, `503` not configured), අසමත් වූ පියවර `error.reason` තුළ දක්වයි; upstream hosts, paths සහ stack traces කිසිවිටෙක ආපසු නොයවයි. **අත්සන් කළ mode එකේ අසමත් වීමක් කිසිවිටෙක unsigned install එකක් සක්රිය නොකරයි**: මෙම mode එක `pluginMarketplaceUrl` setting එක කිසිසේත් කියවන්නේ නැත.

#### flag එක සක්රිය කිරීමට පෙර owner සපයන දේ

විශ්වාසයේ මූලික නැංගුරම `src/lib/plugins/marketplaceIntegrity.ts` තුළ ඇති `OFFICIAL_MARKETPLACE_TRUST` වේ. එය **හිස්ව** නිකුත් කරයි:

- `keys`: නිල Ed25519 පොදු යතුර(ය), base64 SPKI-DER හෝ PEM ආකෘතියෙන්. යතුරු
  මාරුවක් සඳහා, නව යතුර එක් කර අතිච්ඡාදන කාල කවුළුව සඳහා පැරණි යතුරට
  `notAfter` අගයක් ලබා දෙන්න; විශ්රාමගත සහ වැරදි ආකෘතියේ යතුරු මඟහැරේ. පොදු
  යතුරු පමණක් repository තුළ තිබිය යුතුය.
- `indexUrl` සහ `signatureUrl`: index JSON හි සහ එහි වෙන් කළ අත්සනෙහි HTTPS URL,
  (නිශ්චිත index bytes මත යෙදූ base64 Ed25519 අත්සන).

මේවායින් ඕනෑම එකක් හිස්ව පවතින අතරතුර, flag එක සක්රීය කිරීමෙන් සෑම ස්ථාපනයක්ම
`503` ("not configured") සමඟ අසාර්ථක වේ: කිසිවක් මඟහැරීමට flag එක භාවිත කළ
නොහැක.

#### අභිරුචි registry (අනාගත පියවර)

අත්සන් කළ සත්යාපනය නිල index එකට පමණක් අදාළ වේ. ක්රියාකරු විසින් තෝරාගත්
යතුරකින් අත්සන් කළ අභිරුචි registry එකක් වෙනම, පසුව සිදු කරන පියවරකි: එය
ස්ථාපන ඉල්ලීමේ පැහැදිලි field එකක් මඟින් තෝරාගන්නා දෙවන
`MarketplaceTrustSource` (index URL, signature URL, keys) එකක් එක් කරනු ඇත.
දිගුකිරීමේ ස්ථානය `marketplaceIntegrity.ts` තුළ ලේඛනගත කර ඇත; එය ක්රියාත්මක
කර නොමැති අතර, `pluginMarketplaceUrl` setting එක කිසිවිටෙක trust source එකක්
ලෙස සලකනු නොලැබේ.

### Plugin config යාවත්කාලීන කිරීම

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` මඟින් request body එක plugin හි manifest තුළ ප්රකාශිත
`configSchema` එකට එරෙහිව `src/lib/plugins/manifest.ts` හි
`validatePluginConfig()` භාවිතයෙන් සත්යාපනය කරයි: සෑම key එකක්ම schema එක තුළ
ප්රකාශිත විය යුතුය, values ප්රකාශිත type එකට ගැළපිය යුතුය, `number` fields
`min`/`max` අගයන්ට අනුකූල විය යුතුය, සහ `select` fields ප්රකාශිත `enum` එකට
ගැළපිය යුතුය. ඕනෑම උල්ලංඝනයක් `400` ප්රතිචාරයක් ලබා දෙන අතර කිසිවක්
ගබඩා නොකෙරේ. `configSchema` එකක් ප්රකාශ නොකරන plugin එකකට වින්යාස කළ හැකි
keys නොමැති බැවින්, ඉල්ලීම `400` ("Plugin does not declare any configurable keys")
සමඟ ප්රතික්ෂේප කෙරේ.

## වින්යාසය

### Plugin නාමාවලිය

Plugins OmniRoute data නාමාවලිය යටතේ පවතී:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (හෝ manifest.main යොමු කරන වෙනත් ඕනෑම දෙයක්)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) එම නාමාවලිය
පියවර තුනකින් නිර්ණය කරයි:

1. **`OMNIROUTE_PLUGINS_DIR`**, සකසා ඇති විට — `HOME` කුමක් පැවසුවත්, එය ඇති ආකාරයෙන්ම භාවිත කරයි. මෙය
   සාමාන්යයෙන් container එකේ home නාමාවලිය සමඟ කිසිදු සම්බන්ධයක් නොමැති path එකකට plugin tree එක bind-mount කර ඇති Docker/K8s සඳහා වන
   පැහැදිලි පාලකයයි (#11827).
2. `<home>/.omniroute/plugins`, මෙහි `<home>` ලැබෙන්නේ `HOME` / `USERPROFILE`
   environment variables වෙතිනි.
3. `/tmp/.omniroute/plugins`, process එක කිසිදු home එකක් export නොකරන විට.

නිර්ණය කළ නාමාවලිය startup අවස්ථාවේ `scanner.dir_resolved` ලෙස එක් වරක් log කරනු ලබන අතර, තෝරාගත්
input එක (`OMNIROUTE_PLUGINS_DIR`, `home`, හෝ `no-home-fallback`) නම් කරයි — එබැවින්
නිහඬව පියවර 3 වෙත යන image එකක්, හිස් plugin ලැයිස්තුවක් පමණක් වාර්තා කිරීම වෙනුවට එය පැහැදිලිව සඳහන් කරයි.
`POST /api/plugins/scan` එහි වලංගු
`plugin.json` එකක් ඇති ඕනෑම subdirectory එකක් සොයාගෙන එය ලියාපදිංචි කරයි; එම නාමාවලියම
`pluginManager.install()` විසින් plugins පිටපත් කරන root එක වන බැවින්, override එකක් මඟින් සොයාගැනීම සහ
ස්ථාපනය යන දෙකම එකට ගෙනයයි.

> **`OMNIROUTE_PLUGINS_DIR` යනු `OMNIROUTE_PLUGIN_PATH` නොවේ.** දෙවැන්න කියවනු ලබන්නේ
> `omniroute` subcommands එක් කරන `omniroute-cmd-*` npm
> packages සොයාගැනීම සඳහා CLI command-plugin loader (`bin/cli/plugins.mjs`) මඟින් පමණි — මෙහි විස්තර කර ඇති runtime scanner එකට
> එය කිසිදු බලපෑමක් නොකරයි. එම පැත්ත සඳහා [PLUGINS.md](./PLUGINS.md) බලන්න.

### අභිරුචි marketplace registry URL

marketplace නාමාවලියේ මූලාශ්රය `pluginMarketplaceUrl` setting එකෙන් කියවනු ලැබේ
(`src/lib/plugins/marketplace.ts` මඟින් `settings.pluginMarketplaceUrl` කියවයි).
එය `http(s)` URL එකකට සකසා ඇති විට, `listMarketplacePlugins()` එම URL එක fetch කර,
ඉහළ මට්ටමේ JSON entries array එකක් හෝ `plugins` array එකක් සහිත object එකක් පිළිගනී;
string වර්ගයේ `name` එකක් නොමැති entries පෙරා ඉවත් කරනු ලැබේ. එය සකසා නොමැති විට (හෝ fetch කිරීම
SSRF guard එකෙන් අසමත් වූ විට / නුසුදුසු ප්රතිචාරයක් ලබාදුන් විට), built-in seed registry එක
භාවිත කරනු ලැබේ.

dashboard එකේ "Marketplace" tab එක මෙම URL සඳහා field එකක් සපයයි (`GET /api/settings` වෙතින් නැවත කියවනු ලැබේ).

> ක්රියාත්මක කිරීම පිළිබඳ සටහන: dashboard එකේ "Save" action එක
> `pluginMarketplaceUrl`, `PATCH /api/settings` වෙත යවයි. මෙය ලියන අවස්ථාවේදී මෙම
> key එක `updateSettingsSchema` තුළ ප්රකාශ කර නැත
> (`src/shared/validation/settingsSchemas.ts`), එබැවින් එය මත රඳා සිටීමට පෙර ඔබේ
> release එකෙහි persistence තහවුරු කරන්න — settings
> store එකේ key එක පවතින විට **කියවීමේ** path එක (`getSettings()` →
> `listMarketplacePlugins()`) එයට ගරු කරයි.

## ආරක්ෂාව

### මාර්ග ස්ථරය — loopback පමණි

ප්ලගින ක්රියාත්මක වන්නේ spawn කරන ලද child process තුළ කේතය ධාවනය කරමිනි. එබැවින් සම්පූර්ණ `/api/plugins`
surface එක `LOCAL_ONLY` (Tier 1) ලෙස වර්ගීකරණය කර ඇත. Loopback enforcement සෑම විටම
ඕනෑම auth පරීක්ෂාවකට **පෙර** ක්රියාත්මක වන බැවින්, tunnel එකක් හරහා box එකට ළඟා වන
කාන්දු වූ management token එකකට පවා plugin එකක් install, activate හෝ uninstall කළ නොහැක.
[`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) සහ
Hard Rules #15 / #17 බලන්න.

### Marketplace registry SSRF ආරක්ෂකය

Custom registry URL එක attacker කෙනෙකුට බලපෑම් කළ හැකි configuration එකක් බැවින්, එය fetch කිරීමට පෙර
`listMarketplacePlugins()` එය layers දෙකක් හරහා යවයි:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - `http:` / `https:` නොවන ඕනෑම දෙයක් ප්රතික්ෂේප කරයි.
   - canonical `isPrivateHost`
     (`src/shared/network/outboundUrlGuard.ts`) හරහා literal private/loopback/link-local/ULA hosts (IPv4 **සහ** IPv6,
     IPv4-mapped ද ඇතුළුව) ප්රතික්ෂේප කරයි.
   - `A` සහ `AAAA` records **දෙකම** resolve කර, resolve කළ ඕනෑම
     address එකක් private නම් ප්රතික්ෂේප කරයි — public-hostname → private-IP bypass එක වළක්වයි.
   - **Fails closed**: DNS resolution එක අසාර්ථක වුවහොත් URL එක ප්රතික්ෂේප කරයි.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`**
   (`src/shared/network/safeOutboundFetch.ts`): fetch කරන අවස්ථාවේදී public-only URL
   guard එක නැවත යොදන අතර **redirects අවහිර කරයි** (public → private `30x`
   pivot එකක් නොමැත).

Layer එකකින් හෝ අසමත් වන URL එකක් request එක නවත්වන්නේ නැත — marketplace එක
නිහඬව built-in seed registry වෙත fallback වී warning එකක් log කරයි.

> A + AAAA resolve කිරීම සහ IPv4-only check එකක් වෙනුවට canonical `isPrivateHost` භාවිත කිරීම සඳහා
> මෙම guard එක PR #3774 හිදී විශේෂයෙන් harden කරන ලදී.

### Plugin execution isolation

> **Plugins are not sandboxed by default.** Child එක OmniRoute user ලෙස ක්රියාත්මක වන සාමාන්ය Node.js
> process එකක් වන අතර, VM context එකක් හෝ Node.js permission flags නොමැති බැවින්, plugin code එකට එම user හට හැකි
> ඕනෑම file එකක් කියවීමට සහ ලිවීමට, programs ධාවනය කිරීමට සහ network වෙත ළඟා වීමට හැකිය. `requires.permissions`
> තීරණය කරන්නේ child එකට ලැබෙන environment variables පමණි; අනෙකුත් permissions enforce නොකෙරේ. පෙරනිමියෙන් off කර ඇති
> opt-in `PLUGIN_PERMISSION_MODEL_ENABLED` feature flag එක මඟින් සෑම plugin එකක්ම එම permissions මත පදනම්ව ගොඩනගන
> Node.js permission model එක යටතේ ධාවනය කරයි; නමුත් Node.js හට සීමා කළ නොහැකි `network` එයට ව්යතිරේකයකි
> ([`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system) බලන්න). ඔබ විශ්වාස කරන plugins පමණක් install කරන්න.
> පහත process boundary එක crashes සහ hangs පාලනය කරයි; එය security boundary එකක් නොවේ.

- **Process isolation** — `loadPlugin()` (`src/lib/plugins/loader.ts`) සෑම plugin එකක්ම වෙනම Node.js child
  process එකක spawn කර IPC හරහා සන්නිවේදනය කරයි. Hook calls සඳහා `SIGTERM` → `SIGKILL` escalation සහිත timeout එකක් ඇත.
- **Env allowlist** — child එකට ලැබෙන්නේ allowlist කර ඇති environment variables කට්ටලයක් පමණි; පුළුල් කට්ටලය ලබා දෙන්නේ
  manifest එක `env` permission ඉල්ලා සිටින විට පමණි.
- **Install source containment** — `POST /api/plugins` plugin sources directory එකෙන් පමණක් කියවයි ( “Install from a local path” බලන්න): path එක `realpath` මඟින් canonicalize කර, එම directory එක තුළ දැඩිව රැඳී තිබිය යුතු අතර, එයින් පිටතට escape වන symlink එකක් සහිත source tree එකක් කිසිවක් copy කිරීමට පෙර ප්රතික්ෂේප කරයි.
- **Path containment** — install/upgrade/uninstall මඟින් ඕනෑම copy කිරීමක් හෝ recursive delete එකක් කිරීමට පෙර plugin directory එක සහ `manifest.main` managed plugin root එක **තුළ** resolve වන බව assert කරයි (tampered DB paths සහ `manifest.main` තුළ ඇති `../` traversal වලට එරෙහි ආරක්ෂාව). Activation මඟින් symlinks `realpath` භාවිතයෙන් resolve කර, plugin directory එකෙන් පිටතට escape වන entry point එකක් load කිරීම ප්රතික්ෂේප කරයි.
- **Optional integrity pin** — manifest එකක `integrity` (`sha256-<base64>`, SRI format) field එකක් ප්රකාශ කළ හැක. එය තිබේ නම්, loader එක load කරන අවස්ථාවේ entry file hash එක verify කර mismatch එකක් තිබේ නම් activate කිරීම ප්රතික්ෂේප කරයි. මෙය opt-in tamper-detection එකක් වන අතර **security boundary එකක් නොවේ**: loaded plugin එකකට කළ හැකි දේ මෙය සීමා නොකරයි.
- **No client credentials in hooks** — `onRequest`, `onResponse` සහ `onError` වෙත යවන context එකෙන්
  `authorization`, `x-api-key`, `proxy-authorization` සහ `cookie` headers ඉවත් කර ඇති අතර, API key record එකෙහි key
  value එකක් නොමැත (`redactPluginContext()` in `src/lib/plugins/hooks.ts`).

## ප්රකාශනය (`plugin.json`)

`PluginManifestSchema` (`src/lib/plugins/manifest.ts`) මගින් වලංගු වේ:

| ක්ෂේත්රය           | ටයිප් කරන්න | සටහන්                                                             |
| ------------------ | ----------- | ----------------------------------------------------------------- |
| `name`             | නූල්        | අවශ්ය; kebab-case (`^[a-z0-9-]+$`), අක්ෂර 1-100                   |
| `version`          | නූල්        | අවශ්ය; semver (`MAJOR.MINOR.PATCH`)                               |
| `description`      | string?     | ≤ 500 අක්ෂර                                                       |
| `author`           | string?     | ≤ අක්ෂර 200                                                       |
| `license`          | string?     | `MIT` වෙත පෙරනිමි                                                 |
| `main`             | string?     | ඇතුල්වීමේ ගොනුව; `index.js` වෙත පෙරනිමි                           |
| `source`           | enum?       | `local` \| `marketplace` ( `local` වෙත පෙරනිමි)                   |
| `tags`             | තන්තුව[]?   | ටැග් සොයන්න                                                       |
| `requires`         | වස්තුව?     | `{ omniroute?, permissions[] }`                                   |
| `hooks`            | වස්තුව?     | ප්ලගිනය ක්‍රියාත්මක කරන්නේ කුමන කොකුද යන්න ප්‍රකාශ කරන බූලියන්    |
| `skills`           | වස්තුව[]?   | විකල්ප කුසලතා අර්ථ දැක්වීම්                                       |
| `enabledByDefault` | බූලියන්?    | ස්ථාපනයේදී ස්වයංක්‍රීයව සක්‍රිය කරන්න                             |
| `configSchema`     | වස්තුව?     | වින්‍යාස ක්ෂේත්‍රවල සිතියම (`string`/`number`/`boolean`/`select`) |
| `integrity`        | string?     | විකල්ප `sha256-<base64>` ප්‍රවේශ-ගොනු පින්                        |

`network` / `file-read` / `file-write` / `env` / `exec` enum වෙතින් අවසර ලබා ගනී. ධාවන කාල බලපෑමක් ඇත්තේ `env` පමණි (දරුවා සඳහා තරමක් විශාල පරිසර විචල්‍ය අවසර ලැයිස්තුවක්); අනෙක් ඒවා ප්‍රකාශයන් වන අතර ඒවා බලාත්මක නොවේ.

## ජීවන චක්ර ප්රවාහය

```
install (POST /api/plugins, මාර්ගය)
  → මැනිෆෙස්ටය ස්කෑන්/වලංගු කරන්න → තාවකාලික ප්රදේශයට පිටපත් කරන්න → main ගොනුව නාමාවලිය තුළ ඇති බව තහවුරු කරන්න
  → ~/.omniroute/plugins/<name> වෙත පරමාණුකව නැවත නම් කරන්න → DB පේළියක් ඇතුළත් කරන්න
  → onInstall ක්රියාත්මක කරන්න → enabledByDefault නම්: activate

activate (POST /api/plugins/{name}/activate)
  → realpath අන්තර්ගතතා පරීක්ෂාව → loadPlugin() (ළමා ක්රියාවලියක් ආරම්භ කරන්න)
  → ප්රකාශිත hooks ලියාපදිංචි කරන්න → status = "active" → onActivate ක්රියාත්මක කරන්න

deactivate (POST /api/plugins/{name}/deactivate)
  → onDeactivate ක්රියාත්මක කරන්න (ලියාපදිංචිය ඉවත් කිරීමට පෙර) → hooks ලියාපදිංචිය ඉවත් කරන්න
  → ළමා ක්රියාවලිය නවත්වන්න → status = "inactive"

uninstall (DELETE /api/plugins/{name})
  → සක්රිය නම් deactivate කරන්න → onUninstall ක්රියාත්මක කරන්න
  → අන්තර්ගතතාව පරීක්ෂා කර plugin නාමාවලිය පුනරාවර්තීව මකන්න → DB පේළිය මකන්න
```

ස්ථාපිත අනුවාදයට වඩා මැනිෆෙස්ට් අනුවාදය **නියත වශයෙන්
නව** නාමාවලියක් සඳහා `install` නැවත ධාවනය කිරීමෙන් ස්වයංක්රීයව උත්ශ්රේණි කෙරේ (පිරිසිදු නැවත ස්ථාපනයක්; වින්යාසය
පෙරනිමි අගයන්ට යළි සකසයි). සමාන හෝ පැරණි අනුවාදයක් ප්රතික්ෂේප කෙරේ.

## දත්ත සමුදාය

`plugins` වගුව (`076_create_plugins.sql` සංක්රමණය):

| තීරුව           | වර්ගය   | සටහන්                                            |
| --------------- | ------- | ------------------------------------------------ |
| `id`            | TEXT PK | UUID                                             |
| `name`          | TEXT    | අනන්ය                                            |
| `version`       | TEXT    | semver; පෙරනිමිය `1.0.0`                         |
| `description`   | TEXT    | විකල්ප                                           |
| `author`        | TEXT    | විකල්ප                                           |
| `license`       | TEXT    | පෙරනිමිය `MIT`                                   |
| `main`          | TEXT    | ප්රවේශ ගොනුව; පෙරනිමිය `index.js`                |
| `source`        | TEXT    | පෙරනිමිය `local`                                 |
| `tags`          | TEXT    | JSON අරාව; පෙරනිමිය `[]`                         |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error` |
| `enabled`       | INT     | 0/1; පෙරනිමිය 0                                  |
| `manifest`      | TEXT    | සම්පූර්ණ මැනිෆෙස්ට් JSON                         |
| `config`        | TEXT    | JSON; පෙරනිමිය `{}`                              |
| `config_schema` | TEXT    | JSON; පෙරනිමිය `{}`                              |
| `hooks`         | TEXT    | ප්රකාශිත hook නාමවල JSON අරාව; පෙරනිමිය `[]`     |
| `permissions`   | TEXT    | JSON අරාව; පෙරනිමිය `[]`                         |
| `plugin_dir`    | TEXT    | නිරපේක්ෂ ස්ථාපන නාමාවලිය                         |
| `error_message` | TEXT    | `status = "error"` වූ විට සකසනු ලැබේ             |
| `installed_at`  | TEXT    | `datetime('now')`                                |
| `updated_at`    | TEXT    | `datetime('now')`                                |
| `activated_at`  | TEXT    | සක්රිය කිරීමේදී සකසනු ලැබේ                       |

Plugin ප්රමිතික/විශ්ලේෂණ අමතර වගුවල
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`) නිරීක්ෂණය කෙරේ.

## උපකරණ පුවරුව

`/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) හි ඇති උපකරණ පුවරුවේ පිටුව ටැබ් දෙකක් සපයයි:

- **ස්ථාපනය කර ඇත** — ස්ථාපිත ප්ලගීන ඒවායේ ප්‍රකාශිත කොකු, activate/deactivate ටොගල්, අස්ථාපනය කිරීමේ බොත්තම සහ "ප්ලගින සඳහා ස්කෑන්" ක්‍රියාව (`POST /api/plugins/scan`) සමඟ ලැයිස්තුගත කරයි.
- **වෙළඳපොළ** — අභිරුචි රෙජිස්ට්‍රි URL සැකසීමට ක්ෂේත්‍රයක් සහිත `GET /api/plugins/marketplace` වෙතින් නාමාවලිය පෙන්වයි.

OmniRoute ක්‍රියාවලියේ සම්පූර්ණ වරප්‍රසාද සහිතව ප්ලගීන ක්‍රියාත්මක වන බවට පිටුව සෑම විටම අනතුරු ඇඟවීමක් පෙන්වයි.

එක් ප්ලගින වින්‍යාස පිටුවක් `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`) හි ජීවත් වේ.

## මෙයද බලන්න

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  `/api/plugins` ලූප්බැක් සඳහා පමණක් (Tier 1) වන්නේ ඇයි
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — අදාළ කුසලතා රාමුව
  (`src/lib/skills/`); ප්ලගීනවලට තම manifest එක තුළ කුසලතා ප්රකාශ කළ හැක
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — සිදුවීම් මත පදනම් වූ පිටතට යන
  ඒකාබද්ධ කිරීම්
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  සෑම ප්ලගීන route එකක්ම දෝෂ ප්රතිචාර සඳහා භාවිත කරන `buildErrorBody()` රටාව

# OmniRoute Plugin SDK (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## ඉක්මන් ආරම්භය

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "my-plugin",
  priority: 50,
  onRequest: async (ctx) => {
    console.log(`Request ${ctx.requestId} for ${ctx.model}`);
  },
  onResponse: async (ctx, response) => {
    console.log(`Response for ${ctx.requestId}`);
    return response;
  },
  onError: async (ctx, error) => {
    console.error(`Error: ${error.message}`);
  },
});
```

## API යොමුව

### `definePlugin(def: PluginDefinition): Plugin`

පෙරනිමියෙන් ප්ලගින වස්තුවක් සාදන කර්මාන්තශාලා ශ්‍රිතය.

**පරාමිතීන්:**

- `name` (string, අවශ්‍ය) — ප්ලගින නම kebab-case
- `priority` (අංකය, විකල්ප, පෙරනිමිය: 100) — පහළ පළමුව ධාවනය වේ
- `enabled` (බූලියන්, විකල්ප, පෙරනිමිය: සත්‍ය) — ආරම්භය සබල කර තිබේද?
- `onRequest` (ක්‍රියාකාරීත්වය, විකල්ප) — කතාබස් හසුරුවන්නාට පෙර ධාවනය වේ
- `onResponse` (ක්‍රියාකාරීත්වය, විකල්ප) — කතාබස් හසුරුවන්නාට පසුව ධාවනය වේ
- `onError` (ක්‍රියාකාරීත්වය, විකල්ප) — හසුරුවන්නෙහි දෝෂය මත ධාවනය වේ

### `blockRequest(response?): BlockingHookResult`

ඉල්ලීම අවහිර කර විකල්ප වශයෙන් අභිරුචි ප්‍රතිචාරයක් ලබා දෙන්න.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

ඉල්ලුම් පත්‍රය සැපයුම්කරු වෙත ළඟා වීමට පෙර එය වෙනස් කරන්න.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

කොකු ප්‍රතිඵලයක් යනු ස්ථාවර විෂය පථයක් සහිත පැච් එකකි. `stream` සැමවිටම ඉල්ලීම පිළිගත් අගය තබා ගනී, එබැවින් කොක්කකට ප්‍රවාහය සහ ප්‍රවාහ නොවන අතර ඇමතුමක් මාරු කළ නොහැක. `model` වෙනස් කරන කොක්කක් API යතුරේ ආදර්ශ නීතිවලට එරෙහිව නැවත පරීක්ෂා කරනු ලැබේ: යතුර භාවිතා කළ හැකි ආකෘතියක් යොදනු ලැබේ, සහ යතුර භාවිතා නොකළ හැකි ආකෘතියක් 403 `plugin_block` ලෙස ලේබල් කර ඇති ඉල්ලීම අවහිර කරයි (ලොග් රේඛාව `plugin_body_patch_denied` එය වාර්තා කරයි). API යතුරක් නොමැති ඉල්ලීමක් හෝ ආදර්ශ රීතියක් නොමැති යතුරක් සීමා නොවේ. පණිවිඩ සහ නියැදි ක්ෂේත්‍ර තවමත් වෙනස් කළ හැක.

### `addMetadata(metadata): PluginResult`

ඉල්ලීම් සන්දර්භයට පාරදත්ත අමුණන්න.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## ප්ලගින සන්දර්භය (`PluginContext`)

| ක්ෂේත්රය     | ටයිප් කරන්න               | විස්තරය                        |
| ------------ | ------------------------- | ------------------------------ |
| `requestId`  | `string`                  | අද්විතීය ඉල්ලීම් හඳුනාගැනීම    |
| `model`      | `string`                  | ඉල්ලූ මාදිලියේ නම              |
| `provider`   | `string`                  | ඉලක්ක සපයන්නා ID               |
| `body`       | `Record<string, unknown>` | ශරීරය ඉල්ලන්න                  |
| `headers`    | `Record<string, string>`  | ඉල්ලීම් ශීර්ෂ (සටහන බලන්න)     |
| `metadata`   | `Record<string, unknown>` | විකෘති පාරදත්ත                 |
| `timestamp`  | `number`                  | කාල මුද්‍රාව ඉල්ලන්න           |
| `apiKeyInfo` | `object` (විකල්ප)         | API යතුරු පාරදත්ත (සටහන බලන්න) |

සන්දර්භය කිසිවිටක සේවාලාභියාගේ අක්තපත්‍ර රැගෙන නොයයි: `authorization`, `x-api-key`, `proxy-authorization` සහ `cookie` ශීර්ෂ ඉවත් කරනු ලැබේ (ඕනෑම ආවරණයක්), සහ `apiKeyInfo` යතුරේ පාර-දත්ත ( `id`, `name` සහ `scopes` වැනි) තබා ගනී නමුත් ප්‍රධාන අගය හෝ එහි ඇඟිලි සලකුණ `src/lib/plugins/hooks.ts` `redactPluginContext()` තුළ නොවේ. මෙය `onRequest`, `onResponse` සහ `onError` සඳහා අදාළ වේ.

## Manifest (`plugin.json`)

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "A sample plugin",
  "author": "your-name",
  "main": "index.js",
  "hooks": {
    "onRequest": { "enabled": true, "priority": 50 },
    "onResponse": true,
    "onError": false
  },
  "requires": {
    "permissions": ["network", "file-read"]
  },
  "enabledByDefault": false,
  "configSchema": {
    "apiKey": {
      "type": "string",
      "description": "API key for external service"
    },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

### Hook ප්රමුඛතාව

Hooks ප්රමුඛතාවක් සමඟ වින්යාස කළ හැකිය (අඩු අගය = පළමුව ක්රියාත්මක වේ):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

නැතහොත් සරල boolean අගයන් ලෙස (පෙරනිමි ප්රමුඛතාව 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## අවසර පද්ධතිය

පෙරනිමියෙන් ප්ලගින වේ** වැලි පෙට්ටිය දමා නැත** . සෑම සක්‍රිය ප්ලගිනයක්ම වෙනම සාමාන්‍ය Node.js ළමා ක්‍රියාවලියක් ලෙස ක්‍රියා කරයි ( `src/lib/plugins/loader.ts` හි`loadPlugin()` ) OmniRoute ලෙස එකම මෙහෙයුම් පද්ධති පරිශීලකයෙකු යටතේ, VM සන්දර්භය සහ Node.js අවසර ධජ නොමැතිව. ප්ලගින කේතයට `node:fs`, `node:child_process`, `fetch` සහ අනෙකුත් සෑම Node.js API භාවිතා කළ හැක : එය OmniRoute පරිශීලකයාට (දත්ත නාමාවලිය ඇතුළුව), වැඩසටහන් ක්‍රියාත්මක කර ජාලයට ළඟා විය හැකි ඕනෑම ගොනුවක් කියවීමට සහ ලිවීමට හැකිය.

මැනිෆෙස්ටයේ `requires.permissions` `network`, `file-read`, `file-write`, `env` සහ `exec` පිළිගනී. පෙරනිමි සැකසුම් සමඟින් `env` පමණක් ක්රියාත්මක වන විට ක්රියාත්මක වේ.

### ඇතුළත් වීමේ අවසර ආකෘතිය (`PLUGIN_PERMISSION_MODEL_ENABLED`)

`PLUGIN_PERMISSION_MODEL_ENABLED` විශේෂාංග ධජය ( `security` කාණ්ඩය,** පෙරනිමියෙන් අක්රිය** ) සෑම ප්ලගින ක්‍රියාවලියක්ම [Node.js අවසර ආකෘතියෙන්](https://nodejs.org/api/permissions.html) ආරම්භ කරයි (`--permission`, සහාය දක්වන සෑම Node.js රේඛාවකින්ම පිළිගනු ලැබේ: 22.22 +, 24 සහ 26). කොඩි `src/lib/plugins/permissionModel.ts` හි `buildPermissionModelArgs()` මගින් මැනිෆෙස්ටයෙන් ගොඩනගා ඇත. ප්ලගිනයක් සක්‍රිය වූ විට ධජය කියවනු ලැබේ, එබැවින් එය වෙනස් කිරීමෙන් පසුව සක්‍රිය කරන ලද ප්ලගීන සඳහා අදාළ වේ; එය යෙදීම සඳහා ධාවනය වන ප්ලගිනයක් අක්‍රිය කර සක්‍රිය කරන්න.

ප්ලගින දත්ත නාමාවලිය ප්ලගින මූලය අසල `plugin-data/<plugin-name>` වේ (පෙරනිමියෙන්`~/.omniroute/plugin-data/<plugin-name>`, `getPluginDataDir()`). ධජය ක්‍රියාත්මක වීමත් සමඟ, එහි මාර්ගය `PLUGIN_DATA_DIR` ලෙස ප්ලගිනය වෙත යවනු ලැබේ.

| අවසරය         | ෆ්ලෑග් ඔෆ් (පෙරනිමිය)                                                                                                                                                                                                                    | කොඩිය ඔන් කරන්න                                                                                                                                                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (කිසිවක් නැත) | OmniRoute පරිශීලකයාගේ සම්පූර්ණ වරප්‍රසාද.                                                                                                                                                                                                | ගොනුව කියවන්නේ ප්ලගින නාමාවලිය තුළ පමණි. ගොනුවක් ලියන්නේ නැත, ළමා ක්‍රියාවලි නැත, සේවක නූල් නැත, ස්වදේශීය ඇඩෝන නැත, WASI නැත.                                                                                                                             |
| `env`         | ප්ලගින ක්‍රියාවලියට `PORT`, `HOSTNAME`, `TZ` සහ `TMPDIR` ද ලැබේ. එසේ නොමැතිව එයට ලැබෙන්නේ `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` සහ `PLUGIN_NAME` ( Windows මත `SystemRoot` සහ `windir` එකතු කිරීම ) පමණි. | ධජය නිවා දැමීම හා සමානයි.                                                                                                                                                                                                                                 |
| `file-read`   | කිසිවක් නැත (ප්‍රකාශය පමණි).                                                                                                                                                                                                             | ප්ලගින දත්ත නාමාවලිය ද කියවිය හැකි බවට පත්වේ (අතුරුදහන් වුවහොත් එය සාදනු ලැබේ).                                                                                                                                                                           |
| `file-write`  | කිසිවක් නැත (ප්‍රකාශය පමණි).                                                                                                                                                                                                             | ප්ලගින දත්ත නාමාවලිය කියවිය හැකි සහ ලිවිය හැකි (`--allow-fs-write`) බවට පත් වේ. වෙන කිසිවක් ලිවිය නොහැක.                                                                                                                                                  |
| `exec`        | කිසිවක් නැත (ප්‍රකාශය පමණි).                                                                                                                                                                                                             | ළමා ක්රියාවලීන් සඳහා අවසර ඇත (`--allow-child-process`). Node.js `NODE_OPTIONS` හරහා ළමා Node.js ක්‍රියාවලීන් වෙත අවසර සලකුණු ලබා දෙයි, නමුත් වෙනත් ඕනෑම වැඩසටහනක් සීමාවකින් තොරව ක්‍රියාත්මක වේ, එබැවින් `exec` ඵලදායී ලෙස ගොනු පද්ධති සීමාවන් ඉවත් කරයි. |
| `network`     | කිසිවක් නැත (ප්‍රකාශය පමණි).                                                                                                                                                                                                             | කිසිවක් නැත. Node.js අවසර ආකෘතිය පිටතට යන ජාල ප්‍රවේශය සීමා නොකරයි, එබැවින් `network` ප්‍රකාශයක් ලෙස පවතින අතර කිසි විටෙකත් බලාත්මක නොවේ.                                                                                                                 |

තමන්ගේම නාමාවලියෙන් පිටත ගොනු කියවන බ්‍රේක්ස් ප්ලගීන මත ධජය හැරවීම (උදාහරණයක් ලෙස මාපිය `node_modules` වෙතින් විසඳන ලද මොඩියුලයක්), ඔවුන්ගේ දත්ත නාමාවලිය හැර වෙනත් ඕනෑම තැනක ලියන්න, නැතහොත් `exec` ප්‍රකාශ කිරීමකින් තොරව ක්‍රියාවලි බිහි කරන්න. ප්ලගිනය මත ධජය සමඟ වුවද ජාල ප්‍රවේශය තබා OmniRoute පරිශීලකයා ලෙස ක්‍රියා කරයි, එබැවින් ඔබ විශ්වාස කරන ප්ලගීන පමණක් ස්ථාපනය කරන්න.

## වින්‍යාස යෝජනා ක්‍රමය

`configSchema` හි වින්‍යාසගත කළ හැකි සැකසුම් නිර්වචනය කරන්න:

```json
{
  "configSchema": {
    "apiKey": { "type": "string", "description": "External API key" },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

ක්ෂේත්ර වර්ග: `string`, `number`, `boolean`, `select`

ක්ෂේත්ර විකල්ප: `default`, `min`, `max`, `enum`, `description`

වින්‍යාස අගයන් දත්ත ගබඩාවේ පවතින අතර උපකරණ පුවරු වින්‍යාස පිටුව හරහා ප්‍රවේශ විය හැක.

තැටි-ස්ථාපිත ප්ලගිනයකට සෑම කොක්කකම `ctx.config` ලෙස ස්වකීය වින්‍යාසය ලැබේ: `configSchema` පෙරනිමියෙන් සුරකින ලද අගයන්, ඇමතුම් වේලාවේදී කියවනු ලැබේ. `onResponse` `(ctx, response)` `onError` `(ctx, error)` ලෙසත්, `error` `{ name, message }` දක්වා අඩු කර ඇත; අගයන් දෙකම `ctx.response` සහ `ctx.error` ලෙසද ඇත.

`onRequest` `ctx.metadata` වෙත ලියන දේ, ආපසු දුන් හෝ නොදෙන දේ, `onRequest` මඟ හරින අසාර්ථක උත්සාහයක් ඇතුළුව, එම සේවාදායක ඉල්ලීමේ `onResponse` සහ `onError` වෙත දෘශ්‍යමාන වේ. ප්‍රවාහ-සම්පූර්ණ සිදුවීම පාර-දත්ත නොමැත: එය `requestId` මගින් සහසම්බන්ධ කරන්න.

## ගොඩනඟා ඇති සිදුවීම්

| සිදුවීම           | සිදුවන අවස්ථාව                            | දත්ත භාරය                     |
| ----------------- | ----------------------------------------- | ----------------------------- |
| `onRequest`       | කතාබස් හසුරුවනයට පෙර                      | ඉල්ලීම් සන්දර්භය              |
| `onResponse`      | කතාබස් හසුරුවනයෙන් පසු                    | ප්රතිචාර දත්ත                 |
| `onError`         | හසුරුවන දෝෂයකදී                           | දෝෂ වස්තුව                    |
| `onModelSelect`   | මාර්ගගත කිරීම සඳහා ආකෘතිය තෝරාගත් විට     | ආකෘති තොරතුරු                 |
| `onComboResolve`  | සංයුක්ත මාර්ගගත කිරීම විසඳූ විට           | සංයුක්ත ඉලක්ක                 |
| `onRateLimit`     | අනුපාත සීමාවට ළඟා වූ විට                  | සීමා තොරතුරු                  |
| `onQuotaExhaust`  | කෝටාව අවසන් වූ විට                        | කෝටා තොරතුරු                  |
| `onProviderError` | සපයන්නා දෝෂයක් ලබා දුන් විට               | දෝෂ විස්තර                    |
| `onStreamStart`   | SSE ප්රවාහය ආරම්භ වූ විට                  | ප්රවාහ තොරතුරු                |
| `onStreamEnd`     | SSE ප්රවාහය අවසන් වූ විට                  | ප්රවාහ සංඛ්යාලේඛන             |
| `onInstall`       | ප්ලගීනය ස්ථාපනය කළ විට                    | `{ name, version, manifest }` |
| `onActivate`      | ප්ලගීනය සක්රිය කළ විට                     | `{ name, version, manifest }` |
| `onDeactivate`    | ප්ලගීනය අක්රිය කළ විට                     | `{ name, version, manifest }` |
| `onUninstall`     | ප්ලගීනය අස්ථාපනය කළ විට (ගොනු මැකීමට පෙර) | `{ name, version, manifest }` |

## උදාහරණ

### ලොගර් ඉල්ලන්න

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### අනුපාත සීමාව

```ts
import { definePlugin, blockRequest } from "omniroute/plugins/sdk";

const requests = new Map<string, number[]>();

export default definePlugin({
  name: "rate-limiter",
  priority: 10,
  onRequest: async (ctx) => {
    const key = ctx.apiKeyInfo?.id || "anonymous";
    const now = Date.now();
    const window = 60000; // 1 minute
    const maxRequests = 100;

    const timestamps = (requests.get(key) || []).filter((t) => t > now - window);
    timestamps.push(now);
    requests.set(key, timestamps);

    if (timestamps.length > maxRequests) {
      return blockRequest({ error: "Rate limit exceeded", status: 429 });
    }
  },
});
```

### ප්‍රතිචාර ට්‍රාන්ස්ෆෝමරය

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "response-transformer",
  onResponse: async (ctx, response) => {
    if (response.choices) {
      response.choices = response.choices.map((c: any) => ({
        ...c,
        message: { ...c.message, content: c.message.content.trim() },
      }));
    }
    return response;
  },
});
```

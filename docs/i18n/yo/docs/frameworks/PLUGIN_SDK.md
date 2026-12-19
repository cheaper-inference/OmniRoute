# OmniRoute Plugin SDK (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Ibẹrẹ kiakia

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

## API Reference

### `definePlugin(def: PluginDefinition): Plugin`

Iṣẹ ile-iṣẹ ti o ṣẹda ohun itanna kan pẹlu awọn aiyipada.

**Awọn paramita:**

- `name` (okun, beere) orukọ itanna — ni kebab-case
- `priority` (nọmba, iyan, aiyipada: 100) — Isalẹ nṣiṣẹ akọkọ
- `enabled` (boolean, iyan, aiyipada: otitọ) — Ibẹrẹ ṣiṣẹ bi?
- `onRequest` (iṣẹ, iyan) — Ṣiṣe ṣaaju oluṣakoso iwiregbe
- `onResponse` (iṣẹ, iyan) — Ṣiṣe lẹhin oluṣakoso iwiregbe
- `onError` (iṣẹ, iyan) — Ṣiṣe lori aṣiṣe olutọju

### `blockRequest(response?): BlockingHookResult`

Dina ibeere naa ki o da esi aṣa pada ni yiyan.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Ṣe atunṣe ara ibeere ṣaaju ki o de ọdọ olupese.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Abajade kio kan jẹ alemo pẹlu aaye ti o wa titi. `stream` nigbagbogbo tọju iye ti ibeere ti o gba pẹlu, nitorinaa kio ko le yipada ipe laarin ṣiṣanwọle ati ti kii ṣe ṣiṣanwọle. Ìkọ kan ti o yipada `model` jẹ ayẹwo lẹẹkansii lodi si awọn ofin awoṣe bọtini API : awoṣe ti bọtini le lo ni a lo, ati pe awoṣe kan le ma lo ohun amorindun ti ibeere naa pẹlu aami 403 `plugin_block` (laini log `plugin_body_patch_denied` ṣe igbasilẹ rẹ). Ibere ti ko si bọtini API, tabi bọtini kan ti ko si ofin awoṣe, ko ni ihamọ. Awọn ifiranṣẹ ati awọn aaye iṣapẹẹrẹ le tun yipada.

### `addMetadata(metadata): PluginResult`

So metadata si ipo ibeere.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Ọrọ itanna (`PluginContext`)

| Aaye         | Iru                       | Apejuwe                          |
| ------------ | ------------------------- | -------------------------------- |
| `requestId`  | `string`                  | Oto ìbéèrè idamo                 |
| `model`      | `string`                  | Ti beere orukọ awoṣe             |
| `provider`   | `string`                  | Olupese afojusun ID              |
| `body`       | `Record<string, unknown>` | Beere ara                        |
| `headers`    | `Record<string, string>`  | Beere awọn akọle (wo akọsilẹ)    |
| `metadata`   | `Record<string, unknown>` | metadata iyipada                 |
| `timestamp`  | `number`                  | Beere timestamp                  |
| `apiKeyInfo` | `object` (aṣayan)         | metadata bọtini API (wo akọsilẹ) |

Ayika ko gbe awọn iwe-ẹri alabara: `authorization`, `x-api-key`, `proxy-authorization` ati awọn akọle `cookie` kuro (eyikeyi casing), ati `apiKeyInfo` tọju metadata bọtini (gẹgẹbi `id`, `name` ati `scopes`) ṣugbọn kii ṣe iye bọtini tabi itẹka rẹ (`redactPluginContext()` ni `src/lib/plugins/hooks.ts`). Eyi kan si `onRequest`, `onResponse` ati `onError`.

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

### Ipò Àṣíwájú Hook

A lè ṣètò àwọn hook pẹ̀lú ipò àṣíwájú (tí ó kéré = ó máa ṣiṣẹ́ kọ́kọ́):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Tàbí gẹ́gẹ́ bí àwọn boolean rírọrùn (ipò àṣíwájú àìpé 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Eto igbanilaaye

Nipa aiyipada awọn afikun ni** ko sandboxed** . Ohun itanna kọọkan n ṣiṣẹ bi lọtọ, ilana ọmọ Node.js lasan (`loadPlugin()` ni `src/lib/plugins/loader.ts`) labẹ olumulo ẹrọ ṣiṣe kanna bi OmniRoute, laisi ipo VM ati ko si awọn asia igbanilaaye Node.js. Awọn koodu itanna le lo `node:fs`, `node:child_process`, `fetch` ati gbogbo Node.js API miiran: o le ka ati kọ faili eyikeyi ti olumulo OmniRoute le (pẹlu itọsọna data), ṣiṣe awọn eto ati de nẹtiwọki.

`requires.permissions` farahan gba `network`, `file-read`, `file-write`, `env` ati `exec`. Pẹlu awọn eto aiyipada nikan `env` ni ipa ni akoko asiko.

### Awoṣe igbanilaaye ijade (`PLUGIN_PERMISSION_MODEL_ENABLED`)

Asia ẹya `PLUGIN_PERMISSION_MODEL_ENABLED` (ẹka `security`,** pipa nipa aiyipada** ) bẹrẹ ilana itanna kọọkan pẹlu [awoṣe igbanilaaye Node.js](https://nodejs.org/api/permissions.html) (`--permission`, ti a gba nipasẹ gbogbo laini Node.js ti o ni atilẹyin: 22.22 +, 24 ati 26). Awọn asia ti wa ni itumọ ti lati ifihan nipasẹ `buildPermissionModelArgs()` ni `src/lib/plugins/permissionModel.ts`. Awọn asia ti wa ni ka nigbati ohun itanna wa ni mu ṣiṣẹ, ki o kan si awọn afikun mu ṣiṣẹ lẹhin ti awọn ayipada; mu maṣiṣẹ ati mu ohun itanna nṣiṣẹ ṣiṣẹ lati lo.

Itọsọna data itanna jẹ `plugin-data/<plugin-name>` lẹgbẹẹ gbongbo itanna (`~/.omniroute/plugin-data/<plugin-name>` nipasẹ aiyipada, `getPluginDataDir()`). Pẹlu asia ti wa ni titan, ọna rẹ ti kọja si ohun itanna bi `PLUGIN_DATA_DIR`.

| Igbanilaaye  | Pa asia (aiyipada)                                                                                                                                                                                                      | Flag lori                                                                                                                                                                                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (ko si)      | Awọn anfani ni kikun ti olumulo OmniRoute.                                                                                                                                                                              | Faili ka nikan inu ilana itanna. Ko si faili ti o kọwe, ko si awọn ilana ọmọ, ko si awọn okun oṣiṣẹ, ko si awọn addons abinibi, ko si WASI.                                                                                                          |
| `env`        | Ilana itanna tun gba `PORT`, `HOSTNAME`, `TZ` ati `TMPDIR`. Laisi rẹ, o gba `PATH` nikan, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` ati `PLUGIN_NAME` (pẹlu `SystemRoot` ati `windir` lori Windows). | Kanna bi pẹlu pa asia.                                                                                                                                                                                                                               |
| `file-read`  | Kò si (ìkéde nikan).                                                                                                                                                                                                    | Itọsọna data itanna tun di kika (o ṣẹda ti o ba sonu).                                                                                                                                                                                               |
| `file-write` | Kò si (ìkéde nikan).                                                                                                                                                                                                    | Itọsọna data itanna naa di kika ati kikọ (`--allow-fs-write`). Ko si ohun miiran ni kikọ.                                                                                                                                                            |
| `exec`       | Kò si (ìkéde nikan).                                                                                                                                                                                                    | Awọn ilana ọmọde ni a gba laaye (`--allow-child-process`). Node.js gba awọn asia igbanilaaye si awọn ilana Node.js ọmọ nipasẹ `NODE_OPTIONS`, ṣugbọn eyikeyi eto miiran nṣiṣẹ laisi awọn ihamọ, nitorina `exec` gbe awọn opin-eto faili lọ daradara. |
| `network`    | Kò si (ìkéde nikan).                                                                                                                                                                                                    | Ko si. Awoṣe igbanilaaye Node.js ni ihamọ iraye si nẹtiwọọki ti njade, nitorinaa `network` duro ni ikede kan ko si fi agbara mu rara.                                                                                                                |

Titan asia lori awọn afikun fifọ ti o ka awọn faili ni ita itọsọna tiwọn (fun apẹẹrẹ module ti o yanju lati ọdọ obi `node_modules`), kọ nibikibi ṣugbọn ilana data wọn, tabi awọn ilana spawn laisi ikede `exec`. Paapaa pẹlu asia lori ohun itanna ntọju iraye si nẹtiwọọki ati ṣiṣe bi olumulo OmniRoute, nitorinaa fi sori ẹrọ awọn afikun nikan ti orisun ti o gbẹkẹle.

## Iṣeto atunto

Ṣe alaye awọn eto atunto ni `configSchema`:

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

Awọn iru aaye: `string`, `number`, `boolean`, `select`

Awọn aṣayan aaye: `default`, `min`, `max`, `enum`, `description`

Awọn iye atunto wa ni iduro ninu aaye data ati wiwọle nipasẹ oju-iwe atunto dasibodu.

Ohun itanna ti a fi sori ẹrọ disiki gba atunto tirẹ bi `ctx.config` lori gbogbo kio: awọn aiyipada `configSchema` ti o bori nipasẹ awọn iye ti o fipamọ, ka ni akoko ipe. `onResponse` a npe ni `(ctx, response)` ati `onError` `(ctx, error)`, pelu `error` din si `{ name, message }`; awọn iye mejeeji tun wa bi `ctx.response` ati `ctx.error`.

Ohun ti `onRequest` kọwe si `ctx.metadata`, pada tabi rara, han si `onResponse` ati `onError` ti ibeere alabara kanna, pẹlu igbiyanju ikuna ti o fo `onRequest`. Iṣẹlẹ ipari ṣiṣan naa ko ni metadata kankan: ṣe atunṣe nipasẹ `requestId`.

## Àwọn Ìṣẹ̀lẹ̀ Tí A Kọ́ Sínú Ètò

| Ìṣẹ̀lẹ̀             | Ìgbà tí ó máa ń ṣẹlẹ̀                                    | Payload                       |
| ----------------- | ------------------------------------------------------- | ----------------------------- |
| `onRequest`       | Ṣáájú chat handler                                      | Àyíká request                 |
| `onResponse`      | Lẹ́yìn chat handler                                      | Dátà response                 |
| `onError`         | Nígbà àṣìṣe handler                                     | Object àṣìṣe                  |
| `onModelSelect`   | Nígbà tí a bá yan model fún routing                     | Àlàyé model                   |
| `onComboResolve`  | Nígbà tí a bá yanjú combo routing                       | Àwọn ibi-àfojúsùn combo       |
| `onRateLimit`     | Nígbà tí a bá dé òpin rate                              | Àlàyé òpin                    |
| `onQuotaExhaust`  | Nígbà tí quota bá tán                                   | Àlàyé quota                   |
| `onProviderError` | Nígbà tí provider bá dá àṣìṣe padà                      | Àwọn kúlẹ̀kúlẹ̀ àṣìṣe           |
| `onStreamStart`   | Nígbà tí stream SSE bá bẹ̀rẹ̀                             | Àlàyé stream                  |
| `onStreamEnd`     | Nígbà tí stream SSE bá parí                             | Àwọn ìṣirò stream             |
| `onInstall`       | Nígbà tí a bá fi plugin sí ẹrọ                          | `{ name, version, manifest }` |
| `onActivate`      | Nígbà tí a bá mú plugin ṣiṣẹ́                            | `{ name, version, manifest }` |
| `onDeactivate`    | Nígbà tí a bá dá plugin dúró                            | `{ name, version, manifest }` |
| `onUninstall`     | Nígbà tí a bá yọ plugin kúrò (ṣáájú pípa àwọn fáìlì rẹ́) | `{ name, version, manifest }` |

## Awọn apẹẹrẹ

### Beere Logger

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Idiwọn Oṣuwọn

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

### Amunawa idahun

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

# OmniRoute Plugin SDK (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Bidu malajr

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

## API Referenza

### `definePlugin(def: PluginDefinition): Plugin`

Funzjoni tal-fabbrika li toħloq oġġett Plugin b'inadempjenzi.

**Parametri:**

- `name` (string, meħtieġ) — Isem tal-plugin f'kebab-case
- `priority` (numru, fakultattiv, default: 100) — Lower runs first
- `enabled` (boolean, fakultattiv, default: veru) — Start attivat?
- `onRequest` (funzjoni, fakultattiva) — Tiġi qabel iċ-chat handler
- `onResponse` (funzjoni, mhux obbligatorja) — Tiġri wara l-immaniġġjar taċ-chat
- `onError` (funzjoni, mhux obbligatorja) — Tiġi fuq żball tal-handler

### `blockRequest(response?): BlockingHookResult`

Imblokka t-talba u b'għażla rritorna tweġiba personalizzata.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Immodifika l-korp tat-talba qabel ma jasal għand il-fornitur.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Riżultat tal-ganċ huwa garża b'ambitu fiss. `stream` dejjem iżomm il-valur li t-talba ġiet ammessa bih, allura ganċ ma jistax jaqleb sejħa bejn streaming u non-streaming. Ganċ li jibdel `model` jerġa' jiġi ċċekkjat kontra r-regoli mudell taċ-ċavetta API : jiġi applikat mudell li ċ-ċavetta tista' tuża, u mudell li ċ-ċavetta ma tistax tuża jimblokka t-talba bit-tikketta 403 `plugin_block` (il-linja log `plugin_body_patch_denied` tirreġistraha). Talba mingħajr ċavetta API, jew ċavetta mingħajr regola mudell, mhix ristretta. Il-messaġġi u l-oqsma tat-teħid tal-kampjuni xorta jistgħu jinbidlu.

### `addMetadata(metadata): PluginResult`

Ehmeż metadata mal-kuntest tat-talba.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Plugin Context (`PluginContext`)

| Qasam        | Tip                          | Deskrizzjoni                          |
| ------------ | ---------------------------- | ------------------------------------- |
| `requestId`  | `string`                     | Identifikatur uniku tat-talba         |
| `model`      | `string`                     | Isem tal-mudell mitlub                |
| `provider`   | `string`                     | Target provider ID                    |
| `body`       | `Record<string, unknown>`    | Korp talba                            |
| `headers`    | `Record<string, string>`     | Intestaturi tat-talba (ara n-nota)    |
| `metadata`   | `Record<string, unknown>`    | Metadata mutevoli                     |
| `timestamp`  | `number`                     | Itlob it-timbru taż-żmien             |
| `apiKeyInfo` | `object` (mhux obbligatorju) | metadata taċ-ċavetta API (ara n-nota) |

Il-kuntest qatt ma jġorr il-kredenzjali tal-klijent: l-intestaturi `authorization`, `x-api-key`, `proxy-authorization` u `cookie` jitneħħew (kwalunkwe casing), u `apiKeyInfo` iżomm il-metadejta taċ-ċavetta (bħal `id`, `name` u `scopes`) iżda mhux il-valur taċ-ċavetta jew il-marki tas-swaba tagħha (`redactPluginContext()` in `src/lib/plugins/hooks.ts`). Dan japplika għal `onRequest`, `onResponse` u `onError`.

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

### Prijorità tal-Hook

Il-hooks jistgħu jiġu kkonfigurati bi prijorità (aktar baxxa = titħaddem l-ewwel):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Jew bħala valuri boolean sempliċi (prijorità predefinita 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Sistema ta' Permess

B'mod awtomatiku plugins huma** mhux sandboxed** . Kull plugin attiv jaħdem bħala proċess Node.js child separat u ordinarju (`loadPlugin()` `src/lib/plugins/loader.ts`) taħt l-istess utent tas-sistema operattiva bħal OmniRoute, mingħajr l-ebda kuntest VM u l-ebda bnadar ta 'permess Node.js. Il-kodiċi tal-plugin jista 'juża `node:fs`, `node:child_process`, `fetch` u kull Node.js API ieħor : jista' jaqra u jikteb kwalunkwe fajl li l-utent OmniRoute jista '(inkluż id-direttorju tad-dejta), iħaddem programmi u jilħaq in-netwerk.

`requires.permissions` tal-manifest jaċċetta `network`, `file-read`, `file-write`, `env` u `exec`. Bl-issettjar default `env` biss għandu effett waqt ir-runtime.

### Mudell ta' permess ta' Opt-in (`PLUGIN_PERMISSION_MODEL_ENABLED`)

Il-bandiera tal-karatteristika `PLUGIN_PERMISSION_MODEL_ENABLED` (kategorija `security`,** mitfi awtomatikament** ) jibda kull proċess ta 'plugin bil [-mudell ta' permess Node.js](https://nodejs.org/api/permissions.html) (`--permission`, aċċettat minn kull linja Node.js appoġġjata: 22.22 +, 24 u 26). Il-bnadar huma mibnija mill-manifest minn `buildPermissionModelArgs()` `src/lib/plugins/permissionModel.ts`. Il-bandiera tinqara meta plugin jiġi attivat, għalhekk japplika għal plugins attivati wara l-bidla; iddiżattiva u attiva plugin li jaħdem biex tapplikah.

Id-direttorju tad-dejta tal-plugin huwa `plugin-data/<plugin-name>` ħdejn l-għerq tal-plugin (`~/.omniroute/plugin-data/<plugin-name>` awtomatikament, `getPluginDataDir()`). Bil-bandiera mixgħula, it-triq tagħha tiġi mgħoddija lill-plugin bħala `PLUGIN_DATA_DIR`.

| Permess      | Bandiera mitfija (default)                                                                                                                                                                                                                    | Bandiera mixgħula                                                                                                                                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (xejn)       | Privileġġi sħaħ tal-utent OmniRoute.                                                                                                                                                                                                          | Il-fajl jaqra biss ġewwa d-direttorju tal-plugin. L-ebda fajl jikteb, l-ebda proċessi tfal, l-ebda ħajt tal-ħaddiema, l-ebda addons indiġeni, l-ebda WASI.                                                                                                                                    |
| `env`        | Il-proċess tal-plugin jirċievi wkoll `PORT`, `HOSTNAME`, `TZ` u `TMPDIR`. Mingħajrha, tirċievi biss `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` and `PLUGIN_NAME` (flimkien ma `SystemRoot` u `windir` fuq Windows). | L-istess bħall-bandiera mitfija.                                                                                                                                                                                                                                                              |
| `file-read`  | Xejn (dikjarazzjoni biss).                                                                                                                                                                                                                    | Id-direttorju tad-dejta tal-plugin isir ukoll jinqara (jinħoloq jekk nieqes).                                                                                                                                                                                                                 |
| `file-write` | Xejn (dikjarazzjoni biss).                                                                                                                                                                                                                    | Id-direttorju tad-dejta tal-plugin isir jinqara u jinkiteb (`--allow-fs-write`). Xejn aktar ma jista 'jinkiteb.                                                                                                                                                                               |
| `exec`       | Xejn (dikjarazzjoni biss).                                                                                                                                                                                                                    | Il-proċessi tat-tfal huma permessi (`--allow-child-process`). Node.js jgħaddi l-bnadar tal-permess lil proċessi Node.js tfal permezz ta' `NODE_OPTIONS`, iżda kwalunkwe programm ieħor jaħdem mingħajr restrizzjonijiet, għalhekk `exec` effettivament ineħħi l-limiti tas-sistema tal-fajls. |
| `network`    | Xejn (dikjarazzjoni biss).                                                                                                                                                                                                                    | Xejn. Il-mudell tal-permess Node.js ma jirrestrinġix l-aċċess għan-netwerk 'il barra, għalhekk `network` jibqa' dikjarazzjoni u qatt ma jiġi infurzat.                                                                                                                                        |

Li tixgħel il-bandiera tkisser plugins li jaqraw fajls barra mid-direttorju tagħhom stess (pereżempju modulu solvut minn ġenitur `node_modules`), jiktbu kullimkien ħlief id-direttorju tad-dejta tagħhom, jew ibid proċessi mingħajr ma jiddikjaraw `exec`. Anke bil-bandiera fuq il-plugin iżomm aċċess għan-netwerk u jaħdem bħala l-utent OmniRoute, għalhekk installa biss plugins li s-sors tagħhom tafda.

## Skema tal-Konfigurazzjoni

Iddefinixxi settings konfigurabbli `configSchema`:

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

Tipi ta' qasam: `string`, `number`, `boolean`, `select`

Għażliet tal-qasam: `default`, `min`, `max`, `enum`, `description`

Il-valuri tal-konfigurazzjoni huma persistenti fid-database u aċċessibbli permezz tal-paġna tal-konfigurazzjoni tad-dashboard.

Plugin installat fuq id-diska jirċievi l-konfigurazzjoni tiegħu stess bħala `ctx.config` fuq kull ganċ: iż- `configSchema` defaults jinbdew mill-valuri ssejvjati, jinqraw fil-ħin tas-sejħa. `onResponse` jissejjaħ bħala `(ctx, response)` u `onError` bħala `(ctx, error)`, bi `error` imnaqqas għal `{ name, message }`; iż-żewġ valuri huma wkoll disponibbli bħala `ctx.response` u `ctx.error`.

Dak `onRequest` jikteb lil `ctx.metadata`, ritornat jew le, huwa viżibbli għal `onResponse` u `onError` tal-istess talba tal-klijent, inkluż tentattiv ta' failover li taqbeż `onRequest`. L-avveniment tat-tlestija tan-nixxiegħa ma jġorr l-ebda metadejta: jikkorrelaha `requestId`.

## Avvenimenti Inkorporati

| Avveniment        | Meta                                                       | Payload                       |
| ----------------- | ---------------------------------------------------------- | ----------------------------- |
| `onRequest`       | Qabel il-handler taċ-chat                                  | Kuntest tat-talba             |
| `onResponse`      | Wara l-handler taċ-chat                                    | Data tar-rispons              |
| `onError`         | Meta jseħħ żball fil-handler                               | Oġġett tal-iżball             |
| `onModelSelect`   | Meta jintgħażel mudell għar-routing                        | Informazzjoni dwar il-mudell  |
| `onComboResolve`  | Meta jiġi riżolt ir-routing tal-combo                      | Destinazzjonijiet tal-combo   |
| `onRateLimit`     | Meta jintlaħaq il-limitu tar-rata                          | Informazzjoni dwar il-limitu  |
| `onQuotaExhaust`  | Meta tiġi eżawrita l-kwota                                 | Informazzjoni dwar il-kwota   |
| `onProviderError` | Meta l-provider jirritorna żball                           | Dettalji tal-iżball           |
| `onStreamStart`   | Meta jibda l-stream SSE                                    | Informazzjoni dwar l-stream   |
| `onStreamEnd`     | Meta jintemm l-stream SSE                                  | Statistika tal-stream         |
| `onInstall`       | Meta jiġi installat il-plugin                              | `{ name, version, manifest }` |
| `onActivate`      | Meta jiġi attivat il-plugin                                | `{ name, version, manifest }` |
| `onDeactivate`    | Meta jiġi diżattivat il-plugin                             | `{ name, version, manifest }` |
| `onUninstall`     | Meta jiġi diżinstallat il-plugin (qabel jitħassru l-files) | `{ name, version, manifest }` |

## Eżempji

### Talba Logger

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Limitatur tar-Rata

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

### Transformer ta' Rispons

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

# OmniRoute Plugin SDK (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Tús Tapa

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

## Tagairt API

### `definePlugin(def: PluginDefinition): Plugin`

Feidhm mhonarcha a chruthaíonn réad Breiseán le réamhshocruithe.

**Paraiméadair:**

- `name` (teaghrán, riachtanach) — Ainm an bhreiseáin sa chás ceibeab
- `priority` (uimhir, roghnach, réamhshocraithe: 100) — Ritheann níos ísle ar dtús
- `enabled` (boolean, roghnach, réamhshocraithe: fíor) — Tosaigh cumasaithe?
- `onRequest` (feidhm, roghnach) — Ritheann sé roimh an láimhseálaí comhrá
- `onResponse` (feidhm, roghnach) — Ritheann tar éis an láimhseálaí comhrá
- `onError` (feidhm, roghnach) — Ritheann sé ar earráid láimhseálaí

### `blockRequest(response?): BlockingHookResult`

Cuir bac ar an iarratas agus seol freagra saincheaptha ar ais go roghnach.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Déan an comhlacht iarratais a mhodhnú sula sroicheann sé an soláthraí.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Is paiste é toradh hook le raon feidhme seasta. Coinníonn `stream` an luach ar glacadh leis an iarratas i gcónaí, mar sin ní féidir le hook glao a athrú idir sruthú agus neamhshruthú. Déantar dubhán a athraíonn `model` a sheiceáil arís i gcoinne rialacha samhail na heochrach API : cuirtear múnla a fhéadfaidh an eochair a úsáid i bhfeidhm, agus múnla nach féidir leis an eochair úsáid a bhaint as bloic leis an iarratas lipéadaithe 403 `plugin_block` (taifeadann an loglíne `plugin_body_patch_denied` é). Níl srian ar iarratas gan eochair API, nó eochair gan riail mhúnla. Is féidir teachtaireachtaí agus réimsí samplála a athrú fós.

### `addMetadata(metadata): PluginResult`

Ceangail meiteashonraí le comhthéacs an iarratais.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Comhthéacs an Bhreiseáin (`PluginContext`)

| Réimse       | Cineál                    | Cur síos                               |
| ------------ | ------------------------- | -------------------------------------- |
| `requestId`  | `string`                  | Aitheantóir iarratais uathúil          |
| `model`      | `string`                  | Ainm múnla iarrtha                     |
| `provider`   | `string`                  | Soláthraí sprice ID                    |
| `body`       | `Record<string, unknown>` | Comhlacht iarratais                    |
| `headers`    | `Record<string, string>`  | Ceanntásca iarratais (féach nóta)      |
| `metadata`   | `Record<string, unknown>` | Meiteashonraí mutable                  |
| `timestamp`  | `number`                  | Stampa ama iarratais                   |
| `apiKeyInfo` | `object` (roghnach)       | meiteashonraí eochair API (féach nóta) |

Ní iompraíonn an comhthéacs dintiúir an chliaint riamh: baintear na ceanntásca `authorization`, `x-api-key`, `proxy-authorization` agus `cookie` (aon chásáil), agus coinníonn `apiKeyInfo` meiteashonraí na heochrach (ar nós `id`, `name` agus `scopes`) ach ní an eochairluach ná a méarlorg (`redactPluginContext()` in `src/lib/plugins/hooks.ts`). Baineann sé seo le `onRequest`, `onResponse` agus `onError`.

## Lastliosta (`plugin.json`)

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

### Tosaíocht na gCrúcaí

Is féidir crúcaí a chumrú le tosaíocht (luach níos ísle = ritheann sé ar dtús):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Nó mar luachanna simplí boolean (tosaíocht réamhshocraithe 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Córas Ceada

De réir réamhshocraithe tá forlíontáin** ní sandboxed** . Ritheann gach breiseán gníomhach mar ghnáthphróiseas linbh Node.js ar leith (`loadPlugin()` in `src/lib/plugins/loader.ts`) faoin úsáideoir córais oibriúcháin céanna le OmniRoute, gan comhthéacs VM agus gan aon bhratacha cead Node.js. Is féidir le cód breiseán `node:fs`, `node:child_process`, `fetch` agus gach ceann eile Node.js API a úsáid : is féidir leis aon chomhad a léamh agus a scríobh is féidir leis an úsáideoir OmniRoute (lena n-áirítear an t-eolaire sonraí), cláir a reáchtáil agus an líonra a bhaint amach.

Glacann `requires.permissions` an fhorógra `network`, `file-read`, `file-write`, `env` agus `exec`. Leis na socruithe réamhshocraithe, ní bhíonn éifeacht ag `env` ach ag am rite.

### Múnla cead liostála (`PLUGIN_PERMISSION_MODEL_ENABLED`)

Bratach na gné `PLUGIN_PERMISSION_MODEL_ENABLED` (catagóir `security`,** as de réir réamhshocraithe** ) a thosaíonn gach próiseas breiseán leis an [múnla cead Node.js](https://nodejs.org/api/permissions.html) (`--permission`, glactha ag gach líne Node.js tacaithe: 22.22 +, 24 agus 26). Tógtar na bratacha ón léiriú ag `buildPermissionModelArgs()` in `src/lib/plugins/permissionModel.ts`. Léitear an bhratach nuair a ghníomhaítear breiseán, mar sin baineann sé le forlíontáin a ghníomhaítear tar éis an athraithe; díghníomhachtaigh agus gníomhachtaigh breiseán reatha chun é a chur i bhfeidhm.

Tá an t-eolaire sonraí breiseán `plugin-data/<plugin-name>` in aice le fréamh an bhreiseáin (`~/.omniroute/plugin-data/<plugin-name>` de réir réamhshocraithe, `getPluginDataDir()`). Agus an bhratach ar siúl, cuirtear a chonair ar aghaidh chuig an mbreiseán mar `PLUGIN_DATA_DIR`.

| Cead         | Bratach as (réamhshocraithe)                                                                                                                                                                                                                       | Bratach ar                                                                                                                                                                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (aon cheann) | Pribhléidí iomlána an úsáideora OmniRoute.                                                                                                                                                                                                         | Ní léann an comhad ach taobh istigh den eolaire breiseán. Ní scríobhann aon chomhad, níl aon phróiseáil ag leanaí, níl aon snáitheanna oibrí, gan aon bhreiseáin dhúchasacha, gan aon WASI.                                                                         |
| `env`        | Faigheann an próiseas breiseán freisin `PORT`, `HOSTNAME`, `TZ` agus `TMPDIR`. Gan é, ní fhaigheann sé ach `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` agus `PLUGIN_NAME` ( móide `SystemRoot` agus `windir` ar Windows). | Mar an gcéanna leis an mbratach as.                                                                                                                                                                                                                                 |
| `file-read`  | Ceann ar bith (dearbhú amháin).                                                                                                                                                                                                                    | Éiríonn an t-eolaire sonraí breiseán inléite freisin (cruthaítear é má tá sé in easnamh).                                                                                                                                                                           |
| `file-write` | Ceann ar bith (dearbhú amháin).                                                                                                                                                                                                                    | Éiríonn an t-eolaire sonraí breiseán inléite agus inscríofa (`--allow-fs-write`). Níl aon rud eile inscríofa.                                                                                                                                                       |
| `exec`       | Ceann ar bith (dearbhú amháin).                                                                                                                                                                                                                    | Ceadaítear próisis linbh (`--allow-child-process`). Cuireann Node.js na bratacha ceada ar aghaidh chuig próisis Node.js linbh trí `NODE_OPTIONS`, ach ritheann aon chlár eile gan srianta, mar sin ardaíonn `exec` teorainneacha an chórais comhad go héifeachtach. |
| `network`    | Ceann ar bith (dearbhú amháin).                                                                                                                                                                                                                    | Dada. Ní chuireann an tsamhail cead Node.js srian ar rochtain líonra amach, mar sin fanann `network` dearbhú agus ní chuirtear i bhfeidhm riamh é.                                                                                                                  |

Ag casadh an bhratach ar breiseán sosanna a léann comhaid lasmuigh dá eolaire féin (mar shampla modúl a réitíodh ó thuismitheoir `node_modules`), scríobh áit ar bith ach a eolaire sonraí, nó próisis sceite gan `exec` a dhearbhú . Fiú agus an bhratach ar an mbreiseán coinníonn rochtain líonra agus ritheann sé mar an t-úsáideoir OmniRoute, mar sin suiteáil ach forlíontáin a bhfuil muinín agat a foinse.

## Scéimre Cumraíochta

Sainmhínigh socruithe inchumraithe i `configSchema`:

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

Cineálacha réimse: `string`, `number`, `boolean`, `select`

Roghanna réimse: `default`, `min`, `max`, `enum`, `description`

Tá luachanna cumraíochta fós sa bhunachar sonraí agus is féidir iad a rochtain ar leathanach cumraíochta an deais.

Faigheann breiseán diosca-suiteáilte a chumraíocht féin mar `ctx.config` ar gach crúca: na mainneachtainí `configSchema` sáraithe ag na luachanna sábháilte, léite ag am glaonna. tugtar `onResponse` air mar `(ctx, response)` agus `onError` mar `(ctx, error)`, agus `error` laghdaithe go `{ name, message }`; tá an dá luach ar fáil freisin mar `ctx.response` agus `ctx.error`.

An méid a scríobhann `onRequest` chuig `ctx.metadata`, a sheoltar ar ais nó nach bhfuil , tá sé le feiceáil ag `onResponse` agus `onError` den iarratas céanna ón gcliant, lena n-áirítear iarracht theipeann a scipeann `onRequest`. Níl aon mheiteashonraí ag baint leis an teagmhas críochnaithe srutha: déan é a chomhghaolú le `requestId`.

## Imeachtaí Insuite

| Imeacht           | Cathain                                                    | Pálasta                       |
| ----------------- | ---------------------------------------------------------- | ----------------------------- |
| `onRequest`       | Roimh láimhseálaí an chomhrá                               | Comhthéacs an iarratais       |
| `onResponse`      | Tar éis láimhseálaí an chomhrá                             | Sonraí an fhreagra            |
| `onError`         | Nuair a tharlaíonn earráid láimhseálaí                     | Réad earráide                 |
| `onModelSelect`   | Nuair a roghnaítear samhail don ródú                       | Faisnéis faoin tsamhail       |
| `onComboResolve`  | Nuair a réitítear ródú teaglama                            | Spriocanna teaglama           |
| `onRateLimit`     | Nuair a shroichtear teorainn an ráta                       | Faisnéis faoin teorainn       |
| `onQuotaExhaust`  | Nuair a ídítear an cuóta                                   | Faisnéis faoin gcuóta         |
| `onProviderError` | Nuair a thugann an soláthraí earráid ar ais                | Sonraí na hearráide           |
| `onStreamStart`   | Nuair a thosaíonn sruth SSE                                | Faisnéis faoin sruth          |
| `onStreamEnd`     | Nuair a chríochnaíonn sruth SSE                            | Staitisticí an tsrutha        |
| `onInstall`       | Nuair a shuiteáiltear breiseán                             | `{ name, version, manifest }` |
| `onActivate`      | Nuair a ghníomhachtaítear breiseán                         | `{ name, version, manifest }` |
| `onDeactivate`    | Nuair a dhíghníomhachtaítear breiseán                      | `{ name, version, manifest }` |
| `onUninstall`     | Nuair a dhíshuiteáiltear breiseán (sula scriostar comhaid) | `{ name, version, manifest }` |

## Samplaí

### Logálaí Iarratas

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Teorantóir Rátaí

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

### Trasfhoirmeoir Freagra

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

# OmniRoute Plugin SDK (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## क्विक स्टार्ट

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

## API संदर्भ

### `definePlugin(def: PluginDefinition): Plugin`

फॅक्टरी फंक्शन जे डीफॉल्टसह प्लगइन ऑब्जेक्ट तयार करते.

**पॅरामीटर्स:**

- कबाब-केसमध्ये`name` (स्ट्रिंग, आवश्यक) — प्लगइनचे नाव
- `priority` (संख्या, पर्यायी, डीफॉल्ट: 100) — लोअर प्रथम धावते
- `enabled` (बूलियन, पर्यायी, डीफॉल्ट: सत्य) — प्रारंभ सक्षम?
- `onRequest` (फंक्शन, पर्यायी) — चॅट हँडलरच्या आधी चालते
- `onResponse` (कार्य, पर्यायी) — चॅट हँडलर नंतर चालते
- `onError` (फंक्शन, पर्यायी) — हँडलर त्रुटीवर चालते

### `blockRequest(response?): BlockingHookResult`

विनंती अवरोधित करा आणि वैकल्पिकरित्या सानुकूल प्रतिसाद परत करा.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

प्रदात्यापर्यंत पोहोचण्यापूर्वी विनंती मुख्य भाग सुधारित करा.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

एक हुक परिणाम एक निश्चित व्याप्ती एक पॅच आहे. `stream` नेहमी विनंती मान्य केलेले मूल्य ठेवते, म्हणून हुक स्ट्रीमिंग आणि नॉन-स्ट्रीमिंग दरम्यान कॉल स्विच करू शकत नाही. `model` बदलणारा हुक API कीच्या मॉडेल नियमांनुसार पुन्हा तपासला जातो: की वापरत असलेले मॉडेल लागू केले जाते आणि की वापरत नसलेले मॉडेल 403 `plugin_block` (लॉग लाइन `plugin_body_patch_denied` ते रेकॉर्ड करते) असलेली विनंती ब्लॉक करते. API की नसलेली विनंती, किंवा मॉडेल नियम नसलेली की, प्रतिबंधित नाही. संदेश आणि सॅम्पलिंग फील्ड अजूनही बदलले जाऊ शकतात.

### `addMetadata(metadata): PluginResult`

विनंती संदर्भाशी मेटाडेटा संलग्न करा.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## प्लगइन संदर्भ (`PluginContext`)

| फील्ड        | प्रकार                    | वर्णन                             |
| ------------ | ------------------------- | --------------------------------- |
| `requestId`  | `string`                  | अद्वितीय विनंती ओळखकर्ता          |
| `model`      | `string`                  | मॉडेल नावाची विनंती केली          |
| `provider`   | `string`                  | लक्ष्य प्रदाता ID                 |
| `body`       | `Record<string, unknown>` | विनंती शरीर                       |
| `headers`    | `Record<string, string>`  | शीर्षलेखांची विनंती करा (टीप पहा) |
| `metadata`   | `Record<string, unknown>` | बदलण्यायोग्य मेटाडेटा             |
| `timestamp`  | `number`                  | टाइमस्टॅम्पची विनंती करा          |
| `apiKeyInfo` | `object` (पर्यायी)        | API की मेटाडेटा (टीप पहा)         |

संदर्भ कधीही क्लायंटची क्रेडेन्शियल ठेवत नाही: `authorization`, `x-api-key`, `proxy-authorization` आणि `cookie` शीर्षलेख काढून टाकले जातात (कोणतेही आवरण), आणि `apiKeyInfo` कीचा मेटाडेटा (जसे की `id`, `name` आणि `scopes`) ठेवते परंतु की मूल्य किंवा त्याचे फिंगरप्रिंट (`redactPluginContext()` ) ठेवत `src/lib/plugins/hooks.ts`. हे `onRequest`, `onResponse` आणि `onError` वर लागू होते.

## मॅनिफेस्ट (`plugin.json`)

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

### हुक प्राधान्य

हुक प्राधान्यानुसार कॉन्फिगर करता येतात (कमी मूल्य = प्रथम चालते):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

किंवा साध्या boolean मूल्यांच्या स्वरूपात (डीफॉल्ट प्राधान्य 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## परवानगी प्रणाली

डीफॉल्ट प्लगइन्स आहेत** सँडबॉक्स केलेले नाही** . प्रत्येक सक्रिय प्लगइन एक स्वतंत्र, सामान्य Node.js चाइल्ड प्रोसेस ( `src/lib/plugins/loader.ts` मध्ये`loadPlugin()` ) OmniRoute सारख्या ऑपरेटिंग-सिस्टम वापरकर्त्याच्या अंतर्गत चालते, कोणतेही VM संदर्भ आणि कोणतेही Node.js परवानगी ध्वज नाही. प्लगइन कोड `node:fs`, `node:child_process`, `fetch` आणि इतर प्रत्येक Node.js API वापरू शकतो: तो OmniRoute वापरकर्ता (डेटा निर्देशिकेसह) कोणतीही फाईल वाचू आणि लिहू शकतो, प्रोग्राम चालवू शकतो आणि नेटवर्कपर्यंत पोहोचू शकतो.

मॅनिफेस्टचा `requires.permissions` `network`, `file-read`, `file-write`, `env` आणि `exec` स्वीकारतो. डीफॉल्ट सेटिंग्जसह रनटाइमवर फक्त `env` प्रभाव असतो.

### निवड परवानगी मॉडेल (`PLUGIN_PERMISSION_MODEL_ENABLED`)

`PLUGIN_PERMISSION_MODEL_ENABLED` वैशिष्ट्य ध्वज (श्रेणी `security`,** डीफॉल्टनुसार बंद** ) प्रत्येक प्लगइन प्रक्रिया [Node.js परवानगी मॉडेलसह](https://nodejs.org/api/permissions.html) सुरू करते (`--permission`, प्रत्येक समर्थित Node.js लाइनद्वारे स्वीकारली जाते: 22.22 +, 24 आणि 26). झेंडे मॅनिफेस्टमधून `src/lib/plugins/permissionModel.ts` मध्ये `buildPermissionModelArgs()` द्वारे तयार केले जातात. प्लगइन सक्रिय केल्यावर ध्वज वाचला जातो, म्हणून तो बदलानंतर सक्रिय केलेल्या प्लगइनवर लागू होतो; ते लागू करण्यासाठी चालू असलेले प्लगइन निष्क्रिय आणि सक्रिय करा.

प्लगइन डेटा निर्देशिका प्लगइन रूटच्या पुढे `plugin-data/<plugin-name>` आहे (`~/.omniroute/plugin-data/<plugin-name>` बाय डीफॉल्ट, `getPluginDataDir()`). ध्वज चालू असताना, त्याचा मार्ग `PLUGIN_DATA_DIR` म्हणून प्लगइनकडे जातो.

| परवानगी       | फ्लॅग ऑफ (डिफॉल्ट)                                                                                                                                                                                                                                | ध्वजांकित करा                                                                                                                                                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| (काहीही नाही) | OmniRoute वापरकर्त्याचे पूर्ण विशेषाधिकार.                                                                                                                                                                                                        | फाइल फक्त प्लगइन निर्देशिकेत वाचते. कोणतीही फाईल लिहित नाही, चाइल्ड प्रोसेस नाही, वर्कर थ्रेड नाही, नेटिव्ह ॲडऑन नाही, WASI नाही.                                                                                                                |
| `env`         | प्लगइन प्रक्रियेला `PORT`, `HOSTNAME`, `TZ` आणि `TMPDIR` देखील प्राप्त होते. त्याशिवाय, ते फक्त `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` आणि `PLUGIN_NAME` (अधिक Windows वर `SystemRoot` आणि `windir` ) प्राप्त करते. | ध्वज बंद केल्याप्रमाणेच.                                                                                                                                                                                                                         |
| `file-read`   | काहीही नाही (केवळ घोषणा).                                                                                                                                                                                                                         | प्लगइन डेटा निर्देशिका देखील वाचनीय बनते (गहाळ असल्यास ती तयार केली जाते).                                                                                                                                                                       |
| `file-write`  | काहीही नाही (केवळ घोषणा).                                                                                                                                                                                                                         | प्लगइन डेटा निर्देशिका वाचनीय आणि लिहिण्यायोग्य बनते (`--allow-fs-write`). बाकी काही लिहिण्यायोग्य नाही.                                                                                                                                         |
| `exec`        | काहीही नाही (केवळ घोषणा).                                                                                                                                                                                                                         | बाल प्रक्रियांना परवानगी आहे (`--allow-child-process`). Node.js `NODE_OPTIONS` द्वारे चाइल्ड Node.js प्रक्रियांना परवानगीचे ध्वज पाठवते, परंतु इतर कोणताही प्रोग्राम निर्बंधांशिवाय चालतो, त्यामुळे `exec` फाइल-सिस्टम मर्यादा प्रभावीपणे उचलते. |
| `network`     | काहीही नाही (केवळ घोषणा).                                                                                                                                                                                                                         | काहीही नाही. Node.js परवानगी मॉडेल आउटबाउंड नेटवर्क प्रवेशास प्रतिबंधित करत नाही, म्हणून `network` ही घोषणाच राहते आणि कधीही लागू केली जात नाही.                                                                                                 |

त्यांच्या स्वतःच्या निर्देशिकेबाहेरील फाईल्स वाचणाऱ्या (उदाहरणार्थ पालक `node_modules` मधून सोडवलेले मॉड्यूल), त्यांच्या डेटा डिरेक्टरीशिवाय कुठेही लिहा, किंवा `exec` घोषित न करता स्पॉन प्रक्रिया सुरू करणाऱ्या प्लगइन्सवर ध्वज लावणे. प्लगइनवर ध्वज असले तरीही नेटवर्क ऍक्सेस ठेवते आणि OmniRoute वापरकर्ता म्हणून चालते, म्हणून फक्त प्लगइन स्थापित करा ज्यांच्या स्त्रोतावर तुमचा विश्वास आहे.

## कॉन्फिग स्कीमा

`configSchema` मध्ये कॉन्फिगर करण्यायोग्य सेटिंग्ज परिभाषित करा:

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

फील्ड प्रकार: `string`, `number`, `boolean`, `select`

फील्ड पर्याय: `default`, `min`, `max`, `enum`, `description`

कॉन्फिग मूल्ये डेटाबेसमध्ये कायम असतात आणि डॅशबोर्ड कॉन्फिगरेशन पृष्ठाद्वारे प्रवेशयोग्य असतात.

डिस्क-इंस्टॉल केलेले प्लगइन प्रत्येक हुकवर `ctx.config` म्हणून स्वतःचे कॉन्फिगरेशन प्राप्त करते: `configSchema` डीफॉल्ट जतन केलेल्या मूल्यांद्वारे अधिलिखित केले जाते, कॉलच्या वेळी वाचले जाते. `onResponse` `(ctx, response)` आणि `onError` ला `(ctx, error)` असे म्हणतात, `error` `{ name, message }` पर्यंत कमी केले जाते; दोन्ही मूल्ये `ctx.response` आणि `ctx.error` म्हणून देखील उपलब्ध आहेत.

`onRequest` `ctx.metadata` ला काय लिहितो, परत केले किंवा नाही, `onRequest` वगळणाऱ्या फेलओव्हर प्रयत्नासह, समान क्लायंट विनंतीच्या `onResponse` आणि `onError` ला दृश्यमान आहे. प्रवाह-पूर्णता इव्हेंटमध्ये कोणताही मेटाडेटा नसतो: तो `requestId` द्वारे सहसंबंधित करा.

## अंगभूत इव्हेंट्स

| इव्हेंट           | केव्हा                                          | पेलोड                         |
| ----------------- | ----------------------------------------------- | ----------------------------- |
| `onRequest`       | चॅट हँडलरपूर्वी                                 | विनंती संदर्भ                 |
| `onResponse`      | चॅट हँडलरनंतर                                   | प्रतिसाद डेटा                 |
| `onError`         | हँडलर त्रुटी आल्यावर                            | त्रुटी ऑब्जेक्ट               |
| `onModelSelect`   | रूटिंगसाठी मॉडेल निवडल्यावर                     | मॉडेल माहिती                  |
| `onComboResolve`  | कॉम्बो रूटिंग निश्चित झाल्यावर                  | कॉम्बो लक्ष्ये                |
| `onRateLimit`     | दरमर्यादा गाठल्यावर                             | मर्यादा माहिती                |
| `onQuotaExhaust`  | कोटा संपल्यावर                                  | कोटा माहिती                   |
| `onProviderError` | प्रदात्याने त्रुटी परत केल्यावर                 | त्रुटीचे तपशील                |
| `onStreamStart`   | SSE प्रवाह सुरू झाल्यावर                        | प्रवाह माहिती                 |
| `onStreamEnd`     | SSE प्रवाह संपल्यावर                            | प्रवाह आकडेवारी               |
| `onInstall`       | प्लगइन स्थापित झाल्यावर                         | `{ name, version, manifest }` |
| `onActivate`      | प्लगइन सक्रिय झाल्यावर                          | `{ name, version, manifest }` |
| `onDeactivate`    | प्लगइन निष्क्रिय झाल्यावर                       | `{ name, version, manifest }` |
| `onUninstall`     | प्लगइन विस्थापित झाल्यावर (फायली हटवण्यापूर्वी) | `{ name, version, manifest }` |

## उदाहरणे

### लॉगरची विनंती करा

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### रेट लिमिटर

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

### प्रतिसाद ट्रान्सफॉर्मर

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

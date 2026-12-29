# OmniRoute Plugin SDK (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Pika-aloitus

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

## API Viite

### `definePlugin(def: PluginDefinition): Plugin`

Tehdastoiminto, joka luo Plugin-objektin oletusasetuksilla.

**Parametrit:**

- `name` (merkkijono, pakollinen) — Pluginin nimi kebab-kotelossa
- `priority` (numero, valinnainen, oletus: 100) — Alempi suoritetaan ensin
- `enabled` (boolean, valinnainen, oletus: true) — Käynnistys käytössä?
- `onRequest` (toiminto, valinnainen) — Toimii ennen keskustelunkäsittelijää
- `onResponse` (toiminto, valinnainen) — Toimii chat-käsittelijän jälkeen
- `onError` (toiminto, valinnainen) — Suorittaa käsittelijän virheen

### `blockRequest(response?): BlockingHookResult`

Estä pyyntö ja palauta valinnaisesti mukautettu vastaus.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Muokkaa pyynnön runkoa ennen kuin se saavuttaa palveluntarjoajan.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Koukkutulos on korjaustiedosto, jolla on kiinteä skooppi. `stream` säilyttää aina arvon, jolla pyyntö hyväksyttiin, joten koukku ei voi vaihtaa puhelua suoratoiston ja ei-suoratoiston välillä. Koukku, joka muuttaa `model` tarkistetaan uudelleen API -avaimen mallisääntöjen mukaan: mallia, jota avain voi käyttää, sovelletaan, ja malli, jota avainta ei saa käyttää, estää pyynnön merkinnällä 403 `plugin_block` (lokirivi `plugin_body_patch_denied` tallentaa sen). Pyyntöä, jossa ei ole API -avainta tai avainta, jossa ei ole mallisääntöä, ei rajoiteta. Viestejä ja näytteenottokenttiä voidaan edelleen muuttaa.

### `addMetadata(metadata): PluginResult`

Liitä metatiedot pyyntökontekstiin.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Plugin Context (`PluginContext`)

| Ala          | Tyyppi                    | Kuvaus                                    |
| ------------ | ------------------------- | ----------------------------------------- |
| `requestId`  | `string`                  | Yksilöllinen pyynnön tunniste             |
| `model`      | `string`                  | Pyydetty mallinimi                        |
| `provider`   | `string`                  | Kohdetoimittaja ID                        |
| `body`       | `Record<string, unknown>` | Pyynnön runko                             |
| `headers`    | `Record<string, string>`  | Pyynnön otsikot (katso huomautus)         |
| `metadata`   | `Record<string, unknown>` | Muuttuvat metatiedot                      |
| `timestamp`  | `number`                  | Pyydä aikaleima                           |
| `apiKeyInfo` | `object` (valinnainen)    | API -avaimen metatiedot (katso huomautus) |

Konteksti ei koskaan sisällä asiakkaan tunnistetietoja: `authorization`, `x-api-key`, `proxy-authorization` ja `cookie` -otsikot poistetaan (kaikki kirjaimet), ja `apiKeyInfo` säilyttää avaimen metatiedot (kuten `id`, `name` ja `scopes`), mutta ei avaimen arvoa tai sen sormenjälkeä `src/lib/plugins/hooks.ts` `redactPluginContext()`. Tämä koskee `onRequest`, `onResponse` ja `onError`.

## Manifesti (`plugin.json`)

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

### Koukkujen prioriteetti

Koukuille voidaan määrittää prioriteetti (pienempi = suoritetaan ensin):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Tai ne voidaan määrittää yksinkertaisina totuusarvoina (oletusprioriteetti 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Lupajärjestelmä

Oletuksena lisäosat ovat** ei hiekkalaatikolla** . Jokainen aktiivinen laajennus toimii erillisenä, tavallisena Node.js lapsiprosessina (`loadPlugin()` in `src/lib/plugins/loader.ts`) saman käyttöjärjestelmän käyttäjän alaisuudessa kuin OmniRoute ilman VM kontekstia eikä Node.js käyttöoikeuslippuja. Plugin koodi voi käyttää `node:fs`, `node:child_process`, `fetch` ja kaikkia muita Node.js API: se voi lukea ja kirjoittaa mitä tahansa tiedostoa, jonka OmniRoute -käyttäjä voi (mukaan lukien tietohakemisto), suorittaa ohjelmia ja päästä verkkoon.

Manifestin `requires.permissions` hyväksyy arvot `network`, `file-read`, `file-write`, `env` ja `exec`. Oletusasetuksissa vain `env` vaikuttaa ajon aikana.

### Opt-in lupamalli (`PLUGIN_PERMISSION_MODEL_ENABLED`)

`PLUGIN_PERMISSION_MODEL_ENABLED` -ominaisuuslippu (luokka `security`,** oletuksena pois päältä** ) aloittaa jokaisen liitännäisprosessin [Node.js käyttöoikeusmallilla](https://nodejs.org/api/permissions.html) (`--permission`, jokaisen tuetun Node.js rivin hyväksymä: 22.22 +, 24 ja 26). Liput on rakennettu manifestista `buildPermissionModelArgs()` :lla `src/lib/plugins/permissionModel.ts`:ssa. Lippu luetaan, kun laajennus aktivoidaan, joten se koskee muutoksen jälkeen aktivoituja laajennuksia; deaktivoi ja aktivoi käynnissä oleva laajennus ottaaksesi sen käyttöön.

Plugin-tietohakemisto on `plugin-data/<plugin-name>` laajennuksen juuren vieressä (oletuksena `~/.omniroute/plugin-data/<plugin-name>`, `getPluginDataDir()`). Kun lippu on päällä, sen polku välitetään liitännälle muodossa `PLUGIN_DATA_DIR`.

| Lupa         | Lippu pois päältä (oletus)                                                                                                                                                                                                               | Lippu päällä                                                                                                                                                                                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (ei mitään)  | OmniRoute -käyttäjän täydet oikeudet.                                                                                                                                                                                                    | Tiedosto lukee vain laajennushakemiston sisällä. Ei tiedostojen kirjoitusta, ei aliprosesseja, ei työntekijäsäikeitä, ei alkuperäisiä lisäosia, ei WASI.                                                                                                       |
| `env`        | Plugin-prosessi vastaanottaa myös `PORT`, `HOSTNAME`, `TZ` ja `TMPDIR`. Ilman sitä se vastaanottaa vain `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` ja `PLUGIN_NAME` (plus `SystemRoot` ja `windir` : Windows). | Sama kuin lipun ollessa pois päältä.                                                                                                                                                                                                                           |
| `file-read`  | Ei mitään (vain ilmoitus).                                                                                                                                                                                                               | Myös laajennustietohakemistosta tulee luettava (se luodaan, jos puuttuu).                                                                                                                                                                                      |
| `file-write` | Ei mitään (vain ilmoitus).                                                                                                                                                                                                               | Plugin-tietohakemistosta tulee luettava ja kirjoitettava (`--allow-fs-write`). Mitään muuta ei voi kirjoittaa.                                                                                                                                                 |
| `exec`       | Ei mitään (vain ilmoitus).                                                                                                                                                                                                               | Lapsikäsittelyt ovat sallittuja (`--allow-child-process`). Node.js välittää lupaliput lapsi Node.js -prosesseille `NODE_OPTIONS` kautta, mutta mikä tahansa muu ohjelma toimii ilman rajoituksia, joten `exec` nostaa tehokkaasti tiedostojärjestelmän rajoja. |
| `network`    | Ei mitään (vain ilmoitus).                                                                                                                                                                                                               | Ei mitään. Node.js lupamalli ei rajoita lähtevää verkkoon pääsyä, joten `network` pysyy ilmoituksena eikä sitä koskaan pakoteta.                                                                                                                               |

Lipun laittaminen katkaisee laajennukset, jotka lukevat tiedostoja oman hakemistonsa ulkopuolelta (esimerkiksi ylätason `node_modules` sta ratkaistua moduulia), kirjoittavat mihin tahansa muuhun kuin tietohakemistoonsa tai synnyttävät prosesseja ilmoittamatta `exec`. Vaikka liitännäinen lippu olisi, se säilyttää verkkoyhteyden ja toimii OmniRoute käyttäjänä, joten asenna vain laajennuksia, joiden lähteeseen luotat.

## Konfigurointikaavio

Määritä konfiguroitavat asetukset `configSchema`:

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

Kenttätyypit: `string`, `number`, `boolean`, `select`

Kenttävaihtoehdot: `default`, `min`, `max`, `enum`, `description`

Asetusarvot säilyvät tietokannassa ja ovat käytettävissä kojelaudan asetussivun kautta.

Levylle asennettu liitännäinen saa oman konfiguraationsa `ctx.config` :na jokaisessa koukussa: `configSchema` oletusarvot ohitetaan tallennetuilla arvoilla, jotka luetaan puhelun aikana. `onResponse` kutsutaan nimellä `(ctx, response)` ja `onError` nimellä `(ctx, error)`, ja `error` pelkistetään muotoon `{ name, message }`; molemmat arvot ovat saatavilla myös muodossa `ctx.response` ja `ctx.error`.

Se, mitä `onRequest` kirjoittaa `ctx.metadata` hen, palautettu tai ei, näkyy saman asiakaspyynnön `onResponse` lle ja `onError`, mukaan lukien vikasietoyritys, joka ohittaa `onRequest`. Suoratoiston päättymistapahtuma ei sisällä metatietoja: korreloi se `requestId`:llä.

## Sisäänrakennetut tapahtumat

| Tapahtuma         | Ajankohta                                                      | Hyötykuorma                   |
| ----------------- | -------------------------------------------------------------- | ----------------------------- |
| `onRequest`       | Ennen keskustelukäsittelijää                                   | Pyynnön konteksti             |
| `onResponse`      | Keskustelukäsittelijän jälkeen                                 | Vastauksen tiedot             |
| `onError`         | Käsittelijän virheen yhteydessä                                | Virheobjekti                  |
| `onModelSelect`   | Malli valittu reititystä varten                                | Mallin tiedot                 |
| `onComboResolve`  | Yhdistelmäreititys ratkaistu                                   | Yhdistelmän kohteet           |
| `onRateLimit`     | Nopeusrajoitus saavutettu                                      | Rajoituksen tiedot            |
| `onQuotaExhaust`  | Kiintiö käytetty loppuun                                       | Kiintiön tiedot               |
| `onProviderError` | Palveluntarjoaja palautti virheen                              | Virheen tiedot                |
| `onStreamStart`   | SSE-suoratoisto aloitettu                                      | Suoratoiston tiedot           |
| `onStreamEnd`     | SSE-suoratoisto päättynyt                                      | Suoratoiston tilastot         |
| `onInstall`       | Liitännäinen asennettu                                         | `{ name, version, manifest }` |
| `onActivate`      | Liitännäinen aktivoitu                                         | `{ name, version, manifest }` |
| `onDeactivate`    | Liitännäinen poistettu käytöstä                                | `{ name, version, manifest }` |
| `onUninstall`     | Liitännäisen asennus poistettu (ennen tiedostojen poistamista) | `{ name, version, manifest }` |

## Esimerkkejä

### Pyydä Loggeria

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Rate Limiter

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

### Response Transformer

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

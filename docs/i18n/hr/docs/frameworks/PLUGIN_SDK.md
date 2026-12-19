# OmniRoute Plugin SDK (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Brzi početak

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

## API Referenca

### `definePlugin(def: PluginDefinition): Plugin`

Tvornička funkcija koja stvara Plugin objekt sa zadanim postavkama.

**Parametri:**

- `name` (string, obavezno) — Naziv dodatka u kebab-case
- `priority` (broj, izborno, zadano: 100) — Lower radi prvi
- `enabled` (booleov, izborno, zadano: istinito) — Start omogućen?
- `onRequest` (funkcija, izborno) — Pokreće se prije rukovatelja chatom
- `onResponse` (funkcija, izborno) — Pokreće se nakon rukovatelja chatom
- `onError` (funkcija, izborno) — Pokreće se nakon pogreške rukovatelja

### `blockRequest(response?): BlockingHookResult`

Blokirajte zahtjev i po želji vratite prilagođeni odgovor.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Izmijenite tijelo zahtjeva prije nego što stigne do davatelja.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Rezultat kuke je zakrpa s fiksnim opsegom. `stream` uvijek zadržava vrijednost s kojom je zahtjev primljen, tako da kuka ne može prebaciti poziv između streaminga i non-streaminga. Priključak koji mijenja `model` ponovno se provjerava prema pravilima modela ključa API : primjenjuje se model koji ključ može koristiti, a model koji ključ ne smije koristiti blokira zahtjev s oznakom 403 `plugin_block` (redak dnevnika `plugin_body_patch_denied` to bilježi). Zahtjev bez ključa API ili ključ bez pravila modela nije ograničen. Poruke i polja uzorkovanja i dalje se mogu mijenjati.

### `addMetadata(metadata): PluginResult`

Priložite metapodatke kontekstu zahtjeva.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Kontekst dodatka (`PluginContext`)

| Polje        | Tip                       | Opis                                         |
| ------------ | ------------------------- | -------------------------------------------- |
| `requestId`  | `string`                  | Jedinstveni identifikator zahtjeva           |
| `model`      | `string`                  | Traženi naziv modela                         |
| `provider`   | `string`                  | Ciljani pružatelj ID                         |
| `body`       | `Record<string, unknown>` | Tijelo zahtjeva                              |
| `headers`    | `Record<string, string>`  | Zaglavlja zahtjeva (pogledajte napomenu)     |
| `metadata`   | `Record<string, unknown>` | Promjenjivi metapodaci                       |
| `timestamp`  | `number`                  | Vremenska oznaka zahtjeva                    |
| `apiKeyInfo` | `object` (izborno)        | API ključni metapodaci (pogledajte napomenu) |

Kontekst nikada ne nosi vjerodajnice klijenta: zaglavlja `authorization`, `x-api-key`, `proxy-authorization` i `cookie` se uklanjaju (svaka velika i mala slova), a `apiKeyInfo` čuva metapodatke ključa (kao što su `id`, `name` i `scopes`), ali ne vrijednost ključa ili njegov otisak (`redactPluginContext()` u `src/lib/plugins/hooks.ts`). Ovo se odnosi na `onRequest`, `onResponse` i `onError`.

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

### Prioritet priključnih točaka

Priključne točke mogu se konfigurirati s prioritetom (niža vrijednost = izvršava se prva):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Ili kao jednostavne Booleove vrijednosti (zadani prioritet je 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Sustav dopuštenja

Prema zadanim postavkama dodaci su** nije u sandboxu** . Svaki aktivni dodatak radi kao zasebni, obični Node.js proces dijete (`loadPlugin()` u `src/lib/plugins/loader.ts`) pod istim korisnikom operativnog sustava kao OmniRoute, bez VM konteksta i Node.js oznaka dopuštenja. Kod dodatka može koristiti `node:fs`, `node:child_process`, `fetch` i svaki drugi Node.js API: može čitati i pisati bilo koju datoteku koju OmniRoute korisnik može (uključujući direktorij podataka), pokretati programe i doseći mrežu.

`requires.permissions` manifesta prihvaća `network`, `file-read`, `file-write`, `env` i `exec`. Uz zadane postavke samo `env` ima učinak tijekom izvođenja.

### Model dopuštenja za uključivanje (`PLUGIN_PERMISSION_MODEL_ENABLED`)

The `PLUGIN_PERMISSION_MODEL_ENABLED` feature flag (category `security`, **off by default**) starts each plugin process with the [Node.js permission model](https://nodejs.org/api/permissions.html) (`--permission`, accepted by every supported Node.js line: 22.22+, 24 and 26). The flags are built from the manifest by `buildPermissionModelArgs()` in `src/lib/plugins/permissionModel.ts`. The flag is read when a plugin is activated, so it applies to plugins activated after the change; deactivate and activate a running plugin to apply it.

Direktorij podataka dodatka je `plugin-data/<plugin-name>` pored korijena dodatka (`~/.omniroute/plugin-data/<plugin-name>` prema zadanim postavkama, `getPluginDataDir()`). S uključenom zastavicom, njegov se put prosljeđuje dodatku kao `PLUGIN_DATA_DIR`.

| Dopuštenje   | Označi isključeno (zadano)                                                                                                                                                                                             | Zastava uključena                                                                                                                                                                                                                                                   |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (ništa)      | Pune privilegije OmniRoute korisnika.                                                                                                                                                                                  | Datoteka se čita samo unutar direktorija dodatka. Nema pisanja datoteka, nema podređenih procesa, nema radnih niti, nema izvornih dodataka, nema WASI.                                                                                                              |
| `env`        | Proces dodatka također prima `PORT`, `HOSTNAME`, `TZ` i `TMPDIR`. Bez njega prima samo `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` i `PLUGIN_NAME` (plus `SystemRoot` i `windir` na Windows). | Isto kao sa skinutom zastavom.                                                                                                                                                                                                                                      |
| `file-read`  | Nema (samo deklaracija).                                                                                                                                                                                               | Imenik podataka dodatka također postaje čitljiv (stvara se ako nedostaje).                                                                                                                                                                                          |
| `file-write` | Nema (samo deklaracija).                                                                                                                                                                                               | Direktorij podataka dodatka postaje čitljiv i pisan (`--allow-fs-write`). Ništa drugo nije za pisanje.                                                                                                                                                              |
| `exec`       | Nema (samo deklaracija).                                                                                                                                                                                               | Dopušteni su podređeni procesi (`--allow-child-process`). Node.js prosljeđuje oznake dopuštenja potomcima Node.js procesima kroz `NODE_OPTIONS`, ali bilo koji drugi program radi bez ograničenja, tako da `exec` učinkovito podiže ograničenja datotečnog sustava. |
| `network`    | Nema (samo deklaracija).                                                                                                                                                                                               | Nijedan. Node.js model dopuštenja ne ograničava izlazni pristup mreži, tako da `network` ostaje deklaracija i nikada se ne provodi.                                                                                                                                 |

Uključivanjem zastavice prekidaju se dodaci koji čitaju datoteke izvan vlastitog direktorija (na primjer, modul razriješen iz nadređenog `node_modules`), pišu bilo gdje osim u njihov direktorij podataka ili stvaraju procese bez deklariranja `exec`. Čak i sa zastavicom na dodatku zadržava pristup mreži i radi kao OmniRoute korisnik, stoga instalirajte samo dodatke čiji izvor vjerujete.

## Konfiguracijska shema

Definirajte podesive postavke u `configSchema`:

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

Vrste polja: `string`, `number`, `boolean`, `select`

Opcije polja: `default`, `min`, `max`, `enum`, `description`

Konfiguracijske vrijednosti ostaju u bazi podataka i dostupne su putem konfiguracijske stranice nadzorne ploče.

Dodatak instaliran na disku prima vlastitu konfiguraciju kao `ctx.config` pri svakom povezivanju: zadane postavke `configSchema` nadjačavaju spremljene vrijednosti, čitane u vrijeme poziva. `onResponse` se naziva kao `(ctx, response)`, a `onError` kao `(ctx, error)`, sa `error` reduciranim na `{ name, message }`; obje vrijednosti su također dostupne kao `ctx.response` i `ctx.error`.

Ono što `onRequest` piše u `ctx.metadata`, vraćeno ili ne, vidljivo je `onResponse` u i `onError` u istog zahtjeva klijenta, uključujući pokušaj nadogradnje koji preskače `onRequest`. Događaj završetka toka ne nosi metapodatke: povežite ga pomoću `requestId`.

## Ugrađeni događaji

| Događaj           | Kada                                              | Korisni podaci                |
| ----------------- | ------------------------------------------------- | ----------------------------- |
| `onRequest`       | Prije rukovatelja razgovora                       | Kontekst zahtjeva             |
| `onResponse`      | Nakon rukovatelja razgovora                       | Podaci odgovora               |
| `onError`         | Pri pogrešci rukovatelja                          | Objekt pogreške               |
| `onModelSelect`   | Model je odabran za usmjeravanje                  | Informacije o modelu          |
| `onComboResolve`  | Kombinirano usmjeravanje je razriješeno           | Ciljevi kombinacije           |
| `onRateLimit`     | Dosegnuto je ograničenje brzine                   | Informacije o ograničenju     |
| `onQuotaExhaust`  | Kvota je iscrpljena                               | Informacije o kvoti           |
| `onProviderError` | Pružatelj je vratio pogrešku                      | Pojedinosti pogreške          |
| `onStreamStart`   | SSE tok je pokrenut                               | Informacije o toku            |
| `onStreamEnd`     | SSE tok je završen                                | Statistika toka               |
| `onInstall`       | Dodatak je instaliran                             | `{ name, version, manifest }` |
| `onActivate`      | Dodatak je aktiviran                              | `{ name, version, manifest }` |
| `onDeactivate`    | Dodatak je deaktiviran                            | `{ name, version, manifest }` |
| `onUninstall`     | Dodatak je deinstaliran (prije brisanja datoteka) | `{ name, version, manifest }` |

## Primjeri

### Request Logger

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Ograničivač brzine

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

### Transformator odziva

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

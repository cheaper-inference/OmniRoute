# OmniRoute Plugin SDK (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Avvio rapido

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

## API Riferimento

### `definePlugin(def: PluginDefinition): Plugin`

Funzione di fabbrica che crea un oggetto Plugin con valori predefiniti.

**parametri:**

- `name` (stringa, richiesto) — Nome del plugin in kebab-case
- `priority` (numero, opzionale, predefinito: 100) — Il comando inferiore viene eseguito per primo
- `enabled` (booleano, opzionale, predefinito: true) — Avvio abilitato?
- `onRequest` (funzione, opzionale) — Viene eseguito prima del gestore della chat
- `onResponse` (funzione, opzionale) — Viene eseguito dopo il gestore della chat
- `onError` (funzione, opzionale) — Viene eseguito in caso di errore del gestore

### `blockRequest(response?): BlockingHookResult`

Blocca la richiesta e facoltativamente restituisce una risposta personalizzata.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Modificare il corpo della richiesta prima che raggiunga il provider.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Il risultato di un hook è una patch con un ambito fisso. `stream` mantiene sempre il valore con cui è stata ammessa la richiesta, quindi un hook non può commutare una chiamata tra streaming e non streaming. Un hook che modifica `model` viene nuovamente controllato rispetto alle regole del modello della chiave API : viene applicato un modello che la chiave può utilizzare e un modello che la chiave non può utilizzare blocca la richiesta con l'etichetta 403 `plugin_block` (la riga di registro `plugin_body_patch_denied` lo registra). Una richiesta senza chiave API o una chiave senza regola del modello non è limitata. I messaggi e i campi di campionamento possono ancora essere modificati.

### `addMetadata(metadata): PluginResult`

Allega metadati al contesto della richiesta.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Contesto del plugin (`PluginContext`)

| Campo        | Tipo                      | Descrizione                              |
| ------------ | ------------------------- | ---------------------------------------- |
| `requestId`  | `string`                  | Identificatore univoco della richiesta   |
| `model`      | `string`                  | Nome del modello richiesto               |
| `provider`   | `string`                  | Fornitore di destinazione ID             |
| `body`       | `Record<string, unknown>` | Richiedi corpo                           |
| `headers`    | `Record<string, string>`  | Intestazioni della richiesta (vedi nota) |
| `metadata`   | `Record<string, unknown>` | Metadati mutabili                        |
| `timestamp`  | `number`                  | Richiedi la data e l'ora                 |
| `apiKeyInfo` | `object` (facoltativo)    | metadati chiave API (vedi nota)          |

Il contesto non porta mai le credenziali del client: le intestazioni `authorization`, `x-api-key`, `proxy-authorization` e `cookie` vengono rimosse (qualsiasi maiuscolo e minuscolo) e `apiKeyInfo` conserva i metadati della chiave (come `id`, `name` e `scopes`) ma non il valore della chiave o la sua impronta digitale (`redactPluginContext()` in `src/lib/plugins/hooks.ts`). Questo vale per `onRequest`, `onResponse` e `onError`.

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

### Priorità degli hook

Gli hook possono essere configurati con una priorità (valore più basso = esecuzione precedente):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Oppure come semplici valori booleani (priorità predefinita 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Sistema di autorizzazione

Per impostazione predefinita i plugin lo sono** non sandbox** . Ogni plugin attivo viene eseguito come un normale processo figlio Node.js separato (`loadPlugin()` in `src/lib/plugins/loader.ts`) sotto lo stesso utente del sistema operativo di OmniRoute, senza contesto VM e senza flag di autorizzazione Node.js. Il codice del plugin può utilizzare `node:fs`, `node:child_process`, `fetch` e ogni altro Node.js API: può leggere e scrivere qualsiasi file che l'utente OmniRoute può (inclusa la directory dei dati), eseguire programmi e raggiungere la rete.

`requires.permissions` del manifest accetta `network`, `file-read`, `file-write`, `env` e `exec`. Con le impostazioni predefinite solo `env` ha effetto in fase di esecuzione.

### Modello di autorizzazione opt-in (`PLUGIN_PERMISSION_MODEL_ENABLED`)

Il flag della funzionalità `PLUGIN_PERMISSION_MODEL_ENABLED` (categoria `security`,** disattivato per impostazione predefinita** ) avvia ogni processo di plug-in con il [modello di autorizzazione Node.js](https://nodejs.org/api/permissions.html) (`--permission`, accettato da ogni riga Node.js supportata: 22.22 +, 24 e 26). I flag vengono creati dal manifest da `buildPermissionModelArgs()` in `src/lib/plugins/permissionModel.ts`. Il flag viene letto quando un plugin viene attivato, quindi si applica ai plugin attivati dopo la modifica; disattivare e attivare un plugin in esecuzione per applicarlo.

La directory dei dati del plugin è `plugin-data/<plugin-name>` accanto alla radice del plugin (`~/.omniroute/plugin-data/<plugin-name>` per impostazione predefinita, `getPluginDataDir()`). Con il flag attivo, il suo percorso viene passato al plugin come `PLUGIN_DATA_DIR`.

| Autorizzazione | Flag disattivato (impostazione predefinita)                                                                                                                                                                                        | Bandiera accesa                                                                                                                                                                                                                                                                      |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| (nessuno)      | Privilegi completi dell'utente OmniRoute.                                                                                                                                                                                          | Il file viene letto solo all'interno della directory del plugin. Nessuna scrittura di file, nessun processo figlio, nessun thread di lavoro, nessun componente aggiuntivo nativo, nessun WASI.                                                                                       |
| `env`          | Il processo del plugin riceve anche `PORT`, `HOSTNAME`, `TZ` e `TMPDIR`. Senza di esso, riceve solo `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` e `PLUGIN_NAME` (più `SystemRoot` e `windir` su Windows). | Lo stesso che con la bandiera spenta.                                                                                                                                                                                                                                                |
| `file-read`    | Nessuno (solo dichiarazione).                                                                                                                                                                                                      | Anche la directory dei dati del plugin diventa leggibile (viene creata se mancante).                                                                                                                                                                                                 |
| `file-write`   | Nessuno (solo dichiarazione).                                                                                                                                                                                                      | La directory dei dati del plugin diventa leggibile e scrivibile (`--allow-fs-write`). Nient'altro è scrivibile.                                                                                                                                                                      |
| `exec`         | Nessuno (solo dichiarazione).                                                                                                                                                                                                      | Sono consentiti processi secondari (`--allow-child-process`). Node.js passa i flag di autorizzazione ai processi Node.js figlio tramite `NODE_OPTIONS`, ma qualsiasi altro programma viene eseguito senza restrizioni, quindi `exec` solleva efficacemente i limiti del file system. |
| `network`      | Nessuno (solo dichiarazione).                                                                                                                                                                                                      | Nessuno. Il modello di autorizzazione Node.js non limita l'accesso alla rete in uscita, quindi `network` rimane una dichiarazione e non viene mai applicata.                                                                                                                         |

Attivando il flag si interrompono i plugin che leggono file all'esterno della propria directory (ad esempio un modulo risolto da un genitore `node_modules`), scrivono ovunque tranne che nella directory dei dati o generano processi senza dichiarare `exec`. Anche con il flag sul plugin mantiene l'accesso alla rete e viene eseguito come utente OmniRoute, quindi installa solo plugin di cui ti fidi.

## Schema di configurazione

Definire le impostazioni configurabili in `configSchema`:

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

Tipi di campo: `string`, `number`, `boolean`, `select`

Opzioni campo: `default`, `min`, `max`, `enum`, `description`

I valori di configurazione sono persistenti nel database e accessibili tramite la pagina di configurazione del dashboard.

Un plugin installato su disco riceve la propria configurazione come `ctx.config` su ogni hook: i valori predefiniti `configSchema` vengono sovrascritti dai valori salvati, letti al momento della chiamata. `onResponse` è chiamato `(ctx, response)` e `onError` `(ctx, error)`, con `error` ridotto a `{ name, message }`; entrambi i valori sono disponibili anche come `ctx.response` e `ctx.error`.

Ciò che `onRequest` scrive su `ctx.metadata`, restituito o meno, è visibile a `onResponse` e `onError` della stessa richiesta client, incluso un tentativo di failover che ignora `onRequest`. L'evento di completamento dello streaming non contiene metadati: correlalo con `requestId`.

## Eventi integrati

| Evento            | Quando                                                                  | Payload                       |
| ----------------- | ----------------------------------------------------------------------- | ----------------------------- |
| `onRequest`       | Prima del gestore della chat                                            | Contesto della richiesta      |
| `onResponse`      | Dopo il gestore della chat                                              | Dati della risposta           |
| `onError`         | In caso di errore del gestore                                           | Oggetto errore                |
| `onModelSelect`   | Quando viene selezionato il modello per il routing                      | Informazioni sul modello      |
| `onComboResolve`  | Quando viene risolto il routing combinato                               | Destinazioni della combo      |
| `onRateLimit`     | Quando viene raggiunto il limite di frequenza                           | Informazioni sul limite       |
| `onQuotaExhaust`  | Quando la quota è esaurita                                              | Informazioni sulla quota      |
| `onProviderError` | Quando il provider restituisce un errore                                | Dettagli dell'errore          |
| `onStreamStart`   | Quando viene avviato lo stream SSE                                      | Informazioni sullo stream     |
| `onStreamEnd`     | Quando termina lo stream SSE                                            | Statistiche dello stream      |
| `onInstall`       | Quando il plugin viene installato                                       | `{ name, version, manifest }` |
| `onActivate`      | Quando il plugin viene attivato                                         | `{ name, version, manifest }` |
| `onDeactivate`    | Quando il plugin viene disattivato                                      | `{ name, version, manifest }` |
| `onUninstall`     | Quando il plugin viene disinstallato (prima dell'eliminazione dei file) | `{ name, version, manifest }` |

## Esempi

### Richiedi registratore

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Limitatore di velocità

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

### Trasformatore di risposta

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

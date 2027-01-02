# OmniRoute CLI Plugin System (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGINS.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGINS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGINS.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGINS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGINS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGINS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGINS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGINS.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGINS.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGINS.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGINS.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGINS.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGINS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGINS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGINS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGINS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGINS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGINS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGINS.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGINS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGINS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGINS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGINS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGINS.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGINS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGINS.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGINS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGINS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGINS.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGINS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGINS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGINS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGINS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGINS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGINS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGINS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGINS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGINS.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGINS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGINS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGINS.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGINS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGINS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGINS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGINS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGINS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGINS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGINS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGINS.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGINS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGINS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGINS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGINS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGINS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGINS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGINS.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGINS.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGINS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGINS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGINS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGINS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGINS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGINS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGINS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGINS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGINS.md)

---

Utvid `omniroute`-CLI-et uten å endre kjernen. Programtillegg følger navnekonvensjonen `omniroute-cmd-*`, tilsvarende `gh extension` eller `kubectl plugin`.

## Hurtigstart

```bash
# Installer et programtillegg fra npm
omniroute plugin install stripe

# Installer et lokalt programtillegg under utvikling
omniroute plugin install ./my-plugin

# Vis installerte programtillegg
omniroute plugin list

# Opprett grunnstrukturen for et nytt programtillegg
omniroute plugin scaffold myplugin
cd omniroute-cmd-myplugin
omniroute plugin install .
```

## Plugin anatomi

En plugin er en npm-pakke kalt `omniroute-cmd-<name>` (eller `@scope/omniroute-cmd-<name>`).

```
omniroute-cmd-myplugin/
├── package.json     # must have "type": "module" and "main": "index.mjs"
├── index.mjs        # exports register(program, ctx) + optional meta
└── README.md
```

### `package.json`

```json
{
  "name": "omniroute-cmd-myplugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.mjs",
  "engines": { "omniroute": ">=3.8.0" },
  "keywords": ["omniroute-plugin", "omniroute-cmd"]
}
```

### `index.mjs`

```js
export const meta = {
  name: "myplugin",
  version: "0.1.0",
  description: "My plugin for OmniRoute",
  omnirouteApi: ">=3.8.0",
};

export function register(program, ctx) {
  program
    .command("myplugin")
    .description(meta.description)
    .option("-n, --name <name>")
    .action(async (opts, cmd) => {
      const gOpts = cmd.optsWithGlobals();
      const res = await ctx.apiFetch("/api/combos", {
        baseUrl: gOpts.baseUrl,
        apiKey: gOpts.apiKey,
      });
      const data = await res.json();
      ctx.emit(data, gOpts);
    });
}
```

`--base-url`, `--context` og `--api-key` er alternativer for `omniroute`. Ikke erklær dem igjen i kommandoen din: les dem fra `cmd.optsWithGlobals()`, som ovenfor.

## Kontekst-API for programtillegg

`ctx`-objektet som sendes til `register(program, ctx)`:

| Egenskap                     | Type             | Beskrivelse                                                  |
| ---------------------------- | ---------------- | ------------------------------------------------------------ |
| `ctx.apiFetch(path, opts)`   | `async function` | Autentisert forespørsel til OmniRoute-serveren               |
| `ctx.emit(data, opts)`       | `function`       | Utdata som table/json/jsonl/csv basert på `--output`-flagget |
| `ctx.t(key)`                 | `async function` | Oppslag av i18n-oversettelse                                 |
| `ctx.withSpinner(label, fn)` | `async function` | Pakker inn asynkron fn med en ora-spinner                    |
| `ctx.baseUrl`                | `string`         | Løst basis-URL                                               |
| `ctx.apiKey`                 | `string \| null` | API-nøkkel hvis angitt                                       |

## Oppdagelse

Plugins blir oppdaget fra:

1. `~/.omniroute/plugins/node_modules/<name>/` — hvor `omniroute plugin install` plasserer pakker (en npm `--prefix`, ikke `npm -g`)
2. `~/.omniroute/plugins/<name>/` — håndkopierede plugin-kataloger
3. `OMNIROUTE_PLUGIN_PATH` env var — tilpasset katalog

Symlinked kataloger (hva npm lager for `plugin install ./dir`) følges.

Begge er** Kun CLI** . Server-side plugin runtime (marketplace/`plugin.json` plugins som kjører inne i proxyen) har sin egen skanner med sin egen overstyring, `OMNIROUTE_PLUGINS_DIR` — se [PLUGIN_MARKETPLACE.md → Plugin katalog](./PLUGIN_MARKETPLACE.md#plugin-directory). Innstilling av det ene påvirker ikke det andre.

Lastefeil fanges opp og skrives ut som advarsler — en ødelagt plugin krasjer aldri CLI.

## Sikkerhet

Programtillegg kjører med de samme Node.js-prosessrettighetene som `omniroute`. Installer bare programtillegg fra kilder du stoler på. `omniroute plugin install` viser en uttrykkelig advarsel og krever `--yes` eller interaktiv bekreftelse.

## Publisering

1. Sørg for at `package.json` har `"keywords": ["omniroute-plugin"]`
2. Kjør `npm publish` som normalt
3. Brukere finner dem via `omniroute plugin search <query>` (søker i npm-registeret)

## Eksempel på programtillegg

Se [`examples/omniroute-cmd-hello/`](../../examples/omniroute-cmd-hello/index.mjs) for et minimalt fungerende eksempel med `meta` + `register()`.

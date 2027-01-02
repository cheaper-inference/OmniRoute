# OmniRoute CLI Plugin System (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGINS.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGINS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGINS.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGINS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGINS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGINS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGINS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGINS.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGINS.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGINS.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGINS.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGINS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGINS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGINS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGINS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGINS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGINS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGINS.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGINS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGINS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGINS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGINS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGINS.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGINS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGINS.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGINS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGINS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGINS.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGINS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGINS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGINS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGINS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGINS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGINS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGINS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGINS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGINS.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGINS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGINS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGINS.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGINS.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGINS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGINS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGINS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGINS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGINS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGINS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGINS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGINS.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGINS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGINS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGINS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGINS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGINS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGINS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGINS.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGINS.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGINS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGINS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGINS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGINS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGINS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGINS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGINS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGINS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGINS.md)

---

Επεκτείνετε το CLI `omniroute` χωρίς να τροποποιήσετε τον πυρήνα του. Τα πρόσθετα ακολουθούν τη σύμβαση ονοματοδοσίας `omniroute-cmd-*`, παρόμοια με τα `gh extension` ή `kubectl plugin`.

## Γρήγορη εκκίνηση

```bash
# Εγκατάσταση ενός πρόσθετου από το npm
omniroute plugin install stripe

# Εγκατάσταση ενός τοπικού πρόσθετου υπό ανάπτυξη
omniroute plugin install ./my-plugin

# Εμφάνιση των εγκατεστημένων πρόσθετων
omniroute plugin list

# Δημιουργία του βασικού σκελετού ενός νέου πρόσθετου
omniroute plugin scaffold myplugin
cd omniroute-cmd-myplugin
omniroute plugin install .
```

## Ανατομία πρόσθετου

Ένα πρόσθετο είναι ένα πακέτο npm που ονομάζεται `omniroute-cmd-<name>` (ή `@scope/omniroute-cmd-<name>`).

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

`--base-url`, `--context` και `--api-key` είναι επιλογές του `omniroute`. Μην τα δηλώσετε ξανά στην εντολή σας: διαβάστε τα από `cmd.optsWithGlobals()`, όπως παραπάνω.

## API περιβάλλοντος πρόσθετου

Το αντικείμενο `ctx` που μεταβιβάζεται στη `register(program, ctx)`:

| Ιδιότητα                     | Τύπος            | Περιγραφή                                                      |
| ---------------------------- | ---------------- | -------------------------------------------------------------- |
| `ctx.apiFetch(path, opts)`   | `async function` | Πιστοποιημένο αίτημα fetch προς τον διακομιστή OmniRoute       |
| `ctx.emit(data, opts)`       | `function`       | Έξοδος σε table/json/jsonl/csv ανάλογα με τη σημαία `--output` |
| `ctx.t(key)`                 | `async function` | Αναζήτηση μετάφρασης i18n                                      |
| `ctx.withSpinner(label, fn)` | `async function` | Περιβάλλει μια ασύγχρονη συνάρτηση fn με ένδειξη προόδου ora   |
| `ctx.baseUrl`                | `string`         | Η επιλυμένη βασική διεύθυνση URL                               |
| `ctx.apiKey`                 | `string \| null` | Κλειδί API, εφόσον παρέχεται                                   |

## Ανακάλυψη

Τα πρόσθετα ανακαλύπτονται από:

1. `~/.omniroute/plugins/node_modules/<name>/` — όπου `omniroute plugin install` βάζει πακέτα (ένα npm `--prefix`, όχι `npm -g`)
2. `~/.omniroute/plugins/<name>/` — χειρόγραφοι κατάλογοι προσθηκών
3. προσαρμοσμένος κατάλογος `OMNIROUTE_PLUGIN_PATH` env var —

Ακολουθούνται οι κατάλογοι με συμβολικό σύνδεσμο (τι δημιουργεί το npm για `plugin install ./dir`).

Και τα δύο είναι** Μόνο CLI** . Ο χρόνος εκτέλεσης της προσθήκης από την πλευρά του διακομιστή (οι προσθήκες marketplace/`plugin.json` που εκτελούνται εντός του διακομιστή μεσολάβησης) έχει τον δικό του σαρωτή με τη δική του παράκαμψη, `OMNIROUTE_PLUGINS_DIR` — δείτε [τον κατάλογο προσθηκών PLUGIN_MARKETPLACE.md →](./PLUGIN_MARKETPLACE.md#plugin-directory). Η ρύθμιση του ενός δεν επηρεάζει το άλλο.

Τα σφάλματα φόρτωσης εντοπίζονται και εκτυπώνονται ως προειδοποιήσεις — ένα σπασμένο πρόσθετο δεν διακόπτει ποτέ το CLI.

## Ασφάλεια

Τα πρόσθετα εκτελούνται με τα ίδια δικαιώματα διεργασίας Node.js όπως το `omniroute`. Εγκαθιστάτε πρόσθετα μόνο από πηγές που εμπιστεύεστε. Η εντολή `omniroute plugin install` εμφανίζει μια ρητή προειδοποίηση και απαιτεί την επιλογή `--yes` ή διαδραστική επιβεβαίωση.

## Δημοσίευση

1. Βεβαιωθείτε ότι το `package.json` περιέχει `"keywords": ["omniroute-plugin"]`
2. Εκτελέστε `npm publish` ως συνήθως
3. Οι χρήστες μπορούν να κάνουν αναζήτηση μέσω της εντολής `omniroute plugin search <query>` (πραγματοποιεί αναζήτηση στο μητρώο npm)

## Παράδειγμα πρόσθετου

Δείτε το [`examples/omniroute-cmd-hello/`](../../examples/omniroute-cmd-hello/index.mjs) για ένα ελάχιστο λειτουργικό παράδειγμα με `meta` + `register()`.

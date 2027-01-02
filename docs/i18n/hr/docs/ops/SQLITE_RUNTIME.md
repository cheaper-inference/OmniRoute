# SQLite Runtime Resolution (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇱 [he](../../../he/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇾 [ms](../../../ms/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇵🇹 [pt](../../../pt/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇰🇪 [sw](../../../sw/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

OmniRoute razrješava svoj SQLite upravljački program pri pokretanju putem lanca zamjenskih opcija u 5 koraka:

1. **Ugrađeni `better-sqlite3`** (putem `dependencies` u `package.json`)
   — najbrži, izvorna binarna datoteka, instalira ga `npm install` kada su dostupni alati za izgradnju.

2. **Izvršno instalirani `better-sqlite3`** (u `~/.omniroute/runtime/`)
   — instalira se odgođeno pri prvom pokretanju **ILI** putem `scripts/build/postinstall.mjs → scripts/postinstall.mjs`.
   Prije učitavanja provjerava magične bajtove izvorne `.node` datoteke (ELF / Mach-O / PE)
   radi zaštite od oštećenih binarnih datoteka ili onih namijenjenih pogrešnoj platformi.

3. **`node:sqlite`** (standardna biblioteka za Node ≥22.5) — nije potrebna izvorna izgradnja; upotrebljava se kada
   obje putanje za better-sqlite3 ne uspiju. Ograničen skup značajki.

4. **`sql.js`** (WASM) — posljednja zamjenska opcija. Radi svugdje, ali je sporija
   i zapisuje podatke u intervalima umjesto sinkrono.

## Zašto ova složenost?

- **Windows EBUSY**: `npm install -g omniroute@latest` može ne uspjeti ako je
  `better_sqlite3.node` iz prethodne verzije zaključan procesom koji je još pokrenut. Izvršna
  instalacija u `~/.omniroute/runtime/` zaobilazi globalnu npm predmemoriju.
- **Nema alata za izgradnju**: Neka okruženja (poslovni Windows bez VS Build
  Tools, minimalne Docker slike) ne mogu prevesti `better-sqlite3`. Izvršni
  instalacijski program dohvaća unaprijed izgrađenu binarnu datoteku iz npm registra; zamjenski
  upravljački programi osiguravaju da se OmniRoute ipak pokrene čak i ako to ne uspije.
- **Izolirani sustavi bez pristupa mreži**: Ako npm registar nije dostupan, `node:sqlite`
  ili `sql.js` jamče osnovnu funkcionalnost.

## Provjera magičnih bajtova

Prije učitavanja izvršno instalirane `.node` datoteke OmniRoute čita prvih 8
bajtova i uspoređuje ih s poznatim magičnim vrijednostima platformi:

| Platforma               | Bajtovi (heks.) | Oznaka      |
| ----------------------- | --------------- | ----------- |
| Linux                   | `7F 45 4C 46`   | `elf`       |
| macOS 64-bitni BE       | `FE ED FA CF`   | `macho`     |
| macOS 64-bitni LE       | `CF FA ED FE`   | `macho-le`  |
| macOS fat (univerzalni) | `CA FE BA BE`   | `macho-fat` |
| Windows                 | `4D 5A` (MZ)    | `pe`        |

Nepodudarna magična vrijednost → datoteka se zanemaruje, a lanac nastavlja na sljedeći korak.

## Provjera aktivnog upravljačkog programa

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## Ručno upravljanje

```bash
# Preskoči zagrijavanje nakon instalacije (za brze CI instalacije)
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# Prisilno ponovno instaliraj izvršni better-sqlite3
rm -rf ~/.omniroute/runtime
omniroute  # ponovno će se instalirati pri sljedećem pokretanju

# Provjeri koji je upravljački program aktivan
omniroute config db-info  # (ako CLI naredba postoji)
```

## Dijagnosticiranje sinkronih zastoja

Uz `better-sqlite3` postavite `OMNIROUTE_SQLITE_SLOW_MS=200` prije pokretanja kako biste
uključili mjerenje vremena sinkronog prilagodnika. Prema zadanim postavkama isključeno je. Dovršena operacija koja traje
najmanje toliko milisekundi emitira upozorenje `[SQLITE-SLOW]`, najviše jednom svakih
deset sekundi po prilagodniku. Upozorenje sadrži samo upravljački program, klasu operacije
(`prepare`, `get`, `all`, `run`, `exec`, `pragma`, transakciju ili održavanje) i
protekle milisekunde: bez SQL-a, vezanih vrijednosti, redaka, putanja ili teksta iznimke.

Ovo je dijagnostičko pomagalo, a ne vremensko ograničenje ili optimizacija upita. Ne može prijaviti
operaciju koja se nikada ne završi, razlikovati rad procesora od čekanja na disk, utvrditi
točan SQL ni promatrati operacije izvedene putem izravne ručice upravljačkog programa.
Trajanje asinkronog sigurnosnog kopiranja namjerno je isključeno; drugi SQLite upravljački programi nisu
instrumentirani ovom opcijom. Isključivanjem varijable vraća se izvorni prilagodnik
bez omotača za mjerenje vremena. Ne mijenjaju se shema baze podataka ni pohranjena konfiguracija.

Upozorenje o kašnjenju na `/healthz` prijavljuje vršno kašnjenje petlje događaja od prethodnog uzorka,
a ne prosjek tijekom cijelog vremena rada. Usporedite njegove vremenske oznake s upozorenjima o sporim operacijama
i metrikama glavnog računala/pohrane prije nego što zastoj pripišete SQLiteu ili kvaru diska.

## Referenca

Implementacija:

- `bin/cli/runtime/magicBytes.mjs` — pomoćne funkcije za provjeru magičnih bajtova binarnih datoteka
- `bin/cli/runtime/sqliteRuntime.mjs` — izvršni razrješivač u 5 koraka + odgođeni instalacijski program
- `bin/cli/runtime/index.mjs` — orkestrator pokretanja (`warmUpRuntimes()`)
- `scripts/postinstall.mjs` — npm priključak nakon instalacije (nekritično zagrijavanje)
- `src/lib/db/core.ts` — izvozi `ensureDbInitialized()` / `getDriverInfo()`

## Topologija s jednim pisačem (HA nije podržan)

Zamjenski lanac vozača iznad još uvijek radi** jedan proces** . Zadani SQLite OmniRoute je a** jedan pisac** :

- Nemojte prilagati dvije OmniRoute replike istoj `storage.sqlite` datoteci.
- Prilikom nove instalacije i nakon nadogradnje, prvi proces koji otvori bazu podataka stvara je ili migrira. Svaki drugi OmniRoute proces na istom stroju koji ga otvori u međuvremenu, na primjer editor koji pokreće `omniroute --mcp`, bilježi da čeka i nastavlja kada prvi završi. Ako prvi proces umre, sljedeći odmah preuzima. Ako je živ, ali ne završi za 10 minuta, proces čekanja se zaustavlja s pogreškom. Čekanje koristi praznu datoteku pored baze podataka, `storage.sqlite.migration-lock`. Ostavite tu datoteku na mjestu.
- Ponovno pokretanje spremnika, ponovna implementacija, OOM kill ili HEALTHCHECK ponovno pokretanje prekidaju svaku SSE sesiju u tijeku. Nema pražnjenja sesije na stazi zaliha.
- Živahnost orkestra koja spori `/healthz` smatra mrtvim ubit će jedinu repliku. Radije TCP živahnost + HTTP `/healthz` spremnost. Pogledajte [vodič Docker dostupnost —](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica) i [preporuke Kubernetes sonde](./MONITORING_GUIDE.md#kubernetes-probe-recommendations).

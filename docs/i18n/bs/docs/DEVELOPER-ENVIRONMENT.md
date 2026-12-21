# Developer environment notes (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ova stranica objašnjava ponašanje lokalne `.env` datoteke projekta i kako postupati s datotekama okruženja i tajnama prilikom razvoja OmniRoute-a.

## Podešavanje naplate

Pokrenite ove naredbe u checkout-u s vlastitim stablom zavisnosti.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Skripta za podešavanje priprema `root-dev` profil, verifikuje instalirane zavisnosti, sinhronizuje `.env` sa `.env.example` i instalira Husky. Pokrenite `npm run env:sync` ponovo nakon povlačenja promjena u šablonu. Postojeće vrijednosti su sačuvane.

CI se instalira sa `npm ci --ignore-scripts` i koristi [pregledanu politiku](../config/quality/npm-install-scripts.json) za poslove koji trebaju Bun ili OpenCode. Pokreće izvorne provjere vremena izvođenja i sinkronizira `.env` i za svježe instalacije i za vraćene kešove ovisnosti. Da vidite koju kuku profil bira, pokrenite `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Ključne tačke:

- `.gitignore` spremišta već ignoriše `.env*` fajlove (pogledajte unos `.gitignore` ). Nemojte uklanjati ili mijenjati to pravilo osim ako namjerno ne namjeravate urezati određeni primjer datoteke i imate dokumentiran proces za to.
- Ako je stvarna tajna slučajno predana u repo, rotate/revoke akreditiv odmah i uklonite ga iz povijesti spremišta (na primjer, korištenjem `git filter-repo` ili ekvivalentnog toka popravljanja). Kontaktirajte vlasnika security/contact ako vam treba pomoć.
- Za CI i proizvodnju, koristite CI tajne ili upravitelj tajni (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, itd.) umjesto da urezujete tajne u datoteke.

## Preporučeni lokalni radni proces

- Čuvajte `.env` samo u svom lokalnom radnom prostoru. Koristite `.env.example` (već praćeno) za dokumentovanje potrebnih varijabli i prihvatljivih primjera vrijednosti.
- Kada lokalno pokrećete testove koji zahtijevaju vrijednosti slične tajnama, preferirajte sintetičke čuvare mjesta ili efemerne ključeve generisane tokom izvršavanja umjesto stvarnih vjerodajnica.
- Dodajte kratak komentar u testove koji koriste čuvare mjesta kako bi recenzenti razumjeli da je fixture sintetički.

## Napomene o skeneru

- Neki kompajlirani ili binarni resursi (npr. ugrađeni base64 WASM blobovi) mogu sadržavati ASCII podnizove koji izgledaju kao vjerodajnice i mogu aktivirati skenere tajni zasnovane na tekstu. Ako su ovi resursi legitimni, označite ih u listi dozvoljenih skenera ili isključite direktorijume u konfiguraciji skenera.

## Ako pronađete curenje

1. Odmah rotirajte/opozovite ključ.
2. Uklonite tajnu iz istorije i po potrebi izvršite force-push očišćene grane.
3. Obavijestite održavatelje i slijedite kontrolnu listu za odgovor na incidente vaše organizacije.

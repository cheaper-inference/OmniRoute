# Developer environment notes (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ova stranica objašnjava ponašanje lokalne datoteke `.env` u projektu te način upravljanja datotekama okruženja i tajnama tijekom razvoja OmniRoutea.

## Postavljanje naplate

Pokrenite ove naredbe u blagajni s vlastitim stablom ovisnosti.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Skripta za postavljanje priprema `root-dev` profil, provjerava instalirane ovisnosti, sinkronizira `.env` iz `.env.example` i instalira Husky. Ponovno pokrenite `npm run env:sync` nakon povlačenja promjena u predlošku. Postojeće vrijednosti su očuvane.

CI se instalira sa `npm ci --ignore-scripts` i koristi [pregledanu politiku](../config/quality/npm-install-scripts.json) za poslove koji trebaju Bun ili OpenCode. Pokreće izvorne provjere vremena izvođenja i sinkronizira `.env` i za svježe instalacije i za vraćene predmemorije ovisnosti. Da vidite koji hook profil odabire, pokrenite `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Ključne točke:

- `.gitignore` repozitorija već zanemaruje `.env*` datoteke (pogledajte unos `.gitignore` ). Nemojte uklanjati ili mijenjati to pravilo osim ako namjerno ne namjeravate predati određenu datoteku primjera i imate dokumentirani postupak za to.
- Ako se stvarna tajna slučajno unese u repo, rotate/revoke vjerodajnicu odmah i uklonite iz povijesti repozitorija (na primjer, pomoću `git filter-repo` ili ekvivalentnog tijeka rada za ispravljanje). Kontaktirajte vlasnika security/contact ako trebate pomoć.
- Za CI i proizvodnju koristite CI tajne ili upravitelj tajnama (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, itd.) radije nego da tajne podatke uređujete datotekama.

## Preporučeni lokalni tijek rada

- Držite `.env` samo u svojem lokalnom radnom prostoru. Koristite `.env.example` (koji se već prati) za dokumentiranje obaveznih varijabli i prihvatljivih oglednih vrijednosti.
- Kada lokalno pokrećete testove koji zahtijevaju vrijednosti nalik tajnama, prednost dajte sintetičkim zamjenskim vrijednostima ili privremenim ključevima generiranima tijekom izvođenja umjesto stvarnim vjerodajnicama.
- U testove koji koriste zamjenske vrijednosti dodajte kratak komentar kako bi pregledavatelji razumjeli da su testni podaci sintetički.

## Napomene o skenerima

- Neki kompilirani ili binarni resursi (npr. ugrađeni base64 WASM blokovi) mogu sadržavati ASCII podnizove koji izgledaju poput vjerodajnica i mogu aktivirati tekstualne skenere tajni. Ako su ti resursi legitimni, dodajte ih na popis dopuštenih stavki skenera ili izuzmite njihove direktorije u konfiguraciji skenera.

## Ako pronađete curenje

1. Odmah rotirajte/opozovite ključ.
2. Uklonite tajnu iz povijesti i, ako je potrebno, prisilno pošaljite očišćenu granu.
3. Obavijestite održavatelje i slijedite kontrolni popis svoje organizacije za odgovor na incidente.

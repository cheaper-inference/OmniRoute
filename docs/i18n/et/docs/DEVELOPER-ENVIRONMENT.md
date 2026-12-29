# Developer environment notes (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

See leht selgitab projekti kohaliku `.env`-faili käitumist ning keskkonnafailide ja saladuste käsitlemist OmniRoute'i arendamisel.

## Kassa seadistamine

Käivitage need käsud kassas, millel on oma sõltuvuspuu.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Seadistusskript valmistab ette `root-dev` profiili, kontrollib installitud sõltuvusi, sünkroonib `.env` d `.env.example` ja installib Husky. Käivitage `npm run env:sync` uuesti pärast malli muudatuste tõmbamist. Säilitatakse olemasolevad väärtused.

CI installib koos `npm ci --ignore-scripts` ja kasutab Bun või OpenCode vajavate tööde puhul [ülevaadatud eeskirju](../config/quality/npm-install-scripts.json). See käivitab algse käitusaja kontrolli ja sünkroonib `.env` nii värskete installide kui ka taastatud sõltuvuste vahemälu jaoks. Et näha, millise konksu profiil valib, käivitage `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Põhipunktid:

- Hoidla `.gitignore` juba ignoreerib `.env*` faile (vt `.gitignore` kirjet). Ärge eemaldage ega muutke seda reeglit, välja arvatud juhul, kui kavatsete sihilikult luua konkreetset näidisfaili ja teil pole selle jaoks dokumenteeritud protsessi.
- Kui reposse sisestatakse kogemata tõeline saladus, rotate/revoke mandaat kohe ja eemaldage see hoidla ajaloost (näiteks kasutades `git filter-repo` või samaväärset parandustöövoogu). Kui vajate abi, võtke ühendust security/contact omanikuga.
- CI ja tootmise jaoks kasutage failidele saladuste sisestamise asemel CI saladusi või saladuste haldurit (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault jne).

## Soovitatav kohalik töövoog

- Hoidke `.env`-faili ainult kohalikus tööruumis. Kasutage nõutavate muutujate ja sobivate näidisväärtuste dokumenteerimiseks `.env.example`-faili (mis on juba versioonihalduses).
- Kui käitate kohapeal teste, mis nõuavad saladusetaolisi väärtusi, eelistage tegelikule autentimisteabele sünteetilisi kohatäitjaid või käitusajal loodud lühiajalisi võtmeid.
- Lisage kohatäitjaid kasutavatele testidele lühike kommentaar, et ülevaatajad mõistaksid, et testandmed on sünteetilised.

## Märkused skannerite kohta

- Mõned kompileeritud või binaarsed ressursid (nt manustatud base64-vormingus WASM-i andmeplokid) võivad sisaldada autentimisteabe moodi ASCII-alamstringe ja käivitada tekstipõhiseid saladuste skannereid. Kui need ressursid on õiguspärased, lisage need skanneri lubatud loendisse või välistage vastavad kataloogid skanneri konfiguratsioonis.

## Kui leiate lekke

1. Vahetage või tühistage võti kohe.
2. Eemaldage saladus ajaloost ja vajaduse korral sundlükake puhastatud haru.
3. Teavitage hooldajaid ja järgige oma organisatsiooni intsidentidele reageerimise kontrollnimekirja.

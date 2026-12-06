# Developer environment notes (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ta stran pojasnjuje vedenje lokalne datoteke `.env` v projektu ter ravnanje z okoljskimi datotekami in skrivnostmi pri razvoju OmniRoute.

## Nastavitev blagajne

Zaženite te ukaze v blagajni z lastnim drevesom odvisnosti.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Nastavitveni skript pripravi profil `root-dev`, preveri nameščene odvisnosti, sinhronizira `.env` iz `.env.example` in namesti Husky. Ko povlečete spremembe v predlogo, znova zaženite `npm run env:sync`. Obstoječe vrednosti so ohranjene.

CI se namesti z `npm ci --ignore-scripts` in uporablja [pregledani pravilnik](../config/quality/npm-install-scripts.json) za opravila, ki potrebujejo Bun ali OpenCode. Izvaja izvorna preverjanja med izvajanjem in sinhronizira `.env` za sveže namestitve in obnovljene predpomnilnike odvisnosti. Če želite videti, katero kljuko izbere profil, zaženite `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Ključne točke:

- `.gitignore` skladišča že ignorira datoteke `.env*` (glejte vnos `.gitignore` ). Ne odstranjujte ali spreminjajte tega pravila, razen če namerno nameravate objaviti določeno vzorčno datoteko in imate zanjo dokumentiran postopek.
- Če je v repo pomotoma dodeljena prava skrivnost, nemudoma rotate/revoke poverilnico in jo odstranite iz zgodovine repozitorija (na primer z uporabo `git filter-repo` ali enakovrednega delovnega toka popravkov). Če potrebujete pomoč, se obrnite na lastnika security/contact.
- Za CI in proizvodnjo uporabite skrivnosti CI ali upravitelja skrivnosti (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault itd.) namesto dajanja skrivnosti v datoteke.

## Priporočen lokalni potek dela

- Datoteko `.env` hranite samo v svojem lokalnem delovnem prostoru. Za dokumentiranje zahtevanih spremenljivk in sprejemljivih vzorčnih vrednosti uporabite `.env.example` (ki je že vključena v nadzor različic).
- Pri lokalnem izvajanju preizkusov, ki zahtevajo vrednosti, podobne skrivnostim, namesto resničnih poverilnic raje uporabite sintetične nadomestne vrednosti ali začasne ključe, ustvarjene med izvajanjem.
- V preizkuse, ki uporabljajo nadomestne vrednosti, dodajte kratek komentar, da bodo pregledovalci razumeli, da so testni podatki sintetični.

## Opombe o pregledovalnikih

- Nekatera prevedena ali binarna sredstva (npr. vdelani blobi WASM v zapisu base64) lahko vsebujejo podnize ASCII, ki so videti kot poverilnice in lahko sprožijo besedilne pregledovalnike skrivnosti. Če so ta sredstva legitimna, jih dodajte na seznam dovoljenih elementov pregledovalnika ali pa imenike izključite v njegovi konfiguraciji.

## Če odkrijete uhajanje

1. Ključ nemudoma zamenjajte/prekličite.
2. Skrivnost odstranite iz zgodovine in po potrebi prisilno potisnite očiščeno vejo.
3. Obvestite vzdrževalce in upoštevajte kontrolni seznam svoje organizacije za odzivanje na incidente.

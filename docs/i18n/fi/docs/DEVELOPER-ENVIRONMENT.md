# Developer environment notes (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Tällä sivulla selitetään projektin paikallisen `.env`-tiedoston toiminta sekä ympäristötiedostojen ja salaisuuksien käsittely OmniRoutea kehitettäessä.

## Kassan asetukset

Suorita nämä komennot kassalla, jossa on oma riippuvuuspuu.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Asennusskripti valmistelee `root-dev` profiilin, tarkistaa asennetut riippuvuudet, synkronoi `.env` n `.env.example` ja asentaa Huskyn. Suorita `npm run env:sync` uudelleen, kun olet vetänyt muutokset malliin. Nykyiset arvot säilytetään.

CI asentaa `npm ci --ignore-scripts` kanssa ja käyttää [tarkistettua käytäntöä](../config/quality/npm-install-scripts.json) töissä, joissa tarvitaan Bun tai OpenCode. Se suorittaa alkuperäiset ajonaikaiset tarkistukset ja synkronoi `.env` sekä uusille asennuksille että palautetuille riippuvuusvälimuistille. Jos haluat nähdä, minkä koukun profiili valitsee, suorita `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Pääkohdat:

- Arkiston `.gitignore` ohittaa jo `.env*` tiedostot (katso `.gitignore` merkintä). Älä poista tai muuta tätä sääntöä, ellet tarkoituksella aio tehdä tiettyä esimerkkitiedostoa ja sinulla on sille dokumentoitu prosessi.
- Jos todellinen salaisuus sitoutuu vahingossa repoon, rotate/revoke kirjautumistiedot välittömästi ja poista se arkiston historiasta (esimerkiksi käyttämällä `git filter-repo` tai vastaavaa korjaustyönkulkua). Ota yhteyttä security/contact omistajaan, jos tarvitset apua.
- Käytä CI ja tuotannossa CI -salaisuuksia tai salaisuuksien hallintaa (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault jne.) sen sijaan, että tallennat salaisuuksia tiedostoihin.

## Suositeltu paikallinen työnkulku

- Säilytä `.env` vain paikallisessa työtilassasi. Dokumentoi vaaditut muuttujat ja hyväksyttävät esimerkkiarvot versionhallinnassa jo olevassa `.env.example`-tiedostossa.
- Kun suoritat paikallisesti testejä, jotka edellyttävät salaisuuksia muistuttavia arvoja, käytä oikeiden tunnistetietojen sijaan mieluiten synteettisiä paikkamerkkejä tai suorituksen aikana luotuja lyhytikäisiä avaimia.
- Lisää paikkamerkkejä käyttäviin testeihin lyhyt kommentti, jotta arvioijat ymmärtävät testidatan olevan synteettistä.

## Skannereita koskevat huomautukset

- Jotkin käännetyt tai binääriset resurssit (esimerkiksi upotetut base64-koodatut WASM-blobit) voivat sisältää tunnistetietoja muistuttavia ASCII-merkkijonoja ja laukaista tekstipohjaiset salaisuusskannerit. Jos nämä resurssit ovat asianmukaisia, lisää ne skannerin sallittujen luetteloon tai sulje kyseiset hakemistot pois skannerin määrityksissä.

## Jos löydät vuodon

1. Vaihda tai mitätöi avain välittömästi.
2. Poista salaisuus historiasta ja pakota puhdistetun haaran lähetys tarvittaessa.
3. Ilmoita ylläpitäjille ja noudata organisaatiosi poikkeamien käsittelyn tarkistuslistaa.

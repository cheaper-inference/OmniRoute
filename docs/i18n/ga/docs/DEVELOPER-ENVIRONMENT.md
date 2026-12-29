# Developer environment notes (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Mínítear ar an leathanach seo iompar áitiúil `.env` an tionscadail agus conas comhaid timpeallachta agus rúin a láimhseáil agus OmniRoute á fhorbairt.

## Socrú Seiceáil Amach

Rith na horduithe seo i Seiceáil Amach lena chrann spleáchais féin.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Ullmhaíonn an script socraithe an phróifíl `root-dev`, fíoraíonn sé na spleáchais suiteáilte, sioncronaíonn sé `.env` ó `.env.example`, agus suiteálann Husky. Rith `npm run env:sync` arís tar éis duit athruithe ar an teimpléad a tharraingt. Caomhnaítear na luachanna láithreacha.

suiteálann CI le `npm ci --ignore-scripts` agus úsáideann sé [an polasaí athbhreithnithe](../config/quality/npm-install-scripts.json) do phoist a dteastaíonn Bun nó OpenCode uathu . Ritheann sé na seiceálacha dúchasacha rite ama agus sioncronaithe `.env` le haghaidh suiteálacha úra agus taisce spleáchais athchóirithe. Chun a fheiceáil cén duán a roghnaíonn próifíl, rith `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Príomhphointí:

- Déanann `.gitignore` an taisclann neamhaird ar chomhaid `.env*` cheana féin (féach an iontráil `.gitignore` ). Ná scrios nó athraigh an riail sin ach amháin má tá sé ar intinn agat d’aon ghnó comhad samplach ar leith a ghealladh agus go bhfuil próiseas doiciméadaithe agat ina leith.
- Má dhéantar rún fíor de thaisme don repo, rotate/revoke an dintiúir láithreach agus é a bhaint as an stair stór (mar shampla, ag baint úsáide as `git filter-repo` nó sreabhadh oibre feabhsúcháin comhionann). Déan teagmháil le húinéir an security/contact má tá cabhair uait.
- Le haghaidh CI agus táirgeadh, bain úsáid as na rúin CI nó bainisteoir rúin (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, etc.) seachas rúin a dhéanamh do chomhaid.

## Sreabhadh oibre áitiúil molta

- Coinnigh `.env` i do spás oibre áitiúil amháin. Úsáid `.env.example` (atá á rianú cheana féin) chun na hathróga riachtanacha agus luachanna samplacha inghlactha a dhoiciméadú.
- Agus tástálacha á rith go háitiúil a dteastaíonn luachanna atá cosúil le rúin uathu, roghnaigh ionadchoinneálaithe sintéiseacha nó eochracha sealadacha a ghintear ag am rite seachas fíordhintiúir.
- Cuir nóta gairid i dtástálacha a úsáideann ionadchoinneálaithe ionas go dtuigfidh athbhreithneoirí gur sonra tástála sintéiseach atá i gceist.

## Nótaí maidir le scanóirí

- D’fhéadfadh fotheaghráin ASCII a bheith i roinnt sócmhainní tiomsaithe nó dénártha (e.g., blobaí WASM base64 leabaithe) a bhfuil cuma dintiúr orthu agus a d’fhéadfadh scanóirí rún téacsbhunaithe a ghníomhachtú. Má tá na sócmhainní seo dlisteanach, marcáil iad ar liosta ceadaithe an scanóra nó fág na heolairí as cumraíocht an scanóra.

## Má aimsíonn tú sceitheadh

1. Rothlaigh nó cúlghair an eochair láithreach.
2. Bain an rún den stair agus déan brú éigeantach ar bhrainse glanta más gá.
3. Cuir na cothabhálaithe ar an eolas agus lean seicliosta freagartha d’eagraíochta ar theagmhais.

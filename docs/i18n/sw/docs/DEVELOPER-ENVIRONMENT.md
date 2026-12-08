# Developer environment notes (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ukurasa huu unaeleza tabia ya faili ya ndani ya mradi ya `.env` na jinsi ya kushughulikia faili za mazingira na siri wakati wa kutengeneza OmniRoute.

## Mipangilio ya Malipo

Tekeleza amri hizi katika malipo na mti wake wa utegemezi.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Hati ya usanidi hutayarisha wasifu wa `root-dev`, huthibitisha vitegemezi vilivyosakinishwa, kusawazisha `.env` kutoka `.env.example`, na kusakinisha Husky. Endesha `npm run env:sync` tena baada ya kuvuta mabadiliko kwenye kiolezo. Thamani zilizopo zimehifadhiwa.

CI husakinishwa na `npm ci --ignore-scripts` na hutumia [sera iliyohakikiwa](../config/quality/npm-install-scripts.json) kwa kazi zinazohitaji Bun au OpenCode. Huendesha ukaguzi wa wakati wa utekelezaji na kusawazisha `.env` kwa usakinishaji mpya na akiba za utegemezi zilizorejeshwa. Ili kuona ni ndoano gani ambayo wasifu huchagua, endesha `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Mambo muhimu:

- `.gitignore` ya hazina tayari inapuuza faili za `.env*` (tazama kiingilio `.gitignore` ). Usiondoe au kubadilisha sheria hiyo isipokuwa unakusudia kimakusudi kutekeleza faili maalum ya mfano na uwe na mchakato ulioandikwa kwa ajili yake.
- Ikiwa siri ya kweli imetolewa kwa bahati mbaya, rotate/revoke kitambulisho mara moja na uiondoe kwenye historia ya hazina (kwa mfano, kutumia `git filter-repo` au mtiririko sawa wa urekebishaji). Wasiliana na mmiliki wa security/contact ikiwa unahitaji usaidizi.
- Kwa CI na uzalishaji, tumia siri za CI au msimamizi wa siri (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, n.k.) badala ya kuweka siri kwenye faili.

## Mtiririko wa kazi wa ndani unaopendekezwa

- Weka `.env` katika nafasi yako ya kazi ya ndani pekee. Tumia `.env.example` (ambayo tayari inafuatiliwa) kuandika vigezo vinavyohitajika na thamani za mfano zinazokubalika.
- Unapoendesha majaribio ya ndani yanayohitaji thamani zinazofanana na siri, pendelea vishika nafasi vya kubuniwa au funguo za muda zinazotengenezwa wakati wa utekelezaji badala ya vitambulisho halisi.
- Ongeza maoni mafupi katika majaribio yanayotumia vishika nafasi ili wakaguzi waelewe kuwa data hiyo ya majaribio ni ya kubuniwa.

## Vidokezo kuhusu vichanganuzi

- Baadhi ya rasilimali zilizokusanywa au za mfumo wa jozi (k.m., data za WASM za base64 zilizopachikwa) zinaweza kuwa na mifuatano ya ASCII inayofanana na vitambulisho na hivyo kuwasha tahadhari za vichanganuzi vya siri vinavyotegemea maandishi. Ikiwa rasilimali hizi ni halali, ama ziweke katika orodha ya ruhusa ya kichanganuzi au uyatenge masaraka hayo katika usanidi wa kichanganuzi.

## Ukigundua uvujaji

1. Badilisha/batilisha ufunguo mara moja.
2. Ondoa siri hiyo kwenye historia na ulazimishe kusukuma tawi lililosafishwa ikiwa inahitajika.
3. Waarifu watunzaji na ufuate orodha hakiki ya shirika lako ya kukabiliana na matukio.
